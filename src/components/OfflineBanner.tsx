import { useColorMode } from "@/context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "@/design/themes";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Shows at the top of the app while the device is offline.
// Rendered once in the root layout, so every screen gets it.
export default function OfflineBanner() {
  const { isOffline } = useNetworkStatus();
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  const insets = useSafeAreaInsets();

  if (!isOffline) return null;

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        {
          backgroundColor: theme.elementBackground,
          borderBottomColor: theme.errorTextColor,
          paddingTop: insets.top + spacing.sm,
        },
      ]}
    >
      <Ionicons
        name="cloud-offline-outline"
        size={22}
        color={theme.errorTextColor}
      />
      <Text style={[styles.text, { color: theme.mainText }]}>
        You&#39;re offline. Showing saved data where available.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    borderBottomWidth: 2,
  },
  text: {
    flex: 1,
    fontSize: fontSize.caption,
    fontFamily: fontFamily.roovia,
  },
});
