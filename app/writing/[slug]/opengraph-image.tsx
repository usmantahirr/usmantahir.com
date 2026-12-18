import { artwork, OG_SIZE, OG_TYPE, WRITING_ART } from "@/lib/og";
import { getPost, getPosts } from "@/lib/writing";

export const size = OG_SIZE;
export const contentType = OG_TYPE;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return new Response(null, { status: 404 });

  const cover = post.card ?? post.image;
  return artwork(cover ? `public${cover.src}` : WRITING_ART);
}
