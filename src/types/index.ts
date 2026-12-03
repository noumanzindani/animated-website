export type NavItem = { href: string; label: string };

/** Local image under /public/images with intrinsic size and required alt text. */
export type ImageAsset = {
  src: `/images/${string}`;
  width: number;
  height: number;
  alt: string;
  /** Focal point for object-cover crops (CSS object-position). */
  position?: string;
};
