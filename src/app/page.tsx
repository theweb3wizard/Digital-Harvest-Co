import { createServerSupabaseClient } from '@/lib/supabase/server'
import SubscribeForm from '@/components/ui/SubscribeForm'
import ProductCard from '@/components/product/ProductCard'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const supabase = await createServerSupabaseClient()

  const { data: products } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('published', true)
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full bg-sage/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-sage">
            Digital Harvest Co.
          </span>
          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
            Thoughtfully crafted
            <span className="block text-terracotta">digital products</span>
          </h1>
          <p className="mt-4 text-lg text-charcoal/60 sm:text-xl">
            Planners, trackers, and templates for students, nonprofits, and chronic illness management.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-charcoal">All Products</h2>
          <span className="text-sm text-charcoal/40">
            {products?.length ?? 0} {products?.length === 1 ? 'product' : 'products'}
          </span>
        </div>
        {products && products.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                slug={product.slug}
                price={product.price}
                compareAtPrice={product.compare_at_price}
                imageUrl={product.image_storage_path}
                categoryName={product.category?.name ?? null}
                format={product.format}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-sage/20 p-12 text-center">
            <p className="font-serif text-lg text-charcoal/50">Products arriving soon.</p>
          </div>
        )}

        <div className="mt-20 rounded-2xl bg-sage/5 p-8 sm:p-12">
          <div className="mx-auto max-w-lg text-center">
            <h3 className="font-serif text-xl font-bold text-charcoal">Join the Harvest</h3>
            <p className="mt-2 text-sm text-charcoal/60">
              Be the first to know about new products, tips, and exclusive offers.
            </p>
            <SubscribeForm className="mt-6" />
          </div>
        </div>
      </section>
    </>
  )
}
