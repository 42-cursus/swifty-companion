import { useEffect, useState } from "react";
import { View, Button, StyleSheet } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useSession } from "@/ctx";
import { fetchMe, AuthError } from "@/services/api";
import { colors, Spacing } from "@/constant/theme";
import type { User } from "@/types/user";
import AppLoading from "@/components/AppLoading";
import AppError from "@/components/AppError";
import { Profile } from "@/components/Profile";

export default function MyProfile() {
  const { token, signOut } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setError(null);
    fetchMe(token)
      .then(setUser)
      .catch((err) => {
        if (err instanceof AuthError) signOut();
        else
          setError(
            err instanceof Error ? err.message : "Could not load profile",
          );
      })
      .finally(() => setLoading(false));
  }, [token, signOut]);

  if (loading) {
    return <AppLoading text="Loading profile..." />;
  }

  if (error) {
    return (
      <AppError
        title="Could not load profile"
        error={error}
        label="Sign out"
        onPress={signOut}
      />
    );
  }

  if (!user) return null;

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View
        style={{
          position: "absolute",
          top: insets.top + Spacing.one,
          right: insets.right + Spacing.two,
          zIndex: 1,
        }}
      >
        <Button title="Sign out" onPress={signOut} color={colors.primary} />
      </View>
      <Profile user={user} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
});
