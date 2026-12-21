import React from "react";
import { View, Text, ScrollView, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PRODUCTS } from "../data/mockData";
import { useUserStore } from "../store/useFavoritesStore";
import { ProductCard } from "../components/ProductCard";
import { BottomNav } from "../components/BottomNav";

export function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const favoriteIds = useUserStore((s) => s.favoriteIds);
  const favorites = PRODUCTS.filter((p) => favoriteIds.includes(p.id));
  const cardWidth = (width - 40 - 12) / 2;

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
        <Text className="text-[22px] font-extrabold text-ink mb-4">Favorites</Text>

        {favorites.length === 0 ? (
          <View className="mt-20 items-center">
            <Text className="text-5xl mb-3">💚</Text>
            <Text className="text-[16px] font-bold text-ink">No saved items yet</Text>
            <Text className="mt-1 text-[13px] text-ink-muted">
              Tap the heart icon on any product to save it here.
            </Text>
          </View>
        ) : (
          <View className="flex-row flex-wrap justify-between gap-y-3">
            {favorites.map((p) => (
              <ProductCard key={p.id} product={p} width={cardWidth} />
            ))}
          </View>
        )}
      </ScrollView>

      <BottomNav />
    </View>
  );
}
