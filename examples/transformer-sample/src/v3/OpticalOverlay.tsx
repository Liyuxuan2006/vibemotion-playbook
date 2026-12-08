import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CUES, SUBTITLES, VO_OFFSET_SEC } from "../data/timeline";
import { COLORS, FONTS, SAFE } from "../theme";

export const OpticalOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps - VO_OFFSET_SEC;

  const progressPct = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: "clamp",
  });

  // Act 1 minimal editorial kicker at top
  const act1HeaderOpacity = interpolate(
    frame,
    [0, 18, CUES.act2Start - 22, CUES.act2Start - 4],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Act 3 Hero Title synced to "Transformer"
  const boom = spring({
    frame: Math.max(0, frame - CUES.transformerBoom),
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.95 },
  });
  const act3KickerOpacity = interpolate(
    frame,
    [CUES.act3Start + 6, CUES.act3Start + 26],
    [0, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const shimmerPct = interpolate(
    frame,
    [CUES.transformerBoom + 4, CUES.transformerBoom + 72],
    [-40, 140],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Clean borderless movie-grade subtitle (inspired by Manshi & Cat Senior — NO heavy black box!)
  const activeSub = SUBTITLES.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec
  );
  const subLocalFrame = activeSub
    ? Math.max(0, Math.round((currentSec - activeSub.startSec) * fps))
    : 0;
  const subEnter = spring({
    frame: subLocalFrame,
    fps,
    config: { damping: 24, stiffness: 280, mass: 0.65 },
  });
  const subFadeOut = activeSub
    ? interpolate(
        currentSec,
        [activeSub.endSec - 0.12, activeSub.endSec],
        [1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0;

  const renderHighlighted = () => {
    if (!activeSub) return null;
    const highlights = activeSub.highlights ?? [];
    if (highlights.length === 0) return activeSub.text;

    let segments: Array<{ text: string; color?: string }> = [{ text: activeSub.text }];
    for (const h of highlights) {
      const next: Array<{ text: string; color?: string }> = [];
      for (const seg of segments) {
        if (seg.color || !seg.text.includes(h.word)) {
          next.push(seg);
        } else {
          const parts = seg.text.split(h.word);
          parts.forEach((p, idx) => {
            if (p) next.push({ text: p });
            if (idx < parts.length - 1) {
              next.push({ text: h.word, color: h.color });
            }
          });
        }
      }
      segments = next;
    }

    return segments.map((seg, i) =>
      seg.color ? (
        <span
          key={i}
          style={{
            color: seg.color,
            fontWeight: 800,
            textShadow: `0 2px 18px ${seg.color}88, 0 2px 6px rgba(0,0,0,0.95)`,
          }}
        >
          {seg.text}
        </span>
      ) : (
        <span key={i}>{seg.text}</span>
      )
    );
  };

  return (
    <AbsoluteFill style={{ pointerEvents: "none", fontFamily: FONTS.sans }}>
      {/* Cinematic 35mm optical vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 84% 72% at 50% 48%, transparent 45%, rgba(3, 5, 10, 0.72) 100%)",
        }}
      />

      {/* Minimal top chapter progress bar inside Douyin safe area */}
      <div
        style={{
          position: "absolute",
          top: SAFE.top,
          left: SAFE.left,
          width: SAFE.contentWidth,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: COLORS.cyan,
                boxShadow: `0 0 10px ${COLORS.cyan}`,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 19,
                letterSpacing: "0.18em",
                color: "rgba(226, 232, 240, 0.78)",
              }}
            >
              TRANSFORMER · 01 HOOK
            </span>
          </div>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              letterSpacing: "0.1em",
              color: "rgba(148, 163, 184, 0.65)",
            }}
          >
            {frame < CUES.act2Start
              ? "01 CONTEXT"
              : frame < CUES.act3Start
              ? "02 OBJECTIVE"
              : "03 ARCHITECTURE"}
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: 2,
            backgroundColor: "rgba(255,255,255,0.09)",
            borderRadius: 2,
            overflow: "hidden",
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
      </div>

      {/* Act 1 clean editorial headline (no clutter) */}
      {act1HeaderOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 282,
            left: SAFE.left,
            width: SAFE.contentWidth,
            textAlign: "center",
            opacity: act1HeaderOpacity,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              letterSpacing: "0.24em",
              color: COLORS.cyan,
              marginBottom: 10,
            }}
          >
            SAME TOKEN · #4821
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "#F8FAFC",
              textShadow: "0 4px 24px rgba(0,0,0,0.85)",
            }}
          >
            同一个词，两种命运
          </div>
        </div>
      )}

      {/* Act 3 Metallic Hero Title floating above the 3D Glass Sanctuary */}
      {frame >= CUES.act3Start && (
        <div
          style={{
            position: "absolute",
            top: 295,
            left: SAFE.left,
            width: SAFE.contentWidth,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 21,
              letterSpacing: "0.28em",
              color: COLORS.cyan,
              marginBottom: 14,
              opacity: act3KickerOpacity,
            }}
          >
            THE HEART OF MODERN AI
          </div>

          <div
            style={{
              display: "inline-block",
              opacity: boom,
              transform: `scale(${interpolate(boom, [0, 1], [0.85, 1])}) translateY(${interpolate(
                boom,
                [0, 1],
                [22, 0]
              )}px)`,
            }}
          >
            <div
              style={{
                fontSize: 116,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                lineHeight: 1.06,
                background: `linear-gradient(110deg, #E0F2FE 0%, #FFFFFF ${Math.max(
                  0,
                  shimmerPct - 18
                )}%, #7DD3FC ${Math.min(100, Math.max(0, shimmerPct))}%, #38BDF8 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: `drop-shadow(0 0 ${22 + boom * 24}px rgba(56,189,248,0.48))`,
              }}
            >
              Transformer
            </div>
          </div>

          <div
            style={{
              marginTop: 14,
              fontFamily: FONTS.mono,
              fontSize: 20,
              letterSpacing: "0.18em",
              color: "rgba(203, 213, 225, 0.78)",
              opacity: boom * 0.9,
            }}
          >
            ATTENTION IS ALL YOU NEED · 2017 → NOW
          </div>
        </div>
      )}

      {/* Act 3 clean floating architectural legend positioned cleanly above 3D tower */}
      {frame >= CUES.transformerBoom - 10 && (
        <div
          style={{
            position: "absolute",
            top: 528,
            left: SAFE.left,
            width: SAFE.contentWidth,
            textAlign: "center",
            opacity: boom * 0.88,
            fontFamily: FONTS.mono,
            fontSize: 19,
            letterSpacing: "0.14em",
            color: "#94A3B8",
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
          }}
        >
          <span>01 EMBEDDING</span>
          <span style={{ color: COLORS.cyan, margin: "0 14px" }}>→</span>
          <span style={{ color: "#E2E8F0" }}>02 ATTENTION</span>
          <span style={{ color: COLORS.purple, margin: "0 14px" }}>→</span>
          <span>03 FFN</span>
          <span style={{ color: COLORS.emerald, margin: "0 14px" }}>→</span>
          <span>04 SOFTMAX</span>
        </div>
      )}

      {/* Clean Borderless Cinema Subtitle (NO heavy black pill box!) */}
      {activeSub && (
        <div
          style={{
            position: "absolute",
            top: 1435,
            left: SAFE.left,
            width: SAFE.contentWidth,
            textAlign: "center",
            opacity: subEnter * subFadeOut,
            transform: `translateY(${interpolate(subEnter, [0, 1], [10, 0])}px)`,
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: "0.04em",
            color: "#FFFFFF",
            textShadow:
              "0 3px 14px rgba(0,0,0,0.98), 0 0 4px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,1)",
            lineHeight: 1.35,
          }}
        >
          {renderHighlighted()}
        </div>
      )}
    </AbsoluteFill>
  );
};
