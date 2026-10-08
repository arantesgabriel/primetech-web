"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { ProjectType } from "./journey-data";

import type { SolarSimulationResult } from "@/modules/solar-simulator/domain/simulate-solar-savings";

type Journey = {
  projectType: ProjectType | null;
  monthlyBill: number | null;
  postalCode: string;
  monthlyConsumption: number | null;
  simulation: SolarSimulationResult | null;
};

const JourneyContext = createContext<{
  journey: Journey;
  updateJourney: (patch: Partial<Journey>) => void;
} | null>(null);

export function SolarJourneyProvider({ children }: { children: ReactNode }) {
  const [journey, setJourney] = useState<Journey>({
    projectType: null,
    monthlyBill: null,
    postalCode: "",
    monthlyConsumption: null,
    simulation: null,
  });
  const updateJourney = useCallback((patch: Partial<Journey>) => {
    setJourney((current) => {
      const changed = (
        [
          "projectType",
          "monthlyBill",
          "postalCode",
          "monthlyConsumption",
        ] as const
      ).some((key) => key in patch && patch[key] !== current[key]);
      return { ...current, ...(changed ? { simulation: null } : {}), ...patch };
    });
  }, []);
  return (
    <JourneyContext.Provider
      value={{
        journey,
        updateJourney,
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
}

export function useSolarJourney() {
  const context = useContext(JourneyContext);
  if (!context) throw new Error("SolarJourneyProvider is required");
  return context;
}
