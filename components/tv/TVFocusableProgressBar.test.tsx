import { render, screen } from "@testing-library/react-native";
import type { SharedValue } from "react-native-reanimated";
import { TVFocusableProgressBar } from "./TVFocusableProgressBar";

const sharedValue = (value: number) => ({ value }) as SharedValue<number>;

// A focusable control with no label reads as nothing under VoiceOver, so
// moving focus onto the seek bar was silent; it has to carry its spoken name.
test("names the seek bar for VoiceOver", async () => {
  await render(
    <TVFocusableProgressBar
      progress={sharedValue(30000)}
      max={sharedValue(120000)}
      accessibilityLabel='Seek bar'
    />,
  );

  expect(screen.getByLabelText("Seek bar")).toBeTruthy();
});
