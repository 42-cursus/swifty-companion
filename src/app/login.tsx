import { AppButton } from "@/components/AppButton";
import { ThemedText } from "@/components/ThemedText";
import { BorderRadius, colors, Spacing } from "@/constant/theme";
import { Image } from "expo-image";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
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
          onPress={() => console.log("Login pressed")}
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
