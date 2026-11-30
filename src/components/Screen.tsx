import { PropsWithChildren } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
export function Screen({ children }: PropsWithChildren) {
  return <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
    <View>{children}</View>
  </ScrollView>;
}
export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#0B1020" },
  content: { padding: 18, paddingBottom: 40 },
  title: { color: "#F8FAFC", fontSize: 28, fontWeight: "800", marginBottom: 8 },
  subtitle: { color: "#9CA3AF", fontSize: 14, marginBottom: 18 },
  card: { backgroundColor: "#151D31", borderColor: "#27324A", borderWidth: 1, borderRadius: 20, padding: 16, marginBottom: 14 },
  text: { color: "#F3F4F6", fontSize: 15 },
  muted: { color: "#9CA3AF", fontSize: 13 },
  button: { backgroundColor: "#8B5CF6", padding: 13, borderRadius: 13, alignItems: "center", marginTop: 10 },
  buttonText: { color: "white", fontWeight: "700" },
  input: { backgroundColor: "#0B1020", borderColor: "#35405B", borderWidth: 1, color: "white", borderRadius: 12, padding: 12, marginTop: 8, marginBottom: 8 }
});
