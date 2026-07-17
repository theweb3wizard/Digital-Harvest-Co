import Image from 'next/image'

interface ProductCardProps {
  name: string
  slug: string
  price: number
  compareAtPrice: number | null
  imageUrl: string | null
  categoryName: string | null
  format: string | null
}

export default function ProductCard({
  name,
  slug,
  price,
  compareAtPrice,
  imageUrl,
  categoryName,
  format,
}: ProductCardProps) {
  return (
    <a
      href={`/product/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-sage/10 bg-cream shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sage/5">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-8">
            <div className="text-center">
              <svg className="mx-auto mb-2 h-12 w-12 text-sage/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-xs text-sage/30">{categoryName || 'Product'}</span>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {categoryName && (
            <span className="mb-1 inline-block text-[11px] font-medium uppercase tracking-widest text-sage/50">
              {categoryName}
            </span>
          )}
          <h3 className="font-serif text-lg font-semibold leading-snug text-charcoal">{name}</h3>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-terracotta">${Number(price).toFixed(2)}</span>
          {compareAtPrice && (
            <span className="text-sm text-charcoal/40 line-through">${Number(compareAtPrice).toFixed(2)}</span>
          )}
        </div>
        {format && (
          <span className="rounded-full bg-sage/10 px-3 py-0.5 text-[11px] font-medium text-sage">
            {format}
          </span>
        )}
      </div>
      </div>
    </a>
  )
}
