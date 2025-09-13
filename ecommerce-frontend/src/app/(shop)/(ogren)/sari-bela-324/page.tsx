import { getProductBySlug } from '@/ecommerce/products'
import Ogren from '../Ogren'

export default async function SariBela() {

    const askilop = await getProductBySlug('askilop')
    const tursuhanVeTursunaz = await getProductBySlug('tursuhan-ve-tursunaz')

    return (
        <Ogren
            productsToSuggest={[askilop, tursuhanVeTursunaz]}
            name='Sarı Bela'
            description="Hepimiz Sarı Bela'nın elinde bıçak olamamasından muzdaribiz 😞"
            image='/videos/sari-bela.webp'
            video="https://www.youtube.com/embed/Yqj5W_wacVo"
            videoTitle='Sarı Bela Örme Eğitim Videosu'
            materialsList={[
                "Premium SELF kadife antrenman ipi",
                "Sarı ve turuncu renk premium SELF kadife ip",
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
            suggestionText="BFFleri Aşkilop ve Turşunaz yanındayken Sarı Bela'nın yapamayacağı şey yok!"
            suggestionButtonStyle='bg-pink-500 hover:bg-pink-600'
            suggestionContainerStyle='to-green-100 from-pink-200'
            containerStyle='from-white-color to-yellow-200'
            ormeyeBaslaButtonStyle='bg-orange-500 hover:bg-orange-600'

        />
    )
}