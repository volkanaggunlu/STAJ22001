// Strip Icons
import LiveSupport from "@/assets/icons/main-page-strip/LiveSupport";
import FastCargo from "@/assets/icons/main-page-strip/FastCargo";
import SecurePayment from "@/assets/icons/main-page-strip/SecurePayment";
import EasyRefund from "@/assets/icons/main-page-strip/EasyRefund";

import Strip from "@/components/atoms/Strip";

const ValueDemonstrationStrip: React.FC = () => {
    return (
        <Strip>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full px-6 py-8 xs:px-12 sm:px-6 md:px-24 md:py-8 lg:px-16 lg:py-12 xl:px-32 xl:py-16">
                <div className="flex flex-col justify-center items-center">
                    <LiveSupport className="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16" />
                    <p className="font-medium text-xs sm:text-paragraph-text mt-4">Örgü Setlerinde</p>
                    <p className="text-xs sm:text-sm font-medium text-black-color">Sınırsız Destek</p>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <FastCargo className="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16" />
                    <p className="font-medium text-xs sm:text-paragraph-text mt-4">Tüm Siparişlerde</p>
                    <p className="text-xs sm:text-sm font-medium text-black-color">24 Saatte Kargo</p>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <SecurePayment className="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16" />
                    <p className="font-medium text-xs sm:text-paragraph-text mt-4">SSL Sertifikasi ile</p>
                    <p className="text-xs sm:text-sm font-medium text-black-color">Güvenli Alışveriş</p>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <EasyRefund className="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16" />
                    <p className="font-medium text-xs sm:text-paragraph-text mt-4">15 Gün Boyunca</p>
                    <p className="text-xs sm:text-sm font-medium text-black-color">Koşulsuz İade</p>
                </div>
            </div>
        </Strip>
    );
};

export default ValueDemonstrationStrip;