import { useEffect, useState } from "react";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, View, Text, StyleSheet } from "react-native";
import { useSession } from "@/ctx";

WebBrowser.maybeCompleteAuthSession();

const discovery = {
  authorizationEndpoint: "https://api.intra.42.fr/oauth/authorize",
  tokenEndpoint: "https://api.intra.42.fr/oauth/token",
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
  }, [code]);

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator />
      <Text style={styles.text}>Signing in…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  text: { fontSize: 16, color: "#4f4f4f" },
  error: { fontSize: 16, color: "#d9534f" },
});