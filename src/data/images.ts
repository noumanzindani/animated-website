import type { ImageAsset } from "@/types";

// Full-size photos (long edge ≤ 2400px), served through next/image.
// Sources and licences: public/images/CREDITS.md. Business photos and the app
// screen are the owner's; the rest are Unsplash License (free commercial use).
// `position` is the focal point for object-cover crops.
export const images = {
  heroSender: { src: "/images/hero-night.jpg", width: 2400, height: 1600, position: "40% 62%", alt: "A man in silhouette at night, his face lit by his phone, city lights behind him" },
  homeFamily: { src: "/images/home-family.jpg", width: 2400, height: 1350, position: "55% 50%", alt: "A man on a video call with a woman and a child on his laptop" },
  trustArcade: { src: "/images/trust-arcade.jpg", width: 1400, height: 1867, alt: "A long red-brick arcade with arched windows in Sudan" },
  aboutNileBoat: { src: "/images/about-nile-boat.jpg", width: 1400, height: 1867, position: "40% 60%", alt: "A red boat on the Nile in Sudan, framed by the branches of a tree" },
  sendNileDusk: { src: "/images/send-nile-dusk.jpg", width: 2400, height: 1461, position: "35% 65%", alt: "A small teal boat moored on the Nile in Sudan at dusk" },
  appDashboard: { src: "/images/app-dashboard.webp", width: 1095, height: 1436, alt: "The Fastrans app home screen in Arabic, showing a wallet balance and international transfers" },
  teamStreet: { src: "/images/team-street.jpg", width: 1639, height: 960, position: "50% 35%", alt: "Four members of the Fastrans team in branded shirts and caps on a street" },
  homeCall: { src: "/images/home-call.jpg", width: 1536, height: 1024, position: "45% 35%", alt: "A man smiling as he talks on his phone" },
  aboutCouple: { src: "/images/about-couple.jpg", width: 1130, height: 1392, position: "50% 40%", alt: "An older woman and man smiling on a sandy street, each with a hand on the heart" },
  bankakShop: { src: "/images/guide-bankak-shop.jpg", width: 1181, height: 1332, position: "50% 48%", alt: "A man holding a mobile phone and a shopkeeper pass banknotes across a spice stall in a busy market" },
  contactPhone: { src: "/images/contact-phone.webp", width: 750, height: 350, position: "30% 50%", alt: "A man smiling as he reads a message on his phone at home" },
  guideBankak: { src: "/images/guide-bankak.jpg", width: 2400, height: 1266, alt: "A hand holding a phone, lit by a teal and green glow" },
  guideRates: { src: "/images/guide-rates.jpg", width: 2400, height: 1760, alt: "A sandy street in Sudan in golden evening light, with an old yellow car" },
  guideSanctions: { src: "/images/guide-sanctions.jpg", width: 2400, height: 1600, alt: "Papers and a pen on a wooden table" },
  /** Decorative background of the closing band (rendered with alt=""). */
  ctaDusk: { src: "/images/cta-dusk.jpg", width: 2400, height: 1200, alt: "Dusk over water" },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
