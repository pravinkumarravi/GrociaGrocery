import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ONBOARDING_IMAGE } from "../data/mockData";
import { useNavStore } from "../store/useNavStore";

export function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const replace = useNavStore((s) => s.replace);
  const [imgError, setImgError] = useState(false);

  return (
    <View className="flex-1 bg-[#1D3514]">
      {/* Hero image */}
      <View className="flex-[1.35] w-full overflow-hidden">
        {!imgError ? (
          <Image
            source={{ uri: ONBOARDING_IMAGE }}
            className="h-full w-full"
            resizeMode="cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <View className="h-full w-full items-center justify-center bg-[#2E6319]">
            <Text className="text-8xl">🛒</Text>
          </View>
        )}
      </View>

      {/* Curved bottom card matching reference */}
      <View
        className="flex-1 -mt-10 justify-between rounded-t-[36px] bg-white px-7 pt-9"
        style={{ paddingBottom: Math.max(insets.bottom, 20) }}
      >
        <View className="items-center">
          <Text className="text-center text-[25px] font-extrabold text-ink">
            Smart Grocery Shopping
          </Text>
          <Text className="mt-3 text-center text-[14px] leading-5 text-ink-muted px-2">
            Discover fresh groceries easily from your phone. Find everything you need in seconds
            with a simple, fast, and convenient experience.
          </Text>

          {/* Progress indicator */}
          <View className="mt-6 flex-row items-center gap-1.5">
            <View className="h-1.5 w-7 rounded-full bg-brand" />
            <View className="h-1.5 w-2 rounded-full bg-[#DCE4D9]" />
            <View className="h-1.5 w-2 rounded-full bg-[#DCE4D9]" />
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => replace("login")}
          className="h-14 w-full items-center justify-center rounded-full bg-[#151A13]"
        >
          <Text className="text-[16px] font-bold text-white">Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
