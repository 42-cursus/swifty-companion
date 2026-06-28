import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import {
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
  Platform,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { SessionProvider, useSession } from "@/ctx";
import { FontSizes, Spacing } from "@/constant/theme";
import { ThemedText } from "@/components/ThemedText";

function WebBlocker() {
  return (
    <SafeAreaView style={styles.web}>
      <ThemedText style={{ fontWeight: "bold" }} variant={"title"}>
        Mobile only
      </ThemedText>
      <ThemedText style={{ fontSize: FontSizes.small }} variant={"caption"}>
        Swifty Companion is an Android app. Run on a device or emulator:
      </ThemedText>
      <Text style={{ fontFamily: "monospace" }}>vpr android</Text>
    </SafeAreaView>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    Worldstar: require("@/assets/fonts/Worldstar.ttf"),
  });

  if (Platform.OS === "web") return <WebBlocker />;

  if (!loaded) {
    return (
      <SafeAreaProvider>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SessionProvider>
        <RootNavigator />
      </SessionProvider>
    </SafeAreaProvider>
  );
}

function RootNavigator() {
  const { token, isLoading } = useSession();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  const authed = !!token;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={authed}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!authed}>
        <Stack.Screen name="login" />
        <Stack.Screen name="oauth" />
      </Stack.Protected>
    </Stack>
  );
}

const styles = StyleSheet.create({
  web: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.four,
  },
});
