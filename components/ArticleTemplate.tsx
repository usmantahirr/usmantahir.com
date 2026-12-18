"use client";

import { useState } from "react";
import styles from "./ArticleTemplate.module.css";

type Props = { label: string; text: string; download?: string };

export function ArticleTemplate({ label, text, download }: Props) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Copied");
    } catch {
      setMessage("Select the text above to copy it.");
    }
  }

  const body = (
    <>
      <div className={styles.words}>{text}</div>
      <div className={styles.actions}>
        <button type="button" onClick={copy} aria-label={`Copy text · ${label}`}>Copy text</button>
        {download && <a download href={download}>Save as .txt</a>}
        <span role="status">{message}</span>
      </div>
    </>
  );

  if (!download) {
    return (
      <details className={styles.prompt} onToggle={() => setMessage("")}>
        <summary><span>AI prompt</span> {label}</summary>
        {body}
      </details>
    );
  }
  return <aside className={styles.sheet} aria-label={label}><strong>{label}</strong>{body}</aside>;
}
