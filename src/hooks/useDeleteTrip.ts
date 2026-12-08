// This hook deletes a trip and updates the trips list.
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTrip } from "@/api/trips";
import { tripsKey } from "./useTrips";

export function useDeleteTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string; userId: string }) => deleteTrip(id),

    onSuccess: (_data, variables) => {
      return queryClient.invalidateQueries({
        queryKey: tripsKey(variables.userId),
      });
    },
  });
}
