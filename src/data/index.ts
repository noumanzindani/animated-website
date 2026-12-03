import type { Locale } from "@/i18n/config";
import type { ImageAsset } from "@/types";
import { images, type ImageKey } from "./images";
import { imageAltsAr } from "./ar";

/**
 * Shared, language-independent data. Page copy lives in src/i18n; business
 * facts live in src/data/facts.ts. Images are shared, with alt text per language.
 */
export type Content = { images: Record<ImageKey, ImageAsset> };

function localizedImages(alts: Record<ImageKey, string>): Record<ImageKey, ImageAsset> {
  const out = {} as Record<ImageKey, ImageAsset>;
  for (const key of Object.keys(images) as ImageKey[]) out[key] = { ...images[key], alt: alts[key] };
  return out;
}

const content: Record<Locale, Content> = {
  en: { images },
  ar: { images: localizedImages(imageAltsAr) },
};

export const getContent = (locale: Locale): Content => content[locale];
