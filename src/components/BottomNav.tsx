import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavStore } from "../store/useNavStore";
import { useCartStore } from "../store/useCartStore";
import type { ScreenName } from "../types";

const TABS: { key: ScreenName; icon: keyof typeof Ionicons.glyphMap; activeIcon: keyof typeof Ionicons.glyphMap }[] = [
  { key: "home", icon: "home-outline", activeIcon: "home" },
  { key: "cart", icon: "cart-outline", activeIcon: "cart" },
  { key: "favorites", icon: "heart-outline", activeIcon: "heart" },
  { key: "profile", icon: "person-outline", activeIcon: "person" },
];

export function BottomNav() {
  const insets = useSafeAreaInsets();
  const screen = useNavStore((s) => s.screen);
  const navigate = useNavStore((s) => s.navigate);
  const itemCount = useCartStore((s) => s.getItemCount());

  const activeKey: ScreenName =
    screen === "search" || screen === "freshProducts" ? "home" : screen;

  return (
    <View
      pointerEvents="box-none"
      className="absolute bottom-0 left-0 right-0 items-center px-6"
      style={{ paddingBottom: Math.max(insets.bottom, 14) }}
    >
      <View
        className="flex-row items-center justify-between rounded-full bg-white px-3 py-2.5"
        style={{
          width: "100%",
          maxWidth: 320,
          shadowColor: "#14270C",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 18,
          elevation: 10,
          borderWidth: 1,
          borderColor: "#EEF3EC",
        }}
      >
        {TABS.map((tab) => {
          const isActive = activeKey === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              activeOpacity={0.8}
              onPress={() => navigate(tab.key)}
              className={`h-12 w-12 items-center justify-center rounded-full ${
                isActive ? "bg-brand" : "bg-transparent"
              }`}
            >
              <Ionicons
                name={isActive ? tab.activeIcon : tab.icon}
                size={22}
                color={isActive ? "#FFFFFF" : "#3A4237"}
              />
              {tab.key === "cart" && itemCount > 0 && !isActive && (
                <View className="absolute right-1.5 top-1.5 h-4 min-w-[16px] items-center justify-center rounded-full bg-[#EF4444] px-1">
                  <Text className="text-[9px] font-bold text-white">{itemCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
