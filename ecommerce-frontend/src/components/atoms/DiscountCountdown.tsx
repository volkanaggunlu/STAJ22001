'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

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

export default function DiscountCountdown({ endDate, title }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(calculateTimeLeft())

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

  const timerComponents = timeLeft
    ? Object.keys(timeLeft).map((interval) => {
      const value = timeLeft[interval as keyof TimeLeft] // Explicit type assertion

      if (!value) {
        return null
      }

      return (
        <motion.div
          key={interval}
          className="flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-700 rounded-lg p-2 md:p-4 shadow-lg"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            className="text-2xl md:text-4xl lg:text-5xl font-bold text-white"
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
    <div className="w-full max-w-md mx-auto p-2 md:p-6 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 rounded-xl shadow-2xl">
      <h2 className="text-lg md:text-3xl font-bold text-white text-center mb-4 md:mb-6 whitespace-pre-wrap before:content-['\A'] before:whitespace-pre-wrap before:hidden before:md:inline">
        {title.split(' ').length <= 6 ? title.replace(/(\S+\s*){3}/g, '$&\n') : title.replace(/\./g, '.\n')}
      </h2>
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        {timerComponents?.length ? timerComponents : <span className="text-white">Süren Bitti!</span>}
      </div>
    </div>
  )
}
