'use client'

import Button from '@/components/ui/Button'
import { useState } from 'react'

interface BuyButtonProps {
  productName: string
  paddlePriceId: string | null
}

export default function BuyButton({ productName, paddlePriceId }: BuyButtonProps) {
  const [loading, setLoading] = useState(false)

  async function handleCheckout() {
    if (!paddlePriceId) return

    setLoading(true)

    try {
      const Paddle = window.Paddle
      if (Paddle) {
        await Paddle.Checkout.open({
          settings: {
            displayMode: 'overlay',
            allowLogout: false,
          },
          items: [{ priceId: paddlePriceId, quantity: 1 }],
        })
      }
    } finally {
      setLoading(false)
    }
  }

  if (!paddlePriceId) {
    return (
      <Button disabled variant="primary" size="lg">
        Coming Soon
      </Button>
    )
  }

  return (
    <Button onClick={handleCheckout} loading={loading} variant="primary" size="lg">
      Buy {productName}
    </Button>
  )
}
