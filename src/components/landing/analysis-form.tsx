"use client";

import { useState } from "react";
import { contact } from "@/shared/config/contact";
import { Arrow } from "./arrow";
import { segments } from "./journey-data";
import { useSolarJourney } from "./solar-journey";
import {
  money,
  rangeMoney,
} from "@/modules/solar-simulator/components/format-savings";

type FormState =
  | { status: "idle" | "validating" | "submitting" }
  | { status: "error"; message: string }
  | { status: "success"; href: string; signature: string };

export function AnalysisForm() {
  const { journey } = useSolarJourney();
  const signature = JSON.stringify(journey);
  const [state, setState] = useState<FormState>({ status: "idle" });
  const segment = segments.find((item) => item.id === journey.projectType);
  const personalized = Boolean(
    segment || journey.monthlyBill !== null || journey.postalCode,
  );
  const simulation = journey.simulation;
  const potential = simulation?.projections[10].accumulatedSavings;
  const ready = state.status === "success" && state.signature === signature;
  const busy = state.status === "validating" || state.status === "submitting";

  return (
    <section
      id="analise"
      className="section contact-section container"
      aria-labelledby="contact-heading"
    >
      <div className="contact-intro">
        <h2 id="contact-heading">
          {personalized ? (
            <>
              Já sabemos um pouco
              <br />
              sobre seu <em>projeto.</em>
            </>
          ) : (
            <>
              Vamos conhecer
              <br />
              seu <em>projeto?</em>
            </>
          )}
        </h2>
        <p className="supporting-copy">
          {personalized
            ? "Agora falta conhecer você."
            : "Uma conversa para entender o que você precisa."}
        </p>
        {personalized && (
          <dl className="journey-summary" aria-label="Resumo do seu projeto">
            {segment && (
              <div>
                <dt>Seu lugar</dt>
                <dd>
                  {segment.label}
                  <a href="#solucoes" aria-label="Alterar tipo de projeto">
                    ↗
                  </a>
                </dd>
              </div>
            )}
            {journey.postalCode && (
              <div>
                <dt>CEP do imóvel</dt>
                <dd>
                  {journey.postalCode.replace(/(\d{5})(\d)/, "$1-$2")}
                  <a href="#simulador" aria-label="Revisar CEP">
                    ↗
                  </a>
                </dd>
              </div>
            )}
            {journey.monthlyBill !== null && (
              <div>
                <dt>Conta aproximada</dt>
                <dd>
                  {money(journey.monthlyBill)} / mês
                  <a href="#simulador" aria-label="Revisar conta de energia">
                    ↗
                  </a>
                </dd>
              </div>
            )}
            {potential && (
              <div>
                <dt>Potencial bruto · 10 anos</dt>
                <dd>{rangeMoney(potential)}</dd>
              </div>
            )}
          </dl>
        )}
        <a
          className="text-link"
          href={contact.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Prefiro falar direto no WhatsApp <Arrow diagonal />
        </a>
      </div>
      <form
        className="analysis-form"
        data-state={state.status}
        noValidate
        onChange={() => setState({ status: "idle" })}
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          setState({ status: "validating" });
          const data = new FormData(form);
          const name = String(data.get("name") ?? "").trim();
          const rawPhone = String(data.get("phone") ?? "").trim();
          const phone = rawPhone.replace(/\D/g, "");
          if (
            !name ||
            !form.checkValidity() ||
            !/^(?:55)?\d{10,11}$/.test(phone)
          ) {
            setState({
              status: "error",
              message: !name
                ? "Informe seu nome para preparar a conversa."
                : "Confira os campos. Informe seu WhatsApp com DDD, por exemplo (34) 99999-9999.",
            });
            form.reportValidity();
            if (!name)
              (form.elements.namedItem("name") as HTMLInputElement).focus();
            else if (!/^(?:55)?\d{10,11}$/.test(phone))
              (form.elements.namedItem("phone") as HTMLInputElement).focus();
            return;
          }
          setState({ status: "submitting" });
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => resolve()),
          );
          const message = [
            "Olá, Primetech! Quero uma análise para meu projeto de energia solar.",
            "",
            `Nome: ${name}`,
            `WhatsApp: ${rawPhone}`,
            ...(journey.postalCode ? [`CEP: ${journey.postalCode}`] : []),
            `Projeto: ${segment?.label ?? "Quero entender na conversa"}`,
            `Conta mensal aproximada: ${journey.monthlyBill !== null ? money(journey.monthlyBill) : "Prefiro informar na conversa"}`,
            ...(journey.monthlyConsumption
              ? [`Consumo: ${journey.monthlyConsumption} kWh/mês`]
              : []),
            ...(potential
              ? [
                  `Cenário ilustrativo em 10 anos: ${rangeMoney(potential)} de redução bruta da conta. Sem descontar investimento; sem consulta de tarifa ou irradiação local. Quero validar com análise técnica.`,
                ]
              : []),
          ].join("\n");
          setState({
            status: "success",
            href: `${contact.whatsapp.href}?text=${encodeURIComponent(message)}`,
            signature,
          });
        }}
      >
        <div className="form-field">
          <label htmlFor="name">Nome</label>
          <input
            id="name"
            name="name"
            autoComplete="given-name"
            placeholder="Seu nome"
            maxLength={80}
            pattern=".*\S.*"
            required
            disabled={busy}
            aria-describedby="contact-error"
          />
        </div>
        <div className="form-field">
          <label htmlFor="phone">WhatsApp com DDD</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(34) 99999-9999"
            maxLength={22}
            pattern={"[+0-9\\(\\) .\\-]+"}
            required
            disabled={busy}
            aria-describedby="contact-error"
          />
        </div>
        <p id="contact-error" className="simulator-error" role="alert">
          {state.status === "error" ? state.message : ""}
        </p>
        <button
          className="button"
          type="submit"
          disabled={busy}
          aria-describedby="form-disclosure"
        >
          {busy ? "Preparando sua mensagem…" : "Conversar com a Prime"}
          <Arrow />
        </button>
        <p className="form-disclosure" id="form-disclosure">
          Preparamos sua mensagem. Você revisa e confirma o envio no WhatsApp.
          Seus dados não são armazenados neste site.
        </p>
        <div className="form-result" role="status" aria-live="polite">
          {ready && state.status === "success" && (
            <>
              <p>
                Mensagem pronta com o resumo do seu projeto. Revise e envie no
                WhatsApp. Ela ainda não foi enviada à equipe.
              </p>
              <a
                href={state.href}
                className="button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir conversa no WhatsApp <Arrow diagonal />
              </a>
            </>
          )}
        </div>
        <noscript>
          <style>{".analysis-form > :not(noscript) { display: none; }"}</style>
          <p>
            Para solicitar sua análise,{" "}
            <a href={contact.whatsapp.href}>
              converse com a equipe pelo WhatsApp
            </a>
            .
          </p>
        </noscript>
      </form>
    </section>
  );
}
