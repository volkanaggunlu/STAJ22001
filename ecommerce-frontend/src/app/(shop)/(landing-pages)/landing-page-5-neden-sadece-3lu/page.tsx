'use client'

import ProductCardLateFetch from '@/components/molecules/ProductCardLateFetch'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import TestimonialSlider from '../_shared/TestimonialSlider'
import FeaturedProductCardLateFetch from '@/components/molecules/FeaturedProductCardLateFetch'
import Faq from '@/components/organisms/Faq'
import {
    HeroSection,
    FiveReasonsHeader,
    ReasonSection,
    KitContentsSection,
    WhySelfikos
} from '../_shared/LandingPageComponents'

const OrmekIcinBesSebep: React.FC = () => {
    return (
        <>
            <HeroSection />
            <FiveReasonsHeader />
            
            <ReasonSection
                no={1}
                title="FENA MİNNOŞLAR"
                description={
                    <>
                        <div>
                            <p className='text-center text-lg'>
                                Zaten aşırı tatlış olan amigurumilerden (el yapımı peluş) daha sevimli ne var?
                            </p>
                            <p className='text-center text-lg'>
                                <em>SENİN</em> yaptığın bir peluş!
                            </p>
                        </div>
                        <p className='text-center mt-2 text-lg'>
                            <strong>15'ten fazla orijinal karakterle</strong> kendi kişisel koleksiyonunu oluşturabilirsin.
                        </p>
                    </>
                }
                imageSrc="/landing-page/5-reasons-why/5-reasons-why-2.webp"
            />

            <ReasonSection
                no={2}
                title="GÖZÜKTÜĞÜ KADAR EĞLENCELİ"
                description={
                    <>
                        <p className='text-center text-lg'>
                            Tamamen yeni ve tecrübeli örgücüler SELF evrenine katılıyor çünkü <strong>eğlenceli</strong> gözüküyor.
                        </p>
                        <p className='text-center text-lg'>
                            <strong>200+ 5 yıldız yorum</strong> da buna katılıyor!
                        </p>
                    </>
                }
                imageSrc="/landing-page/5-reasons-why/5-reasons-why-3.webp"
            />

            <KitContentsSection />

            <ReasonSection
                no={4}
                title="YENİ BİRŞEY ÖĞRENMEK İSTERDİN"
                description={
                    <>
                        <p className='text-center text-lg'>
                            Telefonunda, televizyonunda veya bilgisayarında *birazcık* <strong>çok mu vakit kaybediyorsun?</strong> Neyse ki Selfikolar bilgisayarından daha tatlılar. 😉
                        </p>
                        <p className='text-center text-lg'>
                            <strong>Adım adım rehberlerimiz</strong> (hata yaptığınızda ihtiyacınız olabilecek çözümlerle beraber) HERKESİN örgü öğrenmesini kolay kılıyor. Örgünün ne kadar <strong>sakinleştirici ve rahatlatıcı</strong> olduğuna şaşırman muhtemel!
                        </p>
                    </>
                }
                imageSrc="/landing-page/5-reasons-why/5-reasons-why-5.webp"
            />

            <section className='flex flex-col justify-center items-center px-8 gap-2'>
                <h4 className='bg-primary text-white text-center text-3xl font-semibold px-1 inline-block'>
                    Neden #5
                </h4>
                <h2 className='text-4xl text-[#00524C] text-center font-hwtArtz mt-2'>
                    EL YAPIMI HEDİYELER VERMEK İSTİYORSUN
                </h2>
                <p className='text-center text-lg'>
                    Son sanatsal denemen ana okulunda yaptığın el baskısı olmasına rağmen <strong>sevdiklerine düşünceli el yapımı hediyeler</strong> vermek istiyorsan Selfikolar tam sana göre!
                </p>
                <p className='text-center text-lg'>
                    Selfikonu <strong>tek oturuşta bitirmen</strong> veya yavaş bir ritimde örmen farketmeksizin sonuca hayran kalacaksın - ve sevdiklerin de şaşakalacak!
                </p>
                <Link href='/magaza/orgu-ogrenme-setleri' passHref>
                    <Button className='bg-[#00524C] hover:bg-[#003d39] active:bg-[#003d39] text-white font-bold mt-4 px-8 py-7 mb-8'>
                        Hemen Selfiko'nu Al
                    </Button >
                </Link>
            </section>

            <WhySelfikos />

            <div className='w-full bg-white py-8 overflow-x-hidden'>
                <div className="container mx-auto px-4">
                    <h2 className='text-5xl text-[#00524C] text-center font-hwtArtz font-bold mb-8'>
                        SADECE 3'LÜ SETLERİMİZ
                    </h2>
                    <div className='flex flex-col md:flex-row gap-8 items-center justify-center'>
                        <div className='w-full max-w-sm'>
                            <FeaturedProductCardLateFetch slug="3lu-kacik-cetes" />
                        </div>
                        <div className='w-full max-w-sm'>
                            <FeaturedProductCardLateFetch slug="3lu-cuhalis-seti" />
                        </div>
                        <div className='w-full max-w-sm'>
                            <FeaturedProductCardLateFetch slug="3lu-temizlik-seti" />
                        </div>
                    </div>
                </div>
            </div>

            <TestimonialSlider />
            <Faq />
        </>
    )
}

export default OrmekIcinBesSebep