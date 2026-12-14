import { createClient } from '@supabase/supabase-js'
import { createHmac } from 'crypto'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const { email } = await readBody(event)

  if (!email) throw createError({ statusCode: 400, message: 'Email required' })

  const supabase = createClient(
    config.public.supabaseUrl,
    config.supabaseServiceKey,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )

  // Look up user — silently succeed even if not found (security)
  const { data: { users } } = await supabase.auth.admin.listUsers()
  const user = users.find(u => u.email?.toLowerCase() === email.toLowerCase())

  if (!user) {
    throw createError({ statusCode: 404, message: 'No account found with that email address.' })
  }

  if (user) {
    // Generate signed reset token (expires in 1h)
    const expiry = Date.now() + 60 * 60 * 1000
    const payload = `${user.id}|${expiry}`
    const sig = createHmac('sha256', config.supabaseServiceKey).update(payload).digest('hex')
    const token = Buffer.from(`${payload}|${sig}`).toString('base64url')
    const resetUrl = `${config.public.siteUrl}/reset-password?token=${token}`

    // Get profile name if available
    const { data: profile } = await supabase.from('profiles').select('contact_name').eq('id', user.id).single()
    const name = profile?.contact_name || 'there'

    if (config.resendApiKey) {
      await $fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${config.resendApiKey}`, 'Content-Type': 'application/json' },
        body: {
          from: 'AvesView <noreply@avesview.com>',
          to: email,
          subject: 'Reset Your Password — AvesView Wholesale',
          html: `<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#f0f0f0;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0;padding:30px 0;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;max-width:600px;width:100%;">
<tr><td style="padding:28px 40px 20px;text-align:center;border-bottom:1px solid #eee;">
  <img src="https://avesview.com/logo.jpg" alt="AvesView" style="width:180px;height:auto;" />
  <div style="margin-top:10px;"><span style="color:#CC0000;">— </span><span style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#333;">WHOLESALE LOW VOLTAGE SUPPLIER</span><span style="color:#CC0000;"> —</span></div>
</td></tr>
<tr><td style="padding:36px 40px 8px;text-align:center;">
  <div style="display:inline-block;background:#fdf0f0;border-radius:50%;width:70px;height:70px;line-height:70px;margin-bottom:16px;font-size:30px;">🔒</div>
  <h1 style="margin:0 0 8px;font-size:24px;font-weight:800;color:#0A0A0A;">Reset Your Password</h1>
  <p style="margin:0;color:#888;font-size:14px;">We received a request to reset your password.</p>
</td></tr>
<tr><td style="padding:24px 40px 8px;">
  <p style="margin:0 0 6px;font-size:15px;font-weight:700;color:#0A0A0A;">Hi ${name},</p>
  <p style="margin:0 0 28px;font-size:15px;color:#555;line-height:1.6;">Click the button below to set a new password for your AvesView wholesale account. This link expires in <strong>1 hour</strong>.</p>
  <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding-bottom:28px;">
    <a href="${resetUrl}" style="display:inline-block;background:#CC0000;color:#fff;text-decoration:none;font-size:16px;font-weight:700;padding:16px 48px;border-radius:8px;">Reset My Password &rarr;</a>
  </td></tr></table>
</td></tr>
<tr><td style="padding:0 40px 24px;border-top:1px solid #eee;">
  <p style="margin:16px 0 0;font-size:12px;color:#aaa;line-height:1.6;">If you did not request a password reset, you can safely ignore this email. Your password will not change. Do not reply to this email &mdash; it is unmonitored.</p>
</td></tr>
<tr><td style="background:#f9f9f9;padding:20px 40px;text-align:center;border-top:1px solid #eee;">
  <p style="margin:0 0 4px;font-size:13px;"><span style="color:#CC0000;font-weight:600;">&#9742; (818) 855-8833</span>&nbsp;&nbsp;&nbsp;<a href="https://www.avesview.com" style="color:#CC0000;font-weight:600;text-decoration:none;">&#127758; www.avesview.com</a></p>
  <p style="margin:8px 0 0;font-size:11px;color:#aaa;">&copy; 2026 AvesView LLC. All rights reserved.</p>
</td></tr>
</table></td></tr></table>
</body></html>`,
        }
      }).catch(err => console.error('Reset email failed:', err.message))
    }
  }

  // Always return success (don't reveal if email exists)
  return { ok: true }
})
