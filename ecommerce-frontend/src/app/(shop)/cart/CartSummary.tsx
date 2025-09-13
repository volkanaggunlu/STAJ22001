"use client";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import CartProductShowcase from '@/components/organisms/CartProductShowcase'
import { CartProduct } from "@/lib/types/Cart";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { applyCoupon } from "@/ecommerce/orders";
import { Coupon } from "@/lib/types/Coupon";
import CartProgress from "../@minicart/(.)cart/CartProgress";
import { CURRENCY_SYMBOL, FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "@/lib/client-constants";
import { client_getAccuratePrice } from "@/lib/client/discountUtils";
import { client_calculateCartProductsExceptBundles, client_calculateFinalCartProductsTotal } from "@/lib/client/clientUtils";
import { useDiscount } from "@/hooks/use-discount";
import { getCart } from '@/ecommerce/cart';
import { useCart } from "@/hooks/use-cart";

export default function CartSummary({ products, setProducts, coupon, setCoupon, discountedTotal, setDiscountedTotal }: { products: CartProduct[], setProducts: React.Dispatch<React.SetStateAction<CartProduct[]>>, coupon: Coupon | null, setCoupon: React.Dispatch<React.SetStateAction<Coupon | null>>, discountedTotal: number, setDiscountedTotal: React.Dispatch<React.SetStateAction<number>> }) {
    // TO_DO: This might be scrollable with limited with on checkout so that it doesn't cover the whole page 
    const [couponInput, setCouponInput] = useState('');
    const [error, setError] = useState('');
    const [addingProduct, setAddingProduct] = useState(false); // a useEffect listens to it change to true, refetches the cart and sets it back to false

    const { discountInfo } = useDiscount();
    const _cart = useCart().cart;
    const hasDiscount = discountInfo?.hasDiscount;

    // calculate total price
    const totalPrice = products.reduce((acc, product) => {
        return acc + Number(client_getAccuratePrice(hasDiscount ?? false, product.product)) * Number(product.quantity);
    }, 0);

    const finalPrice = client_calculateFinalCartProductsTotal(hasDiscount ?? false, products);

    const cartMinusBundle = client_calculateCartProductsExceptBundles(hasDiscount ?? false, products);

    useEffect(() => {
        const fetchCart = async () => {
            const cart = await getCart();
            setProducts(cart.products);
            setAddingProduct(false);
        };
        fetchCart();
    }, [_cart, addingProduct]);


    const handleApplyCoupon = async () => {
        setError('');
        try {
            const result = await applyCoupon(couponInput);
            if (result.status === "fail" || !result.coupon) {
                throw new Error(result.message);
            }
            setCoupon(result.coupon);
            setDiscountedTotal(Number(result.discountedTotal.toFixed(2)));
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message.startsWith('Kupon') ? err.message : 'Birşeyler yanlış gitti.' );
            }
        }
    };

    const onCartProductDisplayerAdd = () => {
        setAddingProduct(true);
    }

    return (
        <div className="md:col-span-1">
            <Card className="shadow-lg rounded-lg overflow-hidden">
                <CardHeader>
                    <CardTitle className="text-xl font-bold">Sipariş Özeti</CardTitle>
                    <div className="flex items-center space-x-2">
                        <Input
                            type="text"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            placeholder="Kupon Kodu"
                            className="w-full p-2 border border-gray-300 rounded-md"
                        />
                        <Button onClick={handleApplyCoupon}>Uygula</Button>
                    </div>
                    {error && <p className="text-red-500 text-paragraph-text">{error}</p>}
                    {coupon && (coupon.code === "HELLO" ? <p className="text-green-500 text-paragraph-text">Siparişinin yanında ekstradan bir gül göndereceğiz!</p> : <p className="text-green-500 text-paragraph-text">Kupon Uygulandı</p>)}
                </CardHeader>
                <CardContent className="p-0 px-2">
                    <CartProductShowcase products={products} setProducts={setProducts} enabled={coupon && coupon.code ? false : true} coupon={coupon ?? undefined} />
                    {/* <CartProductDisplayerShowcase onAdd={onCartProductDisplayerAdd} products={products} /> */}
                    <Card className="mt-4">
                        <CardContent className="flex justify-between">
                            <span>Kargo Ücreti:</span>
                            <span>{totalPrice <= FREE_SHIPPING_THRESHOLD ? `${SHIPPING_COST.toFixed(2)}${CURRENCY_SYMBOL}` : 'Ücretsiz'}</span>
                        </CardContent>
                    </Card>

                </CardContent>
                <div id="progress" className="mb-4">
                    <CartProgress cartTotal={totalPrice} cartMinusBundle={cartMinusBundle} />
                </div>
                <CardFooter className="bg-gray-50 p-4">
                    <div className="flex w-full justify-between font-bold text-lg">
                        <span>Toplam:</span>
                        {discountedTotal > 0 ? (
                            <>
                                <span className="line-through text-gray-500">{finalPrice > totalPrice ? finalPrice.toFixed(2) : totalPrice.toFixed(2)}₺</span>
                                <span>{discountedTotal.toFixed(2)}₺</span>
                            </>
                        ) : finalPrice < totalPrice ? (
                            <>
                                <span className="line-through text-gray-500">{totalPrice.toFixed(2)}₺</span>
                                <span>{finalPrice.toFixed(2)}₺</span>
                            </>
                        ) : (
                            <span>{finalPrice.toFixed(2)}₺</span>
                        )}
                    </div>
                </CardFooter>
            </Card>
        </div >
    )
}

