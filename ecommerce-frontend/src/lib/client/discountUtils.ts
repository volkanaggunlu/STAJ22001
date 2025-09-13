"use client";

import { useDiscount } from "@/hooks/use-discount";
import { Product, Variant } from "@/lib/types/Product";

export function client_getAccuratePrice(hasDiscount: Boolean, product: Product, selectedVariant?: Variant | null) {
    // i needed the weird second argument because there was no better way to check if the product was a variant one or not in productContainer at that moment.

    if (selectedVariant && selectedVariant.product) {
        product = selectedVariant.product
    } else if (selectedVariant && !selectedVariant.product) {
        alert("Ürün bilgileri alınamadı. Lütfen bizimle iletişime geçin.")
    }

    let priceToReturn = product.price;

    if (hasDiscount && product.discountedPrice && (!product.price || Number(product.discountedPrice) < Number(product.price))) {
        priceToReturn = product.discountedPrice;
    }

    return priceToReturn;
}

export function client_productIsDiscounted(hasDiscount: Boolean, product: Product, selectedVariant?: Variant | null) {
    // i needed the weird third argument because there was no better way to check if the product was a variant one or not in productContainer at that moment.

    if (selectedVariant && selectedVariant.product) {
        product = selectedVariant.product
    } else if (selectedVariant && !selectedVariant.product) {
        alert("Ürün bilgileri alınamadı. Lütfen bizimle iletişime geçin.")
    }
    
    return hasDiscount && product.discountedPrice && product.price && (Number(product.discountedPrice) < Number(product.price));
}

