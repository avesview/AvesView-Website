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

  // Generate signed verification token (expires 24h)
  const expiry = Date.now() + 24 * 60 * 60 * 1000
  const payload = `${authData.user.id}|${expiry}`
  const sig = createHmac('sha256', config.supabaseServiceKey).update(payload).digest('hex')
  const token = Buffer.from(`${payload}|${sig}`).toString('base64url')
  const verifyUrl = `${config.public.siteUrl}/api/auth/verify-email?token=${token}`

  // Send verification email via Resend
  if (config.resendApiKey) {
    const html = `<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#f0f0f0;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0;padding:30px 0;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;max-width:600px;width:100%;">

      <!-- Header -->
      <tr><td style="background:#ffffff;padding:28px 40px 20px;text-align:center;border-bottom:1px solid #eeeeee;">
        <img src="https://avesview.com/logo.jpg" alt="AvesView" style="width:180px;height:auto;" />
        <div style="margin-top:10px;">
          <span style="color:#CC0000;font-size:12px;">— </span>
          <span style="color:#333;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">WHOLESALE LOW VOLTAGE SUPPLIER</span>
          <span style="color:#CC0000;font-size:12px;"> —</span>
        </div>
      </td></tr>

      <!-- Icon + Title -->
      <tr><td style="padding:36px 40px 8px;text-align:center;">
        <div style="display:inline-block;background:#fdf0f0;border-radius:50%;width:70px;height:70px;line-height:70px;margin-bottom:20px;font-size:30px;">
          ✉️
        </div>
        <h1 style="margin:0 0 8px;font-size:24px;font-weight:800;color:#0A0A0A;">Verify Your Email Address</h1>
        <p style="margin:0;color:#888;font-size:14px;">You're one step closer to wholesale access.</p>
      </td></tr>

      <!-- Body -->
      <tr><td style="padding:28px 40px 8px;">
        <p style="margin:0 0 6px;font-size:15px;font-weight:700;color:#0A0A0A;">Hi ${contactName},</p>
        <p style="margin:0 0 28px;font-size:15px;color:#555;line-height:1.6;">Thank you for registering for an AvesView wholesale account. Please verify your email address to complete your application.</p>
        <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding-bottom:28px;">
          <a href="${verifyUrl}" style="display:inline-block;background:#CC0000;color:#ffffff;text-decoration:none;font-size:16px;font-weight:700;padding:16px 48px;border-radius:8px;width:80%;text-align:center;">Verify My Email Address &rarr;</a>
        </td></tr></table>
      </td></tr>

      <!-- Status tracker -->
      <tr><td style="padding:0 40px 28px;">
        <table width="100%" cellpadding="16" cellspacing="0" style="background:#f9f9f9;border-radius:8px;border:1px solid #eee;">
          <tr>
            <td style="text-align:center;width:33%;">
              <div style="font-size:22px;color:#22c55e;font-weight:900;">&#10003;</div>
              <div style="font-size:12px;font-weight:700;color:#0A0A0A;margin-top:4px;">Registration</div>
              <div style="font-size:11px;color:#22c55e;font-weight:700;">Completed</div>
            </td>
            <td style="text-align:center;width:33%;">
              <div style="display:inline-block;background:#CC0000;color:#fff;border-radius:50%;width:26px;height:26px;line-height:26px;font-size:13px;font-weight:700;text-align:center;">2</div>
              <div style="font-size:12px;font-weight:700;color:#0A0A0A;margin-top:4px;">Email Verification</div>
              <div style="font-size:11px;color:#CC0000;font-weight:700;">Action Required</div>
            </td>
            <td style="text-align:center;width:33%;">
              <div style="display:inline-block;background:#ccc;color:#fff;border-radius:50%;width:26px;height:26px;line-height:26px;font-size:13px;font-weight:700;text-align:center;">3</div>
              <div style="font-size:12px;font-weight:700;color:#0A0A0A;margin-top:4px;">Account Approval</div>
              <div style="font-size:11px;color:#999;">Pending</div>
            </td>
          </tr>
        </table>
      </td></tr>

      <!-- What happens next -->
      <tr><td style="padding:0 40px 28px;">
        <p style="margin:0 0 8px;font-size:15px;font-weight:700;color:#0A0A0A;">What happens next?</p>
        <p style="margin:0;font-size:14px;color:#555;line-height:1.6;">Once your email is verified, our team will review your application, typically within minutes to 24 hours. You'll receive a confirmation email once your wholesale account has been approved.</p>
      </td></tr>

      <!-- Disclaimer -->
      <tr><td style="padding:0 40px 24px;border-top:1px solid #eee;">
        <p style="margin:16px 0 0;font-size:12px;color:#aaa;line-height:1.6;">For your security, this verification link expires in 24 hours. If you did not register for an AvesView account, you may safely disregard this email. Do not reply to this email &mdash; it is unmonitored.</p>
      </td></tr>

      <!-- Footer -->
      <tr><td style="background:#f9f9f9;padding:20px 40px;text-align:center;border-top:1px solid #eee;">
        <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#333;">&#128222;&nbsp; Need assistance?</p>
        <p style="margin:0 0 4px;font-size:13px;">
          <span style="color:#CC0000;font-weight:600;">&#9742; (818) 855-8833</span>
          &nbsp;&nbsp;&nbsp;
          <a href="https://www.avesview.com" style="color:#CC0000;font-weight:600;text-decoration:none;">&#127758; www.avesview.com</a>
        </p>
        <p style="margin:12px 0 0;font-size:11px;color:#aaa;">&copy; 2026 AvesView LLC. All rights reserved.</p>
      </td></tr>

    </table>
  </td></tr>
</table>
</body>
</html>`

    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: {
        from: 'AvesView <noreply@avesview.com>',
        to: email,
        subject: 'Verify Your Email Address — AvesView Wholesale',
        html,
      }
    }).catch(err => console.error('Email failed:', err.message))
  }

  return { ok: true, requiresVerification: true }
})
