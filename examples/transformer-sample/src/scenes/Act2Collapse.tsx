import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CUES } from "../data/timeline";
import { COLORS, FONTS, SAFE } from "../theme";

const CAPABILITIES = [
  {
    icon: "</>",
    title: "写代码",
    sub: "CODE GEN",
    color: COLORS.cyan,
    angleDeg: -135,
    startCue: CUES.codeChip - 12,
  },
  {
    icon: "Σ",
    title: "逻辑推理",
    sub: "REASONING",
    color: COLORS.purple,
    angleDeg: -45,
    startCue: CUES.reasonChip - 8,
  },
  {
    icon: "✦",
    title: "长文写作",
    sub: "WRITING",
    color: COLORS.amber,
    angleDeg: 135,
    startCue: CUES.codeChip + 12,
  },
  {
    icon: "⌘",
    title: "多模态理解",
    sub: "MULTIMODAL",
    color: COLORS.emerald,
    angleDeg: 45,
    startCue: CUES.reasonChip + 10,
  },
];

const TOKENS = ["刚", "升级", "了", "苹果", "感觉", "有点"];

export const Act2Collapse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < CUES.act2Start - 4 || frame > CUES.act3Start + 4) return null;

  const sceneEnter = interpolate(
    frame,
    [CUES.act2Start, CUES.act2Start + 22],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const sceneExit = interpolate(
    frame,
    [CUES.act3Start - 22, CUES.act3Start],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const collapseT = interpolate(
    frame,
    [CUES.collapseStart, CUES.predictReveal - 6],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const coreReveal = spring({
    frame: Math.max(0, frame - CUES.predictReveal + 6),
    fps,
    config: { damping: 16, stiffness: 210, mass: 0.85 },
  });

  const shockwave = interpolate(
    frame,
    [CUES.predictReveal - 8, CUES.predictReveal + 34],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const centerX = SAFE.left + SAFE.contentWidth / 2;
  const centerY = 760;
  const baseRadiusX = 270;
  const baseRadiusY = 230;

  // Token stream animation after core reveal
  const tokenProgress = interpolate(
    frame,
    [CUES.predictReveal + 8, CUES.predictReveal + 58],
    [0, TOKENS.length + 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: sceneEnter * (1 - sceneExit),
        transform: `scale(${interpolate(sceneExit, [0, 1], [1, 1.08])})`,
      }}
    >
      {/* Orbital rings & gravity convergence lines */}
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <circle
          cx={centerX}
          cy={centerY}
          r={interpolate(collapseT, [0, 1], [310, 110])}
          fill="none"
          stroke="rgba(56,189,248,0.16)"
          strokeWidth="1.5"
          strokeDasharray="6 10"
          opacity={1 - coreReveal * 0.5}
        />
        <circle
          cx={centerX}
          cy={centerY}
          r={interpolate(collapseT, [0, 1], [185, 60])}
          fill="none"
          stroke="rgba(168,85,247,0.15)"
          strokeWidth="1.2"
          opacity={1 - coreReveal * 0.7}
        />

        {/* Shockwave ring on collapse impact */}
        {shockwave > 0 && shockwave < 1 && (
          <circle
            cx={centerX}
            cy={centerY}
            r={interpolate(shockwave, [0, 1], [40, 420])}
            fill="none"
            stroke={COLORS.cyan}
            strokeWidth={interpolate(shockwave, [0, 1], [5, 0.5])}
            opacity={interpolate(shockwave, [0, 0.2, 1], [0, 0.85, 0])}
          />
        )}

        {/* Convergence beams from orbiting chips to center */}
        {CAPABILITIES.map((cap, idx) => {
          const rad = ((cap.angleDeg + Math.sin(frame / 40 + idx) * 4) * Math.PI) / 180;
          const distScale = 1 - collapseT;
          const x = centerX + Math.cos(rad) * baseRadiusX * distScale;
          const y = centerY + Math.sin(rad) * baseRadiusY * distScale;
          const lineOpacity = interpolate(collapseT, [0, 0.25, 0.9, 1], [0.22, 0.75, 0.4, 0]);
          return (
            <line
              key={cap.title}
              x1={x}
              y1={y}
              x2={centerX}
              y2={centerY}
              stroke={cap.color}
              strokeWidth={1.8}
              opacity={lineOpacity}
            />
          );
        })}
      </svg>

      {/* Orbiting capability cards that collapse into center */}
      {CAPABILITIES.map((cap, idx) => {
        const chipEnter = spring({
          frame: Math.max(0, frame - cap.startCue),
          fps,
          config: { damping: 18, stiffness: 200 },
        });
        const floatY = Math.sin(frame / 22 + idx * 1.7) * 8 * (1 - collapseT);
        const rad = ((cap.angleDeg + collapseT * 28) * Math.PI) / 180;
        const x = centerX + Math.cos(rad) * baseRadiusX * (1 - collapseT);
        const y = centerY + Math.sin(rad) * baseRadiusY * (1 - collapseT) + floatY;
        const chipScale = chipEnter * interpolate(collapseT, [0, 0.85, 1], [1, 0.55, 0]);
        const chipOpacity = chipEnter * interpolate(collapseT, [0.7, 1], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={cap.title}
            style={{
              position: "absolute",
              left: x - 145,
              top: y - 58,
              width: 290,
              padding: "20px 24px",
              borderRadius: 22,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)",
              border: `1px solid ${cap.color}55`,
              boxShadow: `0 18px 40px rgba(0,0,0,0.5), 0 0 28px ${cap.color}22`,
              display: "flex",
              alignItems: "center",
              gap: 18,
              opacity: chipOpacity,
              transform: `scale(${chipScale})`,
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 14,
                background: `${cap.color}22`,
                border: `1px solid ${cap.color}66`,
                color: cap.color,
                fontFamily: FONTS.mono,
                fontSize: 24,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {cap.icon}
            </div>
            <div>
              <div style={{ fontSize: 30, fontWeight: 700, color: COLORS.textPrimary }}>
                {cap.title}
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: "0.12em",
                  color: COLORS.textMuted,
                  marginTop: 4,
                }}
              >
                {cap.sub}
              </div>
            </div>
          </div>
        );
      })}

      {/* Center singularity dot before core expands */}
      {collapseT < 0.98 && (
        <div
          style={{
            position: "absolute",
            left: centerX - 18,
            top: centerY - 18,
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: `radial-gradient(circle, #FFFFFF 0%, ${COLORS.cyan} 55%, transparent 100%)`,
            boxShadow: `0 0 ${24 + collapseT * 60}px ${COLORS.cyan}`,
            transform: `scale(${0.6 + collapseT * 1.4})`,
            opacity: interpolate(collapseT, [0, 0.2, 0.95, 1], [0.3, 0.9, 1, 0]),
          }}
        />
      )}

      {/* Core revealed card: NEXT TOKEN PREDICTION */}
      {frame >= CUES.predictReveal - 8 && (
        <div
          style={{
            position: "absolute",
            top: 410,
            left: SAFE.left,
            width: SAFE.contentWidth,
            opacity: coreReveal,
            transform: `scale(${interpolate(coreReveal, [0, 1], [0.78, 1])})`,
          }}
        >
          <div
            style={{
              borderRadius: 32,
              padding: "44px 40px",
              background:
                "linear-gradient(180deg, rgba(56,189,248,0.12) 0%, rgba(15,23,42,0.82) 45%, rgba(168,85,247,0.09) 100%)",
              border: `1.5px solid ${COLORS.cyan}66`,
              boxShadow: `0 30px 80px rgba(0,0,0,0.65), 0 0 60px ${COLORS.cyanGlow}`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                letterSpacing: "0.24em",
                color: COLORS.cyan,
                marginBottom: 16,
              }}
            >
              THE ONLY CORE OBJECTIVE
            </div>

            <div
              style={{
                fontSize: 68,
                fontWeight: 800,
                letterSpacing: "0.04em",
                background: "linear-gradient(180deg, #FFFFFF 20%, #BAE6FD 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: 12,
              }}
            >
              预测下一个字
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 26,
                letterSpacing: "0.16em",
                color: COLORS.textSecondary,
                marginBottom: 38,
              }}
            >
              NEXT TOKEN PREDICTION
            </div>

            {/* Live token stream bar */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 10,
                flexWrap: "nowrap",
              }}
            >
              {TOKENS.map((tok, i) => {
                const shown = tokenProgress >= i + 0.2;
                return (
                  <div
                    key={i}
                    style={{
                      padding: "12px 17px",
                      borderRadius: 14,
                      background: "rgba(255,255,255,0.06)",
                      border: `1px solid ${COLORS.border}`,
                      fontSize: 30,
                      fontWeight: 600,
                      color: COLORS.textPrimary,
                      opacity: shown ? 1 : 0.22,
                      transform: `translateY(${shown ? 0 : 8}px)`,
                    }}
                  >
                    {tok}
                  </div>
                );
              })}

              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 26,
                  color: COLORS.cyan,
                  margin: "0 4px",
                }}
              >
                →
              </span>

              <div
                style={{
                  padding: "12px 22px",
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${COLORS.cyan}44, ${COLORS.purple}33)`,
                  border: `1.5px solid ${COLORS.cyan}`,
                  boxShadow: `0 0 26px ${COLORS.cyanGlow}`,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                  opacity: tokenProgress >= TOKENS.length ? 1 : 0.3,
                }}
              >
                <span style={{ fontSize: 34, fontWeight: 800, color: "#FFFFFF" }}>
                  卡
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    color: COLORS.cyan,
                    fontWeight: 600,
                  }}
                >
                  46.2%
                </span>
              </div>
            </div>
          </div>

          {/* Secondary Live Softmax Probability Preview Card */}
          <div
            style={{
              marginTop: 28,
              borderRadius: 26,
              padding: "28px 36px",
              background: "rgba(255,255,255,0.035)",
              border: `1px solid ${COLORS.border}`,
              boxShadow: "0 18px 46px rgba(0,0,0,0.45)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
                fontFamily: FONTS.mono,
                fontSize: 19,
                letterSpacing: "0.12em",
                color: COLORS.textMuted,
              }}
            >
              <span>NEXT-TOKEN PROBABILITY DISTRIBUTION</span>
              <span style={{ color: COLORS.cyan }}>SOFTMAX OUTPUT</span>
            </div>

            {[
              { label: "卡", pct: 46.2, color: COLORS.cyan, highlight: true },
              { label: "烫", pct: 31.8, color: COLORS.purple, highlight: false },
              { label: "甜", pct: 0.4, color: COLORS.textMuted, highlight: false },
            ].map((row, idx) => {
              const barGrow = spring({
                frame: Math.max(0, frame - (CUES.predictReveal + 8 + idx * 6)),
                fps,
                config: { damping: 18, stiffness: 150 },
              });
              const widthPct = Math.max(2, row.pct * 1.85) * barGrow;
              return (
                <div
                  key={row.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    marginBottom: idx < 2 ? 16 : 0,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      fontSize: 30,
                      fontWeight: 700,
                      color: row.highlight ? "#FFFFFF" : COLORS.textSecondary,
                      textAlign: "center",
                    }}
                  >
                    {row.label}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 22,
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.05)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${widthPct}%`,
                        height: "100%",
                        borderRadius: 999,
                        background: row.highlight
                          ? `linear-gradient(90deg, ${COLORS.cyan}, #7DD3FC)`
                          : row.color,
                        boxShadow: row.highlight ? `0 0 18px ${COLORS.cyanGlow}` : "none",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      width: 86,
                      textAlign: "right",
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 600,
                      color: row.highlight ? COLORS.cyan : COLORS.textMuted,
                    }}
                  >
                    {row.pct.toFixed(1)}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
