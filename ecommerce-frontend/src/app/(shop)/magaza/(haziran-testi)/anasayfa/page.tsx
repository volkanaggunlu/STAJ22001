import Image from "next/image";

import HeroSectionComputer from "@/../public/banners/vertical_filuze2.webp";

import PrimaryLinkButton from "@/components/atoms/PrimaryLinkButton";
import CategoryProductShowcase from "@/components/organisms/CategoryProductShowcase";
import BaseSuspense from "@/components/atoms/BaseSuspense";

import ValueDemonstrationStrip from "@/app/(shop)/ValueDemonstrationStrip";
import TestemonialsStrip from "@/app/(shop)/TestemonialsStrip";
import ExplanationStrip from "@/app/(shop)/ExplanationStrip";
import EmailForm from "@/components/atoms/EmailForm";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Strip from "@/components/atoms/Strip";
import Link from "next/link";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/client-constants";
import NewYearProductCard from "@/components/molecules/NewYearProductCard";
import { getProductBySlug } from "@/ecommerce/products";
import DynamicDiscountCountDownModal from "@/components/dynamic/DynamicDiscountCountDownModal";
import { Button } from "@/components/ui/button";
import Faq from "@/components/organisms/Faq";

export default async function Home() {

  // get the product with the slug "yilbasi-kadife-ip-seti-(5-tarif-hediyeli!)"
  // const yilbasi_ip_seti = await getProductBySlug('yilbasi-kadife-ip-seti-(5-tarif-hediyeli!)')

  return (
    <BaseSuspense>
      <div className="flex flex-col items-center">
        {/* <DynamicDiscountCountDownModal /> */}

        {/* HERO SECTION START */}
        {/* MOBILE SECTION */}
        <Link href="/urunler/uzayli-corc-05-25" target="_blank" className="md:hidden flex w-full justify-center relative">
          <Image
            src="/banners/main_banner_uzayli_corc.webp"
            alt="Self Yarns Banner Image"
            width={1600}
            height={1600}
            priority
          />
          {/* <div className="absolute inset-0 flex flex-col items-center justify-end text-center">
            <PrimaryLinkButton href="/magaza/orgu-ogrenme-setleri" newTab={false} className="w-32 mb-16">
              HEMEN AL
            </PrimaryLinkButton>
          </div> */}
        </Link>
        <Link href="/urunler/kendi-koleksiyonunu-yarat-05-25" target="_blank" className="md:hidden flex w-full justify-center relative">
          <Image
            src="/banners/secondary_banner_4lu.webp"
            alt="Self Yarns Hero Image"
            width={1220}
            height={600}
            priority
          />
        </Link>

        {/* COMPUTER SECTION */}
        <Link href="/urunler/filuze-05-25" target="_blank" className="hidden md:flex w-full justify-center relative">
          <Image
            src={HeroSectionComputer}
            alt="Self Yarns Hero Image"
            sizes="100vw"
            style={{
              width: '100%',
              height: 'auto',
            }}
            priority
          />
        </Link>
        {/* <div className="hidden md:flex w-full justify-center relative">
          <Image
            src={HeroSectionComputer}
            alt="Self Yarns Hero Image"
            sizes="100vw"
            style={{
              width: '100%',
              height: 'auto',
            }}
            priority
          />
          <div className="absolute inset-0 flex flex-col items-center justify-evenly text-center">
            <div>
              <h1 className="text-header-one text-primary-color mb-8">
                Yeni başlayanlar için örgü öğrenme kitleri
              </h1>
              <h4 className="text-header-four text-text-color">
                Adım adım videolu
              </h4>
            </div>
            <PrimaryLinkButton href="/magaza/haziran-urunleri" newTab={false} className="w-32 mb-16">
              HEMEN AL
            </PrimaryLinkButton>
          </div>
        </div> */}
        {/* HERO SECTION END */}

        <CategoryProductShowcase category="haziran-testi-2025-ocak-19" title="Dönemin Sevilenleri" expanded={true} />

        <PrimaryLinkButton href="/magaza/haziran-urunleri" className="mb-4">TÜM SETLERİ GÖR</PrimaryLinkButton>

        {/* {yilbasi_ip_seti && <h1 className="text-3xl sm:text-4xl font-bold text-center">YENİ YILA ÖZEL</h1>}
        {yilbasi_ip_seti && <NewYearProductCard product={yilbasi_ip_seti} className="mx-8 mt-8" />} */}

        {/* <CategoryProductShowcase category="oyuncak seti" title="Örgü Öğrenme Setleri" subtext="Ücretsiz Kargo!" expanded={true} /> */}


        {/* <CategoryProductShowcase category="ipler" title="İpler" subtext={`${FREE_SHIPPING_THRESHOLD} TL üzeri kargo ücretsiz!`} /> */}

        {/* <CategoryProductShowcase category="hazir-amigurumi" title="Hazır Amigurumi" subtext={`Kendiniz örmek istemiyor musunuz? Hazırını sipariş edin!`} expanded={true}/> */}

        <TestemonialsStrip />

        <ExplanationStrip />

        <Faq />

        {/* <Strip>
          <Card className="m-16 ">
            <CardHeader>
              <h3 className="text-menu-text text-left" >Hemen Haberdar Ol!</h3>
              <p className="text-paragraph-text text-left" >İndirim ve Fırsatları kaçırma!</p>
            </CardHeader>
            <CardContent>
              <EmailForm />
            </CardContent>
          </Card>
        </Strip> */}



      </div>
    </BaseSuspense>
  );
}