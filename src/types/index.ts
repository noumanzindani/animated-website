export type NavItem = { href: string; label: string };

export type Service = {
  slug: string;
  title: string;
  summary: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  summary: string;
  body: string;
  image?: string; // path under /public/images
};

export type Insight = {
  slug: string;
  title: string;
  date: string; // ISO date
  summary: string;
  body: string;
};
