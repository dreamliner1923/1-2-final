/* 문제-해설 화면 동작. 데이터는 EM.sections / EM.problems
 * 교재 과제(solutions.html)와 노트 예제(Code_examples.html)가 같이 쓴다. 차이는 window.SOLCFG로 준다:
 *   key: 저장 키 접두사, links(secId): 문제 아래 절 링크 [[글자, 주소], ...], title: 문서 제목 앞부분 */
(function () {
  "use strict";
  var CFG = window.SOLCFG || {};
  var KEY = CFG.key || "em-final:sol:";
  function load(k, d) { try { var v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* 사생활 보호 모드 등 */ } }

  var S = {
    ver: load("ver", "brief"),
    hide: load("hide", false),
    bm: load("bm", {}),
    done: load("done", {}),
    memo: load("memo", {}),
    filter: "all"
  };
  if (S.ver !== "brief" && S.ver !== "detail") S.ver = "brief";

  var $ = function (id) { return document.getElementById(id); };
  var body = document.body;
  var qPane = $("qPane"), sPane = $("sPane"), sBody = $("sBody"), cover = $("cover");
  var mqWide = window.matchMedia("(min-width: 760px)");
  var mqDock = window.matchMedia("(min-width: 1200px)");

  var secOf = {};
  var order = [];
  EM.sections.forEach(function (s) {
    s.nums.forEach(function (n) {
      var id = s.id + "-" + n;
      secOf[id] = s;
      if (EM.problems[id]) order.push(id);
    });
  });

  var cur = null, revealed = false;

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  /* ---------- 문제 ---------- */
  function renderQ() {
    var p = EM.problems[cur], s = secOf[cur];
    var cap = p.figCaption ? esc(p.figCaption).replace(/^(FIGURE [\d.]+)/, "<b>$1</b>") : "";
    qPane.innerHTML =
      '<div class="qhead"><span class="secno">' + s.id + '</span><span class="sectitle">' + esc(s.title) + '</span>' +
      '<span class="pnum">' + esc(p.head || ("Problem " + p.num)) + '</span></div>' +
      p.q +
      (p.fig ? '<figure class="fig-wrap">' + p.fig() + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>' : '') +
      '<div class="qmeta">' + secLinks(s.id) +
      (s.hw ? '<span class="src">' + s.hw + '</span>' : '') + (s.page ? '<span class="src">교재 p.' + s.page + '</span>' : '') +
      (p.notes || []).map(function (n) { return '<span class="ref">노트 ' + esc(n) + '</span>'; }).join("") + '</div>' +
      (p.tags && p.tags.length ? '<div class="qtags" aria-label="선수개념 바로가기">' + p.tags.map(function (t) {
        return '<a class="tag" href="CLAUDE_final-prereq.html#' + t[1] + '">#' + esc(t[0]) + '</a>';
      }).join("") + '</div>' : '') +
      '<div class="memo"><label for="memoBox">메모 <small>이 기기에만 저장</small></label>' +
      '<textarea id="memoBox" rows="3" placeholder="막힌 곳, 실수, 다시 볼 점…">' + esc(S.memo[cur] || "") + '</textarea></div>';
    window.typeset(qPane);
    if (window.FigFit) FigFit.apply(qPane);
    qPane.scrollTop = 0;
    var box = $("memoBox"), t, k = cur; /* k: 이 메모가 속한 문제(저장 대기 중에 문제를 넘겨도 원래 문제에 저장) */
    box.addEventListener("input", function () {
      if (box.value.trim()) S.memo[k] = box.value; else delete S.memo[k];
      clearTimeout(t);
      t = setTimeout(function () { save("memo", S.memo); renderList(); }, 300);
    });
  }

  /* ---------- 해설 ---------- */
  function covered() { return mqWide.matches && S.hide && !revealed; }
  function renderS() {
    var p = EM.problems[cur];
    var v = typeof p[S.ver] === "function" ? p[S.ver]() : (p.imgs ? imgsHTML(p) : "");
    sBody.innerHTML = v + (p.answer ? '<div class="answer"><span class="k">답</span><span>' + p.answer + '</span></div>' : '');
    window.typeset(sBody);
    Array.prototype.forEach.call(document.querySelectorAll("[data-ver]"), function (b) {
      b.setAttribute("aria-selected", String(b.getAttribute("data-ver") === S.ver));
    });
    syncReveal();
  }
  function imgsHTML(p) {
    return '<div class="noteimgs">' + p.imgs.map(function (m, i) {
      return '<figure class="noteimg"><img src="' + m.src + '" width="' + m.w + '" height="' + m.h + '" loading="' + (i ? "lazy" : "eager") +
        '" decoding="async" alt="강의노트 #' + m.page + ' 손필기 풀이"><figcaption>강의노트 #' + m.page + '</figcaption></figure>';
    }).join("") + '</div>';
  }
  function label(s, n) { return (s.labels && s.labels[n]) || n; }
  function secLinks(sid) {
    var L = CFG.links ? CFG.links(sid) : [["선수개념 " + sid, "CLAUDE_final-prereq.html#" + fid(sid)], ["T/F " + sid, "tf.html#sec=" + sid]];
    return L.map(function (x) { return '<a class="xlink" href="' + x[1] + '">' + esc(x[0]) + '</a>'; }).join("");
  }
  function syncReveal() {
    var c = covered();
    cover.hidden = !c; sBody.hidden = c;
    body.classList.toggle("reveal", revealed);
    $("revealBtn").textContent = revealed ? "해설 접기" : "해설 보기";
    $("hideBtn").setAttribute("aria-pressed", String(S.hide));
    if (window.fitMath && !sBody.hidden) window.fitMath(sBody);   /* 펼친 뒤에야 폭을 잴 수 있다 */
  }
  function toggleReveal() {
    revealed = !revealed;
    syncReveal();
    if (revealed && !mqWide.matches) {
      sPane.scrollIntoView({ block: "start" });
    } else if (!revealed && !mqWide.matches) {
      window.scrollTo(0, 0);
    }
  }

  /* ---------- 머리줄 ---------- */
  function renderTop() {
    var s = secOf[cur], p = EM.problems[cur];
    $("crumb").textContent = s.id + "  " + (p.head ? p.head : "#" + p.num);
    $("bmBtn").setAttribute("aria-pressed", String(!!S.bm[cur]));
    $("bmBtn").classList.toggle("on", !!S.bm[cur]);
    $("doneBtn").setAttribute("aria-pressed", String(!!S.done[cur]));
    var i = order.indexOf(cur);
    $("prevBtn").disabled = i <= 0;
    $("nextBtn").disabled = i >= order.length - 1;
    document.title = (CFG.title || "공업수학") + " " + s.id + " " + (p.head || "#" + p.num);
  }

  /* ---------- 목록 ---------- */
  function renderList() {
    var html = "", any = false;
    EM.sections.forEach(function (s) {
      var items = s.nums.filter(function (n) {
        var id = s.id + "-" + n, has = !!EM.problems[id];
        if (S.filter === "bm") return has && S.bm[id];
        if (S.filter === "todo") return has && !S.done[id];
        if (S.filter === "memo") return has && !!S.memo[id];
        return true;
      });
      if (!items.length) return;
      any = true;
      html += '<div class="sec" data-sec="' + s.id + '"><h3><span class="no">' + s.id + '</span>' + esc(s.title) + '<span class="hw">' + (s.hw || "") + '</span></h3><div class="nums">';
      items.forEach(function (n) {
        var id = s.id + "-" + n, has = !!EM.problems[id];
        var cls = [has ? "" : "na", id === cur ? "cur" : "", S.done[id] ? "done" : "", S.bm[id] ? "bm" : "", S.memo[id] ? "hasmemo" : ""].join(" ").trim();
        html += '<button data-go="' + id + '" class="' + cls + '"' + (has ? '' : ' disabled title="아직 준비 중"') +
          (id === cur ? ' aria-current="true"' : '') + ' aria-label="' + s.id + ' ' + esc(label(s, n)) + (S.bm[id] ? ', 북마크' : '') + (S.done[id] ? ', 풀었음' : '') + (S.memo[id] ? ', 메모 있음' : '') + '">' + esc(label(s, n)) + '</button>';
      });
      html += '</div></div>';
    });
    if (!any) html = '<p class="empty">' + ({ bm: "북마크한 문제가 없습니다. 문제 화면 위쪽 별을 누르면 여기에 모입니다.", memo: "메모를 남긴 문제가 없습니다.", todo: "남은 문제가 없습니다." }[S.filter]) + '</p>';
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
    if (!EM.problems[id]) return;
    cur = id; revealed = false;
    save("cur", id);
    try { history.replaceState(null, "", "#" + id); } catch (e) { location.hash = id; }
    renderQ(); renderS(); renderTop(); renderList();
    if (window.ListNav) ListNav.reveal();
    if (!mqWide.matches) window.scrollTo(0, 0); else sPane.scrollTop = 0;
  }
  function step(d) {
    var i = order.indexOf(cur) + d;
    if (i >= 0 && i < order.length) go(order[i]);
  }

  /* ---------- 이벤트 ---------- */
  $("menuBtn").addEventListener("click", function () { openDrawer(!body.classList.contains("drawer-open")); });
  $("scrim").addEventListener("click", function () { openDrawer(false); });
  $("list").addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]");
    if (!b || b.disabled) return;
    go(b.getAttribute("data-go"));
    openDrawer(false);
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"), function (b) {
    b.addEventListener("click", function () { S.filter = b.getAttribute("data-filter"); renderList(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-ver]"), function (b) {
    b.addEventListener("click", function () { setVer(b.getAttribute("data-ver")); });
  });
  function setVer(v) { if (v === S.ver) return; S.ver = v; save("ver", v); var y = sPane.scrollTop; renderS(); sPane.scrollTop = y; }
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
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) return;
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
      if (t && t.tagName === "BUTTON") return;   /* 키보드로 고른 버튼은 Space로 누르게 둔다 */
      e.preventDefault(); if (covered()) { revealed = true; syncReveal(); } else toggleReveal();
    }
    else if (k === "1") setVer("brief");
    else if (k === "2") setVer("detail");
    else if (k === "m" || k === "M") { e.preventDefault(); var m = $("memoBox"); if (m) m.focus(); }
    else if (k === "b" || k === "B") toggleBm();
    else if (k === "d" || k === "D") toggleDone();
    else if (k === "h" || k === "H") { if (mqWide.matches) toggleHide(); }
    else if (k === "l" || k === "L") openDrawer(!body.classList.contains("drawer-open"));
  });

  /* 300ms 저장 대기 중에 새로고침·닫기를 해도 마지막 메모가 남도록 */
  window.addEventListener("pagehide", function () { save("memo", S.memo); });

  function onMq() { if (mqDock.matches) { body.classList.remove("drawer-open"); $("scrim").hidden = true; } syncReveal(); }
  if (mqWide.addEventListener) { mqWide.addEventListener("change", onMq); mqDock.addEventListener("change", onMq); }
  else { mqWide.addListener(onMq); mqDock.addListener(onMq); }   /* 예전 Safari */
  window.addEventListener("hashchange", function () {
    var id = hashId();
    if (/^sec=/.test(id)) { goSec(id.slice(4)); return; }
    if (EM.problems[id]) { if (id !== cur) go(id); openDrawer(false); }
  });
  function fid(sec) { return "f" + String(sec).replace(".", ""); }   /* 18.4 -> f184 (선수개념 탭 id) */
  /* #sec=19.5: 그 절의 첫 문제로. 아직 문제가 없으면 목록을 열어 그 절을 보여 준다 */
  function goSec(sec) {
    var first = null;
    for (var i = 0; i < order.length; i++) if (secOf[order[i]].id === sec) { first = order[i]; break; }
    if (first) { go(first); return; }
    if (!cur) go(load("cur", null) && EM.problems[load("cur", null)] ? load("cur", null) : order[0]);
    S.filter = "all"; renderList();
    try { history.replaceState(null, "", "#sec=" + sec); } catch (e) { }   /* 주소는 고른 절 그대로 */
    openDrawer(true);
    var el = document.querySelector('#list [data-sec="' + sec + '"]');
    if (el) el.scrollIntoView({ block: "start" });
  }

  function hashId() { var h = location.hash.slice(1); try { return decodeURIComponent(h); } catch (e) { return h; } }
  /* 마우스·터치로 누른 버튼은 포커스를 풀어 둔다 → 그 뒤 Space가 단축키로 동작 */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button");
    if (b && e.detail > 0) b.blur();
  });

  /* ---------- 시작 ---------- */
  var start = hashId();
  if (/^sec=/.test(start)) { goSec(start.slice(4)); return; }
  if (!EM.problems[start]) start = load("cur", null);
  if (!EM.problems[start]) start = order[0];
  go(start);
})();
