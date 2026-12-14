import { createClient } from '@supabase/supabase-js'
import { createHmac } from 'crypto'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const { token, password } = await readBody(event)

  if (!token || !password) throw createError({ statusCode: 400, message: 'Token and password required' })

  try {
    let decoded: string
    try {
      decoded = Buffer.from(token, 'base64url').toString()
    } catch {
      throw createError({ statusCode: 400, message: 'Malformed reset token.' })
    }

    const parts = decoded.split('|')
    if (parts.length !== 3) {
      throw createError({ statusCode: 400, message: `Token format error (${parts.length} parts).` })
    }

    const [userId, expiryStr, sig] = parts

    if (Date.now() > parseInt(expiryStr)) {
      throw createError({ statusCode: 400, message: 'Reset link has expired. Please request a new one.' })
    }

    const payload = `${userId}|${expiryStr}`
    const expectedSig = createHmac('sha256', config.supabaseServiceKey).update(payload).digest('hex')

    if (sig !== expectedSig) {
      throw createError({ statusCode: 400, message: 'Signature mismatch — please request a new reset link.' })
    }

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
    throw createError({ statusCode: 400, message: `Unexpected error: ${err.message}` })
  }
})
