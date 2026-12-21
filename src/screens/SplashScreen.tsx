import React, { useEffect } from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { GrociaLogo } from "../components/GrociaLogo";
import { useNavStore } from "../store/useNavStore";

export function SplashScreen() {
  const replace = useNavStore((s) => s.replace);

  useEffect(() => {
    const timer = setTimeout(() => {
      replace("onboarding");
    }, 2200);
    return () => clearTimeout(timer);
  }, [replace]);

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() => replace("onboarding")}
      className="flex-1 items-center justify-center bg-[#DCF2D5]"
    >
      <GrociaLogo size={172} showWordmark />
      <Text className="mt-3 text-xs font-medium tracking-widest text-[#3D6A2A]/70">
        FRESH &amp; ORGANIC GROCERIES
      </Text>
    </TouchableOpacity>
  );
}
