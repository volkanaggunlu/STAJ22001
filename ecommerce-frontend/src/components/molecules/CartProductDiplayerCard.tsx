import Image from "next/image";
import { Product } from "@/lib/types/Product";
import { CURRENCY_SYMBOL } from "@/lib/client-constants";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { cn, formatImageURL, getFullPrice } from "@/lib/shared/utils";
import { Button } from "@/components/ui/button";
import { useCallback, useEffect, useState } from "react";
import { addToCart } from "@/ecommerce/cart";
import { getProductBySlug } from "@/ecommerce/products";
import { HelpCircle } from 'lucide-react';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import AddToCartButton from "../atoms/AddToCartButton";
import { CartProduct } from "@/lib/types/Cart";
import { client_getAccuratePrice } from "@/lib/client/discountUtils";
import { useDiscount } from "@/hooks/use-discount";

interface CartProductDisplayerCardProps {
    slug: string;
    className?: string;
    onAdd?: () => void;
    enabled?: boolean;
}
export default function CartProductDisplayerCard({ slug, className, onAdd, enabled=true }: CartProductDisplayerCardProps) {
    const [product, setProduct] = useState<Product | null>(null);

    const { discountInfo } = useDiscount();
    const hasDiscount = discountInfo?.hasDiscount;

    useEffect(() => {
        const fetchProduct = async () => {
            const product = await getProductBySlug(slug);
            if (product && product.slug === 'kedi-otu') {
                product.quickInfo = 'Kedilerin en sevdiği ot! \n Zararlı değildir!';
            }
            setProduct(product);
        }
        fetchProduct();
    }, [slug]);
    if (!product) {
        return (
            <Card className={cn("flex h-full transition-all duration-300 hover:shadow-lg", className)}>
                <CardContent className="flex flex-col justify-between p-3 flex-grow">
                    <div>
                        <h3 className="text-sm font-semibold line-clamp-2 mb-1">Yükleniyor...</h3>
                        <div className="flex items-center gap-2 mb-2">
                            <p className="text-sm font-bold text-primary">0{CURRENCY_SYMBOL}</p>
                        </div>
                    </div>
                    <Button size="sm" className="w-full" disabled>
                        Sepete Ekle
                    </Button>
                </CardContent>
            </Card>
        )
    }
    const { name, price, discountedPrice, description, images, quickInfo } = product;
    return (
        <Card className="">
            <CardContent className="px-4 flex">
                <div className="items-center w-full flex-row flex">
                    {product.images && name && <Image src={formatImageURL(product.images.find(image => image.isThumbnail) ?? product.images[0], slug)}
                        alt={name} width={100} height={100} className="object-cover rounded-md mr-4" />}
                    <div className='block'>
                        {name && <div className="flex items-center">
                            <h3 className="font-semibold text-sm mb-1">{name.length > 25 ? name.substring(0, 22) + '...' : name}</h3>
                        </div>}
                        <div className="flex flex-row gap-4">
                            <p className="text-sm text-text-color mb-2">{client_getAccuratePrice(hasDiscount ?? false, product)}₺</p>
                            {hasDiscount && <p className="text-sm text-text-color mb-2 line-through">{getFullPrice(product)}₺</p>}
                        </div>
                        <p className="text-xs text-text-color mb-2">{description}</p>
                        <AddToCartButton product={product} navigateToCart={false} onClick={onAdd} enabled={enabled} />
                    </div>
                </div>
                {/* <div className='flex '>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="ml-2"
                        onClick={() => remove()}
                        disabled={!enabled || (state?.currentSection > 0)}
                    >
                        <Trash className="h-4 w-4" />
                    </Button>
                </div> */}
            </CardContent>
        </Card>
    );
}