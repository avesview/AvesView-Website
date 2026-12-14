import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)
  const { userId } = body

  if (!userId) throw createError({ statusCode: 400, message: 'userId required' })

  const supabase = createClient(config.public.supabaseUrl, config.supabaseServiceKey)

  const { data: profile } = await supabase
    .from('profiles')
    .select('email, contact_name, company_name, account_number')
    .eq('id', userId)
    .single()

  if (!profile) return { ok: false, message: 'Profile not found' }

  const accountNum = profile.account_number
    ? 'AC' + String(profile.account_number).padStart(6, '0')
    : null

  if (config.resendApiKey && profile.email) {
    const html = `<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#f0f0f0;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f0f0;padding:30px 0;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;max-width:600px;width:100%;">

  <!-- Header -->
  <tr><td style="padding:28px 40px 20px;text-align:center;border-bottom:1px solid #eee;">
    <img src="https://avesview.com/logo.jpg" alt="AvesView" style="width:180px;height:auto;" />
    <div style="margin-top:10px;"><span style="color:#CC0000;">— </span><span style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#333;">WHOLESALE LOW VOLTAGE SUPPLIER</span><span style="color:#CC0000;"> —</span></div>
  </td></tr>

  <!-- Icon + Title -->
  <tr><td style="padding:36px 40px 8px;text-align:center;">
    <div style="display:inline-block;background:#f0fdf4;border-radius:50%;width:70px;height:70px;line-height:70px;margin-bottom:16px;font-size:34px;">✅</div>
    <h1 style="margin:0 0 8px;font-size:26px;font-weight:800;color:#0A0A0A;">Account Approved!</h1>
    <p style="margin:0;color:#888;font-size:14px;">Welcome to the AvesView wholesale network.</p>
  </td></tr>

  <!-- Body -->
  <tr><td style="padding:24px 40px 8px;">
    <p style="margin:0 0 6px;font-size:15px;font-weight:700;color:#0A0A0A;">Hi ${profile.contact_name},</p>
    <p style="margin:0 0 20px;font-size:15px;color:#555;line-height:1.6;">
      Great news — your wholesale account for <strong>${profile.company_name}</strong> has been approved. You now have full access to our wholesale pricing catalog and ordering system.
    </p>

    ${accountNum ? `
    <!-- Account number badge -->
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
    <tr><td style="background:#f9f9f9;border:1px solid #eee;border-radius:10px;padding:14px 20px;">
      <span style="font-size:12px;color:#888;text-transform:uppercase;letter-spacing:1px;">Your Account Number</span>
      <div style="font-size:22px;font-weight:900;color:#CC0000;font-family:monospace;letter-spacing:2px;margin-top:4px;">${accountNum}</div>
      <span style="font-size:11px;color:#aaa;">Keep this for your records</span>
    </td></tr></table>
    ` : ''}

    <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding-bottom:24px;">
      <a href="https://avesview.com/products" style="display:inline-block;background:#CC0000;color:#fff;text-decoration:none;font-size:16px;font-weight:700;padding:16px 48px;border-radius:8px;">Browse Products &amp; Pricing &rarr;</a>
    </td></tr></table>
  </td></tr>

  <!-- Status tracker — all complete -->
  <tr><td style="padding:0 40px 28px;">
    <table width="100%" cellpadding="16" cellspacing="0" style="background:#f9f9f9;border-radius:8px;border:1px solid #eee;">
      <tr>
        <td style="text-align:center;width:33%;">
          <div style="font-size:22px;color:#22c55e;font-weight:900;">&#10003;</div>
          <div style="font-size:12px;font-weight:700;color:#0A0A0A;margin-top:4px;">Registration</div>
          <div style="font-size:11px;color:#22c55e;font-weight:700;">Completed</div>
        </td>
        <td style="text-align:center;width:33%;">
          <div style="font-size:22px;color:#22c55e;font-weight:900;">&#10003;</div>
          <div style="font-size:12px;font-weight:700;color:#0A0A0A;margin-top:4px;">Account Review</div>
          <div style="font-size:11px;color:#22c55e;font-weight:700;">Approved</div>
        </td>
        <td style="text-align:center;width:33%;">
          <div style="font-size:22px;color:#22c55e;font-weight:900;">&#10003;</div>
          <div style="font-size:12px;font-weight:700;color:#0A0A0A;margin-top:4px;">Full Access</div>
          <div style="font-size:11px;color:#22c55e;font-weight:700;">Unlocked</div>
        </td>
      </tr>
    </table>
  </td></tr>

  <!-- Disclaimer -->
  <tr><td style="padding:0 40px 24px;border-top:1px solid #eee;">
    <p style="margin:16px 0 0;font-size:13px;color:#555;line-height:1.6;">Any questions? Reply to this email or call <a href="tel:8188558833" style="color:#CC0000;text-decoration:none;">(818) 855-8833</a>.</p>
  </td></tr>

  <!-- Footer -->
  <tr><td style="background:#f9f9f9;padding:20px 40px;text-align:center;border-top:1px solid #eee;">
    <p style="margin:0 0 4px;font-size:13px;"><span style="color:#CC0000;font-weight:600;">&#9742; (818) 855-8833</span>&nbsp;&nbsp;&nbsp;<a href="https://www.avesview.com" style="color:#CC0000;font-weight:600;text-decoration:none;">&#127758; www.avesview.com</a></p>
    <p style="margin:8px 0 0;font-size:11px;color:#aaa;">&copy; 2026 AvesView LLC. All rights reserved.</p>
  </td></tr>

</table></td></tr></table>
</body></html>`

    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.resendApiKey}`, 'Content-Type': 'application/json' },
      body: {
        from: 'AvesView <noreply@avesview.com>',
        to: profile.email,
        subject: '✅ Your AvesView wholesale account is approved!',
        html,
      }
    }).catch((err: any) => console.error('Email failed:', err.message))
  }

  return { ok: true }
})
