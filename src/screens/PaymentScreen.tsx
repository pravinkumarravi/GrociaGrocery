import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavStore } from "../store/useNavStore";
import { useCartStore } from "../store/useCartStore";
import type { PaymentMethodId } from "../types";

const PAYMENT_METHODS: { id: PaymentMethodId; label: string; badge: string; bg: string; color: string }[] = [
  { id: "add", label: "Add", badge: "+", bg: "#2E6319", color: "#FFFFFF" },
  { id: "master", label: "Master", badge: "MC", bg: "#FFF1EB", color: "#EB001B" },
  { id: "gpay", label: "G Pay", badge: "G", bg: "#EFF6FF", color: "#2563EB" },
  { id: "visa", label: "Visa", badge: "VISA", bg: "#EEF2FF", color: "#1A1F71" },
  { id: "paypal", label: "PayPal", badge: "P", bg: "#EBF5FF", color: "#003087" },
];

export function PaymentScreen() {
  const insets = useSafeAreaInsets();
  const goBack = useNavStore((s) => s.goBack);
  const navigate = useNavStore((s) => s.navigate);
  const openDeliveryMethod = useNavStore((s) => s.openDeliveryMethod);
  const address = useCartStore((s) => s.address);
  const paymentMethod = useCartStore((s) => s.paymentMethod);
  const setPaymentMethod = useCartStore((s) => s.setPaymentMethod);
  const confirmOrder = useCartStore((s) => s.confirmOrder);

  const [holder, setHolder] = useState("Alex Morgan");
  const [cardNumber, setCardNumber] = useState("1234 5678 9012 3456");
  const [expiry, setExpiry] = useState("09/2028");
  const [cvc, setCvc] = useState("246");

  const handleConfirm = () => {
    confirmOrder();
    navigate("paymentSuccess");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-surface-alt"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 12),
          paddingBottom: 110,
          paddingHorizontal: 20,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between mb-5">
          <TouchableOpacity
            onPress={goBack}
            className="h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]"
          >
            <Ionicons name="chevron-back" size={20} color="#151A13" />
          </TouchableOpacity>
          <Text className="text-[18px] font-extrabold text-ink">Payment</Text>
          <TouchableOpacity
            onPress={() => navigate("cart")}
            className="h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]"
          >
            <Ionicons name="cart-outline" size={18} color="#151A13" />
          </TouchableOpacity>
        </View>

        {/* Deliver To Card */}
        <Text className="text-[15px] font-extrabold text-ink mb-2.5">Deliver To</Text>
        <View className="flex-row items-center rounded-2xl bg-white border border-[#EEF2ED] p-3.5 mb-6">
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-[#D9F7C5]">
            <Ionicons name="location" size={22} color="#2E6319" />
          </View>
          <View className="ml-3 flex-1">
            <Text className="text-[14px] font-bold text-ink">Recipient</Text>
            <Text className="mt-0.5 text-[12px] text-ink-muted" numberOfLines={1}>
              {address}
            </Text>
            <Text className="text-[11px] text-ink-subtle">Arrives within 10–15 min</Text>
          </View>
          <TouchableOpacity onPress={openDeliveryMethod} className="px-2 py-1">
            <Text className="text-[12px] font-bold text-brand">Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Payment Method Selector */}
        <Text className="text-[15px] font-extrabold text-ink mb-3">Payment Method</Text>
        <View className="flex-row justify-between mb-6">
          {PAYMENT_METHODS.map((m) => {
            const active = paymentMethod === m.id;
            return (
              <TouchableOpacity
                key={m.id}
                activeOpacity={0.8}
                onPress={() => setPaymentMethod(m.id)}
                className="items-center"
              >
                <View
                  className="h-14 w-14 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: m.bg,
                    borderWidth: active ? 2.5 : 1,
                    borderColor: active ? "#2E6319" : "#E6ECE3",
                  }}
                >
                  <Text
                    className="font-extrabold"
                    style={{
                      color: m.color,
                      fontSize: m.badge.length > 2 ? 11 : m.badge === "+" ? 24 : 15,
                    }}
                  >
                    {m.badge}
                  </Text>
                </View>
                <Text
                  className={`mt-1.5 text-[11px] font-semibold ${
                    active ? "text-brand" : "text-ink-muted"
                  }`}
                >
                  {m.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Card Form */}
        <View className="gap-4">
          <View>
            <Text className="mb-1.5 ml-1 text-[12px] font-semibold text-ink-muted">
              Cardholder Name
            </Text>
            <TextInput
              value={holder}
              onChangeText={setHolder}
              className="h-13 rounded-2xl border border-[#E6ECE3] bg-white px-4 py-3 text-[14px] text-ink"
            />
          </View>

          <View>
            <Text className="mb-1.5 ml-1 text-[12px] font-semibold text-ink-muted">
              Card Number
            </Text>
            <TextInput
              value={cardNumber}
              onChangeText={setCardNumber}
              keyboardType="numeric"
              className="h-13 rounded-2xl border border-[#E6ECE3] bg-white px-4 py-3 text-[14px] text-ink"
            />
          </View>

          <View className="flex-row gap-3">
            <View className="flex-1">
              <Text className="mb-1.5 ml-1 text-[12px] font-semibold text-ink-muted">
                Expiry Date
              </Text>
              <TextInput
                value={expiry}
                onChangeText={setExpiry}
                className="h-13 rounded-2xl border border-[#E6ECE3] bg-white px-4 py-3 text-[14px] text-ink"
              />
            </View>
            <View className="flex-1">
              <Text className="mb-1.5 ml-1 text-[12px] font-semibold text-ink-muted">
                CVC
              </Text>
              <TextInput
                value={cvc}
                onChangeText={setCvc}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
                className="h-13 rounded-2xl border border-[#E6ECE3] bg-white px-4 py-3 text-[14px] text-ink"
              />
            </View>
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
          onPress={handleConfirm}
          className="h-14 w-full flex-row items-center justify-center gap-2 rounded-full bg-brand"
        >
          <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
          <Text className="text-[16px] font-bold text-white">Order Confirm</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
