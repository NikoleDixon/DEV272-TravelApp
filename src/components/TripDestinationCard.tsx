//Reusable card to display each destination included in a trip.
import { useColorMode } from "@/context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "@/design/themes";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type TripDestinationCardProps = {
  name: string;
  country: string;
  category: string;
  imageUrl: string;
  onPress: () => void;
};

export default function TripDestinationCard({
  name,
  country,
  category,
  imageUrl,
  onPress,
}: TripDestinationCardProps) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${name}`}
      style={[
        styles.container,
        {
          backgroundColor: theme.elementBackground,
          borderColor: theme.cardBorderColor,
        },
      ]}
    >
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        accessible={false}
      />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.mainText }]}>{name}</Text>
        <Text style={[styles.details, { color: theme.secondaryText }]}>
          {country} · {category}
        </Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={spacing.xl}
        color={theme.secondaryText}
        accessible={false}
      />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    borderRadius: spacing.lg,
    borderWidth: 1,
  },
  image: {
    width: spacing.xxxxl,
    height: spacing.xxxxl,
    borderRadius: spacing.lg,
    marginRight: spacing.md,
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    fontFamily: fontFamily.roovia,
    fontSize: fontSize.body,
    fontWeight: "600",
  },
  details: {
    fontFamily: fontFamily.roovia,
    fontSize: fontSize.caption,
  },
});
