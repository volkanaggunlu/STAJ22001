import { PHONE_NUMBER } from "@/lib/client-constants";
import { Section, Topic } from "../_types";
import { halkaninKalani } from "./basic-techniques";

export const altiliHalkaninKalani: Section = {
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
};

export const altiliSira2: Section = {
    id: "0-9",
    name: "Sıra 2",
    shortVideos: [
        {
            id: "0-9-0",
            videoId: "sA2yIhwinbA",
            overlays: [
                { start: 0, end: 84, text: "6'lı örgü için", size: "large" },
                { start: 0, end: 84, text: "6 artırma yapacağız", size: "medium" },
            ],
        }
        // Additional content would go here...
    ]
};

export const altiliTarifOkuma: Section = {
    id: "1-0",
    name: "Tarif Okuma",
    shortVideos: [
        {
            id: "1-0-0",
            videoId: "jPJ3pIBtRNs",
            overlays: [
                { start: 0, end: 21, text: "6'lı tarif nasıl okunur?", size: "large" },
            ],
        }
        // Additional content would go here...
    ]
};

export const altiliParantezliTarifOkuma: Section = {
    id: "1-1",
    name: "Parantezli Tarif Okuma",
    shortVideos: [
        {
            id: "1-1-0",
            videoId: "3m6v7dHI7YQ",
            overlays: [
                { start: 0, end: 60, text: "6'lı parantezli tarif", size: "large" },
            ],
        }
        // Additional content would go here...
    ]
};

export const altiliSira3: Section = {
    id: "1-2",
    name: "Sıra 3",
    shortVideos: [
        {
            id: "1-2-0",
            videoId: "videoId_placeholder",
            overlays: [
                { start: 0, end: 30, text: "6'lı 3. sıra", size: "large" },
            ],
        }
        // Additional content would go here...
    ]
};

export const altiliTemeller: Topic = {
    name: "6'lı Temeller",
    sections: [
        altiliHalkaninKalani,
        altiliSira2,
        altiliTarifOkuma,
        altiliParantezliTarifOkuma,
        altiliSira3
    ]
}; 