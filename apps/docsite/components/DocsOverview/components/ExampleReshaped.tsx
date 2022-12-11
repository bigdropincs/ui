import React from "react";
import { Icon } from "@ui/components";
import IconUI from "icons/colored/Reshaped";
import Example from "./Example";

const ExampleUI = () => (
  <Example
    title="UI provider"
    text="Global context provider that provides all of our and your components with a shared context"
    href="/content/docs/utilities/@ui/components"
  >
    <Icon size={6} svg={IconUI} />
  </Example>
);

export default ExampleUI;
