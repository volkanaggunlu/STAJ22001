'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { XCircle } from 'lucide-react'
import redirectHard from '@/lib/redirectHard'

export default function Component() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const onRetry = () => {
    redirectHard('/cart')
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-red-400 via-orange-500 to-yellow-500">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: isVisible ? 1 : 0.8, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-white rounded-lg shadow-2xl p-8 m-4 max-w-sm w-full"
      >
        <div className="flex flex-col items-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 10 }}
          >
            <XCircle className="w-24 h-24 text-red-500" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 text-center">Ödeme Başarısız.</h1>
          <p className="text-gray-600 text-center">Üzgünüz, ödemeniz işlenemedi.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary-color to-primary-color text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition duration-200"
            onClick={onRetry}
          >
            Tekrar Dene
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}