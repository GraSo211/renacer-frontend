export interface ProductFormValues {
    name: string;
    description: string;
    price: number;
    category: string;
    stock: number;
    featured: boolean;
    onSaleEnabled: boolean;
    salePrice: number | null;
    /** Valores de <input type="datetime-local"> en hora de Argentina; "" = sin fecha. */
    saleStartsAt: string;
    saleEndsAt: string;
    newUntil: string;
}
