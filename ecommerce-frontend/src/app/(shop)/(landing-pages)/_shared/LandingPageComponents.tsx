import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const ReasonNo: React.FC<{ no: number }> = ({ no }) => {
    return (
        <h4 className='bg-primary text-white text-center text-3xl font-semibold px-1 inline-block'>
            Neden #{no}
        </h4>
    )
}

export const ReasonText: React.FC<{ text: string }> = ({ text }) => {
    return (
        <h2 className='text-4xl text-[#00524C] text-center font-hwtArtz mt-2'>
            {text}
        </h2>
    )
}

export const HeroSection: React.FC = () => {
    return (
        <div className="w-full py-10 bg-[#FDC84A] overflow-x-hidden">
            <div className="container mx-auto px-4 flex flex-col items-center justify-center">
                <h3 className="text-2xl font-semibold text-center text-[#00524C]">
                    <em>Sen</em> amigurumi örebilirsin.
                </h3>
                <span className='text-6xl font-bold text-center tracking-wide text-[#00524C] font-hwtArtz'>
                    EVET, SEN!
                </span>
                <p className='text-center text-[#00524C] mt-3 px-4 max-w-2xl text-base md:text-base'>
                    Farklı materyaller ve araç gereçler toplama derdine girmeden, saatlerce tarif aramadan <strong>yeni ve eğlenceli bir hobi edinmek ister misin?</strong>
                </p>

                <div className="flex flex-row sm:flex-row items-center justify-center gap-4 mt-6 px-4">
                    <div className="w-full sm:w-1/2 max-w-xs">
                        <Image
                            src='/landing-page/5-reasons-why/pengisu-amigurumi-seti.webp'
                            className='w-full h-auto'
                            width={400}
                            height={400}
                            alt="Pengisu Amigurumi Kiti"
                        />
                    </div>
                    <div className="w-full sm:w-1/2 max-w-xs">
                        <Image
                            src="/landing-page/5-reasons-why/tursu-amigurumi-seti.webp"
                            className='w-full h-auto'
                            width={400}
                            height={400}
                            alt="Tursuhan ve Tursunaz Amigurumi Kiti"
                        />
                    </div>
                </div>

                <h3 className='text-2xl font-bold text-center text-[#00524C] px-8 mt-6'>
                    Selfikolarla Tanış:
                </h3>
                <h4 className='text-center font-semibold text-[#00524C] px-4 text-lg'>
                    Örgü öğrenmenin en hızlı ve en kolay yolu!
                </h4>
                <Link href='/magaza/orgu-ogrenme-setleri' passHref>
                    <Button className='bg-[#00524C] hover:bg-[#003d39] active:bg-[#003d39] text-white font-bold mt-4 px-8 py-7'>
                        Setimi seçelim
                    </Button>
                </Link>
            </div>
        </div>
    )
}

export const FiveReasonsHeader: React.FC = () => {
    return (
        <div className="w-full py-10 bg-white overflow-x-hidden">
            <div className="container mx-auto px-4 flex flex-col items-center justify-center">
                <h1 className="text-5xl text-[#00524C] text-center font-hwtArtz font-bold">
                    SELFİKO EVRENİNE GİRMEK İÇİN EN BÜYÜK 5 NEDEN
                </h1>
                <h5 className='text-lg font-semibold mt-2 text-center'>3000+ örgü çaylağı bize neden fikoladığını 🧶 söyledi</h5>
            </div>
            <div className='p-8 relative flex justify-center items-center'>
                <Image
                    className='rounded-md bg-primary'
                    src="/landing-page/5-reasons-why/5-reasons-why-all-selfikos-kare.webp"
                    width={492}
                    height={492}
                    alt="SELF Amigurumi Kiti"
                />
            </div>
        </div>
    )
}

export const ReasonSection: React.FC<{
    no: number
    title: string
    description: React.ReactNode
    imageSrc: string
}> = ({ no, title, description, imageSrc }) => {
    return (
        <section>
            <div className='flex flex-col justify-center items-center px-8 gap-2'>
                <ReasonNo no={no} />
                <ReasonText text={title} />
                <div className="text-center">
                    {description}
                </div>
            </div>
            <div className='p-8 relative flex justify-center items-center'>
                <Image
                    className='rounded-md'
                    src={imageSrc}
                    width={492}
                    height={492}
                    alt="SELF Amigurumi Kiti"
                />
            </div>
        </section>
    )
}

export const KitContentsSection: React.FC = () => {
    return (
        <section>
            <div className='flex flex-col justify-center items-center px-8 gap-2'>
                <ReasonNo no={3} />
                <ReasonText text='TÜM İHTİYAÇLARINIZI İÇEREN PRATİK KİTİNİZ' />
                <p className='text-center text-lg'>
                    Bizi IKEA'nın örgü (tığ işi) versiyonu gibi düşünebilirsin. Kitinden başlangıçtan bitişe kadar ihtiyacın olan HERŞEY çıkar:
                </p>
                <div className="grid grid-cols-1 gap-4 mt-4 bg-[#FFEFB6] rounded-xl p-4 text-sm">
                    <div className="flex items-start gap-3">
                        <div className="min-w-[24px] mt-1">✅</div>
                        <p><strong>4mm tığ</strong> — rahat tutulabilen ergonomik saplı tığ</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="min-w-[24px] mt-1">✅</div>
                        <p><strong>Renkli işaretleyiciler</strong> — ilmekleri takip edebilmen için</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="min-w-[24px] mt-1">✅</div>
                        <p><strong>Adım adım rehber</strong> — yakın çekim video dersleriyle</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="min-w-[24px] mt-1">✅</div>
                        <p><strong>Dikiş iğnesi</strong> — parçalarını birleştirmen için</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="min-w-[24px] mt-1">✅</div>
                        <p><strong>Elyaf ve plastik gözler</strong> — Selfiko'nu hayata getirmen için</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="min-w-[24px] mt-1">✅</div>
                        <p><strong>PDF formatında ve broşür tarif</strong> — ustalaştığında kolayca örebilmen için 😉</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="min-w-[24px] mt-1">✅</div>
                        <p><strong>Sınırsız destek</strong> — e-posta, whatsapp ve SMS ile</p>
                    </div>
                </div>
            </div>
            <div className='p-8 relative flex justify-center items-center'>
                <Image
                    className='rounded-md'
                    src="/landing-page/5-reasons-why/5-reasons-why-4.webp"
                    width={492}
                    height={492}
                    alt="SELF Amigurumi Kiti"
                />
            </div>
        </section>
    )
}

export const WhySelfikos: React.FC = () => {
    return (
        <section className='relative flex flex-col justify-center items-center px-8 py-8 gap-2 bg-[#D5F6FF] overflow-hidden'>
            <Image
                width={240}
                height={240}
                src='/landing-page/5-reasons-why/uzayli-corc-sticker.webp'
                alt='Uzaylı Çorç Sticker'
                className='absolute rotate-180 overflow-clip -top-28 -right-16 xs:-top-16 xs:-right-16'
            />
            <div className='flex flex-col justify-center items-center'>
                <h2 className='font-hwtArtz text-5xl text-[#00524C] text-center'>
                    NEDEN
                </h2>
                <h2 className='font-hwtArtz text-5xl text-[#00524C] text-center'>
                    SELFİKOLAR?
                </h2>
            </div>
            <div className='flex flex-col justify-center items-center gap-12 mt-4'>
                <div className='flex flex-col gap-2 justify-center items-center'>
                    <Image
                        width={120}
                        height={120}
                        src='/landing-page/5-reasons-why/tig-ve-ip.webp'
                        alt='tığ ve ip'
                    />
                    <p className='text-center text-lg text-[#00524C] text-semibold'>
                        Hiç Deneyim Gerektirmez
                    </p>
                </div>
                <div className='flex flex-col gap-2 justify-center items-center'>
                    <Image
                        width={120}
                        height={120}
                        src='/landing-page/5-reasons-why/orgu.webp'
                        alt='orgu baslangici'
                    />
                    <p className='text-center text-lg text-[#00524C]'>
                        Tüm Materyalleri İçerir
                    </p>
                </div>
                <div className='flex flex-col gap-2 justify-center items-center'>
                    <Image
                        width={120}
                        height={120}
                        src='/landing-page/5-reasons-why/laptop-video.webp'
                        alt='Laptop video'
                    />
                    <p className='text-center text-lg text-[#00524C] w-60 xs:w-auto'>
                        Adım Adım Video<br />Talimatlar
                    </p>
                </div>
            </div>
        </section>
    )
} 