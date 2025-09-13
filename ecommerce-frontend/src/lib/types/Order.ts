import { Cart, CartProduct } from "./Cart";
import { Product } from "./Product";
import { Status } from "./Status";

export type Order = {
    status: Status;
    _id: string;
    cart: Cart // must populate
    merchant_oid: string;
    email: string;
    customer_note: string;
    giftee: string;
    payment_amount: number;
    payment_type: 'eft' | 'card';
    test_mode: boolean;
    name: string;
    surname: string;
    address: string;
    country: string;
    district: string;
    city: string;
    zipCode: string;
    phone: string;
    createdAt: string;
    updatedAt: string;
    order_no: number;
    basit_kargo_id: string;
    track_no: string;
    freeShipping: boolean;
};