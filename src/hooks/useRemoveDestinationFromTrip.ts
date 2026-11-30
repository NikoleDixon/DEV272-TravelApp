//Removes a destination from an existing trip.
import { removeTripDestination } from "@/api/trip-destinations";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useRemoveDestinationFromTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      tripId,
    }: {
      id: string;
      tripId: string;
    }) => removeTripDestination(id),

    onSuccess: (_, { tripId }) => {
      return queryClient.invalidateQueries({
        queryKey: ["trip-destinations", tripId],
      });
    },
  });
}