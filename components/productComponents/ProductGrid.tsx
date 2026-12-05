import { ProductGridItem } from "./ProductGridItem";
import type { Product } from "@/types/product";

interface Props {
    products: Product[];
}

export const ProductGrid = ({ products }: Props) => {
    return (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:gap-8 xl:grid-cols-4">
            {products.map((product) => (
                <ProductGridItem key={product.id} product={product} />
            ))}
        </div>
    );
};
