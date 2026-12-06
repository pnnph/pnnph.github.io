const root = process.argv[2];
const { en } = await import(`file://${root}/content/en.ts`);
const { fa } = await import(`file://${root}/content/fa.ts`);
const { posts } = await import(`file://${root}/content/posts.ts`);
const { site } = await import(`file://${root}/content/site.ts`);
const fs = await import("node:fs");
fs.writeFileSync(`${root}/mockups/shared/content.js`, "// Generated from content/*.ts for the mockups. Rebuild: node mockups/shared/dump.mjs "$(pwd -W)"\nwindow.CONTENT = " + JSON.stringify({ en, fa, posts, site }, null, 1) + ";\n");
console.log("ok");
