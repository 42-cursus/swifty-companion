import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSession } from "@/ctx";
import { fetchUser, AuthError, NotFoundError } from "@/services/api";
import type { User } from "@/types/user";
import AppLoading from "@/components/AppLoading";
import AppError from "@/components/AppError";
import { Profile } from "@/components/Profile";
import { colors } from "@/constant/theme";

export default function LoginProfile() {
  const { login } = useLocalSearchParams<{ login: string }>();
  const router = useRouter();
  const navigation = useNavigation();
  const { token, signOut } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token || !login) return;
    setLoading(true);
    setError(null);
    fetchUser(token, login)
      .then(setUser)
      .catch((err) => {
        if (err instanceof AuthError) {
          signOut();
          return;
        }
        setError(
          err instanceof NotFoundError
            ? "Login not found"
            : err instanceof Error
              ? err.message
              : "Could not load profile",
        );
      })
      .finally(() => setLoading(false));
  }, [token, login, signOut]);

  useEffect(() => {
    navigation.setOptions({ title: user?.login ?? login ?? "Profile" });
  }, [navigation, user, login]); // navigation as dep is purely for the linter

  if (loading) return <AppLoading text="Loading profile..." />;

  if (error)
    return (
      <AppError
        title="Could not load profile"
        error={error}
        label="Back to search"
        onPress={() => router.back()}
      />
    );

  if (!user) return null;

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <Profile user={user} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
});
