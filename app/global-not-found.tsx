// صفحهٔ ۴۰۴.
//
// چون هر زبان چیدمان ریشهٔ خودش را دارد، این صفحه باید خودش <html> را بسازد.
// انگلیسی است، چون آدرسِ اشتباه می‌تواند هر جای سایت باشد و زبانش معلوم نیست —
// ولی هر دو راه بازگشت را نشان می‌دهد.
import type { Metadata } from "next";
import { en } from "@/content/en";
import { fa } from "@/content/fa";
import { site } from "@/content/site";
import { Frame } from "@/components/Frame";
import { themeScript } from "@/lib/theme";
import styles from "@/components/NotFound.module.css";
import "@/styles/global.css";

export const metadata: Metadata = {
  title: `404 — ${en.meta.title}`,
  description: en.notFound.heading,
};

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Frame
          t={en}
          tab="none"
          caption={en.ui.captions.notFound}
          home="/"
          blogHref="/blog/"
          otherLanguageHref="/fa/"
          resumeHref={site.resume.en}
        />
        <main className={`content ${styles.wrap}`} data-ruler="404">
          <p className="mono">404</p>
          <h1 className="h2">
            {en.notFound.heading}
            <span className="mute">{en.notFound.text}</span>
          </h1>
          <div className={styles.actions}>
            <a href="/" className="chip">
              {en.notFound.home}
            </a>
            <a href="/fa/" className="chip" lang="fa" dir="rtl">
              {fa.notFound.home}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
