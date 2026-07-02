import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "TAQAT Hosting — Host your project on TAQAT Academy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0A1A2F",
          padding: "80px",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
          <svg width="52" height="52" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#F2A937" />
            <path d="M16 5L9 17h5l-1 10L25 13h-6l1-8z" fill="#0A1A2F" />
          </svg>
          <span style={{ color: "#F2A937", fontSize: 24, fontWeight: 700 }}>TAQAT Hosting</span>
        </div>

        {/* Headline */}
        <div
          style={{
            color: "#fff",
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-2px",
            marginBottom: 24,
          }}
        >
          Host your project on{" "}
          <span style={{ color: "#F2A937" }}>TAQAT Academy</span>
        </div>

        {/* Sub */}
        <div style={{ color: "#A9BAD0", fontSize: 24 }}>
          Auto-detect · One-click DB · In-browser terminal · Native SSH
        </div>
      </div>
    ),
    { ...size }
  );
}
