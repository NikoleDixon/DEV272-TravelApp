import BackBar from "@/components/BackBar";
import DestinationDetails from "@/components/DestinationDetails";
import EmptyState from "@/components/EmptyState";
import ErrorMessage from "@/components/ErrorMessage";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { useColorMode } from "@/context/ColorMode";
import { colors, spacing } from "@/design/themes";
import { useDestination } from "@/hooks/useDestination";
import { usePullToRefresh } from "@/hooks/usePullToRefresh";
import { router, useLocalSearchParams } from "expo-router";
import type { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Same background, safe-area padding and back bar for every state of this
// screen (loading, error, not found, loaded). The native Stack header is
// hidden once in src/app/_layout.tsx, so it can never flash a raw route name.
function Shell({ title, children }: { title?: string; children: ReactNode }) {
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
      <BackBar title={title} />
      {children}
    </View>
  );
}

// Expo Router renders this when the screen throws while rendering.
export function ErrorBoundary({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <Shell title="Destination">
      <ErrorMessage
        title="Unexpected Detour!"
        message={error.message || "Something went wrong. Please try again."}
        onRetry={retry}
      />
    </Shell>
  );
}

export default function DestinationPage() {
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
      <Shell title="Loading...">
        <View style={styles.loadingWrap}>
          <LoadingSkeleton />
        </View>
      </Shell>
    );
  }

  if (isError) {
    return (
      <Shell title="Destination">
        <ScrollView
          {...refreshProps}
          contentContainerStyle={styles.scrollContent}
        >
          <ErrorMessage
            title="Unexpected Detour!"
            message="This wasn't on the itinerary. Let's get back on track!"
            onRetry={() => refetch()}
          />
        </ScrollView>
      </Shell>
    );
  }

  if (!destination) {
    return (
      <Shell title="Destination">
        <ScrollView
          {...refreshProps}
          contentContainerStyle={styles.scrollContent}
        >
          <EmptyState
            title="Destination Not Found"
            message="Looks like this destination isn't on our map yet!"
            buttonText="Go Back"
            onButtonPress={() => router.back()}
          />
        </ScrollView>
      </Shell>
    );
  }

  return (
    // No title here: DestinationDetails already shows the destination name.
    <Shell>
      <DestinationDetails destination={destination} />
    </Shell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  loadingWrap: {
    padding: spacing.lg,
  },
});
