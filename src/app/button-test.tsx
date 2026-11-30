import { useColorMode } from "@/context/ColorMode";
import { colors } from "@/design/themes";
import { View } from "react-native";

export default function ButtonTest() {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.background,
        justifyContent: "center",
        padding: 20,
      }}
    />
  );
}
