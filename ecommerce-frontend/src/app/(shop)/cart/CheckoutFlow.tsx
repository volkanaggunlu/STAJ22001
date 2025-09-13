'use client'

import { useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import ContactInformationForm from './ContactInformation'
import DeliveryInformationForm from './DeliveryInformation'
import { handleCheckoutNext, handleCheckoutPrev } from '@/ecommerce/paytr'
import PaymentDetails from "./PaymentDetails"
import { FormState } from "./definitions"
import { CartProduct } from "@/lib/types/Cart"
import { Coupon } from "@/lib/types/Coupon"

import { sendGTMEvent } from '@next/third-parties/google'
import { client_getAccuratePrice } from "@/lib/client/discountUtils"
import { server_calculateFinalCartProductsTotal } from "@/lib/server/utils"
import { useDiscount } from "@/hooks/use-discount"
import { NODE_ENV } from "@/lib/server-constants"
import { client_calculateFinalCartProductsTotal } from "@/lib/client/clientUtils"
import { NEXT_BASE_URL } from "@/lib/client-constants"

export default function CheckoutFlow({ products, state, setState, coupon, discountedTotal }: { products: CartProduct[], state: FormState, setState: React.Dispatch<React.SetStateAction<FormState>>, coupon: Coupon | null, discountedTotal: number }) {

    const { discountInfo } = useDiscount();
    const hasDiscount = discountInfo?.hasDiscount;

    const handleNext = async (formData: FormData) => {
        // google analytics item
        type Item = {
            item_id: string;
            item_name: string;
            price: string;
            quantity: number;
            [key: string]: any;
        }

        const items = products.map((product: CartProduct) => ({
            item_id: product.product._id,
            item_name: product.product.name,
            price: client_getAccuratePrice(hasDiscount ?? false, product.product),
            quantity: product.quantity,
        })) as Item[];

        products.forEach((product: CartProduct, index: number) => {
            product && product.product && product.product.categories && product.product.categories.forEach((category, categoryIndex) => {
                items[index][`item_category_${categoryIndex === 0 ? 0 : categoryIndex}`] = category.category;
            });
        });

        if (NODE_ENV === 'production') {
            if (state.currentSection === 0) {
                sendGTMEvent({
                    event: 'begin_checkout',
                    ecommerce: {
                        currency: 'TRY',
                        value: discountedTotal ?? await server_calculateFinalCartProductsTotal(products),
                        items: [items],
                    }
                })
                if (window.klaviyo) {
                    const timestamp = Math.floor(Date.now() / 1000); // Get current UNIX timestamp
                    // HAS DISCOUNT (useDiscount().hasDiscount) FALLS BACK TO TRUE HERE - might cause discrepencies in the future with data in klaviyo!!
                    const checkoutKlaviyoCallback = () => {
                        const item = {
                            "$event_id": `${state.email}_${timestamp}`,
                            "$value": client_calculateFinalCartProductsTotal(hasDiscount ?? true, products),
                            "ItemNames": products.map(product => product.product.name),
                            "CheckoutURL": `${NEXT_BASE_URL}/cart`,
                            // gotta take the categories of all products
                            "Categories": Array.from(new Set(products.flatMap(product =>
                                product.product.categories?.map(category => category.category) || []))),
                            "Items": products.map(product => ({
                                "ProductID": product.product._id,
                                "SKU": product.product.slug,
                                "ProductName": product.product.name,
                                "Quantity": product.quantity,
                                "ItemPrice": product.product.discountedPrice ?? product.product.price,
                                "RowTotal": Number(client_getAccuratePrice(hasDiscount ?? false, product.product)) * product.quantity,
                                "ProductURL": `${NEXT_BASE_URL}/urunler/${product.product.slug}`,
                                "ImageURL": `https://www.selfyarns.com/api/product-images/${product.product.slug}/${product.product.images?.find(image => image.isThumbnail)?.filename ?? product.product.images?.[0]?.filename}`,
                                "ProductCategories": product.product.categories?.map(category => category.category) ?? []
                            }))
                        }
                        window.klaviyo.track("Started Checkout", item);
                    }
                    if (window.klaviyo) {
                        window.klaviyo.identify({
                            'email': formData.get('email'),
                            'first_name': formData.get('name'),
                            'last_name': formData.get('surname'),
                            'phone_number': formData.get('phone')
                        }, checkoutKlaviyoCallback)
                    }
                }
            } else if (state.currentSection === 1) {
                sendGTMEvent({
                    event: 'add_shipping_info',
                    ecommerce: {
                        currency: 'TRY',
                        value: discountedTotal ?? await server_calculateFinalCartProductsTotal(products),
                        items: [items],
                    }
                })
            } else if (state.currentSection === 2) {
                sendGTMEvent({
                    event: 'add_payment_info',
                    ecommerce: {
                        currency: 'TRY',
                        value: discountedTotal ?? await server_calculateFinalCartProductsTotal(products),
                        items: [items],
                    }
                })
            }
        }

        const newState = await handleCheckoutNext(state, formData);
        setState({ ...newState, products, coupon: coupon?.code, discountedTotal });
        if (newState.redirectURL) {
            window.location.href = newState.redirectURL
        }
    };

    const handlePrevious = async (formData: FormData) => {
        const newState = await handleCheckoutPrev(state, formData);
        setState({ ...newState, products, coupon: coupon?.code, discountedTotal });
    };

    useEffect(() => {
        setState((_state) => ({ ..._state, products, coupon: coupon?.code, discountedTotal }));
    }, [coupon, products, discountedTotal])

    const sections = [
        { title: "İletişim Bilgileri", id: "contact" },
        { title: "Teslimat Ayrıntıları", id: "delivery" },
        { title: "Ödeme Detayları", id: "payment" },
    ]

    const renderSection = (index: number) => {
        switch (index) {
            case 0:
                return (
                    <ContactInformationForm state={state} action={handleNext} products={products} />
                )
            case 1:
                return (
                    <DeliveryInformationForm state={state} action={handleNext} onPrevious={handlePrevious} />
                )
            default:
                return (
                    <PaymentDetails state={state} action={handleNext} onPrevious={handlePrevious} />
                )
        }
    }

    return (
        <div className="md:col-span-2">
            <Card className="shadow-lg rounded-lg overflow-hidden">
                <CardContent className="p-6">
                    {sections.map((section, index) => (
                        <div key={section.id} className="mb-6 last:mb-0">
                            <div className="flex items-center justify-between py-2 border-b border-gray-200">
                                <h2 className="text-xl font-semibold">{section.title}</h2>
                            </div>
                            {state.currentSection === index && (
                                <div className="mt-4">
                                    {renderSection(index)}
                                </div>
                            )}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}