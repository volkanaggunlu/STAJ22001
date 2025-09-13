import { ChevronRight, Heart, Share2 } from 'lucide-react'

import Image from 'next/image'
import PrimaryLinkButton from '@/components/atoms/PrimaryLinkButton'
import ProductCard from '@/components/molecules/ProductCard'
import Link from 'next/link'
import { Product } from '@/lib/types/Product'
import { cn } from '@/lib/utils'

export default async function Ogren({
    containerStyle,
    ormeyeBaslaButtonStyle,
    name,
    description,
    image,
    video,
    videoTitle,
    materialsList,
    techniquesList,
    productsToSuggest,
    suggestionText,
    suggestionButtonStyle,
    suggestionContainerStyle,
    training = false,
}: {
    containerStyle: string,
    ormeyeBaslaButtonStyle: string,
    name: string,
    description: string,
    image: string,
    video: string,
    videoTitle: string,
    materialsList: string[],
    techniquesList: string[],
    productsToSuggest: Product[],
    suggestionText: string,
    suggestionButtonStyle: string,
    suggestionContainerStyle: string,
    training: boolean,
}) {

    return (
        <div className={cn("min-h-screen bg-gradient-to-tr", containerStyle)}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">{name}</h2>
                        <p className="text-md text-gray-600 mb-6">{description}</p>
                        <div className="flex space-x-4 mb-8">
                            <PrimaryLinkButton href='#egitim' newTab={false} className={cn("w-auto text-white", ormeyeBaslaButtonStyle)}>
                                <p className='text-label-text'>Örmeye Başla</p>
                                <ChevronRight className="ml-2 h-4 w-4" />
                            </PrimaryLinkButton>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="relative z-10">
                            <p className='p-2 text-paragraph-text rounded-t-lg bg-transparent'>
                                {"Ördüğün " + name + " burada sergilensin istiyorsan "}
                                <Link
                                    href='https://www.instagram.com/selfyarns'
                                    className='underline cursor-pointer font-bold'
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    bize fotoğraf gönder!
                                </Link>
                            </p>
                        </div>
                        <div className='flex justify-center items-center rounded-b-lg shadow-lg object-cover w-full h-[400px]'>
                            {!image && "Fotoğraflarınızı Bekliyoruz..."}
                            {image && <Image
                                src={image}
                                alt="Gıtgıtcan Crocheted version"
                                className="rounded-b-lg shadow-lg object-cover w-full h-[400px]"
                                width={600}
                                height={400}
                            />}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent rounded-lg pointer-events-none"></div>
                    </div>
                </div>

                <div className="mt-12 md:mt-16 px-4 md:px-0" id='egitim'>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                        { training && <div className="flex flex-col">
                            <h3 className="text-xl md:text-2xl font-semibold text-gray-900">Antrenman İpi Videosu</h3>
                            <p className="text-gray-600 mb-4">Zorlanırsanız buradan başlayın.</p>
                            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                                <iframe
                                    src="https://www.youtube.com/embed/bcd07cs_MxU"
                                    title="Örgü Antrenmanı"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                    className="absolute top-0 left-0 w-full h-full"
                                ></iframe>
                            </div>
                        </div> }
                        <div className="flex flex-col">
                            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 md:mb-10">{name + " Video Eğitimi"}</h3>
                            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                                <iframe
                                    id='egitim_videosu'
                                    src={video}
                                    title={videoTitle}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                    className="absolute top-0 left-0 w-full h-full"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">Setin İçerdikleri</h3>
                        <ul className="space-y-2 text-gray-600">
                            {materialsList.map((material) => (
                                <li key={material}>•{" " + material}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">Beceri Seviyesi</h3>
                        <p className="text-gray-600 mb-4">Yeni başlayanlara uygun</p>
                        <h4 className="font-semibold text-gray-900 mb-2">Öğreneceğin Teknikler:</h4>
                        <ul className="space-y-2 text-gray-600">
                            {techniquesList.map((technique) => (
                                <li key={technique}>•{" " + technique}</li>
                            ))}
                        </ul>
                    </div>
                    {/* <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">İlerlemen:</h3>
            <Progress value={progress} className="mb-4" />
            <p className="text-gray-600 mb-4">You're 66% through the tutorial!</p>
            <Button className="w-full bg-pink-500 hover:bg-pink-600 text-white">
              Continue Crocheting
            </Button>
          </div> */}
                </div>

                {/* <div className="mt-16">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Crocheter's Gallery</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative group">
                <img
                  src={`/placeholder.svg?height=300&width=300&text=User+Project+${i}`}
                  alt={`User Project ${i}`}
                  className="rounded-lg shadow-md object-cover w-full h-[200px]"
                />
                <div className="absolute inset-0 bg-pink-500/0 group-hover:bg-pink-500/20 transition-all duration-300 rounded-lg"></div>
              </div>
            ))}
          </div>
        </div> */}

                <div className={cn("mt-16 flex flex-col justify-center items-center bg-gradient-to-r rounded-lg shadow-lg p-8 text-center", suggestionContainerStyle)}>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Sonraki Projende Hangi SELF'i Öreceksin?</h3>
                    <p className="text-md text-gray-600 mb-6">{suggestionText}</p>
                    <PrimaryLinkButton href='/magaza' newTab={false} className={cn("lg:w-auto text-white text-lg px-8 py-3", suggestionButtonStyle)}>
                        Diğerlerine Göz At
                    </PrimaryLinkButton>
                    {
                        productsToSuggest.length > 0 &&
                        <div className="flex flex-col md:flex-row md:justify-center items-center mt-6 gap-8">
                            {productsToSuggest.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}