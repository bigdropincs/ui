import definition from "cli/theming/definitions/ui";
import { UIConfig } from "types/config";

const config: UIConfig = {
  themes: {
    ui: definition,
  },

  themeFragments: {
    twitter: {
      color: {
        backgroundPrimary: { hex: "#1da1f2" },
        backgroundPrimaryHighlighted: { hex: "#1a90da" },
      },
    },
  },
};

export default config;
