import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavStore } from "../store/useNavStore";
import { useCartStore } from "../store/useCartStore";

export function PaymentSuccessScreen() {
  const insets = useSafeAreaInsets();
  const replace = useNavStore((s) => s.replace);
  const subtotal = useCartStore((s) => s.lastOrderSubtotal);
  const deliveryFee = useCartStore((s) => s.lastOrderDeliveryFee);
  const discount = useCartStore((s) => s.lastOrderDiscount);
  const total = useCartStore((s) => s.lastOrderTotal);
  const method = useCartStore((s) => s.lastPaymentMethod);

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: Math.max(insets.top, 14),
          paddingBottom: 110,
          paddingHorizontal: 22,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => replace("home")}
            className="h-10 w-10 items-center justify-center rounded-full bg-surface-alt border border-[#EEF2ED]"
          >
            <Ionicons name="chevron-back" size={20} color="#151A13" />
          </TouchableOpacity>
          <Text className="text-[17px] font-extrabold text-ink">Success</Text>
          <View className="h-10 w-10" />
        </View>

        {/* Checkmark + confetti */}
        <View className="mt-10 items-center justify-center">
          <View className="relative h-40 w-56 items-center justify-center">
            <View className="absolute left-6 top-6 h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
            <View className="absolute right-8 top-4 h-3 w-3 rounded-full bg-[#38BDF8]" />
            <View className="absolute left-10 bottom-8 h-2.5 w-2.5 rounded-full bg-[#FB7185]" />
            <View className="absolute right-6 bottom-6 h-3 w-3 rounded-full bg-[#34D399]" />
            <View className="absolute right-14 top-12 h-2 w-2 rounded-full bg-[#A78BFA]" />
            <View className="absolute left-14 top-2 h-2 w-2 rounded-full bg-[#10B981]" />

            <View className="h-28 w-28 items-center justify-center rounded-full bg-[#1DB98B]">
              <Ionicons name="checkmark" size={58} color="#FFFFFF" />
            </View>
          </View>

          <Text className="mt-2 text-[22px] font-extrabold text-ink">
            Payment Successful
          </Text>
          <Text className="mt-1 text-[13px] text-ink-muted">
            Your fresh groceries are on the way!
          </Text>
        </View>

        {/* Billing Details */}
        <View className="mt-8 rounded-3xl bg-surface-alt border border-[#EEF2ED] p-5">
          <Text className="text-[16px] font-extrabold text-ink mb-3">Billing Details</Text>
          <View className="flex-row justify-between py-1.5">
            <Text className="text-[13px] text-ink-muted">Subtotal</Text>
            <Text className="text-[13px] font-bold text-ink">${subtotal.toFixed(2)}</Text>
          </View>
          <View className="flex-row justify-between py-1.5">
            <Text className="text-[13px] text-ink-muted">Delivery Fee</Text>
            <Text className="text-[13px] font-bold text-ink">${deliveryFee.toFixed(2)}</Text>
          </View>
          <View className="flex-row justify-between py-1.5">
            <Text className="text-[13px] text-ink-muted">Discount</Text>
            <Text className="text-[13px] font-bold text-[#EF4444]">
              {discount > 0 ? `-$${discount.toFixed(2)}` : "0%"}
            </Text>
          </View>
          <View className="mt-2 flex-row justify-between border-t border-[#E6ECE3] pt-3">
            <Text className="text-[15px] font-extrabold text-ink">Total</Text>
            <Text className="text-[16px] font-extrabold text-ink">${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Payment Information */}
        <Text className="mt-6 mb-2.5 text-[15px] font-extrabold text-ink">
          Payment Information
        </Text>
        <View className="flex-row items-center justify-between rounded-2xl bg-surface-alt border border-[#EEF2ED] px-4 py-3.5">
          <View className="flex-row items-center gap-3">
            <Text className="text-[14px] font-extrabold text-[#1A1F71] uppercase">
              {method === "add" ? "CARD" : method}
            </Text>
            <Text className="text-[13px] font-medium text-ink-muted">
              •••• •••• •••• 3456
            </Text>
          </View>
          <View className="h-5 w-5 items-center justify-center rounded-full bg-brand">
            <Ionicons name="checkmark" size={12} color="#FFFFFF" />
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View
        className="absolute bottom-0 left-0 right-0 border-t border-[#EEF2ED] bg-white px-5 pt-3"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      >
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => replace("home")}
          className="h-14 w-full items-center justify-center rounded-full bg-brand"
        >
          <Text className="text-[16px] font-bold text-white">Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
