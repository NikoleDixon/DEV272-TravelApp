import TripDetailsPage from "@/app/trip/[id]";
import { useAuth } from "@/context/AuthContext";
import { ColorModeProvider } from "@/context/ColorMode";
import { useDeleteTrip } from "@/hooks/useDeleteTrip";
import { useDestinations } from "@/hooks/useDestinations";
import { useTrip } from "@/hooks/useTrip";
import { useTripDestinations } from "@/hooks/useTripDestinations";
import type { Destination } from "@/types/destination";
import type { Trip } from "@/types/trip";
import type { TripDestination } from "@/types/trip-destination";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react-native";

jest.mock("@/context/AuthContext", () => ({
  useAuth: jest.fn(),
}));

jest.mock("@/hooks/useDeleteTrip", () => ({
  useDeleteTrip: jest.fn(),
}));

jest.mock("@/hooks/useDestinations", () => ({
  useDestinations: jest.fn(),
}));

jest.mock("@/hooks/useTrip", () => ({
  useTrip: jest.fn(),
}));

jest.mock("@/hooks/useTripDestinations", () => ({
  useTripDestinations: jest.fn(),
}));

jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: {
    back: jest.fn(),
    push: jest.fn(),
    dismissTo: jest.fn(),
  },
  useLocalSearchParams: () => ({ id: "trip-1" }),
}));

jest.mock("react-native-safe-area-context", () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const mockTrip: Trip = {
  id: "trip-1",
  user_id: "user-1",
  title: "Mexico Vacation",
  start_date: "2026-06-01",
  end_date: "2026-06-05",
  notes: "Visit the beaches and explore the city.",
  created_at: null,
};

const mockTripDestination: TripDestination = {
  id: "trip-destination-1",
  trip_id: "trip-1",
  destination_id: "destination-1",
  sort_order: 0,
};

const mockDestination: Destination = {
  id: "destination-1",
  name: "Cancun",
  country: "Mexico",
  region: "North America",
  category: "Beach",
  description: "A beautiful beach destination.",
  image_url: "https://example.com/cancun.jpg",
  best_season: "December to April",
  cost_level: "Medium",
  created_at: null,
};

beforeEach(() => {
  jest.clearAllMocks();

  (useAuth as jest.Mock).mockReturnValue({
    user: { id: "user-1" },
  });

  (useDeleteTrip as jest.Mock).mockReturnValue({
    mutateAsync: jest.fn(),
    isPending: false,
  });

  (useTrip as jest.Mock).mockReturnValue({
    data: mockTrip,
    isLoading: false,
    isError: false,
  });

  (useTripDestinations as jest.Mock).mockReturnValue({
    data: [mockTripDestination],
    isLoading: false,
    isError: false,
  });

  (useDestinations as jest.Mock).mockReturnValue({
    data: [mockDestination],
    isLoading: false,
    isError: false,
  });
});

test("shows the trip details when the trip loads", async () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: Infinity,
      },
    },
  });

  const { findByText, unmount } = await render(
    <QueryClientProvider client={queryClient}>
      <ColorModeProvider>
        <TripDetailsPage />
      </ColorModeProvider>
    </QueryClientProvider>,
  );

  try {
    expect(await findByText("Mexico Vacation")).toBeOnTheScreen();
    expect(await findByText("2026-06-01 – 2026-06-05")).toBeOnTheScreen();
    expect(await findByText("5 days")).toBeOnTheScreen();
    expect(await findByText("Destinations (1)")).toBeOnTheScreen();
    expect(await findByText("Cancun")).toBeOnTheScreen();
    expect(
      await findByText("Visit the beaches and explore the city."),
    ).toBeOnTheScreen();
    expect(await findByText("Edit Trip")).toBeOnTheScreen();
    expect(await findByText("Delete Trip")).toBeOnTheScreen();
  } finally {
    unmount();
    queryClient.clear();
  }
});
