import { ProductGridItem } from "./ProductGridItem";
import type { Product } from "@/types/product";

interface Props {
    products: Product[];
    /** "light" para fondos claros (portada); "dark" por defecto. */
    tone?: "dark" | "light";
}

export const ProductGrid = ({ products, tone = "dark" }: Props) => {
    return (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:gap-8 xl:grid-cols-4">
            {products.map((product) => (
                <ProductGridItem key={product.id} product={product} tone={tone} />
            ))}
        </div>
    );
};
