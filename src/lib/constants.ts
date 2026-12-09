export const SITE = {
  name: "CLAPE",
  title: "CLAPE | Forno de Pizza Napolitana Artesanal",
  description:
    "Forno de pizza napolitana artesanal brasileiro com pedra Biscotto italiana legítima. Compacto, feito à mão, uma unidade por vez. Entre na lista de espera.",
  // Encurtado em 09/12/2026, a pedido do Diretor de Arte: com a Jost, a
  // frase anterior ("O fogo de Nápoles, feito à mão para a sua mesa.")
  // ocupava quatro linhas e um terço do hero. O "feito à mão" não se perdeu:
  // desceu para a linha de apoio, onde cabe sem competir com o título.
  headline: "O fogo de Nápoles na sua mesa.",
  subheadline:
    "Feito à mão, um a um, no Brasil — pedra Biscotto Saputo legítima, dupla cúpula e solda a laser invisível. Para reunir quem você ama.",
  availability:
    "Cada CLAPE é montado conforme a demanda. De tempos em tempos, unidades prontas saem do ateliê para entrega imediata.",
} as const;

export const WHATSAPP_URL = "https://wa.me/5511947632211";
export const INSTAGRAM_URL = "https://www.instagram.com/clape.forno/";
export const FACEBOOK_URL = "https://www.facebook.com/p/Clape-61556664961261/";
export const YOUTUBE_URL = "https://www.youtube.com/@clapeforno";

/** Checkout Hotmart — produto Pizza Começa na Farinha */
export const FARINHA_CHECKOUT_URL =
  "https://pay.hotmart.com/N107038173E?checkoutMode=2";
export const CONTACT_EMAIL = "contato@clape.com.br";
export const FARINHA_SUPPORT_EMAIL = CONTACT_EMAIL;

// Cinco itens, não sete. "Engenharia" e "Fabricação" saíram do menu em
// 09/12/2026, por indicação do Diretor de Arte: com o logo maior eram dez
// elementos na primeira faixa da tela, e as duas prometem a mesma coisa para
// quem está chegando. As seções continuam no lugar, logo abaixo de "O Forno".
export const NAV_LINKS = [
  { label: "O Forno", href: "/#diferenciais" },
  { label: "O Padrão CLAPE", href: "/#padrao" },
  { label: "A Pedra Biscotto", href: "/#biscotto" },
  { label: "História", href: "/historia" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const PIZZA_STYLES = [
  "Napolitana",
  "Romana",
  "Genovesa",
  "Pan",
  "Chicago Deep Dish",
  "Paulistana",
  "Siciliana",
  "Nova-iorquina",
  "Calzone",
  "Focaccia",
] as const;

export const GALLERY_IMAGES = [
  {
    src: "/images/forno-frontal.jpg",
    alt: "Forno CLAPE — vista frontal com câmara e pedra Biscotto visíveis",
  },
  {
    src: "/images/forno-frontal-2.jpg",
    alt: "Forno CLAPE — ângulo frontal alternativo com acabamento premium",
  },
  {
    src: "/images/pedra-biscotto.jpg",
    alt: "Close da pedra Biscotto Saputo e controles cromados do CLAPE",
  },
  {
    src: "/images/chamine-lateral.jpg",
    alt: "Chaminé lateral com logo clapé cortado a laser",
  },
  {
    src: "/images/detalhe-entrada-oxigenio.jpg",
    alt: "Detalhe da ventilação e entrada de oxigênio do forno CLAPE",
  },
  {
    src: "/images/forno-lateral-tras.jpg",
    alt: "Vista lateral traseira do forno CLAPE — estrutura e branding",
  },
] as const;
