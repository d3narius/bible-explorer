(function () {
  const BOOKS = window.BOOKS || {}, CUR = window.CURATED || {};
  const bookIds = Object.keys(BOOKS).filter(b => CUR[b]);
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} };
  const NOTICES = {
    nkjv: "Scripture text: New King James Version®, copyright © 1982 by Thomas Nelson. For personal study only; do not publish this site with this text.",
    kjv: "Scripture text: King James Version (Authorized Version), public domain outside the United Kingdom."
  };
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
  const refStr = (ch, v1, v2) => `${BOOK.name} ${ch}:${v1}` + (v2 && v2 > v1 ? `–${v2}` : "");
  const verseText = (ch, v) => (V[ch - 1].verses.find(x => x.v === v) || {}).t || "";

  // Per-book state, filled by loadBook
  let B, BOOK, C, V, LABEL, ver, ALL, CH, INC, PLACES;
  function loadBook(id) {
    B = id; BOOK = BOOKS[id]; C = CUR[id];
    const vs = BOOK.versions, saved = store("ver");
    ver = vs[saved] ? saved : vs.nkjv ? "nkjv" : Object.keys(vs)[0];
    V = vs[ver].chapters; LABEL = vs[ver].label;
    // Without source headings, use the curated incidents as scene titles
    V.forEach(c => {
      if (!c.sections.length) c.derived = true, c.sections = C.incidents.filter(i => i.ch === c.n).sort((a, b) => a.v1 - b.v1).map(i => ({ title: i.title, start: i.v1 }));
    });
    ALL = V.flatMap(c => c.verses.map(x => ({ ch: c.n, v: x.v, t: x.t })));
    CH = {}; INC = {};
    C.characters.forEach(c => { CH[c.id] = c; c.mentions = {}; c.incidents = []; });
    C.incidents.forEach(i => { INC[i.id] = i; i.chars.forEach(id => CH[id].incidents.push(i)); });
    C.characters.forEach(c => {
      if (c.aliases.length) {
        // A character may give its own name pattern, to leave out another person of the same name
        const re = new RegExp(c.re || "\\b(" + c.aliases.map(rx).join("|") + ")\\b", "gi");
        ALL.forEach(x => { const m = x.t.match(re); if (m) c.mentions[x.ch] = (c.mentions[x.ch] || 0) + m.length; });
      }
      c.incidents.forEach(i => { if (!c.aliases.length) c.mentions[i.ch] = (c.mentions[i.ch] || 0) + 1; });
      c.chapters = Object.keys(c.mentions).map(Number).sort((a, b) => a - b);
      const first = c.incidents[0];
      c.order = first ? first.ch * 1000 + first.v1 : c.chapters.length ? c.chapters[0] * 1000 : 99999;
    });
    PLACES = C.places.map(p => {
      if (typeof p === "string") p = { name: p };
      const name = p.name, forms = [name].concat(p.alts || []);
      const re = new RegExp(p.re || "\\b(?:" + forms.map(rx).join("|") + ")\\b", "gi"), byCh = {};
      ALL.forEach(x => { const m = x.t.match(re); if (m) byCh[x.ch] = (byCh[x.ch] || 0) + m.length; });
      return { name, byCh, total: Object.values(byCh).reduce((a, b) => a + b, 0) };
    }).filter(p => p.total);
    for (const k in wcCache) delete wcCache[k];
    store("book", id);
    document.title = BOOK.name + " · Bible explorer";
    $("#book").innerHTML = esc(BOOKS[id].name) + " <span aria-hidden=\"true\">▾</span>";
    document.querySelectorAll("#nav a").forEach(a => { a.href = "#/" + id + "/" + a.dataset.r + (a.dataset.r === "chapters" ? "/1" : ""); });
    $(".brand").href = "#/" + id + "/timeline";
    // translation switch, shown only when this book has more than one
    const sel = $("#ver"), keys = Object.keys(vs);
    sel.innerHTML = keys.map(k => `<option value="${k}" ${k === ver ? "selected" : ""}>${vs[k].label}</option>`).join("");
    sel.hidden = keys.length < 2;
    $("#foot").textContent = NOTICES[ver] || "";
  }

  function charsInChapter(n) {
    return C.characters.filter(c => c.mentions[n]).sort((a, b) => (b.mentions[n] || 0) - (a.mentions[n] || 0));
  }
  function charRefs(c) {
    if (!c.chapters.length) return "";
    const a = c.chapters[0], b = c.chapters[c.chapters.length - 1];
    return a === b ? `${BOOK.name} ${a}` : `${BOOK.name} ${a}–${b}`;
  }

  // ---------- tree (mindmap) ----------
  function tree(centerTitle, centerSub, branches) {
    branches = branches.filter(b => b.leaves.length);
    const LH = 46, GAP = 8, LW = 290, BW = 176, CW = 150, X1 = 10, X2 = 215, X3 = 450, W = X3 + LW + 10;
    let y = 14;
    branches.forEach(b => {
      const y0 = y;
      b.leaves.forEach(l => { l.y = y; y += LH + GAP; });
      b.cy = (y0 + y - GAP) / 2;
      y += 10;
    });
    const H = Math.max(y, 80), cy = H / 2;
    let s = `<svg viewBox="0 0 ${W} ${H}" style="min-width:620px;width:100%;max-width:780px;display:block" role="img" aria-label="Mind map: ${esc(centerTitle)}">`;
    branches.forEach(b => {
      const mx = (X1 + CW + X2) / 2;
      s += `<path d="M${X1 + CW},${cy} C${mx},${cy} ${mx},${b.cy} ${X2},${b.cy}" fill="none" stroke="${b.color}" stroke-width="1.5" opacity=".5"/>`;
      b.leaves.forEach(l => {
        const lx = (X2 + BW + X3) / 2;
        s += `<path d="M${X2 + BW},${b.cy} C${lx},${b.cy} ${lx},${l.y + LH / 2} ${X3},${l.y + LH / 2}" fill="none" stroke="${l.color || b.color}" stroke-width="1" opacity=".45"/>`;
      });
    });
    s += `<rect x="${X1}" y="${cy - 26}" width="${CW}" height="52" rx="12" fill="#5b4bb7"/>
      <text x="${X1 + CW / 2}" y="${cy - 3}" text-anchor="middle" fill="#fff" font-size="14" font-weight="600">${esc(clip(centerTitle, 20))}</text>
      <text x="${X1 + CW / 2}" y="${cy + 14}" text-anchor="middle" fill="#e5e2fb" font-size="11.5">${esc(clip(centerSub || "", 24))}</text>`;
    branches.forEach(b => {
      s += `<rect x="${X2}" y="${b.cy - 17}" width="${BW}" height="34" rx="17" fill="${b.color}1a" stroke="${b.color}" stroke-width="1"/>
        <text x="${X2 + BW / 2}" y="${b.cy + 4.5}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${b.color}">${esc(clip(b.label, 24))} (${b.leaves.length})</text>`;
      b.leaves.forEach(l => {
        const col = l.color || b.color;
        s += `<g class="leaf" tabindex="0" role="button" data-act="${l.act}" data-arg="${esc(l.arg)}">
          <rect x="${X3}" y="${l.y}" width="${LW}" height="${LH}" rx="8" fill="#fff" stroke="${col}" stroke-width="1"/>
          <text x="${X3 + 12}" y="${l.y + 19}" font-size="13" font-weight="600" fill="#2b2a27">${esc(clip(l.title, 38))}</text>
          <text x="${X3 + 12}" y="${l.y + 36}" font-size="11.5" fill="#6b6860">${esc(clip(l.sub || "", 48))}</text></g>`;
      });
    });
    // Phones get the same map as an indented outline instead of a wide drawing
    const outline = `<div class="outline phone-only"><div class="o-root">${esc(centerTitle)}<small>${esc(centerSub || "")}</small></div>` +
      branches.map(b => `<div class="o-branch" style="--c:${b.color}"><div class="o-label">${esc(b.label)} (${b.leaves.length})</div><div class="o-leaves">` +
        b.leaves.map(l => `<button class="o-leaf" style="--c:${l.color || b.color}" data-act="${l.act}" data-arg="${esc(l.arg)}">${esc(l.title)}<small>${esc(l.sub || "")}</small></button>`).join("") +
        "</div></div>").join("") + "</div>";
    return `<div class="scroll-x desk-only">${s}</svg></div>${outline}`;
  }

  // Verse references such as 3:10 or 13:3–5 become links to the chapter view
  // Verse references become links; "Exodus 7:7" links into that book, a bare "7:7" into this one
  function refLinks(text) {
    const names = Object.keys(BOOKS).map(b => rx(BOOKS[b].name)).join("|");
    return esc(text).replace(new RegExp("(?:\\b(" + names + ") )?\\b(\\d{1,3}):(\\d{1,3})(?:–(\\d{1,3}))?", "g"), (m, name, ch, a, b) => {
      const bk = name ? Object.keys(BOOKS).find(k => BOOKS[k].name === name) : B;
      return +ch >= 1 && +ch <= BOOKS[bk].versions[Object.keys(BOOKS[bk].versions)[0]].chapters.length ? `<a href="#/${bk}/chapters/${ch}?v=${a}-${b || a}">${m}</a>` : m;
    });
  }

  function incidentPanel(id) {
    const i = INC[id];
    let vs = "", n = 0;
    for (let v = i.v1; v <= i.v2 && n < 12; v++, n++) vs += `<sup>${v}</sup>${esc(verseText(i.ch, v))} `;
    const more = i.v2 - i.v1 + 1 > 12 ? ` <a href="#/${B}/chapters/${i.ch}?v=${i.v1}-${i.v2}">Read on in chapter view</a>` : "";
    return `<div class="card" id="incident">
      <h3 style="margin:0">${esc(i.title)}</h3>
      <p class="muted"><a href="#/${B}/chapters/${i.ch}?v=${i.v1}-${i.v2}">${refStr(i.ch, i.v1, i.v2)}</a></p>
      <p>${esc(i.summary)}</p>
      ${i.chars.length ? `<div class="chips">${i.chars.map(c => `<a class="chip" href="#/${B}/characters/${c}">${esc(CH[c].name)}</a>`).join("")}</div>` : ""}
      <div class="verses">${vs}${more}</div></div>`;
  }

  // ---------- views ----------
  // Books without a run of stated periods list each stated length, age, and date on its own
  // Lives drawn to scale where the text states how they connect (data/chains.js).
  // A position is the sum of stated years; nothing is placed that the text does not tie in.
  const chainSum = steps => (steps || []).reduce((a, st) => a + (st.sign || 1) * st.n, 0);
  function layoutChain(c) {
    const at = {};
    return c.people.map(p => {
      const x0 = (p.born.from ? at[p.born.from] : 0) + chainSum(p.born.steps);
      at[p.id] = x0;
      return { ...p, x0, x1: p.life ? x0 + chainSum(p.life) : null, marks: (p.marks || []).map(m => ({ ...m, x: x0 + chainSum(m.steps) })) };
    });
  }
  function stepsText(steps, c) {
    return steps.map((st, i) => {
      const b = st.book || c.books[0], [ch, v] = st.ref.split(":");
      return (i ? (st.sign < 0 ? " less " : " + ") : "") + `${st.n} (<a href="#/${b}/chapters/${ch}?v=${v}-${v}">${esc(BOOKS[b].name)} ${st.ref}</a>)`;
    }).join("");
  }
  function chainSVG(c, ci) {
    const rows = layoutChain(c);
    const max = Math.max(...rows.flatMap(r => [r.x0, r.x1 || 0, ...r.marks.map(m => m.x)]));
    const W = 980, L = 210, R = 30, TOP = 34, LH = 32, sc = (W - L - R) / max, H = TOP + rows.length * LH + 10;
    const step = [1, 2, 5, 10, 20, 50, 100, 200, 500].find(t => max / t <= 12) || 1000;
    let s = `<svg viewBox="0 0 ${W} ${H}" style="min-width:720px;width:100%;display:block" role="img" aria-label="${esc(c.title)}, drawn to scale">`;
    for (let t = 0; t <= max; t += step) {
      const px = L + t * sc;
      s += `<line x1="${px}" y1="${TOP - 8}" x2="${px}" y2="${H - 6}" stroke="#e4e1d8"/><text x="${px}" y="${TOP - 14}" text-anchor="middle" font-size="11" fill="#6b6860">${t}</text>`;
    }
    rows.forEach((r, ri) => {
      const y = TOP + ri * LH, has = r.char && C.characters.some(x => x.id === r.char);
      s += (has ? `<a href="#/${B}/characters/${r.char}">` : "") + `<text x="${L - 12}" y="${y + 19}" text-anchor="end" font-size="13" font-weight="600" fill="#2b2a27">${esc(r.name)}</text>` + (has ? "</a>" : "");
      s += `<g class="ch-el" tabindex="0" data-c="${ci}" data-r="${ri}" data-m="-1">` + (r.x1 != null
        ? `<rect x="${L + r.x0 * sc}" y="${y + 7}" width="${Math.max(2, (r.x1 - r.x0) * sc)}" height="16" rx="4" fill="#0f766e"/>`
        : `<circle cx="${L + r.x0 * sc}" cy="${y + 15}" r="5" fill="#0f766e"/>`) + "</g>";
      r.marks.forEach((m, mi) => {
        s += `<g class="ch-el" tabindex="0" data-c="${ci}" data-r="${ri}" data-m="${mi}"><rect x="${L + m.x * sc - 3}" y="${y + 3}" width="6" height="24" rx="2" fill="#c2410c"/></g>`;
      });
    });
    // Phones get rows with the same positions as percentages of the chart
    const pct = x => (100 * x / max).toFixed(2) + "%";
    const phone = `<div class="phone-only">${rows.map((r, ri) => `<div class="tl-row"><b>${esc(r.name)}</b>
      <div class="ch-track">${r.x1 != null ? `<button class="ch-el ch-bar" data-c="${ci}" data-r="${ri}" data-m="-1" style="left:${pct(r.x0)};width:${pct(r.x1 - r.x0)}" aria-label="${esc(r.name)}"></button>`
        : `<button class="ch-el ch-dot" data-c="${ci}" data-r="${ri}" data-m="-1" style="left:${pct(r.x0)}" aria-label="${esc(r.name)}"></button>`}` +
      r.marks.map((m, mi) => `<button class="ch-el ch-mark" data-c="${ci}" data-r="${ri}" data-m="${mi}" style="left:${pct(m.x)}" aria-label="${esc(m.label)}"></button>`).join("") + "</div></div>").join("")}
      <div class="ch-axis"><span>0</span><span>${max} years</span></div></div>`;
    return `<h3>${esc(c.title)}</h3><p class="muted">${refLinks(c.note)}</p>
      <div class="card"><div class="scroll-x desk-only">${s}</svg></div>${phone}
      <div class="legend"><span><i style="background:#0f766e"></i>Stated length of life</span><span><i style="background:#c2410c"></i>Event at a stated age</span></div>
      <div class="tl-info" id="chinfo-${ci}"><span class="muted">Hover or tap a bar or mark for the verses behind its place.</span></div></div>`;
  }
  function chainsHTML(list) {
    if (!list.length) return "";
    return `<h2>Lives drawn to scale</h2>
      <p class="muted">Each chart is measured in years from its first person's birth. Every place on it is a sum of years the text states, and each chart stops where the text gives no stated link. The text gives whole years, so the scale counts stated years.</p>` +
      list.map((c, ci) => chainSVG(c, ci)).join("");
  }
  function wireChains(list) {
    const lay = list.map(layoutChain);
    $("#view").querySelectorAll(".ch-el").forEach(el => {
      const show = () => {
        const c = list[+el.dataset.c], r = lay[+el.dataset.c][+el.dataset.r], mi = +el.dataset.m;
        const from = r.born.from ? lay[+el.dataset.c].find(x => x.id === r.born.from) : null;
        const born = from ? `born in year ${r.x0} of this chart: ${esc(from.name)}'s birth + ${stepsText(r.born.steps, c)}` : `born at the start of this chart`;
        $("#chinfo-" + el.dataset.c).innerHTML = mi < 0
          ? `<b>${esc(r.name)}</b>: ${born}.` + (r.life ? ` Lived ${chainSum(r.life)} years (${r.life.length > 1 ? stepsText(r.life, c) : stepsText(r.life, c).replace(/^\d+ \((.*)\)$/, "$1")}), to year ${r.x1}.` : " The length of his life is not stated.") + (r.end ? ` ${refLinks(r.end)}.` : "")
          : `<b>${esc(r.marks[mi].label)}</b>: year ${r.marks[mi].x} of this chart, when ${esc(r.name)} was ${stepsText(r.marks[mi].steps, c)}.`;
      };
      el.addEventListener("mouseenter", show); el.addEventListener("focus", show); el.addEventListener("click", show);
    });
  }

  function viewSpans() {
    const groups = [...new Set((C.spans || []).map(s => s.group))];
    const chains = (window.CHAINS || []).filter(c => c.books.includes(B));
    $("#view").innerHTML = `<h1>Time stated in ${esc(BOOK.name)}</h1>
      <p class="muted">Lengths of time, ages, and dates that the text states, each with its verse.</p>` + chainsHTML(chains) +
      (chains.length ? `<h2>Every stated time</h2><p class="muted">Each shown on its own, without placing them on one scale.</p>` : "") +
      groups.map(g => {
        // Bars compare only entries with the same unit (days with days, months with months)
        const rows = C.spans.filter(s => s.group === g), maxOf = {};
        const unitKey = u => u.split(" ")[0].replace(/s$/, "");
        rows.forEach(s => { if (s.n) maxOf[unitKey(s.unit)] = Math.max(maxOf[unitKey(s.unit)] || 0, s.n); });
        return `<${chains.length ? "h3" : "h2"}>${esc(g)}</${chains.length ? "h3" : "h2"}><div class="card"><div class="spans">${rows.map(s => {
          const [ch, v] = s.ref.split(":");
          return `<div class="span-row"><span>${esc(s.label)}</span>` +
            (s.n ? `<div class="span-bar"><div class="bar" style="width:${(100 * s.n / maxOf[unitKey(s.unit)]).toFixed(1)}%"></div></div><b>${s.n} ${esc(s.unit)}</b>` : `<b class="span-date">${esc(s.quote)}</b>`) +
            `<a href="#/${B}/chapters/${ch}?v=${v}-${v}">${refStr(ch, v)}</a></div>`;
        }).join("")}</div></div>`;
      }).join("");
    wireChains(chains);
  }

  function viewTimeline() {
    if (!C.timeline) return viewSpans();
    // Stated lengths laid end to end in book order; a period with no stated length takes no space
    let x = 0;
    const lanes = C.timeline.map(j => ({ ...j, segs: j.segs.map(s => { const o = { ...s, start: x }; x += s.years || 0; return o; }) }));
    const maxT = x, W = 980, L = 190, R = 24, TOP = 36, LH = 38;
    const sc = (W - L - R) / maxT, H = TOP + lanes.length * LH + 16;
    const col = { foreign: "#c2410c", rest: "#0f766e", judged: "#185fa5", reign: "#8a877e" };
    let s = `<svg viewBox="0 0 ${W} ${H}" style="min-width:720px;width:100%;display:block" role="img" aria-label="Timeline of stated years">`;
    for (let t = 0; t <= maxT; t += 50) {
      const px = L + t * sc;
      s += `<line x1="${px}" y1="${TOP - 8}" x2="${px}" y2="${H - 10}" stroke="#e4e1d8"/><text x="${px}" y="${TOP - 14}" text-anchor="middle" font-size="11" fill="#6b6860">${t}</text>`;
    }
    lanes.forEach((j, i) => {
      const y = TOP + i * LH;
      s += `<a href="#/${B}/characters/${j.id}"><text x="${L - 12}" y="${y + 17}" text-anchor="end" font-size="13" font-weight="600" fill="#2b2a27">${esc(j.name)}</text>
        <text x="${L - 12}" y="${y + 31}" text-anchor="end" font-size="11" fill="#6b6860">${BOOK.name} ${j.segs[0].ref}</text></a>`;
      j.segs.forEach((g, k) => {
        const bx = L + g.start * sc, bw = (g.years || 0) * sc;
        s += `<g class="tl-bar" tabindex="0" data-i="${i}" data-k="${k}" data-go="${j.id}">` + (g.years
          ? `<rect x="${bx}" y="${y + 6}" width="${bw}" height="24" rx="4" fill="${col[g.type]}"/>
            ${bw > 30 ? `<text x="${bx + bw / 2}" y="${y + 22}" text-anchor="middle" font-size="11.5" fill="#fff">${g.years}y</text>` : ""}`
          : `<line x1="${bx}" y1="${y + 4}" x2="${bx}" y2="${y + 32}" stroke="#8a877e" stroke-width="2"/><text x="${bx + 6}" y="${y + 22}" font-size="12" fill="#6b6860">No length stated (${g.ref})</text>`) + "</g>";
      });
    });
    s += "</svg>";
    $("#view").innerHTML = `<h1>Timeline of the judges</h1>
      <p class="muted">Every period whose length the text states, in book order. Hover or tap a bar for the wording and verse; select a name to open the character.</p>
      <div class="card"><div class="scroll-x desk-only">${s}</div>
      <div class="phone-only">${lanes.map((j, i) => `<div class="tl-row"><a href="#/${B}/characters/${j.id}">${esc(j.name)}</a> <span class="muted">${BOOK.name} ${j.segs[0].ref}</span>
        <div class="tl-track"><span style="width:${(100 * j.segs[0].start / maxT).toFixed(1)}%;flex:none"></span>${j.segs.map((g, k) => g.years
          ? `<button class="tl-seg tl-bar" data-i="${i}" data-k="${k}" style="width:${(100 * g.years / maxT).toFixed(1)}%;background:${col[g.type]}" aria-label="${esc(g.label)}, ${g.years} years">${g.years >= 20 ? g.years + "y" : ""}</button>`
          : `<button class="tl-seg tl-bar tl-none" data-i="${i}" data-k="${k}" aria-label="${esc(g.label)}"></button>`).join("")}</div></div>`).join("")}</div>
      <div class="legend"><span><i style="background:#c2410c"></i>Israel under another nation</span><span><i style="background:#0f766e"></i>The land has rest or is quiet</span><span><i style="background:#185fa5"></i>Judged Israel</span><span><i style="background:#8a877e"></i>Reigned over Israel</span></div>
      <div class="tl-info" id="tlinfo"><span class="muted">Hover or tap a bar for details.</span></div></div>
      <p class="muted">The stated lengths are placed one after another in book order, so the scale counts stated years, not dates. Shamgar takes no space because the text gives no length.</p>`;
    const info = $("#tlinfo");
    const show = el => {
      const j = lanes[+el.dataset.i], g = j.segs[+el.dataset.k];
      info.innerHTML = `<b>${esc(j.name)}</b>: ${esc(g.label)}<br><span class="muted">${g.years ? `${g.years} years · stated years ${g.start}–${g.start + g.years} on this scale` : "No length stated"} · <a href="#/${B}/chapters/${g.ref.split(":")[0]}?v=${g.ref.split(":")[1]}">${BOOK.name} ${g.ref}</a></span>`;
    };
    $("#view").querySelectorAll(".tl-bar").forEach(el => {
      el.addEventListener("mouseenter", () => show(el));
      el.addEventListener("focus", () => show(el));
      // On phones a tap shows the details; the name link opens the character
      el.addEventListener("click", () => { if (el.classList.contains("tl-seg")) show(el); else location.hash = "#/" + B + "/characters/" + el.dataset.go; });
      el.addEventListener("keydown", e => { if (e.key === "Enter") location.hash = "#/" + B + "/characters/" + el.dataset.go; });
    });
  }

  // The same person in other books, from data/links.js; each link carries the matching wording
  function elsewhere(id) {
    return (window.LINKS || []).filter(l => l.ids[B] === id).flatMap(l => Object.keys(l.ids).filter(b => b !== B && CUR[b] && BOOKS[b]).map(b => {
      const c = CUR[b].characters.find(x => x.id === l.ids[b]);
      const incs = CUR[b].incidents.filter(i => i.chars.includes(c.id)).sort((x, y) => x.ch * 1000 + x.v1 - y.ch * 1000 - y.v1);
      const chs = [...new Set(incs.map(i => i.ch))], name = BOOKS[b].name;
      const ref = (ch, v1, v2) => `${name} ${ch}:${v1}` + (v2 > v1 ? `–${v2}` : "");
      return { b, name, c, incs, ref, evidence: l.evidence, span: chs.length ? name + " " + chs[0] + (chs.length > 1 ? "–" + chs[chs.length - 1] : "") : name };
    }));
  }

  function viewCharacters(id) {
    if (!id || !CH[id]) {
      const list = C.characters.slice().sort((a, b) => a.order - b.order);
      $("#view").innerHTML = `<h1>Characters</h1><p class="muted">${list.length} people. Pick one to see their story, verse references, and a mind map of connected incidents.</p>
        <div class="row"><input class="field" id="cf" placeholder="Filter characters" style="width:260px"></div>
        <div class="grid" id="cgrid"></div>`;
      const draw = f => {
        $("#cgrid").innerHTML = list.filter(c => !f || (c.name + " " + c.role).toLowerCase().includes(f))
          .map(c => `<a class="tile" href="#/${B}/characters/${c.id}"><b>${esc(c.name)}</b><span>${esc(c.role)} · ${charRefs(c)}${elsewhere(c.id).map(o => ` · also ${esc(o.span)}`).join("")}</span></a>`).join("");
      };
      draw("");
      $("#cf").addEventListener("input", e => draw(e.target.value.trim().toLowerCase()));
      return;
    }
    const c = CH[id];
    const max = Math.max(1, ...Object.values(c.mentions));
    let spark = "", sl = "";
    for (let n = 1; n <= V.length; n++) {
      const val = c.mentions[n] || 0;
      spark += `<a href="#/${B}/chapters/${n}" class="${val ? "" : "zero"}" style="height:${val ? Math.max(6, 54 * val / max) : 3}px" title="${BOOK.name} ${n}: ${val}"></a>`;
      sl += `<span>${n}</span>`;
    }
    const byCh = {};
    c.incidents.slice().sort((a, b) => a.ch * 1000 + a.v1 - b.ch * 1000 - b.v1).forEach(i => (byCh[i.ch] = byCh[i.ch] || []).push(i));
    const branches = Object.keys(byCh).map(Number).sort((a, b) => a - b).map(n => ({
      label: `${BOOK.name} ${n}`, color: "#5b4bb7",
      leaves: byCh[n].map(i => ({ title: i.title, sub: refStr(i.ch, i.v1, i.v2), act: "inc", arg: i.id }))
    }));
    const shared = {};
    c.incidents.forEach(i => i.chars.forEach(o => { if (o !== id) shared[o] = (shared[o] || 0) + 1; }));
    branches.push({
      label: "In the same passages", color: "#0f766e",
      leaves: Object.keys(shared).sort((a, b) => shared[b] - shared[a]).map(o => ({
        title: CH[o].name, sub: `${shared[o]} shared passage${shared[o] > 1 ? "s" : ""}`, act: "char", arg: o
      }))
    });
    const all = elsewhere(id);
    // Which other books to show links for; remembered per browser
    let hidden = new Set(); try { hidden = new Set(JSON.parse(store("hideAlso") || "[]")); } catch (e) {}
    const others = all.filter(o => !hidden.has(o.b));
    const alsoPicker = all.length > 1 ? `<h2>Also in other books</h2><p class="muted">Pick which books to show below and in the mind map.</p>
      <div class="chips" id="also-pick"><button class="chip" data-all="1">All</button><button class="chip" data-all="0">None</button>
      ${all.map(o => `<button class="chip ${hidden.has(o.b) ? "" : "on"}" data-b="${o.b}" aria-pressed="${!hidden.has(o.b)}">${esc(o.name)}</button>`).join("")}</div>` : "";
    others.forEach(o => branches.push({
      label: `In ${o.name}`, color: "#b45309",
      leaves: o.incs.map(i => ({ title: i.title, sub: o.ref(i.ch, i.v1, i.v2), act: "go", arg: `#/${o.b}/chapters/${i.ch}?v=${i.v1}-${i.v2}` }))
    }));
    const otherCards = others.map(o => `<h2>Also in ${esc(o.name)}</h2><div class="card">
        <p><a href="#/${o.b}/characters/${o.c.id}"><b>${esc(o.c.name)}</b></a> <span class="muted">${esc(o.c.role)} · ${esc(o.span)}</span></p>
        <p class="muted">Shown here because both books use the same words for this person:</p>
        ${o.evidence.map(e => `<p class="quote">“${esc(e.quote)}” <a href="#/${e.book}/chapters/${e.ref.split(":")[0]}?v=${e.ref.split(":")[1]}-${e.ref.split(":")[1]}">${esc(BOOKS[e.book].name)} ${e.ref}</a></p>`).join("")}
        <h3>References in ${esc(o.name)}</h3><div class="chips">${o.incs.map(i => `<a class="chip" href="#/${o.b}/chapters/${i.ch}?v=${i.v1}-${i.v2}">${o.ref(i.ch, i.v1, i.v2)}</a>`).join("")}</div></div>`).join("");
    $("#view").innerHTML = `<p class="muted"><a href="#/${B}/characters">All characters</a></p>
      <h1>${esc(c.name)}</h1><p class="muted">${refLinks(c.role)} · ${charRefs(c)}${all.map(o => ` · also <a href="#/${o.b}/characters/${o.c.id}">${esc(o.span)}</a>`).join("")}</p>
      <div class="card"><p>${refLinks(c.summary)}</p>
        <div class="stats"><div class="stat"><b>${c.incidents.length}</b><span>incidents</span></div>
        <div class="stat"><b>${c.chapters.length}</b><span>chapters</span></div>
        ${c.aliases.length ? `<div class="stat"><b>${Object.values(c.mentions).reduce((a, b) => a + b, 0)}</b><span>name mentions</span></div>` : ""}</div>
        <h3>Where ${esc(c.name)} appears</h3><div class="spark" style="--n:${V.length}">${spark}</div><div class="spark-lbl" style="--n:${V.length}">${sl}</div>
        <h3>References</h3><div class="chips">${c.incidents.map(i => `<a class="chip" href="#/${B}/chapters/${i.ch}?v=${i.v1}-${i.v2}">${refStr(i.ch, i.v1, i.v2)}</a>`).join("") || '<span class="muted">No curated incidents</span>'}</div></div>
      ${alsoPicker}${otherCards}
      <h2>Incident mind map</h2><p class="muted">Passages where ${esc(c.name)} appears, by chapter${others.length ? ", including other books" : ""}. Click one to read it.</p>
      <div class="card">${tree(c.name, c.role, branches)}</div><div id="panel"></div>`;
    const pick = $("#also-pick");
    if (pick) pick.addEventListener("click", e => {
      const btn = e.target.closest("button"); if (!btn) return;
      if (btn.dataset.all) hidden = new Set(btn.dataset.all === "1" ? [] : all.map(o => o.b));
      else hidden.has(btn.dataset.b) ? hidden.delete(btn.dataset.b) : hidden.add(btn.dataset.b);
      store("hideAlso", JSON.stringify([...hidden]));
      const y = window.scrollY; viewCharacters(id); window.scrollTo(0, y);
    });
  }

  // word frequency
  const STOP = new Set(("a about after again all also am an and any are as at be because been before being both but by came can could did do does down for from had has have he her here him his how i if in into is it its me more my no nor not now of off on one only or other our out over said she shall so some such than that the their them then there these they this those through to too under unto up upon us was we were what when where which who whom why will with would you your yet thus went come came go thee thou thy thine ye hath hast shalt wilt art doth didst saith").split(/\s+/));
  const wcCache = {};
  // Words printed in capitals in the KJV (LORD, GOD) are separate words from Lord and God
  const isCaps = w => { const l = w.replace(/[^A-Za-z]/g, ""); return l.length > 1 && l === l.toUpperCase(); };
  function finder(pat, term) {
    const caps = isCaps(term), re = new RegExp(pat, caps ? "g" : "gi"), ok = m => caps || !isCaps(m);
    return {
      test: t => [...t.matchAll(re)].some(m => ok(m[0])),
      mark: h => h.replace(re, m => (ok(m) ? `<mark>${m}</mark>` : m))
    };
  }
  function wordCounts(chs, stop, merge) {
    const key = chs.join(",") + (stop ? "s" : "a") + (merge ? "m" : "");
    if (wcCache[key]) return wcCache[key];
    const m = {}; let total = 0;
    chs.forEach(n => V[n - 1].verses.forEach(x => {
      x.t.replace(/['’][sS]\b/g, "").replace(/[^A-Za-z'\- ]+/g, " ").split(/\s+/).forEach(w => {
        w = w.replace(/^['\-]+|['\-]+$/g, "");
        if (w.length < 2) return;
        if (!isCaps(w)) w = w.toLowerCase();
        total++;
        if (stop && STOP.has(w.toLowerCase())) return;
        m[w] = (m[w] || 0) + 1;
      });
    }));
    if (merge) Object.keys(m).forEach(w => {
      if (w.length < 4 || !w.endsWith("s")) return;
      const base = [w.endsWith("ies") && w.slice(0, -3) + "y", w.endsWith("es") && w.slice(0, -2), w.slice(0, -1)].find(b => b && m[b] !== undefined);
      if (base) { m[base] += m[w]; delete m[w]; }
    });
    const list = Object.entries(m).map(([text, count]) => ({ text, count })).sort((a, b) => b.count - a.count || a.text.localeCompare(b.text));
    return (wcCache[key] = { list, total });
  }
  function cloudSVG(words, W, H) {
    const ctx = document.createElement("canvas").getContext("2d");
    const wt = w => w.weight ?? w.count, max = wt(words[0]), boxes = [], colors = ["#5b4bb7", "#0f766e", "#c2410c", "#b45309", "#185fa5", "#993556"];
    let out = "";
    words.forEach((w, idx) => {
      const size = Math.round(12 + 40 * Math.sqrt(wt(w) / max));
      ctx.font = `600 ${size}px system-ui, sans-serif`;
      const tw = ctx.measureText(w.text).width + 6, th = size * 1.1;
      for (let i = 0; i < 4000; i++) {
        const t = i * 0.12, r = 1.3 * t;
        const cx = W / 2 + r * Math.cos(t) * 1.9, cy = H / 2 + r * Math.sin(t);
        const b = { x0: cx - tw / 2, x1: cx + tw / 2, y0: cy - th / 2, y1: cy + th / 2 };
        if (b.x0 < 2 || b.x1 > W - 2 || b.y0 < 2 || b.y1 > H - 2) continue;
        if (boxes.some(o => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0)) continue;
        boxes.push(b);
        out += `<text x="${cx}" y="${cy + size * 0.33}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${colors[idx % colors.length]}" data-act="word" data-arg="${esc(w.text)}"><title>${esc(w.text)}: ${w.count}</title>${esc(w.text)}</text>`;
        break;
      }
    });
    return `<svg class="cloud" viewBox="0 0 ${W} ${H}" role="img" aria-label="Word cloud">${out}</svg>`;
  }
  function viewWords(chap, params) {
    const n = chap && +chap >= 1 && +chap <= V.length ? +chap : 0;
    const stop = params.get("all") !== "1", merge = params.get("merge") === "1", key = !!n && params.get("mode") === "key";
    const url = (ch, o = {}) => {
      const s = { all: !stop, merge, key, ...o }, p = new URLSearchParams();
      if (s.all) p.set("all", "1");
      if (s.merge) p.set("merge", "1");
      if (s.key && ch) p.set("mode", "key");
      return `#/${B}/words${ch ? "/" + ch : ""}${p.toString() ? "?" + p : ""}`;
    };
    const chs = n ? [n] : V.map(c => c.n);
    const { list, total } = wordCounts(chs, stop, merge);
    let ranked = list;
    if (key) {
      // Log-likelihood keyness of this chapter against the rest of the book
      const book = wordCounts(V.map(c => c.n), stop, merge).list, bm = {};
      book.forEach(w => { bm[w.text] = w.count; });
      const N1 = list.reduce((a, w) => a + w.count, 0), NB = book.reduce((a, w) => a + w.count, 0), N2 = NB - N1;
      ranked = list.filter(w => w.count >= 2).map(w => {
        const c = w.count, r = (bm[w.text] || c) - c, E1 = N1 * (c + r) / NB, E2 = N2 * (c + r) / NB;
        const g = 2 * (c * Math.log(c / E1) + (r ? r * Math.log(r / E2) : 0));
        return { ...w, weight: g, ratio: (c / N1) / (Math.max(r, 0.5) / N2), over: c / N1 > r / N2 };
      }).filter(w => w.over).sort((a, b) => b.weight - a.weight);
    }
    const top = ranked.slice(0, 70), bars = ranked.slice(0, 25), wt = w => w.weight ?? w.count, max = wt(bars[0]);
    const chips = [`<a class="chip ${n ? "" : "on"}" href="${url(0)}">Whole book</a>`]
      .concat(V.map(c => `<a class="chip ${n === c.n ? "on" : ""}" href="${url(c.n)}">${c.n}</a>`)).join("");
    const modes = n
      ? `<a class="chip ${key ? "" : "on"}" href="${url(n, { key: false })}">Most frequent</a><a class="chip ${key ? "on" : ""}" href="${url(n, { key: true })}">Distinctive to chapter</a>`
      : `<span class="muted">Pick a chapter to see its distinctive words.</span>`;
    $("#view").innerHTML = `<h1>Word frequency: ${n ? BOOK.name + " " + n : "whole book"}</h1>
      <p class="muted">Click a word to see its verses.${n ? ` <a href="#/${B}/chapters/${n}">Open the chapter map</a>.` : ""}${key ? " Distinctive words appear far more often here than in the rest of the book." : ""}</p>
      <div class="chips picker">${chips}</div>
      <div class="row">${modes}</div>
      <div class="row"><a class="chip ${stop ? "on" : ""}" href="${url(n, { all: false })}">Hide common words</a><a class="chip ${stop ? "" : "on"}" href="${url(n, { all: true })}">Show all words</a><a class="chip ${merge ? "on" : ""}" href="${url(n, { merge: !merge })}">Merge plurals</a></div>
      <div class="stats"><div class="stat"><b>${total.toLocaleString()}</b><span>words</span></div><div class="stat"><b>${list.length.toLocaleString()}</b><span>distinct${stop ? " (without common)" : ""}</span></div><div class="stat"><b>${esc(ranked[0].text)}</b><span>${key ? `most distinctive (${ranked[0].count})` : `most frequent (${ranked[0].count})`}</span></div></div>
      <div class="card">${matchMedia("(max-width: 600px)").matches ? cloudSVG(top.slice(0, 45), 360, 460) : cloudSVG(top, 900, 420)}</div>
      <h2>Top 25${key ? " distinctive" : ""}</h2><div class="card"><div class="bars">${bars.map(w => `<span class="lbl" data-act="word" data-arg="${esc(w.text)}">${esc(w.text)}</span><div><div class="bar" style="width:${(100 * wt(w) / max).toFixed(1)}%"></div></div><span>${w.count}${key ? ` · ${w.ratio >= 99 ? "only here" : "×" + w.ratio.toFixed(1)}` : ""}</span>`).join("")}</div></div>
      <div id="hits"></div>`;
    $("#view").dataset.scope = chs.join(",");
    $("#view").dataset.merge = merge ? "1" : "";
  }
  function wordPattern(w) {
    const forms = [rx(w)];
    if ($("#view").dataset.merge) {
      forms[0] += "(?:s|es)?";
      if (w.endsWith("y")) forms.push(rx(w.slice(0, -1)) + "ies");
    }
    return "\\b(?:" + forms.join("|") + ")(?:['’]s)?\\b";
  }
  function showWord(w) {
    const chs = ($("#view").dataset.scope || "").split(",").map(Number).filter(Boolean);
    const f = finder(wordPattern(w), w);
    const hits = ALL.filter(x => chs.includes(x.ch) && f.test(x.t));
    $("#hits").innerHTML = `<h2>“${esc(w)}” in ${hits.length} verse${hits.length === 1 ? "" : "s"}</h2><div class="card">` +
      hits.slice(0, 60).map(x => `<div class="hit"><b><a href="#/${B}/chapters/${x.ch}?v=${x.v}-${x.v}">${x.ch}:${x.v}</a></b>${f.mark(esc(x.t))}</div>`).join("") +
      (hits.length > 60 ? `<p class="muted">Showing 60 of ${hits.length}.</p>` : "") + "</div>";
    $("#hits").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function viewChapter(chap, params) {
    const n = +chap >= 1 && +chap <= V.length ? +chap : 1, ch = V[n - 1];
    const secs = ch.sections.length ? ch.sections : [{ title: "Whole chapter", start: 1 }];
    const last = ch.verses[ch.verses.length - 1].v;
    const scenes = secs.map((s, i) => {
      const end = i + 1 < secs.length ? secs[i + 1].start - 1 : last;
      return { title: s.title, sub: end > s.start ? `Verses ${s.start}–${end}` : `Verse ${s.start}`, act: "scene", arg: `${s.start}-${end}` };
    });
    const incs = C.incidents.filter(i => i.ch === n);
    const people = charsInChapter(n).map(c => ({ title: c.name, sub: `${c.role} · ${c.mentions[n]} ${c.aliases.length ? "mention" : "incident"}${c.mentions[n] > 1 ? "s" : ""}`, act: "char", arg: c.id }));
    const places = PLACES.filter(p => p.byCh[n]).sort((a, b) => b.byCh[n] - a.byCh[n]).map(p => ({ title: p.name, sub: `${p.byCh[n]} mention${p.byCh[n] > 1 ? "s" : ""} here, ${p.total} in book`, act: "place", arg: p.name }));
    const links = [];
    if (n > 1) links.push({ title: `Previous: ${BOOK.name} ${n - 1}`, sub: C.chapterSummaries[n - 2], act: "chap", arg: String(n - 1) });
    if (n < V.length) links.push({ title: `Next: ${BOOK.name} ${n + 1}`, sub: C.chapterSummaries[n], act: "chap", arg: String(n + 1) });
    const map = tree(`${BOOK.name} ${n}`, `${ch.verses.length} verses`, [
      { label: "Scenes", color: "#5b4bb7", leaves: ch.derived ? [] : scenes },
      { label: "Incidents", color: "#b45309", leaves: incs.map(i => ({ title: i.title, sub: refStr(i.ch, i.v1, i.v2), act: "inc", arg: i.id })) },
      { label: "People", color: "#0f766e", leaves: people },
      { label: "Places", color: "#185fa5", leaves: places },
      { label: "Connections", color: "#6b6860", leaves: links }
    ]);
    let body = "";
    ch.verses.forEach(x => {
      const sec = ch.sections.find(s => s.start === x.v);
      if (sec) body += `<div class="sec">${esc(sec.title)}</div>`;
      body += `<span class="verse" data-v="${x.v}" id="v${x.v}"><sup>${x.v}</sup>${esc(x.t)} </span>`;
    });
    $("#view").innerHTML = `<h1>${BOOK.name} ${n}</h1><p>${refLinks(C.chapterSummaries[n - 1])}</p>
      <div class="chips picker">${V.map(c => `<a class="chip ${c.n === n ? "on" : ""}" href="#/${B}/chapters/${c.n}">${c.n}</a>`).join("")}</div>
      <p class="muted"><a href="#/${B}/words/${n}">Word frequency for this chapter</a></p>
      <h2>Chapter map</h2><div class="card">${map}</div><div id="panel"></div>
      <h2>Text (${LABEL})</h2><div class="card verses" id="text">${body}</div>`;
    const v = params.get("v");
    if (v) { const [a, b] = v.split("-").map(Number); highlight(a, b || a); }
  }
  function highlight(a, b) {
    document.querySelectorAll(".verse.hl").forEach(e => e.classList.remove("hl"));
    let first = null;
    document.querySelectorAll(".verse").forEach(e => {
      const v = +e.dataset.v;
      if (v >= a && v <= b) { e.classList.add("hl"); first = first || e; }
    });
    if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // search
  function hiTerms(text, terms) {
    let h = esc(text);
    terms.forEach(t => { h = finder("\\b" + rx(esc(t)) + "\\b", t).mark(h); });
    return h;
  }
  function searchAll(q) {
    const terms = q.split(/\s+/).filter(Boolean);
    const lq = q.toLowerCase();
    const chars = C.characters.filter(c => (c.name + " " + c.aliases.join(" ")).toLowerCase().includes(lq) || (terms.length === 1 && c.role.toLowerCase().includes(lq)));
    const places = PLACES.filter(p => p.name.toLowerCase().includes(lq));
    const fs = terms.map(w => finder("\\b" + rx(w) + "\\b", w));
    const verses = ALL.filter(x => fs.every(f => f.test(x.t)));
    // Point out a capitals form (LORD) that this search leaves out
    const capsForms = terms.filter(w => !isCaps(w)).map(w => w.toUpperCase()).filter(W => ALL.some(x => finder("\\b" + rx(W) + "\\b", W).test(x.t)));
    return { terms, chars, places, verses, capsForms };
  }
  function viewSearch(q) {
    if (!q) { $("#view").innerHTML = "<h1>Search</h1><p class='muted'>Type in the search bar above.</p>"; return; }
    const r = searchAll(q);
    $("#q").value = q;
    $("#view").innerHTML = `<h1>Search: “${esc(q)}”</h1>
      <p class="muted">${r.chars.length} characters · ${r.places.length} places · ${r.verses.length} verses</p>
      ${r.capsForms.length ? `<p class="muted">The text also prints ${r.capsForms.map(W => `<a href="#/${B}/search/${encodeURIComponent(W)}">${esc(W)}</a>`).join(", ")} in capitals; that is counted as a separate word. Search for it in capitals to see those verses.</p>` : ""}
      ${r.chars.length ? `<h2>Characters</h2><div class="grid">${r.chars.map(c => `<a class="tile" href="#/${B}/characters/${c.id}"><b>${esc(c.name)}</b><span>${esc(c.role)} · ${charRefs(c)}</span></a>`).join("")}</div>` : ""}
      ${r.places.length ? `<h2>Places</h2><div class="chips">${r.places.map(p => `<span class="chip" data-act="place" data-arg="${esc(p.name)}">${esc(p.name)} · ${p.total}</span>`).join("")}</div>` : ""}
      <h2>Verses</h2><div class="card">${r.verses.slice(0, 100).map(x => `<div class="hit"><b><a href="#/${B}/chapters/${x.ch}?v=${x.v}-${x.v}">${x.ch}:${x.v}</a></b>${hiTerms(x.t, r.terms)}</div>`).join("") || '<span class="muted">No verses match.</span>'}
      ${r.verses.length > 100 ? `<p class="muted">Showing 100 of ${r.verses.length}.</p>` : ""}</div>`;
  }

  // ---------- home: pick a book ----------
  const CANON = {
    "Old Testament": ["Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth", "1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Ezra", "Nehemiah", "Esther", "Job", "Psalms", "Proverbs", "Ecclesiastes", "Song of Solomon", "Isaiah", "Jeremiah", "Lamentations", "Ezekiel", "Daniel", "Hosea", "Joel", "Amos", "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi"],
    "New Testament": ["Matthew", "Mark", "Luke", "John", "Acts", "Romans", "1 Corinthians", "2 Corinthians", "Galatians", "Ephesians", "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians", "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James", "1 Peter", "2 Peter", "1 John", "2 John", "3 John", "Jude", "Revelation"]
  };
  const bookId = name => name.toLowerCase().replace(/\s+/g, "");
  function viewHome() {
    const last = store("book");
    const tile = name => {
      const id = bookId(name), b = BOOKS[id], cu = CUR[id];
      if (!b || !cu) return `<div class="tile off"><b>${esc(name)}</b><span>Not added yet</span></div>`;
      const n = Object.values(b.versions)[0].chapters.length;
      return `<a class="tile${id === last ? " last" : ""}" href="#/${id}/timeline"><b>${esc(name)}</b><span>${n} chapter${n > 1 ? "s" : ""} · ${cu.characters.length} characters${id === last ? " · last viewed" : ""}</span></a>`;
    };
    const have = Object.values(CANON).flat().filter(n => BOOKS[bookId(n)] && CUR[bookId(n)]).length;
    $("#view").innerHTML = `<h1>Bible explorer</h1>
      <p class="muted">${have} of 66 books, King James Version. Pick a book to see its timeline, characters, word frequency, and chapters.</p>
      <div class="row"><input class="field" id="bf" placeholder="Filter books" style="width:260px" aria-label="Filter books"></div>
      ${Object.entries(CANON).map(([t, names]) => `<section class="testament"><h2>${t}</h2><div class="grid books">${names.map(n => `<div data-name="${esc(n.toLowerCase())}">${tile(n)}</div>`).join("")}</div></section>`).join("")}`;
    $("#bf").addEventListener("input", e => {
      const f = e.target.value.trim().toLowerCase();
      document.querySelectorAll(".books > div").forEach(d => { d.hidden = !!f && !d.dataset.name.includes(f); });
      document.querySelectorAll(".testament").forEach(s => { s.hidden = ![...s.querySelectorAll(".books > div")].some(d => !d.hidden); });
    });
  }

  // ---------- routing ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, qs] = h.split("?");
    const parts = path.split("/").map(decodeURIComponent), params = new URLSearchParams(qs || "");
    // Links from before there were several books (#/chapters/5) open Judges
    const home = !h;
    document.body.classList.toggle("home", home);
    if (home) { if (!B) loadBook(bookIds.includes(store("book")) ? store("book") : bookIds[0]); $("#book").textContent = "Books"; window.scrollTo(0, 0); viewHome(); return; }
    const id = CUR[parts[0]] && BOOKS[parts[0]] ? parts.shift() : "judges";
    if (id !== B) loadBook(BOOKS[id] ? id : bookIds[0]);
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.dataset.r === parts[0]));
    if (parts[0] !== "search") $("#q").value = $("#q").value && document.activeElement === $("#q") ? $("#q").value : "";
    window.scrollTo(0, 0);
    switch (parts[0]) {
      case "characters": viewCharacters(parts[1]); break;
      case "words": viewWords(parts[1], params); break;
      case "chapters": viewChapter(parts[1], params); break;
      case "search": viewSearch(decodeURIComponent(parts.slice(1).join("/"))); break;
      default: viewTimeline();
    }
    // keep the selected chapter visible in a sideways-scrolling picker
    document.querySelectorAll(".picker").forEach(p => {
      const on = p.querySelector(".chip.on");
      if (on) p.scrollLeft = on.offsetLeft - p.offsetLeft - p.clientWidth / 2 + on.offsetWidth / 2;
    });
  }
  window.addEventListener("hashchange", route);

  function act(el) {
    const a = el.dataset.act, arg = el.dataset.arg;
    if (a === "inc") {
      const p = $("#panel"); p.innerHTML = incidentPanel(arg);
      p.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (a === "char") location.hash = "#/" + B + "/characters/" + arg;
    else if (a === "chap") location.hash = "#/" + B + "/chapters/" + arg;
    else if (a === "place") location.hash = "#/" + B + "/search/" + encodeURIComponent(arg);
    else if (a === "scene") { const [x, y] = arg.split("-").map(Number); highlight(x, y); }
    else if (a === "word") showWord(arg);
    else if (a === "go") location.hash = arg;
  }
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]");
    if (el) act(el);
    if (!e.target.closest(".search")) $("#suggest").hidden = true;
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.matches && e.target.matches(".leaf")) act(e.target);
  });

  // search bar
  const q = $("#q"), sg = $("#suggest");
  q.addEventListener("input", () => {
    const v = q.value.trim();
    if (v.length < 2) { sg.hidden = true; return; }
    const r = searchAll(v);
    let h = r.chars.slice(0, 4).map(c => `<a href="#/${B}/characters/${c.id}"><small>Character</small>${esc(c.name)}</a>`).join("");
    h += r.places.slice(0, 3).map(p => `<a href="#/${B}/search/${encodeURIComponent(p.name)}"><small>Place</small>${esc(p.name)}</a>`).join("");
    h += r.verses.slice(0, 3).map(x => `<a href="#/${B}/chapters/${x.ch}?v=${x.v}-${x.v}"><small>${x.ch}:${x.v}</small>${esc(clip(x.t, 70))}</a>`).join("");
    h += `<a href="#/${B}/search/${encodeURIComponent(v)}"><small>All</small>See all ${r.verses.length} verse results</a>`;
    sg.innerHTML = h; sg.hidden = false;
  });
  q.addEventListener("keydown", e => {
    if (e.key === "Enter" && q.value.trim()) { location.hash = "#/" + B + "/search/" + encodeURIComponent(q.value.trim()); sg.hidden = true; q.blur(); }
    if (e.key === "Escape") sg.hidden = true;
  });
  sg.addEventListener("click", () => { sg.hidden = true; });

  // translation and book switches; loadBook fills in the options
  $("#ver").addEventListener("change", e => { store("ver", e.target.value); loadBook(B); route(); });
  route();
})();
