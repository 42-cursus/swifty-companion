import { useEffect, useState } from "react";
import * as AuthSession from "expo-auth-session";
import { useLocalSearchParams, router } from "expo-router";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import { useSession } from "@/ctx";
import { AppButton } from "@/components/AppButton";
import { FontSizes, Spacing } from "@/constant/theme";
import { ThemedText } from "@/components/ThemedText";
import { API_BASE } from "@/constant/settings";

const discovery = {
  authorizationEndpoint: `${API_BASE}/oauth/authorize`,
  tokenEndpoint: `${API_BASE}/oauth/token`,
};

const redirectUri = AuthSession.makeRedirectUri({
  scheme: "swifty-companion",
  path: "oauth",
});

export default function OAuthCallback() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { signIn } = useSession();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!code) {
      setError("No authorization code received");
      return;
    }
    (async () => {
      try {
        console.log("[oauth] exchanging code:", code.slice(0, 8) + "…");
        const tokenRes = await AuthSession.exchangeCodeAsync(
          {
            code,
            clientId: process.env.EXPO_PUBLIC_42_CLIENT_ID!,
            clientSecret: process.env.EXPO_PUBLIC_42_CLIENT_SECRET!,
            redirectUri,
          },
          discovery,
        );
        if (!tokenRes.accessToken) throw new Error("No access token returned");
        const expiresAt = Date.now() + (tokenRes.expiresIn ?? 7200) * 1000;
        await signIn(tokenRes.accessToken, expiresAt);
        console.log("[oauth] signed in, Protected redirect triggers");
      } catch (err) {
        console.log("[oauth] exchange failed:", err);
        setError(err instanceof Error ? err.message : "Token exchange failed");
      }
    })();
  }, [code, signIn]);

  if (error) {
    return (
      <View style={styles.container}>
        <ThemedText style={{ fontWeight: "bold" }} variant={"subtitle"}>
          Sign-in failed
        </ThemedText>
        <ThemedText variant={"caption"}>{error}</ThemedText>

        <AppButton
          variant="outline"
          symbol={{
            ios: "arrow.left",
            android: "arrow_back",
          }}
          label="Back to login"
          onPress={() => router.replace("/login")}
          style={{ marginTop: Spacing.three }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
      <ThemedText style={{ fontSize: FontSizes.medium }} variant={"subtitle"}>
        Signing in…
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.two,
    padding: Spacing.four,
  },
});
