"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { SANCTUARY_SUITES } from "@/data/solstice";
import type { SuiteCategory } from "@/types/hospitality";
import { useReservation } from "@/context/ReservationContext";

const CATEGORIES: ("All" | SuiteCategory)[] = [
  "All",
  "Cliffside",
  "Courtyard",
  "Residence",
];

export function SuitesCollectionSection() {
  const [filter, setFilter] = useState<"All" | SuiteCategory>("All");
  const { selectedSuiteId, setSelectedSuiteId } = useReservation();

  const visibleSuites = SANCTUARY_SUITES.filter(
    (s) => filter === "All" || s.category === filter
  );

  return (
    <section
      id="suites"
      className="scroll-mt-16 bg-pine px-5 py-20 text-linen sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-linen/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass">
              Chapter 03 · Suites & Coastal Villas
            </div>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-linen sm:text-5xl">
              Rest shaped by{" "}
              <span className="italic text-sand">timber and sea breeze.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  filter === cat
                    ? "border-brass bg-brass font-semibold text-espresso"
                    : "border-linen/25 text-linen/80 hover:border-linen/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          {visibleSuites.map((suite, idx) => {
            const isSelected = selectedSuiteId === suite.id;
            return (
              <article
                key={suite.id}
                className={`flex flex-col overflow-hidden rounded-sm border bg-[#19281F] transition-colors ${
                  isSelected ? "border-brass" : "border-linen/15"
                } ${idx % 2 === 1 ? "md:translate-y-8" : ""}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-linen/15">
                  <Image
                    src={suite.image}
                    alt={suite.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="eager"
                    className="object-cover"
                  />
                  <div className="absolute left-4 top-4 rounded-sm bg-pine/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                    {suite.code} · {suite.category}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-3xl font-normal text-linen">
                        {suite.name}
                      </h3>
                      <span className="font-mono text-sm text-brass tabular-nums">
                        ${suite.nightlyUsd.toLocaleString("en-US")}/nt
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-linen/75">
                      {suite.narrative}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-linen/15 pt-4">
                    <div className="grid grid-cols-2 gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-linen/70">
                      <div>Area: {suite.areaSqm} m²</div>
                      <div>{suite.orientation}</div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs italic text-sand">
                        {suite.poolSpec}
                      </span>
                      <a
                        href="#reserve"
                        onClick={() => setSelectedSuiteId(suite.id)}
                        className={`inline-flex items-center gap-1.5 border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                          isSelected
                            ? "border-brass bg-brass font-semibold text-espresso"
                            : "border-linen/30 text-linen hover:border-brass hover:text-brass"
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                        <span>
                          {isSelected ? "Selected for Stay" : "Reserve Suite"}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
