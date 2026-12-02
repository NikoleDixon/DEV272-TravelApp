import ProfileScreen from "@/app/(tabs)/profile";
import { useAuth } from "@/context/AuthContext";
import { ColorModeProvider } from "@/context/ColorMode";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render } from "@testing-library/react-native";

jest.mock("@/context/AuthContext", () => ({
  useAuth: jest.fn(),
}));

jest.mock("expo-router", () => ({
  router: {
    push: jest.fn(),
  },
}));

jest.mock("expo-image", () => ({
  Image: () => null,
}));

const mockRetrySession = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();

  (useAuth as jest.Mock).mockReturnValue({
    user: null,
    isSignedIn: false,
    loading: false,
    authError: "Network error",
    retrySession: mockRetrySession,
    signOut: jest.fn(),
  });
});

test("retries loading the profile when Try Again is pressed", async () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  const { getByText } = await render(
    <QueryClientProvider client={queryClient}>
      <ColorModeProvider>
        <ProfileScreen />
      </ColorModeProvider>
    </QueryClientProvider>,
  );

  expect(getByText("Unable to load your profile")).toBeOnTheScreen();

  await fireEvent.press(getByText("Try Again"));

  expect(mockRetrySession).toHaveBeenCalledTimes(1);
});
