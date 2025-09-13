'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useDiscount } from '@/hooks/use-discount'
import { X } from 'lucide-react'

interface CountdownProps {
  endDate: Date
  title: string
}

interface TimeLeft {
  days: number
  saat: number
  dakika: number
  saniye: number
}

export default function DiscountCountdownHeader({ endDate, title }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(calculateTimeLeft())
  const { headerNoterOpen, setHeaderNoterOpen } = useDiscount()

  function calculateTimeLeft(): TimeLeft | null {
    const difference = +endDate - +new Date()

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        saat: Math.floor((difference / (1000 * 60 * 60)) % 24),
        dakika: Math.floor((difference / 1000 / 60) % 60),
        saniye: Math.floor((difference / 1000) % 60),
      }
    }

    return null
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearTimeout(timer)
  })

  const onClose = () => {
    setHeaderNoterOpen(false)
  }

  const timerComponents = timeLeft
    ? Object.keys(timeLeft).map((interval) => {
      const value = timeLeft[interval as keyof TimeLeft] // Explicit type assertion

      if (!value) {
        return null
      }

      return (
        <motion.div
          key={interval}
          className="flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-700 rounded-lg p-2 shadow-lg h-16"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            className="text-2xl font-bold text-white"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {value}
          </motion.span>
          <span className="text-xs md:text-sm text-purple-200 uppercase">{interval}</span>
        </motion.div>
      )
    })
    : null


  return (
    headerNoterOpen && <div className="flex flex-row justify-around items-center w-full max-w-full mx-auto p-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 shadow-2xl">
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-white hover:text-gray-200 transition-colors"
        aria-label="Close modal"
      >
        <X size={24} />
      </button>
      <h2 className="text-md font-bold text-white text-center  whitespace-pre-wrap before:content-['\A'] before:whitespace-pre-wrap before:hidden">
        {title.split(' ').length <= 6 ? title.replace(/(\S+\s*){3}/g, '$&\n') : title.replace(/\./g, '.\n')}
      </h2>
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        {timerComponents?.length ? timerComponents : <span className="text-white">Süren Bitti!</span>}
      </div>
    </div>
  )
}
