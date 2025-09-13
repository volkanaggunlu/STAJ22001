import { useContext } from "react";
import { DiscountContext } from "@/app/(shop)/DiscountProvider";

// Hook to access the context
export const useDiscount = () => {
    const context = useContext(DiscountContext);
    if (!context) {
        throw new Error("useDiscount must be used within a DiscountProvider");
    }
    return context;
};
