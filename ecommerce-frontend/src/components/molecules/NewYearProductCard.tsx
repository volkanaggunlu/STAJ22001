'use client'

import { useState } from 'react'
import Image from "next/image"
import Link from "next/link"
import { Sparkles, Gift } from 'lucide-react'
import { motion } from "framer-motion"
import { Product } from "@/lib/types/Product"
import { CURRENCY_SYMBOL } from "@/lib/client-constants"
import { cn, formatImageURL } from "@/lib/shared/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import AddToCartButton from "../atoms/AddToCartButton"
import { client_getAccuratePrice, client_productIsDiscounted } from '@/lib/client/discountUtils'
import { getDiscountedPrice, getFullPrice } from '@/lib/shared/utils'
import { useDiscount } from '@/hooks/use-discount'

interface NewYearProductCardProps {
    product: Product
    className?: string
}

export default function NewYearProductCard({ product, className }: NewYearProductCardProps) {
    const [isHovered, setIsHovered] = useState(false)

    const { discountInfo } = useDiscount();
    const hasDiscount = discountInfo?.hasDiscount;

    const discountPercentage = client_productIsDiscounted(hasDiscount ?? false, product)
        ? Math.round(((Number(getFullPrice(product)) - Number(getDiscountedPrice(product))) * 100) / Number(product.price))
        : 0

    return (
        <Card
            className={cn(
                "overflow-hidden transition-all duration-300 hover:shadow-lg",
                "bg-gradient-to-r from-red-100 to-green-100",
                className
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <CardContent className="p-4 flex items-center space-x-4">
                <Link href={`/urunler/${product.slug}`} className="">
                    <div className="relative w-36 h-36 sm:w-40 sm:h-40 overflow-hidden rounded-lg flex-shrink-0">
                        {product.images && product.slug && product.images.length > 0 && (
                            <Image
                                fill
                                className="object-cover transition-transform duration-300 hover:scale-105"
                                src={formatImageURL(product.images.find(image => image.isThumbnail) ?? product.images[0], product.slug)}
                                alt={product.name ?? "Product Image"}
                            />
                        )}
                        {discountPercentage > 0 && (
                            <div className="absolute top-0 left-0 bg-red-500 text-white px-2 py-1 rounded-br-lg text-xs font-bold">
                                {discountPercentage}% İNDİRİMLİ
                            </div>
                        )}
                        <div className="absolute bottom-2 left-2 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold transform shadow-md">
                            SINIRLI
                        </div>
                    </div>
                </Link>
                <div className="flex-grow min-w-0">
                    <Link href={`/urunler/${product.slug}`} className="">
                        <h2 className="text-base font-semibold line-clamp-2 mb-2">{product.name}</h2>
                        <div className="flex items-center space-x-2 mb-3">
                            <p className="text-xl font-bold text-primary">{client_getAccuratePrice(hasDiscount ?? false, product)}{CURRENCY_SYMBOL}</p>
                            {client_productIsDiscounted(hasDiscount ?? false, product) && (
                                <p className="line-through text-sm text-muted-foreground">{getFullPrice(product)}{CURRENCY_SYMBOL}</p>
                            )}
                        </div>
                    </Link>
                    {// VARYANT VE BUNDLE DÜZGÜN ÇALIŞMAYABİLİR!!!!
                        product.slug && (
                            (product.bundle && product.bundle.products && product.bundle.products.length > 1) ||
                            (product.variants && product.variants.length > 1)
                        ) ? (
                            <Button asChild className="w-full sm:w-auto">
                                Choose Options
                            </Button>
                        ) : (
                            <AddToCartButton product={product} className="w-full sm:w-auto" />
                        )}
                </div>
            </CardContent>
            {/* <NewYearDecorations isHovered={isHovered} /> */}
        </Card >
    )
}

function NewYearDecorations({ isHovered }: { isHovered: boolean }) {
    return (
        <>
            <motion.div
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-300 via-red-500 to-green-500"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            />
            <motion.div
                className="absolute bottom-0 right-0 w-full h-1 bg-gradient-to-r from-green-500 via-red-500 to-yellow-300"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            />
            <motion.div
                className="absolute top-2 right-2"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            >
                <Sparkles className="w-6 h-6 text-yellow-400" />
            </motion.div>
            <motion.div
                className="absolute bottom-2 left-2"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            >
                <Gift className="w-6 h-6 text-red-500" />
            </motion.div>
        </>
    )
}

