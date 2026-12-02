// Plan Page: This is the page that will provide the details of a plan the user already has.

import { useColorMode } from "@/context/ColorMode";
import { colors } from "@/design/themes";
import { usePullToRefresh } from "@/hooks/usePullToRefresh";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, Stack } from "expo-router";
import { Button, Pressable, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PlanPage() {
  const { colorMode, setColorMode } = useColorMode();
  const theme = colors[colorMode];
  const insets = useSafeAreaInsets();

  // Shared pull-to-refresh hook
  const { refreshProps } = usePullToRefresh();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={{
        paddingTop: insets.top,
      }}
      {...refreshProps}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <Pressable
        onPress={() => router.back()}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        style={styles.backButton}
      >
        <Ionicons name="chevron-back" size={26} color={theme.mainText} />
      </Pressable>

      <Button
        title="Change Color Mode"
        onPress={() =>
          setColorMode(colorMode === "lightMode" ? "darkMode" : "lightMode")
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
  },
});
