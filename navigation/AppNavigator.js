import React, { useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import DetailScreen from "../screens/DetailScreen";
import BottomTabs from "./BottomTabs";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Stack.Screen name="Login">
          {(props) => (
            <LoginScreen
              {...props}
              onLoginSuccess={() => setIsLoggedIn(true)}
            />
          )}
        </Stack.Screen>
      ) : (
        <>
          <Stack.Screen name="Main">
            {(props) => (
              <BottomTabs
                {...props}
                onLogout={() => setIsLoggedIn(false)}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="Detail"
            component={DetailScreen}
            options={{
              headerShown: true,
              title: "Detail Produk",
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}