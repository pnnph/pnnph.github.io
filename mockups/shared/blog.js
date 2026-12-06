// Notes: the index and one post, filled from content/posts.ts via shared/content.js. MOCKUP ONLY.
(() => {
  const words = p => [p.lede, ...p.body.map(b => typeof b === "string" ? b : b[1])].join(" ").split(/\s+/).length;
  const fmt = (lang, n) => new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en").format(n);
  const date = (lang, d) => new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-GB", { month: "short", year: "numeric" }).format(new Date(d));
  const mins = (lang, p) => `${fmt(lang, Math.max(1, Math.ceil(words(p) / 200)))} ${window.CONTENT[lang].blog.readTime}`;
  const L = { en: { notesSub: "Thinking out loud, now and then.", next: "Back to all notes" },
              fa: { notesSub: "گاهی، بلند فکر کردن.", next: "بازگشت به همهٔ یادداشت‌ها" } };

  window.blogIndex = lang => {
    const B = window.CONTENT[lang].blog, posts = window.CONTENT.posts;
    return `<div class="wrap">
      <section class="bl-hero" data-mark="notes">
        <h1 class="h2 big"><span>${B.heading}.</span><span class="mute">${L[lang].notesSub}</span></h1>
        <p class="lead">${B.lead}</p>
      </section>
      <section class="bl-list rv" data-mark="list">
        ${posts.map(p => { const t = p[lang]; return `
          <a class="bl-item" href="post.html">
            <span class="mono">${date(lang, p.date)}</span>
            <span class="bl-text"><span class="bl-title">${t.title}</span><span class="bl-lede">${t.lede}</span></span>
            <span class="mono">${mins(lang, t)}</span>
            <span class="arrow">→</span>
          </a>`; }).join("")}
      </section>
    </div>`;
  };

  window.blogPost = lang => {
    const B = window.CONTENT[lang].blog, p = window.CONTENT.posts[0], t = p[lang];
    let h = 0;
    const body = t.body.map(b => {
      if (typeof b === "string") return `<p>${b}</p>`;
      if (b[0] === "h") return `<h2 data-mark="h${++h}">${b[1]}</h2>`;
      return `<blockquote class="pull">${b[1]}</blockquote>`;
    }).join("");
    return `<div class="wrap">
      <article class="post">
        <header class="po-head" data-mark="top">
          <a class="back" href="index.html"><span class="arrow back-arrow">←</span> ${B.back}</a>
          <p class="mono">${B.postEyebrow} · ${date(lang, p.date)} · ${mins(lang, t)}</p>
          <h1 class="po-title">${t.title}</h1>
          <p class="po-lede">${t.lede}</p>
        </header>
        <div class="po-body rv">${body}</div>
        <a class="po-next" href="index.html"><span class="arrow back-arrow">←</span> ${L[lang].next}</a>
      </article>
    </div>`;
  };

  // Ruler labels for a post: its own subheadings.
  window.postMarks = lang => {
    const t = window.CONTENT.posts[0][lang];
    const m = { top: lang === "fa" ? "آغاز" : "Start" };
    let h = 0;
    t.body.forEach(b => { if (Array.isArray(b) && b[0] === "h") m["h" + (++h)] = b[1]; });
    return m;
  };
})();
