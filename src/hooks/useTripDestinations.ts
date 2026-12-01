//This shows the destinations of an specific trip, that was already created.
import { fetchTripDestinations } from "@/api/trip-destinations";
import { useQuery } from "@tanstack/react-query";

export function useTripDestinations(tripId: string) {
  return useQuery({
    queryKey: ["trip-destinations", tripId],
    queryFn: () => fetchTripDestinations(tripId),
    enabled: !!tripId,
  });
}
