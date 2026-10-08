import type {
  EstimateRange,
  SavingsProjectionPoint,
  SolarSimulationAssumptions,
  SolarSimulationInput,
  SolarSimulationResult,
} from "./simulation.types";
export type {
  EstimateRange,
  SavingsProjectionPoint,
  SolarSimulationAssumptions,
  SolarSimulationInput,
  SolarSimulationResult,
} from "./simulation.types";

/**
 * Educational scenarios, NOT measured tariffs, a quote or a regulatory calculator.
 * BRL/kWh 0.80–1.20 and yield 110–150 kWh/kWp/month are explicit working
 * hypotheses. CEP is carried for the consultant; it does not resolve irradiance.
 * Capacity targets 85% of monthly consumption at midpoint yield (130).
 * Generation first supplies concurrent load; surplus offsets remaining demand
 * at 55–75% of assumed tariff. Direct-use fractions distinguish load profiles,
 * not equipment recommendations. These fractions require technical validation.
 * Reserve 12–25% of the bill and at least BRL 100 for non-offsettable charges;
 * this is NOT a calculation of statutory availability charges or demand tariffs.
 * ANEEL: https://www.gov.br/aneel/pt-br/assuntos/geracao-distribuida/
 * Irradiance integration: https://labren.ccst.inpe.br/atlas_2017.html
 * Projections: constant today's BRL, 0.5% annual generation degradation, no
 * tariff growth, financing, capex, maintenance, battery/inverter replacement,
 * tax forecast or discounted cash flow. They show gross bill reduction only.
 * Industrial/group A demand and local compensation rules are not modeled.
 */
export const simulationAssumptions: SolarSimulationAssumptions = {
  tariff: { low: 0.8, high: 1.2 },
  specificYield: { low: 110, high: 150 },
  generationCoverage: 0.85,
  directUse: {
    residential: 0.35,
    rural: 0.5,
    commercial: 0.65,
    industrial: 0.7,
    condominium: 0.45,
  },
  exportCredit: { low: 0.55, high: 0.75 },
  nonOffsettableBillShare: { low: 0.12, high: 0.25 },
  minimumResidualBill: 100,
  annualDegradation: 0.005,
};

export const simulationDisclaimer =
  "Estimativa inicial de redução bruta da conta, sem descontar o investimento. O resultado final depende de tarifa, consumo, localização, características do imóvel e dimensionamento técnico.";

export function simulateSolarSavings(
  input: SolarSimulationInput,
  assumptions: SolarSimulationAssumptions = simulationAssumptions,
): SolarSimulationResult {
  if (
    !/^[0-9]{8}$/.test(input.location.postalCode) ||
    /^([0-9])\1{7}$/.test(input.location.postalCode)
  )
    throw new Error("Informe um CEP com 8 dígitos.");
  if (!Object.hasOwn(assumptions.directUse, input.projectType))
    throw new Error("Escolha o tipo de projeto.");
  if (
    !Number.isFinite(input.monthlyBill) ||
    input.monthlyBill < 200 ||
    input.monthlyBill > 100000
  )
    throw new Error("Informe uma conta entre R$ 200 e R$ 100.000.");
  if (
    input.monthlyConsumption !== undefined &&
    (!Number.isFinite(input.monthlyConsumption) ||
      input.monthlyConsumption <= 0 ||
      input.monthlyConsumption > 100000)
  )
    throw new Error("Informe um consumo válido ou escolha Não sei.");

  const scenario = (optimistic: boolean) => {
    const tariff = optimistic
      ? assumptions.tariff.high
      : assumptions.tariff.low;
    const reserve = Math.max(
      assumptions.minimumResidualBill,
      input.monthlyBill *
        (optimistic
          ? assumptions.nonOffsettableBillShare.low
          : assumptions.nonOffsettableBillShare.high),
    );
    const consumption =
      input.monthlyConsumption ?? (input.monthlyBill - reserve) / tariff;
    const capacity =
      (consumption * assumptions.generationCoverage) /
      ((assumptions.specificYield.low + assumptions.specificYield.high) / 2);
    const yieldPerMonth = optimistic
      ? assumptions.specificYield.high
      : assumptions.specificYield.low;
    const credit = optimistic
      ? assumptions.exportCredit.high
      : assumptions.exportCredit.low;
    const annualSavings = (year: number) => {
      const generation =
        capacity *
        yieldPerMonth *
        (1 - assumptions.annualDegradation) ** (year - 1);
      const direct = Math.min(
        consumption,
        generation * assumptions.directUse[input.projectType],
      );
      const compensated = Math.min(
        Math.max(0, consumption - direct),
        Math.max(0, generation - direct),
      );
      return (
        Math.max(
          0,
          Math.min(
            input.monthlyBill - reserve,
            (direct + compensated * credit) * tariff,
          ),
        ) * 12
      );
    };
    return { capacity, annualSavings };
  };
  const low = scenario(false);
  const high = scenario(true);
  const range = (a: number, b: number): EstimateRange => ({
    low: Math.min(a, b),
    high: Math.max(a, b),
  });
  let totalLow = 0;
  let totalHigh = 0;
  const projections: SavingsProjectionPoint[] = [
    { year: 0, accumulatedSavings: { low: 0, high: 0 } },
  ];
  for (let year = 1; year <= 25; year++) {
    totalLow += low.annualSavings(year);
    totalHigh += high.annualSavings(year);
    projections.push({ year, accumulatedSavings: range(totalLow, totalHigh) });
  }
  return {
    input,
    estimatedMonthlySavings: range(
      low.annualSavings(1) / 12,
      high.annualSavings(1) / 12,
    ),
    estimatedAnnualSavings: range(low.annualSavings(1), high.annualSavings(1)),
    estimatedCapacityKwp: range(low.capacity, high.capacity),
    projections,
    assumptions,
    disclaimer: simulationDisclaimer,
  };
}
