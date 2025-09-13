'use client'
import { useState } from "react";

import CartSummary from "./CartSummary";
import CheckoutFlow from "./CheckoutFlow";
import { FormState } from "./definitions";
import { Cart } from "@/lib/types/Cart";
import { Coupon } from "@/lib/types/Coupon";

export default function CheckoutContainer({cart}: {cart: Cart}) {
    const [products, setProducts] = useState(cart.products);
    const [state, setState] = useState<FormState>({ currentSection: 0, products });
    const [coupon, setCoupon] = useState<Coupon | null>(null);
    const [discountedTotal, setDiscountedTotal] = useState<number>(0);

    // old: cart threshold discounts are handled seperately on each edge. Edges being: CartSummary, CheckoutFlow, payments, backend etc. This is miserable. Gotta make sure all are synced for now...
    // 10 june 2025: welp, solved by removing all discounts, now gifting stuff instead of discounting the cart. This is a better UX anyway, so no need to sync discounts across edges.

    return (
        <>
            <CartSummary products={products} setProducts={setProducts} coupon={coupon} setCoupon={setCoupon} discountedTotal={discountedTotal} setDiscountedTotal={setDiscountedTotal}/>
            <CheckoutFlow products={products} state={state} setState={setState} coupon={coupon} discountedTotal={discountedTotal}/>
        </>
    )
}