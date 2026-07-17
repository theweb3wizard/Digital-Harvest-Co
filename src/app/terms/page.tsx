import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service — Digital Harvest Co.',
}

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl">Terms of Service</h1>
      <p className="mt-2 text-sm text-charcoal/40">Last updated: July 2026</p>

      <div className="mt-8 space-y-5 text-sm leading-relaxed text-charcoal/70">
        <h2 className="font-serif text-lg font-bold text-charcoal">Digital Products</h2>
        <p>
          All products sold on Digital Harvest Co. are digital downloads. No physical items are shipped.
          Upon completing your purchase, you will receive a download link via email and in your account.
        </p>

        <h2 className="font-serif text-lg font-bold text-charcoal">Refunds</h2>
        <p>
          Due to the nature of digital products, all sales are final. If you experience technical issues
          accessing your download, contact support@digitalharvest.co and we will help resolve the issue.
        </p>

        <h2 className="font-serif text-lg font-bold text-charcoal">License &amp; Usage</h2>
        <p>
          Purchased products are licensed for personal use only. You may not resell, redistribute, or
          share the digital files with others. Each purchase is for a single user.
        </p>

        <h2 className="font-serif text-lg font-bold text-charcoal">Account Responsibility</h2>
        <p>
          You are responsible for maintaining access to the email address used at checkout. Download
          links are sent to that email and are available in your account dashboard.
        </p>

        <h2 className="font-serif text-lg font-bold text-charcoal">Changes</h2>
        <p>
          We reserve the right to update these terms at any time. Continued use of the site after changes
          constitutes acceptance of the updated terms.
        </p>
      </div>
    </div>
  )
}
