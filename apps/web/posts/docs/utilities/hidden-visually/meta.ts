import { DocsMeta, ControlType } from "types/meta";

const meta: DocsMeta = {
  title: "Hidden visually",
  description:
    "Utility that provides the content to assistive technologies while hiding it from the screen.",
  componentImport: 'import { HiddenVisually } from "@ui/components";',
  typeImport:
    'import type { HiddenVisuallyProps } from "@ui/components";',
  storybookUrl:
    "https://@ui/components.so/storybook/?path=/story/utilities-hiddenvisually",
  properties: {
    base: {
      children: {
        type: ControlType.slot,
      },
    },
  },
};

export default meta;
