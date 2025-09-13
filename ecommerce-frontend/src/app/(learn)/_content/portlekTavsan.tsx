import { Lesson, ShortVideo, Section } from "./_types"
import { overview, halkaBaslangici, tigVeIpTutmak, zincir, ikinciZincir, sikIgne, altiliHalkaninKalani, artirma, belirtecTasima, altiliSira2, altiliTarifOkuma, fullSikIgne, dogruTarafYanlisTaraf, eksiltme, elyafDoldur, govdeKapat, hizliZincirHalka, ikiliTirabzan, kaydirma, altiliParantezliTarifOkuma, ikiliTirabzanArtirması, sekizliParantezliTarifOkuma, sekizliSira3, artirmaliSekizliDorduncuSira, altiliSira3, artirmaliAltiliDorduncuSira,  } from "./_shared_05_2025"

const portlekTavsanOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "non existent for now",
    overlays: []
}

const portlekTavsanHalkaBaslangici: Section = {
    id: "0-1",
    name: "Halka Başlangıcı",
    shortVideos: [
        {
            ...halkaBaslangici.shortVideos[0],
            overlays: [
                { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
                { start: 0, end: 58, text: "Başlangıç rengin: MOR", size: "medium" } // KONTROL NOKTASI
            ]
        },
        {
            ...halkaBaslangici.shortVideos[1],
            overlays: [
                { start: 0, end: 43, text: "Adım 1.", size: "medium" },
                { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "medium" },
                { start: 0, end: 43, text: "Başlangıç rengin: MOR", size: "medium" },
            ]
        },
    ]
}

export const portlekTavsan: Lesson = {
    link: "62484",
    ytLink: "https://youtu.be/IOhQNIT0nMY?feature=shared&t=703",
    topics: [
        {
            name: "Temeller",
            sections: [
                // {
                //     id: "0-0",
                //     name: "Önizleme",
                //     shortVideos: [
                //         portlekTavsanOverview
                //     ]
                // },
                overview,
                portlekTavsanHalkaBaslangici,
                tigVeIpTutmak,
                zincir,
                ikinciZincir,
                sikIgne,
                altiliHalkaninKalani,
                artirma,
                belirtecTasima,
                altiliSira2,
                altiliTarifOkuma,
                altiliParantezliTarifOkuma,
            ],
        },
        {
            name: "Sıra Sende",
            sections: [
                altiliSira3,
                artirmaliAltiliDorduncuSira
            ]
        },
        {
            name: "Uzun Video",
            sections: [
                {
                    id: "2-0",
                    name: "Pörtlek Tavşan",
                    shortVideos: [
                        {
                            id: "2-0-0",
                            videoId: "this attribute is meaningless here",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}