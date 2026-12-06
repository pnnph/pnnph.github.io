// صفحهٔ اصلی — آدرس /
import type { Metadata } from "next";
import { en } from "@/content/en";
import { site } from "@/content/site";
import { Frame } from "@/components/Frame";
import { Home } from "@/components/Home";
import { SiteFooter } from "@/components/SiteFooter";
import { SmoothScroll } from "@/components/SmoothScroll";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  lang: "en",
  page: "home",
  title: en.meta.title,
  description: en.meta.description,
});

export default function HomeEnglish() {
  return (
    <>
      <SmoothScroll />
      <a className="skip-link" href="#main">
        {en.nav.skip}
      </a>
      <Frame
        t={en}
        tab="auto"
        caption={en.ui.captions.home}
        home=""
        blogHref="/blog/"
        otherLanguageHref="/fa/"
        resumeHref={site.resume.en}
      />
      <Home t={en} lang="en" maqzinoHref="/maqzino/" bambooHref="/bamboo/" blogHref="/blog/" />
      <SiteFooter t={en} home="" blogHref="/blog/" resumeHref={site.resume.en} />
    </>
  );
}
