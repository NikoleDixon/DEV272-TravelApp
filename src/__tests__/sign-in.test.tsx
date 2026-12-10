import { fireEvent, render } from "@testing-library/react-native";

import SignIn from "@/app/sign-in";
import { useAuth } from "@/context/AuthContext";
import { ColorModeProvider } from "@/context/ColorMode";

jest.mock("@/context/AuthContext", () => ({
  useAuth: jest.fn(),
}));

jest.mock("expo-router", () => ({
  Stack: {
    Screen: () => null,
  },
  router: {
    back: jest.fn(),
    replace: jest.fn(),
  },
}));

jest.mock("expo-image", () => ({
  Image: () => null,
}));

jest.mock("react-native-safe-area-context", () => ({
  useSafeAreaInsets: () => ({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  }),
}));

const mockSignIn = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  (useAuth as jest.Mock).mockReturnValue({
    signIn: mockSignIn,
  });
});

function renderSignIn() {
  return render(
    <ColorModeProvider>
      <SignIn />
    </ColorModeProvider>,
  );
}

describe("Sign-in validation", () => {
  test("shows an error for an invalid email", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignIn();

    await fireEvent.changeText(getByLabelText("Email"), "not-an-email");
    await fireEvent.changeText(getByLabelText("Password"), "password123");
    await fireEvent.press(getAllByText("Sign in")[1]);

    expect(
      getByText("Enter an email like name@example.com."),
    ).toBeOnTheScreen();

    expect(mockSignIn).not.toHaveBeenCalled();
  });

  test("shows an error when the password is shorter than 6 characters", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignIn();

    await fireEvent.changeText(getByLabelText("Email"), "sam@example.com");
    await fireEvent.changeText(getByLabelText("Password"), "12345");
    await fireEvent.press(getAllByText("Sign in")[1]);

    expect(
      getByText("Password must be at least 6 characters."),
    ).toBeOnTheScreen();

    expect(mockSignIn).not.toHaveBeenCalled();
  });
  // NEW TEST 1: Empty email
  test("shows an error when the email is empty", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignIn();

    await fireEvent.changeText(getByLabelText("Password"), "password123");
    await fireEvent.press(getAllByText("Sign in")[1]);

    expect(getByText("Enter your email address.")).toBeOnTheScreen();
    expect(mockSignIn).not.toHaveBeenCalled();
  });

  // NEW TEST 2: Empty password
  test("shows an error when the password is empty", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignIn();

    await fireEvent.changeText(getByLabelText("Email"), "sam@example.com");
    await fireEvent.press(getAllByText("Sign in")[1]);

    expect(getByText("Enter your password.")).toBeOnTheScreen();
    expect(mockSignIn).not.toHaveBeenCalled();
  });

  test("signs in successfully and returns to the previous screen", async () => {
    mockSignIn.mockResolvedValue(null);

    const { getByLabelText, getAllByText } = await renderSignIn();

    await fireEvent.changeText(getByLabelText("Email"), "sam@example.com");
    await fireEvent.changeText(getByLabelText("Password"), "password123");
    await fireEvent.press(getAllByText("Sign in")[1]);

    expect(mockSignIn).toHaveBeenCalledWith("sam@example.com", "password123");
    expect(jest.requireMock("expo-router").router.back).toHaveBeenCalled();
  });
});
