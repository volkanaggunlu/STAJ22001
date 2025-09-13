"use client"

import { useEffect, useState } from 'react';
import { Star, Truck } from 'lucide-react'
import SizeSelector from './SizeSelector';
import ImageDisplayer from './ImageDisplayer';
import AddToCartButton from '@/components/atoms/AddToCartButton';
import CustomerReviews from './CustomerReviews';
import RecommendedProducts from './RecommendedProducts';
import ProductDetails from './ProductDetails';
import ColorSelector from './ColorSelector';
import ProductSelector from './ProductSelector';
import { Product, Choice, Variant } from '@/lib/types/Product';
import { CURRENCY_SYMBOL, FREE_SHIPPING_THRESHOLD } from '@/lib/client-constants';
import { event, customEvent } from '@/lib/fpixel';
import { useIsMobile } from '@/hooks/use-mobile';
import Tracker from './Tracker';
import { client_getAccuratePrice, client_productIsDiscounted } from '@/lib/client/discountUtils';
import { getDiscountedPrice, getFullPrice } from '@/lib/shared/utils';
import { useDiscount } from '@/hooks/use-discount';
import DynamicDiscountCountDown from '@/components/dynamic/DynamicDiscountCountDown';
import { DiscountInfo } from '@/lib/types/DiscountInfo';
import { NODE_ENV } from '@/lib/server-constants';
import { NEXT_BASE_URL } from '@/lib/client-constants';
import { PagedReviews, ReviewStats } from '@/lib/types/Review';
import { StarDisplayer } from '@/components/atoms/StarDisplayer';

const ProductContainer = ({ product, reviewStats }: { product: Product, reviewStats: ReviewStats }) => {
    // Ürün yoksa hiçbir şey render etme
    if (!product) {
        return <div>Ürün bulunamadı</div>;
    }

    const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null)
    const [selectedProducts, setSelectedProducts] = useState<Product[] | null>(null) // for bundle products

    const [isClient, setIsClient] = useState(false)

    const isMobile = useIsMobile()

    const { discountInfo } = useDiscount()
    const hasDiscount = discountInfo?.hasDiscount

    const onSelectProducts = (products: Product[]) => {
        // only seems to fire up once
        setSelectedProducts(products)
        if (NODE_ENV === "production") {
            event("CustomizeProduct", {
                content_ids: [product._id, ...products.map(product => product._id)],
                content_type: "bundleItems",
                currency: "TRY",
                content_name: product.name,
                content_category: product.categories?.map(category => category.category).join(", "),
                picked_items: products.map(product => product.name)
            })
        }
    }

    let hasSize = false
    let hasColor = false

    // remove hasVariants carefully! There are null checks in the if below
    const hasVariants = product.variants && product.variants.length > 0
    if (hasVariants) {
        hasSize = product.variants!.some((variant: Variant) =>
            variant?.choices?.some((choice: Choice) => choice.name === 'size')
        );

        hasColor = product.variants!.some((variant: Variant) =>
            variant?.choices?.some((choice: Choice) => choice.name === 'color')
        );
    }

    const isOrguSeti = !product.categories?.every(category => category.category !== "setler")
    const isHazirAmigurumi = !product.categories?.every(category => category.category !== "hazir-amigurumi")
    const isBundle = product?.bundle?.products && product.bundle.products.length > 0

    const [selectedColor, setSelectedColor] = useState<string>(hasColor ? product.variants![0].choices?.find(choice => choice.name === 'color')?.value! : '');
    const [selectedSize, setSelectedSize] = useState<string>(hasSize ? product.variants![0].choices?.find(choice => choice.name === 'size')?.value! : '');

    const onSelectColor = (color: string) => {
        // only seems to properly fire up once
        setSelectedColor(color)
    }

    const onSelectSize = (size: string) => {
        // only seems to properly fire up once
        setSelectedSize(size)
    }

    useEffect(() => {
        setIsClient(true)
    }, [])

    useEffect(() => {
        if (NODE_ENV === "production") {
            event("ViewContent", {
                content_ids: [product._id],
                content_type: "product",
                value: client_getAccuratePrice(hasDiscount ?? false, product, selectedVariant),
                currency: "TRY",
                content_name: product.name,
                content_category: product.categories?.map(category => category.category).join(", "),
            })
            if (window.klaviyo) {
                const item = {
                    "ProductName": product.name,
                    "ProductID": product._id,
                    "Categories": product.categories?.map(category => category.category),
                    "URL": `${NEXT_BASE_URL}/urunler/${product.slug}`,
                    "Price": product.discountedPrice ?? product.price,
                    "ImageURL": `https://www.selfyarns.com/api/product-images/${product.slug}/${product.images?.find(image => image.isThumbnail)?.filename}`,
                    "CompareAtPrice": product.price
                }

                window.klaviyo.track("Viewed Product", item);
                window.klaviyo.trackViewedItem({
                    "Title": product.name,
                    "ItemId": product._id,
                    "Categories": product.categories?.map(category => category.category),
                    "Url": `${NEXT_BASE_URL}/urunler/${product.slug}`,
                    "ImageURL": `https://www.selfyarns.com/api/product-images/${product.slug}/${product.images?.find(image => image.isThumbnail)?.filename}`,
                    "Metadata": {
                        "Price": product.discountedPrice ?? product.price,
                        "CompareAtPrice": product.price
                    }
                });
            }
        }
    }, [product])

    useEffect(() => {
        if (isBundle) {
            setSelectedProducts([])
        }
    }, [isBundle])

    useEffect(() => {
        if (hasVariants && hasColor && hasSize && selectedColor && selectedSize) {
            setSelectedVariant(product.variants!.find(variant => {
                const variantSize = variant.choices?.find(choice => choice.name === 'size')?.value
                const variantColor = variant.choices?.find(choice => choice.name === 'color')?.value
                return variantSize === selectedSize && variantColor === selectedColor
            })!)
            return;
        } else if (hasVariants && hasColor && selectedColor) {
            setSelectedVariant(product.variants!.find(variant => {
                const variantColor = variant.choices?.find(choice => choice.name === 'color')?.value
                return variantColor === selectedColor
            })!)
            return;
        } else if (hasVariants && hasSize && selectedSize) {
            setSelectedVariant(product.variants!.find(variant => {
                const variantSize = variant.choices?.find(choice => choice.name === 'size')?.value
                return variantSize === selectedSize
            })!)
            return;
        }
    }, [selectedColor, selectedSize, hasColor, hasSize, hasVariants])

    const getDifficultyLevel = (product: Product) => {
        if (product.categories?.some(category => category.category === "baslangic")) {
            return "Başlangıç Seviyesi"
        } else if (product.categories?.some(category => category.category === "kolay")) {
            return "Kolay Seviye"
        } else if (product.categories?.some(category => category.category === "orta")) {
            return "Orta Seviye"
        } else {
            return ""
        }
    }

    const difficultyLevel = getDifficultyLevel(product)

    const images = product?.images?.sort((a, b) => a.rank - b.rank)
    return (
        <>
            <Tracker product={product} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 px-4">

                {images && product.slug && !selectedVariant ? <ImageDisplayer images={images} slug={product.slug} /> : selectedVariant?.product?.images && selectedVariant.product.slug && <ImageDisplayer images={selectedVariant.product.images} slug={selectedVariant.product.slug} />}

                <div className="space-y-4">
                    <div>
                        <h1 className="text-3xl font-bold text-black-color">{selectedVariant?.product ? selectedVariant.product.name : product.name + (isOrguSeti && !isBundle && product.slug !== "16'li-sipsirin-koleksiyon" ? ' Örgü Öğrenme Seti' : '')}</h1>
                        {/* {isOrguSeti ? <p><span className={difficultyLevel === "Başlangıç Seviyesi" ? "text-green-500" : difficultyLevel === "Kolay Seviye" ? "text-orange-500" : "text-red-500"}>{difficultyLevel}</span> Örgü Öğrenme Seti</p> : isHazirAmigurumi ? <p>Hazır Amigurumi</p> : null} */}
                        {isOrguSeti ? <p><span className={difficultyLevel === "Başlangıç Seviyesi" ? "text-green-500" : difficultyLevel === "Kolay Seviye" ? "text-orange-500" : "text-red-500"}>{difficultyLevel}</span></p> : isHazirAmigurumi ? <p>Hazır Amigurumi</p> : null}
                        {reviewStats.totalReviews ? <div className='flex flex-row gap-1'>
                            <StarDisplayer rating={reviewStats.averageRating} />
                            <span className='text-xs text-center justify-center items-center '>({reviewStats.totalReviews})</span>
                        </div> : null}

                    </div>

                    {client_productIsDiscounted(hasDiscount ?? false, product, selectedVariant) ?
                        (
                            <div className="relative flex align-bottom">
                                <span className="text-xl text-red-500">{Number(getDiscountedPrice(product)).toFixed(2)}{CURRENCY_SYMBOL}</span>
                                <span className="ml-2 text-xl text-black-color line-through">{Number(getFullPrice(product)).toFixed(2)}{CURRENCY_SYMBOL}</span>
                            </div>
                        ) : (
                            <span className="text-xl text-red-500">{Number(client_getAccuratePrice(hasDiscount ?? false, product, selectedVariant)).toFixed(2)}</span>
                        )
                    }

                    {hasSize ? (
                        hasColor ? (
                            <>
                                <SizeSelector product={product} selectedSize={selectedSize} onSelectSize={onSelectSize} />
                                <ColorSelector product={product} selectedColor={selectedColor} onSelectColor={onSelectColor} />
                            </>
                        ) : (
                            <SizeSelector product={product} selectedSize={selectedSize} onSelectSize={onSelectSize} />
                        )
                    ) : hasColor ? (
                        <ColorSelector product={product} selectedColor={selectedColor} onSelectColor={onSelectColor} />
                    ) : isBundle && selectedProducts !== null ? (
                        <ProductSelector product={product} selectedProducts={selectedProducts} onSelectProducts={onSelectProducts} />
                    ) : (
                        !isMobile && !hasVariants && <ProductDetails product={product} />
                    )}
                    {product._id && <AddToCartButton product={selectedVariant?.product ? selectedVariant.product : product} bundledProducts={selectedProducts ?? undefined} />}
                    {/*product._id && isOrguSeti && <PrimaryLinkButton href={"/urunler/hazir-" + product.slug}>HAZIRINI AL!</PrimaryLinkButton>*/}
                    {isClient && <DynamicDiscountCountDown {...(discountInfo as DiscountInfo)} />}
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Truck className="h-5 w-5" />
                        <span>{FREE_SHIPPING_THRESHOLD} TL üzeri alışverişlerde KARGO ÜCRETSİZ!</span>
                    </div>

                    {((hasVariants || isBundle) || isMobile) && <ProductDetails product={selectedVariant?.product ? selectedVariant.product : product} />}
                </div>
            </div>

            {product.slug && <CustomerReviews slug={product.slug} reviewStats={reviewStats} />}

            <RecommendedProducts category={isHazirAmigurumi ? "hazir-amigurumi" : "oyuncak-seti-2025-ocak"} />
        </>
    );
};

export default ProductContainer;