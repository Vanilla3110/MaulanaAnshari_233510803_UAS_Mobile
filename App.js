import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./navigation/AppNavigator";
import { WishlistProvider } from "./context/WishlistContext";

export default function App() {
  return (
    <WishlistProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </WishlistProvider>
  );
}