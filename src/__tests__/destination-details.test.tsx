import DestinationPage from "@/app/destination/[id]";
import { ColorModeProvider } from "@/context/ColorMode";
import { useDestination } from "@/hooks/useDestination";
import type { Destination } from "@/types/destination";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react-native";

jest.mock("@/hooks/useDestination", () => ({
  useDestination: jest.fn(),
}));

jest.mock("@/hooks/useBucketList", () => ({
  useBucketList: () => ({
    savedIds: [],
    toggleSave: jest.fn(),
  }),
}));

jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: { back: jest.fn(), push: jest.fn() },
  useLocalSearchParams: () => ({ id: "destination-1" }),
  useRouter: () => ({ back: jest.fn(), push: jest.fn() }),
}));

jest.mock("react-native-safe-area-context", () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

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

test("shows the destination details when the destination loads", async () => {
  (useDestination as jest.Mock).mockReturnValue({
    data: mockDestination,
    isPending: false,
    isError: false,
    refetch: jest.fn(),
  });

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
        <DestinationPage />
      </ColorModeProvider>
    </QueryClientProvider>,
  );

  try {
    expect(await findByText("Cancun")).toBeOnTheScreen();
    expect(await findByText("Mexico")).toBeOnTheScreen();
    expect(
      await findByText("A beautiful beach destination."),
    ).toBeOnTheScreen();
    expect(await findByText("Region: North America")).toBeOnTheScreen();
    expect(
      await findByText("Best Season: December to April"),
    ).toBeOnTheScreen();
    expect(await findByText("Cost Level: Medium")).toBeOnTheScreen();
    expect(await findByText("Save to Bucket List")).toBeOnTheScreen();
    expect(await findByText("Plan a Trip to Cancun")).toBeOnTheScreen();
  } finally {
    unmount();
    queryClient.clear();
  }
});
