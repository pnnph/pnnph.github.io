// One template for every product page (Maqzino, Bamboo): a big name, a role/platform/status
// row, the video, then numbered sections with their titles held in a side column, and a link
// to the next project at the end. Shared labels come from maqzinoPage so no sentence exists twice.
import type { Content } from "@/content/en";
import { site } from "@/content/site";
import { BAMBOO_PHONE, BAMBOO_WEB } from "./bambooShots";
import { Frame } from "./Frame";
import { Gallery } from "./Gallery";
import { Reveal } from "./Reveal";
import { SiteFooter } from "./SiteFooter";
import { SmoothScroll } from "./SmoothScroll";
import { formatNumber } from "@/lib/format";
import styles from "./ProjectPage.module.css";

export type ProjectProps = {
  t: Content;
  home: string;
  blogHref: string;
  otherLanguageHref: string;
  resumeHref: string;
};

type Store = { name: string; url: string; action: string; external: boolean };

export function ProjectPage({ t, home, blogHref, otherLanguageHref, resumeHref, project }: ProjectProps & { project: "maqzino" | "bamboo" }) {
  const ui = t.ui;
  const { marks } = ui;
  const { maqzino, bamboo, delphi } = t.works;
  const shared = t.maqzinoPage;
  const labels = { close: shared.close, previous: ui.previous, next: ui.next };
  const isMaqzino = project === "maqzino";
  const w = isMaqzino ? maqzino : bamboo;

  // A store row gets a button only when its link really opens; until then it says so in words.
  const stores: Store[] = isMaqzino
    ? [
        { name: "Cafe Bazaar", url: site.maqzino.bazaar, action: maqzino.get, external: true },
        { name: "Myket", url: site.maqzino.myket, action: maqzino.get, external: true },
        { name: maqzino.web, url: site.maqzino.web, action: maqzino.open, external: false },
      ]
    : [
        { name: "Cafe Bazaar", url: site.delphi.bamboo, action: maqzino.get, external: true },
        { name: "Myket", url: site.delphi.bambooMyket, action: maqzino.get, external: true },
        { name: bamboo.web, url: site.delphi.bambooWeb, action: maqzino.open, external: true },
      ];
  const pending = isMaqzino ? maqzino.inReview : bamboo.soon;
  const next = isMaqzino
    ? { href: `${home}bamboo/`, name: bamboo.name, tagline: bamboo.tagline }
    : { href: `${home}maqzino/`, name: maqzino.name, tagline: maqzino.tagline };

  let n = 0;
  const Section = ({ mark, title, children }: { mark: string; title: string; children: React.ReactNode }) => (
    <Reveal>
      <section className={styles.row} data-ruler={mark}>
        <div className={styles.label}>
          <span className="mono">{formatNumber(++n, t.locale, 2)}</span>
          <h2>{title}</h2>
        </div>
        <div className={styles.body}>{children}</div>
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
        tab="work"
        caption={ui.captions[project]}
        home={home}
        blogHref={blogHref}
        otherLanguageHref={otherLanguageHref}
        resumeHref={resumeHref}
      />

      <main id="main" className="content">
        <div className="wrap">
          <header className={styles.hero} data-ruler={marks.top}>
            <a className="back" href={`${home}#work`}>
              <span className="arrow" aria-hidden="true">
                ←
              </span>
              {shared.back}
            </a>
            <img
              className={styles.icon}
              src={isMaqzino ? "/assets/brand/maqzino-icon.png" : "/assets/bamboo/icon.webp"}
              alt=""
              width={256}
              height={256}
            />
            <h1 className={styles.title}>
              {w.name}
              <span className={styles.dot}>.</span>
            </h1>
            <p className={styles.tagline}>{w.tagline}</p>
            <dl className={styles.meta}>
              <div>
                <dt className="mono">{ui.project.role}</dt>
                <dd>{w.role}</dd>
              </div>
              <div>
                <dt className="mono">{ui.project.platform}</dt>
                <dd>{ui.project[project].platform}</dd>
              </div>
              <div>
                <dt className="mono">{ui.project.status}</dt>
                <dd>
                  <span className={isMaqzino ? "status" : "status soon"}>{ui.project[project].status}</span>
                </dd>
              </div>
            </dl>
          </header>

          <Reveal>
            <section id="video" className={styles.video} data-ruler={marks.video}>
              <video
                src={`/assets/${project}/video/${project}.mp4`}
                poster={`/assets/${project}/video/poster.webp`}
                controls
                preload="none"
                playsInline
                width={720}
                height={1280}
                aria-label={`${w.name} — ${shared.videoLabel}`}
              />
            </section>
          </Reveal>

          <Section mark={marks.what} title={shared.overviewHeading}>
            <p className={styles.lead}>{w.description}</p>
          </Section>

          <Section mark={marks.does} title={shared.featuresHeading}>
            <ol className={styles.features}>
              {w.features.map((f, i) => (
                <li key={f}>
                  <span className="mono">{formatNumber(i + 1, t.locale, 2)}</span>
                  <span>{f}</span>
                </li>
              ))}
            </ol>
          </Section>

          {isMaqzino ? (
            <>
              <Section mark={marks.angles} title={shared.anglesHeading}>
                <div className={styles.angles}>
                  {shared.angles.map((a, i) => (
                    <div key={a.title} className={styles.angle}>
                      <span className="mono">{formatNumber(i + 1, t.locale, 2)}</span>
                      <h3>{a.title}</h3>
                      <p>{a.text}</p>
                    </div>
                  ))}
                </div>
              </Section>
              <Section mark={marks.screens} title={shared.galleryHeading}>
                <p className={styles.note}>{shared.galleryNote}</p>
                <Gallery id="screens" hint={ui.project.drag} captions={shared.shots} labels={labels} />
              </Section>
            </>
          ) : (
            <>
              <Section mark={marks.phone} title={t.bambooPage.phoneHeading}>
                <p className={styles.note}>{t.bambooPage.phoneNote}</p>
                <Gallery
                  id="phone"
                  hint={ui.project.drag}
                  captions={t.bambooPage.phoneShots}
                  labels={labels}
                  shots={BAMBOO_PHONE}
                  width={600}
                  height={1290}
                />
              </Section>
              <Section mark={marks.computer} title={t.bambooPage.webHeading}>
                <p className={styles.note}>{t.bambooPage.webNote}</p>
                <Gallery
                  id="computer"
                  hint={ui.project.drag}
                  captions={t.bambooPage.webShots}
                  labels={labels}
                  shots={BAMBOO_WEB}
                  width={1600}
                  height={830}
                  wide
                />
              </Section>
            </>
          )}

          <Section mark={marks.stack} title={ui.project.stack}>
            <ul className={`tags ${styles.stack}`}>
              {w.stack.map(s => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Section>

          <Section mark={marks.get} title={maqzino.statusHeading}>
            <ul className={styles.stores}>
              {stores.map(store => (
                <li key={store.name}>
                  <span>{store.name}</span>
                  {store.url ? (
                    <a
                      className="more"
                      href={store.url}
                      {...(store.external ? { target: "_blank", rel: "noopener" } : {})}
                    >
                      {store.action} <span className="arrow">→</span>
                    </a>
                  ) : (
                    <span className={styles.pending}>{pending}</span>
                  )}
                </li>
              ))}
            </ul>
            {isMaqzino ? (
              <p className={styles.fine}>
                <a href={site.maqzino.privacy}>{maqzino.privacy}</a>
                <br />
                {maqzino.credit}
              </p>
            ) : (
              <p className={styles.fine}>
                {t.bambooPage.platform}{" "}
                <a href={site.delphi.site} target="_blank" rel="noopener">
                  {delphi.name}
                </a>
              </p>
            )}
          </Section>

          {/* Support stays on the site, never inside the app — why, in content/site.ts. */}
          {isMaqzino && site.support.hamibash ? (
            <Section mark={marks.support} title={maqzino.supportHeading}>
              <div className={styles.support}>
                <p>{maqzino.supportBody}</p>
                <a className={`chip ${styles.solid}`} href={site.support.hamibash} target="_blank" rel="noopener">
                  {maqzino.supportAction} <span className="arrow">→</span>
                </a>
              </div>
            </Section>
          ) : null}

          <Reveal>
            <section className={styles.next} data-ruler={marks.next}>
              <a href={next.href}>
                <span className="mono">{ui.project.next}</span>
                <span className={styles.nextName}>
                  {next.name} <span className="arrow">→</span>
                </span>
                <span className={styles.nextTagline}>{next.tagline}</span>
              </a>
            </section>
          </Reveal>
        </div>
      </main>

      <SiteFooter t={t} home={home} blogHref={blogHref} resumeHref={resumeHref} />
    </>
  );
}
