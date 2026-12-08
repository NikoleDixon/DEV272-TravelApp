import { fireEvent, render } from "@testing-library/react-native";

import EditTripPage from "@/app/trip/edit";
import { useAuth } from "@/context/AuthContext";
import { ColorModeProvider } from "@/context/ColorMode";
import { useAddDestinationToTrip } from "@/hooks/useAddDestinationToTrip";
import { useDestinations } from "@/hooks/useDestinations";
import { useRemoveDestinationFromTrip } from "@/hooks/useRemoveDestinationFromTrip";
import { useTrip } from "@/hooks/useTrip";
import { useTripDestinations } from "@/hooks/useTripDestinations";
import { useUpdateTrip } from "@/hooks/useUpdateTrip";
import { router, useLocalSearchParams } from "expo-router";

let mockStartDate = "2099-06-01";
let mockEndDate = "2099-06-02";

jest.mock("@/context/AuthContext", () => ({
  useAuth: jest.fn(),
}));

jest.mock("@/hooks/useUpdateTrip", () => ({
  useUpdateTrip: jest.fn(),
}));

jest.mock("@/hooks/useAddDestinationToTrip", () => ({
  useAddDestinationToTrip: jest.fn(),
}));

jest.mock("@/hooks/useRemoveDestinationFromTrip", () => ({
  useRemoveDestinationFromTrip: jest.fn(),
}));

jest.mock("@/hooks/useTrip", () => ({
  useTrip: jest.fn(),
}));

jest.mock("@/hooks/useTripDestinations", () => ({
  useTripDestinations: jest.fn(),
}));

jest.mock("@/hooks/useDestinations", () => ({
  useDestinations: jest.fn(),
}));

jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  router: {
    back: jest.fn(),
    dismissTo: jest.fn(),
  },
  useLocalSearchParams: jest.fn(),
}));

jest.mock("react-native-safe-area-context", () => ({
  useSafeAreaInsets: () => ({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  }),
}));

jest.mock("@/components/DatePicker", () => {
  const { Pressable, Text } =
    jest.requireActual<typeof import("react-native")>("react-native");

  return function MockDatePicker({
    label,
    value,
    onChange,
    error,
  }: {
    label: string;
    value: string;
    onChange: (date: string) => void;
    error?: string;
  }) {
    return (
      <>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          onPress={() =>
            onChange(label === "Start Date *" ? mockStartDate : mockEndDate)
          }
        >
          <Text>{value || label}</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Clear ${label}`}
          onPress={() => onChange("")}
        >
          <Text>Clear {label}</Text>
        </Pressable>

        {error ? <Text>{error}</Text> : null}
      </>
    );
  };
});

const mockUpdateTrip = jest.fn();
const mockAddDestination = jest.fn();
const mockRemoveDestination = jest.fn();

const mockDestinations = [
  {
    id: "destination-1",
    name: "Cancun",
    country: "Mexico",
  },
  {
    id: "destination-2",
    name: "Paris",
    country: "France",
  },
];

const mockTrip = {
  id: "trip-1",
  user_id: "user-1",
  title: "Summer Vacation",
  start_date: "2099-06-01",
  end_date: "2099-06-02",
  notes: "",
};

const mockTripDestinations = [
  {
    id: "trip-destination-1",
    trip_id: "trip-1",
    destination_id: "destination-1",
  },
];

beforeEach(() => {
  jest.clearAllMocks();

  mockStartDate = "2099-06-01";
  mockEndDate = "2099-06-02";

  (useAuth as jest.Mock).mockReturnValue({
    user: { id: "user-1" },
  });

  (useUpdateTrip as jest.Mock).mockReturnValue({
    mutateAsync: mockUpdateTrip,
  });

  (useAddDestinationToTrip as jest.Mock).mockReturnValue({
    mutateAsync: mockAddDestination,
  });

  (useRemoveDestinationFromTrip as jest.Mock).mockReturnValue({
    mutateAsync: mockRemoveDestination,
  });

  (useTrip as jest.Mock).mockReturnValue({
    data: mockTrip,
    isLoading: false,
    isError: false,
    refetch: jest.fn(),
  });

  (useTripDestinations as jest.Mock).mockReturnValue({
    data: mockTripDestinations,
    isLoading: false,
    isError: false,
    refetch: jest.fn(),
  });

  (useDestinations as jest.Mock).mockReturnValue({
    data: mockDestinations,
    isLoading: false,
    isError: false,
    refetch: jest.fn(),
  });

  (useLocalSearchParams as jest.Mock).mockReturnValue({
    id: "trip-1",
  });
});

function renderEditTrip() {
  return render(
    <ColorModeProvider>
      <EditTripPage />
    </ColorModeProvider>,
  );
}

describe("Edit Trip validation", () => {
  test("shows an error when the trip name is empty", async () => {
    const { getByLabelText, getByText } = await renderEditTrip();

    await fireEvent.changeText(getByLabelText("Trip name: *"), "");
    await fireEvent.press(getByLabelText("Save changes"));

    expect(getByText("Enter a trip title.")).toBeOnTheScreen();
    expect(mockUpdateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when the start date is missing", async () => {
    const { getByLabelText, getByText } = await renderEditTrip();

    await fireEvent.press(getByLabelText("Clear Start Date *"));
    await fireEvent.press(getByLabelText("Save changes"));

    expect(getByText("Enter a start date.")).toBeOnTheScreen();
    expect(mockUpdateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when the start date is in the past", async () => {
    mockStartDate = "2000-01-01";

    const { getByLabelText, getByText } = await renderEditTrip();

    await fireEvent.press(getByLabelText("Start Date *"));
    await fireEvent.press(getByLabelText("Save changes"));

    expect(getByText("Start date cannot be in the past.")).toBeOnTheScreen();
    expect(mockUpdateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when the end date is missing", async () => {
    const { getByLabelText, getByText } = await renderEditTrip();

    await fireEvent.press(getByLabelText("Clear End Date *"));
    await fireEvent.press(getByLabelText("Save changes"));

    expect(getByText("Enter a end date.")).toBeOnTheScreen();
    expect(mockUpdateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when the end date is not after the start date", async () => {
    mockEndDate = "2099-06-01";

    const { getByLabelText, getByText } = await renderEditTrip();

    await fireEvent.press(getByLabelText("End Date *"));
    await fireEvent.press(getByLabelText("Save changes"));

    expect(
      getByText("End date must be after the start date."),
    ).toBeOnTheScreen();
    expect(mockUpdateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when no destination is selected", async () => {
    const { getByLabelText, getByText } = await renderEditTrip();

    await fireEvent.press(getByLabelText("Remove Cancun"));
    await fireEvent.press(getByLabelText("Save changes"));

    expect(getByText("Add at least one destination.")).toBeOnTheScreen();
    expect(mockUpdateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when notes exceed 500 characters", async () => {
    const { getByLabelText, getByText } = await renderEditTrip();

    await fireEvent.changeText(getByLabelText("Notes: "), "a".repeat(501));
    await fireEvent.press(getByLabelText("Save changes"));

    expect(
      getByText("You can't enter more than 500 characters."),
    ).toBeOnTheScreen();
    expect(mockUpdateTrip).not.toHaveBeenCalled();
  });
});

describe("Edit Trip", () => {
  test("updates the trip and returns to its details page", async () => {
    mockUpdateTrip.mockResolvedValue({});
    mockAddDestination.mockResolvedValue({});
    mockRemoveDestination.mockResolvedValue({});

    const { getByLabelText } = await renderEditTrip();

    await fireEvent.changeText(
      getByLabelText("Trip name: *"),
      "Updated Vacation",
    );
    await fireEvent.press(getByLabelText("Save changes"));

    expect(mockUpdateTrip).toHaveBeenCalledWith({
      id: "trip-1",
      trip: {
        title: "Updated Vacation",
        start_date: "2099-06-01",
        end_date: "2099-06-02",
        notes: "",
      },
    });

    expect(router.dismissTo).toHaveBeenCalledWith({
      pathname: "/trip/[id]",
      params: { id: "trip-1" },
    });
  });
});
