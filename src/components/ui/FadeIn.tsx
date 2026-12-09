import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  /** Atraso em segundos. Vira um deslocamento na faixa de revelação. */
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
};

/**
 * Revela o conteúdo conforme ele entra na tela.
 *
 * O conteúdo nasce VISÍVEL e a animação é um acréscimo feito só em CSS, com
 * linha do tempo de scroll. Antes de 09/12/2026 este componente usava
 * framer-motion com `opacity: 0` no HTML do servidor: a página inteira
 * dependia do JavaScript rodar para aparecer, e ficava em branco quando ele
 * não rodava. Agora, se nada funcionar, o pior caso é não ter animação.
 *
 * Não é mais um componente de cliente: não envia JavaScript nenhum.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
}: FadeInProps) {
  // Cada 0,1 s de atraso empurra o fim da faixa em 4%, o que recria o
  // escalonamento sem temporizador e sem JavaScript.
  const end = Math.min(26 + delay * 40, 70);

  return (
    <div
      className={cn("reveal", `reveal-${direction}`, className)}
      style={{ "--reveal-end": `${end}%` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
