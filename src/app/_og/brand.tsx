import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { EMBLEM_PATHS, EMBLEM_VIEWBOX } from "@/components/ui/Logo";

// Shared by the generated share image and logo (next/og, rendered at build).
// ImageResponse can't read woff2, so Sora ships here as woff (OFL, via Fontsource).
export async function soraFonts() {
  const dir = join(process.cwd(), "src/app/_og");
  const [semibold, bold] = await Promise.all([
    readFile(join(dir, "sora-600.woff")),
    readFile(join(dir, "sora-700.woff")),
  ]);
  return [
    { name: "Sora", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Sora", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}

export const brand = {
  navy: "#101d36",
  navyDeep: "#0a1426",
  mist: "#f4f6f5",
  teal: "#00bfa6",
  lime: "#a6e85b",
  slateLight: "#97a3b8",
};

/** The emblem as plain SVG for Satori. `top` is the bar that follows the surface. */
export function EmblemSvg({ width, top }: { width: number; top: string }) {
  const [, , w, h] = EMBLEM_VIEWBOX.split(" ").map(Number);
  return (
    <svg width={width} height={Math.round((width * h) / w)} viewBox={EMBLEM_VIEWBOX}>
      <path d={EMBLEM_PATHS.top} fill={top} />
      <path d={EMBLEM_PATHS.middle} fill={brand.teal} />
      <path d={EMBLEM_PATHS.bottom} fill={brand.lime} />
    </svg>
  );
}
