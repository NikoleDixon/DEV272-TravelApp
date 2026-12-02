import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react-native";
import type { ReactNode } from "react";

import { useBucketList } from "@/hooks/useBucketList";

const mockUseAuth = jest.fn();
jest.mock("@/context/AuthContext", () => ({
  useAuth: () => mockUseAuth(),
}));

const mockUseBucketItems = jest.fn();
jest.mock("@/hooks/useBucketItems", () => ({
  useBucketItems: (userId: unknown) => mockUseBucketItems(userId),
}));

const mockUseDestinations = jest.fn();
jest.mock("@/hooks/useDestinations", () => ({
  useDestinations: () => mockUseDestinations(),
}));

const mockAddMutateAsync = jest.fn();
jest.mock("@/hooks/useAddBucketItem", () => ({
  useAddBucketItem: () => ({ mutateAsync: mockAddMutateAsync }),
}));

const mockRemoveMutateAsync = jest.fn();
jest.mock("@/hooks/useRemoveBucketItem", () => ({
  useRemoveBucketItem: () => ({ mutateAsync: mockRemoveMutateAsync }),
}));

const mockUseFocusEffect = jest.fn();
jest.mock("expo-router", () => ({
  useFocusEffect: (callback: () => void) => mockUseFocusEffect(callback),
}));

const mockRefetch = jest.fn();

const destinations = [
  { id: "d1", name: "Cancun" },
  { id: "d2", name: "Banff" },
  { id: "d3", name: "Paris" },
];

const savedRow = { id: "row-1", user_id: "u1", destination_id: "d1" };

let queryClient: QueryClient;

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

function setUser(user: { id: string } | null, loading = false) {
  mockUseAuth.mockReturnValue({ user, loading });
}

function setItems(items: unknown[], overrides: Record<string, unknown> = {}) {
  mockUseBucketItems.mockReturnValue({
    data: items,
    isLoading: false,
    isError: false,
    isRefetching: false,
    refetch: mockRefetch,
    ...overrides,
  });
}

function setDestinations(overrides: Record<string, unknown> = {}) {
  mockUseDestinations.mockReturnValue({
    data: destinations,
    isLoading: false,
    isError: false,
    ...overrides,
  });
}

beforeEach(() => {
  jest.resetAllMocks();
  queryClient = new QueryClient();

  setUser({ id: "u1" });
  setItems([]);
  setDestinations();

  mockRefetch.mockResolvedValue(undefined);
  mockAddMutateAsync.mockResolvedValue({});
  mockRemoveMutateAsync.mockResolvedValue(undefined);
});

const renderBucketList = () => renderHook(() => useBucketList(), { wrapper });

describe("useBucketList toggleSave", () => {
  test("returns 'signed-out' and saves nothing when nobody is signed in", async () => {
    setUser(null);
    const { result } = await renderBucketList();

    let outcome: string | undefined;
    await act(async () => {
      outcome = await result.current.toggleSave("d1");
    });

    expect(outcome).toBe("signed-out");
    expect(mockAddMutateAsync).not.toHaveBeenCalled();
    expect(mockRemoveMutateAsync).not.toHaveBeenCalled();
  });

  test("adds the destination when it is not saved yet", async () => {
    const { result } = await renderBucketList();

    let outcome: string | undefined;
    await act(async () => {
      outcome = await result.current.toggleSave("d2");
    });

    expect(outcome).toBe("ok");
    expect(mockAddMutateAsync).toHaveBeenCalledWith({
      userId: "u1",
      destinationId: "d2",
    });
    expect(mockRemoveMutateAsync).not.toHaveBeenCalled();
  });

  test("removes the destination when it is already saved", async () => {
    setItems([savedRow]);
    const { result } = await renderBucketList();

    let outcome: string | undefined;
    await act(async () => {
      outcome = await result.current.toggleSave("d1");
    });

    expect(outcome).toBe("ok");
    expect(mockRemoveMutateAsync).toHaveBeenCalledWith({
      id: "row-1",
      userId: "u1",
    });
    expect(mockAddMutateAsync).not.toHaveBeenCalled();
  });

  test("returns 'error' when adding fails", async () => {
    const consoleLog = jest.spyOn(console, "log").mockImplementation();
    mockAddMutateAsync.mockRejectedValue(new Error("boom"));
    const { result } = await renderBucketList();

    let outcome: string | undefined;
    await act(async () => {
      outcome = await result.current.toggleSave("d2");
    });

    expect(outcome).toBe("error");
    consoleLog.mockRestore();
  });

  test("ignores a second tap on the same destination while the first is saving", async () => {
    let finishAdd: (value: unknown) => void = () => {};
    mockAddMutateAsync.mockReturnValue(
      new Promise((resolve) => {
        finishAdd = resolve;
      }),
    );
    const { result } = await renderBucketList();

    let firstTap: Promise<string> | undefined;
    let secondOutcome: string | undefined;

    await act(async () => {
      firstTap = result.current.toggleSave("d2");
      secondOutcome = await result.current.toggleSave("d2");
      finishAdd({});
      await firstTap;
    });

    expect(secondOutcome).toBe("ok");
    expect(mockAddMutateAsync).toHaveBeenCalledTimes(1);
  });
});
