// فهرست یادداشت‌ها — آدرس /blog/ و /fa/blog/
//
// خود نوشته‌ها در content/posts.ts هستند. اینجا فقط مرتبشان می‌کند و نشان می‌دهد.
import type { Content } from "@/content/en";
import type { Language } from "@/content/site";
import { postsByDate, readingMinutes } from "@/content/posts";
import { Frame } from "./Frame";
import { Reveal } from "./Reveal";
import { SiteFooter } from "./SiteFooter";
import { SmoothScroll } from "./SmoothScroll";
import { formatDate, formatNumber } from "@/lib/format";
import styles from "./Blog.module.css";

export function BlogIndex({
  t,
  lang,
  home,
  blogHref,
  otherLanguageHref,
  resumeHref,
}: {
  t: Content;
  lang: Language;
  home: string;
  blogHref: string;
  otherLanguageHref: string;
  resumeHref: string;
}) {
  return (
    <>
      <SmoothScroll />
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>
      <Frame
        t={t}
        tab="notes"
        caption={t.ui.captions.notes}
        home={home}
        blogHref={blogHref}
        otherLanguageHref={otherLanguageHref}
        resumeHref={resumeHref}
      />

      <main id="main" className="content">
        <div className="wrap">
          <header className={styles.hero} data-ruler={t.ui.marks.notes}>
            <h1 className={`h2 ${styles.big}`}>
              {t.blog.heading}.<span className="mute">{t.ui.notesSub}</span>
            </h1>
            <p className={styles.lead}>{t.blog.lead}</p>
          </header>

          <Reveal>
            {postsByDate.length === 0 ? (
              <p className={styles.empty}>{t.blog.empty}</p>
            ) : (
              <ul className={styles.list} data-ruler={t.ui.marks.list}>
                {postsByDate.map(post => {
                  const text = post[lang];
                  return (
                    <li key={post.slug}>
                      <a href={`${blogHref}${post.slug}/`} className={styles.item}>
                        <time className="mono" dateTime={post.date}>
                          {formatDate(post.date, t.locale, "short")}
                        </time>
                        <span className={styles.text}>
                          <span className={styles.title}>{text.title}</span>
                          <span className={styles.lede}>{text.lede}</span>
                        </span>
                        <span className="mono">
                          {formatNumber(readingMinutes(text.body), t.locale)} {t.blog.readTime}
                        </span>
                        <span className="arrow" aria-hidden="true">
                          →
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </Reveal>
        </div>
      </main>

      <SiteFooter t={t} home={home} blogHref={blogHref} resumeHref={resumeHref} />
    </>
  );
}
