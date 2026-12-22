import { ImageResponse } from "next/og";

import { OgDots } from "@/lib/og";
import { tokens } from "@/lib/tokens";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The home screen icon. `favicon.ico` is the same three dots at tab sizes. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: tokens.bg,
      }}
    >
      <OgDots size={34} gap={12} />
    </div>,
    size,
  );
}
