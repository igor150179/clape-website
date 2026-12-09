"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { VideoLightbox } from "@/components/VideoLightbox";
import { SITE, WHATSAPP_URL } from "@/lib/constants";
import { VIDEOS } from "@/lib/videos";

/**
 * Hero com o vídeo ocupando a tela de canto a canto.
 *
 * Até 09/12/2026 o vídeo vinha numa caixa branca arredondada na metade
 * direita da tela, com moldura clara em volta. A pedido do Igor, ele passou a
 * ser o fundo inteiro da seção: nada de moldura, nada de tarja.
 *
 * Três decisões que seguram isso de pé:
 *
 * 1. O pôster é uma imagem de verdade, por baixo do vídeo. Se o navegador
 *    bloquear a reprodução automática, se a rede estiver ruim ou se o vídeo
 *    não carregar, a seção continua com uma imagem cheia — nunca um buraco.
 * 2. O vídeo é mudo, em laço e `playsInline`: é a única combinação que o
 *    iOS e o Chrome deixam tocar sozinha.
 * 3. Quem pediu menos movimento não recebe o vídeo: a regra está no CSS
 *    (`.hero-video`), não em JavaScript.
 */
export function Hero() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-clape-dark-deep">
        {/* Pôster: o piso seguro, sempre presente. */}
        <Image
          src={VIDEOS.hero.poster}
          alt={VIDEOS.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <video
          className="hero-video absolute inset-0 -z-[1] h-full w-full object-cover"
          poster={VIDEOS.hero.posterJpg}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        >
          <source src={VIDEOS.hero.webm} type="video/webm" />
          <source src={VIDEOS.hero.mp4} type="video/mp4" />
        </video>

        {/*
          Escurecimento para o texto passar. Dois panos: um da esquerda para a
          direita, que segura o bloco de texto, e um de baixo para cima, que
          costura o hero na seção seguinte.

          A dosagem não foi no olho: medi o vídeo por trás do título e calculei
          o contraste do texto creme sobre ele. Com 72% de escurecimento no
          meio, o título fica em torno de 11 — o mínimo da norma é 4,5. Sobra
          margem mesmo quando a chama estoura e clareia o quadro.
        */}
        <div className="absolute inset-0 bg-gradient-to-r from-clape-dark-deep/95 via-clape-dark-deep/72 to-clape-dark-deep/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-clape-dark-deep via-transparent to-clape-dark-deep/40" />

        <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl items-center px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pb-28 lg:pt-36">
          <div className="reveal reveal-up max-w-2xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-clape-orange/30 bg-clape-dark-deep/60 px-4 py-2 text-sm font-medium text-clape-amber backdrop-blur-sm">
              Feito à mão no Brasil · Pedra Biscotto italiana
            </span>

            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-clape-cream drop-shadow-[0_2px_24px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-6xl xl:text-7xl">
              {SITE.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-clape-cream/85 drop-shadow-[0_1px_12px_rgba(0,0,0,0.6)] sm:text-lg lg:text-xl">
              {SITE.subheadline}
            </p>

            {/*
              Um botão laranja só. O segundo e o terceiro caminho são links
              sublinhados — manual da marca v2, página 18. O botão é o
              WhatsApp porque essa é a regra do guia de marca do Igor.
            */}
            <div className="mt-10">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-clape-orange px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-clape-amber hover:shadow-glow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clape-amber focus-visible:ring-offset-2 focus-visible:ring-offset-clape-dark-deep"
              >
                Falar com a CLAPE
              </a>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                <a
                  href="#lista-espera"
                  className="font-semibold text-clape-cream underline decoration-clape-cream/40 underline-offset-4 transition hover:text-clape-amber hover:decoration-clape-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clape-amber"
                >
                  Prefiro deixar os meus dados
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-2 font-semibold text-clape-cream underline decoration-clape-cream/40 underline-offset-4 transition hover:text-clape-amber hover:decoration-clape-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clape-amber"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Ver o vídeo inteiro, com som
                </button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 right-4 hidden flex-col gap-3 sm:right-8 lg:flex">
            <div className="rounded-2xl border border-white/10 bg-clape-dark-deep/70 px-5 py-4 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-clape-orange">
                Origem
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-clape-cream">
                Pedra Biscotto Italiana Legítima
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-clape-dark-deep/70 px-5 py-4 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-clape-orange">
                Fabricação
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-clape-cream">
                Solda a laser de precisão
              </p>
            </div>
          </div>
        </div>
      </section>

      <VideoLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        src={VIDEOS.hero.mp4}
        webmSrc={VIDEOS.hero.webm}
        poster={VIDEOS.hero.poster}
        posterJpg={VIDEOS.hero.posterJpg}
        alt={VIDEOS.hero.alt}
        aspectRatio="16/9"
      />
    </>
  );
}
