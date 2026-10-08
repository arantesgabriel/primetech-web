import assert from "node:assert/strict";
import test from "node:test";
import { simulateSolarSavings } from "../src/modules/solar-simulator/domain/simulate-solar-savings.ts";
const input = {
  projectType: "residential",
  location: { postalCode: "38400000" },
  monthlyBill: 742,
};

test("projections start at zero, remain ordered and respect the bill ceiling", () => {
  for (const projectType of [
    "residential",
    "rural",
    "commercial",
    "industrial",
    "condominium",
  ]) {
    for (const monthlyBill of [200, 742, 5000, 100000]) {
      const result = simulateSolarSavings({
        ...input,
        projectType,
        monthlyBill,
      });
      assert.equal(result.projections.length, 26);
      assert.deepEqual(result.projections[0].accumulatedSavings, {
        low: 0,
        high: 0,
      });
      assert.ok(result.estimatedMonthlySavings.high <= monthlyBill - 100);
      let last = 0;
      for (const point of result.projections) {
        assert.ok(point.accumulatedSavings.low >= last);
        assert.ok(
          point.accumulatedSavings.low <= point.accumulatedSavings.high,
        );
        assert.ok(
          point.accumulatedSavings.high <= monthlyBill * 12 * point.year,
        );
        last = point.accumulatedSavings.low;
      }
    }
  }
});
test("degradation reduces annual gains instead of adding tariff inflation", () => {
  const points = simulateSolarSavings(input).projections;
  assert.ok(
    points[25].accumulatedSavings.high - points[24].accumulatedSavings.high <
      points[1].accumulatedSavings.high,
  );
});
test("measured consumption affects generation, savings stay capped", () => {
  const small = simulateSolarSavings({ ...input, monthlyConsumption: 100 });
  const large = simulateSolarSavings({ ...input, monthlyConsumption: 5000 });
  assert.ok(
    small.estimatedMonthlySavings.high < large.estimatedMonthlySavings.high,
  );
  assert.ok(large.estimatedMonthlySavings.high < input.monthlyBill);
});
test("invalid and non-finite inputs never produce projections", () => {
  for (const monthlyBill of [NaN, Infinity, -1, 0, 199, 100001])
    assert.throws(() => simulateSolarSavings({ ...input, monthlyBill }));
  for (const monthlyConsumption of [NaN, Infinity, 0, -1])
    assert.throws(() => simulateSolarSavings({ ...input, monthlyConsumption }));
  for (const postalCode of ["", "123", "aaaaaaaa", "00000000"])
    assert.throws(() =>
      simulateSolarSavings({ ...input, location: { postalCode } }),
    );
});
test("CEP never pretends to provide local tariff or irradiance data", () => {
  assert.deepEqual(
    simulateSolarSavings(input).projections,
    simulateSolarSavings({ ...input, location: { postalCode: "01310100" } })
      .projections,
  );
});
