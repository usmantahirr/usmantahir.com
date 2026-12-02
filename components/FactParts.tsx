import type { ReactNode } from "react";

/**
 * Parts for posts about checking claims. Plain HTML and CSS on the site's
 * tokens, readable without script.
 */

type Tone = "wrong" | "true" | "open";

/**
 * Words that aren't plain text, in one of three kinds (see the quote styles
 * page, 2 Dec 2026):
 * - block (default): a passage from a source, credited, with a link.
 * - pull: a line from this post repeated larger. Hidden from screen readers,
 *   because the same words are already in the text.
 * - claim: a statement the post examines. A card with a verdict tag, or with
 *   `stamp` the larger exhibit with the verdict stamped on it.
 */
export function Quote({
  children,
  by,
  href,
  pull,
  claim,
  seen,
  verdict,
  tone = "wrong",
  stamp,
}: {
  children: ReactNode;
  by?: ReactNode; // who said it, or who it is credited to
  href?: string; // link to the source
  pull?: boolean;
  claim?: boolean;
  seen?: ReactNode; // claim card only: where the claim turns up
  verdict?: string; // claim only: the outcome, in a few words
  tone?: Tone; // claim only: wrong (terracotta), true (moss), open (grey)
  stamp?: boolean; // claim only: the exhibit with a stamp instead of a card
}) {
  if (pull) {
    return (
      <aside className="quote pull" aria-hidden="true">
        <p>{children}</p>
      </aside>
    );
  }
  const credit = by && (href ? <a href={href}>{by}</a> : by);
  if (claim && stamp) {
    return (
      <figure className="quote exhibit">
        <blockquote cite={href}>{children}</blockquote>
        {credit && <figcaption>{credit}</figcaption>}
        {verdict && (
          <p className={`stamp ${tone}`}>
            <span className="sr">Verdict: </span>
            {verdict}
          </p>
        )}
      </figure>
    );
  }
  if (claim) {
    return (
      <figure className="quote card">
        <figcaption className="qwho">The claim{credit && <> · {credit}</>}</figcaption>
        <blockquote cite={href}>{children}</blockquote>
        {(seen || verdict) && (
          <footer>
            {seen && <span className="qseen">{seen}</span>}
            {verdict && (
              <span className={`qtag ${tone}`}>
                <span className="sr">Verdict: </span>
                {verdict}
              </span>
            )}
          </footer>
        )}
      </figure>
    );
  }
  return (
    <figure className="quote block">
      <blockquote cite={href}>{children}</blockquote>
      {credit && <figcaption>{credit}</figcaption>}
    </figure>
  );
}

/** A few rechecked claims as cards, each with its outcome on a tag. */
export function Cases({
  cases,
}: {
  cases: { tag: string; held?: boolean; claim: ReactNode; body: ReactNode }[];
}) {
  return (
    <div className="claimcards">
      {cases.map((c, i) => (
        <article key={i} className={c.held ? "claimcard held" : "claimcard"}>
          <span className="cctag">{c.tag}</span>
          <p className="ccclaim">{c.claim}</p>
          <p className="ccbody">{c.body}</p>
        </article>
      ))}
    </div>
  );
}

/**
 * A total as a field of small squares with a few marked, for a share too
 * small for a bar to show honestly (11 of 204).
 */
export function Tally({
  label,
  total,
  marked,
  markedName,
  restName,
  caption,
}: {
  label: string; // the chart in words, for screen readers
  total: number;
  marked: number;
  markedName: string;
  restName: string;
  caption?: string;
}) {
  return (
    <figure className="tally">
      <div role="img" aria-label={label}>
        <div className="tallygrid" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <i key={i} className={i < marked ? "on" : undefined} />
          ))}
        </div>
        <p className="tallykey" aria-hidden="true">
          <span>
            <i className="on" />
            <b>{marked}</b> {markedName}
          </span>
          <span>
            <i />
            <b>{total - marked}</b> {restName}
          </span>
        </p>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
