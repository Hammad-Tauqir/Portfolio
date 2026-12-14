import { ImageResponse } from "next/og";
import { site } from "@/config/site";
export const alt =
  "Hammad Tauqir — Full-Stack Developer and AI Automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0A0A0B",
        color: "#F5F5F4",
        padding: 70,
        borderTop: "8px solid #FFB224",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 28 }}>{site.name}</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        <span>Web apps &amp; AI agents</span>
        <span style={{ color: "#FFB224" }}>that work.</span>
      </div>
      <div style={{ display: "flex", fontSize: 23, color: "#A1A1AA" }}>
        {site.title}
      </div>
    </div>,
    size,
  );
}
