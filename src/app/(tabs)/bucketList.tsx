import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { Button } from "../../components/Button";
import CategoryFilter from "../../components/CategoryFilter";
import DestinationCard from "../../components/DestinationCard";
import ErrorMessage from "../../components/ErrorMessage";
import LoadingSkeleton from "../../components/LoadingSkeleton";
import { categories, getCategoryLabel } from "../../constants/categories";
import { useColorMode } from "../../context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "../../design/themes";
import { useBucketList } from "../../hooks/useBucketList";
import { useDestinations } from "../../hooks/useDestinations";
import { usePullToRefresh } from "../../hooks/usePullToRefresh";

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
        title="Unable to load your bucket list"
        message={error.message || "Something went wrong. Please try again."}
        onRetry={retry}
      />
    </View>
  );
}

export default function BucketList() {
  const router = useRouter();
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  // Get destination data and loading or error status.
  const {
    data,
    isLoading,
    isError,
    isPending,
    fetchStatus,
    refetch: refetchDestinations,
  } = useDestinations();

  // Saved destinations come from the shared bucket list (Supabase).
  const {
    savedIds,
    isSignedIn,
    loading: savedLoading,
    isError: savedError,
    savedOfflineNoData,
    refetch: refetchSavedItems,
    toggleSave,
  } = useBucketList();

  // Offline with nothing cached: the query is paused, not failed, so
  // isError stays false and isLoading is false. Catch it here so we show
  // a readable message instead of an empty list. Covers both the
  // destinations and the saved items.
  const isOfflineNoData =
    (isPending && fetchStatus === "paused") || savedOfflineNoData;

  // A failed refresh should not hide data we already have cached.
  const hasLoadError = (isError && !data) || savedError || isOfflineNoData;

  // Pull to refresh: reloads destinations and the saved list.
  // Must stay above the early returns below (hooks can't run after a return).
  const { refreshProps } = usePullToRefresh({
    queryKeys: [["destinations"], ["bucket-items"]],
  });

  // Store selected category and any save error message.
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [saveError, setSaveError] = useState("");

  // Filter destinations by category and bucket list.
  const filteredDestinations = (data ?? []).filter((item) => {
    const selected = categories.find(
      (category) => category.value === selectedCategory,
    );

    const matchesCategory =
      selectedCategory === "all" || selected?.types.includes(item.category);
    const isSaved = savedIds.includes(item.id);

    return matchesCategory && isSaved;
  });

  // Add or remove a destination from the saved list.
  const handleToggle = async (id: string) => {
    const result = await toggleSave(id);

    if (result === "signed-out") {
      router.push("/(tabs)/profile");
    } else if (result === "error") {
      setSaveError("Could not update your bucket list. Please try again.");
    } else {
      setSaveError("");
    }
  };

  // Show loading placeholders while destinations or saved items load.
  if (isLoading || savedLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.title, { color: theme.mainText }]}>
          Bucket List
        </Text>

        <Text style={{ color: theme.secondaryText }}>
          Loading destinations...
        </Text>

        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
      </View>
    );
  }

  // Show an error message if destinations fail to load, or if we are
  // offline with nothing saved on the device.
  // It is a ScrollView so the user can pull down to try again.
  if (hasLoadError) {
    return (
      <ScrollView
        {...refreshProps}
        style={{ backgroundColor: theme.background }}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={[styles.title, { color: theme.mainText }]}>
          Bucket List
        </Text>

        <ErrorMessage
          title={
            isOfflineNoData ? "You're offline" : "Unable to load destinations"
          }
          message={
            isOfflineNoData
              ? "Connect to the internet, then pull down to try again."
              : "Please try again later or pull down to try again."
          }
          onRetry={() => {
            void Promise.all([refetchDestinations(), refetchSavedItems()]);
          }}
        />
      </ScrollView>
    );
  }

  // Signed out users have no bucket list, so ask them to sign in.
  if (!isSignedIn) {
    return (
      <ScrollView
        {...refreshProps}
        style={{ backgroundColor: theme.background }}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={[styles.title, { color: theme.mainText }]}>
          Bucket List
        </Text>

        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyTitle, { color: theme.mainText }]}>
            Sign in to see your bucket list
          </Text>

          <Text style={[styles.emptyMessage, { color: theme.secondaryText }]}>
            Your saved destinations are kept with your account.
          </Text>

          <View style={styles.signInButton}>
            <Button title="Sign in" onPress={() => router.push("/sign-in")} />
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Bucket List screen header */}
      <Text style={[styles.title, { color: theme.mainText }]}>Bucket List</Text>
      <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
        Your next adventure awaits!
      </Text>

      {/* Display category filters (shared with the Explore screen). */}
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* Show the selected category and number of results. */}
      <View style={styles.resultsHeading}>
        <Text
          style={[styles.resultsTitle, { color: theme.mainText }]}
          numberOfLines={1}
        >
          {selectedCategory === "all"
            ? "All destinations"
            : categories.find((category) => category.value === selectedCategory)
                ?.label}
        </Text>

        <Text
          style={[styles.resultsCount, { color: theme.secondaryText }]}
          numberOfLines={1}
        >
          Showing {filteredDestinations.length} places
        </Text>
      </View>

      {/* Only shows when saving or removing failed. */}
      {saveError !== "" && (
        <Text
          style={[styles.saveError, { color: theme.errorTextColor }]}
          accessibilityRole="alert"
        >
          {saveError}
        </Text>
      )}

      {/* Display destination cards or an empty results message. */}
      <FlatList
        {...refreshProps}
        data={filteredDestinations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={styles.cardSeparator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyTitle, { color: theme.mainText }]}>
              No destinations found
            </Text>

            <Text style={[styles.emptyMessage, { color: theme.secondaryText }]}>
              Try another category or add a destination.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const categoryLabel = getCategoryLabel(item.category);

          return (
            <DestinationCard
              name={item.name}
              country={item.country}
              category={categoryLabel}
              imageUrl={item.image_url}
              isSaved={savedIds.includes(item.id)}
              onToggleSave={() => handleToggle(item.id)}
              onPress={() =>
                router.push({
                  pathname: "/destination/[id]",
                  params: { id: item.id },
                })
              }
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.xl,
  },
  title: {
    fontWeight: "bold",
    marginBottom: spacing.sm,
    fontSize: fontSize.screenTitle,
    fontFamily: fontFamily.title,
  },
  subtitle: {
    fontSize: fontSize.label,
    marginBottom: spacing.md,
  },
  resultsHeading: {
    height: spacing.xxxl,
    flexShrink: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  resultsTitle: {
    fontSize: fontSize.sectionTitle,
    lineHeight: spacing.xxl,
    fontWeight: "bold",
    fontFamily: fontFamily.title,
  },
  resultsCount: {
    fontSize: fontSize.caption,
    lineHeight: spacing.xxl,
  },
  saveError: {
    fontSize: fontSize.caption,
    marginBottom: spacing.sm,
  },
  listContainer: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },
  cardSeparator: {
    height: spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: fontSize.sectionTitle,
    fontWeight: "600",
    textAlign: "center",
    fontFamily: fontFamily.title,
  },
  emptyMessage: {
    fontSize: fontSize.caption,
    textAlign: "center",
    marginTop: spacing.sm,
  },
  signInButton: {
    alignSelf: "stretch", // makes the button fill the width
    marginTop: spacing.lg,
  },
});
