import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const dynamic = "force-static";
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 20% 0%, #3b1d70 0%, #07070a 55%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#7dd3fc", letterSpacing: 6, textTransform: "uppercase" }}>
          Portfolio
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 24, lineHeight: 1.05 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#d4d4d8" }}>
          {`${profile.role} · React · TypeScript · Node.js`}
        </div>
        <div
          style={{
            marginTop: 48,
            height: 6,
            width: 360,
            borderRadius: 6,
            background: "linear-gradient(90deg, #a78bfa, #38bdf8, #f472b6)",
          }}
        />
      </div>
    ),
    size,
  );
}
