/* HW#3 19.1 Sequences and Series: 5, 7, 9, 12, 13, 16, 18, 21, 23 */
(function () {
  var H = EM.hw, put = function (n, o, s) { H.put("19.1", n, o, s); };
  var QS = "<p>Determine whether the given sequence converges or diverges.</p>";
  var CRIT = "Thm 19.1.1 (Criterion for convergence): $\\{z_n\\}$이 $L$로 수렴 $\\iff$ $\\mathrm{Re}(z_n)\\to\\mathrm{Re}(L)$이고 $\\mathrm{Im}(z_n)\\to\\mathrm{Im}(L)$.";
  var T = [["limit", "c-lim"], ["conjugate", "c-conj"]];

  put(5, {
    q: QS + String.raw`$$\left\{\frac{3ni+2}{n+ni}\right\}$$`, tags: T, notes: ["#67", "#68 ex2"],
    answer: String.raw`converges to $\frac32+\frac32i$`
  }, [
    { e: String.raw`<p class="part">i)</p>$$z_n=\frac{3ni+2}{n+ni}=\frac{3i+\frac2n}{1+i}$$`, k: "분자와 분모를 $n$으로 나눈다." },
    { e: String.raw`<p class="part">ii)</p>$$=\frac{\left(3i+\frac2n\right)(1-i)}{(1+i)(1-i)}=\frac{\left(3+\frac2n\right)+\left(3-\frac2n\right)i}{2}$$`,
      k: "분모의 켤레 $1-i$를 곱해 실수부·허수부로 나눈다(노트 ex2 방식). $(3i)(1-i)=3i+3$, $\\frac2n(1-i)=\\frac2n-\\frac2ni$." },
    { e: String.raw`<p class="part">iii)</p>$$\mathrm{Re}(z_n)=\frac32+\frac1n\to\frac32,\qquad \mathrm{Im}(z_n)=\frac32-\frac1n\to\frac32\quad(n\to\infty)$$`, k: CRIT },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ converges, $\displaystyle\lim_{n\to\infty}z_n=\frac32+\frac32i$</p>`, k: "교재 답: converges." }]);

  put(7, {
    q: QS + String.raw`$$\left\{\frac{(ni+2)^2}{n^2i}\right\}$$`, tags: T, notes: ["#67", "#68 ex2"],
    answer: String.raw`converges to $i$`
  }, [
    { e: String.raw`<p class="part">i)</p>$$(ni+2)^2=-n^2+4ni+4$$` , k: "$(ni)^2=-n^2$." },
    { e: String.raw`<p class="part">ii)</p>$$z_n=\frac{-n^2+4ni+4}{n^2i}=\frac{(-n^2+4ni+4)(-i)}{n^2}=\frac{4n+(n^2-4)i}{n^2}$$`, k: "$\\frac1i=-i$를 곱한다: $(-n^2)(-i)=n^2i$, $(4ni)(-i)=4n$, $4(-i)=-4i$." },
    { e: String.raw`<p class="part">iii)</p>$$\mathrm{Re}(z_n)=\frac4n\to0,\qquad \mathrm{Im}(z_n)=1-\frac{4}{n^2}\to1$$`, k: CRIT },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ converges, $\displaystyle\lim_{n\to\infty}z_n=i$</p>`, k: "교재 답: converges." }]);

  put(9, {
    q: QS + String.raw`$$\left\{\frac{n+i^n}{\sqrt n}\right\}$$`, tags: T.concat([["polar form", "c-polar"]]), notes: ["#67", "#68"],
    answer: "diverges"
  }, [
    { e: String.raw`<p class="part">i)</p>$$z_n=\frac{n+i^n}{\sqrt n}=\sqrt n+\frac{i^n}{\sqrt n}$$` },
    { e: String.raw`<p class="part">ii)</p><p>$i^n\in\{i,-1,-i,1\}$, so $|\mathrm{Re}(i^n)|\le1$:</p>$$\mathrm{Re}(z_n)=\sqrt n+\frac{\mathrm{Re}(i^n)}{\sqrt n}\ge\sqrt n-\frac{1}{\sqrt n}$$`, k: "$i^n$은 네 값을 돈다(노트 #67의 $1+i^n$ 예)." },
    { e: String.raw`<p class="part">iii)</p><p>$\sqrt n-\dfrac{1}{\sqrt n}\to\infty$, so $\mathrm{Re}(z_n)\to\infty$ (no finite limit).</p>`, k: CRIT + " 실수부가 수렴하지 않으므로 수열도 수렴하지 않는다." },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ diverges</p>`, k: "교재 답: diverges." }]);

  put(12, {
    q: String.raw`<p>Show that the given sequence $\{z_n\}$ converges to a complex number $L$ by computing $\lim_{n\to\infty}\mathrm{Re}(z_n)$ and $\lim_{n\to\infty}\mathrm{Im}(z_n)$.</p>$$\left\{\left(\frac{1+i}{4}\right)^n\right\}$$`,
    tags: [["polar form", "c-polar"], ["limit", "c-lim"]], notes: ["#68 Thm 19.1.1"], answer: String.raw`$L=0$`
  }, [
    { e: String.raw`<p class="part">i) Polar form</p>$$\frac{1+i}{4}=\frac{\sqrt2}{4}e^{i\pi/4}\ \Rightarrow\ z_n=\left(\frac{\sqrt2}{4}\right)^ne^{in\pi/4}$$`, k: "$|1+i|=\\sqrt2$, $\\mathrm{Arg}(1+i)=\\frac\\pi4$. 거듭제곱은 극형식에서 크기는 $n$제곱, 각은 $n$배(De Moivre)." },
    { e: String.raw`<p class="part">ii)</p>$$\mathrm{Re}(z_n)=\left(\frac{\sqrt2}{4}\right)^n\cos\frac{n\pi}{4}$$$$\mathrm{Im}(z_n)=\left(\frac{\sqrt2}{4}\right)^n\sin\frac{n\pi}{4}$$` },
    { e: String.raw`<p class="part">iii)</p>$$|\mathrm{Re}(z_n)|\le\left(\frac{\sqrt2}{4}\right)^n\to0$$$$|\mathrm{Im}(z_n)|\le\left(\frac{\sqrt2}{4}\right)^n\to0$$`, k: "$|\\cos|,|\\sin|\\le1$ 이고 $\\frac{\\sqrt2}{4}\\approx0.35<1$ 이라 거듭제곱이 0으로 간다." },
    { e: String.raw`<p class="part">iv)</p><p>$\displaystyle\lim_{n\to\infty}\mathrm{Re}(z_n)=0,\ \lim_{n\to\infty}\mathrm{Im}(z_n)=0$. By Thm 19.1.1, $\{z_n\}$ converges to $L=0$.</p>`, k: CRIT }]);

  put(13, {
    q: String.raw`<p>Use the sequence of partial sums to show that the given series is convergent.</p>$$\sum_{k=1}^{\infty}\left[\frac{1}{k+2i}-\frac{1}{k+1+2i}\right]$$`,
    tags: [["limit", "c-lim"]], notes: ["#68 Series"], answer: String.raw`converges to $\dfrac{1}{1+2i}=\dfrac{1-2i}{5}$`
  }, [
    { e: String.raw`<p class="part">i) Partial sum</p>$$\begin{aligned}S_n=&\left(\frac{1}{1+2i}-\frac{1}{2+2i}\right)+\left(\frac{1}{2+2i}-\frac{1}{3+2i}\right)\\&+\cdots+\left(\frac{1}{n+2i}-\frac{1}{n+1+2i}\right)\end{aligned}$$`, k: "노트 #68: 급수는 partial sum $S_n=z_1+\\cdots+z_n$이 수렴할 때 수렴, 합은 $\\lim S_n$." },
    { e: String.raw`<p class="part">ii)</p>$$S_n=\frac{1}{1+2i}-\frac{1}{n+1+2i}$$`, k: "가운데 항들이 서로 지워진다(앞 괄호의 뒤 항 = 다음 괄호의 앞 항)." },
    { e: String.raw`<p class="part">iii)</p>$$\left|\frac{1}{n+1+2i}\right|=\frac{1}{\sqrt{(n+1)^2+4}}\to0\ \Rightarrow\ \lim_{n\to\infty}S_n=\frac{1}{1+2i}$$` },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ the series converges to $\dfrac{1}{1+2i}=\dfrac{1-2i}{5}$</p>`, k: "교재 답: converges to $1/(1+2i)$." }]);

  put(16, {
    q: String.raw`<p>Determine whether the given geometric series is convergent or divergent. If convergent, find its sum.</p>$$\sum_{k=1}^{\infty}4i\left(\frac13\right)^{k-1}$$`,
    tags: [["modulus", "c-conj"]], notes: ["#69 geometric series"], answer: String.raw`convergent, $6i$`
  }, [
    { e: String.raw`<p class="part">i)</p><p>Geometric series $\sum_{k=1}^{\infty}az^{k-1}$ with $a=4i$, $z=\frac13$</p>` },
    { e: String.raw`<p class="part">ii)</p><p>$|z|=\frac13<1$ $\Rightarrow$ the series converges</p>`, k: "노트 #69: $|z|<1$이면 $\\sum_{k=1}^{\\infty}az^{k-1}=\\frac{a}{1-z}$." },
    { e: String.raw`<p class="part">iii)</p>$$\sum_{k=1}^{\infty}4i\left(\frac13\right)^{k-1}=\frac{a}{1-z}=\frac{4i}{1-\frac13}$$` },
    { e: String.raw`<p class="part">iv)</p>$$=\frac{4i}{\frac23}=6i$$` }]);

  put(18, {
    q: String.raw`<p>Determine whether the given geometric series is convergent or divergent. If convergent, find its sum.</p>$$\sum_{k=0}^{\infty}\frac12\,i^k$$`,
    tags: [["modulus", "c-conj"], ["limit", "c-lim"]], notes: ["#69", "#70 Thm 19.1.3"], answer: "divergent"
  }, [
    { e: String.raw`<p class="part">i)</p><p>Geometric series with $a=\frac12$, $z=i$</p>` },
    { e: String.raw`<p class="part">ii)</p><p>$|z|=|i|=1$, not $<1$</p>`, k: "geometric series 공식은 $|z|<1$일 때만 쓴다." },
    { e: String.raw`<p class="part">iii)</p>$$\left|\frac12\,i^k\right|=\frac12\ \Rightarrow\ \lim_{k\to\infty}\frac12\,i^k\neq0$$`, k: "항의 크기가 항상 $\\frac12$이라 0으로 갈 수 없다." },
    { e: String.raw`<p class="part">iv)</p><p>By Thm 19.1.3 (the $n$th term test), $\therefore$ divergent</p>`, k: "Thm 19.1.3: $\\lim z_n\\neq0$이면 $\\sum z_k$는 발산." }]);

  var QR = "<p>Find the circle and radius of convergence of the given power series.</p>";
  put(21, {
    q: QR + String.raw`$$\sum_{k=0}^{\infty}\frac{1}{(1-2i)^{k+1}}(z-2i)^k$$`, tags: [["circle |z−z₀|=ρ", "c-disk"], ["modulus", "c-conj"]], notes: ["#71 Ratio Test", "#78 ex2"],
    answer: String.raw`$|z-2i|=\sqrt5$, $R=\sqrt5$`
  }, [
    { e: String.raw`<p class="part">i) By Ratio Test (Thm 19.1.4)</p>$$\lim_{n\to\infty}\left|\frac{\frac{(z-2i)^{n+1}}{(1-2i)^{n+2}}}{\frac{(z-2i)^n}{(1-2i)^{n+1}}}\right|=\lim_{n\to\infty}\left|\frac{z-2i}{1-2i}\right|$$`, k: "노트 #78 ex2(같은 급수)와 같은 계산." },
    { e: String.raw`<p class="part">ii)</p>$$=\frac{|z-2i|}{|1-2i|}=\frac{|z-2i|}{\sqrt5}$$`, k: "$|1-2i|=\\sqrt{1+4}=\\sqrt5$." },
    { e: String.raw`<p class="part">iii)</p><p>Converges absolutely for $\dfrac{|z-2i|}{\sqrt5}<1\iff|z-2i|<\sqrt5$, diverges for $|z-2i|>\sqrt5$</p>` },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ circle of convergence $|z-2i|=\sqrt5$, radius $R=\sqrt5$</p>`, k: "교재 답과 같다." }]);

  put(23, {
    q: QR + String.raw`$$\sum_{k=1}^{\infty}\frac{(-1)^k}{k2^k}(z-1-i)^k$$`, tags: [["circle |z−z₀|=ρ", "c-disk"]], notes: ["#73 Corollary"],
    answer: String.raw`$|z-1-i|=2$, $R=2$`
  }, [
    { e: String.raw`<p class="part">i)</p><p>Power series centered at $z_0=1+i$ with $a_k=\dfrac{(-1)^k}{k2^k}$</p>` },
    { e: String.raw`<p class="part">ii)</p>$$\lim_{k\to\infty}\left|\frac{a_{k+1}}{a_k}\right|=\lim_{k\to\infty}\frac{k2^k}{(k+1)2^{k+1}}=\lim_{k\to\infty}\frac{k}{2(k+1)}=\frac12$$` },
    { e: String.raw`<p class="part">iii) By Corollary (#73): $\displaystyle\lim\left|\frac{a_{n+1}}{a_n}\right|=L\neq0\Rightarrow R=\frac1L$</p>$$R=\frac{1}{1/2}=2$$`, k: "Ratio Test를 $\\left|\\frac{a_{k+1}}{a_k}\\right||z-z_0|<1$에 적용한 결과와 같다." },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ circle of convergence $|z-(1+i)|=2$, radius $R=2$</p>`, k: "교재 답 $|z-1-i|=2$, $R=2$와 같다." }]);
})();
