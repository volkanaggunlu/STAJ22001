import { DiscountTimer } from "@/app/(shop)/urunler/[slug]/types";

export type DiscountInfo = {
    hasDiscount: boolean;
    lightbox: "exclusive" | "exclusiveReminder" | "lastChance" | "lastChanceReminder" | "information";
    discountTimer: DiscountTimer;
};
