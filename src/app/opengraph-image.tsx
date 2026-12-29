import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Aditya Shankar Dange — Applied AI & Full-Stack Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          background: "#f6f4ee",
          color: "#141413",
          padding: "64px 72px",
          border: "1px solid #dcd8cd",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #dcd8cd",
            paddingBottom: 24,
            fontSize: 18,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#76726a",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 40,
                height: 40,
                background: "#1b4965",
                color: "#f6f4ee",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontSize: 22,
                borderRadius: 4,
              }}
            >
              AD
            </div>
            <span style={{ color: "#141413" }}>Aditya Shankar Dange</span>
          </div>
          <span style={{ color: "#a65e2e" }}>Monograph · Vol. 2026</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 84,
              lineHeight: 1.0,
              letterSpacing: "-0.025em",
              color: "#141413",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Applied AI systems built</span>
            <span>
              for <i style={{ color: "#1b4965" }}>evidence,</i> not just demos.
            </span>
          </div>
          <div style={{ fontSize: 24, color: "#4e4c46" }}>
            Full-Stack AI Engineer · Multi-Agent Orchestration · Hybrid RAG · UN IFAD / IOE
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #dcd8cd",
            paddingTop: 24,
            fontSize: 18,
            color: "#76726a",
          }}
        >
          <span>4,000–5,000 Docs · 95% Acceptance · 10,000+ Users</span>
          <span>Rome, Italy · Pune, India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
