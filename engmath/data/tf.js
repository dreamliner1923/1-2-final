/* 공업수학 기말 T/F
 * 범위: 강의노트 #61~#134. 문장은 시험처럼 영어, 해설은 한국어 + 노트 용어.
 * a: 정답(true/false), why: 이유(노트에 나온 정리·방법만), note: 강의노트 쪽수 */
window.EM = window.EM || {};
EM.tf = [
  {
    id: "18.4-1", sec: "18.4", note: "#61",
    s: String.raw`If $f$ is analytic in a simply connected domain $D$ and $C$ is a simple closed contour lying entirely within $D$, then $\displaystyle\oint_C\frac{f(z)}{z-z_0}\,dz=2\pi i\,f(z_0)$ for <b>every</b> point $z_0$ in $D$ not on $C$.`,
    a: false,
    why: String.raw`Thm 18.4.1 (Cauchy's Integral Formula)은 $z_0$가 $C$ <b>안(within $C$)</b>에 있고 $C$를 positive direction(반시계)으로 돌 때만 성립한다. $z_0$가 $C$ 밖이면 $\dfrac{f(z)}{z-z_0}$가 within and on $C$에서 analytic이므로 Cauchy–Goursat Thm (Thm 18.2.1)에 의해 적분은 $0$이다. 따라서 $f(z_0)\neq 0$인 바깥 점 $z_0$에서는 $0\neq 2\pi i\,f(z_0)$ 이므로 "every point"는 거짓.`
  }
];
