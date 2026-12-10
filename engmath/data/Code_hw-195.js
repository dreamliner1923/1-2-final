/* HW#4 19.5 Residues and Residue Theorem: 1,3,5,7,9,11,13,17,20,21,23,26,27,30,31 */
(function () {
  var H = EM.hw, put = function (n, o, s) { H.put("19.5", n, o, s); };
  var QL = "<p>Use a Laurent series to find the indicated residue.</p>";
  var QE = "<p>Use (1), (2), or (4) to find the residue at each pole of the given function.</p>";
  var QC = "<p>Use Cauchy's residue theorem to evaluate the given integral along the indicated contour.</p>";
  var R1 = "Thm 19.5.1 (simple pole): $\\operatorname{Res}(f(z),z_0)=\\lim_{z\\to z_0}(z-z_0)f(z)$.";
  var R2 = "Thm 19.5.2 (pole of order $n$): $\\operatorname{Res}(f(z),z_0)=\\frac{1}{(n-1)!}\\lim_{z\\to z_0}\\frac{d^{n-1}}{dz^{n-1}}(z-z_0)^nf(z)$.";
  var ALT = "alternative form (노트 #98): $f=\\frac gh$, $g,h$ analytic at $z_0$, $g(z_0)\\neq0$, $h$ zero of order 1이면 $\\operatorname{Res}(f(z),z_0)=\\frac{g(z_0)}{h'(z_0)}$.";
  var R3 = "Thm 19.5.3 (Residue Theorem): $C$가 simple closed contour(positive direction)이고 $f$가 $C$ 안의 유한 개 singular points $z_k$를 빼면 within $C$에서 analytic이면 $\\oint_Cf\\,dz=2\\pi i\\sum\\operatorname{Res}(f(z),z_k)$.";
  var TK = [["a₋₁ = residue", "c-key"]], TC = [["circle |z−z₀|=ρ", "c-disk"], ["a₋₁ = residue", "c-key"]];

  put(1, { q: QL + String.raw`$$f(z)=\frac{2}{(z-1)(z+4)};\qquad\operatorname{Res}(f(z),1)$$`, tags: TK, notes: ["#95 ex1"], answer: String.raw`$\frac25$` }, [
    { e: String.raw`<p class="part">i) Modify $f$ with powers of $(z-1)$</p>$$z+4=5+(z-1)\ \Rightarrow\ f(z)=\frac{2}{5(z-1)}\cdot\frac{1}{1+\frac{z-1}{5}}$$` },
    { e: String.raw`<p class="part">ii)</p>$$=\frac{2}{5(z-1)}\Big[1-\frac{z-1}{5}+\frac{(z-1)^2}{5^2}-\cdots\Big],\quad0<|z-1|<5$$` },
    { e: String.raw`<p class="part">iii)</p>$$=\frac{2}{5(z-1)}-\frac{2}{25}+\frac{2(z-1)}{125}-\cdots$$` },
    { e: String.raw`<p class="part">iv)</p>$$a_{-1}=\operatorname{Res}(f(z),1)=\frac25$$`, k: "residue = $\\frac{1}{z-1}$의 계수(노트 #94). 교재 답과 같다." }]);

  put(3, { q: QL + String.raw`$$f(z)=\frac{4z-6}{z(2-z)};\qquad\operatorname{Res}(f(z),0)$$`, tags: TK, notes: ["#95 ex1"], answer: "$-3$" }, [
    { e: String.raw`<p class="part">i)</p>$$f(z)=\frac{4z-6}{2z}\cdot\frac{1}{1-\frac z2}=\left(2-\frac3z\right)\frac{1}{1-\frac z2}$$`, k: "$2-z=2\\left(1-\\frac z2\\right)$." },
    { e: String.raw`<p class="part">ii)</p>$$=\left(2-\frac3z\right)\Big[1+\frac z2+\frac{z^2}{4}+\cdots\Big],\quad0<|z|<2$$` },
    { e: String.raw`<p class="part">iii)</p>$$=-\frac3z+\left(2-\frac32\right)+\left(1-\frac34\right)z+\cdots=-\frac3z+\frac12+\frac14z+\cdots$$`, k: "$\\frac1z$ 항은 $-\\frac3z\\cdot1$ 하나뿐." },
    { e: String.raw`<p class="part">iv)</p>$$a_{-1}=\operatorname{Res}(f(z),0)=-3$$`, k: "교재 답과 같다." }]);

  put(5, { q: QL + String.raw`$$f(z)=e^{-2/z^2};\qquad\operatorname{Res}(f(z),0)$$`, tags: TK.concat([["e^z", "c-exp"]]), notes: ["#95 ex1 (b)"], answer: "$0$" }, [
    { e: String.raw`<p class="part">i)</p>$$e^w=1+w+\frac{w^2}{2!}+\cdots,\qquad w=-\frac{2}{z^2}$$` },
    { e: String.raw`<p class="part">ii)</p>$$e^{-2/z^2}=1-\frac{2}{z^2}+\frac{2^2}{2!\,z^4}-\frac{2^3}{3!\,z^6}+\cdots,\quad0<|z|$$` },
    { e: String.raw`<p class="part">iii)</p><p>Only even powers of $\frac1z$ appear: no $\frac1z$ term.</p>`, k: "essential singularity지만 $\\frac1z$의 계수가 0이다." },
    { e: String.raw`<p class="part">iv)</p>$$a_{-1}=\operatorname{Res}(f(z),0)=0$$`, k: "교재 답과 같다." }]);

  put(7, { q: QE + String.raw`$$f(z)=\frac{z}{z^2+16}$$`, tags: TK, notes: ["#98 alternative formula"], answer: String.raw`$\operatorname{Res}(f,\pm4i)=\frac12$` }, [
    { e: String.raw`<p class="part">i)</p><p>$z^2+16=(z-4i)(z+4i)$ : simple poles $\pm4i$</p>` },
    { e: String.raw`<p class="part">ii) Alternative form, $g=z$, $h=z^2+16$, $h'=2z$</p>`, k: ALT },
    { e: String.raw`<p class="part">iii)</p>$$\operatorname{Res}(f(z),4i)=\frac{4i}{2\cdot4i}=\frac12$$` },
    { e: String.raw`<p class="part">iv)</p>$$\operatorname{Res}(f(z),-4i)=\frac{-4i}{2\cdot(-4i)}=\frac12$$`, k: "교재 답과 같다." }]);

  put(9, { q: QE + String.raw`$$f(z)=\frac{1}{z^4+z^3-2z^2}$$`, tags: TK, notes: ["#97 ex2"], answer: String.raw`$\operatorname{Res}(f,1)=\frac13,\ \operatorname{Res}(f,-2)=-\frac{1}{12},\ \operatorname{Res}(f,0)=-\frac14$` }, [
    { e: String.raw`<p class="part">i)</p>$$z^4+z^3-2z^2=z^2(z^2+z-2)=z^2(z-1)(z+2)$$<p>simple poles $1,-2$; pole of order 2 at $0$</p>` },
    { e: String.raw`<p class="part">ii) By Thm 19.5.1</p>$$\operatorname{Res}(f(z),1)=\lim_{z\to1}\frac{1}{z^2(z+2)}=\frac13$$$$\operatorname{Res}(f(z),-2)=\lim_{z\to-2}\frac{1}{z^2(z-1)}=\frac{1}{4\cdot(-3)}=-\frac{1}{12}$$`, k: R1 },
    { e: String.raw`<p class="part">iii) By Thm 19.5.2 ($n=2$)</p>$$\operatorname{Res}(f(z),0)=\frac{1}{1!}\lim_{z\to0}\frac{d}{dz}\frac{1}{z^2+z-2}=\lim_{z\to0}\frac{-(2z+1)}{(z^2+z-2)^2}=-\frac14$$`, k: R2 },
    { e: String.raw`<p class="part">iv)</p><p>$\operatorname{Res}(f,1)=\frac13$, $\operatorname{Res}(f,-2)=-\frac1{12}$, $\operatorname{Res}(f,0)=-\frac14$</p>`, k: "교재 답과 같다." }]);

  put(11, { q: QE + String.raw`$$f(z)=\frac{5z^2-4z+3}{(z+1)(z+2)(z+3)}$$`, tags: TK, notes: ["#97 ex2"], answer: String.raw`$6,\ -31,\ 30$ at $-1,-2,-3$` }, [
    { e: String.raw`<p class="part">i)</p><p>Simple poles at $z=-1,-2,-3$</p>` },
    { e: String.raw`<p class="part">ii) By Thm 19.5.1</p>$$\operatorname{Res}(f(z),-1)=\frac{5+4+3}{(1)(2)}=6$$`, k: R1 + " $(z+1)$을 지우고 $z=-1$을 넣는다." },
    { e: String.raw`<p class="part">iii)</p>$$\operatorname{Res}(f(z),-2)=\frac{20+8+3}{(-1)(1)}=-31$$` },
    { e: String.raw`<p class="part">iv)</p>$$\operatorname{Res}(f(z),-3)=\frac{45+12+3}{(-2)(-1)}=30$$`, k: "교재 답과 같다." }]);

  put(13, { q: QE + String.raw`$$f(z)=\frac{\cos z}{z^2(z-\pi)^3}$$`, tags: TK.concat([["cos z (Euler)", "c-trig"]]), notes: ["#96 Thm 19.5.2", "#106 ex6"], answer: String.raw`$\operatorname{Res}(f,0)=-\frac{3}{\pi^4},\ \operatorname{Res}(f,\pi)=\frac{\pi^2-6}{2\pi^4}$` }, [
    { e: String.raw`<p class="part">i)</p><p>$z=0$: pole of order 2, &nbsp;$z=\pi$: pole of order 3 ($\cos0=1$, $\cos\pi=-1\neq0$)</p>` },
    { e: String.raw`<p class="part">ii) Thm 19.5.2 at $0$ ($n=2$)</p>$$\operatorname{Res}(f,0)=\lim_{z\to0}\frac{d}{dz}\frac{\cos z}{(z-\pi)^3}=\lim_{z\to0}\frac{-\sin z\,(z-\pi)-3\cos z}{(z-\pi)^4}=\frac{-3}{\pi^4}$$`, k: R2 + " 몫의 미분 후 $(z-\\pi)^2$로 약분." },
    { e: String.raw`<p class="part">iii) Thm 19.5.2 at $\pi$ ($n=3$)</p>$$\frac{d^2}{dz^2}\frac{\cos z}{z^2}=-\frac{\cos z}{z^2}+\frac{4\sin z}{z^3}+\frac{6\cos z}{z^4}$$`,
      k: "$g=\\cos z\\,z^{-2}$, $g'=-\\sin z\\,z^{-2}-2\\cos z\\,z^{-3}$, $g''=-\\cos z\\,z^{-2}+2\\sin z\\,z^{-3}+2\\sin z\\,z^{-3}+6\\cos z\\,z^{-4}$." },
    { e: String.raw`<p class="part">iv)</p>$$\operatorname{Res}(f,\pi)=\frac{1}{2!}\left[\frac{1}{\pi^2}+0-\frac{6}{\pi^4}\right]=\frac{\pi^2-6}{2\pi^4}$$`, k: "$\\cos\\pi=-1$, $\\sin\\pi=0$. 교재 답과 같다." }]);

  put(17, { q: "<p>Use Cauchy's residue theorem, where appropriate, to evaluate the given integral along the indicated contours.</p>" + String.raw`$$\oint_C\frac{1}{(z-1)(z+2)^2}dz$$<p>(a) $|z|=\frac12$ &nbsp;(b) $|z|=\frac32$ &nbsp;(c) $|z|=3$</p>`,
    fig: function () { return H.circ(0, 0, 3, [[1, 0, "1", -4, 20], [-2, 0, "−2", -8, 20]], []); }, figCaption: "(c) |z| = 3: both singular points inside",
    tags: TC, notes: ["#104 ex4"], answer: String.raw`(a) $0$ (b) $\frac{2\pi i}{9}$ (c) $0$` }, [
    { e: String.raw`<p class="part">i)</p><p>$z=1$: simple pole, &nbsp;$z=-2$: pole of order 2</p>` },
    { e: String.raw`<p class="part">ii) (a) $|z|=\frac12$</p><p>No singular point inside $C$ $\Rightarrow$ by Cauchy–Goursat Thm (Thm 18.2.1), $\oint_C=0$</p>`, k: "$|1|>\\frac12$, $|-2|>\\frac12$. 피적분함수가 within and on $C$에서 analytic." },
    { e: String.raw`<p class="part">iii) (b) $|z|=\frac32$: only $z=1$ inside</p>$$\operatorname{Res}(f,1)=\lim_{z\to1}\frac{1}{(z+2)^2}=\frac19\ \Rightarrow\ \oint_C=2\pi i\cdot\frac19=\frac{2\pi i}{9}$$`, k: R3 },
    { e: String.raw`<p class="part">iv) (c) $|z|=3$: both inside</p>$$\operatorname{Res}(f,-2)=\lim_{z\to-2}\frac{d}{dz}\frac{1}{z-1}=\lim_{z\to-2}\frac{-1}{(z-1)^2}=-\frac19$$$$\oint_C=2\pi i\left(\frac19-\frac19\right)=0$$`, k: R2 + " 교재 답 $0;\\ 2\\pi i/9;\\ 0$과 같다." }]);

  put(20, { q: "<p>Use Cauchy's residue theorem, where appropriate, to evaluate the given integral along the indicated contours.</p>" + String.raw`$$\oint_C\frac{1}{z\sin z}dz$$<p>(a) $|z-2i|=1$ &nbsp;(b) $|z-2i|=3$ &nbsp;(c) $|z|=5$</p>`,
    fig: function () { return H.circ(0, 0, 5, [[0, 0, "0", 6, 18], [Math.PI, 0, "π", -4, 20], [-Math.PI, 0, "−π", -10, 20]], [[2 * Math.PI, 0, "2π", -6, 20], [-2 * Math.PI, 0, "−2π", -12, 20]]); },
    figCaption: "(c) |z| = 5: 0, ±π inside, ±2π outside",
    tags: TC.concat([["zeros of sin z", "c-zero"]]), notes: ["#104 ex4", "#90 ex2"], answer: "(a) $0$ (b) $0$ (c) $0$" }, [
    { e: String.raw`<p class="part">i) Singular points</p><p>$z\sin z=0\iff z=n\pi$. $z=0$: $z\sin z=z^2\left(1-\frac{z^2}{3!}+\cdots\right)$ → pole of order 2; $z=n\pi\ (n\neq0)$: simple poles</p>`, k: "$\\sin z$의 영점은 실수 $n\\pi$뿐. $(z\\sin z)'=\\sin z+z\\cos z$가 $n\\pi\\ (n\\ne0)$에서 $n\\pi(-1)^n\\neq0$." },
    { e: String.raw`<p class="part">ii) Residues</p>$$\frac{1}{z\sin z}=\frac{1}{z^2}\Big(1+\frac{z^2}{6}+\cdots\Big)=\frac{1}{z^2}+\frac16+\cdots\ \Rightarrow\ \operatorname{Res}(f,0)=0$$$$\operatorname{Res}(f,n\pi)=\frac{1}{\sin z+z\cos z}\Big|_{n\pi}=\frac{(-1)^n}{n\pi}$$$$\Rightarrow\ \operatorname{Res}(f,\pi)=-\frac1\pi,\quad\operatorname{Res}(f,-\pi)=\frac1\pi$$`,
      k: "$\\frac{z}{\\sin z}=\\frac{1}{1-\\frac{z^2}{6}+\\cdots}=1+\\frac{z^2}{6}+\\cdots$ 이라 $\\frac1z$ 항이 없다. $n\\pi$에서는 " + ALT },
    { e: String.raw`<p class="part">iii) (a) $|z-2i|=1$: no singular point inside $\Rightarrow0$. &nbsp;(b) $|z-2i|=3$: only $z=0$ inside ($|0-2i|=2<3$, $|\pm\pi-2i|=\sqrt{\pi^2+4}>3$)</p>$$\oint_C=2\pi i\operatorname{Res}(f,0)=0$$`, k: "(a)는 가장 가까운 0까지 거리 2 > 1이라 Cauchy–Goursat로 0." },
    { e: String.raw`<p class="part">iv) (c) $|z|=5$: $0,\ \pm\pi$ inside ($2\pi>5$ outside)</p>$$\oint_C=2\pi i\left[0-\frac1\pi+\frac1\pi\right]=0$$`, k: R3 }]);

  put(21, { q: QC + String.raw`$$\oint_C\frac{1}{z^2+4z+13}dz,\qquad C:\ |z-3i|=3$$`,
    fig: function () { return H.circ(0, 3, 3, [[-2, 3, "−2+3i", -40, -8]], [[-2, -3, "−2−3i"]]); }, tags: TC, notes: ["#105 ex5"], answer: String.raw`$\frac{\pi}{3}$` }, [
    { e: String.raw`<p class="part">i)</p>$$z^2+4z+13=0\ \Rightarrow\ z=-2\pm3i\quad\text{(simple poles)}$$` },
    { e: String.raw`<p class="part">ii)</p><p>$|(-2+3i)-3i|=2<3$ : inside, &nbsp;$|(-2-3i)-3i|=\sqrt{40}>3$ : outside</p>` },
    { e: String.raw`<p class="part">iii) By Thm 19.5.3</p>$$\oint_C\frac{dz}{z^2+4z+13}=2\pi i\operatorname{Res}(f(z),-2+3i)$$`, k: R3 },
    { e: String.raw`<p class="part">iv)</p>$$\operatorname{Res}=\frac{1}{2z+4}\Big|_{-2+3i}=\frac{1}{6i}\ \Rightarrow\ \oint_C=2\pi i\cdot\frac{1}{6i}=\frac\pi3$$`, k: ALT + " 교재 답과 같다." }]);

  put(23, { q: QC + String.raw`$$\oint_C\frac{z}{z^4-1}dz,\qquad C:\ |z|=2$$`,
    fig: function () { return H.circ(0, 0, 2, [[1, 0, "1", 2, 18], [-1, 0, "−1", -10, 18], [0, 1, "i"], [0, -1, "−i"]], []); }, tags: TC, notes: ["#105 ex5"], answer: "$0$" }, [
    { e: String.raw`<p class="part">i)</p><p>$z^4-1=(z-1)(z+1)(z-i)(z+i)$ : simple poles $\pm1,\pm i$, all inside $|z|=2$</p>` },
    { e: String.raw`<p class="part">ii) Alternative form</p>$$\operatorname{Res}(f,z_k)=\frac{z_k}{4z_k^3}=\frac{1}{4z_k^2}$$`, k: ALT },
    { e: String.raw`<p class="part">iii)</p><p>$z_k=\pm1$: $\frac14$, &nbsp;$z_k=\pm i$: $\frac{1}{4(-1)}=-\frac14$</p>` },
    { e: String.raw`<p class="part">iv) By Thm 19.5.3</p>$$\oint_C\frac{z}{z^4-1}dz=2\pi i\left(\frac14+\frac14-\frac14-\frac14\right)=0$$`, k: R3 }]);

  put(26, { q: QC + String.raw`$$\oint_C\frac{e^z}{z^3+2z^2}dz,\qquad C:\ |z|=3$$`,
    fig: function () { return H.circ(0, 0, 3, [[0, 0, "0", 6, 18], [-2, 0, "−2", -8, 18]], []); }, tags: TC.concat([["e^z", "c-exp"]]), notes: ["#106 ex6"], answer: String.raw`$\frac{\pi i}{2}\left(1+e^{-2}\right)$` }, [
    { e: String.raw`<p class="part">i)</p><p>$z^3+2z^2=z^2(z+2)$ : $z=0$ pole of order 2, $z=-2$ simple pole; both inside $|z|=3$</p>` },
    { e: String.raw`<p class="part">ii) Thm 19.5.2 ($n=2$)</p>$$\operatorname{Res}(f,0)=\lim_{z\to0}\frac{d}{dz}\frac{e^z}{z+2}=\lim_{z\to0}\frac{(z+1)e^z}{(z+2)^2}=\frac14$$`, k: R2 },
    { e: String.raw`<p class="part">iii) Thm 19.5.1</p>$$\operatorname{Res}(f,-2)=\lim_{z\to-2}\frac{e^z}{z^2}=\frac{e^{-2}}{4}$$`, k: R1 },
    { e: String.raw`<p class="part">iv) By Thm 19.5.3</p>$$\oint_C=2\pi i\left(\frac14+\frac{e^{-2}}{4}\right)=\frac{\pi i}{2}\left(1+e^{-2}\right)$$`, k: "노트 #106 ex6($\\frac{e^z}{z^4+5z^3}$)과 같은 방법." }]);

  put(27, { q: QC + String.raw`$$\oint_C\frac{\tan z}{z}dz,\qquad C:\ |z-1|=2$$`,
    fig: function () { return H.circ(1, 0, 2, [[Math.PI / 2, 0, "π/2", 2, -8]], [[-Math.PI / 2, 0, "−π/2", -22, -8], [3 * Math.PI / 2, 0, "3π/2", -10, -8]]); },
    tags: TC.concat([["zeros of cos z", "c-zero"]]), notes: ["#107 ex7"], answer: String.raw`$-4i$` }, [
    { e: String.raw`<p class="part">i) Singular points</p><p>$z=0$: $\frac{\tan z}{z}\to1$ — removable singularity. &nbsp;$\cos z=0$: $z=\frac{(2n+1)\pi}{2}$ simple poles.</p>`, k: "$\\tan z=z+\\frac{z^3}{3}+\\cdots$ 이라 $\\frac{\\tan z}{z}=1+\\frac{z^2}{3}+\\cdots$, principal part 없음 → residue 0." },
    { e: String.raw`<p class="part">ii) Inside $|z-1|=2$</p><p>$\left|\frac\pi2-1\right|\approx0.57<2$ : inside; $\left|-\frac\pi2-1\right|\approx2.57$, $\left|\frac{3\pi}2-1\right|\approx3.71$ : outside</p>` },
    { e: String.raw`<p class="part">iii) Alternative form, $g=\frac{\sin z}{z}$, $h=\cos z$</p>$$\operatorname{Res}\left(f,\frac\pi2\right)=\frac{\sin\frac\pi2\,/\,\frac\pi2}{-\sin\frac\pi2}=-\frac2\pi$$`, k: ALT },
    { e: String.raw`<p class="part">iv) By Thm 19.5.3</p>$$\oint_C\frac{\tan z}{z}dz=2\pi i\left(0-\frac2\pi\right)=-4i$$`, k: R3 }]);

  function rect30() {
    var r = function (t) { t = ((t % 4) + 4) % 4; if (t < 1) return [-2 + 3 * t, -0.5]; if (t < 2) return [1, -0.5 + 1.5 * (t - 1)]; if (t < 3) return [1 - 3 * (t - 2), 1]; return [-2, 1 - 1.5 * (t - 3)]; };
    var s3 = Math.sqrt(3) / 2;
    return Fig.plane({ x: [-2.8, 1.8], y: [-1.4, 1.6], w: 300 }).axes().curve(r, 0, 4, "c-book", 400).arrows(r, [0.5, 1.5, 2.5, 3.5], "c-book")
      .label(0, 0, "×", 0, 6, "c-red", "middle").label(0, 0, "0", 6, 18, "c-red")
      .label(-1, 0, "×", 0, 6, "c-red", "middle").label(-1, 0, "−1", -10, 18, "c-red")
      .label(0.5, s3, "×", 0, 6, "c-red", "middle").label(0.5, s3, "w_1", 6, -4, "c-red")
      .label(0.5, -s3, "×", 0, 6, "", "middle").label(0.5, -s3, "w_2", 6, 4)
      .label(1, -0.5, "1", 4, 16).label(-2, -0.5, "−2", -20, 16).label(1.1, 1.2, "C", 0, 0, "it")
      .svg("직사각형 contour x=-2, x=1, y=-1/2, y=1. 0, -1, e^{iπ/3}은 안, e^{-iπ/3}은 밖");
  }
  put(30, { q: QC + String.raw`$$\oint_C\frac{2z-1}{z^2(z^3+1)}dz,$$<p>$C$ is the rectangle defined by $x=-2,\ x=1,\ y=-\frac12,\ y=1$.</p>`,
    fig: rect30, figCaption: "w₁ = e^{iπ/3} inside, w₂ = e^{−iπ/3} outside", tags: TC.concat([["n-th root", "c-root"]]), notes: ["#104 ex4"], answer: String.raw`$\dfrac{\pi}{\sqrt3}+\pi i$` }, [
    { e: String.raw`<p class="part">i) Singular points</p><p>$z=0$: pole of order 2. &nbsp;$z^3=-1$: $z=-1,\ e^{i\pi/3}=\frac12+\frac{\sqrt3}2i,\ e^{-i\pi/3}=\frac12-\frac{\sqrt3}2i$ (simple poles)</p>`, k: "$-1=e^{i\\pi}$의 세제곱근: $e^{i(\\pi+2k\\pi)/3}$, $k=0,1,2$." },
    { e: String.raw`<p class="part">ii) Inside $C$ ($-2<x<1,\ -\frac12<y<1$)</p><p>$0$, $-1$, $e^{i\pi/3}$ ($y=\frac{\sqrt3}2\approx0.87<1$) inside; $e^{-i\pi/3}$ ($y\approx-0.87<-\frac12$) outside</p>` },
    { e: String.raw`<p class="part">iii) Residues</p>$$\operatorname{Res}(f,0)\overset{\text{Thm 19.5.2}}{=}\lim_{z\to0}\frac{d}{dz}\frac{2z-1}{z^3+1}=\lim_{z\to0}\frac{2(z^3+1)-3z^2(2z-1)}{(z^3+1)^2}=2$$$$\operatorname{Res}(f,w)=\frac{2w-1}{3w^4}=\frac{2w-1}{-3w}=-\frac23+\frac{1}{3w}\quad(w^3=-1)$$$$\operatorname{Res}(f,-1)=-\frac23-\frac13=-1$$$$\operatorname{Res}(f,e^{i\pi/3})=-\frac23+\frac{e^{-i\pi/3}}{3}=-\frac12-\frac{\sqrt3}{6}i$$`,
      k: "simple root $w$에서는 alternative form, $h=z^2(z^3+1)$, $h'=2z(z^3+1)+3z^4$이고 $w^3=-1$이면 $h'(w)=3w^4=-3w$. $\\frac{1}{e^{i\\pi/3}}=e^{-i\\pi/3}=\\frac12-\\frac{\\sqrt3}{2}i$." },
    { e: String.raw`<p class="part">iv) By Thm 19.5.3</p>$$\begin{aligned}\oint_C&=2\pi i\left[2-1-\frac12-\frac{\sqrt3}{6}i\right]=2\pi i\left(\frac12-\frac{\sqrt3}{6}i\right)\\&=\pi i+\frac{\pi\sqrt3}{3}=\frac{\pi}{\sqrt3}+\pi i\end{aligned}$$`, k: R3 + " 값은 직사각형 변을 따라 수치적분한 결과와 일치." }]);

  put(31, { q: QC + String.raw`$$\oint_C\frac{e^{iz}+\sin z}{(z-\pi)^4}dz,\qquad C:\ |z-3|=1$$`,
    fig: function () { return H.circ(3, 0, 1, [[Math.PI, 0, "π", 4, 20]], []); }, tags: TC.concat([["e^z", "c-exp"]]), notes: ["#106 ex6"], answer: String.raw`$-\frac{\pi}{3}+\frac{\pi}{3}i$` }, [
    { e: String.raw`<p class="part">i)</p><p>$z=\pi$: pole of order 4, inside $C$ ($|\pi-3|\approx0.14<1$)</p>`, k: "분자 $e^{i\\pi}+\\sin\\pi=-1\\neq0$라 order 4 그대로." },
    { e: String.raw`<p class="part">ii) Thm 19.5.2 ($n=4$)</p>$$\operatorname{Res}(f,\pi)=\frac{1}{3!}\lim_{z\to\pi}\frac{d^3}{dz^3}\big(e^{iz}+\sin z\big)$$`, k: R2 },
    { e: String.raw`<p class="part">iii)</p>$$\frac{d^3}{dz^3}\big(e^{iz}+\sin z\big)=-ie^{iz}-\cos z\ \Rightarrow\ \text{at }\pi:\ -i(-1)-(-1)=1+i$$`, k: "$(e^{iz})'''=i^3e^{iz}=-ie^{iz}$, $(\\sin z)'''=-\\cos z$." },
    { e: String.raw`<p class="part">iv) By Thm 19.5.3</p>$$\oint_C=2\pi i\cdot\frac{1+i}{6}=\frac{\pi i(1+i)}{3}=-\frac\pi3+\frac\pi3i$$`, k: R3 }]);
})();
