// context/DiscountProvider.js
"use client";

import { fetchData } from "@/lib/service";
import { createContext, useEffect, useState } from "react";
import { DiscountTimer } from "./urunler/[slug]/types";

type DiscountContextType = {
    discountInfo: {
        hasDiscount: boolean;
        lightbox: "exclusive" | "lastChance" | "lastChanceReminder" | "information";
        discountTimer: DiscountTimer;
    } | null;
    headerNoterOpen: boolean;
    setHeaderNoterOpen: (open: boolean) => void;
};

// Create the context
export const DiscountContext = createContext<DiscountContextType | null>(null);

// Provider component
export const DiscountProvider = ({ children }: any) => {
    const [discountInfo, setDiscountInfo] = useState<DiscountContextType["discountInfo"]>(null);
    const [headerNoterOpen, setHeaderNoterOpen] = useState(true);

    useEffect(() => {
        const fetchDiscount = async () => {
            const response = await fetchData("discountTimer/get") as DiscountTimer;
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
                    setDiscountInfo({ hasDiscount: true, lightbox: "lastChanceReminder", discountTimer: { ...response, value: { ...response.value, endFirstDiscount: new Date(response.value.endFirstDiscount), endLastDiscount: new Date(response.value.endLastDiscount) } } })
                } else {
                    // THIS IS THE ORIGINAL CODE THAT SOMETIMES LEAVES MOMENTS WITHOUT DISCOUNT
                    // setDiscountInfo({ hasDiscount: false, lightbox: "information", discountTimer: { ...response, value: { ...response.value, endFirstDiscount: new Date(response.value.endFirstDiscount), endLastDiscount: new Date(response.value.endLastDiscount) } } })

                    // THIS IS THE NEW CODE THAT ALWAYS GIVES 2 MORE HOURS OF DISCOUNT
                    const discountTimer = (await fetchData("discountTimer/addEndLastDiscount")) as DiscountTimer;
                    setDiscountInfo({ hasDiscount: true, lightbox: "lastChance", discountTimer: { ...discountTimer, value: { ...discountTimer.value, endFirstDiscount: new Date(discountTimer.value.endFirstDiscount), endLastDiscount: new Date(discountTimer.value.endLastDiscount) } } })
                }
            } else if (endFirstDiscount) {
                if (endFirstDiscount > now) {
                    setDiscountInfo({ hasDiscount: true, lightbox: "exclusive", discountTimer: { ...response, value: { ...response.value, endFirstDiscount: new Date(response.value.endFirstDiscount), endLastDiscount: new Date(response.value.endLastDiscount) } } })
                } else {
                    const discountTimer = (await fetchData("discountTimer/addEndLastDiscount")) as DiscountTimer;
                    setDiscountInfo({ hasDiscount: true, lightbox: "lastChance", discountTimer: { ...discountTimer, value: { ...discountTimer.value, endFirstDiscount: new Date(discountTimer.value.endFirstDiscount), endLastDiscount: new Date(discountTimer.value.endLastDiscount) } } })
                }
            } else {
                // Not sure if this else is ever useful
                setDiscountInfo({ hasDiscount: false, lightbox: "exclusive", discountTimer: { ...response, value: { ...response.value, endFirstDiscount: new Date(response.value.endFirstDiscount), endLastDiscount: new Date(response.value.endLastDiscount) } } })
            }
        };

        fetchDiscount();
    }, []);

    // Provide both the loading state and the discount status
    return (
        <DiscountContext.Provider value={{ discountInfo, headerNoterOpen, setHeaderNoterOpen }}>
            {children}
        </DiscountContext.Provider>
    );
};
