"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { SANCTUARY_SUITES } from "@/data/solstice";

interface ReservationContextValue {
  selectedSuiteId: string;
  setSelectedSuiteId: (id: string) => void;
  nights: number;
  setNights: (n: number) => void;
  guests: number;
  setGuests: (g: number) => void;
  selectedRitualIds: string[];
  toggleRitual: (id: string) => void;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [selectedSuiteId, setSelectedSuiteId] = useState(SANCTUARY_SUITES[0].id);
  const [nights, setNights] = useState(4);
  const [guests, setGuests] = useState(2);
  const [selectedRitualIds, setSelectedRitualIds] = useState<string[]>([
    "thermal-ritual",
  ]);

  const toggleRitual = useCallback((id: string) => {
    setSelectedRitualIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  return (
    <ReservationContext.Provider
      value={{
        selectedSuiteId,
        setSelectedSuiteId,
        nights,
        setNights,
        guests,
        setGuests,
        selectedRitualIds,
        toggleRitual,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx) {
    throw new Error("useReservation must be used inside ReservationProvider");
  }
  return ctx;
}
