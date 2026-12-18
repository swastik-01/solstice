"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDownRight, Sun } from "lucide-react";
import { SANCTUARY_MOODS } from "@/data/solstice";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";

export function SolsticeOpeningSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [moodIndex, setMoodIndex] = useState(0);

  const activeMood = SANCTUARY_MOODS[moodIndex];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".sol-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="sanctuary-opening"
      ref={sectionRef}
      className="relative flex min-h-[86vh] flex-col justify-end overflow-hidden bg-pine pt-24 text-linen"
    >
      {/* Preloaded Cross-Fading Atmospheric Destination Plates */}
      {SANCTUARY_MOODS.map((mood, idx) => (
        <div
          key={mood.id}
          aria-hidden={idx !== moodIndex}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === moodIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={mood.image}
            alt={mood.title}
            fill
            sizes="100vw"
            priority={idx === 0}
            loading="eager"
            className="object-cover"
          />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-pine/95 via-pine/55 to-espresso/30" />

      {/* Editorial Storytelling Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-28 sm:px-8 lg:px-12 lg:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="sol-reveal font-mono text-[10px] uppercase tracking-[0.26em] text-[#E6CE9E]">
              {activeMood.timeLabel} · MEDITERRANEAN COASTAL SANCTUARY
            </div>
            <h1 className="sol-reveal mt-4 font-serif text-5xl font-normal leading-[0.98] tracking-tight text-linen sm:text-7xl lg:text-[5.15rem]">
              Discover a world{" "}
              <span className="block italic text-sand">
                beyond the ordinary.
              </span>
            </h1>
            <p className="sol-reveal mt-5 max-w-xl text-sm leading-relaxed text-linen/85 sm:text-base">
              {activeMood.subtitle}
            </p>
          </div>

          <div className="sol-reveal lg:col-span-4 lg:justify-self-end">
            <div className="rounded-sm border border-linen/20 bg-pine/82 p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-brass">
                <Sun className="h-3.5 w-3.5" />
                <span>ATMOSPHERIC SCENE TRANSITIONS</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {SANCTUARY_MOODS.map((mood, idx) => {
                  const selected = idx === moodIndex;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => setMoodIndex(idx)}
                      aria-pressed={selected}
                      className={`border px-3 py-2 text-left font-mono text-[9px] uppercase tracking-[0.16em] transition-colors ${
                        selected
                          ? "border-brass bg-brass text-espresso font-semibold"
                          : "border-linen/20 text-linen/85 hover:border-linen/50"
                      }`}
                    >
                      {mood.timeLabel.split("·")[1]?.trim() ?? mood.timeLabel}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-linen/15 pt-4">
                <a
                  href="#reserve"
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-linen px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso transition-colors hover:bg-brass"
                >
                  <span>Check Dates</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/suites"
                  className="inline-flex items-center justify-center border border-linen/30 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-linen hover:border-brass hover:text-brass"
                >
                  Suites
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
