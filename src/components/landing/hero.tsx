"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow } from "./arrow";
import { segments } from "./journey-data";
import { useSolarJourney } from "./solar-journey";
import { contact } from "@/shared/config/contact";

export function Hero() {
  const { journey, updateJourney } = useSolarJourney();
  const current =
    segments.find((segment) => segment.id === journey.projectType) ??
    segments[0];
  const heroOptions = [segments[0], segments[2], segments[1]];
  const [media, setMedia] = useState<{
    segmentId: (typeof segments)[number]["id"];
    previous: (typeof segments)[number] | null;
    ready: boolean;
  }>({
    segmentId: current.id,
    previous: null,
    ready: true,
  });
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  if (media.segmentId !== current.id) {
    setMedia({
      segmentId: current.id,
      previous:
        segments.find((segment) => segment.id === media.segmentId) ??
        segments[0],
      ready: false,
    });
  }

  useEffect(
    () => () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    },
    [],
  );

  const finishMediaTransition = (
    loadedSegmentId: (typeof segments)[number]["id"],
  ) => {
    setMedia((state) =>
      state.segmentId === loadedSegmentId ? { ...state, ready: true } : state,
    );
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
    transitionTimer.current = setTimeout(() => {
      setMedia((state) =>
        state.segmentId === loadedSegmentId
          ? { ...state, previous: null }
          : state,
      );
      transitionTimer.current = null;
    }, 700);
  };

  const imagePosition = (segment: (typeof segments)[number]) =>
    ({
      "--hero-position": segment.heroImagePosition,
      "--hero-position-mobile": segment.heroImagePositionMobile,
    }) as CSSProperties;
  const outgoingMedia = media.previous;
  const showCurrentMedia = media.ready;

  return (
    <section
      id="inicio"
      className="hero"
      aria-labelledby="hero-heading"
      data-segment={current.id}
    >
      <div className="hero-frame" data-hero-frame>
        <div className="hero-media">
          <Image
            key={current.id}
            src={current.heroImage}
            alt={current.alt}
            fill
            priority
            loading="eager"
            sizes="100vw"
            quality={90}
            className={`hero-image hero-image-${current.id} ${showCurrentMedia ? "is-active" : ""}`}
            style={imagePosition(current)}
            onLoad={() => finishMediaTransition(current.id)}
          />
          {outgoingMedia ? (
            <Image
              src={outgoingMedia.heroImage}
              alt=""
              aria-hidden="true"
              fill
              sizes="100vw"
              quality={90}
              className={`hero-image hero-image-${outgoingMedia.id} is-outgoing ${showCurrentMedia ? "is-fading" : ""}`}
              style={imagePosition(outgoingMedia)}
            />
          ) : null}
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-heading">
          <p className="hero-label">
            <span aria-hidden="true" /> Energia solar. Uma escolha sua.
          </p>
          <h1 id="hero-heading">
            <span>O sol é para todos.</span>
            <span>
              O projeto é <em>seu.</em>
            </span>
          </h1>
        </div>
        <div className="hero-bottom-content">
          <div className="hero-introduction">
            <p>
              Antes de recomendar tecnologia,
              <br />a gente entende você.
            </p>
            <div className="hero-actions">
              <a className="button" href="#simulador">
                Simular minha economia <Arrow />
              </a>
              <a
                className="text-link"
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Conversar com a Prime <Arrow diagonal />
              </a>
            </div>
          </div>
          <div
            className="hero-selector"
            role="group"
            aria-labelledby="hero-selector-label"
          >
            <div className="selector-heading">
              <p id="hero-selector-label">Seu projeto é para</p>
            </div>
            <div className="hero-options">
              {heroOptions.map((segment, index) => (
                <button
                  key={segment.id}
                  type="button"
                  aria-pressed={journey.projectType === segment.id}
                  data-segment={segment.id}
                  onClick={() => updateJourney({ projectType: segment.id })}
                >
                  <span className="selector-option-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="selector-option-label">{segment.short}</span>
                  <span
                    className="selector-option-indicator"
                    aria-hidden="true"
                  >
                    {journey.projectType === segment.id ? "✓" : "→"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <span className="hero-photo-note">Fotografia ilustrativa</span>
      </div>
      <div className="hero-caption container">
        <p>
          Isso é Prime. <span>Isso é Tech.</span>
        </p>
        <a href="#solucoes" className="text-link">
          Comece pelo que importa <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
