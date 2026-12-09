import { Pressable, StyleSheet, Text } from "react-native";
import { useColorMode } from "../context/ColorMode";
import { colors, fontSize, spacing } from "../design/themes";

type ButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export function Button({ title, onPress, disabled = false }: ButtonProps) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled }}
      style={[
        styles.button,
        { backgroundColor: theme.btnBackground, opacity: disabled ? 0.5 : 1 },
      ]}
    >
      <Text style={[styles.buttonText, { color: theme.btnText }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: spacing.md,
    minHeight: spacing.xxxl,
    minWidth: spacing.xxxl,
    borderRadius: spacing.lg,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    fontSize: fontSize.body,
  },
});
