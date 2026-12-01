// Plan Page: This is the page that will provide the details of a plan the user already has.
import { useColorMode } from "@/context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "@/design/themes";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, Stack } from "expo-router";
import {
  Button,
  Pressable,
  StyleSheet,
  View,
  Text,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import TripDestinationCard from "@/components/TripDestinationCard";

export default function PlanPage() {
  const { colorMode, setColorMode } = useColorMode();
  const theme = colors[colorMode];
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background, paddingTop: insets.top },
      ]}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView>
        <View
          style={[
            styles.topBar,
            { backgroundColor: theme.placeholderBackground },
          ]}
        >
          <Pressable
            onPress={() => router.back()}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={[
              styles.backButton,
              {
                backgroundColor: theme.elementBackground,
                borderColor: theme.mainText,
              },
            ]}
          >
            <Ionicons name="chevron-back" size={26} color={theme.mainText} />
          </Pressable>
        </View>
        <Button
          title="Change Color Mode"
          onPress={() =>
            setColorMode(colorMode === "lightMode" ? "darkMode" : "lightMode")
          }
        />
        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.mainText }]}>
            Spring in Europe
          </Text>
          <View
            style={[
              styles.dateCard,
              {
                backgroundColor: theme.elementBackground,
                borderColor: theme.cardBorderColor,
              },
            ]}
          >
            <Ionicons
              name="calendar-outline"
              size={24}
              color={theme.highlightColor}
            />

            <View style={styles.dateInfo}>
              <Text style={[styles.dateLabel, { color: theme.secondaryText }]}>
                Travel dates
              </Text>

              <Text style={[styles.dateText, { color: theme.mainText }]}>
                Sat, Apr 10 – Tue, Apr 20, 2027
              </Text>

              <Text style={[styles.dateLabel, { color: theme.secondaryText }]}>
                11 days
              </Text>
            </View>
          </View>
          <Text style={[styles.sectionTitle, { color: theme.mainText }]}>
            Destinations (2)
          </Text>
          <TripDestinationCard
            name="Lisbon"
            country="Portugal"
            category="Cities"
            imageUrl=""
            onPress={() => {}}
          />
          <View style={styles.destinationSeparator} />
          <TripDestinationCard
            name="Santorini"
            country="Greece"
            category="Beaches"
            imageUrl=""
            onPress={() => {}}
          />
          <Text style={[styles.sectionTitle, { color: theme.mainText }]}>
            Notes
          </Text>
          <View
            style={[
              styles.notesCard,
              {
                backgroundColor: theme.elementBackground,
                borderColor: theme.cardBorderColor,
              },
            ]}
          >
            <Text style={[styles.notesText, { color: theme.mainText }]}>
              Book the ferry from Athens to Santorini early.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topBar: {
    height: 220,
    paddingHorizontal: 16,
    paddingTop: 16,
    alignItems: "flex-start",
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    padding: spacing.xl,
  },
  title: {
    fontFamily: fontFamily.title,
    fontSize: fontSize.screenTitle,
  },
  dateCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
    padding: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: 12,
    borderWidth: 1,
  },
  dateInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  dateLabel: {
    fontFamily: fontFamily.roovia,
    fontSize: fontSize.caption,
  },
  dateText: {
    fontFamily: fontFamily.roovia,
    fontSize: fontSize.body,
    fontWeight: "600",
  },
  sectionTitle: {
    fontFamily: fontFamily.title,
    fontSize: fontSize.sectionTitle,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  destinationSeparator: {
    height: spacing.md,
  },
  notesCard: {
    padding: spacing.lg,
    borderRadius: 12,
    borderWidth: 1,
  },
  notesText: {
    fontFamily: fontFamily.roovia,
    fontSize: fontSize.body,
    lineHeight: 24,
  },
});
