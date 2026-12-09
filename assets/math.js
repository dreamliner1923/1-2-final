/* KaTeX 조판 도우미. KaTeX(auto-render)가 늦게 와도 나중에 한 번에 조판한다.
 * 조판 뒤, 칸보다 조금 넓은 블록 수식은 글자를 줄여 칸에 맞춘다(최소 72%). 그래도 넓으면 가로 스크롤. */
(function () {
  var pending = [];
  var opts = {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "\\[", right: "\\]", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false }
    ],
    throwOnError: false,
    strict: "ignore"
  };
  var MIN = 0.72;
  function fit(root) {
    var list = (root || document).querySelectorAll(".katex-display");
    Array.prototype.forEach.call(list, function (d) {
      d.style.fontSize = "";
      if (!d.clientWidth) return;                       /* 숨겨진 칸은 나중에 */
      var r = d.clientWidth / d.scrollWidth;
      if (r < 1) d.style.fontSize = Math.max(MIN, Math.floor(r * 100 - 1) / 100) + "em";
    });
  }
  window.fitMath = fit;
  function ready() { return typeof window.renderMathInElement === "function"; }
  window.typeset = function (el) {
    if (!el) return;
    if (ready()) { window.renderMathInElement(el, opts); fit(el); }
    else pending.push(el);
  };
  function flush() {
    if (!ready()) return false;
    var list = pending; pending = [];
    list.forEach(function (el) { window.renderMathInElement(el, opts); fit(el); });
    return true;
  }
  window.addEventListener("load", function () {
    if (flush()) return;
    var n = 0, t = setInterval(function () { if (flush() || ++n > 100) clearInterval(t); }, 100);
  });
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { fit(document); }, 150); });
})();
