import { fireEvent, render } from "@testing-library/react-native";

import PlanScreen from "@/app/(tabs)/plan";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";

// ---- Mocks ----

const mockUseAuth = jest.fn();
jest.mock("@/context/AuthContext", () => ({
  useAuth: () => mockUseAuth(),
}));

jest.mock("@/context/ColorMode", () => ({
  useColorMode: () => ({ colorMode: "lightMode", setColorMode: jest.fn() }),
}));

const mockUseTrips = jest.fn();
jest.mock("@/hooks/useTrips", () => ({
  useTrips: (userId: unknown) => mockUseTrips(userId),
}));

const mockUseTripDestinations = jest.fn();
jest.mock("@/hooks/useTripDestinations", () => ({
  useTripDestinations: (tripId: string) => mockUseTripDestinations(tripId),
}));

const mockUseDestinations = jest.fn();
jest.mock("@/hooks/useDestinations", () => ({
  useDestinations: () => mockUseDestinations(),
}));

const mockPush = jest.fn();
const mockNavigate = jest.fn();
jest.mock("expo-router", () => ({
  router: {
    push: (...args: unknown[]) => mockPush(...args),
    navigate: (...args: unknown[]) => mockNavigate(...args),
  },
}));

// ---- Test data ----

const destinations = [
  { id: "d1", name: "Cancun", country: "Mexico" },
  { id: "d2", name: "Banff", country: "Canada" },
];

// Listed out of order on purpose: the screen should sort by start date.
const trips = [
  {
    id: "t2",
    user_id: "u1",
    title: "Summer Trip",
    start_date: "2027-07-01",
    end_date: "2027-07-10",
    notes: null,
    created_at: null,
  },
  {
    id: "t1",
    user_id: "u1",
    title: "Winter Trip",
    start_date: "2027-01-05",
    end_date: "2027-01-09",
    notes: null,
    created_at: null,
  },
];

const tripDestinationsByTrip: Record<string, unknown[]> = {
  t1: [{ id: "td1", trip_id: "t1", destination_id: "d1", sort_order: 0 }],
  t2: [
    { id: "td2", trip_id: "t2", destination_id: "d2", sort_order: 0 },
    { id: "td3", trip_id: "t2", destination_id: "d1", sort_order: 1 },
  ],
};

function setTrips(data: unknown[]) {
  mockUseTrips.mockReturnValue({
    data,
    isLoading: false,
    isError: false,
    isRefetching: false,
    refetch: jest.fn(),
  });
}

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });

function renderWithClient(ui: ReactNode) {
  const testQueryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={testQueryClient}>{ui}</QueryClientProvider>,
  );
}

beforeEach(() => {
  jest.clearAllMocks();

  mockUseAuth.mockReturnValue({
    user: { id: "u1" },
    isSignedIn: true,
    loading: false,
  });
  setTrips([]);
  mockUseDestinations.mockReturnValue({
    data: destinations,
    isLoading: false,
    isError: false,
  });
  mockUseTripDestinations.mockImplementation((tripId: string) => ({
    data: tripDestinationsByTrip[tripId] ?? [],
    isLoading: false,
    isError: false,
  }));
});

describe("Plan screen", () => {
  test("a guest sees the sign-in prompt and is sent to the Profile tab", async () => {
    mockUseAuth.mockReturnValue({
      user: null,
      isSignedIn: false,
      loading: false,
    });

    const { getByText, getByLabelText, queryByText } = await renderWithClient(
      <PlanScreen />,
    );

    expect(getByText("You are browsing as a guest")).toBeOnTheScreen();
    expect(getByText("Sign in to plan trips")).toBeOnTheScreen();
    expect(queryByText("No trips yet")).not.toBeOnTheScreen();

    await fireEvent.press(getByLabelText("Go to Sign in"));
    expect(mockPush).toHaveBeenCalledWith("/(tabs)/profile");

    await fireEvent.press(getByLabelText("Keep exploring"));
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  test("a signed in user sees trips sorted by start date with their destinations, and can open one", async () => {
    setTrips(trips);

    const { getByText, getAllByLabelText, getByLabelText } =
      await renderWithClient(<PlanScreen />);

    // Winter (January) comes before Summer (July), even though the data was reversed.
    const cardLabels = getAllByLabelText(/^View details for/).map(
      (card) => card.props.accessibilityLabel,
    );
    expect(cardLabels).toEqual([
      "View details for Winter Trip",
      "View details for Summer Trip",
    ]);

    // Destination names come from matching trip destinations to the destinations list.
    expect(getByText(/1 destination\s+Cancun/)).toBeOnTheScreen();
    expect(getByText(/2 destinations\s+Banff, Cancun/)).toBeOnTheScreen();

    await fireEvent.press(getByLabelText("View details for Summer Trip"));

    expect(mockPush).toHaveBeenCalledWith({
      pathname: "/trip/[id]",
      params: { id: "t2" },
    });
  });

  test("a signed in user with no trips sees the empty state and can start creating one", async () => {
    setTrips([]);

    const { getByText, getByLabelText } = await renderWithClient(
      <PlanScreen />,
    );

    expect(getByText("No trips yet")).toBeOnTheScreen();

    await fireEvent.press(getByLabelText("+ Create trip"));

    expect(mockPush).toHaveBeenCalledWith("/trip/new");
  });
});
