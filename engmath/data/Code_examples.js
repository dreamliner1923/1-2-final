/* 공업수학 강의노트(#61–#134) 예제 — 18.4, 19.1, 19.2
 * 문제: 교과서(Zill) 형식으로 다시 쓴 문장. brief = 노트 사진(EM.noteImgs), detail = 노트 풀이 그대로 + 말 설명(.say)
 * 노트에 없는 마무리 계산은 .add 상자에만 쓴다. tags = [표시 글자, 선수개념 카드 id] */
window.EM = window.EM || {};
EM.problems = EM.problems || {};
EM.sections = [
  { id: "18.4", title: "Cauchy's Integral Formulas", nums: ["ex1", "ex2", "ex4"] },
  { id: "19.1", title: "Sequences and Series", nums: ["ex0", "ex1", "ex2", "ex3", "ex4", "ex5"], labels: { ex0: "ex" } },
  { id: "19.2", title: "Taylor Series", nums: ["ex1", "ex2"] },
  { id: "19.3", title: "Laurent Series", nums: ["ex1", "ex2", "ex3", "ex4", "ex5", "ex6"] },
  { id: "19.4", title: "Zeros and Poles", nums: ["ex1", "ex2", "exz", "ex3", "ex4"], labels: { exz: "Ex" } },
  { id: "19.5", title: "Residues and Residue Theorem",
    nums: ["ex1", "ex2", "ex3", "x1", "x2", "x3", "x4", "ex4", "ex5", "ex6", "ex7", "ex8", "p18", "r2"],
    labels: { x1: "Extra①", x2: "Extra②", x3: "Extra③", x4: "Extra④", p18: "(18)", r2: "18.4ex2" } },
  { id: "19.6", title: "Evaluation of Real Integrals", nums: ["ex1", "x1", "ex2", "ex3", "ex4", "ex5", "x2"], labels: { x1: "Extra", x2: "Extra'" } },
  { id: "20.3", title: "Linear Fractional Transformation (LFT)", nums: ["ex2", "ex3", "ex4", "ex5"] }
];
EM.ex = function (id, o) {
  o.imgs = EM.noteImgs[id];
  o.num = id.split("-")[1];
  o.notes = o.imgs.map(function (m) { return "#" + m.page; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
  EM.problems[id] = o;
};

(function () {
  var PI = Math.PI;
  /* 18.4 ex4 그림: 위 고리 C2(i 둘레, 반시계), 아래 고리 C1(0 둘레, 시계). t 증가 방향이 실제 방향 */
  function vlem(t) { var s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [-1.7 * 1.2 * s * c / d, 0.5 + 1.2 * c / d]; }
  function fig184ex4() {
    return Fig.plane({ x: [-1.7, 1.7], y: [-1.0, 2.0], w: 300 }).axes()
      .curve(vlem, -PI, PI, "c-book")
      .arrows(vlem, [0.3 * PI, -0.3 * PI, 0.7 * PI, -0.7 * PI], "c-book")
      .dot(0, 0, "0", 8, 18).dot(0, 1, "i", 8, -6)
      .label(0.75, 1.45, "C_2", 0, 0, "it").label(0.65, -0.55, "C_1", 0, 0, "it")
      .svg("8자 contour C. 위 고리 C2는 i를 반시계로, 아래 고리 C1은 0을 시계로 돈다");
  }

  EM.ex("18.4-ex1", {
    head: "Example 1",
    q: String.raw`<p>Evaluate</p>$$\oint_C\frac{z^2-4z+4}{z+i}\,dz,$$<p>where $C$ is the circle $|z|=2$.</p>`,
    tags: [["circle |z−z₀|=ρ", "c-disk"], ["analytic", "c-ana"]],
    answer: String.raw`$2\pi(-4+3i)$`,
    detail: function () { return String.raw`
<p>Sol) $f(z)=z^2-4z+4$</p>
<p class="say">분모 $z+i$를 $z-z_0$ 꼴로 보면 $z_0=-i$. 나머지 분자 전체를 $f(z)$로 둔다.</p>
<p>$z_0=-i$ inside $C$.</p>
<p class="say">$|-i|=1<2$ 이므로 $-i$는 원 $|z|=2$ 안에 있다.</p>
<p>$f$ is analytic within and on $C$.</p>
<p class="say">$f$는 다항식이라 모든 점에서 analytic(entire). Thm 18.4.1의 조건이 모두 맞는다.</p>
<p>By Cauchy integral formula,</p>
$$\begin{aligned}\oint_C\frac{z^2-4z+4}{z+i}\,dz&=2\pi i\,f(-i)\\&=2\pi i\,(3+4i)\\&=2\pi(-4+3i)\end{aligned}$$
<p class="say">$f(-i)=(-i)^2-4(-i)+4=-1+4i+4=3+4i$. 그리고 $2\pi i(3+4i)=6\pi i+8\pi i^2=-8\pi+6\pi i=2\pi(-4+3i)$.</p>`; }
  });

  EM.ex("18.4-ex2", {
    head: "Example 2",
    q: String.raw`<p>Evaluate</p>$$\oint_C\frac{z}{z^2+9}\,dz,$$<p>where $C$ is the circle $|z-2i|=4$.</p>`,
    tags: [["circle |z−z₀|=ρ", "c-disk"], ["analytic", "c-ana"]],
    answer: String.raw`$\pi i$`,
    detail: function () { return String.raw`
<p>Sol) $z^2+9=(z+3i)(z-3i)$</p>
<p class="say">분모의 영점은 $\pm3i$. 원의 중심은 $2i$, 반지름 4.</p>
<p>$\Rightarrow$ only $3i$ inside $C$</p>
<p class="say">$|3i-2i|=1<4$ 이므로 안, $|-3i-2i|=5>4$ 이므로 밖.</p>
$$\oint_C\frac{z}{z^2+9}\,dz=\oint_C\frac{\;\frac{z}{z+3i}\;}{z-3i}\,dz$$
<p>Modified $f(z)=\dfrac{z}{z+3i}$ : analytic within and on $C$</p>
<p class="say">안에 있는 점 $3i$에 해당하는 인수 $z-3i$만 분모에 남기고, 나머지 $\frac{z}{z+3i}$를 $f$로 둔다. $f$가 analytic이 아닌 점 $-3i$는 $C$ 밖이므로 Thm 18.4.1을 쓸 수 있다.</p>
$$=2\pi i\,f(3i)=2\pi i\cdot\frac{3i}{6i}=\pi i$$`; }
  });

  EM.ex("18.4-ex4", {
    head: "Example 4",
    q: String.raw`<p>Evaluate</p>$$\oint_C\frac{z^3+3}{z(z-i)^2}\,dz,$$<p>where $C$ is the contour shown in the figure.</p>`,
    fig: fig184ex4, figCaption: "Contour C (C₁: clockwise, C₂: counterclockwise)",
    tags: [["orientation (−C)", "c-param"], ["analytic", "c-ana"]],
    answer: String.raw`$-I_1+I_2=-4\pi+12\pi i$`,
    detail: function () { return String.raw`
<p>Sol) Note that $C$ is not a simple closed contour.</p>
<p class="say">$C$는 8자처럼 자기 자신과 교차한다. Thm 18.4.1, 18.4.2는 simple closed contour에만 쓸 수 있다.</p>
<p>$C$ is decomposed into $C_1$ and $C_2$ (simple closed contours).</p>
$$\oint_C\frac{z^3+3}{z(z-i)^2}dz=\oint_{C_1}\frac{z^3+3}{z(z-i)^2}dz+\oint_{C_2}\frac{z^3+3}{z(z-i)^2}dz$$
$$=-\underbrace{\oint_{C_1}\frac{\frac{z^3+3}{(z-i)^2}}{z}dz}_{I_1}+\underbrace{\oint_{C_2}\frac{\frac{z^3+3}{z}}{(z-i)^2}dz}_{I_2}$$
<p class="say">그림에서 $C_1$(0을 감싼 아래 고리)은 시계 방향이라 앞에 $-$가 붙는다(Thm 18.1.2 (iv): $\int_{-C}=-\int_C$). $I_1$, $I_2$는 반시계 방향 적분이다. $C_1$ 안에는 $z=0$, $C_2$ 안에는 $z=i$만 있다.</p>
<p>• For $I_1$, $z_0=0$, $f(z)=\dfrac{z^3+3}{(z-i)^2}$</p>
<p>By Thm 18.4.1,</p>
$$I_1=\oint_{C_1}\frac{\frac{z^3+3}{(z-i)^2}}{z}dz=2\pi i\,f(0)=-6\pi i$$
<p class="say">$f(0)=\frac{3}{(-i)^2}=\frac{3}{-1}=-3$ 이므로 $2\pi i\cdot(-3)=-6\pi i$.</p>
<p>• For $I_2$, $z_0=i$, $n=1$, $f(z)=\dfrac{z^3+3}{z}$, $f'(z)=\dfrac{2z^3-3}{z^2}$</p>
<p class="say">$(z-i)^2=(z-z_0)^{n+1}$ 이므로 $n=1$. 몫의 미분: $\left(\frac{z^3+3}{z}\right)'=\frac{3z^2\cdot z-(z^3+3)}{z^2}=\frac{2z^3-3}{z^2}$.</p>
<p>By Thm 18.4.2,</p>
$$I_2=\oint_{C_2}\frac{\frac{z^3+3}{z}}{(z-i)^2}dz=\frac{2\pi i}{1!}f'(i)=2\pi i\,(3+2i)$$
<p class="say">$f'(i)=\frac{2i^3-3}{i^2}=\frac{-2i-3}{-1}=3+2i$.</p>
$$\therefore\ \oint_C\frac{z^3+3}{z(z-i)^2}dz=-I_1+I_2$$
<div class="add">$-I_1+I_2=6\pi i+2\pi i(3+2i)=6\pi i+6\pi i-4\pi=-4\pi+12\pi i$ (교재 18.4 Example 5의 답 $4\pi(-1+3i)$과 같다)</div>`; }
  });

  /* ---------- 19.1 ---------- */
  EM.ex("19.1-ex0", {
    head: "Example (1 + iⁿ)",
    q: String.raw`<p>Determine whether the sequence $\{1+i^n\}$ converges or diverges.</p>`,
    tags: [["polar form", "c-polar"], ["limit", "c-lim"]],
    answer: "Divergent",
    detail: function () { return String.raw`
<p>ex) $1+i^n$</p>
$$\begin{aligned}n=1&\Rightarrow 1+i\\ n=2&\Rightarrow 1-1=0\\ n=3&\Rightarrow 1-i\\ n=4&\Rightarrow 2\\ n=5&\Rightarrow 1+i\end{aligned}$$
<p class="say">$i^n$은 $i,-1,-i,1$을 4개 주기로 반복한다. 그래서 수열은 $1+i,\,0,\,1-i,\,2$를 계속 돌 뿐, 한 값 $L$로 다가가지 않는다.</p>
<p>$\Rightarrow$ Divergent</p>
<p class="say">수렴의 정의: $\lim_{n\to\infty}z_n=L$, 즉 $\forall\varepsilon>0,\ \exists N$ s.t. $|z_n-L|<\varepsilon$ whenever $n>N$. 네 값이 번갈아 나오므로 어떤 $L$도 이 조건을 만족하지 못한다.</p>`; }
  });

  EM.ex("19.1-ex1", {
    head: "Example 1",
    q: String.raw`<p>Determine whether the sequence $\left\{\dfrac{i^{n+1}}{n}\right\}$ converges.</p>`,
    tags: [["limit", "c-lim"], ["modulus", "c-conj"]],
    answer: String.raw`Converges, $\lim=0$`,
    detail: function () { return String.raw`
<p>Sol)</p>
$$\lim_{n\to\infty}\frac{i^{n+1}}{n}=0$$
<p class="say">$\left|\frac{i^{n+1}}{n}-0\right|=\frac{|i|^{n+1}}{n}=\frac{1}{n}\to0$. 분자는 크기가 항상 1이고 분모만 커지므로 0으로 수렴한다.</p>`; }
  });

  EM.ex("19.1-ex2", {
    head: "Example 2",
    q: String.raw`<p>Determine whether the sequence $\left\{\dfrac{ni}{n+2i}\right\}$ converges. If it converges, find its limit.</p>`,
    tags: [["conjugate", "c-conj"], ["limit", "c-lim"]],
    answer: String.raw`Converges, $\lim=i$`,
    detail: function () { return String.raw`
<p>Sol) Let</p>
$$\begin{aligned}z_n&=\frac{ni\,(n-2i)}{(n+2i)(n-2i)}=\frac{2n+n^2i}{n^2+4}\\&=\frac{2n}{n^2+4}+i\,\frac{n^2}{n^2+4}\end{aligned}$$
<p class="say">분모의 켤레 $n-2i$를 위아래에 곱해 분모를 실수 $n^2+4$로 만든다. 그래야 실수부와 허수부를 따로 볼 수 있다.</p>
$$\mathrm{Re}(z_n)=\frac{2n}{n^2+4}\to0,\qquad \mathrm{Im}(z_n)=\frac{n^2}{n^2+4}\to1$$
<p>when $n\to\infty$</p>
<p class="say">Thm 19.1.1 (Criterion for convergence): $\{z_n\}$이 $L$로 수렴 $\iff$ $\mathrm{Re}(z_n)\to\mathrm{Re}(L)$이고 $\mathrm{Im}(z_n)\to\mathrm{Im}(L)$.</p>
$$\therefore\ \lim_{n\to\infty}\left\{\frac{ni}{n+2i}\right\}=i$$`; }
  });

  EM.ex("19.1-ex3", {
    head: "Example 3",
    q: String.raw`<p>Find the sum of the geometric series</p>$$\sum_{k=1}^{\infty}\frac{(1+2i)^k}{5^k}.$$`,
    tags: [["modulus", "c-conj"]],
    answer: String.raw`$\dfrac{i}{2}$`,
    detail: function () { return String.raw`
<p>ex3) Geometric Series</p>
$$\sum_{k=1}^{\infty}\frac{(1+2i)^k}{5^k}=\frac{1+2i}{5}+\frac{(1+2i)^2}{5^2}+\cdots$$
$$\left(a=\frac{1+2i}{5},\quad z=\frac{1+2i}{5},\quad |z|=\frac{\sqrt5}{5}<1\right)$$
<p class="say">geometric series $\sum_{k=1}^{\infty}az^{k-1}$ 꼴로 맞춘다: 첫 항 $a$와 공비 $z$가 둘 다 $\frac{1+2i}{5}$. $|1+2i|=\sqrt5$ 이므로 $|z|=\frac{\sqrt5}{5}<1$.</p>
<p>$\Rightarrow$ The series converges</p>
<p class="say">$|z|<1$이면 $\sum_{k=1}^{\infty}az^{k-1}=\frac{a}{1-z}$ (노트 #69 geometric series).</p>
$$\therefore\ \sum_{k=1}^{\infty}\frac{(1+2i)^k}{5^k}=\frac{\frac{1+2i}{5}}{1-\left(\frac{1+2i}{5}\right)}=\frac{i}{2}$$
<p class="say">$\frac{(1+2i)/5}{(4-2i)/5}=\frac{1+2i}{4-2i}=\frac{(1+2i)(4+2i)}{16+4}=\frac{10i}{20}=\frac{i}{2}$.</p>`; }
  });

  EM.ex("19.1-ex4", {
    head: "Example 4",
    q: String.raw`<p>Determine whether the series $\displaystyle\sum_{k=1}^{\infty}\frac{i^k}{k^2}$ is absolutely convergent.</p>`,
    tags: [["modulus", "c-conj"]],
    answer: "Absolutely convergent",
    detail: function () { return String.raw`
<p>Sol)</p>
$$\left|\frac{i^k}{k^2}\right|=\frac{1}{k^2}\ \Rightarrow\ \sum_{k=1}^{\infty}\left|\frac{i^k}{k^2}\right|=\sum_{k=1}^{\infty}\frac{1}{k^2}$$
<p class="say">Def 19.1.1: $\sum z_k$가 absolutely convergent $\iff$ $\sum|z_k|$가 수렴. $|i^k|=1$ 이므로 절댓값 급수는 $\sum\frac1{k^2}$.</p>
$$\left(\sum_{k=1}^{\infty}\frac{1}{k^p}\ \text{converges for }p>1,\ \text{diverges for }p\le1\right)$$
<p class="say">$p=2>1$ 이므로 $\sum\frac1{k^2}$는 수렴한다.</p>
<p>$\therefore\ \displaystyle\sum_{k=1}^{\infty}\left(\frac{i^k}{k^2}\right)$ is absolutely convergent</p>
<p>Note: Absolute convergence $\Rightarrow$ Convergence.</p>`; }
  });

  EM.ex("19.1-ex5", {
    head: "Example 5",
    q: String.raw`<p>For what values of $z$ does the series $\displaystyle\sum_{k=1}^{\infty}\frac{z^{k+1}}{k}$ converge absolutely?</p>`,
    tags: [["circle |z−z₀|=ρ", "c-disk"]],
    answer: String.raw`$|z|<1$ (ROC $=1$)`,
    detail: function () { return String.raw`
<p>Sol) By Ratio Test (Thm 19.1.4),</p>
$$\lim_{n\to\infty}\left|\frac{\frac{z^{n+2}}{n+1}}{\frac{z^{n+1}}{n}}\right|=\lim_{n\to\infty}\frac{n}{n+1}|z|=|z|$$
<p class="say">Ratio Test: $\lim\left|\frac{z_{n+1}}{z_n}\right|=L$ 일 때 $L<1$이면 absolutely 수렴, $L>1$이면 발산, $L=1$이면 판정 불가.</p>
<p>For $|z|<1$, the series converges absolutely.</p>
<p>$\Rightarrow$ ROC $=1$, $|z|=1$ : Circle of convergence</p>
<p class="say">$|z|=1$ 위에서는 $L=1$이라 Ratio Test로는 판정하지 않는다.</p>
<div class="add">$|z|=1$이면 $\sum_{k=1}^{\infty}\left|\frac{z^{k+1}}{k}\right|=\sum_{k=1}^{\infty}\frac1k$ ($p=1$)이라 발산한다(ex4의 $p$-series). $|z|>1$이면 Ratio Test로 발산. 그래서 absolutely 수렴하는 곳은 정확히 $|z|<1$.</div>`; }
  });

  /* ---------- 19.2 ---------- */
  EM.ex("19.2-ex1", {
    head: "Example 1",
    q: String.raw`<p>Find the Maclaurin expansion of</p>$$f(z)=\frac{1}{(1-z)^2}.$$`,
    tags: [["circle |z−z₀|=ρ", "c-disk"]],
    answer: String.raw`$\displaystyle\frac{1}{(1-z)^2}=\sum_{k=1}^{\infty}kz^{k-1}$, $|z|<1$`,
    detail: function () { return String.raw`
<p>Sol) Using the fact: for $|z|<1$,</p>
$$\frac{1}{1-z}=1+z+z^2+\cdots\quad\cdots\ \text{①}$$
<p class="say">geometric series를 그대로 쓴다.</p>
<p>Both side differentiation of ①:</p>
$$f(z)=\frac{1}{(1-z)^2}=1+2z+3z^2+\cdots=\sum_{k=1}^{\infty}kz^{k-1}\quad\cdots\ \text{②}$$
<p class="say">$\frac{d}{dz}\frac1{1-z}=\frac1{(1-z)^2}$. 오른쪽은 항별로 미분한다(Thm 19.2.3). 각 계수는 차례로 $f(0)$, $f'(0)$, $\frac{f''(0)}{2!}$에 해당한다.</p>
<p>By Thm 19.2.3, ROC of ② $=1$ (Same as an original series $R=1$)</p>
<p class="say">항별 미분한 급수는 원래 급수와 같은 radius of convergence를 가진다.</p>`; }
  });

  EM.ex("19.2-ex2", {
    head: "Example 2",
    q: String.raw`<p>Expand $f(z)=\dfrac{1}{1-z}$ in a Taylor series with center $z_0=2i$, and find its radius of convergence.</p>`,
    tags: [["circle |z−z₀|=ρ", "c-disk"], ["modulus", "c-conj"]],
    answer: String.raw`$\displaystyle\sum_{k=0}^{\infty}\frac{(z-2i)^k}{(1-2i)^{k+1}}$, $|z-2i|<\sqrt5$`,
    detail: function () { return String.raw`
<p>Sol) Goal: express $f^{(k)}(z_0)$.</p>
<p class="say">Taylor 계수는 $\frac{f^{(k)}(z_0)}{k!}$ 이므로 $n$계 도함수의 규칙을 찾는다.</p>
$$f'(z)=\frac{1}{(1-z)^2},\quad f''(z)=\frac{2\cdot1}{(1-z)^3},\quad f'''(z)=\frac{3\cdot2}{(1-z)^4}$$
$$\cdots\quad f^{(n)}(z)=\frac{n!}{(1-z)^{n+1}}$$
$$\Rightarrow\ f^{(n)}(2i)=\frac{n!}{(1-2i)^{n+1}}$$
<p>By Thm 19.2.4,</p>
$$\frac{1}{1-z}=\sum_{k=0}^{\infty}\frac{1}{(1-2i)^{k+1}}(z-2i)^k$$
<p class="say">Taylor's Thm: $f(z)=\sum\frac{f^{(k)}(z_0)}{k!}(z-z_0)^k$ 에 넣으면 $k!$이 약분된다.</p>
<p>By Ratio Test,</p>
$$\lim_{n\to\infty}\left|\frac{\frac{(z-2i)^{n+1}}{(1-2i)^{n+2}}}{\frac{(z-2i)^n}{(1-2i)^{n+1}}}\right|=\lim_{n\to\infty}\left|\frac{z-2i}{1-2i}\right|$$
$$=\left|\frac{z-2i}{1-2i}\right|=\frac{|z-2i|}{\sqrt5}<1$$
$$\Rightarrow\ |z-2i|<\sqrt5\quad\text{(ROC)}$$
<p class="say">$|1-2i|=\sqrt{1+4}=\sqrt5$. 이는 중심 $2i$에서 $f$가 analytic이 아닌 점 $z=1$까지의 거리와 같다.</p>`; }
  });
})();
