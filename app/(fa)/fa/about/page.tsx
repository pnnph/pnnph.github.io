// صفحهٔ «درباره» — آدرس /fa/about/
import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { fa } from "@/content/fa";
import { site } from "@/content/site";
import { AboutPage } from "@/components/AboutPage";

export const metadata: Metadata = pageMeta({
  lang: "fa",
  page: "about",
  title: `${fa.ui.aboutPage.title.replace(/\.$/, "")} — ${fa.meta.title}`,
  description: fa.about.lead,
});

export default function About() {
  return <AboutPage t={fa} home="/fa/" blogHref="/fa/blog/" otherLanguageHref="/about/" resumeHref={site.resume.fa} />;
}
