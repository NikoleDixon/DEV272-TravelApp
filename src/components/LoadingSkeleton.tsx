import { View } from "react-native";
import { useColorMode } from "../context/ColorMode";
import { colors, spacing } from "../design/themes";

export default function LoadingSkeleton() {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  return (
    <View
      accessible={true}
      accessibilityLabel="Loading destination"
      accessibilityRole="progressbar"
      style={{
        flexDirection: "row",
        padding: spacing.md,
        borderRadius: spacing.lg,
        backgroundColor: theme.elementBackground,
        gap: spacing.md,
      }}
    >
      <View
        style={{
          width: spacing.xxxxxxl,
          height: spacing.xxxxxxl,
          borderRadius: spacing.lg,
          backgroundColor: theme.placeholderBackground,
        }}
      />

      <View style={{ flex: 1, justifyContent: "center", gap: spacing.sm }}>
        <View
          style={{
            width: "85%",
            height: spacing.lg,
            borderRadius: spacing.lg,
            backgroundColor: theme.placeholderBackground,
          }}
        />

        <View
          style={{
            width: "60%",
            height: spacing.md,
            borderRadius: spacing.lg,
            backgroundColor: theme.placeholderBackground,
          }}
        />

        <View
          style={{
            width: "40%",
            height: spacing.md,
            borderRadius: spacing.lg,
            backgroundColor: theme.placeholderBackground,
          }}
        />
      </View>
    </View>
  );
}
