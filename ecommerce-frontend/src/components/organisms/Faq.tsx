import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { PHONE_NUMBER } from "@/lib/client-constants"

export default function Faq() {

    return (
        <div className="flex flex-col justify-center items-center py-12 px-8 bg-[#EDF6FF] w-full" >
            <h2 className='font-hwtArtz text-5xl text-[#00524C] text-center pb-12'>
                SIK SORULAN SORULAR
            </h2>
            <Accordion type="single" collapsible className="w-full max-w-2xl">
                <AccordionItem value="faq-1">
                    <AccordionTrigger className='text-left text-lg'>Arduino nedir, ne işe yarar?</AccordionTrigger>
                    <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                      <p>Arduino, elektronik projeler yapmayı kolaylaştıran küçük bir devre kartıdır. Yeni başlayanlar için programlama ve donanımı öğrenmek açısından harika bir araçtır.</p>  
                    </AccordionContent>
                </AccordionItem>
                {/* <AccordionItem value="faq-2">
                                        <AccordionTrigger className='text-left text-lg'>Solaklar kitlerinizi yapabilir mi?</AccordionTrigger>
                                        <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                                            Evet! Her başlangıç kitimiz hem sağlak hem de solaklar için hazırlanmış adım adım video talimatlar içerir.
                                        </AccordionContent>
                                    </AccordionItem> 
                <AccordionItem value="faq-3">
                    <AccordionTrigger className='text-left text-lg'>Kaç yaşındakiler Selfiko örüyor? </AccordionTrigger>
                    <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                        Selfikocular arasında 12 yaşındaki çocuklardan tüm yetişkinlere kadar herkes var. Sen minnoş peluşları seviyorsan Selfikolar da seni sever.
                    </AccordionContent>
                </AccordionItem> */}
                <AccordionItem value='faq-4'>
                    <AccordionTrigger className='text-left text-lg'> Hangi yaştan itibaren bu hobilere başlanabilir?</AccordionTrigger>
                    <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                        <p>Genellikle 10 yaş ve üzeri herkes bu hobilere başlayabilir. Çocuklar için özel olarak hazırlanmış setler de mevcuttur.</p>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value='faq-5'>
                    <AccordionTrigger className='text-left text-lg'>Projeler için rehber veya dokümantasyon var mı?</AccordionTrigger>
                    <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                        <p className='mb-1'>Evet, popüler ürünlerimiz için detaylı kılavuzlar, örnek kodlar ve YouTube üzerinden anlatımlar sunuyoruz.</p>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value='faq-6'>
                    <AccordionTrigger className='text-left text-lg'>Arduino ile ne tür projeler yapılabilir?</AccordionTrigger>
                    <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                        <p>Akıllı ev sistemleri, robotik kollar, sensör tabanlı projeler,
                        otomasyon sistemleri ve IoT cihazları gibi pek çok proje geliştirilebilir.</p>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="faq-7">
                    <AccordionTrigger className='text-left text-lg'>Ürünü iade etmek istersem?</AccordionTrigger>
                    <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                        <p>Bir hafta içerisinde koşulsuz şartsız iade kabul ediyoruz!</p>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="faq-8">
                    <AccordionTrigger className='text-left text-lg'>Satın aldığım ürünle ilgili teknik destek alabilir miyim?</AccordionTrigger>
                    <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                        <p>Elbette! Teknik destek ekibimiz e-posta veya canlı destek üzerinden sorularınızı
                         yanıtlamaktan memnuniyet duyar. Ayrıca bazı ürünler için özel kurulum rehberleri ve örnek projeler de sunuyoruz.</p>
                    </AccordionContent>
                </AccordionItem>
                                <AccordionItem value="faq-9">
                    <AccordionTrigger className='text-left text-lg'>Ödemeler güvenli mi?</AccordionTrigger>
                    <AccordionContent className='text-base space-y-4 leading-loose tracking-wide'>
                        <p>Evet, 256-bit SSL sertifikalı altyapı ile tüm ödemeleriniz güvence altındadır.</p>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    )
}