import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/constants";
import { getDictionary } from "@/i18n";

const SITE_TAGLINE = getDictionary("en").meta.tagline;
import { brand, EmblemSvg, soraFonts } from "../_og/brand";

// Share card for every route, referenced from pageMetadata() (lib/metadata.ts).
// A plain route at a fixed URL: with route groups, the opengraph-image file
// convention gets a hashed path that page metadata can't point to.
const size = { width: 1200, height: 630 };

// Read once at module scope so the image is prerendered at build (reading
// inside the handler counts as request-time I/O under Cache Components).
const fonts = await soraFonts();

export function GET() {
  // Two set lines, like the hero: "Money, moved" / "with care." (last word in teal).
  const words = SITE_TAGLINE.split(" ");
  const [line1, line2, accent] = [words.slice(0, -2).join(" "), words.at(-2), words.at(-1)];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: brand.navy,
          color: brand.mist,
          fontFamily: "Sora",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <EmblemSvg width={76} top={brand.mist} />
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "0.14em" }}>{SITE_NAME.toUpperCase()}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 600, lineHeight: 1.02, letterSpacing: "-0.045em" }}>
          <div style={{ display: "flex" }}>{line1}</div>
          <div style={{ display: "flex" }}>
            {line2}&nbsp;<span style={{ color: brand.teal }}>{accent}</span>
          </div>
        </div>
        <div style={{ display: "flex", width: 160, height: 6, background: brand.lime, borderRadius: 3 }} />
      </div>
    ),
    { ...size, fonts },
  );
}
