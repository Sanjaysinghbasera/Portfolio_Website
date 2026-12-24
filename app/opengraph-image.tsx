import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Sanjay Singh Basera — Still Becoming";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function AsteriskMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" stroke="#FF3D8B" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0F1B3D", color: "#FFFFFF", padding: "64px 76px", position: "relative", overflow: "hidden", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", width: 420, height: 420, borderRadius: 999, right: -80, top: 98, background: "#0B1430", border: "1px solid rgba(255,255,255,0.22)" }} />
        <div style={{ position: "absolute", width: 444, height: 258, borderRadius: "50%", right: -90, top: 180, border: "2px solid #FF3D8B", transform: "rotate(-28deg)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, letterSpacing: 4, color: "rgba(255,255,255,0.68)" }}>
            <span>PORTFOLIO · 2026</span><span>KHATIMA · INDIA</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 22, letterSpacing: 3, color: "#FF3D8B", marginBottom: 16 }}>A HUMAN STORY, STILL IN PROGRESS</span>
            <span style={{ fontSize: 78, lineHeight: 0.98, letterSpacing: -3, fontWeight: 700, color: "#FFFFFF" }}>Sanjay Singh Basera</span>
            <span style={{ fontSize: 34, lineHeight: 1.2, color: "#FF3D8B", fontStyle: "italic", marginTop: 14 }}>Still becoming.</span>
            <span style={{ fontSize: 24, color: "rgba(255,255,255,0.78)", marginTop: 24 }}>Computer Science · Python · Problem solving</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 18, letterSpacing: 3, color: "#FF3D8B" }}>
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
