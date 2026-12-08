import { fireEvent, render } from "@testing-library/react-native";
import { Button } from "@/components/Button";
import { ColorModeProvider } from "@/context/ColorMode";

test("Button displays its title", () => {
  const { getByText } = render(
    <ColorModeProvider>
      <Button title="Create trip" onPress={jest.fn()} />
    </ColorModeProvider>,
  );

  expect(getByText("Create trip")).toBeOnTheScreen();
});

test("Button calls onPress when pressed", () => {
  const onPress = jest.fn();

  const { getByText } = render(
    <ColorModeProvider>
      <Button title="Create trip" onPress={onPress} />
    </ColorModeProvider>,
  );

  fireEvent.press(getByText("Create trip"));

  expect(onPress).toHaveBeenCalledTimes(1);
});

test("Disabled button does not call onPress", () => {
  const onPress = jest.fn();

  const { getByRole } = render(
    <ColorModeProvider>
      <Button title="Create trip" onPress={onPress} disabled={true} />
    </ColorModeProvider>,
  );

  fireEvent.press(getByRole("button"));

  expect(onPress).not.toHaveBeenCalled();
});
