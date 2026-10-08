import Image from "next/image";
import { Arrow } from "./arrow";
import { contact } from "@/shared/config/contact";
import { ceoStory } from "@/shared/config/ceo-story";
import { StoryVideo } from "./story-video";

export { FAQ } from "./faq";

export function CeoStory() {
  return (
    <section
      id="historia"
      className="story-section section"
      data-header-theme="light"
      aria-labelledby="story-heading"
    >
      <div className="story-editorial container">
        <div className="story-intro">
          <p className="conversation-label">Por trás da tecnologia, pessoas.</p>
          <h2 id="story-heading">
            Antes de falar <br />
            de energia, <br />
            queremos nos <br />
            <em> apresentar.</em>
          </h2>
          <p className="supporting-copy">
            Experiência em energia solar. Clareza em cada escolha.
          </p>
          {ceoStory?.quote && <blockquote>{ceoStory.quote}</blockquote>}
          <a
            className="text-link"
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conheça a Prime na conversa <Arrow diagonal />
          </a>
        </div>
        {ceoStory ? (
          <StoryVideo asset={ceoStory} />
        ) : (
          <div
            className="story-placeholder"
            aria-label="Espaço reservado para o vídeo vertical do CEO. Vídeo ainda não disponível."
          >
            <Image
              src="/brand/primetech-wordmark.webp"
              width={440}
              height={39}
              alt="Primetech"
            />
            <p>
              Uma história
              <br />
              que começa
              <br />
              com <em>pessoas.</em>
            </p>
            <span>
              Vídeo do CEO
              <br />
              <strong>Ainda não disponível.</strong>
            </span>
          </div>
        )}
        <div className="story-identification">
          <span className="story-rule" aria-hidden="true" />
          <p>{ceoStory?.name ?? "Uma conversa com a liderança."}</p>
          <span>{ceoStory?.role ?? "Primetech Fotovoltaica"}</span>
          {ceoStory && <span>{ceoStory.duration}</span>}
        </div>
      </div>
    </section>
  );
}
