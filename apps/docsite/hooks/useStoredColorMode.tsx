import React from "react";
import { useTheme } from "@ui/components";

const useStoredColorMode = () => {
  const theme = useTheme();

  React.useEffect(() => {
    localStorage.setItem("__@ui/components-mode", theme.colorMode);
  }, [theme.colorMode]);

  return theme;
};

export default useStoredColorMode;
