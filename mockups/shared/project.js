// One template for both product pages (Maqzino, Bamboo), filled from the site's real
// content (shared/content.js, exported from content/*.ts). MOCKUP ONLY.
window.projectPage = key => {
  const A = "../../public/assets";
  const pad = i => String(i + 1).padStart(2, "0");
  const L = {
    en: { role: "Role", platform: "Platform", status: "Status", stack: "Built with", next: "Next project",
          maqzino: { platform: "Android · web", status: "Live" },
          bamboo: { platform: "Web · Android · Delphi Digital", status: "Live · launch soon" },
          phone: "Phone", computer: "Computer", drag: "Drag or use the arrows" },
    fa: { role: "نقش", platform: "سکو", status: "وضعیت", stack: "ساخته‌شده با", next: "پروژهٔ بعد",
          maqzino: { platform: "اندروید · وب", status: "منتشرشده" },
          bamboo: { platform: "وب · اندروید · دلفی دیجیتال", status: "منتشرشده · معرفی رسمی به‌زودی" },
          phone: "گوشی", computer: "کامپیوتر", drag: "بکشید یا از فلش‌ها استفاده کنید" },
  };

  const strip = (id, shots, phone, hint) => `
    <div class="strip-head"><span class="mono">${hint}</span>
      <div class="words-nav"><button type="button" data-strip="${id}" data-dir="-1" aria-label="Previous">←</button><button type="button" data-strip="${id}" data-dir="1" aria-label="Next">→</button></div></div>
    <div class="strip ${phone ? "phones" : "screens"}" id="${id}">
      ${shots.map(s => `<figure>${phone
        ? `<div class="phone static"><img loading="lazy" src="${s.src}" alt=""></div>`
        : `<div class="browser static"><div class="bar2"><i></i><i></i><i></i></div><img loading="lazy" src="${s.src}" alt=""></div>`}
        <figcaption>${s.cap}</figcaption></figure>`).join("")}
    </div>`;

  return lang => {
    const C = window.CONTENT[lang], S = window.CONTENT.site, l = L[lang];
    const m = C.works.maqzino, pg = C.maqzinoPage;
    const w = C.works[key];
    const num = n => new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en", { minimumIntegerDigits: 2 }).format(n);
    let n = 0;
    const sec = (mark, title, body) => `
      <section class="pj-row rv" data-mark="${mark}">
        <div class="pj-label"><span class="mono">${num(++n)}</span><h2>${title}</h2></div>
        <div class="pj-body">${body}</div>
      </section>`;

    const isM = key === "maqzino";
    const icon = isM ? `${A}/brand/maqzino-icon.png` : `${A}/bamboo/icon.webp`;
    const video = isM ? `${A}/maqzino/video` : `${A}/bamboo/video`;
    const stores = isM
      ? [["Cafe Bazaar", m.get, true], ["Myket", m.get, true], [m.web, m.open, true]]
      : [["Cafe Bazaar", m.get, true], ["Myket", w.soon, false], [w.web, m.open, true]];
    const other = isM ? { href: "../bamboo/index.html", name: C.works.bamboo.name, tag: C.works.bamboo.tagline }
                      : { href: "../maqzino/index.html", name: m.name, tag: m.tagline };

    let html = `
      <section class="pj-hero" data-mark="top">
        <a class="back" href="../home/index.html#work"><span class="arrow back-arrow">←</span> ${pg.back}</a>
        <img class="pj-icon" src="${icon}" alt="">
        <h1 class="pj-title">${w.name}<span class="dotmark">.</span></h1>
        <p class="pj-tag">${w.tagline}</p>
        <dl class="meta">
          <div><dt class="mono">${l.role}</dt><dd>${w.role}</dd></div>
          <div><dt class="mono">${l.platform}</dt><dd>${l[key].platform}</dd></div>
          <div><dt class="mono">${l.status}</dt><dd><span class="status ${isM ? "" : "soon"}">${l[key].status}</span></dd></div>
        </dl>
      </section>

      <section class="pj-video rv" data-mark="video" id="video">
        <div class="stage video-stage">
          <video controls preload="none" playsinline poster="${video}/poster.webp" src="${video}/${key}.mp4" aria-label="${w.name} — ${pg.videoLabel}"></video>
        </div>
      </section>`;

    html += sec("what", pg.overviewHeading, `<p class="lead">${w.description}</p>`);
    html += sec("does", pg.featuresHeading, `<ol class="feats">${w.features.map((f, i) => `<li><span class="mono">${num(i + 1)}</span><span>${f}</span></li>`).join("")}</ol>`);

    if (isM) {
      html += sec("angles", pg.anglesHeading, `<div class="angles">${pg.angles.map((a, i) =>
        `<div class="angle"><span class="mono">${num(i + 1)}</span><h3>${a.title}</h3><p>${a.text}</p></div>`).join("")}</div>`);
      html += sec("screens", pg.galleryHeading, `<p class="note-s">${pg.galleryNote}</p>` +
        strip("shots", pg.shots.map((cap, i) => ({ cap, src: `${A}/maqzino/screenshots/phone/maqzino-${pad(i)}.webp` })), true, l.drag));
    } else {
      const bp = C.bambooPage;
      html += sec("phone", bp.phoneHeading, `<p class="note-s">${bp.phoneNote}</p>` +
        strip("phoneShots", bp.phoneShots.map((cap, i) => ({ cap, src: `${A}/bamboo/phone/bamboo-${pad(i)}.webp` })), true, l.drag));
      html += sec("computer", bp.webHeading, `<p class="note-s">${bp.webNote}</p>` +
        strip("webShots", bp.webShots.map((cap, i) => ({ cap, src: `${A}/bamboo/web/bamboo-web-${pad(i)}.webp` })), false, l.drag));
    }

    html += sec("stack", l.stack, `<div class="tags big">${w.stack.map(s => `<span>${s}</span>`).join("")}</div>`);
    html += sec("get", m.statusHeading, `<ul class="stores">${stores.map(([name, act, live]) =>
        `<li><span>${name}</span>${live ? `<a href="#" class="go">${act} <span class="arrow">→</span></a>` : `<span class="pending">${act}</span>`}</li>`).join("")}</ul>` +
      (isM ? `<p class="fine"><a href="#">${m.privacy}</a><br>${m.credit}</p>`
           : `<p class="fine">${C.bambooPage.platform} <a href="#">Delphi Digital</a></p>`));
    if (isM) html += sec("support", m.supportHeading, `<div class="support"><p>${m.supportBody}</p><a class="chip solid" href="#">${m.supportAction} <span class="arrow">→</span></a></div>`);

    html += `
      <section class="pj-next rv" data-mark="next">
        <a href="${other.href}"><span class="mono">${l.next}</span><span class="nx-name">${other.name} <span class="arrow">→</span></span><span class="nx-tag">${other.tag}</span></a>
      </section>`;
    return `<div class="wrap">${html}</div>`;
  };
};
