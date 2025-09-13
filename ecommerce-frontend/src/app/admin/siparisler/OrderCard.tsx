"use client"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { formatImageURL } from "@/lib/shared/utils"
import { Clock, CreditCard, Package, Truck, User, Coins, Notebook, Home, Phone, Gift, Ticket, ChevronDown } from "lucide-react"
import Image from "next/image"
import StatusPicker from "./StatusPicker"
import { CURRENCY_SYMBOL } from "@/lib/client-constants"
import { Order } from "@/lib/types/Order"
import { Status } from "@/lib/types/Status"
import { updateOrderStatus } from "@/ecommerce/orders"
import { useToast } from "@/hooks/use-toast"
import { CartProduct } from "@/lib/types/Cart"
import { Product } from "@/lib/types/Product"
import DateFormatter from "@/components/atoms/DateFormatter"
import { useCallback, useMemo, useTransition } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button"

interface OrderCardProps {
    order: Order
}

export function OrderCard({
    order,
}: OrderCardProps) {
    const { toast } = useToast();
    const [orderState, setOrderState] = useState<Order>(order)
    const [isPending, startTransition] = useTransition()

    const handleStatusChange = useCallback(async (value: string) => {
        const newStatus = value as Status;
        startTransition(async () => {
            try {
                const res = await updateOrderStatus(orderState._id, newStatus)
                if (res && res.status === newStatus) {
                    setOrderState(res);
                    if (newStatus === "paid") {
                        toast({
                            title: "BASİTKARGO'YA EKLENDİ!!!",
                            description: "Ürünün durum bilgisi başarıyla güncellendi. Ürün paketlenmeye hazır.",
                            duration: 2000,
                        });
                    } else {
                        toast({
                            title: "Durum güncellendi",
                            description: "Ürünün durum bilgisi başarıyla güncellendi.",
                            duration: 2000,
                        });
                    }
                } else {
                    throw new Error("Status update failed");
                }
            } catch (error) {
                toast({
                    title: "Hata",
                    description: "Ürün durumu güncellenirken bir hata oluştu. Lütfen tekrar deneyin.",
                    variant: "destructive",
                    duration: 3000,
                });
            }
        });
    }, [orderState._id, toast]);

    const findItemByCode = useCallback((items: CartProduct[], _id: string) => {
        return items.find(item => item?.product?._id?.toString() === _id.toString());
    }, []);

    const displayProducts = useMemo(() => {
        // Ensure cart and products exist and are arrays
        const products = orderState?.cart?.products || [];

        return products.reduce((acc: CartProduct[], product: CartProduct) => {
            // Skip if product is invalid
            if (!product) return acc;

            if (product.bundledProducts?.length > 1) {
                product.bundledProducts.forEach(bundledProduct => {
                    if (!bundledProduct?._id) return;

                    const existingItem = findItemByCode(acc, bundledProduct._id);
                    if (existingItem) {
                        existingItem.quantity += product.quantity || 0;
                    } else {
                        acc.push({
                            product: { ...bundledProduct } as Product,
                            quantity: product.quantity || 0,
                            bundledProducts: []
                        });
                    }
                });
            } else {
                if (!product.product?._id) return acc;

                const existingItem = findItemByCode(acc, product.product._id);
                if (existingItem) {
                    existingItem.quantity += product.quantity || 0;
                } else {
                    acc.push({
                        product: { ...product.product } as Product,
                        quantity: product.quantity || 0,
                        bundledProducts: []
                    });
                }
            }
            return acc;
        }, []);
    }, [orderState?.cart?.products, findItemByCode]);

    if (!orderState) {
        return null; // Or some loading state
    }

    const AddressPopover = () => {
        const [isOpen, setIsOpen] = useState(false);

        return (
            <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="ghost"
                        className="w-5 h-5 p-0 ml-2 mb-1"
                        aria-label="View bundled products"
                    >
                        <ChevronDown className="h-4 w-4" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-48 p-4 text-sm space-y-1">
                    <p className="border-b-2">
                        Adres: <strong>{orderState?.address || 'Adres bilgisi bulunamadı'}</strong>
                    </p>

                    <p className="border-b-2">
                        Şehir: <strong>{orderState?.city || 'Şehir bilgisi bulunamadı.'}</strong>
                    </p>

                    <p className="border-b-2">
                        İlçe: <strong>{orderState?.district || 'İlçe bilgisi bulunamadı'}</strong>
                    </p>

                    <p className="border-b-2">
                        Ülke: <strong>{orderState?.country || 'Ülke bilgisi bulunamadı'}</strong>
                    </p>

                    <p className="border-b-2">
                        Posta Kodu: <strong>{orderState?.zipCode || 'Posta kodu bilgisi bulunamadı'}</strong>
                    </p>
                </PopoverContent>
            </Popover>
        )
    }

    return (
        <Card className="w-full mb-4 overflow-hidden">
            <CardContent className="p-0">
                <div className="flex justify-between p-4 bg-muted/50">
                    <div className="flex-wrap items-center">
                        <StatusPicker
                            status={orderState.status}
                            handleChange={handleStatusChange}
                            isPending={isPending}
                            className="mr-2"
                        />
                        <span className="font-semibold mr-2">#{orderState.order_no}</span>
                        <span className="text-muted-foreground text-sm flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <DateFormatter date={new Date(orderState.createdAt)} />
                        </span>
                    </div>
                    <AddressPopover />
                </div>
                <div className="p-4 flex flex-wrap justify-between items-start">
                    <div className="flex-1 min-w-[200px] mb-4 md:mb-0">
                        <div className="flex items-center mb-2">
                            <User className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span className="font-medium">
                                {`${orderState.name || ''} ${orderState.surname || ''}`}
                            </span>
                        </div>
                        <div className="flex items-center mb-2">
                            {orderState.payment_type === "card" ?
                                <CreditCard className="h-4 w-4 mr-2 text-muted-foreground" /> :
                                <Coins className="h-4 w-4 mr-2 text-muted-foreground" />
                            }
                            <span>{orderState.payment_type === "card" ? "Kart" : "Havale"}</span>
                        </div>
                        <div className="flex flex-row">
                            <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">{orderState.phone}</p>
                        </div>
                    </div>
                    <div className="flex-grow min-w-[200px] mb-4 md:mb-0">
                        {displayProducts.length > 0 ? (
                            <ul className="grid gap-4 list-none"
                                style={{ gridTemplateColumns: `repeat(${Math.ceil(displayProducts.length / 2)}, 1fr)` }}>
                                {displayProducts.map((product, index) => (
                                    <div key={index} className="flex items-center">
                                        {product.product.images?.[0] && product.product.slug && (
                                            <Image
                                                className="rounded-sm"
                                                width={32}
                                                height={32}
                                                src={formatImageURL(product.product.images.find((image: any) => image.isThumbnail) ?? product.product.images[0], product.product.slug)}
                                                alt={`${product.product.name || 'Product'} image`}
                                            />
                                        )}
                                        <li className="text-sm ml-2">
                                            {product.product.name || 'Unnamed Product'} x{product.quantity || 0}
                                        </li>
                                    </div>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground">No products listed</p>
                        )}
                    </div>
                    <div className="flex-1 min-w-[200px] flex flex-col items-end">
                        <div className="text-2xl font-bold mb-2">
                            {((orderState.payment_amount || 0) / 100).toFixed(2)}{CURRENCY_SYMBOL}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                            {orderState.status === 'inShipment' ? (
                                <Truck className="h-4 w-4 mr-1" />
                            ) : orderState.status === "delivered" ? (
                                <Home className="h-4 w-4 mr-1" />
                            ) : (
                                <Package className="h-4 w-4 mr-1" />
                            )}
                        </div>
                    </div>
                </div>
                {orderState.customer_note && (
                    <div className="p-4 bg-muted/50 flex items-center">
                        <Notebook className="h-4 w-4 mr-2 text-muted-foreground" />
                        <p className="text-paragraph-text align-bottom">{orderState.customer_note}</p>
                    </div>
                )}
                {orderState.giftee && (
                    <div className="p-4 bg-muted/50 flex items-center">
                        <Gift className="h-4 w-4 mr-2 text-muted-foreground" />
                        <p className="text-paragraph-text align-bottom">{orderState.giftee}</p>
                    </div>
                )}
                {orderState?.cart?.coupon && (
                    <div className="p-4 bg-muted/50 flex items-center">
                        <Ticket className="h-4 w-4 mr-2 text-muted-foreground" />
                        {/* HELLO - yanında bedava gül gönderme kuponu, e-mail karşılığında ediniyorlar */}
                        <p className="text-paragraph-text align-bottom">{orderState.cart.coupon === "HELLO" ? "HELLO (GÜL)" : orderState.cart.coupon}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}