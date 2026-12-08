// Plan Tab: for planning a trip
import { Button } from "@/components/Button";
import EmptyState from "@/components/EmptyState";
import ErrorMessage from "@/components/ErrorMessage";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ScreenHeader from "@/components/ScreenHeader";
import TripCard from "@/components/TripCard";
import { useAuth } from "@/context/AuthContext";
import { useColorMode } from "@/context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "@/design/themes";
import { useDestinations } from "@/hooks/useDestinations";
import { usePullToRefresh } from "@/hooks/usePullToRefresh";
import { useTripDestinations } from "@/hooks/useTripDestinations";
import { useTrips } from "@/hooks/useTrips";
import type { Trip } from "@/types/trip";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

function TripCardItem({ trip }: { trip: Trip }) {
  const {
    data: tripDestinations = [],
    isLoading: tripsLoading,
    isError: tripsError,
  } = useTripDestinations(trip.id);

  const {
    data: destinations = [],
    isLoading: destinationsLoading,
    isError: destinationsError,
  } = useDestinations();

  if (tripsLoading || destinationsLoading) {
    return <LoadingSkeleton />;
  }

  if (tripsError || destinationsError) {
    return (
      <ErrorMessage
        title="Unable to load destinations"
        message="Something went wrong."
      />
    );
  }

  const destinationNames = tripDestinations.map((item) => {
    const destination = destinations.find(
      (destination) => destination.id === item.destination_id,
    );

    return destination?.name ?? "Unknown destination";
  });
  const firstDestination = destinations.find(
    (destination) => destination.id === tripDestinations[0]?.destination_id,
  );

  return (
    <TripCard
      title={trip.title}
      startDate={trip.start_date}
      endDate={trip.end_date}
      destinationNames={destinationNames}
      imageUrl={firstDestination?.image_url}
      onPress={() =>
        router.push({
          pathname: "/trip/[id]",
          params: { id: trip.id },
        })
      }
    />
  );
}

export function ErrorBoundary({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <View style={styles.container}>
      <ErrorMessage
        title="Unable to load trips"
        message={error.message || "Something went wrong. Please try again."}
        onRetry={retry}
      />
    </View>
  );
}

export default function PlanScreen() {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  const { user, isSignedIn, loading: authLoading } = useAuth();

  const { data: trips = [], isLoading, isError, refetch } = useTrips(user?.id);

  // Shared pull-to-refresh hook
  const { refreshProps } = usePullToRefresh({
    onRefresh: refetch,
  });

  const sortedTrips = [...trips].sort((a, b) =>
    (a.start_date ?? "9999-12-31").localeCompare(b.start_date ?? "9999-12-31"),
  );

  if (authLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]} />
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader
        title="Plan Trip"
        subtitle={
          isSignedIn
            ? "Turn your bucket list into trips"
            : "You are browsing as a guest"
        }
      />

      {!isSignedIn && (
        <View style={styles.guestContainer}>
          <View style={{ flex: 1, justifyContent: "center" }}>
            <EmptyState
              title="Sign in to plan trips"
              message="Create trips for the places you want to visit. You need an account to save them."
              buttonText="Go to Sign in"
              onButtonPress={() => router.push("/(tabs)/profile")}
              icon={
                <View
                  style={[
                    styles.emptyStateIcon,
                    {
                      backgroundColor: theme.elementBackground,
                      borderColor: theme.inputBorder,
                    },
                  ]}
                >
                  <Ionicons
                    name="lock-closed-outline"
                    size={40}
                    color={theme.highlightColor}
                  />
                </View>
              }
            />
          </View>

          <Pressable
            onPress={() => router.navigate("/")}
            accessibilityRole="link"
            accessibilityLabel="Keep exploring"
            style={styles.exploreLink}
          >
            <Text
              style={[styles.exploreLinkText, { color: theme.highlightColor }]}
            >
              Keep exploring
            </Text>
          </Pressable>
        </View>
      )}

      {isSignedIn && isLoading && (
        <View style={styles.skeletons}>
          <LoadingSkeleton />
          <LoadingSkeleton />
          <LoadingSkeleton />
        </View>
      )}

      {isSignedIn && !isLoading && isError && (
        <ErrorMessage
          title="Unable to load trips"
          message="Something went wrong. Please try again."
          onRetry={() => refetch()}
        />
      )}

      {isSignedIn && !isLoading && !isError && trips.length === 0 && (
        <EmptyState
          title="No trips yet"
          message="Create your first trip and add the places you want to visit."
          buttonText="+ Create trip"
          onButtonPress={() => router.push("/trip/new")}
          icon={
            <View
              style={[
                styles.emptyStateIcon,
                {
                  backgroundColor: theme.elementBackground,
                  borderColor: theme.inputBorder,
                },
              ]}
            >
              <Ionicons
                name="calendar-outline"
                size={40}
                color={theme.highlightColor}
              />
            </View>
          }
        />
      )}

      {isSignedIn && !isLoading && !isError && trips.length > 0 && (
        <View style={styles.tripsContainer}>
          <Button
            title="+ Create trip"
            onPress={() => router.push("/trip/new")}
          />

          <Text style={[styles.tripsTitle, { color: theme.mainText }]}>
            Your trips
          </Text>

          <FlatList
            data={sortedTrips}
            {...refreshProps}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <TripCardItem trip={item} />}
            ItemSeparatorComponent={() => <View style={styles.cardSeparator} />}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
  },
  guestContainer: {
    flex: 1,
    justifyContent: "center",
  },
  emptyStateIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  exploreLink: {
    alignItems: "center",
    minHeight: 48,
    justifyContent: "center",
  },
  exploreLinkText: {
    fontSize: fontSize.body,
    fontFamily: fontFamily.roovia,
    textDecorationLine: "underline",
    fontWeight: "600",
  },
  skeletons: {
    gap: spacing.md,
  },
  tripsContainer: {
    flex: 1,
  },
  tripsTitle: {
    fontFamily: fontFamily.title,
    fontSize: fontSize.sectionTitle,
    marginVertical: spacing.lg,
  },
  cardSeparator: {
    height: spacing.md,
  },
});
