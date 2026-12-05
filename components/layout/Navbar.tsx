"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/data/nav";

export default function Navbar() {
  // Which page the hero observation belongs to, and whether the header is over that hero
  const [heroState, setHeroState] = useState({ path: "", overHero: false });
  const [navOpen, setNavOpen] = useState(false);
  const pathname = usePathname();
  const mastheadRef = useRef<HTMLElement>(null);

  // Solid unless the current page has a hero that is still under the header.
  // Pages without a hero never update heroState, so they stay solid even after
  // client-side navigation from a page whose hero was in view.
  const solid = !(heroState.path === pathname && heroState.overHero);

  // Become solid when the hero/page-hero scrolls out of view
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero, .page-hero");
    if (!hero) return;

    const io = new IntersectionObserver(
      ([entry]) => setHeroState({ path: pathname, overHero: entry.isIntersecting }),
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, [pathname]);

  // Lock body scroll while nav is open
  useEffect(() => {
    document.body.classList.toggle("nav-open", navOpen);
    return () => document.body.classList.remove("nav-open");
  }, [navOpen]);

  // Escape key closes nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setNavOpen(false); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const mastheadClass = [
    "masthead",
    solid ? "solid" : "",
    navOpen ? "nav-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={mastheadClass} ref={mastheadRef}>
        {/* Brandmark */}
        <Link className="brandmark" href="/" aria-label="Verawood — home" tabIndex={navOpen ? -1 : undefined}>
          <Image
            className="brandmark__badge"
            src="/image/logo/verawood-badge-white.svg"
            alt=""
            aria-hidden
            width={95}
            height={119}
          />
          <Image
            className="brandmark__wordmark"
            src={solid ? "/image/logo/verawood-wordmark-dark.svg" : "/image/logo/verawood-wordmark-white.svg"}
            alt=""
            aria-hidden
            width={199}
            height={26}
            priority
          />
        </Link>

        {/* Main nav */}
        <nav className="nav" aria-label="Primary navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        <Link className="samples" href="/samples">
          <span>Request Samples</span>
        </Link>

        {/* Hamburger */}
        <button
          className="menu-btn"
          type="button"
          aria-label={navOpen ? "Close menu" : "Open menu"}
          aria-expanded={navOpen}
          aria-controls="mobileNav"
          tabIndex={navOpen ? -1 : undefined}
          onClick={() => setNavOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* Mobile nav overlay */}
      <nav
        className={`mobile-nav${navOpen ? " open" : ""}`}
        id="mobileNav"
        aria-hidden={!navOpen}
        aria-label="Mobile navigation"
      >
        <div className="mobile-nav__bar">
          <button
            type="button"
            className="mobile-nav__close"
            aria-label="Close menu"
            tabIndex={navOpen ? undefined : -1}
            onClick={() => setNavOpen(false)}
          >
            ✕
          </button>
          <Link
            className="mobile-nav__brand"
            href="/"
            aria-label="Verawood — home"
            tabIndex={navOpen ? undefined : -1}
            onClick={() => setNavOpen(false)}
          >
            <Image
              className="mobile-nav__brand-icon"
              src="/image/logo/verawood-badge-white.svg"
              alt=""
              aria-hidden
              width={95}
              height={119}
            />
          </Link>
        </div>

        <ul className="mobile-nav__list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                tabIndex={navOpen ? undefined : -1}
                onClick={() => setNavOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="mobile-nav__list--cta">
            <Link
              href="/samples"
              tabIndex={navOpen ? undefined : -1}
              onClick={() => setNavOpen(false)}
            >
              Request Samples
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
