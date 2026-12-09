import type { ReactNode } from "react";
import { PremiumVideo } from "@/components/PremiumVideo";
import type { VideoAspectRatio } from "@/components/PremiumVideo";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProductShot } from "@/components/ui/ProductShot";
import { cn } from "@/lib/utils";

type ZigZagSectionProps = {
  videoPosition: "left" | "right";
  /** Caminho do vídeo. Sem ele, use `imageSrc`: a seção mostra foto. */
  src?: string;
  poster?: string;
  posterJpg?: string;
  webmSrc?: string;
  /** Foto real, para seção que ainda não tem filmagem. */
  imageSrc?: string;
  aspectRatio?: VideoAspectRatio;
  videoAlt: string;
  children: ReactNode;
  className?: string;
};

export function ZigZagSection({
  videoPosition,
  src,
  poster,
  posterJpg,
  webmSrc,
  imageSrc,
  aspectRatio = "4/5",
  videoAlt,
  children,
  className,
}: ZigZagSectionProps) {
  const video = (
    <FadeIn direction={videoPosition === "left" ? "right" : "left"}>
      {src && poster ? (
        <PremiumVideo
          src={src}
          poster={poster}
          posterJpg={posterJpg}
          webmSrc={webmSrc}
          aspectRatio={aspectRatio}
          alt={videoAlt}
        />
      ) : (
        <ProductShot
          src={imageSrc ?? "/images/forno-frontal.jpg"}
          alt={videoAlt}
          aspect="square"
        />
      )}
    </FadeIn>
  );

  const content = (
    <FadeIn delay={0.12} direction={videoPosition === "left" ? "left" : "right"}>
      {children}
    </FadeIn>
  );

  return (
    <div
      className={cn(
        "grid items-center gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-24",
        className,
      )}
    >
      <div className={cn(videoPosition === "right" && "lg:order-2")}>{video}</div>
      <div className={cn(videoPosition === "right" && "lg:order-1")}>{content}</div>
    </div>
  );
}
