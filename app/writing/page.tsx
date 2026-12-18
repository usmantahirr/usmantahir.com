import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { AuthorLinks } from "./AuthorLinks";
import styles from "./page.module.css";
import { formatDate, getPosts, type Post } from "@/lib/writing";
import {
  FEED_ALTERNATE,
  FEED_DESCRIPTION,
  OG_IMAGE,
  SITE_NAME,
  X_HANDLE,
} from "@/lib/site";

const TITLE = "Writing · Usman Tahir";

export const metadata: Metadata = {
  title: TITLE,
  description: FEED_DESCRIPTION,
  alternates: { canonical: "/writing", types: FEED_ALTERNATE },
  openGraph: {
    type: "website",
    url: "/writing",
    title: TITLE,
    description: FEED_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    title: TITLE,
    description: FEED_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

function Story({ post, latest = false }: { post: Post; latest?: boolean }) {
  return (
    <Link
      className={latest ? styles.feature : styles.row}
      href={`/writing/${post.slug}`}
      aria-labelledby={post.slug}
    >
      {post.card && (
        <Image
          className={styles.art}
          src={post.card.src}
          alt={post.card.alt}
          width={1600}
          height={905}
          sizes={latest
            ? "(max-width: 820px) 90vw, (min-width: 3000px) 1300px, 44vw"
            : "(max-width: 600px) 90vw, (min-width: 3000px) 640px, 23vw"}
          loading={latest ? "eager" : "lazy"}
        />
      )}
      <div className={styles.copy}>
        <p className={styles.meta}>
          {latest && <strong>Latest </strong>}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {" · "}{post.minutes} min read
        </p>
        <h2 className="disp" id={post.slug}>{post.title}</h2>
        <p>{post.description}</p>
        {latest && (
          <span className={styles.read}>Read the article <span aria-hidden="true">→</span></span>
        )}
      </div>
    </Link>
  );
}

export default function WritingIndex() {
  const [latest, ...rest] = getPosts();

  return (
    <main className={styles.index}>
      <header className="paper">
        <div className={styles.intro}>
          <div>
            <h1 className="disp"><span className="hili hili-load">Writing</span></h1>
            <p>What I tried, what broke, and what I changed while building products with AI.</p>
          </div>
          <AuthorLinks />
        </div>
      </header>
      <div className={styles.stories}>
        {latest ? <Story post={latest} latest /> : <p>Nothing published yet.</p>}
        {rest.length > 0 && (
          <ul>
            {rest.map((post) => (
              <li key={post.slug}><Story post={post} /></li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
