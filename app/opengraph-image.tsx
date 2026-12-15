import { ImageResponse } from "next/og";
export const alt = "HookLab — Des accroches TikTok qui arrêtent le scroll";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#F3F1FF", color: "#1A1242" }}>
      <div style={{ fontSize: 40, fontWeight: 800 }}>HookLab</div>
      <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1, marginTop: 24 }}>Des accroches TikTok qui arrêtent le scroll.</div>
    </div>), size);
}
