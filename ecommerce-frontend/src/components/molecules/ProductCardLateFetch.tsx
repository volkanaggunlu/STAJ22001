"use client"
import AddToCartButton from "../atoms/AddToCartButton";
import Image from "next/image";
import { Product } from "@/lib/types/Product";
import { CURRENCY_SYMBOL } from "@/lib/client-constants.js";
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
import { getProductBySlug, getReviewStatsBySlug } from "@/ecommerce/products";
import { StarDisplayer } from "../atoms/StarDisplayer";

interface ProductCardProps {
    slug: string;
    className?: string;
}

export default function ProductCardLateFetch({ slug, className }: ProductCardProps) {
    const { discountInfo } = useDiscount();
    const hasDiscount = discountInfo?.hasDiscount;
    const [reviewStats, setReviewStats] = useState({ averageRating: 0, totalReviews: 0 });
    const [product, setProduct] = useState<Product | null>(null);

    useEffect(() => {
        if (slug && !product) {
            getProductBySlug(slug).then(product => {
                setProduct(product);
            });
        }

        if (product?.slug) {
            getReviewStatsBySlug(product.slug).then(stats => {
                setReviewStats(stats);
            });
        }
    }, [product, slug]);

    // Helper function to check if product has a specific category
    const hasCategory = (categorySlug: string) => {
        return product?.categories?.some(cat => {
            if (typeof cat.category === 'string') {
                return cat.category === categorySlug;
            } else {
                return cat.category.slug === categorySlug;
            }
        });
    };

    const isOrguSeti = !product?.categories?.every(cat => {
        const categorySlug = typeof cat.category === 'string' ? cat.category : cat.category.slug;
        return categorySlug !== "setler";
    });

    const isBundle = product?.bundle?.products && product.bundle.products.length > 0

    return (
        <Card className={cn("flex flex-col h-full transition-all duration-300 hover:shadow-lg w-36 xs:w-44 sm:w-48 md:w-52 lg:w-56 xl:w-60", className)}>
            <Link href={`/urunler/${product?.slug}`} className="flex-grow">
                <CardHeader className="p-0">
                    {product?.images && product.slug && product.name && product.images.length > 0 && (
                        <div className="aspect-square relative overflow-hidden rounded-t-lg">
                            <Image
                                fill
                                className="object-cover transition-transform duration-300 hover:scale-105"
                                src={formatImageURL(product.images.find(image => image.isThumbnail) ?? product.images[0], product.slug)}
                                alt={product.name}
                            />
                            {client_productIsDiscounted(hasDiscount ?? false, product) && (
                                <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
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
                    )}
                </CardHeader>
                <div className="mb-2 mx-4 mt-3">
                    <h2 className="text-xs md:text-base text-left font-semibold line-clamp-2">{product?.name + (isOrguSeti && !isBundle && product?.slug !== "16'li-sipsirin-koleksiyon" ? ' Örgü Öğrenme Seti' : '')}</h2>
                    {/* {
                        product?.categories?.some(category => category.category === "orgu-ogrenme-seti") &&
                        <h3 className="text-xs text-left text-gray-600 line-clamp-1">Örgü Öğrenme Seti</h3>
                    } */}
                    {hasCategory("hazir-amigurumi") &&
                        <h3 className="text-xs text-left text-gray-600 line-clamp-1">Hazır Amigurumi</h3>
                    }
                    {reviewStats.totalReviews ? <div className="flex flex-row mt-1 gap-1">
                        <StarDisplayer rating={reviewStats.averageRating} />
                        <span className="text-xs">
                            ({reviewStats.totalReviews})
                        </span>
                    </div> : null}

                </div>
            </Link>
            <CardContent className="p-4 pt-0 mt-auto">
                <Link href={`/urunler/${product?.slug}`}>
                    <div className="flex flex-col-reverse xs:flex-row xs:items-center xs:gap-2 mb-3">
                        <p className="text-xs text-red-500">{product && Number(client_getAccuratePrice(hasDiscount ?? false, product)).toFixed(2)}{CURRENCY_SYMBOL}</p>
                        {product && client_productIsDiscounted(hasDiscount ?? false, product) && (
                            <p className="line-through text-xs text-muted-foreground">{Number(getFullPrice(product)).toFixed(2)}{CURRENCY_SYMBOL}</p>
                        )}
                    </div>
                </Link>
                {product?.slug &&
                    (
                        (product.bundle && product.bundle.products && product.bundle.products.length > 1) ||
                        (product.variants && product.variants.length > 1)
                    )
                    ? (
                        <>
                            <PrimaryLinkButton href={`/urunler/${product.slug}`}>
                                Seçimini Yap
                            </PrimaryLinkButton>
                        </>
                    ) : (
                        product && <>
                            <AddToCartButton product={product} className="mb-1" />
                            {/* <BuyNowButton product={product} /> */}
                        </>
                    )}
            </CardContent>
        </Card >
    );
}