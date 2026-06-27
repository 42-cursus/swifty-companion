import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { AppButton } from "@/components/AppButton";
import { ThemedText } from "@/components/ThemedText";
import { BorderRadius, colors, Spacing } from "@/constant/theme";
import { Image } from "expo-image";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

WebBrowser.maybeCompleteAuthSession();

const redirectUri = AuthSession.makeRedirectUri({
  scheme: "swifty-companion",
  path: "oauth",
});

const authUrl =
  `https://api.intra.42.fr/oauth/authorize` +
  `?client_id=${process.env.EXPO_PUBLIC_42_CLIENT_ID}` +
  `&redirect_uri=${encodeURIComponent(redirectUri)}` +
  `&response_type=code` +
  `&scope=${encodeURIComponent("public projects")}`;

export default function Login() {
  const handleLogin = () => {
    console.log("[login] opening browser:", authUrl.slice(0, 50) + "…");
    WebBrowser.openBrowserAsync(authUrl);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.heroSection}>
        <Image
          source={require("@/assets/images/welcome.png")}
          style={styles.heroImage}
          contentFit="cover"
        />
      </View>

      <View style={styles.bottomSection}>
        <View style={{ gap: Spacing.two }}>
          <ThemedText variant="title">Welcome to</ThemedText>
          <ThemedText variant="title">Swifty Companion</ThemedText>
          <ThemedText variant="caption" style={{ textAlign: "center" }}>
            Please login to continue.
          </ThemedText>
        </View>

        <AppButton
          iconSource={require("@/assets/images/42.svg")}
          label="Continue with 42"
          onPress={handleLogin}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: Spacing.two,
    gap: Spacing.four,
    justifyContent: "space-between",
  },
  heroSection: {
    flex: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    borderRadius: BorderRadius.xlarge,
    borderColor: colors.border,
    borderWidth: 2,
  },
  bottomSection: {
    flex: 1,
    justifyContent: "center",
    gap: Spacing.five,
  },
});