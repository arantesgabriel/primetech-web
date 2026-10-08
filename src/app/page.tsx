import Image from "next/image";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { AnalysisForm } from "@/components/landing/analysis-form";
import { CeoStory, FAQ } from "@/components/landing/sections";
import { SegmentExplorer } from "@/components/landing/segment-explorer";
import { Metrics } from "@/components/landing/metrics";
import { Simulator } from "@/modules/solar-simulator/components/simulator";
import { SolarJourneyProvider } from "@/components/landing/solar-journey";
import { Process } from "@/components/landing/process";
import { Motion } from "@/components/landing/motion";
import { contact } from "@/shared/config/contact";

export default function Home() {
  return (
    <SolarJourneyProvider>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <Motion />
      <main id="conteudo">
        <Hero />
        <SegmentExplorer />
        <Process />
        <CeoStory />
        <Metrics />
        <Simulator />
        <FAQ />
        <AnalysisForm />
      </main>
      <footer className="site-footer">
        <div className="footer-inner container">
          <div className="footer-top">
            <a
              href="#inicio"
              className="wordmark"
              aria-label="Primetech — voltar ao início"
            >
              <Image
                src="/brand/primetech-wordmark.webp"
                alt="Primetech"
                width={440}
                height={39}
              />
            </a>
            <p className="footer-signature">
              Isso é Prime.
              <br />
              <span>Isso é Tech.</span>
            </p>
          </div>
          <div className="footer-bottom">
            <p className="footer-copyright">
              © {new Date().getFullYear()} Primetech Fotovoltaica
            </p>
            <nav aria-label="Navegação do rodapé">
              <a href="#solucoes">Soluções</a>
              <a href="#historia">Nossa história</a>
              <a href="#duvidas">Dúvidas</a>
            </nav>
            <nav className="footer-social" aria-label="Redes sociais">
              <a
                href={contact.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Primetech no Facebook — abre em nova aba"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href={contact.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Primetech no LinkedIn — abre em nova aba"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M6.5 8.2A1.9 1.9 0 1 0 6.5 4.4a1.9 1.9 0 0 0 0 3.8ZM4.9 9.6h3.2v9.9H4.9V9.6Zm5.2 0h3.1V11h.1c.4-.8 1.5-1.7 3.1-1.7 3.3 0 3.9 2.1 3.9 4.8v5.4H17v-4.8c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6v4.9h-3.2V9.6Z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </SolarJourneyProvider>
  );
}
