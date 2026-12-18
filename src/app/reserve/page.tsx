import type { Metadata } from "next";
import { ReservationSection } from "@/components/sections/ReservationSection";

export const metadata: Metadata = {
  title: "Concierge Reservations",
  description:
    "Configure arrival dates, suite preferences, thermal rituals, and stay itineraries for SOLSTICE.",
};

export default function ReservePage() {
  return (
    <div className="bg-sand pt-16 text-espresso">
      <ReservationSection />
    </div>
  );
}
