window.QUIZ_POOL = [
  {
    "source": "EP.01 하",
    "stemHtml": "가우스 소거법에서 해 집합을 바꾸지 않고 사용할 수 있는 <strong>기본 행 연산</strong>에 해당하지 않는 것은?",
    "choices": [
      "두 행의 위치를 서로 바꾼다",
      "한 행에 0이 아닌 상수를 곱한다",
      "한 행의 배수를 다른 행에 더한다",
      "한 행의 모든 원소에 같은 상수 3을 더한다"
    ],
    "answer": 3,
    "okMsg": "방정식 양변의 모든 계수에 임의의 상수를 일괄 더하면 원래 방정식이 깨집니다!",
    "explanationHtml": "기본 행 연산은 ① 행 교환, ② 0이 아닌 상수배, ③ 한 행의 배수를 다른 행에 더하기의 3가지뿐입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "연립일차방정식 <code>A·x = b</code>가 가질 수 있는 해의 개수 경우의 수를 모두 올바르게 나열한 것은?",
    "choices": [
      "해가 존재하지 않거나 유일해 1개만 존재한다",
      "유일해 1개이거나 무수히 많은 해를 갖는다",
      "0개(해 없음), 1개(유일해), 무한히 많음 중 하나",
      "방정식의 차수와 미지수 개수만큼 유한 개의 해가 존재한다"
    ],
    "answer": 2,
    "okMsg": "선형 연립방정식의 해는 언제나 0개, 1개, 무한히 많음 셋 중 하나입니다!",
    "explanationHtml": "기하학적으로 초평면들의 교집합은 공집합, 한 점, 또는 직선·평면 같은 무한 집합만 가능합니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "행 사다리꼴(REF)에서 각 행의 0이 아닌 맨 첫 번째 원소를 무엇이라 부르는가?",
    "choices": [
      "피벗(Pivot)",
      "트레이스(Trace)",
      "행렬식(Determinant)",
      "노름(Norm)"
    ],
    "answer": 0,
    "okMsg": "각 행에서 처음으로 등장하는 0이 아닌 선도 원소를 피벗(Pivot)이라 합니다!",
    "explanationHtml": "피벗이 위치한 열에 대응하는 변수를 기본 변수, 피벗이 없는 열의 변수를 자유 변수라 합니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "가우스 소거법으로 첨가행렬을 정리하던 중 <code>[0, 0, 0 | 5]</code>인 행이 나타났을 때의 해석은?",
    "choices": [
      "유일한 해 x = 5를 갖는다",
      "무수히 많은 해를 갖는다",
      "해가 존재하지 않는다(불능)",
      "자유 변수가 3개이다"
    ],
    "answer": 2,
    "okMsg": "0·x + 0·y + 0·z = 5는 모순이므로 해가 존재하지 않습니다!",
    "explanationHtml": "좌변은 항상 0인데 우변이 0이 아닌 상수 5이므로 어떤 대입도 등식을 만족시킬 수 없습니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "기약 행 사다리꼴(RREF)이 일반 행 사다리꼴(REF)보다 추가로 만족해야 하는 조건은?",
    "choices": [
      "모든 피벗이 1이고 피벗 열의 위쪽 원소도 모두 0이다",
      "계수 행렬 A가 역행렬이 존재하는 정방행렬이어야 한다",
      "피벗을 포함한 행렬의 모든 원소가 음이 아닌 실수여야 한다",
      "주대각선 아래쪽 원소만 0이고 위쪽 원소는 임의의 값이어도 된다"
    ],
    "answer": 0,
    "okMsg": "RREF는 피벗이 모두 1이며 각 피벗 열에서 피벗을 제외한 위·아래 원소가 전부 0입니다!",
    "explanationHtml": "RREF 형태까지 정리하면 후진 대입 없이 해를 곧바로 읽어 낼 수 있습니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "연립방정식 <code>x + 2y + z = 9</code>, <code>2x + 5y + 3z = 22</code>, <code>x + 3y + 3z = 15</code>를 가우스 소거법으로 푼 해 <code>(x, y, z)</code>는?",
    "choices": [
      "(2, 3, 1)",
      "(3, 2, 2)",
      "(1, 3, 2)",
      "(4, 1, 3)"
    ],
    "answer": 1,
    "okMsg": "소거 후 z = 2 → y = 2 → x = 3이므로 (3, 2, 2)!",
    "explanationHtml": "행 소거로 <code>y + z = 4</code>, <code>z = 2</code>를 얻고 후진 대입하면 <code>z = 2, y = 2, x = 3</code>입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "미지수가 4개인 연립방정식 <code>A·x = b</code>의 RREF에서 피벗이 2개이고 모순 행이 없을 때, 자유 변수의 개수는?",
    "choices": [
      "0개",
      "1개",
      "2개",
      "4개"
    ],
    "answer": 2,
    "okMsg": "전체 변수 4개 - 기본 변수(피벗) 2개 = 자유 변수 2개!",
    "explanationHtml": "자유 변수 개수는 전체 미지수 개수에서 피벗(기본 변수) 개수를 뺀 <code>4 - 2 = 2</code>개입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "비동차 연립방정식 <code>A·x = b</code>의 한 특수해가 <code>x<sub>p</sub> = (1, 2)</code>이고, 동차방정식 <code>A·x = 0</code>의 해가 <code>λ(3, -1)</code>일 때, <code>A·x = b</code>의 일반해는?",
    "choices": [
      "(1, 2) + λ(3, -1)",
      "λ(1, 2) + (3, -1)",
      "λ(4, 1)",
      "(3, -1)만 해이다"
    ],
    "answer": 0,
    "okMsg": "일반해 = 특수해(1, 2) + 동차해 λ(3, -1)!",
    "explanationHtml": "선형성으로 <code>A(x<sub>p</sub> + λx<sub>h</sub>) = Ax<sub>p</sub> + λAx<sub>h</sub> = b + 0 = b</code>가 성립합니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "연립방정식 <code>x + 2y = 3</code>, <code>2x + ky = 6</code>이 <strong>무수히 많은 해</strong>를 갖기 위한 상수 <code>k</code>와, <strong>해가 없기</strong> 위한 조건 <code>2x + ky = m</code>의 조합으로 옳은 것은?",
    "choices": [
      "무수히 많은 해: k = 4 / 해 없음: k = 4, m ≠ 6",
      "무수히 많은 해: k ≠ 4 / 해 없음: k = 4, m = 6",
      "무수히 많은 해: k = 2 / 해 없음: k = 2, m ≠ 6",
      "무수히 많은 해: k = 4 / 해 없음: k ≠ 4, m = 6"
    ],
    "answer": 0,
    "okMsg": "둘째 식에서 첫째 식의 2배를 빼면 (k - 4)y = m - 6! k = 4, m = 6이면 무수히 많고, k = 4, m ≠ 6이면 불능!",
    "explanationHtml": "소거하면 <code>(k - 4)y = m - 6</code>이 됩니다. <code>k = 4, m = 6</code>이면 <code>0 = 0</code>으로 무수히 많은 해, <code>k = 4, m ≠ 6</code>이면 <code>0 = 비영</code>으로 해가 없습니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "동차 연립방정식 <code>A·x = 0</code>에서 행렬 <code>A</code>가 <code>3 × 5</code> 크기(식 3개, 미지수 5개)일 때, 이 방정식의 해에 대해 항상 참인 명제는?",
    "choices": [
      "자명해인 영벡터 x = 0 하나만을 유일한 해로 갖는다",
      "우변이 영벡터이더라도 조건에 따라 해가 없을 수 있다",
      "피벗이 최대 3개라 자유 변수가 2개 이상이므로 비자명해가 무수히 많다",
      "행 개수보다 열 개수가 많으므로 계수 행렬 A의 역행렬 A⁻¹이 반드시 존재한다"
    ],
    "answer": 2,
    "okMsg": "동차방정식은 x = 0을 항상 해로 가지며, 식(3) < 미지수(5)이면 자유 변수가 최소 2개 생겨 0이 아닌 해가 무수히 많습니다!",
    "explanationHtml": "<code>3 × 5</code> 행렬의 피벗 개수는 최대 3개이므로 자유 변수가 최소 <code>5 - 3 = 2</code>개 존재합니다. 따라서 0이 아닌 해가 무한히 많이 존재합니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "벡터 집합 <code>{v₁, v₂, …, vₖ}</code>가 <strong>선형독립(Linearly Independent)</strong>이기 위한 정확한 정의는?",
    "choices": [
      "λ₁v₁ + … + λₖvₖ = 0의 해가 λ₁ = … = λₖ = 0뿐이다",
      "집합에 포함된 모든 벡터의 유클리드 노름(길이)이 정확히 1로 정규화되어 있다",
      "벡터 집합의 원소 개수 k가 전체 공간의 차원 n보다 크게 구성되어 있다",
      "서로 다른 임의의 두 벡터를 선택해 더했을 때 그 합이 영벡터 0이 된다"
    ],
    "answer": 0,
    "okMsg": "오직 모든 계수가 0인 자명한 해만 존재할 때 선형독립입니다!",
    "explanationHtml": "0이 아닌 계수 조합으로 영벡터를 만들 수 있다면 한 벡터가 나머지의 선형결합으로 표현되므로 선형종속입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "벡터공간 <code>V</code>의 <strong>기저(Basis)</strong>가 만족해야 하는 두 가지 필수 조건은?",
    "choices": [
      "길이가 모두 1이고 양수 성분만 갖는다",
      "공간 V를 생성(Span)하고 서로 선형독립이다",
      "서로 평행하고 원소 개수가 무한히 많다",
      "영벡터를 포함하며 차원보다 원소가 많다"
    ],
    "answer": 1,
    "okMsg": "기저는 공간을 빈틈없이 생성(Span)하면서 중복이 없는(선형독립) 최소 집합입니다!",
    "explanationHtml": "생성만 하고 종속이면 중복이 있고, 독립이지만 생성하지 못하면 공간을 다 덮지 못합니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "행렬 <code>A</code>를 가우스 소거법으로 행 사다리꼴(REF)로 바꾸었을 때, <code>rank(A)</code>와 항상 같은 값은?",
    "choices": [
      "행렬을 이루는 전체 행과 열의 원소 개수",
      "행 사다리꼴에서 주대각선 위 원소들의 총합",
      "행 사다리꼴에서 살아남은 피벗(Pivot)의 개수",
      "피벗이 없는 열에 대응하는 자유 변수의 전체 개수"
    ],
    "answer": 2,
    "okMsg": "행 사다리꼴의 피벗 개수가 곧 선형독립인 행·열의 최대 개수인 rank(A)입니다!",
    "explanationHtml": "기본 행 연산은 행공간과 랭크를 보존하므로 REF의 피벗 개수를 세면 바로 랭크를 얻습니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "<code>3 × 5</code> 행렬 <code>A</code>가 가질 수 있는 <code>rank(A)</code>의 최댓값은?",
    "choices": [
      "2",
      "3",
      "5",
      "8"
    ],
    "answer": 1,
    "okMsg": "rank(A) ≤ min(m, n) = min(3, 5) = 3!",
    "explanationHtml": "행의 랭크와 열의 랭크가 항상 같으므로 <code>rank(A)</code>는 행 수와 열 수 중 작은 값을 넘을 수 없습니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영벡터 <code>0</code>을 포함하는 임의의 벡터 집합 <code>{0, v₁, v₂}</code>는 항상 어떤 상태인가?",
    "choices": [
      "항상 선형독립이다",
      "항상 선형종속이다",
      "v₁과 v₂가 수직이면 선형독립이다",
      "차원이 3 이상이면 선형독립이다"
    ],
    "answer": 1,
    "okMsg": "1·0 + 0·v₁ + 0·v₂ = 0처럼 0이 아닌 계수로 영벡터를 만들 수 있어 항상 선형종속입니다!",
    "explanationHtml": "영벡터 앞의 계수를 1, 나머지를 0으로 두면 비자명 해가 존재하므로 영벡터가 끼면 무조건 선형종속입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "세 벡터 <code>v₁ = (1, 0, 2)</code>, <code>v₂ = (0, 1, -1)</code>, <code>v₃ = (2, 1, 3)</code>의 선형독립 여부와 생성공간의 차원은?",
    "choices": [
      "선형독립, 3차원",
      "선형종속(v₃ = 2v₁ + v₂), 2차원",
      "선형종속, 1차원",
      "선형독립, 2차원"
    ],
    "answer": 1,
    "okMsg": "2v₁ + v₂ = (2, 0, 4) + (0, 1, -1) = (2, 1, 3) = v₃이므로 선형종속, 차원은 2!",
    "explanationHtml": "<code>v₃</code>가 <code>v₁, v₂</code>의 선형결합이므로 독립인 벡터는 2개뿐이며 생성공간은 2차원 평면입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>4 × 6</code> 행렬 <code>A</code>의 랭크가 <code>rank(A) = 3</code>일 때, 랭크-영공간 정리에 따른 영공간(Null Space)의 차원 <code>nullity(A)</code>는?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "okMsg": "rank(A) + nullity(A) = 열의 개수 6 → nullity(A) = 6 - 3 = 3!",
    "explanationHtml": "랭크-영공간 정리 <code>rank(A) + nullity(A) = n</code>에서 <code>n = 6</code>이므로 <code>nullity(A) = 3</code>입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "<code>n × n</code> 정방행렬 <code>A</code>가 역행렬을 갖기 위한(가역 행렬) 동치 조건으로 <strong>틀린</strong> 것은?",
    "choices": [
      "rank(A) = n (풀 랭크)",
      "A의 모든 열벡터가 선형독립이다",
      "동차방정식 A·x = 0이 오직 영벡터 해만 갖는다",
      "nullity(A) = 1이다"
    ],
    "answer": 3,
    "okMsg": "가역 행렬은 rank(A) = n이므로 nullity(A) = n - n = 0이어야 합니다!",
    "explanationHtml": "<code>nullity(A) = 1</code>이면 영공간에 0이 아닌 벡터가 존재해 <code>A</code>가 정보를 잃고 역행렬이 존재하지 않습니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "세 벡터 <code>u = (1, 2, 1)</code>, <code>v = (2, 5, 3)</code>, <code>w = (1, 3, k)</code>가 <strong>선형종속</strong>이 되도록 하는 실수 <code>k</code>의 값은?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "okMsg": "w = v - u = (1, 3, 2)일 때 선형종속이므로 k = 2!",
    "explanationHtml": "첫 두 성분으로 <code>a(1, 2) + b(2, 5) = (1, 3)</code>을 풀면 <code>a = -1, b = 1</code>입니다. 셋째 성분에 대입하면 <code>-1(1) + 1(3) = 2</code>이므로 <code>k = 2</code>일 때 선형종속입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "<code>3 × 3</code> 행렬 <code>A</code>의 랭크가 <code>2</code>이고, <code>3 × 3</code> 행렬 <code>B</code>의 랭크가 <code>1</code>일 때, 곱 행렬 <code>A·B</code>가 가질 수 있는 <code>rank(A·B)</code>의 최댓값은?",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": 1,
    "okMsg": "rank(A·B) ≤ min(rank(A), rank(B)) = min(2, 1) = 1!",
    "explanationHtml": "행렬 곱 <code>A·B</code>의 열공간은 <code>A</code>에 의해 변환된 <code>B</code>의 열공간이므로 차원이 <code>rank(B)</code>보다 커질 수 없고 <code>rank(A)</code>보다도 커질 수 없습니다. 따라서 최댓값은 <code>1</code>입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "함수 <code>Φ : V → W</code>가 <strong>선형사상(Linear Mapping)</strong>이 되기 위해 모든 <code>x, y ∈ V</code>와 스칼라 <code>λ</code>에 대해 만족해야 하는 조건은?",
    "choices": [
      "Φ(x + y) = Φ(x) + Φ(y), Φ(λx) = λΦ(x)",
      "Φ(x · y) = Φ(x) · Φ(y), Φ(0) = 1",
      "‖Φ(x)‖ = ‖x‖, Φ(x + y) = Φ(x) + Φ(y)",
      "Φ(x + y) = Φ(x) · Φ(y), Φ(λx) = Φ(x)^λ"
    ],
    "answer": 0,
    "okMsg": "선형사상은 덧셈과 스칼라배를 그대로 보존합니다!",
    "explanationHtml": "선형성(가법성 + 동차성)을 만족하면 자동으로 <code>Φ(0) = 0</code>이 성립합니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "같은 벡터공간 <code>V</code> 안에서 기저 변환 행렬 <code>S</code>를 사용해 원래 행렬 <code>A</code>를 새 기저 기준 행렬 <code>Ã</code>로 바꾼 닮음 변환 공식은?",
    "choices": [
      "Ã = S · A · S",
      "Ã = S⁻¹ · A · S",
      "Ã = A + S",
      "Ã = S⁻¹ · A · S⁻¹"
    ],
    "answer": 1,
    "okMsg": "오른쪽부터 S(표준 좌표 변환) → A(선형변환) → S⁻¹(새 기저로 복귀)!",
    "explanationHtml": "새 기저의 좌표 <code>x̃</code>에 <code>S</code>를 곱해 원래 기저로 옮긴 뒤 <code>A</code>를 적용하고 <code>S⁻¹</code>로 되돌립니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "선형 부분공간 <code>U</code>를 기준점(지지점) <code>x₀</code>만큼 평행이동한 집합 <code>L = x₀ + U</code>를 무엇이라 부르는가?",
    "choices": [
      "영공간(Null Space)",
      "아핀공간(Affine Space)",
      "직교보공간(Orthogonal Complement)",
      "표준기저(Standard Basis)"
    ],
    "answer": 1,
    "okMsg": "부분공간을 원점에서 떼어 평행이동시킨 공간을 아핀공간(Affine Space)이라 합니다!",
    "explanationHtml": "원점을 지나지 않는 직선·평면·초평면이 모두 아핀공간에 해당합니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "다음 중 <strong>아핀사상(Affine Mapping)</strong>의 일반 형태로 올바른 것은? (단, <code>A</code>는 행렬, <code>b</code>는 벡터)",
    "choices": [
      "f(x) = A·x + b",
      "f(x) = xᵀ·A·x",
      "f(x) = sin(A·x)",
      "f(x) = 1 / (A·x + b)"
    ],
    "answer": 0,
    "okMsg": "아핀사상은 선형변환 A·x에 평행이동 벡터 b를 더한 f(x) = A·x + b입니다!",
    "explanationHtml": "<code>b = 0</code>이면 아핀사상은 선형사상이 됩니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "선형사상 <code>Φ : V → W</code>에서 <code>Φ(x) = 0</code>을 만족하는 모든 입력 <code>x ∈ V</code>의 집합을 무엇이라 부르는가?",
    "choices": [
      "치역(Image / Range)",
      "핵(Kernel / Null Space)",
      "공역(Codomain)",
      "아핀 껍질(Affine Hull)"
    ],
    "answer": 1,
    "okMsg": "출력값이 영벡터 0이 되도록 만드는 입력 집합을 핵(Kernel, 영공간)이라 합니다!",
    "explanationHtml": "<code>ker(Φ) = {0}</code>일 때만 <code>Φ</code>는 단사(일대일) 선형사상이 됩니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "2차원 공간의 새 기저가 <code>b₁ = (1, 1)</code>, <code>b₂ = (1, -1)</code>일 때, 표준 좌표 벡터 <code>v = (4, 2)</code>를 새 기저 기준 좌표 <code>(c₁, c₂)</code>로 바꾸면?",
    "choices": [
      "(2, 2)",
      "(3, 1)",
      "(1, 3)",
      "(4, 2)"
    ],
    "answer": 1,
    "okMsg": "3(1, 1) + 1(1, -1) = (4, 2)이므로 새 기저 좌표는 (3, 1)!",
    "explanationHtml": "기저 행렬 <code>S = [[1, 1], [1, -1]]</code>의 역행렬 <code>S⁻¹ = (1/2)[[1, 1], [1, -1]]</code>을 곱하면 <code>(3, 1)</code>입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "다음 중 2차원 평면 <code>ℝ²</code>에서 <strong>선형 부분공간은 아니지만 아핀공간인 것</strong>은?",
    "choices": [
      "직선 y = 2x",
      "직선 y = 2x + 3",
      "원 x² + y² = 1",
      "포물선 y = x²"
    ],
    "answer": 1,
    "okMsg": "y = 2x + 3은 원점을 지나지 않으므로 부분공간은 아니지만, 직선 y = 2x를 (0, 3)만큼 평행이동한 1차원 아핀공간입니다!",
    "explanationHtml": "<code>y = 2x</code>는 원점을 지나는 부분공간이고, 원과 포물선은 굽어 있어 아핀공간이 아닙니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "서로 닮은 두 정방행렬 <code>A</code>와 <code>Ã = S⁻¹ A S</code> 사이에서 항상 <strong>같지 않을 수 있는</strong> 것은?",
    "choices": [
      "행렬의 랭크 rank(A)",
      "행렬식 det(A)",
      "행렬의 개별 성분 값 A_ij",
      "트레이스 tr(A)"
    ],
    "answer": 2,
    "okMsg": "기저를 바꾸면 행렬의 숫자 성분 자체는 바뀌지만, 랭크·행렬식·트레이스·고윳값은 보존됩니다!",
    "explanationHtml": "닮음 행렬은 같은 선형사상을 다른 기저로 표현한 것이므로 기하학적 불변량은 같고 개별 성분만 달라집니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "대각행렬 <code>A = [[2, 0], [0, 4]]</code>와 기저 변환 행렬 <code>S = [[1, 1], [1, -1]]</code>에 대해, 새 기저에서의 변환 행렬 <code>Ã = S⁻¹ A S</code>는?",
    "choices": [
      "[[3, -1], [-1, 3]]",
      "[[3, 1], [1, 3]]",
      "[[2, 0], [0, 4]]",
      "[[6, -2], [-2, 6]]"
    ],
    "answer": 0,
    "okMsg": "A·S = [[2, 2], [4, -4]] → S⁻¹(A·S) = (1/2)[[6, -2], [-2, 6]] = [[3, -1], [-1, 3]]!",
    "explanationHtml": "<code>A·S = [[2, 2], [4, -4]]</code>이고 <code>S⁻¹ = (1/2)[[1, 1], [1, -1]]</code>을 곱하면 <code>(1/2)[[2+4, 2-4], [2-4, 2+4]] = [[3, -1], [-1, 3]]</code>입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "비동차 연립방정식 <code>x + y + z = 3</code>의 해 집합을 3차원 공간의 아핀공간 <code>L = x₀ + U</code>로 해석할 때, 방향 부분공간 <code>U</code>의 차원과 기하학적 형태는?",
    "choices": [
      "차원 1 / 원점을 지나는 직선을 평행이동한 직선",
      "차원 2 / 원점을 지나는 평면을 평행이동한 평면",
      "차원 3 / 유클리드 3차원 공간 전체를 채우는 집합",
      "차원 0 / 특정 해 벡터 x₀ 하나만으로 이루어진 한 점"
    ],
    "answer": 1,
    "okMsg": "미지수 3개 - 방정식 1개(rank 1) = 자유 변수 2개 → 2차원 방향 부분공간 U를 평행이동한 평면(초평면)!",
    "explanationHtml": "동차방정식 <code>x + y + z = 0</code>의 해 공간 <code>U</code>는 2차원 평면이고, 특수해 <code>x₀ = (3, 0, 0)</code>만큼 평행이동한 2차원 아핀공간(평면)입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "벡터 <code>x = (3, -4)</code>의 맨해튼 노름(<code>L₁</code> 노름) <code>‖x‖₁</code>과 유클리드 노름(<code>L₂</code> 노름) <code>‖x‖₂</code>는 각각?",
    "choices": [
      "‖x‖₁ = 5, ‖x‖₂ = 7",
      "‖x‖₁ = 7, ‖x‖₂ = 5",
      "‖x‖₁ = 1, ‖x‖₂ = 5",
      "‖x‖₁ = 7, ‖x‖₂ = 25"
    ],
    "answer": 1,
    "okMsg": "L₁ = |3| + |-4| = 7, L₂ = √(3² + (-4)²) = 5!",
    "explanationHtml": "<code>L₁</code> 노름은 각 성분 절댓값의 합 <code>7</code>, <code>L₂</code> 노름은 제곱합의 제곱근 <code>5</code>입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "다음 중 벡터 <strong>노름(Norm)</strong>이 반드시 만족해야 하는 3가지 공리에 해당하지 <strong>않는</strong> 것은?",
    "choices": [
      "절댓값 동차성: ‖λx‖ = |λ|·‖x‖",
      "삼각부등식: ‖x + y‖ ≤ ‖x‖ + ‖y‖",
      "양의 정부호성: ‖x‖ = 0 ⇔ x = 0",
      "항상 정수 값만 출력한다"
    ],
    "answer": 3,
    "okMsg": "노름은 0 이상의 실수 값을 가지며 정수로 제한되지 않습니다!",
    "explanationHtml": "노름의 3공리는 절댓값 동차성, 삼각부등식, 양의 정부호성입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "2차원 평면에서 <code>L₁</code> 노름이 <code>1</code> 이하인 점들의 집합 <code>‖x‖₁ ≤ 1</code>이 그리는 도형은?",
    "choices": [
      "동그란 원",
      "네 꼭짓점이 축 위에 놓인 마름모(회전된 정사각형)",
      "삼각형",
      "쌍곡선"
    ],
    "answer": 1,
    "okMsg": "|x₁| + |x₂| ≤ 1은 (±1, 0), (0, ±1)을 꼭짓점으로 하는 마름모입니다!",
    "explanationHtml": "<code>L₂</code> 단위공은 원, <code>L₁</code> 단위공은 마름모 형태를 띱니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "행렬 <code>A</code>를 이용해 일반화 내적 <code>⟨x, y⟩ = xᵀ A y</code>를 정의할 때, 행렬 <code>A</code>가 반드시 만족해야 하는 조건은?",
    "choices": [
      "대칭이며 양의 정부호(SPD)인 행렬이어야 한다",
      "행렬식이 0이 되어 역행렬이 없는 특이행렬이어야 한다",
      "모든 대각 원소와 비대각 원소가 음수인 대칭행렬이어야 한다",
      "행의 개수와 열의 개수가 서로 다른 직사각형 비정방행렬이다"
    ],
    "answer": 0,
    "okMsg": "대칭성(A = Aᵀ)과 양의 정부호성(x ≠ 0 ⇒ xᵀ A x > 0)을 만족해야 내적 공리가 성립합니다!",
    "explanationHtml": "대칭성이 있어야 <code>⟨x, y⟩ = ⟨y, x⟩</code>가 성립하고, 양의 정부호성이 있어야 <code>⟨x, x⟩ &gt; 0</code>이 보장됩니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "임의의 내적 공간에서 두 벡터 사이의 각도 <code>cos ω = ⟨x, y⟩ / (‖x‖·‖y‖)</code>가 항상 <code>[-1, 1]</code> 범위 안에 있음을 보장하는 부등식은?",
    "choices": [
      "산술-기하 평균 부등식",
      "코시-슈바르츠 부등식 |⟨x, y⟩| ≤ ‖x‖·‖y‖",
      "베르누이 부등식",
      "옌센 부등식"
    ],
    "answer": 1,
    "okMsg": "코시-슈바르츠 부등식 |⟨x, y⟩| ≤ ‖x‖·‖y‖ 덕분에 |cos ω| ≤ 1이 항상 보장됩니다!",
    "explanationHtml": "분자의 절댓값이 분모 이하이므로 <code>cos ω</code> 값이 언제나 유효한 각도를 정의합니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "일반화 내적 행렬이 <code>A = [[2, 1], [1, 2]]</code>일 때, 두 표준 기저벡터 <code>x = (1, 0)</code>과 <code>y = (0, 1)</code>의 내적 <code>⟨x, y⟩ = xᵀ A y</code>는?",
    "choices": [
      "0",
      "1",
      "2",
      "4"
    ],
    "answer": 1,
    "okMsg": "[1, 0] · [[2, 1], [1, 2]] · [0, 1]ᵀ = 1!",
    "explanationHtml": "<code>A·y = (1, 2)ᵀ</code>이고 <code>xᵀ(A·y) = 1·1 + 0·2 = 1</code>입니다. 표준 내적과 달리 직교하지 않습니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "같은 내적 행렬 <code>A = [[2, 1], [1, 2]]</code>에서 벡터 <code>u = (1, 0)</code>과 직교(<code>⟨u, v⟩ = 0</code>)하는 벡터 <code>v</code>는?",
    "choices": [
      "(0, 1)",
      "(1, -2)",
      "(2, -1)",
      "(1, 2)"
    ],
    "answer": 1,
    "okMsg": "uᵀ A v = 2v₁ + v₂ = 0 → v₂ = -2v₁이므로 (1, -2)!",
    "explanationHtml": "<code>uᵀ A = [2, 1]</code>이므로 <code>2v₁ + v₂ = 0</code>을 만족하는 <code>(1, -2)</code>가 직교 벡터입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "벡터 <code>x = (1, 2, -2)</code>의 <code>L₂</code> 노름 <code>‖x‖₂</code>와 <code>L∞</code> 노름(최대 노름 <code>max|xᵢ|</code>)은 각각?",
    "choices": [
      "‖x‖₂ = 3, ‖x‖∞ = 2",
      "‖x‖₂ = 5, ‖x‖∞ = 2",
      "‖x‖₂ = 3, ‖x‖∞ = 3",
      "‖x‖₂ = 9, ‖x‖∞ = 2"
    ],
    "answer": 0,
    "okMsg": "L₂ = √(1 + 4 + 4) = 3, L∞ = max(1, 2, 2) = 2!",
    "explanationHtml": "<code>‖x‖₂ = √9 = 3</code>이고 성분 절댓값 중 최댓값은 <code>2</code>입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "일반화 내적 <code>⟨x, y⟩ = xᵀ A y</code> (<code>A = [[2, 1], [1, 2]]</code>)에서 두 벡터 <code>x = (1, 0)</code>과 <code>y = (0, 1)</code> 사이의 각도 <code>ω</code>는?",
    "choices": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "answer": 2,
    "okMsg": "⟨x, y⟩ = 1, ‖x‖ = √2, ‖y‖ = √2 → cos ω = 1 / (√2·√2) = 1/2 → ω = 60°!",
    "explanationHtml": "<code>‖x‖ = √(xᵀAx) = √2</code>, <code>‖y‖ = √2</code>, <code>⟨x, y⟩ = 1</code>이므로 <code>cos ω = 1/2</code>, 즉 <code>ω = 60°</code>입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "대칭행렬 <code>A = [[1, k], [k, 4]]</code>가 유효한 내적을 정의하는 <strong>양의 정부호(SPD) 행렬</strong>이 되기 위한 실수 <code>k</code>의 범위는?",
    "choices": [
      "-1 < k < 1",
      "-2 < k < 2",
      "-4 < k < 4",
      "k > 0"
    ],
    "answer": 1,
    "okMsg": "xᵀAx = (x₁ + kx₂)² + (4 - k²)x₂² > 0이려면 4 - k² > 0 → -2 < k < 2!",
    "explanationHtml": "실베스터 판정법(또는 완전제곱)에 의해 <code>a₁₁ = 1 &gt; 0</code>이고 행렬식 <code>det(A) = 4 - k² &gt; 0</code>이어야 하므로 <code>-2 &lt; k &lt; 2</code>입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "벡터 집합 <code>{b₁, …, bₙ}</code>이 <strong>정규직교기저(Orthonormal Basis, ONB)</strong>가 되기 위한 조건은?",
    "choices": [
      "집합 내 모든 벡터를 더한 합이 영벡터이다",
      "서로 다른 벡터의 내적이 0이고 각 길이가 1이다",
      "모든 벡터의 성분이 음이 아닌 실수로만 구성된다",
      "서로 평행한 방향을 가리키고 길이가 동일하다"
    ],
    "answer": 1,
    "okMsg": "서로 직교(⟨bᵢ, bⱼ⟩ = 0)하면서 각 벡터의 길이(노름)가 1일 때 정규직교기저입니다!",
    "explanationHtml": "기호로 쓰면 크로네커 델타 <code>⟨bᵢ, bⱼ⟩ = δᵢⱼ</code>로 요약됩니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "정규직교 열벡터들로 이루어진 정방행렬 <code>Q</code>(직교행렬)의 역행렬 <code>Q⁻¹</code>과 항상 같은 행렬은?",
    "choices": [
      "-Q",
      "Qᵀ (전치행렬)",
      "2Q",
      "I - Q"
    ],
    "answer": 1,
    "okMsg": "직교행렬은 QᵀQ = I이므로 역행렬이 전치행렬 Qᵀ와 완전히 같습니다!",
    "explanationHtml": "역행렬을 가우스 소거법으로 구할 필요 없이 행과 열만 뒤집으면 되므로 수치적으로 매우 안정적입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "선형독립인 일반 기저 벡터들을 차례대로 서로 수직인 직교기저로 변환하는 알고리즘의 이름은?",
    "choices": [
      "가우스 소거법",
      "그람-슈미트(Gram-Schmidt) 과정",
      "오일러 방법",
      "라그랑주 보간법"
    ],
    "answer": 1,
    "okMsg": "이전 축 위로의 그림자 성분을 차례로 빼내 직교기저를 만드는 기법이 그람-슈미트 과정입니다!",
    "explanationHtml": "직교화 후 각 벡터를 자신의 노름으로 나누면 정규직교기저(ONB)가 완성됩니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "5차원 벡터공간 <code>ℝ⁵</code>의 부분공간 <code>U</code>의 차원이 <code>dim(U) = 2</code>일 때, 직교보공간 <code>U⊥</code>의 차원은?",
    "choices": [
      "1",
      "2",
      "3",
      "5"
    ],
    "answer": 2,
    "okMsg": "dim(U) + dim(U⊥) = 5 → dim(U⊥) = 5 - 2 = 3!",
    "explanationHtml": "전체 공간은 부분공간과 직교보공간의 직합으로 분해되므로 차원의 합이 전체 차원과 같습니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "구간 <code>[-1, 1]</code>에서 함수 내적 <code>⟨u, v⟩ = ∫<sub>-1</sub><sup>1</sup> u(x)v(x) dx</code>로 정의할 때, 두 함수 <code>u(x) = 1</code>과 <code>v(x) = x</code>의 관계는?",
    "choices": [
      "내적이 0이므로 서로 직교한다",
      "내적이 1이다",
      "내적이 2이다",
      "서로 평행하다"
    ],
    "answer": 0,
    "okMsg": "∫₋₁¹ (1·x) dx = [x²/2]₋₁¹ = 0이므로 두 함수는 직교합니다!",
    "explanationHtml": "대칭 구간에서 홀함수 <code>x</code>의 정적분은 <code>0</code>이므로 <code>1</code>과 <code>x</code>는 함수 공간에서 서로 수직입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "<code>b₁ = (1, 1)</code>, <code>b₂ = (1, 2)</code>에 그람-슈미트 과정을 적용할 때, <code>u₁ = b₁</code>에 직교하는 두 번째 벡터 <code>u₂ = b₂ - [(b₂·u₁)/(u₁·u₁)]·u₁</code>은?",
    "choices": [
      "(-0.5, 0.5)",
      "(0.5, 0.5)",
      "(-1, 1)",
      "(0, 1)"
    ],
    "answer": 0,
    "okMsg": "b₂·u₁ = 3, u₁·u₁ = 2 → (1, 2) - (3/2)(1, 1) = (-0.5, 0.5)!",
    "explanationHtml": "내적을 검산하면 <code>(1, 1)·(-0.5, 0.5) = 0</code>으로 정확히 직교합니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "직교행렬 <code>Q</code>를 임의의 벡터 <code>x</code>에 곱해 <code>y = Q·x</code>를 얻었을 때, 변환 후 길이 <code>‖Q·x‖₂</code>는 원래 길이 <code>‖x‖₂</code>와 어떤 관계인가?",
    "choices": [
      "항상 2배가 된다",
      "항상 원래 길이 ‖x‖₂와 정확히 같다",
      "항상 1이 된다",
      "항상 0이 된다"
    ],
    "answer": 1,
    "okMsg": "‖Qx‖² = (Qx)ᵀ(Qx) = xᵀQᵀQx = xᵀIx = ‖x‖² → 길이가 완벽히 보존됩니다!",
    "explanationHtml": "직교행렬은 회전과 반사처럼 도형의 길이와 각도를 그대로 보존하는 등거리 변환입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "3차원 공간에서 두 벡터 <code>(1, 0, 0)</code>과 <code>(0, 1, 0)</code>이 생성하는 <code>xy</code>-평면 <code>U</code>의 직교보공간 <code>U⊥</code>를 생성하는 기저는?",
    "choices": [
      "{(1, 1, 0)}",
      "{(0, 0, 1)}",
      "{(1, 0, 1)}",
      "{(0, 1, 1)}"
    ],
    "answer": 1,
    "okMsg": "xy-평면의 모든 벡터와 수직인 축은 z축 방향 (0, 0, 1)입니다!",
    "explanationHtml": "<code>(0, 0, 1)</code>은 <code>(1, 0, 0)</code> 및 <code>(0, 1, 0)</code>과 모두 내적이 <code>0</code>입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "두 벡터 <code>b₁ = (1, 0, 1)</code>, <code>b₂ = (1, 1, 0)</code>을 그람-슈미트 과정으로 직교화하여 <code>u₁ = b₁</code>과 직교하는 <code>u₂</code>를 구하면?",
    "choices": [
      "(1/2, 1, -1/2)",
      "(0, 1, -1)",
      "(1/2, 1, 1/2)",
      "(-1/2, 1, 1/2)"
    ],
    "answer": 0,
    "okMsg": "b₂·u₁ = 1, u₁·u₁ = 2 → (1, 1, 0) - (1/2)(1, 0, 1) = (1/2, 1, -1/2)!",
    "explanationHtml": "<code>u₁·u₂ = (1)(1/2) + (0)(1) + (1)(-1/2) = 0</code>으로 정확히 직교합니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "행렬 <code>Q = (1/√2) [[1, -1], [1, 1]]</code>이 직교행렬일 때, 연립방정식 <code>Q·x = (√2, 0)ᵀ</code>의 해 <code>x</code>는?",
    "choices": [
      "(1, -1)ᵀ",
      "(1, 1)ᵀ",
      "(√2, √2)ᵀ",
      "(0, √2)ᵀ"
    ],
    "answer": 0,
    "okMsg": "Q⁻¹ = Qᵀ = (1/√2)[[1, 1], [-1, 1]]이므로 x = Qᵀ·(√2, 0)ᵀ = (1, -1)ᵀ!",
    "explanationHtml": "직교행렬의 역행렬은 전치행렬이므로 <code>x = (1/√2)[[1, 1], [-1, 1]]·(√2, 0)ᵀ = (1, -1)ᵀ</code>입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "벡터 <code>x</code>를 0이 아닌 벡터 <code>b</code>가 생성하는 1차원 직선 위로 직교정사영한 벡터 <code>π(x)</code>의 공식은?",
    "choices": [
      "[(bᵀx) / (bᵀb)] · b",
      "[(bᵀx) / (xᵀx)] · x",
      "(bᵀx) · b",
      "(bᵀb) · x"
    ],
    "answer": 0,
    "okMsg": "오차 (x - λb) ⊥ b에서 λ = (bᵀx)/(bᵀb)가 유도되므로 [(bᵀx)/(bᵀb)]·b!",
    "explanationHtml": "<code>b</code>가 단위벡터(<code>bᵀb = 1</code>)라면 <code>(bᵀx)·b</code>로 더욱 간단해집니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "직교정사영 행렬 <code>P</code>가 반드시 만족하는 <strong>멱등성(Idempotence)</strong> 관계식은?",
    "choices": [
      "P² = I",
      "P² = P",
      "P² = 0",
      "P² = -P"
    ],
    "answer": 1,
    "okMsg": "이미 부분공간 위에 떨어진 그림자를 다시 정사영해도 그대로이므로 P² = P!",
    "explanationHtml": "직교정사영 행렬은 대칭성(<code>Pᵀ = P</code>)과 멱등성(<code>P² = P</code>)을 동시에 만족합니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "부분공간 <code>U</code>의 기저 행렬 <code>B</code>가 이미 <strong>정규직교기저(<code>BᵀB = I</code>)</strong>로 이루어져 있을 때, 정사영 행렬 <code>P = B(BᵀB)⁻¹Bᵀ</code>는 어떻게 단순화되는가?",
    "choices": [
      "P = Bᵀ B",
      "P = B Bᵀ",
      "P = B⁻¹",
      "P = I"
    ],
    "answer": 1,
    "okMsg": "BᵀB = I가 사라지므로 정사영 행렬은 P = B Bᵀ로 극도로 단순해집니다!",
    "explanationHtml": "<code>BᵀB = I</code>는 <code>m × m</code> 단위행렬이고, <code>B Bᵀ</code>는 <code>n × n</code> 정사영 행렬입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "직교행렬(<code>RᵀR = I</code>) 중에서 거울 반사를 제외하고 순수한 <strong>회전 행렬</strong>만을 구별하는 행렬식 조건은?",
    "choices": [
      "det(R) = 0",
      "det(R) = -1",
      "det(R) = +1",
      "det(R) = 2"
    ],
    "answer": 2,
    "okMsg": "직교행렬의 행렬식은 ±1뿐이며, +1이 순수 회전, -1이 반사(뒤집힘)입니다!",
    "explanationHtml": "<code>det(R) = +1</code>인 직교행렬 집합을 특수직교군 <code>SO(n)</code>이라 합니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "점 <code>x</code>에서 부분공간 <code>U</code>로 직교정사영 <code>π<sub>U</sub>(x)</code>를 내렸을 때, 오차 벡터 <code>e = x - π<sub>U</sub>(x)</code>와 <code>U</code>의 위치 관계는?",
    "choices": [
      "오차 벡터 e는 부분공간 U의 모든 벡터와 직교한다",
      "오차 벡터 e는 부분공간 U 내부에 놓여 U와 평행하다",
      "오차 벡터 e는 정규화되어 유클리드 길이가 정확히 1이다",
      "오차 벡터 e는 원래 벡터 x와 길이가 같고 방향만 반대이다"
    ],
    "answer": 0,
    "okMsg": "수선의 발이 최단거리이므로 오차 벡터 e는 부분공간 U 전체와 직교합니다!",
    "explanationHtml": "기하학적으로 <code>e ∈ U⊥</code>이며, 이 조건이 정규방정식 <code>Bᵀ(x - Bλ) = 0</code>의 출발점입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "벡터 <code>x = (4, 2)</code>를 방향벡터 <code>b = (1, 1)</code>이 만드는 직선 위로 직교정사영한 벡터 <code>π(x)</code>는?",
    "choices": [
      "(2, 2)",
      "(3, 3)",
      "(4, 4)",
      "(1, 1)"
    ],
    "answer": 1,
    "okMsg": "λ = (4·1 + 2·1)/(1² + 1²) = 6/2 = 3 → 3·(1, 1) = (3, 3)!",
    "explanationHtml": "오차 벡터 <code>(4, 2) - (3, 3) = (1, -1)</code>은 <code>(1, 1)</code>과 내적이 <code>0</code>으로 수직입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "3차원 공간에서 <code>z</code>축을 고정하고 <code>xy</code>-평면을 반시계 방향으로 <code>90°</code> 회전시키는 회전 행렬 <code>R<sub>z</sub>(90°)</code>을 점 <code>(2, 0, 5)</code>에 곱한 결과는?",
    "choices": [
      "(0, 2, 5)",
      "(0, -2, 5)",
      "(-2, 0, 5)",
      "(2, 5, 0)"
    ],
    "answer": 0,
    "okMsg": "z좌표 5는 그대로 유지되고, (2, 0)이 반시계 90° 돌아 (0, 2)가 되므로 (0, 2, 5)!",
    "explanationHtml": "<code>R<sub>z</sub>(90°) = [[0, -1, 0], [1, 0, 0], [0, 0, 1]]</code>에 <code>(2, 0, 5)ᵀ</code>를 곱하면 <code>(0, 2, 5)ᵀ</code>입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "2차원 회전과 3차원 회전의 교환법칙 성립 여부에 대한 올바른 설명은?",
    "choices": [
      "2차원과 3차원 회전 모두 적용 순서를 바꾸어도 동일한 결과를 얻는다",
      "2차원 회전은 가환(순서 무관)하지만 3차원 회전은 비가환이다",
      "2차원 회전은 순서에 따라 결과가 달라지지만 3차원 회전은 가환이다",
      "2차원과 3차원 회전 행렬 모두 행렬식이 0이어서 역행렬이 존재하지 않는다"
    ],
    "answer": 1,
    "okMsg": "2D 회전은 R(α)R(β) = R(α+β)로 가환이지만, 3D 회전은 축이 달라 순서가 바뀌면 결과가 완전히 달라집니다!",
    "explanationHtml": "3차원 행렬 곱셈의 비가환성이 물리 엔진·로봇 공학에서 회전 순서를 엄격히 따지는 이유입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "기저 <code>b₁ = (1, 1, 1)</code>, <code>b₂ = (0, 1, 2)</code>가 생성하는 평면 위로 벡터 <code>x = (6, 0, 0)</code>을 직교정사영할 때, 정사영 점 <code>π(x)</code>와 평면까지의 최단 거리 <code>‖x - π(x)‖₂</code>는?",
    "choices": [
      "π(x) = (5, 2, -1), 최단 거리 √6",
      "π(x) = (5, 2, -1), 최단 거리 6",
      "π(x) = (3, 3, 0), 최단 거리 3√2",
      "π(x) = (4, 2, 0), 최단 거리 2√2"
    ],
    "answer": 0,
    "okMsg": "BᵀB = [[3, 3], [3, 5]], λ = (5, -3) → π(x) = (5, 2, -1), 오차 (1, -2, 1)의 길이 = √6!",
    "explanationHtml": "<code>π(x) = 5(1,1,1) - 3(0,1,2) = (5, 2, -1)</code>이고 오차 벡터 <code>e = (1, -2, 1)</code>의 노름은 <code>√(1 + 4 + 1) = √6</code>입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "단위벡터 <code>u = (3/5, 4/5)ᵀ</code>가 생성하는 1차원 직선으로의 직교정사영 행렬 <code>P = u uᵀ</code>의 성분 합과 대각합(트레이스) <code>tr(P)</code>는?",
    "choices": [
      "tr(P) = 0",
      "tr(P) = 1",
      "tr(P) = 2",
      "tr(P) = 25"
    ],
    "answer": 1,
    "okMsg": "P = [[9/25, 12/25], [12/25, 16/25]] → tr(P) = (9 + 16)/25 = 1 (항상 정사영 공간의 차원과 같다)!",
    "explanationHtml": "정사영 행렬 <code>P</code>의 트레이스는 항상 정사영 대상 부분공간의 차원(<code>rank(P) = 1</code>)과 같습니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "정방행렬 <code>A</code>의 행렬식 <code>det(A)</code>의 절댓값 <code>|det(A)|</code>가 나타내는 기하학적 의미는?",
    "choices": [
      "벡터들의 평균 길이",
      "선형변환 A에 의한 단위 도형의 넓이·부피 확대 배율",
      "행렬의 열 개수",
      "행렬의 모든 원소의 합"
    ],
    "answer": 1,
    "okMsg": "|det(A)|는 변환에 따른 넓이(2D) 또는 부피(3D)의 배율입니다!",
    "explanationHtml": "<code>det(A) = 0</code>이면 공간이 납작하게 찌그러져 부피가 0이 되므로 역변환이 불가능합니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "정방행렬 <code>A</code>가 역행렬 <code>A⁻¹</code>을 갖기 위한 필요충분조건은?",
    "choices": [
      "tr(A) ≠ 0",
      "det(A) ≠ 0",
      "모든 원소가 0이 아니다",
      "det(A) = 0"
    ],
    "answer": 1,
    "okMsg": "행렬식이 0이 아닐 때만(det(A) ≠ 0) 역행렬이 존재합니다!",
    "explanationHtml": "<code>det(A) = 0</code>이면 특이행렬(Singular Matrix)로 역행렬이 존재하지 않습니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "행렬 <code>A = [[3, 5, -1], [0, -2, 4], [0, 0, 5]]</code>의 트레이스 <code>tr(A)</code>와 행렬식 <code>det(A)</code>는 각각?",
    "choices": [
      "tr(A) = 6, det(A) = -30",
      "tr(A) = 10, det(A) = 30",
      "tr(A) = 6, det(A) = 30",
      "tr(A) = 14, det(A) = -30"
    ],
    "answer": 0,
    "okMsg": "상삼각행렬이므로 tr(A) = 3 + (-2) + 5 = 6, det(A) = 3 × (-2) × 5 = -30!",
    "explanationHtml": "트레이스는 주대각선 원소의 합, 삼각행렬의 행렬식은 주대각선 원소의 곱입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "트레이스(Trace)의 <strong>순환 불변성(Cyclic Invariance)</strong>으로 항상 옳은 식은?",
    "choices": [
      "tr(A · B) = tr(A) · tr(B)",
      "tr(A · B) = tr(B · A)",
      "tr(A · B) = -tr(B · A)",
      "tr(A · B) = det(A) + det(B)"
    ],
    "answer": 1,
    "okMsg": "행렬 곱 자체는 교환법칙이 안 되지만, 트레이스 안에서는 tr(AB) = tr(BA)가 항상 성립합니다!",
    "explanationHtml": "곱의 크기가 정의되는 한 <code>tr(ABC) = tr(BCA) = tr(CAB)</code>가 성립합니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "가우스 소거법에서 행렬의 <strong>두 행을 서로 교환</strong>하면 행렬식 <code>det(A)</code>는 어떻게 변하는가?",
    "choices": [
      "변하지 않는다",
      "부호가 반대로(-1배) 바뀐다",
      "0이 된다",
      "2배가 된다"
    ],
    "answer": 1,
    "okMsg": "두 행을 맞바꾸면 공간의 방향이 뒤집히므로 행렬식의 부호가 반대로 바뀝니다!",
    "explanationHtml": "반면 한 행의 배수를 다른 행에 더하는 연산은 행렬식을 전혀 바꾸지 않습니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "<code>3 × 3</code> 행렬 <code>A</code>의 행렬식이 <code>det(A) = 5</code>일 때, <code>det(2A)</code>의 값은?",
    "choices": [
      "10",
      "20",
      "40",
      "125"
    ],
    "answer": 2,
    "okMsg": "n × n 행렬에서 det(λA) = λⁿ·det(A) → 2³ × 5 = 8 × 5 = 40!",
    "explanationHtml": "3차원의 세 축이 모두 2배씩 늘어나므로 부피는 <code>2³ = 8</code>배가 되어 <code>8 × 5 = 40</code>입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "<code>det(A) = 4</code>, <code>det(B) = -3</code>일 때, <code>det(A⁻¹ · Bᵀ · A)</code>의 값은?",
    "choices": [
      "-12",
      "-3",
      "3",
      "12"
    ],
    "answer": 1,
    "okMsg": "det(A⁻¹)·det(Bᵀ)·det(A) = (1/4)·(-3)·4 = -3!",
    "explanationHtml": "행렬식의 곱셈 법칙과 <code>det(Bᵀ) = det(B)</code>, <code>det(A⁻¹) = 1/det(A)</code>에 의해 <code>A</code>가 상쇄되어 <code>-3</code>이 남습니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "기저 변환된 닮음 행렬 <code>Ã = S⁻¹ A S</code>의 트레이스 <code>tr(Ã)</code>가 원래 행렬의 <code>tr(A)</code>와 항상 같은 이유를 가장 간결히 증명한 식은?",
    "choices": [
      "tr(S⁻¹AS) = tr(ASS⁻¹) = tr(AI) = tr(A)",
      "tr(S⁻¹AS) = tr(S⁻¹)·tr(A)·tr(S)",
      "tr(S⁻¹AS) = tr(S⁻¹) + tr(A) + tr(S)",
      "S⁻¹AS = A이므로 대각 원소가 동일하다"
    ],
    "answer": 0,
    "okMsg": "순환 불변성으로 S⁻¹을 맨 뒤로 돌리면 S·S⁻¹ = I로 깔끔하게 상쇄됩니다!",
    "explanationHtml": "일반적으로 <code>tr(AB) ≠ tr(A)tr(B)</code>이므로 순환 불변성 <code>tr(XYZ) = tr(YZX)</code>을 써야 정확합니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "<code>3 × 3</code> 행렬 <code>A = [[1, 2, 3], [0, k, 4], [0, 0, k - 3]]</code>이 <strong>역행렬을 갖지 않도록</strong> 하는 모든 실수 <code>k</code>의 합은?",
    "choices": [
      "0",
      "2",
      "3",
      "6"
    ],
    "answer": 2,
    "okMsg": "상삼각행렬의 det(A) = 1·k·(k - 3) = 0 → k = 0 또는 k = 3 → 합은 3!",
    "explanationHtml": "역행렬이 없으려면 <code>det(A) = k(k - 3) = 0</code>이어야 하므로 <code>k = 0, 3</code>, 합은 <code>3</code>입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "임의의 실수 <code>m × n</code> 행렬 <code>X</code>에 대해 <code>tr(Xᵀ X)</code>가 나타내는 값은 무엇과 항상 같은가?",
    "choices": [
      "행렬 X의 모든 성분 값을 부호 그대로 더한 총합 ∑ X_ij",
      "행렬 X의 모든 원소 제곱 합 ∑ X_ij² (프로베니우스 노름 제곱)",
      "행렬 X의 주대각 원소를 모두 곱해 얻는 행렬식 det(X)의 절댓값",
      "행렬 X의 최대 특잇값과 최소 특잇값의 비율로 정의되는 조건수 κ(X)"
    ],
    "answer": 1,
    "okMsg": "(XᵀX)의 k번째 대각 원소는 X의 k번째 열의 제곱합이므로, 모두 더하면 X의 모든 원소 제곱합 ∑ X_ij²!",
    "explanationHtml": "프로베니우스 노름 <code>‖X‖<sub>F</sub>² = tr(XᵀX) = ∑<sub>i,j</sub> X<sub>ij</sub>²</code>은 머신러닝 행렬 정규화에서 핵심으로 쓰입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "정방행렬 <code>A</code>의 고윳값 <code>λ</code>와 고유벡터 <code>x</code>(<code>x ≠ 0</code>)의 정확한 정의식은?",
    "choices": [
      "A·x = λ·x",
      "A·x = λ + x",
      "A + λI = x",
      "xᵀ·A = λ"
    ],
    "answer": 0,
    "okMsg": "행렬 A를 곱해도 방향이 바뀌지 않고 스칼라 λ배만 되는 A·x = λ·x!",
    "explanationHtml": "기하학적으로 고유벡터는 변환 후에도 원래 직선 위에 그대로 머무르는 불변 방향입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "정방행렬 <code>A</code>의 고윳값 <code>λ</code>를 찾기 위해 푸는 특성방정식(Characteristic Equation)은?",
    "choices": [
      "tr(A - λI) = 0",
      "det(A - λI) = 0",
      "det(A + λI) = 1",
      "A - λI = 0"
    ],
    "answer": 1,
    "okMsg": "(A - λI)·x = 0이 0이 아닌 해를 가지려면 det(A - λI) = 0이어야 합니다!",
    "explanationHtml": "특성다항식 <code>p(λ) = det(A - λI) = 0</code>의 근이 바로 행렬 <code>A</code>의 고윳값입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>n × n</code> 행렬 <code>A</code>의 모든 고윳값 <code>λ₁, …, λₙ</code>의 합과 곱은 각각 무엇과 항상 같은가?",
    "choices": [
      "합 = det(A), 곱 = tr(A)",
      "합 = tr(A), 곱 = det(A)",
      "합 = rank(A), 곱 = det(A)",
      "합 = 0, 곱 = 1"
    ],
    "answer": 1,
    "okMsg": "고윳값의 합은 트레이스 tr(A), 고윳값의 곱은 행렬식 det(A)와 항상 일치합니다!",
    "explanationHtml": "이 관계는 고윳값을 구한 뒤 계산 실수가 없는지 검산하는 최고의 도구입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "실수 <strong>대칭행렬</strong>(<code>A = Aᵀ</code>)의 고윳값과 고유벡터에 대한 성질로 항상 옳은 것은?",
    "choices": [
      "고윳값은 실수부가 0인 순허수나 켤레 복소수 쌍으로만 나타난다",
      "모든 고윳값이 실수이며 서로 다른 고윳값의 고유벡터는 직교한다",
      "대각 원소의 합인 트레이스가 0이 되어 모든 고윳값이 0으로 수렴한다",
      "서로 다른 고윳값에 대응하는 고유벡터들이 같은 직선 위에서 평행하다"
    ],
    "answer": 1,
    "okMsg": "실수 대칭행렬은 모든 고윳값이 실수이고 서로 다른 고윳값의 고유벡터가 직교합니다!",
    "explanationHtml": "이 성질 덕분에 대칭 공분산 행렬을 쓰는 PCA가 직교 주성분 축을 보장합니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "삼각행렬 <code>T = [[3, 5, -2], [0, 7, 4], [0, 0, -1]]</code>의 고윳값 세 개는?",
    "choices": [
      "3, 7, -1",
      "5, 4, -2",
      "0, 0, 0",
      "3, 5, 7"
    ],
    "answer": 0,
    "okMsg": "삼각행렬과 대각행렬의 고윳값은 주대각선 원소 그대로 3, 7, -1입니다!",
    "explanationHtml": "<code>det(T - λI) = (3 - λ)(7 - λ)(-1 - λ) = 0</code>이므로 대각 원소가 곧 고윳값입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "행렬 <code>A = [[4, 2], [1, 3]]</code>의 두 고윳값은?",
    "choices": [
      "λ = 1, 6",
      "λ = 2, 5",
      "λ = 3, 4",
      "λ = -2, 5"
    ],
    "answer": 1,
    "okMsg": "λ² - 7λ + 10 = (λ - 5)(λ - 2) = 0 → λ = 2, 5! (합 7 = tr, 곱 10 = det)",
    "explanationHtml": "<code>(4 - λ)(3 - λ) - 2 = λ² - 7λ + 10 = 0</code>의 두 근은 <code>2</code>와 <code>5</code>입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "행렬 <code>A = [[4, 2], [1, 3]]</code>에서 고윳값 <code>λ = 5</code>에 대응하는 고유벡터는?",
    "choices": [
      "(1, 2)",
      "(2, 1)",
      "(-1, 1)",
      "(1, -2)"
    ],
    "answer": 1,
    "okMsg": "(A - 5I)·x = 0 → -x₁ + 2x₂ = 0 → (2, 1)!",
    "explanationHtml": "검산: <code>[[4, 2], [1, 3]]·(2, 1)ᵀ = (10, 5)ᵀ = 5·(2, 1)ᵀ</code>입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "행렬 <code>A</code>가 <code>λ = 0</code>을 고윳값으로 가질 때, 행렬 <code>A</code>에 대해 반드시 참인 사실은?",
    "choices": [
      "행렬식이 0이 아니므로 유일한 역행렬 A⁻¹을 갖는다",
      "det(A) = 0이므로 A는 특이행렬(역행렬 없음)이다",
      "모든 고윳값의 합인 트레이스 tr(A)가 정확히 0이 된다",
      "행렬 A가 모든 벡터를 그대로 유지하는 항등행렬 I가 된다"
    ],
    "answer": 1,
    "okMsg": "det(A) = ∏λᵢ이므로 고윳값 중 하나라도 0이면 det(A) = 0 → 역행렬이 존재하지 않습니다!",
    "explanationHtml": "<code>A·x = 0·x = 0</code>에 0이 아닌 해가 존재하므로 영공간이 비자명이며 역행렬이 없습니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "정방행렬 <code>A</code>의 고윳값이 <code>λ₁ = 3, λ₂ = -2</code>일 때, 행렬 <code>B = A² + 2A + I</code>의 두 고윳값은?",
    "choices": [
      "9, 4",
      "16, 1",
      "15, 0",
      "11, -3"
    ],
    "answer": 1,
    "okMsg": "A·x = λ·x이면 (A² + 2A + I)·x = (λ² + 2λ + 1)·x = (λ + 1)²·x → 4² = 16, (-1)² = 1!",
    "explanationHtml": "다항식 변환 <code>f(A)</code>의 고윳값은 <code>f(λ)</code>입니다. <code>(3 + 1)² = 16</code>, <code>(-2 + 1)² = 1</code>입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "전단 행렬 <code>A = [[2, 1], [0, 2]]</code>에서 고윳값 <code>λ = 2</code>의 대수적 중복도(AM)와 기하학적 중복도(GM)는 각각?",
    "choices": [
      "AM = 2, GM = 2",
      "AM = 2, GM = 1",
      "AM = 1, GM = 1",
      "AM = 1, GM = 2"
    ],
    "answer": 1,
    "okMsg": "(2 - λ)² = 0이므로 AM = 2이지만, (A - 2I) = [[0, 1], [0, 0]]의 영공간은 (1, 0) 1차원뿐이므로 GM = 1!",
    "explanationHtml": "<code>GM(1) &lt; AM(2)</code>인 결손 행렬(Defective Matrix)로, 고유벡터만으로 2차원 기저를 채울 수 없어 대각화가 불가능합니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>n × n</code> 행렬 <code>A</code>가 대각화(<code>A = P D P⁻¹</code>) 가능하기 위한 필요충분조건은?",
    "choices": [
      "모든 원소가 양수이다",
      "행렬 A가 선형독립인 고유벡터를 n개 갖는다",
      "det(A) = 1이다",
      "tr(A) = 0이다"
    ],
    "answer": 1,
    "okMsg": "고유벡터 행렬 P가 역행렬을 가지려면 선형독립인 고유벡터가 n개 꽉 차야 합니다!",
    "explanationHtml": "선형독립 고유벡터가 <code>n</code>개 미만인 결손 행렬은 대각화할 수 없습니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "행렬 <code>A = P D P⁻¹</code>로 대각화되었을 때, 거듭제곱 <code>Aᵏ</code>를 올바르게 나타낸 식은?",
    "choices": [
      "Pᵏ Dᵏ (P⁻¹)ᵏ",
      "P Dᵏ P⁻¹",
      "k · P D P⁻¹",
      "P D P⁻ᵏ"
    ],
    "answer": 1,
    "okMsg": "중간의 P⁻¹·P = I가 모두 소거되므로 Aᵏ = P Dᵏ P⁻¹!",
    "explanationHtml": "대각행렬 <code>D</code>의 <code>k</code>제곱은 대각 원소만 각각 <code>k</code>제곱하면 되므로 계산이 극적으로 빨라집니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<strong>스펙트럼 정리(Spectral Theorem)</strong>에 따라 실수 대칭행렬 <code>A</code>(<code>A = Aᵀ</code>)를 직교행렬 <code>Q</code>로 고유분해한 식은?",
    "choices": [
      "A = Q D Q",
      "A = Q D Qᵀ",
      "A = Qᵀ D Qᵀ",
      "A = D Q Dᵀ"
    ],
    "answer": 1,
    "okMsg": "실수 대칭행렬은 정규직교 고유벡터 행렬 Q(Q⁻¹ = Qᵀ)를 가지므로 A = Q D Qᵀ!",
    "explanationHtml": "역행렬 대신 전치행렬 <code>Qᵀ</code>를 쓸 수 있어 수치 안정성과 속도가 매우 뛰어납니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<strong>숄레스키 분해(<code>A = L Lᵀ</code>)</strong>가 유일하게 존재하기 위해 행렬 <code>A</code>가 반드시 만족해야 하는 조건은?",
    "choices": [
      "행과 열의 크기가 서로 다른 임의의 직사각형 행렬",
      "대칭 양의 정부호(Symmetric Positive Definite) 행렬",
      "행렬식이 0이어서 역행렬이 존재하지 않는 특이 정방행렬",
      "전치하면 부호가 반대로 바뀌는 반대칭 행렬(A = -Aᵀ)"
    ],
    "answer": 1,
    "okMsg": "숄레스키 분해는 대칭 양의 정부호(SPD) 행렬에 대한 유일한 삼각 제곱근 분해입니다!",
    "explanationHtml": "하삼각행렬 <code>L</code>의 대각 원소가 모두 양수(<code>lᵢᵢ &gt; 0</code>)가 되도록 유일하게 결정됩니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "대칭 양의 정부호 행렬 <code>A</code>의 숄레스키 분해가 <code>A = L Lᵀ</code>이고 <code>L</code>의 대각 원소가 <code>2, 3, 5</code>일 때, <code>det(A)</code>는?",
    "choices": [
      "10",
      "30",
      "100",
      "900"
    ],
    "answer": 3,
    "okMsg": "det(A) = det(L)·det(Lᵀ) = (det(L))² = (2 × 3 × 5)² = 30² = 900!",
    "explanationHtml": "삼각행렬의 행렬식은 대각 원소의 곱이므로 <code>det(A) = (∏ Lᵢᵢ)² = 900</code>입니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "행렬 <code>A = [[4, 2], [2, 10]]</code>의 숄레스키 분해 <code>A = L Lᵀ</code>에서 하삼각행렬 <code>L</code>은?",
    "choices": [
      "[[2, 0], [1, 3]]",
      "[[2, 1], [0, 3]]",
      "[[4, 0], [2, 10]]",
      "[[2, 0], [2, 3]]"
    ],
    "answer": 0,
    "okMsg": "l₁₁ = √4 = 2, l₂₁ = 2/2 = 1, l₂₂ = √(10 - 1²) = 3 → [[2, 0], [1, 3]]!",
    "explanationHtml": "검산: <code>[[2, 0], [1, 3]]·[[2, 1], [0, 3]] = [[4, 2], [2, 10]]</code>입니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "행렬 <code>A = P D P⁻¹</code>에서 <code>P = [[1, 1], [0, 1]]</code>, <code>D = [[2, 0], [0, 3]]</code>일 때, <code>A²</code>의 두 고윳값과 트레이스 <code>tr(A²)</code>는?",
    "choices": [
      "고윳값 4, 9 / tr = 13",
      "고윳값 2, 3 / tr = 5",
      "고윳값 4, 6 / tr = 10",
      "고윳값 1, 9 / tr = 10"
    ],
    "answer": 0,
    "okMsg": "A² = P D² P⁻¹이므로 고윳값은 2² = 4, 3² = 9이고 tr(A²) = 4 + 9 = 13!",
    "explanationHtml": "대각행렬 <code>D² = [[4, 0], [0, 9]]</code>의 트레이스가 닮음 불변성으로 <code>tr(A²) = 13</code>과 같습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "다음 중 <strong>항상 대각화가 가능한</strong> 행렬로 옳은 것은?",
    "choices": [
      "행렬식이 0이 아닌 모든 가역 정방행렬",
      "서로 다른 n개의 고윳값을 갖는 n × n 행렬",
      "주대각 아래가 0인 모든 상삼각행렬",
      "대각 원소 합인 트레이스가 양수인 정방행렬"
    ],
    "answer": 1,
    "okMsg": "서로 다른 고윳값에 대응하는 고유벡터들은 항상 선형독립이므로, n개의 서로 다른 고윳값이 있으면 무조건 대각화 가능합니다!",
    "explanationHtml": "예를 들어 <code>[[2, 1], [0, 2]]</code>는 행렬식이 4 ≠ 0인 상삼각행렬이지만 대각화가 불가능합니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "대칭행렬 <code>A = Q D Qᵀ</code>에서 <code>Q</code>의 열이 정규직교 고유벡터 <code>q₁, q₂</code>이고 고윳값이 <code>λ₁, λ₂</code>일 때, <code>A</code>를 랭크-1 행렬들의 합으로 전개한 스펙트럼 전개식은?",
    "choices": [
      "λ₁ q₁ q₁ᵀ + λ₂ q₂ q₂ᵀ",
      "λ₁ q₁ᵀ q₁ + λ₂ q₂ᵀ q₂",
      "(λ₁ + λ₂)(q₁ + q₂)",
      "q₁ q₂ᵀ + q₂ q₁ᵀ"
    ],
    "answer": 0,
    "okMsg": "Q D Qᵀ = [q₁ q₂] [[λ₁, 0], [0, λ₂]] [q₁ᵀ; q₂ᵀ] = λ₁ q₁ q₁ᵀ + λ₂ q₂ q₂ᵀ!",
    "explanationHtml": "각 항 <code>λᵢ qᵢ qᵢᵀ</code>는 랭크 1인 직교정사영 행렬에 고윳값 가중치를 곱한 형태입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "<code>3 × 3</code> 대칭 양의 정부호 행렬 <code>A = [[9, 3, -6], [3, 5, 2], [-6, 2, 14]]</code>의 숄레스키 인자 <code>L</code>에서 첫 번째 열 <code>(l₁₁, l₂₁, l₃₁)ᵀ</code>은?",
    "choices": [
      "(3, 1, -2)ᵀ",
      "(9, 3, -6)ᵀ",
      "(3, 2, -2)ᵀ",
      "(3, 1, 2)ᵀ"
    ],
    "answer": 0,
    "okMsg": "l₁₁ = √9 = 3, l₂₁ = 3/3 = 1, l₃₁ = -6/3 = -2 → (3, 1, -2)ᵀ!",
    "explanationHtml": "<code>L Lᵀ</code>의 첫째 열은 <code>l₁₁·(l₁₁, l₂₁, l₃₁)ᵀ = (9, 3, -6)ᵀ</code>이므로 <code>l₁₁ = 3</code>으로 나누면 <code>(3, 1, -2)ᵀ</code>입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "특잇값 분해(SVD) <code>A = U Σ Vᵀ</code>가 적용 가능한 행렬 <code>A</code>의 범위로 올바른 것은?",
    "choices": [
      "대칭이면서 양의 정부호(SPD) 조건을 만족하는 정방행렬에만 가능하다",
      "정방행렬이면서 행렬식이 0이 아닌 가역행렬일 때만 분해할 수 있다",
      "크기와 랭크에 상관없이 모든 m × n 실수 행렬에 존재한다",
      "m = n 정방행렬이고 서로 다른 n개의 고윳값을 가질 때만 가능하다"
    ],
    "answer": 2,
    "okMsg": "SVD는 정방행렬이든 직사각형 행렬이든, 특이행렬이든 상관없이 모든 m × n 행렬에 항상 존재합니다!",
    "explanationHtml": "고유분해의 한계(정방행렬·대각화 가능 조건)를 완전히 넘어선 가장 범용적인 행렬 분해입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>m × n</code> 행렬 <code>A = U Σ Vᵀ</code>에서 세 행렬 <code>U, Σ, V</code>의 크기와 성질로 올바른 것은?",
    "choices": [
      "U는 m×m 직교, Σ는 m×n 대각, V는 n×n 직교",
      "U는 n×n 대각, Σ는 m×m 직교, V는 m×n",
      "세 행렬 모두 m×n 직교행렬",
      "Σ의 대각 원소는 음수도 포함된다"
    ],
    "answer": 0,
    "okMsg": "U(m×m 직교), Σ(m×n 음이 아닌 특잇값 대각), V(n×n 직교)!",
    "explanationHtml": "특잇값 <code>σᵢ</code>는 항상 0 이상(<code>σ₁ ≥ σ₂ ≥ … ≥ 0</code>)으로 내림차순 정렬됩니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "행렬 <code>A = U Σ Vᵀ</code>를 벡터 <code>x</code>에 곱할 때 일어나는 기하학적 변환의 3단계 순서는?",
    "choices": [
      "축별 확대·축소 → 회전 → 다시 축별 확대",
      "회전(Vᵀ) → 축별 확대·축소(Σ) → 회전(U)",
      "평행이동 → 직교 회전 → 원점 대칭 반사",
      "직교정사영 → 행렬식 정규화 → 전치 변환"
    ],
    "answer": 1,
    "okMsg": "오른쪽부터 Vᵀ(회전) → Σ(특잇값 배율 확대·축소) → U(회전)!",
    "explanationHtml": "직교행렬은 회전/반사, 대각행렬 <code>Σ</code>는 좌표축 방향의 크기 조절을 담당합니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "행렬 <code>A</code>의 0이 아닌 특잇값의 개수는 행렬 <code>A</code>의 무엇과 항상 같은가?",
    "choices": [
      "행의 개수 m",
      "열의 개수 n",
      "행렬의 랭크 rank(A)",
      "트레이스 tr(A)"
    ],
    "answer": 2,
    "okMsg": "0이 아닌 특잇값의 개수가 곧 행렬의 랭크 rank(A)입니다!",
    "explanationHtml": "<code>Σ</code>의 0이 아닌 대각 원소 개수만큼 독립된 랭크-1 성분이 살아남습니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "SVD를 이용한 <strong>저랭크 근사(Low-Rank Approximation)</strong>에서 잡음을 줄이고 핵심 구조만 압축할 때 남기는 항은?",
    "choices": [
      "가장 작은 특잇값 k개에 해당하는 하위 k개 항을 남겨 세부 잡음과 구조를 보존한다",
      "가장 큰 특잇값 k개에 해당하는 상위 k개 항 ∑_{i=1}^k σᵢ uᵢ vᵢᵀ",
      "특잇값이 0인 영공간 대응 항만 선택해 행렬의 랭크를 최소로 줄인다",
      "전체 특잇값 중 무작위로 균등 샘플링한 k개 항을 더해 평균을 취한다"
    ],
    "answer": 1,
    "okMsg": "가장 큰 특잇값 σ₁, …, σₖ가 데이터의 핵심 에너지를 담고 있으므로 상위 k개 항을 남깁니다!",
    "explanationHtml": "에카르트-영 정리에 의해 상위 <code>k</code>개 항의 합 <code>Â<sub>k</sub></code>가 모든 랭크-<code>k</code> 행렬 중 오차가 최소입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "행렬 <code>A</code>에 대해 대칭행렬 <code>Aᵀ A</code>의 고윳값이 <code>25, 9, 0</code>일 때, 행렬 <code>A</code>의 특잇값과 랭크는?",
    "choices": [
      "특잇값 25, 9, 0 / rank = 2",
      "특잇값 5, 3, 0 / rank = 2",
      "특잇값 5, 3 / rank = 3",
      "특잇값 625, 81, 0 / rank = 2"
    ],
    "answer": 1,
    "okMsg": "특잇값 σᵢ = √λᵢ이므로 √25 = 5, √9 = 3, √0 = 0! 0이 아닌 특잇값이 2개이므로 rank = 2!",
    "explanationHtml": "<code>AᵀA = V(ΣᵀΣ)Vᵀ</code>이므로 <code>σᵢ² = λᵢ</code> 관계가 항상 성립합니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "대각행렬 <code>A = [[3, 0], [0, -2]]</code>의 특잇값 <code>σ₁, σ₂</code>를 올바르게 구한 것은?",
    "choices": [
      "σ₁ = 3, σ₂ = -2",
      "σ₁ = 3, σ₂ = 2",
      "σ₁ = 9, σ₂ = 4",
      "σ₁ = 2, σ₂ = 3"
    ],
    "answer": 1,
    "okMsg": "특잇값은 항상 0 이상 내림차순! AᵀA = [[9, 0], [0, 4]] → σ₁ = 3, σ₂ = 2!",
    "explanationHtml": "<code>-2</code>의 음수 부호는 특이벡터 <code>u₂</code>의 방향 반전으로 흡수되며 특잇값 자체는 양수 <code>2</code>입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "<code>100 × 100</code> 크기 이미지 행렬(원소 10,000개)을 SVD로 랭크 <code>k = 5</code>로 근사 저장할 때, <code>σᵢ</code>(5개)와 <code>uᵢ</code>(100×5), <code>vᵢ</code>(100×5)를 저장하는 데 필요한 총 숫자 개수는?",
    "choices": [
      "500개",
      "1,005개",
      "2,500개",
      "5,000개"
    ],
    "answer": 1,
    "okMsg": "k(1 + m + n) = 5 × (1 + 100 + 100) = 1,005개! 원본 10,000개 대비 약 10분의 1로 압축!",
    "explanationHtml": "각 랭크-1 항 <code>σᵢ uᵢ vᵢᵀ</code>는 스칼라 1개 + <code>m</code>차원 벡터 + <code>n</code>차원 벡터로 저장됩니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "행렬 <code>A</code>의 특잇값이 <code>σ₁ = 10, σ₂ = 4, σ₃ = 1.5, σ₄ = 0.2</code>일 때, 랭크 <code>k = 2</code> 최적 근사 <code>Â₂</code>의 스펙트럼 노름 오차 <code>‖A - Â₂‖₂</code>와 프로베니우스 노름 제곱 오차 <code>‖A - Â₂‖<sub>F</sub>²</code>는 각각?",
    "choices": [
      "스펙트럼 오차 1.5 / 프로베니우스 제곱 오차 2.29",
      "스펙트럼 오차 0.2 / 프로베니우스 제곱 오차 1.7",
      "스펙트럼 오차 1.7 / 프로베니우스 제곱 오차 2.29",
      "스펙트럼 오차 4 / 프로베니우스 제곱 오차 16"
    ],
    "answer": 0,
    "okMsg": "버린 특잇값 중 최대 σ₃ = 1.5가 스펙트럼 오차, 버린 특잇값 제곱합 1.5² + 0.2² = 2.25 + 0.04 = 2.29가 프로베니우스 제곱 오차!",
    "explanationHtml": "에카르트-영 정리에 의해 <code>‖A - Â<sub>k</sub>‖₂ = σ<sub>k+1</sub> = 1.5</code>이고 <code>‖A - Â<sub>k</sub>‖<sub>F</sub>² = ∑<sub>i&gt;k</sub> σᵢ² = 2.29</code>입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "SVD <code>A = U Σ Vᵀ</code>를 이용해 구하는 무어-펜로즈 유사역행렬 <code>A⁺ = V Σ⁺ Uᵀ</code>에서 <code>Σ⁺</code>를 만드는 올바른 규칙은?",
    "choices": [
      "Σ의 모든 대각 원소를 0을 포함해 예외 없이 역수 1/σᵢ 형태로 일괄 치환한다",
      "Σ를 전치한 뒤 0이 아닌 σᵢ만 1/σᵢ로 바꾸고 0은 그대로 둔다",
      "Σ의 부호를 반대로 뒤집어 -Σ로 만든 뒤 원래 행렬과 곱한다",
      "Σ의 각 특잇값에 양의 제곱근 √σᵢ를 취해 크기를 정규화한다"
    ],
    "answer": 1,
    "okMsg": "Σ를 전치(n × m)하고 0이 아닌 특잇값 σᵢ만 1/σᵢ로 뒤집으며, 0은 0으로 유지합니다!",
    "explanationHtml": "이 유사역행렬 <code>A⁺</code>는 정방행렬이 아니거나 랭크가 부족한 선형시스템에서도 최소제곱 최적해를 제공합니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "입력 <code>n</code>차원, 출력 <code>m</code>차원인 벡터함수 <code>f : ℝⁿ → ℝᵐ</code>의 야코비안 행렬(Jacobian Matrix) <code>J</code>의 크기와 <code>(i, j)</code> 성분은?",
    "choices": [
      "크기 m × n, 성분 ∂fᵢ / ∂xⱼ",
      "크기 n × m, 성분 ∂fᵢ / ∂xⱼ",
      "크기 n × n, 성분 ∂²f / ∂xᵢ∂xⱼ",
      "크기 m × m, 성분 fᵢ · xⱼ"
    ],
    "answer": 0,
    "okMsg": "각 행이 출력 fᵢ의 그래디언트이므로 크기는 m × n, 성분은 ∂fᵢ/∂xⱼ!",
    "explanationHtml": "출력 <code>m</code>개가 행, 입력 <code>n</code>개가 열을 이룹니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "상수 행렬 <code>A</code>와 벡터 <code>x</code>에 대해 <code>∂(A·x) / ∂x</code>의 행렬 미분 결과는?",
    "choices": [
      "Aᵀ",
      "A",
      "2A",
      "xᵀ A"
    ],
    "answer": 1,
    "okMsg": "선형함수 A·x의 야코비안 행렬은 상수 행렬 A 그 자체입니다!",
    "explanationHtml": "<code>(Ax)ᵢ = ∑ Aᵢⱼ xⱼ</code>를 <code>xⱼ</code>로 미분하면 <code>Aᵢⱼ</code>이므로 야코비안은 정확히 <code>A</code>입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "대칭행렬 <code>A</code>(<code>A = Aᵀ</code>)에 대한 이차형식 <code>f(x) = xᵀ A x</code>를 벡터 <code>x</code>로 미분한 그래디언트(행벡터) <code>∂(xᵀAx)/∂x</code>는?",
    "choices": [
      "xᵀ A",
      "2 xᵀ A",
      "A² x",
      "tr(A)"
    ],
    "answer": 1,
    "okMsg": "일반식 xᵀ(A + Aᵀ)에서 A = Aᵀ이므로 2 xᵀ A!",
    "explanationHtml": "스칼라 함수 <code>ax²</code>의 미분이 <code>2ax</code>인 것의 완벽한 벡터 일반화입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "합성 벡터함수 <code>h(x) = f(g(x))</code>의 야코비안 행렬을 구하는 <strong>다변수 연쇄법칙</strong> 공식은?",
    "choices": [
      "J_h(x) = J_f(g(x)) + J_g(x)",
      "J_h(x) = J_f(g(x)) · J_g(x)",
      "J_h(x) = J_g(x) · J_f(x)",
      "J_h(x) = det(J_f) · det(J_g)"
    ],
    "answer": 1,
    "okMsg": "다변수 연쇄법칙은 바깥쪽 야코비안과 안쪽 야코비안의 행렬 곱 J_f(g(x)) · J_g(x)!",
    "explanationHtml": "행렬 곱셈 안에 모든 중간 변수 경로를 합산하는 다변수 연쇄법칙이 자동으로 포함됩니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "정방 야코비안 행렬 <code>J</code>의 행렬식 절댓값 <code>|det(J)|</code>가 기하학적으로 의미하는 것은?",
    "choices": [
      "주어진 다변수 벡터 함수가 구간 내에서 도달하는 전역 최댓값",
      "비선형 변환이 해당 점 근방의 넓이·부피를 바꾸는 국소 배율",
      "입력 공간과 출력 공간이 공유하는 기저벡터의 선형독립 차원 수",
      "해당 지점에서 목적 함수가 가장 가파르게 증가하는 그래디언트 길이"
    ],
    "answer": 1,
    "okMsg": "비선형 함수를 국소적으로 선형변환 J로 근사했을 때의 부피 배율이 |det(J)|입니다!",
    "explanationHtml": "극좌표 적분의 <code>r</code>이나 확률변수 변수변환 공식에서 <code>|det(J)|</code>가 등장하는 이유입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "벡터함수 <code>f(x₁, x₂) = (x₁²x₂ + 3x₂, 2x₁ - x₂²)ᵀ</code>의 점 <code>(1, 2)</code>에서의 야코비안 행렬 <code>J(1, 2)</code>는?",
    "choices": [
      "[[4, 4], [2, -4]]",
      "[[4, 2], [4, -4]]",
      "[[2, 4], [2, -2]]",
      "[[4, 3], [2, -4]]"
    ],
    "answer": 0,
    "okMsg": "J = [[2x₁x₂, x₁²+3], [2, -2x₂]]에 (1, 2) 대입 → [[4, 4], [2, -4]]!",
    "explanationHtml": "<code>∂f₁/∂x₁ = 4, ∂f₁/∂x₂ = 4, ∂f₂/∂x₁ = 2, ∂f₂/∂x₂ = -4</code>입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "<code>f(x, y) = x·y</code>이고 <code>x(t) = 2t</code>, <code>y(t) = t²</code>일 때, 다변수 연쇄법칙으로 구한 <code>t = 2</code>에서의 <code>df/dt</code>는?",
    "choices": [
      "12",
      "16",
      "24",
      "32"
    ],
    "answer": 2,
    "okMsg": "∇f = [y, x] = [4, 4], dx/dt = 2, dy/dt = 4 → 4(2) + 4(4) = 24!",
    "explanationHtml": "직접 대입해 검산해도 <code>f(t) = 2t³</code> → <code>f'(t) = 6t²</code> → <code>f'(2) = 24</code>로 일치합니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "극좌표 변환 <code>x = r cos θ</code>, <code>y = r sin θ</code>의 야코비안 행렬식 <code>det(∂(x, y)/∂(r, θ))</code>는?",
    "choices": [
      "1",
      "r",
      "r²",
      "cos θ · sin θ"
    ],
    "answer": 1,
    "okMsg": "J = [[cos θ, -r sin θ], [sin θ, r cos θ]] → det(J) = r(cos²θ + sin²θ) = r!",
    "explanationHtml": "이중적분에서 <code>dx dy = r dr dθ</code>에 <code>r</code>이 붙는 수학적 출처가 바로 이 야코비안 행렬식입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "비대칭 행렬 <code>A = [[1, 3], [1, 2]]</code>에 대해 이차형식 <code>f(x) = xᵀ A x</code>의 점 <code>x = (1, 1)ᵀ</code>에서의 그래디언트 <code>∂f/∂x = xᵀ(A + Aᵀ)</code>는?",
    "choices": [
      "[6, 8]",
      "[4, 6]",
      "[3, 5]",
      "[5, 7]"
    ],
    "answer": 0,
    "okMsg": "A + Aᵀ = [[2, 4], [4, 4]] → [1, 1]·[[2, 4], [4, 4]] = [6, 8]!",
    "explanationHtml": "전개 검산: <code>f(x₁, x₂) = x₁² + 4x₁x₂ + 2x₂²</code> → <code>[2x₁ + 4x₂, 4x₁ + 4x₂]</code>에 <code>(1, 1)</code> 대입 시 <code>[6, 8]</code>입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "최소제곱 손실함수 <code>L(θ) = ‖y - Xθ‖₂² = (y - Xθ)ᵀ(y - Xθ)</code>를 파라미터 벡터 <code>θ</code>로 미분한 그래디언트 <code>∂L/∂θ</code>로 올바른 것은?",
    "choices": [
      "-2 (y - Xθ)ᵀ X",
      "2 (y - Xθ)ᵀ X",
      "-Xᵀ y",
      "2 θᵀ Xᵀ X"
    ],
    "answer": 0,
    "okMsg": "u = y - Xθ라 두면 ∂(uᵀu)/∂u = 2uᵀ, ∂u/∂θ = -X → 연쇄법칙으로 -2(y - Xθ)ᵀ X!",
    "explanationHtml": "이 식을 <code>0</code>으로 놓으면 선형회귀의 정규방정식 <code>Xᵀ X θ = Xᵀ y</code>가 단번에 유도됩니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "스칼라 함수 <code>f(x₁, …, xₙ)</code>의 모든 2차 편미분을 모아 만든 <code>n × n</code> 행렬 <code>H<sub>ij</sub> = ∂²f / (∂xᵢ ∂xⱼ)</code>의 이름은?",
    "choices": [
      "야코비안 행렬(Jacobian)",
      "헤시안 행렬(Hessian)",
      "직교행렬(Orthogonal)",
      "단위행렬(Identity)"
    ],
    "answer": 1,
    "okMsg": "2차 편미분 행렬은 곡률을 나타내는 헤시안 행렬(Hessian Matrix)입니다!",
    "explanationHtml": "연속인 2계 편도함수에서 슈바르츠 정리에 의해 헤시안 행렬은 항상 대칭행렬(<code>H = Hᵀ</code>)입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "기울기 <code>∇f(x₀) = 0</code>인 임계점에서 헤시안 행렬 <code>H(x₀)</code>의 고윳값이 <strong>양수와 음수가 섞여 있을 때</strong>, 점 <code>x₀</code>의 기하학적 형태는?",
    "choices": [
      "극솟값(Local Minimum)",
      "극댓값(Local Maximum)",
      "안장점(Saddle Point)",
      "평평한 평면"
    ],
    "answer": 2,
    "okMsg": "한 방향으로는 위로 휘고 다른 방향으로는 아래로 휘는 말안장 모양의 안장점(Saddle Point)입니다!",
    "explanationHtml": "모든 고윳값이 양수면 극솟값, 모두 음수면 극댓값, 섞여 있으면 안장점입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "입력 변수가 수백만 개이고 출력 손실이 스칼라 1개인 신경망 학습에서 가장 압도적으로 빠른 자동미분 모드는?",
    "choices": [
      "정방향 자동미분(Forward-Mode AutoDiff)",
      "역방향 자동미분(Reverse-Mode AutoDiff / 역전파)",
      "중심 유한 차분 기반 수치 미분(Finite Diff)",
      "수식 트리를 전개하는 기호 미분(Symbolic Diff)"
    ],
    "answer": 1,
    "okMsg": "출력 차원(1) ≪ 입력 차원(수백만)일 때는 역방향 자동미분이 단 1회 패스로 모든 기울기를 구합니다!",
    "explanationHtml": "정방향은 입력 차원만큼, 역방향은 출력 차원만큼 패스가 필요합니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "다변수 함수 <code>f(x)</code>의 점 <code>x₀</code> 근방 <strong>2차 테일러 근사식</strong>으로 올바른 것은? (단, <code>δ = x - x₀</code>)",
    "choices": [
      "f(x₀) + ∇f(x₀)·δ + (1/2) δᵀ H(x₀) δ",
      "f(x₀) + ∇f(x₀)·δ + δᵀ H(x₀) δ",
      "f(x₀) + H(x₀)·δ + (1/2) ∇f(x₀)",
      "f(x₀) + ∇f(x₀)·δ + (1/2) ‖δ‖₂"
    ],
    "answer": 0,
    "okMsg": "1차 항 ∇f(x₀)·δ에 2차 곡률 보정항 (1/2) δᵀ H(x₀) δ를 더합니다!",
    "explanationHtml": "1변수 테일러 공식 <code>f(x₀) + f'(x₀)δ + (1/2)f''(x₀)δ²</code>의 완벽한 다변수 일반화입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "자동미분(AutoDiff)이 수치 미분 및 기호 미분과 비교해 갖는 핵심 장점은?",
    "choices": [
      "근사 오차 없이 정확한 미분값을 구하며 식 폭발도 피한다",
      "불연속점이 있어 미분 불가능한 함수에서도 정확한 도함수를 산출한다",
      "연산 그래프의 중간값을 저장하지 않아 메모리를 추가로 쓰지 않는다",
      "아주 작은 간격 h를 이용해 유한 차분 근사값을 빠르게 반복 계산한다"
    ],
    "answer": 0,
    "okMsg": "계산 그래프에서 중간 수치를 재사용하며 정확한 연쇄법칙을 수행해 수치 오차와 식 폭발을 모두 해결합니다!",
    "explanationHtml": "현대 딥러닝 프레임워크(PyTorch, JAX 등)의 핵심 엔진이 바로 역방향 자동미분입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "이변수함수 <code>f(x, y) = x² + 3xy + 2y²</code>의 헤시안 행렬 <code>H</code>와 행렬식 <code>det(H)</code>는?",
    "choices": [
      "H = [[2, 3], [3, 4]], det(H) = -1",
      "H = [[2, 3], [3, 2]], det(H) = -5",
      "H = [[1, 3], [3, 2]], det(H) = -7",
      "H = [[2, 6], [6, 4]], det(H) = -28"
    ],
    "answer": 0,
    "okMsg": "f_xx = 2, f_xy = 3, f_yy = 4 → H = [[2, 3], [3, 4]], det(H) = 8 - 9 = -1!",
    "explanationHtml": "<code>det(H) = -1 &lt; 0</code>이므로 두 고윳값의 부호가 반대이며 원점 <code>(0, 0)</code>은 안장점입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "<code>f(x, y) = 2x² - 2xy + y²</code>의 원점 <code>(0, 0)</code>은 <code>∇f = (0, 0)</code>인 임계점이다. 헤시안 판정법에 따른 원점의 성격은?",
    "choices": [
      "극솟값 (H가 양의 정부호)",
      "극댓값 (H가 음의 정부호)",
      "안장점 (H가 부정부호)",
      "판정 불가"
    ],
    "answer": 0,
    "okMsg": "H = [[4, -2], [-2, 2]] → h₁₁ = 4 > 0, det(H) = 8 - 4 = 4 > 0 → 양의 정부호(극솟값)!",
    "explanationHtml": "직접 묶어 봐도 <code>f(x, y) = x² + (x - y)² ≥ 0</code>이므로 원점에서 최솟값 <code>0</code>을 갖습니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "계산 그래프 <code>c = a · b</code>, <code>d = c + 2</code>, <code>L = d²</code>에서 <code>a = 3, b = 2</code>일 때, 역방향 자동미분으로 구한 <code>∂L/∂a</code>는?",
    "choices": [
      "16",
      "24",
      "32",
      "48"
    ],
    "answer": 2,
    "okMsg": "순전파: c=6, d=8, L=64. 역전파: ∂L/∂d=16 → ∂L/∂c=16 → ∂L/∂a = 16·b = 32!",
    "explanationHtml": "<code>∂L/∂a = (∂L/∂d)(∂d/∂c)(∂c/∂a) = (2d)(1)(b) = 16 × 1 × 2 = 32</code>입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "함수 <code>f(x, y) = e<sup>x</sup> + y²</code>의 점 <code>(0, 1)</code>에서의 2차 테일러 근사식을 이용해 <code>(0.1, 1.1)</code>(즉 <code>δ = (0.1, 0.1)ᵀ</code>)에서의 근사값을 구하면?",
    "choices": [
      "2.20",
      "2.315",
      "2.35",
      "2.415"
    ],
    "answer": 1,
    "okMsg": "f(0,1)=2, ∇f=(1, 2), H=[[1, 0], [0, 2]] → 2 + (0.1+0.2) + 0.5(0.01 + 0.02) = 2.315!",
    "explanationHtml": "<code>f(0, 1) = 2</code>, 1차항 <code>1(0.1) + 2(0.1) = 0.3</code>, 2차항 <code>(1/2)(1·0.01 + 2·0.01) = 0.015</code> → 합계 <code>2.315</code>입니다. (실제값 <code>e^0.1 + 1.21 ≈ 2.31517</code>)"
  },
  {
    "source": "EP.12 상",
    "stemHtml": "뉴턴 방법(Newton's Method) 최적화에서 2차 테일러 근사 <code>f(x₀) + ∇f·δ + (1/2) δᵀ H δ</code>를 최소화하는 최적 이동 벡터 <code>δ*</code>는?",
    "choices": [
      "δ* = -∇f(x₀)",
      "δ* = -H(x₀)⁻¹ ∇f(x₀)",
      "δ* = H(x₀) ∇f(x₀)",
      "δ* = -(1/2) ∇f(x₀)"
    ],
    "answer": 1,
    "okMsg": "근사식을 δ로 미분해 ∇f + H·δ = 0을 풀면 δ* = -H⁻¹ ∇f!",
    "explanationHtml": "1차 경사하강법이 <code>-η∇f</code>로 이동하는 반면, 2차 뉴턴 방법은 곡률 <code>H⁻¹</code>까지 반영해 훨씬 빠르게 수렴합니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "연속 확률변수 <code>X</code>의 확률밀도함수(PDF) <code>p(x)</code>에 대한 설명으로 <strong>옳은</strong> 것은?",
    "choices": [
      "밀도함수 p(x)의 값은 어떤 구간에서든 0과 1 사이를 넘을 수 없다",
      "한 점의 확률 P(X = a)는 0이며 구간 확률은 ∫_a^b p(x) dx로 구한다",
      "연속 분포의 기울기에 따라 특정 구간에서는 p(x)가 음수 값을 가질 수 있다",
      "실수 전체 구간에 대해 확률밀도함수를 적분한 ∫ p(x) dx 값은 무한대로 발산한다"
    ],
    "answer": 1,
    "okMsg": "연속 분포에서 점 하나의 확률은 0이고, PDF는 밀도이므로 1보다 클 수 있으며 전체 적분이 1입니다!",
    "explanationHtml": "예를 들어 <code>[0, 0.5]</code> 균등분포의 PDF 높이는 <code>2</code>(<code>&gt; 1</code>)이지만 넓이는 <code>0.5 × 2 = 1</code>입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "확률론의 두 기본 법칙 중, 결합확률 <code>p(x, y)</code>에서 변수 <code>y</code>를 모두 더하거나 적분해 <code>p(x)</code>를 얻는 법칙은?",
    "choices": [
      "합의 법칙(Sum Rule / 주변화)",
      "곱의 법칙(Product Rule)",
      "연쇄법칙(Chain Rule)",
      "큰 수의 법칙(LLN)"
    ],
    "answer": 0,
    "okMsg": "p(x) = ∑_y p(x, y)처럼 원치 않는 변수를 합산·적분해 소거하는 것이 합의 법칙(주변화)입니다!",
    "explanationHtml": "결과로 얻어지는 <code>p(x)</code>를 주변확률(Marginal Probability)이라 부릅니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "결합확률 <code>p(x, y)</code>를 조건부확률과 주변확률의 곱으로 표현하는 <strong>곱의 법칙(Product Rule)</strong>으로 올바른 것은?",
    "choices": [
      "p(x, y) = p(x) + p(y)",
      "p(x, y) = p(y | x) · p(x)",
      "p(x, y) = p(y | x) / p(x)",
      "p(x, y) = p(x | y) + p(y | x)"
    ],
    "answer": 1,
    "okMsg": "p(x, y) = p(y | x)·p(x) = p(x | y)·p(y)가 곱의 법칙입니다!",
    "explanationHtml": "양변을 <code>p(x)</code>로 나누면 조건부확률 정의 <code>p(y | x) = p(x, y) / p(x)</code>가 됩니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "연속 확률변수의 누적분포함수(CDF) <code>F(x) = P(X ≤ x)</code>와 확률밀도함수(PDF) <code>p(x)</code>의 미적분 관계는?",
    "choices": [
      "F'(x) = p(x)",
      "p'(x) = F(x)",
      "F(x) = 1 / p(x)",
      "F(x) + p(x) = 1"
    ],
    "answer": 0,
    "okMsg": "F(x) = ∫_{-∞}^x p(t) dt이므로 F(x)를 미분하면 p(x)가 됩니다!",
    "explanationHtml": "구간 확률은 <code>P(a ≤ X ≤ b) = F(b) - F(a)</code>로 간편하게 계산할 수 있습니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "확률공간 <code>(Ω, A, P)</code>에서 일어날 수 있는 모든 가능한 결과의 전체 집합 <code>Ω</code>를 무엇이라 부르는가?",
    "choices": [
      "표본공간(Sample Space)",
      "영공간(Null Space)",
      "기저공간(Basis Space)",
      "특징공간(Feature Space)"
    ],
    "answer": 0,
    "okMsg": "전체 결과 집합 Ω를 표본공간(Sample Space)이라 하며 P(Ω) = 1입니다!",
    "explanationHtml": "표본공간의 부분집합(사건)에 확률을 대응시킨 구조가 확률공간입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "결합확률 표에서 <code>P(함대, 이상) = 0.15</code>, <code>P(함대, 정상) = 0.05</code>, <code>P(빈하늘, 이상) = 0.20</code>, <code>P(빈하늘, 정상) = 0.60</code>일 때, <code>P(함대 | 이상)</code>은?",
    "choices": [
      "0.15",
      "3/7 (약 42.9%)",
      "0.35",
      "0.75"
    ],
    "answer": 1,
    "okMsg": "P(이상) = 0.15 + 0.20 = 0.35 → P(함대 | 이상) = 0.15 / 0.35 = 3/7!",
    "explanationHtml": "합의 법칙으로 주변확률 <code>0.35</code>를 구한 뒤 곱의 법칙으로 나누어 조건부확률을 얻습니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "구간 <code>[0, 2]</code>에서 확률밀도함수가 <code>p(x) = c · x</code> (그 외 구간은 0)일 때, 유효한 PDF가 되기 위한 상수 <code>c</code>의 값은?",
    "choices": [
      "1/4",
      "1/2",
      "1",
      "2"
    ],
    "answer": 1,
    "okMsg": "∫₀² c·x dx = c·[x²/2]₀² = 2c = 1 → c = 1/2!",
    "explanationHtml": "전체 구간 적분이 <code>1</code>이어야 하므로 <code>2c = 1</code>, 즉 <code>c = 1/2</code>입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "연속 확률변수 <code>X</code>가 구간 <code>[0, 0.25]</code>에서 균등분포를 따를 때, 이 구간 안에서 PDF 값 <code>p(x)</code>는?",
    "choices": [
      "0.25",
      "0.5",
      "1",
      "4"
    ],
    "answer": 3,
    "okMsg": "밑변 0.25 × 높이 p(x) = 1 → p(x) = 4 (PDF는 1보다 클 수 있음)!",
    "explanationHtml": "확률밀도는 단위 길이당 확률이므로 구간이 좁으면 밀도 값이 <code>1</code>을 넘을 수 있습니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "앞선 문제의 PDF <code>p(x) = (1/2)x</code> (<code>0 ≤ x ≤ 2</code>)에 대해 확률 <code>P(1 ≤ X ≤ 2)</code>의 값은?",
    "choices": [
      "1/4",
      "1/2",
      "3/4",
      "7/8"
    ],
    "answer": 2,
    "okMsg": "∫₁² (1/2)x dx = [x²/4]₁² = 1 - 1/4 = 3/4!",
    "explanationHtml": "CDF <code>F(x) = x²/4</code>이므로 <code>F(2) - F(1) = 1 - 1/4 = 3/4</code>입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "두 이산 확률변수 <code>X, Y</code>가 서로 <strong>통계적으로 독립(Independent)</strong>일 때, 곱의 법칙 <code>p(x, y) = p(y | x)p(x)</code>가 단순화되는 조건으로 항상 옳은 것은?",
    "choices": [
      "p(x, y) = p(x) + p(y) (주변확률의 단순 합)",
      "p(x, y) = p(x) · p(y) (즉 p(y | x) = p(y))",
      "p(x, y) = 0 (두 사건이 서로 배반이라 동시 발생 불가)",
      "p(y | x) = 1 (x가 관측되면 y가 확정적으로 발생)"
    ],
    "answer": 1,
    "okMsg": "독립이면 x를 알아도 y의 분포가 변하지 않아 p(y | x) = p(y), 따라서 p(x, y) = p(x)·p(y)!",
    "explanationHtml": "독립성 조건 <code>p(x, y) = p(x)p(y)</code>은 모든 <code>x, y</code> 조합에 대해 성립해야 합니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "베이즈 정리 <code>p(x | y) = [p(y | x) · p(x)] / p(y)</code>에서 각 항의 명칭이 바르게 짝지어진 것은?",
    "choices": [
      "p(x): 사전확률, p(y|x): 우도, p(x|y): 사후확률",
      "p(x): 사후확률, p(y|x): 증거, p(x|y): 사전확률",
      "p(x): 우도, p(y|x): 사전확률, p(y): 사후확률",
      "p(x): 분산, p(y|x): 공분산, p(x|y): 기댓값"
    ],
    "answer": 0,
    "okMsg": "사전확률 p(x) × 우도 p(y|x) ÷ 증거 p(y) = 사후확률 p(x|y)!",
    "explanationHtml": "관측 데이터 <code>y</code>가 들어올 때마다 사후확률 <code>p(x | y)</code>로 가설 <code>x</code>의 확률을 갱신합니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "기댓값의 선형성 <code>E[aX + bY + c]</code>에 대한 설명으로 항상 옳은 것은?",
    "choices": [
      "확률변수 X와 Y가 서로 통계적으로 독립일 때만 aE[X] + bE[Y] + c가 성립한다",
      "X와 Y의 독립 여부와 무관하게 aE[X] + bE[Y] + c와 같다",
      "분산과 마찬가지로 계수가 제곱되어 a²E[X] + b²E[Y] + c와 같다",
      "상수항 c는 평균 이동에 영향을 주지 않으므로 aE[X] + bE[Y]와 같다"
    ],
    "answer": 1,
    "okMsg": "기댓값의 선형성은 X, Y가 독립이 아니어도 언제나 예외 없이 성립합니다!",
    "explanationHtml": "반면 분산은 <code>Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y)</code>이므로 독립일 때만 공분산 항이 사라집니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "확률변수 <code>X</code>의 분산이 <code>Var(X) = 5</code>일 때, <code>Var(3X - 7)</code>의 값은?",
    "choices": [
      "8",
      "15",
      "38",
      "45"
    ],
    "answer": 3,
    "okMsg": "Var(aX + b) = a²·Var(X) = 3² × 5 = 45! (-7 평행이동은 퍼짐을 안 바꿈)",
    "explanationHtml": "상수 평행이동 <code>-7</code>은 분산에 영향을 주지 않고, 배율 <code>3</code>은 제곱인 <code>9</code>배로 반영됩니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "다차원 확률벡터 <code>x</code>의 <strong>공분산 행렬(Covariance Matrix)</strong> <code>Σ</code>가 항상 만족하는 행렬 성질은?",
    "choices": [
      "대칭이며 양의 준정부호(PSD)인 행렬이다",
      "서로 다른 변수 간 공분산이 0인 대각행렬 형태이다",
      "주대각 원소가 음수가 되어 행렬식이 음수 값을 갖는다",
      "전치하면 부호가 반대로 바뀌는 반대칭 행렬(Σ = -Σᵀ)이다"
    ],
    "answer": 0,
    "okMsg": "Cov(Xᵢ, Xⱼ) = Cov(Xⱼ, Xᵢ)이므로 대칭이고, 임의 방향의 분산 aᵀΣa ≥ 0이므로 양의 준정부호입니다!",
    "explanationHtml": "대각 원소 <code>Σᵢᵢ</code>는 각 변수의 분산 <code>Var(Xᵢ) ≥ 0</code>입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "두 확률변수 <code>X, Y</code>의 독립성(Independence)과 공분산 <code>Cov(X, Y) = 0</code>의 관계로 올바른 것은?",
    "choices": [
      "독립이면 Cov(X, Y) = 0이지만, 그 역은 성립하지 않을 수 있다",
      "공분산 Cov(X, Y) = 0이면 두 확률변수는 예외 없이 서로 독립이다",
      "두 확률변수가 서로 독립이면 상관계수와 공분산 모두 1이 된다",
      "독립성과 공분산은 정의가 달라 수학적으로 아무런 관련이 없다"
    ],
    "answer": 0,
    "okMsg": "공분산은 선형 상관만 측정하므로 Y = X² 같은 비선형 종속에서도 Cov = 0이 나올 수 있습니다!",
    "explanationHtml": "독립 <code>⇒ Cov = 0</code>은 항상 참이지만 역은 거짓입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "사전확률 <code>P(H) = 0.1</code>, 우도 <code>P(E | H) = 0.9</code>, 오경보율 <code>P(E | ~H) = 0.1</code>일 때, 경보 <code>E</code>가 울렸을 때의 사후확률 <code>P(H | E)</code>는?",
    "choices": [
      "0.10",
      "0.50",
      "0.81",
      "0.90"
    ],
    "answer": 1,
    "okMsg": "P(H|E) = (0.9 × 0.1) / (0.9 × 0.1 + 0.1 × 0.9) = 0.09 / 0.18 = 0.50!",
    "explanationHtml": "기저율(사전확률)이 낮으면 센서 정확도가 90%라도 1회 경보의 사후확률은 50%에 불과합니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "<code>E[X] = 3</code>이고 <code>E[X²] = 13</code>일 때, 확률변수 <code>X</code>의 분산 <code>Var(X)</code>와 표준편차 <code>σ</code>는 각각?",
    "choices": [
      "Var(X) = 4, σ = 2",
      "Var(X) = 10, σ = √10",
      "Var(X) = 16, σ = 4",
      "Var(X) = 9, σ = 3"
    ],
    "answer": 0,
    "okMsg": "Var(X) = E[X²] - (E[X])² = 13 - 9 = 4 → 표준편차 σ = √4 = 2!",
    "explanationHtml": "분산 계산 공식 <code>Var(X) = E[X²] - (E[X])²</code>를 적용하면 즉시 얻어집니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "<code>Var(X) = 4</code>, <code>Var(Y) = 9</code>, <code>Cov(X, Y) = -2</code>일 때, <code>Var(X + Y)</code>의 값은?",
    "choices": [
      "9",
      "11",
      "13",
      "17"
    ],
    "answer": 0,
    "okMsg": "Var(X + Y) = Var(X) + Var(Y) + 2·Cov(X, Y) = 4 + 9 + 2(-2) = 9!",
    "explanationHtml": "두 변수가 음의 상관관계를 가지면 합쳤을 때 서로 상쇄되어 분산이 줄어듭니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "확률변수 <code>X</code>가 <code>-1, 0, 1</code>을 각각 확률 <code>1/3</code>씩 갖고 <code>Y = X²</code>로 정의될 때, 공분산 <code>Cov(X, Y)</code>는?",
    "choices": [
      "-1/3",
      "0",
      "1/3",
      "2/3"
    ],
    "answer": 1,
    "okMsg": "E[X] = 0, XY = X³이므로 E[XY] = (-1 + 0 + 1)/3 = 0 → Cov(X, Y) = 0 - 0 = 0!",
    "explanationHtml": "<code>Y = X²</code>는 <code>X</code>에 완전히 결정되는 종속 변수이지만, 대칭적인 비선형 관계이므로 선형 공분산은 <code>0</code>이 됩니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "평균이 <code>μ</code>이고 공분산 행렬이 <code>Σ</code>인 확률벡터 <code>x</code>에 아핀변환 <code>y = A·x + b</code>를 적용했을 때, 새 확률벡터 <code>y</code>의 평균과 공분산 행렬은?",
    "choices": [
      "평균 Aμ + b, 공분산 A Σ Aᵀ",
      "평균 Aμ + b, 공분산 A Σ",
      "평균 Aμ, 공분산 A² Σ",
      "평균 Aμ + b, 공분산 Σ + b"
    ],
    "answer": 0,
    "okMsg": "E[Ax + b] = Aμ + b, Cov(Ax + b) = E[A(x-μ)(x-μ)ᵀAᵀ] = A Σ Aᵀ!",
    "explanationHtml": "선형변환 <code>A</code>는 공분산 행렬의 양쪽에 <code>A</code>와 <code>Aᵀ</code>로 곱해지며 평행이동 <code>b</code>는 공분산을 바꾸지 않습니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>D</code>차원 다변량 가우시안 분포 <code>N(x | μ, Σ)</code>를 완전히 결정하는 두 매개변수는?",
    "choices": [
      "최댓값과 최솟값",
      "평균 벡터 μ와 공분산 행렬 Σ",
      "고윳값과 행렬식",
      "기울기와 절편"
    ],
    "answer": 1,
    "okMsg": "다변량 가우시안 분포는 D차원 평균 벡터 μ와 D×D 대칭 양의 정부호 공분산 행렬 Σ만으로 완벽히 결정됩니다!",
    "explanationHtml": "공분산 행렬 <code>Σ</code>가 대각행렬이면 변수들이 서로 비상관이며 축에 평행한 타원 등고선을 그립니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "다변량 가우시안 밀도함수의 지수부에 등장하는 <code>√((x - μ)ᵀ Σ⁻¹ (x - μ))</code>의 명칭과 역할은?",
    "choices": [
      "맨해튼 거리 / 좌표축을 따라 이동하는 격자 거리 측정",
      "마할라노비스 거리 / 공분산을 보정한 표준화 거리 측정",
      "해밍 거리 / 두 이진 벡터의 서로 다른 비트 개수 측정",
      "코사인 거리 / 두 벡터가 이루는 사잇각의 유사도 측정"
    ],
    "answer": 1,
    "okMsg": "마할라노비스 거리는 분산 크기와 변수 간 상관관계를 Σ⁻¹로 보정한 진짜 거리입니다!",
    "explanationHtml": "<code>Σ = I</code>이면 마할라노비스 거리는 일반적인 유클리드 거리 <code>‖x - μ‖₂</code>와 같아집니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "결합 가우시안 분포 <code>p(x, y)</code>에서 평균이 <code>[μ<sub>x</sub>; μ<sub>y</sub>]</code>, 공분산이 <code>[[Σ<sub>xx</sub>, Σ<sub>xy</sub>], [Σ<sub>yx</sub>, Σ<sub>yy</sub>]]</code>일 때, <code>x</code>만의 <strong>주변분포 <code>p(x)</code></strong>는?",
    "choices": [
      "N(x | μ_x, Σ_xx)",
      "N(x | μ_x + μ_y, Σ_xx + Σ_yy)",
      "N(x | μ_x, Σ_xy)",
      "균등분포가 된다"
    ],
    "answer": 0,
    "okMsg": "결합 가우시안의 주변분포는 복잡한 적분 없이 그냥 x에 해당하는 평균·공분산 블록만 떼어 내면 됩니다!",
    "explanationHtml": "가우시안 분포가 주변화(Marginalization)에 대해 닫혀 있는 대표적 성질입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "결합 가우시안 분포 <code>p(x, y)</code>에서 <code>y</code>를 관측했을 때의 조건부 공분산 <code>Σ<sub>x|y</sub> = Σ<sub>xx</sub> - Σ<sub>xy</sub>Σ<sub>yy</sub>⁻¹Σ<sub>yx</sub></code>가 뜻하는 직관은?",
    "choices": [
      "y를 관측하면 x의 불확실성(분산)이 더 커진다",
      "y를 관측하면 x의 불확실성(분산)이 줄거나 유지된다",
      "y의 관측값 크기가 커질수록 x의 분산도 무한히 커진다",
      "y를 관측하면 x의 조건부 공분산은 0으로 확정된다"
    ],
    "answer": 1,
    "okMsg": "원래 분산 Σ_xx에서 양의 준정부호 항을 빼므로 정보를 얻을수록 불확실성이 줄어듭니다!",
    "explanationHtml": "흥미롭게도 조건부 공분산 <code>Σ<sub>x|y</sub></code>는 실제 관측값 <code>y</code>의 수치 자체에는 의존하지 않습니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "2차원 다변량 가우시안 분포의 공분산 행렬이 <code>Σ = σ² I</code>(등방성 가우시안)일 때, 확률 밀도가 같은 등고선의 기하학적 모양은?",
    "choices": [
      "기울어진 길쭉한 타원",
      "완벽한 원",
      "마름모",
      "직선"
    ],
    "answer": 1,
    "okMsg": "모든 방향의 분산이 σ²로 같고 공분산이 0이므로 등고선은 완벽한 원이 됩니다!",
    "explanationHtml": "비대각 성분이 0이 아니면 상관관계가 생겨 타원이 기울어집니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>X ~ N(2, 4)</code>와 <code>Y ~ N(5, 9)</code>가 서로 <strong>독립</strong>인 정규분포일 때, 합 <code>Z = X + Y</code>가 따르는 분포 <code>N(μ, σ²)</code>는?",
    "choices": [
      "N(7, 13)",
      "N(7, 5)",
      "N(10, 36)",
      "N(7, 25)"
    ],
    "answer": 0,
    "okMsg": "독립 가우시안의 합도 가우시안! 평균은 2 + 5 = 7, 분산은 4 + 9 = 13 → N(7, 13)!",
    "explanationHtml": "표준편차가 아니라 분산끼리 더한다는 점(<code>4 + 9 = 13</code>)에 주의해야 합니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "2차원 등고선에서 <code>μ = (0, 0)</code>, 대각 공분산 <code>Σ = [[4, 0], [0, 9]]</code>일 때, 점 <code>x = (2, 3)</code>의 마할라노비스 거리 제곱 <code>(x - μ)ᵀ Σ⁻¹ (x - μ)</code>는?",
    "choices": [
      "2",
      "5",
      "13",
      "36"
    ],
    "answer": 0,
    "okMsg": "2²/4 + 3²/9 = 1 + 1 = 2!",
    "explanationHtml": "<code>Σ⁻¹ = [[1/4, 0], [0, 1/9]]</code>이므로 <code>2²(1/4) + 3²(1/9) = 1 + 1 = 2</code>입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "결합 가우시안 <code>(X, Y)</code>에서 <code>μ<sub>x</sub> = 10, μ<sub>y</sub> = 20</code>, <code>Σ<sub>xx</sub> = 4, Σ<sub>yy</sub> = 4, Σ<sub>xy</sub> = 2</code>일 때, <code>Y = 24</code>가 관측된 조건부 평균 <code>μ<sub>x|y</sub></code>는?",
    "choices": [
      "10",
      "12",
      "14",
      "16"
    ],
    "answer": 1,
    "okMsg": "μ_{x|y} = 10 + (2/4)·(24 - 20) = 10 + 0.5 × 4 = 12!",
    "explanationHtml": "<code>Y</code>가 평균보다 <code>+4</code> 높게 관측되었고 공분산 비율이 <code>0.5</code>이므로 <code>X</code>의 기댓값이 <code>+2</code> 올라가 <code>12</code>가 됩니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "위 문제(<code>Σ<sub>xx</sub> = 4, Σ<sub>yy</sub> = 4, Σ<sub>xy</sub> = 2</code>)에서 <code>Y</code>를 관측한 뒤 줄어든 <code>X</code>의 조건부 분산 <code>Σ<sub>x|y</sub></code>는?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "okMsg": "Σ_{x|y} = Σ_xx - Σ_xy·Σ_yy⁻¹·Σ_yx = 4 - 2·(1/4)·2 = 4 - 1 = 3!",
    "explanationHtml": "원래 분산 <code>4</code>에서 <code>Y</code> 관측 덕분에 분산이 <code>1</code>만큼 줄어 <code>3</code>이 됩니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "일반적인 2차원 확률변수 <code>X, Y</code>는 <code>Cov(X, Y) = 0</code>이어도 독립이 아닐 수 있다. 하지만 <code>(X, Y)</code>가 <strong>결합 다변량 가우시안 분포</strong>를 따를 때 <code>Cov(X, Y) = 0</code>이면 어떤 일이 벌어지는가?",
    "choices": [
      "일반 분포와 마찬가지로 공분산이 0이어도 여전히 독립이 아닐 수 있다",
      "결합 밀도함수가 p(x)·p(y)로 인수분해되어 X와 Y는 독립이다",
      "두 확률변수의 주변 평균 벡터 μ가 모두 원점 (0, 0)으로 이동한다",
      "상관관계가 사라지면서 각 확률변수의 분산 σ²도 함께 0으로 줄어든다"
    ],
    "answer": 1,
    "okMsg": "결합 가우시안에서는 공분산 Σ_xy = 0이면 Σ가 대각행렬이 되어 지수부가 완벽히 분리되므로 무상관 ⇔ 독립!",
    "explanationHtml": "단, <code>X</code>와 <code>Y</code>가 각각 주변 가우시안인 것만으로는 부족하고 <strong>결합(Joint) 가우시안</strong>일 때만 성립합니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "베이즈 추론에서 <strong>켤레사전분포(Conjugate Prior)</strong>를 사용하는 가장 큰 수학적 이점은?",
    "choices": [
      "사후분포가 사전분포와 같은 분포 가족을 유지해 닫힌 해로 갱신된다",
      "사전분포만으로 추론이 완료되어 관측 데이터를 수집할 필요가 없어진다",
      "모든 사건의 사후확률이 균등하게 0.5로 고정되어 계산이 단순해진다",
      "데이터가 추가되더라도 사후분포의 분산이 0으로 유지되어 오차가 사라진다"
    ],
    "answer": 0,
    "okMsg": "켤레사전분포는 사전분포와 사후분포가 같은 모양을 유지해 단순 대수 연산만으로 베이즈 갱신이 끝납니다!",
    "explanationHtml": "대표적으로 베타-이항, 디리클레-다항, 가우시안-가우시안 짝이 널리 쓰입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "이항분포(또는 베르누이 분포) 우도의 켤레사전분포로 옳은 것은?",
    "choices": [
      "균등분포만 가능하다",
      "베타 분포(Beta Distribution)",
      "포아송 분포",
      "코시 분포"
    ],
    "answer": 1,
    "okMsg": "베타 분포 Beta(α, β)가 이항·베르누이 우도의 켤레사전분포입니다!",
    "explanationHtml": "관측된 성공 횟수 <code>k</code>를 <code>α</code>에, 실패 횟수 <code>n - k</code>를 <code>β</code>에 그대로 더해 <code>Beta(α + k, β + n - k)</code>를 얻습니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "지수족 분포 <code>p(x | θ) = h(x) exp(θᵀ φ(x) - A(θ))</code>에서 모수 <code>θ</code>를 추정하는 데 필요한 데이터의 모든 정보를 압축해 담고 있는 함수 <code>φ(x)</code>를 무엇이라 하는가?",
    "choices": [
      "충분통계량(Sufficient Statistics)",
      "라그랑주 승수",
      "고윳값",
      "손실함수"
    ],
    "answer": 0,
    "okMsg": "φ(x)는 데이터 전체 대신 그 요약값만으로도 모수 θ의 모든 정보를 보존하는 충분통계량입니다!",
    "explanationHtml": "피트먼-쿠프만-다르무아 정리에 의해 지수족은 유한 차원의 충분통계량을 갖는 핵심 분포군입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "확률변수 변환 <code>y = f(x)</code>에서 <code>p<sub>y</sub>(y)</code>를 구할 때 <code>p<sub>x</sub>(f⁻¹(y))</code>에 반드시 곱해야 하는 보정 항은?",
    "choices": [
      "역변환의 야코비안 행렬식 절댓값 |det(∂f⁻¹(y)/∂y)|",
      "f(y)의 제곱",
      "평균 μ",
      "상수 2π"
    ],
    "answer": 0,
    "okMsg": "구간이 늘어나거나 줄어든 비율만큼 밀도 높이를 보정해 전체 적분 1을 지키기 위해 |det(∂f⁻¹(y)/∂y)|를 곱합니다!",
    "explanationHtml": "1차원 단조 변환에서는 <code>|dx/dy| = 1 / |f'(x)|</code>로 간단해집니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "균등 난수 <code>u ~ Uniform(0, 1)</code>로부터 임의의 연속 확률분포(CDF가 <code>F</code>) 표본을 생성하는 역변환 샘플링 공식은?",
    "choices": [
      "x = F(u)",
      "x = F⁻¹(u)",
      "x = F'(u)",
      "x = 1 / F(u)"
    ],
    "answer": 1,
    "okMsg": "균등 난수 u를 목표 분포의 역누적분포함수 F⁻¹(u)에 대입하면 목표 분포의 표본이 생성됩니다!",
    "explanationHtml": "<code>P(F⁻¹(U) ≤ x) = P(U ≤ F(x)) = F(x)</code>이므로 정확히 목표 CDF <code>F</code>를 따릅니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "사전분포가 <code>Beta(α = 2, β = 3)</code>일 때, 동전 던지기 <code>5</code>회 중 앞면 <code>4</code>회, 뒷면 <code>1</code>회가 관측되었다. 베이즈 갱신 후의 사후분포와 사후 평균 <code>E[θ | D]</code>는?",
    "choices": [
      "Beta(6, 4), 평균 0.6",
      "Beta(4, 1), 평균 0.8",
      "Beta(6, 4), 평균 0.4",
      "Beta(5, 5), 평균 0.5"
    ],
    "answer": 0,
    "okMsg": "Beta(2 + 4, 3 + 1) = Beta(6, 4) → 평균 = α / (α + β) = 6 / 10 = 0.6!",
    "explanationHtml": "베타 분포 <code>Beta(α, β)</code>의 기댓값은 <code>α / (α + β)</code>이므로 <code>6 / (6 + 4) = 0.6</code>입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "확률변수 <code>X</code>가 구간 <code>[0, 1]</code>에서 균등분포(<code>p<sub>x</sub>(x) = 1</code>)를 따를 때, 선형 변환 <code>Y = 4X + 2</code>의 확률밀도함수 <code>p<sub>y</sub>(y)</code>의 값과 구간은?",
    "choices": [
      "구간 [2, 6]에서 p_y(y) = 1/4",
      "구간 [2, 6]에서 p_y(y) = 4",
      "구간 [0, 4]에서 p_y(y) = 1",
      "구간 [2, 6]에서 p_y(y) = 1/2"
    ],
    "answer": 0,
    "okMsg": "x = (y - 2)/4 → |dx/dy| = 1/4이므로 구간 [2, 6]에서 밀도 1 × (1/4) = 1/4!",
    "explanationHtml": "구간 길이가 <code>1</code>에서 <code>4</code>로 늘어났으므로 전체 넓이 <code>1</code>을 유지하려면 밀도는 <code>1/4</code>이 됩니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "지수분포 <code>p(x) = λ e<sup>-λx</sup></code>(<code>x ≥ 0</code>)의 누적분포함수는 <code>F(x) = 1 - e<sup>-λx</sup></code>이다. 균등 난수 <code>u ~ U(0, 1)</code>로 지수분포 표본을 뽑는 역변환 샘플링 식은?",
    "choices": [
      "x = -(1/λ) ln(1 - u)",
      "x = λ ln(u)",
      "x = e^(-λu)",
      "x = (1 - u) / λ"
    ],
    "answer": 0,
    "okMsg": "u = 1 - e^(-λx) → e^(-λx) = 1 - u → x = -(1/λ) ln(1 - u)!",
    "explanationHtml": "<code>1 - u</code>도 <code>U(0, 1)</code>을 따르므로 실전에서는 <code>-(1/λ) ln(u)</code>로도 동일하게 샘플링합니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>X</code>가 구간 <code>[0, 2]</code>에서 균등분포(<code>p<sub>x</sub>(x) = 1/2</code>)를 따를 때, 비선형 변환 <code>Y = X²</code>의 구간 <code>(0, 4]</code>에서의 확률밀도함수 <code>p<sub>y</sub>(y)</code>는?",
    "choices": [
      "1 / (4√y)",
      "1 / (2√y)",
      "1 / 4",
      "√y / 2"
    ],
    "answer": 0,
    "okMsg": "x = √y → dx/dy = 1/(2√y) → p_y(y) = p_x(√y)·|dx/dy| = (1/2)·(1/(2√y)) = 1/(4√y)!",
    "explanationHtml": "검산: <code>∫₀⁴ 1/(4√y) dy = [(1/2)√y]₀⁴ = (1/2)(2) = 1</code>로 전체 적분이 정확히 <code>1</code>입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "지수족 분포 <code>p(x | θ) = h(x) exp(θᵀ φ(x) - A(θ))</code>에서 로그 정규화 함수 <code>A(θ)</code>를 자연 모수 <code>θ</code>로 한 번 미분한 <code>∇<sub>θ</sub> A(θ)</code>는 항상 무엇과 같은가?",
    "choices": [
      "충분통계량의 기댓값 E[φ(x)]",
      "항상 0이다",
      "사전확률 p(θ)",
      "항상 1이다"
    ],
    "answer": 0,
    "okMsg": "∫ p(x|θ)dx = 1의 양변을 θ로 미분하면 ∇A(θ) = E[φ(x)], 두 번 미분한 ∇²A(θ)는 Cov(φ(x))!",
    "explanationHtml": "<code>A(θ)</code>는 누적생성함수(Log-Partition Function) 역할을 하며, 1차 미분은 평균, 2차 미분(헤시안)은 공분산 행렬을 줍니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "기본 경사하강법 <code>x<sub>i+1</sub> = x<sub>i</sub> - γ ∇f(x<sub>i</sub>)ᵀ</code>가 좁고 길쭉한 협곡(조건수가 큰 지형)에서 겪는 대표적 문제는?",
    "choices": [
      "가파른 벽 방향으로는 진동하고 완만한 바닥 방향으로는 수렴이 느리다",
      "곡률 차이와 무관하게 단 1스텝 만에 정확히 전역 최솟값에 도달한다",
      "협곡 입구에서 그래디언트가 0으로 계산되어 제자리에 멈춰 버린다",
      "헤시안 행렬의 행렬식이 음수로 바뀌어 최적점 자체가 존재하지 않게 된다"
    ],
    "answer": 0,
    "okMsg": "축별 곡률 차이가 크면 학습률을 키울 때 가파른 축이 발산하고, 줄이면 완만한 축이 너무 느려집니다!",
    "explanationHtml": "이 문제를 완화하기 위해 모멘텀이나 적응형 학습률 기법(Adam 등)을 사용합니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "경사하강법에 <strong>모멘텀(Momentum)</strong>을 도입한 갱신 공식으로 올바른 것은? (단, <code>α ∈ [0, 1)</code>)",
    "choices": [
      "Δxᵢ = -γ∇f(xᵢ)ᵀ + αΔxᵢ₋₁",
      "Δxᵢ = +γ∇f(xᵢ)ᵀ - αΔxᵢ₋₁",
      "Δxᵢ = -α∇f(xᵢ)ᵀ",
      "Δxᵢ = γ · α"
    ],
    "answer": 0,
    "okMsg": "현재 기울기 하강량 -γ∇fᵀ에 직전 이동량 αΔx_{i-1}을 더해 관성을 부여합니다!",
    "explanationHtml": "진동하는 축은 부호가 번갈아 상쇄되고, 일관되게 내려가는 축은 속도가 가속됩니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "데이터가 수만~수백만 개인 대규모 머신러닝에서 전체 배치 경사하강법 대신 <strong>미니배치 SGD</strong>를 쓰는 가장 큰 이유는?",
    "choices": [
      "작은 미니배치로 전체 기울기의 불편 추정치를 빠르게 구해 갱신 속도를 높인다",
      "매 스텝마다 전체 데이터셋에 대한 손실 오차가 정확히 0으로 줄어들기 때문이다",
      "확률적 잡음 덕분에 학습률 γ를 수동으로 설정하거나 튜닝할 필요가 없기 때문이다",
      "전체 배치 방식과 달리 훈련 데이터가 10개 이하로 아주 적을 때만 작동하기 때문이다"
    ],
    "answer": 0,
    "okMsg": "미니배치 기울기는 기댓값이 진짜 기울기와 같은 불편 추정량이며, 계산 비용을 크게 줄여 줍니다!",
    "explanationHtml": "또한 미니배치의 적절한 잡음은 얕은 지역 최솟값이나 안장점에서 벗어나는 데도 도움을 줍니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "미니배치 SGD에서 학습 후반부에 최솟값 근처에서 맴도는 진동을 줄이고 정밀하게 수렴시키기 위해 사용하는 실전 기법은?",
    "choices": [
      "반복이 진행될수록 학습률 γ를 점진적으로 키워 진동 폭을 돌파한다",
      "반복이 진행될수록 학습률 γ를 줄이는 학습률 감쇠(스케줄링)",
      "관성 효과를 극대화하기 위해 모멘텀 계수 α를 2.0 이상으로 올린다",
      "최솟값 부근에 도달하면 기울기의 부호를 반대로 뒤집어 역방향 이동한다"
    ],
    "answer": 1,
    "okMsg": "초반에는 큰 학습률로 빠르게 내려가고, 후반에는 학습률을 서서히 줄여 진동을 잠재웁니다!",
    "explanationHtml": "로빈스-먼로 조건(<code>∑ γ<sub>t</sub> = ∞, ∑ γ<sub>t</sub>² &lt; ∞</code>)을 만족하면 SGD의 수렴이 보장됩니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "전체 배치(Batch), 미니배치(Mini-batch), 순수 SGD(배치 크기 1) 중 <strong>1스텝당 계산 비용이 가장 작고 잡음(분산)이 가장 큰</strong> 방식은?",
    "choices": [
      "전체 배치 경사하강법",
      "미니배치 경사하강법",
      "순수 SGD (배치 크기 1)",
      "셋 다 계산 비용이 완전히 같다"
    ],
    "answer": 2,
    "okMsg": "데이터 1개만 보고 갱신하는 순수 SGD가 1스텝 비용이 최소이고 기울기 분산(잡음)이 가장 큽니다!",
    "explanationHtml": "미니배치 SGD는 전체 배치의 안정성과 순수 SGD의 속도 사이에서 최적의 균형을 잡습니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "모멘텀 경사하강법 <code>Δx<sub>t</sub> = -γ g<sub>t</sub> + α Δx<sub>t-1</sub></code>에서 <code>γ = 0.1, α = 0.9</code>, 초기 이동량 <code>Δx<sub>0</sub> = 0</code>이다. 첫 두 스텝의 기울기가 모두 <code>g<sub>1</sub> = g<sub>2</sub> = 2</code>일 때, 2스텝째 이동량 <code>Δx<sub>2</sub></code>는?",
    "choices": [
      "-0.2",
      "-0.38",
      "-0.4",
      "-0.58"
    ],
    "answer": 1,
    "okMsg": "Δx₁ = -0.1(2) = -0.2 → Δx₂ = -0.1(2) + 0.9(-0.2) = -0.2 - 0.18 = -0.38!",
    "explanationHtml": "기울기 방향이 일관되므로 직전 관성이 더해져 이동 폭이 <code>-0.2</code>에서 <code>-0.38</code>로 커졌습니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "기울기가 일정한 상수 <code>g</code>로 계속 유지되는 완만한 평지에서 모멘텀 계수 <code>α = 0.9</code>를 쓸 때, 충분한 스텝 후 도달하는 종단 속도(<code>Δx<sub>∞</sub></code>)는 모멘텀이 없을 때(<code>-γg</code>)의 몇 배인가?",
    "choices": [
      "2배",
      "5배",
      "10배",
      "100배"
    ],
    "answer": 2,
    "okMsg": "무한등비급수 1 + α + α² + … = 1 / (1 - α) = 1 / (1 - 0.9) = 10배!",
    "explanationHtml": "<code>Δx<sub>∞</sub> = -γg + αΔx<sub>∞</sub></code>를 풀면 <code>Δx<sub>∞</sub> = -γg / (1 - α)</code>이므로 <code>10</code>배 가속됩니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "데이터 <code>N = 10,000</code>개를 미니배치 크기 <code>B = 100</code>으로 나누어 미니배치 SGD를 돌릴 때, <code>1 에포크(Epoch)</code> 동안 가중치 업데이트는 총 몇 번 일어나는가?",
    "choices": [
      "1번",
      "10번",
      "100번",
      "10,000번"
    ],
    "answer": 2,
    "okMsg": "10,000 / 100 = 100개의 미니배치 → 1에포크당 100번 업데이트!",
    "explanationHtml": "전체 배치 GD가 1에포크에 1번 업데이트하는 동안 미니배치 SGD는 100번 가중치를 갱신합니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "이차함수 <code>f(x, y) = 20x² + y²</code>의 헤시안 행렬 <code>H = [[40, 0], [0, 2]]</code>에서 최대 고윳값과 최소 고윳값의 비인 <strong>조건수(Condition Number)</strong> <code>κ(H) = λ<sub>max</sub> / λ<sub>min</sub></code>와, 기본 경사하강법이 발산하지 않기 위한 학습률 <code>γ</code>의 상한은?",
    "choices": [
      "κ = 20, γ < 1/20 (= 0.05)",
      "κ = 20, γ < 1/2 (= 0.5)",
      "κ = 40, γ < 1/40 (= 0.025)",
      "κ = 10, γ < 1/10 (= 0.1)"
    ],
    "answer": 0,
    "okMsg": "κ = 40/2 = 20! 가파른 축 x_{t+1} = (1 - 40γ)x_t가 수렴하려면 |1 - 40γ| < 1 → γ < 2/40 = 0.05!",
    "explanationHtml": "일반적으로 <code>γ &lt; 2 / λ<sub>max</sub></code>가 안정성 상한이므로 <code>λ<sub>max</sub> = 40</code>에서 <code>γ &lt; 2/40 = 0.05</code>입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "<code>N</code>개 데이터 중 무작위로 1개 인덱스 <code>i</code>를 균등 확률 <code>1/N</code>로 뽑아 계산한 기울기 <code>∇L<sub>i</sub>(θ)</code>가 전체 기울기 <code>∇L(θ) = (1/N) ∑<sub>n=1</sub><sup>N</sup> ∇L<sub>n</sub>(θ)</code>의 <strong>불편 추정량(Unbiased Estimator)</strong>임을 보이는 식은?",
    "choices": [
      "E[∇Lᵢ(θ)] = ∑ (1/N)·∇Lₙ(θ) = ∇L(θ)",
      "Var(∇Lᵢ(θ)) = 0 (분산이 0으로 수렴)",
      "∇Lᵢ(θ) = ∇L(θ)가 모든 인덱스 i에서 일치",
      "E[∇Lᵢ(θ)] = 0 (평균 기울기가 영벡터)"
    ],
    "answer": 0,
    "okMsg": "각 인덱스가 1/N 확률로 뽑히므로 기댓값이 정확히 전체 평균 기울기 ∇L(θ)와 일치합니다!",
    "explanationHtml": "개별 스텝의 기울기는 잡음이 있지만 평균 방향이 정확히 진짜 하강 방향과 일치하므로 SGD가 수렴합니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "등식 제약 <code>g(x) = 0</code> 아래에서 목적함수 <code>f(x)</code>를 최소화할 때, 라그랑주 승수법이 요구하는 기하학적 최적 조건은?",
    "choices": [
      "∇f(x)와 ∇g(x)가 서로 직교(내적 0)한다",
      "∇f(x) + λ∇g(x) = 0 (두 기울기가 평행하다)",
      "∇f(x) = ∇g(x)로 크기와 방향이 일치한다",
      "제약 조건 g(x) > 0을 만족하며 ∇f(x) = 1이다"
    ],
    "answer": 1,
    "okMsg": "최적점에서 목적함수 등고선과 제약 곡선이 접하므로 두 기울기 벡터 ∇f와 ∇g가 평행합니다!",
    "explanationHtml": "라그랑지안 <code>L(x, λ) = f(x) + λg(x)</code>을 <code>x</code>와 <code>λ</code>로 편미분해 0으로 놓아 풉니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "<strong>볼록 최적화(Convex Optimization)</strong> 문제가 머신러닝에서 그토록 사랑받는 가장 결정적인 수학적 이유는?",
    "choices": [
      "모든 지역 최솟값이 곧 전역 최솟값임이 보장된다",
      "목적함수를 미분하지 않고도 대수적으로 해를 바로 구할 수 있기 때문이다",
      "최적화해야 할 매개변수가 단일 스칼라 1개로 자동 축소되기 때문이다",
      "볼록 함수의 구조상 최적해가 원점 x = 0 하나로 고정되기 때문이다"
    ],
    "answer": 0,
    "okMsg": "볼록 함수는 밥그릇 모양이라 지역 구덩이에 갇힐 위험 없이 지역 최솟값 = 전역 최솟값입니다!",
    "explanationHtml": "2차 미분 가능한 함수가 볼록할 필요충분조건은 모든 점에서 헤시안이 양의 준정부호(<code>H ≽ 0</code>)인 것입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "원문제(Primal)의 최적값 <code>p*</code>와 라그랑주 쌍대문제(Dual)의 최적값 <code>d*</code> 사이에 <strong>항상</strong> 성립하는 약한 쌍대성(Weak Duality) 부등식은?",
    "choices": [
      "d* ≤ p*",
      "d* ≥ p*",
      "d* = 2p*",
      "d* + p* = 0"
    ],
    "answer": 0,
    "okMsg": "max_λ min_x L ≤ min_x max_λ L이므로 쌍대 최적값 d*는 언제나 원문제 최적값 p* 이하입니다!",
    "explanationHtml": "볼록 문제에서 슬레이터 조건까지 만족하면 등호 <code>d* = p*</code>(강한 쌍대성)가 성립합니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "부등식 제약 <code>gᵢ(x) ≤ 0</code>에 대한 KKT 조건 중 <strong>상보적 여유성(Complementary Slackness)</strong>을 나타내는 식은?",
    "choices": [
      "λᵢ + gᵢ(x) = 0",
      "λᵢ · gᵢ(x) = 0",
      "λᵢ / gᵢ(x) = 1",
      "λᵢ < 0"
    ],
    "answer": 1,
    "okMsg": "λᵢ · gᵢ(x) = 0! 제약이 비활성(gᵢ < 0)이면 λᵢ = 0이고, λᵢ > 0이면 제약 경계에 딱 붙어 gᵢ = 0입니다!",
    "explanationHtml": "이 성질 덕분에 SVM에서 마진 경계에 딱 붙은 소수의 점(서포트 벡터)만 <code>λᵢ &gt; 0</code>이 됩니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "다음 1변수 함수 중 실수 전체에서 <strong>볼록 함수(Convex Function)</strong>가 <strong>아닌</strong> 것은?",
    "choices": [
      "f(x) = x²",
      "f(x) = e^x",
      "f(x) = |x|",
      "f(x) = -x²"
    ],
    "answer": 3,
    "okMsg": "f(x) = -x²은 이계도함수 f''(x) = -2 < 0으로 위로 볼록(오목 함수)입니다!",
    "explanationHtml": "<code>x²</code>, <code>e^x</code>, <code>|x|</code>는 모두 아래로 볼록한 볼록 함수입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "제약 조건 <code>x + y = 6</code> 아래에서 <code>f(x, y) = x² + y²</code>의 최솟값을 라그랑주 승수법으로 구하면?",
    "choices": [
      "12",
      "18",
      "24",
      "36"
    ],
    "answer": 1,
    "okMsg": "2x + λ = 0, 2y + λ = 0 → x = y = 3 → 최솟값 3² + 3² = 18!",
    "explanationHtml": "라그랑지안 <code>L = x² + y² + λ(x + y - 6)</code>에서 <code>x = y = 3</code>일 때 최솟값 <code>18</code>을 얻습니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "부등식 제약 최적화에서 어떤 제약 <code>g₁(x) ≤ 0</code>에 대해 최적해 <code>x*</code>에서 <code>g₁(x*) = -3 &lt; 0</code>(경계 안쪽 여유 상태)일 때, KKT 조건에 따라 라그랑주 승수 <code>λ₁*</code>의 값은 반드시 얼마인가?",
    "choices": [
      "-3",
      "0",
      "1",
      "3"
    ],
    "answer": 1,
    "okMsg": "상보적 여유성 λ₁* · g₁(x*) = 0에서 g₁(x*) = -3 ≠ 0이므로 반드시 λ₁* = 0!",
    "explanationHtml": "비활성(Inactive) 제약은 최적점에 힘을 가하지 않으므로 승수가 <code>0</code>이 됩니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "집합 <code>C</code>가 <strong>볼록 집합(Convex Set)</strong>이기 위한 정의로 올바른 것은?",
    "choices": [
      "C의 임의의 두 점 x, y를 잇는 선분 θx + (1-θ)y (0≤θ≤1)가 C에 포함된다",
      "집합 C가 좌표 공간의 원점 0을 내부 또는 경계에 반드시 포함해야 한다",
      "집합 C의 경계가 매끄러운 곡선으로 닫혀 있으며 전체 넓이가 유한해야 한다",
      "집합 C가 중심에서 모든 경계점까지 거리가 같은 원이나 구 모양이어야 한다"
    ],
    "answer": 0,
    "okMsg": "집합 안의 어느 두 점을 선분으로 이어도 집합 밖으로 삐져나가지 않으면 볼록 집합입니다!",
    "explanationHtml": "초승달이나 도넛 모양은 두 점을 이은 선분이 바깥을 지나므로 비볼록 집합입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "제약 조건 <code>2x + y = 10</code> 아래에서 목적함수 <code>f(x, y) = x² + y²</code>을 최소화하는 점 <code>(x*, y*)</code>와 그때의 최솟값은?",
    "choices": [
      "(2, 6), 최솟값 40",
      "(4, 2), 최솟값 20",
      "(3, 4), 최솟값 25",
      "(5, 0), 최솟값 25"
    ],
    "answer": 1,
    "okMsg": "2x + 2λ = 0 → x = -λ, 2y + λ = 0 → y = -λ/2 → x = 2y! 2(2y) + y = 10 → y = 2, x = 4 → 16 + 4 = 20!",
    "explanationHtml": "기하학적으로 원점에서 직선 <code>2x + y = 10</code>까지의 최단거리 제곱 <code>10² / (2² + 1²) = 100/5 = 20</code>과도 완벽히 일치합니다!"
  },
  {
    "source": "EP.18 상",
    "stemHtml": "볼록 함수 <code>f(x)</code>에 대해 <strong>옌센 부등식(Jensen's Inequality)</strong>이 확률변수 <code>X</code>의 기댓값과 결합해 표현되는 식은?",
    "choices": [
      "f(E[X]) ≤ E[f(X)]",
      "f(E[X]) ≥ E[f(X)]",
      "f(E[X]) = E[f(X)]",
      "E[f(X)] = 0"
    ],
    "answer": 0,
    "okMsg": "볼록 함수는 평균의 함숫값이 함숫값의 평균 이하: f(E[X]) ≤ E[f(X)]! (오목 함수 ln x에서는 반대)",
    "explanationHtml": "옌센 부등식은 EM 알고리즘의 증거 하한(ELBO) 유도와 정보이론(KL 발산 ≥ 0)의 핵심 토대입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "머신러닝에서 미지의 전체 데이터 분포에 대한 기대 위험 대신, 보유한 훈련 데이터 <code>N</code>개의 평균 손실을 최소화하는 학습 원리는?",
    "choices": [
      "경험적 위험 최소화(ERM, Empirical Risk Minimization)",
      "기저벡터를 순차적으로 직교화하는 그람-슈미트 직교화(Gram-Schmidt)",
      "누적분포함수의 역함수로 난수를 생성하는 역변환 샘플링(Inverse Sampling)",
      "제약 최적화의 하한을 구하는 라그랑주 쌍대성 원리(Lagrange Duality)"
    ],
    "answer": 0,
    "okMsg": "유한한 훈련 샘플의 평균 손실 R_emp(f) = (1/N)∑L(yₙ, f(xₙ))을 최소화하는 전략이 ERM입니다!",
    "explanationHtml": "단, ERM만 맹목적으로 추구하면 훈련 데이터의 잡음까지 외우는 과적합이 발생할 수 있습니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "훈련 데이터에 대한 오차는 거의 <code>0</code>에 가까운데, 처음 보는 검증·테스트 데이터에 대한 오차가 폭발적으로 커지는 현상은?",
    "choices": [
      "과소적합(Underfitting)",
      "과적합(Overfitting)",
      "정규화(Regularization)",
      "수렴(Convergence)"
    ],
    "answer": 1,
    "okMsg": "훈련 데이터의 잡음까지 외워 새 데이터에 일반화하지 못하는 현상이 과적합(Overfitting)입니다!",
    "explanationHtml": "반대로 훈련 오차와 검증 오차가 모두 높으면 모델 표현력이 부족한 과소적합입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "데이터셋을 <code>K</code>개의 동일한 크기로 나눈 뒤, 매번 1개 조각을 검증용으로 쓰고 나머지 <code>K - 1</code>개 조각으로 학습해 평균 검증 오차를 구하는 모델 선택 기법은?",
    "choices": [
      "가우스 소거법",
      "K-겹 교차검증(K-Fold Cross-Validation)",
      "특잇값 분해",
      "숄레스키 분해"
    ],
    "answer": 1,
    "okMsg": "모든 데이터를 한 번씩 검증에 활용하여 한정된 데이터로 안정적인 일반화 오차를 추정하는 K-겹 교차검증입니다!",
    "explanationHtml": "<code>K = N</code>인 극단적 경우를 Leave-One-Out 교차검증(LOOCV)이라 부릅니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "훈련(Train), 검증(Validation), 테스트(Test) 세트의 올바른 역할 분리 원칙은?",
    "choices": [
      "테스트 세트로 하이퍼파라미터를 반복 튜닝해 최종 점수를 끌어올린다",
      "훈련으로 학습, 검증으로 모델·하이퍼파라미터 선택, 테스트는 최종 평가 1회",
      "데이터 활용을 극대화하기 위해 세 세트를 모두 합쳐 한 번에 학습한다",
      "과적합을 막기 위해 검증 세트는 비워 두고 훈련 세트의 오차만으로 모델을 고른다"
    ],
    "answer": 1,
    "okMsg": "테스트 세트는 모델 선택 과정에 절대 노출시키지 않고 최종 일반화 성능 평가에만 1회 사용합니다!",
    "explanationHtml": "테스트 세트를 보고 모델을 수정하면 테스트 세트가 사실상 검증 세트로 오염되어 성능이 과대평가됩니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "경험적 위험 최소화 식에 모델 복잡도 벌점 항을 추가해 <code>R<sub>emp</sub>(θ) + λ·Ω(θ)</code>를 최소화하는 기법은?",
    "choices": [
      "정규화(Regularization)",
      "주변화(Marginalization)",
      "대각화(Diagonalization)",
      "직교화(Orthogonalization)"
    ],
    "answer": 0,
    "okMsg": "가중치가 지나치게 커지거나 모델이 복잡해지는 데 벌점 λΩ(θ)를 매기는 기법이 정규화입니다!",
    "explanationHtml": "정규화 강도 <code>λ</code>는 교차검증으로 선택하는 대표적인 하이퍼파라미터입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "세 후보 모델의 (훈련 오차, 검증 오차)가 각각 A: <code>(18.4, 19.1)</code>, B: <code>(2.1, 2.4)</code>, C: <code>(0.001, 94.7)</code>일 때, 각 모델의 상태와 최종 선택으로 가장 올바른 것은?",
    "choices": [
      "A: 과적합, C: 과소적합 → C 선택",
      "A: 과소적합, C: 과적합 → 일반화가 좋은 B 선택",
      "훈련 오차가 가장 낮은 C를 최종 선택",
      "편향이 큰 A와 분산이 큰 C의 평균 선택"
    ],
    "answer": 1,
    "okMsg": "A는 둘 다 높아 과소적합, C는 훈련만 0이고 검증이 폭발한 과적합! 검증 오차가 최저인 B를 선택합니다!",
    "explanationHtml": "모델 선택의 기준은 훈련 오차가 아니라 검증 오차(일반화 성능)입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "편향-분산 트레이드오프에서 모델 복잡도(예: 다항식 차수)를 높일수록 일반적으로 나타나는 변화는?",
    "choices": [
      "편향(Bias)은 감소하고 분산(Variance)은 증가한다",
      "편향과 분산이 동시에 0으로 수렴한다",
      "편향은 증가하고 분산은 점차 감소한다",
      "편향과 분산 모두 복잡도와 무관하다"
    ],
    "answer": 0,
    "okMsg": "복잡한 모델은 훈련 데이터에 더 바짝 붙어 편향은 줄어들지만, 데이터 변동에 민감해져 분산이 커집니다!",
    "explanationHtml": "총 기대 오차는 <code>편향² + 분산 + 줄일 수 없는 잡음</code>으로 분해됩니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "데이터가 총 <code>500</code>개일 때 <code>5-겹 교차검증</code>을 수행하면, 각 회차(Fold)마다 훈련에 쓰이는 데이터 수와 검증에 쓰이는 데이터 수는?",
    "choices": [
      "훈련 100개, 검증 400개",
      "훈련 400개, 검증 100개",
      "훈련 250개, 검증 250개",
      "훈련 500개, 검증 500개"
    ],
    "answer": 1,
    "okMsg": "5조각(각 100개) 중 4조각(400개)으로 훈련하고 1조각(100개)으로 검증하는 과정을 5번 반복합니다!",
    "explanationHtml": "5번의 검증 오차를 평균 내어 모델의 일반화 성능을 평가합니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "정규화된 목적함수 <code>J(θ) = R<sub>emp</sub>(θ) + λ·‖θ‖₂²</code>에서 하이퍼파라미터 <code>λ</code>를 극단적으로 크게(<code>λ → ∞</code>) 설정하면 어떤 현상이 발생하는가?",
    "choices": [
      "가중치 θ가 0에 가까워져 모델이 단순해지며 과소적합이 발생한다",
      "가중치가 자유롭게 커져 훈련 오차가 0이 되며 심한 과적합이 발생한다",
      "정규화 항이 차수를 높여 모델의 유효 자유도와 복잡도가 무한대로 커진다",
      "목적함수의 볼록성이 깨져 학습률 크기와 무관하게 가중치가 발산한다"
    ],
    "answer": 0,
    "okMsg": "λ가 너무 크면 오차보다 ‖θ‖₂² 벌점이 지배적이 되어 θ → 0으로 눌리며 과소적합(높은 편향)이 생깁니다!",
    "explanationHtml": "반대로 <code>λ = 0</code>이면 정규화가 사라져 과적합 위험이 커집니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "테스트 오차의 기댓값을 분해한 <strong>편향-분산 분해</strong> <code>E[(y - f̂(x))²] = Bias² + Variance + σ²</code>에서, 데이터 양을 무한히 늘리고 완벽한 모델을 써도 절대 <code>0</code>으로 줄일 수 없는 항은?",
    "choices": [
      "모델의 표현력 부족으로 발생하는 편향 제곱 항 Bias²",
      "훈련 데이터 변화에 민감해 발생하는 모델 분산 항 Variance",
      "데이터 자체의 본질적 잡음 σ² (Irreducible Error)",
      "데이터를 무한히 모으면 Bias², Variance, σ² 모두 0이 된다"
    ],
    "answer": 2,
    "okMsg": "측정 자체에 본질적으로 섞여 있는 무작위 잡음 σ²(Irreducible Error)는 어떤 모델로도 제거할 수 없습니다!",
    "explanationHtml": "이 잡음까지 억지로 0으로 맞추려 들 때 과적합이 발생합니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "최대우도추정(MLE)에서 우도 함수 <code>∏ p(xₙ | θ)</code> 대신 <strong>로그우도 <code>∑ ln p(xₙ | θ)</code></strong>를 최대화하는 주된 이유로 옳은 것은?",
    "choices": [
      "로그 변환을 취하면 원래 우도함수의 최댓값 위치가 더 안정적인 곳으로 이동한다",
      "단조 증가라 최댓값 위치는 유지되며 곱셈이 덧셈이 되어 언더플로를 막는다",
      "로그 연산이 중복 관측치를 압축해 실제 계산할 데이터 개수를 절반으로 줄인다",
      "확률값에 자연로그를 취하면 모든 항이 양수로 바뀌어 부호 오류가 사라진다"
    ],
    "answer": 1,
    "okMsg": "ln은 단조 증가라 최적 θ는 그대로이며, 곱셈 → 덧셈 변환으로 미분과 수치 안정성이 극적으로 좋아집니다!",
    "explanationHtml": "실전에서는 <code>-∑ ln p(xₙ | θ)</code>(음의 로그우도, NLL)를 최소화하는 형태로 자주 씁니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "최대우도추정(MLE)과 <strong>최대사후확률 추정(MAP)</strong>의 결정적인 수식 차이는?",
    "choices": [
      "MAP는 로그우도에 로그 사전분포 ln p(θ)를 더한다",
      "MAP는 관측 데이터 없이 사전분포만 최대화한다",
      "MLE는 우도 대신 사전분포만 이용해 추정한다",
      "MLE와 MAP는 사전분포와 무관하게 같은 식이다"
    ],
    "answer": 0,
    "okMsg": "MAP = argmax [로그우도 + 로그 사전분포]! 사전 믿음 p(θ)를 반영해 소규모 데이터 과적합을 막습니다!",
    "explanationHtml": "사전분포가 균등분포(상수)일 때 MAP는 MLE와 정확히 같아집니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "가중치 <code>θ</code>에 평균 <code>0</code>인 가우시안 사전분포 <code>p(θ) ∝ exp(-λ‖θ‖₂²)</code>를 두고 MAP 추정을 수행하면, 이는 어떤 정규화 기법과 수학적으로 동치인가?",
    "choices": [
      "L₁ 정규화(라쏘)",
      "L₂ 정규화(릿지 / Weight Decay)",
      "드롭아웃",
      "배치 정규화"
    ],
    "answer": 1,
    "okMsg": "ln p(θ) = -λ‖θ‖₂² + const이므로 음의 로그 사후확률 최소화는 정확히 L₂ 정규화(릿지)입니다!",
    "explanationHtml": "라플라스 사전분포 <code>exp(-λ‖θ‖₁)</code>을 쓰면 <code>L₁</code> 정규화(라쏘)가 유도됩니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "유향 그래픽 모델(베이지안 네트워크, DAG)에서 <code>K</code>개 변수의 결합확률분포 <code>p(x₁, …, x<sub>K</sub>)</code>를 인수분해하는 공식은?",
    "choices": [
      "∏_{k=1}^K p(x_k | Pa_k) (부모 노드 집합에 대한 조건부확률의 곱)",
      "∑_{k=1}^K p(x_k) (그래프에 속한 모든 노드의 주변확률을 단순히 더한 합)",
      "p(x₁) · p(x_K) (그래프의 시작 루트 노드와 마지막 리프 노드 확률만의 곱)",
      "∏_{k=1}^K p(x_k) (그래프의 화살표 연결을 무시한 모든 노드의 독립 확률 곱)"
    ],
    "answer": 0,
    "okMsg": "각 노드가 자신의 부모 노드 Pa_k에만 직접 의존하므로 ∏ p(x_k | Pa_k)로 깔끔히 인수분해됩니다!",
    "explanationHtml": "이를 통해 고차원 결합분포의 매개변수 수를 지수적으로 줄일 수 있습니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "데이터 개수 <code>N</code>이 무한히 많아질수록(<code>N → ∞</code>), MAP 추정치 <code>θ<sub>MAP</sub></code>는 어떻게 변하는가?",
    "choices": [
      "데이터의 영향이 사라지고 사전분포의 평균값으로 수렴한다",
      "로그우도가 사전분포를 압도해 MLE 추정치 θ_MLE에 수렴한다",
      "사전분포의 분산이 무한대로 커지면서 추정치가 0으로 발산한다",
      "분모의 정규화 상수가 무한대로 발산해 사후확률 계산 자체가 불가능해진다"
    ],
    "answer": 1,
    "okMsg": "데이터가 N개 쌓이면 로그우도 합은 N에 비례해 커지는 반면 로그 사전분포는 고정되므로 결국 MLE에 수렴합니다!",
    "explanationHtml": "사전분포의 영향력은 데이터가 적을 때 크고, 데이터가 충분해지면 데이터 자체가 지배합니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "동전을 <code>10</code>번 던져 앞면이 <code>7</code>번, 뒷면이 <code>3</code>번 나왔을 때, 앞면 확률 <code>p</code>의 최대우도추정치 <code>p<sub>MLE</sub></code>는?",
    "choices": [
      "0.3",
      "0.5",
      "0.7",
      "0.75"
    ],
    "answer": 2,
    "okMsg": "ln L(p) = 7 ln p + 3 ln(1 - p)를 미분해 7/p - 3/(1 - p) = 0 → p_MLE = 7/10 = 0.7!",
    "explanationHtml": "베르누이/이항 분포의 MLE는 직관적인 표본 비율 <code>k / n</code>과 정확히 일치합니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "연쇄 구조의 유향 그래픽 모델 <code>A → B → C</code>의 결합확률 인수분해식과 조건부 독립 관계로 옳은 것은?",
    "choices": [
      "p(A)p(B|A)p(C|B), B가 주어지면 A와 C는 조건부 독립이다",
      "p(A)p(B)p(C), B 관측 여부와 무관하게 무조건 독립이다",
      "p(C)p(B|C)p(A|B), B가 주어져도 A와 C는 종속이다",
      "p(A)p(C|A)p(B|C), A와 C는 B와 무관하게 독립이다"
    ],
    "answer": 0,
    "okMsg": "부모 노드만 조건으로 걸면 p(A)p(B|A)p(C|B)! 중간 노드 B가 관측되면 A와 C 사이의 경로가 차단되어 조건부 독립입니다!",
    "explanationHtml": "이처럼 중간 원인이 관측되면 과거와 미래가 분리되는 성질이 마르코프 성질의 핵심입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "가우시안 분포 <code>N(x | μ, σ²)</code>에서 관측 데이터 <code>{4, 6, 5, 5, 5}</code>가 주어졌을 때, 평균 <code>μ</code>의 최대우도추정치 <code>μ<sub>MLE</sub></code>와 분산 <code>σ²</code>의 <code>σ²<sub>MLE</sub></code>는?",
    "choices": [
      "μ_MLE = 5, σ²_MLE = 0.4",
      "μ_MLE = 5, σ²_MLE = 0.5",
      "μ_MLE = 5, σ²_MLE = 2.0",
      "μ_MLE = 4, σ²_MLE = 0.4"
    ],
    "answer": 0,
    "okMsg": "평균 (4+6+5+5+5)/5 = 5, 편차 제곱합 (1 + 1 + 0 + 0 + 0) = 2 → MLE 분산은 N=5로 나눈 2/5 = 0.4!",
    "explanationHtml": "주의: 가우시안 분산의 MLE는 <code>N - 1</code>이 아니라 <code>N</code>으로 나누는 <code>(1/N)∑(xₙ - μ)² = 0.4</code>입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "동전을 <code>3</code>번 던져 모두 앞면(<code>k = 3, n = 3</code>)이 나왔다. 사전분포를 <code>Beta(α = 2, β = 2)</code>로 두었을 때, <code>p<sub>MLE</sub></code>와 사후분포 <code>Beta(5, 2)</code>의 최빈값인 <code>p<sub>MAP</sub></code>는 각각? (단, <code>Beta(a, b)</code> 최빈값은 <code>(a - 1)/(a + b - 2)</code>)",
    "choices": [
      "p_MLE = 1.0, p_MAP = 0.8",
      "p_MLE = 1.0, p_MAP = 0.714",
      "p_MLE = 0.8, p_MAP = 1.0",
      "p_MLE = 0.75, p_MAP = 0.5"
    ],
    "answer": 0,
    "okMsg": "p_MLE = 3/3 = 1.0(극단적 과적합), 사후 Beta(2+3, 2+0) = Beta(5, 2)의 최빈값 p_MAP = (5 - 1)/(5 + 2 - 2) = 4/5 = 0.8!",
    "explanationHtml": "사전분포 <code>Beta(2, 2)</code> 덕분에 3번 다 앞면이 나와도 확률을 <code>1.0</code>으로 단정 짓지 않고 <code>0.8</code>로 부드럽게 추정합니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "유향 그래픽 모델에서 두 독립 원인 <code>A</code>와 <code>B</code>가 공통 결과 <code>C</code>에 화살표를 꽂는 <strong>충돌기(Collider, <code>A → C ← B</code>)</strong> 구조에 대한 설명으로 올바른 것은?",
    "choices": [
      "C 미관측 시 A, B는 독립이지만 C를 관측하면 서로 종속(Explaining Away)이 된다",
      "C를 관측하는 순간 두 원인 사이의 경로가 차단되어 A와 B가 조건부 독립이 된다",
      "화살표가 모두 C로 모이므로 C의 관측 여부와 관계없이 A와 B는 계속 독립을 유지한다",
      "공통 결과 C는 두 원인 A, B의 확률 분포에 어떤 조건부 정보도 전달하지 못한다"
    ],
    "answer": 0,
    "okMsg": "충돌기(V-structure)에서는 결과 C를 알기 전엔 A, B가 독립이지만, 결과 C를 보고 나면 한 원인이 설명될 때 다른 원인 확률이 바뀌는 종속이 생깁니다!",
    "explanationHtml": "예를 들어 <code>잔디가 젖음(C)</code>을 관측하면 <code>비가 옴(A)</code>과 <code>스프링클러(B)</code>가 서로 경쟁적으로 설명(Explaining Away)하게 됩니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "선형회귀 모델 <code>f(x) = θ₀ + θ₁x + θ₂x² + θ₃x³</code>이 3차 곡선임에도 여전히 <strong>선형회귀</strong>라고 불리는 정확한 이유는?",
    "choices": [
      "입력 변수 x의 거듭제곱을 취하더라도 그래프가 직선으로만 그려지기 때문이다",
      "입력 x가 아니라 학습 매개변수 θ에 대해 선형결합이기 때문이다",
      "다항식 차수에 맞추어 훈련 데이터 개수가 3개 이하로 제한되기 때문이다",
      "고차항을 포함하면 모든 훈련 점에서의 잔차 오차가 0이 되기 때문이다"
    ],
    "answer": 1,
    "okMsg": "선형회귀의 '선형'은 입력 x가 아니라 매개변수 θ에 대한 선형성을 뜻합니다!",
    "explanationHtml": "특징 함수 <code>φ(x) = [1, x, x², x³]ᵀ</code>로 매핑하면 <code>f(x) = φ(x)ᵀθ</code>로 완벽한 선형 모델이 됩니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "선형회귀에서 <code>y = Φθ + ε</code>의 잡음 <code>ε</code>이 평균 <code>0</code>인 등방성 가우시안 분포 <code>N(0, σ²I)</code>를 따른다고 가정할 때, 최대우도추정(MLE)은 무엇과 수학적으로 동치인가?",
    "choices": [
      "오차 절댓값 합(L₁ 노름) 최소화",
      "오차 제곱합 ‖y - Φθ‖₂² 최소화(최소제곱법)",
      "단일 샘플의 최대 오차(L_∞ 노름) 최소화",
      "매개변수 가중치 합 ‖θ‖₁ 최대화"
    ],
    "answer": 1,
    "okMsg": "가우시안 로그우도의 지수부가 -(1/2σ²)‖y - Φθ‖₂²이므로 MLE는 최소제곱법과 100% 동치입니다!",
    "explanationHtml": "오차가 라플라스 분포를 따른다고 가정하면 <code>L₁</code> 오차 최소화가 유도됩니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "선형회귀 손실 <code>‖y - Φθ‖₂²</code>을 <code>θ</code>로 미분해 <code>0</code>으로 놓아 얻는 <strong>정규방정식(Normal Equation)</strong>과 닫힌 해 <code>θ<sub>ML</sub></code>은?",
    "choices": [
      "ΦᵀΦ θ = Φᵀy → θ_ML = (ΦᵀΦ)⁻¹ Φᵀ y",
      "Φ Φᵀ θ = y → θ_ML = (Φ Φᵀ)⁻¹ y",
      "Φᵀ θ = y → θ_ML = (Φᵀ)⁻¹ Φ y",
      "Φ θ = Φᵀ y → θ_ML = yᵀ Φ"
    ],
    "answer": 0,
    "okMsg": "정규방정식 ΦᵀΦ θ = Φᵀy → ΦᵀΦ가 가역이면 θ_ML = (ΦᵀΦ)⁻¹ Φᵀ y!",
    "explanationHtml": "여기서 <code>(ΦᵀΦ)⁻¹Φᵀ</code>가 바로 풀 열 랭크 설계 행렬 <code>Φ</code>의 무어-펜로즈 유사역행렬 <code>Φ⁺</code>입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "선형회귀의 예측 벡터 <code>ŷ = Φ θ<sub>ML</sub> = Φ(ΦᵀΦ)⁻¹Φᵀ y</code>에 대한 올바른 기하학적 해석은?",
    "choices": [
      "관측 벡터 y를 설계 행렬 Φ의 열공간 위로 직교정사영한 벡터",
      "관측 벡터 y를 설계 행렬 Φ의 영공간 방향으로 90도 회전한 벡터",
      "관측 벡터 y의 모든 성분을 평균값으로 대체해 원점에 투영한 벡터",
      "예측 오차를 줄이기 위해 유클리드 길이를 1로 정규화한 단위벡터"
    ],
    "answer": 0,
    "okMsg": "Φ(ΦᵀΦ)⁻¹Φᵀ는 정확히 열공간 span(Φ) 위로의 직교정사영 행렬입니다!",
    "explanationHtml": "따라서 잔차(오차) 벡터 <code>e = y - ŷ</code>는 <code>Φ</code>의 모든 열과 직교합니다(<code>Φᵀe = 0</code>)."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "선형회귀의 정규방정식 닫힌 해 <code>θ<sub>ML</sub> = (ΦᵀΦ)⁻¹ Φᵀ y</code>를 직접 계산할 수 <strong>없게</strong> 되는 상황은?",
    "choices": [
      "훈련 데이터 개수 N이 특징 개수 D보다 훨씬 많아 행렬이 길쭉할 때",
      "다중공선성이 있거나 D > N이어서 ΦᵀΦ가 특이행렬(역행렬 없음)일 때",
      "관측 잡음의 분산 σ²가 1로 표준화되어 우도 함수가 단순해졌을 때",
      "회귀 직선의 절편항 θ₀가 0이 아닌 상수로 포함되어 설계 행렬에 1열이 있을 때"
    ],
    "answer": 1,
    "okMsg": "ΦᵀΦ의 역행렬이 존재하려면 Φ가 풀 열 랭크(선형독립인 열)여야 합니다!",
    "explanationHtml": "특이행렬이 되거나 조건수가 나빠질 때는 <code>L₂</code> 정규화(릿지)나 SVD 유사역행렬로 해결합니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "세 데이터 점 <code>(0, 1), (1, 3), (2, 4)</code>에 직선 <code>y = θ₀ + θ₁x</code>를 정규방정식으로 맞출 때, <code>ΦᵀΦ</code>와 <code>Φᵀy</code>는 각각?",
    "choices": [
      "ΦᵀΦ = [[3, 3], [3, 5]], Φᵀy = (8, 11)ᵀ",
      "ΦᵀΦ = [[3, 3], [3, 4]], Φᵀy = (8, 11)ᵀ",
      "ΦᵀΦ = [[3, 2], [2, 5]], Φᵀy = (7, 11)ᵀ",
      "ΦᵀΦ = [[1, 3], [3, 5]], Φᵀy = (8, 10)ᵀ"
    ],
    "answer": 0,
    "okMsg": "Φ = [[1,0],[1,1],[1,2]] → ΦᵀΦ = [[1+1+1, 0+1+2], [0+1+2, 0+1+4]] = [[3,3],[3,5]], Φᵀy = (1+3+4, 0+3+8) = (8, 11)!",
    "explanationHtml": "이로부터 <code>θ₀ = 7/6, θ₁ = 1.5</code>의 정확한 최소제곱 직선이 한 번에 구해집니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "원점을 지나는 1변수 선형회귀 <code>y = θ·x</code>에서 데이터가 <code>(1, 2), (2, 5), (3, 7)</code>일 때, 정규방정식 <code>θ<sub>ML</sub> = (xᵀy)/(xᵀx)</code>의 값은?",
    "choices": [
      "33/14",
      "17/7",
      "2.0",
      "14/33"
    ],
    "answer": 0,
    "okMsg": "xᵀy = 1·2 + 2·5 + 3·7 = 2 + 10 + 21 = 33, xᵀx = 1 + 4 + 9 = 14 → 33/14!",
    "explanationHtml": "1차원 설계 행렬 <code>Φ = x</code>에서는 정규방정식이 곧 1차원 직교정사영 계수 <code>(xᵀy)/(xᵀx)</code>와 완전히 같습니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "절편항 <code>1</code>이 포함된 선형회귀(<code>Φ</code>의 첫 번째 열이 모두 <code>1</code>인 벡터)에서 최적 예측 <code>ŷ = Φ θ<sub>ML</sub></code>을 구했을 때, 모든 잔차의 합 <code>∑<sub>n=1</sub><sup>N</sup> (yₙ - ŷₙ)</code>은 항상 얼마인가?",
    "choices": [
      "1",
      "0",
      "N",
      "σ²"
    ],
    "answer": 1,
    "okMsg": "잔차 벡터 e = y - ŷ는 Φ의 첫째 열 (1, 1, …, 1)ᵀ과 직교하므로 1ᵀe = ∑(yₙ - ŷₙ) = 0!",
    "explanationHtml": "직교정사영 성질 <code>Φᵀ(y - ŷ) = 0</code>의 첫 번째 방정식이 곧 잔차 합 = 0입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "선형회귀에서 예측 벡터 <code>ŷ</code>와 잔차 벡터 <code>e = y - ŷ</code>가 서로 직교(<code>ŷᵀ e = 0</code>)할 때, 피타고라스 정리 형태로 성립하는 분산 분해 항등식은?",
    "choices": [
      "‖y‖₂² = ‖ŷ‖₂² + ‖e‖₂²",
      "‖y‖₂² = ‖ŷ‖₂² - ‖e‖₂²",
      "‖y‖₂ = ‖ŷ‖₂ + ‖e‖₂",
      "‖ŷ‖₂² = ‖y‖₂² + ‖e‖₂²"
    ],
    "answer": 0,
    "okMsg": "y = ŷ + e이고 ŷ ⊥ e이므로 ‖y‖₂² = ‖ŷ‖₂² + ‖e‖₂² (총 변동 = 설명된 변동 + 잔차 변동)!",
    "explanationHtml": "이 항등식에서 결정계수 <code>R² = 1 - ‖e‖₂² / ‖y - ȳ‖₂²</code>의 기하학적 의미가 유도됩니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "가우시안 선형회귀에서 <code>θ<sub>ML</sub></code>을 구한 뒤, 잡음 분산 <code>σ²</code>에 대한 최대우도추정치 <code>σ²<sub>ML</sub></code>을 로그우도 미분으로 구한 식은?",
    "choices": [
      "(1/N) ‖y - Φ θ_ML‖₂²",
      "‖y - Φ θ_ML‖₂²",
      "(1/N) ‖θ_ML‖₂²",
      "√(‖y - Φ θ_ML‖₂²)"
    ],
    "answer": 0,
    "okMsg": "음의 로그우도 (N/2)ln(σ²) + (1/2σ²)‖y - Φθ‖₂²를 σ²로 미분해 0으로 놓으면 σ²_ML = (1/N)‖y - Φθ_ML‖₂²!",
    "explanationHtml": "잡음 분산의 MLE는 최적 직선이 남긴 평균제곱오차(MSE)와 정확히 같습니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>L₂</code> 정규화가 적용된 <strong>릿지 회귀(Ridge Regression)</strong>의 닫힌 해 <code>θ<sub>ridge</sub></code> 공식은?",
    "choices": [
      "(ΦᵀΦ + λI)⁻¹ Φᵀ y",
      "(ΦᵀΦ - λI)⁻¹ Φᵀ y",
      "(ΦᵀΦ)⁻¹ Φᵀ y + λ",
      "λ (ΦᵀΦ)⁻¹ Φᵀ y"
    ],
    "answer": 0,
    "okMsg": "ΦᵀΦ의 대각 원소에 양수 λ를 더해 (ΦᵀΦ + λI)⁻¹ Φᵀ y로 구합니다!",
    "explanationHtml": "<code>λ &gt; 0</code>을 더하면 모든 고윳값이 <code>λ</code>만큼 커져 <code>ΦᵀΦ</code>가 특이행렬이어도 항상 역행렬이 존재합니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "베이지안 선형회귀가 MLE나 MAP 같은 <strong>점 추정(Point Estimation)</strong> 방식보다 갖는 가장 큰 장점은?",
    "choices": [
      "가중치 사후분포를 적분해 예측값과 예측 불확실성(분산)을 함께 얻는다",
      "행렬 역연산이나 반복 최적화 없이 계산량이 0에 가깝게 단축되기 때문이다",
      "사전분포만으로 예측 함수를 완성하므로 훈련 데이터가 필요 없기 때문이다",
      "사후분포의 평균을 취하면 모든 가중치 매개변수가 정확한 정수로 나오기 때문이다"
    ],
    "answer": 0,
    "okMsg": "데이터가 없는 구간에서는 예측 분산 φᵀ S_N φ가 커져 모델이 스스로 불확실성을 알려 줍니다!",
    "explanationHtml": "안전이 중요한 의료·자율주행·항해 제어에서 불확실성 정량화는 결정적인 무기입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "베이지안 선형회귀의 사후 예측 분포 <code>N(φ(x*)ᵀ m<sub>N</sub>, φ(x*)ᵀ S<sub>N</sub> φ(x*) + σ²)</code>에서 예측 분산이 구성되는 두 가지 요소는?",
    "choices": [
      "모델 불확실성 φ(x*)ᵀ S_N φ(x*)와 관측 잡음 σ²",
      "표본 평균 μ와 표본 중앙값 m의 차이",
      "회귀 직선의 기울기 θ₁와 절편 θ₀의 제곱합",
      "훈련 세트의 평균 오차와 학습률 γ의 곱"
    ],
    "answer": 0,
    "okMsg": "모델 불확실성(데이터가 많아지면 0으로 감소) + 본질적 관측 잡음 σ²(줄어들지 않음)!",
    "explanationHtml": "훈련 데이터가 빽빽한 곳에서는 앞 항이 작아지고, 데이터가 없는 외삽 구간에서는 앞 항이 커집니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "가우시안 사전분포 <code>p(θ) = N(0, b² I)</code>와 가우시안 잡음 <code>N(0, σ² I)</code>에서 MAP 추정을 수행할 때, 이는 릿지 회귀의 벌점 계수 <code>λ</code>가 얼마인 경우와 동치인가?",
    "choices": [
      "λ = σ² / b²",
      "λ = b² / σ²",
      "λ = σ² · b²",
      "λ = σ² + b²"
    ],
    "answer": 0,
    "okMsg": "로그 사후확률 -(1/2σ²)‖y - Φθ‖² - (1/2b²)‖θ‖²에 -2σ²를 곱하면 λ = σ² / b²!",
    "explanationHtml": "사전분산 <code>b²</code>이 작을수록(가중치가 0 근처일 거라는 믿음이 강할수록) <code>λ</code>가 커져 정규화가 강해집니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "베이지안 선형회귀에서 관측 데이터가 계속 추가될 때, 사후 공분산 <code>S<sub>N</sub> = (S₀⁻¹ + (1/σ²)ΦᵀΦ)⁻¹</code>의 변화 경향은?",
    "choices": [
      "데이터가 늘수록 정밀도 S_N⁻¹이 커져 사후 분산 S_N은 줄어든다",
      "관측 데이터가 누적될수록 모델의 사후 불확실성(분산)이 점점 커진다",
      "데이터가 추가되어도 사후 공분산은 사전 공분산 S₀와 동일하게 유지된다",
      "표본 수가 많아지면 정밀도 행렬의 역행렬인 S_N의 대각 원소가 음수가 된다"
    ],
    "answer": 0,
    "okMsg": "ΦᵀΦ는 양의 준정부호이므로 데이터가 쌓일수록 정밀도 행렬이 커지고 공분산 S_N은 좁아집니다!",
    "explanationHtml": "데이터가 무한히 많아지면 사후분포가 점처럼 뾰족해지며 MLE 추정치에 수렴합니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>1</code>차원 선형회귀(절편 없음)에서 <code>ΦᵀΦ = 4</code>, <code>Φᵀy = 10</code>일 때, 정규화 계수 <code>λ = 1</code>을 적용한 릿지 회귀 해 <code>θ<sub>ridge</sub></code>와 일반 MLE 해 <code>θ<sub>ML</sub></code>은 각각?",
    "choices": [
      "θ_ridge = 2.0, θ_ML = 2.5",
      "θ_ridge = 2.5, θ_ML = 2.0",
      "θ_ridge = 2.0, θ_ML = 2.0",
      "θ_ridge = 3.0, θ_ML = 2.5"
    ],
    "answer": 0,
    "okMsg": "θ_ML = 10/4 = 2.5, θ_ridge = 10/(4 + 1) = 2.0! (정규화가 가중치를 0 쪽으로 수축시킴)",
    "explanationHtml": "릿지 회귀는 분모에 <code>λ</code>를 더해 가중치 크기를 <code>0</code> 방향으로 부드럽게 줄여 줍니다(Shrinkage)."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "대칭 행렬 <code>ΦᵀΦ</code>의 고윳값이 <code>10</code>과 <code>0</code>(특이행렬)일 때, 릿지 회귀 행렬 <code>ΦᵀΦ + 2I</code>의 두 고윳값과 행렬식은?",
    "choices": [
      "고윳값 12, 2 / 행렬식 24",
      "고윳값 10, 2 / 행렬식 20",
      "고윳값 12, 0 / 행렬식 0",
      "고윳값 20, 0 / 행렬식 0"
    ],
    "answer": 0,
    "okMsg": "A + λI의 고윳값은 λᵢ + λ이므로 10 + 2 = 12, 0 + 2 = 2 → 행렬식은 12 × 2 = 24!",
    "explanationHtml": "원래 특이행렬(행렬식 0)이던 것이 <code>+2I</code>만으로 완벽한 가역행렬(행렬식 24)이 됩니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "베이지안 선형회귀에서 <code>m<sub>N</sub> = (2, -1)ᵀ</code>, <code>S<sub>N</sub> = [[0.2, 0], [0, 0.5]]</code>, 관측 잡음 <code>σ² = 0.3</code>일 때, 특징 벡터 <code>φ(x*) = (1, 2)ᵀ</code>에서의 사후 예측 평균과 예측 분산은?",
    "choices": [
      "평균 0, 분산 2.5",
      "평균 0, 분산 2.2",
      "평균 4, 분산 2.5",
      "평균 0, 분산 1.5"
    ],
    "answer": 0,
    "okMsg": "평균 = 1(2) + 2(-1) = 0, 분산 = φᵀ S_N φ + σ² = (1²·0.2 + 2²·0.5) + 0.3 = 2.2 + 0.3 = 2.5!",
    "explanationHtml": "모델 분산 <code>0.2 + 2.0 = 2.2</code>에 관측 잡음 <code>0.3</code>을 더해 총 예측 분산은 <code>2.5</code>입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "릿지 회귀의 해 <code>θ<sub>ridge</sub> = (ΦᵀΦ + λI)⁻¹ Φᵀ y</code>를 설계 행렬 <code>Φ = U Σ Vᵀ</code>의 SVD로 표현했을 때, 특잇값 <code>σᵢ</code> 방향의 성분에 곱해지는 수축 계수(Shrinkage Factor)는?",
    "choices": [
      "σᵢ / (σᵢ² + λ)",
      "σᵢ² / (σᵢ² + λ)",
      "1 / (σᵢ + λ)",
      "λ / (σᵢ² + λ)"
    ],
    "answer": 0,
    "okMsg": "(V Σ² Vᵀ + λI)⁻¹ V Σ Uᵀ y = V diag(σᵢ / (σᵢ² + λ)) Uᵀ y! (작은 특잇값 방향을 강하게 억제)",
    "explanationHtml": "<code>λ = 0</code>이면 <code>1/σᵢ</code>(유사역행렬)가 되고, <code>σᵢ ≪ √λ</code>인 잡음 축은 <code>σᵢ/(σᵢ² + λ) ≈ 0</code>으로 강하게 눌립니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "베이지안 모델 선택에서 여러 후보 모델 <code>M₁, M₂, …</code>을 비교할 때, 데이터에 대한 주변 우도(Marginal Likelihood / Evidence) <code>p(y | X, M) = ∫ p(y | X, θ, M) p(θ | M) dθ</code>가 교차검증 없이도 자동으로 과적합을 방지하는 현상을 무엇이라 부르는가?",
    "choices": [
      "베이지안 오컴의 면도날(Bayesian Occam's Razor)",
      "그람-슈미트 효과",
      "기울기 소실",
      "에일리어싱"
    ],
    "answer": 0,
    "okMsg": "지나치게 복잡한 모델은 확률 질량을 너무 넓은 파라미터 공간에 흩뿌리므로 실제 데이터에서의 주변 우도(Evidence)가 오히려 낮아집니다!",
    "explanationHtml": "따라서 주변 우도가 가장 높은 모델은 데이터를 잘 설명하면서도 불필요하게 복잡하지 않은 적정 복잡도 모델이 자동으로 선택됩니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "주성분분석(PCA)을 수행하기 전에 데이터에 대해 가장 먼저 수행해야 하는 필수 전처리는?",
    "choices": [
      "분산을 키우기 위해 모든 데이터 특징값에 동일한 상수 10을 곱한다",
      "각 데이터에서 전체 평균을 빼 원점으로 옮기는 중심화(Centering)",
      "계산량을 줄이기 위해 전체 데이터 중 무작위로 절반을 먼저 삭제한다",
      "음수 좌표로 인한 내적 상쇄를 막기 위해 모든 원소를 양의 절댓값으로 바꾼다"
    ],
    "answer": 1,
    "okMsg": "중심화(평균 0 맞추기)를 해야 표본 공분산 행렬 S = (1/N)XXᵀ가 정확히 분산 방향을 잡아냅니다!",
    "explanationHtml": "특징별 단위가 크게 다를 때는 표준편차로 나누는 표준화(Standardization)도 함께 수행합니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "PCA의 <strong>최대분산 관점</strong>에서 데이터를 1차원 단위벡터 <code>b₁</code> 위로 투영했을 때 분산을 최대로 만드는 <code>b₁</code>은 무엇인가?",
    "choices": [
      "표본 공분산 행렬 S의 가장 큰 고윳값 λ₁의 고유벡터",
      "표본 공분산 행렬 S의 가장 작은 고윳값의 고유벡터",
      "전체 데이터 점들의 중심을 가리키는 평균 벡터 μ",
      "첫 번째 좌표축을 나타내는 표준 단위벡터 e₁"
    ],
    "answer": 0,
    "okMsg": "라그랑주 승수법으로 max b₁ᵀSb₁ (s.t. ‖b₁‖=1)을 풀면 Sb₁ = λ₁b₁ → 최대 고윳값의 고유벡터!",
    "explanationHtml": "이때 투영된 1차원 좌표의 분산 값은 정확히 최대 고윳값 <code>λ₁</code>과 같습니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<code>D</code>차원 데이터를 <code>M</code>차원으로 PCA 압축·복원했을 때, <strong>최소 평균 제곱 재구성 오차</strong> <code>(1/N)∑‖xₙ - x̃ₙ‖₂²</code>와 정확히 같은 값은?",
    "choices": [
      "남긴 상위 M개 고윳값의 합 ∑_{j=1}^M λ_j",
      "버려진 하위 D - M개 고윳값의 합 ∑_{j=M+1}^D λ_j",
      "공분산 행렬의 모든 고윳값을 곱한 행렬식 ∏ λ_j",
      "원본 차원 D와 축소 차원 M의 차이 D - M"
    ],
    "answer": 1,
    "okMsg": "압축 과정에서 버려진 직교 축들의 분산 합 ∑_{j=M+1}^D λ_j가 곧 최소 재구성 오차입니다!",
    "explanationHtml": "따라서 재구성 오차를 최소화하는 것은 최대분산 축 상위 <code>M</code>개를 남기는 것과 완전히 동치입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "PCA로 추출된 주성분 벡터들 <code>b₁, b₂, …, b_M</code> 사이의 기하학적 관계로 항상 옳은 것은?",
    "choices": [
      "서로 같은 방향을 가리키며 선형종속인 평행 벡터들이다",
      "서로 직교하고 길이가 1인 정규직교(Orthonormal) 벡터들이다",
      "인접한 두 주성분 벡터 사이의 사잇각이 정확히 45도를 이룬다",
      "각 주성분 벡터의 유클리드 길이가 해당 고윳값 λᵢ의 제곱과 정확히 같다"
    ],
    "answer": 1,
    "okMsg": "표본 공분산 행렬 S가 대칭행렬이므로 스펙트럼 정리에 의해 주성분 축들은 서로 직교합니다!",
    "explanationHtml": "정규화하여 길이를 1로 맞추므로 직교정사영 행렬이 <code>B Bᵀ</code>로 깔끔히 표현됩니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "PCA의 두 관점인 <strong>최대분산 관점</strong>과 <strong>최소재구성오차 관점</strong>의 결과 비교로 올바른 것은?",
    "choices": [
      "목적함수가 다르므로 서로 다른 방향의 부분공간 축을 찾아낸다",
      "완전히 동일한 주성분(공분산 행렬의 상위 M개 고유벡터)을 찾는다",
      "최대분산 관점만 직교 축을 보장하고 재구성 오차 관점은 비직교 축을 준다",
      "최소재구성오차 관점은 비선형 매핑을 사용하므로 선형변환이 아니다"
    ],
    "answer": 1,
    "okMsg": "전체 분산 = 유지된 분산 + 버려진 분산(재구성 오차)이므로, 분산 최대화 ⇔ 오차 최소화!",
    "explanationHtml": "피타고라스 정리 덕분에 두 목적함수의 합이 상수 <code>tr(S)</code>로 고정되어 있기 때문입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "3차원 데이터의 표본 공분산 행렬 <code>S</code>의 고윳값이 <code>λ₁ = 14, λ₂ = 5, λ₃ = 1</code>일 때, 상위 <code>2</code>개 주성분으로 압축 시 <strong>설명 분산 비율</strong>과 <strong>최소 재구성 오차</strong>는?",
    "choices": [
      "설명 분산 비율 95%, 재구성 오차 1",
      "설명 분산 비율 70%, 재구성 오차 6",
      "설명 분산 비율 95%, 재구성 오차 19",
      "설명 분산 비율 90%, 재구성 오차 2"
    ],
    "answer": 0,
    "okMsg": "전체 분산 14 + 5 + 1 = 20 → 상위 2개 비율 (14 + 5)/20 = 95%, 버려진 오차는 λ₃ = 1!",
    "explanationHtml": "단 1개 차원을 줄이면서 전체 정보(분산)의 95%를 보존할 수 있습니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "2차원 중심화 데이터의 공분산 행렬이 <code>S = [[3, 1], [1, 3]]</code>일 때, 제1주성분 방향(최대 고윳값의 고유벡터)과 그때의 분산 <code>λ₁</code>은?",
    "choices": [
      "방향 (1, 1)/√2, 분산 λ₁ = 4",
      "방향 (1, -1)/√2, 분산 λ₁ = 2",
      "방향 (1, 0), 분산 λ₁ = 3",
      "방향 (0, 1), 분산 λ₁ = 3"
    ],
    "answer": 0,
    "okMsg": "(3 - λ)² - 1 = 0 → λ = 4, 2! 최대 고윳값 λ₁ = 4의 고유벡터는 (1, 1) 방향(정규화 (1, 1)/√2)!",
    "explanationHtml": "<code>S·(1, 1)ᵀ = (4, 4)ᵀ = 4·(1, 1)ᵀ</code>이므로 제1주성분 방향은 <code>45°</code> 대각선입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "PCA에서 원본 데이터 <code>x</code>(<code>D</code>차원)를 상위 <code>M</code>개 정규직교 주성분 행렬 <code>B</code>(<code>D × M</code>)로 압축한 저차원 코드 <code>z</code>와 다시 <code>D</code>차원으로 복원한 벡터 <code>x̃</code>의 식은?",
    "choices": [
      "압축 z = Bᵀ x, 복원 x̃ = B z = B Bᵀ x",
      "압축 z = B x, 복원 x̃ = Bᵀ z",
      "압축 z = B⁻¹ x, 복원 x̃ = z",
      "압축 z = xᵀ x, 복원 x̃ = B"
    ],
    "answer": 0,
    "okMsg": "D×M 행렬 B에 대해 z = Bᵀ x(M차원 압축 코드), 복원 x̃ = B z = B Bᵀ x(D차원 직교정사영)!",
    "explanationHtml": "<code>Bᵀ</code>는 인코더(압축), <code>B</code>는 디코더(복원) 역할을 하는 선형 오토인코더 구조입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "표본 공분산 행렬 <code>S</code>의 고윳값이 <code>λ₁ = 8, λ₂ = 4, λ₃ = 2, λ₄ = 2</code>인 4차원 데이터에서, 전체 분산의 <strong>최소 85% 이상</strong>을 보존하기 위해 필요한 최소 주성분 개수 <code>M</code>은?",
    "choices": [
      "M = 1",
      "M = 2",
      "M = 3",
      "M = 4"
    ],
    "answer": 2,
    "okMsg": "전체 분산 16! M=1: 8/16=50%, M=2: 12/16=75%(부족), M=3: 14/16=87.5%(≥85%) → 최소 M = 3!",
    "explanationHtml": "누적 설명 분산 비율이 목표 임계치(85%)를 처음 넘는 최소 차원 <code>M = 3</code>을 선택합니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "<code>D</code>차원 데이터에서 <code>M = D</code>(모든 주성분을 다 남김)로 PCA를 수행해 <code>z = Bᵀ x</code>로 변환했을 때, 변환된 <code>z</code>의 공분산 행렬 <code>Cov(z)</code>는 어떤 형태가 되는가?",
    "choices": [
      "대각 원소가 λ₁, …, λ_D이고 비대각이 0인 대각행렬 Λ",
      "모든 주대각 원소가 1이고 비대각 원소가 0인 항등행렬 I",
      "모든 주성분 간 상관과 분산이 소거되어 전부 0인 영행렬 0",
      "축만 회전했을 뿐이므로 원래 공분산 행렬 S와 모든 원소가 같다"
    ],
    "answer": 0,
    "okMsg": "Cov(Bᵀx) = Bᵀ S B = Λ (대각행렬)! PCA는 변수 간 상관관계를 완전히 제거(비상관화)합니다!",
    "explanationHtml": "비대각 공분산이 모두 <code>0</code>이 되므로 PCA 변환 후의 각 주성분 좌표들은 서로 선형 무상관이 됩니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "중심화된 데이터 행렬 <code>X</code>(<code>D × N</code>)의 특잇값 분해가 <code>X = U Σ Vᵀ</code>일 때, 표본 공분산 행렬 <code>S = (1/N) X Xᵀ</code>의 주성분(고유벡터)과 고윳값 <code>λᵢ</code>는 각각 무엇과 같은가?",
    "choices": [
      "주성분: U의 열벡터, 고윳값: σᵢ² / N",
      "주성분: V의 열벡터, 고윳값: σᵢ",
      "주성분: U의 열벡터, 고윳값: √σᵢ",
      "주성분: Σ의 열벡터, 고윳값: N · σᵢ"
    ],
    "answer": 0,
    "okMsg": "S = (1/N)(UΣVᵀ)(VΣᵀUᵀ) = U(ΣΣᵀ/N)Uᵀ → 주성분은 U의 열, 고윳값은 σᵢ²/N!",
    "explanationHtml": "공분산 행렬 <code>XXᵀ</code>를 직접 제곱해 만들지 않고 <code>X</code>에 바로 SVD를 걸면 수치 오차가 크게 줄어듭니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "데이터의 차원 <code>D</code>가 표본 개수 <code>N</code>보다 압도적으로 클 때(예: <code>D = 10,000, N = 50</code>), 고차원 PCA 트릭이 먼저 고유분해를 수행하는 작은 행렬은?",
    "choices": [
      "D × D 행렬 (1/N) X Xᵀ",
      "N × N 행렬 (1/N) Xᵀ X",
      "D × N 행렬 X",
      "항등행렬 I"
    ],
    "answer": 1,
    "okMsg": "10,000×10,000 대신 50×50 크기의 (1/N)XᵀX를 먼저 풀어 고유벡터 v를 구한 뒤 Xv로 올립니다!",
    "explanationHtml": "<code>(1/N)XᵀXv = λv</code>의 양변 왼쪽에 <code>X</code>를 곱하면 <code>(1/N)XXᵀ(Xv) = λ(Xv)</code>가 성립합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "임의의 초기 벡터에 공분산 행렬 <code>S</code>를 반복적으로 곱하고 정규화(<code>b ← Sb / ‖Sb‖</code>)하여 제1주성분(최대 고윳값 고유벡터)을 구하는 수치 기법은?",
    "choices": [
      "거듭제곱 반복법(Power Iteration)",
      "그람-슈미트 과정",
      "라그랑주 보간법",
      "역변환 샘플링"
    ],
    "answer": 0,
    "okMsg": "S를 거듭 곱할수록 최대 고윳값 λ₁ 방향의 성분이 압도적으로 커져 제1주성분으로 수렴합니다!",
    "explanationHtml": "전체 고유분해 없이 상위 1~2개 주성분만 빠르게 뽑을 때 매우 유용합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<strong>확률적 PCA(PPCA)</strong>의 잠재변수 생성 모델 <code>x = B z + μ + ε</code>에서, 잡음 분산 <code>σ²</code>가 <code>0</code>에 가까워질 때(<code>σ² → 0</code>) 이 모델은 무엇과 일치하는가?",
    "choices": [
      "단순 평균 계산",
      "고전적인 주성분분석(PCA)",
      "이항분포",
      "K-겹 교차검증"
    ],
    "answer": 1,
    "okMsg": "관측 잡음 σ² → 0 극한에서 PPCA의 최대우도해는 고전적 PCA 부분공간으로 정확히 수렴합니다!",
    "explanationHtml": "PPCA는 고전 PCA에 확률 분포를 부여해 결측치 복원, 샘플 생성, 베이지안 모델 선택까지 가능하게 합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>D = 200</code>차원 데이터지만 표본 개수가 <code>N = 50</code>개뿐인 중심화 데이터 행렬 <code>X</code>가 가질 수 있는 0이 아닌 주성분(고윳값)의 최대 개수는?",
    "choices": [
      "200개",
      "50개 이하 (정확히는 중심화로 평균 자유도 1이 빠져 최대 N - 1 = 49개)",
      "100개",
      "250개"
    ],
    "answer": 1,
    "okMsg": "중심화된 N개 점은 항상 (N - 1)차원 이하의 아핀공간에 놓이므로 0이 아닌 고윳값은 최대 N - 1 = 49개입니다!",
    "explanationHtml": "<code>rank(X) ≤ min(D, N - 1)</code>이므로 표본 수보다 많은 주성분은 나올 수 없습니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "표본 수 <code>N = 10</code>인 중심화 데이터 행렬 <code>X</code>의 특잇값이 <code>σ₁ = 10, σ₂ = 4</code>일 때, 표본 공분산 행렬 <code>S = (1/N) X Xᵀ</code>의 상위 두 고윳값 <code>λ₁, λ₂</code>는?",
    "choices": [
      "λ₁ = 10, λ₂ = 1.6",
      "λ₁ = 100, λ₂ = 16",
      "λ₁ = 1, λ₂ = 0.4",
      "λ₁ = 20, λ₂ = 8"
    ],
    "answer": 0,
    "okMsg": "λᵢ = σᵢ² / N → λ₁ = 100 / 10 = 10, λ₂ = 16 / 10 = 1.6!",
    "explanationHtml": "특잇값 제곱을 표본 수 <code>N = 10</code>으로 나누면 공분산 행렬의 고윳값이 바로 얻어집니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "고차원 PCA 트릭에서 <code>(1/N) Xᵀ X v = λ v</code>를 만족하는 <code>N</code>차원 단위 고유벡터 <code>v</code>를 구했다. 이를 원래 <code>D</code>차원 공간의 정규화된 주성분 <code>u</code>로 변환하는 올바른 식은?",
    "choices": [
      "u = X v / ‖X v‖₂",
      "u = Xᵀ v / ‖Xᵀ v‖₂",
      "u = v / λ",
      "u = X + v"
    ],
    "answer": 0,
    "okMsg": "X(D×N)에 v(N×1)를 곱해 D차원 벡터 Xv를 만든 뒤 자기 노름으로 나누어 단위벡터화합니다!",
    "explanationHtml": "<code>(1/N)XXᵀ(Xv) = λ(Xv)</code>이므로 <code>Xv</code>는 <code>S</code>의 고유벡터이며 <code>‖Xv‖₂ = √(Nλ)</code>로 나누면 단위벡터가 됩니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "특징 1은 단위 <code>km</code>(값 0~5), 특징 2는 단위 <code>mm</code>(값 0~5,000,000)로 스케일이 100만 배 차이 나는 데이터에 <strong>표준화 없이</strong> PCA를 바로 돌리면 발생하는 문제는?",
    "choices": [
      "PCA가 단위 차이를 자동 보정하므로 두 특징이 동등한 비중으로 반영된다",
      "분산이 압도적으로 큰 특징 2(mm)가 제1주성분을 거의 독점해 왜곡된다",
      "단위 불균형 때문에 표본 공분산 행렬의 모든 고윳값이 0으로 붕괴한다",
      "행렬 원소의 크기 차이가 커서 특잇값 분해(SVD) 자체가 존재하지 않게 된다"
    ],
    "answer": 1,
    "okMsg": "PCA는 분산을 최대화하므로 단위가 큰 변수가 주성분을 독점합니다! 단위가 다르면 반드시 표준화(분산 1 맞추기)가 필요합니다.",
    "explanationHtml": "단위를 맞춘 뒤 PCA를 돌리면 상관행렬 기반의 공정한 주성분을 얻을 수 있습니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "<code>X</code>의 <code>N × N</code> 행렬 <code>(1/N) Xᵀ X</code>의 고유벡터 <code>v</code>가 단위벡터(<code>‖v‖₂ = 1</code>)이고 고윳값이 <code>λ &gt; 0</code>일 때, 벡터 <code>Xv</code>의 노름 <code>‖Xv‖₂</code>의 값은?",
    "choices": [
      "√λ",
      "√(Nλ)",
      "Nλ",
      "λ / N"
    ],
    "answer": 1,
    "okMsg": "‖Xv‖₂² = vᵀ Xᵀ X v = vᵀ (Nλ v) = Nλ(vᵀv) = Nλ → ‖Xv‖₂ = √(Nλ)!",
    "explanationHtml": "따라서 정규화된 <code>D</code>차원 주성분 벡터는 <code>u = (1 / √(Nλ)) X v</code>로 정확히 계산됩니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "확률적 PCA 모델 <code>z ~ N(0, I)</code>, <code>x | z ~ N(Bz + μ, σ² I)</code>에서 잠재변수 <code>z</code>를 적분(주변화)하여 얻은 관측 데이터 <code>x</code>의 주변분포 <code>p(x)</code>는?",
    "choices": [
      "N(x | μ, B Bᵀ + σ² I)",
      "N(x | 0, σ² I)",
      "N(x | B μ, Bᵀ B)",
      "균등분포"
    ],
    "answer": 0,
    "okMsg": "E[Bz + μ + ε] = μ, Cov(Bz + ε) = B·I·Bᵀ + σ²I = B Bᵀ + σ²I → N(x | μ, B Bᵀ + σ² I)!",
    "explanationHtml": "가우시안의 선형변환과 독립 합 성질로 관측 공분산이 저랭크 구조 <code>BBᵀ</code>와 등방성 잡음 <code>σ²I</code>의 합으로 나타납니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "<code>K</code>개 성분을 갖는 <strong>가우시안 혼합 모델(GMM)</strong>의 확률밀도함수 <code>p(x | θ) = ∑<sub>k=1</sub><sup>K</sup> π<sub>k</sub> N(x | μ<sub>k</sub>, Σ<sub>k</sub>)</code>에서 혼합 계수 <code>π<sub>k</sub></code>가 반드시 만족해야 하는 조건은?",
    "choices": [
      "π_k ≥ 0 이고 ∑_{k=1}^K π_k = 1",
      "π_k는 음수를 포함한 임의의 실수",
      "π_k > 0 이고 ∑_{k=1}^K π_k = K",
      "모든 k에 대해 π_k = 1 / N"
    ],
    "answer": 0,
    "okMsg": "전체 확률밀도의 적분이 1이 되려면 혼합 계수 π_k는 0 이상이고 합이 정확히 1이어야 합니다!",
    "explanationHtml": "<code>π<sub>k</sub></code>는 잠재 클러스터 <code>k</code>가 선택될 사전확률 <code>P(z = k)</code>를 의미합니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "GMM에서 <strong>책임도(Responsibility) <code>r<sub>nk</sub></code></strong>의 정확한 확률적 의미는?",
    "choices": [
      "데이터 xₙ이 k번째 성분에서 생성되었을 사후확률 P(zₙ = k | xₙ)",
      "k번째 가우시안 클러스터에 속한 모든 데이터 점들의 산술 평균값 μ_k",
      "혼합 모델 전체를 학습하는 데 투입된 총 관측 데이터 샘플의 개수 N",
      "데이터 점 xₙ과 좌표 공간의 원점 사이의 유클리드 노름 거리 값 ‖xₙ‖₂"
    ],
    "answer": 0,
    "okMsg": "베이즈 정리로 구한 사후확률 r_nk = P(zₙ = k | xₙ)가 바로 k번째 가우시안이 xₙ에 대해 지는 책임도입니다!",
    "explanationHtml": "한 데이터 점 <code>xₙ</code>에 대해 모든 클러스터 책임도의 합은 항상 <code>∑<sub>k</sub> r<sub>nk</sub> = 1</code>입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "GMM의 로그우도 최대화가 단일 가우시안과 달리 <strong>단번에 닫힌 해(Closed-Form)로 풀리지 않는</strong> 수학적 이유는?",
    "choices": [
      "다변량 가우시안 밀도함수가 극점 부근에서 미분 불가능하기 때문이다",
      "로그(ln) 안에 덧셈(∑)이 들어 있어 매개변수와 책임도가 얽히기 때문이다",
      "가우시안 혼합 모델은 입력 데이터가 1차원 실수일 때만 닫힌 해를 갖기 때문이다",
      "혼합 공분산 행렬의 행렬식이 0이 되어 역행렬 계산이 불가능하기 때문이다"
    ],
    "answer": 1,
    "okMsg": "ln(∑ π_k N_k)처럼 로그 안에 합이 갇혀 있어 ln과 exp가 바로 상쇄되지 않습니다!",
    "explanationHtml": "이 순환 의존성(닭과 달걀 문제)을 풀기 위해 E-step과 M-step을 번갈아 돌리는 EM 알고리즘을 사용합니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "GMM이 K-평균(K-Means) 군집화와 비교해 갖는 두 가지 대표적인 장점은?",
    "choices": [
      "확률적 소프트 할당(책임도)과 공분산 Σ_k로 타원형 클러스터를 표현한다",
      "EM 반복 없이 단일 행렬 연산으로 단 1스텝 만에 전역 최적해에 도달한다",
      "모델이 데이터 밀도를 보고 최적의 클러스터 개수 K를 자동으로 결정한다",
      "가우시안 꼬리 분포 덕분에 극단적인 이상치 데이터에 영향을 받지 않는다"
    ],
    "answer": 0,
    "okMsg": "GMM은 확률적 소프트 할당과 타원형 공분산 표현력을 모두 갖춘 생성 밀도 모델입니다!",
    "explanationHtml": "K-평균은 모든 공분산을 <code>σ²I</code>(<code>σ → 0</code>)로 고정한 GMM의 특수한 극한 경우로 볼 수 있습니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "GMM 최대우도추정에서 가우시안 성분 하나가 데이터 점 하나 위에 정확히 놓이고 분산 <code>σ<sub>k</sub>² → 0</code>으로 붕괴할 때 발생하는 현상은?",
    "choices": [
      "로그우도가 +∞로 발산하는 특이성(Singularity) 문제가 생긴다",
      "해당 성분의 확률 밀도가 0으로 수렴해 전체 로그우도도 0이 된다",
      "가장 뾰족한 봉우리를 찾았으므로 자동으로 전역 최적해에 도달한다",
      "나머지 클러스터가 균등하게 재분배되어 모든 혼합 계수 π_k가 같아진다"
    ],
    "answer": 0,
    "okMsg": "분산이 0으로 붕괴하면 해당 점의 밀도가 무한대로 치솟아 모델이 망가지는 특이성(Singularity) 문제가 생깁니다!",
    "explanationHtml": "실전에서는 공분산 행렬 대각선에 작은 양수 <code>εI</code>를 더하거나 베이지안 사전분포를 걸어 방지합니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "2성분 GMM에서 <code>π₁ = 0.5, π₂ = 0.5</code>이고 어떤 점 <code>x</code>에서 각 가우시안 밀도가 <code>N₁(x) = 0.3</code>, <code>N₂(x) = 0.1</code>일 때, 1번 성분의 책임도 <code>r<sub>1</sub></code>은?",
    "choices": [
      "0.25",
      "0.50",
      "0.75",
      "0.90"
    ],
    "answer": 2,
    "okMsg": "r₁ = (0.5 × 0.3) / (0.5 × 0.3 + 0.5 × 0.1) = 0.15 / 0.20 = 0.75!",
    "explanationHtml": "나머지 2번 성분의 책임도는 <code>1 - 0.75 = 0.25</code>입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "2성분 GMM에서 <code>π₁ = 0.2, π₂ = 0.8</code>이고 어떤 점 <code>x</code>에서 <code>N₁(x) = 0.4</code>, <code>N₂(x) = 0.1</code>일 때, 1번 성분의 책임도 <code>r<sub>1</sub></code>은?",
    "choices": [
      "0.2",
      "0.5",
      "0.6",
      "0.8"
    ],
    "answer": 1,
    "okMsg": "분자 0.2 × 0.4 = 0.08, 분모 0.08 + 0.8 × 0.1 = 0.16 → r₁ = 0.08 / 0.16 = 0.5!",
    "explanationHtml": "1번의 밀도가 4배 높지만 사전 혼합 계수 <code>π₂</code>가 4배 커서 두 성분의 책임도가 정확히 <code>0.5 : 0.5</code>로 비깁니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "책임도 <code>r<sub>nk</sub></code>가 주어졌을 때, <code>k</code>번째 가우시안 성분에 할당된 <strong>유효 데이터 수 <code>N<sub>k</sub></code></strong>와 갱신된 평균 <code>μ<sub>k</sub></code>의 공식은?",
    "choices": [
      "N_k = ∑_n r_nk, μ_k = (1 / N_k) ∑_n r_nk x_n",
      "N_k = N / K, μ_k = (1 / N) ∑_n x_n",
      "N_k = ∑_n x_n, μ_k = (1 / K) ∑_n r_nk",
      "N_k = K · π_k, μ_k = ∑_n π_k x_n"
    ],
    "answer": 0,
    "okMsg": "각 데이터 점 xₙ에 책임도 r_nk를 가중치로 곱해 평균 낸 가중평균이 새 평균 μ_k입니다!",
    "explanationHtml": "혼합 계수도 유효 비율 <code>π<sub>k</sub> = N<sub>k</sub> / N</code>으로 직관적으로 갱신됩니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "<code>D</code>차원 데이터에 대해 <code>K</code>개 성분의 완전 공분산(Full Covariance) GMM을 학습할 때, 추정해야 할 총 독립 매개변수 개수(혼합 계수 + 평균 + 대칭 공분산)는?",
    "choices": [
      "(K - 1) + K·D + K·D(D + 1)/2",
      "K + K·D + K·D²",
      "K·D",
      "D(D + 1)/2"
    ],
    "answer": 0,
    "okMsg": "혼합 계수(합=1 제약으로 K - 1개) + 평균(K·D개) + 대칭 공분산 행렬(각 D(D+1)/2개씩 K개)!",
    "explanationHtml": "차원 <code>D</code>가 크면 공분산 파라미터가 <code>O(KD²)</code>로 폭증하므로 PCA로 차원을 먼저 줄이거나 대각 공분산을 씁니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "<code>1</code>차원 2성분 GMM <code>0.5 N(x | 0, 1) + 0.5 N(x | 4, 1)</code>의 전체 평균 <code>E[X]</code>와 전체 분산 <code>Var(X)</code>는 각각?",
    "choices": [
      "평균 2, 분산 1",
      "평균 2, 분산 5",
      "평균 4, 분산 2",
      "평균 2, 분산 4"
    ],
    "answer": 1,
    "okMsg": "전체 평균 = 0.5(0) + 0.5(4) = 2! 전체 분산 = 평균 내 분산(1) + 평균 간 분산(0.5·(-2)² + 0.5·2² = 4) = 1 + 4 = 5!",
    "explanationHtml": "전체 분산 법칙 <code>Var(X) = E[Var(X|Z)] + Var(E[X|Z]) = 1 + 4 = 5</code>로 두 봉우리가 떨어져 있을수록 전체 분산이 커집니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "GMM 학습을 위한 <strong>EM(Expectation-Maximization) 알고리즘</strong>의 두 단계가 수행하는 역할로 올바른 것은?",
    "choices": [
      "E-Step: 책임도 r_nk 계산 / M-Step: 책임도 고정 후 μ_k, Σ_k, π_k 갱신",
      "E-Step: 평균 μ_k와 공분산 갱신 / M-Step: 이상치 데이터 삭제",
      "E-Step: 공분산 고윳값 계산 / M-Step: 설계 행렬의 유사역행렬 계산",
      "E-Step: 학습률 γ 점진적 증가 / M-Step: 모멘텀 계수 0으로 초기화"
    ],
    "answer": 0,
    "okMsg": "E-Step은 잠재변수의 기댓값(책임도 r_nk) 계산, M-Step은 그 책임도로 파라미터를 최대화 갱신합니다!",
    "explanationHtml": "이 두 단계를 로그우도 변화량이 임계값 이하가 될 때까지 반복합니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "EM 알고리즘을 반복 수행할 때, 관측 데이터의 로그우도 <code>L(θ<sup>(t)</sup>)</code>의 변화에 대해 수학적으로 항상 보장되는 성질은?",
    "choices": [
      "경사하강법과 마찬가지로 매 반복마다 로그우도가 단조롭게 감소한다",
      "매 반복마다 감소하지 않고 같거나 커진다 (L(θ^(t+1)) ≥ L(θ^(t)))",
      "확률적 근사 때문에 로그우도가 무작위로 오르내리며 진동을 반복한다",
      "볼록성 덕분에 초기값과 무관하게 단 1스텝 만에 전역 최댓값에 도달한다"
    ],
    "answer": 1,
    "okMsg": "증거 하한(ELBO)을 매 스텝 끌어올리므로 로그우도의 단조 증가가 100% 수학적으로 보장됩니다!",
    "explanationHtml": "단, 비볼록 지형이므로 전역 최댓값이 아닌 지역 최댓값에 수렴할 수 있습니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "EM 알고리즘이 비볼록 지형 때문에 <strong>지역 최댓값(Local Maximum)</strong>에 갇히는 문제를 완화하기 위한 실전 전략은?",
    "choices": [
      "대칭성을 유지하기 위해 모든 클러스터의 초기 평균을 전부 0으로 맞추어 시작한다",
      "K-평균으로 초기화하거나 여러 무작위 초기값으로 돌려 최고 로그우도를 택한다",
      "지역 최댓값에서 빠져나오기 위해 책임도를 구하는 E-Step을 건너뛴다",
      "모델 복잡도를 줄이기 위해 각 클러스터마다 대표 데이터 1개씩만 남긴다"
    ],
    "answer": 1,
    "okMsg": "K-평균 초기화 또는 다중 랜덤 재시작(Multi-start)이 EM 알고리즘의 표준 실전 해법입니다!",
    "explanationHtml": "초기화가 좋으면 수렴 속도도 빨라지고 더 높은 로그우도 해를 찾을 확률이 커집니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "EM 알고리즘의 M-Step에서 <code>k</code>번째 가우시안 성분의 혼합 계수 <code>π<sub>k</sub></code>를 갱신하는 공식은? (단, <code>N<sub>k</sub> = ∑<sub>n=1</sub><sup>N</sup> r<sub>nk</sub></code>)",
    "choices": [
      "π_k = N_k / N",
      "π_k = N / N_k",
      "π_k = 1 / K",
      "π_k = N_k · N"
    ],
    "answer": 0,
    "okMsg": "k번째 성분이 책임지는 유효 데이터 수 N_k를 전체 데이터 수 N으로 나눈 비율 N_k / N!",
    "explanationHtml": "모든 <code>k</code>에 대해 <code>∑ N<sub>k</sub> = N</code>이므로 갱신된 혼합 계수 합도 자동으로 <code>1</code>이 됩니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "EM 알고리즘의 단조 증가 성질을 증명할 때, 로그 안의 덧셈(기댓값)을 로그 바깥으로 꺼내 하한(ELBO)을 만드는 핵심 부등식은?",
    "choices": [
      "삼각부등식",
      "옌센 부등식(Jensen's Inequality)",
      "코시-슈바르츠 부등식",
      "베르누이 부등식"
    ],
    "answer": 1,
    "okMsg": "오목 함수 ln(·)에 대한 옌센 부등식 ln(E[X]) ≥ E[ln X]가 ELBO 하한을 만들어 냅니다!",
    "explanationHtml": "E-Step은 이 하한을 현재 점에서 실제 로그우도에 딱 접하게 밀착시키고, M-Step은 하한을 최대화합니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "1차원 데이터 <code>x₁ = 2, x₂ = 6, x₃ = 10</code>에 대해 1번 클러스터의 책임도가 각각 <code>r₁₁ = 0.5, r₂₁ = 0.5, r₃₁ = 0.0</code>일 때, M-Step으로 갱신된 1번 클러스터의 유효 데이터 수 <code>N₁</code>과 새 평균 <code>μ₁</code>은?",
    "choices": [
      "N₁ = 1.0, μ₁ = 4.0",
      "N₁ = 1.5, μ₁ = 6.0",
      "N₁ = 1.0, μ₁ = 6.0",
      "N₁ = 2.0, μ₁ = 4.0"
    ],
    "answer": 0,
    "okMsg": "N₁ = 0.5 + 0.5 + 0.0 = 1.0 → μ₁ = (0.5×2 + 0.5×6 + 0×10) / 1.0 = (1 + 3) / 1 = 4.0!",
    "explanationHtml": "책임도가 0인 <code>x₃ = 10</code>은 1번 클러스터 평균 갱신에 전혀 영향을 주지 않습니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "위 문제(<code>x₁ = 2, x₂ = 6, x₃ = 10</code>, <code>r₁₁ = 0.5, r₂₁ = 0.5, r₃₁ = 0.0</code>, <code>N₁ = 1.0, μ₁ = 4.0</code>)에서 M-Step으로 갱신된 1번 클러스터의 분산 <code>σ₁²</code>과 혼합 계수 <code>π₁</code>은?",
    "choices": [
      "σ₁² = 4.0, π₁ = 1/3",
      "σ₁² = 2.0, π₁ = 1/3",
      "σ₁² = 4.0, π₁ = 1/2",
      "σ₁² = 8.0, π₁ = 1/3"
    ],
    "answer": 0,
    "okMsg": "σ₁² = [0.5(2-4)² + 0.5(6-4)²] / 1.0 = (2 + 2) / 1 = 4.0, π₁ = N₁ / N = 1 / 3!",
    "explanationHtml": "분산 역시 새 평균 <code>μ₁ = 4.0</code>과의 제곱 편차를 책임도로 가중평균해 구합니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "K-평균(K-Means) 군집화 알고리즘은 EM 알고리즘의 어떤 특수한 경우로 해석할 수 있는가?",
    "choices": [
      "공분산을 σ²I로 고정하고 σ → 0 극한으로 책임도가 0/1(하드 할당)이 된 경우",
      "혼합 모델의 클러스터 개수 K를 1로 고정해 단일 가우시안으로 추정한 경우",
      "각 클러스터의 공분산 크기가 무한대로 발산해 모든 점의 책임도가 균등해진 경우",
      "매개변수 갱신 단계인 M-Step을 생략하고 E-Step의 책임도만 반복 계산하는 경우"
    ],
    "answer": 0,
    "okMsg": "σ → 0 극한에서는 가장 가까운 중심의 책임도만 1, 나머지는 0이 되어 K-평균의 할당·중심 갱신과 정확히 일치합니다!",
    "explanationHtml": "그래서 K-평균의 '할당 단계'가 하드 E-Step, '중심 이동 단계'가 하드 M-Step에 대응됩니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "잠재변수 <code>z</code>에 대한 임의의 분포 <code>q(z)</code>를 도입해 로그우도를 <code>ln p(x | θ) = ELBO(q, θ) + KL(q(z) ‖ p(z | x, θ))</code>로 분해할 때, <strong>E-Step</strong>이 KL 발산을 <code>0</code>으로 만들어 하한을 실제 로그우도에 밀착시키는 최적의 <code>q(z)</code> 선택은?",
    "choices": [
      "q(z) = p(z) (잠재변수의 사전분포)",
      "q(z) = p(z | x, θ) (정확한 사후분포, 책임도)",
      "q(z) = 1 / K (모든 성분에 동일한 균등분포)",
      "q(z) = p(x | θ) (관측 데이터의 주변우도)"
    ],
    "answer": 1,
    "okMsg": "KL(q ‖ p) ≥ 0이며 등호는 오직 q(z) = p(z | x, θ)일 때 성립하므로, E-Step에서 KL = 0이 됩니다!",
    "explanationHtml": "이후 M-Step에서 <code>q</code>를 고정한 채 <code>ELBO(q, θ)</code>를 키우면 <code>KL ≥ 0</code>이므로 실제 로그우도도 반드시 그 이상 증가합니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "GMM의 <code>K</code>개 성분을 모두 학습한 뒤, 새로운 데이터 <code>x<sub>new</sub></code>가 정상 데이터 분포에서 크게 벗어난 <strong>이상치(Anomaly)</strong>인지 판별하는 가장 자연스러운 기준은?",
    "choices": [
      "혼합 밀도 p(x_new | θ)가 임계값 τ 미만일 때 이상치로 판정한다",
      "새로운 데이터와 가장 가까운 클러스터의 인덱스 번호 k가 홀수일 때 판정한다",
      "모든 클러스터에 대한 책임도의 총합 ∑ r_k가 1보다 크게 계산될 때 판정한다",
      "새로운 데이터 벡터 x_new가 첫 번째 클러스터의 평균 벡터 μ₁과 일치할 때 판정한다"
    ],
    "answer": 0,
    "okMsg": "GMM은 생성 밀도 추정 모델이므로 어느 봉우리에도 속하지 않는 이상치는 전체 밀도 p(x_new | θ)가 극도로 낮게 나옵니다!",
    "explanationHtml": "실전에서는 수치 안정성을 위해 로그 밀도 <code>ln p(x<sub>new</sub> | θ) &lt; τ'</code> 기준으로 이상치를 탐지합니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "SVM이 두 클래스를 가르는 수많은 직선(초평면) 중 단 하나의 최적 초평면을 고르는 핵심 기준은?",
    "choices": [
      "좌표 공간의 원점을 통과하면서 절편 b = 0을 만족하는 초평면",
      "가장 가까운 양쪽 데이터 점들과의 거리(마진)를 최대화하는 초평면",
      "모든 축에 대해 법선벡터의 기울기가 0으로 유지되는 수평 초평면",
      "양성·음성 전체 데이터 점들의 산술 평균 벡터 μ를 지나는 초평면"
    ],
    "answer": 1,
    "okMsg": "SVM은 양쪽 클래스 사이의 안전 여백(마진)을 최대화하여 일반화 성능을 극대화합니다!",
    "explanationHtml": "마진이 넓을수록 새 테스트 데이터가 약간 흔들려도 오분류될 위험이 줄어듭니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "표준 스케일(<code>yₙ(wᵀxₙ + b) ≥ 1</code>)로 정규화된 하드마진 SVM에서 초평면 양쪽 경계선 사이의 <strong>전체 마진 폭(도로 폭)</strong>은?",
    "choices": [
      "‖w‖₂",
      "1 / ‖w‖₂",
      "2 / ‖w‖₂",
      "‖w‖₂² / 2"
    ],
    "answer": 2,
    "okMsg": "초평면에서 한쪽 경계선까지가 1/‖w‖₂이므로 양쪽 경계선 사이의 전체 폭은 2 / ‖w‖₂!",
    "explanationHtml": "따라서 마진 폭을 최대화하는 것은 <code>(1/2)‖w‖₂²</code>을 최소화하는 것과 완전히 동치입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "하드마진 원문제(Primal) SVM의 최적화 수식으로 올바른 것은?",
    "choices": [
      "min (1/2)‖w‖₂²  s.t.  yₙ(wᵀxₙ + b) ≥ 1",
      "max (1/2)‖w‖₂²  s.t.  yₙ(wᵀxₙ + b) ≤ 1",
      "min ‖w‖₁  s.t.  wᵀxₙ = 0",
      "min b²  s.t.  yₙ = 1"
    ],
    "answer": 0,
    "okMsg": "볼록 이차 목적함수 (1/2)‖w‖₂²을 선형 부등식 제약 yₙ(wᵀxₙ + b) ≥ 1 아래에서 최소화합니다!",
    "explanationHtml": "볼록 최적화 문제이므로 지역 최솟값 함정 없이 유일한 전역 최적해가 보장됩니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "SVM에서 마진 경계선 <code>yₙ(wᵀxₙ + b) = 1</code> 위에 정확히 놓여 최적 초평면의 위치를 결정짓는 핵심 데이터 점들을 무엇이라 부르는가?",
    "choices": [
      "이상치(Outlier)",
      "서포트 벡터(Support Vector)",
      "고유벡터(Eigenvector)",
      "중심점(Centroid)"
    ],
    "answer": 1,
    "okMsg": "마진 경계선을 떠받치는 소수의 최전방 점들이 바로 서포트 벡터(Support Vector)입니다!",
    "explanationHtml": "서포트 벡터가 아닌 멀리 떨어진 점들은 제거해도 최적 초평면이 전혀 변하지 않습니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "하드마진(Hard-Margin) SVM이 해를 찾지 못하고 실패하는 상황은?",
    "choices": [
      "데이터가 선형 분리 불가능(겹침·이상치)할 때",
      "두 클래스가 완벽히 선형 분리 가능할 때",
      "입력 특징의 차원이 3차원 이상으로 커질 때",
      "훈련 데이터의 전체 샘플 개수가 짝수일 때"
    ],
    "answer": 0,
    "okMsg": "하드마진은 모든 점이 yₙ(wᵀxₙ + b) ≥ 1을 100% 만족해야 하므로, 단 1개라도 겹치면 실행 가능 해가 없습니다!",
    "explanationHtml": "이 한계를 넘기 위해 약간의 위반을 허용하는 소프트 마진(Soft-Margin) SVM을 도입합니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "분리 초평면이 <code>3x₁ + 4x₂ - 10 = 0</code>(즉 <code>w = (3, 4)ᵀ, b = -10</code>)일 때, 이 초평면의 전체 마진 폭 <code>2 / ‖w‖₂</code>는?",
    "choices": [
      "0.2",
      "0.4",
      "2.0",
      "5.0"
    ],
    "answer": 1,
    "okMsg": "‖w‖₂ = √(3² + 4²) = 5 → 전체 마진 폭 2 / 5 = 0.4!",
    "explanationHtml": "반쪽 마진은 <code>1/5 = 0.2</code>, 양쪽 경계선 사이 전체 폭은 <code>2/5 = 0.4</code>입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "양성 점 <code>x₁ = (3, 3)</code>(<code>y₁ = +1</code>)과 음성 점 <code>x₂ = (1, 1)</code>(<code>y₂ = -1</code>) 단 두 점만 주어졌을 때, 하드마진 SVM의 최적 초평면과 반쪽 마진 <code>r</code>은?",
    "choices": [
      "초평면 x₁ + x₂ = 4, 반쪽 마진 √2",
      "초평면 x₁ - x₂ = 0, 반쪽 마진 1",
      "초평면 x₁ + x₂ = 2, 반쪽 마진 2",
      "초평면 x₁ = 2, 반쪽 마진 1"
    ],
    "answer": 0,
    "okMsg": "두 점의 중점 (2, 2)를 지나고 (2, 2)에 수직인 직선 x₁ + x₂ = 4! 두 점 사이 거리 2√2의 절반인 √2가 반쪽 마진!",
    "explanationHtml": "<code>w = (1/2, 1/2), b = -2</code>일 때 두 점에서 <code>±1</code>이 되며 <code>1/‖w‖₂ = √2</code>입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "하드마진 SVM의 최적 초평면이 이미 결정된 상태에서, 마진 바깥쪽 멀리(<code>yₙ(wᵀxₙ + b) = 5 &gt; 1</code>)에 있는 데이터 점 10개를 삭제하고 다시 학습하면 최적 초평면은 어떻게 변하는가?",
    "choices": [
      "전혀 변하지 않고 완전히 그대로 유지된다",
      "원점으로 이동한다",
      "마진 폭이 절반으로 줄어든다",
      "기울기가 90도 회전한다"
    ],
    "answer": 0,
    "okMsg": "마진 경계(yₙ(wᵀxₙ + b) = 1)에 걸린 서포트 벡터만 초평면을 결정하므로, 멀리 떨어진 점들을 지워도 초평면은 불변입니다!",
    "explanationHtml": "KKT 상보적 여유성에 의해 비활성 제약(<code>&gt; 1</code>)의 라그랑주 승수가 <code>0</code>이기 때문입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "초평면 <code>wᵀx + b = 0</code>에서 <code>w = (1, 1)ᵀ, b = -2</code>일 때, 점 <code>x = (3, 3)ᵀ</code>에서 초평면까지의 수직 거리 <code>|wᵀx + b| / ‖w‖₂</code>는?",
    "choices": [
      "√2",
      "2√2",
      "4",
      "4√2"
    ],
    "answer": 1,
    "okMsg": "|1(3) + 1(3) - 2| / √(1² + 1²) = 4 / √2 = 2√2!",
    "explanationHtml": "점과 직선 사이의 거리 공식 <code>|ax₁ + bx₂ + c| / √(a² + b²)</code>의 <code>n</code>차원 일반화입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "초평면 방정식 <code>wᵀx + b = 0</code>에서 <code>w</code>와 <code>b</code>에 동시에 양수 <code>3</code>을 곱해 <code>(3w)ᵀx + 3b = 0</code>으로 바꾸어도 기하학적 초평면은 같다. 그럼에도 SVM이 <code>min ‖w‖₂</code> 앞에 <strong><code>yₙ(wᵀxₙ + b) ≥ 1</code></strong>이라는 상수 <code>1</code> 제약을 반드시 거는 이유는?",
    "choices": [
      "제약 없이 ‖w‖₂만 최소화하면 w = 0으로 붕괴하므로 스케일을 1로 고정한다",
      "법선벡터 w의 모든 성분이 소수점 없는 정확한 정수로 떨어지게 만들기 위해서이다",
      "초평면 방정식에서 절편 항 b를 0으로 소거해 원점을 지나도록 강제하기 위해서이다",
      "제약 조건을 추가해 최적화 반복 속도를 의도적으로 늦추고 과적합을 막기 위해서이다"
    ],
    "answer": 0,
    "okMsg": "스케일 자유도를 고정하지 않으면 w → 0으로 무한히 작아져 버리므로, 가장 가까운 점의 함수값 크기를 1로 고정해 유일한 최적화 문제로 만듭니다!",
    "explanationHtml": "이 스케일 정규화 덕분에 반쪽 마진이 깔끔하게 <code>1 / ‖w‖₂</code>로 표현됩니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "소프트 마진 SVM에서 도입하는 <strong>슬랙 변수(Slack Variable) <code>ξₙ ≥ 0</code></strong>의 값에 따른 데이터 점의 상태 해석으로 옳은 것은?",
    "choices": [
      "ξₙ = 0: 정상 / 0 < ξₙ ≤ 1: 마진 내부(정분류) / ξₙ > 1: 오분류",
      "ξₙ = 0: 초평면 너머 오분류 / 0 < ξₙ ≤ 1: 경계 위 / ξₙ > 1: 완벽 정상",
      "슬랙 변수 ξₙ는 마진 바깥일수록 큰 음수 값을 가지며 오분류일 때 0이 된다",
      "슬랙 변수 ξₙ는 입력 데이터의 유효 차원 수와 동일한 양의 정수로 고정된다"
    ],
    "answer": 0,
    "okMsg": "ξₙ = 0이면 마진 밖 안전, 0 < ξₙ ≤ 1이면 마진 안쪽, ξₙ > 1이면 반대편으로 넘어간 오분류입니다!",
    "explanationHtml": "제약 <code>yₙ(wᵀxₙ + b) ≥ 1 - ξₙ</code>에서 <code>yₙf(xₙ) &lt; 0</code>(오분류)이려면 <code>ξₙ &gt; 1</code>이어야 합니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "소프트 마진 SVM의 목적함수 <code>(1/2)‖w‖₂² + C ∑ ξₙ</code>에서 규제 하이퍼파라미터 <strong><code>C</code>를 매우 크게</strong> 설정할 때 나타나는 경향은?",
    "choices": [
      "마진 위반 벌점이 커져 하드마진에 가까워지고 과적합 위험이 커진다",
      "대부분의 마진 위반을 너그럽게 허용해 마진이 넓어지고 과소적합이 심해진다",
      "규제 강도가 약해지면서 법선벡터 w가 영벡터 0으로 수렴해 분류가 멈춘다",
      "슬랙 변수가 큰 순서대로 훈련 데이터의 절반을 자동으로 제거해 학습한다"
    ],
    "answer": 0,
    "okMsg": "C → ∞이면 ξₙ > 0에 무한 벌점이 붙어 하드마진 SVM이 되며, 이상치 하나에도 민감해집니다!",
    "explanationHtml": "반대로 <code>C</code>가 작으면 약간의 위반을 허용하며 넓고 부드러운 마진을 찾습니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "소프트 마진 SVM과 수학적으로 동치인 <strong>힌지 손실(Hinge Loss)</strong> 함수의 정의는?",
    "choices": [
      "max(0, 1 - y·f(x))",
      "(y - f(x))²",
      "-ln(σ(y·f(x)))",
      "|y - f(x)|"
    ],
    "answer": 0,
    "okMsg": "y·f(x) ≥ 1이면 손실 0, 그보다 작으면 1 - y·f(x)만큼 선형 벌점을 주는 max(0, 1 - y·f(x))!",
    "explanationHtml": "경첩(Hinge)처럼 <code>y·f(x) = 1</code> 지점에서 꺾이는 모양에서 이름이 유래했습니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "쌍대(Dual) SVM에서 라그랑주 승수 <code>αₙ</code>을 구한 뒤 법선벡터 <code>w</code>를 복원하는 식 <code>w = ∑<sub>n=1</sub><sup>N</sup> αₙ yₙ xₙ</code>에서 실제로 합에 기여(<code>αₙ &gt; 0</code>)하는 점들은?",
    "choices": [
      "전체 훈련 데이터 N개 전부가 동일한 가중치로 합에 기여한다",
      "마진 경계선 위 또는 마진 안쪽·오분류 서포트 벡터들만 기여한다",
      "초평면에서 마진 바깥쪽으로 가장 멀리 떨어진 안전한 점들만 기여한다",
      "양성 클래스와 음성 클래스 각각의 산술 평균 벡터 μ 두 개만 기여한다"
    ],
    "answer": 1,
    "okMsg": "KKT 상보적 여유성에 의해 마진 바깥쪽 정상 점들은 αₙ = 0으로 사라지고 오직 서포트 벡터만 남습니다!",
    "explanationHtml": "이 희소성(Sparsity) 덕분에 SVM은 예측 시에도 소수의 서포트 벡터와만 내적하면 됩니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "원문제 대신 <strong>쌍대(Dual) SVM</strong>으로 변환했을 때 얻는 가장 결정적인 수학적 이점은?",
    "choices": [
      "데이터가 내적 xᵢᵀ xⱼ로만 등장해 커널 트릭을 적용할 수 있다",
      "최적화 변수에서 라그랑주 승수 αₙ이 모두 소거되어 식이 단순해진다",
      "내적이나 행렬 곱셈 연산 자체가 사라져 덧셈만으로 해를 구할 수 있다",
      "원래 볼록하던 이차계획법 문제가 비볼록 최적화 문제로 바뀌어 유연해진다"
    ],
    "answer": 0,
    "okMsg": "쌍대 목적함수와 예측식 모두 데이터를 오직 내적 (xᵢᵀ xⱼ)로만 쓰므로 커널 함수 k(xᵢ, xⱼ)로 즉시 치환할 수 있습니다!",
    "explanationHtml": "이는 고차원 특징 매핑 <code>φ(x)</code>를 직접 계산하지 않고도 비선형 분류를 수행하는 커널 트릭의 토대입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "어느 샘플의 실제 레이블이 <code>y = +1</code>이고 분류기 출력이 <code>f(x) = 0.4</code>일 때, 힌지 손실 <code>max(0, 1 - y·f(x))</code>의 값과 이 점의 상태는?",
    "choices": [
      "손실 0.6 / 정분류되었지만 마진 안쪽 침범 상태",
      "손실 0 / 마진 바깥쪽의 안전한 정분류 상태",
      "손실 1.4 / 결정 경계를 넘어가 오분류된 상태",
      "손실 0.4 / 마진 경계선 위에 정확히 놓인 상태"
    ],
    "answer": 0,
    "okMsg": "1 - (+1)(0.4) = 0.6! 부호는 +1로 맞혔지만 1보다 작아 마진 안쪽에 들어와 손실 0.6이 발생합니다!",
    "explanationHtml": "만약 <code>f(x) = 1.5</code>였다면 <code>max(0, 1 - 1.5) = 0</code>으로 손실이 <code>0</code>이 됩니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "쌍대 SVM의 박스 제약 조건 <code>0 ≤ αₙ ≤ C</code>와 <code>∑ αₙ yₙ = 0</code>에서, 어떤 데이터 점의 승수가 <code>0 &lt; αₙ &lt; C</code>(경계 사이 엄격한 내부 값)일 때 이 점이 놓인 정확한 위치는?",
    "choices": [
      "정확히 마진 경계선 yₙ(wᵀxₙ + b) = 1 위 (ξₙ = 0인 자유 서포트 벡터)",
      "마진 경계 바깥쪽에 멀리 떨어져 있어 결정 경계에 영향이 없는 안전한 점",
      "슬랙 변수 ξₙ > 1을 가지며 초평면 반대편으로 넘어간 명백한 오분류 점",
      "양성 클래스와 음성 클래스의 정확히 한가운데에 위치한 좌표 공간의 원점 (0, 0) 지점"
    ],
    "answer": 0,
    "okMsg": "KKT 조건에서 αₙ < C이면 ξₙ = 0이고, αₙ > 0이면 yₙ(wᵀxₙ + b) = 1이므로 정확히 마진 경계선 위입니다!",
    "explanationHtml": "반면 <code>αₙ = C</code>인 서포트 벡터는 마진 안쪽 침범 또는 오분류(<code>ξₙ ≥ 0</code>)된 점들입니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "쌍대 SVM으로 구한 서포트 벡터가 <code>x₁ = (2, 0), y₁ = +1, α₁ = 0.5</code>와 <code>x₂ = (0, 0), y₂ = -1, α₂ = 0.5</code> 두 개뿐일 때, 복원된 법선벡터 <code>w = ∑ αₙ yₙ xₙ</code>는?",
    "choices": [
      "(1, 0)ᵀ",
      "(2, 0)ᵀ",
      "(0.5, 0)ᵀ",
      "(-1, 0)ᵀ"
    ],
    "answer": 0,
    "okMsg": "w = 0.5(+1)(2, 0) + 0.5(-1)(0, 0) = (1, 0)ᵀ!",
    "explanationHtml": "검산: <code>∑ αₙ yₙ = 0.5 - 0.5 = 0</code>도 만족하며, 마진 경계 조건에서 <code>b = -1</code>(초평면 <code>x₁ = 1</code>)이 됩니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "힌지 손실 <code>max(0, 1 - y f(x))</code>과 로지스틱 회귀의 교차 엔트로피 손실 <code>ln(1 + e<sup>-y f(x)</sup>)</code>의 결정적 차이로 올바른 것은?",
    "choices": [
      "힌지 손실은 y·f(x) ≥ 1인 점에 0을 부여해 희소하지만 로지스틱은 모든 점에 0보다 큰 손실을 준다",
      "로지스틱 교차 엔트로피 손실은 정분류된 모든 샘플에 대해 정확히 0의 손실과 0의 기울기를 부여한다",
      "힌지 손실은 꺾인 지점 때문에 비볼록 함수가 되어 경사하강법이나 쌍대 최적화로 전역해를 찾을 수 없게 된다",
      "두 손실 함수는 상수배와 평행이동만 다를 뿐 수학적으로 완전히 동일한 서포트 벡터 희소성을 갖는다"
    ],
    "answer": 0,
    "okMsg": "힌지 손실의 '정확히 0이 되는 평평한 구간(y·f(x) ≥ 1)'이 SVM의 희소성(서포트 벡터)을 만들어 냅니다!",
    "explanationHtml": "반면 로지스틱 손실은 모든 점에서 부드럽게 미분 가능하고 확률 출력 <code>σ(f(x))</code>을 직접 제공합니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "소프트 마진 쌍대 SVM에서 마진 경계선 위에 정확히 놓인 서포트 벡터 <code>x<sub>s</sub></code>(<code>0 &lt; α<sub>s</sub> &lt; C</code>)를 이용해 절편 <code>b</code>를 복원하는 공식은?",
    "choices": [
      "b = y_s - ∑_n α_n y_n (x_nᵀ x_s)",
      "b = y_s + ∑_n α_n y_n (x_nᵀ x_s)",
      "b = (1/N) ∑_n (y_n - wᵀ x_n)",
      "b = ∑_n α_n y_n (x_nᵀ x_s)"
    ],
    "answer": 0,
    "okMsg": "y_s(wᵀ x_s + b) = 1의 양변에 y_s(y_s² = 1)를 곱하면 b = y_s - wᵀ x_s = y_s - ∑ α_n y_n (x_nᵀ x_s)!",
    "explanationHtml": "실전에서는 수치 안정성을 높이기 위해 <code>0 &lt; α<sub>s</sub> &lt; C</code>인 모든 서포트 벡터에 대해 구한 <code>b</code>의 평균을 사용합니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "SVM에서 <strong>커널 트릭(Kernel Trick)</strong>의 핵심 원리를 가장 정확하게 설명한 것은?",
    "choices": [
      "중요도가 낮은 특징을 무작위로 삭제해 입력 데이터의 차원을 직접 축소한다",
      "고차원 φ(x)를 직접 계산하지 않고 저차원 입력만으로 내적 ⟨φ(x), φ(y)⟩를 구한다",
      "비선형으로 얽힌 데이터를 좌표 변환 없이 원래 공간의 직선 하나로 강제 분류한다",
      "쌍대 문제의 계산량을 줄이기 위해 모든 라그랑주 승수 αₙ을 0으로 초기화한다"
    ],
    "answer": 1,
    "okMsg": "쌍대 SVM의 내적 자리 xᵢᵀxⱼ를 커널 k(xᵢ, xⱼ) = ⟨φ(xᵢ), φ(xⱼ)⟩로 바꾸어 고차원 계산 폭발을 완벽히 피합니다!",
    "explanationHtml": "이 트릭 덕분에 무한 차원 특징 공간에서도 단 한 줄의 수식으로 비선형 분류가 가능합니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "가우시안 <strong>RBF 커널</strong> <code>k(x, y) = exp(-‖x - y‖₂² / (2σ²))</code>이 암묵적으로 대응하는 특징 공간 <code>φ(x)</code>의 차원은?",
    "choices": [
      "1차원",
      "2차원",
      "유한한 d차원",
      "무한 차원(Infinite-Dimensional)"
    ],
    "answer": 3,
    "okMsg": "지수함수 exp의 테일러 급수가 무한히 이어지므로 RBF 커널은 무한 차원 특징 공간의 내적에 해당합니다!",
    "explanationHtml": "따라서 두 점이 가까울수록 커널 값이 1에 가깝고, 멀어질수록 0에 수렴하는 유연한 비선형 경계를 만듭니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "어떤 함수 <code>k(x, y)</code>가 유효한 커널(고차원 내적으로 표현 가능)이 되기 위한 <strong>머서 조건(Mercer's Condition)</strong>은?",
    "choices": [
      "임의의 점들로 만든 그람 행렬 K_ij = k(xᵢ, xⱼ)이 대칭 양의 준정부호(PSD)이다",
      "모든 데이터 쌍에 대해 커널 행렬 K의 모든 원소가 음수 실수 값으로 구성된다",
      "데이터 개수 N과 무관하게 커널 행렬 K의 행렬식 det(K)가 0이 되는 특이행렬 조건을 만족한다",
      "서로 다른 두 점의 커널 값이 0이 되어 커널 행렬 K가 대각행렬 형태를 유지한다"
    ],
    "answer": 0,
    "okMsg": "그람 행렬 K가 대칭이면서 양의 준정부호(xᵀKx ≥ 0)여야 유효한 내적 공간이 보장됩니다!",
    "explanationHtml": "이를 만족하면 쌍대 SVM 최적화 문제가 여전히 볼록(Convex)하여 전역 최적해가 보장됩니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "2차원 동심원(안쪽 원 +1, 바깥 고리 -1) 데이터를 <code>φ(x₁, x₂) = (x₁, x₂, x₁² + x₂²)</code>로 3차원에 매핑했을 때, 이 두 클래스를 가르는 3차원 초평면은?",
    "choices": [
      "수평 평면 z = R² (즉 x₁² + x₂² = R²)",
      "수직 평면 x₁ = 0 (y-z 좌표 평면)",
      "대각 평면 x₁ + x₂ = 0 (원점 통과)",
      "3차원에서도 선형 분리가 불가능하다"
    ],
    "answer": 0,
    "okMsg": "z = x₁² + x₂²는 원점 거리 제곱이므로 안쪽 원은 낮고 바깥 고리는 높아 수평 평면 z = R²로 완벽 분리됩니다!",
    "explanationHtml": "저차원에서 비선형인 경계가 고차원으로 올라가면 단순한 선형 초평면으로 바뀝니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "커널 SVM이 학습을 마친 뒤 새로운 입력 <code>x</code>의 부호를 판별하는 예측 함수 <code>f(x)</code>의 형태는?",
    "choices": [
      "f(x) = ∑ αₙ yₙ k(xₙ, x) + b (서포트 벡터 합)",
      "f(x) = k(x, x) + b (입력 자기 자신과의 커널 값)",
      "f(x) = ∑ xₙᵀ x + b (모든 훈련 샘플과의 단순 내적)",
      "f(x) = φ(x)ᵀ b (고차원 매핑 벡터와 절편의 내적)"
    ],
    "answer": 0,
    "okMsg": "쌍대 예측식의 xₙᵀx 자리가 커널 k(xₙ, x)로 치환되어 서포트 벡터들과의 유사도 가중합으로 예측합니다!",
    "explanationHtml": "<code>αₙ = 0</code>인 비서포트 벡터는 예측 계산에서 완전히 제외됩니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "2차 다항 커널 <code>k(x, y) = (xᵀ y + 1)²</code>을 두 2차원 벡터 <code>x = (1, 2)ᵀ, y = (3, -1)ᵀ</code>에 대해 계산한 값은?",
    "choices": [
      "1",
      "4",
      "9",
      "16"
    ],
    "answer": 1,
    "okMsg": "xᵀy = 1(3) + 2(-1) = 1 → (1 + 1)² = 4!",
    "explanationHtml": "6차원 특징 벡터 <code>φ(x)</code>를 직접 만들어 내적하지 않고도 단 한 번의 계산으로 <code>4</code>를 얻습니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "가우시안 RBF 커널 <code>k(x, y) = exp(-‖x - y‖₂² / (2σ²))</code>에서 커널 폭 <strong><code>σ</code>를 지나치게 작게</strong>(<code>γ = 1/(2σ²)</code>를 매우 크게) 잡으면 발생하는 현상은?",
    "choices": [
      "각 훈련 점 주변에만 뾰족한 섬 모양 경계가 생겨 심각한 과적합이 발생한다",
      "결정 경계가 과도하게 부드러운 직선으로 펴지면서 심한 과소적합이 발생한다",
      "두 점 사이의 거리가 무시되어 모든 데이터 쌍의 커널 값이 1로 수렴한다",
      "마진이 무한대로 넓어지면서 결정 경계를 지지하는 서포트 벡터가 0개가 된다"
    ],
    "answer": 0,
    "okMsg": "σ가 너무 작으면 조금만 떨어져도 k(x, y) ≈ 0이 되어 훈련 점 하나하나를 감싸는 극단적 과적합이 발생합니다!",
    "explanationHtml": "반대로 <code>σ</code>가 너무 크면 경계가 지나치게 부드러워져 과소적합이 나타납니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "RBF 커널 <code>k(x, y) = exp(-‖x - y‖₂² / 2)</code> (<code>σ = 1</code>)에서 두 점 <code>x = (1, 0)</code>, <code>y = (1, 2)</code>의 커널 값과 자기 자신과의 커널 값 <code>k(x, x)</code>는 각각?",
    "choices": [
      "k(x, y) = e⁻², k(x, x) = 1",
      "k(x, y) = e⁻⁴, k(x, x) = 0",
      "k(x, y) = e⁻¹, k(x, x) = 1",
      "k(x, y) = 2, k(x, x) = 1"
    ],
    "answer": 0,
    "okMsg": "‖x - y‖₂² = 0² + (-2)² = 4 → exp(-4/2) = e⁻²! 자기 자신은 ‖x - x‖ = 0 → exp(0) = 1!",
    "explanationHtml": "RBF 커널에서 모든 점은 무한 차원 특징 공간에서 <code>‖φ(x)‖₂ = √k(x, x) = 1</code>인 단위구 위에 놓입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "2차원 벡터 <code>x = (x₁, x₂)</code>에 대해 동차 2차 다항 커널 <code>k(x, y) = (xᵀ y)²</code>과 정확히 동일한 내적 <code>⟨φ(x), φ(y)⟩</code>을 주는 3차원 특징 매핑 <code>φ(x)</code>는?",
    "choices": [
      "φ(x) = (x₁², √2 x₁x₂, x₂²)",
      "φ(x) = (x₁², x₁x₂, x₂²)",
      "φ(x) = (x₁, x₂, 1)",
      "φ(x) = (x₁², 2x₁x₂, x₂²)"
    ],
    "answer": 0,
    "okMsg": "(x₁y₁ + x₂y₂)² = x₁²y₁² + 2x₁x₂y₁y₂ + x₂²y₂² → 가운데 계수 2를 맞추려면 √2·x₁x₂!",
    "explanationHtml": "<code>(√2 x₁x₂)(√2 y₁y₂) = 2x₁x₂y₁y₂</code>가 정확히 일치하므로 <code>φ(x) = (x₁², √2 x₁x₂, x₂²)</code>입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "두 유효한 커널 <code>k₁(x, y)</code>와 <code>k₂(x, y)</code>가 주어졌을 때, 다음 중 <strong>항상 유효한 커널(머서 조건 만족)</strong>이 되는 조합이 <strong>아닌</strong> 것은?",
    "choices": [
      "k₁(x, y) + k₂(x, y) (양의 합)",
      "c · k₁(x, y) (단, c > 0)",
      "k₁(x, y) · k₂(x, y) (원소별 곱 / 아다마르 곱)",
      "k₁(x, y) - 10 · k₂(x, y) (임의의 차)"
    ],
    "answer": 3,
    "okMsg": "양의 정부호 행렬끼리의 합, 양수배, 곱은 항상 양의 준정부호(유효 커널)이지만, 뺄셈은 음의 고윳값이 생겨 PSD가 깨질 수 있습니다!",
    "explanationHtml": "커널의 닫힘 성질(합·양수배·곱)을 활용하면 도메인에 맞는 복합 커널을 안전하게 설계할 수 있습니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "《Mathematics for Machine Learning》 1부의 4대 수학적 기둥(선형대수·행렬분해, 벡터 미적분, 확률분포, 연속 최적화)이 2부의 4대 핵심 ML 모델로 이어지는 짝으로 가장 적절한 것은?",
    "choices": [
      "선형회귀 · PCA · GMM(EM) · SVM",
      "가우스 소거법 · 삼각함수 · 미적분학 기본정리 · 복소수",
      "행렬식 · 트레이스 · 숄레스키 · 야코비안",
      "오일러 방법 · 푸리에 급수 · AST · 동차좌표"
    ],
    "answer": 0,
    "okMsg": "2부의 4대 핵심 머신러닝 모델은 선형회귀(Ch.9), PCA(Ch.10), GMM/EM(Ch.11), SVM(Ch.12)입니다!",
    "explanationHtml": "1부의 수학적 기초가 2부의 네 가지 대표 알고리즘을 완벽히 유도하고 설명하는 토대가 됩니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "선형회귀에서 가우시안 잡음 아래의 <strong>최대우도추정(MLE)</strong>, 행렬 미분으로 얻은 <strong>정규방정식</strong>, 그리고 <strong>직교정사영</strong>의 관계로 올바른 것은?",
    "choices": [
      "세 접근법 모두 동일한 닫힌 해 θ_ML = (ΦᵀΦ)⁻¹Φᵀy로 귀결된다",
      "세 접근법은 가정과 최적화 기준이 달라 서로 다른 추정 해를 산출한다",
      "직교정사영은 기하학 개념일 뿐 선형회귀의 최소제곱 해와는 직접 무관하다",
      "가우시안 잡음 아래의 최대우도추정(MLE)은 규제가 없어 영벡터 0을 반환한다"
    ],
    "answer": 0,
    "okMsg": "확률론(MLE), 미적분(정규방정식), 기하학(열공간 직교정사영) 세 길이 정확히 하나의 해에서 만납니다!",
    "explanationHtml": "이 통합적 시각이 머신러닝 수학을 깊이 이해하는 핵심 열쇠입니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "<strong>주성분분석(PCA)</strong>에서 핵심 차원 축소 축을 뽑아내는 두 가지 동치인 수학적 목표는?",
    "choices": [
      "투영된 분산 최대화 ⇔ 평균 제곱 재구성 오차 최소화",
      "투영된 평균 최대화 ⇔ 전체 데이터의 표본 분산 최소화",
      "공분산 행렬식 0 만들기 ⇔ 데이터 행렬의 랭크 0 만들기",
      "모든 데이터를 원점으로 이동 ⇔ 모든 주성분 가중치 1로 설정"
    ],
    "answer": 0,
    "okMsg": "전체 분산 = 유지된 분산 + 재구성 오차이므로, 분산 최대화와 재구성 오차 최소화는 100% 동치입니다!",
    "explanationHtml": "둘 다 표본 공분산 행렬의 상위 <code>M</code>개 고윳값에 대응하는 고유벡터(또는 <code>X</code>의 SVD 왼쪽 특이벡터)를 찾습니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "레이블이 없는 데이터에서 겹쳐 있는 여러 개의 가우시안 클러스터를 확률적 소프트 할당으로 분리해 내는 모델과 학습 알고리즘의 짝은?",
    "choices": [
      "최소제곱 선형회귀 모델과 정규방정식 닫힌 해",
      "가우시안 혼합 모델(GMM)과 EM 알고리즘",
      "하드마진 SVM 분류기와 그람-슈미트 직교화",
      "L₂ 정규화 릿지 회귀와 숄레스키 분해 알고리즘"
    ],
    "answer": 1,
    "okMsg": "GMM의 잠재변수 책임도(E-Step)와 가중평균 파라미터 갱신(M-Step)을 번갈아 돌리는 EM 알고리즘!",
    "explanationHtml": "EM 알고리즘은 매 반복마다 로그우도가 단조 증가함이 수학적으로 보장됩니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "<strong>서포트 벡터 머신(SVM)</strong>이 비선형 결정 경계를 학습할 수 있게 해 주는 두 단계 핵심 연결고리는?",
    "choices": [
      "라그랑주 쌍대 변환(내적만 등장) → 커널 트릭 k(xᵢ, xⱼ) 적용",
      "데이터 평균 중심화 전처리 → 표본 공분산 행렬의 고윳값 분해",
      "그람-슈미트 직교화 과정 → 대칭 양의 정부호 행렬의 숄레스키 분해",
      "훈련 데이터 미니배치 분할 → 학습률 점진적 증가 스케줄링 적용"
    ],
    "answer": 0,
    "okMsg": "쌍대 문제에서 데이터가 오직 내적으로만 등장하므로, 커널 함수로 치환해 고차원 비선형 분류를 수행합니다!",
    "explanationHtml": "RBF 커널은 무한 차원 특징 공간의 내적에 대응합니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "정규화 기법과 베이지안 MAP 추정의 연결에서, <strong>가우시안 사전분포</strong>를 걸었을 때와 <strong>라플라스 사전분포</strong>를 걸었을 때 유도되는 정규화는 각각?",
    "choices": [
      "가우시안 → L₂ 정규화(릿지), 라플라스 → L₁ 정규화(라쏘)",
      "가우시안 → L₁ 정규화(라쏘), 라플라스 → L₂ 정규화(릿지)",
      "둘 다 정규화가 사라진다",
      "가우시안 → 힌지 손실, 라플라스 → EM"
    ],
    "answer": 0,
    "okMsg": "가우시안 로그 사전분포는 -λ‖θ‖₂²(L₂ 릿지), 라플라스 로그 사전분포는 -λ‖θ‖₁(L₁ 라쏘)입니다!",
    "explanationHtml": "정규화는 단순한 휴리스틱이 아니라 매개변수에 대한 베이지안 사전 믿음의 수학적 표현입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "머신러닝의 핵심 알고리즘들이 <strong>대칭 양의 정부호/준정부호(SPD/PSD) 행렬</strong>을 요구하는 사례로 <strong>틀리게</strong> 짝지어진 것은?",
    "choices": [
      "다변량 가우시안 분포의 공분산 행렬 Σ",
      "일반화 내적 ⟨x, y⟩ = xᵀ A y의 행렬 A",
      "유효한 커널 함수의 그람 행렬 K (머서 조건)",
      "임의의 비정방 설계 행렬 Φ (N × D)"
    ],
    "answer": 3,
    "okMsg": "설계 행렬 Φ는 일반적으로 N × D 직사각형 행렬이므로 대칭 정방행렬이 아닙니다! (ΦᵀΦ가 대칭 PSD)",
    "explanationHtml": "공분산 행렬 <code>Σ</code>, 일반화 내적 <code>A</code>, 커널 그람 행렬 <code>K</code>, 숄레스키 분해 대상 행렬은 모두 대칭 SPD/PSD입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "다음 중 <strong>볼록 최적화(지역 최솟값 = 전역 최솟값)</strong>가 보장되는 문제와, <strong>비볼록 최적화(초기값에 따라 지역 최적해 가능)</strong>인 문제로 바르게 짝지어진 것은?",
    "choices": [
      "볼록: 선형회귀·릿지·SVM / 비볼록: GMM(EM)·심층 신경망",
      "볼록: GMM(EM)·심층 신경망 / 비볼록: 선형회귀·릿지·SVM",
      "선형회귀·릿지·SVM·GMM·신경망 모두 볼록 최적화 문제이다",
      "제약 조건이 포함되어 있으므로 나열된 모델 모두 비볼록이다"
    ],
    "answer": 0,
    "okMsg": "선형회귀·릿지·SVM은 볼록 이차 최적화로 전역 최적해가 유일하지만, GMM(EM)과 딥러닝은 비볼록입니다!",
    "explanationHtml": "그래서 GMM의 EM 알고리즘은 K-평균 초기화나 다중 랜덤 재시작이 매우 중요합니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "중심화된 데이터 행렬 <code>X</code>(<code>D × N</code>)의 SVD가 <code>X = U Σ Vᵀ</code>일 때, <strong>선형회귀의 릿지 해</strong>, <strong>PCA 주성분</strong>, <strong>저랭크 행렬 근사</strong> 모두에 공통으로 관통하는 핵심 구조로 올바른 것은?",
    "choices": [
      "핵심 에너지가 상위 특잇값 σᵢ와 직교 벡터에 집중되어 작은 특잇값 억제로 일반화를 달성한다",
      "잡음을 완벽히 없애기 위해 행렬의 모든 특잇값을 0으로 만들면 테스트 정확도가 100%가 된다",
      "특잇값 분해는 행과 열의 크기가 같은 정방행렬에서만 성립하므로 데이터 수가 특징 수와 같아야 한다",
      "중심화된 데이터 행렬의 특잇값 σᵢ는 방향성을 표현하기 위해 양수와 음수 실수 값을 고르게 갖는다"
    ],
    "answer": 0,
    "okMsg": "릿지 회귀는 작은 특잇값을 σᵢ/(σᵢ²+λ)로 억제하고, PCA와 저랭크 근사는 작은 특잇값 축을 절단해 잡음을 걷어냅니다!",
    "explanationHtml": "SVD는 선형대수, 차원 축소, 정규화 회귀를 하나로 꿰는 머신러닝 수학의 최강 통합 프레임워크입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "<strong>베이지안 선형회귀의 사후 예측 분산</strong> <code>φ(x*)ᵀ S<sub>N</sub> φ(x*) + σ²</code>와 <strong>가우시안 조건부 분산</strong> <code>Σ<sub>x|y</sub> = Σ<sub>xx</sub> - Σ<sub>xy</sub>Σ<sub>yy</sub>⁻¹Σ<sub>yx</sub></code>가 공유하는 확률론적 공통 통찰은?",
    "choices": [
      "관측 데이터가 늘수록 모델 불확실성은 단조 감소하지만 본질적 잡음 σ² 아래로는 못 내려간다",
      "새로운 관측 데이터가 계속 추가될수록 사후분포의 불확실성(분산)이 누적되어 무한대로 커진다",
      "조건부 분산과 사후 예측 분산은 관측 데이터의 개수나 분포와 무관하게 1로 일정하게 유지된다",
      "데이터가 추가되면 분산뿐 아니라 사후 평균 벡터까지 원점 0으로 수렴하여 고정되는 성질이 있다"
    ],
    "answer": 0,
    "okMsg": "정보(데이터)가 축적될수록 정밀도가 올라가 사후 분산이 줄어들지만, 데이터 자체의 본질 잡음 σ²는 남습니다!",
    "explanationHtml": "이 원리가 능동 학습(Active Learning)과 베이지안 최적화의 이론적 근간이 됩니다."
  }
];
