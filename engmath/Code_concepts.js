/* 공업수학 기말 개념정리 (Code_concepts.html) 화면 동작.
 * 원본: 숨은 #src 안의 주제(article.tp), 중단원별 선수개념 줄(.sx), 중간 개념 카드(#src-lib .card), 그림(.figsrc).
 * 가운데 = 주제(또는 중단원)의 개념 + 접힌 선수개념, 오른쪽 = 그 주제의 강의노트 예제(EM.problems, EM.noteImgs).
 * 봤음·북마크는 이 기기의 localStorage에만 저장한다. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = "em-final:concepts:";
  function load(k, d) { try { var v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function typeset(el) {
    if (window.renderMathInElement) {
      try { window.renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false, strict: "ignore" }); } catch (e) { }
    }
  }
  function fit(el) { if (window.fitMath) window.fitMath(el); }

  var SECS = [
    ["18.4", "Cauchy's Integral Formulas", "코시 적분공식", "18장"],
    ["19.1", "Sequences and Series", "수열과 급수", "19장"],
    ["19.2", "Taylor Series", "테일러급수", "19장"],
    ["19.3", "Laurent Series", "로랑급수", "19장"],
    ["19.4", "Zeros and Poles", "영점과 극", "19장"],
    ["19.5", "Residues and Residue Theorem", "유수와 유수정리", "19장"],
    ["19.6", "Evaluation of Real Integrals", "실적분 계산", "19장"],
    ["20.1", "Complex Functions as Mappings", "복소함수와 사상", "20장"],
    ["20.2", "Conformal Mappings", "등각사상", "20장"],
    ["20.3", "Linear Fractional Transformations", "일차분수변환", "20장"]
  ];
  var CH = { "18장": "18장 Integration in the Complex Plane", "19장": "19장 Series and Residues", "20장": "20장 Conformal Mappings" };
  function secInfo(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i][0] === id) return SECS[i]; return null; }
  function fid(sec) { return "f" + sec.replace(".", ""); }

  /* 예제 해시태그 (강의노트 풀이에 쓰인 것) */
  var EXTAG = {
    "18.4-ex1": ["Cauchy's Integral Formula"], "18.4-ex2": ["modified f(z)", "Cauchy's Integral Formula"],
    "18.4-ex4": ["Thm 18.4.2", "8자 contour"],
    "19.1-ex0": ["divergent sequence"], "19.1-ex1": ["sequence limit"], "19.1-ex2": ["Thm 19.1.1", "Re·Im"],
    "19.1-ex3": ["geometric series"], "19.1-ex4": ["absolute convergence"], "19.1-ex5": ["ratio test", "circle of convergence"],
    "19.2-ex1": ["Maclaurin series", "term-by-term differentiation"], "19.2-ex2": ["Taylor series", "radius of convergence"],
    "19.3-ex1": ["Laurent series", "sin z Maclaurin"], "19.3-ex2": ["annular domain", "powers of 1/z"],
    "19.3-ex3": ["Laurent series", "0<|z−1|<2"], "19.3-ex4": ["partial fraction", "geometric series"],
    "19.3-ex5": ["두 geometric series", "1<|z−2|<2"], "19.3-ex6": ["e^w 대입", "essential"],
    "19.4-ex1": ["removable singularity"], "19.4-ex2": ["simple pole", "pole of order 2", "essential singularity"],
    "19.4-exz": ["zero of order n"], "19.4-ex3": ["zero of order 3"], "19.4-ex4": ["Thm 19.4.1", "pole of order n"],
    "19.5-ex1": ["residue = a₋₁", "Laurent series"], "19.5-ex2": ["Thm 19.5.1", "Thm 19.5.2"],
    "19.5-ex3": ["alternative form", "simple pole"], "19.5-x1": ["Laurent series", "essential"],
    "19.5-x2": ["simple pole"], "19.5-x3": ["Res = 0"], "19.5-x4": ["alternative form", "cot πz"],
    "19.5-ex4": ["residue theorem", "pole of order 2"], "19.5-ex5": ["residue theorem", "alternative form"],
    "19.5-ex6": ["residue theorem", "pole of order 3"], "19.5-ex7": ["residue theorem", "tan z"],
    "19.5-ex8": ["residue theorem", "essential"], "19.5-p18": ["residue theorem", "contour 세 개"],
    "19.5-r2": ["CIF vs residue theorem"],
    "19.6-ex1": ["z = e^{iθ}", "pole of order 2"], "19.6-x1": ["z = e^{iθ}", "∫₀^π"],
    "19.6-ex2": ["CPV", "ML inequality"], "19.6-ex3": ["Thm 19.6.1", "upper half plane"],
    "19.6-ex4": ["Thm 19.6.2", "e^{iz}"], "19.6-ex5": ["indented contour", "Thm 19.6.3"],
    "19.6-x2": ["indented contour", "Thm 19.6.3"],
    "20.3-ex2": ["Thm 20.3.1", "image of circle"], "20.3-ex3": ["matrix method", "adj A"],
    "20.3-ex4": ["cross-ratio", "triples to triples"], "20.3-ex5": ["z_k = ∞", "matrix method"]
  };

  /* ---------- 원본 준비 ---------- */
  var src = $("#src");
  typeset(src);
  var LIB = {}; $$("#src-lib .card").forEach(function (c) { LIB[c.id] = c; });
  var FIGS = $$("#src-figs figure");
  var TOPICS = $$("#src-topics .tp").map(function (a) {
    var t = {
      n: +a.dataset.t, el: a, title: a.dataset.title, ko: a.dataset.ko, pages: a.dataset.pages,
      ex: (a.dataset.ex || "").split(/\s+/).filter(Boolean), items: [], pre: []
    };
    $$(".it", a).forEach(function (it) {
      var f = $(".fig[data-fig]", it);
      if (f && FIGS[+f.dataset.fig]) f.appendChild(FIGS[+f.dataset.fig].cloneNode(true));
      var h = $("h3", it);
      t.items.push({ n: it.dataset.n, sec: it.dataset.sec, p: it.dataset.p, el: it, topic: t,
        title: h.textContent.replace(/\s+/g, " ").trim(), titleHTML: h.innerHTML });
    });
    $$(".pre-list .pu", a).forEach(function (p) { t.pre.push({ c: p.dataset.c, html: p.innerHTML }); });
    return t;
  });
  var ITEMS = []; TOPICS.forEach(function (t) { ITEMS = ITEMS.concat(t.items); });
  var ITEM = {}; ITEMS.forEach(function (i) { ITEM[i.n] = i; });
  var SECPRE = {};
  $$("#src-secs .sx").forEach(function (d) {
    SECPRE[d.dataset.sec] = $$(".pu", d).map(function (p) { return { c: p.dataset.c, html: p.innerHTML }; });
  });
  /* 카드가 쓰이는 주제 */
  var CARDTOP = {};
  TOPICS.forEach(function (t) { t.pre.forEach(function (p) { var a = CARDTOP[p.c] = CARDTOP[p.c] || []; if (a.indexOf(t.n) < 0) a.push(t.n); }); });

  /* 검색용 글 */
  function low(s) { return s.toLowerCase().replace(/\s+/g, " "); }
  ITEMS.forEach(function (i) { i.hay = low(i.n + " " + i.sec + " " + i.topic.title + " " + i.topic.ko + " " + i.el.textContent); });
  var CARDHAY = {};
  Object.keys(LIB).forEach(function (id) {
    var t = LIB[id].textContent + " " + (LIB[id].dataset.k || "");
    TOPICS.forEach(function (tp) { tp.pre.forEach(function (p) { if (p.c === id) t += " " + p.html.replace(/<[^>]+>/g, " "); }); });
    CARDHAY[id] = low(t);
  });

  /* ---------- 상태 ---------- */
  var seen = load("seen", {}), bm = load("bm", {});
  /* 증명 항목(옛 1-2, 7-2, 12-3)을 빼면서 바뀐 번호로 옮김 (한 번만) */
  if (!load("v2", 0)) {
    var MV = { "1-3": "1-2", "1-4": "1-3", "1-5": "1-4", "7-3": "7-2", "7-4": "7-3", "12-4": "12-3", "12-5": "12-4", "12-6": "12-5" };
    var GONE = { "1-2": 1, "7-2": 1, "12-3": 1 };
    var remap = function (o) {
      var n = {};
      Object.keys(o).forEach(function (k) { if (!GONE[k]) n[MV[k] || k] = o[k]; });
      return n;
    };
    seen = remap(seen); bm = remap(bm);
    save("seen", seen); save("bm", bm); save("v2", 1);
  }
  var S = { mode: load("mode", "t"), topic: 1, sec: "18.4", view: "t", flt: "", q: "", exList: [], exI: 0 };
  var mid = $("#mid"), toc = $("#toc"), exBody = $("#exBody"), exCount = $("#exCount"), exDots = $("#exDots");
  var mqWide = window.matchMedia("(min-width: 760px)");

  /* ---------- 가운데: 주제 / 중단원 / 카드 전체 ---------- */
  function itemNode(i, withTopic) {
    var el = i.el.cloneNode(true);
    el.id = "i" + i.n;
    var h = $("h3", el);
    var head = document.createElement("div"); head.className = "ih";
    head.innerHTML = '<span class="n">' + esc(i.n) + '</span>';
    h.parentNode.insertBefore(head, h); head.appendChild(h);
    var meta = document.createElement("div"); meta.className = "im";
    meta.innerHTML = (withTopic ? '<a class="tlink" href="#t' + i.topic.n + '">주제 ' + i.topic.n + ' · ' + esc(i.topic.ko) + '</a>' : "") +
      '<span class="pg">' + (i.p === "교재" ? "교재" : "강의노트 " + esc(i.p)) + '</span>' +
      '<button class="star" type="button" aria-pressed="' + !!bm[i.n] + '" aria-label="' + esc(i.n) + ' 북마크" title="북마크">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg></button>' +
      '<label class="seen"><input type="checkbox"' + (seen[i.n] ? " checked" : "") + '> 봤음</label>';
    head.appendChild(meta);
    el.classList.toggle("done", !!seen[i.n]);
    $(".star", meta).addEventListener("click", function () {
      if (bm[i.n]) delete bm[i.n]; else bm[i.n] = 1;
      save("bm", bm); this.setAttribute("aria-pressed", String(!!bm[i.n])); renderToc();
    });
    $("input", meta).addEventListener("change", function () {
      if (this.checked) seen[i.n] = 1; else delete seen[i.n];
      save("seen", seen); el.classList.toggle("done", this.checked); renderToc();
    });
    return el;
  }
  function cardDetails(cid, lines, chips) {
    var card = LIB[cid]; if (!card) return null;
    var d = document.createElement("details"); d.className = "pq"; d.dataset.c = cid; d.id = "pq-" + cid;
    var sm = document.createElement("summary");
    $$("header > *", card).forEach(function (x) { sm.appendChild(x.cloneNode(true)); });
    d.appendChild(sm);
    var b = document.createElement("div"); b.className = "pqb";
    lines.forEach(function (h) { var u = document.createElement("p"); u.className = "use"; u.innerHTML = "<b>여기서</b>" + h; b.appendChild(u); });
    Array.prototype.forEach.call(card.children, function (x) { if (x.tagName !== "HEADER") b.appendChild(x.cloneNode(true)); });
    if (chips) {
      var tp = CARDTOP[cid] || [];
      var c = document.createElement("p"); c.className = "used";
      c.innerHTML = tp.length ? "쓰이는 주제: " + tp.map(function (n) { return '<a href="#t' + n + '">' + n + " " + esc(TOPICS[n - 1].ko) + "</a>"; }).join("") : "이번 범위 주제와 직접 연결 없음 (배경 개념)";
      b.appendChild(c);
    }
    d.appendChild(b);
    d.addEventListener("toggle", syncAllBtn);
    return d;
  }
  function preBlock(list) {
    var order = [], by = {};
    list.forEach(function (p) { if (!by[p.c]) { by[p.c] = []; order.push(p.c); } by[p.c].push(p.html); });
    var w = document.createElement("section"); w.className = "pres"; w.setAttribute("aria-label", "선수개념");
    w.innerHTML = '<div class="presh"><h3>선수개념 <small>중간범위 17.1–18.3 · ' + order.length + '개</small></h3>' +
      '<button type="button" class="tog" data-all>모두 펼치기</button></div>' +
      '<p class="presn">여기서 쓰이는 중간 개념. 기본은 접혀 있고, 카드를 누르면 펼쳐진다.</p>';
    order.forEach(function (c) { var d = cardDetails(c, by[c]); if (d) w.appendChild(d); });
    return w;
  }
  function navRow(prev, next) {
    var n = document.createElement("nav"); n.className = "tnav"; n.setAttribute("aria-label", "앞뒤 이동");
    n.innerHTML = (prev ? '<a href="' + prev[0] + '">← ' + esc(prev[1]) + '</a>' : "<span></span>") +
      (next ? '<a href="' + next[0] + '">' + esc(next[1]) + ' →</a>' : "<span></span>");
    return n;
  }
  function renderMid() {
    mid.innerHTML = "";
    var wrap = document.createElement("div"); wrap.className = "midin";
    var crumb = "";
    if (S.view === "t") {
      var t = TOPICS[S.topic - 1];
      var secs = []; t.items.forEach(function (i) { if (i.sec && secs.indexOf(i.sec) < 0 && /^\d/.test(i.sec)) secs.push(i.sec); });
      wrap.innerHTML = '<header class="th"><p class="kick">주제 ' + t.n + ' / ' + TOPICS.length + ' · ' + secs.map(function (s) { return '<a href="#' + fid(s) + '">' + s + '</a>'; }).join(" ") + ' · 강의노트 ' + esc(t.pages) + '</p>' +
        '<h2><span class="tn">' + t.n + '</span>' + esc(t.ko) + '</h2><p class="en">' + esc(t.title) + '</p></header>';
      t.items.forEach(function (i) { wrap.appendChild(itemNode(i, false)); });
      wrap.appendChild(preBlock(t.pre));
      var p = TOPICS[t.n - 2], n = TOPICS[t.n];
      wrap.appendChild(navRow(p && ["#t" + p.n, p.n + " " + p.ko], n && ["#t" + n.n, n.n + " " + n.ko]));
      crumb = t.n + " · " + t.ko;
    } else if (S.view === "s") {
      var si = secInfo(S.sec), its = ITEMS.filter(function (i) { return i.sec === S.sec; });
      var tps = []; its.forEach(function (i) { if (tps.indexOf(i.topic.n) < 0) tps.push(i.topic.n); });
      wrap.innerHTML = '<header class="th"><p class="kick">중단원 · ' + esc(CH[si[3]]) + ' · 주제 ' + tps.map(function (n) { return '<a href="#t' + n + '">' + n + '</a>'; }).join(" ") + '</p>' +
        '<h2><span class="tn">' + si[0] + '</span>' + esc(si[2]) + '</h2><p class="en">' + esc(si[1]) + '</p></header>';
      its.forEach(function (i) { wrap.appendChild(itemNode(i, true)); });
      wrap.appendChild(preBlock(SECPRE[S.sec] || []));
      var k = SECS.indexOf(si), ps = SECS[k - 1], ns = SECS[k + 1];
      wrap.appendChild(navRow(ps && ["#" + fid(ps[0]), ps[0] + " " + ps[2]], ns && ["#" + fid(ns[0]), ns[0] + " " + ns[2]]));
      crumb = si[0] + " · " + si[2];
    } else {
      wrap.innerHTML = '<header class="th"><p class="kick">선수개념</p><h2>중간범위 개념 카드 전체</h2><p class="en">17.1–18.3 · 중간 단원 순서</p></header>';
      $$("#src-memo .mr").forEach(function (r) {
        var g = document.createElement("section"); g.className = "pres";
        g.innerHTML = '<div class="presh"><h3>' + esc($("b", r).textContent) + '</h3></div>';
        $$(".mc", r).forEach(function (b) { var d = cardDetails(b.dataset.c, [], true); if (d) g.appendChild(d); });
        wrap.appendChild(g);
      });
      var sk = $("#src-memo .skip"); if (sk) wrap.appendChild(sk.cloneNode(true));
      wrap.querySelector(".presh").insertAdjacentHTML("beforeend", '<button type="button" class="tog" data-all>모두 펼치기</button>');
      crumb = "선수개념 카드 전체";
    }
    var foot = $("#src-foot"); if (foot) wrap.appendChild(foot.cloneNode(true));
    mid.appendChild(wrap);
    $$("[data-all]", mid).forEach(function (b) { b.addEventListener("click", toggleAll); });
    $("#crumb").textContent = crumb;
    document.title = crumb + " · 공업수학 기말 개념정리";
    syncAllBtn(); syncEgBtn();
    $$("details.eg", mid).forEach(function (d) { d.addEventListener("toggle", function () { syncEgBtn(); if (d.open) fit(d); }); });
    fit(mid);
  }
  function toggleAll() {
    var ds = $$("details.pq", mid), open = ds.some(function (d) { return !d.open; });
    ds.forEach(function (d) { d.open = open; });
    syncAllBtn();
  }
  function toggleEg() {
    var ds = $$("details.eg", mid), open = ds.some(function (d) { return !d.open; });
    ds.forEach(function (d) { d.open = open; });
    syncEgBtn();
  }
  function syncEgBtn() {
    var ds = $$("details.eg", mid), anyClosed = ds.some(function (d) { return !d.open; });
    var hb = $("#egBtn"); hb.innerHTML = "예 <span class=\"lg\">모두 </span>" + (anyClosed ? "펼치기" : "접기");
    hb.setAttribute("aria-pressed", String(ds.length > 0 && !anyClosed)); hb.disabled = !ds.length;
  }
  function syncAllBtn() {
    var ds = $$("details.pq", mid), anyClosed = ds.some(function (d) { return !d.open; });
    var hb = $("#allBtn"); hb.innerHTML = "선수개념 <span class=\"lg\">모두 </span>" + (anyClosed ? "펼치기" : "접기"); hb.setAttribute("aria-pressed", String(!anyClosed)); hb.disabled = !ds.length;
    $$("[data-all]", mid).forEach(function (b) { b.textContent = anyClosed ? "모두 펼치기" : "모두 접기"; });
  }

  /* ---------- 왼쪽 목록 ---------- */
  function match(i) {
    if (S.flt === "bm" && !bm[i.n]) return false;
    if (S.flt === "todo" && seen[i.n]) return false;
    if (S.q) { var ws = S.q.split(" "); for (var k = 0; k < ws.length; k++) if (i.hay.indexOf(ws[k]) < 0) return false; }
    return true;
  }
  function itemLink(i) {
    return '<a class="ti' + (seen[i.n] ? " ok" : "") + '" href="#i' + i.n + '"><span class="tin">' + esc(i.n) + '</span><span class="til">' + i.titleHTML + '</span>' +
      (bm[i.n] ? '<span class="tib" aria-label="북마크">★</span>' : "") + (seen[i.n] ? '<span class="tik" aria-label="봤음">✓</span>' : "") + '</a>';
  }
  function renderToc() {
    var filtering = !!(S.flt || S.q), h = "", any = false;
    var total = ITEMS.length, done = ITEMS.filter(function (i) { return seen[i.n]; }).length;
    $("#prog").innerHTML = '봤음 <b>' + done + '</b> / ' + total + '<span class="bar"><i style="width:' + (100 * done / total).toFixed(1) + '%"></i></span>';
    if (S.mode === "t") {
      TOPICS.forEach(function (t) {
        var its = t.items.filter(match), d = t.items.filter(function (i) { return seen[i.n]; }).length;
        if (filtering && !its.length) return;
        any = true;
        var cur = S.view === "t" && S.topic === t.n;
        h += '<div class="tg' + (cur ? " cur" : "") + '"><a class="tt" href="#t' + t.n + '"' + (cur ? ' aria-current="page"' : "") + '><span class="tn">' + t.n + '</span><span class="tl">' + esc(t.ko) + '<small>' + esc(t.title) + '</small></span><span class="tc' + (d === t.items.length ? " full" : "") + '">' + d + '/' + t.items.length + '</span></a>';
        if (cur || filtering) h += '<div class="tis">' + its.map(itemLink).join("") + '</div>';
        h += '</div>';
      });
    } else {
      var lastCh = "";
      SECS.forEach(function (s) {
        var all = ITEMS.filter(function (i) { return i.sec === s[0]; }), its = all.filter(match);
        if (filtering && !its.length) return;
        any = true;
        if (s[3] !== lastCh) { h += '<p class="ch">' + esc(CH[s[3]]) + '</p>'; lastCh = s[3]; }
        var d = all.filter(function (i) { return seen[i.n]; }).length, cur = S.view === "s" && S.sec === s[0];
        h += '<div class="tg' + (cur ? " cur" : "") + '"><a class="tt" href="#' + fid(s[0]) + '"' + (cur ? ' aria-current="page"' : "") + '><span class="tn sn">' + s[0] + '</span><span class="tl">' + esc(s[2]) + '<small>' + esc(s[1]) + '</small></span><span class="tc' + (all.length && d === all.length ? " full" : "") + '">' + d + '/' + all.length + '</span></a>';
        if (cur || filtering) h += '<div class="tis">' + its.map(itemLink).join("") + '</div>';
        h += '</div>';
      });
    }
    if (S.q) {
      var cs = Object.keys(LIB).filter(function (id) { var ws = S.q.split(" "); for (var k = 0; k < ws.length; k++) if (CARDHAY[id].indexOf(ws[k]) < 0) return false; return true; });
      if (cs.length) {
        any = true;
        h += '<p class="ch">선수개념 카드</p><div class="tis">' + cs.map(function (id) {
          var c = LIB[id]; return '<a class="ti" href="#' + id + '"><span class="tin">' + esc($(".no", c).textContent) + '</span><span class="til">' + $("h3", c).innerHTML + '</span></a>';
        }).join("") + '</div>';
      }
    }
    if (!any) h = '<p class="none">' + (S.flt === "bm" && !S.q ? "북마크한 항목이 없어요. 항목 오른쪽 위 ★로 표시합니다." : S.flt === "todo" && !S.q ? "모두 봤어요." : "결과 없음. 다른 말(예: pole, residue, 19.5, LFT)로 찾아보세요.") + '</p>';
    toc.innerHTML = h;
    $$("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === S.mode)); });
    $$("[data-flt]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.flt === S.flt)); });
    var c = $(".tg.cur", toc); if (c && !filtering) { var r = c.getBoundingClientRect(), rr = toc.getBoundingClientRect(); if (r.top < rr.top || r.bottom > rr.bottom) c.scrollIntoView({ block: "nearest" }); }
  }

  /* ---------- 오른쪽: 강의노트 예제 ---------- */
  function exListFor() {
    if (S.view === "t") return TOPICS[S.topic - 1].ex.filter(function (id) { return EM.problems[id]; });
    if (S.view === "s") {
      var sec = (EM.sections || []).filter(function (s) { return s.id === S.sec; })[0];
      return sec ? sec.nums.map(function (n) { return S.sec + "-" + n; }).filter(function (id) { return EM.problems[id]; }) : [];
    }
    return [];
  }
  function exLabel(id) {
    var sid = id.split("-")[0], n = id.slice(sid.length + 1), sec = (EM.sections || []).filter(function (s) { return s.id === sid; })[0];
    return (sec && sec.labels && sec.labels[n]) || n;
  }
  function renderEx() {
    var L = S.exList, i = S.exI;
    $("#exPrev").disabled = i <= 0; $("#exNext").disabled = i >= L.length - 1;
    $("#exPrev").hidden = $("#exNext").hidden = L.length < 2;
    exCount.textContent = L.length ? (i + 1) + " / " + L.length : "";
    exDots.innerHTML = L.length > 1 ? L.map(function (id, k) {
      return '<button type="button" data-k="' + k + '" aria-current="' + (k === i) + '" title="' + esc(id.split("-")[0] + " " + exLabel(id)) + '">' + (k + 1) + '</button>';
    }).join("") : "";
    if (!L.length) {
      exBody.innerHTML = '<div class="exnone"><p><b>강의노트 예제 없음</b></p><p>' + (S.view === "a" ? "주제나 중단원을 고르면 그 범위의 강의노트 예제가 여기에 나옵니다." : "이 범위(20.1·20.2)는 강의노트에 예제 쪽이 없습니다.") + '</p></div>';
      return;
    }
    var id = L[i], p = EM.problems[id], sid = id.split("-")[0];
    var tags = (EXTAG[id] || []).map(function (t) { return '<span class="ht">#' + esc(t) + '</span>'; }).join("") +
      (p.tags || []).map(function (t) { return '<button type="button" class="ht pre" data-c="' + esc(t[1]) + '" title="선수개념 카드 열기">#' + esc(t[0]) + '</button>'; }).join("");
    var imgs = (p.imgs || []).map(function (m, k) {
      return '<figure class="nimg"><img src="' + m.src + '" width="' + m.w + '" height="' + m.h + '" loading="' + (k ? "lazy" : "eager") + '" decoding="async" alt="강의노트 #' + m.page + ' 손필기 문제와 풀이"><figcaption>강의노트 #' + m.page + (p.imgs.length > 1 ? " (" + (k + 1) + "/" + p.imgs.length + ")" : "") + '</figcaption></figure>';
    }).join("");
    exBody.innerHTML = '<article class="exc"><header><p class="exk">' + esc(sid) + ' · ' + esc(exLabel(id)) + '</p><h3>' + esc(p.head || exLabel(id)) + '</h3>' +
      '<p class="exp">강의노트 ' + esc((p.notes || []).join(", ")) + '</p></header>' +
      '<div class="hts">' + tags + '</div>' + imgs +
      (p.answer ? '<div class="ans"><span class="k">답</span><span>' + p.answer + '</span></div>' : "") +
      '<p class="exa"><a href="Code_examples.html#' + encodeURIComponent(id) + '">예제 화면에서 풀기 (메모·풀었음·설명 포함)</a></p></article>';
    typeset(exBody); fit(exBody);
    $("#exp").scrollTop = 0;
  }
  function exGo(d) {
    var k = S.exI + d; if (k < 0 || k >= S.exList.length) return;
    S.exI = k; renderEx();
    if (!mqWide.matches) $("#exp").scrollIntoView({ block: "start" });
  }

  /* ---------- 이동 ---------- */
  function setView(v, key, keepEx) {
    var changed = v !== S.view || (v === "t" && key !== S.topic) || (v === "s" && key !== S.sec);
    S.view = v;
    if (v === "t") S.topic = key; else if (v === "s") S.sec = key;
    if (v === "t" || v === "s") { S.mode = v; save("mode", v); }
    if (changed || !mid.firstChild) {
      renderMid();
      S.exList = exListFor(); S.exI = 0; renderEx();
      if (mqWide.matches) mid.scrollTop = 0; else window.scrollTo(0, 0);
    }
    renderToc();
    closeDrawer();
  }
  function flash(el) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function openCard(cid) {
    var d = document.getElementById("pq-" + cid);
    if (!d) {
      var tp = CARDTOP[cid];
      if (S.view === "t" && tp && tp.length) setView("t", tp[0]);
      else if (tp && tp.length && S.view !== "s") setView("t", tp[0]);
      else if (S.view === "s" && (SECPRE[S.sec] || []).some(function (p) { return p.c === cid; })) { }
      else if (tp && tp.length) setView("t", tp[0]);
      else setView("a");
      d = document.getElementById("pq-" + cid);
    }
    if (!d) return;
    d.open = true; syncAllBtn();
    d.scrollIntoView({ block: "start", behavior: "smooth" }); flash(d); fit(d);
  }
  function route() {
    var h = decodeURIComponent(location.hash.slice(1)), m;
    if ((m = /^t(\d+)$/.exec(h)) && TOPICS[+m[1] - 1]) return setView("t", +m[1]);
    if ((m = /^f(\d\d)(\d)$/.exec(h)) && secInfo(m[1] + "." + m[2])) return setView("s", m[1] + "." + m[2]);
    if ((m = /^i(\d+-\d+)$/.exec(h)) && ITEM[m[1]]) {
      var it = ITEM[m[1]];
      if (S.mode === "s") setView("s", it.sec); else setView("t", it.topic.n);
      var el = document.getElementById("i" + it.n);
      if (el) { el.scrollIntoView({ block: "start", behavior: "smooth" }); flash(el); }
      return;
    }
    if (/^c-[a-z]+$/.test(h) && LIB[h]) { if (!mid.firstChild) setView(S.mode === "s" ? "s" : "t", S.mode === "s" ? S.sec : S.topic); return openCard(h); }
    if (h === "all") return setView("a");
    setView(S.mode === "s" ? "s" : "t", S.mode === "s" ? S.sec : S.topic);
  }
  function go(h) { if (location.hash === h) route(); else location.hash = h; }

  /* ---------- 서랍 (좁은 화면) ---------- */
  var body = document.body, menuBtn = $("#menuBtn");
  function closeDrawer() { body.classList.remove("drawer"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function () {
    var o = !body.classList.contains("drawer"); body.classList.toggle("drawer", o); menuBtn.setAttribute("aria-expanded", String(o));
    if (o) $("#q").focus({ preventScroll: true });
  });
  $("#scrim").addEventListener("click", closeDrawer);

  /* ---------- 이벤트 ---------- */
  window.addEventListener("hashchange", route);
  $$("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      var m = b.dataset.mode;
      if (m === "t") go("#t" + (S.view === "s" ? (ITEMS.filter(function (i) { return i.sec === S.sec; })[0] || ITEMS[0]).topic.n : S.topic));
      else go("#" + fid(S.view === "t" ? (TOPICS[S.topic - 1].items[0].sec) : S.sec));
    });
  });
  $$("[data-flt]").forEach(function (b) { b.addEventListener("click", function () { S.flt = b.dataset.flt; renderToc(); }); });
  var qi = $("#q");
  qi.addEventListener("input", function () { S.q = low(qi.value.trim()); renderToc(); });
  qi.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { qi.value = ""; S.q = ""; renderToc(); qi.blur(); }
    if (e.key === "Enter") { var a = $("a.ti, a.tt", toc); if (a) a.click(); }
  });
  toc.addEventListener("click", function (e) {
    var a = e.target.closest("a"); if (!a) return;
    if (a.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
  });
  $("#allBtn").addEventListener("click", toggleAll);
  $("#egBtn").addEventListener("click", toggleEg);
  $("#exPrev").addEventListener("click", function () { exGo(-1); });
  $("#exNext").addEventListener("click", function () { exGo(1); });
  exDots.addEventListener("click", function (e) { var b = e.target.closest("button[data-k]"); if (b) { S.exI = +b.dataset.k; renderEx(); } });
  exBody.addEventListener("click", function (e) { var b = e.target.closest(".ht.pre"); if (b) openCard(b.dataset.c); });
  mid.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    if (a.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target; if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    if (e.key === "ArrowRight") { exGo(1); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { exGo(-1); e.preventDefault(); }
    else if (e.key === "j" || e.key === "k" || e.key === "J" || e.key === "K") {
      var d = /j/i.test(e.key) ? 1 : -1;
      if (S.view === "t") { var n = S.topic + d; if (TOPICS[n - 1]) go("#t" + n); }
      else if (S.view === "s") { var k = SECS.indexOf(secInfo(S.sec)) + d; if (SECS[k]) go("#" + fid(SECS[k][0])); }
    }
    else if (e.key === "/") { e.preventDefault(); if (!window.matchMedia("(min-width: 1100px)").matches) { body.classList.add("drawer"); menuBtn.setAttribute("aria-expanded", "true"); } qi.focus(); }
    else if (e.key === "p" || e.key === "P") toggleAll();
    else if (e.key === "e" || e.key === "E") toggleEg();
  });
  mqWide.addEventListener && mqWide.addEventListener("change", function (e) { if (e.matches) window.scrollTo(0, 0); fit(mid); fit(exBody); });

  route();
})();
