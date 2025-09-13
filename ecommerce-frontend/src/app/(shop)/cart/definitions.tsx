import { CartProduct } from "@/lib/types/Cart";
import { NextResponse } from "next/server";

export interface FormProps {
    state: FormState;
    action: (formData: FormData) => Promise<void>;
    onPrevious?: (formData: FormData) => Promise<void>;
    products?: CartProduct[];
}

export type FormState = {
    errors?: {
        email?: string[];
        name?: string[];
        surname?: string[];
        phone?: string[];
        customerNote?: string[];
        giftee?: string[];
        country?: string[];
        address?: string[];
        district?: string[];
        city?: string[];
        zipCode?: string[];
        paymentMethod?: string[];
    };
    email?: string;
    name?: string;
    surname?: string;
    phone?: string;
    customerNote?: string;
    giftee?: string;
    country?: string;
    address?: string;
    district?: string;
    coupon?: string; // no errors/validations on it
    discountedTotal?: number; // no errors/validations on it
    city?: string;
    zipCode?: string;
    currentSection: number;
    products?: CartProduct[];
    message?: string;
    paymentMethod?: string;
    response?: any;
    redirectURL?: string;
};
