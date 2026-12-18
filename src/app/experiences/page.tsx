import type { Metadata } from "next";
import { SanctuaryExploreSection } from "@/components/sections/SanctuaryExploreSection";
import { ReservationSection } from "@/components/sections/ReservationSection";

export const metadata: Metadata = {
  title: "Experiences & Peninsula Estate",
  description:
    "Explore solar light rhythms, thermal salt baths, botanical foraging, and estate pathways across Cala Solis.",
};

export default function ExperiencesPage() {
  return (
    <div className="bg-linen pt-16 text-espresso">
      <SanctuaryExploreSection />
      <ReservationSection />
    </div>
  );
}
