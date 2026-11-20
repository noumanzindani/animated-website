export type NavItem = { href: string; label: string };

/** Local image under /public/images with intrinsic size and required alt text. */
export type ImageAsset = {
  src: `/images/${string}`;
  width: number;
  height: number;
  alt: string;
};

/**
 * Everything shown on the site is sample content until real brand
 * information is supplied. `isSample: true` makes the UI render a visible
 * "Sample" marker on factual claims (stats, quotes, results, articles).
 */
type Content = { isSample: boolean };

/** A product capability (shown at /services). */
export type Service = Content & {
  slug: string;
  index: string; // "01", "02"…
  title: string;
  summary: string;
  body: string[];
  features: string[];
};

/** A use-case story (shown at /projects). */
export type Project = Content & {
  slug: string;
  title: string;
  audience: string;
  summary: string;
  body: string[];
  image: ImageAsset;
};

export type Insight = Content & {
  slug: string;
  title: string;
  category: string;
  date: string; // ISO date
  readingMinutes: number;
  summary: string;
  body: string[];
  image: ImageAsset;
};

export type Stat = Content & {
  value: number;
  /** false: render the figure as-is, no count-up (e.g. "24/7"). */
  count?: boolean;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type Testimonial = Content & {
  quote: string;
  name: string;
  role: string;
};

export type Principle = Content & {
  title: string;
  body: string;
};
