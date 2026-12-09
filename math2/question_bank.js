window.QUIZ_POOL = [
  {
    "source": "EP.01 하",
    "stemHtml": "프로그래밍에서 수학 공식을 함수(<code>def</code>)로 추상화할 때 가장 큰 장점은?",
    "choices": [
      "수학 공식을 외우지 않고도 모든 기호적 증명을 자동으로 완성한다",
      "입력만 바꿔 수천 개의 결과를 빠르게 실험·시각화할 수 있다",
      "부동소수점 반올림 오차 없이 무한 정밀도 실수를 계산한다",
      "입력 자료형과 무관하게 정확한 정수 결과만 반환한다"
    ],
    "answer": 1,
    "okMsg": "함수로 추상화하면 입력을 바꿔 가며 대량 계산·그래프 시각화·시뮬레이션이 가능합니다!",
    "explanationHtml": "반복 계산을 하나의 함수 블록으로 묶어 두면 다양한 입력에 대한 패턴을 즉시 실험할 수 있습니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "함수 <code>def reach(coal, wind): return coal * 12 - wind * 3</code>에서 <code>reach(10, 4)</code>의 반환값은?",
    "choices": [
      "96",
      "108",
      "120",
      "132"
    ],
    "answer": 1,
    "okMsg": "10×12 - 4×3 = 120 - 12 = 108!",
    "explanationHtml": "<code>coal = 10, wind = 4</code>를 대입하면 <code>120 - 12 = 108</code>입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "교란된 좌표가 <code>(17, 24)</code>일 때 복원 함수 <code>decode(x, y) = (x - 3, y + 2)</code>를 통과한 결과는?",
    "choices": [
      "(14, 26)",
      "(20, 22)",
      "(14, 22)",
      "(20, 26)"
    ],
    "answer": 0,
    "okMsg": "(17 - 3, 24 + 2) = (14, 26)!",
    "explanationHtml": "<code>17 - 3 = 14</code>, <code>24 + 2 = 26</code>이므로 <code>(14, 26)</code>입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "파이썬에서 함수 <code>f</code>를 좌표 리스트 <code>pts</code>의 모든 원소에 일괄 적용하는 올바른 리스트 컴프리헨션은?",
    "choices": [
      "[f(p) for p in pts]",
      "f([p for p in pts])",
      "[p for f(p) in pts]",
      "for p in pts: f(p)"
    ],
    "answer": 0,
    "okMsg": "[f(p) for p in pts]는 각 원소 p에 f를 적용한 새 리스트를 만듭니다!",
    "explanationHtml": "리스트 컴프리헨션 <code>[f(p) for p in pts]</code>로 데이터를 한 번에 변환합니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "함수 파이프라인의 기본 흐름 3단계로 옳은 것은?",
    "choices": [
      "출력 → 규칙 → 입력",
      "입력 → 변환 규칙(함수) → 출력",
      "규칙 → 입력 → 오차",
      "그래프 → 입력 → 출력"
    ],
    "answer": 1,
    "okMsg": "입력(Input) → 함수(Function) → 출력(Output)!",
    "explanationHtml": "수학 함수와 프로그래밍 함수 모두 입력을 규칙에 따라 출력으로 매핑합니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "모든 부표 좌표 <code>(x, y)</code>가 <code>(x + 3, y - 2)</code>로 교란되었을 때, 원래 좌표를 복원하는 역함수 코드는?",
    "choices": [
      "return (x + 3, y - 2)",
      "return (x - 3, y + 2)",
      "return (x - 3, y - 2)",
      "return (x + 3, y + 2)"
    ],
    "answer": 1,
    "okMsg": "+3을 되돌리려면 -3, -2를 되돌리려면 +2!",
    "explanationHtml": "교란의 정반대 연산인 <code>(x - 3, y + 2)</code>를 적용하면 원래 좌표가 복원됩니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "<code>f(x) = 2x + 1</code>, <code>g(x) = x - 3</code>일 때 <code>f(g(5))</code>의 값은?",
    "choices": [
      "3",
      "5",
      "8",
      "11"
    ],
    "answer": 1,
    "okMsg": "안쪽 g(5) = 2 → 바깥쪽 f(2) = 2(2) + 1 = 5!",
    "explanationHtml": "합성 함수 호출은 안쪽 <code>g(5) = 2</code>를 먼저 계산한 뒤 <code>f(2) = 5</code>를 구합니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "<code>f(x) = 2x - 1</code>, <code>g(x) = x²</code>일 때, 파이썬 리스트 컴프리헨션 <code>[f(g(x)) for x in [-2, 0, 3]]</code>의 실행 결과는?",
    "choices": [
      "[7, -1, 17]",
      "[-9, -1, 17]",
      "[25, 1, 25]",
      "[7, 1, 17]"
    ],
    "answer": 0,
    "okMsg": "g(-2)=4 → f(4)=7, g(0)=0 → f(0)=-1, g(3)=9 → f(9)=17!",
    "explanationHtml": "각 원소를 <code>g(x) = x²</code>에 먼저 통과시키면 <code>[4, 0, 9]</code>이고, 이를 <code>f(x) = 2x - 1</code>에 넣으면 <code>[7, -1, 17]</code>입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "부표 교란 함수가 <code>encode(x, y) = (2x + 3, -y + 5)</code>일 때, 교란된 좌표 <code>(11, 2)</code>를 원래 좌표로 복원하는 역함수 <code>decode(11, 2)</code>의 결과는?",
    "choices": [
      "(4, 3)",
      "(4, -3)",
      "(7, 3)",
      "(25, 3)"
    ],
    "answer": 0,
    "okMsg": "2x + 3 = 11 → x = 4, -y + 5 = 2 → y = 3이므로 (4, 3)!",
    "explanationHtml": "역함수는 <code>decode(u, v) = ((u - 3)/2, 5 - v)</code>입니다. <code>(11, 2)</code>를 대입하면 <code>((11 - 3)/2, 5 - 2) = (4, 3)</code>입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "두 함수 <code>f(x) = 3x + 2</code>와 <code>g(x) = (x - 2) / 3</code>을 합성한 <code>f(g(x))</code>와 <code>g(f(x))</code>가 모든 실수 <code>x</code>에 대해 반환하는 값은?",
    "choices": [
      "둘 다 0",
      "둘 다 1",
      "둘 다 x (항등함수)",
      "f(g(x)) = x, g(f(x)) = 3x"
    ],
    "answer": 2,
    "okMsg": "서로 역함수 관계이므로 어느 순서로 합성해도 입력 x가 그대로 반환됩니다!",
    "explanationHtml": "<code>f(g(x)) = 3((x - 2)/3) + 2 = x</code>이고 <code>g(f(x)) = ((3x + 2) - 2)/3 = x</code>이므로 둘 다 항등함수 <code>x</code>입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "2차원 벡터 <code>u = (2, 6)</code>와 <code>v = (4, -2)</code>의 합 <code>u + v</code>는?",
    "choices": [
      "(6, 4)",
      "(6, 8)",
      "(-2, 8)",
      "(8, -12)"
    ],
    "answer": 0,
    "okMsg": "(2 + 4, 6 + (-2)) = (6, 4)!",
    "explanationHtml": "벡터 덧셈은 같은 자리 성분끼리 더합니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "벡터 <code>v = (2, -5)</code>에 스칼라 <code>3</code>을 곱한 <code>3·v</code>는?",
    "choices": [
      "(5, -2)",
      "(6, -15)",
      "(6, -5)",
      "(2, -15)"
    ],
    "answer": 1,
    "okMsg": "모든 성분에 똑같이 3을 곱합니다: (6, -15)!",
    "explanationHtml": "스칼라배 <code>s·(x, y) = (sx, sy)</code>입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "벡터 <code>v = (3, -4)</code>에 스칼라 <code>-1</code>을 곱하면 기하학적으로 어떻게 변하는가?",
    "choices": [
      "길이가 0이 된다",
      "길이는 그대로이고 방향만 정반대(180°)로 뒤집힌다",
      "90° 회전한다",
      "x좌표만 바뀐다"
    ],
    "answer": 1,
    "okMsg": "-1을 곱하면 길이는 유지되고 방향이 180° 반전됩니다!",
    "explanationHtml": "<code>-1·(3, -4) = (-3, 4)</code>로 원점 대칭인 반대 방향 화살표가 됩니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "벡터 <code>(4, 3)</code>의 길이(노름)는?",
    "choices": [
      "5",
      "7",
      "12",
      "25"
    ],
    "answer": 0,
    "okMsg": "√(4² + 3²) = √25 = 5!",
    "explanationHtml": "피타고라스 정리로 <code>√(16 + 9) = 5</code>입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "벡터 <code>u</code>와 <code>v</code>의 덧셈을 기하학적으로 그리는 방법은?",
    "choices": [
      "두 화살표의 시작점을 겹쳐 두고 끝점끼리 직선으로 잇는다",
      "첫 화살표의 끝점(머리)에 둘째 화살표의 시작점(꼬리)을 잇는다",
      "두 화살표의 길이를 곱한 뒤 각도를 더해 새 화살표를 그린다",
      "두 화살표를 수직으로 세운 뒤 대각선의 중점을 원점과 잇는다"
    ],
    "answer": 1,
    "okMsg": "꼬리-머리(tip-to-tail) 연결법!",
    "explanationHtml": "이동 화살표를 차례대로 이어 붙였을 때 처음 출발점에서 마지막 도착점까지 이은 화살표가 합벡터입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "출발점 <code>P = (3, 1)</code>에서 도착점 <code>M = (7, 4)</code>로 향하는 변위 벡터 <code>M - P</code>는?",
    "choices": [
      "(10, 5)",
      "(4, 3)",
      "(-4, -3)",
      "(3, 4)"
    ],
    "answer": 1,
    "okMsg": "도착점 - 출발점 = (7 - 3, 4 - 1) = (4, 3)!",
    "explanationHtml": "변위 벡터는 항상 <code>도착점 - 출발점</code>으로 계산합니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "두 점 <code>P = (3, 1)</code>과 <code>Q = (-2, 13)</code> 사이의 직선 거리는?",
    "choices": [
      "12",
      "13",
      "15",
      "17"
    ],
    "answer": 1,
    "okMsg": "Q - P = (-5, 12) → √(25 + 144) = √169 = 13!",
    "explanationHtml": "변위 벡터 <code>(-5, 12)</code>의 길이는 <code>√(25 + 144) = 13</code>입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "길이가 <code>1</code>인 벡터를 무엇이라 하며, 벡터 <code>v = (3, 4)</code>와 같은 방향의 단위벡터는?",
    "choices": [
      "영벡터, (0, 0)",
      "단위벡터, (3/5, 4/5)",
      "법선벡터, (4, 3)",
      "역벡터, (-3, -4)"
    ],
    "answer": 1,
    "okMsg": "자기 길이 5로 나누면 길이 1짜리 단위벡터 (3/5, 4/5)!",
    "explanationHtml": "단위벡터는 <code>v / |v| = (0.6, 0.8)</code>입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "비행선이 방향벡터 <code>u = (6, 8)</code> 방향으로 총 이동 거리 <code>15</code>만큼 비행했을 때, 실제 변위 벡터는?",
    "choices": [
      "(9, 12)",
      "(10, 12)",
      "(12, 9)",
      "(6, 8)"
    ],
    "answer": 0,
    "okMsg": "|u| = 10 → 단위벡터 (0.6, 0.8)에 거리 15를 곱하면 (9, 12)!",
    "explanationHtml": "<code>u = (6, 8)</code>의 길이는 <code>√(36 + 64) = 10</code>입니다. 단위벡터 <code>(0.6, 0.8)</code>에 스칼라 <code>15</code>를 곱하면 <code>(9, 12)</code>입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "세 벡터 <code>a = (2, -1)</code>, <code>b = (-1, 3)</code>, <code>c = (4, 3)</code>에 대해 선형결합 <code>x·a + y·b = c</code>를 만족하는 <code>(x, y)</code>는?",
    "choices": [
      "(2, 1)",
      "(3, 2)",
      "(2, 3)",
      "(4, 2)"
    ],
    "answer": 1,
    "okMsg": "2x - y = 4, -x + 3y = 3을 연립하면 x = 3, y = 2!",
    "explanationHtml": "성분별로 세우면 <code>2x - y = 4</code>, <code>-x + 3y = 3</code>입니다. 둘째 식의 2배를 더하면 <code>5y = 10</code> → <code>y = 2, x = 3</code>입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "극좌표 <code>(r, θ)</code>를 직교좌표 <code>(x, y)</code>로 변환하는 공식은?",
    "choices": [
      "(r sin θ, r cos θ)",
      "(r cos θ, r sin θ)",
      "(r tan θ, r)",
      "(r / cos θ, r / sin θ)"
    ],
    "answer": 1,
    "okMsg": "x = r·cos(θ), y = r·sin(θ)!",
    "explanationHtml": "빗변 길이가 <code>r</code>이고 각도가 <code>θ</code>인 직각삼각형에서 밑변은 <code>r cos θ</code>, 높이는 <code>r sin θ</code>입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "거리 <code>r = 10</code>, 각도 <code>θ = 60° (π/3)</code>인 극좌표의 직교좌표는?",
    "choices": [
      "(5, 5√3)",
      "(5√3, 5)",
      "(10, 10)",
      "(5, 5)"
    ],
    "answer": 0,
    "okMsg": "cos(60°) = 1/2, sin(60°) = √3/2 → (5, 5√3)!",
    "explanationHtml": "<code>x = 10 × 0.5 = 5</code>, <code>y = 10 × √3/2 = 5√3</code>입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "파이썬 <code>math.cos()</code>와 <code>math.sin()</code>에 각도를 넣을 때 반드시 사용해야 하는 단위는?",
    "choices": [
      "도(degree)",
      "라디안(radian)",
      "그라디안",
      "회전수"
    ],
    "answer": 1,
    "okMsg": "코드 삼각함수는 항상 라디안(도 × π / 180)을 사용합니다!",
    "explanationHtml": "<code>37°</code>를 그대로 넣으면 37라디안으로 계산되어 완전히 엉뚱한 값이 나옵니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "직교좌표 <code>(-1, 0)</code>에 대해 <code>atan2(0, -1)</code>이 반환하는 각도(라디안)는?",
    "choices": [
      "0",
      "π/2",
      "π",
      "-π/2"
    ],
    "answer": 2,
    "okMsg": "음의 x축 방향은 180° = π 라디안!",
    "explanationHtml": "<code>(-1, 0)</code>은 정서쪽(180°)이므로 <code>π</code>입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "점 <code>(1, 0)</code>을 시계 반대 방향으로 <code>90° (π/2)</code> 회전시키면?",
    "choices": [
      "(0, 1)",
      "(0, -1)",
      "(-1, 0)",
      "(1, 1)"
    ],
    "answer": 0,
    "okMsg": "(1, 0)을 반시계 90° 돌리면 북쪽 (0, 1)!",
    "explanationHtml": "<code>cos(90°) = 0, sin(90°) = 1</code>이므로 <code>(0, 1)</code>입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "직교좌표 <code>(x, y)</code>에서 각도를 복원할 때 <code>atan(y/x)</code> 대신 <code>atan2(y, x)</code>를 써야 하는 이유는?",
    "choices": [
      "atan2가 삼각함수 근사 테이블을 써서 연산 속도가 더 빠르기 때문",
      "y/x에서 부호 정보가 사라져 1·3사분면 등을 구별 못 하기 때문",
      "atan은 60분법 각도만 반환하고 라디안 출력을 지원하지 않기 때문",
      "atan2는 모든 사분면의 각도를 0~2π 양수 범위로만 반환하기 때문"
    ],
    "answer": 1,
    "okMsg": "(-4)/(-3) = (+4)/(+3)처럼 부호가 약분되는 함정을 막기 위해 atan2(y, x)를 씁니다!",
    "explanationHtml": "<code>atan2(y, x)</code>는 <code>x</code>와 <code>y</code>의 부호를 모두 보고 <code>-π ~ +π</code> 전 방향을 정확히 판별하며 <code>x = 0</code> 오류도 방지합니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "직교좌표 <code>(0, -5)</code>의 극좌표 <code>(r, θ)</code>는?",
    "choices": [
      "(5, π/2)",
      "(5, -π/2)",
      "(-5, π/2)",
      "(5, π)"
    ],
    "answer": 1,
    "okMsg": "길이 r = 5, 정남쪽 방향 θ = -π/2 (-90°)!",
    "explanationHtml": "길이는 항상 양수 <code>5</code>이고 아래쪽 방향은 <code>-π/2</code>입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "점 <code>(-3, -4)</code>를 <code>atan(-4 / -3)</code>으로 잘못 계산하면 어느 사분면 각도가 나오는가?",
    "choices": [
      "제1사분면 (+53.1°)",
      "제2사분면",
      "제3사분면 (-126.9°)",
      "제4사분면"
    ],
    "answer": 0,
    "okMsg": "음수끼리 약분되어 +4/3이 되므로 정반대인 제1사분면 각도가 나옵니다!",
    "explanationHtml": "실제 위치는 제3사분면(<code>-126.9°</code>)인데 <code>atan</code>은 제1사분면으로 오판합니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "점 <code>(√3, 1)</code>을 원점 기준으로 시계 반대 방향 <code>90°</code> 회전시킨 뒤 길이를 <code>2</code>배 확대한 직교좌표는?",
    "choices": [
      "(-1, √3)",
      "(-2, 2√3)",
      "(2, -2√3)",
      "(-2√3, 2)"
    ],
    "answer": 1,
    "okMsg": "극좌표 (2, 30°) → 회전·확대 (4, 120°) → (-2, 2√3)!",
    "explanationHtml": "<code>(√3, 1)</code>의 극좌표는 <code>(2, 30°)</code>입니다. <code>90°</code> 회전 후 길이를 2배 하면 <code>(4, 120°)</code>이므로 직교좌표는 <code>(4 cos 120°, 4 sin 120°) = (-2, 2√3)</code>입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "파이썬 <code>math.atan2(y, x)</code>의 반환 범위는 <code>(-π, π]</code>이다. 3사분면 점 <code>(-1, -1)</code>에 대해 <code>atan2(-1, -1)</code>이 반환하는 라디안 값은?",
    "choices": [
      "π / 4",
      "3π / 4",
      "-3π / 4",
      "5π / 4"
    ],
    "answer": 2,
    "okMsg": "반환 범위가 (-π, π]이므로 3사분면 대각선 방향은 -3π/4!",
    "explanationHtml": "<code>atan2(y, x)</code>는 3·4사분면 각도를 음수로 반환합니다. <code>(-1, -1)</code>은 <code>-135°</code>이므로 <code>-3π/4</code>입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "오른손 좌표계에서 엄지가 <code>+x</code>, 검지가 <code>+y</code>를 가리킬 때 중지가 가리키는 방향은?",
    "choices": [
      "-x",
      "-y",
      "+z",
      "-z"
    ],
    "answer": 2,
    "okMsg": "오른손 법칙: 엄지(+x), 검지(+y) → 중지(+z)!",
    "explanationHtml": "3D 그래픽스와 물리 표준은 오른손 좌표계를 사용합니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "3차원 벡터 <code>(2, 3, 1)</code>과 <code>(1, -1, 4)</code>의 합은?",
    "choices": [
      "(3, 2, 5)",
      "(3, 4, 5)",
      "(1, 4, -3)",
      "(2, -3, 4)"
    ],
    "answer": 0,
    "okMsg": "(2+1, 3-1, 1+4) = (3, 2, 5)!",
    "explanationHtml": "3차원 벡터 덧셈도 각 성분끼리 더합니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "3차원 벡터 <code>(2, 3, 6)</code>의 길이(노름)는?",
    "choices": [
      "5",
      "7",
      "11",
      "49"
    ],
    "answer": 1,
    "okMsg": "√(2² + 3² + 6²) = √(4 + 9 + 36) = √49 = 7!",
    "explanationHtml": "3차원 피타고라스 정리 <code>√(x² + y² + z²) = 7</code>입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "3D 벡터 <code>v = (1, -2, 3)</code>에 스칼라 <code>-2</code>를 곱한 결과는?",
    "choices": [
      "(-2, 4, -6)",
      "(-2, -4, -6)",
      "(2, -4, 6)",
      "(-1, -4, 1)"
    ],
    "answer": 0,
    "okMsg": "(-2×1, -2×(-2), -2×3) = (-2, 4, -6)!",
    "explanationHtml": "세 성분 모두에 <code>-2</code>를 곱합니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "원점에서 3차원 점 <code>(0, 0, -8)</code>까지의 거리는?",
    "choices": [
      "-8",
      "0",
      "8",
      "64"
    ],
    "answer": 2,
    "okMsg": "거리는 항상 0 이상! √(0 + 0 + 64) = 8!",
    "explanationHtml": "길이(노름)는 음수가 될 수 없으므로 <code>8</code>입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "두 3차원 점 <code>P = (1, 2, 3)</code>과 <code>A = (4, 6, 3)</code> 사이의 거리는?",
    "choices": [
      "3",
      "4",
      "5",
      "7"
    ],
    "answer": 2,
    "okMsg": "A - P = (3, 4, 0) → √(9 + 16 + 0) = 5!",
    "explanationHtml": "높이 <code>z</code>가 같고 <code>(3, 4, 0)</code>이므로 거리는 <code>5</code>입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "파이썬에서 2D, 3D, N차원 벡터를 차원에 상관없이 모두 더할 수 있는 일반화 코드는?",
    "choices": [
      "tuple(map(sum, zip(*vectors)))",
      "vectors[0] + vectors[1]",
      "list(sum(v) for v in vectors)",
      "[sum(vectors[i]) for i in n]"
    ],
    "answer": 0,
    "okMsg": "zip(*vectors)로 같은 자리 성분끼리 묶고 map(sum, ...)으로 합산!",
    "explanationHtml": "<code>zip(*vectors)</code>는 여러 튜플의 같은 인덱스 원소들을 묶어 차원 독립 연산을 가능하게 합니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "3D 벡터 <code>(1, 2, 2)</code>의 단위벡터는?",
    "choices": [
      "(1/3, 2/3, 2/3)",
      "(1/5, 2/5, 2/5)",
      "(1/9, 2/9, 2/9)",
      "(1, 1, 1)"
    ],
    "answer": 0,
    "okMsg": "길이가 √(1+4+4) = 3이므로 3으로 나눈 (1/3, 2/3, 2/3)!",
    "explanationHtml": "<code>|v| = 3</code>이므로 각 성분을 <code>3</code>으로 나눕니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "3차원 두 점 <code>A = (1, 2, -1)</code>, <code>B = (5, -2, 3)</code>의 중점 <code>M</code>에서 원점 <code>(0, 0, 0)</code>까지의 거리는?",
    "choices": [
      "√6",
      "3",
      "√10",
      "√14"
    ],
    "answer": 2,
    "okMsg": "중점 M = (3, 0, 1) → 원점 거리 √(3² + 0² + 1²) = √10!",
    "explanationHtml": "중점은 <code>M = ((1+5)/2, (2-2)/2, (-1+3)/2) = (3, 0, 1)</code>입니다. 원점에서의 거리는 <code>√(9 + 0 + 1) = √10</code>입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "3차원 벡터 <code>v = (2, -1, k)</code>의 길이(노름)가 <code>3</code>이 되도록 하는 모든 실수 <code>k</code>의 곱은?",
    "choices": [
      "-9",
      "-4",
      "4",
      "9"
    ],
    "answer": 1,
    "okMsg": "4 + 1 + k² = 9 → k² = 4 → k = ±2 → 곱은 -4!",
    "explanationHtml": "<code>|v|² = 2² + (-1)² + k² = 5 + k² = 9</code>에서 <code>k² = 4</code>이므로 <code>k = -2, 2</code>, 두 값의 곱은 <code>-4</code>입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "두 3D 벡터 <code>u = (1, 2, 3)</code>과 <code>v = (4, -1, 2)</code>의 내적 <code>u · v</code>는?",
    "choices": [
      "8",
      "10",
      "12",
      "(4, -2, 6)"
    ],
    "answer": 0,
    "okMsg": "1×4 + 2×(-1) + 3×2 = 4 - 2 + 6 = 8!",
    "explanationHtml": "내적은 같은 자리 성분끼리 곱해 모두 더한 <strong>스칼라(숫자 하나)</strong>입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "두 0이 아닌 벡터 <code>u</code>와 <code>v</code>의 내적 <code>u · v = 0</code>일 때 두 벡터의 위치 관계는?",
    "choices": [
      "같은 방향(0°)",
      "정확히 수직(90° 직교)",
      "정반대 방향(180°)",
      "45° 각도"
    ],
    "answer": 1,
    "okMsg": "cos(90°) = 0이므로 내적이 0이면 두 벡터는 수직(직교)!",
    "explanationHtml": "<code>u · v = |u||v|cos(θ) = 0</code>에서 <code>θ = 90°</code>입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "두 벡터의 내적 <code>u · v</code>가 음수(<code>&lt; 0</code>)일 때 사잇각 <code>θ</code>의 범위는?",
    "choices": [
      "0° ≤ θ < 90° (예각)",
      "θ = 90° (직각)",
      "90° < θ ≤ 180° (둔각·반대쪽)",
      "알 수 없다"
    ],
    "answer": 2,
    "okMsg": "cos(θ) < 0이면 둔각(90° 초과), 즉 서로 등을 돌린 방향!",
    "explanationHtml": "내적 부호가 양수면 예각, 0이면 직각, 음수면 둔각입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "내적의 기하학적 공식으로 올바른 것은?",
    "choices": [
      "u · v = |u| · |v| · sin(θ)",
      "u · v = |u| · |v| · cos(θ)",
      "u · v = |u| + |v| · cos(θ)",
      "u · v = |u| · |v| · tan(θ)"
    ],
    "answer": 1,
    "okMsg": "내적 = |u|·|v|·cos(θ)!",
    "explanationHtml": "외적의 크기에 <code>sin(θ)</code>, 내적에 <code>cos(θ)</code>가 붙습니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "벡터 <code>v</code> 자기 자신과의 내적 <code>v · v</code>는 무엇과 같은가?",
    "choices": [
      "|v|",
      "|v|² (길이의 제곱)",
      "0",
      "2|v|"
    ],
    "answer": 1,
    "okMsg": "x² + y² + z² = |v|²!",
    "explanationHtml": "자기 자신과의 사잇각은 <code>0°</code>(<code>cos 0° = 1</code>)이므로 <code>|v|²</code>입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "두 벡터 <code>u = (1, 2, 2)</code>와 <code>v = (2, -1, 0)</code>의 내적 값과 관계는?",
    "choices": [
      "0, 서로 수직이다",
      "4, 같은 방향이다",
      "-4, 반대 방향이다",
      "2, 예각이다"
    ],
    "answer": 0,
    "okMsg": "1×2 + 2×(-1) + 2×0 = 0 → 정확히 수직!",
    "explanationHtml": "내적이 <code>0</code>이므로 두 벡터는 90° 직교합니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "<code>u = (1, 1, 0)</code>와 <code>v = (2, 0, 0)</code>의 사잇각 <code>θ</code>는?",
    "choices": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "answer": 1,
    "okMsg": "cos θ = 2 / (√2 × 2) = 1/√2 → θ = 45°!",
    "explanationHtml": "<code>u · v = 2</code>, <code>|u| = √2</code>, <code>|v| = 2</code>이므로 <code>cos θ = 1/√2</code> → <code>45°</code>입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "파이썬에서 차원에 무관한 내적 함수 <code>dot(u, v)</code>로 올바른 것은?",
    "choices": [
      "sum(c1 * c2 for c1, c2 in zip(u, v))",
      "tuple(c1 * c2 for c1, c2 in zip(u, v))",
      "sum(u) * sum(v)",
      "u * v"
    ],
    "answer": 0,
    "okMsg": "zip(u, v)로 짝지어 곱한 뒤 sum으로 합산!",
    "explanationHtml": "스칼라 합계를 반환해야 하므로 <code>sum(c1 * c2 for c1, c2 in zip(u, v))</code>입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "두 3D 벡터 <code>u = (2, k, -1)</code>과 <code>v = (k, -3, 2)</code>가 서로 수직일 때, 실수 <code>k</code>의 값은?",
    "choices": [
      "-2",
      "-1",
      "1",
      "2"
    ],
    "answer": 0,
    "okMsg": "u·v = 2k - 3k - 2 = 0 → k = -2!",
    "explanationHtml": "수직 조건 <code>u · v = 0</code>에 대입하면 <code>2k - 3k - 2 = -k - 2 = 0</code>이므로 <code>k = -2</code>입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "2D 벡터 <code>v = (4, 3)</code>을 방향벡터 <code>d = (3, 4)</code> 위로 정사영(Projection)했을 때, 정사영 벡터의 길이는?",
    "choices": [
      "3.6",
      "4.2",
      "4.8",
      "5.0"
    ],
    "answer": 2,
    "okMsg": "정사영 길이 = (v · d) / |d| = (12 + 12) / 5 = 24/5 = 4.8!",
    "explanationHtml": "벡터 <code>v</code>의 <code>d</code> 방향 성분 길이는 <code>|v · d| / |d| = |4×3 + 3×4| / √(3² + 4²) = 24 / 5 = 4.8</code>입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "두 3D 벡터 <code>u</code>와 <code>v</code>의 외적 <code>u × v</code>의 결과는 무엇인가?",
    "choices": [
      "스칼라 숫자 하나",
      "u와 v 모두에 수직인 새로운 3D 벡터(법선 벡터)",
      "2D 벡터",
      "항상 영벡터"
    ],
    "answer": 1,
    "okMsg": "내적은 스칼라, 외적은 두 벡터에 동시에 수직인 새 3D 벡터!",
    "explanationHtml": "외적 <code>u × v</code>는 <code>u, v</code>가 만드는 평면에 수직인 법선 벡터를 생성합니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "표준 기저벡터 <code>(1, 0, 0) × (0, 1, 0)</code>의 결과는?",
    "choices": [
      "(0, 0, 1)",
      "(0, 0, -1)",
      "(1, 1, 0)",
      "0"
    ],
    "answer": 0,
    "okMsg": "x축 × y축 = +z축 (0, 0, 1)!",
    "explanationHtml": "오른손 법칙에 의해 <code>(0, 0, 1)</code>입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "외적에서 순서를 바꾼 <code>v × u</code>와 원래 <code>u × v</code>의 관계는?",
    "choices": [
      "서로 같다",
      "부호가 정반대이다: v × u = -(u × v)",
      "길이가 2배가 된다",
      "서로 수직이다"
    ],
    "answer": 1,
    "okMsg": "외적은 순서를 바꾸면 방향이 180° 뒤집힙니다(반교환법칙)!",
    "explanationHtml": "<code>(0, 1, 0) × (1, 0, 0) = (0, 0, -1)</code>처럼 부호가 반전됩니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "외적 벡터의 길이 <code>|u × v| = |u|·|v|·sin(θ)</code>의 기하학적 의미는?",
    "choices": [
      "두 벡터 사이의 거리",
      "두 벡터가 만드는 평행사변형의 넓이",
      "두 벡터의 합 길이",
      "삼각형의 둘레"
    ],
    "answer": 1,
    "okMsg": "|u × v| = 평행사변형 넓이! (삼각형 넓이는 그 절반)",
    "explanationHtml": "따라서 두 벡터가 나란하면(<code>θ = 0°</code>) 외적은 영벡터 <code>(0, 0, 0)</code>이 됩니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "평행한 두 3D 벡터 <code>u = (1, 2, 3)</code>과 <code>v = (2, 4, 6)</code>의 외적 <code>u × v</code>는?",
    "choices": [
      "(0, 0, 0)",
      "(1, 2, 3)",
      "(2, 8, 18)",
      "(1, 1, 1)"
    ],
    "answer": 0,
    "okMsg": "평행한 두 벡터는 사잇각이 0°(sin 0° = 0)이므로 외적이 영벡터 (0, 0, 0)!",
    "explanationHtml": "납작하게 찌그러져 넓이가 0이므로 외적 결과는 <code>(0, 0, 0)</code>입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>u = (2, 0, 0)</code>, <code>v = (0, 3, 0)</code>일 때 외적 <code>u × v</code>와 평행사변형 넓이는?",
    "choices": [
      "(0, 0, 6), 넓이 6",
      "(0, 0, 5), 넓이 5",
      "(2, 3, 0), 넓이 6",
      "(0, 0, -6), 넓이 6"
    ],
    "answer": 0,
    "okMsg": "(0, 0, 2×3 - 0) = (0, 0, 6), 넓이 = 6!",
    "explanationHtml": "길이가 <code>6</code>이므로 평행사변형 넓이 <code>6</code>(삼각형 넓이 <code>3</code>)입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "3D 그래픽스 렌더링에서 삼각형 면의 밝기(음영·Shading)를 계산할 때 사용하는 연산은?",
    "choices": [
      "면의 법선 벡터와 광원 벡터의 내적",
      "법선 벡터와 광원 벡터의 덧셈",
      "두 벡터의 뺄셈",
      "꼭짓점 좌표의 곱"
    ],
    "answer": 0,
    "okMsg": "단위 법선 벡터와 단위 광원 벡터의 내적이 클수록 빛을 정면으로 받아 밝아집니다!",
    "explanationHtml": "내적이 1이면 정면 최대 밝기, 0 이하면 그림자(어두움)로 처리합니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "3D 렌더링에서 카메라 뒤쪽을 향하는 삼각형을 그리지 않고 건너뛰는 기법(뒷면 제거)의 판별 기준은?",
    "choices": [
      "법선 벡터의 시선 방향 성분이 0 이하인 면을 제외한다",
      "삼각형의 투영 넓이가 픽셀 임계값 미만인 면을 제외한다",
      "카메라 좌표계에서 x좌표 평균이 음수인 면을 제외한다",
      "법선 벡터와 광원 벡터의 외적 크기가 0인 면을 제외한다"
    ],
    "answer": 0,
    "okMsg": "법선이 우리 눈 쪽(+z)을 보는 앞면만 그리고, 등을 돌린 뒷면은 제외!",
    "explanationHtml": "백페이스 컬링(Backface Culling)은 보이지 않는 뒷면 연산을 절약하고 겹침 오류를 막습니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "3차원 세 꼭짓점 <code>A(0, 0, 0)</code>, <code>B(2, 0, 0)</code>, <code>C(0, 3, 4)</code>로 이루어진 삼각형 <code>ABC</code>의 넓이는?",
    "choices": [
      "5",
      "6",
      "10",
      "12"
    ],
    "answer": 0,
    "okMsg": "AB × AC = (0, -8, 6), 길이 10 → 삼각형 넓이는 절반인 5!",
    "explanationHtml": "<code>AB = (2, 0, 0)</code>, <code>AC = (0, 3, 4)</code>의 외적은 <code>(0, -8, 6)</code>이고 크기는 <code>√(64 + 36) = 10</code>입니다. 삼각형 넓이는 평행사변형의 절반인 <code>5</code>입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "두 3D 벡터 <code>u = (1, 2, 0)</code>과 <code>v = (0, 1, 2)</code> 모두에 수직인 외적 벡터 <code>u × v</code>는?",
    "choices": [
      "(4, -2, 1)",
      "(-4, 2, -1)",
      "(4, 2, 1)",
      "(2, -4, 1)"
    ],
    "answer": 0,
    "okMsg": "(2·2 - 0·1, 0·0 - 1·2, 1·1 - 2·0) = (4, -2, 1)!",
    "explanationHtml": "외적 공식 <code>(u_y v_z - u_z v_y, u_z v_x - u_x v_z, u_x v_y - u_y v_x)</code>에 대입하면 <code>(4, -2, 1)</code>입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "어떤 변환 <code>T</code>가 선형변환(Linear Transformation)이 되기 위한 두 가지 필수 조건은?",
    "choices": [
      "T(u+v)=T(u)+T(v) 와 T(s·v)=s·T(v)",
      "T(u·v)=T(u)·T(v) 와 T(0)=1",
      "‖T(v)‖=‖v‖ 와 T(u+v)=T(u)+T(v)",
      "T(u)·T(v)=u·v 와 det(T)=1"
    ],
    "answer": 0,
    "okMsg": "덧셈 보존과 스칼라배 보존 두 가지!",
    "explanationHtml": "이 두 조건을 만족하면 원점이 고정되고 직선과 평행선이 그대로 유지됩니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "다음 중 <strong>선형변환이 아닌 것</strong>은?",
    "choices": [
      "T(x, y) = (2x + y, x - y)",
      "T(x, y) = (-y + 2x, 3x - y)",
      "T(x, y) = (2x + y + 1, x - y + 3)",
      "T(x, y) = (3x - 2y, 4x + y)"
    ],
    "answer": 2,
    "okMsg": "상수항 +1, +3이 붙어 T(0, 0) = (1, 3) ≠ (0, 0)이므로 비선형!",
    "explanationHtml": "선형변환은 반드시 <code>T(0, 0) = (0, 0)</code>을 만족해야 합니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "3차원 선형변환 하나를 완전히 결정하기 위해 알아야 하는 벡터의 최소 개수는?",
    "choices": [
      "1개",
      "2개",
      "3개 (기저벡터 e₁, e₂, e₃의 도착지)",
      "무한 개"
    ],
    "answer": 2,
    "okMsg": "3차원 표준 기저벡터 3개의 도착지만 알면 우주 모든 점의 이동이 결정됩니다!",
    "explanationHtml": "<code>T(x, y, z) = x·T(e₁) + y·T(e₂) + z·T(e₃)</code>입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "다음 변환 중 기하학적으로 선형변환에 해당하지 않는 것은?",
    "choices": [
      "원점 중심 회전",
      "원점 기준 2배 확대",
      "x축 대칭 반사",
      "모든 점을 오른쪽으로 5칸 평행이동"
    ],
    "answer": 3,
    "okMsg": "평행이동은 원점을 (5, 0)으로 옮겨 버리므로 2D에서는 선형변환이 아닙니다!",
    "explanationHtml": "회전·확대·축소·반사·전단은 원점을 고정하는 선형변환이지만, 평행이동은 아닙니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>e₁ = (1, 0, 0), e₂ = (0, 1, 0), e₃ = (0, 0, 1)</code>을 무엇이라 부르는가?",
    "choices": [
      "표준 기저벡터",
      "영벡터",
      "고유벡터",
      "법선벡터"
    ],
    "answer": 0,
    "okMsg": "각 좌표축 방향의 길이 1짜리 기본 화살표 = 표준 기저벡터!",
    "explanationHtml": "모든 3D 벡터는 표준 기저벡터의 선형결합으로 표현됩니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "선형변환 <code>T</code>에서 표준 기저벡터 <code>e₁ = (1, 0)</code>이 <code>(2, 1)</code>로, <code>e₂ = (0, 1)</code>이 <code>(-1, 3)</code>으로 이동할 때, <code>T(4, 2)</code>의 값은?",
    "choices": [
      "(6, 10)",
      "(8, 6)",
      "(4, 8)",
      "(10, 6)"
    ],
    "answer": 0,
    "okMsg": "4·(2, 1) + 2·(-1, 3) = (8-2, 4+6) = (6, 10)!",
    "explanationHtml": "<code>(4, 2) = 4e₁ + 2e₂</code>이므로 선형성에 의해 <code>4T(e₁) + 2T(e₂) = (6, 10)</code>입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "<code>T(x, y) = (x², y)</code>가 선형변환이 아닌 이유는?",
    "choices": [
      "원점 (0, 0)을 다시 원점으로 보내지 못하기 때문",
      "스칼라배 조건 T(2v)=2T(v)를 어기기 때문",
      "x가 음수일 때 출력 좌표의 부호가 바뀌기 때문",
      "입력 벡터의 차원과 출력 벡터의 차원이 달라지기 때문"
    ],
    "answer": 1,
    "okMsg": "T(2, 0) = (4, 0) ≠ 2·T(1, 0) = (2, 0)!",
    "explanationHtml": "제곱처럼 직선을 곡선으로 휘게 만드는 변환은 선형변환이 아닙니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "선형변환을 거친 뒤에도 반드시 유지되는 기하학적 성질이 <strong>아닌</strong> 것은?",
    "choices": [
      "모든 직선은 변환 뒤에도 직선으로 유지된다",
      "서로 평행한 직선은 평행선으로 유지된다",
      "좌표 공간의 원점은 원점에 그대로 고정된다",
      "모든 벡터의 길이는 변환 뒤에도 변하지 않는다"
    ],
    "answer": 3,
    "okMsg": "확대·축소 선형변환은 길이를 바꿀 수 있습니다!",
    "explanationHtml": "회전이나 반사는 길이를 보존하지만, 일반 선형변환은 길이를 늘리거나 줄일 수 있습니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "선형변환 <code>T</code>가 <code>T(1, 1) = (3, 1)</code>이고 <code>T(1, -1) = (1, 5)</code>를 만족할 때, <code>T(1, 0)</code>의 값은?",
    "choices": [
      "(1, 2)",
      "(2, 3)",
      "(4, 6)",
      "(2, -2)"
    ],
    "answer": 1,
    "okMsg": "(1, 0) = 1/2[(1, 1) + (1, -1)]이므로 T(1, 0) = 1/2[(3, 1) + (1, 5)] = (2, 3)!",
    "explanationHtml": "선형성에 의해 <code>T(1, 0) = (1/2)[T(1, 1) + T(1, -1)] = (1/2)(4, 6) = (2, 3)</code>입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "2D 선형변환 <code>T</code>가 기저벡터 <code>e₁ = (1, 0)</code>을 <code>(3, 0)</code>으로, <code>e₂ = (0, 1)</code>을 <code>(1, 2)</code>로 보낼 때, 넓이가 <code>5</code>인 도형을 <code>T</code>로 변환한 뒤의 넓이는?",
    "choices": [
      "10",
      "15",
      "25",
      "30"
    ],
    "answer": 3,
    "okMsg": "행렬식 |det([[3, 1], [0, 2]])| = 6배 확대되므로 5 × 6 = 30!",
    "explanationHtml": "선형변환의 넓이 배율은 행렬식의 절댓값 <code>|3×2 - 1×0| = 6</code>입니다. 따라서 변환 후 넓이는 <code>5 × 6 = 30</code>입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "선형변환 <code>T</code>를 행렬 <code>M</code>으로 적을 때, 행렬의 각 <strong>세로 열(Column)</strong>에 들어가는 것은?",
    "choices": [
      "표준 기저벡터의 변환 결과 T(e₁), T(e₂), …",
      "변환 전 표준 기저벡터의 길이와 방향각을 나열한 스칼라",
      "입력 벡터의 각 성분을 제곱해 정규화한 단위벡터들",
      "변환 후 원점이 이동한 평행이동 좌표와 역행렬 계수 목록"
    ],
    "answer": 0,
    "okMsg": "1열 = T(e₁), 2열 = T(e₂), 3열 = T(e₃)!",
    "explanationHtml": "기저벡터 도착지들을 세로 열로 나란히 묶어 놓은 표가 바로 행렬입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "2D 평면을 시계 반대 방향으로 <code>90°</code> 회전시키는 2×2 행렬은?",
    "choices": [
      "[[0, -1], [1, 0]]",
      "[[0, 1], [-1, 0]]",
      "[[1, 0], [0, -1]]",
      "[[-1, 0], [0, 1]]"
    ],
    "answer": 0,
    "okMsg": "e₁=(1,0)→(0,1)을 1열에, e₂=(0,1)→(-1,0)을 2열에 세우면 [[0, -1], [1, 0]]!",
    "explanationHtml": "점 <code>(3, 2)</code>에 곱하면 <code>(-2, 3)</code>으로 정확히 반시계 90° 회전합니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "행렬 <code>[[2, 0], [0, 2]]</code>를 어떤 2D 벡터 <code>(x, y)</code>에 곱하면 어떤 변환이 일어나는가?",
    "choices": [
      "90° 회전",
      "길이를 2배로 확대",
      "x축 대칭",
      "오른쪽으로 2칸 이동"
    ],
    "answer": 1,
    "okMsg": "(2x, 2y) → 모든 방향 2배 확대!",
    "explanationHtml": "대각 성분이 모두 <code>2</code>인 스칼라 행렬은 2배 확대 변환입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "행렬 <code>[[1, 2], [3, 4]]</code>와 벡터 <code>(1, 0)</code>의 곱은?",
    "choices": [
      "(1, 3)",
      "(1, 2)",
      "(2, 4)",
      "(3, 4)"
    ],
    "answer": 0,
    "okMsg": "표준 기저벡터 (1, 0)을 곱하면 언제나 행렬의 첫 번째 세로 열 (1, 3)이 튀어나옵니다!",
    "explanationHtml": "<code>1×1 + 2×0 = 1</code>, <code>3×1 + 4×0 = 3</code>입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "행렬 <code>[[1, 2], [3, 4]]</code>와 벡터 <code>(0, 1)</code>의 곱은?",
    "choices": [
      "(1, 3)",
      "(2, 4)",
      "(1, 2)",
      "(3, 4)"
    ],
    "answer": 1,
    "okMsg": "(0, 1)을 곱하면 행렬의 두 번째 세로 열 (2, 4)가 그대로 나옵니다!",
    "explanationHtml": "<code>1×0 + 2×1 = 2</code>, <code>3×0 + 4×1 = 4</code>입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "행렬 <code>M = [[1, 0, 2], [0, 3, 1], [2, -1, 0]]</code>와 벡터 <code>v = (2, -1, 3)</code>의 곱 <code>M·v</code>는?",
    "choices": [
      "(8, 0, 5)",
      "(6, 0, 3)",
      "(8, -3, 5)",
      "(4, 0, 5)"
    ],
    "answer": 0,
    "okMsg": "각 행과의 내적: (2+0+6, 0-3+3, 4+1+0) = (8, 0, 5)!",
    "explanationHtml": "행 관점(내적)으로 풀어도, 열 관점(선형결합)으로 풀어도 <code>(8, 0, 5)</code>입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "행렬-벡터 곱 <code>M·v</code>를 파이썬 코드 한 줄로 구현한 것으로 올바른 것은?",
    "choices": [
      "tuple(dot(row, v) for row in M)",
      "tuple(row + v for row in M)",
      "tuple(dot(M, x) for x in v)",
      "tuple(sum(M) * x for x in v)"
    ],
    "answer": 0,
    "okMsg": "행렬의 각 가로 행(row)과 벡터 v의 내적(dot)을 차례로 구합니다!",
    "explanationHtml": "<code>tuple(dot(row, v) for row in M)</code>는 임의 차원 행렬-벡터 곱을 계산합니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "행렬-벡터 곱 <code>M·v</code>를 '열(Column) 관점'으로 해석한 올바른 설명은?",
    "choices": [
      "v의 각 성분을 열벡터의 가중치로 곱해 더한 선형결합이다",
      "각 행의 원소를 모두 더한 뒤 v의 대응 성분을 곱한 벡터이다",
      "첫째 열과 마지막 열의 외적을 구한 뒤 v의 크기를 곱한다",
      "행렬의 열벡터들을 서로 내적해 얻은 스칼라를 v에 곱한다"
    ],
    "answer": 0,
    "okMsg": "M·(x, y, z) = x·col₁ + y·col₂ + z·col₃!",
    "explanationHtml": "열 관점은 선형변환의 기하학을 이해할 때, 행 관점은 내적 계산과 코딩에 매우 유용합니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "2×2 행렬 <code>M</code>에 대해 <code>M · (1, 0) = (2, 3)</code>이고 <code>M · (0, 1) = (-1, 4)</code>일 때, <code>M · (3, -2)</code>의 결과는?",
    "choices": [
      "(4, 1)",
      "(8, 1)",
      "(8, 17)",
      "(4, 17)"
    ],
    "answer": 1,
    "okMsg": "열 관점 선형결합: 3(2, 3) - 2(-1, 4) = (8, 1)!",
    "explanationHtml": "행렬-벡터 곱의 열 관점에 따라 <code>M · (3, -2) = 3·(2, 3) + (-2)·(-1, 4) = (6 + 2, 9 - 8) = (8, 1)</code>입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "행렬 <code>A = [[1, 2], [3, 6]]</code>에 대해 <code>A · v = (0, 0)</code>을 만족하는 영벡터가 아닌 벡터 <code>v</code>는?",
    "choices": [
      "(1, 2)",
      "(2, -1)",
      "(2, 1)",
      "(1, -2)"
    ],
    "answer": 1,
    "okMsg": "x + 2y = 0을 만족하는 v = (2, -1)!",
    "explanationHtml": "<code>A · (x, y) = (x + 2y, 3x + 6y) = (0, 0)</code>이 되려면 <code>x = -2y</code>여야 하므로 <code>(2, -1)</code>이 해입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "벡터 <code>v</code>에 먼저 변환 <code>B</code>를 적용하고, 그 결과에 변환 <code>A</code>를 적용하는 합성 변환의 행렬 표기는?",
    "choices": [
      "B · A",
      "A · B",
      "A + B",
      "A / B"
    ],
    "answer": 1,
    "okMsg": "오른쪽 B가 v와 먼저 만나고 그다음 왼쪽 A가 곱해지므로 A · B!",
    "explanationHtml": "<code>A(B(v)) = (A · B)v</code>입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "행렬 곱셈 <code>C = A · B</code>에서 결과 행렬의 <code>i</code>행 <code>j</code>열 성분 계산법은?",
    "choices": [
      "A의 i행과 B의 j열의 내적",
      "A의 i행과 B의 j행의 곱",
      "A의 i열과 B의 j행의 합",
      "같은 자리 원소끼리의 곱"
    ],
    "answer": 0,
    "okMsg": "항상 앞 행렬의 가로 행(row) × 뒤 행렬의 세로 열(col) 내적!",
    "explanationHtml": "<code>C[i][j] = dot(row_i(A), col_j(B))</code>입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "행렬 곱셈의 교환법칙에 대한 올바른 설명은?",
    "choices": [
      "정방행렬이면 곱셈 순서와 무관하게 A·B = B·A이다",
      "일반적으로 A·B ≠ B·A이며 순서에 따라 결과가 달라진다",
      "2×2 저차원 행렬에서는 곱셈의 교환법칙이 성립한다",
      "두 행렬의 순서를 바꾸면 부호만 반대인 -(B·A)가 된다"
    ],
    "answer": 1,
    "okMsg": "회전 후 밀림과 밀림 후 회전은 다르므로 일반적으로 A·B ≠ B·A!",
    "explanationHtml": "행렬 곱셈은 비가환적입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "어떤 행렬 <code>A</code>에 곱해도 자기 자신 <code>A</code>가 그대로 나오는 3×3 항등행렬 <code>I</code>의 형태는?",
    "choices": [
      "모든 행과 열의 원소가 전부 1로 채워진 행렬",
      "주대각선만 1이고 나머지는 모두 0인 행렬",
      "부대각선 원소만 1이고 나머지는 0인 행렬",
      "첫 행과 첫 열만 1이고 나머지는 0인 행렬"
    ],
    "answer": 1,
    "okMsg": "대각선만 1, 나머지 0인 행렬 I!",
    "explanationHtml": "<code>A · I = I · A = A</code>가 성립합니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>[[1, 0], [0, 1]] · [[5, 7], [-2, 3]]</code>의 결과는?",
    "choices": [
      "[[5, 7], [-2, 3]]",
      "[[1, 0], [0, 1]]",
      "[[6, 7], [-2, 4]]",
      "[[0, 0], [0, 0]]"
    ],
    "answer": 0,
    "okMsg": "항등행렬 I를 곱하면 원래 행렬 그대로!",
    "explanationHtml": "항등행렬은 숫자 곱셈의 <code>1</code>과 같은 역할을 합니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "<code>A = [[1, 2], [0, 1]]</code>, <code>B = [[0, -1], [1, 0]]</code>일 때 <code>A · B</code>는?",
    "choices": [
      "[[2, -1], [1, 0]]",
      "[[0, -1], [1, 2]]",
      "[[0, -2], [0, 0]]",
      "[[1, -1], [1, 1]]"
    ],
    "answer": 0,
    "okMsg": "1행·1열=2, 1행·2열=-1, 2행·1열=1, 2행·2열=0 → [[2, -1], [1, 0]]!",
    "explanationHtml": "반면 <code>B · A = [[0, -1], [1, 2]]</code>로 완전히 다릅니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "파이썬에서 행렬 <code>b</code>의 세로 열(Column) 목록을 한 줄로 추출하는 트릭은?",
    "choices": [
      "zip(*b)",
      "sum(b)",
      "reverse(b)",
      "b[0]"
    ],
    "answer": 0,
    "okMsg": "zip(*b)는 행들을 세로로 묶어 전치(열 추출)해 줍니다!",
    "explanationHtml": "<code>tuple(tuple(dot(row, col) for col in zip(*b)) for row in a)</code>로 행렬 곱을 구현합니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "3D 애니메이션에서 변환 행렬 100개를 점 10,000개에 연달아 적용할 때 가장 빠른 방법은?",
    "choices": [
      "점 10,000개마다 변환 행렬 100개를 순서대로 매번 곱한다",
      "행렬 100개를 미리 곱해 단일 행렬로 만든 뒤 점마다 1번 곱한다",
      "변환 행렬 100개를 성분별로 모두 더해 평균 행렬을 점에 곱한다",
      "점 10,000개를 하나의 행렬로 더한 뒤 역행렬 100개를 차례로 곱한다"
    ],
    "answer": 1,
    "okMsg": "행렬 곱의 결합법칙 덕분에 100개 행렬을 1개로 미리 합쳐 연산량을 획기적으로 줄입니다!",
    "explanationHtml": "실시간 3D 그래픽 엔진의 핵심 최적화 원리입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "<code>x</code>축 대칭 행렬 <code>S = [[1, 0], [0, -1]]</code>과 반시계 <code>90°</code> 회전 행렬 <code>R = [[0, -1], [1, 0]]</code>에 대해, 벡터 <code>v = (2, 3)</code>에 <strong>먼저 <code>R</code>을 적용한 뒤 <code>S</code>를 적용</strong>한 <code>S · R · v</code>는?",
    "choices": [
      "(-3, -2)",
      "(-3, 2)",
      "(3, 2)",
      "(3, -2)"
    ],
    "answer": 0,
    "okMsg": "R·(2, 3) = (-3, 2) → S·(-3, 2) = (-3, -2)!",
    "explanationHtml": "먼저 회전하면 <code>R · (2, 3) = (-3, 2)</code>이고, 여기에 <code>x</code>축 대칭 <code>S</code>를 적용하면 <code>(-3, -2)</code>입니다. 순서를 바꾸면 <code>(3, 2)</code>로 달라집니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "전단(Shear) 행렬 <code>A = [[1, 1], [0, 1]]</code>을 세 번 곱한 <code>A³</code>은?",
    "choices": [
      "[[1, 1], [0, 1]]",
      "[[1, 3], [0, 1]]",
      "[[1, 3], [3, 1]]",
      "[[3, 3], [0, 3]]"
    ],
    "answer": 1,
    "okMsg": "A² = [[1, 2], [0, 1]] → A³ = [[1, 3], [0, 1]]!",
    "explanationHtml": "<code>A² = [[1, 2], [0, 1]]</code>이고 한 번 더 곱하면 <code>A³ = [[1, 3], [0, 1]]</code>입니다. 기하학적으로 전단 이동이 3번 누적됩니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>2 × 3</code> 행렬이 나타내는 선형변환은 몇 차원 입력을 받아 몇 차원 출력을 뱉는가?",
    "choices": [
      "2차원 입력 → 3차원 출력",
      "3차원 입력 → 2차원 출력",
      "2차원 입력 → 2차원 출력",
      "3차원 입력 → 3차원 출력"
    ],
    "answer": 1,
    "okMsg": "m × n 행렬은 n차원 입력 → m차원 출력!",
    "explanationHtml": "열의 개수(3)가 입력 차원, 행의 개수(2)가 출력 차원입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "두 행렬의 곱 <code>A · B</code>가 가능하기 위한 크기 조건으로 올바른 것은?",
    "choices": [
      "두 행렬의 크기가 완전히 같아야 한다",
      "A의 열 개수와 B의 행 개수가 같아야 한다",
      "A의 행 개수와 B의 열 개수가 같아야 한다",
      "항상 가능하다"
    ],
    "answer": 1,
    "okMsg": "(m × k) · (k × n) = (m × n)! 안쪽 숫자 k가 일치해야 곱셈 가능!",
    "explanationHtml": "앞 행렬의 가로 길이(열 수)와 뒤 행렬의 세로 길이(행 수)가 같아야 내적이 가능합니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>2 × 3</code> 행렬과 <code>3 × 4</code> 행렬을 곱했을 때 결과 행렬의 크기는?",
    "choices": [
      "2 × 4",
      "3 × 3",
      "4 × 2",
      "곱셈 불가"
    ],
    "answer": 0,
    "okMsg": "(2 × 3) · (3 × 4) → 바깥쪽 숫자 2 × 4!",
    "explanationHtml": "안쪽 <code>3</code>이 맞물리고 바깥쪽 <code>2 × 4</code>가 결과 크기가 됩니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "2D 평면에서 평행이동 <code>(x + 5, y - 3)</code>을 행렬 곱셈으로 표현하기 위해 사용하는 기법은?",
    "choices": [
      "2×2 선형변환 행렬의 대각 원소에 이동량 5와 -3을 더한다",
      "동차좌표 (x, y, 1)로 올려 3×3 행렬을 곱한다",
      "입력 벡터와 이동 벡터 (5, -3)의 외적을 행렬로 표현한다",
      "2×2 회전 행렬을 전치한 뒤 원점 좌표를 (5, -3)으로 나눈다"
    ],
    "answer": 1,
    "okMsg": "차원을 1 올려 (x, y, 1)로 만들고 3×3 행렬을 곱하는 동차좌표 기법!",
    "explanationHtml": "3D에서는 <code>(x, y, z, 1)</code>로 올려 <code>4×4</code> 행렬을 사용합니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "3D 그래픽 엔진(OpenGL 등)이 3차원 물체의 회전·확대·평행이동을 한 번에 합성하기 위해 사용하는 행렬 크기는?",
    "choices": [
      "2 × 2",
      "3 × 3",
      "4 × 4",
      "5 × 5"
    ],
    "answer": 2,
    "okMsg": "3D 동차좌표 (x, y, z, 1)에는 4×4 행렬을 사용합니다!",
    "explanationHtml": "4×4 행렬 하나로 3D 회전, 스케일링, 평행이동, 원근 투영까지 합성할 수 있습니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "투영 행렬 <code>P = [[1, 0, 0], [0, 1, 0]]</code>을 3D 벡터 <code>(7, -2, 9)</code>에 곱한 결과는?",
    "choices": [
      "(7, -2)",
      "(-2, 9)",
      "(7, 9)",
      "(7, -2, 0)"
    ],
    "answer": 0,
    "okMsg": "z좌표 9를 떼고 2D 평면 좌표 (7, -2)로 투영!",
    "explanationHtml": "<code>1×7 = 7</code>, <code>1×(-2) = -2</code>로 2차원 벡터가 나옵니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "2D 점 <code>(x, y)</code>를 동쪽으로 <code>+5</code>, 남쪽으로 <code>-3</code> 평행이동시키는 3×3 동차좌표 행렬은?",
    "choices": [
      "[[1, 0, 5], [0, 1, -3], [0, 0, 1]]",
      "[[5, 0, 1], [0, -3, 1], [0, 0, 1]]",
      "[[1, 5, 0], [0, -3, 1], [0, 0, 1]]",
      "[[1, 0, -5], [0, 1, 3], [0, 0, 1]]"
    ],
    "answer": 0,
    "okMsg": "3열에 이동량 (5, -3, 1)을 배치하면 (x+5, y-3, 1)!",
    "explanationHtml": "곱해 보면 <code>(1·x + 0·y + 5·1, 0·x + 1·y - 3·1, 1) = (x+5, y-3, 1)</code>입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "동차좌표 행렬 <code>[[0, -1, 5], [1, 0, -3], [0, 0, 1]]</code>에 점 <code>(2, 1, 1)</code>을 곱한 결과의 2D 좌표는?",
    "choices": [
      "(4, -1)",
      "(7, -2)",
      "(-1, 2)",
      "(4, 1)"
    ],
    "answer": 0,
    "okMsg": "(0 - 1 + 5, 2 + 0 - 3, 1) = (4, -1, 1) → (4, -1)!",
    "explanationHtml": "90° 회전 <code>(-1, 2)</code> 후 <code>(+5, -3)</code> 이동한 <code>(4, -1)</code>과 정확히 일치합니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "2D 점 <code>(1, 0)</code>을 <strong>① x축으로 +2 평행이동 후 반시계 90° 회전</strong>한 좌표와, <strong>② 먼저 반시계 90° 회전 후 x축으로 +2 평행이동</strong>한 좌표는 각각?",
    "choices": [
      "① (0, 3), ② (2, 1)",
      "① (2, 1), ② (0, 3)",
      "둘 다 (2, 1)",
      "둘 다 (0, 3)"
    ],
    "answer": 0,
    "okMsg": "① (1,0)→(3,0)→(0,3), ② (1,0)→(0,1)→(2,1)!",
    "explanationHtml": "① 이동 후 회전: <code>(1, 0) → (3, 0) → (0, 3)</code>. ② 회전 후 이동: <code>(1, 0) → (0, 1) → (2, 1)</code>. 동차좌표 행렬 곱셈도 비가환입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "2D 점을 먼저 <code>x</code>축 방향으로 <code>2</code>배 확대(<code>S</code>)한 뒤 <code>(3, -1)</code>만큼 평행이동(<code>T</code>)하는 3×3 동차좌표 합성 행렬 <code>T · S</code>는?",
    "choices": [
      "[[2, 0, 3], [0, 1, -1], [0, 0, 1]]",
      "[[2, 0, 6], [0, 1, -1], [0, 0, 1]]",
      "[[1, 0, 3], [0, 2, -1], [0, 0, 1]]",
      "[[2, 3, 0], [0, 1, -1], [0, 0, 1]]"
    ],
    "answer": 0,
    "okMsg": "T·S는 확대(2배) 후 평행이동(+3, -1)이므로 [[2, 0, 3], [0, 1, -1], [0, 0, 1]]!",
    "explanationHtml": "<code>T = [[1, 0, 3], [0, 1, -1], [0, 0, 1]]</code>과 <code>S = [[2, 0, 0], [0, 1, 0], [0, 0, 1]]</code>을 곱하면 <code>[[2, 0, 3], [0, 1, -1], [0, 0, 1]]</code>입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "수학에서 어떤 집합이 '벡터공간(Vector Space)'이 되기 위한 가장 핵심적인 두 연산은?",
    "choices": [
      "덧셈과 스칼라배",
      "곱셈과 나눗셈",
      "미분과 적분",
      "외적과 전치"
    ],
    "answer": 0,
    "okMsg": "덧셈과 스칼라배에 닫혀 있고 영벡터 및 공리를 만족하면 모두 벡터공간!",
    "explanationHtml": "화살표 모양이 아니더라도 이 규칙을 지키면 벡터로 다룰 수 있습니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "다음 중 벡터공간의 원소(벡터)로 취급할 수 있는 대상으로 <strong>모두</strong> 올바르게 묶인 것은?",
    "choices": [
      "2D·3D 공간에 화살표로 그릴 수 있는 기하학적 벡터만 가능",
      "좌표, 이미지, 함수(음향), 행렬, 다항식 모두 가능",
      "실수 성분으로 이루어진 유한 차원 행렬과 좌표 벡터만 가능",
      "덧셈과 곱셈이 닫혀 있는 정수 및 유리수 숫자 집합만 가능"
    ],
    "answer": 1,
    "okMsg": "덧셈과 스칼라배가 정의되는 이미지·함수·행렬·다항식 모두 벡터입니다!",
    "explanationHtml": "100×100 흑백 이미지는 10,000차원 벡터, 함수도 무한차원 벡터공간의 원소입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "2차 이하의 모든 다항식 <code>a·x² + b·x + c</code>가 이루는 벡터공간의 차원은?",
    "choices": [
      "1차원",
      "2차원",
      "3차원 (기저 {1, x, x²})",
      "무한차원"
    ],
    "answer": 2,
    "okMsg": "기저가 1, x, x² 세 개이므로 정확히 3차원 벡터공간!",
    "explanationHtml": "<code>(c, b, a)</code> 세 숫자로 모든 2차 이하 다항식을 유일하게 표현할 수 있습니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "함수 벡터공간에서 '영벡터(zero vector)' 역할을 하는 함수는?",
    "choices": [
      "f(x) = 1",
      "f(x) = x",
      "모든 x에 대해 f(x) = 0인 상수함수",
      "f(x) = sin(x)"
    ],
    "answer": 2,
    "okMsg": "어떤 함수 g(x)에 더해도 g(x) 그대로 남기는 상수함수 0!",
    "explanationHtml": "<code>g(x) + 0 = g(x)</code>를 만족하므로 영함수 <code>0</code>이 영벡터입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "2×2 행렬 전체가 이루는 벡터공간의 차원은?",
    "choices": [
      "2차원",
      "3차원",
      "4차원",
      "8차원"
    ],
    "answer": 2,
    "okMsg": "독립적인 숫자 칸이 4개(a, b, c, d)이므로 4차원 벡터공간!",
    "explanationHtml": "행렬도 성분별 덧셈과 스칼라배가 가능하므로 4차원 벡터공간입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "2차원 평면에서 다음 중 <strong>부분공간(Subspace)이 아닌</strong> 집합은?",
    "choices": [
      "원점을 지나는 직선 y = 2x 집합",
      "원점 (0, 0) 하나만 있는 집합",
      "원점을 지나지 않는 직선 y = x + 1",
      "2차원 유클리드 평면 전체 집합"
    ],
    "answer": 2,
    "okMsg": "y = x + 1은 원점(영벡터) (0, 0)을 포함하지 않으므로 부분공간이 아닙니다!",
    "explanationHtml": "부분공간은 반드시 영벡터를 포함하고 덧셈·스칼라배에 닫혀 있어야 합니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "벡터 집합 <code>{(1, 0), (0, 1), (1, 1)}</code>이 2차원 평면의 기저(Basis)가 될 수 <strong>없는</strong> 이유는?",
    "choices": [
      "벡터 3개로 2차원 평면 전체를 생성할 수 없기 때문",
      "(1, 1)이 나머지 둘의 합이라 선형종속이기 때문",
      "집합 안에 영벡터 (0, 0)이 포함되어 있지 않기 때문",
      "각 벡터의 성분에 음수 방향이 빠져 있어 직교하지 않기 때문"
    ],
    "answer": 1,
    "okMsg": "기저는 중복 없이 최소한으로 독립(선형독립)이어야 합니다!",
    "explanationHtml": "2차원 공간의 기저는 선형독립인 벡터 정확히 2개로 이루어집니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "3차원 공간에서 원점을 지나는 평면은 몇 차원 부분공간인가?",
    "choices": [
      "0차원",
      "1차원",
      "2차원",
      "3차원"
    ],
    "answer": 2,
    "okMsg": "원점을 지나는 직선은 1차원, 평면은 2차원 부분공간!",
    "explanationHtml": "독립인 두 방향 벡터로 평면 위 모든 점을 표현할 수 있으므로 2차원입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "2차 이하 다항식 벡터공간 <code>P₂</code>에서 기저 <code>{1, x, x²}</code> 기준 두 다항식 <code>p(x) = 3x² - 2x + 5</code>, <code>q(x) = x² + 4x - 1</code>에 대해 <code>2p(x) - q(x)</code>의 좌표 벡터 <code>(상수항, x계수, x²계수)</code>는?",
    "choices": [
      "(9, -8, 5)",
      "(11, -8, 5)",
      "(11, 0, 5)",
      "(9, -8, 7)"
    ],
    "answer": 1,
    "okMsg": "2(5, -2, 3) - (-1, 4, 1) = (11, -8, 5)!",
    "explanationHtml": "기저 <code>(1, x, x²)</code> 순서로 좌표화하면 <code>p = (5, -2, 3)</code>, <code>q = (-1, 4, 1)</code>입니다. 따라서 <code>2p - q = (10 + 1, -4 - 4, 6 - 1) = (11, -8, 5)</code>입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "3차원 벡터 집합 <code>S = {(1, 2, 0), (2, 4, 0), (0, 1, 1)}</code>이 생성(Span)하는 부분공간의 차원은?",
    "choices": [
      "1차원",
      "2차원",
      "3차원",
      "0차원"
    ],
    "answer": 1,
    "okMsg": "(2, 4, 0) = 2×(1, 2, 0)으로 선형 종속! 독립인 벡터가 2개뿐이므로 2차원!",
    "explanationHtml": "두 번째 벡터가 첫 번째 벡터의 2배이므로 중복됩니다. 남은 두 벡터 <code>(1, 2, 0)</code>과 <code>(0, 1, 1)</code>은 서로 평행하지 않아 선형 독립이므로 생성 공간의 차원은 <code>2차원</code>입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "연립일차방정식 <code>2x + y = 7</code>, <code>x - y = 2</code>의 해 <code>(x, y)</code>는?",
    "choices": [
      "(3, 1)",
      "(2, 3)",
      "(4, -1)",
      "(1, 5)"
    ],
    "answer": 0,
    "okMsg": "두 식을 더하면 3x = 9 → x = 3, y = 1!",
    "explanationHtml": "행렬 방정식 <code>[[2, 1], [1, -1]] · (x, y) = (7, 2)</code>의 유일해 <code>(3, 1)</code>입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "2×2 행렬 <code>A = [[a, b], [c, d]]</code>에 대한 방정식 <code>A·x = b</code>가 유일한 해를 갖기 위한 조건은?",
    "choices": [
      "a + d = 0",
      "행렬식 det(A) = ad - bc ≠ 0",
      "det(A) = 0",
      "b = 0"
    ],
    "answer": 1,
    "okMsg": "det(A) = ad - bc ≠ 0이어야 두 직선이 평행하지 않고 교점이 딱 하나 존재합니다!",
    "explanationHtml": "<code>det(A) = 0</code>이면 특이행렬(역행렬 없음)로 해가 없거나 무수히 많습니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "행렬 <code>A = [[2, 1], [1, -1]]</code>의 행렬식 <code>det(A)</code>는?",
    "choices": [
      "-3",
      "-1",
      "1",
      "3"
    ],
    "answer": 0,
    "okMsg": "2×(-1) - 1×1 = -2 - 1 = -3!",
    "explanationHtml": "0이 아니므로 유일한 교점이 존재합니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "행렬 <code>A</code>의 역행렬 <code>A⁻¹</code>이 존재할 때 <code>A·x = b</code>의 해는?",
    "choices": [
      "x = A · b",
      "x = A⁻¹ · b",
      "x = b · A⁻¹",
      "x = A + b"
    ],
    "answer": 1,
    "okMsg": "양변 왼쪽에 A⁻¹을 곱하면 x = A⁻¹ · b!",
    "explanationHtml": "행렬 곱은 비가환이므로 반드시 왼쪽에 곱해야 합니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "파이썬 NumPy에서 연립일차방정식 <code>A·x = b</code>를 푸는 표준 함수는?",
    "choices": [
      "np.linalg.solve(A, b)",
      "np.dot(A, b)",
      "np.add(A, b)",
      "np.mean(A, b)"
    ],
    "answer": 0,
    "okMsg": "np.linalg.solve(A, b)로 N차원 연립일차방정식을 즉시 풉니다!",
    "explanationHtml": "가우스 소거법(LU 분해)을 사용해 빠르고 안정적으로 해를 구합니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "연립방정식 <code>x + 2y = 3</code>과 <code>2x + 4y = 8</code>의 해에 대한 설명으로 옳은 것은?",
    "choices": [
      "두 직선이 만나 유일한 해 (1, 1)을 갖는다",
      "두 직선이 평행하여 해가 없다 (det = 0)",
      "두 직선이 완전히 일치해 해가 무수히 많다",
      "행렬식이 음수여서 서로 다른 교점이 2개이다"
    ],
    "answer": 1,
    "okMsg": "det = 1×4 - 2×2 = 0이고 상수비가 달라(3×2 ≠ 8) 평행 → 해 없음!",
    "explanationHtml": "기울기가 같고 절편이 다른 평행한 두 직선입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "표준 좌표 <code>w = (5, 5)</code>를 새로운 기저벡터 <code>u = (2, 1)</code>, <code>v = (1, 3)</code>의 좌표 <code>(c₁, c₂)</code>로 바꾸는 기저 변환 방정식과 해는?",
    "choices": [
      "c₁u + c₂v = w, 해 (2, 1)",
      "c₁u + c₂v = w, 해 (1, 2)",
      "u + v = w, 해 (3, 4)",
      "u · v = w, 해 (5, 5)"
    ],
    "answer": 0,
    "okMsg": "2·(2, 1) + 1·(1, 3) = (5, 5) → 새 기저 좌표 (2, 1)!",
    "explanationHtml": "기저 변환은 새 기저벡터를 열로 세운 행렬 방정식 <code>A·c = w</code>를 푸는 것입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "3차원 공간에서 일차방정식 <code>ax + by + cz = d</code> 하나가 나타내는 기하학적 도형은?",
    "choices": [
      "직선",
      "평면",
      "구",
      "원"
    ],
    "answer": 1,
    "okMsg": "2D에서 ax+by=c는 직선, 3D에서 ax+by+cz=d는 평면!",
    "explanationHtml": "따라서 3개의 평면이 한 점에서 만나는 교점은 3×3 연립방정식 <code>Ax = b</code>로 구합니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "2×2 행렬 <code>A = [[k, 2], [3, k - 1]]</code>가 역행렬을 갖지 않도록(특이행렬) 하는 모든 실수 <code>k</code>의 합은?",
    "choices": [
      "-1",
      "0",
      "1",
      "6"
    ],
    "answer": 2,
    "okMsg": "det(A) = k(k - 1) - 6 = k² - k - 6 = 0 → k = 3, -2 → 합은 1!",
    "explanationHtml": "특이행렬 조건 <code>det(A) = k(k - 1) - 6 = k² - k - 6 = (k - 3)(k + 2) = 0</code>에서 <code>k = 3, -2</code>이므로 합은 <code>1</code>입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "행렬 <code>A = [[2, 1], [1, 1]]</code>의 역행렬 <code>A⁻¹</code>을 이용해 연립방정식 <code>A · x = (5, 3)</code>을 푼 해 <code>x</code>는?",
    "choices": [
      "(1, 2)",
      "(2, 1)",
      "(3, -1)",
      "(1, 3)"
    ],
    "answer": 1,
    "okMsg": "det(A) = 1, A⁻¹ = [[1, -1], [-1, 2]] → x = (5 - 3, -5 + 6) = (2, 1)!",
    "explanationHtml": "<code>det(A) = 2·1 - 1·1 = 1</code>이므로 <code>A⁻¹ = [[1, -1], [-1, 2]]</code>입니다. 따라서 <code>x = A⁻¹ · (5, 3) = (2, 1)</code>입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "탱크 부피가 <code>t = 2</code>에서 <code>88</code>L, <code>t = 4</code>에서 <code>68</code>L일 때 평균 유량(평균변화율)은?",
    "choices": [
      "-20 L/h",
      "-10 L/h",
      "+10 L/h",
      "-14 L/h"
    ],
    "answer": 1,
    "okMsg": "(68 - 88) / (4 - 2) = -20 / 2 = -10 L/h!",
    "explanationHtml": "음수 부호는 부피가 줄어들고(빠져나가고) 있음을 뜻합니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "함수 <code>f(t)</code>의 순간변화율을 근사하는 두 수치 미분 중 일반적으로 오차가 훨씬 작은 방식은?",
    "choices": [
      "전진 차분 [f(t+dt) - f(t)] / dt",
      "중심 차분 [f(t+dt) - f(t-dt)] / (2·dt)",
      "후진 차분 [f(t) - f(t-dt)] / dt",
      "평균 변화율 [f(t) - f(0)] / t"
    ],
    "answer": 1,
    "okMsg": "좌우 대칭인 중심 차분은 1차 오차가 서로 상쇄되어 훨씬 정확합니다!",
    "explanationHtml": "특히 이차함수에서는 <code>dt</code>가 커도 중심 차분의 오차가 정확히 0이 됩니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "기하학적으로 평균변화율 <code>[f(t₂) - f(t₁)] / (t₂ - t₁)</code>이 의미하는 것은?",
    "choices": [
      "두 점을 잇는 할선의 기울기",
      "곡선 아래 넓이",
      "함수의 최댓값",
      "원점까지의 거리"
    ],
    "answer": 0,
    "okMsg": "두 점을 잇는 직선(할선)의 기울기! 간격을 줄이면 접선의 기울기에 수렴!",
    "explanationHtml": "수치 미분은 아주 짧은 할선으로 접선의 기울기를 근사하는 기법입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "부피 함수 <code>V(t)</code>를 수치 미분해 얻은 도함수 <code>V'(t)</code>의 물리적 의미는?",
    "choices": [
      "총 누적 부피",
      "시각 t에서의 순간 유량(시간당 부피 변화 속도)",
      "탱크의 높이",
      "총 경과 시간"
    ],
    "answer": 1,
    "okMsg": "부피의 시간 변화율 = 순간 유량!",
    "explanationHtml": "위치→속도, 속도→가속도, 부피→유량 모두 미분 관계입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "미분 공식을 모르는 실측 센서 데이터에서 순간 변화율을 구할 때 가장 적합한 방법은?",
    "choices": [
      "수치 미분",
      "인수분해",
      "외적",
      "행렬식"
    ],
    "answer": 0,
    "okMsg": "식이 없는 이산 데이터에서도 수치 미분(차분)으로 변화율을 구할 수 있습니다!",
    "explanationHtml": "센서·금융·기상 실측 데이터 분석의 기본 도구입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "<code>V(t) = 100 - 4t - t²</code>에서 <code>t = 4</code>, <code>dt = 1</code>일 때 중심 차분 <code>[V(5) - V(3)] / 2</code>의 값은?",
    "choices": [
      "-13",
      "-12",
      "-11",
      "-10"
    ],
    "answer": 1,
    "okMsg": "(55 - 79) / 2 = -24 / 2 = -12! (실제 도함수 V'(4) = -12와 정확히 일치)",
    "explanationHtml": "<code>V(5) = 55</code>, <code>V(3) = 79</code>이므로 <code>(55 - 79)/2 = -12</code>입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "컴퓨터 수치 미분에서 <code>dt = 10⁻¹⁶</code>처럼 간격을 지나치게 작게 잡으면 생기는 문제는?",
    "choices": [
      "이론적 극한에 가까워져 수치 미분 정확도가 무한히 높아진다",
      "부동소수점 유효숫자 소실로 반올림 오차가 폭증한다",
      "함수 호출 스택이 무한히 쌓여 메모리 부족 오류가 발생한다",
      "분모가 0으로 처리되지 않아 미분값 부호가 반대로 뒤집힌다"
    ],
    "answer": 1,
    "okMsg": "유한 자릿수 부동소수점 한계로 뺄셈이 0으로 뭉개지거나 잡음이 폭발합니다!",
    "explanationHtml": "실전 수치 미분에서는 <code>dt = 10⁻⁴ ~ 10⁻⁶</code> 정도의 적당한 간격을 씁니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "같은 <code>f(t) = t²</code>에서 <code>t = 3</code>, <code>dt = 0.1</code>일 때 중심 차분 <code>[f(3.1) - f(2.9)] / 0.2</code>의 값은?",
    "choices": [
      "6.0",
      "6.1",
      "5.9",
      "6.2"
    ],
    "answer": 0,
    "okMsg": "(9.61 - 8.41) / 0.2 = 1.2 / 0.2 = 6.0! 오차 0!",
    "explanationHtml": "중심 차분의 대칭 상쇄 효과를 확인할 수 있습니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "<code>f(t) = t³</code>에서 <code>t = 2, dt = 1</code>일 때, 실제 도함수 <code>f'(2) = 12</code>와 중심 차분 <code>[f(3) - f(1)] / 2</code>의 절대 오차는?",
    "choices": [
      "0",
      "1",
      "4",
      "7"
    ],
    "answer": 1,
    "okMsg": "중심 차분 (27 - 1)/2 = 13 → 실제값 12와의 오차는 |13 - 12| = 1!",
    "explanationHtml": "중심 차분값은 <code>(3³ - 1³) / 2 = 26 / 2 = 13</code>이므로 실제값 <code>12</code>와의 절대 오차는 <code>1</code>입니다. (전진 차분은 <code>19</code>로 오차가 <code>7</code>에 달합니다.)"
  },
  {
    "source": "EP.13 상",
    "stemHtml": "임의의 이차함수 <code>f(t) = at² + bt + c</code>에 중심 차분 <code>[f(t + h) - f(t - h)] / (2h)</code>를 적용할 때의 오차 특성으로 옳은 것은?",
    "choices": [
      "간격 h가 1보다 커지면 이차항 때문에 절단 오차가 발생한다",
      "h와 무관하게 오차 0으로 정확한 도함수 f'(t)가 나온다",
      "실제 도함수 값보다 이차 계수에 비례한 a·h만큼 크게 나온다",
      "이차 계수 a = 0인 일차함수일 때만 정확한 도함수가 나온다"
    ],
    "answer": 1,
    "okMsg": "이차항 전개 시 h² 항이 완벽히 소거되어 h와 무관하게 2at + b = f'(t)가 됩니다!",
    "explanationHtml": "<code>[a(t+h)² + b(t+h) - a(t-h)² - b(t-h)] / (2h) = (4ath + 2bh) / (2h) = 2at + b = f'(t)</code>이므로 이차함수에 대해서는 중심 차분의 절단 오차가 정확히 <code>0</code>입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "유속 함수 <code>r(t)</code>를 아주 작은 시간 간격 <code>dt</code>로 쪼개 <code>∑ r(t)·dt</code>로 총 부피 변화량을 구하는 기법은?",
    "choices": [
      "수치 미분",
      "수치 적분 (리만 합)",
      "외적",
      "기저 변환"
    ],
    "answer": 1,
    "okMsg": "얇은 직사각형 넓이 r(t)·dt를 모두 더하는 리만 합 = 수치 적분!",
    "explanationHtml": "적분 공식을 몰라도 코드로 정적분 값을 근사할 수 있습니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>r(t) = 2t + 1</code>을 구간 <code>[0, 4]</code>에서 <code>dt = 1</code>로 쪼갤 때, 왼쪽 리만 합(<code>t = 0, 1, 2, 3</code>)은?",
    "choices": [
      "16",
      "20",
      "24",
      "12"
    ],
    "answer": 0,
    "okMsg": "(1 + 3 + 5 + 7) × 1 = 16!",
    "explanationHtml": "증가함수이므로 왼쪽 끝값을 쓰면 실제 정적분 <code>20</code>보다 작게(16) 나옵니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "초기 부피가 <code>V(0) = 20</code>이고 <code>0</code>분~<code>4</code>분 사이 수치 적분으로 구한 증가량이 <code>35</code>일 때, <code>V(4)</code>는?",
    "choices": [
      "15",
      "35",
      "55",
      "70"
    ],
    "answer": 2,
    "okMsg": "V(4) = V(0) + ΔV = 20 + 35 = 55!",
    "explanationHtml": "누적량은 항상 초기값에 정적분 변화량을 더해 구합니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "수치 적분으로 누적 부피 곡선 <code>V(t)</code>를 만든 뒤 다시 수치 미분을 적용하면 어떤 결과가 나오는가?",
    "choices": [
      "0이 된다",
      "원래의 유속 함수 r(t)가 거의 그대로 복원된다",
      "원래 함수의 제곱이 된다",
      "부호가 반대가 된다"
    ],
    "answer": 1,
    "okMsg": "미분과 적분은 서로 역연산(미적분학 기본정리)!",
    "explanationHtml": "수치 연산에서도 서로의 검산 도구로 활용할 수 있습니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "유속이 일정하게 <code>r(t) = 5</code>일 때, <code>t = 2</code>에서 <code>t = 6</code>까지의 누적 부피 변화량은?",
    "choices": [
      "10",
      "20",
      "30",
      "40"
    ],
    "answer": 1,
    "okMsg": "5 × (6 - 2) = 20!",
    "explanationHtml": "상수 함수의 적분은 직사각형 넓이 <code>높이 × 폭</code>입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "같은 구간에서 왼쪽 합(<code>16</code>)과 오른쪽 합(<code>24</code>)의 평균을 취하는 <strong>사다리꼴 공식</strong>의 결과는?",
    "choices": [
      "18",
      "20 (실제 정적분과 정확히 일치)",
      "22",
      "16"
    ],
    "answer": 1,
    "okMsg": "(16 + 24) / 2 = 20! 일차함수에서는 사다리꼴 공식의 오차가 0!",
    "explanationHtml": "각 구간을 <code>[r(t) + r(t+dt)]/2 · dt</code> 사다리꼴로 근사합니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "곡선 <code>r(t) = t²</code>을 <code>[0, 3]</code>에서 <code>dt = 1</code>로 쪼갠 사다리꼴 근사값은? (실제값 <code>9</code>)",
    "choices": [
      "5.0",
      "9.5",
      "14.0",
      "8.0"
    ],
    "answer": 1,
    "okMsg": "왼쪽 합 (0+1+4)=5, 오른쪽 합 (1+4+9)=14 → 평균 9.5!",
    "explanationHtml": "불과 3조각만으로 실제 정적분 <code>9</code>에 매우 가까운 <code>9.5</code>를 얻습니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "사다리꼴 공식에서 시간 간격 <code>dt</code>를 <code>1/10</code>로 줄이면 일반적으로 오차는 대략 어떻게 변하는가?",
    "choices": [
      "변하지 않는다",
      "약 1/10로 줄어든다",
      "약 1/100로 크게 줄어든다",
      "10배 커진다"
    ],
    "answer": 2,
    "okMsg": "사다리꼴 공식은 2차 정확도 O(dt²)이므로 간격을 1/10로 줄이면 오차가 1/100로 줄어듭니다!",
    "explanationHtml": "직사각형 리만 합(<code>O(dt)</code>)보다 훨씬 빠르게 수렴합니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "곡선 <code>r(t) = t²</code>의 구간 <code>[0, 2]</code>를 <code>dt = 1</code>로 쪼갤 때, 각 소구간의 중점(<code>t = 0.5, 1.5</code>) 높이를 쓰는 중점 공식(Midpoint Rule) 근사값은?",
    "choices": [
      "2.0",
      "2.5",
      "3.0",
      "3.5"
    ],
    "answer": 1,
    "okMsg": "(0.5² + 1.5²) × 1 = 0.25 + 2.25 = 2.5!",
    "explanationHtml": "소구간 <code>[0, 1]</code>의 중점 <code>0.5</code>와 <code>[1, 2]</code>의 중점 <code>1.5</code>에서의 함숫값 합은 <code>0.25 + 2.25 = 2.5</code>입니다. (실제 적분값 <code>8/3 ≈ 2.67</code>)"
  },
  {
    "source": "EP.14 상",
    "stemHtml": "구간 전체에서 아래로 볼록(<code>r''(t) &gt; 0</code>)한 함수 <code>r(t)</code>에 사다리꼴 공식을 적용하면 근사값은 실제 정적분 값과 비교해 항상 어떻게 되는가?",
    "choices": [
      "항상 실제값보다 크게(과대평가) 나온다",
      "항상 실제값보다 작게(과소평가) 나온다",
      "항상 실제값과 정확히 같다",
      "부호가 번갈아 바뀐다"
    ],
    "answer": 0,
    "okMsg": "아래로 볼록한 곡선에서는 두 끝점을 이은 직선(할선)이 항상 곡선 위에 놓이므로 과대평가됩니다!",
    "explanationHtml": "<code>r''(t) &gt; 0</code>이면 사다리꼴의 윗변(할선)이 원래 곡선보다 위쪽을 지나므로 사다리꼴 넓이 합이 실제 넓이보다 항상 큽니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "초기 위치 <code>s₀ = (0, 100)</code>, 일정한 속도 <code>v = (10, 0)</code>인 등속 운동에서 <code>t = 3</code>초 뒤 위치는?",
    "choices": [
      "(10, 100)",
      "(30, 100)",
      "(30, 130)",
      "(0, 130)"
    ],
    "answer": 1,
    "okMsg": "s(3) = (0, 100) + 3·(10, 0) = (30, 100)!",
    "explanationHtml": "등속 직선 운동 공식 <code>s(t) = s₀ + v·t</code>입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "초기 속도 <code>v₀ = (10, 0)</code>, 일정한 가속도 <code>a = (2, -4)</code>일 때 <code>t = 3</code>초 뒤 속도 <code>v(3)</code>는?",
    "choices": [
      "(16, -12)",
      "(12, -4)",
      "(6, -12)",
      "(16, 12)"
    ],
    "answer": 0,
    "okMsg": "v(3) = (10, 0) + 3·(2, -4) = (16, -12)!",
    "explanationHtml": "등가속도 속도 공식 <code>v(t) = v₀ + a·t</code>입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "물리 시뮬레이터 게임 루프에서 프레임 간격 <code>dt</code>마다 위치와 속도를 갱신하는 기본 코드는?",
    "choices": [
      "v += a * dt; s += v * dt",
      "s = a * dt",
      "v = s / dt",
      "a += v * dt"
    ],
    "answer": 0,
    "okMsg": "가속도로 속도를 갱신하고, 속도로 위치를 갱신하는 2단계!",
    "explanationHtml": "매 프레임 <code>dt</code>만큼 상태 벡터를 전진시킵니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "위치 <code>s(t)</code>, 속도 <code>v(t)</code>, 가속도 <code>a(t)</code>의 미분·적분 관계로 옳은 것은?",
    "choices": [
      "위치를 미분하면 속도, 속도를 미분하면 가속도",
      "가속도를 미분하면 속도",
      "위치를 적분하면 가속도",
      "셋은 서로 무관하다"
    ],
    "answer": 0,
    "okMsg": "미분 방향: 위치 → 속도 → 가속도 / 적분 방향: 가속도 → 속도 → 위치!",
    "explanationHtml": "동역학의 기본 고리입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "가속도가 <code>0</code>인 물체의 운동은?",
    "choices": [
      "정지하거나 등속 직선 운동을 한다",
      "원운동을 한다",
      "점점 빨라진다",
      "포물선 운동을 한다"
    ],
    "answer": 0,
    "okMsg": "가속도 0 = 속도 변화 없음 = 정지 또는 등속 직선 운동(관성의 법칙)!",
    "explanationHtml": "<code>v(t) = v₀ + 0·t = v₀</code>로 속도가 일정합니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>s₀ = (0, 100)</code>, <code>v₀ = (10, 0)</code>, <code>a = (2, -4)</code>일 때 <code>t = 3</code>초 뒤 위치 <code>s(3)</code>는?",
    "choices": [
      "(39, 82)",
      "(30, 82)",
      "(39, 100)",
      "(48, 64)"
    ],
    "answer": 0,
    "okMsg": "(0, 100) + 3·(10, 0) + 0.5×9·(2, -4) = (39, 82)!",
    "explanationHtml": "<code>s(t) = s₀ + v₀·t + (1/2)·a·t²</code>에 대입하면 <code>(30+9, 100-18) = (39, 82)</code>입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "등가속도 위치 공식 <code>s₀ + v₀·t + (1/2)·a·t²</code>에서 <code>1/2</code>이 붙는 기하학적 이유는?",
    "choices": [
      "속도 공식을 시간으로 두 번 나눌 때 생기는 단위 보정 계수이기 때문",
      "속도-시간 그래프의 가속 부분 넓이가 직각삼각형이기 때문",
      "평균 속도를 구할 때 처음 속도와 나중 속도의 차를 절반으로 줄이기 때문",
      "가속도가 시간에 따라 감소하면서 이동 거리가 절반으로 줄어들기 때문"
    ],
    "answer": 1,
    "okMsg": "직사각형(v₀t) + 직각삼각형((1/2)·t·at) = 이동 거리!",
    "explanationHtml": "속도 함수를 <code>0</code>부터 <code>t</code>까지 적분하면 <code>∫(v₀ + at)dt = v₀t + (1/2)at²</code>가 됩니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "등가속도 공식 <code>s₀ + v₀t + (1/2)at²</code>를 그대로 쓸 수 <strong>없는</strong> 상황은?",
    "choices": [
      "공기 저항이 없는 진공 상태에서 중력만 받아 자유낙하할 때",
      "공기 저항·난기류로 가속도가 매초 변할 때",
      "마찰이 일정한 수평면에서 일정한 추진력으로 직진할 때",
      "바퀴가 미끄러지지 않고 일정한 제동력으로 감속할 때"
    ],
    "answer": 1,
    "okMsg": "가속도가 상수가 아닐 때는 공식 대신 오일러 방법 등 수치 시뮬레이션을 써야 합니다!",
    "explanationHtml": "현실의 유체 저항·중력장 변화는 수치 적분 루프로 시뮬레이션합니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "지면(<code>y = 0</code>)에서 수직 위로 초기 속도 <code>v₀ = 30 m/s</code>, 중력가속도 <code>a = -10 m/s²</code>로 쏘아 올린 신호탄의 <strong>최고 높이</strong>는?",
    "choices": [
      "30 m",
      "45 m",
      "60 m",
      "90 m"
    ],
    "answer": 1,
    "okMsg": "v(t) = 30 - 10t = 0 → t = 3초 → y(3) = 90 - 45 = 45 m!",
    "explanationHtml": "최고점에서 속도 <code>v(t) = 30 - 10t = 0</code>이므로 <code>t = 3</code>초입니다. 위치 공식에 대입하면 <code>y(3) = 30(3) + (1/2)(-10)(3²) = 45 m</code>입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "초기 위치 <code>(0, 0)</code>, 초기 속도 <code>(4, 6)</code>, 일정 가속도 <code>(0, -2)</code>로 움직이는 물체가 다시 <code>y = 0</code> 높이에 도달하는 순간의 <code>x</code>좌표는?",
    "choices": [
      "12",
      "18",
      "24",
      "36"
    ],
    "answer": 2,
    "okMsg": "y(t) = 6t - t² = 0 → t = 6초 → x(6) = 4 × 6 = 24!",
    "explanationHtml": "<code>y(t) = 6t + (1/2)(-2)t² = t(6 - t) = 0</code>에서 체공 시간은 <code>t = 6</code>초입니다. 수평 등속 운동으로 <code>x(6) = 4 × 6 = 24</code>입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "오일러 방법(Euler's Method)의 한 걸음(<code>dt</code>) 갱신 절차로 올바른 것은?",
    "choices": [
      "현재 속도로 dt만큼 위치 이동 후, 현재 가속도로 속도 갱신",
      "현재 가속도를 dt로 나눈 뒤 위치와 속도에 동시에 더한다",
      "이전 위치를 시간 dt로 수치 미분하여 다음 단계의 속도를 구한다",
      "가속도를 적분한 해석 공식을 이용해 10초 간격으로 위치를 점프한다"
    ],
    "answer": 0,
    "okMsg": "s ← s + v·dt, v ← v + a·dt를 반복해 궤적을 수치 시뮬레이션합니다!",
    "explanationHtml": "매 스텝 동안 속도와 가속도가 일정하다고 근사하며 한 걸음씩 전진합니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "오일러 방법에서 <code>dt = 0.01</code>처럼 간격을 100배 작게 줄일 때 발생하는 트레이드오프는?",
    "choices": [
      "오차가 1/100로 줄지만 계산 횟수가 100배 늘어난다",
      "정확도가 높아지면서 전체 반복 계산 횟수도 함께 줄어든다",
      "단계가 세분화될수록 누적 절단 오차가 100배 더 커진다",
      "시간 간격이 작아지면 속도와 가속도의 부호가 반대로 바뀐다"
    ],
    "answer": 0,
    "okMsg": "정밀도 향상과 연산 비용 증가 사이의 트레이드오프!",
    "explanationHtml": "목적에 맞는 적절한 <code>dt</code>를 고르는 것이 수치 시뮬레이션의 핵심입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "오일러 방법이 공식을 알 때보다 진가를 발휘하는 상황은?",
    "choices": [
      "속도가 일정하게 유지되는 단순한 등속 직선 운동을 계산할 때",
      "공기 저항·중력장 등으로 가속도가 복잡하게 변할 때",
      "물체가 정지해 있어 위치와 속도의 변화가 없을 때",
      "두 직선의 교점을 연립일차방정식으로 정확히 구할 때"
    ],
    "answer": 1,
    "okMsg": "닫힌 해석해 공식이 없는 복잡한 미분방정식도 오일러 방법으로 쉽게 시뮬레이션할 수 있습니다!",
    "explanationHtml": "게임 물리 엔진과 우주 궤도 시뮬레이션의 기초입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "오일러 방법으로 그린 곡선 궤적이 실제 곡선보다 각져 보이는 이유는?",
    "choices": [
      "각 시간 조각 dt 동안 직선(접선)으로 근사해 잇기 때문",
      "곡선 계산에 삼각함수 대신 다항식 항만 사용하기 때문",
      "화면 픽셀의 좌표가 정수 단위로만 반올림되어 출력되기 때문",
      "각 단계에서 중력 가속도를 0으로 무시하고 이동하기 때문"
    ],
    "answer": 0,
    "okMsg": "짧은 직선 막대기를 이어 붙여 곡선을 근사하는 원리이기 때문입니다!",
    "explanationHtml": "<code>dt</code>가 작아질수록 꺾인 선이 매끄러운 곡선에 수렴합니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "오일러 방법의 정확도를 더 높이기 위해 한 걸음 안에서 중간 기울기까지 평균 내어 쓰는 발전된 수치 기법으로 유명한 것은?",
    "choices": [
      "룬게-쿠타(Runge-Kutta, RK4) 방법",
      "가우스 소거법",
      "부분분수 분해",
      "크로스 인수분해"
    ],
    "answer": 0,
    "okMsg": "RK4(4차 룬게-쿠타)는 오일러 방법의 아이디어를 고차로 확장한 표준 기법입니다!",
    "explanationHtml": "오일러 방법이 가장 단순한 1차 수치 적분기이며, RK4는 이를 정밀하게 발전시킨 기법입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "<code>s₀ = (0, 0), v₀ = (1, 0), a = (0, -2)</code>에서 <code>dt = 1</code>초로 오일러 방법을 2걸음(<code>t = 2</code>) 진행한 위치는?",
    "choices": [
      "(2, -4)",
      "(2, -2)",
      "(1, -2)",
      "(2, 0)"
    ],
    "answer": 1,
    "okMsg": "1걸음: s=(1,0), v=(1,-2) → 2걸음: s=(2,-2)! (실제 답 (2,-4)와 2m 오차)",
    "explanationHtml": "큰 <code>dt = 1</code>에서는 첫 1초 동안 가속으로 빨라진 속도가 위치에 반영되지 않아 오차가 커집니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "오일러 방법에서 시간 간격 <code>dt</code>를 절반(<code>1/2</code>)으로 줄이면 누적 오차는 대략 어떻게 변하는가?",
    "choices": [
      "오차도 약 절반(1/2)으로 줄어든다",
      "오차가 2배 커진다",
      "오차가 0이 된다",
      "오차가 변하지 않는다"
    ],
    "answer": 0,
    "okMsg": "오일러 방법은 1차 정확도(O(dt))이므로 dt를 절반으로 줄이면 오차도 약 절반으로 줄어듭니다!",
    "explanationHtml": "앞서 <code>dt = 1</code>일 때 오차 <code>2</code>, <code>dt = 0.5</code>일 때 오차 <code>1</code>로 딱 절반이 되었습니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "미분방정식 <code>dy/dt = y</code>, <code>y(0) = 1</code>에 <code>dt = 0.5</code>로 오일러 방법 1걸음 후 <code>y(0.5)</code> 근사값은?",
    "choices": [
      "1.0",
      "1.5",
      "2.0",
      "2.5"
    ],
    "answer": 1,
    "okMsg": "y(0.5) = y(0) + y'(0)·dt = 1 + 1×0.5 = 1.5!",
    "explanationHtml": "현재 기울기 <code>1</code>에 <code>0.5</code>를 곱해 더하면 <code>1.5</code>입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "미분방정식 <code>dy/dt = y</code>, <code>y(0) = 1</code>에 대해 <code>dt = 0.5</code>로 오일러 방법을 <strong>2걸음</strong>(<code>t = 1.0</code>) 진행한 근사값은?",
    "choices": [
      "2.00",
      "2.25",
      "2.50",
      "2.72"
    ],
    "answer": 1,
    "okMsg": "y(0.5) = 1 + 0.5(1) = 1.5 → y(1.0) = 1.5 + 0.5(1.5) = 2.25!",
    "explanationHtml": "1걸음 후 <code>y(0.5) = 1.5</code>, 2걸음 후 <code>y(1.0) = 1.5 + 0.5 × 1.5 = 2.25</code>입니다. (실제값 <code>e ≈ 2.718</code>보다 과소평가됩니다.)"
  },
  {
    "source": "EP.16 상",
    "stemHtml": "감쇠 방정식 <code>dy/dt = -2y</code>, <code>y(0) = 1</code>에 오일러 방법을 적용하면 <code>y<sub>n+1</sub> = (1 - 2·dt)·y<sub>n</sub></code>이 된다. 수치 해가 발산하지 않고 안정적으로 <code>0</code>에 수렴하기 위한 양수 <code>dt</code>의 범위는?",
    "choices": [
      "0 < dt < 0.5",
      "0 < dt < 1",
      "0 < dt < 2",
      "dt의 크기와 무관하다"
    ],
    "answer": 1,
    "okMsg": "|1 - 2·dt| < 1을 풀면 0 < dt < 1! dt ≥ 1이면 진동·발산합니다.",
    "explanationHtml": "매 스텝 곱해지는 계수의 절댓값 <code>|1 - 2·dt| &lt; 1</code>이어야 수렴하므로 <code>-1 &lt; 1 - 2·dt &lt; 1</code> → <code>0 &lt; dt &lt; 1</code>입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "컴퓨터가 수학 식을 단순 문자열 대신 <strong>수식 트리(AST)</strong> 자료구조로 표현하는 가장 큰 이유는?",
    "choices": [
      "수식 문자열을 압축해 디스크 저장 용량을 절반으로 줄이기 위해",
      "연산 우선순위가 보존되어 재귀 평가·미분이 쉽기 때문",
      "괄호 없이도 수식을 사람이 읽기 좋은 LaTeX 서식으로 출력하기 위해",
      "실수 상수만 저장하고 변수를 제거해 계산 속도를 높이기 위해"
    ],
    "answer": 1,
    "okMsg": "AST는 연산 순서와 계층을 구조로 담아 평가·치환·기호 미분을 재귀로 처리할 수 있게 합니다!",
    "explanationHtml": "컴파일러와 기호 수학 엔진(SymPy 등)의 핵심 자료구조입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "수식 트리(AST)에서 더 이상 자식 노드가 없는 '잎사귀(Leaf)' 노드에 해당하는 것은?",
    "choices": [
      "Sum과 Product",
      "Number(상수)와 Variable(변수)",
      "Apply(함수)",
      "Power(거듭제곱)"
    ],
    "answer": 1,
    "okMsg": "Number와 Variable이 가장 끝 잎사귀 노드, Sum/Product/Power/Apply가 조합기 노드!",
    "explanationHtml": "잎사귀 노드가 재귀 호출의 기저 조건(종료점) 역할을 합니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "수식 <code>3x² + x</code>를 AST로 표현할 때 나무의 맨 꼭대기(루트 노드)에 와야 하는 연산은?",
    "choices": [
      "Power (거듭제곱)",
      "Product (곱셈)",
      "Sum (덧셈)",
      "Variable (x)"
    ],
    "answer": 2,
    "okMsg": "가장 나중에 계산되는 연산인 덧셈(Sum)이 나무의 맨 꼭대기 뿌리에 옵니다!",
    "explanationHtml": "아래쪽 <code>Power → Product</code>가 먼저 계산되어 위로 올라온 뒤 루트 <code>Sum</code>에서 더해집니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "파이썬에서 <code>3 * x**2 + x</code>처럼 자연스럽게 수식을 써도 자동으로 AST 객체가 조립되도록 만드는 문법 기능은?",
    "choices": [
      "연산자 오버로딩 (__add__, __mul__, __pow__)",
      "무한 루프",
      "예외 처리",
      "문자열 슬라이싱"
    ],
    "answer": 0,
    "okMsg": "특수 메서드 __add__, __mul__ 등을 정의해 연산자 기호가 AST 노드를 생성하게 합니다!",
    "explanationHtml": "사용자 친화적인 기호 수학 인터페이스의 핵심 기법입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "<code>Number(7).evaluate(x=100)</code>의 반환값은?",
    "choices": [
      "100",
      "700",
      "7",
      "0"
    ],
    "answer": 2,
    "okMsg": "상수 노드는 변수 x 값과 무관하게 항상 자기 숫자 7을 반환합니다!",
    "explanationHtml": "재귀 호출의 가장 단순한 종료 조건입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "<code>Sum(Product(Number(3), Power(Variable('x'), Number(2))), Variable('x'))</code>에 <code>evaluate(x=2)</code>를 호출한 결과는?",
    "choices": [
      "10",
      "14",
      "18",
      "38"
    ],
    "answer": 1,
    "okMsg": "3×(2²) + 2 = 12 + 2 = 14!",
    "explanationHtml": "재귀 평가가 바닥부터 올라오며 <code>4 → 12 → 12 + 2 = 14</code>를 반환합니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "AST에서 <code>Product(a, Sum(b, c))</code>를 <code>Sum(Product(a, b), Product(a, c))</code>로 바꾸는 연산은?",
    "choices": [
      "인수분해",
      "분배법칙 전개(expand)",
      "미분",
      "적분"
    ],
    "answer": 1,
    "okMsg": "a(b + c) → ab + ac! 나무 구조를 재귀적으로 재조립해 전개합니다!",
    "explanationHtml": "기호 대수 시스템이 식을 전개·단순화하는 기본 원리입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "AST 노드에서 <code>substitute('x', Sum(Variable('y'), Number(1)))</code> 메서드의 역할은?",
    "choices": [
      "변수 x에 숫자 1을 대입해 수식 전체의 수치 결과를 계산한다",
      "수식의 모든 변수 x 노드를 (y + 1) 트리로 치환한다",
      "수식 트리에서 변수 x가 포함된 모든 하위 가지를 삭제한다",
      "변수 x에 대해 트리를 기호 미분한 뒤 y + 1을 곱한다"
    ],
    "answer": 1,
    "okMsg": "변수 치환(합성함수 생성)도 트리 재귀로 깔끔하게 구현됩니다!",
    "explanationHtml": "잎사귀 <code>Variable('x')</code>를 새 서브트리로 교체하면 합성 수식이 만들어집니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "AST <code>Power(Sum(Variable('x'), Number(1)), Number(3))</code>에 <code>substitute('x', Product(Number(2), Variable('y')))</code>를 적용한 뒤 <code>evaluate(y=1)</code>을 호출한 결과는?",
    "choices": [
      "8",
      "9",
      "27",
      "64"
    ],
    "answer": 2,
    "okMsg": "(x + 1)³에 x = 2y를 치환하면 (2y + 1)³ → y = 1 대입 시 3³ = 27!",
    "explanationHtml": "원래 식 <code>(x + 1)³</code>의 <code>x</code>를 <code>2y</code>로 치환하면 <code>(2y + 1)³</code>이 되며, <code>y = 1</code>을 대입하면 <code>(2 + 1)³ = 27</code>입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "수식 <code>2 * x + 3 * (x - 1)</code>을 이진 연산 AST(<code>Sum, Product, Difference, Number, Variable</code>)로 구성할 때, 트리의 총 노드 개수는?",
    "choices": [
      "7개",
      "8개",
      "9개",
      "10개"
    ],
    "answer": 2,
    "okMsg": "연산자 4개(+, *, *, -) + 잎사귀 5개(2, x, 3, x, 1) = 총 9개!",
    "explanationHtml": "<code>Sum(Product(2, x), Product(3, Difference(x, 1)))</code>로 조립되므로 내부 연산자 노드 <code>4개</code> + 잎사귀 노드 <code>5개</code> = 총 <code>9개</code>입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "AST 기호 미분에서 <code>Product(a, b).derivative('x')</code>가 반환해야 하는 새 트리는?",
    "choices": [
      "Product(a.derivative('x'), b')",
      "Sum(Product(a', b), Product(a, b'))",
      "Sum(a.derivative('x'), b')",
      "Product(a.derivative('x'), b)"
    ],
    "answer": 1,
    "okMsg": "곱의 미분법: a'·b + a·b'!",
    "explanationHtml": "각 노드가 자신의 미분 공식만 재귀적으로 반환하면 임의의 복잡한 식이 자동 미분됩니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "AST 기호 미분에서 <code>Apply(sin, u).derivative('x')</code>가 반환해야 하는 트리는?",
    "choices": [
      "Apply(cos, u) + u.derivative('x')",
      "Product(Apply(cos, u), u.derivative('x'))",
      "Apply(cos, u.derivative('x'))",
      "Negative(Product(Apply(cos, u), u))"
    ],
    "answer": 1,
    "okMsg": "연쇄법칙: 겉미분 cos(u) × 속미분 u'!",
    "explanationHtml": "합성함수 미분 규칙이 재귀 구조로 완벽히 구현됩니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "<code>Variable('y').derivative('x')</code>의 반환값은?",
    "choices": [
      "Number(1)",
      "Number(0)",
      "Variable('y')",
      "오류 발생"
    ],
    "answer": 1,
    "okMsg": "미분 변수 x와 다른 변수 y는 상수 취급되어 미분 시 0! (편미분 자동 지원)",
    "explanationHtml": "<code>v == var</code>이면 <code>1</code>, 다르면 <code>0</code>을 반환합니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "파이썬에서 대표적인 기호 수학(Symbolic Math) 라이브러리는?",
    "choices": [
      "SymPy",
      "PyGame",
      "Pillow",
      "Requests"
    ],
    "answer": 0,
    "okMsg": "SymPy는 기호 미분·적분·방정식 풀이를 지원하는 대표 파이썬 라이브러리입니다!",
    "explanationHtml": "<code>sympy.diff()</code>, <code>sympy.integrate()</code>로 기호 미적분을 수행합니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "<code>Number(42).derivative('x')</code>의 결과는?",
    "choices": [
      "Number(42)",
      "Number(1)",
      "Number(0)",
      "Variable('x')"
    ],
    "answer": 2,
    "okMsg": "상수의 미분은 항상 0!",
    "explanationHtml": "<code>Number(0)</code> 노드를 반환합니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "기호 미분 엔진에 <code>x² · sin(3x)</code>를 넣어 얻은 정확한 도함수는?",
    "choices": [
      "2x·cos(3x) + x²·sin(3x)",
      "2x·sin(3x) + 3x²·cos(3x)",
      "2x·sin(3x) + x²·cos(3x)",
      "6x·cos(3x) + x²·sin(3x)"
    ],
    "answer": 1,
    "okMsg": "곱의 미분법 + 연쇄법칙: 2x·sin(3x) + x²·(3 cos(3x))!",
    "explanationHtml": "속미분 <code>(3x)' = 3</code>이 곱해져 <code>2x·sin(3x) + 3x²·cos(3x)</code>입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "수치 미분, 기호 미분, 자동 미분(AutoDiff)의 특징 비교로 올바른 것은?",
    "choices": [
      "수치 미분은 dt 오차, 기호 미분은 식 팽창이 있고 자동 미분이 이를 해결한다",
      "수치 미분은 부동소수점 오차가 없으며 기호 미분보다 대규모 신경망에 빠르다",
      "기호 미분은 깊은 합성함수에서도 수식 길이가 늘어나지 않아 자동 미분보다 빠르다",
      "세 기법 모두 유한 차분 공식을 내부적으로 호출하므로 정확도와 속도가 동일하다"
    ],
    "answer": 0,
    "okMsg": "자동 미분은 계산 그래프 위에서 정확한 수치 미분값을 효율적으로 계산합니다!",
    "explanationHtml": "딥러닝 프레임워크(PyTorch 등)의 핵심 엔진이 바로 자동 미분입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "기호 적분이 기호 미분보다 컴퓨터로 구현하기 훨씬 어려운 이유는?",
    "choices": [
      "단순 재귀 규칙으로 안 풀리며 e^(-x²)처럼 초등함수 적분이 없는 경우도 있다",
      "적분은 정수 계수 다항식에서만 정의되어 실수 계수 함수에는 적용할 수 없기 때문이다",
      "컴퓨터는 무한 합을 처리하지 못해 어떤 함수도 기호적으로 적분할 수 없기 때문이다",
      "정적분과 달리 부정적분은 상수항 때문에 유일한 도함수가 존재하지 않기 때문이다"
    ],
    "answer": 0,
    "okMsg": "e^(-x²) 같은 함수는 초등함수 원시함수가 없어 결국 수치 적분으로 구해야 합니다!",
    "explanationHtml": "따라서 기호 연산(SymPy)과 수치 적분을 상호 보완적으로 사용합니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "이원수(Dual Number, <code>ε² = 0</code>)를 이용한 정방향 자동 미분에서 <code>f(x) = x² + 3x</code>에 <code>x = 2 + 1ε</code>을 대입한 결과 <code>f(2 + ε)</code>는?",
    "choices": [
      "10 + 4ε",
      "10 + 7ε",
      "7 + 10ε",
      "10 + 6ε"
    ],
    "answer": 1,
    "okMsg": "(2 + ε)² + 3(2 + ε) = (4 + 4ε) + (6 + 3ε) = 10 + 7ε → f(2)=10, f'(2)=7!",
    "explanationHtml": "<code>ε² = 0</code>을 적용해 전개하면 <code>(4 + 4ε + 0) + (6 + 3ε) = 10 + 7ε</code>이 되어 함숫값 <code>10</code>과 미분계수 <code>7</code>이 한 번에 얻어집니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "AST 기호 미분에서 합성 거듭제곱 노드 <code>Power(u, Number(n)).derivative('x')</code>가 연쇄법칙까지 반영해 반환해야 하는 트리는?",
    "choices": [
      "Product(Number(n), Power(u, Number(n - 1)))",
      "Product(Product(Number(n), Power(u, Number(n - 1))), u.derivative('x'))",
      "Product(Power(u.derivative('x'), Number(n - 1)), Number(n))",
      "Sum(Product(Number(n), Power(u, Number(n - 1))), u.derivative('x'))"
    ],
    "answer": 1,
    "okMsg": "겉미분 n·u^(n-1)에 속미분 u.derivative('x')까지 곱해야 연쇄법칙이 완성됩니다!",
    "explanationHtml": "<code>(u<sup>n</sup>)' = n · u<sup>n-1</sup> · u'</code>이므로 <code>Product(Product(Number(n), Power(u, Number(n - 1))), u.derivative('x'))</code>를 반환해야 합니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "벡터장(Vector Field)의 정확한 정의는?",
    "choices": [
      "공간의 각 점 (x, y)마다 벡터 F(x, y)를 대응시키는 함수",
      "공간의 각 점 (x, y)마다 실수 스칼라 값 하나를 대응시키는 함수",
      "고정된 원점에서 출발하는 단일 방향 벡터만 저장하는 자료구조",
      "주어진 행렬의 행렬식과 고윳값을 공간 좌표에 매핑하는 변환"
    ],
    "answer": 0,
    "okMsg": "각 위치마다 힘이나 바람의 화살표가 하나씩 심어져 있는 지도 = 벡터장!",
    "explanationHtml": "바람 지도, 유체 흐름, 중력장, 전기장이 모두 벡터장입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "원점에 놓인 중력 코어가 점 <code>(x, y)</code>에 작용하는 뉴턴 중력장 벡터 공식은? (단, <code>r = √(x² + y²)</code>)",
    "choices": [
      "F(x, y) = -k·(x, y) / r³",
      "F(x, y) = -k·(x, y)",
      "F(x, y) = +k·(x, y) / r²",
      "F(x, y) = (x, y) · r²"
    ],
    "answer": 0,
    "okMsg": "단위 방향 (-x/r, -y/r) × 역제곱 크기 (k/r²) = -k·(x, y) / r³!",
    "explanationHtml": "분모가 <code>r²</code>이 아니라 <strong><code>r³</code></strong>인 이유는 방향 벡터를 단위화할 때 <code>r</code>이 한 번 더 나뉘기 때문입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "뉴턴 역제곱 법칙에 따라 중심으로부터의 거리가 <code>2</code>배 멀어지면 중력의 크기는 어떻게 변하는가?",
    "choices": [
      "1/2배로 줄어든다",
      "1/4배로 줄어든다",
      "2배 커진다",
      "4배 커진다"
    ],
    "answer": 1,
    "okMsg": "거리 제곱에 반비례: 1 / 2² = 1/4배!",
    "explanationHtml": "거리가 3배 멀어지면 <code>1/9</code>배로 줄어듭니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "공간에 중력 코어가 두 개 있을 때 합쳐진 중력장 <code>F_total(x, y)</code>을 구하는 방법은?",
    "choices": [
      "두 중력장 벡터를 성분별로 더한다: add(F₁, F₂)",
      "두 중력장 벡터의 내적을 구해 새 힘의 방향으로 삼는다",
      "두 중력장 중 크기가 더 큰 쪽 하나만 선택하고 나머지는 버린다",
      "두 중력장 벡터의 성분을 각각 곱한 뒤 2로 나누어 평균을 낸다"
    ],
    "answer": 0,
    "okMsg": "힘의 중첩 원리: 각 중력장이 만드는 힘 벡터를 그대로 더하면 합력장 완성!",
    "explanationHtml": "벡터 덧셈으로 다체 중력 시뮬레이션을 쉽게 구현할 수 있습니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "중력장 시뮬레이션 코드에서 점 <code>(x, y)</code>가 중심 <code>(0, 0)</code>에 도달할 때 반드시 처리해야 하는 예외는?",
    "choices": [
      "r = 0에서 0으로 나누기 발산이 생기므로 최소 반지름 제한을 둔다",
      "중심에서 힘의 방향이 반대로 뒤집히므로 벡터 부호를 양수로 바꾼다",
      "중심 근처에서 속도가 0으로 멈추므로 강제로 속도를 2배로 끌어올린다",
      "역제곱 법칙은 원점에서 0으로 수렴하므로 별도의 예외 처리가 불필요하다"
    ],
    "answer": 0,
    "okMsg": "분모 r³ = 0에 의한 ZeroDivisionError와 힘 무한대 폭발을 막아야 합니다!",
    "explanationHtml": "물리 엔진에서는 물체 반지름 안쪽을 충돌로 처리합니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "중력 상수 <code>k = 100</code>일 때 점 <code>(2, 0)</code>에서 작용하는 중력 벡터 <code>-100·(x, y)/r³</code>는?",
    "choices": [
      "(-25, 0)",
      "(-50, 0)",
      "(25, 0)",
      "(-12.5, 0)"
    ],
    "answer": 0,
    "okMsg": "r = 2, r³ = 8 → -100·(2, 0)/8 = (-25, 0)!",
    "explanationHtml": "중심 원점을 향해 크기 <code>25</code>로 끌어당깁니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "단순 인력장 <code>F(x, y) = (-x, -y)</code>가 실제 중력과 다른 결정적 차이점은?",
    "choices": [
      "힘의 방향이 중심이 아니라 바깥쪽을 향해 물체를 밀어낸다",
      "중심에서 멀어질수록 오히려 힘이 더 세진다(용수철 법칙)",
      "원점에 가까워질수록 힘의 크기가 무한대로 발산해 계산이 터진다",
      "물체의 위치와 무관하게 힘의 방향이 위쪽(+y)으로 고정되어 있다"
    ],
    "answer": 1,
    "okMsg": "(-x, -y)는 거리가 멀수록 화살표 길이가 커지지만, 실제 중력은 멀수록 약해집니다!",
    "explanationHtml": "<code>(-x, -y)</code>는 훅의 법칙(용수철 복원력)에 해당합니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "중력장 <code>F(x, y)</code>와 오일러 방법을 결합해 물체를 움직일 때, 매 스텝 <code>dt</code>마다 새로 계산해야 하는 값은?",
    "choices": [
      "현재 위치 (x, y)에서의 중력 가속도 F(x, y)",
      "초기 위치 s₀",
      "파이(π) 값",
      "질량의 제곱"
    ],
    "answer": 0,
    "okMsg": "위치가 바뀔 때마다 그 지점의 벡터장 F(x, y)를 다시 조회해 가속도로 삼습니다!",
    "explanationHtml": "매 프레임 <code>a = field(x, y)</code> → <code>v += a*dt</code> → <code>s += v*dt</code>로 갱신합니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "중력 상수 <code>k = 125</code>인 중력 코어가 원점에 있을 때, 점 <code>(3, 4)</code>에 작용하는 뉴턴 중력 벡터 <code>F(x, y) = -k·(x, y)/r³</code>는?",
    "choices": [
      "(-3, -4)",
      "(-15, -20)",
      "(-3/5, -4/5)",
      "(3, 4)"
    ],
    "answer": 0,
    "okMsg": "r = √(3² + 4²) = 5 → r³ = 125 → -125·(3, 4)/125 = (-3, -4)!",
    "explanationHtml": "거리 <code>r = 5</code>이므로 <code>r³ = 125</code>입니다. 따라서 <code>F(3, 4) = -125·(3, 4) / 125 = (-3, -4)</code>입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "원점 <code>(0, 0)</code>에 세기 <code>k = 1</code>인 코어가, 점 <code>(3, 0)</code>에 세기 <code>k = 4</code>인 코어가 놓여 있다. 두 코어 사이의 <code>x</code>축 위에서 합력 중력장 <code>F<sub>total</sub> = (0, 0)</code>이 되는 균형점의 <code>x</code>좌표는?",
    "choices": [
      "0.6",
      "1.0",
      "1.5",
      "2.0"
    ],
    "answer": 1,
    "okMsg": "1/x² = 4/(3 - x)² → 3 - x = 2x → x = 1.0!",
    "explanationHtml": "두 코어 사이(<code>0 &lt; x &lt; 3</code>)에서 양쪽 중력 크기가 같으려면 <code>1 / x² = 4 / (3 - x)²</code> → <code>3 - x = 2x</code> → <code>x = 1.0</code>입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "위치에너지 함수 <code>U(x, y)</code>의 그래디언트 <code>∇U = (∂U/∂x, ∂U/∂y)</code>가 가리키는 방향은?",
    "choices": [
      "에너지가 가장 가파르게 증가하는 오르막 방향",
      "에너지가 가장 가파르게 감소하는 내리막 방향",
      "등고선과 나란한 방향",
      "항상 원점 방향"
    ],
    "answer": 0,
    "okMsg": "그래디언트 ∇U는 항상 등고선에 수직인 가장 가파른 오르막 방향!",
    "explanationHtml": "따라서 에너지를 줄이는 내리막 방향은 마이너스를 붙인 <code>-∇U</code>입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "위치에너지 <code>U(x, y)</code>와 물리적 힘 벡터장 <code>F(x, y)</code> 사이의 정확한 관계식은?",
    "choices": [
      "F = +∇U",
      "F = -∇U",
      "F = 1 / ∇U",
      "F = U²"
    ],
    "answer": 1,
    "okMsg": "자연의 힘은 공이 언덕 아래로 굴러떨어지듯 에너지가 낮아지는 방향: F = -∇U!",
    "explanationHtml": "마이너스 부호가 내리막 방향을 뜻합니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "등고선 지도에서 그래디언트 화살표 <code>∇U</code>와 등고선 사이의 각도는 항상 몇 도인가?",
    "choices": [
      "0° (평행)",
      "45°",
      "90° (수직)",
      "180°"
    ],
    "answer": 2,
    "okMsg": "등고선을 따라가면 높이 변화가 0이므로, 최대 변화 방향인 그래디언트는 항상 등고선에 수직(90°)!",
    "explanationHtml": "빗물이 등고선에 수직으로 흘러내리는 것과 같은 원리입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "에너지 보존 법칙에 따라 물체가 중력 우물 깊숙이 떨어져 위치에너지 <code>U</code>가 감소하면 어떤 변화가 일어나는가?",
    "choices": [
      "운동에너지 (1/2)mv²가 증가하여 속력이 빨라진다",
      "속력이 느려진다",
      "질량이 늘어난다",
      "총 에너지가 0이 된다"
    ],
    "answer": 0,
    "okMsg": "운동에너지 + 위치에너지 = 일정! U가 줄어든 만큼 속력이 빨라집니다!",
    "explanationHtml": "슬링샷 기동 시 행성에 가까워질수록 비행선이 빨라지는 이유입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "스칼라장(Scalar Field)과 벡터장(Vector Field)의 차이로 옳은 것은?",
    "choices": [
      "스칼라장은 각 점에 숫자(온도), 벡터장은 화살표(힘)를 대응시킨다",
      "스칼라장은 2차원 평면에서만, 벡터장은 3차원 공간에서만 정의되는 함수이다",
      "스칼라장은 방향 정보만 담고, 벡터장은 크기 정보만 따로 분리해 저장한다",
      "스칼라장과 벡터장은 표기법만 다를 뿐 수학적으로는 완전히 동일한 개념이다"
    ],
    "answer": 0,
    "okMsg": "스칼라장(U)에 그래디언트(∇)를 취하면 벡터장(∇U)이 됩니다!",
    "explanationHtml": "온도 분포·위치에너지는 스칼라장, 풍속·중력장은 벡터장입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "위치에너지가 <code>U(x, y) = x² + 2y²</code>일 때 점 <code>(3, 1)</code>에서의 그래디언트 <code>∇U(3, 1)</code>은?",
    "choices": [
      "(6, 4)",
      "(-6, -4)",
      "(3, 2)",
      "(9, 2)"
    ],
    "answer": 0,
    "okMsg": "∂U/∂x = 2x = 6, ∂U/∂y = 4y = 4 → ∇U(3, 1) = (6, 4)!",
    "explanationHtml": "따라서 이 지점에서 작용하는 힘은 <code>F = -∇U = (-6, -4)</code>입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "위 문제의 <code>U(x, y) = x² + 2y²</code>에서 점 <code>(3, 1)</code>에 작용하는 힘 벡터 <code>F(3, 1)</code>은?",
    "choices": [
      "(6, 4)",
      "(-6, -4)",
      "(4, 6)",
      "(0, 0)"
    ],
    "answer": 1,
    "okMsg": "F = -∇U = (-6, -4) → 원점 바닥 쪽으로 끌어당김!",
    "explanationHtml": "음수 부호를 붙여 에너지가 낮아지는 바닥으로 향합니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "중력 위치에너지 <code>U(x, y) = -k / √(x² + y²)</code>에 <code>-∇U</code>를 계산하면 나오는 벡터장은?",
    "choices": [
      "뉴턴 역제곱 중력장 -k·(x, y) / r³",
      "선형 용수철 힘 -k·(x, y)",
      "균일한 중력장 (0, -k / r²)",
      "방사형 척력장 +k·(x, y) / r²"
    ],
    "answer": 0,
    "okMsg": "단 하나의 스칼라 에너지 함수 U = -k/r에서 역제곱 중력장 전체가 유도됩니다!",
    "explanationHtml": "연쇄법칙으로 <code>∂U/∂x = +k·x / r³</code>이므로 <code>-∇U = -k(x, y)/r³</code>입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "스칼라장 <code>U(x, y) = 2x² - 3xy</code>에서 점 <code>(1, 0)</code>을 지날 때, <code>U</code>가 <strong>가장 빠르게 증가하는 방향의 단위벡터</strong>는?",
    "choices": [
      "(4/5, -3/5)",
      "(-4/5, 3/5)",
      "(3/5, -4/5)",
      "(4, -3)"
    ],
    "answer": 0,
    "okMsg": "∇U = (4x - 3y, -3x) → ∇U(1, 0) = (4, -3) → 길이 5로 나누면 (4/5, -3/5)!",
    "explanationHtml": "편미분하면 <code>∇U(x, y) = (4x - 3y, -3x)</code>이고 <code>∇U(1, 0) = (4, -3)</code>입니다. 길이 <code>5</code>로 정규화하면 단위벡터 <code>(4/5, -3/5)</code>입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "위치에너지 <code>U(x, y) = (x - 1)² + 4(y + 2)²</code>에서 힘 벡터 <code>F = -∇U</code>가 영벡터 <code>(0, 0)</code>이 되는 안정 평형점 <code>(x, y)</code>는?",
    "choices": [
      "(-1, 2)",
      "(1, -2)",
      "(1, 2)",
      "(2, -1)"
    ],
    "answer": 1,
    "okMsg": "∂U/∂x = 2(x - 1) = 0, ∂U/∂y = 8(y + 2) = 0 → (1, -2)!",
    "explanationHtml": "힘이 <code>0</code>이 되려면 <code>∇U = (2(x - 1), 8(y + 2)) = (0, 0)</code>이어야 하므로 안정 평형점은 <code>(1, -2)</code>입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "평지·진공에서 초기 속력 <code>v</code>, 발사각 <code>θ</code>로 쏜 포탄의 사거리 공식은?",
    "choices": [
      "R(θ) = (v² / g) · sin(2θ)",
      "R(θ) = (v² / g) · cos(θ)",
      "R(θ) = (v / g) · sin(2θ)",
      "R(θ) = (2v / g) · sin(θ)"
    ],
    "answer": 0,
    "okMsg": "체공시간 2v sin θ / g × 가로속도 v cos θ = (v²/g)·sin(2θ)!",
    "explanationHtml": "배각 공식 <code>2 sin θ cos θ = sin(2θ)</code>로 깔끔하게 정리됩니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "평지·진공 상태에서 포탄이 가장 멀리 날아가는 최적 발사각 <code>θ</code>는?",
    "choices": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "answer": 1,
    "okMsg": "sin(2θ)가 최댓값 1이 되는 2θ = 90° → θ = 45°!",
    "explanationHtml": "도함수 <code>R'(θ) = (2v²/g)cos(2θ) = 0</code>을 풀어도 <code>45°</code>입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "평지·진공에서 발사각 <code>30°</code>와 <code>60°</code>의 사거리 비교로 옳은 것은?",
    "choices": [
      "30°가 더 멀리 간다",
      "60°가 더 멀리 간다",
      "두 각도의 사거리는 정확히 같다",
      "비교할 수 없다"
    ],
    "answer": 2,
    "okMsg": "sin(2×30°) = sin(60°) = sin(120°) = sin(2×60°)이므로 사거리 동일!",
    "explanationHtml": "<code>60°</code>는 더 높이 오래 뜨고, <code>30°</code>는 낮고 빠르게 날아가 같은 지점에 떨어집니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "초기 속력 <code>v</code>, 발사각 <code>θ</code>인 포탄의 초기 속도 벡터 <code>(vx, vy)</code>는?",
    "choices": [
      "(v cos θ, v sin θ)",
      "(v sin θ, v cos θ)",
      "(v, θ)",
      "(v tan θ, v)"
    ],
    "answer": 0,
    "okMsg": "극좌표 → 직교좌표 변환: (v cos θ, v sin θ)!",
    "explanationHtml": "가로 속도는 일정(진공 시), 세로 속도는 중력으로 감소합니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "평지에서 <code>90°</code>로 수직 발사한 포탄의 수평 사거리 <code>R(90°)</code>는?",
    "choices": [
      "최대가 된다",
      "0 (제자리에 떨어진다)",
      "v² / g",
      "무한대"
    ],
    "answer": 1,
    "okMsg": "sin(180°) = 0 → 수직으로 쏘면 제자리에 떨어져 사거리 0!",
    "explanationHtml": "수평 속도 <code>v cos 90° = 0</code>이므로 앞으로 나아가지 못합니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "초기 속력 <code>v = 20 m/s</code>, 중력 <code>g = 10 m/s²</code>일 때 평지·진공에서의 최대 사거리는?",
    "choices": [
      "20 m",
      "40 m",
      "80 m",
      "400 m"
    ],
    "answer": 1,
    "okMsg": "R(45°) = 20² / 10 × sin(90°) = 400 / 10 = 40 m!",
    "explanationHtml": "<code>v² / g = 400 / 10 = 40</code>미터입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "발사 지점과 목표 지점의 높이가 다르거나 맞바람·공기 저항이 있을 때, <code>45°</code> 공식 대신 쓰는 실전 해법은?",
    "choices": [
      "저항과 고도 차이를 무시하고 이론적 최대 사거리 각도 45°로 쏜다",
      "오일러 시뮬레이터를 사거리 함수로 만들어 최적각을 탐색한다",
      "중력 가속도 g를 0으로 근사한 뒤 직선 궤적의 교점을 계산한다",
      "초기 속력을 절반으로 줄인 뒤 해석적 포물선 공식을 그대로 적용한다"
    ],
    "answer": 1,
    "okMsg": "닫힌 공식이 깨지는 현실 조건에서는 물리 시뮬레이션 함수로 최적각을 찾습니다!",
    "explanationHtml": "맞바람·고도 차에 따라 최적각은 45°보다 크거나 작아집니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "평지·진공에서 포탄이 다시 땅(<code>y = 0</code>)에 떨어질 때까지의 체공 시간 <code>T</code>는?",
    "choices": [
      "v sin θ / g",
      "2v sin θ / g",
      "v cos θ / g",
      "v² / g"
    ],
    "answer": 1,
    "okMsg": "올라가는 시간 (v sin θ / g) + 내려오는 시간 (v sin θ / g) = 2v sin θ / g!",
    "explanationHtml": "<code>y(t) = v sin θ · t - (1/2)gt² = 0</code>의 양수 근입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "평지·진공에서 초기 속력 <code>v = 20 m/s</code>, 중력 <code>g = 10 m/s²</code>, 발사각 <code>30°</code>로 쏜 포탄의 수평 사거리 <code>R</code>과 최고 높이 <code>H</code>는 각각?",
    "choices": [
      "R = 20√3 m, H = 5 m",
      "R = 20 m, H = 10 m",
      "R = 40 m, H = 5 m",
      "R = 20√3 m, H = 15 m"
    ],
    "answer": 0,
    "okMsg": "R = (400/10)·sin 60° = 20√3 m, v_y = 10이므로 H = 10²/(20) = 5 m!",
    "explanationHtml": "사거리는 <code>R = (v²/g) sin(2θ) = 40 × (√3/2) = 20√3 m</code>이고, 수직 초기속도 <code>v<sub>y</sub> = 20 sin 30° = 10 m/s</code>이므로 최고 높이는 <code>H = v<sub>y</sub>² / (2g) = 5 m</code>입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "높이 <code>h = 20 m</code>인 절벽 위에서 수평 방향(<code>θ = 0°</code>)으로 초기 속력 <code>v = 15 m/s</code>로 포탄을 쏘았을 때(<code>g = 10 m/s²</code>), 지면에 닿는 수평 거리는?",
    "choices": [
      "15 m",
      "20 m",
      "30 m",
      "45 m"
    ],
    "answer": 2,
    "okMsg": "낙하 시간 (1/2)(10)t² = 20 → t = 2초 → 수평 거리 15 × 2 = 30 m!",
    "explanationHtml": "수직 자유낙하 <code>(1/2)gt² = 5t² = 20</code>에서 <code>t = 2</code>초가 걸립니다. 그동안 수평으로 등속 이동하므로 <code>15 × 2 = 30 m</code>입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "함수 <code>R(θ, φ)</code>의 최댓값을 찾는 <strong>경사 상승법(Gradient Ascent)</strong>의 갱신 공식은?",
    "choices": [
      "p_new = p + η · ∇R(p)",
      "p_new = p - η · ∇R(p)",
      "p_new = p × ∇R(p)",
      "p_new = p / ∇R(p)"
    ],
    "answer": 0,
    "okMsg": "최대화(산 오르기)는 그래디언트 방향 그대로 플러스(+)!",
    "explanationHtml": "반대로 최솟값을 찾는 경사 하강법은 마이너스(<code>-</code>)를 씁니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "경사 상승법 반복문(<code>while</code>)의 표준 종료 조건은?",
    "choices": [
      "그래디언트 크기 |∇f|가 허용치(tolerance)보다 작아질 때",
      "현재 위치 좌표 x의 부호가 양수에서 음수로 바뀔 때",
      "반복 횟수가 차원 수와 동일한 정확히 3회에 도달할 때",
      "목적 함수의 함숫값 f(x)가 0 이하로 떨어지는 순간에 도달할 때"
    ],
    "answer": 0,
    "okMsg": "정상에서는 경사가 평평해져 |∇f| ≈ 0이 되므로 이를 종료 조건으로 삼습니다!",
    "explanationHtml": "<code>while length(grad) &gt; tolerance:</code> 패턴을 사용합니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "경사 상승법과 경사 하강법의 유일한 수식 차이는?",
    "choices": [
      "업데이트 시 그래디언트 앞의 부호 (+ vs -)",
      "사용하는 좌표계",
      "차원 수",
      "종료 조건"
    ],
    "answer": 0,
    "okMsg": "상승법은 +η·∇f(최대화), 하강법은 -η·∇f(최소화)!",
    "explanationHtml": "실제로 <code>f</code>의 최대화는 <code>-f</code>의 최소화와 완전히 동치입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>f(x, y) = -(x - 3)² - (y - 2)² + 10</code>의 정상 <code>(3, 2)</code>에서 그래디언트 <code>∇f(3, 2)</code>는?",
    "choices": [
      "(0, 0)",
      "(3, 2)",
      "(10, 10)",
      "(-6, -4)"
    ],
    "answer": 0,
    "okMsg": "꼭대기에서는 어느 방향으로도 기울기가 0이므로 ∇f = (0, 0)!",
    "explanationHtml": "따라서 업데이트가 멈추고 최적점에 안착합니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "경사 상승법의 이동 경로는 등고선과 어떤 각도로 교차하며 올라가는가?",
    "choices": [
      "평행(0°)",
      "수직(90°)",
      "45°",
      "무작위"
    ],
    "answer": 1,
    "okMsg": "그래디언트 방향을 따라가므로 항상 등고선에 수직으로 최단 등반합니다!",
    "explanationHtml": "등고선을 가로질러 가장 빠르게 정상으로 향합니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "함수 <code>f(x, y) = -(x - 3)² - (y - 2)² + 10</code>에서 출발점 <code>(1, 0)</code>의 그래디언트 <code>∇f(1, 0)</code>은?",
    "choices": [
      "(4, 4)",
      "(-4, -4)",
      "(2, 2)",
      "(3, 2)"
    ],
    "answer": 0,
    "okMsg": "∂f/∂x = -2(1-3) = 4, ∂f/∂y = -2(0-2) = 4 → (4, 4)!",
    "explanationHtml": "정상 <code>(3, 2)</code>를 향해 곧장 가리키는 오르막 화살표입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "경사 상승법에서 보폭(학습률 <code>η</code>)을 지나치게 크게 잡으면 발생하는 현상은?",
    "choices": [
      "보폭이 클수록 이동 거리가 길어져 가장 빠르게 정상에 수렴한다",
      "정상을 훌쩍 뛰어넘어 진동하거나 무한대로 발산한다",
      "기울기가 0으로 계산되어 첫 출발점에서 제자리에 멈춘다",
      "지형의 모든 지역 최댓값이 사라지고 전역 최댓값만 남는다"
    ],
    "answer": 1,
    "okMsg": "보폭이 너무 크면 꼭대기를 넘어가 반대편으로 튕기며 발산(폭발)합니다!",
    "explanationHtml": "반대로 너무 작으면 수렴이 지나치게 느려집니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "봉우리가 여러 개인 지형에서 경사 상승법이 낮은 봉우리에 갇히는 현상과 해결책은?",
    "choices": [
      "지역 최댓값 함정 — 여러 출발점에서 실행해 최고 결과를 고른다",
      "전역 최댓값 함정 — 학습률 보폭을 0으로 줄여 이동을 고정한다",
      "과적합 현상 — 훈련 데이터의 절반을 삭제해 지형을 단순화한다",
      "부동소수점 오차 — 모든 좌표를 정수형으로 변환해 경사를 계산한다"
    ],
    "answer": 0,
    "okMsg": "다중 출발점(Multi-start)으로 여러 봉우리를 탐색해 전역 최댓값을 찾습니다!",
    "explanationHtml": "경사 기반 탐색은 국소 정보만 보므로 초기값 선택이 중요합니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>f(x) = -2(x - 5)² + 10</code>에 경사 상승법 <code>x<sub>n+1</sub> = x<sub>n</sub> + η·f'(x<sub>n</sub>)</code>을 적용하면 <code>x<sub>n+1</sub> - 5 = (1 - 4η)(x<sub>n</sub> - 5)</code>가 된다. 발산하지 않고 정상 <code>x = 5</code>로 수렴하기 위한 양수 학습률 <code>η</code>의 범위는?",
    "choices": [
      "0 < η < 0.25",
      "0 < η < 0.5",
      "0 < η < 1.0",
      "0 < η < 2.0"
    ],
    "answer": 1,
    "okMsg": "|1 - 4η| < 1을 풀면 0 < η < 0.5! (η = 0.25이면 단 1걸음에 도착)",
    "explanationHtml": "오차가 매 스텝 줄어들려면 <code>|1 - 4η| &lt; 1</code>이어야 하므로 <code>0 &lt; η &lt; 0.5</code>입니다. <code>η ≥ 0.5</code>이면 정상을 뛰어넘어 진동·발산합니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>f(x, y) = -(x - 3)² - 2(y - 1)²</code>에서 출발점 <code>(1, 0)</code>, 학습률 <code>η = 0.25</code>로 경사 상승법을 <strong>2걸음</strong> 진행한 위치는?",
    "choices": [
      "(2.0, 1.0)",
      "(2.5, 1.0)",
      "(2.5, 0.5)",
      "(3.0, 1.0)"
    ],
    "answer": 1,
    "okMsg": "1걸음: (1,0)+0.25(4,4)=(2,1) → 2걸음: (2,1)+0.25(2,0)=(2.5, 1.0)!",
    "explanationHtml": "<code>∇f = (-2(x - 3), -4(y - 1))</code>입니다. 1걸음: <code>(1, 0) + 0.25(4, 4) = (2, 1)</code>. 2걸음: <code>(2, 1) + 0.25(2, 0) = (2.5, 1.0)</code>입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "CD 음질 기준 <code>44,100 Hz</code> 샘플링으로 녹음한 <code>1</code>초짜리 소리 파일은 몇 차원 벡터로 볼 수 있는가?",
    "choices": [
      "440차원",
      "44,100차원",
      "2차원",
      "100차원"
    ],
    "answer": 1,
    "okMsg": "1초 동안 44,100개의 압력 숫자를 기록하므로 44,100차원 벡터!",
    "explanationHtml": "디지털 오디오는 결국 긴 실수 배열(벡터)입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "정현파 <code>f(t) = A · sin(2π · f · t)</code>에서 <code>A</code>와 <code>f</code>가 소리에서 각각 결정하는 요소는?",
    "choices": [
      "A = 음량(크기), f = 음높이(주파수)",
      "A = 음높이(주파수), f = 음량",
      "A = 주기(파장), f = 위상차",
      "A = 전파 속도, f = 이동 거리"
    ],
    "answer": 0,
    "okMsg": "진폭 A가 크면 큰 소리, 주파수 f가 크면 높은 음!",
    "explanationHtml": "예: <code>440 Hz</code>는 라(A4), <code>880 Hz</code>는 한 옥타브 높은 라(A5)입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "정현파 공식 <code>sin(2π · f · t)</code>에 <code>2π</code>가 곱해지는 이유는?",
    "choices": [
      "사인 주기가 2π이므로 t = 1초일 때 정확히 f바퀴 진동하게 하려고",
      "단위원의 넓이 πr²에 맞추어 파형의 진폭 크기를 정규화하기 위해",
      "소리 파동의 음량을 2π배 키워 사람이 들을 수 있게 증폭하기 위해",
      "시간 t가 증가할 때 사인 함숫값이 음수로 내려가는 구간을 제거하기 위해"
    ],
    "answer": 0,
    "okMsg": "t가 1초 지날 때 각도가 2π·f만큼 돌아 정확히 f Hz 진동을 만듭니다!",
    "explanationHtml": "각속도 <code>ω = 2πf</code>입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "두 사인파를 같은 시각끼리 그대로 더하는 연산 <code>f₁(t) + f₂(t)</code>의 음향적 결과는?",
    "choices": [
      "두 음이 동시에 울리는 화음(또는 새 음색)이 만들어진다",
      "서로 다른 두 주파수가 상쇄 간섭을 일으켜 소리가 사라진다",
      "두 파동의 주파수가 서로 곱해져 훨씬 높은 단일음이 나온다",
      "두 파동이 이어 붙여져 전체 재생 시간이 원래의 2배가 된다"
    ],
    "answer": 0,
    "okMsg": "파동의 중첩 = 벡터 덧셈 = 화음과 음색 합성!",
    "explanationHtml": "서로 다른 주파수 파동을 더해 피아노·바이올린 같은 음색을 합성합니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "주파수가 <code>220 Hz</code>인 음에서 정확히 한 옥타브 높은 음의 주파수는?",
    "choices": [
      "330 Hz",
      "440 Hz",
      "660 Hz",
      "222 Hz"
    ],
    "answer": 1,
    "okMsg": "한 옥타브 상승 = 주파수 2배 = 440 Hz!",
    "explanationHtml": "음악에서 옥타브는 주파수 <code>2</code>배 관계입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "주파수가 <code>440 Hz</code>인 음파의 주기 <code>T</code>(한 번 진동하는 데 걸리는 시간)는?",
    "choices": [
      "440초",
      "1/440초",
      "2π/440초",
      "880초"
    ],
    "answer": 1,
    "okMsg": "주기 T = 1 / f = 1/440초!",
    "explanationHtml": "1초에 440번 떨리므로 1회 진동 시간은 <code>1/440</code>초입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "홀수 배음 사인파 <code>sin(2πft) + (1/3)sin(6πft) + (1/5)sin(10πft) + ...</code>를 무한히 더하면 어떤 파형에 수렴하는가?",
    "choices": [
      "직선 0",
      "각진 사각파(Square Wave)",
      "단일 사인파",
      "원"
    ],
    "answer": 1,
    "okMsg": "부드러운 사인파들을 홀수 배음으로 쌓으면 칼같이 각진 사각파가 탄생합니다!",
    "explanationHtml": "푸리에 급수의 가장 유명한 시각적 사례입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "똑같은 주파수와 진폭을 가진 두 사인파가 정확히 반 주기(위상 <code>π</code>) 어긋나 더해질 때 일어나는 현상은?",
    "choices": [
      "소리가 2배 커진다",
      "완벽히 상쇄되어 침묵(0)이 된다 (상쇄 간섭)",
      "한 옥타브 올라간다",
      "사각파가 된다"
    ],
    "answer": 1,
    "okMsg": "sin(x) + sin(x + π) = sin(x) - sin(x) = 0! 노이즈 캔슬링의 원리!",
    "explanationHtml": "소리를 반대 위상 소리로 지우는 상쇄 간섭입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "나이퀴스트(Nyquist) 샘플링 정리에 따라 주파수 <code>f</code>인 파동을 왜곡(에일리어싱) 없이 복원하려면 최소 <code>2f</code> 초과의 샘플링이 필요하다. <code>8,000 Hz</code>로 녹음할 때 이론상 복원 가능한 최대 주파수는?",
    "choices": [
      "2,000 Hz",
      "4,000 Hz",
      "8,000 Hz",
      "16,000 Hz"
    ],
    "answer": 1,
    "okMsg": "최대 가용 주파수(나이퀴스트 주파수) = 샘플링 주파수의 절반 = 4,000 Hz!",
    "explanationHtml": "샘플링 주파수 <code>f<sub>s</sub> = 8,000 Hz</code>의 절반인 <code>4,000 Hz</code>를 초과하는 고주파 성분은 저주파로 접혀 왜곡(에일리어싱)됩니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "두 정현파 <code>sin(2π·100·t)</code>와 <code>sin(2π·104·t)</code>를 동시에 합성해 재생할 때, 소리의 크기가 주기적으로 커졌다 작아지는 맥놀이(Beat)는 1초에 몇 번 발생하는가?",
    "choices": [
      "2회",
      "4회",
      "102회",
      "204회"
    ],
    "answer": 1,
    "okMsg": "맥놀이 주파수는 두 주파수의 차 |104 - 100| = 4 Hz(초당 4회)!",
    "explanationHtml": "삼각함수 합-곱 공식에 의해 포락선 진동수는 두 주파수의 차이 <code>|f₂ - f₁| = |104 - 100| = 4 Hz</code>입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "1초 주기 함수 공간에서 두 함수 <code>f(t)</code>와 <code>g(t)</code>의 <strong>함수 내적</strong> 정의는?",
    "choices": [
      "∫₀¹ f(t) · g(t) dt",
      "f(1) + g(1)",
      "∫₀¹ [f(t) + g(t)] dt",
      "f'(t) · g'(t)"
    ],
    "answer": 0,
    "okMsg": "벡터 내적의 sum을 연속 구간 적분 ∫₀¹으로 확장한 <f, g> = ∫₀¹ f(t)·g(t) dt!",
    "explanationHtml": "코드에서는 수치 적분(리만 합) <code>sum(f(t)*g(t)*dt)</code>로 계산합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "서로 다른 정수 주파수 <code>m ≠ n</code>에 대해 <code>∫₀¹ sin(2πmt)·sin(2πnt) dt</code>의 값은?",
    "choices": [
      "0 (서로 직교)",
      "1/2",
      "1",
      "m·n"
    ],
    "answer": 0,
    "okMsg": "서로 다른 주파수 파동은 함수 공간에서 완벽히 직교(내적 = 0)!",
    "explanationHtml": "위쪽 양수 넓이와 아래쪽 음수 넓이가 한 주기 동안 대칭으로 완벽히 상쇄됩니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "같은 주파수 <code>n ≥ 1</code>에 대해 <code>∫₀¹ sin²(2πnt) dt</code>의 값은?",
    "choices": [
      "0",
      "1/2",
      "1",
      "2π"
    ],
    "answer": 1,
    "okMsg": "sin²은 항상 0 이상이며 한 주기 평균 높이가 정확히 1/2!",
    "explanationHtml": "따라서 푸리에 계수 공식에 <code>2</code>를 곱해 보정합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "푸리에 급수에서 상수항 <code>a₀ = ∫₀¹ f(t) dt</code>가 의미하는 것은?",
    "choices": [
      "파동의 1주기 평균값(직류 오프셋)",
      "최대 주파수",
      "파동의 기울기",
      "항상 0"
    ],
    "answer": 0,
    "okMsg": "파동이 전체적으로 위아래로 얼마나 떠 있는지 나타내는 평균 높이!",
    "explanationHtml": "위아래가 대칭인 순수 사인파는 <code>a₀ = 0</code>입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "임의의 정수 <code>m, n</code>에 대해 사인파와 코사인파의 내적 <code>∫₀¹ sin(2πmt)·cos(2πnt) dt</code>의 값은?",
    "choices": [
      "항상 0",
      "항상 1/2",
      "m = n일 때 1",
      "1"
    ],
    "answer": 0,
    "okMsg": "사인과 코사인은 같은 주파수라도 항상 서로 직교(내적 = 0)!",
    "explanationHtml": "그래서 <code>aₙ</code>을 구할 때 사인 항이 전부 사라지고, <code>bₙ</code>을 구할 때 코사인 항이 전부 사라집니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "복합 파동 <code>f(t)</code>에서 <code>n</code>배음 사인 성분 진폭 <code>bₙ</code>을 꺼내는 푸리에 계수 공식은?",
    "choices": [
      "bₙ = 2 ∫₀¹ f(t)·sin(2πnt) dt",
      "bₙ = ∫₀¹ f(t) dt",
      "bₙ = (1/2) ∫₀¹ f(t)·sin(2πnt) dt",
      "bₙ = f(n)"
    ],
    "answer": 0,
    "okMsg": "내적 적분 ∫₀¹ f(t)sin(2πnt)dt에 2를 곱하면 정확히 bₙ만 살아남습니다!",
    "explanationHtml": "코사인 계수도 동일하게 <code>aₙ = 2 ∫₀¹ f(t)·cos(2πnt) dt</code>입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>f(t) = 0.8·sin(2π·1t) + 0.6·cos(2π·2t) + 0.4·sin(2π·3t)</code>에서 푸리에 계수 <code>b₃</code>와 <code>a₂</code>는?",
    "choices": [
      "b₃ = 0.4, a₂ = 0.6",
      "b₃ = 0.8, a₂ = 0.4",
      "b₃ = 0, a₂ = 0",
      "b₃ = 0.2, a₂ = 0.3"
    ],
    "answer": 0,
    "okMsg": "3배음 사인 앞 계수 0.4, 2배음 코사인 앞 계수 0.6!",
    "explanationHtml": "다른 항들은 내적 적분 시 직교성으로 모두 <code>0</code>이 되어 소거됩니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "시간 영역의 복합 파동 <code>f(t)</code>를 푸리에 분해해 각 주파수별 세기(계수 크기)를 막대그래프로 나타낸 것을 무엇이라 하는가?",
    "choices": [
      "주파수 스펙트럼",
      "등고선 지도",
      "결정 경계",
      "수식 트리"
    ],
    "answer": 0,
    "okMsg": "어느 주파수 성분이 얼마나 들어 있는지 한눈에 보여 주는 주파수 스펙트럼!",
    "explanationHtml": "이퀄라이저와 음성 인식, 신호 해독의 기본 도구입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "주기 1초 함수 <code>f(t) = 3 + 4·sin(2πt) + 2·cos(4πt)</code>에 대해 함수 내적 <code>∫<sub>0</sub><sup>1</sup> f(t)·sin(2πt) dt</code>의 값은?",
    "choices": [
      "1",
      "2",
      "4",
      "8"
    ],
    "answer": 1,
    "okMsg": "직교성으로 4·sin(2πt) 항만 남고 ∫₀¹ sin²(2πt) dt = 1/2이므로 4 × 1/2 = 2!",
    "explanationHtml": "상수항과 <code>cos(4πt)</code>는 <code>sin(2πt)</code>와 직교해 적분이 <code>0</code>이 됩니다. 남은 항은 <code>4 ∫<sub>0</sub><sup>1</sup> sin²(2πt) dt = 4 × (1/2) = 2</code>입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "파세발(Parseval) 정리(함수공간 피타고라스 정리)를 이용해 <code>f(t) = 3·sin(2πt) + 4·cos(4πt)</code>의 구간 <code>[0, 1]</code> 에너지 <code>∫<sub>0</sub><sup>1</sup> [f(t)]² dt</code>를 구하면?",
    "choices": [
      "5",
      "12.5",
      "25",
      "50"
    ],
    "answer": 1,
    "okMsg": "교차항은 직교해 0, 제곱항 적분은 각각 1/2이므로 (3² + 4²) × 1/2 = 12.5!",
    "explanationHtml": "<code>sin(2πt)</code>와 <code>cos(4πt)</code>는 직교하므로 교차항 적분은 <code>0</code>입니다. 따라서 <code>9(1/2) + 16(1/2) = 25/2 = 12.5</code>입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "흩어진 데이터 <code>(x_i, y_i)</code>에 가장 잘 맞는 직선 <code>f(x) = a·x + b</code>를 찾는 기법은?",
    "choices": [
      "선형 회귀 (Linear Regression)",
      "푸리에 분해",
      "외적",
      "오일러 방법"
    ],
    "answer": 0,
    "okMsg": "데이터 추세를 가장 잘 설명하는 직선을 찾는 선형 회귀!",
    "explanationHtml": "연속적인 수치 값을 예측하는 대표적인 지도학습 회귀 모델입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "비용함수 <code>C(a, b)</code>를 최소화하기 위한 경사 하강법(Gradient Descent)의 갱신 공식은?",
    "choices": [
      "a ← a - η·(∂C/∂a), b ← b - η·(∂C/∂b)",
      "a ← a + η·(∂C/∂a), b ← b + η·(∂C/∂b)",
      "a ← a × (∂C/∂a)",
      "a ← 0"
    ],
    "answer": 0,
    "okMsg": "비용을 줄여야 하므로 그래디언트 반대 방향(마이너스 -)으로 이동!",
    "explanationHtml": "기울기가 양수면 왼쪽으로, 음수면 오른쪽으로 이동해 바닥점을 찾습니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "선형 회귀에서 2차원 매개변수 공간 <code>(a, b)</code> 위의 점 하나가 의미하는 것은?",
    "choices": [
      "데이터 공간의 직선 f(x) = a·x + b 하나 전체",
      "데이터 점 하나",
      "오차 값 하나",
      "학습률"
    ],
    "answer": 0,
    "okMsg": "매개변수 공간 (a, b)를 이동하는 것은 데이터 위의 직선을 회전·이동시키는 것과 같습니다!",
    "explanationHtml": "함수 공간을 매개변수 벡터공간으로 바꿔 탐색하는 관점입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "평균제곱오차(MSE)의 정의로 올바른 것은?",
    "choices": [
      "제곱 오차 합을 N으로 나눈 값: (1/N) ∑(f(xᵢ) - yᵢ)²",
      "예측값과 실제값 차이의 부호를 유지한 단순 합: ∑(f(xᵢ) - yᵢ)",
      "전체 데이터 중 가장 크게 빗나간 단일 오차의 절댓값 max|f(xᵢ) - yᵢ|",
      "데이터 개수 N에 평균 절댓값 오차를 곱한 값: N · ∑|f(xᵢ) - yᵢ|"
    ],
    "answer": 0,
    "okMsg": "Mean Squared Error = 제곱 오차들의 평균!",
    "explanationHtml": "데이터 개수가 달라져도 비용 크기를 공정하게 비교할 수 있습니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "경사 하강법이 비용함수 바닥점(최솟값)에 도달했을 때 <code>(∂C/∂a, ∂C/∂b)</code>의 값은?",
    "choices": [
      "(0, 0)",
      "(1, 1)",
      "무한대",
      "음수"
    ],
    "answer": 0,
    "okMsg": "골짜기 바닥은 평평하므로 두 편미분이 모두 0!",
    "explanationHtml": "선형 회귀의 MSE 비용함수는 볼록하므로 바닥점이 전역 최솟값입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "선형 회귀에서 비용함수(제곱 오차 합) <code>∑ (f(x_i) - y_i)²</code>에 오차를 <strong>제곱</strong>하는 이유로 가장 적절한 것은?",
    "choices": [
      "부호 상쇄를 막고 미분 가능하며 큰 오차에 더 큰 벌점을 주기 때문",
      "오차의 수치 크기를 줄여 부동소수점 오버플로를 방지하기 때문",
      "비용함수의 값이 음수 영역으로 내려가도록 유도해 학습을 끝내기 때문",
      "원점에서 뾰족한 꺾임점을 만들어 미분이 불가능하게 만들기 때문"
    ],
    "answer": 0,
    "okMsg": "절댓값은 0에서 뾰족해 미분 불가하지만, 제곱 오차는 매끄럽고 큰 오차를 강하게 벌합니다!",
    "explanationHtml": "경사 하강법을 안정적으로 적용할 수 있는 볼록(Convex) 그릇 형태가 됩니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "데이터 점 <code>(1, 2), (2, 3), (3, 5)</code>에 대해 직선 <code>y = x + 1</code>의 제곱 오차 합은?",
    "choices": [
      "0",
      "1",
      "2",
      "4"
    ],
    "answer": 1,
    "okMsg": "예측 (2, 3, 4) vs 실제 (2, 3, 5) → 0² + 0² + (-1)² = 1!",
    "explanationHtml": "비용이 <code>1</code>로, <code>y = 2x</code>(비용 2)보다 더 잘 맞는 직선입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "고도 <code>x</code>가 <code>0~3000</code>처럼 매우 큰 숫자일 때 경사 하강법이 <code>NaN</code>으로 폭발(발산)하는 현상을 막는 필수 전처리는?",
    "choices": [
      "데이터를 0~1 범위 등으로 정규화(스케일링)한 뒤 학습한다",
      "입력 데이터 전체에 1000을 곱해 기울기 대비 오차 비율을 키운다",
      "학습률 보폭을 100 이상으로 키워 한 번에 최솟값으로 이동한다",
      "고도 값이 큰 상위 데이터 절반을 삭제하고 나머지 오차를 무시한다"
    ],
    "answer": 0,
    "okMsg": "입력 스케일이 너무 크면 그래디언트가 폭발하므로 0~1 정규화가 실전 철칙입니다!",
    "explanationHtml": "학습 후 매개변수만 원래 단위로 되돌리면 안정적으로 최적 직선을 얻습니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "세 데이터 점 <code>(0, 1), (1, 3), (2, 5)</code>에 대해 모델 <code>f(x) = a·x + 1</code>의 제곱 오차 합 <code>L(a) = ∑(f(x<sub>i</sub>) - y<sub>i</sub>)²</code>를 미분했을 때, <code>a = 1</code>에서의 기울기 <code>dL/da</code>는?",
    "choices": [
      "-10",
      "-5",
      "5",
      "10"
    ],
    "answer": 0,
    "okMsg": "L(a) = (a - 2)² + (2a - 4)² = 5(a - 2)² → dL/da = 10(a - 2) → a=1에서 -10!",
    "explanationHtml": "<code>L(a) = 0² + (a - 2)² + (2a - 4)² = 5(a - 2)²</code>이므로 <code>dL/da = 10(a - 2)</code>입니다. <code>a = 1</code>일 때 <code>-10</code>(음수)이므로 경사 하강법은 <code>a</code>를 <code>2</code> 쪽으로 증가시킵니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "단일 변수 선형 회귀에서 <code>N</code>개 데이터의 평균 좌표를 <code>(x̄, ȳ)</code>라 할 때, 제곱 오차 합을 최소화하는 최적 직선 <code>y = a·x + b</code>가 <strong>반드시 통과하는 점</strong>은?",
    "choices": [
      "원점 (0, 0)",
      "데이터의 무게중심 (x̄, ȳ)",
      "첫 번째 데이터 점 (x₁, y₁)",
      "y절편 (0, ȳ)"
    ],
    "answer": 1,
    "okMsg": "∂C/∂b = 0 조건에서 a·x̄ + b = ȳ가 성립하므로 항상 평균점 (x̄, ȳ)를 지납니다!",
    "explanationHtml": "비용함수를 절편 <code>b</code>로 편미분해 <code>0</code>으로 놓으면 <code>∑(a·x<sub>i</sub> + b - y<sub>i</sub>) = 0</code> → <code>a·x̄ + b = ȳ</code>이므로 최적 직선은 반드시 <code>(x̄, ȳ)</code>를 지납니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "중고 비행선 가격이나 고공 풍속처럼 값이 점점 줄어 0에 가까워지지만 음수는 되지 않는 데이터에 가장 적합한 모델은?",
    "choices": [
      "직선 y = ax + b",
      "지수 감쇠 곡선 f(x) = q · r^x (0 < r < 1)",
      "상수 함수",
      "수직선"
    ],
    "answer": 1,
    "okMsg": "지수 감쇠 곡선은 아무리 x가 커져도 음수로 떨어지지 않고 0에 매끄럽게 수렴합니다!",
    "explanationHtml": "직선 모델은 큰 <code>x</code>에서 음수 예측이라는 물리적 모순을 일으킵니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "곡선 데이터를 단순 직선 모델로 피팅해 오차가 크게 남고 추세를 놓치는 현상은?",
    "choices": [
      "과소적합 (Underfitting)",
      "과적합 (Overfitting)",
      "수렴",
      "정규화"
    ],
    "answer": 0,
    "okMsg": "모델이 너무 단순해 데이터 패턴을 못 담는 현상 = 과소적합!",
    "explanationHtml": "적절한 복잡도의 비선형 모델로 해결합니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "지수 감쇠 모델 <code>f(x) = 40 · (0.5)^x</code>에서 <code>x = 3</code>일 때의 예측값은?",
    "choices": [
      "20",
      "10",
      "5",
      "2.5"
    ],
    "answer": 2,
    "okMsg": "40 × (0.5)³ = 40 × (1/8) = 5!",
    "explanationHtml": "<code>x</code>가 1씩 늘 때마다 값이 정확히 절반(<code>40 → 20 → 10 → 5</code>)이 됩니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>f(x) = a·e^(-b·x)</code> (단, <code>a &gt; 0, b &gt; 0</code>)에서 <code>x → ∞</code>일 때 <code>f(x)</code>의 극한값은?",
    "choices": [
      "-∞",
      "0",
      "a",
      "+∞"
    ],
    "answer": 1,
    "okMsg": "e^(-∞) → 0이므로 항상 양수인 채로 0에 수렴합니다!",
    "explanationHtml": "물리적 감쇠·방사성 붕괴·감가상각 모델의 표준 형태입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "모델의 일반화 성능(과적합 여부)을 확인하기 위해 데이터를 나누는 기본 방식은?",
    "choices": [
      "모든 데이터로 학습한 뒤 같은 데이터로만 성능을 채점한다",
      "훈련(Train)으로 학습하고 보지 않은 테스트(Test)로 평가한다",
      "전체 데이터의 절반을 삭제해 모델이 외울 양을 줄인다",
      "정답 레이블 y를 제외하고 입력 x값만으로 오차를 측정한다"
    ],
    "answer": 1,
    "okMsg": "보지 않은 테스트 데이터에서의 오차가 낮아야 진짜 일반화 성능이 좋은 모델입니다!",
    "explanationHtml": "과적합 판별의 가장 기본적인 원칙입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "직선 회귀에서 비선형 곡선 회귀 <code>f(x) = q · r^x</code>로 모델을 바꿀 때, 비용함수(MSE)와 경사 하강법 알고리즘의 변화는?",
    "choices": [
      "비선형 모델이므로 MSE와 경사 하강법을 버리고 새 알고리즘을 써야 한다",
      "모델 식만 바꾸고 동일한 MSE와 경사 하강법을 그대로 재사용한다",
      "지수 함수는 미분할 수 없으므로 경사 하강법을 아예 적용할 수 없다",
      "비선형 항의 폭발을 막기 위해 x가 큰 훈련 데이터를 미리 삭제해야 한다"
    ],
    "answer": 1,
    "okMsg": "비용함수와 경사 하강법 프레임워크는 선형·비선형 모델 모두에 동일하게 작동합니다!",
    "explanationHtml": "<code>(q, r)</code> 공간에서 <code>C(q, r)</code>의 그래디언트 반대 방향으로 내려갑니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "훈련 데이터의 사소한 잡음까지 100% 통과하도록 차수를 지나치게 높여(예: 20차 다항식) 새 데이터 예측이 망가지는 현상은?",
    "choices": [
      "과소적합 (Underfitting)",
      "과적합 (Overfitting)",
      "정규화",
      "투영"
    ],
    "answer": 1,
    "okMsg": "잡음까지 외워 일반화 능력을 잃는 현상 = 과적합(Overfitting)!",
    "explanationHtml": "반대로 곡선 데이터를 단순 직선으로 억지 근사해 추세조차 못 잡는 것이 과소적합입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "지수 곡선 <code>y = q · r^x</code>의 양변에 자연로그 <code>ln</code>을 취해 직선 형태로 바꾸는 기법의 결과는?",
    "choices": [
      "ln(y) = ln(q) + x · ln(r)",
      "ln(y) = q + r · ln(x)",
      "y = ln(q) + x · ln(r)",
      "ln(y) = ln(q) · ln(r)"
    ],
    "answer": 0,
    "okMsg": "로그의 성질로 곱셈→덧셈, 지수→앞 계수로 내려와 완벽한 직선 식이 됩니다!",
    "explanationHtml": "로그 선형화로 비선형 경사 하강법의 훌륭한 초기값을 구할 수 있습니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "두 데이터 점 <code>(0, 10)</code>과 <code>(2, 2.5)</code>를 정확히 통과하는 지수 감쇠 모델 <code>y = q · r<sup>x</sup></code> (<code>r &gt; 0</code>)의 매개변수 <code>(q, r)</code>은?",
    "choices": [
      "q = 10, r = 0.25",
      "q = 10, r = 0.5",
      "q = 5, r = 0.5",
      "q = 10, r = 0.75"
    ],
    "answer": 1,
    "okMsg": "x=0에서 q=10, x=2에서 10·r² = 2.5 → r² = 0.25 → r = 0.5!",
    "explanationHtml": "<code>x = 0</code>을 대입하면 <code>q = 10</code>이고, <code>x = 2</code>를 대입하면 <code>10·r² = 2.5</code> → <code>r = 0.5</code>입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "서로 다른 <code>x</code>좌표를 가진 훈련 데이터 <code>5</code>개를 오차 <code>0</code>으로 완벽히 통과시킬 수 있는 최소 다항식 차수와, 이로 인해 발생하는 대표적 위험은?",
    "choices": [
      "3차 다항식 / 과소적합(표현력 부족)",
      "4차 다항식 / 과적합(일반화 성능 저하)",
      "5차 다항식 / 기울기 소실 발생",
      "2차 다항식 / 수치 발산 발생"
    ],
    "answer": 1,
    "okMsg": "계수 5개인 4차 다항식은 5개 점을 완벽 통과하지만, 잡음까지 외워 과적합 위험이 큽니다!",
    "explanationHtml": "<code>n</code>개의 점을 완벽히 보간하는 최소 다항식은 <code>n - 1</code>차(여기서는 <code>4차</code>)입니다. 하지만 훈련 오차가 <code>0</code>이 되더라도 새 데이터 예측이 크게 흔들리는 과적합 위험이 커집니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "입력 데이터를 '아군(<code>1</code>)' 또는 '적군(<code>0</code>)'처럼 두 범주 중 하나로 판정하는 문제는?",
    "choices": [
      "이진 분류 (Binary Classification)",
      "선형 회귀",
      "푸리에 분해",
      "수치 적분"
    ],
    "answer": 0,
    "okMsg": "출력이 연속 숫자가 아니라 0/1 두 클래스인 문제 = 이진 분류!",
    "explanationHtml": "스팸 필터, 질병 진단, 피아 식별 등이 대표적인 이진 분류입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "2차원 특성 평면에서 두 집단을 가르는 직선 <code>a·x + b·y + c = 0</code>을 무엇이라 부르는가?",
    "choices": [
      "결정 경계 (Decision Boundary)",
      "등고선",
      "접선",
      "점근선"
    ],
    "answer": 0,
    "okMsg": "부호가 +에서 -로 뒤집히며 분류 판정이 갈리는 선 = 결정 경계!",
    "explanationHtml": "3차원에서는 결정 평면, 고차원에서는 결정 초평면이 됩니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "전체 100개의 테스트 샘플 중 분류기가 96개를 올바르게 맞혔을 때의 정확도(Accuracy)는?",
    "choices": [
      "4%",
      "50%",
      "96%",
      "100%"
    ],
    "answer": 2,
    "okMsg": "96 / 100 = 0.96 = 96%!",
    "explanationHtml": "정확도는 전체 샘플 대비 정답 비율입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "로지스틱 회귀에서 시그모이드 함수 <code>σ(z) = 1 / (1 + e^(-z))</code>에 <code>z = 0</code>을 넣은 값은?",
    "choices": [
      "0",
      "0.5",
      "1",
      "e"
    ],
    "answer": 1,
    "okMsg": "1 / (1 + e⁰) = 1 / 2 = 0.5!",
    "explanationHtml": "결정 경계 딱 위(<code>z = 0</code>)에서는 아군·적군 확률이 정확히 반반(<code>0.5</code>)입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "<code>z</code>가 매우 큰 양수(<code>z → +∞</code>)일 때 시그모이드 <code>σ(z)</code>는 어느 값에 수렴하는가?",
    "choices": [
      "0",
      "0.5",
      "1",
      "+∞"
    ],
    "answer": 2,
    "okMsg": "e^(-∞) → 0이므로 1 / (1 + 0) = 1!",
    "explanationHtml": "반대로 <code>z → -∞</code>일 때는 <code>0</code>에 수렴하여 항상 <code>(0, 1)</code> 구간 확률을 출력합니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "결정 경계가 <code>L(x, y) = -2x + y + 4</code>이고 <code>L &gt; 0</code>이면 아군(<code>1</code>), <code>L &lt; 0</code>이면 적군(<code>0</code>)일 때, 점 <code>(4, 2)</code>의 판정은?",
    "choices": [
      "L = -2 < 0 → 적군(0)",
      "L = +2 > 0 → 아군(1)",
      "L = 0 → 경계 위",
      "L = -6 → 적군(0)"
    ],
    "answer": 0,
    "okMsg": "-2(4) + 2 + 4 = -8 + 6 = -2 < 0 → 적군(0)!",
    "explanationHtml": "직선 식에 좌표를 대입한 부호만으로 어느 구역인지 즉시 판정합니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "0 또는 1만 출력하는 계단 함수(정확도)에 경사 하강법을 직접 적용할 수 <strong>없는</strong> 이유는?",
    "choices": [
      "평평한 구간은 기울기가 0이고 경계에서는 미분 불가능하기 때문",
      "훈련 데이터에 대한 분류 정확도가 100%로 고정되어 변하지 않기 때문",
      "계단 함수에는 곱셈 연산이 없어 연쇄법칙을 전개할 수 없기 때문",
      "출력값이 0과 1의 이산 정수 대신 음수 실수만 반환하기 때문"
    ],
    "answer": 0,
    "okMsg": "기울기(그래디언트) 정보가 0이거나 없어서 어느 방향으로 움직일지 알 수 없습니다!",
    "explanationHtml": "그래서 부드러운 S자 시그모이드 함수로 확률을 출력하는 로지스틱 회귀를 사용합니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "선형 분류기 <code>a·x + b·y + c = 0</code>을 벡터 내적 꼴로 표현하면 <code>w · v + c = 0</code>이다. 여기서 벡터 <code>w = (a, b)</code>의 기하학적 방향은?",
    "choices": [
      "결정 경계 직선에 수직이며 양수(+1) 구역을 가리킨다",
      "결정 경계와 평행하다",
      "항상 원점을 가리킨다",
      "방향이 없다"
    ],
    "answer": 0,
    "okMsg": "가중치 벡터 w = (a, b)는 결정 경계의 법선 벡터입니다!",
    "explanationHtml": "내적 <code>w · v + c &gt; 0</code> 판정은 임의의 N차원 공간으로 그대로 확장됩니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "2차원 평면의 4개 점 <code>(0, 0): 0</code>, <code>(1, 1): 0</code>, <code>(0, 1): 1</code>, <code>(1, 0): 1</code>(XOR 패턴)을 단일 직선 결정 경계로 완벽히 분리할 수 없는 수학적 이유는?",
    "choices": [
      "훈련 데이터 개수가 4개로 너무 적어 직선의 기울기를 결정할 수 없기 때문이다",
      "같은 클래스 대각선이 서로 교차하는 선형 분리 불가능 구조이기 때문이다",
      "시그모이드 활성화 함수가 특정 구간에서 음수 확률을 출력하기 때문이다",
      "XOR 좌표의 중심에서 결정 경계의 기울기가 무한대로 발산하기 때문이다"
    ],
    "answer": 1,
    "okMsg": "두 클래스의 볼록 껍질(대각선)이 서로 교차하므로 어떤 직선 하나도 둘을 가를 수 없습니다!",
    "explanationHtml": "XOR 패턴은 클래스 0의 선분 <code>(0,0)-(1,1)</code>과 클래스 1의 선분 <code>(0,1)-(1,0)</code>이 교차하므로 단일 직선으로 분리할 수 없으며, 은닉층이 있는 다층 신경망이 필요합니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "로지스틱 분류기 <code>p = σ(2x - y - 2)</code>에서 분류 임계값이 <code>p = 0.5</code>일 때, 결정 경계 직선의 방정식과 점 <code>(3, 2)</code>의 판정 결과는?",
    "choices": [
      "경계 2x - y - 2 = 0 / 클래스 1",
      "경계 2x - y - 2 = 0 / 클래스 0",
      "경계 2x - y - 2 = 0.5 / 클래스 1",
      "경계 2x - y = 0 / 클래스 0"
    ],
    "answer": 0,
    "okMsg": "σ(z) = 0.5 ⇔ z = 0이므로 경계는 2x - y - 2 = 0! (3, 2)에서 z = 2 > 0이므로 클래스 1!",
    "explanationHtml": "<code>σ(z) = 0.5</code>는 <code>z = 0</code>일 때이므로 결정 경계는 <code>2x - y - 2 = 0</code>입니다. 점 <code>(3, 2)</code>를 대입하면 <code>2(3) - 2 - 2 = 2 &gt; 0</code>이므로 <code>p &gt; 0.5</code>, 즉 클래스 <code>1</code>입니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "로지스틱 회귀에서 사용하는 <strong>이진 교차 엔트로피(로그 손실)</strong> 공식은?",
    "choices": [
      "-[y·ln(p) + (1 - y)·ln(1 - p)]",
      "(p - y)² + (1 - p - y)²",
      "-[y·p + (1 - y)·(1 - p)]",
      "-[ln(p) + ln(1 - p)] / 2"
    ],
    "answer": 0,
    "okMsg": "y=1이면 -ln(p), y=0이면 -ln(1-p)가 작동하는 스위치 공식!",
    "explanationHtml": "정답 확률이 <code>0</code>에 가까울수록 벌점이 <code>∞</code>로 폭발합니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "실제 정답이 <code>y = 0</code>일 때 교차 엔트로피 공식 <code>-[y·ln(p) + (1-y)·ln(1-p)]</code>에서 살아남는 항은?",
    "choices": [
      "-ln(p)",
      "-ln(1 - p)",
      "0",
      "+ln(p)"
    ],
    "answer": 1,
    "okMsg": "y = 0이므로 앞 항이 0이 되고 뒤 항 -ln(1 - p)만 살아남습니다!",
    "explanationHtml": "<code>p</code>가 <code>0</code>에 가까울수록 <code>1 - p ≈ 1</code>이 되어 손실이 <code>0</code>에 가까워집니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "시그모이드 함수 <code>σ(z)</code>의 도함수 <code>σ'(z)</code>를 <code>σ(z)</code>만으로 표현한 공식은?",
    "choices": [
      "σ(z) · [1 - σ(z)]",
      "1 - σ(z)",
      "σ(z)²",
      "e^(-z)"
    ],
    "answer": 0,
    "okMsg": "σ'(z) = σ(z)(1 - σ(z))! 순전파 출력값만으로 즉시 미분 계산 가능!",
    "explanationHtml": "<code>z = 0</code>일 때 <code>σ'(0) = 0.5 × 0.5 = 0.25</code>로 최대 기울기를 갖습니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "로지스틱 회귀 모델의 출력 확률이 <code>p = 0.94</code>일 때, 임계값 <code>0.5</code> 기준의 최종 분류 결과는?",
    "choices": [
      "클래스 1 (아군)",
      "클래스 0 (적군)",
      "분류 불가",
      "0.94 클래스"
    ],
    "answer": 0,
    "okMsg": "0.94 ≥ 0.5이므로 클래스 1로 분류!",
    "explanationHtml": "상황에 따라 보안이 중요하면 임계값을 0.7 등으로 높여 조절할 수도 있습니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "교차 엔트로피 손실값은 항상 어떤 범위의 값을 갖는가?",
    "choices": [
      "항상 0 이상 (≥ 0)",
      "항상 음수",
      "-1과 1 사이",
      "항상 1 이상"
    ],
    "answer": 0,
    "okMsg": "0 < p < 1이므로 ln(p) < 0이고, 앞에 마이너스가 붙어 손실은 항상 0 이상!",
    "explanationHtml": "완벽히 맞힐 때 최솟값 <code>0</code>에 수렴합니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "분류 문제에서 제곱 오차 <code>(p - y)²</code> 대신 교차 엔트로피 <code>-ln(p)</code>를 쓰는 가장 큰 이유는?",
    "choices": [
      "틀린 확신에 큰 벌점과 강한 기울기를 주어 학습이 빠르기 때문",
      "제곱 연산이 자연로그 계산보다 CPU 연산 비용이 훨씬 커서 느리기 때문",
      "손실 함수의 값을 음수 영역으로 보내 경사 상승법을 적용하기 위해서",
      "출력층의 시그모이드 활성화 함수를 제거하고 선형 출력을 쓰기 위해서"
    ],
    "answer": 0,
    "okMsg": "제곱 오차는 최대 1이고 시그모이드 끝에서 기울기가 죽지만, 교차 엔트로피는 강하게 교정합니다!",
    "explanationHtml": "또한 교차 엔트로피 + 시그모이드 조합은 볼록(Convex) 손실 지형을 만들어 전역 최솟값 수렴을 보장합니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "시그모이드 출력 <code>p = σ(w·x + b)</code>와 이진 교차 엔트로피를 결합해 가중치 <code>w</code>로 편미분한 결과는?",
    "choices": [
      "(p - y) · x",
      "ln(p) · x",
      "p² · x",
      "(y / p) · x"
    ],
    "answer": 0,
    "okMsg": "복잡한 로그와 지수가 약분되며 깔끔하게 (예측 확률 - 실제 정답) × 입력!",
    "explanationHtml": "선형 회귀의 MSE 미분식과 놀랍도록 동일한 우아한 형태입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "코드로 교차 엔트로피 <code>-ln(p)</code>를 구현할 때 <code>p = 0</code>이 들어가 오류가 나는 것을 막기 위한 실전 안전장치는?",
    "choices": [
      "p에 아주 작은 ε(1e-15)을 더하거나 [ε, 1-ε]로 자른다(clip)",
      "로그 계산을 피하기 위해 p = 0일 때만 손실값을 0으로 치환해 반환한다",
      "예측 확률 p를 제곱해 0에 가까운 극단값이 나오지 않도록 보정한다",
      "확률 p가 0에 근접한 훈련 샘플을 배치에서 자동으로 삭제하고 넘어간다"
    ],
    "answer": 0,
    "okMsg": "ln(0) = -∞ (도메인 오류)를 막기 위해 클리핑(clip)을 적용합니다!",
    "explanationHtml": "수치 안정성을 위한 필수 구현 팁입니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "시그모이드 함수의 도함수 <code>σ'(z) = σ(z)(1 - σ(z))</code>가 <strong>최댓값</strong>을 갖는 <code>z</code>와 그때의 최댓값은?",
    "choices": [
      "z = 0, 최댓값 0.25",
      "z = 0, 최댓값 0.5",
      "z = 1, 최댓값 0.25",
      "z = 0, 최댓값 1.0"
    ],
    "answer": 0,
    "okMsg": "p(1 - p)는 p = 0.5 (z = 0)일 때 최댓값 0.5 × 0.5 = 0.25!",
    "explanationHtml": "<code>p = σ(z)</code>로 두면 이차함수 <code>p(1 - p) = -(p - 0.5)² + 0.25</code>이므로 <code>p = 0.5</code>(<code>z = 0</code>)에서 최댓값 <code>0.25</code>를 갖습니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "단일 샘플 <code>(x = 2, y = 1)</code>에서 현재 예측 확률이 <code>p = 0.2</code>일 때, 교차 엔트로피 기울기 <code>∂L/∂w = (p - y)·x</code>와 학습률 <code>η = 0.5</code>로 1스텝 경사 하강법을 적용한 가중치 변화량 <code>Δw</code>는?",
    "choices": [
      "-0.8",
      "+0.4",
      "+0.8",
      "+1.6"
    ],
    "answer": 2,
    "okMsg": "∂L/∂w = (0.2 - 1)×2 = -1.6 → Δw = -0.5×(-1.6) = +0.8!",
    "explanationHtml": "기울기는 <code>(0.2 - 1) × 2 = -1.6</code>이고 경사 하강법 갱신량 <code>Δw = -η·(∂L/∂w) = -0.5 × (-1.6) = +0.8</code>입니다. 예측이 정답보다 작았으므로 가중치를 키웁니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "다층 신경망(MLP)의 한 층에서 입력 벡터 <code>a^(l-1)</code>로부터 다음 층 출력 <code>a^(l)</code>을 계산하는 순전파 행렬 공식은?",
    "choices": [
      "a^(l) = σ(W^(l) · a^(l-1) + b^(l))",
      "a^(l) = W^(l) + a^(l-1) + b^(l)",
      "a^(l) = σ(W^(l) + b^(l))",
      "a^(l) = σ(a^(l-1) / W^(l))"
    ],
    "answer": 0,
    "okMsg": "가중치 행렬 곱 + 편향 벡터 덧셈 + 비선형 활성화 함수 σ!",
    "explanationHtml": "비정방행렬 곱셈과 시그모이드가 하나로 결합된 핵심 공식입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "다층 신경망에서 층과 층 사이에 <strong>비선형 활성화 함수(<code>σ</code>, ReLU 등)를 반드시 넣어야 하는 이유</strong>는?",
    "choices": [
      "행렬 곱만 쌓으면 (W²W¹)x처럼 단층 선형변환으로 붕괴하기 때문",
      "연속된 두 층의 가중치 행렬 크기를 곱셈이 가능하도록 맞추기 위해서",
      "은닉층 출력에 음수를 추가해 가중치 합이 0이 되도록 정규화하기 위해",
      "순전파 계산량을 의도적으로 늘려 과적합을 방지하는 규제 효과를 얻기 위해"
    ],
    "answer": 0,
    "okMsg": "비선형 활성화 함수가 있어야 공간을 휘고 접어 복잡한 패턴(손글씨, XOR)을 풀 수 있습니다!",
    "explanationHtml": "선형변환의 합성은 아무리 많이 쌓아도 결국 하나의 선형변환일 뿐입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "8×8 흑백 손글씨 이미지를 입력받아 0~9 숫자를 분류하는 <code>64 → 16 → 10</code> 신경망에서 첫째 층 가중치 행렬 <code>W¹</code>의 크기는?",
    "choices": [
      "16 × 64",
      "64 × 16",
      "10 × 64",
      "16 × 10"
    ],
    "answer": 0,
    "okMsg": "64차원 입력 → 16차원 출력이므로 (출력 × 입력) = 16 × 64 행렬!",
    "explanationHtml": "<code>(16 × 64) · (64 × 1) = (16 × 1)</code>로 은닉층 16차원 벡터가 나옵니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "0~9 숫자 분류 신경망의 출력층 뉴런이 10개일 때, 최종 예측 숫자를 결정하는 방법은?",
    "choices": [
      "10개 출력 확률 중 최댓값의 인덱스를 선택한다(argmax)",
      "10개 출력 뉴런의 값을 모두 더한 뒤 반올림해 숫자로 변환한다",
      "출력층의 첫 번째 뉴런 값에 9를 곱해 가장 가까운 정수를 고른다",
      "10개 출력 중 오차가 가장 작은 최솟값의 인덱스를 선택한다(argmin)"
    ],
    "answer": 0,
    "okMsg": "7번 뉴런 확률이 0.96으로 가장 크면 숫자 7로 판정(argmax)!",
    "explanationHtml": "다중 클래스 분류의 표준 판정 방식입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "은닉층(Hidden Layer) 뉴런들이 학습을 통해 수행하는 역할로 가장 알맞은 설명은?",
    "choices": [
      "가로 획·곡선 같은 중간 특징을 자동 추출해 조합한다",
      "입력 이미지 픽셀을 변형 없이 다음 층으로 그대로 복사해 전달한다",
      "불필요한 배경 픽셀을 무작위로 지워 입력 차원을 강제로 줄인다",
      "출력층 뉴런의 개수를 학습 도중 동적으로 줄여 분류 속도를 높인다"
    ],
    "answer": 0,
    "okMsg": "은닉층은 저수준 픽셀에서 고수준 특징을 계층적으로 추출하는 역할을 합니다!",
    "explanationHtml": "깊은 신경망(딥러닝)일수록 더 추상적이고 복잡한 특징을 표현합니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "위 <code>64 → 16 → 10</code> 신경망의 총 학습 매개변수(가중치 + 편향) 개수는?",
    "choices": [
      "1,024개",
      "1,184개",
      "1,210개",
      "90개"
    ],
    "answer": 2,
    "okMsg": "(16×64 + 16) + (10×16 + 10) = 1,040 + 170 = 1,210개!",
    "explanationHtml": "가중치 <code>1,024 + 160 = 1,184</code>개 + 편향 <code>16 + 10 = 26</code>개 = 총 <code>1,210</code>개입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "단일 뉴런에 입력 <code>x = (1, 1)</code>, 가중치 <code>w = (2, -1)</code>, 편향 <code>b = -1</code>이 주어졌을 때 시그모이드 출력 <code>σ(w·x + b)</code>는?",
    "choices": [
      "0",
      "0.5",
      "1",
      "-1"
    ],
    "answer": 1,
    "okMsg": "z = 2(1) + (-1)(1) - 1 = 0 → σ(0) = 0.5!",
    "explanationHtml": "내적에 편향을 더한 <code>z = 0</code>을 시그모이드에 통과시키면 <code>0.5</code>입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "매개변수가 1,210개 이상인 신경망에서 수치 미분으로 경사 하강법을 돌리기 어려운 이유는?",
    "choices": [
      "가중치마다 순전파를 다시 돌려야 해 계산량이 매개변수 수에 비례해 폭증한다",
      "수치 미분은 음수 가중치에 대한 기울기 부호를 정확히 계산할 수 없기 때문",
      "매개변수가 1,000개를 넘으면 행렬 곱셈 연산이 메모리에서 불가능해지기 때문",
      "유한 차분은 출력층의 손실 함수에만 적용 가능하고 은닉층에는 쓸 수 없기 때문"
    ],
    "answer": 0,
    "okMsg": "매개변수 수만큼 순전파를 반복해야 하므로, 단 1회 역주행으로 끝내는 역전파가 필수입니다!",
    "explanationHtml": "100만 개 파라미터 모델에서는 수치 미분이 사실상 불가능합니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "입력층 <code>4</code>개 → 은닉층1 <code>8</code>개 → 은닉층2 <code>6</code>개 → 출력층 <code>3</code>개인 완전연결 신경망(MLP)의 총 학습 매개변수(가중치 + 편향) 개수는?",
    "choices": [
      "98개",
      "115개",
      "121개",
      "132개"
    ],
    "answer": 1,
    "okMsg": "(4×8+8) + (8×6+6) + (6×3+3) = 40 + 54 + 21 = 115개!",
    "explanationHtml": "가중치 수는 <code>4×8 + 8×6 + 6×3 = 32 + 48 + 18 = 98</code>개, 편향 수는 <code>8 + 6 + 3 = 17</code>개이므로 총 <code>115개</code>입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "비선형 활성화 함수를 빼고 두 선형 계층 <code>W¹ = [[1, 2], [0, 1]]</code>과 <code>W² = [[2, -1]]</code>을 연달아 곱한 2층 신경망 <code>W²·(W¹·x)</code>은 결국 어떤 단일 1층 행렬 <code>W<sub>eff</sub>·x</code>와 완전히 동일한가?",
    "choices": [
      "[[2, 3]]",
      "[[2, 5]]",
      "[[1, 3]]",
      "[[2, -1]]"
    ],
    "answer": 0,
    "okMsg": "W² · W¹ = [[2·1 + (-1)·0, 2·2 + (-1)·1]] = [[2, 3]]!",
    "explanationHtml": "행렬 곱의 결합법칙에 의해 <code>W² · W¹ = [[2, 3]]</code> 하나로 합쳐지므로, 비선형 활성화 함수 없이는 층을 여러 개 쌓아도 표현력이 1층 선형 모델과 같습니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "역전파(Backpropagation) 알고리즘이 기반으로 하는 가장 핵심적인 미적분 법칙은?",
    "choices": [
      "합성함수 미분법 (연쇄법칙 · Chain Rule)",
      "부분적분법",
      "삼각치환",
      "푸비니 정리"
    ],
    "answer": 0,
    "okMsg": "역전파 = 연쇄법칙을 계산 그래프 뒤에서 앞으로 효율적으로 적용하는 알고리즘!",
    "explanationHtml": "출력층 오차를 연쇄법칙으로 되감으며 모든 가중치의 편미분을 한 번에 계산합니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "오차 책임 신호 <code>δ = (∂C/∂a)·σ'(z)</code>를 이미 구해 두었을 때, 편향 <code>b</code>에 대한 편미분 <code>∂C/∂b</code>는?",
    "choices": [
      "δ 그대로 (∂z/∂b = 1이므로)",
      "δ · a_prev",
      "0",
      "δ²"
    ],
    "answer": 0,
    "okMsg": "z = w·a_prev + b에서 ∂z/∂b = 1이므로 ∂C/∂b = δ!",
    "explanationHtml": "가중치 기울기는 <code>δ · a_prev</code>, 편향 기울기는 <code>δ</code>입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "역전파로 모든 가중치의 기울기 <code>∂C/∂W</code>를 구한 뒤, 경사 하강법으로 가중치를 업데이트하는 식은?",
    "choices": [
      "W ← W - η · (∂C/∂W)",
      "W ← W + η · (∂C/∂W)",
      "W ← W · (∂C/∂W)",
      "W ← 0"
    ],
    "answer": 0,
    "okMsg": "비용을 줄이는 반대 방향(-)으로 학습률 η만큼 이동!",
    "explanationHtml": "순전파 → 오차 계산 → 역전파 → 가중치 갱신의 4단계가 1회 학습 스텝입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "신경망 학습에서 전체 훈련 데이터셋을 한 바퀴 모두 학습하는 단위를 무엇이라 하는가?",
    "choices": [
      "에포크 (Epoch)",
      "라디안",
      "스펙트럼",
      "행렬식"
    ],
    "answer": 0,
    "okMsg": "전체 데이터를 1회 완주하는 학습 주기 = 1 에포크(Epoch)!",
    "explanationHtml": "보통 수십~수백 에포크를 반복하며 손실을 낮추고 정확도를 높입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "역전파가 수치 미분보다 압도적으로 빠른 이유는?",
    "choices": [
      "순전파 1회 + 역전파 1회로 모든 편미분을 동시에 계산하기 때문",
      "정확한 기울기 대신 난수 기반 근사값을 추정해 반복 횟수를 줄여서",
      "은닉층의 덧셈과 활성화 함수 미분을 생략하고 가중치만 바로 곱해서",
      "매 단계마다 전체 가중치의 절반만 선택적으로 업데이트해 비용을 줄여서"
    ],
    "answer": 0,
    "okMsg": "중간 오차 신호 δ를 뒤에서 앞으로 재활용(동적 계획법 원리)하므로 중복 계산이 없습니다!",
    "explanationHtml": "이 효율성 덕분에 수억 개 파라미터의 현대 딥러닝 학습이 가능해졌습니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "출력층 뉴런 <code>z = w·a_prev + b</code>, <code>a = σ(z)</code>, 비용 <code>C = (a - y)²</code>에서 가중치 <code>w</code>의 편미분 <code>∂C/∂w</code>를 연쇄법칙으로 전개한 식은?",
    "choices": [
      "(∂C/∂a) · (∂a/∂z) · (∂z/∂w) = 2(a - y) · σ'(z) · a_prev",
      "(∂C/∂a) + (∂a/∂z) + (∂z/∂w) = 2(a - y) + σ'(z) + w",
      "(∂C/∂z) · (∂z/∂a) = 2(a - y) · σ(z) · y",
      "(∂C/∂a) · (∂z/∂w) = 2(a - y) · σ(z) / a_prev"
    ],
    "answer": 0,
    "okMsg": "세 톱니의 곱: 오차 미분 2(a-y) × 시그모이드 미분 σ'(z) × 이전 층 입력 a_prev!",
    "explanationHtml": "앞의 두 항을 묶어 오차 책임 신호 <code>δ = 2(a - y)·σ'(z)</code>로 재활용합니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "출력층의 오차 신호 <code>δ_out</code>을 앞쪽 은닉층으로 거꾸로 전달할 때 곱하는 행렬은?",
    "choices": [
      "연결 가중치 행렬의 전치 행렬 Wᵀ",
      "항등행렬 I",
      "영행렬 0",
      "입력 벡터 x"
    ],
    "answer": 0,
    "okMsg": "순전파가 W를 곱해 앞으로 갔다면, 역전파는 Wᵀ를 곱해 뒤로 오차를 배분합니다!",
    "explanationHtml": "<code>δ_hidden = (Wᵀ · δ_out) ⊙ σ'(z_hidden)</code>로 각 은닉 뉴런의 책임을 계산합니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "시그모이드 신경망을 아주 깊게 쌓아 역전파를 할 때, <code>σ'(z) ≤ 0.25</code>가 여러 번 곱해지며 앞쪽 층 기울기가 0에 가까워지는 현상은?",
    "choices": [
      "기울기 소실 (Vanishing Gradient)",
      "기울기 폭발",
      "과소적합",
      "상쇄 간섭"
    ],
    "answer": 0,
    "okMsg": "0.25 이하의 숫자를 여러 번 곱하면 0으로 사라지는 기울기 소실 문제!",
    "explanationHtml": "현대 딥러닝에서는 이를 완화하기 위해 ReLU 활성화 함수 등을 사용합니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "단일 뉴런 <code>z = w·x + b</code>, <code>a = σ(z)</code>, 손실 <code>L = (1/2)(a - y)²</code>에서 <code>x = 2</code>, <code>z = 0</code>(<code>a = 0.5, σ'(0) = 0.25</code>), 정답 <code>y = 1</code>일 때, 역전파로 구한 <code>∂L/∂w</code>는?",
    "choices": [
      "-0.5",
      "-0.25",
      "-0.125",
      "+0.25"
    ],
    "answer": 1,
    "okMsg": "δ = (a - y)·σ'(z) = (-0.5)(0.25) = -0.125 → ∂L/∂w = δ·x = -0.25!",
    "explanationHtml": "연쇄법칙으로 <code>∂L/∂a = a - y = -0.5</code>, <code>δ = (-0.5) × 0.25 = -0.125</code>, 따라서 <code>∂L/∂w = δ · x = (-0.125) × 2 = -0.25</code>입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "은닉층(<code>3</code>개 뉴런)에서 출력층(<code>2</code>개 뉴런)으로 가는 가중치 행렬 <code>W</code>의 크기가 <code>2 × 3</code>이고 출력층 오차 벡터 <code>δ<sub>out</sub></code>의 크기가 <code>2 × 1</code>일 때, 역전파 신호 <code>W<sup>T</sup> · δ<sub>out</sub></code>의 크기와 의미는?",
    "choices": [
      "2 × 1 벡터 / 출력층의 수정된 예측 오차",
      "3 × 1 벡터 / 은닉층 뉴런별 오차 책임 합",
      "2 × 3 행렬 / 출력층 가중치 기울기 행렬",
      "3 × 2 행렬 / 다음 은닉층 입력 행렬"
    ],
    "answer": 1,
    "okMsg": "(3×2) · (2×1) = (3×1) 벡터! 은닉층 뉴런 3개 각각이 출력 오차에 기여한 가중 책임 합입니다.",
    "explanationHtml": "전치행렬 <code>W<sup>T</sup></code>(<code>3 × 2</code>)에 <code>δ<sub>out</sub></code>(<code>2 × 1</code>)을 곱하면 <code>3 × 1</code> 벡터가 되며, 은닉층 각 뉴런으로 되돌려 보내는 오차 기여도의 가중합을 뜻합니다."
  }
];
