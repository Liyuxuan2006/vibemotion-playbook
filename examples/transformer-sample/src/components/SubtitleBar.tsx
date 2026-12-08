import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SUBTITLES, VO_OFFSET_SEC } from "../data/timeline";
import { COLORS, FONTS, SAFE } from "../theme";

export const SubtitleBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps - VO_OFFSET_SEC;

  const active = SUBTITLES.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec
  );

  if (!active) return null;

  const localFrame = Math.max(0, Math.round((currentSec - active.startSec) * fps));
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 22, stiffness: 260, mass: 0.7 },
  });

  const fadeOut = interpolate(
    currentSec,
    [active.endSec - 0.14, active.endSec],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Split text to highlight target keywords cleanly
  const renderHighlighted = () => {
    const highlights = active.highlights ?? [];
    if (highlights.length === 0) return active.text;

    let segments: Array<{ text: string; color?: string }> = [{ text: active.text }];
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
            fontWeight: 700,
            textShadow: `0 0 22px ${seg.color}66`,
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
    <div
      style={{
        position: "absolute",
        top: 1418,
        left: SAFE.left,
        width: SAFE.contentWidth,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 40,
        opacity: enter * fadeOut,
        transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`,
      }}
    >
      <div
        style={{
          padding: "16px 32px",
          borderRadius: 20,
          background: "rgba(9, 11, 18, 0.72)",
          border: `1px solid ${COLORS.border}`,
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.55)",
          fontFamily: FONTS.sans,
          fontSize: 44,
          fontWeight: 600,
          letterSpacing: "0.03em",
          color: COLORS.textPrimary,
          textAlign: "center",
          lineHeight: 1.35,
        }}
      >
        {renderHighlighted()}
      </div>
    </div>
  );
};
