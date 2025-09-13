'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { CheckCircle2 } from 'lucide-react'
import { getOrder } from '@/ecommerce/orders'
import { useSearchParams } from 'next/navigation'
import { event } from '@/lib/fpixel'
import { Order } from '@/lib/types/Order'
import redirectHard from '@/lib/redirectHard'
import { sendGTMEvent } from '@next/third-parties/google'
import { NODE_ENV } from '@/lib/server-constants'
import { refreshCartSession } from '@/ecommerce/cart'
import { client_getAccuratePrice } from "@/lib/client/discountUtils"
import { useDiscount } from '@/hooks/use-discount'

export default function OdemeBasariliHavale({ fetchedOrder }: { fetchedOrder: Order }) {
  const [error, setError] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const order = fetchedOrder

  const { discountInfo } = useDiscount();
  const hasDiscount = discountInfo?.hasDiscount;

  useEffect(() => {
    setIsVisible(true)
    confetti({
      particleCount: 70,
      spread: 100,
      origin: { y: 0.6 }
    })
    refreshCartSession();
  }, [])

  useEffect(() => {
    if (!fetchedOrder) {
      setError('Sipariş Bulunamadı')
      return;
    }

    if (
      NODE_ENV === 'production' && // only track in production
      order.payment_amount &&
      order.cart.products &&
      order.cart.products.length > 0
    ) {
      event('Purchase', {
        value: (order.payment_amount / 100).toFixed(2),
        currency: 'TRY',
        content_ids: order.cart.products.map(product => product.product._id),
        content_type: 'product',
        contents: order.cart.products.map(product => ({
          id: product.product._id,
          quantity: product.quantity,
          bundledProducts: product.bundledProducts,
        })),
        num_items: order.cart.products.reduce((acc, product) => acc + product.quantity, 0),
        order_id: order.merchant_oid,
        status: 'completed'
      }, { eventID: order.merchant_oid })

      // google analytics
      sendGTMEvent({
        event: 'purchase',
        ecommerce: {
          transaction_id: order.merchant_oid,
          value: (order.payment_amount / 100).toFixed(2),
          currency: 'TRY',
          items: order.cart.products.map(product => ({
            item_id: product.product._id,
            item_name: product.product.name,
            quantity: product.quantity,
            bundledProducts: product.bundledProducts,
          })),
        }
      })

      sendGTMEvent({
        event: 'conversion',
        ecommerce: {
          transaction_id: order.merchant_oid,
          value: (order.payment_amount / 100).toFixed(2),
          currency: 'TRY',
          items: order.cart.products.map(product => ({
            item_id: product.product._id,
            item_name: product.product.name,
            price: client_getAccuratePrice(hasDiscount ?? false, product.product),
            quantity: product.quantity,
            bundledProducts: product.bundledProducts,
          })),
        }
      })
    }
  }, [order])

  const onClick = () => {
    redirectHard(`/kargo-takip?id=${order.merchant_oid}`)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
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
            <CheckCircle2 className="w-24 h-24 text-green-500" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 text-center">{error ? null : "Sipariş Başarılı."}</h1>
          <span className="text-red-500" >{error ? error : null}</span>
          <p className="text-gray-600 text-center">Ödemenizi onayladığımızda e-mail ileteceğiz 🤗</p>
          {order?.order_no && <p className="text-gray-600 text-center">Sipariş no <span className="text-primary-color font-bold">#{order?.order_no}</span></p>}
          <p className="text-gray-600 text-center">
            T.C. Ziraat Bankası <strong><span className='text-red-600'>TL hesabı</span></strong>:<br />
            <strong>
              Alıcı: Self Tekstil Limited Şirketi<br />
              IBAN: TR50 0001 0011 4597 8002 6950 01<br />
              <span className="text-red-600">Lütfen siparişteki isminizi belirtiniz.</span>
            </strong>
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-primary-color to-primary-color text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition duration-200"
            onClick={onClick}
          >
            Sipariş Durumuna Göz At
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}