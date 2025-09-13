import { Coupon } from "./Coupon";
import { Product } from "./Product";
export type Cart = {
    _id: string;
    user: string;
    products: CartProduct[]
    bought: boolean;
    createdAt: string;
    updatedAt: string;
    status: string;
    message: string;
    coupon: string;
}

export type CartProduct = {
    product: Product;
    quantity: number;
    bundledProducts: Product[];
}