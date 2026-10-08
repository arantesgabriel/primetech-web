import { ImageResponse } from "next/og";

export const alt = "Primetech — O sol é para todos. O projeto é seu.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#000",
        color: "#fafafa",
        width: "100%",
        height: "100%",
        padding: "64px 80px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 24, letterSpacing: 4 }}>
        PRIMETECH
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          letterSpacing: -3,
          lineHeight: 1.12,
        }}
      >
        <span>O sol é para todos.</span>
        <span style={{ color: "#15ff9e" }}>O projeto é seu.</span>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #303030",
          paddingTop: 28,
          fontSize: 22,
        }}
      >
        Energia fotovoltaica. Consultoria de verdade.
      </div>
    </div>,
    size,
  );
}
