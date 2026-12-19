import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Browser-tab icon: your initials. Replace with app/icon.png to use your own.
export default function Icon() {
  const initials = site.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
          background: "#ff5b24", color: "#0d0d0c", fontSize: 30, fontFamily: "serif", borderRadius: 14,
        }}
      >
        {initials}
      </div>
    ),
    size
  );
}
