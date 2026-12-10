/* HW#2 18.4 Cauchy's Integral Formulas: 1, 3, 5, 7, 11 (23은 problems.js) */
(function () {
  var H = EM.hw, put = function (n, o, s) { H.put("18.4", n, o, s); };
  var Q = "<p>Use Theorems 18.4.1 and 18.4.2, when appropriate, to evaluate the given integral along the indicated closed contour(s).</p>";
  var TAGS = [["circle |z−z₀|=ρ", "c-disk"], ["analytic", "c-ana"]];
  var CIF = "Thm 18.4.1 (Cauchy's Integral Formula): $f$가 simply connected domain $D$에서 analytic, $C$가 $D$ 안의 simple closed contour(반시계), $z_0$가 $C$ 안이면 $\\oint_C\\frac{f(z)}{z-z_0}dz=2\\pi i\\,f(z_0)$.";

  put(1, {
    q: Q + String.raw`$$\oint_C\frac{4}{z-3i}\,dz;\qquad |z|=5$$`,
    fig: function () { return H.circ(0, 0, 5, [[0, 3, "3i"]], []); }, tags: TAGS, notes: ["#61 Thm 18.4.1", "#63 ex1"],
    answer: String.raw`$8\pi i$`
  }, [
    { e: String.raw`<p class="part">i) Singular point</p><p>$z-3i=0\Rightarrow z_0=3i$, $|3i|=3<5$ : $z_0$ inside $C$</p>`, k: "분모가 0이 되는 점만 analytic이 아니다." },
    { e: String.raw`<p class="part">ii)</p><p>$f(z)=4$ is analytic within and on $C$.</p>`, k: "분자가 상수라 entire." },
    { e: String.raw`<p class="part">iii) By Cauchy's integral formula (Thm 18.4.1)</p>$$\oint_C\frac{4}{z-3i}dz=2\pi i\,f(3i)$$`, k: CIF },
    { e: String.raw`<p class="part">iv)</p>$$=2\pi i\cdot4=8\pi i$$`, k: "교재 답(ANS-41) $8\\pi i$와 같다." }]);

  put(3, {
    q: Q + String.raw`$$\oint_C\frac{e^z}{z-\pi i}\,dz;\qquad |z|=4$$`,
    fig: function () { return H.circ(0, 0, 4, [[0, Math.PI, "πi"]], []); }, tags: TAGS.concat([["e^z", "c-exp"]]), notes: ["#61 Thm 18.4.1", "#63 ex1"],
    answer: String.raw`$-2\pi i$`
  }, [
    { e: String.raw`<p class="part">i) Singular point</p><p>$z_0=\pi i$, $|\pi i|=\pi<4$ : $z_0$ inside $C$</p>` },
    { e: String.raw`<p class="part">ii)</p><p>$f(z)=e^z$ is analytic within and on $C$ (entire).</p>` },
    { e: String.raw`<p class="part">iii) By Cauchy's integral formula (Thm 18.4.1)</p>$$\oint_C\frac{e^z}{z-\pi i}dz=2\pi i\,f(\pi i)=2\pi i\,e^{\pi i}$$`, k: CIF },
    { e: String.raw`<p class="part">iv)</p>$$e^{\pi i}=\cos\pi+i\sin\pi=-1\ \Rightarrow\ \oint_C\frac{e^z}{z-\pi i}dz=-2\pi i$$`, k: "Euler: $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$. 교재 답 $-2\\pi i$와 같다." }]);

  put(5, {
    q: Q + String.raw`$$\oint_C\frac{z^2-3z+4i}{z+2i}\,dz;\qquad |z|=3$$`,
    fig: function () { return H.circ(0, 0, 3, [[0, -2, "−2i"]], []); }, tags: TAGS, notes: ["#61 Thm 18.4.1", "#63 ex1"],
    answer: String.raw`$-\pi(20+8i)$`
  }, [
    { e: String.raw`<p class="part">i) Singular point</p><p>$z_0=-2i$, $|-2i|=2<3$ : $z_0$ inside $C$</p>` },
    { e: String.raw`<p class="part">ii)</p><p>$f(z)=z^2-3z+4i$ is analytic within and on $C$ (polynomial).</p>` },
    { e: String.raw`<p class="part">iii) By Cauchy's integral formula (Thm 18.4.1)</p>$$\oint_C\frac{z^2-3z+4i}{z-(-2i)}dz=2\pi i\,f(-2i)$$`, k: CIF },
    { e: String.raw`<p class="part">iv)</p>$$f(-2i)=(-2i)^2-3(-2i)+4i=-4+6i+4i=-4+10i$$$$\Rightarrow\ 2\pi i(-4+10i)=-20\pi-8\pi i=-\pi(20+8i)$$`,
      k: "$(-2i)^2=4i^2=-4$. $2\\pi i\\cdot10i=-20\\pi$. 교재 답 $-\\pi(20+8i)$와 같다." }]);

  put(7, {
    q: Q + String.raw`$$\oint_C\frac{z^2}{z^2+4}\,dz;\qquad\text{(a) }|z-i|=2,\quad\text{(b) }|z+2i|=1$$`,
    fig: function () { return H.circ(0, 1, 2, [[0, 2, "2i"]], [[0, -2, "−2i"]]); }, figCaption: "(a) |z − i| = 2: 2i inside, −2i outside",
    tags: TAGS, notes: ["#63 ex2"], answer: String.raw`(a) $-2\pi$ &nbsp;(b) $2\pi$`
  }, [
    { e: String.raw`<p class="part">i) Singular points</p><p>$z^2+4=(z-2i)(z+2i)\Rightarrow z=\pm2i$</p>` },
    { e: String.raw`<p class="part">ii) (a) $|z-i|=2$</p><p>$|2i-i|=1<2$ : inside, &nbsp;$|-2i-i|=3>2$ : outside</p>
$$\oint_C\frac{z^2}{z^2+4}dz=\oint_C\frac{\frac{z^2}{z+2i}}{z-2i}dz$$<p>$f(z)=\dfrac{z^2}{z+2i}$ is analytic within and on $C$</p>`,
      k: "노트 #63 ex2처럼 안에 있는 점의 인수 $z-2i$만 분모에 남기고 나머지를 $f$로 묶는다(modified $f(z)$). $f$가 analytic이 아닌 $-2i$는 $C$ 밖." },
    { e: String.raw`<p class="part">iii) By Cauchy's integral formula</p>$$=2\pi i\,f(2i)=2\pi i\cdot\frac{(2i)^2}{4i}=2\pi i\cdot\frac{-4}{4i}=-2\pi$$` },
    { e: String.raw`<p class="part">iv) (b) $|z+2i|=1$</p><p>Only $-2i$ inside ($|2i+2i|=4>1$). $f(z)=\dfrac{z^2}{z-2i}$ analytic within and on $C$.</p>
$$\oint_C\frac{\frac{z^2}{z-2i}}{z+2i}dz=2\pi i\cdot\frac{(-2i)^2}{-4i}=2\pi i\cdot\frac{-4}{-4i}=2\pi$$`,
      k: "이번에는 $-2i$가 안이라 $z+2i$를 남긴다. 교재 답 $-2\\pi;\\ 2\\pi$와 같다." }]);

  put(11, {
    q: Q + String.raw`$$\oint_C\frac{e^{z^2}}{(z-i)^3}\,dz;\qquad |z-i|=1$$`,
    fig: function () { return H.circ(0, 1, 1, [[0, 1, "i"]], []); }, tags: TAGS.concat([["e^z", "c-exp"]]), notes: ["#64 Thm 18.4.2"],
    answer: String.raw`$-\dfrac{2\pi}{e}\,i$`
  }, [
    { e: String.raw`<p class="part">i) Singular point</p><p>$z_0=i$ (center of $C$), inside $C$</p>` },
    { e: String.raw`<p class="part">ii)</p><p>$(z-i)^3=(z-z_0)^{n+1}\Rightarrow n=2$, &nbsp;$f(z)=e^{z^2}$ analytic within and on $C$ (entire)</p>`, k: "Thm 18.4.2는 $(z-z_0)^{n+1}$ 꼴이 분모일 때 쓴다." },
    { e: String.raw`<p class="part">iii) By Thm 18.4.2</p>$$\oint_C\frac{e^{z^2}}{(z-i)^3}dz=\frac{2\pi i}{2!}f''(i)$$`,
      k: "Thm 18.4.2 (Cauchy's Integral Formula for Derivatives): $f^{(n)}(z_0)=\\frac{n!}{2\\pi i}\\oint_C\\frac{f(z)}{(z-z_0)^{n+1}}dz$." },
    { e: String.raw`<p class="part">iv)</p>$$f'(z)=2ze^{z^2},\qquad f''(z)=(2+4z^2)e^{z^2}$$$$f''(i)=(2+4i^2)e^{i^2}=-2e^{-1}\ \Rightarrow\ \frac{2\pi i}{2}\cdot(-2e^{-1})=-\frac{2\pi}{e}i$$`,
      k: "곱의 미분: $(2ze^{z^2})'=2e^{z^2}+2z\\cdot2ze^{z^2}$. $i^2=-1$. 교재 답 $-2\\pi e^{-1}i$와 같다." }]);
})();
