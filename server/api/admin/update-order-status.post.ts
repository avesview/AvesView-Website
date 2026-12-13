import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const supabase = createClient(config.public.supabaseUrl, config.supabaseServiceKey)
  const body = await readBody(event)
  const { orderId, status } = body

  if (!orderId || !status) throw createError({ statusCode: 400, message: 'orderId and status required' })

  const { error } = await supabase.from('orders').update({ status }).eq('id', orderId)
  if (error) throw createError({ statusCode: 500, message: error.message })

  return { ok: true }
})
