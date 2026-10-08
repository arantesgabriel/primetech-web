export type ProjectType =
  "residential" | "rural" | "commercial" | "industrial" | "condominium";

export type EstimateRange = { low: number; high: number };
export type SolarSimulationInput = {
  projectType: ProjectType;
  location: { postalCode: string };
  monthlyBill: number;
  monthlyConsumption?: number;
};
export type SavingsProjectionPoint = {
  year: number;
  accumulatedSavings: EstimateRange;
};
export type SolarSimulationAssumptions = {
  tariff: EstimateRange;
  specificYield: EstimateRange;
  generationCoverage: number;
  directUse: Record<ProjectType, number>;
  exportCredit: EstimateRange;
  nonOffsettableBillShare: EstimateRange;
  minimumResidualBill: number;
  annualDegradation: number;
};

export type SolarSimulationResult = {
  input: SolarSimulationInput;
  estimatedMonthlySavings: EstimateRange;
  estimatedAnnualSavings: EstimateRange;
  estimatedCapacityKwp: EstimateRange;
  projections: SavingsProjectionPoint[];
  assumptions: SolarSimulationAssumptions;
  disclaimer: string;
};
