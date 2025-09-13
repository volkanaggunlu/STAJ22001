import Image from 'next/image';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import Link from 'next/link';
import { PHONE_NUMBER } from '@/lib/client-constants';

export const metadata = {
    title: 'Self Yarns | Örgünün Doğru Tarafı ve Yanlış Tarafı',
    description: '',
};

export default function Page() {
    return (
        <>
            <div className="container mx-auto px-4 py-8 max-w-5xl">
                <h1 className="text-3xl font-bold mb-6 text-center">Tığ İşinde Doğru ve Yanlış Yüzü Ayırt Etme</h1>

                <p className="mb-4">
                    Tığ işinde, "doğru" ve "yanlış" yüz diye birşey var. Parçanın ön ve arka yüzü olarak düşünebilirsin. Aşağıda, aynı desenin yanlış ve doğru yüzlerinin dışa dönük olduğu bir örnek var.
                </p>

                <Image
                    src="/images/dogru-yanlis-yuz.jpg"
                    alt="Doğru ve Yanlış Yüz Karşılaştırması"
                    width={1200}
                    height={800}
                    className="rounded mb-6"
                />

                <p className="mb-4">
                    Yanlış yüzde parça boyunca yatay çubuklar var (solda). Doğru yüzde ise bir dizi V harfi varmış gibi görünüyor (sağda).
                </p>

                <p className="mb-4">
                    Hangi yüzün doğru hangisinin yanlış olduğunu daha iyi anlayabilmek için aşağıdaki videoyu izleyebilirsin:
                </p>
                <iframe
                    className="w-full h-48 md:h-96 mb-6"
                    src="https://www.youtube.com/embed/your-video-id"
                    title="Tığ ve İplik Nasıl Tutulur"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />

                <h2 className="text-2xl font-semibold mt-16 mb-4 text-center">Tığ İşinde Doğru ve Yanlış Tarafları Tespit Etme (ADIM ADIM FOTOĞRAFLARLA)</h2>

                <p className="mb-4">
                    Yuvarlak şekilde örerken, parçan bir noktada doğal olarak kıvrılmaya başlayacak. Kıvrılma yönü, genellikle yanlış yüzün sana bakmasını sağlar. Doğru yüzün kendine bakmasını sağlamak için aşağıdaki adımları izlemelisin:
                </p>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
                    <div className="mb-6">

                        <Image
                            src="/images/adim1.jpg"
                            alt="Yanlış Yüz"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">Adım 1</h3>
                        <p className="mb-2">
                            Yanlış yüzün sana baktığından emin ol. Yatay çizgiler görüyorsan yanlış tarafa bakıyorsun demek.
                        </p>
                    </div>

                    <div className="mb-6">

                        <Image
                            src="/images/adim2.jpg"
                            alt="Parçayı İçe Çevirme"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">Adım 2</h3>
                        <p className="mb-2">
                            Parçanın ortasına bastırarak içe doğru çevir.
                        </p>
                    </div>

                    <div className="mb-6">
                        <Image
                            src="/images/adim3.jpg"
                            alt="Doğru Yüz"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">3. Adım</h3>
                        <p className="mb-2">
                            Artık doğru yüz sana bakıyor olacak, ama parçan baş aşağı durumda olabilir. Tığ işi yapmaya devam etmeyi kolaylaştırmak için...
                        </p>
                    </div>

                    <div className="mb-6">
                        <Image
                            src="/images/adim4.jpg"
                            alt="Parçayı Döndürme"
                            width={600}
                            height={400}
                            className="rounded"
                        />
                        <h3 className="font-semibold mt-2">4. Adım</h3>
                        <p className="mb-2">
                            Parçanı döndürerek açık kenarın üstte olduğundan ve tığ için olan ilmeğin dairenin size en yakın tarafında olduğundan emin ol. Parçanın dış yüzünde artık dikey V'ler görebilmelisin.
                        </p>
                    </div>
                </div>

                <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-6" role="alert">
                    <p className="font-bold">İpucu</p>
                    <p>
                        Desenler genellikle bu adım hakkında bir bilgi vermediği için ne zaman yapacağına kendin karar vermen gerek. Ben şahsen doğru yüzün dışa dönük olmasını sağlamak için mümkün olan en erken anda parçayı tersine çevirmeyi alışkanlık haline getirdim, size de öneririm.
                    </p>
                </div>
            </div>

            <div className="flex flex-col justify-center items-center py-12 px-8 bg-[#FFFAEA] w-full" >
                <p className="">
                    Hâlâ sorularınız mı var? <Link href={"/rehberler/faq"} className='underline'>SSS</Link> bölümümüze bakın veya <Link href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" className="underline">bize yazın</Link >.
                </p>
            </div>
        </>
    );
}
