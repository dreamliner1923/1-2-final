/* HW#4 19.3 Laurent Series: 1, 3, 5, 7, 8, 9, 10, 14, 15, 17, 18, 22, 23, 25 */
(function () {
  var H = EM.hw, put = function (n, o, s) { H.put("19.3", n, o, s); };
  var Q1 = "<p>Expand the given function in a Laurent series valid for the indicated annular domain.</p>";
  var GEO = "geometric series: $|u|<1$이면 $\\frac{1}{1-u}=\\sum_{k=0}^{\\infty}u^k$, $\\frac{1}{1+u}=\\sum_{k=0}^{\\infty}(-1)^ku^k$. 주어진 영역에서 $|u|<1$이 되도록 $u$를 고르는 것이 핵심(노트 #83 'Modify $f$ with powers of …').";
  var T = [["annular domain", "c-ann"]];
  var TP = T.concat([["partial fraction", "c-multi"]]);
  function f(z7) { return String.raw`<p>In Problems ${z7}, expand $f(z)$ in a Laurent series valid for the indicated annular domain.</p>`; }

  put(1, { q: Q1 + String.raw`$$f(z)=\frac{\cos z}{z},\qquad 0<|z|$$`, tags: T.concat([["cos z (Euler)", "c-trig"]]), notes: ["#81 ex1"],
    answer: String.raw`$\frac1z-\frac{z}{2!}+\frac{z^3}{4!}-\frac{z^5}{6!}+\cdots$` }, [
    { e: String.raw`<p class="part">i)</p>$$\cos z=1-\frac{z^2}{2!}+\frac{z^4}{4!}-\frac{z^6}{6!}+\cdots\quad(\forall z)$$`, k: "노트 #77 Maclaurin series ③." },
    { e: String.raw`<p class="part">ii) Divide by $z$ ($z\neq0$)</p>$$\frac{\cos z}{z}=\frac1z-\frac{z}{2!}+\frac{z^3}{4!}-\frac{z^5}{6!}+\cdots$$` },
    { e: String.raw`<p class="part">iii)</p>$$=\sum_{k=0}^{\infty}\frac{(-1)^kz^{2k-1}}{(2k)!}$$` },
    { e: String.raw`<p class="part">iv)</p><p>Valid for $0<|z|$ (Laurent series).</p>`, k: "노트 #81 ex1($\\sin z/z^3$)과 같은 방법. 교재 답과 같다." }]);

  put(3, { q: Q1 + String.raw`$$f(z)=e^{-1/z^2},\qquad 0<|z|$$`, tags: T.concat([["e^z", "c-exp"]]), notes: ["#87 ex6"],
    answer: String.raw`$1-\frac{1}{1!z^2}+\frac{1}{2!z^4}-\frac{1}{3!z^6}+\cdots$` }, [
    { e: String.raw`<p class="part">i)</p>$$e^z=1+z+\frac{z^2}{2!}+\frac{z^3}{3!}+\cdots\quad(\forall z)$$` },
    { e: String.raw`<p class="part">ii) $z\to-\frac{1}{z^2}\ (z\neq0)$</p>$$e^{-1/z^2}=1+\left(-\frac{1}{z^2}\right)+\frac{1}{2!}\left(-\frac{1}{z^2}\right)^2+\frac{1}{3!}\left(-\frac{1}{z^2}\right)^3+\cdots$$`, k: "노트 #87 ex6($e^{3/z}$)과 같은 치환." },
    { e: String.raw`<p class="part">iii)</p>$$=1-\frac{1}{1!\,z^2}+\frac{1}{2!\,z^4}-\frac{1}{3!\,z^6}+\cdots=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,z^{2k}}$$` },
    { e: String.raw`<p class="part">iv)</p><p>Valid for $0<|z|$.</p>`, k: "교재 답과 같다." }]);

  put(5, { q: Q1 + String.raw`$$f(z)=\frac{e^z}{z-1},\qquad 0<|z-1|$$`, tags: T.concat([["e^z", "c-exp"]]), notes: ["#87 ex6"],
    answer: String.raw`$\frac{e}{z-1}+e+\frac{e(z-1)}{2!}+\frac{e(z-1)^2}{3!}+\cdots$` }, [
    { e: String.raw`<p class="part">i) Modify $f$ with powers of $(z-1)$</p>$$e^z=e\cdot e^{z-1}$$`, k: "중심이 1이라 $e^z$를 $(z-1)$의 식으로 바꾼다. $e^{a+b}=e^ae^b$." },
    { e: String.raw`<p class="part">ii)</p>$$e^{z-1}=1+(z-1)+\frac{(z-1)^2}{2!}+\frac{(z-1)^3}{3!}+\cdots\quad(\forall z)$$` },
    { e: String.raw`<p class="part">iii)</p>$$\begin{aligned}\frac{e^z}{z-1}&=\frac{e}{z-1}\left[1+(z-1)+\frac{(z-1)^2}{2!}+\cdots\right]\\&=\frac{e}{z-1}+e+\frac{e(z-1)}{2!}+\frac{e(z-1)^2}{3!}+\cdots\end{aligned}$$` },
    { e: String.raw`<p class="part">iv)</p><p>Valid for $0<|z-1|$.</p>`, k: "교재 답과 같다." }]);

  var Q7 = f("7–12") + String.raw`$$f(z)=\frac{1}{z(z-3)}$$`;
  put(7, { q: Q7 + String.raw`<p>$0<|z|<3$</p>`, tags: T, notes: ["#83 ex2"], answer: String.raw`$-\frac{1}{3z}-\frac{1}{3^2}-\frac{z}{3^3}-\frac{z^2}{3^4}-\cdots$` }, [
    { e: String.raw`<p class="part">i) Modify $f$ with powers of $\frac z3$</p>$$f(z)=\frac{1}{z(z-3)}=-\frac{1}{3z}\cdot\frac{1}{1-\frac z3}$$`, k: "$z-3=-3\\left(1-\\frac z3\\right)$. 영역 $|z|<3$이므로 $u=\\frac z3$이면 $|u|<1$." },
    { e: String.raw`<p class="part">ii)</p>$$=-\frac{1}{3z}\Big[1+\frac z3+\frac{z^2}{3^2}+\cdots\Big]\quad\text{converge for }\left|\frac z3\right|<1\Rightarrow|z|<3$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$=-\frac{1}{3z}-\frac{1}{3^2}-\frac{z}{3^3}-\frac{z^2}{3^4}-\cdots$$` },
    { e: String.raw`<p class="part">iv)</p><p>Converge for $0<|z|<3$.</p>`, k: "교재 답과 같다." }]);

  put(8, { q: Q7 + String.raw`<p>$|z|>3$</p>`, tags: T, notes: ["#83 ex2 (b)"], answer: String.raw`$\frac{1}{z^2}+\frac{3}{z^3}+\frac{3^2}{z^4}+\cdots$` }, [
    { e: String.raw`<p class="part">i) Modify $f$ with powers of $\frac3z$</p>$$f(z)=\frac{1}{z(z-3)}=\frac{1}{z^2}\cdot\frac{1}{1-\frac3z}$$`, k: "$z-3=z\\left(1-\\frac3z\\right)$. $|z|>3$이므로 $\\left|\\frac3z\\right|<1$." },
    { e: String.raw`<p class="part">ii)</p>$$=\frac{1}{z^2}\Big[1+\frac3z+\frac{3^2}{z^2}+\cdots\Big]\quad\text{converge for }\left|\frac3z\right|<1\Rightarrow|z|>3$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$=\frac{1}{z^2}+\frac{3}{z^3}+\frac{3^2}{z^4}+\cdots=\sum_{k=0}^{\infty}\frac{3^k}{z^{k+2}}$$` },
    { e: String.raw`<p class="part">iv)</p><p>Valid for $|z|>3$.</p>` }]);

  put(9, { q: Q7 + String.raw`<p>$0<|z-3|<3$</p>`, tags: T, notes: ["#84 ex2 (c)"], answer: String.raw`$\frac{1}{3(z-3)}-\frac{1}{3^2}+\frac{z-3}{3^3}-\frac{(z-3)^2}{3^4}+\cdots$` }, [
    { e: String.raw`<p class="part">i) Modify $f$ with powers of $\frac{z-3}{3}$</p>$$f(z)=\frac{1}{z-3}\cdot\frac{1}{3+(z-3)}=\frac{1}{3(z-3)}\cdot\frac{1}{1+\frac{z-3}{3}}$$`, k: "$z=3+(z-3)$. 중심 3, 바깥 반지름 3." },
    { e: String.raw`<p class="part">ii)</p>$$=\frac{1}{3(z-3)}\Big[1-\frac{z-3}{3}+\frac{(z-3)^2}{3^2}-\cdots\Big]\quad\text{converge for }|z-3|<3$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$=\frac{1}{3(z-3)}-\frac{1}{3^2}+\frac{z-3}{3^3}-\frac{(z-3)^2}{3^4}+\cdots$$` },
    { e: String.raw`<p class="part">iv)</p><p>Converge for $0<|z-3|<3$.</p>`, k: "교재 답과 같다." }]);

  put(10, { q: Q7 + String.raw`<p>$|z-3|>3$</p>`, tags: T, notes: ["#84 ex2 (d)"], answer: String.raw`$\frac{1}{(z-3)^2}-\frac{3}{(z-3)^3}+\frac{3^2}{(z-3)^4}-\cdots$` }, [
    { e: String.raw`<p class="part">i) Modify $f$ with powers of $\frac{3}{z-3}$</p>$$f(z)=\frac{1}{z-3}\cdot\frac{1}{(z-3)+3}=\frac{1}{(z-3)^2}\cdot\frac{1}{1+\frac{3}{z-3}}$$`, k: "$|z-3|>3$이므로 $\\left|\\frac{3}{z-3}\\right|<1$." },
    { e: String.raw`<p class="part">ii)</p>$$=\frac{1}{(z-3)^2}\Big[1-\frac{3}{z-3}+\frac{3^2}{(z-3)^2}-\cdots\Big]\quad\text{converge for }|z-3|>3$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$=\frac{1}{(z-3)^2}-\frac{3}{(z-3)^3}+\frac{3^2}{(z-3)^4}-\cdots=\sum_{k=0}^{\infty}\frac{(-1)^k3^k}{(z-3)^{k+2}}$$` },
    { e: String.raw`<p class="part">iv)</p><p>Valid for $|z-3|>3$.</p>` }]);

  var Q13 = f("13–16") + String.raw`$$f(z)=\frac{1}{(z-1)(z-2)}$$`;
  put(14, { q: Q13 + String.raw`<p>$|z|>2$</p>`, tags: TP, notes: ["#86 ex5"], answer: String.raw`$\frac{1}{z^2}+\frac{3}{z^3}+\frac{7}{z^4}+\cdots=\sum_{k=1}^{\infty}\frac{2^k-1}{z^{k+1}}$` }, [
    { e: String.raw`<p class="part">i) Partial fractions</p>$$f(z)=\frac{1}{z-2}-\frac{1}{z-1}$$`, k: "$\\frac{1}{(z-1)(z-2)}=\\frac{A}{z-1}+\\frac{B}{z-2}$, $A=\\frac{1}{1-2}=-1$, $B=\\frac{1}{2-1}=1$." },
    { e: String.raw`<p class="part">ii) Modify with powers of $\frac1z$</p>$$\frac{1}{z-2}=\frac1z\cdot\frac{1}{1-\frac2z}=\sum_{k=0}^{\infty}\frac{2^k}{z^{k+1}}\ \ (|z|>2)$$$$\frac{1}{z-1}=\frac1z\cdot\frac{1}{1-\frac1z}=\sum_{k=0}^{\infty}\frac{1}{z^{k+1}}\ \ (|z|>1)$$`, k: GEO + " 두 급수 모두 $|z|>2$에서 수렴." },
    { e: String.raw`<p class="part">iii)</p>$$f(z)=\sum_{k=0}^{\infty}\frac{2^k-1}{z^{k+1}}=\frac{1}{z^2}+\frac{3}{z^3}+\frac{7}{z^4}+\cdots$$`, k: "$k=0$ 항은 $2^0-1=0$이라 사라진다." },
    { e: String.raw`<p class="part">iv)</p><p>Valid for $|z|>2$.</p>` }]);

  put(15, { q: Q13 + String.raw`<p>$0<|z-1|<1$</p>`, tags: T, notes: ["#84 ex2 (c)"], answer: String.raw`$-\frac{1}{z-1}-1-(z-1)-(z-1)^2-\cdots$` }, [
    { e: String.raw`<p class="part">i) Modify $f$ with powers of $(z-1)$</p>$$f(z)=\frac{1}{z-1}\cdot\frac{1}{(z-1)-1}=-\frac{1}{z-1}\cdot\frac{1}{1-(z-1)}$$`, k: "$z-2=(z-1)-1$." },
    { e: String.raw`<p class="part">ii)</p>$$=-\frac{1}{z-1}\Big[1+(z-1)+(z-1)^2+\cdots\Big]\quad\text{converge for }|z-1|<1$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$=-\frac{1}{z-1}-1-(z-1)-(z-1)^2-\cdots$$` },
    { e: String.raw`<p class="part">iv)</p><p>Converge for $0<|z-1|<1$.</p>`, k: "교재 답과 같다." }]);

  var Q17 = f("17–20") + String.raw`$$f(z)=\frac{z}{(z+1)(z-2)}$$`;
  var PF17 = { e: String.raw`<p class="part">i) Partial fractions</p>$$f(z)=\frac{1}{3(z+1)}+\frac{2}{3(z-2)}$$`, k: "$A=\\frac{-1}{-1-2}=\\frac13$ ($z=-1$), $B=\\frac{2}{2+1}=\\frac23$ ($z=2$). 중심이 $-1$이라 $\\frac{1}{3(z+1)}$은 이미 $(z+1)$의 거듭제곱이고, $\\frac{1}{z-2}$만 전개하면 된다." };
  put(17, { q: Q17 + String.raw`<p>$0<|z+1|<3$</p>`, tags: TP, notes: ["#86 ex5"], answer: String.raw`$\frac{1}{3(z+1)}-\frac{2}{3^2}-\frac{2(z+1)}{3^3}-\frac{2(z+1)^2}{3^4}-\cdots$` }, [
    PF17,
    { e: String.raw`<p class="part">ii) Modify with powers of $\frac{z+1}{3}$</p>$$\frac{1}{z-2}=\frac{1}{(z+1)-3}=-\frac13\cdot\frac{1}{1-\frac{z+1}{3}}=-\frac13\sum_{k=0}^{\infty}\frac{(z+1)^k}{3^k},\quad|z+1|<3$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$\begin{aligned}f(z)&=\frac{1}{3(z+1)}-\frac29\sum_{k=0}^{\infty}\frac{(z+1)^k}{3^k}\\&=\frac{1}{3(z+1)}-\frac{2}{3^2}-\frac{2(z+1)}{3^3}-\frac{2(z+1)^2}{3^4}-\cdots\end{aligned}$$` },
    { e: String.raw`<p class="part">iv)</p><p>Converge for $0<|z+1|<3$.</p>`, k: "교재 답과 같다." }]);

  put(18, { q: Q17 + String.raw`<p>$|z+1|>3$</p>`, tags: TP, notes: ["#86 ex5"], answer: String.raw`$\frac{1}{z+1}+\frac{2}{(z+1)^2}+\frac{6}{(z+1)^3}+\frac{18}{(z+1)^4}+\cdots$` }, [
    PF17,
    { e: String.raw`<p class="part">ii) Modify with powers of $\frac{3}{z+1}$</p>$$\frac{1}{z-2}=\frac{1}{(z+1)-3}=\frac{1}{z+1}\cdot\frac{1}{1-\frac{3}{z+1}}=\sum_{k=0}^{\infty}\frac{3^k}{(z+1)^{k+1}},\quad|z+1|>3$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$\begin{aligned}f(z)&=\frac{1}{3(z+1)}+\frac23\sum_{k=0}^{\infty}\frac{3^k}{(z+1)^{k+1}}\\&=\frac{1}{z+1}+\frac{2}{(z+1)^2}+\frac{6}{(z+1)^3}+\frac{18}{(z+1)^4}+\cdots\end{aligned}$$`, k: "$k=0$ 항 $\\frac{2}{3(z+1)}$이 $\\frac{1}{3(z+1)}$과 합쳐져 $\\frac{1}{z+1}$. $k\\ge1$이면 계수 $\\frac23\\cdot3^k=2\\cdot3^{k-1}$." },
    { e: String.raw`<p class="part">iv)</p><p>Valid for $|z+1|>3$.</p>` }]);

  put(22, { q: f("21–22") + String.raw`$$f(z)=\frac{1}{z(1-z)^2}$$<p>$|z|>1$</p>`, tags: T, notes: ["#77 ex1 (differentiation)"], answer: String.raw`$\frac{1}{z^3}+\frac{2}{z^4}+\frac{3}{z^5}+\cdots$` }, [
    { e: String.raw`<p class="part">i) Modify $f$ with powers of $\frac1z$</p>$$(1-z)^2=z^2\left(1-\frac1z\right)^2\ \Rightarrow\ f(z)=\frac{1}{z^3}\cdot\frac{1}{\left(1-\frac1z\right)^2}$$`, k: "$(1-z)^2=(z-1)^2$. $|z|>1$이므로 $\\left|\\frac1z\\right|<1$." },
    { e: String.raw`<p class="part">ii)</p>$$\frac{1}{(1-u)^2}=1+2u+3u^2+\cdots=\sum_{k=0}^{\infty}(k+1)u^k,\quad|u|<1$$`, k: "노트 #77 ex1: $\\frac{1}{1-u}=\\sum u^k$를 양변 미분한 결과(Thm 19.2.3)." },
    { e: String.raw`<p class="part">iii) $u=\frac1z$</p>$$f(z)=\frac{1}{z^3}\Big[1+\frac2z+\frac{3}{z^2}+\cdots\Big]=\frac{1}{z^3}+\frac{2}{z^4}+\frac{3}{z^5}+\cdots=\sum_{k=0}^{\infty}\frac{k+1}{z^{k+3}}$$` },
    { e: String.raw`<p class="part">iv)</p><p>Valid for $|z|>1$.</p>` }]);

  put(23, { q: f("23–24") + String.raw`$$f(z)=\frac{1}{(z-2)(z-1)^3}$$<p>$0<|z-2|<1$</p>`, tags: T, notes: ["#77 ex1 (differentiation)"],
    answer: String.raw`$\frac{1}{z-2}-3+6(z-2)-10(z-2)^2+\cdots$` }, [
    { e: String.raw`<p class="part">i) Modify $f$ with powers of $(z-2)$</p>$$z-1=1+(z-2)\ \Rightarrow\ f(z)=\frac{1}{z-2}\cdot\frac{1}{\big(1+(z-2)\big)^3}$$` },
    { e: String.raw`<p class="part">ii)</p>$$\frac{1}{1+u}=\sum_{k=0}^{\infty}(-1)^ku^k\ \xrightarrow{\ \frac{d^2}{du^2}\ }\ \frac{2}{(1+u)^3}=\sum_{k=2}^{\infty}(-1)^kk(k-1)u^{k-2}$$$$\Rightarrow\ \frac{1}{(1+u)^3}=1-3u+6u^2-10u^3+\cdots,\quad|u|<1$$`,
      k: "geometric series를 두 번 미분(Thm 19.2.3, 반지름 그대로). $k=2,3,4,5$ 항: $\\frac{2}{2}=1$, $-\\frac{6}{2}u=-3u$, $\\frac{12}{2}u^2=6u^2$, $-\\frac{20}{2}u^3=-10u^3$." },
    { e: String.raw`<p class="part">iii) $u=z-2$</p>$$\begin{aligned}f(z)&=\frac{1}{z-2}\Big[1-3(z-2)+6(z-2)^2-10(z-2)^3+\cdots\Big]\\&=\frac{1}{z-2}-3+6(z-2)-10(z-2)^2+\cdots\end{aligned}$$` },
    { e: String.raw`<p class="part">iv)</p><p>Converge for $0<|z-2|<1$.</p>`, k: "교재 답과 같다." }]);

  put(25, { q: f("25–26") + String.raw`$$f(z)=\frac{7z-3}{z(z-1)}$$<p>$0<|z|<1$</p>`, tags: TP, notes: ["#85 ex4", "#86 ex5"], answer: String.raw`$\frac3z-4-4z-4z^2-\cdots$` }, [
    { e: String.raw`<p class="part">i) Partial fractions</p>$$f(z)=\frac3z+\frac{4}{z-1}$$`, k: "$A=\\frac{-3}{-1}=3$ ($z=0$), $B=\\frac{7-3}{1}=4$ ($z=1$)." },
    { e: String.raw`<p class="part">ii) Modify with powers of $z$</p>$$\frac{4}{z-1}=-\frac{4}{1-z}=-4\Big[1+z+z^2+\cdots\Big]\quad\text{converge for }|z|<1$$`, k: GEO },
    { e: String.raw`<p class="part">iii)</p>$$f(z)=\frac3z-4-4z-4z^2-\cdots$$` },
    { e: String.raw`<p class="part">iv)</p><p>Converge for $0<|z|<1$.</p>`, k: "교재 답과 같다." }]);
})();
