import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useUserStore } from "../store/useFavoritesStore";
import { useNavStore } from "../store/useNavStore";
import { useCartStore } from "../store/useCartStore";
import { BottomNav } from "../components/BottomNav";

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const name = useUserStore((s) => s.name);
  const email = useUserStore((s) => s.email);
  const logout = useUserStore((s) => s.logout);
  const replace = useNavStore((s) => s.replace);
  const openDeliveryMethod = useNavStore((s) => s.openDeliveryMethod);
  const openDeliveryDays = useNavStore((s) => s.openDeliveryDays);
  const address = useCartStore((s) => s.address);

  const menuItems = [
    { icon: "location-outline" as const, label: "Delivery Address", sub: address, onPress: openDeliveryMethod },
    { icon: "calendar-outline" as const, label: "Delivery Schedule", sub: "Manage preferred days", onPress: openDeliveryDays },
    { icon: "receipt-outline" as const, label: "My Orders", sub: "View past & active orders", onPress: () => {} },
    { icon: "card-outline" as const, label: "Payment Methods", sub: "Visa •••• 3456", onPress: () => {} },
    { icon: "help-circle-outline" as const, label: "Help & Support", sub: "24/7 customer care", onPress: () => {} },
  ];

  return (
    <View className="flex-1 bg-surface-alt">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 18),
          paddingBottom: 110,
          paddingHorizontal: 20,
        }}
      >
        <Text className="text-[22px] font-extrabold text-ink mb-5">Profile</Text>

        {/* User Card */}
        <View className="flex-row items-center rounded-3xl bg-white border border-[#EEF2ED] p-4 mb-5">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-[#DCF2D5]">
            <Text className="text-2xl font-extrabold text-brand">
              {name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View className="ml-3.5 flex-1">
            <Text className="text-[17px] font-extrabold text-ink">{name}</Text>
            <Text className="text-[12px] text-ink-muted">{email}</Text>
          </View>
        </View>

        {/* Menu */}
        <View className="rounded-3xl bg-white border border-[#EEF2ED] overflow-hidden">
          {menuItems.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              activeOpacity={0.75}
              onPress={item.onPress}
              className={`flex-row items-center px-4 py-3.5 ${
                idx < menuItems.length - 1 ? "border-b border-[#F2F5F1]" : ""
              }`}
            >
              <View className="h-10 w-10 items-center justify-center rounded-full bg-surface-alt">
                <Ionicons name={item.icon} size={19} color="#2E6319" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-[14px] font-bold text-ink">{item.label}</Text>
                <Text className="text-[11px] text-ink-subtle" numberOfLines={1}>
                  {item.sub}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#9AA397" />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => {
            logout();
            replace("login");
          }}
          className="mt-6 h-13 flex-row items-center justify-center gap-2 rounded-full border border-[#F3D1D1] bg-[#FFF6F6] py-3.5"
        >
          <Ionicons name="log-out-outline" size={18} color="#DC2626" />
          <Text className="text-[14px] font-bold text-[#DC2626]">Log Out</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomNav />
    </View>
  );
}
