import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import BuyButton from '@/components/product/BuyButton'
import JsonLd from '@/components/layout/JsonLd'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data: product } = await supabase
    .from('products')
    .select('name, description')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (!product) return { title: 'Product Not Found' }

  return {
    title: `${product.name} — Digital Harvest Co.`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()

  const { data: product } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (!product) notFound()

  const price = Number(product.price)
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description.replace(/<[^>]*>/g, '').slice(0, 200),
    offers: {
      '@type': 'Offer',
      price: price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={productSchema} />
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-sage/5">
          {product.image_storage_path ? (
            <Image
              src={product.image_storage_path}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="font-serif text-6xl text-sage/10">DHC</span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          {product.category && (
            <span className="mb-2 text-xs font-semibold uppercase tracking-widest text-sage">
              {product.category.name}
            </span>
          )}
          <h1 className="font-serif text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
            {product.name}
          </h1>
          <div className="mt-2 flex items-center gap-3">
            <span className="text-2xl font-bold text-terracotta">{formattedPrice}</span>
            {product.compare_at_price && (
              <span className="text-lg text-charcoal/40 line-through">
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
                  Number(product.compare_at_price)
                )}
              </span>
            )}
          </div>
          {product.format && (
            <span className="mt-3 inline-block rounded-full bg-sage/10 px-4 py-1 text-xs font-semibold text-sage">
              {product.format}
            </span>
          )}
          <div
            className="prose prose-sm mt-6 max-w-none text-charcoal/70"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
          <div className="mt-8">
            <BuyButton productName={product.name} paddlePriceId={product.paddle_price_id} />
          </div>
          <p className="mt-4 text-xs text-charcoal/30">
            Instant digital download &middot; No physical item shipped
          </p>
        </div>
      </div>
    </div>
  )
}
