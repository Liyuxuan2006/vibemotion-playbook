import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CUES } from "../data/timeline";
import { COLORS, FONTS, SAFE } from "../theme";

const LAYERS = [
  {
    id: "01",
    name: "EMBEDDING",
    sub: "高维向量空间",
    color: "#94A3B8",
    yOffset: 165,
    delay: 0,
  },
  {
    id: "02",
    name: "SELF-ATTENTION",
    sub: "Q / K / V 动态路由",
    color: COLORS.cyan,
    yOffset: 55,
    delay: 8,
  },
  {
    id: "03",
    name: "FFN · KNOWLEDGE",
    sub: "前馈神经网络知识库",
    color: COLORS.purple,
    yOffset: -55,
    delay: 16,
  },
  {
    id: "04",
    name: "SOFTMAX OUTPUT",
    sub: "词表概率预测",
    color: COLORS.emerald,
    yOffset: -165,
    delay: 24,
  },
];

export const Act3HeartReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < CUES.act3Start - 4) return null;

  const enter = interpolate(
    frame,
    [CUES.act3Start, CUES.act3Start + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const boom = spring({
    frame: Math.max(0, frame - CUES.transformerBoom),
    fps,
    config: { damping: 16, stiffness: 170, mass: 1.0 },
  });

  const beamProgress = interpolate(
    frame,
    [CUES.transformerBoom - 6, CUES.transformerBoom + 28],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const shimmerPct = interpolate(
    frame,
    [CUES.transformerBoom + 4, CUES.transformerBoom + 72],
    [-40, 140],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const centerX = SAFE.left + SAFE.contentWidth / 2;
  const towerCenterY = 935;

  // Vertical flowing data pulse position
  const pulseY = ((frame - CUES.heartAssemble) * 7) % 440;

  return (
    <div style={{ position: "absolute", inset: 0, opacity: enter }}>
      {/* Hero Title Area (top half) */}
      <div
        style={{
          position: "absolute",
          top: 312,
          left: SAFE.left,
          width: SAFE.contentWidth,
          textAlign: "center",
          zIndex: 15,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 22,
            letterSpacing: "0.26em",
            color: COLORS.cyan,
            marginBottom: 16,
            opacity: interpolate(
              frame,
              [CUES.act3Start + 6, CUES.act3Start + 26],
              [0, 0.95],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ),
          }}
        >
          THE HEART OF MODERN AI
        </div>

        {/* Main metallic Transformer title with internal specular gradient */}
        <div
          style={{
            position: "relative",
            display: "inline-block",
            opacity: boom,
            transform: `scale(${interpolate(boom, [0, 1], [0.84, 1])}) translateY(${interpolate(
              boom,
              [0, 1],
              [26, 0]
            )}px)`,
          }}
        >
          <div
            style={{
              fontSize: 114,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.08,
              background: `linear-gradient(110deg, #E0F2FE 0%, #FFFFFF ${Math.max(
                0,
                shimmerPct - 18
              )}%, #7DD3FC ${Math.min(100, Math.max(0, shimmerPct))}%, #38BDF8 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: `drop-shadow(0 0 ${26 + boom * 24}px rgba(56,189,248,0.45))`,
            }}
          >
            Transformer
          </div>
        </div>

        <div
          style={{
            marginTop: 16,
            fontFamily: FONTS.mono,
            fontSize: 21,
            letterSpacing: "0.14em",
            color: COLORS.textSecondary,
            opacity: boom * 0.85,
          }}
        >
          ATTENTION IS ALL YOU NEED · 2017 → NOW
        </div>
      </div>

      {/* Central energy beam piercing the 3D stack */}
      <div
        style={{
          position: "absolute",
          left: centerX - 3,
          top: towerCenterY - 260,
          width: 6,
          height: 520 * beamProgress,
          background: `linear-gradient(180deg, transparent, ${COLORS.cyan}, #FFFFFF, ${COLORS.purple}, transparent)`,
          boxShadow: `0 0 36px ${COLORS.cyan}`,
          opacity: 0.75 * beamProgress,
          zIndex: 2,
        }}
      />

      {/* 2.5D Isometric Stacked Glass Architecture Chip */}
      <div
        style={{
          position: "absolute",
          left: centerX - 240,
          top: towerCenterY - 220,
          width: 480,
          height: 440,
          perspective: 1100,
          zIndex: 8,
        }}
      >
        {LAYERS.map((layer, idx) => {
          const layerSpring = spring({
            frame: Math.max(0, frame - (CUES.heartAssemble - 26 + layer.delay)),
            fps,
            config: { damping: 18, stiffness: 150, mass: 0.9 },
          });

          const floatOffset = Math.sin(frame / 28 + idx * 0.9) * 5;
          const isLit = frame >= CUES.transformerBoom - 4;
          const yPos =
            210 +
            layer.yOffset +
            interpolate(layerSpring, [0, 1], [110, 0]) +
            floatOffset;

          const isLeft = idx % 2 === 0;

          return (
            <React.Fragment key={layer.id}>
              {/* Glass slab */}
              <div
                style={{
                  position: "absolute",
                  left: 95,
                  top: yPos - 95,
                  width: 290,
                  height: 190,
                  borderRadius: 26,
                  background: isLit
                    ? `linear-gradient(135deg, ${layer.color}28 0%, rgba(15,23,42,0.74) 60%, ${layer.color}14 100%)`
                    : "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(15,23,42,0.74) 100%)",
                  border: `1.8px solid ${isLit ? `${layer.color}AA` : "rgba(255,255,255,0.18)"}`,
                  boxShadow: isLit
                    ? `0 22px 45px rgba(0,0,0,0.6), 0 0 32px ${layer.color}38, inset 0 1px 0 rgba(255,255,255,0.35)`
                    : "0 18px 36px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2)",
                  transform: "rotateX(58deg) rotateZ(-36deg)",
                  opacity: layerSpring,
                  overflow: "hidden",
                }}
              >
                {/* Internal micro-visuals unique to each layer */}
                {layer.id === "02" && (
                  <svg width="290" height="190" viewBox="0 0 340 220">
                    <path
                      d="M 55 150 Q 170 25 285 150"
                      fill="none"
                      stroke={COLORS.cyan}
                      strokeWidth="4.5"
                      opacity="0.95"
                    />
                    <path
                      d="M 90 160 Q 185 75 260 155"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                      opacity="0.55"
                    />
                    <circle cx="55" cy="150" r="8" fill={COLORS.cyan} />
                    <circle cx="285" cy="150" r="8" fill={COLORS.cyan} />
                  </svg>
                )}

                {layer.id === "03" && (
                  <svg width="290" height="190" viewBox="0 0 340 220">
                    {[0, 1, 2, 3, 4].map((c) =>
                      [0, 1, 2].map((r) => {
                        const activeNode = (c + r) % 2 === 0;
                        return (
                          <circle
                            key={`${c}-${r}`}
                            cx={70 + c * 50}
                            cy={60 + r * 50}
                            r={activeNode ? 7.5 : 4.5}
                            fill={activeNode ? COLORS.purple : "rgba(255,255,255,0.22)"}
                            opacity={activeNode ? 0.95 : 0.4}
                          />
                        );
                      })
                    )}
                  </svg>
                )}

                {layer.id === "01" && (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.28) 2px, transparent 2px)",
                      backgroundSize: "24px 24px",
                      opacity: 0.55,
                    }}
                  />
                )}

                {layer.id === "04" && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 34,
                      borderRadius: 18,
                      border: `2px solid ${COLORS.emerald}88`,
                      boxShadow: `inset 0 0 26px ${COLORS.emerald}44`,
                    }}
                  />
                )}
              </div>

              {/* Precision leader line + single-line callout label cleanly outside the glass */}
              <div
                style={{
                  position: "absolute",
                  top: yPos - 26,
                  left: isLeft ? -215 : 418,
                  width: 278,
                  textAlign: isLeft ? "right" : "left",
                  opacity: layerSpring,
                  transform: `translateX(${interpolate(
                    layerSpring,
                    [0, 1],
                    [isLeft ? -24 : 24, 0]
                  )}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: layer.color,
                    whiteSpace: "nowrap",
                  }}
                >
                  {layer.id} · {layer.name}
                </div>
                <div
                  style={{
                    fontSize: 21,
                    color: COLORS.textSecondary,
                    marginTop: 5,
                    whiteSpace: "nowrap",
                  }}
                >
                  {layer.sub}
                </div>
              </div>
            </React.Fragment>
          );
        })}

        {/* Rising luminous data particle traveling up through the stack */}
        {frame >= CUES.heartAssemble && (
          <div
            style={{
              position: "absolute",
              left: 234,
              top: 420 - pulseY,
              width: 12,
              height: 44,
              borderRadius: 99,
              background: `linear-gradient(180deg, #FFFFFF, ${COLORS.cyan}, transparent)`,
              boxShadow: `0 0 24px ${COLORS.cyan}`,
              opacity: 0.9,
            }}
          />
        )}
      </div>

      {/* Bottom architecture spec badge */}
      <div
        style={{
          position: "absolute",
          top: 1295,
          left: SAFE.left,
          width: SAFE.contentWidth,
          display: "flex",
          justifyContent: "center",
          opacity: boom,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            padding: "14px 30px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${COLORS.border}`,
            fontFamily: FONTS.mono,
            fontSize: 20,
            color: COLORS.textSecondary,
            letterSpacing: "0.08em",
          }}
        >
          <span>EMBEDDING</span>
          <span style={{ color: COLORS.cyan }}>→</span>
          <span style={{ color: COLORS.textPrimary }}>ATTENTION</span>
          <span style={{ color: COLORS.purple }}>→</span>
          <span>FFN × N</span>
        </div>
      </div>
    </div>
  );
};
