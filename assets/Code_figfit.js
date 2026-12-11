/* 문제 칸 그림 배치 (넓은 화면 전용)
 * 문제 글 + 그림이 한 화면(문제 칸 높이) 안에 다 들어오는 조건에서
 * 그림이 가장 크게 나오는 배치를 고른다.
 *   - 아래 배치: 글 아래에 그림 (가로로 넓은 그림, 세로로 긴 칸에 유리)
 *   - 옆 배치:   왼쪽 글(줄바꿈해서 좁게) + 오른쪽 그림 (세로로 긴 그림, 가로로 넓은 칸에 유리)
 * 좁은 화면(폰)은 페이지가 통째로 스크롤되므로 CSS 기본값(아래 배치)을 쓴다. */
(function () {
  var mq = window.matchMedia("(min-width: 760px)");
  var GAP = 20;          /* 옆 배치에서 글과 그림 사이 */
  var MAXSCALE = 2.2;    /* 그림을 원래 크기의 몇 배까지 키울지 */
  var current = null;

  function px(v) { return parseFloat(v) || 0; }
  function kids(pane, fig) { return Array.prototype.filter.call(pane.children, function (c) { return c !== fig; }); }

  function reset(pane) {
    pane.classList.remove("fig-js", "fig-side");
    pane.style.gridTemplateColumns = pane.style.gridTemplateRows = "";
    var fig = pane.querySelector(":scope > .fig-wrap");
    if (fig) {
      fig.style.gridRow = fig.style.display = "";
      var svg = fig.querySelector("svg.fig");
      if (svg) svg.style.width = svg.style.height = "";
    }
  }

  /* 글만 있을 때의 높이 (그림은 잠시 숨김) */
  function textHeight(pane, items) {
    var first = items[0], last = items[items.length - 1];
    var top = first.getBoundingClientRect().top - px(getComputedStyle(first).marginTop);
    var bot = last.getBoundingClientRect().bottom + px(getComputedStyle(last).marginBottom);
    return bot - top;
  }
  function mathOverflows(pane) {
    return Array.prototype.some.call(pane.querySelectorAll(".katex-display"), function (d) {
      return d.scrollWidth > d.clientWidth + 1;
    });
  }

  /* 메모 칸: 부수 기능이라 문제에서 떼어 문제 칸 맨 아래에 붙인다.
   * 남는 세로 공간만큼 위 여백을 늘린다 (글·그림 크기는 그대로). */
  function pinMemo(pane) {
    var memo = pane.querySelector(":scope > .memo");
    if (!memo) return;
    memo.style.marginTop = "";
    if (!mq.matches) return;
    var cs = getComputedStyle(pane), ms = getComputedStyle(memo);
    var r = pane.getBoundingClientRect();
    var contentBottom = r.top + pane.clientTop + pane.clientHeight - px(cs.paddingBottom);
    var memoBottom = memo.getBoundingClientRect().bottom + pane.scrollTop + px(ms.marginBottom);
    var extra = Math.floor(contentBottom - memoBottom);
    if (extra > 0) memo.style.marginTop = (px(ms.marginTop) + extra) + "px";
  }

  function layout(pane) {
    pane = pane || current;
    if (!pane) return;
    current = pane;
    var memo = pane.querySelector(":scope > .memo");
    if (memo) memo.style.marginTop = memo.style.display = "";
    reset(pane);
    if (mq.matches) place(pane);
    pinMemo(pane);
    watch(pane);
  }

  /* 칸 크기가 바뀌면(해설 가리기, 목록 열고 닫기 등) 다시 맞춘다 */
  var ro = window.ResizeObserver ? new ResizeObserver(function () { later(); }) : null, watched = null;
  function watch(pane) {
    if (!ro || watched === pane) return;
    if (watched) ro.unobserve(watched);
    ro.observe(pane);
    watched = pane;
  }

  function place(pane) {
    var fig = pane.querySelector(":scope > .fig-wrap");
    var svg = fig && fig.querySelector("svg.fig");
    if (!svg || !svg.viewBox || !svg.viewBox.baseVal || !svg.viewBox.baseVal.width) return;
    var vb = svg.viewBox.baseVal, ratio = vb.width / vb.height;
    /* 메모 칸은 그림 크기를 정할 때 빼고 잰다 (그림이 먼저, 메모는 남는 자리 맨 아래) */
    var memo = pane.querySelector(":scope > .memo");
    var items = kids(pane, fig).filter(function (c) { return c !== memo; });
    if (!items.length) return;

    var cs = getComputedStyle(pane);
    var W = pane.clientWidth - px(cs.paddingLeft) - px(cs.paddingRight);
    var H = pane.clientHeight - px(cs.paddingTop) - px(cs.paddingBottom);
    if (W < 200 || H < 200) return;

    pane.classList.add("fig-js");
    var cap = fig.querySelector("figcaption");
    var capH = cap ? cap.offsetHeight + 6 : 0;
    var maxW = vb.width * MAXSCALE;
    function size(availW, availH) {
      var w = Math.min(availW, availH * ratio, maxW);
      return w > 0 ? { w: w, h: w / ratio } : { w: 0, h: 0 };
    }

    var memoH = 0;
    if (memo) {
      memoH = memo.offsetHeight + px(getComputedStyle(memo).marginTop);
      memo.style.display = "none";
    }
    fig.style.display = "none";

    /* 1) 아래 배치 */
    if (window.fitMath) window.fitMath(pane);
    var stackText = textHeight(pane, items);
    var stack = size(W, H - stackText - capH - 16);
    var best = { mode: "stack", w: stack.w, h: stack.h, area: stack.w * stack.h };

    /* 2) 옆 배치: 글 칸 너비를 바꿔 보며 글이 칸 높이 안에 들어오는 경우만 */
    pane.classList.add("fig-side");
    var minT = Math.max(260, W * 0.34), maxT = W * 0.66;
    for (var t = minT; t <= maxT + 1; t += Math.max(16, W * 0.04)) {
      var tw = Math.round(t);
      pane.style.gridTemplateColumns = tw + "px minmax(0,1fr)";
      if (window.fitMath) window.fitMath(pane);
      if (mathOverflows(pane)) continue;
      if (textHeight(pane, items) > H) continue;
      var s = size(W - tw - GAP, H - capH);
      var area = s.w * s.h;
      /* 그림 크기가 거의 같으면 글 칸이 넓은 쪽(읽기 편함) */
      if (area > best.area * 1.03 || (best.mode === "side" && area >= best.area * 0.99)) {
        best = { mode: "side", w: s.w, h: s.h, area: area, tw: tw };
      }
    }

    fig.style.display = "";
    if (memo) memo.style.display = "";
    /* 아래 배치에서 메모까지 한 화면에 넣으려면 그림을 줄여야 하는데,
     * 15% 넘게 줄어야 하면 그림을 그대로 두고 메모는 스크롤 아래로 보낸다 */
    if (best.mode === "stack" && memo && best.h > 0) {
      var fit = size(W, H - stackText - capH - 16 - memoH);
      if (fit.w >= best.w * 0.85) { best.w = fit.w; best.h = fit.h; }
    }
    if (best.mode === "side") {
      pane.style.gridTemplateColumns = best.tw + "px minmax(0,1fr)";
      pane.style.gridTemplateRows = "repeat(" + items.length + ", auto) 1fr";
      fig.style.gridRow = "1 / span " + (items.length + 1);
    } else {
      pane.classList.remove("fig-side");
      pane.style.gridTemplateColumns = "";
    }
    if (window.fitMath) window.fitMath(pane);
    if (best.w > 0) {
      svg.style.width = Math.floor(best.w) + "px";
      svg.style.height = Math.floor(best.h) + "px";
    }
  }

  var rt;
  function later() { clearTimeout(rt); rt = setTimeout(function () { layout(); }, 120); }
  window.addEventListener("resize", later);
  window.addEventListener("load", later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);

  window.FigFit = {
    /* 문제를 새로 그린 뒤 부른다. KaTeX·글꼴이 늦게 와도 다시 맞춘다. */
    apply: function (pane) {
      current = pane;
      layout(pane);
      setTimeout(later, 400);
      setTimeout(later, 1500);
    }
  };
})();
