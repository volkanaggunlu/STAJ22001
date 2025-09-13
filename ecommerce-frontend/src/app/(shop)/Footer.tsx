import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import Facebook from "@/assets/icons/Facebook"
import Instagram from "@/assets/icons/Instagram"
import Youtube from "@/assets/icons/Youtube"
import TikTok from "@/assets/icons/TikTok"
import EmailForm from "@/components/atoms/EmailForm"
import { PHONE_NUMBER } from "@/lib/client-constants"

export default function Footer() {
  return (
    <footer id='footer' className="pb-12 py-4 mt-5 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">İletişim</h3>
              <p className="text-sm text-gray-500">Teknik destek ve bilgi için</p>
            </div>
            <ul className="space-y-2">
              <li>
                <h4 className="text-text-color font-semibold">E-mail:</h4>
                <Link href="mailto:info@acikatolye.com.tr" className="hover:underline text-gray-500 text-sm font-medium">info@acikatolye.com.tr</Link>
              </li>
              <li>
                <h4 className="text-text-color font-semibold">Teknik Destek Hattı:</h4>
                <Link href={`https://wa.me/05306070166`} className="hover:underline text-gray-500 text-sm font-medium">+90 530 607 01 66</Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Kategoriler</h3>
            <ul className="space-y-2">
              <li><Link href="/magaza/elektronik-komponentler" className="hover:underline text-gray-500 text-sm font-medium">Elektronik Komponentler</Link></li>
              <li><Link href="/magaza/mini-robotlar" className="hover:underline text-gray-500 text-sm font-medium">Mini Robotlar</Link></li>
              <li><Link href="/magaza/hazir-kartlar" className="hover:underline text-gray-500 text-sm font-medium">Hazır Kartlar</Link></li>
              <li><Link href="/magaza/3d-baski-hobi" className="hover:underline text-gray-500 text-sm font-medium">3D Baskı & Hobi</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Hakkımızda</h3>
            <ul className="space-y-2">
              <li><Link href="/gizlilik-politikasi" className="hover:underline text-gray-500 text-sm font-medium">Gizlilik Politikası</Link></li>
              <li><Link href="/iptal-iade-sartlari" className="hover:underline text-gray-500 text-sm font-medium">Teslimat ve İade Şartları</Link></li>
              <li><Link href="/mesafeli-satis-sozlesmesi" className="hover:underline text-gray-500 text-sm font-medium">Mesafeli Satış Sözleşmesi</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Yeniliklerden Haberdar Olun!</h3>
            <p className="text-sm">Yeni ürünler ve özel tekliflerden ilk siz haberdar olun</p>
            <EmailForm />
            
            <div className="flex flex-col gap-2 md:gap-4 align-center pt-4">
              <h4 className="text-base font-semibold">Sosyal Medya</h4>
              <div className="flex flex-row items-center gap-4">
                <Link href="https://www.instagram.com/acik_atolye_hub/" className="hover:opacity-70 transition-opacity">
                  <Instagram size={24} />
                  <span className="sr-only">Instagram</span>
                </Link>
                <Link href="https://www.youtube.com/@ackatolye8292" className="hover:opacity-70 transition-opacity">
                  <Youtube size={24} />
                  <span className="sr-only">Youtube</span>
                </Link>
                <Link href="https://www.facebook.com/atolye.acik" className="hover:opacity-70 transition-opacity">
                  <Facebook size={24} />
                  <span className="sr-only">Facebook</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 mt-8 flex flex-col lg:flex-row items-end justify-between gap-8">
          <div className="text-center lg:text-left">
            <p className="text-sm">&copy; 2025 Açık Atölye. Tüm Hakları Saklıdır.</p>
            <p className="text-xs text-gray-400 mt-1">Elektronik komponent ve hobi ürünleri uzmanı</p>
          </div>

          <div className="flex flex-row gap-4">
            <Image
              src="/ma_symbol_opt_45_1x.png"
              alt="Payment Processor Logoes"
              width={45}
              height={25}
            />
            <Image
              src="/troy-logo-sloganli-01.png"
              alt="Payment Processor Logoes"
              width={60}
              height={25}
            />
            <Image
              src="/Visa_Brandmark_Blue_RGB_2021.png"
              alt="Payment Processor Logoes"
              width={72}
              height={23}
            />
          </div>

          {/* Doesn't get tokenized well on vsCode with my editor.maxTokenizationLineLength limit. It works though */}
          <div id="ETBIS">
            <div id="5325508232732477">
              <a href="https://etbis.eticaret.gov.tr/sitedogrulama/5325508232732477" target="_blank">
                <Image
                  className='w-32 h-32'
                  width={128}
                  height={128}
                  alt="ETBIS Logo"
                  src="data:image/jpeg;base64, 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"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}