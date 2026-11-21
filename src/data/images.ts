import type { ImageAsset } from "@/types";

// CC0 photos from StockSnap; see public/images/CREDITS.md.
// They are 960px previews: use them at roughly half-viewport width or less,
// or swap in full-resolution originals under the same file names.
export const images = {
  heroLightTrails: { src: "/images/hero-light-trails.jpg", width: 960, height: 640, alt: "Highway light trails below a city skyline at night" },
  introDeparture: { src: "/images/intro-departure.jpg", width: 960, height: 640, alt: "Silhouette of a traveller at an airport window" },
  aboutColumns: { src: "/images/about-columns.jpg", width: 960, height: 648, alt: "Receding concrete columns in black and white" },
  securityArches: { src: "/images/security-arches.jpg", width: 960, height: 1280, alt: "Stone arcade with arches in black and white" },
  usecaseFamily: { src: "/images/usecase-family.jpg", width: 960, height: 640, alt: "Travellers silhouetted in a bright airport lounge" },
  usecaseFreelance: { src: "/images/usecase-freelance.jpg", width: 960, height: 640, alt: "Laptop on a desk lit by a lamp at night" },
  usecaseBusiness: { src: "/images/usecase-business.jpg", width: 960, height: 640, alt: "City skyline reflected on water at dusk" },
  insightRates: { src: "/images/insight-rates.jpg", width: 960, height: 720, alt: "Warm out-of-focus lights" },
  insightCorridors: { src: "/images/insight-corridors.jpg", width: 960, height: 641, alt: "Airport gate corridor with amber signage" },
  insightSecurity: { src: "/images/insight-security.jpg", width: 960, height: 572, alt: "Blurred city lights at night" },
  peopleHarbor: { src: "/images/people-harbor.jpg", width: 960, height: 641, alt: "Person holding a phone by a harbour" },
  textureSilk: { src: "/images/texture-silk.jpg", width: 960, height: 640, alt: "Dark flowing silk texture" },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
