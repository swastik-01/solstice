"use client";

import { Component, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import type { EstateLocationNode } from "@/types/hospitality";
import { useWebGLSupport } from "@/hooks/useDeviceCapabilities";
import { SolsticeWaterFallback } from "./SolsticeWaterFallback";

const SolsticeWaterScene = dynamic(() => import("./SolsticeWaterScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-sand font-mono text-[10px] uppercase tracking-[0.22em] text-clay">
      LOADING SANCTUARY SOLAR COURTYARD // WEBGL
    </div>
  ),
});

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

class WebGLErrorBoundary extends Component<BoundaryProps, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface SolsticeWaterStageProps {
  solarPhase: number;
  orbitEnabled: boolean;
  force2DMap: boolean;
  reducedMotion: boolean;
  zones: EstateLocationNode[];
  selectedZoneId: string;
  onSelectZone: (id: string) => void;
}

export function SolsticeWaterStage({
  solarPhase,
  orbitEnabled,
  force2DMap,
  reducedMotion,
  zones,
  selectedZoneId,
  onSelectZone,
}: SolsticeWaterStageProps) {
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  const fallback = (
    <SolsticeWaterFallback
      zones={zones}
      selectedZoneId={selectedZoneId}
      onSelectZone={onSelectZone}
    />
  );

  if (force2DMap || !webglSupported || contextLost) {
    return fallback;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <SolsticeWaterScene
        solarPhase={solarPhase}
        orbitEnabled={orbitEnabled}
        reducedMotion={reducedMotion}
        onContextLost={() => setContextLost(true)}
      />
    </WebGLErrorBoundary>
  );
}
