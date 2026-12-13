import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social share card for every page that doesn't set its own image.
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-beige.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={680} height={120} alt="" />
        <div style={{ marginTop: 64, width: 120, height: 4, background: "#D8C7A3" }} />
        <div style={{ marginTop: 32, fontSize: 34, color: "#F3ECDD" }}>
          {`${site.tagline} · ${site.base}`}
        </div>
      </div>
    ),
    size,
  );
}
