import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { Alert, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useColorMode } from "../context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "../design/themes";
import { useBucketList } from "../hooks/useBucketList";
import { usePullToRefresh } from "../hooks/usePullToRefresh";
import type { Destination } from "../types/destination";
import { Button } from "./Button";

type Props = {
  destination: Destination;
};

export default function DestinationDetails({ destination }: Props) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  const router = useRouter();
  const { savedIds, toggleSave } = useBucketList();
  const isSaved = savedIds.includes(destination.id);

  // Pull to refresh: reloads this destination and the saved list.
  const { refreshProps } = usePullToRefresh({
    queryKeys: [["destination", destination.id], ["bucket-items"]],
  });

  const handleToggleSave = async () => {
    const result = await toggleSave(destination.id);

    if (result === "signed-out") {
      router.push("/(tabs)/profile");
    } else if (result === "error") {
      Alert.alert(
        "Couldn't update your bucket list",
        "Please try again in a moment.",
      );
    }
  };
  return (
    <ScrollView
      {...refreshProps}
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      <Image source={{ uri: destination.image_url }} style={styles.image} />

      <Text style={[styles.name, { color: theme.mainText }]}>
        {destination.name}
      </Text>
      <View style={styles.locationRow}>
        <Ionicons
          name="location-outline"
          size={22}
          color={theme.secondaryText}
        />

        <Text style={[styles.country, { color: theme.secondaryText }]}>
          {destination.country}
        </Text>

        <View
          style={[
            styles.categoryBadge,
            { backgroundColor: theme.elementBackground },
          ]}
        >
          <Text style={{ color: theme.secondaryText }}>
            {destination.category}
          </Text>
        </View>
      </View>
      <View style={styles.aboutSection}>
        <Text style={[styles.aboutTitle, { color: theme.mainText }]}>
          About
        </Text>

        <Text style={[styles.description, { color: theme.mainText }]}>
          {destination.description}
        </Text>
      </View>
      <View style={styles.infoSection}>
        <Text style={[styles.infoText, { color: theme.secondaryText }]}>
          Region: {destination.region}
        </Text>

        <Text style={[styles.infoText, { color: theme.secondaryText }]}>
          Best Season: {destination.best_season}
        </Text>

        <Text style={[styles.infoText, { color: theme.secondaryText }]}>
          Cost Level: {destination.cost_level}
        </Text>
      </View>

      <View style={styles.buttons}>
        <Button
          title={isSaved ? "Remove from Bucket List" : "Save to Bucket List"}
          onPress={handleToggleSave}
        />

        <Button
          title={`Plan a Trip to ${destination.name}`}
          onPress={() =>
            router.push({
              pathname: "/trip/new",
              params: { destinationId: destination.id },
            })
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    flexGrow: 1,
  },
  image: {
    width: "100%",
    height: 320,
    borderRadius: spacing.lg,
  },
  name: {
    fontSize: fontSize.screenTitle,
    fontFamily: fontFamily.title,
    marginTop: spacing.lg,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.sm,
    gap: spacing.xs,
    marginLeft: spacing.md,
  },
  country: {
    fontSize: fontSize.body,
  },
  categoryBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.lg,
    marginLeft: spacing.md,
  },
  aboutSection: {
    marginTop: spacing.xl,
  },
  aboutTitle: {
    fontSize: fontSize.sectionTitle,
    fontFamily: fontFamily.title,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: fontSize.body,
    lineHeight: spacing.xxl,
  },
  infoSection: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  infoText: {
    fontSize: fontSize.body,
    fontFamily: fontFamily.roovia,
  },
  buttons: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
});
