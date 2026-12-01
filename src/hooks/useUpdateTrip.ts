//Update the information of the trip that was already created.
import { updateTrip } from "@/api/trips";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Trip } from "@/types/trip";

export function useUpdateTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      trip,
    }: {
      id: string;
      trip: Pick<Trip, "title" | "start_date" | "end_date" | "notes">;
    }) => updateTrip(id, trip),

    onSuccess: (trip) => {
      queryClient.invalidateQueries({
        queryKey: ["trips", trip.user_id],
      });

      queryClient.invalidateQueries({
        queryKey: ["trip", trip.id],
      });
    },
  });
}
