import Image from 'next/image';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import Link from 'next/link';
import { PHONE_NUMBER } from '@/lib/client-constants';

export const metadata = {
    title: 'Self Yarns | Tığ ve İplik Nasıl Tutulur',
    description: 'Tığ ve ipliği nasıl tutacağınızı öğrenin. Tığ işi örgü için doğru tutuş teknikleri ve iplik gerginliği hakkında bilgi edinin.',
};

export default function Page() {
    return (
        <>
            <div className="container mx-auto px-4 py-8 max-w-5xl">
                <h1 className="text-3xl font-bold mb-6 text-center">Tığ ve İplik Nasıl Tutulur</h1>

                <p className="mb-4">
                    Tığ işi örgüye yeni başlayan biri olarak, tığ ve ipliği nasıl tutacağınızı öğrenmelisin. Tığ işi için sadece iki şeye ihtiyacınız var: bir tığ ve biraz iplik. Sağ elini kullananlar tığı sağ elde, ipliği ise sol elde tutabilir. Solaklar içinse tam tersi geçerli.
                </p>

                {/* Youtube Video Embed */}
                <iframe
                    className="w-full h-48 md:h-96 mb-6"
                    src="https://www.youtube.com/embed/your-video-id"
                    title="Tığ ve İplik Nasıl Tutulur"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />

                <h2 className="text-xl font-semibold mt-16 mb-4 text-center">Tığ Nasıl Tutulur (ADIM ADIM FOTOĞRAFLARLA)</h2>

                <p className="mb-4">
                    Tığ tutmanın iki yaygın yöntemi var. Hangisi senin için daha rahatsa onu kullan:
                </p>

                {/* horizontal on desktop, vertical on mobile */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
                    <div className="mb-6">

                        <Image
                            src="/rehberler/ip-ve-tig-nasil-tutulur/tutus1.jpg"
                            alt="Üstten Kavrama"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">1. Üstten Kavrama (Bıçak Tutuşu)</h3>
                        <p className="mb-2">
                            Tığı bir bıçak tutar gibi kavra.
                        </p>
                    </div>

                    <div className="mb-6">
                        <Image
                            src="/rehberler/ip-ve-tig-nasil-tutulur/tutus2.jpg"
                            alt="Kalem Tutuşu"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">2. Kalem Tutuşu</h3>
                        <p className="mb-2">
                            Tığı bir kalem tutar gibi, orta parmağınızın üzerine yerleştirerek baş ve işaret parmağınız arasında tut.
                        </p>
                    </div>
                </div>
                <h2 className="text-2xl font-semibold mt-8 mb-4 text-center">İplik Nasıl Tutulur (ADIM ADIM FOTOĞRAFLARLA)</h2>

                <p className="mb-4">
                    İpliği tutmanın birçok yolu var. Benim kullandığım yöntem annemin bana öğrettiği yöntem. Tıpkı tığ tutuşunda olduğu gibi, kendin için en rahat olanı seç. En önemli şey, ana ipliğinde sürekli bir gerginlik sağlamak ki ilmeklerin düzgün olsun.
                </p>

                {/* horizontal */}
                <div className='grid grid-cols-2 gap-4 mb-6'>
                    <p className="mb-4">
                        <strong>ANA İPLİK:</strong> Yumakla bağlantılı olan iplik. Tığ işi yaparken üstünde çalışacağın iplik bu.
                        <br />
                        <strong>PARÇA:</strong> Başlangıç düğümü ya da şimdiye kadar ördüğün ilmekler.
                        <br />
                        <strong>KUYRUK:</strong> İpliğin ucu.
                    </p>
                    {/* <Image
                    src="/rehberler/ip-ve-tig-nasil-tutulur/ana-iplik-kuyruk.jpg"
                    alt="Ana İplik ve Kuyruk"
                    width={400}
                    height={600}
                    className="rounded mb-4"
                /> */}
                </div>

                {/* two by two grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
                    <div className="mb-6">
                        <Image
                            src="/rehberler/ip-ve-tig-nasil-tutulur/adim1.jpeg"
                            alt="Adım 1"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">Adım 1</h3>
                        <p className="mb-2">
                            Sol avucunu kendine bakacak şekilde çevir. Parçanı elinin önünde tut.
                        </p>
                    </div>

                    <div className="mb-6">
                        <Image
                            src="/rehberler/ip-ve-tig-nasil-tutulur/adim2.jpeg"
                            alt="Adım 2"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">Adım 2</h3>
                        <p className="mb-2">
                            Ana ipliği serçe parmağının etrafına bir kez sar, böylece iplik elininin arkasında kalmalı.
                        </p>
                    </div>

                    <div className="mb-6">
                        <Image
                            src="/rehberler/ip-ve-tig-nasil-tutulur/adim3.jpeg"
                            alt="Adım 3"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">Adım 3</h3>
                        <p className="mb-2">
                            İpliği elininin arkasından yukarı doğru getirerek işaret parmağınının üzerine yerleştir.
                        </p>
                    </div>

                    <div className="mb-6">
                        <Image
                            src="/rehberler/ip-ve-tig-nasil-tutulur/adim4.jpeg"
                            alt="Adım 4"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">Adım 4</h3>
                        <p className="mb-2">
                            Parçayı baş ve orta parmağınla tut. İplik kuyruğunu parçanın arkasına at. Ana ipliğin gerginliğini artırmak veya azaltmak için işaret parmağını kendine doğru veya uzağa doğru hareket ettirebilirsin.
                        </p>
                    </div>
                </div>
                <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-6" role="alert">
                    <p className="font-bold">İpucu</p>
                    <p>
                        Bu adımları uyguladıktan sonra ana ipliğin çok gevşekse, Adım 2'yi parçana mümkün olduğunca yakın yapmayı dene.
                    </p>
                </div>

                <p className="mb-4">
                    Tüm adımları birleştirdiğinde tığ, ana ipliğinin önünde olmalı. Son tığ işi pozisyonun aşağıdaki gibi görünmeli:
                </p>

                <Image
                    src="/rehberler/ip-ve-tig-nasil-tutulur/tip.jpeg"
                    alt="Son Tığ İşi Pozisyonu"
                    width={1200}
                    height={800}
                    className="rounded"
                />
            </div>
            <div className="flex flex-col justify-center items-center py-12 px-8 bg-[#FFFAEA] w-full" >
                <h2 className='font-hwtArtz text-5xl text-[#00524C] text-center pb-12 '>
                    SIK SORULAN SORULAR
                </h2>
                <Accordion type="single" collapsible className="w-full max-w-2xl">
                    <AccordionItem value="faq-1">
                        <AccordionTrigger className='text-left font-semibold text-lg'>NEREDEN TIĞ VE İP ALABİLİRİM?</AccordionTrigger>
                        <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                            Tığ ve ip satılan birçok yer var. En yakınındaki tuhafiyede ikisini de bulabilirsin. Tedi'nin mağazalarından da ip alabilirsin. Ayrıca trendyol gibi pazaryerlerinde çeşitli ip ve tığ seçenekleri mevcut.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="faq-2">
                        <AccordionTrigger className='text-left font-semibold text-lg'>EN ÇOK TERCİH EDİLEN İP TÜRÜ NEDİR?</AccordionTrigger>
                        <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                            Benim favorim kadife ip, bu tercihimin ana sebebi ise kadife ipin yumuşaklığı ve dokusu. Bence hissi ve görüntüsü en iyi olan sonuçlar hep kadife iple çıkıyor. Ayrıca kadife iple örülen projelerde yapılan hatalar da daha az belli oluyor. Ama açıkçası ip tercihi çok kişisel ve proje bazlı bir tercih, konuya bütçe gereksinimi, ipin ulaşılabilirliği girdi mi herkes farklı bir ip türü öneriyor.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
                <p className="mt-16">
                    Hâlâ sorularınız mı var? <Link href={"/rehberler/faq"} className='underline'>SSS</Link> bölümümüze bakın veya <Link href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" className="underline">bize yazın</Link >.
                </p>
            </div>
        </>
    );
}
