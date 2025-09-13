"use client"
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Award, TrendingUp } from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
} from "@/components/ui/card"
import { Product } from "@/lib/types/Product";
import { CURRENCY_SYMBOL } from "@/lib/client-constants.js";
import { cn, formatImageURL } from "@/lib/shared/utils";
import { getDiscountedPrice, getFullPrice } from "@/lib/shared/utils";
import { useDiscount } from "@/hooks/use-discount";
import { getProductBySlug, getReviewStatsBySlug } from "@/ecommerce/products";
import { StarDisplayer } from "../atoms/StarDisplayer";
import AddToCartButton from "../atoms/AddToCartButton";
import PrimaryLinkButton from "../atoms/PrimaryLinkButton";
import { client_getAccuratePrice, client_productIsDiscounted } from "@/lib/client/discountUtils";

interface FeaturedProductCardProps {
    slug: string;
    className?: string;
    featured?: boolean;
    featuredLabel?: string;
    priority?: "high" | "medium" | "low";
}

export default function FeaturedProductCardLateFetch({ 
    slug, 
    className, 
    featured = true, 
    featuredLabel = "ÖNE ÇIKAN", 
    priority = "high" 
}: FeaturedProductCardProps) {
    const { discountInfo } = useDiscount();
    const hasDiscount = discountInfo?.hasDiscount;
    const [reviewStats, setReviewStats] = useState({ averageRating: 0, totalReviews: 0 });
    const [product, setProduct] = useState<Product | null>(null);
    const [isHovered, setIsHovered] = useState(false);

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

    // Priority color mapping
    const priorityColors = {
        high: "bg-gradient-to-r from-purple-600 to-blue-600",
        medium: "bg-gradient-to-r from-blue-500 to-teal-500",
        low: "bg-gradient-to-r from-teal-500 to-green-500"
    };

    const priorityBorder = {
        high: "border-2 border-purple-400",
        medium: "border-2 border-blue-400",
        low: "border-2 border-teal-400"
    };

    return (
        <Card 
            className={cn(
                "flex flex-col h-full transition-all duration-300 w-36 xs:w-44 sm:w-48 md:w-52 lg:w-56 xl:w-64",
                "relative overflow-hidden shadow-md hover:shadow-xl",
                featured && priorityBorder[priority],
                isHovered && "scale-[1.02]",
                className
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {featured && (
                <div className={cn(
                    "absolute top-0 left-0 w-full z-10 text-center py-1 text-xs font-bold text-white",
                    priorityColors[priority]
                )}>
                    <div className="flex items-center justify-center">
                        <Award className="w-4 h-4 mr-1" />
                        {featuredLabel}
                    </div>
                </div>
            )}
            
            <Link href={`/urunler/${product?.slug}`} className="flex-grow">
                <CardHeader className={cn("p-0", featured && "pt-6")}>
                    {product?.images && product.slug && product.name && product.images.length > 0 && (
                        <div className="aspect-square relative overflow-hidden">
                            <Image
                                fill
                                className={cn(
                                    "object-cover transition-transform duration-500",
                                    isHovered && "scale-110"
                                )}
                                src={formatImageURL(product.images.find(image => image.isThumbnail) ?? product.images[0], product.slug)}
                                alt={product.name}
                            />
                            {client_productIsDiscounted(hasDiscount ?? false, product) && (
                                <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-md transform rotate-3">
                                    %{Math.round(((Number(getFullPrice(product)) - Number(getDiscountedPrice(product))) * 100 / Number(getFullPrice(product))))} İNDİRİM
                                </span>
                            )}
                            {featured && (
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
                            )}
                            {product.categories?.some(category => category.category === "baslangic") ? (
                                <span className="absolute bottom-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-md">
                                    BAŞLANGIÇ
                                </span>
                            ) : product.categories?.some(category => category.category === "kolay") ? (
                                <span className="absolute bottom-2 right-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-md">
                                    KOLAY
                                </span>
                            ) : product.categories?.some(category => category.category === "orta") && (
                                <span className="absolute bottom-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-md">
                                    ORTA
                                </span>
                            )}
                        </div>
                    )}
                </CardHeader>
                <div className="mb-2 mx-4 mt-3">
                    <h2 className="text-md md:text-lg text-left font-semibold line-clamp-2">
                        {product?.name}
                    </h2>
                    {
                        product?.categories?.some(category => category.category === "setler" /*"orgu-ogrenme-seti" */) && (
                            <h3 className="text-xs text-left text-gray-600 line-clamp-1 flex items-center">
                                <TrendingUp className="w-3 h-3 mr-1 text-blue-500" />
                                Örgü Öğrenme Seti
                            </h3>
                        )
                    }
                    {
                        product?.categories?.some(category => category.category === "hazir-amigurumi") && (
                            <h3 className="text-xs text-left text-gray-600 line-clamp-1">
                                Hazır Amigurumi
                            </h3>
                        )
                    }
                    {reviewStats.totalReviews ? (
                        <div className="flex flex-row mt-1 gap-1">
                            <StarDisplayer rating={reviewStats.averageRating} />
                            <span className="text-xs">
                                ({reviewStats.totalReviews})
                            </span>
                        </div>
                    ) : null}
                </div>
            </Link>
            <CardContent className="p-4 pt-0 mt-auto">
                <Link href={`/urunler/${product?.slug}`}>
                    <div className="flex flex-col-reverse xs:flex-row xs:items-center xs:justify-between gap-2 mb-3">
                        <p className={cn(
                            "text-sm font-bold",
                            featured ? "text-purple-700" : "text-red-500"
                        )}>
                            {product && Number(client_getAccuratePrice(hasDiscount ?? false, product)).toFixed(2)}{CURRENCY_SYMBOL}
                        </p>
                        {product && client_productIsDiscounted(hasDiscount ?? false, product) && (
                            <p className="line-through text-xs text-muted-foreground">
                                {Number(getFullPrice(product)).toFixed(2)}{CURRENCY_SYMBOL}
                            </p>
                        )}
                    </div>
                </Link>
                {product?.slug && (
                    (product.bundle && product.bundle.products && product.bundle.products.length > 1) ||
                    (product.variants && product.variants.length > 1)
                ) ? (
                    <PrimaryLinkButton 
                        href={`/urunler/${product.slug}`}
                        className={cn(
                            "w-full transition-all text-white", 
                            featured && "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        )}
                    >
                        Seçimini Yap
                    </PrimaryLinkButton>
                ) : (
                    product && (
                        <AddToCartButton 
                            product={product} 
                            className={cn(
                                "mb-1 w-full transition-all", 
                                featured && "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                            )} 
                        />
                    )
                )}
            </CardContent>
        </Card>
    );
}