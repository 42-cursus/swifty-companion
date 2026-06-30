import { useState } from "react";
import {
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppButton } from "@/components/AppButton";
import { colors, Spacing, BorderRadius, FontSizes } from "@/constant/theme";

export default function Search() {
  const router = useRouter();
  const [login, setLogin] = useState("");

  const submit = () => {
    const trimmed = login.trim();
    if (!trimmed) return;
    router.push(`/search/${encodeURIComponent(trimmed)}`);
  };

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.wrap}
      >
        <TextInput
          value={login}
          onChangeText={setLogin}
          placeholder="Enter 42 login"
          placeholderTextColor={colors.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          onSubmitEditing={submit}
          style={styles.input}
        />
        <AppButton
          label="Search"
          symbol={{ ios: "magnifyingglass", android: "search" }}
          onPress={submit}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  wrap: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.three,
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: BorderRadius.medium,
    padding: Spacing.three,
    fontSize: FontSizes.small,
    color: colors.text,
  },
});
