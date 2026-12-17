/* Tafa3ul Hub · Annual Impact Report 2026 · page behaviour.
   Content and figures live in js/data.js. */
{
  const R = window.REPORT;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  /* Meta values */
  $$("[data-meta]").forEach(el => { el.textContent = R.meta[el.dataset.meta] || ""; });
  const soc = [["instagram", "Instagram"], ["linkedin", "LinkedIn"]].filter(([k]) => R.meta[k]);
  $("#social").innerHTML = soc.map(([k, l]) => `<a href="${esc(R.meta[k])}" rel="noopener">${l}</a>`).join(" · ");

  /* Chapters: drawer list and side route */
  const chapters = $$("[data-ch]");
  $("#toc").innerHTML = chapters.map((s, i) => `<li><a href="#${s.id}" data-close><i>${String(i + 1).padStart(2, "0")}</i>${esc(s.dataset.ch)}</a></li>`).join("");
  $("#route").insertAdjacentHTML("beforeend", chapters.map((s, i) => `<li><a href="#${s.id}" aria-label="${esc(s.dataset.ch)}"><span>${String(i + 1).padStart(2, "0")} · ${esc(s.dataset.ch)}</span></a></li>`).join(""));

  const drawer = $("#drawer"), menuBtn = $("#menuBtn");
  const setDrawer = open => {
    drawer.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    if (open) $("a", drawer).focus(); else menuBtn.focus({ preventScroll: true });
  };
  menuBtn.addEventListener("click", () => setDrawer(true));
  drawer.addEventListener("click", e => { if (e.target.closest("[data-close]")) setDrawer(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false); });

  /* Reading progress + current chapter */
  const prog = $("#prog"), fill = $("#routeFill");
  const routeLinks = $$("#route a"), tocLinks = $$("#toc a");
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const h = document.documentElement.scrollHeight - innerHeight;
    const p = h > 0 ? Math.min(1, scrollY / h) : 0;
    prog.style.transform = `scaleX(${p})`;
    let cur = 0;
    chapters.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
    [routeLinks, tocLinks].forEach(list => list.forEach((a, i) => {
      a.classList.toggle("on", i === cur);
      a.classList.toggle("seen", i < cur);
    }));
    if (routeLinks[cur]) fill.style.height = (routeLinks[cur].offsetTop + 7) + "px";
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);

  /* The coral line draws itself when it comes into view */
  $$(".draw path.go").forEach(p => { try { p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1); } catch (e) {} });
  const lineObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); lineObs.unobserve(e.target); } }), { threshold: 0.25 });
  $$(".draw").forEach(el => reduce ? el.classList.add("in") : lineObs.observe(el));

  /* 02 · Headline figures and kinds bar */
  $("#stats").innerHTML = R.stats.map(s => `<div class="stat${s.accent ? " acc" : ""}"><span class="num">${esc(s.n)}</span><h3>${esc(s.label)}</h3><p>${esc(s.note)}</p></div>`).join("");
  const kindCounts = Object.keys(R.kinds).map(k => ({ k, n: R.activities.filter(a => a.kind === k).length })).filter(x => x.n);
  const total = R.activities.length;
  $("#kbar").innerHTML = kindCounts.map(x => `<span style="flex:${x.n};background:${R.kinds[x.k].color}" title="${esc(R.kinds[x.k].plural)}: ${x.n}"></span>`).join("");
  $("#klegend").innerHTML = kindCounts.map(x => `<li><i style="background:${R.kinds[x.k].color}"></i><b>${x.n}</b> ${esc(R.kinds[x.k].plural)}</li>`).join("");
  $("#ktable tbody").innerHTML = kindCounts.map(x => `<tr><td>${esc(R.kinds[x.k].plural)}</td><td>${x.n}</td></tr>`).join("") + `<tr><th>Total</th><th>${total}</th></tr>`;

  /* 07 · Tracks */
  $("#tracks").innerHTML = Object.entries(R.tracks).map(([k, name]) => {
    const list = R.activities.filter(a => a.track === k);
    const blurb = name.blurb;
    return `<article><span class="n">${list.length}</span><h3>${esc(name.name)}</h3><p>${esc(blurb)}</p><div class="chips">${list.map(a => `<button class="chip" data-open="${a.id}">${esc(a.title)}</button>`).join("")}</div></article>`;
  }).join("");

  /* 08 · Interactive timeline */
  const months = $("#months"), pane = $("#pane");
  const inMonth = m => R.activities.filter(a => a.months.includes(m));
  months.innerHTML = R.months.map((name, i) => {
    const n = inMonth(i + 1).length;
    return n
      ? `<button class="m" data-m="${i + 1}" aria-pressed="false"><i></i><small>${esc(R.monthsShort[i])}</small><sup>${n}</sup><span class="sr">, ${n} ${n === 1 ? "activity" : "activities"}</span></button>`
      : `<span class="m empty" aria-hidden="true"><i></i><small>${esc(R.monthsShort[i])}</small></span>`;
  }).join("");
  const showMonth = m => {
    $$(".m[data-m]", months).forEach(b => b.setAttribute("aria-pressed", b.dataset.m == m));
    const list = inMonth(m);
    pane.innerHTML = `<h3>${esc(R.months[m - 1])} 2026</h3><ul>${list.map(a => `<li><i style="background:${R.kinds[a.kind].color}"></i><button data-open="${a.id}">${esc(a.title)}</button><span>${esc(R.kinds[a.kind].label)} · ${esc(a.date)}${a.feature ? ` · <a href="#${a.feature}">Full story</a>` : ""}</span></li>`).join("")}</ul>`;
  };
  months.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (b) showMonth(+b.dataset.m); });
  months.addEventListener("keydown", e => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const bs = $$(".m[data-m]", months), i = bs.indexOf(document.activeElement);
    if (i < 0) return;
    const n = bs[(i + (e.key === "ArrowRight" ? 1 : -1) + bs.length) % bs.length];
    n.focus(); n.click(); e.preventDefault();
  });
  showMonth(11);
  const yr = R.activities.filter(a => !a.months.length);
  $("#yearRound").innerHTML = yr.length ? `Also through the year: ${yr.map(a => `<button data-open="${a.id}">${esc(a.title)}</button>`).join(" · ")}` : "";

  /* Feature visuals */
  $("#summerBars").innerHTML = [["Rated the program excellent or very good", 85, 1], ["Feel better prepared for the job market", 78, 1], ["Want more contact with companies", 59], ["Want more hands-on practice", 56]]
    .map(([t, v, hi]) => `<div class="r${hi ? " hi" : ""}"><span>${t}</span><span class="t"><i style="--w:${v}%"></i></span><span class="v">${v}%</span></div>`).join("");
  $("#funnel").innerHTML = [["Simulation Game", 120, 70, 60], ["From Idea to Connection", 136, 60, 50]].map(([n, r, o, a]) =>
    `<div class="g"><h5>${n}</h5>${[["Registered", r], ["Offered a place", o], ["Attended", a]].map(([l, v]) => `<div class="row"><span>${l}</span><span class="t"><i style="--w:${(v / 136 * 100).toFixed(1)}%"></i></span><b>${v}</b></div>`).join("")}</div>`).join("") +
    `<details class="tbl"><summary>Show data as a table</summary><div class="tblwrap"><table><thead><tr><th>Event</th><th>Registered</th><th>Places</th><th>Attended</th></tr></thead><tbody><tr><td>Simulation Game</td><td>120</td><td>70</td><td>60</td></tr><tr><td>From Idea to Connection</td><td>136</td><td>60</td><td>50</td></tr><tr><th>Total</th><th>256</th><th>130</th><th>110</th></tr></tbody></table></div></details>`;
  $("#eps").innerHTML = Array.from({ length: 17 }, (_, i) => `<i class="${i >= 8 ? "live" : ""}"></i>`).join("");
  const wave = $("#wave");
  if (wave) {
    let s = "";
    for (let i = 0; i < 26; i++) {
      const x = 40 + i * 21, h = 20 + Math.abs(Math.sin(i * 0.9) * 70) + (i % 3) * 8;
      s += `<rect x="${x}" y="${470 - h / 2}" width="10" height="${h}" rx="5" fill="${i > 18 ? "#F85030" : "#2B3F7A"}"/>`;
    }
    wave.innerHTML = s + `<path d="M440 470 H600" stroke="#F85030" stroke-width="6" stroke-linecap="round"/>`;
  }
  const gal = [
    ["team-a-diagram-sm.jpg", "Team A, first diagram"], ["team-a-itimad-disc-sm.jpg", "Team A, 3D concept model"],
    ["team-b-sketch-sm.jpg", "Team B, first sketch"], ["team-b-borady-revised-sm.jpg", "Team B, 3D concept model"],
    ["team-c-sketch-box-sm.jpg", "Team C, first sketch"], ["team-c-hookat-sm.jpg", "Team C, 3D concept model"],
    ["team-d-cup-machine-sm.jpg", "Team D, 3D concept model"],
    ["team-e-sheet-sm.jpg", "Team E, worksheet"], ["team-e-fusha-sm.jpg", "Team E, 3D concept model"],
    ["team-f-sheets-sm.jpg", "Team F, worksheets"], ["team-f-zeer-boxes-sm.jpg", "Team F, 3D concept model"]
  ];
  const galEl = $("#gal");
  galEl.innerHTML = gal.map(([f, c]) => `<figure><img src="img/${f}" alt="${esc(c)}" loading="lazy"><figcaption>${esc(c)}. From Idea to Connection, November.</figcaption></figure>`).join("");
  const step = d => galEl.scrollBy({ left: d * galEl.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  $("#galNext").addEventListener("click", () => step(1));
  $("#galPrev").addEventListener("click", () => step(-1));
  galEl.addEventListener("keydown", e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });

  /* 09 · Outputs */
  $("#outs").innerHTML = R.outputs.map(o => `<div class="r"><span class="num">${o.n}</span><div><b>${esc(o.label)}</b><small>${esc(o.src)}</small></div><div class="sq" aria-hidden="true">${"<i></i>".repeat(o.n)}</div></div>`).join("");

  /* Explorer */
  const st = { kind: "", track: "", month: "", q: "" };
  const fKind = $("#fKind"), fTrack = $("#fTrack"), fMonth = $("#fMonth"), fq = $("#fq");
  fKind.insertAdjacentHTML("beforeend", `<button data-v="" aria-pressed="true">All</button>` + Object.entries(R.kinds).map(([k, v]) => `<button data-v="${k}" aria-pressed="false">${esc(v.label)}</button>`).join(""));
  fTrack.insertAdjacentHTML("beforeend", `<button data-v="" aria-pressed="true">All</button>` + Object.entries(R.tracks).map(([k, v]) => `<button data-v="${k}" aria-pressed="false">${esc(v.name)}</button>`).join(""));
  fMonth.insertAdjacentHTML("beforeend", R.months.map((m, i) => `<option value="${i + 1}">${esc(m)}</option>`).join(""));
  const press = (grp, v) => $$("button", grp).forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v));
  const render = () => {
    const q = st.q.trim().toLowerCase();
    const list = R.activities.filter(a =>
      (!st.kind || a.kind === st.kind) && (!st.track || a.track === st.track) &&
      (!st.month || a.months.includes(+st.month)) &&
      (!q || [a.title, a.desc, a.partners, a.place].join(" ").toLowerCase().includes(q)));
    $("#exCount").textContent = `Showing ${list.length} of ${R.activities.length} activities`;
    $("#exList").innerHTML = list.length ? list.map(a => `<li><button class="it" data-open="${a.id}"><span class="k"><i style="background:${R.kinds[a.kind].color}"></i>${esc(R.kinds[a.kind].label)} · ${esc(R.tracks[a.track].name)}</span><h3>${esc(a.title)}</h3><span class="d">${esc(a.date)}${a.place ? " · " + esc(a.place) : ""}</span><span class="go" aria-hidden="true">→</span></button></li>`).join("")
      : `<li class="ex-empty">No activities match these filters. Try another combination.</li>`;
  };
  fKind.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st.kind = b.dataset.v; press(fKind, st.kind); render(); });
  fTrack.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st.track = b.dataset.v; press(fTrack, st.track); render(); });
  fMonth.addEventListener("change", () => { st.month = fMonth.value; render(); });
  fq.addEventListener("input", () => { st.q = fq.value; render(); });
  $("#fReset").addEventListener("click", () => { Object.assign(st, { kind: "", track: "", month: "", q: "" }); fq.value = ""; fMonth.value = ""; press(fKind, ""); press(fTrack, ""); render(); });
  render();

  /* Activity detail dialog (opened from anywhere with data-open) */
  const dlg = $("#exD");
  const open = id => {
    const a = R.activities.find(x => x.id === id); if (!a) return;
    $("#exDk").textContent = `${R.kinds[a.kind].label} · ${R.tracks[a.track].name}`;
    $("#exDt").textContent = a.title;
    $("#exDb").innerHTML =
      `<dl><dt>Date</dt><dd>${esc(a.date)}</dd>${a.place ? `<dt>Place</dt><dd>${esc(a.place)}</dd>` : ""}${a.partners ? `<dt>Partners</dt><dd>${esc(a.partners)}</dd>` : ""}</dl>` +
      `<p>${esc(a.desc)}</p>` +
      (a.figures?.length ? `<ul class="f">${a.figures.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : "") +
      `<div class="acts">${a.link ? `<a class="btn solid" href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.linkLabel || "Open link")} ↗</a>` : ""}${a.feature ? `<a class="btn" href="#${a.feature}" data-x>Read the full story</a>` : ""}</div>`;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-open]"); if (b) { e.preventDefault(); open(b.dataset.open); return; }
    if (e.target.closest("[data-x]") || e.target === dlg) dlg.close();
  });
  $("#exDx").addEventListener("click", () => dlg.close());

  /* Partners: logos only, sized by area so wide and square marks read at a similar weight */
  $("#plist").innerHTML = R.partners.map(p => p.logo
    ? `<li><img src="logos/${esc(p.logo)}" alt="${esc(p.name)}" loading="lazy"${p.dark ? ' class="dk"' : ""}></li>`
    : `<li><span class="wm">${esc(p.name)}</span></li>`).join("");
  const sizeLogo = img => {
    const r = img.naturalWidth / img.naturalHeight || 1;
    const h = Math.max(24, Math.min(48, 48 / Math.pow(r, 0.4)));
    img.style.height = h.toFixed(1) + "px";
    img.style.width = "auto";
  };
  $$("#plist img").forEach(img => img.complete && img.naturalWidth ? sizeLogo(img) : img.addEventListener("load", () => sizeLogo(img), { once: true }));

  /* People gallery: name always visible, title on hover, focus or tap */
  const pg = $("#pgal");
  if (pg && R.people) {
    pg.innerHTML = R.people.map((p, i) => `<li class="pp${p.size ? " " + p.size : ""}"><button type="button" class="pb" aria-expanded="false" aria-describedby="pt${i}"><span class="ph"><img src="img/people/${esc(p.photo)}" alt="Portrait of ${esc(p.name)}" loading="lazy" width="600" height="750"><span class="pt" id="pt${i}">${esc(p.title)}</span></span><span class="pn">${esc(p.name)}</span></button></li>`).join("");
    pg.addEventListener("click", e => {
      const b = e.target.closest(".pb"); if (!b) return;
      const was = b.getAttribute("aria-expanded") === "true";
      $$(".pb[aria-expanded=true]", pg).forEach(x => x.setAttribute("aria-expanded", "false"));
      b.setAttribute("aria-expanded", was ? "false" : "true");
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") $$(".pb[aria-expanded=true]", pg).forEach(x => x.setAttribute("aria-expanded", "false")); });
  }

  onScroll();
}
