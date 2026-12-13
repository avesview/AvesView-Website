import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const supabase = createClient(config.public.supabaseUrl, config.supabaseServiceKey)
  const body = await readBody(event)
  const { userId, status } = body

  if (!userId || !status) throw createError({ statusCode: 400, message: 'userId and status required' })
  if (!['pending', 'approved', 'denied'].includes(status)) throw createError({ statusCode: 400, message: 'Invalid status' })

  const { error } = await supabase.from('profiles').update({ status }).eq('id', userId)
  if (error) throw createError({ statusCode: 500, message: error.message })

  // Send approval email if status = approved
  if (status === 'approved') {
    await $fetch('/api/admin/approve-user', {
      method: 'POST',
      body: { userId }
    }).catch(() => {})
  }

  return { ok: true }
})
