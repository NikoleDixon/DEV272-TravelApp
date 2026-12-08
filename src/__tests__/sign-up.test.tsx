import { fireEvent, render } from "@testing-library/react-native";

import SignUp from "@/app/sign-up";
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

const mockSignUp = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  (useAuth as jest.Mock).mockReturnValue({
    signUp: mockSignUp,
  });
});

function renderSignUp() {
  return render(
    <ColorModeProvider>
      <SignUp />
    </ColorModeProvider>,
  );
}

describe("Sign-up validation", () => {
  test("shows an error when the email is empty", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignUp();

    await fireEvent.changeText(getByLabelText("Password"), "password123");
    await fireEvent.changeText(
      getByLabelText("Confirm password"),
      "password123",
    );
    await fireEvent.press(getAllByText("Sign up")[0]);

    expect(getByText("Enter your email address.")).toBeOnTheScreen();
    expect(mockSignUp).not.toHaveBeenCalled();
  });

  test("shows an error for an invalid email", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignUp();

    await fireEvent.changeText(getByLabelText("Email"), "not-an-email");
    await fireEvent.changeText(getByLabelText("Password"), "password123");
    await fireEvent.changeText(
      getByLabelText("Confirm password"),
      "password123",
    );
    await fireEvent.press(getAllByText("Sign up")[0]);

    expect(
      getByText("Enter an email like name@example.com."),
    ).toBeOnTheScreen();
    expect(mockSignUp).not.toHaveBeenCalled();
  });

  test("shows an error when the password is empty", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignUp();

    await fireEvent.changeText(getByLabelText("Email"), "sam@example.com");
    await fireEvent.changeText(
      getByLabelText("Confirm password"),
      "password123",
    );
    await fireEvent.press(getAllByText("Sign up")[0]);

    expect(getByText("Enter a password.")).toBeOnTheScreen();
    expect(mockSignUp).not.toHaveBeenCalled();
  });

  test("shows an error when the password is shorter than 6 characters", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignUp();

    await fireEvent.changeText(getByLabelText("Email"), "sam@example.com");
    await fireEvent.changeText(getByLabelText("Password"), "12345");
    await fireEvent.changeText(getByLabelText("Confirm password"), "12345");
    await fireEvent.press(getAllByText("Sign up")[0]);

    expect(
      getByText("Password must be at least 6 characters."),
    ).toBeOnTheScreen();
    expect(mockSignUp).not.toHaveBeenCalled();
  });

  test("shows an error when the confirmation password is empty", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignUp();

    await fireEvent.changeText(getByLabelText("Email"), "sam@example.com");
    await fireEvent.changeText(getByLabelText("Password"), "password123");
    await fireEvent.press(getAllByText("Sign up")[0]);

    expect(getByText("Confirm your password.")).toBeOnTheScreen();
    expect(mockSignUp).not.toHaveBeenCalled();
  });

  test("shows an error when the passwords do not match", async () => {
    const { getByLabelText, getByText, getAllByText } = await renderSignUp();

    await fireEvent.changeText(getByLabelText("Email"), "sam@example.com");
    await fireEvent.changeText(getByLabelText("Password"), "password123");
    await fireEvent.changeText(
      getByLabelText("Confirm password"),
      "different123",
    );
    await fireEvent.press(getAllByText("Sign up")[0]);

    expect(getByText("Passwords do not match.")).toBeOnTheScreen();
    expect(mockSignUp).not.toHaveBeenCalled();
  });
  test("creates an account successfully and returns to the previous screen", async () => {
    mockSignUp.mockResolvedValue({
      error: null,
      needsEmailConfirmation: false,
    });

    const { getByLabelText, getAllByText } = await renderSignUp();

    await fireEvent.changeText(getByLabelText("Email"), "sam@example.com");
    await fireEvent.changeText(getByLabelText("Password"), "password123");
    await fireEvent.changeText(
      getByLabelText("Confirm password"),
      "password123",
    );
    await fireEvent.press(getAllByText("Sign up")[0]);

    expect(mockSignUp).toHaveBeenCalledWith("sam@example.com", "password123");
    expect(jest.requireMock("expo-router").router.back).toHaveBeenCalled();
  });
});
