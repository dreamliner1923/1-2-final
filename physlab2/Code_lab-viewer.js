/* 일반물리실험2 기말 대비 화면 (Claude Code 작성). calculus2/Code_c2-viewer.js 를 바탕으로 고친 것.
 * 항목(실험별 개요·장비·방법·주의·예습·점검) 하나씩 보기. 사진은 오른쪽/아래 중 더 크게 보이는 쪽.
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
    placeFigs();
    var box = $("memoBox"), t, k = cur;  /* k: 이 메모가 속한 항목(저장 대기 중 항목을 넘겨도 원래 항목에 저장) */
    box.addEventListener("input", function () {
      if (box.value.trim()) S.memo[k] = box.value; else delete S.memo[k];
      clearTimeout(t);
      t = setTimeout(function () { save("memo", S.memo); renderList(); }, 300);
    });
    var aq = $("allQ"); if (aq) aq.addEventListener("click", function () { setReveal(!revealed); });
    syncReveal();
  }

  /* 사진 자리: 넓은 화면에서 오른쪽(글 옆)과 아래 중 사진이 더 크게 보이는 쪽.
   * 비슷하면 오른쪽(글과 사진을 한 화면에서 같이 보도록). */
  function placeFigs() {
    var it = IT[cur], imgs = page.querySelectorAll(".ph img");
    page.classList.remove("side"); page.style.removeProperty("--figw");
    Array.prototype.forEach.call(imgs, function (im) { im.style.width = ""; });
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
    if (mqWide.matches) main.scrollTop = 0; else window.scrollTo(0, 0);
  }
  /* 화살표 이동: 검색·거르기 중이면 보이는 항목 사이에서 */
  function step(d) {
    var list = order.filter(matches);
    if (list.indexOf(cur) < 0) list = order;
    var i = list.indexOf(cur) + d;
    if (i >= 0 && i < list.length) go(list[i]);
  }
  function scrollBy(px) {
    if (mqWide.matches) main.scrollBy({ top: px, behavior: "smooth" });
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
    ["M", "메모 칸으로"], ["B", "북마크"], ["L", "목록 열기 · 닫기 (좁은 화면)"],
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
      var h = mqWide.matches ? main.clientHeight : innerHeight;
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
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(placeFigs, 120); });
  function onMq() { if (mqDock.matches) { body.classList.remove("drawer-open"); $("scrim").hidden = true; } placeFigs(); if (window.ListNav) ListNav.reveal(); }
  if (mqWide.addEventListener) { mqWide.addEventListener("change", onMq); mqDock.addEventListener("change", onMq); }
  else { mqWide.addListener(onMq); mqDock.addListener(onMq); }
  window.addEventListener("hashchange", function () { var id = location.hash.slice(1); if (IT[id] && id !== cur) go(id); openDrawer(false); });
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("button"); if (b && e.detail > 0) b.blur(); });

  var start = location.hash.slice(1);
  if (!IT[start]) start = load("cur", null);
  if (!IT[start]) start = order[0];
  go(start);
})();
