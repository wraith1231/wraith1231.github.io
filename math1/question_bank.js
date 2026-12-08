window.QUIZ_POOL = [
  {
    "source": "EP.01 하",
    "stemHtml": "음수와 음수의 곱 <code>(-3) × (-4)</code>의 값은?",
    "choices": [
      "-12",
      "-7",
      "7",
      "12"
    ],
    "answer": 3,
    "okMsg": "(-) × (-) = (+), 3 × 4 = 12!",
    "explanationHtml": "부호를 반대로 두 번 뒤집으면 양수(+)가 됩니다. <code>(-3) × (-4) = +12</code>."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "괄호 전개 <code>-3(x - 4)</code>를 바르게 전개한 식은?",
    "choices": [
      "-3x - 12",
      "-3x + 12",
      "3x - 12",
      "-3x - 4"
    ],
    "answer": 1,
    "okMsg": "분배법칙: (-3)×x + (-3)×(-4) = -3x + 12!",
    "explanationHtml": "괄호 앞의 <code>-3</code>을 <code>x</code>와 <code>-4</code> 모두에 곱하면 <code>-3x + 12</code>입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>2x - 6 = 10</code>의 해는?",
    "choices": [
      "x = 2",
      "x = 4",
      "x = 8",
      "x = 16"
    ],
    "answer": 2,
    "okMsg": "양변에 +6 → 2x = 16 → 양변 ÷2 → x = 8!",
    "explanationHtml": "양변에 6을 더하면 <code>2x = 16</code>, 양변을 2로 나누면 <code>x = 8</code>입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "등호(<code>=</code>)에서 <code>x - 5 = 9</code>가 <code>x = 9 + 5</code>가 되는 진짜 원리는?",
    "choices": [
      "부호가 저절로 바뀐다",
      "양변에 똑같이 +5를 더했기 때문이다",
      "양변에 5를 곱했기 때문이다",
      "오른쪽에서 5를 뺐기 때문이다"
    ],
    "answer": 1,
    "okMsg": "양팔 저울 양변에 똑같이 +5를 더해 왼쪽 -5를 0으로 지운 결과!",
    "explanationHtml": "등식의 양변에 같은 수 <code>+5</code>를 더하면 <code>x - 5 + 5 = 9 + 5</code>, 즉 <code>x = 14</code>가 됩니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "분수 계산 <code>2/3 - 1/4</code>의 결과는?",
    "choices": [
      "1/12",
      "5/12",
      "1/7",
      "7/12"
    ],
    "answer": 1,
    "okMsg": "분모 12로 통분: 8/12 - 3/12 = 5/12!",
    "explanationHtml": "최소공배수 12로 통분하면 <code>8/12 - 3/12 = 5/12</code>입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "분수 방정식 <code>(3/4)x - 2 = 7</code>의 해는?",
    "choices": [
      "x = 9",
      "x = 12",
      "x = 15",
      "x = 16"
    ],
    "answer": 1,
    "okMsg": "양변 ×4 → 3x - 8 = 28 → 3x = 36 → x = 12!",
    "explanationHtml": "양변의 모든 항에 4를 곱하면 <code>3x - 8 = 28</code> → <code>3x = 36</code> → <code>x = 12</code>입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "방정식 <code>(x + 1)/2 = (x - 3)/3</code>의 해는?",
    "choices": [
      "x = -9",
      "x = -3",
      "x = 3",
      "x = 9"
    ],
    "answer": 0,
    "okMsg": "양변 ×6 → 3(x+1) = 2(x-3) → 3x+3 = 2x-6 → x = -9!",
    "explanationHtml": "양변에 6을 곱하면 <code>3(x + 1) = 2(x - 3)</code> → <code>3x + 3 = 2x - 6</code> → <code>x = -9</code>."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "일차방정식 <code>a(x - 1) = 4x - 2</code>의 해가 <code>x = 3</code>일 때, 상수 <code>a</code>의 값은?",
    "choices": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": 2,
    "okMsg": "x = 3을 대입하면 2a = 10이므로 a = 5!",
    "explanationHtml": "해 <code>x = 3</code>을 대입하면 <code>a(3 - 1) = 4(3) - 2</code> → <code>2a = 10</code> → <code>a = 5</code>입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "<code>x</code>에 대한 방정식 <code>(a - 2)x = b + 3</code>의 해가 <strong>무수히 많을</strong> 때, <code>a + b</code>의 값은?",
    "choices": [
      "-5",
      "-1",
      "1",
      "5"
    ],
    "answer": 1,
    "okMsg": "0·x = 0 꼴이어야 하므로 a = 2, b = -3 → a + b = -1!",
    "explanationHtml": "일차방정식 <code>Ax = B</code>의 해가 무수히 많으려면 <code>A = 0</code>이고 <code>B = 0</code>이어야 합니다. <code>a = 2, b = -3</code>이므로 <code>a + b = -1</code>입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "두 일차방정식 <code>2(x - 3) = x - 1</code>과 <code>(x + k)/3 - (x - 1)/2 = 1</code>의 해가 서로 같을 때, 상수 <code>k</code>의 값은?",
    "choices": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answer": 1,
    "okMsg": "첫 식의 해 x = 5를 둘째 식에 대입하면 (5 + k)/3 - 2 = 1 → k = 4!",
    "explanationHtml": "첫째 식에서 <code>2x - 6 = x - 1</code> → <code>x = 5</code>. 둘째 식에 대입하면 <code>(5 + k)/3 - 4/2 = 1</code> → <code>(5 + k)/3 = 3</code> → <code>k = 4</code>입니다."
  },
  {
    "source": "EP.02 하 · 교재 p.9 예제 1",
    "stemHtml": "다음 중 수학에서 <strong>집합</strong>이 되는 것은?",
    "choices": [
      "나쁜 사람들의 모임",
      "머리 좋은 사람들의 모임",
      "IQ 150 이상인 사람들의 모임",
      "운동 잘 하는 사람들의 모임"
    ],
    "answer": 2,
    "okMsg": "기준이 객관적이고 분명한 모임만 집합!",
    "explanationHtml": "'IQ 150 이상'은 수치 기준이 분명하므로 집합이지만, 나머지는 주관적이어서 집합이 아닙니다."
  },
  {
    "source": "EP.02 하 · 교재 p.9 예제 2",
    "stemHtml": "집합 <code>A = {2, 3, 5, 7}</code>을 조건제시법으로 바르게 나타낸 것은?",
    "choices": [
      "{x | x는 10 이하의 홀수}",
      "{x | x는 10 이하의 소수}",
      "{x | x는 8 이하의 자연수}",
      "{x | x는 12의 양의 약수}"
    ],
    "answer": 1,
    "okMsg": "2, 3, 5, 7은 10 이하의 소수!",
    "explanationHtml": "10 이하의 소수는 2, 3, 5, 7 네 개뿐입니다."
  },
  {
    "source": "EP.02 하 · 교재 p.10 예제 4",
    "stemHtml": "집합 <code>A = {1, 2, 3}</code>의 부분집합의 총 개수는?",
    "choices": [
      "3개",
      "6개",
      "8개",
      "9개"
    ],
    "answer": 2,
    "okMsg": "원소 3개 → 2³ = 8개 (공집합 포함)!",
    "explanationHtml": "각 원소마다 포함/미포함 2가지 선택이 있으므로 <code>2³ = 8</code>개입니다."
  },
  {
    "source": "EP.02 하 · 교재 p.10 예제 5",
    "stemHtml": "전체집합 <code>U = {1,2,3,4,5,6,7}</code>, <code>A = {1,2,5,7}</code>, <code>B = {1,2,4,6}</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": 2,
    "okMsg": "A ∪ B = {1, 2, 4, 5, 6, 7} → 6개!",
    "explanationHtml": "<code>n(A)=4, n(B)=4, n(A∩B)=2</code>이므로 <code>4 + 4 - 2 = 6</code>입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "원소가 하나도 없는 집합을 뜻하는 기호는?",
    "choices": [
      "{0}",
      "∅",
      "U",
      "∞"
    ],
    "answer": 1,
    "okMsg": "공집합은 ∅ 또는 { }로 표시!",
    "explanationHtml": "<code>{0}</code>은 원소 0을 1개 가진 집합이고, 공집합은 <code>∅</code>입니다."
  },
  {
    "source": "EP.02 중 · 교재 p.10 예제 5",
    "stemHtml": "<code>A = {1,2,5,7}</code>, <code>C = {2,5,6,7}</code>일 때 <code>n(A ∩ C<sup>c</sup>)</code>, 즉 <code>n(A - C)</code>는?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 0,
    "okMsg": "A에만 속하는 원소는 {1}뿐이므로 1개!",
    "explanationHtml": "<code>A - C = {1}</code>이므로 원소 개수는 <code>1</code>입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 45</code>, <code>n(B) = 38</code>, <code>n(A ∩ B) = 15</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "53",
      "68",
      "83",
      "98"
    ],
    "answer": 1,
    "okMsg": "45 + 38 - 15 = 68!",
    "explanationHtml": "교집합 15개를 두 번 셌으므로 한 번 빼면 <code>45 + 38 - 15 = 68</code>."
  },
  {
    "source": "EP.02 중 · 교재 p.10 예제 3",
    "stemHtml": "<code>A = {2, 3}</code>, <code>B = {x+y | x,y∈A}</code>, <code>C = {xy | x,y∈A}</code>일 때 <code>A ∪ (B ∩ C)</code>는?",
    "choices": [
      "{2, 3}",
      "{2, 3, 4, 6}",
      "{4, 6}",
      "{2, 3, 4, 5, 6, 9}"
    ],
    "answer": 1,
    "okMsg": "B={4,5,6}, C={4,6,9} → B∩C={4,6} → A∪(B∩C)={2,3,4,6}!",
    "explanationHtml": "<code>B = {4, 5, 6}</code>, <code>C = {4, 6, 9}</code>이므로 <code>B ∩ C = {4, 6}</code>, 따라서 <code>{2, 3, 4, 6}</code>."
  },
  {
    "source": "EP.02 상 · 교재 p.10 예제 6",
    "stemHtml": "1에서 100까지의 자연수 중 4, 5, 6 중 적어도 하나로 나누어떨어지는 자연수의 개수는?",
    "choices": [
      "45",
      "46",
      "47",
      "48"
    ],
    "answer": 1,
    "okMsg": "25 + 20 + 16 - 5 - 3 - 8 + 1 = 46!",
    "explanationHtml": "4의 배수 25, 5의 배수 20, 6의 배수 16, 공배수(20, 30, 12의 배수) 5, 3, 8, 60의 배수 1 → <code>25+20+16-5-3-8+1 = 46</code>."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "전체집합 <code>U</code>(<code>n(U) = 50</code>)의 두 부분집합 <code>A, B</code>에 대해 <code>n(A) = 32</code>, <code>n(B) = 27</code>일 때, <code>n(A ∩ B)</code>의 최댓값 <code>M</code>과 최솟값 <code>m</code>의 합 <code>M + m</code>은?",
    "choices": [
      "27",
      "32",
      "36",
      "41"
    ],
    "answer": 2,
    "okMsg": "M = min(32, 27) = 27, m = 32 + 27 - 50 = 9 → M + m = 36!",
    "explanationHtml": "교집합이 가장 클 때는 작은 집합이 큰 집합에 포함될 때(<code>M = 27</code>), 가장 작을 때는 합집합이 <code>U</code> 전체가 될 때(<code>m = 32 + 27 - 50 = 9</code>)이므로 <code>M + m = 36</code>입니다."
  },
  {
    "source": "EP.03 하 · 교재 p.12 예제 7",
    "stemHtml": "명제 'x, y가 자연수이면 xy도 자연수이다'의 역·이·대우 중 <strong>항상 참인 명제</strong>는?",
    "choices": [
      "역",
      "이",
      "대우",
      "모두 참"
    ],
    "answer": 2,
    "okMsg": "원래 명제가 참이면 대우도 반드시 참!",
    "explanationHtml": "역(<code>xy</code>가 자연수이면 <code>x, y</code>도 자연수)은 반례 <code>x=1/2, y=2</code>로 거짓이며, 대우는 항상 참입니다."
  },
  {
    "source": "EP.03 하 · 교재 p.11 개념",
    "stemHtml": "참인 명제 <code>p ⇒ q</code>에서 <code>p</code>는 <code>q</code>이기 위한 무슨 조건인가?",
    "choices": [
      "필요조건",
      "충분조건",
      "필요충분조건",
      "무관조건"
    ],
    "answer": 1,
    "okMsg": "화살을 쏘는 작은 집합 쪽(p)이 충분조건!",
    "explanationHtml": "<code>P ⊂ Q</code>일 때 <code>p</code>는 <code>q</code>이기 위한 <strong>충분조건</strong>, <code>q</code>는 <code>p</code>이기 위한 <strong>필요조건</strong>입니다."
  },
  {
    "source": "EP.03 하 · 교재 p.11 개념",
    "stemHtml": "명제 <code>p → q</code>의 <strong>대우</strong>를 바르게 나타낸 것은?",
    "choices": [
      "q → p",
      "~p → ~q",
      "~q → ~p",
      "p ⇔ q"
    ],
    "answer": 2,
    "okMsg": "자리 바꾸고 둘 다 부정하면 대우(~q → ~p)!",
    "explanationHtml": "역은 <code>q → p</code>, 이는 <code>~p → ~q</code>, 대우는 <code>~q → ~p</code>입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 '<code>x &gt; 0</code>이고 <code>y &gt; 0</code>이다'의 부정(<code>~</code>)은?",
    "choices": [
      "x ≤ 0이고 y ≤ 0이다",
      "x ≤ 0 또는 y ≤ 0이다",
      "x < 0 또는 y < 0이다",
      "x < 0이고 y < 0이다"
    ],
    "answer": 1,
    "okMsg": "'이고'의 부정은 '또는', '>'의 부정은 '≤'!",
    "explanationHtml": "드모르간 법칙에 따라 <code>(A 이고 B)</code>의 부정은 <code>(~A 또는 ~B)</code>입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <code>p → q</code>가 거짓임을 증명하는 가장 확실한 방법은?",
    "choices": [
      "대우가 참임을 보인다",
      "p는 참이고 q는 거짓인 반례 1개를 찾는다",
      "p도 거짓이고 q도 거짓인 예를 찾는다",
      "역이 거짓임을 보인다"
    ],
    "answer": 1,
    "okMsg": "반례 딱 1개만 찾으면 명제는 거짓!",
    "explanationHtml": "가정 <code>p</code>는 만족하지만 결론 <code>q</code>를 만족하지 않는 반례 1개면 충분합니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "조건 '<code>x = 2</code>'는 '<code>x² = 4</code>'이기 위한 무슨 조건인가?",
    "choices": [
      "충분조건이지만 필요조건은 아니다",
      "필요조건이지만 충분조건은 아니다",
      "필요충분조건이다",
      "아무 조건도 아니다"
    ],
    "answer": 0,
    "okMsg": "{2} ⊂ {-2, 2} → 작은 쪽이 큰 쪽으로 화살 쏘니 충분조건!",
    "explanationHtml": "<code>x = 2 ⇒ x² = 4</code>는 참이지만 역(<code>x = -2</code> 반례)은 거짓이므로 충분조건입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "조건 <code>p, q</code>의 진리집합이 <code>P, Q</code>일 때 명제 <code>p → q</code>가 참일 필요충분조건은?",
    "choices": [
      "P ⊃ Q",
      "P ⊂ Q",
      "P ∩ Q = ∅",
      "P ∪ Q = ∅"
    ],
    "answer": 1,
    "okMsg": "P ⊂ Q이면 p → q가 참!",
    "explanationHtml": "가정의 진리집합 <code>P</code>가 결론의 진리집합 <code>Q</code>에 포함(<code>P ⊂ Q</code>)될 때 참입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "세 조건 <code>p, q, r</code>에 대해 두 명제 <code>p ⇒ q</code>와 <code>~r ⇒ ~q</code>가 모두 참일 때, 항상 참인 명제는?",
    "choices": [
      "r ⇒ p",
      "~p ⇒ ~r",
      "p ⇒ r",
      "q ⇒ p"
    ],
    "answer": 2,
    "okMsg": "~r ⇒ ~q의 대우는 q ⇒ r이므로 삼단논법으로 p ⇒ r이 참!",
    "explanationHtml": "<code>~r ⇒ ~q</code>의 대우 <code>q ⇒ r</code>이 참이므로 <code>p ⇒ q ⇒ r</code>, 즉 <code>p ⇒ r</code>이 항상 참입니다."
  },
  {
    "source": "EP.03 상 · 교재 p.12 예제 8",
    "stemHtml": "명제 '<code>|x - 2| &lt; a</code>이면 <code>x² - x - 20 &lt; 0</code>이다'가 참일 때 정수 <code>a</code>의 최댓값은?",
    "choices": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answer": 1,
    "okMsg": "(2-a, 2+a) ⊂ (-4, 5) → a ≤ 6 이고 a ≤ 3 → 최댓값 3!",
    "explanationHtml": "<code>x² - x - 20 = (x-5)(x+4) &lt; 0</code> → <code>-4 &lt; x &lt; 5</code>. <code>2 - a ≥ -4</code>(<code>a ≤ 6</code>)와 <code>2 + a ≤ 5</code>(<code>a ≤ 3</code>)를 동시에 만족하는 최댓값은 <code>3</code>."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "실수 <code>x, y</code>에 대한 두 조건 <code>p: |x| + |y| = 0</code>, <code>q: x² - 2xy + y² = 0</code>에 대해 <code>p</code>는 <code>q</code>이기 위한 무슨 조건인가?",
    "choices": [
      "충분조건이지만 필요조건은 아니다",
      "필요조건이지만 충분조건은 아니다",
      "필요충분조건이다",
      "아무 조건도 아니다"
    ],
    "answer": 0,
    "okMsg": "p는 x = y = 0, q는 x = y이므로 P ⊂ Q(진부분집합) → 충분조건!",
    "explanationHtml": "<code>p ⇔ x = 0 그리고 y = 0</code>이고 <code>q ⇔ (x - y)² = 0 ⇔ x = y</code>입니다. <code>p ⇒ q</code>는 참이지만 역은 반례 <code>(1, 1)</code>로 거짓이므로 충분조건이지만 필요조건은 아닙니다."
  },
  {
    "source": "EP.04 하 · 교재 p.13 개념",
    "stemHtml": "수체계의 포함 관계를 바르게 나타낸 것은?",
    "choices": [
      "N ⊂ Z ⊂ Q ⊂ R ⊂ C",
      "Z ⊂ N ⊂ Q ⊂ R ⊂ C",
      "N ⊂ Q ⊂ Z ⊂ R ⊂ C",
      "N ⊂ Z ⊂ R ⊂ Q ⊂ C"
    ],
    "answer": 0,
    "okMsg": "자연수(N) ⊂ 정수(Z) ⊂ 유리수(Q) ⊂ 실수(R) ⊂ 복소수(C)!",
    "explanationHtml": "자연수 → 정수 → 유리수 → 실수 → 복소수 순서로 확장됩니다."
  },
  {
    "source": "EP.04 하 · 교재 p.13 개념",
    "stemHtml": "<code>x ≠ 0</code>일 때 <code>x⁰</code>과 <code>x⁻²</code>의 값은 각각?",
    "choices": [
      "0, -2x",
      "1, 1/x²",
      "1, -x²",
      "x, 1/x²"
    ],
    "answer": 1,
    "okMsg": "x⁰ = 1, x⁻² = 1/x²!",
    "explanationHtml": "지수가 1씩 줄어들 때마다 밑 <code>x</code>로 나누므로 <code>x⁰ = 1</code>, <code>x⁻² = 1/x²</code>입니다."
  },
  {
    "source": "EP.04 하 · 교재 p.14 예제 1(1)",
    "stemHtml": "<code>(-a)³ × (-a)⁵</code>을 간단히 하면?",
    "choices": [
      "-a⁸",
      "a⁸",
      "-a¹⁵",
      "a¹⁵"
    ],
    "answer": 1,
    "okMsg": "(-a)⁸ = a⁸ (짝수 제곱이면 +)!",
    "explanationHtml": "밑이 같으므로 지수를 더하면 <code>(-a)⁸ = a⁸</code>입니다."
  },
  {
    "source": "EP.04 하 · 교재 p.27 연습 2(1)",
    "stemHtml": "<code>a³ × a⁴ ÷ a⁹</code>을 간단히 하면?",
    "choices": [
      "a²",
      "1/a²",
      "a¹⁶",
      "1/a¹⁶"
    ],
    "answer": 1,
    "okMsg": "a^(3+4-9) = a⁻² = 1/a²!",
    "explanationHtml": "<code>3 + 4 - 9 = -2</code>이므로 <code>a⁻² = 1/a²</code>입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "다음 중 무리수(유리수가 아닌 실수)인 것은?",
    "choices": [
      "0.333...",
      "-7/3",
      "√9",
      "√2"
    ],
    "answer": 3,
    "okMsg": "√2는 분수로 나타낼 수 없는 무리수!",
    "explanationHtml": "순환소수 <code>0.333... = 1/3</code>, <code>√9 = 3</code>은 모두 유리수이며 <code>√2</code>가 무리수입니다."
  },
  {
    "source": "EP.04 중 · 교재 p.14 예제 1(3)",
    "stemHtml": "<code>(6a⁴b⁵c³)² × (-2ab²)³</code>을 간단히 하면?",
    "choices": [
      "-288a¹¹b¹⁶c⁶",
      "288a¹¹b¹⁶c⁶",
      "-48a¹¹b¹⁶c⁶",
      "-288a⁹b¹¹c⁶"
    ],
    "answer": 0,
    "okMsg": "36a⁸b¹⁰c⁶ × (-8a³b⁶) = -288a¹¹b¹⁶c⁶!",
    "explanationHtml": "<code>36 × (-8) = -288</code>, <code>a⁸⁺³ = a¹¹</code>, <code>b¹⁰⁺⁶ = b¹⁶</code>, <code>c⁶</code>."
  },
  {
    "source": "EP.04 중 · 교재 p.27 연습 2(3)",
    "stemHtml": "<code>(a⁻⁴)² × (a⁻⁵)⁻³ ÷ a⁻⁵</code>을 간단히 하면?",
    "choices": [
      "a²",
      "a¹²",
      "a⁻²⁸",
      "a¹⁸"
    ],
    "answer": 1,
    "okMsg": "a⁻⁸ × a¹⁵ ÷ a⁻⁵ = a⁻⁸⁺¹⁵⁻⁽⁻⁵⁾ = a¹²!",
    "explanationHtml": "지수 계산: <code>(-8) + 15 - (-5) = 7 + 5 = 12</code> → <code>a¹²</code>."
  },
  {
    "source": "EP.04 중 · 교재 p.27 연습 4(6)",
    "stemHtml": "<code>8⁵ × (1/16)² ÷ 64</code>의 값은?",
    "choices": [
      "1",
      "2",
      "4",
      "8"
    ],
    "answer": 1,
    "okMsg": "2¹⁵ × 2⁻⁸ ÷ 2⁶ = 2^(15-8-6) = 2¹ = 2!",
    "explanationHtml": "모두 밑을 2로 바꾸면 <code>(2³)⁵ × (2⁻⁴)² ÷ 2⁶ = 2¹⁵ × 2⁻⁸ ÷ 2⁶ = 2¹ = 2</code>."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "<code>2<sup>x</sup> = 3</code>, <code>3<sup>y</sup> = 5</code>일 때, <code>2<sup>xy + 1</sup></code>의 값은?",
    "choices": [
      "6",
      "8",
      "10",
      "15"
    ],
    "answer": 2,
    "okMsg": "2^(xy) = (2^x)^y = 3^y = 5이므로 2^(xy+1) = 5 × 2 = 10!",
    "explanationHtml": "지수법칙에 따라 <code>2<sup>xy + 1</sup> = (2<sup>x</sup>)<sup>y</sup> × 2 = 3<sup>y</sup> × 2 = 5 × 2 = 10</code>입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "양수 <code>a</code>에 대해 <code>a<sup>x</sup> + a<sup>-x</sup> = 3</code>일 때, <code>a<sup>2x</sup> + a<sup>-2x</sup></code>의 값은?",
    "choices": [
      "5",
      "7",
      "9",
      "11"
    ],
    "answer": 1,
    "okMsg": "(a^x + a^(-x))² = a^(2x) + 2 + a^(-2x) = 9 → 7!",
    "explanationHtml": "양변을 제곱하면 <code>a<sup>2x</sup> + 2·a<sup>x</sup>·a<sup>-x</sup> + a<sup>-2x</sup> = 9</code>이고 <code>a<sup>x</sup>·a<sup>-x</sup> = 1</code>이므로 <code>a<sup>2x</sup> + a<sup>-2x</sup> = 7</code>입니다."
  },
  {
    "source": "EP.05 하 · 교재 p.14 예제 2",
    "stemHtml": "<code>√((-3)²) × √((-2)²) - √((-5)²)</code>의 값은?",
    "choices": [
      "-11",
      "1",
      "11",
      "-1"
    ],
    "answer": 1,
    "okMsg": "3 × 2 - 5 = 1! (√(a²) = |a|)",
    "explanationHtml": "짝수 제곱근은 항상 양수로 나오므로 <code>3 × 2 - 5 = 1</code>입니다."
  },
  {
    "source": "EP.05 하 · 교재 p.16 예제 7(1)",
    "stemHtml": "<code>⁵√(a²) × ³√a</code>를 분수 지수로 간단히 하면? (<code>a &gt; 0</code>)",
    "choices": [
      "a^(3/8)",
      "a^(11/15)",
      "a^(2/15)",
      "a^(7/15)"
    ],
    "answer": 1,
    "okMsg": "a^(2/5) × a^(1/3) = a^(6/15 + 5/15) = a^(11/15)!",
    "explanationHtml": "<code>2/5 + 1/3 = 11/15</code>이므로 <code>a<sup>11/15</sup></code>입니다."
  },
  {
    "source": "EP.05 하 · 교재 p.27 연습 4(3)",
    "stemHtml": "<code>(4/9)^(-1/2)</code>의 값은?",
    "choices": [
      "2/3",
      "3/2",
      "-2/3",
      "9/4"
    ],
    "answer": 1,
    "okMsg": "((2/3)²)^(-1/2) = (2/3)⁻¹ = 3/2!",
    "explanationHtml": "음수 지수는 역수, 1/2제곱은 루트이므로 <code>√(9/4) = 3/2</code>입니다."
  },
  {
    "source": "EP.05 하 · 교재 p.17 예제 10(3)",
    "stemHtml": "복소수 <code>(4 + 3i) - (2 - 5i)</code>를 계산하면?",
    "choices": [
      "2 - 2i",
      "2 + 8i",
      "6 - 2i",
      "6 + 8i"
    ],
    "answer": 1,
    "okMsg": "(4-2) + (3-(-5))i = 2 + 8i!",
    "explanationHtml": "실수부 <code>4 - 2 = 2</code>, 허수부 <code>3 - (-5) = 8</code> → <code>2 + 8i</code>."
  },
  {
    "source": "EP.05 하 · 교재 p.17 예제 10(4)",
    "stemHtml": "복소수 곱셈 <code>(1 + 2i)(2 - 3i)</code>의 결과는?",
    "choices": [
      "-4 + i",
      "8 + i",
      "8 - i",
      "2 - 6i"
    ],
    "answer": 1,
    "okMsg": "2 - 3i + 4i - 6i² = 2 + i + 6 = 8 + i!",
    "explanationHtml": "<code>i² = -1</code>이므로 <code>-6i² = +6</code>, 따라서 <code>8 + i</code>입니다."
  },
  {
    "source": "EP.05 중 · 교재 p.27 연습 3(1)",
    "stemHtml": "<code>√((-2)²) + ³√((-2)³) + ⁴√((-2)⁴) + ⁵√((-2)⁵)</code>의 값은?",
    "choices": [
      "-8",
      "0",
      "4",
      "8"
    ],
    "answer": 1,
    "okMsg": "2 + (-2) + 2 + (-2) = 0!",
    "explanationHtml": "짝수 제곱근은 +2, 홀수 제곱근은 -2로 나오므로 <code>2 - 2 + 2 - 2 = 0</code>."
  },
  {
    "source": "EP.05 중 · 교재 p.15 예제 5",
    "stemHtml": "<code>6√3 - √75 + √45 - 4√5 = a√3 + b√5</code>일 때 <code>a + b</code>는?",
    "choices": [
      "0",
      "1",
      "2",
      "-2"
    ],
    "answer": 0,
    "okMsg": "6√3 - 5√3 + 3√5 - 4√5 = √3 - √5 → a=1, b=-1 → a+b=0!",
    "explanationHtml": "<code>√75 = 5√3</code>, <code>√45 = 3√5</code>이므로 <code>√3 - √5</code> → <code>a = 1, b = -1</code> → <code>0</code>."
  },
  {
    "source": "EP.05 중 · 교재 p.17 예제 10(6)",
    "stemHtml": "복소수 나눗셈 합 <code>2/(1 - i) + 2/(1 + i)</code>의 값은?",
    "choices": [
      "0",
      "2",
      "2i",
      "4"
    ],
    "answer": 1,
    "okMsg": "(1 + i) + (1 - i) = 2!",
    "explanationHtml": "각 분모의 켤레복소수를 곱해 정리하면 <code>(1 + i) + (1 - i) = 2</code>입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "허수단위 <code>i</code>에 대해 <code>i + i² + i³ + ... + i<sup>2026</sup></code>의 값은?",
    "choices": [
      "0",
      "-1",
      "-1 + i",
      "1 + i"
    ],
    "answer": 2,
    "okMsg": "4개 주기 합이 0! 2026 = 4×506 + 2이므로 i + i² = -1 + i!",
    "explanationHtml": "<code>i + i² + i³ + i⁴ = i - 1 - i + 1 = 0</code>이 4개씩 반복됩니다. <code>2026 = 4 × 506 + 2</code>이므로 남는 두 항 <code>i + i² = -1 + i</code>입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "복소수 <code>z = (1 + i) / √2</code>일 때, <code>z<sup>8</sup></code>의 값은?",
    "choices": [
      "-1",
      "1",
      "i",
      "-i"
    ],
    "answer": 1,
    "okMsg": "z² = i → z⁴ = -1 → z⁸ = 1!",
    "explanationHtml": "<code>z² = (1 + 2i - 1)/2 = i</code>이므로 <code>z⁴ = i² = -1</code>, 따라서 <code>z⁸ = (-1)² = 1</code>입니다."
  },
  {
    "source": "EP.06 하 · 교재 p.19 예제 1(1)",
    "stemHtml": "<code>A = 2x²+5xy+y²</code>, <code>B = x²-3xy+2y²</code>, <code>C = -x²+xy-3y²</code>일 때 <code>A+B+C</code>는?",
    "choices": [
      "2x² + 3xy",
      "2x² + 3xy + y²",
      "4x² + 3xy",
      "2x² - 3xy"
    ],
    "answer": 0,
    "okMsg": "x²: 2+1-1=2, xy: 5-3+1=3, y²: 1+2-3=0 → 2x² + 3xy!",
    "explanationHtml": "동류항끼리 모으면 <code>2x² + 3xy</code>입니다."
  },
  {
    "source": "EP.06 하 · 교재 p.19 예제 2(1)",
    "stemHtml": "<code>(2x + 3y)²</code>을 바르게 전개한 식은?",
    "choices": [
      "4x² + 9y²",
      "4x² + 6xy + 9y²",
      "4x² + 12xy + 9y²",
      "2x² + 12xy + 3y²"
    ],
    "answer": 2,
    "okMsg": "가운데 2ab = 2(2x)(3y) = 12xy를 절대 빼먹지 말자!",
    "explanationHtml": "<code>(2x)² + 2(2x)(3y) + (3y)² = 4x² + 12xy + 9y²</code>."
  },
  {
    "source": "EP.06 하 · 교재 p.19 예제 2(3)",
    "stemHtml": "합차공식 <code>(5x + 2)(2 - 5x)</code>를 전개하면?",
    "choices": [
      "25x² - 4",
      "4 - 25x²",
      "25x² + 4",
      "4 - 20x + 25x²"
    ],
    "answer": 1,
    "okMsg": "(2 + 5x)(2 - 5x) = 4 - 25x²!",
    "explanationHtml": "부호가 같은 2가 앞, 부호가 다른 5x가 뒤이므로 <code>2² - (5x)² = 4 - 25x²</code>."
  },
  {
    "source": "EP.06 하 · 교재 p.28 연습 7",
    "stemHtml": "<code>A = 7x³+5x²-x-1</code>, <code>B = -2x³+4x²-5x+6</code>일 때 <code>A - B</code>는?",
    "choices": [
      "5x³ + x² - 6x + 5",
      "9x³ + x² + 4x - 7",
      "9x³ + 9x² + 4x - 7",
      "9x³ + x² - 4x - 7"
    ],
    "answer": 1,
    "okMsg": "빼기 분배 조심: 7-(-2)=9, 5-4=1, -1-(-5)=4, -1-6=-7!",
    "explanationHtml": "<code>9x³ + x² + 4x - 7</code>입니다."
  },
  {
    "source": "EP.06 하 · 교재 p.29 연습 9(10)",
    "stemHtml": "<code>(3x + 2)(2x - 5)</code>를 전개하면?",
    "choices": [
      "6x² - 11x - 10",
      "6x² + 11x - 10",
      "6x² - 19x - 10",
      "6x² - 11x + 10"
    ],
    "answer": 0,
    "okMsg": "6x² - 15x + 4x - 10 = 6x² - 11x - 10!",
    "explanationHtml": "분배법칙으로 전개하면 <code>6x² - 11x - 10</code>입니다."
  },
  {
    "source": "EP.06 중 · 교재 p.19 예제 3",
    "stemHtml": "<code>x + y = 5</code>, <code>xy = 3</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "16",
      "19",
      "22",
      "25"
    ],
    "answer": 1,
    "okMsg": "(x+y)² - 2xy = 25 - 6 = 19!",
    "explanationHtml": "곱셈공식 변형 <code>x² + y² = (x + y)² - 2xy = 25 - 6 = 19</code>."
  },
  {
    "source": "EP.06 중 · 교재 p.20 예제 4",
    "stemHtml": "<code>x + y = 4</code>, <code>xy = 2</code>일 때 <code>x³ + y³</code>의 값은?",
    "choices": [
      "40",
      "48",
      "56",
      "64"
    ],
    "answer": 0,
    "okMsg": "(x+y)³ - 3xy(x+y) = 64 - 24 = 40!",
    "explanationHtml": "<code>x³ + y³ = 4³ - 3×2×4 = 64 - 24 = 40</code>."
  },
  {
    "source": "EP.06 중 · 교재 p.29 연습 11(2)",
    "stemHtml": "<code>x + y = 3</code>, <code>xy = -2</code>일 때 <code>x³ + y³</code>의 값은?",
    "choices": [
      "9",
      "27",
      "45",
      "54"
    ],
    "answer": 2,
    "okMsg": "3³ - 3(-2)(3) = 27 + 18 = 45!",
    "explanationHtml": "<code>3³ - 3×(-2)×3 = 27 + 18 = 45</code>."
  },
  {
    "source": "EP.06 상 · 교재 p.30 연습 13",
    "stemHtml": "<code>a+b+c = 1</code>, <code>a²+b²+c² = 3/2</code>, <code>1/a+1/b+1/c = 1</code>일 때 <code>abc</code>는?",
    "choices": [
      "-1/4",
      "1/4",
      "-1/2",
      "1/2"
    ],
    "answer": 0,
    "okMsg": "ab+bc+ca = (1 - 3/2)/2 = -1/4, 통분하면 abc = ab+bc+ca = -1/4!",
    "explanationHtml": "<code>(a+b+c)² = a²+b²+c² + 2(ab+bc+ca)</code>에서 <code>ab+bc+ca = -1/4</code>이고, <code>(ab+bc+ca)/abc = 1</code>이므로 <code>abc = -1/4</code>."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "<code>x + 1/x = 3</code>일 때, <code>x³ + 1/x³</code>의 값은?",
    "choices": [
      "18",
      "21",
      "24",
      "27"
    ],
    "answer": 0,
    "okMsg": "(x + 1/x)³ - 3(x + 1/x) = 27 - 9 = 18!",
    "explanationHtml": "곱셈공식 변형 <code>x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 3³ - 3(3) = 18</code>입니다."
  },
  {
    "source": "EP.07 하 · 교재 p.20 예제 7",
    "stemHtml": "<code>x³ - 2x - 6</code>을 <code>x - 2</code>로 나눈 몫과 나머지는?",
    "choices": [
      "몫 x²+2x+2, 나머지 -2",
      "몫 x²-2x+2, 나머지 -2",
      "몫 x²+2x+2, 나머지 2",
      "몫 x²+2, 나머지 -2"
    ],
    "answer": 0,
    "okMsg": "0x² 자리를 비워 두고 나누면 몫 x²+2x+2, 나머지 -2!",
    "explanationHtml": "검산: <code>(x - 2)(x² + 2x + 2) - 2 = x³ - 2x - 6</code>."
  },
  {
    "source": "EP.07 하 · 교재 p.20 예제 8",
    "stemHtml": "<code>x³ - x + 3</code>을 <code>x - 1</code>로 나눈 나머지는?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "okMsg": "x = 1 대입(나머지 정리): 1 - 1 + 3 = 3!",
    "explanationHtml": "몫은 <code>x² + x</code>, 나머지는 <code>3</code>입니다."
  },
  {
    "source": "EP.07 하 · 교재 p.22 예제 1(2)",
    "stemHtml": "유리식 <code>1/(x+1) - 2/(2x-1)</code>을 간단히 하면?",
    "choices": [
      "-3 / ((x+1)(2x-1))",
      "3 / ((x+1)(2x-1))",
      "-1 / ((x+1)(2x-1))",
      "(4x+1) / ((x+1)(2x-1))"
    ],
    "answer": 0,
    "okMsg": "((2x-1) - 2(x+1)) / ((x+1)(2x-1)) = -3 / ((x+1)(2x-1))!",
    "explanationHtml": "통분하면 분자가 <code>2x - 1 - 2x - 2 = -3</code>이 됩니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "무리식 <code>1 / (√(x+1) - √x)</code>의 분모를 유리화하면?",
    "choices": [
      "√(x+1) - √x",
      "√(x+1) + √x",
      "1 / (2x+1)",
      "√x - √(x+1)"
    ],
    "answer": 1,
    "okMsg": "위아래에 √(x+1) + √x를 곱하면 분모가 (x+1)-x = 1!",
    "explanationHtml": "합차공식으로 분모가 <code>1</code>이 되어 <code>√(x+1) + √x</code>만 남습니다."
  },
  {
    "source": "EP.07 하 · 교재 p.22 예제 1(1)",
    "stemHtml": "<code>x + 1/x</code>를 하나의 유리식으로 통분하면?",
    "choices": [
      "(x + 1)/x",
      "(x² + 1)/x",
      "(x² + 1)/x²",
      "2/x"
    ],
    "answer": 1,
    "okMsg": "x = x²/x이므로 (x² + 1)/x!",
    "explanationHtml": "<code>x²/x + 1/x = (x² + 1)/x</code>입니다."
  },
  {
    "source": "EP.07 중 · 교재 p.30 연습 14(1)",
    "stemHtml": "번분수 <code>1 - (1 + 1/(a+1)) / (1 - 1/(a+1))</code>을 간단히 하면?",
    "choices": [
      "-2/a",
      "2/a",
      "-1/a",
      "(a+2)/a"
    ],
    "answer": 0,
    "okMsg": "분자·분모에 (a+1) 곱하면 1 - (a+2)/a = -2/a!",
    "explanationHtml": "작은 분모 <code>a+1</code>을 곱해 펴면 <code>1 - (a+2)/a = -2/a</code>입니다."
  },
  {
    "source": "EP.07 중 · 교재 p.22 예제 3(1)",
    "stemHtml": "<code>(2x - 3)/(x² - 5x + 6) = A/(x - 2) + B/(x - 3)</code>에서 <code>A, B</code>는?",
    "choices": [
      "A = 1, B = 3",
      "A = -1, B = 3",
      "A = 3, B = -1",
      "A = -1, B = -3"
    ],
    "answer": 1,
    "okMsg": "2x-3 = A(x-3) + B(x-2) → x=2에서 A=-1, x=3에서 B=3!",
    "explanationHtml": "<code>x = 2</code> 대입 시 <code>1 = -A → A = -1</code>, <code>x = 3</code> 대입 시 <code>3 = B</code>."
  },
  {
    "source": "EP.07 중 · 교재 p.30 연습 16(2)",
    "stemHtml": "<code>x = √3/2</code>일 때 <code>1/(1 - √x) + 1/(1 + √x)</code>의 값은?",
    "choices": [
      "4 + 2√3",
      "8 + 4√3",
      "8 - 4√3",
      "4 - 2√3"
    ],
    "answer": 1,
    "okMsg": "통분하면 2/(1-x) = 4/(2-√3) = 4(2+√3) = 8 + 4√3!",
    "explanationHtml": "<code>2/(1 - √3/2) = 4/(2 - √3) = 4(2 + √3) = 8 + 4√3</code>."
  },
  {
    "source": "EP.07 상 · 교재 p.30 연습 15",
    "stemHtml": "<code>3/(x(x+3)) + 4/((x+3)(x+7)) + 5/((x+7)(x+12)) = a/(x(x+b))</code>일 때 <code>a + b</code>는?",
    "choices": [
      "12",
      "18",
      "24",
      "30"
    ],
    "answer": 2,
    "okMsg": "부분분수 소거 → 1/x - 1/(x+12) = 12/(x(x+12)) → a=12, b=12 → 24!",
    "explanationHtml": "중간 항이 연쇄 소거되어 <code>1/x - 1/(x+12) = 12/(x(x+12))</code>이므로 <code>a + b = 24</code>."
  },
  {
    "source": "EP.07 상 · 교재 p.23 예제 6",
    "stemHtml": "이중근호 <code>√(5 + √24) + 1/√(5 + √24) = a√3 + b√2</code>일 때 <code>a + b</code>는?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "okMsg": "√(5 + 2√6) = √3 + √2, 역수는 √3 - √2 → 합은 2√3 → a=2, b=0 → 2!",
    "explanationHtml": "<code>√(5 + 2√6) = √3 + √2</code>이고 그 역수는 <code>√3 - √2</code>이므로 합은 <code>2√3</code>(<code>a=2, b=0</code>)."
  },
  {
    "source": "EP.08 하 · 교재 p.24 예제 1(4)",
    "stemHtml": "<code>xy + y² - xz - yz</code>를 인수분해하면?",
    "choices": [
      "(x + y)(y - z)",
      "(x - y)(y + z)",
      "(x + z)(y - z)",
      "(x - z)(y - z)"
    ],
    "answer": 0,
    "okMsg": "y(x+y) - z(x+y) = (x+y)(y-z)!",
    "explanationHtml": "두 항씩 공통인수로 묶으면 <code>(x + y)(y - z)</code>입니다."
  },
  {
    "source": "EP.08 하 · 교재 p.25 예제 2(4)",
    "stemHtml": "<code>9x² - 24xy + 16y²</code>을 인수분해하면?",
    "choices": [
      "(3x + 4y)²",
      "(3x - 4y)²",
      "(9x - 4y)²",
      "(3x - 8y)²"
    ],
    "answer": 1,
    "okMsg": "(3x)² - 2(3x)(4y) + (4y)² = (3x - 4y)²!",
    "explanationHtml": "완전제곱식 공식에 따라 <code>(3x - 4y)²</code>입니다."
  },
  {
    "source": "EP.08 하 · 교재 p.25 예제 3(3)",
    "stemHtml": "<code>2x² - x - 3</code>을 크로스 인수분해하면?",
    "choices": [
      "(2x + 3)(x - 1)",
      "(2x - 3)(x + 1)",
      "(2x - 1)(x + 3)",
      "(2x + 1)(x - 3)"
    ],
    "answer": 1,
    "okMsg": "2x×1 + x×(-3) = -x → (2x - 3)(x + 1)!",
    "explanationHtml": "대각선 곱의 합이 <code>-x</code>이므로 <code>(2x - 3)(x + 1)</code>."
  },
  {
    "source": "EP.08 하 · 교재 p.31 연습 18(4)",
    "stemHtml": "<code>64x² - 9y²</code>을 인수분해하면?",
    "choices": [
      "(8x - 3y)²",
      "(8x + 3y)(8x - 3y)",
      "(64x + 9y)(x - y)",
      "(16x + 3y)(4x - 3y)"
    ],
    "answer": 1,
    "okMsg": "(8x)² - (3y)² = (8x + 3y)(8x - 3y)!",
    "explanationHtml": "합차공식에 따라 <code>(8x + 3y)(8x - 3y)</code>입니다."
  },
  {
    "source": "EP.08 하 · 교재 p.25 예제 2(5)",
    "stemHtml": "<code>x² + x + 1/4</code>을 인수분해하면?",
    "choices": [
      "(x + 1/4)²",
      "(x + 1/2)²",
      "(x - 1/2)²",
      "(x + 1/2)(x - 1/2)"
    ],
    "answer": 1,
    "okMsg": "x² + 2(1/2)x + (1/2)² = (x + 1/2)²!",
    "explanationHtml": "완전제곱식 <code>(x + 1/2)²</code>입니다."
  },
  {
    "source": "EP.08 중 · 교재 p.26 예제 3(5)",
    "stemHtml": "<code>x⁴ - 3x² - 4</code>를 실수 범위에서 끝까지 인수분해하면?",
    "choices": [
      "(x² - 4)(x² + 1)",
      "(x + 2)(x - 2)(x² + 1)",
      "(x + 2)(x - 2)(x + 1)(x - 1)",
      "(x² - 2)(x² + 2)"
    ],
    "answer": 1,
    "okMsg": "x² - 4를 합차공식으로 한 번 더 쪼개야 완성!",
    "explanationHtml": "<code>(x² - 4)(x² + 1) = (x + 2)(x - 2)(x² + 1)</code>."
  },
  {
    "source": "EP.08 중 · 교재 p.26 예제 4(2)",
    "stemHtml": "3차식 <code>f(x) = x³ - 4x² + x + 6</code>을 조립제법으로 인수분해하면?",
    "choices": [
      "(x + 1)(x - 2)(x - 3)",
      "(x - 1)(x + 2)(x - 3)",
      "(x + 1)(x + 2)(x - 3)",
      "(x - 1)(x - 2)(x - 3)"
    ],
    "answer": 0,
    "okMsg": "f(-1)=0 → (x+1)(x²-5x+6) = (x+1)(x-2)(x-3)!",
    "explanationHtml": "<code>x = -1</code>로 조립제법을 쓰면 몫이 <code>x² - 5x + 6 = (x - 2)(x - 3)</code>입니다."
  },
  {
    "source": "EP.08 중 · 교재 p.26 예제 3(8)",
    "stemHtml": "<code>(a + 1)² - 3(a + 1) + 2</code>를 인수분해하면?",
    "choices": [
      "a(a - 1)",
      "(a + 1)(a - 2)",
      "a(a + 1)",
      "(a - 1)(a - 2)"
    ],
    "answer": 0,
    "okMsg": "A=a+1로 치환 → (A-1)(A-2) = a(a-1)!",
    "explanationHtml": "<code>((a+1) - 1)((a+1) - 2) = a(a - 1)</code>입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "다항식 <code>f(x) = x³ + ax² - 5x + b</code>가 <code>(x - 1)(x + 2)</code>로 나누어떨어질 때, <code>a - b</code>의 값은?",
    "choices": [
      "-8",
      "-4",
      "4",
      "8"
    ],
    "answer": 0,
    "okMsg": "f(1)=0 → a+b=4, f(-2)=0 → 4a+b=-2 → a=-2, b=6 → a-b=-8!",
    "explanationHtml": "인수정리에 의해 <code>f(1) = a + b - 4 = 0</code>, <code>f(-2) = 4a + b + 2 = 0</code>입니다. 연립하면 <code>a = -2, b = 6</code>이므로 <code>a - b = -8</code>입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "복이차식 <code>x⁴ + 4</code>를 실수 계수 다항식의 곱으로 바르게 인수분해한 것은?",
    "choices": [
      "(x² + 2)²",
      "(x² + 2)(x² - 2)",
      "(x² + 2x + 2)(x² - 2x + 2)",
      "(x² + 4x + 2)(x² - 4x + 2)"
    ],
    "answer": 2,
    "okMsg": "(x² + 2)² - (2x)² = (x² + 2x + 2)(x² - 2x + 2)!",
    "explanationHtml": "가운데 항 <code>4x²</code>을 더하고 빼면 <code>(x⁴ + 4x² + 4) - 4x² = (x² + 2)² - (2x)² = (x² + 2x + 2)(x² - 2x + 2)</code>입니다."
  },
  {
    "source": "EP.09 하 · 교재 p.33 예제 1(1)",
    "stemHtml": "이차방정식 <code>x² + 2x - 15 = 0</code>의 두 근은?",
    "choices": [
      "-5, 3",
      "-3, 5",
      "-5, -3",
      "3, 5"
    ],
    "answer": 0,
    "okMsg": "(x + 5)(x - 3) = 0 → x = -5 또는 3!",
    "explanationHtml": "인수분해하면 <code>(x + 5)(x - 3) = 0</code>입니다."
  },
  {
    "source": "EP.09 하 · 교재 p.33 예제 1(2)",
    "stemHtml": "이차방정식 <code>2x² - x - 1 = 0</code>의 두 근은?",
    "choices": [
      "-1, 1/2",
      "-1/2, 1",
      "1/2, 1",
      "-1/2, -1"
    ],
    "answer": 1,
    "okMsg": "(2x + 1)(x - 1) = 0 → x = -1/2 또는 1!",
    "explanationHtml": "크로스 인수분해하면 <code>(2x + 1)(x - 1) = 0</code>입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>ax² + bx + c = 0</code>(<code>a ≠ 0</code>)의 근의 공식은?",
    "choices": [
      "(-b ± √(b² + 4ac)) / (2a)",
      "(-b ± √(b² - 4ac)) / (2a)",
      "(b ± √(b² - 4ac)) / (2a)",
      "(-b ± √(b² - 4ac)) / a"
    ],
    "answer": 1,
    "okMsg": "(-b ± √(b² - 4ac)) / (2a)!",
    "explanationHtml": "완전제곱식 유도 결과 <code>x = (-b ± √(b² - 4ac)) / (2a)</code>입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - 4x + 4 = 0</code>의 근은?",
    "choices": [
      "x = 2 (중근)",
      "x = -2 (중근)",
      "x = ±2",
      "실근 없음"
    ],
    "answer": 0,
    "okMsg": "(x - 2)² = 0 → 중근 x = 2!",
    "explanationHtml": "판별식 <code>D = 16 - 16 = 0</code>으로 중근 <code>x = 2</code>를 가집니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>(x - 3)(x + 7) = 0</code>의 두 근의 합은?",
    "choices": [
      "-4",
      "4",
      "10",
      "-10"
    ],
    "answer": 0,
    "okMsg": "두 근은 3과 -7이므로 합은 -4!",
    "explanationHtml": "<code>3 + (-7) = -4</code>입니다."
  },
  {
    "source": "EP.09 중 · 교재 p.33 예제 1(3)",
    "stemHtml": "이차방정식 <code>x² - x - 1 = 0</code>의 근을 근의 공식으로 구하면?",
    "choices": [
      "(-1 ± √5)/2",
      "(1 ± √5)/2",
      "(1 ± √3)/2",
      "(1 ± √5)/4"
    ],
    "answer": 1,
    "okMsg": "a=1, b=-1, c=-1 → (1 ± √(1+4))/2 = (1 ± √5)/2!",
    "explanationHtml": "<code>-b = 1</code>, <code>b² - 4ac = 1 + 4 = 5</code>이므로 <code>(1 ± √5)/2</code>."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "완전제곱식으로 <code>x² - 6x + 2 = 0</code>을 풀면?",
    "choices": [
      "3 ± √7",
      "-3 ± √7",
      "3 ± √11",
      "6 ± √7"
    ],
    "answer": 0,
    "okMsg": "(x - 3)² = 7 → x = 3 ± √7!",
    "explanationHtml": "<code>x² - 6x + 9 = -2 + 9 = 7</code> → <code>(x - 3)² = 7</code> → <code>x = 3 ± √7</code>."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>x² + 2x + 5 = 0</code>의 판별식 <code>D</code>의 부호와 실근 개수는?",
    "choices": [
      "D > 0, 서로 다른 두 실근",
      "D = 0, 중근 1개",
      "D < 0, 실근 없음(허근 2개)",
      "D = 0, 실근 없음"
    ],
    "answer": 2,
    "okMsg": "D = 4 - 20 = -16 < 0 → 실근 없음!",
    "explanationHtml": "루트 안이 음수이므로 실수 범위에서는 해가 없고 복소수 범위에서 허근 2개를 가집니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "이차방정식 <code>x² - 2(k - 1)x + k² - 3 = 0</code>이 실근을 갖기 위한 실수 <code>k</code>의 최댓값은?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "okMsg": "D/4 = (k - 1)² - (k² - 3) = -2k + 4 ≥ 0 → k ≤ 2!",
    "explanationHtml": "짝수 판별식 <code>D/4 = (k - 1)² - (k² - 3) = -2k + 4 ≥ 0</code>에서 <code>k ≤ 2</code>이므로 최댓값은 <code>2</code>입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "이차방정식 <code>x² - 5x + 2 = 0</code>의 두 근을 <code>α, β</code>라 할 때, <code>1/α² + 1/β²</code>의 값은?",
    "choices": [
      "17/4",
      "21/4",
      "25/4",
      "29/4"
    ],
    "answer": 1,
    "okMsg": "α+β=5, αβ=2 → (α²+β²)/(αβ)² = (25 - 4)/4 = 21/4!",
    "explanationHtml": "근과 계수의 관계에서 <code>α + β = 5, αβ = 2</code>입니다. <code>1/α² + 1/β² = ((α + β)² - 2αβ) / (αβ)² = (25 - 4)/4 = 21/4</code>입니다."
  },
  {
    "source": "EP.10 하 · 교재 p.33 예제 3",
    "stemHtml": "<code>2x² + x - 3 = 0</code>의 두 근 <code>α, β</code>에 대해 <code>α + β</code>와 <code>αβ</code>는?",
    "choices": [
      "-1/2, -3/2",
      "1/2, -3/2",
      "-1/2, 3/2",
      "1/2, 3/2"
    ],
    "answer": 0,
    "okMsg": "α+β = -b/a = -1/2, αβ = c/a = -3/2!",
    "explanationHtml": "이차방정식 근과 계수의 관계에서 <code>-b/a = -1/2</code>, <code>c/a = -3/2</code>."
  },
  {
    "source": "EP.10 하 · 교재 p.34 예제 4",
    "stemHtml": "<code>x³ + 4x² + 3x - 5 = 0</code>의 세 근 <code>α, β, γ</code>에 대해 <code>α+β+γ</code>, <code>αβγ</code>는?",
    "choices": [
      "-4, 5",
      "4, -5",
      "-4, -5",
      "3, 5"
    ],
    "answer": 0,
    "okMsg": "합 = -b/a = -4, 곱 = -d/a = -(-5)/1 = 5!",
    "explanationHtml": "삼차방정식은 부호가 <code>-, +, -</code> 순서로 바뀌므로 합은 <code>-4</code>, 곱은 <code>+5</code>."
  },
  {
    "source": "EP.10 하 · 교재 p.34 예제 5(1)",
    "stemHtml": "연립방정식 <code>3x - 2y = 5</code>, <code>x + 2y = -1</code>의 해 <code>(x, y)</code>는?",
    "choices": [
      "(1, -1)",
      "(-1, 1)",
      "(2, 1)",
      "(1, 1)"
    ],
    "answer": 0,
    "okMsg": "위아래 더하면 4x = 4 → x = 1, y = -1!",
    "explanationHtml": "가감법으로 <code>y</code>를 소거하면 <code>4x = 4 → x = 1</code>, 대입하면 <code>y = -1</code>."
  },
  {
    "source": "EP.10 하 · 교재 p.33 예제 2(1)",
    "stemHtml": "4차 방정식 <code>x⁴ - x² = 0</code>의 서로 다른 실근의 개수는?",
    "choices": [
      "1개",
      "2개",
      "3개",
      "4개"
    ],
    "answer": 2,
    "okMsg": "x²(x-1)(x+1) = 0 → 실근 -1, 0, 1 총 3개!",
    "explanationHtml": "<code>x²(x² - 1) = x²(x - 1)(x + 1) = 0</code>이므로 <code>-1, 0, 1</code> 3개입니다."
  },
  {
    "source": "EP.10 하 · 교재 p.50 연습 2(1)",
    "stemHtml": "<code>2x - y = 2</code>, <code>y = x + 1</code>의 해 <code>(x, y)</code>는?",
    "choices": [
      "(3, 4)",
      "(4, 3)",
      "(1, 2)",
      "(2, 3)"
    ],
    "answer": 0,
    "okMsg": "대입법: 2x - (x+1) = 2 → x = 3, y = 4!",
    "explanationHtml": "<code>y = x + 1</code>을 대입하면 <code>x - 1 = 2 → x = 3, y = 4</code>."
  },
  {
    "source": "EP.10 중 · 교재 p.33 예제 2(4)",
    "stemHtml": "3차 방정식 <code>x³ - x² - 10x - 8 = 0</code>의 세 근은?",
    "choices": [
      "-2, -1, 4",
      "-4, -1, 2",
      "-2, 1, 4",
      "1, 2, 4"
    ],
    "answer": 0,
    "okMsg": "(x+1)(x+2)(x-4) = 0 → -2, -1, 4!",
    "explanationHtml": "<code>x = -1</code>로 조립제법 후 인수분해하면 <code>(x+1)(x+2)(x-4) = 0</code>."
  },
  {
    "source": "EP.10 중 · 교재 p.34 예제 6(2)",
    "stemHtml": "<code>x + y = 7</code>, <code>y + z = 10</code>, <code>z + x = 9</code>의 해 <code>(x, y, z)</code>는?",
    "choices": [
      "(3, 4, 6)",
      "(4, 3, 6)",
      "(3, 6, 4)",
      "(2, 5, 5)"
    ],
    "answer": 0,
    "okMsg": "세 식 합하면 2(x+y+z)=26 → x+y+z=13 → (3, 4, 6)!",
    "explanationHtml": "<code>x + y + z = 13</code>에서 각 식을 빼면 <code>z = 6, x = 3, y = 4</code>."
  },
  {
    "source": "EP.10 중 · 교재 p.51 연습 5(2)",
    "stemHtml": "<code>x + y = 2</code>, <code>xy = -8</code>의 해 <code>(x, y)</code>는?",
    "choices": [
      "(-2, 4) 또는 (4, -2)",
      "(2, -4) 또는 (-4, 2)",
      "(-1, 3) 또는 (3, -1)",
      "(4, 2) 또는 (2, 4)"
    ],
    "answer": 0,
    "okMsg": "t² - 2t - 8 = (t-4)(t+2) = 0 → (-2, 4) 또는 (4, -2)!",
    "explanationHtml": "<code>y = 2 - x</code>를 대입하면 <code>x² - 2x - 8 = 0</code> → <code>x = -2</code> 또는 <code>4</code>."
  },
  {
    "source": "EP.10 상 · 교재 p.50 연습 4(1)",
    "stemHtml": "연립방정식 <code>2x + y = 3</code>, <code>x² + xy + y² = 3</code>의 해는?",
    "choices": [
      "(1, 1) 또는 (2, -1)",
      "(1, -1) 또는 (2, 1)",
      "(-1, 5) 또는 (1, 1)",
      "(0, 3) 또는 (1, 1)"
    ],
    "answer": 0,
    "okMsg": "y = 3-2x 대입 → x²-3x+2=0 → x=1 또는 2!",
    "explanationHtml": "대입하면 <code>x² - 3x + 2 = (x-1)(x-2) = 0</code>이므로 <code>(1, 1)</code> 또는 <code>(2, -1)</code>."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "실계수 삼차방정식 <code>x³ - 3x² + ax + b = 0</code>의 한 근이 <code>1 + i</code>일 때, 실수 <code>a + b</code>의 값은?",
    "choices": [
      "-2",
      "0",
      "2",
      "4"
    ],
    "answer": 2,
    "okMsg": "켤레근 1-i와 나머지 근 1을 구하면 (x-1)(x²-2x+2) → a=4, b=-2 → a+b=2!",
    "explanationHtml": "실계수이므로 <code>1 - i</code>도 근입니다. 세 근의 합이 <code>3</code>이므로 나머지 한 근은 <code>1</code>입니다. 전개하면 <code>(x - 1)(x² - 2x + 2) = x³ - 3x² + 4x - 2</code>이므로 <code>a = 4, b = -2</code>, <code>a + b = 2</code>입니다."
  },
  {
    "source": "EP.11 하 · 교재 p.35 개념",
    "stemHtml": "곡선 <code>y = f(x)</code>를 <code>x</code>축 방향으로 <code>m</code>, <code>y</code>축 방향으로 <code>n</code>만큼 평행이동한 식은?",
    "choices": [
      "y + n = f(x + m)",
      "y - n = f(x - m)",
      "y - m = f(x - n)",
      "y + n = f(x - m)"
    ],
    "answer": 1,
    "okMsg": "도형의 평행이동은 부호 반대로 y - n = f(x - m)!",
    "explanationHtml": "점은 <code>(x+m, y+n)</code>이지만, 도형의 방정식은 <code>y - n = f(x - m)</code>입니다."
  },
  {
    "source": "EP.11 하 · 교재 p.35 개념",
    "stemHtml": "점 <code>(3, -5)</code>를 직선 <code>y = x</code>에 대하여 대칭이동한 점은?",
    "choices": [
      "(-3, 5)",
      "(-5, 3)",
      "(5, -3)",
      "(3, 5)"
    ],
    "answer": 1,
    "okMsg": "y = x 대칭은 x, y 자리를 맞바꾸므로 (-5, 3)!",
    "explanationHtml": "<code>y = x</code> 대칭이동은 <code>(x, y) → (y, x)</code>입니다."
  },
  {
    "source": "EP.11 하 · 교재 p.35 개념",
    "stemHtml": "점 <code>(2, -4)</code>를 원점에 대하여 대칭이동한 점은?",
    "choices": [
      "(-2, 4)",
      "(-2, -4)",
      "(2, 4)",
      "(-4, 2)"
    ],
    "answer": 0,
    "okMsg": "원점 대칭은 x, y 부호가 모두 반대 → (-2, 4)!",
    "explanationHtml": "원점 대칭은 <code>(x, y) → (-x, -y)</code>입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>(-3, 2)</code>와 <code>(5, -6)</code>의 중점 좌표는?",
    "choices": [
      "(1, -2)",
      "(4, -4)",
      "(1, 2)",
      "(-1, -2)"
    ],
    "answer": 0,
    "okMsg": "((-3+5)/2, (2-6)/2) = (1, -2)!",
    "explanationHtml": "중점은 두 좌표의 평균 <code>(1, -2)</code>입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>(1, 2)</code>와 <code>(4, 6)</code> 사이의 거리는?",
    "choices": [
      "3",
      "4",
      "5",
      "7"
    ],
    "answer": 2,
    "okMsg": "√((4-1)² + (6-2)²) = √(9 + 16) = 5!",
    "explanationHtml": "피타고라스 3-4-5 삼각형에 따라 거리는 <code>5</code>입니다."
  },
  {
    "source": "EP.11 중 · 교재 p.36 예제 1",
    "stemHtml": "두 점 <code>A(4, -3)</code>, <code>B(a, 3)</code> 사이의 거리가 <code>6√2</code>일 때 양수 <code>a</code>는?",
    "choices": [
      "8",
      "10",
      "12",
      "14"
    ],
    "answer": 1,
    "okMsg": "(a-4)² + 6² = 72 → (a-4)² = 36 → 양수 a = 10!",
    "explanationHtml": "<code>(a - 4)² + 36 = 72</code> → <code>a - 4 = ±6</code>, 양수이므로 <code>a = 10</code>."
  },
  {
    "source": "EP.11 중 · 교재 p.36 예제 2",
    "stemHtml": "두 점 <code>A(-1, 0)</code>, <code>B(2, 1)</code>을 2 : 1로 내분하는 점 <code>P</code>는?",
    "choices": [
      "(1, 2/3)",
      "(0, 1/3)",
      "(1/2, 1/2)",
      "(5, 2)"
    ],
    "answer": 0,
    "okMsg": "((2×2 + 1×(-1))/3, (2×1 + 1×0)/3) = (1, 2/3)!",
    "explanationHtml": "크로스 공식 적용: <code>x = (4 - 1)/3 = 1</code>, <code>y = 2/3</code>."
  },
  {
    "source": "EP.11 중 · 교재 p.36 예제 2",
    "stemHtml": "두 점 <code>A(-1, 0)</code>, <code>B(2, 1)</code>을 2 : 1로 외분하는 점 <code>Q</code>는?",
    "choices": [
      "(3, 2)",
      "(5, 2)",
      "(4, 1)",
      "(-4, -1)"
    ],
    "answer": 1,
    "okMsg": "((2×2 - 1×(-1))/1, (2×1 - 1×0)/1) = (5, 2)!",
    "explanationHtml": "외분점은 부호가 빼기이므로 <code>x = (4 - (-1))/(2 - 1) = 5</code>, <code>y = 2</code>."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "두 점 <code>A(1, 3)</code>, <code>B(5, 1)</code>과 <code>x</code>축 위의 점 <code>P</code>에 대해 <code>AP + PB</code>의 최솟값은?",
    "choices": [
      "2√5",
      "4√2",
      "6",
      "5√2"
    ],
    "answer": 1,
    "okMsg": "B를 x축 대칭한 B'(5, -1)과 A(1, 3) 사이의 거리 = √(16 + 16) = 4√2!",
    "explanationHtml": "<code>B(5, 1)</code>을 <code>x</code>축에 대칭이동한 <code>B'(5, -1)</code>에 대해 <code>PB = PB'</code>이므로 최솟값은 선분 <code>AB'</code>의 길이 <code>√((5-1)² + (-1-3)²) = √32 = 4√2</code>입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "네 점 <code>A(1, 2)</code>, <code>B(4, 1)</code>, <code>C(5, 5)</code>, <code>D(a, b)</code>가 평행사변형 <code>ABCD</code>를 이룰 때, <code>a + b</code>의 값은?",
    "choices": [
      "6",
      "7",
      "8",
      "9"
    ],
    "answer": 2,
    "okMsg": "대각선 AC와 BD의 중점 일치: (1+5, 2+5) = (4+a, 1+b) → a=2, b=6 → 8!",
    "explanationHtml": "평행사변형의 두 대각선 <code>AC</code>, <code>BD</code>는 서로를 이등분하므로 <code>1 + 5 = 4 + a</code>, <code>2 + 5 = 1 + b</code>에서 <code>a = 2, b = 6</code>, <code>a + b = 8</code>입니다."
  },
  {
    "source": "EP.12 하 · 교재 p.37 개념",
    "stemHtml": "함수 <code>f : X → Y</code>에서 실제 함숫값 전체의 집합 <code>{f(x) | x ∈ X}</code>을 무엇이라 하는가?",
    "choices": [
      "정의역",
      "공역",
      "치역",
      "여집합"
    ],
    "answer": 2,
    "okMsg": "실제 출력값들의 모임이 치역(치역 ⊂ 공역)!",
    "explanationHtml": "<code>X</code>는 정의역, <code>Y</code>는 공역, 실제 함숫값들의 집합은 <strong>치역</strong>입니다."
  },
  {
    "source": "EP.12 하 · 교재 p.38 예제 4(1)",
    "stemHtml": "점 <code>(4, -1)</code>을 지나고 기울기가 2인 직선의 방정식은?",
    "choices": [
      "y = 2x - 9",
      "y = 2x + 7",
      "y = 2x - 7",
      "y = 2x - 5"
    ],
    "answer": 0,
    "okMsg": "y - (-1) = 2(x - 4) → y = 2x - 9!",
    "explanationHtml": "<code>y + 1 = 2x - 8</code>이므로 <code>y = 2x - 9</code>입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -3x + 6</code>의 <code>x</code>절편과 <code>y</code>절편의 합은?",
    "choices": [
      "3",
      "6",
      "8",
      "9"
    ],
    "answer": 2,
    "okMsg": "x절편 2, y절편 6 → 합 8!",
    "explanationHtml": "<code>y = 0</code>일 때 <code>x = 2</code>, <code>x = 0</code>일 때 <code>y = 6</code>이므로 합은 <code>8</code>."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "다음 중 함수의 정의에 어긋나는 대응은?",
    "choices": [
      "x 하나의 값에 y 값이 하나씩 대응",
      "서로 다른 x 두 개가 같은 y 값에 대응",
      "x 하나의 값에 y 값이 두 개 대응",
      "치역이 공역의 진부분집합인 대응"
    ],
    "answer": 2,
    "okMsg": "입력 x 하나에 출력 y가 두 개 나오면 함수가 아님!",
    "explanationHtml": "함수는 정의역 각 원소에 공역의 원소가 <strong>오직 하나씩</strong> 대응되어야 합니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "직선 <code>y = (3/4)x + 1</code>을 일반형 <code>ax + by + c = 0</code>으로 바르게 고친 것은?",
    "choices": [
      "3x - 4y + 4 = 0",
      "3x + 4y + 4 = 0",
      "3x - 4y + 1 = 0",
      "4x - 3y + 4 = 0"
    ],
    "answer": 0,
    "okMsg": "양변 ×4 → 4y = 3x + 4 → 3x - 4y + 4 = 0!",
    "explanationHtml": "분모 4를 곱한 뒤 이항하면 <code>3x - 4y + 4 = 0</code>입니다."
  },
  {
    "source": "EP.12 중 · 교재 p.38 예제 4(2)",
    "stemHtml": "두 점 <code>(1, 2)</code>, <code>(-3, 1)</code>을 지나는 직선의 방정식은?",
    "choices": [
      "y = (1/4)x + 7/4",
      "y = (1/4)x - 7/4",
      "y = 4x - 2",
      "y = -(1/4)x + 9/4"
    ],
    "answer": 0,
    "okMsg": "기울기 1/4, y - 2 = (1/4)(x - 1) → y = (1/4)x + 7/4!",
    "explanationHtml": "기울기 <code>(1 - 2)/(-3 - 1) = 1/4</code>, 점 <code>(1, 2)</code> 대입."
  },
  {
    "source": "EP.12 중 · 교재 p.39 예제 5",
    "stemHtml": "세 점 <code>A(1, -2)</code>, <code>B(-3, 1)</code>, <code>C(5, a)</code>가 일직선 위에 있을 때 <code>a</code>는?",
    "choices": [
      "-5",
      "-3",
      "3",
      "5"
    ],
    "answer": 0,
    "okMsg": "AB 기울기 -3/4 = AC 기울기 (a+2)/4 → a = -5!",
    "explanationHtml": "<code>(a + 2)/4 = -3/4</code>이므로 <code>a + 2 = -3 → a = -5</code>."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "점 <code>P(2, 5)</code>와 직선 <code>3x - 4y + 4 = 0</code> 사이의 최단 거리는?",
    "choices": [
      "1",
      "2",
      "3",
      "5"
    ],
    "answer": 1,
    "okMsg": "|6 - 20 + 4| / √(9 + 16) = 10 / 5 = 2!",
    "explanationHtml": "점과 직선 거리 공식: <code>|3(2) - 4(5) + 4| / √(3² + (-4)²) = 10/5 = 2</code>."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "직선 <code>(k + 1)x + (2k - 1)y - 3k = 0</code>이 실수 <code>k</code>의 값에 관계없이 항상 지나는 정점의 좌표는?",
    "choices": [
      "(1, 1)",
      "(1, -1)",
      "(2, 1)",
      "(3, 0)"
    ],
    "answer": 0,
    "okMsg": "k(x + 2y - 3) + (x - y) = 0 → x = y, 3x = 3 → (1, 1)!",
    "explanationHtml": "<code>k</code>에 관한 항등식으로 정리하면 <code>k(x + 2y - 3) + (x - y) = 0</code>입니다. 두 식을 연립하면 <code>x = 1, y = 1</code>이므로 항상 <code>(1, 1)</code>을 지납니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "평행한 두 직선 <code>3x - 4y + 2 = 0</code>과 <code>3x - 4y - 8 = 0</code> 사이의 거리는?",
    "choices": [
      "1",
      "2",
      "5/2",
      "10"
    ],
    "answer": 1,
    "okMsg": "|2 - (-8)| / √(3² + (-4)²) = 10 / 5 = 2!",
    "explanationHtml": "평행한 두 직선 <code>ax + by + c₁ = 0</code>, <code>ax + by + c₂ = 0</code> 사이의 거리는 <code>|c₁ - c₂| / √(a² + b²) = |2 - (-8)| / 5 = 2</code>입니다."
  },
  {
    "source": "EP.13 하 · 교재 p.39 예제 8",
    "stemHtml": "이차함수 <code>y = x² + 2x + 3</code>의 최솟값은?",
    "choices": [
      "1",
      "2",
      "3",
      "-1"
    ],
    "answer": 1,
    "okMsg": "(x + 1)² + 2 → 꼭짓점 (-1, 2), 최솟값 2!",
    "explanationHtml": "완전제곱식으로 묶으면 <code>(x + 1)² + 2</code>이므로 최솟값은 <code>2</code>입니다."
  },
  {
    "source": "EP.13 하 · 교재 p.52 연습 9(3)",
    "stemHtml": "유리함수 <code>y = 1/(x + 2) - 1</code>의 두 점근선 방정식은?",
    "choices": [
      "x = 2, y = -1",
      "x = -2, y = -1",
      "x = -2, y = 1",
      "x = 2, y = 1"
    ],
    "answer": 1,
    "okMsg": "분모 0이 되는 x = -2와 상수항 y = -1!",
    "explanationHtml": "<code>y = k/(x - m) + n</code>의 점근선은 <code>x = m, y = n</code>입니다."
  },
  {
    "source": "EP.13 하 · 교재 p.52 연습 10(1)",
    "stemHtml": "무리함수 <code>y = √(3x - 6)</code>의 정의역은?",
    "choices": [
      "x ≥ 2",
      "x ≤ 2",
      "x ≥ 6",
      "x ≥ 0"
    ],
    "answer": 0,
    "okMsg": "루트 안 3x - 6 ≥ 0 → x ≥ 2!",
    "explanationHtml": "실수 범위에서 근호 안은 0 이상이어야 하므로 <code>x ≥ 2</code>입니다."
  },
  {
    "source": "EP.13 하 · 교재 p.38 개념",
    "stemHtml": "이차함수 <code>y = ax² + bx + c</code>에서 <code>a &lt; 0</code>이고 판별식 <code>D = 0</code>이면 그래프는?",
    "choices": [
      "위로 볼록하고 x축에 접한다",
      "아래로 볼록하고 x축에 접한다",
      "위로 볼록하고 x축과 두 점에서 만난다",
      "아래로 볼록하고 x축과 안 만난다"
    ],
    "answer": 0,
    "okMsg": "a < 0(위로 볼록) + D = 0(x축에 한 점에서 접함)!",
    "explanationHtml": "최고차항 계수가 음수이면 위로 볼록, 판별식 0이면 <code>x</code>축에 접합니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "포물선 <code>y = 2(x - 3)² - 5</code>의 꼭짓점 좌표는?",
    "choices": [
      "(-3, -5)",
      "(3, -5)",
      "(3, 5)",
      "(-3, 5)"
    ],
    "answer": 1,
    "okMsg": "y = a(x - p)² + q의 꼭짓점은 (p, q) = (3, -5)!",
    "explanationHtml": "괄호 안은 부호 반대, 뒤 상수는 부호 그대로 읽습니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = -x² + 6x + m</code>의 최댓값이 <code>5</code>일 때 상수 <code>m</code>은?",
    "choices": [
      "-4",
      "4",
      "14",
      "-14"
    ],
    "answer": 0,
    "okMsg": "-(x - 3)² + 9 + m → 9 + m = 5 → m = -4!",
    "explanationHtml": "<code>x = 3</code>일 때 최댓값 <code>-9 + 18 + m = 9 + m = 5</code>이므로 <code>m = -4</code>."
  },
  {
    "source": "EP.13 중 · 교재 p.51 연습 7",
    "stemHtml": "<code>y = x² - 2ax + a² - 2a + 6</code>이 <code>x</code>축과 서로 다른 두 점에서 만날 <code>a</code>의 범위는?",
    "choices": [
      "a > 3",
      "a < 3",
      "a > 6",
      "a < 6"
    ],
    "answer": 0,
    "okMsg": "D/4 = a² - (a² - 2a + 6) = 2a - 6 > 0 → a > 3!",
    "explanationHtml": "판별식 <code>D = 4(2a - 6) &gt; 0</code>이므로 <code>a &gt; 3</code>입니다."
  },
  {
    "source": "EP.13 중 · 교재 p.51 연습 8",
    "stemHtml": "<code>y = x² - x + 5</code>와 직선 <code>y = -3x + k</code>가 만나지 않도록 하는 정수 <code>k</code>의 최댓값은?",
    "choices": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 1,
    "okMsg": "x²+2x+(5-k)=0의 D = 4-4(5-k) < 0 → k < 4 → 최댓값 3!",
    "explanationHtml": "<code>4k - 16 &lt; 0</code> → <code>k &lt; 4</code>이므로 정수 최댓값은 <code>3</code>입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "제한된 구간 <code>0 ≤ x ≤ 3</code>에서 이차함수 <code>y = x² - 4x + k</code>의 최댓값이 <code>7</code>일 때, 같은 구간에서의 최솟값은?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "okMsg": "축 x=2 기준 가장 먼 x=0에서 최댓값 k=7 → x=2에서 최솟값 4 - 8 + 7 = 3!",
    "explanationHtml": "<code>y = (x - 2)² + k - 4</code>의 축 <code>x = 2</code>가 구간 안에 있으므로, 축에서 가장 먼 <code>x = 0</code>에서 최댓값 <code>k = 7</code>을 갖습니다. 따라서 최솟값은 <code>x = 2</code>일 때 <code>k - 4 = 3</code>입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "유리함수 <code>y = (2x + 3)/(x - 1)</code>의 그래프를 <code>x</code>축 방향으로 <code>a</code>, <code>y</code>축 방향으로 <code>b</code>만큼 평행이동하면 <code>y = 5/x</code>와 일치한다. <code>a + b</code>의 값은?",
    "choices": [
      "-3",
      "-1",
      "1",
      "3"
    ],
    "answer": 0,
    "okMsg": "y = 5/(x - 1) + 2의 점근선 교점 (1, 2)를 (0, 0)으로 옮기므로 a = -1, b = -2 → -3!",
    "explanationHtml": "<code>(2x + 3)/(x - 1) = 5/(x - 1) + 2</code>이므로 점근선의 교점은 <code>(1, 2)</code>입니다. 이를 원점 <code>(0, 0)</code>으로 옮기려면 <code>a = -1, b = -2</code>, 합은 <code>-3</code>입니다."
  },
  {
    "source": "EP.14 하 · 교재 p.43 개념",
    "stemHtml": "60분법 각도 <code>135°</code>를 라디안(호도법)으로 바르게 바꾼 것은?",
    "choices": [
      "2π/3",
      "3π/4",
      "5π/6",
      "3π/2"
    ],
    "answer": 1,
    "okMsg": "135° = 45° × 3 = 3π/4!",
    "explanationHtml": "<code>180° = π</code>이므로 <code>135 × (π/180) = 3π/4</code>입니다."
  },
  {
    "source": "EP.14 하 · 교재 p.43 개념",
    "stemHtml": "<code>sin(π/3)</code>과 <code>cos(π/6)</code>의 값은 각각?",
    "choices": [
      "1/2, 1/2",
      "√3/2, √3/2",
      "√2/2, √2/2",
      "√3/2, 1/2"
    ],
    "answer": 1,
    "okMsg": "sin 60° = √3/2, cos 30° = √3/2!",
    "explanationHtml": "특수각 표에서 <code>sin(π/3) = √3/2</code>, <code>cos(π/6) = √3/2</code>입니다."
  },
  {
    "source": "EP.14 하 · 교재 p.43 개념",
    "stemHtml": "다음 중 삼각함수의 기본공식으로 <strong>틀린</strong> 것은?",
    "choices": [
      "sin²θ + cos²θ = 1",
      "1 + tan²θ = sec²θ",
      "1 + cot²θ = csc²θ",
      "1 + sin²θ = cos²θ"
    ],
    "answer": 3,
    "okMsg": "sin²θ + cos²θ = 1이지 1 + sin²θ = cos²θ가 아님!",
    "explanationHtml": "피타고라스 정리에서 <code>sin²θ + cos²θ = 1</code>이 유도됩니다."
  },
  {
    "source": "EP.14 하 · 교재 p.43 개념",
    "stemHtml": "<code>sec θ</code>와 <code>csc θ</code>의 정의를 바르게 짝지은 것은?",
    "choices": [
      "1/sin θ, 1/cos θ",
      "1/cos θ, 1/sin θ",
      "cos θ/sin θ, sin θ/cos θ",
      "1/tan θ, 1/cos θ"
    ],
    "answer": 1,
    "okMsg": "s↔c 짝꿍! sec = 1/cos, csc = 1/sin!",
    "explanationHtml": "<code>sec θ = 1/cos θ</code>, <code>csc θ = 1/sin θ</code>입니다."
  },
  {
    "source": "EP.14 하 · 교재 p.77 개념",
    "stemHtml": "함수 <code>y = sin x</code>와 <code>y = tan x</code>의 주기는 각각?",
    "choices": [
      "2π, 2π",
      "2π, π",
      "π, 2π",
      "π, π"
    ],
    "answer": 1,
    "okMsg": "sin, cos 주기는 2π, tan 주기는 π!",
    "explanationHtml": "<code>sin x</code>의 주기는 <code>2π</code>, <code>tan x</code>의 주기는 <code>π</code>입니다."
  },
  {
    "source": "EP.14 중 · 교재 p.45 예제 1",
    "stemHtml": "예각 <code>A</code>에 대해 <code>sin A = 3/4</code>일 때 <code>cos A</code>는?",
    "choices": [
      "1/4",
      "√7/4",
      "√5/4",
      "3/√7"
    ],
    "answer": 1,
    "okMsg": "cos A = √(1 - 9/16) = √7/4!",
    "explanationHtml": "<code>sin²A + cos²A = 1</code>에서 <code>cos A = √(7/16) = √7/4</code>."
  },
  {
    "source": "EP.14 중 · 교재 p.45 예제 3(1)",
    "stemHtml": "<code>(sin x + cos x)² + (sin x - cos x)²</code>을 간단히 하면?",
    "choices": [
      "0",
      "1",
      "2",
      "4 sin x cos x"
    ],
    "answer": 2,
    "okMsg": "2(sin²x + cos²x) = 2!",
    "explanationHtml": "전개하면 <code>±2sin x cos x</code>가 소거되고 <code>2(sin²x + cos²x) = 2</code>."
  },
  {
    "source": "EP.14 중 · 교재 p.52 연습 11(1)",
    "stemHtml": "<code>sin θ + cos θ = 1/2</code>일 때 <code>sin θ cos θ</code>의 값은?",
    "choices": [
      "-3/8",
      "3/8",
      "-3/4",
      "1/4"
    ],
    "answer": 0,
    "okMsg": "양변 제곱: 1 + 2sinθcosθ = 1/4 → sinθcosθ = -3/8!",
    "explanationHtml": "<code>(sin θ + cos θ)² = 1 + 2 sin θ cos θ = 1/4</code> → <code>-3/8</code>."
  },
  {
    "source": "EP.14 상 · 교재 p.45 예제 3(2)",
    "stemHtml": "<code>(1 - sin²x)(1 - cos²x)(1 + tan²x)(1 + cot²x)</code>의 값은?",
    "choices": [
      "0",
      "1",
      "2",
      "sin x cos x"
    ],
    "answer": 1,
    "okMsg": "cos²x · sin²x · sec²x · csc²x = 1!",
    "explanationHtml": "<code>cos²x · (1/cos²x) · sin²x · (1/sin²x) = 1</code>입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "<code>sin θ - cos θ = 1/3</code>일 때, <code>sin³ θ - cos³ θ</code>의 값은?",
    "choices": [
      "5/27",
      "11/27",
      "13/27",
      "19/27"
    ],
    "answer": 2,
    "okMsg": "양변 제곱 → sinθcosθ = 4/9 → (1/3)(1 + 4/9) = 13/27!",
    "explanationHtml": "<code>(sin θ - cos θ)² = 1 - 2 sin θ cos θ = 1/9</code>에서 <code>sin θ cos θ = 4/9</code>입니다. <code>sin³ θ - cos³ θ = (sin θ - cos θ)(1 + sin θ cos θ) = (1/3)(13/9) = 13/27</code>입니다."
  },
  {
    "source": "EP.15 하 · 교재 p.46 예제 5(1)",
    "stemHtml": "둔각 <code>sin 150°</code>의 값은?",
    "choices": [
      "1/2",
      "-1/2",
      "√3/2",
      "-√3/2"
    ],
    "answer": 0,
    "okMsg": "2사분면 sin 양수, sin(180°-30°) = +sin 30° = 1/2!",
    "explanationHtml": "<code>90°×2 - 30°</code>(짝수 유지, 2사분면 sin +) → <code>1/2</code>."
  },
  {
    "source": "EP.15 하 · 교재 p.46 예제 5(2)",
    "stemHtml": "둔각 <code>cos 210°</code>의 값은?",
    "choices": [
      "1/2",
      "-1/2",
      "√3/2",
      "-√3/2"
    ],
    "answer": 3,
    "okMsg": "3사분면 cos 음수, cos(180°+30°) = -cos 30° = -√3/2!",
    "explanationHtml": "<code>90°×2 + 30°</code>(짝수 유지, 3사분면 cos -) → <code>-√3/2</code>."
  },
  {
    "source": "EP.15 하 · 교재 p.46 예제 5(5)",
    "stemHtml": "둔각 <code>tan 135°</code>의 값은?",
    "choices": [
      "1",
      "-1",
      "√3",
      "-√3"
    ],
    "answer": 1,
    "okMsg": "2사분면 tan 음수, -tan 45° = -1!",
    "explanationHtml": "<code>tan(180° - 45°) = -tan 45° = -1</code>."
  },
  {
    "source": "EP.15 하 · 교재 p.53 연습 16(1)",
    "stemHtml": "<code>cos x = 1/3</code>일 때 <code>cos 2x</code>는?",
    "choices": [
      "-7/9",
      "7/9",
      "-1/9",
      "2/9"
    ],
    "answer": 0,
    "okMsg": "2cos²x - 1 = 2(1/9) - 1 = -7/9!",
    "explanationHtml": "<code>cos 2x = 2cos²x - 1 = 2/9 - 1 = -7/9</code>."
  },
  {
    "source": "EP.15 하 · 교재 p.47 개념",
    "stemHtml": "반각 공식 <code>sin²(α/2)</code>을 바르게 나타낸 것은?",
    "choices": [
      "(1 - cos α)/2",
      "(1 + cos α)/2",
      "(1 - sin α)/2",
      "(1 + sin α)/2"
    ],
    "answer": 0,
    "okMsg": "sin²(α/2) = (1 - cos α)/2, cos²(α/2) = (1 + cos α)/2!",
    "explanationHtml": "<code>cos α = 1 - 2sin²(α/2)</code>에서 이항하면 <code>(1 - cos α)/2</code>입니다."
  },
  {
    "source": "EP.15 중 · 교재 p.47 예제 7",
    "stemHtml": "<code>tan α = 1/2</code>, <code>tan β = 1/5</code>일 때 <code>tan(α + β)</code>는?",
    "choices": [
      "7/9",
      "7/10",
      "9/7",
      "3/7"
    ],
    "answer": 0,
    "okMsg": "(1/2 + 1/5) / (1 - 1/10) = (7/10)/(9/10) = 7/9!",
    "explanationHtml": "덧셈정리 <code>(tan α + tan β)/(1 - tan α tan β) = 7/9</code>."
  },
  {
    "source": "EP.15 중 · 교재 p.47 예제 8",
    "stemHtml": "예각 <code>x</code>에 대해 <code>sin x = 3/5</code>일 때 <code>sin 2x</code>는?",
    "choices": [
      "12/25",
      "24/25",
      "7/25",
      "18/25"
    ],
    "answer": 1,
    "okMsg": "cos x = 4/5 → sin 2x = 2(3/5)(4/5) = 24/25!",
    "explanationHtml": "2배각 공식 <code>sin 2x = 2 sin x cos x = 24/25</code>."
  },
  {
    "source": "EP.15 중 · 교재 p.53 연습 15",
    "stemHtml": "<code>tan A = 1</code>, <code>tan B = 2</code>일 때 <code>tan(A + B)</code>는?",
    "choices": [
      "-3",
      "3",
      "-1",
      "1/3"
    ],
    "answer": 0,
    "okMsg": "(1 + 2)/(1 - 1×2) = 3 / (-1) = -3!",
    "explanationHtml": "덧셈정리 적용: <code>(1 + 2)/(1 - 2) = -3</code>."
  },
  {
    "source": "EP.15 상 · 교재 p.46 예제 4(1)",
    "stemHtml": "<code>0 ≤ x &lt; 2π</code>에서 <code>2cos²x + 3sin x - 3 = 0</code>의 해가 <strong>아닌</strong> 것은?",
    "choices": [
      "π/6",
      "π/2",
      "5π/6",
      "3π/2"
    ],
    "answer": 3,
    "okMsg": "(2sin x - 1)(sin x - 1) = 0 → sin x = 1/2, 1 → π/6, π/2, 5π/6!",
    "explanationHtml": "<code>3π/2</code>는 <code>sin x = -1</code>이므로 해가 아닙니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "두 예각 <code>α, β</code>에 대해 <code>sin α = 3/5</code>, <code>cos β = 12/13</code>일 때 <code>sin(α + β)</code>의 값은?",
    "choices": [
      "16/65",
      "33/65",
      "56/65",
      "63/65"
    ],
    "answer": 2,
    "okMsg": "cos α = 4/5, sin β = 5/13 → (3/5)(12/13) + (4/5)(5/13) = 56/65!",
    "explanationHtml": "예각이므로 <code>cos α = 4/5</code>, <code>sin β = 5/13</code>입니다. 덧셈정리 <code>sin(α + β) = sin α cos β + cos α sin β = (36 + 20)/65 = 56/65</code>입니다."
  },
  {
    "source": "EP.16 하 · 교재 p.48 개념",
    "stemHtml": "<code>2⁵ = 32</code>를 로그 표현으로 바르게 바꾼 것은?",
    "choices": [
      "log₂ 5 = 32",
      "log₂ 32 = 5",
      "log₅ 32 = 2",
      "log₃₂ 2 = 5"
    ],
    "answer": 1,
    "okMsg": "2를 몇 제곱하면 32? → log₂ 32 = 5!",
    "explanationHtml": "<code>a<sup>x</sup> = N ⇔ x = log<sub>a</sub> N</code>입니다."
  },
  {
    "source": "EP.16 하 · 교재 p.49 개념",
    "stemHtml": "자연로그 <code>ln e</code>와 <code>ln 1</code>의 값은 각각?",
    "choices": [
      "1, 0",
      "0, 1",
      "e, 0",
      "1, 1"
    ],
    "answer": 0,
    "okMsg": "e¹ = e → ln e = 1, e⁰ = 1 → ln 1 = 0!",
    "explanationHtml": "<code>ln e = 1</code>, <code>ln 1 = 0</code>입니다."
  },
  {
    "source": "EP.16 하 · 교재 p.54 연습 18(2)",
    "stemHtml": "<code>log₃ √3 - log₃(3√3)</code>의 값은?",
    "choices": [
      "-1",
      "0",
      "1",
      "-2"
    ],
    "answer": 0,
    "okMsg": "log₃(√3 / (3√3)) = log₃(1/3) = -1!",
    "explanationHtml": "로그의 뺄셈은 진수의 나눗셈이므로 <code>log₃(3⁻¹) = -1</code>."
  },
  {
    "source": "EP.16 하 · 교재 p.49 개념",
    "stemHtml": "<code>e^(ln 7)</code>의 값은?",
    "choices": [
      "1",
      "7",
      "e⁷",
      "ln 7"
    ],
    "answer": 1,
    "okMsg": "e^x와 ln x는 역함수이므로 e^(ln M) = M = 7!",
    "explanationHtml": "<code>e<sup>ln M</sup> = M</code> 공식에 따라 <code>7</code>입니다."
  },
  {
    "source": "EP.16 하 · 교재 p.54 연습 18(3)",
    "stemHtml": "<code>log₂ 1 + log₃ 1 + log₄ 1</code>의 값은?",
    "choices": [
      "0",
      "1",
      "3",
      "9"
    ],
    "answer": 0,
    "okMsg": "밑이 무엇이든 진수가 1이면 로그값은 항상 0!",
    "explanationHtml": "<code>0 + 0 + 0 = 0</code>입니다."
  },
  {
    "source": "EP.16 중 · 교재 p.49 예제 11",
    "stemHtml": "<code>log₁₀ 2 + log₁₀ √15 - (1/2) log₁₀ 0.6</code>을 간단히 하면?",
    "choices": [
      "0",
      "1",
      "2",
      "10"
    ],
    "answer": 1,
    "okMsg": "log₁₀(2 × √(15/0.6)) = log₁₀(2 × 5) = log₁₀ 10 = 1!",
    "explanationHtml": "<code>15 / 0.6 = 25</code>, <code>√25 = 5</code>이므로 <code>log₁₀ 10 = 1</code>."
  },
  {
    "source": "EP.16 중 · 교재 p.54 연습 18(1)",
    "stemHtml": "<code>log₅(5/4) + 2 log₅ √20</code>의 값은?",
    "choices": [
      "1",
      "2",
      "5",
      "25"
    ],
    "answer": 1,
    "okMsg": "log₅((5/4) × 20) = log₅ 25 = 2!",
    "explanationHtml": "<code>2 log₅ √20 = log₅ 20</code>이므로 합치면 <code>log₅ 25 = 2</code>."
  },
  {
    "source": "EP.16 중 · 교재 p.54 연습 18(4)",
    "stemHtml": "<code>log₂ √2 + (1/2) log₂ 6 - (1/4) log₂ 9</code>의 값은?",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": 1,
    "okMsg": "log₂(√2 × √6 / √3) = log₂(√4) = log₂ 2 = 1!",
    "explanationHtml": "<code>(1/4)log₂ 9 = (1/2)log₂ 3 = log₂ √3</code>이므로 <code>log₂(√12/√3) = log₂ 2 = 1</code>."
  },
  {
    "source": "EP.16 상 · 교재 p.49 예제 12",
    "stemHtml": "방정식 <code>x^(ln x) = e³ / x²</code>의 두 해는?",
    "choices": [
      "e⁻³, e",
      "e³, e⁻¹",
      "e⁻², e",
      "1, e³"
    ],
    "answer": 0,
    "okMsg": "양변 ln → (ln x)² + 2ln x - 3 = 0 → ln x = -3, 1 → e⁻³, e!",
    "explanationHtml": "<code>(ln x + 3)(ln x - 1) = 0</code>에서 <code>x = e⁻³</code> 또는 <code>x = e</code>."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>log₂ 3 = a</code>, <code>log₃ 5 = b</code>일 때, <code>log₆ 15</code>를 <code>a, b</code>로 바르게 나타낸 것은?",
    "choices": [
      "(a + b) / (1 + a)",
      "(a + ab) / (1 + a)",
      "(1 + ab) / (a + b)",
      "ab / (1 + a)"
    ],
    "answer": 1,
    "okMsg": "log₂ 5 = ab이므로 log₂ 15 / log₂ 6 = (a + ab) / (1 + a)!",
    "explanationHtml": "밑변환 공식으로 밑을 2로 통일하면 <code>log₂ 5 = log₂ 3 · log₃ 5 = ab</code>입니다. 따라서 <code>log₆ 15 = log₂(3×5) / log₂(2×3) = (a + ab) / (1 + a)</code>입니다."
  },
  {
    "source": "EP.17 하 · 교재 p.63 연습 1",
    "stemHtml": "원의 방정식 <code>x² + y² - 4x + 2y + 1 = 0</code>의 중심과 반지름은?",
    "choices": [
      "중심 (2, -1), 반지름 2",
      "중심 (-2, 1), 반지름 2",
      "중심 (2, -1), 반지름 4",
      "중심 (4, -2), 반지름 1"
    ],
    "answer": 0,
    "okMsg": "(x - 2)² + (y + 1)² = 4 = 2²!",
    "explanationHtml": "완전제곱식으로 묶으면 <code>(x - 2)² + (y + 1)² = 2²</code>입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "중심이 <code>(-3, 5)</code>이고 반지름이 <code>4</code>인 원의 방정식은?",
    "choices": [
      "(x - 3)² + (y + 5)² = 16",
      "(x + 3)² + (y - 5)² = 16",
      "(x + 3)² + (y - 5)² = 4",
      "(x - 3)² + (y - 5)² = 16"
    ],
    "answer": 1,
    "okMsg": "(x - (-3))² + (y - 5)² = 4² = 16!",
    "explanationHtml": "중심 <code>(a, b)</code>, 반지름 <code>r</code>의 표준형은 <code>(x - a)² + (y - b)² = r²</code>."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원 <code>(x - 1)² + (y + 2)² = 9</code> 위의 점에서 중심까지의 거리는?",
    "choices": [
      "1",
      "2",
      "3",
      "9"
    ],
    "answer": 2,
    "okMsg": "r² = 9이므로 반지름 r = 3!",
    "explanationHtml": "우변은 반지름의 제곱 <code>r²</code>이므로 반지름은 <code>3</code>입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "중심이 원점이고 점 <code>(3, 4)</code>를 지나는 원의 방정식은?",
    "choices": [
      "x² + y² = 5",
      "x² + y² = 7",
      "x² + y² = 25",
      "x² + y² = 12"
    ],
    "answer": 2,
    "okMsg": "r² = 3² + 4² = 25 → x² + y² = 25!",
    "explanationHtml": "원점에서 <code>(3, 4)</code>까지 거리 제곱이 <code>25</code>입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원 <code>x² + y² + 8x - 6y = 0</code>의 반지름은?",
    "choices": [
      "3",
      "4",
      "5",
      "25"
    ],
    "answer": 2,
    "okMsg": "(x + 4)² + (y - 3)² = 16 + 9 = 25 → r = 5!",
    "explanationHtml": "완전제곱식으로 정리하면 <code>(x + 4)² + (y - 3)² = 5²</code>입니다."
  },
  {
    "source": "EP.17 중 · 교재 p.63 연습 2",
    "stemHtml": "부등식 <code>x² + y² - 6x - 4y - 12 ≤ 0</code>이 나타내는 영역의 넓이는?",
    "choices": [
      "5π",
      "12π",
      "25π",
      "36π"
    ],
    "answer": 2,
    "okMsg": "(x - 3)² + (y - 2)² ≤ 25 → 반지름 5 → 넓이 25π!",
    "explanationHtml": "반지름이 <code>5</code>인 원의 내부이므로 넓이는 <code>π·5² = 25π</code>."
  },
  {
    "source": "EP.17 중 · 교재 p.59 예제 1",
    "stemHtml": "두 원 <code>(x-1)²+(y+1)²=1</code>과 <code>(x-1)²+(y-4)²=4</code>의 공통 내접선 길이는?",
    "choices": [
      "3",
      "4",
      "5",
      "2√6"
    ],
    "answer": 1,
    "okMsg": "중심 거리 d=5, 반지름 합 3 → √(5² - 3²) = 4!",
    "explanationHtml": "공통 내접선 <code>l₂ = √(d² - (r₁ + r₂)²) = √(25 - 9) = 4</code>."
  },
  {
    "source": "EP.17 중 · 교재 p.59 예제 1",
    "stemHtml": "위 두 원의 공통 외접선 길이는?",
    "choices": [
      "4",
      "2√6",
      "√26",
      "5"
    ],
    "answer": 1,
    "okMsg": "d=5, 반지름 차 1 → √(5² - 1²) = √24 = 2√6!",
    "explanationHtml": "공통 외접선 <code>l₁ = √(d² - (r₁ - r₂)²) = √(25 - 1) = 2√6</code>."
  },
  {
    "source": "EP.17 상 · 교재 p.63 연습 3",
    "stemHtml": "연립부등식 <code>x² + y² ≤ 16</code>, <code>(x + 2)² + y² ≥ 4</code>가 나타내는 영역의 넓이는?",
    "choices": [
      "8π",
      "12π",
      "14π",
      "20π"
    ],
    "answer": 1,
    "okMsg": "큰 원(16π) 안에 작은 원(4π)이 완전히 포함 → 16π - 4π = 12π!",
    "explanationHtml": "반지름 4인 원 안에 반지름 2인 원이 포함되므로 <code>16π - 4π = 12π</code>."
  },
  {
    "source": "EP.17 상 · 교재 p.63 연습 4",
    "stemHtml": "두 원 <code>x²+y²=9</code>와 <code>(x-7)²+(y+2)²=1</code>의 공통 외접선과 내접선 길이의 합은?",
    "choices": [
      "7 + √37",
      "6 + √37",
      "7 + √53",
      "8 + √37"
    ],
    "answer": 0,
    "okMsg": "d² = 53 → 외접선 √(53-4)=7, 내접선 √(53-16)=√37!",
    "explanationHtml": "<code>l₁ = √(53 - 2²) = 7</code>, <code>l₂ = √(53 - 4²) = √37</code>이므로 합은 <code>7 + √37</code>."
  },
  {
    "source": "EP.18 하 · 교재 p.59 예제 2(1)",
    "stemHtml": "타원 <code>x²/9 + y²/4 = 1</code>의 초점 좌표와 장축 길이는?",
    "choices": [
      "(±√5, 0), 장축 6",
      "(±√13, 0), 장축 6",
      "(0, ±√5), 장축 4",
      "(±5, 0), 장축 9"
    ],
    "answer": 0,
    "okMsg": "a=3, b=2 → c=√(9-4)=√5, 장축 2a=6!",
    "explanationHtml": "타원의 초점은 <code>c² = a² - b² = 5</code>이므로 <code>(±√5, 0)</code>, 장축 <code>2a = 6</code>."
  },
  {
    "source": "EP.18 하 · 교재 p.59 예제 5(1)",
    "stemHtml": "쌍곡선 <code>x² - y²/4 = 1</code>의 점근선 방정식은?",
    "choices": [
      "y = ±2x",
      "y = ±(1/2)x",
      "y = ±4x",
      "y = ±x"
    ],
    "answer": 0,
    "okMsg": "a = 1, b = 2 → 점근선 y = ±(b/a)x = ±2x!",
    "explanationHtml": "우변을 0으로 두면 <code>y² = 4x² → y = ±2x</code>입니다."
  },
  {
    "source": "EP.18 하 · 교재 p.56 개념",
    "stemHtml": "타원 <code>x²/a² + y²/b² = 1</code>의 넓이 공식은?",
    "choices": [
      "π(a + b)",
      "πab",
      "2πab",
      "π(a² + b²)"
    ],
    "answer": 1,
    "okMsg": "타원의 넓이 = πab!",
    "explanationHtml": "원 <code>πr²</code>에서 가로·세로 반지름이 <code>a, b</code>로 확장된 <code>πab</code>입니다."
  },
  {
    "source": "EP.18 하 · 교재 p.56~58 개념",
    "stemHtml": "두 초점으로부터 거리의 <strong>합</strong>이 일정한 도형과 거리의 <strong>차</strong>가 일정한 도형은 각각?",
    "choices": [
      "타원, 쌍곡선",
      "쌍곡선, 타원",
      "포물선, 타원",
      "원, 쌍곡선"
    ],
    "answer": 0,
    "okMsg": "합 일정 = 타원(+), 차 일정 = 쌍곡선(-)!",
    "explanationHtml": "타원은 거리의 합이 일정하고, 쌍곡선은 거리의 차가 일정합니다."
  },
  {
    "source": "EP.18 하 · 교재 p.58 개념",
    "stemHtml": "한 정점(초점)과 한 정직선(준선)까지의 거리가 같은 점들의 자취는?",
    "choices": [
      "원",
      "타원",
      "쌍곡선",
      "포물선"
    ],
    "answer": 3,
    "okMsg": "초점과 직선까지 거리가 같은 자취 = 포물선!",
    "explanationHtml": "포물선의 정의에 해당하며 탐조등·안테나 반사경에 쓰입니다."
  },
  {
    "source": "EP.18 중 · 교재 p.59 예제 2(2)",
    "stemHtml": "타원 <code>x²/4 + y²/16 = 1</code>의 초점 좌표와 장축 길이는?",
    "choices": [
      "(0, ±2√3), 장축 8",
      "(±2√3, 0), 장축 8",
      "(0, ±2√5), 장축 8",
      "(0, ±2√3), 장축 4"
    ],
    "answer": 0,
    "okMsg": "b=4 > a=2 → 세로 타원! c=√(16-4)=2√3, 장축 2b=8!",
    "explanationHtml": "세로가 더 긴 타원이므로 초점이 <code>y</code>축 위 <code>(0, ±2√3)</code>에 놓입니다."
  },
  {
    "source": "EP.18 중 · 교재 p.59 예제 4(1)",
    "stemHtml": "쌍곡선 <code>x²/16 - y²/9 = 1</code>의 초점과 꼭짓점은?",
    "choices": [
      "초점 (±5, 0), 꼭짓점 (±4, 0)",
      "초점 (±√7, 0), 꼭짓점 (±4, 0)",
      "초점 (0, ±5), 꼭짓점 (0, ±3)",
      "초점 (±5, 0), 꼭짓점 (±3, 0)"
    ],
    "answer": 0,
    "okMsg": "쌍곡선 초점은 더하기! c = √(16+9) = 5!",
    "explanationHtml": "우변이 <code>+1</code>이므로 좌우로 열리고 <code>c = √(16 + 9) = 5</code>입니다."
  },
  {
    "source": "EP.18 중 · 교재 p.59 예제 5(2)",
    "stemHtml": "쌍곡선 <code>x²/5 - y²/4 = -1</code>의 점근선 방정식은?",
    "choices": [
      "y = ±(2/√5)x",
      "y = ±(√5/2)x",
      "y = ±(4/5)x",
      "y = ±(5/4)x"
    ],
    "answer": 0,
    "okMsg": "a = √5, b = 2 → y = ±(2/√5)x!",
    "explanationHtml": "우변 부호와 무관하게 점근선은 항상 <code>y = ±(b/a)x</code>입니다."
  },
  {
    "source": "EP.18 상 · 교재 p.59 예제 3",
    "stemHtml": "5cm 떨어진 두 점에 길이 10cm 실을 묶어 그린 타원의 넓이는?",
    "choices": [
      "(25√3 / 2)π",
      "25π",
      "50π",
      "(25√5 / 2)π"
    ],
    "answer": 0,
    "okMsg": "c=5/2, a=5 → b=5√3/2 → 넓이 πab = (25√3/2)π!",
    "explanationHtml": "<code>b = √(25 - 25/4) = 5√3/2</code>이므로 <code>πab = (25√3/2)π</code>."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "포물선 <code>y² = 8x</code> 위의 점 <code>P</code>에서 초점 <code>F</code>까지의 거리가 <code>6</code>일 때, 점 <code>P</code>의 <code>x</code>좌표는?",
    "choices": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answer": 1,
    "okMsg": "p = 2, 준선 x = -2이므로 초점 거리 = 준선 거리 = x + 2 = 6 → x = 4!",
    "explanationHtml": "<code>y² = 4px</code>에서 <code>p = 2</code>이므로 준선은 <code>x = -2</code>입니다. 포물선 정의에 따라 <code>PF = x - (-2) = 6</code>이므로 <code>x = 4</code>입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "일차부등식 <code>-2x + 6 ≤ 0</code>을 풀면?",
    "choices": [
      "x ≤ 3",
      "x ≥ 3",
      "x ≤ -3",
      "x ≥ -3"
    ],
    "answer": 1,
    "okMsg": "음수로 나누면 부등호 방향이 반대로 뒤집힙니다: x ≥ 3!",
    "explanationHtml": "<code>-2x ≤ -6</code>의 양변을 음수 <code>-2</code>로 나누면 부등호 방향이 바뀌어 <code>x ≥ 3</code>입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - 2)(x - 5) &lt; 0</code>의 해는?",
    "choices": [
      "2 < x < 5",
      "x < 2 또는 x > 5",
      "2 ≤ x ≤ 5",
      "-5 < x < -2"
    ],
    "answer": 0,
    "okMsg": "작다(< 0)는 두 근 사이! 2 < x < 5!",
    "explanationHtml": "최고차항 계수가 양수일 때 <code>&lt; 0</code>이면 아래로 볼록한 포물선이 x축 아래에 있는 두 근 사이 구간 <code>2 &lt; x &lt; 5</code>입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "구간 표기 <code>[1, 4)</code>가 의미하는 부등식은?",
    "choices": [
      "1 < x < 4",
      "1 ≤ x < 4",
      "1 < x ≤ 4",
      "1 ≤ x ≤ 4"
    ],
    "answer": 1,
    "okMsg": "대괄호 [ 는 포함(≤), 소괄호 ) 는 미포함(<)!",
    "explanationHtml": "대괄호 <code>[</code>는 경계값 포함, 소괄호 <code>)</code>는 경계값 미포함을 뜻하므로 <code>1 ≤ x &lt; 4</code>입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "절댓값 부등식 <code>|x - 3| &lt; 2</code>의 해는?",
    "choices": [
      "1 < x < 5",
      "x < 1 또는 x > 5",
      "-5 < x < -1",
      "2 < x < 3"
    ],
    "answer": 0,
    "okMsg": "-2 < x - 3 < 2 → 양변에 +3 → 1 < x < 5!",
    "explanationHtml": "<code>|x - 3| &lt; 2</code>는 3으로부터의 거리가 2보다 작은 범위이므로 <code>-2 &lt; x - 3 &lt; 2</code> → <code>1 &lt; x &lt; 5</code>입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "좌표평면에서 부등식 <code>y &gt; 2x - 1</code>이 나타내는 영역은?",
    "choices": [
      "직선 y = 2x - 1의 위쪽 영역 (경계 미포함)",
      "직선 y = 2x - 1의 아래쪽 영역 (경계 미포함)",
      "직선 y = 2x - 1의 위쪽 영역 (경계 포함)",
      "원점 (0, 0)을 포함하지 않는 영역"
    ],
    "answer": 0,
    "okMsg": "y > f(x)는 그래프의 위쪽! 등호 없으므로 경계는 점선(미포함)!",
    "explanationHtml": "<code>y &gt; 2x - 1</code>은 직선의 위쪽 영역이며, 원점 <code>(0, 0)</code>을 대입하면 <code>0 &gt; -1</code>이 참이므로 원점 쪽(위쪽)이 맞습니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이차부등식 <code>x² - 4x - 5 ≥ 0</code>의 해는?",
    "choices": [
      "-1 ≤ x ≤ 5",
      "x ≤ -1 또는 x ≥ 5",
      "-5 ≤ x ≤ 1",
      "x ≤ -5 또는 x ≥ 1"
    ],
    "answer": 1,
    "okMsg": "(x + 1)(x - 5) ≥ 0 → 크다(≥ 0)는 바깥쪽!",
    "explanationHtml": "인수분해하면 <code>(x + 1)(x - 5) ≥ 0</code>이므로 두 근 <code>-1, 5</code>의 바깥쪽 <code>x ≤ -1 또는 x ≥ 5</code>입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "절댓값 부등식 <code>|x| ≥ 4</code>의 해는?",
    "choices": [
      "-4 ≤ x ≤ 4",
      "x ≤ -4 또는 x ≥ 4",
      "x ≥ 4",
      "x ≤ 4"
    ],
    "answer": 1,
    "okMsg": "원점에서의 거리가 4 이상 → 바깥쪽 양갈래!",
    "explanationHtml": "원점에서 거리가 4 이상인 수들이므로 <code>x ≤ -4 또는 x ≥ 4</code>입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "부등식 <code>x² + 2x + 1 ≤ 0</code>의 해는?",
    "choices": [
      "해가 없다",
      "모든 실수",
      "x = -1",
      "x ≤ -1"
    ],
    "answer": 2,
    "okMsg": "(x + 1)² ≤ 0! 제곱은 음수가 못 되므로 0이 되는 x = -1 딱 하나!",
    "explanationHtml": "<code>(x + 1)²</code>은 항상 0 이상이므로 0 이하가 되는 경우는 <code>x + 1 = 0</code>, 즉 <code>x = -1</code>뿐입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "모든 실수 <code>x</code>에 대해 <code>x² - 4x + k &gt; 0</code>이 항상 성립하기 위한 <code>k</code>의 조건은?",
    "choices": [
      "k > 4",
      "k ≥ 4",
      "k < 4",
      "k > 2"
    ],
    "answer": 0,
    "okMsg": "x축 위에 붕 뜨려면 판별식 D < 0 → 16 - 4k < 0 → k > 4!",
    "explanationHtml": "아래로 볼록한 포물선이 항상 양수이려면 x축과 만나지 않아야 하므로 판별식 <code>D = (-4)² - 4k = 16 - 4k &lt; 0</code> → <code>k &gt; 4</code>입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "연립부등식 <code>x² - x - 6 ≤ 0</code>과 <code>|x - 1| &gt; 1</code>을 동시에 만족시키는 정수 <code>x</code>의 개수는?",
    "choices": [
      "2개",
      "3개",
      "4개",
      "5개"
    ],
    "answer": 1,
    "okMsg": "-2 ≤ x ≤ 3 중 x < 0 또는 x > 2인 정수는 -2, -1, 3으로 총 3개!",
    "explanationHtml": "첫째 식은 <code>-2 ≤ x ≤ 3</code>, 둘째 식은 <code>x &lt; 0</code> 또는 <code>x &gt; 2</code>입니다. 공통 범위의 정수는 <code>-2, -1, 3</code>의 <code>3개</code>입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>3</code>, 공차가 <code>4</code>인 등차수열의 일반항 <code>a<sub>n</sub></code>은?",
    "choices": [
      "4n - 1",
      "4n + 3",
      "3n + 4",
      "3n - 1"
    ],
    "answer": 0,
    "okMsg": "a_n = a_1 + (n - 1)d = 3 + 4(n - 1) = 4n - 1!",
    "explanationHtml": "<code>a<sub>n</sub> = 3 + (n - 1)·4 = 4n - 1</code>입니다. <code>n = 1</code> 대입 시 3이 나와 검산 완료!"
  },
  {
    "source": "EP.20 하",
    "stemHtml": "등차수열 <code>5, 8, 11, 14, ...</code>의 제10항 <code>a<sub>10</sub></code>은?",
    "choices": [
      "29",
      "32",
      "35",
      "38"
    ],
    "answer": 1,
    "okMsg": "a_1 = 5, d = 3 → a_10 = 5 + 9×3 = 32!",
    "explanationHtml": "<code>a<sub>10</sub> = a<sub>1</sub> + 9d = 5 + 9 × 3 = 32</code>입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "세 수 <code>4, x, 14</code>가 이 순서대로 등차수열을 이룰 때 <code>x</code>의 값은?",
    "choices": [
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": 1,
    "okMsg": "등차중항은 양옆의 산술평균! (4 + 14) / 2 = 9!",
    "explanationHtml": "등차중항 성질 <code>2x = 4 + 14</code>에서 <code>x = 9</code>입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "<code>1</code>부터 <code>100</code>까지의 자연수의 합 <code>1 + 2 + ... + 100</code>은?",
    "choices": [
      "4950",
      "5000",
      "5050",
      "5100"
    ],
    "answer": 2,
    "okMsg": "가우스의 합: 100 × (1 + 100) / 2 = 5050!",
    "explanationHtml": "등차수열의 합 공식 <code>S<sub>100</sub> = 100(1 + 100)/2 = 5050</code>입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "일반항이 <code>a<sub>n</sub> = 6n - 5</code>인 수열의 공차는?",
    "choices": [
      "-5",
      "1",
      "5",
      "6"
    ],
    "answer": 3,
    "okMsg": "n에 대한 일차식에서 n의 계수가 바로 공차!",
    "explanationHtml": "등차수열의 일반항 <code>dn + c</code>에서 <code>n</code>의 계수 <code>6</code>이 공차입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "등차수열에서 <code>a<sub>3</sub> = 7</code>, <code>a<sub>7</sub> = 19</code>일 때 공차 <code>d</code>는?",
    "choices": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answer": 1,
    "okMsg": "a_7 - a_3 = 4d = 12 → d = 3!",
    "explanationHtml": "<code>a<sub>7</sub> - a<sub>3</sub> = (7 - 3)d = 4d = 19 - 7 = 12</code>이므로 <code>d = 3</code>입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항이 <code>2</code>, 공차가 <code>3</code>인 등차수열의 첫째항부터 제10항까지의 합 <code>S<sub>10</sub></code>은?",
    "choices": [
      "145",
      "150",
      "155",
      "160"
    ],
    "answer": 2,
    "okMsg": "S_10 = 10 × (2×2 + 9×3) / 2 = 5 × 31 = 155!",
    "explanationHtml": "<code>a<sub>10</sub> = 2 + 27 = 29</code>이므로 <code>S<sub>10</sub> = 10(2 + 29)/2 = 155</code>입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항이 <code>20</code>, 공차가 <code>-3</code>인 등차수열에서 처음으로 음수가 되는 항은 제 몇 항인가?",
    "choices": [
      "제6항",
      "제7항",
      "제8항",
      "제9항"
    ],
    "answer": 2,
    "okMsg": "20 - 3(n-1) = 23 - 3n < 0 → n > 7.66 → 제8항!",
    "explanationHtml": "일반항 <code>a<sub>n</sub> = 23 - 3n &lt; 0</code>에서 <code>n &gt; 23/3 ≈ 7.67</code>이므로 제8항(<code>-1</code>)에서 처음 음수가 됩니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "수열의 첫째항부터 제<code>n</code>항까지의 합이 <code>S<sub>n</sub> = n² + 2n</code>일 때, <code>a<sub>5</sub></code>의 값은?",
    "choices": [
      "9",
      "11",
      "13",
      "15"
    ],
    "answer": 1,
    "okMsg": "a_5 = S_5 - S_4 = (25 + 10) - (16 + 8) = 35 - 24 = 11!",
    "explanationHtml": "<code>a<sub>n</sub> = S<sub>n</sub> - S<sub>n-1</sub></code>이므로 <code>a<sub>5</sub> = S<sub>5</sub> - S<sub>4</sub> = 35 - 24 = 11</code>입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "첫째항이 <code>25</code>, 공차가 <code>-4</code>인 등차수열의 첫째항부터 제<code>n</code>항까지의 합 <code>S<sub>n</sub></code>이 최대가 되는 <code>n</code>과 최댓값은?",
    "choices": [
      "n = 6, 최댓값 90",
      "n = 7, 최댓값 91",
      "n = 7, 최댓값 98",
      "n = 8, 최댓값 88"
    ],
    "answer": 1,
    "okMsg": "양수인 마지막 항은 a₇ = 1 → S₇ = 7(25 + 1)/2 = 91!",
    "explanationHtml": "일반항 <code>a<sub>n</sub> = 29 - 4n &gt; 0</code>을 만족하는 최대 자연수는 <code>n = 7</code>(<code>a<sub>7</sub> = 1</code>)입니다. 최댓값은 <code>S<sub>7</sub> = 7(25 + 1)/2 = 91</code>입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>3</code>, 공비가 <code>2</code>인 등비수열의 제5항 <code>a<sub>5</sub></code>는?",
    "choices": [
      "24",
      "32",
      "48",
      "96"
    ],
    "answer": 2,
    "okMsg": "a_5 = 3 × 2⁴ = 3 × 16 = 48!",
    "explanationHtml": "등비수열 일반항 <code>a<sub>n</sub> = a<sub>1</sub>·r<sup>n-1</sup></code>에 대입하면 <code>3 × 2<sup>4</sup> = 48</code>입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "양수 <code>2, x, 18</code>이 이 순서대로 등비수열을 이룰 때 <code>x</code>의 값은?",
    "choices": [
      "6",
      "9",
      "10",
      "12"
    ],
    "answer": 0,
    "okMsg": "등비중항: x² = 2 × 18 = 36 → 양수 x = 6!",
    "explanationHtml": "등비중항 성질 <code>x² = 2 × 18 = 36</code>에서 양수이므로 <code>x = 6</code>입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>1</code>, 공비가 <code>2</code>인 등비수열의 첫째항부터 제5항까지의 합 <code>S<sub>5</sub></code>는?",
    "choices": [
      "15",
      "31",
      "32",
      "63"
    ],
    "answer": 1,
    "okMsg": "1 + 2 + 4 + 8 + 16 = (2⁵ - 1)/(2 - 1) = 31!",
    "explanationHtml": "<code>S<sub>5</sub> = 1·(2<sup>5</sup> - 1)/(2 - 1) = 31</code>입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "무한등비급수 <code>a + ar + ar² + ...</code>가 수렴하기 위한 공비 <code>r</code>의 조건은? (단, <code>a ≠ 0</code>)",
    "choices": [
      "|r| ≤ 1",
      "|r| < 1",
      "r > 0",
      "0 < r < 1"
    ],
    "answer": 1,
    "okMsg": "공비의 절댓값이 1보다 작아야(-1 < r < 1) 끝항이 0으로 사라져 수렴!",
    "explanationHtml": "<code>|r| &lt; 1</code>일 때 <code>r<sup>n</sup> → 0</code>이 되어 <code>a / (1 - r)</code>로 수렴합니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>4</code>, 공비가 <code>1</code>인 등비수열의 첫째항부터 제10항까지의 합은?",
    "choices": [
      "4",
      "10",
      "40",
      "분모가 0이라 계산 불가"
    ],
    "answer": 2,
    "okMsg": "공비가 1이면 4가 10번 더해지므로 4 × 10 = 40!",
    "explanationHtml": "공비 <code>r = 1</code>일 때는 분수 공식 대신 <code>S<sub>n</sub> = n·a<sub>1</sub> = 10 × 4 = 40</code>을 씁니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "등비수열에서 <code>a<sub>2</sub> = 6</code>, <code>a<sub>5</sub> = 48</code>일 때 공비 <code>r</code>은?",
    "choices": [
      "2",
      "3",
      "4",
      "8"
    ],
    "answer": 0,
    "okMsg": "a_5 / a_2 = r³ = 8 → r = 2!",
    "explanationHtml": "<code>a<sub>5</sub> / a<sub>2</sub> = r<sup>3</sup> = 48 / 6 = 8</code>이므로 실수 공비 <code>r = 2</code>입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "무한등비급수 <code>1 + 1/2 + 1/4 + 1/8 + ...</code>의 합은?",
    "choices": [
      "1",
      "3/2",
      "2",
      "4"
    ],
    "answer": 2,
    "okMsg": "a / (1 - r) = 1 / (1 - 1/2) = 2!",
    "explanationHtml": "첫째항 <code>a = 1</code>, 공비 <code>r = 1/2</code>이므로 <code>S = 1 / (1 - 1/2) = 2</code>입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "매년 원금이 <code>10%</code>씩 늘어나는 복리 상품에 <code>100</code>만 원을 넣으면 2년 뒤 금액은?",
    "choices": [
      "120만 원",
      "121만 원",
      "110만 원",
      "122만 원"
    ],
    "answer": 1,
    "okMsg": "100 × (1.1)² = 100 × 1.21 = 121만 원!",
    "explanationHtml": "복리는 공비 <code>1 + 0.1 = 1.1</code>인 등비수열이므로 2년 뒤 <code>100 × 1.1² = 121</code>만 원입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "무한등비급수 <code>3 - 1 + 1/3 - 1/9 + ...</code>의 합은?",
    "choices": [
      "9/4",
      "9/2",
      "3/2",
      "4/3"
    ],
    "answer": 0,
    "okMsg": "a = 3, r = -1/3 → 3 / (1 - (-1/3)) = 3 / (4/3) = 9/4!",
    "explanationHtml": "공비가 음수 <code>r = -1/3</code>이므로 <code>3 / (1 + 1/3) = 3 / (4/3) = 9/4</code>입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "등비수열에서 첫째항부터 제3항까지의 합이 <code>S<sub>3</sub> = 7</code>, 제6항까지의 합이 <code>S<sub>6</sub> = 63</code>일 때, 제9항까지의 합 <code>S<sub>9</sub></code>는?",
    "choices": [
      "255",
      "448",
      "511",
      "512"
    ],
    "answer": 2,
    "okMsg": "S₃=7, S₆-S₃=56=7×8이므로 r³=8 → S₉-S₆=56×8=448 → S₉=511!",
    "explanationHtml": "3항씩 묶은 합 <code>S<sub>3</sub> = 7</code>, <code>S<sub>6</sub> - S<sub>3</sub> = 56</code>은 공비가 <code>r³ = 8</code>인 등비수열을 이룹니다. 다음 묶음은 <code>56 × 8 = 448</code>이므로 <code>S<sub>9</sub> = 63 + 448 = 511</code>입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>5</sup> 3</code>의 값은?",
    "choices": [
      "3",
      "8",
      "15",
      "45"
    ],
    "answer": 2,
    "okMsg": "상수 3을 5번 더하면 3 × 5 = 15!",
    "explanationHtml": "<code>∑<sub>k=1</sub><sup>n</sup> c = c·n</code>이므로 <code>3 × 5 = 15</code>입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>10</sup> a<sub>k</sub> = 6</code>, <code>∑<sub>k=1</sub><sup>10</sup> b<sub>k</sub> = 4</code>일 때 <code>∑<sub>k=1</sub><sup>10</sup> (2a<sub>k</sub> - 3b<sub>k</sub>)</code>의 값은?",
    "choices": [
      "0",
      "2",
      "12",
      "24"
    ],
    "answer": 0,
    "okMsg": "선형성: 2×6 - 3×4 = 12 - 12 = 0!",
    "explanationHtml": "시그마는 덧셈·뺄셈·상수배에 분배되므로 <code>2(6) - 3(4) = 0</code>입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "다음 중 시그마(<code>∑</code>)의 성질로 <strong>항상 옳은 것</strong>은?",
    "choices": [
      "∑(a_k · b_k) = (∑a_k)(∑b_k)",
      "∑(a_k / b_k) = (∑a_k) / (∑b_k)",
      "∑(a_k)² = (∑a_k)²",
      "∑(3a_k + 5b_k) = 3∑a_k + 5∑b_k"
    ],
    "answer": 3,
    "okMsg": "곱셈·나눗셈·제곱은 쪼개기 금지! 덧셈·뺄셈·상수배만 쪼개기 가능!",
    "explanationHtml": "시그마 3대 금기는 곱셈·나눗셈·거듭제곱의 임의 분리이며, 오직 선형 결합(덧셈·뺄셈·상수배)만 분리됩니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>4</sup> (2k - 1)</code>의 값을 직접 계산하면?",
    "choices": [
      "12",
      "14",
      "16",
      "20"
    ],
    "answer": 2,
    "okMsg": "1 + 3 + 5 + 7 = 16!",
    "explanationHtml": "<code>k = 1, 2, 3, 4</code>를 대입하면 <code>1 + 3 + 5 + 7 = 16</code>입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>5</sup> k²</code>와 <code>∑<sub>j=1</sub><sup>5</sup> j²</code>의 관계로 옳은 것은?",
    "choices": [
      "변수가 달라 계산할 수 없다",
      "서로 완전히 같은 값이다",
      "j가 더 크다",
      "부호가 반대이다"
    ],
    "answer": 1,
    "okMsg": "시그마 안의 인덱스 k, j는 더미 변수이므로 완전히 같은 합!",
    "explanationHtml": "<code>k</code>나 <code>j</code>는 합을 돌리는 임시 이름(더미 인덱스)일 뿐이므로 <code>1² + 2² + 3² + 4² + 5²</code>으로 동일합니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>5</sup> (a<sub>k</sub> + 2)</code>를 전개할 때 <code>∑<sub>k=1</sub><sup>5</sup> a<sub>k</sub> = 10</code>이면 이 식의 값은?",
    "choices": [
      "12",
      "15",
      "20",
      "25"
    ],
    "answer": 2,
    "okMsg": "상수 2도 5번 더해져 2×5 = 10! 따라서 10 + 10 = 20!",
    "explanationHtml": "<code>∑ a<sub>k</sub> + ∑ 2 = 10 + 2×5 = 20</code>입니다. 상수에 항의 개수 <code>5</code>를 곱하는 것을 잊지 마세요!"
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>∑<sub>k=3</sub><sup>7</sup> 4</code>의 값은?",
    "choices": [
      "16",
      "20",
      "24",
      "28"
    ],
    "answer": 1,
    "okMsg": "k = 3, 4, 5, 6, 7 → 항의 개수는 7 - 3 + 1 = 5개! 4 × 5 = 20!",
    "explanationHtml": "항의 개수는 <code>끝 - 시작 + 1 = 7 - 3 + 1 = 5</code>개이므로 <code>4 × 5 = 20</code>입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>10</sup> a<sub>k</sub> = 30</code>이고 <code>∑<sub>k=1</sub><sup>7</sup> a<sub>k</sub> = 18</code>일 때, <code>∑<sub>k=8</sub><sup>10</sup> a<sub>k</sub></code>의 값은?",
    "choices": [
      "10",
      "12",
      "15",
      "48"
    ],
    "answer": 1,
    "okMsg": "1~10 합에서 1~7 합을 빼면 8~10 합: 30 - 18 = 12!",
    "explanationHtml": "구간 분할 성질에 의해 <code>∑<sub>k=8</sub><sup>10</sup> a<sub>k</sub> = 30 - 18 = 12</code>입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>5</sup> (k + 1)² - ∑<sub>k=1</sub><sup>5</sup> k²</code>의 값은?",
    "choices": [
      "25",
      "35",
      "36",
      "41"
    ],
    "answer": 1,
    "okMsg": "망원 소거! 6² - 1² = 36 - 1 = 35!",
    "explanationHtml": "<code>(2²+3²+4²+5²+6²) - (1²+2²+3²+4²+5²) = 6² - 1² = 35</code>입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>10</sup> (a<sub>k</sub> + 1)² = 50</code>이고 <code>∑<sub>k=1</sub><sup>10</sup> a<sub>k</sub> = 8</code>일 때, <code>∑<sub>k=1</sub><sup>10</sup> a<sub>k</sub>²</code>의 값은?",
    "choices": [
      "20",
      "24",
      "34",
      "42"
    ],
    "answer": 1,
    "okMsg": "∑a_k² + 2∑a_k + ∑1 = 50 → ∑a_k² + 16 + 10 = 50 → 24!",
    "explanationHtml": "시그마의 선형성으로 전개하면 <code>∑a<sub>k</sub>² + 2∑a<sub>k</sub> + ∑1 = 50</code>입니다. 상수 <code>1</code>을 10번 더하면 <code>10</code>이므로 <code>∑a<sub>k</sub>² = 50 - 16 - 10 = 24</code>입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "자연수 거듭제곱 합 공식 <code>∑<sub>k=1</sub><sup>n</sup> k</code>로 옳은 것은?",
    "choices": [
      "n(n+1)/2",
      "n(n+1)(2n+1)/6",
      "[n(n+1)/2]²",
      "n²"
    ],
    "answer": 0,
    "okMsg": "1부터 n까지의 합 = n(n+1)/2!",
    "explanationHtml": "등차수열의 합 <code>n(n+1)/2</code>입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "자연수 제곱의 합 공식 <code>∑<sub>k=1</sub><sup>n</sup> k²</code>로 옳은 것은?",
    "choices": [
      "n(n+1)/2",
      "n(n+1)(2n+1)/6",
      "[n(n+1)/2]²",
      "n(n+1)(n+2)/6"
    ],
    "answer": 1,
    "okMsg": "제곱합은 분모 6, 분자 n(n+1)(2n+1)!",
    "explanationHtml": "<code>∑<sub>k=1</sub><sup>n</sup> k² = n(n+1)(2n+1)/6</code>입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "자연수 세제곱의 합 공식 <code>∑<sub>k=1</sub><sup>n</sup> k³</code>로 옳은 것은?",
    "choices": [
      "n(n+1)/2",
      "n(n+1)(2n+1)/6",
      "[n(n+1)/2]²",
      "n³(n+1)/4"
    ],
    "answer": 2,
    "okMsg": "세제곱합은 일차합 공식 전체를 통째로 제곱!",
    "explanationHtml": "<code>∑<sub>k=1</sub><sup>n</sup> k³ = [n(n+1)/2]²</code>입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>5</sup> k²</code>의 값은?",
    "choices": [
      "30",
      "45",
      "55",
      "65"
    ],
    "answer": 2,
    "okMsg": "5 × 6 × 11 / 6 = 55!",
    "explanationHtml": "<code>5 × 6 × 11 / 6 = 55</code> (직접 검산: <code>1 + 4 + 9 + 16 + 25 = 55</code>)."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "부분분수 공식 <code>1 / [k(k+1)]</code>을 바르게 분해한 식은?",
    "choices": [
      "1/k + 1/(k+1)",
      "1/k - 1/(k+1)",
      "1/(k+1) - 1/k",
      "2/k - 1/(k+1)"
    ],
    "answer": 1,
    "okMsg": "1/[A·B] = 1/(B-A) × (1/A - 1/B) → 1/k - 1/(k+1)!",
    "explanationHtml": "<code>B - A = (k+1) - k = 1</code>이므로 <code>1/k - 1/(k+1)</code>입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "망원급수 <code>∑<sub>k=1</sub><sup>10</sup> 1/[k(k+1)]</code>의 값은?",
    "choices": [
      "9/10",
      "10/11",
      "11/10",
      "1/11"
    ],
    "answer": 1,
    "okMsg": "가운데 항이 연쇄 소거! 1/1 - 1/11 = 10/11!",
    "explanationHtml": "<code>(1 - 1/2) + (1/2 - 1/3) + ... + (1/10 - 1/11) = 1 - 1/11 = 10/11</code>입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>5</sup> k(k + 1)</code>의 값은?",
    "choices": [
      "55",
      "60",
      "70",
      "85"
    ],
    "answer": 2,
    "okMsg": "∑k² + ∑k = 55 + 15 = 70!",
    "explanationHtml": "<code>∑(k² + k) = 55 + 15 = 70</code> (또는 공식 <code>n(n+1)(n+2)/3 = 5×6×7/3 = 70</code>)."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "<code>∑<sub>k=1</sub><sup>n</sup> 1/[k(k+2)]</code>을 부분분수로 분해할 때 앞에 붙는 상수는?",
    "choices": [
      "1",
      "1/2",
      "2",
      "-1/2"
    ],
    "answer": 1,
    "okMsg": "B - A = (k + 2) - k = 2이므로 앞에 1/2이 붙습니다!",
    "explanationHtml": "<code>1/[k(k+2)] = (1/2)·[1/k - 1/(k+2)]</code>입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "무리식 망원급수 <code>∑<sub>k=1</sub><sup>8</sup> 1/[√(k+1) + √k]</code>의 값은?",
    "choices": [
      "2",
      "3",
      "√8 - 1",
      "4"
    ],
    "answer": 0,
    "okMsg": "유리화하면 √(k+1) - √k → 연쇄 소거 후 √9 - √1 = 3 - 1 = 2!",
    "explanationHtml": "분모 유리화 시 <code>√(k+1) - √k</code>가 되어 첫 항 <code>-√1</code>과 끝 항 <code>√9</code>만 남아 <code>3 - 1 = 2</code>입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "망원급수 <code>∑<sub>k=1</sub><sup>10</sup> 1 / [(2k - 1)(2k + 1)]</code>의 값은?",
    "choices": [
      "10/21",
      "20/21",
      "10/19",
      "11/21"
    ],
    "answer": 0,
    "okMsg": "(1/2)(1/1 - 1/21) = (1/2)(20/21) = 10/21!",
    "explanationHtml": "부분분수 분해 <code>1/[(2k-1)(2k+1)] = (1/2)[1/(2k-1) - 1/(2k+1)]</code>을 대입해 소거하면 <code>(1/2)(1 - 1/21) = 10/21</code>입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "다음 중 <strong>음함수(Implicit function)</strong> 표기 형태는?",
    "choices": [
      "y = 3x + 2",
      "y = x² - 1",
      "x² + y² - 9 = 0",
      "f(x) = sin x"
    ],
    "answer": 2,
    "okMsg": "y가 혼자 분리되지 않고 F(x, y) = 0 꼴로 섞여 있는 식이 음함수!",
    "explanationHtml": "<code>y = f(x)</code> 꼴이 양함수, <code>F(x, y) = 0</code> 꼴이 음함수입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 2x + 1</code>, <code>g(x) = x²</code>일 때 합성함수 <code>(f ∘ g)(3)</code>의 값은?",
    "choices": [
      "19",
      "49",
      "13",
      "37"
    ],
    "answer": 0,
    "okMsg": "안쪽 g(3) = 9 먼저 → 바깥쪽 f(9) = 2(9) + 1 = 19!",
    "explanationHtml": "<code>(f ∘ g)(3) = f(g(3)) = f(9) = 19</code>입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "함수 <code>f(x) = 3x - 6</code>의 역함수 <code>f<sup>-1</sup>(x)</code>는?",
    "choices": [
      "(x + 6)/3",
      "(x - 6)/3",
      "3x + 6",
      "x/3 - 2"
    ],
    "answer": 0,
    "okMsg": "x와 y 자리 바꾸기: x = 3y - 6 → y = (x + 6)/3!",
    "explanationHtml": "<code>y = 3x - 6</code>에서 <code>x = 3y - 6</code>으로 바꾼 뒤 <code>y</code>에 대해 풀면 <code>y = (x + 6)/3</code>입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "역함수가 존재하기 위한 필요충분조건은?",
    "choices": [
      "연속함수일 것",
      "일대일 대응(전단사)일 것",
      "우함수일 것",
      "다항함수일 것"
    ],
    "answer": 1,
    "okMsg": "입력 하나에 출력 하나가 겹치지 않고 1:1로 맞물리는 일대일 대응!",
    "explanationHtml": "출력이 중복되면 거꾸로 되돌릴 때 갈림길이 생기므로 일대일 대응이어야 역함수가 존재합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "원래 함수 <code>y = f(x)</code>와 역함수 <code>y = f<sup>-1</sup>(x)</code>의 그래프는 어느 직선에 대해 대칭인가?",
    "choices": [
      "x축",
      "y축",
      "직선 y = x",
      "직선 y = -x"
    ],
    "answer": 2,
    "okMsg": "x와 y의 좌표를 맞바꾸므로 직선 y = x 대칭!",
    "explanationHtml": "<code>(a, b)</code>가 <code>(b, a)</code>로 옮겨지므로 직선 <code>y = x</code>에 대칭입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 2x + 1</code>, <code>g(x) = x²</code>일 때 <code>(g ∘ f)(3)</code>의 값은?",
    "choices": [
      "19",
      "49",
      "13",
      "37"
    ],
    "answer": 1,
    "okMsg": "f(3) = 7 먼저 → g(7) = 7² = 49! 합성 순서는 교환법칙 불성립!",
    "explanationHtml": "<code>g(f(3)) = g(7) = 49</code>로, <code>(f ∘ g)(3) = 19</code>와 다릅니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>arcsin(1/2)</code>의 값(라디안)은?",
    "choices": [
      "π/6",
      "π/4",
      "π/3",
      "π/2"
    ],
    "answer": 0,
    "okMsg": "sin(θ) = 1/2이 되는 주치 [-π/2, π/2] 안의 각은 π/6 (30°)!",
    "explanationHtml": "<code>sin(π/6) = 1/2</code>이므로 <code>arcsin(1/2) = π/6</code>입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "역삼각함수 <code>sin<sup>-1</sup>(x)</code>와 역수 <code>1 / sin(x)</code>의 관계로 옳은 것은?",
    "choices": [
      "서로 완전히 같다",
      "서로 다른 개념이다 (sin⁻¹x는 각도를 구하는 역함수)",
      "x = 0에서만 같다",
      "sin⁻¹x는 항상 1보다 크다"
    ],
    "answer": 1,
    "okMsg": "sin⁻¹(x)는 arcsin(x)(역함수), 1/sin(x)는 csc(x)(역수)로 완전히 다릅니다!",
    "explanationHtml": "삼각함수 위의 <code>-1</code>은 역수가 아니라 역함수를 뜻합니다. 역수는 <code>(sin x)<sup>-1</sup> = csc x</code>입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "두 일차함수 <code>f(x) = 2x - 1</code>, <code>g(x) = ax + b</code>가 모든 실수 <code>x</code>에 대해 <code>(f ∘ g)(x) = (g ∘ f)(x)</code>를 만족하고 <code>g(2) = 5</code>일 때, <code>g(4)</code>의 값은?",
    "choices": [
      "9",
      "11",
      "13",
      "15"
    ],
    "answer": 2,
    "okMsg": "교환조건 2b-1 = -a+b → a+b=1과 2a+b=5 연립 → a=4, b=-3 → g(4)=13!",
    "explanationHtml": "<code>f(g(x)) = 2ax + 2b - 1</code>과 <code>g(f(x)) = 2ax - a + b</code>가 항등식이므로 <code>a + b = 1</code>입니다. <code>g(2) = 2a + b = 5</code>와 연립하면 <code>a = 4, b = -3</code>이므로 <code>g(4) = 13</code>입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "역삼각함수 합성값 <code>sin(arccos(3/5))</code>의 값은?",
    "choices": [
      "3/5",
      "4/5",
      "3/4",
      "√3/2"
    ],
    "answer": 1,
    "okMsg": "θ = arccos(3/5)는 1사분면 각(cos θ = 3/5)이므로 sin θ = 4/5!",
    "explanationHtml": "<code>θ = arccos(3/5)</code>로 두면 <code>cos θ = 3/5</code>(<code>0 ≤ θ ≤ π/2</code>)이므로 피타고라스 정리로 <code>sin θ = √(1 - 9/25) = 4/5</code>입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "극한값 <code>lim<sub>x→2</sub> (3x + 1)</code>은?",
    "choices": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": 2,
    "okMsg": "다항함수는 연속이므로 x = 2를 그대로 대입: 3(2) + 1 = 7!",
    "explanationHtml": "분모가 0이 되지 않는 연속함수이므로 <code>3(2) + 1 = 7</code>입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "삼각함수 핵심 극한 <code>lim<sub>x→0</sub> (sin x) / x</code>의 값은? (단, <code>x</code>는 라디안)",
    "choices": [
      "0",
      "1",
      "π",
      "∞"
    ],
    "answer": 1,
    "okMsg": "라디안에서 아주 작은 각은 sin x ≈ x이므로 극한값은 1!",
    "explanationHtml": "미적분학의 기본 극한 <code>lim<sub>x→0</sub> (sin x)/x = 1</code>입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = x²</code>에서 <code>x</code>가 <code>1</code>에서 <code>3</code>까지 변할 때의 <strong>평균변화율</strong>은?",
    "choices": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answer": 1,
    "okMsg": "[f(3) - f(1)] / (3 - 1) = (9 - 1) / 2 = 4!",
    "explanationHtml": "평균변화율은 두 점을 잇는 할선의 기울기 <code>(9 - 1)/(3 - 1) = 4</code>입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "도함수 <code>f'(x)</code>의 정확한 극한 정의는?",
    "choices": [
      "lim_{h→0} [f(x + h) - f(x)] / h",
      "lim_{h→∞} [f(x + h) - f(x)] / h",
      "[f(x + 1) - f(x)] / 1",
      "lim_{h→0} [f(x + h) + f(x)] / h"
    ],
    "answer": 0,
    "okMsg": "간격 h를 0으로 줄일 때 평균변화율의 극한!",
    "explanationHtml": "순간변화율(접선의 기울기)인 도함수는 <code>lim<sub>h→0</sub> [f(x + h) - f(x)] / h</code>로 정의됩니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "기하학적으로 미분계수 <code>f'(a)</code>가 의미하는 것은?",
    "choices": [
      "x = a에서의 함숫값",
      "x = a에서의 접선의 기울기",
      "x = 0부터 a까지의 넓이",
      "x = a에서의 y절편"
    ],
    "answer": 1,
    "okMsg": "f'(a) = 곡선 위의 점 (a, f(a))에 스치는 접선의 기울기!",
    "explanationHtml": "평균변화율(할선 기울기)에서 두 점이 한 점으로 합쳐지면 접선의 기울기가 됩니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>0/0</code> 부정형 극한 <code>lim<sub>x→2</sub> (x² - 4) / (x - 2)</code>의 값은?",
    "choices": [
      "0",
      "2",
      "4",
      "존재하지 않는다"
    ],
    "answer": 2,
    "okMsg": "분자 인수분해 (x-2)(x+2) → (x-2) 약분 → 2 + 2 = 4!",
    "explanationHtml": "<code>(x - 2)</code>를 약분하면 <code>lim<sub>x→2</sub> (x + 2) = 4</code>입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "무한대 극한 <code>lim<sub>x→∞</sub> (4x² + 3x) / (2x² - 1)</code>의 값은?",
    "choices": [
      "0",
      "2",
      "4",
      "∞"
    ],
    "answer": 1,
    "okMsg": "분자·분모 최고차항 차수가 같으면 계수비! 4/2 = 2!",
    "explanationHtml": "분자·분모를 <code>x²</code>으로 나누면 <code>(4 + 3/x)/(2 - 1/x²) → 4/2 = 2</code>입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "미분가능성과 연속성의 관계로 <strong>옳은 것</strong>은?",
    "choices": [
      "연속이면 반드시 미분가능하다",
      "미분가능하면 반드시 연속이다",
      "둘은 전혀 무관하다",
      "불연속이어도 미분가능할 수 있다"
    ],
    "answer": 1,
    "okMsg": "미분가능 ⇒ 연속 (참)! 반대로 연속이지만 뾰족점(|x|)은 미분 불가!",
    "explanationHtml": "<code>f(x) = |x|</code>는 <code>x = 0</code>에서 연속이지만 좌미분계수(-1)와 우미분계수(+1)가 달라 미분 불가능합니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "극한 <code>lim<sub>x→1</sub> (x² + ax + b) / (x - 1) = 5</code>가 성립할 때, 상수 <code>a, b</code>에 대해 <code>a - b</code>의 값은?",
    "choices": [
      "3",
      "5",
      "7",
      "9"
    ],
    "answer": 2,
    "okMsg": "분자(1)=0 → b=-a-1, 약분 후 a+2=5 → a=3, b=-4 → a-b=7!",
    "explanationHtml": "분모가 <code>0</code>으로 가므로 분자도 <code>1 + a + b = 0</code>(<code>b = -a - 1</code>)이어야 합니다. 인수분해해 약분하면 <code>lim<sub>x→1</sub>(x + a + 1) = a + 2 = 5</code>이므로 <code>a = 3, b = -4</code>, <code>a - b = 7</code>입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "미분가능한 함수 <code>f(x)</code>에서 <code>f'(2) = 4</code>일 때, <code>lim<sub>h→0</sub> [f(2 + 3h) - f(2 - h)] / h</code>의 값은?",
    "choices": [
      "8",
      "12",
      "16",
      "20"
    ],
    "answer": 2,
    "okMsg": "3f'(2) - (-1)f'(2) = 4f'(2) = 16!",
    "explanationHtml": "분자에 <code>f(2)</code>를 빼고 더하면 <code>3·[f(2+3h)-f(2)]/(3h) + [f(2-h)-f(2)]/(-h) → 3f'(2) + f'(2) = 4f'(2) = 16</code>입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "상수함수 <code>f(x) = 2026</code>의 도함수 <code>f'(x)</code>는?",
    "choices": [
      "2026",
      "1",
      "0",
      "2026x"
    ],
    "answer": 2,
    "okMsg": "상수는 변하지 않으므로 변화율(기울기) = 0!",
    "explanationHtml": "수평선의 기울기는 어디서나 <code>0</code>입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "거듭제곱 미분법으로 <code>(x⁵)'</code>을 구하면?",
    "choices": [
      "5x⁴",
      "5x⁵",
      "x⁴",
      "4x⁵"
    ],
    "answer": 0,
    "okMsg": "지수 5를 앞으로 내리고 지수에서 1 빼기: 5x⁴!",
    "explanationHtml": "<code>(x<sup>n</sup>)' = n·x<sup>n-1</sup></code>이므로 <code>5x<sup>4</sup></code>입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "다항함수 <code>f(x) = 3x³ - 4x² + 5x - 7</code>의 도함수 <code>f'(x)</code>는?",
    "choices": [
      "9x² - 8x + 5",
      "9x² - 4x + 5",
      "3x² - 8x + 5",
      "9x² - 8x - 7"
    ],
    "answer": 0,
    "okMsg": "항별로 미분: 9x² - 8x + 5 (상수 -7은 0)!",
    "explanationHtml": "<code>3(3x²) - 4(2x) + 5(1) - 0 = 9x² - 8x + 5</code>입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = √x = x<sup>1/2</sup></code>의 도함수 <code>f'(x)</code>는?",
    "choices": [
      "1 / √x",
      "1 / (2√x)",
      "2√x",
      "-1 / (2√x)"
    ],
    "answer": 1,
    "okMsg": "(1/2)x^(-1/2) = 1 / (2√x)!",
    "explanationHtml": "지수 <code>1/2</code>를 내리고 <code>1</code>을 빼면 <code>(1/2)x<sup>-1/2</sup> = 1/(2√x)</code>입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 1/x = x<sup>-1</sup></code>의 도함수 <code>f'(x)</code>는?",
    "choices": [
      "1 / x²",
      "-1 / x²",
      "ln x",
      "-1 / x"
    ],
    "answer": 1,
    "okMsg": "(-1)x^(-2) = -1/x²!",
    "explanationHtml": "음수 지수에도 거듭제곱 법칙이 그대로 적용되어 <code>(-1)x<sup>-2</sup> = -1/x²</code>입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "곡선 <code>y = x² - 3x + 2</code> 위의 점 <code>(2, 0)</code>에서의 접선의 기울기는?",
    "choices": [
      "0",
      "1",
      "2",
      "4"
    ],
    "answer": 1,
    "okMsg": "y' = 2x - 3 → x = 2 대입 시 4 - 3 = 1!",
    "explanationHtml": "<code>y' = 2x - 3</code>에 <code>x = 2</code>를 대입하면 접선의 기울기는 <code>1</code>입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "곡선 <code>y = x²</code> 위의 점 <code>(2, 4)</code>에서의 접선의 방정식은?",
    "choices": [
      "y = 4x - 4",
      "y = 4x + 4",
      "y = 2x",
      "y = 4x - 8"
    ],
    "answer": 0,
    "okMsg": "기울기 y'(2) = 4, 점 (2, 4) 통과 → y - 4 = 4(x - 2) → y = 4x - 4!",
    "explanationHtml": "<code>y - 4 = 4(x - 2)</code>를 정리하면 <code>y = 4x - 4</code>입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "물체의 위치가 <code>s(t) = t³ - 6t² + 9t</code>일 때 시각 <code>t = 2</code>에서의 순간속도 <code>v(2)</code>는?",
    "choices": [
      "-3",
      "0",
      "3",
      "6"
    ],
    "answer": 0,
    "okMsg": "v(t) = s'(t) = 3t² - 12t + 9 → v(2) = 12 - 24 + 9 = -3!",
    "explanationHtml": "위치를 시간으로 미분하면 속도입니다. <code>v(2) = 3(4) - 12(2) + 9 = -3</code>."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "원점 <code>(0, 0)</code>에서 곡선 <code>y = x² + 4</code>에 그은 접선 중 기울기가 양수인 접선의 기울기는?",
    "choices": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answer": 1,
    "okMsg": "접점 (t, t²+4)에서 (t²+4)/t = 2t → t² = 4 → t = 2 → 기울기 2t = 4!",
    "explanationHtml": "접점을 <code>(t, t² + 4)</code>라 하면 접선 기울기는 <code>2t</code>이고 원점을 지나므로 <code>(t² + 4)/t = 2t</code>에서 <code>t² = 4</code>입니다. 양수 기울기는 <code>t = 2</code>일 때 <code>2t = 4</code>입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "삼차함수 <code>f(x) = x³ - 3x² + a</code>가 <code>x = 0</code>에서 극댓값 <code>5</code>를 가질 때, 이 함수의 극솟값은?",
    "choices": [
      "-1",
      "1",
      "3",
      "5"
    ],
    "answer": 1,
    "okMsg": "f(0) = a = 5, f'(x) = 3x(x-2) = 0 → x = 2에서 극솟값 f(2) = 1!",
    "explanationHtml": "<code>f(0) = a = 5</code>입니다. 도함수 <code>f'(x) = 3x² - 6x = 3x(x - 2)</code>이므로 <code>x = 2</code>에서 극솟값 <code>f(2) = 8 - 12 + 5 = 1</code>을 갖습니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법 공식 <code>(f·g)'</code>으로 올바른 것은?",
    "choices": [
      "f'·g'",
      "f'·g + f·g'",
      "f'·g - f·g'",
      "(f'·g + f·g') / g²"
    ],
    "answer": 1,
    "okMsg": "앞 미분·뒤 그대로 + 앞 그대로·뒤 미분!",
    "explanationHtml": "곱의 미분법은 <code>f'g + fg'</code>입니다. 절대로 <code>f'·g'</code>이 아닙니다!"
  },
  {
    "source": "EP.27 하",
    "stemHtml": "몫의 미분법 공식 <code>(f / g)'</code>으로 올바른 것은?",
    "choices": [
      "f' / g'",
      "(f'g + fg') / g²",
      "(f'g - fg') / g²",
      "(fg' - f'g) / g²"
    ],
    "answer": 2,
    "okMsg": "분자: (위 미분·아래 그대로 - 위 그대로·아래 미분) / 아래 제곱!",
    "explanationHtml": "분자의 부호가 <strong>마이너스(-)</strong>이고, 앞 항이 <code>f'g</code>인 점에 주의하세요: <code>(f'g - fg')/g²</code>."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "<code>y = x·(x + 2)</code>를 곱의 미분법으로 미분하면?",
    "choices": [
      "2x + 2",
      "x + 2",
      "2x",
      "2x + 1"
    ],
    "answer": 0,
    "okMsg": "1·(x + 2) + x·1 = 2x + 2!",
    "explanationHtml": "전개한 <code>x² + 2x</code>를 미분해도 똑같이 <code>2x + 2</code>가 나옵니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "<code>f(2) = 3, f'(2) = 4, g(2) = 5, g'(2) = -1</code>일 때 <code>(f·g)'(2)</code>의 값은?",
    "choices": [
      "-4",
      "17",
      "23",
      "11"
    ],
    "answer": 1,
    "okMsg": "f'(2)g(2) + f(2)g'(2) = 4×5 + 3×(-1) = 20 - 3 = 17!",
    "explanationHtml": "<code>4 × 5 + 3 × (-1) = 17</code>입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "<code>f(2) = 3, f'(2) = 4, g(2) = 5, g'(2) = -1</code>일 때 <code>(f / g)'(2)</code>의 값은?",
    "choices": [
      "17/25",
      "23/25",
      "-4/25",
      "17/5"
    ],
    "answer": 1,
    "okMsg": "[4×5 - 3×(-1)] / 5² = (20 + 3) / 25 = 23/25!",
    "explanationHtml": "<code>[f'(2)g(2) - f(2)g'(2)] / [g(2)]² = (20 - (-3))/25 = 23/25</code>입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x² + 1)(2x - 3)</code>의 도함수 <code>f'(1)</code>을 구하면?",
    "choices": [
      "-2",
      "2",
      "4",
      "6"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 2x(2x-3) + (x²+1)(2) → f'(1) = 2(-1) + 2(2) = 2!",
    "explanationHtml": "<code>f'(1) = 2(1)(2 - 3) + (1 + 1)(2) = -2 + 4 = 2</code>입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "몫의 미분법으로 <code>y = x / (x + 1)</code>을 미분하면?",
    "choices": [
      "1 / (x + 1)²",
      "-1 / (x + 1)²",
      "(2x + 1) / (x + 1)²",
      "1 / (x + 1)"
    ],
    "answer": 0,
    "okMsg": "[1·(x+1) - x·1] / (x+1)² = 1 / (x + 1)²!",
    "explanationHtml": "분자가 <code>(x + 1) - x = 1</code>로 깔끔하게 정리되어 <code>1/(x + 1)²</code>입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "몫의 미분법으로 <code>y = 1 / (x² + 1)</code>을 미분하면?",
    "choices": [
      "2x / (x² + 1)²",
      "-2x / (x² + 1)²",
      "1 / (2x)",
      "-1 / (x² + 1)²"
    ],
    "answer": 1,
    "okMsg": "(1/g)' = -g' / g² = -2x / (x² + 1)²!",
    "explanationHtml": "분자가 상수 <code>1</code>이므로 <code>[0·(x²+1) - 1·(2x)]/(x²+1)² = -2x/(x²+1)²</code>입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "함수 <code>f(x) = (x - 1)(x - 2)(x - 3)(x - 4)</code>에 대해 <code>f'(1)</code>의 값은?",
    "choices": [
      "-6",
      "-4",
      "4",
      "6"
    ],
    "answer": 0,
    "okMsg": "(x-1)을 미분한 항만 남으므로 (1-2)(1-3)(1-4) = -6!",
    "explanationHtml": "곱의 미분법으로 전개하면 <code>(x - 1)</code>이 인수로 남은 항은 <code>x = 1</code>에서 모두 <code>0</code>이 됩니다. 살아남는 항은 <code>(1 - 2)(1 - 3)(1 - 4) = -6</code>입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "곡선 <code>y = x / (x² + 4)</code>에서 접선의 기울기가 <code>0</code>이 되는 모든 <code>x</code>값의 곱은?",
    "choices": [
      "-4",
      "-2",
      "2",
      "4"
    ],
    "answer": 0,
    "okMsg": "y' = (4 - x²) / (x² + 4)² = 0 → x = ±2 → 곱은 -4!",
    "explanationHtml": "몫의 미분법으로 <code>y' = [(x² + 4) - x(2x)] / (x² + 4)² = (4 - x²) / (x² + 4)²</code>입니다. 분자가 <code>0</code>인 <code>x = -2, 2</code>의 곱은 <code>-4</code>입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>(sin x)'</code>의 결과는?",
    "choices": [
      "cos x",
      "-cos x",
      "tan x",
      "sec² x"
    ],
    "answer": 0,
    "okMsg": "sin x 미분 = cos x!",
    "explanationHtml": "사인함수의 도함수는 <code>cos x</code>입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>(cos x)'</code>의 결과는?",
    "choices": [
      "sin x",
      "-sin x",
      "-cos x",
      "csc² x"
    ],
    "answer": 1,
    "okMsg": "코(c)로 시작하는 삼각함수 미분에는 마이너스(-)! (cos x)' = -sin x!",
    "explanationHtml": "<code>cos, cot, csc</code>처럼 <code>c</code>로 시작하는 삼각함수의 도함수는 모두 음수 부호가 붙습니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "자연지수함수 <code>(e<sup>x</sup>)'</code>의 결과는?",
    "choices": [
      "x·e^(x-1)",
      "e^x",
      "e^x · ln x",
      "1 / e^x"
    ],
    "answer": 1,
    "okMsg": "미분해도 자기 자신이 그대로 살아남는 유일한 불사조 함수 e^x!",
    "explanationHtml": "<code>(e<sup>x</sup>)' = e<sup>x</sup></code>입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "일반 지수함수 <code>(2<sup>x</sup>)'</code>의 결과는?",
    "choices": [
      "x·2^(x-1)",
      "2^x",
      "2^x · ln 2",
      "2^x / ln 2"
    ],
    "answer": 2,
    "okMsg": "(a^x)' = a^x · ln a! 밑이 e가 아니면 ln(밑)이 곱해집니다!",
    "explanationHtml": "<code>(a<sup>x</sup>)' = a<sup>x</sup> ln a</code>이므로 <code>2<sup>x</sup> ln 2</code>입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "자연로그함수 <code>(ln x)'</code>의 결과는? (단, <code>x &gt; 0</code>)",
    "choices": [
      "1 / x",
      "e^x",
      "ln x / x",
      "-1 / x²"
    ],
    "answer": 0,
    "okMsg": "(ln x)' = 1/x! 적분과 미분을 잇는 핵심 공식!",
    "explanationHtml": "<code>(ln x)' = 1/x</code>입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>(tan x)'</code>을 몫의 미분법으로 구한 결과는?",
    "choices": [
      "sec x",
      "sec² x",
      "csc² x",
      "cot² x"
    ],
    "answer": 1,
    "okMsg": "tan x = sin x / cos x → (cos²x + sin²x)/cos²x = 1/cos²x = sec²x!",
    "explanationHtml": "<code>(tan x)' = sec² x = 1 / cos² x</code>입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "곱의 미분법을 써서 <code>y = x·e<sup>x</sup></code>를 미분하면?",
    "choices": [
      "e^x",
      "(x + 1)e^x",
      "x·e^x",
      "2x·e^x"
    ],
    "answer": 1,
    "okMsg": "1·e^x + x·e^x = (x + 1)e^x!",
    "explanationHtml": "<code>(x)'e<sup>x</sup> + x(e<sup>x</sup>)' = e<sup>x</sup> + xe<sup>x</sup> = (x + 1)e<sup>x</sup></code>입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>y = x·ln x - x</code>를 미분하면?",
    "choices": [
      "ln x",
      "ln x + 1",
      "1/x",
      "ln x - 1"
    ],
    "answer": 0,
    "okMsg": "(1·ln x + x·1/x) - 1 = ln x + 1 - 1 = ln x!",
    "explanationHtml": "<code>ln x + 1 - 1 = ln x</code>이므로 <code>x ln x - x</code>는 <code>ln x</code>의 부정적분이기도 합니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "함수 <code>f(x) = (ln x) / x</code> (<code>x &gt; 0</code>)가 극댓값을 갖는 <code>x</code>와 그때의 극댓값은?",
    "choices": [
      "x = 1, 극댓값 0",
      "x = e, 극댓값 1/e",
      "x = e, 극댓값 e",
      "x = e², 극댓값 2/e²"
    ],
    "answer": 1,
    "okMsg": "f'(x) = (1 - ln x) / x² = 0 → x = e, f(e) = 1/e!",
    "explanationHtml": "몫의 미분법으로 <code>f'(x) = (1 - ln x) / x²</code>입니다. <code>x = e</code>를 기준으로 부호가 <code>+</code>에서 <code>-</code>로 바뀌므로 <code>x = e</code>에서 극댓값 <code>1/e</code>를 갖습니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "함수 <code>y = e<sup>x</sup>(sin x + cos x)</code>의 도함수 <code>y'</code>을 가장 간단히 나타낸 것은?",
    "choices": [
      "2e^x sin x",
      "2e^x cos x",
      "e^x (cos x - sin x)",
      "2e^x (sin x + cos x)"
    ],
    "answer": 1,
    "okMsg": "e^x(sin x + cos x) + e^x(cos x - sin x) = 2e^x cos x!",
    "explanationHtml": "곱의 미분법을 적용하면 <code>y' = e<sup>x</sup>(sin x + cos x) + e<sup>x</sup>(cos x - sin x) = 2e<sup>x</sup> cos x</code>입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "합성함수 <code>y = f(g(x))</code>의 미분 공식(연쇄법칙)은?",
    "choices": [
      "f'(g'(x))",
      "f'(g(x)) · g'(x)",
      "f'(x) · g'(x)",
      "f'(g(x)) + g'(x)"
    ],
    "answer": 1,
    "okMsg": "겉미분 × 속미분! 바깥 껍질 먼저 미분하고 안쪽 알맹이 미분을 곱한다!",
    "explanationHtml": "<code>[f(g(x))]' = f'(g(x)) · g'(x)</code>입니다. 딥러닝 역전파의 핵심 원리이기도 합니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "<code>y = (3x + 2)<sup>4</sup></code>를 미분하면?",
    "choices": [
      "4(3x + 2)³",
      "12(3x + 2)³",
      "3(3x + 2)³",
      "4(3x)³"
    ],
    "answer": 1,
    "okMsg": "겉미분 4(3x+2)³ × 속미분 3 = 12(3x + 2)³!",
    "explanationHtml": "괄호 안 <code>3x + 2</code>의 속미분 <code>3</code>을 반드시 곱해야 합니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "<code>y = sin(5x)</code>를 미분하면?",
    "choices": [
      "cos(5x)",
      "5 cos(5x)",
      "-5 cos(5x)",
      "5 sin(5x)"
    ],
    "answer": 1,
    "okMsg": "겉미분 cos(5x) × 속미분 5 = 5 cos(5x)!",
    "explanationHtml": "<code>(sin u)'·u' = cos(5x)·5 = 5 cos(5x)</code>입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "<code>y = e<sup>2x+1</sup></code>를 미분하면?",
    "choices": [
      "e^(2x+1)",
      "2e^(2x+1)",
      "(2x+1)e^(2x)",
      "2e^(2x)"
    ],
    "answer": 1,
    "okMsg": "겉미분 e^(2x+1) × 속미분 2 = 2e^(2x+1)!",
    "explanationHtml": "지수 자리 <code>2x + 1</code>의 속미분 <code>2</code>가 앞으로 나옵니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "라이프니츠 표기법에서 <code>dy/du = 3</code>, <code>du/dx = 5</code>일 때 <code>dy/dx</code>의 값은?",
    "choices": [
      "8",
      "15",
      "3/5",
      "5/3"
    ],
    "answer": 1,
    "okMsg": "연쇄법칙: (dy/du)·(du/dx) = 3 × 5 = 15!",
    "explanationHtml": "톱니바퀴 기어비처럼 변화율을 곱하면 <code>dy/dx = 3 × 5 = 15</code>입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>y = ln(x² + 1)</code>를 미분하면?",
    "choices": [
      "1 / (x² + 1)",
      "2x / (x² + 1)",
      "2 / (x² + 1)",
      "x / (x² + 1)"
    ],
    "answer": 1,
    "okMsg": "[ln f(x)]' = f'(x) / f(x) = 2x / (x² + 1)!",
    "explanationHtml": "겉미분 <code>1/(x² + 1)</code>에 속미분 <code>2x</code>를 곱해 <code>2x/(x² + 1)</code>입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>y = √(x² + 3)</code>를 미분하면?",
    "choices": [
      "1 / [2√(x² + 3)]",
      "x / √(x² + 3)",
      "2x / √(x² + 3)",
      "x / [2√(x² + 3)]"
    ],
    "answer": 1,
    "okMsg": "1/[2√(x²+3)] × 2x → 2가 약분되어 x / √(x² + 3)!",
    "explanationHtml": "겉미분 <code>1/[2√(x²+3)]</code> × 속미분 <code>2x</code> = <code>x/√(x² + 3)</code>입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>y = e<sup>-x²</sup></code>를 미분하면?",
    "choices": [
      "-2x·e^(-x²)",
      "2x·e^(-x²)",
      "-e^(-x²)",
      "-x²·e^(-x²-1)"
    ],
    "answer": 0,
    "okMsg": "겉미분 e^(-x²) × 속미분 (-2x) = -2x·e^(-x²)!",
    "explanationHtml": "정규분포 종 모양 곡선의 도함수 형태입니다. 속미분 <code>(-x²)' = -2x</code>를 곱합니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "시그모이드 함수 <code>σ(x) = 1 / (1 + e<sup>-x</sup>)</code>의 도함수 <code>σ'(x)</code>를 간단히 나타내면?",
    "choices": [
      "σ(x)[1 - σ(x)]",
      "1 - σ(x)",
      "σ(x)²",
      "-σ(x)[1 - σ(x)]"
    ],
    "answer": 0,
    "okMsg": "머신러닝 필수 공식: σ'(x) = σ(x)(1 - σ(x))!",
    "explanationHtml": "<code>(1 + e<sup>-x</sup>)<sup>-1</sup></code>을 연쇄법칙으로 미분하면 <code>e<sup>-x</sup>/(1 + e<sup>-x</sup>)² = σ(x)(1 - σ(x))</code>입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "<code>f(2) = 3, f'(2) = 5, g(3) = 4, g'(3) = -2</code>일 때, 합성함수 <code>h(x) = g(f(2x))</code>의 <code>h'(1)</code> 값은?",
    "choices": [
      "-20",
      "-10",
      "10",
      "20"
    ],
    "answer": 0,
    "okMsg": "h'(1) = g'(f(2)) · f'(2) · 2 = (-2) × 5 × 2 = -20!",
    "explanationHtml": "연쇄법칙을 두 번 적용하면 <code>h'(x) = g'(f(2x)) · f'(2x) · 2</code>입니다. <code>x = 1</code>을 대입하면 <code>g'(3) · f'(2) · 2 = (-2)(5)(2) = -20</code>입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "밑과 지수에 모두 변수 <code>x</code>가 있는 함수 <code>y = x<sup>x</sup></code> (<code>x &gt; 0</code>)를 미분할 때 쓰는 기법은?",
    "choices": [
      "거듭제곱 법칙만 적용",
      "지수함수 공식만 적용",
      "양변에 자연로그(ln)를 취하는 로그미분법",
      "부분분수 분해"
    ],
    "answer": 2,
    "okMsg": "밑과 지수 모두 변수면 양변에 ln을 씌워 지수를 앞으로 내리는 로그미분법!",
    "explanationHtml": "<code>ln y = x ln x</code>로 바꾼 뒤 양변을 <code>x</code>로 미분하면 <code>y'/y = ln x + 1</code> → <code>y' = x<sup>x</sup>(ln x + 1)</code>입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 미분법에서 <code>y²</code>을 <code>x</code>에 대해 미분한 결과는?",
    "choices": [
      "2y",
      "2y · (dy/dx)",
      "2x",
      "y² · (dy/dx)"
    ],
    "answer": 1,
    "okMsg": "y는 x의 함수이므로 겉미분 2y 뒤에 속미분 dy/dx를 반드시 붙입니다!",
    "explanationHtml": "연쇄법칙에 의해 <code>d(y²)/dx = 2y·(dy/dx)</code>입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "원 <code>x² + y² = 25</code>에서 음함수 미분법으로 구한 <code>dy/dx</code>는?",
    "choices": [
      "x / y",
      "-x / y",
      "y / x",
      "-y / x"
    ],
    "answer": 1,
    "okMsg": "2x + 2y(dy/dx) = 0 → dy/dx = -x / y!",
    "explanationHtml": "양변을 <code>x</code>로 미분하면 <code>2x + 2y·y' = 0</code>이므로 <code>y' = -x/y</code>입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "<code>ln y</code>를 <code>x</code>에 대해 미분한 결과는?",
    "choices": [
      "1 / y",
      "(1 / y) · (dy/dx)",
      "1 / x",
      "y · (dy/dx)"
    ],
    "answer": 1,
    "okMsg": "겉미분 1/y × 속미분 dy/dx!",
    "explanationHtml": "로그미분법의 출발점: <code>d(ln y)/dx = y' / y</code>입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "<code>y = (x + 1)²(x + 2)³</code>처럼 곱과 거듭제곱이 복잡한 식에 로그미분법을 쓰는 이유는?",
    "choices": [
      "곱셈과 거듭제곱이 로그 안에서 덧셈과 상수배로 단순해지기 때문",
      "답이 항상 상수가 되기 때문",
      "음수 영역에서만 미분 가능하기 때문",
      "분모가 0이 되기 때문"
    ],
    "answer": 0,
    "okMsg": "로그는 곱셈→덧셈, 거듭제곱→앞 계수로 뜯어주므로 미분이 아주 쉬워집니다!",
    "explanationHtml": "<code>ln y = 2 ln(x+1) + 3 ln(x+2)</code>로 바뀌어 분수 덧셈만으로 미분할 수 있습니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "<code>y = x<sup>x</sup></code> (<code>x &gt; 0</code>)의 도함수 <code>y'</code>은?",
    "choices": [
      "x·x^(x-1)",
      "x^x · ln x",
      "x^x · (ln x + 1)",
      "x^x / x"
    ],
    "answer": 2,
    "okMsg": "ln y = x ln x → y'/y = ln x + 1 → y' = x^x(ln x + 1)!",
    "explanationHtml": "곱의 미분법으로 <code>(x ln x)' = 1·ln x + x·(1/x) = ln x + 1</code>이고 양변에 <code>y = x<sup>x</sup></code>를 곱합니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "원 <code>x² + y² = 25</code> 위의 점 <code>(3, 4)</code>에서의 접선의 기울기는?",
    "choices": [
      "3/4",
      "-3/4",
      "4/3",
      "-4/3"
    ],
    "answer": 1,
    "okMsg": "dy/dx = -x/y = -3/4!",
    "explanationHtml": "음함수 미분 결과 <code>-x/y</code>에 <code>(3, 4)</code>를 대입하면 <code>-3/4</code>입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "타원 <code>x²/4 + y²/9 = 1</code>에서 음함수 미분법으로 구한 <code>dy/dx</code>는?",
    "choices": [
      "-9x / (4y)",
      "-4x / (9y)",
      "9x / (4y)",
      "-x / y"
    ],
    "answer": 0,
    "okMsg": "x/2 + (2y/9)y' = 0 → y' = -(x/2)·(9/2y) = -9x / (4y)!",
    "explanationHtml": "<code>(2x)/4 + (2y/9)·y' = 0</code>을 정리하면 <code>y' = -9x/(4y)</code>입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "음함수 곡선 <code>x³ + y³ = 3xy</code> 위의 점 <code>(3/2, 3/2)</code>에서의 접선의 기울기 <code>dy/dx</code>는?",
    "choices": [
      "-2",
      "-1",
      "0",
      "1"
    ],
    "answer": 1,
    "okMsg": "dy/dx = (y - x²) / (y² - x)에 (3/2, 3/2) 대입 → (-3/4)/(3/4) = -1!",
    "explanationHtml": "양변을 <code>x</code>로 미분하면 <code>3x² + 3y² y' = 3y + 3x y'</code> → <code>y' = (y - x²) / (y² - x)</code>입니다. <code>(3/2, 3/2)</code>를 대입하면 <code>(-3/4)/(3/4) = -1</code>입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "증가함수 <code>f(x) = x³ + 2x + 1</code>의 역함수를 <code>g(x)</code>라 할 때, <code>g'(4)</code>의 값은?",
    "choices": [
      "1/5",
      "1/4",
      "1/3",
      "5"
    ],
    "answer": 0,
    "okMsg": "f(1) = 4이고 f'(1) = 5이므로 g'(4) = 1 / f'(1) = 1/5!",
    "explanationHtml": "<code>f(1) = 1 + 2 + 1 = 4</code>이므로 <code>g(4) = 1</code>입니다. 역함수 미분법으로 <code>g'(4) = 1 / f'(1) = 1 / (3·1² + 2) = 1/5</code>입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "부정적분 <code>∫ 3x² dx</code>의 결과는? (단, <code>C</code>는 적분상수)",
    "choices": [
      "x³ + C",
      "6x + C",
      "3x³ + C",
      "x² + C"
    ],
    "answer": 0,
    "okMsg": "미분해서 3x²이 되는 원시함수: x³ + C!",
    "explanationHtml": "지수에 1을 더하고 그 수로 나누면 <code>3·(x³/3) + C = x³ + C</code>입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "부정적분 <code>∫ (4x³ - 2x + 5) dx</code>의 결과는?",
    "choices": [
      "x⁴ - x² + 5x + C",
      "12x² - 2 + C",
      "4x⁴ - 2x² + 5x + C",
      "x⁴ - 2x² + 5 + C"
    ],
    "answer": 0,
    "okMsg": "항별 적분: x⁴ - x² + 5x + C!",
    "explanationHtml": "미분해서 검산하면 <code>4x³ - 2x + 5</code>가 정확히 복원됩니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "부정적분 <code>∫ (1/x) dx</code>의 결과는?",
    "choices": [
      "x⁰ / 0 + C",
      "ln |x| + C",
      "-1/x² + C",
      "e^x + C"
    ],
    "answer": 1,
    "okMsg": "x⁻¹만 거듭제곱 적분 공식 예외! 정답은 ln |x| + C!",
    "explanationHtml": "<code>n = -1</code>일 때는 분모가 0이 되므로 별도로 <code>ln |x| + C</code>를 사용합니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "부정적분 <code>∫ e<sup>x</sup> dx</code>와 <code>∫ cos x dx</code>의 결과로 바르게 짝지은 것은?",
    "choices": [
      "e^x + C, sin x + C",
      "e^x + C, -sin x + C",
      "x·e^x + C, sin x + C",
      "e^(x+1) + C, -sin x + C"
    ],
    "answer": 0,
    "okMsg": "e^x 적분 = e^x + C, cos x 적분 = sin x + C!",
    "explanationHtml": "<code>(sin x)' = cos x</code>이므로 <code>∫ cos x dx = sin x + C</code>입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2</sup> 3x² dx</code>의 값은?",
    "choices": [
      "4",
      "6",
      "8",
      "12"
    ],
    "answer": 2,
    "okMsg": "[x³]₀² = 2³ - 0³ = 8!",
    "explanationHtml": "미적분학 기본정리: <code>F(2) - F(0) = 8 - 0 = 8</code>입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>1</sub><sup>3</sup> (2x + 1) dx</code>의 값은?",
    "choices": [
      "8",
      "10",
      "12",
      "14"
    ],
    "answer": 1,
    "okMsg": "[x² + x]₁³ = (9 + 3) - (1 + 1) = 12 - 2 = 10!",
    "explanationHtml": "<code>F(3) - F(1) = 12 - 2 = 10</code>입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2π</sup> sin x dx</code>의 값은?",
    "choices": [
      "0",
      "2",
      "4",
      "-2"
    ],
    "answer": 0,
    "okMsg": "위쪽 봉우리(+2)와 아래쪽 골짜기(-2)가 상쇄되어 부호 있는 넓이 합 = 0!",
    "explanationHtml": "<code>[-cos x]<sub>0</sub><sup>2π</sup> = (-1) - (-1) = 0</code>입니다. 정적분은 x축 아래를 음수로 계산합니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분으로 정의된 함수 <code>d/dx ∫<sub>1</sub><sup>x</sup> (t² + 3t) dt</code>의 결과는?",
    "choices": [
      "x² + 3x",
      "2x + 3",
      "x² + 3x - 4",
      "t² + 3t"
    ],
    "answer": 0,
    "okMsg": "미적분학 기본정리: 적분 후 미분하면 피적분함수의 t가 x로 바뀌어 그대로 복원!",
    "explanationHtml": "아래끝이 상수이고 위끝이 <code>x</code>이면 미분과 적분이 상쇄되어 <code>x² + 3x</code>가 됩니다."
  },
  {
    "source": "EP.31 상",
    "stemHtml": "연속함수 <code>f(x)</code>가 모든 실수 <code>x</code>에 대해 <code>∫<sub>1</sub><sup>x</sup> f(t) dt = x³ - 2x² + ax</code>를 만족할 때, <code>a + f(2)</code>의 값은?",
    "choices": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": 2,
    "okMsg": "x=1 대입 → a=1, 미분 → f(x)=3x²-4x+1 → f(2)=5 → a+f(2)=6!",
    "explanationHtml": "위끝·아래끝을 같게 <code>x = 1</code>을 대입하면 <code>0 = 1 - 2 + a</code>에서 <code>a = 1</code>입니다. 양변을 미분하면 <code>f(x) = 3x² - 4x + 1</code>이므로 <code>f(2) = 5</code>, 합은 <code>6</code>입니다."
  },
  {
    "source": "EP.31 상",
    "stemHtml": "포물선 <code>y = x² - 2x</code>와 <code>x</code>축으로 둘러싸인 도형의 넓이는?",
    "choices": [
      "2/3",
      "4/3",
      "2",
      "8/3"
    ],
    "answer": 1,
    "okMsg": "구간 [0, 2]에서 y ≤ 0이므로 ∫₀² (2x - x²) dx = 4 - 8/3 = 4/3!",
    "explanationHtml": "<code>x</code>축과의 교점은 <code>x = 0, 2</code>이고 구간 내에서 <code>y ≤ 0</code>이므로 넓이는 <code>∫<sub>0</sub><sup>2</sup> (2x - x²) dx = [x² - x³/3]<sub>0</sub><sup>2</sup> = 4/3</code>입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "치환적분법은 어떤 미분 법칙을 거꾸로 되돌리는 기법인가?",
    "choices": [
      "곱의 미분법",
      "몫의 미분법",
      "합성함수 미분법(연쇄법칙)",
      "로그미분법"
    ],
    "answer": 2,
    "okMsg": "치환적분 = 연쇄법칙의 역연산! (부분적분 = 곱의 미분법 역연산)",
    "explanationHtml": "<code>∫ f(g(x))g'(x) dx = ∫ f(u) du</code>로 합성함수 미분을 거꾸로 되감습니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "<code>∫ 2x(x² + 1)<sup>3</sup> dx</code>에서 <code>u = x² + 1</code>로 치환한 결과는?",
    "choices": [
      "(x² + 1)⁴ / 4 + C",
      "(x² + 1)⁴ + C",
      "2(x² + 1)⁴ + C",
      "(x² + 1)³ / 3 + C"
    ],
    "answer": 0,
    "okMsg": "du = 2x dx → ∫ u³ du = u⁴/4 + C!",
    "explanationHtml": "<code>2x dx = du</code>로 통째로 흡수되어 <code>u<sup>4</sup>/4 + C = (x² + 1)<sup>4</sup>/4 + C</code>입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "<code>∫ e<sup>3x</sup> dx</code>의 결과는?",
    "choices": [
      "e^(3x) + C",
      "3e^(3x) + C",
      "(1/3)e^(3x) + C",
      "(1/3)e^(3x+1) + C"
    ],
    "answer": 2,
    "okMsg": "속미분 3의 역수 1/3이 앞으로! (1/3)e^(3x) + C!",
    "explanationHtml": "<code>u = 3x</code>, <code>dx = du/3</code>이므로 <code>(1/3)e<sup>3x</sup> + C</code>입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "<code>∫ cos(4x) dx</code>의 결과는?",
    "choices": [
      "4 sin(4x) + C",
      "(1/4) sin(4x) + C",
      "-(1/4) sin(4x) + C",
      "sin(4x) + C"
    ],
    "answer": 1,
    "okMsg": "u = 4x 치환 → (1/4) sin(4x) + C!",
    "explanationHtml": "미분해 보면 <code>(1/4)·cos(4x)·4 = cos(4x)</code>로 정확히 맞습니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분에서 치환적분을 할 때 가장 흔한 실수를 막는 철칙은?",
    "choices": [
      "적분 구간 [a, b]도 새 변수 u의 구간 [g(a), g(b)]로 함께 바꾼다",
      "적분 구간은 절대 바꾸지 않는다",
      "du 대신 dx를 그대로 둔다",
      "적분상수 C를 더한다"
    ],
    "answer": 0,
    "okMsg": "변수 x가 u로 바뀌면 위끝·아래끝 구간도 반드시 u의 값으로 바꿔야 합니다!",
    "explanationHtml": "구간을 <code>u</code>로 변환하면 마지막에 다시 <code>x</code>로 되돌릴 필요 없이 바로 대입할 수 있습니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "분모의 미분이 분자에 있는 <code>∫ (2x) / (x² + 5) dx</code>의 결과는?",
    "choices": [
      "ln(x² + 5) + C",
      "2 ln(x² + 5) + C",
      "1 / (x² + 5)² + C",
      "x² + 5 + C"
    ],
    "answer": 0,
    "okMsg": "∫ [f'(x)/f(x)] dx = ln |f(x)| + C!",
    "explanationHtml": "<code>u = x² + 5</code>이면 <code>du = 2x dx</code>이므로 <code>∫ (1/u) du = ln(x² + 5) + C</code>입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "<code>∫ tan x dx = ∫ (sin x / cos x) dx</code>를 치환적분한 결과는?",
    "choices": [
      "ln |cos x| + C",
      "-ln |cos x| + C",
      "sec² x + C",
      "ln |sin x| + C"
    ],
    "answer": 1,
    "okMsg": "u = cos x → du = -sin x dx → -∫ (1/u) du = -ln |cos x| + C!",
    "explanationHtml": "<code>cos x</code>의 미분에 마이너스가 붙으므로 <code>-ln |cos x| + C</code> (= <code>ln |sec x| + C</code>)입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 2x·e<sup>x²</sup> dx</code>를 <code>u = x²</code>로 치환해 계산한 값은?",
    "choices": [
      "e",
      "e - 1",
      "2e - 2",
      "e² - 1"
    ],
    "answer": 1,
    "okMsg": "x=0→u=0, x=1→u=1! ∫₀¹ e^u du = e¹ - e⁰ = e - 1!",
    "explanationHtml": "구간이 <code>0 → 1</code>로 바뀌며 <code>[e<sup>u</sup>]<sub>0</sub><sup>1</sup> = e - 1</code>입니다."
  },
  {
    "source": "EP.32 상",
    "stemHtml": "정적분 <code>∫<sub>1</sub><sup>e</sup> (ln x) / x dx</code>의 값은?",
    "choices": [
      "1/4",
      "1/2",
      "1",
      "e/2"
    ],
    "answer": 1,
    "okMsg": "u = ln x로 치환하면 ∫₀¹ u du = [u²/2]₀¹ = 1/2!",
    "explanationHtml": "<code>u = ln x</code>로 치환하면 <code>du = (1/x) dx</code>, 구간은 <code>0 → 1</code>로 바뀝니다. 따라서 <code>∫<sub>0</sub><sup>1</sup> u du = 1/2</code>입니다."
  },
  {
    "source": "EP.32 상",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>π/2</sup> sin³ x · cos x dx</code>의 값은?",
    "choices": [
      "1/4",
      "1/3",
      "1/2",
      "1"
    ],
    "answer": 0,
    "okMsg": "u = sin x로 치환하면 ∫₀¹ u³ du = [u⁴/4]₀¹ = 1/4!",
    "explanationHtml": "<code>u = sin x</code>로 두면 <code>du = cos x dx</code>, 구간은 <code>0 → 1</code>입니다. 따라서 <code>∫<sub>0</sub><sup>1</sup> u³ du = [u⁴/4]<sub>0</sub><sup>1</sup> = 1/4</code>입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "부분적분법 공식 <code>∫ u dv</code>로 올바른 것은?",
    "choices": [
      "u·v + ∫ v du",
      "u·v - ∫ v du",
      "u'·v - ∫ u·v' dx",
      "u·v / ∫ v du"
    ],
    "answer": 1,
    "okMsg": "그적 - ∫ 미적! u·v - ∫ v du!",
    "explanationHtml": "곱의 미분법 <code>(uv)' = u'v + uv'</code>의 양변을 적분해 이항하면 <code>∫ u dv = uv - ∫ v du</code>입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "부분적분에서 미분할 함수 <code>u</code>를 고르는 우선순위 기억법은?",
    "choices": [
      "지삼다로",
      "로다삼지 (로그·다항·삼각·지수)",
      "다로삼지",
      "삼지다로"
    ],
    "answer": 1,
    "okMsg": "로(로그) > 다(다항) > 삼(삼각) > 지(지수) 순으로 u(미분 쪽)에 배치!",
    "explanationHtml": "로그·다항함수는 미분할수록 단순해지고, 삼각·지수함수는 적분해도 형태가 유지되므로 <strong>로다삼지</strong> 순서를 씁니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "<code>∫ x·e<sup>x</sup> dx</code>를 부분적분할 때 <code>u</code>와 <code>dv</code>로 가장 알맞은 선택은?",
    "choices": [
      "u = e^x, dv = x dx",
      "u = x, dv = e^x dx",
      "u = x·e^x, dv = dx",
      "u = 1, dv = x·e^x dx"
    ],
    "answer": 1,
    "okMsg": "다항(x)이 지수(e^x)보다 앞! u = x(미분하면 1), dv = e^x dx!",
    "explanationHtml": "<code>u = x</code>로 잡으면 <code>du = dx</code>로 차수가 사라집니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "부분적분으로 <code>∫ x·e<sup>x</sup> dx</code>를 계산한 결과는?",
    "choices": [
      "x·e^x + e^x + C",
      "x·e^x - e^x + C",
      "e^x + C",
      "(x²/2)·e^x + C"
    ],
    "answer": 1,
    "okMsg": "x·e^x - ∫ e^x dx = (x - 1)e^x + C!",
    "explanationHtml": "<code>uv - ∫ v du = xe<sup>x</sup> - ∫ e<sup>x</sup> dx = xe<sup>x</sup> - e<sup>x</sup> + C</code>입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "부분적분으로 <code>∫ ln x dx</code>를 계산한 결과는?",
    "choices": [
      "1/x + C",
      "x ln x + x + C",
      "x ln x - x + C",
      "x ln x + C"
    ],
    "answer": 2,
    "okMsg": "1·ln x로 보고 u = ln x, dv = 1 dx → x ln x - ∫ 1 dx = x ln x - x + C!",
    "explanationHtml": "숨어 있는 <code>1</code>을 <code>dv</code>로 두면 <code>x ln x - ∫ x·(1/x) dx = x ln x - x + C</code>입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "<code>∫ x·cos x dx</code>를 부분적분으로 계산하면?",
    "choices": [
      "x sin x + cos x + C",
      "x sin x - cos x + C",
      "-x sin x + cos x + C",
      "x cos x + sin x + C"
    ],
    "answer": 0,
    "okMsg": "u = x, dv = cos x dx → x sin x - ∫ sin x dx = x sin x + cos x + C!",
    "explanationHtml": "<code>-∫ sin x dx = -(-cos x) = +cos x</code> 부호에 주의하세요!"
  },
  {
    "source": "EP.33 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> x·e<sup>x</sup> dx</code>의 값은?",
    "choices": [
      "0",
      "1",
      "e",
      "e - 1"
    ],
    "answer": 1,
    "okMsg": "[(x - 1)e^x]₀¹ = 0 - (-1)·1 = 1!",
    "explanationHtml": "<code>(1 - 1)e<sup>1</sup> - (0 - 1)e<sup>0</sup> = 0 - (-1) = 1</code>입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "정적분 <code>∫<sub>1</sub><sup>e</sup> ln x dx</code>의 값은?",
    "choices": [
      "0",
      "1",
      "e",
      "e - 1"
    ],
    "answer": 1,
    "okMsg": "[x ln x - x]₁ᵉ = (e·1 - e) - (1·0 - 1) = 0 - (-1) = 1!",
    "explanationHtml": "<code>(e - e) - (0 - 1) = 1</code>로 놀랍게도 딱 <code>1</code>이 나옵니다!"
  },
  {
    "source": "EP.33 상",
    "stemHtml": "부분적분을 두 번 적용해 구한 부정적분 <code>∫ e<sup>x</sup> sin x dx</code>의 결과는? (단, <code>C</code>는 적분상수)",
    "choices": [
      "(1/2)e^x(sin x - cos x) + C",
      "(1/2)e^x(sin x + cos x) + C",
      "e^x(sin x - cos x) + C",
      "(1/2)e^x(cos x - sin x) + C"
    ],
    "answer": 0,
    "okMsg": "2I = e^x(sin x - cos x)이므로 I = (1/2)e^x(sin x - cos x) + C!",
    "explanationHtml": "부분적분을 두 번 수행하면 <code>I = e<sup>x</sup> sin x - e<sup>x</sup> cos x - I</code>가 되어 <code>2I = e<sup>x</sup>(sin x - cos x)</code>, 즉 <code>I = (1/2)e<sup>x</sup>(sin x - cos x) + C</code>입니다."
  },
  {
    "source": "EP.33 상",
    "stemHtml": "정적분 <code>∫<sub>1</sub><sup>e</sup> x · ln x dx</code>의 값은?",
    "choices": [
      "(e² - 1) / 4",
      "(e² + 1) / 4",
      "e² / 2",
      "(e² + 1) / 2"
    ],
    "answer": 1,
    "okMsg": "[(x²/2) ln x]₁ᵉ - ∫₁ᵉ (x/2) dx = e²/2 - (e²/4 - 1/4) = (e² + 1)/4!",
    "explanationHtml": "<code>u = ln x, dv = x dx</code>로 부분적분하면 <code>[(x²/2) ln x]<sub>1</sub><sup>e</sup> - [x²/4]<sub>1</sub><sup>e</sup> = e²/2 - (e²/4 - 1/4) = (e² + 1)/4</code>입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "피적분함수에 <code>√(a² - x²)</code> 꼴이 들어 있을 때 사용하는 표준 삼각치환은?",
    "choices": [
      "x = a sin θ",
      "x = a tan θ",
      "x = a sec θ",
      "x = a cos² θ"
    ],
    "answer": 0,
    "okMsg": "1 - sin²θ = cos²θ로 루트를 벗기기 위해 x = a sin θ!",
    "explanationHtml": "<code>a² - a²sin²θ = a²cos²θ</code>가 되어 제곱근이 깔끔하게 벗겨집니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "피적분함수에 <code>a² + x²</code> 또는 <code>√(a² + x²)</code> 꼴이 들어 있을 때 사용하는 표준 삼각치환은?",
    "choices": [
      "x = a sin θ",
      "x = a tan θ",
      "x = a sec θ",
      "x = a cot θ"
    ],
    "answer": 1,
    "okMsg": "1 + tan²θ = sec²θ를 이용하기 위해 x = a tan θ!",
    "explanationHtml": "<code>a² + a²tan²θ = a²sec²θ</code>가 되어 분모와 루트가 정리됩니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "표준 적분 공식 <code>∫ 1 / (1 + x²) dx</code>의 결과는?",
    "choices": [
      "ln(1 + x²) + C",
      "arcsin x + C",
      "arctan x + C",
      "sec x + C"
    ],
    "answer": 2,
    "okMsg": "(arctan x)' = 1 / (1 + x²)이므로 적분 결과는 arctan x + C!",
    "explanationHtml": "<code>x = tan θ</code>로 치환하면 <code>∫ (sec²θ / sec²θ) dθ = θ + C = arctan x + C</code>입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "표준 적분 공식 <code>∫ 1 / √(1 - x²) dx</code>의 결과는?",
    "choices": [
      "arcsin x + C",
      "arctan x + C",
      "ln |1 - x²| + C",
      "√(1 - x²) + C"
    ],
    "answer": 0,
    "okMsg": "(arcsin x)' = 1 / √(1 - x²) → 적분 결과는 arcsin x + C!",
    "explanationHtml": "<code>x = sin θ</code>로 치환하면 <code>∫ (cos θ / cos θ) dθ = θ + C = arcsin x + C</code>입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "유리함수 적분에서 분자의 차수가 분모의 차수보다 크거나 같을 때 가장 먼저 해야 할 일은?",
    "choices": [
      "바로 로그로 적분한다",
      "다항식 나눗셈으로 (몫 + 진분수) 꼴로 낮춘다",
      "삼각치환을 한다",
      "분모를 0으로 둔다"
    ],
    "answer": 1,
    "okMsg": "가분수 유리식은 먼저 다항식 나눗셈으로 분자 차수를 분모보다 낮춰야 합니다!",
    "explanationHtml": "예: <code>(x² + 1)/(x + 1) = x - 1 + 2/(x + 1)</code>로 나눈 뒤 항별로 적분합니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 1 / (1 + x²) dx</code>의 값은?",
    "choices": [
      "π/6",
      "π/4",
      "π/2",
      "π"
    ],
    "answer": 1,
    "okMsg": "[arctan x]₀¹ = arctan(1) - arctan(0) = π/4 - 0 = π/4!",
    "explanationHtml": "<code>arctan(1) = π/4</code>이므로 값은 <code>π/4</code>입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "반지름이 <code>2</code>인 사분원의 넓이 <code>∫<sub>0</sub><sup>2</sup> √(4 - x²) dx</code>의 값은?",
    "choices": [
      "π/2",
      "π",
      "2π",
      "4π"
    ],
    "answer": 1,
    "okMsg": "반지름 2인 원의 넓이 4π의 1/4 = π!",
    "explanationHtml": "삼각치환 <code>x = 2 sin θ</code>로 풀어도, 기하학적 사분원 넓이 <code>(1/4)·π·2² = π</code>로 구해도 같습니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "유리함수 <code>∫ 1 / [x(x + 1)] dx</code>의 적분 결과는?",
    "choices": [
      "ln |x / (x + 1)| + C",
      "ln |(x + 1) / x| + C",
      "ln |x(x + 1)| + C",
      "arctan x + C"
    ],
    "answer": 0,
    "okMsg": "∫ (1/x - 1/(x+1)) dx = ln|x| - ln|x+1| + C = ln|x/(x+1)| + C!",
    "explanationHtml": "로그의 뺄셈 성질로 합치면 <code>ln |x / (x + 1)| + C</code>입니다."
  },
  {
    "source": "EP.34 상",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2</sup> 1 / (4 + x²) dx</code>의 값은?",
    "choices": [
      "π / 16",
      "π / 8",
      "π / 4",
      "π / 2"
    ],
    "answer": 1,
    "okMsg": "[(1/2) arctan(x/2)]₀² = (1/2)(π/4) = π/8!",
    "explanationHtml": "<code>x = 2 tan θ</code>로 치환(또는 공식 <code>(1/a) arctan(x/a)</code> 적용)하면 <code>[(1/2) arctan(x/2)]<sub>0</sub><sup>2</sup> = (1/2)(π/4) = π/8</code>입니다."
  },
  {
    "source": "EP.34 상",
    "stemHtml": "정적분 <code>∫<sub>2</sub><sup>3</sup> 2 / (x² - 1) dx</code>의 값은?",
    "choices": [
      "ln(4/3)",
      "ln(3/2)",
      "ln 2",
      "ln 3"
    ],
    "answer": 1,
    "okMsg": "부분분수 1/(x-1) - 1/(x+1) 적분 → ln(2/4) - ln(1/3) = ln(3/2)!",
    "explanationHtml": "<code>2/(x² - 1) = 1/(x - 1) - 1/(x + 1)</code>을 적분하면 <code>[ln|(x - 1)/(x + 1)|]<sub>2</sub><sup>3</sup> = ln(1/2) - ln(1/3) = ln(3/2)</code>입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "이변수함수 <code>f(x, y)</code>를 <code>x</code>에 대해 편미분(<code>∂f/∂x</code>)할 때 변수 <code>y</code>는 어떻게 취급하는가?",
    "choices": [
      "0으로 바꾼다",
      "상수(고정된 숫자)로 취급한다",
      "x로 치환한다",
      "항상 1로 둔다"
    ],
    "answer": 1,
    "okMsg": "한 변수만 움직이고 나머지 변수는 얼려 두는(상수 취급) 것이 편미분!",
    "explanationHtml": "<code>∂f/∂x</code>를 구할 때는 <code>y</code>를 숫자 상수처럼 그대로 둡니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 3x²y + 5y³</code>에서 편도함수 <code>∂f/∂x</code>는?",
    "choices": [
      "6xy",
      "6xy + 15y²",
      "3x² + 15y²",
      "6x"
    ],
    "answer": 0,
    "okMsg": "y는 상수 취급! 3y·(2x) + 0 = 6xy!",
    "explanationHtml": "<code>5y³</code>은 <code>x</code>가 없으므로 상수 취급되어 미분 시 <code>0</code>이 됩니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 3x²y + 5y³</code>에서 편도함수 <code>∂f/∂y</code>는?",
    "choices": [
      "6xy",
      "3x² + 15y²",
      "3x² + 5y²",
      "15y²"
    ],
    "answer": 1,
    "okMsg": "x는 상수 취급! 3x²·(1) + 15y² = 3x² + 15y²!",
    "explanationHtml": "<code>3x²</code>이 상수 계수 역할을 하여 <code>y</code>를 미분하면 <code>3x²</code>이 남고, <code>5y³</code>은 <code>15y²</code>이 됩니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "이계 혼합 편도함수에 대한 클레로(Clairaut) 정리: 연속인 이계 편도함수에서 <code>f<sub>xy</sub></code>와 <code>f<sub>yx</sub></code>의 관계는?",
    "choices": [
      "부호가 반대이다",
      "서로 항상 같다",
      "f_xy가 항상 더 크다",
      "무관하다"
    ],
    "answer": 1,
    "okMsg": "x 먼저 미분 후 y 미분하나, y 먼저 미분 후 x 미분하나 결과가 같습니다!",
    "explanationHtml": "<code>f(x, y) = x³y²</code>에서 <code>f<sub>xy</sub> = 6x²y</code>, <code>f<sub>yx</sub> = 6x²y</code>로 일치합니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "함수 <code>f(x, y)</code>의 기울기 벡터(Gradient) <code>∇f</code>의 정의와 기하학적 의미는?",
    "choices": [
      "(∂f/∂x, ∂f/∂y), 함숫값이 가장 가파르게 증가하는 방향",
      "(∂f/∂x, ∂f/∂y), 함숫값이 가장 가파르게 감소하는 방향",
      "∂f/∂x + ∂f/∂y, 스칼라 값",
      "(∂²f/∂x², ∂²f/∂y²), 곡률"
    ],
    "answer": 0,
    "okMsg": "그래디언트 ∇f = (f_x, f_y)는 언덕이 가장 가파르게 올라가는 방향!",
    "explanationHtml": "따라서 손실을 줄이려면 그래디언트의 <strong>반대 방향(-∇f)</strong>으로 내려가야 합니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = x² + 4xy + y²</code>에서 점 <code>(1, 2)</code>의 편미분계수 <code>f<sub>x</sub>(1, 2)</code>는?",
    "choices": [
      "6",
      "8",
      "10",
      "12"
    ],
    "answer": 2,
    "okMsg": "f_x = 2x + 4y → (1, 2) 대입 시 2 + 8 = 10!",
    "explanationHtml": "<code>f<sub>x</sub>(x, y) = 2x + 4y</code>에 <code>x = 1, y = 2</code>를 대입하면 <code>10</code>입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = sin(2x + 3y)</code>에서 <code>∂f/∂y</code>는?",
    "choices": [
      "2 cos(2x + 3y)",
      "3 cos(2x + 3y)",
      "-3 cos(2x + 3y)",
      "cos(2x + 3y)"
    ],
    "answer": 1,
    "okMsg": "겉미분 cos(2x+3y) × y에 대한 속미분 3!",
    "explanationHtml": "<code>2x</code>는 <code>y</code> 편미분 시 상수 취급되어 <code>0</code>이 되고 <code>3y</code>의 미분 <code>3</code>만 곱해집니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "머신러닝 경사하강법(Gradient Descent)의 가중치 업데이트 공식 <code>w<sub>new</sub> = w<sub>old</sub> - η · (∂L/∂w)</code>에서 마이너스(<code>-</code>)가 붙는 이유는?",
    "choices": [
      "손실을 키우기 위해서",
      "그래디언트(오르막 방향)의 반대인 내리막(손실 감소) 방향으로 이동하기 위해서",
      "학습률이 음수이기 때문에",
      "편미분이 항상 음수이기 때문에"
    ],
    "answer": 1,
    "okMsg": "오르막(∇L)의 반대쪽(-∇L)으로 걸어야 손실 골짜기 바닥에 도달합니다!",
    "explanationHtml": "경사하강법은 편미분으로 기울기를 잰 뒤 반대 방향으로 학습률 <code>η</code>만큼 이동합니다."
  },
  {
    "source": "EP.35 상",
    "stemHtml": "이변수함수 <code>f(x, y) = x²y + e<sup>xy</sup></code>에서 혼합 이계 편미분계수 <code>f<sub>xy</sub>(1, 0)</code>의 값은?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "okMsg": "f_x = 2xy + y·e^(xy) → f_xy = 2x + (1 + xy)e^(xy) → f_xy(1, 0) = 2 + 1 = 3!",
    "explanationHtml": "<code>f<sub>x</sub> = 2xy + y e<sup>xy</sup></code>를 다시 <code>y</code>로 편미분하면 <code>f<sub>xy</sub> = 2x + e<sup>xy</sup> + xy e<sup>xy</sup></code>입니다. <code>(1, 0)</code>을 대입하면 <code>2 + 1 + 0 = 3</code>입니다."
  },
  {
    "source": "EP.35 상",
    "stemHtml": "<code>z = x² + y²</code>이고 <code>x = t²</code>, <code>y = 2t</code>일 때, 다변수 연쇄법칙으로 구한 <code>t = 1</code>에서의 <code>dz/dt</code>는?",
    "choices": [
      "6",
      "8",
      "10",
      "12"
    ],
    "answer": 3,
    "okMsg": "(∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt) = 2(1)(2) + 2(2)(2) = 12!",
    "explanationHtml": "<code>dz/dt = 2x·(2t) + 2y·2</code>입니다. <code>t = 1</code>일 때 <code>x = 1, y = 2</code>이므로 <code>2(1)(2) + 2(2)(2) = 12</code>입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∬<sub>R</sub> f(x, y) dA</code> (단, <code>f(x, y) ≥ 0</code>)의 기하학적 의미는?",
    "choices": [
      "곡선 아래의 평면 넓이",
      "곡면 z = f(x, y) 아래의 3차원 입체 부피",
      "곡선의 길이",
      "접평면의 기울기"
    ],
    "answer": 1,
    "okMsg": "일중적분이 넓이(2D)라면, 이중적분은 지붕 아래 부피(3D)!",
    "explanationHtml": "바닥 직사각형 영역 <code>R</code> 위에 <code>f(x, y)</code> 높이의 기둥들을 쌓아 합친 부피입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "반복적분 <code>∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>3</sup> 1 dy dx</code>의 값은?",
    "choices": [
      "5",
      "6",
      "9",
      "12"
    ],
    "answer": 1,
    "okMsg": "가로 2 × 세로 3 × 높이 1 = 6!",
    "explanationHtml": "안쪽 <code>∫<sub>0</sub><sup>3</sup> 1 dy = 3</code>, 바깥쪽 <code>∫<sub>0</sub><sup>2</sup> 3 dx = 6</code>입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "직사각형 영역에서 연속함수 <code>f(x, y)</code>의 이중적분 순서를 <code>dy dx</code>에서 <code>dx dy</code>로 바꿔도 결과가 같다는 정리는?",
    "choices": [
      "피타고라스 정리",
      "푸비니(Fubini) 정리",
      "롤의 정리",
      "드 모르간 정리"
    ],
    "answer": 1,
    "okMsg": "어느 방향으로 먼저 썰어 합쳐도 부피는 같다 = 푸비니 정리!",
    "explanationHtml": "직사각형 영역에서 연속함수는 적분 순서를 자유롭게 바꿀 수 있습니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분을 극좌표 <code>(r, θ)</code>로 변환할 때 면적소 <code>dx dy</code>를 바르게 바꾼 식은?",
    "choices": [
      "dr dθ",
      "r dr dθ",
      "r² dr dθ",
      "(1/r) dr dθ"
    ],
    "answer": 1,
    "okMsg": "바깥쪽 호의 길이가 r dθ이므로 반드시 야코비안 r이 붙습니다: r dr dθ!",
    "explanationHtml": "극좌표 미소 부채꼴 조각의 넓이는 <code>r dr dθ</code>입니다. <code>r</code>을 빼먹는 것이 최다 실수입니다!"
  },
  {
    "source": "EP.36 하",
    "stemHtml": "삼중적분 <code>∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>3</sup> ∫<sub>0</sub><sup>4</sup> 1 dz dy dx</code>의 값은?",
    "choices": [
      "9",
      "12",
      "24",
      "48"
    ],
    "answer": 2,
    "okMsg": "가로 2 × 세로 3 × 높이 4인 직육면체의 부피 = 24!",
    "explanationHtml": "안쪽부터 차례대로 <code>4 → 12 → 24</code>로 계산됩니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "반복적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>2</sup> (x + y) dy dx</code>의 값은?",
    "choices": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answer": 1,
    "okMsg": "안쪽 [xy + y²/2]₀² = 2x + 2 → 바깥쪽 [x² + 2x]₀¹ = 1 + 2 = 3!",
    "explanationHtml": "안쪽을 <code>y</code>로 적분(<code>x</code>는 상수 취급)하면 <code>2x + 2</code>, 이를 <code>0~1</code>로 <code>x</code> 적분하면 <code>3</code>입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>3</sup> x·y dy dx</code>처럼 피적분함수가 <code>g(x)·h(y)</code>로 분리될 때의 값은?",
    "choices": [
      "6",
      "9",
      "12",
      "18"
    ],
    "answer": 1,
    "okMsg": "(∫₀² x dx) × (∫₀³ y dy) = 2 × (9/2) = 9!",
    "explanationHtml": "직사각형 영역에서 변수가 곱으로 분리되면 두 일중적분의 곱 <code>[x²/2]₀² · [y²/2]₀³ = 2 × 4.5 = 9</code>로 즉시 계산됩니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "극좌표 이중적분으로 반지름 <code>R = 3</code>인 원의 넓이 <code>∫<sub>0</sub><sup>2π</sup> ∫<sub>0</sub><sup>3</sup> r dr dθ</code>를 구하면?",
    "choices": [
      "3π",
      "6π",
      "9π",
      "18π"
    ],
    "answer": 2,
    "okMsg": "안쪽 [r²/2]₀³ = 9/2 → 바깥쪽 (9/2)·2π = 9π!",
    "explanationHtml": "원의 넓이 공식 <code>πR² = 9π</code>가 이중적분에서 그대로 증명됩니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "삼각형 영역 <code>D: 0 ≤ x ≤ 1, 0 ≤ y ≤ x</code> 위에서의 이중적분 <code>∬<sub>D</sub> x·y dA</code>의 값은?",
    "choices": [
      "1/12",
      "1/8",
      "1/6",
      "1/4"
    ],
    "answer": 1,
    "okMsg": "∫₀¹ (x³/2) dx = [x⁴/8]₀¹ = 1/8!",
    "explanationHtml": "안쪽 <code>y</code>적분은 <code>∫<sub>0</sub><sup>x</sup> xy dy = x³/2</code>이고, 바깥쪽 <code>x</code>적분은 <code>∫<sub>0</sub><sup>1</sup> (x³/2) dx = [x⁴/8]<sub>0</sub><sup>1</sup> = 1/8</code>입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "반지름이 <code>2</code>인 원판 <code>D: x² + y² ≤ 4</code> 위에서 극좌표로 계산한 이중적분 <code>∬<sub>D</sub> (x² + y²) dA</code>의 값은?",
    "choices": [
      "4π",
      "8π",
      "12π",
      "16π"
    ],
    "answer": 1,
    "okMsg": "∫₀²π ∫₀² r² · r dr dθ = 2π · [r⁴/4]₀² = 8π!",
    "explanationHtml": "극좌표에서 <code>x² + y² = r²</code>, <code>dA = r dr dθ</code>이므로 <code>∫<sub>0</sub><sup>2π</sup> ∫<sub>0</sub><sup>2</sup> r³ dr dθ = 2π · (16/4) = 8π</code>입니다."
  }
];
