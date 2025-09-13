import { useContext } from "react";
import { CartContext } from "@/app/(shop)/CartProvider";

// Hook to access the context
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};
