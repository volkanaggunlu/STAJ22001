import { PHONE_NUMBER } from "@/lib/client-constants"

export type Overlay = {
    start: number,
    end: number,
    text: string,
    size: string,
}

export type ShortVideo = {
    id: string,
    videoId: string,
    overlays: Array<Overlay>,
    counter?: { start: number, targets: { round?: number, score: number }[], reset?: boolean },
    final?: boolean,
}

export type Section = {
    id: string,
    name: string,
    shortVideos: Array<ShortVideo>
}

export type Topic = {
    name: string,
    sections: Array<Section>
}

export type Lesson = {
    topics: Array<Topic>,
    link: string,
    ytLink: string,
}

const overview: Section = {
    id: "0-0",
    name: "Önizleme",
    shortVideos: [
        {
            id: "0-0-0",
            videoId: "filler",
            overlays: []
        },
        {
            id: "0-0-1",
            videoId: "j8IL5RXwl_w",
            overlays: []
        },
        {
            id: "0-0-2",
            videoId: "EnJ8TbOln2Y",
            overlays: []
        }
    ]
}

const halkaBaslangici: Section = {
    id: "0-1",
    name: "Halka Başlangıcı",
    shortVideos: [
        {
            // SONUNDA BAŞLANGIÇ İPİNİN RENGİ BELİRTİLMELİ
            id: "0-1-0",
            videoId: "IyIuHudparo",
            overlays: [
                { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
                { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
                { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
                { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
                { start: 0, end: 58, text: "Renk girilmemiş. İletişime geç!", size: "small" } // KONTROL NOKTASI
            ]
        },
        {
            id: "0-1-1",
            videoId: "2__enaWk9xk",
            overlays: [
                { start: 0, end: 43, text: "Adım 1.", size: "large" },
                { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
                { start: 0, end: 43, text: "Renk girilmemiş. İletişime geç! 543 361 3673", size: "small" } // KONTROL NOKTASI
            ]
        }
    ]
}

const tigVeIpTutmak: Section = {
    id: "0-2",
    name: "Tığ ve İp Tutmak",
    shortVideos: [
        {
            id: "0-2-0",
            videoId: "dJDbWROWwMw",
            overlays: [
                { start: 0, end: 5, text: "Tığ ve ip tut", size: "large" },
            ],
        },
        {
            id: "0-2-1",
            videoId: "FaTjaVWBsM8",
            overlays: []
        },
        {
            id: "0-2-2",
            videoId: "T45AiXrROeE",
            overlays: []
        }
    ]
}

const zincir: Section = {
    id: "0-3",
    name: "Zincir",
    shortVideos: [
        {
            id: "0-3-0",
            videoId: "fXAH4PYdslo",
            overlays: [
                { start: 0, end: 5, text: '"Zincir" tekniği', size: "large" },
            ],
        },
        {
            id: "0-3-1",
            videoId: "8v4yrhUqC70",
            overlays: [
                { start: 0, end: 39, text: "Adım 1.", size: "medium" },
                { start: 0, end: 39, text: "Tığ alttan", size: "medium" },
            ],
        },
        {
            id: "0-3-2",
            videoId: "OsQfAgcsFEA",
            overlays: [
                { start: 0, end: 90, text: "Adım 2.", size: "medium" },
                { start: 0, end: 90, text: "İpi tığındaki halkadan geçir", size: "medium" },
            ],
        },
        {
            id: "0-3-3",
            videoId: "ODJnmV8uXHs",
            overlays: [
                { start: 0, end: 78, text: "Oluşturduğun ilmeğe belirteç tak", size: "medium" },
            ],
        },
        {
            id: "0-3-4",
            videoId: "U-VWwp_TxFk",
            overlays: [
                { start: 39, end: 78, text: "1. Parçayı ve tığı zıt yönlere çek", size: "small" },
                { start: 46, end: 78, text: "2. Kanca düğüme baksın", size: "small" },
                { start: 53, end: 78, text: "3. Halkaya yaklaştıkça kancaya açı ver", size: "small" },
            ]
        }
    ]
}

const sikIgne: Section = {
    id: "0-4",
    name: "Sık İğne",
    shortVideos: [
        {
            id: "0-4-0",
            videoId: "0Y-4veQkU9Y",
            overlays: [
                { start: 0, end: 20, text: "Sık İğne", size: "small" },
            ]
        },
        {
            id: "0-4-1",
            videoId: "sM9eKONW20o",
            overlays: [
                { start: 0, end: 49, text: "Adım 1.", size: "medium" },
                { start: 0, end: 49, text: "Belirteçin bulunduğu deliğe bat", size: "medium" },
            ]
        },
        {
            id: "0-4-2",
            videoId: "wTrfNGDGbqQ",
            overlays: [
                { start: 0, end: 50, text: "Adım 2. Tığ alttan", size: "medium" },
                { start: 16, end: 50, text: "Adım 3. İlk delikten geçir", size: "medium" },
            ]
        },
        {
            id: "0-4-3",
            videoId: "-8GHweoy4i8",
            overlays: [
                { start: 0, end: 36, text: "Adım 5.", size: "medium" },
                { start: 0, end: 36, text: "Tığda 2 halka olmalı", size: "medium" },
            ]
        },
        {
            id: "0-4-4",
            videoId: "N_hjG-SjfyM",
            overlays: [
                { start: 0, end: 55, text: "Adım 6.", size: "medium" },
                { start: 0, end: 55, text: "İpi iki halkadan da geçir", size: "medium" },
            ]
        },
        {
            id: "0-4-5",
            videoId: "PR8_SgzDVXA",
            overlays: [
                { start: 0, end: 75, text: "Belirteç tak", size: "large" },
            ]
        },
    ]
}

const halkaninKalani: Section = {
    id: "0-5",
    name: "Halkanın Kalanı",
    shortVideos: [
        {
            id: "0-5-0",
            videoId: "kKtGi6_Ekd8",
            overlays: [
                { start: 0, end: 31, text: "Sayı Girilmemiş. İletişime geçin", size: "medium" },
                { start: 0, end: 31, text: PHONE_NUMBER, size: "medium" },
            ],
        },
        {
            id: "0-5-1",
            videoId: "EzD1prVP4YU",
            overlays: [
                { start: 0, end: 103, text: "Adım 1. Merkez deliğe bat", size: "small" },
                { start: 30, end: 103, text: "Adım 2. Tığ alttan", size: "small" },
                { start: 48, end: 103, text: "Adım 3. İpi ilk delikten çıkar", size: "small" },
                { start: 64, end: 103, text: "Adım 4. Tığ alttan", size: "small" },
                { start: 72, end: 103, text: "Adım 5. İpi iki delikten de çıkar", size: "small" },
            ],
        },
        {
            id: "0-5-2",
            videoId: "f0gS2SeCutI",
            overlays: [
                { start: 0, end: 95, text: "Adım 1. Merkez deliğe bat", size: "small" },
                { start: 28, end: 95, text: "Adım 2. Tığ alttan", size: "small" },
                { start: 38, end: 95, text: "Adım 3. İpi ilk delikten çıkar", size: "small" },
                { start: 64, end: 95, text: "Adım 4. Tığ alttan", size: "small" },
                { start: 72, end: 95, text: "Adım 5. İpi iki delikten de çıkar", size: "small" },
            ],
        },
        {
            id: "0-5-3",
            videoId: "izzuNgBotbA",
            overlays: [
                { start: 0, end: 30, text: "HATA!", size: "large" },
                { start: 0, end: 30, text: "Lütfen iletişime geç!", size: "small" },
                { start: 0, end: 30, text: PHONE_NUMBER, size: "medium" },
            ],
        },
        {
            id: "0-5-4",
            videoId: "bRJDmloL190",
            overlays: [
                { start: 0, end: 30, text: "HATA!", size: "large" },
                { start: 0, end: 30, text: "Lütfen iletişime geç!", size: "small" },
                { start: 0, end: 30, text: PHONE_NUMBER, size: "medium" },
            ],
        },
        {
            id: "0-5-5",
            videoId: "eyrIa1jseYI",
            overlays: [
                { start: 0, end: 64, text: "İlk taktığın belirteci çıkar", size: "medium" },
            ],
        }
    ]
}

const altiliHalkaninKalani: Section = {
    id: "0-5",
    name: "Halkanın Kalanı",
    shortVideos: [
        {
            id: "0-5-0",
            videoId: "kKtGi6_Ekd8",
            overlays: [
                { start: 22, end: 31, text: "Toplam 6 sık iğne yapacağız.", size: "medium" },
                { start: 22, end: 31, text: "1'i bitti, 5 sık iğne daha!", size: "medium" },
            ],
        },
        ...halkaninKalani.shortVideos.slice(1, 3),
        {
            id: "0-5-3",
            videoId: "izzuNgBotbA",
            overlays: [
                { start: 0, end: 20, text: "Sıra sende!", size: "large" },
                { start: 10, end: 20, text: "Sayacı saklayabilirsin", size: "small" },
                { start: 20, end: 30, text: "Dikkat!", size: "large" },
                { start: 20, end: 30, text: "Sayfa kapanırsa sayaç sıfırlanabilir!", size: "small" },
            ],
            counter: { start: 3, targets: [{ score: 6 }] },
        },
        {
            id: "0-5-4",
            videoId: "bRJDmloL190",
            overlays: [
                { start: 10, end: 30, text: "Bizimki ortadaki!", size: "large" },
            ],
        },
        ...halkaninKalani.shortVideos.slice(5),
    ]
}

const sekizliHalkaninKalani: Section = {
    id: "0-5",
    name: "Halkanın Kalanı",
    shortVideos: [
        {
            id: "0-5-0",
            videoId: "kKtGi6_Ekd8",
            overlays: [
                { start: 22, end: 31, text: "Toplam 8 sık iğne yapacağız.", size: "medium" },
                { start: 22, end: 31, text: "1'i bitti, 7 sık iğne daha!", size: "medium" },
            ],
        },
        ...halkaninKalani.shortVideos.slice(1, 3),
        {
            id: "0-5-3",
            videoId: "izzuNgBotbA",
            overlays: [
                { start: 0, end: 20, text: "Sıra sende!", size: "large" },
                { start: 10, end: 20, text: "Sayacı saklayabilirsin", size: "small" },
                { start: 20, end: 30, text: "Dikkat!", size: "large" },
                { start: 20, end: 30, text: "Sayfa kapanırsa sayaç sıfırlanabilir!", size: "small" },
            ],
            counter: { start: 3, targets: [{ score: 8 }] },
        },
        {
            id: "0-5-4",
            videoId: "bRJDmloL190",
            overlays: [
                { start: 10, end: 30, text: "Bizimki sağdaki!", size: "large" },
            ],
        },
        ...halkaninKalani.shortVideos.slice(5),
    ]
}

const artirma: Section = {
    id: "0-6",
    name: "Artırma",
    shortVideos: [
        {
            id: "0-6-0",
            videoId: "43Kv4Z3o51Y",
            overlays: [
                { start: 0, end: 30, text: "Artırma", size: "large" },
            ],
        },
        {
            id: "0-6-1",
            videoId: "bNJTmpf2NBg",
            overlays: [
                { start: 0, end: 44, text: "Adım 1.", size: "medium" },
                { start: 0, end: 44, text: "Örgü pozisyonuna gir", size: "medium" },
            ],
        },
        {
            id: "0-6-2",
            videoId: "RwPLBtX2Ahw",
            overlays: [
                { start: 0, end: 30, text: "Adım 2.", size: "medium" },
                { start: 0, end: 30, text: "Belirtecin bulunduğu deliğe bat?", size: "medium" },
            ],
        },
        {
            id: "0-6-3",
            videoId: "g0ocdhmVRkk",
            overlays: [
                { start: 0, end: 15, text: "Adım 2.", size: "medium" },
                { start: 0, end: 15, text: "Belirtecin bulunduğu deliğe bat", size: "medium" },
                { start: 15, end: 65, text: "Adım 3. Tığ alttan", size: "small" },
                { start: 36, end: 65, text: "Adım 4. İlk delikten geçir", size: "small" },
                { start: 50, end: 65, text: "Adım 5. Tığda iki halka olmalı", size: "small" },
                { start: 65, end: 130, text: "Adım 6. İpi iki halkadan da geçir", size: "medium" },
                { start: 70, end: 130, text: "1- Tığ ve örgüyü zıt yönlere çek", size: "small" },
                { start: 85, end: 130, text: "2- Kanca düğüme (örgüye) baksın", size: "small" },
                { start: 107, end: 130, text: "3- Halkaya yaklaştıkça tığa açı ver", size: "small" },
            ],
        },
        {
            id: "0-6-4",
            videoId: "hE2X_nXyVzE",
            overlays: [
                { start: 0, end: 30, text: "Adım 7.", size: "medium" },
                { start: 0, end: 30, text: "Aynı deliğe bat", size: "medium" },
                { start: 0, end: 30, text: "(belirteçli delik)", size: "small" },
                { start: 36, end: 65, text: "Adım 8. Tığ alttan", size: "medium" },
                { start: 45, end: 65, text: "Adım 9. İpi tek delikten geçir", size: "medium" },
                { start: 70, end: 82, text: "Adım 10. Tığ alttan", size: "medium" },
                { start: 90, end: 115, text: "Adım 11.", size: "medium" },
                { start: 90, end: 115, text: "İpi iki delikten de geçir", size: "medium" },
            ],
        },
    ]
}

const belirtecTasima: Section = {
    id: "0-7",
    name: "Belirteç Taşıma",
    shortVideos: [
        {
            id: "0-7-0",
            videoId: "O6BV9UAHrT8",
            overlays: [
                { start: 0, end: 22, text: "Belirteci taşı", size: "large" },
            ],
        },
        {
            id: "0-7-1",
            videoId: "g494Vg4wjLc",
            overlays: [
                { start: 0, end: 42, text: "İPUCU", size: "large" },
                { start: 0, end: 42, text: 'Her zaman yaptığın "sıranın" ilk ilmeğini', size: "small" },
                { start: 0, end: 42, text: 'belirteç kullanarak işaretle.', size: "small" },
                { start: 8, end: 42, text: '"Sıra" = İlmeklerden yapılmış tam bir yuvarlak', size: "small" },
            ],
        },
        {
            id: "0-7-2",
            videoId: "Sp0oAZ0PgIg",
            overlays: [],
        },
    ]
}

const ikinciArtirma: Section = {
    id: "0-8",
    name: "İkinci Artırma",
    shortVideos: [
        {
            id: "0-8-0",
            videoId: "tCjdhmEbA3o",
            overlays: [
                { start: 0, end: 32, text: 'İkinci "artırma"', size: "large" },
            ],
        },
        {
            id: "0-8-1",
            videoId: "y3ylEXWYizg",
            overlays: [
                { start: 0, end: 113, text: 'Adım 1.', size: "medium" },
                { start: 0, end: 113, text: 'Batacağımız yeri bulalım', size: "medium" },
            ],
        },
        {
            id: "0-8-2",
            videoId: "TGY6rzphtb4",
            overlays: [
                { start: 0, end: 120, text: 'Adım 2.', size: "medium" },
                { start: 0, end: 120, text: 'Artırmanın birinci sık iğnesi', size: "medium" },
            ],
        },
        {
            id: "0-8-3",
            videoId: "tW91J8aoFhc",
            overlays: [
                { start: 0, end: 113, text: 'Adım 3. Aynı deliğe bat', size: "medium" },
                { start: 54, end: 113, text: 'Adım 4.', size: "medium" },
                { start: 54, end: 113, text: 'Artırmaın ikinci sık iğnesi', size: "medium" },
            ],
        },
        {
            id: "0-8-4",
            videoId: "gLfPL9AtcFI",
            overlays: [

            ],
        },
    ]
}

const sira2: Section = {
    id: "0-9",
    name: "Sıra 2",
    shortVideos: [
        {
            id: "0-9-0",
            videoId: "sA2yIhwinbA",
            overlays: [
                { start: 0, end: 84, text: "HATA!", size: "large" },
                { start: 0, end: 84, text: "Lütfen iletişime geçin", size: "small" },
                { start: 0, end: 84, text: PHONE_NUMBER, size: "medium" },
            ],
        },
        {
            id: "0-9-1",
            videoId: "jPLVbx84KjI",
            overlays: [
                { start: 0, end: 32, text: "Adım 1.", size: "medium" },
                { start: 0, end: 32, text: "Sonraki deliği bul", size: "medium" },
            ],
        },
        {
            id: "0-9-2",
            videoId: "eNDNOO3BZAE",
            overlays: [
                { start: 0, end: 21, text: "Adım 2.", size: "medium" },
                { start: 0, end: 21, text: "Sonraki deliğe bat", size: "medium" },
            ],
        },
        {
            id: "0-9-3",
            videoId: "0PtGlMWn9Ns",
            overlays: [
                { start: 0, end: 27, text: "Adım 3.", size: "medium" },
                { start: 0, end: 27, text: "Artırmanın birinci sık iğnesi", size: "medium" },
            ],
        },
        {
            id: "0-9-4",
            videoId: "zcEQA0TRlZo",
            overlays: [
                { start: 0, end: 41, text: "Adım 4. Aynı deliğe bat", size: "medium" },
            ],
        },
        {
            id: "0-9-5",
            videoId: "5B0ZCjkeDrQ",
            overlays: [
                { start: 0, end: 25, text: "Adım 5.", size: "medium" },
                { start: 0, end: 25, text: "Artırmanın ikinci sık iğnesi", size: "medium" },
            ],
        },
        {
            id: "0-9-6",
            videoId: "LcywjGUVaIA",
            overlays: [

            ],
        },
        {
            id: "0-9-7",
            videoId: "IjxuCnKNjBg",
            overlays: [
                { start: 0, end: 84, text: "HATA!", size: "large" },
                { start: 0, end: 84, text: "Lütfen iletişime geçin", size: "small" },
                { start: 0, end: 84, text: PHONE_NUMBER, size: "medium" },
            ],
        },
        {
            id: "0-9-8",
            videoId: "ccJuX46te6M",
            overlays: [
                { start: 0, end: 84, text: "HATA!", size: "large" },
                { start: 0, end: 84, text: "Lütfen iletişime geçin", size: "small" },
                { start: 0, end: 84, text: PHONE_NUMBER, size: "medium" },
            ],
        },
    ]
}

const altiliSira2: Section = {
    id: "0-9",
    name: "Sıra 2",
    shortVideos: [
        {
            id: "0-9-0",
            videoId: "sA2yIhwinbA",
            overlays: [
                { start: 0, end: 84, text: "Sıra 2'yi tamamlayalım", size: "large" },
                { start: 15, end: 42, text: "Senin setinin halkası 6'lı", size: "medium" },
                { start: 20, end: 42, text: "4 artırma daha yapacaksın", size: "medium" },
                { start: 45, end: 84, text: "Senin 6lı olduğu için:", size: "medium" },
                { start: 45, end: 84, text: "Sıra 2 = 6 artırma", size: "medium" },
                { start: 52, end: 84, text: "= 12 V (ilmek)", size: "medium" },
            ],
        },
        ...sira2.shortVideos.slice(1, 7),
        {
            id: "0-9-7",
            videoId: "IjxuCnKNjBg",
            overlays: [],
            counter: { start: 6, targets: [{ score: 12 }] }
        },
        {
            id: "0-9-8",
            videoId: "ccJuX46te6M",
            overlays: [
                { start: 22, end: 40, text: "Senin halkan 6'lı olduğundan", size: "small" },
                { start: 22, end: 40, text: "Sıra 2 bitince örgünde 12 V (ilmek) olmalı", size: "small" },
            ],
        },
    ]
}

const sekizliSira2: Section = {
    id: "0-9",
    name: "Sıra 2",
    shortVideos: [
        {
            id: "0-9-0",
            videoId: "sA2yIhwinbA",
            overlays: [
                { start: 0, end: 84, text: "Sıra 2'yi tamamlayalım", size: "large" },
                { start: 15, end: 42, text: "Senin setinin halkası 8'li", size: "medium" },
                { start: 20, end: 42, text: "6 artırma daha yapacaksın", size: "medium" },
                { start: 45, end: 80, text: "Sıra 2 = 8 artırma", size: "medium" },
                { start: 52, end: 84, text: "= 16 V (ilmek)", size: "medium" },
            ],
        },
        ...sira2.shortVideos.slice(1, 7),
        {
            id: "0-9-7",
            videoId: "IjxuCnKNjBg",
            overlays: [],
            counter: { start: 6, targets: [{ score: 16 }] }
        },
        {
            id: "0-9-8",
            videoId: "ccJuX46te6M",
            overlays: [
                { start: 22, end: 40, text: "Senin halkan 8'li olduğundan", size: "small" },
                { start: 22, end: 40, text: "Sıra 2 bitince örgünde 16 V (ilmek) olmalı", size: "small" },
            ],
        },
    ]
}

// Tarif okuma Pattern reading
const altiliTarifOkuma: Section = {
    id: "0-10",
    name: "Tarif Okuma",
    shortVideos: [
        {
            id: "0-10-0",
            videoId: "7f93cYRjx3o",
            overlays: [
                { start: 0, end: 60, text: "Temel tarifleri okumak", size: "large" },
                { start: 16, end: 25, text: "Sıra 1: 6 sk ile zincir/sihirli halka", size: "small" },
            ]
        },
        {
            id: "0-10-1",
            videoId: "LUXpC_VkQzw",
            overlays: []
        },
        {
            id: "0-10-2",
            videoId: "C_yLBaYBquk",
            overlays: []
        }
    ]
}

const altiliParantezliTarifOkuma: Section = {
    id: "0-11",
    name: "Parantezli Tarif Okuma",
    shortVideos: [
        {
            id: "0-11-0",
            videoId: "MttPE2KCDyU",
            overlays: []
        },
        {
            id: "0-11-1",
            videoId: "xhwi_xSHKkA",
            overlays: []
        },
        {
            id: "0-11-2",
            videoId: "oZqp-ksx_I8",
            overlays: []
        },
        {
            id: "0-11-3",
            videoId: "314SgDPXNWc",
            overlays: []
        },
    ]
}


const sekizliTarifOkuma: Section = {
    id: "0-10",
    name: "Tarif Okuma",
    shortVideos: [
        {
            id: "0-10-0",
            videoId: "HXneiAqAXco",
            overlays: [
                { start: 0, end: 60, text: "Temel tarifleri okumak", size: "large" },
                { start: 16, end: 25, text: "Sıra 1: 8 sk ile zincir/sihirli halka", size: "small" },
            ]
        },
        {
            id: "0-10-1",
            videoId: "FYjjA3UxEBo",
            overlays: []
        },
        {
            id: "0-10-2",
            videoId: "DDy8A8vIdK0",
            overlays: []
        }
    ]
}

const sekizliParantezliTarifOkuma: Section = {
    id: "0-11",
    name: "Parantezli Tarif Okuma",
    shortVideos: [
        {
            id: "0-11-0",
            videoId: "V2c9bmQpHt4",
            overlays: []
        },
        {
            id: "0-11-1",
            videoId: "a7xzm3u5C8U",
            overlays: []
        },
        {
            id: "0-11-2",
            videoId: "baksk7DMcL8",
            overlays: []
        }
    ]
}

const altiliSira3: Section = {
    id: "1-0",
    name: "Sıra 3",
    shortVideos: [
        {
            id: "1-0-0",
            videoId: "DqzgAqKTOg4",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-1",
            videoId: "-HQ7MpYs-sQ",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "large" },
                { start: 2, end: 12, text: '"sık iğne" = sk', size: "small" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-2",
            videoId: "Pegxx-eR3NU",
            overlays: [],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-3",
            videoId: "wOAw88M9Dso",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-4",
            videoId: "S3i6bmQxvVQ",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-5",
            videoId: "gFxQOEXisWs",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "large" },

            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-6",
            videoId: "mdplIqxlS5g",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-7",
            videoId: "s3aocqOvLgE",
            overlays: [
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-8",
            videoId: "Fdt5ut7hoPA",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-9",
            videoId: "WuoHJWslT5s",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-10",
            videoId: "m-8736-z7uU",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 6 (18)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
    ]
}

const sekizliSira3: Section = {
    id: "1-0",
    name: "Sıra 3",
    shortVideos: [
        {
            id: "1-0-0",
            videoId: "DqzgAqKTOg4",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 8 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-1",
            videoId: "-HQ7MpYs-sQ",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 8 (24)", size: "large" },
                { start: 2, end: 12, text: '"sık iğne" = sk', size: "small" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-2",
            videoId: "Pegxx-eR3NU",
            overlays: [],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-3",
            videoId: "wOAw88M9Dso",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 8 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-4",
            videoId: "S3i6bmQxvVQ",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 8 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-5",
            videoId: "gFxQOEXisWs",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 8 (24)", size: "large" },

            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-6",
            videoId: "mdplIqxlS5g",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 8 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-7",
            videoId: "s3aocqOvLgE",
            overlays: [
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-8",
            videoId: "Fdt5ut7hoPA",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 8 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-9",
            videoId: "WuoHJWslT5s",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 8 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-0-10",
            videoId: "m-8736-z7uU",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3. [sk, art] x 8 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
    ]
}

const artirmaliAltiliDorduncuSira: Section = {
    id: "1-1",
    name: "Sıra 4",
    shortVideos: [
        {
            id: "1-1-0",
            videoId: "R1jolKDcxq8",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "large" },
                { start: 12, end: 300, text: "1- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "2- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "3- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "4- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "5- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "6- sk, sk, art", size: "small" },
            ]
        },
        {
            id: "1-1-1",
            videoId: "FXbpYsktm64",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "large" },
                { start: 2, end: 300, text: '"2 sk" ile "art" aynı şey değil!', size: "small" },
                { start: 8, end: 300, text: '"2 sk" = A deliğine 1 sk, sonra B deliğine 1 sk', size: "small" },
                { start: 17, end: 300, text: '"art" = aynı deliğe 2 sk', size: "small" },
            ]
        },
        {
            id: "1-1-2",
            videoId: "YXmXH7PyutQ",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-1-3",
            videoId: "Eefy5UAK4p8",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-1-4",
            videoId: "Cb47ARC73cw",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-1-5",
            videoId: "Nmbv386Dde8",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-1-6",
            videoId: "KJVMJS11nfk",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "large" },
                { start: 2, end: 300, text: "✅ 1- sk, sk, art", size: "medium" },
                { start: 6, end: 300, text: "2- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "3- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "4- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "5- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "6- sk, sk, art", size: "small" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
        {
            id: "1-1-7",
            videoId: "MTF1acsP-hk",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 6 (24)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 24 }] }
        },
    ]
}

const artirmaliSekizliDorduncuSira: Section = {
    id: "1-1",
    name: "Sıra 4",
    shortVideos: [
        {
            id: "1-1-0",
            videoId: "R1jolKDcxq8",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 8 (32)", size: "large" },
                { start: 12, end: 300, text: "1- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "2- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "3- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "4- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "5- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "6- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "7- sk, sk, art", size: "small" },
                { start: 12, end: 300, text: "8- sk, sk, art", size: "small" },
            ]
        },
        {
            id: "1-1-1",
            videoId: "FXbpYsktm64",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 8 (32)", size: "large" },
                { start: 2, end: 300, text: '"2 sk" ile "art" aynı şey değil!', size: "small" },
                { start: 8, end: 300, text: '"2 sk" = A deliğine 1 sk, sonra B deliğine 1 sk', size: "small" },
                { start: 17, end: 300, text: '"art" = aynı deliğe 2 sk', size: "small" },
            ]
        },
        {
            id: "1-1-2",
            videoId: "YXmXH7PyutQ",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 8 (32)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 32 }] }
        },
        {
            id: "1-1-3",
            videoId: "Eefy5UAK4p8",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 8 (32)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 32 }] }
        },
        {
            id: "1-1-4",
            videoId: "Cb47ARC73cw",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 8 (32)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 32 }] }
        },
        {
            id: "1-1-5",
            videoId: "Nmbv386Dde8",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 8 (32)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 32 }] }
        },
        {
            id: "1-1-6",
            videoId: "KJVMJS11nfk",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 8 (32)", size: "large" },
                { start: 2, end: 300, text: "✅ 1- sk, sk, art", size: "medium" },
                { start: 6, end: 300, text: "2- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "3- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "4- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "5- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "6- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "7- sk, sk, art", size: "small" },
                { start: 6, end: 300, text: "8- sk, sk, art", size: "small" },
            ],
            counter: { start: 0, targets: [{ score: 32 }] }
        },
        {
            id: "1-1-7",
            videoId: "MTF1acsP-hk",
            overlays: [
                { start: 0, end: 300, text: "Sıra 4. [2 sk, art] x 8 (32)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 32 }] }
        },
    ]
}

const sikIgneDorduncuSira: Section = {
    id: "1-1",
    name: "Sıra 4",
    shortVideos: [
        {
            id: "1-1-0",
            videoId: "A6G8lqgLK-8",
            overlays: []
        }
    ]
}

const fullSıkIgne: Section = {
    id: "9-1",
    name: "Sık İğne",
    shortVideos: [
        {
            id: "9-1-0",
            videoId: "9vUBgOlv0sE",
            overlays: []
        },
        {
            id: "9-1-1",
            videoId: "cqmbMv4e5xw",
            overlays: []
        },
        {
            id: "9-1-2",
            videoId: "b6lVRX2LZ6o",
            overlays: []
        },
        {
            id: "9-1-3",
            videoId: "2csjB729gsg",
            overlays: []
        }
    ]
}

const dogruTarafYanlisTaraf: Section = {
    id: "9-2",
    name: "Doğru Taraf Yanlış Taraf",
    shortVideos: [
        {
            id: "9-2-0",
            videoId: "TsnV3mBfkJs",
            overlays: []
        },
        {
            id: "9-2-1",
            videoId: "miWaeAARolw",
            overlays: []
        },
        {
            id: "9-2-2",
            videoId: "N8BtpWLeI7U",
            overlays: []
        },
        {
            id: "9-2-3",
            videoId: "vNEY7D2biJA",
            overlays: []
        },
        {
            id: "9-2-4",
            videoId: "iDqKP4Xp65M",
            overlays: []
        }
    ]
}

const altiliTemeller: Topic = {
    name: "Temeller",
    sections: [
        overview,
        halkaBaslangici,
        tigVeIpTutmak,
        zincir,
        sikIgne,
        altiliHalkaninKalani,
        artirma,
        belirtecTasima,
        ikinciArtirma,
        altiliSira2,
        altiliTarifOkuma,
        altiliParantezliTarifOkuma,
    ]
}

const sekizliTemeller: Topic = {
    name: "Temeller",
    sections: [
        overview,
        halkaBaslangici,
        tigVeIpTutmak,
        zincir,
        sikIgne,
        sekizliHalkaninKalani,
        artirma,
        belirtecTasima,
        ikinciArtirma,
        sekizliSira2,
        sekizliTarifOkuma,
        sekizliParantezliTarifOkuma,
    ]
}

// GITGITCAN GITGITCAN GITGITCAN GITGITCAN GITGITCAN GITGITCAN GITGITCAN GITGITCAN GITGITCAN GITGITCAN GITGITCAN 
const gitgitcanOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}
const gitgitcanHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: krem", size: "small" } // KONTROL NOKTASI
    ]
}
const gitgitcanHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: KREM", size: "medium" },
    ]
}
export const gitgitcan: Lesson = {
    link: "c62863",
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
                        gitgitcanHalkaBaslangici,
                        gitgitcanHalkaBaslangici2,
                    ]
                },
                ...altiliTemeller.sections.slice(2),
            ],
        },
        {
            name: "Sıra Sende",
            sections: [
                altiliSira3,
            ]
        },
        {
            name: "Uzun Video",
            sections: [
                {
                    id: "2-0",
                    name: "Gıtgıtcan",
                    shortVideos: [
                        {
                            id: "2-0-0",
                            videoId: "filler",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}


// UZAYLI CORCİNA UZAYLI CORCİNA UZAYLI CORCİNA UZAYLI CORCİNA UZAYLI CORCİNA UZAYLI CORCİNA UZAYLI CORCİNA UZAYLI CORCİNA 
const uzayliCorcinaOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}
const uzayliCorcinaHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: pembe", size: "small" } // KONTROL NOKTASI
    ]
}
const uzayliCorcinaHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: PEMBE", size: "medium" },
    ]
}
export const uzayliCorcina: Lesson = {
    link: "uz7465",
    ytLink: "https://youtu.be/URpK80bg1hI?feature=shared&t=743",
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
                        uzayliCorcinaHalkaBaslangici,
                        uzayliCorcinaHalkaBaslangici2,
                    ]
                },
                ...altiliTemeller.sections.slice(2),
            ],
        },
        {
            name: "Sıra Sende",
            sections: [
                altiliSira3,
            ]
        },
        {
            name: "Uzun Video",
            sections: [
                {
                    id: "2-0",
                    name: "Uzaylı Corcina",
                    shortVideos: [
                        {
                            id: "2-0-0",
                            videoId: "filler",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}


// AHTAPOT AYHAN AHTAPOT AYHAN AHTAPOT AYHAN AHTAPOT AYHAN AHTAPOT AYHAN AHTAPOT AYHAN AHTAPOT AYHAN AHTAPOT AYHAN AHTAPOT AYHAN AHTAPOT AYHAN AHTAPOT AYHAN 
const ahtapotAyhanOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}
const ahtapotAyhanHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: lila", size: "small" } // KONTROL NOKTASI
    ]
}
const ahtapotAyhanHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: LİLA", size: "medium" },
    ]
}
export const ahtapotAyhan: Lesson = {
    link: "c62552",
    ytLink: "https://youtu.be/hIkb-OG_V0o?feature=shared&t=784",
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
                        ahtapotAyhanHalkaBaslangici,
                        ahtapotAyhanHalkaBaslangici2,
                    ]
                },
                ...sekizliTemeller.sections.slice(2),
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
                            videoId: "filler",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}


// TURŞUHAN VE TURŞUNAZ TURŞUHAN VE TURŞUNAZ TURŞUHAN VE TURŞUNAZ TURŞUHAN VE TURŞUNAZ TURŞUHAN VE TURŞUNAZ TURŞUHAN VE TURŞUNAZ TURŞUHAN VE TURŞUNAZ 
const tursuhanVeTursunazOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}
const tursuhanVeTursunazHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: yeşil", size: "small" } // KONTROL NOKTASI
    ]
}
const tursuhanVeTursunazHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: YEŞİL", size: "medium" },
    ]
}
export const tursuhanVeTursunaz: Lesson = {
    link: "tur9651",
    ytLink: "https://youtu.be/E3QxaBj-4ww?feature=shared&t=699",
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
                        tursuhanVeTursunazHalkaBaslangici,
                        tursuhanVeTursunazHalkaBaslangici2,
                    ]
                },
                ...sekizliTemeller.sections.slice(2, 11),
            ],
        },
        {
            name: "Uzun Video",
            sections: [
                {
                    id: "2-0",
                    name: "Turşuhan ve Turşunaz",
                    shortVideos: [
                        {
                            id: "2-0-0",
                            videoId: "filler",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}


// PÖRTLEK TAVŞAN PÖRTLEK TAVŞAN PÖRTLEK TAVŞAN PÖRTLEK TAVŞAN PÖRTLEK TAVŞAN PÖRTLEK TAVŞAN PÖRTLEK TAVŞAN PÖRTLEK TAVŞAN PÖRTLEK TAVŞAN PÖRTLEK TAVŞAN 
const portlekTavsanOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}
const portlekTavsanHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: mor", size: "small" } // KONTROL NOKTASI
    ]
}
const portlekTavsanHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: MOR", size: "medium" },
    ]
}
export const portlekTavsan: Lesson = {
    link: "62484",
    ytLink: "https://youtu.be/IOhQNIT0nMY?feature=shared&t=703",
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
                        portlekTavsanHalkaBaslangici,
                        portlekTavsanHalkaBaslangici2,
                    ]
                },
                ...altiliTemeller.sections.slice(2),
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
                            videoId: "filler",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}


// AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK AYIBERK 
const ayiberkOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}
const ayiberkHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: bej (ten rengi)", size: "small" } // KONTROL NOKTASI
    ]
}
const ayiberkHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: BEJ (TEN RENGİ)", size: "medium" },
    ]
}

export const ayiberk: Lesson = {
    link: "ay2415",
    ytLink: "https://youtu.be/ilew_BczxhQ?feature=shared&t=741",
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
                        ayiberkHalkaBaslangici,
                        ayiberkHalkaBaslangici2,
                    ]
                },
                ...altiliTemeller.sections.slice(2),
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
                    name: "Ayıberk",
                    shortVideos: [
                        {
                            id: "2-0-0",
                            videoId: "filler",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}


// DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR DENİZOR
const denizorOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}
const denizorHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: yeşil", size: "small" } // KONTROL NOKTASI
    ]
}
const denizorHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: YEŞİL", size: "medium" },
    ]
}
export const denizor: Lesson = {
    link: "di5499",
    ytLink: "https://youtu.be/byE6zK0BwAc?feature=shared&t=982",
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
                        denizorHalkaBaslangici,
                        denizorHalkaBaslangici2,
                    ]
                },
                ...altiliTemeller.sections.slice(2),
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
                    name: "Denizor",
                    shortVideos: [
                        {
                            id: "2-0-0",
                            videoId: "filler",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}


// FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE FİLUZE 
const filuzeOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "nonexistent for now",
    overlays: []
}
const filuzeHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: gri", size: "small" } // KONTROL NOKTASI
    ]
}
const filuzeHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: GRİ", size: "medium" },
    ]
}

export const filuze: Lesson = {
    link: "fil8842",
    ytLink: "https://youtu.be/p9hJfWXchbw?feature=shared&t=1265",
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
                        filuzeHalkaBaslangici,
                        filuzeHalkaBaslangici2,
                    ]
                },
                ...altiliTemeller.sections.slice(2),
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
                    name: "Filuze",
                    shortVideos: [
                        {
                            id: "2-0-0",
                            videoId: "filler",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}

// PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU PENGİSU 
const pengisuOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "ma9Rj3qwijo", // JEor3KpOSvo açık mavi başlangıç pengisu videosu
    overlays: []
}
const pengisuHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: lacivert", size: "small" } // KONTROL NOKTASI
    ]
}
const pengisuHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: LACİVERT", size: "medium" },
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
                        pengisuOverview,
                        ...overview.shortVideos.slice(1),
                    ],
                },
                {
                    id: "0-1",
                    name: "Halka Başlangıcı",
                    shortVideos: [
                        pengisuHalkaBaslangici,
                        pengisuHalkaBaslangici2,
                    ]
                },
                ...sekizliTemeller.sections.slice(2),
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
                            videoId: "filler",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}


// ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP ASKILOP
const askilopOverview: ShortVideo = {
    id: "0-0-0",
    videoId: "ZNxmpRhF3AQ",
    overlays: []
}
const askilopHalkaBaslangici: ShortVideo = {
    id: "0-1-0",
    videoId: "IyIuHudparo",
    overlays: [
        { start: 0, end: 58, text: "Zincir Halka Yap", size: "large" },
        { start: 14, end: 19, text: "Sihirli halkalar zor :(", size: "small" },
        { start: 19, end: 30, text: "Biz zincir halka yapalım :)", size: "small" },
        { start: 43, end: 47, text: "İlla da sihirli halka", size: "link" },
        { start: 48, end: 58, text: "Başlangıç rengin: kırmızı", size: "small" } // KONTROL NOKTASI
    ]
}
const askilopHalkaBaslangici2: ShortVideo = {
    id: "0-1-1",
    videoId: "2__enaWk9xk",
    overlays: [
        { start: 0, end: 43, text: "Adım 1.", size: "large" },
        { start: 0, end: 43, text: "Başlangıç düğümü yap", size: "large" },
        { start: 0, end: 43, text: "Başlangıç rengin: KIRMIZI", size: "medium" },
    ]
}

export const askilop: Lesson = {
    link: "ask1616",
    ytLink: "https://youtu.be/Ap4t2XPbI-U?feature=shared&t=699",
    topics: [
        {
            name: "Temeller",
            sections: [
                {
                    id: "0-0",
                    name: "Önizleme",
                    shortVideos: [
                        askilopOverview,
                        ...overview.shortVideos.slice(1),
                    ],
                },
                {
                    id: "0-1",
                    name: "Halka Başlangıcı",
                    shortVideos: [
                        askilopHalkaBaslangici,
                        askilopHalkaBaslangici2,
                    ]
                },
                ...sekizliTemeller.sections.slice(2),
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
                    name: "Aşkilop",
                    shortVideos: [
                        {
                            id: "2-0-0",
                            videoId: "Ap4t2XPbI-U",
                            overlays: [],
                            final: true,
                        }
                    ]
                }
            ]
        }
    ],
}

export default {
    pengisu,
    askilop,
    denizor,
    filuze,
}