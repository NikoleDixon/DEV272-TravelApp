import ErrorMessage from "@/components/ErrorMessage";
import OfflineBanner from "@/components/OfflineBanner";
import { AuthProvider } from "@/context/AuthContext";
import { ColorModeProvider, useColorMode } from "@/context/ColorMode";
import { colors, fontFamily } from "@/design/themes";
import {
  CormorantGaramond_300Light,
  CormorantGaramond_400Regular,
  CormorantGaramond_500Medium,
  CormorantGaramond_600SemiBold,
  CormorantGaramond_700Bold,
} from "@expo-google-fonts/cormorant-garamond";
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from "@expo-google-fonts/manrope";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { onlineManager, QueryClient } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { BucketListProvider } from "../context/SavedBucketList";

const ONE_DAY = 1000 * 60 * 60 * 24;

// Tell React Query when the device goes on/offline. Offline, queries pause
// and keep showing cached data; when the connection returns they resume.
onlineManager.setEventListener((setOnline) => {
  return NetInfo.addEventListener((state) => {
    setOnline(state.isConnected !== false);
  });
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Must be at least as long as the persister's maxAge below,
      // otherwise cached data is thrown away before it can be saved.
      gcTime: ONE_DAY,
    },
  },
});

// Saves the query cache to AsyncStorage so data survives a cold start
// in airplane mode.
const persister = createAsyncStoragePersister({ storage: AsyncStorage });

// Themed content for the root ErrorBoundary below.
function ErrorScreen({ error, retry }: { error: Error; retry: () => void }) {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  return (
    <View
      style={[styles.errorContainer, { backgroundColor: theme.background }]}
    >
      <StatusBar style={colorMode === "darkMode" ? "light" : "dark"} />
      <ErrorMessage
        title="Something went wrong"
        message={
          error.message || "An unexpected error occurred. Please try again."
        }
        onRetry={retry}
      />
    </View>
  );
}

// Expo Router renders this INSTEAD of RootLayout when the layout crashes, so
// the providers below are not mounted. It wraps itself in its own
// ColorModeProvider (which reads the saved light/dark choice from
// AsyncStorage) so the error screen still matches the user's theme.
export function ErrorBoundary({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <ColorModeProvider>
      <ErrorScreen error={error} retry={retry} />
    </ColorModeProvider>
  );
}

// Lives inside ColorModeProvider so it can read the theme.
// (RootLayout itself sits outside the provider, so it can't.)
function RootStack() {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      {/* Light icons on the dark theme, dark icons on the light theme */}
      <StatusBar style={colorMode === "darkMode" ? "light" : "dark"} />
      {/* Only renders while the device is offline */}
      <OfflineBanner />
      <Stack
        screenOptions={{
          // Every screen draws its own BackBar, so native headers stay hidden.
          headerShown: false,
          // Stops a white flash behind screens while they transition.
          contentStyle: { backgroundColor: theme.background },
          // Only used if a native header is ever turned on for a screen
          // (or by Expo Router's built-in not-found screen).
          headerStyle: { backgroundColor: theme.elementBackground },
          headerTintColor: theme.mainText,
          headerTitleStyle: {
            color: theme.mainText,
            fontFamily: fontFamily.roovia,
          },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="sign-in" options={{ title: "Sign in" }} />
        <Stack.Screen name="sign-up" options={{ title: "Sign up" }} />
        <Stack.Screen
          name="destination/[id]"
          options={{ title: "Destination" }}
        />
        <Stack.Screen name="trip/new" options={{ title: "Create Trip" }} />
        <Stack.Screen name="trip/edit" options={{ title: "Edit Trip" }} />
        <Stack.Screen name="trip/[id]" options={{ title: "Trip" }} />
      </Stack>
    </View>
  );
}

export function ErrorBoundary({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <View style={styles.errorContainer}>
      <Text style={styles.errorTitle}>Something went wrong</Text>
      <Text style={styles.errorMessage}>
        {error.message || "An unexpected error occurred. Please try again."}
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={retry}
        style={styles.retryButton}
      >
        <Text style={styles.retryButtonText}>Try Again</Text>
      </Pressable>
    </View>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Manrope: Manrope_400Regular,
    ManropeMedium: Manrope_500Medium,
    ManropeSemiBold: Manrope_600SemiBold,
    ManropeBold: Manrope_700Bold,
    CormorantLight: CormorantGaramond_300Light,
    CormorantRegular: CormorantGaramond_400Regular,
    CormorantMedium: CormorantGaramond_500Medium,
    CormorantSemiBold: CormorantGaramond_600SemiBold,
    CormorantBold: CormorantGaramond_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister, maxAge: ONE_DAY }}
    >
      <AuthProvider>
        <ColorModeProvider>
          <BucketListProvider>
            <RootStack />
          </BucketListProvider>
        </ColorModeProvider>
      </AuthProvider>
    </PersistQueryClientProvider>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
