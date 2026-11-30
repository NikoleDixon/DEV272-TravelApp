// Plan Tab: for planning a trip
import { View, Pressable, Text, FlatList } from "react-native";
import { useColorMode } from "@/context/ColorMode";
import { colors, spacing, fontFamily, fontSize } from "@/design/themes";
import ScreenHeader from "@/components/ScreenHeader";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import EmptyState from "@/components/EmptyState";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import type { Trip } from "@/types/trip";
import TripCard from "@/components/TripCard";
import { Button } from "@/components/Button";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ErrorMessage from "@/components/ErrorMessage";

export default function PlanScreen() {
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  const insets = useSafeAreaInsets();
  const { isSignedIn } = useAuth();
  // Temporary states for testing.
  const isLoading = false;
  const isError = false;
  //Temporary Sample data.
  const trips: Trip[] = [
    {
      id: "1",
      user_id: "test-user",
      title: "Winter beach getaway",
      start_date: "2026-12-12",
      end_date: "2026-12-14",
      notes: null,
      created_at: null,
    },
    {
      id: "2",
      user_id: "test-user",
      title: "Spring in Europe",
      start_date: "2027-04-10",
      end_date: "2027-04-20",
      notes: null,
      created_at: null,
    },
  ];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.background,
        paddingTop: insets.top,
        paddingHorizontal: spacing.lg,
      }}
    >
      <ScreenHeader
        title="Plan Trip"
        subtitle={
          isSignedIn
            ? "Turn your bucket list into trips"
            : "You are browsing as a guest"
        }
      />
      {!isSignedIn && (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <View>
            <EmptyState
              title="Sign in to plan trips"
              message="Create trips for the places you want to visit. You need an account to save them."
              buttonText="Go to Sign in"
              onButtonPress={() => router.push("/profile")}
              icon={
                <View
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    backgroundColor: theme.elementBackground,
                    borderWidth: 1,
                    borderColor: theme.inputBorder,
                    borderStyle: "dashed",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Ionicons
                    name="lock-closed-outline"
                    size={40}
                    color={theme.highlightColor}
                  />
                </View>
              }
            />
          </View>
          <Pressable
            onPress={() => router.navigate("/")}
            accessibilityRole="link"
            accessibilityLabel="Keep exploring"
            style={{
              alignItems: "center",
              minHeight: 48,
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                color: theme.highlightColor,
                fontSize: fontSize.body,
                fontFamily: fontFamily.roovia,
                textDecorationLine: "underline",
                fontWeight: "600",
              }}
            >
              Keep exploring
            </Text>
          </Pressable>
        </View>
      )}
      {isSignedIn && isLoading && (
        <View style={{ gap: spacing.md }}>
          <LoadingSkeleton />
          <LoadingSkeleton />
          <LoadingSkeleton />
        </View>
      )}
      {isSignedIn && !isLoading && isError && (
        <ErrorMessage
          title="Unable to load trips"
          message="Something went wrong. Please try again."
          onRetry={() => console.log("Retry loading trips")}
        />
      )}
      {isSignedIn && !isLoading && !isError && trips.length === 0 && (
        <EmptyState
          title="No trips yet"
          message="Create your first trip and add the places you want to visit."
          buttonText="+ Create trip"
          onButtonPress={() => router.push("/trip/new")}
          icon={
            <View
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                backgroundColor: theme.elementBackground,
                borderWidth: 1,
                borderColor: theme.inputBorder,
                borderStyle: "dashed",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons
                name="calendar-outline"
                size={40}
                color={theme.highlightColor}
              />
            </View>
          }
        />
      )}
      {isSignedIn && !isLoading && !isError && trips.length > 0 && (
        <View style={{ flex: 1 }}>
          <Button
            title="+ Create trip"
            onPress={() => router.push("/trip/new")}
          />

          <Text
            style={{
              color: theme.mainText,
              fontFamily: fontFamily.title,
              fontSize: fontSize.sectionTitle,
              marginVertical: spacing.lg,
            }}
          >
            Upcoming trips
          </Text>

          <FlatList
            data={trips}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TripCard
                title={item.title}
                startDate={item.start_date}
                endDate={item.end_date}
                destinationNames={
                  item.id === "1" ? ["Tulum"] : ["Lisbon", "Santorini"]
                }
                onPress={() =>
                  router.push({
                    pathname: "/trip/[id]",
                    params: { id: item.id },
                  })
                }
              />
            )}
            ItemSeparatorComponent={() => (
              <View style={{ height: spacing.md }} />
            )}
          />
        </View>
      )}
    </View>
  );
}
