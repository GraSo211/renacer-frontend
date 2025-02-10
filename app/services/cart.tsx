import { type StateCreator, create } from "zustand";
import { persist } from "zustand/middleware";

type ProductCart = {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string[];
    price: number;
    quantity: number;
    color: string;
    fragrance: string;
};

interface Cart {
    cart: ProductCart[];
    addToCart: (product: ProductCart) => void;
    removeFromCart: (product: ProductCart) => void;
    clearCart: () => void;
}

const cartStore: StateCreator<Cart> = (set) => ({
    cart: [],
    addToCart: (product: ProductCart) =>
        set((state) => ({
            cart: [...state.cart, product],
        })),

    removeFromCart: (product: ProductCart) =>
        set((state) => ({
            cart: state.cart.toSpliced(
                state.cart.findIndex((prod) => prod.id === product.id),
                1
            ),
        })),

    clearCart: () => set({ cart: [] }),
});

export const useCart = create<Cart>()(persist(cartStore, { name: "cart" }));
