import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

type CartStore = {
  items: CartItem[];

  addToCart: (
    id: number,
    name: string,
    price: number,
    quantity: number,
    image?: string,
  ) => void;

  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  cartCount: () => number;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (id, name, price, quantity, image) => {
        if (!Number.isInteger(quantity) || quantity < 1) {
          return;
        }

        set((state) => {
          const existingItem = state.items.find(
            (item) => item.id === id
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === id
                  ? {
                      ...item,
                      quantity: item.quantity + quantity,
                      image: image ?? item.image,
                    }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                id,
                name,
                price,
                quantity,
                image,
              },
            ],
          };
        });
      },

      increaseQuantity: (id) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                }
              : item
          ),
        }));
      },

      decreaseQuantity: (id) => {
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id
                ? {
                    ...item,
                    quantity: Math.max(0, item.quantity - 1),
                  }
                : item
            )
            .filter((item) => item.quantity > 0),
        }));
      },

      removeFromCart: (id) => {
        set((state) => ({
          items: state.items.filter(
            (item) => item.id !== id
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      cartCount: () => {
        return get().items.reduce(
          (total, item) => total + item.quantity,
          0
        );
      },
    }),
    {
      name: "emifex-cart-v3",
    }
  )
);