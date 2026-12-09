import { fireEvent, render } from "@testing-library/react-native";

import NewPlanPage from "@/app/trip/new";
import { useAuth } from "@/context/AuthContext";
import { ColorModeProvider } from "@/context/ColorMode";
import { useAddDestinationToTrip } from "@/hooks/useAddDestinationToTrip";
import { useCreateTrip } from "@/hooks/useCreateTrip";
import { useDestinations } from "@/hooks/useDestinations";
import { router, useLocalSearchParams } from "expo-router";

let mockStartDate = "2099-06-01";
let mockEndDate = "2099-06-02";

jest.mock("@/context/AuthContext", () => ({
  useAuth: jest.fn(),
}));

jest.mock("@/hooks/useCreateTrip", () => ({
  useCreateTrip: jest.fn(),
}));

jest.mock("@/hooks/useAddDestinationToTrip", () => ({
  useAddDestinationToTrip: jest.fn(),
}));

jest.mock("@/hooks/useDestinations", () => ({
  useDestinations: jest.fn(),
}));

jest.mock("expo-router", () => ({
  Stack: {
    Screen: () => null,
  },
  router: {
    back: jest.fn(),
    replace: jest.fn(),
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
        {error ? <Text>{error}</Text> : null}
      </>
    );
  };
});

const mockCreateTrip = jest.fn();
const mockAddDestination = jest.fn();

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

beforeEach(() => {
  jest.clearAllMocks();

  mockStartDate = "2099-06-01";
  mockEndDate = "2099-06-02";

  (useAuth as jest.Mock).mockReturnValue({
    user: { id: "user-1" },
  });

  (useCreateTrip as jest.Mock).mockReturnValue({
    mutateAsync: mockCreateTrip,
  });

  (useAddDestinationToTrip as jest.Mock).mockReturnValue({
    mutateAsync: mockAddDestination,
  });

  (useDestinations as jest.Mock).mockReturnValue({
    data: mockDestinations,
    isLoading: false,
    isError: false,
    refetch: jest.fn(),
  });

  (useLocalSearchParams as jest.Mock).mockReturnValue({});
});

function renderNewPlan() {
  return render(
    <ColorModeProvider>
      <NewPlanPage />
    </ColorModeProvider>,
  );
}

describe("Create Trip validation", () => {
  test("shows an error when the trip name is empty", async () => {
    const { getByLabelText, getByText } = await renderNewPlan();

    await fireEvent.press(getByLabelText("Start Date *"));
    await fireEvent.press(getByLabelText("End Date *"));
    await fireEvent.press(getByLabelText("Choose a destination"));
    await fireEvent.press(getByText("Cancun, Mexico"));
    await fireEvent.press(getByLabelText("Create trip"));

    expect(getByText("Enter a trip title.")).toBeOnTheScreen();
    expect(mockCreateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when the start date is missing", async () => {
    const { getByLabelText, getByPlaceholderText, getByText } =
      await renderNewPlan();

    await fireEvent.changeText(
      getByPlaceholderText("Example: Summer Trip"),
      "Summer Vacation",
    );
    await fireEvent.press(getByLabelText("End Date *"));
    await fireEvent.press(getByLabelText("Choose a destination"));
    await fireEvent.press(getByText("Cancun, Mexico"));
    await fireEvent.press(getByLabelText("Create trip"));

    expect(getByText("Enter a start date.")).toBeOnTheScreen();
    expect(mockCreateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when the start date is in the past", async () => {
    mockStartDate = "2000-01-01";

    const { getByLabelText, getByPlaceholderText, getByText } =
      await renderNewPlan();

    await fireEvent.changeText(
      getByPlaceholderText("Example: Summer Trip"),
      "Summer Vacation",
    );
    await fireEvent.press(getByLabelText("Start Date *"));
    await fireEvent.press(getByLabelText("End Date *"));
    await fireEvent.press(getByLabelText("Choose a destination"));
    await fireEvent.press(getByText("Cancun, Mexico"));
    await fireEvent.press(getByLabelText("Create trip"));

    expect(getByText("Start date cannot be in the past.")).toBeOnTheScreen();
    expect(mockCreateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when the end date is missing", async () => {
    const { getByLabelText, getByPlaceholderText, getByText } =
      await renderNewPlan();

    await fireEvent.changeText(
      getByPlaceholderText("Example: Summer Trip"),
      "Summer Vacation",
    );
    await fireEvent.press(getByLabelText("Start Date *"));
    await fireEvent.press(getByLabelText("Choose a destination"));
    await fireEvent.press(getByText("Cancun, Mexico"));
    await fireEvent.press(getByLabelText("Create trip"));

    expect(getByText("Enter a end date.")).toBeOnTheScreen();
    expect(mockCreateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when the end date is not after the start date", async () => {
    mockEndDate = "2099-06-01";

    const { getByLabelText, getByPlaceholderText, getByText } =
      await renderNewPlan();

    await fireEvent.changeText(
      getByPlaceholderText("Example: Summer Trip"),
      "Summer Vacation",
    );
    await fireEvent.press(getByLabelText("Start Date *"));
    await fireEvent.press(getByLabelText("End Date *"));
    await fireEvent.press(getByLabelText("Choose a destination"));
    await fireEvent.press(getByText("Cancun, Mexico"));
    await fireEvent.press(getByLabelText("Create trip"));

    expect(
      getByText("End date must be after the start date."),
    ).toBeOnTheScreen();
    expect(mockCreateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when no destination is selected", async () => {
    const { getByLabelText, getByPlaceholderText, getByText } =
      await renderNewPlan();

    await fireEvent.changeText(
      getByPlaceholderText("Example: Summer Trip"),
      "Summer Vacation",
    );
    await fireEvent.press(getByLabelText("Start Date *"));
    await fireEvent.press(getByLabelText("End Date *"));
    await fireEvent.press(getByLabelText("Create trip"));

    expect(getByText("Add at least one destination.")).toBeOnTheScreen();
    expect(mockCreateTrip).not.toHaveBeenCalled();
  });

  test("shows an error when notes exceed 500 characters", async () => {
    const { getByLabelText, getByPlaceholderText, getByText } =
      await renderNewPlan();

    await fireEvent.changeText(
      getByPlaceholderText("Example: Summer Trip"),
      "Summer Vacation",
    );
    await fireEvent.press(getByLabelText("Start Date *"));
    await fireEvent.press(getByLabelText("End Date *"));
    await fireEvent.press(getByLabelText("Choose a destination"));
    await fireEvent.press(getByText("Cancun, Mexico"));
    await fireEvent.changeText(getByLabelText("Notes: "), "a".repeat(501));
    await fireEvent.press(getByLabelText("Create trip"));

    expect(
      getByText("You can't enter more than 500 characters."),
    ).toBeOnTheScreen();
    expect(mockCreateTrip).not.toHaveBeenCalled();
  });
});

describe("Create Trip", () => {
  test("creates a trip and adds its selected destination", async () => {
    mockCreateTrip.mockResolvedValue({ id: "trip-1" });
    mockAddDestination.mockResolvedValue({});

    const { getByLabelText, getByPlaceholderText, getByText } =
      await renderNewPlan();

    await fireEvent.changeText(
      getByPlaceholderText("Example: Summer Trip"),
      "Summer Vacation",
    );
    await fireEvent.press(getByLabelText("Start Date *"));
    await fireEvent.press(getByLabelText("End Date *"));
    await fireEvent.press(getByLabelText("Choose a destination"));
    await fireEvent.press(getByText("Cancun, Mexico"));
    await fireEvent.press(getByLabelText("Create trip"));

    expect(mockCreateTrip).toHaveBeenCalledWith({
      user_id: "user-1",
      title: "Summer Vacation",
      start_date: "2099-06-01",
      end_date: "2099-06-02",
      notes: "",
    });

    expect(mockAddDestination).toHaveBeenCalledWith({
      tripId: "trip-1",
      destinationId: "destination-1",
    });

    expect(router.replace).toHaveBeenCalledWith({
      pathname: "/trip/[id]",
      params: { id: "trip-1" },
    });
  });
});
