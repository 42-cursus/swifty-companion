import { View, Text, StyleSheet } from "react-native";
import { ThemedText } from "../ThemedText";

export function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <ThemedText variant={"caption"}>{label}</ThemedText>
      <ThemedText variant={"bold"}>{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
