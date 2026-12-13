import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const supabase = createClient(config.public.supabaseUrl, config.supabaseServiceKey)

  // Verify caller is admin
  const authHeader = getHeader(event, 'authorization')
  if (authHeader) {
    const token = authHeader.replace('Bearer ', '')
    const { data: { user } } = await supabase.auth.getUser(token)
    if (user) {
      const { data: callerProfile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
      if (!callerProfile || callerProfile.role !== 'admin') {
        throw createError({ statusCode: 403, message: 'Forbidden' })
      }
    }
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw createError({ statusCode: 500, message: error.message })
  return data || []
})
