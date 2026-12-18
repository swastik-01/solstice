"use client";

import type { EstateLocationNode } from "@/types/hospitality";

interface SolsticeWaterFallbackProps {
  zones: EstateLocationNode[];
  selectedZoneId: string;
  onSelectZone: (id: string) => void;
}

export function SolsticeWaterFallback({
  zones,
  selectedZoneId,
  onSelectZone,
}: SolsticeWaterFallbackProps) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-sand p-5 sm:p-8">
      <div className="flex items-center justify-between border-b border-espresso/15 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-clay">
        <span>2D SANCTUARY TOPOGRAPHIC PLAN · CALA SOLIS PENINSULA</span>
        <span className="text-pine">5 LOCATIONS</span>
      </div>

      <svg
        viewBox="0 0 700 380"
        className="my-auto w-full"
        aria-label="Interactive Sanctuary Peninsula Estate Map"
      >
        {/* Mediterranean Sea Coastline */}
        <path
          d="M 0 0 L 700 0 L 700 380 L 0 380 Z"
          fill="#224B53"
          fillOpacity="0.16"
        />
        {/* Coastal Limestone Peninsula */}
        <path
          d="M 95 270 Q 160 120 330 85 T 620 65 L 660 295 Q 430 315 240 290 Z"
          fill="#FAF7F0"
          stroke="#1E3127"
          strokeOpacity="0.3"
          strokeWidth="1.5"
        />
        {/* Elevation Contours */}
        <path
          d="M 185 245 Q 250 140 390 120 T 575 130 L 580 245 Q 385 265 185 245 Z"
          fill="#EDE5D6"
          stroke="#3F5D47"
          strokeOpacity="0.25"
          strokeDasharray="4 4"
        />

        {zones.map((z) => {
          const active = z.id === selectedZoneId;
          return (
            <g
              key={z.id}
              onClick={() => onSelectZone(z.id)}
              style={{ cursor: "pointer" }}
            >
              {active && (
                <circle
                  cx={z.mapX}
                  cy={z.mapY}
                  r={18}
                  fill="#B08D57"
                  fillOpacity="0.25"
                  stroke="#B08D57"
                />
              )}
              <circle
                cx={z.mapX}
                cy={z.mapY}
                r={active ? 7 : 5}
                fill={active ? "#1E3127" : "#3F5D47"}
                stroke="#FAF7F0"
                strokeWidth="1.5"
              />
              <text
                x={z.mapX + 11}
                y={z.mapY + 4}
                fontSize="10"
                fontFamily="monospace"
                fill="#1E3127"
                fontWeight={active ? "700" : "500"}
              >
                {z.code} · {z.name.split(" ")[0]}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-clay">
        SELECT ANY PENINSULA MARKER TO INSPECT ELEVATION & TRAIL TIMING
      </div>
    </div>
  );
}
