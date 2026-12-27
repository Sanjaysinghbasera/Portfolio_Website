import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Sanjay Singh Basera — Still Becoming";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function AsteriskMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" stroke="#C69A55" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F4F0E7", color: "#20382B", padding: "64px 76px", position: "relative", overflow: "hidden", fontFamily: "Georgia, serif" }}>
        <div style={{ position: "absolute", width: 420, height: 420, borderRadius: 999, right: -80, top: 98, background: "#E9E3D7", border: "1px solid #D8D0C2" }} />
        <div style={{ position: "absolute", width: 444, height: 258, borderRadius: "50%", right: -90, top: 180, border: "2px solid #C69A55", transform: "rotate(-28deg)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, letterSpacing: 4, color: "#77766B", fontFamily: "monospace" }}>
            <span>PORTFOLIO · 2026</span><span>KHATIMA · INDIA</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 18, letterSpacing: 3, color: "#B96B3D", marginBottom: 16, fontFamily: "monospace" }}>A HUMAN STORY, STILL IN PROGRESS</span>
            <span style={{ fontSize: 78, lineHeight: 0.98, letterSpacing: -2, fontWeight: 700, color: "#20382B" }}>Sanjay Singh Basera</span>
            <span style={{ fontSize: 38, lineHeight: 1.2, color: "#B96B3D", fontStyle: "italic", marginTop: 14 }}>Still becoming.</span>
            <span style={{ fontSize: 22, color: "#292D27", marginTop: 24, fontFamily: "sans-serif" }}>Computer Science · Python · Problem solving</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 15, letterSpacing: 3, color: "#20382B", fontFamily: "monospace" }}>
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
