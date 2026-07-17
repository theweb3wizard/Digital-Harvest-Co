import Link from 'next/link'

export default function ThankYouPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-sage/10">
        <svg className="h-8 w-8 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="font-serif text-3xl font-bold text-charcoal">Thank You!</h1>
      <p className="mt-3 text-charcoal/60">
        Your order is confirmed. Check your email for download instructions, or visit{' '}
        <Link href="/my-downloads" className="font-medium text-terracotta hover:underline">
          My Downloads
        </Link>{' '}
        to access your purchase.
      </p>
    </div>
  )
}
