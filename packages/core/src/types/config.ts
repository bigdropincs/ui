import { PartialUserThemeDefinition } from "cli/theming/tokens/types";

export type UIConfig = {
  themes?: Record<string, PartialUserThemeDefinition>;
  themeFragments?: Record<string, PartialUserThemeDefinition>;
};
