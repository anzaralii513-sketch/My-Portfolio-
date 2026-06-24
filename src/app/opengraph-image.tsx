import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = siteConfig.title;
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
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0d0d14 0%, #12121e 60%, #0d1a1a 100%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Teal accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "linear-gradient(90deg, #20d4c8, #0ea5e9)",
          }}
        />

        {/* Decorative circle */}
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -160,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(32,212,200,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Domain label */}
        <div
          style={{
            position: "absolute",
            top: 48,
            right: 80,
            fontSize: 18,
            color: "#5a8a87",
            letterSpacing: "0.1em",
          }}
        >
          anzarali.dev
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: "#f0f0f5",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginBottom: 16,
          }}
        >
          {siteConfig.author.name}
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 500,
            color: "#20d4c8",
            letterSpacing: "0.01em",
          }}
        >
          AI Engineer &amp; Full Stack Developer
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: 20,
            fontSize: 20,
            color: "#6b6b80",
            maxWidth: 600,
          }}
        >
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
