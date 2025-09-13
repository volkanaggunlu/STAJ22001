'use client'

import { useState, useEffect, ChangeEvent } from 'react'

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

import { sendData } from '@/lib/service'
import { getFullPrice } from '@/lib/shared/utils'
import { getDiscountedPrice } from '@/lib/shared/utils'

import { getProductBySlug, getReviewsBySlug } from '@/ecommerce/products'

import { Product } from "@/lib/types/Product"
import { PagedReviews, Review } from '@/lib/types/Review'

import ReviewEdit from './ReviewEdit'
import ImageEdit from './ImageEdit'
import { ReviewForm } from '@/app/(shop)/urunler/[slug]/ReviewForm'

import { useSearchParams } from 'next/navigation'


export default function Component({ params }: { params: { slug: string } }) {
    const [product, setProduct] = useState<Product | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [description, setDescription] = useState(product?.description)
    const [price, setPrice] = useState(product ? getFullPrice(product) : null)
    const [discountedPrice, setDiscountedPrice] = useState(product ? getDiscountedPrice(product) : null)
    const [reviews, setReviews] = useState<PagedReviews>({ reviews: [], meta: { page: 1, totalPages: 1 } })
    
    const slug = params.slug

    useEffect(() => {
        const initProduct = async () => {
            if (slug) {
                try {
                    setIsLoading(true)
                    setError(null)
                    const _product = await getProductBySlug(slug)
                    if (_product) {
                        setProduct(_product)
                        setDescription(_product.description)
                        setPrice(getFullPrice(_product))
                        setDiscountedPrice(getDiscountedPrice(_product))
                    } else {
                        setError('Product not found')
                    }

                    const _reviews = await getReviewsBySlug(slug, 1, true)
                    if (_reviews) {
                        setReviews(_reviews)
                    } else {
                        setError('Failed to fetch reviews')
                    }
                } catch (err) {
                    setError('Failed to fetch product')
                    console.error(err)
                } finally {
                    setIsLoading(false)
                }
            } else {
                setError('No product slug provided')
                setIsLoading(false)
            }
        }

        initProduct()
    }, [slug])

    const handleSaveDescription = async (description?: string) => {
        try {
            setProduct(prevProduct => {
                if (!prevProduct) return null
                return {
                    ...prevProduct,
                    description
                }
            })
            const product = await sendData('products/update', { description, slug })
            if (product.description !== description) {
                alert('Failed to save description. Refresh the page.')
            } else {
                alert('Successfully saved description')
            }
        } catch (err) {
            console.error(err)
            alert('Failed to save description')
        }
    }

    const handleSavePrice = async (price?: number, discountedPrice?: number) => {
        try {
            setProduct(prevProduct => {
                if (!prevProduct) return null
                return {
                    ...prevProduct,
                    price,
                    discountedPrice
                }
            })
            const product = await sendData('products/update', { price, discountedPrice, slug })
            if (Number(product.price) !== price || Number(product.discountedPrice) !== discountedPrice) {
                alert('Failed to save price. Refresh the page.')
            } else {
                alert('Successfully saved price')
            }
        } catch (err) {
            console.error(err)
            alert('Failed to save price')
        }
    }

    const handleInputChangeDescription = (e: ChangeEvent<HTMLTextAreaElement>) => {
        setDescription(e.target.value)
    }

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error}</div>
    if (!product) return <div>No product found</div>

    return (
        <div className="container mx-auto py-4">
            <div className="grid space-y-6">
                <div>
                    <Label htmlFor="product-name">Product Name</Label>
                    <Input disabled={true} id="product-name" value={product.name} readOnly />
                </div>
                <div>
                    <Label htmlFor="product-description">Description</Label>
                    <Textarea id="product-description" name="product-description" value={description}
                        onChange={handleInputChangeDescription}
                    />
                    <Button onClick={() => handleSaveDescription(description)} className="btn btn-primary mt-2">Save</Button>
                </div>
                <div>
                    {price || discountedPrice ?
                        <>
                            <Label htmlFor="product-price">Price</Label>
                            <Input id="product-price" value={price ?? "eksik"}
                                onChange={(e) => setPrice(e.target.value)}
                            />

                            <Label htmlFor="product-discounted-price">Discounted Price</Label>
                            <Input id="product-discounted-price" value={discountedPrice ?? "eksik"}
                                onChange={(e) => setDiscountedPrice(e.target.value)}
                            />

                            <Button onClick={() => handleSavePrice(Number(price), Number(discountedPrice))} className="btn btn-primary mt-2">Save</Button>
                        </>
                        : <div>No price information available</div>
                    }
                </div>

                <Tabs defaultValue="images">
                    <TabsList>
                        <TabsTrigger value="images">Görüntüler</TabsTrigger>
                        <TabsTrigger value="reviews">Değerlendirmeler</TabsTrigger>
                    </TabsList>
                    <TabsContent value="images" className="space-y-6 pt-2">
                        <ImageEdit product={product} setProduct={setProduct} />
                    </TabsContent>
                    <TabsContent value="reviews" className="space-y-6 pt-2">
                        {product.slug && <ReviewForm productSlug={product.slug} admin={true}/>}
                        <ReviewEdit product={product} reviews={reviews} setReviews={setReviews} />
                    </TabsContent>
                </Tabs>
            </div>
        </div >
    )
}