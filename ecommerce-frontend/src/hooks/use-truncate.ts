import { useState, useEffect } from 'react'

export function useTruncate(text: string, maxLength: number) {
  const [truncatedText, setTruncatedText] = useState(text)

  useEffect(() => {
    const truncate = () => {
      if (text.length > maxLength) {
        setTruncatedText(text.substring(0, maxLength - 3) + '...')
      } else {
        setTruncatedText(text)
      }
    }

    truncate()
    window.addEventListener('resize', truncate)

    return () => {
      window.removeEventListener('resize', truncate)
    }
  }, [text, maxLength])

  return truncatedText
}
