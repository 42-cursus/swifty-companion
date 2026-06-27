import { View, Text, Button, StyleSheet } from "react-native";
import { useSession } from "@/ctx";

export default function MyProfile() {
  const { token, signOut } = useSession();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.text}>Token: {token ? "✅ set" : "❌ missing"}</Text>
      <Button title="Sign out" onPress={signOut} color="#d9534f" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 12, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "bold" },
  text: { fontSize: 16, color: "#4f4f4f" },
});