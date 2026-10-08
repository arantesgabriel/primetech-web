"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { segments, type ProjectType } from "./journey-data";
import { useSolarJourney } from "./solar-journey";

export function SegmentExplorer() {
  const { journey, updateJourney } = useSolarJourney();
  const [preview, setPreview] = useState<ProjectType | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const projectOptions = [segments[0], segments[2], segments[1]];
  const expanded = preview ?? journey.projectType ?? "residential";

  return (
    <section
      className="section segment-section container"
      aria-labelledby="segment-heading"
      id="solucoes"
    >
      <div
        className="project-selector-mobile"
        role="group"
        aria-labelledby="project-selector-label"
      >
        <p id="project-selector-label">Seu projeto é para:</p>
        <div className="project-selector-options">
          {projectOptions.map((segment) => (
            <button
              key={segment.id}
              type="button"
              data-segment={segment.id}
              aria-pressed={journey.projectType === segment.id}
              onClick={() => updateJourney({ projectType: segment.id })}
            >
              <span>{segment.short}</span>
              {journey.projectType === segment.id ? (
                <span aria-hidden="true">✓</span>
              ) : null}
            </button>
          ))}
        </div>
      </div>
      <div className="section-heading-row">
        <h2 id="segment-heading">
          Onde a sua
          <br />
          energia <em>acontece?</em>
        </h2>
      </div>
      <div
        className="segment-rail"
        ref={rail}
        onScroll={(event) => {
          const element = event.currentTarget;
          if (element.scrollWidth <= element.clientWidth) return;
          const left = element.getBoundingClientRect().left;
          const children = Array.from(element.children);
          const nearest = children.reduce((closest, item) =>
            Math.abs(item.getBoundingClientRect().left - left) <
            Math.abs(closest.getBoundingClientRect().left - left)
              ? item
              : closest,
          );
          const id = nearest.getAttribute("data-segment");
          if (segments.some((segment) => segment.id === id))
            setPreview(id as ProjectType);
        }}
        onMouseLeave={() => setPreview(null)}
        role="group"
        aria-label="Tipo de projeto"
      >
        {segments.map((segment) => (
          <button
            key={segment.id}
            type="button"
            className="segment-slice"
            data-segment={segment.id}
            data-expanded={expanded === segment.id}
            aria-pressed={journey.projectType === segment.id}
            onMouseEnter={() => setPreview(segment.id)}
            onFocus={() => setPreview(segment.id)}
            onBlur={() => setPreview(null)}
            onClick={() => updateJourney({ projectType: segment.id })}
          >
            <Image
              src={segment.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 80vw"
              draggable={false}
              style={{ objectPosition: segment.imagePosition }}
            />
            <span className="slice-shade" aria-hidden="true" />
            <span className="slice-top">
              <span>
                {journey.projectType === segment.id
                  ? "Selecionado"
                  : "Explorar"}
              </span>
              <span aria-hidden="true">
                {journey.projectType === segment.id ? "✓" : "↗"}
              </span>
            </span>
            <span className="slice-content">
              <span className="slice-title">{segment.label}</span>
              <span className="slice-description">{segment.detail}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="segment-context" aria-live="polite">
        <p>{segments.find((item) => item.id === expanded)?.description}</p>
        <a
          className="text-link"
          href="#simulador"
          onClick={() => updateJourney({ projectType: expanded })}
        >
          Simular para este cenário <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="gallery-caption">
        <p>Fotografias ilustrativas.</p>
        <div className="rail-arrows">
          <button
            type="button"
            aria-label="Ver segmentos anteriores"
            onClick={() =>
              rail.current?.scrollBy({
                left: -(rail.current.clientWidth * 0.8),
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Ver próximos segmentos"
            onClick={() =>
              rail.current?.scrollBy({
                left: rail.current.clientWidth * 0.8,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
