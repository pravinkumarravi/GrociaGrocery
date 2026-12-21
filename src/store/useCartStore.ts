import { create } from "zustand";
import type { CartItem, DeliveryMethod, PaymentMethodId, Product } from "../types";
import { DELIVERY_DAYS, PRODUCTS } from "../data/mockData";

interface CartState {
  items: CartItem[];
  address: string;
  deliveryMethod: DeliveryMethod;
  selectedDayIndex: number;
  couponCode: string;
  discountPercent: number;
  deliveryFee: number;
  paymentMethod: PaymentMethodId;
  lastOrderTotal: number;
  lastOrderSubtotal: number;
  lastOrderDeliveryFee: number;
  lastOrderDiscount: number;
  lastPaymentMethod: PaymentMethodId;

  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  setSelectedDayIndex: (index: number) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  setPaymentMethod: (method: PaymentMethodId) => void;
  setAddress: (address: string) => void;
  confirmOrder: () => void;
  getSubtotal: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

const defaultCarrots = PRODUCTS.find((p) => p.id === "carrots") ?? PRODUCTS[0];

export const useCartStore = create<CartState>((set, get) => ({
  items: [{ product: defaultCarrots, quantity: 1 }],
  address: "Home, USA, 12357825",
  deliveryMethod: "delivery",
  selectedDayIndex: 3, // Fri 23
  couponCode: "",
  discountPercent: 0,
  deliveryFee: 2.0,
  paymentMethod: "visa",
  lastOrderTotal: 22.0,
  lastOrderSubtotal: 20.0,
  lastOrderDeliveryFee: 2.0,
  lastOrderDiscount: 0,
  lastPaymentMethod: "visa",

  addToCart: (product, qty = 1) =>
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
          ),
        };
      }
      return { items: [...state.items, { product, quantity: qty }] };
    }),

  removeFromCart: (productId) =>
    set((state) => ({
      items: state.items.filter((i) => i.product.id !== productId),
    })),

  updateQuantity: (productId, qty) =>
    set((state) => {
      if (qty <= 0) {
        return { items: state.items.filter((i) => i.product.id !== productId) };
      }
      return {
        items: state.items.map((i) =>
          i.product.id === productId ? { ...i, quantity: qty } : i
        ),
      };
    }),

  clearCart: () => set({ items: [], couponCode: "", discountPercent: 0 }),

  setDeliveryMethod: (deliveryMethod) =>
    set({
      deliveryMethod,
      deliveryFee: deliveryMethod === "pickup" ? 0 : 2.0,
    }),

  setSelectedDayIndex: (selectedDayIndex) =>
    set({
      selectedDayIndex: Math.max(0, Math.min(DELIVERY_DAYS.length - 1, selectedDayIndex)),
    }),

  applyCoupon: (code) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === "GROCIA10" || normalized === "SAVE10" || normalized === "FRESH50") {
      set({
        couponCode: normalized,
        discountPercent: normalized === "FRESH50" ? 20 : 10,
      });
      return true;
    }
    return false;
  },

  removeCoupon: () => set({ couponCode: "", discountPercent: 0 }),

  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  setAddress: (address) => set({ address }),

  confirmOrder: () => {
    const state = get();
    const subtotal = state.getSubtotal();
    const fee = state.items.length > 0 ? state.deliveryFee : 0;
    const discountAmount = (subtotal * state.discountPercent) / 100;
    const total = Math.max(0, subtotal + fee - discountAmount);
    set({
      lastOrderSubtotal: subtotal,
      lastOrderDeliveryFee: fee,
      lastOrderDiscount: discountAmount,
      lastOrderTotal: total,
      lastPaymentMethod: state.paymentMethod,
      items: [],
      couponCode: "",
      discountPercent: 0,
    });
  },

  getSubtotal: () =>
    get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),

  getTotal: () => {
    const state = get();
    if (state.items.length === 0) return 0;
    const subtotal = state.getSubtotal();
    const discountAmount = (subtotal * state.discountPercent) / 100;
    return Math.max(0, subtotal + state.deliveryFee - discountAmount);
  },

  getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
}));
