"use client";

import { useRef, useState } from "react";
import type { CeoStoryAsset } from "@/shared/config/ceo-story";

export function StoryVideo({ asset }: { asset: CeoStoryAsset }) {
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<
    "poster" | "playing" | "paused" | "ended" | "error"
  >("poster");

  return (
    <div
      className="story-player"
      data-playing={state === "playing"}
      data-state={state}
    >
      <video
        ref={video}
        poster={asset.poster}
        controls={state !== "poster"}
        preload="none"
        playsInline
        aria-label={`Nossa história, com ${asset.name}, ${asset.role}`}
        onPlay={() => setState("playing")}
        onPause={() => setState("paused")}
        onEnded={() => setState("ended")}
        onError={() => setState("error")}
      >
        <source src={asset.src} type="video/mp4" />
        {asset.captions && (
          <track
            kind="captions"
            src={asset.captions}
            srcLang="pt-BR"
            label="Português"
            default
          />
        )}
        Seu navegador não suporta este vídeo.
      </video>
      {state === "poster" && (
        <button
          className="story-play"
          type="button"
          onClick={() => {
            video.current?.play().catch(() => setState("paused"));
          }}
          aria-label="Reproduzir vídeo: conhecer nossa história"
        >
          <span aria-hidden="true">▶</span>Conhecer nossa história
        </button>
      )}
      {state !== "poster" && state !== "error" && (
        <button
          className="story-pause"
          type="button"
          aria-label={state === "playing" ? "Pausar vídeo" : "Continuar vídeo"}
          onClick={() => {
            if (state === "playing") video.current?.pause();
            else video.current?.play().catch(() => setState("paused"));
          }}
        >
          {state === "playing" ? "Pausar" : "Continuar"}
        </button>
      )}
      {state === "error" && (
        <p className="story-error" role="status">
          Não foi possível carregar o vídeo. Você pode conhecer a Prime na
          conversa com a equipe.
        </p>
      )}
    </div>
  );
}
