import React from "react";
import { render, screen } from "@testing-library/react";
import Theme, { useTheme } from "components/Theme";

const Component = () => {
  const { colorMode } = useTheme();

  return <div>{colorMode}</div>;
};

describe("Utilities/Theme", () => {
  test("renders light mode", () => {
    render(
      <Theme name="ui">
        <Component />
      </Theme>
    );

    expect(screen.getByText("light")).toBeInTheDocument();
  });

  test("renders dark mode", () => {
    render(
      <Theme name="ui" colorMode="dark">
        <Component />
      </Theme>
    );

    expect(screen.getByText("dark")).toBeInTheDocument();
  });

  test("renders inverted mode", () => {
    render(
      <Theme name="ui" colorMode="inverted">
        <Component />
      </Theme>
    );

    expect(screen.getByText("dark")).toBeInTheDocument();
  });
});
