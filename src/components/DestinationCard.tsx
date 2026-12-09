import { FontAwesome } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useColorMode } from "../context/ColorMode";
import { colors, fontSize, spacing } from "../design/themes";

type DestinationCardProps = {
  name: string;
  country: string;
  category: string;
  imageUrl: string;
  isSaved: boolean;
  onToggleSave: () => void;
  onPress: () => void;
};

export default function DestinationCard({
  name,
  country,
  category,
  imageUrl,
  isSaved,
  onToggleSave,
  onPress,
}: DestinationCardProps) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  return (
    <Pressable
      onPress={onPress}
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
        accessible={true}
        accessibilityLabel={`Image of ${name}, ${country}`}
      />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.mainText }]}>{name}</Text>
        <Text style={[styles.country, { color: theme.secondaryText }]}>
          {country}
        </Text>
        <View
          style={[
            styles.categoryChip,
            { backgroundColor: theme.placeholderBackground },
          ]}
        >
          <Text style={[styles.categoryText, { color: theme.mainText }]}>
            {category}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={onToggleSave}
        accessibilityRole="button"
        accessibilityState={{ selected: isSaved }}
        accessibilityLabel={
          isSaved
            ? `Remove ${name} from bucket list`
            : `Add ${name} to bucket list`
        }
        style={styles.saveButton}
      >
        <FontAwesome
          name={isSaved ? "heart" : "heart-o"}
          size={spacing.xl}
          color={theme.errorTextColor}
        />
      </Pressable>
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
    width: spacing.xxxxxl,
    height: spacing.xxxxxl,
    borderRadius: spacing.lg,
  },
  info: {
    marginLeft: spacing.md,
    flex: 1,
  },
  name: {
    fontSize: fontSize.label,
    fontWeight: "600",
  },
  country: {
    fontSize: fontSize.body,
    marginTop: spacing.xs,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: spacing.lg,
    alignSelf: "flex-start",
    marginTop: spacing.sm,
  },
  categoryText: {
    fontSize: fontSize.body,
    fontWeight: "500",
  },
  saveButton: {
    minWidth: spacing.xxxl,
    minHeight: spacing.xxxl,
    alignItems: "center",
    justifyContent: "center",
  },
});
