/* 1-2 기말 사이트 공통 기능 (모든 페이지 <head>에서 맨 먼저 불러옴)
 * 1) #태그 링크와 다른 페이지로 가는 링크는 새 탭으로 연다. 같은 페이지 안 목차 이동과 홈 링크는 그대로.
 * 2) 홈 링크가 화면에 안 보이면 왼쪽 아래에 홈 버튼을 띄운다. 단축키 ⇧H = 홈.
 * 3) 보던 곳(주소의 #, 페이지 스크롤, 안쪽 칸 스크롤)을 저장했다가 다시 열면 이어서 보여 준다.
 * 4) 이 사이트 저장값이 바뀐 시각을 기록해 둔다(기기 간 동기화용). 다른 탭에서 바뀌면 이 탭을 다시 불러온다. */
(function () {
  "use strict";
  var LS; try { LS = window.localStorage; LS.getItem("x"); } catch (e) { LS = null; }
  var SCRIPT = document.currentScript;
  var ROOT = new URL("../", SCRIPT ? SCRIPT.src : location.href);   /* 사이트 첫 화면 폴더 */
  var HOME = new URL("index.html", ROOT).href;
  var P = "site12:";                                               /* 이 파일이 쓰는 저장 키 앞머리 */
  var PATH = location.pathname.replace(/index\.html$/, "");
  var POSKEY = P + "pos:" + PATH;

  /* ---------- 저장 키 분류 ---------- */
  var MINE = /^(em-final:|c2-final:|c2c-|physlab2-final:|p2f-|site12:pos:)/;   /* 이 사이트 학습 기록 */
  var LOCAL_ONLY = /(theme|-fs|-sb|:hide)$/;                                     /* 기기별 화면 설정 */
  function synced(k) { return typeof k === "string" && MINE.test(k) && !LOCAL_ONLY.test(k); }
  window.Code_site = { synced: synced, HOME: HOME, ROOT: ROOT.href, POSKEY: POSKEY };

  /* ---------- 저장값 변경 기록 ---------- */
  var META = P + "meta", meta = {}, used = {};
  var oGet = Storage.prototype.getItem, oSet = Storage.prototype.setItem, oDel = Storage.prototype.removeItem;
  function readMeta() { try { meta = JSON.parse(oGet.call(LS, META) || "{}") || {}; } catch (e) { meta = {}; } }
  if (LS) {
    readMeta();
    var stamp = function (k) {
      var t = Date.now();
      if (window.Code_sync && window.Code_sync.stampFor) t = window.Code_sync.stampFor(k, t);
      readMeta(); meta[k] = t;
      try { oSet.call(LS, META, JSON.stringify(meta)); } catch (e) { }
      if (window.Code_sync && window.Code_sync.changed) window.Code_sync.changed(k);
    };
    Storage.prototype.getItem = function (k) {
      if (this === LS && synced(k)) used[k] = 1;
      return oGet.apply(this, arguments);
    };
    Storage.prototype.setItem = function (k, v) {
      if (this !== LS || !synced(k)) return oSet.apply(this, arguments);
      var old = oGet.call(this, k);
      oSet.apply(this, arguments);
      used[k] = 1;
      if (old !== String(v)) stamp(k);
    };
    Storage.prototype.removeItem = function (k) {
      if (this !== LS || !synced(k)) return oDel.apply(this, arguments);
      var old = oGet.call(this, k);
      oDel.apply(this, arguments);
      if (old !== null) stamp(k);
    };
    window.Code_site.meta = function () { readMeta(); return meta; };
    window.Code_site.rawSet = function (k, v) { if (v === null) oDel.call(LS, k); else oSet.call(LS, k, v); };
    window.Code_site.rawGet = function (k) { return oGet.call(LS, k); };
    window.Code_site.setMeta = function (m) { meta = m; try { oSet.call(LS, META, JSON.stringify(m)); } catch (e) { } };
    window.Code_site.used = function (k) { return !!used[k]; };
  }

  /* ---------- 사용자가 직접 움직였는지 ---------- */
  var acted = false;
  ["wheel", "touchstart", "mousedown", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { acted = true; }, { capture: true, passive: true });
  });
  window.Code_site.acted = function () { return acted; };

  /* ---------- 3) 보던 곳 ---------- */
  function readPos() { if (!LS) return null; try { return JSON.parse(oGet.call(LS, POSKEY) || "null"); } catch (e) { return null; } }
  var saved = readPos();
  var force = false;
  try { force = sessionStorage.getItem(P + "force") === PATH; sessionStorage.removeItem(P + "force"); } catch (e) { }
  var restoring = false;
  window.Code_site.plainOpen = force || (!location.hash && !location.search);   /* 주소에 # 없이 연 경우: 보던 곳으로 이어 보기 */
  if (saved && (force || (!location.hash && !location.search) || saved.h === location.hash)) {
    restoring = true;
    if (saved.h && saved.h !== location.hash) { try { history.replaceState(null, "", location.pathname + location.search + saved.h); } catch (e) { } }
  }

  var scrolled = {};                     /* 안쪽 칸(id 있는 요소) 스크롤 */
  var posTimer = 0;
  function savePos() {
    if (!LS || restoring) return;
    var s = {};
    Object.keys(scrolled).forEach(function (id) { var el = document.getElementById(id); if (el && el.scrollTop > 0) s[id] = Math.round(el.scrollTop); });
    var cur = { h: location.hash, y: Math.round(window.scrollY || 0), s: s };
    var prev = readPos();
    if (prev && prev.h === cur.h && prev.y === cur.y && JSON.stringify(prev.s || {}) === JSON.stringify(s)) return;
    cur.t = Date.now();
    try { LS.setItem(POSKEY, JSON.stringify(cur)); } catch (e) { }
  }
  function later() { clearTimeout(posTimer); posTimer = setTimeout(savePos, 500); }
  document.addEventListener("scroll", function (e) {
    var t = e.target;
    if (t && t.nodeType === 1 && t.id) scrolled[t.id] = 1;
    later();
  }, { capture: true, passive: true });
  window.addEventListener("hashchange", later);
  window.addEventListener("pagehide", savePos);
  document.addEventListener("visibilitychange", function () { if (document.hidden) savePos(); });

  function applyPos() {
    if (!saved) return;
    if (typeof saved.y === "number") window.scrollTo(0, saved.y);
    var s = saved.s || {};
    Object.keys(s).forEach(function (id) { var el = document.getElementById(id); if (el) { el.scrollTop = s[id]; scrolled[id] = 1; } });
  }
  if (restoring) {
    try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) { }
    var tries = [0, 150, 400, 900, 1600, 2600], n = 0;
    var step = function () {
      if (acted) { restoring = false; return; }
      applyPos();
      if (++n < tries.length) setTimeout(step, tries[n] - tries[n - 1]);
      else restoring = false;
    };
    window.addEventListener("load", function () { setTimeout(step, 0); });
    setTimeout(function () { restoring = false; }, 6000);
  }

  /* ---------- 1) 다른 페이지 링크는 새 탭 ---------- */
  function isHome(u) {
    return u.origin === ROOT.origin && (u.pathname === ROOT.pathname || u.pathname === ROOT.pathname + "index.html");
  }
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0) return;
    if (isHome(new URL(location.href))) return;                       /* 첫 화면의 과목 링크는 그 탭에서 */
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.hasAttribute("download") || a.hasAttribute("data-same-tab")) return;
    var href = a.getAttribute("href");
    if (!href || /^(javascript|mailto|tel):/i.test(href)) return;
    var tag = /^\s*#/.test(a.textContent || "");                      /* #태그 링크는 같은 페이지 안이어도 새 탭 */
    if (href.charAt(0) === "#" && !tag) return;
    var u; try { u = new URL(a.href); } catch (err) { return; }
    if (isHome(u)) { if (a.target === "_blank") a.removeAttribute("target"); return; }
    if (!tag && u.origin === location.origin && u.pathname === location.pathname) return;   /* 같은 페이지 */
    a.target = "_blank";
    a.rel = "noopener";
  }, true);

  /* ---------- 2) 홈 버튼 · 단축키 H ---------- */
  function goHome() { savePos(); location.href = HOME; }
  document.addEventListener("keydown", function (e) {
    if (e.code !== "KeyH" || !e.shiftKey || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
    if (isHome(new URL(location.href))) return;
    e.preventDefault(); goHome();
  });

  function setupHomeBtn() {
    if (isHome(new URL(location.href))) return;
    var css = document.createElement("style");
    css.textContent =
      "#Code-home{position:fixed;left:max(10px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));z-index:9000;" +
      "display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;" +
      "background:var(--card,var(--bg,#fff));color:var(--ac,var(--accent,#2457c5));border:1.5px solid var(--line,rgba(127,127,127,.35));" +
      "box-shadow:0 2px 10px rgba(0,0,0,.18);text-decoration:none;opacity:.92;transition:opacity .15s,transform .15s}" +
      "#Code-home[hidden]{display:none}#Code-home:hover{opacity:1}#Code-home:focus-visible{outline:2px solid currentColor;outline-offset:2px}" +
      "#Code-home svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}" +
      "@media print{#Code-home{display:none}}";
    document.head.appendChild(css);
    var b = document.createElement("a");
    b.id = "Code-home"; b.href = HOME; b.hidden = true;
    b.setAttribute("aria-label", "1-2 기말 홈 (⇧H)"); b.title = "1-2 기말 홈 (⇧H)";
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7M6 9.5V20h4v-6h4v6h4V9.5"/></svg>';
    b.addEventListener("click", function () { savePos(); });
    document.body.appendChild(b);

    var links = [].filter.call(document.querySelectorAll("a[href]"), function (a) {
      if (a === b) return false;
      try { return isHome(new URL(a.href)); } catch (e) { return false; }
    });
    if (!links.length || !("IntersectionObserver" in window)) { b.hidden = false; return; }
    var vis = new Map();
    function shown(a) {
      if (!vis.get(a)) return false;
      var r = a.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return false;
      var st = getComputedStyle(a);
      return st.visibility !== "hidden" && st.display !== "none";
    }
    function update() { b.hidden = links.some(shown); }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { vis.set(en.target, en.isIntersecting && en.intersectionRatio > 0.5); });
      update();
    }, { threshold: [0, 0.5, 1] });
    links.forEach(function (a) { io.observe(a); });
    window.addEventListener("resize", update);
    document.addEventListener("click", function () { setTimeout(update, 350); }, true);
    setInterval(update, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setupHomeBtn); else setupHomeBtn();

  /* ---------- 다른 탭에서 바뀐 기록 반영 ---------- */
  var stale = false;
  function typing() {
    var t = document.activeElement, tag = t && t.tagName;
    return tag === "TEXTAREA" || tag === "INPUT" || (t && t.isContentEditable);
  }
  function reloadSoon() {
    if (document.hidden || typing()) { stale = true; return; }
    savePos();
    try { sessionStorage.setItem(P + "force", PATH); } catch (e) { }
    location.reload();
  }
  window.Code_site.reloadSoon = reloadSoon;
  window.Code_site.markStale = function () { stale = true; };
  window.addEventListener("storage", function (e) {
    if (!e.key || !synced(e.key) || e.key.indexOf(P + "pos:") === 0) return;
    if (used[e.key]) stale = true;
  });
  document.addEventListener("visibilitychange", function () { if (!document.hidden && stale) { stale = false; reloadSoon(); } });
  /* ---------- 기기 동기화 (토큰이 있는 기기, 또는 첫 화면에서만 불러옴) ---------- */
  var syncLoaded = false;
  function loadSync() {
    if (syncLoaded || !LS) return;
    syncLoaded = true;
    var sc = document.createElement("script");
    sc.src = new URL("assets/Code_sync.js?v=2", ROOT).href; sc.async = true;
    (document.head || document.documentElement).appendChild(sc);
  }
  if (LS && (oGet.call(LS, "site12-sync:token") || isHome(new URL(location.href)))) loadSync();
  window.addEventListener("storage", function (e) { if (e.key === "site12-sync:token" && e.newValue) loadSync(); });

  document.addEventListener("focusout", function () { setTimeout(function () { if (stale && !document.hidden && !typing()) { stale = false; reloadSoon(); } }, 50); });
})();
