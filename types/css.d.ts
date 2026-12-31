import "react";

declare module "react" {
  /** Lets `style` set CSS custom properties, such as `--i`, without a cast. */
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined;
  }
}
