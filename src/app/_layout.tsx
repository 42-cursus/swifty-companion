import { useEffect, useState } from "react";
import { Slot, useRouter, useSegments } from "expo-router";
import { useFonts } from "expo-font";
import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { isTokenValid } from "@/services/auth";

export default function RootLayout() {
  const [loaded] = useFonts({
    Worldstar: require("@/assets/fonts/Worldstar.ttf"),
  });

  const [authed, setAuthed] = useState<boolean | null>(null);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    isTokenValid().then(setAuthed);
  }, []);

  useEffect(() => {
    if (authed === null) return;
    const inAuthGroup = segments[0] === "login";
    if (!authed && !inAuthGroup) {
      router.replace("/login");
    } else if (authed && inAuthGroup) {
      router.replace("/");
    }
  }, [authed, segments]);

  if (!loaded || authed === null) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator />
          <Text>Loading…</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <Slot />
    </SafeAreaProvider>
  );
}