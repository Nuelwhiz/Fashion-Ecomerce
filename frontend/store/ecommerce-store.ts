"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products, type Product } from "@/data/product";
import type {
  Address,
  CheckoutDetails,
  CheckoutStage,
  DemoActivity,
  DemoCartSession,
  DemoCategory,
  DemoCheckout,
  DemoOrder,
  DemoSettings,
  DemoUser,
  OrderHistoryEntry,
  OrderNote,
  OrderStatus,
  ProductInput,
} from "@/data/models";
import type { CartItem } from "@/data/models";

const demoAdmin: DemoUser = {
  id: "demo-admin",
  fullName: "Emifex Demo Admin",
  email: "admin@emifex.test",
  phone: "",
  role: "admin",
  createdAt: new Date(0).toISOString(),
  addresses: [],
};

const defaultSettings: DemoSettings = {
  standardDeliveryFee: 2500,
  expressDeliveryFee: 6000,
  lowStockThreshold: 5,
  storeName: "EMIFEX",
};

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeProduct(product: Product, fallback?: Product): Product {
  const image = product.image || product.images?.[0] || fallback?.image || fallback?.images?.[0] || "";
  return {
    ...fallback,
    ...product,
    image,
    images: product.images?.length ? product.images : fallback?.images?.length ? fallback.images : image ? [image] : [],
    sizes: product.sizes ?? fallback?.sizes ?? [],
    colors: product.colors ?? fallback?.colors ?? [],
    stock: Math.max(0, product.stock ?? fallback?.stock ?? 0),
    published: product.published ?? product.active ?? fallback?.published ?? fallback?.active ?? true,
    active: product.active ?? product.published ?? fallback?.active ?? fallback?.published ?? true,
  };
}

function readLegacyState<T>(key: string): T | undefined {
  if (typeof window === "undefined") return undefined;
  const value = window.localStorage.getItem(key);
  if (!value) return undefined;
  try {
    return (JSON.parse(value) as { state?: T }).state;
  } catch (error) {
    console.error(`Unable to migrate saved demo data from ${key}.`, error);
    return undefined;
  }
}

function formatOwnerName(state: EcommerceState) {
  return state.users.find((user) => user.id === state.currentUserId)?.fullName ?? "Guest";
}

function addActivity(
  state: EcommerceState,
  action: string,
  details?: string,
  productId?: number,
  orderId?: string,
): DemoActivity[] {
  const actor = state.users.find((user) => user.id === state.currentUserId);
  const product = productId === undefined
    ? undefined
    : state.products.find((item) => item.id === productId);
  const record: DemoActivity = {
    id: makeId("activity"),
    actorId: actor?.id ?? state.sessionId,
    actorName: actor?.fullName ?? "Guest",
    action,
    details,
    productId,
    productName: product?.name,
    orderId,
    createdAt: new Date().toISOString(),
  };
  return [record, ...state.activities].slice(0, 500);
}

function cartTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function syncCartSession(
  state: EcommerceState,
  items: CartItem[],
  status: DemoCartSession["status"] = "active",
  checkoutStage?: CheckoutStage,
): DemoCartSession[] {
  const now = new Date().toISOString();
  const previous = state.cartSessions.find((cart) => cart.id === state.sessionId);
  const session: DemoCartSession = {
    id: state.sessionId,
    ownerId: state.currentUserId ?? state.sessionId,
    customerName: formatOwnerName(state),
    items,
    total: cartTotal(items),
    status,
    checkoutStage,
    createdAt: previous?.createdAt ?? now,
    updatedAt: now,
  };
  return [session, ...state.cartSessions.filter((cart) => cart.id !== session.id)];
}

function categoryList(list: Product[], existing: DemoCategory[] = []) {
  const names = new Set(existing.map((category) => category.name.toLowerCase()));
  return [
    ...existing,
    ...[...new Set(list.map((product) => product.category.trim()).filter(Boolean))]
      .filter((name) => !names.has(name.toLowerCase()))
      .map((name) => ({ id: makeId("category"), name, description: "" })),
  ];
}

type CheckoutResult = { orderId?: string; error?: string };

type EcommerceState = {
  hasHydrated: boolean;
  products: Product[];
  categories: DemoCategory[];
  users: DemoUser[];
  currentUserId: string | null;
  sessionId: string;
  items: CartItem[];
  productIds: number[];
  orders: DemoOrder[];
  activities: DemoActivity[];
  cartSessions: DemoCartSession[];
  checkouts: DemoCheckout[];
  checkoutDraft: Partial<CheckoutDetails>;
  settings: DemoSettings;
  addProduct: (product: ProductInput) => void;
  updateProduct: (id: number, patch: Partial<ProductInput>) => void;
  removeProduct: (id: number) => void;
  setProductPublished: (id: number, published: boolean) => void;
  setUserRestricted: (id: string, restricted: boolean) => boolean;
  adjustStock: (id: number, delta: number) => void;
  addCategory: (name: string, description?: string) => boolean;
  updateCategory: (id: string, name: string, description: string) => boolean;
  removeCategory: (id: string) => void;
  addToCart: (
    id: number,
    name: string,
    price: number,
    quantity: number,
    image?: string,
    size?: string,
    color?: string,
  ) => boolean;
  increaseQuantity: (id: number, size?: string, color?: string) => boolean;
  decreaseQuantity: (id: number, size?: string, color?: string) => void;
  setQuantity: (id: number, quantity: number, size?: string, color?: string) => boolean;
  removeFromCart: (id: number, size?: string, color?: string) => void;
  clearCart: () => void;
  cartCount: () => number;
  toggleProduct: (id: number) => void;
  trackActivity: (action: string, details?: string, productId?: number, orderId?: string) => void;
  trackProductView: (id: number) => void;
  registerCustomer: (
    user: Pick<DemoUser, "fullName" | "email" | "phone">,
    passwordHash: string,
  ) => { userId?: string; error?: string };
  resetPassword: (email: string, passwordHash: string) => boolean;
  startSession: (userId: string) => boolean;
  endSession: () => void;
  updateProfile: (patch: Partial<Pick<DemoUser, "fullName" | "phone">>) => void;
  addAddress: (address: Omit<Address, "id">) => void;
  updateAddress: (id: string, patch: Partial<Omit<Address, "id">>) => void;
  removeAddress: (id: string) => void;
  startCheckout: () => void;
  updateCheckout: (stage: CheckoutStage, details: Partial<CheckoutDetails>) => void;
  placeOrder: (details: CheckoutDetails) => CheckoutResult;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  addOrderNote: (id: string, text: string) => void;
  updateCartStatus: (id: string, status: DemoCartSession["status"]) => void;
  updateSettings: (patch: Partial<DemoSettings>) => void;
};

const initialProducts = products.map((product) => normalizeProduct(product));
const initialCategories = categoryList(initialProducts);

export const useEcommerceStore = create<EcommerceState>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      products: initialProducts,
      categories: initialCategories,
      users: [demoAdmin],
      currentUserId: null,
      sessionId: "emifex-guest-session",
      items: [],
      productIds: [],
      orders: [],
      activities: [],
      cartSessions: [],
      checkouts: [],
      checkoutDraft: {},
      settings: defaultSettings,

      addProduct: (input) =>
        set((state) => {
          const id = Math.max(Date.now(), ...state.products.map((item) => item.id)) + 1;
          const product = normalizeProduct({
            ...input,
            id,
            active: input.active ?? input.published ?? true,
            published: input.published ?? input.active ?? true,
            createdAt: input.createdAt ?? new Date().toISOString(),
          });
          return {
            products: [...state.products, product],
            categories: categoryList([...state.products, product], state.categories),
            activities: addActivity(state, "product_created", product.name, id),
          };
        }),

      updateProduct: (id, patch) =>
        set((state) => {
          const current = state.products.find((product) => product.id === id);
          if (!current) return state;
          const nextProduct = normalizeProduct({
            ...current,
            ...patch,
            id,
            image: patch.images?.[0] ?? patch.image ?? current.image,
            active: patch.published ?? patch.active ?? current.active,
            published: patch.published ?? patch.active ?? current.published,
          });
          const nextProducts = state.products.map((product) =>
            product.id === id ? nextProduct : product,
          );
          return {
            products: nextProducts,
            categories: categoryList(nextProducts, state.categories),
            activities: addActivity(state, "product_updated", nextProduct.name, id),
          };
        }),

      removeProduct: (id) =>
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
          activities: addActivity(state, "product_deleted", undefined, id),
        })),

      setProductPublished: (id, published) =>
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, active: published, published } : product,
          ),
          activities: addActivity(state, published ? "product_published" : "product_unpublished", undefined, id),
        })),

      setUserRestricted: (id, restricted) => {
        const user = get().users.find((item) => item.id === id);
        if (!user || user.role !== "customer" || user.restricted === restricted) return false;
        set((state) => ({
          users: state.users.map((item) =>
            item.id === id ? { ...item, restricted } : item,
          ),
          activities: addActivity(
            state,
            restricted ? "customer_account_restricted" : "customer_account_restored",
            user.email,
          ),
        }));
        return true;
      },

      adjustStock: (id, delta) =>
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id
              ? { ...product, stock: Math.max(0, (product.stock ?? 0) + delta) }
              : product,
          ),
          activities: addActivity(state, "inventory_updated", `Stock adjustment: ${delta}`, id),
        })),

      addCategory: (name, description = "") => {
        const normalizedName = name.trim();
        if (!normalizedName || get().categories.some((category) => category.name.toLowerCase() === normalizedName.toLowerCase())) {
          return false;
        }
        set((state) => ({
          categories: [...state.categories, { id: makeId("category"), name: normalizedName, description }],
          activities: addActivity(state, "category_created", normalizedName),
        }));
        return true;
      },

      updateCategory: (id, name, description) => {
        const state = get();
        const currentCategory = state.categories.find((category) => category.id === id);
        const normalizedName = name.trim();
        if (
          !currentCategory ||
          !normalizedName ||
          state.categories.some((category) => category.id !== id && category.name.toLowerCase() === normalizedName.toLowerCase())
        ) return false;
        set((currentState) => ({
          categories: currentState.categories.map((category) =>
            category.id === id ? { ...category, name: normalizedName, description } : category,
          ),
          products: currentState.products.map((product) =>
            product.category === currentCategory.name ? { ...product, category: normalizedName } : product,
          ),
          activities: addActivity(currentState, "category_updated", normalizedName),
        }));
        return true;
      },

      removeCategory: (id) =>
        set((state) => {
          const category = state.categories.find((item) => item.id === id);
          if (!category || state.products.some((product) => product.category === category.name)) return state;
          return {
            categories: state.categories.filter((item) => item.id !== id),
            activities: addActivity(state, "category_deleted", category.name),
          };
        }),

      addToCart: (id, name, price, quantity, image, size, color) => {
        const state = get();
        const product = state.products.find((item) => item.id === id);
        if (!product || !product.published || !Number.isInteger(quantity) || quantity < 1) return false;
        const existing = state.items.find((item) => item.id === id && item.size === size && item.color === color);
        const nextQuantity = (existing?.quantity ?? 0) + quantity;
        if (nextQuantity > (product.stock ?? 0)) return false;
        const items = existing
          ? state.items.map((item) =>
              item.id === id && item.size === size && item.color === color
                ? { ...item, quantity: nextQuantity }
                : item,
            )
          : [...state.items, { id, name, price, quantity, image: image ?? product.image, size, color }];
        set({
          items,
          cartSessions: syncCartSession(state, items),
          activities: addActivity(state, "product_added_to_cart", `${quantity} item(s)${size ? `, size ${size}` : ""}${color ? `, ${color}` : ""}`, id),
        });
        return true;
      },

      increaseQuantity: (id, size, color) => {
        const state = get();
        const item = state.items.find((entry) => entry.id === id && entry.size === size && entry.color === color);
        const product = state.products.find((entry) => entry.id === id);
        if (!item || !product || item.quantity >= (product.stock ?? 0)) return false;
        const items = state.items.map((entry) =>
          entry.id === id && entry.size === size && entry.color === color
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
        set({
          items,
          cartSessions: syncCartSession(state, items),
          activities: addActivity(state, "cart_quantity_updated", `Quantity: ${item.quantity + 1}`, id),
        });
        return true;
      },

      decreaseQuantity: (id, size, color) => {
        const state = get();
        const item = state.items.find((entry) => entry.id === id && entry.size === size && entry.color === color);
        if (!item) return;
        const items = state.items
          .map((entry) =>
            entry.id === id && entry.size === size && entry.color === color
              ? { ...entry, quantity: entry.quantity - 1 }
              : entry,
          )
          .filter((entry) => entry.quantity > 0);
        set({
          items,
          cartSessions: syncCartSession(state, items, items.length ? "active" : "abandoned"),
          activities: addActivity(state, item.quantity === 1 ? "product_removed_from_cart" : "cart_quantity_updated", `Quantity: ${Math.max(0, item.quantity - 1)}`, id),
        });
      },

      setQuantity: (id, quantity, size, color) => {
        const state = get();
        const item = state.items.find((entry) => entry.id === id && entry.size === size && entry.color === color);
        const product = state.products.find((entry) => entry.id === id);
        if (!item || !product || !Number.isInteger(quantity) || quantity < 1 || quantity > (product.stock ?? 0)) return false;
        const items = state.items.map((entry) =>
          entry.id === id && entry.size === size && entry.color === color
            ? { ...entry, quantity }
            : entry,
        );
        set({
          items,
          cartSessions: syncCartSession(state, items),
          activities: addActivity(state, "cart_quantity_updated", `Quantity: ${quantity}`, id),
        });
        return true;
      },

      removeFromCart: (id, size, color) => {
        const state = get();
        const removed = state.items.find((entry) => entry.id === id && entry.size === size && entry.color === color);
        const items = state.items.filter(
          (entry) => !(entry.id === id && entry.size === size && entry.color === color),
        );
        set({
          items,
          cartSessions: syncCartSession(state, items, items.length ? "active" : "abandoned"),
          activities: addActivity(state, "product_removed_from_cart", undefined, id),
        });
        if (!removed) return;
      },

      clearCart: () =>
        set((state) => ({
          items: [],
          cartSessions: syncCartSession(state, [], "abandoned"),
          activities: addActivity(state, "cart_cleared"),
        })),

      cartCount: () => get().items.reduce((total, item) => total + item.quantity, 0),

      toggleProduct: (id) =>
        set((state) => {
          const isSaved = state.productIds.includes(id);
          return {
            productIds: isSaved
              ? state.productIds.filter((productId) => productId !== id)
              : [...state.productIds, id],
            activities: addActivity(state, isSaved ? "wishlist_removed" : "wishlist_added", undefined, id),
          };
        }),

      trackActivity: (action, details, productId, orderId) =>
        set((state) => ({
          activities: addActivity(state, action, details, productId, orderId),
        })),

      trackProductView: (id) => {
        const state = get();
        const product = state.products.find((item) => item.id === id);
        if (!product) return;
        set({
          activities: addActivity(state, "product_viewed", undefined, id),
        });
      },

      registerCustomer: (input, passwordHash) => {
        const state = get();
        const email = input.email.trim().toLowerCase();
        if (state.users.some((user) => user.email.toLowerCase() === email)) {
          return { error: "An account with this email already exists." };
        }
        const userId = makeId("customer");
        const user: DemoUser = {
          ...input,
          email,
          passwordHash,
          role: "customer",
          id: userId,
          createdAt: new Date().toISOString(),
          addresses: [],
        };
        const nextState = { ...state, users: [...state.users, user], currentUserId: userId };
        set({
          users: nextState.users,
          currentUserId: userId,
          cartSessions: syncCartSession(nextState, state.items),
          activities: addActivity(nextState, "customer_registered"),
        });
        return { userId };
      },

      resetPassword: (email, passwordHash) => {
        const normalizedEmail = email.trim().toLowerCase();
        const user = get().users.find(
          (entry) => entry.email.toLowerCase() === normalizedEmail && entry.role === "customer",
        );
        if (!user) return false;
        set((state) => ({
          users: state.users.map((entry) =>
            entry.id === user.id ? { ...entry, passwordHash } : entry,
          ),
          activities: addActivity(state, "password_reset"),
        }));
        return true;
      },

      startSession: (userId) => {
        const state = get();
        const user = state.users.find((item) => item.id === userId);
        if (!user || user.restricted) return false;
        const nextState = { ...state, currentUserId: userId };
        set({
          currentUserId: userId,
          cartSessions: syncCartSession(nextState, state.items),
          activities: addActivity(nextState, "login"),
        });
        return true;
      },

      endSession: () =>
        set((state) => {
          const nextState = { ...state, currentUserId: null };
          return {
            currentUserId: null,
            cartSessions: syncCartSession(nextState, state.items),
            activities: addActivity(state, "logout"),
          };
        }),

      updateProfile: (patch) =>
        set((state) => ({
          users: state.users.map((user) =>
            user.id === state.currentUserId ? { ...user, ...patch } : user,
          ),
          activities: addActivity(state, "profile_updated"),
        })),

      addAddress: (address) =>
        set((state) => ({
          users: state.users.map((user) => {
            if (user.id !== state.currentUserId) return user;
            const shouldDefault = address.isDefault || user.addresses.length === 0;
            return {
              ...user,
              addresses: [
                ...user.addresses.map((item) => ({ ...item, isDefault: shouldDefault ? false : item.isDefault })),
                { ...address, id: makeId("address"), isDefault: shouldDefault },
              ],
            };
          }),
          activities: addActivity(state, "address_added"),
        })),

      updateAddress: (id, patch) =>
        set((state) => ({
          users: state.users.map((user) => {
            if (user.id !== state.currentUserId) return user;
            return {
              ...user,
              addresses: user.addresses.map((address) =>
                address.id === id ? { ...address, ...patch } : patch.isDefault ? { ...address, isDefault: false } : address,
              ),
            };
          }),
          activities: addActivity(state, "address_updated"),
        })),

      removeAddress: (id) =>
        set((state) => ({
          users: state.users.map((user) => {
            if (user.id !== state.currentUserId) return user;
            const removed = user.addresses.find((address) => address.id === id);
            const addresses = user.addresses.filter((address) => address.id !== id);
            if (removed?.isDefault && addresses.length) addresses[0] = { ...addresses[0], isDefault: true };
            return { ...user, addresses };
          }),
          activities: addActivity(state, "address_removed"),
        })),

      startCheckout: () => {
        const state = get();
        if (!state.items.length) return;
        const ownerId = state.currentUserId ?? state.sessionId;
        const existing = state.checkouts.find(
          (checkout) => checkout.ownerId === ownerId && checkout.status === "in-progress",
        );
        const checkout: DemoCheckout = existing ?? {
          id: makeId("checkout"),
          ownerId,
          customerName: formatOwnerName(state),
          stage: "initiated",
          status: "in-progress",
          startedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          details: {},
        };
        const checkouts = existing
          ? state.checkouts.map((item) => item.id === existing.id ? checkout : item)
          : [checkout, ...state.checkouts];
        set({
          checkouts,
          cartSessions: syncCartSession(state, state.items, "checkout", checkout.stage),
          activities: existing ? state.activities : addActivity(state, "checkout_initiated"),
        });
      },

      updateCheckout: (stage, details) =>
        set((state) => {
          const ownerId = state.currentUserId ?? state.sessionId;
          const active = state.checkouts.find(
            (checkout) => checkout.ownerId === ownerId && checkout.status === "in-progress",
          );
          const now = new Date().toISOString();
          const checkout: DemoCheckout = active
            ? { ...active, stage, updatedAt: now, details: { ...active.details, ...details } }
            : {
                id: makeId("checkout"),
                ownerId,
                customerName: formatOwnerName(state),
                stage,
                status: "in-progress",
                startedAt: now,
                updatedAt: now,
                details,
              };
          const action = stage === "delivery-address"
            ? "delivery_information_entered"
            : stage === "payment-method"
              ? "payment_method_selected"
              : "checkout_progressed";
          return {
            checkoutDraft: { ...state.checkoutDraft, ...details },
            checkouts: active
              ? state.checkouts.map((item) => item.id === active.id ? checkout : item)
              : [checkout, ...state.checkouts],
            cartSessions: syncCartSession(state, state.items, "checkout", stage),
            activities: active?.stage === stage ? state.activities : addActivity(state, action, stage),
          };
        }),

      placeOrder: (details) => {
        const state = get();
        if (!state.items.length) return { error: "Your cart is empty." };
        const orderItems = state.items.map((item) => {
          const product = state.products.find((entry) => entry.id === item.id);
          return { item, product };
        });
        const unavailable = orderItems.find(
          ({ item, product }) => !product || !product.published || (product.stock ?? 0) < item.quantity,
        );
        if (unavailable) {
          return { error: `${unavailable.item.name} is no longer available in the requested quantity.` };
        }

        const snapshotItems = orderItems.map(({ item, product }) => ({
          ...item,
          price: product!.discountPrice ?? product!.price,
          regularPrice: product!.price,
          image: product!.image,
          sku: product!.sku,
        }));
        const subtotal = snapshotItems.reduce((sum, item) => sum + item.regularPrice * item.quantity, 0);
        const total = snapshotItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const deliveryFee = details.deliveryMethod === "express"
          ? state.settings.expressDeliveryFee
          : state.settings.standardDeliveryFee;
        const user = state.users.find((entry) => entry.id === state.currentUserId);
        const customerName = `${details.firstName} ${details.lastName}`.trim();
        const orderId = `EMF-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
        const now = new Date().toISOString();
        const initialHistory: OrderHistoryEntry = {
          status: "Pending",
          changedAt: now,
          changedBy: "Customer",
        };
        const order: DemoOrder = {
          id: orderId,
          customerId: user?.id ?? state.sessionId,
          customerName: customerName || user?.fullName || "Guest",
          customerEmail: details.email,
          customerPhone: details.phone,
          items: snapshotItems,
          subtotal,
          discount: subtotal - total,
          deliveryFee,
          total: total + deliveryFee,
          paymentMethod: details.paymentMethod,
          paymentStatus: details.paymentMethod === "demo-card" ? "Paid (demo)" : "Pending",
          status: "Pending",
          delivery: {
            address: details.address,
            city: details.city,
            state: details.state,
            deliveryMethod: details.deliveryMethod,
          },
          createdAt: now,
          history: [initialHistory],
          notes: [],
        };
        const completedCheckouts = state.checkouts.map((checkout) =>
          checkout.ownerId === (state.currentUserId ?? state.sessionId) && checkout.status === "in-progress"
            ? { ...checkout, stage: "confirmation" as const, status: "completed" as const, updatedAt: now }
            : checkout,
        );
        set({
          orders: [order, ...state.orders],
          products: state.products.map((product) => {
            const orderedQuantity = snapshotItems
              .filter((item) => item.id === product.id)
              .reduce((sum, item) => sum + item.quantity, 0);
            return orderedQuantity ? { ...product, stock: Math.max(0, (product.stock ?? 0) - orderedQuantity) } : product;
          }),
          items: [],
          checkoutDraft: {},
          checkouts: completedCheckouts,
          cartSessions: syncCartSession(state, [], "completed", "confirmation"),
          activities: addActivity(state, "order_placed", `Order total: ₦${order.total.toLocaleString()}`, undefined, orderId),
        });
        return { orderId };
      },

      updateOrderStatus: (id, status) =>
        set((state) => {
          const order = state.orders.find((item) => item.id === id);
          if (!order || order.status === status) return state;
          const actor = state.users.find((user) => user.id === state.currentUserId)?.fullName ?? "Admin";
          const history: OrderHistoryEntry = { status, changedAt: new Date().toISOString(), changedBy: actor };
          const restoreStock =
            (status === "Cancelled" || status === "Refunded") &&
            order.status !== "Cancelled" &&
            order.status !== "Refunded";
          return {
            orders: state.orders.map((item) =>
              item.id === id
                ? {
                    ...item,
                    status,
                    paymentStatus: status === "Refunded" ? "Refunded" : item.paymentStatus,
                    history: [...item.history, history],
                  }
                : item,
            ),
            products: restoreStock
              ? state.products.map((product) => {
                  const quantity = order.items
                    .filter((item) => item.id === product.id)
                    .reduce((sum, item) => sum + item.quantity, 0);
                  return quantity ? { ...product, stock: (product.stock ?? 0) + quantity } : product;
                })
              : state.products,
            activities: addActivity(state, "admin_order_status_updated", status, undefined, id),
          };
        }),

      addOrderNote: (id, text) =>
        set((state) => {
          const note: OrderNote = {
            id: makeId("note"),
            author: state.users.find((user) => user.id === state.currentUserId)?.fullName ?? "Admin",
            text: text.trim(),
            createdAt: new Date().toISOString(),
          };
          if (!note.text) return state;
          return {
            orders: state.orders.map((order) => order.id === id ? { ...order, notes: [...order.notes, note] } : order),
            activities: addActivity(state, "admin_order_note_added", undefined, undefined, id),
          };
        }),

      updateCartStatus: (id, status) =>
        set((state) => ({
          cartSessions: state.cartSessions.map((cart) => cart.id === id ? { ...cart, status, updatedAt: new Date().toISOString() } : cart),
          activities: addActivity(state, "admin_cart_status_updated", status),
        })),

      updateSettings: (patch) =>
        set((state) => ({
          settings: { ...state.settings, ...patch },
          activities: addActivity(state, "store_settings_updated"),
        })),
    }),
    {
      name: "emifex-demo-store-v1",
      version: 3,
      skipHydration: true,
      partialize: (state) =>
        Object.fromEntries(
          Object.entries(state).filter(([key]) => key !== "hasHydrated"),
        ) as Omit<EcommerceState, "hasHydrated">,
      migrate: (persistedState, version) => {
        const previous = persistedState as Partial<EcommerceState>;
        if (version >= 3) return previous as Omit<EcommerceState, "hasHydrated">;
        const migratedProducts = (previous.products ?? initialProducts).map((product) => {
          const seed = initialProducts.find((item) => item.id === product.id);
          const normalized = normalizeProduct(product, seed);
          return {
            ...normalized,
            stock: version < 2 && product.stock === 0 && seed?.stock !== undefined ? seed.stock : normalized.stock,
            sizes: product.sizes?.length ? normalized.sizes : seed?.sizes ?? normalized.sizes,
            colors: product.colors?.length ? normalized.colors : seed?.colors ?? normalized.colors,
          };
        });
        return {
          ...previous,
          products: migratedProducts,
          categories: categoryList(migratedProducts, previous.categories ?? []),
        } as Omit<EcommerceState, "hasHydrated">;
      },
      onRehydrateStorage: () => (_state, error) => {
        if (error) console.error("Unable to restore the Emifex demo session.", error);
        useEcommerceStore.setState({ hasHydrated: true });
      },
      merge: (persistedState, currentState) => {
        const restored = {
          ...currentState,
          ...(persistedState as Partial<EcommerceState> | undefined),
        };
        if (persistedState) {
          const restoredProducts = (restored.products ?? initialProducts).map((product) =>
            normalizeProduct(product, initialProducts.find((seed) => seed.id === product.id)),
          );
          return {
            ...restored,
            products: restoredProducts,
            categories: categoryList(restoredProducts, restored.categories),
          };
        }
        const oldProducts = readLegacyState<{ products?: Product[] }>("emifex-products-v1");
        const oldCart = readLegacyState<{ items?: CartItem[] }>("emifex-cart-v3");
        const oldWishlist = readLegacyState<{ productIds?: number[] }>("emifex-wishlist-v1");
        const migratedProducts = (oldProducts?.products ?? currentState.products).map((product) =>
          normalizeProduct(product, initialProducts.find((seed) => seed.id === product.id)),
        );
        const migratedItems = oldCart?.items ?? currentState.items;
        return {
          ...restored,
          products: migratedProducts,
          categories: categoryList(migratedProducts, currentState.categories),
          items: migratedItems,
          productIds: oldWishlist?.productIds ?? currentState.productIds,
          cartSessions: migratedItems.length
            ? syncCartSession({ ...restored, products: migratedProducts }, migratedItems)
            : currentState.cartSessions,
        };
      },
    },
  ),
);

let hydrationStarted = false;

export function useDemoHydration() {
  useEffect(() => {
    if (!hydrationStarted) {
      hydrationStarted = true;
      void useEcommerceStore.persist.rehydrate();
    }
  }, []);
}

export function useProductCatalog() {
  useDemoHydration();
  const products = useEcommerceStore((state) => state.products);
  return products.filter((product) => product.published !== false && product.active !== false);
}

export function useAllProducts() {
  useDemoHydration();
  return useEcommerceStore((state) => state.products);
}
