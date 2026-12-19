import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/*
 * Draws the branded preview image shown when a page is shared on LinkedIn, Facebook,
 * WhatsApp or X. Built in code from the brand colours, so no design file is needed and
 * every programme and article gets its own image automatically. Generated once at build time.
 */

export const ogSize = { width: 1200, height: 630 };

const fontFile = (weight: 400 | 700 | 800) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/manrope/files/manrope-latin-${weight}-normal.woff`));

/** Cached, so the images can be drawn once at build time instead of on every request. */
async function readFonts() {
  "use cache";
  cacheLife("max");
  const files = await Promise.all([fontFile(400), fontFile(700), fontFile(800)]);
  return files.map((b) => new Uint8Array(b));
}

/** The image renderer needs each font as a standalone ArrayBuffer. */
const toArrayBuffer = (u: Uint8Array) => u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength) as ArrayBuffer;

export async function loadBrandFonts() {
  const [regular, bold, extraBold] = (await readFonts()).map(toArrayBuffer);
  return [
    { name: "Manrope", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Manrope", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Manrope", data: extraBold, weight: 800 as const, style: "normal" as const },
  ];
}

const C = { navy: "#152B36", gold: "#B89562", ivory: "#F5F2EB", mist: "#C3CCCE", line: "#2C4350" };

/** The "SL" monogram, drawn with plain boxes so the image renderer can draw it. */
function Monogram({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        border: `${Math.max(2, size / 28)}px solid ${C.gold}`,
        borderRadius: size / 16,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: C.gold,
      }}
    >
      <div style={{ fontSize: size * 0.4, fontWeight: 800, letterSpacing: -1, lineHeight: 1 }}>SL</div>
      <div style={{ width: size * 0.42, height: Math.max(2, size / 28), background: C.gold, marginTop: size * 0.08 }} />
    </div>
  );
}

export async function brandImage({ eyebrow, title }: { eyebrow?: string; title: string }) {
  const titleSize = title.length > 60 ? 58 : title.length > 36 ? 66 : 76;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: C.navy,
          color: C.ivory,
          padding: "64px 72px",
          fontFamily: "Manrope",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Monogram size={64} />
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.5 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          {eyebrow ? (
            <div style={{ fontSize: 22, fontWeight: 700, color: C.gold, letterSpacing: 4, textTransform: "uppercase" }}>
              {eyebrow}
            </div>
          ) : null}
          <div style={{ fontSize: titleSize, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5 }}>{title}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 72, height: 3, background: C.gold }} />
          <div style={{ fontSize: 24, color: C.mist }}>{site.tagline}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await loadBrandFonts() },
  );
}

/** Square app icon (favicon, home-screen icon). */
export async function brandIcon(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: C.navy,
          fontFamily: "Manrope",
        }}
      >
        <Monogram size={Math.round(size * 0.72)} />
      </div>
    ),
    { width: size, height: size, fonts: await loadBrandFonts() },
  );
}
