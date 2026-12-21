import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PRODUCTS } from "../data/mockData";
import { useNavStore } from "../store/useNavStore";
import { useCartStore } from "../store/useCartStore";
import { useUserStore } from "../store/useFavoritesStore";
import { MapPreview } from "../components/MapPreview";

export function ProductDetailsScreen() {
  const insets = useSafeAreaInsets();
  const goBack = useNavStore((s) => s.goBack);
  const navigate = useNavStore((s) => s.navigate);
  const openDeliveryMethod = useNavStore((s) => s.openDeliveryMethod);
  const productId = useNavStore((s) => s.selectedProductId);
  const addToCart = useCartStore((s) => s.addToCart);
  const isFav = useUserStore((s) => s.favoriteIds.includes(productId));
  const toggleFavorite = useUserStore((s) => s.toggleFavorite);

  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
  const [qty, setQty] = useState(1);
  const [imgError, setImgError] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate("cart");
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: Math.max(insets.top, 12),
          paddingBottom: 110,
          paddingHorizontal: 20,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity
            onPress={goBack}
            className="h-10 w-10 items-center justify-center rounded-full bg-surface-alt border border-[#EEF2ED]"
          >
            <Ionicons name="chevron-back" size={20} color="#151A13" />
          </TouchableOpacity>
          <Text className="text-[17px] font-extrabold text-ink">Product Details</Text>
          <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full bg-surface-alt border border-[#EEF2ED]">
            <Ionicons name="share-social-outline" size={18} color="#151A13" />
          </TouchableOpacity>
        </View>

        {/* Big Image Card */}
        <View
          className="relative h-64 w-full items-center justify-center overflow-hidden rounded-3xl"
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
            <Text className="text-8xl">{product.emoji}</Text>
          )}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => toggleFavorite(product.id)}
            className="absolute right-4 top-4 h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"
          >
            <Ionicons
              name={isFav ? "heart" : "heart-outline"}
              size={20}
              color={isFav ? "#EF4444" : "#6B7468"}
            />
          </TouchableOpacity>
        </View>

        {/* Details + mini map row matching reference */}
        <View className="mt-5 flex-row items-start justify-between">
          <View className="flex-1 pr-3">
            <Text className="text-[22px] font-extrabold text-ink">{product.name}</Text>
            <Text className="mt-0.5 text-[14px] font-medium text-ink-muted">
              ({product.store})
            </Text>
            <Text className="mt-1.5 text-[13px] text-ink-subtle">{product.weight}</Text>
            <View className="mt-1.5 flex-row items-center gap-1.5">
              <View className="h-2 w-2 rounded-full bg-brand" />
              <Text className="text-[12px] font-bold text-brand">
                {product.inStock ? "In Stock" : "Out of Stock"}
              </Text>
            </View>
          </View>

          <TouchableOpacity activeOpacity={0.85} onPress={openDeliveryMethod} className="w-28">
            <MapPreview height={82} compact />
          </TouchableOpacity>
        </View>

        {/* Price + delivery note */}
        <View className="mt-4 flex-row items-center justify-between border-y border-[#EEF2ED] py-3.5">
          <View className="flex-row items-baseline gap-2">
            <Text className="text-[24px] font-extrabold text-ink">
              ${product.price.toFixed(2)}
            </Text>
            {product.originalPrice && (
              <Text className="text-[14px] text-[#EF4444] line-through">
                ${product.originalPrice.toFixed(2)}
              </Text>
            )}
          </View>
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="bicycle-outline" size={16} color="#2E6319" />
            <Text className="text-[12px] font-medium text-ink-muted">
              Delivery in 10 min
            </Text>
          </View>
        </View>

        {/* Description */}
        <Text className="mt-5 text-[16px] font-extrabold text-ink">Description</Text>
        <Text className="mt-2 text-[14px] leading-6 text-ink-muted">{product.description}</Text>
      </ScrollView>

      {/* Bottom Sticky Action Bar */}
      <View
        className="absolute bottom-0 left-0 right-0 flex-row items-center gap-3 border-t border-[#EEF2ED] bg-white px-5 pt-3"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      >
        <View className="flex-row items-center rounded-full bg-surface-alt border border-[#E6ECE3] px-2 py-1.5">
          <TouchableOpacity
            onPress={() => setQty((q) => Math.max(1, q - 1))}
            className="h-9 w-9 items-center justify-center rounded-full bg-white"
          >
            <Ionicons name="remove" size={18} color="#151A13" />
          </TouchableOpacity>
          <Text className="mx-4 text-[16px] font-bold text-ink">{qty}</Text>
          <TouchableOpacity
            onPress={() => setQty((q) => q + 1)}
            className="h-9 w-9 items-center justify-center rounded-full bg-brand"
          >
            <Ionicons name="add" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleAddToCart}
          className="flex-1 h-12 flex-row items-center justify-center gap-2 rounded-full bg-brand"
        >
          <Ionicons name="cart-outline" size={18} color="#FFFFFF" />
          <Text className="text-[15px] font-bold text-white">Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
