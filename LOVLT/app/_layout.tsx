import 'react-native-gesture-handler';
import { Stack, useRouter, useSegments, useRootNavigationState } from "expo-router";
import { useEffect } from "react";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { View, ActivityIndicator } from "react-native";
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const StackLayout = () => {
  const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  const rootNavigationState = useRootNavigationState();

  useEffect(() => {
    if (loading) return;

    // Cast segments to any or string[] to avoid strict type checking issues before generation
    const inAuthGroup = (segments as string[])[0] === "auth";

    if (!rootNavigationState?.key) return;

    if (!session && !inAuthGroup) {
      // Redirect to the login page.
      router.replace("/auth/login" as any);
    } else if (session && inAuthGroup) {
      // Redirect to the home page.
      router.replace("/(tabs)" as any);
    }
  }, [session, loading, segments, rootNavigationState]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="auth/login" options={{ headerShown: false }} />
      <Stack.Screen name="auth/register" options={{ headerShown: false }} />
    </Stack>
  );
};

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <StackLayout />
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
