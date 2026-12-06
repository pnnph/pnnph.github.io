// «درباره» — آدرس /about/ و /fa/about/
// متن معرفی از about در فایل‌های محتوا؛ تحصیلات، دوره‌ها، مهارت‌ها، زبان‌ها و کتاب از
// ui.aboutPage، که با رزومه‌های tools/cv/ هم‌خوان است. ردیف‌های شماره‌دار همان قالب صفحه‌های محصول‌اند.
import type { Content } from "@/content/en";
import { site } from "@/content/site";
import { formatNumber } from "@/lib/format";
import { Frame } from "./Frame";
import { Reveal } from "./Reveal";
import { SiteFooter } from "./SiteFooter";
import { SmoothScroll } from "./SmoothScroll";
import row from "./ProjectPage.module.css";
import styles from "./AboutPage.module.css";

export function AboutPage({
  t,
  home,
  blogHref,
  otherLanguageHref,
  resumeHref,
}: {
  t: Content;
  home: string;
  blogHref: string;
  otherLanguageHref: string;
  resumeHref: string;
}) {
  const ui = t.ui;
  const page = ui.aboutPage;
  const { marks } = ui;

  let n = 0;
  const Section = ({ mark, title, children }: { mark: string; title: string; children: React.ReactNode }) => (
    <Reveal>
      <section className={row.row} data-ruler={mark}>
        <div className={row.label}>
          <span className="mono">{formatNumber(++n, t.locale, 2)}</span>
          <h2>{title}</h2>
        </div>
        <div className={row.body}>{children}</div>
      </section>
    </Reveal>
  );

  return (
    <>
      <SmoothScroll />
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>
      <Frame
        t={t}
        tab="story"
        caption={ui.captions.about}
        home={home}
        blogHref={blogHref}
        otherLanguageHref={otherLanguageHref}
        resumeHref={resumeHref}
      />

      <main id="main" className="content">
        <div className="wrap">
          <header className={styles.hero} data-ruler={marks.about}>
            <div>
              <h1 className={`h2 ${styles.title}`}>
                {page.title}
                <span className="mute">{page.sub}</span>
              </h1>
              <p className={styles.lead}>{t.about.lead}</p>
              {t.about.paragraphs.map(p => (
                <p key={p} className={styles.para}>
                  {p}
                </p>
              ))}
            </div>
            <figure className={styles.photo}>
              <img src={site.photo[site.photoVariant]} alt={t.hero.photoAlt} width={1000} height={1000} />
              <figcaption className="mono">{page.photoNote}</figcaption>
            </figure>
          </header>

          <Section mark={marks.education} title={page.educationHeading}>
            <ul className={styles.education}>
              {page.education.map(e => (
                <li key={e.degree}>
                  <strong>{e.degree}</strong>
                  <span className={styles.place}>{e.place}</span>
                  <span className={styles.years}>{e.years}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section mark={marks.courses} title={page.coursesHeading}>
            <ul className={row.stores}>
              {page.courses.map(c => (
                <li key={c.name}>
                  <span>{c.name}</span>
                  <span className={row.pending}>{c.years}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section mark={marks.skills} title={page.skillsHeading}>
            <div className={styles.skills}>
              {page.skills.map(group => (
                <div key={group.title}>
                  <span className="mono">{group.title}</span>
                  <ul className="tags">
                    {group.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section mark={marks.languages} title={page.languagesHeading}>
            <div className={styles.languages}>
              {page.languages.map(l => (
                <div key={l.name}>
                  <span className="mono">{l.name}</span>
                  <b>{l.level}</b>
                </div>
              ))}
            </div>
          </Section>

          <Section mark={marks.interests} title={page.interestsHeading}>
            <ul className={`tags ${row.stack}`}>
              {t.about.interests.items.map(i => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </Section>

          <Section mark={marks.writing} title={page.bookHeading}>
            <div className={styles.book}>
              <span className="mono">{page.bookLabel}</span>
              <p>{page.book}</p>
              <span className={styles.bookNote}>{page.bookNote}</span>
            </div>
          </Section>
        </div>
      </main>

      <SiteFooter t={t} home={home} blogHref={blogHref} resumeHref={resumeHref} />
    </>
  );
}
