import Ionicons from "@expo/vector-icons/Ionicons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useColorMode } from "../context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "../design/themes";

const formatDate = (date: string) => {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

type TripCardProps = {
  title: string;
  startDate: string | null;
  endDate: string | null;
  destinationNames: string[];
  imageUrl?: string | null;
  onPress: () => void;
};

export default function TripCard({
  title,
  startDate,
  endDate,
  destinationNames,
  imageUrl,
  onPress,
}: TripCardProps) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${title}`}
      style={[
        styles.container,
        {
          backgroundColor: theme.elementBackground,
          borderColor: theme.cardBorderColor,
        },
      ]}
    >
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View
          style={[
            styles.image,
            { backgroundColor: theme.placeholderBackground },
          ]}
        >
          <Ionicons
            name="image-outline"
            size={spacing.xxl}
            color={theme.secondaryText}
          />
        </View>
      )}

      <View style={styles.info}>
        <Text style={[styles.title, { color: theme.mainText }]}>{title}</Text>
        <Text style={[styles.destinations, { color: theme.secondaryText }]}>
          {destinationNames.length}{" "}
          {destinationNames.length === 1 ? "destination" : "destinations"}{" "}
          {destinationNames.join(", ")}
        </Text>

        <View style={styles.dates}>
          <Ionicons
            name="calendar-outline"
            size={16}
            color={theme.secondaryText}
          />
          <Text style={[styles.dateText, { color: theme.secondaryText }]}>
            {startDate && endDate
              ? `${formatDate(startDate)} – ${formatDate(endDate)}`
              : "Dates not set"}
          </Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={24} color={theme.secondaryText} />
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
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
  },
  title: {
    fontFamily: fontFamily.roovia,
    fontSize: fontSize.label,
    fontWeight: "600",
  },
  dates: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  destinations: {
    fontFamily: fontFamily.roovia,
    fontSize: fontSize.caption,
    marginTop: spacing.xs,
  },
  dateText: {
    fontFamily: fontFamily.roovia,
    flexShrink: 1,
  },
});
