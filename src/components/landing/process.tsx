"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Entendemos.",
    description: "Seu contexto vem antes da tecnologia.",
    outcome: "O ponto de partida é você.",
  },
  {
    title: "Analisamos.",
    description: "Consumo e imóvel orientam a análise.",
    outcome: "Dados antes de decisões.",
  },
  {
    title: "Recomendamos.",
    description: "Equipamentos e investimento, sem dúvidas.",
    outcome: "Você entende o que está escolhendo.",
  },
  {
    title: "Implementamos.",
    description: "Da instalação à geração, com orientação.",
    outcome: "Do projeto à geração.",
  },
];

export function Process() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const elements = list.current?.querySelectorAll<HTMLElement>("li");
    if (!elements) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="processo"
      className="section process-section container"
      aria-labelledby="process-heading"
    >
      <div className="process-intro">
        <p className="conversation-label">Da conversa ao projeto</p>
        <h2 id="process-heading">
          Primeiro, ouvir.
          <br />
          <em>Depois, projetar.</em>
        </h2>
        <div className="process-indicator" aria-hidden="true">
          <span
            style={{ transform: `scaleX(${(active + 1) / steps.length})` }}
          />
        </div>
        <div className="process-visual" aria-hidden="true">
          <span className="process-big-number">0{active + 1}</span>
          <span>/ 04</span>
        </div>
        <p className="process-current">{steps[active].outcome}</p>
        <nav className="process-jumps" aria-label="Etapas do projeto">
          {steps.map((step, index) => (
            <a
              href={`#etapa-${index + 1}`}
              key={step.title}
              aria-label={`Etapa ${index + 1}: ${step.title}`}
              aria-current={active === index ? "step" : undefined}
            >
              <span>0{index + 1}</span>
            </a>
          ))}
        </nav>
      </div>
      <ol className="process-list" ref={list}>
        {steps.map((step, index) => (
          <li
            id={`etapa-${index + 1}`}
            key={step.title}
            data-step={index}
            data-active={active === index}
          >
            <span className="step-number" aria-hidden="true">
              0{index + 1}
            </span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
