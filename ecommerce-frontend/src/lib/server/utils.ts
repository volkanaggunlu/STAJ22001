import { DISCOUNT_LAST_THRESHOLD, DISCOUNT_MID_THRESHOLD, FREE_SHIPPING_THRESHOLD, LAST_THRESHOLD_DISCOUNT_AMOUNT, MID_THRESHOLD_DISCOUNT_AMOUNT, SHIPPING_COST } from '../client-constants'

import _slugify from 'slugify'
import { CartProduct } from "../types/Cart"
import { server_getAccuratePrice } from "./serverDiscountUtils"

export async function server_calculateFinalCartProductsTotal(products: CartProduct[]) {
  const totalPrice = await server_calculateCartProductsTotal(products);

  const cartMinusBundle = await server_calculateCartProductsExceptBundles(products);

  let finalPrice = totalPrice;

  // YORUMLU PARÇALAR ESKİDEN SEPETTE TL İNDİRİMİ YAPARKEN KULLANILIRDI
  // if (cartMinusBundle >= DISCOUNT_LAST_THRESHOLD) {
  //   finalPrice = totalPrice - LAST_THRESHOLD_DISCOUNT_AMOUNT;
  // } else if (cartMinusBundle >= DISCOUNT_MID_THRESHOLD) {
  //   finalPrice = totalPrice - MID_THRESHOLD_DISCOUNT_AMOUNT;
  // } else 
  if (totalPrice <= FREE_SHIPPING_THRESHOLD) {
    finalPrice = totalPrice + SHIPPING_COST;
  }

  return finalPrice;
  
} 

export async function server_calculateCartProductsExceptBundles(products: CartProduct[]) {
  const cartMinusBundle = Number((await Promise.all(products.map(async (product: CartProduct) => {
    const price = Number(await server_getAccuratePrice(product.product));
    if ((product.product.bundle && product.product.bundle.amount >= 2) || product.product.slug === "16'li-sipsirin-koleksiyon") {
      return 0;
    }
    return price * product.quantity;
  }))).reduce((total, current) => total + current, 0).toFixed(2));

  return cartMinusBundle;
}

export async function server_calculateCartProductsTotal(products: CartProduct[]) {
  const totalPrice = Number((await Promise.all(products.map(async (product: CartProduct) => {
    const price = Number(await server_getAccuratePrice(product.product));
    return price * product.quantity;
  }))).reduce((total: number, productTotal: number) => total + productTotal, 0).toFixed(2));

  return totalPrice;
}