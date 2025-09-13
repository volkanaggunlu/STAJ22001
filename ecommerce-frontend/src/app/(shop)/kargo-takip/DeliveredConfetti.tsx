'use client'

import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import { Status } from '@/lib/types/Status'

export function DeliveryConfetti({ status }: { status: Status }) {
  const [hasTriggered, setHasTriggered] = useState(false)

  useEffect(() => {
    if (status === 'delivered' && !hasTriggered) {
        confetti({
            particleCount: 70,
            spread: 100,
            origin: { y: 0.6 }
        })
      setHasTriggered(true)
    }
  }, [status, hasTriggered])

  return null // This component doesn't render anything visible
}
