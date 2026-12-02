import { readFileSync } from "node:fs";
import path from "node:path";
import type { ImageResponse } from "next/og";
import sharp from "sharp";

/**
 * Shared parts of the share cards (app/opengraph-image.tsx and
 * app/writing/[slug]/opengraph-image.tsx), chosen 2 Dec 2026: black type,
 * Young Serif and Source Sans 3, the LinkedIn portrait on its own linen wall.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/jpeg";

export const INK = "#1f1a15";
export const MUTED = "#6b5f51";
export const OAT = "#f6f0e6";
export const CLAY = "#9a4a35";

export const asset = (name: string) => readFileSync(path.join(process.cwd(), "assets", name));
export const jpegUri = (buf: Buffer) => `data:image/jpeg;base64,${buf.toString("base64")}`;

export const OG_FONTS = [
  { name: "Serif", data: asset("fonts/young-serif-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Sans", data: asset("fonts/source-sans-3-latin-500-normal.woff"), weight: 500 as const, style: "normal" as const },
  { name: "Sans", data: asset("fonts/source-sans-3-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
];

/**
 * The renderer only makes PNGs, which come out near 900 KB with a photo in
 * them. WhatsApp can drop the preview when the file is large, so every card
 * is sent as a JPEG of roughly 60 to 110 KB.
 */
export async function asJpeg(image: ImageResponse): Promise<Response> {
  const png = Buffer.from(await image.arrayBuffer());
  const jpg = await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "content-type": OG_TYPE } });
}
