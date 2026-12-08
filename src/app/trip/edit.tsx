//Edit a trip that was already saved.
import { Button } from "@/components/Button";
import DatePicker from "@/components/DatePicker";
import ErrorMessage from "@/components/ErrorMessage";
import FormErrorSummary from "@/components/FormErrorSummary";
import FormField from "@/components/FormField";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ScreenHeader from "@/components/ScreenHeader";
import { useAuth } from "@/context/AuthContext";
import { useColorMode } from "@/context/ColorMode";
import { colors, fontFamily, fontSize, spacing } from "@/design/themes";
import { useAddDestinationToTrip } from "@/hooks/useAddDestinationToTrip";
import { useDestinations } from "@/hooks/useDestinations";
import { useRemoveDestinationFromTrip } from "@/hooks/useRemoveDestinationFromTrip";
import { useTrip } from "@/hooks/useTrip";
import { useTripDestinations } from "@/hooks/useTripDestinations";
import { useUpdateTrip } from "@/hooks/useUpdateTrip";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type FieldErrors = {
  title?: string;
  startDate?: string;
  endDate?: string;
  destinations?: string;
  notes?: string;
};

export function ErrorBoundary({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <View style={styles.container}>
      <ErrorMessage
        title="Unable to load trip"
        message={error.message || "Something went wrong. Please try again."}
        onRetry={retry}
      />
    </View>
  );
}

export default function EditTripPage() {
  const { id, message } = useLocalSearchParams<{
    id: string;
    message?: string;
  }>();
  const { user } = useAuth();
  const updateTrip = useUpdateTrip();
  const removeDestination = useRemoveDestinationFromTrip();
  const addDestination = useAddDestinationToTrip();
  const {
    data: trip,
    isLoading: isLoadingTrip,
    isError: isTripError,
    refetch: refetchTrip,
  } = useTrip(id);
  const {
    data: tripDestinations,
    isLoading: isLoadingTripDestinations,
    isError: isTripDestinationsError,
    refetch: refetchTripDestinations,
  } = useTripDestinations(id);
  const { colorMode } = useColorMode();
  const theme = colors[colorMode];
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>(
    [],
  );
  const [destinationsLoaded, setDestinationsLoaded] = useState(false);
  const [tripLoaded, setTripLoaded] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSaving, setIsSaving] = useState(false);
  const [serverError, setServerError] = useState("");
  const today = new Date().toLocaleDateString("en-CA");
  const {
    data: destinations = [],
    isLoading,
    isError,
    refetch,
  } = useDestinations();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText]);

  const clearSearch = () => {
    setSearchText("");
    setDebouncedSearch("");
  };

  const search = debouncedSearch.trim().toLowerCase();

  const availableDestinations = destinations.filter(
    (destination) =>
      !selectedDestinations.includes(destination.id) &&
      (destination.name.toLowerCase().includes(search) ||
        destination.country.toLowerCase().includes(search) ||
        destination.region.toLowerCase().includes(search)),
  );
  if (tripDestinations && !destinationsLoaded) {
    setSelectedDestinations(
      tripDestinations.map((destination) => destination.destination_id),
    );
    setDestinationsLoaded(true);
  }

  if (trip && !tripLoaded) {
    setTitle(trip.title);
    setStartDate(trip.start_date ?? "");
    setEndDate(trip.end_date ?? "");
    setNotes(trip.notes ?? "");
    setTripLoaded(true);
  }

  const handleAddDestination = (id: string) => {
    if (selectedDestinations.includes(id)) return;

    setSelectedDestinations([...selectedDestinations, id]);
    setIsDropdownOpen(false);
    clearSearch();
  };
  const handleRemoveDestination = (id: string) => {
    setSelectedDestinations(
      selectedDestinations.filter((destinationId) => destinationId !== id),
    );
  };
  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};

    if (title.trim() === "") {
      errors.title = "Enter a trip title.";
    }
    if (startDate === "") {
      errors.startDate = "Enter a start date.";
    } else if (startDate < today) {
      errors.startDate = "Start date cannot be in the past.";
    }
    if (endDate === "") {
      errors.endDate = "Enter a end date.";
    } else if (startDate !== "" && endDate <= startDate) {
      errors.endDate = "End date must be after the start date.";
    }
    if (selectedDestinations.length === 0) {
      errors.destinations = "Add at least one destination.";
    }
    if (notes.length > 500) {
      errors.notes = "You can't enter more than 500 characters. ";
    }
    return errors;
  };
  const handleEditTrip = async (confirmed = false) => {
    if (
      isSaving ||
      !tripLoaded ||
      !destinationsLoaded ||
      !trip ||
      isTripError
    ) {
      return;
    }
    const errors = validate();
    setFieldErrors(errors);
    setServerError("");

    if (Object.keys(errors).length > 0) return;

    if (!user || !id || !tripDestinations || isTripDestinationsError) return;
    const tripDays = (Date.parse(endDate) - Date.parse(startDate)) / 86400000;

    if (tripDays > 62 && !confirmed) {
      Alert.alert(
        "Long trip",
        `Your trip is ${tripDays} days long. Are you sure you want to save it?`,
        [
          {
            text: "Go back",
            style: "cancel",
          },
          {
            text: "Save",
            onPress: () => handleEditTrip(true),
          },
        ],
      );
      return;
    }
    const destinationsToRemove = tripDestinations.filter(
      (destination) =>
        !selectedDestinations.includes(destination.destination_id),
    );
    const destinationsToAdd = selectedDestinations.filter(
      (destinationId) =>
        !tripDestinations.some(
          (destination) => destination.destination_id === destinationId,
        ),
    );
    setIsSaving(true);
    try {
      await updateTrip.mutateAsync({
        id,
        trip: {
          title: title.trim(),
          start_date: startDate,
          end_date: endDate,
          notes: notes.trim(),
        },
      });
      for (const destinationId of destinationsToAdd) {
        await addDestination.mutateAsync({
          tripId: id,
          destinationId: destinationId,
        });
      }
      for (const destination of destinationsToRemove) {
        await removeDestination.mutateAsync({
          id: destination.id,
          tripId: id,
        });
      }
      router.dismissTo({
        pathname: "/trip/[id]",
        params: { id: id },
      });
    } catch {
      await refetchTripDestinations();
      setServerError("Some changes may have been saved. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };
  const problemCount = Object.keys(fieldErrors).length;
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background, paddingTop: insets.top },
      ]}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={26} color={theme.mainText} />
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={styles.formContainer}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <ScreenHeader title="Edit Trip" subtitle="Required fields *" />
        {message && (
          <FormErrorSummary title="Trip partially saved" message={message} />
        )}
        {isLoadingTrip && <LoadingSkeleton />}
        {isTripError && (
          <ErrorMessage
            title="Unable to load trip"
            message="Please try again."
            onRetry={() => refetchTrip()}
          />
        )}
        {!isLoadingTrip && !isTripError && trip === null && (
          <ErrorMessage
            title="Trip not found"
            message="This trip is no longer available."
          />
        )}
        {isLoadingTripDestinations && <LoadingSkeleton />}
        {isTripDestinationsError && (
          <ErrorMessage
            title="Unable to load trip destinations"
            message="Please try again."
            onRetry={() => refetchTripDestinations()}
          />
        )}
        {tripLoaded &&
          destinationsLoaded &&
          !isTripError &&
          !isTripDestinationsError &&
          trip && (
            <>
              {problemCount > 0 && (
                <FormErrorSummary
                  title={
                    problemCount === 1
                      ? "There is 1 problem"
                      : `There are ${problemCount} problems`
                  }
                  message="Check the fields marked below."
                />
              )}
              {serverError !== "" && (
                <FormErrorSummary
                  title="Unable to save changes"
                  message={serverError}
                />
              )}
              <FormField
                label="Trip name: *"
                placeholder="Example: Summer Trip"
                value={title}
                onChangeText={setTitle}
                error={fieldErrors.title}
              />
              <DatePicker
                label="Start Date *"
                value={startDate}
                onChange={setStartDate}
                error={fieldErrors.startDate}
                minDate={today}
              />
              <DatePicker
                label="End Date *"
                value={endDate}
                onChange={setEndDate}
                error={fieldErrors.endDate}
                minDate={today}
              />
              <View style={{ marginBottom: spacing.lg }}>
                <Text
                  style={{
                    color: theme.mainText,
                    fontSize: fontSize.label,
                    fontWeight: "600",
                    fontFamily: fontFamily.roovia,
                    marginBottom: spacing.xs,
                  }}
                >
                  Destinations *
                </Text>

                <Text
                  style={{
                    color: theme.secondaryText,
                    fontSize: fontSize.caption,
                    marginTop: spacing.xs,
                    fontFamily: fontFamily.roovia,
                  }}
                >
                  Add the places you are planning to visit.
                </Text>
                {selectedDestinations.length === 0 ? (
                  <Text
                    style={{
                      color: theme.secondaryText,
                      fontFamily: fontFamily.roovia,
                      fontSize: fontSize.caption,
                      marginTop: spacing.md,
                    }}
                  >
                    No destinations added yet.
                  </Text>
                ) : (
                  selectedDestinations.map((id, index) => (
                    <View
                      key={id}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        backgroundColor: theme.elementBackground,
                        borderColor: theme.inputBorder,
                        borderWidth: 1,
                        borderRadius: 12,
                        padding: spacing.md,
                        marginTop: spacing.sm,
                      }}
                    >
                      <Text
                        style={{
                          color: theme.mainText,
                          fontSize: fontSize.label,
                          flex: 1,
                        }}
                      >
                        {index + 1}.{" "}
                        {
                          destinations.find(
                            (destination) => destination.id === id,
                          )?.name
                        }
                      </Text>

                      <Pressable
                        onPress={() => handleRemoveDestination(id)}
                        accessibilityRole="button"
                        accessibilityLabel={`Remove ${
                          destinations.find(
                            (destination) => destination.id === id,
                          )?.name
                        }`}
                        style={{ minHeight: 48, justifyContent: "center" }}
                      >
                        <Text style={{ color: theme.errorTextColor }}>
                          Remove
                        </Text>
                      </Pressable>
                    </View>
                  ))
                )}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: spacing.sm,
                    marginTop: spacing.md,
                  }}
                >
                  <Pressable
                    onPress={() => setIsDropdownOpen(!isDropdownOpen)}
                    accessibilityRole="button"
                    accessibilityLabel="Choose a destination"
                    accessibilityState={{ expanded: isDropdownOpen }}
                    style={{
                      backgroundColor: theme.elementBackground,
                      borderColor: fieldErrors.destinations?.length
                        ? theme.errorTextColor
                        : theme.inputBorder,
                      borderWidth: fieldErrors.destinations ? 2 : 1,
                      borderRadius: 12,
                      padding: spacing.md,
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flex: 1,
                    }}
                  >
                    <Text
                      style={{
                        color: theme.secondaryText,
                        fontFamily: fontFamily.roovia,
                        fontSize: fontSize.label,
                      }}
                    >
                      Choose a destination
                    </Text>

                    <Ionicons
                      name={isDropdownOpen ? "chevron-up" : "chevron-down"}
                      size={20}
                      color={theme.mainText}
                    />
                  </Pressable>
                </View>
                {isDropdownOpen && (
                  <View>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: spacing.sm,
                        marginTop: spacing.sm,
                        marginBottom: spacing.sm,
                      }}
                    >
                      <TextInput
                        autoFocus={true}
                        value={searchText}
                        onChangeText={setSearchText}
                        placeholder="Search destinations..."
                        placeholderTextColor={theme.secondaryText}
                        accessibilityLabel="Search destinations"
                        style={{
                          flex: 1,
                          backgroundColor: theme.elementBackground,
                          color: theme.mainText,
                          borderColor: theme.inputBorder,
                          borderWidth: 1,
                          borderRadius: 12,
                          padding: spacing.md,
                          fontFamily: fontFamily.roovia,
                          fontSize: fontSize.label,
                        }}
                      />

                      <Pressable
                        onPress={clearSearch}
                        accessibilityRole="button"
                        accessibilityLabel="Clear search"
                        style={{
                          padding: spacing.sm,
                          minHeight: 48,
                          justifyContent: "center",
                        }}
                      >
                        <Text style={{ color: theme.mainText }}>Clear</Text>
                      </Pressable>
                    </View>
                    {isLoading ? (
                      <LoadingSkeleton />
                    ) : isError ? (
                      <ErrorMessage
                        title="Unable to load destinations"
                        message="Please try again."
                        onRetry={() => refetch()}
                      />
                    ) : availableDestinations.length === 0 ? (
                      <Text
                        style={{
                          color: theme.secondaryText,
                          padding: spacing.md,
                          fontSize: fontSize.caption,
                        }}
                      >
                        {search
                          ? "No matching destinations found."
                          : "No destinations available."}
                      </Text>
                    ) : (
                      availableDestinations.map((destination) => (
                        <Pressable
                          key={destination.id}
                          onPress={() => handleAddDestination(destination.id)}
                          accessibilityRole="button"
                          style={{
                            padding: spacing.md,
                            backgroundColor: theme.elementBackground,
                          }}
                        >
                          <Text style={{ color: theme.mainText }}>
                            {destination.name}, {destination.country}
                          </Text>
                        </Pressable>
                      ))
                    )}
                  </View>
                )}
                {fieldErrors.destinations && (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: spacing.sm,
                      marginTop: spacing.sm,
                    }}
                    accessibilityLiveRegion="polite"
                  >
                    <Ionicons
                      name="alert-circle-outline"
                      size={18}
                      color={theme.errorTextColor}
                    />
                    <Text
                      style={{
                        flex: 1,
                        color: theme.errorTextColor,
                        fontSize: fontSize.caption,
                      }}
                    >
                      {fieldErrors.destinations}
                    </Text>
                  </View>
                )}
              </View>
              <FormField
                label="Notes: "
                placeholder=""
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                value={notes}
                onChangeText={setNotes}
                maxLength={500}
                error={fieldErrors.notes}
              />
              <Text
                style={{
                  color: theme.secondaryText,
                  fontFamily: fontFamily.roovia,
                  fontSize: fontSize.caption,
                  textAlign: "right",
                }}
              >
                {notes.length}/500
              </Text>
              <View style={{ marginTop: spacing.lg }}>
                <Button
                  title={isSaving ? "Saving changes..." : "Save changes"}
                  onPress={() => handleEditTrip()}
                  disabled={
                    isSaving ||
                    isLoadingTrip ||
                    isTripError ||
                    isLoadingTripDestinations ||
                    isTripDestinationsError ||
                    !tripLoaded ||
                    !destinationsLoaded ||
                    !trip ||
                    !user
                  }
                />
              </View>
            </>
          )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  backButton: {
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  formContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
});
