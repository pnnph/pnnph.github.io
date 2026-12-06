/** Runs before the page paints, so a visitor who chose dark never sees a flash of light.
 *  The site opens light; only the visitor's own choice (kept in localStorage) changes that. */
export const themeScript = `
document.documentElement.classList.add("js");
try {
  var t = localStorage.getItem("theme");
  if (t === "dark" || t === "light") document.documentElement.dataset.theme = t;
} catch (e) {}
`;
