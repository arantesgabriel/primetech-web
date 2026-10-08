"use client";

import { useState } from "react";

const questions = [
  [
    "Como saber qual sistema é ideal para mim?",
    "A análise começa pelo seu consumo e pelas condições do imóvel. Espaço, exposição solar e objetivos ajudam a orientar a configuração. A equipe explica as escolhas antes de você decidir.",
  ],
  [
    "Como funciona a análise?",
    "O primeiro passo é uma conversa. Uma conta de energia recente e informações sobre o local ajudam a detalhar seu cenário. Você pode começar mesmo sem ter todos esses dados.",
  ],
  [
    "Vocês trabalham com quais tecnologias?",
    "A Primetech trabalha com diferentes tecnologias fotovoltaicas. Módulos, conversão de energia e configuração do sistema são avaliados para cada projeto, de acordo com as necessidades do local e do consumo.",
  ],
  [
    "Quanto posso economizar?",
    "A estimativa depende do consumo, da geração prevista, das tarifas e do investimento. Não há um percentual único para todos. A conta pode continuar com cobranças aplicáveis, que precisam entrar na análise.",
  ],
  [
    "Como funciona a instalação?",
    "Planejamento, etapas e condições de instalação são definidos na proposta do seu projeto. A equipe explica o escopo e os prazos durante o atendimento.",
  ],
  [
    "Existe suporte após o projeto?",
    "Converse com a equipe para entender as condições de atendimento e de garantia previstas na sua proposta. Esses detalhes devem ficar claros antes de contratar.",
  ],
] as const;

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="duvidas"
      className="section faq-section container"
      aria-labelledby="faq-heading"
    >
      <div className="faq-heading">
        <h2 id="faq-heading">
          Pode perguntar.
          <br />A gente <em>explica.</em>
        </h2>
      </div>
      <div className="faq-list">
        {questions.map(([question, answer], index) => {
          const isOpen = openIndex === index;
          const answerId = `faq-answer-${index}`;

          return (
            <div
              className={`faq-item${isOpen ? " is-open" : ""}`}
              key={question}
            >
              <h3>
                <button
                  className="faq-question"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span>{question}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </button>
              </h3>
              <div
                id={answerId}
                className="faq-answer"
                aria-hidden={!isOpen}
                inert={!isOpen}
              >
                <div className="faq-answer-inner">
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
