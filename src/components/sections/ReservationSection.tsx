"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Minus, Plus } from "lucide-react";
import { SANCTUARY_RITUALS, SANCTUARY_SUITES } from "@/data/solstice";
import { useReservation } from "@/context/ReservationContext";

export function ReservationSection() {
  const {
    selectedSuiteId,
    setSelectedSuiteId,
    nights,
    setNights,
    guests,
    setGuests,
    selectedRitualIds,
    toggleRitual,
  } = useReservation();

  const [arrivalDate, setArrivalDate] = useState("2027-06-14");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [folioCode, setFolioCode] = useState<string | null>(null);

  const selectedSuite =
    SANCTUARY_SUITES.find((s) => s.id === selectedSuiteId) ??
    SANCTUARY_SUITES[0];

  const ritualsTotal = SANCTUARY_RITUALS.filter((r) =>
    selectedRitualIds.includes(r.id)
  ).reduce((acc, r) => acc + r.priceUsd, 0);

  const staySubtotal = selectedSuite.nightlyUsd * nights + ritualsTotal;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!guestName.trim() || guestName.trim().length < 2) {
      setErrorMsg("Please enter the primary guest name.");
      return;
    }
    if (!guestEmail.includes("@") || !guestEmail.includes(".")) {
      setErrorMsg("Please provide a valid confirmation email.");
      return;
    }
    setFolioCode(
      `SLS-${400 + ((guestName.length * 43 + nights * 17) % 599)}`
    );
  };

  return (
    <section
      id="reserve"
      className="scroll-mt-16 bg-sand px-5 py-20 text-espresso sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-espresso/15 pb-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-olive">
            Chapter 04 · Sanctuary Rituals & Reservation Journey
          </div>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-espresso sm:text-5xl">
            Curate your season{" "}
            <span className="italic text-olive">by the Mediterranean cove.</span>
          </h2>
        </div>

        {/* Experience Ritual Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SANCTUARY_RITUALS.map((ritual) => {
            const added = selectedRitualIds.includes(ritual.id);
            return (
              <div
                key={ritual.id}
                className="flex flex-col overflow-hidden rounded-sm border border-espresso/15 bg-linen"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={ritual.image}
                    alt={ritual.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="eager"
                    className="object-cover"
                  />
                  <div className="absolute left-3 top-3 rounded-sm bg-linen/92 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-espresso">
                    {ritual.code} · {ritual.duration}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-espresso">
                      {ritual.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-clay">
                      {ritual.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-espresso/12 pt-4">
                    <span className="font-mono text-xs text-olive tabular-nums">
                      +${ritual.priceUsd}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleRitual(ritual.id)}
                      aria-pressed={added}
                      className={`border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                        added
                          ? "border-pine bg-pine text-linen"
                          : "border-espresso/25 text-espresso hover:border-pine"
                      }`}
                    >
                      {added ? "Included in Stay" : "+ Add Ritual"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Seamless Private Residence Booking Engine */}
        <div className="mt-14 grid grid-cols-1 gap-8 rounded-sm border border-espresso/15 bg-linen p-6 sm:p-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-olive">
                RESIDENCE SELECTION
              </div>
              <div className="mt-3 space-y-2">
                {SANCTUARY_SUITES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSuiteId(s.id)}
                    aria-pressed={s.id === selectedSuite.id}
                    className={`flex w-full items-center justify-between rounded-sm border px-4 py-3 text-left transition-colors ${
                      s.id === selectedSuite.id
                        ? "border-pine bg-pine text-linen"
                        : "border-espresso/15 bg-sand/50 text-espresso hover:border-olive"
                    }`}
                  >
                    <span className="font-serif text-lg">{s.name}</span>
                    <span className="font-mono text-xs tabular-nums">
                      ${s.nightlyUsd}/nt
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-espresso/12 pt-5">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-clay">
                  NIGHTS
                </span>
                <div className="mt-2 flex items-center justify-between border border-espresso/20 px-3 py-2">
                  <button
                    type="button"
                    onClick={() => setNights(Math.max(2, nights - 1))}
                    aria-label="Decrease Nights"
                    className="text-espresso hover:text-olive"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono text-sm font-semibold tabular-nums">
                    {nights}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNights(Math.min(14, nights + 1))}
                    aria-label="Increase Nights"
                    className="text-espresso hover:text-olive"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-clay">
                  GUESTS
                </span>
                <div className="mt-2 flex items-center justify-between border border-espresso/20 px-3 py-2">
                  <button
                    type="button"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    aria-label="Decrease Guests"
                    className="text-espresso hover:text-olive"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono text-sm font-semibold tabular-nums">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests(Math.min(4, guests + 1))}
                    aria-label="Increase Guests"
                    className="text-espresso hover:text-olive"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Guest Form & Folio Confirmation */}
          <div className="lg:col-span-7">
            {folioCode ? (
              <div className="space-y-5 rounded-sm border border-olive/40 bg-sand/60 p-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pine text-linen">
                    <Check className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
                      ITINERARY FOLIO LOGGED
                    </div>
                    <div className="font-serif text-3xl text-espresso">
                      Folio {folioCode}
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-clay">
                  We look forward to welcoming{" "}
                  <strong className="text-espresso">{guestName}</strong> (
                  {guestEmail}) to{" "}
                  <strong className="text-espresso">{selectedSuite.name}</strong>{" "}
                  on {arrivalDate} for {nights} nights ({guests} guests).
                  Illustrative estate estimate:{" "}
                  <strong className="text-olive">
                    ${staySubtotal.toLocaleString("en-US")}
                  </strong>
                  . This is an interactive portfolio demonstration.
                </p>

                <button
                  type="button"
                  onClick={() => setFolioCode(null)}
                  className="border border-pine px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-pine hover:bg-pine hover:text-linen"
                >
                  Modify Itinerary Preferences
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-espresso/12 pb-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-olive">
                      SANCTUARY ITINERARY ESTIMATE
                    </div>
                    <div className="mt-1 font-serif text-2xl text-espresso">
                      {selectedSuite.name} · {nights} Nights
                    </div>
                  </div>
                  <div className="font-serif text-3xl text-pine tabular-nums">
                    ${staySubtotal.toLocaleString("en-US")}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="solstice-date"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-clay"
                    >
                      Arrival Date
                    </label>
                    <input
                      id="solstice-date"
                      type="date"
                      value={arrivalDate}
                      onChange={(e) => setArrivalDate(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-espresso/20 bg-sand/40 px-3.5 py-2.5 text-sm text-espresso focus:border-pine focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="solstice-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-clay"
                    >
                      Primary Guest Name
                    </label>
                    <input
                      id="solstice-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Clara Lindqvist"
                      className="mt-1.5 w-full rounded-sm border border-espresso/20 bg-sand/40 px-3.5 py-2.5 text-sm text-espresso focus:border-pine focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="solstice-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-clay"
                    >
                      Concierge Email
                    </label>
                    <input
                      id="solstice-email"
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="clara@northstudio.se"
                      className="mt-1.5 w-full rounded-sm border border-espresso/20 bg-sand/40 px-3.5 py-2.5 text-sm text-espresso focus:border-pine focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-sm border border-brass bg-brass/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-espresso"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full border border-pine bg-pine py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-linen transition-colors hover:border-olive hover:bg-olive"
                >
                  Confirm Concierge Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
