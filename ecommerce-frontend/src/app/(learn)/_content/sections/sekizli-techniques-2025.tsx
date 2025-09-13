import { PHONE_NUMBER } from "@/lib/client-constants";
import { Section, Topic } from "../_types";
import { halkaninKalani } from "./basic-techniques-2025";

export const sekizliHalkaninKalani: Section = {
    id: "0-5",
    name: "Halkanın Kalanı",
    shortVideos: [
        ...halkaninKalani.shortVideos.slice(0, 3),
        {
            id: "0-6-3",
            videoId: "dBlZjuF88f0",
            overlays: [
                { start: 0, end: 300, text: "Sıra 1. 8 sk (8)", size: "medium" },
                { start: 0, end: 300, text: "2'si bitti 6'sı kaldı", size: "small" },
            ],
            counter: { start: 2, targets: [{ score: 8 }] },
        },
        {
            id: "0-6-4",
            videoId: "amwBQRGR3ks",
            overlays: [
            ],
        },
        ...halkaninKalani.shortVideos.slice(5),
    ]
}

export const sekizliSira2: Section = {
    id: "0-9",
    name: "Sıra 2",
    shortVideos: [
        {
            id: "0-9-0",
            videoId: "sA2yIhwinbA",
            overlays: [
                { start: 0, end: 84, text: "8'li örgü için", size: "large" },
                { start: 0, end: 84, text: "8 artırma yapacağız", size: "medium" },
            ],
        }
        // Additional content would be loaded from original file
    ]
}

export const sekizliTarifOkuma: Section = {
    id: "1-0",
    name: "Tarif Okuma",
    shortVideos: [
        {
            id: "1-0-0",
            videoId: "jPJ3pIBtRNs",
            overlays: [
                { start: 0, end: 21, text: "8'li tarif nasıl okunur?", size: "large" },
            ],
        }
        // Additional content would be loaded from original file
    ]
}

export const sekizliParantezliTarifOkuma: Section = {
    id: "1-1",
    name: "Parantezli Tarif Okuma",
    shortVideos: [
        {
            id: "1-1-0",
            videoId: "3m6v7dHI7YQ",
            overlays: [
                { start: 0, end: 60, text: "8'li parantezli tarif", size: "large" },
            ],
        }
        // Additional content would be loaded from original file
    ]
}

export const sekizliSira3: Section = {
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
        }
        // ... additional videos would be loaded from original file
    ]
}

export const artirmaliSekizliDorduncuSira: Section = {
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
        }
        // ... additional videos would be loaded from original file
    ]
}

export const sekizliTemeller2025: Topic = {
    name: "8'li Temeller (2025)",
    sections: [
        sekizliHalkaninKalani,
        sekizliSira2,
        sekizliTarifOkuma,
        sekizliParantezliTarifOkuma,
        sekizliSira3,
        artirmaliSekizliDorduncuSira
    ]
} 