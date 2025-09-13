import PrimaryLinkButton from "@/components/atoms/PrimaryLinkButton";
import ProductCard from "@/components/molecules/ProductCard";
import { Button } from "@/components/ui/button";
import { getProductBySlug } from "@/ecommerce/products";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default async function TursuhanVeTursunaz() {

    const uzayliCorc = await getProductBySlug('uzayli-corc')
    const uzayliCorcina = await getProductBySlug('uzayli-corcina')

    // make the outermost div background gradient *
    // replace the names *
    // iframe id to 'egitim_videosu' h3 id to 'egitim' *
    // Buttons to PrimaryLinkButtons and color them right and set newTab to false *
    // write text beneath name (write description / hero text) *
    // write the text to suggest next project *
    // add productCards for the next projects *
    // add the set contents *
    // add the skill level and techniques *
    // In the suggestion box, set the background gradient properly and color the button well *
    // change the image src and alt *
    // change the iframe title *
    // add the send us a photo text

    return (
        <>
            <div className="min-h-screen bg-gradient-to-tr from-yellow-50 to-green-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Turşuhan ve Turşunaz Örgü Öğrenme Seti</h2>
                            <p className="text-xl text-gray-600 mb-6">Turşuhan ve Turşunaz'ınki ilk görüşte aşk. Neredeyse 20 yıldır beraberler.

                            </p>
                            <div className="flex space-x-4 mb-8">
                                <PrimaryLinkButton href='#egitim' newTab={false} className="w-auto bg-green-500 hover:bg-green-600 text-white">
                                    <p className='text-label-text'>Örmeye Başla</p>
                                    <ChevronRight className="ml-2 h-4 w-4" />
                                </PrimaryLinkButton>
                                {/* <Button variant="outline" className="border-pink-200 text-pink-500 hover:bg-pink-50">
                <Heart className="mr-2 h-4 w-4" />
                Save
              </Button>
              <Button variant="outline" className="border-pink-200 text-pink-500 hover:bg-pink-50">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button> */}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="relative z-10">
                                <p className='p-2 text-paragraph-text rounded-t-lg bg-transparent'>
                                    {"Turşuhan ve Turşunaz'ın burada sergilenmesi ihtimali için "}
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
                            <Image
                                src='/videos/tursuhan-ve-tursunaz.jpg'
                                alt="Turşuhan ve Turşunaz Crocheted version"
                                className="rounded-b-lg shadow-lg object-cover w-full h-[400px]"
                                width={600}
                                height={400}
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 to-transparent rounded-lg pointer-events-none"></div>
                        </div>
                    </div>

                    <div className="mt-8 md:mt-16 px-4 md:px-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                            <div className="flex flex-col">
                                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 md:mb-6">Antrenman İpi Videosu</h3>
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
                            </div>
                            <div className="flex flex-col">
                                <h3 id='egitim' className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 md:mb-6">Turşuhan ve Turşunaz Video Eğitimi</h3>
                                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                                    <iframe
                                        id='egitim_videosu'
                                        src="https://www.youtube.com/embed/E3QxaBj-4ww?si=y06_aH6eOup_E1Rp"
                                        title="Turşuhan ve Turşunaz Nasıl Örülür?"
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

                    <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="bg-white rounded-lg shadow-lg p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Setin İçerdikleri</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Premium kadife antrenman ipi</li>
                                <li>• 3 renk premium kadife ip</li>
                                <li>• Tığ 4mm</li>
                                <li>• Elyaf</li>
                                <li>• İki çift vida gözler</li>
                                <li>• İlmek işaretleyici</li>
                                <li>• Dikiş iğnesi</li>
                                <li>• Detaylı tarif kağıdı</li>
                                <li>• Videolu anlatıma erişim</li>
                            </ul>
                        </div>
                        <div className="bg-white rounded-lg shadow-lg p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Beceri Seviyesi</h3>
                            <p className="text-gray-600 mb-4">Yeni başlayanlara uygun</p>
                            <h4 className="font-semibold text-gray-900 mb-2">Öğreneceğin Teknikler:</h4>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Sık iğne</li>
                                <li>• Artırma</li>
                                <li>• Azaltma</li>
                                <li>• Tırabzan</li>
                                <li>• İkili tırabzan</li>
                                <li>• İkili tırabzan artırma</li>
                                <li>• Sihirli halka</li>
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

                    <div className="mt-16 bg-gradient-to-r from-green-100 to-yellow-100 rounded-lg shadow-lg p-8 text-center">
                        <h3 className="text-3xl font-bold text-gray-900 mb-4">Sonraki Projende Hangi SELF'i Öreceksin?</h3>
                        <p className="text-xl text-gray-600 mb-6">SELF dünyasının çiftlerinden bir diğeri uzaydan gelme! Bu ikili eski Dünyalarını geride bırakıp bir maceraya çıktılar.</p>
                        <PrimaryLinkButton href='/magaza' newTab={false} className="lg:w-auto bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-3">
                            Diğerlerine Göz At
                        </PrimaryLinkButton>
                        <div className="flex flex-col md:flex-row md:justify-center items-center mt-6 gap-8">
                            <ProductCard product={uzayliCorc} />
                            <ProductCard product={uzayliCorcina} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}