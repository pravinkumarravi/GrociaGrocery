import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PRODUCTS, SEARCH_SUGGESTIONS } from "../data/mockData";
import { useNavStore } from "../store/useNavStore";
import { BottomNav } from "../components/BottomNav";

type SortMode = "popular" | "price" | "name";

export function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const goBack = useNavStore((s) => s.goBack);
  const navigate = useNavStore((s) => s.navigate);
  const query = useNavStore((s) => s.searchQuery);
  const setQuery = useNavStore((s) => s.setSearchQuery);
  const [sortMode, setSortMode] = useState<SortMode>("popular");

  const miniCardWidth = (width - 40 - 16) / 3;

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter(
      (p) =>
        q.length === 0 ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.store.toLowerCase().includes(q)
    );
    if (sortMode === "price") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [query, sortMode]);

  return (
    <View className="flex-1 bg-surface-alt">
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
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
          <Text className="text-[18px] font-extrabold text-ink">Search</Text>
          <TouchableOpacity
            onPress={() => navigate("freshProducts", { category: "all" })}
            className="h-10 w-10 items-center justify-center rounded-full bg-white border border-[#EEF2ED]"
          >
            <Ionicons name="grid-outline" size={18} color="#151A13" />
          </TouchableOpacity>
        </View>

        {/* Search input */}
        <View className="flex-row items-center rounded-full border border-[#E6ECE3] bg-white px-4 h-12">
          <Ionicons name="search-outline" size={18} color="#6B7468" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search fresh groceries..."
            placeholderTextColor="#9AA397"
            autoFocus={false}
            className="ml-2.5 flex-1 text-[14px] text-ink"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery("")}>
              <Ionicons name="close-circle" size={18} color="#9AA397" />
            </TouchableOpacity>
          )}
        </View>

        {/* Suggestions list matching reference */}
        {query.trim().length === 0 && (
          <View className="mt-4">
            {SEARCH_SUGGESTIONS.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.75}
                onPress={() => setQuery(item.query)}
                className="flex-row items-center border-b border-[#EEF2ED] py-3"
              >
                <View className="h-9 w-9 items-center justify-center rounded-xl bg-white border border-[#EEF2ED]">
                  <Text className="text-lg">{item.emoji}</Text>
                </View>
                <Text className="ml-3 flex-1 text-[14px] font-medium text-ink">
                  {item.label}
                </Text>
                <Ionicons name="arrow-up-outline" size={16} color="#9AA397" style={{ transform: [{ rotate: "-45deg" }] }} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Filter chips */}
        <View className="mt-5 mb-3 flex-row gap-2">
          {(
            [
              { id: "price", label: "Price" },
              { id: "name", label: "Brand" },
              { id: "popular", label: "Popularity" },
            ] as const
          ).map((chip) => {
            const active = sortMode === chip.id;
            return (
              <TouchableOpacity
                key={chip.id}
                activeOpacity={0.8}
                onPress={() => setSortMode(chip.id)}
                className={`flex-row items-center gap-1 rounded-full border px-4 py-2 ${
                  active ? "border-brand bg-brand" : "border-[#E6ECE3] bg-white"
                }`}
              >
                <Text
                  className={`text-[12px] font-semibold ${
                    active ? "text-white" : "text-ink"
                  }`}
                >
                  {chip.label}
                </Text>
                <Ionicons
                  name="chevron-down"
                  size={12}
                  color={active ? "#FFFFFF" : "#6B7468"}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 3-column mini grid matching reference */}
        <View className="mt-1 flex-row flex-wrap justify-between gap-y-3">
          {filteredProducts.map((product) => (
            <TouchableOpacity
              key={product.id}
              activeOpacity={0.85}
              onPress={() => navigate("productDetails", { productId: product.id })}
              className="items-center rounded-2xl border border-[#EEF2ED] bg-white p-2"
              style={{ width: miniCardWidth }}
            >
              <View
                className="h-20 w-full items-center justify-center overflow-hidden rounded-xl"
                style={{ backgroundColor: product.bgTint }}
              >
                <Image
                  source={{ uri: product.image }}
                  className="h-full w-full"
                  resizeMode="cover"
                />
              </View>
              <Text
                className="mt-2 text-center text-[11px] font-bold text-ink"
                numberOfLines={1}
              >
                {product.name}
              </Text>
              <Text className="mt-0.5 text-[11px] font-semibold text-brand">
                ${product.price.toFixed(2)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <BottomNav />
    </View>
  );
}
