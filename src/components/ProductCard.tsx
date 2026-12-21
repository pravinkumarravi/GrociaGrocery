import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Product } from "../types";
import { useCartStore } from "../store/useCartStore";
import { useUserStore } from "../store/useFavoritesStore";
import { useNavStore } from "../store/useNavStore";

interface ProductCardProps {
  product: Product;
  width?: number;
}

export function ProductCard({ product, width }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const addToCart = useCartStore((s) => s.addToCart);
  const isFav = useUserStore((s) => s.favoriteIds.includes(product.id));
  const toggleFavorite = useUserStore((s) => s.toggleFavorite);
  const navigate = useNavStore((s) => s.navigate);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => navigate("productDetails", { productId: product.id })}
      className="rounded-3xl border border-[#EEF2ED] bg-white p-2.5"
      style={{
        width,
        shadowColor: "#182812",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
      }}
    >
      {/* Image box */}
      <View
        className="relative h-28 w-full items-center justify-center overflow-hidden rounded-2xl"
        style={{ backgroundColor: product.bgTint }}
      >
        {!imgError ? (
          <Image
            source={{ uri: product.image }}
            className="h-full w-full"
            resizeMode="cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <Text className="text-5xl">{product.emoji}</Text>
        )}

        {product.discountBadge && (
          <View className="absolute left-2 top-2 rounded-full bg-[#EF4444] px-2 py-0.5">
            <Text className="text-[10px] font-bold text-white">{product.discountBadge}</Text>
          </View>
        )}

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => toggleFavorite(product.id)}
          className="absolute right-2 top-2 h-7 w-7 items-center justify-center rounded-full bg-white/95"
        >
          <Ionicons
            name={isFav ? "heart" : "heart-outline"}
            size={15}
            color={isFav ? "#EF4444" : "#6B7468"}
          />
        </TouchableOpacity>
      </View>

      {/* Info */}
      <View className="mt-2.5 px-0.5">
        <Text className="text-[14px] font-bold text-ink" numberOfLines={1}>
          {product.name}
        </Text>
        <Text className="mt-0.5 text-[11px] text-ink-muted" numberOfLines={1}>
          {product.weight} • {product.store}
        </Text>

        <View className="mt-2 flex-row items-center justify-between">
          <View className="flex-row items-baseline gap-1.5">
            <Text className="text-[15px] font-extrabold text-ink">
              ${product.price.toFixed(2)}
            </Text>
            {product.originalPrice && (
              <Text className="text-[11px] text-[#EF4444] line-through">
                ${product.originalPrice.toFixed(2)}
              </Text>
            )}
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => addToCart(product, 1)}
            className="h-8 w-8 items-center justify-center rounded-full bg-brand"
          >
            <Ionicons name="add" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
