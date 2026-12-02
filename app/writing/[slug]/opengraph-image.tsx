import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { INK, MUTED, OAT, OG_FONTS, OG_SIZE, OG_TYPE, asJpeg, asset, jpegUri } from "@/lib/og";
import { formatDate, getPost, getPosts } from "@/lib/writing";

// The card a post shows when it is shared on LinkedIn, X, WhatsApp or in a
// chat: the title in black on oatmeal, a byline with Usman's photo, and the
// post's own picture on the right. The byline sits at the top because X lays
// its title label over the bottom-left corner.
export const alt = "Share card for a post on Usman Tahir's blog: the title, his byline and the post's picture";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

const avatar = jpegUri(asset("og-portrait-square.jpg"));

/**
 * The post's card picture as a data URI. The image renderer can't read webp,
 * so each card keeps a .jpg twin next to it; without one the card is text only.
 */
function picture(src?: string): string | null {
  if (!src) return null;
  const jpg = path.join(process.cwd(), "public", src.replace(/\.webp$/, ".jpg"));
  if (!existsSync(jpg)) return null;
  return jpegUri(readFileSync(jpg));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? "Writing";
  const pic = picture(post?.card?.src);
  const fontSize = pic
    ? title.length > 70 ? 46 : title.length > 45 ? 52 : 58
    : title.length > 70 ? 56 : title.length > 45 ? 64 : 72;

  return asJpeg(
    new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", background: OAT }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "56px 48px 0 60px", gap: 44 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={avatar} alt="" width={52} height={52} style={{ width: 52, height: 52, borderRadius: 26 }} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontFamily: "Sans", fontWeight: 500, fontSize: 22, color: INK }}>Usman Tahir</span>
                <span style={{ fontFamily: "Sans", fontWeight: 400, fontSize: 19, color: MUTED }}>
                  {post ? `${formatDate(post.date)} · ${post.minutes} min read` : "usmantahir.com"}
                </span>
              </div>
            </div>
            <div style={{ display: "flex", fontFamily: "Serif", fontSize, lineHeight: 1.1, color: INK }}>{title}</div>
          </div>
          {pic && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pic} alt="" width={560} height={630} style={{ width: 560, height: 630, objectFit: "cover" }} />
          )}
        </div>
      ),
      { ...OG_SIZE, fonts: OG_FONTS },
    ),
  );
}
