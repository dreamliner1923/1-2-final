/* HW#4 19.4 Zeros and Poles: 1, 4, 7, 8, 9, 11, 13, 15, 17, 20, 21 */
(function () {
  var H = EM.hw, put = function (n, o, s) { H.put("19.4", n, o, s); };
  var QZ = "<p>Determine the zeros and their orders for the given function.</p>";
  var QP = "<p>Determine the order of the poles for the given function.</p>";
  var ZDEF = "노트 #91: analytic $f$가 $f(z_0)=f'(z_0)=\\cdots=f^{(n-1)}(z_0)=0$, $f^{(n)}(z_0)\\neq0$이면 $z_0$는 zero of order $n$. 동치로 Taylor series가 $(z-z_0)^n[a_n+a_{n+1}(z-z_0)+\\cdots]$, $a_n\\neq0$ 꼴.";
  var T194 = "Thm 19.4.1 (Pole of order n): $f$, $g$가 $z_0$에서 analytic, $f$는 $z_0$에서 zero of order $n$, $g(z_0)\\neq0$이면 $F=\\frac{g}{f}$는 $z_0$에서 pole of order $n$.";
  var T = [["analytic", "c-ana"]];

  put(1, { q: String.raw`<p>Show that $z=0$ is a removable singularity of the given function. Supply a definition of $f(0)$ so that $f$ is analytic at $z=0$.</p>$$f(z)=\frac{e^{2z}-1}{z}$$`,
    tags: T.concat([["e^z", "c-exp"]]), notes: ["#89 ex1"], answer: String.raw`removable; define $f(0)=2$` }, [
    { e: String.raw`<p class="part">i)</p>$$e^{2z}=1+2z+\frac{(2z)^2}{2!}+\frac{(2z)^3}{3!}+\cdots\quad(\forall z)$$` },
    { e: String.raw`<p class="part">ii)</p>$$f(z)=\frac{e^{2z}-1}{z}=2+\frac{2^2z}{2!}+\frac{2^3z^2}{3!}+\cdots,\quad 0<|z|$$` },
    { e: String.raw`<p class="part">iii)</p><p>No principal part terms $\Rightarrow$ $z=0$ is a removable singularity.</p>`, k: "노트 #88 (i): $a_{-k}=0$ (principal part 없음)이면 removable singularity. 노트 #89 ex1 $\\frac{\\sin z}{z}$와 같은 방법." },
    { e: String.raw`<p class="part">iv)</p><p>Define $f(0)=\displaystyle\lim_{z\to0}f(z)=2$ (the constant term). Then $f$ equals the power series $2+2z+\frac43z^2+\cdots$, analytic at $z=0$.</p>`, k: "급수의 상수항이 0에서의 값. 교재 답 $f(0)=2$와 같다." }]);

  put(4, { q: QZ + String.raw`$$f(z)=z^4-16$$`, tags: [["n-th root", "c-root"]], notes: ["#91 Zeros"], answer: String.raw`$\pm2,\ \pm2i$: zeros of order 1` }, [
    { e: String.raw`<p class="part">i)</p>$$z^4=16\ \Rightarrow\ z=\pm2,\ \pm2i$$`, k: "$z^4=16e^{i0}$의 네제곱근: $2e^{ik\\pi/2}$, $k=0,1,2,3$." },
    { e: String.raw`<p class="part">ii)</p>$$f'(z)=4z^3$$` },
    { e: String.raw`<p class="part">iii)</p><p>At each zero $z_0$: $f(z_0)=0$, $f'(z_0)=4z_0^3\neq0$ (since $z_0\neq0$)</p>`, k: ZDEF },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ $2,\,-2,\,2i,\,-2i$ are zeros of order 1.</p>` }]);

  put(7, { q: QZ + String.raw`$$f(z)=e^{2z}-e^z$$`, tags: [["e^z", "c-exp"]], notes: ["#91 Zeros"], answer: String.raw`$2n\pi i\ (n=0,\pm1,\dots)$: zeros of order 1` }, [
    { e: String.raw`<p class="part">i)</p>$$f(z)=e^z(e^z-1)=0\ \Rightarrow\ e^z=1\quad(e^z\neq0)$$`, k: "$e^z$는 절대 0이 아니다." },
    { e: String.raw`<p class="part">ii)</p>$$e^z=1\iff z=2n\pi i,\quad n=0,\pm1,\pm2,\dots$$`, k: "$e^z$는 주기 $2\\pi i$ (노트 17.6 periodicity)." },
    { e: String.raw`<p class="part">iii)</p>$$f'(z)=2e^{2z}-e^z,\qquad f'(2n\pi i)=2\cdot1-1=1\neq0$$`, k: ZDEF },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ $z=2n\pi i$ are zeros of order 1.</p>`, k: "교재 답과 같다." }]);

  put(8, { q: QZ + String.raw`$$f(z)=\sin^2z$$`, tags: [["zeros of sin z", "c-zero"]], notes: ["#91 Zeros"], answer: String.raw`$n\pi\ (n=0,\pm1,\dots)$: zeros of order 2` }, [
    { e: String.raw`<p class="part">i)</p><p>$\sin z=0\iff z=n\pi$, $n=0,\pm1,\pm2,\dots$</p>`, k: "$\\sin z$의 영점은 실수 $n\\pi$뿐(노트 17.7)." },
    { e: String.raw`<p class="part">ii)</p>$$f'(z)=2\sin z\cos z=\sin2z,\qquad f''(z)=2\cos2z$$` },
    { e: String.raw`<p class="part">iii)</p>$$f(n\pi)=0,\quad f'(n\pi)=\sin2n\pi=0,\quad f''(n\pi)=2\cos2n\pi=2\neq0$$`, k: ZDEF },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ $z=n\pi$ are zeros of order 2.</p>` }]);

  var Q9 = "<p>The indicated number is a zero of the given function. Use a Maclaurin or Taylor series to determine the order of the zero.</p>";
  put(9, { q: Q9 + String.raw`$$f(z)=z(1-\cos z^2);\qquad z=0$$`, tags: [["cos z (Euler)", "c-trig"]], notes: ["#92 ex3"], answer: "order 5" }, [
    { e: String.raw`<p class="part">i)</p>$$\cos z=1-\frac{z^2}{2!}+\frac{z^4}{4!}-\cdots\ \xrightarrow{z\to z^2}\ \cos z^2=1-\frac{z^4}{2!}+\frac{z^8}{4!}-\cdots$$`, k: "노트 #92 ex3처럼 $z\\to z^2$ 치환." },
    { e: String.raw`<p class="part">ii)</p>$$1-\cos z^2=\frac{z^4}{2!}-\frac{z^8}{4!}+\cdots$$` },
    { e: String.raw`<p class="part">iii)</p>$$f(z)=z(1-\cos z^2)=z^5\left[\frac{1}{2!}-\frac{z^4}{4!}+\cdots\right]$$`, k: ZDEF + " 괄호 안 첫 항 $\\frac12\\neq0$." },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ $z=0$ is a zero of order 5.</p>`, k: "교재 답과 같다." }]);

  put(11, { q: Q9 + String.raw`$$f(z)=1-e^{z-1};\qquad z=1$$`, tags: [["e^z", "c-exp"]], notes: ["#92 ex3"], answer: "order 1" }, [
    { e: String.raw`<p class="part">i)</p>$$e^{z-1}=1+(z-1)+\frac{(z-1)^2}{2!}+\cdots\quad(\forall z)$$`, k: "중심이 1이라 $(z-1)$의 Taylor series를 쓴다." },
    { e: String.raw`<p class="part">ii)</p>$$f(z)=1-e^{z-1}=-(z-1)-\frac{(z-1)^2}{2!}-\cdots$$` },
    { e: String.raw`<p class="part">iii)</p>$$=(z-1)\left[-1-\frac{z-1}{2!}-\cdots\right]$$`, k: ZDEF + " 첫 항 $-1\\neq0$." },
    { e: String.raw`<p class="part">iv)</p><p>$\therefore$ $z=1$ is a zero of order 1.</p>`, k: "교재 답과 같다." }]);

  put(13, { q: QP + String.raw`$$f(z)=\frac{3z-1}{z^2+2z+5}$$`, tags: T, notes: ["#92 Thm 19.4.1", "#93 ex4"], answer: String.raw`$-1\pm2i$: simple poles` }, [
    { e: String.raw`<p class="part">i)</p>$$z^2+2z+5=0\ \Rightarrow\ z=-1\pm2i$$` },
    { e: String.raw`<p class="part">ii)</p><p>$z^2+2z+5=(z-(-1+2i))(z-(-1-2i))$ : zeros of order 1</p>` },
    { e: String.raw`<p class="part">iii)</p><p>$g(z)=3z-1$: $g(-1\pm2i)=-4\pm6i\neq0$</p>`, k: T194 },
    { e: String.raw`<p class="part">iv)</p><p>By Thm 19.4.1, $z=-1\pm2i$ are simple poles.</p>`, k: "교재 답과 같다." }]);

  put(15, { q: QP + String.raw`$$f(z)=\frac{1+4i}{(z+2)(z+i)^4}$$`, tags: T, notes: ["#93 ex4"], answer: String.raw`$-2$: simple pole; $-i$: pole of order 4` }, [
    { e: String.raw`<p class="part">i)</p><p>Denominator $(z+2)(z+i)^4$: zero of order 1 at $z=-2$, zero of order 4 at $z=-i$</p>` },
    { e: String.raw`<p class="part">ii)</p><p>$g(z)=1+4i\neq0$ (constant)</p>` },
    { e: String.raw`<p class="part">iii)</p><p>By Thm 19.4.1,</p>`, k: T194 },
    { e: String.raw`<p class="part">iv)</p><p>$z=-2$: simple pole, &nbsp;$z=-i$: pole of order 4.</p>`, k: "노트 #93 ex4 (a)와 같은 방법. 교재 답과 같다." }]);

  put(17, { q: QP + String.raw`$$f(z)=\tan z$$`, tags: [["zeros of cos z", "c-zero"]], notes: ["#93", "#107 ex7"], answer: String.raw`$\frac{(2n+1)\pi}{2}$: simple poles` }, [
    { e: String.raw`<p class="part">i)</p>$$\tan z=\frac{\sin z}{\cos z},\qquad \cos z=0\iff z=\frac{(2n+1)\pi}{2},\ n=0,\pm1,\dots$$`, k: "$\\cos z$의 영점은 실수뿐(노트 17.7)." },
    { e: String.raw`<p class="part">ii)</p><p>$(\cos z)'=-\sin z$, $-\sin\frac{(2n+1)\pi}{2}=\mp1\neq0$ $\Rightarrow$ zeros of order 1</p>`, k: ZDEF },
    { e: String.raw`<p class="part">iii)</p><p>$g(z)=\sin z$: $\sin\frac{(2n+1)\pi}{2}=\pm1\neq0$</p>`, k: T194 },
    { e: String.raw`<p class="part">iv)</p><p>By Thm 19.4.1, $z=\frac{(2n+1)\pi}{2}$ are simple poles.</p>`, k: "교재 답과 같다." }]);

  put(20, { q: QP + String.raw`$$f(z)=\frac{e^z}{z^2}$$`, tags: [["e^z", "c-exp"]], notes: ["#93 ex4"], answer: "0: pole of order 2" }, [
    { e: String.raw`<p class="part">i)</p><p>Denominator $z^2$: zero of order 2 at $z=0$</p>` },
    { e: String.raw`<p class="part">ii)</p><p>$g(z)=e^z$, $g(0)=1\neq0$</p>` },
    { e: String.raw`<p class="part">iii)</p><p>By Thm 19.4.1,</p>`, k: T194 },
    { e: String.raw`<p class="part">iv)</p><p>$z=0$ is a pole of order 2.</p>`, k: "확인: $\\frac{e^z}{z^2}=\\frac{1}{z^2}+\\frac1z+\\frac{1}{2!}+\\cdots$, 마지막 음의 거듭제곱이 $z^{-2}$." }]);

  put(21, { q: QP + String.raw`$$f(z)=\frac{1}{1-e^z}$$`, tags: [["e^z", "c-exp"]], notes: ["#93 ex4"], answer: String.raw`$2n\pi i$: simple poles` }, [
    { e: String.raw`<p class="part">i)</p>$$1-e^z=0\iff e^z=1\iff z=2n\pi i,\quad n=0,\pm1,\dots$$` },
    { e: String.raw`<p class="part">ii)</p><p>$(1-e^z)'=-e^z$, $-e^{2n\pi i}=-1\neq0$ $\Rightarrow$ zeros of order 1</p>`, k: ZDEF },
    { e: String.raw`<p class="part">iii)</p><p>$g(z)=1\neq0$</p>`, k: T194 },
    { e: String.raw`<p class="part">iv)</p><p>By Thm 19.4.1, $z=2n\pi i$ are simple poles.</p>`, k: "교재 답과 같다." }]);
})();
