/* 공업수학 선수개념 페이지(CLAUDE_final-prereq.html)의 각 기말 절 패널에
 * 같은 절의 과제 풀이·T/F로 가는 링크 줄을 덧붙인다.
 * 페이지의 내용·CSS는 건드리지 않고, 페이지의 색 변수(--ac, --line, --card)만 빌려 쓴다. */
(function () {
  "use strict";
  var HW = { "18.4": 1, "19.1": 1, "19.2": 1, "19.3": 1, "19.4": 1, "19.5": 1, "19.6": 1 }; /* 과제가 있는 절 */
  var css = document.createElement("style");
  css.textContent =
    ".Code-xl{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}" +
    ".Code-xl a{display:inline-flex;align-items:center;min-height:36px;padding:0 12px;border:1.5px solid var(--line);" +
    "border-radius:99px;background:var(--card);color:var(--ac);font-size:14px;font-weight:700;text-decoration:none}" +
    ".Code-xl a:focus-visible{outline:2px solid var(--ac);outline-offset:2px}" +
    "@media (pointer:coarse){.Code-xl a{min-height:44px}}";
  document.head.appendChild(css);

  Array.prototype.forEach.call(document.querySelectorAll("section.fin[id^='f']"), function (sec) {
    var m = /^f(\d\d)(\d)$/.exec(sec.id);          /* f184 -> 18.4 */
    if (!m) return;
    var no = m[1] + "." + m[2];
    var row = document.createElement("nav");
    row.className = "Code-xl";
    row.setAttribute("aria-label", no + " 다른 페이지");
    row.innerHTML =
      (HW[no] ? '<a href="solutions.html#sec=' + no + '">' + no + ' 과제 풀이</a>' : "") +
      '<a href="tf.html#sec=' + no + '">' + no + ' T/F</a>';
    var h2 = sec.querySelector("h2");
    if (h2 && h2.nextSibling) sec.insertBefore(row, h2.nextSibling); else sec.appendChild(row);
  });
})();
