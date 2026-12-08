/* KaTeX 조판 도우미. KaTeX(auto-render)가 늦게 와도 나중에 한 번에 조판한다. */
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
  function ready() { return typeof window.renderMathInElement === "function"; }
  window.typeset = function (el) {
    if (!el) return;
    if (ready()) window.renderMathInElement(el, opts);
    else pending.push(el);
  };
  function flush() {
    if (!ready()) return false;
    var list = pending; pending = [];
    list.forEach(function (el) { window.renderMathInElement(el, opts); });
    return true;
  }
  window.addEventListener("load", function () {
    if (flush()) return;
    var n = 0, t = setInterval(function () { if (flush() || ++n > 100) clearInterval(t); }, 100);
  });
})();
