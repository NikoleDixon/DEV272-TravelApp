import { fireEvent, render } from "@testing-library/react-native";
import ErrorMessage from "@/components/ErrorMessage";
import { ColorModeProvider } from "@/context/ColorMode";

test("ErrorMessage displays its title and message", async () => {
  const { getByText } = await render(
    <ColorModeProvider>
      <ErrorMessage
        title="Something went wrong"
        message="Unable to load destinations."
      />
    </ColorModeProvider>,
  );

  expect(getByText("Something went wrong")).toBeOnTheScreen();
  expect(getByText("Unable to load destinations.")).toBeOnTheScreen();
});

test("ErrorMessage calls onRetry when Try Again is pressed", async () => {
  const onRetry = jest.fn();

  const { getByText } = await render(
    <ColorModeProvider>
      <ErrorMessage
        title="Something went wrong"
        message="Unable to load destinations."
        onRetry={onRetry}
      />
    </ColorModeProvider>,
  );

  await fireEvent.press(getByText("Try Again"));

  expect(onRetry).toHaveBeenCalledTimes(1);
});

test("ErrorMessage does not display a button without onRetry", async () => {
  const { queryByRole } = await render(
    <ColorModeProvider>
      <ErrorMessage
        title="Something went wrong"
        message="Unable to load destinations."
      />
    </ColorModeProvider>,
  );

  expect(queryByRole("button")).toBeNull();
});
