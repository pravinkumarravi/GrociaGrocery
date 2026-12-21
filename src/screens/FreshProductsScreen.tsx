import React, { useMemo, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CATEGORIES, PRODUCTS } from "../data/mockData";
import { useNavStore } from "../store/useNavStore";
import { ProductCard } from "../components/ProductCard";
import { BottomNav } from "../components/BottomNav";

type SortKey = "popular" | "priceLow" | "priceHigh";

export function FreshProductsScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const goBack = useNavStore((s) => s.goBack);
  const selectedCategory = useNavStore((s) => s.selectedCategory);
  const setCategory = useNavStore((s) => s.setCategory);
  const [sortKey, setSortKey] = useState<SortKey>("popular");

  const cardWidth = (width - 40 - 12) / 2;

  const items = useMemo(() => {
    let list =
      selectedCategory === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === selectedCategory);
    if (sortKey === "priceLow") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortKey === "priceHigh") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [selectedCategory, sortKey]);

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
        {/* Header */}
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity
            onPress={goBack}
            className="h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]"
          >
            <Ionicons name="chevron-back" size={20} color="#151A13" />
          </TouchableOpacity>
          <Text className="text-[18px] font-extrabold text-ink">Fresh Products</Text>
          <TouchableOpacity
            onPress={() => setCategory("all")}
            className="h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]"
          >
            <Ionicons name="refresh-outline" size={18} color="#151A13" />
          </TouchableOpacity>
        </View>

        {/* Sort pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3 -mx-1">
          {(
            [
              { id: "priceLow", label: "Price: Low" },
              { id: "priceHigh", label: "Price: High" },
              { id: "popular", label: "Popularity" },
            ] as const
          ).map((pill) => {
            const active = sortKey === pill.id;
            return (
              <TouchableOpacity
                key={pill.id}
                onPress={() => setSortKey(pill.id)}
                className={`mx-1 flex-row items-center gap-1 rounded-full border px-4 py-2 ${
                  active ? "border-brand bg-brand" : "border-[#E6ECE3] bg-white"
                }`}
              >
                <Text className={`text-[12px] font-semibold ${active ? "text-white" : "text-ink"}`}>
                  {pill.label}
                </Text>
                <Ionicons name="chevron-down" size={12} color={active ? "#FFF" : "#6B7468"} />
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Category filter pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4 -mx-1">
          <TouchableOpacity
            onPress={() => setCategory("all")}
            className={`mx-1 rounded-full px-4 py-1.5 ${
              selectedCategory === "all" ? "bg-[#151A13]" : "bg-[#EAF0E7]"
            }`}
          >
            <Text
              className={`text-[12px] font-semibold ${
                selectedCategory === "all" ? "text-white" : "text-ink"
              }`}
            >
              All
            </Text>
          </TouchableOpacity>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setCategory(cat.id)}
                className={`mx-1 rounded-full px-4 py-1.5 ${
                  active ? "bg-[#151A13]" : "bg-[#EAF0E7]"
                }`}
              >
                <Text className={`text-[12px] font-semibold ${active ? "text-white" : "text-ink"}`}>
                  {cat.emoji} {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* 2-col product grid */}
        <View className="flex-row flex-wrap justify-between gap-y-3">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} width={cardWidth} />
          ))}
        </View>
      </ScrollView>

      <BottomNav />
    </View>
  );
}
