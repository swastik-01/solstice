"use client";

import { useState } from "react";
import Image from "next/image";
import { Compass, Map, Sun } from "lucide-react";
import { ESTATE_ZONES } from "@/data/solstice";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";
import { SolsticeWaterStage } from "@/components/three/SolsticeWaterStage";

export function SanctuaryExploreSection() {
  const reducedMotion = usePrefersReducedMotion();
  const [selectedZoneId, setSelectedZoneId] = useState(ESTATE_ZONES[0].id);
  const [solarPhase, setSolarPhase] = useState(0.72);
  const [orbitEnabled, setOrbitEnabled] = useState(false);
  const [force2DMap, setForce2DMap] = useState(false);

  const selectedZone =
    ESTATE_ZONES.find((z) => z.id === selectedZoneId) ?? ESTATE_ZONES[0];

  const solarHour = (() => {
    const mins = Math.round(6 * 60 + 15 + solarPhase * (14 * 60));
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  })();

  return (
    <section
      id="sanctuary"
      className="scroll-mt-16 border-b border-espresso/12 bg-linen px-5 py-20 text-espresso sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-espresso/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-olive">
              Chapter 02 · Solar Courtyard & Peninsula Atlas
            </div>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-espresso sm:text-5xl">
              Explore Cala Solis by{" "}
              <span className="italic text-olive">sunlight and elevation.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-clay">
            Slide solar azimuth across our 3D limestone colonnade basin or toggle
            to the interactive coastal estate contour map to trace walking paths.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive 3D Caustic Courtyard OR 2D Estate Map (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative h-[400px] w-full overflow-hidden rounded-sm border border-espresso/15 bg-sand sm:h-[460px] lg:h-[500px]">
              <SolsticeWaterStage
                solarPhase={solarPhase}
                orbitEnabled={orbitEnabled}
                force2DMap={force2DMap}
                reducedMotion={reducedMotion}
                zones={ESTATE_ZONES}
                selectedZoneId={selectedZoneId}
                onSelectZone={setSelectedZoneId}
              />

              {!force2DMap && (
                <div className="pointer-events-none absolute left-4 top-4 rounded-sm border border-espresso/15 bg-linen/92 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-espresso tabular-nums">
                  SOLAR STUDY · {solarHour} HRS · CAUSTIC SHADER
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-espresso/15 bg-sand/70 p-3 sm:px-4">
              <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                <Sun className="h-4 w-4 shrink-0 text-brass" />
                <input
                  id="solstice-solar-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={solarPhase}
                  aria-label="Solar Elevation Hour"
                  onChange={(e) => setSolarPhase(Number(e.target.value))}
                  className="w-full accent-[#3F5D47]"
                />
                <span className="font-mono text-[10px] uppercase text-espresso tabular-nums">
                  {solarHour}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setOrbitEnabled((v) => !v)}
                  aria-pressed={orbitEnabled}
                  className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    orbitEnabled
                      ? "border-pine bg-pine text-linen"
                      : "border-espresso/20 bg-linen text-espresso hover:border-pine"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>{orbitEnabled ? "Orbit On" : "360° Orbit"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setForce2DMap((v) => !v)}
                  aria-pressed={force2DMap}
                  className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    force2DMap
                      ? "border-olive bg-olive text-linen"
                      : "border-espresso/20 bg-linen text-clay hover:text-espresso"
                  }`}
                >
                  <Map className="h-3.5 w-3.5" />
                  <span>
                    {force2DMap ? "3D Sun Study" : "Interactive Estate Map"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Peninsula Location Selector + Plate Card (5 cols) */}
          <div className="flex flex-col justify-between rounded-sm border border-espresso/15 bg-sand/55 p-6 lg:col-span-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
                PENINSULA ZONES · 52 HECTARES
              </div>
              <div className="mt-3 space-y-2">
                {ESTATE_ZONES.map((zone) => {
                  const selected = zone.id === selectedZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZoneId(zone.id)}
                      aria-pressed={selected}
                      className={`flex w-full items-center justify-between rounded-sm border px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? "border-pine bg-pine text-linen"
                          : "border-espresso/15 bg-linen text-espresso hover:border-olive"
                      }`}
                    >
                      <span className="text-xs font-medium">{zone.name}</span>
                      <span
                        className={`font-mono text-[9px] uppercase tracking-[0.16em] ${
                          selected ? "text-brass" : "text-clay"
                        }`}
                      >
                        {zone.code} · {zone.elevation}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-sm border border-espresso/15 bg-linen">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={selectedZone.image}
                  alt={selectedZone.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  loading="eager"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-olive">
                  {selectedZone.elevation} · {selectedZone.walkTime}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-clay">
                  {selectedZone.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
