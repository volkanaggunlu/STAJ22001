export type Review = {
    _id: string,
    name: string,
    nameDisplayType: "full" | "first" | "initials" | "anonymous",
    email: string,
    rating: number,
    title: string,
    review: string,
    show: boolean,
    media: string,
    date: Date,
    createdAt: Date,
    updatedAt: Date,
    displayTime: Date,
    source: 'native' | 'trendyol' | 'hepsiburada' | 'amazon' | 'other'
}

export type PagedReviews = {
    reviews: Review[];
    meta: {
        totalPages: number;
        total?: number;
        page: number;
        limit?: number;
    }
}

export type ReviewStats = {
    averageRating: number;
    totalReviews: number;
    ratingCounts: { "1": number, "2": number, "3": number, "4": number, "5": number }
}