// Plan Page: This is the page that will provide the details of a plan the user already has.
import BackBar from "@/components/BackBar";
import { Button } from "@/components/Button";
import EmptyState from "@/components/EmptyState";
import ErrorMessage from "@/components/ErrorMessage";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import TripDestinationCard from "@/components/TripDestinationCard";
import { useAuth } from "@/context/AuthContext";
import { useColorMode } from "@/context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "@/design/themes";
import { useDeleteTrip } from "@/hooks/useDeleteTrip";
import { useDestinations } from "@/hooks/useDestinations";
import { usePullToRefresh } from "@/hooks/usePullToRefresh";
import { useTrip } from "@/hooks/useTrip";
import { useTripDestinations } from "@/hooks/useTripDestinations";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Expo Router renders this when the screen throws while rendering.
// It has its own back bar and theme so the user is never stuck.
export function ErrorBoundary({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background, paddingTop: insets.top },
      ]}
    >
      <BackBar title="Trip" />
      <ErrorMessage
        title="Unable to load trip"
        message={error.message || "Something went wrong. Please try again."}
        onRetry={retry}
      />
    </View>
  );
}

export default function PlanPage() {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const deleteTrip = useDeleteTrip();
  const {
    data: trip,
    isLoading: tripsLoading,
    isError: tripError,
    refetch: refetchTrip,
  } = useTrip(id);
  const {
    data: tripDestinations = [],
    isLoading: tripDestinationsLoading,
    isError: tripDestinationsError,
    refetch: refetchTripDestinations,
  } = useTripDestinations(id);
  const {
    data: destinations = [],
    isLoading: destinationsLoading,
    isError: destinationsError,
    refetch: refetchDestinations,
  } = useDestinations();
  const isLoading =
    tripsLoading || tripDestinationsLoading || destinationsLoading;

  // Shared pull-to-refresh hook. It needs the query keys, otherwise
  // pulling down refreshes nothing.
  const { refreshProps } = usePullToRefresh({
    queryKeys: [["trip", id], ["trip-destinations", id], ["destinations"]],
  });

  const isError = tripError || tripDestinationsError || destinationsError;
  const tripDays =
    trip?.start_date && trip?.end_date
      ? (new Date(trip.end_date).getTime() -
          new Date(trip.start_date).getTime()) /
          86400000 +
        1
      : 0;
  const firstDestination = destinations.find(
    (destination) => destination.id === tripDestinations[0]?.destination_id,
  );
  const handleRetry = () => {
    refetchTrip();
    refetchTripDestinations();
    refetchDestinations();
  };
  const handleDeleteTrip = () => {
    if (!user || !trip || deleteTrip.isPending) return;

    Alert.alert(
      "Delete Trip?",
      "Are you sure you want to delete this trip? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteTrip.mutateAsync({
                id: trip.id,
                userId: user.id,
              });

              router.dismissTo("/(tabs)/plan");
            } catch {
              Alert.alert("Unable to delete trip", "Please try again.");
            }
          },
        },
      ],
    );
  };
  return (
    // The outer View holds the top padding, so the ScrollView (and its
    // spinner) starts below the status bar and notch.
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background, paddingTop: insets.top },
      ]}
    >
      <ScrollView style={styles.container} {...refreshProps}>
        {/* Cover area with a floating back button. It is outside the
            loading/error/not-found branches below, so every state has a way back. */}
        <View
          style={[
            styles.topBar,
            { backgroundColor: theme.placeholderBackground },
          ]}
        >
          {firstDestination?.image_url && (
            <Image
              source={{ uri: firstDestination.image_url }}
              style={styles.coverImage}
              resizeMode="cover"
              accessible={false}
            />
          )}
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
        {isLoading ? (
          <LoadingSkeleton />
        ) : isError ? (
          <ErrorMessage
            title="Unable to load trip"
            message="Something went wrong."
            onRetry={handleRetry}
          />
        ) : !trip ? (
          <EmptyState
            title="Trip not found"
            message="This trip is not available."
            buttonText="Go Back"
            onButtonPress={() => router.back()}
          />
        ) : (
          <View style={styles.content}>
            <Text
              accessibilityRole="header"
              style={[styles.title, { color: theme.mainText }]}
            >
              {trip.title}
            </Text>
            <Button
              title="Edit Trip"
              onPress={() =>
                router.push({
                  pathname: "/trip/edit",
                  params: { id },
                })
              }
            />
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
                <Text
                  style={[styles.dateLabel, { color: theme.secondaryText }]}
                >
                  Travel dates
                </Text>

                <Text style={[styles.dateText, { color: theme.mainText }]}>
                  {trip.start_date} – {trip.end_date}
                </Text>

                <Text
                  style={[styles.dateLabel, { color: theme.secondaryText }]}
                >
                  {tripDays > 0 ? `${tripDays} days` : "No dates selected"}
                </Text>
              </View>
            </View>
            <Text style={[styles.sectionTitle, { color: theme.mainText }]}>
              Destinations ({tripDestinations.length})
            </Text>
            {tripDestinations.length === 0 && (
              <EmptyState
                title="No destinations yet"
                message="Add destinations to your trip."
              />
            )}
            {tripDestinations.map((item) => {
              const destination = destinations.find(
                (destination) => destination.id === item.destination_id,
              );

              if (!destination) {
                return null;
              }

              return (
                <View key={item.id}>
                  <TripDestinationCard
                    name={destination.name}
                    country={destination.country}
                    category={destination.category}
                    imageUrl={destination.image_url ?? ""}
                    onPress={() =>
                      router.push({
                        pathname: "/destination/[id]",
                        params: { id: destination.id },
                      })
                    }
                  />
                  <View style={styles.destinationSeparator} />
                </View>
              );
            })}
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
                {trip.notes || "No notes added yet."}
              </Text>
            </View>
            <Pressable
              onPress={handleDeleteTrip}
              disabled={deleteTrip.isPending}
              style={[
                styles.deleteButton,
                {
                  borderColor: theme.errorTextColor,
                  opacity: deleteTrip.isPending ? 0.5 : 1,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Delete Trip"
              accessibilityState={{ disabled: deleteTrip.isPending }}
            >
              <Ionicons
                name="trash-outline"
                size={20}
                color={theme.errorTextColor}
              />
              <Text
                style={[
                  styles.deleteButtonText,
                  { color: theme.errorTextColor },
                ]}
              >
                {deleteTrip.isPending ? "Deleting trip..." : "Delete Trip"}
              </Text>
            </Pressable>
          </View>
        )}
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
    alignItems: "flex-start",
  },
  backButton: {
    width: spacing.xxxl,
    height: spacing.xxxl,
    borderRadius: spacing.xxl,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: spacing.lg,
    marginLeft: spacing.lg,
  },
  content: {
    padding: spacing.xl,
  },
  title: {
    fontFamily: fontFamily.title,
    fontSize: fontSize.screenTitle,
    marginBottom: spacing.md,
  },
  dateCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
    padding: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: spacing.lg,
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
    borderRadius: spacing.lg,
    borderWidth: 1,
  },
  notesText: {
    fontFamily: fontFamily.roovia,
    fontSize: fontSize.body,
    lineHeight: spacing.xl,
  },
  coverImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    marginTop: spacing.xl,
    padding: spacing.md,
    minHeight: spacing.xxxl,
    borderRadius: spacing.lg,
    borderWidth: 1,
  },
  deleteButtonText: {
    fontFamily: fontFamily.roovia,
    fontSize: fontSize.body,
    fontWeight: "600",
  },
});
