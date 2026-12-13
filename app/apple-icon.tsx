import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same TT monogram as app/icon.svg, on a full-bleed square (iOS rounds it).
export default function AppleIcon() {
  const bar = (left: number, top: number, width: number, height: number) => (
    <div
      style={{ position: "absolute", left, top, width, height, background: "#D8C7A3" }}
    />
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#4B5320" }}>
        {bar(31, 51, 56, 17)}
        {bar(51, 51, 17, 78)}
        {bar(93, 51, 56, 17)}
        {bar(112, 51, 17, 78)}
      </div>
    ),
    size,
  );
}
