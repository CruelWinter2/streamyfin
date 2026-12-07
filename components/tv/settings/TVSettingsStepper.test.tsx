import { render } from "@testing-library/react-native";
import { AccessibilityInfo } from "react-native";
import { TVSettingsStepper } from "./TVSettingsStepper";

describe("TVSettingsStepper", () => {
  let announce: jest.SpyInstance;
  beforeEach(() => {
    announce = jest
      .spyOn(AccessibilityInfo, "announceForAccessibility")
      .mockImplementation(() => {});
  });
  afterEach(() => announce.mockRestore());

  const noop = () => {};
  const stepper = (value: number) => (
    <TVSettingsStepper
      label='Buffer'
      value={value}
      onDecrease={noop}
      onIncrease={noop}
      formatValue={(v) => `${v} seconds`}
    />
  );

  // The +/- buttons keep focus while the number changes on a separate element,
  // so the new value would never be read; mount itself must stay quiet.
  test("stays silent on first render", async () => {
    await render(stepper(5));

    expect(announce).not.toHaveBeenCalled();
  });

  test("announces the new value when it changes", async () => {
    const view = await render(stepper(5));

    view.rerender(stepper(6));

    expect(announce).toHaveBeenCalledWith("Buffer, 6 seconds");
  });
});
