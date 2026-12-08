import { render, screen } from "@testing-library/react-native";
import { TVCancelButton } from "./TVCancelButton";

test("exposes its label to VoiceOver", async () => {
  await render(<TVCancelButton label='Cancel' onPress={() => {}} />);

  expect(screen.getByLabelText("Cancel")).toBeTruthy();
});
