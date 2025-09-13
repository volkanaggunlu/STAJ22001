export type Coupon = {
    code: string;
    discount: number;
    discountType: 'percentage' | 'fixed';
};