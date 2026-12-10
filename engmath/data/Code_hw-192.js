/* HW#3 19.2 Taylor Series: 1, 3, 5, 10, 14, 16, 20, 25, 29 */
(function () {
  var H = EM.hw, put = function (n, o, s) { H.put("19.2", n, o, s); };
  var QM = "<p>Expand the given function in a Maclaurin series. Give the radius of convergence of the series.</p>";
  var QT = "<p>Expand the given function in a Taylor series centered at the indicated point. Give the radius of convergence of each series.</p>";
  var GEO = "geometric series (노트 #69, #77): $|u|<1$이면 $\\frac{1}{1-u}=\\sum_{k=0}^{\\infty}u^k$, $\\frac{1}{1+u}=\\sum_{k=0}^{\\infty}(-1)^ku^k$.";
  var RT = "Taylor's Thm (Thm 19.2.4): 급수는 $z_0$를 중심으로 $f$가 analytic인 가장 큰 원 안에서 성립한다. 그래서 $R$ = 중심에서 가장 가까운 singular point까지의 거리.";
  var T = [["circle |z−z₀|=ρ", "c-disk"]];

  put(1, { q: QM + String.raw`$$f(z)=\frac{z}{1+z}$$`, tags: T, notes: ["#77 ex1"],
    answer: String.raw`$\displaystyle\sum_{k=1}^{\infty}(-1)^{k+1}z^k,\ R=1$` }, [
    { e: String.raw`<p class="part">i)</p>$$\frac{1}{1+z}=1-z+z^2-z^3+\cdots=\sum_{k=0}^{\infty}(-1)^kz^k,\quad |z|<1$$`, k: GEO },
    { e: String.raw`<p class="part">ii) Multiply by $z$</p>$$\frac{z}{1+z}=z-z^2+z^3-\cdots$$` },
    { e: String.raw`<p class="part">iii)</p>$$=\sum_{k=0}^{\infty}(-1)^kz^{k+1}=\sum_{k=1}^{\infty}(-1)^{k+1}z^k$$`, k: "지수를 $k+1\\to k$로 다시 매긴다." },
    { e: String.raw`<p class="part">iv)</p><p>$R=1$ (singular point $z=-1$, distance 1 from $0$)</p>`, k: "교재 답과 같다." }]);

  put(3, { q: QM + String.raw`$$f(z)=\frac{1}{(1+2z)^2}$$`, tags: T, notes: ["#77 ex1 (differentiation)"],
    answer: String.raw`$\displaystyle\sum_{k=1}^{\infty}(-1)^{k-1}k(2z)^{k-1},\ R=\frac12$` }, [
    { e: String.raw`<p class="part">i)</p>$$\frac{1}{1+2z}=\sum_{k=0}^{\infty}(-1)^k(2z)^k=\sum_{k=0}^{\infty}(-1)^k2^kz^k,\quad |2z|<1$$`, k: GEO + " $u=2z$." },
    { e: String.raw`<p class="part">ii) Both side differentiation (Thm 19.2.3)</p>$$\frac{-2}{(1+2z)^2}=\sum_{k=1}^{\infty}(-1)^k2^kkz^{k-1}$$`, k: "노트 #77 ex1처럼 양변을 미분한다. 항별 미분해도 radius of convergence는 같다." },
    { e: String.raw`<p class="part">iii) Divide by $-2$</p>$$\frac{1}{(1+2z)^2}=\sum_{k=1}^{\infty}(-1)^{k-1}2^{k-1}kz^{k-1}=\sum_{k=1}^{\infty}(-1)^{k-1}k(2z)^{k-1}$$` },
    { e: String.raw`<p class="part">iv)</p><p>$|2z|<1\iff|z|<\frac12$ $\Rightarrow R=\frac12$</p>`, k: "singular point $z=-\\frac12$까지의 거리와 같다. 교재 답과 같다." }]);

  put(5, { q: QM + String.raw`$$f(z)=e^{-2z}$$`, tags: T.concat([["e^z", "c-exp"]]), notes: ["#77 Maclaurin series ①"],
    answer: String.raw`$\displaystyle\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}(2z)^k,\ R=\infty$` }, [
    { e: String.raw`<p class="part">i)</p>$$e^z=\sum_{k=0}^{\infty}\frac{z^k}{k!},\quad\text{for }\forall z$$`, k: "노트 #77 Examples of Maclaurin series ①." },
    { e: String.raw`<p class="part">ii) $z\to-2z$</p>$$e^{-2z}=\sum_{k=0}^{\infty}\frac{(-2z)^k}{k!}$$` },
    { e: String.raw`<p class="part">iii)</p>$$=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}(2z)^k=1-2z+\frac{4z^2}{2!}-\cdots$$` },
    { e: String.raw`<p class="part">iv)</p><p>$R=\infty$ ($e^{-2z}$ is entire)</p>`, k: "모든 $z$에서 analytic이라 반지름 무한. 교재 답과 같다." }]);

  put(10, { q: QM + String.raw`$$f(z)=\sin3z$$`, tags: T.concat([["sin z (Euler)", "c-trig"]]), notes: ["#77 Maclaurin series ②"],
    answer: String.raw`$\displaystyle\sum_{k=0}^{\infty}\frac{(-1)^k}{(2k+1)!}(3z)^{2k+1},\ R=\infty$` }, [
    { e: String.raw`<p class="part">i)</p>$$\sin z=z-\frac{z^3}{3!}+\frac{z^5}{5!}-\cdots=\sum_{k=0}^{\infty}\frac{(-1)^kz^{2k+1}}{(2k+1)!},\quad\forall z$$` },
    { e: String.raw`<p class="part">ii) $z\to3z$</p>$$\sin3z=\sum_{k=0}^{\infty}\frac{(-1)^k(3z)^{2k+1}}{(2k+1)!}$$` },
    { e: String.raw`<p class="part">iii)</p>$$=3z-\frac{27z^3}{3!}+\frac{243z^5}{5!}-\cdots$$` },
    { e: String.raw`<p class="part">iv)</p><p>$R=\infty$ (entire)</p>` }]);

  put(14, { q: QT + String.raw`$$f(z)=\frac1z,\qquad z_0=1+i$$`, tags: T.concat([["modulus", "c-conj"]]), notes: ["#78 ex2"],
    answer: String.raw`$\displaystyle\sum_{k=0}^{\infty}\frac{(-1)^k}{(1+i)^{k+1}}(z-1-i)^k,\ R=\sqrt2$` }, [
    { e: String.raw`<p class="part">i)</p>$$\frac1z=\frac{1}{(1+i)+(z-(1+i))}=\frac{1}{1+i}\cdot\frac{1}{1+\frac{z-(1+i)}{1+i}}$$`, k: "중심 $z_0$를 빼고 더해 $(z-z_0)$의 식으로 만든다(교재 19.2 Example 2의 alternative solution 방식)." },
    { e: String.raw`<p class="part">ii)</p>$$=\frac{1}{1+i}\sum_{k=0}^{\infty}(-1)^k\left(\frac{z-(1+i)}{1+i}\right)^k,\quad\left|\frac{z-(1+i)}{1+i}\right|<1$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$\frac1z=\sum_{k=0}^{\infty}\frac{(-1)^k}{(1+i)^{k+1}}(z-1-i)^k$$` },
    { e: String.raw`<p class="part">iv)</p><p>$|z-(1+i)|<|1+i|=\sqrt2$ $\Rightarrow R=\sqrt2$</p>`, k: "singular point $z=0$에서 중심 $1+i$까지 거리 $\\sqrt2$. " + RT }]);

  put(16, { q: QT + String.raw`$$f(z)=\frac{1}{1+z},\qquad z_0=-i$$`, tags: T.concat([["modulus", "c-conj"]]), notes: ["#78 ex2"],
    answer: String.raw`$\displaystyle\sum_{k=0}^{\infty}\frac{(-1)^k}{(1-i)^{k+1}}(z+i)^k,\ R=\sqrt2$` }, [
    { e: String.raw`<p class="part">i)</p>$$\frac{1}{1+z}=\frac{1}{(1-i)+(z+i)}=\frac{1}{1-i}\cdot\frac{1}{1+\frac{z+i}{1-i}}$$`, k: "$1+z=(1-i)+(z+i)$." },
    { e: String.raw`<p class="part">ii)</p>$$=\frac{1}{1-i}\sum_{k=0}^{\infty}(-1)^k\left(\frac{z+i}{1-i}\right)^k,\quad\left|\frac{z+i}{1-i}\right|<1$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$\frac{1}{1+z}=\sum_{k=0}^{\infty}\frac{(-1)^k}{(1-i)^{k+1}}(z+i)^k$$` },
    { e: String.raw`<p class="part">iv)</p><p>$|z+i|<|1-i|=\sqrt2$ $\Rightarrow R=\sqrt2$</p>`, k: "singular point $-1$과 중심 $-i$ 사이 거리 $|-1+i|=\\sqrt2$." }]);

  put(20, { q: QT + String.raw`$$f(z)=\sin z,\qquad z_0=\frac{\pi}{2}$$`, tags: T.concat([["sin z (Euler)", "c-trig"]]), notes: ["#75 Thm 19.2.4"],
    answer: String.raw`$\displaystyle\sum_{k=0}^{\infty}\frac{(-1)^k}{(2k)!}\left(z-\frac\pi2\right)^{2k},\ R=\infty$` }, [
    { e: String.raw`<p class="part">i) Derivatives at $z_0=\frac\pi2$</p>$$f\left(\tfrac\pi2\right)=1,\ f'\left(\tfrac\pi2\right)=\cos\tfrac\pi2=0,\ f''\left(\tfrac\pi2\right)=-1$$$$f'''\left(\tfrac\pi2\right)=0,\ f^{(4)}\left(\tfrac\pi2\right)=1,\ \dots$$`,
      k: "$\\sin\\to\\cos\\to-\\sin\\to-\\cos\\to\\sin$ 순으로 4개 주기." },
    { e: String.raw`<p class="part">ii) By Thm 19.2.4: $f(z)=\sum\frac{f^{(k)}(z_0)}{k!}(z-z_0)^k$</p>$$\sin z=1-\frac{1}{2!}\left(z-\frac\pi2\right)^2+\frac{1}{4!}\left(z-\frac\pi2\right)^4-\cdots$$`, k: "홀수 차 계수는 0이라 짝수 차만 남는다." },
    { e: String.raw`<p class="part">iii)</p>$$=\sum_{k=0}^{\infty}\frac{(-1)^k}{(2k)!}\left(z-\frac\pi2\right)^{2k}$$` },
    { e: String.raw`<p class="part">iv)</p><p>$R=\infty$ ($\sin z$ is entire)</p>` }]);

  put(25, { q: String.raw`<p>Use partial fractions as an aid in obtaining the Maclaurin series for the given function. Give the radius of convergence of the series.</p>$$f(z)=\frac{i}{(z-i)(z-2i)}$$`,
    tags: T.concat([["partial fraction", "c-multi"]]), notes: ["#69", "#77"],
    answer: String.raw`$\displaystyle\sum_{k=0}^{\infty}\left[\frac{1}{i^{k+1}}-\frac{1}{(2i)^{k+1}}\right]z^k,\ R=1$` }, [
    { e: String.raw`<p class="part">i) Partial fractions</p>$$\frac{i}{(z-i)(z-2i)}=\frac{A}{z-i}+\frac{B}{z-2i},\quad A=\frac{i}{i-2i}=-1,\ B=\frac{i}{2i-i}=1$$$$f(z)=-\frac{1}{z-i}+\frac{1}{z-2i}$$`, k: "$A$는 $(z-i)$를 지우고 $z=i$를 넣은 값, $B$는 $(z-2i)$를 지우고 $z=2i$를 넣은 값." },
    { e: String.raw`<p class="part">ii) Each term as a geometric series</p>$$-\frac{1}{z-i}=\frac1i\cdot\frac{1}{1-\frac zi}=\sum_{k=0}^{\infty}\frac{z^k}{i^{k+1}},\quad|z|<1$$$$\frac{1}{z-2i}=-\frac{1}{2i}\cdot\frac{1}{1-\frac{z}{2i}}=-\sum_{k=0}^{\infty}\frac{z^k}{(2i)^{k+1}},\quad|z|<2$$`, k: GEO + " $-(z-i)=i-z=i\\left(1-\\frac zi\\right)$." },
    { e: String.raw`<p class="part">iii)</p>$$f(z)=\sum_{k=0}^{\infty}\left[\frac{1}{i^{k+1}}-\frac{1}{(2i)^{k+1}}\right]z^k$$` },
    { e: String.raw`<p class="part">iv)</p><p>Both series converge for $|z|<1$ $\Rightarrow R=1$</p>`, k: "두 급수가 동시에 수렴하는 곳은 $|z|<1$. 가장 가까운 singular point $z=i$까지의 거리 1과 같다." }]);

  function fig29() {
    var a = function (t) { return [-1 + Math.cos(t), Math.sin(t)]; }, s5 = Math.sqrt(5);
    var b = function (t) { return [s5 * Math.cos(t), 1 + s5 * Math.sin(t)]; };
    return Fig.plane({ x: [-3, 2.8], y: [-1.6, 3.6], w: 280 }).axes()
      .curve(a, 0, 2 * Math.PI, "c-red").curve(b, 0, 2 * Math.PI, "c-blue")
      .dot(-1, 0, "−1", -14, 18).dot(0, 1, "i", 6, -4).label(-2, 0, "×", 0, 6, "", "middle").label(-2, 0, "−2", -6, 20)
      .label(-1.9, 0.95, "|z+1|=1", -20, 0, "c-red").label(1.2, 3.1, "|z−i|=√5", 0, 0, "c-blue")
      .svg("두 수렴원: 중심 -1 반지름 1, 중심 i 반지름 √5. 둘 다 수렴하는 곳은 두 원판의 공통 부분");
  }
  put(29, { q: String.raw`<p>Expand the given function in the Taylor series centered at the indicated points. Give the radius of convergence of each series. Sketch the region within which both series converge.</p>$$f(z)=\frac{1}{2+z},\qquad z_0=-1,\quad z_0=i$$`,
    fig: fig29, figCaption: "Both series converge in the intersection of |z + 1| < 1 and |z − i| < √5",
    tags: T.concat([["modulus", "c-conj"]]), notes: ["#78 ex2"],
    answer: String.raw`$\sum(-1)^k(z+1)^k$, $R=1$; $\sum\frac{(-1)^k}{(2+i)^{k+1}}(z-i)^k$, $R=\sqrt5$` }, [
    { e: String.raw`<p class="part">i) $z_0=-1$</p>$$\frac{1}{2+z}=\frac{1}{1+(z+1)}=\sum_{k=0}^{\infty}(-1)^k(z+1)^k,\quad|z+1|<1\ (R=1)$$`, k: GEO + " singular point $-2$에서 $-1$까지 거리 1." },
    { e: String.raw`<p class="part">ii) $z_0=i$</p>$$\frac{1}{2+z}=\frac{1}{(2+i)+(z-i)}=\frac{1}{2+i}\cdot\frac{1}{1+\frac{z-i}{2+i}}=\sum_{k=0}^{\infty}\frac{(-1)^k}{(2+i)^{k+1}}(z-i)^k$$` },
    { e: String.raw`<p class="part">iii)</p><p>Converges for $\left|\dfrac{z-i}{2+i}\right|<1\iff|z-i|<|2+i|=\sqrt5$ $\ (R=\sqrt5)$</p>`, k: "$-2$에서 $i$까지 거리 $|{-2-i}|=\\sqrt5$." },
    { e: String.raw`<p class="part">iv) Region where both converge</p><p>$\{z:\ |z+1|<1\}\cap\{z:\ |z-i|<\sqrt5\}$ (see figure)</p>`,
      k: "두 원판의 공통 부분. 두 중심 사이 거리 $|{-1-i}|=\\sqrt2$이고 $\\sqrt2+1>\\sqrt5$라 작은 원이 큰 원 안에 완전히 들어가지는 않는다. 두 원 모두 경계에 $z=-2$를 지나는데, 이 점은 공통 부분의 경계이고 영역에는 포함되지 않는다." }]);
})();
