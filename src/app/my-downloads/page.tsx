'use client'

import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { Order } from '@/types'
import type { User } from '@supabase/supabase-js'
import { formatCurrency, formatDate } from '@/lib/utils'
import Button from '@/components/ui/Button'

export default function MyDownloadsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [magicLinkSent, setMagicLinkSent] = useState(false)
  const [error, setError] = useState('')
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    if (!user) return
    supabase
      .from('orders')
      .select('*, product:products(name, slug, image_storage_path)')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setOrders(data as unknown as Order[])
      })
  }, [user])

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setMagicLinkSent(false)

    const redirectTo = `${window.location.origin}/my-downloads`
    const { error: err } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo },
    })

    if (err) {
      setError(err.message)
    } else {
      setMagicLinkSent(true)
    }
  }

  async function handleDownload(productSlug: string, orderId: number) {
    const res = await fetch('/api/generate-download-url', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, slug: productSlug }),
    })
    if (!res.ok) {
      alert('Unable to generate download link. Please try again.')
      return
    }
    const { url } = await res.json()
    window.open(url, '_blank')
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-sm text-charcoal/40">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-2xl border border-sage/10 bg-cream p-8 shadow-sm">
          <h1 className="font-serif text-2xl font-bold text-charcoal">My Downloads</h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Sign in with your email to view your purchased products.
          </p>
          <form onSubmit={handleMagicLink} className="mt-6 space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="w-full rounded-full border border-sage/20 bg-white px-5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/30 focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
            />
            <Button type="submit" variant="primary" className="w-full">
              Send Magic Link
            </Button>
          </form>
          {magicLinkSent && (
            <p className="mt-4 text-center text-sm text-sage">Check your email for the sign-in link.</p>
          )}
          {error && <p className="mt-4 text-center text-sm text-red-500">{error}</p>}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl font-bold text-charcoal">My Downloads</h1>
      <p className="mt-1 text-sm text-charcoal/50">{orders.length} order{orders.length !== 1 ? 's' : ''}</p>

      {orders.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-sage/20 p-12 text-center">
          <p className="font-serif text-lg text-charcoal/50">No purchases yet.</p>
          <Link href="/" className="mt-3 inline-block text-sm font-medium text-terracotta hover:underline">
            Browse the shop
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between rounded-xl border border-sage/10 bg-cream p-5 shadow-sm"
            >
              <div>
                <h3 className="font-serif font-semibold text-charcoal">
                  {order.product?.name ?? 'Unknown Product'}
                </h3>
                <p className="mt-0.5 text-xs text-charcoal/40">{formatDate(order.created_at)}</p>
                <p className="text-xs text-charcoal/40">
                  {formatCurrency(Number(order.amount), order.currency)}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload(order.product!.slug, order.id)}
              >
                Download
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
