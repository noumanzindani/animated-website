import type { Social } from "../data/facts";

export type SocialLink = { network: keyof Social; href: string };

const ORDER = ["instagram", "facebook", "x", "tiktok", "linkedin", "youtube"] as const satisfies readonly (keyof Social)[];

/** The profiles that are set, in a fixed order. Unset networks are left out. */
export const socialLinks = (social: Social): SocialLink[] =>
  ORDER.flatMap((network) => {
    const href = social[network];
    return href ? [{ network, href }] : [];
  });
