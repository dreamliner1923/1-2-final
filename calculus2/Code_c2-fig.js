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
