'use client'

import { Minus, Plus, Trash } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { formatImageURL } from '@/lib/shared/utils'
import Image from 'next/image'
import { increaseQuantity, decreaseQuantity, removeFromCart } from "@/ecommerce/cart";
import { CartProduct } from '@/lib/types/Cart'
import ShowBundledProducts from './ShowBundledProducts'
import { Product } from '@/lib/types/Product'
import { client_getAccuratePrice } from '@/lib/client/discountUtils'
import { useDiscount } from '@/hooks/use-discount'
import { useEffect, useState } from 'react'
import { useTruncate } from '@/hooks/use-truncate'
import Loading from '../atoms/Loading'
import { useCart } from '@/hooks/use-cart'

interface ProductCardProps {
    cartProduct: CartProduct
    products: CartProduct[]
    setProducts?: any
    state?: any
    enabled?: boolean
}

export default function CartProductCard({
    cartProduct,
    products,
    setProducts,
    state,
    enabled = true,
}: ProductCardProps) {
    const { product, bundledProducts } = cartProduct

    const [fetching, setFetching] = useState(false)

    const { _id, name, price, slug, discountedPrice } = product

    let { discountInfo } = useDiscount();
    const hasDiscount = discountInfo?.hasDiscount;

    const setCart = useCart().setCart

    const [maxLength, setMaxLength] = useState(25)

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 360) {
                setMaxLength(9)
            } else if (window.innerWidth < 400) {
                setMaxLength(12)
            } else if (window.innerWidth < 440) {
                setMaxLength(20)
            } else if (window.innerWidth < 480) {
                setMaxLength(25)
            } else {
                setMaxLength(50)
            }
        }

        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const truncatedName = useTruncate(name ?? "Yükleniyor...", maxLength)

    if (!_id || !name || !slug || (!discountedPrice && !price) || !product.images || !product.images[0]) {
        return <p>Birşeyler Yanlış. Ürün bilgileri bulunamadı. Lütfen bizimle iletişime geçin. Lütfen!</p>
    }

    const inc = async () => {
        setFetching(true)
        setProducts((prev: any) => prev.map((item: CartProduct) => item.product._id === _id ? { ...item, quantity: cartProduct.quantity + 1 } : item))
        await increaseQuantity(cartProduct)
        setFetching(false)
    }

    const dec = async () => {
        setFetching(true)
        setProducts((prev: any) => prev.map((item: CartProduct) => item.product._id === _id ? { ...item, quantity: cartProduct.quantity - 1 } : item))
        await decreaseQuantity(cartProduct)
        setFetching(false)
    }

    const remove = async () => {
        setFetching(true)
        let productToRemove: CartProduct | null = null;

        let newProducts;

        products.forEach((cartProduct: CartProduct, i: number) => {
            if (cartProduct.product._id === _id) {
                if (!bundledProducts || bundledProducts.length <= 1) {
                    // it is not a bundled product. 
                    newProducts = products.filter((item: CartProduct) => item.product._id !== _id)
                    productToRemove = cartProduct;
                } else {
                    // it is a bundled product
                    if (bundledProducts.every((bundledProduct: Product, index) => {
                        return bundledProduct._id === cartProduct.bundledProducts[index]._id
                    })) {
                        // this is the right bundled product
                        newProducts = [...products.slice(0, i), ...products.slice(i + 1)]
                        productToRemove = cartProduct;
                    } else {
                        // this is the wrong bundled product
                    }
                }
            }
        })

        setProducts(newProducts)

        if (!productToRemove) {
            return
        }

        setCart(await removeFromCart(productToRemove))
        setFetching(false)
    }

    // Helper function to check if product has a specific category
    const hasCategory = (categorySlug: string) => {
        return product.categories?.some(cat => {
            if (typeof cat.category === 'string') {
                return cat.category === categorySlug;
            } else {
                return cat.category.slug === categorySlug;
            }
        });
    };

    return (
        <Card className="">
            <CardContent className="p-0 flex">
                <div className="items-center w-full flex-row flex">
                    <Image src={formatImageURL(product.images.find(image => image.isThumbnail) ?? product.images[0], slug)}
                        alt={name} width={100} height={100} className="object-cover rounded-md mr-4" />
                    <div className='block'>
                        <div className="flex items-center">
                            <h3 className="font-semibold text-sm mb-1">{truncatedName}</h3>
                            {bundledProducts && bundledProducts.length > 0 ? (
                                <ShowBundledProducts bundledProducts={bundledProducts} />
                            ) : null}
                        </div>
                        <p className="text-sm text-text-color mb-2">{client_getAccuratePrice(hasDiscount ?? false, product)}₺</p>
                        <div className="flex items-center">
                            {!fetching ? <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => dec()}
                                disabled={!enabled || (cartProduct.quantity === 1 || state?.currentSection > 0)}
                            >
                                <Minus className="h-4 w-4" />
                            </Button> : <Loading className='h-8 w-8' spinClassName='h-4 w-4'/>}
                            <span className="mx-2 text-sm">{cartProduct.quantity}</span>
                            {!fetching ? <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => inc()}
                                disabled={!enabled || (state?.currentSection > 0) || slug==='hediye-paketi' || hasCategory("crosssell")}
                            >
                                <Plus className="h-4 w-4" />
                            </Button> : <Loading className='h-8 w-8' spinClassName='h-4 w-4'/>}
                            <p className="text-sm ml-2">{(Number(client_getAccuratePrice(hasDiscount ?? false, product)) * cartProduct.quantity).toFixed(2)}₺</p>
                        </div>
                    </div>
                </div>
                    {!fetching ? <Button
                        variant="ghost"
                        size="icon"
                        className="ml-2"
                        onClick={async () => await remove()}
                        disabled={!enabled || (state?.currentSection > 0)}
                    >
                        <Trash className="h-4 w-4" />
                    </Button> : <Loading className='h-8 w-8' spinClassName='h-4 w-4'/>}
            </CardContent>
        </Card>
    )
}