/* 공업수학 강의노트 예제 — 19.5 Residues and Residue Theorem */
(function () {
  /* 19.5 ex4 (a) 그림: 직사각형 x=0, x=4, y=-1, y=1 (반시계) */
  function rect(t) {
    t = ((t % 4) + 4) % 4;
    if (t < 1) return [4 * t, -1];
    if (t < 2) return [4, -1 + 2 * (t - 1)];
    if (t < 3) return [4 - 4 * (t - 2), 1];
    return [0, 1 - 2 * (t - 3)];
  }
  function figRect() {
    return Fig.plane({ x: [-1.2, 5.2], y: [-1.9, 1.9], w: 320 }).axes()
      .curve(rect, 0, 4, "c-book", 400).arrows(rect, [0.5, 1.5, 2.5, 3.5], "c-book")
      .dot(1, 0, "1", -4, 20).dot(3, 0, "3", -4, 20)
      .label(4, 0, "4", 6, 18).label(0, 1, "1", -14, -4).label(0, -1, "−1", -24, 16).label(4.3, 1.3, "C", 0, 0, "it")
      .svg("직사각형 contour C: x=0, x=4, y=-1, y=1, 반시계. 안에 z=1, z=3");
  }

  EM.ex("19.5-ex1", {
    head: "Example 1",
    q: String.raw`<p>Find the residue:</p><p>(a) $f(z)=\dfrac{1}{(z-1)^2(z-3)}$ at $z=1$ &nbsp;&nbsp; (b) $f(z)=e^{3/z}$ at $z=0$</p>`,
    tags: [["a₋₁ = residue", "c-key"], ["e^z", "c-exp"]],
    answer: String.raw`(a) $-\frac14$ &nbsp;(b) $3$`,
    detail: function () { return String.raw`
<p class="say">Residue = Laurent series에서 $\frac{1}{z-z_0}$ 항의 계수 $a_{-1}$. 이미 구한 Laurent series를 그대로 읽는다.</p>
<p class="part">(a) In ex2 (b) in ch 19.4,</p>
$$\begin{aligned}f(z)&=\frac{1}{(z-1)^2(z-3)}\\&=-\frac{1}{2(z-1)^2}-\frac{1}{4(z-1)}-\frac18-\frac{(z-1)}{16}\cdots\end{aligned}$$
$$\Rightarrow\ a_{-1}=\operatorname{Res}(f(z),1)=-\frac14$$
<p>Note) $z=1$ is a pole of order 2.</p>
<p class="part">(b) In ex6) in ch 19.3,</p>
$$f(z)=e^{\frac3z}=1+\frac3z+\frac{3^2}{2!\,z^2}+\cdots$$
$$\Rightarrow\ a_{-1}=\operatorname{Res}(f(z),0)=3$$
<p>Note) $z=0$ is an essential singularity (Since principal part has infinitely many nonzero terms)</p>
<p class="say">essential singularity에는 Thm 19.5.1, 19.5.2 같은 공식이 없으므로 Laurent series에서 $a_{-1}$을 직접 읽는 방법밖에 없다.</p>`; }
  });

  EM.ex("19.5-ex2", {
    head: "Example 2",
    q: String.raw`<p>Find the residue at each pole of $f(z)=\dfrac{1}{(z-1)^2(z-3)}$.</p>`,
    tags: [["limit", "c-lim"]],
    answer: String.raw`$\operatorname{Res}(f,3)=\frac14,\ \operatorname{Res}(f,1)=-\frac14$`,
    detail: function () { return String.raw`
<p>Sol) A simple pole at $z=3$. A pole of order 2 at $z=1$.</p>
<p>Find the residue at each pole</p>
<p>① For a simple pole at $z=3$, by Thm 19.5.1,</p>
$$\operatorname{Res}(f(z),3)=\lim_{z\to3}(z-3)f(z)=\lim_{z\to3}\frac{1}{(z-1)^2}=\frac14$$
<p class="say">Thm 19.5.1 (Residue at a simple pole): $\operatorname{Res}(f(z),z_0)=\lim_{z\to z_0}(z-z_0)f(z)$. $(z-3)$이 약분되고 남은 식에 $z=3$을 넣는다.</p>
<p>② For a pole of order 2 at $z=1$, by Thm 19.5.2,</p>
$$\operatorname{Res}(f(z),1)=\frac{1}{(2-1)!}\lim_{z\to1}\frac{d}{dz}(z-1)^2f(z)$$
$$=\lim_{z\to1}\frac{d}{dz}\frac{1}{z-3}=\lim_{z\to1}\frac{-1}{(z-3)^2}=-\frac14$$
<p class="say">Thm 19.5.2 (Residue at a pole of order n): $\operatorname{Res}(f(z),z_0)=\frac{1}{(n-1)!}\lim_{z\to z_0}\frac{d^{n-1}}{dz^{n-1}}(z-z_0)^nf(z)$, 여기서 $n=2$. ex1 (a)의 Laurent series 결과와 같다.</p>`; }
  });

  EM.ex("19.5-ex3", {
    head: "Example 3",
    q: String.raw`<p>Find the residue at each pole of $f(z)=\dfrac{1}{z^4+1}$.</p>`,
    tags: [["n-th root", "c-root"], ["polar form", "c-polar"]],
    answer: String.raw`$\frac14e^{-\frac{3\pi}{4}i},\ \frac14e^{-\frac{9\pi}{4}i},\ \frac14e^{-\frac{15\pi}{4}i},\ \frac14e^{-\frac{21\pi}{4}i}$`,
    detail: function () { return String.raw`
<p>Sol) Remark: $w^n=z$, $z=re^{i\theta}$</p>
$$\begin{aligned}\Rightarrow\ w_k=r^{\frac1n}\Big[&\cos\left(\frac{\theta+2k\pi}{n}\right)\\&+i\sin\left(\frac{\theta+2k\pi}{n}\right)\Big]\end{aligned}$$
<p>$k=0,1,2,\dots,n-1$</p>
<p class="say">pole은 분모 $z^4+1=0$의 근, 즉 $-1$의 네제곱근이다.</p>
<p>Therefore, $z^4=-1\ (n=4)\Rightarrow\theta=\pi,\ r=1$</p>
<p>$\Rightarrow$ Four simple poles</p>
$$z_1=e^{\frac{\pi}{4}i},\quad z_2=e^{\frac{3\pi}{4}i},\quad z_3=e^{\frac{5\pi}{4}i},\quad z_4=e^{\frac{7\pi}{4}i}$$
<p class="say">$\theta_k=\frac{\pi+2k\pi}{4}$, $k=0,1,2,3$. 네 근이 모두 서로 달라 각각 simple pole.</p>
<p>Using alternative formula,</p>
<p class="say">alternative formula (노트 #98): $f=\frac{g}{h}$에서 ① $g$, $h$가 $z_0$에서 analytic, ② $g(z_0)\neq0$이고 $h$가 $z_0$에서 zero of order 1이면 $\operatorname{Res}(f(z),z_0)=\frac{g(z_0)}{h'(z_0)}$. 여기서 $g=1$, $h'=4z^3$.</p>
$$\operatorname{Res}(f(z),z_1)=\frac{1}{4z_1^3}=\frac14e^{-\frac{3\pi}{4}i}$$
$$\operatorname{Res}(f(z),z_2)=\frac{1}{4z_2^3}=\frac14e^{-\frac{9\pi}{4}i}$$
$$\operatorname{Res}(f(z),z_3)=\frac{1}{4z_3^3}=\frac14e^{-\frac{15\pi}{4}i}$$
$$\operatorname{Res}(f(z),z_4)=\frac{1}{4z_4^3}=\frac14e^{-\frac{21\pi}{4}i}$$
<p class="say">$\frac{1}{z_k^3}=e^{-3\theta_k i}$. 예: $z_1^3=e^{\frac{3\pi}{4}i}$ 이므로 $\frac1{4z_1^3}=\frac14e^{-\frac{3\pi}{4}i}$.</p>`; }
  });

  EM.ex("19.5-x1", {
    head: "Extra ①",
    q: String.raw`<p>Find $\operatorname{Res}(f(z),0)$ for $f(z)=ze^{1/z}$.</p>`,
    tags: [["e^z", "c-exp"], ["a₋₁ = residue", "c-key"]],
    answer: String.raw`$\frac12$`,
    detail: function () { return String.raw`
<p>Sol)</p>
$$f(z)=ze^{\frac1z}=z\left(1+\frac{1}{1!\,z}+\frac{1}{2!\,z^2}+\frac{1}{3!\,z^3}+\cdots\right)$$
$$=z+1+\frac{1}{2!\,z}+\frac{1}{3!\,z^2}+\cdots$$
<p class="say">$e^w$ 전개에 $w=\frac1z$를 넣고 $z$를 곱한다. $\frac1z$ 항은 $\frac1{2!\,z}$ 이므로 $a_{-1}=\frac12$. ($z=0$은 essential singularity라 공식 대신 전개로 구한다.)</p>
$$\therefore\ \operatorname{Res}(f(z),z_0)=\frac12$$`; }
  });

  EM.ex("19.5-x2", {
    head: "Extra ②",
    q: String.raw`<p>Find $\operatorname{Res}(f(z),-1)$ for $f(z)=\dfrac{z^2}{1+z}$.</p>`,
    tags: [["a₋₁ = residue", "c-key"]],
    answer: "$1$",
    detail: function () { return String.raw`
<p>Sol)</p>
$$\begin{aligned}f(z)&=\frac{z^2}{1+z}=\frac{z^2-1+1}{1+z}\\&=(z-1)+\frac{1}{1+z}\\&=(z+1)-2+\frac{1}{z+1}\end{aligned}$$
<p class="say">$(z+1)$의 거듭제곱으로 정리하면 이미 $z_0=-1$ 둘레 Laurent series다. $\frac{1}{z+1}$의 계수가 1.</p>
$$\therefore\ \operatorname{Res}(f(z),z_0)=1$$`; }
  });

  EM.ex("19.5-x3", {
    head: "Extra ③",
    q: String.raw`<p>Find $\operatorname{Res}(f(z),2)$ for $f(z)=\dfrac{1}{(2-z)^3}$.</p>`,
    tags: [["a₋₁ = residue", "c-key"]],
    answer: "$0$",
    detail: function () { return String.raw`
<p>Sol)</p>
$$f(z)=\frac{-1}{(z-2)^3}$$
<p class="say">$(2-z)^3=-(z-2)^3$. Laurent series가 $\frac{-1}{(z-2)^3}$ 한 항뿐이라 $\frac1{z-2}$ 항이 없다. pole of order 3이지만 residue는 0.</p>
$$\therefore\ \operatorname{Res}(f(z),z_0)=0$$`; }
  });

  EM.ex("19.5-x4", {
    head: "Extra ④",
    q: String.raw`<p>Prove that the residue of $\cot(\pi z)$ is $\dfrac{1}{\pi}$ at every pole.</p>`,
    tags: [["zeros of sin z", "c-zero"], ["sin z (Euler)", "c-trig"]],
    answer: String.raw`$\operatorname{Res}(\cot\pi z,n)=\frac1\pi$ for every integer $n$`,
    detail: function () { return String.raw`
<p>Sol)</p>
$$\cot(\pi z)=\frac{\cos(\pi z)}{\sin(\pi z)}$$
<p>When $\sin(\pi z)=0$, $\pi z=n\pi\Rightarrow z=n$ (A simple pole)</p>
<p class="say">$\sin w$의 영점은 실수 $n\pi$뿐이다(노트 17.7). $h(z)=\sin(\pi z)$, $h'(n)=\pi\cos(n\pi)=\pm\pi\neq0$ 이므로 zero of order 1, 분자 $\cos(n\pi)=\pm1\neq0$ → simple pole.</p>
$$\therefore\ \operatorname{Res}(\cot(\pi z),n)=\left.\frac{\cos(\pi z)}{\pi\cos(\pi z)}\right|_{z=n}=\frac1\pi$$
<p>Using alternative formula</p>
<p class="say">$\frac{g(z_0)}{h'(z_0)}$, $g=\cos(\pi z)$, $h'=\pi\cos(\pi z)$.</p>`; }
  });

  EM.ex("19.5-ex4", {
    head: "Example 4",
    q: String.raw`<p>Evaluate</p>$$\oint_C\frac{1}{(z-1)^2(z-3)}\,dz,$$<p>where (a) $C$ is the rectangle defined by $x=0,\ x=4,\ y=-1,\ y=1$; (b) $C$ is the circle $|z|=2$.</p>`,
    fig: figRect, figCaption: "(a) C: rectangle x = 0, x = 4, y = −1, y = 1",
    tags: [["Thm 18.2.2", "c-multi"], ["circle |z−z₀|=ρ", "c-disk"]],
    answer: String.raw`(a) $0$ &nbsp;(b) $-\frac{\pi}{2}i$`,
    detail: function () { return String.raw`
<p class="part">(a)</p>
<p>Since poles $z=1$ and $z=3$ are within $C$,</p>
$$\begin{aligned}&\oint_C\frac{1}{(z-1)^2(z-3)}dz\\&\overset{\text{By Thm 19.5.3}}{=}2\pi i\big[\operatorname{Res}(f(z),1)+\operatorname{Res}(f(z),3)\big]\end{aligned}$$
<p class="say">Thm 19.5.3 (Cauchy's Residue Theorem, 노트 #102): $D$가 simply connected domain, $C$가 $D$ 안의 simple closed contour(positive direction)이고, $f$가 $C$ 안의 유한 개 singular points $z_1,\dots,z_n$을 빼면 within $C$에서 analytic이면 $\oint_Cf\,dz=2\pi i\sum_{k=1}^{n}\operatorname{Res}(f(z),z_k)$. ($C$ 위에는 singular point가 없어야 한다.) 직사각형은 $0\le x\le4$, $-1\le y\le1$ 이므로 1과 3이 모두 안에 있다.</p>
$$=2\pi i\left[-\frac14+\frac14\right]=0$$
<p>$z=1$: a pole of order 2 (Thm 19.5.2), $z=3$: a simple pole (Thm 19.5.1). Refer to ex2)</p>
<p class="part">(b)</p>
<p>Since only the pole $z=1$ is within $C$,</p>
<p class="say">$|1|<2$ 이지만 $|3|>2$ 이라 3은 원 밖.</p>
$$\begin{aligned}\oint_C\frac{1}{(z-1)^2(z-3)}dz&=2\pi i\operatorname{Res}(f(z),1)\\&=2\pi i\left(-\frac14\right)=-\frac{\pi}{2}i\end{aligned}$$`; }
  });

  EM.ex("19.5-ex5", {
    head: "Example 5",
    q: String.raw`<p>Evaluate</p>$$\oint_C\frac{2z+6}{z^2+4}\,dz,$$<p>where $C$ is the circle $|z-i|=2$.</p>`,
    tags: [["circle |z−z₀|=ρ", "c-disk"]],
    answer: String.raw`$\pi(3+2i)$`,
    detail: function () { return String.raw`
<p>Sol)</p>
$$z^2+4=(z+2i)(z-2i)=0$$
<p>$\Rightarrow$ Two simple poles at $z=\pm2i$ $\Rightarrow$ Only $z=2i$ is within $C$.</p>
<p class="say">중심 $i$, 반지름 2인 원: $|2i-i|=1<2$ (안), $|-2i-i|=3>2$ (밖).</p>
$$\oint_C\frac{2z+6}{z^2+4}dz=2\pi i\operatorname{Res}(f(z),2i)$$
$$\overset{\text{By Thm 19.5.1}}{=}2\pi i\lim_{z\to2i}(z-2i)\cdot\frac{2z+6}{(z-2i)(z+2i)}$$
$$=2\pi i\left(\frac{6+4i}{4i}\right)=\pi(3+2i)$$
<p class="say">Alternative form으로도 같다: $\frac{g(z_0)}{h'(z_0)}=\frac{4i+6}{2\cdot2i}$. 계산: $2\pi i\cdot\frac{6+4i}{4i}=\frac{\pi(6+4i)}{2}=\pi(3+2i)$.</p>`; }
  });

  EM.ex("19.5-ex6", {
    head: "Example 6",
    q: String.raw`<p>Evaluate</p>$$\oint_C\frac{e^z}{z^4+5z^3}\,dz,$$<p>where $C$ is the circle $|z|=2$.</p>`,
    tags: [["circle |z−z₀|=ρ", "c-disk"], ["e^z", "c-exp"]],
    answer: String.raw`$\dfrac{17\pi}{125}i$`,
    detail: function () { return String.raw`
<p>Sol)</p>
$$z^4+5z^3=z^3(z+5)$$
<p>$\Rightarrow$ $z=0$: a pole of order 3, &nbsp; $z=-5$: a simple pole</p>
<p class="say">$|z|=2$ 안에는 0만 있고 $-5$는 밖. 그래서 0의 residue만 필요하다.</p>
$$\oint_C\frac{e^z}{z^4+5z^3}dz=2\pi i\operatorname{Res}(f(z),0)$$
$$\overset{\text{By Thm 19.5.2}}{=}2\pi i\cdot\frac{1}{2!}\lim_{z\to0}\frac{d^2}{dz^2}z^3\cdot\frac{e^z}{z^3(z+5)}$$
<p class="say">$n=3$ 이라 $\frac{1}{(3-1)!}$과 2계 도함수. $z^3$이 약분되어 $\frac{e^z}{z+5}$를 두 번 미분한다.</p>
$$=\pi i\lim_{z\to0}\frac{(z^2+8z+17)e^z}{(z+5)^3}=\frac{17\pi}{125}i$$
<p class="say">$\left(\frac{e^z}{z+5}\right)'=\frac{(z+4)e^z}{(z+5)^2}$, $\left(\frac{(z+4)e^z}{(z+5)^2}\right)'=\frac{(z^2+8z+17)e^z}{(z+5)^3}$. $z=0$에서 $\frac{17}{125}$.</p>`; }
  });

  EM.ex("19.5-ex7", {
    head: "Example 7",
    q: String.raw`<p>Evaluate $\displaystyle\oint_C\tan z\,dz$, where $C$ is the circle $|z|=2$.</p>`,
    tags: [["zeros of cos z", "c-zero"], ["sin z (Euler)", "c-trig"]],
    answer: String.raw`$-4\pi i$`,
    detail: function () { return String.raw`
<p>Sol)</p>
$$\tan z=\frac{\sin z}{\cos z}=\frac{g(z)}{h(z)}$$
<p>$\Rightarrow$ Simple poles at $z=\dfrac{(2n+1)\pi}{2}$, $n=0,\pm1,\pm2,\dots$ for $\cos z=0$</p>
<p class="say">$\cos z$의 영점은 실수 $\frac{(2n+1)\pi}{2}$뿐(노트 17.7). $|z|=2$ 안에는 $\pm\frac\pi2\approx\pm1.57$만 들어가고 $\pm\frac{3\pi}{2}\approx\pm4.71$은 밖.</p>
$$\oint_C\tan z\,dz=2\pi i\Big[\underbrace{\operatorname{Res}\big(f(z),-\tfrac\pi2\big)}_{(i)}+\underbrace{\operatorname{Res}\big(f(z),\tfrac\pi2\big)}_{(ii)}\Big]$$
<p>Alternative form</p>
$$\text{(i)}\ \operatorname{Res}\big(f(z),-\tfrac\pi2\big)=\frac{\sin(-\frac\pi2)}{-\sin(-\frac\pi2)}=-1$$
$$\text{(ii)}\ \operatorname{Res}\big(f(z),\tfrac\pi2\big)=\frac{\sin(\frac\pi2)}{-\sin(\frac\pi2)}=-1$$
<p class="say">$h'(z)=-\sin z$. 그래서 $\frac{g}{h'}=\frac{\sin z}{-\sin z}=-1$.</p>
$$\Rightarrow\ \oint_C\tan z\,dz=2\pi i(-1-1)=-4\pi i$$`; }
  });

  EM.ex("19.5-ex8", {
    head: "Example 8",
    q: String.raw`<p>Evaluate $\displaystyle\oint_C e^{3/z}\,dz$, where $C$ is the circle $|z|=1$.</p>`,
    tags: [["e^z", "c-exp"], ["a₋₁ = residue", "c-key"]],
    answer: String.raw`$6\pi i$`,
    detail: function () { return String.raw`
<p>Sol) From ex1) (b),</p>
$$e^{\frac3z}=1+\frac3z+\frac{3^2}{2!\,z^2}+\cdots$$
$$\text{Therefore }a_{-1}=\operatorname{Res}\big(e^{\frac3z},0\big)=3$$
<p>($z=0$: an essential singularity)</p>
$$\oint_Ce^{\frac3z}dz=2\pi i\operatorname{Res}(f(z),0)=2\pi i\times3=6\pi i$$
<p class="say">$z=0$이 $|z|=1$ 안의 유일한 singular point라 Residue Theorem을 그대로 쓴다. essential singularity여도 residue만 알면 된다.</p>`; }
  });

  EM.ex("19.5-p18", {
    head: "Problem 19.5 (18)",
    q: String.raw`<p>Evaluate</p>$$\oint_C\frac{z+1}{z^2(z-2i)}\,dz,$$<p>where (a) $|z|=1$; (b) $|z-2i|=1$; (c) $|z-2i|=4$.</p>`,
    tags: [["circle |z−z₀|=ρ", "c-disk"]],
    answer: String.raw`(a) $-\pi+\frac{\pi}{2}i$ &nbsp;(b) $\pi-\frac{\pi}{2}i$ &nbsp;(c) $0$`,
    detail: function () { return String.raw`
<p class="say">pole: $z=0$ (order 2), $z=2i$ (simple). 원마다 어느 pole이 안에 있는지만 다르다.</p>
<p class="part">(a) $|z|=1$</p>
$$\oint_C\frac{z+1}{z^2(z-2i)}dz\overset{\text{By Thm 19.5.2}}{=}2\pi i\operatorname{Res}(f(z),0)$$
<p class="say">$|z|=1$ 안에는 0만 있다($|2i|=2>1$).</p>
<p class="part">(b) $|z-2i|=1$</p>
$$\oint_C\frac{z+1}{z^2(z-2i)}dz\overset{\text{By Thm 19.5.1}}{=}2\pi i\operatorname{Res}(f(z),2i)$$
<p class="say">중심 $2i$, 반지름 1: $2i$만 안, 0은 거리 2라 밖.</p>
<p class="part">(c) $|z-2i|=4$</p>
$$\oint_C\frac{z+1}{z^2(z-2i)}dz=2\pi i\operatorname{Res}(f(z),0)+2\pi i\operatorname{Res}(f(z),2i)$$
<p class="say">반지름 4라 0과 $2i$ 둘 다 안.</p>
<div class="add">노트는 위 식까지만 썼다. 값을 넣으면:
$$\begin{aligned}\operatorname{Res}(f,0)&=\lim_{z\to0}\frac{d}{dz}\frac{z+1}{z-2i}=\lim_{z\to0}\frac{-1-2i}{(z-2i)^2}=\frac{1+2i}{4}\\ \operatorname{Res}(f,2i)&=\lim_{z\to2i}\frac{z+1}{z^2}=\frac{1+2i}{-4}\end{aligned}$$
(a) $2\pi i\cdot\frac{1+2i}{4}=-\pi+\frac\pi2i$, (b) $2\pi i\cdot\frac{-(1+2i)}{4}=\pi-\frac\pi2i$, (c) 두 값의 합 $=0$.</div>`; }
  });

  EM.ex("19.5-r2", {
    head: "Example 2 in Ch 18.4 (two methods)",
    q: String.raw`<p>Evaluate</p>$$\oint_C\frac{z}{z^2+9}\,dz,\qquad C:\ |z-2i|=4$$<p>(M1) by Cauchy's integral formula, and (M2) by the residue theorem.</p>`,
    tags: [["circle |z−z₀|=ρ", "c-disk"], ["deformation of contours", "c-def"]],
    answer: String.raw`$\pi i$`,
    detail: function () { return String.raw`
<p class="part">(M1) Use Cauchy's Integral Formula $\left(f(z_0)=\frac{1}{2\pi i}\oint_C\frac{f(z)}{z-z_0}dz\right)$</p>
$$\oint_C\frac{z}{z^2+9}dz=\oint_{C_1}\frac{\frac{z}{z+3i}}{z-3i}dz\qquad\left(f(z)=\frac{z}{z+3i}\right)$$
$$=2\pi i\,f(3i)=2\pi i\cdot\frac{3i}{6i}=\pi i$$
<p class="say">노트 그림의 $C_1$은 $3i$ 둘레 작은 원. 안에 있는 singular point는 $3i$ 하나뿐이다.</p>
<p class="part">(M2) Use Residue Theorem</p>
$$\oint_C\frac{z}{z^2+9}dz=2\pi i\operatorname{Res}(f(z),3i)$$
$$=2\pi i\lim_{z\to3i}(z-3i)\frac{z}{(z+3i)(z-3i)}=2\pi i\cdot\frac{3i}{6i}=\pi i$$
<p class="say">Alternative form: $\operatorname{Res}(f(z),3i)=\frac{3i}{2\cdot3i}=\frac12$. 두 방법 모두 결국 같은 값 $\frac{3i}{6i}=\frac12$을 계산한다.</p>`; }
  });
})();
