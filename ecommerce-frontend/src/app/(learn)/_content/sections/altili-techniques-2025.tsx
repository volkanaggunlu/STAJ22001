import { PHONE_NUMBER } from "@/lib/client-constants";
import { Section, Topic } from "../_types";
import { halkaninKalani } from "./basic-techniques-2025";

export const altiliHalkaninKalani: Section = {
    id: "0-5",
    name: "Halkanın Kalanı",
    shortVideos: [
        ...halkaninKalani.shortVideos.slice(0, 3),
        {
            id: "0-6-3",
            videoId: "xY4UOXS3yFI",
            overlays: [
                { start: 0, end: 20, text: "Sıra sende!", size: "large" },
                { start: 10, end: 20, text: "Sayacı saklayabilirsin", size: "small" },
                { start: 20, end: 30, text: "Dikkat!", size: "large" },
                { start: 20, end: 30, text: "Sayfa kapanırsa sayaç sıfırlanabilir!", size: "small" },
            ],
            counter: { start: 3, targets: [{ score: 6 }] },
        },
        {
            id: "0-6-4",
            videoId: "5jmt4CJI2CA",
            overlays: [
                { start: 10, end: 30, text: "Bizimki ortadaki!", size: "large" },
            ],
        },
        ...halkaninKalani.shortVideos.slice(5),
    ]
}

export const altiliSira2: Section = {
    id: "0-9",
    name: "Sıra 2",
    shortVideos: [
        {
            id: "0-9-0",
            videoId: "F5tyOIm9kNE",
            overlays: [
                { start: 0, end: 84, text: "6'lı örgü için", size: "large" },
                { start: 0, end: 84, text: "6 artırma yapacağız", size: "medium" },
            ],
        }
        // Additional content would be loaded from original file
    ]
}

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
        // Additional content would be loaded from original file
    ]
}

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
        // Additional content would be loaded from original file
    ]
}

export const altiliSira3: Section = {
    id: "1-0",
    name: "Sıra 3",
    shortVideos: [
        {
            id: "1-0-0",
            videoId: "DqzgAqKTOg4",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3.", size: "large" },
                { start: 0, end: 300, text: "[sk, art] x 6 (18)", size: "large" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        },
        {
            id: "1-0-1",
            videoId: "-HQ7MpYs-sQ",
            overlays: [
                { start: 0, end: 300, text: "Sıra 3.", size: "large" },
                { start: 0, end: 300, text: "[sk, art] x 6 (18)", size: "large" },
                { start: 2, end: 12, text: '"sık iğne" = sk', size: "small" },
            ],
            counter: { start: 0, targets: [{ score: 18 }] }
        }
        // ... additional videos would be loaded from original file
    ]
}

export const artirmaliAltiliDorduncuSira: Section = {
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
        }
        // ... additional videos would be loaded from original file
    ]
}

export const altiliTemeller2025: Topic = {
    name: "6'lı Temeller (2025)",
    sections: [
        altiliHalkaninKalani,
        altiliSira2,
        altiliTarifOkuma,
        altiliParantezliTarifOkuma,
        altiliSira3,
        artirmaliAltiliDorduncuSira
    ]
} 