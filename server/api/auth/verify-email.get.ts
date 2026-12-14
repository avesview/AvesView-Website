import { createClient } from '@supabase/supabase-js'
import { createHmac } from 'crypto'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const query = getQuery(event)
  const token = query.token as string

  if (!token) {
    return sendRedirect(event, '/login?error=missing-token')
  }

  try {
    const decoded = Buffer.from(token, 'base64url').toString()
    const parts = decoded.split('|')
    if (parts.length !== 3) throw new Error('Invalid token format')

    const [userId, expiryStr, sig] = parts
    const expiry = parseInt(expiryStr)

    // Check expiry
    if (Date.now() > expiry) {
      return sendRedirect(event, '/login?error=token-expired')
    }

    // Verify signature
    const payload = `${userId}|${expiryStr}`
    const expectedSig = createHmac('sha256', config.supabaseServiceKey).update(payload).digest('hex')
    if (sig !== expectedSig) {
      return sendRedirect(event, '/login?error=invalid-token')
    }

    // Mark email as confirmed
    const supabase = createClient(
      config.public.supabaseUrl,
      config.supabaseServiceKey,
      { auth: { autoRefreshToken: false, persistSession: false } }
    )

    // Use REST API directly (sb_secret_ key doesn't support .auth.admin methods)
    await $fetch(`${config.public.supabaseUrl}/auth/v1/admin/users/${userId}`, {
      method: 'PUT',
      headers: {
        'apikey': config.supabaseServiceKey,
        'Authorization': `Bearer ${config.supabaseServiceKey}`,
        'Content-Type': 'application/json',
      },
      body: { email_confirm: true },
    }).catch(e => console.error('confirm email failed:', e.message))

    return sendRedirect(event, '/verify-email?verified=1')
  } catch (err) {
    console.error('Verify email error:', err)
    return sendRedirect(event, '/login?error=verification-failed')
  }
})
