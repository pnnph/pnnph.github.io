// The home page, between the frame and the footer: hello, selected work, the path,
// why both halves, kind words (only when there are some) and the latest notes.
import type { Content } from "@/content/en";
import type { Language } from "@/content/site";
import { site } from "@/content/site";
import { postsByDate, readingMinutes } from "@/content/posts";
import { formatDate } from "@/lib/format";
import { BAMBOO_PHONE, BAMBOO_WEB, DELPHI_SHOT } from "./bambooShots";
import { LitText, StripArrows, Tilt } from "./Motion";
import { Reveal } from "./Reveal";
import styles from "./Home.module.css";

const MAQZINO_SHOTS = ["02", "01", "05"].map(n => `/assets/maqzino/screenshots/phone/maqzino-${n}.webp`);

export function Home({
  t,
  lang,
  maqzinoHref,
  bambooHref,
  blogHref,
}: {
  t: Content;
  lang: Language;
  maqzinoHref: string;
  bambooHref: string;
  blogHref: string;
}) {
  const ui = t.ui;
  const { marks } = ui;
  const photo = site.photo[site.photoVariant];

  return (
    <main id="main" className="content">
      {/* ── Hello ── */}
      <section id="top" className={styles.hero} data-ruler={marks.hello} data-tab="home">
        <div>
          <div className={styles.portrait}>
            <img src={photo} alt={t.hero.photoAlt} width={1000} height={1000} />
          </div>
          <h1 className={styles.hello}>{ui.hello}</h1>
          <p className={styles.role}>{ui.role}</p>
          <p className={styles.intro}>
            {ui.intro.map((part, i) => (typeof part === "string" ? part : <mark key={i}>{part[0]}</mark>))}
          </p>
          <a className={`mono ${styles.down}`} href="#work">
            {ui.scroll}
            <i aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ── Selected work ── */}
      <section id="work" className={`wrap ${styles.section}`} data-ruler={marks.work} data-tab="work">
        <Reveal>
          <h2 className={`h2 ${styles.head}`}>
            {ui.worksHeading}
            <span className="mute">{ui.worksSub}</span>
          </h2>
        </Reveal>

        <Reveal>
          <article className={styles.work}>
            <div>
              <p className={styles.kicker}>
                <img src="/assets/brand/pnnph-mark.png" alt="" width={28} height={28} />
                {ui.delphi.kicker}
              </p>
              <h3 className={styles.title}>{ui.delphi.title}</h3>
              <p className={styles.text}>{ui.delphi.text}</p>
              <span className={`status ${styles.status}`}>{ui.delphi.status}</span>
              <ul className="tags">
                {ui.delphi.tags.map(tag => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a className={`more ${styles.more}`} href={site.delphi.site} target="_blank" rel="noopener">
                {t.works.delphi.visit} <span className="arrow">→</span>
              </a>
            </div>
            <Tilt className={styles.stage}>
              <span className={styles.tint} style={{ "--tint": "var(--tertiary)", "--at": "85% 0%" } as React.CSSProperties} />
              <div className={styles.browser}>
                <div className={styles.browserBar} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <img src={DELPHI_SHOT} alt={t.works.delphi.shotAlt} width={1600} height={830} loading="lazy" />
              </div>
            </Tilt>
          </article>
        </Reveal>

        <Reveal>
          <article className={styles.work}>
            <div>
              <p className={styles.kicker}>
                <img src="/assets/brand/maqzino-icon.png" alt="" width={28} height={28} />
                {ui.maqzino.kicker}
              </p>
              <h3 className={styles.title}>{ui.maqzino.title}</h3>
              <p className={styles.text}>{ui.maqzino.text}</p>
              <span className={`status ${styles.status}`}>{ui.maqzino.status}</span>
              <ul className="tags">
                {ui.maqzino.tags.map(tag => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a className={`more ${styles.more}`} href={maqzinoHref}>
                {ui.maqzino.more} <span className="arrow">→</span>
              </a>
            </div>
            <Tilt className={`${styles.stage} ${styles.fan}`}>
              <span className={styles.tint} style={{ "--tint": "var(--primary)", "--at": "15% 0%" } as React.CSSProperties} />
              {MAQZINO_SHOTS.map((src, i) => (
                <div key={src} className={`phone-frame ${styles.phone}`}>
                  <img src={src} alt={i === 1 ? t.works.maqzino.screenshotAlt : ""} width={930} height={2000} loading="lazy" />
                </div>
              ))}
            </Tilt>
          </article>
        </Reveal>

        <Reveal>
          <article className={styles.work}>
            <div>
              <p className={styles.kicker}>
                <img src="/assets/bamboo/icon.webp" alt="" width={28} height={28} />
                {ui.bamboo.kicker}
              </p>
              <h3 className={styles.title}>{ui.bamboo.title}</h3>
              <p className={styles.text}>{ui.bamboo.text}</p>
              <span className={`status soon ${styles.status}`}>{ui.bamboo.status}</span>
              <ul className="tags">
                {ui.bamboo.tags.map(tag => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a className={`more ${styles.more}`} href={bambooHref}>
                {t.works.bamboo.more} <span className="arrow">→</span>
              </a>
            </div>
            <Tilt className={`${styles.stage} ${styles.combo}`}>
              <span className={styles.tint} style={{ "--tint": "var(--secondary)", "--at": "10% 100%" } as React.CSSProperties} />
              <div className={styles.browser}>
                <div className={styles.browserBar} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <img src={BAMBOO_WEB[0]} alt={t.works.bamboo.webAlt} width={1600} height={830} loading="lazy" />
              </div>
              <div className={`phone-frame ${styles.phone}`}>
                <img src={BAMBOO_PHONE[1]} alt={t.works.bamboo.screenshotAlt} width={600} height={1290} loading="lazy" />
              </div>
            </Tilt>
          </article>
        </Reveal>
      </section>

      {/* ── The path ── */}
      <section id="story" className={`wrap ${styles.section} ${styles.path}`} data-ruler={marks.path} data-tab="story">
        <Reveal className={styles.pathHead}>
          <h2 className="h2">
            {ui.pathHeading}
            <span className="mute">{ui.pathSub}</span>
          </h2>
          <span className={`mono ${styles.pathNote}`}>{ui.pathNote}</span>
          <a className={`more ${styles.more}`} href="about/">
            {ui.aboutPage.more} <span className="arrow">→</span>
          </a>
        </Reveal>
        <Reveal>
          <ol className={styles.timeline}>
            {ui.path.map(step => (
              <li key={step.role}>
                <span className={styles.years}>{step.years}</span>
                <div>
                  <h3>{step.role}</h3>
                  <span className={styles.org}>{step.org}</span>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ── Why both halves ── */}
      <section className={`wrap ${styles.section}`} data-ruler={marks.why} data-tab="story">
        <div className={styles.why}>
          <span className="mono">{ui.whyHeading}</span>
          <LitText text={ui.why} className={styles.whyText} />
        </div>
      </section>

      {/* ── Kind words: only once there is at least one real quote ── */}
      {ui.quotes.length > 0 ? (
        <section className={`wrap ${styles.section}`} data-ruler={marks.words} data-tab="story">
          <Reveal className={styles.wordsHead}>
            <h2 className="h2">
              {ui.wordsHeading}
              <span className="mute">{ui.wordsSub}</span>
            </h2>
            <StripArrows target="quotes" previous={ui.previous} next={ui.next} />
          </Reveal>
          <div id="quotes" className={styles.quotes}>
            {ui.quotes.map(q => (
              <figure key={q.name} className={styles.quote}>
                <blockquote>{q.text}</blockquote>
                <figcaption>
                  <span className={styles.avatar} aria-hidden="true">
                    {q.name.slice(0, 1)}
                  </span>
                  <span>
                    <strong>{q.name}</strong>
                    <br />
                    {q.role}
                  </span>
                </figcaption>
                {q.href ? (
                  <a className="more" href={q.href} target="_blank" rel="noopener">
                    {ui.readFull} <span className="arrow">→</span>
                  </a>
                ) : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {/* ── Notes ── */}
      <section className={`wrap ${styles.section}`} data-ruler={marks.notes} data-tab="story">
        <Reveal>
          <h2 className="h2">
            {t.blog.heading}.
            <span className="mute">{ui.notesSub}</span>
          </h2>
          <ul className={styles.notes}>
            {postsByDate.slice(0, 3).map(post => (
              <li key={post.slug}>
                <a href={`${blogHref}${post.slug}/`}>
                  <time className="mono" dateTime={post.date}>
                    {formatDate(post.date, t.locale, "short")}
                  </time>
                  <span className={styles.noteTitle}>{post[lang].title}</span>
                  <span className="mono">
                    {readingMinutes(post[lang].body).toLocaleString(t.locale)} {t.blog.readTime}
                  </span>
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </main>
  );
}
