"use client";

import { useId, useRef, useState } from "react";
import type { SavingsProjectionPoint } from "../domain/simulate-solar-savings";
import { compactMoney, rangeMoney } from "./format-savings";

export function SavingsChart({
  points,
  horizon,
}: {
  points: SavingsProjectionPoint[];
  horizon: number;
}) {
  const id = useId();
  const interaction = useRef<"pointer" | "keyboard">("pointer");
  const [year, setYear] = useState<number | null>(null);
  const visible = points.filter((point) => point.year <= horizon);
  const end = visible[visible.length - 1];
  const selected = visible[Math.min(year ?? horizon, visible.length - 1)];
  const ceiling = Math.max(1, end.accumulatedSavings.low);
  const x = (value: number) => 16 + (value / horizon) * 568;
  const y = (value: number) => 224 - (value / ceiling) * 160;
  // The curve represents the cautious bound; there is no invented base scenario.
  const path = visible
    .map(
      (point, index) =>
        `${index ? "L" : "M"}${x(point.year)},${y(point.accumulatedSavings.low)}`,
    )
    .join(" ");
  const area = `${path} L584,224 L16,224 Z`;
  const inspect = (event: React.PointerEvent<SVGRectElement>) => {
    interaction.current = "pointer";
    const bounds = event.currentTarget.getBoundingClientRect();
    setYear(
      Math.round(
        Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)) *
          horizon,
      ),
    );
  };
  const summary = `Economia bruta acumulada estimada em ${horizon} anos: ${rangeMoney(end.accumulatedSavings)}. A curva representa o limite inferior, em reais de hoje.`;
  return (
    <div className="savings-chart">
      <p className="chart-caption">Redução acumulada · cenário cauteloso</p>
      {year !== null && (
        <div
          className="chart-tooltip"
          style={{
            left: `${Math.min(55, Math.max(0, (selected.year / horizon) * 100 - 20))}%`,
          }}
          aria-hidden="true"
        >
          <span>Ano {selected.year}</span>
          <strong>{rangeMoney(selected.accumulatedSavings)}</strong>
        </div>
      )}
      <svg
        viewBox="0 0 600 260"
        role="img"
        aria-labelledby={`${id}-title ${id}-description`}
      >
        <title id={`${id}-title`}>Potencial em {horizon} anos</title>
        <desc id={`${id}-description`}>{summary}</desc>
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15ff9e" stopOpacity=".16" />
            <stop offset="100%" stopColor="#15ff9e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="16" x2="584" y1="224" y2="224" className="chart-grid" />
        <g key={horizon}>
          <path d={area} fill={`url(#${id}-fill)`} className="chart-area" />
          <path d={path} className="chart-line" pathLength="1" />
        </g>
        <circle
          cx="584"
          cy={y(end.accumulatedSavings.low)}
          r="4"
          fill="#15ff9e"
        />
        <text
          x="584"
          y={y(end.accumulatedSavings.low) - 18}
          textAnchor="end"
          className="chart-final-value"
        >
          {compactMoney(end.accumulatedSavings.low)}
        </text>
        <text x="16" y="254">
          Hoje
        </text>
        <text
          x="300"
          y="254"
          textAnchor="middle"
          className="chart-middle-label"
        >
          {Math.round(horizon / 2)} anos
        </text>
        <text x="584" y="254" textAnchor="end">
          {horizon} anos
        </text>
        {year !== null && (
          <g aria-hidden="true">
            <line
              x1={x(selected.year)}
              x2={x(selected.year)}
              y1="64"
              y2="224"
              className="chart-crosshair"
            />
            <circle
              cx={x(selected.year)}
              cy={y(selected.accumulatedSavings.low)}
              r="5"
              fill="#fafafa"
            />
          </g>
        )}
        <rect
          x="16"
          y="40"
          width="568"
          height="184"
          fill="transparent"
          className="chart-hit-area"
          aria-hidden="true"
          onPointerMove={(event) => {
            if (event.pointerType === "mouse" || event.buttons) inspect(event);
          }}
          onPointerDown={inspect}
          onPointerLeave={(event) => {
            if (
              event.pointerType === "mouse" &&
              interaction.current === "pointer"
            )
              setYear(null);
          }}
        />
      </svg>
      <div
        className="chart-inspection"
        role="slider"
        tabIndex={0}
        aria-label="Consultar projeção anual com as setas"
        aria-valuemin={0}
        aria-valuemax={horizon}
        aria-valuenow={selected.year}
        aria-valuetext={`Ano ${selected.year}: ${rangeMoney(selected.accumulatedSavings)}`}
        onKeyDown={(event) => {
          const keys = [
            "ArrowLeft",
            "ArrowDown",
            "ArrowRight",
            "ArrowUp",
            "Home",
            "End",
          ];
          if (!keys.includes(event.key)) return;
          event.preventDefault();
          interaction.current = "keyboard";
          setYear(
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? horizon
                : Math.max(
                    0,
                    Math.min(
                      horizon,
                      selected.year +
                        (["ArrowLeft", "ArrowDown"].includes(event.key)
                          ? -1
                          : 1),
                    ),
                  ),
          );
        }}
      >
        <span>{selected.year === 0 ? "Hoje" : `Ano ${selected.year}`}</span>
        <strong>{rangeMoney(selected.accumulatedSavings)}</strong>
      </div>
      <p className="visually-hidden">{summary}</p>
    </div>
  );
}
