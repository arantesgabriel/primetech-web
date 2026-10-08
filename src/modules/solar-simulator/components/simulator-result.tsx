"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/landing/arrow";
import type {
  EstimateRange,
  SolarSimulationResult,
} from "../domain/simulate-solar-savings";
import { SavingsChart } from "./savings-chart";
import { money, rangeMoney, compactRangeMoney } from "./format-savings";

function AnimatedRange({ value }: { value: EstimateRange }) {
  const [display, setDisplay] = useState(value);
  const previous = useRef<EstimateRange>({ low: 0, high: 0 });
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    const duration = 800;
    const from = previous.current;
    let frame = 0;
    const animate = (now: number) => {
      const progress = preference.matches
        ? 1
        : Math.min(1, (now - start) / duration);
      const ease = 1 - (1 - progress) ** 3;
      const next = {
        low: from.low + (value.low - from.low) * ease,
        high: from.high + (value.high - from.high) * ease,
      };
      setDisplay(next);
      previous.current = next;
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return (
    <>
      <span aria-hidden="true">{compactRangeMoney(display)}</span>
      <span className="visually-hidden">{rangeMoney(value)}</span>
    </>
  );
}

type ResultState =
  "result_entering" | "result_ready" | "changing_horizon" | "result_updated";
export function SimulatorResult({
  result,
  onEdit,
  onLead,
}: {
  result: SolarSimulationResult;
  onEdit: () => void;
  onLead: () => void;
}) {
  const [horizon, setHorizon] = useState(10);
  const [state, setState] = useState<ResultState>("result_entering");
  const heading = useRef<HTMLHeadingElement>(null);
  const total = result.projections[horizon].accumulatedSavings;
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    // A frame establishes the new range; redraw and count animation signal change.
    const frame = requestAnimationFrame(() =>
      setState((current) =>
        current === "changing_horizon" ? "result_updated" : "result_ready",
      ),
    );
    return () => cancelAnimationFrame(frame);
  }, [horizon]);
  const assumptions = result.assumptions;
  return (
    <article
      className="simulation-result"
      data-state={state}
      aria-labelledby="result-label result-heading"
    >
      <div className="result-label">
        <h2 id="result-label">Seu potencial</h2>
        <div
          className="horizon-selector"
          role="group"
          aria-label="Horizonte da projeção"
        >
          {[5, 10, 20, 25].map((years) => (
            <button
              type="button"
              key={years}
              aria-pressed={horizon === years}
              aria-label={`${years} anos`}
              onClick={() => {
                if (years !== horizon) {
                  setState("changing_horizon");
                  setHorizon(years);
                }
              }}
            >
              {years}
              <span className="horizon-unit"> anos</span>
              {horizon === years && (
                <span className="visually-hidden"> selecionado</span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="result-body">
        <div className="result-metrics">
          <h3 id="result-heading" ref={heading} tabIndex={-1}>
            <AnimatedRange value={total} />
          </h3>
          <p className="result-subtitle">
            economia bruta estimada
            <br />
            em <strong>{horizon} anos</strong>
          </p>
          <dl className="result-stats">
            <div>
              <dt>Conta atual</dt>
              <dd>
                {money(result.input.monthlyBill)}
                <span>/mês</span>
              </dd>
            </div>
            <div>
              <dt>Redução estimada · 1º ano</dt>
              <dd>
                {rangeMoney(result.estimatedMonthlySavings)}
                <span>/mês</span>
              </dd>
            </div>
          </dl>
        </div>
        <SavingsChart points={result.projections} horizon={horizon} />
      </div>
      <div className="result-footer">
        <div>
          <p className="result-disclaimer">
            Estimativa inicial. Redução bruta, sem descontar investimento.
          </p>
        </div>
        <a className="button" href="#analise" onClick={onLead}>
          Receber análise da Prime <Arrow />
        </a>
      </div>
      <div className="result-support">
        <details className="simulation-assumptions">
          <summary>
            O que entra nesta estimativa <span aria-hidden="true">+</span>
          </summary>
          <div>
            <p>
              Este é um cenário ilustrativo, sem consulta a distribuidora,
              tarifa ou irradiação do CEP.{" "}
              {result.input.monthlyConsumption
                ? "Usamos o consumo informado."
                : "Inferimos o consumo pela conta, descontando a reserva de cobranças não compensáveis."}
            </p>
            <ul>
              <li>
                Tarifa presumida: {money(assumptions.tariff.low)}–
                {money(assumptions.tariff.high)}/kWh; geração:{" "}
                {assumptions.specificYield.low}–{assumptions.specificYield.high}{" "}
                kWh/kWp/mês.
              </li>
              <li>
                Dimensionamento conceitual para{" "}
                {assumptions.generationCoverage * 100}% do consumo na geração
                média. Uso direto presumido:{" "}
                {Math.round(
                  assumptions.directUse[result.input.projectType] * 100,
                )}
                % da geração; excedente limitado ao consumo restante.
              </li>
              <li>
                Valor do crédito: {assumptions.exportCredit.low * 100}–
                {assumptions.exportCredit.high * 100}% da tarifa presumida.
                Reserva de {assumptions.nonOffsettableBillShare.low * 100}–
                {assumptions.nonOffsettableBillShare.high * 100}% da conta e, no
                mínimo, {money(assumptions.minimumResidualBill)} mensais para
                cobranças não compensáveis.
              </li>
              <li>
                Degradação da geração: {assumptions.annualDegradation * 100}% ao
                ano. Tarifa constante em reais de hoje. Investimento,
                manutenção, financiamento e substituição de equipamentos não
                estão descontados; não é lucro nem prazo de retorno.
              </li>
              <li>
                Demanda contratada de unidades industriais/Grupo A, condições do
                telhado e regras locais não são modeladas. Os percentuais são
                hipóteses de cenário, não tarifas oficiais ou promessa de
                desempenho.
              </li>
            </ul>
            <p>
              Entenda as cobranças e a compensação na{" "}
              <a
                href="https://www.gov.br/aneel/pt-br/assuntos/geracao-distribuida/"
                target="_blank"
                rel="noopener noreferrer"
              >
                ANEEL ↗
              </a>
              . A análise técnica substituirá estas hipóteses pelos dados do
              imóvel.
            </p>
          </div>
        </details>
        <button className="text-link" type="button" onClick={onEdit}>
          Revisar ↗
        </button>
      </div>
    </article>
  );
}
