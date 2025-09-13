import { getProductBySlug } from '@/ecommerce/products'
import Ogren from '../Ogren'

export default async function SansMelegi() {

    const lusifir = await getProductBySlug('firfir-lusifir-orgu-ogrenme-seti')

    return (
        <Ogren
            productsToSuggest={[lusifir,]}
            name='Şans Meleği'
            description='Bastığı yerde çiçek açar, etrafına mutluluk saçar. Şans Meleğinin sadece yanında bulunmak bile bahtınızı artırır!'
            image='/videos/sans-melegi.webp'
            video="https://www.youtube.com/embed/tQfQJEr17g0"
            videoTitle='Şans Meleği Örgü Eğitim Videosu'
            materialsList={[
                "Premium SELF kadife antrenman ipi",
                "4 renk premium SELF kadife ip",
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
            suggestionText="Meleğin yanına en çok hangi SELF'in yakışacağı çok açık..."
            suggestionButtonStyle='bg-red-500 hover:bg-red-600'
            suggestionContainerStyle='to-white-color from-red-200'
            containerStyle='from-white-color to-yellow-200'
            ormeyeBaslaButtonStyle='bg-yellow-500 hover:bg-yellow-600'
        />
    )
}