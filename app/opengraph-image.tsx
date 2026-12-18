import sharp from "sharp";
import { ImageResponse } from "next/og";
import { CLAY, INK, OG_FONTS, OG_SIZE, OG_TYPE, asJpeg, asset, jpegUri } from "@/lib/og";
import { OG_IMAGE } from "@/lib/site";

// The card shown when the homepage is shared. The LinkedIn
// portrait, with its own linen wall extended to the left (outpainted,
// colour-matched, the original photo laid back over it), and the site's line
// in navy on the wall.
//
// Two rules from checking it in each app: the face sits inside the middle
// square, which is all WhatsApp's small preview shows; and the bottom-left
// stays empty, because X lays its title label over that corner.
export const alt = OG_IMAGE.alt;
export const size = OG_SIZE;
export const contentType = OG_TYPE;

const wall = jpegUri(asset("og-portrait-wall.jpg"));

export default async function Image() {
  // The OG renderer accepts PNG, so use the same signature mask as the navigation.
  const signature = await sharp("public/signature.webp").png().toBuffer();
  return asJpeg(
    new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", position: "relative" }}>
          <img src={wall} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630 }} />
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 565,
              height: 630,
              display: "flex",
              flexDirection: "column",
              padding: "58px 0 0 64px",
              gap: 34,
            }}
          >
            <img src={`data:image/png;base64,${signature.toString("base64")}`} alt="Usman Tahir" width={190} height={43} />
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginTop: 6,
                  fontFamily: "Sans",
                  fontWeight: 500,
                  fontSize: 25,
                  color: INK,
                }}
              >
                <div style={{ width: 9, height: 9, borderRadius: 5, background: CLAY }} />
                Senior Product Engineer · Amsterdam
              </div>
              <div style={{ fontFamily: "Serif", fontSize: 60, lineHeight: 1.06, color: INK }}>
                Yachts, hospitals and a gym coach.
              </div>
              <div style={{ fontFamily: "Sans", fontWeight: 500, fontSize: 28, width: 415, lineHeight: 1.24, color: INK }}>
                I co-founded Mustaa, led engineering at Droobi Health and now build Bravilo.
              </div>
            </div>
          </div>
        </div>
      ),
      { ...OG_SIZE, fonts: OG_FONTS },
    ),
  );
}
