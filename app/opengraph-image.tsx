import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Sanjay Singh Basera — Still Becoming";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function AsteriskMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" stroke="#c98a8d" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#090a10", color: "#f4f2ed", padding: "64px 76px", position: "relative", overflow: "hidden", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", width: 420, height: 420, borderRadius: 999, right: -80, top: 98, background: "radial-gradient(circle at 34% 28%, #aeb7d0 0%, #485071 25%, #1c2033 57%, #0b0d15 75%)", boxShadow: "0 0 90px rgba(97,116,164,.28), inset -24px -18px 70px rgba(4,6,12,.72)" }} />
        <div style={{ position: "absolute", width: 444, height: 258, borderRadius: "50%", right: -90, top: 180, border: "1px solid rgba(228,166,156,.45)", transform: "rotate(-28deg)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, letterSpacing: 4, color: "#a3a3ad" }}>
            <span>PORTFOLIO · 2026</span><span>KHATIMA · INDIA</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 22, letterSpacing: 3, color: "#c98a8d", marginBottom: 16 }}>A HUMAN STORY, STILL IN PROGRESS</span>
            <span style={{ fontSize: 78, lineHeight: 0.98, letterSpacing: -3, fontWeight: 700, color: "#f3f1ec" }}>Sanjay Singh Basera</span>
            <span style={{ fontSize: 34, lineHeight: 1.2, color: "#d88c8e", fontStyle: "italic", marginTop: 14 }}>Still becoming.</span>
            <span style={{ fontSize: 24, color: "#c5c2c8", marginTop: 24 }}>Computer Science · Python · Problem solving</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 18, letterSpacing: 3, color: "#c98a8d" }}>
            <span>LEARN WITH INTENT</span>
            <AsteriskMark />
            <span>BUILD WITH CARE</span>
            <AsteriskMark />
            <span>STAY IN MOTION</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
