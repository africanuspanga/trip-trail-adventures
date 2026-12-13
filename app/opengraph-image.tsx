import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social share card for every page that doesn't set its own image.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#4B5320",
          color: "#F3ECDD",
        }}
      >
        <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: 14, lineHeight: 1 }}>
          TRIP TRAIL
        </div>
        <div style={{ marginTop: 22, fontSize: 40, letterSpacing: 25, color: "#D8C7A3" }}>
          ADVENTURES
        </div>
        <div style={{ marginTop: 64, width: 120, height: 4, background: "#D8C7A3" }} />
        <div style={{ marginTop: 32, fontSize: 34, color: "#F3ECDD" }}>
          {`${site.tagline} · ${site.base}`}
        </div>
      </div>
    ),
    size,
  );
}
