/* T/F 목록 동작. 데이터는 EM.tf (engmath/data/tf.js) */
(function () {
  "use strict";
  var KEY = "em-final:tf:";
  function load(k, d) { try { var v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* 저장 불가 환경 */ } }

  var items = EM.tf.slice();
  var byId = {};
  items.forEach(function (it) {
    byId[it.id] = it;
    it._text = (it.sec + " " + (it.note || "") + " " + it.s + " " + it.why)
      .replace(/<[^>]+>/g, " ").toLowerCase();
  });

  var S = {
    ans: load("ans", {}),       /* id -> true/false (내가 고른 답) */
    bm: load("bm", {}),
    all: load("all", false),
    order: load("order", null), /* 섞었을 때의 id 순서 */
    f: "all", sec: "", q: ""
  };

  var $ = function (id) { return document.getElementById(id); };
  var list = $("list");

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function stateOf(it) {
    if (!(it.id in S.ans)) return "todo";
    return S.ans[it.id] === it.a ? "ok" : "bad";
  }
  function ordered() {
    if (!S.order) return items;
    var seen = {}, out = [];
    S.order.forEach(function (id) { if (byId[id] && !seen[id]) { seen[id] = 1; out.push(byId[id]); } });
    items.forEach(function (it) { if (!seen[it.id]) out.push(it); });
    return out;
  }
  function matches(it) {
    if (S.sec && it.sec !== S.sec) return false;
    var st = stateOf(it);
    if (S.f === "bm" && !S.bm[it.id]) return false;
    if (S.f === "wrong" && st !== "bad") return false;
    if (S.f === "todo" && st !== "todo") return false;
    if (S.q) {
      var words = S.q.toLowerCase().split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (it._text.indexOf(words[i]) < 0) return false;
    }
    return true;
  }

  var STAR = '<svg class="i" viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>';

  function itemHTML(it) {
    var st = stateOf(it), picked = S.ans[it.id], showKey = st !== "todo" || S.all;
    function btn(v) {
      var cls = [];
      if (picked === v) cls.push("pick", v === it.a ? "right" : "wrong");
      if (showKey && v === it.a) cls.push("truth");
      return '<button data-act="' + (v ? "T" : "F") + '" class="' + cls.join(" ") + '" aria-pressed="' + (picked === v) + '">' + (v ? "T" : "F") + '</button>';
    }
    var verdict = st === "ok" ? '<span class="verdict ok">맞음</span>' : st === "bad" ? '<span class="verdict bad">틀림</span>' : '';
    return '<article class="item ' + (st === "todo" ? "" : st) + '" data-id="' + esc(it.id) + '">' +
      '<div class="ihead"><a class="sec" href="CLAUDE_final-prereq.html#f' + esc(it.sec.replace(".", "")) + '" title="' + esc(it.sec) + ' 선수개념">' + esc(it.sec) + '</a>' + (it.note ? '<span class="note">노트 ' + esc(it.note) + '</span>' : '') +
      '<button data-act="bm" class="icon star' + (S.bm[it.id] ? ' on' : '') + '" aria-pressed="' + !!S.bm[it.id] + '" aria-label="북마크">' + STAR + '</button></div>' +
      '<div class="stmt">' + it.s + '</div>' +
      '<div class="ans">' + btn(true) + btn(false) + verdict + '</div>' +
      (showKey ? '<div class="why"><span class="key ' + (it.a ? "t" : "f") + '">' + (it.a ? "T" : "F") + '</span>' + it.why + '</div>' : '') +
      '</article>';
  }

  function render() {
    var vis = ordered().filter(matches);
    list.innerHTML = vis.map(itemHTML).join("");
    window.typeset(list);
    var e = $("empty");
    if (!vis.length) {
      e.hidden = false;
      e.textContent = S.q ? "‘" + S.q + "’에 맞는 문장이 없습니다. 다른 단어로 찾아 보세요." :
        S.f === "bm" ? "북마크한 문장이 없습니다. 문장 오른쪽 별을 누르면 여기에 모입니다." :
        S.f === "wrong" ? "틀린 문장이 없습니다." :
        S.f === "todo" ? "모두 풀었습니다." : "문장이 없습니다.";
    } else e.hidden = true;
    renderCounts();
  }
  function renderOne(id) {
    var el = list.querySelector('[data-id="' + id.replace(/"/g, '\\"') + '"]');
    if (!el) return render();
    var tmp = document.createElement("div");
    tmp.innerHTML = itemHTML(byId[id]);
    var n = tmp.firstChild;
    var a = document.activeElement, act = a && el.contains(a) ? a.getAttribute("data-act") : null;
    el.parentNode.replaceChild(n, el);
    window.typeset(n);
    if (act) { var f = n.querySelector('[data-act="' + act + '"]'); if (f) f.focus({ preventScroll: true }); }
    renderCounts();
  }
  function renderCounts() {
    var pool = items.filter(function (it) { return !S.sec || it.sec === S.sec; });
    var ok = 0, bad = 0, bm = 0;
    pool.forEach(function (it) { var s = stateOf(it); if (s === "ok") ok++; else if (s === "bad") bad++; if (S.bm[it.id]) bm++; });
    var todo = pool.length - ok - bad;
    $("score").innerHTML = '<b class="ok">' + ok + '</b> 맞음  <b class="bad">' + bad + '</b> 틀림  ' + pool.length + '문장';
    var c = { all: pool.length, bm: bm, wrong: bad, todo: todo };
    Array.prototype.forEach.call(document.querySelectorAll("[data-f]"), function (b) {
      var f = b.getAttribute("data-f");
      b.setAttribute("aria-pressed", String(f === S.f));
      b.querySelector("span").textContent = c[f];
    });
    $("allBtn").setAttribute("aria-pressed", String(S.all));
  }

  /* 절 목록 */
  (function () {
    var secs = [], n = {};
    items.forEach(function (it) { if (!(it.sec in n)) { n[it.sec] = 0; secs.push(it.sec); } n[it.sec]++; });
    $("secSel").innerHTML = '<option value="">모든 절</option>' +
      secs.map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + ' (' + n[s] + ')</option>'; }).join("");
  })();

  /* ---------- 이벤트 ---------- */
  list.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]");
    if (!b) return;
    var id = b.closest("[data-id]").getAttribute("data-id");
    var act = b.getAttribute("data-act");
    if (act === "bm") {
      if (S.bm[id]) delete S.bm[id]; else S.bm[id] = 1;
      save("bm", S.bm);
    } else {
      var v = act === "T";
      if (S.ans[id] === v) delete S.ans[id]; else S.ans[id] = v;   /* 같은 답을 다시 누르면 취소 */
      save("ans", S.ans);
    }
    renderOne(id);
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-f]"), function (b) {
    b.addEventListener("click", function () { S.f = b.getAttribute("data-f"); render(); window.scrollTo(0, 0); });
  });
  $("secSel").addEventListener("change", function () { setSec(this.value, true); window.scrollTo(0, 0); });

  /* 절 고르기 = 주소 #sec=18.4 와 같이 움직인다. 고른 절의 선수개념·과제 풀이 링크를 보여 준다 */
  var HW = { "18.4": 1, "19.1": 1, "19.2": 1, "19.3": 1, "19.4": 1, "19.5": 1, "19.6": 1 };
  var EXS = { "18.4": 1, "19.1": 1, "19.2": 1, "19.3": 1, "19.4": 1, "19.5": 1, "19.6": 1, "20.3": 1 };
  function setSec(sec, push) {
    var sel = $("secSel");
    if (sec && !sel.querySelector('option[value="' + sec + '"]')) {
      var o = document.createElement("option"); o.value = sec; o.textContent = sec + " (0)"; sel.appendChild(o);
    }
    S.sec = sec; sel.value = sec;
    if (push) { try { history.replaceState(null, "", sec ? "#sec=" + sec : location.pathname + location.search); } catch (e) { } }
    var nav = $("secLinks");
    if (sec) {
      nav.innerHTML = '<a class="xlink" href="CLAUDE_final-prereq.html#f' + sec.replace(".", "") + '">선수개념 ' + esc(sec) + '</a>' +
        (EXS[sec] ? '<a class="xlink" href="Code_examples.html#sec=' + sec + '">노트 예제 ' + esc(sec) + '</a>' : '') +
        (HW[sec] ? '<a class="xlink" href="solutions.html#sec=' + sec + '">과제 풀이 ' + esc(sec) + '</a>' : '');
      nav.hidden = false;
    } else { nav.innerHTML = ""; nav.hidden = true; }
    render();
  }
  function hashSec() {
    var h = location.hash.slice(1);
    try { h = decodeURIComponent(h); } catch (e) { }
    return /^sec=\d+\.\d+$/.test(h) ? h.slice(4) : null;
  }
  window.addEventListener("hashchange", function () { var s = hashSec(); if (s !== null && s !== S.sec) setSec(s, false); });

  var qt;
  $("q").addEventListener("input", function () {
    var v = this.value.trim();
    clearTimeout(qt);
    qt = setTimeout(function () { S.q = v; render(); }, 120);
  });

  $("allBtn").addEventListener("click", function () { S.all = !S.all; save("all", S.all); render(); });

  /* 더보기 메뉴 */
  var menu = $("moreMenu"), more = $("moreBtn");
  function openMenu(o) { menu.hidden = !o; more.setAttribute("aria-expanded", String(o)); }
  more.addEventListener("click", function (e) { e.stopPropagation(); openMenu(menu.hidden); });
  document.addEventListener("click", function (e) { if (!menu.hidden && !menu.contains(e.target)) openMenu(false); });

  $("shuffleBtn").addEventListener("click", function () {
    var ids = items.map(function (it) { return it.id; });
    for (var i = ids.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = ids[i]; ids[i] = ids[j]; ids[j] = t; }
    S.order = ids; save("order", ids); openMenu(false); render(); window.scrollTo(0, 0); toast("순서를 섞었습니다.");
  });
  $("unshuffleBtn").addEventListener("click", function () {
    S.order = null; save("order", null); openMenu(false); render(); window.scrollTo(0, 0); toast("원래 순서로 돌렸습니다.");
  });
  function reset(withBm) {
    var prev = { ans: S.ans, bm: S.bm };
    S.ans = {}; save("ans", S.ans);
    if (withBm) { S.bm = {}; save("bm", S.bm); }
    openMenu(false); render();
    toast(withBm ? "답과 북마크를 지웠습니다." : "내 답을 지웠습니다.", function () {
      S.ans = prev.ans; S.bm = prev.bm; save("ans", S.ans); save("bm", S.bm); render();
    });
  }
  $("resetAnsBtn").addEventListener("click", function () { reset(false); });
  $("resetAllBtn").addEventListener("click", function () { reset(true); });

  var tt;
  function toast(msg, undo) {
    var t = $("toast");
    t.innerHTML = esc(msg) + (undo ? '<button type="button">되돌리기</button>' : '');
    t.hidden = false;
    if (undo) t.querySelector("button").onclick = function () { undo(); t.hidden = true; };
    clearTimeout(tt);
    tt = setTimeout(function () { t.hidden = true; }, undo ? 7000 : 2200);
  }

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tg = e.target, typing = tg && (tg.tagName === "INPUT" || tg.tagName === "SELECT");
    if (e.key === "Escape") {
      if (!menu.hidden) openMenu(false);
      else if (tg && tg.id === "q") { tg.value = ""; S.q = ""; render(); tg.blur(); }
      return;
    }
    if (typing) return;
    if (e.key === "/") { e.preventDefault(); $("q").focus(); }
    else if (e.key === "a" || e.key === "A") { S.all = !S.all; save("all", S.all); render(); }
  });

  var hs = hashSec();
  if (hs) setSec(hs, false); else render();
})();
