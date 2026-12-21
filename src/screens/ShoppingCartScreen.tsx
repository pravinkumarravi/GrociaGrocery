import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DELIVERY_DAYS, PRODUCTS } from "../data/mockData";
import { useCartStore } from "../store/useCartStore";
import { useNavStore } from "../store/useNavStore";

export function ShoppingCartScreen() {
  const insets = useSafeAreaInsets();
  const goBack = useNavStore((s) => s.goBack);
  const navigate = useNavStore((s) => s.navigate);
  const openDeliveryMethod = useNavStore((s) => s.openDeliveryMethod);
  const openDeliveryDays = useNavStore((s) => s.openDeliveryDays);

  const items = useCartStore((s) => s.items);
  const address = useCartStore((s) => s.address);
  const deliveryMethod = useCartStore((s) => s.deliveryMethod);
  const selectedDayIndex = useCartStore((s) => s.selectedDayIndex);
  const deliveryFee = useCartStore((s) => s.deliveryFee);
  const couponCode = useCartStore((s) => s.couponCode);
  const discountPercent = useCartStore((s) => s.discountPercent);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const addToCart = useCartStore((s) => s.addToCart);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const subtotal = useCartStore((s) => s.getSubtotal());
  const total = useCartStore((s) => s.getTotal());

  const [couponOpen, setCouponOpen] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  const selectedDay = DELIVERY_DAYS[selectedDayIndex];
  const recommended = PRODUCTS.filter((p) => !items.some((i) => i.product.id === p.id)).slice(0, 5);
  const discountAmount = (subtotal * discountPercent) / 100;

  const handleApplyCoupon = () => {
    const ok = applyCoupon(couponInput);
    if (ok) {
      setCouponError("");
      setCouponOpen(false);
      setCouponInput("");
    } else {
      setCouponError("Try GROCIA10 or FRESH50");
    }
  };

  return (
    <View className="flex-1 bg-surface-alt">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 12),
          paddingBottom: 120,
          paddingHorizontal: 20,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity
            onPress={goBack}
            className="h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]"
          >
            <Ionicons name="chevron-back" size={20} color="#151A13" />
          </TouchableOpacity>
          <Text className="text-[18px] font-extrabold text-ink">Shopping Cart</Text>
          <View className="h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]">
            <Ionicons name="cart-outline" size={18} color="#151A13" />
          </View>
        </View>

        {/* Deliver to row */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={openDeliveryMethod}
          className="flex-row items-center rounded-2xl bg-white border border-[#EEF2ED] p-3.5 mb-3"
        >
          <View className="h-10 w-10 items-center justify-center rounded-full bg-[#FDECEC]">
            <Ionicons name="location" size={18} color="#EF4444" />
          </View>
          <View className="ml-3 flex-1">
            <Text className="text-[11px] font-medium text-ink-subtle">
              {deliveryMethod === "delivery" ? "Delivery to" : "Pickup from"}
            </Text>
            <Text className="text-[14px] font-bold text-ink" numberOfLines={1}>
              {deliveryMethod === "delivery" ? address : "Grocia Local Market"}
            </Text>
          </View>
          <Ionicons name="chevron-down" size={18} color="#151A13" />
        </TouchableOpacity>

        {/* Cart Card */}
        <View className="rounded-3xl bg-white border border-[#EEF2ED] p-4">
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={openDeliveryDays}
            className="flex-row items-center justify-between border-b border-[#F1F4F0] pb-3 mb-3"
          >
            <View className="flex-row items-center gap-2">
              <Ionicons name="time-outline" size={17} color="#2E6319" />
              <Text className="text-[13px] font-bold text-ink">
                Delivery in 10 min • {selectedDay.dayShort}, {selectedDay.date} {selectedDay.month}
              </Text>
            </View>
            <Ionicons name="calendar-outline" size={16} color="#2E6319" />
          </TouchableOpacity>

          {items.length === 0 ? (
            <View className="items-center py-8">
              <Text className="text-4xl mb-2">🛒</Text>
              <Text className="text-[15px] font-bold text-ink">Your cart is empty</Text>
              <Text className="mt-1 text-[12px] text-ink-muted">
                Add fresh produce to get started
              </Text>
            </View>
          ) : (
            items.map(({ product, quantity }) => (
              <View
                key={product.id}
                className="flex-row items-center py-2.5 border-b border-[#F4F6F3] last:border-b-0"
              >
                <View
                  className="h-16 w-16 overflow-hidden rounded-2xl items-center justify-center"
                  style={{ backgroundColor: product.bgTint }}
                >
                  <Image
                    source={{ uri: product.image }}
                    className="h-full w-full"
                    resizeMode="cover"
                  />
                </View>
                <View className="ml-3 flex-1">
                  <Text className="text-[14px] font-bold text-ink" numberOfLines={1}>
                    {product.name}
                  </Text>
                  <Text className="text-[11px] text-ink-subtle">{product.weight}</Text>
                  <Text className="mt-1 text-[14px] font-extrabold text-ink">
                    ${(product.price * quantity).toFixed(2)}
                  </Text>
                </View>
                <View className="flex-row items-center rounded-full bg-surface-alt border border-[#E6ECE3] p-1">
                  <TouchableOpacity
                    onPress={() => updateQuantity(product.id, quantity - 1)}
                    className="h-7 w-7 items-center justify-center rounded-full bg-white"
                  >
                    <Ionicons name="remove" size={14} color="#151A13" />
                  </TouchableOpacity>
                  <Text className="mx-2.5 text-[13px] font-bold text-ink">{quantity}</Text>
                  <TouchableOpacity
                    onPress={() => updateQuantity(product.id, quantity + 1)}
                    className="h-7 w-7 items-center justify-center rounded-full bg-brand"
                  >
                    <Ionicons name="add" size={14} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}

          <TouchableOpacity
            onPress={() => navigate("freshProducts", { category: "all" })}
            className="mt-3 flex-row items-center justify-center gap-1.5 rounded-full border border-dashed border-[#CBD7C6] py-2.5"
          >
            <Ionicons name="add" size={16} color="#2E6319" />
            <Text className="text-[13px] font-semibold text-brand">Add more items</Text>
          </TouchableOpacity>
        </View>

        {/* Coupon bar */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setCouponOpen((v) => !v)}
          className="mt-3 flex-row items-center justify-between rounded-2xl bg-[#EAF8E2] px-4 py-3.5"
        >
          <View className="flex-row items-center gap-2.5">
            <Ionicons name="pricetag" size={17} color="#2E6319" />
            <Text className="text-[13px] font-bold text-[#224B12]">
              {couponCode
                ? `Coupon ${couponCode} (${discountPercent}% OFF)`
                : "Have a coupon or offer?"}
            </Text>
          </View>
          {couponCode ? (
            <TouchableOpacity onPress={removeCoupon}>
              <Text className="text-[12px] font-bold text-[#EF4444]">Remove</Text>
            </TouchableOpacity>
          ) : (
            <Ionicons
              name={couponOpen ? "chevron-up" : "chevron-forward"}
              size={16}
              color="#2E6319"
            />
          )}
        </TouchableOpacity>

        {couponOpen && !couponCode && (
          <View className="mt-2 rounded-2xl bg-white border border-[#EEF2ED] p-3">
            <View className="flex-row items-center gap-2">
              <TextInput
                value={couponInput}
                onChangeText={setCouponInput}
                placeholder="Enter code (e.g. GROCIA10)"
                placeholderTextColor="#9AA397"
                autoCapitalize="characters"
                className="flex-1 rounded-full bg-surface-alt px-4 py-2 text-[13px] text-ink"
              />
              <TouchableOpacity
                onPress={handleApplyCoupon}
                className="rounded-full bg-brand px-4 py-2"
              >
                <Text className="text-[12px] font-bold text-white">Apply</Text>
              </TouchableOpacity>
            </View>
            {couponError.length > 0 && (
              <Text className="mt-1.5 ml-2 text-[11px] text-[#EF4444]">{couponError}</Text>
            )}
          </View>
        )}

        {/* Billing Details */}
        <View className="mt-4 rounded-3xl bg-white border border-[#EEF2ED] p-4">
          <Text className="text-[16px] font-extrabold text-ink mb-3">Billing Details</Text>
          <View className="flex-row justify-between py-1.5">
            <Text className="text-[13px] text-ink-muted">Subtotal</Text>
            <Text className="text-[13px] font-bold text-ink">${subtotal.toFixed(2)}</Text>
          </View>
          <View className="flex-row justify-between py-1.5">
            <Text className="text-[13px] text-ink-muted">Delivery Fee</Text>
            <Text className="text-[13px] font-bold text-ink">
              ${(items.length > 0 ? deliveryFee : 0).toFixed(2)}
            </Text>
          </View>
          <View className="flex-row justify-between py-1.5">
            <Text className="text-[13px] text-ink-muted">Discount</Text>
            <Text className="text-[13px] font-bold text-[#EF4444]">
              {discountPercent > 0 ? `-$${discountAmount.toFixed(2)} (${discountPercent}%)` : "0%"}
            </Text>
          </View>
          <View className="mt-2 flex-row justify-between border-t border-[#EEF2ED] pt-3">
            <Text className="text-[15px] font-extrabold text-ink">Total</Text>
            <Text className="text-[16px] font-extrabold text-ink">${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* You May Also Like */}
        <View className="mt-5 mb-2.5 flex-row items-center justify-between">
          <Text className="text-[16px] font-extrabold text-ink">You May Also Like</Text>
          <TouchableOpacity onPress={() => navigate("freshProducts", { category: "all" })}>
            <Text className="text-[12px] font-semibold text-brand">See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-1">
          {recommended.map((p) => (
            <TouchableOpacity
              key={p.id}
              activeOpacity={0.85}
              onPress={() => addToCart(p, 1)}
              className="mx-1.5 w-28 rounded-2xl bg-white border border-[#EEF2ED] p-2 items-center"
            >
              <View
                className="h-16 w-full overflow-hidden rounded-xl"
                style={{ backgroundColor: p.bgTint }}
              >
                <Image source={{ uri: p.image }} className="h-full w-full" resizeMode="cover" />
              </View>
              <Text className="mt-1.5 text-[11px] font-bold text-ink" numberOfLines={1}>
                {p.name}
              </Text>
              <Text className="text-[11px] font-semibold text-brand">
                +${p.price.toFixed(2)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>

      {/* Bottom Sticky Checkout Bar */}
      <View
        className="absolute bottom-0 left-0 right-0 flex-row items-center justify-between border-t border-[#EEF2ED] bg-white px-5 pt-3"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      >
        <View className="rounded-full bg-surface-alt px-5 py-3">
          <Text className="text-[17px] font-extrabold text-ink">${total.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.88}
          disabled={items.length === 0}
          onPress={() => navigate("payment")}
          className={`flex-1 ml-3 h-12 items-center justify-center rounded-full ${
            items.length === 0 ? "bg-[#C7D2C3]" : "bg-brand"
          }`}
        >
          <Text className="text-[15px] font-bold text-white">Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
