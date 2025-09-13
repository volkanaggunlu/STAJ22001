import { Lesson, ShortVideo, Section } from "./_types"
import { overview, halkaBaslangici, tigVeIpTutmak, zincir, ikinciZincir, sikIgne, sekizliHalkaninKalani, artirma, belirtecTasima, sekizliSira2, sekizliTarifOkuma, fullSikIgne, dogruTarafYanlisTaraf, eksiltme, elyafDoldur, govdeKapat, hizliZincirHalka, ikiliTirabzan, kaydirma, altiliParantezliTarifOkuma, ikiliTirabzanArtirması, sekizliParantezliTarifOkuma, sekizliSira3, artirmaliSekizliDorduncuSira, } from "./_shared_05_2025"

const pengisuOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "ma9Rj3qwijo", // JEor3KpOSvo açık mavi başlangıç pengisu videosu
    overlays: []
}

const pengisuHalkaBaslangici: Section = {
    id: "0-1",
    name: "Halka Başlangıcı",
    shortVideos: [
        {
            ...halkaBaslangici.shortVideos[0],
            overlays: [
                { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
                { start: 0, end: 58, text: "Başlangıç rengin: LACİVERT", size: "medium" } // KONTROL NOKTASI
            ]
        },
        {
            ...halkaBaslangici.shortVideos[1],
            overlays: [
                { start: 0, end: 43, text: "Adım 1.", size: "medium" },
                { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "medium" },
                { start: 0, end: 43, text: "Başlangıç rengin: LACİVERT", size: "medium" },
            ]
        },
    ]
}

export const pengisu: Lesson = {
    link: "p62795",
    ytLink: "https://youtu.be/zr1Z5-NaGvA?feature=shared&t=624",
    topics: [
        {
            name: "Temeller",
            sections: [
                {
                    id: "0-0",
                    name: "Önizleme",
                    shortVideos: [
                        pengisuOverview
                    ]
                },
                overview,
                pengisuHalkaBaslangici,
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
            ]
        },
        {
            name: "Uzun Video",
            sections: [
                {
                    id: "2-0",
                    name: "Pengisu",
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