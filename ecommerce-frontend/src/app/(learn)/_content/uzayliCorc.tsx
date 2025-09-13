import { Lesson, ShortVideo, Section, Topic } from "./_types"
import { overview, altiliTemeller2025, altiliSira3, fullSikIgne, dogruTarafYanlisTaraf, hizliZincirHalka, eksiltme, elyafDoldur, zincir, govdeKapat, } from "./_shared_05_2025"

// TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER TEMELLER
const uzayliCorcOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}
const uzayliCorcHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: mavi", size: "small" } // KONTROL NOKTASI
    ]
}
const uzayliCorcHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: MAVİ", size: "medium" },
    ]
}

// GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE GÖVDE
const uzayliCorcBacaklar: Section = {
    id: "2-4",
    name: "Bacaklar",
    shortVideos: [
        {
            id: "2-4-0",
            videoId: "6WZZw-CSC_o",
            overlays: [
                { start: 0, end: 999, text: "2. bacağı yapalım:", size: "large" },
                { start: 0, end: 999, text: "Sıra 1. 6 sk'lı zincir halka (6)", size: "medium" },
                { start: 0, end: 999, text: "(sonraki 5 video zincir halkayı hatırlatacak)", size: "small" },
                { start: 0, end: 999, text: "Sıra 2: 6 art", size: "medium" },
                { start: 0, end: 999, text: "Sıra 3: [sk, art] x 6 (18)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 4-8: 18 sk (18)", size: "medium" },
            ]
        },
        {
            ...hizliZincirHalka.shortVideos[0],
            overlays: [
                ...hizliZincirHalka.shortVideos[0].overlays,
                { start: 0, end: 999, text: "Kullanman gereken renk: mavi", size: "medium" },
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
        {
            id: "2-4-6",
            videoId: "K8SrV7gMKuU",
            overlays: [
                { start: 0, end: 999, text: "2. bacak:", size: "large" },
                { start: 0, end: 999, text: "Sıra 1. 6 sk'lı zincir halka (6)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 2: 6 art", size: "medium" },
                { start: 0, end: 999, text: "Sıra 3: [sk, art] x 6 (18)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 4-8: 18 sk (18)", size: "medium" },
            ]
        }
    ]
}
const uzayliCorcBacakBirlestir: Section = {
    id: "2-5",
    name: "Birleştir",
    shortVideos: [
        {
            id: "2-5-0",
            videoId: "RjHilMwWAlY",
            overlays: [
                { start: 0, end: 999, text: "Bacakları birleştirme", size: "large" },
                { start: 10, end: 999, text: "Adım 1. Kısa ipli bacağın ipini sakla", size: "medium" },
                { start: 22, end: 999, text: "Adım 2. Sık iğne yaparak birleştir", size: "medium" },
            ]
        },
        {
            id: "2-5-1",
            videoId: "-CsiFgUi320",
            overlays: [
                { start: 0, end: 999, text: "Bacakları Birleştirme", size: "large" },
                { start: 0, end: 999, text: "Adım 3. Belirteç Tak", size: "medium" },
            ]
        }
    ]
}
const uzayliCorcSira9_20: Section = {
    id: "2-6",
    name: "Sıra 9-20",
    shortVideos: [
        {
            id: "2-6-0",
            videoId: "lrb8dwNXZPE",
            overlays: [
                { start: 0, end: 999, text: "Sıra 9-20. 44 sk (44)", size: "large" },
                { start: 0, end: 999, text: "Adım 1.", size: "medium" },
                { start: 0, end: 999, text: "Birinci bacakta 18 sk", size: "medium" },
            ]
        },
        {
            id: "2-6-1",
            videoId: "Kizsu0fUD5o",
            overlays: [
                { start: 0, end: 999, text: "Sıra 9-20. 44 sk (44)", size: "large" },
                { start: 0, end: 999, text: "Adım 2. Zincirlere 4 sk", size: "medium" },
                { start: 113, end: 999, text: "Adım 3. İkinci bacakta 18 sk", size: "medium" },
            ]
        },
        {
            id: "2-6-2",
            videoId: "yMuTPd_1Kmg",
            overlays: [
                { start: 0, end: 999, text: "Sıra 9-20. 44 sk (44)", size: "large" },
                { start: 0, end: 999, text: "Adım 4. Zincirlere 4 sk", size: "medium" },
            ]
        },
        {
            id: "2-6-3",
            videoId: "sXIKglJsKaE",
            overlays: [
                { start: 0, end: 999, text: "Sıra 9-20. 44 sk (44)", size: "large" },
            ]
        }
    ]
}
const uzayliCorcSira21VeEksiltme: Section = {
    id: "2-7",
    name: "Eksiltme ve Sıra 21",
    shortVideos: [
        {
            id: "2-7-0",
            videoId: "d0uLgOUdyCg",
            overlays: [
                { start: 0, end: 999, text: "Sıra 21: 10 sk, eks, 20 sk, eks, 10 sk (42)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ score: 10 }] }
        },
        // why did I split this into two parts?
        {
            ...eksiltme.shortVideos[0],
            overlays: [
                { start: 0, end: 999, text: "Eksiltme", size: "large" },
                { start: 0, end: 999, text: '"eks" = eksiltme', size: "medium" },
            ]
        },
        ...eksiltme.shortVideos.slice(1),
        {
            id: "2-7-1",
            videoId: "VGdz0giNzTY",
            overlays: [
                { start: 0, end: 999, text: "Sıra 21: 10 sk, eks, 20 sk, eks, 10 sk (42)", size: "medium" },
            ],
            counter: { start: 11, targets: [{ score: 42 }] }
        },
        {
            id: "2-7-2",
            videoId: "tawWD0d68bI",
            overlays: [
                { start: 0, end: 999, text: "Sıra 21: 10 sk, eks, 20 sk, eks, 10 sk (42)", size: "medium" },
                { start: 0, end: 999, text: "Sıranın tamamını bitir.", size: "medium" },
            ],
            counter: { start: 11, targets: [{ score: 42 }] }
        }
    ]
}
const uzayliCorcSira22_26: Section = {
    id: "2-8",
    name: "Sıra 22-26",
    shortVideos: [
        {
            id: "2-8-0",
            videoId: "Zy4cUxAq6MU",
            overlays: [
                { start: 0, end: 999, text: "Sıra 22. 42 sk (42)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 23. (5 sk, eks) x 6 (36)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 24. 36 sk (36)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 25. (4 sk, eks) x 6 (30)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 26. (3 sk, eks) x 6 (24)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 22, score: 42 }, { round: 23, score: 36 }, { round: 24, score: 36 }, { round: 25, score: 30 }, { round: 26, score: 24 }] }
        }
    ]
}
const uzayliCorcSira27_29: Section = {
    id: "2-9",
    name: "Sıra 27-29",
    shortVideos: [
        {
            id: "2-9-0",
            videoId: "voVQKl0vVzE",
            overlays: [
                { start: 0, end: 999, text: "Sıra 27. (2 sk, eks) x 6 (18)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 28. (1 sk, eks) x 6 (12)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 29. 6 eks (6)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 27, score: 18 }, { round: 28, score: 12 }, { round: 29, score: 6 }] }
        }
    ]
}


// KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR  KOLLAR
// starts inline with chain ring
const uzayliCorcKollarSıra2_4: Section = {
    id: "3-0",
    name: "Sıra 2-4",
    shortVideos: [
        {
            id: "3-0-0",
            videoId: "milFSPkzdIA",
            overlays: [
                { start: 0, end: 999, text: "Sıra 2. 6 art (12)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 3-4. 12 sk (12)", size: "medium" }
            ],
            counter: { start: 0, targets: [{ round: 2, score: 12 }, { round: 3, score: 12 }, { round: 4, score: 12 }], reset: true }
        }
    ]
}
const uzayliCorcKollarSıra5_8: Section = {
    id: "3-1",
    name: "Sıra 5-8",
    shortVideos: [
        {
            id: "3-1-0",
            videoId: "85zOg1MOaQQ",
            overlays: [
                { start: 0, end: 999, text: "Sıra 5. eks, 10 sk (11)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 6. eks, 9 sk (10)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 7. eks, 8 sk (9)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 8. 9 sk (9)", size: "medium" }
            ],
            counter: { start: 0, targets: [{ round: 5, score: 11 }, { round: 6, score: 10 }, { round: 7, score: 9 }, { round: 8, score: 9 }], reset: true }
        }
    ]
}
const uzayliCorcIkinciKol: Section = {
    id: "3-2",
    name: "İkinci Kol",
    shortVideos: [
        {
            id: "3-2-0",
            videoId: "aQDhLRv7ulk",
            overlays: [
                { start: 0, end: 999, text: "Sıra 1. 6 sk'lı zincir halka (6)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 2. 6 art (12)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 3-4. 12 sk (12)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 5. eks, 10 sk (11)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 6. eks, 9 sk (10)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 7. eks, 8 sk (9)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 8. 9 sk (9)", size: "medium" }
            ],
            counter: { start: 0, targets: [{ round: 1, score: 6 }, { round: 2, score: 12 }, { round: 3, score: 12 }, { round: 5, score: 11 }, { round: 6, score: 10 }, { round: 7, score: 9 }, { round: 8, score: 9 }], reset: true }
        }
    ]
}
const uzayliCorcKollar: Topic = {
    name: "Kollar",
    sections: [
        {
            ...hizliZincirHalka,
            shortVideos: [
                {
                    ...hizliZincirHalka.shortVideos[0],
                    overlays: [
                        ...hizliZincirHalka.shortVideos[0].overlays,
                        { start: 0, end: 999, text: "Kullanman gereken renk: mavi", size: "medium" },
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
        },
        uzayliCorcKollarSıra2_4,
        uzayliCorcKollarSıra5_8,
        uzayliCorcIkinciKol,
    ]
}

// GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ GÖZ 
const uzayliCorcGozBebegi: Section = {
    id: "4-0",
    name: "Göz Bebeği",
    shortVideos: [
        {
            id: "4-0-0",
            videoId: "1kT4232_R3E",
            overlays: [
                { start: 0, end: 999, text: "Göz Bebeği", size: "large" },
                { start: 0, end: 999, text: "Siyah iple tarifi takip et", size: "small" },
                { start: 0, end: 999, text: "Sıra 1. 6 sk'lı zincir halka (6)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 2. 6 art (12)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 3. [sk, art] x 6 (18)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 1, score: 6 }, { round: 2, score: 12 }, { round: 3, score: 18 }], reset: true }
        }
    ]
}
const uzayliCorcGozBeyazi: Section = {
    id: "4-1",
    name: "Göz Beyazı",
    shortVideos: [
        {
            id: "4-1-0",
            videoId: "P5jsOwZbx24",
            overlays: [
                { start: 0, end: 999, text: "Göz Beyazı", size: "large" },
                { start: 0, end: 999, text: "Sıra 1. 6 sk'lı zincir halka (6)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 2. 6 art (12)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 3. [sk, art] x 6 (18)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 4. [2sk, art] x 6 (24)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 5. 24 sk (24)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 1, score: 6 }, { round: 2, score: 12 }, { round: 3, score: 18 }, { round: 4, score: 24 }, { round: 5, score: 24 }], reset: true }
        },
        {
            id: "4-1-1",
            videoId: "-iizhwNh3mw",
            overlays: [],
            counter: { start: 0, targets: [{ round: 1, score: 6 }, { round: 2, score: 12 }, { round: 3, score: 18 }, { round: 4, score: 24 }, { round: 5, score: 24 }] }
        }
    ]
}
const uzayliCorcGoz: Topic = {
    name: "Göz",
    sections: [
        uzayliCorcGozBebegi,
        uzayliCorcGozBeyazi,
    ]
}


// BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR BOYNUZLAR 
const uzayliCorcBoynuzRenk: Section = {
    id: "5-0",
    name: "Boynuz Rengi",
    shortVideos: [
        {
            id: "5-0-0",
            videoId: "AKsURWPwiY4",
            overlays: [
                { start: 0, end: 999, text: "Boynuzlar", size: "large" },
                { start: 0, end: 999, text: "Lacivert ip ile", size: "medium" },
                { start: 0, end: 999, text: "Sıra 1. 4 sk'lı zincir halka (4)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 1, score: 4 }], reset: true }
        }
    ]
}
const uzayliCorcBoynuzSira2_4: Section = {
    id: "5-1",
    name: "Sıra 2-4",
    shortVideos: [
        {
            id: "5-1-0",
            videoId: "t7p6upluSJo",
            overlays: [
                { start: 0, end: 999, text: "Sıra 1. 4 sk'lı zincir halka (4)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 2. 4 sk (4)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 3. art, 3 sk (5)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 4. art, 4 sk (6)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 1, score: 4 }, { round: 2, score: 4 }, { round: 3, score: 5 }, { round: 4, score: 6 }, { round: 1, score: 4 }, { round: 2, score: 4 }, { round: 3, score: 5 }, { round: 4, score: 6 },] }
        }
    ]
}
const uzayliCorcBoynuzSon: Section = {
    id: "5-2",
    name: "Son",
    shortVideos: [
        {
            id: "5-2-0",
            videoId: "wshJEbPuh7s",
            overlays: [
                { start: 0, end: 999, text: "Sıra 1. 4 sk'lı zincir halka (4)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 2. 4 sk (4)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 3. art, 3 sk (5)", size: "medium" },
                { start: 0, end: 999, text: "Sıra 4. art, 4 sk (6)", size: "medium" },
            ],
            counter: { start: 0, targets: [{ round: 1, score: 4 }, { round: 2, score: 4 }, { round: 3, score: 5 }, { round: 4, score: 6 }, { round: 1, score: 4 }, { round: 2, score: 4 }, { round: 3, score: 5 }, { round: 4, score: 6 },] }
        }
    ]
}
const uzayliCorcBoynuzlari: Topic = {
    name: "Boynuzlar",
    sections: [
        uzayliCorcBoynuzRenk,
        uzayliCorcBoynuzSira2_4,
        uzayliCorcBoynuzSon,
    ]
}

// DİKİŞ DİKİŞ 
const uzayliCorcGozBeyaziDikis: Section = {
    id: "6-0",
    name: "Göz Beyazı",
    shortVideos: [
        {
            id: "6-0-0",
            videoId: "RhtjhzDLzSo",
            overlays: []
        },
        {
            id: "6-0-1",
            videoId: "J6nIgu_XL7E",
            overlays: []
        },
        {
            id: "6-0-2",
            videoId: "hW2PVoHGaQc",
            overlays: []
        },
        {
            id: "6-0-3",
            videoId: "vddAhHAh3oo",
            overlays: []
        },
        {
            id: "6-0-4",
            videoId: "q4KId-p_mns",
            overlays: []
        }
    ]
}
const uzayliCorcGozBebegiDikis: Section = {
    id: "6-1",
    name: "Göz Bebeği",
    shortVideos: [
        {
            id: "6-1-0",
            videoId: "w4DaLrNBY-0",
            overlays: []
        }
    ]
}
const uzayliCorcBoynuzDikis: Section = {
    id: "6-2",
    name: "Boynuzlar",
    shortVideos: [
        {
            id: "6-2-0",
            videoId: "QZwfj7gw_qA",
            overlays: []
        },
        {
            id: "6-2-1",
            videoId: "n9cRm7sLTJ0", // sonunda battığı yer belli olmuyo sanki
            overlays: []
        },
        {
            id: "6-2-2",
            videoId: "sgj4DMnZg6s",
            overlays: []
        },
        {
            id: "6-2-3",
            videoId: "WHsGU2RP6AQ",
            overlays: []
        }
    ]
}
const uzayliCorcAgizVeDis: Section = {
    id: "6-3",
    name: "Ağız ve Diş",
    shortVideos: [
        {
            id: "6-3-0",
            videoId: "TXsKsxeD6oM",
            overlays: []
        },
        {
            id: "6-3-1",
            videoId: "wNmKjRR2L1A", // bunu çözmüşüm sanki - en sonları kötü 
            overlays: []
        }
    ]
}
const uzayliCorcDikis: Topic = {
    name: "Dikiş",
    sections: [
        uzayliCorcGozBeyaziDikis,
        uzayliCorcGozBebegiDikis,
        uzayliCorcBoynuzDikis,
        uzayliCorcAgizVeDis,
    ]
}

// FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL FİNAL 
const uzayliCorcFinal: Topic = {
    name: "Final",
    sections: [
        {
            id: "7-0",
            name: "Uzaylı Corç Final",
            shortVideos: [
                {
                    id: "7-0-0",
                    videoId: "2myk4s6xsRI",
                    overlays: [],
                    sendToHome: true,
                }
            ]
        }
    ]
}

// TAMAMI TAMAMI TAMAMI

export const uzayliCorc: Lesson = {
    link: "c6262",
    ytLink: "https://youtu.be/l1qQX-P64bQ?feature=shared&t=598",
    topics: [
        {
            name: "Temeller",
            sections: [
                {
                    id: "0-0",
                    name: "Önizleme",
                    shortVideos: [
                        ...overview.shortVideos.slice(1),
                    ],
                },
                {
                    id: "0-1",
                    name: "Halka Başlangıcı",
                    shortVideos: [
                        uzayliCorcHalkaBaslangici,
                        uzayliCorcHalkaBaslangici2,
                    ]
                },
                ...altiliTemeller2025.sections.slice(2),
            ],
        },
        {
            name: "Gövde",
            sections: [
                altiliSira3,
                {
                    id: "1-1",
                    name: "Sıra 4",
                    shortVideos: [
                        {
                            ...fullSikIgne.shortVideos[0],
                            counter: { start: 0, targets: [{ score: 18 }] },
                            overlays: [
                                { start: 0, end: 999, text: "Sıra 4. 18 sk (18)", size: "large" }
                            ]
                        },
                        {
                            ...fullSikIgne.shortVideos[1],
                            counter: { start: 0, targets: [{ score: 18 }] },
                            overlays: [
                                { start: 0, end: 999, text: "Sıra 4. 18 sk (18)", size: "large" }
                            ]
                        }
                    ]
                },
                dogruTarafYanlisTaraf,
                {
                    id: "1-3",
                    name: "Sıra 5-8",
                    shortVideos: [
                        {
                            ...fullSikIgne.shortVideos[2],
                            counter: { start: 0, targets: [{ round: 5, score: 18 }, { round: 6, score: 18 }, { round: 7, score: 18 }, { round: 8, score: 18 }] },
                            overlays: [
                                { start: 0, end: 999, text: "Sıra 5-8. 18 sk (18)", size: "large" },
                                { start: 0, end: 999, text: "4. sıra bitti 5. sıradayız.", size: "medium" },
                                { start: 0, end: 999, text: "8. sıraya kadar sık iğne yapacağız", size: "medium" }
                            ]
                        },
                        {
                            ...fullSikIgne.shortVideos[3],
                            counter: { start: 0, targets: [{ round: 5, score: 18 }, { round: 6, score: 18 }, { round: 7, score: 18 }, { round: 8, score: 18 }] },
                            overlays: [
                                { start: 0, end: 999, text: "Sıra 5-8. 18 sk (18)", size: "large" }
                            ]
                        }
                    ]
                },
                uzayliCorcBacaklar,
                uzayliCorcBacakBirlestir,
                uzayliCorcSira9_20,
                uzayliCorcSira21VeEksiltme,
                uzayliCorcSira22_26,
                elyafDoldur,
                uzayliCorcSira27_29,
                govdeKapat,
            ]
        },
        uzayliCorcKollar,
        uzayliCorcGoz,
        uzayliCorcBoynuzlari,
        uzayliCorcDikis,
        uzayliCorcFinal,
    ],
}
