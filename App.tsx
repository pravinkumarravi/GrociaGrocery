import "./global.css";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useNavStore } from "./src/store/useNavStore";
import { SplashScreen } from "./src/screens/SplashScreen";
import { OnboardingScreen } from "./src/screens/OnboardingScreen";
import { LoginScreen } from "./src/screens/LoginScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { SearchScreen } from "./src/screens/SearchScreen";
import { FreshProductsScreen } from "./src/screens/FreshProductsScreen";
import { ProductDetailsScreen } from "./src/screens/ProductDetailsScreen";
import { ShoppingCartScreen } from "./src/screens/ShoppingCartScreen";
import { PaymentScreen } from "./src/screens/PaymentScreen";
import { PaymentSuccessScreen } from "./src/screens/PaymentSuccessScreen";
import { FavoritesScreen } from "./src/screens/FavoritesScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { DeliveryMethodModal } from "./src/components/DeliveryMethodModal";
import { DeliveryDaysModal } from "./src/components/DeliveryDaysModal";

export default function App() {
  const screen = useNavStore((s) => s.screen);

  const renderScreen = () => {
    switch (screen) {
      case "splash":
        return <SplashScreen />;
      case "onboarding":
        return <OnboardingScreen />;
      case "login":
        return <LoginScreen />;
      case "home":
        return <HomeScreen />;
      case "search":
        return <SearchScreen />;
      case "freshProducts":
        return <FreshProductsScreen />;
      case "productDetails":
        return <ProductDetailsScreen />;
      case "cart":
        return <ShoppingCartScreen />;
      case "payment":
        return <PaymentScreen />;
      case "paymentSuccess":
        return <PaymentSuccessScreen />;
      case "favorites":
        return <FavoritesScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style={screen === "onboarding" ? "light" : "dark"} />
      {renderScreen()}
      <DeliveryMethodModal />
      <DeliveryDaysModal />
    </SafeAreaProvider>
  );
}
