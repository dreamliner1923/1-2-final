/* 미적2 문제모음 화면 (Claude Code 작성). assets/sol.js 를 바탕으로 고친 사본:
 * 해설 한 가지, 메모(문제마다, 이 기기 localStorage), 북마크·풀었음, 개념 카드로 가는 링크.
 * 데이터: window.C2 (data/Code_c2-data.js), 그림: window.C2F (Code_c2-fig.js) */
(function () {
  "use strict";
  var KEY = "c2-final:prob:";
  function load(k, d) { try { var v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* 사생활 보호 모드 등 */ } }

  var S = { hide: load("hide", false), bm: load("bm", {}), done: load("done", {}), memo: load("memo", {}), filter: "all" };
  var $ = function (id) { return document.getElementById(id); };
  var body = document.body;
  var qPane = $("qPane"), sPane = $("sPane"), sBody = $("sBody"), cover = $("cover");
  var mqWide = window.matchMedia("(min-width: 760px)");
  var mqDock = window.matchMedia("(min-width: 1200px)");

  /* 절(14.1 …) 별로, 개념 카드 순서(=슬라이드 순서)대로 문제를 모은다 */
  var sections = [], order = [], secOf = {}, cardOf = {};
  C2.secs.forEach(function (s) {
    var nums = [];
    s.cards.forEach(function (cid) { C2.cards[cid].probs.slice().sort(function (a, b) { return a - b; }).forEach(function (n) { nums.push(n); cardOf[n] = cid; }); });
    if (!nums.length) return;
    var sec = { id: s.id, title: s.t, nums: nums };
    sections.push(sec);
    nums.forEach(function (n) { secOf[n] = sec; order.push(String(n)); });
  });

  var cur = null, revealed = false;
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function stepsHTML(p) {
    return p.s.map(function (st) {
      return '<div class="step">' + (st[0] ? '<p class="slab">' + st[0] + '</p>' : '') + '$$' + st[1] + '$$</div>';
    }).join("");
  }

  /* ---------- 문제 ---------- */
  function renderQ() {
    var p = C2.P[cur], s = secOf[cur], c = C2.cards[p.c];
    qPane.innerHTML =
      '<div class="qhead"><span class="secno">' + s.id + '</span><span class="sectitle">' + esc(s.title) + '</span>' +
      '<span class="pnum">문제 (' + cur + ')</span></div>' +
      '<p>' + p.q + '</p>' +
      (p.f && window.C2F && C2F[p.f] ? '<figure class="fig-wrap">' + C2F[p.f]() + '<figcaption>직접 그린 그림</figcaption></figure>' : '') +
      '<div class="qmeta"><a class="xlink" href="Code_concepts.html#' + p.c + '">개념: ' + esc(c.t.replace(/\$[^$]*\$/g, "").trim()) + '</a>' +
      '<span class="src">문제모음 (' + cur + ')</span></div>' +
      '<div class="memo"><label for="memoBox">메모 <small>자동 저장</small></label>' +
      '<textarea id="memoBox" rows="3" placeholder="막힌 곳, 실수, 다시 볼 점…">' + esc(S.memo[cur] || "") + '</textarea></div>';
    window.typeset(qPane);
    if (window.FigFit) FigFit.apply(qPane);
    qPane.scrollTop = 0;
    var box = $("memoBox"), t, k = cur; /* k: 이 메모가 속한 문제(타이머 도중 문제를 넘겨도 원래 문제에 저장) */
    box.addEventListener("input", function () {
      if (box.value.trim()) S.memo[k] = box.value; else delete S.memo[k];
      clearTimeout(t);
      t = setTimeout(function () { save("memo", S.memo); renderList(); }, 300);
    });
  }

  /* ---------- 해설 ---------- */
  /* 해설 그림: p.g = [["svg", C2F 이름, 설명] 또는 [이미지 이름, 너비, 높이, 설명]] */
  function solFigs(p) {
    if (!p.g || !p.g.length) return "";
    return '<div class="sfigs">' + p.g.map(function (g) {
      var body = g[0] === "svg" ? (window.C2F && C2F[g[1]] ? C2F[g[1]]() : "") :
        '<img src="img/' + g[0] + '.webp" width="' + g[1] + '" height="' + g[2] + '" loading="lazy" decoding="async" alt="">';
      return body ? '<figure class="sfig">' + body + '<figcaption>' + (g[0] === "svg" ? g[2] : g[3]) + '</figcaption></figure>' : "";
    }).join("") + '</div>';
  }
  function covered() { return mqWide.matches && S.hide && !revealed; }
  function renderS() {
    var p = C2.P[cur];
    sBody.innerHTML = solFigs(p) + '<p class="mine">직접 풀이</p>' + stepsHTML(p) +
      (p.n ? '<p class="side">' + p.n + '</p>' : '') +
      '<div class="answer"><span class="k">답</span><span>' + p.a + '</span></div>';
    window.typeset(sBody);
    syncReveal();
  }
  function syncReveal() {
    var c = covered();
    cover.hidden = !c; sBody.hidden = c;
    body.classList.toggle("reveal", revealed);
    $("revealBtn").textContent = revealed ? "해설 접기" : "해설 보기";
    $("hideBtn").setAttribute("aria-pressed", String(S.hide));
    if (window.fitMath && !sBody.hidden) window.fitMath(sBody);
  }
  function toggleReveal() {
    revealed = !revealed;
    syncReveal();
    if (revealed && !mqWide.matches) sPane.scrollIntoView({ block: "start" });
    else if (!revealed && !mqWide.matches) window.scrollTo(0, 0);
  }

  /* ---------- 머리줄 ---------- */
  function renderTop() {
    var s = secOf[cur];
    $("crumb").textContent = s.id + "  (" + cur + ")";
    $("bmBtn").setAttribute("aria-pressed", String(!!S.bm[cur]));
    $("bmBtn").classList.toggle("on", !!S.bm[cur]);
    $("doneBtn").setAttribute("aria-pressed", String(!!S.done[cur]));
    var i = order.indexOf(cur);
    $("prevBtn").disabled = i <= 0;
    $("nextBtn").disabled = i >= order.length - 1;
    document.title = "미적2 문제모음 (" + cur + ")";
  }

  /* ---------- 목록 ---------- */
  function renderList() {
    var html = "", any = false;
    sections.forEach(function (s) {
      var items = s.nums.filter(function (n) {
        if (S.filter === "bm") return S.bm[n];
        if (S.filter === "todo") return !S.done[n];
        if (S.filter === "memo") return !!S.memo[n];
        return true;
      });
      if (!items.length) return;
      any = true;
      html += '<div class="sec" data-sec="' + s.id + '"><h3><span class="no">' + s.id + '</span>' + esc(s.title) + '<span class="hw">' + s.nums.length + '문제</span></h3><div class="nums">';
      items.forEach(function (n) {
        var id = String(n);
        var cls = [id === cur ? "cur" : "", S.done[id] ? "done" : "", S.bm[id] ? "bm" : "", S.memo[id] ? "hasmemo" : ""].join(" ").trim();
        html += '<button data-go="' + id + '" class="' + cls + '"' + (id === cur ? ' aria-current="true"' : '') +
          ' aria-label="' + s.id + ' 문제 ' + id + (S.bm[id] ? ', 북마크' : '') + (S.done[id] ? ', 풀었음' : '') + (S.memo[id] ? ', 메모 있음' : '') + '">(' + id + ')</button>';
      });
      html += '</div></div>';
    });
    if (!any) html = '<p class="empty">' + ({ bm: "북마크한 문제가 없습니다. 위쪽 별을 누르면 여기에 모입니다.", memo: "메모를 남긴 문제가 없습니다.", todo: "남은 문제가 없습니다." }[S.filter]) + '</p>';
    $("list").innerHTML = html;
    Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === S.filter));
    });
  }
  function openDrawer(open) {
    if (mqDock.matches) return;
    body.classList.toggle("drawer-open", open);
    $("scrim").hidden = !open;
    $("menuBtn").setAttribute("aria-expanded", String(open));
    if (open) { var c = document.querySelector("#list .cur"); if (c) c.focus({ preventScroll: true }); if (window.ListNav) setTimeout(ListNav.reveal, 0); }
  }

  /* ---------- 이동 ---------- */
  function go(id) {
    id = String(id);
    if (!C2.P[id] || !secOf[id]) return;
    cur = id; revealed = false;
    save("cur", id);
    try { history.replaceState(null, "", "#" + id); } catch (e) { location.hash = id; }
    renderQ(); renderS(); renderTop(); renderList();
    if (window.ListNav) ListNav.reveal();
    if (!mqWide.matches) window.scrollTo(0, 0); else sPane.scrollTop = 0;
  }
  function step(d) { var i = order.indexOf(cur) + d; if (i >= 0 && i < order.length) go(order[i]); }

  /* ---------- 이벤트 ---------- */
  $("menuBtn").addEventListener("click", function () { openDrawer(!body.classList.contains("drawer-open")); });
  $("scrim").addEventListener("click", function () { openDrawer(false); });
  $("list").addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (!b) return; go(b.getAttribute("data-go")); openDrawer(false); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"), function (b) {
    b.addEventListener("click", function () { S.filter = b.getAttribute("data-filter"); renderList(); });
  });
  function toggleBm() { if (S.bm[cur]) delete S.bm[cur]; else S.bm[cur] = 1; save("bm", S.bm); renderTop(); renderList(); }
  function toggleDone() { if (S.done[cur]) delete S.done[cur]; else S.done[cur] = 1; save("done", S.done); renderTop(); renderList(); }
  function toggleHide() { S.hide = !S.hide; save("hide", S.hide); revealed = false; syncReveal(); }
  $("bmBtn").addEventListener("click", toggleBm);
  $("doneBtn").addEventListener("click", toggleDone);
  $("hideBtn").addEventListener("click", toggleHide);
  $("prevBtn").addEventListener("click", function () { step(-1); });
  $("nextBtn").addEventListener("click", function () { step(1); });
  $("revealBtn").addEventListener("click", toggleReveal);
  $("coverBtn").addEventListener("click", function () { revealed = true; syncReveal(); });

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) { if (e.key === "Escape") t.blur(); return; }
    var k = e.key;
    if (k === "Escape") { openDrawer(false); return; }
    if (k === "ArrowLeft" || k === "k" || k === "K") { step(-1); e.preventDefault(); }
    else if (k === "ArrowRight" || k === "j" || k === "J") { step(1); e.preventDefault(); }
    else if ((k === "ArrowUp" || k === "ArrowDown") && (mqDock.matches || body.classList.contains("drawer-open"))) {
      /* 목록이 보일 때: 목록 격자에서 위/아래 칸. 목록이 안 보이면 평소처럼 화면 스크롤 */
      e.preventDefault();
      var nb = window.ListNav && ListNav.neighbor(k === "ArrowDown" ? 1 : -1);
      if (nb) go(nb.getAttribute("data-go")); else step(k === "ArrowDown" ? 1 : -1);
    }
    else if (k === "PageDown" || k === "PageUp") {   /* 해설 스크롤 */
      e.preventDefault();
      var sc = mqWide.matches ? sPane : document.scrollingElement, h = mqWide.matches ? sPane.clientHeight : innerHeight;
      sc.scrollBy({ top: (k === "PageDown" ? 1 : -1) * h * 0.85, behavior: "smooth" });
    }
    else if (k === " ") {
      if (t && t.tagName === "BUTTON") return;
      e.preventDefault(); if (covered()) { revealed = true; syncReveal(); } else toggleReveal();
    }
    else if (k === "b" || k === "B") toggleBm();
    else if (k === "d" || k === "D") toggleDone();
    else if (k === "h" || k === "H") { if (mqWide.matches) toggleHide(); }
    else if (k === "l" || k === "L") openDrawer(!body.classList.contains("drawer-open"));
    else if (k === "m" || k === "M") { e.preventDefault(); var m = $("memoBox"); if (m) m.focus(); }
  });

  /* 300ms 저장 대기 중에 새로고침·닫기를 해도 마지막 메모가 남도록 */
  window.addEventListener("pagehide", function () { save("memo", S.memo); });

  function onMq() { if (mqDock.matches) { body.classList.remove("drawer-open"); $("scrim").hidden = true; } syncReveal(); }
  if (mqWide.addEventListener) { mqWide.addEventListener("change", onMq); mqDock.addEventListener("change", onMq); }
  else { mqWide.addListener(onMq); mqDock.addListener(onMq); }
  window.addEventListener("hashchange", function () { var id = location.hash.slice(1); if (C2.P[id] && id !== cur) go(id); openDrawer(false); });
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("button"); if (b && e.detail > 0) b.blur(); });

  var start = location.hash.slice(1);
  if (!secOf[start]) start = load("cur", null);
  if (!secOf[start]) start = order[0];
  go(start);
})();
