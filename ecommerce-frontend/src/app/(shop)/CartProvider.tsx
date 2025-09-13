// context/CartProvider.js
"use client";

import { fetchData } from "@/lib/service";
import { createContext, useEffect, useState } from "react";
import { DiscountTimer } from "./urunler/[slug]/types";
import { Cart } from "@/lib/types/Cart";

type CartContextType = {
    cart: Cart | null;
    setCart: (cart: Cart | null) => void;
};

// Create the context
export const CartContext = createContext<CartContextType | null>(null);

// Provider component
export const CartProvider = ({ children }: any) => {
    const [cart, setCart] = useState<CartContextType["cart"]>(null);

    // Provide the cart
    return (
        <CartContext.Provider value={{ cart, setCart }}>
            {children}
        </CartContext.Provider>
    );
};
