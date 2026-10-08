"use client";

import { useEffect, useRef, useState } from "react";
import { segments } from "@/components/landing/journey-data";
import { useSolarJourney } from "@/components/landing/solar-journey";
import { Arrow } from "@/components/landing/arrow";
import { simulateSolarSavings } from "../domain/simulate-solar-savings";
import { SimulatorResult } from "./simulator-result";

type Step =
  | "start"
  | "project_type"
  | "location"
  | "monthly_bill"
  | "optional_consumption"
  | "calculating"
  | "result"
  | "lead_capture";
type SimulatorState =
  | { step: Step; status: "input" }
  | { step: Step; status: "error"; message: string };
const progress: Record<Step, number> = {
  start: 1,
  project_type: 1,
  location: 2,
  monthly_bill: 3,
  optional_consumption: 4,
  calculating: 4,
  result: 4,
  lead_capture: 4,
};

export function Simulator() {
  const { journey, updateJourney } = useSolarJourney();
  const [state, setState] = useState<SimulatorState>({
    step: "start",
    status: "input",
  });
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const step =
    state.step === "start"
      ? journey.projectType
        ? "location"
        : "project_type"
      : (state.step === "result" || state.step === "lead_capture") &&
          !journey.simulation
        ? "project_type"
        : state.step;
  const segment = segments.find((item) => item.id === journey.projectType);
  const move = (next: Step) => setState({ step: next, status: "input" });
  const fail = (message: string) =>
    setState({ step, status: "error", message });
  useEffect(() => {
    if (state.step !== "start") heading.current?.focus({ preventScroll: true });
  }, [state.step]);

  useEffect(() => {
    if (state.step !== "calculating") return;
    // Two frames let the browser paint feedback before the local calculation.
    // No artificial wait or fabricated multi-second progress.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        try {
          if (!journey.projectType || journey.monthlyBill === null)
            throw new Error("Complete o tipo de projeto e a conta mensal.");
          const simulation = simulateSolarSavings({
            projectType: journey.projectType,
            monthlyBill: journey.monthlyBill,
            location: { postalCode: journey.postalCode },
            ...(journey.monthlyConsumption !== null
              ? { monthlyConsumption: journey.monthlyConsumption }
              : {}),
          });
          updateJourney({ simulation });
          setState({ step: "result", status: "input" });
          panel.current?.scrollIntoView({
            block: "start",
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          });
        } catch (error) {
          setState({
            step: "optional_consumption",
            status: "error",
            message:
              error instanceof Error
                ? error.message
                : "Não foi possível calcular. Revise os dados e tente novamente.",
          });
        }
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [
    state.step,
    journey.projectType,
    journey.monthlyBill,
    journey.monthlyConsumption,
    journey.postalCode,
    updateJourney,
  ]);

  const next = () => {
    if (step === "project_type") {
      if (!journey.projectType) return fail("Escolha onde será o projeto.");
      move("location");
    } else if (step === "location") {
      if (
        !/^\d{8}$/.test(journey.postalCode) ||
        /^(\d)\1{7}$/.test(journey.postalCode)
      )
        return fail("Informe um CEP com 8 dígitos. Ex.: 38400-000.");
      move("monthly_bill");
    } else if (step === "monthly_bill") {
      const bill = journey.monthlyBill ?? 742;
      if (!Number.isFinite(bill) || bill < 200 || bill > 100000)
        return fail("Informe uma conta entre R$ 200 e R$ 100.000.");
      updateJourney({ monthlyBill: bill });
      move("optional_consumption");
    } else if (step === "optional_consumption") {
      if (
        journey.monthlyConsumption !== null &&
        (!Number.isFinite(journey.monthlyConsumption) ||
          journey.monthlyConsumption <= 0 ||
          journey.monthlyConsumption > 100000)
      )
        return fail("Informe um consumo válido ou escolha Não sei.");
      move("calculating");
    }
  };
  const titles: Record<Step, string> = {
    start: "Onde será o projeto?",
    project_type: "Onde será o projeto?",
    location: "Onde está o imóvel?",
    monthly_bill: "Quanto você paga por mês?",
    optional_consumption: "Você sabe seu consumo?",
    calculating: "Estimando o potencial do seu projeto…",
    result: "Seu potencial de economia",
    lead_capture: "Sua estimativa está pronta para a conversa.",
  };

  return (
    <section
      id="simulador"
      className="section simulator-section"
      aria-label="Simulador Prime"
    >
      <div className="container">
        <div
          ref={panel}
          className={`simulator-panel ${journey.simulation && (step === "result" || step === "lead_capture") ? "has-result" : ""}`}
          data-state={state.status === "error" ? "error" : step}
        >
          <p
            className="conversation-label simulator-mobile-label"
            aria-hidden="true"
          >
            Simulador Prime
          </p>
          {(step === "result" || step === "lead_capture") &&
          journey.simulation ? (
            <SimulatorResult
              result={journey.simulation}
              onEdit={() => move("project_type")}
              onLead={() => move("lead_capture")}
            />
          ) : (
            <>
              <aside className="simulator-context">
                <p className="conversation-label">Simulador Prime</p>
                <h2 id="simulator-heading">
                  Quanto o sol pode deixar no seu <em>bolso?</em>
                </h2>
                <div className="simulator-progress">
                  <span>0{progress[step]} / 04</span>
                  <div
                    role="progressbar"
                    aria-label="Progresso da simulação"
                    aria-valuemin={0}
                    aria-valuemax={4}
                    aria-valuenow={progress[step]}
                  >
                    <span
                      style={{ transform: `scaleX(${progress[step] / 4})` }}
                    />
                  </div>
                </div>
                <p className="simulator-duration">~1 minuto · Sem cadastro</p>
              </aside>
              <form
                className="simulator-question"
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  next();
                }}
              >
                <h3 ref={heading} tabIndex={-1}>
                  {titles[step]}
                </h3>
                {step === "project_type" && (
                  <div
                    className="simulator-types"
                    role="group"
                    aria-label="Tipo de projeto"
                  >
                    {segments.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        aria-pressed={journey.projectType === item.id}
                        onClick={() => {
                          updateJourney({ projectType: item.id });
                          move("project_type");
                        }}
                      >
                        {item.label}
                        <span aria-hidden="true">
                          {journey.projectType === item.id ? "✓" : "↗"}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
                {step === "location" && (
                  <div className="form-field">
                    <label htmlFor="simulator-postal">CEP do imóvel</label>
                    <input
                      id="simulator-postal"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      maxLength={9}
                      value={journey.postalCode.replace(/(\d{5})(\d)/, "$1-$2")}
                      aria-describedby="postal-help simulator-error"
                      aria-invalid={state.status === "error"}
                      onChange={(event) =>
                        updateJourney({
                          postalCode: event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 8),
                        })
                      }
                      placeholder="38400-000"
                    />
                    <p id="postal-help">O CEP acompanha sua análise técnica.</p>
                  </div>
                )}
                {step === "monthly_bill" && (
                  <>
                    <div className="bill-output">
                      <label htmlFor="simulator-bill">
                        <span className="visually-hidden">
                          Conta mensal em reais
                        </span>
                        R$
                      </label>
                      <input
                        id="simulator-bill"
                        type="number"
                        inputMode="decimal"
                        min={200}
                        max={100000}
                        step={1}
                        value={journey.monthlyBill ?? 742}
                        aria-describedby="bill-unit simulator-error"
                        aria-invalid={state.status === "error"}
                        onChange={(event) =>
                          updateJourney({
                            monthlyBill:
                              event.target.value === ""
                                ? 0
                                : Number(event.target.value),
                          })
                        }
                      />
                      <span id="bill-unit">por mês</span>
                    </div>
                    <label
                      className="visually-hidden"
                      htmlFor="simulator-bill-range"
                    >
                      Ajustar conta mensal
                    </label>
                    <input
                      id="simulator-bill-range"
                      className="range-input"
                      type="range"
                      min={200}
                      max={5000}
                      step={1}
                      value={Math.min(
                        5000,
                        Math.max(200, journey.monthlyBill ?? 742),
                      )}
                      onChange={(event) =>
                        updateJourney({
                          monthlyBill: Number(event.target.value),
                        })
                      }
                    />
                    <div className="range-endpoints">
                      <span>R$ 200</span>
                      <span>R$ 5.000</span>
                    </div>
                    <p>Acima de R$ 5.000, digite o valor.</p>
                  </>
                )}
                {step === "optional_consumption" && (
                  <>
                    <div className="form-field">
                      <label htmlFor="simulator-consumption">
                        Consumo médio (kWh/mês) · opcional
                      </label>
                      <input
                        id="simulator-consumption"
                        type="number"
                        inputMode="decimal"
                        min={1}
                        max={100000}
                        value={journey.monthlyConsumption ?? ""}
                        aria-describedby="simulator-error"
                        aria-invalid={state.status === "error"}
                        onChange={(event) =>
                          updateJourney({
                            monthlyConsumption:
                              event.target.value === ""
                                ? null
                                : Number(event.target.value),
                          })
                        }
                        placeholder="Veja na sua conta de energia"
                      />
                    </div>
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => {
                        updateJourney({ monthlyConsumption: null });
                        move("calculating");
                      }}
                    >
                      Não sei. Calcular <Arrow />
                    </button>
                  </>
                )}
                {step === "optional_consumption" && (
                  <div className="simulation-summary">
                    <p>
                      {segment?.label} · CEP{" "}
                      {journey.postalCode.replace(/(\d{5})(\d)/, "$1-$2")}
                      <br />
                      Conta: R$ {journey.monthlyBill?.toLocaleString("pt-BR")}
                      /mês
                    </p>
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => move("project_type")}
                    >
                      Revisar respostas ↗
                    </button>
                  </div>
                )}
                {step === "calculating" && (
                  <p role="status" className="calculation-feedback">
                    Calculando sua estimativa…
                  </p>
                )}
                <p
                  id="simulator-error"
                  role="alert"
                  className="simulator-error"
                >
                  {state.status === "error" ? state.message : ""}
                </p>
                {step !== "calculating" && (
                  <div className="simulator-actions">
                    <button
                      type="button"
                      className="text-link"
                      disabled={step === "project_type"}
                      onClick={() =>
                        move(
                          step === "project_type"
                            ? "project_type"
                            : step === "location"
                              ? "project_type"
                              : step === "monthly_bill"
                                ? "location"
                                : step === "optional_consumption"
                                  ? "monthly_bill"
                                  : "optional_consumption",
                        )
                      }
                    >
                      ← Voltar
                    </button>
                    <button className="button" type="submit">
                      {step === "optional_consumption"
                        ? "Calcular meu potencial"
                        : "Continuar"}
                      <Arrow />
                    </button>
                  </div>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
