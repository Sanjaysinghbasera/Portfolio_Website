import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Sanjay Singh Basera — Still Becoming";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#090a10", color: "#f4f2ed", padding: "64px 76px", position: "relative", overflow: "hidden", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", zIndex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, letterSpacing: 4, color: "#a3a3ad" }}>
            <span>SANJAY SINGH BASERA</span><span>PORTFOLIO · 2026</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 24, letterSpacing: 3, color: "#c5c2c8", marginBottom: 14 }}>A HUMAN STORY, STILL IN PROGRESS</span>
            <span style={{ fontSize: 112, lineHeight: 0.96, letterSpacing: -7, fontWeight: 700 }}>Still becoming.</span>
            <span style={{ fontSize: 25, color: "#c5c2c8", marginTop: 25 }}>Computer Science · Python · Problem solving</span>
          </div>
          <div style={{ display: "flex", fontSize: 18, letterSpacing: 3, color: "#c98a8d" }}>LEARN WITH INTENT　 ✳　 BUILD WITH CARE　 ✳　 STAY IN MOTION</div>
        </div>
        <div style={{ position: "absolute", width: 420, height: 420, borderRadius: 999, right: -80, top: 98, background: "radial-gradient(circle at 34% 28%, #aeb7d0 0%, #485071 25%, #1c2033 57%, #0b0d15 75%)", boxShadow: "0 0 90px rgba(97,116,164,.28), inset -24px -18px 70px rgba(4,6,12,.72)" }} />
        <div style={{ position: "absolute", width: 444, height: 258, borderRadius: "50%", right: -90, top: 180, border: "1px solid rgba(228,166,156,.45)", transform: "rotate(-28deg)" }} />
      </div>
    ),
    { ...size },
  );
}
