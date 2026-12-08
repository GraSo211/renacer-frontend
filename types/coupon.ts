export interface Coupon {
    id: string;
    code: string;
    percent: number;
    expiresAt: string | null;
    maxUses: number | null;
    usedCount: number;
    active: boolean;
    createdAt: string;
}

export interface CouponPage {
    content: Coupon[];
    totalElements: number;
    totalPages: number;
    number: number;
    first: boolean;
    last: boolean;
}

/** Lo que ve el cliente de un cupón válido. */
export interface CouponValidation {
    code: string;
    percent: number;
}
