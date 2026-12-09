// Shared bucket list for the Explore and Bucket List tabs.
//
// No Provider needed: React Query keeps one cache for the whole app, so every
// screen that calls useBucketList() sees the same saved items.
//
// Reading: useBucketItems (React Query).
// Writing: useAddBucketItem and useRemoveBucketItem.
// Both hooks handle optimistic updates, rollback, and query invalidation.
// Screens only call useBucketList() and never call Supabase.
// Refreshing is done by usePullToRefresh on each screen.

import { useAuth } from "@/context/AuthContext";
import { useAddBucketItem } from "@/hooks/useAddBucketItem";
import { useBucketItems } from "@/hooks/useBucketItems";
import { useDestinations } from "@/hooks/useDestinations";
import { useRemoveBucketItem } from "@/hooks/useRemoveBucketItem";
import { useQueryClient } from "@tanstack/react-query";
import { useRef } from "react";

// "ok" = it worked
// "signed-out" = nobody is signed in, so the screen should open Sign in
// "error" = something went wrong
export type ToggleResult = "ok" | "signed-out" | "error";

export function useBucketList() {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id ?? null;
  const queryClient = useQueryClient();

  // Read: the saved rows for this user (an empty list while signed out)
  const {
    data: savedData,
    isLoading,
    isError,
    isPending,
    fetchStatus,
    refetch: refetchSavedItems,
  } = useBucketItems(userId);
  const items = savedData ?? [];

  // Offline with nothing cached: the query is paused, not failed, so isError
  // stays false and isLoading is false. Screens use this to show an offline
  // message instead of an empty list. (A query that is switched off while
  // signed out has fetchStatus "idle", so it is not caught here.)
  const savedOfflineNoData = isPending && fetchStatus === "paused";

  // All destinations (the same cached data Explore uses, so no extra fetch).
  // We match these against the saved ids instead of relying on the joined
  // `destinations` column on each saved row.
  const {
    data: destinationsData,
    isLoading: destinationsLoading,
    isError: destinationsError,
  } = useDestinations();
  const allDestinations = destinationsData ?? [];

  // Remembers which destinations are saving right now,
  // so a double tap does not run twice.
  const busyIds = useRef<Set<string>>(new Set());

  // Write: add or remove one row using mutation hooks.
  const addMutation = useAddBucketItem();
  const removeMutation = useRemoveBucketItem();

  const toggleSave = async (destinationId: string): Promise<ToggleResult> => {
    if (!userId) return "signed-out";
    if (
      queryClient.isMutating({ mutationKey: ["bucket-items-mutation"] }) > 0
    ) {
      return "ok";
    }

    // Ignore a second tap while the first one is still saving
    if (busyIds.current.has(destinationId)) return "ok";
    busyIds.current.add(destinationId);

    try {
      const existing = items.find(
        (item) => item.destination_id === destinationId,
      );

      if (existing) {
        await removeMutation.mutateAsync({ id: existing.id, userId });
      } else {
        await addMutation.mutateAsync({ userId, destinationId });
      }

      return "ok";
    } catch {
      return "error";
    } finally {
      busyIds.current.delete(destinationId);
    }
  };

  const savedIds = items.map((item) => item.destination_id);

  return {
    items, // full saved rows
    savedIds, // for the hearts on Explore
    // The saved destinations themselves, for the Bucket List tab's cards
    savedDestinations: allDestinations.filter((destination) =>
      savedIds.includes(destination.id),
    ),
    isSignedIn: userId !== null,
    loading:
      authLoading || (userId !== null && (isLoading || destinationsLoading)),
    // A failed refresh should not count as an error while we still have
    // cached data to show.
    isError:
      (isError && !savedData) || (destinationsError && !destinationsData),
    savedOfflineNoData,
    refetch: refetchSavedItems,
    toggleSave,
  };
}
