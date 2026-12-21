import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CATEGORIES, OFFER_BANNER_IMAGE, PRODUCTS } from "../data/mockData";
import { useNavStore } from "../store/useNavStore";
import { useCartStore } from "../store/useCartStore";
import { ProductCard } from "../components/ProductCard";
import { BottomNav } from "../components/BottomNav";

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const navigate = useNavStore((s) => s.navigate);
  const address = useCartStore((s) => s.address);
  const itemCount = useCartStore((s) => s.getItemCount());
  const openDeliveryMethod = useNavStore((s) => s.openDeliveryMethod);
  const [bannerError, setBannerError] = useState(false);

  const cardWidth = (width - 40 - 12) / 2;
  const todaysDeals = PRODUCTS.filter((p) => p.discountBadge).slice(0, 6);

  return (
    <View className="flex-1 bg-surface-alt">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 14),
          paddingBottom: 110,
          paddingHorizontal: 20,
        }}
      >
        {/* Top bar */}
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={openDeliveryMethod}
            className="flex-row items-center gap-2.5"
          >
            <View className="h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]">
              <Ionicons name="location" size={18} color="#EF4444" />
            </View>
            <View>
              <Text className="text-[11px] font-medium text-ink-subtle">Deliver to</Text>
              <View className="flex-row items-center gap-1">
                <Text className="text-[14px] font-bold text-ink" numberOfLines={1}>
                  {address.split(",").slice(0, 2).join(",")}
                </Text>
                <Ionicons name="chevron-down" size={14} color="#151A13" />
              </View>
            </View>
          </TouchableOpacity>

          <View className="flex-row items-center gap-2">
            <TouchableOpacity
              activeOpacity={0.8}
              className="h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]"
            >
              <Ionicons name="notifications-outline" size={20} color="#151A13" />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigate("cart")}
              className="relative h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]"
            >
              <Ionicons name="cart-outline" size={20} color="#151A13" />
              {itemCount > 0 && (
                <View className="absolute -right-0.5 -top-0.5 h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1">
                  <Text className="text-[9px] font-bold text-white">{itemCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Search bar */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => navigate("search")}
          className="mt-4 flex-row items-center rounded-full border border-[#E8EEE5] bg-white px-4 h-12"
        >
          <Ionicons name="search-outline" size={18} color="#6B7468" />
          <Text className="ml-2.5 flex-1 text-[14px] text-ink-subtle">
            Search for fresh groceries...
          </Text>
          <Ionicons name="options-outline" size={18} color="#2E6319" />
        </TouchableOpacity>

        {/* Special Offers banner */}
        <Text className="mt-5 mb-2.5 text-[17px] font-extrabold text-ink">Special Offers</Text>
        <View className="flex-row items-center overflow-hidden rounded-3xl bg-[#D9F7C5] p-4 min-h-[146px]">
          <View className="flex-1 pr-2">
            <Text className="text-[19px] font-extrabold leading-6 text-[#1A3B0E]">
              Up To 50% Discount
            </Text>
            <Text className="mt-1.5 text-[12px] leading-4 text-[#365C26]">
              Shop fresh products, grab exclusive deals
            </Text>
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => navigate("freshProducts", { category: "all" })}
              className="mt-3.5 self-start rounded-full bg-brand px-5 py-2"
            >
              <Text className="text-[12px] font-bold text-white">Shop Now</Text>
            </TouchableOpacity>
          </View>
          <View className="h-28 w-28 overflow-hidden rounded-2xl bg-[#C9F0B0] items-center justify-center">
            {!bannerError ? (
              <Image
                source={{ uri: OFFER_BANNER_IMAGE }}
                className="h-full w-full"
                resizeMode="cover"
                onError={() => setBannerError(true)}
              />
            ) : (
              <Text className="text-5xl">🥗</Text>
            )}
          </View>
        </View>

        {/* Shop By Categories */}
        <View className="mt-6 mb-3 flex-row items-center justify-between">
          <Text className="text-[17px] font-extrabold text-ink">Shop By Categories</Text>
          <TouchableOpacity onPress={() => navigate("freshProducts", { category: "all" })}>
            <Text className="text-[12px] font-semibold text-brand">See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-1">
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              activeOpacity={0.8}
              onPress={() => navigate("freshProducts", { category: cat.id })}
              className="mx-1.5 items-center"
            >
              <View
                className="h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: cat.bgColor }}
              >
                <Text className="text-3xl">{cat.emoji}</Text>
              </View>
              <Text className="mt-1.5 text-[12px] font-semibold text-ink">{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Today's Deals */}
        <View className="mt-6 mb-3 flex-row items-center justify-between">
          <Text className="text-[17px] font-extrabold text-ink">Today&apos;s Deals</Text>
          <TouchableOpacity onPress={() => navigate("freshProducts", { category: "all" })}>
            <Text className="text-[12px] font-semibold text-brand">See All</Text>
          </TouchableOpacity>
        </View>
        <View className="flex-row flex-wrap justify-between gap-y-3">
          {todaysDeals.map((product) => (
            <ProductCard key={product.id} product={product} width={cardWidth} />
          ))}
        </View>
      </ScrollView>

      <BottomNav />
    </View>
  );
}
