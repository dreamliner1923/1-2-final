/* 복소평면 그림 도우미 (SVG 문자열을 만든다)
 * 좌표는 수학 좌표(x 오른쪽, y 위쪽). 곡선은 매개변수 함수 t -> [x, y].
 * 화살표는 곡선의 실제 진행 방향(t 증가 방향)으로 그린다 → 그림의 방향이 계산과 어긋나지 않는다. */
(function () {
  function fmt(v) { return Math.round(v * 10) / 10; }

  function Plane(o) {
    this.o = o;
    this.s = o.w / (o.x[1] - o.x[0]);
    this.h = (o.y[1] - o.y[0]) * this.s;
    this.parts = [];
  }
  Plane.prototype.X = function (x) { return fmt((x - this.o.x[0]) * this.s); };
  Plane.prototype.Y = function (y) { return fmt((this.o.y[1] - y) * this.s); };

  Plane.prototype.axes = function (opt) {
    opt = opt || {};
    var o = this.o, X = this.X.bind(this), Y = this.Y.bind(this);
    this.parts.push('<g class="ax">' +
      '<line x1="' + X(o.x[0]) + '" y1="' + Y(0) + '" x2="' + X(o.x[1]) + '" y2="' + Y(0) + '"/>' +
      '<line x1="' + X(0) + '" y1="' + Y(o.y[0]) + '" x2="' + X(0) + '" y2="' + Y(o.y[1]) + '"/>' +
      '<polygon points="' + X(o.x[1]) + ',' + Y(0) + ' ' + (X(o.x[1]) - 8) + ',' + (Y(0) - 4) + ' ' + (X(o.x[1]) - 8) + ',' + (Y(0) + 4) + '"/>' +
      '<polygon points="' + X(0) + ',' + Y(o.y[1]) + ' ' + (X(0) - 4) + ',' + (Y(o.y[1]) + 8) + ' ' + (X(0) + 4) + ',' + (Y(o.y[1]) + 8) + '"/>' +
      '</g>');
    this.parts.push('<text class="lab it" x="' + (X(o.x[1]) - 4) + '" y="' + (Y(0) + 18) + '" text-anchor="end">x</text>');
    this.parts.push('<text class="lab it" x="' + (X(0) + 8) + '" y="' + (Y(o.y[1]) + 12) + '">y</text>');
    var self = this;
    (opt.ticks || []).forEach(function (t) {
      self.parts.push('<line class="tick" x1="' + X(t) + '" y1="' + (Y(0) - 4) + '" x2="' + X(t) + '" y2="' + (Y(0) + 4) + '"/>');
    });
    return this;
  };

  Plane.prototype.curve = function (fn, t0, t1, cls, n) {
    n = n || 240;
    var d = "";
    for (var k = 0; k <= n; k++) {
      var p = fn(t0 + (t1 - t0) * k / n);
      d += (k ? "L" : "M") + this.X(p[0]) + " " + this.Y(p[1]);
    }
    this.parts.push('<path class="cv ' + (cls || "") + '" d="' + d + '"/>');
    return this;
  };

  Plane.prototype.arrows = function (fn, ts, cls) {
    var self = this;
    ts.forEach(function (t) {
      var p = fn(t), q = fn(t + 1e-4);
      var x = +self.X(p[0]), y = +self.Y(p[1]);
      /* 방향은 반올림 전 수학 좌표로 (화면 y는 아래로 증가하므로 부호 반대) */
      var dx = q[0] - p[0], dy = -(q[1] - p[1]);
      var L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      var a = 11, b = 5;               /* 길이, 반폭 */
      var tipx = x + dx * a / 2, tipy = y + dy * a / 2;
      var bx = x - dx * a / 2, by = y - dy * a / 2;
      self.parts.push('<polygon class="arw ' + (cls || "") + '" points="' +
        fmt(tipx) + ',' + fmt(tipy) + ' ' + fmt(bx - dy * b) + ',' + fmt(by + dx * b) + ' ' + fmt(bx + dy * b) + ',' + fmt(by - dx * b) + '"/>');
    });
    return this;
  };

  Plane.prototype.dot = function (x, y, label, dx, dy, cls) {
    this.parts.push('<circle class="pt ' + (cls || "") + '" cx="' + this.X(x) + '" cy="' + this.Y(y) + '" r="4"/>');
    if (label != null) this.label(x, y, label, dx == null ? -6 : dx, dy == null ? 18 : dy, cls);
    return this;
  };

  /* label: 문자열. "C_1" 처럼 _ 뒤 한 글자는 아래첨자로(라벨당 하나). 빈 tspan의 dy는 무시되므로 뒷부분을 감싸서 되돌린다 */
  Plane.prototype.label = function (x, y, str, dx, dy, cls, anchor) {
    var html = String(str).replace(/_(\w)(.*)$/, function (m, sub, rest) {
      return '<tspan dy="4" font-size="0.72em">' + sub + '</tspan>' + (rest ? '<tspan dy="-4">' + rest + '</tspan>' : '');
    });
    this.parts.push('<text class="lab ' + (cls || "") + '" x="' + fmt(+this.X(x) + (dx || 0)) + '" y="' + fmt(+this.Y(y) + (dy || 0)) + '"' +
      (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + html + '</text>');
    return this;
  };

  Plane.prototype.svg = function (aria) {
    return '<svg class="fig" viewBox="0 0 ' + this.o.w + ' ' + fmt(this.h) + '" role="img" aria-label="' + (aria || "") + '">' + this.parts.join("") + '</svg>';
  };

  window.Fig = {
    plane: function (o) { return new Plane(o); },
    /* 중심 (cx,0)의 lemniscate(8자): 오른쪽 끝에서 출발, t 증가 시
       오른쪽 고리는 반시계, 왼쪽 고리는 시계 방향으로 돈다. */
    lemniscate: function (cx, a, ys) {
      return function (t) {
        var s = Math.sin(t), c = Math.cos(t), d = 1 + s * s;
        return [cx + a * c / d, (ys || 1) * a * s * c / d];
      };
    }
  };
})();
