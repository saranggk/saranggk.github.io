import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Served as /og.png. A route (not opengraph-image.tsx) so the static export
// writes a file with a .png extension, which GitHub Pages serves as image/png.
export const dynamic = "force-static";

export const ogSize = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          gap: 28,
          padding: 88,
          background: "#0f1b2d",
          color: "#e9e6df",
        }}
      >
        <div style={{ fontSize: 96, letterSpacing: -2, lineHeight: 1 }}>{site.name}</div>
        <div style={{ fontSize: 36, color: "#a9b2c3", maxWidth: 900, lineHeight: 1.35 }}>
          Software engineer focused on agentic solutions for small businesses.
        </div>
        <div style={{ width: 120, height: 4, background: "#f2b880" }} />
      </div>
    ),
    ogSize,
  );
}
