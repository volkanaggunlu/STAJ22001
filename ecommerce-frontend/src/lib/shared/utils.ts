import { Product, Variant } from "../types/Product";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { toZonedTime } from 'date-fns-tz'

import { API_BASE_URL } from '../server-constants'

import _slugify from 'slugify'

export function slugify(text: string) {
  return _slugify(text, {
    lower: true,
    locale: 'tr',
  })
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatImageURL(image: any, slug: string) {
  return `${API_BASE_URL}/product-images/${slug}/${image.filename}`
}

export function formatReviewImageURL(image: any, slug: string) {
  return `${API_BASE_URL}/product-images/${slug}/review/${image}`
}

export function getTurkeyTime(date: Date) {
  return toZonedTime(date, 'Europe/Istanbul')
}
export function getDiscountedPrice(product: Product, selectedVariant?: Variant | null) {
    // i needed the weird second argument because there was no better way to check if the product was a variant one or not in productContainer at that moment.

    if (selectedVariant && selectedVariant.product) {
        product = selectedVariant.product
    } else if (selectedVariant && !selectedVariant.product) {
        alert("Ürün bilgileri alınamadı. Lütfen bizimle iletişime geçin.")
    }

    return product.discountedPrice;
}

export function getFullPrice(product: Product, selectedVariant?: Variant | null) {
    // i needed the weird second argument because there was no better way to check if the product was a variant one or not in productContainer at that moment.

    if (selectedVariant && selectedVariant.product) {
        product = selectedVariant.product
    } else if (selectedVariant && !selectedVariant.product) {
        alert("Ürün bilgileri alınamadı. Lütfen bizimle iletişime geçin.")
    }

    return product.price;
}