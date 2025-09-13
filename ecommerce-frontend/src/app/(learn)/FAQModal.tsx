"use client"

import React from "react"
import { X, ArrowLeft, UserRound } from "lucide-react"
import { usePathname } from "next/navigation"
import FAQAnswer from "./FAQAnswer"
import Link from "next/link"
import PrimaryLinkButton from "@/components/atoms/PrimaryLinkButton"
import { PHONE_NUMBER } from "@/lib/client-constants"

interface FAQItem {
    question: JSX.Element
    answers: { component?: JSX.Element, videoId?: string }[]
}

interface FAQModalProps {
    isOpen: boolean
    onClose: () => void
}

const FAQModal: React.FC<FAQModalProps> = ({ isOpen, onClose }) => {
    const [selectedFAQ, setSelectedFAQ] = React.useState<FAQItem | null>(null)
    const pathname = usePathname()

    const faqs: FAQItem[] = [
        {
            question: (
                <div className="flex flex-row gap-2 align-center">
                    <UserRound />
                    <h3 className="font-semibold">Aradığını bulamadın mı? Bize ulaş 📞</h3>
                </div>
            ),
            answers: [
                {
                    component: <p key="contact">
                        Herhangi bir geribildirim veya sorunun varsa{" "}
                        <Link href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" className="underline text-blue-500">
                            bize whatsapptan ulaş
                        </Link>
                        . Çekinme! {PHONE_NUMBER}
                    </p>
                },
            ],
        },
        {
            question: <h3 className="font-semibold">"Oturum aç" yazıyor, videoyu göremiyorum</h3>,
            answers: [
                {
                    component: <p key="login">
                        1-) Youtube'a tarayıcınız (Google Chrome, Safari, Opera) üzerinden giriş yapın.
                        <br />
                        2-) Düzelmezse en kesin çözüm Google Chrome kullanmak. Google Chrome'da Youtube'a giriş yaptığınız takdirde bu hatayı asla almamalısınız.
                        <br />
                        3-) Ama eğer Safari kullanmakta kararlıysanız: Ayarlarda safariyi bulun. Ardından "Gizlilik ve Güvenlik" başlığı altında "Siteler arası takibi engelle" seçeneğini kapayın, ve "IP adresimi gizle" için "kapalı" seçin.
                        <br />
                        4-) Problemi çözmenin başka, tutarsız bir yolu ise birkaç kez videolar arası geri ileri yapmak.
                    </p>
                },
            ],
        },
        {
            question: <h3 className="font-semibold">İlmek sayım yanlış 😰</h3>,
            answers: [ // şipşak çözümler - ilmek sayım yanlış 
                {
                    videoId: "LoGHabeLHLs"
                },
                {
                    videoId: "Ap3CEsFj-mk"
                },
                {
                    videoId: "3La1Dm6vaRE"
                },
                {
                    videoId: "VHJrT_uGXf0"
                },
                {
                    videoId: "BG73US0O_Oo"
                },
                {
                    videoId: "OsyKrqW4xH4"
                }
            ]
        },
        {
            question: <h3 className="font-semibold">Selfiko Terimlerine göz atmak istiyorum 📖</h3>,
            answers: [ // şipşak çözümler - ilmek sayım yanlış 
                {
                    component: <p key="contact">
                        <PrimaryLinkButton href="https://www.selfyarns.com/rehberler/selfiko-terimleri" className="underline text-blue-500">
                            Selfiko Terimleri
                        </PrimaryLinkButton>
                    </p>
                },
            ]
        },
        {
            question: <h3 className="font-semibold">Sıramda kaldığım yeri unuttum 🤦‍♀️ (belirtecim takılı)</h3>,
            answers: [
                {
                    videoId: "kvLvIcAEBtw"
                },
                {
                    videoId: "rWdjgzq2lXo"
                },
                {
                    videoId: "KzJH0R8mHeI",
                },
            ]
        },
        {
            question: <h3 className="font-semibold">İlmek sökmek istiyorum</h3>,
            answers: [ // şipşak çözümler - ilmek sökmek istiyorum 
                {
                    videoId: "jZ6bfeHHkps"
                },
                {
                    videoId: "t4FhdNVi44s"
                },
            ]
        },
        {
            question: <h3 className="font-semibold">Olduğum sırayı sökmek istiyorum</h3>,
            answers: [ // şipşak çözümler - olduğum sırayı sökmek istiyorum 
                {
                    videoId: "Fh66KLpV_-8"
                },
                {
                    videoId: "0KTXt-U1ffo"
                },
            ]
        },
        {
            question: <h3 className="font-semibold">İpim zarar gördü 😥</h3>,
            answers: [
                {
                    videoId: "12xgAgpwIJQ"
                }
            ]
        },
        {
            question: <h3 className="font-semibold">Önceden kullanılan, uzun videoyu arıyorum</h3>,
            answers: [
                {
                    component: <p key="old-video">
                        Eski videoya ulaşmak için{" "}
                        <Link href={`eski${pathname}`} target="_blank" className="underline text-blue-500">
                            buraya tıklayabilirsiniz.
                        </Link>
                    </p>
                },
            ],
        },

    ]

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-full max-w-md mx-4">
                <div className="p-4 border-b flex justify-between items-center">
                    <h2 className="text-xl font-semibold">
                        {selectedFAQ ? (
                            <button onClick={() => setSelectedFAQ(null)} className="flex flex-row items-center text-left gap-2">
                                <ArrowLeft className="w-5 h-5" />
                                {selectedFAQ.question}
                            </button>
                        ) : (
                            "Şipşak Çözümler"
                        )}
                    </h2>
                    <button
                        onClick={() => {
                            onClose()
                            setSelectedFAQ(null)
                        }}
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-4 max-h-[70vh] overflow-y-auto">
                    {selectedFAQ ? (
                        <FAQAnswer answers={selectedFAQ.answers} />
                    ) : (
                        <ul className="space-y-2">
                            {faqs.map((faq, index) => (
                                <li key={index}>
                                    <button
                                        onClick={() => setSelectedFAQ(faq)}
                                        className="w-full text-left p-3 hover:bg-gray-100 rounded-lg transition-colors"
                                    >
                                        {faq.question}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    )
}

export default FAQModal

