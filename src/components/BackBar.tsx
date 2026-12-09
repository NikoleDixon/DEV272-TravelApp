import { useColorMode } from "@/context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "@/design/themes";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type BackBarProps = {
  title?: string;
  // Overrides the default router.back() (e.g. to go to a specific tab).
  onBack?: () => void;
};

// Custom top bar: back button + optional screen title.
// Used on every screen that hides the native Stack header.
export default function BackBar({ title, onBack }: BackBarProps) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  return (
    <View style={styles.topBar}>
      <Pressable
        onPress={onBack ?? (() => router.back())}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        style={styles.backButton}
      >
        <Ionicons name="chevron-back" size={26} color={theme.mainText} />
      </Pressable>
      {title && (
        <Text
          accessibilityRole="header"
          numberOfLines={1}
          style={[styles.title, { color: theme.mainText }]}
        >
          {title}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
  backButton: {
    minWidth: spacing.xxxl,
    minHeight: spacing.xxxl,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    flex: 1,
    fontSize: fontSize.body,
    fontFamily: fontFamily.roovia,
    fontWeight: "600",
  },
});
