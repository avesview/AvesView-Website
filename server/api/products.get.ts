import { createClient } from '@supabase/supabase-js'

export default defineCachedEventHandler(async (event) => {
  const config = useRuntimeConfig()

  const supabase = createClient(
    config.public.supabaseUrl,
    config.supabaseServiceKey
  )

  const { data: productRows, error: productErr } = await supabase
    .from('products')
    .select('*')
    .order('title')

  if (productErr) throw createError({ statusCode: 500, message: productErr.message })

  const { data: variantRows, error: variantErr } = await supabase
    .from('product_variants')
    .select('*')
    .order('price')

  if (variantErr) throw createError({ statusCode: 500, message: variantErr.message })

  // Group variants by product_id
  const variantsByProduct: Record<string, any[]> = {}
  for (const v of (variantRows || [])) {
    if (!variantsByProduct[v.product_id]) variantsByProduct[v.product_id] = []
    variantsByProduct[v.product_id].push({
      asin: v.asin,
      sku: v.sku,
      color: v.color,
      length: v.length,
      price: parseFloat(v.price) || 0,
      image: v.image,
      inStock: v.in_stock,
      warehouseQty: v.warehouse_qty,
      warehouseLocation: v.warehouse_location,
    })
  }

  return (productRows || []).map(p => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    category: p.category,
    description: p.description,
    variants: variantsByProduct[p.id] || [],
  }))
}, {
  maxAge: 60,       // Cache for 60 seconds at the edge
  name: 'products',
  getKey: () => 'all',
})
