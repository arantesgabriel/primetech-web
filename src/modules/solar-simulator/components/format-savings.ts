export const money = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
export const rangeMoney = (range: { low: number; high: number }) =>
  `${money(range.low)} – ${money(range.high)}`;

export const compactMoney = (value: number) => {
  if (value < 1000) return money(value);
  const unit = value >= 1000000 ? 1000000 : 1000;
  return `R$ ${(value / unit).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} ${unit === 1000000 ? "mi" : "mil"}`;
};
export const compactRangeMoney = (range: { low: number; high: number }) => {
  const unit = range.high >= 1000000 && range.low >= 1000000 ? 1000000 : 1000;
  if (range.low < 1000) return rangeMoney(range);
  const number = (value: number) =>
    (value / unit).toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  return `R$ ${number(range.low)}–${number(range.high)} ${unit === 1000000 ? "mi" : "mil"}`;
};
