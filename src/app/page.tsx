import { SolsticeOpeningSection } from "@/components/sections/SolsticeOpeningSection";
import { SanctuaryExploreSection } from "@/components/sections/SanctuaryExploreSection";
import { SuitesCollectionSection } from "@/components/sections/SuitesCollectionSection";
import { ReservationSection } from "@/components/sections/ReservationSection";

export default function HomePage() {
  return (
    <>
      <SolsticeOpeningSection />
      <SanctuaryExploreSection />
      <SuitesCollectionSection />
      <ReservationSection />
    </>
  );
}
