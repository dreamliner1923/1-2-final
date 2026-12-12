/* 미분적분학(2) 기말 데이터 — Claude Code가 강의 슬라이드 ch14·ch15와 문제모음(05_13 ch.14&15 v0.99)을 바탕으로 작성.
 * 해설은 모두 직접 풀이. 생성: tools/gen.py (repo 밖) */
window.C2 = {
"secs": [
{
"id": "14.1",
"t": "직사각형 영역 위의 이중적분",
"cards": [
"c1411",
"c1412",
"c1413",
"c1414"
]
},
{
"id": "14.2",
"t": "일반 영역 위의 이중적분",
"cards": [
"c1421",
"c1422",
"c1423"
]
},
{
"id": "14.3",
"t": "극좌표에서의 이중적분",
"cards": [
"c1431",
"c1432",
"c1433"
]
},
{
"id": "14.4",
"t": "이중적분의 응용",
"cards": [
"c1441",
"c1442",
"c1443",
"c1444"
]
},
{
"id": "14.5",
"t": "곡면넓이",
"cards": [
"c1451"
]
},
{
"id": "14.6",
"t": "삼중적분",
"cards": [
"c1461",
"c1462",
"c1463",
"c1464"
]
},
{
"id": "14.7",
"t": "원기둥좌표에서의 삼중적분",
"cards": [
"c1471",
"c1472"
]
},
{
"id": "14.8",
"t": "구면좌표에서의 삼중적분",
"cards": [
"c1481",
"c1482"
]
},
{
"id": "14.9",
"t": "다중적분의 변수변환",
"cards": [
"c1491",
"c1492",
"c1493"
]
},
{
"id": "15.1",
"t": "벡터장",
"cards": [
"c1511",
"c1512"
]
},
{
"id": "15.2",
"t": "선적분",
"cards": [
"c1521",
"c1522",
"c1523"
]
},
{
"id": "15.3",
"t": "선적분의 기본정리",
"cards": [
"c1531",
"c1532",
"c1533"
]
},
{
"id": "15.4",
"t": "그린 정리",
"cards": [
"c1541",
"c1542",
"c1543"
]
},
{
"id": "15.5",
"t": "회전과 발산",
"cards": [
"c1551",
"c1552",
"c1553"
]
},
{
"id": "15.6",
"t": "매개곡면과 넓이",
"cards": [
"c1561",
"c1562"
]
},
{
"id": "15.7",
"t": "면적분",
"cards": [
"c1571",
"c1572",
"c1573"
]
},
{
"id": "15.8",
"t": "스토크스 정리",
"cards": [
"c1581",
"c1582"
]
},
{
"id": "15.9",
"t": "발산정리",
"cards": [
"c1591",
"c1592"
]
},
{
"id": "15.10",
"t": "요약",
"cards": [
"c15a0"
]
}
],
"cards": {
"c1411": {
"sec": "14.1",
"t": "리만합과 이중적분의 정의",
"imgs": [
[
"14-003",
760,
389,
"1변수 리만합(복습): 직사각형 넓이의 합"
],
[
"14-004",
729,
602,
"곡면 $z=f(x,y)$ 아래, 직사각형 R 위의 입체"
],
[
"14-004b",
760,
530,
"R 을 나눈 작은 직사각형마다 기둥을 세움"
],
[
"14-004a",
760,
557,
"작은 직사각형 위 기둥들로 부피를 어림"
]
],
"body": "<p>$R=[a,b]\\times[c,d]$ 를 $m\\times n$ 개의 작은 직사각형 $R_{ij}$ (넓이 $\\Delta A=\\Delta x\\,\\Delta y$)로 나누고 각 $R_{ij}$ 에서 표본점 $(x_{ij}^*,y_{ij}^*)$ 을 고른다.</p>\n<div class=\"key\">$$\\iint_R f(x,y)\\,dA=\\lim_{m,n\\to\\infty}\\sum_{i=1}^{m}\\sum_{j=1}^{n}f(x_{ij}^*,y_{ij}^*)\\,\\Delta A$$</div>\n<ul><li>극한이 존재하면 $f$ 는 $R$ 에서 <b>적분가능</b>. 연속함수는 적분가능. 또 $f$ 가 유계이고 불연속점이 유한 개의 매끄러운 곡선 위에만 있어도 적분가능.</li>\n<li>$f\\ge0$ 이면 $\\iint_R f\\,dA$ = 곡면 $z=f(x,y)$ 아래, $R$ 위 입체의 <b>부피</b>.</li>\n<li>표본점: 오른쪽 위 꼭짓점, 왼쪽 아래, 중점 등 무엇이든 극한은 같다.</li></ul>",
"rep": "e1411a",
"probs": [],
"ex": [
"e1411a"
]
},
"c1412": {
"sec": "14.1",
"t": "중점법칙과 수치 어림",
"imgs": [],
"body": "<p>표본점을 각 $R_{ij}$ 의 중점 $(\\bar x_i,\\bar y_j)$ 로 잡은 리만합.</p>\n<div class=\"key\">$$\\iint_R f\\,dA\\approx\\sum_{i=1}^{m}\\sum_{j=1}^{n}f(\\bar x_i,\\bar y_j)\\,\\Delta A$$</div>\n<p class=\"say\">예제 3: $m=n=2$ 이면 $-11.875$, 작은 직사각형 1024개이면 $-11.9995$, 참값은 $-12$.</p>",
"rep": "e1412a",
"probs": [],
"ex": [
"e1412a"
]
},
"c1413": {
"sec": "14.1",
"t": "반복적분과 푸비니 정리",
"imgs": [
[
"14-015a",
664,
472,
"단면적 $A(x)$ 를 적분해 부피를 얻는 그림"
],
[
"14-015b",
637,
452,
"$y$ 로 잘라 단면적 $A(y)$ 를 적분해도 같은 부피"
]
],
"body": "<div class=\"key\">$$\\iint_R f\\,dA=\\int_a^b\\!\\int_c^d f(x,y)\\,dy\\,dx=\\int_c^d\\!\\int_a^b f(x,y)\\,dx\\,dy$$</div>\n<ul><li><b>푸비니 정리</b>: $f$ 가 $R=[a,b]\\times[c,d]$ 에서 연속이면 위 식이 성립한다. $f$ 가 유계이고 불연속점이 유한 개의 매끄러운 곡선 위에만 있으며 반복적분이 존재해도 성립한다.</li>\n<li>안쪽 적분을 먼저: $\\int_c^d f(x,y)\\,dy$ 는 $x$ 를 상수로 보고 $y$ 로 적분 → $x$ 의 함수 $A(x)$ (단면적).</li>\n<li>순서는 자유. 계산이 쉬운 쪽을 고른다(예제 6).</li></ul>",
"rep": "30",
"probs": [
30
],
"ex": [
"e1413a",
"e1413b"
]
},
"c1414": {
"sec": "14.1",
"t": "분리형 함수와 성질",
"imgs": [
[
"14-020",
625,
496,
"평균값: 물을 채워 평평하게 했을 때의 높이"
]
],
"body": "<div class=\"key\">$$\\iint_R g(x)h(y)\\,dA=\\int_a^b g(x)\\,dx\\int_c^d h(y)\\,dy\\qquad(R=[a,b]\\times[c,d])$$</div>\n<ul><li>선형성: $\\iint(f+g)=\\iint f+\\iint g,\\ \\iint cf=c\\iint f$</li>\n<li>단조성: $f\\ge g\\Rightarrow\\iint_R f\\ge\\iint_R g$</li>\n<li>평균값: $f_{\\text{ave}}=\\dfrac{1}{A(R)}\\iint_R f\\,dA$</li></ul>",
"rep": "e1414a",
"probs": [],
"ex": [
"e1414a"
]
},
"c1421": {
"sec": "14.2",
"t": "Type I · Type II 영역",
"imgs": [
[
"14-022a",
742,
502,
"일반 영역 D 를 직사각형 R 로 감싸고 밖에서는 F=0"
],
[
"14-023",
660,
490,
"Type I 영역"
],
[
"14-024",
612,
512,
"Type I: $x$ 를 고정하고 $g_1(x)$ 부터 $g_2(x)$ 까지"
],
[
"14-025",
582,
381,
"Type II: $y$ 를 고정하고 $h_1(y)$ 부터 $h_2(y)$ 까지"
],
[
"14-026",
568,
532,
"예제 1의 영역"
],
[
"14-027a",
564,
602,
"예제 2: 영역 D 를 Type I 로 (y=x² 부터 y=2x 까지)"
],
[
"14-027",
550,
602,
"예제 2: 같은 D 를 Type II 로 (x=y/2 부터 x=√y 까지)"
],
[
"14-028",
760,
555,
"예제 3: Type II 로 보면 한 번에"
],
[
"14-028a",
760,
490,
"예제 3: Type I 로 보면 x=−1 에서 아래 경계가 바뀜"
],
[
"14-029",
640,
754,
"예제 4: 평면 x+2y+z=2, x=2y, x=0, z=0 으로 둘러싸인 사면체"
],
[
"14-029a",
760,
577,
"예제 4: 사면체의 밑면 D (부피 = ∬(2−x−2y)dA)"
]
],
"body": "<p>$D$ 를 감싸는 직사각형 $R$ 에서 $F=f$ ($D$ 안), $F=0$ ($D$ 밖)으로 두고 $\\iint_D f=\\iint_R F$ 로 정의.</p>\n<div class=\"key\">$$\\text{Type I: } D=\\{a\\le x\\le b,\\ g_1(x)\\le y\\le g_2(x)\\}\\ \\Rightarrow\\ \\iint_D f\\,dA=\\int_a^b\\!\\int_{g_1(x)}^{g_2(x)}f\\,dy\\,dx$$\n$$\\text{Type II: } D=\\{c\\le y\\le d,\\ h_1(y)\\le x\\le h_2(y)\\}\\ \\Rightarrow\\ \\iint_D f\\,dA=\\int_c^d\\!\\int_{h_1(y)}^{h_2(y)}f\\,dx\\,dy$$</div>\n<ul><li>순서: <b>그림 → 교점 → 바깥 변수의 상수 범위 → 안쪽 변수의 함수 범위</b>.</li>\n<li>바깥 적분의 한계는 반드시 상수, 안쪽 한계는 바깥 변수의 함수.</li>\n<li>한 Type 으로 보면 경계식이 중간에 바뀌는 경우 → 다른 Type 이 한 번에 된다(예제 3).</li></ul>",
"rep": "10",
"probs": [
10
],
"ex": [
"e1421a",
"e1421b"
]
},
"c1422": {
"sec": "14.2",
"t": "적분 순서 바꾸기",
"imgs": [
[
"14-030",
760,
314,
"예제 5: 같은 영역을 Type I / Type II 로"
]
],
"body": "<p>안쪽 적분이 초등함수로 안 될 때($e^{-x^2},\\ \\sin(y^2),\\ \\frac{\\sin y}{y},\\ \\sqrt{1+x^5}$ …) 순서를 바꾼다.</p>\n<ol><li>주어진 한계로 영역을 부등식으로 쓰고 그린다.</li>\n<li>다른 변수를 바깥으로: 그 변수의 전체 범위(상수)를 읽는다.</li>\n<li>바깥 값을 고정한 가로/세로 선분이 영역에 들어갔다 나오는 경계가 안쪽 한계.</li></ol>\n<p class=\"warn\">새 순서의 안쪽 적분이 적분함수의 '나쁜' 변수를 없애도록 하는 것이 목적이다. 예: $\\int\\!\\int_x^1\\sin(y^2)dy\\,dx\\to\\int y\\sin(y^2)dy$.</p>",
"rep": "54",
"probs": [
54,
2,
7,
14,
22,
31,
37,
43,
49
],
"ex": [
"e1422a"
]
},
"c1423": {
"sec": "14.2",
"t": "이중적분의 성질",
"imgs": [
[
"14-031",
710,
428,
"영역을 겹치지 않게 나누어 더하기"
],
[
"14-031a",
760,
310,
"(a) Type I 도 II 도 아닌 D, (b) 둘로 나누면 $D_1$ 은 Type I, $D_2$ 는 Type II"
],
[
"14-032",
617,
416,
"$\\iint_D 1\\,dA=A(D)$: 높이 1 인 기둥의 부피"
]
],
"body": "<div class=\"key\">$$D=D_1\\cup D_2\\ (\\text{겹침은 경계뿐})\\ \\Rightarrow\\ \\iint_D f=\\iint_{D_1}f+\\iint_{D_2}f$$</div>\n<ul><li>$\\iint_D 1\\,dA=A(D)$ (넓이)</li>\n<li>$m\\le f\\le M\\Rightarrow mA(D)\\le\\iint_D f\\le MA(D)$</li>\n<li>대칭: 영역이 $y$축 대칭이고 $f$ 가 $x$ 에 대해 홀함수 → 적분 $0$. (그린·발산정리 문제에서도 자주 씀)</li>\n<li>구간별 정의 함수($\\max,\\ |x-y|$ 등)는 경계선 $x=y$ 등으로 영역을 나눈다.</li></ul>",
"rep": "36",
"probs": [
36
],
"ex": []
},
"c1431": {
"sec": "14.3",
"t": "극좌표 변환 $dA=r\\,dr\\,d\\theta$",
"imgs": [
[
"14-034a",
654,
464,
"극좌표와 직교좌표의 관계"
],
[
"14-034",
760,
229,
"원·고리 영역은 극좌표로"
],
[
"14-035",
760,
766,
"극직사각형"
],
[
"14-035a",
760,
673,
"극직사각형을 작은 조각 $R_{ij}$ 로 분할"
],
[
"14-036",
760,
541,
"$dA\\approx(dr)(r\\,d\\theta)$"
],
[
"14-037",
720,
444,
"예제 1: 위쪽 반고리 영역"
]
],
"body": "<div class=\"key\">$$x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad x^2+y^2=r^2$$\n$$\\iint_R f(x,y)\\,dA=\\int_\\alpha^\\beta\\!\\int_a^b f(r\\cos\\theta,r\\sin\\theta)\\,r\\,dr\\,d\\theta\\qquad(R:\\ a\\le r\\le b,\\ \\alpha\\le\\theta\\le\\beta)$$</div>\n<ul><li><b>$r$ 을 빠뜨리지 말 것.</b> 작은 극직사각형 넓이 $\\approx r\\,\\Delta r\\,\\Delta\\theta$ 이기 때문.</li>\n<li>신호: 원·고리·부채꼴 영역, 적분함수에 $x^2+y^2$.</li>\n<li>가우스 적분: $\\int_{-\\infty}^{\\infty}e^{-x^2}dx=\\sqrt\\pi$ (제곱해서 극좌표로).</li></ul>",
"rep": "33",
"probs": [
33,
3,
8,
15,
44
],
"ex": [
"e1431a",
"e1431b"
]
},
"c1432": {
"sec": "14.3",
"t": "일반 극영역과 넓이",
"imgs": [
[
"14-040",
596,
482,
"$D=\\{\\alpha\\le\\theta\\le\\beta,\\ h_1(\\theta)\\le r\\le h_2(\\theta)\\}$"
],
[
"14-041",
672,
612,
"예제 4: 장미곡선의 꽃잎 하나"
]
],
"body": "<div class=\"key\">$$\\iint_D f\\,dA=\\int_\\alpha^\\beta\\!\\int_{h_1(\\theta)}^{h_2(\\theta)}f(r\\cos\\theta,r\\sin\\theta)\\,r\\,dr\\,d\\theta,\\qquad A(D)=\\int_\\alpha^\\beta\\tfrac12\\big[h_2^2-h_1^2\\big]d\\theta$$</div>\n<ul><li>자주 나오는 경계: $x^2+y^2=2ax\\Leftrightarrow r=2a\\cos\\theta$, $\\ x^2+y^2=2ay\\Leftrightarrow r=2a\\sin\\theta$, $\\ x=c\\Leftrightarrow r=c\\sec\\theta$.</li>\n<li>$\\theta$ 범위는 $r\\ge0$ 이 되는 곳으로. 경계식이 바뀌는 각도에서 적분을 나눈다(문제 41).</li></ul>",
"rep": "41",
"probs": [
41,
24,
52
],
"ex": []
},
"c1433": {
"sec": "14.3",
"t": "극좌표로 부피 구하기",
"imgs": [
[
"14-042",
730,
642,
"예제 5: 포물면 아래, 원기둥 $(x-1)^2+y^2=1$ 안쪽 입체"
],
[
"14-042a",
672,
646,
"예제 5: 밑면 D ($r=2\\cos\\theta$)"
]
],
"body": "<div class=\"key\">$$V=\\iint_D(\\text{위 곡면}-\\text{아래 곡면})\\,dA=\\int\\!\\!\\int(z_{\\text{top}}-z_{\\text{bot}})\\,r\\,dr\\,d\\theta$$</div>\n<ul><li>두 곡면의 교선을 $xy$평면에 투영한 곡선이 $D$ 의 경계.</li>\n<li>위아래·좌우 대칭이면 일부만 계산해 배수. 단, $\\cos^3\\theta$ 처럼 부호가 바뀌는 식은 대칭 구간으로 잘라서 계산(문제 34).</li></ul>",
"rep": "34",
"probs": [
34,
19,
32,
56
],
"ex": [
"e1433a",
"e1433b"
]
},
"c1441": {
"sec": "14.4",
"t": "밀도와 질량·전하",
"imgs": [
[
"14-044",
760,
705,
"얇은 판(lamina)과 밀도 함수"
]
],
"body": "<div class=\"key\">$$m=\\iint_D\\rho(x,y)\\,dA,\\qquad Q=\\iint_D\\sigma(x,y)\\,dA$$</div>",
"rep": "e1441a",
"probs": [],
"ex": [
"e1441a"
]
},
"c1442": {
"sec": "14.4",
"t": "모멘트와 질량중심",
"imgs": [
[
"14-048",
328,
406,
"질량중심에서 판이 균형을 이룸"
]
],
"body": "<p class=\"warn\">교수님 코멘트(사용자 전달): 질량중심 쪽은 시험에 안 낸다고 함. 정의만 정리.</p>\n<div class=\"key\">$$M_x=\\iint_D y\\rho\\,dA,\\quad M_y=\\iint_D x\\rho\\,dA,\\qquad(\\bar x,\\bar y)=\\Big(\\frac{M_y}{m},\\frac{M_x}{m}\\Big)$$</div>",
"probs": [],
"ex": []
},
"c1443": {
"sec": "14.4",
"t": "관성모멘트",
"imgs": [],
"body": "<div class=\"key\">$$I_x=\\iint_D y^2\\rho\\,dA,\\quad I_y=\\iint_D x^2\\rho\\,dA,\\quad I_0=\\iint_D(x^2+y^2)\\rho\\,dA=I_x+I_y$$</div>",
"rep": "e1443a",
"probs": [],
"ex": [
"e1443a"
]
},
"c1444": {
"sec": "14.4",
"t": "확률(결합밀도함수)",
"imgs": [
[
"14-054",
688,
564,
"결합밀도함수 아래 부피 = 확률"
]
],
"body": "<div class=\"key\">$$f\\ge0,\\quad\\iint_{\\mathbb R^2}f\\,dA=1,\\qquad P\\big((X,Y)\\in D\\big)=\\iint_D f(x,y)\\,dA$$</div>\n<p>기댓값: $\\mu_1=\\iint x f\\,dA,\\ \\mu_2=\\iint y f\\,dA$.</p>",
"rep": "e1444a",
"probs": [],
"ex": [
"e1444a"
]
},
"c1451": {
"sec": "14.5",
"t": "곡면 $z=f(x,y)$ 의 넓이",
"imgs": [
[
"14-060",
688,
696,
"작은 곡면 조각을 접평면 조각으로 근사"
],
[
"14-061",
754,
674,
"접평면 조각은 평행사변형"
],
[
"14-063",
548,
436,
"예제 1: 삼각형 영역 T"
]
],
"body": "<div class=\"key\">$$A(S)=\\iint_D\\sqrt{1+f_x^2+f_y^2}\\,dA$$</div>\n<ul><li>조건: $f_x,\\ f_y$ 가 연속, $(x,y)\\in D$.</li>\n<li>유도: 접평면 조각 = $\\mathbf a=\\langle\\Delta x,0,f_x\\Delta x\\rangle,\\ \\mathbf b=\\langle0,\\Delta y,f_y\\Delta y\\rangle$ 가 이루는 평행사변형, 넓이 $|\\mathbf a\\times\\mathbf b|=\\sqrt{f_x^2+f_y^2+1}\\,\\Delta A$.</li>\n<li>평면 $ax+by+cz=d$: $\\sqrt{1+f_x^2+f_y^2}$ 는 상수 → 넓이 = 상수 × 밑면 넓이.</li>\n<li>원뿔면 $z=k\\sqrt{x^2+y^2}$: $\\sqrt{1+k^2}$ (상수). 포물면 $z=x^2+y^2$: $\\sqrt{1+4r^2}$.</li>\n<li>15.6 의 매개곡면 넓이 $\\iint|\\mathbf r_u\\times\\mathbf r_v|\\,dA$ 의 특수한 경우.</li></ul>",
"rep": "39",
"probs": [
39,
5,
12,
21,
27
],
"ex": [
"e1451a",
"e1451b"
]
},
"c1461": {
"sec": "14.6",
"t": "직육면체 위 삼중적분(푸비니)",
"imgs": [
[
"14-067",
496,
305,
"직육면체 B"
],
[
"14-067a",
564,
608,
"직육면체 B 의 분할"
]
],
"body": "<div class=\"key\">$$\\iiint_B f\\,dV=\\int_r^s\\!\\int_c^d\\!\\int_a^b f(x,y,z)\\,dx\\,dy\\,dz\\qquad(B=[a,b]\\times[c,d]\\times[r,s])$$</div>\n<p>연속이면 6가지 순서 모두 같은 값. 계산이 쉬운 순서를 고른다.</p>",
"rep": "55",
"probs": [
55
],
"ex": [
"e1461a"
]
},
"c1462": {
"sec": "14.6",
"t": "일반 영역: 형태 1·2·3",
"imgs": [
[
"14-073",
760,
556,
"형태 1: $u_1(x,y)\\le z\\le u_2(x,y)$"
],
[
"14-074",
591,
464,
"형태 1, 밑면 D 가 Type I"
],
[
"14-074b",
521,
452,
"형태 1, 밑면 D 가 Type II"
],
[
"14-075",
760,
758,
"예제 2의 영역"
],
[
"14-075a",
760,
751,
"예제 2의 투영 D"
],
[
"14-076",
760,
210,
"예제 2: $z\\to y\\to x$ 순서로 쓸어가는 모습"
],
[
"14-077",
746,
648,
"형태 2: $x$ 가 안쪽"
],
[
"14-078",
760,
594,
"형태 3: $y$ 가 안쪽"
],
[
"14-079",
760,
513,
"예제 3: $y=x^2+z^2$ 과 $y=4$ (= 문제 51)"
]
],
"body": "<div class=\"key\">$$\\text{형태 1: }E=\\{(x,y)\\in D,\\ u_1(x,y)\\le z\\le u_2(x,y)\\}\\Rightarrow\\iiint_E f\\,dV=\\iint_D\\Big[\\int_{u_1}^{u_2}f\\,dz\\Big]dA$$</div>\n<ul><li>형태 2: $x$ 를 안쪽($yz$평면에 투영), 형태 3: $y$ 를 안쪽($xz$평면에 투영).</li>\n<li>순서: <b>위·아래 곡면 찾기 → 교선을 투영해 D 그리기 → D 를 이중적분</b>.</li>\n<li>부피: $V=\\iiint_E 1\\,dV$.</li></ul>",
"rep": "23",
"probs": [
23,
16,
28,
48
],
"ex": []
},
"c1463": {
"sec": "14.6",
"t": "삼중적분의 순서 바꾸기",
"imgs": [],
"body": "<p>6가지 순서 중 원하는 꼴로 다시 쓰는 문제. 핵심은 <b>2차원 투영을 정확히 그리는 것</b>.</p>\n<ol><li>주어진 한계를 부등식 세 줄로 쓴다.</li>\n<li>새 순서의 안쪽 변수: 남은 두 변수를 고정했을 때의 범위(보통 원래 부등식에서 그 변수만 풀기).</li>\n<li>남은 두 변수: 안쪽 변수를 없앤 투영 영역을 그려 2차원 순서 바꾸기.</li>\n<li>바깥 변수의 최대·최소는 꼭짓점이나 경계에서 확인.</li></ol>",
"rep": "40",
"probs": [
40,
1,
17,
25,
47
],
"ex": [
"e1463a"
]
},
"c1464": {
"sec": "14.6",
"t": "삼중적분의 응용",
"imgs": [],
"body": "<div class=\"key\">$$V=\\iiint_E dV,\\qquad m=\\iiint_E\\rho\\,dV$$</div>\n<p>질량중심·관성모멘트는 이중적분과 같은 방식(14.4 참고, 시험 범위 밖으로 전달됨).</p>",
"probs": [],
"ex": []
},
"c1471": {
"sec": "14.7",
"t": "원기둥좌표",
"imgs": [
[
"14-089m",
628,
554,
"원기둥좌표 $(r,\\theta,z)$"
],
[
"14-091",
623,
494,
"$r=c$: 원기둥면"
],
[
"14-091a",
396,
433,
"$\\theta=c$: 원점을 지나는 수직평면"
],
[
"14-091b",
507,
414,
"$z=c$: 수평면"
]
],
"body": "<div class=\"key\">$$x=r\\cos\\theta,\\ \\ y=r\\sin\\theta,\\ \\ z=z\\qquad r^2=x^2+y^2,\\ \\ \\tan\\theta=\\frac yx$$</div>\n<ul><li>$r=c$: 원기둥면, $\\theta=c$: 원점을 지나는 수직평면($r\\ge0$ 로 보면 $z$축을 경계로 하는 반평면), $z=r$: 원뿔면, $z=r^2$: 포물면.</li>\n<li>$\\theta$ 는 $(x,y)$ 의 사분면을 보고 정한다($\\tan\\theta=-1$ 이어도 2사분면/4사분면 구별).</li></ul>",
"rep": "57",
"probs": [
57
],
"ex": [
"e1471a"
]
},
"c1472": {
"sec": "14.7",
"t": "원기둥좌표 삼중적분 $dV=r\\,dz\\,dr\\,d\\theta$",
"imgs": [
[
"14-094",
760,
715,
"형태 1 영역, 밑면 D 가 극좌표 영역"
],
[
"14-095",
476,
419,
"부피요소 $dV=r\\,dz\\,dr\\,d\\theta$"
],
[
"14-096",
658,
596,
"예제 3의 입체"
],
[
"14-097",
760,
194,
"예제 3: $z, r, \\theta$ 순으로 쓸어가기"
],
[
"14-098",
760,
660,
"예제 4: 원뿔과 평면 $z=2$"
]
],
"body": "<div class=\"key\">$$\\iiint_E f\\,dV=\\int_\\alpha^\\beta\\!\\int_{h_1(\\theta)}^{h_2(\\theta)}\\!\\int_{u_1(r\\cos\\theta,r\\sin\\theta)}^{u_2(r\\cos\\theta,r\\sin\\theta)}f(r\\cos\\theta,r\\sin\\theta,z)\\,r\\,dz\\,dr\\,d\\theta$$</div>\n<ul><li>형태 1 + 밑면을 극좌표로 한 것. $r$ 하나를 꼭 곱한다.</li>\n<li>축이 $z$ 가 아니면($y=x^2+z^2$ 등) 그 축을 기준으로 $x=r\\cos\\theta,\\ z=r\\sin\\theta$ 처럼 바꿔 쓴다(문제 50·51).</li></ul>",
"rep": "11",
"probs": [
11,
6,
18,
26,
38,
50,
51,
73
],
"ex": [
"e1472a",
"e1472b"
]
},
"c1481": {
"sec": "14.8",
"t": "구면좌표",
"imgs": [
[
"14-100",
677,
624,
"구면좌표 $(\\rho,\\theta,\\phi)$"
],
[
"14-101a",
440,
412,
"$\\rho=c$: 구면"
],
[
"14-101b",
465,
495,
"$\\theta=c$: 반평면"
],
[
"14-101c",
440,
472,
"$0<c<\\pi/2$ 이면 $\\phi=c$ 는 위로 열린 반원뿔면"
],
[
"14-101d",
462,
550,
"$\\pi/2<c<\\pi$ 이면 아래로 열린 반원뿔면"
],
[
"14-101",
760,
847,
"구면·직교좌표의 관계"
]
],
"body": "<div class=\"key\">$$x=\\rho\\sin\\phi\\cos\\theta,\\ \\ y=\\rho\\sin\\phi\\sin\\theta,\\ \\ z=\\rho\\cos\\phi,\\qquad\\rho^2=x^2+y^2+z^2,\\ \\ r=\\rho\\sin\\phi$$</div>\n<ul><li>$\\rho\\ge0,\\ 0\\le\\phi\\le\\pi$ ($\\phi$ 는 $z$축 양의 방향과 이루는 각).</li>\n<li>$\\rho=c$: 구면, $\\theta=c$: 반평면, $\\phi=c$: 반원뿔면, $\\phi=\\frac{\\pi}{2}$: $xy$평면, $z=\\sqrt{x^2+y^2}\\Leftrightarrow\\phi=\\frac{\\pi}{4}$.</li>\n<li>$x^2+y^2+z^2=2az\\Leftrightarrow\\rho=2a\\cos\\phi$ (원점을 지나고 $xy$평면에 접하는 구면).</li></ul>",
"rep": "45",
"probs": [
45
],
"ex": [
"e1481a"
]
},
"c1482": {
"sec": "14.8",
"t": "구면좌표 삼중적분 $dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$",
"imgs": [
[
"14-105",
712,
784,
"구면 쐐기의 부피 ≈ ρ² sinφ Δρ Δθ Δφ"
],
[
"14-107",
523,
632,
"부피요소 $dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\theta\\,d\\phi$"
]
],
"body": "<div class=\"key\">$$\\iiint_E f\\,dV=\\int_c^d\\!\\int_\\alpha^\\beta\\!\\int_{g_1(\\theta,\\phi)}^{g_2(\\theta,\\phi)}f(\\rho\\sin\\phi\\cos\\theta,\\rho\\sin\\phi\\sin\\theta,\\rho\\cos\\phi)\\,\\rho^2\\sin\\phi\\,d\\rho\\,d\\theta\\,d\\phi$$</div>\n<ul><li>신호: 구·원뿔 경계, 적분함수에 $x^2+y^2+z^2$.</li>\n<li>'원뿔 위 + 구 안' (아이스크림 콘): $0\\le\\phi\\le\\phi_0,\\ 0\\le\\rho\\le R$ 또는 $\\rho\\le2a\\cos\\phi$.</li>\n<li>원기둥좌표와 구면좌표 둘 다 되는 문제(9번)는 두 방법이 같은 값인지로 검산.</li></ul>",
"rep": "35",
"probs": [
35,
4,
9,
13,
20,
29,
42,
46,
53,
58,
59
],
"ex": [
"e1482a",
"e1482b"
]
},
"c1491": {
"sec": "14.9",
"t": "변환과 야코비안",
"imgs": [
[
"14-113",
760,
310,
"변환 T: uv평면 → xy평면"
],
[
"14-115",
760,
260,
"S 의 작은 직사각형 → R 의 곡선 조각"
],
[
"14-115a",
713,
507,
"상 R 은 벡터 $\\mathbf a,\\mathbf b$ 로 근사"
],
[
"14-115b",
649,
402,
"$\\Delta u\\,\\mathbf r_u$, $\\Delta v\\,\\mathbf r_v$ 로 만든 평행사변형"
],
[
"14-116a",
556,
506,
"uv평면의 S 를 작은 직사각형 $S_{ij}$ 로 분할"
],
[
"14-116",
604,
510,
"xy평면의 R 과 조각 $R_{ij}$"
]
],
"body": "<div class=\"key\">$$\\frac{\\partial(x,y)}{\\partial(u,v)}=\\begin{vmatrix}x_u&x_v\\\\y_u&y_v\\end{vmatrix}=x_uy_v-x_vy_u$$</div>\n<p>$T(u,v)=(x,y)$ 가 $C^1$ 이고 일대일이면, $uv$평면의 작은 직사각형 넓이 $\\Delta u\\Delta v$ 가 $xy$평면에서 약 $\\Big|\\dfrac{\\partial(x,y)}{\\partial(u,v)}\\Big|\\Delta u\\Delta v$ 가 된다.</p>",
"rep": "e1491a",
"probs": [],
"ex": [
"e1491a"
]
},
"c1492": {
"sec": "14.9",
"t": "이중적분 변수변환 정리",
"imgs": [
[
"14-120",
632,
460,
"$r\\theta$평면의 직사각형 S"
],
[
"14-120c",
630,
484,
"xy평면의 극직사각형 R (극좌표 변환)"
],
[
"14-121",
720,
464,
"예제 2: 포물선들로 둘러싸인 R"
]
],
"body": "<div class=\"key\">$$\\iint_R f(x,y)\\,dA=\\iint_S f\\big(x(u,v),y(u,v)\\big)\\Big|\\frac{\\partial(x,y)}{\\partial(u,v)}\\Big|\\,du\\,dv$$</div>\n<ul><li>조건(정리 9): $T$ 는 야코비안이 0이 아닌 $C^1$ 변환으로 $uv$평면의 영역 $S$ 를 $xy$평면의 영역 $R$ 로 보내고, $f$ 는 $R$ 에서 연속, $R$ 과 $S$ 는 형태 I 또는 II 의 평면영역, $T$ 는 $S$ 의 경계를 제외하면 일대일.</li>\n<li>극좌표는 특수한 경우: $\\frac{\\partial(x,y)}{\\partial(r,\\theta)}=r$.</li>\n<li>$u,v$ 를 $x,y$ 로 준 경우: $\\frac{\\partial(x,y)}{\\partial(u,v)}=1\\Big/\\frac{\\partial(u,v)}{\\partial(x,y)}$.</li>\n<li>변환 선택: 적분함수 안의 식($x+y,\\ x-y$) 또는 경계선들이 $u=$상수, $v=$상수 가 되도록.</li></ul>",
"rep": "e1492b",
"probs": [],
"ex": [
"e1492b",
"e1492a"
]
},
"c1493": {
"sec": "14.9",
"t": "삼중적분 변수변환",
"imgs": [],
"body": "<div class=\"key\">$$\\iiint_R f\\,dV=\\iiint_S f\\big(x(u,v,w),y(u,v,w),z(u,v,w)\\big)\\Big|\\frac{\\partial(x,y,z)}{\\partial(u,v,w)}\\Big|\\,du\\,dv\\,dw$$</div>\n<ul><li>조건: 정리 9 를 3차원으로 옮긴 것. $T$ 는 야코비안이 0이 아닌 $C^1$ 변환으로 $uvw$공간의 영역 $S$ 를 $xyz$공간의 영역 $R$ 로 보내고, $f$ 는 $R$ 에서 연속, $T$ 는 $S$ 의 경계를 제외하면 일대일.</li></ul>\n<p>원기둥좌표 야코비안 $r$, 구면좌표 야코비안 $\\rho^2\\sin\\phi$ 가 여기서 나온다.</p>",
"rep": "e1493a",
"probs": [],
"ex": [
"e1493a"
]
},
"c1511": {
"sec": "15.1",
"t": "벡터장",
"imgs": [
[
"15-007",
732,
560,
"2차원 벡터장 $\\mathbf F=-y\\mathbf i+x\\mathbf j$"
],
[
"15-008a",
760,
504,
"3차원 벡터장"
],
[
"15-011",
639,
397,
"유체의 속도장: 각 점에 그 점의 속도 벡터"
],
[
"15-012",
394,
432,
"중력장"
]
],
"body": "<div class=\"key\">$$\\mathbf F(x,y,z)=P\\,\\mathbf i+Q\\,\\mathbf j+R\\,\\mathbf k$$</div>\n<p>각 점에 벡터 하나를 대응시키는 함수. 성분 함수 $P,Q,R$ 이 연속이면 연속 벡터장. 예: 속도장, 힘의 장(중력 $\\mathbf F=-\\frac{mMG}{|\\mathbf x|^3}\\mathbf x$).</p>",
"rep": "e1511a",
"probs": [],
"ex": [
"e1511a"
]
},
"c1512": {
"sec": "15.1",
"t": "기울기장과 보존적 벡터장",
"imgs": [],
"body": "<div class=\"key\">$$\\nabla f=f_x\\,\\mathbf i+f_y\\,\\mathbf j+f_z\\,\\mathbf k,\\qquad \\mathbf F=\\nabla f\\ \\Rightarrow\\ \\mathbf F\\text{ 는 보존적, } f\\text{ 는 잠재적 함수}$$</div>\n<p>잠재적 함수는 문제모음에서 퍼텐셜 함수라고 부른다. 기울기 벡터는 등위곡선에 수직이고 $f$ 가 가장 빨리 증가하는 방향.</p>",
"rep": "e1512a",
"probs": [],
"ex": [
"e1512a"
]
},
"c1521": {
"sec": "15.2",
"t": "호의 길이에 관한 선적분 $\\int_C f\\,ds$",
"imgs": [
[
"15-019",
652,
652,
"곡선 C 를 작은 호로 분할"
],
[
"15-022",
752,
684,
"$f\\ge0$ 이면 $\\int_C f\\,ds$ 는 C 위에 세운 '커튼'의 넓이"
],
[
"15-024",
760,
530,
"조각적으로 매끄러운 곡선 $C=C_1\\cup\\cdots\\cup C_5$"
]
],
"body": "<div class=\"key\">$$\\int_C f\\,ds=\\int_a^b f\\big(\\mathbf r(t)\\big)\\,|\\mathbf r'(t)|\\,dt,\\qquad ds=\\sqrt{x'(t)^2+y'(t)^2\\,(+z'(t)^2)}\\,dt$$</div>\n<ul><li>$f=1$ 이면 곡선 길이, $f=$밀도이면 질량.</li>\n<li>방향과 무관: $\\int_{-C}f\\,ds=\\int_C f\\,ds$.</li>\n<li>조각적으로 매끄러운 곡선이면 나눠서 더한다: $\\int_{C_1\\cup C_2}=\\int_{C_1}+\\int_{C_2}$.</li>\n<li>선분 $\\mathbf r_0\\to\\mathbf r_1$: $\\mathbf r(t)=(1-t)\\mathbf r_0+t\\mathbf r_1,\\ 0\\le t\\le1$.</li></ul>",
"rep": "83",
"probs": [
83
],
"ex": [
"e1521a",
"e1521b"
]
},
"c1522": {
"sec": "15.2",
"t": "$x,y$ 에 관한 선적분과 방향",
"imgs": [
[
"15-030",
702,
482,
"$t$ 가 $a\\to b$ 로 늘면 곡선은 $A\\to B$ 방향"
],
[
"15-030a",
592,
270,
"$-C$: 같은 점, 반대 방향 ($dx,dy$ 적분은 부호가 바뀌고 $ds$ 적분은 그대로)"
]
],
"body": "<div class=\"key\">$$\\int_C P\\,dx+Q\\,dy=\\int_a^b\\Big[P\\big(\\mathbf r(t)\\big)x'(t)+Q\\big(\\mathbf r(t)\\big)y'(t)\\Big]dt$$</div>\n<ul><li>방향 의존: $\\int_{-C}P\\,dx+Q\\,dy=-\\int_C P\\,dx+Q\\,dy$.</li>\n<li>같은 끝점이라도 경로가 다르면 값이 다를 수 있다(보존적이 아닌 경우).</li>\n<li>매개화가 쉬운 변수를 매개변수로($x=4-y^2$ 이면 $y=t$).</li></ul>",
"rep": "75",
"probs": [
75
],
"ex": [
"e1522a"
]
},
"c1523": {
"sec": "15.2",
"t": "벡터장의 선적분과 일",
"imgs": [
[
"15-037",
760,
519,
"힘의 장 F 안에서 곡선 C 를 따라 움직임"
],
[
"15-037a",
756,
648,
"잘게 나눈 각 조각에서 $\\mathbf F\\cdot\\mathbf T$ × 호의 길이를 더함"
]
],
"body": "<div class=\"key\">$$W=\\int_C\\mathbf F\\cdot d\\mathbf r=\\int_a^b\\mathbf F\\big(\\mathbf r(t)\\big)\\cdot\\mathbf r'(t)\\,dt=\\int_C\\mathbf F\\cdot\\mathbf T\\,ds=\\int_C P\\,dx+Q\\,dy+R\\,dz$$</div>\n<p class=\"say\">세 표기는 같은 것. $\\mathbf T$ 는 단위접선벡터. 방향을 바꾸면 부호가 바뀐다.</p>",
"rep": "71",
"probs": [
71,
92
],
"ex": [
"e1523a",
"e1523b"
]
},
"c1531": {
"sec": "15.3",
"t": "선적분의 기본정리",
"imgs": [
[
"15-048",
519,
429,
"(a) 평면곡선: 시작점 A, 끝점 B"
],
[
"15-048a",
597,
404,
"(b) 공간곡선"
],
[
"15-052",
504,
442,
"같은 끝점을 잇는 두 경로: $\\int_{C_1}\\nabla f\\cdot d\\mathbf r=\\int_{C_2}\\nabla f\\cdot d\\mathbf r$"
]
],
"body": "<div class=\"key\">$$\\int_C\\nabla f\\cdot d\\mathbf r=f\\big(\\mathbf r(b)\\big)-f\\big(\\mathbf r(a)\\big)$$</div>\n<p>$C$ 가 매끄러운 곡선이고 $\\nabla f$ 가 $C$ 에서 연속일 때. 경로를 매개화할 필요 없이 끝점만 대입.</p>",
"rep": "80",
"probs": [
80,
86
],
"ex": [
"e1531a"
]
},
"c1532": {
"sec": "15.3",
"t": "경로 독립, 닫힌 곡선, 단순연결",
"imgs": [
[
"15-053a",
462,
237,
"닫힌 곡선: $\\mathbf r(b)=\\mathbf r(a)$"
],
[
"15-053",
546,
320,
"닫힌 경로 C 를 $C_1$ 과 $-C_2$ 로 보기"
],
[
"15-058a",
376,
270,
"단순, 닫혀 있지 않음"
],
[
"15-058",
414,
304,
"단순이 아님, 닫혀 있지 않음"
],
[
"15-058c",
402,
270,
"단순 닫힌곡선"
],
[
"15-058b",
398,
296,
"단순이 아님, 닫혀 있음"
],
[
"15-059a",
418,
223,
"단순연결 영역"
],
[
"15-059",
760,
298,
"단순연결이 아닌 영역(구멍이 있거나 두 조각)"
]
],
"body": "<ul><li>$\\int_C\\mathbf F\\cdot d\\mathbf r$ 가 경로 독립 $\\Leftrightarrow$ 모든 닫힌 경로에서 $\\oint_C\\mathbf F\\cdot d\\mathbf r=0$.</li>\n<li>$\\mathbf F$ 가 연속이고 열린 연결 영역에서 경로 독립 $\\Leftrightarrow$ $\\mathbf F$ 가 보존적.</li>\n<li><b>단순연결</b>: 연결되어 있고 구멍이 없는 영역(모든 단순닫힌곡선의 내부가 영역에 포함).</li></ul>\n<p class=\"warn\">원점에서 정의되지 않는 $\\frac{-y\\,\\mathbf i+x\\,\\mathbf j}{x^2+y^2}$ 는 $P_y=Q_x$ 이지만 영역이 단순연결이 아니어서 보존적이 아니다($\\oint=2\\pi$).</p>",
"probs": [],
"ex": []
},
"c1533": {
"sec": "15.3",
"t": "보존적 판정과 잠재적 함수 찾기",
"imgs": [],
"body": "<div class=\"key\">$$\\mathbf F=P\\mathbf i+Q\\mathbf j\\ \\text{ 가 단순연결 영역에서 } \\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x}\\ \\Rightarrow\\ \\text{보존적}$$</div>\n<ul><li>조건: $P,Q$ 가 열린 단순연결 영역 $D$ 에서 연속인 1계 편도함수를 가질 것.</li>\n<li>필요조건: 보존적이면 항상 $P_y=Q_x$. 이것이 깨지면 바로 '보존적 아님'.</li>\n<li>3차원: $\\nabla\\times\\mathbf F=\\mathbf 0$ (15.5).</li>\n<li>잠재적 함수 찾기: $f_x=P$ 를 $x$ 로 적분 → $f=\\int P\\,dx+g(y,z)$ → $f_y=Q$ 와 비교해 $g$ 결정 → $f_z=R$ 과 비교.</li></ul>",
"rep": "69",
"probs": [
69,
62,
93
],
"ex": [
"e1533a",
"e1533b"
]
},
"c1541": {
"sec": "15.4",
"t": "그린 정리",
"imgs": [
[
"15-070",
722,
498,
"단순 닫힌곡선 C 와 그 안쪽 영역 D"
],
[
"15-070a",
578,
485,
"(a) 양의 방향: D 가 늘 왼쪽"
],
[
"15-070b",
571,
485,
"(b) 음의 방향"
]
],
"body": "<div class=\"key\">$$\\oint_C P\\,dx+Q\\,dy=\\iint_D\\Big(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\Big)dA$$</div>\n<ul><li>조건: $C$ 는 양의 방향(반시계), 부분적으로 매끄러운 단순닫힌곡선, $D$ 는 그 내부, $P,Q$ 가 $D$ 를 포함하는 열린 영역에서 연속 편도함수.</li>\n<li>선적분이 복잡하고 $Q_x-P_y$ 가 간단하면 이중적분으로(예제 2: $e^{\\sin x}$, $\\sqrt{y^4+1}$ 이 사라짐).</li>\n<li>시계 방향이면 부호 반대.</li></ul>",
"rep": "68",
"probs": [
68,
64,
85,
95
],
"ex": [
"e1541a",
"e1541b"
]
},
"c1542": {
"sec": "15.4",
"t": "그린 정리로 넓이 구하기",
"imgs": [],
"body": "<div class=\"key\">$$A=\\oint_C x\\,dy=-\\oint_C y\\,dx=\\frac12\\oint_C x\\,dy-y\\,dx$$</div>\n<p>$Q_x-P_y=1$ 이 되는 $(P,Q)$ 를 고르면 된다. 다각형은 변마다 선분 공식으로 합.</p>",
"rep": "81",
"probs": [
81
],
"ex": [
"e1542a"
]
},
"c1543": {
"sec": "15.4",
"t": "그린 정리의 확장(구멍 있는 영역)",
"imgs": [
[
"15-079",
760,
408,
"$D=D_1\\cup D_2$: 공통 경계 $C_3$ 의 선적분은 상쇄"
],
[
"15-080",
589,
434,
"단순영역 여러 개의 합집합에도 그대로 적용"
],
[
"15-082",
532,
388,
"구멍이 있는 영역: 바깥 $C_1$ 은 반시계, 안쪽 $C_2$ 는 시계 방향"
],
[
"15-082a",
532,
390,
"직선으로 $D',D''$ 로 나누면 자른 선의 적분이 상쇄"
]
],
"body": "<div class=\"key\">$$\\oint_{C_{\\text{out}}}P\\,dx+Q\\,dy-\\oint_{C_{\\text{in}}}P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA\\qquad(\\text{둘 다 반시계})$$</div>\n<ul><li>원점 등 특이점이 있으면, 특이점을 감싼 작은 곡선(원·타원)으로 바꿔 계산한다.</li>\n<li>$Q_x=P_y$ (특이점 밖)이면 특이점을 감싸는 모든 곡선에서 값이 같다.</li>\n<li>계산이 쉬운 곡선을 고른다: 분모가 $x^2+4y^2$ 이면 타원 $x=2\\cos t,\\ y=\\sin t$ (문제 87).</li></ul>",
"rep": "87",
"probs": [
87,
63
],
"ex": [
"e1543a",
"e1543b"
]
},
"c1551": {
"sec": "15.5",
"t": "회전(curl)",
"imgs": [
[
"15-093",
760,
509,
"curl 은 회전축 방향"
]
],
"body": "<div class=\"key\">$$\\nabla\\times\\mathbf F=\\begin{vmatrix}\\mathbf i&\\mathbf j&\\mathbf k\\\\ \\partial_x&\\partial_y&\\partial_z\\\\ P&Q&R\\end{vmatrix}=\\Big\\langle R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y\\Big\\rangle$$</div>\n<ul><li>$\\nabla\\times(\\nabla f)=\\mathbf 0$ ($f$ 의 2계 편도함수가 연속이면 항상). 역으로 $\\mathbf F$ 가 $\\mathbb R^3$ 전체에서 정의되고 성분함수가 연속인 편도함수를 가지며 $\\nabla\\times\\mathbf F=\\mathbf 0$ 이면 $\\mathbf F$ 는 보존적.</li>\n<li>물리: 그 점에서 작은 바퀴가 도는 축 방향, 크기는 회전 세기. $\\nabla\\times\\mathbf F=\\mathbf 0$ 이면 비회전적(irrotational).</li></ul>",
"rep": "66",
"probs": [
66,
60,
74,
82
],
"ex": [
"e1551a",
"e1551b"
]
},
"c1552": {
"sec": "15.5",
"t": "발산(div)",
"imgs": [],
"body": "<div class=\"key\">$$\\nabla\\cdot\\mathbf F=\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z},\\qquad \\nabla\\cdot(\\nabla\\times\\mathbf F)=0\\ (P,Q,R\\text{ 의 2계 편도함수 연속}),\\qquad \\nabla\\cdot\\nabla f=\\nabla^2f$$</div>\n<ul><li>div 는 스칼라, curl 은 벡터.</li>\n<li>곱의 규칙: $\\nabla\\cdot(f\\mathbf F)=\\nabla f\\cdot\\mathbf F+f\\,\\nabla\\cdot\\mathbf F$, $\\ \\nabla\\times(f\\mathbf F)=\\nabla f\\times\\mathbf F+f\\,\\nabla\\times\\mathbf F$.</li>\n<li>$\\nabla\\cdot\\mathbf F=0$ 이면 압축불가능(incompressible).</li></ul>",
"rep": "90",
"probs": [
90,
67
],
"ex": [
"e1552a"
]
},
"c1553": {
"sec": "15.5",
"t": "그린 정리의 벡터 형태",
"imgs": [
[
"15-102",
760,
509,
"접선 성분(순환)과 법선 성분(유량)"
]
],
"body": "<div class=\"key\">$$\\oint_C\\mathbf F\\cdot\\mathbf T\\,ds=\\iint_D(\\nabla\\times\\mathbf F)\\cdot\\mathbf k\\,dA,\\qquad\\oint_C\\mathbf F\\cdot\\mathbf n\\,ds=\\iint_D\\nabla\\cdot\\mathbf F\\,dA$$</div>\n<p class=\"say\">첫 식은 스토크스 정리로, 둘째 식은 발산정리로 3차원 확장된다.</p>",
"probs": [],
"ex": []
},
"c1561": {
"sec": "15.6",
"t": "매개곡면과 접평면",
"imgs": [
[
"15-108",
760,
240,
"$(u,v)$ 가 D 를 움직이면 $\\mathbf r(u,v)$ 끝점이 곡면 S 를 그림"
],
[
"15-110a",
610,
630,
"uv평면의 직선 $u=u_0$, $v=v_0$"
],
[
"15-110",
760,
564,
"S 위의 격자곡선 $C_1, C_2$"
],
[
"15-120",
760,
741,
"회전곡면: $y=f(x)$ 를 x축으로 회전"
],
[
"15-123",
760,
592,
"$P_0$ 에서의 접벡터 $\\mathbf r_u,\\mathbf r_v$ 가 접평면을 만듦"
]
],
"body": "<div class=\"key\">$$\\mathbf r(u,v)=x(u,v)\\,\\mathbf i+y(u,v)\\,\\mathbf j+z(u,v)\\,\\mathbf k,\\qquad \\text{법선벡터 } \\mathbf r_u\\times\\mathbf r_v$$</div>\n<ul><li>구면 $x^2+y^2+z^2=a^2$: $\\mathbf r(\\phi,\\theta)=\\langle a\\sin\\phi\\cos\\theta,a\\sin\\phi\\sin\\theta,a\\cos\\phi\\rangle$.</li>\n<li>원기둥면 $x^2+y^2=a^2$: $\\mathbf r(\\theta,z)=\\langle a\\cos\\theta,a\\sin\\theta,z\\rangle$.</li>\n<li>그래프 $z=f(x,y)$: $\\mathbf r(x,y)=\\langle x,y,f(x,y)\\rangle$.</li>\n<li>매끄러운 곡면: $\\mathbf r_u\\times\\mathbf r_v\\neq\\mathbf 0$. 접평면은 이 벡터를 법선으로 하는 평면.</li></ul>",
"probs": [],
"ex": []
},
"c1562": {
"sec": "15.6",
"t": "매개곡면의 넓이",
"imgs": [
[
"15-127a",
760,
604,
"곡면 S 를 작은 조각 $S_{ij}$ 로 나눔"
],
[
"15-128",
526,
350,
"조각 $S_{ij}$"
],
[
"15-128a",
642,
426,
"$S_{ij}\\approx \\Delta u\\,\\mathbf r_u^*,\\ \\Delta v\\,\\mathbf r_v^*$ 로 만든 평행사변형"
]
],
"body": "<div class=\"key\">$$A(S)=\\iint_D|\\mathbf r_u\\times\\mathbf r_v|\\,dA,\\qquad z=f(x,y):\\ A=\\iint_D\\sqrt{1+f_x^2+f_y^2}\\,dA$$</div>\n<ul><li>조건: $S$ 가 매끄럽고, $(u,v)$ 가 $D$ 를 움직일 때 $S$ 를 한 번만 덮는다.</li>\n<li>반지름 $a$ 인 구면: $|\\mathbf r_\\phi\\times\\mathbf r_\\theta|=a^2\\sin\\phi$.</li>\n<li>구면 일부를 $z=\\sqrt{a^2-r^2}$ 로 보면 $\\sqrt{1+z_x^2+z_y^2}=\\frac{a}{\\sqrt{a^2-r^2}}$ (문제 79·91).</li></ul>",
"rep": "84",
"probs": [
84,
61,
65,
79,
91
],
"ex": [
"e1562a"
]
},
"c1571": {
"sec": "15.7",
"t": "스칼라 함수의 면적분",
"imgs": [
[
"15-137",
760,
659,
"곡면 조각 위 함수값 × 넓이"
]
],
"body": "<div class=\"key\">$$\\iint_S f\\,dS=\\iint_D f\\big(\\mathbf r(u,v)\\big)\\,|\\mathbf r_u\\times\\mathbf r_v|\\,dA,\\qquad z=g(x,y):\\ \\iint_D f\\big(x,y,g(x,y)\\big)\\,\\sqrt{1+g_x^2+g_y^2}\\,dA$$</div>\n<ul><li>$f$ 가 $S$ 에서 연속이고, $\\mathbf r_u,\\ \\mathbf r_v$ 의 성분이 연속이며 $\\mathbf r_u,\\ \\mathbf r_v$ 가 $D$ 의 내부에서 0이 아니고 평행하지 않을 때 성립. 조각적으로 매끄러운 곡면이면 조각마다 더한다.</li>\n<li>$f=1$ 이면 곡면넓이, $f=$면밀도이면 질량.</li>\n<li>구면 대칭: $\\iint x^2dS=\\iint y^2dS=\\iint z^2dS=\\frac13\\iint\\rho^2dS$.</li></ul>",
"rep": "88",
"probs": [
88,
76,
96
],
"ex": [
"e1571a"
]
},
"c1572": {
"sec": "15.7",
"t": "유향곡면",
"imgs": [
[
"15-149",
742,
366,
"뫼비우스 띠: 방향을 줄 수 없는 곡면"
],
[
"15-149a",
548,
339,
"뫼비우스 띠 만들기: 한 번 꼬아 붙임"
],
[
"15-150",
535,
478,
"한 점에서 단위법선은 $\\mathbf n_1$ 과 $\\mathbf n_2=-\\mathbf n_1$ 둘"
],
[
"15-150a",
534,
508,
"유향곡면의 두 가지 방향 중 하나"
],
[
"15-150b",
448,
428,
"반대 방향"
],
[
"15-153",
698,
548,
"닫힌 곡면의 양의 방향: 바깥쪽"
],
[
"15-153a",
692,
548,
"음의 방향: 안쪽"
]
],
"body": "<ul><li>각 점에서 단위법선 $\\mathbf n$ 을 연속적으로 고를 수 있으면 유향곡면(oriented surface). 뫼비우스 띠처럼 방향을 줄 수 없는 곡면은 제외.</li>\n<li>매개곡면: $\\mathbf n=\\dfrac{\\mathbf r_u\\times\\mathbf r_v}{|\\mathbf r_u\\times\\mathbf r_v|}$, 그래프 $z=g$ 의 위 방향: $\\mathbf n=\\dfrac{\\langle-g_x,-g_y,1\\rangle}{\\sqrt{1+g_x^2+g_y^2}}$.</li>\n<li>닫힌 곡면의 양의 방향 = 바깥 방향. 구면: $\\mathbf n=\\mathbf r/a$.</li></ul>",
"probs": [],
"ex": []
},
"c1573": {
"sec": "15.7",
"t": "벡터장의 면적분(유량)",
"imgs": [
[
"15-155",
612,
473,
"곡면 S 를 지나는 유체의 흐름 $\\mathbf F=\\rho\\mathbf v$"
],
[
"15-155a",
684,
526,
"조각 $S_{ij}$ 를 지나는 양 $\\approx(\\rho\\mathbf v\\cdot\\mathbf n)A(S_{ij})$"
]
],
"body": "<div class=\"key\">$$\\iint_S\\mathbf F\\cdot d\\mathbf S=\\iint_S\\mathbf F\\cdot\\mathbf n\\,dS=\\iint_D\\mathbf F\\cdot(\\mathbf r_u\\times\\mathbf r_v)\\,dA$$</div>\n<ul><li>$\\mathbf F$ 는 단위법선 $\\mathbf n$ 을 가진 유향곡면 $S$ 위의 연속 벡터장. 이 적분을 $S$ 를 통과하는 $\\mathbf F$ 의 유량(flux)이라 한다.</li>\n<li>그래프 $z=g(x,y)$ (위 방향): $\\iint_D(-Pg_x-Qg_y+R)\\,dA$.</li>\n<li>방향을 바꾸면 부호가 바뀐다. $\\mathbf r_u\\times\\mathbf r_v$ 가 지정 방향과 맞는지 확인.</li>\n<li>닫힌 곡면이면 발산정리(15.9)가 대개 더 빠르다.</li></ul>",
"rep": "70",
"probs": [
70
],
"ex": [
"e1573a"
]
},
"c1581": {
"sec": "15.8",
"t": "스토크스 정리",
"imgs": [
[
"15-164",
760,
533,
"곡면 S 와 경계 C 의 방향(오른손)"
],
[
"15-167",
658,
714,
"예제 1: 평면과 원기둥의 교선"
],
[
"15-169",
740,
582,
"예제 2: 구면 중 원기둥 안쪽 부분 S 와 경계 C"
]
],
"body": "<div class=\"key\">$$\\oint_C\\mathbf F\\cdot d\\mathbf r=\\iint_S(\\nabla\\times\\mathbf F)\\cdot d\\mathbf S$$</div>\n<ul><li>조건: $S$ 는 양의 방향을 가지는 단순하고 닫힌 조각적으로 매끄러운 경계곡선 $C$ 에 의해 유계된 조각적으로 매끄러운 유향곡면, $\\mathbf F$ 의 성분들이 $S$ 를 포함하는 $\\mathbb R^3$ 의 열린 영역에서 연속인 편도함수를 가진다.</li>\n<li>$C$ 의 방향: 법선 $\\mathbf n$ 쪽에 머리를 두고 걸을 때 곡면이 왼쪽(오른손 규칙).</li>\n<li>교선 $C$ 의 선적분 → 그 교선을 경계로 하는 가장 쉬운 곡면(보통 평면)에서 면적분.</li>\n<li>곡면 위 curl 면적분 → 경계 곡선의 선적분, 또는 같은 경계를 가진 더 쉬운 곡면으로 교체.</li>\n<li>$S$ 가 $xy$평면에 놓인 평평한 곡면(위쪽 방향)이면 그린 정리와 같다.</li></ul>",
"rep": "72",
"probs": [
72,
78
],
"ex": [
"e1581a",
"e1581b"
]
},
"c1582": {
"sec": "15.8",
"t": "순환과 curl 의 의미",
"imgs": [
[
"15-170",
760,
403,
"작은 원판 주위의 순환"
]
],
"body": "<div class=\"key\">$$\\oint_C\\mathbf v\\cdot d\\mathbf r\\ (\\text{순환}),\\qquad(\\nabla\\times\\mathbf v)\\cdot\\mathbf n=\\lim_{a\\to0}\\frac{1}{\\pi a^2}\\oint_{C_a}\\mathbf v\\cdot d\\mathbf r$$</div>\n<p>curl 의 $\\mathbf n$ 방향 성분 = $\\mathbf n$ 에 수직인 작은 원 주위의 단위넓이당 순환. 회전이 가장 센 축이 $\\nabla\\times\\mathbf v$ 방향.</p>",
"probs": [],
"ex": []
},
"c1591": {
"sec": "15.9",
"t": "발산정리",
"imgs": [
[
"15-177",
760,
623,
"예제 2: 포물기둥과 평면들로 둘러싸인 입체 E"
],
[
"15-178",
750,
482,
"단순곡면 $S_1$ 과 $S_2$ 사이의 영역: 안쪽 면 $S_1$ 에서는 $\\mathbf n=-\\mathbf n_1$"
]
],
"body": "<div class=\"key\">$$\\iint_S\\mathbf F\\cdot d\\mathbf S=\\iiint_E\\nabla\\cdot\\mathbf F\\,dV\\qquad(S=\\partial E,\\ \\text{바깥 방향})$$</div>\n<ul><li>조건: $E$ 는 단순입체 영역, $S$ 는 그 경계곡면(양의 방향 = 바깥쪽), $\\mathbf F$ 의 성분함수들이 $E$ 를 포함하는 열린 영역에서 연속인 편도함수를 가진다.</li>\n<li>닫힌 곡면 전체의 유량 → div 의 삼중적분. 원기둥면·구면·원뿔면 같은 경계면 여러 장을 각각 계산할 필요가 없다.</li>\n<li>$\\nabla\\cdot\\mathbf F$ 가 상수 $c$ 이면 유량 $=c\\cdot V(E)$.</li>\n<li>열린 곡면이면 뚜껑을 덮어 닫은 뒤, 뚜껑의 유량을 빼는 방법도 있다.</li></ul>",
"rep": "89",
"probs": [
89,
77,
94
],
"ex": [
"e1591a"
]
},
"c1592": {
"sec": "15.9",
"t": "용출점과 흡입점",
"imgs": [
[
"15-180",
760,
754,
"div>0 인 점은 용출점, div<0 인 점은 흡입점"
]
],
"body": "<div class=\"key\">$$\\nabla\\cdot\\mathbf F(P_0)=\\lim_{a\\to0}\\frac{1}{V(B_a)}\\iint_{\\partial B_a}\\mathbf F\\cdot d\\mathbf S$$</div>\n<p>div 는 단위부피당 순유출량. $\\nabla\\cdot\\mathbf F>0$: 용출점(source, 흘러나감), $<0$: 흡입점(sink, 흘러들어감).</p>",
"probs": [],
"ex": []
},
"c15a0": {
"sec": "15.10",
"t": "미적분학 기본정리들의 정리",
"imgs": [
[
"15-182",
760,
668,
"기본정리, 선적분 기본정리, 그린, 스토크스, 발산정리 비교"
]
],
"body": "<p>모두 같은 꼴이다: <b>경계에서의 값 = 안쪽에서 미분한 것의 적분</b>.</p>\n<table class=\"sum\"><tr><th>정리</th><th>식</th></tr>\n<tr><td>미분적분학의 기본정리</td><td>$\\int_a^b F'(x)\\,dx=F(b)-F(a)$</td></tr>\n<tr><td>선적분에 대한 기본정리</td><td>$\\int_C\\nabla f\\cdot d\\mathbf r=f(\\mathbf r(b))-f(\\mathbf r(a))$</td></tr>\n<tr><td>그린</td><td>$\\iint_D(Q_x-P_y)\\,dA=\\oint_C P\\,dx+Q\\,dy$</td></tr>\n<tr><td>스토크스</td><td>$\\iint_S\\nabla\\times\\mathbf F\\cdot d\\mathbf S=\\oint_C\\mathbf F\\cdot d\\mathbf r$</td></tr>\n<tr><td>발산</td><td>$\\iiint_E\\nabla\\cdot\\mathbf F\\,dV=\\iint_S\\mathbf F\\cdot d\\mathbf S$</td></tr></table>",
"probs": [],
"ex": []
}
},
"P": {
"1": {
"c": "c1463",
"s": [
[
"$x$ (안쪽)",
"0\\le x\\le 6\\Big(1-\\tfrac y3-\\tfrac z2\\Big)=6-2y-3z"
],
[
"$y$ ($x=0$ 단면)",
"\\tfrac y3+\\tfrac z2\\le1\\Rightarrow 0\\le y\\le 3-\\tfrac{3z}{2}"
],
[
"$z$",
"0\\le z\\le 2"
]
],
"q": "$T$ 가 평면 $\\frac x6+\\frac y3+\\frac z2=1,\\ x=0,\\ y=0,\\ z=0$ 으로 둘러싸인 사면체일 때 $\\displaystyle\\iiint_T f\\,dV=\\int_0^A\\!\\int_0^B\\!\\int_0^C f\\,dx\\,dy\\,dz$ 의 $A,B,C$ 를 구하라.",
"a": "$A=2,\\ B=3-\\dfrac{3z}{2},\\ C=6-2y-3z$",
"sec": "14.6",
"g": [
[
"fig-p1",
707,
528,
"사면체 T: 세 절편 (6,0,0), (0,3,0), (0,0,2)"
]
]
},
"2": {
"c": "c1422",
"s": [
[
"영역",
"0\\le y\\le x\\le 1 \\;\\Rightarrow\\; \\int_0^1\\!\\int_0^{x}e^{-x^2}\\,dy\\,dx"
],
[
"순서 바꾸기",
"\\int_0^1 x e^{-x^2}dx=\\Big[-\\tfrac12e^{-x^2}\\Big]_0^1=\\tfrac12\\Big(1-\\tfrac1e\\Big)"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_y^1 e^{-x^2}\\,dx\\,dy$ 를 구하라.",
"a": "$\\dfrac12\\Big(1-\\dfrac1e\\Big)$",
"f": "f2",
"sec": "14.2"
},
"3": {
"c": "c1431",
"s": [
[
"경계",
"x=\\sqrt3\\,y\\Leftrightarrow \\theta=\\tfrac{\\pi}{6},\\qquad x=\\sqrt{4-y^2}\\Leftrightarrow r=2"
],
[
"극좌표 $dA=r\\,dr\\,d\\theta$",
"\\int_0^{\\pi/6}\\!\\int_0^2 r\\,dr\\,d\\theta=\\frac{\\pi}{6}\\cdot 2=\\frac{\\pi}{3}"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_{\\sqrt3\\,y}^{\\sqrt{4-y^2}}1\\,dx\\,dy=\\int_0^{A}\\!\\int_0^{B}C\\,dr\\,d\\theta=D$ 일 때 $A,B,C,D$ 를 구하라.",
"a": "$A=\\dfrac{\\pi}{6},\\ B=2,\\ C=r,\\ D=\\dfrac{\\pi}{3}$",
"f": "f3",
"sec": "14.3"
},
"4": {
"c": "c1482",
"s": [
[
"범위",
"0\\le\\rho\\le1,\\ 0\\le\\phi\\le\\pi,\\ 0\\le\\theta\\le2\\pi"
],
[
"구면좌표",
"\\iiint_S e^{-\\rho^3}dV=\\int_0^{2\\pi}\\!\\int_0^{\\pi}\\!\\int_0^1 e^{-\\rho^3}\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta"
],
[
"참고 (값)",
"=2\\pi\\cdot2\\cdot\\tfrac13(1-e^{-1})=\\tfrac{4\\pi}{3}\\big(1-\\tfrac1e\\big)"
]
],
"q": "$S$ 가 원점이 중심이고 반지름이 1인 구의 내부(단위공)일 때 $\\displaystyle\\iiint_S e^{-\\rho^3}\\,dV$ 를 구면좌표 반복적분으로 나타내라(계산하지 않아도 된다).",
"a": "$\\displaystyle\\int_0^{2\\pi}\\!\\int_0^{\\pi}\\!\\int_0^1 e^{-\\rho^3}\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$",
"sec": "14.8"
},
"5": {
"c": "c1451",
"s": [
[
"곡면넓이",
"\\sqrt{1+z_x^2+z_y^2}=\\sqrt{1+y^2+x^2}=\\sqrt{1+r^2}"
],
[
"극좌표",
"A=\\int_0^{2\\pi}\\!\\int_0^1\\sqrt{1+r^2}\\,r\\,dr\\,d\\theta=2\\pi\\Big[\\tfrac13(1+r^2)^{3/2}\\Big]_0^1=\\frac{2\\pi}{3}(2\\sqrt2-1)"
]
],
"q": "곡면 $z=xy$ 중 원기둥면 $x^2+y^2=1$ 내부에 놓인 부분의 넓이를 구하라.",
"a": "$\\dfrac{2\\pi}{3}(2\\sqrt2-1)$",
"n": "원본 각주의 최종 답은 $\\frac{\\pi}{3}(2\\sqrt2-1)$ 이지만, 각주 자신의 중간식 $2\\pi\\int_1^2\\frac{\\sqrt u}{2}du$ 를 계산해도 $\\frac{2\\pi}{3}(2\\sqrt2-1)\\approx3.83$ 이다. 각주의 마지막 계산 실수로 보인다.",
"sec": "14.5",
"g": [
[
"fig-p5",
539,
366,
"곡면 $z=xy$ 중 원기둥면 $x^2+y^2=1$ 안쪽 부분"
]
]
},
"6": {
"c": "c1472",
"s": [
[
"반지름",
"r^2=1+z^2,\\quad -1\\le z\\le1"
],
[
"원기둥좌표 ($z$ 바깥)",
"V=\\int_0^{2\\pi}\\!\\int_{-1}^{1}\\!\\int_0^{\\sqrt{1+z^2}}r\\,dr\\,dz\\,d\\theta=2\\pi\\int_{-1}^{1}\\frac{1+z^2}{2}dz=\\pi\\Big(2+\\tfrac23\\Big)=\\frac{8\\pi}{3}"
]
],
"q": "평면 $z=1,\\ z=-1$ 과 곡면 $x^2+y^2-z^2=1$ 로 둘러싸인 입체의 부피를 구하라.",
"a": "$\\dfrac{8\\pi}{3}$",
"sec": "14.7",
"g": [
[
"fig-p6",
760,
438,
"일엽쌍곡면과 평면 $z=\\pm1$ 로 둘러싸인 입체"
]
]
},
"7": {
"c": "c1422",
"s": [
[
"영역",
"0\\le x\\le y\\le\\pi \\;\\Rightarrow\\; \\int_0^{\\pi}\\frac{\\cos y}{y}\\int_0^{y}x\\,dx\\,dy=\\int_0^{\\pi}\\frac y2\\cos y\\,dy"
],
[
"부분적분",
"\\tfrac12\\big[y\\sin y+\\cos y\\big]_0^{\\pi}=\\tfrac12(-1-1)=-1"
]
],
"q": "$\\displaystyle\\int_0^{\\pi}\\!\\int_x^{\\pi}\\frac{x\\cos y}{y}\\,dy\\,dx$ 를 구하라.",
"a": "$-1$",
"sec": "14.2",
"g": [
[
"svg",
"g7",
"영역 $0\\le x\\le y\\le\\pi$: 순서를 바꾸면 $0\\le x\\le y,\\ 0\\le y\\le\\pi$"
]
]
},
"8": {
"c": "c1431",
"s": [
[
"극좌표 (가우스 적분)",
"\\Big(\\int_{-\\infty}^{\\infty}e^{-x^2}dx\\Big)^2=\\int_0^{2\\pi}\\!\\int_0^{\\infty}e^{-r^2}r\\,dr\\,d\\theta=\\pi \\;\\Rightarrow\\; \\int_{-\\infty}^{\\infty}e^{-x^2}dx=\\sqrt\\pi"
],
[
"부분적분 $u=x,\\ dv=xe^{-x^2}dx$",
"\\int_{-\\infty}^{\\infty}x\\cdot xe^{-x^2}dx=\\Big[-\\tfrac x2e^{-x^2}\\Big]_{-\\infty}^{\\infty}+\\tfrac12\\int_{-\\infty}^{\\infty}e^{-x^2}dx=\\frac{\\sqrt\\pi}{2}"
]
],
"q": "$\\displaystyle\\int_{-\\infty}^{\\infty}x^2e^{-x^2}\\,dx$ 를 구하라.",
"a": "$\\dfrac{\\sqrt\\pi}{2}$",
"sec": "14.3"
},
"9": {
"c": "c1482",
"s": [
[
"구면좌표 ($\\phi\\le\\frac{\\pi}{4}$)",
"V=\\int_0^{2\\pi}\\!\\int_0^{\\pi/4}\\!\\int_0^7\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta=2\\pi\\Big(1-\\tfrac{\\sqrt2}{2}\\Big)\\frac{343}{3}=\\frac{343(2-\\sqrt2)\\pi}{3}"
],
[
"원기둥좌표 (교선 $r=\\frac{7}{\\sqrt2}$)",
"V=\\int_0^{2\\pi}\\!\\int_0^{7/\\sqrt2}\\!\\int_r^{\\sqrt{49-r^2}}r\\,dz\\,dr\\,d\\theta=2\\pi\\Big[-\\tfrac13(49-r^2)^{3/2}-\\tfrac{r^3}{3}\\Big]_0^{7/\\sqrt2}"
],
[
"계산",
"=\\frac{2\\pi}{3}\\Big(343-2\\cdot\\frac{343}{2\\sqrt2}\\Big)=\\frac{2\\pi\\cdot343}{3}\\Big(1-\\frac{1}{\\sqrt2}\\Big)=\\frac{343(2-\\sqrt2)\\pi}{3}"
]
],
"q": "구면 $x^2+y^2+z^2=49$ 와 추면 $z=\\sqrt{x^2+y^2}$ 로 나뉜 두 부분 중 작은 쪽의 부피를 구면좌표와 원기둥좌표로 각각 구하라.",
"a": "$\\dfrac{343(2-\\sqrt2)\\pi}{3}$",
"sec": "14.8",
"g": [
[
"fig-p9",
760,
383,
"작은 쪽: 원뿔 안쪽의 아이스크림콘 모양 ($0\\le\\phi\\le\\pi/4$)"
]
]
},
"10": {
"c": "c1421",
"s": [
[
"Type I",
"T=\\{0\\le x\\le 6,\\ 0\\le y\\le 3-\\tfrac{x}{2}\\}"
],
[
"반복적분",
"\\int_0^6 x\\Big(3-\\tfrac x2\\Big)dx=\\Big[\\tfrac{3x^2}{2}-\\tfrac{x^3}{6}\\Big]_0^6=54-36=18"
]
],
"q": "$T$ 가 $x$축, $y$축, 직선 $x+2y=6$ 으로 둘러싸인 삼각형일 때 $\\displaystyle\\iint_T x\\,dx\\,dy$ 를 구하라.",
"a": "$18$",
"n": "원본 각주의 답은 9. 계산하면 18이고, 9는 $\\iint_T y\\,dA=\\int_0^6\\tfrac12(3-\\tfrac x2)^2dx$ 의 값이다. 각주 오타로 보인다.",
"f": "f10",
"sec": "14.2"
},
"11": {
"c": "c1472",
"s": [
[
"교선",
"2x^2+y^2=12-x^2-2y^2\\Rightarrow x^2+y^2=4\\ (r=2)"
],
[
"높이",
"(12-x^2-2y^2)-(2x^2+y^2)=12-3r^2"
],
[
"원기둥좌표",
"\\int_0^{2\\pi}\\!\\int_0^2 r\\,(12-3r^2)\\,r\\,dr\\,d\\theta=2\\pi\\Big[4r^3-\\tfrac35r^5\\Big]_0^2=2\\pi\\Big(32-\\tfrac{96}{5}\\Big)=\\frac{128\\pi}{5}"
]
],
"q": "$T$ 가 곡면 $z=2x^2+y^2$ 과 $z=12-x^2-2y^2$ 사이 입체일 때 $\\displaystyle\\iiint_T\\sqrt{x^2+y^2}\\,dV$ 를 구하라.",
"a": "$\\dfrac{128\\pi}{5}$",
"n": "위·아래 곡면 각각은 $\\theta$ 에 따라 달라도 그 차이 $12-3r^2$ 는 $\\theta$ 와 무관하다.",
"sec": "14.7",
"g": [
[
"fig-p11",
678,
514,
"두 곡면의 교선(빨강)을 $xy$평면에 내리면 원 $r=2$"
]
]
},
"12": {
"c": "c1451",
"s": [
[
"(5)번 풀이와 동일",
"A=\\int_0^{2\\pi}\\!\\int_0^1\\sqrt{1+r^2}\\,r\\,dr\\,d\\theta=\\frac{2\\pi}{3}(2\\sqrt2-1)"
]
],
"q": "(5)번과 같은 문제: 곡면 $z=xy$ 중 원기둥면 $x^2+y^2=1$ 내부에 놓인 부분의 넓이.",
"a": "$\\dfrac{2\\pi}{3}(2\\sqrt2-1)$",
"n": "원본에 같은 문제가 두 번 실려 있다. 각주 답 불일치도 (5)와 같다.",
"sec": "14.5",
"g": [
[
"fig-p5",
539,
366,
"곡면 $z=xy$ 중 원기둥면 $x^2+y^2=1$ 안쪽 부분"
]
]
},
"13": {
"c": "c1482",
"s": [
[
"원기둥좌표 ($z$ 바깥, 단면 원판 $r^2\\le25-z^2$)",
"V=\\int_{\\sqrt5}^{5}\\pi(25-z^2)\\,dz=\\pi\\Big[25z-\\tfrac{z^3}{3}\\Big]_{\\sqrt5}^{5}"
],
[
"계산",
"\\pi\\Big[\\tfrac{250}{3}-\\Big(25\\sqrt5-\\tfrac{5\\sqrt5}{3}\\Big)\\Big]=\\frac{\\pi}{3}(250-70\\sqrt5)=\\frac{2\\pi}{3}(125-35\\sqrt5)"
]
],
"q": "$x^2+y^2+z^2\\le25,\\ z\\ge\\sqrt5$ 인 입체의 부피를 구하라.",
"a": "$\\dfrac{2\\pi}{3}(125-35\\sqrt5)$",
"n": "구면좌표로 하면 $0\\le\\phi\\le\\arccos\\frac{1}{\\sqrt5},\\ \\frac{\\sqrt5}{\\cos\\phi}\\le\\rho\\le5$ 이고 값은 같다.",
"sec": "14.8",
"g": [
[
"fig-p13",
528,
429,
"구 $\\rho\\le5$ 중 평면 $z=\\sqrt5$ 위쪽 뚜껑"
]
]
},
"14": {
"c": "c1422",
"s": [
[
"순서 바꾸기 ($0\\le y\\le x\\le1$)",
"\\int_0^1\\frac{x}{1+x^4}\\,dx"
],
[
"$u=x^2$",
"\\tfrac12\\int_0^1\\frac{du}{1+u^2}=\\tfrac12\\arctan 1=\\tfrac{\\pi}{8}"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_y^1\\frac{1}{1+x^4}\\,dx\\,dy$ 를 구하라.",
"a": "$\\dfrac{\\pi}{8}$",
"sec": "14.2",
"g": [
[
"svg",
"f2",
"영역 $0\\le y\\le x\\le1$: 순서를 바꾸면 $0\\le y\\le x,\\ 0\\le x\\le1$"
]
]
},
"15": {
"c": "c1431",
"s": [
[
"영역",
"\\text{1사분면 단위원판: } 0\\le\\theta\\le\\tfrac{\\pi}{2},\\ 0\\le r\\le1"
],
[
"극좌표",
"\\int_0^{\\pi/2}\\!\\int_0^1\\sin(r^2)\\,r\\,dr\\,d\\theta=\\frac{\\pi}{2}\\Big[-\\tfrac12\\cos r^2\\Big]_0^1=\\frac{\\pi(1-\\cos1)}{4}"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_0^{\\sqrt{1-y^2}}\\sin(x^2+y^2)\\,dx\\,dy$ 를 구하라.",
"a": "$\\dfrac{\\pi(1-\\cos1)}{4}$",
"sec": "14.3",
"g": [
[
"svg",
"g15",
"영역: 1사분면 단위원판"
]
]
},
"16": {
"c": "c1462",
"s": [
[
"(28)번 풀이와 동일",
"V=\\int_0^1\\!\\int_0^{\\sqrt{1-x^2}}\\!\\int_0^{\\sqrt{1-x^2}}dz\\,dy\\,dx=\\int_0^1(1-x^2)\\,dx=\\tfrac23"
]
],
"q": "(28)번과 같은 문제: 1팔분공간에서 원기둥 $x^2+y^2=1$ 과 $x^2+z^2=1$ 의 공통 내부 부피(삼중적분).",
"a": "$\\dfrac23$",
"n": "원본에 같은 문제가 두 번 실려 있다.",
"sec": "14.6",
"g": [
[
"fig-p16",
682,
550,
"1팔분공간에서 두 원기둥의 공통 내부"
]
]
},
"17": {
"c": "c1463",
"s": [
[
"영역",
"0\\le x\\le1,\\ -1\\le y\\le0,\\ 0\\le z\\le y^2"
],
[
"$y$ (안쪽)",
"z\\le y^2,\\ y\\le0\\Rightarrow -1\\le y\\le-\\sqrt z"
],
[
"$x$",
"x\\text{ 는 독립: } 0\\le x\\le1"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_{-1}^{0}\\!\\int_0^{y^2}dz\\,dy\\,dx=\\int_0^1\\!\\int_0^A\\!\\int_{-1}^{B}dy\\,dx\\,dz$ 일 때 $A,B$ 를 구하라.",
"a": "$A=1,\\ B=-\\sqrt z$",
"sec": "14.6",
"g": [
[
"fig-p17",
601,
509,
"$0\\le x\\le1,\\ -1\\le y\\le0$ 위, 곡면 $z=y^2$ 아래 입체"
]
]
},
"18": {
"c": "c1472",
"s": [
[
"범위",
"0\\le z\\le r^2,\\ 0\\le r\\le2"
],
[
"원기둥좌표",
"\\int_0^{2\\pi}\\!\\int_0^2\\frac{r^4}{2}\\,r\\,dr\\,d\\theta=2\\pi\\cdot\\frac12\\cdot\\frac{2^6}{6}=\\frac{32\\pi}{3}"
]
],
"q": "$T$ 가 포물면 $z=x^2+y^2$, 원기둥면 $x^2+y^2=4$, $xy$평면으로 둘러싸인 입체일 때 $\\displaystyle\\iiint_T z\\,dV$ 를 구하라.",
"a": "$\\dfrac{32\\pi}{3}$",
"sec": "14.7",
"g": [
[
"fig-p18",
488,
546,
"포물면 아래, 원기둥 $r=2$ 안쪽, $xy$평면 위"
]
]
},
"19": {
"c": "c1433",
"s": [
[
"경계",
"x^2+y^2=2x\\Leftrightarrow r=2\\cos\\theta,\\ -\\tfrac{\\pi}{2}\\le\\theta\\le\\tfrac{\\pi}{2}"
],
[
"극좌표 부피",
"V=\\int_{-\\pi/2}^{\\pi/2}\\!\\int_0^{2\\cos\\theta}r\\cdot r\\,dr\\,d\\theta=\\frac83\\int_{-\\pi/2}^{\\pi/2}\\cos^3\\theta\\,d\\theta=\\frac83\\cdot\\frac43=\\frac{32}{9}"
]
],
"q": "추면 $z=\\sqrt{x^2+y^2}$ 아래, $xy$평면 위, 원기둥면 $x^2+y^2=2x$ 내부에 있는 입체의 부피를 구하라.",
"a": "$\\dfrac{32}{9}$",
"f": "f19",
"sec": "14.3",
"g": [
[
"fig-p19",
543,
507,
"원뿔 아래, 원기둥 $x^2+y^2=2x$ 안쪽 입체"
]
]
},
"20": {
"c": "c1482",
"s": [
[
"범위 (각주의 적분식과 같은 해석: 구 안쪽, 원뿔 아래)",
"\\phi\\ge\\tfrac{\\pi}{4},\\quad \\phi\\le\\tfrac{\\pi}{2},\\quad 0\\le\\rho\\le2\\cos\\phi"
],
[
"구면좌표",
"V=\\int_0^{2\\pi}\\!\\int_{\\pi/4}^{\\pi/2}\\frac{8\\cos^3\\phi}{3}\\sin\\phi\\,d\\phi\\,d\\theta=\\frac{16\\pi}{3}\\Big[-\\frac{\\cos^4\\phi}{4}\\Big]_{\\pi/4}^{\\pi/2}=\\frac{16\\pi}{3}\\cdot\\frac1{16}=\\frac{\\pi}{3}"
]
],
"q": "추면 $z=\\sqrt{x^2+y^2}$ 아래, 구면 $\\rho=2\\cos\\phi$ 위에 놓여 있는 입체의 부피를 구하시오.",
"a": "$\\dfrac{\\pi}{3}$",
"sec": "14.8",
"g": [
[
"fig-p20",
618,
495,
"구 $\\rho=2\\cos\\phi$ 안쪽 중 원뿔 $\\phi=\\pi/4$ 아래 부분 (교선 $z=1$)"
]
]
},
"21": {
"c": "c1451",
"s": [
[
"윗부분 $z=\\sqrt{1-x^2}$",
"z_x=\\frac{-x}{\\sqrt{1-x^2}},\\ z_y=0 \\;\\Rightarrow\\; \\sqrt{1+z_x^2}=\\frac{1}{\\sqrt{1-x^2}}"
],
[
"곡면넓이",
"A_{\\text{위}}=\\int_{-1}^{1}\\!\\int_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}}\\frac{dy\\,dx}{\\sqrt{1-x^2}}=\\int_{-1}^{1}2\\,dx=4"
],
[
"아래도 같음",
"A=2\\cdot4=8"
]
],
"q": "원기둥면 $x^2+y^2=1$ 의 내부에 놓이는 원기둥면 $x^2+z^2=1$ 부분의 넓이를 구하라.",
"a": "$8$",
"sec": "14.5",
"g": [
[
"fig-p21",
526,
523,
"원기둥 $x^2+z^2=1$ 중 원기둥 $x^2+y^2=1$ 안쪽 부분 (위·아래 두 장)"
]
]
},
"22": {
"c": "c1422",
"s": [
[
"순서 바꾸기 ($0\\le x\\le y\\le\\pi$)",
"\\int_0^{\\pi}\\frac{\\sin y}{y}\\Big(\\int_0^{y}dx\\Big)dy=\\int_0^{\\pi}\\sin y\\,dy=2"
]
],
"q": "$\\displaystyle\\int_0^{\\pi}\\!\\int_x^{\\pi}\\frac{\\sin y}{y}\\,dy\\,dx$ 를 구하라.",
"a": "$2$",
"sec": "14.2",
"g": [
[
"svg",
"g7",
"영역 $0\\le x\\le y\\le\\pi$: 순서를 바꾸면 $0\\le x\\le y,\\ 0\\le y\\le\\pi$"
]
]
},
"23": {
"c": "c1462",
"s": [
[
"형태 1 ($z$ 먼저)",
"x^2\\le z\\le 2x^2,\\qquad D:\\ x^2\\le y\\le 4-x^2\\ (|x|\\le\\sqrt2)"
],
[
"부피",
"V=\\int_{-\\sqrt2}^{\\sqrt2}\\!\\int_{x^2}^{4-x^2}\\!\\int_{x^2}^{2x^2}dz\\,dy\\,dx=\\int_{-\\sqrt2}^{\\sqrt2}x^2(4-2x^2)\\,dx"
],
[
"계산",
"2\\Big[\\tfrac43x^3-\\tfrac25x^5\\Big]_0^{\\sqrt2}=2\\Big(\\tfrac{8\\sqrt2}{3}-\\tfrac{8\\sqrt2}{5}\\Big)=\\frac{32\\sqrt2}{15}"
]
],
"q": "포물주면 $z=x^2,\\ z=2x^2,\\ y=x^2,\\ y=4-x^2$ 으로 둘러싸인 입체의 부피를 구하라.",
"a": "$\\dfrac{32\\sqrt2}{15}$",
"sec": "14.6",
"g": [
[
"fig-p23",
659,
485,
"$z=x^2$ 과 $z=2x^2$ 사이, 밑면 $x^2\\le y\\le4-x^2$"
]
]
},
"24": {
"c": "c1432",
"s": [
[
"경계",
"y=\\sqrt{2x-x^2}\\Leftrightarrow r=2\\cos\\theta,\\qquad x=1\\Leftrightarrow r=\\sec\\theta,\\qquad \\sec\\theta=2\\cos\\theta\\Rightarrow\\theta=\\tfrac{\\pi}{4}"
],
[
"극좌표",
"\\int_0^{\\pi/4}\\!\\int_{\\sec\\theta}^{2\\cos\\theta}\\frac1r\\,r\\,dr\\,d\\theta=\\int_0^{\\pi/4}(2\\cos\\theta-\\sec\\theta)\\,d\\theta"
],
[
"계산",
"\\Big[2\\sin\\theta-\\ln|\\sec\\theta+\\tan\\theta|\\Big]_0^{\\pi/4}=\\sqrt2-\\ln(\\sqrt2+1)"
]
],
"q": "$\\displaystyle\\int_1^2\\!\\int_0^{\\sqrt{2x-x^2}}\\frac{1}{\\sqrt{x^2+y^2}}\\,dy\\,dx$ 를 구하라.",
"a": "$\\sqrt2-\\ln(1+\\sqrt2)$",
"f": "f24",
"sec": "14.3"
},
"25": {
"c": "c1463",
"s": [
[
"$xy$ 단면",
"2y\\le x\\le2,\\ 0\\le y\\le1\\ \\Leftrightarrow\\ 0\\le y\\le\\tfrac x2,\\ 0\\le x\\le2"
]
],
"q": "$\\displaystyle\\int_0^4\\!\\int_0^1\\!\\int_{2y}^{2}dx\\,dy\\,dz=\\int_0^4\\!\\int_0^A\\!\\int_0^B dy\\,dx\\,dz$ 일 때 $A,B$ 를 구하라.",
"a": "$A=2,\\ B=\\dfrac x2$",
"sec": "14.6",
"g": [
[
"fig-p25",
596,
663,
"밑면 $0\\le y\\le1,\\ 2y\\le x\\le2$ 인 높이 4 기둥"
]
]
},
"26": {
"c": "c1472",
"s": [
[
"범위",
"0\\le z\\le 4-r^2,\\ 0\\le r\\le2"
],
[
"원기둥좌표",
"\\int_0^{2\\pi}\\!\\int_0^2\\frac{(4-r^2)^2}{2}r\\,dr\\,d\\theta\\overset{u=4-r^2}{=}2\\pi\\cdot\\frac14\\int_0^4u^2du=\\frac{32\\pi}{3}"
]
],
"q": "$T$ 가 곡면 $z=4-x^2-y^2$ 과 $xy$평면으로 둘러싸인 입체일 때 $\\displaystyle\\iiint_T z\\,dV$ 를 구하라.",
"a": "$\\dfrac{32\\pi}{3}$",
"sec": "14.7",
"g": [
[
"14-096",
658,
596,
"포물면 $z=4-x^2-y^2$ 과 $xy$평면으로 둘러싸인 입체 (슬라이드 14.7 예제와 같은 입체)"
]
]
},
"27": {
"c": "c1451",
"s": [
[
"곡면넓이",
"z_x^2+z_y^2=\\frac{4x^2+4y^2}{x^2+y^2}=4 \\;\\Rightarrow\\; \\sqrt{1+4}=\\sqrt5"
],
[
"밑면 $2\\le 2r\\le 6$",
"A=\\sqrt5\\cdot\\pi(3^2-1^2)=8\\sqrt5\\,\\pi"
]
],
"q": "추면 $z=2\\sqrt{x^2+y^2}$ 중 평면 $z=2$ 와 $z=6$ 사이 부분의 넓이를 구하라.",
"a": "$8\\sqrt5\\,\\pi$",
"sec": "14.5",
"g": [
[
"fig-p27",
566,
524,
"원뿔 $z=2r$ 중 $2\\le z\\le6$ 부분 ($1\\le r\\le3$)"
]
]
},
"28": {
"c": "c1462",
"s": [
[
"형태 1",
"0\\le z\\le\\sqrt{1-x^2},\\qquad D:\\ 0\\le y\\le\\sqrt{1-x^2},\\ 0\\le x\\le1"
],
[
"부피",
"V=\\int_0^1\\!\\int_0^{\\sqrt{1-x^2}}\\!\\int_0^{\\sqrt{1-x^2}}dz\\,dy\\,dx=\\int_0^1(1-x^2)\\,dx=\\tfrac23"
]
],
"q": "1팔분공간에서 원기둥 $x^2+y^2=1$ 과 $x^2+z^2=1$ 의 공통 내부의 부피를 삼중적분으로 구하라.",
"a": "$\\dfrac23$",
"sec": "14.6",
"g": [
[
"fig-p16",
682,
550,
"1팔분공간에서 두 원기둥의 공통 내부"
]
]
},
"29": {
"c": "c1482",
"s": [
[
"범위",
"0\\le\\phi\\le\\tfrac{\\pi}{2},\\quad \\cos\\phi\\le\\rho\\le2"
],
[
"구면좌표",
"V=\\int_0^{2\\pi}\\!\\int_0^{\\pi/2}\\frac{8-\\cos^3\\phi}{3}\\sin\\phi\\,d\\phi\\,d\\theta=\\frac{2\\pi}{3}\\Big(8-\\frac14\\Big)=\\frac{31\\pi}{6}"
]
],
"q": "구면 $\\rho=\\cos\\phi$ 와 반구 $\\rho=2\\ (z\\ge0)$ 사이의 입체의 부피를 구하라.",
"a": "$\\dfrac{31\\pi}{6}$",
"sec": "14.8",
"g": [
[
"fig-p29",
590,
411,
"반구 $\\rho\\le2$ 안에서 작은 구 $\\rho=\\cos\\phi$ 를 뺀 부분"
]
]
},
"30": {
"c": "c1413",
"s": [
[
"푸비니 (안쪽 $y$)",
"\\int_{-1}^{3}(x^2+2x)\\,y\\,dy=(x^2+2x)\\Big[\\tfrac{y^2}{2}\\Big]_{-1}^{3}=4(x^2+2x)"
],
[
"바깥 $x$",
"\\int_0^2 4(x^2+2x)\\,dx=4\\Big(\\tfrac83+4\\Big)=\\tfrac{80}{3}"
]
],
"q": "$\\displaystyle\\int_0^2\\!\\int_{-1}^{3}(x^2y+2xy)\\,dy\\,dx$ 를 계산하라.",
"a": "$\\dfrac{80}{3}$",
"sec": "14.1"
},
"31": {
"c": "c1422",
"s": [
[
"영역",
"0\\le y\\le\\sqrt\\pi,\\quad 0\\le x\\le \\tfrac{y}{\\sqrt\\pi}"
],
[
"순서 바꾸기",
"\\int_0^{\\sqrt\\pi}\\frac{y}{\\sqrt\\pi}\\sin(y^2)\\,dy=\\frac{1}{\\sqrt\\pi}\\Big[-\\tfrac12\\cos(y^2)\\Big]_0^{\\sqrt\\pi}=\\frac{1}{\\sqrt\\pi}"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_{\\sqrt{\\pi}\\,x}^{\\sqrt{\\pi}}\\sin(y^2)\\,dy\\,dx$ 를 구하라.",
"a": "$\\dfrac{1}{\\sqrt{\\pi}}$",
"sec": "14.2",
"g": [
[
"svg",
"g31",
"영역 $0\\le x\\le1,\\ \\sqrt\\pi\\,x\\le y\\le\\sqrt\\pi$: 순서를 바꾸면 $0\\le x\\le y/\\sqrt\\pi$"
]
]
},
"32": {
"c": "c1433",
"s": [
[
"밑면",
"D:\\ x^2+(y-1)^2\\le1\\ \\ (r\\le 2\\sin\\theta,\\ 0\\le\\theta\\le\\pi)"
],
[
"대칭",
"V=\\iint_D(4-x)\\,dA=4\\cdot\\pi-\\iint_D x\\,dA=4\\pi-0"
],
[
"극좌표 확인",
"\\int_0^{\\pi}\\!\\int_0^{2\\sin\\theta}(4-r\\cos\\theta)r\\,dr\\,d\\theta=\\int_0^{\\pi}\\big(8\\sin^2\\theta-\\tfrac83\\sin^3\\theta\\cos\\theta\\big)d\\theta=4\\pi-0"
]
],
"q": "$xy$평면, 평면 $z=4-x$, 원기둥 $x^2+(y-1)^2=1$ 로 둘러싸인 입체의 부피를 구하라.",
"a": "$4\\pi$",
"f": "f32",
"sec": "14.3",
"g": [
[
"fig-p32",
514,
597,
"원기둥 $x^2+(y-1)^2=1$ 안, 평면 $z=4-x$ 아래"
]
]
},
"33": {
"c": "c1431",
"s": [
[
"영역",
"0\\le\\theta\\le\\tfrac{\\pi}{2},\\ 0\\le r\\le1"
],
[
"극좌표",
"\\int_0^{\\pi/2}\\!\\int_0^1\\frac{r}{1+r^2}\\,dr\\,d\\theta=\\frac{\\pi}{2}\\cdot\\tfrac12\\ln(1+r^2)\\Big|_0^1=\\frac{\\pi\\ln2}{4}"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_0^{\\sqrt{1-x^2}}\\frac{1}{1+x^2+y^2}\\,dy\\,dx$ 를 구하라.",
"a": "$\\dfrac{\\pi\\ln 2}{4}$",
"sec": "14.3",
"g": [
[
"svg",
"g15",
"영역: 1사분면 단위원판"
]
]
},
"34": {
"c": "c1433",
"s": [
[
"경계",
"x^2+(y-1)^2=1\\Leftrightarrow r=2\\sin\\theta,\\qquad -\\sqrt{4-r^2}\\le z\\le\\sqrt{4-r^2}"
],
[
"대칭 ($z$ 위아래, $\\theta=\\frac{\\pi}{2}$ 좌우)",
"V=4\\int_0^{\\pi/2}\\!\\int_0^{2\\sin\\theta}\\sqrt{4-r^2}\\,r\\,dr\\,d\\theta"
],
[
"안쪽 적분",
"\\int_0^{2\\sin\\theta}\\sqrt{4-r^2}\\,r\\,dr=\\Big[-\\tfrac13(4-r^2)^{3/2}\\Big]_0^{2\\sin\\theta}=\\tfrac83(1-\\cos^3\\theta)"
],
[
"바깥 적분",
"V=\\frac{32}{3}\\int_0^{\\pi/2}(1-\\cos^3\\theta)\\,d\\theta=\\frac{32}{3}\\Big(\\frac{\\pi}{2}-\\frac23\\Big)=\\frac{16\\pi}{3}-\\frac{64}{9}"
]
],
"q": "구 $x^2+y^2+z^2\\le4$ 와 원기둥 $x^2+(y-1)^2\\le1$ 의 공통부분의 부피를 구하라.",
"a": "$\\dfrac{16\\pi}{3}-\\dfrac{64}{9}$",
"n": "$\\cos^3\\theta$ 는 $\\theta\\in[0,\\pi/2]$ 에서만 $|\\cos\\theta|^3$ 와 같으므로 반드시 $[0,\\pi/2]$ 로 잘라 2배한다.",
"f": "f34",
"sec": "14.3",
"g": [
[
"fig-p34",
533,
512,
"구 $\\rho\\le2$ 중 원기둥 $r\\le2\\sin\\theta$ 안쪽 (위·아래 대칭)"
]
]
},
"35": {
"c": "c1482",
"s": [
[
"구",
"x^2+y^2+z^2=2z\\Leftrightarrow\\rho=2\\cos\\phi"
],
[
"원뿔",
"z\\ge 2r\\Leftrightarrow\\tan\\phi\\le\\tfrac12:\\ 0\\le\\phi\\le\\alpha,\\ \\ \\cos\\alpha=\\tfrac{2}{\\sqrt5}"
],
[
"구면좌표",
"V=\\int_0^{2\\pi}\\!\\int_0^{\\alpha}\\!\\int_0^{2\\cos\\phi}\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta=\\frac{16\\pi}{3}\\int_0^{\\alpha}\\cos^3\\phi\\sin\\phi\\,d\\phi"
],
[
"계산",
"\\frac{16\\pi}{3}\\cdot\\frac{1-\\cos^4\\alpha}{4}=\\frac{4\\pi}{3}\\Big(1-\\frac{16}{25}\\Big)=\\frac{12\\pi}{25}"
]
],
"q": "$x^2+y^2+(z-1)^2\\le1$ 이고 $z\\ge2\\sqrt{x^2+y^2}$ 인 입체의 부피를 구하라.",
"a": "$\\dfrac{12\\pi}{25}$",
"sec": "14.8",
"g": [
[
"fig-p35",
655,
510,
"구 안쪽, 원뿔 $z=2r$ 위쪽 ($0\\le\\phi\\le\\alpha$)"
]
]
},
"36": {
"c": "c1423",
"s": [
[
"영역 나누기 (대칭)",
"\\iint_{[0,1]^2}f=\\iint_{y\\le x}x\\,dA+\\iint_{x\\lt y}y\\,dA=2\\iint_{y\\le x}x\\,dA"
],
[
"반복적분",
"2\\int_0^1\\!\\int_0^{x}x\\,dy\\,dx=2\\int_0^1x^2dx=\\tfrac23"
]
],
"q": "$f(x,y)=\\begin{cases}x & (x\\ge y)\\\\ y & (x\\lt y)\\end{cases}$ 일 때 $\\displaystyle\\int_0^1\\!\\int_0^1 f(x,y)\\,dx\\,dy$ 를 구하라.",
"a": "$\\dfrac23$",
"sec": "14.2",
"g": [
[
"svg",
"g36",
"$y=x$ 를 경계로 두 부분으로 나눠 적분"
]
]
},
"37": {
"c": "c1422",
"s": [
[
"영역",
"y^2\\le x\\le1,\\ 0\\le y\\le 1 \\;\\Leftrightarrow\\; 0\\le y\\le\\sqrt x,\\ 0\\le x\\le 1"
],
[
"순서 바꾸기",
"\\int_0^1\\!\\int_0^{\\sqrt x}\\sqrt x\\,e^{\\sqrt x y}\\,dy\\,dx=\\int_0^1\\Big[e^{\\sqrt x y}\\Big]_0^{\\sqrt x}dx=\\int_0^1(e^x-1)\\,dx=e-2"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_{y^2}^{1}\\sqrt{x}\\,e^{\\sqrt{x}\\,y}\\,dx\\,dy$ 를 구하라.",
"a": "$e-2$",
"sec": "14.2",
"g": [
[
"svg",
"g37",
"영역 $y^2\\le x\\le1$: 순서를 바꾸면 $0\\le y\\le\\sqrt x,\\ 0\\le x\\le1$"
]
]
},
"38": {
"c": "c1472",
"s": [
[
"교선",
"r^2=36-3r^2\\Rightarrow r=3"
],
[
"원기둥좌표",
"V=\\int_0^{2\\pi}\\!\\int_0^3(36-4r^2)\\,r\\,dr\\,d\\theta=2\\pi\\big[18r^2-r^4\\big]_0^3=2\\pi(162-81)=162\\pi"
]
],
"q": "포물면 $z=x^2+y^2$ 과 $z=36-3x^2-3y^2$ 사이 입체의 부피를 구하라.",
"a": "$162\\pi$",
"sec": "14.7",
"g": [
[
"fig-p38",
696,
509,
"두 포물면의 교선은 $r=3,\\ z=9$"
]
]
},
"39": {
"c": "c1451",
"s": [
[
"곡면넓이 $\\iint\\sqrt{1+z_x^2+z_y^2}\\,dA$",
"z=5-x+2y:\\ \\sqrt{1+1+4}=\\sqrt6"
],
[
"밑면 넓이",
"\\iint_D dA=\\int_0^1(\\sqrt x-x^2)\\,dx=\\tfrac23-\\tfrac13=\\tfrac13"
],
[
"결과",
"A=\\sqrt6\\cdot\\tfrac13=\\tfrac{\\sqrt6}{3}"
]
],
"q": "평면 $x-2y+z=5$ 중 포물주면 $y=x^2$ 과 $x=y^2$ 에 의해 잘린 부분의 넓이를 구하라.",
"a": "$\\dfrac{\\sqrt6}{3}$",
"f": "f39",
"sec": "14.5"
},
"40": {
"c": "c1463",
"s": [
[
"영역",
"0\\le x\\le2,\\ \\ 2-x\\le y\\le2,\\ \\ 0\\le z\\le\\tfrac{x+y-2}{2}\\ \\Leftrightarrow\\ x+y\\ge 2+2z"
],
[
"$x$ (안쪽)",
"2+2z-y\\le x\\le 2"
],
[
"$y$ ($z$ 고정)",
"2+2z-y\\le2\\Rightarrow y\\ge 2z:\\quad 2z\\le y\\le 2"
],
[
"$z$",
"x=y=2\\text{ 에서 최대 } z=1:\\quad 0\\le z\\le1"
]
],
"q": "$\\displaystyle\\int_0^2\\!\\int_{2-x}^{2}\\!\\int_0^{(x+y-2)/2}f\\,dz\\,dy\\,dx=\\int_0^1\\!\\int_A^B\\!\\int_C^2 f\\,dx\\,dy\\,dz$ 일 때 $A,B,C$ 를 구하라.",
"a": "$A=2z,\\ B=2,\\ C=2+2z-y$",
"sec": "14.6",
"g": [
[
"fig-p40",
671,
578,
"$x+y\\ge2+2z$, $x,y\\le2$, $z\\ge0$ 인 사면체"
]
]
},
"41": {
"c": "c1432",
"s": [
[
"경계",
"(x+1)^2+y^2=1\\Leftrightarrow r=-2\\cos\\theta\\ \\ (\\tfrac{\\pi}{2}\\le\\theta\\le\\pi \\text{에서만 } r\\ge0)"
],
[
"극좌표, $\\theta=\\frac{\\pi}{2}$ 에서 나눔",
"\\iint_R y\\,dA=\\int_0^{\\pi/2}\\!\\int_0^{1-\\cos\\theta}r^2\\sin\\theta\\,dr\\,d\\theta+\\int_{\\pi/2}^{\\pi}\\!\\int_{-2\\cos\\theta}^{1-\\cos\\theta}r^2\\sin\\theta\\,dr\\,d\\theta"
],
[
"$u=1-\\cos\\theta$",
"\\int_0^1\\tfrac{u^3}{3}du+\\int_1^2\\tfrac{u^3}{3}du+\\int_{\\pi/2}^{\\pi}\\tfrac{8\\cos^3\\theta\\sin\\theta}{3}d\\theta=\\tfrac{1}{12}+\\tfrac{15}{12}-\\tfrac23=\\tfrac23"
]
],
"q": "$R$ 이 심장형 $r=1-\\cos\\theta$ 의 안쪽, 원 $(x+1)^2+y^2=1$ 의 바깥쪽, $y\\ge0$ 인 영역일 때 $\\displaystyle\\iint_R y\\,dA$ 를 구하라.",
"a": "$\\dfrac23$",
"f": "f41",
"sec": "14.3"
},
"42": {
"c": "c1482",
"s": [
[
"범위",
"\\tan\\phi=\\tfrac{1}{\\sqrt3}\\Rightarrow 0\\le\\phi\\le\\tfrac{\\pi}{6},\\qquad 0\\le\\rho\\le2\\cos\\phi"
],
[
"구면좌표",
"\\int_0^{2\\pi}\\!\\int_0^{\\pi/6}\\!\\int_0^{2\\cos\\phi}\\rho\\cdot\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta=2\\pi\\int_0^{\\pi/6}4\\cos^4\\phi\\sin\\phi\\,d\\phi"
],
[
"계산",
"8\\pi\\Big[-\\frac{\\cos^5\\phi}{5}\\Big]_0^{\\pi/6}=\\frac{8\\pi}{5}\\Big(1-\\big(\\tfrac{\\sqrt3}{2}\\big)^5\\Big)=\\frac{8\\pi}{5}\\Big(1-\\frac{9\\sqrt3}{32}\\Big)"
]
],
"q": "$T$ 가 추면 $z=\\sqrt3\\,r$ 위, 구면 $r^2+(z-1)^2=1$ 내부인 입체일 때 $\\displaystyle\\iiint_T\\sqrt{x^2+y^2+z^2}\\,dV$ 를 구하라.",
"a": "$\\dfrac{8\\pi}{5}\\Big(1-\\dfrac{9\\sqrt3}{32}\\Big)$",
"sec": "14.8",
"g": [
[
"fig-p42",
561,
523,
"구 안쪽, 원뿔 $z=\\sqrt3\\,r$ 위쪽 ($0\\le\\phi\\le\\pi/6$)"
]
]
},
"43": {
"c": "c1422",
"s": [
[
"영역",
"0\\le y\\le \\tfrac x2,\\ 0\\le x\\le\\pi"
],
[
"순서 바꾸기",
"\\int_0^{\\pi}\\frac{\\sin x}{x}\\cdot\\frac x2\\,dx=\\tfrac12\\int_0^{\\pi}\\sin x\\,dx=1"
]
],
"q": "$\\displaystyle\\int_0^{\\pi/2}\\!\\int_{2y}^{\\pi}\\frac{\\sin x}{x}\\,dx\\,dy$ 를 구하라.",
"a": "$1$",
"sec": "14.2",
"g": [
[
"svg",
"g43",
"영역 $2y\\le x\\le\\pi$: 순서를 바꾸면 $0\\le y\\le x/2,\\ 0\\le x\\le\\pi$"
]
]
},
"44": {
"c": "c1431",
"s": [
[
"영역",
"\\text{1사분면 전체: } 0\\le\\theta\\le\\tfrac{\\pi}{2},\\ 0\\le r<\\infty"
],
[
"극좌표",
"\\int_0^{\\pi/2}\\!\\int_0^{\\infty}\\frac{r}{(1+r^2)^3}\\,dr\\,d\\theta=\\frac{\\pi}{2}\\Big[-\\frac{1}{4(1+r^2)^2}\\Big]_0^{\\infty}=\\frac{\\pi}{2}\\cdot\\frac14=\\frac{\\pi}{8}"
]
],
"q": "$\\displaystyle\\int_0^{\\infty}\\!\\int_0^{\\infty}\\frac{1}{(1+x^2+y^2)^3}\\,dx\\,dy$ 를 구하라.",
"a": "$\\dfrac{\\pi}{8}$",
"sec": "14.3"
},
"45": {
"c": "c1481",
"s": [
[
"영역",
"z\\ge0,\\ r^2+z^2\\le2:\\ \\text{반지름 }\\sqrt2\\text{ 인 윗반구}\\Rightarrow 0\\le\\phi\\le\\tfrac{\\pi}{2},\\ 0\\le\\rho\\le\\sqrt2"
],
[
"적분함수",
"r^2\\,dz\\,dr\\,d\\theta=r\\cdot(r\\,dz\\,dr\\,d\\theta)=r\\,dV"
],
[
"구면좌표 $dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$",
"r\\,dV=(\\rho\\sin\\phi)\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta=\\rho^3\\sin^2\\phi\\,d\\rho\\,d\\phi\\,d\\theta"
]
],
"q": "$\\displaystyle\\int_0^{\\pi}\\!\\int_0^{\\sqrt2}\\!\\int_0^{\\sqrt{2-r^2}}r^2\\,dz\\,dr\\,d\\theta=\\int_0^{\\pi}\\!\\int_0^A\\!\\int_0^B C\\,d\\rho\\,d\\phi\\,d\\theta$ 일 때 $A,B,C$ 를 구하라.",
"a": "$A=\\dfrac{\\pi}{2},\\ B=\\sqrt2,\\ C=\\rho^3\\sin^2\\phi$",
"sec": "14.8",
"g": [
[
"fig-p45",
478,
468,
"반지름 $\\sqrt2$ 인 윗반구 중 $0\\le\\theta\\le\\pi$ 쪽 절반"
]
]
},
"46": {
"c": "c1482",
"s": [
[
"영역",
"\\text{반지름 2 윗반구: } 0\\le\\rho\\le2,\\ 0\\le\\phi\\le\\tfrac{\\pi}{2}"
],
[
"구면좌표",
"\\int_0^{2\\pi}\\!\\int_0^{\\pi/2}\\!\\int_0^2\\rho^2\\cdot\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta=2\\pi\\cdot1\\cdot\\frac{32}{5}=\\frac{64\\pi}{5}"
]
],
"q": "$\\displaystyle\\int_{-2}^{2}\\!\\int_{-\\sqrt{4-x^2}}^{\\sqrt{4-x^2}}\\!\\int_0^{\\sqrt{4-x^2-y^2}}(x^2+y^2+z^2)\\,dz\\,dy\\,dx$ 를 구하라.",
"a": "$\\dfrac{64\\pi}{5}$",
"sec": "14.8",
"g": [
[
"fig-p46",
463,
392,
"반지름 2 인 윗반구"
]
]
},
"47": {
"c": "c1463",
"s": [
[
"$z$ 먼저",
"\\int_0^1\\!\\int_{\\arcsin y}^{\\pi/2}\\cos x\\sqrt{1+\\cos^2x}\\,dx\\,dy"
],
[
"순서 바꾸기",
"\\arcsin y\\le x\\le\\tfrac{\\pi}{2},\\ 0\\le y\\le1\\Leftrightarrow 0\\le y\\le\\sin x,\\ 0\\le x\\le\\tfrac{\\pi}{2}"
],
[
"$u=1+\\cos^2x$",
"\\int_0^{\\pi/2}\\sin x\\cos x\\sqrt{1+\\cos^2x}\\,dx=\\frac12\\int_1^2\\sqrt u\\,du=\\frac{2\\sqrt2-1}{3}"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_{\\arcsin y}^{\\pi/2}\\!\\int_0^{\\cos x\\sqrt{1+\\cos^2x}}dz\\,dx\\,dy$ 를 구하라.",
"a": "$\\dfrac{2\\sqrt2-1}{3}$",
"sec": "14.6",
"g": [
[
"svg",
"g47",
"$xy$ 범위: $\\arcsin y\\le x\\le\\pi/2 \\Leftrightarrow 0\\le y\\le\\sin x$"
]
]
},
"48": {
"c": "c1462",
"s": [
[
"형태 1",
"0\\le z\\le 1-x,\\qquad D:\\ y^2\\le x\\le1,\\ -1\\le y\\le1"
],
[
"부피",
"V=\\int_{-1}^{1}\\!\\int_{y^2}^{1}(1-x)\\,dx\\,dy=\\int_{-1}^{1}\\frac{(1-y^2)^2}{2}dy=\\int_0^1(1-2y^2+y^4)\\,dy=\\frac{8}{15}"
]
],
"q": "평면 $z=0,\\ x+z=1$ 과 포물주면 $x=y^2$ 으로 둘러싸인 입체의 부피를 구하라.",
"a": "$\\dfrac{8}{15}$",
"f": "f48",
"sec": "14.6",
"g": [
[
"fig-p48",
660,
475,
"포물기둥 $x=y^2$, 평면 $x+z=1$, $z=0$ 으로 둘러싸인 입체"
]
]
},
"49": {
"c": "c1422",
"s": [
[
"영역",
"y\\ge 2x^{1/4}\\Leftrightarrow 0\\le x\\le \\tfrac{y^4}{16},\\quad 0\\le y\\le 2"
],
[
"순서 바꾸기",
"\\int_0^2\\frac{y^4/16}{1+y^5}\\,dy=\\frac{1}{80}\\Big[\\ln(1+y^5)\\Big]_0^2=\\frac{\\ln 33}{80}"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_{2\\sqrt[4]{x}}^{2}\\frac{1}{1+y^5}\\,dy\\,dx$ 를 구하라.",
"a": "$\\dfrac{\\ln 33}{80}$",
"f": "f49",
"sec": "14.2"
},
"50": {
"c": "c1472",
"s": [
[
"$xz$평면 극좌표 ($y$ 가 축)",
"x=r\\cos\\theta,\\ z=r\\sin\\theta:\\ z\\le0\\Rightarrow \\pi\\le\\theta\\le2\\pi,\\ 0\\le r\\le2"
],
[
"안쪽 $y$",
"\\int_0^{r^2}r^2\\,dy=r^4"
],
[
"계산",
"\\int_{\\pi}^{2\\pi}\\!\\int_0^2 r^4\\cdot r\\,dr\\,d\\theta=\\pi\\cdot\\frac{64}{6}=\\frac{32\\pi}{3}"
]
],
"q": "$\\displaystyle\\int_{-2}^{2}\\!\\int_{-\\sqrt{4-x^2}}^{0}\\!\\int_0^{x^2+z^2}(x^2+z^2)\\,dy\\,dz\\,dx$ 를 구하라.",
"a": "$\\dfrac{32\\pi}{3}$",
"sec": "14.7",
"g": [
[
"fig-p50",
613,
539,
"$z\\le0$ 쪽 반원판 위로 $0\\le y\\le x^2+z^2$"
]
]
},
"51": {
"c": "c1472",
"s": [
[
"$y$축 원기둥좌표",
"x=r\\cos\\theta,\\ z=r\\sin\\theta,\\quad r^2\\le y\\le4,\\ 0\\le r\\le2"
],
[
"계산",
"\\int_0^{2\\pi}\\!\\int_0^2 r\\,(4-r^2)\\,r\\,dr\\,d\\theta=2\\pi\\Big(\\tfrac{32}{3}-\\tfrac{32}{5}\\Big)=\\frac{128\\pi}{15}"
]
],
"q": "$T$ 가 포물면 $y=x^2+z^2$ 과 평면 $y=4$ 로 둘러싸인 입체일 때 $\\displaystyle\\iiint_T\\sqrt{x^2+z^2}\\,dV$ 를 구하라.",
"a": "$\\dfrac{128\\pi}{15}$",
"sec": "14.7",
"g": [
[
"14-079",
760,
513,
"포물면 $y=x^2+z^2$ 과 평면 $y=4$ 로 둘러싸인 입체 (슬라이드 14.6 예제 3과 같은 입체)"
]
]
},
"52": {
"c": "c1432",
"s": [
[
"꽃잎 하나",
"r\\ge0:\\ -\\tfrac{\\pi}{4}\\le\\theta\\le\\tfrac{\\pi}{4}"
],
[
"극영역 넓이 $A=\\int\\frac12 r^2d\\theta$",
"A=\\int_{-\\pi/4}^{\\pi/4}\\tfrac12\\cos^2 2\\theta\\,d\\theta=\\tfrac12\\int_{-\\pi/4}^{\\pi/4}\\frac{1+\\cos4\\theta}{2}d\\theta=\\tfrac12\\cdot\\tfrac{\\pi}{4}=\\tfrac{\\pi}{8}"
]
],
"q": "장미곡선 $r=\\cos2\\theta$ 의 꽃잎 한 장의 넓이를 구하라.",
"a": "$\\dfrac{\\pi}{8}$",
"f": "f52",
"sec": "14.3"
},
"53": {
"c": "c1482",
"s": [
[
"범위",
"r\\le|z|\\Leftrightarrow 0\\le\\phi\\le\\tfrac{\\pi}{4}\\ \\text{또는}\\ \\tfrac{3\\pi}{4}\\le\\phi\\le\\pi\\ (\\text{위아래 원뿔 안쪽})"
],
[
"구면좌표 (대칭 2배)",
"V=2\\int_0^{2\\pi}\\!\\int_0^{\\pi/4}\\!\\int_0^1\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta=2\\cdot2\\pi\\Big(1-\\tfrac{\\sqrt2}{2}\\Big)\\cdot\\tfrac13=\\frac{4\\pi}{3}\\Big(1-\\frac{\\sqrt2}{2}\\Big)"
]
],
"q": "$x^2+y^2+z^2\\le1$ 이고 $x^2+y^2\\le z^2$ 인 입체의 부피를 구하라.",
"a": "$\\dfrac{4\\pi}{3}\\Big(1-\\dfrac{\\sqrt2}{2}\\Big)$",
"sec": "14.8",
"g": [
[
"fig-p53",
645,
444,
"단위공 중 위·아래 원뿔 $r\\le|z|$ 안쪽"
]
]
},
"54": {
"c": "c1422",
"s": [
[
"영역",
"\\sqrt y\\le x\\le2,\\ 0\\le y\\le4 \\;\\Leftrightarrow\\; 0\\le y\\le x^2,\\ 0\\le x\\le 2"
],
[
"순서 바꾸기",
"\\int_0^2\\sqrt{1+x^5}\\Big[\\tfrac{y^2}{2}\\Big]_0^{x^2}dx=\\int_0^2\\tfrac{x^4}{2}\\sqrt{1+x^5}\\,dx"
],
[
"$u=1+x^5$",
"\\frac{1}{10}\\int_1^{33}\\sqrt u\\,du=\\frac{1}{15}\\big(33\\sqrt{33}-1\\big)"
]
],
"q": "$\\displaystyle\\int_0^4\\!\\int_{\\sqrt y}^{2} y\\sqrt{1+x^5}\\,dx\\,dy$ 를 구하라.",
"a": "$\\dfrac{33\\sqrt{33}-1}{15}$",
"f": "f54",
"sec": "14.2"
},
"55": {
"c": "c1461",
"s": [
[
"푸비니 (안쪽 $z$)",
"\\int_0^{\\pi}y\\sin(yz)\\,dz=\\big[-\\cos(yz)\\big]_0^{\\pi}=1-\\cos(\\pi y)"
],
[
"$y$ 적분",
"\\int_0^{\\pi}(1-\\cos\\pi y)\\,dy=\\pi-\\frac{\\sin(\\pi^2)}{\\pi}"
],
[
"$x$ 적분 (분리)",
"\\int_0^{\\pi}x\\,dx\\cdot\\Big(\\pi-\\frac{\\sin\\pi^2}{\\pi}\\Big)=\\frac{\\pi^2}{2}\\Big(\\pi-\\frac{\\sin\\pi^2}{\\pi}\\Big)=\\frac{\\pi^3-\\pi\\sin(\\pi^2)}{2}"
]
],
"q": "$\\displaystyle\\iiint_{[0,\\pi]^3}xy\\sin(yz)\\,dV$ 를 구하라.",
"a": "$\\dfrac{\\pi^3-\\pi\\sin(\\pi^2)}{2}$",
"n": "적분 순서 $z\\to y\\to x$ 가 핵심. $y$ 를 먼저 하면 부분적분이 필요하다.",
"sec": "14.6"
},
"56": {
"c": "c1433",
"s": [
[
"극좌표",
"\\arctan\\tfrac yx=\\theta,\\quad 1\\le r\\le3,\\ 0\\le\\theta\\le\\tfrac{\\pi}{4}"
],
[
"분리형",
"V=\\int_0^{\\pi/4}\\theta\\,d\\theta\\int_1^3 r\\,dr=\\frac{\\pi^2}{32}\\cdot4=\\frac{\\pi^2}{8}"
]
],
"q": "$1\\le x^2+y^2\\le9,\\ 0\\le y\\le x$ 위, 곡면 $z=\\arctan\\dfrac{y}{x}$ 아래 입체의 부피를 구하라.",
"a": "$\\dfrac{\\pi^2}{8}$",
"sec": "14.3",
"g": [
[
"svg",
"g56",
"밑면: $1\\le r\\le3,\\ 0\\le\\theta\\le\\pi/4$"
]
]
},
"57": {
"c": "c1471",
"s": [
[
"밑면",
"0\\le x\\le\\sqrt{1-y^2},\\ 0\\le y\\le1:\\ \\text{1사분면 단위원판}\\Rightarrow 0\\le\\theta\\le\\tfrac{\\pi}{2},\\ 0\\le r\\le1"
],
[
"$z$",
"r^2\\le z\\le r"
],
[
"원기둥좌표 $dV=r\\,dz\\,dr\\,d\\theta$",
"xz\\cdot r=(r\\cos\\theta)z\\,r=zr^2\\cos\\theta"
]
],
"q": "$\\displaystyle\\int_0^1\\!\\int_0^{\\sqrt{1-y^2}}\\!\\int_{x^2+y^2}^{\\sqrt{x^2+y^2}}xz\\,dz\\,dx\\,dy=\\int_a^b\\!\\int_c^d\\!\\int_e^f g\\,dz\\,dr\\,d\\theta$ 일 때 $a,\\dots,g$ 를 구하라.",
"a": "$a=0,\\ b=\\dfrac{\\pi}{2},\\ c=0,\\ d=1,\\ e=r^2,\\ f=r,\\ g=zr^2\\cos\\theta$",
"sec": "14.7",
"g": [
[
"fig-p57",
704,
514,
"1사분면 원판 위에서 $r^2\\le z\\le r$"
]
]
},
"58": {
"c": "c1482",
"s": [
[
"영역",
"y\\ge0,\\ z\\ge0\\text{ 인 단위공의 1/4: } 0\\le\\theta\\le\\pi,\\ 0\\le\\phi\\le\\tfrac{\\pi}{2},\\ 0\\le\\rho\\le1"
],
[
"구면좌표",
"\\int_0^{\\pi}\\!\\int_0^{\\pi/2}\\!\\int_0^1e^{-\\rho^3}\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta=\\pi\\cdot1\\cdot\\Big[-\\tfrac13e^{-\\rho^3}\\Big]_0^1=\\frac{\\pi}{3}\\Big(1-\\frac1e\\Big)"
]
],
"q": "$\\displaystyle\\int_{-1}^{1}\\!\\int_0^{\\sqrt{1-x^2}}\\!\\int_0^{\\sqrt{1-x^2-y^2}}e^{-(x^2+y^2+z^2)^{3/2}}\\,dz\\,dy\\,dx$ 를 구하라.",
"a": "$\\dfrac{\\pi}{3}\\Big(1-\\dfrac1e\\Big)$",
"sec": "14.8",
"g": [
[
"fig-p58",
509,
454,
"단위공 중 $y\\ge0,\\ z\\ge0$ 인 1/4"
]
]
},
"59": {
"c": "c1482",
"s": [
[
"곡면",
"\\rho^2=\\rho\\sin\\phi\\Rightarrow\\rho=\\sin\\phi,\\quad 0\\le\\phi\\le\\pi"
],
[
"구면좌표",
"V=\\int_0^{2\\pi}\\!\\int_0^{\\pi}\\frac{\\sin^3\\phi}{3}\\sin\\phi\\,d\\phi\\,d\\theta=\\frac{2\\pi}{3}\\int_0^{\\pi}\\sin^4\\phi\\,d\\phi=\\frac{2\\pi}{3}\\cdot\\frac{3\\pi}{8}=\\frac{\\pi^2}{4}"
]
],
"q": "곡면 $x^2+y^2+z^2=\\sqrt{x^2+y^2}$ 으로 둘러싸인 입체의 부피를 구면좌표로 구하라.",
"a": "$\\dfrac{\\pi^2}{4}$",
"sec": "14.8",
"g": [
[
"fig-p59",
461,
318,
"$\\rho=\\sin\\phi$: 단면(빨강)이 원인 도넛 모양 (가운데 구멍 없음)"
]
]
},
"60": {
"c": "c1551",
"s": [
[
"div",
"0+0+0=0"
],
[
"curl",
"\\langle R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y\\rangle=\\langle0-1,\\ 0-1,\\ 0-1\\rangle"
]
],
"q": "$\\mathbf F=\\langle y,z,x\\rangle$ 의 $\\nabla\\cdot\\mathbf F$ 와 $\\nabla\\times\\mathbf F$ 를 구하라.",
"a": "$0,\\qquad\\langle-1,-1,-1\\rangle$",
"sec": "15.5"
},
"61": {
"c": "c1562",
"s": [
[
"$\\mathbf r_u\\times\\mathbf r_v$",
"\\langle1,1,3\\rangle\\times\\langle1,-1,0\\rangle=\\langle3,3,-2\\rangle,\\quad|\\cdot|=\\sqrt{22}"
],
[
"넓이",
"\\int_0^1\\!\\int_0^{u^3}\\sqrt{22}\\,dv\\,du=\\sqrt{22}\\int_0^1u^3du=\\frac{\\sqrt{22}}{4}"
]
],
"q": "$\\mathbf r(u,v)=\\langle u+v,\\ u-v,\\ 3u\\rangle\\ (0\\le u\\le1,\\ 0\\le v\\le u^3)$ 로 주어진 곡면의 넓이를 구하라.",
"a": "$\\dfrac{\\sqrt{22}}{4}$",
"sec": "15.6"
},
"62": {
"c": "c1533",
"s": [
[
"판정 $P_y=Q_x$",
"P_y=\\cos xy-xy\\sin xy=Q_x"
],
[
"$f_x$ 적분",
"f=x^2+\\sin(xy)+g(y),\\quad f_y=x\\cos(xy)+g'(y)\\Rightarrow g'=0"
]
],
"q": "$\\mathbf F=\\langle 2x+y\\cos(xy),\\ x\\cos(xy)\\rangle$ 의 퍼텐셜 함수를 구하라.",
"a": "$f=x^2+\\sin(xy)+C$",
"sec": "15.3"
},
"63": {
"c": "c1543",
"s": [
[
"원점 밖에서 $Q_x=P_y$",
"Q_x=P_y=\\frac{y^2-x^2}{(x^2+y^2)^2}"
],
[
"확장된 그린 정리 (작은 원 $C_a$ 로 교체)",
"\\oint_C=\\oint_{C_a}=\\int_0^{2\\pi}\\frac{a^2\\sin^2t+a^2\\cos^2t}{a^2}dt=2\\pi"
]
],
"q": "$C$ 가 타원 $\\frac{x^2}{4}+\\frac{y^2}{9}=1$일 때 $\\displaystyle\\oint_C\\frac{-y}{x^2+y^2}dx+\\frac{x}{x^2+y^2}dy$ 를 구하라.",
"a": "$2\\pi$",
"sec": "15.4",
"g": [
[
"svg",
"g63",
"원점에서 F 가 정의되지 않으므로 작은 원 $C'$ 를 따로 계산"
]
],
"n": "원문 문제에는 $C$ 의 방향이 없다. 여기서는 반시계 방향(양의 방향)으로 보고 풀었다. 시계 방향이면 답은 $-2\\pi$."
},
"64": {
"c": "c1541",
"s": [
[
"그린 정리",
"Q_x-P_y=2-1=1"
],
[
"넓이",
"\\iint_D 1\\,dA=\\int_0^1\\sqrt x\\,dx=\\tfrac23"
]
],
"q": "$D=\\{(x,y)\\mid 0\\le x\\le1,\\ 0\\le y\\le\\sqrt x\\}$, $C$ 가 $D$ 의 경계일 때 $\\displaystyle\\oint_C y\\,dx+2x\\,dy$ 를 구하라.",
"a": "$\\dfrac23$",
"f": "f64",
"sec": "15.4",
"n": "원문 문제에는 $C$ 의 방향이 없다. 여기서는 양의 방향(반시계)으로 보고 풀었다. 반대 방향이면 답은 $-\\dfrac23$."
},
"65": {
"c": "c1562",
"s": [
[
"범위",
"4-r^2\\ge2\\Rightarrow r\\le\\sqrt2,\\qquad \\sqrt{1+z_x^2+z_y^2}=\\sqrt{1+4r^2}"
],
[
"극좌표",
"\\int_0^{2\\pi}\\!\\int_0^{\\sqrt2}\\sqrt{1+4r^2}\\,r\\,dr\\,d\\theta=2\\pi\\cdot\\frac1{12}\\big(27-1\\big)=\\frac{13\\pi}{3}"
]
],
"q": "곡면 $z=4-x^2-y^2$ 중 평면 $z=2$ 위쪽 부분의 넓이를 구하라.",
"a": "$\\dfrac{13\\pi}{3}$",
"sec": "15.6",
"g": [
[
"fig-p65",
455,
510,
"포물면 중 $z=2$ 위쪽 부분 ($r\\le\\sqrt2$)"
]
]
},
"66": {
"c": "c1551",
"s": [
[
"라플라시안 $\\nabla^2 f=f_{xx}+f_{yy}+f_{zz}$",
"2+(-\\sin y+2z^3)+6y^2z"
],
[
"curl $=\\langle R_y-Q_z,\\ P_z-R_x,\\ Q_x-P_y\\rangle$",
"\\langle 2y+xy\\sin z,\\ \\ e^{x+y+z}-2x,\\ \\ y\\cos z-e^{x+y+z}\\rangle"
]
],
"q": "$f=x^2+\\sin y+y^2z^3$, $\\mathbf F=\\langle e^{x+y+z},\\ xy\\cos z,\\ x^2+y^2+z^2\\rangle$ 일 때 $\\nabla\\cdot\\nabla f$ 와 $\\nabla\\times\\mathbf F$ 를 구하라.",
"a": "$2-\\sin y+2z^3+6y^2z,\\qquad \\langle 2y+xy\\sin z,\\ e^{x+y+z}-2x,\\ y\\cos z-e^{x+y+z}\\rangle$",
"sec": "15.5"
},
"67": {
"c": "c1552",
"s": [
[
"(a)",
"\\nabla\\times\\langle x,y,z\\rangle=\\mathbf 0\\quad(\\text{참})"
],
[
"(b) $\\nabla\\cdot(f\\mathbf G)=\\nabla f\\cdot\\mathbf G+f\\,\\nabla\\cdot\\mathbf G$",
"\\nabla\\cdot(r\\mathbf r)=\\frac{\\mathbf r}{r}\\cdot\\mathbf r+r\\cdot3=4r\\neq2r\\quad(\\text{거짓})"
],
[
"(c)",
"\\mathbf r\\times\\mathbf a=\\langle ya_3-za_2,\\ za_1-xa_3,\\ xa_2-ya_1\\rangle,\\quad(\\nabla\\times)_1=-a_1-a_1=-2a_1\\ \\Rightarrow\\ -2\\mathbf a\\quad(\\text{참})"
]
],
"q": "$\\mathbf a$ 가 상수벡터, $\\mathbf r=x\\mathbf i+y\\mathbf j+z\\mathbf k$, $r=|\\mathbf r|$ 일 때 다음 중 항상 성립하는 것을 고르라. (a) $\\nabla\\times\\mathbf r=\\mathbf 0$ (b) $\\nabla\\cdot(r\\,\\mathbf r)=2r$ (c) $\\nabla\\times(\\mathbf r\\times\\mathbf a)=-2\\mathbf a$",
"a": "(a), (c)",
"sec": "15.5"
},
"68": {
"c": "c1541",
"s": [
[
"그린 정리 $\\oint P\\,dx+Q\\,dy=\\iint(Q_x-P_y)\\,dA$",
"Q_x-P_y=3-2y"
],
[
"대칭",
"\\iint_D(3-2y)\\,dA=3\\iint_D dA-2\\iint_D y\\,dA=3\\int_{-2}^{2}(4-y^2)\\,dy-0"
],
[
"계산",
"3\\cdot\\frac{32}{3}=32"
]
],
"q": "$D$ 가 $x=y^2$ 과 $x=4$ 사이 영역이고 $C$ 가 그 경계(반시계)일 때 $\\displaystyle\\oint_C\\big(y^2+\\ln(x+1)\\big)dx+\\big(\\sqrt{y^2+1}+3x\\big)dy$ 를 구하라.",
"a": "$32$",
"f": "f68",
"sec": "15.4"
},
"69": {
"c": "c1533",
"s": [
[
"보존 확인 $\\nabla\\times\\mathbf F=\\mathbf 0$",
"(\\cos z-\\cos z,\\ 0-0,\\ 2y-2y)=\\mathbf 0"
],
[
"$f_x$ 적분",
"f=xy^2-\\tfrac{x^2}{2}+g(y,z)"
],
[
"$f_y$ 비교",
"2xy+g_y=2xy+\\sin z\\Rightarrow g=y\\sin z+h(z)"
],
[
"$f_z$ 비교",
"y\\cos z+h'(z)=y\\cos z+e^{3z}\\Rightarrow h=\\tfrac{e^{3z}}{3}"
]
],
"q": "$\\mathbf F=\\langle y^2-x,\\ 2xy+\\sin z,\\ y\\cos z+e^{3z}\\rangle$ 의 퍼텐셜 함수를 구하라.",
"a": "$f=xy^2-\\dfrac{x^2}{2}+y\\sin z+\\dfrac{e^{3z}}{3}+C$",
"sec": "15.3"
},
"70": {
"c": "c1573",
"s": [
[
"구면의 단위법선",
"\\mathbf n=\\frac{\\langle x,y,z\\rangle}{3},\\qquad \\mathbf F\\cdot\\mathbf n=\\frac{2xz+y^2}{3}"
],
[
"대칭",
"\\iint_S xz\\,dS=0,\\qquad \\iint_S y^2dS=\\frac13\\iint_S 9\\,dS=3\\cdot4\\pi\\cdot9=108\\pi"
],
[
"유량",
"\\frac{108\\pi}{3}=36\\pi\\qquad(\\text{발산정리: }\\nabla\\cdot\\mathbf F=1,\\ \\tfrac43\\pi\\cdot27=36\\pi\\ \\text{와 일치})"
]
],
"q": "$S:\\ x^2+y^2+z^2=9$ (바깥 방향 $\\mathbf n$), $\\mathbf F=\\langle z,y,x\\rangle$ 일 때 유량 $\\displaystyle\\iint_S\\mathbf F\\cdot\\mathbf n\\,dS$ 를 구하라.",
"a": "$36\\pi$",
"sec": "15.7"
},
"71": {
"c": "c1523",
"s": [
[
"매개화",
"\\mathbf r(t)=\\langle1+t,\\ 5t,\\ 1+t\\rangle,\\ \\ \\mathbf r'=\\langle1,5,1\\rangle,\\ \\ 0\\le t\\le1"
],
[
"$\\int\\mathbf F\\cdot\\mathbf T\\,ds=\\int\\mathbf F(\\mathbf r(t))\\cdot\\mathbf r'(t)\\,dt$",
"\\mathbf F\\cdot\\mathbf r'=(1+t)+5t(1+t)+10(1+t)+5t(1+t)^2=(1+t)(11+10t+5t^2)"
],
[
"계산",
"\\int_0^1(11+21t+15t^2+5t^3)\\,dt=11+\\tfrac{21}{2}+5+\\tfrac54=\\frac{111}{4}"
]
],
"q": "$C$ 가 $(1,0,1)$ 에서 $(2,5,2)$ 까지의 선분이고 $\\mathbf F=(x+yz)\\,\\mathbf i+2x\\,\\mathbf j+xyz\\,\\mathbf k$ 일 때 $\\displaystyle\\int_C\\mathbf F\\cdot\\mathbf T\\,ds$ 를 구하라.",
"a": "$\\dfrac{111}{4}$",
"sec": "15.2"
},
"72": {
"c": "c1581",
"s": [
[
"curl",
"\\nabla\\times\\mathbf F=\\langle0,\\ x^2,\\ y^2\\rangle"
],
[
"곡면 $z=1-x-y$ (위로 향함)",
"d\\mathbf S=\\langle -z_x,-z_y,1\\rangle dA=\\langle1,1,1\\rangle dA"
],
[
"스토크스",
"\\iint_D(x^2+y^2)\\,dA=\\int_0^{2\\pi}\\!\\int_0^3r^3\\,dr\\,d\\theta=2\\pi\\cdot\\frac{81}{4}=\\frac{81\\pi}{2}"
]
],
"q": "$\\mathbf F=x^2z\\,\\mathbf i+xy^2\\,\\mathbf j+z^2\\,\\mathbf k$, $C$ 는 평면 $x+y+z=1$ 과 원기둥 $x^2+y^2=9$ 의 교선(위에서 볼 때 반시계)일 때 스토크스 정리로 $\\displaystyle\\oint_C\\mathbf F\\cdot d\\mathbf r$ 를 구하라.",
"a": "$\\dfrac{81\\pi}{2}$",
"sec": "15.8",
"g": [
[
"fig-p72",
559,
578,
"평면 $x+y+z=1$ 과 원기둥 $r=3$ 의 교선 C, 곡면은 평면 조각"
]
]
},
"73": {
"c": "c1472",
"s": [
[
"교선",
"5-r^2=1\\Rightarrow r=2"
],
[
"원기둥좌표",
"V=\\int_0^{2\\pi}\\!\\int_0^2(4-r^2)\\,r\\,dr\\,d\\theta=2\\pi(8-4)=8\\pi"
]
],
"q": "$1\\le z\\le 5-x^2-y^2$ 인 입체의 부피를 구하라.",
"a": "$8\\pi$",
"sec": "14.7",
"g": [
[
"fig-p73",
434,
510,
"$1\\le z\\le5-r^2$: 교선은 $r=2$"
]
]
},
"74": {
"c": "c1551",
"s": [
[
"curl",
"\\langle 0+ye^y\\sin(yz),\\ \\ 0-ze^z\\cos(xz),\\ \\ 0-xe^{xy}\\rangle"
]
],
"q": "$\\mathbf F=\\langle e^{xy},\\ e^y\\cos(yz),\\ e^z\\sin(xz)\\rangle$ 의 $\\nabla\\times\\mathbf F$ 를 구하라.",
"a": "$\\langle y e^y\\sin(yz),\\ -ze^z\\cos(xz),\\ -xe^{xy}\\rangle$",
"sec": "15.5"
},
"75": {
"c": "c1522",
"s": [
[
"매개화",
"x=t,\\ y=t^2,\\ dy=2t\\,dt,\\quad -1\\le t\\le2"
],
[
"$x,y$ 에 관한 선적분",
"\\int_{-1}^{2}\\big[(t^2-t^4)+(t^2+t^4)2t\\big]dt=\\int_{-1}^{2}(t^2-t^4+2t^3+2t^5)\\,dt"
],
[
"계산",
"\\Big[\\tfrac{t^3}{3}-\\tfrac{t^5}{5}+\\tfrac{t^4}{2}+\\tfrac{t^6}{3}\\Big]_{-1}^{2}=\\frac{128}{5}-\\frac{7}{10}=\\frac{249}{10}"
]
],
"q": "$C$ 가 $y=x^2$ 위의 $(-1,1)$ 에서 $(2,4)$ 까지의 곡선일 때 $\\displaystyle\\int_C(x^2-y^2)\\,dx+(x^2+y^2)\\,dy$ 를 구하라.",
"a": "$\\dfrac{249}{10}$",
"sec": "15.2",
"g": [
[
"svg",
"g75",
"$x=t,\\ y=t^2\\ (-1\\le t\\le2)$"
]
]
},
"76": {
"c": "c1571",
"s": [
[
"대칭",
"\\iint_S x^2dS=\\iint_S y^2dS=\\iint_S z^2dS"
],
[
"합",
"\\iint_S z^2dS=\\frac13\\iint_S(x^2+y^2+z^2)\\,dS=\\frac13\\cdot4\\pi=\\frac{4\\pi}{3}"
]
],
"q": "$S$ 가 단위구면일 때 $\\displaystyle\\iint_S z^2\\,dS$ 를 구하라.",
"a": "$\\dfrac{4\\pi}{3}$",
"sec": "15.7"
},
"77": {
"c": "c1591",
"s": [
[
"발산정리",
"\\nabla\\cdot\\mathbf F=2"
],
[
"부피 (구면좌표, $\\phi\\le\\frac{\\pi}{4},\\ \\rho\\le2\\cos\\phi$)",
"V=\\int_0^{2\\pi}\\!\\int_0^{\\pi/4}\\frac{8\\cos^3\\phi}{3}\\sin\\phi\\,d\\phi\\,d\\theta=\\frac{16\\pi}{3}\\cdot\\frac{1-\\frac14}{4}=\\pi"
],
[
"결과",
"2\\pi"
]
],
"q": "$S$ 가 $x^2+y^2+(z-1)^2\\le1$ 과 $z\\ge\\sqrt{x^2+y^2}$ 의 공통부분의 경계(바깥 방향), $\\mathbf F=\\langle x,y,1\\rangle$ 일 때 유량을 구하라.",
"a": "$2\\pi$",
"sec": "15.9",
"g": [
[
"fig-p77",
557,
457,
"구 $x^2+y^2+(z-1)^2=1$ 안쪽, 원뿔 $z=\\sqrt{x^2+y^2}$ 위쪽 ($\\phi\\le\\pi/4$): 경계 S 는 원뿔면 + 위쪽 반구면"
]
]
},
"78": {
"c": "c1581",
"s": [
[
"경계",
"C:\\ z=0,\\ x^2+y^2=4\\ (\\text{반시계}),\\qquad \\mathbf F|_C=\\langle -y,\\ 2x,\\ 0\\rangle"
],
[
"스토크스 → 그린",
"\\oint_C -y\\,dx+2x\\,dy=\\iint_{r\\le2}(2+1)\\,dA=3\\cdot4\\pi=12\\pi"
]
],
"q": "$S$ 가 포물면 $z=x^2+y^2-4\\ (z\\le0)$ (위로 향한 $\\mathbf n$), $\\mathbf F=\\langle -y+z,\\ 2x+z^2,\\ z^3\\rangle$ 일 때 $\\displaystyle\\iint_S(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,dS$ 를 구하라.",
"a": "$12\\pi$",
"sec": "15.8",
"g": [
[
"fig-p78",
434,
436,
"곡면 S 의 경계 C 는 $z=0$ 위 원 $r=2$"
]
]
},
"79": {
"c": "c1562",
"s": [
[
"윗반구 $z=\\sqrt{9-r^2}$",
"\\sqrt{1+z_x^2+z_y^2}=\\frac{3}{\\sqrt{9-r^2}},\\qquad z=2\\leftrightarrow r=\\sqrt5,\\ z=1\\leftrightarrow r=\\sqrt8"
],
[
"넓이",
"2\\pi\\int_{\\sqrt5}^{\\sqrt8}\\frac{3r}{\\sqrt{9-r^2}}dr=6\\pi\\Big[-\\sqrt{9-r^2}\\Big]_{\\sqrt5}^{\\sqrt8}=6\\pi(2-1)=6\\pi"
]
],
"q": "구면 $x^2+y^2+z^2=9$ 중 $1\\le z\\le2$ 인 부분의 넓이를 원기둥좌표를 이용하여 구하라.",
"a": "$6\\pi$",
"sec": "15.6",
"g": [
[
"fig-p79",
637,
391,
"구면 $\\rho=3$ 중 $1\\le z\\le2$ 띠 ($\\sqrt5\\le r\\le\\sqrt8$)"
]
]
},
"80": {
"c": "c1531",
"s": [
[
"$f_x$ 적분",
"f=e^x\\cos y+xyz+g(y,z)"
],
[
"$f_y,\\ f_z$ 비교",
"f_y=-e^x\\sin y+xz+g_y\\Rightarrow g_y=0,\\qquad f_z=xy+g_z=xy+z\\Rightarrow g=\\tfrac{z^2}{2}"
],
[
"선적분의 기본정리",
"\\int_C\\mathbf F\\cdot d\\mathbf r=f(1,1,1)-f(0,0,0)=\\Big(e\\cos1+1+\\tfrac12\\Big)-1=\\frac12+e\\cos1"
]
],
"q": "$\\mathbf F=(e^x\\cos y+yz)\\,\\mathbf i+(xz-e^x\\sin y)\\,\\mathbf j+(xy+z)\\,\\mathbf k$ 는 보존적이다. 퍼텐셜 함수 $f$ 를 구하고, $C(t)=\\langle t,t^2,t^3\\rangle\\ (0\\le t\\le1)$ 를 따라 $\\displaystyle\\int_C\\mathbf F\\cdot d\\mathbf r$ 를 구하라.",
"a": "$f=e^x\\cos y+xyz+\\dfrac{z^2}{2}+C,\\qquad \\dfrac12+e\\cos1$",
"sec": "15.3"
},
"81": {
"c": "c1542",
"s": [
[
"(1) 매개화",
"x=x_1+t\\Delta x,\\ y=y_1+t\\Delta y:\\ \\int_0^1(x_1+t\\Delta x)\\Delta y\\,dt=\\Delta y\\Big(x_1+\\frac{\\Delta x}{2}\\Big)=\\tfrac12(x_1+x_2)(y_2-y_1)"
],
[
"(2) 넓이 공식 $A=\\oint_C x\\,dy$ (반시계)",
"A=\\tfrac12\\big[3\\cdot1+7\\cdot2+6\\cdot5+3\\cdot(-3)+1\\cdot(-5)\\big]"
],
[
"계산",
"\\tfrac12(3+14+30-9-5)=\\frac{33}{2}"
]
],
"q": "(1) $C$ 가 $(x_1,y_1)$ 에서 $(x_2,y_2)$ 까지의 선분일 때 $\\int_C x\\,dy$ 를 $x_1,y_1,x_2,y_2$ 로 나타내라. (2) 이를 써서 꼭짓점이 $(0,0),(3,1),(4,3),(2,8),(1,5)$ 인 오각형의 넓이를 구하라.",
"a": "(1) $\\dfrac12(x_1+x_2)(y_2-y_1)$  (2) $\\dfrac{33}{2}$",
"sec": "15.4",
"g": [
[
"svg",
"g81",
"오각형 경계를 반시계로 한 바퀴: 넓이 $=\\oint_C x\\,dy$"
]
]
},
"82": {
"c": "c1551",
"s": [
[
"curl",
"\\langle 0-y^2,\\ 0-z,\\ 0-x^2\\rangle"
],
[
"div",
"2xy+2yz+x"
]
],
"q": "$\\mathbf F=\\langle x^2y,\\ y^2z,\\ xz\\rangle$ 의 curl 과 div 를 구하라.",
"a": "$\\langle -y^2,\\ -z,\\ -x^2\\rangle,\\qquad 2xy+2yz+x$",
"sec": "15.5"
},
"83": {
"c": "c1521",
"s": [
[
"$ds=|\\mathbf r'(t)|dt$",
"|\\mathbf r'(t)|=\\sqrt{\\sin^2t+\\cos^2t+1}=\\sqrt2"
],
[
"스칼라 선적분",
"\\int_0^1 3t\\cdot\\sqrt2\\,dt=\\frac{3\\sqrt2}{2}=\\frac{3}{\\sqrt2}"
]
],
"q": "곡선 $C:\\ \\mathbf r(t)=\\langle\\cos t,\\sin t,t\\rangle\\ (0\\le t\\le1)$ 의 밀도가 $\\rho(x,y,z)=3z$ 일 때 질량 $\\displaystyle\\int_C\\rho\\,ds$ 를 구하라.",
"a": "$\\dfrac{3}{\\sqrt2}$",
"sec": "15.2"
},
"84": {
"c": "c1562",
"s": [
[
"그래프 곡면 $|\\mathbf r_x\\times\\mathbf r_y|=\\sqrt{1+z_x^2+z_y^2}$",
"\\sqrt{1+4x^2+4y^2}=\\sqrt{1+4r^2}"
],
[
"극좌표",
"\\int_0^{2\\pi}\\!\\int_0^1\\sqrt{1+4r^2}\\,r\\,dr\\,d\\theta=2\\pi\\cdot\\frac{1}{12}\\big(5^{3/2}-1\\big)=\\frac{(5\\sqrt5-1)\\pi}{6}"
]
],
"q": "곡면 $S:\\ z=x^2-y^2,\\ x^2+y^2\\le1$ 의 넓이를 구하라.",
"a": "$\\dfrac{(5\\sqrt5-1)\\pi}{6}$",
"sec": "15.6",
"g": [
[
"fig-p84",
413,
414,
"말안장 곡면 $z=x^2-y^2$ 중 단위원 위 부분"
]
]
},
"85": {
"c": "c1541",
"s": [
[
"그린 정리",
"Q_x-P_y=-3x^2-3y^2=-3r^2"
],
[
"극좌표",
"\\int_0^{2\\pi}\\!\\int_0^2(-3r^2)\\,r\\,dr\\,d\\theta=-3\\cdot2\\pi\\cdot4=-24\\pi"
]
],
"q": "$C$ 가 반시계 방향의 원 $x^2+y^2=4$ 일 때 $\\displaystyle\\oint_C y^3\\,dx-x^3\\,dy$ 를 구하라.",
"a": "$-24\\pi$",
"sec": "15.4"
},
"86": {
"c": "c1531",
"s": [
[
"퍼텐셜 함수",
"\\frac{\\partial}{\\partial x}(x\\tan y)=\\tan y,\\ \\ \\frac{\\partial}{\\partial y}(x\\tan y)=x\\sec^2y\\ \\Rightarrow\\ f=x\\tan y"
],
[
"기본정리",
"f\\big(2,\\tfrac{\\pi}{4}\\big)-f(1,0)=2\\cdot1-0=2"
]
],
"q": "$C$ 가 $(1,0)$ 에서 $(2,\\frac{\\pi}{4})$ 까지의 선분일 때 $\\displaystyle\\int_C\\tan y\\,dx+x\\sec^2y\\,dy$ 를 구하라.",
"a": "$2$",
"sec": "15.3"
},
"87": {
"c": "c1543",
"s": [
[
"원점 밖에서 $Q_x=P_y$",
"Q_x=\\frac{4y^2-x^2}{(x^2+4y^2)^2}=P_y"
],
[
"확장된 그린 정리 (원점을 감싼 다른 곡선으로 교체)",
"C'\\!:\\ x=2\\cos t,\\ y=\\sin t\\ (x^2+4y^2=4)\\ \\Rightarrow\\ \\oint_C=\\oint_{C'}"
],
[
"계산",
"\\oint_{C'}\\frac{-y\\,dx+x\\,dy}{4}=\\frac14\\int_0^{2\\pi}(2\\sin^2t+2\\cos^2t)\\,dt=\\pi"
]
],
"q": "$C$ 가 반시계 방향 원 $x^2+y^2=2012$ 이고 $\\mathbf F=\\Big\\langle\\dfrac{-y}{x^2+4y^2},\\ \\dfrac{x}{x^2+4y^2}\\Big\\rangle$ 일 때 $\\displaystyle\\oint_C\\mathbf F\\cdot d\\mathbf r$ 를 구하라.",
"a": "$\\pi$",
"f": "f87",
"sec": "15.4"
},
"88": {
"c": "c1571",
"s": [
[
"매개화",
"\\mathbf r(\\theta,z)=\\langle2\\cos\\theta,2\\sin\\theta,z\\rangle,\\quad |\\mathbf r_\\theta\\times\\mathbf r_z|=2,\\ \\ dS=2\\,d\\theta\\,dz"
],
[
"스칼라 면적분",
"\\int_0^4\\!\\int_0^{2\\pi}4\\cos^2\\theta\\cdot2\\,d\\theta\\,dz=4\\cdot8\\pi=32\\pi"
]
],
"q": "$S$ 가 원기둥면 $x^2+y^2=4,\\ 0\\le z\\le4$ 일 때 $\\displaystyle\\iint_S x^2\\,dS$ 를 구하라.",
"a": "$32\\pi$",
"sec": "15.7",
"g": [
[
"fig-p88",
431,
552,
"원기둥면 $r=2,\\ 0\\le z\\le4$"
]
]
},
"89": {
"c": "c1591",
"s": [
[
"발산정리 $\\iint_{\\partial T}\\mathbf F\\cdot d\\mathbf S=\\iiint_T\\nabla\\cdot\\mathbf F\\,dV$",
"\\nabla\\cdot\\mathbf F=2+1+1=4"
],
[
"부피 ($r\\le\\sqrt3$)",
"\\iiint_T dV=\\int_0^{2\\pi}\\!\\int_0^{\\sqrt3}(3-r^2)\\,r\\,dr\\,d\\theta=2\\pi\\Big(\\tfrac92-\\tfrac94\\Big)=\\frac{9\\pi}{2}"
],
[
"결과",
"4\\cdot\\frac{9\\pi}{2}=18\\pi"
]
],
"q": "$T$ 가 포물면 $z=4-x^2-y^2$ 과 평면 $z=1$ 사이 영역, $\\mathbf F=\\langle2x,y,z\\rangle$ 일 때 $\\partial T$ 를 지나는 바깥 방향 유량을 구하라.",
"a": "$18\\pi$",
"sec": "15.9",
"g": [
[
"fig-p89",
432,
510,
"포물면과 평면 $z=1$ 사이 ($r\\le\\sqrt3$)"
]
]
},
"90": {
"c": "c1552",
"s": [
[
"curl",
"\\langle 0-9xyz^2,\\ \\ x^2y-2x,\\ \\ 3yz^3-x^2z\\rangle"
],
[
"div",
"-9yz^2+x^2+(9yz^2-x^2)=0"
],
[
"확인",
"\\nabla\\cdot(\\nabla\\times\\mathbf F)=0\\ \\ (\\text{항상 성립})"
]
],
"q": "$\\mathbf F=\\langle x^2yz,\\ 3xyz^3,\\ x^2-z^2\\rangle$ 일 때 $\\nabla\\times\\mathbf F$ 와 $\\nabla\\cdot(\\nabla\\times\\mathbf F)$ 를 구하라.",
"a": "$\\langle -9xyz^2,\\ x^2y-2x,\\ 3yz^3-x^2z\\rangle,\\qquad 0$",
"sec": "15.5"
},
"91": {
"c": "c1562",
"s": [
[
"범위",
"z\\ge1\\Leftrightarrow r\\le\\sqrt3,\\qquad dS=\\frac{2}{\\sqrt{4-r^2}}\\,r\\,dr\\,d\\theta"
],
[
"넓이",
"2\\pi\\int_0^{\\sqrt3}\\frac{2r}{\\sqrt{4-r^2}}dr=4\\pi\\Big[-\\sqrt{4-r^2}\\Big]_0^{\\sqrt3}=4\\pi"
]
],
"q": "구면 $x^2+y^2+z^2=4$ 중 평면 $z=1$ 위쪽 부분의 넓이를 구하라.",
"a": "$4\\pi$",
"sec": "15.6",
"g": [
[
"fig-p91",
650,
392,
"구면 $\\rho=2$ 중 $z\\ge1$ 뚜껑 ($r\\le\\sqrt3$)"
]
]
},
"92": {
"c": "c1523",
"s": [
[
"일",
"\\mathbf F\\cdot\\mathbf r'=\\langle-\\sin t,-\\cos t\\sin t\\rangle\\cdot\\langle-\\sin t,\\cos t\\rangle=\\sin^2t-\\cos^2t\\sin t"
],
[
"계산",
"\\int_0^{\\pi/2}\\sin^2t\\,dt-\\int_0^{\\pi/2}\\cos^2t\\sin t\\,dt=\\frac{\\pi}{4}-\\frac13"
]
],
"q": "$\\mathbf F=\\langle -y,\\,-xy\\rangle$, $C:\\ \\mathbf r(t)=(\\cos t,\\sin t)\\ (0\\le t\\le\\frac{\\pi}{2})$ 일 때 $\\displaystyle\\int_C\\mathbf F\\cdot d\\mathbf r$ 를 구하라.",
"a": "$\\dfrac{\\pi}{4}-\\dfrac13$",
"sec": "15.2",
"g": [
[
"svg",
"g92",
"단위원 위 $(1,0)\\to(0,1)$"
]
]
},
"93": {
"c": "c1533",
"s": [
[
"$f_x$ 적분",
"f=x^2y-3xyz+g(y,z)"
],
[
"$f_y$ 비교",
"x^2-3xz+g_y=x^2-3xz\\Rightarrow g=g(z)"
],
[
"$f_z$ 비교",
"-3xy+g'(z)=6z^2-3xy\\Rightarrow g=2z^3"
]
],
"q": "$\\mathbf F=\\langle 2xy-3yz,\\ x^2-3xz,\\ 6z^2-3xy\\rangle$ 의 퍼텐셜 함수를 구하라.",
"a": "$f=x^2y-3xyz+2z^3+C$",
"sec": "15.3"
},
"94": {
"c": "c1591",
"s": [
[
"발산정리",
"\\nabla\\cdot\\mathbf F=2x+2+8z"
],
[
"항별",
"\\iiint 2x=0,\\quad \\iiint 2=2\\cdot8\\pi=16\\pi,\\quad \\iiint 8z=8\\int_0^2 4\\pi z\\,dz=64\\pi"
],
[
"결과",
"16\\pi+64\\pi=80\\pi"
]
],
"q": "$T:\\ x^2+y^2\\le4,\\ 0\\le z\\le2$, $\\mathbf F=\\langle x^2,\\ 2y,\\ 4z^2\\rangle$ 일 때 $\\partial T$ 의 바깥 방향 유량을 구하라.",
"a": "$80\\pi$",
"sec": "15.9",
"g": [
[
"fig-p94",
466,
479,
"원기둥 입체 $r\\le2,\\ 0\\le z\\le2$: 경계는 옆면·윗면·밑면"
]
]
},
"95": {
"c": "c1541",
"s": [
[
"편미분 ($s=\\sqrt{x^2+y^2}$)",
"P_y=\\frac ys,\\qquad Q_x=y\\Big(y+\\frac{1+x/s}{x+s}\\Big)=y^2+\\frac ys"
],
[
"그린 정리",
"\\iint_D(Q_x-P_y)\\,dA=\\iint_D y^2\\,dA=\\int_0^{2\\pi}\\!\\int_0^1r^3\\sin^2\\theta\\,dr\\,d\\theta=\\frac{\\pi}{4}"
]
],
"q": "$C$ 가 반시계 방향 단위원일 때 $\\displaystyle\\oint_C\\sqrt{x^2+y^2}\\,dx+y\\big(xy+\\ln(x+\\sqrt{x^2+y^2})\\big)dy$ 를 구하라.",
"a": "$\\dfrac{\\pi}{4}$",
"n": "$Q$ 의 $\\ln$ 항은 음의 $x$축 위에서 정의되지 않지만 앞의 $y$ 때문에 연속으로 이어지고, $Q_x-P_y=y^2$ 이 유계라서 문제 의도대로 그린 정리를 적용했다. 단위원을 직접 매개화해도 $\\int_0^{2\\pi}\\sin^2\\theta\\cos^2\\theta\\,d\\theta=\\frac{\\pi}{4}$ 이고 $\\ln$ 항 적분은 $\\theta$ 에 대해 홀함수라 $0$ 이므로 답이 같다.",
"sec": "15.4"
},
"96": {
"c": "c1571",
"s": [
[
"$S_1$ 은 원뿔 $z=r$ ($\\phi=\\frac{\\pi}{4}$)",
"\\mathbf r(\\rho,\\theta)=\\langle\\rho\\sin\\tfrac{\\pi}{4}\\cos\\theta,\\ \\rho\\sin\\tfrac{\\pi}{4}\\sin\\theta,\\ \\rho\\cos\\tfrac{\\pi}{4}\\rangle=\\tfrac{1}{\\sqrt2}\\langle\\rho\\cos\\theta,\\rho\\sin\\theta,\\rho\\rangle"
],
[
"구 안쪽",
"r^2+(r-a)^2\\le a^2\\Rightarrow r\\le a\\Rightarrow \\rho=\\sqrt2\\,r\\le\\sqrt2a"
],
[
"$dS$",
"\\mathbf r_\\rho\\times\\mathbf r_\\theta=\\tfrac{\\rho}{2}\\langle-\\cos\\theta,-\\sin\\theta,1\\rangle,\\quad dS=\\frac{\\rho}{\\sqrt2}\\,d\\rho\\,d\\theta"
],
[
"계산",
"\\int_0^{2\\pi}\\!\\int_0^{\\sqrt2a}\\frac{\\rho}{\\sqrt2}\\cdot\\frac{\\rho}{\\sqrt2}\\,d\\rho\\,d\\theta=2\\pi\\cdot\\frac12\\cdot\\frac{(\\sqrt2a)^3}{3}=\\frac{2\\sqrt2}{3}\\pi a^3"
]
],
"q": "$yz$평면 위의 곡선 $z=y\\ (z\\ge0)$ 을 $z$축으로 회전한 곡면을 $S_1$, $S=\\{x^2+y^2+(z-a)^2\\le a^2\\}\\cap S_1$ 이라 하자 ($a>0$). (1) $S$ 를 구면좌표 꼴 $\\mathbf r(\\rho,\\theta)$ 로 매개화하라. (2) $\\displaystyle\\iint_S z\\,dS$ 를 구하라.",
"a": "(1) $\\mathbf r=\\frac{1}{\\sqrt2}\\langle\\rho\\cos\\theta,\\rho\\sin\\theta,\\rho\\rangle,\\ 0\\le\\rho\\le\\sqrt2a,\\ 0\\le\\theta\\le2\\pi$  (2) $\\dfrac{2\\sqrt2}{3}\\pi a^3$",
"sec": "15.7",
"g": [
[
"fig-p96",
719,
510,
"원뿔면 $z=r$ 중 구 안쪽 부분 S ($a=1$ 로 그림)"
]
]
}
},
"E": {
"e1411a": {
"c": "c1411",
"s": [
[
"리만합 $\\sum f(x_{ij}^*,y_{ij}^*)\\Delta A$, $\\Delta A=1$",
"f(1,1)+f(1,2)+f(2,1)+f(2,2)=13+7+10+4=34"
],
[
"참값 (푸비니)",
"\\int_0^2\\!\\int_0^2(16-x^2-2y^2)\\,dy\\,dx=64-\\tfrac{16}{3}-\\tfrac{32}{3}=48"
]
],
"src": "14.1 예제 1",
"q": "$R=[0,2]\\times[0,2]$ 을 4개의 정사각형으로 나누고 각 정사각형의 오른쪽 위 꼭짓점을 표본점으로 하여, 곡면 $z=16-x^2-2y^2$ 아래 입체의 부피를 리만합으로 어림하라.",
"a": "$34$ (참값 $48$)",
"img": [
[
"14-006",
479,
413
],
[
"14-006a",
760,
814
]
]
},
"e1412a": {
"c": "c1412",
"s": [
[
"중점",
"\\bar x\\in\\{\\tfrac12,\\tfrac32\\},\\ \\ \\bar y\\in\\{\\tfrac54,\\tfrac74\\},\\ \\ \\Delta A=\\tfrac12"
],
[
"중점법칙",
"\\tfrac12\\Big[\\big(\\tfrac12+\\tfrac32\\big)\\cdot2-3\\big(\\tfrac{25}{16}+\\tfrac{49}{16}\\big)\\cdot2\\Big]=\\tfrac12\\big(4-27.75\\big)=-\\frac{95}{8}"
],
[
"참값",
"\\int_0^2\\!\\int_1^2(x-3y^2)\\,dy\\,dx=\\int_0^2(x-7)\\,dx=-12"
]
],
"src": "14.1 예제 3",
"q": "$m=n=2$ 인 중점법칙으로 $\\displaystyle\\iint_R(x-3y^2)\\,dA,\\ R=[0,2]\\times[1,2]$ 를 어림하라.",
"a": "$-\\dfrac{95}{8}=-11.875$ (참값 $-12$)",
"img": [
[
"14-008",
534,
499
]
]
},
"e1413a": {
"c": "c1413",
"s": [
[
"푸비니 ($x$ 먼저가 쉬움)",
"\\int_1^2 y\\sin(xy)\\,dx=\\big[-\\cos(xy)\\big]_{x=1}^{2}=\\cos y-\\cos2y"
],
[
"바깥",
"\\int_0^{\\pi}(\\cos y-\\cos 2y)\\,dy=0-0=0"
]
],
"src": "14.1 예제 6",
"q": "$\\displaystyle\\iint_R y\\sin(xy)\\,dA,\\ R=[1,2]\\times[0,\\pi]$ 를 구하라.",
"a": "$0$",
"n": "$y$ 를 먼저 적분하면 부분적분이 필요하다. 순서 선택이 계산량을 바꾼다.",
"img": [
[
"14-017",
760,
521
]
]
},
"e1413b": {
"c": "c1413",
"s": [
[
"부피 = 이중적분",
"V=\\iint_{[0,2]^2}(16-x^2-2y^2)\\,dA"
],
[
"푸비니",
"\\int_0^2\\Big[16x-\\tfrac{x^3}{3}-2y^2x\\Big]_0^2dy=\\int_0^2\\Big(\\tfrac{88}{3}-4y^2\\Big)dy=48"
]
],
"src": "14.1 예제 7",
"q": "타원포물면 $x^2+2y^2+z=16$, 평면 $x=2,\\ y=2$, 세 좌표평면으로 둘러싸인 입체의 부피를 구하라.",
"a": "$48$",
"img": [
[
"14-018",
760,
666
]
]
},
"e1414a": {
"c": "c1414",
"s": [
[
"분리형 $\\iint g(x)h(y)\\,dA=\\int g\\int h$",
"\\int_0^{\\pi/2}\\sin x\\,dx\\int_0^{\\pi/2}\\cos y\\,dy=1\\cdot1=1"
]
],
"src": "14.1 예제 8",
"q": "$R=[0,\\frac{\\pi}{2}]\\times[0,\\frac{\\pi}{2}]$ 에서 $\\displaystyle\\iint_R\\sin x\\cos y\\,dA$ 를 구하라.",
"a": "$1$"
},
"e1421a": {
"c": "c1421",
"s": [
[
"Type I ($2x^2=1+x^2\\Rightarrow x=\\pm1$)",
"\\int_{-1}^{1}\\!\\int_{2x^2}^{1+x^2}(x+2y)\\,dy\\,dx=\\int_{-1}^{1}\\big[xy+y^2\\big]_{2x^2}^{1+x^2}dx"
],
[
"계산",
"\\int_{-1}^{1}(-3x^4-x^3+2x^2+x+1)\\,dx=-\\tfrac65+\\tfrac43+2=\\frac{32}{15}"
]
],
"src": "14.2 예제 1",
"q": "$D$ 가 포물선 $y=2x^2$ 과 $y=1+x^2$ 으로 둘러싸인 영역일 때 $\\displaystyle\\iint_D(x+2y)\\,dA$ 를 구하라.",
"a": "$\\dfrac{32}{15}$",
"img": [
[
"14-026",
568,
532
]
]
},
"e1421b": {
"c": "c1421",
"s": [
[
"Type II 가 편함 (교점 $y=-2,4$)",
"D=\\{-2\\le y\\le4,\\ \\tfrac{y^2}{2}-3\\le x\\le y+1\\}"
],
[
"반복적분",
"\\int_{-2}^{4}\\Big[\\tfrac{x^2}{2}y\\Big]_{y^2/2-3}^{y+1}dy=\\tfrac12\\int_{-2}^{4}\\Big(-\\tfrac{y^5}{4}+4y^3+2y^2-8y\\Big)dy=36"
]
],
"src": "14.2 예제 3",
"q": "$D$ 가 직선 $y=x-1$ 과 포물선 $y^2=2x+6$ 으로 둘러싸인 영역일 때 $\\displaystyle\\iint_D xy\\,dA$ 를 구하라.",
"a": "$36$",
"n": "Type I 로 하면 $x=-1$ 에서 아래 경계가 바뀌어 적분 두 개로 나뉜다.",
"img": [
[
"14-028",
760,
555
],
[
"14-028a",
760,
490
]
]
},
"e1422a": {
"c": "c1422",
"s": [
[
"순서 바꾸기 ($0\\le x\\le y\\le1$)",
"\\int_0^1\\!\\int_0^{y}\\sin(y^2)\\,dx\\,dy=\\int_0^1 y\\sin(y^2)\\,dy"
],
[
"계산",
"\\Big[-\\tfrac12\\cos(y^2)\\Big]_0^1=\\frac{1-\\cos1}{2}"
]
],
"src": "14.2 예제 5",
"q": "$\\displaystyle\\int_0^1\\!\\int_x^1\\sin(y^2)\\,dy\\,dx$ 를 구하라.",
"a": "$\\dfrac{1-\\cos1}{2}$",
"n": "$\\int\\sin(y^2)dy$ 는 초등함수로 안 나온다. 이런 적분은 순서 바꾸기 신호.",
"img": [
[
"14-030",
760,
314
]
]
},
"e1431a": {
"c": "c1431",
"s": [
[
"극좌표",
"\\int_0^{\\pi}\\!\\int_1^2(3r\\cos\\theta+4r^2\\sin^2\\theta)\\,r\\,dr\\,d\\theta=\\int_0^{\\pi}\\big(7\\cos\\theta+15\\sin^2\\theta\\big)d\\theta"
],
[
"계산",
"0+15\\cdot\\frac{\\pi}{2}=\\frac{15\\pi}{2}"
]
],
"src": "14.3 예제 1",
"q": "$R$ 이 $y\\ge0,\\ 1\\le x^2+y^2\\le4$ 인 영역일 때 $\\displaystyle\\iint_R(3x+4y^2)\\,dA$ 를 구하라.",
"a": "$\\dfrac{15\\pi}{2}$",
"img": [
[
"14-037",
720,
444
]
]
},
"e1431b": {
"c": "c1431",
"s": [
[
"영역 = 윗반원판",
"0\\le\\theta\\le\\pi,\\ 0\\le r\\le1"
],
[
"극좌표",
"\\int_0^{\\pi}\\!\\int_0^1r^2\\cdot r\\,dr\\,d\\theta=\\pi\\cdot\\frac14=\\frac{\\pi}{4}"
]
],
"src": "14.3 예제 2",
"q": "$\\displaystyle\\int_{-1}^{1}\\!\\int_0^{\\sqrt{1-x^2}}(x^2+y^2)\\,dy\\,dx$ 를 구하라.",
"a": "$\\dfrac{\\pi}{4}$",
"g": [
[
"svg",
"ge1431b",
"영역: 윗반원판"
]
]
},
"e1433a": {
"c": "c1433",
"s": [
[
"극좌표 부피",
"V=\\int_0^{2\\pi}\\!\\int_0^1(1-r^2)\\,r\\,dr\\,d\\theta=2\\pi\\Big(\\tfrac12-\\tfrac14\\Big)=\\frac{\\pi}{2}"
]
],
"src": "14.3 예제 3",
"q": "평면 $z=0$ 과 포물면 $z=1-x^2-y^2$ 으로 둘러싸인 입체의 부피를 구하라.",
"a": "$\\dfrac{\\pi}{2}$",
"g": [
[
"fig-e1433a",
428,
411,
"포물면 $z=1-x^2-y^2$ 과 $xy$평면 사이"
]
]
},
"e1433b": {
"c": "c1433",
"s": [
[
"경계",
"r=2\\cos\\theta,\\ -\\tfrac{\\pi}{2}\\le\\theta\\le\\tfrac{\\pi}{2}"
],
[
"극좌표",
"V=\\int_{-\\pi/2}^{\\pi/2}\\!\\int_0^{2\\cos\\theta}r^2\\cdot r\\,dr\\,d\\theta=\\int_{-\\pi/2}^{\\pi/2}4\\cos^4\\theta\\,d\\theta=4\\cdot\\frac{3\\pi}{8}=\\frac{3\\pi}{2}"
]
],
"src": "14.3 예제 5",
"q": "포물면 $z=x^2+y^2$ 아래, $xy$평면 위, 원기둥 $x^2+y^2=2x$ 안쪽 입체의 부피를 구하라.",
"a": "$\\dfrac{3\\pi}{2}$",
"img": [
[
"14-042a",
672,
646
],
[
"14-042",
730,
642
]
]
},
"e1441a": {
"c": "c1441",
"s": [
[
"$Q=\\iint_D\\sigma\\,dA$",
"\\int_0^1\\!\\int_{1-x}^{1}xy\\,dy\\,dx=\\int_0^1\\frac{x}{2}\\big(1-(1-x)^2\\big)dx=\\int_0^1\\Big(x^2-\\frac{x^3}{2}\\Big)dx"
],
[
"계산",
"\\frac13-\\frac18=\\frac{5}{24}"
]
],
"src": "14.4 예제 1",
"q": "전하가 $D=\\{0\\le x\\le1,\\ 1-x\\le y\\le1\\}$ 에 밀도 $\\sigma(x,y)=xy$ 로 분포할 때 총 전하량을 구하라.",
"a": "$\\dfrac{5}{24}$",
"img": [
[
"14-046",
615,
565
]
]
},
"e1443a": {
"c": "c1443",
"s": [
[
"$I_0=\\iint(x^2+y^2)\\rho\\,dA$",
"\\rho\\int_0^{2\\pi}\\!\\int_0^a r^2\\cdot r\\,dr\\,d\\theta=\\rho\\cdot2\\pi\\cdot\\frac{a^4}{4}=\\frac{\\pi\\rho a^4}{2}"
],
[
"대칭 $I_x=I_y,\\ I_x+I_y=I_0$",
"I_x=I_y=\\frac{\\pi\\rho a^4}{4}"
]
],
"src": "14.4 예제 4",
"q": "밀도가 $\\rho$ (상수), 중심이 원점, 반지름 $a$ 인 원판의 관성모멘트 $I_0,\\ I_x,\\ I_y$ 를 구하라.",
"a": "$I_0=\\dfrac{\\pi\\rho a^4}{2},\\quad I_x=I_y=\\dfrac{\\pi\\rho a^4}{4}$"
},
"e1444a": {
"c": "c1444",
"s": [
[
"전체 확률 1",
"\\int_0^{10}\\!\\int_0^{10}C(x+2y)\\,dy\\,dx=C(500+1000)=1\\Rightarrow C=\\tfrac{1}{1500}"
],
[
"확률",
"\\frac{1}{1500}\\int_0^7\\!\\int_2^{10}(x+2y)\\,dy\\,dx=\\frac{1}{1500}\\int_0^7(8x+96)\\,dx=\\frac{196+672}{1500}=\\frac{868}{1500}"
]
],
"src": "14.4 예제 6",
"q": "결합밀도함수가 $f(x,y)=C(x+2y)\\ (0\\le x\\le10,\\ 0\\le y\\le10)$, 그 밖에서 $0$ 일 때 $C$ 와 $P(X\\le7,\\ Y\\ge2)$ 를 구하라.",
"a": "$C=\\dfrac{1}{1500},\\quad P=\\dfrac{868}{1500}=\\dfrac{217}{375}$"
},
"e1451a": {
"c": "c1451",
"s": [
[
"곡면넓이",
"\\sqrt{1+(2x)^2+2^2}=\\sqrt{4x^2+5},\\qquad T=\\{0\\le x\\le1,\\ 0\\le y\\le x\\}"
],
[
"계산",
"\\int_0^1\\!\\int_0^x\\sqrt{4x^2+5}\\,dy\\,dx=\\int_0^1x\\sqrt{4x^2+5}\\,dx=\\frac{1}{12}\\big[(4x^2+5)^{3/2}\\big]_0^1=\\frac{27-5\\sqrt5}{12}"
]
],
"src": "14.5 예제 1",
"q": "곡면 $z=x^2+2y$ 중 꼭짓점이 $(0,0),(1,0),(1,1)$ 인 삼각형 $T$ 위에 놓인 부분의 넓이를 구하라.",
"a": "$\\dfrac{27-5\\sqrt5}{12}$",
"img": [
[
"14-063",
548,
436
]
]
},
"e1451b": {
"c": "c1451",
"s": [
[
"곡면넓이 + 극좌표",
"\\int_0^{2\\pi}\\!\\int_0^3\\sqrt{1+4r^2}\\,r\\,dr\\,d\\theta=2\\pi\\cdot\\frac{1}{12}\\big[(1+4r^2)^{3/2}\\big]_0^3=\\frac{\\pi}{6}(37\\sqrt{37}-1)"
]
],
"src": "14.5 예제 2",
"q": "포물면 $z=x^2+y^2$ 중 평면 $z=9$ 아래 부분의 넓이를 구하라.",
"a": "$\\dfrac{\\pi}{6}(37\\sqrt{37}-1)$",
"g": [
[
"fig-e1451b",
576,
531,
"포물면 중 $z\\le9$ 부분 ($r\\le3$)"
]
]
},
"e1461a": {
"c": "c1461",
"s": [
[
"푸비니 (분리형)",
"\\int_0^1x\\,dx\\int_{-1}^{2}y\\,dy\\int_0^3z^2\\,dz=\\frac12\\cdot\\frac32\\cdot9=\\frac{27}{4}"
]
],
"src": "14.6 예제 1",
"q": "$B=[0,1]\\times[-1,2]\\times[0,3]$ 에서 $\\displaystyle\\iiint_B xyz^2\\,dV$ 를 구하라.",
"a": "$\\dfrac{27}{4}$"
},
"e1463a": {
"c": "c1463",
"s": [
[
"영역",
"E=\\{0\\le x\\le1,\\ 0\\le y\\le x^2,\\ 0\\le z\\le y\\}"
],
[
"(a) $x$ 안쪽",
"y\\le x^2\\Rightarrow\\sqrt y\\le x\\le1;\\qquad (y,z):\\ 0\\le z\\le y\\le1"
],
[
"(b) $y$ 안쪽",
"z\\le y\\le x^2;\\qquad (x,z):\\ z\\le x^2\\Rightarrow\\sqrt z\\le x\\le1,\\ 0\\le z\\le1"
]
],
"src": "14.6 예제 4",
"q": "$\\displaystyle\\int_0^1\\!\\int_0^{x^2}\\!\\int_0^{y}f(x,y,z)\\,dz\\,dy\\,dx$ 를 (a) $dx\\,dz\\,dy$, (b) $dy\\,dx\\,dz$ 순서로 다시 쓰라.",
"a": "(a) $\\int_0^1\\!\\int_0^{y}\\!\\int_{\\sqrt y}^{1}f\\,dx\\,dz\\,dy$  (b) $\\int_0^1\\!\\int_{\\sqrt z}^{1}\\!\\int_z^{x^2}f\\,dy\\,dx\\,dz$",
"img": [
[
"14-082",
529,
475
],
[
"14-082a",
527,
475
],
[
"14-082b",
525,
475
]
]
},
"e1471a": {
"c": "c1471",
"s": [
[
"(a) $x=r\\cos\\theta,\\ y=r\\sin\\theta$",
"x=2\\cos\\tfrac{2\\pi}{3}=-1,\\quad y=2\\sin\\tfrac{2\\pi}{3}=\\sqrt3,\\quad z=1"
],
[
"(b) $r^2=x^2+y^2,\\ \\tan\\theta=\\frac yx$",
"r=3\\sqrt2,\\quad \\tan\\theta=-1\\ (\\text{4사분면})\\Rightarrow\\theta=\\tfrac{7\\pi}{4},\\quad z=-7"
]
],
"src": "14.7 예제 1",
"q": "(a) 원기둥좌표 $(2,\\frac{2\\pi}{3},1)$ 을 직교좌표로, (b) 직교좌표 $(3,-3,-7)$ 을 원기둥좌표로 바꾸라.",
"a": "(a) $(-1,\\sqrt3,1)$  (b) $(3\\sqrt2,\\frac{7\\pi}{4},-7)$"
},
"e1472a": {
"c": "c1472",
"s": [
[
"원기둥좌표",
"\\int_0^{2\\pi}\\!\\int_0^2\\!\\int_0^{4-r^2}r^2\\cos^2\\theta\\,r\\,dz\\,dr\\,d\\theta=\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta\\int_0^2(4r^3-r^5)\\,dr"
],
[
"계산",
"\\pi\\Big(16-\\frac{32}{3}\\Big)=\\frac{16\\pi}{3}"
]
],
"src": "14.7 예제 3",
"q": "포물면 $z=4-x^2-y^2$ 과 $xy$평면으로 둘러싸인 입체 $E$ 에서 $\\displaystyle\\iiint_E x^2\\,dV$ 를 구하라.",
"a": "$\\dfrac{16\\pi}{3}$",
"img": [
[
"14-096",
658,
596
]
]
},
"e1472b": {
"c": "c1472",
"s": [
[
"영역",
"r\\le z\\le2,\\ 0\\le r\\le2,\\ 0\\le\\theta\\le2\\pi\\ (\\text{원뿔과 } z=2 \\text{ 사이})"
],
[
"원기둥좌표",
"\\int_0^{2\\pi}\\!\\int_0^2\\!\\int_r^2r^2\\cdot r\\,dz\\,dr\\,d\\theta=2\\pi\\int_0^2(2r^3-r^4)\\,dr=2\\pi\\Big(8-\\frac{32}{5}\\Big)=\\frac{16\\pi}{5}"
]
],
"src": "14.7 예제 4",
"q": "$\\displaystyle\\int_{-2}^{2}\\!\\int_{-\\sqrt{4-x^2}}^{\\sqrt{4-x^2}}\\!\\int_{\\sqrt{x^2+y^2}}^{2}(x^2+y^2)\\,dz\\,dy\\,dx$ 를 구하라.",
"a": "$\\dfrac{16\\pi}{5}$",
"img": [
[
"14-098",
760,
660
]
]
},
"e1481a": {
"c": "c1481",
"s": [
[
"(a) $x=\\rho\\sin\\phi\\cos\\theta,\\ y=\\rho\\sin\\phi\\sin\\theta,\\ z=\\rho\\cos\\phi$",
"x=2\\cdot\\tfrac{\\sqrt3}{2}\\cdot\\tfrac{\\sqrt2}{2}=\\tfrac{\\sqrt6}{2},\\quad y=\\tfrac{\\sqrt6}{2},\\quad z=2\\cdot\\tfrac12=1"
],
[
"(b)",
"\\rho=\\sqrt{0+12+4}=4,\\quad\\cos\\phi=\\tfrac{-2}{4}\\Rightarrow\\phi=\\tfrac{2\\pi}{3},\\quad x=0,\\ y>0\\Rightarrow\\theta=\\tfrac{\\pi}{2}"
]
],
"src": "14.8 예제 1, 2",
"q": "(a) 구면좌표 $(2,\\frac{\\pi}{4},\\frac{\\pi}{3})$ 를 직교좌표로, (b) 직교좌표 $(0,2\\sqrt3,-2)$ 를 구면좌표로 바꾸라. (순서 $(\\rho,\\theta,\\phi)$)",
"a": "(a) $(\\frac{\\sqrt6}{2},\\frac{\\sqrt6}{2},1)$  (b) $(4,\\frac{\\pi}{2},\\frac{2\\pi}{3})$"
},
"e1482a": {
"c": "c1482",
"s": [
[
"구면좌표",
"\\int_0^{2\\pi}\\!\\int_0^{\\pi}\\!\\int_0^1e^{\\rho^3}\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta=2\\pi\\cdot2\\cdot\\Big[\\tfrac13e^{\\rho^3}\\Big]_0^1=\\frac{4\\pi}{3}(e-1)"
]
],
"src": "14.8 예제 3",
"q": "$B$ 가 단위공 $B=\\{(x,y,z)\\mid x^2+y^2+z^2\\le1\\}$ 일 때 $\\displaystyle\\iiint_B e^{(x^2+y^2+z^2)^{3/2}}\\,dV$ 를 구하라.",
"a": "$\\dfrac{4\\pi}{3}(e-1)$"
},
"e1482b": {
"c": "c1482",
"s": [
[
"범위",
"\\rho^2=\\rho\\cos\\phi\\Rightarrow\\rho=\\cos\\phi,\\qquad 0\\le\\phi\\le\\tfrac{\\pi}{4}"
],
[
"구면좌표",
"V=\\int_0^{2\\pi}\\!\\int_0^{\\pi/4}\\frac{\\cos^3\\phi}{3}\\sin\\phi\\,d\\phi\\,d\\theta=\\frac{2\\pi}{3}\\cdot\\frac{1-\\frac14}{4}=\\frac{\\pi}{8}"
]
],
"src": "14.8 예제 4",
"q": "원뿔면 $z=\\sqrt{x^2+y^2}$ 위, 구 $x^2+y^2+z^2=z$ 아래 입체의 부피를 구하라.",
"a": "$\\dfrac{\\pi}{8}$",
"g": [
[
"fig-e1482b",
667,
509,
"원뿔 위, 구 $\\rho=\\cos\\phi$ 아래"
]
]
},
"e1491a": {
"c": "c1491",
"s": [
[
"야코비안",
"\\frac{\\partial(x,y)}{\\partial(u,v)}=\\begin{vmatrix}2u&-2v\\\\2v&2u\\end{vmatrix}=4u^2+4v^2"
]
],
"src": "14.9 예제 1·2",
"q": "변환 $x=u^2-v^2,\\ y=2uv$ 의 야코비안 $\\dfrac{\\partial(x,y)}{\\partial(u,v)}$ 를 구하라.",
"a": "$4(u^2+v^2)$"
},
"e1492a": {
"c": "c1492",
"s": [
[
"영역 대응",
"R\\leftrightarrow S=[0,1]\\times[0,1],\\qquad |J|=4(u^2+v^2)"
],
[
"변수변환",
"\\int_0^1\\!\\int_0^1 2uv\\cdot4(u^2+v^2)\\,du\\,dv=8\\int_0^1\\!\\int_0^1(u^3v+uv^3)\\,du\\,dv=8\\Big(\\tfrac18+\\tfrac18\\Big)=2"
],
[
"확인 (직접)",
"\\int_0^2 y\\cdot\\frac{4-y^2}{2}\\,dy=\\tfrac12(8-4)=2"
]
],
"src": "14.9 예제 2",
"q": "$R$ 이 $x$축과 포물선 $y^2=4-4x,\\ y^2=4+4x\\ (y\\ge0)$ 로 둘러싸인 영역일 때, 변환 $x=u^2-v^2,\\ y=2uv$ 를 써서 $\\displaystyle\\iint_R y\\,dA$ 를 구하라.",
"a": "$2$",
"img": [
[
"14-121",
720,
464
]
]
},
"e1492b": {
"c": "c1492",
"s": [
[
"변환 $u=x+y,\\ v=x-y$",
"x=\\tfrac{u+v}{2},\\ y=\\tfrac{u-v}{2},\\quad\\Big|\\frac{\\partial(x,y)}{\\partial(u,v)}\\Big|=\\tfrac12,\\qquad S=\\{1\\le v\\le2,\\ -v\\le u\\le v\\}"
],
[
"변수변환",
"\\int_1^2\\!\\int_{-v}^{v}e^{u/v}\\cdot\\tfrac12\\,du\\,dv=\\tfrac12\\int_1^2v(e-e^{-1})\\,dv=\\frac34(e-e^{-1})"
]
],
"src": "14.9 예제 3",
"q": "$R$ 이 꼭짓점 $(1,0),(2,0),(0,-2),(0,-1)$ 인 사다리꼴일 때 $\\displaystyle\\iint_R e^{(x+y)/(x-y)}\\,dA$ 를 구하라.",
"a": "$\\dfrac34(e-e^{-1})$",
"g": [
[
"svg",
"ge1492b",
"$u=x+y,\\ v=x-y$ 로 바꾸면 $1\\le v\\le2$"
]
]
},
"e1493a": {
"c": "c1493",
"s": [
[
"3차 야코비안",
"\\begin{vmatrix}\\sin\\phi\\cos\\theta&-\\rho\\sin\\phi\\sin\\theta&\\rho\\cos\\phi\\cos\\theta\\\\ \\sin\\phi\\sin\\theta&\\rho\\sin\\phi\\cos\\theta&\\rho\\cos\\phi\\sin\\theta\\\\ \\cos\\phi&0&-\\rho\\sin\\phi\\end{vmatrix}"
],
[
"셋째 행 전개",
"\\cos\\phi\\,(-\\rho^2\\sin\\phi\\cos\\phi)-\\rho\\sin\\phi\\,(\\rho\\sin^2\\phi)=-\\rho^2\\sin\\phi\\ \\Rightarrow\\ |\\cdot|=\\rho^2\\sin\\phi"
]
],
"src": "14.9 예제 4",
"q": "공식 13 을 이용하여 구면좌표 삼중적분 공식을 유도하라 (핵심: 야코비안의 절댓값이 $\\rho^2\\sin\\phi$).",
"a": "$\\Big|\\dfrac{\\partial(x,y,z)}{\\partial(\\rho,\\theta,\\phi)}\\Big|=\\rho^2\\sin\\phi$"
},
"e1511a": {
"c": "c1511",
"s": [
[
"위치벡터와 수직",
"\\mathbf x\\cdot\\mathbf F=x(-y)+yx=0"
],
[
"크기",
"|\\mathbf F(x,y)|=\\sqrt{y^2+x^2}=|\\mathbf x|\\quad(\\text{원점에서 멀수록 큼})"
]
],
"src": "15.1 예제 1",
"q": "벡터장 $\\mathbf F(x,y)=-y\\,\\mathbf i+x\\,\\mathbf j$ 를 묘사하라.",
"a": "원점 중심 반시계 회전장, $|\\mathbf F|=|\\mathbf x|$"
},
"e1512a": {
"c": "c1512",
"s": [
[
"기울기장",
"\\nabla f=\\langle f_x,f_y\\rangle=\\langle 2xy,\\ x^2-3y^2\\rangle"
]
],
"src": "15.1 예제 6",
"q": "$f(x,y)=x^2y-y^3$ 의 기울기 벡터장을 구하라.",
"a": "$\\nabla f=2xy\\,\\mathbf i+(x^2-3y^2)\\,\\mathbf j$"
},
"e1521a": {
"c": "c1521",
"s": [
[
"매개화",
"x=\\cos t,\\ y=\\sin t,\\ 0\\le t\\le\\pi,\\quad ds=dt"
],
[
"계산",
"\\int_0^{\\pi}(2+\\cos^2t\\sin t)\\,dt=2\\pi+\\Big[-\\tfrac{\\cos^3t}{3}\\Big]_0^{\\pi}=2\\pi+\\frac23"
]
],
"src": "15.2 예제 1",
"q": "$C$ 가 단위원의 위쪽 절반일 때 $\\displaystyle\\int_C(2+x^2y)\\,ds$ 를 구하라.",
"a": "$2\\pi+\\dfrac23$",
"img": [
[
"15-023",
760,
486
]
]
},
"e1521b": {
"c": "c1521",
"s": [
[
"$ds$",
"|\\mathbf r'|=\\sqrt{\\sin^2t+\\cos^2t+1}=\\sqrt2"
],
[
"계산",
"\\int_0^{2\\pi}\\sin^2t\\cdot\\sqrt2\\,dt=\\sqrt2\\,\\pi"
]
],
"src": "15.2 예제 4",
"q": "$C$ 가 원주나선 $x=\\cos t,\\ y=\\sin t,\\ z=t\\ (0\\le t\\le2\\pi)$ 일 때 $\\displaystyle\\int_C y\\sin z\\,ds$ 를 구하라.",
"a": "$\\sqrt2\\,\\pi$",
"img": [
[
"15-034",
435,
710
]
]
},
"e1522a": {
"c": "c1522",
"s": [
[
"(a) $x=5t-5,\\ y=5t-3$",
"\\int_0^1\\big[(5t-3)^2\\cdot5+(5t-5)\\cdot5\\big]dt=5\\int_0^1(25t^2-25t+4)\\,dt=-\\frac56"
],
[
"(b) $y$ 를 매개변수로, $dx=-2y\\,dy$",
"\\int_{-3}^{2}\\big[y^2(-2y)+(4-y^2)\\big]dy=\\Big[-\\tfrac{y^4}{2}-\\tfrac{y^3}{3}+4y\\Big]_{-3}^{2}=\\frac{245}{6}"
]
],
"src": "15.2 예제 3",
"q": "$\\displaystyle\\int_C y^2dx+x\\,dy$ 를 (a) $C_1$: $(-5,-3)$ 에서 $(0,2)$ 까지의 선분, (b) $C_2$: 포물선 $x=4-y^2$ 위 $(-5,-3)$ 에서 $(0,2)$ 까지에 대해 구하라.",
"a": "(a) $-\\dfrac56$  (b) $\\dfrac{245}{6}$",
"n": "같은 두 점을 잇는데 값이 다르다 → 이 장은 보존적이 아니다(경로 의존).",
"img": [
[
"15-029",
630,
505
]
]
},
"e1523a": {
"c": "c1523",
"s": [
[
"일 $\\int_C\\mathbf F\\cdot d\\mathbf r$",
"\\mathbf F\\cdot\\mathbf r'=\\langle\\cos^2t,-\\cos t\\sin t\\rangle\\cdot\\langle-\\sin t,\\cos t\\rangle=-2\\cos^2t\\sin t"
],
[
"계산",
"\\int_0^{\\pi/2}-2\\cos^2t\\sin t\\,dt=\\Big[\\tfrac23\\cos^3t\\Big]_0^{\\pi/2}=-\\frac23"
]
],
"src": "15.2 예제 6",
"q": "$\\mathbf F=x^2\\,\\mathbf i-xy\\,\\mathbf j$ 가 사분원 $\\mathbf r(t)=\\cos t\\,\\mathbf i+\\sin t\\,\\mathbf j\\ (0\\le t\\le\\frac{\\pi}{2})$ 를 따라 입자를 움직일 때 한 일을 구하라.",
"a": "$-\\dfrac23$",
"img": [
[
"15-040",
710,
707
]
]
},
"e1523b": {
"c": "c1523",
"s": [
[
"일",
"\\mathbf F\\cdot\\mathbf r'=t^3\\cdot1+t^5\\cdot2t+t^4\\cdot3t^2=t^3+5t^6"
],
[
"계산",
"\\frac14+\\frac57=\\frac{27}{28}"
]
],
"src": "15.2 예제 7",
"q": "$\\mathbf F=xy\\,\\mathbf i+yz\\,\\mathbf j+zx\\,\\mathbf k$, $C:\\ x=t,\\ y=t^2,\\ z=t^3\\ (0\\le t\\le1)$ 일 때 $\\displaystyle\\int_C\\mathbf F\\cdot d\\mathbf r$ 를 구하라.",
"a": "$\\dfrac{27}{28}$",
"img": [
[
"15-042",
760,
783
]
]
},
"e1531a": {
"c": "c1531",
"s": [
[
"잠재적 함수 (예제 3)",
"f=3x+x^2y-y^3"
],
[
"끝점",
"\\mathbf r(0)=(0,1),\\qquad\\mathbf r(\\pi)=(0,-e^{\\pi})"
],
[
"기본정리",
"f(0,-e^{\\pi})-f(0,1)=e^{3\\pi}-(-1)=e^{3\\pi}+1"
]
],
"src": "15.3 예제 4",
"q": "$\\mathbf F=(3+2xy)\\,\\mathbf i+(x^2-3y^2)\\,\\mathbf j$, $C:\\ \\mathbf r(t)=e^t\\sin t\\,\\mathbf i+e^t\\cos t\\,\\mathbf j\\ (0\\le t\\le\\pi)$ 일 때 $\\displaystyle\\int_C\\mathbf F\\cdot d\\mathbf r$ 를 구하라.",
"a": "$e^{3\\pi}+1$"
},
"e1533a": {
"c": "c1533",
"s": [
[
"(a) $P_y$ vs $Q_x$",
"P_y=-1\\neq1=Q_x"
],
[
"(b) $P_y=Q_x$, 정의역 $\\mathbb R^2$ (단순연결)",
"P_y=2x=Q_x"
],
[
"(b) 잠재적 함수",
"f=3x+x^2y+g(y),\\quad f_y=x^2+g'=x^2-3y^2\\Rightarrow g=-y^3+K"
]
],
"src": "15.3 예제 2, 3",
"q": "(a) $\\mathbf F=(x-y)\\,\\mathbf i+(x-2)\\,\\mathbf j$, (b) $\\mathbf F=(3+2xy)\\,\\mathbf i+(x^2-3y^2)\\,\\mathbf j$ 가 보존적인지 판정하고, 보존적이면 잠재적 함수를 구하라.",
"a": "(a) 보존적 아님  (b) $f=3x+x^2y-y^3+K$"
},
"e1533b": {
"c": "c1533",
"s": [
[
"$f_x$ 적분",
"f=xy^2+g(y,z)"
],
[
"$f_y$ 비교",
"2xy+g_y=2xy+e^{3z}\\Rightarrow g=ye^{3z}+h(z)"
],
[
"$f_z$ 비교",
"3ye^{3z}+h'(z)=3ye^{3z}\\Rightarrow h=K"
]
],
"src": "15.3 예제 5",
"q": "$\\mathbf F=y^2\\,\\mathbf i+(2xy+e^{3z})\\,\\mathbf j+3ye^{3z}\\,\\mathbf k$ 의 잠재적 함수를 구하라.",
"a": "$f=xy^2+ye^{3z}+K$"
},
"e1541a": {
"c": "c1541",
"s": [
[
"그린 정리",
"Q_x-P_y=y-0=y"
],
[
"계산",
"\\int_0^1\\!\\int_0^{1-x}y\\,dy\\,dx=\\int_0^1\\frac{(1-x)^2}{2}dx=\\frac16"
]
],
"src": "15.4 예제 1",
"q": "$C$ 가 $(0,0)\\to(1,0)\\to(0,1)\\to(0,0)$ 인 삼각형일 때 $\\displaystyle\\oint_C x^4dx+xy\\,dy$ 를 구하라.",
"a": "$\\dfrac16$",
"g": [
[
"svg",
"ge1541a",
"삼각형 경계(양의 방향)와 안쪽 D"
]
]
},
"e1541b": {
"c": "c1541",
"s": [
[
"그린 정리",
"Q_x-P_y=7-3=4"
],
[
"계산",
"4\\cdot\\pi\\cdot3^2=36\\pi"
]
],
"src": "15.4 예제 2",
"q": "$C$ 가 원 $x^2+y^2=9$ (반시계)일 때 $\\displaystyle\\oint_C(3y-e^{\\sin x})\\,dx+\\big(7x+\\sqrt{y^4+1}\\big)\\,dy$ 를 구하라.",
"a": "$36\\pi$"
},
"e1542a": {
"c": "c1542",
"s": [
[
"넓이 공식 $A=\\frac12\\oint x\\,dy-y\\,dx$",
"x=a\\cos t,\\ y=b\\sin t"
],
[
"계산",
"\\frac12\\int_0^{2\\pi}(ab\\cos^2t+ab\\sin^2t)\\,dt=\\pi ab"
]
],
"src": "15.4 예제 3",
"q": "타원 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$ 의 넓이를 구하라.",
"a": "$\\pi ab$"
},
"e1543a": {
"c": "c1543",
"s": [
[
"그린 정리 (구멍 있는 영역도 경계 전체로)",
"Q_x-P_y=3y-2y=y"
],
[
"극좌표",
"\\int_0^{\\pi}\\!\\int_1^2r\\sin\\theta\\,r\\,dr\\,d\\theta=2\\cdot\\frac73=\\frac{14}{3}"
]
],
"src": "15.4 예제 4",
"q": "$C$ 가 원 $x^2+y^2=1$ 과 $x^2+y^2=4$ 사이의 상반부 평면에 있는 반고리 모양 영역 $D$ 의 경계(양의 방향)일 때 $\\displaystyle\\oint_C y^2dx+3xy\\,dy$ 를 구하라.",
"a": "$\\dfrac{14}{3}$",
"g": [
[
"svg",
"ge1543a",
"경계: 바깥 반원 반시계, 안쪽 반원 시계, 아래 두 선분"
]
]
},
"e1543b": {
"c": "c1543",
"s": [
[
"원점 밖 $Q_x=P_y$",
"Q_x=P_y=\\frac{y^2-x^2}{(x^2+y^2)^2}"
],
[
"$C$ 와 작은 원 $C'$ 사이 영역에 그린",
"\\oint_C\\mathbf F\\cdot d\\mathbf r-\\oint_{C'}\\mathbf F\\cdot d\\mathbf r=\\iint_D 0\\,dA=0"
],
[
"작은 원",
"\\oint_{C'}=\\int_0^{2\\pi}\\frac{a^2\\sin^2t+a^2\\cos^2t}{a^2}dt=2\\pi"
]
],
"src": "15.4 예제 5",
"q": "$\\mathbf F=\\dfrac{-y\\,\\mathbf i+x\\,\\mathbf j}{x^2+y^2}$ 일 때, 원점을 감싸는 양의 방향 단순닫힌곡선 $C$ 에 대해 $\\oint_C\\mathbf F\\cdot d\\mathbf r=2\\pi$ 임을 보여라.",
"a": "$2\\pi$",
"g": [
[
"svg",
"ge1543b",
"C 와 작은 원 $C'$ 사이에서 그린 정리"
]
]
},
"e1551a": {
"c": "c1551",
"s": [
[
"curl",
"\\nabla\\times\\mathbf F=\\begin{vmatrix}\\mathbf i&\\mathbf j&\\mathbf k\\\\ \\partial_x&\\partial_y&\\partial_z\\\\ xz&xyz&-y^2\\end{vmatrix}=\\langle -2y-xy,\\ x-0,\\ yz-0\\rangle"
]
],
"src": "15.5 예제 1",
"q": "$\\mathbf F=xz\\,\\mathbf i+xyz\\,\\mathbf j-y^2\\,\\mathbf k$ 의 curl 을 구하라.",
"a": "$\\langle -y(2+x),\\ x,\\ yz\\rangle$"
},
"e1551b": {
"c": "c1551",
"s": [
[
"curl $=\\mathbf 0$, 정의역 $\\mathbb R^3$",
"\\langle 6xyz^2-6xyz^2,\\ 3y^2z^2-3y^2z^2,\\ 2yz^3-2yz^3\\rangle=\\mathbf 0"
],
[
"잠재적 함수",
"f=xy^2z^3+g(y,z),\\quad f_y=2xyz^3\\Rightarrow g_y=0,\\quad f_z=3xy^2z^2\\Rightarrow g=K"
]
],
"src": "15.5 예제 3",
"q": "$\\mathbf F=y^2z^3\\,\\mathbf i+2xyz^3\\,\\mathbf j+3xy^2z^2\\,\\mathbf k$ 가 보존적임을 보이고 잠재적 함수를 구하라.",
"a": "$f=xy^2z^3+K$"
},
"e1552a": {
"c": "c1552",
"s": [
[
"div",
"\\frac{\\partial}{\\partial x}(xz)+\\frac{\\partial}{\\partial y}(xyz)+\\frac{\\partial}{\\partial z}(-y^2)=z+xz"
]
],
"src": "15.5 예제 4",
"q": "$\\mathbf F=xz\\,\\mathbf i+xyz\\,\\mathbf j-y^2\\,\\mathbf k$ 의 div 를 구하라.",
"a": "$z+xz$"
},
"e1562a": {
"c": "c1562",
"s": [
[
"매개화",
"\\mathbf r(\\phi,\\theta)=\\langle a\\sin\\phi\\cos\\theta,\\ a\\sin\\phi\\sin\\theta,\\ a\\cos\\phi\\rangle"
],
[
"$|\\mathbf r_\\phi\\times\\mathbf r_\\theta|$",
"a^2\\sin\\phi"
],
[
"넓이",
"\\int_0^{2\\pi}\\!\\int_0^{\\pi}a^2\\sin\\phi\\,d\\phi\\,d\\theta=4\\pi a^2"
]
],
"src": "15.6 예제 10",
"q": "반지름 $a$ 인 구의 겉넓이를 구하라.",
"a": "$4\\pi a^2$"
},
"e1571a": {
"c": "c1571",
"s": [
[
"매개화",
"x=\\sin\\phi\\cos\\theta,\\quad dS=\\sin\\phi\\,d\\phi\\,d\\theta"
],
[
"계산",
"\\int_0^{2\\pi}\\cos^2\\theta\\,d\\theta\\int_0^{\\pi}\\sin^3\\phi\\,d\\phi=\\pi\\cdot\\frac43=\\frac{4\\pi}{3}"
]
],
"src": "15.7 예제 1",
"q": "$S$ 가 단위구면일 때 $\\displaystyle\\iint_S x^2\\,dS$ 를 구하라.",
"a": "$\\dfrac{4\\pi}{3}$"
},
"e1573a": {
"c": "c1573",
"s": [
[
"구면",
"\\mathbf n=\\langle x,y,z\\rangle,\\qquad\\mathbf F\\cdot\\mathbf n=2xz+y^2"
],
[
"대칭",
"\\iint 2xz\\,dS=0,\\qquad\\iint y^2dS=\\tfrac13\\cdot4\\pi"
],
[
"결과",
"\\frac{4\\pi}{3}"
]
],
"src": "15.7 예제 4",
"q": "단위구면 $x^2+y^2+z^2=1$ (바깥 방향)을 지나는 $\\mathbf F=z\\,\\mathbf i+y\\,\\mathbf j+x\\,\\mathbf k$ 의 유량을 구하라.",
"a": "$\\dfrac{4\\pi}{3}$"
},
"e1581a": {
"c": "c1581",
"s": [
[
"curl",
"\\nabla\\times\\mathbf F=\\langle0,0,1+2y\\rangle"
],
[
"곡면 $z=2-y$ (위로)",
"d\\mathbf S=\\langle0,1,1\\rangle dA"
],
[
"스토크스",
"\\iint_{r\\le1}(1+2y)\\,dA=\\pi+0=\\pi"
]
],
"src": "15.8 예제 1",
"q": "$\\mathbf F=-y^2\\,\\mathbf i+x\\,\\mathbf j+z^2\\,\\mathbf k$, $C$ 는 평면 $y+z=2$ 와 원기둥 $x^2+y^2=1$ 의 교선(위에서 볼 때 반시계)일 때 $\\displaystyle\\oint_C\\mathbf F\\cdot d\\mathbf r$ 를 구하라.",
"a": "$\\pi$",
"img": [
[
"15-167",
658,
714
]
]
},
"e1581b": {
"c": "c1581",
"s": [
[
"경계",
"C:\\ x^2+y^2=1,\\ z=\\sqrt3:\\ \\mathbf r(t)=\\langle\\cos t,\\sin t,\\sqrt3\\rangle"
],
[
"스토크스",
"\\oint_C\\mathbf F\\cdot d\\mathbf r=\\int_0^{2\\pi}\\big(\\sqrt3\\cos t(-\\sin t)+\\sqrt3\\sin t\\cos t\\big)dt=0"
]
],
"src": "15.8 예제 2",
"q": "$\\mathbf F=xz\\,\\mathbf i+yz\\,\\mathbf j+xy\\,\\mathbf k$, $S$ 는 구면 $x^2+y^2+z^2=4$ 중 원기둥 $x^2+y^2=1$ 안, $xy$평면 위 부분일 때 $\\displaystyle\\iint_S\\nabla\\times\\mathbf F\\cdot d\\mathbf S$ 를 구하라.",
"a": "$0$",
"img": [
[
"15-169",
740,
582
]
]
},
"e1591a": {
"c": "c1591",
"s": [
[
"발산정리",
"\\nabla\\cdot\\mathbf F=y+2y=3y"
],
[
"영역",
"-1\\le x\\le1,\\ 0\\le z\\le1-x^2,\\ 0\\le y\\le2-z"
],
[
"계산",
"\\int_{-1}^{1}\\!\\int_0^{1-x^2}\\frac32(2-z)^2\\,dz\\,dx=\\int_{-1}^{1}\\frac{8-(x^2+1)^3}{2}dx=\\frac{184}{35}"
]
],
"src": "15.9 예제 2",
"q": "$\\mathbf F=xy\\,\\mathbf i+(y^2+e^{xz^2})\\,\\mathbf j+\\sin(xy)\\,\\mathbf k$, $E$ 는 포물기둥 $z=1-x^2$ 과 평면 $z=0,\\ y=0,\\ y+z=2$ 로 둘러싸인 영역이고 $S$ 가 $E$ 의 경계곡면(바깥 방향)일 때 $\\displaystyle\\iint_S\\mathbf F\\cdot d\\mathbf S$ 를 구하라.",
"a": "$\\dfrac{184}{35}$",
"img": [
[
"15-177",
760,
623
]
]
}
}
};
