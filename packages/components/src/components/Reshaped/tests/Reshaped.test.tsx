import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MatchMediaMock from "jest-matchmedia-mock";
import Reshaped from "components/Reshaped";

// Render is used in every test because otherwise matchMedia mock is failing
let matchMedia: MatchMediaMock;

const fixtures = {
  content: "Content",
};

describe("Utilities/Reshaped", () => {
  beforeAll(() => {
    matchMedia = new MatchMediaMock();
  });

  afterEach(() => {
    matchMedia.clear();
  });

  it("renders children", () => {
    render(<Reshaped theme="ui">{fixtures.content}</Reshaped>);

    expect(screen.getByText(fixtures.content)).toBeInTheDocument();
  });

  it("applies RTL to html", () => {
    render(<Reshaped theme="ui" defaultRTL />);

    expect(document.body).toHaveAttribute("dir", "rtl");
  });

  it("applies light theme", () => {
    render(<Reshaped theme="ui" />);

    const theme = document.body.getAttribute("data-rs-theme");
    expect(theme).toEqual("ui-light");
  });

  it("applies dark theme", () => {
    render(<Reshaped theme="ui" defaultColorMode="dark" />);

    const theme = document.body.getAttribute("data-rs-theme");
    expect(theme).toEqual("ui-dark");
  });

  it("applies keyboard mode", async () => {
    const attribute = "data-rs-keyboard";
    render(<Reshaped theme="ui" />);

    expect(document.body).not.toHaveAttribute(attribute);
    await userEvent.keyboard("{Tab}");
    expect(document.body).toHaveAttribute(attribute);
    await userEvent.click(document.body);
    expect(document.body).not.toHaveAttribute(attribute);
  });
});
