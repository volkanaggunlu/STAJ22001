import { Lesson, ShortVideo, Section } from "./_types"
import { overview, halkaBaslangici, tigVeIpTutmak, zincir, ikinciZincir, sikIgne, sekizliHalkaninKalani, artirma, belirtecTasima, sekizliSira2, sekizliTarifOkuma, fullSikIgne, dogruTarafYanlisTaraf, eksiltme, elyafDoldur, govdeKapat, hizliZincirHalka, ikiliTirabzan, kaydirma, altiliParantezliTarifOkuma, ikiliTirabzanArtirması, sekizliParantezliTarifOkuma, sekizliSira3, artirmaliSekizliDorduncuSira, } from "./_shared_05_2025"

const ahtapotAyhanOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}

const ahtapotAyhanHalkaBaslangici: Section = {
    id: "0-1",
    name: "Halka Başlangıcı",
    shortVideos: [
        {
            ...halkaBaslangici.shortVideos[0],
            overlays: [
                { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
                { start: 0, end: 58, text: "Başlangıç rengin: LİLA", size: "medium" } // KONTROL NOKTASI
            ]
        },
        {
            ...halkaBaslangici.shortVideos[1],
            overlays: [
                { start: 0, end: 43, text: "Adım 1.", size: "medium" },
                { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "medium" },
                { start: 0, end: 43, text: "Başlangıç rengin: LİLA", size: "medium" },
            ]
        },
    ]
}

export const ahtapotAyhan: Lesson = {
    link: "c62552",
    ytLink: "https://youtu.be/hIkb-OG_V0o?feature=shared&t=784",
    topics: [
        {
            name: "Temeller",
            sections: [
                // {
                //     id: "0-0",
                //     name: "Önizleme",
                //     shortVideos: [
                //         ahtapotAyhanOverview
                //     ]
                // },
                overview,
                ahtapotAyhanHalkaBaslangici,
                tigVeIpTutmak,
                zincir,
                ikinciZincir,
                sikIgne,
                sekizliHalkaninKalani,
                artirma,
                belirtecTasima,
                sekizliSira2,
                sekizliTarifOkuma,
                sekizliParantezliTarifOkuma,
            ],
        },
        {
            name: "Sıra Sende",
            sections: [
                sekizliSira3,
                artirmaliSekizliDorduncuSira
            ]
        },
        {
            name: "Uzun Video",
            sections: [
                {
                    id: "2-0",
                    name: "Ahtapot Ayhan",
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