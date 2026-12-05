declare module "@zopb/renderer-preview" {
  import type { JSX } from "@solidjs/web";

  export interface ZopbPlaygroundProps {
    variant?: "default" | "landing";
    theme?: "dark" | "light";
  }

  export function ZopbPlayground(props: ZopbPlaygroundProps): JSX.Element;
}
