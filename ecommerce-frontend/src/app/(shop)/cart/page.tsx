// user must provide: email, user_name, user_address, user_phone
// we   must provide: merchant_id, user_ip, merchant_oid, payment_amount, currency, user_basket, no_installment, paytr_token, merchant_ok_url, merchant_fail_url, _test_mode, _debug_on, _timeout_limit, _lang

import { getCart } from "@/ecommerce/cart";
import CheckoutContainer from "./CheckoutContainer";

export default async function CartPage() {
    const cart = await getCart();

    return (
        <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-center mb-8">Ödeme</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <CheckoutContainer cart={cart} />
                </div>
            </div>
        </div>
    );
}