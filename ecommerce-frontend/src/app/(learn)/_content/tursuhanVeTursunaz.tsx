import { Lesson, ShortVideo, Section } from "./_types"
import { overview, halkaBaslangici, tigVeIpTutmak, zincir, ikinciZincir, sikIgne, sekizliHalkaninKalani, artirma, belirtecTasima, sekizliSira2, sekizliTarifOkuma, fullSikIgne, dogruTarafYanlisTaraf, eksiltme, elyafDoldur, govdeKapat, hizliZincirHalka, ikiliTirabzan, kaydirma, altiliParantezliTarifOkuma, ikiliTirabzanArtirması, } from "./_shared_05_2025"

// TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER
const tursuhanVeTursunazHalkaBaslangici: Section = {
    id: "0-1",
    name: "Halka Başlangıcı",
    shortVideos: [
        {
            ...halkaBaslangici.shortVideos[0],
            overlays: [
                { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
                { start: 0, end: 58, text: "Başlangıç rengin: YEŞİL", size: "medium" } // KONTROL NOKTASI
            ]
        },
        {
            ...halkaBaslangici.shortVideos[1],
            overlays: [
                { start: 0, end: 43, text: "Adım 1.", size: "medium" },
                { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "medium" },
                { start: 0, end: 43, text: "Başlangıç rengin: YEŞİL", size: "medium" },
            ]
        },
    ]
}

// GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE
const tursunazSira3_4: Section = {
    id: "1-0",
    name: "Sıra 3-4",
    shortVideos: [
        {
            id: "1-0-0",
            videoId: "QI0SUB97g78",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. 16 sk", size: "medium" },
                { start: 0, end: 300, text: "Sıra 4. 16 sk", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 3, score: 16 }, { round: 4, score: 16 }] }
        }
    ]
}
const tursunazSira5_14: Section = {
    id: "1-2",
    name: "Sıra 5-14",
    shortVideos: [
        {
            ...fullSikIgne.shortVideos[2],
            // score 16 until round 14
            counter: { start: 0, targets: [{ round: 5, score: 16 }, { round: 6, score: 16 }, { round: 7, score: 16 }, { round: 8, score: 16 }, { round: 9, score: 16 }, { round: 10, score: 16 }, { round: 11, score: 16 }, { round: 12, score: 16 }, { round: 13, score: 16 }, { round: 14, score: 16 }] },
            overlays: [
                { start: 0, end: 300, text: "Sıra 5-14. 16 sk", size: "medium" },
            ]
        },
        {
            ...fullSikIgne.shortVideos[3],
            counter: { start: 0, targets: [{ round: 5, score: 16 }, { round: 6, score: 16 }, { round: 7, score: 16 }, { round: 8, score: 16 }, { round: 9, score: 16 }, { round: 10, score: 16 }, { round: 11, score: 16 }, { round: 12, score: 16 }, { round: 13, score: 16 }, { round: 14, score: 16 }] },
            overlays: [
            ]
        }
    ]
}
const tursuGozler: Section = {
    id: "1-3",
    name: "Gözleri Tak",
    shortVideos: [
        {
            id: "1-3-0",
            videoId: "3l6LqDuoXdM",
            overlays: [
                { start: 0, end: 300, text: "Gözleri Tak", size: "large" },
            ]
        },
        {
            id: "1-3-1",
            videoId: "csISBPoBSXA",
            overlays: [
                { start: 0, end: 300, text: "", size: "medium" }
            ]
        },
        {
            id: "1-3-2",
            videoId: "pc9WJwAX4-c",
            overlays: [
                { start: 0, end: 300, text: "Gözleri sıra 11 ile 12'nin", size: "medium" },
                { start: 0, end: 300, text: "ortasına, iki göz arasında", size: "medium" },
                { start: 0, end: 300, text: "3 ilmek kalacak şekilde tak", size: "medium" },
            ]
        },
        {
            id: "1-3-3",
            videoId: "k4A-a1Au8RM",
            overlays: [
                { start: 0, end: 300, text: "Gözleri sıra 11 ile 12'nin", size: "medium" },
                { start: 0, end: 300, text: "ortasına, iki göz arasında", size: "medium" },
                { start: 0, end: 300, text: "3 ilmek kalacak şekilde tak", size: "medium" },
            ]
        },
        {
            id: "1-3-4",
            videoId: "MddIz8sLvw4",
            overlays: [

            ]
        }
    ]
}
const tursuEksiltme: Section = {
    id: "1-4",
    name: "Eksiltme ve Sıra 15",
    shortVideos: [
        {
            id: "1-4-0",
            videoId: "XDRJVxKLCrE",
            overlays: [
                { start: 0, end: 300, text: "Sıra 15.", size: "medium" },
                { start: 0, end: 300, text: "4 sk, eks, 4 sk, eks, 4 sk (14)", size: "medium" },
                { start: 0, end: 300, text: "Şimdilik 4 sk yap ve ilerle", size: "small" },
            ],
            counter: { start: 0, targets: [{ round: 15, score: 4 }] }
        },
        ...eksiltme.shortVideos,
        {
            id: "1-4-1",
            videoId: "6fImy0vim-4",
            overlays: [

            ],
            counter: { start: 5, targets: [{ round: 15, score: 14 }] }
        },
    ]
}
const tursunazSira16_17: Section = {
    id: "1-5",
    name: "Sıra 16-17",
    shortVideos: [
        {
            id: "1-5-0",
            videoId: "4z6ahvz4Zwg",
            overlays: [
                { start: 0, end: 300, text: "Sıra 16.", size: "medium" },
                { start: 0, end: 300, text: "3 sk, eks, 3 sk, eks, 4 sk (12)", size: "medium" },
                { start: 0, end: 300, text: "Sıra 17.", size: "medium" },
                { start: 0, end: 300, text: "2 sk, eks, 2 sk, eks, 2 sk, eks (9)", size: "medium" },

            ],
            counter: { start: 0, targets: [{ round: 16, score: 12 }, { round: 17, score: 9 }] }
        }
    ]
}
const elyafDoldur2TursuOzel: Section = {
    id: "1-6",
    name: "Tekrar Elyaf Doldur",
    shortVideos: [
        {
            id: "1-6-0",
            videoId: "7SX_NC2L8xs",
            overlays: [
                { start: 0, end: 300, text: "Elyaf Doldur", size: "large" },
            ]
        }
    ]
}
const Sira18: Section = {
    id: "1-7",
    name: "Sıra 18",
    shortVideos: [
        {
            id: "1-7-0",
            videoId: "4YIbcKqgWFI",
            overlays: [
                { start: 0, end: 300, text: "Sıra 18.", size: "medium" },
                { start: 0, end: 300, text: "sk, eks, sk, eks, sk, eks (6)", size: "medium" },

            ],
            counter: { start: 0, targets: [{ round: 18, score: 6 }] }
        }
    ]
}

// TURŞUNAZ KURDELE TURŞUNAZ KURDELE TURŞUNAZ KURDELE TURŞUNAZ KURDELE TURŞUNAZ KURDELE TURŞUNAZ KURDELE TURŞUNAZ KURDELE TURŞUNAZ KURDELE TURŞUNAZ KURDELE 
const kurdeleBaslangic: Section = {
    id: "2-0",
    name: "Kurdelenin Başlangıcı",
    shortVideos: [
        {
            id: "2-0-0",
            videoId: "q1VAiQlHGWQ",
            overlays: [
                { start: 0, end: 300, text: "İp rengin: gül kurusu", size: "medium" },
                { start: 0, end: 300, text: "1. Başlangıç düğümü yap", size: "medium" },
                { start: 0, end: 300, text: "2. 6 zincir çek", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 0, score: 6 }] }
        }
    ]
}
const tursuIkiliTirabzan: Section = {
    id: "2-1",
    name: "İkili Tırabzan",
    shortVideos: [
        {
            id: "2-1-0",
            videoId: "RmJPqOiqG7E",
            // this is actually including the foundation chain but it is hard to seperate now
            overlays: [
                { start: 0, end: 300, text: "İkili Trabzan", size: "large" },
            ]
        },
        ...ikiliTirabzan.shortVideos,
        {
            id: "2-1-1",
            videoId: "m8sX_zTsdqM",
            overlays: [
                { start: 0, end: 300, text: "5 ikili trabzan (5 it)", size: "medium" },
            ],
            counter: { start: 1, targets: [{ round: 0, score: 5 }] }
        }
    ]
}
const tursuKaydirma: Section = {
    id: "2-2",
    name: "Kaydırma",
    shortVideos: [
        ...kaydirma.shortVideos,
        // {
        //     id: "2-2-0",
        //     videoId: "0p53ARtEhj8",
        //     overlays: [
        //         { start: 0, end: 300, text: "Turşunaz'da kaydırma", size: "medium" },
        //     ]
        // }
    ]
}
const tursunazKurdeleDikis: Section = {
    id: "2-3",
    name: "Dikiş",
    shortVideos: [
        {
            id: "2-3-0",
            videoId: "hJSrIF8gFwc",
            overlays: [
            ]
        },
        {
            id: "2-3-1",
            videoId: "N0M-Ortq56M",
            overlays: [
            ]
        },
        {
            // tahammül düşürücü bir video
            id: "2-3-2",
            videoId: "VmIUG8nEUnQ",
            overlays: [
            ]
        },
    ]
}

// TURŞUNAZ YANAKLAR VE AĞIZ TURŞUNAZ YANAKLAR VE AĞIZ TURŞUNAZ YANAKLAR VE AĞIZ TURŞUNAZ YANAKLAR VE AĞIZ TURŞUNAZ YANAKLAR VE AĞIZ TURŞUNAZ YANAKLAR VE AĞIZ 
const tursunazYanaklar: Section = {
    id: "3-0",
    name: "Yanaklar",
    shortVideos: [
        {
            id: "3-0-0",
            videoId: "_Hr-zdE6eW4",
            overlays: [
            ]
        },
        {
            id: "3-0-1",
            videoId: "0kGNKJx2GI8",
            overlays: [
            ]
        }
    ]
}
const tursunazAgiz: Section = {
    id: "3-1",
    name: "Ağız",
    shortVideos: [
        {
            id: "3-1-0",
            videoId: "K6mYWogjpjQ",
            overlays: [
            ]
        },
        {
            id: "3-1-1",
            videoId: "DJj9BrD8koc",
            overlays: [
            ]
        }
    ]
}
const tursunazFinal: Section = {
    id: "3-2",
    name: "Turşunaz'ı Bitir",
    shortVideos: [
        {
            id: "3-2-0",
            videoId: "PyVVaah3fR8",
            overlays: [
            ]
        }
    ]
}

// TURŞUHAN'IN GÖVDESİ TURŞUHAN'IN GÖVDESİ TURŞUHAN'IN GÖVDESİ TURŞUHAN'IN GÖVDESİ TURŞUHAN'IN GÖVDESİ TURŞUHAN'IN GÖVDESİ TURŞUHAN'IN GÖVDESİ
const tursuhanHizliZincirHalka: Section = {
    ...hizliZincirHalka,
    shortVideos: [
        {
            ...hizliZincirHalka.shortVideos[0],
            overlays: [
                ...hizliZincirHalka.shortVideos[0].overlays,
                { start: 0, end: 999, text: "Kullanman gereken renk: yeşil", size: "medium" },
            ]
        },
        hizliZincirHalka.shortVideos[1],
        hizliZincirHalka.shortVideos[2],
        {
            ...hizliZincirHalka.shortVideos[3],
            overlays: [
                { start: 0, end: 999, text: "Sıra 1. 8 sk'lı zincir halka (8)", size: "medium" },
                { start: 0, end: 999, text: "(zincir halkan 8 sık iğneli olmalı)", size: "small" },
            ],
            counter: { start: 0, targets: [{ score: 8 }] }
        },
        hizliZincirHalka.shortVideos[4],
    ]
}

const tursuhanSira2_14: Section = {
    id: "4-0",
    name: "Sıra 2-14",
    shortVideos: [
        {
            id: "4-0-0",
            videoId: "qQAbbzn6ZKg",
            overlays: [
                { start: 0, end: 300, text: "Sıra 2. 8 art (16)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 2, score: 8 }], reset: true }
        },
        {
            id: "4-0-1",
            videoId: "dsnw_hLHJ2I",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3-14. 16 sk (16)", size: "medium" },
            ],
            counter: {
                start: 0,
                targets: [{ round: 3, score: 16 }, { round: 4, score: 16 }, { round: 5, score: 16 }, { round: 6, score: 16 }, { round: 7, score: 16 }, { round: 8, score: 16 }, { round: 9, score: 16 }, { round: 10, score: 16 }, { round: 11, score: 16 }, { round: 12, score: 16 }, { round: 13, score: 16 }, { round: 14, score: 16 }],
                reset: true
            }
        }
    ]
}
const tursuhanGozler: Section = {
    id: "4-1",
    name: "Gözleri Tak",
    shortVideos: [
        {
            id: "4-1-0",
            videoId: "zDRUnGzF9gc",
            overlays: [
                { start: 0, end: 300, text: "Gözleri 11. ve 12. sıranın", size: "medium" },
                { start: 0, end: 300, text: "ortasına 3 ilmek aralıkla tak", size: "medium" },
            ]
        }
    ]
}
const tursuhanSira15_18: Section = {
    id: "4-2",
    name: "Sıra 15-18",
    shortVideos: [
        {
            id: "4-2-0",
            videoId: "XLKoW4D_aDQ",
            overlays: [
                { start: 0, end: 300, text: "Sıra 15.", size: "medium" },
                { start: 0, end: 300, text: "4 sk, eks, 4 sk, eks, 4 sk (14)", size: "medium" },
            ]
        },
        {
            id: "4-2-1",
            videoId: "CPg5nwkEwBI",
            overlays: [
                { start: 0, end: 300, text: "Sıra 16.", size: "small" },
                { start: 0, end: 300, text: "3 sk, eks, 3 sk, eks, 4 sk (12)", size: "small" },
                { start: 0, end: 300, text: "Elyaf doldur", size: "small" },
                { start: 0, end: 300, text: "Sıra 17.", size: "small" },
                { start: 0, end: 300, text: "2 sk, eks, 2 sk, eks, 2 sk, eks (9)", size: "small" },
                { start: 0, end: 300, text: "Sıra 18.", size: "small" },
                { start: 0, end: 300, text: "sk, eks, sk, eks, sk, eks (6)", size: "small" },

            ]
        }
    ]
}

const govdeKapatTursuhan: Section = {
    id: "4-3",
    name: "Gövde Kapat",
    shortVideos: [
        {
            id: "4-3-0",
            videoId: "7-ZHzkEOOlM",
            overlays: [
                { start: 0, end: 300, text: "Gövde Kapat", size: "large" },
            ]
        },
    ]
}

// ŞAPKA VE BIYIK ŞAPKA VE BIYIK ŞAPKA VE BIYIK ŞAPKA VE BIYIK ŞAPKA VE BIYIK ŞAPKA VE BIYIK ŞAPKA VE BIYIK
const sapkaHizliZincirHalka: Section = {
    ...hizliZincirHalka,
    shortVideos: [
        {
            ...hizliZincirHalka.shortVideos[0],
            overlays: [
                ...hizliZincirHalka.shortVideos[0].overlays,
                { start: 0, end: 999, text: "Kullanman gereken renk: kahve", size: "medium" },
            ]
        },
        hizliZincirHalka.shortVideos[1],
        hizliZincirHalka.shortVideos[2],
        {
            ...hizliZincirHalka.shortVideos[3],
            overlays: [
                { start: 0, end: 999, text: "Sıra 1. 6 sk'lı zincir halka (6)", size: "medium" },
                { start: 0, end: 999, text: "(zincir halkan 6 sık iğneli olmalı)", size: "small" },
            ],
            counter: { start: 0, targets: [{ score: 6 }] }
        },
        hizliZincirHalka.shortVideos[4],
    ]
}
const sapkaSira2: Section = {
    id: "5-0",
    name: "Şapka Sıra 2",
    shortVideos: [
        {
            id: "5-0-0",
            videoId: "VuA8Zb53RDo",
            overlays: [
                { start: 0, end: 300, text: "Sıra 2. 6 art (12)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 2, score: 12 }] }
        }
    ]
}
const sapkaSira3_8: Section = {
    id: "5-1",
    name: "Şapka Sıra 3-8",
    shortVideos: [
        {
            id: "5-1-0",
            videoId: "7cewcO4vOjw",
            overlays: [
                // desperately needs overlays
                // 2 sk != art
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "medium" },
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "medium" },
                { start: 11, end: 300, text: '"2 x [sk, art]" ile "2 sk, art"', size: "small" },
                { start: 11, end: 300, text: 'AYNI ŞEY DEĞİL', size: "small" },
            ]
        },
        {
            id: "5-1-1",
            videoId: "Ro7SPmJHn30",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "medium" },
                { start: 17, end: 300, text: '"2 sk" ile "art"', size: "small" },
                { start: 17, end: 300, text: 'da AYNI ŞEY DEĞİL', size: "small" },
            ]
        },
        {
            id: "5-1-2",
            videoId: "SufKIGnOAVM",
            overlays: [
                { start: 0, end: 300, text: "Sıra 5. 24 sk (24)", size: "medium" },
                { start: 0, end: 300, text: "Sıra 6. [6 sk, eks] x 3 (21)", size: "medium" },
                { start: 0, end: 300, text: "Sıra 7-8. 21 sk (21)", size: "medium" },
            ]
        },
    ]
}
const sapkaSira9veIkiliTirabzanArtirması: Section = {
    id: "5-2",
    name: "İkili Tırabzan Artırması ve Sıra 9",
    shortVideos: [
        {
            id: "5-2-0",
            videoId: "d_jRQIN-ygs",
            overlays: [
                { start: 0, end: 300, text: "Sıra 9.", size: "small" },
                { start: 0, end: 300, text: "21 İkili trabzan artırması (42)", size: "small" },
            ]
        },
        ...ikiliTirabzanArtirması.shortVideos,
        {
            id: "5-2-1",
            videoId: "D6JB-CALYmw",
            overlays: [
                { start: 0, end: 300, text: "21 İkili trabzan artırması (42)", size: "small" },
            ],
            counter: { start: 1, targets: [{ round: 9, score: 42 }] }
        }
    ]
}
const kaydirmaIleBitir: Section = {
    id: "5-3",
    name: "Kaydırma ile Bitir",
    shortVideos: [
        {
            id: "5-3-0",
            videoId: "7dF7CN_Nze8",
            overlays: [
                { start: 0, end: 300, text: "Adım 1. Kaydırma yap", size: "medium" },
            ]
        },
        {
            id: "5-3-1",
            videoId: "nG4mSZl63Nc",
            overlays: [
                { start: 0, end: 300, text: "Adım 2. İpi sabitle", size: "medium" },
            ]
        },
        {
            id: "5-3-2",
            videoId: "q473gKqK-lU",
            overlays: [
                { start: 0, end: 300, text: "Adım 3. Kovboylaştır", size: "medium" },
            ]
        },
        {
            id: "5-3-3",
            videoId: "LIG3Qjr-DNU",
            overlays: [
                { start: 0, end: 300, text: "Adım 3. Kovboylaştır", size: "medium" },
            ]
        },
    ]
}
const tursuhanBiyik: Section = {
    id: "5-4",
    name: "Bıyık",
    shortVideos: [
        {
            id: "5-4-0",
            videoId: "2R6Tqle-YD0",
            overlays: [
                { start: 0, end: 300, text: "Bıyık ekle", size: "medium" },
            ]
        },
    ]
}

// FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL 
const tursuFinal: Section = {
    id: "5-5",
    name: "Turşuhan ve Turşunaz Bitti",
    shortVideos: [
        {
            id: "5-5-0",
            videoId: "AeaX-nqmGM4",
            overlays: [

            ]
        }
    ]
}

export const tursuhanVeTursunaz: Lesson = {
    link: "tur9651",
    ytLink: "https://youtu.be/E3QxaBj-4ww?feature=shared&t=699",
    topics: [
        {
            name: "Temeller",
            sections: [
                overview,
                tursuhanVeTursunazHalkaBaslangici,
                tigVeIpTutmak,
                zincir,
                ikinciZincir,
                sikIgne,
                sekizliHalkaninKalani,
                artirma,
                belirtecTasima,
                sekizliSira2,
                sekizliTarifOkuma,
            ],
        },
        {
            name: "Gövde",
            sections: [
                tursunazSira3_4,
                dogruTarafYanlisTaraf,
                tursunazSira5_14,
                tursuGozler,
                elyafDoldur,
                tursuEksiltme,
                tursunazSira16_17,
                elyafDoldur2TursuOzel,
                Sira18,
                govdeKapat,
            ]
        },
        {
            name: "Turşunaz'ın Kurdelesi",
            sections: [
                kurdeleBaslangic,
                tursuIkiliTirabzan,
                tursuKaydirma,
                tursunazKurdeleDikis,
            ]
        },
        {
            name: "Turşunaz Yanaklar ve Ağız",
            sections: [
                tursunazYanaklar,
                tursunazAgiz,
                tursunazFinal,
            ]
        },
        {
            name: "Turşuhan'ın Gövdesi",
            sections: [
                tursuhanHizliZincirHalka,
                tursuhanSira2_14,
                tursuhanGozler,
                elyafDoldur, // kısa versiyon çeksek iyi olurmuş
                tursuhanSira15_18,
                govdeKapatTursuhan,
            ]
        },
        {
            name: "Şapka ve Bıyık",
            sections: [
                sapkaHizliZincirHalka,
                sapkaSira2,
                altiliParantezliTarifOkuma,
                sapkaSira3_8,
                sapkaSira9veIkiliTirabzanArtirması,
                kaydirmaIleBitir,
                tursuhanBiyik,
            ]
        },
        {
            name: "Final",
            sections: [
                tursuFinal,
            ]
        }
    ],
}