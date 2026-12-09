/* 공업수학 강의노트 예제 — 19.3 Laurent Series, 19.4 Zeros and Poles */
(function () {
  EM.ex("19.3-ex1", {
    head: "Example 1",
    q: String.raw`<p>Expand $f(z)=\dfrac{\sin z}{z^3}$ in a Laurent series.</p>`,
    tags: [["sin z (Euler)", "c-trig"], ["annular domain", "c-ann"]],
    answer: String.raw`$\dfrac{1}{z^2}-\dfrac{1}{3!}+\dfrac{z^2}{5!}-\dfrac{z^4}{7!}+\cdots,\ |z|>0$`,
    detail: function () { return String.raw`
<p>Sol) Impossible to expand $f(z)$ in a Maclaurin Series because $f$ is not analytic at $z=0$.</p>
<p class="say">Maclaurin series는 $z_0=0$에서 analytic이어야 쓸 수 있다(Thm 19.2.4). $z^3$이 분모라 $z=0$에서 정의되지 않는다.</p>
<p>However, we can expand $f$ in a Laurent Series</p>
$$\sin z=z-\frac{z^3}{3!}+\frac{z^5}{5!}-\frac{z^7}{7!}+\cdots\quad(\text{converge for }\forall z)\ \cdots\ \text{①}$$
<p class="say">$\sin z$의 Maclaurin series는 모든 $z$에서 수렴한다.</p>
$$\text{①}/z^3:\ f(z)=\frac{\sin z}{z^3}=\frac{1}{z^2}-\frac{1}{3!}+\frac{z^2}{5!}-\frac{z^4}{7!}+\cdots$$
<p>It converges for $\forall z$ except $z=0$, $|z|>0$ $\Rightarrow$ Laurent series</p>
<p class="say">$z^3$으로 나누면 음의 거듭제곱 $\frac1{z^2}$이 생긴다. 이 급수는 $0<|z|$에서 성립하는 Laurent series다.</p>`; }
  });

  EM.ex("19.3-ex2", {
    head: "Example 2",
    q: String.raw`<p>Expand $f(z)=\dfrac{1}{z(z-1)}$ in a Laurent series valid for</p>
<p>(a) $0<|z|<1$ &nbsp; (b) $1<|z|$ &nbsp; (c) $0<|z-1|<1$ &nbsp; (d) $1<|z-1|$.</p>`,
    tags: [["annular domain", "c-ann"]],
    answer: String.raw`(a) $-\frac1z-1-z-z^2-\cdots$ (b) $\frac1{z^2}+\frac1{z^3}+\cdots$ (c) $\frac1{z-1}-1+(z-1)-\cdots$ (d) $\frac1{(z-1)^2}-\frac1{(z-1)^3}+\cdots$`,
    detail: function () { return String.raw`
<p class="say">공통 전략: geometric series $\frac{1}{1-u}=1+u+u^2+\cdots$ ($|u|<1$)를 쓰되, 주어진 영역에서 $|u|<1$이 되도록 $u$를 고른다.</p>
<p class="part">(a) $0<|z|<1$ (Modify $f$ with powers of $z$)</p>
$$f(z)=-\frac1z\left(\frac{1}{1-z}\right)$$
$$=-\frac1z\big[\underbrace{1+z+z^2+\cdots}_{\text{converge for }|z|<1}\big]$$
$$=-\frac1z-1-z-z^2-\cdots\quad\text{converge for }0<|z|<1$$
<p class="say">$\frac{1}{z-1}=-\frac{1}{1-z}$. $|z|<1$ 이므로 $u=z$.</p>
<p class="part">(b) $1<|z|$ ($\frac1{|z|}<1\Rightarrow$ Modify $f$ with powers of $\frac1z$)</p>
$$f(z)=\frac1{z^2}\left(\frac{1}{1-\frac1z}\right)$$
$$=\frac1{z^2}\Big[\underbrace{1+\frac1z+\frac1{z^2}+\cdots}_{\text{converge for }|\frac1z|<1\Rightarrow|z|>1}\Big]$$
$$=\frac{1}{z^2}+\frac{1}{z^3}+\cdots$$
<p class="say">$z-1=z\left(1-\frac1z\right)$ 이므로 $\frac{1}{z(z-1)}=\frac{1}{z^2}\cdot\frac{1}{1-\frac1z}$. 이번엔 $u=\frac1z$.</p>
<p class="part">(c) $0<|z-1|<1$ (Modify $f$ with powers of $(z-1)$)</p>
$$f(z)=\left(\frac1{z-1}\right)\left(\frac{1}{1+(z-1)}\right)$$
$$\left(\because\ \frac1{1+z}=1-z+z^2-z^3+\cdots\right)$$
$$=\frac1{z-1}\big[1-(z-1)+(z-1)^2-(z-1)^3+\cdots\big]$$
<p>(converge for $|z-1|<1$)</p>
$$=\frac1{z-1}-1+(z-1)-(z-1)^2+\cdots$$
<p>converge for $0<|z-1|<1$</p>
<p class="say">$z=1+(z-1)$. 중심이 1이므로 $(z-1)$의 거듭제곱으로 쓴다.</p>
<p class="part">(d) $1<|z-1|$ ($\Rightarrow\frac1{|z-1|}<1\Rightarrow$ Modify $f$ with powers of $\frac1{z-1}$)</p>
$$f(z)=\frac1{z-1}\left(\frac{1}{1+(z-1)}\right)=\frac{1}{(z-1)^2}\cdot\frac{1}{1+\frac1{z-1}}$$
$$=\frac{1}{(z-1)^2}\Big[1-\frac1{z-1}+\frac1{(z-1)^2}-\frac1{(z-1)^3}+\cdots\Big]$$
<p>(converge for $\left|\frac1{z-1}\right|<1\Rightarrow|z-1|>1$)</p>
$$=\frac1{(z-1)^2}-\frac1{(z-1)^3}+\frac1{(z-1)^4}-\cdots$$`; }
  });

  EM.ex("19.3-ex3", {
    head: "Example 3",
    q: String.raw`<p>Expand $f(z)=\dfrac{1}{(z-1)^2(z-3)}$ in a Laurent series valid for $0<|z-1|<2$.</p>`,
    tags: [["annular domain", "c-ann"]],
    answer: String.raw`$-\frac{1}{2(z-1)^2}-\frac{1}{4(z-1)}-\frac18-\frac1{16}(z-1)-\cdots$`,
    detail: function () { return String.raw`
<p>(a) $0<|z-1|<2$ (Modify $f$ with powers of $\frac{z-1}{2}$)</p>
<p class="say">중심이 1이고 바깥 반지름이 2이므로 $\left|\frac{z-1}{2}\right|<1$ 이 되도록 $u=\frac{z-1}{2}$를 쓴다.</p>
$$f(z)=\frac{1}{(z-1)^2(z-3)}=\frac{1}{(z-1)^2}\cdot\left(\frac{1}{-2+(z-1)}\right)$$
$$=\frac{-1}{2(z-1)^2}\left(\frac{1}{1-\frac{z-1}{2}}\right)$$
<p class="say">$z-3=(z-1)-2=-2\left(1-\frac{z-1}{2}\right)$.</p>
$$=\frac{-1}{2(z-1)^2}\Big[1+\frac{z-1}{2}+\frac{(z-1)^2}{2^2}+\frac{(z-1)^3}{2^3}+\cdots\Big]$$
<p>(converge for $\left|\frac{z-1}{2}\right|<1\Rightarrow|z-1|<2$)</p>
$$=-\frac{1}{2(z-1)^2}-\frac{1}{4(z-1)}-\frac18-\frac1{16}(z-1)-\cdots$$
<p>converge for $0<|z-1|<2$</p>`; }
  });

  EM.ex("19.3-ex4", {
    head: "Example 4",
    q: String.raw`<p>Expand $f(z)=\dfrac{8z+1}{z(1-z)}$ in a Laurent series valid for $0<|z|<1$.</p>`,
    tags: [["annular domain", "c-ann"]],
    answer: String.raw`$\frac1z+9+9z+9z^2+\cdots$`,
    detail: function () { return String.raw`
<p>Sol)</p>
$$f(z)=\frac{8z+1}{z(1-z)}=\frac{8z+1}{z}\left(\frac{1}{1-z}\right)$$
$$=\left(8+\frac1z\right)\big(\underbrace{1+z+z^2+\cdots}_{\text{converge for }|z|<1}\big)$$
<p class="say">$\frac{8z+1}{z}=8+\frac1z$로 쪼개고, 두 급수를 곱한다. 상수항은 $8\cdot1+\frac1z\cdot z=9$, $z$의 계수도 $8+1=9$.</p>
$$=\frac1z+9+9z+9z^2+\cdots\quad\text{converge for }0<|z|<1$$`; }
  });

  EM.ex("19.3-ex5", {
    head: "Example 5",
    q: String.raw`<p>Expand $f(z)=\dfrac{1}{z(z-1)}$ in a Laurent series valid for $1<|z-2|<2$.</p>`,
    tags: [["annular domain", "c-ann"], ["partial fraction", "c-multi"]],
    answer: String.raw`$\cdots+\frac{1}{(z-2)^3}-\frac{1}{(z-2)^2}+\frac1{z-2}-\frac12+\frac{z-2}{2^2}-\frac{(z-2)^2}{2^3}+\cdots$`,
    detail: function () { return String.raw`
<p class="say">고리 영역 $1<|z-2|<2$ (중심 2). 분모의 영점 0과 1이 중심 2로부터 각각 거리 2와 1에 있어서, 두 점 사이가 고리가 된다.</p>
<p>Goal: find two geometric series with $(z-2)$ integer powers.</p>
<p>i) Converge for $1<|z-2|$ &nbsp; ii) Converge for $|z-2|<2$</p>
$$f(z)=\frac{1}{z(z-1)}=\underbrace{-\frac1z}_{f_1(z)}+\underbrace{\frac{1}{z-1}}_{f_2(z)}$$
<p class="say">partial fraction. 1에서 생긴 $f_2$는 $|z-2|>1$ 쪽, 0에서 생긴 $f_1$은 $|z-2|<2$ 쪽에서 전개한다.</p>
<p class="part">i) $f_2(z)$</p>
$$f_2(z)=\frac{1}{z-1}=\frac{1}{1+(z-2)}=\frac{1}{z-2}\cdot\frac{1}{1+\frac{1}{z-2}}$$
$$=\frac1{z-2}\Big[1-\frac1{z-2}+\frac1{(z-2)^2}-\frac1{(z-2)^3}+\cdots\Big]$$
<p>(converge for $\left|\frac1{z-2}\right|<1\Rightarrow|z-2|>1$)</p>
$$=\frac1{z-2}-\frac1{(z-2)^2}+\frac1{(z-2)^3}-\cdots$$
<p class="say">$\frac{1}{1+u}=1-u+u^2-u^3+\cdots$ 에 $u=\frac{1}{z-2}$.</p>
<p class="part">ii) $f_1(z)$</p>
$$f_1(z)=-\frac1z=-\frac{1}{2+(z-2)}=-\frac12\left(\frac{1}{1+\frac{z-2}{2}}\right)$$
$$=-\frac12\Big[1-\frac{z-2}{2}+\frac{(z-2)^2}{2^2}-\cdots\Big]$$
<p>(converge for $\left|\frac{z-2}{2}\right|<1\Rightarrow|z-2|<2$)</p>
$$=-\frac12+\frac{z-2}{2^2}-\frac{(z-2)^2}{2^3}+\cdots$$
$$\therefore\ f(z)=f_1(z)+f_2(z)\quad\text{for }1<|z-2|<2$$
<p class="say">두 급수가 동시에 수렴하는 곳이 바로 $1<|z-2|<2$.</p>`; }
  });

  EM.ex("19.3-ex6", {
    head: "Example 6",
    q: String.raw`<p>Expand $f(z)=e^{3/z}$ in a Laurent series valid for $0<|z|$.</p>`,
    tags: [["e^z", "c-exp"], ["annular domain", "c-ann"]],
    answer: String.raw`$1+\frac3z+\frac{3^2}{2!z^2}+\frac{3^3}{3!z^3}+\cdots$`,
    detail: function () { return String.raw`
<p>Sol) For $\forall z$,</p>
$$e^z=1+z+\frac{z^2}{2!}+\frac{z^3}{3!}+\cdots\quad\text{(Maclaurin Series)}$$
<p class="say">$e^z$의 Maclaurin series는 모든 $z$에서 수렴하므로 $z$ 자리에 무엇을 넣어도 된다.</p>
$$z\to\frac3z\ (z\neq0):\quad e^{\frac3z}=1+\frac3z+\frac{3^2}{2!\,z^2}+\frac{3^3}{3!\,z^3}+\cdots$$
<p>Valid for $0<|z|$.</p>`; }
  });

  /* ---------- 19.4 ---------- */
  EM.ex("19.4-ex1", {
    head: "Example 1",
    q: String.raw`<p>Classify the isolated singularity $z=0$ of $f(z)=\dfrac{\sin z}{z}$.</p>`,
    tags: [["sin z (Euler)", "c-trig"]],
    answer: "Removable singularity",
    detail: function () { return String.raw`
$$\frac{\sin z}{z}=1-\frac{z^2}{3!}+\frac{z^4}{5!}-\cdots\quad\Rightarrow\ \text{RoC}:\ \forall z$$
<p class="say">$\sin z=z-\frac{z^3}{3!}+\frac{z^5}{5!}-\cdots$ 를 $z$로 나눈다.</p>
<p>$\Rightarrow$ No principal part terms.</p>
<p class="say">principal part = 음의 거듭제곱 항들. 하나도 없으면 ($a_{-k}=0$) removable singularity.</p>
<p>$\Rightarrow z_0=0$ is a removable singularity of $f(z)=\dfrac{\sin z}{z}$</p>`; }
  });

  EM.ex("19.4-ex2", {
    head: "Example 2",
    q: String.raw`<p>Classify the isolated singularity:</p>
<p>(a) $z=0$ of $\dfrac{\sin z}{z^2}$ and of $\dfrac{\sin z}{z^3}$</p>
<p>(b) $z=1$ of $f(z)=\dfrac{1}{(z-1)^2(z-3)}$</p>
<p>(c) $z=0$ of $f(z)=e^{3/z}$</p>`,
    tags: [["sin z (Euler)", "c-trig"], ["e^z", "c-exp"]],
    answer: "(a) simple pole; pole of order 2 &nbsp;(b) pole of order 2 &nbsp;(c) essential singularity",
    detail: function () { return String.raw`
<p class="part">(a)</p>
$$\frac{\sin z}{z^2}=\frac1z-\frac{z}{3!}+\frac{z^3}{5!}-\cdots$$
<p>For $|z|>0$, $a_{-1}\neq0$ $\Rightarrow z=0$ is a simple pole of $f(z)=\dfrac{\sin z}{z^2}$</p>
<p class="say">principal part의 마지막 항이 $a_{-1}$이면 pole of order 1 = simple pole.</p>
<p>From ex1) in Ch 19.3,</p>
$$\frac{\sin z}{z^3}=\frac1{z^2}-\frac1{3!}+\frac{z^2}{5!}-\frac{z^4}{7!}+\cdots$$
<p>For $|z|>0$, $a_{-2}\neq0$ $\Rightarrow z=0$ is a pole of order "2".</p>
<p class="say">가장 낮은 음의 거듭제곱이 $z^{-2}$ (그 계수 $a_{-2}\ne0$) 이므로 order 2.</p>
<p class="part">(b) In ex 3) (a) in Ch 19.3,</p>
$$\begin{aligned}f(z)&=\frac{1}{(z-1)^2(z-3)}\\&=-\frac{1}{2(z-1)^2}-\frac{1}{4(z-1)}-\frac18-\frac{(z-1)}{16}\cdots\end{aligned}$$
<p>For $0<|z-1|<2$, $a_{-2}\neq0$ $\Rightarrow z=1$ is a pole of order "2".</p>
<p class="say">분류는 $z_0$ 둘레 $0<|z-z_0|<R$ 에서의 Laurent series로 한다.</p>
<p class="part">(c) In ex 6) in Ch 19.3,</p>
<p>for $\forall z$, $e^z=1+z+\dfrac{z^2}{2!}+\dfrac{z^3}{3!}+\cdots$, $z\to\dfrac3z\ (z\neq0)$:</p>
$$f(z)=e^{\frac3z}=1+\frac3z+\frac{3^2}{2!\,z^2}+\cdots\quad\text{for }|z|>0$$
<p>Infinite # of terms $\Rightarrow z=0$ is an essential singularity.</p>
<p class="say">principal part에 0이 아닌 항이 무한히 많으면 essential singularity.</p>`; }
  });

  EM.ex("19.4-exz", {
    head: "Example (zero of order n)",
    q: String.raw`<p>Find the order of the zero $z=5$ of $f(z)=(z-5)^3$.</p>`,
    tags: [["analytic", "c-ana"]],
    answer: "zero of order 3",
    detail: function () { return String.raw`
<p>Ex) $f(z)=(z-5)^3$</p>
$$f(5)=0,\quad f'(5)=0,\quad f''(5)=0,\quad f'''(5)=6$$
<p class="say">정의 (노트 #91): analytic $f$가 $f(z_0)=f'(z_0)=\cdots=f^{(n-1)}(z_0)=0$ 이고 $f^{(n)}(z_0)\neq0$ 이면 $z_0$에서 zero of order $n$. 다항식이라 analytic. $f'=3(z-5)^2$, $f''=6(z-5)$, $f'''=6$.</p>
<p>$\Rightarrow z=5$ is a zero of order 3.</p>`; }
  });

  EM.ex("19.4-ex3", {
    head: "Example 3",
    q: String.raw`<p>The function $f(z)=z\sin z^2$ has a zero at $z=0$. What is its order?</p>`,
    tags: [["sin z (Euler)", "c-trig"], ["zeros of sin z", "c-zero"]],
    answer: "zero of order 3",
    detail: function () { return String.raw`
<p>Sol) We know</p>
$$\sin z^2=z^2-\frac{z^6}{3!}+\frac{z^{10}}{5!}-\cdots$$
$$\left(\because\ \sin z=z-\frac{z^3}{3!}+\frac{z^5}{5!}-\cdots\ \text{by }z\to z^2\right)$$
$$\begin{aligned}f(z)&=z\sin z^2\\&=z^3\left[1-\frac{z^4}{3!}+\frac{z^8}{5!}-\cdots\right]\ (\text{By }(*))\end{aligned}$$
<p class="say">노트 #91의 $(*)$: zero of order $n$이면 $f(z)=(z-z_0)^n[a_n+a_{n+1}(z-z_0)+\cdots]$, $a_n\neq0$. 여기서는 괄호 안 첫 항이 $1\neq0$.</p>
<p>$\Rightarrow z=0$ is a zero of order 3.</p>`; }
  });

  EM.ex("19.4-ex4", {
    head: "Example 4",
    q: String.raw`<p>(a) Determine the poles of $F(z)=\dfrac{2z+5}{(z-1)(z+5)(z-2)^4}$ and their orders.</p>
<p>(b) Find the order of the pole of $F(z)=\dfrac{1}{z\sin z^2}$ at $z=0$.</p>`,
    tags: [["zeros of sin z", "c-zero"]],
    answer: String.raw`(a) simple poles at $z=1,-5$; pole of order 4 at $z=2$ &nbsp;(b) pole of order 3 at $z=0$`,
    detail: function () { return String.raw`
<p class="part">(a)</p>
$$F(z)=\frac{2z+5}{(z-1)(z+5)(z-2)^4}=\frac{g(z)}{f(z)}$$
<p>$g$: No zero at $z=1,-5,2$</p>
<p>$f$: Zero of order 1 at $z=1$, $z=-5$; Zero of order 4 at $z=2$</p>
<p class="say">Thm 19.4.1 (Pole of order n): $f$, $g$가 $z_0$에서 analytic, $f$는 $z_0$에서 zero of order $n$, $g(z_0)\neq0$ 이면 $F=\frac{g}{f}$는 $z_0$에서 pole of order $n$. $g(z)=2z+5$는 $1,-5,2$에서 0이 아니다.</p>
<p>By Thm 19.4.1, $F(z)$ has</p>
<p>i) two simple poles at $z=1$, $z=-5$ &nbsp; ii) a pole of order 4 at $z=2$</p>
<p class="part">(b) $F(z)=\dfrac{1}{z\sin z^2}$</p>
<p>By ex3), $f(z)=z\sin z^2$ has a zero of order 3 at $z=0$.</p>
<p>By Thm 19.4.1, $F(z)=\dfrac{1}{z\sin z^2}$ has a pole of order 3 at $z=0$</p>
<p class="say">여기서 $g(z)=1$ 이라 $g(0)\neq0$.</p>
<p>Note: As $z\to z_0$ (pole of $f$), $|f(z)|\to\infty$</p>`; }
  });
})();
