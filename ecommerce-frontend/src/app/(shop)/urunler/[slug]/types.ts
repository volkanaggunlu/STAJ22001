export type DiscountTimer = {
    value: {
        endFirstDiscount: Date,
        endLastDiscount: Date,
        trackCookie: string,
    },
    message?: string,
    new?: boolean,
}