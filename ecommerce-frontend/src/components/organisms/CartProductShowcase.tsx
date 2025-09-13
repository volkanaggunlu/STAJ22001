import { CartProduct } from "@/lib/types/Cart";
import CartProductCard from "../molecules/CartProductCard";
import { Coupon } from "@/lib/types/Coupon";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Minus, Plus, Trash } from "lucide-react";
import { formatImageURL } from "@/lib/shared/utils";
import { useEffect, useState } from "react";
import { getProductBySlug } from "@/ecommerce/products";
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";
import { client_calculateFinalCartProductsTotal } from "@/lib/client/clientUtils";
import { FREE_MYSTERY_GIFT_THRESHOLD, FREE_ROSE_THRESHOLD } from "@/lib/client-constants";
import { Product } from "@/lib/types/Product";

export default function CartProductShowcase({ products, setProducts, enabled = true, coupon }: { products: CartProduct[], setProducts: React.Dispatch<React.SetStateAction<any>>, enabled?: boolean, coupon?: Coupon }) {
    const [rose, setRose] = useState<Product | null>(null);
    const [mysteryAccesory, setMysteryAccesory] = useState<Product | null>(null);

    useEffect(() => {
        const loadRose = async () => {
            const product = await getProductBySlug("hazir-gul");
            if (product?.images?.[0]) {
                setRose(product);
            }
        };

        const loadMysteryAccesory = async () => {
            const product = await getProductBySlug("gizemli-aksesuar");
            if (product?.images?.[0]) {
                setMysteryAccesory(product);
            }
        }

        loadRose();
        loadMysteryAccesory();
    }, [coupon]);

    if (!products) {
        // Loading state, should be fleshed out later
        return <p>Yükleniyor...</p>;
    }

    return (
        <div className=" ">
            <div className="grid grid-cols-1 gap-2 lg:gap-4">
                {Array.isArray(products) && products.length > 0 ? (
                    products.map((item, index) => {
                        return (
                            <CartProductCard key={index} products={products} setProducts={setProducts} cartProduct={item} enabled={enabled} />
                        );
                    })
                ) : (
                    <p className="px-4">Sepete hiç ürün eklemediniz.</p>
                )}

                {/* // HASDISCOUNT == TRUE by default here */}
                {(coupon?.code === "HELLO" || client_calculateFinalCartProductsTotal(true, products) >= FREE_ROSE_THRESHOLD) &&
                    <Card className="">
                        <CardContent className="p-0 flex">
                            <div className="items-center w-full flex-row flex">
                                {rose?.images && formatImageURL(rose.images[0], "hazir-gul") ? <Image
                                    src={formatImageURL(rose.images[0], "hazir-gul")}
                                    alt="Ücretsiz Gül"
                                    width={100}
                                    height={100}
                                    className="object-cover rounded-md mr-4"
                                /> : <Skeleton className="w-24 h-24 rounded-md mr-4" />}
                                <div className='block'>
                                    <div className="flex items-center">
                                        <h3 className="font-semibold text-sm mb-1">Ücretsiz Gül</h3>
                                    </div>
                                    <p className="text-sm text-text-color mb-2">0₺</p>
                                    <div className="flex items-center">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            disabled
                                        >
                                            <Minus className="h-4 w-4" />
                                        </Button>
                                        <span className="mx-2 text-sm">1</span>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            disabled
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                        <p className="text-sm ml-2">0₺</p>
                                    </div>
                                </div>
                            </div>
                            <div className='flex '>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="ml-2"
                                    disabled
                                >
                                    <Trash className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                }
                {(client_calculateFinalCartProductsTotal(true, products) >= FREE_MYSTERY_GIFT_THRESHOLD) &&
                    <Card className="">
                        <CardContent className="p-0 flex">
                            <div className="items-center w-full flex-row flex">
                                {mysteryAccesory?.images && formatImageURL(mysteryAccesory.images[0], "gizemli-aksesuar") ? <Image
                                    src={formatImageURL(mysteryAccesory.images[0], "gizemli-aksesuar")}
                                    alt="Ücretsiz Gizemli Hediye"
                                    width={100}
                                    height={100}
                                    className="object-cover rounded-md mr-4"
                                /> : <Skeleton className="w-24 h-24 rounded-md mr-4" />}
                                <div className='block'>
                                    <div className="flex items-center">
                                        <h3 className="font-semibold text-sm mb-1">Ücretsiz Gizemli Hediye</h3>
                                    </div>
                                    <p className="text-sm text-text-color mb-2">0₺</p>
                                    <div className="flex items-center">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            disabled
                                        >
                                            <Minus className="h-4 w-4" />
                                        </Button>
                                        <span className="mx-2 text-sm">1</span>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            disabled
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                        <p className="text-sm ml-2">0₺</p>
                                    </div>
                                </div>
                            </div>
                            <div className='flex '>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="ml-2"
                                    disabled
                                >
                                    <Trash className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                }
            </div>
        </div>
    );
}