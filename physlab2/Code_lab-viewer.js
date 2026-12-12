/* 일반물리실험2 기말 대비 화면 (Claude Code 작성). calculus2/Code_c2-viewer.js 를 바탕으로 고친 것.
 * 항목(실험별 개요·장비·방법·주의·예습·점검) 하나씩 보기. 가로 화면은 책처럼 왼쪽 글·오른쪽 사진을 한 화면에,
 * 세로 화면은 사진을 오른쪽/아래 중 더 크게 보이는 쪽.
 * 퀴즈 답은 가려 두고 Space 로 보기. 검색, 북마크, 메모(이 기기 localStorage), ⌥ 꾹 단축키 표시, ? 도움말.
 * 데이터: window.LAB (Code_lab-data.js) */
(function () {
  "use strict";
  var KEY = "physlab2-final:";
  function load(k, d) { try { var v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* 사생활 보호 모드 등 */ } }

  var S = { bm: load("bm", {}), memo: load("memo", {}), filter: "all", q: "" };
  var $ = function (id) { return document.getElementById(id); };
  var body = document.body, page = $("page"), main = $("main");
  var mqWide = window.matchMedia("(min-width: 760px)");
  var mqDock = window.matchMedia("(min-width: 1200px)");
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  var ALT = isMac ? "⌥" : "Alt";

  /* 항목 목록: id = "실험번호-순번" */
  var order = [], IT = {}, secOf = {};
  function strip(h) { return String(h || "").replace(/<[^>]+>/g, " ").replace(/\$+/g, " ").replace(/\\[a-z]+/gi, " "); }
  LAB.secs.forEach(function (s) {
    s.items.forEach(function (it, i) {
      var id = s.id + "-" + (i + 1);
      it.id = id;
      it.text = (s.t + " " + it.b + " " + it.t + " " + strip(it.h) + " " +
        (it.f || []).map(function (f) { return f[1]; }).join(" ") + " " +
        (it.q || []).map(function (q) { return strip(q[0]) + " " + strip(q[1]); }).join(" ")).toLowerCase();
      IT[id] = it; secOf[id] = s; order.push(id);
    });
  });

  var cur = null, revealed = false;
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function isQuiz() { return IT[cur] && IT[cur].kind === "quiz"; }

  /* ---------- 본문 ---------- */
  function figHTML(f) {
    var d = LAB.dims[f[0]] || [800, 600];
    return '<figure class="ph"><img src="img/' + f[0] + '.webp" width="' + d[0] + '" height="' + d[1] + '" alt="' + esc(strip(f[1])) + '" data-n="' + f[0] + '" loading="lazy" decoding="async">' +
      '<figcaption>' + f[1] + '</figcaption></figure>';
  }
  function render() {
    var it = IT[cur], s = secOf[cur], html = '<div class="col">';
    html += '<div class="qhead"><span class="secno">' + s.id + '</span><span class="sectitle">' + esc(s.t) + '</span><span class="sub">' + esc(s.sub || "") + '</span></div>';
    html += '<h2 class="ititle">' + esc(it.t) + '</h2>';
    html += '<div class="txt">' + (it.h || "");
    if (it.kind === "quiz") {
      html += '<div class="qtools"><button id="allQ" type="button">답 모두 보기<span class="kh">Space</span></button><span>답 칸을 눌러 하나씩 볼 수도 있습니다.</span></div><ol class="quiz">';
      it.q.forEach(function (q, i) {
        html += '<li><div class="qq">' + q[0] + '</div><div class="qa hid" data-i="' + i + '" role="button" tabindex="0" aria-label="답 보기"><div class="in">' + q[1] + '</div></div></li>';
      });
      html += '</ol>';
    }
    html += '</div></div>';
    if (it.f && it.f.length) html += '<div class="figs">' + it.f.map(figHTML).join("") + '</div>';
    html += '<div class="memo"><label for="memoBox">메모 <small>이 기기에만 저장</small></label><span class="kh">M</span>' +
      '<textarea id="memoBox" rows="3" placeholder="헷갈린 점, 외울 것…">' + esc(S.memo[cur] || "") + '</textarea></div>';
    if (it.f && it.f.length) html += '<p class="credit">사진: 『일반물리실험(2)』 남형주, 북스힐 (교재 스캔)</p>';
    page.innerHTML = html;
    window.typeset(page);
    layout();
    var box = $("memoBox"), t, k = cur;  /* k: 이 메모가 속한 항목(저장 대기 중 항목을 넘겨도 원래 항목에 저장) */
    box.addEventListener("input", function () {
      if (box.value.trim()) S.memo[k] = box.value; else delete S.memo[k];
      clearTimeout(t);
      t = setTimeout(function () { save("memo", S.memo); renderList(); }, 300);
    });
    var aq = $("allQ"); if (aq) aq.addEventListener("click", function () { setReveal(!revealed); });
    syncReveal();
  }

  /* ---------- 배치 ----------
   * 가로 화면(넓고 가로가 더 긴 창): 책처럼 펼친 배치. 왼쪽 쪽 = 글(+메모), 오른쪽 쪽 = 사진.
   *   한 화면 안에 다 들어오게 글 칸 폭과 사진 크기를 고르고, 그래도 글이 넘치면 글 칸만 따로 스크롤.
   *   사진이 없는 항목은 글을 한 단으로 두되, 넘치면 두 단(책 양쪽)으로 나눈다.
   * 세로 화면(아이패드 세로)·좁은 화면(폰): 원래 배치(placeFigs). */
  var mqLand = window.matchMedia("(orientation: landscape)");
  var GAP = 28, FGAP = 12;
  var KS = [1, 0.94, 0.88];   /* 글자 크기 배율 후보 (16px → 15px → 14px 정도) */
  function bookOK() { return mqWide.matches && mqLand.matches && main.clientHeight >= 420; }
  function inBook() { return page.classList.contains("book"); }
  function scroller() { return inBook() ? page.querySelector(".col") : main; }
  function px(v) { return parseFloat(v) || 0; }

  function layout() {
    if (!IT[cur]) return;
    var col = page.querySelector(".col"), figs = page.querySelector(".figs"),
        memo = page.querySelector(".memo"), credit = page.querySelector(".credit");
    if (!col || !memo) return;
    /* 원래 상태로: 글, 사진, 메모, 출처 순서 */
    page.classList.remove("side", "book", "solo", "two");
    main.classList.remove("bookmode");
    page.style.removeProperty("--figw"); page.style.removeProperty("--tw");
    if (figs) {
      Array.prototype.forEach.call(figs.querySelectorAll(".ph"), function (f) { f.style.width = ""; figs.appendChild(f); });
      Array.prototype.forEach.call(figs.querySelectorAll(".frow"), function (r) { r.remove(); });
    }
    page.appendChild(memo);
    if (credit) page.appendChild(credit);
    col.style.removeProperty("--k");
    Array.prototype.forEach.call(page.querySelectorAll(".ph img"), function (im) { im.style.width = ""; });
    if (bookOK()) book(col, figs, memo, credit); else placeFigs();
  }

  function book(col, figs, memo, credit) {
    main.classList.add("bookmode");
    page.classList.add("book");
    col.appendChild(memo);
    var cs = getComputedStyle(page);
    var W = page.clientWidth - px(cs.paddingLeft) - px(cs.paddingRight);
    var H = page.clientHeight - px(cs.paddingTop) - px(cs.paddingBottom);
    function over() { return col.scrollHeight > col.clientHeight + 1; }

    function setK(k) { col.style.setProperty("--k", k); }
    if (!figs) {
      /* 한 단 → 두 단 → 두 단 + 글자 조금 작게. 그래도 넘치면 원래(한 단, 글 칸 스크롤) */
      /* 메모까지 → 메모는 아래로 밀려도 글만이라도, 순서로 시도 */
      page.classList.add("solo");
      var memoH = memo.offsetHeight + px(getComputedStyle(memo).marginTop);
      var tries = [over, function () { return col.scrollHeight - memoH > col.clientHeight + 1; }];
      for (var t = 0; t < tries.length; t++) {
        page.classList.remove("two"); setK(1);
        if (!tries[t]()) return;
        if (W < 880) continue;
        page.classList.add("two");
        for (var a = 0; a < KS.length; a++) { setK(KS[a]); if (!tries[t]()) return; }
      }
      setK(1); page.classList.remove("two");
      return;
    }

    if (credit) figs.appendChild(credit);
    var ph = Array.prototype.slice.call(figs.querySelectorAll(".ph"));
    var F = ph.map(function (f, i) {
      var d = LAB.dims[IT[cur].f[i][0]] || [800, 600];
      return { w: d[0], h: d[1], cap: (f.querySelector("figcaption").textContent || "").length };
    });
    var creditH = credit ? credit.offsetHeight + 4 : 0;

    /* 글 칸 폭 후보마다: 글이 들어가는지(메모 포함/제외). 어느 폭에도 안 들어가면 글자를 조금 줄여 다시 */
    var cands = [], maxTw = Math.min(W * 0.62, W - 300);
    for (var tw = 320; tw <= maxTw; tw += 30) cands.push(Math.round(tw));
    if (!cands.length) cands.push(Math.round(W * 0.5));
    var res, pool = [], k = 1;
    for (var a = 0; a < KS.length && !pool.length; a++) {
      k = KS[a]; setK(k);
      res = cands.map(function (tw) {
        page.style.setProperty("--tw", tw + "px");
        var all = !over();
        memo.style.display = "none";
        var txt = all || !over();
        memo.style.display = "";
        return { tw: tw, all: all, txt: txt, fl: figLayout(F, W - tw - GAP, H - creditH) };
      });
      pool = res.filter(function (r) { return r.all; });
      if (!pool.length) pool = res.filter(function (r) { return r.txt; });
    }
    if (!pool.length) setK(1);
    var best;
    if (pool.length) {
      var top = Math.max.apply(null, pool.map(function (r) { return r.fl.area; }));
      /* 사진 크기가 거의 같으면 글 칸을 넓게(읽기 편하게) */
      pool.forEach(function (r) { if (r.fl.area >= top * 0.95 && (!best || r.tw > best.tw)) best = r; });
    } else {
      /* 글이 어느 폭에도 안 들어감: 원래 글자 크기로, 사진이 크게 줄지 않는 한 글 칸을 넓게(스크롤 줄이기) */
      var mid = W * 0.5, m0;
      res.forEach(function (r) { if (!m0 || Math.abs(r.tw - mid) < Math.abs(m0.tw - mid)) m0 = r; });
      res.forEach(function (r) { if (r.fl.area >= m0.fl.area * 0.85 && (!best || r.tw > best.tw)) best = r; });
    }
    page.style.setProperty("--tw", best.tw + "px");
    applyFigs(figs, ph, best.fl);
    /* 사진 설명 줄 수 어림이 틀려 넘치면 사진을 조금씩 줄인다 */
    for (var k = 0; k < 3; k++) {
      var used = figs.scrollHeight, avail = figs.clientHeight;
      if (used <= avail + 1) break;
      var imgH = best.fl.rows.reduce(function (a, r) { return a + r.h; }, 0);
      var s = Math.max(0.5, (imgH - (used - avail) - 2) / imgH);
      best.fl = scaleLayout(best.fl, s);
      applyFigs(figs, ph, best.fl);
    }
  }

  /* 사진 배치: 사진을 순서대로 몇 줄로 나눌지 모든 경우를 보고, 칸(Wf×Hf) 안에서 사진이 고르게 크게 나오는 것을 고른다.
   * 한 줄의 사진은 높이를 같게 맞춘다. 원래 크기의 1.5배보다 키우지 않는다. */
  function capH(chars, w) { return Math.ceil(chars * 12.5 / Math.max(80, w)) * 19 + 4; }
  function figLayout(F, Wf, Hf) {
    var n = F.length, best = null;
    for (var mask = 0; mask < (1 << (n - 1)); mask++) {
      var rows = [], r = [0];
      for (var i = 1; i < n; i++) { if (mask & (1 << (i - 1))) { rows.push(r); r = [i]; } else r.push(i); }
      rows.push(r);
      var L = rows.map(function (idx) {
        var A = idx.reduce(function (a, j) { return a + F[j].w / F[j].h; }, 0);
        var h = (Wf - FGAP * (idx.length - 1)) / A;
        idx.forEach(function (j) { h = Math.min(h, F[j].h * 1.5); });
        return { idx: idx, h: h };
      });
      var lay = { rows: L, F: F };
      lay = fitH(lay, Hf);
      if (!best || lay.area > best.area) best = lay;
    }
    return best;
  }
  function measure(lay) {
    var area = 0, tot = 0;
    lay.rows.forEach(function (row) {
      var c = 0;
      row.idx.forEach(function (j) {
        var w = row.h * lay.F[j].w / lay.F[j].h;
        area += Math.log(Math.max(1, w * row.h));
        c = Math.max(c, capH(lay.F[j].cap, w));
      });
      row.c = c;
      tot += row.h + c;
    });
    tot += FGAP * (lay.rows.length - 1);
    /* 넓이의 기하평균 × 개수: 한 장만 크고 나머지가 작아지는 배치보다 고르게 큰 배치를 고른다 */
    area = lay.F.length * Math.exp(area / lay.F.length);
    lay.area = area; lay.tot = tot;
    return lay;
  }
  function scaleLayout(lay, s) {
    return measure({ F: lay.F, rows: lay.rows.map(function (r) { return { idx: r.idx, h: r.h * s }; }) });
  }
  function fitH(lay, Hf) {
    measure(lay);
    for (var k = 0; k < 4 && lay.tot > Hf; k++) {
      var imgH = lay.rows.reduce(function (a, r) { return a + r.h; }, 0);
      var room = Hf - (lay.tot - imgH);
      lay = scaleLayout(lay, Math.max(0.05, room / imgH));
    }
    return lay;
  }
  function applyFigs(figs, ph, lay) {
    var credit = figs.querySelector(".credit");
    Array.prototype.forEach.call(figs.querySelectorAll(".frow"), function (r) { r.remove(); });
    lay.rows.forEach(function (row) {
      var div = document.createElement("div");
      div.className = "frow";
      row.idx.forEach(function (j) {
        ph[j].style.width = Math.floor(row.h * lay.F[j].w / lay.F[j].h) + "px";
        div.appendChild(ph[j]);
      });
      figs.insertBefore(div, credit);
    });
  }

  /* 세로 화면용(원래 배치): 넓은 화면에서 오른쪽(글 옆)과 아래 중 사진이 더 크게 보이는 쪽.
   * 비슷하면 오른쪽(글과 사진을 한 화면에서 같이 보도록). */
  function placeFigs() {
    var it = IT[cur], imgs = page.querySelectorAll(".ph img");
    if (!imgs.length || !mqWide.matches) return;
    var cs = getComputedStyle(page);
    var W = page.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var H = main.clientHeight - 40;
    var dims = it.f.map(function (f) { return LAB.dims[f[0]] || [800, 600]; });
    function sizes(colW) {
      var area = 0, ws = dims.map(function (d) {
        var w = Math.min(colW, d[0] * 1.5, H * 0.88 * d[0] / d[1]);
        area += w * w * d[1] / d[0];
        return Math.floor(w);
      });
      return { area: area, ws: ws };
    }
    var below = sizes(W), best = null, bestW = 0;
    [0.4, 0.46, 0.52, 0.58, 0.64].forEach(function (t) {
      var wf = Math.round(W * t);
      if (W - wf - 28 < 340) return;
      var r = sizes(wf);
      if (!best || r.area > best.area * 1.02) { best = r; bestW = wf; }
    });
    var use = below;
    if (best && best.area >= below.area * 0.8) {
      use = best;
      page.classList.add("side");
      page.style.setProperty("--figw", bestW + "px");
    }
    Array.prototype.forEach.call(imgs, function (im, i) { im.style.width = use.ws[i] + "px"; });
  }

  /* ---------- 퀴즈 답 ---------- */
  function syncReveal() {
    var q = isQuiz();
    var rb = $("revealBtn");
    rb.disabled = !q;
    rb.textContent = q ? (revealed ? "답 가리기" : "답 보기") : "답 없음";
    var aq = $("allQ");
    if (aq) aq.firstChild.textContent = revealed ? "답 모두 가리기" : "답 모두 보기";
    Array.prototype.forEach.call(page.querySelectorAll(".qa"), function (a) {
      a.classList.toggle("hid", !revealed);
      a.setAttribute("aria-label", revealed ? "답" : "답 보기");
    });
    if (revealed && window.fitMath) window.fitMath(page);
  }
  function setReveal(v) {
    if (!isQuiz()) { toast("이 항목에는 가린 답이 없습니다"); return; }
    revealed = v; syncReveal();
  }

  /* ---------- 머리줄 ---------- */
  function renderTop() {
    var s = secOf[cur], it = IT[cur];
    $("crumb").textContent = s.id + ". " + s.t + " · " + it.b;
    $("bmBtn").setAttribute("aria-pressed", String(!!S.bm[cur]));
    $("bmBtn").classList.toggle("on", !!S.bm[cur]);
    var i = order.indexOf(cur);
    $("prevBtn").disabled = i <= 0;
    $("nextBtn").disabled = i >= order.length - 1;
    document.title = s.id + " " + it.b + " · 일반물리실험2";
  }

  /* ---------- 목록 ---------- */
  function matches(id) {
    var it = IT[id];
    if (S.filter === "bm" && !S.bm[id]) return false;
    if (S.filter === "memo" && !S.memo[id]) return false;
    if (S.q) {
      var terms = S.q.split(/\s+/);
      for (var i = 0; i < terms.length; i++) if (it.text.indexOf(terms[i]) < 0 && (S.memo[id] || "").toLowerCase().indexOf(terms[i]) < 0) return false;
    }
    return true;
  }
  function renderList() {
    var html = "", any = false;
    LAB.secs.forEach(function (s) {
      var items = s.items.filter(function (it) { return matches(it.id); });
      if (!items.length) return;
      any = true;
      html += '<div class="sec"><h3><span class="no">' + s.id + '</span><span class="t">' + esc(s.t) + '</span></h3><div class="nums">';
      items.forEach(function (it) {
        var id = it.id;
        var cls = [id === cur ? "cur" : "", it.kind === "quiz" ? "quiz" : "", S.bm[id] ? "bm" : "", S.memo[id] ? "hasmemo" : ""].join(" ").trim();
        html += '<button data-go="' + id + '" class="' + cls + '"' + (id === cur ? ' aria-current="true"' : '') + ' title="' + esc(it.t) + '"' +
          ' aria-label="' + esc(s.id + ". " + s.t + " " + it.b + (S.bm[id] ? ", 북마크" : "") + (S.memo[id] ? ", 메모 있음" : "")) + '">' + esc(it.b) + '</button>';
      });
      html += '</div></div>';
    });
    if (!any) html = '<p class="empty">' + (S.q ? "찾는 말이 들어간 항목이 없습니다." : ({ bm: "북마크한 항목이 없습니다. 위쪽 별을 누르면 여기에 모입니다.", memo: "메모를 남긴 항목이 없습니다." }[S.filter])) + '</p>';
    $("list").innerHTML = html;
    Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === S.filter));
    });
  }
  function drawerOpen() { return body.classList.contains("drawer-open"); }
  function listVisible() { return mqDock.matches || drawerOpen(); }
  function openDrawer(open) {
    if (mqDock.matches) return;
    body.classList.toggle("drawer-open", open);
    $("scrim").hidden = !open;
    $("menuBtn").setAttribute("aria-expanded", String(open));
    if (open && window.ListNav) setTimeout(ListNav.reveal, 0);
  }

  /* ---------- 이동 ---------- */
  function go(id) {
    id = String(id);
    if (!IT[id]) return;
    cur = id; revealed = false;
    save("cur", id);
    try { history.replaceState(null, "", "#" + id); } catch (e) { location.hash = id; }
    render(); renderTop(); renderList();
    if (window.ListNav) ListNav.reveal();
    if (mqWide.matches) { main.scrollTop = 0; var c = page.querySelector(".col"); if (c) c.scrollTop = 0; } else window.scrollTo(0, 0);
  }
  /* 화살표 이동: 검색·거르기 중이면 보이는 항목 사이에서 */
  function step(d) {
    var list = order.filter(matches);
    if (list.indexOf(cur) < 0) list = order;
    var i = list.indexOf(cur) + d;
    if (i >= 0 && i < list.length) go(list[i]);
  }
  function scrollBy(px) {
    if (mqWide.matches) scroller().scrollBy({ top: px, behavior: "smooth" });
    else window.scrollBy({ top: px, behavior: "smooth" });
  }

  /* ---------- 알림·도움말·확대 ---------- */
  var tt;
  function toast(m) { var e = $("toast"); e.textContent = m; e.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { e.classList.remove("on"); }, 1500); }
  var KEYS = [
    ["← / K", "이전 항목"], ["→ / J", "다음 항목"],
    ["↑ / ↓", "목록이 보일 때: 목록 격자에서 위·아래 칸으로. 목록이 안 보이면 화면 스크롤"],
    ["PageUp / PageDown", "본문 한 화면씩 스크롤"],
    ["Space", "예습·점검 항목의 답 모두 보기 · 가리기 (답 칸을 눌러 하나씩도 됨)"],
    ["M", "메모 칸으로"], ["B", "북마크"], ["⇧H", "1-2 기말 홈으로"], ["L", "목록 열기 · 닫기 (좁은 화면)"],
    ["/", "검색창으로 (Enter: 첫 결과로 이동)"], ["Esc", "검색 지우기 · 창 닫기"],
    ["?", "이 도움말"], [ALT + " 꾹", "버튼 위에 단축키 표시"]
  ];
  $("helpTbl").innerHTML = KEYS.map(function (k) {
    return '<tr><td>' + k[0].split(" / ").map(function (x) { return '<kbd>' + esc(x) + '</kbd>'; }).join(" / ") + '</td><td>' + esc(k[1]) + '</td></tr>';
  }).join("");
  var help = $("help"), zm = $("zoom"), lastFocus = null;
  function openHelp() { lastFocus = document.activeElement; help.hidden = false; $("helpX").focus(); }
  function closeModal() { help.hidden = true; zm.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); }
  function openZoom(img) {
    lastFocus = document.activeElement;
    var z = zm.querySelector("img");
    z.src = img.src; z.alt = img.alt;
    zm.querySelector("figcaption").innerHTML = img.parentNode.querySelector("figcaption").innerHTML;
    zm.hidden = false;
  }

  /* ---------- 이벤트 ---------- */
  $("menuBtn").addEventListener("click", function () { openDrawer(!drawerOpen()); });
  $("scrim").addEventListener("click", function () { openDrawer(false); });
  $("list").addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (!b) return; go(b.getAttribute("data-go")); openDrawer(false); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"), function (b) {
    b.addEventListener("click", function () { S.filter = b.getAttribute("data-filter"); renderList(); if (window.ListNav) ListNav.reveal(); });
  });
  var qIn = $("q");
  qIn.addEventListener("input", function () { S.q = qIn.value.trim().toLowerCase(); renderList(); });
  qIn.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      var first = order.filter(matches)[0];
      if (first) { go(first); qIn.blur(); openDrawer(false); } else toast("찾는 말이 들어간 항목이 없습니다");
    }
  });
  function toggleBm() { if (S.bm[cur]) delete S.bm[cur]; else S.bm[cur] = 1; save("bm", S.bm); renderTop(); renderList(); toast(S.bm[cur] ? "북마크했습니다" : "북마크를 뺐습니다"); }
  $("bmBtn").addEventListener("click", toggleBm);
  $("helpBtn").addEventListener("click", openHelp);
  $("helpX").addEventListener("click", closeModal);
  help.addEventListener("click", function (e) { if (e.target === help) closeModal(); });
  zm.addEventListener("click", closeModal);
  $("prevBtn").addEventListener("click", function () { step(-1); });
  $("nextBtn").addEventListener("click", function () { step(1); });
  $("revealBtn").addEventListener("click", function () { setReveal(!revealed); });
  page.addEventListener("click", function (e) {
    var im = e.target.closest(".ph img"); if (im) { openZoom(im); return; }
    var a = e.target.closest(".qa"); if (a) toggleQa(a);
  });
  /* 답 칸 하나 열고 닫기 (클릭·Enter·Space 공통). 화면 읽기 프로그램용 이름도 함께 바꾼다 */
  function toggleQa(a) {
    var open = a.classList.toggle("hid") === false;
    a.setAttribute("aria-label", open ? "답" : "답 보기");
    if (open && window.fitMath) window.fitMath(a);
  }
  page.addEventListener("keydown", function (e) {
    var a = e.target.closest && e.target.closest(".qa");
    if (a && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggleQa(a); }
  });

  var altT = null;
  function altUp() { clearTimeout(altT); altT = null; body.classList.remove("keys"); }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Alt") { if (!altT && !body.classList.contains("keys")) altT = setTimeout(function () { body.classList.add("keys"); }, 350); return; }
    if (!help.hidden || !zm.hidden) { if (e.key === "Escape" || (e.key === "?" && !help.hidden)) { e.preventDefault(); closeModal(); } return; }
    if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); if (!mqDock.matches) openDrawer(true); qIn.focus(); qIn.select(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) {
      if (e.key === "Escape") { if (t === qIn && qIn.value) { qIn.value = ""; S.q = ""; renderList(); } else t.blur(); }
      return;
    }
    var k = e.key;
    if (k === "Escape") { openDrawer(false); if (S.q) { qIn.value = ""; S.q = ""; renderList(); } return; }
    if (k === "ArrowLeft" || k === "k" || k === "K") { step(-1); e.preventDefault(); }
    else if (k === "ArrowRight" || k === "j" || k === "J") { step(1); e.preventDefault(); }
    else if (k === "ArrowUp" || k === "ArrowDown") {
      e.preventDefault();
      if (listVisible()) {
        /* 목록이 보일 때: 목록 격자에서 위/아래 칸. 맨 끝이면 앞뒤 항목 */
        var nb = window.ListNav && ListNav.neighbor(k === "ArrowDown" ? 1 : -1);
        if (nb) go(nb.getAttribute("data-go")); else step(k === "ArrowDown" ? 1 : -1);
      } else scrollBy((k === "ArrowDown" ? 1 : -1) * 80);
    }
    else if (k === "PageDown" || k === "PageUp") {
      e.preventDefault();
      var h = mqWide.matches ? scroller().clientHeight : innerHeight;
      scrollBy((k === "PageDown" ? 1 : -1) * h * 0.85);
    }
    else if (k === " ") {
      if (t && (t.tagName === "BUTTON" || (t.classList && t.classList.contains("qa")))) return;
      e.preventDefault(); setReveal(!revealed);
    }
    else if (k === "b" || k === "B") toggleBm();
    else if (k === "l" || k === "L") openDrawer(!drawerOpen());
    else if (k === "m" || k === "M") { e.preventDefault(); var m = $("memoBox"); if (m) { m.focus({ preventScroll: true }); m.scrollIntoView({ block: "nearest", behavior: "smooth" }); } }
    else if (k === "/") { e.preventDefault(); if (!mqDock.matches) openDrawer(true); qIn.focus(); qIn.select(); }
    else if (k === "?") { e.preventDefault(); openHelp(); }
  });
  document.addEventListener("keyup", function (e) { if (e.key === "Alt") altUp(); });
  window.addEventListener("blur", altUp);

  /* 300ms 저장 대기 중에 새로고침·닫기를 해도 마지막 메모가 남도록 */
  window.addEventListener("pagehide", function () { save("memo", S.memo); });

  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layout, 120); });
  function onMq() { if (mqDock.matches) { body.classList.remove("drawer-open"); $("scrim").hidden = true; } layout(); if (window.ListNav) ListNav.reveal(); }
  if (mqWide.addEventListener) { mqWide.addEventListener("change", onMq); mqDock.addEventListener("change", onMq); mqLand.addEventListener("change", onMq); }
  else { mqWide.addListener(onMq); mqDock.addListener(onMq); mqLand.addListener(onMq); }
  /* 수식(KaTeX)·글꼴이 늦게 오면 글 높이가 바뀌므로 다시 배치 */
  window.addEventListener("load", function () { setTimeout(layout, 0); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); });
  window.addEventListener("hashchange", function () { var id = location.hash.slice(1); if (IT[id] && id !== cur) go(id); openDrawer(false); });
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("button"); if (b && e.detail > 0) b.blur(); });

  var start = location.hash.slice(1);
  if (!IT[start]) start = load("cur", null);
  if (!IT[start]) start = order[0];
  go(start);
})();
