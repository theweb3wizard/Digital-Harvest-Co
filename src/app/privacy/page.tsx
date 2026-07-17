import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — Digital Harvest Co.',
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-charcoal/40">Last updated: July 2026</p>

      <div className="mt-8 space-y-5 text-sm leading-relaxed text-charcoal/70">
        <h2 className="font-serif text-lg font-bold text-charcoal">Information We Collect</h2>
        <p>
          When you make a purchase, we collect your name, email address, and payment details (processed
          securely by Paddle). When you subscribe to our newsletter, we collect your email address.
        </p>

        <h2 className="font-serif text-lg font-bold text-charcoal">How We Use Your Information</h2>
        <p>
          We use your information to fulfill orders, send download links, provide customer support, and
          send occasional product updates if you&apos;ve subscribed. We do not sell your personal
          information to third parties.
        </p>

        <h2 className="font-serif text-lg font-bold text-charcoal">Payment Processing</h2>
        <p>
          All payments are handled by Paddle.com. We do not store or process credit card details. Paddle
          may collect additional information as described in their privacy policy.
        </p>

        <h2 className="font-serif text-lg font-bold text-charcoal">Data Retention</h2>
        <p>
          We retain your order data for as long as necessary to provide download access and comply with
          tax obligations. You may request deletion of your data by contacting us.
        </p>

        <h2 className="font-serif text-lg font-bold text-charcoal">Contact</h2>
        <p>
          For privacy-related inquiries, contact us at support@digitalharvest.co.
        </p>
      </div>
    </div>
  )
}
