/* 미적2 해설 그림 (Claude Code 작성). assets/fig.js 의 Fig.plane 위에 영역 칠하기만 덧붙인다(공용 파일은 건드리지 않음). */
(function () {
  var P = Object.getPrototypeOf(Fig.plane({ x: [0, 1], y: [0, 1], w: 1 }));
  if (!P.area) P.area = function (pts, cls) {
    var self = this;
    this.parts.unshift('<path class="rg ' + (cls || "") + '" d="' + pts.map(function (p, i) {
      return (i ? "L" : "M") + self.X(p[0]) + " " + self.Y(p[1]);
    }).join("") + 'Z"/>');
    return this;
  };
  if (!document.getElementById("c2fig-css")) {
    var st = document.createElement("style"); st.id = "c2fig-css";
    st.textContent = "svg.fig .rg{fill:rgba(27,90,166,.16);stroke:none}svg.fig .rg.c-red{fill:rgba(200,38,43,.14)}" +
      "svg.fig .cv.dash{stroke-dasharray:6 5;stroke-width:1.6}svg.fig .lab.sm{font-size:13px;font-family:var(--sans)}";
    document.head.appendChild(st);
  }
  var PI = Math.PI, cos = Math.cos, sin = Math.sin, sqrt = Math.sqrt;
  function S(fn, t0, t1, n) { var a = []; n = n || 80; for (var k = 0; k <= n; k++) a.push(fn(t0 + (t1 - t0) * k / n)); return a; }
  function pol(rf) { return function (t) { var r = rf(t); return [r * cos(t), r * sin(t)]; }; }
  function seg(a, b) { return function (t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }; }
  function plane(x, y, w) { return Fig.plane({ x: x, y: y, w: w || 300 }).axes(); }

  window.C2F = {
    f10: function () {
      return plane([-0.8, 7.2], [-0.8, 3.9]).area([[0, 0], [6, 0], [0, 3]])
        .curve(seg([0, 3], [6, 0]), 0, 1, "c-book").dot(6, 0, "6", -4, 20).dot(0, 3, "3", -16, 4)
        .label(3.2, 1.9, "x+2y=6", 4, -4, "sm").label(1.4, 0.9, "T", 0, 0, "it").svg("x축, y축, x+2y=6 으로 둘러싸인 삼각형 T");
    },
    f2: function () {
      return plane([-0.25, 1.4], [-0.25, 1.3], 260).area([[0, 0], [1, 0], [1, 1]])
        .curve(seg([0, 0], [1.15, 1.15]), 0, 1, "c-book").curve(seg([1, 0], [1, 1.15]), 0, 1, "c-book")
        .label(0.9, 1.05, "y=x", -50, 0, "sm").label(1, 0.5, "x=1", 6, 0, "sm").label(0.7, 0.3, "D", 0, 0, "it")
        .svg("영역 0 ≤ y ≤ x ≤ 1");
    },
    f49: function () {
      var c = function (y) { return [y * y * y * y / 16, y]; };
      return plane([-0.25, 1.5], [-0.3, 2.4], 240).area([[0, 0]].concat(S(c, 0, 2)).concat([[0, 2]]))
        .curve(c, 0, 2.2, "c-book").curve(seg([0, 2], [1.3, 2]), 0, 1, "c-book")
        .label(1, 2, "(1, 2)", -52, -6, "sm").label(0.75, 1.5, "x=y⁴/16", 8, 10, "sm").label(0.2, 1.75, "D", 0, 0, "it")
        .svg("영역 0 ≤ x ≤ y⁴/16, 0 ≤ y ≤ 2");
    },
    f54: function () {
      var c = function (x) { return [x, x * x]; };
      return plane([-0.4, 2.6], [-0.5, 4.6], 220).area([[0, 0]].concat(S(c, 0, 2)).concat([[2, 0]]))
        .curve(c, 0, 2.1, "c-book").curve(seg([2, 0], [2, 4.4]), 0, 1, "c-book")
        .label(1.3, 1.7, "y=x²", -54, 0, "sm").label(2, 2.4, "x=2", 6, 0, "sm").label(1.4, 0.7, "D", 0, 0, "it")
        .svg("영역 0 ≤ y ≤ x², 0 ≤ x ≤ 2");
    },
    f3: function () {
      var a = PI / 6, c = function (t) { return [2 * cos(t), 2 * sin(t)]; };
      return plane([-0.4, 2.6], [-0.4, 2.3], 260).area([[0, 0]].concat(S(c, 0, a)))
        .curve(c, 0, PI / 2, "c-book dash").curve(seg([0, 0], [2.2 * cos(a), 2.2 * sin(a)]), 0, 1, "c-book")
        .dot(sqrt(3), 1, "(√3, 1)", 6, -6).label(1.2, 0.2, "θ=π/6", 0, 0, "sm").label(2, 0, "r=2", 6, 18, "sm")
        .svg("부채꼴 0 ≤ θ ≤ π/6, 0 ≤ r ≤ 2");
    },
    f24: function () {
      var c = pol(function (t) { return 2 * cos(t); });
      var reg = [[1, 0], [2, 0]].concat(S(c, 0, PI / 4)).concat([[1, 1]]);
      return plane([-0.3, 2.9], [-0.4, 1.5], 280).area(reg)
        .curve(c, 0, PI / 2, "c-book dash").curve(seg([1, 0], [1, 1.3]), 0, 1, "c-book")
        .curve(seg([0, 0], [1.4, 1.4]), 0, 1, "c-red").label(1.25, 1.25, "θ=π/4", 6, 0, "c-red")
        .label(1, 0, "x=1 (r=secθ)", -30, 18, "sm").label(2, 0.4, "r=2cosθ", 4, 0, "sm").svg("x=1 과 원 r=2cosθ 사이, θ 는 0 부터 π/4");
    },
    f41: function () {
      var card = pol(function (t) { return 1 - cos(t); });
      var circ = function (s) { return [-1 + cos(s), sin(s)]; };
      return plane([-2.5, 0.8], [-0.4, 1.7], 300).area(S(card, 0, PI).concat(S(circ, PI, 0)))
        .curve(card, 0, PI, "c-book").curve(circ, 0, PI, "c-red")
        .label(-1.3, 1.3, "r=1−cosθ", 0, -4, "sm").label(-1, 0.4, "r=−2cosθ", -30, 0, "c-red").svg("심장형 안, 원 (x+1)²+y²=1 밖, y ≥ 0");
    },
    f52: function () {
      var c = pol(function (t) { return cos(2 * t); });
      return plane([-1.2, 1.3], [-1.2, 1.2], 240).area(S(c, -PI / 4, PI / 4)).curve(c, 0, 2 * PI, "c-book", 360)
        .label(0.5, 0, "꽃잎 하나", 0, -6, "sm").svg("장미곡선 r=cos2θ, 오른쪽 꽃잎");
    },
    f19: function () {
      var c = pol(function (t) { return 2 * cos(t); });
      return plane([-0.4, 2.5], [-1.3, 1.3], 230).area(S(c, -PI / 2, PI / 2)).curve(c, -PI / 2, PI / 2, "c-book")
        .label(1.4, 1, "r=2cosθ", 4, -4, "sm").svg("원판 x²+y² ≤ 2x");
    },
    f32: function () {
      var c = pol(function (t) { return 2 * sin(t); });
      return plane([-1.4, 1.6], [-0.4, 2.5], 220).area(S(c, 0, PI)).curve(c, 0, PI, "c-book")
        .label(0.9, 1.7, "r=2sinθ", 4, -4, "sm").svg("원판 x²+(y−1)² ≤ 1");
    },
    f34: function () {
      var c = pol(function (t) { return 2 * sin(t); }), big = function (t) { return [2 * cos(t), 2 * sin(t)]; };
      return plane([-2.4, 2.6], [-2.4, 2.5], 240).area(S(c, 0, PI)).curve(c, 0, PI, "c-book").curve(big, 0, 2 * PI, "c-book dash")
        .label(0, 1, "r=2sinθ", 0, 5, "sm", "middle").label(1.4, -1.4, "r=2 (구의 적도)", 6, 10, "sm").svg("밑면: 원판 r ≤ 2sinθ, 구 반지름 2");
    },
    f39: function () {
      var up = function (x) { return [x, sqrt(x)]; }, lo = function (x) { return [x, x * x]; };
      return plane([-0.25, 1.7], [-0.25, 1.35], 240).area(S(lo, 0, 1).concat(S(up, 1, 0)))
        .curve(lo, 0, 1.12, "c-book").curve(up, 0, 1.25, "c-book")
        .label(1.05, 1.15, "y=x²", 6, 0, "sm").label(1.2, 1.05, "x=y²", 4, 22, "sm").label(0.45, 0.42, "D", 0, 0, "it").svg("y=x² 과 x=y² 사이 영역");
    },
    f48: function () {
      var c = function (y) { return [y * y, y]; };
      return plane([-0.3, 1.5], [-1.3, 1.3], 230).area(S(c, -1, 1)).curve(c, -1.1, 1.1, "c-book").curve(seg([1, -1.2], [1, 1.2]), 0, 1, "c-book")
        .label(0.6, 0.8, "x=y²", -50, -4, "sm").label(1, 0.3, "x=1", 6, 0, "sm").label(0.6, 0, "D", 0, 0, "it").svg("밑면 y² ≤ x ≤ 1");
    },
    f68: function () {
      var c = function (y) { return [y * y, y]; }, rgt = seg([4, 2], [4, -2]), ccw = function (t) { return [t * t, -t]; };
      return plane([-0.5, 4.8], [-2.5, 2.6], 260).area(S(c, -2, 2))
        .curve(ccw, -2, 2, "c-book").curve(seg([4, -2], [4, 2]), 0, 1, "c-book")
        .arrows(seg([4, -2], [4, 2]), [0.5], "c-book").arrows(ccw, [0.9, -1.2], "c-book")
        .label(1.5, 1.2, "x=y²", -40, -6, "sm").label(4, 0, "x=4", 6, 0, "sm").label(2.4, 0, "D", 0, 0, "it").svg("x=y² 와 x=4 사이 영역, 경계는 반시계");
    },
    f64: function () {
      var c = function (x) { return [x, sqrt(x)]; }, back = function (t) { return [1 - t, sqrt(1 - t)]; };
      return plane([-0.25, 1.4], [-0.3, 1.3], 240).area([[0, 0], [1, 0]].concat(S(c, 1, 0)))
        .curve(seg([0, 0], [1, 0]), 0, 1, "c-book").curve(seg([1, 0], [1, 1]), 0, 1, "c-book").curve(back, 0, 1, "c-book")
        .arrows(seg([0, 0], [1, 0]), [0.5], "c-book").arrows(seg([1, 0], [1, 1]), [0.5], "c-book").arrows(back, [0.5], "c-book")
        .label(0.45, 0.8, "y=√x", -10, -8, "sm").label(0.6, 0.3, "D", 0, 0, "it").svg("0 ≤ y ≤ √x, 0 ≤ x ≤ 1, 경계는 양의 방향");
    },
    f87: function () {
      var C = function (t) { return [3 * cos(t), 3 * sin(t)]; }, E = function (t) { return [2 * cos(t) * 0.6, sin(t) * 0.6]; };
      return plane([-3.6, 3.8], [-3.5, 3.6], 260).curve(C, 0, 2 * PI, "c-book").arrows(C, [PI / 4], "c-book")
        .curve(E, 0, 2 * PI, "c-red").arrows(E, [PI / 2], "c-red")
        .label(2.2, 2.2, "C", 6, -4, "it").label(0.9, 0.5, "C′ (타원)", 4, -6, "c-red").label(-3.4, -3.2, "축척 무시", 0, 0, "sm")
        .svg("원점을 감싸는 큰 원 C 와 작은 타원 C′, 둘 다 반시계");
    }
  };
})();

/* 해설용 평면 그림 (2026-12-12 추가, Claude Code 작성). 문제·예제 데이터의 g 목록에서 ["svg", 이름, 설명] 으로 부른다. */
(function () {
  var PI = Math.PI, cos = Math.cos, sin = Math.sin, sqrt = Math.sqrt;
  function S(fn, t0, t1, n) { var a = []; n = n || 80; for (var k = 0; k <= n; k++) a.push(fn(t0 + (t1 - t0) * k / n)); return a; }
  function seg(a, b) { return function (t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }; }
  function circ(cx, cy, r) { return function (t) { return [cx + r * cos(t), cy + r * sin(t)]; }; }
  function plane(x, y, w) { return Fig.plane({ x: x, y: y, w: w || 300 }).axes(); }
  function poly(p, pts, arrow) {
    for (var i = 0; i < pts.length; i++) { var s = seg(pts[i], pts[(i + 1) % pts.length]); p.curve(s, 0, 1, "c-book"); if (arrow) p.arrows(s, [0.5], "c-book"); }
    return p;
  }
  Object.assign(window.C2F, {
    g7: function () {
      return poly(plane([-0.6, 4.9], [-0.6, 3.9], 270).area([[0, 0], [PI, PI], [0, PI]]), [[0, 0], [PI, PI], [0, PI]])
        .label(2.2, 2.2, "y=x", 8, 10, "sm").label(1.4, PI, "y=π", 0, -8, "sm").label(0.9, 2.1, "D", 0, 0, "it")
        .dot(PI, PI, "(π, π)", 6, -4).svg("영역 0 ≤ x ≤ y ≤ π (삼각형)");
    },
    g31: function () {
      var r = sqrt(PI);
      return poly(plane([-0.35, 1.6], [-0.35, 2.2], 220).area([[0, 0], [1, r], [0, r]]), [[0, 0], [1, r], [0, r]])
        .label(0.55, 0.95, "y=√π x", 10, 12, "sm").label(0.45, r, "y=√π", 0, -8, "sm").label(0.32, 1.35, "D", 0, 0, "it")
        .dot(1, r, "(1, √π)", 6, 4).svg("영역 0 ≤ x ≤ 1, √π x ≤ y ≤ √π");
    },
    g36: function () {
      return plane([-0.25, 1.45], [-0.25, 1.35], 240).area([[0, 0], [1, 0], [1, 1]]).area([[0, 0], [1, 1], [0, 1]], "c-red")
        .curve(seg([0, 0], [1, 1]), 0, 1, "c-book").curve(seg([1, 0], [1, 1]), 0, 1, "c-book").curve(seg([0, 1], [1, 1]), 0, 1, "c-book")
        .label(0.68, 0.3, "f = x", 0, 0, "sm").label(0.12, 0.72, "f = y", 0, 0, "sm").label(1, 1, "y=x", 6, -4, "sm")
        .svg("정사각형을 y=x 로 나눔: 아래쪽 f=x, 위쪽 f=y");
    },
    g37: function () {
      var c = function (y) { return [y * y, y]; };
      return plane([-0.25, 1.5], [-0.25, 1.35], 240).area(S(c, 0, 1).concat([[1, 0]]))
        .curve(c, 0, 1.12, "c-book").curve(seg([1, 0], [1, 1.2]), 0, 1, "c-book")
        .label(0.45, 0.67, "x=y²", -52, -4, "sm").label(1, 0.5, "x=1", 6, 0, "sm").label(0.68, 0.38, "D", 0, 0, "it")
        .svg("영역 y² ≤ x ≤ 1, 0 ≤ y ≤ 1");
    },
    g43: function () {
      return poly(plane([-0.5, 3.9], [-0.5, 2.2], 260).area([[0, 0], [PI, 0], [PI, PI / 2]]), [[0, 0], [PI, 0], [PI, PI / 2]])
        .label(1.6, 0.8, "x=2y", -46, -6, "sm").label(PI, 0.8, "x=π", 6, 0, "sm").label(2.3, 0.45, "D", 0, 0, "it")
        .dot(PI, PI / 2, "(π, π/2)", -30, -10).svg("영역 0 ≤ y ≤ π/2, 2y ≤ x ≤ π");
    },
    g15: function () {
      var c = circ(0, 0, 1);
      return plane([-0.3, 1.4], [-0.3, 1.35], 220).area([[0, 0]].concat(S(c, 0, PI / 2)))
        .curve(c, 0, PI / 2, "c-book").label(0.75, 0.75, "x²+y²=1", 4, -6, "sm").label(0.35, 0.35, "D", 0, 0, "it")
        .label(0.5, 0, "0 ≤ θ ≤ π/2, 0 ≤ r ≤ 1", 0, 34, "sm", "middle").svg("1사분면 단위원판");
    },
    g47: function () {
      var c = function (x) { return [x, sin(x)]; };
      return plane([-0.3, 2.1], [-0.3, 1.35], 260).area([[0, 0]].concat(S(c, 0, PI / 2)).concat([[PI / 2, 0]]))
        .curve(c, 0, PI / 2 + 0.15, "c-book").curve(seg([PI / 2, 0], [PI / 2, 1.15]), 0, 1, "c-book")
        .label(0.7, 1.1, "y=sin x  (x=arcsin y)", 0, 0, "sm").label(PI / 2, 0.5, "x=π/2", 6, 0, "sm").label(1.1, 0.35, "D", 0, 0, "it")
        .svg("영역 0 ≤ y ≤ sin x, 0 ≤ x ≤ π/2");
    },
    g56: function () {
      var o = circ(0, 0, 3), i = circ(0, 0, 1), a = PI / 4;
      return plane([-0.5, 4.5], [-0.5, 2.8], 270).area(S(i, 0, a).concat(S(o, a, 0)))
        .curve(o, 0, PI / 2, "c-book dash").curve(i, 0, PI / 2, "c-book dash").curve(seg([0, 0], [3.3 * cos(a), 3.3 * sin(a)]), 0, 1, "c-book")
        .curve(o, 0, a, "c-book").curve(i, 0, a, "c-book")
        .label(2.4, 2.4, "y=x (θ=π/4)", 4, -2, "sm").label(3, 0, "r=3", -6, 18, "sm").label(1, 0, "r=1", -6, 18, "sm").label(1.9, 0.75, "D", 0, 0, "it")
        .svg("고리 부채꼴 1 ≤ r ≤ 3, 0 ≤ θ ≤ π/4");
    },
    g63: function () {
      var E = function (t) { return [2 * cos(t), 3 * sin(t)]; }, c = circ(0, 0, 0.6);
      return plane([-2.7, 4.6], [-3.5, 3.7], 260).curve(E, 0, 2 * PI, "c-book").arrows(E, [PI / 4, 5 * PI / 4], "c-book")
        .curve(c, 0, 2 * PI, "c-red dash").arrows(c, [PI / 2], "c-red").dot(0, 0)
        .label(2, 0, "C", 8, -8, "it").label(0.42, 0.42, "C′", 2, -6, "it").label(1.5, 2.0, "x²/4+y²/9=1", 8, -6, "sm")
        .label(0, 0, "F 가 정의되지 않는 점", 8, 26, "sm").svg("타원 C 와 원점을 감싼 작은 원 C′");
    },
    g75: function () {
      var c = function (x) { return [x, x * x]; };
      return plane([-2.3, 2.9], [-0.5, 4.6], 240).curve(c, -1, 2, "c-book").arrows(c, [0, 1.3], "c-book")
        .dot(-1, 1, "(−1, 1)", -46, 0).dot(2, 4, "(2, 4)", -46, 4).label(1.4, 1.96, "y=x²", 8, 6, "sm").label(0.6, 0.36, "C", -4, -12, "it")
        .svg("포물선 y=x² 위 (−1,1) 에서 (2,4) 까지");
    },
    g81: function () {
      var P = [[0, 0], [3, 1], [4, 3], [2, 8], [1, 5]];
      var p = poly(plane([-1.6, 5.9], [-0.9, 8.9], 220).area(P), P, true);
      [["(0,0)", -36, 16], ["(3,1)", 8, 14], ["(4,3)", 8, 4], ["(2,8)", 8, -4], ["(1,5)", -42, 0]].forEach(function (l, k) { p.dot(P[k][0], P[k][1], l[0], l[1], l[2]); });
      return p.svg("꼭짓점 (0,0),(3,1),(4,3),(2,8),(1,5) 인 오각형, 반시계 방향");
    },
    g92: function () {
      var c = circ(0, 0, 1);
      return plane([-0.3, 1.45], [-0.3, 1.35], 210).curve(c, 0, PI / 2, "c-book").arrows(c, [PI / 4], "c-book")
        .dot(1, 0, "(1, 0)", -10, 20).dot(0, 1, "(0, 1)", 8, -4).label(0.71, 0.71, "C", 8, -4, "it").svg("단위원 위 (1,0) 에서 (0,1) 까지");
    },
    ge1431b: function () {
      var c = circ(0, 0, 1);
      return plane([-1.4, 1.5], [-0.3, 1.35], 250).area(S(c, 0, PI)).curve(c, 0, PI, "c-book")
        .label(0.75, 0.75, "y=√(1−x²)", 4, -6, "sm").label(0, 0.4, "D", 0, 0, "it").svg("윗반원판 0 ≤ r ≤ 1, 0 ≤ θ ≤ π");
    },
    ge1541a: function () {
      var P = [[0, 0], [1, 0], [0, 1]];
      return poly(plane([-0.3, 1.4], [-0.3, 1.35], 210).area(P), P, true).dot(1, 0, "(1, 0)", -10, 20).dot(0, 1, "(0, 1)", 8, -2)
        .label(0.6, 0.55, "y=1−x", 6, -4, "sm").label(0.3, 0.3, "D", 0, 0, "it").svg("삼각형 (0,0)→(1,0)→(0,1)→(0,0)");
    },
    ge1543a: function () {
      var o = circ(0, 0, 2), i = function (t) { return [cos(PI - t), sin(PI - t)]; };
      var p = plane([-2.6, 2.7], [-0.4, 2.4], 260).area(S(o, 0, PI).concat(S(function (t) { return [cos(t), sin(t)]; }, PI, 0)));
      p.curve(o, 0, PI, "c-book").arrows(o, [PI / 2], "c-book").curve(i, 0, PI, "c-book").arrows(i, [PI / 2], "c-book")
        .curve(seg([1, 0], [2, 0]), 0, 1, "c-book").arrows(seg([1, 0], [2, 0]), [0.5], "c-book")
        .curve(seg([-2, 0], [-1, 0]), 0, 1, "c-book").arrows(seg([-2, 0], [-1, 0]), [0.5], "c-book");
      return p.label(1.45, 1.45, "r=2", 4, -6, "sm").label(0, 1, "r=1", 6, -6, "sm").label(-1.4, 0.75, "D", 0, 0, "it")
        .svg("반고리 영역 1 ≤ r ≤ 2, y ≥ 0 과 양의 방향 경계");
    },
    ge1492b: function () {
      var P = [[1, 0], [2, 0], [0, -2], [0, -1]];
      return poly(plane([-1.5, 2.7], [-2.5, 0.7], 240).area(P), P)
        .dot(1, 0, "(1,0)", -16, -8).dot(2, 0, "(2,0)", -4, -8).dot(0, -2, "(0,−2)", 8, 6).dot(0, -1, "(0,−1)", 8, 2)
        .label(0.7, -0.75, "R", 0, 0, "it").label(1.6, -1.3, "x−y=2", 6, 4, "sm").label(0.5, -0.5, "x−y=1", -62, -6, "sm").svg("꼭짓점 (1,0),(2,0),(0,−2),(0,−1) 인 사다리꼴");
    },
    ge1543b: function () {
      var C = function (t) { return [(1.9 + 0.35 * sin(3 * t)) * cos(t), (1.6 + 0.3 * cos(2 * t)) * sin(t)]; }, c = circ(0, 0, 0.55);
      return plane([-2.5, 2.7], [-2.2, 2.3], 250).area(S(C, 0, 2 * PI).concat(S(function (t) { return [0.55 * cos(-t), 0.55 * sin(-t)]; }, 0, 2 * PI)))
        .curve(C, 0, 2 * PI, "c-book").arrows(C, [PI / 3], "c-book").curve(c, 0, 2 * PI, "c-red").arrows(function (t) { return [0.55 * cos(-t), 0.55 * sin(-t)]; }, [PI / 2], "c-red")
        .dot(0, 0).label(1.4, 1.3, "C", 6, -4, "it").label(0.4, 0.4, "C′", 4, -6, "it").label(-1.2, -0.6, "D", 0, 0, "it")
        .svg("원점을 감싼 곡선 C 와 안쪽 작은 원 C′ 사이 영역 D");
    }
  });
})();
