/* 공업수학 기말 — 과제 문제와 풀이
 * 범위: 강의노트 #61~#134 (18.4 ~ 20.3). 과제: HW#2의 18.4, HW#3~#5 (19.1~19.6).
 * 풀이 규칙: 강의노트(중간+기말)에 나온 정리·방법만, 용어도 노트 그대로.
 * brief = 답안지에 쓰는 분량(식 위주, 영어), detail = 자세한 해설(한국어 + 노트 용어). */
window.EM = window.EM || {};

EM.sections = [
  { id: "18.4", title: "Cauchy's Integral Formulas", hw: "HW#2", page: 873, nums: [1, 3, 5, 7, 11, 23] },
  { id: "19.1", title: "Sequences and Series", hw: "HW#3", page: 882, nums: [5, 7, 9, 12, 13, 16, 18, 21, 23] },
  { id: "19.2", title: "Taylor Series", hw: "HW#3", page: 886, nums: [1, 3, 5, 10, 14, 16, 20, 25, 29] },
  { id: "19.3", title: "Laurent Series", hw: "HW#4", page: 894, nums: [1, 3, 5, 7, 8, 9, 10, 14, 15, 17, 18, 22, 23, 25] },
  { id: "19.4", title: "Zeros and Poles", hw: "HW#4", page: 897, nums: [1, 4, 7, 8, 9, 11, 13, 15, 17, 20, 21] },
  { id: "19.5", title: "Residues and Residue Theorem", hw: "HW#4", page: 902, nums: [1, 3, 5, 7, 9, 11, 13, 17, 20, 21, 23, 26, 27, 30, 31] },
  { id: "19.6", title: "Evaluation of Real Integrals", hw: "HW#5", page: 908, nums: [1, 3, 6, 8, 11, 13, 17, 22, 26, 34] }
];

EM.problems = {};

(function () {
  /* FIGURE 18.4.4: 8자 contour. 왼쪽 고리(z=0 둘레) 시계, 오른쪽 고리(z=2 둘레) 반시계 */
  var lem = Fig.lemniscate(1, 2, 1.55);
  var box = { x: [-1.7, 3.8], y: [-1.5, 1.5], w: 440 };
  var PI = Math.PI;

  function figContour() {
    return Fig.plane(box).axes({ ticks: [1] })
      .curve(lem, 0, 2 * PI, "c-book")
      .arrows(lem, [0.3 * PI, 0.7 * PI, 1.3 * PI, 1.7 * PI], "c-book")
      .dot(0, 0, "0", -14, 20).dot(2, 0, "2", -4, 20)
      .label(0.55, 1.05, "C", 0, 0, "it")
      .svg("8자 모양 contour C. 왼쪽 고리는 원점을, 오른쪽 고리는 2를 감싼다. 왼쪽 고리는 시계 방향, 오른쪽 고리는 반시계 방향");
  }
  function figSplit() {
    return Fig.plane(box).axes({ ticks: [1] })
      .curve(lem, PI / 2, 3 * PI / 2, "c-red")
      .arrows(lem, [0.7 * PI, 1.3 * PI], "c-red")
      .curve(lem, -PI / 2, PI / 2, "c-blue")
      .arrows(lem, [0.3 * PI, -0.3 * PI], "c-blue")
      .dot(0, 0, "0", -14, 20).dot(2, 0, "2", -4, 20)
      .label(-1.45, 1.2, "C_1 : clockwise", 0, 0, "it c-red")
      .label(3.75, 1.2, "C_2 : counterclockwise", 0, 0, "it c-blue", "end")
      .svg("C를 교차점에서 나눈 그림. C1은 원점을 감싸는 시계 방향 고리, C2는 2를 감싸는 반시계 방향 고리");
  }

  EM.problems["18.4-23"] = {
    sec: "18.4", num: 23,
    notes: ["#61 Thm 18.4.1", "#64 Thm 18.4.2", "#66 ex4 (C = C₁ + C₂)", "#109 (M1)/(M2)"],
    tags: [["orientation (−C)", "c-param"], ["analytic", "c-ana"], ["key result ∮dz/(z−z₀)ⁿ", "c-key"]],
    q: String.raw`
<p>Use Theorems 18.4.1 and 18.4.2, when appropriate, to evaluate the given integral along the indicated closed contour.</p>
$$\oint_C \frac{3z+1}{z(z-2)^2}\,dz;$$
<p>$C$ is given in FIGURE 18.4.4.</p>`,
    fig: figContour,
    figCaption: "FIGURE 18.4.4 Contour in Problem 23",
    answer: String.raw`$-\pi i$`,

    brief: function () { return String.raw`
<p>$f(z)=\dfrac{3z+1}{z(z-2)^2}$ is not analytic at $z=0,\ z=2$ ($z=0$ inside the left loop, $z=2$ inside the right loop).</p>
<p>$C$ is closed but not simple. $\Rightarrow$ decompose $C$ into simple closed contours $C_1,\ C_2$.</p>
<figure class="fig-wrap">${figSplit()}</figure>
<ul class="facts">
  <li>$C_1$ : encloses only $z=0$, <b class="pen-red">clockwise</b></li>
  <li>$C_2$ : encloses only $z=2$, counterclockwise</li>
</ul>
$$\oint_C f(z)\,dz\overset{\text{Thm 18.1.2 (iii)}}{=}\underbrace{\oint_{C_1}f(z)\,dz}_{I_1}+\underbrace{\oint_{C_2}f(z)\,dz}_{I_2}$$
<p class="step"><b>$I_1$</b> : $f_1(z)=\dfrac{3z+1}{(z-2)^2}$ is analytic within and on $C_1$ ($z=2$ is outside $C_1$), $z_0=0$</p>
$$f(z)=\frac{f_1(z)}{z-0}$$
<p>$C_1$ is clockwise $\Rightarrow$ $-C_1$ is counterclockwise (positive direction)</p>
$$\begin{aligned}I_1&\overset{\text{Thm 18.1.2 (iv)}}{=}-\oint_{-C_1}\frac{f_1(z)}{z-0}\,dz\\&\overset{\text{Thm 18.4.1}}{=}-2\pi i\,f_1(0)\\&=-2\pi i\cdot\frac{1}{4}=-\frac{\pi i}{2}\end{aligned}$$
<p class="step"><b>$I_2$</b> : $f_2(z)=\dfrac{3z+1}{z}=3+\dfrac{1}{z}$ is analytic within and on $C_2$ ($z=0$ is outside $C_2$), $z_0=2,\ n=1$</p>
$$f(z)=\frac{f_2(z)}{(z-2)^{1+1}}$$
$$f_2'(z)=-\frac{1}{z^2}\ \Rightarrow\ f_2'(2)=-\frac{1}{4}$$
$$\begin{aligned}I_2&\overset{\text{Thm 18.4.2}}{=}\frac{2\pi i}{1!}\,f_2'(2)\\&=2\pi i\cdot\left(-\frac{1}{4}\right)=-\frac{\pi i}{2}\end{aligned}$$
$$\begin{aligned}\therefore\ \oint_C\frac{3z+1}{z(z-2)^2}\,dz&=I_1+I_2\\&=-\frac{\pi i}{2}-\frac{\pi i}{2}=-\pi i\end{aligned}$$`; },

    detail: function () { return String.raw`
<h4>1. 어디서 analytic이 아닌가</h4>
<p>분모 $z(z-2)^2=0$ 에서 $z=0$, $z=2$. 이 두 점을 빼면 $f(z)=\dfrac{3z+1}{z(z-2)^2}$는 analytic이다. 두 점 모두 $C$의 고리 안에 있다 ($z=0$은 왼쪽 고리, $z=2$는 오른쪽 고리).</p>

<h4>2. Contour 읽기: 모양과 방향</h4>
<p>$C$는 8자처럼 자기 자신과 한 번 교차한다. 18.1의 type of curve (c) <b>closed but not simple</b>이다. Thm 18.4.1과 Thm 18.4.2는 둘 다 <span class="cond">$C$ is a simple closed contour</span>를 조건으로 하므로 $C$ 전체에 바로 쓸 수 없다.</p>
<p>그래서 노트 #66 ex4처럼 교차점에서 $C$를 simple closed contour 두 개 $C_1, C_2$로 나눈다. $C$가 $C_1$과 $C_2$의 union이므로 Thm 18.1.2 (iii)에 의해 적분도 두 적분의 합이다.</p>
<figure class="fig-wrap">${figSplit()}</figure>
<ul class="facts">
  <li><b>$C_1$ (왼쪽 고리)</b>: 위쪽 화살표는 오른쪽, 아래쪽 화살표는 왼쪽으로 간다 ⇒ <b class="pen-red">clockwise</b>. 안에는 $z=0$만 있다.</li>
  <li><b>$C_2$ (오른쪽 고리)</b>: 아래쪽 화살표는 오른쪽, 위쪽 화살표는 왼쪽으로 간다 ⇒ counterclockwise (positive direction). 안에는 $z=2$만 있다.</li>
</ul>
<p class="side">고리의 위쪽을 오른쪽으로 지나가면 시계 방향, 왼쪽으로 지나가면 반시계 방향이다.</p>
$$\oint_C f(z)\,dz=\underbrace{\oint_{C_1}f(z)\,dz}_{I_1}+\underbrace{\oint_{C_2}f(z)\,dz}_{I_2}$$

<h4>3. $I_1$: Cauchy's Integral Formula (Thm 18.4.1)</h4>
<p>$z_0=0$에 맞춰 나머지 인수를 $f_1$으로 묶는다.</p>
$$\frac{3z+1}{z(z-2)^2}=\frac{f_1(z)}{z-0},\qquad f_1(z)=\frac{3z+1}{(z-2)^2}$$
<p>정리의 조건을 하나씩 확인한다.</p>
<ol class="conds">
  <li><span class="cond">i) $f_1$ is analytic in a simply connected domain $D$</span>: $f_1$이 analytic이 아닌 점은 $z=2$뿐이고 $z=2$는 $C_1$ 밖에 있다. 그러므로 $C_1$과 그 내부를 포함하고 $z=2$는 포함하지 않는 simply connected domain $D$를 잡을 수 있고, $f_1$은 $D$에서 analytic이다.</li>
  <li><span class="cond">ii) $C_1$ is a simple closed contour lying entirely within $D$</span>: 위에서 잡은 $D$가 $C_1$을 포함한다.</li>
  <li><span class="cond">$z_0=0$ is a point within $C_1$</span>: 그림에서 확인.</li>
</ol>
<p>정리의 식 $f(z_0)=\dfrac{1}{2\pi i}\oint_C\dfrac{f(z)}{z-z_0}dz$ 는 positive direction(반시계) 적분이다. $C_1$은 clockwise이므로 Thm 18.1.2 (iv) $\int_{-C}=-\int_C$ 로 방향을 뒤집는다. $-C_1$은 반시계다.</p>
$$\begin{aligned}I_1&=\oint_{C_1}\frac{f_1(z)}{z-0}\,dz\\&=-\oint_{-C_1}\frac{f_1(z)}{z-0}\,dz\\&=-2\pi i\,f_1(0)\end{aligned}$$
$$f_1(0)=\frac{3\cdot 0+1}{(0-2)^2}=\frac{1}{4}\ \Rightarrow\ I_1=-\frac{\pi i}{2}$$

<h4>4. $I_2$: Cauchy's Integral Formula for Derivatives (Thm 18.4.2)</h4>
<p>$z_0=2$ 쪽 인수는 $(z-2)^2=(z-z_0)^{n+1}$ 꼴이므로 $n=1$. 나머지를 $f_2$로 묶는다.</p>
$$\frac{3z+1}{z(z-2)^2}=\frac{f_2(z)}{(z-2)^{1+1}}$$
$$f_2(z)=\frac{3z+1}{z}=3+\frac{1}{z}$$
<p>Thm 18.4.2를 적분에 대해 정리한 꼴을 쓴다.</p>
$$f^{(n)}(z_0)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz$$
$$\iff\ \oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz=\frac{2\pi i}{n!}\,f^{(n)}(z_0)$$
<ol class="conds">
  <li><span class="cond">i) $f_2$ is analytic in a simply connected domain $D$</span>: $f_2$가 analytic이 아닌 점은 $z=0$뿐이고 $C_2$ 밖에 있다. $C_2$와 그 내부를 포함하고 $z=0$은 포함하지 않는 simply connected domain에서 analytic.</li>
  <li><span class="cond">ii) $C_2$ is a simple closed contour within $D$</span>, <span class="cond">$z_0=2$ is interior to $C_2$</span>.</li>
  <li>$C_2$는 이미 counterclockwise이므로 부호를 바꾸지 않는다.</li>
</ol>
$$f_2'(z)=-\frac{1}{z^2},\qquad f_2'(2)=-\frac{1}{4}$$
$$I_2=\frac{2\pi i}{1!}\,f_2'(2)=2\pi i\cdot\left(-\frac{1}{4}\right)=-\frac{\pi i}{2}$$

<h4>5. 합치기</h4>
$$\begin{aligned}\oint_C\frac{3z+1}{z(z-2)^2}\,dz&=I_1+I_2\\&=-\frac{\pi i}{2}-\frac{\pi i}{2}=-\pi i\end{aligned}$$
<p class="side">교과서 답(ANS-41)과 같다.</p>

<h4>검산: Residue Theorem으로 (노트 #109의 (M2) 방식)</h4>
<p>$z=0$은 simple pole, $z=2$는 pole of order 2.</p>
$$\begin{aligned}\operatorname{Res}(f(z),0)&\overset{\text{Thm 19.5.1}}{=}\lim_{z\to 0}z\,f(z)\\&=\lim_{z\to 0}\frac{3z+1}{(z-2)^2}=\frac{1}{4}\end{aligned}$$
$$\begin{aligned}\operatorname{Res}(f(z),2)&\overset{\text{Thm 19.5.2}}{=}\frac{1}{1!}\lim_{z\to 2}\frac{d}{dz}\Big[(z-2)^2f(z)\Big]\\&=\lim_{z\to 2}\frac{d}{dz}\left(3+\frac{1}{z}\right)\\&=\lim_{z\to 2}\left(-\frac{1}{z^2}\right)=-\frac{1}{4}\end{aligned}$$
<p>각 고리에 Thm 19.5.3 (Residue Theorem)을 쓰되, $C_1$은 clockwise이므로 Thm 18.1.2 (iv)로 부호가 바뀐다.</p>
<p>$\oint_{C_1}f(z)\,dz=-2\pi i\operatorname{Res}(f(z),0)$, $\oint_{C_2}f(z)\,dz=2\pi i\operatorname{Res}(f(z),2)$</p>
$$\begin{aligned}\oint_C f(z)\,dz&=\oint_{C_1}f(z)\,dz+\oint_{C_2}f(z)\,dz\\&=-2\pi i\cdot\frac{1}{4}+2\pi i\cdot\left(-\frac{1}{4}\right)\\&=-\pi i\end{aligned}$$

<h4>자주 틀리는 곳</h4>
<ul class="pitfalls">
  <li>방향을 무시하고 둘 다 반시계로 계산하면 $\dfrac{\pi i}{2}-\dfrac{\pi i}{2}=0$ 이 나온다. 오답.</li>
  <li>$C$를 하나의 simple closed contour로 보고 정리를 바로 적용하는 것. 8자 곡선은 simple이 아니다.</li>
  <li>$I_2$에서 $f_2(z)=\dfrac{3z+1}{z}$ 대신 원래 함수 전체를 미분하는 것.</li>
</ul>`; }
  };
})();
