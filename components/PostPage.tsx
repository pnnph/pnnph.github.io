// یک یادداشت — آدرس /blog/<slug>/ و /fa/blog/<slug>/
//
// بدنهٔ متن یک فهرست ساده در content/posts.ts است: رشتهٔ تنها یعنی پاراگراف،
// ["h", ...] یعنی تیتر میانی و ["q", ...] یعنی جملهٔ برجسته. خط‌کش کنار صفحه
// تیترهای میانی را نشان می‌دهد.
import type { Content } from "@/content/en";
import type { Language } from "@/content/site";
import type { Post } from "@/content/posts";
import { readingMinutes } from "@/content/posts";
import { Frame } from "./Frame";
import { Reveal } from "./Reveal";
import { SiteFooter } from "./SiteFooter";
import { SmoothScroll } from "./SmoothScroll";
import { formatDate, formatNumber } from "@/lib/format";
import styles from "./Blog.module.css";

export function PostPage({
  t,
  lang,
  post,
  home,
  blogHref,
  otherLanguageHref,
  resumeHref,
}: {
  t: Content;
  lang: Language;
  post: Post;
  home: string;
  blogHref: string;
  otherLanguageHref: string;
  resumeHref: string;
}) {
  const text = post[lang];
  const minutes = readingMinutes(text.body);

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
        <article className={styles.post}>
          <header className={styles.postHead} data-ruler={t.ui.marks.start}>
            <a href={blogHref} className="back">
              <span className="arrow" aria-hidden="true">
                ←
              </span>
              {t.blog.back}
            </a>
            <p className={`mono ${styles.postMeta}`}>
              {t.blog.postEyebrow} · <time dateTime={post.date}>{formatDate(post.date, t.locale)}</time> ·{" "}
              {formatNumber(minutes, t.locale)} {t.blog.readTime}
            </p>
            <h1 className={styles.postTitle}>{text.title}</h1>
            <p className={styles.postLede}>{text.lede}</p>
          </header>

          <Reveal>
            <div className={styles.body}>
              {text.body.map((block, i) => {
                if (typeof block === "string") return <p key={i}>{block}</p>;
                const [kind, value] = block;
                return kind === "h" ? (
                  <h2 key={i} data-ruler={value}>
                    {value}
                  </h2>
                ) : (
                  <blockquote key={i} className={styles.pull}>
                    {value}
                  </blockquote>
                );
              })}
            </div>
          </Reveal>

          <a href={blogHref} className={`back ${styles.postBack}`}>
            <span className="arrow" aria-hidden="true">
              ←
            </span>
            {t.ui.backToNotes}
          </a>
        </article>
      </main>

      <SiteFooter t={t} home={home} blogHref={blogHref} resumeHref={resumeHref} />
    </>
  );
}
