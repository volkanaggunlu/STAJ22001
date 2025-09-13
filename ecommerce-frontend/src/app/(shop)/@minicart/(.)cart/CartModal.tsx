'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import CartProductShowcase from '@/components/organisms/CartProductShowcase';
import { Button } from '@/components/ui/button';
import { CURRENCY_SYMBOL, DISCOUNT_LAST_THRESHOLD, DISCOUNT_MID_THRESHOLD, FREE_SHIPPING_THRESHOLD, MID_THRESHOLD_DISCOUNT_AMOUNT, LAST_THRESHOLD_DISCOUNT_AMOUNT, SHIPPING_COST } from '@/lib/client-constants';
import { Cart, CartProduct } from '@/lib/types/Cart';
import CartProgress from './CartProgress';

import { client_calculateCartProductsExceptBundles, client_calculateCartProductsTotal } from '@/lib/client/clientUtils';
import { useDiscount } from '@/hooks/use-discount';

import { getCart } from '@/ecommerce/cart';
import Loading from '../../loading';
import CartProductDisplayerShowcase from '@/components/organisms/CartProductDisplayerShowcase';
import { useCart } from '@/hooks/use-cart';

const CartModal = ({ initialCart }: { initialCart: Cart }) => {
    const [products, setProducts] = useState(initialCart.products);
    const [addingProduct, setAddingProduct] = useState(false); // a useEffect listens to it change to true, refetches the cart and sets it back to false

    const router = useRouter();
    const modalRef = useRef<HTMLDivElement>(null);
    const searchParams = useSearchParams();

    const { discountInfo } = useDiscount();
    const hasDiscount = discountInfo?.hasDiscount;

    const cart = useCart().cart;

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        window.scrollTo(0, 0);
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [searchParams]);

    useEffect(() => {
        const fetchCart = async () => {
            const cart = await getCart();
            setProducts(cart.products);
            setAddingProduct(false);
        };
        fetchCart();
    }, [cart, addingProduct]);

    const totalPrice = client_calculateCartProductsTotal(hasDiscount ?? false, products)
    const cartMinusBundle = client_calculateCartProductsExceptBundles(hasDiscount ?? false, products)

    const closeModal = useCallback(() => {
        setTimeout(() => router.back(), 100);
    }, [router]);

    const handleOutsideClick = useCallback((event: React.MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
            closeModal();
        }
    }, [closeModal]);

    const navigateToCart = useCallback(() => {
        setTimeout(() => window.location.reload(), 100);
    }, []);

    const onCartProductDisplayerAdd = () => {
        setAddingProduct(true);
    }

    return (
        <div
            className="fixed inset-0 top-0 right-0 bg-black bg-opacity-50 z-50 flex justify-end items-center p-1 sm:p-6 md:p-8"
            onClick={handleOutsideClick}
        >
            <div
                ref={modalRef}
                className="bg-white w-full sm:w-[90%] md:w-[70%] lg:w-[50%] xl:w-[40%] h-[90vh] rounded-lg shadow-2xl transform transition-all duration-300 ease-out flex flex-col"
            >
                <div className='flex-1 overflow-y-auto p-4'>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold">Sepetiniz</h2>
                        <div className='flex flex-row justify-center items-center'>
                            {/*cartMinusBundle*/totalPrice > FREE_SHIPPING_THRESHOLD ? <h3 className="text-md font-bold mr-4 text-right">ÜCRETSİZ KARGO!</h3> : null}
                            <button onClick={closeModal} className="text-2xl">&times;</button>
                        </div>
                    </div>
                    {addingProduct ? (
                        <Loading />
                    ) : <CartProductShowcase products={products} setProducts={setProducts} />}
                    {/* the suggested products section */}
                    {/* <CartProductDisplayerShowcase onAdd={onCartProductDisplayerAdd} products={products}/> */}
                </div>
                <div className="sticky bottom-0 left-0 right-0 p-4 px-8 bg-background border-t">
                    <div id="progress" className="mb-4">
                        <CartProgress cartTotal={totalPrice} cartMinusBundle={cartMinusBundle} />
                    </div>
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-md font-bold">
                            Ara toplam:
                            {/* 
                                { 
                                 // ESKİDEN THRESHOLDLARDA TL BAZINDA İNDİRİM VERİLDİĞİNDE KULLANILIRDI  
                                }  
                            {cartMinusBundle >= DISCOUNT_MID_THRESHOLD ? (
                                <>
                                    <span className="mr-4">
                                        {cartMinusBundle >= DISCOUNT_LAST_THRESHOLD
                                            ? (totalPrice - LAST_THRESHOLD_DISCOUNT_AMOUNT).toFixed(2)
                                            : (totalPrice - MID_THRESHOLD_DISCOUNT_AMOUNT).toFixed(2)}{CURRENCY_SYMBOL}
                                    </span>
                                    <span className="line-through" style={{ fontWeight: "400" }}>{totalPrice.toFixed(2)}{CURRENCY_SYMBOL}</span>
                                </>
                            ) : ( */}
                            <span>{" " + totalPrice.toFixed(2)}{CURRENCY_SYMBOL}{FREE_SHIPPING_THRESHOLD > totalPrice && ` + ${Number(SHIPPING_COST).toFixed(2)} kargo`}</span>
                            {/* )} */}
                        </p>
                    </div>
                    <div className="flex flex-col space-y-2">
                        <Button onClick={navigateToCart} className="w-full">DEVAM ET</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartModal;