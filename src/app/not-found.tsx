import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <span className="font-serif text-7xl font-bold text-sage/20">404</span>
      <h1 className="-mt-3 font-serif text-3xl font-bold text-charcoal">Page not found</h1>
      <p className="mt-3 text-charcoal/60">
        This page doesn&apos;t exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta/90"
      >
        Back to Shop
      </Link>
    </div>
  )
}
