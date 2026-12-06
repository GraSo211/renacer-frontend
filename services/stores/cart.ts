import { type StateCreator, create } from "zustand";
import { persist } from "zustand/middleware";

type ProductCart = {
    id: string;
    slug: string;
    name: string;
    images: string[];
    price: number;
    quantity: number;
    color: string;
    fragrance: string;
};

interface Cart {
    cart: ProductCart[];
    getTotalProducts: () => number;
    getOrderInformation: () => {
        total: number;
        subTotal: number;
        taxes: number;
        cantProds: number;
    };
    addToCart: (product: ProductCart) => void;
    removeFromCart: (product: ProductCart) => void;
    updateProductQuantity: (product: ProductCart, quantity: number) => void;
    clearCart: () => void;
    /** Actualiza precios desactualizados (p. ej. terminó una oferta). Devuelve los nombres que cambiaron. */
    syncPrices: (prices: Record<string, number>) => string[];
}

const cartStore: StateCreator<Cart> = (set, get) => ({
    cart: [],

    getTotalProducts: () => {
        const { cart } = get();

        return cart.reduce((total, i) => total + i.quantity, 0);
    },

    getOrderInformation:()=>{
        const {cart} = get();
        const subTotal = cart.reduce((total, i)=> total + i.price * i.quantity, 0);
        // Estimado para mostrar: el IVA que se cobra lo define OrderService.TAX_RATE en el backend.
        const taxes = subTotal * 0.15;
        const total = subTotal + taxes;
        const cantProds = cart.reduce((total, i)=> total + i.quantity, 0);
        return {total, subTotal, taxes, cantProds};
    },


    addToCart: (product: ProductCart) => {
        const { cart } = get();

        // Verifico si el producto esta en el carrito

        const productInCart = cart.some((item: ProductCart) => item.id === product.id && item.color === product.color && item.fragrance === product.fragrance);

        // Producto no esta en el carrito
        if (!productInCart) {
            set({ cart: [...cart, product] });
            return;
        }

        // Producto ya esta en el carrito
        const updatedCartProducts = cart.map((item) => {
            if (item.id === product.id && item.color === product.color && item.fragrance === product.fragrance) {
                return { ...item, quantity: item.quantity + product.quantity };
            }
            return item;
        });
        set({ cart: updatedCartProducts });
        return;
    },

    removeFromCart: (product: ProductCart) => {
        const { cart } = get();
        const updatedProducts = cart.filter((item) => {
            return item.id !== product.id || item.color !== product.color || item.fragrance !== product.fragrance;
        });
        set({ cart: updatedProducts });
    },

    updateProductQuantity: (product: ProductCart, quantity: number) => {
        const { cart } = get();
        const updatedProducts = cart.map((item) => {
            if (item.id === product.id && item.color === product.color && item.fragrance === product.fragrance) {
                return { ...item, quantity: quantity };
            }
            return item;
        });

        set({ cart: updatedProducts });
    },

    clearCart: () => set({ cart: [] }),

    syncPrices: (prices: Record<string, number>) => {
        const { cart } = get();
        const changed = new Set<string>();
        const updated = cart.map((item) => {
            const price = prices[item.id];
            if (price === undefined || price === item.price) return item;
            changed.add(item.name);
            return { ...item, price };
        });
        if (changed.size > 0) set({ cart: updated });
        return [...changed];
    },
});

export const useCart = create<Cart>()(persist(cartStore, { name: "cart" }));
