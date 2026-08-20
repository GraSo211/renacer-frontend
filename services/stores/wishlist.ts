import { type StateCreator, create } from "zustand";
import { persist } from "zustand/middleware";

interface Wishlist {
    ids: string[];
    toggle: (id: string) => void;
    has: (id: string) => boolean;
    count: () => number;
}

const wishlistStore: StateCreator<Wishlist> = (set, get) => ({
    ids: [],

    toggle: (id: string) => {
        const { ids } = get();
        if (ids.includes(id)) {
            set({ ids: ids.filter((item) => item !== id) });
        } else {
            set({ ids: [...ids, id] });
        }
    },

    has: (id: string) => {
        return get().ids.includes(id);
    },

    count: () => {
        return get().ids.length;
    },
});

export const useWishlist = create<Wishlist>()(persist(wishlistStore, { name: "wishlist" }));
