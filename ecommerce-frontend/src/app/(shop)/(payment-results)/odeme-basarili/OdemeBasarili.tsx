'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { CheckCircle2 } from 'lucide-react'
import { Order } from '@/lib/types/Order'
import { event } from '@/lib/fpixel'
import redirectHard from '@/lib/redirectHard'
import { sendGTMEvent } from '@next/third-parties/google'
import { NODE_ENV } from '@/lib/server-constants'
import { refreshCartSession } from '@/ecommerce/cart'
import { SHIPPING_COST } from '@/lib/client-constants'
import { client_getAccuratePrice } from "@/lib/client/discountUtils"
import { useDiscount } from '@/hooks/use-discount'

export default function OdemeBasarili({ fetchedOrder }: { fetchedOrder: Order }) {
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
                status: 'completed',
            }, { eventID: order.merchant_oid })

            // shaping products in cart for google analytics
            type Item = {
                item_id?: string;
                item_name?: string;
                price?: string;
                [key: string]: any;
            }

            const items = [] as Item[]

            order.cart.products.forEach(product => {
                const item = {} as Item

                item.item_id = product.product._id;
                item.item_name = product.product.name;
                item.price = Number(client_getAccuratePrice(hasDiscount ?? false, product.product)).toFixed(2);

                if (product.product.categories === undefined) {
                    return null;
                }

                product.product.categories.forEach((category, index) => {
                    item[`item_category_${index === 0 ? 0 : index}`] = category.category;
                });

                items.push(item)
            })

            // google analytics
            sendGTMEvent({
                event: 'purchase',
                ecommerce: {
                    transaction_id: order.merchant_oid,
                    value: (order.payment_amount / 100).toFixed(2),
                    currency: 'TRY',
                    shipping: order.freeShipping ? Number(SHIPPING_COST) : 0,
                    coupon: order.cart.coupon,
                    items: items,
                }
            })

            // google analytics
            sendGTMEvent({
                event: 'conversion',
                ecommerce: {
                    transaction_id: order.merchant_oid,
                    value: (order.payment_amount / 100).toFixed(2),
                    currency: 'TRY',
                    shipping: order.freeShipping ? Number(SHIPPING_COST) : 0,
                    coupon: order.cart.coupon,
                    items: items,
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
                    <h1 className="text-3xl font-bold text-gray-800 text-center">Ödeme Başarılı.</h1>
                    <p className="text-gray-600 text-center"><strong>{order.email}'a</strong> sipariş bilgilerini 10 dakika içinde ileteceğiz 🤗</p>
                    {error && <p className="text-red-500 text-center">{error}</p>}
                    {order?.order_no && <p className="text-gray-600 text-center">Sipariş no <span className="text-primary-color font-bold">#{order?.order_no}</span></p>}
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