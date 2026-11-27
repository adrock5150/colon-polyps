import { ImageResponse } from "next/og";

/**
 * The picture shown when a page is shared (Open Graph / social cards): the
 * page title on chart paper, with the hub's chart number and the site
 * address along the bottom rule. Drawn at build time, one per page, by the
 * `opengraph-image.tsx` files beside each route.
 *
 * It uses the font that ships with `next/og`, not the site's heading font:
 * the image renderer needs a .ttf/.otf/.woff file, and the project does not
 * carry one for Oswald. To match the site, add the font file to the project
 * and pass it in `fonts` below.
 */

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };
export const SHARE_IMAGE_TYPE = "image/png";
export const SHARE_IMAGE_ALT = "Title card from Colon Polyps Guide";

// Same values as the light theme in `globals.css`. The renderer cannot read
// CSS variables, so they are repeated here.
const PAPER = "#efede7";
const INK = "#1b2a2e";
const BLUE = "#1f4e5f";
const GRID_LINE = "rgba(31, 78, 95, 0.12)";

type ShareImageInput = {
  title: string;
  /** Text at the bottom left: the hub's name, or the site's on pages outside a hub. */
  label: string;
  /** The hub's chart number, shown as a badge before the label. */
  chartNumber?: number;
};

export function renderShareImage({ title, label, chartNumber }: ShareImageInput) {
  const fontSize = title.length > 58 ? 62 : title.length > 34 ? 72 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 80px 0",
          color: INK,
          backgroundColor: PAPER,
          backgroundImage: `linear-gradient(${GRID_LINE} 2px, transparent 2px), linear-gradient(90deg, ${GRID_LINE} 2px, transparent 2px)`,
          backgroundSize: "40px 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            maxWidth: 1040,
            fontSize,
            lineHeight: 1.12,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `6px solid ${BLUE}`,
            padding: "30px 0 40px",
            fontSize: 30,
            color: BLUE,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {chartNumber !== undefined ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 52,
                  height: 52,
                  marginRight: 18,
                  borderRadius: 26,
                  backgroundColor: BLUE,
                  color: PAPER,
                  fontSize: 28,
                }}
              >
                {chartNumber}
              </div>
            ) : null}
            <div style={{ display: "flex", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              {label}
            </div>
          </div>
          <div style={{ display: "flex" }}>colon-polyps.com</div>
        </div>
      </div>
    ),
    SHARE_IMAGE_SIZE
  );
}
