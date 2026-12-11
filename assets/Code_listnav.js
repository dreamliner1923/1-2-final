/* 문제 목록 이동 도우미 (문제-해설 화면 공용)
 * - vstep: ↑↓로 목록 격자의 바로 위/아래 칸 문제로 이동
 * - reveal: 고른 문제가 왼쪽 목록에서 보이도록 목록을 스크롤 */
(function () {
  function rect(el) { return el.getBoundingClientRect(); }
  function cx(r) { return (r.left + r.right) / 2; }

  /* 지금 문제(.cur) 바로 위(dir<0) 또는 아래(dir>0) 줄에서 가로 위치가 가장 가까운 버튼 */
  function neighbor(dir) {
    var cur = document.querySelector("#list .nums button.cur");
    if (!cur) return null;
    var c = rect(cur), best = null, bestRow = Infinity, bestDx = Infinity;
    var btns = document.querySelectorAll("#list .nums button");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i]; if (b === cur || b.disabled) continue;
      var r = rect(b);
      var dy = dir > 0 ? r.top - c.bottom : c.top - r.bottom;
      if (dy < -2) continue;                    /* 같은 줄이거나 반대쪽 */
      var row = Math.round(dy), dx = Math.abs(cx(r) - cx(c));
      if (row < bestRow - 2 || (Math.abs(row - bestRow) <= 2 && dx < bestDx)) { best = b; bestRow = row; bestDx = dx; }
    }
    return best;
  }

  function reveal() {
    var d = document.getElementById("drawer"), cur = d && d.querySelector("#list .cur");
    if (!cur) return;
    var dr = rect(d);
    if (dr.right <= 0 || dr.width === 0) return;  /* 서랍이 닫혀 있음 */
    var head = d.querySelector(".dhead"), hh = head ? rect(head).height : 0;
    var c = rect(cur), top = dr.top + hh + 34, bot = dr.bottom - 12;   /* 34: 위쪽 단원 제목이 같이 보이게 */
    if (c.top < top) d.scrollTop += c.top - top;
    else if (c.bottom > bot) d.scrollTop += c.bottom - bot;
  }

  window.ListNav = { neighbor: neighbor, reveal: reveal };
})();
