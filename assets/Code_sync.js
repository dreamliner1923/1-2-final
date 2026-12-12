/* 1-2 기말 사이트 기기 동기화 (Code_site.js가 불러옴)
 * 북마크·메모·푼 문제·보던 곳을 사용자의 GitHub 비공개 Gist 한 파일에 저장해 기기 사이에 맞춘다.
 * - 토큰은 사용자가 첫 화면에서 기기마다 직접 넣고, 이 브라우저 localStorage(site12-sync:token)에만 둔다.
 *   레포 코드에는 토큰도 Gist 주소도 없다. 토큰이 없는 방문자는 지금처럼 이 기기에만 저장된다.
 * - 합치기: 마지막으로 맞춘 상태(base)를 기준으로 3-way 병합.
 *   한쪽만 바뀐 값은 그쪽을 따르고, 둘 다 바뀐 {id: 값} 저장값은 id별로 합치며, 같은 id가 양쪽에서 바뀌면 나중에 바꾼 쪽을 따른다.
 *   보던 곳(위치)은 통째로 나중 것을 따른다. */
(function () {
  "use strict";
  var S = window.Code_site;
  if (!S || !S.meta || window.Code_sync) return;
  var LS = window.localStorage;
  var K = "site12-sync:", TOKEN = K + "token", GIST = K + "gist", BASE = K + "base", LAST = K + "last", LOCK = K + "lock", PEND = K + "pending";
  var FILE = "Code_1-2-final-sync.json";
  var DESC = "1-2 기말고사 사이트 기기 동기화 (사이트가 자동으로 만든 파일)";
  var API = "https://api.github.com";
  var ME = Math.random().toString(36).slice(2);
  var SETS = /^p2f-bm$/;                                  /* 배열이지만 순서 없는 모음 */
  function isPos(k) { return /^site12:pos:/.test(k) || /:cur$/.test(k); }

  function get(k) { try { return LS.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v == null) LS.removeItem(k); else LS.setItem(k, v); } catch (e) { } }
  function token() { return get(TOKEN); }

  var state = { on: !!token(), busy: false, last: +get(LAST) || 0, err: "", n: 0 };
  function emit() { try { document.dispatchEvent(new CustomEvent("Code-sync", { detail: state })); } catch (e) { } }

  /* ---------- GitHub API ---------- */
  function api(method, path, body) {
    var h = { Authorization: "Bearer " + token(), Accept: "application/vnd.github+json" };
    if (body) h["Content-Type"] = "application/json";
    return fetch(API + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: "no-store" })
      .then(function (r) {
        if (!r.ok) {
          var e = new Error("HTTP " + r.status); e.status = r.status;
          /* 요청 한도: GitHub가 알려 준 시각까지 쉰다 (Retry-After 초, 또는 X-RateLimit-Reset 유닉스 초) */
          var ra = +r.headers.get("Retry-After"), left = r.headers.get("X-RateLimit-Remaining"), reset = +r.headers.get("X-RateLimit-Reset");
          if (r.status === 429 || ra || left === "0") {
            e.limit = true;
            e.until = ra ? Date.now() + ra * 1000 : left === "0" && reset ? reset * 1000 : Date.now() + 60000;
          }
          throw e;
        }
        return r.json();
      });
  }
  function rev(g) { return g && g.history && g.history[0] && g.history[0].version || ""; }
  function findGist() {
    var id = get(GIST);
    if (id) return api("GET", "/gists/" + id).catch(function (e) { if (e.status === 404) { set(GIST, null); return findGist(); } throw e; });
    var page = 1;
    function next() {
      return api("GET", "/gists?per_page=100&page=" + page).then(function (list) {
        for (var i = 0; i < list.length; i++) if (list[i].files && list[i].files[FILE]) { set(GIST, list[i].id); return api("GET", "/gists/" + list[i].id); }
        if (list.length === 100) {
          if (page < 30) { page++; return next(); }
          var e = new Error("too many gists"); e.many = true; throw e;   /* 다 못 훑었으면 새로 만들지 않는다(중복 방지) */
        }
        var files = {}; files[FILE] = { content: JSON.stringify({ v: 1, updated: 0, data: {}, meta: {} }) };
        return api("POST", "/gists", { description: DESC, public: false, files: files }).then(function (g) { set(GIST, g.id); return g; });
      });
    }
    return next();
  }
  /* ok:false = Gist 안 파일이 없거나 깨짐. 이때는 "원격이 다 지웠다"로 보지 않고, 이 기기 값을 지키며 파일을 다시 쓴다. */
  function plain(o) { return !!o && typeof o === "object" && !Array.isArray(o); }
  function readDoc(g) {
    var f = g.files && g.files[FILE], ver = rev(g);
    if (!f) return Promise.resolve({ data: {}, meta: {}, ok: false, ver: ver });
    var p = f.truncated
      ? fetch(f.raw_url, { cache: "no-store" }).then(function (r) {
          if (!r.ok) {                                                                         /* 못 받았으면 빈 문서로 치지 않는다 */
            var e = new Error("HTTP " + r.status); e.status = r.status;
            if (r.status === 429) { var ra = +r.headers.get("Retry-After"); e.limit = true; e.until = Date.now() + (ra ? ra * 1000 : 60000); }
            throw e;
          }
          return r.text();
        })
      : Promise.resolve(f.content);
    return p.then(function (t) {
      var d = null; try { d = JSON.parse(t); } catch (e) { }
      if (!plain(d) || !plain(d.data)) return { data: {}, meta: {}, ok: false, ver: ver };
      return { data: d.data, meta: plain(d.meta) ? d.meta : {}, ok: true, ver: ver };
    });
  }

  /* ---------- 합치기 ---------- */
  function J(x) { return x === undefined ? undefined : JSON.stringify(x); }
  function obj(s) {
    if (s == null) return null;
    try { var o = JSON.parse(s); return o && typeof o === "object" && !Array.isArray(o) ? o : null; } catch (e) { return null; }
  }
  function arr(s) { try { var a = JSON.parse(s); return Array.isArray(a) ? a : null; } catch (e) { return null; } }
  function pick(l, r, b, localNewer) {
    var jl = J(l), jr = J(r), jb = J(b);
    if (jl === jr) return l;
    if (jl === jb) return r;
    if (jr === jb) return l;
    return localNewer ? l : r;
  }
  function merge(k, l, r, b, tl, tr) {
    if (l === r) return l;
    if (l === b) return r;
    if (r === b) return l;
    var localNewer = (tl || 0) > (tr || 0);
    if (!isPos(k)) {
      var L = l == null ? {} : obj(l), R = r == null ? {} : obj(r), B = b == null ? {} : obj(b);
      if (L && R && B && (l != null || r != null)) {
        var out = {}, ks = {};
        [L, R, B].forEach(function (o) { Object.keys(o).forEach(function (x) { ks[x] = 1; }); });
        Object.keys(ks).forEach(function (x) { var v = pick(L[x], R[x], B[x], localNewer); if (v !== undefined) out[x] = v; });
        return JSON.stringify(out);
      }
      if (SETS.test(k)) {
        var la = l == null ? [] : arr(l), ra = r == null ? [] : arr(r), ba = b == null ? [] : arr(b);
        if (la && ra && ba) {
          var res = ra.concat(la).filter(function (x, i, a) { return a.indexOf(x) === i; });
          res = res.filter(function (x) {
            var inB = ba.indexOf(x) >= 0;
            return !(inB && (la.indexOf(x) < 0 || ra.indexOf(x) < 0));       /* 어느 한쪽에서 지운 것 */
          });
          return JSON.stringify(res);
        }
      }
    }
    return localNewer ? l : r;
  }
  function localAll() {
    var o = {};
    for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (S.synced(k)) o[k] = S.rawGet(k); }
    return o;
  }

  /* ---------- 한 번 맞추기 ---------- */
  var first = true, lastRun = 0, dirty = false, running = null, again = false;
  var LOCK_MS = 30000;
  function lockOwner() {
    var v = (get(LOCK) || "").split(":");
    return v[0] && Date.now() - (+v[1] || 0) < LOCK_MS ? v[0] : "";
  }
  function locked() { var o = lockOwner(); return !!o && o !== ME; }
  function takeLock() { set(LOCK, ME + ":" + Date.now()); }                       /* 긴 동기화 중에는 단계마다 다시 찍어 만료를 미룬다 */
  function dropLock() { if (lockOwner() === ME) set(LOCK, null); }                /* 남의 잠금은 지우지 않는다 */
  var pauseUntil = 0;                                                             /* 요청 한도에 걸렸을 때 쉬는 끝 시각 */

  /* 이 기기 값(L)과 원격(R)을 공통 조상(B) 기준으로 합쳐 이 기기에 반영하고, 올릴 문서를 돌려준다 */
  function mergeIn(R, RM, B, changedAll) {
    var L = localAll(), LM = S.meta();
    var keys = {}, M = {}, MM = {}, changed = [], remoteDiff = false;
    [L, R, B].forEach(function (o) { Object.keys(o).forEach(function (k) { if (S.synced(k)) keys[k] = 1; }); });
    Object.keys(keys).forEach(function (k) {
      var l = k in L ? L[k] : null, r = k in R ? R[k] : null, b = k in B ? B[k] : null;
      var tl = LM[k] || 0, tr = RM[k] || 0;
      var v = merge(k, l, r, b, tl, tr);
      var t = v === l && v !== r ? tl : v === r && v !== l ? tr : Math.max(tl, tr);
      if (v != null) { M[k] = v; MM[k] = t || 1; }
      if (v !== l) { S.rawSet(k, v); LM[k] = t; changed.push(k); if (changedAll.indexOf(k) < 0) changedAll.push(k); }
      if (v !== r) remoteDiff = true;
    });
    if (changed.length) S.setMeta(LM);
    return { M: M, MM: MM, remoteDiff: remoteDiff };
  }

  function sync() {
    if (!token()) return Promise.resolve();
    if (running) { again = true; return running; }
    if (Date.now() < pauseUntil) { plan(pauseUntil - Date.now() + 1000); return Promise.resolve(); }
    if (locked()) { plan(3000); return Promise.resolve(); }
    takeLock();
    lastRun = Date.now(); dirty = false;
    state.busy = true; state.err = ""; state.status = 0; emit();
    var gist, changedAll = [];
    function finish(M) {
      set(PEND, null);
      set(BASE, JSON.stringify(M));
      state.last = Date.now(); set(LAST, String(state.last));
      state.n = Object.keys(M).length;
      react(changedAll);
    }
    /* doc = 원격 문서, B = 공통 조상. 올린 뒤 바로 앞 리비전이 읽은 것과 다르면
       그 사이 다른 기기가 올린 것을 덮은 것이므로, 그 리비전을 받아 (조상 = 처음 읽은 원격) 다시 합쳐 올린다. */
    function round(doc, B, tries) {
      takeLock();
      var res = mergeIn(doc.data, doc.meta, B, changedAll);
      if (!res.remoteDiff && doc.ok && !doc.force) return finish(res.M);   /* force: 지금 Gist엔 내 이전 업로드가 있으니 꼭 다시 올린다 */
      var body = JSON.stringify({ v: 1, updated: Date.now(), data: res.M, meta: res.MM });
      var files = {}; files[FILE] = { content: body };
      return api("PATCH", "/gists/" + gist.id, { files: files }).then(function (g) {
        var f = g && g.files && g.files[FILE];
        if (f && !f.truncated && f.content !== body) {
          /* 응답 맨 위가 내 업로드가 아님 = 내 뒤에 누가 또 씀. 지금 Gist를 다시 읽어, 처음 읽은 원격을 조상으로 합친다 */
          if (tries >= 4) return later(rev(g), doc.data);
          return api("GET", "/gists/" + gist.id).then(function (h) {
            return readDoc(h).then(function (head) { head.force = true; return round(head, doc.data, tries + 1); });
          });
        }
        var prev = g && g.history && g.history[1] && g.history[1].version;
        if (!doc.ver || !prev || prev === doc.ver) return finish(res.M);
        /* 바로 앞 리비전이 내가 읽은 게 아님 = 그 사이 다른 기기가 올린 것을 덮음 */
        if (tries >= 4) return later(prev, doc.data);
        var mine = rev(g);
        return api("GET", "/gists/" + gist.id + "/" + prev).then(readDoc).then(function (other) {
          if (!other.ok) return finish(res.M);
          other.ver = mine; other.force = true;   /* 다음 확인 기준: 방금 올린 내 리비전 */
          return round(other, doc.data, tries + 1);
        });
      });
    }
    /* 재시도를 다 써도 덮은 리비전을 잊지 않는다: BASE는 그대로 두고, 다음 동기화에서 그 리비전부터 다시 합친다 */
    function later(revId, base) {
      set(PEND, JSON.stringify({ rev: revId, base: base }));
      dirty = true; plan(5000); react(changedAll);
    }
    running = findGist().then(function (g) { gist = g; return readDoc(g); }).then(function (doc) {
      var B; try { B = JSON.parse(get(BASE) || "{}") || {}; } catch (e) { B = {}; }
      if (!plain(B)) B = {};
      if (!doc.ok) B = {};                      /* 원격 파일이 없거나 깨짐: 조상 없이 합쳐 이 기기 값을 지키고 파일을 고쳐 쓴다 */
      var pend = obj(get(PEND));
      if (pend && pend.rev && plain(pend.base) && doc.ok) {
        return api("GET", "/gists/" + gist.id + "/" + pend.rev).then(readDoc).then(function (other) {
          set(PEND, null);
          /* 1단계: 덮였던 리비전을 그때 조상 기준으로 이 기기에만 합친다. 2단계: 지금 Gist와 평소대로 합쳐 꼭 올린다 */
          if (other.ok) mergeIn(other.data, other.meta, pend.base, changedAll);
          doc.force = true;
          return round(doc, B, 0);
        }, function (e) { if (e && e.status === 404) { set(PEND, null); return round(doc, B, 0); } throw e; });
      }
      return round(doc, B, 0);
    }).catch(function (e) {
      dirty = true;
      if (e && e.limit) { pauseUntil = e.until; plan(pauseUntil - Date.now() + 1000); }
      state.err = e && e.status === 401 ? "토큰이 맞지 않거나 만료됐어요. 첫 화면에서 새 토큰을 넣어 주세요."
        : e && e.limit ? "GitHub 요청 한도에 걸렸어요. " + hmOf(e.until) + " 이후에 다시 맞춥니다."
        : e && e.status === 404 ? "토큰에 Gist 권한이 없어요. gist 권한으로 새 토큰을 만들어 주세요."
        : e && e.many ? "Gist가 너무 많아 동기화 파일을 찾지 못했어요. 새로 만들지 않고 멈춥니다."
        : navigator.onLine === false ? "오프라인이에요. 연결되면 다시 맞춥니다."
        : "동기화하지 못했어요" + (e && e.status ? " (" + e.status + ")" : "") + ". 잠시 뒤 다시 맞춥니다.";
      state.status = e && e.status;
    }).then(function () {
      dropLock();
      state.busy = false; first = false; running = null; emit();
      if (again) { again = false; plan(1500); }
    });
    return running;
  }
  function hmOf(t) { var d = new Date(t); return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }

  /* 다른 기기 값이 들어와 이 페이지가 쓰는 값이 바뀌면 다시 불러와 반영 */
  function react(changed) {
    if (!changed.length) return;
    var data = changed.some(function (k) { return !isPos(k) && S.used(k); });
    var pos = first && !S.acted() && S.plainOpen && changed.some(function (k) { return k === S.POSKEY || (isPos(k) && S.used(k)); });
    if (!data && !pos) return;
    var g = K + "reload:" + location.pathname, t = 0;
    try { t = +sessionStorage.getItem(g) || 0; } catch (e) { }
    if (Date.now() - t < 20000) return;                  /* 다시 불러오기가 되풀이되지 않게 */
    try { sessionStorage.setItem(g, String(Date.now())); } catch (e) { }
    S.reloadSoon();
  }

  /* ---------- 언제 맞출지 ---------- */
  var timer = 0, due = 0;
  function plan(ms) {
    var at = Date.now() + ms;
    if (due && due <= at) return;
    due = at; clearTimeout(timer);
    timer = setTimeout(function () { due = 0; var gap = Date.now() - lastRun; if (gap < 5000) plan(5000 - gap); else sync(); }, ms);
  }
  var lastPosPlan = 0;
  function changed(k) {
    if (!token()) return;
    dirty = true;
    if (isPos(k)) { if (Date.now() - lastPosPlan > 60000) { lastPosPlan = Date.now(); plan(60000); } }   /* 위치는 1분에 한 번 */
    else plan(2000);
  }
  var started = false;
  function start() {
    if (!token() || started) return;
    started = true;
    sync();
    setInterval(function () { if (!document.hidden) sync(); }, 45000);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { if (dirty) sync(); }
      else if (Date.now() - lastRun > 5000) sync();
    });
    window.addEventListener("online", function () { sync(); });
  }

  /* ---------- 켜기 · 끄기 ---------- */
  function enable(tok) {
    tok = (tok || "").trim();
    if (!/^(ghp_|github_pat_|gho_)[A-Za-z0-9_]{20,}$/.test(tok)) { state.err = "토큰 모양이 아니에요. ghp_ 또는 github_pat_ 로 시작하는 값을 붙여 넣어 주세요."; emit(); return Promise.resolve(false); }
    set(TOKEN, tok); set(GIST, null); set(BASE, null); set(PEND, null);
    state.on = true; first = true; state.err = ""; state.status = 0;   /* 지난 실패의 401/404가 새 토큰을 끄지 않게 */
    return sync().then(function () {
      if (state.err && (state.status === 401 || state.status === 404)) { disable(true); return false; }
      started = false; start(); return true;
    });
  }
  function disable(keepErr) {
    [TOKEN, GIST, BASE, LAST, LOCK, PEND].forEach(function (k) { set(k, null); });
    state.on = false; state.last = 0; if (!keepErr) state.err = ""; emit();
  }

  window.Code_sync = { changed: changed, sync: sync, enable: enable, disable: disable, state: state };

  /* ---------- 첫 화면 패널 ---------- */
  function panel() {
    var box = document.getElementById("Code-sync");
    if (!box) return;
    var css = document.createElement("style");
    css.textContent =
      "#Code-sync{margin:30px 0 0;padding:14px 16px;border:1px solid var(--rule,#d5dce4);border-radius:8px;font-size:14px;line-height:1.55}" +
      "#Code-sync h2{margin:0 0 6px}#Code-sync p{margin:6px 0}#Code-sync .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}" +
      "#Code-sync input{flex:1 1 220px;min-width:0;min-height:40px;padding:0 10px;font:inherit;font-size:16px;border:1px solid var(--rule,#d5dce4);border-radius:6px;background:var(--paper,#fff);color:var(--text,#1c2632)}" +
      "#Code-sync button{min-height:40px;padding:0 14px;font:inherit;font-weight:600;border-radius:6px;border:1px solid var(--rule,#d5dce4);background:var(--chrome,#f3f5f8);color:var(--text,#1c2632);cursor:pointer}" +
      "#Code-sync button.main{background:var(--book,#1b5aa6);border-color:var(--book,#1b5aa6);color:#fff}" +
      "#Code-sync button:disabled{opacity:.55;cursor:default}" +
      "#Code-sync .st{font-weight:600}#Code-sync .on{color:var(--ok,#1f7a46)}#Code-sync .err{color:var(--bad,#c8262b)}" +
      "#Code-sync small,#Code-sync ol{color:var(--muted,#5a6776)}#Code-sync ol{margin:6px 0;padding-left:20px}";
    document.head.appendChild(css);
    function hm(t) { var d = new Date(t); return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }
    function draw() {
      var err = state.err ? '<p class="err" role="alert">' + state.err + "</p>" : "";
      if (state.on) {
        box.innerHTML = "<h2>기기 동기화</h2>" +
          '<p class="st on">켜짐' + (state.busy ? " · 맞추는 중…" : state.last ? " · 마지막으로 맞춘 시각 " + hm(state.last) : "") + "</p>" +
          "<p><small>북마크·메모·푼 문제·보던 곳이 내 GitHub 비공개 Gist에 저장돼 다른 기기와 맞춰집니다. 다른 기기에서도 같은 토큰을 넣으면 됩니다.</small></p>" + err +
          '<div class="row"><button type="button" class="main" data-a="now"' + (state.busy ? " disabled" : "") + '>지금 맞추기</button><button type="button" data-a="off">이 기기에서 끄기</button></div>';
      } else {
        box.innerHTML = "<h2>기기 동기화</h2>" +
          "<p>지금은 북마크·메모·푼 문제·보던 곳이 이 기기에만 저장됩니다. 내 GitHub 토큰을 넣으면 비공개 Gist에 저장해 다른 기기와 맞춥니다.</p>" +
          '<ol><li><a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=1-2-final%20sync" target="_blank" rel="noopener">GitHub 토큰 만들기</a>에서 <b>gist</b> 칸만 체크하고 만들기</li>' +
          "<li>나온 토큰(ghp_…)을 복사해 아래에 붙여 넣기. 기기마다 한 번씩.</li></ol>" +
          "<p><small>토큰은 이 브라우저에만 저장되고 사이트 코드에는 들어가지 않습니다. 같은 주소(dreamliner1923.github.io)의 다른 페이지도 이 브라우저 저장소를 읽을 수 있으니 gist 권한만 주세요.</small></p>" + err +
          '<form class="row"><input type="password" autocomplete="off" spellcheck="false" aria-label="GitHub 토큰" placeholder="ghp_… 토큰 붙여 넣기"><button type="submit" class="main"' + (state.busy ? " disabled" : "") + ">" + (state.busy ? "확인 중…" : "켜기") + "</button></form>";
      }
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-a]");
      if (!b) return;
      if (b.dataset.a === "now") sync();
      if (b.dataset.a === "off" && confirm("이 기기에서 동기화를 끌까요? 이 기기에 저장된 기록과 Gist는 그대로 남습니다.")) disable();
    });
    box.addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = box.querySelector("input");
      enable(inp && inp.value);
    });
    document.addEventListener("Code-sync", draw);
    draw();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { panel(); start(); });
  else { panel(); start(); }
})();
