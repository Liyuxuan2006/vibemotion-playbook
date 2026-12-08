import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CUES } from "../data/timeline";
import { COLORS, FONTS, SAFE } from "../theme";

interface SentenceCardProps {
  top: number;
  label: string;
  prefix: string;
  suffix: string;
  answer: string;
  accentColor: string;
  accentGlow: string;
  semanticBadge: string;
  enterFrame: number;
  popFrame: number;
  dimFactor: number;
}

const SentenceCard: React.FC<SentenceCardProps> = ({
  top,
  label,
  prefix,
  suffix,
  answer,
  accentColor,
  accentGlow,
  semanticBadge,
  enterFrame,
  popFrame,
  dimFactor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.9 },
  });

  const pop = spring({
    frame: Math.max(0, frame - popFrame),
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.7 },
  });

  const isPopped = frame >= popFrame;
  const sweepX = interpolate(frame - popFrame, [0, 32], [-120, 1100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: SAFE.left,
        width: SAFE.contentWidth,
        opacity: enter * dimFactor,
        transform: `translateY(${interpolate(enter, [0, 1], [44, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [0.95, 1]
        )})`,
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: 28,
          padding: "34px 36px 38px",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)",
          border: `1px solid ${
            isPopped ? `${accentColor}66` : COLORS.border
          }`,
          boxShadow: isPopped
            ? `0 24px 64px rgba(0,0,0,0.6), 0 0 42px ${accentGlow}`
            : "0 20px 50px rgba(0,0,0,0.45)",
          overflow: "hidden",
        }}
      >
        {/* Top specular highlight hairline */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 36,
            right: 36,
            height: 1.5,
            background: `linear-gradient(90deg, transparent, ${
              isPopped ? accentColor : "rgba(255,255,255,0.35)"
            }, transparent)`,
          }}
        />

        {/* Light sweep across card when answer pops */}
        {isPopped && frame - popFrame < 38 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: sweepX,
              width: 140,
              background: `linear-gradient(90deg, transparent, ${accentColor}28, transparent)`,
              transform: "skewX(-18deg)",
              pointerEvents: "none",
            }}
          />
        )}

        {/* Card meta header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 26,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              letterSpacing: "0.12em",
              color: COLORS.textMuted,
            }}
          >
            {label}
          </span>

          <div
            style={{
              opacity: pop,
              transform: `translateX(${interpolate(pop, [0, 1], [16, 0])}px)`,
              padding: "6px 16px",
              borderRadius: 999,
              background: `${accentColor}1C`,
              border: `1px solid ${accentColor}55`,
              color: accentColor,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            {semanticBadge}
          </div>
        </div>

        {/* Main sentence row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "nowrap",
            gap: 12,
            fontSize: 42,
            fontWeight: 600,
            letterSpacing: "0.01em",
            color: COLORS.textPrimary,
          }}
        >
          {/* Prefix text */}
          <span style={{ color: "#CBD5E1", whiteSpace: "nowrap" }}>{prefix}</span>

          {/* Highlighted "苹果" token */}
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "8px 20px",
              borderRadius: 16,
              background: isPopped
                ? `${accentColor}26`
                : "rgba(255,255,255,0.09)",
              border: `1.5px solid ${
                isPopped ? accentColor : "rgba(255,255,255,0.28)"
              }`,
              color: isPopped ? "#FFFFFF" : COLORS.textPrimary,
              boxShadow: isPopped ? `0 0 28px ${accentGlow}` : "none",
              whiteSpace: "nowrap",
            }}
          >
            苹果
          </span>

          {/* Suffix text */}
          <span style={{ color: "#CBD5E1", whiteSpace: "nowrap" }}>{suffix}</span>

          {/* Prediction slot */}
          <div
            style={{
              position: "relative",
              minWidth: 94,
              height: 76,
              marginLeft: "auto",
              borderRadius: 18,
              border: isPopped
                ? `2px solid ${accentColor}`
                : "2px dashed rgba(255,255,255,0.24)",
              background: isPopped
                ? `linear-gradient(135deg, ${accentColor}44, ${accentColor}1A)`
                : "rgba(255,255,255,0.025)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: isPopped ? `0 0 36px ${accentGlow}` : "none",
              transform: `scale(${
                isPopped ? interpolate(pop, [0, 0.6, 1], [0.7, 1.12, 1]) : 1
              })`,
            }}
          >
            {isPopped ? (
              <span
                style={{
                  fontSize: 46,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  textShadow: `0 0 20px ${accentColor}`,
                  opacity: pop,
                }}
              >
                {answer}
              </span>
            ) : (
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 34,
                  color: COLORS.textMuted,
                  opacity: 0.45 + 0.45 * Math.sin(frame / 9),
                }}
              >
                ?
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Act1Contrast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitProgress = interpolate(
    frame,
    [CUES.act2Start - 22, CUES.act2Start],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  if (frame > CUES.act2Start + 2) return null;

  const connectorEnter = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 22, stiffness: 160 },
  });

  const pulseOffset = (frame * 2.4) % 40;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: 1 - exitProgress,
        transform: `scale(${interpolate(exitProgress, [0, 1], [1, 0.92])}) translateY(${interpolate(
          exitProgress,
          [0, 1],
          [0, -36]
        )}px)`,
      }}
    >
      {/* Subtle section kicker */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: SAFE.left,
          width: SAFE.contentWidth,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 22,
            letterSpacing: "0.2em",
            color: COLORS.cyan,
            marginBottom: 12,
            opacity: 0.9,
          }}
        >
          CONTEXT DISAMBIGUATION
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: "0.02em",
            color: COLORS.textPrimary,
          }}
        >
          同一个词，两种命运
        </div>
      </div>

      {/* Card A: Fruit */}
      <SentenceCard
        top={490}
        label="PROMPT A · 语境一"
        prefix="刚咬了一口"
        suffix="，感觉有点"
        answer="脆"
        accentColor={COLORS.orange}
        accentGlow={COLORS.orangeGlow}
        semanticBadge="FRUIT · 水果"
        enterFrame={0}
        popFrame={CUES.cuiPop}
        dimFactor={interpolate(frame, [CUES.kaPop, CUES.kaPop + 18], [1, 0.72], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />

      {/* Vertical comparison connector between the two cards */}
      <div
        style={{
          position: "absolute",
          top: 718,
          left: SAFE.left,
          width: SAFE.contentWidth,
          height: 170,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: connectorEnter,
        }}
      >
        <svg width="260" height="170" viewBox="0 0 260 170">
          <defs>
            <linearGradient id="dualLine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.orange} stopOpacity="0.85" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.5" />
              <stop offset="100%" stopColor={COLORS.cyan} stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <line
            x1="130"
            y1="8"
            x2="130"
            y2="162"
            stroke="url(#dualLine)"
            strokeWidth="2.5"
            strokeDasharray="8 8"
            strokeDashoffset={-pulseOffset}
          />
          <circle cx="130" cy="10" r="5" fill={COLORS.orange} />
          <circle cx="130" cy="160" r="5" fill={COLORS.cyan} />
        </svg>

        <div
          style={{
            position: "absolute",
            padding: "10px 24px",
            borderRadius: 999,
            background: "#0B0E16",
            border: `1px solid ${COLORS.borderBright}`,
            boxShadow: "0 10px 30px rgba(0,0,0,0.65)",
            fontFamily: FONTS.mono,
            fontSize: 20,
            letterSpacing: "0.1em",
            color: COLORS.textSecondary,
          }}
        >
          SAME TOKEN <span style={{ color: COLORS.textPrimary }}>#4821</span> · 语义反转
        </div>
      </div>

      {/* Card B: Device */}
      <SentenceCard
        top={898}
        label="PROMPT B · 语境二"
        prefix="刚升级了"
        suffix="，感觉有点"
        answer="卡"
        accentColor={COLORS.cyan}
        accentGlow={COLORS.cyanGlow}
        semanticBadge="DEVICE · 手机"
        enterFrame={10}
        popFrame={CUES.kaPop}
        dimFactor={1}
      />
    </div>
  );
};
