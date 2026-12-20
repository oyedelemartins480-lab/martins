import { ImageResponse } from "next/og";
export const alt = "Martins Oyedele | Builder of technology for Africa's biggest problems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0a0a0b", color: "#ececef" }}>
        <div style={{ fontSize: 30, color: "#a0a0a8" }}>Martins Oyedele · Lagos, Nigeria</div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Every problem in Africa is a growth opportunity waiting for a builder.</div>
        <div style={{ fontSize: 28, color: "#a0a0a8" }}>martins.wmars.live</div>
      </div>
    ),
    size,
  );
}
