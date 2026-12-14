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

    await supabase.auth.admin.updateUser(userId, { email_confirm: true })

    // Generate a magic link so the user is signed in automatically
    const { data: linkData, error: linkError } = await supabase.auth.admin.generateLink({
      type: 'magiclink',
      email: (await supabase.auth.admin.getUserById(userId)).data.user?.email || '',
      options: { redirectTo: `${config.public.siteUrl}/account` }
    })

    if (linkError || !linkData?.properties?.action_link) {
      // Fallback: redirect to login with success message
      return sendRedirect(event, '/login?verified=1')
    }

    // Redirect through Supabase magic link → auto signs in → lands on /account
    return sendRedirect(event, linkData.properties.action_link)
  } catch (err) {
    console.error('Verify email error:', err)
    return sendRedirect(event, '/login?error=verification-failed')
  }
})
