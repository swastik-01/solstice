"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface SolsticeWaterSceneProps {
  solarPhase: number; // 0 (dawn) .. 1 (dusk)
  orbitEnabled: boolean;
  reducedMotion: boolean;
  onContextLost: () => void;
}

const WATER_VERT = `
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += sin(uv.x * 16.0 + uTime * 1.4) * 0.015 + cos(uv.y * 12.0 - uTime * 1.1) * 0.015;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const WATER_FRAG = `
  uniform float uTime;
  uniform vec3 uSunColor;
  varying vec2 vUv;
  void main() {
    float c1 = sin(vUv.x * 26.0 + uTime * 1.3) * cos(vUv.y * 24.0 - uTime * 0.9);
    float c2 = sin((vUv.x + vUv.y) * 30.0 - uTime * 1.7);
    float caustic = smoothstep(0.45, 0.92, abs(c1 * 0.55 + c2 * 0.45));
    vec3 baseSea = vec3(0.11, 0.31, 0.34);
    vec3 highlight = mix(vec3(0.24, 0.52, 0.50), uSunColor, 0.45);
    vec3 col = mix(baseSea, highlight, caustic * 0.58);
    gl_FragColor = vec4(col, 0.94);
  }
`;

function CourtyardEnvironment() {
  const gl = useThree((s) => s.gl);
  const [envTex, setEnvTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color("#ECE3D3");

    const topGeo = new THREE.PlaneGeometry(16, 16);
    const topMat = new THREE.MeshBasicMaterial({ color: "#FFFDF6", side: THREE.DoubleSide });
    const topCard = new THREE.Mesh(topGeo, topMat);
    topCard.position.set(0, 7, 0);
    topCard.rotation.x = Math.PI / 2;
    envScene.add(topCard);

    const target = pmrem.fromScene(envScene, 0.05);
    const raf = requestAnimationFrame(() => setEnvTex(target.texture));

    return () => {
      cancelAnimationFrame(raf);
      setEnvTex(null);
      target.dispose();
      topGeo.dispose();
      topMat.dispose();
      pmrem.dispose();
    };
  }, [gl]);

  return envTex ? <primitive object={envTex} attach="environment" /> : null;
}

function CourtyardAssembly({
  solarPhase,
  orbitEnabled,
  reducedMotion,
}: {
  solarPhase: number;
  orbitEnabled: boolean;
  reducedMotion: boolean;
}) {
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const { camera, size } = useThree();
  const camTarget = useRef(new THREE.Vector3(5.6, 2.7, 7.6));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSunColor: { value: new THREE.Color("#FFE0AF") },
    }),
    []
  );

  useFrame((_, delta) => {
    const dt = reducedMotion ? 0 : delta;
    const damp = Math.min(1, delta * 4);

    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value += dt;
      const dawn = new THREE.Color("#F5DFD6");
      const noon = new THREE.Color("#FFFDF5");
      const golden = new THREE.Color("#FFB870");
      const nextTint =
        solarPhase < 0.5
          ? dawn.lerp(noon, solarPhase * 2)
          : noon.lerp(golden, (solarPhase - 0.5) * 2);
      shaderRef.current.uniforms.uSunColor.value.lerp(nextTint, damp);
    }

    if (sunLightRef.current) {
      const azimuth = THREE.MathUtils.lerp(-1.2, 1.35, solarPhase);
      const elev = Math.sin(THREE.MathUtils.lerp(0.35, Math.PI - 0.35, solarPhase)) * 6.5;
      sunLightRef.current.position.lerp(
        new THREE.Vector3(Math.sin(azimuth) * 8, Math.max(1.8, elev), Math.cos(azimuth) * 6),
        damp
      );
    }

    if (!orbitEnabled) {
      const mScale = size.width < 600 ? 1.35 : 1.0;
      camTarget.current.set(5.4 * mScale, 2.7 * mScale, 7.4 * mScale);
      camera.position.lerp(camTarget.current, damp);
      camera.lookAt(0, 0.5, 0);
    }
  });

  return (
    <>
      <directionalLight ref={sunLightRef} position={[-5, 6, 4]} intensity={2.2} color="#FFDFB0" />
      <group position={[0, -0.5, 0]}>
        {/* Travertine Terrace Plinth */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[6.4, 0.24, 4.4]} />
          <meshStandardMaterial color="#EAE1D1" roughness={0.78} />
        </mesh>

        {/* GLSL Rippling Caustic Infinity Basin */}
        <mesh position={[-0.6, 0.175, 0.3]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.4, 2.8, 32, 32]} />
          <shaderMaterial
            ref={shaderRef}
            vertexShader={WATER_VERT}
            fragmentShader={WATER_FRAG}
            uniforms={uniforms}
            transparent
          />
        </mesh>

        {/* Colonnade Piers & Canopy Beam */}
        {[-2.4, -0.8, 0.8, 2.4].map((x, idx) => (
          <mesh key={idx} position={[x, 1.15, -1.6]}>
            <boxGeometry args={[0.26, 2.1, 0.28]} />
            <meshStandardMaterial color="#E5DBC9" roughness={0.76} />
          </mesh>
        ))}
        <mesh position={[0, 2.25, -1.6]}>
          <boxGeometry args={[5.4, 0.22, 0.45]} />
          <meshStandardMaterial color="#E5DBC9" roughness={0.74} />
        </mesh>

        {/* Minimalist Timber Louver Shade Pergola */}
        {[-2.1, -1.4, -0.7, 0, 0.7, 1.4, 2.1].map((lx, idx) => (
          <mesh key={idx} position={[lx, 2.18, -0.55]}>
            <boxGeometry args={[0.06, 0.08, 2.1]} />
            <meshStandardMaterial color="#7C634A" roughness={0.68} />
          </mesh>
        ))}

        {/* Deep Cypress Foliage Monoliths */}
        {[
          { x: -2.6, z: -0.9, h: 2.3 },
          { x: 2.5, z: 0.9, h: 1.9 },
          { x: 2.2, z: -1.1, h: 2.5 },
        ].map((c, idx) => (
          <group key={idx} position={[c.x, 0.12, c.z]}>
            <mesh position={[0, c.h * 0.55, 0]}>
              <coneGeometry args={[0.32, c.h, 16]} />
              <meshStandardMaterial color="#21382B" roughness={0.86} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}

export default function SolsticeWaterScene(props: SolsticeWaterSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [5.4, 2.7, 7.4], fov: 33, near: 0.1, far: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
          props.onContextLost();
        });
      }}
    >
      <CourtyardEnvironment />
      <ambientLight intensity={0.65} color="#FAF3E6" />
      <hemisphereLight args={["#FFFDF7", "#3D4F40", 0.55]} />

      <CourtyardAssembly
        solarPhase={props.solarPhase}
        orbitEnabled={props.orbitEnabled}
        reducedMotion={props.reducedMotion}
      />

      {props.orbitEnabled && (
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={4.5}
          maxDistance={12.0}
          maxPolarAngle={Math.PI * 0.48}
          enableDamping
          dampingFactor={0.07}
        />
      )}
    </Canvas>
  );
}
