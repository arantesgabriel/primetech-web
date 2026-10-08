"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./arrow";

export function Header() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverLightSection, setIsOverLightSection] = useState(false);
  const [isHeroPassed, setIsHeroPassed] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const lightSections = document.querySelectorAll<HTMLElement>(
      '[data-header-theme="light"]',
    );
    const hero = document.querySelector<HTMLElement>("#inicio");
    let previousScrollState = false;
    let previousLightSectionState = false;
    let previousHeroPassedState = false;
    let animationFrame = 0;

    const updateScrollState = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        const nextScrollState = window.scrollY > 56;
        const island =
          header.current?.querySelector<HTMLElement>(".header-inner");
        const islandBounds = island?.getBoundingClientRect();
        const nextLightSectionState =
          nextScrollState &&
          Boolean(
            islandBounds &&
            Array.from(lightSections).some((section) => {
              const bounds = section.getBoundingClientRect();
              return (
                bounds.top < islandBounds.bottom &&
                bounds.bottom > islandBounds.top
              );
            }),
          );
        const headerBounds = header.current?.getBoundingClientRect();
        const heroBounds = hero?.getBoundingClientRect();
        const nextHeroPassedState = Boolean(
          headerBounds &&
          heroBounds &&
          heroBounds.bottom <= headerBounds.bottom,
        );

        if (nextScrollState !== previousScrollState) {
          previousScrollState = nextScrollState;
          setIsScrolled(nextScrollState);
        }

        if (nextLightSectionState !== previousLightSectionState) {
          previousLightSectionState = nextLightSectionState;
          setIsOverLightSection(nextLightSectionState);
        }

        if (nextHeroPassedState !== previousHeroPassedState) {
          previousHeroPassedState = nextHeroPassedState;
          setIsHeroPassed(nextHeroPassedState);
        }
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className={[
        "site-header",
        isScrolled && "is-scrolled",
        isOverLightSection && "is-over-light-section",
        isHeroPassed && "is-hero-passed",
      ]
        .filter(Boolean)
        .join(" ")}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="header-inner container">
        <a
          className="wordmark"
          href="#inicio"
          aria-label="Primetech — início"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/primetech-wordmark.webp"
            alt="Primetech"
            width={440}
            height={39}
            priority
          />
        </a>
        <nav
          id="main-navigation"
          aria-label="Navegação principal"
          className={`main-navigation ${open ? "is-open" : ""}`}
        >
          <a href="#simulador" onClick={() => setOpen(false)}>
            Simulador
          </a>
          <a href="#solucoes" onClick={() => setOpen(false)}>
            Soluções
          </a>
          <a href="#processo" onClick={() => setOpen(false)}>
            Como funciona
          </a>
          <a href="#historia" onClick={() => setOpen(false)}>
            Nossa história
          </a>
          <a href="#duvidas" onClick={() => setOpen(false)}>
            Dúvidas
          </a>
        </nav>
        <a
          className="button header-cta"
          href="#simulador"
          onClick={() => setOpen(false)}
        >
          <span>Simular economia</span>
          <Arrow />
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
