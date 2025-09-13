import Header from "./Header";
import Footer from "./Footer"

import BaseSuspense from "@/components/atoms/BaseSuspense";
import WhatsAppButtonOverlay from "@/components/atoms/WhatsappButtonOverlay";
import { DiscountProvider } from "./DiscountProvider";
import { CartProvider } from "./CartProvider";
import { PHONE_NUMBER } from "@/lib/client-constants";


export default function ShopLayout({
    children,
    minicart,
}: Readonly<{
    children: React.ReactNode;
    minicart: React.ReactNode;
}>) {

    return (
        <>
            <DiscountProvider>
                <CartProvider>
                    <Header />
                    <BaseSuspense>
                        {children}
                        {minicart}
                        <WhatsAppButtonOverlay phoneNumber={PHONE_NUMBER} />
                    </BaseSuspense>
                    <Footer />
                </CartProvider>
            </DiscountProvider>
        </>
    );
}
