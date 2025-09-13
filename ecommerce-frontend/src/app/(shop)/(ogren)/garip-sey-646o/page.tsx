import { getProductBySlug } from '@/ecommerce/products'
import Ogren from '../Ogren'

export default async function GaripSey() {

    const uzayliCorc = await getProductBySlug('uzayli-corc')

    return (

        <Ogren
            productsToSuggest={[uzayliCorc]}
            name='Garip Şey'
            description="Sence bu SELF neyi andırıyor? Karar sana kalmış. Lütfen bize yaz!"
            image='/videos/garip-sey.webp'
            video="https://www.youtube.com/embed/8TJIz40PRP4"
            videoTitle='Garip Şey Örme Eğitim Videosu'
            materialsList={[
                "Premium SELF kadife antrenman ipi",
                "Turuncu ve siyah renk premium SELF kadife ip",
                "Kurmalı yürüyen ayak",
                "Tığ 4mm",
                "Elyaf",
                "Vida gözler",
                "Dikiş iğnesi",
                "İlmek işaretleyici",
                "Detaylı tarif kağıdı",
                "Videolu anlatıma erişim",
            ]}
            training={false}
            techniquesList={[
                "Birleştirme",
                "Sık İğne",
                "Artırma",
                "Eksiltme",
                "Zincir Çekme",
                "İkili Tırabzan",
                "Sihirli Halka",
            ]}
            suggestionText="Garip Şey'i beğendiysen daha Uzaylı Corç'u da dene!"
            suggestionButtonStyle='bg-yellow-400 hover:bg-yellow-500'
            suggestionContainerStyle='to-white-color from-blue-100'
            containerStyle='from-white-color to-orange-100'
            ormeyeBaslaButtonStyle='bg-orange-500 hover:bg-orange-600'

        />
    )
}