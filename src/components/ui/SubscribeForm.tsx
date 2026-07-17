'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'

interface SubscribeFormProps {
  className?: string
}

export default function SubscribeForm({ className = '' }: SubscribeFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    const res = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })

    if (res.ok) {
      setStatus('success')
      setMessage('Thanks for subscribing!')
      setEmail('')
    } else {
      const data = await res.json()
      setStatus('error')
      setMessage(data.error || 'Something went wrong.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        required
        className="flex-1 rounded-full border border-sage/20 bg-white px-5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/30 focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta"
      />
      <Button type="submit" variant="primary" size="md" loading={status === 'loading'}>
        Subscribe
      </Button>
      {message && (
        <p className={`mt-2 text-xs sm:mt-0 sm:self-center ${status === 'success' ? 'text-sage' : 'text-red-500'}`}>
          {message}
        </p>
      )}
    </form>
  )
}
