"use client";

import { useRef, useState } from "react";
import styles from "./HomeSections.module.css";

export function BraviloFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    const video = film.current;
    if (!video) return;
    setStarted(true);
    video.controls = true;
    video.focus({ preventScroll: true });
    // If playback is blocked, the native controls still work.
    void video.play().catch(() => video.focus({ preventScroll: true }));
  }

  return (
    <figure data-enter="media">
      <div className={styles.player}>
        <video
          ref={film}
          width="1440"
          height="900"
          controls={started}
          playsInline
          poster="/bravilo-intro.jpg"
          preload="none"
          aria-label="Why I built Bravilo. A first workout with chest press and lat pulldown, three sets of eight to twelve each."
        >
          <source src="/bravilo-intro.mp4" type="video/mp4" />
          <track kind="captions" src="/bravilo-intro.vtt" srcLang="en" label="English" default />
        </video>
        {!started && (
          <button type="button" onClick={play} aria-label="Play the Bravilo story, 21 seconds">
            <span><svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
              <path d="M1 1L11 7L1 13Z" fill="currentColor" />
            </svg>Play · 0:21</span>
          </button>
        )}
      </div>
    </figure>
  );
}
