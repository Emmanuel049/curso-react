import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types/product';

interface FavoritesStore {
  favorites: Product[];
  addFavorite: (product: Product) => void;
  removeFavorite: (productId: number) => void;
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: number) => boolean;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (product) => {
        const exists = get().favorites.some(
          (fav) => fav.id === product.id
        );

        if (!exists) {
          set((state) => ({
            favorites: [...state.favorites, product],
          }));
        }
      },

      removeFavorite: (productId) => {
        set((state) => ({
          favorites: state.favorites.filter(
            (fav) => fav.id !== productId
          ),
        }));
      },

      toggleFavorite: (product) => {
        const exists = get().favorites.some(
          (fav) => fav.id === product.id
        );

        if (exists) {
          get().removeFavorite(product.id);
        } else {
          get().addFavorite(product);
        }
      },

      isFavorite: (productId) => {
        return get().favorites.some(
          (fav) => fav.id === productId
        );
      },
    }),
    {
      name: 'favorites-storage',
    }
  )
);
