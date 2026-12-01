import { Pressable, StyleSheet, Text } from "react-native";
import { useColorMode } from "../context/ColorMode";
import { colors } from "../design/themes";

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
    padding: 12,
    minHeight: 48,
    minWidth: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    fontSize: 16,
  },
});
