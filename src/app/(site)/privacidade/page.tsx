import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/page-meta";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageHero } from "@/components/ui/PageHero";

export const metadata = buildPageMetadata({
  title: "Privacidade e contato | CLAPE",
  description:
    "Quem responde pelo site da CLAPE, quais dados são coletados, para que servem e como pedir a exclusão.",
  canonicalPath: "/privacidade",
});

const ATUALIZADO = "8 de dezembro de 2026";

export default function PrivacidadePage() {
  return (
    <>
      <PageHero
        title="Privacidade e contato"
        subtitle="Em português claro: quem está do outro lado, o que o site guarda e como falar comigo."
      />

      <section className="bg-clape-cream py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="space-y-10 text-base leading-relaxed text-clape-dark/80 sm:text-lg">
              <div>
                <h2 className="font-display text-2xl font-semibold text-clape-dark">
                  Quem responde por este site
                </h2>
                <p className="mt-4">
                  O CLAPE é um projeto de <strong>Igor Oliveira</strong>, pessoa
                  física, em São Paulo (SP). O forno é projetado e montado por
                  mim, uma unidade por vez. Não existe loja, carrinho de compras
                  nem pagamento dentro deste site: toda conversa de compra
                  acontece diretamente comigo.
                </p>
                <p className="mt-4">
                  Contato:{" "}
                  <a
                    className="font-semibold text-clape-orange underline-offset-4 hover:underline"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>{" "}
                  ou{" "}
                  <a
                    className="font-semibold text-clape-orange underline-offset-4 hover:underline"
                    href={`mailto:${CONTACT_EMAIL}`}
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-clape-dark">
                  O que este site coleta
                </h2>
                <p className="mt-4">
                  Só o que você escreve no formulário de reserva: nome, e-mail,
                  WhatsApp, cidade e o tipo de interesse. Esses dados são usados
                  para uma coisa — eu entrar em contato com você sobre o forno.
                  Não são vendidos, não são cedidos a terceiros e não entram em
                  nenhuma lista de disparo automático.
                </p>
                <p className="mt-4">
                  O site <strong>não usa cookies</strong>, não tem pixel de rede
                  social e não carrega rastreador de terceiros. Se isso mudar,
                  esta página muda junto, com a data lá embaixo.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-clape-dark">
                  Área das calculadoras
                </h2>
                <p className="mt-4">
                  Quem compra o eBook <em>Pizza Começa na Farinha</em> recebe
                  acesso às calculadoras. Ali o site guarda o e-mail da compra e
                  um código de acesso temporário, só para confirmar que é você.
                  As contas vêm da Hotmart, que é quem processa o pagamento.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-clape-dark">
                  Seus direitos
                </h2>
                <p className="mt-4">
                  Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você
                  pode pedir a qualquer momento para ver, corrigir ou apagar os
                  seus dados. Escreva para{" "}
                  <a
                    className="font-semibold text-clape-orange underline-offset-4 hover:underline"
                    href={`mailto:${CONTACT_EMAIL}`}
                  >
                    {CONTACT_EMAIL}
                  </a>{" "}
                  pedindo isso, e eu apago. Sem formulário, sem burocracia.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-clape-dark">
                  Sobre o que está escrito no site
                </h2>
                <p className="mt-4">
                  As descrições técnicas do forno são as do projeto. Onde não
                  houver ensaio ou certificado emitido por terceiro, o site não
                  afirma certificação nem conformidade com norma. Medidas,
                  temperaturas e tempos de forno variam com o gás, a altitude, a
                  massa e o dia — o que você lê aqui é referência, não garantia
                  de resultado.
                </p>
              </div>

              <p className="border-t border-clape-dark/10 pt-8 text-sm text-clape-dark/50">
                Atualizado em {ATUALIZADO}.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
