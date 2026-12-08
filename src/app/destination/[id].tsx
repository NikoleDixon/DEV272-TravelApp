import DestinationDetails from "@/components/DestinationDetails";
import EmptyState from "@/components/EmptyState";
import ErrorMessage from "@/components/ErrorMessage";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { useColorMode } from "@/context/ColorMode";
import { colors } from "@/design/themes";
import { useDestination } from "@/hooks/useDestination";
import { usePullToRefresh } from "@/hooks/usePullToRefresh";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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
        title="Unexpected Detour!"
        message={error.message || "Something went wrong. Please try again."}
        onRetry={retry}
      />
    </View>
  );
}
export default function DestinationPage() {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: destination, isPending, isError, refetch } = useDestination(id);

  // Used for the error / not-found screens.
  // (DestinationDetails has its own pull to refresh for the loaded screen.)
  // Must stay above the early returns below.
  const { refreshProps } = usePullToRefresh({
    queryKeys: [["destination", id]],
  });

  if (isPending) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <LoadingSkeleton />
      </View>
    );
  }
  if (isError) {
    return (
      <ScrollView
        {...refreshProps}
        style={{ backgroundColor: theme.background }}
        contentContainerStyle={styles.scrollContent}
      >
        <ErrorMessage
          title="Unexpected Detour!"
          message="This wasn't on the itinerary. Let's get back on track!"
          onRetry={() => refetch()}
        />
      </ScrollView>
    );
  }
  if (!destination) {
    return (
      <ScrollView
        {...refreshProps}
        style={{ backgroundColor: theme.background }}
        contentContainerStyle={styles.scrollContent}
      >
        <EmptyState
          title="Destination Not Found"
          message="Looks like this destination isn't on our map yet!"
          buttonText="Go Back"
          onButtonPress={() => router.back()}
        />
      </ScrollView>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background, paddingTop: insets.top },
      ]}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={26} color={theme.mainText} />
        </Pressable>
      </View>
      <DestinationDetails destination={destination} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  backButton: {
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
  },
});
