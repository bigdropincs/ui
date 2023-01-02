import React from "react";
import { useTheme } from "@ui/components";

export const colorModeKey = "__ui-color-mode";

const useStoredColorMode = () => {
  const theme = useTheme();

  React.useEffect(() => {
    localStorage.setItem(colorModeKey, theme.colorMode);
  }, [theme.colorMode]);

  return theme;
};

export default useStoredColorMode;
