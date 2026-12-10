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
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>2x - 12 = -16</code>의 해 <code>x</code>는?",
    "choices": [
      "-1",
      "-3",
      "2",
      "-2"
    ],
    "answer": 3,
    "okMsg": "2x = -4이므로 x = -2입니다.",
    "explanationHtml": "2x = -4이므로 x = -2입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>8x + 10 = 74</code>의 해 <code>x</code>는?",
    "choices": [
      "9",
      "7",
      "-8",
      "8"
    ],
    "answer": 3,
    "okMsg": "8x = 64이므로 x = 8입니다.",
    "explanationHtml": "8x = 64이므로 x = 8입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>2x - 4 = -8</code>의 해 <code>x</code>는?",
    "choices": [
      "-2",
      "-3",
      "2",
      "-1"
    ],
    "answer": 0,
    "okMsg": "2x = -4이므로 x = -2입니다.",
    "explanationHtml": "2x = -4이므로 x = -2입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>7x - 5 = -19</code>의 해 <code>x</code>는?",
    "choices": [
      "-2",
      "-1",
      "2",
      "-3"
    ],
    "answer": 0,
    "okMsg": "7x = -14이므로 x = -2입니다.",
    "explanationHtml": "7x = -14이므로 x = -2입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>2x + 8 = 22</code>의 해 <code>x</code>는?",
    "choices": [
      "-7",
      "6",
      "7",
      "8"
    ],
    "answer": 2,
    "okMsg": "2x = 14이므로 x = 7입니다.",
    "explanationHtml": "2x = 14이므로 x = 7입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>4x + 8 = 28</code>의 해 <code>x</code>는?",
    "choices": [
      "5",
      "-5",
      "6",
      "4"
    ],
    "answer": 0,
    "okMsg": "4x = 20이므로 x = 5입니다.",
    "explanationHtml": "4x = 20이므로 x = 5입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>7x + 1 = 57</code>의 해 <code>x</code>는?",
    "choices": [
      "7",
      "-8",
      "9",
      "8"
    ],
    "answer": 3,
    "okMsg": "7x = 56이므로 x = 8입니다.",
    "explanationHtml": "7x = 56이므로 x = 8입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>8x + 9 = 9</code>의 해 <code>x</code>는?",
    "choices": [
      "1",
      "2",
      "-1",
      "0"
    ],
    "answer": 3,
    "okMsg": "8x = 0이므로 x = 0입니다.",
    "explanationHtml": "8x = 0이므로 x = 0입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>8x + 11 = 3</code>의 해 <code>x</code>는?",
    "choices": [
      "0",
      "-1",
      "-2",
      "1"
    ],
    "answer": 1,
    "okMsg": "8x = -8이므로 x = -1입니다.",
    "explanationHtml": "8x = -8이므로 x = -1입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>2x + 9 = 7</code>의 해 <code>x</code>는?",
    "choices": [
      "1",
      "-2",
      "-1",
      "0"
    ],
    "answer": 2,
    "okMsg": "2x = -2이므로 x = -1입니다.",
    "explanationHtml": "2x = -2이므로 x = -1입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>4x - 2 = -22</code>의 해 <code>x</code>는?",
    "choices": [
      "-5",
      "5",
      "-6",
      "-4"
    ],
    "answer": 0,
    "okMsg": "4x = -20이므로 x = -5입니다.",
    "explanationHtml": "4x = -20이므로 x = -5입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>8x + 11 = -21</code>의 해 <code>x</code>는?",
    "choices": [
      "4",
      "-3",
      "-5",
      "-4"
    ],
    "answer": 3,
    "okMsg": "8x = -32이므로 x = -4입니다.",
    "explanationHtml": "8x = -32이므로 x = -4입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>3x + 0 = -15</code>의 해 <code>x</code>는?",
    "choices": [
      "5",
      "-5",
      "-4",
      "-6"
    ],
    "answer": 1,
    "okMsg": "3x = -15이므로 x = -5입니다.",
    "explanationHtml": "3x = -15이므로 x = -5입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>9x - 11 = -47</code>의 해 <code>x</code>는?",
    "choices": [
      "-4",
      "-5",
      "-3",
      "4"
    ],
    "answer": 0,
    "okMsg": "9x = -36이므로 x = -4입니다.",
    "explanationHtml": "9x = -36이므로 x = -4입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "일차방정식 <code>7x - 6 = 1</code>의 해 <code>x</code>는?",
    "choices": [
      "-1",
      "2",
      "0",
      "1"
    ],
    "answer": 3,
    "okMsg": "7x = 7이므로 x = 1입니다.",
    "explanationHtml": "7x = 7이므로 x = 1입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "부호의 법칙에 따라 <code>(-5) × (-8) - 6</code>를 계산한 값은?",
    "choices": [
      "46",
      "-34",
      "-46",
      "34"
    ],
    "answer": 3,
    "okMsg": "음수 × 음수 = 양수(40)에서 6를 빼면 34입니다.",
    "explanationHtml": "음수 × 음수 = 양수(40)에서 6를 빼면 34입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "부호의 법칙에 따라 <code>(-7) × (-2) - 7</code>를 계산한 값은?",
    "choices": [
      "7",
      "-7",
      "21",
      "-21"
    ],
    "answer": 0,
    "okMsg": "음수 × 음수 = 양수(14)에서 7를 빼면 7입니다.",
    "explanationHtml": "음수 × 음수 = 양수(14)에서 7를 빼면 7입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "부호의 법칙에 따라 <code>(-6) × (-7) - 8</code>를 계산한 값은?",
    "choices": [
      "-50",
      "-34",
      "50",
      "34"
    ],
    "answer": 3,
    "okMsg": "음수 × 음수 = 양수(42)에서 8를 빼면 34입니다.",
    "explanationHtml": "음수 × 음수 = 양수(42)에서 8를 빼면 34입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "부호의 법칙에 따라 <code>(-8) × (-2) - 9</code>를 계산한 값은?",
    "choices": [
      "25",
      "7",
      "-25",
      "-7"
    ],
    "answer": 1,
    "okMsg": "음수 × 음수 = 양수(16)에서 9를 빼면 7입니다.",
    "explanationHtml": "음수 × 음수 = 양수(16)에서 9를 빼면 7입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "부호의 법칙에 따라 <code>(-6) × (-3) - 6</code>를 계산한 값은?",
    "choices": [
      "-24",
      "24",
      "-12",
      "12"
    ],
    "answer": 3,
    "okMsg": "음수 × 음수 = 양수(18)에서 6를 빼면 12입니다.",
    "explanationHtml": "음수 × 음수 = 양수(18)에서 6를 빼면 12입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "부호의 법칙에 따라 <code>(-3) × (-2) - 8</code>를 계산한 값은?",
    "choices": [
      "-2",
      "14",
      "2",
      "-14"
    ],
    "answer": 0,
    "okMsg": "음수 × 음수 = 양수(6)에서 8를 빼면 -2입니다.",
    "explanationHtml": "음수 × 음수 = 양수(6)에서 8를 빼면 -2입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "부호의 법칙에 따라 <code>(-9) × (-5) - 8</code>를 계산한 값은?",
    "choices": [
      "53",
      "-53",
      "-37",
      "37"
    ],
    "answer": 3,
    "okMsg": "음수 × 음수 = 양수(45)에서 8를 빼면 37입니다.",
    "explanationHtml": "음수 × 음수 = 양수(45)에서 8를 빼면 37입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "부호의 법칙에 따라 <code>(-7) × (-8) - 6</code>를 계산한 값은?",
    "choices": [
      "50",
      "-50",
      "-62",
      "62"
    ],
    "answer": 0,
    "okMsg": "음수 × 음수 = 양수(56)에서 6를 빼면 50입니다.",
    "explanationHtml": "음수 × 음수 = 양수(56)에서 6를 빼면 50입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "부호의 법칙에 따라 <code>(-2) × (-3) - 4</code>를 계산한 값은?",
    "choices": [
      "-10",
      "10",
      "-2",
      "2"
    ],
    "answer": 3,
    "okMsg": "음수 × 음수 = 양수(6)에서 4를 빼면 2입니다.",
    "explanationHtml": "음수 × 음수 = 양수(6)에서 4를 빼면 2입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "방정식 <code>3x - 1 = 4x - 3</code>를 만족하는 <code>x</code>는?",
    "choices": [
      "2",
      "0",
      "3",
      "-2"
    ],
    "answer": 0,
    "okMsg": "이항하면 (3-4)x = 1-3 = -2이므로 x = 2입니다.",
    "explanationHtml": "이항하면 (3-4)x = 1-3 = -2이므로 x = 2입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "방정식 <code>6x - 1 = 5x - -3</code>를 만족하는 <code>x</code>는?",
    "choices": [
      "2",
      "4",
      "-4",
      "5"
    ],
    "answer": 1,
    "okMsg": "이항하면 (6-5)x = 1--3 = 4이므로 x = 4입니다.",
    "explanationHtml": "이항하면 (6-5)x = 1--3 = 4이므로 x = 4입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "방정식 <code>2x - 1 = 1x - 4</code>를 만족하는 <code>x</code>는?",
    "choices": [
      "-2",
      "3",
      "-3",
      "-5"
    ],
    "answer": 2,
    "okMsg": "이항하면 (2-1)x = 1-4 = -3이므로 x = -3입니다.",
    "explanationHtml": "이항하면 (2-1)x = 1-4 = -3이므로 x = -3입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "방정식 <code>6x - 4 = 3x - 1</code>를 만족하는 <code>x</code>는?",
    "choices": [
      "7",
      "-1",
      "1",
      "2"
    ],
    "answer": 2,
    "okMsg": "이항하면 (6-3)x = 4-1 = 3이므로 x = 1입니다.",
    "explanationHtml": "이항하면 (6-3)x = 4-1 = 3이므로 x = 1입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "방정식 <code>5x - 5 = 2x - 23</code>를 만족하는 <code>x</code>는?",
    "choices": [
      "-5",
      "6",
      "-6",
      "-8"
    ],
    "answer": 2,
    "okMsg": "이항하면 (5-2)x = 5-23 = -18이므로 x = -6입니다.",
    "explanationHtml": "이항하면 (5-2)x = 5-23 = -18이므로 x = -6입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "방정식 <code>5x - 8 = 6x - 4</code>를 만족하는 <code>x</code>는?",
    "choices": [
      "4",
      "-6",
      "-4",
      "-3"
    ],
    "answer": 2,
    "okMsg": "이항하면 (5-6)x = 8-4 = 4이므로 x = -4입니다.",
    "explanationHtml": "이항하면 (5-6)x = 8-4 = 4이므로 x = -4입니다."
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
    "source": "EP.02 하",
    "stemHtml": "원소가 6개인 집합 <code>A</code>의 모든 부분집합의 개수는?",
    "choices": [
      "128",
      "12",
      "32",
      "64"
    ],
    "answer": 3,
    "okMsg": "원소가 6개인 집합의 부분집합 개수는 2^6 = 64개입니다.",
    "explanationHtml": "원소가 6개인 집합의 부분집합 개수는 2^6 = 64개입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "두 집합 <code>A, B</code>에서 <code>n(A)=39, n(B)=18, n(A∩B)=8</code>일 때 <code>n(A∪B)</code>는?",
    "choices": [
      "49",
      "57",
      "65",
      "48"
    ],
    "answer": 0,
    "okMsg": "n(A∪B) = 39+18-8 = 49입니다.",
    "explanationHtml": "n(A∪B) = 39+18-8 = 49입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "원소가 4개인 집합 <code>A</code>의 모든 부분집합의 개수는?",
    "choices": [
      "32",
      "17",
      "8",
      "16"
    ],
    "answer": 3,
    "okMsg": "원소가 4개인 집합의 부분집합 개수는 2^4 = 16개입니다.",
    "explanationHtml": "원소가 4개인 집합의 부분집합 개수는 2^4 = 16개입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "원소가 5개인 집합 <code>A</code>의 모든 부분집합의 개수는?",
    "choices": [
      "64",
      "16",
      "32",
      "10"
    ],
    "answer": 2,
    "okMsg": "원소가 5개인 집합의 부분집합 개수는 2^5 = 32개입니다.",
    "explanationHtml": "원소가 5개인 집합의 부분집합 개수는 2^5 = 32개입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "두 집합 <code>A, B</code>에서 <code>n(A)=17, n(B)=49, n(A∩B)=6</code>일 때 <code>n(A∪B)</code>는?",
    "choices": [
      "72",
      "60",
      "66",
      "59"
    ],
    "answer": 1,
    "okMsg": "n(A∪B) = 17+49-6 = 60입니다.",
    "explanationHtml": "n(A∪B) = 17+49-6 = 60입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "원소가 3개인 집합 <code>A</code>의 모든 부분집합의 개수는?",
    "choices": [
      "6",
      "4",
      "16",
      "8"
    ],
    "answer": 3,
    "okMsg": "원소가 3개인 집합의 부분집합 개수는 2^3 = 8개입니다.",
    "explanationHtml": "원소가 3개인 집합의 부분집합 개수는 2^3 = 8개입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "두 집합 <code>A, B</code>에서 <code>n(A)=27, n(B)=59, n(A∩B)=11</code>일 때 <code>n(A∪B)</code>는?",
    "choices": [
      "75",
      "74",
      "86",
      "97"
    ],
    "answer": 0,
    "okMsg": "n(A∪B) = 27+59-11 = 75입니다.",
    "explanationHtml": "n(A∪B) = 27+59-11 = 75입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "두 집합 <code>A, B</code>에서 <code>n(A)=39, n(B)=15, n(A∩B)=13</code>일 때 <code>n(A∪B)</code>는?",
    "choices": [
      "40",
      "41",
      "54",
      "67"
    ],
    "answer": 1,
    "okMsg": "n(A∪B) = 39+15-13 = 41입니다.",
    "explanationHtml": "n(A∪B) = 39+15-13 = 41입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "원소가 5개인 집합 <code>A</code>의 <strong>진부분집합</strong>(자기 자신 제외)의 개수는?",
    "choices": [
      "32",
      "31",
      "30",
      "16"
    ],
    "answer": 1,
    "okMsg": "진부분집합 개수는 2^5 - 1 = 31개입니다.",
    "explanationHtml": "진부분집합 개수는 2^5 - 1 = 31개입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "두 집합 <code>A, B</code>에서 <code>n(A)=53, n(B)=21, n(A∩B)=15</code>일 때 <code>n(A∪B)</code>는?",
    "choices": [
      "89",
      "58",
      "74",
      "59"
    ],
    "answer": 3,
    "okMsg": "n(A∪B) = 53+21-15 = 59입니다.",
    "explanationHtml": "n(A∪B) = 53+21-15 = 59입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "두 집합 <code>A, B</code>에서 <code>n(A)=32, n(B)=29, n(A∩B)=5</code>일 때 <code>n(A∪B)</code>는?",
    "choices": [
      "56",
      "61",
      "55",
      "66"
    ],
    "answer": 0,
    "okMsg": "n(A∪B) = 32+29-5 = 56입니다.",
    "explanationHtml": "n(A∪B) = 32+29-5 = 56입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "원소가 6개인 집합 <code>A</code>의 <strong>진부분집합</strong>(자기 자신 제외)의 개수는?",
    "choices": [
      "32",
      "64",
      "63",
      "62"
    ],
    "answer": 2,
    "okMsg": "진부분집합 개수는 2^6 - 1 = 63개입니다.",
    "explanationHtml": "진부분집합 개수는 2^6 - 1 = 63개입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "원소가 3개인 집합 <code>A</code>의 <strong>진부분집합</strong>(자기 자신 제외)의 개수는?",
    "choices": [
      "8",
      "7",
      "4",
      "6"
    ],
    "answer": 1,
    "okMsg": "진부분집합 개수는 2^3 - 1 = 7개입니다.",
    "explanationHtml": "진부분집합 개수는 2^3 - 1 = 7개입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "두 집합 <code>A, B</code>에서 <code>n(A)=50, n(B)=52, n(A∩B)=5</code>일 때 <code>n(A∪B)</code>는?",
    "choices": [
      "107",
      "102",
      "96",
      "97"
    ],
    "answer": 3,
    "okMsg": "n(A∪B) = 50+52-5 = 97입니다.",
    "explanationHtml": "n(A∪B) = 50+52-5 = 97입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "두 집합 <code>A, B</code>에서 <code>n(A)=52, n(B)=45, n(A∩B)=36</code>일 때 <code>n(A∪B)</code>는?",
    "choices": [
      "97",
      "133",
      "60",
      "61"
    ],
    "answer": 3,
    "okMsg": "n(A∪B) = 52+45-36 = 61입니다.",
    "explanationHtml": "n(A∪B) = 52+45-36 = 61입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 19</code>, <code>n(B) = 12</code>, <code>n(A ∩ B) = 4</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "27",
      "35",
      "25",
      "31"
    ],
    "answer": 0,
    "okMsg": "n(A ∪ B) = 19 + 12 - 4 = 27입니다.",
    "explanationHtml": "n(A ∪ B) = 19 + 12 - 4 = 27입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 23</code>, <code>n(B) = 20</code>, <code>n(A ∩ B) = 3</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "46",
      "40",
      "38",
      "43"
    ],
    "answer": 1,
    "okMsg": "n(A ∪ B) = 23 + 20 - 3 = 40입니다.",
    "explanationHtml": "n(A ∪ B) = 23 + 20 - 3 = 40입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 23</code>, <code>n(B) = 13</code>, <code>n(A ∩ B) = 3</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "31",
      "36",
      "33",
      "39"
    ],
    "answer": 2,
    "okMsg": "n(A ∪ B) = 23 + 13 - 3 = 33입니다.",
    "explanationHtml": "n(A ∪ B) = 23 + 13 - 3 = 33입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 9</code>, <code>n(B) = 18</code>, <code>n(A ∩ B) = 3</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "30",
      "27",
      "22",
      "24"
    ],
    "answer": 3,
    "okMsg": "n(A ∪ B) = 9 + 18 - 3 = 24입니다.",
    "explanationHtml": "n(A ∪ B) = 9 + 18 - 3 = 24입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 18</code>, <code>n(B) = 25</code>, <code>n(A ∩ B) = 12</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "55",
      "43",
      "31",
      "29"
    ],
    "answer": 2,
    "okMsg": "n(A ∪ B) = 18 + 25 - 12 = 31입니다.",
    "explanationHtml": "n(A ∪ B) = 18 + 25 - 12 = 31입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 20</code>, <code>n(B) = 23</code>, <code>n(A ∩ B) = 16</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "43",
      "25",
      "59",
      "27"
    ],
    "answer": 3,
    "okMsg": "n(A ∪ B) = 20 + 23 - 16 = 27입니다.",
    "explanationHtml": "n(A ∪ B) = 20 + 23 - 16 = 27입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 13</code>, <code>n(B) = 24</code>, <code>n(A ∩ B) = 9</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "26",
      "37",
      "46",
      "28"
    ],
    "answer": 3,
    "okMsg": "n(A ∪ B) = 13 + 24 - 9 = 28입니다.",
    "explanationHtml": "n(A ∪ B) = 13 + 24 - 9 = 28입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 19</code>, <code>n(B) = 18</code>, <code>n(A ∩ B) = 11</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "48",
      "26",
      "37",
      "24"
    ],
    "answer": 1,
    "okMsg": "n(A ∪ B) = 19 + 18 - 11 = 26입니다.",
    "explanationHtml": "n(A ∪ B) = 19 + 18 - 11 = 26입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n(A) = 8</code>, <code>n(B) = 25</code>, <code>n(A ∩ B) = 2</code>일 때 <code>n(A ∪ B)</code>는?",
    "choices": [
      "29",
      "35",
      "31",
      "33"
    ],
    "answer": 2,
    "okMsg": "n(A ∪ B) = 8 + 25 - 2 = 31입니다.",
    "explanationHtml": "n(A ∪ B) = 8 + 25 - 2 = 31입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "전체집합 <code>n(U) = 47</code>에서 <code>n(A) = 17</code>, <code>n(B) = 24</code>, <code>n(A ∩ B) = 10</code>일 때 <code>n((A ∪ B)<sup>c</sup>)</code>는?",
    "choices": [
      "6",
      "26",
      "31",
      "16"
    ],
    "answer": 3,
    "okMsg": "n(A ∪ B) = 31이므로 여집합 원소 수는 47 - 31 = 16입니다.",
    "explanationHtml": "n(A ∪ B) = 31이므로 여집합 원소 수는 47 - 31 = 16입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "전체집합 <code>n(U) = 68</code>에서 <code>n(A) = 29</code>, <code>n(B) = 19</code>, <code>n(A ∩ B) = 9</code>일 때 <code>n((A ∪ B)<sup>c</sup>)</code>는?",
    "choices": [
      "39",
      "20",
      "29",
      "38"
    ],
    "answer": 2,
    "okMsg": "n(A ∪ B) = 39이므로 여집합 원소 수는 68 - 39 = 29입니다.",
    "explanationHtml": "n(A ∪ B) = 39이므로 여집합 원소 수는 68 - 39 = 29입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "전체집합 <code>n(U) = 47</code>에서 <code>n(A) = 28</code>, <code>n(B) = 25</code>, <code>n(A ∩ B) = 11</code>일 때 <code>n((A ∪ B)<sup>c</sup>)</code>는?",
    "choices": [
      "16",
      "5",
      "-6",
      "42"
    ],
    "answer": 1,
    "okMsg": "n(A ∪ B) = 42이므로 여집합 원소 수는 47 - 42 = 5입니다.",
    "explanationHtml": "n(A ∪ B) = 42이므로 여집합 원소 수는 47 - 42 = 5입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "전체집합 <code>n(U) = 48</code>에서 <code>n(A) = 21</code>, <code>n(B) = 19</code>, <code>n(A ∩ B) = 7</code>일 때 <code>n((A ∪ B)<sup>c</sup>)</code>는?",
    "choices": [
      "8",
      "15",
      "22",
      "33"
    ],
    "answer": 1,
    "okMsg": "n(A ∪ B) = 33이므로 여집합 원소 수는 48 - 33 = 15입니다.",
    "explanationHtml": "n(A ∪ B) = 33이므로 여집합 원소 수는 48 - 33 = 15입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "전체집합 <code>n(U) = 71</code>에서 <code>n(A) = 29</code>, <code>n(B) = 27</code>, <code>n(A ∩ B) = 6</code>일 때 <code>n((A ∪ B)<sup>c</sup>)</code>는?",
    "choices": [
      "27",
      "50",
      "21",
      "15"
    ],
    "answer": 2,
    "okMsg": "n(A ∪ B) = 50이므로 여집합 원소 수는 71 - 50 = 21입니다.",
    "explanationHtml": "n(A ∪ B) = 50이므로 여집합 원소 수는 71 - 50 = 21입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "전체집합 <code>n(U) = 47</code>에서 <code>n(A) = 15</code>, <code>n(B) = 20</code>, <code>n(A ∩ B) = 11</code>일 때 <code>n((A ∪ B)<sup>c</sup>)</code>는?",
    "choices": [
      "24",
      "23",
      "12",
      "34"
    ],
    "answer": 1,
    "okMsg": "n(A ∪ B) = 24이므로 여집합 원소 수는 47 - 24 = 23입니다.",
    "explanationHtml": "n(A ∪ B) = 24이므로 여집합 원소 수는 47 - 24 = 23입니다."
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
    "source": "EP.03 하",
    "stemHtml": "명제 <em>“x = 2이면 x² = 4이다”</em>의 <strong>역(converse)</strong>으로 올바른 것은?",
    "choices": [
      "x² = 4이면 x = 2이다",
      "p가 아니면 q도 아니다",
      "q가 아니면 p도 아니다",
      "x = 2이면 x² = 4이다"
    ],
    "answer": 0,
    "okMsg": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x² = 4이면 x = 2이다)입니다.",
    "explanationHtml": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x² = 4이면 x = 2이다)입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <em>“x = 3이면 x² = 9이다”</em>의 <strong>역(converse)</strong>으로 올바른 것은?",
    "choices": [
      "x = 3이면 x² = 9이다",
      "q가 아니면 p도 아니다",
      "p가 아니면 q도 아니다",
      "x² = 9이면 x = 3이다"
    ],
    "answer": 3,
    "okMsg": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x² = 9이면 x = 3이다)입니다.",
    "explanationHtml": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x² = 9이면 x = 3이다)입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <em>“x > 5이면 x > 2이다”</em>의 <strong>역(converse)</strong>으로 올바른 것은?",
    "choices": [
      "p가 아니면 q도 아니다",
      "x > 5이면 x > 2이다",
      "x > 2이면 x > 5이다",
      "q가 아니면 p도 아니다"
    ],
    "answer": 2,
    "okMsg": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x > 2이면 x > 5이다)입니다.",
    "explanationHtml": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x > 2이면 x > 5이다)입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <em>“x가 6의 배수이면 x는 3의 배수이다”</em>의 <strong>역(converse)</strong>으로 올바른 것은?",
    "choices": [
      "x가 6의 배수이면 x는 3의 배수이다",
      "x가 3의 배수이면 x는 6의 배수이다",
      "p가 아니면 q도 아니다",
      "q가 아니면 p도 아니다"
    ],
    "answer": 1,
    "okMsg": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x가 3의 배수이면 x는 6의 배수이다)입니다.",
    "explanationHtml": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x가 3의 배수이면 x는 6의 배수이다)입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <em>“x가 4의 배수이면 x는 짝수이다”</em>의 <strong>역(converse)</strong>으로 올바른 것은?",
    "choices": [
      "q가 아니면 p도 아니다",
      "x가 짝수이면 x는 4의 배수이다",
      "p가 아니면 q도 아니다",
      "x가 4의 배수이면 x는 짝수이다"
    ],
    "answer": 1,
    "okMsg": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x가 짝수이면 x는 4의 배수이다)입니다.",
    "explanationHtml": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x가 짝수이면 x는 4의 배수이다)입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <em>“x가 정사각형이면 x는 직사각형이다”</em>의 <strong>역(converse)</strong>으로 올바른 것은?",
    "choices": [
      "x가 직사각형이면 x는 정사각형이다",
      "q가 아니면 p도 아니다",
      "x가 정사각형이면 x는 직사각형이다",
      "p가 아니면 q도 아니다"
    ],
    "answer": 0,
    "okMsg": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x가 직사각형이면 x는 정사각형이다)입니다.",
    "explanationHtml": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x가 직사각형이면 x는 정사각형이다)입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <em>“x < -3이면 x < 0이다”</em>의 <strong>역(converse)</strong>으로 올바른 것은?",
    "choices": [
      "x < 0이면 x < -3이다",
      "q가 아니면 p도 아니다",
      "x < -3이면 x < 0이다",
      "p가 아니면 q도 아니다"
    ],
    "answer": 0,
    "okMsg": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x < 0이면 x < -3이다)입니다.",
    "explanationHtml": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(x < 0이면 x < -3이다)입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <em>“x = 0이면 xy = 0이다”</em>의 <strong>역(converse)</strong>으로 올바른 것은?",
    "choices": [
      "x = 0이면 xy = 0이다",
      "p가 아니면 q도 아니다",
      "xy = 0이면 x = 0이다",
      "q가 아니면 p도 아니다"
    ],
    "answer": 2,
    "okMsg": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(xy = 0이면 x = 0이다)입니다.",
    "explanationHtml": "명제 p → q의 역은 가정과 결론을 바꾼 q → p(xy = 0이면 x = 0이다)입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <code>x = 9 → x² = 81</code>의 <strong>대우(contrapositive)</strong>는?",
    "choices": [
      "x ≠ 9 → x² ≠ 81",
      "x² = 81 → x = 9",
      "x = 9 → x² ≠ 81",
      "x² ≠ 81 → x ≠ 9"
    ],
    "answer": 3,
    "okMsg": "p → q의 대우는 ~q → ~p이므로 x² ≠ 81 → x ≠ 9입니다.",
    "explanationHtml": "p → q의 대우는 ~q → ~p이므로 x² ≠ 81 → x ≠ 9입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <code>x = 3 → x² = 9</code>의 <strong>대우(contrapositive)</strong>는?",
    "choices": [
      "x² = 9 → x = 3",
      "x² ≠ 9 → x ≠ 3",
      "x = 3 → x² ≠ 9",
      "x ≠ 3 → x² ≠ 9"
    ],
    "answer": 1,
    "okMsg": "p → q의 대우는 ~q → ~p이므로 x² ≠ 9 → x ≠ 3입니다.",
    "explanationHtml": "p → q의 대우는 ~q → ~p이므로 x² ≠ 9 → x ≠ 3입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <code>x = 12 → x² = 144</code>의 대우(contrapositive)로 옳은 것은?",
    "choices": [
      "x² = 144 → x = 12",
      "x ≠ 12 → x² ≠ 144",
      "x² ≠ 144 → x ≠ 12",
      "x = 12 → x² ≠ 144"
    ],
    "answer": 2,
    "okMsg": "대우는 결론과 가정을 모두 부정하고 바꾼 x² ≠ 144 → x ≠ 12입니다.",
    "explanationHtml": "대우는 결론과 가정을 모두 부정하고 바꾼 x² ≠ 144 → x ≠ 12입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <code>x = 6 → x² = 36</code>의 <strong>대우(contrapositive)</strong>는?",
    "choices": [
      "x ≠ 6 → x² ≠ 36",
      "x = 6 → x² ≠ 36",
      "x² ≠ 36 → x ≠ 6",
      "x² = 36 → x = 6"
    ],
    "answer": 2,
    "okMsg": "p → q의 대우는 ~q → ~p이므로 x² ≠ 36 → x ≠ 6입니다.",
    "explanationHtml": "p → q의 대우는 ~q → ~p이므로 x² ≠ 36 → x ≠ 6입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <code>x = 8 → x² = 64</code>의 대우(contrapositive)로 옳은 것은?",
    "choices": [
      "x = 8 → x² ≠ 64",
      "x² ≠ 64 → x ≠ 8",
      "x² = 64 → x = 8",
      "x ≠ 8 → x² ≠ 64"
    ],
    "answer": 1,
    "okMsg": "대우는 결론과 가정을 모두 부정하고 바꾼 x² ≠ 64 → x ≠ 8입니다.",
    "explanationHtml": "대우는 결론과 가정을 모두 부정하고 바꾼 x² ≠ 64 → x ≠ 8입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <code>x = 22 → x² = 484</code>의 대우(contrapositive)로 옳은 것은?",
    "choices": [
      "x² ≠ 484 → x ≠ 22",
      "x² = 484 → x = 22",
      "x ≠ 22 → x² ≠ 484",
      "x = 22 → x² ≠ 484"
    ],
    "answer": 0,
    "okMsg": "대우는 결론과 가정을 모두 부정하고 바꾼 x² ≠ 484 → x ≠ 22입니다.",
    "explanationHtml": "대우는 결론과 가정을 모두 부정하고 바꾼 x² ≠ 484 → x ≠ 22입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "명제 <code>x = 7 → x² = 49</code>의 대우(contrapositive)로 옳은 것은?",
    "choices": [
      "x ≠ 7 → x² ≠ 49",
      "x² ≠ 49 → x ≠ 7",
      "x = 7 → x² ≠ 49",
      "x² = 49 → x = 7"
    ],
    "answer": 1,
    "okMsg": "대우는 결론과 가정을 모두 부정하고 바꾼 x² ≠ 49 → x ≠ 7입니다.",
    "explanationHtml": "대우는 결론과 가정을 모두 부정하고 바꾼 x² ≠ 49 → x ≠ 7입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "실수 <code>x</code>에 대해 <code>x = 3</code>는 <code>x² = 9</code>이기 위한 무슨 조건인가?",
    "choices": [
      "필요조건 (충분조건은 아님)",
      "필요충분조건",
      "아무 조건도 아님",
      "충분조건 (필요조건은 아님)"
    ],
    "answer": 3,
    "okMsg": "x=3 ⇒ x²=9는 참이지만 역은 x=-3 반례로 거짓이므로 충분조건입니다.",
    "explanationHtml": "x=3 ⇒ x²=9는 참이지만 역은 x=-3 반례로 거짓이므로 충분조건입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "실수 <code>x</code>에 대해 <code>x = 5</code>는 <code>x² = 25</code>이기 위한 무슨 조건인가?",
    "choices": [
      "아무 조건도 아님",
      "충분조건 (필요조건은 아님)",
      "필요충분조건",
      "필요조건 (충분조건은 아님)"
    ],
    "answer": 1,
    "okMsg": "x=5 ⇒ x²=25는 참이지만 역은 x=-5 반례로 거짓이므로 충분조건입니다.",
    "explanationHtml": "x=5 ⇒ x²=25는 참이지만 역은 x=-5 반례로 거짓이므로 충분조건입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "실수 <code>x</code>에 대해 <code>x = 4</code>는 <code>x² = 16</code>이기 위한 무슨 조건인가?",
    "choices": [
      "필요조건 (충분조건은 아님)",
      "충분조건 (필요조건은 아님)",
      "아무 조건도 아님",
      "필요충분조건"
    ],
    "answer": 1,
    "okMsg": "x=4 ⇒ x²=16는 참이지만 역은 x=-4 반례로 거짓이므로 충분조건입니다.",
    "explanationHtml": "x=4 ⇒ x²=16는 참이지만 역은 x=-4 반례로 거짓이므로 충분조건입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "실수 <code>x</code>에 대해 <code>x = 7</code>는 <code>x² = 49</code>이기 위한 무슨 조건인가?",
    "choices": [
      "아무 조건도 아님",
      "충분조건 (필요조건은 아님)",
      "필요조건 (충분조건은 아님)",
      "필요충분조건"
    ],
    "answer": 1,
    "okMsg": "x=7 ⇒ x²=49는 참이지만 역은 x=-7 반례로 거짓이므로 충분조건입니다.",
    "explanationHtml": "x=7 ⇒ x²=49는 참이지만 역은 x=-7 반례로 거짓이므로 충분조건입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "자연수 <code>x</code>에 대해 <code>x가 104의 배수</code>는 <code>x가 26의 배수</code>이기 위한 무슨 조건인가?",
    "choices": [
      "필요충분조건",
      "충분조건 (필요조건은 아님)",
      "아무 조건도 아님",
      "필요조건 (충분조건은 아님)"
    ],
    "answer": 1,
    "okMsg": "104의 배수는 항상 26의 배수이지만 역은 성립하지 않으므로 충분조건입니다.",
    "explanationHtml": "104의 배수는 항상 26의 배수이지만 역은 성립하지 않으므로 충분조건입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "실수 <code>x</code>에 대해 <code>x = 8</code>는 <code>x² = 64</code>이기 위한 무슨 조건인가?",
    "choices": [
      "아무 조건도 아님",
      "필요충분조건",
      "충분조건 (필요조건은 아님)",
      "필요조건 (충분조건은 아님)"
    ],
    "answer": 2,
    "okMsg": "x=8 ⇒ x²=64는 참이지만 역은 x=-8 반례로 거짓이므로 충분조건입니다.",
    "explanationHtml": "x=8 ⇒ x²=64는 참이지만 역은 x=-8 반례로 거짓이므로 충분조건입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "자연수 <code>x</code>에 대해 <code>x가 15의 배수</code>는 <code>x가 3의 배수</code>이기 위한 무슨 조건인가?",
    "choices": [
      "아무 조건도 아님",
      "충분조건 (필요조건은 아님)",
      "필요조건 (충분조건은 아님)",
      "필요충분조건"
    ],
    "answer": 1,
    "okMsg": "15의 배수는 항상 3의 배수이지만 역은 성립하지 않으므로 충분조건입니다.",
    "explanationHtml": "15의 배수는 항상 3의 배수이지만 역은 성립하지 않으므로 충분조건입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "자연수 <code>x</code>에 대해 <code>x가 130의 배수</code>는 <code>x가 26의 배수</code>이기 위한 무슨 조건인가?",
    "choices": [
      "충분조건 (필요조건은 아님)",
      "필요충분조건",
      "필요조건 (충분조건은 아님)",
      "아무 조건도 아님"
    ],
    "answer": 0,
    "okMsg": "130의 배수는 항상 26의 배수이지만 역은 성립하지 않으므로 충분조건입니다.",
    "explanationHtml": "130의 배수는 항상 26의 배수이지만 역은 성립하지 않으므로 충분조건입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "실수 <code>x</code>에 대해 <code>x = 9</code>는 <code>x² = 81</code>이기 위한 무슨 조건인가?",
    "choices": [
      "필요충분조건",
      "아무 조건도 아님",
      "필요조건 (충분조건은 아님)",
      "충분조건 (필요조건은 아님)"
    ],
    "answer": 3,
    "okMsg": "x=9 ⇒ x²=81는 참이지만 역은 x=-9 반례로 거짓이므로 충분조건입니다.",
    "explanationHtml": "x=9 ⇒ x²=81는 참이지만 역은 x=-9 반례로 거짓이므로 충분조건입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "실수 <code>x</code>에 대해 명제 <em>“|x - 3| &lt; k이면 0 &lt; x &lt; 6이다”</em>가 참이 되도록 하는 양의 정수 <code>k</code>의 최댓값은?",
    "choices": [
      "4",
      "2",
      "3",
      "6"
    ],
    "answer": 2,
    "okMsg": "a-k ≥ 0이고 a+k ≤ 6이므로 k ≤ 3, 최댓값은 3입니다.",
    "explanationHtml": "a-k ≥ 0이고 a+k ≤ 6이므로 k ≤ 3, 최댓값은 3입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "실수 <code>x</code>에 대해 <code>|x - 2| ≤ 12</code>를 만족하는 정수 <code>x</code>의 개수는?",
    "choices": [
      "13",
      "24",
      "25",
      "26"
    ],
    "answer": 2,
    "okMsg": "-10부터 14까지 정수는 2(12)+1 = 25개입니다.",
    "explanationHtml": "-10부터 14까지 정수는 2(12)+1 = 25개입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "실수 <code>x</code>에 대해 명제 <em>“|x - 6| &lt; k이면 0 &lt; x &lt; 12이다”</em>가 참이 되도록 하는 양의 정수 <code>k</code>의 최댓값은?",
    "choices": [
      "7",
      "12",
      "5",
      "6"
    ],
    "answer": 3,
    "okMsg": "a-k ≥ 0이고 a+k ≤ 12이므로 k ≤ 6, 최댓값은 6입니다.",
    "explanationHtml": "a-k ≥ 0이고 a+k ≤ 12이므로 k ≤ 6, 최댓값은 6입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "실수 <code>x</code>에 대해 명제 <em>“|x - 5| &lt; k이면 0 &lt; x &lt; 10이다”</em>가 참이 되도록 하는 양의 정수 <code>k</code>의 최댓값은?",
    "choices": [
      "6",
      "5",
      "4",
      "10"
    ],
    "answer": 1,
    "okMsg": "a-k ≥ 0이고 a+k ≤ 10이므로 k ≤ 5, 최댓값은 5입니다.",
    "explanationHtml": "a-k ≥ 0이고 a+k ≤ 10이므로 k ≤ 5, 최댓값은 5입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "실수 <code>x</code>에 대해 명제 <em>“|x - 2| &lt; k이면 0 &lt; x &lt; 4이다”</em>가 참이 되도록 하는 양의 정수 <code>k</code>의 최댓값은?",
    "choices": [
      "2",
      "4",
      "3",
      "1"
    ],
    "answer": 0,
    "okMsg": "a-k ≥ 0이고 a+k ≤ 4이므로 k ≤ 2, 최댓값은 2입니다.",
    "explanationHtml": "a-k ≥ 0이고 a+k ≤ 4이므로 k ≤ 2, 최댓값은 2입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "실수 <code>x</code>에 대해 <code>|x - 19| ≤ 12</code>를 만족하는 정수 <code>x</code>의 개수는?",
    "choices": [
      "26",
      "13",
      "24",
      "25"
    ],
    "answer": 3,
    "okMsg": "7부터 31까지 정수는 2(12)+1 = 25개입니다.",
    "explanationHtml": "7부터 31까지 정수는 2(12)+1 = 25개입니다."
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
    "source": "EP.04 하",
    "stemHtml": "지수법칙으로 <code>4<sup>2</sup> × 4<sup>5</sup></code>을 간단히 하면?",
    "choices": [
      "4^10",
      "4^7",
      "8^7",
      "4^3"
    ],
    "answer": 1,
    "okMsg": "밑이 같을 때 곱셈은 지수를 더하므로 4^7입니다.",
    "explanationHtml": "밑이 같을 때 곱셈은 지수를 더하므로 4^7입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "지수법칙으로 <code>4<sup>5</sup> × 4<sup>3</sup></code>을 간단히 하면?",
    "choices": [
      "4^2",
      "8^8",
      "4^15",
      "4^8"
    ],
    "answer": 3,
    "okMsg": "밑이 같을 때 곱셈은 지수를 더하므로 4^8입니다.",
    "explanationHtml": "밑이 같을 때 곱셈은 지수를 더하므로 4^8입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "지수법칙으로 <code>4<sup>5</sup> × 4<sup>5</sup></code>을 간단히 하면?",
    "choices": [
      "4^25",
      "4^0",
      "4^10",
      "8^10"
    ],
    "answer": 2,
    "okMsg": "밑이 같을 때 곱셈은 지수를 더하므로 4^10입니다.",
    "explanationHtml": "밑이 같을 때 곱셈은 지수를 더하므로 4^10입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "지수법칙으로 <code>5<sup>5</sup> × 5<sup>4</sup></code>을 간단히 하면?",
    "choices": [
      "10^9",
      "5^1",
      "5^20",
      "5^9"
    ],
    "answer": 3,
    "okMsg": "밑이 같을 때 곱셈은 지수를 더하므로 5^9입니다.",
    "explanationHtml": "밑이 같을 때 곱셈은 지수를 더하므로 5^9입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "지수법칙으로 <code>5<sup>2</sup> × 5<sup>1</sup></code>을 간단히 하면?",
    "choices": [
      "10^3",
      "5^3",
      "5^1",
      "5^2"
    ],
    "answer": 1,
    "okMsg": "밑이 같을 때 곱셈은 지수를 더하므로 5^3입니다.",
    "explanationHtml": "밑이 같을 때 곱셈은 지수를 더하므로 5^3입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "지수법칙으로 <code>2<sup>3</sup> × 2<sup>5</sup></code>을 간단히 하면?",
    "choices": [
      "4^8",
      "2^15",
      "2^8",
      "2^2"
    ],
    "answer": 2,
    "okMsg": "밑이 같을 때 곱셈은 지수를 더하므로 2^8입니다.",
    "explanationHtml": "밑이 같을 때 곱셈은 지수를 더하므로 2^8입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "지수법칙으로 <code>2<sup>5</sup> × 2<sup>1</sup></code>을 간단히 하면?",
    "choices": [
      "2^5",
      "2^6",
      "4^6",
      "2^4"
    ],
    "answer": 1,
    "okMsg": "밑이 같을 때 곱셈은 지수를 더하므로 2^6입니다.",
    "explanationHtml": "밑이 같을 때 곱셈은 지수를 더하므로 2^6입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "지수법칙으로 <code>5<sup>5</sup> × 5<sup>5</sup></code>을 간단히 하면?",
    "choices": [
      "5^0",
      "5^25",
      "10^10",
      "5^10"
    ],
    "answer": 3,
    "okMsg": "밑이 같을 때 곱셈은 지수를 더하므로 5^10입니다.",
    "explanationHtml": "밑이 같을 때 곱셈은 지수를 더하므로 5^10입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "음의 지수 <code>2<sup>-1</sup></code>의 분수 값은?",
    "choices": [
      "-2",
      "2",
      "1/2 (+1)",
      "1/2"
    ],
    "answer": 3,
    "okMsg": "a^(-n) = 1 / a^n = 1/2입니다.",
    "explanationHtml": "a^(-n) = 1 / a^n = 1/2입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "음의 지수 <code>3<sup>-2</sup></code>의 분수 값은?",
    "choices": [
      "1/6",
      "-9",
      "1/9",
      "9"
    ],
    "answer": 2,
    "okMsg": "a^(-n) = 1 / a^n = 1/9입니다.",
    "explanationHtml": "a^(-n) = 1 / a^n = 1/9입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "지수법칙으로 <code>5<sup>12</sup> × 5<sup>1</sup></code>을 간단히 하면?",
    "choices": [
      "5^11",
      "5^12",
      "10^13",
      "5^13"
    ],
    "answer": 3,
    "okMsg": "밑이 같은 곱셈은 지수 합 → 5^13입니다.",
    "explanationHtml": "밑이 같은 곱셈은 지수 합 → 5^13입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "음의 지수 <code>4<sup>-1</sup></code>의 분수 값은?",
    "choices": [
      "4",
      "1/4 (+1)",
      "1/4",
      "-4"
    ],
    "answer": 2,
    "okMsg": "a^(-n) = 1 / a^n = 1/4입니다.",
    "explanationHtml": "a^(-n) = 1 / a^n = 1/4입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "음의 지수 <code>5<sup>-3</sup></code>의 분수 값은?",
    "choices": [
      "1/15",
      "125",
      "-125",
      "1/125"
    ],
    "answer": 3,
    "okMsg": "a^(-n) = 1 / a^n = 1/125입니다.",
    "explanationHtml": "a^(-n) = 1 / a^n = 1/125입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "음의 지수 <code>3<sup>-5</sup></code>의 분수 값은?",
    "choices": [
      "243",
      "1/243",
      "-243",
      "1/15"
    ],
    "answer": 1,
    "okMsg": "a^(-n) = 1 / a^n = 1/243입니다.",
    "explanationHtml": "a^(-n) = 1 / a^n = 1/243입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "음의 지수 <code>2<sup>-4</sup></code>의 분수 값은?",
    "choices": [
      "1/8",
      "-16",
      "16",
      "1/16"
    ],
    "answer": 3,
    "okMsg": "a^(-n) = 1 / a^n = 1/16입니다.",
    "explanationHtml": "a^(-n) = 1 / a^n = 1/16입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>(5<sup>4</sup>)<sup>3</sup> ÷ 5<sup>7</sup></code>을 간단히 하면?",
    "choices": [
      "5^7",
      "5^19",
      "5^5",
      "5^12"
    ],
    "answer": 2,
    "okMsg": "(5^4)^3 = 5^12에서 지수 7을 빼면 5^5입니다.",
    "explanationHtml": "(5^4)^3 = 5^12에서 지수 7을 빼면 5^5입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>(3<sup>2</sup>)<sup>2</sup> ÷ 3<sup>4</sup></code>을 간단히 하면?",
    "choices": [
      "3^0",
      "3^0 (+1)",
      "3^8",
      "3^4"
    ],
    "answer": 0,
    "okMsg": "(3^2)^2 = 3^4에서 지수 4을 빼면 3^0입니다.",
    "explanationHtml": "(3^2)^2 = 3^4에서 지수 4을 빼면 3^0입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>(4<sup>2</sup>)<sup>4</sup> ÷ 4<sup>6</sup></code>을 간단히 하면?",
    "choices": [
      "4^6",
      "4^14",
      "4^2",
      "4^8"
    ],
    "answer": 2,
    "okMsg": "(4^2)^4 = 4^8에서 지수 6을 빼면 4^2입니다.",
    "explanationHtml": "(4^2)^4 = 4^8에서 지수 6을 빼면 4^2입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>(4<sup>3</sup>)<sup>3</sup> ÷ 4<sup>6</sup></code>을 간단히 하면?",
    "choices": [
      "4^15",
      "4^3",
      "4^6",
      "4^9"
    ],
    "answer": 1,
    "okMsg": "(4^3)^3 = 4^9에서 지수 6을 빼면 4^3입니다.",
    "explanationHtml": "(4^3)^3 = 4^9에서 지수 6을 빼면 4^3입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>(3<sup>3</sup>)<sup>4</sup> ÷ 3<sup>7</sup></code>을 간단히 하면?",
    "choices": [
      "3^19",
      "3^12",
      "3^7",
      "3^5"
    ],
    "answer": 3,
    "okMsg": "(3^3)^4 = 3^12에서 지수 7을 빼면 3^5입니다.",
    "explanationHtml": "(3^3)^4 = 3^12에서 지수 7을 빼면 3^5입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>(2<sup>4</sup>)<sup>2</sup> ÷ 2<sup>6</sup></code>을 간단히 하면?",
    "choices": [
      "2^14",
      "2^8",
      "2^6",
      "2^2"
    ],
    "answer": 3,
    "okMsg": "(2^4)^2 = 2^8에서 지수 6을 빼면 2^2입니다.",
    "explanationHtml": "(2^4)^2 = 2^8에서 지수 6을 빼면 2^2입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>(2<sup>4</sup>)<sup>3</sup> ÷ 2<sup>7</sup></code>을 간단히 하면?",
    "choices": [
      "2^7",
      "2^19",
      "2^5",
      "2^12"
    ],
    "answer": 2,
    "okMsg": "(2^4)^3 = 2^12에서 지수 7을 빼면 2^5입니다.",
    "explanationHtml": "(2^4)^3 = 2^12에서 지수 7을 빼면 2^5입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>(8<sup>5</sup>)<sup>4</sup> ÷ 8<sup>5</sup></code>을 간단히 하면?",
    "choices": [
      "8^25",
      "8^20",
      "8^4",
      "8^15"
    ],
    "answer": 3,
    "okMsg": "지수법칙으로 8^(20 - 5) = 8^15입니다.",
    "explanationHtml": "지수법칙으로 8^(20 - 5) = 8^15입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>(2<sup>3</sup>)<sup>3</sup> ÷ 2<sup>6</sup></code>을 간단히 하면?",
    "choices": [
      "2^3",
      "2^15",
      "2^6",
      "2^9"
    ],
    "answer": 0,
    "okMsg": "(2^3)^3 = 2^9에서 지수 6을 빼면 2^3입니다.",
    "explanationHtml": "(2^3)^3 = 2^9에서 지수 6을 빼면 2^3입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "<code>a<sup>2x</sup> = 5</code>일 때, <code>(a<sup>3x</sup> + a<sup>-x</sup>) / a<sup>x</sup></code>의 값은?",
    "choices": [
      "24/5",
      "25",
      "26/5",
      "5/2"
    ],
    "answer": 2,
    "okMsg": "분자·분모를 a^x로 나누면 a^(2x) + a^(-2x) = 5 + 1/5 = 26/5입니다.",
    "explanationHtml": "분자·분모를 a^x로 나누면 a^(2x) + a^(-2x) = 5 + 1/5 = 26/5입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "<code>a<sup>2x</sup> = 3</code>일 때, <code>(a<sup>3x</sup> + a<sup>-x</sup>) / a<sup>x</sup></code>의 값은?",
    "choices": [
      "10/3",
      "3/2",
      "8/3",
      "9"
    ],
    "answer": 0,
    "okMsg": "분자·분모를 a^x로 나누면 a^(2x) + a^(-2x) = 3 + 1/3 = 10/3입니다.",
    "explanationHtml": "분자·분모를 a^x로 나누면 a^(2x) + a^(-2x) = 3 + 1/3 = 10/3입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "<code>a<sup>2x</sup> = 2</code>일 때, <code>(a<sup>3x</sup> + a<sup>-x</sup>) / a<sup>x</sup></code>의 값은?",
    "choices": [
      "4",
      "5/2",
      "1",
      "3/2"
    ],
    "answer": 1,
    "okMsg": "분자·분모를 a^x로 나누면 a^(2x) + a^(-2x) = 2 + 1/2 = 5/2입니다.",
    "explanationHtml": "분자·분모를 a^x로 나누면 a^(2x) + a^(-2x) = 2 + 1/2 = 5/2입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "<code>a<sup>x</sup> + a<sup>-x</sup> = 6</code>일 때 <code>a<sup>2x</sup> + a<sup>-2x</sup></code>의 값은?",
    "choices": [
      "36",
      "34",
      "12",
      "38"
    ],
    "answer": 1,
    "okMsg": "양변 제곱 후 2를 빼면 6² - 2 = 34입니다.",
    "explanationHtml": "양변 제곱 후 2를 빼면 6² - 2 = 34입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "<code>a<sup>x</sup> + a<sup>-x</sup> = 18</code>일 때 <code>a<sup>2x</sup> + a<sup>-2x</sup></code>의 값은?",
    "choices": [
      "324",
      "322",
      "326",
      "36"
    ],
    "answer": 1,
    "okMsg": "양변 제곱 후 2를 빼면 18² - 2 = 322입니다.",
    "explanationHtml": "양변 제곱 후 2를 빼면 18² - 2 = 322입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "<code>a<sup>x</sup> + a<sup>-x</sup> = 20</code>일 때 <code>a<sup>2x</sup> + a<sup>-2x</sup></code>의 값은?",
    "choices": [
      "398",
      "40",
      "400",
      "402"
    ],
    "answer": 0,
    "okMsg": "양변 제곱 후 2를 빼면 20² - 2 = 398입니다.",
    "explanationHtml": "양변 제곱 후 2를 빼면 20² - 2 = 398입니다."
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
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(4 + 2i) + (1 - 1i)</code>의 계산 결과는?",
    "choices": [
      "5 + 1i",
      "3 + 1i",
      "5 + 3i",
      "4 - 2i"
    ],
    "answer": 0,
    "okMsg": "실수부끼리(5), 허수부끼리(1) 더하면 5 + 1i입니다.",
    "explanationHtml": "실수부끼리(5), 허수부끼리(1) 더하면 5 + 1i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(2 + 5i) + (1 - 6i)</code>의 계산 결과는?",
    "choices": [
      "3 - 1i",
      "2 - 30i",
      "1 + -1i",
      "3 + 11i"
    ],
    "answer": 0,
    "okMsg": "실수부끼리(3), 허수부끼리(-1) 더하면 3 - 1i입니다.",
    "explanationHtml": "실수부끼리(3), 허수부끼리(-1) 더하면 3 - 1i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(6 + 4i) + (3 - 1i)</code>의 계산 결과는?",
    "choices": [
      "3 + 3i",
      "18 - 4i",
      "9 + 3i",
      "9 + 5i"
    ],
    "answer": 2,
    "okMsg": "실수부끼리(9), 허수부끼리(3) 더하면 9 + 3i입니다.",
    "explanationHtml": "실수부끼리(9), 허수부끼리(3) 더하면 9 + 3i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(4 + 2i) + (1 - 6i)</code>의 계산 결과는?",
    "choices": [
      "3 + -4i",
      "4 - 12i",
      "5 - 4i",
      "5 + 8i"
    ],
    "answer": 2,
    "okMsg": "실수부끼리(5), 허수부끼리(-4) 더하면 5 - 4i입니다.",
    "explanationHtml": "실수부끼리(5), 허수부끼리(-4) 더하면 5 - 4i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(4 + 2i) + (2 - 1i)</code>의 계산 결과는?",
    "choices": [
      "2 + 1i",
      "8 - 2i",
      "6 + 1i",
      "6 + 3i"
    ],
    "answer": 2,
    "okMsg": "실수부끼리(6), 허수부끼리(1) 더하면 6 + 1i입니다.",
    "explanationHtml": "실수부끼리(6), 허수부끼리(1) 더하면 6 + 1i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(6 + 6i) + (2 - 4i)</code>의 계산 결과는?",
    "choices": [
      "8 + 10i",
      "4 + 2i",
      "12 - 24i",
      "8 + 2i"
    ],
    "answer": 3,
    "okMsg": "실수부끼리(8), 허수부끼리(2) 더하면 8 + 2i입니다.",
    "explanationHtml": "실수부끼리(8), 허수부끼리(2) 더하면 8 + 2i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(4 + 3i) + (2 - 6i)</code>의 계산 결과는?",
    "choices": [
      "6 + 9i",
      "6 - 3i",
      "2 + -3i",
      "8 - 18i"
    ],
    "answer": 1,
    "okMsg": "실수부끼리(6), 허수부끼리(-3) 더하면 6 - 3i입니다.",
    "explanationHtml": "실수부끼리(6), 허수부끼리(-3) 더하면 6 - 3i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(3 + 2i) + (3 - 6i)</code>의 계산 결과는?",
    "choices": [
      "6 + 8i",
      "9 - 12i",
      "0 + -4i",
      "6 - 4i"
    ],
    "answer": 3,
    "okMsg": "실수부끼리(6), 허수부끼리(-4) 더하면 6 - 4i입니다.",
    "explanationHtml": "실수부끼리(6), 허수부끼리(-4) 더하면 6 - 4i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "<code>√(4 × 2)</code>를 간단히 하면?",
    "choices": [
      "2√2 (+1)",
      "2√2 (+2)",
      "2√2",
      "4√2"
    ],
    "answer": 2,
    "okMsg": "√(4×2) = 2√2입니다.",
    "explanationHtml": "√(4×2) = 2√2입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "<code>√(64 × 2)</code>를 간단히 하면?",
    "choices": [
      "10√2",
      "2√8",
      "64√2",
      "8√2"
    ],
    "answer": 3,
    "okMsg": "√(64×2) = 8√2입니다.",
    "explanationHtml": "√(64×2) = 8√2입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "<code>√(25 × 2)</code>를 간단히 하면?",
    "choices": [
      "25√2",
      "5√2",
      "2√5",
      "7√2"
    ],
    "answer": 1,
    "okMsg": "√(25×2) = 5√2입니다.",
    "explanationHtml": "√(25×2) = 5√2입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "<code>√(16 × 2)</code>를 간단히 하면?",
    "choices": [
      "6√2",
      "2√4",
      "4√2",
      "16√2"
    ],
    "answer": 2,
    "okMsg": "√(16×2) = 4√2입니다.",
    "explanationHtml": "√(16×2) = 4√2입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(6 + 5i) + (8 - 7i)</code>의 계산 결과는?",
    "choices": [
      "14 - 12i",
      "14 - 2i",
      "14 + 12i",
      "-2 + -2i"
    ],
    "answer": 1,
    "okMsg": "실수부 14, 허수부 -2이므로 14 - 2i입니다.",
    "explanationHtml": "실수부 14, 허수부 -2이므로 14 - 2i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "복소수 <code>(12 + 2i) + (7 - 6i)</code>의 계산 결과는?",
    "choices": [
      "5 + -4i",
      "19 - 4i",
      "19 - 8i",
      "19 + 8i"
    ],
    "answer": 1,
    "okMsg": "실수부 19, 허수부 -4이므로 19 - 4i입니다.",
    "explanationHtml": "실수부 19, 허수부 -4이므로 19 - 4i입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "<code>√(36 × 2)</code>를 간단히 하면?",
    "choices": [
      "36√2",
      "2√6",
      "8√2",
      "6√2"
    ],
    "answer": 3,
    "okMsg": "√(36×2) = 6√2입니다.",
    "explanationHtml": "√(36×2) = 6√2입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "복소수 곱셈 <code>(1 + 5i)(4 + 2i)</code>의 결과는?",
    "choices": [
      "14 + 22i",
      "-6 + 22i",
      "-6 + -18i",
      "4 + 10i"
    ],
    "answer": 1,
    "okMsg": "i² = -1이므로 실수부 4-10=-6, 허수부 2+20=22입니다.",
    "explanationHtml": "i² = -1이므로 실수부 4-10=-6, 허수부 2+20=22입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "복소수 곱셈 <code>(2 + 3i)(5 + 3i)</code>의 결과는?",
    "choices": [
      "1 + 21i",
      "10 + 9i",
      "1 + -9i",
      "19 + 21i"
    ],
    "answer": 0,
    "okMsg": "i² = -1이므로 실수부 10-9=1, 허수부 6+15=21입니다.",
    "explanationHtml": "i² = -1이므로 실수부 10-9=1, 허수부 6+15=21입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "복소수 곱셈 <code>(4 + 4i)(4 + 2i)</code>의 결과는?",
    "choices": [
      "24 + 24i",
      "8 + -8i",
      "16 + 8i",
      "8 + 24i"
    ],
    "answer": 3,
    "okMsg": "i² = -1이므로 실수부 16-8=8, 허수부 8+16=24입니다.",
    "explanationHtml": "i² = -1이므로 실수부 16-8=8, 허수부 8+16=24입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "복소수 곱셈 <code>(1 + 2i)(4 + 3i)</code>의 결과는?",
    "choices": [
      "10 + 11i",
      "-2 + 11i",
      "-2 + -5i",
      "4 + 6i"
    ],
    "answer": 1,
    "okMsg": "i² = -1이므로 실수부 4-6=-2, 허수부 3+8=11입니다.",
    "explanationHtml": "i² = -1이므로 실수부 4-6=-2, 허수부 3+8=11입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "복소수 곱셈 <code>(3 + 5i)(4 + 3i)</code>의 결과는?",
    "choices": [
      "27 + 29i",
      "-3 + 29i",
      "-3 + -11i",
      "12 + 15i"
    ],
    "answer": 1,
    "okMsg": "i² = -1이므로 실수부 12-15=-3, 허수부 9+20=29입니다.",
    "explanationHtml": "i² = -1이므로 실수부 12-15=-3, 허수부 9+20=29입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "복소수 곱셈 <code>(3 + 5i)(3 + 4i)</code>의 결과는?",
    "choices": [
      "29 + 27i",
      "9 + 20i",
      "-11 + 27i",
      "-11 + -3i"
    ],
    "answer": 2,
    "okMsg": "i² = -1이므로 실수부 9-20=-11, 허수부 12+15=27입니다.",
    "explanationHtml": "i² = -1이므로 실수부 9-20=-11, 허수부 12+15=27입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "복소수 곱셈 <code>(5 + 1i)(5 + 2i)</code>의 결과는?",
    "choices": [
      "23 + 5i",
      "25 + 2i",
      "23 + 15i",
      "27 + 15i"
    ],
    "answer": 2,
    "okMsg": "i² = -1이므로 실수부 25-2=23, 허수부 10+5=15입니다.",
    "explanationHtml": "i² = -1이므로 실수부 25-2=23, 허수부 10+5=15입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "복소수 곱셈 <code>(5 + 4i)(2 + 3i)</code>의 결과는?",
    "choices": [
      "22 + 23i",
      "10 + 12i",
      "-2 + 7i",
      "-2 + 23i"
    ],
    "answer": 3,
    "okMsg": "i² = -1이므로 실수부 10-12=-2, 허수부 15+8=23입니다.",
    "explanationHtml": "i² = -1이므로 실수부 10-12=-2, 허수부 15+8=23입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "복소수 곱셈 <code>(2 + 2i)(2 + 5i)</code>의 결과는?",
    "choices": [
      "14 + 14i",
      "-6 + 14i",
      "-6 + 6i",
      "4 + 10i"
    ],
    "answer": 1,
    "okMsg": "i² = -1이므로 실수부 4-10=-6, 허수부 10+4=14입니다.",
    "explanationHtml": "i² = -1이므로 실수부 4-10=-6, 허수부 10+4=14입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "복소수 <code>z = 1 + 2i</code>와 그 켤레복소수 <code>z̄</code>의 곱 <code>z · z̄</code>의 값은?",
    "choices": [
      "3",
      "5",
      "-3",
      "4"
    ],
    "answer": 1,
    "okMsg": "(1+2i)(1-2i) = 1² + 2² = 5입니다.",
    "explanationHtml": "(1+2i)(1-2i) = 1² + 2² = 5입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "복소수 <code>z = 4 + 5i</code>와 그 켤레복소수 <code>z̄</code>의 곱 <code>z · z̄</code>의 값은?",
    "choices": [
      "-9",
      "41",
      "9",
      "40"
    ],
    "answer": 1,
    "okMsg": "(4+5i)(4-5i) = 4² + 5² = 41입니다.",
    "explanationHtml": "(4+5i)(4-5i) = 4² + 5² = 41입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "복소수 <code>z = 1 + 4i</code>와 그 켤레복소수 <code>z̄</code>의 곱 <code>z · z̄</code>의 값은?",
    "choices": [
      "8",
      "17",
      "5",
      "-15"
    ],
    "answer": 1,
    "okMsg": "(1+4i)(1-4i) = 1² + 4² = 17입니다.",
    "explanationHtml": "(1+4i)(1-4i) = 1² + 4² = 17입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "복소수 <code>z = 5 + 2i</code>와 그 켤레복소수 <code>z̄</code>의 곱 <code>z · z̄</code>의 값은?",
    "choices": [
      "7",
      "29",
      "20",
      "21"
    ],
    "answer": 1,
    "okMsg": "(5+2i)(5-2i) = 5² + 2² = 29입니다.",
    "explanationHtml": "(5+2i)(5-2i) = 5² + 2² = 29입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "복소수 <code>z = 2 + 7i</code>에 대해 <code>|z|² = z·z̄</code>의 값은?",
    "choices": [
      "-45",
      "53",
      "28",
      "9"
    ],
    "answer": 1,
    "okMsg": "2² + 7² = 53입니다.",
    "explanationHtml": "2² + 7² = 53입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "복소수 <code>z = 2 + 5i</code>와 그 켤레복소수 <code>z̄</code>의 곱 <code>z · z̄</code>의 값은?",
    "choices": [
      "29",
      "-21",
      "20",
      "7"
    ],
    "answer": 0,
    "okMsg": "(2+5i)(2-5i) = 2² + 5² = 29입니다.",
    "explanationHtml": "(2+5i)(2-5i) = 2² + 5² = 29입니다."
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
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 3)(x + 3)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "15",
      "9",
      "6",
      "12"
    ],
    "answer": 0,
    "okMsg": "x² + 6x + 9이므로 계수 합은 6 + 9 = 15입니다.",
    "explanationHtml": "x² + 6x + 9이므로 계수 합은 6 + 9 = 15입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 6)(x + 7)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "42",
      "13",
      "26",
      "55"
    ],
    "answer": 3,
    "okMsg": "x² + 13x + 42이므로 계수 합은 13 + 42 = 55입니다.",
    "explanationHtml": "x² + 13x + 42이므로 계수 합은 13 + 42 = 55입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 1)(x + 3)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "8",
      "7",
      "4",
      "3"
    ],
    "answer": 1,
    "okMsg": "x² + 4x + 3이므로 계수 합은 4 + 3 = 7입니다.",
    "explanationHtml": "x² + 4x + 3이므로 계수 합은 4 + 3 = 7입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 3)(x + 7)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "10",
      "21",
      "31",
      "20"
    ],
    "answer": 2,
    "okMsg": "x² + 10x + 21이므로 계수 합은 10 + 21 = 31입니다.",
    "explanationHtml": "x² + 10x + 21이므로 계수 합은 10 + 21 = 31입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "다항식 <code>(x + 4)(x + 2)</code>를 전개했을 때 상수항과 일차항 계수의 합은?",
    "choices": [
      "8",
      "14",
      "6",
      "2"
    ],
    "answer": 1,
    "okMsg": "일차항 6, 상수항 8 → 합 14입니다.",
    "explanationHtml": "일차항 6, 상수항 8 → 합 14입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 7)(x + 6)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "55",
      "13",
      "26",
      "42"
    ],
    "answer": 0,
    "okMsg": "x² + 13x + 42이므로 계수 합은 13 + 42 = 55입니다.",
    "explanationHtml": "x² + 13x + 42이므로 계수 합은 13 + 42 = 55입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "다항식 <code>(x + 4)(x + 9)</code>를 전개했을 때 상수항과 일차항 계수의 합은?",
    "choices": [
      "13",
      "23",
      "49",
      "36"
    ],
    "answer": 2,
    "okMsg": "일차항 13, 상수항 36 → 합 49입니다.",
    "explanationHtml": "일차항 13, 상수항 36 → 합 49입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 6)(x + 2)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "20",
      "8",
      "16",
      "12"
    ],
    "answer": 0,
    "okMsg": "x² + 8x + 12이므로 계수 합은 8 + 12 = 20입니다.",
    "explanationHtml": "x² + 8x + 12이므로 계수 합은 8 + 12 = 20입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 1)(x + 6)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "14",
      "13",
      "7",
      "6"
    ],
    "answer": 1,
    "okMsg": "x² + 7x + 6이므로 계수 합은 7 + 6 = 13입니다.",
    "explanationHtml": "x² + 7x + 6이므로 계수 합은 7 + 6 = 13입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 2)(x + 7)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "23",
      "9",
      "18",
      "14"
    ],
    "answer": 0,
    "okMsg": "x² + 9x + 14이므로 계수 합은 9 + 14 = 23입니다.",
    "explanationHtml": "x² + 9x + 14이므로 계수 합은 9 + 14 = 23입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 6)(x + 4)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "34",
      "10",
      "24",
      "20"
    ],
    "answer": 0,
    "okMsg": "x² + 10x + 24이므로 계수 합은 10 + 24 = 34입니다.",
    "explanationHtml": "x² + 10x + 24이므로 계수 합은 10 + 24 = 34입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 2)(x + 5)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "17",
      "7",
      "10",
      "14"
    ],
    "answer": 0,
    "okMsg": "x² + 7x + 10이므로 계수 합은 7 + 10 = 17입니다.",
    "explanationHtml": "x² + 7x + 10이므로 계수 합은 7 + 10 = 17입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 2)(x + 4)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "12",
      "8",
      "6",
      "14"
    ],
    "answer": 3,
    "okMsg": "x² + 6x + 8이므로 계수 합은 6 + 8 = 14입니다.",
    "explanationHtml": "x² + 6x + 8이므로 계수 합은 6 + 8 = 14입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 3)(x + 6)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "18",
      "9",
      "28",
      "27"
    ],
    "answer": 3,
    "okMsg": "x² + 9x + 18이므로 계수 합은 9 + 18 = 27입니다.",
    "explanationHtml": "x² + 9x + 18이므로 계수 합은 9 + 18 = 27입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>(x + 3)(x + 5)</code>를 전개했을 때 <code>x</code>의 계수와 상수항의 합은?",
    "choices": [
      "8",
      "15",
      "16",
      "23"
    ],
    "answer": 3,
    "okMsg": "x² + 8x + 15이므로 계수 합은 8 + 15 = 23입니다.",
    "explanationHtml": "x² + 8x + 15이므로 계수 합은 8 + 15 = 23입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>x + y = 8</code>, <code>xy = 6</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "58",
      "64",
      "76",
      "52"
    ],
    "answer": 3,
    "okMsg": "x² + y² = (x+y)² - 2xy = 64 - 12 = 52입니다.",
    "explanationHtml": "x² + y² = (x+y)² - 2xy = 64 - 12 = 52입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>x + y = 11</code>, <code>xy = 5</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "111",
      "131",
      "121",
      "116"
    ],
    "answer": 0,
    "okMsg": "x² + y² = (x+y)² - 2xy = 121 - 10 = 111입니다.",
    "explanationHtml": "x² + y² = (x+y)² - 2xy = 121 - 10 = 111입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>x + y = 4</code>, <code>xy = 2</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "14",
      "20",
      "12",
      "16"
    ],
    "answer": 2,
    "okMsg": "x² + y² = (x+y)² - 2xy = 16 - 4 = 12입니다.",
    "explanationHtml": "x² + y² = (x+y)² - 2xy = 16 - 4 = 12입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>x + y = 9</code>, <code>xy = 5</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "71",
      "91",
      "81",
      "76"
    ],
    "answer": 0,
    "okMsg": "x² + y² = (x+y)² - 2xy = 81 - 10 = 71입니다.",
    "explanationHtml": "x² + y² = (x+y)² - 2xy = 81 - 10 = 71입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>x + y = 11</code>, <code>xy = 4</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "117",
      "129",
      "121",
      "113"
    ],
    "answer": 3,
    "okMsg": "x² + y² = (x+y)² - 2xy = 121 - 8 = 113입니다.",
    "explanationHtml": "x² + y² = (x+y)² - 2xy = 121 - 8 = 113입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>x + y = 7</code>, <code>xy = 1</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "51",
      "47",
      "49",
      "48"
    ],
    "answer": 1,
    "okMsg": "x² + y² = (x+y)² - 2xy = 49 - 2 = 47입니다.",
    "explanationHtml": "x² + y² = (x+y)² - 2xy = 49 - 2 = 47입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>x + y = 8</code>, <code>xy = 2</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "62",
      "68",
      "64",
      "60"
    ],
    "answer": 3,
    "okMsg": "x² + y² = (x+y)² - 2xy = 64 - 4 = 60입니다.",
    "explanationHtml": "x² + y² = (x+y)² - 2xy = 64 - 4 = 60입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>x + y = 10</code>, <code>xy = 5</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "110",
      "100",
      "90",
      "95"
    ],
    "answer": 2,
    "okMsg": "x² + y² = (x+y)² - 2xy = 100 - 10 = 90입니다.",
    "explanationHtml": "x² + y² = (x+y)² - 2xy = 100 - 10 = 90입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>x + y = 7</code>, <code>xy = 2</code>일 때 <code>x² + y²</code>의 값은?",
    "choices": [
      "45",
      "53",
      "47",
      "49"
    ],
    "answer": 0,
    "okMsg": "x² + y² = (x+y)² - 2xy = 49 - 4 = 45입니다.",
    "explanationHtml": "x² + y² = (x+y)² - 2xy = 49 - 4 = 45입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다항식 <code>f(x) = 2x³ + (1)x + (-2)</code>를 <code>x - 1</code>로 나눈 나머지는?",
    "choices": [
      "2",
      "1",
      "0",
      "-1"
    ],
    "answer": 1,
    "okMsg": "나머지 정리에 의해 f(1) = 2·1 + (1)·1 + (-2) = 1입니다.",
    "explanationHtml": "나머지 정리에 의해 f(1) = 2·1 + (1)·1 + (-2) = 1입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다항식 <code>f(x) = 1x³ + (-5)x + (2)</code>를 <code>x - 2</code>로 나눈 나머지는?",
    "choices": [
      "-4",
      "-2",
      "0",
      "2"
    ],
    "answer": 2,
    "okMsg": "나머지 정리에 의해 f(2) = 1·8 + (-5)·2 + (2) = 0입니다.",
    "explanationHtml": "나머지 정리에 의해 f(2) = 1·8 + (-5)·2 + (2) = 0입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다항식 <code>f(x) = 4x³ + (-4)x + (6)</code>를 <code>x - 1</code>로 나눈 나머지는?",
    "choices": [
      "5",
      "7",
      "6",
      "-6"
    ],
    "answer": 2,
    "okMsg": "나머지 정리에 의해 f(1) = 4·1 + (-4)·1 + (6) = 6입니다.",
    "explanationHtml": "나머지 정리에 의해 f(1) = 4·1 + (-4)·1 + (6) = 6입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다항식 <code>f(x) = 2x³ + (-2)x + (-5)</code>를 <code>x - 2</code>로 나눈 나머지는?",
    "choices": [
      "7",
      "5",
      "-1",
      "9"
    ],
    "answer": 0,
    "okMsg": "나머지 정리에 의해 f(2) = 2·8 + (-2)·2 + (-5) = 7입니다.",
    "explanationHtml": "나머지 정리에 의해 f(2) = 2·8 + (-2)·2 + (-5) = 7입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다항식 <code>f(x) = 4x³ + (2)x + (2)</code>를 <code>x - 4</code>로 나눈 나머지는?",
    "choices": [
      "266",
      "74",
      "270",
      "262"
    ],
    "answer": 0,
    "okMsg": "나머지 정리에 의해 f(4) = 4·64 + (2)·4 + (2) = 266입니다.",
    "explanationHtml": "나머지 정리에 의해 f(4) = 4·64 + (2)·4 + (2) = 266입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다항식 <code>f(x) = 2x³ + (-3)x + (-3)</code>를 <code>x - 2</code>로 나눈 나머지는?",
    "choices": [
      "9",
      "7",
      "-1",
      "5"
    ],
    "answer": 1,
    "okMsg": "나머지 정리에 의해 f(2) = 2·8 + (-3)·2 + (-3) = 7입니다.",
    "explanationHtml": "나머지 정리에 의해 f(2) = 2·8 + (-3)·2 + (-3) = 7입니다."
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
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/5 + 1/2</code>를 기약분수로 나타내면?",
    "choices": [
      "2/5",
      "1/10",
      "2/7",
      "7/10"
    ],
    "answer": 3,
    "okMsg": "통분하면 (2+5)/(10) = 7/10입니다.",
    "explanationHtml": "통분하면 (2+5)/(10) = 7/10입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/2 + 1/3</code>를 기약분수로 나타내면?",
    "choices": [
      "2/5",
      "5/6",
      "1/3",
      "1/6"
    ],
    "answer": 1,
    "okMsg": "통분하면 (3+2)/(6) = 5/6입니다.",
    "explanationHtml": "통분하면 (3+2)/(6) = 5/6입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/6 + 1/2</code>를 기약분수로 나타내면?",
    "choices": [
      "5/12",
      "1/12",
      "2/8",
      "2/3"
    ],
    "answer": 3,
    "okMsg": "통분하면 (2+6)/(12) = 2/3입니다.",
    "explanationHtml": "통분하면 (2+6)/(12) = 2/3입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/3 + 1/7</code>를 기약분수로 나타내면?",
    "choices": [
      "1/21",
      "10/21",
      "2/10",
      "5/21"
    ],
    "answer": 1,
    "okMsg": "통분하면 (7+3)/(21) = 10/21입니다.",
    "explanationHtml": "통분하면 (7+3)/(21) = 10/21입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/6 + 1/5</code>를 기약분수로 나타내면?",
    "choices": [
      "11/30",
      "1/30",
      "1/15",
      "2/11"
    ],
    "answer": 0,
    "okMsg": "통분하면 (5+6)/(30) = 11/30입니다.",
    "explanationHtml": "통분하면 (5+6)/(30) = 11/30입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/1 + 1/3</code>를 기약분수로 나타내면?",
    "choices": [
      "4/3",
      "1",
      "2/4",
      "1/3"
    ],
    "answer": 0,
    "okMsg": "통분하면 (3+1)/(3) = 4/3입니다.",
    "explanationHtml": "통분하면 (3+1)/(3) = 4/3입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/5 + 1/4</code>를 기약분수로 나타내면?",
    "choices": [
      "1/10",
      "1/20",
      "9/20",
      "2/9"
    ],
    "answer": 2,
    "okMsg": "통분하면 (4+5)/(20) = 9/20입니다.",
    "explanationHtml": "통분하면 (4+5)/(20) = 9/20입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/3 + 1/2</code>를 기약분수로 나타내면?",
    "choices": [
      "2/5",
      "5/6",
      "1/6",
      "1/3"
    ],
    "answer": 1,
    "okMsg": "통분하면 (2+3)/(6) = 5/6입니다.",
    "explanationHtml": "통분하면 (2+3)/(6) = 5/6입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/1 + 1/6</code>를 기약분수로 나타내면?",
    "choices": [
      "2/7",
      "1/6",
      "7/6",
      "1"
    ],
    "answer": 2,
    "okMsg": "통분하면 (6+1)/(6) = 7/6입니다.",
    "explanationHtml": "통분하면 (6+1)/(6) = 7/6입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/4 + 1/5</code>를 기약분수로 나타내면?",
    "choices": [
      "2/9",
      "9/20",
      "1/20",
      "1/10"
    ],
    "answer": 1,
    "okMsg": "통분하면 (5+4)/(20) = 9/20입니다.",
    "explanationHtml": "통분하면 (5+4)/(20) = 9/20입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/4 + 1/6</code>를 기약분수로 나타내면?",
    "choices": [
      "2/10",
      "5/12",
      "1/8",
      "1/24"
    ],
    "answer": 1,
    "okMsg": "통분하면 (6+4)/(24) = 5/12입니다.",
    "explanationHtml": "통분하면 (6+4)/(24) = 5/12입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/4 + 1/7</code>를 기약분수로 나타내면?",
    "choices": [
      "2/11",
      "1/7",
      "11/28",
      "1/28"
    ],
    "answer": 2,
    "okMsg": "통분하면 (7+4)/(28) = 11/28입니다.",
    "explanationHtml": "통분하면 (7+4)/(28) = 11/28입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "부분분수 합 <code>∑<sub>k=1</sub><sup>18</sup> 1/(k(k+1))</code>의 값은?",
    "choices": [
      "19/18",
      "1/19",
      "18/19",
      "17/18"
    ],
    "answer": 2,
    "okMsg": "망원 소거 결과 1 - 1/19 = 18/19입니다.",
    "explanationHtml": "망원 소거 결과 1 - 1/19 = 18/19입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/1 + 1/7</code>를 기약분수로 나타내면?",
    "choices": [
      "8/7",
      "1/7",
      "1",
      "2/8"
    ],
    "answer": 0,
    "okMsg": "통분하면 (7+1)/(7) = 8/7입니다.",
    "explanationHtml": "통분하면 (7+1)/(7) = 8/7입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "유리수 합 <code>1/4 + 1/4</code>를 기약분수로 나타내면?",
    "choices": [
      "1/2 (+1)",
      "1/16",
      "1/2",
      "2/8"
    ],
    "answer": 2,
    "okMsg": "통분하면 (4+4)/(16) = 1/2입니다.",
    "explanationHtml": "통분하면 (4+4)/(16) = 1/2입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "부분분수 공식 <code>1/(k(k+1)) = 1/k - 1/(k+1)</code>을 이용해 <code>1/(5·6)</code>을 계산하면?",
    "choices": [
      "1/35",
      "1/6",
      "1/30",
      "1/15"
    ],
    "answer": 2,
    "okMsg": "1/5 - 1/6 = 1/30 = 1/30입니다.",
    "explanationHtml": "1/5 - 1/6 = 1/30 = 1/30입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "부분분수 공식 <code>1/(k(k+1)) = 1/k - 1/(k+1)</code>을 이용해 <code>1/(2·3)</code>을 계산하면?",
    "choices": [
      "1/6",
      "1/3",
      "1/6 (+1)",
      "1/8"
    ],
    "answer": 0,
    "okMsg": "1/2 - 1/3 = 1/6 = 1/6입니다.",
    "explanationHtml": "1/2 - 1/3 = 1/6 = 1/6입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "부분분수 공식 <code>1/(k(k+1)) = 1/k - 1/(k+1)</code>을 이용해 <code>1/(7·8)</code>을 계산하면?",
    "choices": [
      "1/8",
      "1/56",
      "1/28",
      "1/63"
    ],
    "answer": 1,
    "okMsg": "1/7 - 1/8 = 1/56 = 1/56입니다.",
    "explanationHtml": "1/7 - 1/8 = 1/56 = 1/56입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "부분분수 공식 <code>1/(k(k+1)) = 1/k - 1/(k+1)</code>을 이용해 <code>1/(8·9)</code>을 계산하면?",
    "choices": [
      "1/36",
      "1/72",
      "1/9",
      "1/80"
    ],
    "answer": 1,
    "okMsg": "1/8 - 1/9 = 1/72 = 1/72입니다.",
    "explanationHtml": "1/8 - 1/9 = 1/72 = 1/72입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "부분분수 공식 <code>1/(k(k+1)) = 1/k - 1/(k+1)</code>을 이용해 <code>1/(3·4)</code>을 계산하면?",
    "choices": [
      "1/12",
      "1/4",
      "1/15",
      "1/6"
    ],
    "answer": 0,
    "okMsg": "1/3 - 1/4 = 1/12 = 1/12입니다.",
    "explanationHtml": "1/3 - 1/4 = 1/12 = 1/12입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "부분분수 합 <code>∑<sub>k=1</sub><sup>22</sup> 1/(k(k+1))</code>의 값은?",
    "choices": [
      "1/23",
      "23/22",
      "21/22",
      "22/23"
    ],
    "answer": 3,
    "okMsg": "망원 소거 결과 1 - 1/23 = 22/23입니다.",
    "explanationHtml": "망원 소거 결과 1 - 1/23 = 22/23입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "부분분수 합 <code>∑<sub>k=1</sub><sup>20</sup> 1/(k(k+1))</code>의 값은?",
    "choices": [
      "19/20",
      "20/21",
      "1/21",
      "21/20"
    ],
    "answer": 1,
    "okMsg": "망원 소거 결과 1 - 1/21 = 20/21입니다.",
    "explanationHtml": "망원 소거 결과 1 - 1/21 = 20/21입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "부분분수 합 <code>∑<sub>k=1</sub><sup>26</sup> 1/(k(k+1))</code>의 값은?",
    "choices": [
      "1/27",
      "26/27",
      "27/26",
      "25/26"
    ],
    "answer": 1,
    "okMsg": "망원 소거 결과 1 - 1/27 = 26/27입니다.",
    "explanationHtml": "망원 소거 결과 1 - 1/27 = 26/27입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "부분분수 공식 <code>1/(k(k+1)) = 1/k - 1/(k+1)</code>을 이용해 <code>1/(6·7)</code>을 계산하면?",
    "choices": [
      "1/7",
      "1/21",
      "1/42",
      "1/48"
    ],
    "answer": 2,
    "okMsg": "1/6 - 1/7 = 1/42 = 1/42입니다.",
    "explanationHtml": "1/6 - 1/7 = 1/42 = 1/42입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "부분분수 합 <code>1/(1·2) + 1/(2·3) + ... + 1/(10·11)</code>의 값은?",
    "choices": [
      "1/11",
      "10/11",
      "11/10",
      "9/10"
    ],
    "answer": 1,
    "okMsg": "망원 소거하면 1 - 1/11 = 10/11입니다.",
    "explanationHtml": "망원 소거하면 1 - 1/11 = 10/11입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "부분분수 합 <code>1/(1·2) + 1/(2·3) + ... + 1/(5·6)</code>의 값은?",
    "choices": [
      "1/6",
      "5/6",
      "4/5",
      "6/5"
    ],
    "answer": 1,
    "okMsg": "망원 소거하면 1 - 1/6 = 5/6입니다.",
    "explanationHtml": "망원 소거하면 1 - 1/6 = 5/6입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "부분분수 합 <code>1/(1·2) + 1/(2·3) + ... + 1/(12·13)</code>의 값은?",
    "choices": [
      "12/13",
      "11/12",
      "13/12",
      "1/13"
    ],
    "answer": 0,
    "okMsg": "망원 소거하면 1 - 1/13 = 12/13입니다.",
    "explanationHtml": "망원 소거하면 1 - 1/13 = 12/13입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "부분분수 합 <code>∑<sub>k=1</sub><sup>15</sup> 1/(k(k+1))</code>의 값은?",
    "choices": [
      "14/15",
      "15/16",
      "1/16",
      "16/15"
    ],
    "answer": 1,
    "okMsg": "망원 소거 결과 1 - 1/16 = 15/16입니다.",
    "explanationHtml": "망원 소거 결과 1 - 1/16 = 15/16입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "부분분수 합 <code>1/(1·2) + 1/(2·3) + ... + 1/(6·7)</code>의 값은?",
    "choices": [
      "1/7",
      "5/6",
      "6/7",
      "7/6"
    ],
    "answer": 2,
    "okMsg": "망원 소거하면 1 - 1/7 = 6/7입니다.",
    "explanationHtml": "망원 소거하면 1 - 1/7 = 6/7입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "부분분수 합 <code>1/(1·2) + 1/(2·3) + ... + 1/(7·8)</code>의 값은?",
    "choices": [
      "6/7",
      "7/8",
      "1/8",
      "8/7"
    ],
    "answer": 1,
    "okMsg": "망원 소거하면 1 - 1/8 = 7/8입니다.",
    "explanationHtml": "망원 소거하면 1 - 1/8 = 7/8입니다."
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
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 3x + 2</code>를 인수분해한 결과는?",
    "choices": [
      "(x + 2)(x - 1)",
      "(x + 3)(x + 1)",
      "(x + 2)(x + 1)",
      "(x - 2)(x - 1)"
    ],
    "answer": 2,
    "okMsg": "합이 3, 곱이 2인 두 수는 2, 1이므로 (x+2)(x+1)입니다.",
    "explanationHtml": "합이 3, 곱이 2인 두 수는 2, 1이므로 (x+2)(x+1)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 9x + 20</code>를 인수분해한 결과는?",
    "choices": [
      "(x + 5)(x + 4)",
      "(x + 5)(x - 4)",
      "(x + 9)(x + 1)",
      "(x - 5)(x - 4)"
    ],
    "answer": 0,
    "okMsg": "합이 9, 곱이 20인 두 수는 5, 4이므로 (x+5)(x+4)입니다.",
    "explanationHtml": "합이 9, 곱이 20인 두 수는 5, 4이므로 (x+5)(x+4)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 8x + 7</code>를 인수분해한 결과는?",
    "choices": [
      "(x + 7)(x - 1)",
      "(x - 7)(x - 1)",
      "(x + 7)(x + 1)",
      "(x + 8)(x + 1)"
    ],
    "answer": 2,
    "okMsg": "합이 8, 곱이 7인 두 수는 7, 1이므로 (x+7)(x+1)입니다.",
    "explanationHtml": "합이 8, 곱이 7인 두 수는 7, 1이므로 (x+7)(x+1)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 8x + 15</code>를 인수분해한 결과는?",
    "choices": [
      "(x - 5)(x - 3)",
      "(x + 5)(x + 3)",
      "(x + 8)(x + 1)",
      "(x + 5)(x - 3)"
    ],
    "answer": 1,
    "okMsg": "합이 8, 곱이 15인 두 수는 5, 3이므로 (x+5)(x+3)입니다.",
    "explanationHtml": "합이 8, 곱이 15인 두 수는 5, 3이므로 (x+5)(x+3)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 10x + 24</code>를 인수분해한 결과는?",
    "choices": [
      "(x - 6)(x - 4)",
      "(x + 6)(x + 4)",
      "(x + 10)(x + 1)",
      "(x + 6)(x - 4)"
    ],
    "answer": 1,
    "okMsg": "합이 10, 곱이 24인 두 수는 6, 4이므로 (x+6)(x+4)입니다.",
    "explanationHtml": "합이 10, 곱이 24인 두 수는 6, 4이므로 (x+6)(x+4)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 10x + 21</code>를 인수분해한 결과는?",
    "choices": [
      "(x + 10)(x + 1)",
      "(x - 7)(x - 3)",
      "(x + 7)(x + 3)",
      "(x + 7)(x - 3)"
    ],
    "answer": 2,
    "okMsg": "합이 10, 곱이 21인 두 수는 7, 3이므로 (x+7)(x+3)입니다.",
    "explanationHtml": "합이 10, 곱이 21인 두 수는 7, 3이므로 (x+7)(x+3)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "이차식 <code>x² + 16x + 28</code>를 인수분해하면?",
    "choices": [
      "(x + 16)(x + 1)",
      "(x + 14)(x + 2)",
      "(x + 14)(x - 2)",
      "(x - 14)(x - 2)"
    ],
    "answer": 1,
    "okMsg": "합 16, 곱 28인 두 수는 14, 2입니다.",
    "explanationHtml": "합 16, 곱 28인 두 수는 14, 2입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 14x + 49</code>를 인수분해한 결과는?",
    "choices": [
      "(x + 14)(x + 1)",
      "(x + 7)(x + 7)",
      "(x - 7)(x - 7)",
      "(x + 7)(x - 7)"
    ],
    "answer": 1,
    "okMsg": "합이 14, 곱이 49인 두 수는 7, 7이므로 (x+7)(x+7)입니다.",
    "explanationHtml": "합이 14, 곱이 49인 두 수는 7, 7이므로 (x+7)(x+7)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "이차식 <code>x² + 10x + 16</code>를 인수분해하면?",
    "choices": [
      "(x - 2)(x - 8)",
      "(x + 10)(x + 1)",
      "(x + 2)(x + 8)",
      "(x + 2)(x - 8)"
    ],
    "answer": 2,
    "okMsg": "합 10, 곱 16인 두 수는 2, 8입니다.",
    "explanationHtml": "합 10, 곱 16인 두 수는 2, 8입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 13x + 42</code>를 인수분해한 결과는?",
    "choices": [
      "(x + 6)(x + 7)",
      "(x + 13)(x + 1)",
      "(x + 6)(x - 7)",
      "(x - 6)(x - 7)"
    ],
    "answer": 0,
    "okMsg": "합이 13, 곱이 42인 두 수는 6, 7이므로 (x+6)(x+7)입니다.",
    "explanationHtml": "합이 13, 곱이 42인 두 수는 6, 7이므로 (x+6)(x+7)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "이차식 <code>x² + 19x + 88</code>를 인수분해하면?",
    "choices": [
      "(x + 11)(x + 8)",
      "(x + 19)(x + 1)",
      "(x - 11)(x - 8)",
      "(x + 11)(x - 8)"
    ],
    "answer": 0,
    "okMsg": "합 19, 곱 88인 두 수는 11, 8입니다.",
    "explanationHtml": "합 19, 곱 88인 두 수는 11, 8입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 6x + 8</code>를 인수분해한 결과는?",
    "choices": [
      "(x + 2)(x - 4)",
      "(x + 6)(x + 1)",
      "(x + 2)(x + 4)",
      "(x - 2)(x - 4)"
    ],
    "answer": 2,
    "okMsg": "합이 6, 곱이 8인 두 수는 2, 4이므로 (x+2)(x+4)입니다.",
    "explanationHtml": "합이 6, 곱이 8인 두 수는 2, 4이므로 (x+2)(x+4)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 5x + 4</code>를 인수분해한 결과는?",
    "choices": [
      "(x + 4)(x - 1)",
      "(x - 4)(x - 1)",
      "(x + 4)(x + 1)",
      "(x + 5)(x + 1)"
    ],
    "answer": 2,
    "okMsg": "합이 5, 곱이 4인 두 수는 4, 1이므로 (x+4)(x+1)입니다.",
    "explanationHtml": "합이 5, 곱이 4인 두 수는 4, 1이므로 (x+4)(x+1)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "이차식 <code>x² + 14x + 45</code>를 인수분해하면?",
    "choices": [
      "(x - 9)(x - 5)",
      "(x + 9)(x + 5)",
      "(x + 9)(x - 5)",
      "(x + 14)(x + 1)"
    ],
    "answer": 1,
    "okMsg": "합 14, 곱 45인 두 수는 9, 5입니다.",
    "explanationHtml": "합 14, 곱 45인 두 수는 9, 5입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>x² + 12x + 35</code>를 인수분해한 결과는?",
    "choices": [
      "(x - 5)(x - 7)",
      "(x + 5)(x - 7)",
      "(x + 5)(x + 7)",
      "(x + 12)(x + 1)"
    ],
    "answer": 2,
    "okMsg": "합이 12, 곱이 35인 두 수는 5, 7이므로 (x+5)(x+7)입니다.",
    "explanationHtml": "합이 12, 곱이 35인 두 수는 5, 7이므로 (x+5)(x+7)입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "합차 공식을 이용해 <code>x² - 36</code>를 인수분해하면?",
    "choices": [
      "(x + 36)(x - 1)",
      "(x + 6)(x - 6)",
      "(x - 6)²",
      "(x + 6)²"
    ],
    "answer": 1,
    "okMsg": "a² - b² = (a+b)(a-b)이므로 (x+6)(x-6)입니다.",
    "explanationHtml": "a² - b² = (a+b)(a-b)이므로 (x+6)(x-6)입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "합차 공식을 이용해 <code>x² - 4</code>를 인수분해하면?",
    "choices": [
      "(x + 2)(x - 2)",
      "(x + 4)(x - 1)",
      "(x - 2)²",
      "(x + 2)²"
    ],
    "answer": 0,
    "okMsg": "a² - b² = (a+b)(a-b)이므로 (x+2)(x-2)입니다.",
    "explanationHtml": "a² - b² = (a+b)(a-b)이므로 (x+2)(x-2)입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "합차 공식을 이용해 <code>x² - 9</code>를 인수분해하면?",
    "choices": [
      "(x - 3)²",
      "(x + 9)(x - 1)",
      "(x + 3)(x - 3)",
      "(x + 3)²"
    ],
    "answer": 2,
    "okMsg": "a² - b² = (a+b)(a-b)이므로 (x+3)(x-3)입니다.",
    "explanationHtml": "a² - b² = (a+b)(a-b)이므로 (x+3)(x-3)입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "합차 공식을 이용해 <code>x² - 81</code>를 인수분해하면?",
    "choices": [
      "(x + 81)(x - 1)",
      "(x + 9)²",
      "(x + 9)(x - 9)",
      "(x - 9)²"
    ],
    "answer": 2,
    "okMsg": "a² - b² = (a+b)(a-b)이므로 (x+9)(x-9)입니다.",
    "explanationHtml": "a² - b² = (a+b)(a-b)이므로 (x+9)(x-9)입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "합차 공식을 이용해 <code>x² - 64</code>를 인수분해하면?",
    "choices": [
      "(x + 8)(x - 8)",
      "(x + 64)(x - 1)",
      "(x + 8)²",
      "(x - 8)²"
    ],
    "answer": 0,
    "okMsg": "a² - b² = (a+b)(a-b)이므로 (x+8)(x-8)입니다.",
    "explanationHtml": "a² - b² = (a+b)(a-b)이므로 (x+8)(x-8)입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "이차식 <code>x² + 9x + 8</code>를 인수분해하면?",
    "choices": [
      "(x - 1)(x - 8)",
      "(x + 9)(x + 1)",
      "(x + 1)(x + 8)",
      "(x + 1)(x - 8)"
    ],
    "answer": 2,
    "okMsg": "합 9, 곱 8인 두 수는 1, 8입니다.",
    "explanationHtml": "합 9, 곱 8인 두 수는 1, 8입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "이차식 <code>x² + 20x + 51</code>를 인수분해하면?",
    "choices": [
      "(x + 17)(x - 3)",
      "(x + 20)(x + 1)",
      "(x - 17)(x - 3)",
      "(x + 17)(x + 3)"
    ],
    "answer": 3,
    "okMsg": "합 20, 곱 51인 두 수는 17, 3입니다.",
    "explanationHtml": "합 20, 곱 51인 두 수는 17, 3입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "이차식 <code>x² + 30x + 216</code>를 인수분해하면?",
    "choices": [
      "(x + 30)(x + 1)",
      "(x + 18)(x - 12)",
      "(x + 18)(x + 12)",
      "(x - 18)(x - 12)"
    ],
    "answer": 2,
    "okMsg": "합 30, 곱 216인 두 수는 18, 12입니다.",
    "explanationHtml": "합 30, 곱 216인 두 수는 18, 12입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "합차 공식을 이용해 <code>x² - 49</code>를 인수분해하면?",
    "choices": [
      "(x + 49)(x - 1)",
      "(x + 7)²",
      "(x + 7)(x - 7)",
      "(x - 7)²"
    ],
    "answer": 2,
    "okMsg": "a² - b² = (a+b)(a-b)이므로 (x+7)(x-7)입니다.",
    "explanationHtml": "a² - b² = (a+b)(a-b)이므로 (x+7)(x-7)입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "삼차식 <code>f(x) = x³ - 2x² + x - 2</code>이 <code>x - k</code>로 나누어떨어지는 실수 <code>k</code>는?",
    "choices": [
      "3",
      "2",
      "1",
      "-2"
    ],
    "answer": 1,
    "okMsg": "f(2) = 8 - 8 + 2 - 2 = 0이므로 인수정리에 의해 k = 2입니다.",
    "explanationHtml": "f(2) = 8 - 8 + 2 - 2 = 0이므로 인수정리에 의해 k = 2입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "삼차식 <code>f(x) = x³ - 3x² + x - 3</code>이 <code>x - k</code>로 나누어떨어지는 실수 <code>k</code>는?",
    "choices": [
      "-3",
      "3",
      "4",
      "1"
    ],
    "answer": 1,
    "okMsg": "f(3) = 27 - 27 + 3 - 3 = 0이므로 인수정리에 의해 k = 3입니다.",
    "explanationHtml": "f(3) = 27 - 27 + 3 - 3 = 0이므로 인수정리에 의해 k = 3입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "이차식 <code>x² + 7x + 12</code>를 인수분해하면?",
    "choices": [
      "(x + 7)(x + 1)",
      "(x + 3)(x + 4)",
      "(x + 3)(x - 4)",
      "(x - 3)(x - 4)"
    ],
    "answer": 1,
    "okMsg": "합 7, 곱 12인 두 수는 3, 4입니다.",
    "explanationHtml": "합 7, 곱 12인 두 수는 3, 4입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "이차식 <code>x² + 18x + 17</code>를 인수분해하면?",
    "choices": [
      "(x + 17)(x + 1)",
      "(x + 17)(x - 1)",
      "(x + 18)(x + 1)",
      "(x - 17)(x - 1)"
    ],
    "answer": 0,
    "okMsg": "합 18, 곱 17인 두 수는 17, 1입니다.",
    "explanationHtml": "합 18, 곱 17인 두 수는 17, 1입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "삼차식 <code>f(x) = x³ - 4x² + x - 4</code>이 <code>x - k</code>로 나누어떨어지는 실수 <code>k</code>는?",
    "choices": [
      "5",
      "1",
      "4",
      "-4"
    ],
    "answer": 2,
    "okMsg": "f(4) = 64 - 64 + 4 - 4 = 0이므로 인수정리에 의해 k = 4입니다.",
    "explanationHtml": "f(4) = 64 - 64 + 4 - 4 = 0이므로 인수정리에 의해 k = 4입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "삼차식 <code>f(x) = x³ - 1x² + x - 1</code>이 <code>x - k</code>로 나누어떨어지는 실수 <code>k</code>는?",
    "choices": [
      "-1",
      "2",
      "0",
      "1"
    ],
    "answer": 3,
    "okMsg": "f(1) = 1 - 1 + 1 - 1 = 0이므로 인수정리에 의해 k = 1입니다.",
    "explanationHtml": "f(1) = 1 - 1 + 1 - 1 = 0이므로 인수정리에 의해 k = 1입니다."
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
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (0)x + (-1) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "1",
      "-1",
      "2",
      "0"
    ],
    "answer": 3,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = 0입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = 0입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (2)x + (1) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-2",
      "2",
      "1",
      "-1"
    ],
    "answer": 1,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = 2입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = 2입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (0)x + (-9) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "0",
      "-9",
      "2",
      "9"
    ],
    "answer": 0,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = 0입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = 0입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (7)x + (12) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "7",
      "-12",
      "-7",
      "12"
    ],
    "answer": 0,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = 7입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = 7입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (5)x + (4) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-5",
      "4",
      "-4",
      "5"
    ],
    "answer": 3,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = 5입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = 5입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (-3)x + (2) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-2",
      "3",
      "-3",
      "2"
    ],
    "answer": 2,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = -3입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = -3입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (-5)x + (6) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-6",
      "5",
      "6",
      "-5"
    ],
    "answer": 3,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = -5입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = -5입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (-3)x + (-18) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-18",
      "18",
      "-3",
      "3"
    ],
    "answer": 2,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = -3입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = -3입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (3)x + (-10) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-3",
      "3",
      "10",
      "-10"
    ],
    "answer": 1,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = 3입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = 3입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (-3)x + (-10) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-10",
      "-3",
      "10",
      "3"
    ],
    "answer": 1,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = -3입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = -3입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (-2)x + (-24) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "24",
      "2",
      "-2",
      "-24"
    ],
    "answer": 2,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = -2입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = -2입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (-6)x + (0) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "3",
      "6",
      "0",
      "-6"
    ],
    "answer": 3,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = -6입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = -6입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (2)x + (-3) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-2",
      "-3",
      "2",
      "3"
    ],
    "answer": 2,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = 2입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = 2입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (-1)x + (-20) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-1",
      "20",
      "1",
      "-20"
    ],
    "answer": 0,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = -1입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = -1입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "이차방정식 <code>x² - (8)x + (15) = 0</code>의 두 근의 합 <code>α + β</code>는?",
    "choices": [
      "-8",
      "-15",
      "8",
      "15"
    ],
    "answer": 2,
    "okMsg": "근과 계수의 관계에 의해 α + β = -b/a = 8입니다.",
    "explanationHtml": "근과 계수의 관계에 의해 α + β = -b/a = 8입니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>3x² + (-5)x + (2) = 0</code>의 판별식 <code>D = 1</code>일 때 근의 판별은?",
    "choices": [
      "중근(실근 1개)",
      "서로 다른 두 실근",
      "서로 다른 두 허근",
      "해가 무수히 많다"
    ],
    "answer": 1,
    "okMsg": "D = 1이므로 서로 다른 두 실근을 갖습니다.",
    "explanationHtml": "D = 1이므로 서로 다른 두 실근을 갖습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>2x² + (-6)x + (0) = 0</code>의 판별식 <code>D = 36</code>일 때 근의 판별은?",
    "choices": [
      "해가 무수히 많다",
      "중근(실근 1개)",
      "서로 다른 두 실근",
      "서로 다른 두 허근"
    ],
    "answer": 2,
    "okMsg": "D = 36이므로 서로 다른 두 실근을 갖습니다.",
    "explanationHtml": "D = 36이므로 서로 다른 두 실근을 갖습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>3x² + (-4)x + (-4) = 0</code>의 판별식 <code>D = 64</code>일 때 근의 판별은?",
    "choices": [
      "해가 무수히 많다",
      "중근(실근 1개)",
      "서로 다른 두 실근",
      "서로 다른 두 허근"
    ],
    "answer": 2,
    "okMsg": "D = 64이므로 서로 다른 두 실근을 갖습니다.",
    "explanationHtml": "D = 64이므로 서로 다른 두 실근을 갖습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>2x² + (1)x + (0) = 0</code>의 판별식 <code>D = 1</code>일 때 근의 판별은?",
    "choices": [
      "중근(실근 1개)",
      "서로 다른 두 실근",
      "해가 무수히 많다",
      "서로 다른 두 허근"
    ],
    "answer": 1,
    "okMsg": "D = 1이므로 서로 다른 두 실근을 갖습니다.",
    "explanationHtml": "D = 1이므로 서로 다른 두 실근을 갖습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>2x² + (-3)x + (3) = 0</code>의 판별식 <code>D = -15</code>일 때 근의 판별은?",
    "choices": [
      "서로 다른 두 실근",
      "중근(실근 1개)",
      "서로 다른 두 허근",
      "해가 무수히 많다"
    ],
    "answer": 2,
    "okMsg": "D = -15이므로 서로 다른 두 허근을 갖습니다.",
    "explanationHtml": "D = -15이므로 서로 다른 두 허근을 갖습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>3x² + (5)x + (-2) = 0</code>의 판별식 <code>D = 49</code>일 때 근의 판별은?",
    "choices": [
      "해가 무수히 많다",
      "서로 다른 두 실근",
      "중근(실근 1개)",
      "서로 다른 두 허근"
    ],
    "answer": 1,
    "okMsg": "D = 49이므로 서로 다른 두 실근을 갖습니다.",
    "explanationHtml": "D = 49이므로 서로 다른 두 실근을 갖습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>3x² + (1)x + (-3) = 0</code>의 판별식 <code>D = 37</code>일 때 근의 판별은?",
    "choices": [
      "해가 무수히 많다",
      "서로 다른 두 허근",
      "중근(실근 1개)",
      "서로 다른 두 실근"
    ],
    "answer": 3,
    "okMsg": "D = 37이므로 서로 다른 두 실근을 갖습니다.",
    "explanationHtml": "D = 37이므로 서로 다른 두 실근을 갖습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>2x² + (6)x + (-2) = 0</code>의 판별식 <code>D = 52</code>일 때 근의 판별은?",
    "choices": [
      "중근(실근 1개)",
      "해가 무수히 많다",
      "서로 다른 두 허근",
      "서로 다른 두 실근"
    ],
    "answer": 3,
    "okMsg": "D = 52이므로 서로 다른 두 실근을 갖습니다.",
    "explanationHtml": "D = 52이므로 서로 다른 두 실근을 갖습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "이차방정식 <code>1x² + (5)x + (0) = 0</code>의 판별식 <code>D = 25</code>일 때 근의 판별은?",
    "choices": [
      "중근(실근 1개)",
      "해가 무수히 많다",
      "서로 다른 두 실근",
      "서로 다른 두 허근"
    ],
    "answer": 2,
    "okMsg": "D = 25이므로 서로 다른 두 실근을 갖습니다.",
    "explanationHtml": "D = 25이므로 서로 다른 두 실근을 갖습니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "<code>x² - 3x + 5 = 0</code>의 두 근 <code>α, β</code>에 대해 <code>α² + β²</code>의 값은?",
    "choices": [
      "4",
      "0",
      "19",
      "-1"
    ],
    "answer": 3,
    "okMsg": "α+β=3, αβ=5이므로 α²+β² = 3² - 2(5) = -1입니다.",
    "explanationHtml": "α+β=3, αβ=5이므로 α²+β² = 3² - 2(5) = -1입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "이차방정식 <code>x² - 28x + 187 = 0</code>의 두 근의 제곱합 <code>α² + β²</code>는?",
    "choices": [
      "1158",
      "597",
      "784",
      "410"
    ],
    "answer": 3,
    "okMsg": "(α+β)² - 2αβ = 784 - 374 = 410입니다.",
    "explanationHtml": "(α+β)² - 2αβ = 784 - 374 = 410입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "<code>x² - 8x + 5 = 0</code>의 두 근 <code>α, β</code>에 대해 <code>α² + β²</code>의 값은?",
    "choices": [
      "54",
      "59",
      "9",
      "74"
    ],
    "answer": 0,
    "okMsg": "α+β=8, αβ=5이므로 α²+β² = 8² - 2(5) = 54입니다.",
    "explanationHtml": "α+β=8, αβ=5이므로 α²+β² = 8² - 2(5) = 54입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "<code>x² - 3x + 1 = 0</code>의 두 근 <code>α, β</code>에 대해 <code>α² + β²</code>의 값은?",
    "choices": [
      "11",
      "7",
      "8",
      "-5"
    ],
    "answer": 1,
    "okMsg": "α+β=3, αβ=1이므로 α²+β² = 3² - 2(1) = 7입니다.",
    "explanationHtml": "α+β=3, αβ=1이므로 α²+β² = 3² - 2(1) = 7입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "<code>x² - 6x + 4 = 0</code>의 두 근 <code>α, β</code>에 대해 <code>α² + β²</code>의 값은?",
    "choices": [
      "44",
      "4",
      "28",
      "32"
    ],
    "answer": 2,
    "okMsg": "α+β=6, αβ=4이므로 α²+β² = 6² - 2(4) = 28입니다.",
    "explanationHtml": "α+β=6, αβ=4이므로 α²+β² = 6² - 2(4) = 28입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "<code>x² - 5x + 1 = 0</code>의 두 근 <code>α, β</code>에 대해 <code>α² + β²</code>의 값은?",
    "choices": [
      "-9",
      "24",
      "27",
      "23"
    ],
    "answer": 3,
    "okMsg": "α+β=5, αβ=1이므로 α²+β² = 5² - 2(1) = 23입니다.",
    "explanationHtml": "α+β=5, αβ=1이므로 α²+β² = 5² - 2(1) = 23입니다."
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
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = 9</code>, <code>x - y = -1</code>의 해 <code>x</code>는?",
    "choices": [
      "4",
      "6",
      "5",
      "3"
    ],
    "answer": 0,
    "okMsg": "두 식을 더하면 2x = 8이므로 x = 4입니다.",
    "explanationHtml": "두 식을 더하면 2x = 8이므로 x = 4입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = 7</code>, <code>x - y = 1</code>의 해 <code>x</code>는?",
    "choices": [
      "4",
      "6",
      "7",
      "3"
    ],
    "answer": 0,
    "okMsg": "두 식을 더하면 2x = 8이므로 x = 4입니다.",
    "explanationHtml": "두 식을 더하면 2x = 8이므로 x = 4입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = 9</code>, <code>x - y = 1</code>의 해 <code>x</code>는?",
    "choices": [
      "9",
      "4",
      "5",
      "7"
    ],
    "answer": 2,
    "okMsg": "두 식을 더하면 2x = 10이므로 x = 5입니다.",
    "explanationHtml": "두 식을 더하면 2x = 10이므로 x = 5입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = -5</code>, <code>x - y = -1</code>의 해 <code>x</code>는?",
    "choices": [
      "-1",
      "-3",
      "-4",
      "-2"
    ],
    "answer": 1,
    "okMsg": "두 식을 더하면 2x = -6이므로 x = -3입니다.",
    "explanationHtml": "두 식을 더하면 2x = -6이므로 x = -3입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = 4</code>, <code>x - y = 4</code>의 해 <code>x</code>는?",
    "choices": [
      "0",
      "3",
      "6",
      "4"
    ],
    "answer": 3,
    "okMsg": "두 식을 더하면 2x = 8이므로 x = 4입니다.",
    "explanationHtml": "두 식을 더하면 2x = 8이므로 x = 4입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = -1</code>, <code>x - y = 5</code>의 해 <code>x</code>는?",
    "choices": [
      "-3",
      "1",
      "2",
      "4"
    ],
    "answer": 2,
    "okMsg": "두 식을 더하면 2x = 4이므로 x = 2입니다.",
    "explanationHtml": "두 식을 더하면 2x = 4이므로 x = 2입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = 5</code>, <code>x - y = -5</code>의 해 <code>x</code>는?",
    "choices": [
      "-1",
      "5",
      "2",
      "0"
    ],
    "answer": 3,
    "okMsg": "두 식을 더하면 2x = 0이므로 x = 0입니다.",
    "explanationHtml": "두 식을 더하면 2x = 0이므로 x = 0입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = -3</code>, <code>x - y = 1</code>의 해 <code>x</code>는?",
    "choices": [
      "-2",
      "-1",
      "-3",
      "1"
    ],
    "answer": 1,
    "okMsg": "두 식을 더하면 2x = -2이므로 x = -1입니다.",
    "explanationHtml": "두 식을 더하면 2x = -2이므로 x = -1입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = 4</code>, <code>x - y = 2</code>의 해 <code>x</code>는?",
    "choices": [
      "5",
      "3",
      "2",
      "1"
    ],
    "answer": 1,
    "okMsg": "두 식을 더하면 2x = 6이므로 x = 3입니다.",
    "explanationHtml": "두 식을 더하면 2x = 6이므로 x = 3입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = -20</code>, <code>x - y = -4</code>의 해 <code>x</code>는?",
    "choices": [
      "-12",
      "-13",
      "-8",
      "-10"
    ],
    "answer": 0,
    "okMsg": "두 식을 더해 2로 나누면 x = -12입니다.",
    "explanationHtml": "두 식을 더해 2로 나누면 x = -12입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = 4</code>, <code>x - y = -6</code>의 해 <code>x</code>는?",
    "choices": [
      "-1",
      "-2",
      "5",
      "1"
    ],
    "answer": 0,
    "okMsg": "두 식을 더하면 2x = -2이므로 x = -1입니다.",
    "explanationHtml": "두 식을 더하면 2x = -2이므로 x = -1입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = -6</code>, <code>x - y = -18</code>의 해 <code>x</code>는?",
    "choices": [
      "6",
      "-12",
      "-13",
      "-10"
    ],
    "answer": 1,
    "okMsg": "두 식을 더해 2로 나누면 x = -12입니다.",
    "explanationHtml": "두 식을 더해 2로 나누면 x = -12입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = -3</code>, <code>x - y = 3</code>의 해 <code>x</code>는?",
    "choices": [
      "-1",
      "2",
      "0",
      "-3"
    ],
    "answer": 2,
    "okMsg": "두 식을 더하면 2x = 0이므로 x = 0입니다.",
    "explanationHtml": "두 식을 더하면 2x = 0이므로 x = 0입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = -4</code>, <code>x - y = -2</code>의 해 <code>x</code>는?",
    "choices": [
      "-2",
      "-4",
      "-3",
      "-1"
    ],
    "answer": 2,
    "okMsg": "두 식을 더하면 2x = -6이므로 x = -3입니다.",
    "explanationHtml": "두 식을 더하면 2x = -6이므로 x = -3입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "연립방정식 <code>x + y = 12</code>, <code>x - y = -8</code>의 해 <code>x</code>는?",
    "choices": [
      "10",
      "4",
      "2",
      "1"
    ],
    "answer": 2,
    "okMsg": "두 식을 더해 2로 나누면 x = 2입니다.",
    "explanationHtml": "두 식을 더해 2로 나누면 x = 2입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "삼차방정식 <code>x³ + (2)x² + (2)x + (5) = 0</code>의 세 근의 합 <code>α+β+γ</code>와 곱 <code>αβγ</code>의 합은?",
    "choices": [
      "-3",
      "3",
      "7",
      "-7"
    ],
    "answer": 3,
    "okMsg": "세 근의 합 = -2, 세 근의 곱 = -5이므로 합은 -7입니다.",
    "explanationHtml": "세 근의 합 = -2, 세 근의 곱 = -5이므로 합은 -7입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "삼차방정식 <code>x³ + (3)x² + (5)x + (3) = 0</code>의 세 근의 합 <code>α+β+γ</code>와 곱 <code>αβγ</code>의 합은?",
    "choices": [
      "0",
      "2",
      "-6",
      "6"
    ],
    "answer": 2,
    "okMsg": "세 근의 합 = -3, 세 근의 곱 = -3이므로 합은 -6입니다.",
    "explanationHtml": "세 근의 합 = -3, 세 근의 곱 = -3이므로 합은 -6입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "삼차방정식 <code>x³ + (4)x² + (-3)x + (5) = 0</code>의 세 근의 합 <code>α+β+γ</code>와 곱 <code>αβγ</code>의 합은?",
    "choices": [
      "-1",
      "9",
      "-9",
      "1"
    ],
    "answer": 2,
    "okMsg": "세 근의 합 = -4, 세 근의 곱 = -5이므로 합은 -9입니다.",
    "explanationHtml": "세 근의 합 = -4, 세 근의 곱 = -5이므로 합은 -9입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "삼차방정식 <code>x³ + (1)x² + (0)x + (2) = 0</code>의 세 근의 합 <code>α+β+γ</code>와 곱 <code>αβγ</code>의 합은?",
    "choices": [
      "-1",
      "1",
      "-3",
      "3"
    ],
    "answer": 2,
    "okMsg": "세 근의 합 = -1, 세 근의 곱 = -2이므로 합은 -3입니다.",
    "explanationHtml": "세 근의 합 = -1, 세 근의 곱 = -2이므로 합은 -3입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "삼차방정식 <code>x³ + (2)x² + (-2)x + (1) = 0</code>의 세 근의 합 <code>α+β+γ</code>와 곱 <code>αβγ</code>의 합은?",
    "choices": [
      "1",
      "-3",
      "-1",
      "3"
    ],
    "answer": 1,
    "okMsg": "세 근의 합 = -2, 세 근의 곱 = -1이므로 합은 -3입니다.",
    "explanationHtml": "세 근의 합 = -2, 세 근의 곱 = -1이므로 합은 -3입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "삼차방정식 <code>x³ + (4)x² + (-4)x + (6) = 0</code>의 세 근의 합 <code>α+β+γ</code>와 곱 <code>αβγ</code>의 합은?",
    "choices": [
      "-10",
      "10",
      "2",
      "-2"
    ],
    "answer": 0,
    "okMsg": "세 근의 합 = -4, 세 근의 곱 = -6이므로 합은 -10입니다.",
    "explanationHtml": "세 근의 합 = -4, 세 근의 곱 = -6이므로 합은 -10입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "삼차방정식 <code>x³ + (5)x² + (-4)x + (5) = 0</code>의 세 근의 합 <code>α+β+γ</code>와 곱 <code>αβγ</code>의 합은?",
    "choices": [
      "0",
      "-9",
      "10",
      "-10"
    ],
    "answer": 3,
    "okMsg": "세 근의 합 = -5, 세 근의 곱 = -5이므로 합은 -10입니다.",
    "explanationHtml": "세 근의 합 = -5, 세 근의 곱 = -5이므로 합은 -10입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "삼차방정식 <code>x³ + (5)x² + (-1)x + (1) = 0</code>의 세 근의 합 <code>α+β+γ</code>와 곱 <code>αβγ</code>의 합은?",
    "choices": [
      "6",
      "4",
      "-4",
      "-6"
    ],
    "answer": 3,
    "okMsg": "세 근의 합 = -5, 세 근의 곱 = -1이므로 합은 -6입니다.",
    "explanationHtml": "세 근의 합 = -5, 세 근의 곱 = -1이므로 합은 -6입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "삼차방정식 <code>x³ + (3)x² + (1)x + (6) = 0</code>의 세 근의 합 <code>α+β+γ</code>와 곱 <code>αβγ</code>의 합은?",
    "choices": [
      "9",
      "3",
      "-3",
      "-9"
    ],
    "answer": 3,
    "okMsg": "세 근의 합 = -3, 세 근의 곱 = -6이므로 합은 -9입니다.",
    "explanationHtml": "세 근의 합 = -3, 세 근의 곱 = -6이므로 합은 -9입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "<code>x+y=5</code>, <code>y+z=5</code>, <code>z+x=6</code>일 때 <code>x+y+z</code>의 값은?",
    "choices": [
      "8",
      "9",
      "7",
      "16"
    ],
    "answer": 0,
    "okMsg": "세 식을 모두 더하면 2(x+y+z) = 16이므로 x+y+z = 8입니다.",
    "explanationHtml": "세 식을 모두 더하면 2(x+y+z) = 16이므로 x+y+z = 8입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "<code>x+y=8</code>, <code>y+z=7</code>, <code>z+x=5</code>일 때 <code>x+y+z</code>의 값은?",
    "choices": [
      "11",
      "10",
      "20",
      "9"
    ],
    "answer": 1,
    "okMsg": "세 식을 모두 더하면 2(x+y+z) = 20이므로 x+y+z = 10입니다.",
    "explanationHtml": "세 식을 모두 더하면 2(x+y+z) = 20이므로 x+y+z = 10입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "<code>x+y=5</code>, <code>y+z=4</code>, <code>z+x=3</code>일 때 <code>x+y+z</code>의 값은?",
    "choices": [
      "5",
      "7",
      "12",
      "6"
    ],
    "answer": 3,
    "okMsg": "세 식을 모두 더하면 2(x+y+z) = 12이므로 x+y+z = 6입니다.",
    "explanationHtml": "세 식을 모두 더하면 2(x+y+z) = 12이므로 x+y+z = 6입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "<code>x+y=8</code>, <code>y+z=7</code>, <code>z+x=9</code>일 때 <code>x+y+z</code>의 값은?",
    "choices": [
      "12",
      "13",
      "24",
      "11"
    ],
    "answer": 0,
    "okMsg": "세 식을 모두 더하면 2(x+y+z) = 24이므로 x+y+z = 12입니다.",
    "explanationHtml": "세 식을 모두 더하면 2(x+y+z) = 24이므로 x+y+z = 12입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "<code>x+y=3</code>, <code>y+z=6</code>, <code>z+x=5</code>일 때 <code>x+y+z</code>의 값은?",
    "choices": [
      "8",
      "7",
      "14",
      "6"
    ],
    "answer": 1,
    "okMsg": "세 식을 모두 더하면 2(x+y+z) = 14이므로 x+y+z = 7입니다.",
    "explanationHtml": "세 식을 모두 더하면 2(x+y+z) = 14이므로 x+y+z = 7입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "<code>x+y=7</code>, <code>y+z=10</code>, <code>z+x=7</code>일 때 <code>x+y+z</code>의 값은?",
    "choices": [
      "11",
      "12",
      "24",
      "13"
    ],
    "answer": 1,
    "okMsg": "세 식을 모두 더하면 2(x+y+z) = 24이므로 x+y+z = 12입니다.",
    "explanationHtml": "세 식을 모두 더하면 2(x+y+z) = 24이므로 x+y+z = 12입니다."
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
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(1, -4)</code>과 <code>B(9, 2)</code> 사이의 거리는?",
    "choices": [
      "10",
      "11",
      "9",
      "14"
    ],
    "answer": 0,
    "okMsg": "√(8² + 6²) = 10입니다.",
    "explanationHtml": "√(8² + 6²) = 10입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(1, -5)</code>과 <code>B(9, 1)</code> 사이의 거리는?",
    "choices": [
      "14",
      "9",
      "10",
      "11"
    ],
    "answer": 2,
    "okMsg": "√(8² + 6²) = 10입니다.",
    "explanationHtml": "√(8² + 6²) = 10입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(-1, -3)</code>과 <code>B(2, 1)</code> 사이의 거리는?",
    "choices": [
      "5",
      "7",
      "6",
      "4"
    ],
    "answer": 0,
    "okMsg": "√(3² + 4²) = 5입니다.",
    "explanationHtml": "√(3² + 4²) = 5입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(5, -2)</code>과 <code>B(9, 1)</code> 사이의 거리는?",
    "choices": [
      "5",
      "4",
      "6",
      "7"
    ],
    "answer": 0,
    "okMsg": "√(4² + 3²) = 5입니다.",
    "explanationHtml": "√(4² + 3²) = 5입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(3, 1)</code>과 <code>B(8, 13)</code> 사이의 거리는?",
    "choices": [
      "12",
      "13",
      "14",
      "17"
    ],
    "answer": 1,
    "okMsg": "√(5² + 12²) = 13입니다.",
    "explanationHtml": "√(5² + 12²) = 13입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(-1, -4)</code>과 <code>B(2, 0)</code> 사이의 거리는?",
    "choices": [
      "7",
      "6",
      "5",
      "4"
    ],
    "answer": 2,
    "okMsg": "√(3² + 4²) = 5입니다.",
    "explanationHtml": "√(3² + 4²) = 5입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(1, -1)</code>과 <code>B(6, 11)</code> 사이의 거리는?",
    "choices": [
      "17",
      "12",
      "14",
      "13"
    ],
    "answer": 3,
    "okMsg": "√(5² + 12²) = 13입니다.",
    "explanationHtml": "√(5² + 12²) = 13입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(-5, 2)</code>과 <code>B(-2, 6)</code> 사이의 거리는?",
    "choices": [
      "6",
      "5",
      "7",
      "4"
    ],
    "answer": 1,
    "okMsg": "√(3² + 4²) = 5입니다.",
    "explanationHtml": "√(3² + 4²) = 5입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(-5, 4)</code>과 <code>B(0, 16)</code> 사이의 거리는?",
    "choices": [
      "14",
      "17",
      "13",
      "12"
    ],
    "answer": 2,
    "okMsg": "√(5² + 12²) = 13입니다.",
    "explanationHtml": "√(5² + 12²) = 13입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(2, -3)</code>과 <code>B(8, 5)</code> 사이의 거리는?",
    "choices": [
      "10",
      "14",
      "9",
      "11"
    ],
    "answer": 0,
    "okMsg": "√(6² + 8²) = 10입니다.",
    "explanationHtml": "√(6² + 8²) = 10입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(-1, -5)</code>과 <code>B(7, 1)</code> 사이의 거리는?",
    "choices": [
      "14",
      "9",
      "11",
      "10"
    ],
    "answer": 3,
    "okMsg": "√(8² + 6²) = 10입니다.",
    "explanationHtml": "√(8² + 6²) = 10입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(-3, 1)</code>과 <code>B(1, 4)</code> 사이의 거리는?",
    "choices": [
      "6",
      "4",
      "7",
      "5"
    ],
    "answer": 3,
    "okMsg": "√(4² + 3²) = 5입니다.",
    "explanationHtml": "√(4² + 3²) = 5입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "기울기가 <code>3</code>이고 y절편이 <code>6</code>인 직선 위에서 <code>x = 4</code>일 때 <code>y</code>값은?",
    "choices": [
      "21",
      "22",
      "18",
      "12"
    ],
    "answer": 2,
    "okMsg": "y = 3(4) + 6 = 18입니다.",
    "explanationHtml": "y = 3(4) + 6 = 18입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(1, -4)</code>과 <code>B(7, 4)</code> 사이의 거리는?",
    "choices": [
      "10",
      "11",
      "14",
      "9"
    ],
    "answer": 0,
    "okMsg": "√(6² + 8²) = 10입니다.",
    "explanationHtml": "√(6² + 8²) = 10입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "두 점 <code>A(3, -5)</code>과 <code>B(8, 7)</code> 사이의 거리는?",
    "choices": [
      "17",
      "13",
      "12",
      "14"
    ],
    "answer": 1,
    "okMsg": "√(5² + 12²) = 13입니다.",
    "explanationHtml": "√(5² + 12²) = 13입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "두 점 <code>(6, 6)</code>, <code>(-2, 8)</code>의 중점 좌표는?",
    "choices": [
      "(3, 7)",
      "(4, 14)",
      "(7, 2)",
      "(2, 7)"
    ],
    "answer": 3,
    "okMsg": "중점은 ((6+-2)/2, (6+8)/2) = (2, 7)입니다.",
    "explanationHtml": "중점은 ((6+-2)/2, (6+8)/2) = (2, 7)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "두 점 <code>(6, -4)</code>, <code>(-6, 6)</code>의 중점 좌표는?",
    "choices": [
      "(1, 1)",
      "(0, 1)",
      "(1, 0)",
      "(0, 2)"
    ],
    "answer": 1,
    "okMsg": "중점은 ((6+-6)/2, (-4+6)/2) = (0, 1)입니다.",
    "explanationHtml": "중점은 ((6+-6)/2, (-4+6)/2) = (0, 1)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "두 점 <code>(4, -8)</code>, <code>(0, 4)</code>의 중점 좌표는?",
    "choices": [
      "(-2, 2)",
      "(4, -4)",
      "(2, -2)",
      "(3, -2)"
    ],
    "answer": 2,
    "okMsg": "중점은 ((4+0)/2, (-8+4)/2) = (2, -2)입니다.",
    "explanationHtml": "중점은 ((4+0)/2, (-8+4)/2) = (2, -2)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "두 점 <code>(0, 0)</code>, <code>(-2, -6)</code>의 중점 좌표는?",
    "choices": [
      "(-1, -3)",
      "(-2, -6)",
      "(0, -3)",
      "(-3, -1)"
    ],
    "answer": 0,
    "okMsg": "중점은 ((0+-2)/2, (0+-6)/2) = (-1, -3)입니다.",
    "explanationHtml": "중점은 ((0+-2)/2, (0+-6)/2) = (-1, -3)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "두 점 <code>(2, 6)</code>, <code>(8, 8)</code>의 중점 좌표는?",
    "choices": [
      "(7, 5)",
      "(5, 7)",
      "(6, 7)",
      "(10, 14)"
    ],
    "answer": 1,
    "okMsg": "중점은 ((2+8)/2, (6+8)/2) = (5, 7)입니다.",
    "explanationHtml": "중점은 ((2+8)/2, (6+8)/2) = (5, 7)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "두 점 <code>(0, -8)</code>, <code>(2, 8)</code>의 중점 좌표는?",
    "choices": [
      "(1, 0) (+1)",
      "(1, 0)",
      "(0, 1)",
      "(2, 0)"
    ],
    "answer": 1,
    "okMsg": "중점은 ((0+2)/2, (-8+8)/2) = (1, 0)입니다.",
    "explanationHtml": "중점은 ((0+2)/2, (-8+8)/2) = (1, 0)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "두 점 <code>(6, 0)</code>, <code>(-2, 2)</code>의 중점 좌표는?",
    "choices": [
      "(1, 2)",
      "(2, 1)",
      "(4, 2)",
      "(3, 1)"
    ],
    "answer": 1,
    "okMsg": "중점은 ((6+-2)/2, (0+2)/2) = (2, 1)입니다.",
    "explanationHtml": "중점은 ((6+-2)/2, (0+2)/2) = (2, 1)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "두 점 <code>(-8, -8)</code>, <code>(4, -4)</code>의 중점 좌표는?",
    "choices": [
      "(-2, -6)",
      "(-4, -12)",
      "(-6, -2)",
      "(-1, -6)"
    ],
    "answer": 0,
    "okMsg": "중점은 ((-8+4)/2, (-8+-4)/2) = (-2, -6)입니다.",
    "explanationHtml": "중점은 ((-8+4)/2, (-8+-4)/2) = (-2, -6)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "두 점 <code>(0, 8)</code>, <code>(6, -2)</code>의 중점 좌표는?",
    "choices": [
      "(3, 3)",
      "(4, 3)",
      "(6, 6)",
      "(3, 4)"
    ],
    "answer": 0,
    "okMsg": "중점은 ((0+6)/2, (8+-2)/2) = (3, 3)입니다.",
    "explanationHtml": "중점은 ((0+6)/2, (8+-2)/2) = (3, 3)입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "점 <code>(4, 4)</code>를 원점 대칭한 뒤 <code>y = x</code>에 대칭이동한 점은?",
    "choices": [
      "(-4, -4) (+1)",
      "(4, 4)",
      "(-4, -4)",
      "(4, -4)"
    ],
    "answer": 2,
    "okMsg": "원점 대칭 → (-4, -4), y=x 대칭 → (-4, -4)입니다.",
    "explanationHtml": "원점 대칭 → (-4, -4), y=x 대칭 → (-4, -4)입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "점 <code>(1, 7)</code>를 원점 대칭한 뒤 <code>y = x</code>에 대칭이동한 점은?",
    "choices": [
      "(1, -7)",
      "(-1, -7)",
      "(7, 1)",
      "(-7, -1)"
    ],
    "answer": 3,
    "okMsg": "원점 대칭 → (-1, -7), y=x 대칭 → (-7, -1)입니다.",
    "explanationHtml": "원점 대칭 → (-1, -7), y=x 대칭 → (-7, -1)입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "점 <code>(6, 7)</code>를 원점 대칭한 뒤 <code>y = x</code>에 대칭이동한 점은?",
    "choices": [
      "(-6, -7)",
      "(6, -7)",
      "(7, 6)",
      "(-7, -6)"
    ],
    "answer": 3,
    "okMsg": "원점 대칭 → (-6, -7), y=x 대칭 → (-7, -6)입니다.",
    "explanationHtml": "원점 대칭 → (-6, -7), y=x 대칭 → (-7, -6)입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "점 <code>(5, 6)</code>를 원점 대칭한 뒤 <code>y = x</code>에 대칭이동한 점은?",
    "choices": [
      "(-6, -5)",
      "(6, 5)",
      "(5, -6)",
      "(-5, -6)"
    ],
    "answer": 0,
    "okMsg": "원점 대칭 → (-5, -6), y=x 대칭 → (-6, -5)입니다.",
    "explanationHtml": "원점 대칭 → (-5, -6), y=x 대칭 → (-6, -5)입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "점 <code>(7, 7)</code>를 원점 대칭한 뒤 <code>y = x</code>에 대칭이동한 점은?",
    "choices": [
      "(7, 7)",
      "(-7, -7)",
      "(-7, -7) (+1)",
      "(7, -7)"
    ],
    "answer": 1,
    "okMsg": "원점 대칭 → (-7, -7), y=x 대칭 → (-7, -7)입니다.",
    "explanationHtml": "원점 대칭 → (-7, -7), y=x 대칭 → (-7, -7)입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "점 <code>(2, 7)</code>를 원점 대칭한 뒤 <code>y = x</code>에 대칭이동한 점은?",
    "choices": [
      "(2, -7)",
      "(-2, -7)",
      "(7, 2)",
      "(-7, -2)"
    ],
    "answer": 3,
    "okMsg": "원점 대칭 → (-2, -7), y=x 대칭 → (-7, -2)입니다.",
    "explanationHtml": "원점 대칭 → (-2, -7), y=x 대칭 → (-7, -2)입니다."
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
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = 2x + (-6)</code>의 <code>x = 2</code>에서의 함숫값은?",
    "choices": [
      "-4",
      "0",
      "10",
      "-2"
    ],
    "answer": 3,
    "okMsg": "2×2 + (-6) = -2입니다.",
    "explanationHtml": "2×2 + (-6) = -2입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -2x + (-1)</code>의 <code>x = 3</code>에서의 함숫값은?",
    "choices": [
      "-9",
      "-7",
      "-5",
      "-3"
    ],
    "answer": 1,
    "okMsg": "-2×3 + (-1) = -7입니다.",
    "explanationHtml": "-2×3 + (-1) = -7입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -4x + (5)</code>의 <code>x = 3</code>에서의 함숫값은?",
    "choices": [
      "-7",
      "-17",
      "-11",
      "1"
    ],
    "answer": 0,
    "okMsg": "-4×3 + (5) = -7입니다.",
    "explanationHtml": "-4×3 + (5) = -7입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = 2x + (-3)</code>의 <code>x = 4</code>에서의 함숫값은?",
    "choices": [
      "5",
      "11",
      "7",
      "-1"
    ],
    "answer": 0,
    "okMsg": "2×4 + (-3) = 5입니다.",
    "explanationHtml": "2×4 + (-3) = 5입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -3x + (-3)</code>의 <code>x = 3</code>에서의 함숫값은?",
    "choices": [
      "-6",
      "6",
      "-12",
      "-15"
    ],
    "answer": 2,
    "okMsg": "-3×3 + (-3) = -12입니다.",
    "explanationHtml": "-3×3 + (-3) = -12입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -5x + (2)</code>의 <code>x = 1</code>에서의 함숫값은?",
    "choices": [
      "7",
      "-3",
      "-8",
      "-7"
    ],
    "answer": 1,
    "okMsg": "-5×1 + (2) = -3입니다.",
    "explanationHtml": "-5×1 + (2) = -3입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -3x + (-5)</code>의 <code>x = 3</code>에서의 함숫값은?",
    "choices": [
      "-14",
      "-17",
      "-4",
      "-8"
    ],
    "answer": 0,
    "okMsg": "-3×3 + (-5) = -14입니다.",
    "explanationHtml": "-3×3 + (-5) = -14입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = 5x + (-2)</code>의 <code>x = 3</code>에서의 함숫값은?",
    "choices": [
      "3",
      "18",
      "13",
      "17"
    ],
    "answer": 2,
    "okMsg": "5×3 + (-2) = 13입니다.",
    "explanationHtml": "5×3 + (-2) = 13입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -4x + (-2)</code>의 <code>x = 5</code>에서의 함숫값은?",
    "choices": [
      "-26",
      "-22",
      "-18",
      "-6"
    ],
    "answer": 1,
    "okMsg": "-4×5 + (-2) = -22입니다.",
    "explanationHtml": "-4×5 + (-2) = -22입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -2x + (-4)</code>의 <code>x = 5</code>에서의 함숫값은?",
    "choices": [
      "-14",
      "6",
      "-6",
      "-16"
    ],
    "answer": 0,
    "okMsg": "-2×5 + (-4) = -14입니다.",
    "explanationHtml": "-2×5 + (-4) = -14입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -5x + (-6)</code>의 <code>x = 3</code>에서의 함숫값은?",
    "choices": [
      "-26",
      "-21",
      "-9",
      "-11"
    ],
    "answer": 1,
    "okMsg": "-5×3 + (-6) = -21입니다.",
    "explanationHtml": "-5×3 + (-6) = -21입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -2x + (1)</code>의 <code>x = 3</code>에서의 함숫값은?",
    "choices": [
      "7",
      "-7",
      "-5",
      "-1"
    ],
    "answer": 2,
    "okMsg": "-2×3 + (1) = -5입니다.",
    "explanationHtml": "-2×3 + (1) = -5입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -4x + (-1)</code>의 <code>x = 4</code>에서의 함숫값은?",
    "choices": [
      "-5",
      "-15",
      "-21",
      "-17"
    ],
    "answer": 3,
    "okMsg": "-4×4 + (-1) = -17입니다.",
    "explanationHtml": "-4×4 + (-1) = -17입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = 5x + (-3)</code>의 <code>x = 5</code>에서의 함숫값은?",
    "choices": [
      "22",
      "28",
      "2",
      "27"
    ],
    "answer": 0,
    "okMsg": "5×5 + (-3) = 22입니다.",
    "explanationHtml": "5×5 + (-3) = 22입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "일차함수 <code>y = -3x + (1)</code>의 <code>x = 5</code>에서의 함숫값은?",
    "choices": [
      "-14",
      "-17",
      "-2",
      "-16"
    ],
    "answer": 0,
    "okMsg": "-3×5 + (1) = -14입니다.",
    "explanationHtml": "-3×5 + (1) = -14입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "두 점 <code>(0, 1)</code>과 <code>(2, -3)</code>를 지나는 직선의 기울기는?",
    "choices": [
      "-1",
      "-4",
      "-2",
      "2"
    ],
    "answer": 2,
    "okMsg": "기울기 = Δy/Δx = -4/2 = -2입니다.",
    "explanationHtml": "기울기 = Δy/Δx = -4/2 = -2입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "두 점 <code>(3, -3)</code>과 <code>(7, 9)</code>를 지나는 직선의 기울기는?",
    "choices": [
      "3",
      "4",
      "-3",
      "12"
    ],
    "answer": 0,
    "okMsg": "기울기 = Δy/Δx = 12/4 = 3입니다.",
    "explanationHtml": "기울기 = Δy/Δx = 12/4 = 3입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "두 점 <code>(3, 0)</code>과 <code>(5, -4)</code>를 지나는 직선의 기울기는?",
    "choices": [
      "-2",
      "-1",
      "2",
      "-4"
    ],
    "answer": 0,
    "okMsg": "기울기 = Δy/Δx = -4/2 = -2입니다.",
    "explanationHtml": "기울기 = Δy/Δx = -4/2 = -2입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "두 점 <code>(2, 2)</code>과 <code>(4, 10)</code>를 지나는 직선의 기울기는?",
    "choices": [
      "2",
      "4",
      "5",
      "-4"
    ],
    "answer": 1,
    "okMsg": "기울기 = Δy/Δx = 8/2 = 4입니다.",
    "explanationHtml": "기울기 = Δy/Δx = 8/2 = 4입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "두 점 <code>(-3, 2)</code>과 <code>(0, -4)</code>를 지나는 직선의 기울기는?",
    "choices": [
      "2",
      "-2",
      "-1",
      "3"
    ],
    "answer": 1,
    "okMsg": "기울기 = Δy/Δx = -6/3 = -2입니다.",
    "explanationHtml": "기울기 = Δy/Δx = -6/3 = -2입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "두 점 <code>(-3, 1)</code>과 <code>(1, -7)</code>를 지나는 직선의 기울기는?",
    "choices": [
      "4",
      "-1",
      "-2",
      "2"
    ],
    "answer": 2,
    "okMsg": "기울기 = Δy/Δx = -8/4 = -2입니다.",
    "explanationHtml": "기울기 = Δy/Δx = -8/4 = -2입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "두 점 <code>(-2, 2)</code>과 <code>(2, -14)</code>를 지나는 직선의 기울기는?",
    "choices": [
      "-16",
      "-4",
      "4",
      "-3"
    ],
    "answer": 1,
    "okMsg": "기울기 = Δy/Δx = -16/4 = -4입니다.",
    "explanationHtml": "기울기 = Δy/Δx = -16/4 = -4입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "두 점 <code>(-3, 3)</code>과 <code>(-2, 7)</code>를 지나는 직선의 기울기는?",
    "choices": [
      "5",
      "4",
      "-4",
      "1"
    ],
    "answer": 1,
    "okMsg": "기울기 = Δy/Δx = 4/1 = 4입니다.",
    "explanationHtml": "기울기 = Δy/Δx = 4/1 = 4입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "두 점 <code>(0, 1)</code>과 <code>(3, -5)</code>를 지나는 직선의 기울기는?",
    "choices": [
      "-2",
      "-1",
      "3",
      "2"
    ],
    "answer": 0,
    "okMsg": "기울기 = Δy/Δx = -6/3 = -2입니다.",
    "explanationHtml": "기울기 = Δy/Δx = -6/3 = -2입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "원점 <code>(0, 0)</code>과 직선 <code>3x + 4y - 30 = 0</code> 사이의 거리는?",
    "choices": [
      "6",
      "7",
      "15",
      "30"
    ],
    "answer": 0,
    "okMsg": "d = |-30| / √(3²+4²) = 30/5 = 6입니다.",
    "explanationHtml": "d = |-30| / √(3²+4²) = 30/5 = 6입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "원점 <code>(0, 0)</code>과 직선 <code>3x + 4y - 15 = 0</code> 사이의 거리는?",
    "choices": [
      "4",
      "15",
      "3",
      "5"
    ],
    "answer": 2,
    "okMsg": "d = |-15| / √(3²+4²) = 15/5 = 3입니다.",
    "explanationHtml": "d = |-15| / √(3²+4²) = 15/5 = 3입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "원점 <code>(0, 0)</code>과 직선 <code>3x + 4y - 5 = 0</code> 사이의 거리는?",
    "choices": [
      "2",
      "5",
      "1",
      "3"
    ],
    "answer": 2,
    "okMsg": "d = |-5| / √(3²+4²) = 5/5 = 1입니다.",
    "explanationHtml": "d = |-5| / √(3²+4²) = 5/5 = 1입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "원점 <code>(0, 0)</code>과 직선 <code>3x + 4y - 10 = 0</code> 사이의 거리는?",
    "choices": [
      "5",
      "10",
      "3",
      "2"
    ],
    "answer": 3,
    "okMsg": "d = |-10| / √(3²+4²) = 10/5 = 2입니다.",
    "explanationHtml": "d = |-10| / √(3²+4²) = 10/5 = 2입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "원점 <code>(0, 0)</code>과 직선 <code>3x + 4y - 20 = 0</code> 사이의 거리는?",
    "choices": [
      "5",
      "10",
      "20",
      "4"
    ],
    "answer": 3,
    "okMsg": "d = |-20| / √(3²+4²) = 20/5 = 4입니다.",
    "explanationHtml": "d = |-20| / √(3²+4²) = 20/5 = 4입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "원점 <code>(0, 0)</code>과 직선 <code>3x + 4y - 25 = 0</code> 사이의 거리는?",
    "choices": [
      "7",
      "5",
      "25",
      "6"
    ],
    "answer": 1,
    "okMsg": "d = |-25| / √(3²+4²) = 25/5 = 5입니다.",
    "explanationHtml": "d = |-25| / √(3²+4²) = 25/5 = 5입니다."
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
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (0))² + (-3)</code>의 최솟값은?",
    "choices": [
      "-2",
      "-3",
      "3",
      "0"
    ],
    "answer": 1,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -3입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -3입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (2))² + (-1)</code>의 최솟값은?",
    "choices": [
      "0",
      "1",
      "2",
      "-1"
    ],
    "answer": 3,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -1입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -1입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (-1))² + (-1)</code>의 최솟값은?",
    "choices": [
      "0",
      "1",
      "-2",
      "-1"
    ],
    "answer": 3,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -1입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -1입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (-2))² + (1)</code>의 최솟값은?",
    "choices": [
      "-2",
      "-1",
      "2",
      "1"
    ],
    "answer": 3,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 1입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 1입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (2))² + (-4)</code>의 최솟값은?",
    "choices": [
      "4",
      "-4",
      "2",
      "-2"
    ],
    "answer": 1,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -4입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -4입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (4))² + (-6)</code>의 최솟값은?",
    "choices": [
      "-2",
      "6",
      "4",
      "-6"
    ],
    "answer": 3,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -6입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -6입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (3))² + (-1)</code>의 최솟값은?",
    "choices": [
      "3",
      "1",
      "2",
      "-1"
    ],
    "answer": 3,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -1입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -1입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (-2))² + (4)</code>의 최솟값은?",
    "choices": [
      "4",
      "2",
      "-2",
      "-4"
    ],
    "answer": 0,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 4입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 4입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "기울기가 <code>5</code>이고 y절편이 <code>10</code>인 직선 위에서 <code>x = 7</code>일 때 <code>y</code>값은?",
    "choices": [
      "50",
      "45",
      "57",
      "35"
    ],
    "answer": 1,
    "okMsg": "y = 5(7) + 10 = 45입니다.",
    "explanationHtml": "y = 5(7) + 10 = 45입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "기울기가 <code>3</code>이고 y절편이 <code>14</code>인 직선 위에서 <code>x = 1</code>일 때 <code>y</code>값은?",
    "choices": [
      "17",
      "43",
      "20",
      "3"
    ],
    "answer": 0,
    "okMsg": "y = 3(1) + 14 = 17입니다.",
    "explanationHtml": "y = 3(1) + 14 = 17입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (4))² + (-5)</code>의 최솟값은?",
    "choices": [
      "-5",
      "-1",
      "5",
      "4"
    ],
    "answer": 0,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -5입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -5입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (-2))² + (-3)</code>의 최솟값은?",
    "choices": [
      "3",
      "-3",
      "-2",
      "-5"
    ],
    "answer": 1,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -3입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -3입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (-5))² + (-3)</code>의 최솟값은?",
    "choices": [
      "3",
      "-3",
      "-8",
      "-5"
    ],
    "answer": 1,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -3입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 -3입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "기울기가 <code>9</code>이고 y절편이 <code>9</code>인 직선 위에서 <code>x = 3</code>일 때 <code>y</code>값은?",
    "choices": [
      "45",
      "84",
      "36",
      "27"
    ],
    "answer": 2,
    "okMsg": "y = 9(3) + 9 = 36입니다.",
    "explanationHtml": "y = 9(3) + 9 = 36입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이차함수 <code>y = (x - (3))² + (4)</code>의 최솟값은?",
    "choices": [
      "4",
      "-4",
      "7",
      "3"
    ],
    "answer": 0,
    "okMsg": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 4입니다.",
    "explanationHtml": "아래로 볼록한 포물선의 꼭짓점 y좌표가 최솟값 4입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = x² + (4)x + (-1)</code>의 꼭짓점 좌표는?",
    "choices": [
      "(-2, 5)",
      "(2, -5)",
      "(-2, -5)",
      "(4, -1)"
    ],
    "answer": 2,
    "okMsg": "완전제곱식으로 고치면 (x - -2)² + -5이므로 꼭짓점은 (-2, -5)입니다.",
    "explanationHtml": "완전제곱식으로 고치면 (x - -2)² + -5이므로 꼭짓점은 (-2, -5)입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = x² + (6)x + (5)</code>의 꼭짓점 좌표는?",
    "choices": [
      "(3, -4)",
      "(-3, -4)",
      "(6, 5)",
      "(-3, 4)"
    ],
    "answer": 1,
    "okMsg": "완전제곱식으로 고치면 (x - -3)² + -4이므로 꼭짓점은 (-3, -4)입니다.",
    "explanationHtml": "완전제곱식으로 고치면 (x - -3)² + -4이므로 꼭짓점은 (-3, -4)입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = x² + (-10)x + (25)</code>의 꼭짓점 좌표는?",
    "choices": [
      "(-5, 0)",
      "(5, 1)",
      "(-10, 25)",
      "(5, 0)"
    ],
    "answer": 3,
    "okMsg": "완전제곱식으로 고치면 (x - 5)² + 0이므로 꼭짓점은 (5, 0)입니다.",
    "explanationHtml": "완전제곱식으로 고치면 (x - 5)² + 0이므로 꼭짓점은 (5, 0)입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = x² + (-6)x + (9)</code>의 꼭짓점 좌표는?",
    "choices": [
      "(3, 0)",
      "(3, 1)",
      "(-6, 9)",
      "(-3, 0)"
    ],
    "answer": 0,
    "okMsg": "완전제곱식으로 고치면 (x - 3)² + 0이므로 꼭짓점은 (3, 0)입니다.",
    "explanationHtml": "완전제곱식으로 고치면 (x - 3)² + 0이므로 꼭짓점은 (3, 0)입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = x² + (-6)x + (4)</code>의 꼭짓점 좌표는?",
    "choices": [
      "(3, 5)",
      "(-3, -5)",
      "(3, -5)",
      "(-6, 4)"
    ],
    "answer": 2,
    "okMsg": "완전제곱식으로 고치면 (x - 3)² + -5이므로 꼭짓점은 (3, -5)입니다.",
    "explanationHtml": "완전제곱식으로 고치면 (x - 3)² + -5이므로 꼭짓점은 (3, -5)입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = x² + (-10)x + (30)</code>의 꼭짓점 좌표는?",
    "choices": [
      "(-5, 5)",
      "(-10, 30)",
      "(5, -5)",
      "(5, 5)"
    ],
    "answer": 3,
    "okMsg": "완전제곱식으로 고치면 (x - 5)² + 5이므로 꼭짓점은 (5, 5)입니다.",
    "explanationHtml": "완전제곱식으로 고치면 (x - 5)² + 5이므로 꼭짓점은 (5, 5)입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = x² + (-4)x + (7)</code>의 꼭짓점 좌표는?",
    "choices": [
      "(2, 3)",
      "(-4, 7)",
      "(-2, 3)",
      "(2, -3)"
    ],
    "answer": 0,
    "okMsg": "완전제곱식으로 고치면 (x - 2)² + 3이므로 꼭짓점은 (2, 3)입니다.",
    "explanationHtml": "완전제곱식으로 고치면 (x - 2)² + 3이므로 꼭짓점은 (2, 3)입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = x² + (-2)x + (0)</code>의 꼭짓점 좌표는?",
    "choices": [
      "(-2, 0)",
      "(-1, -1)",
      "(1, -1)",
      "(1, 1)"
    ],
    "answer": 2,
    "okMsg": "완전제곱식으로 고치면 (x - 1)² + -1이므로 꼭짓점은 (1, -1)입니다.",
    "explanationHtml": "완전제곱식으로 고치면 (x - 1)² + -1이므로 꼭짓점은 (1, -1)입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "이차함수 <code>y = x² + (-8)x + (19)</code>의 꼭짓점 좌표는?",
    "choices": [
      "(4, 3)",
      "(-8, 19)",
      "(-4, 3)",
      "(4, -3)"
    ],
    "answer": 0,
    "okMsg": "완전제곱식으로 고치면 (x - 4)² + 3이므로 꼭짓점은 (4, 3)입니다.",
    "explanationHtml": "완전제곱식으로 고치면 (x - 4)² + 3이므로 꼭짓점은 (4, 3)입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "유리함수 <code>y = 2/(x - 5) + (0)</code>의 두 점근선의 교점 좌표는?",
    "choices": [
      "(-5, 0)",
      "(5, 0) (+1)",
      "(0, 5)",
      "(5, 0)"
    ],
    "answer": 3,
    "okMsg": "수직점근선 x = 5, 수평점근선 y = 0의 교점은 (5, 0)입니다.",
    "explanationHtml": "수직점근선 x = 5, 수평점근선 y = 0의 교점은 (5, 0)입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "유리함수 <code>y = 2/(x - 4) + (0)</code>의 두 점근선의 교점 좌표는?",
    "choices": [
      "(4, 0) (+1)",
      "(0, 4)",
      "(-4, 0)",
      "(4, 0)"
    ],
    "answer": 3,
    "okMsg": "수직점근선 x = 4, 수평점근선 y = 0의 교점은 (4, 0)입니다.",
    "explanationHtml": "수직점근선 x = 4, 수평점근선 y = 0의 교점은 (4, 0)입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "유리함수 <code>y = 2/(x - 5) + (-1)</code>의 두 점근선의 교점 좌표는?",
    "choices": [
      "(-1, 5)",
      "(5, -1)",
      "(5, 0)",
      "(-5, -1)"
    ],
    "answer": 1,
    "okMsg": "수직점근선 x = 5, 수평점근선 y = -1의 교점은 (5, -1)입니다.",
    "explanationHtml": "수직점근선 x = 5, 수평점근선 y = -1의 교점은 (5, -1)입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "유리함수 <code>y = 2/(x - 1) + (-3)</code>의 두 점근선의 교점 좌표는?",
    "choices": [
      "(1, 0)",
      "(-1, -3)",
      "(1, -3)",
      "(-3, 1)"
    ],
    "answer": 2,
    "okMsg": "수직점근선 x = 1, 수평점근선 y = -3의 교점은 (1, -3)입니다.",
    "explanationHtml": "수직점근선 x = 1, 수평점근선 y = -3의 교점은 (1, -3)입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "유리함수 <code>y = 2/(x - 4) + (2)</code>의 두 점근선의 교점 좌표는?",
    "choices": [
      "(4, 2)",
      "(4, 0)",
      "(-4, 2)",
      "(2, 4)"
    ],
    "answer": 0,
    "okMsg": "수직점근선 x = 4, 수평점근선 y = 2의 교점은 (4, 2)입니다.",
    "explanationHtml": "수직점근선 x = 4, 수평점근선 y = 2의 교점은 (4, 2)입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "유리함수 <code>y = 2/(x - 2) + (4)</code>의 두 점근선의 교점 좌표는?",
    "choices": [
      "(-2, 4)",
      "(2, 4)",
      "(2, 0)",
      "(4, 2)"
    ],
    "answer": 1,
    "okMsg": "수직점근선 x = 2, 수평점근선 y = 4의 교점은 (2, 4)입니다.",
    "explanationHtml": "수직점근선 x = 2, 수평점근선 y = 4의 교점은 (2, 4)입니다."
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
    "source": "EP.14 하",
    "stemHtml": "60분법 각도 <code>30°</code>를 라디안(호도법)으로 변환하면?",
    "choices": [
      "π/6",
      "π/3",
      "π/2",
      "π/4"
    ],
    "answer": 0,
    "okMsg": "30° = π/6 rad입니다.",
    "explanationHtml": "30° = π/6 rad입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "60분법 각도 <code>45°</code>를 라디안(호도법)으로 변환하면?",
    "choices": [
      "π/4",
      "π/2",
      "π/3",
      "π/6"
    ],
    "answer": 0,
    "okMsg": "45° = π/4 rad입니다.",
    "explanationHtml": "45° = π/4 rad입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "60분법 각도 <code>60°</code>를 라디안(호도법)으로 변환하면?",
    "choices": [
      "π/3",
      "π/6",
      "π/4",
      "π/2"
    ],
    "answer": 0,
    "okMsg": "60° = π/3 rad입니다.",
    "explanationHtml": "60° = π/3 rad입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "60분법 각도 <code>90°</code>를 라디안(호도법)으로 변환하면?",
    "choices": [
      "π/3",
      "π/4",
      "π/6",
      "π/2"
    ],
    "answer": 3,
    "okMsg": "90° = π/2 rad입니다.",
    "explanationHtml": "90° = π/2 rad입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "60분법 각도 <code>180°</code>를 라디안(호도법)으로 변환하면?",
    "choices": [
      "π",
      "π/4",
      "π/6",
      "π/3"
    ],
    "answer": 0,
    "okMsg": "180° = π rad입니다.",
    "explanationHtml": "180° = π rad입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>sin(π/6)</code>의 정확한 값은?",
    "choices": [
      "0",
      "1/2",
      "√3/2",
      "√2/2"
    ],
    "answer": 1,
    "okMsg": "sin(π/6) = 1/2입니다.",
    "explanationHtml": "sin(π/6) = 1/2입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>sin(π/4)</code>의 정확한 값은?",
    "choices": [
      "√2/2",
      "0",
      "1/2",
      "√3/2"
    ],
    "answer": 0,
    "okMsg": "sin(π/4) = √2/2입니다.",
    "explanationHtml": "sin(π/4) = √2/2입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>sin(π/3)</code>의 정확한 값은?",
    "choices": [
      "1/2",
      "√3/2",
      "0",
      "√2/2"
    ],
    "answer": 1,
    "okMsg": "sin(π/3) = √3/2입니다.",
    "explanationHtml": "sin(π/3) = √3/2입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>sin(π/2)</code>의 정확한 값은?",
    "choices": [
      "√2/2",
      "1/2",
      "1",
      "0"
    ],
    "answer": 2,
    "okMsg": "sin(π/2) = 1입니다.",
    "explanationHtml": "sin(π/2) = 1입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>sin(π)</code>의 정확한 값은?",
    "choices": [
      "√3/2",
      "1/2",
      "√2/2",
      "0"
    ],
    "answer": 3,
    "okMsg": "sin(π) = 0입니다.",
    "explanationHtml": "sin(π) = 0입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>cos(π/6)</code>의 정확한 값은?",
    "choices": [
      "0",
      "√3/2",
      "1/2",
      "√2/2"
    ],
    "answer": 1,
    "okMsg": "cos(π/6) = √3/2입니다.",
    "explanationHtml": "cos(π/6) = √3/2입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>cos(π/4)</code>의 정확한 값은?",
    "choices": [
      "0",
      "√2/2",
      "√3/2",
      "1/2"
    ],
    "answer": 1,
    "okMsg": "cos(π/4) = √2/2입니다.",
    "explanationHtml": "cos(π/4) = √2/2입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>cos(π/3)</code>의 정확한 값은?",
    "choices": [
      "1/2",
      "√2/2",
      "√3/2",
      "0"
    ],
    "answer": 0,
    "okMsg": "cos(π/3) = 1/2입니다.",
    "explanationHtml": "cos(π/3) = 1/2입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>cos(π/2)</code>의 정확한 값은?",
    "choices": [
      "√3/2",
      "1/2",
      "√2/2",
      "0"
    ],
    "answer": 3,
    "okMsg": "cos(π/2) = 0입니다.",
    "explanationHtml": "cos(π/2) = 0입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>cos(π)</code>의 정확한 값은?",
    "choices": [
      "1/2",
      "0",
      "√2/2",
      "-1"
    ],
    "answer": 3,
    "okMsg": "cos(π) = -1입니다.",
    "explanationHtml": "cos(π) = -1입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "예각 <code>θ</code>에 대해 <code>sin θ = 12/13</code>일 때 <code>cos θ</code>는?",
    "choices": [
      "12/5",
      "1/13",
      "5/13",
      "5/12"
    ],
    "answer": 2,
    "okMsg": "sin²θ + cos²θ = 1이므로 cos θ = 5/13입니다.",
    "explanationHtml": "sin²θ + cos²θ = 1이므로 cos θ = 5/13입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "예각 <code>θ</code>에 대해 <code>sin θ = 3/5</code>일 때 <code>cos θ</code>는?",
    "choices": [
      "1/5",
      "4/5",
      "3/4",
      "4/3"
    ],
    "answer": 1,
    "okMsg": "sin²θ + cos²θ = 1이므로 cos θ = 4/5입니다.",
    "explanationHtml": "sin²θ + cos²θ = 1이므로 cos θ = 4/5입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "예각 <code>θ</code>에 대해 <code>sin θ = 5/13</code>일 때 <code>cos θ</code>는?",
    "choices": [
      "5/12",
      "12/13",
      "12/5",
      "1/13"
    ],
    "answer": 1,
    "okMsg": "sin²θ + cos²θ = 1이므로 cos θ = 12/13입니다.",
    "explanationHtml": "sin²θ + cos²θ = 1이므로 cos θ = 12/13입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "예각 <code>θ</code>에 대해 <code>sin θ = 4/5</code>일 때 <code>cos θ</code>는?",
    "choices": [
      "4/3",
      "3/5",
      "3/4",
      "1/5"
    ],
    "answer": 1,
    "okMsg": "sin²θ + cos²θ = 1이므로 cos θ = 3/5입니다.",
    "explanationHtml": "sin²θ + cos²θ = 1이므로 cos θ = 3/5입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "함수 <code>f(x) = 12x + (8)</code>에 대해 <code>f(10)</code>의 값은?",
    "choices": [
      "128",
      "112",
      "140",
      "116"
    ],
    "answer": 0,
    "okMsg": "12(10) + (8) = 128입니다.",
    "explanationHtml": "12(10) + (8) = 128입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "함수 <code>f(x) = 10x + (-14)</code>에 대해 <code>f(1)</code>의 값은?",
    "choices": [
      "24",
      "-14",
      "6",
      "-4"
    ],
    "answer": 3,
    "okMsg": "10(1) + (-14) = -4입니다.",
    "explanationHtml": "10(1) + (-14) = -4입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "함수 <code>f(x) = 7x + (8)</code>에 대해 <code>f(1)</code>의 값은?",
    "choices": [
      "-1",
      "22",
      "15",
      "8"
    ],
    "answer": 2,
    "okMsg": "7(1) + (8) = 15입니다.",
    "explanationHtml": "7(1) + (8) = 15입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "예각 <code>θ</code>에 대해 <code>sin θ = 8/17</code>일 때 <code>cos θ</code>는?",
    "choices": [
      "15/8",
      "1/17",
      "8/15",
      "15/17"
    ],
    "answer": 3,
    "okMsg": "sin²θ + cos²θ = 1이므로 cos θ = 15/17입니다.",
    "explanationHtml": "sin²θ + cos²θ = 1이므로 cos θ = 15/17입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "함수 <code>f(x) = 9x + (-10)</code>에 대해 <code>f(-7)</code>의 값은?",
    "choices": [
      "-73",
      "-64",
      "-82",
      "-53"
    ],
    "answer": 0,
    "okMsg": "9(-7) + (-10) = -73입니다.",
    "explanationHtml": "9(-7) + (-10) = -73입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "임의의 각 <code>θ</code>에 대해 <code>2sin²θ + 2cos²θ</code>의 값은?",
    "choices": [
      "0",
      "4",
      "2",
      "1"
    ],
    "answer": 2,
    "okMsg": "2(sin²θ + cos²θ) = 2×1 = 2입니다.",
    "explanationHtml": "2(sin²θ + cos²θ) = 2×1 = 2입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "임의의 각 <code>θ</code>에 대해 <code>6sin²θ + 6cos²θ</code>의 값은?",
    "choices": [
      "1",
      "0",
      "6",
      "12"
    ],
    "answer": 2,
    "okMsg": "6(sin²θ + cos²θ) = 6×1 = 6입니다.",
    "explanationHtml": "6(sin²θ + cos²θ) = 6×1 = 6입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "일차함수 <code>f(x) = 5x + (-1)</code>의 역함수에 대해 <code>f⁻¹(-1)</code>의 값은?",
    "choices": [
      "-6",
      "0",
      "1",
      "-1"
    ],
    "answer": 1,
    "okMsg": "f(0) = -1이므로 f⁻¹(-1) = 0입니다.",
    "explanationHtml": "f(0) = -1이므로 f⁻¹(-1) = 0입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "일차함수 <code>f(x) = 10x + (6)</code>의 역함수에 대해 <code>f⁻¹(26)</code>의 값은?",
    "choices": [
      "1",
      "2",
      "3",
      "266"
    ],
    "answer": 1,
    "okMsg": "f(2) = 26이므로 f⁻¹(26) = 2입니다.",
    "explanationHtml": "f(2) = 26이므로 f⁻¹(26) = 2입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "임의의 각 <code>θ</code>에 대해 <code>3sin²θ + 3cos²θ</code>의 값은?",
    "choices": [
      "1",
      "6",
      "0",
      "3"
    ],
    "answer": 3,
    "okMsg": "3(sin²θ + cos²θ) = 3×1 = 3입니다.",
    "explanationHtml": "3(sin²θ + cos²θ) = 3×1 = 3입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "일차함수 <code>f(x) = 3x + (11)</code>의 역함수에 대해 <code>f⁻¹(44)</code>의 값은?",
    "choices": [
      "12",
      "143",
      "10",
      "11"
    ],
    "answer": 3,
    "okMsg": "f(11) = 44이므로 f⁻¹(44) = 11입니다.",
    "explanationHtml": "f(11) = 44이므로 f⁻¹(44) = 11입니다."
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
    "source": "EP.15 하",
    "stemHtml": "삼각함수 둔각 변환으로 <code>sin 300°</code>의 값을 구하면?",
    "choices": [
      "-1/2",
      "√3/2",
      "1/2",
      "-√3/2"
    ],
    "answer": 3,
    "okMsg": "사분면 부호와 특수각 변환으로 sin 300° = -√3/2입니다.",
    "explanationHtml": "사분면 부호와 특수각 변환으로 sin 300° = -√3/2입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "삼각함수 둔각 변환으로 <code>sin 210°</code>의 값을 구하면?",
    "choices": [
      "√3/2",
      "1/2",
      "-1/2",
      "-√3/2"
    ],
    "answer": 2,
    "okMsg": "사분면 부호와 특수각 변환으로 sin 210° = -1/2입니다.",
    "explanationHtml": "사분면 부호와 특수각 변환으로 sin 210° = -1/2입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "함수 <code>f(x) = 4x + (-9)</code>에 대해 <code>f(-4)</code>의 값은?",
    "choices": [
      "-29",
      "-7",
      "-25",
      "-21"
    ],
    "answer": 2,
    "okMsg": "4(-4) + (-9) = -25입니다.",
    "explanationHtml": "4(-4) + (-9) = -25입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "함수 <code>f(x) = 2x + (-9)</code>에 대해 <code>f(9)</code>의 값은?",
    "choices": [
      "7",
      "27",
      "11",
      "9"
    ],
    "answer": 3,
    "okMsg": "2(9) + (-9) = 9입니다.",
    "explanationHtml": "2(9) + (-9) = 9입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "삼각함수 둔각 변환으로 <code>tan 135°</code>의 값을 구하면?",
    "choices": [
      "√3/2",
      "-1/2",
      "1/2",
      "-1"
    ],
    "answer": 3,
    "okMsg": "사분면 부호와 특수각 변환으로 tan 135° = -1입니다.",
    "explanationHtml": "사분면 부호와 특수각 변환으로 tan 135° = -1입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "함수 <code>f(x) = 7x + (7)</code>에 대해 <code>f(-2)</code>의 값은?",
    "choices": [
      "0",
      "-14",
      "-21",
      "-7"
    ],
    "answer": 3,
    "okMsg": "7(-2) + (7) = -7입니다.",
    "explanationHtml": "7(-2) + (7) = -7입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "삼각함수 둔각 변환으로 <code>cos 150°</code>의 값을 구하면?",
    "choices": [
      "-√3/2",
      "√3/2",
      "1/2",
      "-1/2"
    ],
    "answer": 0,
    "okMsg": "사분면 부호와 특수각 변환으로 cos 150° = -√3/2입니다.",
    "explanationHtml": "사분면 부호와 특수각 변환으로 cos 150° = -√3/2입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "삼각함수 둔각 변환으로 <code>cos 330°</code>의 값을 구하면?",
    "choices": [
      "√3/2",
      "-1/2",
      "1/2",
      "-√3/2"
    ],
    "answer": 0,
    "okMsg": "사분면 부호와 특수각 변환으로 cos 330° = √3/2입니다.",
    "explanationHtml": "사분면 부호와 특수각 변환으로 cos 330° = √3/2입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "함수 <code>f(x) = 8x + (10)</code>에 대해 <code>f(-7)</code>의 값은?",
    "choices": [
      "-46",
      "-38",
      "-66",
      "-54"
    ],
    "answer": 0,
    "okMsg": "8(-7) + (10) = -46입니다.",
    "explanationHtml": "8(-7) + (10) = -46입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "삼각함수 둔각 변환으로 <code>cos 120°</code>의 값을 구하면?",
    "choices": [
      "1/2",
      "√3/2",
      "-√3/2",
      "-1/2"
    ],
    "answer": 3,
    "okMsg": "사분면 부호와 특수각 변환으로 cos 120° = -1/2입니다.",
    "explanationHtml": "사분면 부호와 특수각 변환으로 cos 120° = -1/2입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "삼각함수 둔각 변환으로 <code>sin 150°</code>의 값을 구하면?",
    "choices": [
      "√3/2",
      "-√3/2",
      "-1/2",
      "1/2"
    ],
    "answer": 3,
    "okMsg": "사분면 부호와 특수각 변환으로 sin 150° = 1/2입니다.",
    "explanationHtml": "사분면 부호와 특수각 변환으로 sin 150° = 1/2입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "함수 <code>f(x) = 9x + (-6)</code>에 대해 <code>f(-4)</code>의 값은?",
    "choices": [
      "-42",
      "-33",
      "-30",
      "-51"
    ],
    "answer": 0,
    "okMsg": "9(-4) + (-6) = -42입니다.",
    "explanationHtml": "9(-4) + (-6) = -42입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "삼각함수 둔각 변환으로 <code>sin 120°</code>의 값을 구하면?",
    "choices": [
      "1/2",
      "-√3/2",
      "-1/2",
      "√3/2"
    ],
    "answer": 3,
    "okMsg": "사분면 부호와 특수각 변환으로 sin 120° = √3/2입니다.",
    "explanationHtml": "사분면 부호와 특수각 변환으로 sin 120° = √3/2입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "함수 <code>f(x) = 6x + (12)</code>에 대해 <code>f(-3)</code>의 값은?",
    "choices": [
      "-12",
      "-30",
      "0",
      "-6"
    ],
    "answer": 3,
    "okMsg": "6(-3) + (12) = -6입니다.",
    "explanationHtml": "6(-3) + (12) = -6입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "함수 <code>f(x) = 8x + (-14)</code>에 대해 <code>f(0)</code>의 값은?",
    "choices": [
      "-6",
      "-14",
      "-22",
      "14"
    ],
    "answer": 1,
    "okMsg": "8(0) + (-14) = -14입니다.",
    "explanationHtml": "8(0) + (-14) = -14입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>sin x = 4/5</code>일 때 배각 공식 <code>cos 2x = 1 - 2sin²x</code>의 값은?",
    "choices": [
      "-7/25",
      "4/5",
      "1/5",
      "7/25"
    ],
    "answer": 0,
    "okMsg": "cos 2x = 1 - 2(4/5)² = -7/25입니다.",
    "explanationHtml": "cos 2x = 1 - 2(4/5)² = -7/25입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>sin x = 1/4</code>일 때 배각 공식 <code>cos 2x = 1 - 2sin²x</code>의 값은?",
    "choices": [
      "7/8",
      "3/4",
      "-7/8",
      "1/4"
    ],
    "answer": 0,
    "okMsg": "cos 2x = 1 - 2(1/4)² = 7/8입니다.",
    "explanationHtml": "cos 2x = 1 - 2(1/4)² = 7/8입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "함수 <code>f(x) = 11x + (15)</code>에 대해 <code>f(10)</code>의 값은?",
    "choices": [
      "95",
      "125",
      "136",
      "114"
    ],
    "answer": 1,
    "okMsg": "11(10) + (15) = 125입니다.",
    "explanationHtml": "11(10) + (15) = 125입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>sin x = 1/3</code>일 때 배각 공식 <code>cos 2x = 1 - 2sin²x</code>의 값은?",
    "choices": [
      "2/3",
      "-7/9",
      "1/3",
      "7/9"
    ],
    "answer": 3,
    "okMsg": "cos 2x = 1 - 2(1/3)² = 7/9입니다.",
    "explanationHtml": "cos 2x = 1 - 2(1/3)² = 7/9입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "함수 <code>f(x) = 11x + (6)</code>에 대해 <code>f(-7)</code>의 값은?",
    "choices": [
      "-71",
      "-83",
      "-60",
      "-82"
    ],
    "answer": 0,
    "okMsg": "11(-7) + (6) = -71입니다.",
    "explanationHtml": "11(-7) + (6) = -71입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>sin x = 2/3</code>일 때 배각 공식 <code>cos 2x = 1 - 2sin²x</code>의 값은?",
    "choices": [
      "2/3",
      "1/9",
      "1/3",
      "-1/9"
    ],
    "answer": 1,
    "okMsg": "cos 2x = 1 - 2(2/3)² = 1/9입니다.",
    "explanationHtml": "cos 2x = 1 - 2(2/3)² = 1/9입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "함수 <code>f(x) = 12x + (9)</code>에 대해 <code>f(3)</code>의 값은?",
    "choices": [
      "57",
      "45",
      "27",
      "33"
    ],
    "answer": 1,
    "okMsg": "12(3) + (9) = 45입니다.",
    "explanationHtml": "12(3) + (9) = 45입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "함수 <code>f(x) = 12x + (-1)</code>에 대해 <code>f(-2)</code>의 값은?",
    "choices": [
      "-25",
      "-37",
      "-13",
      "-23"
    ],
    "answer": 0,
    "okMsg": "12(-2) + (-1) = -25입니다.",
    "explanationHtml": "12(-2) + (-1) = -25입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "함수 <code>f(x) = 10x + (-4)</code>에 대해 <code>f(11)</code>의 값은?",
    "choices": [
      "96",
      "114",
      "116",
      "106"
    ],
    "answer": 3,
    "okMsg": "10(11) + (-4) = 106입니다.",
    "explanationHtml": "10(11) + (-4) = 106입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "예각 <code>x</code>에서 <code>sin x = 5/13</code>일 때 <code>sin 2x</code>의 값은?",
    "choices": [
      "60/169",
      "10/13",
      "120/169",
      "119/169"
    ],
    "answer": 2,
    "okMsg": "cos x = 12/13이므로 sin 2x = 2·(5/13)·(12/13) = 120/169입니다.",
    "explanationHtml": "cos x = 12/13이므로 sin 2x = 2·(5/13)·(12/13) = 120/169입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "예각 <code>x</code>에서 <code>sin x = 12/13</code>일 때 <code>sin 2x</code>의 값은?",
    "choices": [
      "120/169",
      "24/13",
      "60/169",
      "-119/169"
    ],
    "answer": 0,
    "okMsg": "cos x = 5/13이므로 sin 2x = 2·(12/13)·(5/13) = 120/169입니다.",
    "explanationHtml": "cos x = 5/13이므로 sin 2x = 2·(12/13)·(5/13) = 120/169입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "예각 <code>x</code>에서 <code>sin x = 4/5</code>일 때 <code>sin 2x</code>의 값은?",
    "choices": [
      "24/25",
      "12/25",
      "8/5",
      "-7/25"
    ],
    "answer": 0,
    "okMsg": "cos x = 3/5이므로 sin 2x = 2·(4/5)·(3/5) = 24/25입니다.",
    "explanationHtml": "cos x = 3/5이므로 sin 2x = 2·(4/5)·(3/5) = 24/25입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "예각 <code>x</code>에서 <code>sin x = 3/5</code>일 때 <code>sin 2x</code>의 값은?",
    "choices": [
      "6/5",
      "12/25",
      "24/25",
      "7/25"
    ],
    "answer": 2,
    "okMsg": "cos x = 4/5이므로 sin 2x = 2·(3/5)·(4/5) = 24/25입니다.",
    "explanationHtml": "cos x = 4/5이므로 sin 2x = 2·(3/5)·(4/5) = 24/25입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "일차함수 <code>f(x) = 10x + (-2)</code>의 역함수에 대해 <code>f⁻¹(-12)</code>의 값은?",
    "choices": [
      "-1",
      "0",
      "-2",
      "-122"
    ],
    "answer": 0,
    "okMsg": "f(-1) = -12이므로 f⁻¹(-12) = -1입니다.",
    "explanationHtml": "f(-1) = -12이므로 f⁻¹(-12) = -1입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "일차함수 <code>f(x) = 4x + (-13)</code>의 역함수에 대해 <code>f⁻¹(-25)</code>의 값은?",
    "choices": [
      "-3",
      "-4",
      "-2",
      "-113"
    ],
    "answer": 0,
    "okMsg": "f(-3) = -25이므로 f⁻¹(-25) = -3입니다.",
    "explanationHtml": "f(-3) = -25이므로 f⁻¹(-25) = -3입니다."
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
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>2</sub>(8)</code>의 값은?",
    "choices": [
      "4",
      "2",
      "3",
      "8"
    ],
    "answer": 2,
    "okMsg": "2^3 = 8이므로 log_2(8) = 3입니다.",
    "explanationHtml": "2^3 = 8이므로 log_2(8) = 3입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>5</sub>(25)</code>의 값은?",
    "choices": [
      "3",
      "2",
      "5",
      "25"
    ],
    "answer": 1,
    "okMsg": "5^2 = 25이므로 log_5(25) = 2입니다.",
    "explanationHtml": "5^2 = 25이므로 log_5(25) = 2입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>3</sub>(9)</code>의 값은?",
    "choices": [
      "2",
      "9",
      "3",
      "1"
    ],
    "answer": 0,
    "okMsg": "3^2 = 9이므로 log_3(9) = 2입니다.",
    "explanationHtml": "3^2 = 9이므로 log_3(9) = 2입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>5</sub>(625)</code>의 값은?",
    "choices": [
      "3",
      "625",
      "5",
      "4"
    ],
    "answer": 3,
    "okMsg": "5^4 = 625이므로 log_5(625) = 4입니다.",
    "explanationHtml": "5^4 = 625이므로 log_5(625) = 4입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>4</sub>(1024)</code>의 값은?",
    "choices": [
      "1024",
      "6",
      "5",
      "4"
    ],
    "answer": 2,
    "okMsg": "4^5 = 1024이므로 log_4(1024) = 5입니다.",
    "explanationHtml": "4^5 = 1024이므로 log_4(1024) = 5입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>4</sub>(64) + 2</code>의 값은?",
    "choices": [
      "6",
      "14",
      "4",
      "5"
    ],
    "answer": 3,
    "okMsg": "log_4(64) = 3이므로 3 + 2 = 5입니다.",
    "explanationHtml": "log_4(64) = 3이므로 3 + 2 = 5입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>3</sub>(81)</code>의 값은?",
    "choices": [
      "3",
      "4",
      "81",
      "5"
    ],
    "answer": 1,
    "okMsg": "3^4 = 81이므로 log_3(81) = 4입니다.",
    "explanationHtml": "3^4 = 81이므로 log_3(81) = 4입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>2</sub>(4)</code>의 값은?",
    "choices": [
      "2",
      "3",
      "1",
      "4"
    ],
    "answer": 0,
    "okMsg": "2^2 = 4이므로 log_2(4) = 2입니다.",
    "explanationHtml": "2^2 = 4이므로 log_2(4) = 2입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "자연로그 <code>ln(e<sup>1</sup>)</code>의 값은?",
    "choices": [
      "0",
      "2",
      "1",
      "e^1"
    ],
    "answer": 2,
    "okMsg": "ln(e^1) = 1·ln(e) = 1입니다.",
    "explanationHtml": "ln(e^1) = 1·ln(e) = 1입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "자연로그 <code>ln(e<sup>3</sup>)</code>의 값은?",
    "choices": [
      "4",
      "0",
      "3",
      "1"
    ],
    "answer": 2,
    "okMsg": "ln(e^3) = 3·ln(e) = 3입니다.",
    "explanationHtml": "ln(e^3) = 3·ln(e) = 3입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>5</sub>(15625) + 1</code>의 값은?",
    "choices": [
      "6",
      "8",
      "31",
      "7"
    ],
    "answer": 3,
    "okMsg": "log_5(15625) = 6이므로 6 + 1 = 7입니다.",
    "explanationHtml": "log_5(15625) = 6이므로 6 + 1 = 7입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "자연로그 <code>ln(e<sup>4</sup>)</code>의 값은?",
    "choices": [
      "4",
      "1",
      "0",
      "5"
    ],
    "answer": 0,
    "okMsg": "ln(e^4) = 4·ln(e) = 4입니다.",
    "explanationHtml": "ln(e^4) = 4·ln(e) = 4입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>2</sub>(32) + 7</code>의 값은?",
    "choices": [
      "35",
      "13",
      "17",
      "12"
    ],
    "answer": 3,
    "okMsg": "log_2(32) = 5이므로 5 + 7 = 12입니다.",
    "explanationHtml": "log_2(32) = 5이므로 5 + 7 = 12입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "자연로그 <code>ln(e<sup>5</sup>)</code>의 값은?",
    "choices": [
      "1",
      "0",
      "5",
      "6"
    ],
    "answer": 2,
    "okMsg": "ln(e^5) = 5·ln(e) = 5입니다.",
    "explanationHtml": "ln(e^5) = 5·ln(e) = 5입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>4</sub>(64) + 7</code>의 값은?",
    "choices": [
      "19",
      "11",
      "21",
      "10"
    ],
    "answer": 3,
    "okMsg": "log_4(64) = 3이므로 3 + 7 = 10입니다.",
    "explanationHtml": "log_4(64) = 3이므로 3 + 7 = 10입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "로그법칙으로 <code>log₂(3) + log₂(3)</code>를 하나로 합치면?",
    "choices": [
      "log₂(6)",
      "log₂(1)",
      "log₂(9)",
      "log₄(9)"
    ],
    "answer": 2,
    "okMsg": "로그의 합은 진수의 곱이므로 log₂(3×3) = log₂(9)입니다.",
    "explanationHtml": "로그의 합은 진수의 곱이므로 log₂(3×3) = log₂(9)입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "로그법칙으로 <code>log₂(5) + log₂(6)</code>를 하나로 합치면?",
    "choices": [
      "log₄(30)",
      "log₂(30)",
      "log₂(11)",
      "log₂(2)"
    ],
    "answer": 1,
    "okMsg": "로그의 합은 진수의 곱이므로 log₂(5×6) = log₂(30)입니다.",
    "explanationHtml": "로그의 합은 진수의 곱이므로 log₂(5×6) = log₂(30)입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "로그법칙으로 <code>log₂(6) + log₂(2)</code>를 하나로 합치면?",
    "choices": [
      "log₂(5)",
      "log₄(12)",
      "log₂(8)",
      "log₂(12)"
    ],
    "answer": 3,
    "okMsg": "로그의 합은 진수의 곱이므로 log₂(6×2) = log₂(12)입니다.",
    "explanationHtml": "로그의 합은 진수의 곱이므로 log₂(6×2) = log₂(12)입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "로그법칙으로 <code>log₂(5) + log₂(4)</code>를 하나로 합치면?",
    "choices": [
      "log₂(20)",
      "log₂(2)",
      "log₄(20)",
      "log₂(9)"
    ],
    "answer": 0,
    "okMsg": "로그의 합은 진수의 곱이므로 log₂(5×4) = log₂(20)입니다.",
    "explanationHtml": "로그의 합은 진수의 곱이므로 log₂(5×4) = log₂(20)입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "로그법칙으로 <code>log₂(3) + log₂(6)</code>를 하나로 합치면?",
    "choices": [
      "log₂(9)",
      "log₂(18)",
      "log₂(4)",
      "log₄(18)"
    ],
    "answer": 1,
    "okMsg": "로그의 합은 진수의 곱이므로 log₂(3×6) = log₂(18)입니다.",
    "explanationHtml": "로그의 합은 진수의 곱이므로 log₂(3×6) = log₂(18)입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "로그법칙으로 <code>log₂(6) + log₂(6)</code>를 하나로 합치면?",
    "choices": [
      "log₄(36)",
      "log₂(1)",
      "log₂(12)",
      "log₂(36)"
    ],
    "answer": 3,
    "okMsg": "로그의 합은 진수의 곱이므로 log₂(6×6) = log₂(36)입니다.",
    "explanationHtml": "로그의 합은 진수의 곱이므로 log₂(6×6) = log₂(36)입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "로그법칙으로 <code>log₂(2) + log₂(5)</code>를 하나로 합치면?",
    "choices": [
      "log₂(4)",
      "log₂(10)",
      "log₂(7)",
      "log₄(10)"
    ],
    "answer": 1,
    "okMsg": "로그의 합은 진수의 곱이므로 log₂(2×5) = log₂(10)입니다.",
    "explanationHtml": "로그의 합은 진수의 곱이므로 log₂(2×5) = log₂(10)입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "로그 성질로 <code>log<sub>2</sub>(64) + log<sub>2</sub>(16)</code>를 계산하면?",
    "choices": [
      "3",
      "10",
      "11",
      "24"
    ],
    "answer": 1,
    "okMsg": "6 + 4 = 10입니다.",
    "explanationHtml": "6 + 4 = 10입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "로그법칙으로 <code>log₂(4) + log₂(4)</code>를 하나로 합치면?",
    "choices": [
      "log₂(1)",
      "log₂(8)",
      "log₂(16)",
      "log₄(16)"
    ],
    "answer": 2,
    "okMsg": "로그의 합은 진수의 곱이므로 log₂(4×4) = log₂(16)입니다.",
    "explanationHtml": "로그의 합은 진수의 곱이므로 log₂(4×4) = log₂(16)입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>e<sup>ln(4) + ln(2)</sup></code>의 값은?",
    "choices": [
      "6",
      "16",
      "8",
      "4"
    ],
    "answer": 2,
    "okMsg": "ln(4) + ln(2) = ln(8)이므로 e^(ln(8)) = 8입니다.",
    "explanationHtml": "ln(4) + ln(2) = ln(8)이므로 e^(ln(8)) = 8입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>e<sup>ln(2) + ln(2)</sup></code>의 값은?",
    "choices": [
      "3",
      "5",
      "4",
      "2"
    ],
    "answer": 2,
    "okMsg": "ln(2) + ln(2) = ln(4)이므로 e^(ln(4)) = 4입니다.",
    "explanationHtml": "ln(2) + ln(2) = ln(4)이므로 e^(ln(4)) = 4입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>e<sup>ln(6) + ln(2)</sup></code>의 값은?",
    "choices": [
      "36",
      "12",
      "8",
      "64"
    ],
    "answer": 1,
    "okMsg": "ln(6) + ln(2) = ln(12)이므로 e^(ln(12)) = 12입니다.",
    "explanationHtml": "ln(6) + ln(2) = ln(12)이므로 e^(ln(12)) = 12입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "로그 성질로 <code>log<sub>3</sub>(243) + log<sub>3</sub>(81)</code>를 계산하면?",
    "choices": [
      "20",
      "9",
      "2",
      "10"
    ],
    "answer": 1,
    "okMsg": "5 + 4 = 9입니다.",
    "explanationHtml": "5 + 4 = 9입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "로그 성질로 <code>log<sub>4</sub>(16) + log<sub>4</sub>(1024)</code>를 계산하면?",
    "choices": [
      "7",
      "8",
      "4",
      "10"
    ],
    "answer": 0,
    "okMsg": "2 + 5 = 7입니다.",
    "explanationHtml": "2 + 5 = 7입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>e<sup>ln(3) + ln(2)</sup></code>의 값은?",
    "choices": [
      "9",
      "8",
      "6",
      "5"
    ],
    "answer": 2,
    "okMsg": "ln(3) + ln(2) = ln(6)이므로 e^(ln(6)) = 6입니다.",
    "explanationHtml": "ln(3) + ln(2) = ln(6)이므로 e^(ln(6)) = 6입니다."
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
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (-2))² + (y - (-3))² = 25</code>의 반지름은?",
    "choices": [
      "5",
      "25",
      "10",
      "6"
    ],
    "answer": 0,
    "okMsg": "r² = 25이므로 반지름 r = 5입니다.",
    "explanationHtml": "r² = 25이므로 반지름 r = 5입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (-1))² + (y - (4))² = 36</code>의 반지름은?",
    "choices": [
      "36",
      "6",
      "12",
      "7"
    ],
    "answer": 1,
    "okMsg": "r² = 36이므로 반지름 r = 6입니다.",
    "explanationHtml": "r² = 36이므로 반지름 r = 6입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (5))² + (y - (1))² = 4</code>의 반지름은?",
    "choices": [
      "4",
      "3",
      "7",
      "2"
    ],
    "answer": 3,
    "okMsg": "r² = 4이므로 반지름 r = 2입니다.",
    "explanationHtml": "r² = 4이므로 반지름 r = 2입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (1))² + (y - (-3))² = 16</code>의 반지름은?",
    "choices": [
      "4",
      "16",
      "5",
      "8"
    ],
    "answer": 0,
    "okMsg": "r² = 16이므로 반지름 r = 4입니다.",
    "explanationHtml": "r² = 16이므로 반지름 r = 4입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (2))² + (y - (-3))² = 4</code>의 반지름은?",
    "choices": [
      "4",
      "2",
      "3",
      "6"
    ],
    "answer": 1,
    "okMsg": "r² = 4이므로 반지름 r = 2입니다.",
    "explanationHtml": "r² = 4이므로 반지름 r = 2입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (-3))² + (y - (0))² = 49</code>의 반지름은?",
    "choices": [
      "7",
      "49",
      "14",
      "8"
    ],
    "answer": 0,
    "okMsg": "r² = 49이므로 반지름 r = 7입니다.",
    "explanationHtml": "r² = 49이므로 반지름 r = 7입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (-3))² + (y - (-1))² = 36</code>의 반지름은?",
    "choices": [
      "6",
      "7",
      "12",
      "36"
    ],
    "answer": 0,
    "okMsg": "r² = 36이므로 반지름 r = 6입니다.",
    "explanationHtml": "r² = 36이므로 반지름 r = 6입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (3))² + (y - (-1))² = 9</code>의 반지름은?",
    "choices": [
      "4",
      "6",
      "3",
      "9"
    ],
    "answer": 2,
    "okMsg": "r² = 9이므로 반지름 r = 3입니다.",
    "explanationHtml": "r² = 9이므로 반지름 r = 3입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (-4))² + (y - (5))² = 16</code>의 반지름은?",
    "choices": [
      "16",
      "5",
      "4",
      "8"
    ],
    "answer": 2,
    "okMsg": "r² = 16이므로 반지름 r = 4입니다.",
    "explanationHtml": "r² = 16이므로 반지름 r = 4입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (-4))² + (y - (2))² = 36</code>의 반지름은?",
    "choices": [
      "12",
      "6",
      "36",
      "7"
    ],
    "answer": 1,
    "okMsg": "r² = 36이므로 반지름 r = 6입니다.",
    "explanationHtml": "r² = 36이므로 반지름 r = 6입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (-2))² + (y - (5))² = 9</code>의 반지름은?",
    "choices": [
      "9",
      "6",
      "4",
      "3"
    ],
    "answer": 3,
    "okMsg": "r² = 9이므로 반지름 r = 3입니다.",
    "explanationHtml": "r² = 9이므로 반지름 r = 3입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (-2))² + (y - (1))² = 9</code>의 반지름은?",
    "choices": [
      "3",
      "4",
      "6",
      "9"
    ],
    "answer": 0,
    "okMsg": "r² = 9이므로 반지름 r = 3입니다.",
    "explanationHtml": "r² = 9이므로 반지름 r = 3입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (1))² + (y - (-4))² = 16</code>의 반지름은?",
    "choices": [
      "16",
      "5",
      "8",
      "4"
    ],
    "answer": 3,
    "okMsg": "r² = 16이므로 반지름 r = 4입니다.",
    "explanationHtml": "r² = 16이므로 반지름 r = 4입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (-4))² + (y - (5))² = 36</code>의 반지름은?",
    "choices": [
      "12",
      "7",
      "36",
      "6"
    ],
    "answer": 3,
    "okMsg": "r² = 36이므로 반지름 r = 6입니다.",
    "explanationHtml": "r² = 36이므로 반지름 r = 6입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "원의 방정식 <code>(x - (1))² + (y - (-5))² = 36</code>의 반지름은?",
    "choices": [
      "6",
      "36",
      "7",
      "12"
    ],
    "answer": 0,
    "okMsg": "r² = 36이므로 반지름 r = 6입니다.",
    "explanationHtml": "r² = 36이므로 반지름 r = 6입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "원 <code>x² + y² - 6x - -2y + (-6) = 0</code>의 중심 좌표는?",
    "choices": [
      "(6, -2)",
      "(-3, 1)",
      "(3, -1)",
      "(-1, 3)"
    ],
    "answer": 2,
    "okMsg": "완전제곱식으로 정리하면 (x-3)²+(y--1)²=16, 중심 (3, -1)입니다.",
    "explanationHtml": "완전제곱식으로 정리하면 (x-3)²+(y--1)²=16, 중심 (3, -1)입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "원 <code>x² + y² - 8x - 8y + (16) = 0</code>의 중심 좌표는?",
    "choices": [
      "(-4, -4)",
      "(4, 4)",
      "(5, 4)",
      "(8, 8)"
    ],
    "answer": 1,
    "okMsg": "완전제곱식으로 정리하면 (x-4)²+(y-4)²=16, 중심 (4, 4)입니다.",
    "explanationHtml": "완전제곱식으로 정리하면 (x-4)²+(y-4)²=16, 중심 (4, 4)입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "원 <code>x² + y² - -2x - 0y + (-8) = 0</code>의 중심 좌표는?",
    "choices": [
      "(-1, 0)",
      "(1, 0)",
      "(-2, 0)",
      "(0, -1)"
    ],
    "answer": 0,
    "okMsg": "완전제곱식으로 정리하면 (x--1)²+(y-0)²=9, 중심 (-1, 0)입니다.",
    "explanationHtml": "완전제곱식으로 정리하면 (x--1)²+(y-0)²=9, 중심 (-1, 0)입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "원 <code>x² + y² - -6x - -2y + (6) = 0</code>의 중심 좌표는?",
    "choices": [
      "(-6, -2)",
      "(-3, -1)",
      "(3, 1)",
      "(-1, -3)"
    ],
    "answer": 1,
    "okMsg": "완전제곱식으로 정리하면 (x--3)²+(y--1)²=4, 중심 (-3, -1)입니다.",
    "explanationHtml": "완전제곱식으로 정리하면 (x--3)²+(y--1)²=4, 중심 (-3, -1)입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "원 <code>x² + y² - -8x - 2y + (-19) = 0</code>의 중심 좌표는?",
    "choices": [
      "(1, -4)",
      "(4, -1)",
      "(-8, 2)",
      "(-4, 1)"
    ],
    "answer": 3,
    "okMsg": "완전제곱식으로 정리하면 (x--4)²+(y-1)²=36, 중심 (-4, 1)입니다.",
    "explanationHtml": "완전제곱식으로 정리하면 (x--4)²+(y-1)²=36, 중심 (-4, 1)입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "원 <code>x² + y² - 2x - 2y + (-23) = 0</code>의 중심 좌표는?",
    "choices": [
      "(2, 1)",
      "(-1, -1)",
      "(2, 2)",
      "(1, 1)"
    ],
    "answer": 3,
    "okMsg": "완전제곱식으로 정리하면 (x-1)²+(y-1)²=25, 중심 (1, 1)입니다.",
    "explanationHtml": "완전제곱식으로 정리하면 (x-1)²+(y-1)²=25, 중심 (1, 1)입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "원 <code>x² + y² - 2x - 2y + (-14) = 0</code>의 중심 좌표는?",
    "choices": [
      "(2, 2)",
      "(1, 1)",
      "(2, 1)",
      "(-1, -1)"
    ],
    "answer": 1,
    "okMsg": "완전제곱식으로 정리하면 (x-1)²+(y-1)²=16, 중심 (1, 1)입니다.",
    "explanationHtml": "완전제곱식으로 정리하면 (x-1)²+(y-1)²=16, 중심 (1, 1)입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "원 <code>x² + y² - -6x - -4y + (-12) = 0</code>의 중심 좌표는?",
    "choices": [
      "(-6, -4)",
      "(3, 2)",
      "(-2, -3)",
      "(-3, -2)"
    ],
    "answer": 3,
    "okMsg": "완전제곱식으로 정리하면 (x--3)²+(y--2)²=25, 중심 (-3, -2)입니다.",
    "explanationHtml": "완전제곱식으로 정리하면 (x--3)²+(y--2)²=25, 중심 (-3, -2)입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "원 <code>x² + y² - -6x - 6y + (-18) = 0</code>의 중심 좌표는?",
    "choices": [
      "(-3, 3) (+1)",
      "(3, -3)",
      "(-3, 3)",
      "(-6, 6)"
    ],
    "answer": 2,
    "okMsg": "완전제곱식으로 정리하면 (x--3)²+(y-3)²=36, 중심 (-3, 3)입니다.",
    "explanationHtml": "완전제곱식으로 정리하면 (x--3)²+(y-3)²=36, 중심 (-3, 3)입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "부등식 <code>x² + y² ≤ 25</code>가 나타내는 영역의 넓이는?",
    "choices": [
      "50π",
      "5π",
      "10π",
      "25π"
    ],
    "answer": 3,
    "okMsg": "반지름 5인 원의 넓이는 πr² = 25π입니다.",
    "explanationHtml": "반지름 5인 원의 넓이는 πr² = 25π입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "부등식 <code>x² + y² ≤ 4</code>가 나타내는 영역의 넓이는?",
    "choices": [
      "2π",
      "4π (+1)",
      "4π",
      "8π"
    ],
    "answer": 2,
    "okMsg": "반지름 2인 원의 넓이는 πr² = 4π입니다.",
    "explanationHtml": "반지름 2인 원의 넓이는 πr² = 4π입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "부등식 <code>x² + y² ≤ 36</code>가 나타내는 영역의 넓이는?",
    "choices": [
      "6π",
      "72π",
      "12π",
      "36π"
    ],
    "answer": 3,
    "okMsg": "반지름 6인 원의 넓이는 πr² = 36π입니다.",
    "explanationHtml": "반지름 6인 원의 넓이는 πr² = 36π입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "로그 성질로 <code>log<sub>2</sub>(32) + log<sub>2</sub>(4)</code>를 계산하면?",
    "choices": [
      "10",
      "7",
      "8",
      "4"
    ],
    "answer": 1,
    "okMsg": "5 + 2 = 7입니다.",
    "explanationHtml": "5 + 2 = 7입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "로그 성질로 <code>log<sub>5</sub>(15625) + log<sub>5</sub>(5)</code>를 계산하면?",
    "choices": [
      "6",
      "7",
      "8",
      "9"
    ],
    "answer": 1,
    "okMsg": "6 + 1 = 7입니다.",
    "explanationHtml": "6 + 1 = 7입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "부등식 <code>x² + y² ≤ 49</code>가 나타내는 영역의 넓이는?",
    "choices": [
      "7π",
      "14π",
      "49π",
      "98π"
    ],
    "answer": 2,
    "okMsg": "반지름 7인 원의 넓이는 πr² = 49π입니다.",
    "explanationHtml": "반지름 7인 원의 넓이는 πr² = 49π입니다."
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
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/16 + y²/4 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "4",
      "8",
      "16",
      "6"
    ],
    "answer": 1,
    "okMsg": "a = 4 > b = 2이므로 장축의 길이는 2a = 8입니다.",
    "explanationHtml": "a = 4 > b = 2이므로 장축의 길이는 2a = 8입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/49 + y²/4 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "7",
      "49",
      "4",
      "14"
    ],
    "answer": 3,
    "okMsg": "a = 7 > b = 2이므로 장축의 길이는 2a = 14입니다.",
    "explanationHtml": "a = 7 > b = 2이므로 장축의 길이는 2a = 14입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/81 + y²/9 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "9",
      "18",
      "81",
      "6"
    ],
    "answer": 1,
    "okMsg": "a = 9 > b = 3이므로 장축의 길이는 2a = 18입니다.",
    "explanationHtml": "a = 9 > b = 3이므로 장축의 길이는 2a = 18입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/49 + y²/1 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "2",
      "7",
      "14",
      "49"
    ],
    "answer": 2,
    "okMsg": "a = 7 > b = 1이므로 장축의 길이는 2a = 14입니다.",
    "explanationHtml": "a = 7 > b = 1이므로 장축의 길이는 2a = 14입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/64 + y²/9 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "64",
      "6",
      "8",
      "16"
    ],
    "answer": 3,
    "okMsg": "a = 8 > b = 3이므로 장축의 길이는 2a = 16입니다.",
    "explanationHtml": "a = 8 > b = 3이므로 장축의 길이는 2a = 16입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/49 + y²/9 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "7",
      "49",
      "14",
      "6"
    ],
    "answer": 2,
    "okMsg": "a = 7 > b = 3이므로 장축의 길이는 2a = 14입니다.",
    "explanationHtml": "a = 7 > b = 3이므로 장축의 길이는 2a = 14입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/36 + y²/4 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "36",
      "12",
      "6",
      "4"
    ],
    "answer": 1,
    "okMsg": "a = 6 > b = 2이므로 장축의 길이는 2a = 12입니다.",
    "explanationHtml": "a = 6 > b = 2이므로 장축의 길이는 2a = 12입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/81 + y²/1 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "9",
      "18",
      "81",
      "2"
    ],
    "answer": 1,
    "okMsg": "a = 9 > b = 1이므로 장축의 길이는 2a = 18입니다.",
    "explanationHtml": "a = 9 > b = 1이므로 장축의 길이는 2a = 18입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/16 + y²/1 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "16",
      "4",
      "8",
      "2"
    ],
    "answer": 2,
    "okMsg": "a = 4 > b = 1이므로 장축의 길이는 2a = 8입니다.",
    "explanationHtml": "a = 4 > b = 1이므로 장축의 길이는 2a = 8입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/64 + y²/1 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "8",
      "64",
      "2",
      "16"
    ],
    "answer": 3,
    "okMsg": "a = 8 > b = 1이므로 장축의 길이는 2a = 16입니다.",
    "explanationHtml": "a = 8 > b = 1이므로 장축의 길이는 2a = 16입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "육십분법 각도 <code>210°</code>를 호도법(라디안)으로 바꾸면 <code>( ? )π</code>이다. 빈칸에 들어갈 기약분수는?",
    "choices": [
      "7/6",
      "6/7",
      "7/3",
      "7/12"
    ],
    "answer": 0,
    "okMsg": "210° × (π/180°) = 7/6π입니다.",
    "explanationHtml": "210° × (π/180°) = 7/6π입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/64 + y²/4 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "64",
      "8",
      "16",
      "4"
    ],
    "answer": 2,
    "okMsg": "a = 8 > b = 2이므로 장축의 길이는 2a = 16입니다.",
    "explanationHtml": "a = 8 > b = 2이므로 장축의 길이는 2a = 16입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "타원 <code>x²/36 + y²/1 = 1</code>의 <strong>장축의 길이</strong>는?",
    "choices": [
      "6",
      "36",
      "2",
      "12"
    ],
    "answer": 3,
    "okMsg": "a = 6 > b = 1이므로 장축의 길이는 2a = 12입니다.",
    "explanationHtml": "a = 6 > b = 1이므로 장축의 길이는 2a = 12입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "육십분법 각도 <code>225°</code>를 호도법(라디안)으로 바꾸면 <code>( ? )π</code>이다. 빈칸에 들어갈 기약분수는?",
    "choices": [
      "4/5",
      "5/2",
      "5/4",
      "5/8"
    ],
    "answer": 2,
    "okMsg": "225° × (π/180°) = 5/4π입니다.",
    "explanationHtml": "225° × (π/180°) = 5/4π입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "육십분법 각도 <code>255°</code>를 호도법(라디안)으로 바꾸면 <code>( ? )π</code>이다. 빈칸에 들어갈 기약분수는?",
    "choices": [
      "17/6",
      "17/12",
      "17/24",
      "12/17"
    ],
    "answer": 1,
    "okMsg": "255° × (π/180°) = 17/12π입니다.",
    "explanationHtml": "255° × (π/180°) = 17/12π입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "타원 <code>x²/25 + y²/16 = 1</code>의 초점 좌표 <code>(±c, 0)</code>에서 <code>c</code>는?",
    "choices": [
      "4",
      "9",
      "1",
      "3"
    ],
    "answer": 3,
    "okMsg": "c² = a² - b² = 25-16 = 9이므로 c = 3입니다.",
    "explanationHtml": "c² = a² - b² = 25-16 = 9이므로 c = 3입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "타원 <code>x²/100 + y²/36 = 1</code>의 초점 좌표 <code>(±c, 0)</code>에서 <code>c</code>는?",
    "choices": [
      "8",
      "16",
      "6",
      "4"
    ],
    "answer": 0,
    "okMsg": "c² = a² - b² = 100-36 = 64이므로 c = 8입니다.",
    "explanationHtml": "c² = a² - b² = 100-36 = 64이므로 c = 8입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "타원 <code>x²/100 + y²/64 = 1</code>의 초점 좌표 <code>(±c, 0)</code>에서 <code>c</code>는?",
    "choices": [
      "8",
      "6",
      "18",
      "2"
    ],
    "answer": 1,
    "okMsg": "c² = a² - b² = 100-64 = 36이므로 c = 6입니다.",
    "explanationHtml": "c² = a² - b² = 100-64 = 36이므로 c = 6입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "육십분법 각도 <code>15°</code>를 호도법(라디안)으로 바꾸면 <code>( ? )π</code>이다. 빈칸에 들어갈 기약분수는?",
    "choices": [
      "1/6",
      "12",
      "1/24",
      "1/12"
    ],
    "answer": 3,
    "okMsg": "15° × (π/180°) = 1/12π입니다.",
    "explanationHtml": "15° × (π/180°) = 1/12π입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "육십분법 각도 <code>60°</code>를 호도법(라디안)으로 바꾸면 <code>( ? )π</code>이다. 빈칸에 들어갈 기약분수는?",
    "choices": [
      "1/6",
      "3",
      "2/3",
      "1/3"
    ],
    "answer": 3,
    "okMsg": "60° × (π/180°) = 1/3π입니다.",
    "explanationHtml": "60° × (π/180°) = 1/3π입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "타원 <code>x²/169 + y²/144 = 1</code>의 초점 좌표 <code>(±c, 0)</code>에서 <code>c</code>는?",
    "choices": [
      "5",
      "12",
      "1",
      "25"
    ],
    "answer": 0,
    "okMsg": "c² = a² - b² = 169-144 = 25이므로 c = 5입니다.",
    "explanationHtml": "c² = a² - b² = 169-144 = 25이므로 c = 5입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "육십분법 각도 <code>180°</code>를 호도법(라디안)으로 바꾸면 <code>( ? )π</code>이다. 빈칸에 들어갈 기약분수는?",
    "choices": [
      "1/2",
      "2",
      "0",
      "1"
    ],
    "answer": 3,
    "okMsg": "180° × (π/180°) = 1π입니다.",
    "explanationHtml": "180° × (π/180°) = 1π입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "육십분법 각도 <code>135°</code>를 호도법(라디안)으로 바꾸면 <code>( ? )π</code>이다. 빈칸에 들어갈 기약분수는?",
    "choices": [
      "3/8",
      "3/2",
      "3/4",
      "4/3"
    ],
    "answer": 2,
    "okMsg": "135° × (π/180°) = 3/4π입니다.",
    "explanationHtml": "135° × (π/180°) = 3/4π입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "타원 <code>x²/25 + y²/9 = 1</code>의 초점 좌표 <code>(±c, 0)</code>에서 <code>c</code>는?",
    "choices": [
      "4",
      "3",
      "2",
      "8"
    ],
    "answer": 0,
    "okMsg": "c² = a² - b² = 25-9 = 16이므로 c = 4입니다.",
    "explanationHtml": "c² = a² - b² = 25-9 = 16이므로 c = 4입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "쌍곡선 <code>x²/36 - y²/36 = 1</code>의 점근선 방정식은?",
    "choices": [
      "y = ±6x",
      "y = ±(36/36)x",
      "y = ±(6/6)x",
      "y = ±36x"
    ],
    "answer": 2,
    "okMsg": "쌍곡선의 점근선은 y = ±(b/a)x = ±(6/6)x입니다.",
    "explanationHtml": "쌍곡선의 점근선은 y = ±(b/a)x = ±(6/6)x입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "쌍곡선 <code>x²/25 - y²/36 = 1</code>의 점근선 방정식은?",
    "choices": [
      "y = ±(5/6)x",
      "y = ±30x",
      "y = ±(36/25)x",
      "y = ±(6/5)x"
    ],
    "answer": 3,
    "okMsg": "쌍곡선의 점근선은 y = ±(b/a)x = ±(6/5)x입니다.",
    "explanationHtml": "쌍곡선의 점근선은 y = ±(b/a)x = ±(6/5)x입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "쌍곡선 <code>x²/25 - y²/9 = 1</code>의 점근선 방정식은?",
    "choices": [
      "y = ±(3/5)x",
      "y = ±(9/25)x",
      "y = ±(5/3)x",
      "y = ±15x"
    ],
    "answer": 0,
    "okMsg": "쌍곡선의 점근선은 y = ±(b/a)x = ±(3/5)x입니다.",
    "explanationHtml": "쌍곡선의 점근선은 y = ±(b/a)x = ±(3/5)x입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "육십분법 각도 <code>195°</code>를 호도법(라디안)으로 바꾸면 <code>( ? )π</code>이다. 빈칸에 들어갈 기약분수는?",
    "choices": [
      "13/6",
      "12/13",
      "13/12",
      "13/24"
    ],
    "answer": 2,
    "okMsg": "195° × (π/180°) = 13/12π입니다.",
    "explanationHtml": "195° × (π/180°) = 13/12π입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "쌍곡선 <code>x²/4 - y²/9 = 1</code>의 점근선 방정식은?",
    "choices": [
      "y = ±6x",
      "y = ±(9/4)x",
      "y = ±(3/2)x",
      "y = ±(2/3)x"
    ],
    "answer": 2,
    "okMsg": "쌍곡선의 점근선은 y = ±(b/a)x = ±(3/2)x입니다.",
    "explanationHtml": "쌍곡선의 점근선은 y = ±(b/a)x = ±(3/2)x입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "쌍곡선 <code>x²/4 - y²/16 = 1</code>의 점근선 방정식은?",
    "choices": [
      "y = ±(4/2)x",
      "y = ±8x",
      "y = ±(16/4)x",
      "y = ±(2/4)x"
    ],
    "answer": 0,
    "okMsg": "쌍곡선의 점근선은 y = ±(b/a)x = ±(4/2)x입니다.",
    "explanationHtml": "쌍곡선의 점근선은 y = ±(b/a)x = ±(4/2)x입니다."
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
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (-3))(x - 7) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "-7 < x < --3",
      "-3 ≤ x ≤ 7",
      "-3 < x < 7",
      "x < -3 또는 x > 7"
    ],
    "answer": 2,
    "okMsg": "0보다 작으므로 두 근 사이인 -3 < x < 7입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 -3 < x < 7입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (-2))(x - 7) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "-7 < x < --2",
      "-2 ≤ x ≤ 7",
      "x < -2 또는 x > 7",
      "-2 < x < 7"
    ],
    "answer": 3,
    "okMsg": "0보다 작으므로 두 근 사이인 -2 < x < 7입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 -2 < x < 7입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (2))(x - 8) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "-8 < x < -2",
      "x < 2 또는 x > 8",
      "2 < x < 8",
      "2 ≤ x ≤ 8"
    ],
    "answer": 2,
    "okMsg": "0보다 작으므로 두 근 사이인 2 < x < 8입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 2 < x < 8입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "첫째항 <code>a₁ = 5</code>, 공차 <code>d = 12</code>인 등차수열의 제<code>14</code>항 <code>a_14</code>은?",
    "choices": [
      "82",
      "161",
      "173",
      "149"
    ],
    "answer": 1,
    "okMsg": "a_14 = 5 + (14-1)×12 = 161입니다.",
    "explanationHtml": "a_14 = 5 + (14-1)×12 = 161입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (-1))(x - 5) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "-5 < x < --1",
      "-1 < x < 5",
      "x < -1 또는 x > 5",
      "-1 ≤ x ≤ 5"
    ],
    "answer": 1,
    "okMsg": "0보다 작으므로 두 근 사이인 -1 < x < 5입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 -1 < x < 5입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (-4))(x - 4) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "-4 < x < 4",
      "-4 ≤ x ≤ 4",
      "x < -4 또는 x > 4",
      "-4 < x < --4"
    ],
    "answer": 0,
    "okMsg": "0보다 작으므로 두 근 사이인 -4 < x < 4입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 -4 < x < 4입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (-2))(x - 4) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "x < -2 또는 x > 4",
      "-2 ≤ x ≤ 4",
      "-2 < x < 4",
      "-4 < x < --2"
    ],
    "answer": 2,
    "okMsg": "0보다 작으므로 두 근 사이인 -2 < x < 4입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 -2 < x < 4입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (-1))(x - 6) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "-1 < x < 6",
      "x < -1 또는 x > 6",
      "-1 ≤ x ≤ 6",
      "-6 < x < --1"
    ],
    "answer": 0,
    "okMsg": "0보다 작으므로 두 근 사이인 -1 < x < 6입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 -1 < x < 6입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (-4))(x - 8) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "-4 ≤ x ≤ 8",
      "-8 < x < --4",
      "-4 < x < 8",
      "x < -4 또는 x > 8"
    ],
    "answer": 2,
    "okMsg": "0보다 작으므로 두 근 사이인 -4 < x < 8입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 -4 < x < 8입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (-3))(x - 3) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "-3 < x < --3",
      "-3 < x < 3",
      "x < -3 또는 x > 3",
      "-3 ≤ x ≤ 3"
    ],
    "answer": 1,
    "okMsg": "0보다 작으므로 두 근 사이인 -3 < x < 3입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 -3 < x < 3입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "첫째항 <code>a₁ = 18</code>, 공차 <code>d = 2</code>인 등차수열의 제<code>15</code>항 <code>a_15</code>은?",
    "choices": [
      "46",
      "44",
      "48",
      "272"
    ],
    "answer": 0,
    "okMsg": "a_15 = 18 + (15-1)×2 = 46입니다.",
    "explanationHtml": "a_15 = 18 + (15-1)×2 = 46입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (2))(x - 7) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "2 < x < 7",
      "-7 < x < -2",
      "x < 2 또는 x > 7",
      "2 ≤ x ≤ 7"
    ],
    "answer": 0,
    "okMsg": "0보다 작으므로 두 근 사이인 2 < x < 7입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 2 < x < 7입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (0))(x - 6) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "x < 0 또는 x > 6",
      "-6 < x < -0",
      "0 < x < 6",
      "0 ≤ x ≤ 6"
    ],
    "answer": 2,
    "okMsg": "0보다 작으므로 두 근 사이인 0 < x < 6입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 0 < x < 6입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이차부등식 <code>(x - (0))(x - 7) &lt; 0</code>의 해의 구간은?",
    "choices": [
      "-7 < x < -0",
      "0 ≤ x ≤ 7",
      "0 < x < 7",
      "x < 0 또는 x > 7"
    ],
    "answer": 2,
    "okMsg": "0보다 작으므로 두 근 사이인 0 < x < 7입니다.",
    "explanationHtml": "0보다 작으므로 두 근 사이인 0 < x < 7입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "첫째항 <code>a₁ = 9</code>, 공차 <code>d = 7</code>인 등차수열의 제<code>7</code>항 <code>a_7</code>은?",
    "choices": [
      "70",
      "44",
      "58",
      "51"
    ],
    "answer": 3,
    "okMsg": "a_7 = 9 + (7-1)×7 = 51입니다.",
    "explanationHtml": "a_7 = 9 + (7-1)×7 = 51입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이차부등식 <code>(x - (-3))(x - 3) &lt; 0</code>을 만족하는 <strong>정수 x의 개수</strong>는?",
    "choices": [
      "4",
      "5",
      "7",
      "6"
    ],
    "answer": 1,
    "okMsg": "-3 < x < 3 사이의 정수는 3 - (-3) - 1 = 5개입니다.",
    "explanationHtml": "-3 < x < 3 사이의 정수는 3 - (-3) - 1 = 5개입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "첫째항 <code>a₁ = 6</code>, 공차 <code>d = 5</code>인 등차수열의 제<code>14</code>항 <code>a_14</code>은?",
    "choices": [
      "66",
      "76",
      "71",
      "89"
    ],
    "answer": 2,
    "okMsg": "a_14 = 6 + (14-1)×5 = 71입니다.",
    "explanationHtml": "a_14 = 6 + (14-1)×5 = 71입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이차부등식 <code>(x - (-3))(x - 7) &lt; 0</code>을 만족하는 <strong>정수 x의 개수</strong>는?",
    "choices": [
      "9",
      "11",
      "10",
      "8"
    ],
    "answer": 0,
    "okMsg": "-3 < x < 7 사이의 정수는 7 - (-3) - 1 = 9개입니다.",
    "explanationHtml": "-3 < x < 7 사이의 정수는 7 - (-3) - 1 = 9개입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이차부등식 <code>(x - (-2))(x - 3) &lt; 0</code>을 만족하는 <strong>정수 x의 개수</strong>는?",
    "choices": [
      "4",
      "6",
      "3",
      "5"
    ],
    "answer": 0,
    "okMsg": "-2 < x < 3 사이의 정수는 3 - (-2) - 1 = 4개입니다.",
    "explanationHtml": "-2 < x < 3 사이의 정수는 3 - (-2) - 1 = 4개입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이차부등식 <code>(x - (2))(x - 6) &lt; 0</code>을 만족하는 <strong>정수 x의 개수</strong>는?",
    "choices": [
      "3",
      "5",
      "4",
      "2"
    ],
    "answer": 0,
    "okMsg": "2 < x < 6 사이의 정수는 6 - (2) - 1 = 3개입니다.",
    "explanationHtml": "2 < x < 6 사이의 정수는 6 - (2) - 1 = 3개입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이차부등식 <code>(x - (0))(x - 7) &lt; 0</code>을 만족하는 <strong>정수 x의 개수</strong>는?",
    "choices": [
      "6",
      "7",
      "5",
      "8"
    ],
    "answer": 0,
    "okMsg": "0 < x < 7 사이의 정수는 7 - (0) - 1 = 6개입니다.",
    "explanationHtml": "0 < x < 7 사이의 정수는 7 - (0) - 1 = 6개입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이차부등식 <code>(x - (2))(x - 4) &lt; 0</code>을 만족하는 <strong>정수 x의 개수</strong>는?",
    "choices": [
      "3",
      "0",
      "2",
      "1"
    ],
    "answer": 3,
    "okMsg": "2 < x < 4 사이의 정수는 4 - (2) - 1 = 1개입니다.",
    "explanationHtml": "2 < x < 4 사이의 정수는 4 - (2) - 1 = 1개입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이차부등식 <code>(x - (-3))(x - 5) &lt; 0</code>을 만족하는 <strong>정수 x의 개수</strong>는?",
    "choices": [
      "8",
      "7",
      "6",
      "9"
    ],
    "answer": 1,
    "okMsg": "-3 < x < 5 사이의 정수는 5 - (-3) - 1 = 7개입니다.",
    "explanationHtml": "-3 < x < 5 사이의 정수는 5 - (-3) - 1 = 7개입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이차부등식 <code>(x - (1))(x - 3) &lt; 0</code>을 만족하는 <strong>정수 x의 개수</strong>는?",
    "choices": [
      "3",
      "1",
      "2",
      "0"
    ],
    "answer": 1,
    "okMsg": "1 < x < 3 사이의 정수는 3 - (1) - 1 = 1개입니다.",
    "explanationHtml": "1 < x < 3 사이의 정수는 3 - (1) - 1 = 1개입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "부등식 <code>x² + y² &lt; 4</code>이 좌표평면에서 나타내는 영역은?",
    "choices": [
      "반지름 2인 원의 내부 (경계선 포함)",
      "반지름 2인 원의 내부 (경계선 불포함)",
      "반지름 4인 원의 내부",
      "반지름 2인 원의 외부"
    ],
    "answer": 1,
    "okMsg": "등호가 없는 < 이므로 반지름 2인 원의 경계 제외 내부입니다.",
    "explanationHtml": "등호가 없는 < 이므로 반지름 2인 원의 경계 제외 내부입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "첫째항 <code>a₁ = 17</code>, 공차 <code>d = 8</code>인 등차수열의 제<code>12</code>항 <code>a_12</code>은?",
    "choices": [
      "113",
      "97",
      "212",
      "105"
    ],
    "answer": 3,
    "okMsg": "a_12 = 17 + (12-1)×8 = 105입니다.",
    "explanationHtml": "a_12 = 17 + (12-1)×8 = 105입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "부등식 <code>x² + y² &lt; 36</code>이 좌표평면에서 나타내는 영역은?",
    "choices": [
      "반지름 36인 원의 내부",
      "반지름 6인 원의 외부",
      "반지름 6인 원의 내부 (경계선 포함)",
      "반지름 6인 원의 내부 (경계선 불포함)"
    ],
    "answer": 3,
    "okMsg": "등호가 없는 < 이므로 반지름 6인 원의 경계 제외 내부입니다.",
    "explanationHtml": "등호가 없는 < 이므로 반지름 6인 원의 경계 제외 내부입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "부등식 <code>x² + y² &lt; 16</code>이 좌표평면에서 나타내는 영역은?",
    "choices": [
      "반지름 16인 원의 내부",
      "반지름 4인 원의 내부 (경계선 불포함)",
      "반지름 4인 원의 내부 (경계선 포함)",
      "반지름 4인 원의 외부"
    ],
    "answer": 1,
    "okMsg": "등호가 없는 < 이므로 반지름 4인 원의 경계 제외 내부입니다.",
    "explanationHtml": "등호가 없는 < 이므로 반지름 4인 원의 경계 제외 내부입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "첫째항 <code>a₁ = 3</code>, 공차 <code>d = 4</code>인 등차수열의 제<code>20</code>항 <code>a_20</code>은?",
    "choices": [
      "64",
      "83",
      "79",
      "75"
    ],
    "answer": 2,
    "okMsg": "a_20 = 3 + (20-1)×4 = 79입니다.",
    "explanationHtml": "a_20 = 3 + (20-1)×4 = 79입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "부등식 <code>x² + y² &lt; 9</code>이 좌표평면에서 나타내는 영역은?",
    "choices": [
      "반지름 9인 원의 내부",
      "반지름 3인 원의 내부 (경계선 포함)",
      "반지름 3인 원의 내부 (경계선 불포함)",
      "반지름 3인 원의 외부"
    ],
    "answer": 2,
    "okMsg": "등호가 없는 < 이므로 반지름 3인 원의 경계 제외 내부입니다.",
    "explanationHtml": "등호가 없는 < 이므로 반지름 3인 원의 경계 제외 내부입니다."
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
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>0</code>, 공차가 <code>3</code>인 등차수열의 제<code>5</code>항은?",
    "choices": [
      "12",
      "15",
      "13",
      "9"
    ],
    "answer": 0,
    "okMsg": "a_5 = 0 + (5-1)·3 = 12입니다.",
    "explanationHtml": "a_5 = 0 + (5-1)·3 = 12입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>-5</code>, 공차가 <code>3</code>인 등차수열의 제<code>8</code>항은?",
    "choices": [
      "17",
      "19",
      "16",
      "13"
    ],
    "answer": 2,
    "okMsg": "a_8 = -5 + (8-1)·3 = 16입니다.",
    "explanationHtml": "a_8 = -5 + (8-1)·3 = 16입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>3</code>, 공차가 <code>6</code>인 등차수열의 제<code>7</code>항은?",
    "choices": [
      "40",
      "33",
      "39",
      "45"
    ],
    "answer": 2,
    "okMsg": "a_7 = 3 + (7-1)·6 = 39입니다.",
    "explanationHtml": "a_7 = 3 + (7-1)·6 = 39입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>-5</code>, 공차가 <code>6</code>인 등차수열의 제<code>10</code>항은?",
    "choices": [
      "55",
      "43",
      "49",
      "50"
    ],
    "answer": 2,
    "okMsg": "a_10 = -5 + (10-1)·6 = 49입니다.",
    "explanationHtml": "a_10 = -5 + (10-1)·6 = 49입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>0</code>, 공차가 <code>2</code>인 등차수열의 제<code>9</code>항은?",
    "choices": [
      "18",
      "14",
      "17",
      "16"
    ],
    "answer": 3,
    "okMsg": "a_9 = 0 + (9-1)·2 = 16입니다.",
    "explanationHtml": "a_9 = 0 + (9-1)·2 = 16입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>7</code>, 공차가 <code>2</code>인 등차수열의 제<code>6</code>항은?",
    "choices": [
      "17",
      "15",
      "18",
      "19"
    ],
    "answer": 0,
    "okMsg": "a_6 = 7 + (6-1)·2 = 17입니다.",
    "explanationHtml": "a_6 = 7 + (6-1)·2 = 17입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>-2</code>, 공차가 <code>4</code>인 등차수열의 제<code>11</code>항은?",
    "choices": [
      "39",
      "42",
      "38",
      "34"
    ],
    "answer": 2,
    "okMsg": "a_11 = -2 + (11-1)·4 = 38입니다.",
    "explanationHtml": "a_11 = -2 + (11-1)·4 = 38입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>-1</code>, 공차가 <code>5</code>인 등차수열의 제<code>12</code>항은?",
    "choices": [
      "54",
      "55",
      "59",
      "49"
    ],
    "answer": 0,
    "okMsg": "a_12 = -1 + (12-1)·5 = 54입니다.",
    "explanationHtml": "a_12 = -1 + (12-1)·5 = 54입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>8</code>, 공차가 <code>2</code>인 등차수열의 제<code>9</code>항은?",
    "choices": [
      "22",
      "25",
      "24",
      "26"
    ],
    "answer": 2,
    "okMsg": "a_9 = 8 + (9-1)·2 = 24입니다.",
    "explanationHtml": "a_9 = 8 + (9-1)·2 = 24입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>-1</code>, 공차가 <code>6</code>인 등차수열의 제<code>6</code>항은?",
    "choices": [
      "29",
      "30",
      "23",
      "35"
    ],
    "answer": 0,
    "okMsg": "a_6 = -1 + (6-1)·6 = 29입니다.",
    "explanationHtml": "a_6 = -1 + (6-1)·6 = 29입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>-1</code>, 공차가 <code>3</code>인 등차수열의 제<code>9</code>항은?",
    "choices": [
      "23",
      "24",
      "26",
      "20"
    ],
    "answer": 0,
    "okMsg": "a_9 = -1 + (9-1)·3 = 23입니다.",
    "explanationHtml": "a_9 = -1 + (9-1)·3 = 23입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>6</code>, 공차가 <code>6</code>인 등차수열의 제<code>5</code>항은?",
    "choices": [
      "36",
      "24",
      "30",
      "31"
    ],
    "answer": 2,
    "okMsg": "a_5 = 6 + (5-1)·6 = 30입니다.",
    "explanationHtml": "a_5 = 6 + (5-1)·6 = 30입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>1</code>, 공차가 <code>5</code>인 등차수열의 제<code>10</code>항은?",
    "choices": [
      "47",
      "41",
      "46",
      "51"
    ],
    "answer": 2,
    "okMsg": "a_10 = 1 + (10-1)·5 = 46입니다.",
    "explanationHtml": "a_10 = 1 + (10-1)·5 = 46입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>4</code>, 공차가 <code>6</code>인 등차수열의 제<code>7</code>항은?",
    "choices": [
      "34",
      "46",
      "40",
      "41"
    ],
    "answer": 2,
    "okMsg": "a_7 = 4 + (7-1)·6 = 40입니다.",
    "explanationHtml": "a_7 = 4 + (7-1)·6 = 40입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "첫째항이 <code>0</code>, 공차가 <code>3</code>인 등차수열의 제<code>8</code>항은?",
    "choices": [
      "22",
      "24",
      "18",
      "21"
    ],
    "answer": 3,
    "okMsg": "a_8 = 0 + (8-1)·3 = 21입니다.",
    "explanationHtml": "a_8 = 0 + (8-1)·3 = 21입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항 <code>2</code>, 공차 <code>4</code>인 등차수열의 첫째항부터 제<code>7</code>항까지의 합 <code>S<sub>7</sub></code>은?",
    "choices": [
      "105",
      "94",
      "182",
      "98"
    ],
    "answer": 3,
    "okMsg": "S_7 = 7(2·2 + 6·4)/2 = 98입니다.",
    "explanationHtml": "S_7 = 7(2·2 + 6·4)/2 = 98입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항 <code>6</code>, 공차 <code>4</code>인 등차수열의 첫째항부터 제<code>10</code>항까지의 합 <code>S<sub>10</sub></code>은?",
    "choices": [
      "236",
      "250",
      "420",
      "240"
    ],
    "answer": 3,
    "okMsg": "S_10 = 10(2·6 + 9·4)/2 = 240입니다.",
    "explanationHtml": "S_10 = 10(2·6 + 9·4)/2 = 240입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항 <code>4</code>, 공차 <code>3</code>인 등차수열의 첫째항부터 제<code>10</code>항까지의 합 <code>S<sub>10</sub></code>은?",
    "choices": [
      "172",
      "185",
      "310",
      "175"
    ],
    "answer": 3,
    "okMsg": "S_10 = 10(2·4 + 9·3)/2 = 175입니다.",
    "explanationHtml": "S_10 = 10(2·4 + 9·3)/2 = 175입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항 <code>3</code>, 공차 <code>3</code>인 등차수열의 첫째항부터 제<code>6</code>항까지의 합 <code>S<sub>6</sub></code>은?",
    "choices": [
      "60",
      "69",
      "108",
      "63"
    ],
    "answer": 3,
    "okMsg": "S_6 = 6(2·3 + 5·3)/2 = 63입니다.",
    "explanationHtml": "S_6 = 6(2·3 + 5·3)/2 = 63입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항 <code>1</code>, 공차 <code>3</code>인 등차수열의 첫째항부터 제<code>6</code>항까지의 합 <code>S<sub>6</sub></code>은?",
    "choices": [
      "57",
      "48",
      "51",
      "96"
    ],
    "answer": 2,
    "okMsg": "S_6 = 6(2·1 + 5·3)/2 = 51입니다.",
    "explanationHtml": "S_6 = 6(2·1 + 5·3)/2 = 51입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항 <code>2</code>, 공차 <code>5</code>인 등차수열의 첫째항부터 제<code>8</code>항까지의 합 <code>S<sub>8</sub></code>은?",
    "choices": [
      "151",
      "164",
      "156",
      "296"
    ],
    "answer": 2,
    "okMsg": "S_8 = 8(2·2 + 7·5)/2 = 156입니다.",
    "explanationHtml": "S_8 = 8(2·2 + 7·5)/2 = 156입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항 <code>6</code>, 공차 <code>4</code>인 등차수열의 첫째항부터 제<code>7</code>항까지의 합 <code>S<sub>7</sub></code>은?",
    "choices": [
      "133",
      "210",
      "122",
      "126"
    ],
    "answer": 3,
    "okMsg": "S_7 = 7(2·6 + 6·4)/2 = 126입니다.",
    "explanationHtml": "S_7 = 7(2·6 + 6·4)/2 = 126입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항 <code>6</code>, 공차 <code>2</code>인 등차수열의 첫째항부터 제<code>5</code>항까지의 합 <code>S<sub>5</sub></code>은?",
    "choices": [
      "50",
      "48",
      "70",
      "55"
    ],
    "answer": 0,
    "okMsg": "S_5 = 5(2·6 + 4·2)/2 = 50입니다.",
    "explanationHtml": "S_5 = 5(2·6 + 4·2)/2 = 50입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "첫째항 <code>3</code>, 공차 <code>2</code>인 등차수열의 첫째항부터 제<code>5</code>항까지의 합 <code>S<sub>5</sub></code>은?",
    "choices": [
      "55",
      "33",
      "35",
      "40"
    ],
    "answer": 2,
    "okMsg": "S_5 = 5(2·3 + 4·2)/2 = 35입니다.",
    "explanationHtml": "S_5 = 5(2·3 + 4·2)/2 = 35입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "세 수 <code>18, x, 22</code>가 이 순서대로 등차수열을 이룰 때 <code>x</code>는?",
    "choices": [
      "19",
      "40",
      "21",
      "20"
    ],
    "answer": 3,
    "okMsg": "등차중항 성질 2x = 18 + 22이므로 x = 20입니다.",
    "explanationHtml": "등차중항 성질 2x = 18 + 22이므로 x = 20입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "세 수 <code>16, x, 26</code>가 이 순서대로 등차수열을 이룰 때 <code>x</code>는?",
    "choices": [
      "20",
      "21",
      "42",
      "22"
    ],
    "answer": 1,
    "okMsg": "등차중항 성질 2x = 16 + 26이므로 x = 21입니다.",
    "explanationHtml": "등차중항 성질 2x = 16 + 26이므로 x = 21입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "세 수 <code>16, x, 18</code>가 이 순서대로 등차수열을 이룰 때 <code>x</code>는?",
    "choices": [
      "34",
      "16",
      "17",
      "18"
    ],
    "answer": 2,
    "okMsg": "등차중항 성질 2x = 16 + 18이므로 x = 17입니다.",
    "explanationHtml": "등차중항 성질 2x = 16 + 18이므로 x = 17입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "세 수 <code>20, x, 26</code>가 이 순서대로 등차수열을 이룰 때 <code>x</code>는?",
    "choices": [
      "23",
      "46",
      "22",
      "24"
    ],
    "answer": 0,
    "okMsg": "등차중항 성질 2x = 20 + 26이므로 x = 23입니다.",
    "explanationHtml": "등차중항 성질 2x = 20 + 26이므로 x = 23입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "세 수 <code>20, x, 8</code>가 이 순서대로 등차수열을 이룰 때 <code>x</code>는?",
    "choices": [
      "13",
      "28",
      "15",
      "14"
    ],
    "answer": 3,
    "okMsg": "등차중항 성질 2x = 20 + 8이므로 x = 14입니다.",
    "explanationHtml": "등차중항 성질 2x = 20 + 8이므로 x = 14입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "세 수 <code>14, x, 14</code>가 이 순서대로 등차수열을 이룰 때 <code>x</code>는?",
    "choices": [
      "15",
      "14",
      "13",
      "28"
    ],
    "answer": 1,
    "okMsg": "등차중항 성질 2x = 14 + 14이므로 x = 14입니다.",
    "explanationHtml": "등차중항 성질 2x = 14 + 14이므로 x = 14입니다."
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
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>1</code>, 공비가 <code>2</code>인 등비수열의 제<code>5</code>항은?",
    "choices": [
      "8",
      "16",
      "32",
      "9"
    ],
    "answer": 1,
    "okMsg": "a_5 = 1·2^(5-1) = 16입니다.",
    "explanationHtml": "a_5 = 1·2^(5-1) = 16입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>3</code>, 공비가 <code>3</code>인 등비수열의 제<code>3</code>항은?",
    "choices": [
      "81",
      "30",
      "27",
      "9"
    ],
    "answer": 2,
    "okMsg": "a_3 = 3·3^(3-1) = 27입니다.",
    "explanationHtml": "a_3 = 3·3^(3-1) = 27입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>2</code>, 공비가 <code>3</code>인 등비수열의 제<code>4</code>항은?",
    "choices": [
      "162",
      "54",
      "18",
      "11"
    ],
    "answer": 1,
    "okMsg": "a_4 = 2·3^(4-1) = 54입니다.",
    "explanationHtml": "a_4 = 2·3^(4-1) = 54입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>3</code>, 공비가 <code>2</code>인 등비수열의 제<code>4</code>항은?",
    "choices": [
      "48",
      "12",
      "24",
      "9"
    ],
    "answer": 2,
    "okMsg": "a_4 = 3·2^(4-1) = 24입니다.",
    "explanationHtml": "a_4 = 3·2^(4-1) = 24입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>2</code>, 공비가 <code>2</code>인 등비수열의 제<code>4</code>항은?",
    "choices": [
      "18",
      "32",
      "8",
      "16"
    ],
    "answer": 3,
    "okMsg": "a_4 = 2·2^(4-1) = 16입니다.",
    "explanationHtml": "a_4 = 2·2^(4-1) = 16입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>4</code>, 공비가 <code>3</code>인 등비수열의 제<code>5</code>항은?",
    "choices": [
      "972",
      "108",
      "324",
      "16"
    ],
    "answer": 2,
    "okMsg": "a_5 = 4·3^(5-1) = 324입니다.",
    "explanationHtml": "a_5 = 4·3^(5-1) = 324입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>1</code>, 공비가 <code>2</code>인 등비수열의 제<code>3</code>항은?",
    "choices": [
      "2",
      "4",
      "5",
      "8"
    ],
    "answer": 1,
    "okMsg": "a_3 = 1·2^(3-1) = 4입니다.",
    "explanationHtml": "a_3 = 1·2^(3-1) = 4입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>4</code>, 공비가 <code>3</code>인 등비수열의 제<code>6</code>항은?",
    "choices": [
      "972",
      "19",
      "324",
      "2916"
    ],
    "answer": 0,
    "okMsg": "a_6 = 4·3^(6-1) = 972입니다.",
    "explanationHtml": "a_6 = 4·3^(6-1) = 972입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>4</code>, 공비가 <code>3</code>인 등비수열의 제<code>3</code>항은?",
    "choices": [
      "12",
      "108",
      "10",
      "36"
    ],
    "answer": 3,
    "okMsg": "a_3 = 4·3^(3-1) = 36입니다.",
    "explanationHtml": "a_3 = 4·3^(3-1) = 36입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (4x² + 12x) / (4x² + 1)</code>의 값은?",
    "choices": [
      "1",
      "0",
      "3",
      "16/5"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 4/4 = 1입니다.",
    "explanationHtml": "최고차항 계수비 4/4 = 1입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>4</code>, 공비가 <code>2</code>인 등비수열의 제<code>4</code>항은?",
    "choices": [
      "64",
      "10",
      "32",
      "16"
    ],
    "answer": 2,
    "okMsg": "a_4 = 4·2^(4-1) = 32입니다.",
    "explanationHtml": "a_4 = 4·2^(4-1) = 32입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>2</code>, 공비가 <code>2</code>인 등비수열의 제<code>6</code>항은?",
    "choices": [
      "12",
      "32",
      "128",
      "64"
    ],
    "answer": 3,
    "okMsg": "a_6 = 2·2^(6-1) = 64입니다.",
    "explanationHtml": "a_6 = 2·2^(6-1) = 64입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (5x² + 5x) / (8x² + 1)</code>의 값은?",
    "choices": [
      "5/8 (1)",
      "0",
      "5/8",
      "10/9"
    ],
    "answer": 2,
    "okMsg": "최고차항 계수비 5/8 = 5/8입니다.",
    "explanationHtml": "최고차항 계수비 5/8 = 5/8입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>3</code>, 공비가 <code>3</code>인 등비수열의 제<code>6</code>항은?",
    "choices": [
      "729",
      "18",
      "2187",
      "243"
    ],
    "answer": 0,
    "okMsg": "a_6 = 3·3^(6-1) = 729입니다.",
    "explanationHtml": "a_6 = 3·3^(6-1) = 729입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "첫째항이 <code>2</code>, 공비가 <code>3</code>인 등비수열의 제<code>3</code>항은?",
    "choices": [
      "54",
      "18",
      "6",
      "8"
    ],
    "answer": 1,
    "okMsg": "a_3 = 2·3^(3-1) = 18입니다.",
    "explanationHtml": "a_3 = 2·3^(3-1) = 18입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "첫째항 <code>2</code>, 공비 <code>2</code>인 등비수열의 제1항~제<code>6</code>항 합은?",
    "choices": [
      "124",
      "128",
      "64",
      "126"
    ],
    "answer": 3,
    "okMsg": "S_6 = 2(2^6 - 1)/(2 - 1) = 126입니다.",
    "explanationHtml": "S_6 = 2(2^6 - 1)/(2 - 1) = 126입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "첫째항 <code>1</code>, 공비 <code>2</code>인 등비수열의 제1항~제<code>4</code>항 합은?",
    "choices": [
      "16",
      "14",
      "8",
      "15"
    ],
    "answer": 3,
    "okMsg": "S_4 = 1(2^4 - 1)/(2 - 1) = 15입니다.",
    "explanationHtml": "S_4 = 1(2^4 - 1)/(2 - 1) = 15입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (7x² + 4x) / (1x² + 1)</code>의 값은?",
    "choices": [
      "7",
      "4",
      "0",
      "11/2"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 7/1 = 7입니다.",
    "explanationHtml": "최고차항 계수비 7/1 = 7입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (15x² + 3x) / (3x² + 1)</code>의 값은?",
    "choices": [
      "0",
      "1",
      "5",
      "9/2"
    ],
    "answer": 2,
    "okMsg": "최고차항 계수비 15/3 = 5입니다.",
    "explanationHtml": "최고차항 계수비 15/3 = 5입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "첫째항 <code>2</code>, 공비 <code>2</code>인 등비수열의 제1항~제<code>4</code>항 합은?",
    "choices": [
      "30",
      "16",
      "28",
      "32"
    ],
    "answer": 0,
    "okMsg": "S_4 = 2(2^4 - 1)/(2 - 1) = 30입니다.",
    "explanationHtml": "S_4 = 2(2^4 - 1)/(2 - 1) = 30입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "첫째항 <code>3</code>, 공비 <code>2</code>인 등비수열의 제1항~제<code>7</code>항 합은?",
    "choices": [
      "384",
      "378",
      "192",
      "381"
    ],
    "answer": 3,
    "okMsg": "S_7 = 3(2^7 - 1)/(2 - 1) = 381입니다.",
    "explanationHtml": "S_7 = 3(2^7 - 1)/(2 - 1) = 381입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (10x² + 9x) / (10x² + 1)</code>의 값은?",
    "choices": [
      "19/11",
      "0",
      "9/10",
      "1"
    ],
    "answer": 3,
    "okMsg": "최고차항 계수비 10/10 = 1입니다.",
    "explanationHtml": "최고차항 계수비 10/10 = 1입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "첫째항 <code>2</code>, 공비 <code>2</code>인 등비수열의 제1항~제<code>7</code>항 합은?",
    "choices": [
      "256",
      "254",
      "252",
      "128"
    ],
    "answer": 1,
    "okMsg": "S_7 = 2(2^7 - 1)/(2 - 1) = 254입니다.",
    "explanationHtml": "S_7 = 2(2^7 - 1)/(2 - 1) = 254입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "첫째항 <code>2</code>, 공비 <code>2</code>인 등비수열의 제1항~제<code>5</code>항 합은?",
    "choices": [
      "62",
      "60",
      "64",
      "32"
    ],
    "answer": 0,
    "okMsg": "S_5 = 2(2^5 - 1)/(2 - 1) = 62입니다.",
    "explanationHtml": "S_5 = 2(2^5 - 1)/(2 - 1) = 62입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "공비가 양수인 등비수열에서 <code>a₂ = 4</code>, <code>a₄ = 16</code>일 때 공비 <code>r</code>은?",
    "choices": [
      "2",
      "1",
      "3",
      "4"
    ],
    "answer": 0,
    "okMsg": "r² = a₄/a₂ = 4이고 r > 0이므로 r = 2입니다.",
    "explanationHtml": "r² = a₄/a₂ = 4이고 r > 0이므로 r = 2입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "공비가 양수인 등비수열에서 <code>a₂ = 8</code>, <code>a₄ = 128</code>일 때 공비 <code>r</code>은?",
    "choices": [
      "16",
      "5",
      "4",
      "3"
    ],
    "answer": 2,
    "okMsg": "r² = a₄/a₂ = 16이고 r > 0이므로 r = 4입니다.",
    "explanationHtml": "r² = a₄/a₂ = 16이고 r > 0이므로 r = 4입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "공비가 양수인 등비수열에서 <code>a₂ = 2</code>, <code>a₄ = 8</code>일 때 공비 <code>r</code>은?",
    "choices": [
      "3",
      "4",
      "1",
      "2"
    ],
    "answer": 3,
    "okMsg": "r² = a₄/a₂ = 4이고 r > 0이므로 r = 2입니다.",
    "explanationHtml": "r² = a₄/a₂ = 4이고 r > 0이므로 r = 2입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (7x² + 13x) / (2x² + 1)</code>의 값은?",
    "choices": [
      "7/2",
      "20/3",
      "0",
      "13/2"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 7/2 = 7/2입니다.",
    "explanationHtml": "최고차항 계수비 7/2 = 7/2입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (12x² + 14x) / (7x² + 1)</code>의 값은?",
    "choices": [
      "2",
      "12/7",
      "13/4",
      "0"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 12/7 = 12/7입니다.",
    "explanationHtml": "최고차항 계수비 12/7 = 12/7입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (9x² + 3x) / (8x² + 1)</code>의 값은?",
    "choices": [
      "3/8",
      "0",
      "9/8",
      "4/3"
    ],
    "answer": 2,
    "okMsg": "최고차항 계수비 9/8 = 9/8입니다.",
    "explanationHtml": "최고차항 계수비 9/8 = 9/8입니다."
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
    "source": "EP.22 하",
    "stemHtml": "자연수의 합 <code>Σ(k=1..11) k</code>의 값은?",
    "choices": [
      "121",
      "77",
      "55",
      "66"
    ],
    "answer": 3,
    "okMsg": "n(n+1)/2 = 11×12/2 = 66입니다.",
    "explanationHtml": "n(n+1)/2 = 11×12/2 = 66입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "자연수의 합 <code>Σ(k=1..9) k</code>의 값은?",
    "choices": [
      "45",
      "36",
      "54",
      "81"
    ],
    "answer": 0,
    "okMsg": "n(n+1)/2 = 9×10/2 = 45입니다.",
    "explanationHtml": "n(n+1)/2 = 9×10/2 = 45입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "자연수의 합 <code>Σ(k=1..15) k</code>의 값은?",
    "choices": [
      "135",
      "105",
      "120",
      "225"
    ],
    "answer": 2,
    "okMsg": "n(n+1)/2 = 15×16/2 = 120입니다.",
    "explanationHtml": "n(n+1)/2 = 15×16/2 = 120입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "자연수의 합 <code>Σ(k=1..5) k</code>의 값은?",
    "choices": [
      "10",
      "25",
      "20",
      "15"
    ],
    "answer": 3,
    "okMsg": "n(n+1)/2 = 5×6/2 = 15입니다.",
    "explanationHtml": "n(n+1)/2 = 5×6/2 = 15입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "자연수의 합 <code>Σ(k=1..13) k</code>의 값은?",
    "choices": [
      "104",
      "78",
      "169",
      "91"
    ],
    "answer": 3,
    "okMsg": "n(n+1)/2 = 13×14/2 = 91입니다.",
    "explanationHtml": "n(n+1)/2 = 13×14/2 = 91입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "자연수의 합 <code>Σ(k=1..12) k</code>의 값은?",
    "choices": [
      "78",
      "66",
      "90",
      "144"
    ],
    "answer": 0,
    "okMsg": "n(n+1)/2 = 12×13/2 = 78입니다.",
    "explanationHtml": "n(n+1)/2 = 12×13/2 = 78입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (5x² + 1x) / (15x² + 1)</code>의 값은?",
    "choices": [
      "3/8",
      "0",
      "1/15",
      "1/3"
    ],
    "answer": 3,
    "okMsg": "최고차항 계수비 5/15 = 1/3입니다.",
    "explanationHtml": "최고차항 계수비 5/15 = 1/3입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (10x² + 7x) / (12x² + 1)</code>의 값은?",
    "choices": [
      "7/12",
      "5/6",
      "0",
      "17/13"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 10/12 = 5/6입니다.",
    "explanationHtml": "최고차항 계수비 10/12 = 5/6입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (2x² + 11x) / (4x² + 1)</code>의 값은?",
    "choices": [
      "11/4",
      "1/2",
      "13/5",
      "0"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 2/4 = 1/2입니다.",
    "explanationHtml": "최고차항 계수비 2/4 = 1/2입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (6x² + 14x) / (10x² + 1)</code>의 값은?",
    "choices": [
      "7/5",
      "3/5",
      "0",
      "20/11"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 6/10 = 3/5입니다.",
    "explanationHtml": "최고차항 계수비 6/10 = 3/5입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (5x² + 8x) / (6x² + 1)</code>의 값은?",
    "choices": [
      "4/3",
      "5/6",
      "0",
      "13/7"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 5/6 = 5/6입니다.",
    "explanationHtml": "최고차항 계수비 5/6 = 5/6입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (10x² + 12x) / (10x² + 1)</code>의 값은?",
    "choices": [
      "2",
      "6/5",
      "0",
      "1"
    ],
    "answer": 3,
    "okMsg": "최고차항 계수비 10/10 = 1입니다.",
    "explanationHtml": "최고차항 계수비 10/10 = 1입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "자연수의 합 <code>Σ(k=1..7) k</code>의 값은?",
    "choices": [
      "35",
      "21",
      "49",
      "28"
    ],
    "answer": 3,
    "okMsg": "n(n+1)/2 = 7×8/2 = 28입니다.",
    "explanationHtml": "n(n+1)/2 = 7×8/2 = 28입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (14x² + 3x) / (8x² + 1)</code>의 값은?",
    "choices": [
      "7/4",
      "17/9",
      "0",
      "3/8"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 14/8 = 7/4입니다.",
    "explanationHtml": "최고차항 계수비 14/8 = 7/4입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (14x² + 1x) / (4x² + 1)</code>의 값은?",
    "choices": [
      "3",
      "1/4",
      "7/2",
      "0"
    ],
    "answer": 2,
    "okMsg": "최고차항 계수비 14/4 = 7/2입니다.",
    "explanationHtml": "최고차항 계수비 14/4 = 7/2입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "제곱의 합 <code>Σ(k=1..9) k²</code>의 값은?",
    "choices": [
      "2025",
      "285",
      "276",
      "294"
    ],
    "answer": 1,
    "okMsg": "n(n+1)(2n+1)/6 = 285입니다.",
    "explanationHtml": "n(n+1)(2n+1)/6 = 285입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "제곱의 합 <code>Σ(k=1..5) k²</code>의 값은?",
    "choices": [
      "55",
      "50",
      "225",
      "60"
    ],
    "answer": 0,
    "okMsg": "n(n+1)(2n+1)/6 = 55입니다.",
    "explanationHtml": "n(n+1)(2n+1)/6 = 55입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "제곱의 합 <code>Σ(k=1..6) k²</code>의 값은?",
    "choices": [
      "441",
      "85",
      "97",
      "91"
    ],
    "answer": 3,
    "okMsg": "n(n+1)(2n+1)/6 = 91입니다.",
    "explanationHtml": "n(n+1)(2n+1)/6 = 91입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "제곱의 합 <code>Σ(k=1..8) k²</code>의 값은?",
    "choices": [
      "1296",
      "212",
      "204",
      "196"
    ],
    "answer": 2,
    "okMsg": "n(n+1)(2n+1)/6 = 204입니다.",
    "explanationHtml": "n(n+1)(2n+1)/6 = 204입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "제곱의 합 <code>Σ(k=1..4) k²</code>의 값은?",
    "choices": [
      "26",
      "100",
      "34",
      "30"
    ],
    "answer": 3,
    "okMsg": "n(n+1)(2n+1)/6 = 30입니다.",
    "explanationHtml": "n(n+1)(2n+1)/6 = 30입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (7x² + 15x) / (7x² + 1)</code>의 값은?",
    "choices": [
      "1",
      "0",
      "11/4",
      "15/7"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 7/7 = 1입니다.",
    "explanationHtml": "최고차항 계수비 7/7 = 1입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (5x² + 12x) / (11x² + 1)</code>의 값은?",
    "choices": [
      "5/11",
      "17/12",
      "12/11",
      "0"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 5/11 = 5/11입니다.",
    "explanationHtml": "최고차항 계수비 5/11 = 5/11입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (10x² + 13x) / (13x² + 1)</code>의 값은?",
    "choices": [
      "0",
      "10/13",
      "1",
      "23/14"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 10/13 = 10/13입니다.",
    "explanationHtml": "최고차항 계수비 10/13 = 10/13입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "제곱의 합 <code>Σ(k=1..7) k²</code>의 값은?",
    "choices": [
      "133",
      "784",
      "140",
      "147"
    ],
    "answer": 2,
    "okMsg": "n(n+1)(2n+1)/6 = 140입니다.",
    "explanationHtml": "n(n+1)(2n+1)/6 = 140입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>Σ(k=1..6) (3k + 5)</code>의 값은?",
    "choices": [
      "93",
      "98",
      "87",
      "68"
    ],
    "answer": 0,
    "okMsg": "3·21 + 5·6 = 93입니다.",
    "explanationHtml": "3·21 + 5·6 = 93입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>Σ(k=1..8) (3k + 5)</code>의 값은?",
    "choices": [
      "113",
      "148",
      "140",
      "153"
    ],
    "answer": 1,
    "okMsg": "3·36 + 5·8 = 148입니다.",
    "explanationHtml": "3·36 + 5·8 = 148입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>Σ(k=1..7) (3k + 2)</code>의 값은?",
    "choices": [
      "86",
      "91",
      "98",
      "100"
    ],
    "answer": 2,
    "okMsg": "3·28 + 2·7 = 98입니다.",
    "explanationHtml": "3·28 + 2·7 = 98입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>Σ(k=1..6) (4k + 3)</code>의 값은?",
    "choices": [
      "102",
      "96",
      "87",
      "105"
    ],
    "answer": 0,
    "okMsg": "4·21 + 3·6 = 102입니다.",
    "explanationHtml": "4·21 + 3·6 = 102입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>Σ(k=1..5) (3k + 3)</code>의 값은?",
    "choices": [
      "60",
      "55",
      "48",
      "63"
    ],
    "answer": 0,
    "okMsg": "3·15 + 3·5 = 60입니다.",
    "explanationHtml": "3·15 + 3·5 = 60입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>Σ(k=1..4) (4k + 1)</code>의 값은?",
    "choices": [
      "44",
      "40",
      "45",
      "41"
    ],
    "answer": 0,
    "okMsg": "4·10 + 1·4 = 44입니다.",
    "explanationHtml": "4·10 + 1·4 = 44입니다."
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
    "source": "EP.23 하",
    "stemHtml": "망원급수 <code>Σ(k=1..5) 1/(k(k+1))</code>의 값은?",
    "choices": [
      "4/5",
      "5/6",
      "6/5",
      "1/6"
    ],
    "answer": 1,
    "okMsg": "1 - 1/(5+1) = 5/6입니다.",
    "explanationHtml": "1 - 1/(5+1) = 5/6입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "망원급수 <code>Σ(k=1..12) 1/(k(k+1))</code>의 값은?",
    "choices": [
      "1/13",
      "12/13",
      "11/12",
      "13/12"
    ],
    "answer": 1,
    "okMsg": "1 - 1/(12+1) = 12/13입니다.",
    "explanationHtml": "1 - 1/(12+1) = 12/13입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "망원급수 <code>Σ(k=1..15) 1/(k(k+1))</code>의 값은?",
    "choices": [
      "1/16",
      "15/16",
      "14/15",
      "16/15"
    ],
    "answer": 1,
    "okMsg": "1 - 1/(15+1) = 15/16입니다.",
    "explanationHtml": "1 - 1/(15+1) = 15/16입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "망원급수 <code>Σ(k=1..4) 1/(k(k+1))</code>의 값은?",
    "choices": [
      "4/5",
      "1/5",
      "3/4",
      "5/4"
    ],
    "answer": 0,
    "okMsg": "1 - 1/(4+1) = 4/5입니다.",
    "explanationHtml": "1 - 1/(4+1) = 4/5입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (4x² + 9x) / (13x² + 1)</code>의 값은?",
    "choices": [
      "4/13",
      "13/14",
      "0",
      "9/13"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 4/13 = 4/13입니다.",
    "explanationHtml": "최고차항 계수비 4/13 = 4/13입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (12x² + 9x) / (13x² + 1)</code>의 값은?",
    "choices": [
      "0",
      "3/2",
      "9/13",
      "12/13"
    ],
    "answer": 3,
    "okMsg": "최고차항 계수비 12/13 = 12/13입니다.",
    "explanationHtml": "최고차항 계수비 12/13 = 12/13입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (12x² + 10x) / (1x² + 1)</code>의 값은?",
    "choices": [
      "11",
      "12",
      "10",
      "0"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 12/1 = 12입니다.",
    "explanationHtml": "최고차항 계수비 12/1 = 12입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "망원급수 <code>Σ(k=1..8) 1/(k(k+1))</code>의 값은?",
    "choices": [
      "9/8",
      "8/9",
      "7/8",
      "1/9"
    ],
    "answer": 1,
    "okMsg": "1 - 1/(8+1) = 8/9입니다.",
    "explanationHtml": "1 - 1/(8+1) = 8/9입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (4x² + 2x) / (1x² + 1)</code>의 값은?",
    "choices": [
      "4",
      "2",
      "3",
      "0"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 4/1 = 4입니다.",
    "explanationHtml": "최고차항 계수비 4/1 = 4입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (14x² + 14x) / (13x² + 1)</code>의 값은?",
    "choices": [
      "14/13",
      "2",
      "0",
      "14/13 (1)"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 14/13 = 14/13입니다.",
    "explanationHtml": "최고차항 계수비 14/13 = 14/13입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "망원급수 <code>Σ(k=1..7) 1/(k(k+1))</code>의 값은?",
    "choices": [
      "6/7",
      "7/8",
      "1/8",
      "8/7"
    ],
    "answer": 1,
    "okMsg": "1 - 1/(7+1) = 7/8입니다.",
    "explanationHtml": "1 - 1/(7+1) = 7/8입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (14x² + 4x) / (4x² + 1)</code>의 값은?",
    "choices": [
      "18/5",
      "7/2",
      "1",
      "0"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 14/4 = 7/2입니다.",
    "explanationHtml": "최고차항 계수비 14/4 = 7/2입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "망원급수 <code>Σ(k=1..10) 1/(k(k+1))</code>의 값은?",
    "choices": [
      "9/10",
      "11/10",
      "1/11",
      "10/11"
    ],
    "answer": 3,
    "okMsg": "1 - 1/(10+1) = 10/11입니다.",
    "explanationHtml": "1 - 1/(10+1) = 10/11입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (8x² + 15x) / (7x² + 1)</code>의 값은?",
    "choices": [
      "23/8",
      "8/7",
      "0",
      "15/7"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 8/7 = 8/7입니다.",
    "explanationHtml": "최고차항 계수비 8/7 = 8/7입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "망원급수 <code>Σ(k=1..6) 1/(k(k+1))</code>의 값은?",
    "choices": [
      "7/6",
      "5/6",
      "6/7",
      "1/7"
    ],
    "answer": 2,
    "okMsg": "1 - 1/(6+1) = 6/7입니다.",
    "explanationHtml": "1 - 1/(6+1) = 6/7입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "망원급수 <code>Σ(k=1..15) 1/(√(k+1) + √k)</code>의 값은?",
    "choices": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 1,
    "okMsg": "유리화하면 √(k+1)-√k가 되어 소거 후 √16 - 1 = 3입니다.",
    "explanationHtml": "유리화하면 √(k+1)-√k가 되어 소거 후 √16 - 1 = 3입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "망원급수 <code>Σ(k=1..24) 1/(√(k+1) + √k)</code>의 값은?",
    "choices": [
      "4",
      "5",
      "6",
      "3"
    ],
    "answer": 0,
    "okMsg": "유리화하면 √(k+1)-√k가 되어 소거 후 √25 - 1 = 4입니다.",
    "explanationHtml": "유리화하면 √(k+1)-√k가 되어 소거 후 √25 - 1 = 4입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (15x² + 5x) / (7x² + 1)</code>의 값은?",
    "choices": [
      "5/7",
      "5/2",
      "0",
      "15/7"
    ],
    "answer": 3,
    "okMsg": "최고차항 계수비 15/7 = 15/7입니다.",
    "explanationHtml": "최고차항 계수비 15/7 = 15/7입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "망원급수 <code>Σ(k=1..8) 1/(√(k+1) + √k)</code>의 값은?",
    "choices": [
      "4",
      "2",
      "3",
      "1"
    ],
    "answer": 1,
    "okMsg": "유리화하면 √(k+1)-√k가 되어 소거 후 √9 - 1 = 2입니다.",
    "explanationHtml": "유리화하면 √(k+1)-√k가 되어 소거 후 √9 - 1 = 2입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "망원급수 <code>Σ(k=1..48) 1/(√(k+1) + √k)</code>의 값은?",
    "choices": [
      "6",
      "5",
      "7",
      "8"
    ],
    "answer": 0,
    "okMsg": "유리화하면 √(k+1)-√k가 되어 소거 후 √49 - 1 = 6입니다.",
    "explanationHtml": "유리화하면 √(k+1)-√k가 되어 소거 후 √49 - 1 = 6입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "망원급수 <code>Σ(k=1..35) 1/(√(k+1) + √k)</code>의 값은?",
    "choices": [
      "4",
      "7",
      "6",
      "5"
    ],
    "answer": 3,
    "okMsg": "유리화하면 √(k+1)-√k가 되어 소거 후 √36 - 1 = 5입니다.",
    "explanationHtml": "유리화하면 √(k+1)-√k가 되어 소거 후 √36 - 1 = 5입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (8x² + 5x) / (2x² + 1)</code>의 값은?",
    "choices": [
      "0",
      "4",
      "5/2",
      "13/3"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 8/2 = 4입니다.",
    "explanationHtml": "최고차항 계수비 8/2 = 4입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (8x² + 9x) / (5x² + 1)</code>의 값은?",
    "choices": [
      "9/5",
      "17/6",
      "8/5",
      "0"
    ],
    "answer": 2,
    "okMsg": "최고차항 계수비 8/5 = 8/5입니다.",
    "explanationHtml": "최고차항 계수비 8/5 = 8/5입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (11x² + 8x) / (7x² + 1)</code>의 값은?",
    "choices": [
      "11/7",
      "19/8",
      "0",
      "8/7"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 11/7 = 11/7입니다.",
    "explanationHtml": "최고차항 계수비 11/7 = 11/7입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "<code>Σ(k=1..6) 2/(k(k+2))</code>의 값을 기약분수로 구하면?",
    "choices": [
      "69/56",
      "97/56",
      "7/8",
      "3/4"
    ],
    "answer": 0,
    "okMsg": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/7-1/8)이 남아 69/56입니다.",
    "explanationHtml": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/7-1/8)이 남아 69/56입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "<code>Σ(k=1..5) 2/(k(k+2))</code>의 값을 기약분수로 구하면?",
    "choices": [
      "71/42",
      "6/7",
      "25/21",
      "5/7"
    ],
    "answer": 2,
    "okMsg": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/6-1/7)이 남아 25/21입니다.",
    "explanationHtml": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/6-1/7)이 남아 25/21입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (7x² + 12x) / (6x² + 1)</code>의 값은?",
    "choices": [
      "19/7",
      "7/6",
      "2",
      "0"
    ],
    "answer": 1,
    "okMsg": "최고차항 계수비 7/6 = 7/6입니다.",
    "explanationHtml": "최고차항 계수비 7/6 = 7/6입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "<code>Σ(k=1..8) 2/(k(k+2))</code>의 값을 기약분수로 구하면?",
    "choices": [
      "4/5",
      "161/90",
      "58/45",
      "9/10"
    ],
    "answer": 2,
    "okMsg": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/9-1/10)이 남아 58/45입니다.",
    "explanationHtml": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/9-1/10)이 남아 58/45입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "<code>Σ(k=1..11) 2/(k(k+2))</code>의 값을 기약분수로 구하면?",
    "choices": [
      "287/156",
      "11/13",
      "12/13",
      "209/156"
    ],
    "answer": 3,
    "okMsg": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/12-1/13)이 남아 209/156입니다.",
    "explanationHtml": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/12-1/13)이 남아 209/156입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "<code>Σ(k=1..13) 2/(k(k+2))</code>의 값을 기약분수로 구하면?",
    "choices": [
      "14/15",
      "143/105",
      "13/15",
      "391/210"
    ],
    "answer": 1,
    "okMsg": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/14-1/15)이 남아 143/105입니다.",
    "explanationHtml": "1/k - 1/(k+2)로 쪼개면 앞 2항(1+1/2)과 뒤 2항(-1/14-1/15)이 남아 143/105입니다."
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
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 2x + 4</code>, <code>g(x) = x + 2</code>일 때 <code>(g ∘ f)(2)</code>는?",
    "choices": [
      "11",
      "12",
      "10",
      "8"
    ],
    "answer": 2,
    "okMsg": "f(2) = 8이고 g(8) = 10입니다.",
    "explanationHtml": "f(2) = 8이고 g(8) = 10입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 4x + 2</code>, <code>g(x) = x + 1</code>일 때 <code>(g ∘ f)(1)</code>는?",
    "choices": [
      "10",
      "6",
      "11",
      "7"
    ],
    "answer": 3,
    "okMsg": "f(1) = 6이고 g(6) = 7입니다.",
    "explanationHtml": "f(1) = 6이고 g(6) = 7입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 3x + 5</code>, <code>g(x) = x + 4</code>일 때 <code>(g ∘ f)(1)</code>는?",
    "choices": [
      "12",
      "8",
      "15",
      "20"
    ],
    "answer": 0,
    "okMsg": "f(1) = 8이고 g(8) = 12입니다.",
    "explanationHtml": "f(1) = 8이고 g(8) = 12입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 4x + 4</code>, <code>g(x) = x + 2</code>일 때 <code>(g ∘ f)(2)</code>는?",
    "choices": [
      "14",
      "18",
      "12",
      "20"
    ],
    "answer": 0,
    "okMsg": "f(2) = 12이고 g(12) = 14입니다.",
    "explanationHtml": "f(2) = 12이고 g(12) = 14입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 3x + 4</code>, <code>g(x) = x + 1</code>일 때 <code>(g ∘ f)(1)</code>는?",
    "choices": [
      "7",
      "11",
      "10",
      "8"
    ],
    "answer": 3,
    "okMsg": "f(1) = 7이고 g(7) = 8입니다.",
    "explanationHtml": "f(1) = 7이고 g(7) = 8입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 3x + 4</code>, <code>g(x) = x + 5</code>일 때 <code>(g ∘ f)(1)</code>는?",
    "choices": [
      "7",
      "22",
      "15",
      "12"
    ],
    "answer": 3,
    "okMsg": "f(1) = 7이고 g(7) = 12입니다.",
    "explanationHtml": "f(1) = 7이고 g(7) = 12입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 3x + 5</code>, <code>g(x) = x + 1</code>일 때 <code>(g ∘ f)(1)</code>는?",
    "choices": [
      "11",
      "9",
      "8",
      "12"
    ],
    "answer": 1,
    "okMsg": "f(1) = 8이고 g(8) = 9입니다.",
    "explanationHtml": "f(1) = 8이고 g(8) = 9입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 3x + 3</code>, <code>g(x) = x + 4</code>일 때 <code>(g ∘ f)(5)</code>는?",
    "choices": [
      "30",
      "18",
      "25",
      "22"
    ],
    "answer": 3,
    "okMsg": "f(5) = 18이고 g(18) = 22입니다.",
    "explanationHtml": "f(5) = 18이고 g(18) = 22입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 2x + 5</code>, <code>g(x) = x + 5</code>일 때 <code>(g ∘ f)(3)</code>는?",
    "choices": [
      "21",
      "11",
      "18",
      "16"
    ],
    "answer": 3,
    "okMsg": "f(3) = 11이고 g(11) = 16입니다.",
    "explanationHtml": "f(3) = 11이고 g(11) = 16입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 2x + 4</code>, <code>g(x) = x + 5</code>일 때 <code>(g ∘ f)(4)</code>는?",
    "choices": [
      "17",
      "22",
      "12",
      "19"
    ],
    "answer": 0,
    "okMsg": "f(4) = 12이고 g(12) = 17입니다.",
    "explanationHtml": "f(4) = 12이고 g(12) = 17입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 3x + 2</code>, <code>g(x) = x + 4</code>일 때 <code>(g ∘ f)(5)</code>는?",
    "choices": [
      "21",
      "29",
      "17",
      "24"
    ],
    "answer": 0,
    "okMsg": "f(5) = 17이고 g(17) = 21입니다.",
    "explanationHtml": "f(5) = 17이고 g(17) = 21입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 4x + 1</code>, <code>g(x) = x + 2</code>일 때 <code>(g ∘ f)(4)</code>는?",
    "choices": [
      "25",
      "23",
      "19",
      "17"
    ],
    "answer": 2,
    "okMsg": "f(4) = 17이고 g(17) = 19입니다.",
    "explanationHtml": "f(4) = 17이고 g(17) = 19입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 2x + 4</code>, <code>g(x) = x + 2</code>일 때 <code>(g ∘ f)(3)</code>는?",
    "choices": [
      "10",
      "13",
      "12",
      "14"
    ],
    "answer": 2,
    "okMsg": "f(3) = 10이고 g(10) = 12입니다.",
    "explanationHtml": "f(3) = 10이고 g(10) = 12입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 3x + 4</code>, <code>g(x) = x + 3</code>일 때 <code>(g ∘ f)(3)</code>는?",
    "choices": [
      "13",
      "19",
      "22",
      "16"
    ],
    "answer": 3,
    "okMsg": "f(3) = 13이고 g(13) = 16입니다.",
    "explanationHtml": "f(3) = 13이고 g(13) = 16입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>f(x) = 3x + 2</code>, <code>g(x) = x + 1</code>일 때 <code>(g ∘ f)(1)</code>는?",
    "choices": [
      "9",
      "5",
      "6",
      "8"
    ],
    "answer": 2,
    "okMsg": "f(1) = 5이고 g(5) = 6입니다.",
    "explanationHtml": "f(1) = 5이고 g(5) = 6입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 2x + (-6)</code>의 역함수에 대해 <code>f<sup>-1</sup>(4)</code>의 값은?",
    "choices": [
      "5",
      "4",
      "2",
      "6"
    ],
    "answer": 0,
    "okMsg": "f(5) = 4이므로 f⁻¹(4) = 5입니다.",
    "explanationHtml": "f(5) = 4이므로 f⁻¹(4) = 5입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 4x + (5)</code>의 역함수에 대해 <code>f<sup>-1</sup>(5)</code>의 값은?",
    "choices": [
      "1",
      "0",
      "25",
      "-1"
    ],
    "answer": 1,
    "okMsg": "f(0) = 5이므로 f⁻¹(5) = 0입니다.",
    "explanationHtml": "f(0) = 5이므로 f⁻¹(5) = 0입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 4x + (-1)</code>의 역함수에 대해 <code>f<sup>-1</sup>(-9)</code>의 값은?",
    "choices": [
      "-37",
      "-2",
      "-3",
      "-1"
    ],
    "answer": 1,
    "okMsg": "f(-2) = -9이므로 f⁻¹(-9) = -2입니다.",
    "explanationHtml": "f(-2) = -9이므로 f⁻¹(-9) = -2입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 3x + (2)</code>의 역함수에 대해 <code>f<sup>-1</sup>(11)</code>의 값은?",
    "choices": [
      "35",
      "4",
      "2",
      "3"
    ],
    "answer": 3,
    "okMsg": "f(3) = 11이므로 f⁻¹(11) = 3입니다.",
    "explanationHtml": "f(3) = 11이므로 f⁻¹(11) = 3입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 2x + (4)</code>의 역함수에 대해 <code>f<sup>-1</sup>(8)</code>의 값은?",
    "choices": [
      "3",
      "20",
      "2",
      "1"
    ],
    "answer": 2,
    "okMsg": "f(2) = 8이므로 f⁻¹(8) = 2입니다.",
    "explanationHtml": "f(2) = 8이므로 f⁻¹(8) = 2입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 5x + (-2)</code>의 역함수에 대해 <code>f<sup>-1</sup>(-17)</code>의 값은?",
    "choices": [
      "-87",
      "-2",
      "-4",
      "-3"
    ],
    "answer": 3,
    "okMsg": "f(-3) = -17이므로 f⁻¹(-17) = -3입니다.",
    "explanationHtml": "f(-3) = -17이므로 f⁻¹(-17) = -3입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 4x + (4)</code>의 역함수에 대해 <code>f<sup>-1</sup>(-8)</code>의 값은?",
    "choices": [
      "-2",
      "-3",
      "-4",
      "-28"
    ],
    "answer": 1,
    "okMsg": "f(-3) = -8이므로 f⁻¹(-8) = -3입니다.",
    "explanationHtml": "f(-3) = -8이므로 f⁻¹(-8) = -3입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 4x + (1)</code>의 역함수에 대해 <code>f<sup>-1</sup>(-3)</code>의 값은?",
    "choices": [
      "-2",
      "-1",
      "0",
      "-11"
    ],
    "answer": 1,
    "okMsg": "f(-1) = -3이므로 f⁻¹(-3) = -1입니다.",
    "explanationHtml": "f(-1) = -3이므로 f⁻¹(-3) = -1입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(x) = 4x + (-5)</code>의 역함수에 대해 <code>f<sup>-1</sup>(15)</code>의 값은?",
    "choices": [
      "4",
      "6",
      "5",
      "55"
    ],
    "answer": 2,
    "okMsg": "f(5) = 15이므로 f⁻¹(15) = 5입니다.",
    "explanationHtml": "f(5) = 15이므로 f⁻¹(15) = 5입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "일차함수 <code>y = 3x + 5</code>의 역함수 <code>f<sup>-1</sup>(x)</code>는?",
    "choices": [
      "x/3 + 5",
      "(x - 5) / 3",
      "3x - 5",
      "(x + 5) / 3"
    ],
    "answer": 1,
    "okMsg": "x와 y를 바꾸면 x = 3y + 5이므로 y = (x - 5) / 3입니다.",
    "explanationHtml": "x와 y를 바꾸면 x = 3y + 5이므로 y = (x - 5) / 3입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "일차함수 <code>y = 2x + 5</code>의 역함수 <code>f<sup>-1</sup>(x)</code>는?",
    "choices": [
      "x/2 + 5",
      "2x - 5",
      "(x + 5) / 2",
      "(x - 5) / 2"
    ],
    "answer": 3,
    "okMsg": "x와 y를 바꾸면 x = 2y + 5이므로 y = (x - 5) / 2입니다.",
    "explanationHtml": "x와 y를 바꾸면 x = 2y + 5이므로 y = (x - 5) / 2입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "일차함수 <code>y = 4x + 4</code>의 역함수 <code>f<sup>-1</sup>(x)</code>는?",
    "choices": [
      "x/4 + 4",
      "(x + 4) / 4",
      "4x - 4",
      "(x - 4) / 4"
    ],
    "answer": 3,
    "okMsg": "x와 y를 바꾸면 x = 4y + 4이므로 y = (x - 4) / 4입니다.",
    "explanationHtml": "x와 y를 바꾸면 x = 4y + 4이므로 y = (x - 4) / 4입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "일차함수 <code>y = 2x + 6</code>의 역함수 <code>f<sup>-1</sup>(x)</code>는?",
    "choices": [
      "(x + 6) / 2",
      "(x - 6) / 2",
      "x/2 + 6",
      "2x - 6"
    ],
    "answer": 1,
    "okMsg": "x와 y를 바꾸면 x = 2y + 6이므로 y = (x - 6) / 2입니다.",
    "explanationHtml": "x와 y를 바꾸면 x = 2y + 6이므로 y = (x - 6) / 2입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "일차함수 <code>y = 4x + 2</code>의 역함수 <code>f<sup>-1</sup>(x)</code>는?",
    "choices": [
      "x/4 + 2",
      "(x - 2) / 4",
      "4x - 2",
      "(x + 2) / 4"
    ],
    "answer": 1,
    "okMsg": "x와 y를 바꾸면 x = 4y + 2이므로 y = (x - 2) / 4입니다.",
    "explanationHtml": "x와 y를 바꾸면 x = 4y + 2이므로 y = (x - 2) / 4입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "일차함수 <code>y = 4x + 1</code>의 역함수 <code>f<sup>-1</sup>(x)</code>는?",
    "choices": [
      "x/4 + 1",
      "(x + 1) / 4",
      "(x - 1) / 4",
      "4x - 1"
    ],
    "answer": 2,
    "okMsg": "x와 y를 바꾸면 x = 4y + 1이므로 y = (x - 1) / 4입니다.",
    "explanationHtml": "x와 y를 바꾸면 x = 4y + 1이므로 y = (x - 1) / 4입니다."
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
    "source": "EP.25 하",
    "stemHtml": "극한 <code>lim<sub>x→5</sub> (x² - 25) / (x - 5)</code>의 값은?",
    "choices": [
      "25",
      "10",
      "5",
      "0"
    ],
    "answer": 1,
    "okMsg": "인수분해 후 약분하면 lim(x+5) = 10입니다.",
    "explanationHtml": "인수분해 후 약분하면 lim(x+5) = 10입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "극한 <code>lim<sub>x→3</sub> (x² - 9) / (x - 3)</code>의 값은?",
    "choices": [
      "9",
      "6",
      "3",
      "0"
    ],
    "answer": 1,
    "okMsg": "인수분해 후 약분하면 lim(x+3) = 6입니다.",
    "explanationHtml": "인수분해 후 약분하면 lim(x+3) = 6입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "극한 <code>lim<sub>x→4</sub> (x² - 16) / (x - 4)</code>의 값은?",
    "choices": [
      "4",
      "0",
      "16",
      "8"
    ],
    "answer": 3,
    "okMsg": "인수분해 후 약분하면 lim(x+4) = 8입니다.",
    "explanationHtml": "인수분해 후 약분하면 lim(x+4) = 8입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "극한 <code>lim<sub>x→6</sub> (x² - 36) / (x - 6)</code>의 값은?",
    "choices": [
      "6",
      "0",
      "12",
      "36"
    ],
    "answer": 2,
    "okMsg": "인수분해 후 약분하면 lim(x+6) = 12입니다.",
    "explanationHtml": "인수분해 후 약분하면 lim(x+6) = 12입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "극한 <code>lim<sub>x→2</sub> (x² - 4) / (x - 2)</code>의 값은?",
    "choices": [
      "4",
      "0",
      "5",
      "2"
    ],
    "answer": 0,
    "okMsg": "인수분해 후 약분하면 lim(x+2) = 4입니다.",
    "explanationHtml": "인수분해 후 약분하면 lim(x+2) = 4입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 6x² + (-6)x + 3</code>의 <code>x = 7</code>에서의 미분계수 <code>f'(7)</code>는?",
    "choices": [
      "78",
      "84",
      "36",
      "79"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 12x + (-6) → f'(7) = 78입니다.",
    "explanationHtml": "f'(x) = 12x + (-6) → f'(7) = 78입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 10x² + (6)x + 3</code>의 <code>x = 2</code>에서의 미분계수 <code>f'(2)</code>는?",
    "choices": [
      "46",
      "26",
      "40",
      "56"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 20x + (6) → f'(2) = 46입니다.",
    "explanationHtml": "f'(x) = 20x + (6) → f'(2) = 46입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 10x² + (-10)x + 3</code>의 <code>x = 10</code>에서의 미분계수 <code>f'(10)</code>는?",
    "choices": [
      "190",
      "191",
      "90",
      "200"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 20x + (-10) → f'(10) = 190입니다.",
    "explanationHtml": "f'(x) = 20x + (-10) → f'(10) = 190입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 3x² + (9)x + 3</code>의 <code>x = 3</code>에서의 미분계수 <code>f'(3)</code>는?",
    "choices": [
      "18",
      "27",
      "28",
      "30"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 6x + (9) → f'(3) = 27입니다.",
    "explanationHtml": "f'(x) = 6x + (9) → f'(3) = 27입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 7x² + (5)x + 3</code>의 <code>x = 9</code>에서의 미분계수 <code>f'(9)</code>는?",
    "choices": [
      "138",
      "131",
      "68",
      "126"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 14x + (5) → f'(9) = 131입니다.",
    "explanationHtml": "f'(x) = 14x + (5) → f'(9) = 131입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 12x² + (-2)x + 3</code>의 <code>x = 2</code>에서의 미분계수 <code>f'(2)</code>는?",
    "choices": [
      "48",
      "22",
      "58",
      "46"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 24x + (-2) → f'(2) = 46입니다.",
    "explanationHtml": "f'(x) = 24x + (-2) → f'(2) = 46입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 8x² + (-4)x + 3</code>의 <code>x = 4</code>에서의 미분계수 <code>f'(4)</code>는?",
    "choices": [
      "64",
      "28",
      "60",
      "68"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 16x + (-4) → f'(4) = 60입니다.",
    "explanationHtml": "f'(x) = 16x + (-4) → f'(4) = 60입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 9x² + (9)x + 3</code>의 <code>x = 7</code>에서의 미분계수 <code>f'(7)</code>는?",
    "choices": [
      "135",
      "144",
      "72",
      "126"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 18x + (9) → f'(7) = 135입니다.",
    "explanationHtml": "f'(x) = 18x + (9) → f'(7) = 135입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 3x² + (8)x + 3</code>의 <code>x = 5</code>에서의 미분계수 <code>f'(5)</code>는?",
    "choices": [
      "30",
      "38",
      "23",
      "41"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 6x + (8) → f'(5) = 38입니다.",
    "explanationHtml": "f'(x) = 6x + (8) → f'(5) = 38입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "함수 <code>f(x) = 12x² + (9)x + 3</code>의 <code>x = 10</code>에서의 미분계수 <code>f'(10)</code>는?",
    "choices": [
      "249",
      "261",
      "240",
      "129"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 24x + (9) → f'(10) = 249입니다.",
    "explanationHtml": "f'(x) = 24x + (9) → f'(10) = 249입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>f(x) = x²</code>의 구간 <code>[4, 10]</code>에서의 평균변화율은?",
    "choices": [
      "20",
      "8",
      "14",
      "6"
    ],
    "answer": 2,
    "okMsg": "((a+b)² - a²)/b = 2(4) + 6 = 14입니다.",
    "explanationHtml": "((a+b)² - a²)/b = 2(4) + 6 = 14입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>f(x) = 4x<sup>5</sup></code>의 도함수에 <code>x = 1</code>을 대입한 <code>f'(1)</code>는?",
    "choices": [
      "20",
      "24",
      "21",
      "4"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 20x^4 → f'(1) = 20입니다.",
    "explanationHtml": "f'(x) = 20x^4 → f'(1) = 20입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>f(x) = x²</code>의 구간 <code>[2, 7]</code>에서의 평균변화율은?",
    "choices": [
      "9",
      "5",
      "4",
      "14"
    ],
    "answer": 0,
    "okMsg": "((a+b)² - a²)/b = 2(2) + 5 = 9입니다.",
    "explanationHtml": "((a+b)² - a²)/b = 2(2) + 5 = 9입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>f(x) = x²</code>의 구간 <code>[1, 5]</code>에서의 평균변화율은?",
    "choices": [
      "2",
      "4",
      "10",
      "6"
    ],
    "answer": 3,
    "okMsg": "((a+b)² - a²)/b = 2(1) + 4 = 6입니다.",
    "explanationHtml": "((a+b)² - a²)/b = 2(1) + 4 = 6입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>f(x) = 8x<sup>5</sup></code>의 도함수에 <code>x = 1</code>을 대입한 <code>f'(1)</code>는?",
    "choices": [
      "8",
      "41",
      "40",
      "48"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 40x^4 → f'(1) = 40입니다.",
    "explanationHtml": "f'(x) = 40x^4 → f'(1) = 40입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>f(x) = x²</code>의 구간 <code>[4, 8]</code>에서의 평균변화율은?",
    "choices": [
      "12",
      "8",
      "16",
      "4"
    ],
    "answer": 0,
    "okMsg": "((a+b)² - a²)/b = 2(4) + 4 = 12입니다.",
    "explanationHtml": "((a+b)² - a²)/b = 2(4) + 4 = 12입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>f(x) = x²</code>의 구간 <code>[3, 5]</code>에서의 평균변화율은?",
    "choices": [
      "6",
      "8",
      "10",
      "2"
    ],
    "answer": 1,
    "okMsg": "((a+b)² - a²)/b = 2(3) + 2 = 8입니다.",
    "explanationHtml": "((a+b)² - a²)/b = 2(3) + 2 = 8입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>f(x) = x²</code>의 구간 <code>[2, 4]</code>에서의 평균변화율은?",
    "choices": [
      "6",
      "4",
      "2",
      "8"
    ],
    "answer": 0,
    "okMsg": "((a+b)² - a²)/b = 2(2) + 2 = 6입니다.",
    "explanationHtml": "((a+b)² - a²)/b = 2(2) + 2 = 6입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>f(x) = x²</code>의 구간 <code>[4, 6]</code>에서의 평균변화율은?",
    "choices": [
      "2",
      "12",
      "10",
      "8"
    ],
    "answer": 2,
    "okMsg": "((a+b)² - a²)/b = 2(4) + 2 = 10입니다.",
    "explanationHtml": "((a+b)² - a²)/b = 2(4) + 2 = 10입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "<code>f(x) = 2x²</code>에 대해 <code>lim<sub>h→0</sub> (f(3+h) - f(3)) / h</code>의 값은?",
    "choices": [
      "12",
      "6",
      "4",
      "18"
    ],
    "answer": 0,
    "okMsg": "이 극한은 미분계수 f'(3) = 2·2·3 = 12입니다.",
    "explanationHtml": "이 극한은 미분계수 f'(3) = 2·2·3 = 12입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "<code>f(x) = 5x²</code>에 대해 <code>lim<sub>h→0</sub> (f(5+h) - f(5)) / h</code>의 값은?",
    "choices": [
      "25",
      "125",
      "10",
      "50"
    ],
    "answer": 3,
    "okMsg": "이 극한은 미분계수 f'(5) = 2·5·5 = 50입니다.",
    "explanationHtml": "이 극한은 미분계수 f'(5) = 2·5·5 = 50입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "<code>f(x) = 3x²</code>에 대해 <code>lim<sub>h→0</sub> (f(2+h) - f(2)) / h</code>의 값은?",
    "choices": [
      "6",
      "13",
      "15",
      "12"
    ],
    "answer": 3,
    "okMsg": "이 극한은 미분계수 f'(2) = 2·3·2 = 12입니다.",
    "explanationHtml": "이 극한은 미분계수 f'(2) = 2·3·2 = 12입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "<code>f(x) = 2x²</code>에 대해 <code>lim<sub>h→0</sub> (f(1+h) - f(1)) / h</code>의 값은?",
    "choices": [
      "6",
      "2",
      "4",
      "5"
    ],
    "answer": 2,
    "okMsg": "이 극한은 미분계수 f'(1) = 2·2·1 = 4입니다.",
    "explanationHtml": "이 극한은 미분계수 f'(1) = 2·2·1 = 4입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "<code>f(x) = 3x²</code>에 대해 <code>lim<sub>h→0</sub> (f(3+h) - f(3)) / h</code>의 값은?",
    "choices": [
      "18",
      "9",
      "6",
      "27"
    ],
    "answer": 0,
    "okMsg": "이 극한은 미분계수 f'(3) = 2·3·3 = 18입니다.",
    "explanationHtml": "이 극한은 미분계수 f'(3) = 2·3·3 = 18입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "합성함수 <code>f(x) = (3x + 5)²</code>의 미분계수 <code>f'(5)</code>는?",
    "choices": [
      "60",
      "123",
      "40",
      "120"
    ],
    "answer": 3,
    "okMsg": "연쇄법칙 2(3x+5)·3에 x=5 대입 → 120입니다.",
    "explanationHtml": "연쇄법칙 2(3x+5)·3에 x=5 대입 → 120입니다."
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
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 3x<sup>4</sup></code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "9",
      "3",
      "13",
      "12"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 12x^3이므로 f'(1) = 12입니다.",
    "explanationHtml": "f'(x) = 12x^3이므로 f'(1) = 12입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 3x<sup>2</sup></code>일 때 <code>f'(3)</code>의 값은?",
    "choices": [
      "9",
      "54",
      "18",
      "27"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 6x^1이므로 f'(3) = 18입니다.",
    "explanationHtml": "f'(x) = 6x^1이므로 f'(3) = 18입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 1x<sup>4</sup></code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "4",
      "1",
      "5",
      "3"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 4x^3이므로 f'(1) = 4입니다.",
    "explanationHtml": "f'(x) = 4x^3이므로 f'(1) = 4입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 4x<sup>4</sup></code>일 때 <code>f'(2)</code>의 값은?",
    "choices": [
      "64",
      "128",
      "96",
      "256"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 16x^3이므로 f'(2) = 128입니다.",
    "explanationHtml": "f'(x) = 16x^3이므로 f'(2) = 128입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 4x<sup>3</sup></code>일 때 <code>f'(2)</code>의 값은?",
    "choices": [
      "96",
      "32",
      "48",
      "49"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 12x^2이므로 f'(2) = 48입니다.",
    "explanationHtml": "f'(x) = 12x^2이므로 f'(2) = 48입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 3x<sup>2</sup></code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "3",
      "7",
      "5",
      "6"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 6x^1이므로 f'(1) = 6입니다.",
    "explanationHtml": "f'(x) = 6x^1이므로 f'(1) = 6입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 3x<sup>3</sup></code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "10",
      "3",
      "9",
      "6"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 9x^2이므로 f'(1) = 9입니다.",
    "explanationHtml": "f'(x) = 9x^2이므로 f'(1) = 9입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 1x<sup>3</sup></code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "1",
      "2",
      "4",
      "3"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 3x^2이므로 f'(1) = 3입니다.",
    "explanationHtml": "f'(x) = 3x^2이므로 f'(1) = 3입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 2x<sup>2</sup></code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "4",
      "3",
      "5",
      "2"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 4x^1이므로 f'(1) = 4입니다.",
    "explanationHtml": "f'(x) = 4x^1이므로 f'(1) = 4입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "함수 <code>f(x) = 10x² + (7)x + 3</code>의 <code>x = 10</code>에서의 미분계수 <code>f'(10)</code>는?",
    "choices": [
      "200",
      "217",
      "207",
      "107"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 20x + (7) → f'(10) = 207입니다.",
    "explanationHtml": "f'(x) = 20x + (7) → f'(10) = 207입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 2x<sup>2</sup></code>일 때 <code>f'(3)</code>의 값은?",
    "choices": [
      "36",
      "12",
      "6",
      "18"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 4x^1이므로 f'(3) = 12입니다.",
    "explanationHtml": "f'(x) = 4x^1이므로 f'(3) = 12입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 5x<sup>3</sup></code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "16",
      "15",
      "5",
      "10"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 15x^2이므로 f'(1) = 15입니다.",
    "explanationHtml": "f'(x) = 15x^2이므로 f'(1) = 15입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 4x<sup>2</sup></code>일 때 <code>f'(2)</code>의 값은?",
    "choices": [
      "17",
      "32",
      "16",
      "8"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 8x^1이므로 f'(2) = 16입니다.",
    "explanationHtml": "f'(x) = 8x^1이므로 f'(2) = 16입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = 5x<sup>2</sup></code>일 때 <code>f'(3)</code>의 값은?",
    "choices": [
      "15",
      "90",
      "45",
      "30"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 10x^1이므로 f'(3) = 30입니다.",
    "explanationHtml": "f'(x) = 10x^1이므로 f'(3) = 30입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "함수 <code>f(x) = 3x² + (2)x + 3</code>의 <code>x = 2</code>에서의 미분계수 <code>f'(2)</code>는?",
    "choices": [
      "8",
      "12",
      "14",
      "17"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 6x + (2) → f'(2) = 14입니다.",
    "explanationHtml": "f'(x) = 6x + (2) → f'(2) = 14입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>f(x) = 3x³ + (2)x² + (4)x + 7</code>의 <code>x = 2</code>에서의 접선의 기울기는?",
    "choices": [
      "48",
      "44",
      "55",
      "40"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 9x² + (4)x + (4)에 x=2를 대입하면 48입니다.",
    "explanationHtml": "f'(x) = 9x² + (4)x + (4)에 x=2를 대입하면 48입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>f(x) = 3x³ + (-4)x² + (1)x + 7</code>의 <code>x = 2</code>에서의 접선의 기울기는?",
    "choices": [
      "10",
      "21",
      "29",
      "28"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 9x² + (-8)x + (1)에 x=2를 대입하면 21입니다.",
    "explanationHtml": "f'(x) = 9x² + (-8)x + (1)에 x=2를 대입하면 21입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>f(x) = 3x³ + (5)x² + (-3)x + 7</code>의 <code>x = 1</code>에서의 접선의 기울기는?",
    "choices": [
      "11",
      "5",
      "16",
      "23"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 9x² + (10)x + (-3)에 x=1를 대입하면 16입니다.",
    "explanationHtml": "f'(x) = 9x² + (10)x + (-3)에 x=1를 대입하면 16입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>f(x) = 3x³ + (-2)x² + (-4)x + 7</code>의 <code>x = 2</code>에서의 접선의 기울기는?",
    "choices": [
      "31",
      "8",
      "28",
      "24"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 9x² + (-4)x + (-4)에 x=2를 대입하면 24입니다.",
    "explanationHtml": "f'(x) = 9x² + (-4)x + (-4)에 x=2를 대입하면 24입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>f(x) = 4x³ + (2)x² + (2)x + 7</code>의 <code>x = 1</code>에서의 접선의 기울기는?",
    "choices": [
      "16",
      "8",
      "25",
      "18"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 12x² + (4)x + (2)에 x=1를 대입하면 18입니다.",
    "explanationHtml": "f'(x) = 12x² + (4)x + (2)에 x=1를 대입하면 18입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>f(x) = 3x³ + (5)x² + (-2)x + 7</code>의 <code>x = 1</code>에서의 접선의 기울기는?",
    "choices": [
      "24",
      "12",
      "17",
      "6"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 9x² + (10)x + (-2)에 x=1를 대입하면 17입니다.",
    "explanationHtml": "f'(x) = 9x² + (10)x + (-2)에 x=1를 대입하면 17입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>f(x) = 1x³ + (0)x² + (2)x + 7</code>의 <code>x = 1</code>에서의 접선의 기울기는?",
    "choices": [
      "12",
      "5",
      "3",
      "6"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 3x² + (0)x + (2)에 x=1를 대입하면 5입니다.",
    "explanationHtml": "f'(x) = 3x² + (0)x + (2)에 x=1를 대입하면 5입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>f(x) = 4x³ + (5)x² + (-3)x + 7</code>의 <code>x = 1</code>에서의 접선의 기울기는?",
    "choices": [
      "19",
      "14",
      "26",
      "6"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 12x² + (10)x + (-3)에 x=1를 대입하면 19입니다.",
    "explanationHtml": "f'(x) = 12x² + (10)x + (-3)에 x=1를 대입하면 19입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>f(x) = 1x³ + (-2)x² + (2)x + 7</code>의 <code>x = 1</code>에서의 접선의 기울기는?",
    "choices": [
      "8",
      "-1",
      "1",
      "3"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 3x² + (-4)x + (2)에 x=1를 대입하면 1입니다.",
    "explanationHtml": "f'(x) = 3x² + (-4)x + (2)에 x=1를 대입하면 1입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "<code>f(x) = x³ - 48x + 5</code>에서 접선의 기울기가 0이 되는 양수 <code>x</code>는?",
    "choices": [
      "5",
      "12",
      "4",
      "16"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 3x² - 48 = 0이므로 양수 x = 4입니다.",
    "explanationHtml": "f'(x) = 3x² - 48 = 0이므로 양수 x = 4입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "합성함수 <code>f(x) = (3x + 7)²</code>의 미분계수 <code>f'(7)</code>는?",
    "choices": [
      "168",
      "171",
      "84",
      "56"
    ],
    "answer": 0,
    "okMsg": "연쇄법칙 2(3x+7)·3에 x=7 대입 → 168입니다.",
    "explanationHtml": "연쇄법칙 2(3x+7)·3에 x=7 대입 → 168입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "<code>f(x) = x³ - 12x + 5</code>에서 접선의 기울기가 0이 되는 양수 <code>x</code>는?",
    "choices": [
      "6",
      "2",
      "4",
      "3"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 3x² - 12 = 0이므로 양수 x = 2입니다.",
    "explanationHtml": "f'(x) = 3x² - 12 = 0이므로 양수 x = 2입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "<code>f(x) = x³ - 3x + 5</code>에서 접선의 기울기가 0이 되는 양수 <code>x</code>는?",
    "choices": [
      "3",
      "1",
      "2",
      "0"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 3x² - 3 = 0이므로 양수 x = 1입니다.",
    "explanationHtml": "f'(x) = 3x² - 3 = 0이므로 양수 x = 1입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "합성함수 <code>f(x) = (7x + 7)²</code>의 미분계수 <code>f'(2)</code>는?",
    "choices": [
      "42",
      "147",
      "294",
      "301"
    ],
    "answer": 2,
    "okMsg": "연쇄법칙 2(7x+7)·7에 x=2 대입 → 294입니다.",
    "explanationHtml": "연쇄법칙 2(7x+7)·7에 x=2 대입 → 294입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "<code>f(x) = x³ - 75x + 5</code>에서 접선의 기울기가 0이 되는 양수 <code>x</code>는?",
    "choices": [
      "6",
      "25",
      "15",
      "5"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 3x² - 75 = 0이므로 양수 x = 5입니다.",
    "explanationHtml": "f'(x) = 3x² - 75 = 0이므로 양수 x = 5입니다."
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
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 1)(x + 3)</code>의 <code>f'(1)</code>를 구하면?",
    "choices": [
      "4",
      "2",
      "8",
      "6"
    ],
    "answer": 3,
    "okMsg": "f'(x) = (x+3) + (x+1) = 2x + 4, f'(1) = 6입니다.",
    "explanationHtml": "f'(x) = (x+3) + (x+1) = 2x + 4, f'(1) = 6입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 3)(x + 1)</code>의 <code>f'(2)</code>를 구하면?",
    "choices": [
      "15",
      "8",
      "11",
      "4"
    ],
    "answer": 1,
    "okMsg": "f'(x) = (x+1) + (x+3) = 2x + 4, f'(2) = 8입니다.",
    "explanationHtml": "f'(x) = (x+1) + (x+3) = 2x + 4, f'(2) = 8입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 1)(x + 1)</code>의 <code>f'(1)</code>를 구하면?",
    "choices": [
      "2",
      "5",
      "3",
      "4"
    ],
    "answer": 3,
    "okMsg": "f'(x) = (x+1) + (x+1) = 2x + 2, f'(1) = 4입니다.",
    "explanationHtml": "f'(x) = (x+1) + (x+1) = 2x + 2, f'(1) = 4입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 3)(x + 4)</code>의 <code>f'(1)</code>를 구하면?",
    "choices": [
      "20",
      "7",
      "9",
      "2"
    ],
    "answer": 2,
    "okMsg": "f'(x) = (x+4) + (x+3) = 2x + 7, f'(1) = 9입니다.",
    "explanationHtml": "f'(x) = (x+4) + (x+3) = 2x + 7, f'(1) = 9입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 2)(x + 2)</code>의 <code>f'(2)</code>를 구하면?",
    "choices": [
      "4",
      "8",
      "16",
      "10"
    ],
    "answer": 1,
    "okMsg": "f'(x) = (x+2) + (x+2) = 2x + 4, f'(2) = 8입니다.",
    "explanationHtml": "f'(x) = (x+2) + (x+2) = 2x + 4, f'(2) = 8입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 2)(x + 3)</code>의 <code>f'(2)</code>를 구하면?",
    "choices": [
      "9",
      "5",
      "20",
      "4"
    ],
    "answer": 0,
    "okMsg": "f'(x) = (x+3) + (x+2) = 2x + 5, f'(2) = 9입니다.",
    "explanationHtml": "f'(x) = (x+3) + (x+2) = 2x + 5, f'(2) = 9입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 4)(x + 1)</code>의 <code>f'(2)</code>를 구하면?",
    "choices": [
      "4",
      "18",
      "9",
      "5"
    ],
    "answer": 2,
    "okMsg": "f'(x) = (x+1) + (x+4) = 2x + 5, f'(2) = 9입니다.",
    "explanationHtml": "f'(x) = (x+1) + (x+4) = 2x + 5, f'(2) = 9입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 3)(x + 4)</code>의 <code>f'(2)</code>를 구하면?",
    "choices": [
      "30",
      "7",
      "11",
      "4"
    ],
    "answer": 2,
    "okMsg": "f'(x) = (x+4) + (x+3) = 2x + 7, f'(2) = 11입니다.",
    "explanationHtml": "f'(x) = (x+4) + (x+3) = 2x + 7, f'(2) = 11입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 1)(x + 4)</code>의 <code>f'(3)</code>를 구하면?",
    "choices": [
      "11",
      "6",
      "5",
      "28"
    ],
    "answer": 0,
    "okMsg": "f'(x) = (x+4) + (x+1) = 2x + 5, f'(3) = 11입니다.",
    "explanationHtml": "f'(x) = (x+4) + (x+1) = 2x + 5, f'(3) = 11입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 4)(x + 3)</code>의 <code>f'(3)</code>를 구하면?",
    "choices": [
      "42",
      "13",
      "6",
      "7"
    ],
    "answer": 1,
    "okMsg": "f'(x) = (x+3) + (x+4) = 2x + 7, f'(3) = 13입니다.",
    "explanationHtml": "f'(x) = (x+3) + (x+4) = 2x + 7, f'(3) = 13입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 2)(x + 1)</code>의 <code>f'(1)</code>를 구하면?",
    "choices": [
      "3",
      "5",
      "2",
      "6"
    ],
    "answer": 1,
    "okMsg": "f'(x) = (x+1) + (x+2) = 2x + 3, f'(1) = 5입니다.",
    "explanationHtml": "f'(x) = (x+1) + (x+2) = 2x + 3, f'(1) = 5입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 1)(x + 2)</code>의 <code>f'(3)</code>를 구하면?",
    "choices": [
      "3",
      "20",
      "6",
      "9"
    ],
    "answer": 3,
    "okMsg": "f'(x) = (x+2) + (x+1) = 2x + 3, f'(3) = 9입니다.",
    "explanationHtml": "f'(x) = (x+2) + (x+1) = 2x + 3, f'(3) = 9입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "곱의 미분법으로 <code>f(x) = (x + 4)(x + 2)</code>의 <code>f'(1)</code>를 구하면?",
    "choices": [
      "2",
      "8",
      "6",
      "15"
    ],
    "answer": 1,
    "okMsg": "f'(x) = (x+2) + (x+4) = 2x + 6, f'(1) = 8입니다.",
    "explanationHtml": "f'(x) = (x+2) + (x+4) = 2x + 6, f'(1) = 8입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "함수 <code>f(x) = 4x² + (-1)x + 3</code>의 <code>x = 5</code>에서의 미분계수 <code>f'(5)</code>는?",
    "choices": [
      "40",
      "43",
      "19",
      "39"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 8x + (-1) → f'(5) = 39입니다.",
    "explanationHtml": "f'(x) = 8x + (-1) → f'(5) = 39입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "함수 <code>f(x) = 8x² + (12)x + 3</code>의 <code>x = 1</code>에서의 미분계수 <code>f'(1)</code>는?",
    "choices": [
      "36",
      "16",
      "28",
      "20"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 16x + (12) → f'(1) = 28입니다.",
    "explanationHtml": "f'(x) = 16x + (12) → f'(1) = 28입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "<code>f(x) = (x² + 3)(x - 1)</code>에 대해 <code>f'(3)</code>는?",
    "choices": [
      "24",
      "6",
      "26",
      "12"
    ],
    "answer": 0,
    "okMsg": "곱의 미분: 2x(x-1) + (x²+3)에 x=3를 넣으면 24입니다.",
    "explanationHtml": "곱의 미분: 2x(x-1) + (x²+3)에 x=3를 넣으면 24입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "<code>f(x) = (x² + 3)(x - 4)</code>에 대해 <code>f'(2)</code>는?",
    "choices": [
      "7",
      "4",
      "-1",
      "-8"
    ],
    "answer": 2,
    "okMsg": "곱의 미분: 2x(x-4) + (x²+3)에 x=2를 넣으면 -1입니다.",
    "explanationHtml": "곱의 미분: 2x(x-4) + (x²+3)에 x=2를 넣으면 -1입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "<code>f(x) = (x² + 3)(x - 3)</code>에 대해 <code>f'(3)</code>는?",
    "choices": [
      "12",
      "0",
      "6",
      "14"
    ],
    "answer": 0,
    "okMsg": "곱의 미분: 2x(x-3) + (x²+3)에 x=3를 넣으면 12입니다.",
    "explanationHtml": "곱의 미분: 2x(x-3) + (x²+3)에 x=3를 넣으면 12입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "<code>f(x) = (x² + 5)(x - 3)</code>에 대해 <code>f'(2)</code>는?",
    "choices": [
      "5",
      "-4",
      "4",
      "9"
    ],
    "answer": 0,
    "okMsg": "곱의 미분: 2x(x-3) + (x²+5)에 x=2를 넣으면 5입니다.",
    "explanationHtml": "곱의 미분: 2x(x-3) + (x²+5)에 x=2를 넣으면 5입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "<code>f(x) = (x² + 2)(x - 1)</code>에 대해 <code>f'(3)</code>는?",
    "choices": [
      "23",
      "6",
      "11",
      "12"
    ],
    "answer": 0,
    "okMsg": "곱의 미분: 2x(x-1) + (x²+2)에 x=3를 넣으면 23입니다.",
    "explanationHtml": "곱의 미분: 2x(x-1) + (x²+2)에 x=3를 넣으면 23입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "<code>f(x) = 6x<sup>3</sup></code>의 도함수에 <code>x = 4</code>을 대입한 <code>f'(4)</code>는?",
    "choices": [
      "384",
      "1152",
      "288",
      "294"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 18x^2 → f'(4) = 288입니다.",
    "explanationHtml": "f'(x) = 18x^2 → f'(4) = 288입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "<code>f(x) = (x² + 2)(x - 3)</code>에 대해 <code>f'(3)</code>는?",
    "choices": [
      "13",
      "0",
      "6",
      "11"
    ],
    "answer": 3,
    "okMsg": "곱의 미분: 2x(x-3) + (x²+2)에 x=3를 넣으면 11입니다.",
    "explanationHtml": "곱의 미분: 2x(x-3) + (x²+2)에 x=3를 넣으면 11입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "<code>f(x) = 4x<sup>4</sup></code>의 도함수에 <code>x = 1</code>을 대입한 <code>f'(1)</code>는?",
    "choices": [
      "4",
      "16",
      "20",
      "17"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 16x^3 → f'(1) = 16입니다.",
    "explanationHtml": "f'(x) = 16x^3 → f'(1) = 16입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "<code>f(x) = (x² + 5)(x - 3)</code>에 대해 <code>f'(3)</code>는?",
    "choices": [
      "0",
      "6",
      "16",
      "14"
    ],
    "answer": 3,
    "okMsg": "곱의 미분: 2x(x-3) + (x²+5)에 x=3를 넣으면 14입니다.",
    "explanationHtml": "곱의 미분: 2x(x-3) + (x²+5)에 x=3를 넣으면 14입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "몫의 미분법으로 <code>f(x) = x / (x + 3)</code>의 <code>f'(0)</code>를 구하면?",
    "choices": [
      "-1/3",
      "1/3",
      "0",
      "3"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 3/(x+3)²이므로 f'(0) = 3/9 = 1/3입니다.",
    "explanationHtml": "f'(x) = 3/(x+3)²이므로 f'(0) = 3/9 = 1/3입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "합성함수 <code>f(x) = (3x + 8)²</code>의 미분계수 <code>f'(2)</code>는?",
    "choices": [
      "87",
      "42",
      "84",
      "28"
    ],
    "answer": 2,
    "okMsg": "연쇄법칙 2(3x+8)·3에 x=2 대입 → 84입니다.",
    "explanationHtml": "연쇄법칙 2(3x+8)·3에 x=2 대입 → 84입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "몫의 미분법으로 <code>f(x) = x / (x + 4)</code>의 <code>f'(0)</code>를 구하면?",
    "choices": [
      "-1/4",
      "1/4",
      "0",
      "4"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 4/(x+4)²이므로 f'(0) = 4/16 = 1/4입니다.",
    "explanationHtml": "f'(x) = 4/(x+4)²이므로 f'(0) = 4/16 = 1/4입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "합성함수 <code>f(x) = (4x + 9)²</code>의 미분계수 <code>f'(5)</code>는?",
    "choices": [
      "236",
      "232",
      "116",
      "58"
    ],
    "answer": 1,
    "okMsg": "연쇄법칙 2(4x+9)·4에 x=5 대입 → 232입니다.",
    "explanationHtml": "연쇄법칙 2(4x+9)·4에 x=5 대입 → 232입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "몫의 미분법으로 <code>f(x) = x / (x + 5)</code>의 <code>f'(0)</code>를 구하면?",
    "choices": [
      "5",
      "1/5",
      "-1/5",
      "0"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 5/(x+5)²이므로 f'(0) = 5/25 = 1/5입니다.",
    "explanationHtml": "f'(x) = 5/(x+5)²이므로 f'(0) = 5/25 = 1/5입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "합성함수 <code>f(x) = (5x + 9)²</code>의 미분계수 <code>f'(7)</code>는?",
    "choices": [
      "88",
      "440",
      "220",
      "445"
    ],
    "answer": 1,
    "okMsg": "연쇄법칙 2(5x+9)·5에 x=7 대입 → 440입니다.",
    "explanationHtml": "연쇄법칙 2(5x+9)·5에 x=7 대입 → 440입니다."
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
    "source": "EP.28 하",
    "stemHtml": "<code>f(x) = 3e<sup>x</sup></code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "1",
      "0",
      "4",
      "3"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 3e^x이므로 f'(0) = 3입니다.",
    "explanationHtml": "f'(x) = 3e^x이므로 f'(0) = 3입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "함수 <code>f(x) = 9x² + (-1)x + 3</code>의 <code>x = 1</code>에서의 미분계수 <code>f'(1)</code>는?",
    "choices": [
      "8",
      "18",
      "17",
      "26"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 18x + (-1) → f'(1) = 17입니다.",
    "explanationHtml": "f'(x) = 18x + (-1) → f'(1) = 17입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>f(x) = 4e<sup>x</sup></code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "0",
      "1",
      "5",
      "4"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 4e^x이므로 f'(0) = 4입니다.",
    "explanationHtml": "f'(x) = 4e^x이므로 f'(0) = 4입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "함수 <code>f(x) = 9x² + (-4)x + 3</code>의 <code>x = 9</code>에서의 미분계수 <code>f'(9)</code>는?",
    "choices": [
      "167",
      "77",
      "158",
      "162"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 18x + (-4) → f'(9) = 158입니다.",
    "explanationHtml": "f'(x) = 18x + (-4) → f'(9) = 158입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "함수 <code>f(x) = 9x² + (-3)x + 3</code>의 <code>x = 2</code>에서의 미분계수 <code>f'(2)</code>는?",
    "choices": [
      "36",
      "42",
      "33",
      "15"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 18x + (-3) → f'(2) = 33입니다.",
    "explanationHtml": "f'(x) = 18x + (-3) → f'(2) = 33입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>f(x) = 7ln(x)</code>일 때 <code>f'(7)</code>의 값은?",
    "choices": [
      "1/7",
      "7",
      "0",
      "1"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 7/x이므로 f'(7) = 1입니다.",
    "explanationHtml": "f'(x) = 7/x이므로 f'(7) = 1입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>f(x) = 6ln(x)</code>일 때 <code>f'(6)</code>의 값은?",
    "choices": [
      "1",
      "6",
      "0",
      "1/6"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 6/x이므로 f'(6) = 1입니다.",
    "explanationHtml": "f'(x) = 6/x이므로 f'(6) = 1입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>f(x) = 4ln(x)</code>일 때 <code>f'(4)</code>의 값은?",
    "choices": [
      "1/4",
      "0",
      "1",
      "4"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 4/x이므로 f'(4) = 1입니다.",
    "explanationHtml": "f'(x) = 4/x이므로 f'(4) = 1입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "함수 <code>f(x) = 4x² + (3)x + 3</code>의 <code>x = 4</code>에서의 미분계수 <code>f'(4)</code>는?",
    "choices": [
      "32",
      "35",
      "39",
      "19"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 8x + (3) → f'(4) = 35입니다.",
    "explanationHtml": "f'(x) = 8x + (3) → f'(4) = 35입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>f(x) = 5ln(x)</code>일 때 <code>f'(5)</code>의 값은?",
    "choices": [
      "0",
      "1",
      "1/5",
      "5"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 5/x이므로 f'(5) = 1입니다.",
    "explanationHtml": "f'(x) = 5/x이므로 f'(5) = 1입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>f(x) = 2sin(x)</code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "2",
      "1",
      "0",
      "-2"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 2cos(x)이므로 f'(0) = 2입니다.",
    "explanationHtml": "f'(x) = 2cos(x)이므로 f'(0) = 2입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>f(x) = 7sin(x)</code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "0",
      "7",
      "-7",
      "1"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 7cos(x)이므로 f'(0) = 7입니다.",
    "explanationHtml": "f'(x) = 7cos(x)이므로 f'(0) = 7입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "함수 <code>f(x) = 9x² + (-9)x + 3</code>의 <code>x = 9</code>에서의 미분계수 <code>f'(9)</code>는?",
    "choices": [
      "162",
      "72",
      "154",
      "153"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 18x + (-9) → f'(9) = 153입니다.",
    "explanationHtml": "f'(x) = 18x + (-9) → f'(9) = 153입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "함수 <code>f(x) = 12x² + (-10)x + 3</code>의 <code>x = 9</code>에서의 미분계수 <code>f'(9)</code>는?",
    "choices": [
      "216",
      "98",
      "206",
      "218"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 24x + (-10) → f'(9) = 206입니다.",
    "explanationHtml": "f'(x) = 24x + (-10) → f'(9) = 206입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<code>f(x) = 4sin(x)</code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "4",
      "0",
      "-4",
      "1"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 4cos(x)이므로 f'(0) = 4입니다.",
    "explanationHtml": "f'(x) = 4cos(x)이므로 f'(0) = 4입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>f(x) = e<sup>x</sup>(x + 2)</code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": 2,
    "okMsg": "f'(x) = e^x(x+2+1)이므로 f'(0) = 3입니다.",
    "explanationHtml": "f'(x) = e^x(x+2+1)이므로 f'(0) = 3입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>f(x) = e<sup>x</sup>(x + 3)</code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "4",
      "2",
      "1",
      "3"
    ],
    "answer": 0,
    "okMsg": "f'(x) = e^x(x+3+1)이므로 f'(0) = 4입니다.",
    "explanationHtml": "f'(x) = e^x(x+3+1)이므로 f'(0) = 4입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>f(x) = 5x<sup>3</sup></code>의 도함수에 <code>x = 4</code>을 대입한 <code>f'(4)</code>는?",
    "choices": [
      "245",
      "960",
      "240",
      "320"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 15x^2 → f'(4) = 240입니다.",
    "explanationHtml": "f'(x) = 15x^2 → f'(4) = 240입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>f(x) = e<sup>x</sup>(x + 4)</code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "1",
      "3",
      "4",
      "5"
    ],
    "answer": 3,
    "okMsg": "f'(x) = e^x(x+4+1)이므로 f'(0) = 5입니다.",
    "explanationHtml": "f'(x) = e^x(x+4+1)이므로 f'(0) = 5입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>f(x) = e<sup>x</sup>(x + 6)</code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "5",
      "7",
      "1",
      "6"
    ],
    "answer": 1,
    "okMsg": "f'(x) = e^x(x+6+1)이므로 f'(0) = 7입니다.",
    "explanationHtml": "f'(x) = e^x(x+6+1)이므로 f'(0) = 7입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>f(x) = 3x<sup>3</sup></code>의 도함수에 <code>x = 2</code>을 대입한 <code>f'(2)</code>는?",
    "choices": [
      "24",
      "39",
      "72",
      "36"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 9x^2 → f'(2) = 36입니다.",
    "explanationHtml": "f'(x) = 9x^2 → f'(2) = 36입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>f(x) = 3x<sup>3</sup></code>의 도함수에 <code>x = 3</code>을 대입한 <code>f'(3)</code>는?",
    "choices": [
      "84",
      "82",
      "81",
      "243"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 9x^2 → f'(3) = 81입니다.",
    "explanationHtml": "f'(x) = 9x^2 → f'(3) = 81입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>f(x) = 5x<sup>3</sup></code>의 도함수에 <code>x = 3</code>을 대입한 <code>f'(3)</code>는?",
    "choices": [
      "140",
      "405",
      "136",
      "135"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 15x^2 → f'(3) = 135입니다.",
    "explanationHtml": "f'(x) = 15x^2 → f'(3) = 135입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<code>f(x) = 2x<sup>4</sup></code>의 도함수에 <code>x = 1</code>을 대입한 <code>f'(1)</code>는?",
    "choices": [
      "9",
      "10",
      "8",
      "2"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 8x^3 → f'(1) = 8입니다.",
    "explanationHtml": "f'(x) = 8x^3 → f'(1) = 8입니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "<code>f(x) = 3x ln(x)</code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "0",
      "1",
      "3",
      "6"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 3(ln x + 1)이므로 f'(1) = 3입니다.",
    "explanationHtml": "f'(x) = 3(ln x + 1)이므로 f'(1) = 3입니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "합성함수 <code>f(x) = (7x + 7)²</code>의 미분계수 <code>f'(1)</code>는?",
    "choices": [
      "196",
      "98",
      "203",
      "28"
    ],
    "answer": 0,
    "okMsg": "연쇄법칙 2(7x+7)·7에 x=1 대입 → 196입니다.",
    "explanationHtml": "연쇄법칙 2(7x+7)·7에 x=1 대입 → 196입니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "<code>f(x) = 5x ln(x)</code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "10",
      "1",
      "0",
      "5"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 5(ln x + 1)이므로 f'(1) = 5입니다.",
    "explanationHtml": "f'(x) = 5(ln x + 1)이므로 f'(1) = 5입니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "합성함수 <code>f(x) = (8x + 6)²</code>의 미분계수 <code>f'(7)</code>는?",
    "choices": [
      "124",
      "992",
      "1000",
      "496"
    ],
    "answer": 1,
    "okMsg": "연쇄법칙 2(8x+6)·8에 x=7 대입 → 992입니다.",
    "explanationHtml": "연쇄법칙 2(8x+6)·8에 x=7 대입 → 992입니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "합성함수 <code>f(x) = (2x + 8)²</code>의 미분계수 <code>f'(6)</code>는?",
    "choices": [
      "40",
      "82",
      "80",
      "81"
    ],
    "answer": 2,
    "okMsg": "연쇄법칙 2(2x+8)·2에 x=6 대입 → 80입니다.",
    "explanationHtml": "연쇄법칙 2(2x+8)·2에 x=6 대입 → 80입니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "<code>f(x) = 4x ln(x)</code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "1",
      "8",
      "0",
      "4"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 4(ln x + 1)이므로 f'(1) = 4입니다.",
    "explanationHtml": "f'(x) = 4(ln x + 1)이므로 f'(1) = 4입니다."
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
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>3x + 2</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "2e^(3x + 2)",
      "3e^(3x + 2)",
      "(3x+2)e^(3x+2)",
      "e^(3x + 2)"
    ],
    "answer": 1,
    "okMsg": "겉미분 e^u × 속미분 3 = 3e^(3x+2)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 3 = 3e^(3x+2)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>6x + 2</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "2e^(6x + 2)",
      "(6x+2)e^(6x+2)",
      "e^(6x + 2)",
      "6e^(6x + 2)"
    ],
    "answer": 3,
    "okMsg": "겉미분 e^u × 속미분 6 = 6e^(6x+2)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 6 = 6e^(6x+2)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>6x + 5</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "6e^(6x + 5)",
      "(6x+5)e^(6x+5)",
      "e^(6x + 5)",
      "5e^(6x + 5)"
    ],
    "answer": 0,
    "okMsg": "겉미분 e^u × 속미분 6 = 6e^(6x+5)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 6 = 6e^(6x+5)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>6x + 1</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "(6x+1)e^(6x+1)",
      "e^(6x + 1)",
      "1e^(6x + 1)",
      "6e^(6x + 1)"
    ],
    "answer": 3,
    "okMsg": "겉미분 e^u × 속미분 6 = 6e^(6x+1)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 6 = 6e^(6x+1)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>4x + 2</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "e^(4x + 2)",
      "2e^(4x + 2)",
      "4e^(4x + 2)",
      "(4x+2)e^(4x+2)"
    ],
    "answer": 2,
    "okMsg": "겉미분 e^u × 속미분 4 = 4e^(4x+2)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 4 = 4e^(4x+2)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>5x + 1</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "1e^(5x + 1)",
      "(5x+1)e^(5x+1)",
      "5e^(5x + 1)",
      "e^(5x + 1)"
    ],
    "answer": 2,
    "okMsg": "겉미분 e^u × 속미분 5 = 5e^(5x+1)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 5 = 5e^(5x+1)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>2x + 2</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "2e^(2x + 2) (+1)",
      "2e^(2x + 2)",
      "e^(2x + 2)",
      "(2x+2)e^(2x+2)"
    ],
    "answer": 1,
    "okMsg": "겉미분 e^u × 속미분 2 = 2e^(2x+2)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 2 = 2e^(2x+2)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "함수 <code>f(x) = 5x² + (-3)x + 3</code>의 <code>x = 9</code>에서의 미분계수 <code>f'(9)</code>는?",
    "choices": [
      "42",
      "87",
      "92",
      "90"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 10x + (-3) → f'(9) = 87입니다.",
    "explanationHtml": "f'(x) = 10x + (-3) → f'(9) = 87입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "함수 <code>f(x) = 5x² + (-8)x + 3</code>의 <code>x = 9</code>에서의 미분계수 <code>f'(9)</code>는?",
    "choices": [
      "90",
      "37",
      "82",
      "87"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 10x + (-8) → f'(9) = 82입니다.",
    "explanationHtml": "f'(x) = 10x + (-8) → f'(9) = 82입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>5x + 2</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "5e^(5x + 2)",
      "2e^(5x + 2)",
      "e^(5x + 2)",
      "(5x+2)e^(5x+2)"
    ],
    "answer": 0,
    "okMsg": "겉미분 e^u × 속미분 5 = 5e^(5x+2)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 5 = 5e^(5x+2)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "함수 <code>f(x) = 3x² + (-2)x + 3</code>의 <code>x = 9</code>에서의 미분계수 <code>f'(9)</code>는?",
    "choices": [
      "25",
      "55",
      "52",
      "54"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 6x + (-2) → f'(9) = 52입니다.",
    "explanationHtml": "f'(x) = 6x + (-2) → f'(9) = 52입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>5x + 5</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "5e^(5x + 5) (+1)",
      "5e^(5x + 5)",
      "e^(5x + 5)",
      "(5x+5)e^(5x+5)"
    ],
    "answer": 1,
    "okMsg": "겉미분 e^u × 속미분 5 = 5e^(5x+5)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 5 = 5e^(5x+5)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "함수 <code>f(x) = 9x² + (7)x + 3</code>의 <code>x = 7</code>에서의 미분계수 <code>f'(7)</code>는?",
    "choices": [
      "133",
      "70",
      "142",
      "126"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 18x + (7) → f'(7) = 133입니다.",
    "explanationHtml": "f'(x) = 18x + (7) → f'(7) = 133입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "연쇄법칙으로 <code>f(x) = e<sup>2x + 3</sup></code>를 미분한 <code>f'(x)</code>는?",
    "choices": [
      "3e^(2x + 3)",
      "(2x+3)e^(2x+3)",
      "2e^(2x + 3)",
      "e^(2x + 3)"
    ],
    "answer": 2,
    "okMsg": "겉미분 e^u × 속미분 2 = 2e^(2x+3)입니다.",
    "explanationHtml": "겉미분 e^u × 속미분 2 = 2e^(2x+3)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "함수 <code>f(x) = 9x² + (-7)x + 3</code>의 <code>x = 10</code>에서의 미분계수 <code>f'(10)</code>는?",
    "choices": [
      "83",
      "180",
      "182",
      "173"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 18x + (-7) → f'(10) = 173입니다.",
    "explanationHtml": "f'(x) = 18x + (-7) → f'(10) = 173입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>f(x) = (2x + 1)<sup>4</sup></code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "2",
      "8",
      "4",
      "16"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 4(2x+1)^3 · 2이므로 f'(0) = 8입니다.",
    "explanationHtml": "f'(x) = 4(2x+1)^3 · 2이므로 f'(0) = 8입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>f(x) = (5x + 1)<sup>5</sup></code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "3125",
      "5",
      "25",
      "20"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 5(5x+1)^4 · 5이므로 f'(0) = 25입니다.",
    "explanationHtml": "f'(x) = 5(5x+1)^4 · 5이므로 f'(0) = 25입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>f(x) = (2x + 1)<sup>3</sup></code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "2",
      "6",
      "3",
      "8"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 3(2x+1)^2 · 2이므로 f'(0) = 6입니다.",
    "explanationHtml": "f'(x) = 3(2x+1)^2 · 2이므로 f'(0) = 6입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>f(x) = (4x + 1)<sup>3</sup></code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "64",
      "12",
      "4",
      "3"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 3(4x+1)^2 · 4이므로 f'(0) = 12입니다.",
    "explanationHtml": "f'(x) = 3(4x+1)^2 · 4이므로 f'(0) = 12입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>f(x) = (4x + 1)<sup>5</sup></code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "20",
      "4",
      "1024",
      "5"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 5(4x+1)^4 · 4이므로 f'(0) = 20입니다.",
    "explanationHtml": "f'(x) = 5(4x+1)^4 · 4이므로 f'(0) = 20입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>f(x) = 2x<sup>3</sup></code>의 도함수에 <code>x = 1</code>을 대입한 <code>f'(1)</code>는?",
    "choices": [
      "2",
      "8",
      "7",
      "6"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 6x^2 → f'(1) = 6입니다.",
    "explanationHtml": "f'(x) = 6x^2 → f'(1) = 6입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>f(x) = (4x + 1)<sup>4</sup></code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "4",
      "16",
      "12",
      "256"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 4(4x+1)^3 · 4이므로 f'(0) = 16입니다.",
    "explanationHtml": "f'(x) = 4(4x+1)^3 · 4이므로 f'(0) = 16입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>f(x) = 1x<sup>3</sup></code>의 도함수에 <code>x = 2</code>을 대입한 <code>f'(2)</code>는?",
    "choices": [
      "8",
      "12",
      "13",
      "24"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 3x^2 → f'(2) = 12입니다.",
    "explanationHtml": "f'(x) = 3x^2 → f'(2) = 12입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<code>f(x) = (3x + 1)<sup>4</sup></code>일 때 <code>f'(0)</code>의 값은?",
    "choices": [
      "3",
      "4",
      "12",
      "81"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 4(3x+1)^3 · 3이므로 f'(0) = 12입니다.",
    "explanationHtml": "f'(x) = 4(3x+1)^3 · 3이므로 f'(0) = 12입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "<code>f(x) = ln(x² + 5)</code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "2",
      "1/3",
      "1/6",
      "2/5"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 2x/(x²+5)이므로 f'(1) = 1/3입니다.",
    "explanationHtml": "f'(x) = 2x/(x²+5)이므로 f'(1) = 1/3입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "<code>f(x) = ln(x² + 4)</code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "2",
      "1/5",
      "2/5",
      "1/2"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 2x/(x²+4)이므로 f'(1) = 2/5입니다.",
    "explanationHtml": "f'(x) = 2x/(x²+4)이므로 f'(1) = 2/5입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "합성함수 <code>f(x) = (2x + 5)²</code>의 미분계수 <code>f'(1)</code>는?",
    "choices": [
      "28",
      "30",
      "14",
      "29"
    ],
    "answer": 0,
    "okMsg": "연쇄법칙 2(2x+5)·2에 x=1 대입 → 28입니다.",
    "explanationHtml": "연쇄법칙 2(2x+5)·2에 x=1 대입 → 28입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "<code>f(x) = ln(x² + 3)</code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "1/4",
      "2/3",
      "1/2",
      "2"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 2x/(x²+3)이므로 f'(1) = 1/2입니다.",
    "explanationHtml": "f'(x) = 2x/(x²+3)이므로 f'(1) = 1/2입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "<code>f(x) = ln(x² + 2)</code>일 때 <code>f'(1)</code>의 값은?",
    "choices": [
      "1/3",
      "2/3",
      "2",
      "1"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 2x/(x²+2)이므로 f'(1) = 2/3입니다.",
    "explanationHtml": "f'(x) = 2x/(x²+2)이므로 f'(1) = 2/3입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "합성함수 <code>f(x) = (6x + 2)²</code>의 미분계수 <code>f'(2)</code>는?",
    "choices": [
      "168",
      "174",
      "84",
      "28"
    ],
    "answer": 0,
    "okMsg": "연쇄법칙 2(6x+2)·6에 x=2 대입 → 168입니다.",
    "explanationHtml": "연쇄법칙 2(6x+2)·6에 x=2 대입 → 168입니다."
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
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>4x² + 5y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-4/5",
      "-(4x)/(5y)",
      "-(5y)/(4x)",
      "(4x)/(5y)"
    ],
    "answer": 1,
    "okMsg": "24x + 25y(dy/dx) = 0이므로 dy/dx = -(4x)/(5y)입니다.",
    "explanationHtml": "24x + 25y(dy/dx) = 0이므로 dy/dx = -(4x)/(5y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>4x² + 2y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-(2y)/(4x)",
      "-(4x)/(2y)",
      "-4/2",
      "(4x)/(2y)"
    ],
    "answer": 1,
    "okMsg": "24x + 22y(dy/dx) = 0이므로 dy/dx = -(4x)/(2y)입니다.",
    "explanationHtml": "24x + 22y(dy/dx) = 0이므로 dy/dx = -(4x)/(2y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>2x² + 3y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-(2x)/(3y)",
      "-2/3",
      "-(3y)/(2x)",
      "(2x)/(3y)"
    ],
    "answer": 0,
    "okMsg": "22x + 23y(dy/dx) = 0이므로 dy/dx = -(2x)/(3y)입니다.",
    "explanationHtml": "22x + 23y(dy/dx) = 0이므로 dy/dx = -(2x)/(3y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>5x² + 5y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-(5y)/(5x)",
      "-(5x)/(5y)",
      "-5/5",
      "(5x)/(5y)"
    ],
    "answer": 1,
    "okMsg": "25x + 25y(dy/dx) = 0이므로 dy/dx = -(5x)/(5y)입니다.",
    "explanationHtml": "25x + 25y(dy/dx) = 0이므로 dy/dx = -(5x)/(5y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>5x² + 1y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-(1y)/(5x)",
      "(5x)/(1y)",
      "-(5x)/(1y)",
      "-5/1"
    ],
    "answer": 2,
    "okMsg": "25x + 21y(dy/dx) = 0이므로 dy/dx = -(5x)/(1y)입니다.",
    "explanationHtml": "25x + 21y(dy/dx) = 0이므로 dy/dx = -(5x)/(1y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>3x² + 5y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-3/5",
      "-(5y)/(3x)",
      "-(3x)/(5y)",
      "(3x)/(5y)"
    ],
    "answer": 2,
    "okMsg": "23x + 25y(dy/dx) = 0이므로 dy/dx = -(3x)/(5y)입니다.",
    "explanationHtml": "23x + 25y(dy/dx) = 0이므로 dy/dx = -(3x)/(5y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>1x² + 4y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-1/4",
      "-(4y)/(1x)",
      "-(1x)/(4y)",
      "(1x)/(4y)"
    ],
    "answer": 2,
    "okMsg": "21x + 24y(dy/dx) = 0이므로 dy/dx = -(1x)/(4y)입니다.",
    "explanationHtml": "21x + 24y(dy/dx) = 0이므로 dy/dx = -(1x)/(4y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>5x² + 2y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-(5x)/(2y)",
      "-5/2",
      "(5x)/(2y)",
      "-(2y)/(5x)"
    ],
    "answer": 0,
    "okMsg": "25x + 22y(dy/dx) = 0이므로 dy/dx = -(5x)/(2y)입니다.",
    "explanationHtml": "25x + 22y(dy/dx) = 0이므로 dy/dx = -(5x)/(2y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "함수 <code>f(x) = 8x² + (-10)x + 3</code>의 <code>x = 6</code>에서의 미분계수 <code>f'(6)</code>는?",
    "choices": [
      "86",
      "96",
      "38",
      "94"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 16x + (-10) → f'(6) = 86입니다.",
    "explanationHtml": "f'(x) = 16x + (-10) → f'(6) = 86입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>2x² + 1y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-(1y)/(2x)",
      "(2x)/(1y)",
      "-(2x)/(1y)",
      "-2/1"
    ],
    "answer": 2,
    "okMsg": "22x + 21y(dy/dx) = 0이므로 dy/dx = -(2x)/(1y)입니다.",
    "explanationHtml": "22x + 21y(dy/dx) = 0이므로 dy/dx = -(2x)/(1y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "함수 <code>f(x) = 12x² + (12)x + 3</code>의 <code>x = 2</code>에서의 미분계수 <code>f'(2)</code>는?",
    "choices": [
      "36",
      "48",
      "60",
      "72"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 24x + (12) → f'(2) = 60입니다.",
    "explanationHtml": "f'(x) = 24x + (12) → f'(2) = 60입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "함수 <code>f(x) = 5x² + (-12)x + 3</code>의 <code>x = 8</code>에서의 미분계수 <code>f'(8)</code>는?",
    "choices": [
      "28",
      "68",
      "80",
      "73"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 10x + (-12) → f'(8) = 68입니다.",
    "explanationHtml": "f'(x) = 10x + (-12) → f'(8) = 68입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>2x² + 4y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-(2x)/(4y)",
      "-2/4",
      "(2x)/(4y)",
      "-(4y)/(2x)"
    ],
    "answer": 0,
    "okMsg": "22x + 24y(dy/dx) = 0이므로 dy/dx = -(2x)/(4y)입니다.",
    "explanationHtml": "22x + 24y(dy/dx) = 0이므로 dy/dx = -(2x)/(4y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "음함수 <code>1x² + 1y² = 10</code>에서 <code>dy/dx</code>는?",
    "choices": [
      "-(1y)/(1x)",
      "(1x)/(1y)",
      "-(1x)/(1y)",
      "-1/1"
    ],
    "answer": 2,
    "okMsg": "21x + 21y(dy/dx) = 0이므로 dy/dx = -(1x)/(1y)입니다.",
    "explanationHtml": "21x + 21y(dy/dx) = 0이므로 dy/dx = -(1x)/(1y)입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "함수 <code>f(x) = 2x² + (4)x + 3</code>의 <code>x = 8</code>에서의 미분계수 <code>f'(8)</code>는?",
    "choices": [
      "38",
      "20",
      "32",
      "36"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 4x + (4) → f'(8) = 36입니다.",
    "explanationHtml": "f'(x) = 4x + (4) → f'(8) = 36입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "원 <code>x² + y² = 5</code> 위의 점 <code>(2, 1)</code>에서 접선의 기울기 <code>dy/dx</code>는?",
    "choices": [
      "1/2",
      "-2",
      "-1/2",
      "2"
    ],
    "answer": 1,
    "okMsg": "2x + 2y(dy/dx) = 0이므로 dy/dx = -2/1 = -2입니다.",
    "explanationHtml": "2x + 2y(dy/dx) = 0이므로 dy/dx = -2/1 = -2입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "원 <code>x² + y² = 13</code> 위의 점 <code>(3, 2)</code>에서 접선의 기울기 <code>dy/dx</code>는?",
    "choices": [
      "2/3",
      "3/2",
      "-3/2",
      "-2/3"
    ],
    "answer": 2,
    "okMsg": "2x + 2y(dy/dx) = 0이므로 dy/dx = -3/2 = -3/2입니다.",
    "explanationHtml": "2x + 2y(dy/dx) = 0이므로 dy/dx = -3/2 = -3/2입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "원 <code>x² + y² = 8</code> 위의 점 <code>(2, 2)</code>에서 접선의 기울기 <code>dy/dx</code>는?",
    "choices": [
      "-1",
      "1",
      "0",
      "-2"
    ],
    "answer": 0,
    "okMsg": "2x + 2y(dy/dx) = 0이므로 dy/dx = -2/2 = -1입니다.",
    "explanationHtml": "2x + 2y(dy/dx) = 0이므로 dy/dx = -2/2 = -1입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "원 <code>x² + y² = 17</code> 위의 점 <code>(4, 1)</code>에서 접선의 기울기 <code>dy/dx</code>는?",
    "choices": [
      "-1/4",
      "-4",
      "1/4",
      "4"
    ],
    "answer": 1,
    "okMsg": "2x + 2y(dy/dx) = 0이므로 dy/dx = -4/1 = -4입니다.",
    "explanationHtml": "2x + 2y(dy/dx) = 0이므로 dy/dx = -4/1 = -4입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "<code>f(x) = 7x<sup>3</sup></code>의 도함수에 <code>x = 1</code>을 대입한 <code>f'(1)</code>는?",
    "choices": [
      "28",
      "7",
      "22",
      "21"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 21x^2 → f'(1) = 21입니다.",
    "explanationHtml": "f'(x) = 21x^2 → f'(1) = 21입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "원 <code>x² + y² = 20</code> 위의 점 <code>(4, 2)</code>에서 접선의 기울기 <code>dy/dx</code>는?",
    "choices": [
      "-1/2",
      "1/2",
      "-2",
      "2"
    ],
    "answer": 2,
    "okMsg": "2x + 2y(dy/dx) = 0이므로 dy/dx = -4/2 = -2입니다.",
    "explanationHtml": "2x + 2y(dy/dx) = 0이므로 dy/dx = -4/2 = -2입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "원 <code>x² + y² = 25</code> 위의 점 <code>(4, 3)</code>에서 접선의 기울기 <code>dy/dx</code>는?",
    "choices": [
      "-3/4",
      "3/4",
      "4/3",
      "-4/3"
    ],
    "answer": 3,
    "okMsg": "2x + 2y(dy/dx) = 0이므로 dy/dx = -4/3 = -4/3입니다.",
    "explanationHtml": "2x + 2y(dy/dx) = 0이므로 dy/dx = -4/3 = -4/3입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "원 <code>x² + y² = 18</code> 위의 점 <code>(3, 3)</code>에서 접선의 기울기 <code>dy/dx</code>는?",
    "choices": [
      "-1",
      "0",
      "-2",
      "1"
    ],
    "answer": 0,
    "okMsg": "2x + 2y(dy/dx) = 0이므로 dy/dx = -3/3 = -1입니다.",
    "explanationHtml": "2x + 2y(dy/dx) = 0이므로 dy/dx = -3/3 = -1입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "원 <code>x² + y² = 10</code> 위의 점 <code>(3, 1)</code>에서 접선의 기울기 <code>dy/dx</code>는?",
    "choices": [
      "-3",
      "-1/3",
      "1/3",
      "3"
    ],
    "answer": 0,
    "okMsg": "2x + 2y(dy/dx) = 0이므로 dy/dx = -3/1 = -3입니다.",
    "explanationHtml": "2x + 2y(dy/dx) = 0이므로 dy/dx = -3/1 = -3입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "로그 미분법을 이용해 <code>y = x<sup>2x</sup></code>의 <code>x = 1</code>에서의 미분계수 <code>y'(1)</code>을 구하면?",
    "choices": [
      "0",
      "2",
      "1",
      "3"
    ],
    "answer": 1,
    "okMsg": "ln y = 2x ln x를 미분하면 y'/y = 2(ln x + 1), x=1에서 y=1이므로 y'(1) = 2입니다.",
    "explanationHtml": "ln y = 2x ln x를 미분하면 y'/y = 2(ln x + 1), x=1에서 y=1이므로 y'(1) = 2입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "로그 미분법을 이용해 <code>y = x<sup>5x</sup></code>의 <code>x = 1</code>에서의 미분계수 <code>y'(1)</code>을 구하면?",
    "choices": [
      "0",
      "5",
      "1",
      "6"
    ],
    "answer": 1,
    "okMsg": "ln y = 5x ln x를 미분하면 y'/y = 5(ln x + 1), x=1에서 y=1이므로 y'(1) = 5입니다.",
    "explanationHtml": "ln y = 5x ln x를 미분하면 y'/y = 5(ln x + 1), x=1에서 y=1이므로 y'(1) = 5입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "로그 미분법을 이용해 <code>y = x<sup>4x</sup></code>의 <code>x = 1</code>에서의 미분계수 <code>y'(1)</code>을 구하면?",
    "choices": [
      "0",
      "1",
      "5",
      "4"
    ],
    "answer": 3,
    "okMsg": "ln y = 4x ln x를 미분하면 y'/y = 4(ln x + 1), x=1에서 y=1이므로 y'(1) = 4입니다.",
    "explanationHtml": "ln y = 4x ln x를 미분하면 y'/y = 4(ln x + 1), x=1에서 y=1이므로 y'(1) = 4입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "로그 미분법을 이용해 <code>y = x<sup>3x</sup></code>의 <code>x = 1</code>에서의 미분계수 <code>y'(1)</code>을 구하면?",
    "choices": [
      "3",
      "4",
      "0",
      "1"
    ],
    "answer": 0,
    "okMsg": "ln y = 3x ln x를 미분하면 y'/y = 3(ln x + 1), x=1에서 y=1이므로 y'(1) = 3입니다.",
    "explanationHtml": "ln y = 3x ln x를 미분하면 y'/y = 3(ln x + 1), x=1에서 y=1이므로 y'(1) = 3입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "합성함수 <code>f(x) = (8x + 7)²</code>의 미분계수 <code>f'(6)</code>는?",
    "choices": [
      "110",
      "440",
      "880",
      "888"
    ],
    "answer": 2,
    "okMsg": "연쇄법칙 2(8x+7)·8에 x=6 대입 → 880입니다.",
    "explanationHtml": "연쇄법칙 2(8x+7)·8에 x=6 대입 → 880입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "합성함수 <code>f(x) = (6x + 8)²</code>의 미분계수 <code>f'(5)</code>는?",
    "choices": [
      "462",
      "456",
      "76",
      "228"
    ],
    "answer": 1,
    "okMsg": "연쇄법칙 2(6x+8)·6에 x=5 대입 → 456입니다.",
    "explanationHtml": "연쇄법칙 2(6x+8)·6에 x=5 대입 → 456입니다."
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
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 2x<sup>1</sup> dx</code>의 값은?",
    "choices": [
      "11",
      "9",
      "12",
      "6"
    ],
    "answer": 1,
    "okMsg": "[1x^2]_0^3 = 9입니다.",
    "explanationHtml": "[1x^2]_0^3 = 9입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2</sup> 12x<sup>2</sup> dx</code>의 값은?",
    "choices": [
      "32",
      "16",
      "48",
      "34"
    ],
    "answer": 0,
    "okMsg": "[4x^3]_0^2 = 32입니다.",
    "explanationHtml": "[4x^3]_0^2 = 32입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 15x<sup>4</sup> dx</code>의 값은?",
    "choices": [
      "732",
      "1215",
      "729",
      "731"
    ],
    "answer": 2,
    "okMsg": "[3x^5]_0^3 = 729입니다.",
    "explanationHtml": "[3x^5]_0^3 = 729입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 16x<sup>3</sup> dx</code>의 값은?",
    "choices": [
      "324",
      "162",
      "327",
      "432"
    ],
    "answer": 0,
    "okMsg": "[4x^4]_0^3 = 324입니다.",
    "explanationHtml": "[4x^4]_0^3 = 324입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 12x<sup>3</sup> dx</code>의 값은?",
    "choices": [
      "12",
      "5",
      "3",
      "4"
    ],
    "answer": 2,
    "okMsg": "[3x^4]_0^1 = 3입니다.",
    "explanationHtml": "[3x^4]_0^1 = 3입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 3x<sup>2</sup> dx</code>의 값은?",
    "choices": [
      "3",
      "1",
      "2",
      "0"
    ],
    "answer": 1,
    "okMsg": "[1x^3]_0^1 = 1입니다.",
    "explanationHtml": "[1x^3]_0^1 = 1입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 5x<sup>4</sup> dx</code>의 값은?",
    "choices": [
      "245",
      "405",
      "243",
      "246"
    ],
    "answer": 2,
    "okMsg": "[1x^5]_0^3 = 243입니다.",
    "explanationHtml": "[1x^5]_0^3 = 243입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>4</sup> 9x² dx</code>의 값은?",
    "choices": [
      "144",
      "192",
      "201",
      "48"
    ],
    "answer": 1,
    "okMsg": "[3x³]₀^4 = 192입니다.",
    "explanationHtml": "[3x³]₀^4 = 192입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 6x<sup>1</sup> dx</code>의 값은?",
    "choices": [
      "5",
      "4",
      "6",
      "3"
    ],
    "answer": 3,
    "okMsg": "[3x^2]_0^1 = 3입니다.",
    "explanationHtml": "[3x^2]_0^1 = 3입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>8</sup> 21x² dx</code>의 값은?",
    "choices": [
      "1344",
      "448",
      "3605",
      "3584"
    ],
    "answer": 3,
    "okMsg": "[7x³]₀^8 = 3584입니다.",
    "explanationHtml": "[7x³]₀^8 = 3584입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2</sup> 15x<sup>4</sup> dx</code>의 값은?",
    "choices": [
      "48",
      "96",
      "98",
      "240"
    ],
    "answer": 1,
    "okMsg": "[3x^5]_0^2 = 96입니다.",
    "explanationHtml": "[3x^5]_0^2 = 96입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>6</sup> 6x² dx</code>의 값은?",
    "choices": [
      "438",
      "72",
      "216",
      "432"
    ],
    "answer": 3,
    "okMsg": "[2x³]₀^6 = 432입니다.",
    "explanationHtml": "[2x³]₀^6 = 432입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 4x<sup>3</sup> dx</code>의 값은?",
    "choices": [
      "83",
      "84",
      "81",
      "108"
    ],
    "answer": 2,
    "okMsg": "[1x^4]_0^3 = 81입니다.",
    "explanationHtml": "[1x^4]_0^3 = 81입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 12x<sup>3</sup> dx</code>의 값은?",
    "choices": [
      "324",
      "245",
      "243",
      "246"
    ],
    "answer": 2,
    "okMsg": "[3x^4]_0^3 = 243입니다.",
    "explanationHtml": "[3x^4]_0^3 = 243입니다."
  },
  {
    "source": "EP.31 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 20x<sup>4</sup> dx</code>의 값은?",
    "choices": [
      "975",
      "972",
      "486",
      "1620"
    ],
    "answer": 1,
    "okMsg": "[4x^5]_0^3 = 972입니다.",
    "explanationHtml": "[4x^5]_0^3 = 972입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>1</sub><sup>3</sup> 2x dx</code>의 값은?",
    "choices": [
      "4",
      "10",
      "9",
      "8"
    ],
    "answer": 3,
    "okMsg": "[x²]_1^3 = 9 - 1 = 8입니다.",
    "explanationHtml": "[x²]_1^3 = 9 - 1 = 8입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>2</sub><sup>4</sup> 2x dx</code>의 값은?",
    "choices": [
      "13",
      "12",
      "4",
      "20"
    ],
    "answer": 1,
    "okMsg": "[x²]_2^4 = 16 - 4 = 12입니다.",
    "explanationHtml": "[x²]_2^4 = 16 - 4 = 12입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>1</sub><sup>4</sup> 2x dx</code>의 값은?",
    "choices": [
      "15",
      "6",
      "17",
      "16"
    ],
    "answer": 0,
    "okMsg": "[x²]_1^4 = 16 - 1 = 15입니다.",
    "explanationHtml": "[x²]_1^4 = 16 - 1 = 15입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2</sup> 6x² dx</code>의 값은?",
    "choices": [
      "22",
      "24",
      "8",
      "16"
    ],
    "answer": 3,
    "okMsg": "[2x³]₀^2 = 16입니다.",
    "explanationHtml": "[2x³]₀^2 = 16입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>3</sub><sup>4</sup> 2x dx</code>의 값은?",
    "choices": [
      "25",
      "2",
      "7",
      "8"
    ],
    "answer": 2,
    "okMsg": "[x²]_3^4 = 16 - 9 = 7입니다.",
    "explanationHtml": "[x²]_3^4 = 16 - 9 = 7입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>8</sup> 24x² dx</code>의 값은?",
    "choices": [
      "512",
      "4096",
      "4120",
      "1536"
    ],
    "answer": 1,
    "okMsg": "[8x³]₀^8 = 4096입니다.",
    "explanationHtml": "[8x³]₀^8 = 4096입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>3</sub><sup>5</sup> 2x dx</code>의 값은?",
    "choices": [
      "34",
      "16",
      "4",
      "17"
    ],
    "answer": 1,
    "okMsg": "[x²]_3^5 = 25 - 9 = 16입니다.",
    "explanationHtml": "[x²]_3^5 = 25 - 9 = 16입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>5</sup> 12x² dx</code>의 값은?",
    "choices": [
      "500",
      "100",
      "512",
      "300"
    ],
    "answer": 0,
    "okMsg": "[4x³]₀^5 = 500입니다.",
    "explanationHtml": "[4x³]₀^5 = 500입니다."
  },
  {
    "source": "EP.31 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 21x² dx</code>의 값은?",
    "choices": [
      "8",
      "21",
      "7",
      "28"
    ],
    "answer": 2,
    "okMsg": "[7x³]₀^1 = 7입니다.",
    "explanationHtml": "[7x³]₀^1 = 7입니다."
  },
  {
    "source": "EP.31 상",
    "stemHtml": "<code>∫<sub>0</sub><sup>1</sup> (3x² + 12x) dx</code>의 값은?",
    "choices": [
      "15",
      "6",
      "9",
      "7"
    ],
    "answer": 3,
    "okMsg": "[x³ + 6x²]_0^1 = 1 + 6 = 7입니다.",
    "explanationHtml": "[x³ + 6x²]_0^1 = 1 + 6 = 7입니다."
  },
  {
    "source": "EP.31 상",
    "stemHtml": "<code>∫<sub>0</sub><sup>1</sup> (3x² + 8x) dx</code>의 값은?",
    "choices": [
      "7",
      "4",
      "5",
      "11"
    ],
    "answer": 2,
    "okMsg": "[x³ + 4x²]_0^1 = 1 + 4 = 5입니다.",
    "explanationHtml": "[x³ + 4x²]_0^1 = 1 + 4 = 5입니다."
  },
  {
    "source": "EP.31 상",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 30x² dx</code>의 값은?",
    "choices": [
      "40",
      "30",
      "10",
      "11"
    ],
    "answer": 2,
    "okMsg": "[10x³]₀^1 = 10입니다.",
    "explanationHtml": "[10x³]₀^1 = 10입니다."
  },
  {
    "source": "EP.31 상",
    "stemHtml": "<code>∫<sub>0</sub><sup>1</sup> (3x² + 10x) dx</code>의 값은?",
    "choices": [
      "6",
      "5",
      "8",
      "13"
    ],
    "answer": 0,
    "okMsg": "[x³ + 5x²]_0^1 = 1 + 5 = 6입니다.",
    "explanationHtml": "[x³ + 5x²]_0^1 = 1 + 5 = 6입니다."
  },
  {
    "source": "EP.31 상",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2</sup> 9x² dx</code>의 값은?",
    "choices": [
      "33",
      "12",
      "36",
      "24"
    ],
    "answer": 3,
    "okMsg": "[3x³]₀^2 = 24입니다.",
    "explanationHtml": "[3x³]₀^2 = 24입니다."
  },
  {
    "source": "EP.31 상",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 27x² dx</code>의 값은?",
    "choices": [
      "27",
      "36",
      "10",
      "9"
    ],
    "answer": 3,
    "okMsg": "[9x³]₀^1 = 9입니다.",
    "explanationHtml": "[9x³]₀^1 = 9입니다."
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
    "source": "EP.32 하",
    "stemHtml": "치환적분으로 <code>∫<sub>0</sub><sup>1</sup> 4e<sup>4x</sup> dx</code>를 계산하면?",
    "choices": [
      "4(e^4 - 1)",
      "(e^4 - 1)/4",
      "e^4",
      "e^4 - 1"
    ],
    "answer": 3,
    "okMsg": "t = 4x로 치환하면 [e^t]_0^4 = e^4 - 1입니다.",
    "explanationHtml": "t = 4x로 치환하면 [e^t]_0^4 = e^4 - 1입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>8</sup> 24x² dx</code>의 값은?",
    "choices": [
      "512",
      "4120",
      "1536",
      "4096"
    ],
    "answer": 3,
    "okMsg": "[8x³]₀^8 = 4096입니다.",
    "explanationHtml": "[8x³]₀^8 = 4096입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 3x² dx</code>의 값은?",
    "choices": [
      "3",
      "4",
      "2",
      "1"
    ],
    "answer": 3,
    "okMsg": "[1x³]₀^1 = 1입니다.",
    "explanationHtml": "[1x³]₀^1 = 1입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "치환적분으로 <code>∫<sub>0</sub><sup>1</sup> 3e<sup>3x</sup> dx</code>를 계산하면?",
    "choices": [
      "(e^3 - 1)/3",
      "3(e^3 - 1)",
      "e^3 - 1",
      "e^3"
    ],
    "answer": 2,
    "okMsg": "t = 3x로 치환하면 [e^t]_0^3 = e^3 - 1입니다.",
    "explanationHtml": "t = 3x로 치환하면 [e^t]_0^3 = e^3 - 1입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>5</sup> 18x² dx</code>의 값은?",
    "choices": [
      "750",
      "450",
      "150",
      "768"
    ],
    "answer": 0,
    "okMsg": "[6x³]₀^5 = 750입니다.",
    "explanationHtml": "[6x³]₀^5 = 750입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "치환적분으로 <code>∫<sub>0</sub><sup>1</sup> 6e<sup>6x</sup> dx</code>를 계산하면?",
    "choices": [
      "6(e^6 - 1)",
      "(e^6 - 1)/6",
      "e^6",
      "e^6 - 1"
    ],
    "answer": 3,
    "okMsg": "t = 6x로 치환하면 [e^t]_0^6 = e^6 - 1입니다.",
    "explanationHtml": "t = 6x로 치환하면 [e^t]_0^6 = e^6 - 1입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "치환적분으로 <code>∫<sub>0</sub><sup>1</sup> 5e<sup>5x</sup> dx</code>를 계산하면?",
    "choices": [
      "e^5",
      "(e^5 - 1)/5",
      "5(e^5 - 1)",
      "e^5 - 1"
    ],
    "answer": 3,
    "okMsg": "t = 5x로 치환하면 [e^t]_0^5 = e^5 - 1입니다.",
    "explanationHtml": "t = 5x로 치환하면 [e^t]_0^5 = e^5 - 1입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 21x² dx</code>의 값은?",
    "choices": [
      "21",
      "8",
      "7",
      "28"
    ],
    "answer": 2,
    "okMsg": "[7x³]₀^1 = 7입니다.",
    "explanationHtml": "[7x³]₀^1 = 7입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 15x² dx</code>의 값은?",
    "choices": [
      "136",
      "135",
      "150",
      "45"
    ],
    "answer": 1,
    "okMsg": "[5x³]₀^3 = 135입니다.",
    "explanationHtml": "[5x³]₀^3 = 135입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>7</sup> 3x² dx</code>의 값은?",
    "choices": [
      "346",
      "147",
      "343",
      "49"
    ],
    "answer": 2,
    "okMsg": "[1x³]₀^7 = 343입니다.",
    "explanationHtml": "[1x³]₀^7 = 343입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>4</sup> 24x² dx</code>의 값은?",
    "choices": [
      "512",
      "128",
      "536",
      "384"
    ],
    "answer": 0,
    "okMsg": "[8x³]₀^4 = 512입니다.",
    "explanationHtml": "[8x³]₀^4 = 512입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "치환적분으로 <code>∫<sub>0</sub><sup>1</sup> 2e<sup>2x</sup> dx</code>를 계산하면?",
    "choices": [
      "(e^2 - 1)/2",
      "2(e^2 - 1)",
      "e^2",
      "e^2 - 1"
    ],
    "answer": 3,
    "okMsg": "t = 2x로 치환하면 [e^t]_0^2 = e^2 - 1입니다.",
    "explanationHtml": "t = 2x로 치환하면 [e^t]_0^2 = e^2 - 1입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>7</sup> 6x² dx</code>의 값은?",
    "choices": [
      "686",
      "294",
      "692",
      "98"
    ],
    "answer": 0,
    "okMsg": "[2x³]₀^7 = 686입니다.",
    "explanationHtml": "[2x³]₀^7 = 686입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>8</sup> 9x² dx</code>의 값은?",
    "choices": [
      "576",
      "1536",
      "192",
      "1545"
    ],
    "answer": 1,
    "okMsg": "[3x³]₀^8 = 1536입니다.",
    "explanationHtml": "[3x³]₀^8 = 1536입니다."
  },
  {
    "source": "EP.32 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 18x² dx</code>의 값은?",
    "choices": [
      "163",
      "54",
      "162",
      "180"
    ],
    "answer": 2,
    "okMsg": "[6x³]₀^3 = 162입니다.",
    "explanationHtml": "[6x³]₀^3 = 162입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "<code>t = x² + 1</code> 치환으로 <code>∫<sub>0</sub><sup>1</sup> 2x(x² + 1)<sup>2</sup> dx</code>를 구하면?",
    "choices": [
      "7",
      "8/3",
      "7/3",
      "1"
    ],
    "answer": 2,
    "okMsg": "∫_1^2 t^2 dt = (2^3 - 1)/3 = 7/3입니다.",
    "explanationHtml": "∫_1^2 t^2 dt = (2^3 - 1)/3 = 7/3입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>4</sup> 21x² dx</code>의 값은?",
    "choices": [
      "448",
      "336",
      "469",
      "112"
    ],
    "answer": 0,
    "okMsg": "[7x³]₀^4 = 448입니다.",
    "explanationHtml": "[7x³]₀^4 = 448입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "<code>t = x² + 1</code> 치환으로 <code>∫<sub>0</sub><sup>1</sup> 2x(x² + 1)<sup>1</sup> dx</code>를 구하면?",
    "choices": [
      "1/2",
      "3",
      "3/2",
      "2"
    ],
    "answer": 2,
    "okMsg": "∫_1^2 t^1 dt = (2^2 - 1)/2 = 3/2입니다.",
    "explanationHtml": "∫_1^2 t^1 dt = (2^2 - 1)/2 = 3/2입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "<code>t = x² + 1</code> 치환으로 <code>∫<sub>0</sub><sup>1</sup> 2x(x² + 1)<sup>4</sup> dx</code>를 구하면?",
    "choices": [
      "3",
      "31",
      "32/5",
      "31/5"
    ],
    "answer": 3,
    "okMsg": "∫_1^2 t^4 dt = (2^5 - 1)/5 = 31/5입니다.",
    "explanationHtml": "∫_1^2 t^4 dt = (2^5 - 1)/5 = 31/5입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 9x² dx</code>의 값은?",
    "choices": [
      "3",
      "9",
      "4",
      "12"
    ],
    "answer": 0,
    "okMsg": "[3x³]₀^1 = 3입니다.",
    "explanationHtml": "[3x³]₀^1 = 3입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 12x² dx</code>의 값은?",
    "choices": [
      "5",
      "4",
      "12",
      "16"
    ],
    "answer": 1,
    "okMsg": "[4x³]₀^1 = 4입니다.",
    "explanationHtml": "[4x³]₀^1 = 4입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "<code>t = x² + 1</code> 치환으로 <code>∫<sub>0</sub><sup>1</sup> 2x(x² + 1)<sup>3</sup> dx</code>를 구하면?",
    "choices": [
      "4",
      "7/4",
      "15/4",
      "15"
    ],
    "answer": 2,
    "okMsg": "∫_1^2 t^3 dt = (2^4 - 1)/4 = 15/4입니다.",
    "explanationHtml": "∫_1^2 t^3 dt = (2^4 - 1)/4 = 15/4입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2</sup> 21x² dx</code>의 값은?",
    "choices": [
      "77",
      "84",
      "56",
      "28"
    ],
    "answer": 2,
    "okMsg": "[7x³]₀^2 = 56입니다.",
    "explanationHtml": "[7x³]₀^2 = 56입니다."
  },
  {
    "source": "EP.32 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 30x² dx</code>의 값은?",
    "choices": [
      "271",
      "300",
      "90",
      "270"
    ],
    "answer": 3,
    "okMsg": "[10x³]₀^3 = 270입니다.",
    "explanationHtml": "[10x³]₀^3 = 270입니다."
  },
  {
    "source": "EP.32 상",
    "stemHtml": "<code>t = ln x</code> 치환으로 <code>∫<sub>1</sub><sup>e</sup> (ln x)<sup>2</sup> / x dx</code>를 구하면?",
    "choices": [
      "1/2",
      "3",
      "1",
      "1/3"
    ],
    "answer": 3,
    "okMsg": "∫_0^1 t^2 dt = 1/3입니다.",
    "explanationHtml": "∫_0^1 t^2 dt = 1/3입니다."
  },
  {
    "source": "EP.32 상",
    "stemHtml": "<code>t = ln x</code> 치환으로 <code>∫<sub>1</sub><sup>e</sup> (ln x)<sup>3</sup> / x dx</code>를 구하면?",
    "choices": [
      "1",
      "1/4",
      "1/3",
      "4"
    ],
    "answer": 1,
    "okMsg": "∫_0^1 t^3 dt = 1/4입니다.",
    "explanationHtml": "∫_0^1 t^3 dt = 1/4입니다."
  },
  {
    "source": "EP.32 상",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>8</sup> 18x² dx</code>의 값은?",
    "choices": [
      "1152",
      "3072",
      "3090",
      "384"
    ],
    "answer": 1,
    "okMsg": "[6x³]₀^8 = 3072입니다.",
    "explanationHtml": "[6x³]₀^8 = 3072입니다."
  },
  {
    "source": "EP.32 상",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>6</sup> 21x² dx</code>의 값은?",
    "choices": [
      "756",
      "1512",
      "252",
      "1533"
    ],
    "answer": 1,
    "okMsg": "[7x³]₀^6 = 1512입니다.",
    "explanationHtml": "[7x³]₀^6 = 1512입니다."
  },
  {
    "source": "EP.32 상",
    "stemHtml": "<code>t = ln x</code> 치환으로 <code>∫<sub>1</sub><sup>e</sup> (ln x)<sup>1</sup> / x dx</code>를 구하면?",
    "choices": [
      "1/2",
      "1",
      "2",
      "1/2 (+1)"
    ],
    "answer": 0,
    "okMsg": "∫_0^1 t^1 dt = 1/2입니다.",
    "explanationHtml": "∫_0^1 t^1 dt = 1/2입니다."
  },
  {
    "source": "EP.32 상",
    "stemHtml": "<code>t = ln x</code> 치환으로 <code>∫<sub>1</sub><sup>e</sup> (ln x)<sup>4</sup> / x dx</code>를 구하면?",
    "choices": [
      "5",
      "1",
      "1/5",
      "1/4"
    ],
    "answer": 2,
    "okMsg": "∫_0^1 t^4 dt = 1/5입니다.",
    "explanationHtml": "∫_0^1 t^4 dt = 1/5입니다."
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
    "source": "EP.33 하",
    "stemHtml": "부분적분으로 <code>∫<sub>1</sub><sup>e</sup> 5 ln x dx</code>를 계산하면?",
    "choices": [
      "10",
      "5",
      "0",
      "5e"
    ],
    "answer": 1,
    "okMsg": "[x ln x - x]_1^e = 1이므로 5배하면 5입니다.",
    "explanationHtml": "[x ln x - x]_1^e = 1이므로 5배하면 5입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "부분적분으로 <code>∫<sub>1</sub><sup>e</sup> 1 ln x dx</code>를 계산하면?",
    "choices": [
      "1",
      "1e",
      "2",
      "0"
    ],
    "answer": 0,
    "okMsg": "[x ln x - x]_1^e = 1이므로 1배하면 1입니다.",
    "explanationHtml": "[x ln x - x]_1^e = 1이므로 1배하면 1입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "부분적분으로 <code>∫<sub>1</sub><sup>e</sup> 6 ln x dx</code>를 계산하면?",
    "choices": [
      "12",
      "6",
      "0",
      "6e"
    ],
    "answer": 1,
    "okMsg": "[x ln x - x]_1^e = 1이므로 6배하면 6입니다.",
    "explanationHtml": "[x ln x - x]_1^e = 1이므로 6배하면 6입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 6x² dx</code>의 값은?",
    "choices": [
      "6",
      "2",
      "8",
      "3"
    ],
    "answer": 1,
    "okMsg": "[2x³]₀^1 = 2입니다.",
    "explanationHtml": "[2x³]₀^1 = 2입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "부분적분으로 <code>∫<sub>1</sub><sup>e</sup> 3 ln x dx</code>를 계산하면?",
    "choices": [
      "0",
      "3e",
      "6",
      "3"
    ],
    "answer": 3,
    "okMsg": "[x ln x - x]_1^e = 1이므로 3배하면 3입니다.",
    "explanationHtml": "[x ln x - x]_1^e = 1이므로 3배하면 3입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>6</sup> 27x² dx</code>의 값은?",
    "choices": [
      "972",
      "1944",
      "324",
      "1971"
    ],
    "answer": 1,
    "okMsg": "[9x³]₀^6 = 1944입니다.",
    "explanationHtml": "[9x³]₀^6 = 1944입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>4</sup> 21x² dx</code>의 값은?",
    "choices": [
      "336",
      "112",
      "469",
      "448"
    ],
    "answer": 3,
    "okMsg": "[7x³]₀^4 = 448입니다.",
    "explanationHtml": "[7x³]₀^4 = 448입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>7</sup> 21x² dx</code>의 값은?",
    "choices": [
      "343",
      "2422",
      "1029",
      "2401"
    ],
    "answer": 3,
    "okMsg": "[7x³]₀^7 = 2401입니다.",
    "explanationHtml": "[7x³]₀^7 = 2401입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>7</sup> 12x² dx</code>의 값은?",
    "choices": [
      "588",
      "1384",
      "196",
      "1372"
    ],
    "answer": 3,
    "okMsg": "[4x³]₀^7 = 1372입니다.",
    "explanationHtml": "[4x³]₀^7 = 1372입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 12x² dx</code>의 값은?",
    "choices": [
      "5",
      "4",
      "12",
      "16"
    ],
    "answer": 1,
    "okMsg": "[4x³]₀^1 = 4입니다.",
    "explanationHtml": "[4x³]₀^1 = 4입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>5</sup> 27x² dx</code>의 값은?",
    "choices": [
      "225",
      "1152",
      "675",
      "1125"
    ],
    "answer": 3,
    "okMsg": "[9x³]₀^5 = 1125입니다.",
    "explanationHtml": "[9x³]₀^5 = 1125입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 30x² dx</code>의 값은?",
    "choices": [
      "40",
      "30",
      "10",
      "11"
    ],
    "answer": 2,
    "okMsg": "[10x³]₀^1 = 10입니다.",
    "explanationHtml": "[10x³]₀^1 = 10입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>1</sup> 15x² dx</code>의 값은?",
    "choices": [
      "5",
      "6",
      "20",
      "15"
    ],
    "answer": 0,
    "okMsg": "[5x³]₀^1 = 5입니다.",
    "explanationHtml": "[5x³]₀^1 = 5입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2</sup> 3x² dx</code>의 값은?",
    "choices": [
      "11",
      "8",
      "12",
      "4"
    ],
    "answer": 1,
    "okMsg": "[1x³]₀^2 = 8입니다.",
    "explanationHtml": "[1x³]₀^2 = 8입니다."
  },
  {
    "source": "EP.33 하",
    "stemHtml": "부분적분으로 <code>∫<sub>1</sub><sup>e</sup> 4 ln x dx</code>를 계산하면?",
    "choices": [
      "4e",
      "4",
      "0",
      "8"
    ],
    "answer": 1,
    "okMsg": "[x ln x - x]_1^e = 1이므로 4배하면 4입니다.",
    "explanationHtml": "[x ln x - x]_1^e = 1이므로 4배하면 4입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "부분적분으로 <code>∫<sub>0</sub><sup>1</sup> 1x e<sup>x</sup> dx</code>를 계산하면?",
    "choices": [
      "1e",
      "0",
      "1(e-1)",
      "1"
    ],
    "answer": 3,
    "okMsg": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 1배하면 1입니다.",
    "explanationHtml": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 1배하면 1입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "부분적분으로 <code>∫<sub>0</sub><sup>1</sup> 5x e<sup>x</sup> dx</code>를 계산하면?",
    "choices": [
      "5(e-1)",
      "5e",
      "0",
      "5"
    ],
    "answer": 3,
    "okMsg": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 5배하면 5입니다.",
    "explanationHtml": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 5배하면 5입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "부분적분으로 <code>∫<sub>0</sub><sup>1</sup> 2x e<sup>x</sup> dx</code>를 계산하면?",
    "choices": [
      "0",
      "2e",
      "2",
      "2(e-1)"
    ],
    "answer": 2,
    "okMsg": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 2배하면 2입니다.",
    "explanationHtml": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 2배하면 2입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "부분적분으로 <code>∫<sub>0</sub><sup>1</sup> 3x e<sup>x</sup> dx</code>를 계산하면?",
    "choices": [
      "3",
      "3e",
      "3(e-1)",
      "0"
    ],
    "answer": 0,
    "okMsg": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 3배하면 3입니다.",
    "explanationHtml": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 3배하면 3입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "부분적분으로 <code>∫<sub>0</sub><sup>1</sup> 4x e<sup>x</sup> dx</code>를 계산하면?",
    "choices": [
      "0",
      "4e",
      "4(e-1)",
      "4"
    ],
    "answer": 3,
    "okMsg": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 4배하면 4입니다.",
    "explanationHtml": "[(x-1)e^x]_0^1 = 0 - (-1) = 1이므로 4배하면 4입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>4</sup> 12x² dx</code>의 값은?",
    "choices": [
      "64",
      "192",
      "268",
      "256"
    ],
    "answer": 3,
    "okMsg": "[4x³]₀^4 = 256입니다.",
    "explanationHtml": "[4x³]₀^4 = 256입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>7</sup> 15x² dx</code>의 값은?",
    "choices": [
      "1730",
      "1715",
      "245",
      "735"
    ],
    "answer": 1,
    "okMsg": "[5x³]₀^7 = 1715입니다.",
    "explanationHtml": "[5x³]₀^7 = 1715입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>8</sup> 24x² dx</code>의 값은?",
    "choices": [
      "512",
      "4096",
      "4120",
      "1536"
    ],
    "answer": 1,
    "okMsg": "[8x³]₀^8 = 4096입니다.",
    "explanationHtml": "[8x³]₀^8 = 4096입니다."
  },
  {
    "source": "EP.33 중",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>2</sup> 24x² dx</code>의 값은?",
    "choices": [
      "32",
      "88",
      "96",
      "64"
    ],
    "answer": 3,
    "okMsg": "[8x³]₀^2 = 64입니다.",
    "explanationHtml": "[8x³]₀^2 = 64입니다."
  },
  {
    "source": "EP.33 상",
    "stemHtml": "부분적분으로 <code>∫<sub>0</sub><sup>π/2</sup> 6x cos x dx</code>를 계산하면?",
    "choices": [
      "6π/2",
      "6(π/2 + 1)",
      "6",
      "6(π/2 - 1)"
    ],
    "answer": 3,
    "okMsg": "[x sin x + cos x]_0^(π/2) = π/2 - 1이므로 6(π/2 - 1)입니다.",
    "explanationHtml": "[x sin x + cos x]_0^(π/2) = π/2 - 1이므로 6(π/2 - 1)입니다."
  },
  {
    "source": "EP.33 상",
    "stemHtml": "부분적분으로 <code>∫<sub>0</sub><sup>π/2</sup> 4x cos x dx</code>를 계산하면?",
    "choices": [
      "4π/2",
      "4",
      "4(π/2 + 1)",
      "4(π/2 - 1)"
    ],
    "answer": 3,
    "okMsg": "[x sin x + cos x]_0^(π/2) = π/2 - 1이므로 4(π/2 - 1)입니다.",
    "explanationHtml": "[x sin x + cos x]_0^(π/2) = π/2 - 1이므로 4(π/2 - 1)입니다."
  },
  {
    "source": "EP.33 상",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>3</sup> 30x² dx</code>의 값은?",
    "choices": [
      "90",
      "270",
      "271",
      "300"
    ],
    "answer": 1,
    "okMsg": "[10x³]₀^3 = 270입니다.",
    "explanationHtml": "[10x³]₀^3 = 270입니다."
  },
  {
    "source": "EP.33 상",
    "stemHtml": "부분적분으로 <code>∫<sub>0</sub><sup>π/2</sup> 5x cos x dx</code>를 계산하면?",
    "choices": [
      "5",
      "5(π/2 + 1)",
      "5π/2",
      "5(π/2 - 1)"
    ],
    "answer": 3,
    "okMsg": "[x sin x + cos x]_0^(π/2) = π/2 - 1이므로 5(π/2 - 1)입니다.",
    "explanationHtml": "[x sin x + cos x]_0^(π/2) = π/2 - 1이므로 5(π/2 - 1)입니다."
  },
  {
    "source": "EP.33 상",
    "stemHtml": "부분적분으로 <code>∫<sub>0</sub><sup>π/2</sup> 3x cos x dx</code>를 계산하면?",
    "choices": [
      "3π/2",
      "3(π/2 + 1)",
      "3(π/2 - 1)",
      "3"
    ],
    "answer": 2,
    "okMsg": "[x sin x + cos x]_0^(π/2) = π/2 - 1이므로 3(π/2 - 1)입니다.",
    "explanationHtml": "[x sin x + cos x]_0^(π/2) = π/2 - 1이므로 3(π/2 - 1)입니다."
  },
  {
    "source": "EP.33 상",
    "stemHtml": "정적분 <code>∫<sub>0</sub><sup>6</sup> 3x² dx</code>의 값은?",
    "choices": [
      "36",
      "108",
      "219",
      "216"
    ],
    "answer": 3,
    "okMsg": "[1x³]₀^6 = 216입니다.",
    "explanationHtml": "[1x³]₀^6 = 216입니다."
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
    "source": "EP.34 하",
    "stemHtml": "삼각치환(반원 넓이)으로 <code>∫<sub>-3</sub><sup>3</sup> √(9 - x²) dx</code>를 구하면?",
    "choices": [
      "3π",
      "9π",
      "9π/2",
      "9π/4"
    ],
    "answer": 2,
    "okMsg": "반지름 3인 반원의 넓이 πr²/2 = 9π/2입니다.",
    "explanationHtml": "반지름 3인 반원의 넓이 πr²/2 = 9π/2입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "삼각치환(반원 넓이)으로 <code>∫<sub>-7</sub><sup>7</sup> √(49 - x²) dx</code>를 구하면?",
    "choices": [
      "7π",
      "49π/2",
      "49π",
      "49π/4"
    ],
    "answer": 1,
    "okMsg": "반지름 7인 반원의 넓이 πr²/2 = 49π/2입니다.",
    "explanationHtml": "반지름 7인 반원의 넓이 πr²/2 = 49π/2입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 10x² + 8xy + 5y²</code>의 점 <code>(3, 2)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "76",
      "84",
      "44",
      "60"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 미분하면 20x + 8y = 76입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 20x + 8y = 76입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "삼각치환(반원 넓이)으로 <code>∫<sub>-2</sub><sup>2</sup> √(4 - x²) dx</code>를 구하면?",
    "choices": [
      "4π/4",
      "4π",
      "2π (+1)",
      "2π"
    ],
    "answer": 3,
    "okMsg": "반지름 2인 반원의 넓이 πr²/2 = 2π입니다.",
    "explanationHtml": "반지름 2인 반원의 넓이 πr²/2 = 2π입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 4x² + 6xy + 5y²</code>의 점 <code>(9, 5)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "108",
      "102",
      "104",
      "72"
    ],
    "answer": 1,
    "okMsg": "y를 상수로 보고 미분하면 8x + 6y = 102입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 8x + 6y = 102입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 5x² + 4xy + 5y²</code>의 점 <code>(2, 3)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "20",
      "38",
      "32",
      "36"
    ],
    "answer": 2,
    "okMsg": "y를 상수로 보고 미분하면 10x + 4y = 32입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 10x + 4y = 32입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "삼각치환(반원 넓이)으로 <code>∫<sub>-6</sub><sup>6</sup> √(36 - x²) dx</code>를 구하면?",
    "choices": [
      "36π/4",
      "18π",
      "6π",
      "36π"
    ],
    "answer": 1,
    "okMsg": "반지름 6인 반원의 넓이 πr²/2 = 18π입니다.",
    "explanationHtml": "반지름 6인 반원의 넓이 πr²/2 = 18π입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 9x² + 3xy + 5y²</code>의 점 <code>(6, 2)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "114",
      "38",
      "117",
      "108"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 미분하면 18x + 3y = 114입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 18x + 3y = 114입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "삼각치환(반원 넓이)으로 <code>∫<sub>-4</sub><sup>4</sup> √(16 - x²) dx</code>를 구하면?",
    "choices": [
      "16π",
      "8π",
      "4π",
      "16π/4"
    ],
    "answer": 1,
    "okMsg": "반지름 4인 반원의 넓이 πr²/2 = 8π입니다.",
    "explanationHtml": "반지름 4인 반원의 넓이 πr²/2 = 8π입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 5x² + 3xy + 5y²</code>의 점 <code>(2, 8)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "44",
      "47",
      "86",
      "20"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 미분하면 10x + 3y = 44입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 10x + 3y = 44입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 8x² + 4xy + 5y²</code>의 점 <code>(8, 6)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "152",
      "92",
      "156",
      "128"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 미분하면 16x + 4y = 152입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 16x + 4y = 152입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 7x² + 2xy + 5y²</code>의 점 <code>(5, 7)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "70",
      "86",
      "80",
      "84"
    ],
    "answer": 3,
    "okMsg": "y를 상수로 보고 미분하면 14x + 2y = 84입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 14x + 2y = 84입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 8x² + 4xy + 5y²</code>의 점 <code>(1, 4)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "36",
      "16",
      "32",
      "44"
    ],
    "answer": 2,
    "okMsg": "y를 상수로 보고 미분하면 16x + 4y = 32입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 16x + 4y = 32입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 6x² + 3xy + 5y²</code>의 점 <code>(5, 7)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "84",
      "85",
      "81",
      "60"
    ],
    "answer": 2,
    "okMsg": "y를 상수로 보고 미분하면 12x + 3y = 81입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 12x + 3y = 81입니다."
  },
  {
    "source": "EP.34 하",
    "stemHtml": "이변수 함수 <code>f(x, y) = 5x² + 9xy + 5y²</code>의 점 <code>(7, 4)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "103",
      "115",
      "106",
      "70"
    ],
    "answer": 2,
    "okMsg": "y를 상수로 보고 미분하면 10x + 9y = 106입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 10x + 9y = 106입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "<code>x = 4tan θ</code> 치환으로 <code>∫<sub>0</sub><sup>4</sup> 1/(x² + 16) dx</code>를 구하면?",
    "choices": [
      "π/8",
      "π/16",
      "π/4",
      "4π/4"
    ],
    "answer": 1,
    "okMsg": "(1/4)[arctan(x/4)]_0^4 = π/(4·4) = π/16입니다.",
    "explanationHtml": "(1/4)[arctan(x/4)]_0^4 = π/(4·4) = π/16입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "<code>x = 5tan θ</code> 치환으로 <code>∫<sub>0</sub><sup>5</sup> 1/(x² + 25) dx</code>를 구하면?",
    "choices": [
      "π/10",
      "π/20",
      "π/4",
      "5π/4"
    ],
    "answer": 1,
    "okMsg": "(1/5)[arctan(x/5)]_0^5 = π/(4·5) = π/20입니다.",
    "explanationHtml": "(1/5)[arctan(x/5)]_0^5 = π/(4·5) = π/20입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "이변수 함수 <code>f(x, y) = 5x² + 10xy + 5y²</code>의 점 <code>(2, 1)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "31",
      "20",
      "40",
      "30"
    ],
    "answer": 3,
    "okMsg": "y를 상수로 보고 미분하면 10x + 10y = 30입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 10x + 10y = 30입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "이변수 함수 <code>f(x, y) = 10x² + 7xy + 5y²</code>의 점 <code>(7, 8)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "129",
      "140",
      "203",
      "196"
    ],
    "answer": 3,
    "okMsg": "y를 상수로 보고 미분하면 20x + 7y = 196입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 20x + 7y = 196입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "이변수 함수 <code>f(x, y) = 10x² + 10xy + 5y²</code>의 점 <code>(7, 2)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "160",
      "170",
      "90",
      "140"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 미분하면 20x + 10y = 160입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 20x + 10y = 160입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "<code>x = 3tan θ</code> 치환으로 <code>∫<sub>0</sub><sup>3</sup> 1/(x² + 9) dx</code>를 구하면?",
    "choices": [
      "3π/4",
      "π/6",
      "π/4",
      "π/12"
    ],
    "answer": 3,
    "okMsg": "(1/3)[arctan(x/3)]_0^3 = π/(4·3) = π/12입니다.",
    "explanationHtml": "(1/3)[arctan(x/3)]_0^3 = π/(4·3) = π/12입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "이변수 함수 <code>f(x, y) = 9x² + 3xy + 5y²</code>의 점 <code>(4, 9)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "99",
      "72",
      "102",
      "100"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 미분하면 18x + 3y = 99입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 18x + 3y = 99입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "<code>x = 2tan θ</code> 치환으로 <code>∫<sub>0</sub><sup>2</sup> 1/(x² + 4) dx</code>를 구하면?",
    "choices": [
      "π/4",
      "2π/4",
      "π/8 (+1)",
      "π/8"
    ],
    "answer": 3,
    "okMsg": "(1/2)[arctan(x/2)]_0^2 = π/(4·2) = π/8입니다.",
    "explanationHtml": "(1/2)[arctan(x/2)]_0^2 = π/(4·2) = π/8입니다."
  },
  {
    "source": "EP.34 중",
    "stemHtml": "이변수 함수 <code>f(x, y) = 5x² + 2xy + 5y²</code>의 점 <code>(2, 5)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "54",
      "32",
      "20",
      "30"
    ],
    "answer": 3,
    "okMsg": "y를 상수로 보고 미분하면 10x + 2y = 30입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 10x + 2y = 30입니다."
  },
  {
    "source": "EP.34 상",
    "stemHtml": "부분분수 적분으로 <code>∫<sub>1</sub><sup>2</sup> 5/(x(x+1)) dx</code>를 계산하면?",
    "choices": [
      "ln(4/3)",
      "5 ln(2)",
      "5 ln(4/3)",
      "5 ln(3/2)"
    ],
    "answer": 2,
    "okMsg": "k[ln(x/(x+1))]_1^2 = 5(ln(2/3) - ln(1/2)) = 5 ln(4/3)입니다.",
    "explanationHtml": "k[ln(x/(x+1))]_1^2 = 5(ln(2/3) - ln(1/2)) = 5 ln(4/3)입니다."
  },
  {
    "source": "EP.34 상",
    "stemHtml": "부분분수 적분으로 <code>∫<sub>1</sub><sup>2</sup> 6/(x(x+1)) dx</code>를 계산하면?",
    "choices": [
      "6 ln(2)",
      "6 ln(4/3)",
      "ln(4/3)",
      "6 ln(3/2)"
    ],
    "answer": 1,
    "okMsg": "k[ln(x/(x+1))]_1^2 = 6(ln(2/3) - ln(1/2)) = 6 ln(4/3)입니다.",
    "explanationHtml": "k[ln(x/(x+1))]_1^2 = 6(ln(2/3) - ln(1/2)) = 6 ln(4/3)입니다."
  },
  {
    "source": "EP.34 상",
    "stemHtml": "부분분수 적분으로 <code>∫<sub>1</sub><sup>2</sup> 4/(x(x+1)) dx</code>를 계산하면?",
    "choices": [
      "ln(4/3)",
      "4 ln(4/3)",
      "4 ln(3/2)",
      "4 ln(2)"
    ],
    "answer": 1,
    "okMsg": "k[ln(x/(x+1))]_1^2 = 4(ln(2/3) - ln(1/2)) = 4 ln(4/3)입니다.",
    "explanationHtml": "k[ln(x/(x+1))]_1^2 = 4(ln(2/3) - ln(1/2)) = 4 ln(4/3)입니다."
  },
  {
    "source": "EP.34 상",
    "stemHtml": "이변수 함수 <code>f(x, y) = 9x² + 7xy + 5y²</code>의 점 <code>(9, 3)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "183",
      "93",
      "190",
      "162"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 미분하면 18x + 7y = 183입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 18x + 7y = 183입니다."
  },
  {
    "source": "EP.34 상",
    "stemHtml": "이변수 함수 <code>f(x, y) = 9x² + 5xy + 5y²</code>의 점 <code>(2, 5)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "61",
      "36",
      "60",
      "66"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 미분하면 18x + 5y = 61입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 18x + 5y = 61입니다."
  },
  {
    "source": "EP.34 상",
    "stemHtml": "이변수 함수 <code>f(x, y) = 4x² + 8xy + 5y²</code>의 점 <code>(8, 7)</code>에서 편미분계수 <code>∂f/∂x</code>는?",
    "choices": [
      "64",
      "134",
      "120",
      "128"
    ],
    "answer": 2,
    "okMsg": "y를 상수로 보고 미분하면 8x + 8y = 120입니다.",
    "explanationHtml": "y를 상수로 보고 미분하면 8x + 8y = 120입니다."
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
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 3x²y + 3y²</code>일 때 편미분 <code>f<sub>x</sub>(2, 1)</code>는?",
    "choices": [
      "12",
      "18",
      "13",
      "6"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 6xy = 12입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 6xy = 12입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 5x²y + 5y²</code>일 때 편미분 <code>f<sub>x</sub>(2, 2)</code>는?",
    "choices": [
      "60",
      "20",
      "40",
      "41"
    ],
    "answer": 2,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 40입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 40입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 4x²y + 3y²</code>일 때 편미분 <code>f<sub>x</sub>(1, 3)</code>는?",
    "choices": [
      "12",
      "8",
      "22",
      "24"
    ],
    "answer": 3,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 24입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 24입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 5x²y + 2y²</code>일 때 편미분 <code>f<sub>x</sub>(3, 3)</code>는?",
    "choices": [
      "57",
      "30",
      "45",
      "90"
    ],
    "answer": 3,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 90입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 90입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 5x²y + 3y²</code>일 때 편미분 <code>f<sub>x</sub>(3, 2)</code>는?",
    "choices": [
      "72",
      "60",
      "30",
      "57"
    ],
    "answer": 1,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 60입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 60입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 5x²y + 5y²</code>일 때 편미분 <code>f<sub>x</sub>(1, 2)</code>는?",
    "choices": [
      "25",
      "20",
      "40",
      "10"
    ],
    "answer": 1,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 20입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 20입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "직사각형 영역 <code>[0,7] × [0,6]</code>에서 이중적분 <code>∬ 10 dA</code>의 값은?",
    "choices": [
      "42",
      "130",
      "420",
      "430"
    ],
    "answer": 2,
    "okMsg": "상수 높이 10 × 밑넓이(7×6) = 420입니다.",
    "explanationHtml": "상수 높이 10 × 밑넓이(7×6) = 420입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 5x²y + 5y²</code>일 때 편미분 <code>f<sub>x</sub>(2, 1)</code>는?",
    "choices": [
      "20",
      "21",
      "10",
      "30"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 20입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 10xy = 20입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 4x²y + 2y²</code>일 때 편미분 <code>f<sub>x</sub>(3, 3)</code>는?",
    "choices": [
      "48",
      "24",
      "72",
      "36"
    ],
    "answer": 2,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 72입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 72입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 4x²y + 2y²</code>일 때 편미분 <code>f<sub>x</sub>(2, 3)</code>는?",
    "choices": [
      "28",
      "24",
      "16",
      "48"
    ],
    "answer": 3,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 48입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 48입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 4x²y + 4y²</code>일 때 편미분 <code>f<sub>x</sub>(2, 3)</code>는?",
    "choices": [
      "24",
      "16",
      "48",
      "40"
    ],
    "answer": 2,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 48입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 48입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 3x²y + 2y²</code>일 때 편미분 <code>f<sub>x</sub>(2, 3)</code>는?",
    "choices": [
      "36",
      "24",
      "12",
      "18"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 6xy = 36입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 6xy = 36입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 4x²y + 2y²</code>일 때 편미분 <code>f<sub>x</sub>(3, 2)</code>는?",
    "choices": [
      "48",
      "24",
      "44",
      "56"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 48입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 48입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 4x²y + 3y²</code>일 때 편미분 <code>f<sub>x</sub>(2, 3)</code>는?",
    "choices": [
      "48",
      "24",
      "34",
      "16"
    ],
    "answer": 0,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 48입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 8xy = 48입니다."
  },
  {
    "source": "EP.35 하",
    "stemHtml": "<code>f(x, y) = 3x²y + 2y²</code>일 때 편미분 <code>f<sub>x</sub>(3, 1)</code>는?",
    "choices": [
      "31",
      "9",
      "18",
      "22"
    ],
    "answer": 2,
    "okMsg": "y를 상수로 보고 x로 미분하면 f_x = 6xy = 18입니다.",
    "explanationHtml": "y를 상수로 보고 x로 미분하면 f_x = 6xy = 18입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = 1xy² + 4x²</code>일 때 <code>f<sub>y</sub>(3, 2)</code>는?",
    "choices": [
      "24",
      "12",
      "28",
      "6"
    ],
    "answer": 1,
    "okMsg": "x를 상수로 보고 y로 미분하면 f_y = 2xy = 12입니다.",
    "explanationHtml": "x를 상수로 보고 y로 미분하면 f_y = 2xy = 12입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = 3xy² + 1x²</code>일 때 <code>f<sub>y</sub>(2, 2)</code>는?",
    "choices": [
      "16",
      "24",
      "12",
      "4"
    ],
    "answer": 1,
    "okMsg": "x를 상수로 보고 y로 미분하면 f_y = 6xy = 24입니다.",
    "explanationHtml": "x를 상수로 보고 y로 미분하면 f_y = 6xy = 24입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = 4xy² + 3x²</code>일 때 <code>f<sub>y</sub>(2, 2)</code>는?",
    "choices": [
      "32",
      "16",
      "12",
      "28"
    ],
    "answer": 0,
    "okMsg": "x를 상수로 보고 y로 미분하면 f_y = 8xy = 32입니다.",
    "explanationHtml": "x를 상수로 보고 y로 미분하면 f_y = 8xy = 32입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = 4xy² + 1x²</code>일 때 <code>f<sub>y</sub>(3, 1)</code>는?",
    "choices": [
      "6",
      "10",
      "24",
      "12"
    ],
    "answer": 2,
    "okMsg": "x를 상수로 보고 y로 미분하면 f_y = 8xy = 24입니다.",
    "explanationHtml": "x를 상수로 보고 y로 미분하면 f_y = 8xy = 24입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = 1xy² + 2x²</code>일 때 <code>f<sub>y</sub>(2, 1)</code>는?",
    "choices": [
      "2",
      "8",
      "4",
      "9"
    ],
    "answer": 2,
    "okMsg": "x를 상수로 보고 y로 미분하면 f_y = 2xy = 4입니다.",
    "explanationHtml": "x를 상수로 보고 y로 미분하면 f_y = 2xy = 4입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = 2xy² + 3x²</code>일 때 <code>f<sub>y</sub>(2, 2)</code>는?",
    "choices": [
      "20",
      "16",
      "12",
      "8"
    ],
    "answer": 1,
    "okMsg": "x를 상수로 보고 y로 미분하면 f_y = 4xy = 16입니다.",
    "explanationHtml": "x를 상수로 보고 y로 미분하면 f_y = 4xy = 16입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = 3xy² + 4x²</code>일 때 <code>f<sub>y</sub>(2, 2)</code>는?",
    "choices": [
      "12",
      "24",
      "16",
      "28"
    ],
    "answer": 1,
    "okMsg": "x를 상수로 보고 y로 미분하면 f_y = 6xy = 24입니다.",
    "explanationHtml": "x를 상수로 보고 y로 미분하면 f_y = 6xy = 24입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "<code>f(x, y) = 1xy² + 1x²</code>일 때 <code>f<sub>y</sub>(1, 1)</code>는?",
    "choices": [
      "4",
      "1",
      "2",
      "3"
    ],
    "answer": 2,
    "okMsg": "x를 상수로 보고 y로 미분하면 f_y = 2xy = 2입니다.",
    "explanationHtml": "x를 상수로 보고 y로 미분하면 f_y = 2xy = 2입니다."
  },
  {
    "source": "EP.35 중",
    "stemHtml": "직사각형 영역 <code>[0,8] × [0,6]</code>에서 이중적분 <code>∬ 2 dA</code>의 값은?",
    "choices": [
      "48",
      "28",
      "98",
      "96"
    ],
    "answer": 3,
    "okMsg": "상수 높이 2 × 밑넓이(8×6) = 96입니다.",
    "explanationHtml": "상수 높이 2 × 밑넓이(8×6) = 96입니다."
  },
  {
    "source": "EP.35 상",
    "stemHtml": "<code>f(x, y) = 3x²y³ + 3x</code>일 때 이계 혼합 편미분 <code>f<sub>xy</sub>(1, 1)</code>의 값은?",
    "choices": [
      "9",
      "18",
      "6",
      "21"
    ],
    "answer": 1,
    "okMsg": "f_x = 6xy³ + 3를 다시 y로 미분하면 f_xy = 18xy², (1,1)에서 18입니다.",
    "explanationHtml": "f_x = 6xy³ + 3를 다시 y로 미분하면 f_xy = 18xy², (1,1)에서 18입니다."
  },
  {
    "source": "EP.35 상",
    "stemHtml": "<code>f(x, y) = 5x²y³ + 2x</code>일 때 이계 혼합 편미분 <code>f<sub>xy</sub>(1, 1)</code>의 값은?",
    "choices": [
      "10",
      "15",
      "30",
      "32"
    ],
    "answer": 2,
    "okMsg": "f_x = 10xy³ + 2를 다시 y로 미분하면 f_xy = 30xy², (1,1)에서 30입니다.",
    "explanationHtml": "f_x = 10xy³ + 2를 다시 y로 미분하면 f_xy = 30xy², (1,1)에서 30입니다."
  },
  {
    "source": "EP.35 상",
    "stemHtml": "직사각형 영역 <code>[0,11] × [0,2]</code>에서 이중적분 <code>∬ 5 dA</code>의 값은?",
    "choices": [
      "110",
      "22",
      "65",
      "115"
    ],
    "answer": 0,
    "okMsg": "상수 높이 5 × 밑넓이(11×2) = 110입니다.",
    "explanationHtml": "상수 높이 5 × 밑넓이(11×2) = 110입니다."
  },
  {
    "source": "EP.35 상",
    "stemHtml": "<code>f(x, y) = 3x²y³ + 2x</code>일 때 이계 혼합 편미분 <code>f<sub>xy</sub>(1, 1)</code>의 값은?",
    "choices": [
      "18",
      "20",
      "9",
      "6"
    ],
    "answer": 0,
    "okMsg": "f_x = 6xy³ + 2를 다시 y로 미분하면 f_xy = 18xy², (1,1)에서 18입니다.",
    "explanationHtml": "f_x = 6xy³ + 2를 다시 y로 미분하면 f_xy = 18xy², (1,1)에서 18입니다."
  },
  {
    "source": "EP.35 상",
    "stemHtml": "<code>f(x, y) = 4x²y³ + 5x</code>일 때 이계 혼합 편미분 <code>f<sub>xy</sub>(1, 1)</code>의 값은?",
    "choices": [
      "8",
      "29",
      "24",
      "12"
    ],
    "answer": 2,
    "okMsg": "f_x = 8xy³ + 5를 다시 y로 미분하면 f_xy = 24xy², (1,1)에서 24입니다.",
    "explanationHtml": "f_x = 8xy³ + 5를 다시 y로 미분하면 f_xy = 24xy², (1,1)에서 24입니다."
  },
  {
    "source": "EP.35 상",
    "stemHtml": "<code>f(x, y) = 2x²y³ + 4x</code>일 때 이계 혼합 편미분 <code>f<sub>xy</sub>(1, 1)</code>의 값은?",
    "choices": [
      "12",
      "16",
      "4",
      "6"
    ],
    "answer": 0,
    "okMsg": "f_x = 4xy³ + 4를 다시 y로 미분하면 f_xy = 12xy², (1,1)에서 12입니다.",
    "explanationHtml": "f_x = 4xy³ + 4를 다시 y로 미분하면 f_xy = 12xy², (1,1)에서 12입니다."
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
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>4</sup> ∫<sub>0</sub><sup>3</sup> 2 dy dx</code>의 값은?",
    "choices": [
      "26",
      "24",
      "9",
      "12"
    ],
    "answer": 1,
    "okMsg": "직사각형 영역 넓이 4×3에 높이 2를 곱하면 24입니다.",
    "explanationHtml": "직사각형 영역 넓이 4×3에 높이 2를 곱하면 24입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>3</sup> 3 dy dx</code>의 값은?",
    "choices": [
      "7",
      "9",
      "12",
      "3"
    ],
    "answer": 1,
    "okMsg": "직사각형 영역 넓이 1×3에 높이 3를 곱하면 9입니다.",
    "explanationHtml": "직사각형 영역 넓이 1×3에 높이 3를 곱하면 9입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>4</sup> ∫<sub>0</sub><sup>4</sup> 2 dy dx</code>의 값은?",
    "choices": [
      "34",
      "32",
      "16",
      "10"
    ],
    "answer": 1,
    "okMsg": "직사각형 영역 넓이 4×4에 높이 2를 곱하면 32입니다.",
    "explanationHtml": "직사각형 영역 넓이 4×4에 높이 2를 곱하면 32입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>4</sup> ∫<sub>0</sub><sup>1</sup> 2 dy dx</code>의 값은?",
    "choices": [
      "7",
      "10",
      "8",
      "4"
    ],
    "answer": 2,
    "okMsg": "직사각형 영역 넓이 4×1에 높이 2를 곱하면 8입니다.",
    "explanationHtml": "직사각형 영역 넓이 4×1에 높이 2를 곱하면 8입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>3</sup> ∫<sub>0</sub><sup>1</sup> 4 dy dx</code>의 값은?",
    "choices": [
      "16",
      "8",
      "12",
      "3"
    ],
    "answer": 2,
    "okMsg": "직사각형 영역 넓이 3×1에 높이 4를 곱하면 12입니다.",
    "explanationHtml": "직사각형 영역 넓이 3×1에 높이 4를 곱하면 12입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>4</sup> 2 dy dx</code>의 값은?",
    "choices": [
      "10",
      "8",
      "4",
      "7"
    ],
    "answer": 1,
    "okMsg": "직사각형 영역 넓이 1×4에 높이 2를 곱하면 8입니다.",
    "explanationHtml": "직사각형 영역 넓이 1×4에 높이 2를 곱하면 8입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>4</sup> ∫<sub>0</sub><sup>2</sup> 1 dy dx</code>의 값은?",
    "choices": [
      "9",
      "16",
      "8",
      "7"
    ],
    "answer": 2,
    "okMsg": "직사각형 영역 넓이 4×2에 높이 1를 곱하면 8입니다.",
    "explanationHtml": "직사각형 영역 넓이 4×2에 높이 1를 곱하면 8입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>1</sup> 2 dy dx</code>의 값은?",
    "choices": [
      "6",
      "4",
      "5",
      "2"
    ],
    "answer": 1,
    "okMsg": "직사각형 영역 넓이 2×1에 높이 2를 곱하면 4입니다.",
    "explanationHtml": "직사각형 영역 넓이 2×1에 높이 2를 곱하면 4입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>3</sup> ∫<sub>0</sub><sup>2</sup> 1 dy dx</code>의 값은?",
    "choices": [
      "7",
      "6",
      "5",
      "12"
    ],
    "answer": 1,
    "okMsg": "직사각형 영역 넓이 3×2에 높이 1를 곱하면 6입니다.",
    "explanationHtml": "직사각형 영역 넓이 3×2에 높이 1를 곱하면 6입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>4</sup> ∫<sub>0</sub><sup>3</sup> 1 dy dx</code>의 값은?",
    "choices": [
      "13",
      "12",
      "24",
      "8"
    ],
    "answer": 1,
    "okMsg": "직사각형 영역 넓이 4×3에 높이 1를 곱하면 12입니다.",
    "explanationHtml": "직사각형 영역 넓이 4×3에 높이 1를 곱하면 12입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>f(x) = 1x² + 1</code>의 <code>x = 3</code>에서의 미분계수 <code>f'(3)</code>는?",
    "choices": [
      "3",
      "6",
      "2",
      "10"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 2x이므로 f'(3) = 6입니다.",
    "explanationHtml": "f'(x) = 2x이므로 f'(3) = 6입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>f(x) = 1x² + 3</code>의 <code>x = 3</code>에서의 미분계수 <code>f'(3)</code>는?",
    "choices": [
      "2",
      "6",
      "3",
      "12"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 2x이므로 f'(3) = 6입니다.",
    "explanationHtml": "f'(x) = 2x이므로 f'(3) = 6입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>f(x) = 5x² + 4</code>의 <code>x = 1</code>에서의 미분계수 <code>f'(1)</code>는?",
    "choices": [
      "10",
      "14",
      "5",
      "9"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 10x이므로 f'(1) = 10입니다.",
    "explanationHtml": "f'(x) = 10x이므로 f'(1) = 10입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (7x² + 8x) / (12x² + 1)</code>의 값은?",
    "choices": [
      "15/13",
      "2/3",
      "0",
      "7/12"
    ],
    "answer": 3,
    "okMsg": "최고차항 계수비 7/12 = 7/12입니다.",
    "explanationHtml": "최고차항 계수비 7/12 = 7/12입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>f(x) = 2x² + 1</code>의 <code>x = 3</code>에서의 미분계수 <code>f'(3)</code>는?",
    "choices": [
      "6",
      "4",
      "12",
      "19"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 4x이므로 f'(3) = 12입니다.",
    "explanationHtml": "f'(x) = 4x이므로 f'(3) = 12입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "기울기가 <code>1</code>이고 y절편이 <code>9</code>인 직선 위에서 <code>x = 7</code>일 때 <code>y</code>값은?",
    "choices": [
      "16",
      "15",
      "7",
      "17"
    ],
    "answer": 0,
    "okMsg": "y = 1(7) + 9 = 16입니다.",
    "explanationHtml": "y = 1(7) + 9 = 16입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>f(x) = 5x² + 2</code>의 <code>x = 2</code>에서의 미분계수 <code>f'(2)</code>는?",
    "choices": [
      "20",
      "10",
      "21",
      "22"
    ],
    "answer": 0,
    "okMsg": "f'(x) = 10x이므로 f'(2) = 20입니다.",
    "explanationHtml": "f'(x) = 10x이므로 f'(2) = 20입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>f(x) = 2x² + 4</code>의 <code>x = 3</code>에서의 미분계수 <code>f'(3)</code>는?",
    "choices": [
      "4",
      "6",
      "22",
      "12"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 4x이므로 f'(3) = 12입니다.",
    "explanationHtml": "f'(x) = 4x이므로 f'(3) = 12입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>f(x) = 5x² + 4</code>의 <code>x = 4</code>에서의 미분계수 <code>f'(4)</code>는?",
    "choices": [
      "20",
      "84",
      "40",
      "10"
    ],
    "answer": 2,
    "okMsg": "f'(x) = 10x이므로 f'(4) = 40입니다.",
    "explanationHtml": "f'(x) = 10x이므로 f'(4) = 40입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "첫째항 <code>a₁ = 4</code>, 공차 <code>d = 11</code>인 등차수열의 제<code>15</code>항 <code>a_15</code>은?",
    "choices": [
      "169",
      "158",
      "147",
      "71"
    ],
    "answer": 1,
    "okMsg": "a_15 = 4 + (15-1)×11 = 158입니다.",
    "explanationHtml": "a_15 = 4 + (15-1)×11 = 158입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>Σ(k=1..8) k</code>의 값은?",
    "choices": [
      "35",
      "36",
      "64",
      "44"
    ],
    "answer": 1,
    "okMsg": "n(n+1)/2 = 36입니다.",
    "explanationHtml": "n(n+1)/2 = 36입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>Σ(k=1..10) k</code>의 값은?",
    "choices": [
      "54",
      "65",
      "55",
      "100"
    ],
    "answer": 2,
    "okMsg": "n(n+1)/2 = 55입니다.",
    "explanationHtml": "n(n+1)/2 = 55입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "두 집합 <code>A, B</code>에서 <code>n(A)=26, n(B)=37, n(A∩B)=22</code>일 때 <code>n(A∪B)</code>는?",
    "choices": [
      "85",
      "63",
      "41",
      "40"
    ],
    "answer": 2,
    "okMsg": "n(A∪B) = 26+37-22 = 41입니다.",
    "explanationHtml": "n(A∪B) = 26+37-22 = 41입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>Σ(k=1..5) k</code>의 값은?",
    "choices": [
      "20",
      "15",
      "14",
      "25"
    ],
    "answer": 1,
    "okMsg": "n(n+1)/2 = 15입니다.",
    "explanationHtml": "n(n+1)/2 = 15입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "함수 <code>f(x) = 8x² + (7)x + 3</code>의 <code>x = 9</code>에서의 미분계수 <code>f'(9)</code>는?",
    "choices": [
      "159",
      "79",
      "144",
      "151"
    ],
    "answer": 3,
    "okMsg": "f'(x) = 16x + (7) → f'(9) = 151입니다.",
    "explanationHtml": "f'(x) = 16x + (7) → f'(9) = 151입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>Σ(k=1..4) k</code>의 값은?",
    "choices": [
      "9",
      "10",
      "14",
      "16"
    ],
    "answer": 1,
    "okMsg": "n(n+1)/2 = 10입니다.",
    "explanationHtml": "n(n+1)/2 = 10입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>5</sub>(125) + 1</code>의 값은?",
    "choices": [
      "16",
      "5",
      "3",
      "4"
    ],
    "answer": 3,
    "okMsg": "log_5(125) = 3이므로 3 + 1 = 4입니다.",
    "explanationHtml": "log_5(125) = 3이므로 3 + 1 = 4입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "직사각형 영역 <code>[0,10] × [0,11]</code>에서 이중적분 <code>∬ 2 dA</code>의 값은?",
    "choices": [
      "220",
      "222",
      "42",
      "110"
    ],
    "answer": 0,
    "okMsg": "상수 높이 2 × 밑넓이(10×11) = 220입니다.",
    "explanationHtml": "상수 높이 2 × 밑넓이(10×11) = 220입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "<code>Σ(k=1..7) k</code>의 값은?",
    "choices": [
      "49",
      "35",
      "28",
      "27"
    ],
    "answer": 2,
    "okMsg": "n(n+1)/2 = 28입니다.",
    "explanationHtml": "n(n+1)/2 = 28입니다."
  },
  {
    "source": "EP.36 하",
    "stemHtml": "로그의 정의에 따라 <code>log<sub>4</sub>(16) + 1</code>의 값은?",
    "choices": [
      "3",
      "2",
      "9",
      "4"
    ],
    "answer": 0,
    "okMsg": "log_4(16) = 2이므로 2 + 1 = 3입니다.",
    "explanationHtml": "log_4(16) = 2이므로 2 + 1 = 3입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>4</sup> (2x + 2y) dy dx</code>의 값은?",
    "choices": [
      "48",
      "8",
      "20",
      "24"
    ],
    "answer": 0,
    "okMsg": "∫_0^2 (2bx + b²) dx = a²b + ab² = 48입니다.",
    "explanationHtml": "∫_0^2 (2bx + b²) dx = a²b + ab² = 48입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>3</sup> (2x + 2y) dy dx</code>의 값은?",
    "choices": [
      "6",
      "13",
      "30",
      "15"
    ],
    "answer": 2,
    "okMsg": "∫_0^2 (2bx + b²) dx = a²b + ab² = 30입니다.",
    "explanationHtml": "∫_0^2 (2bx + b²) dx = a²b + ab² = 30입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>4</sup> (2x + 2y) dy dx</code>의 값은?",
    "choices": [
      "20",
      "4",
      "10",
      "17"
    ],
    "answer": 0,
    "okMsg": "∫_0^1 (2bx + b²) dx = a²b + ab² = 20입니다.",
    "explanationHtml": "∫_0^1 (2bx + b²) dx = a²b + ab² = 20입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>4</sup> ∫<sub>0</sub><sup>3</sup> (2x + 2y) dy dx</code>의 값은?",
    "choices": [
      "12",
      "84",
      "25",
      "42"
    ],
    "answer": 1,
    "okMsg": "∫_0^4 (2bx + b²) dx = a²b + ab² = 84입니다.",
    "explanationHtml": "∫_0^4 (2bx + b²) dx = a²b + ab² = 84입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>1</sup> (2x + 2y) dy dx</code>의 값은?",
    "choices": [
      "2",
      "3",
      "1",
      "4"
    ],
    "answer": 0,
    "okMsg": "∫_0^1 (2bx + b²) dx = a²b + ab² = 2입니다.",
    "explanationHtml": "∫_0^1 (2bx + b²) dx = a²b + ab² = 2입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>1</sup> (2x + 2y) dy dx</code>의 값은?",
    "choices": [
      "2",
      "3",
      "6",
      "5"
    ],
    "answer": 2,
    "okMsg": "∫_0^2 (2bx + b²) dx = a²b + ab² = 6입니다.",
    "explanationHtml": "∫_0^2 (2bx + b²) dx = a²b + ab² = 6입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>3</sup> ∫<sub>0</sub><sup>2</sup> (2x + 2y) dy dx</code>의 값은?",
    "choices": [
      "30",
      "15",
      "6",
      "13"
    ],
    "answer": 0,
    "okMsg": "∫_0^3 (2bx + b²) dx = a²b + ab² = 30입니다.",
    "explanationHtml": "∫_0^3 (2bx + b²) dx = a²b + ab² = 30입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "<code>f(x) = 2x<sup>5</sup></code>의 도함수에 <code>x = 4</code>을 대입한 <code>f'(4)</code>는?",
    "choices": [
      "10240",
      "2560",
      "2048",
      "2562"
    ],
    "answer": 1,
    "okMsg": "f'(x) = 10x^4 → f'(4) = 2560입니다.",
    "explanationHtml": "f'(x) = 10x^4 → f'(4) = 2560입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "직사각형 영역 <code>[0,8] × [0,8]</code>에서 이중적분 <code>∬ 4 dA</code>의 값은?",
    "choices": [
      "260",
      "257",
      "64",
      "256"
    ],
    "answer": 3,
    "okMsg": "상수 높이 4 × 밑넓이(8×8) = 256입니다.",
    "explanationHtml": "상수 높이 4 × 밑넓이(8×8) = 256입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>1</sup> 8xy dy dx</code>의 값은?",
    "choices": [
      "4",
      "3",
      "8",
      "2"
    ],
    "answer": 3,
    "okMsg": "8·(∫_0^1 x dx)(∫_0^1 y dy) = 8·(1/2)·(1/2) = 2입니다.",
    "explanationHtml": "8·(∫_0^1 x dx)(∫_0^1 y dy) = 8·(1/2)·(1/2) = 2입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>1</sup> 4xy dy dx</code>의 값은?",
    "choices": [
      "5",
      "2",
      "1",
      "4"
    ],
    "answer": 2,
    "okMsg": "4·(∫_0^1 x dx)(∫_0^1 y dy) = 4·(1/2)·(1/2) = 1입니다.",
    "explanationHtml": "4·(∫_0^1 x dx)(∫_0^1 y dy) = 4·(1/2)·(1/2) = 1입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>1</sup> 12xy dy dx</code>의 값은?",
    "choices": [
      "6",
      "12",
      "4",
      "3"
    ],
    "answer": 3,
    "okMsg": "12·(∫_0^1 x dx)(∫_0^1 y dy) = 12·(1/2)·(1/2) = 3입니다.",
    "explanationHtml": "12·(∫_0^1 x dx)(∫_0^1 y dy) = 12·(1/2)·(1/2) = 3입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "연립방정식 <code>x + y = 4</code>, <code>x - y = -8</code>의 해 <code>x</code>는?",
    "choices": [
      "6",
      "0",
      "-3",
      "-2"
    ],
    "answer": 3,
    "okMsg": "두 식을 더해 2로 나누면 x = -2입니다.",
    "explanationHtml": "두 식을 더해 2로 나누면 x = -2입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "이차방정식 <code>x² - 13x + 12 = 0</code>의 두 근의 제곱합 <code>α² + β²</code>는?",
    "choices": [
      "145",
      "169",
      "193",
      "157"
    ],
    "answer": 0,
    "okMsg": "(α+β)² - 2αβ = 169 - 24 = 145입니다.",
    "explanationHtml": "(α+β)² - 2αβ = 169 - 24 = 145입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (15x² + 6x) / (2x² + 1)</code>의 값은?",
    "choices": [
      "7",
      "0",
      "3",
      "15/2"
    ],
    "answer": 3,
    "okMsg": "최고차항 계수비 15/2 = 15/2입니다.",
    "explanationHtml": "최고차항 계수비 15/2 = 15/2입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (2x² + 8x) / (15x² + 1)</code>의 값은?",
    "choices": [
      "2/15",
      "5/8",
      "0",
      "8/15"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 2/15 = 2/15입니다.",
    "explanationHtml": "최고차항 계수비 2/15 = 2/15입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "<code>n(A)=24, n(B)=17, n(A∩B)=3</code>일 때 차집합 원소 수 <code>n(A - B)</code>는?",
    "choices": [
      "3",
      "38",
      "21",
      "14"
    ],
    "answer": 2,
    "okMsg": "n(A-B) = n(A) - n(A∩B) = 24 - 3 = 21입니다.",
    "explanationHtml": "n(A-B) = n(A) - n(A∩B) = 24 - 3 = 21입니다."
  },
  {
    "source": "EP.36 중",
    "stemHtml": "극한 <code>lim<sub>x→∞</sub> (7x² + 5x) / (4x² + 1)</code>의 값은?",
    "choices": [
      "7/4",
      "0",
      "5/4",
      "12/5"
    ],
    "answer": 0,
    "okMsg": "최고차항 계수비 7/4 = 7/4입니다.",
    "explanationHtml": "최고차항 계수비 7/4 = 7/4입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "삼중적분 <code>∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>1</sup> 2 dz dy dx</code>의 값은?",
    "choices": [
      "2",
      "6",
      "8",
      "4"
    ],
    "answer": 3,
    "okMsg": "직육면체 부피 2×1×1에 상수 2를 곱하면 4입니다.",
    "explanationHtml": "직육면체 부피 2×1×1에 상수 2를 곱하면 4입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "삼중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>3</sup> ∫<sub>0</sub><sup>2</sup> 2 dz dy dx</code>의 값은?",
    "choices": [
      "14",
      "6",
      "12",
      "24"
    ],
    "answer": 2,
    "okMsg": "직육면체 부피 1×3×2에 상수 2를 곱하면 12입니다.",
    "explanationHtml": "직육면체 부피 1×3×2에 상수 2를 곱하면 12입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "삼중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>3</sup> 2 dz dy dx</code>의 값은?",
    "choices": [
      "5",
      "8",
      "6",
      "3"
    ],
    "answer": 2,
    "okMsg": "직육면체 부피 1×1×3에 상수 2를 곱하면 6입니다.",
    "explanationHtml": "직육면체 부피 1×1×3에 상수 2를 곱하면 6입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "삼중적분 <code>∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>2</sup> ∫<sub>0</sub><sup>2</sup> 2 dz dy dx</code>의 값은?",
    "choices": [
      "6",
      "18",
      "16",
      "8"
    ],
    "answer": 2,
    "okMsg": "직육면체 부피 2×2×2에 상수 2를 곱하면 16입니다.",
    "explanationHtml": "직육면체 부피 2×2×2에 상수 2를 곱하면 16입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "삼중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>3</sup> ∫<sub>0</sub><sup>1</sup> 2 dz dy dx</code>의 값은?",
    "choices": [
      "6",
      "5",
      "3",
      "8"
    ],
    "answer": 0,
    "okMsg": "직육면체 부피 1×3×1에 상수 2를 곱하면 6입니다.",
    "explanationHtml": "직육면체 부피 1×3×1에 상수 2를 곱하면 6입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "이차식 <code>x² + 7x + 12</code>를 인수분해하면?",
    "choices": [
      "(x - 4)(x - 3)",
      "(x + 4)(x - 3)",
      "(x + 7)(x + 1)",
      "(x + 4)(x + 3)"
    ],
    "answer": 3,
    "okMsg": "합 7, 곱 12인 두 수는 4, 3입니다.",
    "explanationHtml": "합 7, 곱 12인 두 수는 4, 3입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "삼각형 영역 이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>x</sup> 6y dy dx</code>의 값은?",
    "choices": [
      "6",
      "2",
      "3",
      "1"
    ],
    "answer": 3,
    "okMsg": "안쪽 적분 [31y²]_0^x = 3x², 바깥 적분 [1x³]_0^1 = 1입니다.",
    "explanationHtml": "안쪽 적분 [31y²]_0^x = 3x², 바깥 적분 [1x³]_0^1 = 1입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "삼각형 영역 이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>x</sup> 12y dy dx</code>의 값은?",
    "choices": [
      "12",
      "2",
      "4",
      "6"
    ],
    "answer": 1,
    "okMsg": "안쪽 적분 [32y²]_0^x = 6x², 바깥 적분 [2x³]_0^1 = 2입니다.",
    "explanationHtml": "안쪽 적분 [32y²]_0^x = 6x², 바깥 적분 [2x³]_0^1 = 2입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "삼각형 영역 이중적분 <code>∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>x</sup> 18y dy dx</code>의 값은?",
    "choices": [
      "18",
      "6",
      "9",
      "3"
    ],
    "answer": 3,
    "okMsg": "안쪽 적분 [33y²]_0^x = 9x², 바깥 적분 [3x³]_0^1 = 3입니다.",
    "explanationHtml": "안쪽 적분 [33y²]_0^x = 9x², 바깥 적분 [3x³]_0^1 = 3입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "직사각형 영역 <code>[0,8] × [0,12]</code>에서 이중적분 <code>∬ 8 dA</code>의 값은?",
    "choices": [
      "776",
      "96",
      "160",
      "768"
    ],
    "answer": 3,
    "okMsg": "상수 높이 8 × 밑넓이(8×12) = 768입니다.",
    "explanationHtml": "상수 높이 8 × 밑넓이(8×12) = 768입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "합성함수 <code>f(x) = (2x + 6)²</code>의 미분계수 <code>f'(7)</code>는?",
    "choices": [
      "81",
      "80",
      "40",
      "82"
    ],
    "answer": 1,
    "okMsg": "연쇄법칙 2(2x+6)·2에 x=7 대입 → 80입니다.",
    "explanationHtml": "연쇄법칙 2(2x+6)·2에 x=7 대입 → 80입니다."
  },
  {
    "source": "EP.36 상",
    "stemHtml": "합성함수 <code>f(x) = (6x + 7)²</code>의 미분계수 <code>f'(3)</code>는?",
    "choices": [
      "150",
      "50",
      "306",
      "300"
    ],
    "answer": 3,
    "okMsg": "연쇄법칙 2(6x+7)·6에 x=3 대입 → 300입니다.",
    "explanationHtml": "연쇄법칙 2(6x+7)·6에 x=3 대입 → 300입니다."
  }
];
