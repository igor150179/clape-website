import { WHATSAPP_URL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/page-meta";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProductShot } from "@/components/ui/ProductShot";
import { PageHero } from "@/components/ui/PageHero";

export const metadata = buildPageMetadata({
  title: "Pedra Biscotto Saputo | CLAPE — Forno de Pizza Napolitana",
  description:
    "Descubra por que a pedra Biscotto Saputo italiana legítima é superior à refratária comum. A alma napolitana do forno CLAPE.",
  canonicalPath: "/biscotto",
  ogImagePath: "/images/pedra-biscotto.jpg",
  ogImageAlt: "Pedra Biscotto Saputo no forno CLAPE",
});

export default function BiscottoPage() {
  return (
    <>
      <PageHero
        title="A pedra que define a pizza napolitana"
        subtitle="Biscotto Saputo italiana legítima — não é refratária comum. É a diferença entre uma pizza boa e uma pizza inesquecível."
      />

      <section className="bg-clape-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn>
              {/* Quadrada: o arquivo é 1600 × 1618. Em caixa 4/3 sobravam
                  tarjas brancas dos dois lados. 09/12/2026. */}
              <ProductShot
                src="/images/pedra-biscotto.jpg"
                alt="Close da pedra Biscotto Saputo no forno CLAPE"
                aspect="square"
              />
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="space-y-6 text-base leading-relaxed text-clape-dark/80 sm:text-lg">
                <h2 className="font-display text-2xl font-semibold text-clape-dark sm:text-3xl">
                  O que é a Biscotto Saputo?
                </h2>
                <p>
                  A Biscotto di Sorrento, da Saputo, é a pedra porosa usada há gerações
                  nos fornos das pizzarias de Nápoles. É argila da península
                  sorrentina, queimada em baixa temperatura — e é a mesma pedra que
                  vem no CLAPE, importada da Itália.
                </p>
                <p>
                  Sua estrutura microporosa absorve a umidade da massa e libera calor de
                  forma gradual e uniforme. O resultado é a base perfeita: cozida por
                  baixo sem queimar, com cornetta aerada e leve carbonização no cornicione.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-clape-dark py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold text-clape-cream sm:text-3xl">
              Biscotto vs. Cordierite: a diferença real
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mt-10 space-y-8">
              <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
                <h3 className="font-display text-lg font-semibold text-clape-orange">
                  Cordierite (fornos convencionais)
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-clape-cream/75 sm:text-base">
                  Pedra refratária industrial, densa e de baixa porosidade. Esquenta rápido
                  mas de forma irregular. Tende a queimar a base antes do cornicione estar
                  pronto. Comum em fornos de produção em massa importados.
                </p>
              </article>

              <article className="rounded-2xl border border-clape-orange/30 bg-clape-orange/10 p-6 sm:p-8">
                <h3 className="font-display text-lg font-semibold text-clape-amber">
                  Biscotto Saputo (forno CLAPE)
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-clape-cream/85 sm:text-base">
                  Pedra porosa de origem vulcânica, curada artesanalmente na Itália.
                  Distribui calor de forma homogênea, não queima a massa e permite a
                  autêntica leopardatura napolitana. Inclusa de fábrica em cada forno CLAPE
                  — sem upgrade, sem custo extra.
                </p>
              </article>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-clape-cream py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display text-2xl font-semibold text-clape-dark sm:text-3xl">
              A Biscotto vem inclusa no CLAPE
            </h2>
            <p className="mt-4 text-base leading-relaxed text-clape-dark/70 sm:text-lg">
              Não vendemos a pedra separadamente. Ela faz parte da engenharia do forno —
              calibrada, testada e pronta para entregar pizza napolitana autêntica desde o
              primeiro uso.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-clape-orange px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-clape-amber hover:shadow-glow-lg"
            >
              Falar com a CLAPE
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
