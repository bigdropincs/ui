import uiDefinition from "cli/theming/definitions/ui";
import figmaDefinition from "cli/theming/definitions/figma";
import slateDefinition from "cli/theming/definitions/slate";
import { UICConfig } from "types/config";

const config: UICConfig = {
  themes: {
    ui: uiDefinition,
    figma: figmaDefinition,
    slate: slateDefinition,
  },

  themeFragments: {
    twitter: {
      color: {
        backgroundPrimary: { hex: "#1da1f2" },
        backgroundPrimaryHighlighted: { hex: "#1a90da" },
      },
    },
  },

  themeOptions: {},
};

export default config;
