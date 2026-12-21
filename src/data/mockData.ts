import type { Category, DeliveryDay, Product } from "../types";

export const ONBOARDING_IMAGE =
  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=85&auto=format&fit=crop";

export const OFFER_BANNER_IMAGE =
  "https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=700&q=85&auto=format&fit=crop";

export const CATEGORIES: Category[] = [
  { id: "veggie", name: "Veggie", emoji: "🥦", bgColor: "#E8F6E3" },
  { id: "fruits", name: "Fruits", emoji: "🍎", bgColor: "#FDECEC" },
  { id: "meats", name: "Meats", emoji: "🥩", bgColor: "#FDEEE9" },
  { id: "bread", name: "Bread", emoji: "🥐", bgColor: "#FDF4E3" },
  { id: "dairy", name: "Dairy", emoji: "🥛", bgColor: "#EBF4FE" },
];

export const SEARCH_SUGGESTIONS = [
  { id: "bakery", label: "Bakery & Biscuits", emoji: "🍪", query: "Bread" },
  { id: "coffee", label: "Coffee", emoji: "☕", query: "Coffee" },
  { id: "bread", label: "Bread", emoji: "🍞", query: "Bread" },
  { id: "egg", label: "Egg", emoji: "🥚", query: "Egg" },
  { id: "milk", label: "Milk", emoji: "🥛", query: "Milk" },
];

export const DELIVERY_DAYS: DeliveryDay[] = [
  { dayShort: "Tue", date: 20, month: "Feb", fullLabel: "Tue, 20 Feb 2026" },
  { dayShort: "Wed", date: 21, month: "Feb", fullLabel: "Wed, 21 Feb 2026" },
  { dayShort: "Thu", date: 22, month: "Feb", fullLabel: "Thu, 22 Feb 2026" },
  { dayShort: "Fri", date: 23, month: "Feb", fullLabel: "Fri, 23 Feb 2026" },
  { dayShort: "Sat", date: 24, month: "Feb", fullLabel: "Sat, 24 Feb 2026" },
  { dayShort: "Sun", date: 25, month: "Feb", fullLabel: "Sun, 25 Feb 2026" },
  { dayShort: "Mon", date: 26, month: "Feb", fullLabel: "Mon, 26 Feb 2026" },
];

export const PRODUCTS: Product[] = [
  {
    id: "carrots",
    name: "Organic Carrots",
    store: "Local Shop",
    weight: "500 g",
    price: 20.0,
    originalPrice: 25.0,
    discountBadge: "20% OFF",
    category: "veggie",
    inStock: true,
    rating: 4.9,
    popularity: 98,
    emoji: "🥕",
    bgTint: "#FFF3E8",
    image:
      "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&q=85&auto=format&fit=crop",
    description:
      "Fresh and tender organic carrots sourced directly from local farms. Naturally sweet, crisp, and packed with beta-carotene and vitamins — ideal for roasting, juicing, or snacking.",
  },
  {
    id: "tomatoes",
    name: "Orange Tomatoes",
    store: "Local Shop",
    weight: "500 g",
    price: 12.0,
    originalPrice: 18.0,
    discountBadge: "33% OFF",
    category: "veggie",
    inStock: true,
    rating: 4.8,
    popularity: 95,
    emoji: "🍅",
    bgTint: "#FDECEC",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600&q=85&auto=format&fit=crop",
    description:
      "Sun-ripened vine tomatoes bursting with juicy sweetness and rich flavor. Hand-picked daily to guarantee peak freshness for salads, sauces, and sandwiches.",
  },
  {
    id: "avocado",
    name: "Ripe Avocado",
    store: "Green Market",
    weight: "2 pcs",
    price: 15.0,
    originalPrice: 20.0,
    discountBadge: "25% OFF",
    category: "fruits",
    inStock: true,
    rating: 4.9,
    popularity: 96,
    emoji: "🥑",
    bgTint: "#EDF7E7",
    image:
      "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&q=85&auto=format&fit=crop",
    description:
      "Creamy Hass avocados ready to slice and enjoy. Rich in heart-healthy fats and potassium, perfect for toast, guacamole, and fresh grain bowls.",
  },
  {
    id: "bananas",
    name: "Organic Bananas",
    store: "Fresh Farm",
    weight: "1 kg",
    price: 8.5,
    originalPrice: 10.5,
    discountBadge: "19% OFF",
    category: "fruits",
    inStock: true,
    rating: 4.7,
    popularity: 92,
    emoji: "🍌",
    bgTint: "#FEF9E3",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&q=85&auto=format&fit=crop",
    description:
      "Sweet, naturally ripened organic bananas full of energy and potassium. A wholesome everyday snack for smoothies, baking, or breakfast bowls.",
  },
  {
    id: "broccoli",
    name: "Fresh Broccoli",
    store: "Local Shop",
    weight: "400 g",
    price: 11.0,
    originalPrice: 14.0,
    discountBadge: "21% OFF",
    category: "veggie",
    inStock: true,
    rating: 4.6,
    popularity: 88,
    emoji: "🥦",
    bgTint: "#EBF6E8",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600&q=85&auto=format&fit=crop",
    description:
      "Crisp, vibrant green broccoli crowns harvested at peak maturity. Loaded with fiber and vitamin C — delicious steamed, stir-fried, or roasted.",
  },
  {
    id: "watermelon",
    name: "Watermelon",
    store: "Orchard Direct",
    weight: "2.5 kg",
    price: 14.0,
    category: "fruits",
    inStock: true,
    rating: 4.8,
    popularity: 90,
    emoji: "🍉",
    bgTint: "#FDECEE",
    image:
      "https://images.unsplash.com/photo-1563114773-84221bd6223d?w=600&q=85&auto=format&fit=crop",
    description:
      "Refreshing seedless watermelon with crisp ruby-red flesh and honeyed sweetness. Chilled and ready to serve for warm-weather hydration.",
  },
  {
    id: "milk",
    name: "Fresh Whole Milk",
    store: "Dairy Co.",
    weight: "1 L",
    price: 5.5,
    category: "dairy",
    inStock: true,
    rating: 4.7,
    popularity: 91,
    emoji: "🥛",
    bgTint: "#EFF5FC",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=85&auto=format&fit=crop",
    description:
      "Creamy pasture-raised whole milk bottled fresh every morning. Rich in calcium and natural flavor for coffee, cereal, and baking.",
  },
  {
    id: "eggs",
    name: "Brown Eggs",
    store: "Meadow Farm",
    weight: "12 pcs",
    price: 7.0,
    category: "dairy",
    inStock: true,
    rating: 4.9,
    popularity: 93,
    emoji: "🥚",
    bgTint: "#FCF3E7",
    image:
      "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600&q=85&auto=format&fit=crop",
    description:
      "Free-range farm-fresh brown eggs with golden yolks. Packed with protein for hearty breakfasts, omelets, and homemade pastries.",
  },
  {
    id: "strawberries",
    name: "Strawberries",
    store: "Berry Patch",
    weight: "250 g",
    price: 9.5,
    originalPrice: 12.0,
    discountBadge: "20% OFF",
    category: "fruits",
    inStock: true,
    rating: 4.8,
    popularity: 89,
    emoji: "🍓",
    bgTint: "#FDECEF",
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&q=85&auto=format&fit=crop",
    description:
      "Sweet, fragrant red strawberries carefully packed to protect their delicate skin. Enjoy fresh, over yogurt, or blended into smoothies.",
  },
  {
    id: "bread",
    name: "Artisan Bread",
    store: "Corner Bakery",
    weight: "450 g",
    price: 6.5,
    category: "bread",
    inStock: true,
    rating: 4.8,
    popularity: 86,
    emoji: "🍞",
    bgTint: "#FDF4E6",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=85&auto=format&fit=crop",
    description:
      "Freshly baked crusty sourdough loaf with a soft, airy crumb. Made with organic wheat flour and slow-fermented for deep flavor.",
  },
  {
    id: "spinach",
    name: "Baby Spinach",
    store: "Green Market",
    weight: "200 g",
    price: 6.0,
    category: "veggie",
    inStock: true,
    rating: 4.7,
    popularity: 84,
    emoji: "🥬",
    bgTint: "#E9F5E6",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&q=85&auto=format&fit=crop",
    description:
      "Triple-washed tender baby spinach leaves ready straight from the pack. Crisp and nutrient-dense for salads, wraps, and green smoothies.",
  },
  {
    id: "apples",
    name: "Honeycrisp Apple",
    store: "Orchard Direct",
    weight: "1 kg",
    price: 10.0,
    category: "fruits",
    inStock: true,
    rating: 4.8,
    popularity: 87,
    emoji: "🍎",
    bgTint: "#FDEEEE",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&q=85&auto=format&fit=crop",
    description:
      "Crisp, juicy Honeycrisp apples with a balanced sweet-tart snap. Freshly harvested from cool-climate orchards.",
  },
];
