'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

interface CountdownProps {
    endDate: Date
    title: string
}

interface TimeLeft {
    saat: number
    dakika: number
    saniye: number
}

export default function DiscountCountdownModal({ endDate, title }: CountdownProps) {
    const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(calculateTimeLeft())
    const [isOpen, setIsOpen] = useState(true)
    const [showX, setShowX] = useState(false)

    const [isClient, setIsClient] = useState(false)

    useEffect(() => {
        setIsClient(true)
    }, [])

    const onClose = () => setIsOpen(false)

    function calculateTimeLeft(): TimeLeft | null {
        const difference = +endDate - +new Date()
        if (difference > 0) {
            return {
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

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowX(true)
        }, 4000)
    })

    const timerComponents = timeLeft
        ? (Object.keys(timeLeft) as Array<keyof TimeLeft>).map((interval) => {
            if (timeLeft[interval] === undefined) {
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
                        {timeLeft[interval]}
                    </motion.span>
                    <span className="text-xs md:text-sm text-purple-200 uppercase">{interval}</span>
                </motion.div>
            )
        })
        : []

    return (
        isClient && <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    className="fixed inset-x-0 bottom-0 z-50"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                        className="w-full mx-auto bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 rounded-t-xl shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative p-4 md:p-6">
                            {showX && <button
                                onClick={onClose}
                                className="absolute top-2 right-2 text-white hover:text-gray-200 transition-colors"
                                aria-label="Close modal"
                            >
                                <X size={24} />
                            </button>}
                            <h2 className="text-lg md:text-3xl font-bold text-white text-center mb-4 md:mb-6 whitespace-pre-wrap before:content-['\A'] before:whitespace-pre-wrap before:hidden before:md:inline">
                                {title.split(' ').length <= 6 ? title.replace(/(\S+\s*){3}/g, '$&\n'): title.replace(/\./g, '.\n')}
                            </h2>
                            <div className="grid grid-cols-3 gap-2 md:gap-4">
                                {timerComponents.length ? timerComponents : <span className="text-white">Süren Bitti!</span>}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
