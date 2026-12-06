// صفحهٔ «درباره» — آدرس /about/
import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { en } from "@/content/en";
import { site } from "@/content/site";
import { AboutPage } from "@/components/AboutPage";

export const metadata: Metadata = pageMeta({
  lang: "en",
  page: "about",
  title: `${en.ui.aboutPage.title.replace(/\.$/, "")} — ${en.meta.title}`,
  description: en.about.lead,
});

export default function About() {
  return <AboutPage t={en} home="/" blogHref="/blog/" otherLanguageHref="/fa/about/" resumeHref={site.resume.en} />;
}
