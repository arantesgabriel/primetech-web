import Image from "next/image";
import { brand } from "@/shared/config/brand";
import { comingSoonContent } from "@/shared/config/coming-soon";
import { contact } from "@/shared/config/contact";

export default function Home() {
  return (
    <main className="coming-soon">
      <Image
        src="/images/coming-soon-solar-panels-uniform-bg.png"
        alt=""
        fill
        priority
        quality={90}
        sizes="100vw"
        className="coming-soon__background"
      />
      <div aria-hidden="true" className="coming-soon__atmosphere" />

      <header className="coming-soon__header">
        <div className="coming-soon__logo">
          <Image
            src={brand.logoPath}
            alt={brand.name}
            width={460}
            height={307}
            priority
            className="coming-soon__logo-image"
          />
        </div>
      </header>

      <div aria-hidden="true" className="sky-stars">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div aria-hidden="true" className="panel-activation">
        <span className="panel-flicker" />
        <span className="panel-flicker" />
        <span className="panel-flicker" />
        <span className="panel-flicker" />
        <span className="panel-flicker" />
      </div>

      <section className="coming-soon__content">
        <h1>{comingSoonContent.headline}</h1>

        <a
          href={contact.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${comingSoonContent.whatsappCtaLabel} (abre em uma nova aba)`}
          className="coming-soon__cta"
        >
          {comingSoonContent.whatsappCtaLabel}
        </a>
      </section>

      <nav aria-label="Redes sociais" className="social-links">
        <a
          href={contact.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook da Primetech (abre em uma nova aba)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 8.5V7c0-.73.49-1 1.05-1H18V2.14A29 29 0 0 0 15.36 2C12.67 2 11 3.63 11 6.62V8.5H8V12h3v10h4V12h3.2l.5-3.5H15Z" />
          </svg>
        </a>
        <a
          href={contact.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn da Primetech (abre em uma nova aba)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.5 8.25H3V21h3.5V8.25ZM4.75 3A2.03 2.03 0 1 0 4.75 7.06 2.03 2.03 0 0 0 4.75 3ZM21 13.69c0-3.84-2.05-5.63-4.79-5.63-2.2 0-3.19 1.21-3.74 2.06V8.25H9V21h3.47v-6.32c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.91 2.07 3.4V21H21v-7.31Z" />
          </svg>
        </a>
      </nav>
    </main>
  );
}
