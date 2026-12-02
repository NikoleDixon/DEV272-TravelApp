import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, renderHook, waitFor } from "@testing-library/react-native";
import type { ReactNode } from "react";

import { ColorModeProvider, useColorMode } from "@/context/ColorMode";

jest.mock("@react-native-async-storage/async-storage", () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(),
    setItem: jest.fn(),
  },
}));

// A tiny in-memory "phone storage" that the mock functions read and write.
const mockStore = new Map<string, string>();

const wrapper = ({ children }: { children: ReactNode }) => (
  <ColorModeProvider>{children}</ColorModeProvider>
);

beforeEach(() => {
  jest.clearAllMocks();
  mockStore.clear();

  // Set the behavior here so it survives any automatic mock reset.
  (AsyncStorage.getItem as jest.Mock).mockImplementation(
    async (key: string) => mockStore.get(key) ?? null,
  );
  (AsyncStorage.setItem as jest.Mock).mockImplementation(
    async (key: string, value: string) => {
      mockStore.set(key, value);
    },
  );
});

describe("ColorModeProvider", () => {
  test("defaults to light mode when nothing is saved", async () => {
    const { result } = await renderHook(() => useColorMode(), { wrapper });

    await waitFor(() =>
      expect(AsyncStorage.getItem).toHaveBeenCalledWith("colorMode"),
    );

    expect(result.current.colorMode).toBe("lightMode");
  });

  test("restores dark mode from storage", async () => {
    await AsyncStorage.setItem("colorMode", "darkMode");

    const { result } = await renderHook(() => useColorMode(), { wrapper });

    await waitFor(() => expect(result.current.colorMode).toBe("darkMode"));
  });

  test("ignores an invalid saved value", async () => {
    await AsyncStorage.setItem("colorMode", "purple");

    const { result } = await renderHook(() => useColorMode(), { wrapper });

    await waitFor(() =>
      expect(AsyncStorage.getItem).toHaveBeenCalledWith("colorMode"),
    );

    expect(result.current.colorMode).toBe("lightMode");
  });

  test("saves the new mode when it changes", async () => {
    const { result } = await renderHook(() => useColorMode(), { wrapper });

    await act(async () => {
      result.current.setColorMode("darkMode");
    });

    expect(result.current.colorMode).toBe("darkMode");
    await waitFor(async () =>
      expect(await AsyncStorage.getItem("colorMode")).toBe("darkMode"),
    );
  });

  test("does not overwrite the saved mode with the default before loading it", async () => {
    await AsyncStorage.setItem("colorMode", "darkMode");
    (AsyncStorage.setItem as jest.Mock).mockClear();

    const { result } = await renderHook(() => useColorMode(), { wrapper });

    await waitFor(() => expect(result.current.colorMode).toBe("darkMode"));

    expect(AsyncStorage.setItem).not.toHaveBeenCalledWith(
      "colorMode",
      "lightMode",
    );
  });
});

describe("useColorMode", () => {
  test("throws when used outside ColorModeProvider", async () => {
    const consoleError = jest.spyOn(console, "error").mockImplementation();

    await expect(async () => {
      await renderHook(() => useColorMode());
    }).rejects.toThrow("useColorMode must be used inside ColorModeProvider");

    consoleError.mockRestore();
  });
});
