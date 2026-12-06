// صفحهٔ اصلی — آدرس /fa/
import type { Metadata } from "next";
import { fa } from "@/content/fa";
import { site } from "@/content/site";
import { Frame } from "@/components/Frame";
import { Home } from "@/components/Home";
import { SiteFooter } from "@/components/SiteFooter";
import { SmoothScroll } from "@/components/SmoothScroll";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  lang: "fa",
  page: "home",
  title: fa.meta.title,
  description: fa.meta.description,
});

export default function HomePersian() {
  return (
    <>
      <SmoothScroll />
      <a className="skip-link" href="#main">
        {fa.nav.skip}
      </a>
      <Frame
        t={fa}
        tab="auto"
        caption={fa.ui.captions.home}
        home=""
        blogHref="/fa/blog/"
        otherLanguageHref="/"
        resumeHref={site.resume.fa}
      />
      <Home t={fa} lang="fa" maqzinoHref="/fa/maqzino/" bambooHref="/fa/bamboo/" blogHref="/fa/blog/" />
      <SiteFooter t={fa} home="" blogHref="/fa/blog/" resumeHref={site.resume.fa} />
    </>
  );
}
