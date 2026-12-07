"use client";

// The frame around every page (redesign 2026-12, after pouria.design):
// a rounded sheet in a quiet outer margin, two vertical guide lines, a line under the nav
// and one above the bottom bar — with a dot wherever two lines cross — a ruler in the
// gutter that follows the scroll, the nav card with its contact drawer, and the bottom bar
// (lights switch, place, Tehran time).
//
// Sections that the ruler should name carry data-ruler="label"; on the home page they also
// carry data-tab="home|work|story|contact" so the nav dot follows the scroll.
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/en";
import { site } from "@/content/site";
import { formatNumber } from "@/lib/format";
import styles from "./Frame.module.css";

export type Tab = "home" | "work" | "story" | "notes" | "contact";

const TICKS = 40;

export function Frame({
  t,
  tab,
  caption,
  home,
  blogHref,
  otherLanguageHref,
  resumeHref,
}: {
  t: Content;
  /** The tab that stays lit, "auto" on the home page (it follows the scroll), "none" on the 404. */
  tab: Tab | "auto" | "none";
  caption: string;
  /** "/" or "/fa/" — and "" on the home page itself, so its links stay in-page anchors. */
  home: string;
  blogHref: string;
  otherLanguageHref: string;
  resumeHref: string;
}) {
  const ui = t.ui;
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState<Tab | "none">(tab === "auto" ? "home" : tab);
  const [progress, setProgress] = useState(0);
  const [label, setLabel] = useState("");
  const [clock, setClock] = useState("");
  const navRef = useRef<HTMLElement>(null);

  // Ruler cursor, its label, and (home only) the nav dot follow the scroll.
  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      setProgress(window.scrollY / Math.max(1, root.scrollHeight - window.innerHeight));
      const marks = [...document.querySelectorAll<HTMLElement>("[data-ruler]")];
      let current: HTMLElement | undefined;
      for (const el of marks) if (el.getBoundingClientRect().top < window.innerHeight * 0.45) current = el;
      current ??= marks[0];
      setLabel(current?.dataset.ruler ?? "");
      if (tab === "auto" && current?.dataset.tab) setHere(current.dataset.tab as Tab);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [tab]);

  // On phones the nav card sits under the sheet, so the sheet has to end where the card begins.
  // Its height changes with the language and with the drawer, so it is measured.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const set = () => document.documentElement.style.setProperty("--nav-height", `${nav.offsetHeight}px`);
    const ro = new ResizeObserver(set);
    ro.observe(nav);
    set();
    return () => ro.disconnect();
  }, []);

  // Tehran time, set after load so the static HTML never disagrees with the browser.
  useEffect(() => {
    const format = new Intl.DateTimeFormat(t.locale, {
      timeZone: "Asia/Tehran",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setClock(`${format.format(new Date())} ${ui.timeZone}`);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [t.locale, ui.timeZone]);

  // The drawer closes on Escape and on any click outside the nav card.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  function toggleLights() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    // Storage can be unavailable in private windows or under strict settings.
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  const lit = open ? "contact" : here;
  const tabs: { id: Tab; href: string }[] = [
    { id: "home", href: `${home}#top` },
    { id: "work", href: `${home}#work` },
    { id: "story", href: `${home}about/` },
    { id: "notes", href: blogHref },
  ];
  const percent = `${progress * 100}%`;

  return (
    <>
      <div className={styles.guides} aria-hidden="true">
        <i className={`${styles.v} ${styles.start}`} />
        <i className={`${styles.v} ${styles.end}`} />
        <i className={`${styles.v} ${styles.mid}`} />
        <i className={`${styles.h} ${styles.top}`} />
        <i className={`${styles.h} ${styles.bottom}`} />
        <div className={styles.ruler}>
          {Array.from({ length: TICKS + 1 }, (_, i) => (
            <i
              key={i}
              className={i % 5 === 0 ? `${styles.tick} ${styles.major}` : styles.tick}
              style={{ top: `${(i / TICKS) * 100}%` }}
            />
          ))}
          {Array.from({ length: TICKS / 5 + 1 }, (_, i) => {
            const at = (i * 5) / TICKS;
            return (
              <span
                key={i}
                className={styles.num}
                style={{ top: `${at * 100}%`, opacity: Math.abs(at - progress) < 0.05 ? 0 : 1 }}
              >
                {formatNumber(i * 125, t.locale)}
              </span>
            );
          })}
          <span className={styles.label} style={{ top: percent }}>
            {label}
          </span>
          <i className={styles.cursor} style={{ top: percent }} />
        </div>
      </div>

      <div className={`${styles.band} ${styles.bandTop}`} aria-hidden="true" />
      <div className={`${styles.band} ${styles.bandBottom}`} aria-hidden="true" />
      <div className={styles.dots} aria-hidden="true">
        <i className={styles.dot} style={{ top: "var(--navline)", insetInlineStart: "var(--gutter)" }} />
        <i className={styles.dot} style={{ top: "var(--navline)", insetInlineStart: "calc(100% - var(--gutter))" }} />
        <i className={styles.dot} style={{ bottom: "calc(var(--footline) - 5px)", insetInlineStart: "var(--gutter)" }} />
        <i
          className={styles.dot}
          style={{ bottom: "calc(var(--footline) - 5px)", insetInlineStart: "calc(100% - var(--gutter))" }}
        />
      </div>
      <div className={styles.sheet} aria-hidden="true" />

      <div className={styles.bar}>
        <button type="button" className={styles.lights} onClick={toggleLights}>
          <span className={styles.switch} aria-hidden="true" />
          {ui.lights}
        </button>
        <span className={styles.place}>{ui.place}</span>
        {/* On phones the language link sits here, at the top of the sheet; the nav moves to the bottom. */}
        <a href={otherLanguageHref} className={styles.topLang}>
          {t.nav.switchLanguage}
        </a>
        <span className={styles.clock}>{clock}</span>
      </div>

      <header ref={navRef} className={`${styles.nav} ${open ? styles.open : ""}`}>
        <nav className={styles.tabs}>
          {tabs.map(item => (
            <a
              key={item.id}
              href={item.href}
              className={lit === item.id ? styles.on : undefined}
              aria-current={lit === item.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {ui.tabs[item.id]}
            </a>
          ))}
          <button
            type="button"
            className={lit === "contact" ? styles.on : undefined}
            aria-expanded={open}
            aria-controls="contact-drawer"
            onClick={() => setOpen(o => !o)}
          >
            {ui.tabs.contact}
          </button>
          <a href={otherLanguageHref} className={styles.lang}>
            {t.nav.switchLanguage}
          </a>
        </nav>

        <div id="contact-drawer" className={styles.drawer} inert={!open}>
          <div>
            <div className={styles.contact}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={`tel:${site.phone.tel}`}>
                {ui.drawer.tel} <bdi dir="ltr">{site.phone.display}</bdi>
              </a>
              <span className={styles.social}>
                <a href={site.social.linkedin} target="_blank" rel="noopener">
                  {t.contact.linkedin}
                </a>
                <a href={site.social.instagram} target="_blank" rel="noopener">
                  {t.contact.instagram}
                </a>
                <a href={site.social.github} target="_blank" rel="noopener">
                  {t.contact.github}
                </a>
              </span>
              <span className={styles.quip}>{ui.drawer.quip}</span>
              <a href={resumeHref} className={styles.cv}>
                <span aria-hidden="true">↓</span> {ui.drawer.cv}
              </a>
            </div>
          </div>
        </div>

        <p className={styles.caption}>{caption}</p>
      </header>
    </>
  );
}
