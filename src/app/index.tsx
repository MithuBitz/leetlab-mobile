import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "@/hooks/use-auth";

export default function Index() {
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      // RootNavigator redirects to sign-in once the session clears.
      await signOut();
    } catch (err) {
      Alert.alert(
        "Sign out failed",
        err instanceof Error ? err.message : "Unknown error",
      );
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.account}>
        <Text style={styles.label}>Signed in as</Text>
        <Text style={styles.email}>{user?.email ?? "your account"}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Sign out"
        accessibilityState={{ disabled: signingOut, busy: signingOut }}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          signingOut && styles.buttonDisabled,
        ]}
        disabled={signingOut}
        onPress={handleSignOut}
      >
        {signingOut ? (
          <ActivityIndicator color="#fafafa" />
        ) : (
          <>
            <Feather name="log-out" size={18} color="#fafafa" />
            <Text style={styles.buttonLabel}>Sign out</Text>
          </>
        )}
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0a0a0c",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  account: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  label: {
    color: "#9e9ea7",
    fontSize: 15,
  },
  email: {
    color: "#fafafa",
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.12)",
    paddingHorizontal: 20,
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonLabel: {
    color: "#fafafa",
    fontSize: 16,
    fontWeight: "600",
  },
});
