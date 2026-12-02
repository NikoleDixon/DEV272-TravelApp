import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type SignUpResult = {
  error: string | null;
  // true when Supabase needs the user to confirm their email before signing in
  needsEmailConfirmation: boolean;
};

type AuthContextType = {
  user: User | null;
  isSignedIn: boolean;
  loading: boolean;
  authError: string | null;
  retrySession: () => Promise<void>;
  // Returns an error message, or null if it worked.
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string) => Promise<SignUpResult>;
  // Signs the user out. Returns an error message, or null if it worked.
  // The listener below updates `user` by itself afterwards.
  signOut: () => Promise<string | null>;
  // Re-checks the session with Supabase. The listener below updates `user`.
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const loadSession = useCallback(async () => {
    try {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        throw error;
      }

      setUser(session?.user ?? null);
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : "Unable to load your session. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const retrySession = async () => {
    setLoading(true);
    setAuthError(null);
    await loadSession();
  };

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAuthError(null);
      setLoading(false);
    });

    void Promise.resolve().then(() => loadSession());

    return () => {
      subscription.unsubscribe();
    };
  }, [loadSession]);

  const signIn = async (
    email: string,
    password: string,
  ): Promise<string | null> => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return error ? error.message : null;
  };

  const signUp = async (
    email: string,
    password: string,
  ): Promise<SignUpResult> => {
    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      return { error: error.message, needsEmailConfirmation: false };
    }

    // No session means email confirmation is on: they must click the link first.
    return { error: null, needsEmailConfirmation: !data.session };
  };

  const signOut = async (): Promise<string | null> => {
    const { error } = await supabase.auth.signOut();
    return error ? error.message : null;
  };

  const refreshUser = async (): Promise<void> => {
    const { error } = await supabase.auth.refreshSession();
    if (error) console.log("Refresh session error:", error.message);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isSignedIn: user !== null,
        loading,
        authError,
        retrySession,
        signIn,
        signUp,
        signOut,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
