"use client";
import DiscountCountdownHeader from "../atoms/DiscountCountdownHeader";
import { useDiscount } from "@/hooks/use-discount";

export default function DynamicDiscountCountDownHeader() {
    // use appropriate deadline based on the lightbox type.
    const { discountInfo } = useDiscount();

    if (!discountInfo || !discountInfo.discountTimer) {
        return null;
    }

    const endFirstDiscount = new Date(discountInfo.discountTimer.value.endFirstDiscount);
    const endLastDiscount = new Date(discountInfo.discountTimer.value.endLastDiscount);

    const lightbox = discountInfo.lightbox

    if (lightbox === "exclusive") {
        return (
            <DiscountCountdownHeader endDate={endFirstDiscount} title="Size özel indirimlerin bitmesine son:" />
        )
    } else if (lightbox === "lastChance") {
        return (
            <DiscountCountdownHeader endDate={endLastDiscount} title="İndiriminiz aslında bitti. Son fırsatınız:" />
        )
    } else if (lightbox === "lastChanceReminder") {
        return (
            <DiscountCountdownHeader endDate={endLastDiscount} title="Son fırsat indiriminizin bitmesine son:" />
        )
    } else {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0); // Set time to midnight
        return <DiscountCountdownHeader endDate={tomorrow} title="İndiriminiz sona erdi. Sonraki indiriminize:" />
    }

}