import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Home-screen icon. iOS rounds the corners itself, so this is a full-bleed
 * square in the primary colour rather than the disc used for the favicon.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1F4E5F",
          color: "#EFEDE7",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        CP
      </div>
    ),
    size
  );
}
