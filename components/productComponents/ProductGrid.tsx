import { ProductGridItem } from "./ProductGridItem";
import type { Product } from "@/types/product";

interface Props {
    products: Product[];
}

export const ProductGrid = ({ products }: Props) => {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8">
            {products.map((product) => (
                <ProductGridItem key={product.id} product={product} />
            ))}
        </div>
    );
};
