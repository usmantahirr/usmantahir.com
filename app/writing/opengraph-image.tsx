import sharp from "sharp";
import { ImageResponse } from "next/og";
import { INK, OAT, OG_FONTS, OG_SIZE, OG_TYPE, asJpeg, asset, jpegUri } from "@/lib/og";

export const alt = "Writing by Usman Tahir. Usman sketches a homepage beside his two cats in Amsterdam.";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image() {
  const studio = await sharp(asset("soft-knit.webp"))
    .resize(760, 630, { position: "east" })
    .jpeg({ quality: 94 })
    .toBuffer();
  const signature = await sharp("public/signature.webp").png().toBuffer();

  return asJpeg(
    new ImageResponse(
      (
        <div style={{ ...OG_SIZE, display: "flex", background: OAT, color: INK }}>
          <img src={jpegUri(studio)} alt="" width={760} height={630} style={{ position: "absolute", right: 0 }} />
          <div style={{ display: "flex", flexDirection: "column", width: 650, padding: "76px 215px 0 64px", backgroundImage: "linear-gradient(to right, #faf8f3 67%, rgba(250,248,243,0) 86%)" }}>
            <img src={`data:image/png;base64,${signature.toString("base64")}`} alt="Usman Tahir" width={210} height={48} />
            <div style={{ fontFamily: "Serif", fontSize: 94, marginTop: 48 }}>Writing</div>
            <div style={{ fontFamily: "Sans", fontSize: 33, lineHeight: 1.25, marginTop: 24 }}>
              What I tried, what broke, and what I changed while building products with AI.
            </div>
          </div>
        </div>
      ),
      { ...OG_SIZE, fonts: OG_FONTS },
    ),
  );
}
