import { ImageResponse } from "next/og";

export const alt = "Dentologist — Dental Marketing Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#FBFBFC", color: "#0B0B0D", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg,#19C3F0,#3B5BFA,#7B2FF0)" }} />
          Dentologist
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.02 }}>More patients.</div>
          <div style={{ fontSize: 84, lineHeight: 1.02, color: "#8B6CF0" }}>Less guesswork.</div>
        </div>
        <div style={{ fontSize: 28, color: "#5D5D68", fontFamily: "monospace", letterSpacing: 2 }}>Dental-only marketing · SEO · Google Ads · Websites · AI chat</div>
      </div>
    ),
    size
  );
}
