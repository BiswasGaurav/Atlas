import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview card shown when your link is shared on LinkedIn, X, WhatsApp, etc.
export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", padding: 80, background: "#0d0d0c", color: "#ece7dc",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#8b867b", display: "flex" }}>{site.location}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ fontSize: 40, marginTop: 24, color: "#ff5b24", fontStyle: "italic" }}>{site.role}</div>
        </div>
      </div>
    ),
    size
  );
}
