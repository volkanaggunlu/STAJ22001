import { DiscountTimer } from "@/app/(shop)/urunler/[slug]/types";
import { fetchData } from "../service";
import { Product } from "../types/Product";


export async function server_getDiscountInfo() {
    const response = (await fetchData("discountTimer/get")) as DiscountTimer;

    let discountInfo = { discountTimer: response } as {
        hasDiscount: boolean;
        lightbox: "exclusive" | "exclusiveReminder" | "lastChance" | "lastChanceReminder" | "information";
        discountTimer: DiscountTimer;
    }

    const now = new Date();

    const data = response.value

    let endLastDiscount: Date | null = null;
    if (data.endLastDiscount) {
        endLastDiscount = new Date(data.endLastDiscount);
    }

    let endFirstDiscount: Date | null = null;
    if (data.endFirstDiscount) {
        endFirstDiscount = new Date(data.endFirstDiscount);
    }

    if (endLastDiscount) {
        if (endLastDiscount > now) {
            discountInfo = { hasDiscount: true, lightbox: "lastChanceReminder", discountTimer: response }
        } else {
            discountInfo = { hasDiscount: false, lightbox: "information", discountTimer: response }
        }
    } else if (endFirstDiscount) {
        if (endFirstDiscount > now) {
            discountInfo = { hasDiscount: true, lightbox: "exclusive", discountTimer: response }
        } else {
            const discountTimer = (await fetchData("discountTimer/addEndLastDiscount")) as DiscountTimer;
            discountInfo = { hasDiscount: true, lightbox: "lastChance", discountTimer: discountTimer }
        }
    } else {
        // Not sure if this else is ever useful
        discountInfo = { hasDiscount: false, lightbox: "exclusive", discountTimer: response }
    }

    return discountInfo
}


export async function server_getAccuratePrice(product: Product) {
    const discountInfo = await server_getDiscountInfo();

    const hasDiscount = discountInfo?.hasDiscount;

    let priceToReturn = product.price;

    if (hasDiscount && product.discountedPrice && (!product.price || Number(product.discountedPrice) < Number(product.price))) {
        priceToReturn = product.discountedPrice;
    }

    return priceToReturn;
}

export async function server_productIsDiscounted(product: Product) {
    const discountInfo = await server_getDiscountInfo();

    const hasDiscount = discountInfo?.hasDiscount;

    return hasDiscount && product.discountedPrice && product.price && (Number(product.discountedPrice) < Number(product.price));
}