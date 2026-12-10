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
    refreshUser: jest.fn(),
  });
});

test("shows the signed-in user's profile", async () => {
  (useAuth as jest.Mock).mockReturnValue({
    user: { email: "student@example.com" },
    isSignedIn: true,
    loading: false,
    authError: null,
    retrySession: mockRetrySession,
    signOut: jest.fn(),
    refreshUser: jest.fn(),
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
        <ProfileScreen />
      </ColorModeProvider>
    </QueryClientProvider>,
  );

  try {
    expect(await findByText("Account")).toBeOnTheScreen();
    expect(await findByText("student@example.com")).toBeOnTheScreen();
    expect(await findByText("Sign out")).toBeOnTheScreen();
  } finally {
    unmount();
    queryClient.clear();
  }
});

test("retries loading the profile when Try Again is pressed", async () => {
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
        <ProfileScreen />
      </ColorModeProvider>
    </QueryClientProvider>,
  );

  try {
    expect(await findByText("Unable to load your profile")).toBeOnTheScreen();

    await fireEvent.press(await findByText("Try Again"));

    expect(mockRetrySession).toHaveBeenCalledTimes(1);
  } finally {
    unmount();
    queryClient.clear();
  }
});
