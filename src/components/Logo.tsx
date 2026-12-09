import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "negative" | "color";
};

// O manual da marca v2 (página 06) fixa 96 px de largura como mínimo em
// tela: abaixo disso a faixa do chapéu fica com menos de 2,9 px e some.
// O arquivo é 1024 × 544, proporção 1,88 — 96 px de largura pedem 51 px de
// altura. Por isso md e lg partem de 52 px. O tamanho sm só existe para
// lugares onde cabe apenas o símbolo.
const sizes = {
  sm: { image: "h-6" },
  md: { image: "h-[52px]" },
  lg: { image: "h-[52px] sm:h-[60px]" },
};

const sources = {
  negative: "/images/logo-negative.png",
  color: "/images/logo-color.png",
};

export function Logo({ className, size = "md", variant = "negative" }: LogoProps) {
  const s = sizes[size];

  return (
    <Image
      src={sources[variant]}
      alt="clapé — Forno de pizza napolitana artesanal"
      width={1024}
      height={544}
      className={cn(
        "w-auto shrink-0 object-contain",
        variant === "negative" && "drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]",
        s.image,
        className,
      )}
      priority
    />
  );
}
