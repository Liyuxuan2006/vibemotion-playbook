export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 60,
  durationInFrames: 1200, // 20.00s exact
} as const;

// Douyin 9:16 Safe Area boundaries (1080x1920)
// Optically centered horizontally with generous padding so right-side UI never covers key text
export const SAFE = {
  top: 190,
  bottom: 1520, // leave >= 400px for Douyin caption/controls
  left: 72,
  right: 1008,
  centerX: 540,
  contentWidth: 936,
} as const;

export const COLORS = {
  bg: "#07080C",
  bgElevated: "#0D1017",
  glass: "rgba(255, 255, 255, 0.045)",
  glassStrong: "rgba(255, 255, 255, 0.075)",
  border: "rgba(255, 255, 255, 0.11)",
  borderBright: "rgba(255, 255, 255, 0.22)",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  textMuted: "#64748B",
  cyan: "#38BDF8",
  cyanGlow: "rgba(56, 189, 248, 0.35)",
  orange: "#FB923C",
  orangeGlow: "rgba(251, 146, 60, 0.35)",
  purple: "#A855F7",
  purpleGlow: "rgba(168, 85, 247, 0.32)",
  emerald: "#10B981",
  amber: "#F59E0B",
} as const;

export const FONTS = {
  sans: '"PingFang SC", "Microsoft YaHei UI", "Segoe UI", system-ui, -apple-system, sans-serif',
  mono: '"JetBrains Mono", "Cascadia Code", "Consolas", monospace',
} as const;
