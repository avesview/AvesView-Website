import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)
  const { email, password, contactName, companyName, phone, businessType, ein } = body

  if (!email || !password || !contactName || !companyName) {
    throw createError({ statusCode: 400, message: 'Missing required fields' })
  }

  // Use service role (admin) client — bypasses email confirmation entirely
  const supabase = createClient(
    config.public.supabaseUrl,
    config.supabaseServiceKey,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )

  // Create auth user with email pre-confirmed (no confirmation email sent)
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true, // skip confirmation email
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
    // Rollback: delete the auth user we just created
    await supabase.auth.admin.deleteUser(authData.user.id).catch(() => {})
    throw createError({ statusCode: 500, message: profileError.message })
  }

  // Notify (Telegram/email) — fire and forget
  await $fetch('/api/auth/notify-registration', {
    method: 'POST',
    body: { contactName, companyName, email }
  }).catch(() => {})

  return { ok: true }
})
