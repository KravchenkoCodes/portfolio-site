import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// Link-preview card for the homepage (project pages set their own image).
export const alt = `${site.name}, engineering portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: "linear-gradient(115deg, #000 45%, #262626 100%)",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 28, color: "#fff", letterSpacing: 4, textTransform: "uppercase" }}>
          Engineering portfolio
        </div>
        <div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1, marginTop: 24 }}>{site.name}</div>
        <div style={{ fontSize: 34, marginTop: 28, opacity: 0.75 }}>{site.seo.shareDescription}</div>
        <div style={{ display: "flex", height: 8, width: 160, background: "#fff", marginTop: 48 }} />
      </div>
    ),
    size
  );
}
