"use client"
import AddToCartButton from "../atoms/AddToCartButton";
import Image from "next/image";
import { Product } from "@/lib/types/Product";
import { CURRENCY_SYMBOL, DEFAULT_PRODUCT_IMAGE } from "@/lib/client-constants.js";
import Link from "next/link";

import {
    Card,
    CardContent,
    CardHeader,
} from "@/components/ui/card"
import { cn, formatImageURL } from "@/lib/shared/utils";
import PrimaryLinkButton from "../atoms/PrimaryLinkButton";
import { client_getAccuratePrice, client_productIsDiscounted } from "@/lib/client/discountUtils";
import { getDiscountedPrice, getFullPrice } from "@/lib/shared/utils";
import { useDiscount } from "@/hooks/use-discount";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { getReviewStatsBySlug } from "@/ecommerce/products";
import { StarDisplayer } from "../atoms/StarDisplayer";
import { getCategoryName } from '@/lib/categoryService';
import { Category } from '@/lib/types/Product';

interface ProductCardProps {
    product: Product;
    className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
    const { discountInfo } = useDiscount();
    const hasDiscount = discountInfo?.hasDiscount;
    const [reviewStats, setReviewStats] = useState({ averageRating: 0, totalReviews: 0 });
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        if (product.slug) {
            getReviewStatsBySlug(product.slug).then(stats => {
                setReviewStats(stats);
            });
        }
    }, [product.slug]);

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

    const isOrguSeti = !product.categories?.every(cat => {
        const categorySlug = typeof cat.category === 'string' ? cat.category : cat.category.slug;
        return categorySlug !== "setler";
    });

    const isBundle = product?.bundle?.products && product.bundle.products.length > 0

    // Resim URL'ini al - eğer yoksa veya hata varsa default kullan
    const getImageSrc = () => {
        if (imageError || !product.images || product.images.length === 0 || !product.slug) {
            return DEFAULT_PRODUCT_IMAGE;
        }
        try {
            const thumbnailImage = product.images.find(image => image.isThumbnail) ?? product.images[0];
            return formatImageURL(thumbnailImage, product.slug);
        } catch (error) {
            return DEFAULT_PRODUCT_IMAGE;
        }
    };



    return (
        <Card className={cn(
            "flex flex-col h-full transition-all duration-300 hover:shadow-xl group", 
            // Responsive genişlik - mobilde küçük, masaüstünde çok daha geniş
            "w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[340px] md:max-w-[400px] lg:max-w-[460px] xl:max-w-[520px] 2xl:max-w-[580px]",
            // Hover efekti
            "hover:scale-[1.02] hover:shadow-2xl",
            className
        )}>
            <Link href={`/urunler/${product.slug}`} className="flex-grow">
                <CardHeader className="p-0">
                    <div className="aspect-square relative overflow-hidden rounded-t-lg bg-gray-100">
                        <Image
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            src={getImageSrc()}
                            alt={product.name || "Ürün resmi"}
                            onError={() => setImageError(true)}
                            unoptimized={imageError || !product.images || product.images.length === 0}
                            sizes="(max-width: 640px) 180px, (max-width: 768px) 240px, (max-width: 1024px) 280px, (max-width: 1280px) 320px, (max-width: 1536px) 360px, 400px"
                        />
                        {client_productIsDiscounted(hasDiscount ?? false, product) && (
                            <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold z-10 shadow-lg">
                                {Math.round(((Number(getFullPrice(product)) - Number(getDiscountedPrice(product))) * 100 / Number(getFullPrice(product))))}% İNDİRİM
                            </span>
                        )}
                        {hasCategory("baslangic") ?
                            <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded">
                                Başlangıç
                            </span> : hasCategory("kolay") ?
                            <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded">
                                Kolay
                            </span> : hasCategory("orta") &&
                            <span className="text-xs font-medium px-2 py-1 bg-yellow-100 text-yellow-700 rounded">
                                Orta
                            </span> 
                        }
                    </div>
                </CardHeader>
                <div className="mb-2 mx-3 sm:mx-4 lg:mx-5 mt-3">
                    <h2 className="text-sm sm:text-base md:text-lg lg:text-xl text-left font-semibold line-clamp-2 leading-tight">
                        {product.name + (isOrguSeti && !isBundle && product.slug !== "16'li-sipsirin-koleksiyon" ? ' Örgü Öğrenme Seti' : '')}
                    </h2>
                    {hasCategory("hazir-amigurumi") &&
                        <h3 className="text-xs sm:text-sm text-left text-gray-600 line-clamp-1 mt-1">Hazır Amigurumi</h3>
                    }
                    {reviewStats.totalReviews ? <div className="flex flex-row mt-2 gap-1 items-center">
                        <StarDisplayer rating={reviewStats.averageRating} />
                        <span className="text-xs sm:text-sm text-gray-500">
                            ({reviewStats.totalReviews})
                        </span>
                    </div> : null}
                </div>
            </Link>
            <CardContent className="p-3 sm:p-4 lg:p-5 pt-0 mt-auto">
                <Link href={`/urunler/${product.slug}`}>
                    <div className="flex flex-col-reverse xs:flex-row xs:items-center xs:gap-2 mb-3">
                        <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-red-500">
                            {Number(client_getAccuratePrice(hasDiscount ?? false, product)).toFixed(2)}{CURRENCY_SYMBOL}
                        </p>
                        {client_productIsDiscounted(hasDiscount ?? false, product) && (
                            <p className="line-through text-sm md:text-base text-muted-foreground">
                                {Number(getFullPrice(product)).toFixed(2)}{CURRENCY_SYMBOL}
                            </p>
                        )}
                    </div>
                </Link>
                {product.slug &&
                    (
                        (product.bundle && product.bundle.products && product.bundle.products.length > 1) ||
                        (product.variants && product.variants.length > 1)
                    )
                    ? (
                        <>
                            <PrimaryLinkButton href={`/urunler/${product.slug}`} className="w-full text-sm sm:text-base lg:text-lg">
                                Seçimini Yap
                            </PrimaryLinkButton>
                        </>
                    ) : (
                        <>
                            <AddToCartButton product={product} className="mb-1 w-full text-sm sm:text-base lg:text-lg" />
                            {/* <BuyNowButton product={product} /> */}
                        </>
                    )}
            </CardContent>
        </Card >
    );
}