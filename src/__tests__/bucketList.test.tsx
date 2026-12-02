import BucketList from "@/app/(tabs)/bucketList";
import { ColorModeProvider } from "@/context/ColorMode";
import { useBucketList } from "@/hooks/useBucketList";
import { useDestinations } from "@/hooks/useDestinations";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render } from "@testing-library/react-native";

jest.mock("@/hooks/useBucketList", () => ({
  useBucketList: jest.fn(),
}));

jest.mock("@/hooks/useDestinations", () => ({
  useDestinations: jest.fn(),
}));

jest.mock("expo-router", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

const destinations = [
  {
    id: "d1",
    name: "Cancun",
    country: "Mexico",
    category: "beach",
    image_url: "https://example.com/cancun.jpg",
  },
];

beforeEach(() => {
  jest.clearAllMocks();

  (useBucketList as jest.Mock).mockReturnValue({
    savedIds: ["d1"],
    isSignedIn: true,
    loading: false,
    isError: false,
    toggleSave: jest.fn(),
  });

  (useDestinations as jest.Mock).mockReturnValue({
    data: destinations,
    isLoading: false,
    isError: false,
  });
});

function renderBucketList() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <ColorModeProvider>
        <BucketList />
      </ColorModeProvider>
    </QueryClientProvider>,
  );
}

describe("Bucket List screen", () => {
  test("shows saved destinations", async () => {
    const { getByText } = await renderBucketList();

    expect(getByText("Cancun")).toBeOnTheScreen();
    expect(getByText("Mexico")).toBeOnTheScreen();
  });

  test("shows an empty message when there are no saved destinations", async () => {
    (useBucketList as jest.Mock).mockReturnValue({
      savedIds: [],
      isSignedIn: true,
      loading: false,
      isError: false,
      toggleSave: jest.fn(),
    });

    const { getByText } = await renderBucketList();

    expect(getByText("No destinations found")).toBeOnTheScreen();
  });
  test("retries loading when Try Again is pressed", async () => {
    const refetchDestinations = jest.fn();
    const refetchSavedItems = jest.fn();

    (useBucketList as jest.Mock).mockReturnValue({
      savedIds: [],
      isSignedIn: true,
      loading: false,
      isError: true,
      toggleSave: jest.fn(),
      refetch: refetchSavedItems,
    });

    (useDestinations as jest.Mock).mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
      refetch: refetchDestinations,
    });

    const { getByText } = await renderBucketList();

    await fireEvent.press(getByText("Try Again"));

    expect(refetchDestinations).toHaveBeenCalled();
    expect(refetchSavedItems).toHaveBeenCalled();
  });
});
