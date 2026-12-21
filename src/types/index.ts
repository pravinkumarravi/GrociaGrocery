export type ScreenName =
  | "splash"
  | "onboarding"
  | "login"
  | "home"
  | "search"
  | "freshProducts"
  | "productDetails"
  | "cart"
  | "payment"
  | "paymentSuccess"
  | "favorites"
  | "profile";

export type CategoryId = "all" | "veggie" | "fruits" | "meats" | "bread" | "dairy";

export type DeliveryMethod = "delivery" | "pickup";

export type PaymentMethodId = "add" | "master" | "gpay" | "visa" | "paypal";

export interface Category {
  id: Exclude<CategoryId, "all">;
  name: string;
  emoji: string;
  bgColor: string;
}

export interface Product {
  id: string;
  name: string;
  store: string;
  weight: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  category: Exclude<CategoryId, "all">;
  inStock: boolean;
  rating: number;
  description: string;
  image: string;
  bgTint: string;
  emoji: string;
  popularity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DeliveryDay {
  dayShort: string;
  date: number;
  month: string;
  fullLabel: string;
}
