"use server"
import { CartIcon } from "@/assets/icons";
import { createCartSession, getCartSession, deleteCartSession, getSession } from "@/lib/auth/session";
// Adding a product to the cart has two parts:
// 1. Adding the product to the cart on the frontend so the user can see it
// 2. Adding the product to the user's cart on the backend so the user can see it after refreshing the page
import { sendData, fetchData, updateData, deleteData } from "@/lib/service";
import { Cart, CartProduct } from "@/lib/types/Cart";
import { Product } from "@/lib/types/Product";

import { revalidatePath } from "next/cache";

export const getCart = async (): Promise<Cart> => {
    const cart = await fetchData("cart/");

    return cart;
};

export const getCartById = async (id: string): Promise<Cart> => {
    const cart = await fetchData("cart/" + id)
    
    return cart
}

export const addToCart = async (productId: string, quantity = 1, bundledProducts: Product[] = []) => {
    const cart = await sendData("cart/", {
        productId,
        quantity,
        bundledProducts: bundledProducts.map((product) => product._id),
    })

    const session_id = await getCartSession();
    if (!session_id || cart._id !== session_id) {
        await createCartSession(cart._id);
    } 

    revalidatePath('/cart');

    return cart;
};

export const refreshCartSession = async () => {
    await deleteCartSession();
    const cart = await fetchData('cart/')

    await createCartSession(cart._id)

    revalidatePath('/cart')
    return cart;
}

export const ensureCart = async () => {
    const session_id = await getCartSession();
    const trueCart = await getCart()

    
    if (!session_id) {
        await createCartSession(trueCart._id)
        return trueCart;
    } else if (trueCart && trueCart.status == "fail") {
        await deleteCartSession();
        const newCart = await getCart();
        await createCartSession(newCart._id);
        return newCart;
    }

    const sessionCart = await getCartById(session_id);
    if (sessionCart && (sessionCart.bought || (trueCart && trueCart._id !== sessionCart._id))) {
        await createCartSession(trueCart._id)
    }

    return trueCart
}

export const updateCart = async (productId: string, quantity: number) => {
    const cart = await updateData(`cart/`, productId, {
        quantity,
    });

    const session_id = await getCartSession();
    if (!session_id || cart._id !== session_id) {
        await createCartSession(cart._id);
    } 

    revalidatePath('/cart');

    return cart;
};

export const increaseQuantity = async (cartProduct: CartProduct): Promise<Cart | undefined> => {
    const newCart = await updateCart(JSON.stringify({_id: cartProduct.product._id, bundledProducts: cartProduct.bundledProducts.map((product) => product._id)}), cartProduct.quantity + 1);

    return newCart;
};

export const decreaseQuantity = async (cartProduct: CartProduct): Promise<Cart | undefined> => {
    const newCart = await updateCart(JSON.stringify({_id: cartProduct.product._id, bundledProducts: cartProduct.bundledProducts.map((product) => product._id)}), cartProduct.quantity - 1);

    return newCart;
};
    // Önemli !
export const removeFromCart = async (cartProduct: CartProduct): Promise<Cart> => {
    const cart = await deleteData("cart/", JSON.stringify({_id: cartProduct.product._id, bundledProducts: cartProduct.bundledProducts.map((product) => product._id)}));

    const session_id = await getCartSession();
    if (!session_id || cart._id !== session_id) {
        await createCartSession(cart._id);
    } 

    revalidatePath('/cart');

    return cart;
};
    // Önemli !
export const clearCart = async (): Promise<Cart> => {
    const cart = await deleteData("cart/");
    
    const session_id = await getCartSession();
    if (!session_id || cart._id !== session_id) {
        await createCartSession(cart._id);
    } 

    revalidatePath('/cart');

    return cart;
};

export const buyNow = async (productId: string) => {
};