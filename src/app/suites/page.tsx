import type { Metadata } from "next";
import { SuitesCollectionSection } from "@/components/sections/SuitesCollectionSection";

export const metadata: Metadata = {
  title: "Suites & Coastal Villas",
  description:
    "Architectural coastal suites, heated saltwater pools, and travertine courtyard residences at Cala Solis.",
};

export default function SuitesPage() {
  return (
    <div className="bg-pine pt-16 text-linen">
      <SuitesCollectionSection />
    </div>
  );
}
