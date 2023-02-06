import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MatchMediaMock from "jest-matchmedia-mock";
import UI from "components/UI";

// Render is used in every test because otherwise matchMedia mock is failing
let matchMedia: MatchMediaMock;

const fixtures = {
  content: "Content",
};

describe("Utilities/UI", () => {
  beforeAll(() => {
    matchMedia = new MatchMediaMock();
  });

  afterEach(() => {
    matchMedia.clear();
  });

  it("renders children", () => {
    render(<UI theme="ui">{fixtures.content}</UI>);

    expect(screen.getByText(fixtures.content)).toBeInTheDocument();
  });

  it("applies RTL to html", () => {
    render(<UI theme="ui" defaultRTL />);

    expect(document.body).toHaveAttribute("dir", "rtl");
  });

  it("applies light theme", () => {
    render(<UI theme="ui" />);

    const theme = document.body.getAttribute("data-ui-theme");
    expect(theme).toEqual("ui-light");
  });

  it("applies dark theme", () => {
    render(<UI theme="ui" defaultColorMode="dark" />);

    const theme = document.body.getAttribute("data-ui-theme");
    expect(theme).toEqual("ui-dark");
  });

  it("applies keyboard mode", async () => {
    const attribute = "data-rs-keyboard";
    render(<UI theme="ui" />);

    expect(document.body).not.toHaveAttribute(attribute);
    await userEvent.keyboard("{Tab}");
    expect(document.body).toHaveAttribute(attribute);
    await userEvent.click(document.body);
    expect(document.body).not.toHaveAttribute(attribute);
  });
});
