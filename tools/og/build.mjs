// کارت‌های پیش‌نمایش لینک را از HTML به JPG می‌برد — ۱۲۰۰×۶۳۰.
//   node tools/og/build.mjs
import { openChrome } from "../preview/cdp.mjs";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "../..");
const page = await openChrome({ port: 9411 });
try {
  for (const lang of ["en", "fa"]) {
    await page.viewport(1200, 630, 1);
    await page.load(pathToFileURL(resolve(import.meta.dirname, `${lang}.html`)).href);
    await new Promise(r => setTimeout(r, 400));
    const out = resolve(ROOT, `public/assets/og/og-${lang}.jpg`);
    writeFileSync(out, await page.png({ jpeg: true }));
    console.log(out);
  }
} finally {
  page.close();
}
