"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { X_URL } from "@/lib/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const inWriting = pathname.startsWith("/writing");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/") return <StudioNav scrolled={scrolled} />;

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="navin">
        <Link className="mark" href="/">
          usman<span className="markdot">·</span>tahir
        </Link>
        <div className="navlinks">
          <Link className="navlink" href="/#work">
            Work
          </Link>
          <Link className="navlink" href="/#skills">
            Capabilities
          </Link>
          <Link
            className="navlink navkeep"
            href="/writing"
            aria-current={inWriting ? "page" : undefined}
          >
            Writing
          </Link>
          <Link className="navlink" href="/#contact">
            Contact
          </Link>
          <Link className="navcontact" href="/#contact">
            Contact
          </Link>
          <a
            className="tbtn navsocial"
            href="https://www.linkedin.com/in/usmantahirr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Usman Tahir on LinkedIn"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
            </svg>
          </a>
          {X_URL && (
            <a
              className="tbtn navsocial"
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Usman Tahir on X"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25H8.1l4.71 6.23 5.43-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
              </svg>
            </a>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

function StudioNav({ scrolled }: { scrolled: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const dismissOutside = (event: Event) => {
      if (!nav.current?.contains(event.target as Node)) setExpanded(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpanded(false);
        menu.current?.focus();
      }
    };
    const desktop = matchMedia("(min-width: 1201px)");
    const reset = () => setExpanded(false);
    desktop.addEventListener("change", reset);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className={`nav studio-nav${scrolled ? " scrolled" : ""}`}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) setExpanded(false);
      }}
    >
      <div className="studio-bar">
        <a href="#top" className="signature" aria-label="Usman Tahir, home" />
        <button
          ref={menu}
          className="studio-menu"
          aria-controls="studio-links"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Close" : "Menu"}
        </button>
        <div id="studio-links" className="studio-links">
          <a className="navlink" href="#work">Case studies</a>
          <Link className="navlink navkeep" href="/writing">Writing</Link>
          <a className="navlink" href="#about">About</a>
          <a className="navlink studio-extra" href="#skills">Capabilities</a>
          <a className="navlink studio-extra" href="/usman-tahir-cv.pdf" download>Download CV</a>
        </div>
        <a className="navlink studio-contact" href="#contact">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
        <ThemeToggle />
      </div>
    </nav>
  );
}
