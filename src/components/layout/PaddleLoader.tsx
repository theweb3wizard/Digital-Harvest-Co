'use client'

import { useEffect } from 'react'

const PADDLE_CLIENT_TOKEN = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN

declare global {
  interface Window {
    Paddle?: {
      Environment: { set: (mode: string) => void }
      Initialize: (config: { token: string }) => void
      Checkout: { open: (config: Record<string, unknown>) => Promise<void> }
    }
  }
}

export default function PaddleLoader() {
  useEffect(() => {
    if (!PADDLE_CLIENT_TOKEN) return
    if (window.Paddle) return

    const script = document.createElement('script')
    script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js'
    script.async = true
    script.onload = () => {
      window.Paddle!.Environment.set('PASSTHROUGH')
      window.Paddle!.Initialize({ token: PADDLE_CLIENT_TOKEN })
    }
    document.head.appendChild(script)
  }, [])

  return null
}
