import * as THREE from "three";

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function createFloorGridTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 1024);
  ctx.fillStyle = "#0B0D12";
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle architectural tile lines
  ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
  ctx.lineWidth = 1.5;
  const step = 128;
  for (let i = 0; i <= 1024; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 1024);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(1024, i);
    ctx.stroke();
  }

  // Fine crosshairs at intersections
  ctx.fillStyle = "rgba(186, 230, 253, 0.16)";
  for (let x = 0; x <= 1024; x += step) {
    for (let y = 0; y <= 1024; y += step) {
      ctx.fillRect(x - 2, y - 2, 4, 4);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 10);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export interface PromptBoardState {
  label: string;
  badge: string;
  prefix: string;
  suffix: string;
  answer: string;
  accentHex: string;
  popped: boolean;
  popScale: number;
  pulsePhase: number;
}

export function drawPromptBoardCanvas(
  canvas: HTMLCanvasElement,
  state: PromptBoardState
) {
  const ctx = canvas.getContext("2d")!;
  const W = canvas.width;
  const H = canvas.height;

  // Matte museum obsidian slab surface
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, "#141821");
  bgGrad.addColorStop(0.55, "#0F121A");
  bgGrad.addColorStop(1, "#0B0D13");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle top studio spotlight falloff
  const spotGrad = ctx.createRadialGradient(W * 0.5, -60, 20, W * 0.5, 80, W * 0.65);
  spotGrad.addColorStop(0, state.popped ? `${state.accentHex}30` : "rgba(255,255,255,0.08)");
  spotGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = spotGrad;
  ctx.fillRect(0, 0, W, H);

  // Crisp coordinate micro-grid inside the board (like Manshi matte board)
  ctx.strokeStyle = "rgba(255,255,255,0.035)";
  ctx.lineWidth = 1;
  for (let x = 64; x < W; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 64; y < H; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Top luminous accent bar
  const topLine = ctx.createLinearGradient(80, 0, W - 80, 0);
  topLine.addColorStop(0, "rgba(255,255,255,0)");
  topLine.addColorStop(0.5, state.popped ? state.accentHex : "rgba(255,255,255,0.45)");
  topLine.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = topLine;
  ctx.fillRect(80, 2, W - 160, 4);

  // Header row: Label + Semantic Badge
  ctx.font = '600 28px "Consolas", "Segoe UI", monospace';
  ctx.fillStyle = "#94A3B8";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(state.label, 64, 78);

  if (state.popped) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, state.popScale);
    const badgeW = 248;
    const badgeH = 50;
    const bx = W - 64 - badgeW;
    const by = 53;
    roundRect(ctx, bx, by, badgeW, badgeH, 25);
    ctx.fillStyle = `${state.accentHex}28`;
    ctx.fill();
    ctx.strokeStyle = `${state.accentHex}AA`;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '700 24px "Consolas", "Microsoft YaHei UI", sans-serif';
    ctx.fillStyle = state.accentHex;
    ctx.textAlign = "center";
    ctx.fillText(state.badge, bx + badgeW / 2, by + badgeH / 2 + 1);
    ctx.restore();
  }

  // Main sentence line centered vertically
  const midY = H * 0.56;
  ctx.font = '600 50px "Microsoft YaHei UI", "PingFang SC", sans-serif';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  // Prefix
  ctx.fillStyle = "#CBD5E1";
  ctx.fillText(state.prefix, 60, midY);
  const prefixW = ctx.measureText(state.prefix).width;

  // Highlighted "苹果" Token Capsule
  const tokX = 60 + prefixW + 16;
  const tokW = 148;
  const tokH = 84;
  roundRect(ctx, tokX, midY - tokH / 2, tokW, tokH, 18);
  ctx.fillStyle = state.popped ? `${state.accentHex}30` : "rgba(255,255,255,0.08)";
  ctx.fill();
  ctx.strokeStyle = state.popped ? state.accentHex : "rgba(255,255,255,0.34)";
  ctx.lineWidth = state.popped ? 3.5 : 2;
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.font = '700 48px "Microsoft YaHei UI", "PingFang SC", sans-serif';
  ctx.fillText("苹果", tokX + tokW / 2, midY + 2);

  // Suffix
  const sufX = tokX + tokW + 14;
  ctx.fillStyle = "#CBD5E1";
  ctx.textAlign = "left";
  ctx.font = '600 48px "Microsoft YaHei UI", "PingFang SC", sans-serif';
  ctx.fillText(state.suffix, sufX, midY);

  // Prediction Slot on the far right
  const slotW = 122;
  const slotH = 104;
  const slotX = W - 64 - slotW;
  const slotY = midY - slotH / 2;

  ctx.save();
  const s = state.popped ? 0.85 + 0.15 * state.popScale : 1;
  ctx.translate(slotX + slotW / 2, slotY + slotH / 2);
  ctx.scale(s, s);
  roundRect(ctx, -slotW / 2, -slotH / 2, slotW, slotH, 22);
  if (state.popped) {
    const g = ctx.createLinearGradient(-slotW / 2, -slotH / 2, slotW / 2, slotH / 2);
    g.addColorStop(0, `${state.accentHex}66`);
    g.addColorStop(1, `${state.accentHex}22`);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = state.accentHex;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.shadowColor = state.accentHex;
    ctx.shadowBlur = 24;
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '800 66px "Microsoft YaHei UI", "PingFang SC", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(state.answer, 0, 3);
  } else {
    ctx.fillStyle = "rgba(255,255,255,0.03)";
    ctx.fill();
    ctx.setLineDash([10, 8]);
    ctx.strokeStyle = "rgba(255,255,255,0.3)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = `rgba(148,163,184,${0.45 + 0.4 * Math.sin(state.pulsePhase)})`;
    ctx.font = '700 52px "Consolas", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("?", 0, 2);
  }
  ctx.restore();

  // Bottom footer telemetry line
  ctx.font = '500 22px "Consolas", monospace';
  ctx.fillStyle = "rgba(148, 163, 184, 0.55)";
  ctx.textAlign = "left";
  ctx.fillText("TOKEN_ID: #4821   |   D_MODEL: 4096", 64, H - 56);

  // Subtle diagonal optical screen reflection (Manshi macro glare feel)
  const glare = ctx.createLinearGradient(0, 0, W * 0.65, H * 0.85);
  glare.addColorStop(0, "rgba(255,255,255,0.045)");
  glare.addColorStop(0.35, "rgba(255,255,255,0.012)");
  glare.addColorStop(0.55, "rgba(255,255,255,0)");
  ctx.fillStyle = glare;
  ctx.fillRect(0, 0, W, H);
}

export function createCapabilitySlateTexture(
  icon: string,
  title: string,
  sub: string,
  accentHex: string
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 240);
  const bg = ctx.createLinearGradient(0, 0, 512, 240);
  bg.addColorStop(0, "#151A25");
  bg.addColorStop(1, "#0B0E15");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 240);

  // Accent left edge glow
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 8, 240);

  // Icon box
  roundRect(ctx, 40, 62, 116, 116, 26);
  ctx.fillStyle = `${accentHex}24`;
  ctx.fill();
  ctx.strokeStyle = `${accentHex}88`;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = accentHex;
  ctx.font = '700 48px "Consolas", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(icon, 98, 122);

  // Title & subtitle
  ctx.textAlign = "left";
  ctx.fillStyle = "#F8FAFC";
  ctx.font = '700 54px "Microsoft YaHei UI", "PingFang SC", sans-serif';
  ctx.fillText(title, 184, 102);

  ctx.fillStyle = "#94A3B8";
  ctx.font = '600 24px "Consolas", monospace';
  ctx.fillText(sub, 186, 158);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}

export function drawCoreScreenCanvas(
  canvas: HTMLCanvasElement,
  tokenCount: number,
  barProgress: number
) {
  const ctx = canvas.getContext("2d")!;
  const W = canvas.width;
  const H = canvas.height;

  // Warm-cool high-craft matte LCD display surface (Manshi 01:27 screen feel)
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#111726");
  bg.addColorStop(0.5, "#0B0F1A");
  bg.addColorStop(1, "#090C14");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle LCD lens glare spot on top-left (macro camera feel)
  const glare = ctx.createRadialGradient(W * 0.22, H * 0.24, 10, W * 0.22, H * 0.24, W * 0.45);
  glare.addColorStop(0, "rgba(224, 242, 254, 0.11)");
  glare.addColorStop(0.5, "rgba(56, 189, 248, 0.03)");
  glare.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glare;
  ctx.fillRect(0, 0, W, H);

  // Kicker
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '600 26px "Consolas", monospace';
  ctx.fillStyle = "#38BDF8";
  ctx.fillText("THE ONLY CORE OBJECTIVE", W / 2, 92);

  // Hero Headline
  ctx.font = '800 84px "Microsoft YaHei UI", "PingFang SC", sans-serif';
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText("预测下一个字", W / 2, 182);

  ctx.font = '600 28px "Consolas", monospace';
  ctx.fillStyle = "#94A3B8";
  ctx.fillText("NEXT TOKEN PREDICTION", W / 2, 250);

  // Token sequence row
  const tokens = ["刚", "升级", "了", "苹果", "感觉", "有点"];
  const startX = 64;
  let curX = startX;
  const rowY = 358;
  tokens.forEach((tok, idx) => {
    const shown = tokenCount >= idx + 0.3;
    const tw = tok.length > 1 ? 114 : 78;
    roundRect(ctx, curX, rowY - 36, tw, 72, 16);
    ctx.fillStyle = shown ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.025)";
    ctx.fill();
    ctx.strokeStyle = shown ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.06)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = shown ? "#F8FAFC" : "rgba(148,163,184,0.25)";
    ctx.font = '600 36px "Microsoft YaHei UI", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(tok, curX + tw / 2, rowY + 2);
    curX += tw + 14;
  });

  // Arrow + predicted token
  ctx.fillStyle = "#38BDF8";
  ctx.font = '700 34px "Consolas", monospace';
  ctx.textAlign = "center";
  ctx.fillText("→", curX + 18, rowY);
  curX += 46;

  const predShown = tokenCount >= tokens.length;
  roundRect(ctx, curX, rowY - 38, 174, 76, 18);
  ctx.fillStyle = predShown ? "rgba(56, 189, 248, 0.25)" : "rgba(56, 189, 248, 0.06)";
  ctx.fill();
  ctx.strokeStyle = predShown ? "#38BDF8" : "rgba(56, 189, 248, 0.25)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = predShown ? "#FFFFFF" : "rgba(255,255,255,0.3)";
  ctx.font = '800 40px "Microsoft YaHei UI", sans-serif';
  ctx.fillText("卡", curX + 46, rowY + 2);
  ctx.fillStyle = "#38BDF8";
  ctx.font = '700 24px "Consolas", monospace';
  ctx.fillText("46.2%", curX + 124, rowY + 4);

  // Softmax Probability Distribution Section
  ctx.strokeStyle = "rgba(255,255,255,0.09)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(64, 444);
  ctx.lineTo(W - 64, 444);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = '600 22px "Consolas", monospace';
  ctx.fillStyle = "#64748B";
  ctx.fillText("VOCABULARY PROBABILITY DISTRIBUTION", 64, 488);
  ctx.textAlign = "right";
  ctx.fillStyle = "#38BDF8";
  ctx.fillText("SOFTMAX OUTPUT", W - 64, 488);

  const rows = [
    { label: "卡", pct: 46.2, color: "#38BDF8", bright: true },
    { label: "烫", pct: 31.8, color: "#A855F7", bright: false },
    { label: "甜", pct: 0.4, color: "#475569", bright: false },
  ];

  rows.forEach((r, i) => {
    const ry = 556 + i * 74;
    ctx.textAlign = "center";
    ctx.font = '700 38px "Microsoft YaHei UI", sans-serif';
    ctx.fillStyle = r.bright ? "#FFFFFF" : "#94A3B8";
    ctx.fillText(r.label, 96, ry);

    const barX = 148;
    const barMaxW = W - 340;
    const barH = 30;
    roundRect(ctx, barX, ry - barH / 2, barMaxW, barH, 15);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fill();

    const fillW = Math.max(14, (r.pct / 54) * barMaxW * Math.min(1, Math.max(0, barProgress - i * 0.12)));
    roundRect(ctx, barX, ry - barH / 2, fillW, barH, 15);
    ctx.fillStyle = r.color;
    ctx.fill();

    ctx.textAlign = "right";
    ctx.font = '700 28px "Consolas", monospace';
    ctx.fillStyle = r.bright ? "#38BDF8" : "#64748B";
    ctx.fillText(`${r.pct.toFixed(1)}%`, W - 64, ry + 1);
  });
}

export function createChipLayerTexture(
  id: string,
  title: string,
  sub: string,
  accentHex: string
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = "rgba(10, 14, 24, 0.84)";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle circuit border
  roundRect(ctx, 18, 18, 476, 476, 36);
  ctx.strokeStyle = `${accentHex}CC`;
  ctx.lineWidth = 4;
  ctx.stroke();

  if (id === "01") {
    // Embedding coordinate dots
    for (let x = 64; x <= 448; x += 48) {
      for (let y = 64; y <= 448; y += 48) {
        ctx.fillStyle = "rgba(203, 213, 225, 0.35)";
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (id === "02") {
    // Glowing Attention Arcs
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(86, 340);
    ctx.quadraticCurveTo(256, 70, 426, 340);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(140, 355);
    ctx.quadraticCurveTo(280, 150, 390, 345);
    ctx.stroke();

    [86, 426].forEach((cx) => {
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(cx, 340, 14, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (id === "03") {
    // FFN Neural Grid nodes
    for (let c = 0; c < 5; c++) {
      for (let r = 0; r < 4; r++) {
        const active = (c + r) % 2 === 0;
        ctx.fillStyle = active ? accentHex : "rgba(255,255,255,0.16)";
        ctx.beginPath();
        ctx.arc(96 + c * 80, 110 + r * 86, active ? 13 : 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    // Softmax concentric target ring
    roundRect(ctx, 84, 84, 344, 344, 36);
    ctx.strokeStyle = `${accentHex}AA`;
    ctx.lineWidth = 6;
    ctx.stroke();
    roundRect(ctx, 148, 148, 216, 216, 26);
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Subtle corner label etched onto glass
  ctx.fillStyle = accentHex;
  ctx.font = '700 26px "Consolas", monospace';
  ctx.textAlign = "left";
  ctx.fillText(`${id} · ${title}`, 44, 452);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return tex;
}
