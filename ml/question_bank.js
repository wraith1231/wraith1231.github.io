window.QUIZ_POOL = [
  {
    "source": "1강 핵심 예상",
    "stemHtml": "인공지능(AI), 머신러닝(ML), 딥러닝(DL)의 포함 관계로 올바른 것은?",
    "choices": [
      "딥러닝 ⊂ 머신러닝 ⊂ 인공지능",
      "머신러닝 ⊂ 딥러닝 ⊂ 인공지능",
      "인공지능 ⊂ 머신러닝 ⊂ 딥러닝",
      "세 개념은 서로 배타적인 별개 분야다."
    ],
    "answer": 0,
    "okMsg": "가장 넓은 개념이 인공지능(AI) > 머신러닝(ML) > 딥러닝(DL)!",
    "explanationHtml": "딥러닝은 심층 신경망을 사용하는 머신러닝의 한 분야이며, 머신러닝은 인공지능의 하위 분야입니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "정답(레이블)이 주어진 훈련 데이터로부터 입력과 출력의 매핑 함수를 학습하는 학습 유형은?",
    "choices": [
      "지도학습 (Supervised Learning)",
      "비지도학습 (Unsupervised Learning)",
      "강화학습 (Reinforcement Learning)",
      "자기지도 군집화"
    ],
    "answer": 0,
    "okMsg": "정답(레이블) 있음 = 지도학습(분류·회귀), 없음 = 비지도학습(군집화·차원축소)!",
    "explanationHtml": "입력과 바람직한 출력(레이블) 쌍으로 학습하는 방식이 <strong>지도학습</strong>입니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "훈련 데이터에서는 오차가 매우 낮지만 새로운 테스트 데이터에서는 성능이 급격히 떨어지는 현상은?",
    "choices": [
      "과다적합 (Overfitting)",
      "과소적합 (Underfitting)",
      "차원 축소",
      "정규화"
    ],
    "answer": 0,
    "okMsg": "훈련 데이터에만 과하게 암기되어 일반화 성능이 떨어지는 현상 = 과다적합(Overfitting)!",
    "explanationHtml": "모델이 훈련 데이터의 잡음까지 외워 일반화 능력을 잃는 현상을 <strong>과다적합(과적합)</strong>이라 합니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "머신러닝에서 모델의 <strong>일반화(Generalization) 성능</strong>을 공정하게 평가하고 하이퍼파라미터를 튜닝하기 위해 데이터를 나누는 표준 구성은?",
    "choices": [
      "훈련(Train) / 검증(Validation) / 테스트(Test) 데이터셋",
      "입력 / 출력 / 잡음 데이터셋",
      "정적 / 동적 / 혼합 데이터셋",
      "전위 / 중위 / 후위 데이터셋"
    ],
    "answer": 0,
    "okMsg": "Train(학습) · Validation(하이퍼파라미터 검증) · Test(최종 평가)!",
    "explanationHtml": "테스트 데이터는 최종 평가 전까지 절대 학습이나 튜닝에 노출하지 않아야 합니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "데이터를 <code>K</code>개의 폴드(fold)로 나누어 매번 1개를 검증용, 나머지 <code>K-1</code>개를 훈련용으로 번갈아 평가하는 기법은?",
    "choices": [
      "K-겹 교차 검증 (K-Fold Cross Validation)",
      "K-평균 군집화",
      "K-최근접이웃",
      "몬테카를로 시뮬레이션"
    ],
    "answer": 0,
    "okMsg": "데이터가 적을 때도 모든 표본을 검증에 활용하는 K-Fold 교차 검증!",
    "explanationHtml": "<strong>K-겹 교차 검증</strong>은 데이터 분할 편향을 줄이고 안정적으로 일반화 성능을 추정합니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "편향-분산 트레이드오프(Bias-Variance Trade-off)에서 <strong>모델이 지나치게 복잡해 과적합</strong>되었을 때 나타나는 특징은?",
    "choices": [
      "낮은 편향(Bias), 높은 분산(Variance)",
      "높은 편향(Bias), 낮은 분산(Variance)",
      "높은 편향(Bias), 높은 분산(Variance)",
      "편향과 분산이 모두 0"
    ],
    "answer": 0,
    "okMsg": "복잡한 모델(과적합) = 낮은 편향 + 높은 분산 / 단순한 모델(과소적합) = 높은 편향 + 낮은 분산!",
    "explanationHtml": "과적합 모델은 훈련 데이터에 딱 맞아 편향은 낮지만, 데이터 변화에 민감하게 요동쳐 분산이 매우 큽니다.", "explainDiagram": "ml_overfit"
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "머신러닝의 4대 주요 문제 영역과 그 성격이 <strong>잘못</strong> 짝지어진 것은?",
    "choices": [
      "분류 — 이산적 클래스(범주) 예측 (지도학습)",
      "회귀 — 연속적 실수값 예측 (지도학습)",
      "군집화 — 유사한 데이터끼리 그룹화 (비지도학습)",
      "특징추출 — 항상 정답 레이블을 새로 생성해 차원을 늘리는 기법"
    ],
    "answer": 3,
    "okMsg": "특징추출은 원 데이터에서 핵심 정보만 뽑거나 차원을 '축소'해 효율을 높이는 기법!",
    "explanationHtml": "특징추출은 불필요한 차원을 줄이고 핵심 표현을 뽑아 학습 효율과 일반화 성능을 높입니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "정답 레이블이 전혀 없는 상태에서 데이터의 숨겨진 구조나 패턴을 스스로 찾아내는 학습 유형은?",
    "choices": [
      "비지도학습 (Unsupervised Learning)",
      "지도학습 (Supervised Learning)",
      "강화학습 (Reinforcement Learning)",
      "전위학습"
    ],
    "answer": 0,
    "okMsg": "레이블 없이 패턴·군집·주성분 탐색 = 비지도학습!",
    "explanationHtml": "군집화(K-Means)와 차원축소(PCA)가 대표적인 비지도학습입니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "분류 모델의 성능 평가 지표 중 <strong>실제 양성(Positive) 중에서 모델이 양성으로 올바르게 예측한 비율</strong>은?",
    "choices": [
      "재현율 (Recall / Sensitivity)",
      "정밀도 (Precision)",
      "특이도 (Specificity)",
      "평균제곱오차 (MSE)"
    ],
    "answer": 0,
    "okMsg": "Recall = TP / (TP + FN) (실제 양성 중 놓치지 않고 맞춘 비율) / Precision = TP / (TP + FP)!",
    "explanationHtml": "암 진단·재난 탐지처럼 양성을 놓치면(FN) 치명적인 문제에서는 <strong>재현율(Recall)</strong>이 특히 중요합니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "정밀도(Precision)와 재현율(Recall)의 조화평균으로, 불균형 데이터셋에서 분류 성능을 균형 있게 평가하는 지표는?",
    "choices": [
      "F1-Score",
      "MAE",
      "RMSE",
      "R² (결정계수)"
    ],
    "answer": 0,
    "okMsg": "F1-Score = 2 × (Precision × Recall) / (Precision + Recall)!",
    "explanationHtml": "클래스 불균형이 클 때 단순 정확도(Accuracy)의 함정을 피하기 위해 <strong>F1-Score</strong>를 사용합니다."
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "베이즈 분류기(Bayes Classifier)에서 관측된 특징 벡터 <code>x</code>가 주어졌을 때 클래스 <code>ω_i</code>에 속할 확률 <code>P(ω_i | x)</code>를 무엇이라 하는가?",
    "choices": [
      "사후확률 (Posterior Probability)",
      "사전확률 (Prior Probability)",
      "우도 (Likelihood)",
      "주변확률 (Evidence)"
    ],
    "answer": 0,
    "okMsg": "P(ω_i | x) = 사후확률, P(ω_i) = 사전확률, P(x | ω_i) = 우도(가능도)!",
    "explanationHtml": "베이즈 정리 <code>P(ω_i|x) = P(x|ω_i)P(ω_i) / P(x)</code>에서 사후확률이 가장 큰 클래스를 선택(MAP)합니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "베이즈 분류기에서 모든 클래스에 대해 <code>P(x)</code>가 공통 분모이므로 비교 시 생략하고 <code>P(x | ω_i) P(ω_i)</code>를 최대화하는 결정 규칙은?",
    "choices": [
      "최대 사후확률 규칙 (MAP)",
      "최소 제곱 규칙",
      "최대 엔트로피 규칙",
      "K-평균 규칙"
    ],
    "answer": 0,
    "okMsg": "사후확률 P(ω_i|x) 최대화 = MAP (Maximum A Posteriori)!",
    "explanationHtml": "사전확률이 모두 같으면 우도 <code>P(x|ω_i)</code>만 최대화하는 최대우도추정(MLE)과 동일해집니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "<strong>나이브 베이즈(Naive Bayes)</strong> 분류기가 계산을 크게 단순화하기 위해 세우는 핵심 가정은?",
    "choices": [
      "클래스가 주어졌을 때 각 입력 특징들이 서로 조건부 독립이다.",
      "모든 입력 특징은 반드시 서로 강하게 종속적이다.",
      "모든 클래스의 평균이 항상 0이다.",
      "훈련 데이터를 전혀 저장하지 않고 난수로 분류한다."
    ],
    "answer": 0,
    "okMsg": "조건부 독립 가정 → P(x1, x2, ... | ω) = Π P(x_j | ω)로 곱셈 분해!",
    "explanationHtml": "특징 간 조건부 독립 가정 덕분에 고차원 텍스트(스팸 필터 등)에서도 빠르고 강력하게 작동합니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "가우시안 베이즈 분류기에서 각 클래스의 조건부 확률밀도함수 <code>P(x | ω_i)</code>를 추정하기 위해 훈련 데이터로부터 구하는 핵심 파라미터는?",
    "choices": [
      "각 클래스별 평균 벡터(<code>μ_i</code>)와 공분산 행렬(<code>Σ_i</code>)",
      "학습률과 드롭아웃 비율",
      "은닉층 개수와 필터 크기",
      "할인율과 보상 함수"
    ],
    "answer": 0,
    "okMsg": "가우시안(정규) 분포는 평균 벡터 μ와 공분산 행렬 Σ로 완전히 결정!",
    "explanationHtml": "클래스별 공분산이 모두 같으면 선형 결정경계, 다르면 이차(곡선) 결정경계가 형성됩니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "<strong>K-최근접이웃(KNN)</strong> 분류기가 게으른 학습(Lazy Learning / 사례 기반 학습)이라 불리는 이유는?",
    "choices": [
      "훈련 단계에서 별도의 명시적 모델 파라미터를 학습하지 않고 훈련 데이터를 저장해 두었다가, 예측 시점에 거리를 계산하기 때문이다.",
      "컴퓨터 전원을 꺼 둔 채 학습하기 때문이다.",
      "항상 K=0만 사용하기 때문이다.",
      "확률분포를 정규분포로만 가정하기 때문이다."
    ],
    "answer": 0,
    "okMsg": "훈련 시간 거의 0, 예측 시점에 모든 훈련 데이터와 거리 계산 → Lazy Learning!",
    "explanationHtml": "KNN은 비모수적(Non-parametric) 모델로, 테스트 시점에 가장 가까운 K개 이웃의 다수결로 분류합니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "KNN 분류기에서 이웃 수 <strong><code>K</code>를 너무 작게(예: <code>K = 1</code>)</strong> 설정했을 때 나타나는 현상은?",
    "choices": [
      "결정경계가 매우 복잡해지고 잡음(이상치)에 민감해져 과적합 위험이 커진다.",
      "결정경계가 지나치게 단순해져 과소적합이 발생한다.",
      "항상 가장 빈도가 높은 단일 클래스만 예측한다.",
      "거리 계산을 전혀 하지 않는다."
    ],
    "answer": 0,
    "okMsg": "K가 너무 작으면 과적합(높은 분산), K가 너무 크면 과소적합(높은 편향)!",
    "explanationHtml": "<code>K = 1</code>은 이상치 하나에도 경계가 휘어지며, 반대로 <code>K</code>가 너무 크면 경계가 뭉개집니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "이진 분류 문제에서 KNN의 <code>K</code> 값으로 보통 <strong>홀수</strong>(3, 5, 7 등)를 선호하는 이유는?",
    "choices": [
      "다수결 투표 시 동률(Tie)이 발생하는 것을 방지하기 위해서다.",
      "짝수면 유클리드 거리가 음수가 되기 때문이다.",
      "컴퓨터가 홀수만 저장할 수 있기 때문이다.",
      "사전확률이 0이 되는 것을 막기 위해서다."
    ],
    "answer": 0,
    "okMsg": "이진 분류에서 K가 홀수이면 동률(50:50) 원천 방지!",
    "explanationHtml": "두 클래스 간 동점을 피하기 위해 홀수 <code>K</code>를 선택하는 것이 일반적입니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "KNN처럼 거리 기반 알고리즘을 적용하기 전에 <strong>특징 스케일링(표준화·정규화)</strong>이 필수적인 이유는?",
    "choices": [
      "값의 범위(단위)가 큰 특정 특징이 거리 계산 전체를 지배해 다른 특징의 영향이 무시되는 것을 막기 위해서다.",
      "클래스 개수를 절반으로 줄이기 위해서다.",
      "훈련 데이터를 삭제하기 위해서다.",
      "비지도학습으로 바꾸기 위해서다."
    ],
    "answer": 0,
    "okMsg": "예: 연봉(수천만)과 나이(수십)를 그냥 거리 계산하면 연봉이 거리를 독점 → 스케일링 필수!",
    "explanationHtml": "유클리드·맨해튼 거리는 축의 스케일에 직접 영향을 받으므로 표준화(Z-score)나 Min-Max 정규화가 필수입니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "두 점 <code>x = (1, 2)</code>와 <code>y = (4, 6)</code> 사이의 <strong>유클리드 거리</strong>와 <strong>맨해튼 거리</strong>는 각각?",
    "choices": [
      "유클리드 5, 맨해튼 7",
      "유클리드 7, 맨해튼 5",
      "유클리드 25, 맨해튼 7",
      "유클리드 5, 맨해튼 12"
    ],
    "answer": 0,
    "okMsg": "유클리드 = √(3²+4²) = 5, 맨해튼 = |3| + |4| = 7!",
    "explanationHtml": "L2 노름(유클리드)은 <code>√(9+16)=5</code>, L1 노름(맨해튼)은 <code>3+4=7</code>입니다."
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "가우시안 베이즈 분류기와 KNN 분류기의 근본적 차이를 바르게 설명한 것은?",
    "choices": [
      "가우시안 베이즈는 데이터가 특정 확률분포를 따른다고 가정하는 모수적 방법이고, KNN은 분포 가정이 없는 비모수적·데이터 기반 방법이다.",
      "둘 다 분포 가정이 없는 비모수적 방법이다.",
      "KNN이 가우시안 베이즈보다 테스트 시점 예측 속도가 항상 빠르다.",
      "가우시안 베이즈는 비지도학습, KNN은 강화학습이다."
    ],
    "answer": 0,
    "okMsg": "가우시안 베이즈 = 모수적(확률분포 가정) / KNN = 비모수적(데이터 기반)!",
    "explanationHtml": "모수적 분류기는 분포 파라미터만 저장해 예측이 빠르고, 비모수적 KNN은 분포 가정이 자유롭지만 예측 비용이 큽니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "지도학습에서 <strong>회귀(Regression)</strong> 문제와 <strong>분류(Classification)</strong> 문제의 가장 핵심적인 차이는?",
    "choices": [
      "회귀는 연속적인 실수값을 예측하고, 분류는 이산적인 범주(클래스)를 예측한다.",
      "회귀는 비지도학습이고 분류는 지도학습이다.",
      "회귀는 정답 레이블이 필요 없다.",
      "분류는 항상 선형 함수만 사용한다."
    ],
    "answer": 0,
    "okMsg": "회귀 = 연속 실수(주가·온도·수요), 분류 = 이산 클래스(스팸/정상, 고양이/개)!",
    "explanationHtml": "출력 변수의 성격이 연속형 실수이면 회귀, 범주형 클래스이면 분류입니다."
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "선형회귀에서 실제값 <code>y_i</code>와 예측값 <code>ŷ_i</code>의 차이(잔차)를 제곱해 평균 낸 대표적인 손실함수는?",
    "choices": [
      "평균제곱오차 (MSE)",
      "교차 엔트로피 (Cross-Entropy)",
      "지니 불순도",
      "KL 발산"
    ],
    "answer": 0,
    "okMsg": "선형회귀 대표 손실함수 = MSE = (1/N) Σ (y_i - ŷ_i)²!",
    "explanationHtml": "<strong>최소제곱법(OLS)</strong>은 잔차 제곱합(SSE) 또는 평균제곱오차(MSE)를 최소화하는 가중치를 찾습니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "다변량 선형회귀 <code>y = Xw + ε</code>에서 MSE를 최소화하는 가중치 <code>w</code>를 행렬식으로 한 번에 구하는 <strong>정규방정식(Normal Equation)</strong>은?",
    "choices": [
      "<code>w = (X^T X)^(-1) X^T y</code>",
      "<code>w = (X^T y)^(-1) X^T X</code>",
      "<code>w = X^T y</code>",
      "<code>w = (X X^T) y</code>"
    ],
    "answer": 0,
    "okMsg": "정규방정식: w = (XᵀX)⁻¹ Xᵀy!",
    "explanationHtml": "손실함수의 그래디언트를 0으로 두고 풀면 닫힌 해 <code>(X^T X)^(-1) X^T y</code>가 도출됩니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "특징 차원 수 <code>d</code>가 매우 클 때 정규방정식 대신 <strong>경사하강법(Gradient Descent)</strong>을 선호하는 주된 이유는?",
    "choices": [
      "역행렬 <code>(X^T X)^(-1)</code> 계산에 <code>O(d³)</code>의 막대한 연산 비용이 들고 특이행렬일 때 역행렬이 존재하지 않을 수 있기 때문이다.",
      "경사하강법은 학습률이 필요 없기 때문이다.",
      "정규방정식은 1차원 데이터에만 쓸 수 있기 때문이다.",
      "경사하강법이 항상 1번 만에 끝나기 때문이다."
    ],
    "answer": 0,
    "okMsg": "역행렬 계산 O(d³) 부담 & 다중공선성 시 역행렬 불가 → 고차원에선 경사하강법!",
    "explanationHtml": "고차원 대용량 데이터에서는 반복적으로 기울기 반대 방향으로 이동하는 경사하강법이 훨씬 효율적입니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "이름은 '회귀'이지만 실제로는 <strong>이진 분류(Classification)</strong>에 사용되며, 선형 결합 출력을 <code>0</code>과 <code>1</code> 사이의 확률로 변환하는 모델은?",
    "choices": [
      "로지스틱 회귀 (Logistic Regression)",
      "다항 선형회귀",
      "릿지 회귀",
      "K-평균"
    ],
    "answer": 0,
    "okMsg": "로지스틱 회귀 = 선형 결합 + 시그모이드 함수 → 0~1 확률 출력 → 이진 분류!",
    "explanationHtml": "<strong>로지스틱 회귀</strong>는 시그모이드 함수 <code>σ(z) = 1 / (1 + e^(-z))</code>로 클래스 1에 속할 확률을 예측합니다."
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "로지스틱(시그모이드) 함수 <code>σ(z) = 1 / (1 + e^(-z))</code>에서 <code>z = 0</code>일 때의 출력값과 임계값 0.5 기준 결정경계 식은?",
    "choices": [
      "출력값 <code>0.5</code>, 결정경계 <code>w^T x + b = 0</code>",
      "출력값 <code>0</code>, 결정경계 <code>w^T x + b = 1</code>",
      "출력값 <code>1</code>, 결정경계 <code>w^T x + b = -1</code>",
      "출력값 <code>-0.5</code>, 결정경계 <code>w^T x = 0.5</code>"
    ],
    "answer": 0,
    "okMsg": "z = 0일 때 σ(0) = 1/(1+1) = 0.5 → 결정경계는 선형 초평면 wᵀx + b = 0!",
    "explanationHtml": "<code>σ(z) >= 0.5</code>는 <code>z = w^T x + b >= 0</code>과 동치이므로 로지스틱 회귀는 선형 결정경계를 형성합니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "로지스틱 회귀 학습 시 MSE 대신 <strong>이진 교차 엔트로피(Binary Cross-Entropy / 로그 손실)</strong>를 사용하는 이유는?",
    "choices": [
      "시그모이드와 MSE를 결합하면 비볼록(Non-convex) 함수가 되어 지역 최솟값에 빠지기 쉽지만, 교차 엔트로피는 볼록(Convex) 함수를 보장하기 때문이다.",
      "교차 엔트로피가 항상 음수이기 때문이다.",
      "MSE는 분류에서 계산할 수 없기 때문이다.",
      "교차 엔트로피는 미분이 불가능하기 때문이다."
    ],
    "answer": 0,
    "okMsg": "로지스틱 회귀 + 교차 엔트로피 = 전역 최솟값이 보장되는 볼록(Convex) 최적화!",
    "explanationHtml": "교차 엔트로피는 최대우도추정(MLE)에서 자연스럽게 유도되며, 오답 확신이 클수록 큰 페널티를 부과합니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "다중 클래스(3개 이상) 분류로 로지스틱 회귀를 확장할 때 출력층에서 각 클래스 확률 합이 1이 되도록 변환하는 함수는?",
    "choices": [
      "소프트맥스 (Softmax) 함수",
      "ReLU 함수",
      "계단 함수",
      "항등 함수"
    ],
    "answer": 0,
    "okMsg": "이진 분류 = 시그모이드, 다중 클래스 분류 = 소프트맥스(확률 합 = 1)!",
    "explanationHtml": "<strong>소프트맥스</strong>는 각 클래스의 로짓 지수값을 전체 합으로 나누어 확률 분포를 만듭니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "선형회귀에서 과적합을 방지하기 위해 손실함수에 가중치 제곱합 <code>λ Σ w_j²</code> 페널티를 추가하는 <strong>L2 정규화</strong> 회귀는?",
    "choices": [
      "릿지 회귀 (Ridge Regression)",
      "라쏘 회귀 (Lasso Regression)",
      "로지스틱 회귀",
      "단순 선형회귀"
    ],
    "answer": 0,
    "okMsg": "L2 정규화(제곱합) = 릿지(Ridge) / L1 정규화(절댓값합, 희소 가중치) = 라쏘(Lasso)!",
    "explanationHtml": "릿지(L2)는 가중치를 고르게 작게 만들고, 라쏘(L1)는 불필요한 특징의 가중치를 정확히 0으로 만듭니다.", "explainDiagram": "ml_overfit"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "단순 선형회귀 모델의 설명력을 나타내며, <code>1</code>에 가까울수록 모델이 데이터의 분산을 잘 설명함을 뜻하는 지표는?",
    "choices": [
      "결정계수 (R²)",
      "F1-Score",
      "혼동 행렬",
      "엔트로피"
    ],
    "answer": 0,
    "okMsg": "R² = 1 - (SSE / SST) — 1에 가까울수록 회귀 모델 설명력 우수!",
    "explanationHtml": "결정계수 <code>R²</code>는 전체 변동 중 회귀 모델이 설명하는 변동의 비율입니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "비지도학습의 대표 영역인 <strong>군집화(Clustering)</strong>의 목표로 가장 알맞은 것은?",
    "choices": [
      "같은 군집 내 데이터 간 유사도는 최대화하고, 서로 다른 군집 간 유사도는 최소화(거리는 최대화)하도록 그룹화한다.",
      "정답 레이블을 이용해 새로운 데이터의 클래스를 맞춘다.",
      "모든 데이터를 무조건 1개의 군집으로 합친다.",
      "데이터의 차원을 항상 10배로 늘린다."
    ],
    "answer": 0,
    "okMsg": "군집 내 응집도(유사도) 최대화 + 군집 간 분리도(거리) 최대화!",
    "explanationHtml": "군집화는 레이블 없이 데이터 자체의 거리·유사도 구조만으로 자연스러운 그룹을 찾습니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "<strong>K-평균(K-Means) 군집화</strong> 알고리즘의 반복 수행 2단계로 올바른 것은?",
    "choices": [
      "① 각 데이터를 가장 가까운 중심점 군집에 할당 → ② 각 군집의 평균으로 중심점 갱신",
      "① 모든 데이터를 무작위 삭제 → ② 거리 계산",
      "① 레이블을 입력받음 → ② 역전파 수행",
      "① 덴드로그램 생성 → ② 최대 마진 계산"
    ],
    "answer": 0,
    "okMsg": "할당(Assignment) ↔ 중심점 갱신(Update)을 중심점이 변하지 않을 때까지 반복!",
    "explanationHtml": "초기 <code>K</code>개 중심점을 정한 뒤 할당과 평균 재계산을 수렴할 때까지 반복합니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "K-평균(K-Means) 알고리즘의 <strong>단점(한계)</strong>으로 옳지 <strong>않은</strong> 것은?",
    "choices": [
      "군집의 개수 <code>K</code>를 사전에 사용자가 지정해야 한다.",
      "초기 중심점 선택에 따라 결과가 달라지며 지역 최솟값에 빠질 수 있다.",
      "이상치(Outlier)나 비구형(초승달 모양 등) 군집에 취약하다.",
      "계산 복잡도가 매우 높아 소규모 데이터에서도 절대 수렴하지 않는다."
    ],
    "answer": 3,
    "okMsg": "K-Means는 오히려 속도가 매우 빠르고 대용량 데이터에도 잘 수렴하는 것이 장점!",
    "explanationHtml": "K-Means는 빠르고 단순하지만 <code>K</code> 사전 지정, 초기값 민감성, 구형 군집 가정, 이상치 취약성이 단점입니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "K-평균 군집화에서 초기 중심점을 서로 멀리 떨어지게 확률적으로 선택해 초기값 민감성 문제를 개선한 방법은?",
    "choices": [
      "K-Means++",
      "AdaBoost",
      "PCA",
      "Dropout"
    ],
    "answer": 0,
    "okMsg": "초기 중심점을 최대한 퍼뜨려 배치하는 K-Means++!",
    "explanationHtml": "<strong>K-Means++</strong>는 기존 중심점에서 거리가 먼 점에 높은 확률을 부여해 초기 중심점을 선택합니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "K-평균에서 적절한 군집 수 <code>K</code>를 찾기 위해 <code>K</code> 증가에 따른 군집 내 제곱합 오차(SSE/Inertia)가 급격히 완만해지는 꺾임 지점을 찾는 방법은?",
    "choices": [
      "엘보우 방법 (Elbow Method)",
      "역전파 방법",
      "커널 트릭",
      "Runs 검정"
    ],
    "answer": 0,
    "okMsg": "팔꿈치처럼 꺾이는 지점(Elbow)에서 최적 K 선택!",
    "explanationHtml": "팔꿈치 지점 이후로는 <code>K</code>를 늘려도 SSE 감소 폭이 미미해집니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "군집 개수 <code>K</code>를 미리 지정하지 않고, 데이터 간 병합·분할 과정을 트리 형태로 시각화하는 군집화 방법은?",
    "choices": [
      "계층적 군집화 (Hierarchical Clustering)",
      "로지스틱 회귀",
      "가우시안 베이즈",
      "Q-학습"
    ],
    "answer": 0,
    "okMsg": "K 사전 지정 불필요 · 트리(덴드로그램)로 시각화 = 계층적 군집화!",
    "explanationHtml": "계층적 군집화는 원하는 높이에서 덴드로그램을 잘라 임의 개수의 군집을 얻을 수 있습니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "계층적 군집화 중 각 개별 데이터를 하나의 군집으로 시작해 가장 가까운 두 군집을 차례로 합쳐 나가는 상향식(Bottom-up) 방법은?",
    "choices": [
      "병합적 군집화 (Agglomerative Clustering)",
      "분할적 군집화 (Divisive Clustering)",
      "K-평균 군집화",
      "랜덤 포레스트"
    ],
    "answer": 0,
    "okMsg": "개별 점 → 점차 합침 = 병합적(Agglomerative) / 전체 1개 → 쪼갬 = 분할적(Divisive)!",
    "explanationHtml": "실전에서 가장 널리 쓰이는 계층적 군집화가 상향식 <strong>병합적 방법</strong>입니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "계층적 군집화의 병합 과정을 계층적 나무 그림으로 표현한 도표의 이름은?",
    "choices": [
      "덴드로그램 (Dendrogram)",
      "혼동 행렬",
      "ROC 곡선",
      "파스 트리"
    ],
    "answer": 0,
    "okMsg": "계층적 군집화 병합 트리 도표 = 덴드로그램!",
    "explanationHtml": "<strong>덴드로그램</strong>의 세로축은 병합 시점의 군집 간 거리(비유사도)를 나타냅니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "병합적 계층 군집화에서 두 군집 간 거리를 <strong>각 군집에서 가장 가까운 두 점 사이의 거리</strong>로 정의하는 연결법은?",
    "choices": [
      "단일 연결 (Single Linkage / 최단 연결)",
      "완전 연결 (Complete Linkage / 최장 연결)",
      "평균 연결 (Average Linkage)",
      "와드 연결 (Ward Linkage)"
    ],
    "answer": 0,
    "okMsg": "가장 가까운 점 = 단일 연결(체인 효과 주의) / 가장 먼 점 = 완전 연결!",
    "explanationHtml": "단일 연결은 비구형 군집도 잡지만 길게 이어지는 체인 효과(chaining)가 생길 수 있습니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "군집화 결과를 레이블 없이 자체적으로 평가할 때, 같은 군집 내 거리(응집도)와 가장 가까운 타 군집까지 거리(분리도)를 비교해 <code>-1 ~ +1</code> 사이 값으로 나타내는 지표는?",
    "choices": [
      "실루엣 계수 (Silhouette Coefficient)",
      "교차 엔트로피",
      "정밀도",
      "평균절대오차"
    ],
    "answer": 0,
    "okMsg": "실루엣 계수가 +1에 가까울수록 군집이 잘 분리되고 응집됨!",
    "explanationHtml": "실루엣 계수 <code>(b - a) / max(a, b)</code>는 정답 레이블 없는 비지도 군집 품질 평가의 핵심 지표입니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "데이터의 차원(특징 수)이 지나치게 커지면 데이터 공간이 희소해져 거리 의미가 퇴색되고 필요 샘플 수가 지수적으로 폭증하는 현상은?",
    "choices": [
      "차원의 저주 (Curse of Dimensionality)",
      "기울기 소실",
      "거짓 포화",
      "과소적합"
    ],
    "answer": 0,
    "okMsg": "고차원 공간의 희소성과 연산 폭증 문제 = 차원의 저주!",
    "explanationHtml": "<strong>차원의 저주</strong>를 해결하고 학습 효율을 높이기 위해 특징 선택과 특징 추출(차원 축소)을 수행합니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "<strong>특징 선택(Feature Selection)</strong>과 <strong>특징 추출(Feature Extraction)</strong>의 차이를 바르게 설명한 것은?",
    "choices": [
      "특징 선택은 기존 특징 중 일부를 고르는 것이고, 특징 추출은 기존 특징들을 변환·결합해 새로운 저차원 특징을 생성한다.",
      "특징 선택은 새로운 축을 만들고, 특징 추출은 원본 특징을 그대로 유지한다.",
      "둘 다 항상 차원을 늘린다.",
      "특징 추출은 지도학습에서만 쓴다."
    ],
    "answer": 0,
    "okMsg": "선택 = 원본 부분집합 고르기 / 추출 = 선형·비선형 변환으로 새 축 생성(PCA, LDA)!",
    "explanationHtml": "PCA와 LDA는 기존 특징들의 선형 결합으로 새로운 특징 축을 만드는 <strong>특징 추출</strong> 기법입니다."
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "<strong>주성분분석(PCA)</strong>이 데이터를 투영할 새로운 축(주성분)을 찾는 기준으로 올바른 것은?",
    "choices": [
      "투영된 데이터의 분산(정보량)이 최대가 되는 직교 축을 찾는다.",
      "투영된 데이터의 분산을 0으로 만든다.",
      "클래스 레이블을 이용해 클래스 간 평균 거리를 최대화한다.",
      "무작위로 축을 선택한다."
    ],
    "answer": 0,
    "okMsg": "PCA = 비지도학습 · 공분산 행렬의 고유벡터 중 분산(고유값)이 가장 큰 직교 축 선택!",
    "explanationHtml": "PCA는 레이블을 쓰지 않으며(비지도), 데이터 분산이 최대인 방향(최대 고유값의 고유벡터)을 주성분으로 삼습니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "PCA에서 제1주성분과 제2주성분 사이의 기하학적 관계는?",
    "choices": [
      "서로 직교(Orthogonal, 내적 = 0)하며 상관관계가 없다.",
      "서로 평행하다.",
      "항상 45도를 이룬다.",
      "같은 방향을 가리킨다."
    ],
    "answer": 0,
    "okMsg": "대칭 공분산 행렬의 고유벡터들 → 서로 직교(비상관)!",
    "explanationHtml": "주성분들은 서로 직교하므로 추출된 새 특징들 사이의 중복 상관관계가 제거됩니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "<strong>선형판별분석(LDA)</strong>이 차원 축소 축을 찾는 핵심 기준으로 올바른 것은?",
    "choices": [
      "클래스 간 분산(S_B)은 최대화하고, 클래스 내 분산(S_W)은 최소화하는 축을 찾는다.",
      "클래스 레이블을 무시하고 전체 분산만 최대화한다.",
      "클래스 내 분산을 무한대로 키운다.",
      "데이터 개수를 절반으로 줄인다."
    ],
    "answer": 0,
    "okMsg": "LDA = 지도학습 · 클래스 간 분리↑(S_B 최대) & 같은 클래스 응집↑(S_W 최소)!",
    "explanationHtml": "LDA는 레이블을 활용하는 <strong>지도 차원 축소</strong>로, 분류 성능 극대화에 최적화된 축을 찾습니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "PCA와 LDA의 결정적 차이점을 바르게 비교한 것은?",
    "choices": [
      "PCA는 레이블을 쓰지 않는 비지도 방법이고, LDA는 클래스 레이블을 활용하는 지도 방법이다.",
      "PCA는 지도 방법이고, LDA는 비지도 방법이다.",
      "둘 다 비선형 신경망 기반이다.",
      "LDA는 2개 이상의 클래스를 다룰 수 없다."
    ],
    "answer": 0,
    "okMsg": "PCA(비지도 · 분산 최대화) vs LDA(지도 · 클래스 분리도 최대화)!",
    "explanationHtml": "분류가 최종 목적인 경우, 레이블을 활용하는 LDA가 PCA보다 유리한 축을 찾을 때가 많습니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "클래스 개수가 <code>C</code>개인 다중 분류 문제에서 LDA로 추출할 수 있는 최대 판별 축(차원)의 개수는?",
    "choices": [
      "<code>C - 1</code>개",
      "<code>C</code>개",
      "<code>C + 1</code>개",
      "<code>C²</code>개"
    ],
    "answer": 0,
    "okMsg": "클래스 간 산포행렬 S_B의 계수(rank)가 최대 C-1이므로 LDA 최대 차원은 C - 1!",
    "explanationHtml": "예를 들어 3개 클래스라면 LDA로 최대 <code>3 - 1 = 2</code>차원까지만 투영할 수 있습니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "고차원 데이터 점들 사이의 <strong>쌍별 거리(유사도)를 저차원 공간에서도 최대한 보존</strong>하도록 매핑하는 거리 기반 차원 축소 기법은?",
    "choices": [
      "다차원 척도법 (MDS)",
      "선형회귀",
      "나이브 베이즈",
      "Q-학습"
    ],
    "answer": 0,
    "okMsg": "고차원 거리 행렬을 저차원에서 보존 = MDS (다차원 척도법)!",
    "explanationHtml": "<strong>MDS(Multidimensional Scaling)</strong>와 비선형 국소 이웃 보존 기법인 <strong>t-SNE</strong>가 대표적 거리 기반 차원 축소입니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "고차원 데이터의 복잡한 비선형 매니폴드 구조를 2차원·3차원으로 <strong>시각화</strong>할 때 국소 이웃 확률 분포를 보존하는 데 탁월한 기법은?",
    "choices": [
      "t-SNE",
      "단순 선형회귀",
      "K-Means",
      "퍼셉트론"
    ],
    "answer": 0,
    "okMsg": "비선형 고차원 시각화 최강자 = t-SNE!",
    "explanationHtml": "t-SNE는 고차원 이웃 확률과 저차원 t-분포 확률 간의 KL 발산을 최소화해 시각화에 뛰어납니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "PCA를 수행하기 전에 각 특징의 평균을 0으로 맞추는 <strong>중심화(Centering)</strong>와 스케일링이 중요한 이유는?",
    "choices": [
      "분산이 큰 특정 단위의 특징에 주성분이 왜곡되지 않고 순수한 상관 구조를 반영하기 위해서다.",
      "고유값을 모두 0으로 만들기 위해서다.",
      "비지도학습을 지도학습으로 바꾸기 위해서다.",
      "데이터를 정수형으로 변환하기 위해서다."
    ],
    "answer": 0,
    "okMsg": "PCA는 분산을 최대화하므로 단위(스케일)가 큰 변수에 끌려가지 않도록 표준화가 필수!",
    "explanationHtml": "단위가 큰 특징은 자동으로 분산이 커지므로 표준화 후 PCA를 적용해야 공정합니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "여러 개의 비교적 단순한 약한 학습기(Weak Learner)를 결합해 단일 모델보다 뛰어난 일반화 성능을 얻는 기법은?",
    "choices": [
      "앙상블 학습 (Ensemble Learning)",
      "단층 퍼셉트론",
      "주성분분석",
      "선형회귀"
    ],
    "answer": 0,
    "okMsg": "집단 지성으로 일반화 오차를 줄이는 앙상블 학습!",
    "explanationHtml": "배깅(Bagging), 부스팅(Boosting), 스태킹(Stacking)이 대표적인 앙상블 기법입니다."
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "훈련 데이터에서 <strong>복원 추출(Bootstrap)</strong>로 여러 부분 데이터셋을 만들어 각 모델을 <strong>병렬</strong>로 독립 학습한 뒤 투표·평균으로 결합해 주로 <strong>분산(Variance)을 줄이는</strong> 앙상블 기법은?",
    "choices": [
      "배깅 (Bagging)",
      "부스팅 (Boosting)",
      "경사하강법",
      "역전파"
    ],
    "answer": 0,
    "okMsg": "복원추출 + 병렬 독립 학습 + 분산 감소 = 배깅(Bagging)!",
    "explanationHtml": "<strong>배깅(Bootstrap Aggregating)</strong>은 과적합되기 쉬운 고분산 모델(깊은 결정 트리 등)의 분산을 효과적으로 낮춥니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "이전 학습기가 틀린(오차가 큰) 데이터에 더 큰 가중치를 주거나 잔차를 학습하며 모델들을 <strong>순차적</strong>으로 이어 붙여 주로 <strong>편향(Bias)을 줄이는</strong> 앙상블 기법은?",
    "choices": [
      "부스팅 (Boosting)",
      "배깅 (Bagging)",
      "계층적 군집화",
      "PCA"
    ],
    "answer": 0,
    "okMsg": "오답 집중 + 순차 학습 + 편향 감소 = 부스팅(AdaBoost, Gradient Boosting, XGBoost)!",
    "explanationHtml": "<strong>부스팅</strong>은 약한 학습기를 순차적으로 보완해 강한 학습기를 만듭니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "결정 트리(Decision Tree)에서 분할 기준을 정할 때 불순도(Impurity)를 측정하는 대표 지표 두 가지는?",
    "choices": [
      "엔트로피(정보이득)와 지니 불순도(Gini Impurity)",
      "유클리드 거리와 맨해튼 거리",
      "시그모이드와 소프트맥스",
      "고유값과 고유벡터"
    ],
    "answer": 0,
    "okMsg": "ID3/C4.5 = 엔트로피·정보이득 / CART = 지니 불순도!",
    "explanationHtml": "분할 후 불순도가 가장 크게 감소(정보이득 최대)하는 특징과 임계값을 선택합니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "어느 노드에 속한 모든 데이터가 <strong>전부 같은 하나의 클래스</strong>로만 이루어져 있을 때(완벽히 순수한 상태), 엔트로피와 지니 불순도의 값은?",
    "choices": [
      "둘 다 <code>0</code>",
      "둘 다 <code>1</code>",
      "엔트로피 1, 지니 0.5",
      "무한대"
    ],
    "answer": 0,
    "okMsg": "완벽히 순수한 노드 = 불순도(엔트로피·지니) 모두 0!",
    "explanationHtml": "혼합이 전혀 없을 때 불순도는 최솟값 <code>0</code>이며, 50:50으로 반반 섞였을 때 이진 분류 불순도가 최대(엔트로피 1, 지니 0.5)입니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "결정 트리가 훈련 데이터에 지나치게 깊게 자라 과적합되는 것을 막기 위해 사용하는 대표적인 기법은?",
    "choices": [
      "가지치기 (Pruning) 및 최대 깊이(max_depth) 제한",
      "학습률 무한 증가",
      "모든 특징 삭제",
      "배치 크기 1 고정"
    ],
    "answer": 0,
    "okMsg": "사전 가지치기(깊이·최소샘플 제한) & 사후 가지치기(Pruning)로 과적합 방지!",
    "explanationHtml": "결정 트리는 제한을 두지 않으면 리프당 샘플 1개까지 쪼개져 심각한 과적합을 일으킵니다.", "explainDiagram": "ml_overfit"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "<strong>랜덤 포레스트(Random Forest)</strong>가 단순 배깅 결정 트리보다 트리 간 상관관계를 더 낮춰 일반화 성능을 높이는 핵심 장치는?",
    "choices": [
      "데이터 부트스트랩(행 무작위)뿐만 아니라, 각 노드 분할 시 전체 특징 중 일부만 무작위로 선택(열 무작위)한다.",
      "항상 단 1개의 트리만 만든다.",
      "모든 트리에 똑같은 데이터와 똑같은 특징만 준다.",
      "결정 트리를 선형회귀로 바꾼다."
    ],
    "answer": 0,
    "okMsg": "랜덤 포레스트 = 배깅(데이터 무작위) + 분할 시 특징(Feature) 무작위 부분집합 선택!",
    "explanationHtml": "강력한 특정 특징 하나가 모든 트리의 루트를 독점하는 현상을 깨뜨려 트리 다양성을 극대화합니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "<strong>AdaBoost</strong> 알고리즘이 다음 단계 학습기를 훈련시킬 때 수행하는 핵심 동작은?",
    "choices": [
      "이전 단계에서 잘못 분류된 샘플의 가중치를 높이고, 정확히 분류된 샘플의 가중치를 낮춘다.",
      "잘못 분류된 샘플을 데이터셋에서 영구 삭제한다.",
      "모든 샘플 가중치를 매번 0으로 초기화한다.",
      "모든 학습기를 동시에 병렬 학습한다."
    ],
    "answer": 0,
    "okMsg": "틀린 문제에 가중치 UP → 다음 약한 학습기가 오답에 집중!",
    "explanationHtml": "AdaBoost는 오분류 샘플 가중치를 키워 어려운 경계 영역을 집중 공략합니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "<strong>그래디언트 부스팅(Gradient Boosting)</strong>이 순차적으로 새 트리를 학습할 때 예측 대상으로 삼는 것은?",
    "choices": [
      "이전 모델까지 예측 결과의 잔차(손실함수의 음의 그래디언트)",
      "무작위 난수",
      "입력 특징의 분산",
      "클래스 사전확률"
    ],
    "answer": 0,
    "okMsg": "이전 모델이 못 맞춘 오차(잔차·음의 그래디언트)를 다음 트리가 계속 메워 나감!",
    "explanationHtml": "함수 공간에서의 경사하강법으로 잔차를 단계적으로 줄여 나가며 XGBoost, LightGBM의 기반이 됩니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "결정 트리 모델의 가장 큰 실무적 장점 중 하나는?",
    "choices": [
      "IF-THEN 규칙으로 표현되어 인간이 직관적으로 이해·해석하기 쉽고(높은 설명력), 특징 스케일링이 거의 필요 없다.",
      "선형 분리 가능한 데이터만 다룰 수 있다.",
      "연속형 변수에는 절대 쓸 수 없다.",
      "과적합이 절대 일어나지 않는다."
    ],
    "answer": 0,
    "okMsg": "화이트박스 해석력 + 스케일링 불필요 + 비선형 경계 가능!",
    "explanationHtml": "결정 트리는 스케일에 무관하며 규칙 해석이 투명해 의료·금융 심사 등 설명 가능성이 중요한 곳에 강합니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "<strong>서포트 벡터 머신(SVM)</strong>이 수많은 선형 결정경계 중 최적의 초평면을 선택하는 핵심 기준은?",
    "choices": [
      "두 클래스 사이의 여백인 <strong>마진(Margin)을 최대화</strong>하는 초평면",
      "마진을 0으로 만드는 초평면",
      "훈련 데이터 평균점만 지나는 초평면",
      "무작위 각도의 초평면"
    ],
    "answer": 0,
    "okMsg": "SVM = 최대 마진 분류기 (Maximum Margin Classifier) → 일반화 오차 최소화!",
    "explanationHtml": "마진이 넓을수록 새로운 테스트 데이터가 들어와도 오분류될 확률이 낮아집니다.", "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "SVM에서 최적 결정경계의 위치와 방향을 직접 결정짓는, 경계에 가장 가까이 위치한 핵심 훈련 데이터 점들을 무엇이라 하는가?",
    "choices": [
      "서포트 벡터 (Support Vectors)",
      "중심점 (Centroids)",
      "주성분 (Principal Components)",
      "리프 노드 (Leaf Nodes)"
    ],
    "answer": 0,
    "okMsg": "경계선을 떠받치는 가장 가까운 핵심 점들 = 서포트 벡터!",
    "explanationHtml": "서포트 벡터가 아닌 멀리 떨어진 점들은 제거해도 결정경계가 전혀 변하지 않습니다.", "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "데이터에 잡음이나 이상치가 섞여 완벽한 선형 분리가 불가능할 때, 약간의 마진 위반(슬랙 변수 <code>ξ_i</code>)을 허용하는 SVM 기법은?",
    "choices": [
      "소프트 마진 SVM (Soft Margin SVM)",
      "하드 마진 SVM",
      "단일 연결 군집화",
      "정규방정식"
    ],
    "answer": 0,
    "okMsg": "오류 허용 없이 빡빡하게 = 하드 마진 / 슬랙 변수로 유연하게 허용 = 소프트 마진!",
    "explanationHtml": "소프트 마진 SVM은 <code>(1/2)||w||² + C Σ ξ_i</code>를 최소화해 마진 최대화와 오분류 허용의 균형을 맞춥니다.", "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "소프트 마진 SVM에서 규제 하이퍼파라미터 <strong><code>C</code>를 매우 크게</strong> 설정했을 때 나타나는 현상은?",
    "choices": [
      "오분류 페널티가 커져 마진이 좁아지고 훈련 데이터에 빡빡하게 맞춰져 과적합 위험이 커진다.",
      "오분류를 매우 관대하게 허용해 마진이 넓어지고 과소적합된다.",
      "서포트 벡터가 모두 사라진다.",
      "선형 커널이 자동으로 RBF 커널로 바뀐다."
    ],
    "answer": 0,
    "okMsg": "C 큼 = 오분류 엄격 금지(좁은 마진, 과적합 위험) / C 작음 = 관대한 마진(넓은 마진, 과소적합 위험)!",
    "explanationHtml": "<code>C</code>는 마진 위반에 대한 벌점 가중치입니다.", "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "원래 저차원 공간에서는 선형 분리가 불가능한 데이터를 고차원 특징 공간으로 사상해 선형 분리하되, 고차원 좌표를 직접 계산하지 않고 내적 함수로 대체하는 핵심 기법은?",
    "choices": [
      "커널 트릭 (Kernel Trick)",
      "드롭아웃",
      "배치 정규화",
      "역변환법"
    ],
    "answer": 0,
    "okMsg": "고차원 매핑 Φ(x)·Φ(z)를 직접 계산하지 않고 K(x, z)로 한 번에 계산 = 커널 트릭!",
    "explanationHtml": "<strong>커널 트릭</strong> 덕분에 무한 차원(RBF 커널)에서도 효율적으로 비선형 결정경계를 구할 수 있습니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "SVM에서 가장 널리 쓰이는 비선형 커널로, 두 점 사이의 거리에 따라 유사도를 지수적으로 감소시키는 <code>K(x, z) = exp(-γ ||x - z||²)</code> 커널은?",
    "choices": [
      "RBF 커널 (가우시안 커널)",
      "선형 커널",
      "다항 커널",
      "시그모이드 손실"
    ],
    "answer": 0,
    "okMsg": "exp(-γ ||x - z||²) = RBF (Radial Basis Function, 가우시안) 커널!",
    "explanationHtml": "RBF 커널은 데이터를 사실상 무한 차원으로 매핑해 매우 유연한 비선형 경계를 만듭니다.", "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "RBF 커널 SVM에서 하이퍼파라미터 <strong><code>γ</code>(감마)가 매우 클 때</strong> 결정경계의 변화는?",
    "choices": [
      "각 훈련 샘플의 영향 범위가 좁아져 결정경계가 매우 구불구불해지며 과적합 위험이 높아진다.",
      "결정경계가 직선에 가깝게 매우 부드러워진다.",
      "마진이 무한대로 넓어진다.",
      "연산이 선형 커널과 완전히 같아진다."
    ],
    "answer": 0,
    "okMsg": "γ 큼 = 좁은 영향 반경(뾰족한 섬 모양 경계, 과적합) / γ 작음 = 넓은 반경(부드러운 경계)!",
    "explanationHtml": "<code>γ</code>는 가우시안 종 모양의 폭을 조절하는 역분산 파라미터입니다.", "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "SVM의 마진 폭은 가중치 벡터 <code>w</code>의 크기 <code>||w||</code>와 어떤 관계가 있는가?",
    "choices": [
      "마진 폭은 <code>2 / ||w||</code>이므로 마진을 최대화하는 것은 <code>||w||²</code>를 최소화하는 것과 같다.",
      "마진 폭은 <code>||w||</code>에 정비례한다.",
      "마진 폭은 <code>w</code>와 무관하다.",
      "마진 폭은 항상 1이다."
    ],
    "answer": 0,
    "okMsg": "마진 = 2 / ||w|| → 마진 최대화 ⇔ (1/2)||w||² 최소화 (이차계획법 볼록 최적화)!",
    "explanationHtml": "이 변환 덕분에 SVM은 전역 최솟값이 유일하게 존재하는 볼록 최적화 문제로 풀립니다.", "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "기본적으로 이진 분류기인 SVM을 다중 클래스(K개 클래스) 분류로 확장하는 두 가지 대표 전략은?",
    "choices": [
      "일대다(OvR / One-vs-Rest)와 일대일(OvO / One-vs-One)",
      "배깅과 부스팅",
      "PCA와 LDA",
      "전위와 후위"
    ],
    "answer": 0,
    "okMsg": "OvR(K개 분류기) vs OvO(K(K-1)/2개 쌍별 분류기)!",
    "explanationHtml": "SVM은 이진 초평면 기반이므로 OvR 또는 OvO 전략으로 다중 클래스를 처리합니다.", "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "SVM 학습 전 입력 특징의 <strong>스케일링(표준화)</strong>이 매우 중요한 이유는?",
    "choices": [
      "마진 거리 계산과 커널 내적이 특징 스케일에 직접 의존하므로, 스케일이 다르면 결정경계가 왜곡되기 때문이다.",
      "SVM은 0과 1만 입력받을 수 있기 때문이다.",
      "스케일링을 안 하면 결정 트리로 바뀌기 때문이다.",
      "서포트 벡터 개수가 0이 되기 때문이다."
    ],
    "answer": 0,
    "okMsg": "거리·내적 기반(KNN, SVM, K-Means, PCA)은 특징 스케일링 필수!",
    "explanationHtml": "특징 단위가 다르면 큰 단위 축에 마진이 지배당해 최적 초평면이 크게 망가집니다.", "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "프랑크 로젠블라트가 제안한 <strong>단층 퍼셉트론(Single-layer Perceptron)</strong>이 원천적으로 해결할 수 없는 대표적 비선형 논리 문제는?",
    "choices": [
      "XOR 문제",
      "AND 문제",
      "OR 문제",
      "NOT 문제"
    ],
    "answer": 0,
    "okMsg": "AND·OR·NOT은 직선 하나로 분리 가능, XOR은 선형 분리 불가 → 단층 퍼셉트론의 한계!",
    "explanationHtml": "단층 퍼셉트론은 선형 결정경계만 만들 수 있어 비선형인 <strong>XOR</strong> 문제를 풀지 못했고, 이는 은닉층을 둔 다층 퍼셉트론(MLP)으로 해결되었습니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "다층 퍼셉트론(MLP)의 은닉층에서 <strong>비선형 활성화 함수</strong>를 반드시 사용해야 하는 이유는?",
    "choices": [
      "선형 함수만 여러 층 쌓아도 결국 하나의 단층 선형 변환과 수학적으로 동일해져 비선형 문제를 표현할 수 없기 때문이다.",
      "비선형 함수를 쓰면 행렬 곱셈이 사라지기 때문이다.",
      "출력을 항상 정수로 만들기 위해서다.",
      "가중치를 모두 0으로 만들기 위해서다."
    ],
    "answer": 0,
    "okMsg": "선형 × 선형 = 선형! 층을 쌓는 의미(비선형 표현력)를 얻으려면 비선형 활성화 함수 필수!",
    "explanationHtml": "비선형 활성화 함수가 있어야 다층 신경망이 임의의 복잡한 비선형 결정경계를 근사할 수 있습니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "9강 / 출석수업 핵심 예상",
    "stemHtml": "심층 신경망에서 시그모이드(Sigmoid) 대신 가장 널리 쓰이며 <code>f(x) = max(0, x)</code>로 정의되어 양수 구간 기울기 소실을 크게 완화하는 활성화 함수는?",
    "choices": [
      "ReLU",
      "Sigmoid",
      "Step Function",
      "Softmax"
    ],
    "answer": 0,
    "okMsg": "ReLU = max(0, x) — 양수 구간 미분값이 1이라 기울기 소실 완화 & 초고속 연산!",
    "explanationHtml": "<strong>ReLU</strong>는 계산이 단순하고 양수 구간 포화가 없어 딥러닝 도약의 핵심 열쇠가 되었습니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "ReLU 활성화 함수에서 음수 입력이 계속 들어와 뉴런 출력과 기울기가 영구히 0이 되어 학습이 멈추는 <strong>죽은 ReLU(Dying ReLU)</strong> 문제를 해결하기 위해 음수 구간에 작은 기울기(예: 0.01)를 부여한 함수는?",
    "choices": [
      "Leaky ReLU",
      "Step Function",
      "Linear Function",
      "Sigmoid"
    ],
    "answer": 0,
    "okMsg": "음수 구간에도 작은 기울기 αx를 남겨 죽은 뉴런 방지 = Leaky ReLU!",
    "explanationHtml": "<code>f(x) = x (x>0), αx (x≤0)</code>인 <strong>Leaky ReLU</strong>는 음수 영역에서도 기울기가 흐르도록 유지합니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "9강 / 출석수업 핵심 예상",
    "stemHtml": "출력 범위가 <code>(-1, +1)</code>로 원점 중심(Zero-centered)이라 시그모이드<code>(0, 1)</code>보다 최적화에 유리하지만, 여전히 양극단 포화 시 기울기 소실이 발생하는 활성화 함수는?",
    "choices": [
      "Tanh (하이퍼볼릭 탄젠트)",
      "ReLU",
      "Leaky ReLU",
      "Softmax"
    ],
    "answer": 0,
    "okMsg": "Sigmoid는 (0, 1), Tanh는 (-1, 1) 원점 중심!",
    "explanationHtml": "<strong>Tanh</strong>는 평균이 0에 가까워 지그재그 업데이트를 줄이지만 <code>|x|</code>가 크면 기울기가 0에 수렴합니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "생물학적 뉴런의 구성 요소 중 다른 뉴런으로부터 입력 신호를 받아들이는 수상돌기(Dendrite)와 신호의 연결 강도에 해당하는 인공 신경망 요소는?",
    "choices": [
      "입력 노드와 가중치(Weight)",
      "손실함수와 옵티마이저",
      "배치 크기와 에폭",
      "풀링층과 패딩"
    ],
    "answer": 0,
    "okMsg": "수상돌기=입력, 시냅스 강도=가중치(Weight), 세포체 합산+발화=가중합+활성화함수!",
    "explanationHtml": "인공 뉴런은 입력과 가중치의 가중합에 편향(Bias)을 더한 뒤 활성화 함수를 통과시킵니다."
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "신경망의 각 뉴런에 추가하는 <strong>편향(Bias, <code>b</code>)</strong>의 기하학적 역할은?",
    "choices": [
      "결정경계(초평면)가 원점을 지나지 않고 자유롭게 평행 이동할 수 있게 해 모델의 표현력을 높인다.",
      "모든 입력을 0으로 만든다.",
      "가중치 개수를 줄인다.",
      "학습률을 자동으로 0으로 만든다."
    ],
    "answer": 0,
    "okMsg": "가중치 w는 기울기(방향), 편향 b는 절편(평행 이동)!",
    "explanationHtml": "편향이 없으면 결정경계가 항상 원점 <code>(0,0)</code>을 지나야 하는 심각한 제약이 생깁니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "은닉층이 1개 이상이고 충분한 뉴런과 비선형 활성화 함수를 갖춘 다층 퍼셉트론은 어떤 연속 함수든 원하는 정밀도로 근사할 수 있다는 정리는?",
    "choices": [
      "보편 근사 정리 (Universal Approximation Theorem)",
      "중심극한정리",
      "리틀의 법칙",
      "베이즈 정리"
    ],
    "answer": 0,
    "okMsg": "충분한 은닉 뉴런이 있으면 어떤 연속 함수도 근사 가능 = 보편 근사 정리!",
    "explanationHtml": "MLP의 강력한 이론적 표현력을 뒷받침하는 핵심 정리입니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "신경망의 모든 가중치를 <strong>전부 0으로 동일하게 초기화</strong>했을 때 발생하는 치명적인 문제는?",
    "choices": [
      "같은 층의 모든 뉴런이 똑같은 기울기를 받아 똑같이 업데이트되는 대칭성 문제(Symmetry Breaking 실패)로 학습이 진행되지 않는다.",
      "학습 속도가 10배 빨라진다.",
      "과적합이 완벽히 해결된다.",
      "ReLU가 시그모이드로 바뀐다."
    ],
    "answer": 0,
    "okMsg": "가중치 0 초기화 → 모든 뉴런이 복제인간처럼 똑같이 움직임 → 무작위 초기화(Xavier/He) 필수!",
    "explanationHtml": "대칭성을 깨뜨리기 위해 Xavier(Sigmoid/Tanh)나 He(ReLU) 같은 적절한 무작위 초기화를 사용합니다."
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "입력층 4개, 은닉층 5개, 출력층 3개로 구성된 완전연결 다층 퍼셉트론(편향 포함)의 총 학습 파라미터(가중치+편향) 개수는?",
    "choices": [
      "<code>(4×5 + 5) + (5×3 + 3) = 43</code>개",
      "<code>4×5 + 5×3 = 35</code>개",
      "<code>4 + 5 + 3 = 12</code>개",
      "<code>4×5×3 = 60</code>개"
    ],
    "answer": 0,
    "okMsg": "입력→은닉: 20+5=25개, 은닉→출력: 15+3=18개 → 총 43개!",
    "explanationHtml": "각 층 연결 가중치 <code>(이전×현재)</code>에 현재 층 편향 개수를 더해 총 43개입니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "다층 퍼셉트론에서 출력층의 오차를 입력층 방향으로 거꾸로 전파하며 각 가중치에 대한 손실함수의 기울기를 효율적으로 계산하는 알고리즘은?",
    "choices": [
      "오류 역전파 (Error Backpropagation)",
      "K-평균 군집화",
      "선형 합동법",
      "주성분분석"
    ],
    "answer": 0,
    "okMsg": "순전파(예측·손실 계산) → 역전파(연쇄법칙으로 기울기 계산) → 가중치 갱신!",
    "explanationHtml": "<strong>오류 역전파</strong>는 미분의 연쇄법칙(Chain Rule)을 적용해 다층 신경망 학습을 가능하게 했습니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "오류 역전파 알고리즘의 수학적 핵심 원리는?",
    "choices": [
      "합성함수의 미분법인 연쇄법칙 (Chain Rule)",
      "베이즈 정리",
      "몬테카를로 적분",
      "유클리드 호제법"
    ],
    "answer": 0,
    "okMsg": "∂L/∂w = (∂L/∂y)(∂y/∂z)(∂z/∂w) — 미분의 연쇄법칙!",
    "explanationHtml": "출력층에서 계산한 국소 기울기를 뒤층으로 계속 곱해 전달하므로 중복 계산이 획기적으로 줄어듭니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "시그모이드 활성화 함수를 쓰는 깊은 신경망에서 역전파 시 시그모이드 도함수 최댓값(<code>0.25</code>)이 계속 곱해져 앞쪽 층의 기울기가 0에 수렴해 학습이 멈추는 현상은?",
    "choices": [
      "기울기 소실 문제 (Vanishing Gradient)",
      "차원의 저주",
      "거짓 포화",
      "오버플로우"
    ],
    "answer": 0,
    "okMsg": "0.25 × 0.25 × ... → 0! 깊은 층 앞부분이 학습 안 되는 기울기 소실 문제!",
    "explanationHtml": "<strong>기울기 소실</strong>은 ReLU 활성화 함수, He 초기화, 배치 정규화, ResNet 잔차 연결 등으로 해결합니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "경사하강법의 가중치 업데이트 공식 <code>w ← w - η · (∂L/∂w)</code>에서 <code>η</code>(학습률)를 <strong>지나치게 크게</strong> 설정했을 때 발생하는 현상은?",
    "choices": [
      "최솟값을 지나쳐 진동하거나 손실이 무한대로 발산한다.",
      "학습이 너무 느려지지만 항상 최솟값에 도달한다.",
      "기울기가 자동으로 0이 된다.",
      "배치 크기가 1로 바뀐다."
    ],
    "answer": 0,
    "okMsg": "학습률 너무 큼 → 진동·발산 / 너무 작음 → 수렴 극심하게 느림·지역 최솟값 정체!",
    "explanationHtml": "적절한 학습률 선택과 학습률 스케줄링이 신경망 수렴의 핵심입니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "전체 훈련 데이터를 한 번에 모두 계산해 가중치를 1회 갱신하는 배치 경사하강법과, 샘플 1개씩 갱신하는 SGD의 절충안으로 딥러닝에서 표준으로 쓰이는 방식은?",
    "choices": [
      "미니배치 경사하강법 (Mini-batch Gradient Descent)",
      "정규방정식",
      "전수 탐색",
      "단일 연결법"
    ],
    "answer": 0,
    "okMsg": "32, 64, 128 등 작은 묶음 단위로 GPU 병렬 연산 + 안정적 수렴 = 미니배치!",
    "explanationHtml": "<strong>미니배치</strong>는 GPU 병렬 처리 효율과 적절한 노이즈(지역 최솟값 탈출 효과)를 동시에 얻습니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "10강 / 출석수업 핵심 예상",
    "stemHtml": "훈련 데이터가 총 <code>1,000</code>개이고 미니배치 크기(<code>Batch Size</code>)가 <code>100</code>일 때, <strong>1 에폭(Epoch)</strong> 동안 가중치 업데이트(Iteration)는 총 몇 번 일어나는가?",
    "choices": [
      "10번",
      "100번",
      "1,000번",
      "1번"
    ],
    "answer": 0,
    "okMsg": "1 Epoch = 전체 데이터 1회 순회 → 1000 / 100 = 10 iterations!",
    "explanationHtml": "1 에폭은 전체 훈련 데이터를 1번 모두 학습하는 단위이며, <code>1000 / 100 = 10</code>회 가중치가 갱신됩니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "신경망 학습의 1스텝(Iteration) 순서로 올바른 것은?",
    "choices": [
      "순전파(Forward) → 손실 계산(Loss) → 역전파(Backward) → 파라미터 갱신(Update)",
      "역전파 → 순전파 → 손실 계산 → 파라미터 갱신",
      "파라미터 갱신 → 손실 계산 → 순전파 → 역전파",
      "손실 계산 → 파라미터 갱신 → 역전파 → 순전파"
    ],
    "answer": 0,
    "okMsg": "Forward(예측) → Loss(오차) → Backward(기울기) → Optimizer Step(갱신)!",
    "explanationHtml": "예측값을 먼저 구해야 오차를 계산하고 역전파로 기울기를 구해 가중치를 갱신할 수 있습니다."
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "경사하강법에서 <strong>지역 최솟값(Local Minimum)</strong>이나 <strong>안장점(Saddle Point)</strong>에 갇히는 문제를 완화하는 데 도움이 되는 요소는?",
    "choices": [
      "미니배치 노이즈와 모멘텀(Momentum) 관성 적용",
      "학습률을 0으로 설정",
      "모든 은닉층 제거",
      "가중치를 상수로 고정"
    ],
    "answer": 0,
    "okMsg": "미니배치의 확률적 흔들림 + 모멘텀 관성으로 평탄한 안장점과 얕은 지역 최솟값 탈출!",
    "explanationHtml": "고차원 신경망에서는 지역 최솟값보다 기울기가 0인 안장점이 흔하며 모멘텀과 적응형 옵티마이저가 효과적입니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "기울기가 너무 커져 가중치가 <code>NaN</code>으로 폭발하는 <strong>기울기 폭발(Exploding Gradient)</strong>을 막는 직접적인 처방은?",
    "choices": [
      "그래디언트 클리핑 (Gradient Clipping)",
      "학습률 10배 증가",
      "드롭아웃 0% 설정",
      "데이터 복제"
    ],
    "answer": 0,
    "okMsg": "기울기 노름이 임계값을 넘으면 잘라내는 Gradient Clipping!",
    "explanationHtml": "특히 RNN 계열이나 깊은 네트워크에서 기울기 노름 상한을 제한하는 <strong>그래디언트 클리핑</strong>을 사용합니다."
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "시그모이드 함수 <code>σ(z)</code>의 도함수 <code>σ'(z)</code>를 <code>σ(z)</code>만으로 간결하게 표현한 식은?",
    "choices": [
      "<code>σ(z)(1 - σ(z))</code>",
      "<code>1 - σ(z)</code>",
      "<code>σ(z)²</code>",
      "<code>1 / σ(z)</code>"
    ],
    "answer": 0,
    "okMsg": "σ'(z) = σ(z)(1 - σ(z)) → 최댓값이 z=0일 때 0.5 × 0.5 = 0.25!",
    "explanationHtml": "도함수 최댓값이 <code>0.25</code>에 불과하기 때문에 층이 깊어지면 곱셈에 의해 기울기가 급격히 0으로 소실됩니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "출석수업 / 11강 핵심 예상",
    "stemHtml": "관성(Momentum)과 적응형 학습률(RMSProp)의 장점을 결합해 딥러닝에서 가장 널리 기본으로 쓰이는 옵티마이저는?",
    "choices": [
      "Adam (Adaptive Moment Estimation)",
      "단순 배치 경사하강법",
      "정규방정식",
      "K-Means"
    ],
    "answer": 0,
    "okMsg": "Momentum(1차 모멘트) + RMSProp(2차 모멘트) 결합 = Adam!",
    "explanationHtml": "<strong>Adam</strong>은 기울기의 지수이동평균(방향 관성)과 기울기 제곱의 지수이동평균(파라미터별 적응 학습률)을 함께 활용합니다."
  },
  {
    "source": "출석수업 / 11강 핵심 예상",
    "stemHtml": "훈련 과정에서 매 스텝마다 은닉층 뉴런의 일부를 일정 확률 <code>p</code>로 무작위 비활성화(0으로 차단)하여 특정 뉴런에 과하게 의존하는 과적합을 막는 기법은?",
    "choices": [
      "드롭아웃 (Dropout)",
      "배치 정규화",
      "풀링",
      "원-핫 인코딩"
    ],
    "answer": 0,
    "okMsg": "훈련 시 무작위 뉴런 차단(앙상블 효과), 추론(테스트) 시에는 전체 뉴런 활성화 = Dropout!",
    "explanationHtml": "<strong>드롭아웃</strong>은 매 스텝 다른 부분 네트워크를 학습시켜 거대한 앙상블 효과와 과적합 방지 효과를 냅니다.", "explainDiagram": "ml_overfit"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "옵티마이저에 설정하는 <strong>가중치 감쇠(Weight Decay, L2 정규화)</strong>의 핵심 역할은?",
    "choices": [
      "가중치 크기가 지나치게 커지는 것을 억제해 결정경계를 부드럽게 만들고 과적합을 방지한다.",
      "학습 데이터를 절반으로 삭제한다.",
      "모든 뉴런 출력을 음수로 바꾼다.",
      "배치 크기를 자동으로 줄인다."
    ],
    "answer": 0,
    "okMsg": "Weight Decay = L2 정규화 페널티 → 가중치 폭주 억제 & 과적합 방지!",
    "explanationHtml": "손실함수에 <code>(λ/2)||w||²</code>를 더해 큰 가중치에 벌점을 줍니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "각 층으로 들어가는 미니배치 입력의 평균을 0, 분산을 1로 정규화하고 학습 가능한 스케일(<code>γ</code>)·시프트(<code>β</code>)를 적용해 내부 공변량 변화를 줄이고 학습을 안정·가속하는 기법은?",
    "choices": [
      "배치 정규화 (Batch Normalization)",
      "드롭아웃",
      "가지치기",
      "커널 트릭"
    ],
    "answer": 0,
    "okMsg": "층별 입력 분포 안정화 + 더 큰 학습률 허용 + 초기화 민감도 완화 = Batch Normalization!",
    "explanationHtml": "<strong>배치 정규화</strong>는 학습 속도를 크게 높이고 약한 정규화 효과까지 제공합니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "드롭아웃(Dropout)을 적용한 모델을 <strong>테스트(평가/추론) 단계</strong>에서 실행할 때 올바른 처리는?",
    "choices": [
      "드롭아웃을 끄고(<code>model.eval()</code>) 모든 뉴런을 사용해 예측한다.",
      "테스트 때도 무작위로 50% 뉴런을 꺼야 한다.",
      "가중치를 모두 0으로 초기화한다.",
      "역전파를 다시 수행한다."
    ],
    "answer": 0,
    "okMsg": "훈련 시에만 Dropout 적용, 평가 시에는 반드시 비활성화(Inverted Dropout 스케일링)!",
    "explanationHtml": "평가 시 모든 뉴런을 사용해야 일관되고 정확한 예측 결과를 얻습니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "SGD에 <strong>모멘텀(Momentum)</strong>을 추가했을 때 얻는 가장 큰 이점은?",
    "choices": [
      "이전 이동 방향의 관성을 유지해 좁은 골짜기에서 지그재그 진동을 줄이고 수렴을 가속하며 얕은 지역 최솟값을 넘길 수 있다.",
      "메모리를 전혀 쓰지 않는다.",
      "학습률이 항상 1.0으로 고정된다.",
      "미분 없이 학습한다."
    ],
    "answer": 0,
    "okMsg": "공이 언덕을 굴러 내려가는 관성 → 진동 감소 + 수렴 가속!",
    "explanationHtml": "속도 벡터 <code>v_t = β v_{t-1} - η ∇L</code>을 유지해 기울기 변화가 심한 방향의 진동을 상쇄합니다."
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "검증 손실(Validation Loss)이 더 이상 줄어들지 않고 오히려 증가하기 시작할 때, 과적합을 막기 위해 학습을 중단하고 가장 좋았던 시점의 가중치를 복원하는 기법은?",
    "choices": [
      "조기 종료 (Early Stopping)",
      "데이터 증강",
      "주성분분석",
      "배깅"
    ],
    "answer": 0,
    "okMsg": "훈련 손실은 계속 내려가는데 검증 손실이 올라가기 시작하는 시점에 정지 = Early Stopping!",
    "explanationHtml": "<strong>조기 종료</strong>는 가장 간편하고 강력한 과적합 방지 기법 중 하나입니다.", "explainDiagram": "ml_overfit"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "ReLU 계열 활성화 함수를 쓰는 심층 신경망에서 순전파·역전파 신호의 분산을 유지하기 위해 가장 적합한 가중치 초기화 방법은?",
    "choices": [
      "He 초기화 (Kaiming Initialization)",
      "전부 0으로 초기화",
      "전부 1로 초기화",
      "무한대 초기화"
    ],
    "answer": 0,
    "okMsg": "Sigmoid/Tanh = Xavier(Glorot) 초기화 / ReLU 계열 = He(Kaiming) 초기화!",
    "explanationHtml": "ReLU는 음수 절반을 0으로 만들므로 분산이 반감되지 않도록 <code>Var(W) = 2 / n_in</code>인 <strong>He 초기화</strong>를 사용합니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "이미지가 회전·좌우 반전·밝기 조절·크롭되어도 같은 클래스라는 성질을 이용해 훈련 데이터 양을 인위적으로 늘려 과적합을 방지하는 기법은?",
    "choices": [
      "데이터 증강 (Data Augmentation)",
      "드롭아웃",
      "차원 축소",
      "가지치기"
    ],
    "answer": 0,
    "okMsg": "데이터가 부족할 때 변환으로 훈련 표본을 늘려 일반화 성능 향상 = Data Augmentation!",
    "explanationHtml": "비전 분야에서 <strong>데이터 증강</strong>은 과적합을 줄이는 가장 효과적인 수단 중 하나입니다.", "explainDiagram": "ml_overfit"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "훈련 에폭(Epoch)을 무작정 크게 늘렸을 때(예: 10 → 300) 흔히 나타나는 위험 현상은?",
    "choices": [
      "훈련 정확도는 100%에 가까워지지만 검증·테스트 손실이 다시 상승하는 과적합이 발생할 수 있다.",
      "훈련 손실이 무조건 무한대로 커진다.",
      "네트워크 층 수가 자동으로 줄어든다.",
      "옵티마이저가 자동으로 삭제된다."
    ],
    "answer": 0,
    "okMsg": "과도한 에폭 → 훈련 데이터 잡음까지 암기해 검증 성능 하락(과적합)!",
    "explanationHtml": "검증 손실 곡선을 모니터링하며 적절한 에폭과 조기 종료를 설정해야 합니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "일반 완전연결 신경망(MLP)과 비교했을 때 <strong>합성곱 신경망(CNN)</strong>이 영상 데이터 처리에 압도적으로 유리한 두 가지 핵심 특성은?",
    "choices": [
      "국소 수용 영역(공간 구조 보존)과 필터 가중치 공유(파라미터 수 대폭 절감)",
      "모든 픽셀을 1차원 벡터로 무작위 섞기",
      "활성화 함수를 전혀 쓰지 않음",
      "역전파가 필요 없음"
    ],
    "answer": 0,
    "okMsg": "지역적 특징 추출(공간 정보 유지) + 필터 가중치 공유(이동 불변성 & 파라미터 절감)!",
    "explanationHtml": "MLP는 영상을 1차원으로 펼치며 공간 구조를 잃고 파라미터가 폭증하지만, CNN은 작은 커널(필터)을 슬라이딩하며 공간 구조를 보존합니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "입력 영상 크기가 <code>H = 7, W = 7</code>이고 필터 크기 <code>F = 3</code>, 패딩 <code>P = 0</code>, 스트라이드 <code>S = 1</code>일 때, 합성곱 출력 특징맵의 크기는?",
    "choices": [
      "<code>5 × 5</code>",
      "<code>7 × 7</code>",
      "<code>3 × 3</code>",
      "<code>6 × 6</code>"
    ],
    "answer": 0,
    "okMsg": "출력 크기 = floor((H + 2P - F) / S) + 1 = (7 + 0 - 3)/1 + 1 = 5!",
    "explanationHtml": "공식 <code>(H + 2P - F) / S + 1 = (7 - 3) / 1 + 1 = 5</code>이므로 <code>5 × 5</code>입니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN에서 합성곱 연산 전 입력 외곽에 0을 둘러 채우는 <strong>제로 패딩(Zero Padding)</strong>을 사용하는 두 가지 주요 목적은?",
    "choices": [
      "출력 특징맵 크기가 너무 급격히 줄어드는 것을 방지하고, 영상 가장자리(경계) 픽셀 정보 손실을 줄인다.",
      "필터의 가중치를 모두 0으로 만든다.",
      "채널 수를 1로 강제 축소한다.",
      "풀링 연산을 대체해 학습을 멈춘다."
    ],
    "answer": 0,
    "okMsg": "패딩 = 특징맵 크기 유지 + 가장자리 정보 보존!",
    "explanationHtml": "패딩이 없으면 층이 깊어질수록 특징맵이 빠르게 축소되고 모서리 픽셀이 한 번밖에 참조되지 못합니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN에서 <strong>풀링층(Pooling Layer, 특히 Max Pooling)</strong>의 핵심 역할로 옳지 <strong>않은</strong> 것은?",
    "choices": [
      "특징맵의 공간 크기를 다운샘플링해 연산량과 파라미터 수를 줄인다.",
      "작은 위치 이동이나 왜곡에 대한 강인함(이동 불변성)을 높인다.",
      "가장 두드러진 특징(최댓값)을 추출해 과적합을 완화한다.",
      "수많은 학습 가능한 가중치 파라미터를 새로 추가한다."
    ],
    "answer": 3,
    "okMsg": "풀링층은 단순 최댓값/평균 연산이므로 '학습 가능한 가중치 파라미터가 0개'입니다!",
    "explanationHtml": "풀링층에는 학습 파라미터가 없으며 채널 수는 그대로 유지한 채 가로·세로 크기만 축소합니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "입력 채널이 <code>3</code>(RGB)인 영상에 크기 <code>5 × 5</code>인 필터를 <code>16</code>개 적용하는 합성곱 층(편향 포함)의 학습 파라미터 수는?",
    "choices": [
      "<code>(5 × 5 × 3 + 1) × 16 = 1,216</code>개",
      "<code>5 × 5 × 16 = 400</code>개",
      "<code>3 × 16 = 48</code>개",
      "<code>5 × 5 × 3 = 75</code>개"
    ],
    "answer": 0,
    "okMsg": "필터 1개당 (5×5×3 + 편향 1) = 76개 × 필터 16개 = 1,216개!",
    "explanationHtml": "각 필터는 입력의 모든 채널(3개)에 걸쳐 작동하며 필터마다 편향 1개가 붙습니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "필기체 숫자 인식(MNIST)에서 성공을 거두며 <strong>합성곱층-풀링층-완전연결층</strong>으로 이어지는 현대 CNN의 원형을 제시한 초기 모델은?",
    "choices": [
      "LeNet-5 (얀 르쿤)",
      "Transformer",
      "Word2Vec",
      "DQN"
    ],
    "answer": 0,
    "okMsg": "현대 CNN의 시초 = 얀 르쿤(Yann LeCun)의 LeNet-5!",
    "explanationHtml": "<strong>LeNet-5</strong>는 우편번호 필기 숫자 인식에 실용화되어 CNN 구조의 효용을 입증했습니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN에서 <strong>스트라이드(Stride)</strong> 값을 <code>1</code>에서 <code>2</code>로 키웠을 때 나타나는 변화는?",
    "choices": [
      "필터가 2칸씩 건너뛰며 이동하므로 출력 특징맵의 가로·세로 크기가 약 절반으로 줄어든다.",
      "출력 특징맵 크기가 2배로 커진다.",
      "필터의 크기가 자동으로 2배가 된다.",
      "채널 수가 절반으로 줄어든다."
    ],
    "answer": 0,
    "okMsg": "스트라이드 = 필터 이동 보폭! Stride 2 → 출력 크기 약 1/2 다운샘플링!",
    "explanationHtml": "스트라이드가 클수록 건너뛰는 폭이 커져 출력 해상도가 작아집니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN의 얕은 앞쪽 층(Early Layer)과 깊은 뒤쪽 층(Deep Layer)이 학습하는 특징의 차이를 바르게 설명한 것은?",
    "choices": [
      "앞쪽 층은 에지·선·색상 같은 단순 저수준 특징을, 뒤쪽 층은 눈·바퀴·얼굴 같은 추상적 고수준 특징을 학습한다.",
      "앞쪽 층이 물체 전체를 인식하고 뒤쪽 층이 단순 픽셀을 본다.",
      "모든 층이 똑같은 특징만 중복 학습한다.",
      "깊은 층은 특징을 추출하지 않는다."
    ],
    "answer": 0,
    "okMsg": "계층적 특징 학습: 에지/질감(앞층) → 부분 형상(중간층) → 전체 객체 의미(뒤층)!",
    "explanationHtml": "층이 깊어질수록 수용 영역(Receptive Field)이 넓어지며 고수준 의미 특징이 조합됩니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN에서 <code>1 × 1</code> 합성곱(1x1 Convolution)을 사용하는 주된 목적은?",
    "choices": [
      "가로·세로 공간 크기는 유지하면서 채널(깊이) 수를 효율적으로 축소·확장하고 비선형성을 추가한다.",
      "영상을 1×1 픽셀로 줄인다.",
      "풀링을 완전히 대체해 해상도를 1/4로 만든다.",
      "패딩을 제거한다."
    ],
    "answer": 0,
    "okMsg": "1×1 Conv = 채널 간 선형 결합으로 채널 차원 조절(병목 구조, GoogLeNet·ResNet 핵심)!",
    "explanationHtml": "연산량을 크게 줄이면서 채널 수를 조절하는 핵심 빌딩 블록입니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN 아키텍처의 마지막 분류 단계에서 2차원 특징맵을 1차원 벡터로 펼치는(Flatten) 대신, 각 채널의 평균값 하나만 뽑아 파라미터 수와 과적합을 크게 줄이는 기법은?",
    "choices": [
      "전역 평균 풀링 (Global Average Pooling, GAP)",
      "제로 패딩",
      "드롭아웃 100%",
      "원-핫 인코딩"
    ],
    "answer": 0,
    "okMsg": "거대한 FC층 대신 채널별 평균값 1개씩 추출 = Global Average Pooling!",
    "explanationHtml": "GoogLeNet과 ResNet 이후 최신 CNN에서 완전연결층의 과적합을 줄이기 위해 널리 쓰입니다.", "explainDiagram": "ml_overfit"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "음성, 문장, 주가처럼 시간이나 순서가 중요한 <strong>시퀀스(순차) 데이터</strong>를 처리하기 위해 이전 시점의 은닉 상태 <code>h_{t-1}</code>를 현재 시점 입력 <code>x_t</code>와 함께 받는 신경망은?",
    "choices": [
      "순환 신경망 (RNN)",
      "합성곱 신경망 (CNN)",
      "K-평균 군집화",
      "선형회귀"
    ],
    "answer": 0,
    "okMsg": "이전 시점의 기억(은닉 상태 h_{t-1})을 순환 연결로 전달 = RNN!",
    "explanationHtml": "<strong>RNN</strong>은 시간에 따라 동일한 가중치를 공유하며 가변 길이 시퀀스를 순차 처리합니다."
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "RNN을 시간 축으로 펼쳐서 역전파를 수행하는 학습 알고리즘의 이름은?",
    "choices": [
      "시간을 통한 역전파 (BPTT, Backpropagation Through Time)",
      "정규방정식",
      "엘보우 방법",
      "커널 트릭"
    ],
    "answer": 0,
    "okMsg": "시간 스텝별로 펼친 RNN에 연쇄법칙 적용 = BPTT!",
    "explanationHtml": "<strong>BPTT</strong>는 마지막 시점의 오차를 시간 역순으로 전파하며 공유 가중치의 기울기를 합산합니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "기본(Vanilla) RNN이 긴 문장이나 긴 시계열 데이터를 처리할 때 겪는 가장 치명적인 문제점은?",
    "choices": [
      "시퀀스가 길어질수록 기울기 소실·폭발로 인해 초반 시점의 중요한 정보를 잊어버리는 장기 의존성(Long-Term Dependency) 문제",
      "파라미터를 시간마다 공유하지 못하는 문제",
      "길이가 2인 시퀀스를 처리하지 못하는 문제",
      "입력을 실수로 받지 못하는 문제"
    ],
    "answer": 0,
    "okMsg": "긴 시퀀스 BPTT 시 기울기 소실 → 앞부분 기억 상실(장기 의존성 문제)!",
    "explanationHtml": "이 장기 의존성 문제를 해결하기 위해 게이트 구조를 도입한 <strong>LSTM</strong>과 <strong>GRU</strong>가 탄생했습니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "<strong>LSTM(Long Short-Term Memory)</strong> 셀이 장기 기억을 손실 없이 멀리까지 전달하기 위해 은닉 상태 <code>h_t</code> 외에 별도로 두는 고속도로 통로는?",
    "choices": [
      "셀 상태 (Cell State, <code>C_t</code>)",
      "풀링 맵",
      "서포트 벡터",
      "경험 리플레이 버퍼"
    ],
    "answer": 0,
    "okMsg": "컨베이어 벨트처럼 장기 기억을 실어 나르는 셀 상태(Cell State) C_t!",
    "explanationHtml": "<strong>셀 상태</strong>는 덧셈 연산 위주로 갱신되므로 기울기가 소실되지 않고 먼 시점까지 흐를 수 있습니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "LSTM 셀을 구성하는 <strong>3가지 핵심 게이트</strong>로 올바르게 짝지어진 것은?",
    "choices": [
      "망각 게이트(Forget), 입력 게이트(Input), 출력 게이트(Output)",
      "배깅 게이트, 부스팅 게이트, 스태킹 게이트",
      "전위 게이트, 중위 게이트, 후위 게이트",
      "탐험 게이트, 활용 게이트, 보상 게이트"
    ],
    "answer": 0,
    "okMsg": "LSTM 3대 게이트 = Forget(버릴 기억) · Input(새로 쓸 기억) · Output(내보낼 기억)!",
    "explanationHtml": "각 게이트는 시그모이드(<code>0~1</code>) 출력을 곱해 정보의 통과 비율을 조절합니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "LSTM에서 이전 셀 상태 <code>C_{t-1}</code>의 정보 중 얼마만큼을 버리고 얼마만큼을 유지할지(0이면 완전 삭제, 1이면 완전 보존) 결정하는 게이트는?",
    "choices": [
      "망각 게이트 (Forget Gate)",
      "입력 게이트 (Input Gate)",
      "출력 게이트 (Output Gate)",
      "소프트맥스 게이트"
    ],
    "answer": 0,
    "okMsg": "과거 기억 C_{t-1} 유지/삭제 비율 결정 = 망각 게이트(Forget Gate)!",
    "explanationHtml": "망각 게이트 출력 <code>f_t ∈ (0, 1)</code>을 <code>C_{t-1}</code>에 원소별 곱셈(<code>f_t ⊙ C_{t-1}</code>)하여 적용합니다."
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "LSTM의 구조를 간소화하여 셀 상태와 은닉 상태를 하나로 합치고, 게이트 수를 <strong>2개(리셋 게이트, 업데이트 게이트)</strong>로 줄여 연산 효율을 높인 순환 신경망은?",
    "choices": [
      "GRU (Gated Recurrent Unit)",
      "AlexNet",
      "ResNet",
      "GAN"
    ],
    "answer": 0,
    "okMsg": "LSTM(3게이트, C+h) → 경량화한 GRU(2게이트: Reset·Update, h 단독)!",
    "explanationHtml": "<strong>GRU</strong>는 파라미터 수가 LSTM보다 적어 빠르면서도 유사한 성능을 보입니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "문장의 앞 문맥뿐만 아니라 뒤 문맥까지 함께 참조하기 위해 정방향 RNN과 역방향 RNN을 결합한 구조는?",
    "choices": [
      "양방향 RNN (Bidirectional RNN / Bi-LSTM)",
      "단층 퍼셉트론",
      "전역 평균 풀링",
      "오토인코더"
    ],
    "answer": 0,
    "okMsg": "앞→뒤 + 뒤→앞 양쪽 문맥을 모두 반영 = 양방향(Bidirectional) RNN!",
    "explanationHtml": "개체명 인식, 감성 분석, 빈칸 채우기 등 전체 문장이 주어지는 과제에서 매우 강력합니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "RNN의 입출력 형태 중 '감성 분석(문장 전체 → 긍정/부정 1개)'과 '기계 번역(영어 문장 → 한국어 문장)'에 해당하는 구조는 순서대로?",
    "choices": [
      "다대일(Many-to-One) / 다대다(Many-to-Many)",
      "일대다(One-to-Many) / 일대일(One-to-One)",
      "일대일(One-to-One) / 다대일(Many-to-One)",
      "다대다(Many-to-Many) / 일대다(One-to-Many)"
    ],
    "answer": 0,
    "okMsg": "문장→감성 = 다대일 / 이미지→캡션 = 일대다 / 번역 = 다대다(Seq2Seq)!",
    "explanationHtml": "시퀀스 입출력 조합에 따라 1:1, 1:N, N:1, N:M 구조로 유연하게 설계합니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "RNN 계열 모델이 트랜스포머(Transformer)에 비해 대규모 학습에서 속도상 불리한 근본적 구조 원인은?",
    "choices": [
      "이전 시점 <code>h_{t-1}</code> 계산이 끝나야 다음 시점 <code>h_t</code>를 계산할 수 있어 시퀀스 축 병렬 처리가 불가능하기 때문이다.",
      "행렬 곱셈을 전혀 쓰지 않기 때문이다.",
      "시퀀스 길이가 고정되어야 하기 때문이다.",
      "GPU에서 실행할 수 없기 때문이다."
    ],
    "answer": 0,
    "okMsg": "RNN은 순차 의존성 때문에 병렬 학습이 어렵다 → 이를 깬 것이 Transformer의 Self-Attention!",
    "explanationHtml": "이 순차 계산 병목이 이후 트랜스포머 아키텍처 등장의 결정적 계기가 됩니다."
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "2012년 ILSVRC에서 압도적 성능으로 우승하며 딥러닝 붐을 촉발했고, ReLU·드롭아웃·GPU 병렬 학습을 본격 도입한 CNN 모델은?",
    "choices": [
      "AlexNet",
      "LeNet-5",
      "Word2Vec",
      "K-Means"
    ],
    "answer": 0,
    "okMsg": "2012년 이미지넷 혁명의 주역 = AlexNet!",
    "explanationHtml": "<strong>AlexNet</strong>은 기존 전통 비전 기법을 큰 격차로 누르며 딥러닝 시대를 열었습니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "작은 <strong><code>3 × 3</code> 필터만 깊게(16~19층)</strong> 쌓아 큰 필터(5×5, 7×7)와 같은 수용 영역을 얻으면서 비선형성을 늘리고 파라미터 수를 줄인 모델은?",
    "choices": [
      "VGGNet (VGG-16 / VGG-19)",
      "GoogLeNet",
      "YOLO",
      "LSTM"
    ],
    "answer": 0,
    "okMsg": "3×3 작은 필터의 반복 적층 = VGGNet!",
    "explanationHtml": "<code>3×3</code>을 2번 쌓으면 <code>5×5</code>와 같은 수용 영역을 가지면서도 파라미터는 18개 대 25개로 줄고 ReLU가 2번 들어갑니다."
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "한 층 안에서 <code>1×1</code>, <code>3×3</code>, <code>5×5</code> 합성곱과 풀링을 <strong>병렬로 동시 적용</strong>해 다양한 스케일의 특징을 추출하는 <strong>인셉션(Inception) 모듈</strong>을 도입한 모델은?",
    "choices": [
      "GoogLeNet (Inception)",
      "VGGNet",
      "AlexNet",
      "LeNet-5"
    ],
    "answer": 0,
    "okMsg": "멀티스케일 병렬 블록(Inception 모듈) + 1×1 병목 = GoogLeNet!",
    "explanationHtml": "<strong>GoogLeNet</strong>은 1×1 합성곱으로 차원을 줄여 연산 효율을 극대화했습니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "네트워크가 매우 깊어질 때 발생하는 성능 저하(Degradation)와 기울기 소실 문제를 입력 <code>x</code>를 출력에 그대로 더해 주는 <strong>잔차 연결(Skip Connection, <code>F(x) + x</code>)</strong>로 해결해 152층 이상 초심층 학습을 가능하게 한 모델은?",
    "choices": [
      "ResNet (Residual Network)",
      "AlexNet",
      "VGGNet",
      "R-CNN"
    ],
    "answer": 0,
    "okMsg": "H(x) = F(x) + x (잔차 학습 + 지름길 연결) = ResNet!",
    "explanationHtml": "<strong>ResNet</strong>의 스킵 연결은 역전파 시 기울기가 막힘없이 앞층으로 흐르는 고속도로 역할을 합니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "컴퓨터 비전 과제 중 이미지 안에 <strong>어떤 객체들이 어디에 있는지(분류 + 바운딩 박스 위치)</strong>를 함께 찾아내는 문제는?",
    "choices": [
      "객체 탐지 (Object Detection)",
      "이미지 분류 (Classification)",
      "기계 번역",
      "차원 축소"
    ],
    "answer": 0,
    "okMsg": "분류(What) + 위치 박스(Where) = 객체 탐지(Object Detection)!",
    "explanationHtml": "단순 분류를 넘어 다수 객체의 클래스와 경계 상자 좌표를 동시에 예측합니다."
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "객체 탐지 모델 중 후보 영역 제안(RPN)과 분류를 두 단계로 나누는 2-Stage 모델과, 이미지를 단 한 번만 보고 격자 단위로 박스와 클래스를 동시 예측해 <strong>실시간 고속 탐지</strong>에 특화된 1-Stage 모델의 짝은?",
    "choices": [
      "2-Stage: Faster R-CNN / 1-Stage: YOLO",
      "2-Stage: YOLO / 1-Stage: R-CNN",
      "2-Stage: AlexNet / 1-Stage: VGGNet",
      "2-Stage: LSTM / 1-Stage: GRU"
    ],
    "answer": 0,
    "okMsg": "정확도 강점 2-Stage(R-CNN → Fast → Faster R-CNN) vs 실시간 속도 최강 1-Stage(YOLO, SSD)!",
    "explanationHtml": "<strong>YOLO(You Only Look Once)</strong>는 영역 제안 단계를 없애 실시간 영상 탐지를 구현했습니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "이미지의 <strong>모든 픽셀 하나하나</strong>에 대해 도로·사람·자동차 같은 클래스 레이블을 할당하는 고밀도 예측 비전 과제는?",
    "choices": [
      "의미론적 분할 (Semantic Segmentation)",
      "이미지 분류",
      "군집화",
      "선형회귀"
    ],
    "answer": 0,
    "okMsg": "픽셀 단위 클래스 분류 = Semantic Segmentation (개체까지 구분하면 Instance Segmentation)!",
    "explanationHtml": "자율주행 도로 인식과 의료 영상 종양 영역 추출에 핵심적으로 활용됩니다."
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "이미지를 입력받아 내용을 설명하는 자연어 문장을 생성하는 <strong>이미지 캡셔닝(Show and Tell)</strong> 모델의 대표적 결합 구조는?",
    "choices": [
      "인코더 CNN(영상 특징 추출) + 디코더 RNN/LSTM(문장 순차 생성)",
      "인코더 K-Means + 디코더 PCA",
      "인코더 SVM + 디코더 KNN",
      "인코더 Q-학습 + 디코더 선형회귀"
    ],
    "answer": 0,
    "okMsg": "CNN으로 이미지를 보고 → RNN/LSTM으로 문장을 말한다 (Show and Tell)!",
    "explanationHtml": "CNN이 추출한 이미지 특징 벡터를 RNN/LSTM 디코더의 초기 상태로 넘겨 단어를 순차 생성합니다."
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "ImageNet 같은 초대규모 데이터셋으로 미리 학습된 모델의 가중치를 가져와 내 소규모 도메인 과제에 맞게 미세 조정(Fine-tuning)하는 실무 핵심 기법은?",
    "choices": [
      "전이 학습 (Transfer Learning)",
      "강화학습",
      "중앙 이승법",
      "Runs 검정"
    ],
    "answer": 0,
    "okMsg": "사전학습 모델(Pre-trained) 재활용 + 미세조정 = 전이 학습(Transfer Learning)!",
    "explanationHtml": "데이터와 GPU 자원이 부족할 때도 높은 성능을 빠르게 얻는 현대 딥러닝의 표준 기법입니다."
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "객체 탐지 모델의 바운딩 박스 예측 정확도를 평가할 때, 예측 박스와 정답 박스의 <strong>교집합 면적을 합집합 면적으로 나눈 값</strong>은?",
    "choices": [
      "IoU (Intersection over Union)",
      "MSE",
      "엔트로피",
      "지니 불순도"
    ],
    "answer": 0,
    "okMsg": "IoU = (예측 ∩ 정답) / (예측 ∪ 정답) — 1에 가까울수록 위치 정확!",
    "explanationHtml": "IoU 임계치(예: 0.5 이상)를 기준으로 객체 탐지 성공 여부를 판정해 mAP를 계산합니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "자연어 처리에서 단어를 어휘 크기 <code>V</code>차원의 희소 벡터(해당 위치만 1, 나머지 0)로 표현하는 <strong>원-핫 인코딩</strong>의 한계를 극복하고, 의미가 비슷한 단어를 가까운 밀집 벡터 공간에 배치하는 기법은?",
    "choices": [
      "워드 임베딩 (Word Embedding, 예: Word2Vec)",
      "최대 풀링",
      "제로 패딩",
      "결정 트리"
    ],
    "answer": 0,
    "okMsg": "희소·의미 유사도 불가(원-핫) → 저차원 밀집 의미 벡터(Word2Vec 등 워드 임베딩)!",
    "explanationHtml": "<strong>Word2Vec(CBOW, Skip-gram)</strong>은 주변 문맥을 이용해 단어 간 의미·방향 관계(예: <code>왕 - 남자 + 여자 ≈ 여왕</code>)를 학습합니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "기계 번역처럼 가변 길이 입력 시퀀스를 가변 길이 출력 시퀀스로 변환하기 위해, 인코더가 입력을 하나의 고정 크기 문맥 벡터(Context Vector)로 압축하고 디코더가 이를 풀어내는 구조는?",
    "choices": [
      "Seq2Seq (Sequence-to-Sequence / 인코더-디코더)",
      "K-평균 군집화",
      "랜덤 포레스트",
      "단층 퍼셉트론"
    ],
    "answer": 0,
    "okMsg": "인코더(압축) → 문맥 벡터 → 디코더(생성) = Seq2Seq!",
    "explanationHtml": "Seq2Seq는 번역·요약의 틀을 열었지만, 긴 문장을 고정 길이 벡터 하나에 욱여넣는 정보 병목(Bottleneck) 한계가 있었습니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "Seq2Seq의 고정 크기 문맥 벡터 병목 현상을 해결하기 위해, 디코더가 매 단어를 생성할 때마다 인코더의 모든 입력 시점 중 <strong>관련성 높은 단어에 동적으로 가중치를 부여해 집중</strong>하는 메커니즘은?",
    "choices": [
      "어텐션 (Attention Mechanism)",
      "드롭아웃",
      "배깅",
      "가지치기"
    ],
    "answer": 0,
    "okMsg": "출력 시점마다 중요한 입력 단어에 시선(가중치) 집중 = Attention!",
    "explanationHtml": "<strong>어텐션</strong>은 긴 문장 번역 품질을 비약적으로 끌어올렸고 트랜스포머의 핵심 엔진이 되었습니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "RNN과 CNN을 완전히 제거하고 오직 <strong>셀프 어텐션(Self-Attention)</strong>과 피드포워드 네트워크만으로 구성되어 대규모 병렬 학습을 실현한 혁신적 아키텍처는?",
    "choices": [
      "트랜스포머 (Transformer)",
      "LeNet-5",
      "AlexNet",
      "Perceptron"
    ],
    "answer": 0,
    "okMsg": "Attention Is All You Need → 순차 병목을 없앤 Transformer!",
    "explanationHtml": "<strong>트랜스포머</strong>는 문장 내 모든 토큰 쌍의 관계를 한 번에 병렬 계산하며 현대 LLM의 표준 기반이 되었습니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "트랜스포머의 Scaled Dot-Product Attention 수식 <code>Attention(Q, K, V) = softmax(Q K^T / √d_k) V</code>에서 <code>Q, K, V</code>가 각각 뜻하는 것은?",
    "choices": [
      "Query(질의), Key(키), Value(값)",
      "Queue, Kernel, Variance",
      "Quality, K-Means, Vector",
      "Quantile, Key, Validation"
    ],
    "answer": 0,
    "okMsg": "Q(찾으려는 질의)와 K(각 토큰의 키)의 유사도 내적 → Softmax 가중치 → V(실제 값) 가중합!",
    "explanationHtml": "<code>√d_k</code>로 나누는 이유는 차원이 커질 때 내적값이 폭증해 소프트맥스 기울기가 소실되는 것을 막기 위해서입니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "트랜스포머는 RNN처럼 토큰을 순차적으로 넣지 않고 한꺼번에 병렬 입력하므로, 단어의 순서 정보를 보존하기 위해 입력 임베딩에 더해 주는 장치는?",
    "choices": [
      "위치 인코딩 (Positional Encoding)",
      "맥스 풀링",
      "가지치기",
      "소프트 마진"
    ],
    "answer": 0,
    "okMsg": "병렬 처리 때문에 사라지는 어순 정보를 사인/코사인·학습 벡터로 주입 = Positional Encoding!",
    "explanationHtml": "<strong>위치 인코딩</strong>이 없으면 트랜스포머는 단어 순서를 구별하지 못하는 단순 집합(Bag of Words)이 됩니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "트랜스포머 기반 대표 대규모 언어 모델 중 <strong>인코더 기반(양방향 문맥 이해, Masked LM)</strong> 모델과 <strong>디코더 기반(자기회귀 다음 토큰 생성)</strong> 모델의 올바른 짝은?",
    "choices": [
      "인코더 기반: BERT / 디코더 기반: GPT",
      "인코더 기반: GPT / 디코더 기반: BERT",
      "둘 다 RNN 기반",
      "둘 다 CNN 기반"
    ],
    "answer": 0,
    "okMsg": "BERT = 양방향 인코더(이해·분류·QA 특화) / GPT = 단방향 디코더(텍스트 생성·대화 특화)!",
    "explanationHtml": "BERT는 빈칸(Mask) 예측으로 양방향 문맥을 학습하고, GPT는 이전 토큰들로 다음 토큰을 예측하며 생성 능력을 키웁니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "트랜스포머에서 하나의 어텐션만 쓰지 않고 여러 개의 어텐션 헤드를 병렬로 돌려 문법·의미·지시 관계 등 다양한 관점의 문맥을 동시에 포착하는 구조는?",
    "choices": [
      "멀티헤드 어텐션 (Multi-Head Attention)",
      "단일 연결 군집화",
      "단층 퍼셉트론",
      "이진 탐색"
    ],
    "answer": 0,
    "okMsg": "여러 시선(Head)으로 동시에 문맥을 입체적으로 읽는 Multi-Head Attention!",
    "explanationHtml": "각 헤드가 서로 다른 부분 공간에서 어텐션을 계산한 뒤 결합(Concat)합니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "자연어 처리 전처리 단계에서 문장을 모델이 처리할 수 있는 단어·서브워드(BPE 등) 단위로 쪼개는 과정은?",
    "choices": [
      "토큰화 (Tokenization)",
      "풀링",
      "역변환",
      "가지치기"
    ],
    "answer": 0,
    "okMsg": "문장 → 단어/서브워드 토큰 분리 = 토큰화(Tokenization)!",
    "explanationHtml": "현대 LLM은 BPE·WordPiece 같은 서브워드 토큰화로 미등록 단어(OOV) 문제를 해결합니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "초대규모 언어 모델(LLM)이 수조 개의 텍스트로 사전학습된 뒤, 모델 가중치를 수정하지 않고 프롬프트에 예시 몇 개만 보여 주어도 새로운 과제를 수행하는 현상은?",
    "choices": [
      "인컨텍스트 러닝 (In-Context Learning / Few-Shot Prompting)",
      "오류 역전파",
      "K-평균 군집화",
      "가지치기"
    ],
    "answer": 0,
    "okMsg": "가중치 업데이트 없이 프롬프트 문맥만으로 과제 적응 = In-Context Learning!",
    "explanationHtml": "대규모 사전학습으로 창발된 LLM의 대표적 능력입니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "지도학습·비지도학습과 구별되는 <strong>강화학습(Reinforcement Learning)</strong>의 핵심 메커니즘으로 올바른 것은?",
    "choices": [
      "에이전트가 환경과 시행착오로 상호작용하며 누적 보상(Return)을 최대화하는 최적 정책(Policy)을 스스로 학습한다.",
      "모든 행동마다 사람이 정답 레이블을 미리 100% 적어 준다.",
      "보상 신호 없이 데이터의 분산만 최대화한다.",
      "시간 흐름이 전혀 없는 정적 분류만 수행한다."
    ],
    "answer": 0,
    "okMsg": "에이전트 ↔ 환경 상호작용(상태·행동·보상) → 장기 누적 보상 최대화 정책 학습!",
    "explanationHtml": "강화학습은 즉각적 정답 대신 지연될 수 있는 <strong>보상(Reward)</strong> 신호를 통해 최적 행동 전략을 찾습니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습 문제를 수학적으로 정식화할 때, 다음 상태로의 전이 확률이 과거 전체 역사가 아니라 <strong>오직 현재 상태와 현재 행동에만 의존</strong>한다는 마르코프 성질을 가정한 모델은?",
    "choices": [
      "마르코프 결정 과정 (MDP, Markov Decision Process)",
      "선형 합동 모델",
      "가우시안 혼합 모델",
      "정규방정식"
    ],
    "answer": 0,
    "okMsg": "강화학습의 수학적 뼈대 = MDP (S, A, P, R, γ)!",
    "explanationHtml": "<strong>MDP</strong>는 상태(S), 행동(A), 전이확률(P), 보상(R), 할인율(γ)의 5요소로 구성됩니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습의 누적 보상 <code>G_t = R_{t+1} + γ R_{t+2} + γ² R_{t+3} + ...</code>에서 <strong>할인율 <code>γ ∈ [0, 1]</code></strong>의 의미를 바르게 설명한 것은?",
    "choices": [
      "<code>γ</code>가 0에 가까울수록 눈앞의 즉각적 보상을 중시(근시안적)하고, 1에 가까울수록 먼 미래의 장기적 보상을 중시한다.",
      "<code>γ</code>가 0이면 미래 보상만 무한히 중시한다.",
      "<code>γ</code>는 항상 음수여야 한다.",
      "<code>γ</code>는 에이전트의 이동 속도를 뜻한다."
    ],
    "answer": 0,
    "okMsg": "γ → 0 (당장 눈앞 보상 우선) / γ → 1 (장기적 미래 보상 중시)!",
    "explanationHtml": "할인율 <code>γ</code>는 미래 보상의 현재 가치를 조절하고 무한 에피소드에서 반환값이 수렴하도록 돕습니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 현재까지 알고 있는 최선의 행동을 선택하는 <strong>활용(Exploitation)</strong>과, 더 좋은 보상이 숨어 있을지 모르는 새로운 행동을 시도하는 <strong>탐험(Exploration)</strong>의 균형을 맞추는 대표 기법은?",
    "choices": [
      "입실론-그리디 (<code>ε-greedy</code>) 정책",
      "제로 패딩",
      "드롭아웃",
      "배치 정규화"
    ],
    "answer": 0,
    "okMsg": "확률 ε로 무작위 탐험, 확률 1-ε로 현재 최선 행동 활용 = ε-greedy!",
    "explanationHtml": "학습 초반에는 <code>ε</code>을 크게 해 넓게 탐험하고, 학습이 진행될수록 <code>ε</code>을 점차 줄여 최적 정책에 수렴합니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 특정 상태 <code>s</code>가 주어졌을 때 어떤 행동 <code>a</code>를 선택할지 결정해 주는 에이전트의 행동 전략(함수 <code>π(a|s)</code>)을 무엇이라 하는가?",
    "choices": [
      "정책 (Policy, <code>π</code>)",
      "보상 (Reward)",
      "할인율 (Discount Factor)",
      "환경 (Environment)"
    ],
    "answer": 0,
    "okMsg": "상태 → 행동 매핑 전략 = 정책(Policy) π!",
    "explanationHtml": "강화학습의 최종 목표는 기대 누적 보상을 최대화하는 <strong>최적 정책 <code>π*</code></strong>를 찾는 것입니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 <strong>상태 가치함수 <code>V(s)</code></strong>와 <strong>행동 가치함수 <code>Q(s, a)</code></strong>의 차이는?",
    "choices": [
      "<code>V(s)</code>는 상태 <code>s</code> 자체의 기대 누적 보상이고, <code>Q(s, a)</code>는 상태 <code>s</code>에서 특정 행동 <code>a</code>를 취했을 때의 기대 누적 보상이다.",
      "둘은 완전히 동일한 함수다.",
      "<code>Q(s, a)</code>는 상태를 고려하지 않는다.",
      "<code>V(s)</code>는 즉각적 보상 1스텝만 뜻한다."
    ],
    "answer": 0,
    "okMsg": "V(s) = 이 상태가 얼마나 좋은가 / Q(s, a) = 이 상태에서 이 행동이 얼마나 좋은가!",
    "explanationHtml": "<code>Q(s, a)</code>를 알면 환경의 전이 모델을 몰라도 <code>argmax_a Q(s, a)</code>로 바로 최적 행동을 고를 수 있습니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "미로 찾기 강화학습에서 목표 지점에 도달했을 때 큰 양의 보상을 주고 매 이동 스텝마다 작은 음의 보상(예: <code>-1</code>)을 주는 설계의 의도는?",
    "choices": [
      "에이전트가 쓸데없이 맴돌지 않고 가능한 한 최단 경로(최소 스텝)로 목표에 도달하도록 유도하기 위해서다.",
      "에이전트가 미로 안에서 영원히 제자리걸음 하게 만들기 위해서다.",
      "할인율을 0으로 만들기 위해서다.",
      "상태 공간을 없애기 위해서다."
    ],
    "answer": 0,
    "okMsg": "매 스텝 -1 페널티 → 빨리 탈출할수록 손실 최소화 → 자연스럽게 최단 경로 학습!",
    "explanationHtml": "보상 함수(Reward Shaping) 설계에 따라 에이전트의 학습 행동이 극적으로 달라집니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 에이전트가 목표 도달 또는 실패로 종료 상태에 이르기까지의 한 판의 전체 상호작용 과정을 무엇이라 하는가?",
    "choices": [
      "에피소드 (Episode)",
      "에폭 (Epoch)",
      "커널 (Kernel)",
      "폴드 (Fold)"
    ],
    "answer": 0,
    "okMsg": "시작 상태 → 종료 상태까지의 한 게임(시행) = 에피소드(Episode)!",
    "explanationHtml": "미로 탈출이나 아타리 게임 한 판이 하나의 <strong>에피소드</strong>에 해당합니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 <strong>지연된 보상(Delayed Reward / 신용 할당 문제)</strong>이 학습을 어렵게 만드는 이유는?",
    "choices": [
      "최종 승패나 보상이 여러 스텝 뒤에야 주어지므로, 앞서 취한 수많은 행동 중 어느 행동이 결정적이었는지 판단하기 어렵기 때문이다.",
      "보상이 매 스텝 무한대로 주어지기 때문이다.",
      "에이전트가 행동을 할 수 없기 때문이다.",
      "상태가 단 1개뿐이기 때문이다."
    ],
    "answer": 0,
    "okMsg": "바둑 200수 끝에 승리했을 때 어느 수가 결정타였는지 역추적하는 Credit Assignment 문제!",
    "explanationHtml": "가치함수와 시간차(TD) 학습·벨만 방정식이 미래 보상을 앞선 상태·행동으로 역전파해 이 문제를 풉니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습의 대표적 성공 사례와 거리가 가장 <strong>먼</strong> 것은?",
    "choices": [
      "바둑(AlphaGo), 아타리 게임(DQN), 로봇 보행 제어",
      "자율주행 경로 의사결정",
      "데이터센터 냉각 제어 최적화",
      "정적 표 데이터에서 단순 평균과 분산만 한 번 계산하기"
    ],
    "answer": 3,
    "okMsg": "순차적 의사결정과 환경 상호작용이 필요한 영역이 강화학습의 무대!",
    "explanationHtml": "단순 기술통계 계산은 강화학습이 아닌 기초 통계 처리입니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "현재 상태의 가치를 '즉각적 보상 + 할인된 다음 상태의 가치'로 재귀적으로 분해해 강화학습 알고리즘의 토대가 되는 핵심 방정식은?",
    "choices": [
      "벨만 방정식 (Bellman Equation)",
      "정규방정식",
      "베이즈 정리",
      "피타고라스 정리"
    ],
    "answer": 0,
    "okMsg": "Q*(s,a) = E[ R + γ max_{a'} Q*(s', a') ] — 강화학습의 심장, 벨만 방정식!",
    "explanationHtml": "<strong>벨만 최적 방정식</strong>을 반복 근사하여 최적 가치함수와 최적 정책을 구합니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "<strong>Q-학습(Q-Learning)</strong>의 핵심 업데이트 공식 <code>Q(s,a) ← Q(s,a) + α [ r + γ max_{a'} Q(s', a') - Q(s,a) ]</code>에서 <code>r + γ max_{a'} Q(s', a')</code>가 의미하는 것은?",
    "choices": [
      "실제 얻은 보상과 다음 상태 최선 가치로 추정한 시간차 타깃(TD Target)",
      "현재 상태의 손실함수 미분값",
      "에이전트의 탐험 확률",
      "배치 크기"
    ],
    "answer": 0,
    "okMsg": "타깃(r + γ max Q(s',a'))과 현재 추정치(Q(s,a))의 오차(TD Error)만큼 α 비율로 갱신!",
    "explanationHtml": "Q-학습은 행동 선택 정책(<code>ε-greedy</code>)과 무관하게 다음 상태의 최댓값 <code>max Q</code>를 사용하는 <strong>오프-폴리시(Off-policy)</strong> 시간차 학습입니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "전통적인 테이블 기반 <strong>Q-학습(Q-Table)</strong>을 아타리 게임 영상이나 복잡한 현실 제어 문제에 그대로 적용할 수 없는 근본적 이유는?",
    "choices": [
      "상태(영상 픽셀 등)와 행동의 조합 수가 천문학적으로 폭발해 Q-테이블에 저장·탐색하는 것이 불가능하기 때문이다.",
      "Q-학습은 미로 찾기도 풀 수 없기 때문이다.",
      "보상이 정수일 때만 작동하기 때문이다.",
      "할인율을 쓸 수 없기 때문이다."
    ],
    "answer": 0,
    "okMsg": "무한에 가까운 연속·고차원 상태 공간 → 테이블 불가 → 신경망으로 Q를 근사하는 Q-신경망(DQN)!",
    "explanationHtml": "이 한계를 돌파하기 위해 딥러닝(CNN 등)으로 Q-함수를 근사한 것이 <strong>DQN(Deep Q-Network)</strong>입니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "딥마인드의 <strong>DQN(Deep Q-Network)</strong>이 신경망 기반 Q-학습의 불안정성을 해결하기 위해 도입한 <strong>두 가지 핵심 기술</strong>은?",
    "choices": [
      "경험 리플레이(Experience Replay)와 타깃 네트워크(Target Network) 분리",
      "드롭아웃과 원-핫 인코딩",
      "PCA와 LDA",
      "배깅과 가지치기"
    ],
    "answer": 0,
    "okMsg": "DQN 2대 비기 = ① 경험 리플레이(상관관계 제거·데이터 재사용) ② 타깃 네트워크(목표값 흔들림 고정)!",
    "explanationHtml": "이 두 기법 덕분에 고차원 영상 입력만으로 아타리 게임에서 인간 수준을 뛰어넘는 안정적 학습이 가능해졌습니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "DQN에서 과거의 전이 경험 <code>(s, a, r, s')</code>을 버퍼에 저장해 두었다가 무작위로 미니배치를 뽑아 학습하는 <strong>경험 리플레이(Experience Replay)</strong>의 핵심 효과는?",
    "choices": [
      "연속된 시간 스텝 샘플 간의 강한 상관관계를 깨뜨리고(i.i.d. 근사) 희귀 경험을 여러 번 재사용해 데이터 효율을 높인다.",
      "가장 최근 경험 1개만 쓰고 나머지를 즉시 삭제한다.",
      "보상을 항상 0으로 만든다.",
      "신경망 층을 1층으로 줄인다."
    ],
    "answer": 0,
    "okMsg": "시간 연속 샘플 상관관계 제거 + 희귀 경험 재활용 = Experience Replay!",
    "explanationHtml": "신경망은 독립 동일 분포(i.i.d.) 데이터를 가정하므로 무작위 샘플링이 학습 안정화의 핵심입니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "DQN에서 Q-네트워크와 별도로 가중치를 일정 주기 동안 고정해 두는 <strong>타깃 네트워크(Target Network)</strong>를 두는 이유는?",
    "choices": [
      "학습 중인 네트워크로 동시에 정답 타깃까지 계산하면 목표 과녁이 매 스텝 움직여 발산하므로, 타깃을 잠시 고정해 안정적으로 수렴시키기 위해서다.",
      "파라미터 수를 2배로 늘려 과적합을 유도하기 위해서다.",
      "탐험을 금지하기 위해서다.",
      "CPU에서만 실행하기 위해서다."
    ],
    "answer": 0,
    "okMsg": "움직이는 과녁(Moving Target) 문제 해결 → 일정 스텝마다만 타깃 네트워크 동기화!",
    "explanationHtml": "타깃 네트워크 가중치 <code>θ⁻</code>를 주기적으로 복사해 쓰면 지도학습처럼 안정된 목표값을 얻을 수 있습니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "Q-학습이 환경의 상태 전이 확률 <code>P(s'|s,a)</code>이나 보상 함수를 미리 알지 못해도 직접 부딪혀 보며 학습할 수 있는 성질을 무엇이라 하는가?",
    "choices": [
      "모델 프리 (Model-Free) 강화학습",
      "모델 기반 시뮬레이션",
      "결정적 학습",
      "정적 학습"
    ],
    "answer": 0,
    "okMsg": "환경의 내부 물리 법칙(모델)을 몰라도 경험만으로 학습 = Model-Free!",
    "explanationHtml": "Q-Learning과 DQN은 대표적인 모델 프리·오프-폴리시 강화학습 알고리즘입니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "Q-학습 업데이트 공식에서 <strong>학습률 <code>α</code>가 <code>0</code></strong>이라면 어떤 일이 벌어지는가?",
    "choices": [
      "새로운 경험이 전혀 반영되지 않아 Q-값이 초기값에서 단 한 번도 갱신되지 않는다.",
      "이전 기억을 완전히 지우고 새 경험만 100% 덮어쓴다.",
      "할인율이 1이 된다.",
      "즉시 최적 정책에 도달한다."
    ],
    "answer": 0,
    "okMsg": "α = 0이면 학습 정지, α = 1이면 과거 Q를 완전히 버리고 최신 TD 타깃만 채택!",
    "explanationHtml": "적절한 <code>0 < α < 1</code>로 기존 추정치와 새로운 경험의 균형을 맞춥니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "DQN에서 아타리 게임 화면 이미지를 입력받아 각 행동의 Q-값을 출력할 때, 영상의 공간적 특징을 추출하기 위해 Q-신경망 앞단에 배치하는 구조는?",
    "choices": [
      "합성곱 신경망 (CNN)",
      "K-평균 군집화",
      "선형회귀",
      "나이브 베이즈"
    ],
    "answer": 0,
    "okMsg": "게임 화면(이미지) → CNN으로 특징 추출 → FC층에서 각 행동별 Q(s, a) 출력 = DQN!",
    "explanationHtml": "연속된 4프레임의 게임 화면을 CNN에 넣어 공의 이동 방향(속도)까지 포착합니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 <strong>보상 함수가 편향되거나 잘못 설계</strong>되었을 때(Reward Hacking) 발생할 수 있는 위험은?",
    "choices": [
      "에이전트가 설계자의 원래 의도와 무관하게 점수(보상)만 기형적으로 높이는 꼼수 정책을 학습해 치명적 부작용을 낳는다.",
      "에이전트가 스스로 윤리적 판단을 내려 보상을 거부한다.",
      "학습 속도가 0이 된다.",
      "신경망이 자동으로 삭제된다."
    ],
    "answer": 0,
    "okMsg": "잘못된 보상 함수 → 의도와 어긋난 꼼수 최적화(Reward Hacking / AI 정렬 문제)!",
    "explanationHtml": "정직한 데이터와 올바른 보상 설계가 안전한 AI의 핵심 조건입니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "편향된 훈련 데이터로 학습한 모델이 특정 소수 집단을 지속적으로 '위험군'으로 오분류할 때, 모델 구조만 바꾸는 것보다 근본적으로 먼저 해결해야 할 것은?",
    "choices": [
      "훈련 데이터셋 자체의 편향과 누락을 제거하고 공정한 원본 데이터로 재구축한다.",
      "에폭 수만 10배 늘린다.",
      "학습률을 100으로 올린다.",
      "활성화 함수를 선형 함수로 바꾼다."
    ],
    "answer": 0,
    "okMsg": "Garbage In, Garbage Out — 편향된 데이터에서는 어떤 첨단 모델도 편향된 경계를 학습합니다!",
    "explanationHtml": "데이터 품질과 공정성이 모델 구조보다 우선하는 머신러닝의 근본 원칙입니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "다음 머신러닝 알고리즘 중 <strong>비지도학습(정답 레이블 불필요)</strong>으로만 올바르게 묶인 것은?",
    "choices": [
      "K-평균 군집화, 계층적 군집화, 주성분분석(PCA)",
      "선형회귀, 로지스틱 회귀, SVM",
      "결정 트리, 랜덤 포레스트, 선형판별분석(LDA)",
      "가우시안 베이즈, KNN, AdaBoost"
    ],
    "answer": 0,
    "okMsg": "비지도학습 대표 3총사 = K-Means, 계층적 군집화, PCA! (※ LDA는 지도학습!)",
    "explanationHtml": "LDA는 클래스 레이블을 쓰므로 지도학습이며, PCA와 군집화 기법들이 비지도학습입니다."
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "특징 스케일링(표준화·정규화)에 <strong>가장 영향을 적게 받는</strong> 모델은?",
    "choices": [
      "결정 트리 및 랜덤 포레스트",
      "K-최근접이웃(KNN)",
      "서포트 벡터 머신(SVM)",
      "K-평균 군집화 및 PCA"
    ],
    "answer": 0,
    "okMsg": "거리·내적·분산 기반(KNN, SVM, K-Means, PCA)은 스케일링 필수 / 트리 기반은 분할 임계값만 보므로 스케일 무관!",
    "explanationHtml": "결정 트리 계열은 각 특징의 크기 순서(임계값 분할)만 보므로 단조 변환(스케일링)에 영향을 받지 않습니다."
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "과적합(Overfitting)을 완화하기 위한 대책으로 <strong>적절하지 않은</strong> 것은?",
    "choices": [
      "훈련 데이터를 더 많이 수집하거나 데이터 증강을 적용한다.",
      "드롭아웃, L1/L2 정규화(Weight Decay), 조기 종료를 적용한다.",
      "배깅·랜덤 포레스트 앙상블이나 가지치기를 적용한다.",
      "모델의 파라미터 수와 층 깊이를 무한정 늘리고 정규화를 모두 제거한다."
    ],
    "answer": 3,
    "okMsg": "정규화 없이 모델 복잡도만 키우면 과적합이 극심해집니다!",
    "explanationHtml": "과적합을 막으려면 데이터 확대, 규제(Regularization), 모델 복잡도 제어, 조기 종료가 필요합니다.", "explainDiagram": "ml_overfit"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "<strong>배깅(Bagging)</strong>과 <strong>부스팅(Boosting)</strong>의 핵심 차이를 바르게 설명한 것은?",
    "choices": [
      "배깅은 병렬 독립 학습으로 주로 분산을 줄이고, 부스팅은 순차적 오차 보완으로 주로 편향을 줄인다.",
      "배깅은 순차 학습이고 부스팅은 병렬 학습이다.",
      "배깅은 편향만 줄이고 부스팅은 분산만 줄인다.",
      "둘 다 비지도학습이다."
    ],
    "answer": 0,
    "okMsg": "배깅(병렬·분산↓ · 랜덤포레스트) vs 부스팅(순차·편향↓ · AdaBoost/GBM/XGBoost)!",
    "explanationHtml": "앙상블 단원의 최고 핵심 비교 포인트입니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "데이터 유형과 가장 적합한 딥러닝 아키텍처가 <strong>잘못</strong> 짝지어진 것은?",
    "choices": [
      "이미지 분류·객체 탐지 — CNN (ResNet, YOLO)",
      "시계열·순차 신호 처리 — RNN / LSTM / GRU",
      "자연어 이해·생성 — Transformer (BERT, GPT)",
      "이미지 픽셀 분할 — 단층 퍼셉트론 단독 사용"
    ],
    "answer": 3,
    "okMsg": "단층 퍼셉트론은 XOR조차 못 푸는 선형 분류기이므로 이미지 분할에 부적합!",
    "explanationHtml": "이미지 분할에는 CNN 기반 FCN·U-Net 등 심층 구조가 사용됩니다."
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "심층 신경망의 <strong>기울기 소실(Vanishing Gradient)</strong> 문제를 완화하는 데 기여한 기술로 묶인 것은?",
    "choices": [
      "ReLU 활성화 함수, ResNet 잔차 연결, LSTM 셀 상태, 배치 정규화",
      "시그모이드 100층 적층, 전부 0 초기화",
      "단층 퍼셉트론, 하드 마진",
      "원-핫 인코딩, 중앙 이승법"
    ],
    "answer": 0,
    "okMsg": "ReLU · ResNet(Skip Connection) · LSTM(Cell State) · BatchNorm = 기울기 소실 4대 해결사!",
    "explanationHtml": "딥러닝 발전사의 절반이 바로 이 기울기 소실 문제를 극복해 온 역사입니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "이진 분류에서 <strong>선형회귀 대신 로지스틱 회귀</strong>를, 그리고 다층 신경망의 <strong>다중 분류 출력층에 소프트맥스</strong>를 쓰는 공통 이유는?",
    "choices": [
      "출력을 0과 1 사이의 유효한 확률 분포로 매핑하고 교차 엔트로피 손실로 안정적으로 분류 학습하기 위해서다.",
      "출력을 무한대 실수로 키우기 위해서다.",
      "학습 데이터를 비지도 군집으로 바꾸기 위해서다.",
      "미분을 불가능하게 만들기 위해서다."
    ],
    "answer": 0,
    "okMsg": "이진 분류 = 시그모이드 + BCE / 다중 분류 = 소프트맥스 + Cross-Entropy!",
    "explanationHtml": "확률 해석과 볼록/안정적 그래디언트 전파를 위한 표준 출력층 조합입니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "실시간 자율주행 카메라에서 보행자와 차량을 초당 30프레임 이상으로 즉각 탐지해야 할 때 가장 적합한 객체 탐지 계열은?",
    "choices": [
      "YOLO 계열 (1-Stage Detector)",
      "초기 R-CNN (Selective Search 2-Stage)",
      "K-평균 군집화",
      "계층적 덴드로그램"
    ],
    "answer": 0,
    "okMsg": "실시간 고속 객체 탐지 = 1-Stage YOLO!",
    "explanationHtml": "초기 R-CNN은 2,000개 후보 영역을 매번 CNN에 돌려 매우 느리지만, YOLO는 한 번의 순전파로 실시간 탐지합니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "1부 시뮬레이션과 2부 머신러닝의 결합 관점에서, <strong>강화학습(DQN 등)이 시뮬레이션 환경과 떼려야 뗄 수 없는 이유</strong>는?",
    "choices": [
      "현실에서 수백만 번 실패할 수 없는 에이전트가 가상 시뮬레이션 환경에서 안전하고 빠르게 시행착오(탐험)를 반복할 수 있기 때문이다.",
      "시뮬레이션에는 상태와 보상이 없기 때문이다.",
      "강화학습은 난수를 쓰지 않기 때문이다.",
      "시뮬레이션이 항상 결정적이기 때문이다."
    ],
    "answer": 0,
    "okMsg": "가상 시뮬레이션 환경(안전·고속 시행착오) + 강화학습(최적 정책 탐색) = 완벽한 결합!",
    "explanationHtml": "로봇·자율주행·재난 제어 AI는 먼저 시뮬레이터에서 수백만 에피소드를 학습한 뒤 현실에 배포합니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "최종 모의고사 (1강)",
    "stemHtml": "훈련 데이터 오차는 매우 낮지만 새로운 테스트 데이터에서 오차가 크게 증가하는 현상과, 이를 진단하기 위해 데이터를 <code>K</code>개 폴드로 나누어 번갈아 평가하는 기법은?",
    "choices": [
      "과다적합(Overfitting) / K-겹 교차 검증",
      "과소적합 / K-평균 군집화",
      "차원 축소 / K-최근접이웃",
      "기울기 소실 / 엘보우 방법"
    ],
    "answer": 0,
    "okMsg": "과다적합(높은 분산) & K-Fold 교차 검증!",
    "explanationHtml": "일반화 오차를 공정히 측정하기 위해 교차 검증을 사용합니다."
  },
  {
    "source": "최종 모의고사 (2강)",
    "stemHtml": "<strong>가우시안 베이즈 분류기</strong>와 <strong>K-최근접이웃(KNN)</strong> 분류기의 성격을 바르게 짝지은 것은?",
    "choices": [
      "베이즈: 확률·모수적 / KNN: 데이터 기반·비모수적(게으른 학습)",
      "베이즈: 비모수적 / KNN: 모수적",
      "둘 다 비지도학습",
      "둘 다 강화학습"
    ],
    "answer": 0,
    "okMsg": "베이즈 = 확률 모델(MAP), KNN = 비모수 거리 기반 다수결!",
    "explanationHtml": "2강 분류 단원의 핵심 비교입니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "최종 모의고사 (3강)",
    "stemHtml": "선형회귀의 정규방정식과, 선형회귀를 이진 분류 확률 출력으로 확장한 모델은 순서대로?",
    "choices": [
      "<code>w = (X^T X)^(-1) X^T y</code> / 로지스틱 회귀",
      "<code>w = X^T y</code> / K-평균",
      "<code>x = -m ln(U)</code> / 나이브 베이즈",
      "<code>Q(s,a)</code> / SVM"
    ],
    "answer": 0,
    "okMsg": "다변량 선형회귀 정규방정식 & 시그모이드 기반 로지스틱 회귀!",
    "explanationHtml": "로지스틱 회귀는 선형 결정경계와 이진 교차 엔트로피 손실을 사용합니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "최종 모의고사 (4강)",
    "stemHtml": "군집 수 <code>K</code>를 미리 정해야 하는 군집화 기법과, <code>K</code>를 미리 정하지 않고 덴드로그램으로 병합 과정을 표현하는 군집화 기법은?",
    "choices": [
      "K-평균 군집화 / 계층적 군집화",
      "계층적 군집화 / K-평균 군집화",
      "PCA / LDA",
      "배깅 / 부스팅"
    ],
    "answer": 0,
    "okMsg": "K 사전 지정 = K-Means / 덴드로그램 병합 = 계층적 군집화!",
    "explanationHtml": "4강 비지도학습 군집화의 두 기둥입니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "최종 모의고사 (5강)",
    "stemHtml": "레이블 없이 전체 <strong>분산 최대화</strong> 축을 찾는 비지도 차원 축소와, 레이블을 활용해 <strong>클래스 간 분산/클래스 내 분산 비를 최대화</strong>하는 지도 차원 축소는?",
    "choices": [
      "PCA(주성분분석) / LDA(선형판별분석)",
      "LDA / PCA",
      "MDS / K-Means",
      "t-SNE / KNN"
    ],
    "answer": 0,
    "okMsg": "PCA = 비지도·분산 최대 / LDA = 지도·클래스 분리 최대(최대 C-1차원)!",
    "explanationHtml": "5강 특징추출의 최빈출 비교 개념입니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "최종 모의고사 (6강)",
    "stemHtml": "복원 추출(Bootstrap)과 병렬 학습으로 <strong>분산</strong>을 줄이는 앙상블과, 오답에 가중치를 주며 순차 학습해 <strong>편향</strong>을 줄이는 앙상블은?",
    "choices": [
      "배깅(Bagging) / 부스팅(Boosting)",
      "부스팅 / 배깅",
      "드롭아웃 / 풀링",
      "어텐션 / 임베딩"
    ],
    "answer": 0,
    "okMsg": "배깅(병렬·분산↓) vs 부스팅(순차·편향↓)!",
    "explanationHtml": "랜덤 포레스트는 배깅 확장, AdaBoost·GBM·XGBoost는 부스팅 계열입니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "최종 모의고사 (7강)",
    "stemHtml": "결정 트리 분할 시 불순도를 재는 대표 지표와, 각 노드 분할마다 특징의 일부만 무작위로 선택해 트리 간 상관관계를 낮추는 모델은?",
    "choices": [
      "엔트로피·지니 불순도 / 랜덤 포레스트",
      "MSE·R² / 선형회귀",
      "IoU / YOLO",
      "할인율 / DQN"
    ],
    "answer": 0,
    "okMsg": "엔트로피(정보이득)·지니 불순도 & 데이터+특징 이중 무작위 랜덤 포레스트!",
    "explanationHtml": "결정 트리의 과적합은 가지치기(Pruning)와 랜덤 포레스트로 극복합니다.", "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "최종 모의고사 (8강)",
    "stemHtml": "두 클래스 간 <strong>마진을 최대화</strong>하는 분류기와, 저차원 비선형 데이터를 고차원 내적으로 효율적 분리하는 기법은?",
    "choices": [
      "SVM(서포트 벡터 머신) / 커널 트릭(RBF 등)",
      "KNN / 정규방정식",
      "K-Means / 엘보우",
      "퍼셉트론 / 드롭아웃"
    ],
    "answer": 0,
    "okMsg": "최대 마진(2/||w||) = SVM, 고차원 매핑 내적 대체 = 커널 트릭!",
    "explanationHtml": "소프트 마진 규제 파라미터 <code>C</code>가 클수록 오분류에 엄격(과적합 위험)해집니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "최종 모의고사 (9강)",
    "stemHtml": "단층 퍼셉트론이 해결하지 못한 비선형 문제와, 이를 극복한 다층 퍼셉트론(MLP)에서 기울기 소실을 줄이기 위해 가장 널리 쓰이는 활성화 함수는?",
    "choices": [
      "XOR 문제 / ReLU (및 Leaky ReLU)",
      "AND 문제 / 계단 함수",
      "OR 문제 / 선형 함수",
      "NOT 문제 / 항등 함수"
    ],
    "answer": 0,
    "okMsg": "단층 퍼셉트론의 벽 = XOR / 은닉층 + 비선형 활성화 ReLU로 돌파!",
    "explanationHtml": "선형 활성화만 쌓으면 단층과 같아지므로 비선형 활성화 함수가 필수입니다.", "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "최종 모의고사 (10강)",
    "stemHtml": "다층 퍼셉트론에서 연쇄법칙(Chain Rule)으로 출력 오차를 앞층으로 전달해 기울기를 구하는 알고리즘과, 시그모이드 적층 시 앞층 기울기가 0에 수렴하는 현상은?",
    "choices": [
      "오류 역전파(Backpropagation) / 기울기 소실(Vanishing Gradient)",
      "순전파 / 차원의 저주",
      "K-평균 / 거짓 포화",
      "Q-학습 / 지연 보상"
    ],
    "answer": 0,
    "okMsg": "연쇄법칙 역전파 & 시그모이드(최대 미분 0.25) 적층의 기울기 소실!",
    "explanationHtml": "10강 신경망 학습의 핵심 원리입니다.", "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "최종 모의고사 (출석수업)",
    "stemHtml": "모멘텀과 적응형 학습률을 결합한 대표 옵티마이저와, 훈련 시 무작위로 뉴런 일부를 꺼서 과적합을 방지하는 기법은?",
    "choices": [
      "Adam / 드롭아웃(Dropout)",
      "SGD / 제로 패딩",
      "정규방정식 / 풀링",
      "PCA / 가지치기"
    ],
    "answer": 0,
    "okMsg": "Adam 옵티마이저 + Dropout + Weight Decay(L2) + BatchNorm + Early Stopping!",
    "explanationHtml": "출석수업 실험에서 직접 검증한 심층 신경망 핵심 튜닝 요소들입니다.", "explainDiagram": "ml_overfit"
  },
  {
    "source": "최종 모의고사 (11강)",
    "stemHtml": "CNN에서 크기 <code>7×7</code> 입력에 <code>3×3</code> 필터, 패딩 <code>0</code>, 스트라이드 <code>1</code>을 적용한 출력 크기와, 학습 파라미터가 0개인 다운샘플링 층은?",
    "choices": [
      "<code>5×5</code> / 풀링층(Max/Avg Pooling)",
      "<code>7×7</code> / 완전연결층",
      "<code>3×3</code> / 배치 정규화",
      "<code>6×6</code> / 합성곱층"
    ],
    "answer": 0,
    "okMsg": "(7 + 0 - 3)/1 + 1 = 5×5, 파라미터 0개 다운샘플링 = 풀링층!",
    "explanationHtml": "CNN은 국소 수용 영역과 가중치 공유로 영상 특징을 효율적으로 추출합니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "최종 모의고사 (12강)",
    "stemHtml": "기본 RNN의 장기 의존성 문제를 해결하기 위해 <strong>셀 상태와 3개 게이트(망각·입력·출력)</strong>를 도입한 모델과, 이를 2개 게이트(리셋·업데이트)로 경량화한 모델은?",
    "choices": [
      "LSTM / GRU",
      "CNN / ResNet",
      "BERT / GPT",
      "YOLO / R-CNN"
    ],
    "answer": 0,
    "okMsg": "장기 기억 셀 상태 + 3게이트 = LSTM / 2게이트 경량화 = GRU!",
    "explanationHtml": "12강 순환 신경망의 핵심 발전 계보입니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "최종 모의고사 (13강)",
    "stemHtml": "<code>F(x) + x</code> 잔차 연결로 152층 초심층 CNN을 가능케 한 모델과, 이미지를 한 번만 보고 실시간 객체 탐지를 수행하는 1-Stage 모델은?",
    "choices": [
      "ResNet / YOLO",
      "AlexNet / R-CNN",
      "VGGNet / LeNet-5",
      "GoogLeNet / K-Means"
    ],
    "answer": 0,
    "okMsg": "초심층 잔차 연결 = ResNet, 실시간 1-Stage 객체 탐지 = YOLO!",
    "explanationHtml": "13강 컴퓨터 비전 대표 아키텍처들입니다.", "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "최종 모의고사 (14강)",
    "stemHtml": "RNN을 제거하고 <strong>셀프 어텐션(Q, K, V)과 위치 인코딩</strong>으로 병렬 학습을 이룬 아키텍처와, 이를 기반으로 한 양방향 인코더/생성 디코더 LLM 쌍은?",
    "choices": [
      "Transformer / BERT(인코더), GPT(디코더)",
      "Seq2Seq / AlexNet, VGG",
      "Word2Vec / LSTM, GRU",
      "CNN / ResNet, YOLO"
    ],
    "answer": 0,
    "okMsg": "Transformer(Self-Attention + Positional Encoding) → BERT(이해) & GPT(생성)!",
    "explanationHtml": "14강 자연어 처리와 대규모 언어 모델의 핵심 흐름입니다.", "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "최종 모의고사 (15강-1)",
    "stemHtml": "강화학습의 수학적 틀인 MDP에서 미래 보상의 현재 가치를 결정하는 <strong>할인율 <code>γ</code></strong>와, 탐험과 활용의 균형을 맞추는 대표 정책은?",
    "choices": [
      "<code>γ ∈ [0,1]</code> (1에 가까울수록 장기 중시) / <code>ε-greedy</code>",
      "<code>γ</code>(항상 음수) / 드롭아웃",
      "<code>γ</code>(배치 크기) / 소프트맥스",
      "<code>γ</code>(학습률) / 배깅"
    ],
    "answer": 0,
    "okMsg": "할인율 γ (0:근시안 ↔ 1:장기안) & ε-greedy (탐험 vs 활용)!",
    "explanationHtml": "강화학습 기본 설계의 핵심 하이퍼파라미터입니다.", "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "최종 모의고사 (15강-2)",
    "stemHtml": "<strong>DQN(Deep Q-Network)</strong>이 고차원 영상 입력에서 Q-신경망을 안정적으로 학습시키기 위해 도입한 두 가지 핵심 기법은?",
    "choices": [
      "경험 리플레이(Experience Replay)와 타깃 네트워크(Target Network) 분리",
      "정규방정식과 중앙 이승법",
      "원-핫 인코딩과 가지치기",
      "K-평균과 덴드로그램"
    ],
    "answer": 0,
    "okMsg": "상관관계 제거(경험 리플레이) + 과녁 고정(타깃 네트워크) = DQN!",
    "explanationHtml": "15강 강화학습 최종 하이라이트 개념입니다.", "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "최종 모의고사 (종합-1)",
    "stemHtml": "실제 양성(재난/암 환자)을 놓치지 않고 잡아내는 비율(<strong>재현율</strong>)과 정밀도의 조화평균으로 불균형 데이터 평가에 쓰이는 지표는?",
    "choices": [
      "F1-Score",
      "MSE",
      "R²",
      "IoU"
    ],
    "answer": 0,
    "okMsg": "F1-Score = 정밀도와 재현율의 조화평균!",
    "explanationHtml": "불균형 이진 분류에서는 단순 정확도보다 정밀도·재현율·F1-Score를 확인해야 합니다."
  },
  {
    "source": "최종 모의고사 (종합-2)",
    "stemHtml": "훈련 데이터가 총 <code>2,000</code>개이고 배치 크기가 <code>50</code>일 때, <strong>1 에폭(Epoch)</strong> 동안 일어나는 가중치 업데이트 횟수(Iteration)는?",
    "choices": [
      "40회",
      "50회",
      "100회",
      "2,000회"
    ],
    "answer": 0,
    "okMsg": "2000 / 50 = 40 iterations per epoch!",
    "explanationHtml": "전체 데이터를 배치 크기로 나눈 몫이 1에폭당 업데이트 횟수입니다.", "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "최종 모의고사 (종합-3)",
    "stemHtml": "다중 클래스 분류 신경망의 출력층 활성화 함수와 손실함수 조합으로 가장 표준적인 것은?",
    "choices": [
      "Softmax + Categorical Cross-Entropy",
      "Step Function + MSE",
      "Linear + Gini Impurity",
      "ReLU + Euclidean Distance"
    ],
    "answer": 0,
    "okMsg": "다중 분류 = Softmax + Cross-Entropy / 이진 분류 = Sigmoid + BCE / 회귀 = Linear + MSE!",
    "explanationHtml": "문제 유형별 출력층과 손실함수의 정확한 매칭은 머신러닝 실전·시험의 기본 중 기본입니다.", "explainDiagram": "ml_mlp_act"
  }
];
