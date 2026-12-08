import { fireEvent, render } from "@testing-library/react-native";
import { Button } from "@/components/Button";
import { ColorModeProvider } from "@/context/ColorMode";

test("Button displays its title", async () => {
  const { getByText } = await render(
    <ColorModeProvider>
      <Button title="Create trip" onPress={jest.fn()} />
    </ColorModeProvider>,
  );

  expect(getByText("Create trip")).toBeOnTheScreen();
});

test("Button calls onPress when pressed", async () => {
  const onPress = jest.fn();

  const { getByText } = await render(
    <ColorModeProvider>
      <Button title="Create trip" onPress={onPress} />
    </ColorModeProvider>,
  );

  await fireEvent.press(getByText("Create trip"));

  expect(onPress).toHaveBeenCalledTimes(1);
});

test("Disabled button does not call onPress", async () => {
  const onPress = jest.fn();

  const { getByRole } = await render(
    <ColorModeProvider>
      <Button title="Create trip" onPress={onPress} disabled={true} />
    </ColorModeProvider>,
  );

  await fireEvent.press(getByRole("button"));

  expect(onPress).not.toHaveBeenCalled();
});
