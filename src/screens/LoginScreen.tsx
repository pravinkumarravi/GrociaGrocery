import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavStore } from "../store/useNavStore";
import { useUserStore } from "../store/useFavoritesStore";

export function LoginScreen() {
  const insets = useSafeAreaInsets();
  const replace = useNavStore((s) => s.replace);
  const login = useUserStore((s) => s.login);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);

  const handleLogin = () => {
    login(username);
    replace("home");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-surface-alt"
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingTop: Math.max(insets.top, 24),
          paddingBottom: Math.max(insets.bottom, 24),
          paddingHorizontal: 24,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="items-center mb-10">
          <Text className="text-[16px] font-medium text-ink-muted">Welcome to</Text>
          <Text className="mt-1 text-[30px] font-extrabold text-ink">Grocery Store</Text>
        </View>

        {/* Username input */}
        <View className="mb-4 flex-row items-center rounded-full border border-[#E6ECE3] bg-white px-5 h-14">
          <TextInput
            value={username}
            onChangeText={setUsername}
            placeholder="Username"
            placeholderTextColor="#9AA397"
            autoCapitalize="none"
            className="flex-1 text-[15px] text-ink"
          />
          <Ionicons name="person-outline" size={20} color="#6B7468" />
        </View>

        {/* Password input */}
        <View className="mb-3 flex-row items-center rounded-full border border-[#E6ECE3] bg-white px-5 h-14">
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#9AA397"
            secureTextEntry={hidePassword}
            className="flex-1 text-[15px] text-ink"
          />
          <TouchableOpacity onPress={() => setHidePassword((v) => !v)}>
            <Ionicons
              name={hidePassword ? "eye-off-outline" : "eye-outline"}
              size={20}
              color="#6B7468"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity className="self-center mb-6 py-1">
          <Text className="text-[13px] font-medium text-ink-muted">Forgot password?</Text>
        </TouchableOpacity>

        {/* Log In button */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleLogin}
          className="h-14 w-full items-center justify-center rounded-full bg-brand"
          style={{
            shadowColor: "#2E6319",
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.24,
            shadowRadius: 10,
            elevation: 4,
          }}
        >
          <Text className="text-[16px] font-bold text-white">Log In</Text>
        </TouchableOpacity>

        {/* Divider */}
        <View className="my-7 flex-row items-center">
          <View className="flex-1 h-[1px] bg-[#E2E8DF]" />
          <Text className="mx-4 text-[13px] font-medium text-ink-subtle">or</Text>
          <View className="flex-1 h-[1px] bg-[#E2E8DF]" />
        </View>

        {/* Social buttons */}
        <View className="flex-row justify-center gap-10">
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleLogin}
            className="items-center"
          >
            <View className="h-14 w-14 items-center justify-center rounded-full border border-[#E6ECE3] bg-white">
              <Ionicons name="logo-google" size={24} color="#EA4335" />
            </View>
            <Text className="mt-2 text-[12px] font-medium text-ink-muted">Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleLogin}
            className="items-center"
          >
            <View className="h-14 w-14 items-center justify-center rounded-full border border-[#E6ECE3] bg-white">
              <Ionicons name="logo-facebook" size={26} color="#1877F2" />
            </View>
            <Text className="mt-2 text-[12px] font-medium text-ink-muted">Facebook</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-10 flex-row items-center justify-center">
          <Text className="text-[13px] text-ink-muted">Don&apos;t have any account? </Text>
          <TouchableOpacity onPress={handleLogin}>
            <Text className="text-[13px] font-bold text-brand">Create new account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
