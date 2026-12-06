// The end of every page: a line about me, links, what I'm on now, every way to reach me,
// and one big line that is itself a link. The same contact details as the nav drawer.
import type { Content } from "@/content/en";
import { site } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter({
  t,
  home,
  blogHref,
  resumeHref,
}: {
  t: Content;
  home: string;
  blogHref: string;
  resumeHref: string;
}) {
  const ui = t.ui;
  const year = new Intl.DateTimeFormat(t.locale, { year: "numeric" }).format(new Date());

  return (
    <footer id="contact" className="content" data-ruler={ui.marks.talk} data-tab="contact">
      <div className={styles.foot}>
        <div className={styles.grid}>
          <p className={styles.line}>{ui.footLine}</p>
          <ul className={styles.links}>
            <li>
              <a href={`${home}#work`}>{ui.tabs.work}</a>
            </li>
            <li>
              <a href={`${home}about/`}>{ui.tabs.story}</a>
            </li>
            <li>
              <a href={blogHref}>{ui.tabs.notes}</a>
            </li>
          </ul>
          <div className={styles.now}>
            <span className="mono">{ui.nowHeading}</span>
            <span>{ui.now}</span>
            <span className={styles.meter} aria-hidden="true">
              <i />
            </span>
          </div>
        </div>

        <div className={styles.reach}>
          <p>
            <strong>{ui.reachHeading}</strong>
            <br />
            <span className={styles.muted}>{ui.reachText}</span>
          </p>
          <div className={styles.chips}>
            <a className="chip" href={`mailto:${site.email}`}>
              Email
            </a>
            <a className="chip" href={`tel:${site.phone.tel}`}>
              {ui.call}
            </a>
            <a className="chip" href={site.social.linkedin} target="_blank" rel="noopener">
              {t.contact.linkedin}
            </a>
            <a className="chip" href={site.social.instagram} target="_blank" rel="noopener">
              {t.contact.instagram}
            </a>
            <a className="chip" href={site.social.github} target="_blank" rel="noopener">
              {t.contact.github}
            </a>
            <a className="chip" href={resumeHref}>
              <span aria-hidden="true">↓</span> {ui.cvShort}
            </a>
          </div>
        </div>

        <p className={styles.outro}>
          <a href={`mailto:${site.email}`}>{ui.outro}</a>
        </p>
        <div className={styles.legal}>
          <span>
            © {year} {t.footer.rights}
          </span>
          <span>pnnph</span>
        </div>
      </div>
    </footer>
  );
}
