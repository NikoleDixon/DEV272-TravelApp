import { useColorMode } from "@/context/ColorMode";
import { colors } from "@/design/themes";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ComponentProps, useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import FormField from "./FormField";

// PasswordInput accepts the same props as FormField
type PasswordInputProps = ComponentProps<typeof FormField>;

export default function PasswordInput(props: PasswordInputProps) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  // false = password is hidden. This is the default.
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FormField
      {...props}
      // true shows dots instead of letters
      secureTextEntry={!showPassword}
      // FormField puts this on the right side of the box
      rightIcon={
        <Pressable
          style={styles.eyeButton}
          // Each press flips false to true, or true to false
          onPress={() => setShowPassword(!showPassword)}
          // Screen readers say this out loud
          accessibilityRole="button"
          accessibilityLabel={`${showPassword ? "Hide" : "Show"} ${props.label.toLowerCase()}`}
        >
          <Ionicons
            name={showPassword ? "eye-outline" : "eye-off-outline"}
            size={24}
            color={theme.mainText}
          />
        </Pressable>
      }
    />
  );
}

const styles = StyleSheet.create({
  eyeButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
});
