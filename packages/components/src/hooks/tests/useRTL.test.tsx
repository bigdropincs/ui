import React from "react";
import { act } from "react-dom/test-utils";
import { render } from "@testing-library/react";
import UI from "components/UI";
import useRTL from "hooks/useRTL";

const Component = () => {
  const [rtl, setRTL] = useRTL();

  React.useEffect(() => {
    act(() => setRTL(true));
  }, [setRTL]);

  return <div>{rtl}</div>;
};

describe("useRTL", () => {
  test("switches to RTL", () => {
    render(
      <UI theme="ui">
        <Component />
      </UI>
    );

    expect(document.body).toHaveAttribute("dir", "rtl");
  });

  test("defaults to RTL", () => {
    render(<UI theme="ui" defaultRTL />);

    expect(document.body).toHaveAttribute("dir", "rtl");
  });
});
