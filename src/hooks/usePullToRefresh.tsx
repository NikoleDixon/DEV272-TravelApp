// Shared pull-to-refresh for every screen.

import { useColorMode } from "@/context/ColorMode";
import { colors } from "@/design/themes";
import { useQueryClient, type QueryKey } from "@tanstack/react-query";
import { useState } from "react";
import { Alert, RefreshControl } from "react-native";

type Options = {
  queryKeys?: QueryKey[];
  onRefresh?: () => Promise<unknown>;
};

export function usePullToRefresh({ queryKeys = [], onRefresh }: Options = {}) {
  const queryClient = useQueryClient();
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (refreshing) return; // ignore a second pull while one is running
    setRefreshing(true);
    try {
      await Promise.all([
        // refetchQueries skips disabled queries (e.g. bucket items while signed out)
        ...queryKeys.map((queryKey) =>
          queryClient.refetchQueries({ queryKey }),
        ),
        onRefresh?.(),
      ]);
    } catch {
      Alert.alert("Could not refresh", "Please try again.");
    } finally {
      setRefreshing(false);
    }
  };

  const refreshControl = (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={handleRefresh}
      tintColor={theme.btnBackground} // iOS spinner
      colors={[theme.btnBackground]} // Android spinner
      progressBackgroundColor={theme.elementBackground} // Android circle
    />
  );

  return {
    refreshing,
    // Spread onto a ScrollView or FlatList.
    // alwaysBounceVertical lets iOS bounce even when the content is short.
    refreshProps: { refreshControl, alwaysBounceVertical: true },
  };
}
