import { fireEvent, render } from "@testing-library/react-native";
import EmptyState from "@/components/EmptyState";
import { ColorModeProvider } from "@/context/ColorMode";

test("EmptyState displays its title and message", async () => {
  const { getByText } = await render(
    <ColorModeProvider>
      <EmptyState
        title="No destinations"
        message="Save your favorite destinations."
      />
    </ColorModeProvider>,
  );

  expect(getByText("No destinations")).toBeOnTheScreen();
  expect(getByText("Save your favorite destinations.")).toBeOnTheScreen();
});

test("EmptyState button calls onButtonPress when pressed", async () => {
  const onButtonPress = jest.fn();

  const { getByText } = await render(
    <ColorModeProvider>
      <EmptyState
        title="No destinations"
        message="Save your favorite destinations."
        buttonText="Explore"
        onButtonPress={onButtonPress}
      />
    </ColorModeProvider>,
  );

  await fireEvent.press(getByText("Explore"));

  expect(onButtonPress).toHaveBeenCalledTimes(1);
});

test("EmptyState does not display a button without button props", async () => {
  const { queryByRole } = await render(
    <ColorModeProvider>
      <EmptyState
        title="No destinations"
        message="Save your favorite destinations."
      />
    </ColorModeProvider>,
  );

  expect(queryByRole("button")).toBeNull();
});
