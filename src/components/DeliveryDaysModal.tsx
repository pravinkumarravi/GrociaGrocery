import React, { useEffect, useState } from "react";
import { View, Text, Modal, TouchableOpacity, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DELIVERY_DAYS } from "../data/mockData";
import { useNavStore } from "../store/useNavStore";
import { useCartStore } from "../store/useCartStore";

export function DeliveryDaysModal() {
  const insets = useSafeAreaInsets();
  const visible = useNavStore((s) => s.isDeliveryDaysOpen);
  const close = useNavStore((s) => s.closeDeliveryDays);
  const selectedDayIndex = useCartStore((s) => s.selectedDayIndex);
  const setSelectedDayIndex = useCartStore((s) => s.setSelectedDayIndex);
  const [draftIndex, setDraftIndex] = useState(selectedDayIndex);

  useEffect(() => {
    if (visible) setDraftIndex(selectedDayIndex);
  }, [visible, selectedDayIndex]);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={close}>
      <Pressable onPress={close} className="flex-1 justify-end bg-black/45">
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="rounded-t-[32px] bg-white px-6 pt-3"
          style={{ paddingBottom: Math.max(insets.bottom, 22) }}
        >
          <View className="self-center h-1.5 w-12 rounded-full bg-[#DCE4D9] mb-5" />

          <Text className="text-center text-[19px] font-extrabold text-ink">
            Change Your Delivery days?
          </Text>
          <Text className="mt-1 text-center text-[12px] text-ink-muted">
            Available Delivery Day
          </Text>
          <Text className="mt-3 text-center text-[16px] font-bold text-ink">
            February 2026
          </Text>

          {/* Horizontal Day Strip */}
          <View className="my-6 flex-row justify-between">
            {DELIVERY_DAYS.map((day, idx) => {
              const active = idx === draftIndex;
              return (
                <TouchableOpacity
                  key={day.date}
                  activeOpacity={0.8}
                  onPress={() => setDraftIndex(idx)}
                  className="items-center"
                >
                  <Text className="text-[11px] font-medium text-ink-muted mb-2">
                    {day.dayShort}
                  </Text>
                  <View
                    className={`h-10 w-10 items-center justify-center rounded-full ${
                      active ? "bg-brand" : "bg-transparent"
                    }`}
                  >
                    <Text
                      className={`text-[14px] font-bold ${
                        active ? "text-white" : "text-ink"
                      }`}
                    >
                      {day.date}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Actions */}
          <View className="flex-row gap-3">
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={close}
              className="flex-1 h-12 flex-row items-center justify-center gap-1.5 rounded-full bg-surface-alt border border-[#E6ECE3]"
            >
              <Ionicons name="close" size={16} color="#151A13" />
              <Text className="text-[14px] font-bold text-ink">Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => {
                setSelectedDayIndex(draftIndex);
                close();
              }}
              className="flex-1 h-12 flex-row items-center justify-center gap-1.5 rounded-full bg-brand"
            >
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
              <Text className="text-[14px] font-bold text-white">Confirm</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
