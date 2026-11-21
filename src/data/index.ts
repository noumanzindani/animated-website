import type { Locale } from "@/i18n/config";
import type { ImageAsset, Insight, Principle, Project, Service, Stat, Testimonial } from "@/types";
import { services } from "./services";
import { projects } from "./projects";
import { insights } from "./insights";
import { principles, stats, testimonials } from "./company";
import { images, type ImageKey } from "./images";
import {
  imageAltsAr,
  insightsAr,
  principlesAr,
  projectsAr,
  servicesAr,
  statLabelsAr,
  testimonialsAr,
} from "./ar";

export type Content = {
  services: Service[];
  projects: Project[];
  insights: Insight[];
  stats: Stat[];
  testimonials: Testimonial[];
  principles: Principle[];
  images: Record<ImageKey, ImageAsset>;
};

/** Throws at build time (static prerender) if a translation is missing. */
function need<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error(`Missing Arabic translation: ${what}`);
  return value;
}

function localizedImages(alts: Record<ImageKey, string>): Record<ImageKey, ImageAsset> {
  const out = {} as Record<ImageKey, ImageAsset>;
  for (const key of Object.keys(images) as ImageKey[]) out[key] = { ...images[key], alt: alts[key] };
  return out;
}

const arImages = localizedImages(imageAltsAr);
const withArImage = <T extends { image: ImageAsset }>(item: T): T => {
  const key = (Object.keys(images) as ImageKey[]).find((k) => images[k].src === item.image.src);
  return { ...item, image: key ? arImages[key] : item.image };
};

const content: Record<Locale, Content> = {
  en: { services, projects, insights, stats, testimonials, principles, images },
  ar: {
    services: services.map((s) => ({ ...s, ...need(servicesAr[s.slug], `service ${s.slug}`) })),
    projects: projects.map((p) => withArImage({ ...p, ...need(projectsAr[p.slug], `story ${p.slug}`) })),
    insights: insights.map((i) => withArImage({ ...i, ...need(insightsAr[i.slug], `article ${i.slug}`) })),
    stats: stats.map((s, i) => ({ ...s, label: need(statLabelsAr[i], `stat ${i}`) })),
    testimonials: testimonials.map((t, i) => ({ ...t, ...need(testimonialsAr[i], `testimonial ${i}`) })),
    principles: principles.map((p, i) => ({ ...p, ...need(principlesAr[i], `principle ${i}`) })),
    images: arImages,
  },
};

/** All content collections for a locale. Slugs, images, dates and figures are shared across locales. */
export const getContent = (locale: Locale): Content => content[locale];

export const getService = (locale: Locale, slug: string) => content[locale].services.find((s) => s.slug === slug);
export const getProject = (locale: Locale, slug: string) => content[locale].projects.find((p) => p.slug === slug);
export const getInsight = (locale: Locale, slug: string) => content[locale].insights.find((i) => i.slug === slug);
