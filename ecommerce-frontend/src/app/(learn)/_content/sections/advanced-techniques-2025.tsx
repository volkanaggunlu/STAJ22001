import { PHONE_NUMBER } from "@/lib/client-constants";
import { Section } from "../_types";

export const artirma: Section = {
    id: "0-7",
    name: "Artırma",
    shortVideos: [
        {
            id: "0-7-0",
            videoId: "qLGfNiktHrI",
            overlays: [
                { start: 0, end: 300, text: '"Artırma"', size: "large" },
                { start: 0, end: 300, text: 'Kısaltması: "art"', size: "small" },
            ],
        },
        {
            id: "0-7-1",
            videoId: "ZNldQF9tUwA",
            overlays: [
                { start: 0, end: 300, text: '"Artırma" = Aynı deliğe 2 sık iğne', size: "small" },
            ],
        },
        {
            id: "0-7-2",
            videoId: "ALq04_qRRqk",
            overlays: [
            ],
        },
        {
            id: "0-7-3",
            videoId: "rEW6lqPQnME",
            overlays: [
                { start: 0, end: 300, text: 'Adım 1. Belirteçli deliğe bat', size: "medium" },
                { start: 0, end: 300, text: 'Adım 2. Sık iğne yap', size: "medium" },
            ],
        },
        {
            id: "0-7-4",
            videoId: "xMPMMKGjdtA",
            overlays: [
                { start: 0, end: 300, text: 'Adım 3. Aynı deliğe bat', size: "medium" },
            ],
        },
        {
            id: "0-7-5",
            videoId: "Cu4SGtZdyts",
            overlays: [
                { start: 0, end: 300, text: 'Adım 4. Sık iğne yap', size: "medium" },
            ],
        },
    ]
}

export const belirtecTasima: Section = {
    id: "0-8",
    name: "Belirteç Taşıma",
    shortVideos: [
        {
            id: "0-8-0",
            videoId: "ryomib0FGL0",
            overlays: [
                { start: 0, end: 22, text: "Belirteci taşı", size: "large" },
            ],
        },
        {
            id: "0-8-1",
            videoId: "dH_h_f0U3bI",
            overlays: [
                { start: 0, end: 22, text: 'TÜYO', size: "large" },
                { start: 0, end: 22, text: 'Her zaman yeni başladığın bir', size: "small" },
                { start: 0, end: 22, text: '"sıra"nın ilk ilmeğini işaretle', size: "small" },
            ],
        },
        {
            id: "0-8-2",
            videoId: "9EAdmVU1uEk",
            overlays: [],
        },
    ]
}

export const sira2: Section = {
    id: "0-9",
    name: "Sıra 2",
    shortVideos: [
        {
            // Bu video, 6'lı ve 8'li setler için değişmeli
            id: "0-9-0",
            videoId: "F5tyOIm9kNE",
            overlays: [
                { start: 0, end: 84, text: "HATA!", size: "large" },
                { start: 0, end: 84, text: "Lütfen iletişime geçin", size: "small" },
                { start: 0, end: 84, text: PHONE_NUMBER, size: "medium" },
            ],
        },
        {
            id: "0-9-1",
            videoId: "teoT_sLZMTY",
            overlays: [
                { start: 0, end: 300, text: "Adım 1.", size: "medium" },
                { start: 0, end: 300, text: "Sonraki deliğe bat", size: "medium" },
                { start: 0, end: 300, text: "Adım 2. Sık iğne yap", size: "medium" },
            ],
        },
        {
            id: "0-9-2",
            videoId: "OcbB-Ij66ig",
            overlays: [
                { start: 0, end: 300, text: "Adım 3.", size: "medium" },
                { start: 0, end: 300, text: "Aynı deliğe bat", size: "medium" },
                { start: 0, end: 300, text: "Adım 4. Sık iğne yap", size: "medium" },

            ],
        },
        {
            id: "0-9-3",
            videoId: "Ygqpr2P2Lek",
            overlays: [
            ],
        },
        {
            id: "0-9-4",
            videoId: "YsdKy0ImWZ8",
            overlays: [
                { start: 0, end: 300, text: "Adım 1. Sonraki deliğe bat", size: "medium" },
                { start: 0, end: 300, text: "Adım 2. Artırma yap", size: "medium" },
            ],
        },
        {
            id: "0-9-5",
            videoId: "DfG9xmB-0QM",
            overlays: [
                { start: 0, end: 84, text: "HATA!", size: "large" },
                { start: 0, end: 84, text: "Lütfen iletişime geçin", size: "small" },
                { start: 0, end: 84, text: PHONE_NUMBER, size: "medium" },
            ],
        },
        {
            // Bu video, 6'lı ve 8'li setler için değişmeli
            id: "0-9-6",
            videoId: "lKdVCnciniQ",
            overlays: [
                { start: 0, end: 84, text: "HATA!", size: "large" },
                { start: 0, end: 84, text: "Lütfen iletişime geçin", size: "small" },
                { start: 0, end: 84, text: PHONE_NUMBER, size: "medium" },
            ],
        },
    ]
}

export const sikIgneDorduncuSira: Section = {
    id: "1-2",
    name: "Sık İğne Dördüncü Sıra",
    shortVideos: [
        {
            id: "1-2-0",
            videoId: "videoId_placeholder",
            overlays: [
                { start: 0, end: 30, text: "Sık İğne 4. sıra", size: "large" },
            ],
        }
        // Additional content would be loaded from original file
    ]
}

export const fullSikIgne: Section = {
    id: "1-3",
    name: "Full Sık İğne",
    shortVideos: [
        {
            id: "1-3-0",
            videoId: "yA9X47uP1fE",
            overlays: [
                { start: 0, end: 999, text: "Full Sık İğne", size: "large" },
            ]
        },
        {
            id: "1-3-1",
            videoId: "RlqYzX0JYyY",
            overlays: []
        },
        {
            id: "1-3-2",
            videoId: "qAQCXKpG9pI",
            overlays: []
        }
        // Additional content would be loaded from original file
    ]
}

export const dogruTarafYanlisTaraf: Section = {
    id: "9-1",
    name: "Doğru Taraf Yanlış Taraf",
    shortVideos: [
        {
            id: "9-1-0",
            videoId: "dogruTaraf_videoId",
            overlays: [
                { start: 0, end: 999, text: "Doğru Taraf vs Yanlış Taraf", size: "large" },
            ]
        }
        // Additional content would be loaded from original file
    ]
}

export const eksiltme: Section = {
    id: "9-3",
    name: "Eksiltme",
    shortVideos: [
        {
            id: "9-3-0",
            videoId: "kqB-WPdJ2I4",
            overlays: [
                { start: 0, end: 999, text: "Eksiltme", size: "large" },
                { start: 0, end: 999, text: "Adım 1. Belirtecin olduğu deliğe bat.", size: "medium" },
                { start: 0, end: 999, text: "Tığda bir halka var.", size: "medium" },
            ]
        },
        {
            id: "9-3-1",
            videoId: "eJ6v15FfzK8",
            overlays: [
                { start: 0, end: 999, text: "Eksiltme", size: "large" },
                { start: 0, end: 999, text: "Adım 2. Sonraki deliğe bat.", size: "medium" },
                { start: 0, end: 999, text: "Tığında iki halka olmalı.", size: "medium" },
            ]
        },
        {
            id: "9-3-2",
            videoId: "6trCKOxvyMk",
            overlays: [
                { start: 0, end: 999, text: "Eksiltme", size: "large" },
                { start: 0, end: 999, text: "Adım 3. Tığ alttan.", size: "medium" },
                { start: 0, end: 999, text: "İpi tığdaki iki halkadan da geçir.", size: "medium" },
                { start: 0, end: 999, text: "Tığda tek halka kalmalı.", size: "medium" },
            ]
        },
        {
            id: "9-3-3",
            videoId: "ttxTRcwOVEA",
            overlays: [
                { start: 0, end: 999, text: "Eksiltme", size: "large" },
            ]
        }
    ]
}

export const elyafDoldur: Section = {
    id: "9-4",
    name: "Elyaf Doldur",
    shortVideos: [
        {
            id: "9-4-0",
            videoId: "DZZLSf05k90",
            overlays: [
                { start: 0, end: 300, text: "Elyaf Doldur", size: "large" },
            ]
        },
        {
            id: "9-4-1",
            videoId: "6UF74xJsuII",
            overlays: []
        }
    ]
}

export const hizliZincirHalka: Section = {
    // 9-0-0 RENK belirt! Uzaylı Corçta örneği var.
    // 9-0-3 SIK İĞNE SAYISI belirt! Uzayli Corçta örneği var. 
    id: "9-0",
    name: "Zincir Halka",
    shortVideos: [
        {
            id: "9-0-0",
            videoId: "EpJ9XTCH6vU",
            overlays: [
                { start: 0, end: 999, text: "Zincir Halka", size: "large" },
                { start: 0, end: 999, text: "Adım 1.", size: "medium" },
                { start: 0, end: 999, text: "Başlangıç düğümü yap", size: "medium" },
            ]
        },
        {
            id: "9-0-1",
            videoId: "kiCs5-oQ0FY",
            overlays: [
                { start: 0, end: 999, text: "Adım 2. Bir zincir yap", size: "medium" },
                { start: 0, end: 999, text: "Adım 3. Belirteç tak", size: "medium" },
            ]
        },
        {
            id: "9-0-2",
            videoId: "vs0ndHUO2FU",
            overlays: [
                { start: 0, end: 999, text: "Adım 4.", size: "medium" },
                { start: 0, end: 999, text: "Bir zincir daha yap", size: "medium" },
            ]
        },
        {
            id: "9-0-3",
            videoId: "vqUN9VywDO4",
            overlays: [
                { start: 0, end: 999, text: "Adım 5.", size: "medium" },
                { start: 0, end: 999, text: "İlk belirtece X sık iğne yap", size: "medium" },
                { start: 0, end: 999, text: "Bunu görüyorsan birşeyler yanlış.", size: "medium" },
                { start: 0, end: 999, text: `Lütfen ara: ${PHONE_NUMBER}`, size: "medium" },
            ]
        },
        {
            id: "9-0-4",
            videoId: "XxnbSB0068g",
            overlays: [
                { start: 0, end: 64, text: "İlk taktığın belirteci çıkar ve geç", size: "small" },
            ]
        }
    ]
}

export const govdeKapat: Section = {
    id: "9-5",
    name: "Gövdeyi Kapat",
    shortVideos: [
        {
            id: "9-5-0",
            videoId: "nPNawe3jYrQ",
            overlays: [
                { start: 0, end: 999, text: "Gövdeyi Kapat", size: "large" },
            ],
        },
        {
            id: "9-5-1",
            videoId: "lFlUxL4q7tk",
            overlays: [],
        },
        {
            id: "9-5-2",
            videoId: "v95VA6x9P5k",
            overlays: [],
        },
        {
            id: "9-5-3",
            videoId: "TpLtHLHO9o4",
            overlays: [],
        },
        {
            id: "9-5-4",
            videoId: "06l0M5JCJVc",
            overlays: [],
        }
    ]
}

export const ikiliTirabzan: Section = {
    id: "9-6",
    name: "İkili Tirabzan",
    shortVideos: [
        {
            id: "9-6-0",
            videoId: "pb1HkzfWNJ8",
            overlays: [
                { start: 0, end: 999, text: "İkili Trabzan (dc)", size: "large" },
                { start: 0, end: 999, text: "Adım 1. Tığ Alttan", size: "medium" },
                { start: 0, end: 999, text: "Adım 2. Bat", size: "medium" },
                { start: 0, end: 999, text: "Adım 3. İlk halkadan çek", size: "medium" },
            ]
        },
        {
            id: "9-6-1",
            videoId: "HRkWjC1Nz3Q",
            overlays: [
                { start: 0, end: 999, text: "Adım 4. Tığ alttan", size: "medium" },
                { start: 0, end: 999, text: "Adım 5. İki halkadan çek", size: "medium" },
            ]
        },
        {
            id: "9-6-2",
            videoId: "D6qIajTzqdk",
            overlays: [
                { start: 0, end: 999, text: "Adım 6. Tığ alttan", size: "medium" },
                { start: 0, end: 999, text: "Adım 7. İki halkadan da çek", size: "medium" },
            ]
        }
    ]
}

export const kaydirma: Section = {
    id: "9-7",
    name: "Kaydırma",
    shortVideos: [
        {
            id: "9-7-0",
            videoId: "lVyX9IR1fGU",
            overlays: [
                { start: 0, end: 999, text: "Kaydırma", size: "large" },
                { start: 0, end: 999, text: "Adım 1. Bat", size: "medium" },
                { start: 0, end: 999, text: "Adım 2. Tığ alttan", size: "medium" },
                { start: 0, end: 999, text: "Adım 3. İki halkadan da çek", size: "medium" },
            ]
        },
    ]
}

export const ikiliTirabzanArtirması: Section = {
    id: "9-8",
    name: "İkili Tirabzan Artırması",
    shortVideos: [
        {
            id: "9-8-0",
            videoId: "7EgNMTnNaZw",
            overlays: [
                { start: 0, end: 999, text: "İkili Trabzan", size: "large" },
                { start: 0, end: 999, text: "Artırması", size: "large" },
                { start: 0, end: 999, text: "Adım 1. İkili trabzan yap", size: "medium" },
            ]
        },
        {
            id: "9-8-1",
            videoId: "nZNLw8LZfRA",
            overlays: [
                { start: 0, end: 999, text: "Adım 2. Aynı deliğe bat", size: "medium" },
                { start: 0, end: 999, text: "Adım 3. İkili trabzan yap", size: "medium" },
            ]
        }
    ]
} 