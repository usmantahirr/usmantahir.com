import path from "node:path";
import sharp from "sharp";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/jpeg";
export const WRITING_ART = "assets/soft-knit.webp";

// The link supplies its own title and byline. Keep the image free of text
// so a compact, centre-cropped preview still shows the illustration.
export async function artwork(src: string, position: "centre" | "south" = "centre") {
  const jpg = await sharp(path.join(process.cwd(), src))
    .resize({ ...OG_SIZE, fit: "cover", position })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "content-type": OG_TYPE } });
}
