import Link from "next/link";

export function SolsticeFooter() {
  return (
    <footer className="bg-pine px-5 py-16 text-linen sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 border-b border-linen/15 pb-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="font-serif text-3xl font-normal tracking-[0.12em] text-linen">
            SOLSTICE
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-linen/75">
            Thirty-four limestone suites, subterranean saltwater thermal baths,
            and coastal pine coves set along the Serra headland.
          </p>
          <p className="mt-4 border-l border-brass pl-3 font-mono text-[10px] uppercase tracking-[0.18em] text-linen/65">
            Portfolio Concept Notice · SOLSTICE & Cala Solis Estate are
            original conceptual hospitality studies created for design showcase.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass">
            Navigation
          </div>
          <ul className="mt-4 space-y-2.5 font-mono text-xs uppercase tracking-[0.14em] text-linen/80">
            <li>
              <Link href="/" className="hover:text-brass">
                Sanctuary Story
              </Link>
            </li>
            <li>
              <Link href="/suites" className="hover:text-brass">
                Suites & Residences
              </Link>
            </li>
            <li>
              <Link href="/experiences" className="hover:text-brass">
                Rituals & Estate Map
              </Link>
            </li>
            <li>
              <Link href="/reserve" className="hover:text-brass">
                Concierge Booking
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-brass">
            Peninsula Coordinates
          </div>
          <ul className="mt-4 space-y-2 font-mono text-xs text-linen/75">
            <li>39.7412° N, 2.6348° E · CALA SOLIS (CONCEPT)</li>
            <li>SEASON · APRIL 15 — NOVEMBER 10</li>
            <li>DIRECT SEA TRANSFER · PALMA BAY</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-[1440px] flex-col justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-linen/55 sm:flex-row">
        <span>SOLSTICE · SANCTUARY & THERMAL RETREAT</span>
        <span>DISCOVER A WORLD BEYOND THE ORDINARY</span>
      </div>
    </footer>
  );
}
