/* 공업수학 강의노트 예제 — 19.6 Evaluation of Real Integrals, 20.3 LFT */
(function () {
  EM.ex("19.6-ex1", {
    head: "Example 1",
    q: String.raw`<p>Evaluate</p>$$\int_0^{2\pi}\frac{1}{(2+\cos\theta)^2}\,d\theta.$$`,
    tags: [["cos θ = (z+z⁻¹)/2", "c-trig"], ["n-th root", "c-root"]],
    answer: String.raw`$\dfrac{4}{i}\cdot2\pi i\cdot\dfrac{1}{6\sqrt3}=\dfrac{4\pi}{3\sqrt3}$`,
    detail: function () { return String.raw`
<p>Sol) By $d\theta=\dfrac{dz}{iz}$, $\cos\theta=\dfrac{z+z^{-1}}{2}$, $\theta\in[0,2\pi]\to C:|z|=1$</p>
<p class="say">$z=e^{i\theta}$로 두면 $\theta$가 0에서 $2\pi$까지 갈 때 $z$는 단위원을 반시계로 한 바퀴 돈다(노트 #110 strategy).</p>
$$\begin{aligned}&\int_0^{2\pi}\frac{1}{(2+\cos\theta)^2}d\theta\\&=\frac4i\oint_C\frac{z}{(z^2+4z+1)^2}dz\end{aligned}$$
<p class="say">$2+\frac{z+z^{-1}}{2}=\frac{z^2+4z+1}{2z}$. 제곱의 역수는 $\frac{4z^2}{(z^2+4z+1)^2}$, 여기에 $\frac{dz}{iz}$를 곱하면 $\frac4i\cdot\frac{z}{(z^2+4z+1)^2}dz$.</p>
$$=\frac4i\oint_C\frac{z}{(z-z_0)^2(z-z_1)^2}dz$$
<p>($\because\ z_0=-2-\sqrt3,\ z_1=-2+\sqrt3$)</p>
<p class="say">$z^2+4z+1=0$의 근. $|z_1|=2-\sqrt3\approx0.27<1$ (안, pole of order 2), $|z_0|\approx3.73$ (밖).</p>
<p>By Residue Theorem,</p>
$$\oint_C\frac{z}{(z^2+4z+1)^2}dz=2\pi i\operatorname{Res}(f(z),z_1)$$
<p>By Thm 19.5.2,</p>
$$\operatorname{Res}(f(z),z_1)=\lim_{z\to z_1}\frac{d}{dz}(z-z_1)^2f(z)=\lim_{z\to z_1}\frac{d}{dz}\frac{z}{(z-z_0)^2}$$
$$=-\lim_{z\to z_1}\frac{z+z_0}{(z-z_0)^3}=\frac{1}{6\sqrt3}$$
<p class="say">$\frac{d}{dz}\frac{z}{(z-z_0)^2}=\frac{(z-z_0)-2z}{(z-z_0)^3}=-\frac{z+z_0}{(z-z_0)^3}$. $z_1+z_0=-4$, $z_1-z_0=2\sqrt3$ 이므로 $-\frac{-4}{(2\sqrt3)^3}=\frac{4}{24\sqrt3}=\frac{1}{6\sqrt3}$.</p>
$$\begin{aligned}\therefore\int_0^{2\pi}\frac{d\theta}{(2+\cos\theta)^2}&=\frac4i\oint_C\frac{z\,dz}{(z^2+4z+1)^2}\\&\qquad\uparrow\ \text{Changed to complex integral}\\&=\frac4i\cdot2\pi i\operatorname{Res}(f(z),z_1)\\&\qquad\uparrow\ \text{Residue Theorem}\\&=\frac4i\cdot2\pi i\cdot\frac{1}{6\sqrt3}\\&\qquad\uparrow\ \text{Thm 19.5.2}\end{aligned}$$
<div class="add">$\frac4i\cdot2\pi i\cdot\frac{1}{6\sqrt3}=\frac{8\pi}{6\sqrt3}=\frac{4\pi}{3\sqrt3}=\frac{4\sqrt3}{9}\pi\approx2.418$ (수치적분 값과 일치)</div>`; }
  });

  EM.ex("19.6-x1", {
    head: "Extra Problem",
    q: String.raw`<p>Evaluate</p>$$\int_0^{\pi}\frac{1}{5+4\cos\theta}\,d\theta.$$`,
    tags: [["cos θ = (z+z⁻¹)/2", "c-trig"]],
    answer: String.raw`$\dfrac{\pi}{3}$`,
    detail: function () { return String.raw`
$$\int_0^{\pi}\frac{d\theta}{5+4\cos\theta}=\frac12\int_{-\pi}^{\pi}\frac{d\theta}{5+4\cos\theta}$$
<p class="say">$\cos\theta$는 짝함수라 $[0,\pi]$ 적분은 $[-\pi,\pi]$ 적분의 절반. 한 바퀴($2\pi$)가 되어야 단위원 적분으로 바꿀 수 있다.</p>
$$=\frac12\oint_C\frac{1}{iz}\cdot\frac{dz}{5+2z+\frac2z}$$
<p>($\because\ d\theta=\frac{dz}{iz},\ \cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}$)</p>
$$=\frac1{2i}\oint_C\frac{dz}{2z^2+5z+2}=\frac1{2i}\oint_C\frac{dz}{2(z+\frac12)(z+2)}$$
$$=\frac1{4i}\oint_C\frac{dz}{(z+\frac12)(z+2)}$$
<p class="say">$|z|=1$ 안에는 $-\frac12$만 있고 $-2$는 밖.</p>
$$\begin{aligned}&=\frac1{4i}\cdot2\pi i\cdot\operatorname{Res}\left(\frac{1}{(z+\frac12)(z+2)},-\frac12\right)\\&=\frac{\pi}{3}\end{aligned}$$
<p class="say">simple pole이라 $\operatorname{Res}=\frac{1}{-\frac12+2}=\frac23$. 그래서 $\frac{1}{4i}\cdot2\pi i\cdot\frac23=\frac\pi3$.</p>`; }
  });

  EM.ex("19.6-ex2", {
    head: "Example 2",
    q: String.raw`<p>Evaluate the Cauchy principal value of</p>$$\int_{-\infty}^{\infty}\frac{1}{(x^2+1)(x^2+9)}\,dx.$$`,
    tags: [["ML inequality", "c-ml"], ["triangle inequality", "c-tri"]],
    answer: String.raw`$\dfrac{\pi}{12}$`,
    detail: function () { return String.raw`
<p>Sol) i) $f(z)=\dfrac{1}{(z^2+1)(z^2+9)}$</p>
<p>ii) $f(z)=\dfrac{1}{(z-i)(z+i)(z-3i)(z+3i)}$</p>
<p class="say">노트 #114 method: $C=C_R\cup[-R,R]$ (위 반원 $C_R$, $R>3$)이 upper half-plane의 pole $i$, $3i$를 모두 감싸게 한다.</p>
$$\begin{aligned}\text{iii)}\ &\oint_C\frac{dz}{(z^2+1)(z^2+9)}\\&=\underbrace{\int_{-R}^{R}\frac{dx}{(x^2+1)(x^2+9)}}_{I_1}+\underbrace{\int_{C_R}\frac{dz}{(z^2+1)(z^2+9)}}_{I_2}\\&=2\pi i\big[\operatorname{Res}(f(z),i)+\operatorname{Res}(f(z),3i)\big]\\&=2\pi i\left[\frac{1}{16i}-\frac{1}{48i}\right]=\frac{\pi}{12}\end{aligned}$$
<p class="say">By Thm 19.5.1 or alternative form: $\operatorname{Res}(f,i)=\frac{1}{2i\cdot(i^2+9)}=\frac{1}{16i}$, $\operatorname{Res}(f,3i)=\frac{1}{((3i)^2+1)\cdot6i}=-\frac{1}{48i}$. 합 $\frac{2}{48i}=\frac{1}{24i}$, $\times2\pi i=\frac\pi{12}$.</p>
$$\text{iv) Show }\lim_{R\to\infty}\underbrace{\int_{C_R}\frac{dz}{(z^2+1)(z^2+9)}}_{I_2}=0$$
<p>Pf)</p>
$$\begin{aligned}|(z^2+1)(z^2+9)|&=|z^2+1|\,|z^2+9|\\&\ge\big||z|^2-1\big|\,\big||z|^2-9\big|\\&=(R^2-1)(R^2-9)\end{aligned}$$
<p class="say">triangle inequality의 역방향 $|a+b|\ge\big||a|-|b|\big|$. $C_R$ 위에서 $|z|=R$.</p>
<p>By ML inequality,</p>
$$\begin{aligned}\lim_{R\to\infty}|I_2|&=\lim_{R\to\infty}\left|\int_{C_R}\frac{dz}{(z^2+1)(z^2+9)}\right|\\&\le\lim_{R\to\infty}\frac{\pi R}{(R^2-1)(R^2-9)}\to0\end{aligned}$$
<p class="say">$L=\pi R$ (반원 길이), $M=\frac{1}{(R^2-1)(R^2-9)}$. 분모가 $R^4$차라 0으로 간다.</p>
$$\begin{aligned}\therefore\ \text{P.V.}\int_{-\infty}^{\infty}\frac{dx}{(x^2+1)(x^2+9)}&=\lim_{R\to\infty}\underbrace{\int_{-R}^{R}\frac{dx}{(x^2+1)(x^2+9)}}_{I_1}\\&=\frac{\pi}{12}\end{aligned}$$`; }
  });

  EM.ex("19.6-ex3", {
    head: "Example 3",
    q: String.raw`<p>Evaluate the Cauchy principal value of</p>$$\int_{-\infty}^{\infty}\frac{1}{x^4+1}\,dx.$$`,
    tags: [["n-th root", "c-root"], ["polar form", "c-polar"]],
    answer: String.raw`$\dfrac{\pi}{\sqrt2}$`,
    detail: function () { return String.raw`
<p>Sol) Degree of $P(z)=0$, Degree of $Q(z)=4$</p>
<p>So, the condition in Thm 19.6.1 is satisfied. (Step iv) skipped)</p>
<p class="say">Thm 19.6.1 (노트 #116): $f=\frac{P}{Q}$, $\deg Q\ge\deg P+2$이고 $C_R$이 반원 $z=Re^{i\theta}$, $0\le\theta\le\pi$이면 $R\to\infty$일 때 $\int_{C_R}f\,dz\to0$. 여기선 $4\ge0+2$ 이므로 ex2의 iv) (ML 증명)을 생략할 수 있다.</p>
<p>From ex3) in Ch 19.5, $f(z)=\dfrac{1}{z^4+1}$ has four simple poles:</p>
$$z_1=e^{\frac{\pi}{4}i},\quad z_2=e^{\frac{3\pi}{4}i},\quad z_3=e^{\frac{5\pi}{4}i},\quad z_4=e^{\frac{7\pi}{4}i}$$
<p>We consider them in only upper half-plane.</p>
<p class="say">위 반원 contour 안에 들어가는 것은 허수부가 양수인 $z_1$, $z_2$.</p>
$$\operatorname{Res}(f(z),z_1)=-\frac{1}{4\sqrt2}-\frac{1}{4\sqrt2}i$$
$$\operatorname{Res}(f(z),z_2)=\frac{1}{4\sqrt2}-\frac{1}{4\sqrt2}i$$
<p class="say">ex3 (19.5)의 $\frac14e^{-\frac{3\pi}{4}i}$, $\frac14e^{-\frac{9\pi}{4}i}=\frac14e^{-\frac{\pi}{4}i}$를 직교형식으로 쓴 것.</p>
$$\begin{aligned}&\text{Therefore, P.V.}\int_{-\infty}^{\infty}\frac{dx}{x^4+1}\\&=\lim_{R\to\infty}\int_{-R}^{R}\frac{dx}{x^4+1}\end{aligned}$$
$$=2\pi i\big[\operatorname{Res}(f(z),z_1)+\operatorname{Res}(f(z),z_2)\big]=\frac{\pi}{\sqrt2}$$
<p class="say">합 $=-\frac{2}{4\sqrt2}i=-\frac{i}{2\sqrt2}$, $\times2\pi i=\frac{\pi}{\sqrt2}$.</p>`; }
  });

  EM.ex("19.6-ex4", {
    head: "Example 4",
    q: String.raw`<p>Evaluate the Cauchy principal value of</p>$$\int_0^{\infty}\frac{x\sin x}{x^2+9}\,dx.$$`,
    tags: [["e^{iθ} (Euler)", "c-exp"]],
    answer: String.raw`$\dfrac{\pi}{2e^3}$`,
    detail: function () { return String.raw`
<p>Sol)</p>
$$\int_0^{\infty}\frac{x\sin x}{x^2+9}dx=\frac12\int_{-\infty}^{\infty}\frac{x\sin x}{x^2+9}dx\ \cdots\ \text{①}$$
<p>($\because$ even function)</p>
<p class="say">$x\sin x$는 짝함수, $x^2+9$도 짝함수.</p>
<p>Start with $\displaystyle\oint_C\frac{z}{z^2+9}e^{iz}dz$ with $\alpha=1$, where $C_R:\ z=Re^{i\theta},\ 0\le\theta\le\pi$</p>
<p class="say">$\sin x$를 직접 쓰지 않고 $e^{ix}=\cos x+i\sin x$의 허수부로 얻는다(노트 #117). upper half-plane의 pole은 $3i$.</p>
<p>By Thm 19.5.3 (Residue Thm),</p>
$$\begin{aligned}\oint_C\frac{ze^{iz}}{z^2+9}dz&=\int_{C_R}\frac{z}{z^2+9}e^{iz}dz+\int_{-R}^{R}\frac{xe^{ix}}{x^2+9}dx\\&=2\pi i\operatorname{Res}\big(f(z)e^{iz},3i\big)\end{aligned}$$
<p>By $\operatorname{Res}(f(z),z_0)=\dfrac{g(z_0)}{h'(z_0)}$ where $f(z)=\dfrac{g(z)}{h(z)}$,</p>
$$\operatorname{Res}\big(f(z)e^{iz},3i\big)=\left.\frac{ze^{iz}}{2z}\right|_{3i}=\frac{e^{-3}}{2}$$
<p class="say">$e^{i\cdot3i}=e^{-3}$.</p>
<p>By Thm 19.6.2, $\displaystyle\lim_{R\to\infty}\int_{C_R}f(z)e^{iz}dz=0$ (Degree of $P(z)=1$, $Q(z)=2$, $2>1$)</p>
<p class="say">Thm 19.6.2 (노트 #117): $\deg Q\ge\deg P+1$, $C_R$이 반원 $z=Re^{i\theta}$, $0\le\theta\le\pi$, $\alpha>0$이면 $R\to\infty$일 때 $\int_{C_R}\frac{P}{Q}e^{i\alpha z}dz\to0$.</p>
$$\begin{aligned}\text{Therefore, P.V.}\int_{-\infty}^{\infty}\frac{x}{x^2+9}e^{ix}dx&=2\pi i\left(\frac{e^{-3}}{2}\right)\\&=\frac{\pi}{e^3}i\end{aligned}$$
<p>By $e^{ix}=\cos x+i\sin x$,</p>
$$\begin{aligned}&\text{P.V.}\int_{-\infty}^{\infty}\frac{xe^{ix}}{x^2+9}dx\\&=\text{P.V.}\left[\int_{-\infty}^{\infty}\frac{x\cos x}{x^2+9}dx+i\int_{-\infty}^{\infty}\frac{x\sin x}{x^2+9}dx\right]\\&=\frac{\pi i}{e^3}\end{aligned}$$
$$\Rightarrow\ \text{P.V.}\int_{-\infty}^{\infty}\frac{x\cos x}{x^2+9}dx=0$$
$$\text{P.V.}\int_{-\infty}^{\infty}\frac{x\sin x}{x^2+9}dx=\frac{\pi}{e^3}$$
<p class="say">실수부와 허수부를 각각 비교한다.</p>
$$\begin{aligned}\therefore\ \text{P.V.}\int_0^{\infty}\frac{x\sin x}{x^2+9}dx&\overset{\text{By ①}}{=}\frac12\,\text{P.V.}\int_{-\infty}^{\infty}\frac{x\sin x}{x^2+9}dx\\&=\frac{\pi}{2e^3}\end{aligned}$$`; }
  });

  EM.ex("19.6-ex5", {
    head: "Example 5",
    q: String.raw`<p>Evaluate the Cauchy principal value of</p>$$\int_{-\infty}^{\infty}\frac{\sin x}{x(x^2-2x+2)}\,dx.$$`,
    tags: [["e^{iθ} (Euler)", "c-exp"]],
    answer: String.raw`$\dfrac{\pi}{2}\big[1+e^{-1}(\sin1-\cos1)\big]$`,
    detail: function () { return String.raw`
<p>Sol) Start with $\displaystyle\oint_C\frac{e^{iz}dz}{z(z^2-2z+2)}$ &nbsp; ($f(z)$ has simple poles at $z=0$ and $z=1+i$)</p>
<p class="say">$z^2-2z+2=0\Rightarrow z=1\pm i$. upper half-plane에는 $1+i$, 그리고 실수축 위에 $z=0$이 있다. 실수축 위의 pole은 작은 반원 $C_r$로 돌아간다(indented contour).</p>
$$\begin{aligned}\oint_C&=\int_{C_R}+\int_{-R}^{-r}+\underbrace{\int_{-C_r}}_{=-\int_{C_r}}+\int_r^R\\&=2\pi i\operatorname{Res}\big(f(z)e^{iz},1+i\big)\ \cdots\ (*)\end{aligned}$$
<p class="say">contour 안에 있는 pole은 $1+i$뿐($z=0$은 작은 반원이 피해 간다). $-C_r$은 $C_r$과 반대 방향.</p>
<p>$R\to\infty$, $r\to0$, for both side of $(*)$,</p>
$$\lim_{R\to\infty}\int_{C_R}+\lim_{\substack{R\to\infty\\r\to0}}\int_{-R}^{-r}+\lim_{\substack{R\to\infty\\r\to0}}\int_r^R-\lim_{r\to0}\int_{C_r}$$
$$=2\pi i\operatorname{Res}\big(f(z)e^{iz},1+i\big)$$
<ul class="facts">
  <li>$\displaystyle\lim_{R\to\infty}\int_{C_R}=0$ &nbsp;(By Thm 19.6.2)</li>
  <li>$\displaystyle\lim\int_{-R}^{-r}+\lim\int_r^R=\lim_{R\to\infty}\int_{-R}^{R}$</li>
  <li>$\displaystyle\lim_{r\to0}\int_{C_r}=\pi i\operatorname{Res}(f(z)e^{iz},0)$ &nbsp;(by Thm 19.6.3)</li>
</ul>
<p class="say">Thm 19.6.3 (노트 #119): $f$가 실수축 위 $z=c$에서 simple pole이고 $C_r$이 $z=c+re^{i\theta}$, $0\le\theta\le\pi$ (위쪽 반원, $c+r$에서 $c-r$로 가는 방향)이면 $\lim_{r\to0}\int_{C_r}f\,dz=\pi i\operatorname{Res}(f(z),c)$. 우리 contour는 이것을 거꾸로 도는 $-C_r$이라 $-\int_{C_r}$로 들어간다.</p>
$$\begin{aligned}\Rightarrow\ &\text{P.V.}\int_{-\infty}^{\infty}\frac{e^{ix}}{x(x^2-2x+2)}dx-\pi i\underbrace{\operatorname{Res}\big(f(z)e^{iz},0\big)}_{\frac12}\\&=2\pi i\underbrace{\operatorname{Res}\big(f(z)e^{iz},1+i\big)}_{-\frac{e^{-1+i}}{4}(1+i)}\end{aligned}$$
<p class="say">$\operatorname{Res}(\cdot,0)=\frac{e^0}{0-0+2}=\frac12$. $\operatorname{Res}(\cdot,1+i)=\frac{e^{i(1+i)}}{(1+i)\cdot2i}=\frac{e^{-1+i}}{2i-2}=-\frac{e^{-1+i}}{4}(1+i)$, 그리고 $e^{-1+i}=e^{-1}e^{i}=e^{-1}(\cos1+i\sin1)$.</p>
$$\begin{aligned}\Rightarrow\ &\text{P.V.}\int_{-\infty}^{\infty}\frac{e^{ix}}{x(x^2-2x+2)}dx\\&=\pi i\left(\frac12\right)+2\pi i\left(-\frac{e^{-1+i}}{4}(1+i)\right)\end{aligned}$$
$$\begin{aligned}\therefore\ &\text{P.V.}\int_{-\infty}^{\infty}\frac{\cos x}{x(x^2-2x+2)}dx\\&=\frac{\pi}{2}e^{-1}(\sin1+\cos1)\end{aligned}$$
<p>(Real Part)</p>
$$\begin{aligned}&\text{P.V.}\int_{-\infty}^{\infty}\frac{\sin x}{x(x^2-2x+2)}dx\\&=\frac{\pi}{2}\big[1+e^{-1}(\sin1-\cos1)\big]\end{aligned}$$
<p>(Imaginary Part)</p>
<p class="say">$(\cos1+i\sin1)(1+i)=(\cos1-\sin1)+i(\cos1+\sin1)$. 이것에 $-\frac{\pi i}{2}e^{-1}$을 곱해 실수부·허수부로 나누면 위 두 식이 나온다.</p>`; }
  });

  EM.ex("19.6-x2", {
    head: "Extra Problem",
    q: String.raw`<p>Evaluate the Cauchy principal value of</p>$$\int_0^{\infty}\frac{\sin x}{x(x^2+1)}\,dx.$$`,
    tags: [["e^{iθ} (Euler)", "c-exp"]],
    answer: String.raw`$\dfrac{\pi}{2}(1-e^{-1})$`,
    detail: function () { return String.raw`
<p>Sol) $C=C_R\cup[-R,-r]\cup[r,R]\cup-C_r$</p>
<p class="say">ex5와 같은 indented contour. upper half-plane의 pole은 $i$, 실수축 위 pole은 $0$.</p>
$$\begin{aligned}\oint_C\frac{e^{iz}}{z(z^2+1)}dz&=\underbrace{\int_{C_R}\frac{e^{iz}}{z(z^2+1)}dz}_{\to0}+\int_{-R}^{-r}-\int_{C_r}+\int_r^R\\&=2\pi i\operatorname{Res}\big(f(z)e^{iz},i\big)\end{aligned}$$
<p>$R\to\infty$, $r\to0$</p>
$$\begin{aligned}&\text{P.V.}\int_{-\infty}^{\infty}\frac{e^{ix}}{x(x^2+1)}dx-\pi i\underbrace{\operatorname{Res}\big(f(z)e^{iz},0\big)}_{1}\\&=2\pi i\underbrace{\operatorname{Res}\big(f(z)e^{iz},i\big)}_{-\frac{e^{-1}}{2}}\end{aligned}$$
<p class="say">$\operatorname{Res}(\cdot,0)=\frac{e^0}{0+1}=1$, $\operatorname{Res}(\cdot,i)=\frac{e^{i\cdot i}}{i\cdot2i}=\frac{e^{-1}}{-2}$. (노트에는 "Res(f(z), e^{iz}, 0)"으로 쉼표가 하나 더 적혀 있는데 $\operatorname{Res}(f(z)e^{iz},0)$을 뜻한다.)</p>
$$\text{P.V.}\int_{-\infty}^{\infty}\frac{e^{ix}}{x(x^2+1)}dx=\pi i-\pi ie^{-1}=i(\pi-\pi e^{-1})$$
<p class="say">$e^{ix}=\cos x+i\sin x$ 이므로 허수부가 $\sin x$ 적분.</p>
$$\text{P.V.}\int_{-\infty}^{\infty}\frac{\sin x}{x(x^2+1)}dx=\pi-\pi e^{-1}$$
$$\begin{aligned}\therefore\ \text{P.V.}\int_0^{\infty}\frac{\sin x}{x(x^2+1)}dx&=\frac12\,\text{P.V.}\int_{-\infty}^{\infty}\frac{\sin x}{x(x^2+1)}dx\\&=\frac{\pi}{2}(1-e^{-1})\end{aligned}$$
<p class="say">$\frac{\sin x}{x(x^2+1)}$은 짝함수라 절반.</p>`; }
  });

  /* ---------- 20.3 ---------- */
  EM.ex("20.3-ex2", {
    head: "Example 2",
    q: String.raw`<p>(a) Find the images of the circles $|z|=1$ and $|z|=2$ under $T(z)=\dfrac{z+2}{z-1}$.</p><p>(b) What are the images of the interiors of the two circles?</p>`,
    tags: [["mapping", "c-map"], ["circle |z−z₀|=ρ", "c-disk"]],
    answer: String.raw`$|z|=1\mapsto u=-\frac12$, $|z|<1\mapsto u<-\frac12$; $|z|=2\mapsto|w-2|=2$, $|z|<2\mapsto|w-2|>2$`,
    detail: function () { return String.raw`
<p>Sol) We note $z_0=1$ is a pole.</p>
<p class="say">$T(z)=\frac{z+2}{z-1}$의 pole은 분모가 0인 $z=1$. Thm 20.3.1 (Circle-preserving property): 원의 상은 line 또는 circle이고, 원래 원이 pole을 지나면 line.</p>
<p class="part">i) $|z|=1$</p>
<p>Image is a line because the circle passes at $z_0=1$ (by Thm 20.3.1)</p>
<p>Since $T(-1)=-\frac12$, $T(i)=-\frac12-\frac32i$, the image is the line $u=-\frac12$</p>
<p class="say">line 위 두 점이면 line이 정해진다. 두 점의 실수부가 모두 $-\frac12$.</p>
<p>$\Rightarrow$ Image of $|z|<1$: $\{u<-\frac12,\ u>-\frac12\}$ 중 하나. Since $T(0)=-2$, the image is $u<-\frac12$</p>
<p class="say">원 안의 한 점 $0$이 어느 쪽으로 가는지 보면 된다. $T(0)=\frac{2}{-1}=-2<-\frac12$.</p>
<p class="part">ii) $|z|=2$</p>
<p>It does not pass the pole $z_0=1$. So, image is a circle.</p>
<p>Also, $|\bar z|=2$,</p>
$$\overline{T(z)}=\frac{\bar z+2}{\bar z-1}=T(\bar z)\ \Rightarrow\ \text{Image is symmetric to }u\text{-axis.}$$
<p class="say">원 $|z|=2$는 실수축에 대해 대칭이고 $T$의 계수가 실수라 상도 $u$축 대칭. 그래서 $u$축 위의 두 점이 상의 지름 양 끝이다.</p>
<p>$T(-2)=0$, $T(2)=4\ \Rightarrow\ |w-2|=2$</p>
<p>Since $T(0)=-2$, the image is $|w-2|>2$</p>
<p class="say">원 $|z|<2$ 안의 $0$이 $-2$로 가는데 $|-2-2|=4>2$ 이므로 상은 원의 바깥. (안에 pole $z=1$이 있어서 무한대까지 퍼지는 바깥 영역이 된다.)</p>`; }
  });

  EM.ex("20.3-ex3", {
    head: "Example 3",
    q: String.raw`<p>If $T(z)=\dfrac{2z-1}{z+2}$ and $S(z)=\dfrac{z-i}{iz-1}$, find $S^{-1}(T(z))$.</p>`,
    tags: [["mapping", "c-map"]],
    answer: String.raw`$\dfrac{(-2+i)z+(1+2i)}{(1-2i)z+2+i}$`,
    detail: function () { return String.raw`
<p>Sol) Assume $S^{-1}(T(z))=\dfrac{az+b}{cz+d}$</p>
<p class="say">Matrix method (노트 #131): LFT $\frac{az+b}{cz+d}\leftrightarrow\begin{pmatrix}a&b\\c&d\end{pmatrix}$, 합성은 행렬 곱, 역변환은 adjoint matrix $\operatorname{adj}A=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.</p>
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}=\operatorname{adj}\begin{pmatrix}1&-i\\i&-1\end{pmatrix}\begin{pmatrix}2&-1\\1&2\end{pmatrix}$$
<p class="say">$S\leftrightarrow\begin{pmatrix}1&-i\\i&-1\end{pmatrix}$, $T\leftrightarrow\begin{pmatrix}2&-1\\1&2\end{pmatrix}$. 먼저 $T$, 그다음 $S^{-1}$ 이므로 $S^{-1}$의 행렬이 왼쪽.</p>
$$=\begin{pmatrix}-1&i\\-i&1\end{pmatrix}\begin{pmatrix}2&-1\\1&2\end{pmatrix}=\begin{pmatrix}-2+i&1+2i\\1-2i&2+i\end{pmatrix}$$
$$\Rightarrow\ S^{-1}(T(z))=\frac{(-2+i)z+(1+2i)}{(1-2i)z+2+i}$$`; }
  });

  EM.ex("20.3-ex4", {
    head: "Example 4",
    q: String.raw`<p>Construct a LFT that maps the points $1,\ i,\ -1$ on the circle $|z|=1$ onto the points $-1,\ 0,\ 1$ on the real axis.</p>`,
    tags: [["mapping", "c-map"]],
    answer: String.raw`$w=-\dfrac{i(z-i)}{z+i}$`,
    detail: function () { return String.raw`
<p class="say">Triples to triples (노트 #132): cross-ratio를 같게 놓는다.</p>
<p>Sol)</p>
$$\frac{w-w_1}{w-w_3}\cdot\frac{w_2-w_3}{w_2-w_1}=\frac{z-z_1}{z-z_3}\cdot\frac{z_2-z_3}{z_2-z_1}$$
<p class="say">$(z_1,z_2,z_3)=(1,i,-1)$, $(w_1,w_2,w_3)=(-1,0,1)$을 넣는다.</p>
$$\frac{w+1}{w-1}\cdot\frac{0-1}{0+1}=\frac{z-1}{z+1}\cdot\frac{i+1}{i-1}$$
$$\Rightarrow\ w=-\frac{i(z-i)}{z+i}\ \Longleftrightarrow\ \begin{pmatrix}-i&-1\\1&i\end{pmatrix}$$
<p class="say">$\frac{i+1}{i-1}=-i$ 이므로 $\frac{w+1}{w-1}=i\,\frac{z-1}{z+1}$, 이것을 $w$에 대해 풀면 된다. 확인: $w(1)=-1$, $w(i)=0$, $w(-1)=1$.</p>
<p>Or, you can use matrix method.</p>`; }
  });

  EM.ex("20.3-ex5", {
    head: "Example 5",
    q: String.raw`<p>Construct a LFT that maps the points $\infty,\ 0,\ 1$ on the real axis onto the points $1,\ i,\ -1$ on the circle $|w|=1$.</p>`,
    tags: [["mapping", "c-map"]],
    answer: String.raw`$w=\dfrac{-iz-1+i}{-iz+1+i}$`,
    detail: function () { return String.raw`
<p>Note: When $z_k=\infty$, replace each factor containing $z_k$ by "1".</p>
<p>Sol) Since $z_1=\infty$, $z-z_1=z_2-z_1=1$</p>
<p class="say">$\frac{z-z_1}{z_2-z_1}\to1$ ($z_1\to\infty$의 극한)이라 두 인수를 1로 바꾼다.</p>
<p>So,</p>
$$\frac{w-1}{w+1}\cdot\frac{i+1}{i-1}=\frac{1}{z-1}\cdot\frac{0-1}{1}$$
$$\Rightarrow\ w=\frac{-iz-1+i}{-iz+1+i}\ \Longleftrightarrow\ \begin{pmatrix}-i&-1+i\\-i&1+i\end{pmatrix}$$
<p class="say">확인: $w(0)=\frac{-1+i}{1+i}=i$, $w(1)=\frac{-i-1+i}{-i+1+i}=\frac{-1}{1}=-1$, $z\to\infty$이면 $w\to\frac{-i}{-i}=1$.</p>
<p class="part">Use matrix method:</p>
$$S(w)=-i\left(\frac{w-1}{w+1}\right)=\frac{-1}{z-1}=T(z)$$
<p class="say">왼쪽을 $S(w)$, 오른쪽을 $T(z)$라는 LFT로 보면 $S(w)=T(z)\Rightarrow w=S^{-1}(T(z))$. $S\leftrightarrow\begin{pmatrix}-i&i\\1&1\end{pmatrix}$, $T\leftrightarrow\begin{pmatrix}0&-1\\1&-1\end{pmatrix}$.</p>
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}=\operatorname{adj}\begin{pmatrix}-i&i\\1&1\end{pmatrix}\begin{pmatrix}0&-1\\1&-1\end{pmatrix}$$
$$=\begin{pmatrix}1&-i\\-1&-i\end{pmatrix}\begin{pmatrix}0&-1\\1&-1\end{pmatrix}=\begin{pmatrix}-i&-1+i\\-i&1+i\end{pmatrix}$$`; }
  });
})();
