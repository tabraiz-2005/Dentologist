import { ImageResponse } from "next/og";

export const alt = "Dentologist — Dental Marketing Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0B1B2B", color: "white", fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#3FD0B0" }} />
          Dentologist
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.02 }}>More booked patients.</div>
          <div style={{ fontSize: 84, lineHeight: 1.02, color: "#3FD0B0", fontStyle: "italic" }}>Less guesswork.</div>
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,.6)", fontFamily: "sans-serif" }}>Dental-only marketing · SEO · Google Ads · Websites · AI chat</div>
      </div>
    ),
    size
  );
}
