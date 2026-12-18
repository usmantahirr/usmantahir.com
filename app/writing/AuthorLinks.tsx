import Link from "next/link";
import { LI_ICON, LinkIcon, RSS_ICON, X_ICON } from "@/components/LinkIcons";
import { FEED_PATH, LINKEDIN_URL, X_URL } from "@/lib/site";

export function AuthorLinks() {
  return (
    <p className="bylinelinks">
      <Link className="bylinecta" href="/#contact">
        Work with me
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
          <path d="M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3z" fill="currentColor" />
        </svg>
      </Link>
      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Follow on LinkedIn">
        <LinkIcon d={LI_ICON} />
        LinkedIn
      </a>
      {X_URL && (
        <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label="Follow on X">
          <LinkIcon d={X_ICON} />
        </a>
      )}
      <a href={FEED_PATH} aria-label="RSS feed">
        <LinkIcon d={RSS_ICON} />
        RSS
      </a>
    </p>
  );
}
