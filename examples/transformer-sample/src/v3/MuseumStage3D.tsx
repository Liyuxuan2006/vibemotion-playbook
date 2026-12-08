import React, { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CUES } from "../data/timeline";
import {
  createCapabilitySlateTexture,
  createChipLayerTexture,
  createFloorGridTexture,
  drawCoreScreenCanvas,
  drawPromptBoardCanvas,
} from "./textures";

// Calibrated for 9:16 vertical aspect (0.5625) at vertical fov=44deg:
// Visible width at distance d is ~0.4545 * d -> d ~ 11.5 gives W ~ 5.23 with clean museum margins.
const CameraRig: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  let px = 0;
  let py = 1.8;
  let pz = 12.2;
  let lx = 0;
  let ly = 1.45;
  let lz = 0;

  if (frame < CUES.act2Start - 16) {
    const t = interpolate(frame, [0, CUES.act2Start - 16], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const focusA = interpolate(frame, [CUES.cuiPop - 18, CUES.cuiPop + 20], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    const focusB = interpolate(frame, [CUES.kaPop - 18, CUES.kaPop + 22], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });

    px = interpolate(t, [0, 1], [-1.6, 0.55]) + focusA * -0.25 + focusB * 0.35;
    py = 1.75 + focusA * 0.35 - focusB * 0.55;
    pz = interpolate(t, [0, 1], [12.4, 11.1]);

    lx = 0;
    ly = 1.48 + focusA * 0.28 - focusB * 0.58;
    lz = 0;
  } else if (frame < CUES.act3Start - 16) {
    // Smooth fly-through from Zone 1 (z=0) into Zone 2 (z=-16)
    const fly12 = interpolate(frame, [CUES.act2Start - 16, CUES.act2Start + 26], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    const macroDrift = interpolate(frame, [CUES.predictReveal - 12, CUES.act3Start - 16], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });

    px = interpolate(fly12, [0, 1], [0.65, -1.15]) + macroDrift * 1.65;
    py = interpolate(fly12, [0, 1], [1.55, 2.35]) - macroDrift * 0.25;
    pz = interpolate(fly12, [0, 1], [11.1, -4.1]) - macroDrift * 0.65;

    lx = 0;
    ly = interpolate(fly12, [0, 1], [1.18, 1.9]);
    lz = interpolate(fly12, [0, 1], [0, -16]);
  } else {
    // Fly from Zone 2 (z=-16) into Zone 3 (z=-34): High angled cinematic orbit over 3D Glass Sanctuary
    const fly23 = interpolate(frame, [CUES.act3Start - 16, CUES.act3Start + 36], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    const orbitT = interpolate(frame, [CUES.act3Start + 18, 1200], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const angle = interpolate(orbitT, [0, 1], [-0.45, 0.34]);
    const radius = interpolate(orbitT, [0, 1], [11.8, 10.9]);

    const targetPx = Math.sin(angle) * radius;
    const targetPz = -34 + Math.cos(angle) * radius;
    const targetPy = interpolate(orbitT, [0, 1], [6.2, 5.5]);

    px = interpolate(fly23, [0, 1], [0.5, targetPx]);
    py = interpolate(fly23, [0, 1], [2.1, targetPy]);
    pz = interpolate(fly23, [0, 1], [-4.75, targetPz]);

    lx = 0;
    ly = interpolate(fly23, [0, 1], [1.9, 2.35]);
    lz = interpolate(fly23, [0, 1], [-16, -34]);
  }

  camera.position.set(px, py, pz);
  camera.lookAt(lx, ly, lz);
  camera.updateProjectionMatrix();
  return null;
};

const MatteDisplayBoard: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  width: number;
  height: number;
  texture: THREE.CanvasTexture;
  accentColor: string;
  lit: boolean;
}> = ({ position, rotation = [0, 0, 0], width, height, texture, accentColor, lit }) => {
  const depth = 0.16;
  return (
    <group position={position} rotation={rotation}>
      {/* Thick anodized matte metal frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width + 0.16, height + 0.16, depth]} />
        <meshStandardMaterial color="#171C28" roughness={0.38} metalness={0.82} />
      </mesh>

      {/* Luminous slim trim */}
      <mesh position={[0, 0, depth / 2 + 0.003]}>
        <planeGeometry args={[width + 0.045, height + 0.045]} />
        <meshBasicMaterial
          color={lit ? accentColor : "#334155"}
          transparent
          opacity={lit ? 0.88 : 0.38}
        />
      </mesh>

      {/* Crisp CanvasTexture front face */}
      <mesh position={[0, 0, depth / 2 + 0.008]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.5}
          metalness={0.12}
          emissive="#FFFFFF"
          emissiveMap={texture}
          emissiveIntensity={lit ? 0.74 : 0.5}
        />
      </mesh>

      {/* Museum pedestal plinth */}
      <mesh position={[0, -height / 2 - 0.15, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[width * 0.76, 0.16, 0.62]} />
        <meshStandardMaterial color="#0C0F16" roughness={0.62} metalness={0.6} />
      </mesh>
    </group>
  );
};

// ZONE 1 (z = 0): Twin 3D Matte Boards cleanly framed with breathing margins + 3D spatial bridge
const Zone1TwinBoards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { canvasA, texA, canvasB, texB } = useMemo(() => {
    const cA = document.createElement("canvas");
    cA.width = 1024;
    cA.height = 420;
    const tA = new THREE.CanvasTexture(cA);
    tA.colorSpace = THREE.SRGBColorSpace;
    tA.anisotropy = 16;

    const cB = document.createElement("canvas");
    cB.width = 1024;
    cB.height = 420;
    const tB = new THREE.CanvasTexture(cB);
    tB.colorSpace = THREE.SRGBColorSpace;
    tB.anisotropy = 16;

    return { canvasA: cA, texA: tA, canvasB: cB, texB: tB };
  }, []);

  const popA = spring({
    frame: Math.max(0, frame - CUES.cuiPop),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.75 },
  });
  const popB = spring({
    frame: Math.max(0, frame - CUES.kaPop),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.75 },
  });

  drawPromptBoardCanvas(canvasA, {
    label: "PROMPT A · 语境一",
    badge: "FRUIT · 水果",
    prefix: "刚咬了一口",
    suffix: "，感觉有点",
    answer: "脆",
    accentHex: "#FB923C",
    popped: frame >= CUES.cuiPop,
    popScale: popA,
    pulsePhase: frame / 9,
  });
  texA.needsUpdate = true;

  drawPromptBoardCanvas(canvasB, {
    label: "PROMPT B · 语境二",
    badge: "DEVICE · 手机",
    prefix: "刚升级了",
    suffix: "，感觉有点",
    answer: "卡",
    accentHex: "#38BDF8",
    popped: frame >= CUES.kaPop,
    popScale: popB,
    pulsePhase: frame / 9 + 1.5,
  });
  texB.needsUpdate = true;

  // 3D glowing spatial arc connecting "苹果" on Board A (top) to "苹果" on Board B (bottom)
  const { tubeGeo, curve } = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.36, 1.98, -0.1),
      new THREE.Vector3(-0.98, 1.32, 0.88),
      new THREE.Vector3(-0.46, 0.62, 0.25),
    ]);
    return { tubeGeo: new THREE.TubeGeometry(c, 48, 0.026, 10, false), curve: c };
  }, []);

  const enterA = spring({ frame, fps, config: { damping: 20, stiffness: 150 } });
  const enterB = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 20, stiffness: 150 },
  });

  const beadT = (frame * 0.015) % 1;
  const beadPos = curve.getPointAt(beadT);

  const isPopA = frame >= CUES.cuiPop;
  const isPopB = frame >= CUES.kaPop;

  return (
    <group position={[0, 0, 0]}>
      <pointLight
        position={[-0.6, 4.4, 3.0]}
        color="#FB923C"
        intensity={isPopA ? 22 : 6}
        distance={14}
      />
      <pointLight
        position={[0.6, 1.2, 3.0]}
        color="#38BDF8"
        intensity={isPopB ? 26 : 7}
        distance={14}
      />

      {/* Board A */}
      <group
        position={[-0.08, interpolate(enterA, [0, 1], [1.2, 2.38]), -0.25]}
        rotation={[0.04, 0.1, 0]}
      >
        <MatteDisplayBoard
          position={[0, 0, 0]}
          width={4.25}
          height={1.74}
          texture={texA}
          accentColor="#FB923C"
          lit={isPopA}
        />
      </group>

      {/* Board B */}
      <group
        position={[0.08, interpolate(enterB, [0, 1], [-0.9, 0.22]), 0.15]}
        rotation={[-0.04, -0.09, 0]}
      >
        <MatteDisplayBoard
          position={[0, 0, 0]}
          width={4.25}
          height={1.74}
          texture={texB}
          accentColor="#38BDF8"
          lit={isPopB}
        />
      </group>

      {/* 3D Spatial Luminous Bridge Arc */}
      <mesh geometry={tubeGeo}>
        <meshBasicMaterial
          color={isPopB ? "#38BDF8" : isPopA ? "#FB923C" : "#94A3B8"}
          transparent
          opacity={0.8}
        />
      </mesh>
      <mesh position={[beadPos.x, beadPos.y, beadPos.z]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
};

// ZONE 2 (z = -16): Orbiting 3D Capability Slates -> Macro-Lit Physical Core LCD Screen
const Zone2CollapseCore: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slates = useMemo(
    () => [
      {
        tex: createCapabilitySlateTexture("</>", "写代码", "CODE GEN", "#38BDF8"),
        xBase: -1.18,
        yBase: 3.15,
        zBase: 0.25,
        cue: CUES.codeChip - 10,
      },
      {
        tex: createCapabilitySlateTexture("Σ", "逻辑推理", "REASONING", "#A855F7"),
        xBase: 1.18,
        yBase: 2.38,
        zBase: -0.25,
        cue: CUES.reasonChip - 8,
      },
      {
        tex: createCapabilitySlateTexture("✦", "长文写作", "WRITING", "#F59E0B"),
        xBase: -1.12,
        yBase: 1.38,
        zBase: -0.15,
        cue: CUES.codeChip + 10,
      },
      {
        tex: createCapabilitySlateTexture("⌘", "多模态理解", "MULTIMODAL", "#10B981"),
        xBase: 1.12,
        yBase: 0.62,
        zBase: 0.35,
        cue: CUES.reasonChip + 8,
      },
    ],
    []
  );

  const { coreCanvas, coreTex } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 760;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 16;
    return { coreCanvas: c, coreTex: t };
  }, []);

  const collapseT = interpolate(
    frame,
    [CUES.collapseStart, CUES.predictReveal - 4],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const coreSpring = spring({
    frame: Math.max(0, frame - CUES.predictReveal + 6),
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.9 },
  });

  const shockT = interpolate(
    frame,
    [CUES.predictReveal - 6, CUES.predictReveal + 34],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tokenProgress = interpolate(
    frame,
    [CUES.predictReveal + 6, CUES.predictReveal + 54],
    [0, 7],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const barProgress = interpolate(
    frame,
    [CUES.predictReveal + 8, CUES.predictReveal + 52],
    [0, 1.3],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  drawCoreScreenCanvas(coreCanvas, tokenProgress, barProgress);
  coreTex.needsUpdate = true;

  return (
    <group position={[0, 0, -16]}>
      <pointLight position={[0, 4.8, 3.6]} color="#38BDF8" intensity={22} distance={16} />
      <pointLight position={[-2.6, 2.2, 2.4]} color="#A855F7" intensity={12} distance={12} />

      {/* 4 Crisp 3D Capability Slates cleanly framed within 9:16 width */}
      {collapseT < 0.99 &&
        slates.map((s, idx) => {
          const enter = spring({
            frame: Math.max(0, frame - s.cue),
            fps,
            config: { damping: 16, stiffness: 180 },
          });
          const floatY = Math.sin(frame / 20 + idx * 1.5) * 0.08 * (1 - collapseT);
          const x = interpolate(collapseT, [0, 1], [s.xBase, 0]);
          const y = interpolate(collapseT, [0, 1], [s.yBase, 1.95]) + floatY;
          const z = interpolate(collapseT, [0, 1], [s.zBase, 0]);
          const sc = enter * interpolate(collapseT, [0, 0.85, 1], [1, 0.4, 0.001]);

          return (
            <group
              key={idx}
              position={[x, y, z]}
              rotation={[0.04, -x * 0.16, 0]}
              scale={[sc, sc, sc]}
            >
              <mesh castShadow>
                <boxGeometry args={[2.05, 0.94, 0.14]} />
                <meshStandardMaterial color="#141A26" roughness={0.38} metalness={0.78} />
              </mesh>
              <mesh position={[0, 0, 0.075]}>
                <planeGeometry args={[1.98, 0.88]} />
                <meshStandardMaterial
                  map={s.tex}
                  emissive="#FFFFFF"
                  emissiveMap={s.tex}
                  emissiveIntensity={0.7}
                  roughness={0.45}
                />
              </mesh>
            </group>
          );
        })}

      {/* 3D Torus Shockwave Ring on Collapse Impact */}
      {shockT > 0 && shockT < 1 && (
        <mesh
          position={[0, 1.95, 0.25]}
          rotation={[Math.PI * 0.36, 0.18, 0]}
          scale={[
            interpolate(shockT, [0, 1], [0.25, 3.8]),
            interpolate(shockT, [0, 1], [0.25, 3.8]),
            1,
          ]}
        >
          <torusGeometry args={[1, 0.025, 12, 64]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={interpolate(shockT, [0, 0.18, 1], [0, 0.9, 0])}
          />
        </mesh>
      )}

      {/* Angled Physical Core LCD Monolith cleanly framed inside viewport */}
      {frame >= CUES.predictReveal - 8 && (
        <group
          position={[0, interpolate(coreSpring, [0, 1], [-1.5, 1.9]), 0]}
          rotation={[-0.06, -0.06, 0]}
          scale={[
            interpolate(coreSpring, [0, 1], [0.74, 1]),
            interpolate(coreSpring, [0, 1], [0.74, 1]),
            1,
          ]}
        >
          <MatteDisplayBoard
            position={[0, 0, 0]}
            width={4.25}
            height={3.15}
            texture={coreTex}
            accentColor="#38BDF8"
            lit
          />
        </group>
      )}
    </group>
  );
};

// ZONE 3 (z = -34): Elevated 3D Glass Transformer Sanctuary + Contained Laser Core + Distant Gallery
const Zone3Sanctuary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const layerConfigs = useMemo(
    () => [
      {
        id: "01",
        name: "EMBEDDING",
        sub: "高维向量空间",
        color: "#94A3B8",
        y: 0.45,
        delay: 0,
        tex: createChipLayerTexture("01", "EMBEDDING", "高维向量空间", "#94A3B8"),
      },
      {
        id: "02",
        name: "ATTENTION",
        sub: "Q / K / V 路由",
        color: "#38BDF8",
        y: 1.25,
        delay: 8,
        tex: createChipLayerTexture("02", "ATTENTION", "Q / K / V 路由", "#38BDF8"),
      },
      {
        id: "03",
        name: "FFN",
        sub: "前馈知识网络",
        color: "#A855F7",
        y: 2.05,
        delay: 16,
        tex: createChipLayerTexture("03", "FFN", "前馈知识网络", "#A855F7"),
      },
      {
        id: "04",
        name: "SOFTMAX",
        sub: "词表概率输出",
        color: "#10B981",
        y: 2.85,
        delay: 24,
        tex: createChipLayerTexture("04", "SOFTMAX", "词表概率输出", "#10B981"),
      },
    ],
    []
  );

  const boom = spring({
    frame: Math.max(0, frame - CUES.transformerBoom),
    fps,
    config: { damping: 16, stiffness: 150, mass: 1.0 },
  });

  const beamScaleY = interpolate(
    frame,
    [CUES.transformerBoom - 6, CUES.transformerBoom + 26],
    [0.001, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const rippleT = interpolate(
    frame,
    [CUES.transformerBoom, CUES.transformerBoom + 58],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const pulseY = ((frame - CUES.act3Start) * 0.08) % 3.1;
  const spinY = interpolate(frame, [CUES.act3Start, 1200], [0.55, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <group position={[0, 0, -34]}>
      <pointLight position={[0, 5.5, 2.5]} color="#38BDF8" intensity={20 + boom * 24} distance={20} />
      <pointLight position={[3.0, 2.2, 2.5]} color="#A855F7" intensity={12 + boom * 10} distance={16} />

      {/* Circular architectural plinth */}
      <mesh position={[0, -0.34, 0]} receiveShadow>
        <cylinderGeometry args={[2.05, 2.28, 0.2, 48]} />
        <meshStandardMaterial color="#0D111B" roughness={0.48} metalness={0.72} />
      </mesh>
      <mesh position={[0, -0.23, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.98, 2.06, 64]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.45 + boom * 0.45} />
      </mesh>

      {/* Expanding ground light ripple */}
      {rippleT > 0 && rippleT < 1 && (
        <mesh position={[0, -0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[
              interpolate(rippleT, [0, 1], [1.7, 5.6]),
              interpolate(rippleT, [0, 1], [1.84, 5.72]),
              64,
            ]}
          />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={interpolate(rippleT, [0, 0.15, 1], [0, 0.72, 0])}
          />
        </mesh>
      )}

      {/* 4 Stacked Physical 3D Glass Chip Slabs */}
      <group rotation={[0, spinY, 0]}>
        {layerConfigs.map((layer, idx) => {
          const s = spring({
            frame: Math.max(0, frame - (CUES.heartAssemble - 34 + layer.delay)),
            fps,
            config: { damping: 18, stiffness: 140 },
          });
          const yPos = interpolate(s, [0, 1], [-0.4, layer.y]) + Math.sin(frame / 26 + idx) * 0.035;

          return (
            <group key={layer.id} position={[0, yPos, 0]} scale={[s, s, s]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[2.15, 0.085, 2.15]} />
                <meshPhysicalMaterial
                  color="#0F172A"
                  roughness={0.22}
                  metalness={0.28}
                  transparent
                  opacity={0.78}
                  emissive={layer.color}
                  emissiveIntensity={frame >= CUES.transformerBoom ? 0.24 : 0.08}
                />
              </mesh>

              <mesh position={[0, 0.046, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[2.08, 2.08]} />
                <meshBasicMaterial map={layer.tex} transparent opacity={0.96} />
              </mesh>

              <lineSegments>
                <edgesGeometry args={[new THREE.BoxGeometry(2.16, 0.09, 2.16)]} />
                <lineBasicMaterial color={layer.color} transparent opacity={0.88} />
              </lineSegments>
            </group>
          );
        })}
      </group>

      {/* Contained sleek energy core piercing ONLY through the 4 chip layers (never collides with top title!) */}
      {frame >= CUES.transformerBoom - 6 && (
        <group position={[0, -0.2, 0]}>
          <mesh position={[0, 1.75 * beamScaleY, 0]} scale={[1, beamScaleY, 1]}>
            <cylinderGeometry args={[0.028, 0.028, 3.5, 16]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={0.95} />
          </mesh>
          <mesh position={[0, 1.75 * beamScaleY, 0]} scale={[1, beamScaleY, 1]}>
            <cylinderGeometry args={[0.12, 0.08, 3.5, 24]} />
            <meshBasicMaterial
              color="#38BDF8"
              transparent
              opacity={0.26}
              depthWrite={false}
            />
          </mesh>
          {/* Refined luminous star-point crown at top of the stack */}
          <mesh position={[0, 3.5 * beamScaleY, 0]} scale={[boom, boom, boom]}>
            <sphereGeometry args={[0.075, 20, 20]} />
            <meshBasicMaterial color="#E0F2FE" transparent opacity={0.92} />
          </mesh>
        </group>
      )}

      {/* Rising data packet traveling up through the stack */}
      <mesh position={[0, 0.1 + pulseY, 0]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial color="#BAE6FD" />
      </mesh>

      {/* Distant museum gallery chapter boards on floor (Manshi spatial depth echo) */}
      {[-3.6, -1.9, 1.9, 3.6].map((xPos, i) => (
        <group
          key={i}
          position={[xPos, 0.45, -5.6 - Math.abs(xPos) * 0.22]}
          rotation={[0, -xPos * 0.09, 0]}
        >
          <mesh>
            <boxGeometry args={[1.35, 1.1, 0.08]} />
            <meshStandardMaterial
              color="#111726"
              roughness={0.62}
              metalness={0.45}
              emissive="#1E293B"
              emissiveIntensity={0.45}
            />
          </mesh>
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(1.36, 1.11, 0.09)]} />
            <lineBasicMaterial color="#38BDF8" transparent opacity={0.25} />
          </lineSegments>
        </group>
      ))}
    </group>
  );
};

export const MuseumStage3D: React.FC = () => {
  const floorTex = useMemo(() => createFloorGridTexture(), []);

  useEffect(() => {
    return () => {
      floorTex.dispose();
    };
  }, [floorTex]);

  return (
    <>
      <color attach="background" args={["#06080D"]} />
      <fog attach="fog" args={["#06080D", 14, 48]} />

      <ambientLight intensity={0.48} color="#CBD5E1" />
      <directionalLight
        position={[4, 14, 10]}
        intensity={1.4}
        color="#F8FAFC"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-6, 8, -16]} intensity={0.7} color="#38BDF8" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, -18]} receiveShadow>
        <planeGeometry args={[80, 100]} />
        <meshStandardMaterial map={floorTex} roughness={0.78} metalness={0.22} />
      </mesh>

      <CameraRig />
      <Zone1TwinBoards />
      <Zone2CollapseCore />
      <Zone3Sanctuary />
    </>
  );
};
