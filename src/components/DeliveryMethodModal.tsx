import React from "react";
import { View, Text, Modal, TouchableOpacity, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavStore } from "../store/useNavStore";
import { useCartStore } from "../store/useCartStore";
import { MapPreview } from "./MapPreview";

export function DeliveryMethodModal() {
  const insets = useSafeAreaInsets();
  const visible = useNavStore((s) => s.isDeliveryMethodOpen);
  const close = useNavStore((s) => s.closeDeliveryMethod);
  const deliveryMethod = useCartStore((s) => s.deliveryMethod);
  const setDeliveryMethod = useCartStore((s) => s.setDeliveryMethod);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={close}>
      <Pressable onPress={close} className="flex-1 justify-end bg-black/45">
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="rounded-t-[32px] bg-white px-6 pt-3"
          style={{ paddingBottom: Math.max(insets.bottom, 22) }}
        >
          {/* Grabber */}
          <View className="self-center h-1.5 w-12 rounded-full bg-[#DCE4D9] mb-5" />

          <Text className="text-center text-[19px] font-extrabold text-ink mb-5">
            Choose a Delivery Method
          </Text>

          {/* Toggle Pills */}
          <View className="flex-row gap-3 mb-5">
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => {
                setDeliveryMethod("delivery");
                close();
              }}
              className={`flex-1 h-12 flex-row items-center justify-center gap-2 rounded-full ${
                deliveryMethod === "delivery"
                  ? "bg-brand"
                  : "bg-surface-alt border border-[#E6ECE3]"
              }`}
            >
              <Ionicons
                name="bicycle"
                size={18}
                color={deliveryMethod === "delivery" ? "#FFFFFF" : "#151A13"}
              />
              <Text
                className={`text-[14px] font-bold ${
                  deliveryMethod === "delivery" ? "text-white" : "text-ink"
                }`}
              >
                Delivery
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => {
                setDeliveryMethod("pickup");
                close();
              }}
              className={`flex-1 h-12 flex-row items-center justify-center gap-2 rounded-full ${
                deliveryMethod === "pickup"
                  ? "bg-brand"
                  : "bg-surface-alt border border-[#E6ECE3]"
              }`}
            >
              <Ionicons
                name="bag-handle-outline"
                size={18}
                color={deliveryMethod === "pickup" ? "#FFFFFF" : "#151A13"}
              />
              <Text
                className={`text-[14px] font-bold ${
                  deliveryMethod === "pickup" ? "text-white" : "text-ink"
                }`}
              >
                Pickup
              </Text>
            </TouchableOpacity>
          </View>

          <MapPreview height={170} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}
