import path from "node:path";
import sharp from "sharp";
import { ImageResponse } from "next/og";
import { shareCards } from "@/content/shareCards";
import { INK, MUTED, OAT, OG_FONTS, OG_SIZE, OG_TYPE, asJpeg, asset, jpegUri } from "@/lib/og";
import { getPost, getPosts } from "@/lib/writing";

export const size = OG_SIZE;
export const contentType = OG_TYPE;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

const avatar = jpegUri(asset("og-portrait-square.jpg"));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return new Response(null, { status: 404 });

  const copy = shareCards[slug];
  // Two-character scenes need both sides of the illustration. Single subjects
  // can run to the edges. Read the actual cover so a JPEG twin isn't required.
  const wide = copy?.wideArt;
  const width = wide ? 540 : 580;
  const height = wide ? 432 : 630;
  const shift = copy?.rightShift ?? 0;
  const art = post.card && jpegUri(
    await sharp(path.join(process.cwd(), "public", post.card.src))
      .resize(width + 2 * shift, height)
      .extract({ left: 2 * shift, top: 0, width, height })
      .jpeg({ quality: 94 })
      .toBuffer(),
  );
  const fontSize = copy ? 56 : post.title.length > 65 ? 44 : 52;

  return asJpeg(
    new ImageResponse(
      (
        <div style={{ ...OG_SIZE, display: "flex", background: OAT, color: INK, fontFamily: "Sans" }}>
          <div style={{ display: "flex", flexDirection: "column", width: art ? 620 : 1200, padding: "60px 40px 0 60px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <img src={avatar} alt="" width={64} height={64} style={{ borderRadius: 14 }} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: 27, fontWeight: 500 }}>Usman Tahir</span>
                <span style={{ fontSize: 22, color: MUTED }}>usmantahir.com · {post.minutes} min read</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 54, fontFamily: "Serif", fontSize, lineHeight: 1.12 }}>
              {copy ? copy.lines.map((line, i) => (
                <div key={line} style={{ display: "flex", position: "relative", alignSelf: "flex-start" }}>
                  {i === copy.lines.length - 1 && (
                    <div style={{ position: "absolute", bottom: 4, width: "100%", height: 12, background: "#efc7ad" }} />
                  )}
                  <span>{line}</span>
                </div>
              )) : post.title}
            </div>
            {copy && <div style={{ marginTop: 30, fontSize: 31, lineHeight: 1.23 }}>{copy.detail}</div>}
          </div>
          {art && <img src={art} alt="" width={width} height={height} style={{ alignSelf: "center", borderRadius: wide ? 24 : 0 }} />}
        </div>
      ),
      { ...OG_SIZE, fonts: OG_FONTS },
    ),
  );
}
