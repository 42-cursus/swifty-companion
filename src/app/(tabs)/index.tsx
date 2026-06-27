import { useState } from "react";
import { View, Text, Button, StyleSheet, FlatList } from "react-native";
import { saveToken, getToken, isTokenValid, clearToken } from "@/services/auth";

export default function MyProfile() {
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) => setLog((prev) => [...prev, `> ${msg}`]);

  const testSave = async () => {
    await saveToken("fake_token_123", Date.now() + 7200 * 1000);
    addLog("saveToken() called");
  };

  const testGet = async () => {
    const token = await getToken();
    addLog(`getToken() → ${token ?? "null"}`);
  };

  const testValid = async () => {
    const valid = await isTokenValid();
    addLog(`isTokenValid() → ${valid}`);
  };

  const testClear = async () => {
    await clearToken();
    addLog("clearToken() called");
  };

  const testExpired = async () => {
    await saveToken("expired_token", Date.now() - 1000);
    addLog("Saved expired token");
    const valid = await isTokenValid();
    addLog(`isTokenValid() → ${valid} (should be false)`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Auth Service Test</Text>

      <View style={styles.buttons}>
        <Button title="1. Save token" onPress={testSave} />
        <Button title="2. Get token" onPress={testGet} />
        <Button title="3. Is valid?" onPress={testValid} />
        <Button title="4. Clear token" onPress={testClear} />
        <Button title="5. Test expired" onPress={testExpired} />
      </View>

      <Text style={styles.logTitle}>Log:</Text>
      <Button title="Clear Log" onPress={() => setLog([])} color="#d9534f" />
      <FlatList
        data={log}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.logLine}>{item}</Text>}
      />

      {/*{log.map((line, i) => (
        <Text key={i} style={styles.logLine}>
          {line}
        </Text>
      ))}*/}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  buttons: { gap: 8 },
  logTitle: { fontSize: 16, fontWeight: "600", marginTop: 20, marginBottom: 5 },
  logLine: { fontFamily: "monospace", fontSize: 13 },
});
