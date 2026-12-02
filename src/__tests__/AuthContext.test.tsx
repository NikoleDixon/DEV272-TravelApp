import { act, renderHook, waitFor } from "@testing-library/react-native";
import type { ReactNode } from "react";

import { AuthProvider, useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";

const mockUnsubscribe = jest.fn();

jest.mock("@/lib/supabase", () => ({
  supabase: {
    auth: {
      getSession: jest.fn(),
      onAuthStateChange: jest.fn(),
      signInWithPassword: jest.fn(),
      signUp: jest.fn(),
      signOut: jest.fn(),
    },
  },
}));

const auth = supabase.auth as unknown as Record<string, jest.Mock>;

// Saves the callback the provider gives to onAuthStateChange,
// so a test can pretend Supabase signed someone in or out.
let authListener: ((event: string, session: unknown) => void) | undefined;

const fakeUser = { id: "user-1", email: "sam@example.com" };

const wrapper = ({ children }: { children: ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
);

async function renderAuth() {
  const rendered = await renderHook(() => useAuth(), { wrapper });
  await waitFor(() => expect(rendered.result.current.loading).toBe(false));
  return rendered;
}

beforeEach(() => {
  jest.resetAllMocks();
  authListener = undefined;

  auth.getSession.mockResolvedValue({ data: { session: null } });
  auth.onAuthStateChange.mockImplementation((callback) => {
    authListener = callback;
    return { data: { subscription: { unsubscribe: mockUnsubscribe } } };
  });
});

describe("AuthProvider startup", () => {
  test("loads an existing session", async () => {
    auth.getSession.mockResolvedValue({
      data: { session: { user: fakeUser } },
    });

    const { result } = await renderAuth();

    expect(result.current.user).toEqual(fakeUser);
    expect(result.current.isSignedIn).toBe(true);
  });

  test("updates when Supabase reports a sign in and a sign out", async () => {
    const { result } = await renderAuth();

    await act(async () => {
      authListener?.("SIGNED_IN", { user: fakeUser });
    });
    expect(result.current.user).toEqual(fakeUser);
    expect(result.current.isSignedIn).toBe(true);

    await act(async () => {
      authListener?.("SIGNED_OUT", null);
    });
    expect(result.current.user).toBeNull();
    expect(result.current.isSignedIn).toBe(false);
  });

  test("unsubscribes from auth changes when it unmounts", async () => {
    const { unmount } = await renderAuth();

    await unmount();

    expect(mockUnsubscribe).toHaveBeenCalledTimes(1);
  });
});

describe("signIn", () => {
  test("returns the error message when sign in fails", async () => {
    auth.signInWithPassword.mockResolvedValue({
      error: { message: "Invalid login credentials" },
    });
    const { result } = await renderAuth();

    let outcome: string | null = null;
    await act(async () => {
      outcome = await result.current.signIn("sam@example.com", "wrong");
    });

    expect(outcome).toBe("Invalid login credentials");
  });
});

describe("signUp", () => {
  test("asks for email confirmation when Supabase returns no session", async () => {
    auth.signUp.mockResolvedValue({ data: { session: null }, error: null });
    const { result } = await renderAuth();

    let outcome: unknown;
    await act(async () => {
      outcome = await result.current.signUp("new@example.com", "secret1");
    });

    expect(outcome).toEqual({ error: null, needsEmailConfirmation: true });
    expect(auth.signUp).toHaveBeenCalledWith({
      email: "new@example.com",
      password: "secret1",
    });
  });
});
