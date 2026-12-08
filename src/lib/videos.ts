import type { VideoAspectRatio } from "@/components/PremiumVideo";

export type VideoAsset = {
  mp4: string;
  webm?: string;
  poster: string;
  posterJpg: string;
  aspectRatio: VideoAspectRatio;
  alt: string;
};

export const VIDEOS = {
  // Laços cortados em 08/12/2026 do programa de estúdio gravado pela própria
  // Clape (`Napolitana.mp4`). Mudos, em laço, só forno, chama, massa e mãos:
  // nenhum terceiro identificável, por falta de autorização de imagem.
  hero: {
    mp4: "/videos/hero-forno.mp4",
    webm: "/videos/hero-forno.webm",
    poster: "/videos/posters/hero-forno.webp",
    posterJpg: "/videos/posters/hero-forno.jpg",
    aspectRatio: "16/10",
    alt: "Forno CLAPE aceso, com a pizza assando sobre a pedra",
  },
  historia: {
    mp4: "/videos/historia.mp4",
    webm: "/videos/historia.webm",
    poster: "/videos/posters/historia.webp",
    posterJpg: "/videos/posters/historia.jpg",
    aspectRatio: "4/5",
    alt: "Molho de tomate sendo espalhado no disco de massa",
  },
  pedraBiscotto: {
    mp4: "/videos/pedra-biscotto.mp4",
    webm: "/videos/pedra-biscotto.webm",
    poster: "/videos/posters/pedra-biscotto.webp",
    posterJpg: "/videos/posters/pedra-biscotto.jpg",
    aspectRatio: "4/5",
    alt: "Pizza assando sobre a pedra Biscotto, dentro do forno CLAPE",
  },
  diferencialFogo: {
    mp4: "/videos/diferencial-fogo.mp4",
    webm: "/videos/diferencial-fogo.webm",
    poster: "/videos/posters/diferencial-fogo.webp",
    posterJpg: "/videos/posters/diferencial-fogo.jpg",
    aspectRatio: "16/9",
    alt: "Chama do forno CLAPE sobre a pizza, em alta temperatura",
  },
} satisfies Record<string, VideoAsset>;
