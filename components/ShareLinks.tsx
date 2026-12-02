"use client";

import { useState } from "react";

const DEFAULT_LINE = "Know someone who'd find this useful? Send it to them.";

/**
 * The end of a post: a sage band with one line and three round buttons to
 * share on LinkedIn or X, or copy the link. No scripts from either site.
 */
export function ShareLinks({ url, title, line }: { url: string; title: string; line?: string }) {
  const [copied, setCopied] = useState(false);
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const x = `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;

  // The clipboard API is refused in some in-app browsers (LinkedIn's, X's),
  // so fall back to copying from a hidden field, and never to a dialog.
  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      field.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <aside className="shareband" aria-label="Share this post">
      <div className="sharetext">
        <p className="sharehead disp">Pass it on</p>
        <p>{line ?? DEFAULT_LINE}</p>
      </div>
      <div className="sharebtns">
        <a className="sharebtn" href={linkedin} target="_blank" rel="noopener noreferrer">
          <Icon d={LI} />
          <span className="sr">Share on LinkedIn</span>
        </a>
        <a className="sharebtn" href={x} target="_blank" rel="noopener noreferrer">
          <Icon d={X} />
          <span className="sr">Share on X</span>
        </a>
        <button type="button" className={copied ? "sharebtn done" : "sharebtn"} onClick={copy}>
          <Icon d={copied ? CHECK : LINK} />
          <span className="sr" aria-live="polite">
            {copied ? "Link copied" : "Copy link"}
          </span>
        </button>
      </div>
    </aside>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

const LI =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z";
const X =
  "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78zm-1.08 16.17h1.7L7.4 4.74H5.58z";
const LINK =
  "M10.6 13.4a1 1 0 0 1 0-1.4l3.4-3.4a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM8.2 18.6a3.6 3.6 0 0 1-2.55-6.15l2.12-2.12a1 1 0 0 1 1.42 1.42l-2.13 2.12a1.6 1.6 0 0 0 2.27 2.27l2.12-2.13a1 1 0 0 1 1.42 1.42l-2.12 2.12a3.6 3.6 0 0 1-2.55 1.05zM15.52 14.1a1 1 0 0 1-.7-1.7l2.12-2.13a1.6 1.6 0 0 0-2.27-2.27l-2.12 2.13a1 1 0 0 1-1.42-1.42l2.12-2.12a3.6 3.6 0 0 1 5.1 5.1l-2.12 2.12a1 1 0 0 1-.7.3z";
const CHECK = "M9.5 16.6 5.4 12.5 4 13.9l5.5 5.5L20 8.9l-1.4-1.4z";
