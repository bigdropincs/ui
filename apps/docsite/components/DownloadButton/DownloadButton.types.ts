import type { ButtonProps } from "@ui/components";

export type Props = Omit<ButtonProps, "type"> & {
  type: "react" | "figma" | "source";
  version?: string;
};
