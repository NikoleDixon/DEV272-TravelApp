import { Text, View } from "react-native";
import { useColorMode } from "../context/ColorMode";
import { colors, fontSize, spacing } from "../design/themes";
import { Button } from "./Button";

type ErrorMessageProps = {
  title: string;
  message: string;
  onRetry?: () => void;
};
export default function ErrorMessage({
  title,
  message,
  onRetry,
}: ErrorMessageProps) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.xl,
        gap: spacing.md,
      }}
    >
      <Text
        style={{
          fontSize: fontSize.sectionTitle,
          fontWeight: "bold",
          color: theme.errorTextColor,
          textAlign: "center",
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          fontSize: fontSize.body,
          color: theme.secondaryText,
          textAlign: "center",
          lineHeight: spacing.xl,
        }}
      >
        {message}
      </Text>
      {onRetry && <Button title="Try Again" onPress={onRetry} />}
    </View>
  );
}
