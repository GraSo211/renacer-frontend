import { ProductGridItem } from "./ProductGridItem";

interface Producto {
    id: string;
    name: string;
    category: string;
    description: string;
    images: string[];
    price: number;
    slug: string;
}

interface Props {
    products: Producto[];
}

export const ProductGrid = ({ products }: Props) => {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8 xl:w-[60%]">
            {products.map((product) => (
                <ProductGridItem key={product.id} product={product} />
            ))}
        </div>
    );
};
