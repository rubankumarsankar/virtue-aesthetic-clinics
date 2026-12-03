import "react";

declare module "react" {
  /** Allow CSS custom properties (e.g. `style={{ "--jn-steps": 4 }}`) without type assertions. */
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined;
  }
}
