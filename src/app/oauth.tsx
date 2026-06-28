import { useEffect, useState } from "react";
import * as AuthSession from "expo-auth-session";
import { useLocalSearchParams, router } from "expo-router";
import { useSession } from "@/ctx";
import { API_BASE } from "@/constant/settings";
import AppLoading from "@/components/AppLoading";
import AppError from "@/components/AppError";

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
      <AppError
        title="Sign-in failed"
        error={error}
        label="Back to login"
        onPress={() => router.replace("/login")}
      />
    );
  }

  return <AppLoading text="Signing in…" />;
}
