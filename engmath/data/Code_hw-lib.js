/* 교재 과제 풀이 공통 도우미 (Code_hw-*.js가 같이 쓴다)
 * 풀이는 단계 배열: e = 답안용(영어, 식), k = 자세히에만 붙는 한국어 설명. brief/detail이 같은 식을 공유한다. */
(function () {
  var PI = Math.PI;
  function mk(steps) {
    return {
      brief: function () { return steps.map(function (s) { return s.e; }).join(""); },
      detail: function () { return steps.map(function (s) { return s.e + (s.k ? '<p class="say">' + s.k + "</p>" : ""); }).join(""); }
    };
  }
  /* 원 contour |z - c| = r (반시계) + 극: [x, y, 라벨, dx, dy] — 안은 빨강, 밖은 검정 */
  function circ(cx, cy, r, inn, out, win) {
    var c = function (t) { return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
    var pts = inn.concat(out), xs = [cx - r, cx + r, 0], ys = [cy - r, cy + r, 0];
    pts.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); });
    var w = win || { x: [Math.min.apply(null, xs) - 0.8, Math.max.apply(null, xs) + 0.8], y: [Math.min.apply(null, ys) - 0.6, Math.max.apply(null, ys) + 0.6] };
    var P = Fig.plane({ x: w.x, y: w.y, w: 280 }).axes()
      .curve(c, 0, 2 * PI, "c-book").arrows(c, [PI / 4, 5 * PI / 4], "c-book")
      .label(cx + r * 0.71, cy + r * 0.71, "C", 6, -4, "it");
    inn.forEach(function (p) { P.label(p[0], p[1], "×", 0, 6, "c-red", "middle").label(p[0], p[1], p[2], p[3] == null ? 8 : p[3], p[4] == null ? -4 : p[4], "c-red"); });
    out.forEach(function (p) { P.label(p[0], p[1], "×", 0, 6, "", "middle").label(p[0], p[1], p[2], p[3] == null ? 8 : p[3], p[4] == null ? -4 : p[4]); });
    return P.svg("원 contour C (반시계). 빨간 점은 C 안, 검은 점은 C 밖");
  }
  EM.hw = {
    put: function (sec, num, o, steps) {
      var m = mk(steps); o.sec = sec; o.num = num; o.brief = m.brief; o.detail = m.detail;
      EM.problems[sec + "-" + num] = o;
    },
    circ: circ
  };
})();
