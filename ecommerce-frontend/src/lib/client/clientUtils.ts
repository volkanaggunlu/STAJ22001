import { DISCOUNT_LAST_THRESHOLD, DISCOUNT_MID_THRESHOLD, FREE_SHIPPING_THRESHOLD, LAST_THRESHOLD_DISCOUNT_AMOUNT, MID_THRESHOLD_DISCOUNT_AMOUNT, SHIPPING_COST } from '../client-constants'

import _slugify from 'slugify'
import { CartProduct } from "../types/Cart"
import { client_getAccuratePrice } from './discountUtils';

export function client_calculateFinalCartProductsTotal(hasDiscount: Boolean, products: CartProduct[]) {
    const totalPrice = client_calculateCartProductsTotal(hasDiscount, products);

    const cartMinusBundle = client_calculateCartProductsExceptBundles(hasDiscount, products);

    let finalPrice = totalPrice;

    // YORUMLU PARÇALAR ESKİDEN SEPETTE TL İNDİRİMİ YAPARKEN KULLANILIRDI
    // if (cartMinusBundle >= DISCOUNT_LAST_THRESHOLD) {
    //     finalPrice = totalPrice - LAST_THRESHOLD_DISCOUNT_AMOUNT;
    // } else if (cartMinusBundle >= DISCOUNT_MID_THRESHOLD) {
    //     finalPrice = totalPrice - MID_THRESHOLD_DISCOUNT_AMOUNT;
    // } else 
    if (totalPrice <= FREE_SHIPPING_THRESHOLD) {
        finalPrice = totalPrice + SHIPPING_COST;
    }

    return finalPrice;

}

export function client_calculateCartProductsExceptBundles(hasDiscount: Boolean, products: CartProduct[]) {
    const cartMinusBundle = Number(products.reduce((total: number, product: CartProduct) => {
        const price = Number(client_getAccuratePrice(hasDiscount, product.product));

        if (!price) {
            return total;
        }

        if ((product.product.bundle && product.product.bundle.amount >= 2) || product.product.slug === "16'li-sipsirin-koleksiyon") {
            return total;
        }
        return total + (price * product.quantity);
    }, 0).toFixed(2))

    return cartMinusBundle;
}

export function client_calculateCartProductsTotal(hasDiscount: Boolean, products: CartProduct[]) {
    const totalPrice = Number(products.reduce((total: number, product: CartProduct) => {
        const price = Number(client_getAccuratePrice(hasDiscount, product.product));

        if (!price) {
            return total;
        }

        return total + (price * product.quantity);
    }, 0).toFixed(2))

    return totalPrice
}