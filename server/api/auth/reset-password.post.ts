import { createClient } from '@supabase/supabase-js'
import { createHmac } from 'crypto'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const { token, password } = await readBody(event)

  if (!token || !password) throw createError({ statusCode: 400, message: 'Token and password required' })

  try {
    const decoded = Buffer.from(token, 'base64url').toString()
    const parts = decoded.split('|')
    if (parts.length !== 3) throw new Error('Invalid token')

    const [userId, expiryStr, sig] = parts
    if (Date.now() > parseInt(expiryStr)) throw createError({ statusCode: 400, message: 'Reset link has expired. Please request a new one.' })

    const payload = `${userId}|${expiryStr}`
    const expectedSig = createHmac('sha256', config.supabaseServiceKey).update(payload).digest('hex')
    if (sig !== expectedSig) throw createError({ statusCode: 400, message: 'Invalid reset link.' })

    const supabase = createClient(
      config.public.supabaseUrl,
      config.supabaseServiceKey,
      { auth: { autoRefreshToken: false, persistSession: false } }
    )

    const { error } = await supabase.auth.admin.updateUser(userId, { password })
    if (error) throw createError({ statusCode: 500, message: error.message })

    return { ok: true }
  } catch (err: any) {
    if (err.statusCode) throw err
    throw createError({ statusCode: 400, message: 'Invalid or expired reset link.' })
  }
})
