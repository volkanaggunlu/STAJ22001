import { getProductBySlug } from '@/ecommerce/products'
import Ogren from '../Ogren'

export default async function FirfirLusifir() {

    const melek = await getProductBySlug('sans-melegi-orgu-ogrenme-seti')

    return (
        <Ogren
            productsToSuggest={[melek,]}
            name='Fırfır Lusifır'
            description='Şeytanın ayrıntıda gizli olduğu söylenir. Fırfır Lusifır ile örgünün detaylarını hızlıca öğrenin!'
            image='/videos/firfir-lusifir.webp'
            video="https://www.youtube.com/embed/RcixWFMscTQ"
            videoTitle='Fırfır Fusifır Eğitim Videosu'
            materialsList={[
                "Premium SELF kadife antrenman ipi",
                "Kırmızı ve beyaz renk premium SELF kadife ip",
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
            suggestionText="Lusifır'ın yanına en çok hangi SELF'in yakışacağı çok açık..."
            suggestionButtonStyle='bg-yellow-500 hover:bg-yellow-600'
            suggestionContainerStyle='to-white-color from-yellow-200'
            containerStyle='from-white-color to-red-200'
            ormeyeBaslaButtonStyle='bg-red-500 hover:bg-red-600'

        />
    )
}