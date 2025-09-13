import DiscountCountdownModal from "../atoms/DiscountCountdownModal";
import { server_getDiscountInfo } from "@/lib/server/serverDiscountUtils";

export default async function DynamicDiscountCountDownModal() {
    // use appropriate deadline based on the lightbox type.
    const discountInfo = await server_getDiscountInfo();
    const endFirstDiscount = new Date(discountInfo.discountTimer.value.endFirstDiscount);
    const endLastDiscount = new Date(discountInfo.discountTimer.value.endLastDiscount);

    const lightbox = discountInfo.lightbox

    if (lightbox === "exclusive") {
        return (
            <DiscountCountdownModal endDate={endFirstDiscount} title="Size özel indirimin bitmesine son:" />
        )
    } else if (lightbox === "lastChance") {
        return (
            <DiscountCountdownModal endDate={endLastDiscount} title="İndiriminizin süresi aslında bitti. Size son fırsat:" />
        )
    } else if (lightbox === "lastChanceReminder") {
        return (
            <DiscountCountdownModal endDate={endLastDiscount} title="Son fırsat indiriminizin bitmesine son:" />
        )
    } else {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0); // Set time to midnight
        return <DiscountCountdownModal endDate={tomorrow} title="İndiriminiz sona erdi. Sonraki indiriminizin başlamasına:" />
    }

}