import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SAFE } from "../theme";

export const DarkCanvas: React.FC<{
  accentMode?: "dual" | "cyan" | "purple";
  children: React.ReactNode;
}> = ({ accentMode = "dual", children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const driftX = Math.sin(frame / 90) * 45;
  const driftY = Math.cos(frame / 110) * 35;
  const progressPct = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: "clamp",
  });

  const topGlow =
    accentMode === "purple"
      ? "rgba(168, 85, 247, 0.16)"
      : "rgba(56, 189, 248, 0.14)";
  const bottomGlow =
    accentMode === "cyan"
      ? "rgba(56, 189, 248, 0.12)"
      : "rgba(168, 85, 247, 0.11)";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: FONTS.sans,
        color: COLORS.textPrimary,
        overflow: "hidden",
      }}
    >
      {/* Ambient aurora glow */}
      <div
        style={{
          position: "absolute",
          inset: -160,
          background: `radial-gradient(circle at ${48 + driftX * 0.08}% ${
            24 + driftY * 0.08
          }%, ${topGlow} 0%, transparent 52%), radial-gradient(circle at ${
            58 - driftX * 0.06
          }% ${72 - driftY * 0.06}%, ${bottomGlow} 0%, transparent 54%)`,
        }}
      />

      {/* Precision dot grid with radial vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.11) 1.2px, transparent 1.2px)",
          backgroundSize: "38px 38px",
          maskImage:
            "radial-gradient(ellipse 76% 62% at 50% 46%, rgba(0,0,0,0.85) 0%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 62% at 50% 46%, rgba(0,0,0,0.85) 0%, transparent 100%)",
          opacity: 0.55,
        }}
      />

      {/* Subtle top header pill inside Douyin safe zone */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          width: SAFE.contentWidth,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 16px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.035)",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: COLORS.cyan,
              boxShadow: `0 0 12px ${COLORS.cyan}`,
              opacity: 0.7 + 0.3 * Math.sin(frame / 10),
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              letterSpacing: "0.14em",
              color: COLORS.textSecondary,
              fontWeight: 500,
            }}
          >
            TRANSFORMER · INSIDE AI
          </span>
        </div>

        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 19,
            color: COLORS.textMuted,
            letterSpacing: "0.08em",
          }}
        >
          01 / HOOK
        </div>
      </div>

      {/* Main stage content */}
      {children}

      {/* Minimal hairline progress bar just below header */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top + 58,
          left: SAFE.left,
          width: SAFE.contentWidth,
          height: 2,
          backgroundColor: "rgba(255,255,255,0.06)",
          borderRadius: 2,
          overflow: "hidden",
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.purple})`,
            boxShadow: `0 0 10px ${COLORS.cyan}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
