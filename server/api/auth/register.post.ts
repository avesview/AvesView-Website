import { createClient } from '@supabase/supabase-js'
import { createHmac } from 'crypto'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)
  const { email, password, contactName, companyName, phone, businessType, ein } = body

  if (!email || !password || !contactName || !companyName) {
    throw createError({ statusCode: 400, message: 'Missing required fields' })
  }

  const supabase = createClient(
    config.public.supabaseUrl,
    config.supabaseServiceKey,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )

  // Create auth user — email NOT confirmed yet
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: false,
  })

  if (authError) {
    const msg = authError.message.toLowerCase().includes('already')
      ? 'An account with this email already exists. Please sign in instead.'
      : authError.message
    throw createError({ statusCode: 400, message: msg })
  }

  // Insert profile
  const { error: profileError } = await supabase.from('profiles').insert({
    id: authData.user.id,
    email,
    contact_name: contactName,
    company_name: companyName,
    phone: phone || '',
    business_type: businessType || '',
    ein: ein || '',
    status: 'pending',
    role: 'customer',
  })

  if (profileError) {
    await supabase.auth.admin.deleteUser(authData.user.id).catch(() => {})
    throw createError({ statusCode: 500, message: profileError.message })
  }

  // Generate a signed verification token (expires in 24h)
  const expiry = Date.now() + 24 * 60 * 60 * 1000
  const payload = `${authData.user.id}|${expiry}`
  const sig = createHmac('sha256', config.supabaseServiceKey).update(payload).digest('hex')
  const token = Buffer.from(`${payload}|${sig}`).toString('base64url')
  const verifyUrl = `${config.public.siteUrl}/api/auth/verify-email?token=${token}`

  // Send verification email via Resend
  if (config.resendApiKey) {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: {
        from: 'AvesView <noreply@avesview.com>',
        to: email,
        subject: 'Verify your email — AvesView Wholesale',
        html: `
          <div style="font-family: Inter, sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px; color: #333;">
            <img src="https://avesview.com/logo.jpg" alt="AvesView" style="height: 48px; margin-bottom: 32px;" />
            <h1 style="font-size: 22px; font-weight: 800; color: #0A0A0A; margin-bottom: 8px;">Verify your email address</h1>
            <p style="color: #666; line-height: 1.6; margin-bottom: 8px;">Hi ${contactName},</p>
            <p style="color: #666; line-height: 1.6; margin-bottom: 32px;">
              Thanks for applying for a wholesale account at AvesView. Click the button below to verify your email. 
              Once verified, your application will be reviewed — typically within 24 hours.
            </p>
            <a href="${verifyUrl}" style="display: inline-block; background: #CC0000; color: white; text-decoration: none; font-weight: 700; padding: 14px 32px; border-radius: 8px; font-size: 15px;">
              Verify My Email →
            </a>
            <p style="color: #999; font-size: 13px; margin-top: 32px;">
              This link expires in 24 hours. If you didn't create an account, ignore this email.
            </p>
            <p style="color: #bbb; font-size: 12px; margin-top: 8px;">
              Or copy this URL: <a href="${verifyUrl}" style="color: #CC0000;">${verifyUrl}</a>
            </p>
          </div>
        `,
      }
    }).catch(err => console.error('Email failed:', err.message))
  }

  return { ok: true, requiresVerification: true }
})
