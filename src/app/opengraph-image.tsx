import { ImageResponse } from "next/og";

export const alt = "DokkhoNagorik: learn a skill, prove it, and get paid for escrow-funded work in Bangladesh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const D =
  "M40 40H128V76H76V180H128V216H40Z M128 40A88 88 0 0 1 199.89 77.25L168.5 95.38A52 52 0 0 0 128 76Z M209.63 90.11A90 90 0 0 1 209.63 165.89L176.5 146.76A52 52 0 0 0 176.5 109.24Z M199.89 178.75A88 88 0 0 1 128 216L128 180A52 52 0 0 0 168.5 160.62Z";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#EEF2EC",
          color: "#12261E",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <svg width="56" height="56" viewBox="0 0 256 256">
            <path fill="#1C6B48" transform="translate(4 0)" d={D} />
          </svg>
          <span style={{ fontSize: "34px", fontWeight: 600 }}>DokkhoNagorik</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "940px" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "76px", fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.02em" }}>
            <span>Learn the skill. Prove it.</span>
            <span>Build your career.</span>
          </div>
          <div style={{ fontSize: "28px", color: "#3D5248", lineHeight: 1.4 }}>
            AI-guided career matching, step-by-step roadmaps, verifiable certificates and an ATS-friendly CV, built for Bangladesh.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <div key={n} style={{ width: "26px", height: "4px", background: "#C9365B", opacity: 0.75 }} />
          ))}
          <span style={{ marginLeft: "12px", fontSize: "22px", color: "#1C6B48", fontWeight: 600 }}>
            Free to start. Built for Bangladesh.
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
