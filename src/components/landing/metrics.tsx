"use client";

import { useEffect, useRef, useState } from "react";

// Valores ilustrativos: substituir por métricas reais validadas antes da publicação.
const metrics = [
  {
    label: "Painéis instalados",
    prefix: "",
    value: 20_000,
    suffix: "+",
  },
  {
    label: "Clientes atendidos",
    prefix: "",
    value: 330,
    suffix: "+",
  },
  {
    label: "Economia gerada",
    prefix: "R$ ",
    value: 2,
    suffix: " mi+",
  },
] as const;

const numberFormatter = new Intl.NumberFormat("pt-BR");
const finalValues = metrics.map((metric) => metric.value);

function formatMetric(value: number) {
  return numberFormatter.format(value);
}

export function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [values, setValues] = useState<number[]>(() => metrics.map(() => 0));

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReducedMotion(preference.matches);
      if (hasAnimated.current) setValues(finalValues);
    };
    const section = sectionRef.current;
    updatePreference();
    preference.addEventListener("change", updatePreference);

    if (!section || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return () => preference.removeEventListener("change", updatePreference);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;

    if (reducedMotion) return;

    const duration = 1100;
    let frame = 0;
    let startedAt: number | null = null;

    const animate = (now: number) => {
      if (startedAt === null) startedAt = now;
      const progress = Math.min(1, (now - startedAt) / duration);
      const easedProgress = 1 - (1 - progress) ** 3;
      setValues(
        metrics.map((metric) => Math.round(metric.value * easedProgress)),
      );

      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isVisible, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="resultados"
      className="section metrics-section"
      aria-labelledby="metrics-heading"
    >
      <div className="metrics-inner container">
        <header className="metrics-heading">
          <h2 id="metrics-heading">Resultados que falam por si.</h2>
        </header>
        <dl className="metrics-list">
          {metrics.map((metric, index) => {
            const finalValue = `${metric.prefix}${formatMetric(metric.value)}${metric.suffix}`;
            const displayedValue = reducedMotion ? metric.value : values[index];

            return (
              <div className="metric-item" key={metric.label}>
                <dt className="metric-label">{metric.label}</dt>
                <dd className="metric-value">
                  <span className="visually-hidden">{finalValue}</span>
                  <span aria-hidden="true">
                    {metric.prefix}
                    {formatMetric(displayedValue)}
                    {metric.suffix}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
