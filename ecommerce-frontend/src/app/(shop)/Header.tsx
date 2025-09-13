import Image from "next/image";
import Link from "next/link";
import LoginAndAccount from "@/components/atoms/LoginAndAccount";

import { SidebarTrigger } from "@/components/ui/sidebar";
import CartTrigger from "./CartTrigger";
import { getCart } from "@/ecommerce/cart";
import DynamicDiscountCountDownHeader from "@/components/dynamic/DynamicDiscountCountDownHeader";
import HeaderSpacer from "./HeaderSpacer";
import { PHONE_NUMBER } from "@/lib/client-constants";
import { cookies } from "next/headers";

export default async function Header() {
    const cartItems = await getCart();
    const itemAmount = cartItems.products.reduce((sum, product) => sum + product.quantity, 0);

    const cookieStore = await cookies()
    const isAdsetUser = cookieStore.get("is_ab_test_user")?.value === "true"

    return (
        <>
            <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">

                <header className="z-50 bg-background flex items-center justify-between border-b-2 border-gray-300 border-opacity-50 h-16 sm:h-18 md:h-20 lg:h-24 px-3 sm:px-4 md:px-6 lg:px-8">

                    {/* Mobile Menu Trigger */}
                    <div className="flex md:hidden justify-start">
                        <SidebarTrigger />
                    </div>

                    {/* Logo - Enhanced Size & Readability */}
                    <Link href="/" className="flex-shrink-0">
                        <Image
                            src="/aa-logo-1.png"
                            alt="TechStore - Elektronik & Hobi Mağazası"
                            priority
                            width={120}
                            height={30}
                            className="h-7 w-auto sm:h-8 sm:w-auto md:h-10 md:w-auto lg:h-12 lg:w-auto xl:h-14 xl:w-auto"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center justify-center gap-4 lg:gap-6 xl:gap-8">
                        <Link href="/" className="font-medium px-2 py-1 lg:px-3 lg:py-2 text-base lg:text-lg hover:text-blue-600 transition-colors whitespace-nowrap">
                            Ana Sayfa
                        </Link>
                        <Link href="/magaza/elektronik-komponentler" className="font-medium px-2 py-1 lg:px-3 lg:py-2 text-base lg:text-lg hover:text-blue-600 transition-colors whitespace-nowrap">
                            Elektronik
                        </Link>
                        <Link href="/magaza/mini-robotlar" className="font-medium px-2 py-1 lg:px-3 lg:py-2 text-base lg:text-lg hover:text-blue-600 transition-colors whitespace-nowrap">
                            Robotlar
                        </Link>
                        <Link href="/magaza/hazir-kartlar" className="font-medium px-2 py-1 lg:px-3 lg:py-2 text-base lg:text-lg hover:text-blue-600 transition-colors whitespace-nowrap">
                            Dev Kartları
                        </Link>
                        <Link href="/magaza/3d-baski-hobi" className="font-medium px-2 py-1 lg:px-3 lg:py-2 text-base lg:text-lg hover:text-blue-600 transition-colors whitespace-nowrap">
                            3D & Hobi
                        </Link>
                        <Link href={`https://wa.me/${PHONE_NUMBER}`} className="font-medium px-2 py-1 lg:px-3 lg:py-2 text-base lg:text-lg hover:text-blue-600 transition-colors whitespace-nowrap">
                            İletişim
                        </Link>
                    </nav>

                    {/* Right Side Actions */}
                    <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-6">
                        {/* Search could go here if needed */}
                        {/* <Link href="/search" className="hidden sm:block">
                            <SearchIcon />
                        </Link> */}
                        <div className="hidden xs:block">
                            <LoginAndAccount />
                        </div>
                        <CartTrigger itemCount={itemAmount} />
                    </div>

                </header>
            </div>
            <HeaderSpacer />
        </>
    );
}