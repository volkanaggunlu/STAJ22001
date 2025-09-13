'use client' // Error boundaries must be Client Components

import { Button } from '@/components/ui/button'
import { refreshCartSession } from '@/ecommerce/cart'
import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)

    const handleCookies = async () => {
      await refreshCartSession();
    }

    handleCookies();
  }, [error])

  return (
    <div>
      <h2>Birşeyler yanlış gitti!</h2>
      <Button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Tekrar Deneyin.
      </Button>
      <p>Buton ile düzelmediği takdirde lütfen ana sayfaya dönüp bir daha deneyiniz ya da bizimle iletişime geçiniz: +0543 361 3673</p>
    </div>
  )
}