/* Shared rendering for the lab site. Content lives in data/*.js. */
(function () {
  const S = window.SITE;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (sel) => document.querySelector(sel);
  const page = document.body.dataset.page;
  window.PUBLICATIONS = (window.EXTRA_PUBLICATIONS || []).concat(window.PUBLICATIONS || [])
    .sort((a, b) => b.year - a.year);

  /* ---------- Header & footer ---------- */
  const mark = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><path d="M9.5 16l1.8 1.8L15 14"/></svg>';
  const R = window.RESEARCH || [];
  const area = document.body.dataset.area;
  const links = [["index.html", "Home", "home"], ...R.map((r) => [r.page, r.nav, "area:" + r.id]), ["people.html", "People", "people"], ["publications.html", "Publications", "publications"]];
  const current = page === "area" ? "area:" + area : page;
  $("#header").outerHTML = `
    <header class="site-header"><div class="wrap">
      <a class="brand" href="index.html"><span class="brand-mark">${mark}</span><span><span class="full">${esc(S.name)}</span><span class="short">${esc(S.shortName)}</span></span></a>
      <button class="nav-toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
      <nav class="nav">${links.map(([h, t, k]) => `<a href="${h}" class="${k === current ? "active" : ""}">${esc(t)}</a>`).join("")}</nav>
    </div></header>`;
  const tog = document.querySelector(".nav-toggle");
  tog.addEventListener("click", () => { const o = document.querySelector(".nav").classList.toggle("open"); tog.setAttribute("aria-expanded", o); });
  $("#footer").outerHTML = `
    <footer class="site-footer"><div class="wrap">
      <span>${esc(S.name)} · ${esc(S.affiliation)}</span>
      <span><a href="mailto:${esc(S.contact.email)}">${esc(S.contact.email)}</a></span>
    </div></footer>`;
  document.title = (document.title ? document.title + " · " : "") + S.name;

  const fmtDate = (d) => {
    const [y, m] = String(d).split("-");
    if (!m) return y;
    return new Date(+y, +m - 1, 1).toLocaleString("en-AU", { month: "short" }) + " " + y;
  };

  /* ---------- Home ---------- */
  if (page === "home") {
    $("#hero").innerHTML = `
      <p class="eyebrow">${esc(S.affiliation)}</p>
      <h1>${esc(S.name)}</h1>
      <p class="tagline">${esc(S.tagline)}</p>
      ${(window.PEOPLE?.lead || []).length ? `<p class="lead-line">Lab lead: ${window.PEOPLE.lead.map((l) => `<a href="people.html">${esc(l.name)}</a>`).join(", ")}</p>` : ""}`;
    $("#intro").innerHTML = S.intro.map((p) => `<p>${esc(p)}</p>`).join("");
    $("#themes").innerHTML = R.map((r) => `<a class="theme" href="${esc(r.page)}"><h3>${esc(r.title)}</h3><p>${esc(r.card)}</p><span class="more">Read more →</span></a>`).join("");

    const ups = window.UPDATES || [];
    const N = 4;
    const renderUps = (all) => {
      $("#updates").innerHTML = (all ? ups : ups.slice(0, N))
        .map((u) => `<li><time>${esc(fmtDate(u.date))}</time><div>${u.text}</div></li>`).join("");
      const b = $("#updates-more");
      b.hidden = ups.length <= N;
      b.textContent = all ? "Show fewer" : `All updates (${ups.length})`;
      b.onclick = () => renderUps(!all);
    };
    renderUps(false);

    $("#join").innerHTML = `
      <div><h2>Join us</h2><p>${esc(S.joinText)}</p></div>
      <a class="btn" href="mailto:${esc(S.contact.email)}?subject=Joining%20the%20${encodeURIComponent(S.name)}">Get in touch</a>`;
  }

  /* ---------- Research area page (and e-voting sub-pages) ---------- */
  if (page === "area") {
    const r = R.find((x) => x.id === area), P = window.PUBLICATIONS || [];
    if (!r) { $("#area").innerHTML = `<div class="wrap"><p>Unknown research area "${esc(area)}".</p></div>`; return; }
    const subId = document.body.dataset.sub;
    const sub = subId ? (r.subpages || []).find((x) => x.id === subId) : null;
    const d = sub || r;
    document.title = (sub ? `${sub.title} · ${r.title}` : r.title) + " · " + S.name;
    const cite = (p) => {
      const link = p.doi ? `https://doi.org/${p.doi}` : p.url;
      const t = link ? `<a href="${esc(link)}">${esc(p.title)}</a>` : `<strong>${esc(p.title)}</strong>`;
      return `<li>${t}<span class="muted"> — ${esc(p.authors.join(", "))}. ${esc(p.venueShort || p.venue)}</span></li>`;
    };
    const seen = new Set();
    const papers = (d.papers || []).map((f) => P.find((p) => p.title.toLowerCase().includes(f.toLowerCase())))
      .filter((p) => p && !seen.has(p.key) && seen.add(p.key));
    const pp = window.PEOPLE || {};
    const members = new Set([...(pp.lead || []), ...(pp.phd || []), ...(pp.students || []), ...(pp.alumni || [])].map((m) => m.name));
    const hl = (h) => {
      if (typeof h === "string") return `<li>${h}</li>`;
      const who = (h.who || []).map((n) => members.has(n) ? `<a href="people.html">${esc(n)}</a>` : esc(n)).join(", ");
      return `<li>${h.text}${who ? `<span class="who">${esc((h.who || []).length > 1 ? "Lab members" : "Lab member")}: ${who}</span>` : ""}</li>`;
    };
    const reports = d.reports?.length ? `<section><div class="wrap"><h2>${esc(d.reportsTitle || "Technical reports")}</h2>${d.reportsNote ? `<p class="note">${esc(d.reportsNote)}</p>` : ""}<ul class="cites">${d.reports
      .map((x) => `<li><span class="muted">${esc(x.year)} · </span>${x.url ? `<a href="${esc(x.url)}">${esc(x.title)}</a>` : `<strong>${esc(x.title)}</strong>`}</li>`).join("")}</ul></div></section>` : "";
    const subCards = !sub && r.subpages?.length ? `<section style="padding-top:32px;padding-bottom:16px;border-top:0"><div class="wrap"><h2>${esc(r.subpagesTitle || "Voting systems we have examined")}</h2>
      <div class="themes three">${r.subpages.map((x) => `<a class="theme" href="${esc(x.page)}"><h3>${esc(x.title)}</h3><p>${esc(x.card)}</p><span class="more">Read more →</span></a>`).join("")}</div></div></section>` : "";
    const eyebrow = sub ? `<a href="${esc(r.page)}">${esc(r.title)}</a>` : "Research";
    const footerNav = sub
      ? `<h3 class="sub">More on ${esc(r.title.toLowerCase())}</h3><div class="area-nav"><a href="${esc(r.page)}">← ${esc(r.title)} overview</a>${r.subpages.filter((x) => x.id !== sub.id).map((x) => `<a href="${esc(x.page)}">${esc(x.title)}</a>`).join("")}</div>`
      : `<h3 class="sub">Other research areas</h3><div class="area-nav">${R.filter((x) => x.id !== r.id).map((x) => `<a href="${esc(x.page)}">${esc(x.title)}</a>`).join("")}</div>`;
    $("#area").innerHTML = `
      <div class="page-head"><div class="wrap"><p class="eyebrow">${eyebrow}</p><h1>${esc(d.title)}</h1><p class="lede">${esc(d.lede)}</p></div></div>
      ${subCards}
      <section style="padding-top:${subCards ? 40 : 24}px"><div class="wrap split">
        <div class="prose">${d.body.map((x) => `<p>${esc(x)}</p>`).join("")}</div>
        <div><h3 class="sub">Highlights</h3><ul class="hl">${d.highlights.map(hl).join("")}</ul></div>
      </div></section>
      ${papers.length ? `<section><div class="wrap"><h2>Selected papers</h2><ul class="cites">${papers.map(cite).join("")}</ul>
        <p style="margin-top:16px"><a href="publications.html">All publications →</a></p></div></section>` : ""}
      ${reports}
      <section><div class="wrap">${footerNav}</div></section>`;
  }

  /* ---------- People ---------- */
  if (page === "people") {
    const P = window.PEOPLE;
    const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    const linkLabels = { web: "Website", scholar: "Scholar", dblp: "DBLP", github: "GitHub", email: "Email" };
    const card = (p, lead) => {
      const av = p.photo ? `<img class="avatar" src="${esc(p.photo)}" alt="${esc(p.name)}">` : `<div class="avatar" aria-hidden="true">${esc(initials(p.name))}</div>`;
      const ls = Object.entries(p.links || {}).filter(([, v]) => v)
        .map(([k, v]) => `<a href="${k === "email" ? "mailto:" + esc(v) : esc(v)}">${linkLabels[k] || k}</a>`).join("");
      return `<div class="person${lead ? " lead" : ""}">${av}<div><h3>${esc(p.name)}</h3><p class="role">${esc(p.role)}</p><p>${esc(p.bio)}</p>${ls ? `<div class="links">${ls}</div>` : ""}</div></div>`;
    };
    let h = `<div class="people-grid">${P.lead.map((p) => card(p, true)).join("")}</div>`;
    if (P.phd?.length) h += `<h2 class="group-title">PhD students</h2><div class="people-grid">${P.phd.map((p) => card(p)).join("")}</div>`;
    if (P.students?.length) h += `<h2 class="group-title">Students</h2><div class="people-grid">${P.students.map((p) => card(p)).join("")}</div>`;
    if (P.alumni?.length) h += `<h2 class="group-title">Alumni &amp; past mentees</h2><table class="list-table">${P.alumni
      .map((a) => `<tr><td>${esc(a.name)}</td><td class="muted">${esc(a.was)}</td><td>${a.now ? "Now " + esc(a.now) : ""}</td></tr>`).join("")}</table>`;
    if (P.collaborators?.length) h += `<h2 class="group-title">Frequent collaborators</h2><div class="collab">${P.collaborators
      .map((c) => `<span class="chip">${esc(c.name)}${c.affiliation ? ` <span>· ${esc(c.affiliation)}</span>` : ""}</span>`).join("")}</div>`;
    $("#people").innerHTML = h;
  }

  /* ---------- Publications ---------- */
  if (page === "publications") {
    const all = window.PUBLICATIONS || [];
    const labs = { conference: "Conference", journal: "Journal", preprint: "Preprint", edited: "Edited volume" };
    const state = { q: "", type: "all", year: "all" };
    const years = [...new Set(all.map((p) => p.year))].sort((a, b) => b - a);
    $("#year").innerHTML = `<option value="all">All years</option>` + years.map((y) => `<option>${y}</option>`).join("");

    const authorsHtml = (p) => {
      const list = p.authors.length ? p.authors : p.editors;
      const s = list.map((a) => (a === "Thomas Haines" ? `<span class="me">${esc(a)}</span>` : esc(a))).join(", ");
      return p.editors.length ? s + " (eds.)" : s;
    };
    const bibtex = (p) => `@${p.type === "journal" || p.type === "preprint" ? "article" : p.type === "edited" ? "proceedings" : "inproceedings"}{${p.key.replace(/^DBLP:/, "").replace(/\//g, "-")},\n  author = {${(p.authors.length ? p.authors : p.editors).join(" and ")}},\n  title = {${p.title}},\n  ${p.type === "journal" || p.type === "preprint" ? "journal" : "booktitle"} = {${p.venue}},\n  year = {${p.year}}${p.pages ? `,\n  pages = {${p.pages.replace("–", "--")}}` : ""}${p.doi ? `,\n  doi = {${p.doi}}` : ""}\n}`;

    const render = () => {
      const q = state.q.toLowerCase();
      const list = all.filter((p) =>
        (state.type === "all" || p.type === state.type || (state.type === "peer" && (p.type === "conference" || p.type === "journal"))) &&
        (state.year === "all" || String(p.year) === state.year) &&
        (!q || [p.title, p.venue, p.venueShort, ...p.authors, ...p.editors].join(" ").toLowerCase().includes(q)));
      $("#pub-count").textContent = `${list.length} of ${all.length} entries`;
      let h = "", cur = null;
      list.forEach((p, i) => {
        if (p.year !== cur) { if (cur !== null) h += "</ul>"; h += `<h2 class="year-h">${p.year}</h2><ul class="pubs">`; cur = p.year; }
        const link = p.doi ? `https://doi.org/${p.doi}` : p.url;
        h += `<li class="pub"><div class="pub-title">${esc(p.title)}</div><div class="pub-authors">${authorsHtml(p)}</div>
          <div class="pub-meta"><span class="badge ${p.type}">${esc(p.venueShort || labs[p.type])}</span><span>${esc(p.venue)}</span>
          ${link ? `<a href="${esc(link)}">${p.doi ? "DOI" : "Link"}</a>` : ""}<button class="bib-btn" data-i="${all.indexOf(p)}">BibTeX</button></div></li>`;
      });
      $("#pubs").innerHTML = (h ? h + "</ul>" : `<p class="pub-count">No matching publications.</p>`);
    };
    $("#q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
    $("#year").addEventListener("change", (e) => { state.year = e.target.value; render(); });
    document.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll(".seg button").forEach((x) => x.classList.toggle("on", x === b));
      state.type = b.dataset.type; render();
    }));
    $("#pubs").addEventListener("click", async (e) => {
      const b = e.target.closest(".bib-btn"); if (!b) return;
      const txt = bibtex(all[+b.dataset.i]);
      try { await navigator.clipboard.writeText(txt); b.textContent = "Copied"; } catch { window.prompt("BibTeX", txt); }
      setTimeout(() => (b.textContent = "BibTeX"), 1500);
    });
    render();
  }
})();
