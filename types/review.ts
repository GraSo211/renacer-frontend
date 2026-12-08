export interface Review {
    id: string;
    rating: number;
    comment?: string | null;
    authorName: string;
    userId: string;
    createdAt: string;
    updatedAt?: string;
}

/** Respuesta paginada de Spring (Page<ReviewModel>). */
export interface ReviewPage {
    content: Review[];
    totalElements: number;
    totalPages: number;
    number: number;
    last: boolean;
}

/** Si el usuario compró el producto y su reseña actual, si dejó una. */
export interface MyReview {
    canReview: boolean;
    review: Review | null;
}

/** Reseña con su producto, para el listado de moderación del admin. */
export interface AdminReview {
    id: string;
    rating: number;
    comment?: string | null;
    authorName: string;
    productId: string;
    productName: string;
    productSlug: string;
    createdAt: string;
}

export interface AdminReviewPage {
    content: AdminReview[];
    totalElements: number;
    totalPages: number;
    number: number;
    first: boolean;
    last: boolean;
}
