import { getProductBySlug } from '@/ecommerce/products'
import Ogren from '../Ogren'

export default async function KopkeTaci() {

    const filuze = await getProductBySlug('filuze')

    return (

        <Ogren
            productsToSuggest={[filuze]}
            name='Köpke Taci'
            description="Köpek. İnsanın kadim dostu. Taci. SELF'lerin kadim dostu. Köpke Taci? Bambaşka. "
            image='/videos/kopke-taci.webp'
            video="https://www.youtube.com/embed/Rm6vcRSPp0k"
            videoTitle='Köpke Taci Örme Eğitim Videosu'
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
            suggestionText=""
            suggestionButtonStyle='bg-purple-600 hover:bg-purple-700'
            suggestionContainerStyle='to-white-color from-gray-200'
            containerStyle='from-white-color to-[#EADDCA]'
            ormeyeBaslaButtonStyle='bg-amber-800 hover:bg-amber-900'

        />
    )
}