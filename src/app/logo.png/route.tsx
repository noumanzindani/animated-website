import { ImageResponse } from "next/og";
import { brand, EmblemSvg } from "../_og/brand";

// Raster logo for structured data (search engines want a bitmap, not SVG).
// Square, on the light brand surface, generated at build time.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: brand.mist }}>
        <EmblemSvg width={400} top={brand.navy} />
      </div>
    ),
    { width: 512, height: 512 },
  );
}
