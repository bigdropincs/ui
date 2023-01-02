import { useTheme } from "@ui/components";
import { useEffect } from "react";

export const colorModeKey = "__ui-color-mode";

const useStoredColorMode = () => {
  const theme = useTheme();

  useEffect(() => {
    localStorage.setItem(colorModeKey, theme.colorMode);
  }, [theme.colorMode]);

  return theme;
};

export default useStoredColorMode;
