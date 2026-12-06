import Image from "next/image";
import type { ImageAsset } from "@/types";
import { Container } from "./Container";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * A wide photo between an inner page's header and its first section:
 * 16:9, two-thirds width and offset on desktop, full width on phones.
 */
export function PageFigure({ image, eager = false, className }: { image: ImageAsset; eager?: boolean; className?: string }) {
  return (
    <Container className={className}>
      <figure className="lg:ms-[16.666%] lg:w-2/3">
        <ImageReveal className="aspect-[16/9] rounded-media">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading={eager ? "eager" : undefined}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover"
            style={{ objectPosition: image.position }}
          />
        </ImageReveal>
      </figure>
    </Container>
  );
}
