import { DiscountInfo } from "@/lib/types/DiscountInfo";
import DiscountCountdown from "../atoms/DiscountCountdown";

export default function DynamicDiscountCountDown(discountInfo: DiscountInfo) {
    // use appropriate deadline based on the lightbox type.
    if (!discountInfo || !discountInfo.discountTimer) {
        return null;
    }

    const endFirstDiscount = new Date(discountInfo.discountTimer.value.endFirstDiscount);
    const endLastDiscount = new Date(discountInfo.discountTimer.value.endLastDiscount);

    const lightbox = discountInfo.lightbox

    if (lightbox === "exclusive") {
        return (
            <DiscountCountdown endDate={endFirstDiscount} title="Size özel indirimin bitmesine son:" />
        )
    } else if (lightbox === "lastChance") {
        return (
            <DiscountCountdown endDate={endLastDiscount} title="İndiriminizin süresi aslında bitti. Size son fırsat:" />
        )
    } else if (lightbox === "lastChanceReminder") {
        return (
            <DiscountCountdown endDate={endLastDiscount} title="Son fırsat indiriminizin bitmesine son:" />
        )
    } else {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0); // Set time to midnight
        return <DiscountCountdown endDate={tomorrow} title="İndiriminiz sona erdi. Sonraki indiriminizin başlamasına:" />
    }

}