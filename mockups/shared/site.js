// Shared chrome for every mockup page: the sheet, guides, ruler, nav card with the contact
// drawer, bottom bar, footer, language/theme switches. MOCKUP ONLY — the real site will do
// this in React components.
//
// A page sets window.PAGE before loading this file:
//   tab      "auto" (home: follows the scroll) or the tab that stays lit: work | notes
//   caption  { en, fa } — the line under the nav
//   marks    { en: {mark: label}, fa: {...} } — names the ruler shows per data-mark section
//   fa       Persian for the page's own [data-t] keys (English stays in the markup)
//   render   optional (lang) => html for <main>, for pages built from content.js
//   after    optional (lang) => void, runs after every language change
(() => {
  const P = window.PAGE;
  const root = document.documentElement;
  const q = new URLSearchParams(location.search);
  const store = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } },
                  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
  const home = P.tab === "auto" ? "" : "../home/index.html";

  const FA = {
    place: "تهران، ایران · ۳۵٫۶۹° شمالی ۵۱٫۳۹° شرقی", lights: "چراغ‌ها",
    navHome: "خانه", navWork: "کارها", navStory: "مسیر", navNotes: "یادداشت‌ها", navContact: "تماس",
    quip: "دعوت به قهوه هم پذیرفته می‌شود.", cv: "مرا با خودت ببر (PDF)", cvShort: "رزومه (PDF)", call: "تلفن",
    footLine: "روان‌شناسی که چیز می‌سازد — آرام، از روی عمد.", nowH: "الان", nowT: "مشغول: انتشار رسمی بامبو",
    reachH: "در تماس باشیم. بدترین حالت؟ یک قهوه با هم می‌خوریم.", reachT: "ایمیل سریع‌ترین راه است. همه را می‌خوانم.",
    outro: "تا اینجا خواندی؟ بیا حرف بزنیم.", legal: "© ۱۴۰۵ پیمان عسگری",
    caption: P.caption.fa,
  };

  const main = document.querySelector("main");
  main.insertAdjacentHTML("beforebegin", `
<div class="guides" aria-hidden="true">
  <i class="v s"></i><i class="v e"></i><i class="v mid"></i>
  <i class="h top"></i><i class="h bot"></i>
  <div class="ruler"></div>
</div>
<div class="band top" aria-hidden="true"></div><div class="band bot" aria-hidden="true"></div>
<div class="dots" aria-hidden="true">
  <i class="dot" style="top:var(--navline);inset-inline-start:var(--gutter)"></i>
  <i class="dot" style="top:var(--navline);inset-inline-start:calc(100% - var(--gutter))"></i>
  <i class="dot" style="bottom:calc(var(--footline) - 5px);inset-inline-start:var(--gutter)"></i>
  <i class="dot" style="bottom:calc(var(--footline) - 5px);inset-inline-start:calc(100% - var(--gutter))"></i>
</div>
<div class="sheet" aria-hidden="true"></div>
<div class="bar">
  <button class="lights" id="theme" type="button"><span class="sw"></span><span data-t="lights">Lights on·off</span></button>
  <span class="place" data-t="place">Tehran, Iran · 35.69°N 51.39°E</span>
  <span class="clock" id="clock">--:--</span>
</div>
<header class="nav" id="nav">
  <nav class="tabs" aria-label="Main">
    <a href="${home}#top" data-tab="home" data-t="navHome">Home</a>
    <a href="${home}#work" data-tab="work" data-t="navWork">Work</a>
    <a href="${home}#story" data-tab="story" data-t="navStory">Story</a>
    <a href="../blog/index.html" data-tab="notes" data-t="navNotes">Notes</a>
    <button type="button" id="contactBtn" data-tab="contact" aria-expanded="false" aria-controls="drawer" data-t="navContact">Contact</button>
    <button type="button" class="lang" id="lang" aria-label="Switch language">FA</button>
  </nav>
  <div class="drawer" id="drawer"><div>
    <div class="contact">
      <a href="#">peimanasgari@gmail.com</a>
      <a href="tel:+447402004415" dir="ltr">tel: +44 7402 004415</a>
      <span class="soc"><a href="#">LinkedIn</a><a href="#">Instagram</a><a href="#">GitHub</a></span>
      <span class="quip" data-t="quip">Coffee invitations also accepted.</span>
      <a class="cv" href="#"><span aria-hidden="true">↓</span> <span data-t="cv">Take me with you (PDF)</span></a>
    </div>
  </div></div>
  <div class="caption" data-t="caption">${P.caption.en}</div>
</header>`);

  main.insertAdjacentHTML("afterend", `
<footer id="contact" data-mark="talk">
  <div class="foot">
    <div class="foot-grid">
      <p data-t="footLine">A psychologist who builds things — calm on purpose.</p>
      <ul>
        <li><a href="${home}#work" data-t="navWork">Work</a></li>
        <li><a href="${home}#story" data-t="navStory">Story</a></li>
        <li><a href="../blog/index.html" data-t="navNotes">Notes</a></li>
      </ul>
      <div class="now"><span class="mono" data-t="nowH">Now</span><span data-t="nowT">Building: Bamboo's official launch</span><span class="meter"><i></i></span></div>
    </div>
    <div class="reach">
      <p><strong data-t="reachH">Get in touch. Worst case, we'll have a coffee.</strong><br><span style="color:var(--text-muted)" data-t="reachT">Email is fastest. I read every one.</span></p>
      <div class="links">
        <a class="chip" href="#">Email</a><a class="chip" href="tel:+447402004415" data-t="call">Call</a><a class="chip" href="#">LinkedIn</a><a class="chip" href="#">Instagram</a><a class="chip" href="#">GitHub</a>
        <a class="chip" href="#"><span aria-hidden="true">↓</span> <span data-t="cvShort">CV (PDF)</span></a>
      </div>
    </div>
    <p class="outro"><a href="#" data-t="outro">Read this far? Let's talk.</a></p>
    <div class="legal"><span data-t="legal">© 2026 Peiman Asgari</span><span>pnnph</span></div>
  </div>
</footer>
<div class="mk" role="group" aria-label="Persian font style (mockup only)">
  <span>نقطه‌ها:</span>
  <button type="button" data-f="square">مربع</button>
  <button type="button" data-f="dots">دایره</button>
  <button type="button" data-f="round">گرد</button>
</div>`);

  let lang = "en";
  const en = {};
  const dictFa = { ...FA, ...(P.fa || {}) };
  const captureEn = () => document.querySelectorAll("[data-t]").forEach(el => { if (!(el.dataset.t in en)) en[el.dataset.t] = el.innerHTML; });

  function setLang(l) {
    lang = l; store.set("mk-lang", l);
    root.lang = l; root.dir = l === "fa" ? "rtl" : "ltr";
    if (P.render) main.innerHTML = P.render(l);
    captureEn();
    const dict = l === "fa" ? dictFa : en;
    document.querySelectorAll("[data-t]").forEach(el => { el.innerHTML = dict[el.dataset.t] ?? en[el.dataset.t]; });
    document.getElementById("lang").textContent = l === "fa" ? "EN" : "FA";
    splitManifesto(); wire(); P.after?.(l); buildRuler(); tick();
  }
  const setTheme = t => { t === "dark" ? root.dataset.theme = "dark" : delete root.dataset.theme; store.set("mk-theme", t); };
  const setFaFont = f => { f === "square" ? delete root.dataset.fafont : root.dataset.fafont = f;
    document.querySelectorAll(".mk button").forEach(b => b.classList.toggle("on", b.dataset.f === f)); };
  document.getElementById("lang").onclick = () => setLang(lang === "en" ? "fa" : "en");
  document.getElementById("theme").onclick = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  document.querySelectorAll(".mk button").forEach(b => b.onclick = () => setFaFont(b.dataset.f));

  // Nav: one dot under where you are; while the contact drawer is open, the dot moves to Contact.
  const nav = document.getElementById("nav"), cBtn = document.getElementById("contactBtn");
  let here = P.tab === "auto" ? "home" : P.tab;
  function paintTabs() {
    const open = nav.classList.contains("open");
    document.querySelectorAll(".tabs [data-tab]").forEach(t => {
      const on = open ? t.dataset.tab === "contact" : t.dataset.tab === here;
      t.classList.toggle("on", on);
      on ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current");
    });
  }
  const setOpen = o => { nav.classList.toggle("open", o); cBtn.setAttribute("aria-expanded", o); paintTabs(); };
  cBtn.onclick = () => setOpen(!nav.classList.contains("open"));
  document.querySelectorAll(".tabs a").forEach(a => a.addEventListener("click", () => setOpen(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", e => { if (!nav.contains(e.target)) setOpen(false); });

  // Ruler: numbered ticks in the gutter; the current section's name rides beside a dot cursor.
  const ruler = document.querySelector(".ruler");
  let label, cursor, sections = [];
  function buildRuler() {
    sections = [...document.querySelectorAll("[data-mark]")];
    ruler.innerHTML = "";
    const n = 40, num = new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en");
    for (let i = 0; i <= n; i++) {
      const t = document.createElement("i");
      t.className = "tick" + (i % 5 === 0 ? " major" : "");
      t.style.top = (i / n * 100) + "%";
      ruler.append(t);
      if (i % 5 === 0) {
        const s = document.createElement("span");
        s.className = "num"; s.textContent = num.format(i * 25); s.style.top = (i / n * 100) + "%";
        ruler.append(s);
      }
    }
    label = document.createElement("span"); label.className = "label"; ruler.append(label);
    cursor = document.createElement("i"); cursor.className = "cursor"; ruler.append(cursor);
    onScroll();
  }
  const HOME_TABS = { hello: "home", work: "work", path: "story", why: "story", words: "story", notes: "story", talk: "contact" };
  function onScroll() {
    const p = scrollY / Math.max(1, root.scrollHeight - innerHeight);
    let cur = 0;
    sections.forEach((s, i) => { if (!s.hidden && s.getBoundingClientRect().top < innerHeight * .45) cur = i; });
    const mark = sections[cur]?.dataset.mark;
    if (cursor) { cursor.style.top = (p * 100) + "%"; label.style.top = (p * 100) + "%"; label.textContent = (P.marks[lang][mark] ?? (lang === "fa" ? "تماس" : "Talk")); label.style.opacity = 1; }
    ruler.querySelectorAll(".num").forEach(s => { s.style.opacity = Math.abs(parseFloat(s.style.top) - p * 100) < 5 ? 0 : 1; });
    if (P.tab === "auto") here = HOME_TABS[mark] ?? "home";
    paintTabs();
    litManifesto();
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", buildRuler);

  function splitManifesto() {
    const m = document.getElementById("manifesto"); if (!m) return;
    m.innerHTML = m.textContent.split(/(\s+)/).map(w => w.trim() ? `<span>${w}</span>` : w).join("");
  }
  function litManifesto() {
    const m = document.getElementById("manifesto"); if (!m) return;
    const r = m.getBoundingClientRect();
    const p = q.has("all") ? 1 : Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
    const words = m.querySelectorAll("span");
    words.forEach((w, i) => w.classList.toggle("lit", i / words.length < p));
  }

  function tick() {
    const f = new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-GB", { timeZone: "Asia/Tehran", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    document.getElementById("clock").textContent = f.format(new Date()) + (lang === "fa" ? " · به وقت تهران" : " IRST");
  }
  setInterval(tick, 1000);

  // Per render: reveal on scroll, gentle tilt on stages, arrow buttons on horizontal strips.
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  const moving = !matchMedia("(prefers-reduced-motion: reduce)").matches && matchMedia("(pointer: fine)").matches;
  function wire() {
    document.querySelectorAll(".rv:not(.in)").forEach(el => q.has("all") ? el.classList.add("in") : io.observe(el));
    if (moving) document.querySelectorAll("[data-tilt]:not([data-wired])").forEach(st => {
      st.dataset.wired = "";
      st.addEventListener("pointermove", e => {
        const r = st.getBoundingClientRect();
        st.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 5 + "deg");
        st.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 5 + "deg");
      });
      st.addEventListener("pointerleave", () => { st.style.setProperty("--rx", "0deg"); st.style.setProperty("--ry", "0deg"); });
    });
    document.querySelectorAll("[data-strip]").forEach(b => b.onclick = () => {
      const s = document.getElementById(b.dataset.strip);
      s.scrollBy({ left: Number(b.dataset.dir) * s.firstElementChild.offsetWidth * (lang === "fa" ? -1 : 1), behavior: "smooth" });
    });
  }

  // Language and theme follow you between mockup pages (this tab only).
  setTheme(q.get("theme") || store.get("mk-theme") || "light");
  setFaFont(q.get("fafont") || "round");
  setLang(q.get("lang") || store.get("mk-lang") || "en");
  if (q.has("contact")) setOpen(true);
  // Round won; the dot-style picker only comes back with ?fonts.
  if (!q.has("fonts")) document.querySelector(".mk").remove();
  window.MK = { get lang() { return lang; }, rebuild: buildRuler };
})();
