import type { Product } from "@/data/product";

export type UserRole = "customer" | "admin";
export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Ready for dispatch"
  | "Shipped"
  | "Delivered"
  | "Cancelled"
  | "Refunded";
export type PaymentStatus = "Pending" | "Paid (demo)" | "Refunded";
export type CheckoutStage =
  | "initiated"
  | "customer-information"
  | "delivery-address"
  | "delivery-method"
  | "payment-method"
  | "confirmation";

export type Address = {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  isDefault: boolean;
};

export type DemoUser = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  restricted?: boolean;
  passwordHash?: string;
  createdAt: string;
  addresses: Address[];
};

export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  size?: string;
  color?: string;
};

export type CheckoutDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  deliveryMethod: "standard" | "express";
  paymentMethod: "demo-card" | "cash-on-delivery";
};

export type OrderItem = CartItem & {
  regularPrice: number;
  sku?: string;
};

export type OrderHistoryEntry = {
  status: OrderStatus;
  changedAt: string;
  changedBy: string;
  note?: string;
};

export type OrderNote = {
  id: string;
  author: string;
  text: string;
  createdAt: string;
};

export type DemoOrder = {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  paymentMethod: CheckoutDetails["paymentMethod"];
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  delivery: Pick<CheckoutDetails, "address" | "city" | "state" | "deliveryMethod">;
  createdAt: string;
  history: OrderHistoryEntry[];
  notes: OrderNote[];
};

export type DemoActivity = {
  id: string;
  actorId: string;
  actorName: string;
  action: string;
  productId?: number;
  productName?: string;
  orderId?: string;
  details?: string;
  createdAt: string;
};

export type DemoCartSession = {
  id: string;
  ownerId: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: "active" | "checkout" | "completed" | "abandoned";
  checkoutStage?: CheckoutStage;
  createdAt: string;
  updatedAt: string;
};

export type DemoCheckout = {
  id: string;
  ownerId: string;
  customerName: string;
  stage: CheckoutStage;
  status: "in-progress" | "completed" | "abandoned";
  startedAt: string;
  updatedAt: string;
  details: Partial<CheckoutDetails>;
};

export type DemoCategory = {
  id: string;
  name: string;
  description: string;
};

export type DemoSettings = {
  standardDeliveryFee: number;
  expressDeliveryFee: number;
  lowStockThreshold: number;
  storeName: string;
};

export type ProductInput = Omit<Product, "id">;
