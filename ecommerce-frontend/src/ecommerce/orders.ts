"use server";
import { Status } from "@/lib/types/Status";
import { fetchData, sendData } from "@/lib/service";
import { Order } from "@/lib/types/Order";

export async function updateOrderStatus(_id: string, status: Status) {
    const res = await sendData('order/update-status', { _id, status });

    return res;
};

export async function createOrder(merchant_oid?: string, email?: string, name?: string, surname?: string, phone?: string, customer_note?: string, giftee?: string, country?: string, address?: string, district?: string, city?: string, zipCode?: string, ip?: string, payment_amount?: number, coupon?: string, paymentMethod?: string, freeShipping?: boolean, test_mode?: number) {
    return (await sendData('order', {
        ip: ip,
        merchant_oid,
        email,
        name,
        surname,
        phone,
        customer_note,
        giftee,
        country,
        address,
        district,
        city,
        zipCode,
        payment_amount,
        test_mode,
        paymentMethod,
        coupon,
        freeShipping
    })).order
}

export async function applyCoupon(coupon: string) {
    const res = await sendData('coupon/apply', { coupon });
    return res
}

export async function getOrder(merchant_oid: string): Promise<Order> {
    return await fetchData('order/get/' + merchant_oid);
}