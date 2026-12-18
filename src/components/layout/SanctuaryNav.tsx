"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const LINKS = [
  { label: "Sanctuary", href: "/" },
  { label: "Suites & Villas", href: "/suites" },
  { label: "Experiences", href: "/experiences" },
  { label: "Concierge", href: "/reserve" },
];

export function SanctuaryNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-espresso/10 bg-linen/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="flex flex-col leading-none"
            aria-label="SOLSTICE Coastal Sanctuary Home"
          >
            <span className="font-serif text-2xl font-medium tracking-[0.14em] text-espresso">
              SOLSTICE
            </span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] text-clay">
              Cala Solis Peninsula · Mallorca
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {LINKS.map((item) => {
              const active = item.href === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-mono text-[10px] uppercase tracking-[0.22em] transition-colors ${
                    active
                      ? "font-semibold text-olive"
                      : "text-clay hover:text-espresso"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#reserve"
              className="hidden rounded-full border border-pine bg-pine px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-linen transition-colors hover:border-olive hover:bg-olive sm:inline-flex"
            >
              Reserve Stay
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="solstice-mobile-drawer"
              aria-label={open ? "Close Menu" : "Open Menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-espresso/20 text-espresso md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="solstice-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-pine px-6 pb-10 pt-24 text-linen md:hidden"
          >
            <nav className="flex flex-col divide-y divide-linen/15 border-t border-linen/15">
              {LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-5 font-serif text-3xl italic tracking-wide text-linen hover:text-brass"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#reserve"
                onClick={() => setOpen(false)}
                className="py-5 font-serif text-3xl text-brass"
              >
                Begin Reservation
              </Link>
            </nav>

            <div className="border-t border-linen/15 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-linen/70">
              SOLSTICE · CONCEPTUAL DESTINATION HOSPITALITY PORTFOLIO
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
