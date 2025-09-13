export default function CrochetTermsPage() {
    const crochetTerms = [
        {
            english: {
                term: "Chain",
                abbr: "ch"
            },
            turkish: {
                term: "Zincir",
                abbr: "zi, zn"
            }
        },
        {
            english: {
                term: "Single Crochet",
                abbr: "sc"
            },
            turkish: {
                term: "Sık İğne",
                abbr: "si, sk, x"
            }
        },
        {
            english: {
                term: "Increase",
                abbr: "inc"
            },
            turkish: {
                term: "Artırma",
                abbr: "art, V"
            }
        },
        {
            english: {
                term: "Decrease",
                abbr: "dec"
            },
            turkish: {
                term: "Eksiltme (Azaltma)",
                abbr: "eks, A"
            }
        },
        {
            english: {
                term: "Slip Stitch",
                abbr: "sl st"
            },
            turkish: {
                term: "Kaydırma",
                abbr: "kay"
            }
        },
        {
            english: {
                term: "Half Double Crochet",
                abbr: "hdc"
            },
            turkish: {
                term: "Tekli Tırabzan",
                abbr: "tt"
            }
        },
        {
            english: {
                term: "Double Crochet",
                abbr: "dc"
            },
            turkish: {
                term: "İkili Tırabzan",
                abbr: "it"
            }
        },
        {
            english: {
                term: "Treple Crochet",
                abbr: "tr"
            },
            turkish: {
                term: "Üçlü Tırabzan",
                abbr: "üt"
            }
        },
        // {
        //     english: {
        //         term: "Double Crochet V",
        //         abbr: "dcv"
        //     },
        //     turkish: {
        //         term: "Tırabzan Artırma",
        //         abbr: "üt"
        //     }
        // },
        {
            english: {
                term: "Front Loop Only",
                abbr: "flo"
            },
            turkish: {
                term: "Sadece Ön İpten",
                abbr: "söi"
            }
        },
        {
            english: {
                term: "Back Loop Only",
                abbr: "blo"
            },
            turkish: {
                term: "Sadece Arka İpten",
                abbr: "sai"
            }
        },
        {
            english: {
                term: "Skip Stitch",
                abbr: "skip"
            },
            turkish: {
                term: "İlmek Atla",
                abbr: "atla"
            }
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-center mb-8 text-gray-800 tracking-tight">
                    <span className="block text-primary-color text-center mt-2">Tığ İşi Terimleri</span>
                </h1>
                <div className="grid gap-8 md:grid-cols-2">
                    {/* Turkish Terms */}
                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                        <h2 className="text-2xl font-semibold mb-2 text-red-600 ">
                            Türkçe Terimler
                        </h2>
                        <p className="text-sm text-gray-400 border-b pb-2">Virgüllerle ayrılan kısaltmalar aynı terim için Türkiye'de kullanılan farklı kısaltmaları gösteriyor</p>
                        <div className="">
                            {crochetTerms.map((term, index) => (
                                <div
                                    key={`tr-${index}`}
                                    className="flex justify-between items-center border-b border-gray-100 py-3 hover:bg-red-50 px-2 rounded transition-colors duration-200"
                                >
                                    <div className="flex flex-col">
                                        <span className="font-medium text-gray-800">{term.turkish.term}</span>
                                        <span className="text-xs text-gray-400">{term.english.term}</span>
                                    </div>
                                    <span className="text-red-600 italic font-mono">{term.turkish.abbr}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* English Terms */}
                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                        <h2 className="text-2xl font-semibold mb-2 text-blue-600 ">
                            İngilizce Terimler
                        </h2>
                        <p className="text-sm text-gray-400 border-b pb-2">Türkiye'de tariflerinde İngilizce terimleri tercih eden birçok örgücü var!</p>
                        <div className="">
                            {crochetTerms.map((term, index) => (
                                <div
                                    key={`en-${index}`}
                                    className="flex justify-between items-center border-b border-gray-100 py-3 hover:bg-blue-50 px-2 rounded transition-colors duration-200"
                                >
                                    <div className="flex flex-col">
                                        <span className="font-medium text-gray-800">{term.english.term}</span>
                                        <span className="text-xs text-gray-400">{term.turkish.term}</span>
                                    </div>
                                    <span className="text-blue-600 italic font-mono">{term.english.abbr}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}