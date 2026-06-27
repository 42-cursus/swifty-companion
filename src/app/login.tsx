import { AppButton } from "@/components/AppButton";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Welcome</Text>
      <Text>Please login to continue</Text>
      <AppButton
        label="Login with 42"
        onPress={() => {
          console.log("Login pressed");
        }}
        style={{ backgroundColor: "black" }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
