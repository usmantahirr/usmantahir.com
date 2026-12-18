"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";
  const writing = pathname === "/writing" ? "page" : pathname.startsWith("/writing/") ? "location" : undefined;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Keep the native hash links on the homepage and route readers back to its sections.
  const SectionLink = home ? "a" : Link;
  const root = home ? "" : "/";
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
    const compact = matchMedia("(max-width: 900px)");
    const reset = () => setExpanded(false);
    compact.addEventListener("change", reset);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", escape);
    return () => {
      compact.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  // Keep the tab order in sync with the controls in each layout.
  const links = (
    <>
      <SectionLink className="navlink" href={`${root}#work`}>Case studies</SectionLink>
      <Link className="navlink navkeep" href="/writing" aria-current={writing}>Writing</Link>
      <SectionLink className="navlink" href={`${root}#about`}>About</SectionLink>
    </>
  );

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
        {home ? (
          <a href="#top" className="signature" aria-label="Usman Tahir, back to top" />
        ) : (
          <Link href="/" className="signature" aria-label="Usman Tahir, home" />
        )}
        <div className="studio-controls">
          <div className="studio-links">{links}</div>
          <SectionLink className="navlink studio-contact" href={`${root}#contact`}>
            Get in touch <span aria-hidden="true">↗</span>
          </SectionLink>
          <a className="studio-cv" href="/usman-tahir-cv.pdf" download="Usman-Tahir-CV.pdf" aria-label="Download CV (PDF)">
            <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 2v10m-4-4 4 4 4-4M3 13v4h14v-4" />
            </svg>
            <span>Download </span>CV
          </a>
          <ThemeToggle />
          <button
            ref={menu}
            type="button"
            className="tbtn studio-menu"
            aria-label={expanded ? "Close menu" : "Menu"}
            aria-controls="studio-panel"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          />
          <div id="studio-panel" className="studio-panel" inert={!expanded}>
            {links}
            <SectionLink className="navlink" href={`${root}#skills`}>Capabilities</SectionLink>
            <SectionLink className="navlink studio-mobile-contact" href={`${root}#contact`}>
              Get in touch <span aria-hidden="true">↗</span>
            </SectionLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
