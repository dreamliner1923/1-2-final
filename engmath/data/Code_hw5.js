/* HW#5 (19.6 Evaluation of Real Integrals) 10문제 — 칠판 풀이 형식 i)~iv) 그대로
 * 각 단계 e = 답안용(영어, 식), k = 자세히에만 붙는 한국어 설명. brief/detail이 같은 식을 쓴다. */
(function () {
  var PI = Math.PI;
  function mk(steps) {
    return {
      brief: function () { return steps.map(function (s) { return s.e; }).join(""); },
      detail: function () { return steps.map(function (s) { return s.e + (s.k ? '<p class="say">' + s.k + "</p>" : ""); }).join(""); }
    };
  }
  function put(num, o, steps) {
    var m = mk(steps); o.sec = "19.6"; o.num = num; o.brief = m.brief; o.detail = m.detail;
    EM.problems["19.6-" + num] = o;
  }
  /* 그림: 위 반원 contour C=[-R,R]∪C_R (반시계) + 극 표시 */
  function semi(R, up, down, xr) {
    var arc = function (t) { return [R * Math.cos(t), R * Math.sin(t)]; };
    var seg = function (t) { return [-R + 2 * R * t, 0]; };
    var lo = down.length ? Math.min.apply(null, down.map(function (p) { return p[1]; })) - 0.7 : -0.9;
    var P = Fig.plane({ x: xr || [-R - 0.9, R + 0.9], y: [lo, R + 0.7], w: 300 }).axes()
      .curve(arc, 0, PI, "c-book").curve(seg, 0, 1, "c-book")
      .arrows(arc, [PI / 4], "c-book").arrows(seg, [0.25, 0.75], "c-book")
      .label(-R, 0, "−R", -10, 18).label(R, 0, "R", -4, 18).label(R * 0.72, R * 0.72, "C_R", 6, -4, "it");
    up.forEach(function (p) { P.label(p[0], p[1], "×", 0, 6, "c-red", "middle").label(p[0], p[1], p[2], 9, -2, "c-red"); });
    down.forEach(function (p) { P.label(p[0], p[1], "×", 0, 6, "", "middle").label(p[0], p[1], p[2], 9, 4); });
    return P.svg("위 반원 contour, 상반평면의 극은 안, 하반평면의 극은 밖");
  }
  /* 그림: 단위원 |z|=1 (반시계) + 안/밖 극 */
  function unit(inn, out, yr) {
    var c = function (t) { return [Math.cos(t), Math.sin(t)]; };
    var P = Fig.plane({ x: [-2.6, 2.6], y: yr || [-1.9, 1.9], w: 280 }).axes()
      .curve(c, 0, 2 * PI, "c-book").arrows(c, [PI / 4, 5 * PI / 4], "c-book")
      .label(1, 0, "1", 4, 18).label(0.75, 0.75, "C", 8, -6, "it");
    inn.forEach(function (p) { P.label(p[0], p[1], "×", 0, 6, "c-red", "middle").label(p[0], p[1], p[2], p[3] == null ? 8 : p[3], p[4] == null ? -4 : p[4], "c-red"); });
    out.forEach(function (p) { P.label(p[0], p[1], "×", 0, 6, "", "middle").label(p[0], p[1], p[2], 8, -4); });
    return P.svg("단위원 contour C: |z|=1, 반시계. 빨간 극은 안, 검은 극은 밖");
  }
  var TRIG = [["cos θ = (z+z⁻¹)/2", "c-trig"], ["n-th root", "c-root"]];
  var IMPROPER = [["ML inequality", "c-ml"], ["triangle inequality", "c-tri"]];
  var subst = { e: String.raw`<p class="part">i) $z=e^{i\theta}$, $0\le\theta\le2\pi$ $\to$ $C:|z|=1$</p>
$$d\theta=\frac{dz}{iz},\quad \cos\theta=\frac{z+z^{-1}}{2},\quad \sin\theta=\frac{z-z^{-1}}{2i}$$`,
    k: "노트 #110 strategy: $\\theta$가 $0\\to2\\pi$이면 $z=e^{i\\theta}$는 단위원을 반시계로 한 바퀴. $dz=ie^{i\\theta}d\\theta=iz\\,d\\theta$." };

  /* ---------------- 1 ---------------- */
  put(1, {
    q: String.raw`<p>Evaluate the given trigonometric integral.</p>$$\int_0^{2\pi}\frac{1}{1+0.5\sin\theta}\,d\theta$$`,
    fig: function () { return unit([[0, -0.268, "z_1"]], [[0, -3.73, "z_2"]], [-4.2, 1.9]); }, figCaption: "C: |z| = 1, z₁ = i(−2+√3) inside, z₂ = i(−2−√3) outside",
    tags: TRIG, answer: String.raw`$\dfrac{4\pi}{\sqrt3}$`, notes: ["#110", "#111 ex1"]
  }, [subst,
    { e: String.raw`<p class="part">ii) Change to complex integral</p>
$$1+\frac12\cdot\frac{z-z^{-1}}{2i}=\frac{z^2+4iz-1}{4iz}$$
$$\int_0^{2\pi}\frac{d\theta}{1+0.5\sin\theta}=\oint_C\frac{4iz}{z^2+4iz-1}\cdot\frac{dz}{iz}=\oint_C\frac{4}{z^2+4iz-1}dz$$
$$z^2+4iz-1=(z-z_1)(z-z_2),\quad z_1=i(-2+\sqrt3),\ z_2=i(-2-\sqrt3)$$
<p>$|z_1|=2-\sqrt3<1$ : simple pole within $C$, &nbsp;$|z_2|=2+\sqrt3>1$ : outside $C$</p>`,
      k: "근의 공식: $z=\\frac{-4i\\pm\\sqrt{-16+4}}{2}=i(-2\\pm\\sqrt3)$. 크기를 직접 비교한다: $|z_1|=2-\\sqrt3\\approx0.27<1$ (안), $|z_2|=2+\\sqrt3\\approx3.73>1$ (밖)." },
    { e: String.raw`<p class="part">iii) By Thm 19.5.3 (Residue Thm)</p>
$$\oint_C\frac{4}{(z-z_1)(z-z_2)}dz=2\pi i\operatorname{Res}(f(z),z_1)$$`,
      k: "$C$ 안의 singular point는 $z_1$ 하나뿐이다." },
    { e: String.raw`<p class="part">iv) By Thm 19.5.1</p>
$$\operatorname{Res}(f(z),z_1)=\lim_{z\to z_1}(z-z_1)\frac{4}{(z-z_1)(z-z_2)}=\frac{4}{z_1-z_2}=\frac{4}{2\sqrt3\,i}$$
$$\therefore\ \int_0^{2\pi}\frac{d\theta}{1+0.5\sin\theta}=2\pi i\cdot\frac{2}{\sqrt3\,i}=\frac{4\pi}{\sqrt3}$$`,
      k: "$z_1-z_2=i(-2+\\sqrt3)-i(-2-\\sqrt3)=2\\sqrt3\\,i$. 교재 답(ANS-43) $4\\pi/\\sqrt3$과 같다." }]);

  /* ---------------- 3 ---------------- */
  put(3, {
    q: String.raw`<p>Evaluate the given trigonometric integral.</p>$$\int_0^{2\pi}\frac{\cos\theta}{3+\sin\theta}\,d\theta$$`,
    fig: function () { return unit([[0, 0, "0", -18, -6], [0, -0.17, "z_1", 8, 16]], [], null); }, figCaption: "C: |z| = 1, z = 0 and z₁ = i(−3+2√2) inside, z₂ = i(−3−2√2) ≈ −5.83i outside",
    tags: TRIG, answer: "$0$", notes: ["#110", "#111 ex1"]
  }, [subst,
    { e: String.raw`<p class="part">ii) Change to complex integral</p>
$$\cos\theta=\frac{z^2+1}{2z},\qquad 3+\sin\theta=\frac{z^2+6iz-1}{2iz}$$
$$\int_0^{2\pi}\frac{\cos\theta}{3+\sin\theta}d\theta=\oint_C\frac{z^2+1}{2z}\cdot\frac{2iz}{z^2+6iz-1}\cdot\frac{dz}{iz}=\oint_C\frac{z^2+1}{z(z^2+6iz-1)}dz$$
$$z^2+6iz-1=(z-z_1)(z-z_2),\quad z_1=i(-3+2\sqrt2),\ z_2=i(-3-2\sqrt2)$$
<p>Simple poles within $C$: $z=0$, $z_1$ ($|z_1|=3-2\sqrt2<1$). $z_2$ is outside ($|z_2|=3+2\sqrt2$).</p>`,
      k: "$z=\\frac{-6i\\pm\\sqrt{-36+4}}{2}=i(-3\\pm2\\sqrt2)$. $3-2\\sqrt2\\approx0.17$. 분모의 $z$에서 생긴 $z=0$도 원 안의 pole이라 빠뜨리면 안 된다." },
    { e: String.raw`<p class="part">iii) By Thm 19.5.3 (Residue Thm)</p>
$$\oint_C\frac{z^2+1}{z(z^2+6iz-1)}dz=2\pi i\big[\operatorname{Res}(f(z),0)+\operatorname{Res}(f(z),z_1)\big]$$` },
    { e: String.raw`<p class="part">iv) By Thm 19.5.1</p>
$$\operatorname{Res}(f(z),0)=\lim_{z\to0}z\,f(z)=\frac{0+1}{0+0-1}=-1$$
$$\operatorname{Res}(f(z),z_1)=\lim_{z\to z_1}(z-z_1)f(z)=\frac{z_1^2+1}{z_1(z_1-z_2)}=1$$
$$\therefore\ \int_0^{2\pi}\frac{\cos\theta}{3+\sin\theta}d\theta=2\pi i(-1+1)=0$$`,
      k: "두 근의 곱 $z_1z_2=-1$ 이므로 $z_1^2+1=z_1^2-z_1z_2=z_1(z_1-z_2)$, 그래서 분자와 분모가 같아 1. 교재 답 0과 같다(실제로 $\\cos\\theta\\,d\\theta=d(3+\\sin\\theta)$라 0이 맞다)." }]);

  /* ---------------- 6 ---------------- */
  put(6, {
    q: String.raw`<p>Evaluate the given trigonometric integral.</p>$$\int_0^{\pi}\frac{1}{1+\sin^2\theta}\,d\theta$$`,
    fig: function () { return unit([[0.414, 0, "z_1"], [-0.414, 0, "z_2"]], [[2.414, 0, ""], [-2.414, 0, ""]], null); },
    figCaption: "C: |z| = 1, z = ±(√2−1) inside, z = ±(√2+1) outside",
    tags: TRIG, answer: String.raw`$\dfrac{\pi}{\sqrt2}$`, notes: ["#110", "#112 Extra"]
  }, [
    { e: String.raw`<p class="part">0) $\sin^2(\theta+\pi)=\sin^2\theta$ (period $\pi$)</p>
$$\int_0^{\pi}\frac{d\theta}{1+\sin^2\theta}=\frac12\int_0^{2\pi}\frac{d\theta}{1+\sin^2\theta}$$`,
      k: "노트 #112 Extra처럼 한 바퀴($2\\pi$) 적분으로 바꿔야 단위원 contour를 쓸 수 있다. $\\sin^2$은 주기 $\\pi$라 $[\\pi,2\\pi]$ 적분이 $[0,\\pi]$ 적분과 같다." },
    subst,
    { e: String.raw`<p class="part">ii) Change to complex integral</p>
$$\sin^2\theta=-\frac{(z^2-1)^2}{4z^2},\qquad 1+\sin^2\theta=-\frac{z^4-6z^2+1}{4z^2}$$
$$\frac12\int_0^{2\pi}\frac{d\theta}{1+\sin^2\theta}=\frac12\oint_C\frac{-4z^2}{z^4-6z^2+1}\cdot\frac{dz}{iz}=\frac12\oint_C\frac{4iz}{z^4-6z^2+1}dz$$
$$z^4-6z^2+1=0\ \Rightarrow\ z^2=3\pm2\sqrt2\ \Rightarrow\ z=\pm(\sqrt2-1),\ \pm(\sqrt2+1)$$
<p>Simple poles within $C$: $z_1=\sqrt2-1$, $z_2=-(\sqrt2-1)$.</p>`,
      k: "$\\left(\\frac{z-z^{-1}}{2i}\\right)^2=-\\frac{(z-z^{-1})^2}{4}$. $\\frac{-4z^2}{iz}=\\frac{-4z}{i}=4iz$. $3-2\\sqrt2=(\\sqrt2-1)^2$ 이라 $|z|=\\sqrt2-1\\approx0.41<1$ (안), $\\sqrt2+1$은 밖." },
    { e: String.raw`<p class="part">iii) By Thm 19.5.3 (Residue Thm)</p>
$$\oint_C\frac{4iz}{z^4-6z^2+1}dz=2\pi i\big[\operatorname{Res}(f(z),z_1)+\operatorname{Res}(f(z),z_2)\big]$$` },
    { e: String.raw`<p class="part">iv) Alternative form $\dfrac{g(z_0)}{h'(z_0)}$</p>
$$\begin{aligned}\operatorname{Res}(f(z),z_k)&=\frac{4iz_k}{4z_k^3-12z_k}=\frac{i}{z_k^2-3}\\&=\frac{i}{(3-2\sqrt2)-3}=-\frac{i}{2\sqrt2}\quad(k=1,2)\end{aligned}$$
$$\begin{aligned}\therefore\ \int_0^{\pi}\frac{d\theta}{1+\sin^2\theta}&=\frac12\cdot2\pi i\left(-\frac{i}{2\sqrt2}-\frac{i}{2\sqrt2}\right)\\&=\frac12\cdot\frac{2\pi}{\sqrt2}=\frac{\pi}{\sqrt2}\end{aligned}$$`,
      k: "$g=4iz$, $h=z^4-6z^2+1$, $h'=4z^3-12z$. 두 pole 모두 $z_k^2=3-2\\sqrt2$라 residue가 같다. 앞의 $\\frac12$을 잊지 않는다." }]);

  /* ---------------- 8 ---------------- */
  put(8, {
    q: String.raw`<p>Evaluate the given trigonometric integral.</p>$$\int_0^{2\pi}\frac{\cos^2\theta}{3-\sin\theta}\,d\theta$$`,
    fig: function () { return unit([[0, 0, "0", -18, 16], [0, 0.17, "z_1", 8, -8]], [], null); }, figCaption: "C: |z| = 1, z = 0 (order 2) and z₁ = i(3−2√2) inside, z₂ = i(3+2√2) outside",
    tags: TRIG, answer: String.raw`$2\pi(3-2\sqrt2)$`, notes: ["#110", "#111 ex1"]
  }, [subst,
    { e: String.raw`<p class="part">ii) Change to complex integral</p>
$$\cos^2\theta=\frac{(z^2+1)^2}{4z^2},\qquad 3-\sin\theta=-\frac{z^2-6iz-1}{2iz}$$
$$\begin{aligned}\int_0^{2\pi}\frac{\cos^2\theta}{3-\sin\theta}d\theta&=\oint_C\frac{(z^2+1)^2}{4z^2}\cdot\frac{-2iz}{z^2-6iz-1}\cdot\frac{dz}{iz}\\&=\oint_C\frac{-(z^2+1)^2}{2z^2(z^2-6iz-1)}dz\end{aligned}$$
$$z^2-6iz-1=(z-z_1)(z-z_2),\quad z_1=i(3-2\sqrt2),\ z_2=i(3+2\sqrt2)$$
<p>Within $C$: $z=0$ (pole of order 2), $z_1$ (simple pole, $|z_1|=3-2\sqrt2<1$). $z_2$ is outside.</p>`,
      k: "$3-\\frac{z^2-1}{2iz}=\\frac{6iz-z^2+1}{2iz}=-\\frac{z^2-6iz-1}{2iz}$. 근: $z=\\frac{6i\\pm\\sqrt{-36+4}}{2}=i(3\\pm2\\sqrt2)$." },
    { e: String.raw`<p class="part">iii) By Thm 19.5.3 (Residue Thm)</p>
$$\oint_Cf(z)\,dz=2\pi i\big[\operatorname{Res}(f(z),0)+\operatorname{Res}(f(z),z_1)\big]$$` },
    { e: String.raw`<p class="part">iv) Residues</p>
<p>By Thm 19.5.2 ($n=2$):</p>
$$\begin{aligned}\operatorname{Res}(f(z),0)&=\frac{1}{1!}\lim_{z\to0}\frac{d}{dz}\left[\frac{-(z^2+1)^2}{2(z^2-6iz-1)}\right]\\&=-\frac12\cdot\frac{0\cdot(-1)-1\cdot(-6i)}{(-1)^2}=-3i\end{aligned}$$
<p>By Thm 19.5.1:</p>
$$\begin{aligned}\operatorname{Res}(f(z),z_1)&=\lim_{z\to z_1}(z-z_1)f(z)=\frac{-(z_1^2+1)^2}{2z_1^2(z_1-z_2)}\\&=-\frac{z_1-z_2}{2}=2\sqrt2\,i\end{aligned}$$
$$\begin{aligned}\therefore\ \int_0^{2\pi}\frac{\cos^2\theta}{3-\sin\theta}d\theta&=2\pi i\,(-3i+2\sqrt2\,i)\\&=2\pi(3-2\sqrt2)\end{aligned}$$`,
      k: "몫의 미분 $\\left(\\frac{h}{k}\\right)'=\\frac{h'k-hk'}{k^2}$에서 $h=(z^2+1)^2$, $k=z^2-6iz-1$: $z=0$이면 $h=1$, $h'=0$, $k=-1$, $k'=-6i$. 두 번째 residue는 $z_1z_2=-1$이라 $z_1^2+1=z_1(z_1-z_2)$를 쓰고, $z_1-z_2=-4\\sqrt2\\,i$. 값 $\\approx1.078$ (수치적분과 일치)." }]);

  /* ---------------- improper 공통 문장 ---------------- */
  function pvEnd(I1, val) { return String.raw`$$\therefore\ \text{P.V.}\int_{-\infty}^{\infty}` + I1 + String.raw`\,dx=\lim_{R\to\infty}\int_{-R}^{R}` + I1 + String.raw`\,dx=` + val + "$$"; }

  /* ---------------- 11 ---------------- */
  put(11, {
    q: String.raw`<p>Evaluate the Cauchy principal value of the given improper integral.</p>$$\int_{-\infty}^{\infty}\frac{1}{x^2-2x+2}\,dx$$`,
    fig: function () { return semi(2.4, [[1, 1, "1+i"]], [[1, -1, "1−i"]]); }, figCaption: "C = [−R, R] ∪ C_R, R > √2",
    tags: IMPROPER, answer: String.raw`$\pi$`, notes: ["#114 method", "#115 ex2"]
  }, [
    { e: String.raw`<p class="part">i)</p>$$f(z)=\frac{1}{z^2-2z+2}$$` , k: "$x$를 $z$로 바꾼 복소함수를 잡는다." },
    { e: String.raw`<p class="part">ii)</p>$$f(z)=\frac{1}{(z-(1+i))(z-(1-i))}$$<p>$R>\sqrt2$, $C=[-R,R]\cup C_R$</p>`,
      k: "$z^2-2z+2=0\\Rightarrow z=1\\pm i$. upper half-plane의 pole은 $1+i$뿐. $|1+i|=\\sqrt2$ 이므로 $R>\\sqrt2$면 $C$ 안에 들어온다." },
    { e: String.raw`<p class="part">iii)</p>
$$\oint_C\frac{dz}{z^2-2z+2}=\underbrace{\int_{-R}^{R}\frac{dx}{x^2-2x+2}}_{I_1}+\underbrace{\int_{C_R}\frac{dz}{z^2-2z+2}}_{I_2}$$
$$=2\pi i\operatorname{Res}(f(z),1+i)=2\pi i\cdot\frac{1}{2i}=\pi$$`,
      k: "Residue Thm (Thm 19.5.3). Thm 19.5.1: $\\operatorname{Res}=\\lim_{z\\to1+i}\\frac{1}{z-(1-i)}=\\frac{1}{2i}$." },
    { e: String.raw`<p class="part">iv) Show $\displaystyle\lim_{R\to\infty}\underbrace{\int_{C_R}\frac{dz}{z^2-2z+2}}_{I_2}=0$</p>
<p>Pf) On $C_R$, $|z|=R$:</p>
$$\begin{aligned}|z^2-2z+2|&=|z-(1+i)|\,|z-(1-i)|\\&\ge\big(|z|-|1+i|\big)\big(|z|-|1-i|\big)=(R-\sqrt2)^2\end{aligned}$$
<p>By ML inequality,</p>
$$\lim_{R\to\infty}|I_2|\le\lim_{R\to\infty}\frac{\pi R}{(R-\sqrt2)^2}=0$$
` + pvEnd(String.raw`\frac{1}{x^2-2x+2}`, String.raw`\pi`),
      k: "역삼각부등식 $|z-a|\\ge|z|-|a|$. ML inequality (Thm 18.1.3): $L=\\pi R$ (반원 길이), $M=\\frac{1}{(R-\\sqrt2)^2}$. 분모가 $R^2$차라 0으로 간다. 그래서 $I_1\\to$ P.V.이고 값은 $\\pi$ (교재 답과 같음)." }]);

  /* ---------------- 13 ---------------- */
  put(13, {
    q: String.raw`<p>Evaluate the Cauchy principal value of the given improper integral.</p>$$\int_{-\infty}^{\infty}\frac{1}{(x^2+4)^2}\,dx$$`,
    fig: function () { return semi(3, [[0, 2, "2i"]], [[0, -2, "−2i"]]); }, figCaption: "C = [−R, R] ∪ C_R, R > 2",
    tags: IMPROPER, answer: String.raw`$\dfrac{\pi}{16}$`, notes: ["#114 method", "#115 ex2"]
  }, [
    { e: String.raw`<p class="part">i)</p>$$f(z)=\frac{1}{(z^2+4)^2}$$` },
    { e: String.raw`<p class="part">ii)</p>$$f(z)=\frac{1}{(z-2i)^2(z+2i)^2}$$<p>$R>2$, $C=[-R,R]\cup C_R$</p>`,
      k: "upper half-plane에는 $z=2i$ 하나, 그런데 제곱이라 pole of order 2." },
    { e: String.raw`<p class="part">iii)</p>
$$\oint_C\frac{dz}{(z^2+4)^2}=\underbrace{\int_{-R}^{R}\frac{dx}{(x^2+4)^2}}_{I_1}+\underbrace{\int_{C_R}\frac{dz}{(z^2+4)^2}}_{I_2}=2\pi i\operatorname{Res}(f(z),2i)$$
<p>By Thm 19.5.2 ($n=2$):</p>
$$\operatorname{Res}(f(z),2i)=\frac{1}{1!}\lim_{z\to2i}\frac{d}{dz}\frac{1}{(z+2i)^2}=\lim_{z\to2i}\frac{-2}{(z+2i)^3}=\frac{-2}{(4i)^3}=\frac{1}{32i}$$
$$\Rightarrow\ \oint_C\frac{dz}{(z^2+4)^2}=2\pi i\cdot\frac{1}{32i}=\frac{\pi}{16}$$`,
      k: "$(4i)^3=64i^3=-64i$ 이므로 $\\frac{-2}{-64i}=\\frac{1}{32i}$." },
    { e: String.raw`<p class="part">iv) Show $\displaystyle\lim_{R\to\infty}\underbrace{\int_{C_R}\frac{dz}{(z^2+4)^2}}_{I_2}=0$</p>
<p>Pf) On $C_R$:</p>
$$|(z^2+4)^2|=|z^2+4|^2\ge\big(|z|^2-4\big)^2=(R^2-4)^2$$
<p>By ML inequality,</p>
$$\lim_{R\to\infty}|I_2|\le\lim_{R\to\infty}\frac{\pi R}{(R^2-4)^2}=0$$
` + pvEnd(String.raw`\frac{1}{(x^2+4)^2}`, String.raw`\frac{\pi}{16}`),
      k: "$|z^2+4|\\ge|z|^2-4$ (역삼각부등식). 교재 답 $\\pi/16$과 같다." }]);

  /* ---------------- 17 ---------------- */
  put(17, {
    q: String.raw`<p>Evaluate the Cauchy principal value of the given improper integral.</p>$$\int_{-\infty}^{\infty}\frac{2x^2-1}{x^4+5x^2+4}\,dx$$`,
    fig: function () { return semi(3, [[0, 1, "i"], [0, 2, "2i"]], [[0, -1, "−i"], [0, -2, "−2i"]]); }, figCaption: "C = [−R, R] ∪ C_R, R > 2",
    tags: IMPROPER, answer: String.raw`$\dfrac{\pi}{2}$`, notes: ["#114 method", "#115 ex2"]
  }, [
    { e: String.raw`<p class="part">i)</p>$$f(z)=\frac{2z^2-1}{z^4+5z^2+4}$$` },
    { e: String.raw`<p class="part">ii)</p>$$f(z)=\frac{2z^2-1}{(z^2+1)(z^2+4)}=\frac{2z^2-1}{(z-i)(z+i)(z-2i)(z+2i)}$$<p>$R>2$, $C=[-R,R]\cup C_R$</p>`,
      k: "$z^4+5z^2+4=(z^2+1)(z^2+4)$. upper half-plane의 simple pole: $i$, $2i$." },
    { e: String.raw`<p class="part">iii)</p>
$$\begin{aligned}\oint_Cf(z)\,dz&=\underbrace{\int_{-R}^{R}f(x)\,dx}_{I_1}+\underbrace{\int_{C_R}f(z)\,dz}_{I_2}\\&=2\pi i\big[\operatorname{Res}(f(z),i)+\operatorname{Res}(f(z),2i)\big]\end{aligned}$$
<p>By Thm 19.5.1:</p>
$$\operatorname{Res}(f(z),i)=\frac{2i^2-1}{2i\,(i^2+4)}=\frac{-3}{6i}=-\frac{1}{2i}$$
$$\operatorname{Res}(f(z),2i)=\frac{2(2i)^2-1}{((2i)^2+1)\,4i}=\frac{-9}{-12i}=\frac{3}{4i}$$
$$\Rightarrow\ \oint_Cf(z)\,dz=2\pi i\left(-\frac{1}{2i}+\frac{3}{4i}\right)=2\pi i\cdot\frac{1}{4i}=\frac{\pi}{2}$$`,
      k: "$z=i$: $(z-i)$를 지우면 남는 분모 $(z+i)(z^2+4)$에 $z=i$를 넣어 $2i\\cdot3$. $z=2i$: 남는 분모 $(z^2+1)(z+2i)$에서 $(-3)(4i)$." },
    { e: String.raw`<p class="part">iv) Show $\displaystyle\lim_{R\to\infty}\int_{C_R}f(z)\,dz=0$</p>
<p>Pf) On $C_R$:</p>
$$|2z^2-1|\le2|z|^2+1=2R^2+1$$
$$|(z^2+1)(z^2+4)|\ge\big(|z|^2-1\big)\big(|z|^2-4\big)=(R^2-1)(R^2-4)$$
<p>By ML inequality,</p>
$$\lim_{R\to\infty}|I_2|\le\lim_{R\to\infty}\frac{\pi R\,(2R^2+1)}{(R^2-1)(R^2-4)}=0$$
` + pvEnd(String.raw`\frac{2x^2-1}{x^4+5x^2+4}`, String.raw`\frac{\pi}{2}`),
      k: "분자는 삼각부등식으로 위로, 분모는 역삼각부등식으로 아래로 잡아 $M=\\frac{2R^2+1}{(R^2-1)(R^2-4)}$. $\\pi R\\cdot M$은 분자 $R^3$차, 분모 $R^4$차라 0. 교재 답 $\\pi/2$와 같다." }]);

  /* ---------------- 22 ---------------- */
  put(22, {
    q: String.raw`<p>Evaluate the Cauchy principal value of the given improper integral.</p>$$\int_{-\infty}^{\infty}\frac{\cos2x}{x^2+1}\,dx$$`,
    fig: function () { return semi(2.2, [[0, 1, "i"]], [[0, -1, "−i"]]); }, figCaption: "C = [−R, R] ∪ C_R, R > 1",
    tags: [["e^{iθ} (Euler)", "c-exp"], ["ML inequality", "c-ml"]], answer: String.raw`$\pi e^{-2}$`, notes: ["#117", "#118 ex4"]
  }, [
    { e: String.raw`<p class="part">i)</p>$$f(z)=\frac{1}{z^2+1},\quad\text{consider }\oint_Cf(z)e^{2iz}dz\ (\alpha=2)$$`,
      k: "노트 #117: $\\cos2x$ 대신 $e^{2ix}=\\cos2x+i\\sin2x$로 적분하고 마지막에 실수부를 취한다." },
    { e: String.raw`<p class="part">ii)</p>$$f(z)e^{2iz}=\frac{e^{2iz}}{(z-i)(z+i)}$$<p>$R>1$, $C=[-R,R]\cup C_R$</p>`, k: "upper half-plane의 simple pole은 $i$." },
    { e: String.raw`<p class="part">iii)</p>
$$\oint_C\frac{e^{2iz}}{z^2+1}dz=\underbrace{\int_{-R}^{R}\frac{e^{2ix}}{x^2+1}dx}_{I_1}+\underbrace{\int_{C_R}\frac{e^{2iz}}{z^2+1}dz}_{I_2}=2\pi i\operatorname{Res}\big(f(z)e^{2iz},i\big)$$
$$\operatorname{Res}\big(f(z)e^{2iz},i\big)=\left.\frac{e^{2iz}}{2z}\right|_{z=i}=\frac{e^{-2}}{2i}\ \Rightarrow\ \oint_C=2\pi i\cdot\frac{e^{-2}}{2i}=\pi e^{-2}$$`,
      k: "alternative form $\\frac{g(z_0)}{h'(z_0)}$, $g=e^{2iz}$, $h=z^2+1$. $e^{2i\\cdot i}=e^{-2}$." },
    { e: String.raw`<p class="part">iv) Show $\displaystyle\lim_{R\to\infty}\int_{C_R}\frac{e^{2iz}}{z^2+1}dz=0$</p>
<p>Pf) On $C_R$, $z=x+iy$ with $y\ge0$: $|e^{2iz}|=e^{-2y}\le1$, and $|z^2+1|\ge|z|^2-1=R^2-1$.</p>
<p>By ML inequality,</p>
$$\lim_{R\to\infty}|I_2|\le\lim_{R\to\infty}\frac{\pi R}{R^2-1}=0\qquad(\text{also Thm 19.6.2})$$
$$\therefore\ \text{P.V.}\int_{-\infty}^{\infty}\frac{e^{2ix}}{x^2+1}dx=\pi e^{-2}$$
<p>By $e^{2ix}=\cos2x+i\sin2x$ (real part):</p>
$$\text{P.V.}\int_{-\infty}^{\infty}\frac{\cos2x}{x^2+1}dx=\pi e^{-2},\qquad \text{P.V.}\int_{-\infty}^{\infty}\frac{\sin2x}{x^2+1}dx=0$$`,
      k: "$|e^{2i(x+iy)}|=|e^{2ix}|e^{-2y}=e^{-2y}$, upper half-plane에서는 $y\\ge0$이라 1 이하. 그래서 $M=\\frac{1}{R^2-1}$로 충분하다. 결과가 실수이므로 실수부가 $\\pi e^{-2}$, 허수부는 0." }]);

  /* ---------------- 26 ---------------- */
  put(26, {
    q: String.raw`<p>Evaluate the Cauchy principal value of the given improper integral.</p>$$\int_{-\infty}^{\infty}\frac{\sin x}{x^2+4x+5}\,dx$$`,
    fig: function () { return semi(3.2, [[-2, 1, "−2+i"]], [[-2, -1, "−2−i"]], [-4.4, 4.4]); }, figCaption: "C = [−R, R] ∪ C_R, R > √5",
    tags: [["e^{iθ} (Euler)", "c-exp"], ["ML inequality", "c-ml"], ["triangle inequality", "c-tri"]],
    answer: String.raw`$-\pi e^{-1}\sin2$`, notes: ["#117", "#118 ex4"]
  }, [
    { e: String.raw`<p class="part">i)</p>$$f(z)=\frac{1}{z^2+4z+5},\quad\text{consider }\oint_Cf(z)e^{iz}dz\ (\alpha=1)$$`,
      k: "$\\sin x$는 $e^{ix}$의 허수부로 얻는다." },
    { e: String.raw`<p class="part">ii)</p>$$f(z)e^{iz}=\frac{e^{iz}}{(z-(-2+i))(z-(-2-i))}$$<p>$R>\sqrt5$, $C=[-R,R]\cup C_R$</p>`,
      k: "$z^2+4z+5=0\\Rightarrow z=-2\\pm i$. upper half-plane의 pole은 $-2+i$, $|-2+i|=\\sqrt5$." },
    { e: String.raw`<p class="part">iii)</p>
$$\begin{aligned}\oint_C\frac{e^{iz}}{z^2+4z+5}dz&=\underbrace{\int_{-R}^{R}\frac{e^{ix}}{x^2+4x+5}dx}_{I_1}+\underbrace{\int_{C_R}\frac{e^{iz}}{z^2+4z+5}dz}_{I_2}\\&=2\pi i\operatorname{Res}\big(f(z)e^{iz},-2+i\big)\end{aligned}$$
$$\operatorname{Res}=\left.\frac{e^{iz}}{2z+4}\right|_{z=-2+i}=\frac{e^{i(-2+i)}}{2i}=\frac{e^{-1}e^{-2i}}{2i}$$
$$\Rightarrow\ \oint_C=2\pi i\cdot\frac{e^{-1}e^{-2i}}{2i}=\pi e^{-1}(\cos2-i\sin2)$$`,
      k: "alternative form: $h'=2z+4$, $z=-2+i$에서 $2i$. $e^{i(-2+i)}=e^{-1-2i}=e^{-1}(\\cos2-i\\sin2)$." },
    { e: String.raw`<p class="part">iv) Show $\displaystyle\lim_{R\to\infty}\int_{C_R}\frac{e^{iz}}{z^2+4z+5}dz=0$</p>
<p>Pf) On $C_R$ ($y\ge0$): $|e^{iz}|=e^{-y}\le1$, and</p>
$$|z^2+4z+5|=|z-(-2+i)|\,|z-(-2-i)|\ge(R-\sqrt5)^2$$
<p>By ML inequality,</p>
$$\lim_{R\to\infty}|I_2|\le\lim_{R\to\infty}\frac{\pi R}{(R-\sqrt5)^2}=0$$
$$\therefore\ \text{P.V.}\int_{-\infty}^{\infty}\frac{e^{ix}}{x^2+4x+5}dx=\pi e^{-1}\cos2-i\,\pi e^{-1}\sin2$$
<p>By $e^{ix}=\cos x+i\sin x$ (imaginary part):</p>
$$\text{P.V.}\int_{-\infty}^{\infty}\frac{\sin x}{x^2+4x+5}dx=-\pi e^{-1}\sin2$$
<p>(real part: $\text{P.V.}\int_{-\infty}^{\infty}\frac{\cos x}{x^2+4x+5}dx=\pi e^{-1}\cos2$)</p>`,
      k: "$|z-a|\\ge|z|-|a|=R-\\sqrt5$ ($|\\pm2\\pm i|=\\sqrt5$). 허수부끼리 비교하면 답은 음수 $-\\pi e^{-1}\\sin2\\approx-1.05$ (수치적분과 일치). 분모가 짝함수가 아니라서 $\\sin$ 적분이 0이 아니다." }]);

  /* ---------------- 34 ---------------- */
  put(34, {
    q: String.raw`<p>Establish the general result</p>$$\int_0^{2\pi}\frac{\sin^2\theta}{a+b\cos\theta}\,d\theta=\frac{2\pi}{b^2}\left(a-\sqrt{a^2-b^2}\right)$$<p>for $a>b>0$, and use this formula to verify the answer to Problem 7.</p>`,
    fig: function () { return unit([[0, 0, "0"], [-0.5, 0, "z_1"]], [[-2, 0, "z_2"]], null); }, figCaption: "C: |z| = 1, z = 0 (order 2) and z₁ inside, z₂ = 1/z₁ outside",
    tags: TRIG, answer: String.raw`$\frac{2\pi}{b^2}\big(a-\sqrt{a^2-b^2}\big)$; Problem 7: $\frac{\pi}{4}$`, notes: ["#110", "#111 ex1"]
  }, [subst,
    { e: String.raw`<p class="part">ii) Change to complex integral</p>
$$\sin^2\theta=-\frac{(z^2-1)^2}{4z^2},\qquad a+b\cos\theta=\frac{bz^2+2az+b}{2z}$$
$$\begin{aligned}\int_0^{2\pi}\frac{\sin^2\theta}{a+b\cos\theta}d\theta&=\oint_C\frac{-(z^2-1)^2}{4z^2}\cdot\frac{2z}{bz^2+2az+b}\cdot\frac{dz}{iz}\\&=\frac{i}{2}\oint_C\frac{(z^2-1)^2}{z^2(bz^2+2az+b)}dz\end{aligned}$$
$$bz^2+2az+b=b(z-z_1)(z-z_2)$$
$$z_1=\frac{-a+\sqrt{a^2-b^2}}{b},\qquad z_2=\frac{-a-\sqrt{a^2-b^2}}{b}$$
<p>$z_1z_2=1$, $|z_2|>1\Rightarrow|z_1|<1$. Within $C$: $z=0$ (pole of order 2), $z_1$ (simple pole).</p>`,
      k: "$\\frac{-1}{2i}=\\frac{i}{2}$. $a>b>0$이면 $\\sqrt{a^2-b^2}$는 실수이고 $|z_2|=\\frac{a+\\sqrt{a^2-b^2}}{b}>\\frac ab>1$. 두 근의 곱이 $\\frac bb=1$이라 $|z_1|=\\frac1{|z_2|}<1$." },
    { e: String.raw`<p class="part">iii) By Thm 19.5.3 (Residue Thm), with $f(z)=\dfrac{(z^2-1)^2}{z^2(bz^2+2az+b)}$</p>
$$\int_0^{2\pi}\frac{\sin^2\theta}{a+b\cos\theta}d\theta=\frac i2\cdot2\pi i\big[\operatorname{Res}(f(z),0)+\operatorname{Res}(f(z),z_1)\big]$$` },
    { e: String.raw`<p class="part">iv) Residues</p>
<p>By Thm 19.5.2 ($n=2$), with $g(z)=\dfrac{(z^2-1)^2}{bz^2+2az+b}$:</p>
$$\operatorname{Res}(f(z),0)=\lim_{z\to0}g'(z)=\frac{4\cdot0\cdot b-1\cdot2a}{b^2}=-\frac{2a}{b^2}$$
<p>By Thm 19.5.1:</p>
$$\begin{aligned}\operatorname{Res}(f(z),z_1)&=\frac{(z_1^2-1)^2}{z_1^2\,b\,(z_1-z_2)}=\frac{z_1^2(z_1-z_2)^2}{z_1^2\,b\,(z_1-z_2)}\\&=\frac{z_1-z_2}{b}=\frac{2\sqrt{a^2-b^2}}{b^2}\end{aligned}$$
$$\begin{aligned}\therefore\ \int_0^{2\pi}\frac{\sin^2\theta}{a+b\cos\theta}d\theta&=\frac i2\cdot2\pi i\cdot\frac{-2a+2\sqrt{a^2-b^2}}{b^2}\\&=-\pi\cdot\frac{-2a+2\sqrt{a^2-b^2}}{b^2}\\&=\frac{2\pi}{b^2}\left(a-\sqrt{a^2-b^2}\right)\end{aligned}$$
<p>Problem 7: $a=5$, $b=4$:</p>
$$\begin{aligned}\int_0^{2\pi}\frac{\sin^2\theta}{5+4\cos\theta}d\theta&=\frac{2\pi}{16}\left(5-\sqrt{25-16}\right)\\&=\frac{2\pi}{16}\cdot2=\frac{\pi}{4}\end{aligned}$$`,
      k: "$g'(0)$: 몫의 미분 $\\frac{h'k-hk'}{k^2}$, $h=(z^2-1)^2$ ($h(0)=1$, $h'(0)=4z(z^2-1)|_0=0$), $k=bz^2+2az+b$ ($k(0)=b$, $k'(0)=2a$). $z_1z_2=1$이라 $z_1^2-1=z_1^2-z_1z_2=z_1(z_1-z_2)$. $z_1-z_2=\\frac{2\\sqrt{a^2-b^2}}{b}$. Problem 7의 교재 답 $\\pi/4$와 같다." }]);
})();
