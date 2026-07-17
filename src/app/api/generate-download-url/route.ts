import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { createServerSupabaseClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { orderId, slug } = await request.json()

    if (!orderId || !slug) {
      return NextResponse.json({ error: 'Missing orderId or slug' }, { status: 400 })
    }

    const admin = createAdminClient()

    const { data: customer } = await admin
      .from('customers')
      .select('id')
      .eq('auth_user_id', user.id)
      .single()

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 })
    }

    const { data: order } = await admin
      .from('orders')
      .select('id, product_id, status')
      .eq('id', orderId)
      .eq('customer_id', customer.id)
      .single()

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    if (order.status !== 'completed') {
      return NextResponse.json({ error: 'Order is not completed' }, { status: 403 })
    }

    const { data: product } = await admin
      .from('products')
      .select('slug')
      .eq('id', order.product_id)
      .single()

    if (!product || product.slug !== slug) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    const filePath = `products/${slug}.pdf`

    const { data: signedUrlData, error: signedUrlError } = await admin
      .storage
      .from('product-files')
      .createSignedUrl(filePath, 60)

    if (signedUrlError || !signedUrlData) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }

    await admin.from('downloads').insert({
      order_id: orderId,
      product_id: order.product_id,
      ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null,
    })

    return NextResponse.json({ url: signedUrlData.signedUrl })
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
