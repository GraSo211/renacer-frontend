import { ProductGridItem } from "./ProductGridItem";
import type { Product } from "@/types/product";

interface Props {
    products: Product[];
    /** "light" para fondos claros (portada); "dark" por defecto. */
    tone?: "dark" | "light";
    /** Columnas de la grilla; por defecto 2 / sm:3 / xl:4. */
    columnsClassName?: string;
}

export const ProductGrid = ({ products, tone = "dark", columnsClassName = "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4" }: Props) => {
    return (
        <div className={`grid gap-6 md:gap-8 ${columnsClassName}`}>
            {products.map((product) => (
                <ProductGridItem key={product.id} product={product} tone={tone} />
            ))}
        </div>
    );
};
