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
      "입력 특징(Feature) / 출력 레이블(Label) / 잡음(Noise) 데이터셋",
      "정적 수집(Static) / 실시간 스트리밍(Dynamic) / 혼합 데이터셋",
      "전처리 완료(Pre) / 모델 학습(Mid) / 배포 완료(Post) 데이터셋"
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
      "K-평균 군집화 (K-Means Clustering)",
      "K-최근접이웃 분류 (K-Nearest Neighbors)",
      "계층적 부트스트랩 샘플링 (Stratified Bootstrap)"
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
    "explanationHtml": "과적합 모델은 훈련 데이터에 딱 맞아 편향은 낮지만, 데이터 변화에 민감하게 요동쳐 분산이 매우 큽니다.",
    "explainDiagram": "ml_overfit"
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
    "explanationHtml": "베이즈 정리 <code>P(ω_i|x) = P(x|ω_i)P(ω_i) / P(x)</code>에서 사후확률이 가장 큰 클래스를 선택(MAP)합니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "explanationHtml": "사전확률이 모두 같으면 우도 <code>P(x|ω_i)</code>만 최대화하는 최대우도추정(MLE)과 동일해집니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "<strong>나이브 베이즈(Naive Bayes)</strong> 분류기가 계산을 크게 단순화하기 위해 세우는 핵심 가정은?",
    "choices": [
      "클래스가 주어졌을 때 각 입력 특징은 서로 조건부 독립이다.",
      "모든 입력 특징은 서로 강한 선형 상관관계를 가지며 종속적이다.",
      "각 클래스의 특징 분포는 평균이 0이고 단위 공분산을 따른다.",
      "훈련 데이터의 표본 분포를 저장하지 않고 균등 사전확률만 가정한다."
    ],
    "answer": 0,
    "okMsg": "조건부 독립 가정 → P(x1, x2, ... | ω) = Π P(x_j | ω)로 곱셈 분해!",
    "explanationHtml": "특징 간 조건부 독립 가정 덕분에 고차원 텍스트(스팸 필터 등)에서도 빠르고 강력하게 작동합니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "가우시안 베이즈 분류기에서 각 클래스의 조건부 확률밀도함수 <code>P(x | ω_i)</code>를 추정하기 위해 훈련 데이터로부터 구하는 핵심 파라미터는?",
    "choices": [
      "각 클래스별 평균 벡터(μ_i)와 공분산 행렬(Σ_i)",
      "미니배치 학습률(η)과 은닉층 드롭아웃(Dropout) 비율",
      "합성곱 은닉층의 필터 개수와 공간 스트라이드 크기",
      "강화학습 환경의 상태 전이 확률과 미래 보상 할인율"
    ],
    "answer": 0,
    "okMsg": "가우시안(정규) 분포는 평균 벡터 μ와 공분산 행렬 Σ로 완전히 결정!",
    "explanationHtml": "클래스별 공분산이 모두 같으면 선형 결정경계, 다르면 이차(곡선) 결정경계가 형성됩니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "<strong>K-최근접이웃(KNN)</strong> 분류기가 게으른 학습(Lazy Learning / 사례 기반 학습)이라 불리는 이유는?",
    "choices": [
      "훈련 시 별도 파라미터를 학습하지 않고 데이터를 저장해 둔 뒤 예측 시점에 거리를 계산하기 때문이다.",
      "훈련 시 결정경계 가중치를 경사하강법으로 천천히 갱신하고 예측 시점에는 단순 행렬 곱만 수행하기 때문이다.",
      "훈련 데이터를 K개의 대표 중심점으로 먼저 압축한 뒤 예측 시점에는 중심점과의 거리만 비교하기 때문이다.",
      "각 클래스의 조건부 확률밀도함수를 정규분포로 추정해 두고 예측 시점에 베이즈 정리만 적용하기 때문이다."
    ],
    "answer": 0,
    "okMsg": "훈련 시간 거의 0, 예측 시점에 모든 훈련 데이터와 거리 계산 → Lazy Learning!",
    "explanationHtml": "KNN은 비모수적(Non-parametric) 모델로, 테스트 시점에 가장 가까운 K개 이웃의 다수결로 분류합니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "KNN 분류기에서 이웃 수 <strong><code>K</code>를 너무 작게(예: <code>K = 1</code>)</strong> 설정했을 때 나타나는 현상은?",
    "choices": [
      "결정경계가 복잡해지고 잡음에 민감해져 과적합 위험이 커진다.",
      "결정경계가 지나치게 단순해져 훈련 오차가 커지는 과소적합이 발생한다.",
      "이웃 투표가 다수 클래스로 치우쳐 소수 클래스를 거의 예측하지 못한다.",
      "거리 계산량이 크게 줄어들어 테스트 시점의 추론 지연 시간이 최소화된다."
    ],
    "answer": 0,
    "okMsg": "K가 너무 작으면 과적합(높은 분산), K가 너무 크면 과소적합(높은 편향)!",
    "explanationHtml": "<code>K = 1</code>은 이상치 하나에도 경계가 휘어지며, 반대로 <code>K</code>가 너무 크면 경계가 뭉개집니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "explanationHtml": "두 클래스 간 동점을 피하기 위해 홀수 <code>K</code>를 선택하는 것이 일반적입니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "KNN처럼 거리 기반 알고리즘을 적용하기 전에 <strong>특징 스케일링(표준화·정규화)</strong>이 필수적인 이유는?",
    "choices": [
      "단위가 큰 특징이 거리 계산을 지배해 다른 특징의 영향이 묻히는 것을 막기 위해서다.",
      "특징 간 공분산 행렬의 역행렬이 존재하지 않는 수치적 특이성 문제를 피하기 위해서다.",
      "경사하강법의 손실함수 등고선을 구형에 가깝게 만들어 파라미터 수렴을 가속하기 위해서다.",
      "비선형 결정경계를 선형 초평면으로 변환해 차원의 저주 문제를 근본적으로 제거하기 위해서다."
    ],
    "answer": 0,
    "okMsg": "예: 연봉(수천만)과 나이(수십)를 그냥 거리 계산하면 연봉이 거리를 독점 → 스케일링 필수!",
    "explanationHtml": "유클리드·맨해튼 거리는 축의 스케일에 직접 영향을 받으므로 표준화(Z-score)나 Min-Max 정규화가 필수입니다.",
    "explainDiagram": "ml_knn_bayes"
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
      "가우시안 베이즈는 분포를 가정하는 모수적 방법이고, KNN은 분포 가정이 없는 비모수적 방법이다.",
      "가우시안 베이즈는 분포 가정이 없는 비모수적 방법이고, KNN은 정규분포를 가정하는 모수적 방법이다.",
      "KNN은 훈련 데이터를 요약한 파라미터만 저장하므로 가우시안 베이즈보다 예측 속도가 훨씬 빠르다.",
      "가우시안 베이즈는 레이블 없는 비지도 군집화 방법이고, KNN은 레이블이 필요한 지도 분류 방법이다."
    ],
    "answer": 0,
    "okMsg": "가우시안 베이즈 = 모수적(확률분포 가정) / KNN = 비모수적(데이터 기반)!",
    "explanationHtml": "모수적 분류기는 분포 파라미터만 저장해 예측이 빠르고, 비모수적 KNN은 분포 가정이 자유롭지만 예측 비용이 큽니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "지도학습에서 <strong>회귀(Regression)</strong> 문제와 <strong>분류(Classification)</strong> 문제의 가장 핵심적인 차이는?",
    "choices": [
      "회귀는 연속적인 실수값을 예측하고, 분류는 이산적인 범주를 예측한다.",
      "회귀는 정답 레이블이 없는 비지도학습이고, 분류는 정답 레이블을 쓰는 지도학습이다.",
      "회귀는 선형 모델로만 학습할 수 있고, 분류는 비선형 커널이나 신경망으로만 학습한다.",
      "회귀는 클래스 간 확률 분포를 추정하고, 분류는 입력 변수 간 상관계수 행렬을 추정한다."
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
    "explanationHtml": "<strong>최소제곱법(OLS)</strong>은 잔차 제곱합(SSE) 또는 평균제곱오차(MSE)를 최소화하는 가중치를 찾습니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "다변량 선형회귀 <code>y = Xw + ε</code>에서 MSE를 최소화하는 가중치 <code>w</code>를 행렬식으로 한 번에 구하는 <strong>정규방정식(Normal Equation)</strong>은?",
    "choices": [
      "w = (X^T X)^(-1) X^T y",
      "w = (X^T y)^(-1) X^T X",
      "w = X^T y",
      "w = (X X^T) y"
    ],
    "answer": 0,
    "okMsg": "정규방정식: w = (XᵀX)⁻¹ Xᵀy!",
    "explanationHtml": "손실함수의 그래디언트를 0으로 두고 풀면 닫힌 해 <code>(X^T X)^(-1) X^T y</code>가 도출됩니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "특징 차원 수 <code>d</code>가 매우 클 때 정규방정식 대신 <strong>경사하강법(Gradient Descent)</strong>을 선호하는 주된 이유는?",
    "choices": [
      "역행렬 (X^T X)^(-1) 계산에 O(d³) 비용이 들고 특이행렬이면 역행렬이 없다.",
      "경사하강법은 학습률이나 반복 횟수 설정 없이 해석해를 바로 구할 수 있기 때문이다.",
      "정규방정식은 1차원 단순 선형회귀에서만 성립하며 다중 회귀에는 적용할 수 없기 때문이다.",
      "경사하강법은 비선형 손실함수에서도 단 1회 반복만으로 전역 최솟값에 정확히 수렴하기 때문이다."
    ],
    "answer": 0,
    "okMsg": "역행렬 계산 O(d³) 부담 & 다중공선성 시 역행렬 불가 → 고차원에선 경사하강법!",
    "explanationHtml": "고차원 대용량 데이터에서는 반복적으로 기울기 반대 방향으로 이동하는 경사하강법이 훨씬 효율적입니다.",
    "explainDiagram": "ml_knn_bayes"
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
      "출력값 0.5, 결정경계 w^T x + b = 0",
      "출력값 0, 결정경계 w^T x + b = 1",
      "출력값 1, 결정경계 w^T x + b = -1",
      "출력값 -0.5, 결정경계 w^T x = 0.5"
    ],
    "answer": 0,
    "okMsg": "z = 0일 때 σ(0) = 1/(1+1) = 0.5 → 결정경계는 선형 초평면 wᵀx + b = 0!",
    "explanationHtml": "<code>σ(z) &gt;= 0.5</code>는 <code>z = w^T x + b &gt;= 0</code>과 동치이므로 로지스틱 회귀는 선형 결정경계를 형성합니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "로지스틱 회귀 학습 시 MSE 대신 <strong>이진 교차 엔트로피(Binary Cross-Entropy / 로그 손실)</strong>를 사용하는 이유는?",
    "choices": [
      "시그모이드와 MSE 결합은 비볼록 함수가 되어 지역 최솟값에 빠지기 쉽지만, 교차 엔트로피는 볼록 함수를 보장한다.",
      "MSE는 연속형 출력에만 정의되므로 0과 1 사이의 이진 레이블과 시그모이드 확률에는 오차값 자체를 계산할 수 없다.",
      "교차 엔트로피 손실함수는 미분 연산 없이 정규방정식 형태의 닫힌 해(Closed-form Solution)를 직접 제공하기 때문이다.",
      "MSE는 예측이 크게 틀릴수록 기울기가 무한대로 발산해 학습이 불안정해지지만, 교차 엔트로피는 기울기를 상수로 고정한다."
    ],
    "answer": 0,
    "okMsg": "로지스틱 회귀 + 교차 엔트로피 = 전역 최솟값이 보장되는 볼록(Convex) 최적화!",
    "explanationHtml": "교차 엔트로피는 최대우도추정(MLE)에서 자연스럽게 유도되며, 오답 확신이 클수록 큰 페널티를 부과합니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "explanationHtml": "<strong>소프트맥스</strong>는 각 클래스의 로짓 지수값을 전체 합으로 나누어 확률 분포를 만듭니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "explanationHtml": "릿지(L2)는 가중치를 고르게 작게 만들고, 라쏘(L1)는 불필요한 특징의 가중치를 정확히 0으로 만듭니다.",
    "explainDiagram": "ml_overfit"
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
    "explanationHtml": "결정계수 <code>R²</code>는 전체 변동 중 회귀 모델이 설명하는 변동의 비율입니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "비지도학습의 대표 영역인 <strong>군집화(Clustering)</strong>의 목표로 가장 알맞은 것은?",
    "choices": [
      "같은 군집 내 유사도는 최대화하고 서로 다른 군집 간 유사도는 최소화하도록 그룹화한다.",
      "사전에 주어진 정답 클래스 레이블을 학습해 새로운 데이터의 소속 범주를 정확하게 예측한다.",
      "입력 특징들 사이의 분산을 최대화하는 직교 주성분 축을 찾아 데이터를 저차원 공간으로 투영한다.",
      "환경과의 시행착오 상호작용을 통해 장기 누적 보상을 최대화하는 최적 행동 정책을 학습한다."
    ],
    "answer": 0,
    "okMsg": "군집 내 응집도(유사도) 최대화 + 군집 간 분리도(거리) 최대화!",
    "explanationHtml": "군집화는 레이블 없이 데이터 자체의 거리·유사도 구조만으로 자연스러운 그룹을 찾습니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "초기 <code>K</code>개 중심점을 정한 뒤 할당과 평균 재계산을 수렴할 때까지 반복합니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "K-평균(K-Means) 알고리즘의 <strong>단점(한계)</strong>으로 옳지 <strong>않은</strong> 것은?",
    "choices": [
      "군집의 개수 K를 사전에 사용자가 지정해야 한다.",
      "초기 중심점 선택에 따라 결과가 달라지며 지역 최솟값에 빠질 수 있다.",
      "이상치(Outlier)나 비구형(초승달 모양 등) 군집에 취약하다.",
      "계산 복잡도가 매우 높아 소규모 데이터에서도 절대 수렴하지 않는다."
    ],
    "answer": 3,
    "okMsg": "K-Means는 오히려 속도가 매우 빠르고 대용량 데이터에도 잘 수렴하는 것이 장점!",
    "explanationHtml": "K-Means는 빠르고 단순하지만 <code>K</code> 사전 지정, 초기값 민감성, 구형 군집 가정, 이상치 취약성이 단점입니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "<strong>K-Means++</strong>는 기존 중심점에서 거리가 먼 점에 높은 확률을 부여해 초기 중심점을 선택합니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "팔꿈치 지점 이후로는 <code>K</code>를 늘려도 SSE 감소 폭이 미미해집니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "계층적 군집화는 원하는 높이에서 덴드로그램을 잘라 임의 개수의 군집을 얻을 수 있습니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "실전에서 가장 널리 쓰이는 계층적 군집화가 상향식 <strong>병합적 방법</strong>입니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "<strong>덴드로그램</strong>의 세로축은 병합 시점의 군집 간 거리(비유사도)를 나타냅니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "강화학습(Reinforcement Learning)의 핵심 학습 메커니즘을 가장 정확하게 설명한 것은?",
    "choices": [
      "미리 주어진 정답 레이블과 모델 예측값의 차이를 최소화하도록 지도한다.",
      "에이전트(Agent)가 환경(Environment)과 상호작용하며 누적 보상(Reward)을 최대화하는 정책을 학습한다.",
      "레이블이 없는 데이터를 유사도 기준으로 여러 군집으로 자동 분할한다.",
      "고차원 입력 데이터를 저차원 주성분 공간으로 선형 사영해 분산만 보존한다."
    ],
    "answer": 1,
    "okMsg": "강화학습 = 에이전트가 환경에서 행동을 선택하고 누적 보상을 최대화하는 정책 학습!",
    "explanationHtml": "<strong>강화학습</strong>은 정답 레이블을 직접 알려 주는 대신, 에이전트가 상태(State)에서 행동(Action)을 취했을 때 환경으로부터 받는 <strong>보상(Reward)</strong>의 장기적 합을 최대화하는 정책(Policy)을 학습합니다."
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "머신러닝 모델이 <strong>과소적합(Underfitting)</strong> 상태에 빠졌을 때 나타나는 전형적인 특징은?",
    "choices": [
      "훈련 오차는 0에 가깝지만 테스트 오차만 비정상적으로 높다.",
      "훈련 오차와 테스트 오차가 모두 높고, 모델의 편향(Bias)이 크다.",
      "모델 파라미터 수가 너무 많아 훈련 데이터의 잡음까지 암기했다.",
      "분산(Variance)이 지나치게 커서 훈련 데이터가 조금만 바뀌어도 예측이 요동친다."
    ],
    "answer": 1,
    "okMsg": "과소적합 = 모델이 너무 단순 → 높은 편향(Bias), 훈련·테스트 오차 모두 높음!",
    "explanationHtml": "<strong>과소적합</strong>은 모델 표현력이 부족해 데이터의 본질적 패턴조차 학습하지 못한 상태로, <strong>높은 편향(Bias)</strong>과 함께 훈련·검증 오차가 모두 높게 나타납니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "데이터 전처리 과정에서 훈련·테스트 데이터를 분할하기 <strong>이전</strong>에 전체 데이터셋의 평균과 표준편차로 표준화(Standardization)를 수행하면 발생할 수 있는 문제는?",
    "choices": [
      "훈련 데이터의 분산이 과도하게 축소되어 모델이 과소적합되고 훈련 정확도가 급격히 떨어진다.",
      "레이블 정보가 표준화 과정에 포함되어 지도학습 문제가 비지도 군집화 문제로 변질된다.",
      "테스트 데이터의 통계 정보가 훈련 과정에 스며드는 데이터 누수(Data Leakage)가 발생한다.",
      "교차 검증 폴드 간 클래스 비율이 깨져 계층적 샘플링(Stratified Split)을 적용할 수 없게 된다."
    ],
    "answer": 2,
    "okMsg": "전처리 파라미터(평균·표준편차 등)는 반드시 훈련 데이터만으로 fit하고 테스트에 transform!",
    "explanationHtml": "테스트 세트의 분포 정보가 전처리 단계에서 모델 학습에 유입되는 현상을 <strong>데이터 누수(Data Leakage)</strong>라 하며, 실제 배포 환경보다 일반화 성능이 과대평가되는 원인이 됩니다."
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "양성 클래스 비율이 5%에 불과한 불균형 데이터셋을 훈련·검증·테스트로 분할할 때, 각 분할의 클래스 비율을 원본과 동일하게 유지하는 기법은?",
    "choices": [
      "층화 추출 (Stratified Splitting)",
      "무작위 복원 추출 (Bootstrap Sampling)",
      "단순 순차 분할 (Sequential Splitting)",
      "주성분 분할 (Principal Splitting)"
    ],
    "answer": 0,
    "okMsg": "불균형 데이터 분할 시 클래스 비율을 유지하는 기법 = 층화 추출(Stratified Splitting)!",
    "explanationHtml": "<strong>층화 추출(Stratified Split / Stratified K-Fold)</strong>은 각 클래스의 비율이 모든 분할(또는 폴드)에 원본과 동일하게 보존되도록 샘플링해 평가 분산을 줄입니다."
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "이진 분류 모델이 양성 확률을 출력할 때, 양성 판정 임계값(Threshold)을 기본값 0.5에서 0.85로 크게 높이면 일반적으로 나타나는 변화는?",
    "choices": [
      "정밀도(Precision)와 재현율(Recall)이 모두 상승하며 F1 점수가 최대치에 가까워진다.",
      "양성 판정 기준만 바뀔 뿐 예측 확률 순서는 그대로이므로 정밀도와 재현율은 변하지 않는다.",
      "양성 예측이 더 엄격해지므로 정밀도(Precision)는 낮아지고 재현율(Recall)은 높아진다.",
      "정밀도(Precision)는 높아지는 경향이 있고, 재현율(Recall)은 낮아진다."
    ],
    "answer": 3,
    "okMsg": "임계값 상향 → 확실한 것만 양성 판정 → FP 감소(정밀도↑), FN 증가(재현율↓)!",
    "explanationHtml": "임계값을 높이면 모델이 매우 확신하는 샘플만 양성으로 분류하므로 거짓 양성(FP)이 줄어 <strong>정밀도</strong>는 올라가지만, 실제 양성을 놓치는 거짓 음성(FN)이 늘어 <strong>재현율</strong>은 떨어집니다."
  },
  {
    "source": "[중·응용] EP.01 응용",
    "stemHtml": "어느 이진 분류 모델의 테스트 결과 혼동행렬이 <code>TP = 30, FP = 10, FN = 30, TN = 30</code>일 때, <strong>정밀도(Precision)</strong>, <strong>재현율(Recall)</strong>, <strong>F1-Score</strong>를 순서대로 올바르게 구한 것은?",
    "choices": [
      "정밀도 0.50, 재현율 0.75, F1-Score 0.625",
      "정밀도 0.60, 재현율 0.60, F1-Score 0.60",
      "정밀도 0.75, 재현율 0.50, F1-Score 0.625",
      "정밀도 0.75, 재현율 0.50, F1-Score 0.60"
    ],
    "answer": 3,
    "okMsg": "P = 30/40 = 0.75, R = 30/60 = 0.50, F1 = 2×0.75×0.50/(0.75+0.50) = 0.60!",
    "explanationHtml": "정밀도 = <code>TP/(TP+FP) = 30/40 = 0.75</code>, 재현율 = <code>TP/(TP+FN) = 30/60 = 0.50</code>입니다. F1-Score는 산술평균(0.625)이 아니라 조화평균 <code>2×0.75×0.50 / (0.75+0.50) = 0.75 / 1.25 = 0.60</code>입니다."
  },
  {
    "source": "[중·응용] EP.01 응용",
    "stemHtml": "총 1,000개의 샘플로 이루어진 데이터셋에 대해 <strong>5-겹 교차검증(5-Fold CV)</strong>과 <strong>LOOCV(Leave-One-Out CV)</strong>를 각각 수행할 때, 1회 평가당 훈련 샘플 수와 총 모델 학습 횟수로 올바른 것은?",
    "choices": [
      "5-Fold: 훈련 800개·학습 5회 / LOOCV: 훈련 999개·학습 1,000회",
      "5-Fold: 훈련 950개·학습 5회 / LOOCV: 훈련 500개·학습 2회",
      "5-Fold: 훈련 800개·학습 1회 / LOOCV: 훈련 999개·학습 1회",
      "5-Fold: 훈련 200개·학습 5회 / LOOCV: 훈련 1개·학습 1,000회"
    ],
    "answer": 0,
    "okMsg": "5-Fold는 4/5(800개)로 5번 학습, LOOCV는 N-1(999개)로 N(1,000)번 학습!",
    "explanationHtml": "5-Fold CV는 데이터를 200개씩 5등분해 매번 4개 폴드(800개)로 훈련하고 1개 폴드(200개)로 검증하는 과정을 5회 반복합니다. LOOCV는 <code>K = N</code>인 특수 경우로 매번 999개로 훈련하고 1개로 검증하며 총 1,000회 학습합니다."
  },
  {
    "source": "[중·응용] EP.01 응용",
    "stemHtml": "1,000명 중 실제 환자(양성)가 20명, 정상인(음성)이 980명인 희귀질환 데이터셋에서, 모든 입력을 무조건 <strong>음성(정상)</strong>으로만 예측하는 더미 분류기의 <strong>정확도(Accuracy)</strong>와 <strong>재현율(Recall)</strong>은 각각 얼마인가?",
    "choices": [
      "정확도 98%, 재현율 0%",
      "정확도 2%, 재현율 0%",
      "정확도 50%, 재현율 2%",
      "정확도 98%, 재현율 98%"
    ],
    "answer": 0,
    "okMsg": "정확도의 함정! 전부 음성으로 찍어도 정확도는 98%지만 실제 환자를 한 명도 못 찾아 재현율은 0%!",
    "explanationHtml": "<code>TP=0, FP=0, FN=20, TN=980</code>이므로 정확도는 <code>(0+980)/1000 = 98%</code>이지만, 재현율은 <code>0/(0+20) = 0%</code>입니다. 불균형 데이터에서 정확도만 보면 안 되는 이유(Accuracy Paradox)를 보여 줍니다."
  },
  {
    "source": "[상·심화] EP.01 심화",
    "stemHtml": "회귀 모델의 기대 제곱오차를 <strong>편향-분산 분해(Bias-Variance Decomposition)</strong>로 나타내면 <code>E[(y - ŷ)²] = Bias² + Variance + σ²</code>이다. 이에 대한 설명으로 옳은 것은?",
    "choices": [
      "모델 복잡도를 충분히 높이고 정규화를 제거하면 σ²(줄일 수 없는 오차)도 0에 가깝게 줄일 수 있다.",
      "σ²는 데이터 자체의 본질적 잡음이므로 어떤 모델로도 그 이하로 오차를 줄일 수 없다.",
      "훈련 데이터 개수를 크게 늘리면 모델의 분산뿐 아니라 편향(Bias) 항도 0으로 수렴한다.",
      "과소적합 상태에서는 Variance 항이 지배적으로 커지고 Bias² 항은 거의 0에 가깝게 유지된다."
    ],
    "answer": 1,
    "okMsg": "σ²는 측정 잡음 등 데이터 고유의 줄일 수 없는 오차(Irreducible Error)!",
    "explanationHtml": "<code>σ²</code>은 관측 잡음이나 관측되지 않은 변수에 기인하는 <strong>줄일 수 없는 오차(Irreducible Error)</strong>입니다. 반면 모델 복잡도를 높이면 <code>Bias²</code>는 줄고 <code>Variance</code>는 커지며, 데이터량을 늘리면 주로 <code>Variance</code>가 감소합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[상·심화] EP.01 심화",
    "stemHtml": "단일 K-겹 교차검증(Single K-Fold CV)으로 여러 하이퍼파라미터 조합 중 최고 점수를 낸 모델을 선택한 뒤, <strong>그 동일한 교차검증 점수</strong>를 최종 일반화 성능으로 보고할 때 발생하는 문제와 해결책은?",
    "choices": [
      "검증 성능이 과소평가되는 경향이 있으므로 테스트 데이터를 훈련 폴드에 합쳐 최종 모델을 재학습한다.",
      "검증 폴드 수가 부족해 분산이 커지므로 K를 전체 샘플 수보다 크게 설정해 중복 분할을 수행한다.",
      "선택 편향으로 성능이 과대평가되므로 평가와 튜닝을 분리하는 중첩 교차검증(Nested CV)을 쓴다.",
      "하이퍼파라미터 탐색 비용이 과도해지므로 K를 2로 줄인 단일 홀드아웃 점수를 최종 성능으로 보고한다."
    ],
    "answer": 2,
    "okMsg": "튜닝과 최종 평가를 같은 검증 점수로 겸하면 낙관적 편향 발생 → Nested CV로 분리!",
    "explanationHtml": "수많은 하이퍼파라미터 후보 중 우연히 검증 폴드에서 가장 높은 점수를 얻은 모델을 고르면 <strong>선택 편향(Selection Bias)</strong>이 발생합니다. 이를 막기 위해 별도 홀드아웃 테스트셋을 두거나 <strong>중첩 교차검증(Nested CV)</strong>을 사용합니다."
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "나이브 베이즈(Naive Bayes) 텍스트 분류기에서 <strong>라플라스 스무딩(Laplace Smoothing / Add-one Smoothing)</strong>을 적용하는 핵심 이유는?",
    "choices": [
      "특징 간 조건부 독립 가정을 완화하고 단어 쌍 사이의 공분산 행렬을 안정적으로 추정하기 위해",
      "출현 빈도가 낮은 희귀 단어의 사전확률 P(ω_i)를 0으로 축소해 노이즈 특징을 자동 제거하기 위해",
      "미등장 단어가 나올 때 조건부 확률이 0이 되어 전체 사후확률 곱이 0이 되는 것을 막기 위해",
      "문서 길이에 따른 확률 편차를 없애기 위해 모든 문서의 단어 출현 횟수를 동일하게 정규화하기 위해"
    ],
    "answer": 2,
    "okMsg": "미등장 단어로 인한 영빈도(Zero-frequency) 곱셈 붕괴 방지 = 라플라스 스무딩!",
    "explanationHtml": "나이브 베이즈는 단어별 조건부 확률을 모두 곱하므로 단 하나의 미등장 단어라도 확률이 0이 되면 전체 사후확률이 0이 됩니다. 분자에 <code>α(보통 1)</code>, 분모에 <code>α|V|</code>를 더하는 <strong>라플라스 스무딩</strong>으로 이를 해결합니다."
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "베이즈 정리 <code>P(ω_i | x) = P(x | ω_i) P(ω_i) / P(x)</code>에서 각 항의 명칭이 올바르게 짝지어진 것은?",
    "choices": [
      "P(ω_i): 증거(Evidence), P(x | ω_i): 사후확률, P(x): 우도",
      "P(ω_i): 사전확률(Prior), P(x | ω_i): 우도(Likelihood), P(ω_i | x): 사후확률(Posterior)",
      "P(x): 사전확률, P(ω_i): 우도, P(x | ω_i): 사후확률",
      "P(ω_i): 사후확률, P(x | ω_i): 사전확률, P(ω_i | x): 우도"
    ],
    "answer": 1,
    "okMsg": "P(ω_i)=사전확률, P(x|ω_i)=우도(가능도), P(ω_i|x)=사후확률, P(x)=증거!",
    "explanationHtml": "데이터 관측 전 클래스 비율이 <strong>사전확률 P(ω_i)</strong>, 클래스가 주어졌을 때 데이터가 관측될 확률이 <strong>우도 P(x|ω_i)</strong>, 데이터를 관측한 뒤 갱신된 클래스 확률이 <strong>사후확률 P(ω_i|x)</strong>입니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "<strong>가중 KNN(Distance-Weighted KNN)</strong>이 단순 다수결 KNN의 단점을 개선하는 방식은?",
    "choices": [
      "이웃 수 K를 짝수로 설정해 동률이 발생할 때마다 사전확률이 높은 클래스를 선택하도록 보정한다.",
      "훈련 단계에서 각 클래스의 모든 데이터 좌표를 하나의 대표 평균 벡터로 압축해 거리를 계산한다.",
      "쿼리 점과의 거리가 가까울수록(예: 1/d 또는 1/d²) 더 큰 투표 가중치를 부여한다.",
      "결정경계에서 가장 멀리 떨어진 이웃에게 더 큰 투표권을 부여해 이상치의 영향을 평탄화한다."
    ],
    "answer": 2,
    "okMsg": "가중 KNN = 가까울수록 큰 가중치(1/d 등)를 주어 먼 이웃의 영향력을 축소!",
    "explanationHtml": "단순 KNN은 K개 이웃이 거리에 상관없이 동일한 1표를 행사하지만, <strong>가중 KNN</strong>은 거리 역수(<code>1/d</code> 등)로 가중치를 부여해 쿼리 점에 더 가까운 이웃의 의견을 강하게 반영합니다."
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "민코프스키 거리(Minkowski Distance) <code>d_p(x, y) = (Σ |x_i - y_i|^p)^(1/p)</code>에서 <code>p = 1</code>과 <code>p = 2</code>일 때의 거리 척도는 각각 무엇인가?",
    "choices": [
      "p = 1: 맨해튼 거리(L1), p = 2: 유클리드 거리(L2)",
      "p = 1: 체비쇼프 거리, p = 2: 맨해튼 거리",
      "p = 1: 마할라노비스 거리, p = 2: 해밍 거리",
      "p = 1: 유클리드 거리, p = 2: 코사인 거리"
    ],
    "answer": 0,
    "okMsg": "민코프스키 거리: p=1은 맨해튼(L1), p=2는 유클리드(L2), p→∞는 체비쇼프(L∞)!",
    "explanationHtml": "민코프스키 거리는 여러 노름(Norm) 거리를 일반화한 식입니다. <code>p=1</code>이면 좌표 차이 절댓값의 합인 <strong>맨해튼 거리(L1)</strong>, <code>p=2</code>이면 직선 거리인 <strong>유클리드 거리(L2)</strong>가 됩니다."
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "KNN 알고리즘을 분류가 아닌 <strong>회귀(Regression)</strong> 문제에 적용할 때, 새로운 입력 점 x의 예측값을 산출하는 표준 방식은?",
    "choices": [
      "가장 가까운 K개 이웃의 타깃값의 평균(또는 거리 가중 평균)을 계산한다.",
      "K개 이웃의 클래스 사전확률을 곱해 시그모이드에 통과시킨다.",
      "가장 가까운 K개 이웃의 타깃값 중 최빈값(다수결)을 선택한다.",
      "전체 훈련 데이터 중 가장 먼 K개 점의 중앙값을 구한다."
    ],
    "answer": 0,
    "okMsg": "KNN 분류 = 다수결(최빈값), KNN 회귀 = K개 최근접 이웃 타깃값의 평균!",
    "explanationHtml": "<strong>KNN 회귀</strong>는 연속형 타깃을 예측하므로, 쿼리 점에 가장 가까운 K개 훈련 샘플의 타깃값들을 평균(또는 거리 역수 가중 평균)내어 예측값으로 출력합니다."
  },
  {
    "source": "[중·응용] EP.02 응용",
    "stemHtml": "전체 이메일 중 스팸(S)이 20%, 정상(H)이 80%이다. 스팸 메일에 단어 '무료'가 포함될 확률은 60%, 정상 메일에 '무료'가 포함될 확률은 10%이다. 단어 '무료'가 포함된 메일이 <strong>스팸일 사후확률 P(S | 무료)</strong>는?",
    "choices": [
      "0.75 (75%)",
      "0.50 (50%)",
      "0.60 (60%)",
      "0.40 (40%)"
    ],
    "answer": 2,
    "okMsg": "P(S|무료) = (0.6×0.2) / (0.6×0.2 + 0.1×0.8) = 0.12 / 0.20 = 0.60!",
    "explanationHtml": "베이즈 정리에 따라 <code>P(S|무료) = P(무료|S)P(S) / [P(무료|S)P(S) + P(무료|H)P(H)] = (0.6×0.2) / (0.12 + 0.08) = 0.12 / 0.20 = 0.60</code>(60%)입니다."
  },
  {
    "source": "[중·응용] EP.02 응용",
    "stemHtml": "어휘 사전 크기 <code>|V| = 5</code>인 나이브 베이즈 분류기에서, 스팸 클래스 훈련 문서들의 총 단어 출현 횟수는 15회이며 단어 '당첨'은 스팸 문서에 0회 등장했다. <code>α = 1</code> 라플라스 스무딩을 적용한 조건부 확률 <code>P(당첨 | 스팸)</code>은?",
    "choices": [
      "0.10 (2/20)",
      "0.00",
      "0.20 (1/5)",
      "0.05 (1/20)"
    ],
    "answer": 3,
    "okMsg": "(0 + 1) / (15 + 1×5) = 1/20 = 0.05!",
    "explanationHtml": "라플라스 스무딩 공식 <code>(count(w, c) + α) / (total_words(c) + α|V|)</code>에 대입하면 <code>(0 + 1) / (15 + 5) = 1/20 = 0.05</code>가 되어 0 확률 붕괴를 방지합니다."
  },
  {
    "source": "[중·응용] EP.02 응용",
    "stemHtml": "2차원 평면에 훈련 데이터 <code>A(0,0):양성, B(1,0):양성, C(0,3):음성, D(3,1):음성, E(4,1):음성</code>이 있다. 유클리드 거리 기준 쿼리 점 <code>Q(1,1)</code>에 대해 <strong>K = 3</strong>일 때와 <strong>K = 5</strong>일 때의 단순 다수결 KNN 예측 결과는 각각?",
    "choices": [
      "K=3: 양성, K=5: 양성",
      "K=3: 음성, K=5: 음성",
      "K=3: 음성, K=5: 양성",
      "K=3: 양성, K=5: 음성"
    ],
    "answer": 3,
    "okMsg": "거리순 B(1.0,양성) < A(√2,양성) < D(2.0,음성) < C(√5,음성) < E(3.0,음성) → K=3 양성, K=5 음성!",
    "explanationHtml": "Q(1,1)과의 거리는 <code>B:1, A:√2(≈1.41), D:2, C:√5(≈2.24), E:3</code> 순입니다. <strong>K=3</strong>이면 {B, A, D}로 양성 2 vs 음성 1 → <strong>양성</strong>, <strong>K=5</strong>이면 전체 5개 중 양성 2 vs 음성 3 → <strong>음성</strong>으로 예측됩니다."
  },
  {
    "source": "[상·심화] EP.02 심화",
    "stemHtml": "수천 개의 단어가 포함된 긴 문서에 나이브 베이즈 분류기를 적용할 때, 작은 조건부 확률들을 반복 곱하면서 발생하는 <strong>수치 언더플로(Numerical Underflow)</strong>를 해결하는 표준 방법은?",
    "choices": [
      "우도 대신 사전확률 P(ω_i)만 사용해 분류한다.",
      "확률이 0.01 미만인 단어는 모두 1.0으로 치환한다.",
      "모든 조건부 확률에 100을 곱한 뒤 최대값을 선택한다.",
      "단조증가함수인 로그(log)를 취해 확률의 곱셈을 로그 확률의 덧셈으로 변환해 최대화한다."
    ],
    "answer": 3,
    "okMsg": "log(a×b) = log(a) + log(b)! 로그는 단조증가함수이므로 argmax 결과가 동일하며 언더플로 방지!",
    "explanationHtml": "0과 1 사이의 작은 확률을 수백 번 곱하면 부동소수점 표현 한계로 0이 됩니다. <code>log P(ω_i) + Σ log P(x_j | ω_i)</code>처럼 로그 합으로 바꾸면 단조성 덕분에 <code>argmax</code> 클래스는 유지되면서 수치적으로 매우 안정적입니다."
  },
  {
    "source": "[상·심화] EP.02 심화",
    "stemHtml": "다변량 가우시안 베이즈 분류기에서 각 클래스의 공분산 행렬 <code>Σ_i</code>에 대한 가정과 그에 따라 형성되는 결정경계의 기하학적 형태로 올바른 것은?",
    "choices": [
      "클래스마다 공분산 행렬이 서로 다르면 이차항이 상쇄되어 결정경계는 선형 초평면이 된다.",
      "모든 클래스가 동일한 공분산 행렬을 공유하면 이차항이 소거되어 선형 결정경계가 형성된다.",
      "결정경계의 기하학적 형태는 오직 각 클래스의 평균 벡터 차이에만 의존하며 공분산과는 무관하다.",
      "모든 클래스가 동일한 공분산 행렬을 공유하면 결정경계는 타원이나 포물선 같은 이차 곡면이 된다."
    ],
    "answer": 1,
    "okMsg": "동일 공분산 Σ 공유 → x^T Σ^-1 x 이차항 소거 → 선형 결정경계(LDA), 다르면 이차 경계(QDA)!",
    "explanationHtml": "가우시안 로그 사후확률 비교 시 모든 클래스의 공분산 <code>Σ</code>가 같으면 <code>-½ x^T Σ⁻¹ x</code> 항이 양변에서 상쇄되어 <strong>선형 결정경계(LDA)</strong>가 되며, 클래스별 공분산이 다르면 이차항이 남아 <strong>이차 결정경계(QDA)</strong>가 됩니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "선형회귀 손실함수에 가중치 절댓값의 합 <code>λ Σ |w_j|</code>를 페널티로 추가하여, 중요도가 낮은 특징의 가중치를 <strong>정확히 0</strong>으로 만들어 자동 특징 선택 효과를 내는 정규화 회귀는?",
    "choices": [
      "릿지 회귀 (Ridge Regression, L2)",
      "로지스틱 회귀 (Logistic Regression)",
      "라쏘 회귀 (Lasso Regression, L1)",
      "일반 최소제곱법 (OLS)"
    ],
    "answer": 2,
    "okMsg": "L1 정규화(라쏘) = 가중치를 정확히 0으로 축소해 희소(Sparse) 모델 & 특징 선택 효과!",
    "explanationHtml": "<strong>라쏘(Lasso) 회귀</strong>는 L1 노름 페널티를 사용해 불필요한 변수의 가중치를 정확히 0으로 만들어 모델을 간결하게(희소하게) 만듭니다. 반면 L2 릿지는 가중치를 0에 가깝게 줄이지만 정확히 0으로 만들지는 않습니다."
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "L1(라쏘) 정규화와 L2(릿지) 정규화 페널티를 선형 결합하여, 상관관계가 높은 특징 그룹을 안정적으로 다루면서도 희소성을 함께 얻는 회귀 모델은?",
    "choices": [
      "나이브 회귀 (Naive Regression)",
      "다항 회귀 (Polynomial Regression)",
      "단계적 회귀 (Stepwise Regression)",
      "엘라스틱넷 (Elastic Net)"
    ],
    "answer": 3,
    "okMsg": "엘라스틱넷(Elastic Net) = L1(라쏘) + L2(릿지) 하이브리드 정규화!",
    "explanationHtml": "라쏘는 상관성이 높은 변수들 중 하나만 임의로 선택하는 경향이 있습니다. <strong>엘라스틱넷</strong>은 L1과 L2 페널티를 혼합비율로 결합해 두 정규화의 장점을 동시에 취합니다."
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "회귀 손실함수 <strong>MSE(평균제곱오차)</strong>와 <strong>MAE(평균절대오차)</strong>를 이상치(Outlier) 민감도 관점에서 바르게 비교한 것은?",
    "choices": [
      "MSE는 오차를 제곱해 큰 잔차에 훨씬 큰 패널티를 주므로, MAE보다 이상치에 더 민감하다.",
      "MAE는 오차를 제곱하므로 이상치에 매우 민감하다.",
      "MSE는 이상치를 자동으로 제거하는 내장 필터를 포함한다.",
      "MSE와 MAE는 이상치에 대한 민감도가 완전히 동일하다."
    ],
    "answer": 0,
    "okMsg": "오차가 10이면 MAE는 10이지만 MSE는 100! 따라서 MAE가 이상치에 더 강건(Robust)!",
    "explanationHtml": "<strong>MSE</strong>는 잔차를 제곱하므로 소수의 극단적 이상치가 전체 손실과 회귀선을 크게 끌어당깁니다. 반면 <strong>MAE</strong>는 잔차의 절댓값을 쓰므로 이상치에 훨씬 강건(Robust)합니다."
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "입력 특징을 고차항으로 확장한 <code>ŷ = w_0 + w_1 x + w_2 x² + w_3 x³</code> 형태의 <strong>다항 회귀(Polynomial Regression)</strong>가 여전히 '선형 모델(Linear Model)' 범주에 속하는 이유는?",
    "choices": [
      "입력 x에는 비선형이지만, 학습 대상인 가중치 w에 대해서는 선형 결합이기 때문이다.",
      "고차항을 추가하더라도 다항식의 차수가 정규화에 의해 1차 이하로 자동 축소되기 때문이다.",
      "다항 회귀는 출력층에 활성화 함수를 쓰지 않고 손실함수로 교차 엔트로피만 사용하기 때문이다.",
      "특징 공간을 확장하더라도 원래 입력 공간에서 예측 곡선이 직선 형태로만 표현되기 때문이다."
    ],
    "answer": 0,
    "okMsg": "선형 모델의 '선형'은 입력 x가 아니라 학습 파라미터 w에 대한 선형성!",
    "explanationHtml": "<code>x², x³</code>을 새로운 입력 특징으로 변환해 놓으면 모델은 가중치 벡터 <code>w</code>의 선형 결합이므로, 정규방정식이나 선형회귀 경사하강법을 그대로 적용할 수 있습니다."
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "로지스틱 회귀에서 사건이 발생할 확률 <code>p</code>에 대해 <code>ln(p / (1 - p)) = w^T x + b</code>로 표현되는 <strong>로그 오즈(Log-Odds)</strong> 변환의 이름은?",
    "choices": [
      "힌지 (Hinge) 함수",
      "커널 (Kernel) 함수",
      "가우시안 (Gaussian) 함수",
      "로짓 (Logit) 함수"
    ],
    "answer": 3,
    "okMsg": "로짓(Logit) = 시그모이드의 역함수 = 로그 오즈 ln(p/(1-p))!",
    "explanationHtml": "확률 <code>p ∈ (0, 1)</code>을 실수 전체 <code>(-∞, +∞)</code>로 매핑하는 <code>ln(p/(1-p))</code>가 <strong>로짓(Logit)</strong> 함수이며, 그 역함수가 바로 시그모이드(로지스틱) 함수입니다."
  },
  {
    "source": "[중·응용] EP.03 응용",
    "stemHtml": "데이터 <code>(x, y) = (1, 3), (2, 5)</code>에 대해 편향 없는 선형 모델 <code>ŷ = wx</code>와 손실함수 <code>L(w) = (1/n) Σ (ŷ_i - y_i)²</code>을 사용한다. 현재 <code>w = 1</code>, 학습률 <code>η = 0.1</code>일 때, 경사하강법 1회 업데이트 후의 새로운 <code>w</code>는?",
    "choices": [
      "2.0",
      "1.8",
      "1.4",
      "0.2"
    ],
    "answer": 1,
    "okMsg": "dL/dw = (2/2)[(1-3)·1 + (2-5)·2] = -8 → w_new = 1 - 0.1×(-8) = 1.8!",
    "explanationHtml": "<code>w=1</code>일 때 예측값은 <code>ŷ=(1, 2)</code>, 잔차 <code>(ŷ-y)=(-2, -3)</code>입니다. 기울기는 <code>(2/2)[(-2)(1) + (-3)(2)] = -8</code>이므로, <code>w_new = 1 - 0.1×(-8) = 1.8</code>입니다."
  },
  {
    "source": "[중·응용] EP.03 응용",
    "stemHtml": "실제값 <code>y = [2, 4, 6]</code>에 대해 어떤 회귀 모델이 <code>ŷ = [3, 4, 5]</code>를 예측했다. 이 모델의 <strong>결정계수 R²</strong> 값은?",
    "choices": [
      "0.25",
      "0.75",
      "0.50",
      "0.80"
    ],
    "answer": 1,
    "okMsg": "평균 ȳ=4 → SST=(4+0+4)=8, SSE=(1+0+1)=2 → R² = 1 - 2/8 = 0.75!",
    "explanationHtml": "실제값 평균 <code>ȳ = 4</code>이므로 총변동 <code>SST = (2-4)² + (4-4)² + (6-4)² = 8</code>, 잔차제곱합 <code>SSE = (2-3)² + (4-4)² + (6-5)² = 2</code>입니다. 따라서 <code>R² = 1 - SSE/SST = 1 - 2/8 = 0.75</code>입니다."
  },
  {
    "source": "[중·응용] EP.03 응용",
    "stemHtml": "로지스틱 회귀 모델의 선형 결합 출력(로짓)이 <code>z = w^T x + b = ln 3</code>일 때, 시그모이드 함수 <code>σ(z) = 1 / (1 + e^(-z))</code>가 출력하는 양성 클래스 확률은?",
    "choices": [
      "0.25",
      "0.90",
      "0.75",
      "0.50"
    ],
    "answer": 2,
    "okMsg": "e^(-ln 3) = 1/3 → σ(ln 3) = 1 / (1 + 1/3) = 3/4 = 0.75!",
    "explanationHtml": "<code>e^(-ln 3) = 1/3</code>이므로 <code>σ(ln 3) = 1 / (1 + 1/3) = 3/4 = 0.75</code>입니다. 오즈 <code>p/(1-p) = 0.75/0.25 = 3</code>과 정확히 일치합니다."
  },
  {
    "source": "[상·심화] EP.03 심화",
    "stemHtml": "입력 특징들 사이에 강한 선형 종속성(<strong>다중공선성, Multicollinearity</strong>)이 존재할 때 정규방정식 <code>(X^T X)⁻¹ X^T y</code>에 생기는 문제와 <strong>릿지 회귀</strong>가 이를 해결하는 수학적 원리는?",
    "choices": [
      "X^T X의 크기가 0이 되므로, 릿지는 모든 입력 특징을 0으로 덮어쓴다.",
      "릿지는 역행렬 계산을 위해 데이터 샘플 수 n을 강제로 특징 수 d보다 작게 줄인다.",
      "X^T X가 특이행렬에 가까워져 가중치 분산이 폭발하지만, 릿지는 대각에 λI를 더해 (X^T X + λI)를 항상 가역(양의 정부호)으로 만든다.",
      "다중공선성은 선형회귀의 예측 성능을 무조건 높이므로 릿지는 λ를 음수로 설정한다."
    ],
    "answer": 2,
    "okMsg": "다중공선성 → X^T X 고유값≈0(불안정) → 릿지 (X^T X + λI)로 모든 고유값을 +λ만큼 끌어올려 안정화!",
    "explanationHtml": "특징 간 다중공선성이 심하면 <code>X^T X</code>의 최소 고유값이 0에 가까워져 역행렬이 불안정해집니다. 릿지 회귀의 정규방정식 <code>(X^T X + λI)⁻¹ X^T y</code>는 모든 고유값에 <code>λ &gt; 0</code>을 더해 수치적 안정성을 보장합니다."
  },
  {
    "source": "[상·심화] EP.03 심화",
    "stemHtml": "2차원 가중치 공간 <code>(w_1, w_2)</code>에서 L1(라쏘) 정규화가 L2(릿지) 정규화와 달리 <strong>정확히 0인 가중치(희소해)</strong>를 훨씬 잘 만들어 내는 기하학적 이유는?",
    "choices": [
      "L1 제약 영역은 좌표축 위에 뾰족한 꼭짓점이 있는 마름모꼴이어서 MSE 등고선이 축 위에서 접하기 쉽기 때문이다.",
      "L1 제약 영역은 매끄러운 원형이고 L2 제약 영역은 뾰족한 마름모꼴이어서 L1이 축 위 해를 더 자주 만들기 때문이다.",
      "L1 페널티는 원점 이외의 모든 구간에서 기울기가 0이므로 가중치가 초기값 0에서 거의 이동하지 않기 때문이다.",
      "L2 페널티는 가중치가 음수 영역으로 내려가는 것을 제약하므로 모든 가중치가 양수 값으로만 수렴하기 때문이다."
    ],
    "answer": 0,
    "okMsg": "L1 = 좌표축에 모서리가 있는 마름모(다이아몬드) → 등고선이 축 위 꼭짓점(w_j=0)에서 접점 형성!",
    "explanationHtml": "L2 제약 영역 <code>w_1² + w_2² ≤ t</code>는 매끄러운 원이어서 타원 등고선이 축 밖에서 접하기 쉽지만, L1 제약 영역 <code>|w_1| + |w_2| ≤ t</code>는 좌표축에 뾰족한 꼭짓점이 있어 최적해가 축 위(한 변수가 0)에 놓일 확률이 높습니다."
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "밀도 기반 군집화 알고리즘 <strong>DBSCAN</strong>에서 반경 <code>ε(eps)</code> 내에 최소 <code>minPts</code>개 이상의 이웃을 보유한 데이터 점을 무엇이라 부르는가?",
    "choices": [
      "중심점 (Centroid)",
      "잡음점 (Noise Point)",
      "경계점 (Border Point)",
      "핵심점 (Core Point)"
    ],
    "answer": 3,
    "okMsg": "반경 ε 내 이웃 ≥ minPts = 핵심점(Core), 핵심점 이웃이지만 자신은 미달 = 경계점, 둘 다 아니면 잡음점!",
    "explanationHtml": "DBSCAN은 모든 점을 <strong>핵심점(Core Point)</strong>, 핵심점의 반경 내에 있으나 자신은 밀도 기준 미달인 <strong>경계점(Border Point)</strong>, 어느 쪽에도 속하지 않는 <strong>잡음점(Noise Point)</strong>으로 분류합니다."
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "K-평균(K-Means)과 비교했을 때 <strong>DBSCAN</strong> 알고리즘이 갖는 핵심 장점으로 옳은 것은?",
    "choices": [
      "모든 군집을 구형(원형)으로 가정해 중심점만 갱신하므로 데이터 크기와 무관하게 계산 복잡도가 O(1)이다.",
      "군집 수 K를 미리 정할 필요가 없고, 비볼록 형태 군집과 이상치(잡음)를 효과적으로 분리한다.",
      "사전에 주어진 일부 클래스 레이블을 반지도 방식으로 활용해 군집화 정확도를 크게 높일 수 있다.",
      "군집 간 밀도 차이가 매우 큰 데이터셋에서도 ε과 minPts 파라미터 튜닝 없이 안정적으로 동작한다."
    ],
    "answer": 1,
    "okMsg": "DBSCAN 장점 = K 사전 지정 불필요 + 임의 모양 비볼록 군집 탐지 + 잡음(이상치) 자동 분리!",
    "explanationHtml": "밀도 연결성을 따라 군집을 확장하는 DBSCAN은 K를 미리 정하지 않아도 되며, K-Means가 실패하는 비구형(비볼록) 군집을 잘 찾고 고립된 이상치를 <strong>Noise</strong>로 별도 표시합니다."
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "병합적 계층 군집화(Agglomerative Clustering)에서 두 군집을 합칠 때 <strong>군집 내 제곱합 오차(분산/SSE)의 증가량이 최소</strong>가 되는 두 군집을 선택해 비교적 균일한 크기의 구형 군집을 잘 만드는 연결법은?",
    "choices": [
      "완전 연결법 (Complete Linkage)",
      "단일 연결법 (Single Linkage)",
      "와드 연결법 (Ward's Method)",
      "무작위 연결법 (Random Linkage)"
    ],
    "answer": 2,
    "okMsg": "와드 연결법(Ward's Method) = 병합 시 군집 내 분산(SSE) 증가량 최소화!",
    "explanationHtml": "단일 연결법은 길게 늘어지는 사슬 효과(Chaining Effect)에 취약합니다. <strong>와드 연결법(Ward's Method)</strong>은 병합 후 군집 내 분산 증가를 최소화하므로 노이즈에 비교적 강하고 균형 잡힌 군집을 형성합니다."
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "K-평균(K-Means) 군집화가 동심원이나 길게 휘어진 초승달 모양의 데이터에서 기대한 군집을 잘 찾지 못하는 근본적인 이유는?",
    "choices": [
      "유클리드 거리 기반 최근접 중심점 할당이 공간을 볼록 다각형(보로노이 영역)으로 선형 분할해 등방성 구형 군집을 가정하기 때문이다.",
      "K-Means는 매 반복마다 데이터 점을 절반씩 삭제하기 때문이다.",
      "K-Means는 코사인 유사도만 사용하기 때문이다.",
      "K-Means는 1차원 데이터에서만 정의되고 2차원 이상에서는 실행할 수 없기 때문이다."
    ],
    "answer": 0,
    "okMsg": "K-Means는 각 중심점의 보로노이 분할(선형 경계)을 형성하므로 비볼록·비구형 군집에 취약!",
    "explanationHtml": "각 점을 가장 가까운 중심점에 할당하는 K-Means의 결정경계는 두 중심점의 수직이등분선(보로노이 다이어그램)이므로, 볼록하고 비슷한 크기의 구형 군집이 아니면 분리 성능이 크게 떨어집니다."
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "군집화 평가 지표인 <strong>실루엣 계수(Silhouette Coefficient)</strong>가 어떤 데이터 점 i에 대해 <strong>음수(-0.4)</strong>로 계산되었다면 그 해석으로 가장 알맞은 것은?",
    "choices": [
      "점 i는 인접한 두 군집 사이의 정확한 정중앙 경계에 놓여 있어 소속이 모호한 상태다.",
      "점 i는 현재 군집보다 이웃 군집에 평균적으로 더 가까워 잘못 할당되었을 가능성이 높다.",
      "실루엣 계수는 거리 비율로 정의되어 0 이상만 가능하므로 전처리나 거리 계산의 오류를 뜻한다.",
      "점 i는 자신이 속한 군집의 중심점과 거의 일치하여 응집도가 최대치에 도달했음을 의미한다."
    ],
    "answer": 1,
    "okMsg": "실루엣 s(i) = (b-a)/max(a,b) < 0 ⇔ a(군집 내 거리) > b(타 군집 거리) → 오할당 신호!",
    "explanationHtml": "실루엣 계수는 <code>[-1, +1]</code> 범위를 가지며, 음수라는 것은 같은 군집 내 평균 거리 <code>a(i)</code>가 가장 가까운 타 군집까지 거리 <code>b(i)</code>보다 크다는 뜻으로 <strong>잘못된 군집 할당</strong>을 시사합니다."
  },
  {
    "source": "[중·응용] EP.04 응용",
    "stemHtml": "1차원 데이터 <code>{2, 4, 10, 12, 14}</code>에 K-Means(K=2)를 적용한다. 초기 중심점이 <code>c_1 = 3, c_2 = 11</code>일 때, 1회 할당 및 중심점 갱신을 마친 뒤의 <strong>새 중심점 (c_1', c_2')</strong>과 그 상태의 <strong>군집 내 제곱합 오차(SSE)</strong>는?",
    "choices": [
      "새 중심점 (3, 12), SSE = 10",
      "새 중심점 (3, 11), SSE = 10",
      "새 중심점 (4, 12), SSE = 12",
      "새 중심점 (3, 12), SSE = 8"
    ],
    "answer": 0,
    "okMsg": "{2,4}→c1'=3, {10,12,14}→c2'=12! SSE = (1+1) + (4+0+4) = 10!",
    "explanationHtml": "초기 할당 결과 <code>{2, 4}</code>는 c_1(3)에, <code>{10, 12, 14}</code>는 c_2(11)에 배정됩니다. 새 중심점은 <code>c_1' = (2+4)/2 = 3</code>, <code>c_2' = (10+12+14)/3 = 12</code>이며, <code>SSE = (2-3)²+(4-3)² + (10-12)²+(12-12)²+(14-12)² = 1+1+4+0+4 = 10</code>입니다."
  },
  {
    "source": "[워크북·빈칸] 1강 보강",
    "stemHtml": "머신러닝의 3대 학습 패러다임에 관한 다음 설명에서 <code>(가)</code>, <code>(나)</code>에 들어갈 용어로 옳은 것은?<br><br>정답 레이블이 없는 데이터에서 숨겨진 군집이나 저차원 구조를 스스로 찾는 방식을 <strong>(가)</strong>이라 하며, 에이전트가 환경과 상호작용하며 시행착오를 통해 누적 보상을 최대화하는 정책을 찾는 방식을 <strong>(나)</strong>이라 한다.",
    "choices": [
      "(가) 지도학습, (나) 비지도학습",
      "(가) 강화학습, (나) 지도학습",
      "(가) 비지도학습, (나) 강화학습",
      "(가) 비지도학습, (나) 지도학습"
    ],
    "answer": 2,
    "okMsg": "레이블 없음 = 비지도학습, 환경·보상 기반 정책 학습 = 강화학습!",
    "explanationHtml": "<strong>비지도학습(Unsupervised Learning)</strong>은 정답 레이블 없이 군집화·차원축소 등을 수행하며, <strong>강화학습(Reinforcement Learning)</strong>은 환경으로부터 받는 보상 신호를 최대화하는 행동 정책을 학습합니다."
  },
  {
    "source": "[워크북·빈칸] 2강 보강",
    "stemHtml": "베이즈 정리 <code>P(C|x) = P(x|C)P(C) / P(x)</code>의 각 항에 대한 명칭으로 <code>(가)</code>, <code>(나)</code>, <code>(다)</code>에 들어갈 말이 순서대로 옳게 짝지어진 것은?<br><br>• <code>P(C|x)</code>: 데이터 <code>x</code>가 관측된 뒤 갱신된 클래스 확률인 <strong>(가)</strong><br>• <code>P(x|C)</code>: 클래스 <code>C</code>가 주어졌을 때 데이터 <code>x</code>가 관측될 확률인 <strong>(나)</strong><br>• <code>P(C)</code>: 데이터를 보기 전에 알고 있는 클래스의 기본 발생 확률인 <strong>(다)</strong>",
    "choices": [
      "(가) 사후확률, (나) 우도(가능도), (다) 사전확률",
      "(가) 사전확률, (나) 사후확률, (다) 우도(가능도)",
      "(가) 우도(가능도), (나) 사전확률, (다) 사후확률",
      "(가) 사후확률, (나) 사전확률, (다) 증거(Evidence)"
    ],
    "answer": 0,
    "okMsg": "P(C|x)=사후확률(Posterior), P(x|C)=우도(Likelihood), P(C)=사전확률(Prior)!",
    "explanationHtml": "베이즈 정리는 <strong>사후확률 ∝ 우도 × 사전확률</strong>의 구조로, 관측 증거 <code>x</code>를 반영해 사전 믿음을 사후 확률로 갱신합니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "[워크북·빈칸] 1강 보강",
    "stemHtml": "모델 복잡도와 일반화 오차의 관계(편향-분산 트레이드오프)에서 <code>(가)</code>, <code>(나)</code>에 들어갈 말로 옳은 것은?<br><br>모델이 지나치게 단순하여 데이터의 본질적인 패턴조차 학습하지 못하는 과소적합(Underfitting) 상태에서는 예측값이 참값에서 크게 벗어나는 <strong>(가)</strong>이(가) 높고, 훈련 데이터 변화에 따른 모델 변동 폭인 <strong>(나)</strong>은(는) 낮다.",
    "choices": [
      "(가) 분산(Variance), (나) 편향(Bias)",
      "(가) 정규화(Regularization), (나) 잡음(Noise)",
      "(가) 분산(Variance), (나) 일반화 오차",
      "(가) 편향(Bias), (나) 분산(Variance)"
    ],
    "answer": 3,
    "okMsg": "과소적합 = 높은 편향(Bias) + 낮은 분산(Variance)!",
    "explanationHtml": "단순한 모델은 가정이 강해 <strong>편향(Bias)</strong>이 크지만 데이터 변화에 덜 흔들려 <strong>분산(Variance)</strong>이 작습니다. 반대로 지나치게 복잡한 과적합 모델은 편향이 낮고 분산이 높습니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[워크북·빈칸] 3강 보강",
    "stemHtml": "선형회귀의 과적합을 방지하는 정규화(Regularization) 기법에 관한 설명에서 <code>(가)</code>, <code>(나)</code>에 들어갈 용어로 옳은 것은?<br><br>손실함수에 가중치 절댓값의 합(<code>λΣ|w_j|</code>)을 더해 불필요한 특성의 가중치를 정확히 0으로 만들어 특징 선택 효과를 내는 기법은 <strong>(가)</strong>이고, 가중치 제곱합(<code>λΣw_j²</code>)을 더해 가중치 크기를 전반적으로 작게 축소하는 기법은 <strong>(나)</strong>이다.",
    "choices": [
      "(가) L2 정규화(Ridge), (나) L1 정규화(Lasso)",
      "(가) L1 정규화(Lasso), (나) L2 정규화(Ridge)",
      "(가) 드롭아웃(Dropout), (나) 조기종료(Early Stopping)",
      "(가) 배치정규화(BatchNorm), (나) L1 정규화(Lasso)"
    ],
    "answer": 1,
    "okMsg": "절댓값 합(희소 해·특징 선택) = L1(Lasso), 제곱합(가중치 축소) = L2(Ridge)!",
    "explanationHtml": "<strong>L1 정규화(Lasso)</strong>는 마름모꼴 제약 영역의 꼭짓점에서 해가 형성되어 일부 가중치가 정확히 0이 되며, <strong>L2 정규화(Ridge)</strong>는 원형 제약 영역으로 가중치를 부드럽게 0에 가깝게 줄입니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[워크북·빈칸] 6강 보강",
    "stemHtml": "앙상블 학습의 두 대표 기법에 관한 다음 설명에서 <code>(가)</code>, <code>(나)</code>에 들어갈 말로 옳은 것은?<br><br>복원 추출(Bootstrap)로 여러 부분 데이터셋을 만들어 모델을 독립적·병렬적으로 학습한 뒤 투표/평균으로 결합하는 <strong>배깅(Bagging)</strong>은 주로 모델의 <strong>(가)</strong>을(를) 줄이는 데 효과적이며, 이전 모델이 틀린 샘플에 가중치를 높여 순차적으로 학습하는 <strong>부스팅(Boosting)</strong>은 주로 <strong>(나)</strong>을(를) 줄이는 데 효과적이다.",
    "choices": [
      "(가) 분산(Variance), (나) 편향(Bias)",
      "(가) 편향(Bias), (나) 분산(Variance)",
      "(가) 차원(Dimension), (나) 표본 크기(Sample Size)",
      "(가) 학습률(Learning Rate), (나) 정규화 항"
    ],
    "answer": 0,
    "okMsg": "배깅(병렬·평균화) = 분산 감소, 부스팅(순차·오차 보완) = 편향 감소!",
    "explanationHtml": "<strong>배깅</strong>(예: 랜덤 포레스트)은 서로 다른 부트스트랩 표본으로 학습한 모델들을 평균 내어 분산을 낮추고, <strong>부스팅</strong>(예: AdaBoost, Gradient Boosting)은 약한 학습기의 잔여 오차를 순차적으로 보완해 편향을 크게 낮춥니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "[워크북·빈칸] 7강 보강",
    "stemHtml": "결정트리(Decision Tree)의 노드 분할 기준에 관한 설명에서 <code>(가)</code>, <code>(나)</code>에 들어갈 용어로 옳은 것은?<br><br>ID3/C4.5 알고리즘은 정보이론에서 데이터의 무질서도를 측정하는 <strong>(가)</strong>의 감소량인 정보이득(Information Gain)을 기준으로 분할하며, CART 알고리즘은 분류 트리에서 클래스 혼합도를 <code>1 - Σp_k²</code>로 계산하는 <strong>(나)</strong>을(를) 분할 기준으로 사용한다.",
    "choices": [
      "(가) 지니 불순도(Gini Impurity), (나) 엔트로피(Entropy)",
      "(가) 분산(Variance), (나) 유클리드 거리",
      "(가) 엔트로피(Entropy), (나) 지니 불순도(Gini Impurity)",
      "(가) 교차엔트로피, (나) 마할라노비스 거리"
    ],
    "answer": 2,
    "okMsg": "ID3/C4.5 = 엔트로피(정보이득), CART 분류 = 지니 불순도(1 - Σp_k²)!",
    "explanationHtml": "<strong>엔트로피</strong>는 <code>-Σp_k log₂ p_k</code>로 계산되어 정보이득의 기반이 되고, <strong>지니 불순도</strong>는 로그 연산 없이 <code>1 - Σp_k²</code>로 빠르게 계산할 수 있어 CART에서 널리 쓰입니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "[워크북·빈칸] 10강 보강",
    "stemHtml": "다층 신경망의 학습 원리에 관한 다음 설명에서 <code>(가)</code>, <code>(나)</code>에 들어갈 말로 옳은 것은?<br><br>오류 역전파(Backpropagation)는 합성함수의 미분법인 <strong>(가)</strong>을(를) 이용해 출력층의 손실 기울기를 은닉층과 입력층 방향으로 효율적으로 전달한다. 이때 은닉층에 시그모이드 함수를 깊게 쌓으면 최대 0.25 이하인 도함수가 반복 곱해져 앞쪽 층의 기울기가 0에 가까워지는 <strong>(나)</strong> 현상이 발생한다.",
    "choices": [
      "(가) 베이즈 정리, (나) 차원의 저주(Curse of Dimensionality)",
      "(가) 연쇄법칙(Chain Rule), (나) 기울기 소실(Vanishing Gradient)",
      "(가) 연쇄법칙(Chain Rule), (나) 과소적합(Underfitting)",
      "(가) 라그랑주 승수법, (나) 기울기 폭발(Exploding Gradient)"
    ],
    "answer": 1,
    "okMsg": "역전파 핵심 = 연쇄법칙(Chain Rule), 시그모이드 도함수(≤0.25) 반복 곱 = 기울기 소실!",
    "explanationHtml": "역전파는 미적분학의 <strong>연쇄법칙</strong>을 적용해 각 가중치의 편미분을 계산합니다. 시그모이드 미분 최댓값이 0.25이므로 층이 깊어지면 <strong>기울기 소실</strong>이 발생하며, 이를 완화하기 위해 ReLU 활성화 함수가 널리 쓰입니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[워크북·빈칸] 10강 보강",
    "stemHtml": "신경망 최적화 기법(Optimizer)에 관한 다음 설명에서 <code>(가)</code>, <code>(나)</code>에 들어갈 용어로 옳은 것은?<br><br>이전 스텝 기울기의 지수이동평균(관성)을 누적해 진동을 줄이고 학습 속도를 높이는 기법은 <strong>(가)</strong>이고, 파라미터별 기울기 제곱의 지수이동평균을 이용해 학습률을 적응적으로 조절하는 기법은 <strong>(나)</strong>이다. 이 두 기법의 장점을 결합한 대표 옵티마이저가 Adam이다.",
    "choices": [
      "(가) RMSProp, (나) 모멘텀(Momentum)",
      "(가) 배치정규화, (나) 드롭아웃",
      "(가) SGD, (나) 조기종료",
      "(가) 모멘텀(Momentum), (나) RMSProp"
    ],
    "answer": 3,
    "okMsg": "Adam = Momentum(1차 모멘트·관성) + RMSProp(2차 모멘트·적응적 학습률)!",
    "explanationHtml": "<strong>Adam(Adaptive Moment Estimation)</strong>은 기울기의 1차 모멘트(<strong>모멘텀</strong>)와 기울기 제곱의 2차 모멘트(<strong>RMSProp</strong>)를 함께 추정하고 편향 보정을 수행합니다.",
    "explainDiagram": "ml_backprop_opt"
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
    "explanationHtml": "단일 연결은 비구형 군집도 잡지만 길게 이어지는 체인 효과(chaining)가 생길 수 있습니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "군집화 결과를 레이블 없이 자체적으로 평가할 때, 같은 군집 내 거리(응집도)와 가장 가까운 타 군집까지 거리(분리도)를 비교해 <code>-1 ~ +1</code> 사이 값으로 나타내는 지표는?",
    "choices": [
      "실루엣 계수 (Silhouette Coefficient)",
      "이진 교차 엔트로피 (Binary Cross-Entropy)",
      "정밀도-재현율 곡선 면적 (PR-AUC Score)",
      "평균 제곱근 오차 (RMSE Evaluation)"
    ],
    "answer": 0,
    "okMsg": "실루엣 계수가 +1에 가까울수록 군집이 잘 분리되고 응집됨!",
    "explanationHtml": "실루엣 계수 <code>(b - a) / max(a, b)</code>는 정답 레이블 없는 비지도 군집 품질 평가의 핵심 지표입니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "<strong>차원의 저주</strong>를 해결하고 학습 효율을 높이기 위해 특징 선택과 특징 추출(차원 축소)을 수행합니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "<strong>특징 선택(Feature Selection)</strong>과 <strong>특징 추출(Feature Extraction)</strong>의 차이를 바르게 설명한 것은?",
    "choices": [
      "특징 선택은 기존 특징 중 일부를 고르고, 특징 추출은 기존 특징을 변환·결합해 새 저차원 특징을 만든다.",
      "특징 선택은 기존 특징을 선형 결합해 새 축을 만들고, 특징 추출은 원본 특징의 부분집합을 그대로 유지한다.",
      "특징 선택과 특징 추출 모두 모델 표현력을 높이기 위해 입력 특징의 차원 수를 원래보다 확장하는 기법이다.",
      "특징 선택은 비지도학습에서만 사용하고, 특징 추출은 클래스 레이블이 있는 지도학습에서만 적용할 수 있다."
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
    "explanationHtml": "PCA는 레이블을 쓰지 않으며(비지도), 데이터 분산이 최대인 방향(최대 고유값의 고유벡터)을 주성분으로 삼습니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "PCA에서 제1주성분과 제2주성분 사이의 기하학적 관계는?",
    "choices": [
      "서로 직교(내적 = 0)하며 선형 상관관계가 없다.",
      "같은 분산 방향을 공유하므로 서로 평행한 벡터를 이룬다.",
      "두 축이 이루는 사잇각이 45도가 되도록 회전 변환되어 있다.",
      "원래 입력 특징 중 분산이 가장 큰 두 좌표축과 동일한 방향이다."
    ],
    "answer": 0,
    "okMsg": "대칭 공분산 행렬의 고유벡터들 → 서로 직교(비상관)!",
    "explanationHtml": "주성분들은 서로 직교하므로 추출된 새 특징들 사이의 중복 상관관계가 제거됩니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "LDA는 레이블을 활용하는 <strong>지도 차원 축소</strong>로, 분류 성능 극대화에 최적화된 축을 찾습니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "분류가 최종 목적인 경우, 레이블을 활용하는 LDA가 PCA보다 유리한 축을 찾을 때가 많습니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "클래스 개수가 <code>C</code>개인 다중 분류 문제에서 LDA로 추출할 수 있는 최대 판별 축(차원)의 개수는?",
    "choices": [
      "C - 1개",
      "C개",
      "C + 1개",
      "C²개"
    ],
    "answer": 0,
    "okMsg": "클래스 간 산포행렬 S_B의 계수(rank)가 최대 C-1이므로 LDA 최대 차원은 C - 1!",
    "explanationHtml": "예를 들어 3개 클래스라면 LDA로 최대 <code>3 - 1 = 2</code>차원까지만 투영할 수 있습니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "<strong>MDS(Multidimensional Scaling)</strong>와 비선형 국소 이웃 보존 기법인 <strong>t-SNE</strong>가 대표적 거리 기반 차원 축소입니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "t-SNE는 고차원 이웃 확률과 저차원 t-분포 확률 간의 KL 발산을 최소화해 시각화에 뛰어납니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "단위가 큰 특징은 자동으로 분산이 커지므로 표준화 후 PCA를 적용해야 공정합니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "<strong>배깅(Bootstrap Aggregating)</strong>은 과적합되기 쉬운 고분산 모델(깊은 결정 트리 등)의 분산을 효과적으로 낮춥니다.",
    "explainDiagram": "ml_ensemble_tree"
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
    "explanationHtml": "<strong>부스팅</strong>은 약한 학습기를 순차적으로 보완해 강한 학습기를 만듭니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "결정 트리(Decision Tree)에서 분할 기준을 정할 때 불순도(Impurity)를 측정하는 대표 지표 두 가지는?",
    "choices": [
      "엔트로피(정보이득)와 지니 불순도(Gini Impurity)",
      "유클리드 거리(L2 Norm)와 맨해튼 거리(L1 Norm)",
      "시그모이드 활성화 함수와 다중 클래스 소프트맥스 함수",
      "공분산 행렬의 고유값(Eigenvalue)과 고유벡터(Eigenvector)"
    ],
    "answer": 0,
    "okMsg": "ID3/C4.5 = 엔트로피·정보이득 / CART = 지니 불순도!",
    "explanationHtml": "분할 후 불순도가 가장 크게 감소(정보이득 최대)하는 특징과 임계값을 선택합니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "어느 노드에 속한 모든 데이터가 <strong>전부 같은 하나의 클래스</strong>로만 이루어져 있을 때(완벽히 순수한 상태), 엔트로피와 지니 불순도의 값은?",
    "choices": [
      "둘 다 0",
      "둘 다 1",
      "엔트로피 1, 지니 0.5",
      "무한대"
    ],
    "answer": 0,
    "okMsg": "완벽히 순수한 노드 = 불순도(엔트로피·지니) 모두 0!",
    "explanationHtml": "혼합이 전혀 없을 때 불순도는 최솟값 <code>0</code>이며, 50:50으로 반반 섞였을 때 이진 분류 불순도가 최대(엔트로피 1, 지니 0.5)입니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "결정 트리가 훈련 데이터에 지나치게 깊게 자라 과적합되는 것을 막기 위해 사용하는 대표적인 기법은?",
    "choices": [
      "가지치기(Pruning) 및 최대 깊이(max_depth) 제한",
      "경사하강법의 초기 학습률(Learning Rate) 상향 조정",
      "훈련 데이터의 모든 범주형 특징을 원-핫 인코딩으로 변환",
      "미니배치 크기를 1로 고정한 확률적 경사하강법(SGD) 적용"
    ],
    "answer": 0,
    "okMsg": "사전 가지치기(깊이·최소샘플 제한) & 사후 가지치기(Pruning)로 과적합 방지!",
    "explanationHtml": "결정 트리는 제한을 두지 않으면 리프당 샘플 1개까지 쪼개져 심각한 과적합을 일으킵니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "<strong>랜덤 포레스트(Random Forest)</strong>가 단순 배깅 결정 트리보다 트리 간 상관관계를 더 낮춰 일반화 성능을 높이는 핵심 장치는?",
    "choices": [
      "부트스트랩(행 무작위)뿐 아니라 각 노드 분할 시 일부 특징만 무작위 선택(열 무작위)한다.",
      "이전 트리가 잘못 분류한 샘플에 더 높은 가중치를 부여해 다음 트리를 순차적으로 학습한다.",
      "모든 트리에 동일한 전체 데이터와 전체 특징을 주되 각 트리의 최대 깊이만 다르게 설정한다.",
      "결정 트리의 리프 노드 출력을 선형 회귀 가중치로 대체해 분산 대신 편향을 집중적으로 줄인다."
    ],
    "answer": 0,
    "okMsg": "랜덤 포레스트 = 배깅(데이터 무작위) + 분할 시 특징(Feature) 무작위 부분집합 선택!",
    "explanationHtml": "강력한 특정 특징 하나가 모든 트리의 루트를 독점하는 현상을 깨뜨려 트리 다양성을 극대화합니다.",
    "explainDiagram": "ml_ensemble_tree"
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
    "explanationHtml": "AdaBoost는 오분류 샘플 가중치를 키워 어려운 경계 영역을 집중 공략합니다.",
    "explainDiagram": "ml_ensemble_tree"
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
    "explanationHtml": "함수 공간에서의 경사하강법으로 잔차를 단계적으로 줄여 나가며 XGBoost, LightGBM의 기반이 됩니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "결정 트리 모델의 가장 큰 실무적 장점 중 하나는?",
    "choices": [
      "IF-THEN 규칙으로 해석이 직관적이고, 특징 스케일링이 거의 필요 없다.",
      "선형 분리 가능한 데이터에서 마진을 최대화해 높은 일반화 성능을 보장한다.",
      "범주형 변수만 다룰 수 있어 연속형 변수를 전처리할 필요 없이 바로 분류한다.",
      "트리 깊이가 깊어질수록 분산이 자동으로 감소해 과적합 위험이 크게 낮아진다."
    ],
    "answer": 0,
    "okMsg": "화이트박스 해석력 + 스케일링 불필요 + 비선형 경계 가능!",
    "explanationHtml": "결정 트리는 스케일에 무관하며 규칙 해석이 투명해 의료·금융 심사 등 설명 가능성이 중요한 곳에 강합니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "<strong>서포트 벡터 머신(SVM)</strong>이 수많은 선형 결정경계 중 최적의 초평면을 선택하는 핵심 기준은?",
    "choices": [
      "두 클래스 사이의 여백인 마진(Margin)을 최대화하는 초평면",
      "마진을 0으로 만드는 초평면",
      "훈련 데이터 평균점만 지나는 초평면",
      "무작위 각도의 초평면"
    ],
    "answer": 0,
    "okMsg": "SVM = 최대 마진 분류기 (Maximum Margin Classifier) → 일반화 오차 최소화!",
    "explanationHtml": "마진이 넓을수록 새로운 테스트 데이터가 들어와도 오분류될 확률이 낮아집니다.",
    "explainDiagram": "ml_svm_margin"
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
    "explanationHtml": "서포트 벡터가 아닌 멀리 떨어진 점들은 제거해도 결정경계가 전혀 변하지 않습니다.",
    "explainDiagram": "ml_svm_margin"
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
    "explanationHtml": "소프트 마진 SVM은 <code>(1/2)||w||² + C Σ ξ_i</code>를 최소화해 마진 최대화와 오분류 허용의 균형을 맞춥니다.",
    "explainDiagram": "ml_svm_margin"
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
    "explanationHtml": "<code>C</code>는 마진 위반에 대한 벌점 가중치입니다.",
    "explainDiagram": "ml_svm_margin"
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
    "explanationHtml": "<strong>커널 트릭</strong> 덕분에 무한 차원(RBF 커널)에서도 효율적으로 비선형 결정경계를 구할 수 있습니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "RBF 커널은 데이터를 사실상 무한 차원으로 매핑해 매우 유연한 비선형 경계를 만듭니다.",
    "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "RBF 커널 SVM에서 하이퍼파라미터 <strong><code>γ</code>(감마)가 매우 클 때</strong> 결정경계의 변화는?",
    "choices": [
      "각 샘플의 영향 범위가 좁아져 결정경계가 복잡해지고 과적합 위험이 커진다.",
      "각 샘플의 영향 범위가 넓어져 결정경계가 직선에 가깝게 부드러워지고 과소적합된다.",
      "서포트 벡터 사이의 마진 폭이 넓어지면서 분류 경계의 분산이 크게 감소한다.",
      "고차원 특징 공간 매핑이 약화되어 선형 커널 SVM과 거의 동일한 경계를 만든다."
    ],
    "answer": 0,
    "okMsg": "γ 큼 = 좁은 영향 반경(뾰족한 섬 모양 경계, 과적합) / γ 작음 = 넓은 반경(부드러운 경계)!",
    "explanationHtml": "<code>γ</code>는 가우시안 종 모양의 폭을 조절하는 역분산 파라미터입니다.",
    "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "SVM의 마진 폭은 가중치 벡터 <code>w</code>의 크기 <code>||w||</code>와 어떤 관계가 있는가?",
    "choices": [
      "마진 폭은 2 / ||w||이므로 마진 최대화는 ||w||² 최소화와 같다.",
      "마진 폭은 ||w||에 정비례하므로 마진을 넓히려면 ||w||²를 최대화해야 한다.",
      "마진 폭은 편향 b의 절댓값에만 의존하며 가중치 벡터 w의 크기와는 무관하다.",
      "마진 폭은 커널 종류와 관계없이 정규화 조건에 의해 1로 고정되어 유지된다."
    ],
    "answer": 0,
    "okMsg": "마진 = 2 / ||w|| → 마진 최대화 ⇔ (1/2)||w||² 최소화 (이차계획법 볼록 최적화)!",
    "explanationHtml": "이 변환 덕분에 SVM은 전역 최솟값이 유일하게 존재하는 볼록 최적화 문제로 풀립니다.",
    "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "기본적으로 이진 분류기인 SVM을 다중 클래스(K개 클래스) 분류로 확장하는 두 가지 대표 전략은?",
    "choices": [
      "일대다(OvR)와 일대일(OvO) 전략",
      "배깅(Bagging)과 부스팅(Boosting) 앙상블 전략",
      "주성분분석(PCA)과 선형판별분석(LDA) 차원 축소",
      "사전 가지치기(Pre-pruning)와 사후 가지치기(Post-pruning)"
    ],
    "answer": 0,
    "okMsg": "OvR(K개 분류기) vs OvO(K(K-1)/2개 쌍별 분류기)!",
    "explanationHtml": "SVM은 이진 초평면 기반이므로 OvR 또는 OvO 전략으로 다중 클래스를 처리합니다.",
    "explainDiagram": "ml_svm_margin"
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
    "explanationHtml": "특징 단위가 다르면 큰 단위 축에 마진이 지배당해 최적 초평면이 크게 망가집니다.",
    "explainDiagram": "ml_svm_margin"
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
    "explanationHtml": "단층 퍼셉트론은 선형 결정경계만 만들 수 있어 비선형인 <strong>XOR</strong> 문제를 풀지 못했고, 이는 은닉층을 둔 다층 퍼셉트론(MLP)으로 해결되었습니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "다층 퍼셉트론(MLP)의 은닉층에서 <strong>비선형 활성화 함수</strong>를 반드시 사용해야 하는 이유는?",
    "choices": [
      "선형 함수만 여러 층 쌓아도 단층 선형 변환과 같아져 비선형 문제를 풀 수 없기 때문이다.",
      "비선형 활성화 함수를 쓰면 순전파 과정의 행렬 곱셈 연산을 생략해 속도를 높일 수 있기 때문이다.",
      "은닉층의 연속 실수 출력을 이산 클래스 번호(정수)로 직접 변환해 분류를 수행하기 위해서다.",
      "역전파 과정에서 가중치 기울기가 0에 수렴하도록 유도해 L2 정규화 효과를 얻기 위해서다."
    ],
    "answer": 0,
    "okMsg": "선형 × 선형 = 선형! 층을 쌓는 의미(비선형 표현력)를 얻으려면 비선형 활성화 함수 필수!",
    "explanationHtml": "비선형 활성화 함수가 있어야 다층 신경망이 임의의 복잡한 비선형 결정경계를 근사할 수 있습니다.",
    "explainDiagram": "ml_mlp_act"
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
    "explanationHtml": "<strong>ReLU</strong>는 계산이 단순하고 양수 구간 포화가 없어 딥러닝 도약의 핵심 열쇠가 되었습니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "explanationHtml": "<code>f(x) = x (x&gt;0), αx (x≤0)</code>인 <strong>Leaky ReLU</strong>는 음수 영역에서도 기울기가 흐르도록 유지합니다.",
    "explainDiagram": "ml_mlp_act"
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
    "explanationHtml": "<strong>Tanh</strong>는 평균이 0에 가까워 지그재그 업데이트를 줄이지만 <code>|x|</code>가 크면 기울기가 0에 수렴합니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "source": "[중·응용] EP.04 응용",
    "stemHtml": "어느 군집화 결과에서 데이터 점 i의 같은 군집 내 다른 점들과의 평균 거리가 <code>a(i) = 2</code>, 가장 가까운 다른 군집 점들과의 평균 거리가 <code>b(i) = 8</code>일 때, 점 i의 <strong>실루엣 계수 s(i)</strong>는?",
    "choices": [
      "0.25",
      "0.80",
      "0.75",
      "0.60"
    ],
    "answer": 2,
    "okMsg": "s(i) = (b(i) - a(i)) / max(a(i), b(i)) = (8 - 2) / 8 = 6/8 = 0.75!",
    "explanationHtml": "실루엣 계수 공식 <code>s(i) = (b(i) - a(i)) / max(a(i), b(i))</code>에 대입하면 <code>(8 - 2) / max(2, 8) = 6 / 8 = 0.75</code>로 양호한 군집 분리도를 보입니다."
  },
  {
    "source": "[중·응용] EP.04 응용",
    "stemHtml": "1차원 직선 위의 점 <code>A(0), B(1), C(2), D(3.5), E(8)</code>에 대해 <code>ε = 1.5</code>, <code>minPts = 3</code>(자기 자신 포함)으로 DBSCAN을 실행할 때, 각 점의 분류로 올바른 것은?",
    "choices": [
      "핵심점: {B}, 경계점: {A, C}, 잡음점: {D, E}",
      "핵심점: {B, C, D}, 경계점: {A}, 잡음점: {E}",
      "핵심점: {A, B, C}, 경계점: {D}, 잡음점: {E}",
      "핵심점: {B, C}, 경계점: {A, D}, 잡음점: {E}"
    ],
    "answer": 3,
    "okMsg": "ε=1.5 이웃 수: A(2), B(3:핵심), C(3:핵심), D(2:C의 이웃→경계), E(1:잡음)!",
    "explanationHtml": "반경 1.5 내 이웃(자기 포함)은 <code>A:{A,B}(2)</code>, <code>B:{A,B,C}(3)</code>, <code>C:{B,C,D}(3)</code>, <code>D:{C,D}(2)</code>, <code>E:{E}(1)</code>입니다. 따라서 <strong>B, C</strong>가 핵심점, 핵심점 이웃인 <strong>A, D</strong>가 경계점, 고립된 <strong>E</strong>가 잡음점입니다."
  },
  {
    "source": "[상·심화] EP.04 심화",
    "stemHtml": "K-Means 알고리즘의 수렴성과 최적해(SSE 최소화)에 대한 수학적 설명으로 옳은 것은?",
    "choices": [
      "SSE 목적함수가 볼록(Convex)하므로 어떤 초기 중심점을 쓰더라도 전역 최솟값(Global Minimum)에 수렴한다.",
      "K-Means++ 초기화를 적용하면 비볼록성이 해소되어 수학적으로 100% 전역 최적해에 도달함이 보장된다.",
      "할당과 중심 갱신 단계가 번갈아 실행되면서 SSE가 진동해 유한 번 안에 수렴하지 못하는 경우가 일반적이다.",
      "각 단계에서 SSE가 단조 비증가해 유한 번에 수렴하지만, 비볼록 문제이므로 지역 최솟값에 머물 수 있다."
    ],
    "answer": 3,
    "okMsg": "K-Means는 유한 번 수렴은 보장하지만 비볼록 최적화라 지역 최솟값에 빠질 수 있음 → 여러 번 재시작(n_init)!",
    "explanationHtml": "각 단계가 SSE를 감소(또는 유지)시키고 가능한 분할 수가 유한하므로 K-Means는 반드시 수렴합니다. 그러나 목적함수가 비볼록이라 초기값에 따라 <strong>지역 최솟값</strong>에 수렴할 수 있어 K-Means++와 다중 재시작을 병행합니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "[상·심화] EP.04 심화",
    "stemHtml": "DBSCAN을 실제 데이터셋에 적용할 때 발생하는 대표적인 구조적 한계로 가장 적절한 것은?",
    "choices": [
      "데이터셋에 이상치(Noise) 샘플이 하나라도 포함되면 핵심점 판별이 실패해 알고리즘 실행이 중단된다.",
      "단일 ε과 minPts를 쓰므로 밀도가 다른 군집이나 고차원 공간에서는 파라미터 설정이 어렵다.",
      "군집의 개수 K를 사전에 정확히 지정하지 않으면 핵심점과 경계점을 구분할 수 없어 실행이 불가능하다.",
      "밀도 기반 연결 방식이므로 초승달이나 동심원 같은 비볼록 형태의 군집은 구형으로만 분할한다."
    ],
    "answer": 1,
    "okMsg": "DBSCAN의 아킬레스건 = 가변 밀도 군집(단일 ε 한계) + 고차원 거리 집중 현상!",
    "explanationHtml": "DBSCAN은 데이터 전체에 하나의 밀도 기준(<code>ε, minPts</code>)을 적용하므로 성긴 군집과 조밀한 군집이 섞여 있을 때 둘을 동시에 잘 분리하기 어렵습니다(이를 보완한 기법이 HDBSCAN/OPTICS)."
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "특징 선택(Feature Selection)의 세 가지 대표 방식인 <strong>필터(Filter)</strong>, <strong>래퍼(Wrapper)</strong>, <strong>임베디드(Embedded)</strong>에 대한 설명으로 옳은 것은?",
    "choices": [
      "임베디드 방식은 PCA처럼 기존 특징을 선형 결합해 새로운 저차원 특징 축을 생성하는 기법이다.",
      "래퍼 방식은 모델을 학습하지 않고 특징별 분산과 상관계수만 계산하므로 세 방식 중 가장 빠르다.",
      "필터 방식은 모델과 무관하게 상관계수·카이제곱·상호정보량 등 통계 지표로 특징을 빠르게 선별한다.",
      "필터 방식은 모든 특징 부분집합마다 모델을 반복 학습하므로 래퍼 방식보다 계산 비용이 훨씬 크다."
    ],
    "answer": 2,
    "okMsg": "필터=통계 지표 독립 평가(빠름), 래퍼=모델 성능 기반 탐색(느림), 임베디드=라쏘·트리 등 학습 중 선택!",
    "explanationHtml": "<strong>필터(Filter)</strong>는 모델 독립적 통계량으로 빠르게 선택하고, <strong>래퍼(Wrapper)</strong>는 특징 부분집합마다 모델을 반복 학습·평가하며, <strong>임베디드(Embedded)</strong>는 L1 라쏘나 결정트리처럼 모델 학습 과정 자체에 특징 선택이 내장되어 있습니다."
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "주성분분석(PCA)에서 중심화된 데이터의 공분산 행렬 <code>Σ</code>를 고유값 분해할 때, <strong>고유벡터(Eigenvector)</strong>와 <strong>고유값(Eigenvalue)</strong>이 각각 의미하는 것은?",
    "choices": [
      "고유벡터는 새로운 주성분 축의 방향, 고유값은 그 축으로 사영했을 때의 데이터 분산 크기를 의미한다.",
      "고유벡터는 평균 벡터, 고유값은 특징 간의 상관계수를 의미한다.",
      "고유벡터는 이상치의 위치, 고유값은 데이터 샘플 개수를 의미한다.",
      "고유벡터는 클래스 레이블, 고유값은 분류 정확도를 의미한다."
    ],
    "answer": 0,
    "okMsg": "공분산 행렬의 고유벡터 = 주성분 방향, 고유값 = 해당 주성분 축의 분산!",
    "explanationHtml": "PCA에서 가장 큰 고유값 <code>λ_1</code>에 대응하는 단위 고유벡터 <code>v_1</code>이 분산이 최대인 <strong>제1주성분(PC1)</strong> 방향이며, <code>λ_1</code> 자체가 PC1 축 위로 투영된 데이터의 분산입니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "PCA에서 유지할 주성분 개수 <code>k</code>를 결정할 때, 각 주성분의 분산 설명률을 내림차순으로 그려 꺾이는 지점을 보거나 누적 분산 설명률(예: 90~95%) 기준을 확인하는 도표는?",
    "choices": [
      "스크리 도표 (Scree Plot)",
      "덴드로그램 (Dendrogram)",
      "혼동행렬 (Confusion Matrix)",
      "ROC 곡선 (ROC Curve)"
    ],
    "answer": 0,
    "okMsg": "주성분별 고유값(분산 설명률)을 순서대로 그린 도표 = 스크리 도표(Scree Plot)!",
    "explanationHtml": "<strong>스크리 도표(Scree Plot)</strong>는 주성분 번호에 따른 고유값(또는 분산 설명률)의 감소를 시각화해, 정보 손실을 최소화하면서도 차원을 줄일 적절한 <code>k</code>를 고르는 데 활용합니다."
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "PCA의 최적화 목적을 '투영된 저차원 데이터의 <strong>분산 최대화</strong>' 관점이 아닌 다른 동치 관점으로 표현할 때 올바른 것은?",
    "choices": [
      "서로 다른 클래스 간 평균 거리를 최대화하고 클래스 내 분산을 최소화하는 판별 축 방향 탐색",
      "입력 특징들 사이의 모든 공분산과 고유값을 0으로 축소해 데이터 중복성을 완전히 제거하는 변환",
      "저차원 공간에 투영된 인접 데이터 점들 사이의 맨해튼 거리(L1 거리) 합을 최대화하는 선형 매핑",
      "원본 데이터와 저차원 투영 후 복원 데이터 간 평균 제곱 재구성 오차 최소화"
    ],
    "answer": 3,
    "okMsg": "피타고라스 정리로 (총분산 = 투영 분산 + 재구성 오차) → 투영 분산 최대화 ⇔ 재구성 오차 최소화!",
    "explanationHtml": "중심화된 데이터의 총 분산은 일정하므로, 직교 투영된 좌표의 <strong>분산을 최대화</strong>하는 것은 투영 시 버려지는 수직 성분의 제곱합인 <strong>재구성 오차를 최소화</strong>하는 것과 수학적으로 완전히 동치입니다."
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "고차원 데이터 시각화에 널리 쓰이는 <strong>t-SNE</strong>를 해석하고 활용할 때 주의해야 할 사항으로 옳은 것은?",
    "choices": [
      "t-SNE 2차원 그래프에서 멀리 떨어진 두 군집 사이의 거리는 원래 고차원 공간의 전역 거리를 정확히 반영한다.",
      "t-SNE는 공분산 행렬의 고유값 분해에 기반한 선형 변환이므로 주성분분석(PCA)과 동일한 투영 결과를 출력한다.",
      "t-SNE는 클래스 간 분리도를 최대화하는 지도학습 기법이므로 입력 데이터와 함께 클래스 레이블을 반드시 제공해야 한다.",
      "국소 이웃 보존에 특화되어 전역 거리나 군집 크기가 왜곡될 수 있고, 새 데이터 변환 행렬이 없어 주로 시각화에 쓴다."
    ],
    "answer": 3,
    "okMsg": "t-SNE는 비지도 국소 시각화 특화! 군집 크기·전역 거리를 과신하지 말고 탐색적 시각화에 활용!",
    "explanationHtml": "t-SNE는 가까운 이웃 확률 분포(KL 발산)를 맞추는 데 집중하므로 <strong>전역적 군집 간 거리나 밀도(크기)</strong>는 왜곡될 수 있고, out-of-sample 변환 행렬이 없어 분류기 전처리보다는 시각화에 주로 사용합니다."
  },
  {
    "source": "[중·응용] EP.05 응용",
    "stemHtml": "4차원 데이터의 공분산 행렬을 고유값 분해한 결과 고유값이 <code>λ_1 = 5.0, λ_2 = 3.0, λ_3 = 1.5, λ_4 = 0.5</code>로 나왔다. <strong>제1주성분(PC1)의 분산 설명률</strong>과 <strong>누적 분산 설명률 80% 이상</strong>을 달성하기 위한 최소 주성분 개수는?",
    "choices": [
      "PC1 설명률 60%, 최소 1개",
      "PC1 설명률 50%, 최소 2개",
      "PC1 설명률 50%, 최소 3개",
      "PC1 설명률 40%, 최소 2개"
    ],
    "answer": 1,
    "okMsg": "총 분산 = 5+3+1.5+0.5 = 10 → PC1 = 5/10 = 50%, PC1+PC2 = 8/10 = 80% (최소 2개)!",
    "explanationHtml": "전체 분산 합은 <code>5.0 + 3.0 + 1.5 + 0.5 = 10.0</code>입니다. PC1은 <code>5.0/10.0 = 50%</code>, PC1+PC2는 <code>(5.0+3.0)/10.0 = 80%</code>이므로 80% 이상 기준을 만족하는 최소 주성분 수는 <strong>2개</strong>입니다."
  },
  {
    "source": "[중·응용] EP.05 응용",
    "stemHtml": "2차원 데이터 3개 <code>(1, 2), (3, 4), (5, 6)</code>에 대해 각 특징을 평균 중심으로 정렬(Centering)한 뒤 구한 <strong>표본 공분산 Cov(X, Y)</strong>(분모 <code>n - 1</code> 기준) 값은?",
    "choices": [
      "0",
      "8",
      "4",
      "2"
    ],
    "answer": 2,
    "okMsg": "평균 (3,4) → 중심화 (-2,-2), (0,0), (2,2) → Cov(X,Y) = (4+0+4)/(3-1) = 4!",
    "explanationHtml": "평균은 <code>(3, 4)</code>이고 중심화 좌표는 <code>(-2,-2), (0,0), (2,2)</code>입니다. 표본 공분산은 <code>[(-2)(-2) + (0)(0) + (2)(2)] / (3 - 1) = 8 / 2 = 4</code>입니다."
  },
  {
    "source": "[중·응용] EP.05 응용",
    "stemHtml": "중심화된 2차원 데이터 점 <code>x = (4, 3)</code>을 단위 고유벡터가 <code>u_1 = (0.6, 0.8)</code>인 제1주성분 축에 직교 사영(투영)했을 때 얻어지는 1차원 주성분 좌표 <code>z_1</code>은?",
    "choices": [
      "5.0",
      "4.8",
      "4.2",
      "3.6"
    ],
    "answer": 1,
    "okMsg": "사영 좌표 z_1 = u_1^T x = 0.6×4 + 0.8×3 = 2.4 + 2.4 = 4.8!",
    "explanationHtml": "단위 고유벡터 <code>u_1</code> 위로의 직교 사영 좌표는 내적 <code>z_1 = u_1^T x = (0.6)(4) + (0.8)(3) = 2.4 + 2.4 = 4.8</code>입니다."
  },
  {
    "source": "[상·심화] EP.05 심화",
    "stemHtml": "실제 머신러닝 라이브러리(scikit-learn 등)가 중심화된 데이터 행렬 <code>X</code>에 대해 공분산 행렬 <code>X^T X / (n-1)</code>을 직접 구성하지 않고 <strong>특잇값 분해(SVD: <code>X = U Σ V^T</code>)</strong>로 PCA를 계산하는 이유와 대응 관계로 옳은 것은?",
    "choices": [
      "SVD는 데이터 중심화(평균 제거)를 생략하더라도 공분산 행렬의 고유벡터와 동일한 주성분을 바로 구해 준다.",
      "SVD는 비선형 커널 행렬을 직접 분해하므로 비선형 매니폴드를 펼치는 커널 PCA와 동일한 결과를 제공한다.",
      "왼쪽 특이벡터 U의 열들이 주성분 방향(고유벡터)을 나타내며, 공분산 행렬의 고유값은 특잇값 σ_i 자체와 같다.",
      "오른쪽 특이벡터 V의 열이 주성분, 고유값은 σ_i²/(n-1)이며 X^T X 제곱 시 정밀도 손실을 피한다."
    ],
    "answer": 3,
    "okMsg": "X = UΣV^T → X^T X = V Σ² V^T! V가 주성분 축, λ_i = σ_i²/(n-1)이며 조건수 제곱을 피해 수치 안정!",
    "explanationHtml": "<code>X^T X</code>를 명시적으로 곱하면 조건수(Condition Number)가 제곱되어 부동소수점 오차가 커집니다. <code>X = UΣV^T</code>를 직접 분해하면 <code>V</code>가 주성분 방향, <code>σ_i²/(n-1)</code>이 고유값이 되어 훨씬 정확하고 효율적입니다."
  },
  {
    "source": "[상·심화] EP.05 심화",
    "stemHtml": "3차원 공간에 말려 있는 <strong>스위스 롤(Swiss Roll)</strong>이나 2차원 <strong>동심원</strong> 데이터에 표준 PCA를 적용했을 때 구조가 제대로 펼쳐지지 않는 근본 원인과 적절한 대안은?",
    "choices": [
      "PCA는 전역 분산만 고려하는 선형 직교 사영이므로 비선형 매니폴드를 펼치지 못하며, 커널 PCA(Kernel PCA)나 Isomap·t-SNE 같은 비선형 기법이 필요하다.",
      "표준 PCA에 특징 스케일링만 추가하면 어떤 비선형 매니폴드도 선형으로 펼쳐진다.",
      "PCA는 지도학습이라 레이블이 없으면 작동하지 않으므로 K-Means로 대체해야 한다.",
      "PCA는 고유값을 작은 순서대로 선택하므로 순서를 뒤집으면 스위스 롤이 펼쳐진다."
    ],
    "answer": 0,
    "okMsg": "PCA는 선형 투영의 한계 → 비선형 구조는 Kernel PCA, Isomap, t-SNE, UMAP 등으로 해결!",
    "explanationHtml": "표준 PCA는 입력 공간의 선형 결합(평면 사영)만 가능하므로 곡면(매니폴드) 위에 놓인 데이터를 펼치면 서로 다른 층이 겹쳐 버립니다. 커널 트릭을 결합한 <strong>Kernel PCA</strong>나 매니폴드 학습 기법이 대안입니다."
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "대표적인 결정 트리 알고리즘인 <strong>ID3</strong>, <strong>C4.5</strong>, <strong>CART(분류)</strong>가 노드 분할 기준으로 사용하는 지표가 순서대로 올바르게 짝지어진 것은?",
    "choices": [
      "ID3: 엔트로피 / C4.5: 실루엣 계수 / CART: 정보 이득률",
      "ID3: 정보 이득률 / C4.5: 정보 이득 / CART: 유클리드 거리",
      "ID3: 정보 이득(Information Gain) / C4.5: 정보 이득률(Gain Ratio) / CART: 지니 불순도(Gini)",
      "ID3: 지니 불순도 / C4.5: MSE / CART: 정보 이득"
    ],
    "answer": 2,
    "okMsg": "ID3 = 정보 이득, C4.5 = 정보 이득률, CART = 지니 불순도(이진 분할) / 회귀는 MSE!",
    "explanationHtml": "<strong>ID3</strong>는 엔트로피 기반 정보 이득, <strong>C4.5</strong>는 다치 속성 편향을 보정한 정보 이득률, <strong>CART</strong>는 분류에 지니 불순도(회귀에는 MSE)를 사용해 항상 이진 분할 트리를 생성합니다."
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "결정 트리의 과적합을 막는 <strong>사전 가지치기(Pre-pruning)</strong>와 <strong>사후 가지치기(Post-pruning)</strong>의 차이를 바르게 설명한 것은?",
    "choices": [
      "사후 가지치기는 검증 데이터에 대한 과적합을 오히려 악화시키므로 실무의 결정 트리 모델에서는 사용하지 않는다.",
      "사전 가지치기와 사후 가지치기 모두 리프 노드의 불순도를 0으로 낮춰 훈련 정확도를 100%로 높이는 기법이다.",
      "사전 가지치기는 트리 성장을 조기 중단하고, 사후 가지치기는 끝까지 키운 뒤 불필요한 가지를 잘라낸다.",
      "사전 가지치기는 트리를 끝까지 키운 뒤 가지를 제거하고, 사후 가지치기는 학습 전 이상치 샘플을 먼저 삭제한다."
    ],
    "answer": 2,
    "okMsg": "사전 가지치기 = 조기 중단(빠르지만 수평선 효과 위험), 사후 가지치기 = 완전 성장 후 가지 제거!",
    "explanationHtml": "<strong>사전 가지치기</strong>는 계산이 빠르지만 당장 이득이 작아 보이는 분할 뒤에 숨은 좋은 조합을 놓칠 수 있고, <strong>사후 가지치기</strong>는 비용이 더 들지만 전체 구조를 본 뒤 일반화에 불리한 가지를 정리합니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "배깅(Bagging)이나 랜덤 포레스트에서 복원 추출(Bootstrap)을 수행할 때, 개별 트리 학습에 한 번도 선택되지 않은 약 <strong>36.8%</strong>의 샘플을 활용해 별도 검증셋 없이 일반화 성능을 추정하는 기법은?",
    "choices": [
      "드롭아웃(Dropout) 평가",
      "엘보우(Elbow) 평가",
      "OOB (Out-of-Bag) 평가",
      "LOOCV 평가"
    ],
    "answer": 2,
    "okMsg": "(1 - 1/N)^N → e^-1 ≈ 36.8%가 미추출! 이 Out-of-Bag(OOB) 샘플로 공짜 검증!",
    "explanationHtml": "크기 N인 데이터에서 N번 복원 추출하면 특정 샘플이 한 번도 뽑히지 않을 확률이 <code>(1 - 1/N)^N ≈ 1/e ≈ 36.8%</code>입니다. 이 미추출 샘플을 <strong>OOB(Out-of-Bag)</strong> 데이터라 하며 내장 교차검증처럼 활용할 수 있습니다."
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "서로 다른 종류의 기반 모델(예: KNN, SVM, 랜덤 포레스트)의 예측 결과를 새로운 입력 특징으로 삼아, 별도의 <strong>메타 모델(Meta Learner)</strong>이 최종 예측을 학습하는 앙상블 기법은?",
    "choices": [
      "에이다부스트 (AdaBoost)",
      "스태킹 (Stacking)",
      "가지치기 (Pruning)",
      "배깅 (Bagging)"
    ],
    "answer": 1,
    "okMsg": "단순 투표 대신 기반 모델들의 예측을 입력으로 받아 메타 모델이 최종 학습 = 스태킹(Stacking)!",
    "explanationHtml": "<strong>스태킹(Stacking / Stacked Generalization)</strong>은 이질적인 여러 기반 학습기의 출력을 모아 메타 모델이 최적의 결합 가중치나 비선형 조합을 학습하는 계층적 앙상블입니다."
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "<strong>XGBoost</strong>가 전통적인 그래디언트 부스팅(GBM) 대비 예측 성능과 과적합 억제, 연산 속도 면에서 크게 개선된 핵심 요인으로 옳은 것은?",
    "choices": [
      "손실함수의 2차 테일러 근사(1차 기울기·2차 헤시안)와 리프 가중치 정규화를 목적함수에 직접 포함한다.",
      "모든 결정 트리를 순차적 잔차 학습 대신 완전히 독립적으로 병렬 학습해 배깅과 동일한 방식으로 분산을 줄인다.",
      "약한 학습기로 결정 트리 대신 다층 퍼셉트론을 사용해 연속형 변수에 대한 비선형 근사 능력을 높인다.",
      "목적함수에서 L1·L2 정규화 항을 모두 제거해 각 부스팅 단계의 훈련 오차가 0에 가깝도록 최적화한다."
    ],
    "answer": 0,
    "okMsg": "XGBoost = 2차 도함수(헤시안) 활용 + L1/L2 리프 정규화 + 결측치 자동 분기 처리!",
    "explanationHtml": "<strong>XGBoost</strong>는 1차 기울기뿐 아니라 2차 도함수(헤시안) 정보를 함께 사용해 분할 이득을 정밀하게 계산하고, 리프 수와 리프 가중치에 대한 정규화 페널티를 목적함수에 명시적으로 추가해 과적합을 효과적으로 억제합니다."
  },
  {
    "source": "[중·응용] EP.06 응용",
    "stemHtml": "양성 5개, 음성 5개(총 10개)가 있는 부모 노드를 어떤 조건으로 분할했더니 왼쪽 자식 노드 <code>(양성 4, 음성 1)</code>, 오른쪽 자식 노드 <code>(양성 1, 음성 4)</code>로 나뉘었다. 이 분할에 의한 <strong>지니 불순도 감소량(Gini Gain)</strong>은?",
    "choices": [
      "0.12",
      "0.18",
      "0.50",
      "0.32"
    ],
    "answer": 1,
    "okMsg": "부모 Gini=0.50, 양쪽 자식 Gini=1-0.64-0.04=0.32 → 감소량 = 0.50 - 0.32 = 0.18!",
    "explanationHtml": "부모 지니 불순도는 <code>1 - 0.5² - 0.5² = 0.50</code>입니다. 왼쪽·오른쪽 자식 모두 비율이 (0.8, 0.2)이므로 지니 불순도는 <code>1 - 0.8² - 0.2² = 0.32</code>이며, 가중 평균도 <code>0.32</code>입니다. 따라서 감소량은 <code>0.50 - 0.32 = 0.18</code>입니다."
  },
  {
    "source": "[중·응용] EP.06 응용",
    "stemHtml": "양성 4개, 음성 4개(총 8개)가 있는 부모 노드를 어느 범주형 속성으로 분할했더니 3개 자식 노드 <code>(양성 2, 음성 0)</code>, <code>(양성 0, 음성 2)</code>, <code>(양성 2, 음성 2)</code>가 생성되었다. 이 분할의 <strong>정보 이득(Information Gain)</strong>은?",
    "choices": [
      "0.50",
      "0.75",
      "1.00",
      "0.25"
    ],
    "answer": 0,
    "okMsg": "부모 H=1.0, 자식 가중 엔트로피 = (2/8)·0 + (2/8)·0 + (4/8)·1.0 = 0.50 → IG = 1.0 - 0.5 = 0.50!",
    "explanationHtml": "부모 엔트로피는 <code>H(0.5, 0.5) = 1.0</code>입니다. 첫 두 자식은 순수 노드라 엔트로피가 <code>0</code>이고, 셋째 자식(4개)은 <code>1.0</code>이므로 분할 후 가중 엔트로피는 <code>(4/8)×1.0 = 0.50</code>, 정보 이득은 <code>1.0 - 0.50 = 0.50</code>입니다."
  },
  {
    "source": "[중·응용] EP.06 응용",
    "stemHtml": "AdaBoost 알고리즘에서 t번째 약한 분류기의 가중 오차율이 <code>ε_t = 0.2</code>일 때, 최종 투표에서 이 분류기에 부여되는 모델 가중치 <code>α_t = (1/2) ln((1 - ε_t) / ε_t)</code>의 값은?",
    "choices": [
      "0",
      "(1/2) ln 2",
      "ln 4 (≈ 1.386)",
      "ln 2 (≈ 0.693)"
    ],
    "answer": 3,
    "okMsg": "α_t = (1/2) ln(0.8 / 0.2) = (1/2) ln 4 = ln 2 ≈ 0.693!",
    "explanationHtml": "<code>(1 - 0.2) / 0.2 = 4</code>이므로 <code>α_t = (1/2) ln 4 = (1/2)(2 ln 2) = ln 2 ≈ 0.693</code>입니다. 오차율 <code>ε_t</code>가 작을수록 더 큰 발언권 <code>α_t</code>를 얻습니다."
  },
  {
    "source": "[상·심화] EP.06 심화",
    "stemHtml": "ID3의 <strong>정보 이득(Information Gain)</strong>이 가진 구조적 편향과 이를 C4.5의 <strong>정보 이득률(Gain Ratio)</strong>이 보정하는 원리로 올바른 것은?",
    "choices": [
      "정보 이득은 연속형 변수의 분할 기준만 계산할 수 있어, C4.5는 범주형 변수를 지원하기 위해 지니 계수를 도입했다.",
      "정보 이득은 이진 속성에 지나치게 편향되어 있으므로, C4.5는 분할 정보량(SplitInfo)을 곱해 다치 속성을 우대한다.",
      "정보 이득은 자식 노드의 엔트로피가 부모보다 커져 음수가 자주 발생하므로, C4.5는 절댓값을 취해 점수를 보정한다.",
      "정보 이득은 고유값이 많은 속성(ID 등)을 과대평가하므로, C4.5는 분할 정보량으로 나누어 보정한다."
    ],
    "answer": 3,
    "okMsg": "ID3는 고유값이 많은 ID형 속성에 편향 → C4.5는 Gain / SplitInfo로 다분할 페널티 적용!",
    "explanationHtml": "고객 ID처럼 샘플마다 고유값이 다른 속성으로 분할하면 모든 자식이 샘플 1개짜리 순수 노드가 되어 정보 이득이 최대가 되지만 일반화가 완전히 망가집니다. <strong>C4.5</strong>는 분모에 <code>SplitInfo</code>를 두어 과도한 분기를 억제합니다."
  },
  {
    "source": "[상·심화] EP.06 심화",
    "stemHtml": "동일한 분산 <code>σ²</code>을 갖고 쌍별 상관계수가 <code>ρ</code>인 <code>B</code>개 결정 트리 평균의 분산은 <code>ρσ² + ((1 - ρ) / B) σ²</code>로 표현된다. 이 식이 <strong>랜덤 포레스트</strong> 설계에 주는 핵심 통찰은?",
    "choices": [
      "트리 개수 B만 늘리면 첫째 항 ρσ²도 0으로 사라지므로 특징 무작위 선택은 불필요하다.",
      "B를 아무리 늘려도 첫째 항 ρσ²는 남으므로, 노드 분할 시 특징 부분집합을 무작위로 선택해 트리 간 상관계수 ρ 자체를 낮추는 것이 분산 감소의 핵심이다.",
      "랜덤 포레스트는 편향을 0으로 만들기 위해 ρ를 최대화한다.",
      "트리 간 상관계수 ρ를 1에 가깝게 높일수록 앙상블 분산이 0에 수렴한다."
    ],
    "answer": 1,
    "okMsg": "B→∞여도 남는 분산 하한 = ρσ²! 열(특징) 무작위화로 트리 간 상관 ρ를 낮추는 것이 랜덤 포레스트의 핵심!",
    "explanationHtml": "단순 배깅에서는 강한 특징 몇 개가 모든 트리의 상단 분할을 독점해 트리들이 서로 비슷해집니다(<code>ρ</code> 증가). 랜덤 포레스트는 분할 후보 특징을 무작위 제한해 <code>ρ</code>를 크게 낮춤으로써 앙상블 분산을 획기적으로 줄입니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "<strong>하드 마진(Hard Margin) SVM</strong>이 실무 데이터에서 잘 사용되지 못하고 소프트 마진 SVM으로 대체되는 주된 이유는?",
    "choices": [
      "하드 마진 SVM은 연속형 타깃을 예측하는 회귀 문제에만 적용할 수 있어 분류 문제에서는 사용할 수 없기 때문이다.",
      "하드 마진 SVM은 고차원 비선형 커널을 필수적으로 사용해야 하므로 대규모 데이터에서 계산이 불가능하기 때문이다.",
      "데이터가 완벽히 선형 분리되어야 해가 존재하고, 단 하나의 이상치에도 마진이 급격히 좁아지거나 해가 없기 때문이다.",
      "하드 마진 SVM은 서포트 벡터 대신 전체 훈련 샘플을 모두 결정경계 계산에 포함해 과소적합이 심하기 때문이다."
    ],
    "answer": 2,
    "okMsg": "하드 마진 = 오분류·마진 침범 절대 불허 → 선형 분리 불가 시 해 없음 & 이상치에 극도로 취약!",
    "explanationHtml": "현실 데이터에는 잡음과 겹침이 흔합니다. <strong>하드 마진 SVM</strong>은 모든 훈련 점이 마진 바깥에 완벽히 분리되어야 한다는 제약 때문에 이상치 하나에도 치명적으로 흔들리거나 실행 불가능(Infeasible)해집니다.",
    "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "소프트 마진 SVM에서 각 샘플 i의 마진 위반 정도를 나타내는 <strong>슬랙 변수 <code>ξ_i</code></strong>의 값에 따른 기하학적 위치 해석으로 옳은 것은?",
    "choices": [
      "ξ_i = 0: 마진 경계 밖 정상 분류 / 0 < ξ_i < 1: 마진 내부 정상 분류 / ξ_i > 1: 오분류",
      "ξ_i는 모든 훈련 샘플에 대해 오분류 벌점 하이퍼파라미터 C와 동일한 상수 값으로 고정된다.",
      "ξ_i = 0: 결정경계를 넘어 오분류됨 / 0 < ξ_i < 1: 마진 경계 위 / ξ_i > 1: 마진 바깥 안전 분류",
      "ξ_i < 0: 마진 경계 위의 서포트 벡터 / ξ_i = 0: 이상치 샘플 / ξ_i > 0: 결정경계와 무관한 샘플"
    ],
    "answer": 0,
    "okMsg": "ξ_i = 0 (안전), 0 < ξ_i < 1 (마진 안쪽 정상), ξ_i > 1 (결정경계 넘어 오분류)!",
    "explanationHtml": "제약식 <code>y_i(w^T x_i + b) ≥ 1 - ξ_i (ξ_i ≥ 0)</code>에서 <code>ξ_i = 0</code>이면 마진 이상 안전 영역, <code>0 &lt; ξ_i &lt; 1</code>이면 마진 안쪽이지만 부호는 맞음, <code>ξ_i &gt; 1</code>이면 부호가 뒤집혀 <strong>오분류</strong>된 상태입니다."
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "소프트 마진 SVM의 목적함수에 대응하는 <strong>힌지 손실(Hinge Loss)</strong> <code>max(0, 1 - y_i(w^T x_i + b))</code>의 핵심 특성은?",
    "choices": [
      "출력 로짓을 0~1 확률로 변환해 평가하는 이진 교차 엔트로피(로그 손실)와 수학적으로 완전히 동일한 식이다.",
      "마진 바깥 정상 샘플(y_i f(x_i) ≥ 1)은 손실과 기울기가 0이라 경계에 영향을 주지 않는다.",
      "결정경계를 넘어 오분류된 이상치 샘플에는 0의 손실을 부여해 학습 과정에서 자동으로 제외하는 역할을 한다.",
      "마진 바깥의 모든 훈련 샘플에도 작은 양수의 손실을 계속 부과해 전체 데이터 평균에 맞춰 경계를 이동시킨다."
    ],
    "answer": 1,
    "okMsg": "힌지 손실은 마진 바깥 안전 샘플(y·f(x) ≥ 1)에서 0! 오직 서포트 벡터와 위반 샘플만 경계 결정!",
    "explanationHtml": "<strong>힌지 손실</strong>은 <code>y_i f(x_i) ≥ 1</code>이면 손실이 0이므로, 경계에서 멀리 떨어진 대다수 샘플은 무시하고 경계 부근의 <strong>서포트 벡터</strong>와 마진 위반 점들만 집중적으로 반영합니다."
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "이진 분류 모델의 임계값 변화에 따른 전반적 판별 성능을 평가하는 <strong>ROC 곡선</strong>과 <strong>AUC</strong>에 대한 설명으로 옳은 것은?",
    "choices": [
      "AUC가 0에 가까울수록 가장 우수한 분류기다.",
      "가로축은 위양성률(FPR), 세로축은 진양성률(TPR/재현율)이며 AUC = 0.5는 무작위 추측, AUC = 1.0은 완벽한 분류기다.",
      "가로축은 정밀도(Precision), 세로축은 정확도(Accuracy)이며 AUC = 0.5가 완벽한 분류기다.",
      "ROC 곡선은 단일 임계값(0.5)에서의 성능만 한 점으로 표시한다."
    ],
    "answer": 1,
    "okMsg": "ROC = X축 FPR vs Y축 TPR(Recall)! AUC=1.0 완벽, 0.5 무작위 추측!",
    "explanationHtml": "<strong>ROC 곡선</strong>은 임계값을 1에서 0으로 낮추며 변하는 <code>(FPR, TPR)</code> 궤적을 그린 것이며, 곡선 아래 면적인 <strong>AUC</strong>가 1에 가까울수록 양성 샘플에 음성보다 높은 점수를 부여하는 판별력이 뛰어납니다."
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "SVM의 <strong>다항식 커널(Polynomial Kernel)</strong> <code>K(x, z) = (γ x^T z + r)^d</code>에서 차수 하이퍼파라미터 <code>d</code>를 크게 늘릴 때 나타나는 변화는?",
    "choices": [
      "고차원 특징 조합을 반영해 결정경계가 복잡해지지만 과적합 위험과 계산 민감도가 커진다.",
      "다항식 차수가 높아질수록 정규화 효과가 강해져 결정경계가 직선에 가깝게 단순화된다.",
      "고차원 내적이 자동으로 크기를 보정하므로 특징 스케일링(표준화)의 필요성이 사라진다.",
      "차수 d가 커질수록 마진이 넓어지면서 결정경계를 지지하는 서포트 벡터의 개수가 0으로 수렴한다."
    ],
    "answer": 0,
    "okMsg": "다항식 커널 차수 d↑ → 고차 비선형 경계(표현력↑), 지나치면 과적합!",
    "explanationHtml": "<code>d = 1</code>이면 선형 커널과 같고, <code>d</code>가 커질수록 입력 특징들의 고차 항과 상호작용을 암묵적으로 포함해 비선형 결정경계가 복잡해집니다."
  },
  {
    "source": "[중·응용] EP.07 응용",
    "stemHtml": "2차원 선형 SVM이 학습한 최적 초평면이 <code>3x_1 + 4x_2 - 10 = 0</code>일 때, 이 SVM의 <strong>최대 마진 폭(2 / ||w||)</strong>과 새로운 점 <code>x = (2, 2)</code>의 예측 클래스 부호는?",
    "choices": [
      "마진 폭 5.0, 양성(+1)",
      "마진 폭 0.4, 음성(-1)",
      "마진 폭 0.2, 양성(+1)",
      "마진 폭 0.4, 양성(+1)"
    ],
    "answer": 3,
    "okMsg": "||w|| = √(3²+4²) = 5 → 마진 폭 = 2/5 = 0.4! 점 (2,2): 3(2)+4(2)-10 = +4 > 0 → 양성(+1)!",
    "explanationHtml": "가중치 벡터 <code>w = (3, 4)</code>의 크기는 <code>||w|| = √(9+16) = 5</code>이므로 마진 폭은 <code>2/5 = 0.4</code>입니다. 점 <code>(2, 2)</code>를 대입하면 <code>3(2)+4(2)-10 = +4 &gt; 0</code>이므로 양성(+1)으로 분류됩니다."
  },
  {
    "source": "[중·응용] EP.07 응용",
    "stemHtml": "두 2차원 벡터 <code>x = (1, 2)</code>, <code>z = (3, 1)</code>에 대해 동차 2차 다항식 커널 <code>K(x, z) = (x^T z)²</code>의 값은? (고차원 매핑 <code>φ(x) = (x_1², √2 x_1 x_2, x_2²)</code>의 내적과 동일)",
    "choices": [
      "5",
      "25",
      "36",
      "13"
    ],
    "answer": 1,
    "okMsg": "x^T z = 1×3 + 2×1 = 5 → K(x, z) = 5² = 25! 고차원 φ(x)·φ(z) = 9 + 12 + 4 = 25와 정확히 일치!",
    "explanationHtml": "내적 <code>x^T z = (1)(3) + (2)(1) = 5</code>이므로 커널 값은 <code>5² = 25</code>입니다. 실제로 3차원 매핑 <code>φ(x)=(1, 2√2, 4)</code>와 <code>φ(z)=(9, 3√2, 1)</code>의 내적도 <code>9 + 12 + 4 = 25</code>로 동일합니다."
  },
  {
    "source": "[중·응용] EP.07 응용",
    "stemHtml": "클래스가 총 <strong>K = 5</strong>개인 다중 분류 문제에 이진 SVM을 확장 적용할 때, <strong>일대다(OvR/OvA)</strong> 전략과 <strong>일대일(OvO)</strong> 전략이 각각 학습해야 하는 이진 분류기의 총 개수는?",
    "choices": [
      "OvR: 5개, OvO: 10개",
      "OvR: 10개, OvO: 5개",
      "OvR: 5개, OvO: 20개",
      "OvR: 4개, OvO: 25개"
    ],
    "answer": 0,
    "okMsg": "OvR = K = 5개, OvO = K(K-1)/2 = 5×4/2 = 10개!",
    "explanationHtml": "<strong>OvR(One-vs-Rest)</strong>은 각 클래스당 1개씩 총 <code>K = 5</code>개, <strong>OvO(One-vs-One)</strong>은 모든 클래스 쌍마다 1개씩 총 <code>K(K-1)/2 = 10</code>개의 이진 SVM을 학습합니다."
  },
  {
    "source": "[상·심화] EP.07 심화",
    "stemHtml": "SVM의 <strong>쌍대 문제(Dual Problem)</strong>에서 최적 가중치가 <code>w = Σ α_i y_i x_i</code>로 표현될 때, 라그랑주 승수 <code>α_i</code>의 희소성(Sparsity)에 대한 설명으로 옳은 것은?",
    "choices": [
      "서포트 벡터만 α_i = 0이고 나머지 모든 점이 α_i > 0이다.",
      "모든 훈련 샘플에 대해 α_i > 0이므로 예측 시 전체 훈련 데이터를 모두 내적해야 한다.",
      "쌍대 문제에서는 커널 트릭을 적용할 수 없다.",
      "KKT 상보성 조건에 따라 서포트 벡터가 아닌 마진 바깥 안전 샘플은 α_i = 0이 되므로, 예측 시 α_i > 0인 서포트 벡터들과의 커널 계산만 필요하다."
    ],
    "answer": 3,
    "okMsg": "서포트 벡터만 α_i > 0, 나머지 안전 샘플은 α_i = 0 → 희소 해(Sparse Solution) + 커널 트릭 가능!",
    "explanationHtml": "쌍대 정식화의 결정함수 <code>f(x) = Σ α_i y_i K(x_i, x) + b</code>에서 마진 바깥 안전 샘플은 KKT 조건에 의해 <code>α_i = 0</code>이므로 오직 <strong>서포트 벡터</strong>만 합산에 참여합니다.",
    "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "[상·심화] EP.07 심화",
    "stemHtml": "양성 비율이 0.5% 미만인 극심한 불균형 데이터셋(예: 사기 탐지)에서 <strong>ROC-AUC</strong>보다 <strong>PR-AUC(Precision-Recall AUC)</strong>가 모델의 결함을 더 민감하게 드러내는 이유는?",
    "choices": [
      "ROC-AUC는 다중 클래스 분류 전용 지표이므로 양성 비율이 낮은 이진 분류 문제에서는 정의되지 않기 때문이다.",
      "PR-AUC는 거짓 음성(FN)과 참 음성(TN)을 모두 제외하고 오직 참 양성(TP) 비율만으로 성능을 측정하기 때문이다.",
      "ROC의 FPR은 압도적인 TN 때문에 FP 증가에 둔감하지만, 정밀도는 TN을 쓰지 않아 FP 증가를 즉각 반영한다.",
      "PR-AUC는 클래스 불균형이 심할수록 기준선이 높아져 ROC-AUC보다 더 낙관적인 수치를 출력하기 때문이다."
    ],
    "answer": 2,
    "okMsg": "음성(TN)이 압도적일 때 FPR은 둔감하지만 Precision은 TN 없이 FP에 즉각 반응 → 불균형엔 PR-AUC!",
    "explanationHtml": "음성이 99,500개일 때 오탐(FP)이 100개에서 1,000개로 10배 폭증해도 <code>FPR</code>은 0.1%에서 1%로 미세하게 변해 ROC-AUC가 여전히 높게 유지됩니다. 반면 <strong>정밀도(Precision)</strong>는 급락하므로 PR-AUC가 실질적 성능을 훨씬 정직하게 보여 줍니다."
  },
  {
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "2입력 이진 논리 게이트 중 <strong>단층 퍼셉트론(Single-layer Perceptron)</strong> 하나만으로 완벽하게 구현할 수 있는 게이트들만 모은 것은?",
    "choices": [
      "OR, XOR, XNOR",
      "AND, OR, XOR",
      "AND, OR, NAND",
      "XOR, XNOR"
    ],
    "answer": 2,
    "okMsg": "AND·OR·NAND·NOR = 선형 분리 가능(단층 OK), XOR·XNOR = 선형 분리 불가(다층 MLP 필요)!",
    "explanationHtml": "2차원 평면에서 직선 하나로 0과 1을 가를 수 있는 <strong>AND, OR, NAND</strong>는 단층 퍼셉트론으로 구현 가능하지만, 대각선끼리 같은 출력을 갖는 <strong>XOR, XNOR</strong>은 은닉층이 있는 다층 퍼셉트론(MLP)이 필요합니다."
  },
  {
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "초기 퍼셉트론에 쓰이던 <strong>계단 함수(Step Function)</strong>를 현대 심층 신경망의 은닉층 활성화 함수로 사용하지 않는 결정적인 이유는?",
    "choices": [
      "계단 함수는 선형 변환에 해당하므로 여러 층을 쌓아도 단층 선형 모델과 동일해지기 때문이다.",
      "입력값이 커질수록 계단 함수의 출력이 음수 무한대로 발산해 수치 오버플로가 발생하기 때문이다.",
      "계단 함수는 지수 연산을 포함하는 시그모이드나 소프트맥스보다 계산 복잡도가 훨씬 높기 때문이다.",
      "x = 0에서 불연속이고 나머지 구간에서 미분이 0이라 역전파 학습이 불가능하기 때문이다."
    ],
    "answer": 3,
    "okMsg": "계단 함수는 거의 모든 곳에서 미분값 = 0 → 기울기가 전달되지 않아 경사하강법 불가!",
    "explanationHtml": "경사하강법은 손실함수의 기울기 정보를 따라 가중치를 조금씩 갱신해야 하는데, <strong>계단 함수</strong>는 임계점 외의 모든 곳에서 미분값이 0이므로 오차 기울기가 앞층으로 전혀 전달되지 않습니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[워크북·빈칸] 14강 보강",
    "stemHtml": "트랜스포머(Transformer)의 Scaled Dot-Product Attention <code>Attention(Q, K, V) = softmax(QK^T / √d_k)V</code>에 관한 설명에서 <code>(가)</code>, <code>(나)</code>, <code>(다)</code>에 들어갈 용어로 옳은 것은?<br><br>현재 토큰이 다른 토큰들과의 연관도를 질의하기 위해 사용하는 벡터는 <strong>(가)</strong>, 각 토큰이 어떤 정보를 담고 있는지 비교 대상(색인)이 되는 벡터는 <strong>(나)</strong>, 계산된 어텐션 가중치를 곱해 실제로 합산(추출)하는 정보 벡터는 <strong>(다)</strong>이다.",
    "choices": [
      "(가) Key(K), (나) Query(Q), (다) Value(V)",
      "(가) Value(V), (나) Key(K), (다) Query(Q)",
      "(가) Query(Q), (나) Key(K), (다) Value(V)",
      "(가) Query(Q), (나) Value(V), (다) Key(K)"
    ],
    "answer": 2,
    "okMsg": "질의 = Query(Q), 비교 색인 = Key(K), 가중합 대상 정보 = Value(V)!",
    "explanationHtml": "어텐션은 <strong>Query(Q)</strong>와 <strong>Key(K)</strong>의 내적으로 유사도(가중치)를 구하고, 이를 <code>√d_k</code>로 스케일링한 뒤 소프트맥스를 취해 <strong>Value(V)</strong>의 가중합으로 문맥 벡터를 생성합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[워크북·빈칸] 15강 보강",
    "stemHtml": "강화학습의 마르코프 결정 과정(MDP) <code>(S, A, P, R, γ)</code>에 관한 설명에서 <code>(가)</code>, <code>(나)</code>에 들어갈 용어로 옳은 것은?<br><br>미래에 받을 보상을 현재 가치로 얼마나 환산할지 결정하는 0과 1 사이의 계수 <code>γ</code>를 <strong>(가)</strong>이라 하며, 주어진 상태 <code>s</code>에서 어떤 행동 <code>a</code>를 선택할지 결정하는 에이전트의 행동 규칙 <code>π(a|s)</code>를 <strong>(나)</strong>이라 한다.",
    "choices": [
      "(가) 학습률(Learning Rate), (나) 전이확률(Transition Probability)",
      "(가) 할인율(Discount Factor), (나) 정책(Policy)",
      "(가) 정책(Policy), (나) 할인율(Discount Factor)",
      "(가) 가치함수(Value Function), (나) 보상함수(Reward Function)"
    ],
    "answer": 1,
    "okMsg": "γ = 할인율(Discount Factor), π(a|s) = 정책(Policy)!",
    "explanationHtml": "<strong>할인율 γ</strong>가 0에 가까우면 즉각적인 보상을 중시하고 1에 가까우면 장기적 보상을 중시합니다. 강화학습의 최종 목표는 기대 누적 보상을 최대화하는 최적 <strong>정책 π*</strong>를 찾는 것입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[워크북·계산] 1강 계산",
    "stemHtml": "이진 분류 모델의 테스트 결과 100개 샘플에 대한 혼동행렬(Confusion Matrix)이 다음과 같을 때, <strong>정확도(Accuracy)</strong>와 <strong>정밀도(Precision)</strong>를 순서대로 바르게 계산한 것은?<br>&lt;table style='border-collapse:collapse;margin:8px 0;font-size:0.92em;'&gt;&lt;tr&gt;&lt;th style='border:1px solid #888;padding:4px 8px;'&gt;구분&lt;/th&gt;&lt;th style='border:1px solid #888;padding:4px 8px;'&gt;예측 양성(P)&lt;/th&gt;&lt;th style='border:1px solid #888;padding:4px 8px;'&gt;예측 음성(N)&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;<strong>실제 양성(P)</strong>&lt;/td&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;TP = 40&lt;/td&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;FN = 20&lt;/td&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;<strong>실제 음성(N)</strong>&lt;/td&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;FP = 10&lt;/td&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;TN = 30&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;",
    "choices": [
      "정확도 = 0.70, 정밀도 = 0.67",
      "정확도 = 0.70, 정밀도 = 0.80",
      "정확도 = 0.80, 정밀도 = 0.70",
      "정확도 = 0.60, 정밀도 = 0.75"
    ],
    "answer": 1,
    "okMsg": "Accuracy = (40+30)/100 = 0.70, Precision = 40/(40+10) = 0.80!",
    "explanationHtml": "• <strong>정확도(Accuracy)</strong> = <code>(TP + TN) / N = (40 + 30) / 100 = 0.70</code><br>• <strong>정밀도(Precision)</strong> = <code>TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 0.80</code><br>• 참고로 재현율(Recall)은 <code>TP / (TP + FN) = 40 / 60 ≈ 0.67</code>입니다."
  },
  {
    "source": "[워크북·계산] 1강 계산",
    "stemHtml": "다음 혼동행렬에서 <strong>F1-Score</strong>, <strong>특이도(Specificity)</strong>, <strong>위양성률(FPR)</strong>을 순서대로 바르게 계산한 것은?<br>&lt;table style='border-collapse:collapse;margin:8px 0;font-size:0.92em;'&gt;&lt;tr&gt;&lt;th style='border:1px solid #888;padding:4px 8px;'&gt;구분&lt;/th&gt;&lt;th style='border:1px solid #888;padding:4px 8px;'&gt;예측 양성(P)&lt;/th&gt;&lt;th style='border:1px solid #888;padding:4px 8px;'&gt;예측 음성(N)&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;<strong>실제 양성(P)</strong>&lt;/td&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;TP = 18&lt;/td&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;FN = 42&lt;/td&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;<strong>실제 음성(N)</strong>&lt;/td&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;FP = 12&lt;/td&gt;&lt;td style='border:1px solid #888;padding:4px 8px;'&gt;TN = 28&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;",
    "choices": [
      "F1-Score = 0.45, 특이도 = 0.70, FPR = 0.30",
      "F1-Score = 0.40, 특이도 = 0.30, FPR = 0.70",
      "F1-Score = 0.45, 특이도 = 0.60, FPR = 0.40",
      "F1-Score = 0.40, 특이도 = 0.70, FPR = 0.30"
    ],
    "answer": 3,
    "okMsg": "Precision=0.6, Recall=0.3 → F1=2×0.6×0.3/0.9=0.40, 특이도=28/40=0.70, FPR=12/40=0.30!",
    "explanationHtml": "• 정밀도 <code>P = 18 / (18 + 12) = 0.60</code>, 재현율(TPR) <code>R = 18 / (18 + 42) = 0.30</code><br>• <strong>F1-Score</strong> = <code>2PR / (P + R) = (2 × 0.60 × 0.30) / (0.60 + 0.30) = 0.36 / 0.90 = 0.40</code><br>• <strong>특이도(Specificity)</strong> = <code>TN / (TN + FP) = 28 / 40 = 0.70</code><br>• <strong>위양성률(FPR)</strong> = <code>1 - 특이도 = FP / (TN + FP) = 12 / 40 = 0.30</code>"
  },
  {
    "source": "[워크북·계산] 2강 계산",
    "stemHtml": "공장 품질검사에서 전체 제품의 불량률(사전확률)이 <code>P(불량) = 0.25</code>, 정상률이 <code>P(정상) = 0.75</code>이다. 센서가 불량품에 경고를 울릴 확률은 <code>P(경고|불량) = 0.60</code>, 정상품에 오경고를 울릴 확률은 <code>P(경고|정상) = 0.20</code>일 때, 경고가 울린 제품이 실제로 불량품일 사후확률 <code>P(불량|경고)</code>는?",
    "choices": [
      "0.50 (50%)",
      "0.15 (15%)",
      "0.60 (60%)",
      "0.75 (75%)"
    ],
    "answer": 0,
    "okMsg": "P(불량|경고) = (0.60×0.25) / (0.60×0.25 + 0.20×0.75) = 0.15 / 0.30 = 0.50!",
    "explanationHtml": "베이즈 정리에 대입하면:<br>• 분자(불량이면서 경고): <code>0.60 × 0.25 = 0.15</code><br>• 분모 <code>P(경고)</code>: <code>0.60 × 0.25 + 0.20 × 0.75 = 0.15 + 0.15 = 0.30</code><br>• 따라서 <code>P(불량|경고) = 0.15 / 0.30 = 0.50</code>입니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "[워크북·계산] 2강 계산",
    "stemHtml": "나이브 베이즈 스팸 분류기에서 스팸 클래스 문서들에 등장한 전체 단어 토큰 수가 <code>N = 15</code>, 전체 어휘 사전의 고유 단어 수가 <code>V = 5</code>이다. 스팸 클래스에서 단어 '당첨'은 3회, 단어 '쿠폰'은 0회 등장했을 때, <strong>라플라스 스무딩(Laplace Smoothing, α=1)</strong>을 적용한 <code>P(당첨|Spam)</code>과 <code>P(쿠폰|Spam)</code>은?",
    "choices": [
      "P(당첨|Spam) = 0.20, P(쿠폰|Spam) = 0.00",
      "P(당첨|Spam) = 0.25, P(쿠폰|Spam) = 0.05",
      "P(당첨|Spam) = 0.20, P(쿠폰|Spam) = 0.05",
      "P(당첨|Spam) = 0.15, P(쿠폰|Spam) = 0.05"
    ],
    "answer": 2,
    "okMsg": "라플라스 스무딩 = (count + 1) / (N + V) → 4/20 = 0.20, 1/20 = 0.05!",
    "explanationHtml": "라플라스 스무딩 공식 <code>(count + 1) / (N + V)</code>를 적용하면 분모는 <code>15 + 5 = 20</code>이 됩니다.<br>• <code>P(당첨|Spam) = (3 + 1) / 20 = 4 / 20 = 0.20</code><br>• <code>P(쿠폰|Spam) = (0 + 1) / 20 = 1 / 20 = 0.05</code> (0 확률 문제 방지!)",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "[워크북·계산] 2강 계산",
    "stemHtml": "2차원 평면의 테스트 데이터 <code>Q(3, 4)</code>에 대해 다음 5개 훈련 데이터와의 <strong>유클리드 거리</strong>를 계산할 때, <code>K = 1</code>과 <code>K = 3</code>에서의 KNN 분류 예측 결과(다수결)로 옳은 것은?<br><br><code>A(3, 1): +</code>, &nbsp;<code>B(7, 4): -</code>, &nbsp;<code>C(3, 6): +</code>, &nbsp;<code>D(0, 0): -</code>, &nbsp;<code>E(4, 4): -</code>",
    "choices": [
      "K = 1일 때 (+), K = 3일 때 (-)",
      "K = 1일 때 (-), K = 3일 때 (-)",
      "K = 1일 때 (+), K = 3일 때 (+)",
      "K = 1일 때 (-), K = 3일 때 (+)"
    ],
    "answer": 3,
    "okMsg": "거리순 E(1,-) < C(2,+) < A(3,+) < B(4,-) < D(5,-) → K=1: (-), K=3: (+)!",
    "explanationHtml": "<code>Q(3, 4)</code>로부터 각 점까지의 유클리드 거리:<br>• <code>E(4,4)</code>: <code>√(1²+0²) = 1</code> (-)<br>• <code>C(3,6)</code>: <code>√(0²+2²) = 2</code> (+)<br>• <code>A(3,1)</code>: <code>√(0²+3²) = 3</code> (+)<br>• <code>B(7,4)</code>: <code>4</code> (-), <code>D(0,0)</code>: <code>√(3²+4²) = 5</code> (-)<br>따라서 <code>K=1</code>은 <code>{E(-)} → (-)</code>, <code>K=3</code>은 <code>{E(-), C(+), A(+)} → (+)</code>입니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "[워크북·계산] 2강 계산",
    "stemHtml": "테스트 점 <code>Q(2, 3)</code>에 대해 <strong>맨해튼 거리(L1 거리, <code>|x₁-x₂| + |y₁-y₂|</code>)</strong>를 사용하는 <code>K = 3</code> KNN 회귀 모델의 예측값(최근접 3개 이웃 타깃값의 단순 평균)은?<br><br><code>P₁(2, 4), y=10</code> &nbsp;|&nbsp; <code>P₂(4, 3), y=14</code> &nbsp;|&nbsp; <code>P₃(1, 1), y=12</code> &nbsp;|&nbsp; <code>P₄(5, 5), y=30</code>",
    "choices": [
      "12",
      "14",
      "16.5",
      "18"
    ],
    "answer": 0,
    "okMsg": "맨해튼 거리 P₁(1), P₂(2), P₃(3)이 최근접 3개 → (10 + 14 + 12) / 3 = 12!",
    "explanationHtml": "<code>Q(2, 3)</code>과의 맨해튼 거리:<br>• <code>P₁</code>: <code>|2-2| + |4-3| = 1</code> (y=10)<br>• <code>P₂</code>: <code>|4-2| + |3-3| = 2</code> (y=14)<br>• <code>P₃</code>: <code>|1-2| + |1-3| = 3</code> (y=12)<br>• <code>P₄</code>: <code>|5-2| + |5-3| = 5</code> (y=30)<br>가까운 3개 <code>{P₁, P₂, P₃}</code>의 평균 = <code>(10 + 14 + 12) / 3 = 12</code>입니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "신경망의 각 뉴런에 추가하는 <strong>편향(Bias, <code>b</code>)</strong>의 기하학적 역할은?",
    "choices": [
      "결정경계가 원점을 벗어나 평행 이동할 수 있게 해 표현력을 높인다.",
      "각 은닉층의 입력 벡터 평균을 0으로 맞춰 기울기 폭발을 방지한다.",
      "불필요한 입력 특징의 가중치 개수를 줄여 모델의 희소성을 확보한다.",
      "에폭이 진행됨에 따라 학습률을 자동으로 감쇠시켜 수렴을 안정화한다."
    ],
    "answer": 0,
    "okMsg": "가중치 w는 기울기(방향), 편향 b는 절편(평행 이동)!",
    "explanationHtml": "편향이 없으면 결정경계가 항상 원점 <code>(0,0)</code>을 지나야 하는 심각한 제약이 생깁니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "은닉층이 1개 이상이고 충분한 뉴런과 비선형 활성화 함수를 갖춘 다층 퍼셉트론은 어떤 연속 함수든 원하는 정밀도로 근사할 수 있다는 정리는?",
    "choices": [
      "보편 근사 정리 (Universal Approximation)",
      "표본 평균의 중심극한정리 (Central Limit Theorem)",
      "대기행렬 평균 체류 리틀의 법칙 (Little's Law)",
      "사후확률 갱신 베이즈 정리 (Bayes' Theorem)"
    ],
    "answer": 0,
    "okMsg": "충분한 은닉 뉴런이 있으면 어떤 연속 함수도 근사 가능 = 보편 근사 정리!",
    "explanationHtml": "MLP의 강력한 이론적 표현력을 뒷받침하는 핵심 정리입니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "신경망의 모든 가중치를 <strong>전부 0으로 동일하게 초기화</strong>했을 때 발생하는 치명적인 문제는?",
    "choices": [
      "같은 층의 모든 뉴런이 동일한 기울기로 갱신되는 대칭성 문제로 학습이 진행되지 않는다.",
      "초기 가중치 크기가 0이므로 기울기가 크게 증폭되어 학습 속도가 비약적으로 빨라진다.",
      "L2 정규화를 최대로 적용한 것과 같은 효과가 나타나 모델의 과적합이 완전히 방지된다.",
      "활성화 함수의 입력이 0에 고정되어 ReLU 은닉층이 자동으로 시그모이드 층처럼 동작한다."
    ],
    "answer": 0,
    "okMsg": "가중치 0 초기화 → 모든 뉴런이 복제인간처럼 똑같이 움직임 → 무작위 초기화(Xavier/He) 필수!",
    "explanationHtml": "대칭성을 깨뜨리기 위해 Xavier(Sigmoid/Tanh)나 He(ReLU) 같은 적절한 무작위 초기화를 사용합니다."
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "입력층 4개, 은닉층 5개, 출력층 3개로 구성된 완전연결 다층 퍼셉트론(편향 포함)의 총 학습 파라미터(가중치+편향) 개수는?",
    "choices": [
      "(4×5 + 5) + (5×3 + 3) = 43개",
      "4×5 + 5×3 = 35개",
      "4 + 5 + 3 = 12개",
      "4×5×3 = 60개"
    ],
    "answer": 0,
    "okMsg": "입력→은닉: 20+5=25개, 은닉→출력: 15+3=18개 → 총 43개!",
    "explanationHtml": "각 층 연결 가중치 <code>(이전×현재)</code>에 현재 층 편향 개수를 더해 총 43개입니다.",
    "explainDiagram": "ml_mlp_act"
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
    "explanationHtml": "<strong>오류 역전파</strong>는 미분의 연쇄법칙(Chain Rule)을 적용해 다층 신경망 학습을 가능하게 했습니다.",
    "explainDiagram": "ml_mlp_act"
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
    "explanationHtml": "출력층에서 계산한 국소 기울기를 뒤층으로 계속 곱해 전달하므로 중복 계산이 획기적으로 줄어듭니다.",
    "explainDiagram": "ml_backprop_opt"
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
    "explanationHtml": "<strong>기울기 소실</strong>은 ReLU 활성화 함수, He 초기화, 배치 정규화, ResNet 잔차 연결 등으로 해결합니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "경사하강법의 가중치 업데이트 공식 <code>w ← w - η · (∂L/∂w)</code>에서 <code>η</code>(학습률)를 <strong>지나치게 크게</strong> 설정했을 때 발생하는 현상은?",
    "choices": [
      "최솟값을 지나쳐 진동하거나 손실이 무한대로 발산한다.",
      "한 스텝의 이동량이 너무 작아져 수렴이 느려지지만 안정적으로 최솟값에 도달한다.",
      "역전파 과정에서 연쇄법칙에 의해 모든 가중치의 기울기가 자동으로 0으로 수렴한다.",
      "미니배치의 통계 분산이 줄어들어 배치 크기를 1로 설정한 SGD와 동일하게 동작한다."
    ],
    "answer": 0,
    "okMsg": "학습률 너무 큼 → 진동·발산 / 너무 작음 → 수렴 극심하게 느림·지역 최솟값 정체!",
    "explanationHtml": "적절한 학습률 선택과 학습률 스케줄링이 신경망 수렴의 핵심입니다.",
    "explainDiagram": "ml_backprop_opt"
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
    "explanationHtml": "<strong>미니배치</strong>는 GPU 병렬 처리 효율과 적절한 노이즈(지역 최솟값 탈출 효과)를 동시에 얻습니다.",
    "explainDiagram": "ml_backprop_opt"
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
    "explanationHtml": "1 에폭은 전체 훈련 데이터를 1번 모두 학습하는 단위이며, <code>1000 / 100 = 10</code>회 가중치가 갱신됩니다.",
    "explainDiagram": "ml_backprop_opt"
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
      "학습률을 0에 가깝게 고정하고 에폭 수만 늘리는 방식",
      "은닉층의 비선형 활성화 함수를 선형 함수로 교체하는 방식",
      "모든 가중치 초기값을 동일한 상수로 고정해 대칭성을 유지하는 방식"
    ],
    "answer": 0,
    "okMsg": "미니배치의 확률적 흔들림 + 모멘텀 관성으로 평탄한 안장점과 얕은 지역 최솟값 탈출!",
    "explanationHtml": "고차원 신경망에서는 지역 최솟값보다 기울기가 0인 안장점이 흔하며 모멘텀과 적응형 옵티마이저가 효과적입니다.",
    "explainDiagram": "ml_backprop_opt"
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
      "σ(z)(1 - σ(z))",
      "1 - σ(z)",
      "σ(z)²",
      "1 / σ(z)"
    ],
    "answer": 0,
    "okMsg": "σ'(z) = σ(z)(1 - σ(z)) → 최댓값이 z=0일 때 0.5 × 0.5 = 0.25!",
    "explanationHtml": "도함수 최댓값이 <code>0.25</code>에 불과하기 때문에 층이 깊어지면 곱셈에 의해 기울기가 급격히 0으로 소실됩니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "explanationHtml": "<strong>드롭아웃</strong>은 매 스텝 다른 부분 네트워크를 학습시켜 거대한 앙상블 효과와 과적합 방지 효과를 냅니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "옵티마이저에 설정하는 <strong>가중치 감쇠(Weight Decay, L2 정규화)</strong>의 핵심 역할은?",
    "choices": [
      "가중치 크기를 억제해 결정경계를 부드럽게 만들고 과적합을 방지한다.",
      "훈련 데이터 중 손실이 큰 이상치 샘플을 자동으로 탐지해 학습에서 제외한다.",
      "은닉층 뉴런 출력의 평균을 0, 분산을 1로 정규화해 내부 공변량 이동을 줄인다.",
      "에폭이 증가할수록 미니배치 크기를 점진적으로 축소해 기울기 탐색 범위를 넓힌다."
    ],
    "answer": 0,
    "okMsg": "Weight Decay = L2 정규화 페널티 → 가중치 폭주 억제 & 과적합 방지!",
    "explanationHtml": "손실함수에 <code>(λ/2)||w||²</code>를 더해 큰 가중치에 벌점을 줍니다.",
    "explainDiagram": "ml_backprop_opt"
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
    "explanationHtml": "<strong>배치 정규화</strong>는 학습 속도를 크게 높이고 약한 정규화 효과까지 제공합니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "드롭아웃(Dropout)을 적용한 모델을 <strong>테스트(평가/추론) 단계</strong>에서 실행할 때 올바른 처리는?",
    "choices": [
      "드롭아웃을 끄고(model.eval()) 모든 뉴런을 사용해 예측한다.",
      "테스트 때도 무작위로 50% 뉴런을 꺼야 한다.",
      "가중치를 모두 0으로 초기화한다.",
      "역전파를 다시 수행한다."
    ],
    "answer": 0,
    "okMsg": "훈련 시에만 Dropout 적용, 평가 시에는 반드시 비활성화(Inverted Dropout 스케일링)!",
    "explanationHtml": "평가 시 모든 뉴런을 사용해야 일관되고 정확한 예측 결과를 얻습니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "SGD에 <strong>모멘텀(Momentum)</strong>을 추가했을 때 얻는 가장 큰 이점은?",
    "choices": [
      "이전 이동 방향의 관성을 유지해 지그재그 진동을 줄이고 수렴을 가속한다.",
      "과거 기울기 정보를 저장하지 않으므로 기본 SGD보다 메모리 사용량을 크게 줄인다.",
      "모든 파라미터의 유효 학습률을 1.0으로 고정해 하이퍼파라미터 튜닝을 없애 준다.",
      "손실함수의 미분 기울기를 계산하지 않고 무작위 탐색만으로 최적 가중치를 찾는다."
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
    "explanationHtml": "<strong>조기 종료</strong>는 가장 간편하고 강력한 과적합 방지 기법 중 하나입니다.",
    "explainDiagram": "ml_overfit"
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
    "explanationHtml": "ReLU는 음수 절반을 0으로 만들므로 분산이 반감되지 않도록 <code>Var(W) = 2 / n_in</code>인 <strong>He 초기화</strong>를 사용합니다.",
    "explainDiagram": "ml_mlp_act"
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
    "explanationHtml": "비전 분야에서 <strong>데이터 증강</strong>은 과적합을 줄이는 가장 효과적인 수단 중 하나입니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "출석수업 핵심 예상",
    "stemHtml": "훈련 에폭(Epoch)을 무작정 크게 늘렸을 때(예: 10 → 300) 흔히 나타나는 위험 현상은?",
    "choices": [
      "훈련 정확도는 높아지지만 검증·테스트 손실이 다시 상승하는 과적합이 발생할 수 있다.",
      "가중치가 계속 갱신되면서 훈련 손실과 검증 손실이 동시에 무한대로 발산하게 된다.",
      "조기 종료 기준에 의해 표현력이 부족한 은닉층이 자동으로 제거되어 네트워크가 얕아진다.",
      "옵티마이저의 모멘텀과 적응형 학습률 항이 0으로 초기화되어 경사하강이 중단된다."
    ],
    "answer": 0,
    "okMsg": "과도한 에폭 → 훈련 데이터 잡음까지 암기해 검증 성능 하락(과적합)!",
    "explanationHtml": "검증 손실 곡선을 모니터링하며 적절한 에폭과 조기 종료를 설정해야 합니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "일반 완전연결 신경망(MLP)과 비교했을 때 <strong>합성곱 신경망(CNN)</strong>이 영상 데이터 처리에 압도적으로 유리한 두 가지 핵심 특성은?",
    "choices": [
      "국소 수용 영역(공간 구조 보존)과 필터 가중치 공유(파라미터 절감)",
      "모든 픽셀을 1차원 벡터로 펼쳐 위치와 무관하게 전역 연결하는 구조",
      "비선형 활성화 함수 없이 선형 행렬 곱셈만으로 고수준 특징을 추출하는 구조",
      "오류 역전파 없이 순전파 필터 매칭만으로 가중치를 자동 결정하는 구조"
    ],
    "answer": 0,
    "okMsg": "지역적 특징 추출(공간 정보 유지) + 필터 가중치 공유(이동 불변성 & 파라미터 절감)!",
    "explanationHtml": "MLP는 영상을 1차원으로 펼치며 공간 구조를 잃고 파라미터가 폭증하지만, CNN은 작은 커널(필터)을 슬라이딩하며 공간 구조를 보존합니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "입력 영상 크기가 <code>H = 7, W = 7</code>이고 필터 크기 <code>F = 3</code>, 패딩 <code>P = 0</code>, 스트라이드 <code>S = 1</code>일 때, 합성곱 출력 특징맵의 크기는?",
    "choices": [
      "5 × 5",
      "7 × 7",
      "3 × 3",
      "6 × 6"
    ],
    "answer": 0,
    "okMsg": "출력 크기 = floor((H + 2P - F) / S) + 1 = (7 + 0 - 3)/1 + 1 = 5!",
    "explanationHtml": "공식 <code>(H + 2P - F) / S + 1 = (7 - 3) / 1 + 1 = 5</code>이므로 <code>5 × 5</code>입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN에서 합성곱 연산 전 입력 외곽에 0을 둘러 채우는 <strong>제로 패딩(Zero Padding)</strong>을 사용하는 두 가지 주요 목적은?",
    "choices": [
      "출력 특징맵 크기의 급격한 축소를 막고, 가장자리 픽셀 정보 손실을 줄인다.",
      "합성곱 필터의 외곽 가중치를 0으로 초기화해 L1 희소성 정규화를 유도한다.",
      "다중 채널 입력 영상의 깊이를 1개 채널로 압축해 연산량과 메모리를 절감한다.",
      "풀링 연산을 대체해 특징맵의 공간 해상도를 강제로 2배 이상 확대한다."
    ],
    "answer": 0,
    "okMsg": "패딩 = 특징맵 크기 유지 + 가장자리 정보 보존!",
    "explanationHtml": "패딩이 없으면 층이 깊어질수록 특징맵이 빠르게 축소되고 모서리 픽셀이 한 번밖에 참조되지 못합니다.",
    "explainDiagram": "ml_cnn_pool"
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
    "explanationHtml": "풀링층에는 학습 파라미터가 없으며 채널 수는 그대로 유지한 채 가로·세로 크기만 축소합니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "입력 채널이 <code>3</code>(RGB)인 영상에 크기 <code>5 × 5</code>인 필터를 <code>16</code>개 적용하는 합성곱 층(편향 포함)의 학습 파라미터 수는?",
    "choices": [
      "(5 × 5 × 3 + 1) × 16 = 1,216개",
      "5 × 5 × 16 = 400개",
      "3 × 16 = 48개",
      "5 × 5 × 3 = 75개"
    ],
    "answer": 0,
    "okMsg": "필터 1개당 (5×5×3 + 편향 1) = 76개 × 필터 16개 = 1,216개!",
    "explanationHtml": "각 필터는 입력의 모든 채널(3개)에 걸쳐 작동하며 필터마다 편향 1개가 붙습니다.",
    "explainDiagram": "ml_mlp_act"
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
    "explanationHtml": "<strong>LeNet-5</strong>는 우편번호 필기 숫자 인식에 실용화되어 CNN 구조의 효용을 입증했습니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN에서 <strong>스트라이드(Stride)</strong> 값을 <code>1</code>에서 <code>2</code>로 키웠을 때 나타나는 변화는?",
    "choices": [
      "필터가 2칸씩 건너뛰어 출력 특징맵의 가로·세로 크기가 약 절반으로 줄어든다.",
      "필터가 더 넓은 영역을 덮게 되어 출력 특징맵의 가로·세로 크기가 2배로 커진다.",
      "연산량을 유지하기 위해 합성곱 필터의 커널 크기(F×F)가 자동으로 2배 확장된다.",
      "공간 크기는 그대로 유지되고 출력 특징맵의 채널 수(깊이)가 절반으로 줄어든다."
    ],
    "answer": 0,
    "okMsg": "스트라이드 = 필터 이동 보폭! Stride 2 → 출력 크기 약 1/2 다운샘플링!",
    "explanationHtml": "스트라이드가 클수록 건너뛰는 폭이 커져 출력 해상도가 작아집니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN의 얕은 앞쪽 층(Early Layer)과 깊은 뒤쪽 층(Deep Layer)이 학습하는 특징의 차이를 바르게 설명한 것은?",
    "choices": [
      "앞쪽 층은 에지·색상 같은 저수준 특징을, 뒤쪽 층은 물체 일부·얼굴 같은 고수준 특징을 학습한다.",
      "앞쪽 층은 물체 전체의 의미적 구조를 인식하고, 뒤쪽 층은 개별 픽셀의 밝기와 에지를 추출한다.",
      "가중치 공유 특성 때문에 얕은 층과 깊은 층 모두 동일한 공간 해상도의 에지 패턴만 반복 학습한다.",
      "깊은 뒤쪽 층은 특징 추출을 수행하지 않고 앞쪽 층의 출력을 단순 평균해 분류 확률만 계산한다."
    ],
    "answer": 0,
    "okMsg": "계층적 특징 학습: 에지/질감(앞층) → 부분 형상(중간층) → 전체 객체 의미(뒤층)!",
    "explanationHtml": "층이 깊어질수록 수용 영역(Receptive Field)이 넓어지며 고수준 의미 특징이 조합됩니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "CNN에서 <code>1 × 1</code> 합성곱(1x1 Convolution)을 사용하는 주된 목적은?",
    "choices": [
      "공간 크기는 유지하며 채널 수를 축소·확장하고 비선형성을 더한다.",
      "입력 영상의 가로·세로 해상도를 1×1 픽셀로 압축해 전역 평균 풀링을 대체한다.",
      "스트라이드 2 풀링을 완전히 대체해 출력 특징맵의 공간 크기를 1/4로 줄인다.",
      "합성곱 연산 전 가장자리에 추가된 제로 패딩 영역을 제거해 경계 왜곡을 없앤다."
    ],
    "answer": 0,
    "okMsg": "1×1 Conv = 채널 간 선형 결합으로 채널 차원 조절(병목 구조, GoogLeNet·ResNet 핵심)!",
    "explanationHtml": "연산량을 크게 줄이면서 채널 수를 조절하는 핵심 빌딩 블록입니다.",
    "explainDiagram": "ml_cnn_pool"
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
    "explanationHtml": "GoogLeNet과 ResNet 이후 최신 CNN에서 완전연결층의 과적합을 줄이기 위해 널리 쓰입니다.",
    "explainDiagram": "ml_overfit"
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
      "시간을 통한 역전파 (BPTT)",
      "최소제곱 정규방정식 (Normal Equation Optimization)",
      "군집 수 결정 엘보우 방법 (Elbow Method Heuristic)",
      "고차원 내적 커널 트릭 (Kernel Trick Mapping)"
    ],
    "answer": 0,
    "okMsg": "시간 스텝별로 펼친 RNN에 연쇄법칙 적용 = BPTT!",
    "explanationHtml": "<strong>BPTT</strong>는 마지막 시점의 오차를 시간 역순으로 전파하며 공유 가중치의 기울기를 합산합니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "기본(Vanilla) RNN이 긴 문장이나 긴 시계열 데이터를 처리할 때 겪는 가장 치명적인 문제점은?",
    "choices": [
      "시퀀스가 길어질수록 기울기 소실·폭발로 초반 정보를 잊는 장기 의존성 문제",
      "각 타임스텝마다 서로 다른 가중치 행렬을 써야 해 파라미터가 폭발하는 문제",
      "입력 시퀀스의 길이가 가변적이면 은닉 상태 차원이 맞지 않아 처리할 수 없는 문제",
      "연속적인 실수 시계열 벡터를 입력받지 못하고 이산 정수 토큰만 처리할 수 있는 문제"
    ],
    "answer": 0,
    "okMsg": "긴 시퀀스 BPTT 시 기울기 소실 → 앞부분 기억 상실(장기 의존성 문제)!",
    "explanationHtml": "이 장기 의존성 문제를 해결하기 위해 게이트 구조를 도입한 <strong>LSTM</strong>과 <strong>GRU</strong>가 탄생했습니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "<strong>LSTM(Long Short-Term Memory)</strong> 셀이 장기 기억을 손실 없이 멀리까지 전달하기 위해 은닉 상태 <code>h_t</code> 외에 별도로 두는 고속도로 통로는?",
    "choices": [
      "셀 상태 (Cell State, C_t)",
      "풀링 맵",
      "서포트 벡터",
      "경험 리플레이 버퍼"
    ],
    "answer": 0,
    "okMsg": "컨베이어 벨트처럼 장기 기억을 실어 나르는 셀 상태(Cell State) C_t!",
    "explanationHtml": "<strong>셀 상태</strong>는 덧셈 연산 위주로 갱신되므로 기울기가 소실되지 않고 먼 시점까지 흐를 수 있습니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "신경망의 문제 유형과 출력층 활성화 함수의 표준 조합으로 <strong>잘못</strong> 짝지어진 것은?",
    "choices": [
      "연속값 회귀(Regression) — 소프트맥스(Softmax)",
      "이진 분류(Binary Classification) — 시그모이드(Sigmoid)",
      "상호 배타적 다중 클래스 분류 — 소프트맥스(Softmax)",
      "연속값 회귀(Regression) — 항등(선형) 함수"
    ],
    "answer": 0,
    "okMsg": "소프트맥스는 합이 1인 확률 분포(다중 분류) 출력용! 연속 실수 회귀 출력층에는 선형(항등) 함수!",
    "explanationHtml": "<strong>소프트맥스(Softmax)</strong>는 출력을 0~1 사이, 합이 1인 확률 벡터로 제한하므로 임의의 실수를 예측해야 하는 <strong>회귀 문제</strong>의 출력층에는 사용할 수 없습니다."
  },
  {
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "ReLU의 음수 구간 완전 차단(죽은 ReLU)과 <code>x = 0</code>에서의 비미분성 한계를 완화하기 위해 제안된 <strong>ELU, Swish, GELU</strong> 등 현대적 활성화 함수들의 공통된 설계 의도는?",
    "choices": [
      "은닉층의 비선형성을 제거해 심층 신경망을 안정적인 선형 모델로 환원한다.",
      "모든 은닉 뉴런의 출력을 0 또는 1의 이진값으로 양자화해 연산 속도를 높인다.",
      "양수 구간의 출력이 1을 넘지 않도록 포화시켜 기울기 폭발 문제를 원천 차단한다.",
      "음수 구간에서도 매끄럽고 0이 아닌 작은 기울기 흐름을 허용해 학습을 안정화한다."
    ],
    "answer": 3,
    "okMsg": "ELU·Swish·GELU = 음수 구간에도 부드러운 기울기를 남겨 Dying ReLU 완화 및 최적화 성능 향상!",
    "explanationHtml": "<strong>ELU, Swish, GELU</strong>는 양수 구간에서는 ReLU처럼 선형에 가깝게 동작하면서도, 0 부근과 음수 구간에서 매끄러운 곡선과 비영(Non-zero) 기울기를 유지해 심층 모델 수렴을 돕습니다."
  },
  {
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "소프트맥스(Softmax) 함수 <code>softmax(z)_i = e^(z_i) / Σ e^(z_j)</code>를 실제 코드로 구현할 때 모든 로짓에서 최댓값 <code>max(z)</code>를 빼고 <code>e^(z_i - max(z))</code>로 계산하는 이유는?",
    "choices": [
      "지수 오버플로(inf/NaN)를 방지하면서도 수학적으로 동일한 확률 분포를 얻기 위해",
      "가장 큰 로짓을 가진 클래스의 확률을 0으로 낮춰 나머지 클래스의 학습을 유도하기 위해",
      "출력 확률 벡터의 전체 합이 1이 아니라 0이 되도록 원점 중심 정규화를 수행하기 위해",
      "다중 클래스 소프트맥스 함수를 이진 분류용 시그모이드 함수로 근사 변환하기 위해"
    ],
    "answer": 0,
    "okMsg": "소프트맥스 이동 불변성(Shift Invariance): 분자·분모에 e^(-c)를 곱해도 약분되어 값 동일 + 오버플로 방지!",
    "explanationHtml": "로짓이 1000처럼 크면 <code>e^1000</code>이 부동소수점 오버플로(<code>inf</code>)를 일으킵니다. 모든 로짓에서 <code>c = max(z)</code>를 빼면 지수 입력이 항상 0 이하가 되어 오버플로를 막고 확률값은 정확히 보존됩니다."
  },
  {
    "source": "[중·응용] EP.08 응용",
    "stemHtml": "가중치 <code>w_1 = 0.5, w_2 = 0.5</code>, 편향 <code>b = -0.7</code>이고 활성화 함수가 계단 함수(<code>z ≥ 0</code>이면 1, 아니면 0)인 단층 퍼셉트론이 구현하는 논리 게이트는?",
    "choices": [
      "NAND 게이트",
      "AND 게이트",
      "OR 게이트",
      "XOR 게이트"
    ],
    "answer": 1,
    "okMsg": "(0,0)→-0.7(0), (0,1)→-0.2(0), (1,0)→-0.2(0), (1,1)→+0.3(1) ⇒ AND 게이트!",
    "explanationHtml": "<code>z = 0.5x_1 + 0.5x_2 - 0.7</code>을 계산하면 <code>(0,0):-0.7</code>, <code>(0,1):-0.2</code>, <code>(1,0):-0.2</code>, <code>(1,1):+0.3</code>이므로 오직 <code>(1, 1)</code>일 때만 1을 출력하는 <strong>AND 게이트</strong>입니다."
  },
  {
    "source": "[중·응용] EP.08 응용",
    "stemHtml": "XOR을 구현하는 2층 MLP에서 은닉 뉴런이 <code>h_1 = step(x_1 + x_2 - 0.5)</code>(OR), <code>h_2 = step(-x_1 - x_2 + 1.5)</code>(NAND)이고 출력 뉴런이 <code>y = step(h_1 + h_2 - 1.5)</code>(AND)이다. 입력 <code>(x_1, x_2) = (1, 1)</code>일 때 <code>(h_1, h_2, y)</code>의 값은?",
    "choices": [
      "(1, 1, 1)",
      "(0, 1, 0)",
      "(1, 0, 0)",
      "(0, 0, 0)"
    ],
    "answer": 2,
    "okMsg": "x=(1,1) → h_1=step(1.5)=1, h_2=step(-0.5)=0 → y=step(1+0-1.5)=0! XOR(1,1)=0 완성!",
    "explanationHtml": "<code>x=(1, 1)</code>을 대입하면 <code>h_1 = step(1+1-0.5) = 1</code>, <code>h_2 = step(-1-1+1.5) = 0</code>이며, 최종 출력은 <code>y = step(1+0-1.5) = 0</code>이 되어 <code>XOR(1,1) = 0</code>을 정확히 계산합니다."
  },
  {
    "source": "[중·응용] EP.08 응용",
    "stemHtml": "3-클래스 분류 신경망의 출력층 로짓 벡터가 <code>z = [0, ln 2, ln 2]</code>일 때, 소프트맥스(Softmax) 함수를 통과한 출력 확률 벡터는?",
    "choices": [
      "[0.1, 0.45, 0.45]",
      "[0.25, 0.375, 0.375]",
      "[0.0, 0.5, 0.5]",
      "[0.2, 0.4, 0.4]"
    ],
    "answer": 3,
    "okMsg": "e^z = [1, 2, 2], 합 = 5 → 확률 = [1/5, 2/5, 2/5] = [0.2, 0.4, 0.4]!",
    "explanationHtml": "각 원소에 지수함수를 취하면 <code>[e^0, e^(ln 2), e^(ln 2)] = [1, 2, 2]</code>이고 총합은 5입니다. 따라서 소프트맥스 출력 확률은 <code>[1/5, 2/5, 2/5] = [0.2, 0.4, 0.4]</code>입니다."
  },
  {
    "source": "[상·심화] EP.08 심화",
    "stemHtml": "은닉층 활성화 함수로 <strong>시그모이드(Sigmoid)</strong>를 쓸 때 출력이 항상 양수<code>(0, 1)</code>인 <strong>비원점 중심(Non-zero-centered)</strong> 특성이 경사하강법 최적화에 미치는 부작용은?",
    "choices": [
      "역전파 시 모든 가중치가 음수 방향으로만 갱신되어 은닉 뉴런 전체가 비활성화된다.",
      "다음 층 가중치 기울기 부호가 모두 같아져 지그재그 경로로 이동하며 수렴이 느려진다.",
      "순전파 출력이 층을 거듭할수록 음수 무한대로 발산해 손실 계산이 불가능해진다.",
      "활성화 출력이 양수로 편향되면서 각 뉴런의 편향(Bias) 항에 대한 미분값이 0이 된다."
    ],
    "answer": 1,
    "okMsg": "입력 x_i가 전부 양수 → 모든 w_i의 기울기 부호가 동일 → 최적점을 향해 지그재그 비효율 경로!",
    "explanationHtml": "이전 층 출력 <code>x_i &gt; 0</code>이면 상류 기울기 <code>∂L/∂z</code>의 부호에 따라 한 뉴런의 모든 가중치 기울기가 전부 양수이거나 전부 음수가 됩니다. 이 때문에 대각선 방향 이동이 제한되어 <strong>지그재그 경로</strong>로 수렴이 느려집니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[상·심화] EP.08 심화",
    "stemHtml": "심층 신경망의 은닉층에서 <strong>ReLU</strong>가 시그모이드 대비 계산 효율과 표현 특성 면에서 우월한 이유를 모두 바르게 묶은 것은?",
    "choices": [
      "음수 구간에서도 도함수가 1로 유지되므로 죽은 뉴런(Dying ReLU) 문제가 발생하지 않는다.",
      "출력이 양수 영역에 분포하므로 원점 중심(Zero-centered) 최적화 특성을 완벽히 만족한다.",
      "연산이 빠르고 양수 구간 기울기가 1로 유지되며, 음수 입력을 0으로 꺼 희소 활성화를 유도한다.",
      "모든 실수 구간에서 2차 미분 가능하며 출력이 (-1, 1) 범위에 제한되어 기울기 폭발을 막는다."
    ],
    "answer": 2,
    "okMsg": "ReLU 3대 강점 = 빠른 연산(max) + 양수 기울기 1(소실 완화) + 자연스러운 희소 활성화(Sparsity)!",
    "explanationHtml": "ReLU는 <code>max(0, x)</code>로 지수 연산 부담이 없고, 양수 구간 기울기가 상수 1이라 깊은 층에서도 기울기가 보존되며, 일부 뉴런만 활성화되는 <strong>희소 표현</strong>을 자연스럽게 형성합니다."
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "시그모이드나 Tanh 같은 대칭형 활성화 함수를 쓰는 신경망에서 순전파 출력 분산과 역전파 기울기 분산을 층이 깊어져도 일정하게 유지하기 위해 고안된 가중치 초기화 기법은?",
    "choices": [
      "전부 0 초기화 (Zero Initialization)",
      "라플라스 초기화 (Laplace Initialization)",
      "Xavier (Glorot) 초기화",
      "K-Means++ 초기화"
    ],
    "answer": 2,
    "okMsg": "Sigmoid/Tanh 대칭 활성화 함수 → Xavier(Glorot) 초기화로 층별 분산 보존!",
    "explanationHtml": "<strong>Xavier(Glorot) 초기화</strong>는 입력·출력 뉴런 수(<code>n_in, n_out</code>)에 맞춰 가중치 분산을 <code>2 / (n_in + n_out)</code>(또는 <code>1 / n_in</code>)으로 스케일링하여 활성값과 기울기가 폭주하거나 소멸하는 것을 막습니다."
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "ReLU 활성화 함수를 사용하는 심층 신경망에서 Xavier 초기화보다 <strong>He(Kaiming) 초기화</strong>(<code>Var(W) = 2 / n_in</code>)가 더 적합한 이유는?",
    "choices": [
      "ReLU 은닉층에서는 역전파 시 출력 뉴런 수 n_out이 0으로 수렴해 분산 항이 사라지기 때문이다.",
      "He 초기화는 모든 초기 가중치를 동일한 양수 2로 고정해 음수 구간 차단을 피하기 때문이다.",
      "ReLU는 음수 입력 절반을 0으로 꺼 분산이 반감되므로, 가중치 분산을 2배로 보정하기 때문이다.",
      "ReLU는 양수 입력의 분산을 2배로 증폭시키므로 초기 가중치 분산을 절반으로 줄여야 하기 때문이다."
    ],
    "answer": 2,
    "okMsg": "ReLU가 음수 절반을 0으로 깎아 분산이 1/2로 감소 → He 초기화는 분산에 ×2 보정(2/n_in)!",
    "explanationHtml": "ReLU는 원점 대칭 분포 입력의 절반을 0으로 차단해 분산이 반감됩니다. <strong>He 초기화</strong>는 분자에 2를 곱한 <code>Var(W) = 2 / n_in</code>을 사용해 깊은 ReLU 망에서도 신호 분산을 안정적으로 유지합니다."
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "쌍곡탄젠트 함수 <code>tanh(z)</code>의 도함수 표현과 그 최댓값으로 올바른 것은?",
    "choices": [
      "tanh'(z) = 1 - tanh²(z), 최댓값 1 (z = 0일 때)",
      "tanh'(z) = tanh(z)(1 - tanh(z)), 최댓값 0.25",
      "tanh'(z) = 1 + tanh²(z), 최댓값 ∞",
      "tanh'(z) = 0.5, 모든 구간에서 상수"
    ],
    "answer": 0,
    "okMsg": "tanh'(z) = 1 - tanh²(z)! z=0에서 최댓값 1 (시그모이드 최대 0.25보다 4배 큼)!",
    "explanationHtml": "<code>tanh'(z) = 1 - tanh²(z)</code>이므로 <code>z = 0</code>에서 최댓값 <code>1</code>을 가집니다. 시그모이드(최대 0.25)보다 기울기 소실이 완만하지만, <code>|z|</code>가 커지면 여전히 0으로 포화됩니다."
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "파라미터(가중치)가 <code>N</code>개인 심층 신경망에서 유한차분 기반 <strong>수치 미분(Numerical Differentiation)</strong> 대신 <strong>오류 역전파(Backpropagation)</strong>를 사용하는 결정적인 계산상 이점은?",
    "choices": [
      "역전파는 순전파 계산 결과를 저장하거나 수행할 필요 없이 출력 레이블만으로 기울기를 구한다.",
      "역전파는 연쇄법칙을 쓰지 않고 해석적 근사식을 사용해 부동소수점 오차가 없는 정수를 출력한다.",
      "수치 미분은 순전파가 O(N)번 들지만, 역전파는 순전파·역전파 각 1회로 모든 기울기를 구한다.",
      "수치 미분은 파라미터 개수가 매우 적은 얕은 선형 모델에서만 수학적으로 정의되는 기법이기 때문이다."
    ],
    "answer": 2,
    "okMsg": "수치 미분 = O(N)번 순전파 (수억 파라미터 불가), 역전파 = 순전파 1회 + 역전파 1회로 전부 동시 계산!",
    "explanationHtml": "파라미터가 수백만 개인 신경망에서 가중치마다 미세하게 흔들어 손실 변화를 재는 수치 미분은 비현실적입니다. <strong>역전파</strong>는 계산 그래프의 중간 결과를 재사용해 단 1회의 역방향 패스로 모든 기울기를 구합니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "다중 분류 신경망의 출력층에 <strong>Softmax</strong>를 쓰고 손실함수로 <strong>Cross-Entropy(교차 엔트로피)</strong>를 결합했을 때, 출력층 로짓 <code>z_k</code>에 대한 손실 기울기 <code>∂L / ∂z_k</code>는 어떤 간결한 형태로 정리되는가? (<code>ŷ_k</code>: 예측 확률, <code>y_k</code>: 원-핫 정답)",
    "choices": [
      "1 / (ŷ_k + y_k)",
      "ŷ_k · y_k",
      "(ŷ_k - y_k)²",
      "ŷ_k - y_k"
    ],
    "answer": 3,
    "okMsg": "Softmax + Cross-Entropy 결합 미분 = (예측 확률 ŷ_k - 정답 y_k)로 초간결 정리!",
    "explanationHtml": "Softmax와 Cross-Entropy의 도함수를 연쇄법칙으로 결합하면 복잡한 분수·지수 항이 깔끔하게 상쇄되어 <code>∂L / ∂z_k = ŷ_k - y_k</code>라는 직관적인 오차 형태로 떨어집니다."
  },
  {
    "source": "[중·응용] EP.09 응용",
    "stemHtml": "단일 선형 뉴런 <code>z = w·x + b</code>와 제곱오차 손실 <code>L = (1/2)(z - y)²</code>에서 <code>x = 2, w = 3, b = 1</code>, 정답 <code>y = 10</code>이다. 역전파로 기울기를 구한 뒤 학습률 <code>η = 0.1</code>로 1회 갱신한 <strong>(w_new, b_new)</strong>는?",
    "choices": [
      "(3.6, 1.6)",
      "(3.3, 1.3)",
      "(2.4, 0.7)",
      "(3.6, 1.3)"
    ],
    "answer": 3,
    "okMsg": "z=7, ∂L/∂z=-3 → ∂L/∂w=-6, ∂L/∂b=-3 → w_new=3-0.1(-6)=3.6, b_new=1-0.1(-3)=1.3!",
    "explanationHtml": "순전파 <code>z = 3(2)+1 = 7</code>이므로 <code>∂L/∂z = z - y = -3</code>입니다. 연쇄법칙으로 <code>∂L/∂w = (-3)(2) = -6</code>, <code>∂L/∂b = -3</code>이 되어 <code>w_new = 3 - 0.1(-6) = 3.6</code>, <code>b_new = 1 - 0.1(-3) = 1.3</code>입니다."
  },
  {
    "source": "[중·응용] EP.09 응용",
    "stemHtml": "편향 없는 2층 신경망이 <code>z_1 = w_1 x</code>, <code>h = ReLU(z_1)</code>, <code>ŷ = w_2 h</code>, 손실 <code>L = (1/2)(ŷ - y)²</code>로 정의된다. <code>x = 2, w_1 = 0.5, w_2 = 2, y = 4</code>일 때, 역전파로 계산한 <strong>(∂L/∂w_2, ∂L/∂w_1)</strong>는?",
    "choices": [
      "(-4, -8)",
      "(-2, -8)",
      "(2, 8)",
      "(-2, -4)"
    ],
    "answer": 1,
    "okMsg": "h=ReLU(1)=1, ŷ=2 → ∂L/∂ŷ=-2 → ∂L/∂w_2=-2·1=-2, ∂L/∂w_1=(-2)·2·1·2=-8!",
    "explanationHtml": "순전파 결과 <code>z_1 = 1</code>, <code>h = 1</code>, <code>ŷ = 2</code>이며 <code>∂L/∂ŷ = 2 - 4 = -2</code>입니다. 따라서 <code>∂L/∂w_2 = (-2)·h = -2</code>이고, <code>ReLU'(1) = 1</code>이므로 <code>∂L/∂w_1 = (-2)·w_2·1·x = (-2)(2)(1)(2) = -8</code>입니다."
  },
  {
    "source": "[중·응용] EP.09 응용",
    "stemHtml": "입력 뉴런 수가 <code>n_in = 50</code>인 ReLU 은닉층에 <strong>He 정규 초기화</strong> <code>W ~ N(0, 2 / n_in)</code>를 적용할 때, 초기화되는 가중치의 <strong>분산</strong>과 <strong>표준편차</strong>는 각각 얼마인가?",
    "choices": [
      "분산 0.04, 표준편차 0.2",
      "분산 0.20, 표준편차 0.447",
      "분산 0.04, 표준편차 0.02",
      "분산 0.02, 표준편차 0.141"
    ],
    "answer": 0,
    "okMsg": "Var(W) = 2 / 50 = 0.04 → 표준편차 σ = √0.04 = 0.2!",
    "explanationHtml": "He 초기화 분산 공식 <code>2 / n_in</code>에 <code>n_in = 50</code>을 대입하면 분산은 <code>2 / 50 = 0.04</code>이고, 표준편차는 <code>√0.04 = 0.2</code>입니다."
  },
  {
    "source": "[상·심화] EP.09 심화",
    "stemHtml": "시그모이드 은닉층이 10개 연속으로 쌓인 신경망(가중치 크기 ≈ 1 가정)에서 역전파가 입력층 쪽으로 10개 층을 통과할 때, 시그모이드 도함수 연쇄 곱으로 인해 발생하는 기울기 크기의 상한은 대략 어느 수준으로 감쇠하는가?",
    "choices": [
      "(0.25)^10 ≈ 10^(-6) 이하로 사실상 소멸",
      "약 0.25 (시그모이드 최대 도함수 값 1/4 수준 그대로 유지)",
      "10개 층을 거치며 10배 이상 증폭되어 심각한 기울기 폭발 발생",
      "약 0.01 (각 은닉층마다 1/100 수준으로 완만하게 선형 감쇠)"
    ],
    "answer": 0,
    "okMsg": "0.25가 10번 곱해지면 (1/4)^10 = 1/1,048,576 ≈ 9.5×10^-7! 지수적 기울기 소실!",
    "explanationHtml": "시그모이드 도함수 최댓값은 <code>0.25 = 1/4</code>이므로 10개 층을 역전파로 통과하면 최선의 경우에도 <code>(0.25)^10 ≈ 9.5 × 10⁻⁷</code> 이하로 줄어들어 앞쪽 층 가중치가 거의 학습되지 않습니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[상·심화] EP.09 심화",
    "stemHtml": "시그모이드 출력층(이진 분류)에 <strong>MSE 손실</strong> 대신 <strong>이진 교차 엔트로피(BCE)</strong>를 쓸 때 학습 초반 포화 영역에서의 수렴 속도가 압도적으로 빠른 수학적 이유는?",
    "choices": [
      "MSE는 포화 구간에서 음수 기울기만 출력하지만 BCE는 양수 기울기만 출력해 수렴 방향이 일정하기 때문이다.",
      "MSE는 포화 구간에서 ŷ(1-ŷ)≈0 때문에 멈추지만, BCE는 이 항이 약분돼 기울기 (ŷ-y)가 유지된다.",
      "MSE는 시그모이드 출력에 대해 미분이 불가능하지만 BCE는 2차 도함수가 상수 0이라 최솟값을 바로 찾기 때문이다.",
      "BCE는 시그모이드 활성화 함수를 거치지 않고 로짓을 직접 확률로 사용해 포화 구간 자체가 존재하지 않기 때문이다."
    ],
    "answer": 1,
    "okMsg": "시그모이드+MSE는 포화 시 ŷ(1-ŷ)≈0이 걸려 오답 교정이 느리지만, BCE는 약분되어 오차에 비례해 강하게 교정!",
    "explanationHtml": "정답이 1인데 예측이 0.001로 크게 틀렸을 때, MSE는 시그모이드 미분 <code>ŷ(1-ŷ) ≈ 0.001</code>이 곱해져 기울기가 극도로 작아집니다. 반면 BCE는 분모의 <code>ŷ(1-ŷ)</code>가 약분되어 기울기가 <code>ŷ - y ≈ -0.999</code>로 크게 살아남아 빠르게 오차를 교정합니다."
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "적응형 학습률 옵티마이저인 <strong>AdaGrad</strong>를 깊은 신경망 학습에 오래 사용할 때 발생하는 가장 대표적인 한계는?",
    "choices": [
      "기울기 제곱의 누적합이 커지며 유효 학습률이 0에 가까워져 학습이 조기 정체된다.",
      "기울기 정보를 계산하지 않고 무작위 탐색으로만 가중치를 갱신해 수렴이 느려진다.",
      "모든 파라미터에 학습 내내 동일한 고정 학습률을 적용해 희소 특징 학습이 어렵다.",
      "반복 횟수가 늘수록 분모의 누적 기울기가 작아져 유효 학습률이 무한대로 발산한다."
    ],
    "answer": 0,
    "okMsg": "AdaGrad는 기울기 제곱을 끝없이 누적하므로 후반부에 학습률이 0으로 소실되는 한계가 있습니다!",
    "explanationHtml": "<strong>AdaGrad</strong>는 드물게 등장하는 특징에는 큰 보폭을 주는 장점이 있지만, 분모의 <code>G_t = Σ g_τ²</code>가 단조 증가해 깊은 신경망 후반부 학습이 멈추는 문제가 발생합니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "<strong>RMSProp</strong> 옵티마이저가 AdaGrad의 학습률 조기 소실 문제를 해결하기 위해 도입한 핵심 메커니즘은?",
    "choices": [
      "드롭아웃 비율을 매 에폭마다 0.9로 고정한다.",
      "기울기 제곱의 단순 누적합 대신 지수이동평균(EMA)을 사용해 최근 기울기에 더 큰 가중치를 둔다.",
      "역전파 대신 정규방정식으로 가중치를 한 번에 구한다.",
      "모든 가중치의 부호를 매 스텝 반전시킨다."
    ],
    "answer": 1,
    "okMsg": "기울기 제곱의 지수이동평균(EMA)으로 과거 기울기를 점차 잊게 만든 것이 RMSProp의 핵심!",
    "explanationHtml": "<strong>RMSProp</strong>은 <code>s_t = ρ s_{t-1} + (1 - ρ) g_t²</code>처럼 지수이동평균을 유지하여 오래된 기울기 제곱의 영향을 감쇠시키고 학습률이 0으로 죽는 현상을 방지합니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "전체 데이터를 한 번에 쓰는 배치 경사하강법(BGD)과 샘플 1개씩 쓰는 순수 SGD의 절충안인 <strong>미니배치 경사하강법(Mini-batch GD)</strong>의 핵심 장점으로 가장 알맞은 것은?",
    "choices": [
      "GPU 병렬 연산 효율을 높이면서 적절한 기울기 잡음으로 안정적이고 빠르게 수렴한다.",
      "비볼록 신경망 손실함수에서도 단 1회 업데이트만으로 전역 최솟값에 도달함을 보장한다.",
      "배치 크기와 무관하게 순전파 중간 활성화를 저장하지 않아 메모리 사용량이 거의 들지 않는다.",
      "기울기 크기를 자동 정규화하므로 초기 학습률 하이퍼파라미터를 별도로 설정할 필요가 없다."
    ],
    "answer": 0,
    "okMsg": "하드웨어(GPU) 병렬 벡터화 효율 + 순수 SGD보다 안정적인 기울기 추정 = 미니배치 경사하강법!",
    "explanationHtml": "미니배치(예: 32, 64, 128)는 GPU 병렬 연산으로 처리량을 높이고, 순수 SGD의 심한 진동을 완화하면서도 약간의 확률적 잡음으로 얕은 안장점·지역 최솟값 탈출에 도움을 줍니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "딥러닝 학습에서 <strong>학습률 스케줄링(Learning Rate Scheduling, 예: Step Decay, Cosine Annealing)</strong>을 사용하는 주된 목적은?",
    "choices": [
      "학습 후반부로 갈수록 학습률을 키워 모델을 강제로 발산시키기 위해",
      "훈련 데이터의 레이블을 무작위로 섞어 과적합을 유도하기 위해",
      "초기에는 큰 학습률로 최솟값 부근에 빠르게 접근하고, 후반에는 학습률을 낮춰 진동을 줄이며 정밀하게 수렴하기 위해",
      "신경망의 은닉층 개수를 에폭마다 자동으로 늘리기 위해"
    ],
    "answer": 2,
    "okMsg": "초반 고속 탐색(큰 η) → 후반 정밀 안착(작은 η)이 학습률 스케줄링의 정석입니다!",
    "explanationHtml": "학습률을 고정하면 초반엔 너무 느리거나 후반엔 최솟값 주변을 맴돌며 진동할 수 있어, 에폭 진행에 따라 학습률을 점진적으로 낮추는 스케줄러를 사용합니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "<strong>조기 종료(Early Stopping)</strong>를 실전에 적용할 때 설정하는 <code>patience</code> 하이퍼파라미터의 의미로 옳은 것은?",
    "choices": [
      "매 에폭마다 훈련 데이터에서 무작위로 제외할 드롭아웃 샘플의 최대 비율",
      "분산 데이터 병렬 학습 시 옵티마이저가 동시에 활용할 최대 GPU 장치 개수",
      "가중치 감쇠(L2 정규화) 페널티 항의 강도를 조절하기 위해 곱해지는 가중치 상수",
      "검증 손실이 개선되지 않아도 학습을 바로 멈추지 않고 기다리는 최대 에폭 수"
    ],
    "answer": 3,
    "okMsg": "검증 손실의 일시적 출렁임 때문에 너무 일찍 멈추지 않도록 버퍼를 주는 값이 patience입니다!",
    "explanationHtml": "검증 손실은 미니배치 잡음으로 1~2에폭 정도 일시 상승했다가 다시 내려갈 수 있으므로, <code>patience</code>(예: 5~10에폭) 동안 연속 개선이 없을 때 비로소 종료하고 최고 가중치를 복원합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[중·응용] EP.10 응용",
    "stemHtml": "모멘텀(Momentum) 업데이트 식 <code>v_t = β v_{t-1} - η g_t</code>, <code>w_t = w_{t-1} + v_t</code>에서 초기값 <code>w_0 = 2.0</code>, <code>v_0 = 0</code>이고 <code>β = 0.9</code>, <code>η = 0.1</code>이다. 1스텝 기울기 <code>g_1 = 4.0</code>, 2스텝 기울기 <code>g_2 = 2.0</code>일 때, 2스텝 후 가중치 <code>w_2</code>는?",
    "choices": [
      "1.40",
      "1.04",
      "1.24",
      "0.84"
    ],
    "answer": 1,
    "okMsg": "v_1=-0.4 → w_1=1.6, v_2=0.9(-0.4)-0.2=-0.56 → w_2=1.6-0.56=1.04!",
    "explanationHtml": "1스텝: <code>v_1 = 0 - 0.1×4.0 = -0.4</code>, <code>w_1 = 2.0 - 0.4 = 1.6</code>.<br>2스텝: <code>v_2 = 0.9×(-0.4) - 0.1×2.0 = -0.36 - 0.20 = -0.56</code>, 따라서 <code>w_2 = 1.6 - 0.56 = <strong>1.04</strong></code>입니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[중·응용] EP.10 응용",
    "stemHtml": "드롭아웃 비율 <code>p = 0.2</code>(20% 비활성화, 80% 유지)인 층의 활성화 출력이 <code>[2.0, 4.0, 0.0, 8.0]</code>이고, 이번 스텝의 드롭아웃 마스크가 <code>[1, 0, 1, 1]</code>일 때, <strong>Inverted Dropout</strong>을 적용한 훈련 출력 벡터는?",
    "choices": [
      "[2.0, 0.0, 0.0, 8.0]",
      "[1.6, 0.0, 0.0, 6.4]",
      "[2.5, 0.0, 0.0, 10.0]",
      "[2.5, 5.0, 0.0, 10.0]"
    ],
    "answer": 2,
    "okMsg": "유지된 뉴런을 1/(1-p) = 1/0.8 = 1.25배 스케일링 → [2.5, 0.0, 0.0, 10.0]!",
    "explanationHtml": "<strong>Inverted Dropout</strong>은 테스트 시 별도 곱셈 없이 그대로 쓸 수 있도록 훈련 시 살아남은 뉴런을 <code>1/(1-p) = 1/0.8 = 1.25</code>배 키웁니다. 마스크 적용 후 <code>[2.0, 0, 0, 8.0] × 1.25 = <strong>[2.5, 0.0, 0.0, 10.0]</strong></code>이 됩니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[중·응용] EP.10 응용",
    "stemHtml": "배치 정규화(BatchNorm) 층에서 한 뉴런에 들어온 미니배치 4개 입력이 <code>[0, 0, 4, 4]</code>이다. 수치 안정화 상수 <code>ε = 0</code>, 학습 파라미터 <code>γ = 2</code>, <code>β = 1</code>일 때, 입력값 <code>4</code>에 대한 배치 정규화 출력값은?",
    "choices": [
      "1",
      "2",
      "4",
      "3"
    ],
    "answer": 3,
    "okMsg": "평균 μ=2, 분산 σ²=4(표준편차 2) → 정규화 값 (4-2)/2 = 1 → γ(1)+β = 2(1)+1 = 3!",
    "explanationHtml": "미니배치 평균 <code>μ = (0+0+4+4)/4 = 2</code>, 분산 <code>σ² = ((4+4+4+4)/4) = 4</code>(표준편차 <code>σ = 2</code>). 정규화 값 <code>x̂ = (4 - 2)/2 = 1</code>이며, 최종 출력은 <code>γ x̂ + β = 2×1 + 1 = <strong>3</strong></code>입니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[상·심화] EP.10 심화",
    "stemHtml": "<strong>Adam</strong> 옵티마이저가 1차·2차 모멘트 추정치 <code>m_t, v_t</code>를 그대로 쓰지 않고 <code>m̂_t = m_t / (1 - β_1^t)</code>, <code>v̂_t = v_t / (1 - β_2^t)</code>로 <strong>편향 보정(Bias Correction)</strong>을 수행하는 근본적 이유는?",
    "choices": [
      "모멘트 초기값이 0이고 β_1, β_2가 1에 가까워 학습 극초반에 m_t, v_t가 0 쪽으로 과소추정되는 편향을 보정하기 위해",
      "학습 후반부(t → ∞)에 분모를 0으로 만들어 가중치 업데이트를 강제로 중단하기 위해",
      "기울기의 부호를 양수로 강제 변환하여 경사상승법으로 바꾸기 위해",
      "배치 크기가 홀수일 때 발생하는 메모리 정렬 오류를 막기 위해"
    ],
    "answer": 0,
    "okMsg": "m_0=0, v_0=0 초기화와 큰 β(0.9, 0.999) 때문에 생기는 초반 0-편향을 1/(1-β^t)로 보정합니다!",
    "explanationHtml": "예를 들어 <code>t=1, β_2=0.999</code>이면 <code>v_1 = 0.001 g_1²</code>로 실제 기울기 제곱보다 1,000배 작게 추정됩니다. 이를 <code>1 - β_2^1 = 0.001</code>로 나누어 주어야 초반 스텝이 올바른 스케일로 동작하며, <code>t</code>가 커지면 <code>1 - β^t → 1</code>이 되어 보정 효과는 자연히 사라집니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[상·심화] EP.10 심화",
    "stemHtml": "<strong>배치 정규화(Batch Normalization)</strong>의 훈련·추론 동작 차이와 한계에 대한 설명으로 가장 옳은 것은?",
    "choices": [
      "추론 시에도 테스트 샘플 1개마다 미니배치 평균과 분산을 실시간으로 계산해 정규화해야 한다.",
      "추론 시 이동평균·분산을 쓰며, 배치가 작으면 오차가 커져 LayerNorm 등을 쓴다.",
      "배치 정규화를 적용하면 내부 정규화 효과가 중복되므로 가중치 감쇠나 드롭아웃을 함께 쓸 수 없다.",
      "훈련 미니배치 크기가 1일 때 개별 샘플의 분산 추정 정확도가 가장 높아져 성능이 극대화된다."
    ],
    "answer": 1,
    "okMsg": "추론 시 이동평균·이동분산 고정 사용 + 극소 배치 한계(→ LayerNorm/GroupNorm 대안) 정확!",
    "explanationHtml": "테스트 시 샘플이 1개씩 들어올 수 있으므로 훈련 중 모아둔 <strong>이동평균·이동분산</strong>으로 정규화합니다. 또한 훈련 배치 크기가 너무 작으면 미니배치 통계의 잡음이 커지므로, 메모리 제약으로 작은 배치를 써야 할 때는 배치 축에 의존하지 않는 <strong>LayerNorm</strong>이나 <strong>GroupNorm</strong>이 대안이 됩니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "CNN에서 스트라이드 <code>S = 1</code>이고 홀수 크기 필터 <code>F × F</code>를 적용할 때, 출력 특징맵의 공간 크기를 입력과 동일하게 유지하는 <strong>Same Padding</strong>의 패딩 크기 <code>P</code>는?",
    "choices": [
      "P = F",
      "P = (F - 1) / 2",
      "P = 2F + 1",
      "P = F²"
    ],
    "answer": 1,
    "okMsg": "H_out = H + 2P - F + 1 = H가 되려면 2P = F - 1 → P = (F - 1) / 2!",
    "explanationHtml": "<code>S = 1</code>일 때 <code>H_out = H + 2P - F + 1 = H</code>를 풀면 <code>P = (F - 1) / 2</code>입니다. 예컨대 <code>3×3</code> 필터는 <code>P = 1</code>, <code>5×5</code> 필터는 <code>P = 2</code>가 Same Padding입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "CNN에서 특정 층의 출력 특징맵 한 픽셀(뉴런)이 원본 입력 이미지에서 실제로 보고 영향을 받는 공간 영역의 크기를 무엇이라 하는가?",
    "choices": [
      "수용 영역 (Receptive Field)",
      "배치 크기 (Batch Size)",
      "잠재 공간 (Latent Space)",
      "할인율 (Discount Factor)"
    ],
    "answer": 0,
    "okMsg": "층이 깊어지고 풀링·합성곱이 쌓일수록 넓어지는 입력 관측 범위 = 수용 영역(Receptive Field)!",
    "explanationHtml": "<strong>수용 영역(Receptive Field)</strong>은 얕은 층에서는 작아 국소 엣지를 보지만, 층을 거듭할수록 넓어져 깊은 층에서는 객체 전체의 구조를 포착하게 됩니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "CNN의 <strong>최대 풀링(Max Pooling)</strong>과 <strong>평균 풀링(Average Pooling)</strong>의 특성 비교로 가장 옳은 것은?",
    "choices": [
      "평균 풀링은 커널 가중치를 별도로 학습하므로 최대 풀링보다 학습 파라미터 수가 2배 많다.",
      "최대 풀링은 풀링 윈도우 내 모든 활성화 값을 합산해 0으로 정규화하는 차원 축소 연산이다.",
      "최대 풀링은 강한 특징을 강조하고, 평균 풀링은 영역 전체 배경 정보를 부드럽게 요약한다.",
      "평균 풀링은 공간 크기뿐 아니라 입력 특징맵의 채널 수까지 1개로 합쳐 버리는 연산이다."
    ],
    "answer": 2,
    "okMsg": "둘 다 학습 파라미터는 0개이며, Max는 강한 특징 보존, Avg는 전체 평균 요약에 강점이 있습니다!",
    "explanationHtml": "<strong>Max Pooling</strong>은 특정 패턴의 존재 여부(최대 활성화)를 뚜렷하게 유지해 중간 특징 추출에 널리 쓰이며, <strong>Average Pooling</strong>은 공간 정보를 부드럽게 요약해 마지막 전역 평균 풀링(GAP) 등에 자주 쓰입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "CNN의 핵심 원리인 <strong>가중치 공유(Weight Sharing)</strong>가 의미하는 바로 가장 적절한 것은?",
    "choices": [
      "훈련 데이터와 테스트 데이터의 레이블을 공유한다.",
      "하나의 합성곱 커널이 입력 이미지의 모든 공간 위치를 슬라이딩하며 동일한 가중치를 재사용한다.",
      "모든 합성곱 층이 전부 같은 가중치 행렬 하나만 사용한다.",
      "드롭아웃과 배치 정규화가 같은 파라미터를 공유한다."
    ],
    "answer": 1,
    "okMsg": "같은 필터가 이미지 전역을 훑으며 가중치를 공유 → 파라미터 급감 + 이동 등변성(Translation Equivariance)!",
    "explanationHtml": "고양이 귀가 이미지 왼쪽 위에 있든 오른쪽 아래에 있든 동일한 커널로 탐지할 수 있는 이유가 바로 <strong>가중치 공유</strong>이며, MLP 대비 파라미터 수를 수백~수천 배 줄여 줍니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "입력 특징맵의 크기가 <code>H × W × C_in</code>(채널 수 <code>C_in</code>)일 때, 2D 합성곱 층에서 <strong>필터 1개</strong>의 실제 형태와 출력 생성 방식으로 옳은 것은?",
    "choices": [
      "필터 1개의 크기는 F × F × 1이며 입력 특징맵의 첫 번째 채널에만 독립적으로 적용된다.",
      "필터 1개의 크기는 H × W × 1이며 입력 특징맵 전체를 1차원 벡터로 펼쳐 내적 연산을 수행한다.",
      "필터 1개가 입력 채널마다 따로 적용되어 C_in개의 출력 채널을 각각 독립적으로 만들어 낸다.",
      "필터 1개는 F × F × C_in 크기이며 모든 채널 결과를 합산해 출력 1개 채널을 만든다."
    ],
    "answer": 3,
    "okMsg": "필터 1개 = (F × F × C_in) 3D 텐서 → 채널 합산(+편향)으로 출력 채널 1개 생성!",
    "explanationHtml": "2D 합성곱이라 부르는 이유는 필터가 가로·세로 2차원으로만 슬라이딩하기 때문이며, 필터 자체의 깊이는 반드시 입력 채널 수 <code>C_in</code>과 일치해야 합니다. 출력 채널 수 <code>C_out</code>은 곧 필터 개수와 같습니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[중·응용] EP.11 응용",
    "stemHtml": "입력 영상 크기가 <code>32 × 32</code>이고, 필터 크기 <code>F = 5</code>, 패딩 <code>P = 2</code>, 스트라이드 <code>S = 2</code>인 합성곱 층을 통과한 출력 특징맵의 공간 크기(<code>H_out × W_out</code>)는?",
    "choices": [
      "16 × 16",
      "15 × 15",
      "17 × 17",
      "32 × 32"
    ],
    "answer": 0,
    "okMsg": "⌊(32 + 2×2 - 5) / 2⌋ + 1 = ⌊31 / 2⌋ + 1 = 15 + 1 = 16 → 16 × 16!",
    "explanationHtml": "출력 크기 공식 <code>⌊(H + 2P - F) / S⌋ + 1</code>에 대입하면 <code>⌊(32 + 4 - 5) / 2⌋ + 1 = ⌊31 / 2⌋ + 1 = 15 + 1 = <strong>16</strong></code>이므로 <strong>16 × 16</strong>입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[중·응용] EP.11 응용",
    "stemHtml": "입력 채널 수 <code>C_in = 16</code>인 특징맵에 크기 <code>3 × 3</code> 필터를 <code>32</code>개 적용하는 2D 합성곱 층(각 필터마다 편향 1개 포함)의 총 학습 파라미터 수는?",
    "choices": [
      "4,608",
      "4,640",
      "2,320",
      "512"
    ],
    "answer": 1,
    "okMsg": "(3 × 3 × 16 + 1) × 32 = 145 × 32 = 4,640개!",
    "explanationHtml": "필터 1개의 가중치 수는 <code>3 × 3 × 16 = 144</code>개이고 편향 1개를 더하면 <code>145</code>개입니다. 필터가 32개이므로 총 파라미터 수는 <code>145 × 32 = <strong>4,640</strong></code>개입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[중·응용] EP.11 응용",
    "stemHtml": "단일 채널 <code>3 × 3</code> 입력 패치 <code>[[1, 0, 2], [0, 3, 1], [2, 1, 0]]</code>에 수직 엣지 필터 <code>[[1, 0, -1], [1, 0, -1], [1, 0, -1]]</code>을 적용하고 편향 <code>b = 1</code>을 더한 합성곱 출력값은?",
    "choices": [
      "0",
      "-1",
      "1",
      "3"
    ],
    "answer": 2,
    "okMsg": "각 행 내적 (1-2) + (0-1) + (2-0) = 0, 여기에 편향 +1을 더하면 최종 출력 1!",
    "explanationHtml": "원소별 곱의 합: 1행 <code>1(1)+0(0)+2(-1) = -1</code>, 2행 <code>0(1)+3(0)+1(-1) = -1</code>, 3행 <code>2(1)+1(0)+0(-1) = +2</code>. 합계 <code>-1 - 1 + 2 = 0</code>에 편향 <code>b = 1</code>을 더해 <strong>1</strong>입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "어느 회귀 모델의 실제값 <code>y = [2, 4, 6, 8]</code>과 예측값 <code>ŷ = [3, 3, 7, 7]</code>에 대해 <strong>평균제곱오차(MSE)</strong>, <strong>평균절대오차(MAE)</strong>, <strong>결정계수(R²)</strong>를 순서대로 바르게 구한 것은?",
    "choices": [
      "MSE = 4.0, MAE = 1.0, R² = 0.80",
      "MSE = 1.0, MAE = 1.0, R² = 0.80",
      "MSE = 1.0, MAE = 1.0, R² = 0.20",
      "MSE = 1.0, MAE = 2.0, R² = 0.75"
    ],
    "answer": 1,
    "okMsg": "잔차 모두 ±1 → MSE=1, MAE=1, SSE=4, SST=20 → R² = 1 - 4/20 = 0.80!",
    "explanationHtml": "• 잔차 <code>y - ŷ = [-1, +1, -1, +1]</code><br>• <strong>MAE</strong> = <code>(1+1+1+1)/4 = 1.0</code>, <strong>MSE</strong> = <code>(1+1+1+1)/4 = 1.0</code><br>• 실제값 평균 <code>ȳ = 5</code>이므로 <code>SST = (2-5)²+(4-5)²+(6-5)²+(8-5)² = 9+1+1+9 = 20</code>, <code>SSE = 4</code><br>• <strong>R²</strong> = <code>1 - SSE/SST = 1 - 4/20 = 0.80</code>"
  },
  {
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "어떤 선형회귀 모델의 기본 평균제곱오차 <code>MSE = 2.0</code>, 학습된 가중치 벡터 <code>w = [2, -3, 1]</code>, 정규화 계수 <code>λ = 0.5</code>이다. <strong>L1 정규화(Lasso) 총 손실</strong> <code>MSE + λΣ|w_i|</code>과 <strong>L2 정규화(Ridge) 총 손실</strong> <code>MSE + λΣw_i²</code>을 순서대로 바르게 계산한 것은?",
    "choices": [
      "Lasso = 5.0, Ridge = 7.0",
      "Lasso = 3.0, Ridge = 9.0",
      "Lasso = 5.0, Ridge = 9.0",
      "Lasso = 8.0, Ridge = 16.0"
    ],
    "answer": 2,
    "okMsg": "L1: 2.0 + 0.5×(2+3+1) = 5.0 / L2: 2.0 + 0.5×(4+9+1) = 9.0!",
    "explanationHtml": "• L1 노름 합: <code>|2| + |-3| + |1| = 6</code> → Lasso 손실 = <code>2.0 + 0.5 × 6 = 5.0</code><br>• L2 제곱합: <code>2² + (-3)² + 1² = 4 + 9 + 1 = 14</code> → Ridge 손실 = <code>2.0 + 0.5 × 14 = 9.0</code>",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "손실함수가 <code>L(w) = (w - 5)²</code>이고 초기 가중치 <code>w₀ = 1</code>, 학습률 <code>η = 0.25</code>일 때, 표준 경사하강법(<code>w_{t+1} = w_t - η · dL/dw</code>)을 <strong>2스텝</strong> 수행한 뒤의 가중치 <code>w₂</code>는?",
    "choices": [
      "4",
      "3",
      "4.5",
      "5"
    ],
    "answer": 0,
    "okMsg": "1스텝: 1 - 0.25×(-8) = 3 → 2스텝: 3 - 0.25×(-4) = 4!",
    "explanationHtml": "도함수는 <code>dL/dw = 2(w - 5)</code>입니다.<br>• <strong>1스텝</strong>: <code>g₀ = 2(1 - 5) = -8</code> → <code>w₁ = 1 - 0.25 × (-8) = 3</code><br>• <strong>2스텝</strong>: <code>g₁ = 2(3 - 5) = -4</code> → <code>w₂ = 3 - 0.25 × (-4) = 4</code>",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[워크북·계산] 10강 계산",
    "stemHtml": "모멘텀(Momentum) 경사하강법의 갱신식이 <code>v_t = βv_{t-1} + g_t</code>, <code>w_t = w_{t-1} - ηv_t</code>로 주어졌다. 초기값 <code>w₀ = 10</code>, <code>v₀ = 0</code>, 모멘텀 계수 <code>β = 0.5</code>, 학습률 <code>η = 0.1</code>이고, 1~2스텝의 기울기가 모두 <code>g₁ = 4</code>, <code>g₂ = 4</code>일 때 2스텝 후의 가중치 <code>w₂</code>는?",
    "choices": [
      "9.2",
      "9.4",
      "9.6",
      "9.0"
    ],
    "answer": 3,
    "okMsg": "1스텝: v₁=4, w₁=9.6 → 2스텝: v₂=0.5(4)+4=6, w₂=9.6-0.6=9.0!",
    "explanationHtml": "• <strong>1스텝</strong>: <code>v₁ = 0.5(0) + 4 = 4</code>, <code>w₁ = 10 - 0.1(4) = 9.6</code><br>• <strong>2스텝</strong>: <code>v₂ = 0.5(4) + 4 = 6</code>, <code>w₂ = 9.6 - 0.1(6) = 9.0</code><br>일반 경사하강법(<code>9.2</code>)보다 관성이 누적되어 더 빠르게 이동합니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "로지스틱 회귀 모델에서 어떤 입력 샘플의 선형 결합값이 <code>z = 0</code>이고 실제 레이블이 <code>y = 1</code>일 때, <strong>시그모이드 예측확률 <code>p = σ(z)</code></strong>, <strong>오즈(Odds = <code>p / (1-p)</code>)</strong>, 그리고 밑이 2인 <strong>이진 교차엔트로피 손실</strong> <code>-[y log₂ p + (1-y) log₂(1-p)]</code>을 순서대로 바르게 구한 것은?",
    "choices": [
      "p = 0.5, Odds = 0.5, 손실 = 0.5",
      "p = 0.0, Odds = 0, 손실 = 1.0",
      "p = 0.5, Odds = 1, 손실 = 1.0",
      "p = 0.5, Odds = 1, 손실 = 0.0"
    ],
    "answer": 2,
    "okMsg": "σ(0) = 1/(1+e⁰) = 0.5, Odds = 0.5/0.5 = 1, BCE = -log₂(0.5) = 1.0!",
    "explanationHtml": "• <strong>시그모이드</strong>: <code>p = 1 / (1 + e⁻⁰) = 1 / 2 = 0.5</code><br>• <strong>오즈(Odds)</strong>: <code>p / (1 - p) = 0.5 / 0.5 = 1</code> (로짓 <code>ln(Odds) = 0 = z</code>)<br>• <strong>이진 교차엔트로피(밑 2)</strong>: <code>-1 × log₂(0.5) = -(-1) = 1.0</code>"
  },
  {
    "source": "[워크북·계산] 8강 계산",
    "stemHtml": "선형 서포트 벡터 머신(SVM)의 결정경계가 가중치 <code>w = (3, 4)</code>, 편향 <code>b = -10</code>으로 학습되었다. 이 SVM의 <strong>마진 폭(<code>2 / ‖w‖</code>)</strong>과 새로운 데이터 <code>x = (2, 2)</code>에 대한 <strong>결정함수 값(<code>w^T x + b</code>) 및 분류 판정</strong>으로 옳은 것은?",
    "choices": [
      "마진 폭 = 0.2, f(x) = +4 (양성 클래스 +1)",
      "마진 폭 = 0.4, f(x) = +4 (양성 클래스 +1)",
      "마진 폭 = 0.4, f(x) = -4 (음성 클래스 -1)",
      "마진 폭 = 2.5, f(x) = +4 (양성 클래스 +1)"
    ],
    "answer": 1,
    "okMsg": "‖w‖ = √(3²+4²) = 5 → 마진 폭 = 2/5 = 0.4, f(2,2) = 6+8-10 = +4 > 0 (+1)!",
    "explanationHtml": "• 가중치 노름: <code>‖w‖ = √(3² + 4²) = √25 = 5</code> → 마진 폭 = <code>2 / 5 = 0.4</code><br>• 결정함수: <code>f(x) = 3(2) + 4(2) - 10 = 6 + 8 - 10 = +4 &gt; 0</code>이므로 양성(<code>+1</code>)으로 분류합니다.",
    "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "[워크북·계산] 8강 계산",
    "stemHtml": "SVM에서 2차 다항식 커널 함수가 <code>K(x, y) = (x·y + 1)²</code>로 정의되어 있다. 두 입력 벡터 <code>x = (1, 2)</code>, <code>y = (2, 1)</code>에 대한 커널 함수값 <code>K(x, y)</code>는?",
    "choices": [
      "25",
      "16",
      "9",
      "5"
    ],
    "answer": 0,
    "okMsg": "x·y = 1×2 + 2×1 = 4 → K(x, y) = (4 + 1)² = 25!",
    "explanationHtml": "먼저 두 벡터의 내적을 구하면 <code>x·y = (1 × 2) + (2 × 1) = 4</code>입니다. 이를 커널 식에 대입하면 <code>K(x, y) = (4 + 1)² = 5² = 25</code>가 됩니다.",
    "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "[워크북·계산] 7강 계산",
    "stemHtml": "총 16개의 샘플(양성 8, 음성 8)로 이루어진 루트 노드 <code>S</code>를 속성 <code>A</code>의 값에 따라 다음 3개의 자식 노드로 분할했다. 이때 <strong>루트 엔트로피 <code>H(S)</code></strong>와 속성 <code>A</code>의 <strong>정보이득 <code>IG(S, A)</code></strong>는?<br><br>• <code>A = 1</code>: 4개 (양성 4, 음성 0)<br>• <code>A = 2</code>: 4개 (양성 0, 음성 4)<br>• <code>A = 3</code>: 8개 (양성 4, 음성 4)",
    "choices": [
      "H(S) = 1.0, IG(S, A) = 1.0",
      "H(S) = 0.5, IG(S, A) = 0.5",
      "H(S) = 1.0, IG(S, A) = 0.25",
      "H(S) = 1.0, IG(S, A) = 0.5"
    ],
    "answer": 3,
    "okMsg": "H(S)=1.0, 분할 후 가중 엔트로피 = (4/16)×0 + (4/16)×0 + (8/16)×1 = 0.5 → IG = 0.5!",
    "explanationHtml": "• <code>H(S) = -(0.5 log₂ 0.5 + 0.5 log₂ 0.5) = 1.0</code><br>• 자식 노드 엔트로피: <code>H(A=1) = 0</code>, <code>H(A=2) = 0</code>, <code>H(A=3) = 1.0</code><br>• 조건부 엔트로피: <code>(4/16)×0 + (4/16)×0 + (8/16)×1.0 = 0.5</code><br>• <strong>정보이득</strong>: <code>IG(S, A) = 1.0 - 0.5 = 0.5</code>",
    "explainDiagram": "ml_ensemble_tree"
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
    "explanationHtml": "각 게이트는 시그모이드(<code>0~1</code>) 출력을 곱해 정보의 통과 비율을 조절합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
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
    "explanationHtml": "<strong>GRU</strong>는 파라미터 수가 LSTM보다 적어 빠르면서도 유사한 성능을 보입니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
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
    "explanationHtml": "개체명 인식, 감성 분석, 빈칸 채우기 등 전체 문장이 주어지는 과제에서 매우 강력합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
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
    "explanationHtml": "시퀀스 입출력 조합에 따라 1:1, 1:N, N:1, N:M 구조로 유연하게 설계합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "RNN 계열 모델이 트랜스포머(Transformer)에 비해 대규모 학습에서 속도상 불리한 근본적 구조 원인은?",
    "choices": [
      "이전 시점 h_{t-1} 뒤에 h_t를 계산해야 해 시퀀스 축 병렬 처리가 어렵기 때문이다.",
      "셀프 어텐션과 달리 순환 신경망은 행렬 곱셈 연산을 쓰지 않고 스칼라 루프만 수행하기 때문이다.",
      "입력 시퀀스의 길이를 사전학습 단계에서 고정된 상수로 제한해야만 역전파가 가능하기 때문이다.",
      "순환 연결 구조는 CUDA 커널로 구현할 수 없어 GPU 가속 없이 CPU에서만 실행되기 때문이다."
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
    "explanationHtml": "<strong>AlexNet</strong>은 기존 전통 비전 기법을 큰 격차로 누르며 딥러닝 시대를 열었습니다.",
    "explainDiagram": "ml_mlp_act"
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
    "explanationHtml": "<strong>GoogLeNet</strong>은 1×1 합성곱으로 차원을 줄여 연산 효율을 극대화했습니다.",
    "explainDiagram": "ml_cnn_pool"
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
    "explanationHtml": "<strong>ResNet</strong>의 스킵 연결은 역전파 시 기울기가 막힘없이 앞층으로 흐르는 고속도로 역할을 합니다.",
    "explainDiagram": "ml_backprop_opt"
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
    "explanationHtml": "<strong>YOLO(You Only Look Once)</strong>는 영역 제안 단계를 없애 실시간 영상 탐지를 구현했습니다.",
    "explainDiagram": "ml_cnn_pool"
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
    "explanationHtml": "IoU 임계치(예: 0.5 이상)를 기준으로 객체 탐지 성공 여부를 판정해 mAP를 계산합니다.",
    "explainDiagram": "ml_cnn_pool"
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
    "explanationHtml": "<strong>Word2Vec(CBOW, Skip-gram)</strong>은 주변 문맥을 이용해 단어 간 의미·방향 관계(예: <code>왕 - 남자 + 여자 ≈ 여왕</code>)를 학습합니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "기계 번역처럼 가변 길이 입력 시퀀스를 가변 길이 출력 시퀀스로 변환하기 위해, 인코더가 입력을 하나의 고정 크기 문맥 벡터(Context Vector)로 압축하고 디코더가 이를 풀어내는 구조는?",
    "choices": [
      "Seq2Seq (인코더-디코더 아키텍처)",
      "K-평균 군집화 (K-Means Clustering)",
      "랜덤 포레스트 (Random Forest Ensemble)",
      "단층 퍼셉트론 (Single-Layer Perceptron)"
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
    "explanationHtml": "<strong>어텐션</strong>은 긴 문장 번역 품질을 비약적으로 끌어올렸고 트랜스포머의 핵심 엔진이 되었습니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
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
    "explanationHtml": "<strong>트랜스포머</strong>는 문장 내 모든 토큰 쌍의 관계를 한 번에 병렬 계산하며 현대 LLM의 표준 기반이 되었습니다.",
    "explainDiagram": "ml_cnn_pool"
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
    "explanationHtml": "<code>√d_k</code>로 나누는 이유는 차원이 커질 때 내적값이 폭증해 소프트맥스 기울기가 소실되는 것을 막기 위해서입니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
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
    "explanationHtml": "<strong>위치 인코딩</strong>이 없으면 트랜스포머는 단어 순서를 구별하지 못하는 단순 집합(Bag of Words)이 됩니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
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
    "explanationHtml": "BERT는 빈칸(Mask) 예측으로 양방향 문맥을 학습하고, GPT는 이전 토큰들로 다음 토큰을 예측하며 생성 능력을 키웁니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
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
    "explanationHtml": "각 헤드가 서로 다른 부분 공간에서 어텐션을 계산한 뒤 결합(Concat)합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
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
      "인컨텍스트 러닝 (In-Context Learning)",
      "시간을 통한 오류 역전파 (BPTT Training)",
      "계층적 K-평균 군집화 (Hierarchical K-Means)",
      "비용복잡도 사후 가지치기 (Post-Pruning)"
    ],
    "answer": 0,
    "okMsg": "가중치 업데이트 없이 프롬프트 문맥만으로 과제 적응 = In-Context Learning!",
    "explanationHtml": "대규모 사전학습으로 창발된 LLM의 대표적 능력입니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "지도학습·비지도학습과 구별되는 <strong>강화학습(Reinforcement Learning)</strong>의 핵심 메커니즘으로 올바른 것은?",
    "choices": [
      "에이전트가 환경과 상호작용하며 누적 보상을 최대화하는 최적 정책을 학습한다.",
      "모든 상태-행동 쌍마다 사람이 정답 행동 레이블을 사전에 100% 제공해 지도 학습한다.",
      "보상 신호나 레이블 없이 입력 상태 데이터의 공분산과 주성분 분산만 최대화한다.",
      "시간에 따른 상태 전이를 무시하고 정적인 단일 시점 입력을 클래스별로 분류한다."
    ],
    "answer": 0,
    "okMsg": "에이전트 ↔ 환경 상호작용(상태·행동·보상) → 장기 누적 보상 최대화 정책 학습!",
    "explanationHtml": "강화학습은 즉각적 정답 대신 지연될 수 있는 <strong>보상(Reward)</strong> 신호를 통해 최적 행동 전략을 찾습니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습 문제를 수학적으로 정식화할 때, 다음 상태로의 전이 확률이 과거 전체 역사가 아니라 <strong>오직 현재 상태와 현재 행동에만 의존</strong>한다는 마르코프 성질을 가정한 모델은?",
    "choices": [
      "마르코프 결정 과정 (MDP, Markov Decision Process)",
      "선형 합동 난수 생성 모델 (Linear Congruential Model)",
      "가우시안 혼합 밀도 모델 (Gaussian Mixture Model)",
      "최소제곱 정규방정식 모델 (Normal Equation Model)"
    ],
    "answer": 0,
    "okMsg": "강화학습의 수학적 뼈대 = MDP (S, A, P, R, γ)!",
    "explanationHtml": "<strong>MDP</strong>는 상태(S), 행동(A), 전이확률(P), 보상(R), 할인율(γ)의 5요소로 구성됩니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습의 누적 보상 <code>G_t = R_{t+1} + γ R_{t+2} + γ² R_{t+3} + ...</code>에서 <strong>할인율 <code>γ ∈ [0, 1]</code></strong>의 의미를 바르게 설명한 것은?",
    "choices": [
      "0에 가까울수록 즉각적 보상을 중시하고, 1에 가까울수록 먼 미래의 장기 보상을 중시한다.",
      "0에 가까울수록 먼 미래의 장기 보상을 중시하고, 1에 가까울수록 즉각적 보상만 중시한다.",
      "할인율 γ는 보상 발산을 막기 위해 음수 구간(-1, 0)에서만 선택해야 하는 감쇠 계수다.",
      "할인율 γ는 에이전트가 환경 내에서 한 타임스텝당 이동할 수 있는 최대 속도를 의미한다."
    ],
    "answer": 0,
    "okMsg": "γ → 0 (당장 눈앞 보상 우선) / γ → 1 (장기적 미래 보상 중시)!",
    "explanationHtml": "할인율 <code>γ</code>는 미래 보상의 현재 가치를 조절하고 무한 에피소드에서 반환값이 수렴하도록 돕습니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 현재까지 알고 있는 최선의 행동을 선택하는 <strong>활용(Exploitation)</strong>과, 더 좋은 보상이 숨어 있을지 모르는 새로운 행동을 시도하는 <strong>탐험(Exploration)</strong>의 균형을 맞추는 대표 기법은?",
    "choices": [
      "입실론-그리디 (ε-greedy) 정책",
      "제로 패딩",
      "드롭아웃",
      "배치 정규화"
    ],
    "answer": 0,
    "okMsg": "확률 ε로 무작위 탐험, 확률 1-ε로 현재 최선 행동 활용 = ε-greedy!",
    "explanationHtml": "학습 초반에는 <code>ε</code>을 크게 해 넓게 탐험하고, 학습이 진행될수록 <code>ε</code>을 점차 줄여 최적 정책에 수렴합니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 특정 상태 <code>s</code>가 주어졌을 때 어떤 행동 <code>a</code>를 선택할지 결정해 주는 에이전트의 행동 전략(함수 <code>π(a|s)</code>)을 무엇이라 하는가?",
    "choices": [
      "정책 (Policy, π)",
      "보상 (Reward)",
      "할인율 (Discount Factor)",
      "환경 (Environment)"
    ],
    "answer": 0,
    "okMsg": "상태 → 행동 매핑 전략 = 정책(Policy) π!",
    "explanationHtml": "강화학습의 최종 목표는 기대 누적 보상을 최대화하는 <strong>최적 정책 <code>π*</code></strong>를 찾는 것입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 <strong>상태 가치함수 <code>V(s)</code></strong>와 <strong>행동 가치함수 <code>Q(s, a)</code></strong>의 차이는?",
    "choices": [
      "V(s)는 상태 s의 기대 누적 보상, Q(s, a)는 상태 s에서 행동 a를 취할 때의 기대 누적 보상이다.",
      "V(s)와 Q(s, a)는 동일한 기대 보상을 나타내며 단지 표기 관례상 정책 평가와 제어에서 이름을 달리 쓴다.",
      "Q(s, a)는 현재 상태 s의 정보를 배제하고 행동 a 자체의 평균 보상만 추정하는 단순화된 가치함수다.",
      "V(s)는 미래 할인 보상을 제외하고 현재 상태 s에서 즉시 얻는 1스텝 보상 R_{t+1}의 기댓값만을 뜻한다."
    ],
    "answer": 0,
    "okMsg": "V(s) = 이 상태가 얼마나 좋은가 / Q(s, a) = 이 상태에서 이 행동이 얼마나 좋은가!",
    "explanationHtml": "<code>Q(s, a)</code>를 알면 환경의 전이 모델을 몰라도 <code>argmax_a Q(s, a)</code>로 바로 최적 행동을 고를 수 있습니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "미로 찾기 강화학습에서 목표 지점에 도달했을 때 큰 양의 보상을 주고 매 이동 스텝마다 작은 음의 보상(예: <code>-1</code>)을 주는 설계의 의도는?",
    "choices": [
      "에이전트가 불필요하게 맴돌지 않고 최소 스텝(최단 경로)으로 목표에 도달하도록 유도하기 위해서다.",
      "에이전트가 목표 지점에 너무 빨리 도달하지 않고 미로 내부를 최대한 오래 탐색하도록 유도하기 위해서다.",
      "누적 보상이 양수로 커지는 것을 막아 할인율 γ를 0으로 설정한 것과 동일한 효과를 얻기 위해서다.",
      "음의 보상을 통해 방문하지 않은 상태 공간을 자동으로 제거하고 MDP 상태 수를 축소하기 위해서다."
    ],
    "answer": 0,
    "okMsg": "매 스텝 -1 페널티 → 빨리 탈출할수록 손실 최소화 → 자연스럽게 최단 경로 학습!",
    "explanationHtml": "보상 함수(Reward Shaping) 설계에 따라 에이전트의 학습 행동이 극적으로 달라집니다.",
    "explainDiagram": "ml_rl_dqn"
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
    "explanationHtml": "미로 탈출이나 아타리 게임 한 판이 하나의 <strong>에피소드</strong>에 해당합니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 <strong>지연된 보상(Delayed Reward / 신용 할당 문제)</strong>이 학습을 어렵게 만드는 이유는?",
    "choices": [
      "보상이 여러 스텝 뒤에 주어져 앞선 행동 중 어느 것이 결정적이었는지 판단하기 어렵기 때문이다.",
      "매 스텝마다 주어지는 즉각적 보상 크기가 지나치게 커서 가치함수가 무한대로 빠르게 발산하기 때문이다.",
      "보상이 도착하기 전까지 에이전트가 다음 행동을 선택하지 못하고 대기해야 해 탐험이 멈추기 때문이다.",
      "지연된 보상 환경에서는 마르코프 성질이 깨져 전체 에피소드가 단일 상태 하나로 축소되기 때문이다."
    ],
    "answer": 0,
    "okMsg": "바둑 200수 끝에 승리했을 때 어느 수가 결정타였는지 역추적하는 Credit Assignment 문제!",
    "explanationHtml": "가치함수와 시간차(TD) 학습·벨만 방정식이 미래 보상을 앞선 상태·행동으로 역전파해 이 문제를 풉니다.",
    "explainDiagram": "ml_rl_dqn"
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
    "explanationHtml": "단순 기술통계 계산은 강화학습이 아닌 기초 통계 처리입니다.",
    "explainDiagram": "ml_rl_dqn"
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
      "보상과 다음 상태 최선 가치로 구한 시간차 타깃(TD Target)",
      "현재 상태의 손실함수를 정책 파라미터로 편미분한 정책 경사 벡터",
      "에이전트가 무작위 탐험 행동을 선택할 확률을 결정하는 ε-감쇠 계수",
      "경험 리플레이 버퍼에서 한 번에 추출해 학습하는 미니배치 샘플 크기"
    ],
    "answer": 0,
    "okMsg": "타깃(r + γ max Q(s',a'))과 현재 추정치(Q(s,a))의 오차(TD Error)만큼 α 비율로 갱신!",
    "explanationHtml": "Q-학습은 행동 선택 정책(<code>ε-greedy</code>)과 무관하게 다음 상태의 최댓값 <code>max Q</code>를 사용하는 <strong>오프-폴리시(Off-policy)</strong> 시간차 학습입니다."
  },
  {
    "source": "[상·심화] EP.11 심화",
    "stemHtml": "입출력 채널 수가 모두 <code>C</code>로 같고 스트라이드 <code>S = 1</code>일 때, <strong><code>3 × 3</code> 합성곱 2층을 연속 적층</strong>하는 설계가 <strong><code>5 × 5</code> 합성곱 1층</strong>보다 현대 CNN에서 선호되는 이유(편향 제외)로 옳은 것은?",
    "choices": [
      "수용 영역은 5×5로 같지만 파라미터가 25C²에서 18C²로 줄고 비선형성이 한 번 더 추가된다.",
      "수용 영역이 9×9로 확장되면서 파라미터 수도 25C²에서 50C²로 2배 늘어 표현력이 커지기 때문이다.",
      "3×3 필터 2층은 제로 패딩을 적용하지 않더라도 출력 특징맵의 공간 크기가 줄어들지 않기 때문이다.",
      "5×5 이상의 큰 합성곱 커널은 현대 GPU의 텐서 코어 구조에서 병렬 연산이 지원되지 않기 때문이다."
    ],
    "answer": 0,
    "okMsg": "동일 5×5 수용 영역 + 파라미터 28% 절감(18C² vs 25C²) + 비선형성 1회 추가 = VGG 핵심 원리!",
    "explanationHtml": "<code>3×3</code> 합성곱을 2번 거치면 수용 영역은 <code>3 + (3 - 1) = 5</code>로 <code>5×5</code> 1층과 같습니다. 반면 파라미터 수는 <code>2 × (3×3×C²) = 18C²</code>로 <code>25C²</code>보다 28% 적고, 사이에 ReLU가 한 번 더 들어가 더 풍부한 비선형 결정함수를 학습합니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[상·심화] EP.11 심화",
    "stemHtml": "CNN에서 공간 해상도를 줄이는 <strong>풀링(Pooling)</strong> 대신 <strong>스트라이드 합성곱(Strided Convolution, 예: S=2)</strong>을 사용하는 현대 아키텍처의 관점으로 가장 적절한 것은?",
    "choices": [
      "스트라이드 합성곱은 학습 파라미터가 0개이므로 최대 풀링보다 연산량과 메모리를 적게 사용한다.",
      "최대 풀링은 미분이 불가능해 역전파를 수행할 수 없지만, 스트라이드 합성곱만 역전파가 가능하다.",
      "풀링은 축약 방식이 고정되지만, 스트라이드 합성곱은 다운샘플링 가중치 자체를 학습한다.",
      "스트라이드 합성곱을 적용하면 별도의 비선형 활성화 함수 없이도 다층 비선형 분류 경계를 형성한다."
    ],
    "answer": 2,
    "okMsg": "고정 규칙(Pooling) vs 학습 가능한 다운샘플링(Strided Conv)의 차이를 정확히 파악했습니다!",
    "explanationHtml": "풀링도 역전파(Max 위치로 기울기 전달 등)가 가능하지만 다운샘플링 방식이 고정되어 있습니다. 반면 <strong>스트라이드 합성곱</strong>은 어떤 공간 정보를 남길지 가중치로 학습할 수 있어 ResNet, 생성 모델 등에서 널리 활용됩니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "순환 신경망(RNN)이 입력 시퀀스의 모든 타임스텝 <code>t = 1, 2, …, T</code>에서 동일한 가중치 행렬 <code>W_xh, W_hh</code>를 공유하는 이유로 가장 옳은 것은?",
    "choices": [
      "가변 길이 시퀀스를 동일 모델로 처리하고, 파라미터를 줄여 시간 위치에 무관한 패턴을 일반화하기 위해",
      "각 타임스텝의 입력 벡터들이 서로 독립적인 확률분포를 따르도록 강제해 시계열 상관관계를 제거하기 위해",
      "시간 축을 따라 펼치는 역전파(BPTT) 연산을 생략하고 순전파 상태 갱신만으로 가중치를 학습하기 위해",
      "입력 시퀀스의 길이와 상관없이 출력 시퀀스의 길이를 단일 스칼라(길이 1)로 고정해 분류하기 위해"
    ],
    "answer": 0,
    "okMsg": "시간축 가중치 공유 → 가변 길이 시퀀스 처리 + 파라미터 절감 + 시간 이동 일반화!",
    "explanationHtml": "시점마다 별도 가중치를 두면 문장 길이가 바뀔 때마다 모델이 깨지고 파라미터가 폭증합니다. <strong>시간축 가중치 공유</strong> 덕분에 RNN은 임의 길이 시퀀스에서 동일한 문법·시계열 패턴을 학습할 수 있습니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "RNN의 BPTT 학습 중 기울기가 기하급수적으로 커져 가중치가 <code>NaN</code>으로 발산하는 <strong>기울기 폭발(Exploding Gradient)</strong>을 막기 위해 가장 널리 쓰이는 직접적 처방은?",
    "choices": [
      "옵티마이저의 초기 학습률을 10배 이상 키워 기울기 진동 구간을 빠르게 빠져나가게 한다.",
      "기울기 클리핑으로 기울기 노름이 임계값을 넘으면 크기만 축소한다.",
      "매 타임스텝마다 이전 시점에서 전달되는 모든 은닉 상태 벡터를 0으로 초기화해 고정한다.",
      "미니배치 크기를 1로 줄인 순수 SGD로 전환해 각 업데이트 단계의 기울기 크기를 자동 축소한다."
    ],
    "answer": 1,
    "okMsg": "방향은 유지하고 크기만 임계값으로 자르는 기울기 클리핑(Gradient Clipping)이 폭발 방지의 정석!",
    "explanationHtml": "기울기 소실은 LSTM/GRU 같은 구조 변경이 필요하지만, <strong>기울기 폭발</strong>은 <code>||g|| &gt; threshold</code>일 때 <code>g ← g × (threshold / ||g||)</code>로 스케일링하는 <strong>기울기 클리핑</strong>으로 효과적으로 제어할 수 있습니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "LSTM 셀에서 새로운 정보를 셀 상태에 얼마나 추가할지 결정하는 <strong>입력 게이트(<code>i_t</code>)</strong>와 <strong>후보 셀 상태(<code>C̃_t</code>)</strong>에 각각 주로 사용되는 활성화 함수 쌍은?",
    "choices": [
      "입력 게이트: ReLU / 후보 셀 상태: Softmax",
      "입력 게이트: tanh / 후보 셀 상태: Sigmoid",
      "입력 게이트: Sigmoid (0~1 비율) / 후보 셀 상태: tanh (-1~1 새 정보)",
      "둘 다 선형(항등) 함수"
    ],
    "answer": 2,
    "okMsg": "게이트(비율 조절 0~1) = Sigmoid, 새 정보 후보(-1~1) = tanh!",
    "explanationHtml": "LSTM의 모든 게이트(망각·입력·출력)는 정보를 통과시킬 비율을 <code>[0, 1]</code>로 조절하기 위해 <strong>Sigmoid</strong>를 쓰고, 실제 값 후보인 <code>C̃_t</code>는 양·음 방향 정보를 담기 위해 <strong>tanh</strong>를 사용합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "<strong>GRU(Gated Recurrent Unit)</strong>의 두 게이트인 <strong>업데이트 게이트(<code>z_t</code>)</strong>와 <strong>리셋 게이트(<code>r_t</code>)</strong>의 역할을 바르게 설명한 것은?",
    "choices": [
      "업데이트 게이트는 과거 유지·새 정보 비율을, 리셋 게이트는 후보 계산 시 과거 무시 정도를 조절한다.",
      "업데이트 게이트는 스텝별 학습률을 조절하고, 리셋 게이트는 기울기 폭발 시 가중치를 0으로 초기화한다.",
      "업데이트 게이트는 입력 차원을 축소하고, 리셋 게이트는 마지막 출력층의 소프트맥스 함수를 대체한다.",
      "두 게이트는 학습 과정에서 갱신되지 않고 시퀀스 안정성을 위해 0.5의 고정 상수로 유지된다."
    ],
    "answer": 0,
    "okMsg": "z_t(업데이트) = 과거 유지 vs 새 정보 보간, r_t(리셋) = 후보 계산 시 과거 정보 차단 정도!",
    "explanationHtml": "GRU는 LSTM의 망각·입력 게이트 역할을 하나의 <strong>업데이트 게이트</strong> <code>z_t</code>로 통합해 <code>(1-z_t)h_{t-1} + z_t h̃_t</code>로 보간하고, <strong>리셋 게이트</strong> <code>r_t</code>로 후보 상태 <code>h̃_t</code> 생성 시 과거 기억을 얼마나 지울지 조절합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "<strong>양방향 RNN(Bidirectional RNN)</strong>을 실시간 스트리밍 음성 인식이나 실시간 주가 예측에 그대로 적용하기 어려운 근본적 이유는?",
    "choices": [
      "정방향과 역방향 가중치를 공유하므로 단방향 RNN보다 파라미터 수가 절반 이하로 줄어들기 때문이다.",
      "양방향 은닉 상태가 서로 간섭해 입력 시퀀스 길이가 일정 수준을 넘으면 역전파 수렴이 불가능하기 때문이다.",
      "양방향 RNN은 2차원 공간 대칭성을 가정하므로 1차원 시계열이 아닌 이미지 데이터에만 적용할 수 있기 때문이다.",
      "역방향 은닉 상태를 계산하려면 미래 시점까지 포함한 전체 시퀀스가 미리 확보되어야 하기 때문이다."
    ],
    "answer": 3,
    "okMsg": "역방향 경로는 시퀀스 끝에서 거꾸로 오므로, 미래 입력이 아직 도착하지 않은 실시간 스트리밍엔 부적합!",
    "explanationHtml": "양방향 RNN은 문서 분류·개체명 인식처럼 전체 문장이 이미 주어진 오프라인 과제에서는 탁월하지만, 아직 발생하지 않은 미래 입력을 기다릴 수 없는 실시간 온라인 추론에는 그대로 쓰기 어렵습니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[중·응용] EP.12 응용",
    "stemHtml": "LSTM의 셀 상태 갱신식 <code>C_t = f_t · C_{t-1} + i_t · C̃_t</code>에서 이전 셀 상태 <code>C_{t-1} = 4.0</code>, 망각 게이트 <code>f_t = 0.5</code>, 입력 게이트 <code>i_t = 0.25</code>, 후보 셀 상태 <code>C̃_t = 0.8</code>일 때, 갱신된 셀 상태 <code>C_t</code>는?",
    "choices": [
      "2.0",
      "2.2",
      "2.8",
      "1.8"
    ],
    "answer": 1,
    "okMsg": "0.5 × 4.0 + 0.25 × 0.8 = 2.0 + 0.2 = 2.2!",
    "explanationHtml": "과거 기억 보존량 <code>f_t · C_{t-1} = 0.5 × 4.0 = 2.0</code>과 새 정보 유입량 <code>i_t · C̃_t = 0.25 × 0.8 = 0.2</code>를 더하면 <code>C_t = <strong>2.2</strong></code>입니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[중·응용] EP.12 응용",
    "stemHtml": "입력 벡터 차원 <code>d_x = 10</code>, 은닉 상태 차원 <code>d_h = 20</code>인 기본 RNN 셀 <code>h_t = tanh(W_xh x_t + W_hh h_{t-1} + b_h)</code>의 총 학습 파라미터 수는? (출력층 제외)",
    "choices": [
      "600",
      "320",
      "620",
      "420"
    ],
    "answer": 2,
    "okMsg": "W_xh(10×20=200) + W_hh(20×20=400) + b_h(20) = 총 620개!",
    "explanationHtml": "입력→은닉 가중치 <code>W_xh</code>가 <code>10×20 = 200</code>, 은닉→은닉 순환 가중치 <code>W_hh</code>가 <code>20×20 = 400</code>, 은닉 편향 <code>b_h</code>가 <code>20</code>개이므로 총 <code>200 + 400 + 20 = <strong>620</strong></code>개입니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[중·응용] EP.12 응용",
    "stemHtml": "GRU의 은닉 상태 갱신식 <code>h_t = (1 - z_t) h_{t-1} + z_t h̃_t</code>에서 이전 은닉 상태 <code>h_{t-1} = 10</code>, 후보 은닉 상태 <code>h̃_t = 2</code>, 업데이트 게이트 <code>z_t = 0.3</code>일 때, 새로운 은닉 상태 <code>h_t</code>는?",
    "choices": [
      "7.6",
      "4.4",
      "6.0",
      "8.4"
    ],
    "answer": 0,
    "okMsg": "(1 - 0.3)×10 + 0.3×2 = 7.0 + 0.6 = 7.6!",
    "explanationHtml": "과거 상태 비중 <code>0.7 × 10 = 7.0</code>과 새 후보 비중 <code>0.3 × 2 = 0.6</code>을 합산하면 <code>h_t = <strong>7.6</strong></code>입니다. (참고: 표기 관례에 따라 <code>z_t</code>와 <code>1-z_t</code> 위치가 바뀔 수 있으므로 문제에 주어진 식을 정확히 따라야 합니다.)",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[상·심화] EP.12 심화",
    "stemHtml": "기본(Vanilla) RNN을 BPTT로 학습할 때 시퀀스 길이 <code>T</code>가 길어질수록 기울기 소실 또는 기울기 폭발이 발생하는 <strong>수학적 근본 원인</strong>은?",
    "choices": [
      "시간이 지날수록 입력 벡터 x_t가 정규화 과정에서 0으로 수렴해 은닉 상태 갱신이 멈추기 때문이다.",
      "역전파 시 W_hh와 활성화 미분이 T번 거듭 곱해져 특잇값에 따라 지수적 소실·폭발이 생긴다.",
      "출력층의 소프트맥스 함수가 긴 시퀀스에서 음수 확률을 출력해 교차 엔트로피 손실이 발산하기 때문이다.",
      "기본 RNN은 메모리 절약을 위해 직전 1스텝 외의 과거 은닉 상태를 저장하지 않고 즉시 덮어쓰기 때문이다."
    ],
    "answer": 1,
    "okMsg": "∂h_t/∂h_k에 동일한 W_hh가 (t-k)번 거듭제곱되는 구조가 지수적 소실·폭발의 근본 원인입니다!",
    "explanationHtml": "연쇄법칙에 의해 <code>∂h_t / ∂h_k = ∏_{j=k+1}^t diag(tanh'(·)) W_hh</code>가 되므로, <code>|tanh'| ≤ 1</code>이고 <code>W_hh</code>의 최대 특잇값이 1 미만이면 기울기가 지수적으로 0에 수렴하고, 1을 초과하면 지수적으로 폭발합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[상·심화] EP.12 심화",
    "stemHtml": "<strong>LSTM</strong>이 기본 RNN과 달리 장기 의존성 학습에서 기울기 소실을 구조적으로 완화할 수 있는 핵심 미분 경로 특성은?",
    "choices": [
      "LSTM은 시간 축 오류 역전파(BPTT)를 수행하지 않고 진화 전략과 유전 알고리즘으로 게이트를 학습한다.",
      "LSTM은 시그모이드와 tanh를 모두 제거하고 내부 게이트 전체를 ReLU 활성화 함수로 대체해 기울기를 유지한다.",
      "셀 상태가 덧셈 경로로 갱신되어 망각 게이트 f_t≈1이면 기울기가 멀리까지 유지된다.",
      "LSTM은 시퀀스가 길어질수록 은닉 상태의 벡터 차원을 단계마다 2배씩 확장해 과거 정보를 별도 저장한다."
    ],
    "answer": 2,
    "okMsg": "곱셈(W_hh 반복) 대신 덧셈(C_t = f_t⊙C_{t-1} + ...) 경로 → ∂C_t/∂C_{t-1} = f_t 고속도로!",
    "explanationHtml": "기본 RNN은 매 스텝 <code>W_hh</code>와 <code>tanh</code>를 강제로 통과하지만, LSTM의 셀 상태는 <strong>덧셈 연결</strong>로 이어져 <code>∂C_t / ∂C_{t-1} = f_t</code>가 됩니다. 망각 게이트 <code>f_t ≈ 1</code>이면 기울기가 소실되지 않고 수십~수백 스텝 앞까지 흐릅니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "입력 데이터를 저차원 잠재 벡터(Latent Vector)로 압축하는 <strong>인코더</strong>와 이를 다시 원본으로 복원하는 <strong>디코더</strong>로 구성되어, 입력과 복원 출력의 차이를 최소화하도록 학습하는 신경망은?",
    "choices": [
      "오토인코더 (Autoencoder, AE)",
      "서포트 벡터 머신 (SVM)",
      "랜덤 포레스트 (Random Forest)",
      "나이브 베이즈 (Naive Bayes)"
    ],
    "answer": 0,
    "okMsg": "입력 → 저차원 병목 압축(인코더) → 원본 복원(디코더) = 오토인코더(Autoencoder)!",
    "explanationHtml": "<strong>오토인코더</strong>는 별도 정답 레이블 없이 입력 자체를 타깃으로 삼아 재구성 오차(MSE 등)를 최소화하며, 비선형 차원 축소·잡음 제거·이상 탐지에 널리 쓰입니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "<strong>변이 오토인코더(VAE, Variational Autoencoder)</strong>가 일반 오토인코더와 달리 새로운 데이터를 매끄럽게 생성할 수 있는 핵심 설계는?",
    "choices": [
      "입력 압축을 담당하는 인코더를 완전히 제거하고 랜덤 노이즈만 받는 디코더 단독 구조로 학습한다.",
      "잠재 공간을 평균(μ)·분산(σ²) 확률분포로 인코딩하고 KL 발산 정규화로 연속적 잠재 공간을 만든다.",
      "잠재 벡터의 모든 원소를 0 또는 1의 이진 가중치로 양자화해 메모리 효율과 생성 다양성을 확보한다.",
      "재구성 손실 대신 별도의 판별자(Discriminator) 신경망을 추가해 진짜·가짜를 적대적으로 분류한다."
    ],
    "answer": 1,
    "okMsg": "잠재 변수를 확률분포(μ, σ²)로 모델링 + KL 발산 정규화(표준정규분포 근사) = VAE!",
    "explanationHtml": "일반 AE는 잠재 공간에 빈틈이 생겨 임의 샘플링 시 깨진 이미지가 나오지만, <strong>VAE</strong>는 재구성 손실 + <strong>KL 발산</strong> 손실로 잠재 분포를 표준정규분포 <code>N(0, I)</code>에 가깝게 정렬해 자연스러운 샘플 생성을 가능케 합니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "<strong>생성적 적대 신경망(GAN)</strong>을 구성하는 <strong>생성자(Generator)</strong>와 <strong>판별자(Discriminator)</strong>의 학습 구도를 가장 정확하게 설명한 것은?",
    "choices": [
      "생성자와 판별자가 서로 같은 손실함수를 함께 최소화하는 협동 게임이다.",
      "판별자는 이미지를 생성하고 생성자는 클래스를 분류한다.",
      "생성자는 진짜 같은 가짜 데이터를 만들어 판별자를 속이려 하고, 판별자는 진짜와 가짜를 정확히 구별하려 경쟁하는 미니맥스(Minimax) 게임이다.",
      "GAN은 지도학습 레이블이 모든 픽셀에 주어져야만 학습할 수 있다."
    ],
    "answer": 2,
    "okMsg": "위조지폐범(생성자) vs 감별사(판별자)의 적대적 미니맥스 경쟁 = GAN!",
    "explanationHtml": "<strong>GAN</strong>은 <code>min_G max_D V(D, G)</code> 구도로 두 네트워크가 번갈아 경쟁하며 발전해, 결국 실제 데이터 분포와 구별하기 어려운 고품질 샘플을 생성합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "ImageNet으로 사전학습된 CNN을 가져와 <strong>데이터 양이 매우 적고(예: 수백 장) 원본 도메인과 유사한</strong> 새 분류 문제에 <strong>전이 학습(Transfer Learning)</strong>을 적용할 때 가장 과적합 위험이 낮은 전략은?",
    "choices": [
      "사전학습 가중치를 전부 버리고 처음부터 무작위 초기화로 학습한다.",
      "사전학습된 합성곱 특징 추출기 가중치는 동결(Freeze)하고, 새로 교체한 최상단 분류기(FC 층)만 학습한다.",
      "학습률을 10.0으로 매우 크게 설정해 전체 층을 500에폭 학습한다.",
      "입력 이미지를 모두 1×1 크기로 축소한다."
    ],
    "answer": 1,
    "okMsg": "소규모·유사 도메인 → 특징 추출기 Freeze + 최상단 분류기만 학습이 과적합 방지의 정석!",
    "explanationHtml": "데이터가 적은데 수천만 파라미터의 전체 백본을 한꺼번에 미세 조정(Fine-tuning)하면 즉시 과적합됩니다. 먼저 백본을 동결해 분류기만 학습하고, 데이터가 충분할 때 상위 몇 층부터 매우 작은 학습률로 조금씩 해제하는 것이 정석입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "GoogLeNet의 Inception 모듈이나 ResNet-50의 병목(Bottleneck) 블록에서 <code>3×3</code> 또는 <code>5×5</code> 합성곱 앞에 <strong><code>1×1</code> 합성곱</strong>을 먼저 배치하는 가장 큰 목적은?",
    "choices": [
      "특징맵의 가로·세로 공간 해상도를 2배로 업샘플링해 세밀한 경계 정보를 복원하기 위해",
      "최종 분류기에서 예측할 수 있는 출력 클래스 개수를 1,000개 이상으로 자동 확장하기 위해",
      "깊은 합성곱 블록 사이의 비선형 활성화 함수를 제거해 선형 기울기 흐름을 단순화하기 위해",
      "입력 채널 수를 먼저 압축해 뒤따르는 큰 커널 합성곱의 연산량(FLOPs)을 줄이기 위해"
    ],
    "answer": 3,
    "okMsg": "1×1 Conv로 채널 차원을 줄이는 병목(Bottleneck) 설계 → 연산량·파라미터 대폭 절감!",
    "explanationHtml": "<code>1×1</code> 합성곱은 공간 크기는 유지하면서 채널 간 선형 결합으로 채널 수만 자유롭게 줄이거나 늘릴 수 있어, 깊은 CNN의 연산 병목을 해소하는 핵심 도구입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[중·응용] EP.13 응용",
    "stemHtml": "객체 탐지 평가에서 정답 바운딩 박스가 <code>(0, 0) ~ (4, 4)</code>이고, 모델의 예측 바운딩 박스가 <code>(2, 0) ~ (6, 4)</code>일 때, 두 박스의 <strong>IoU(Intersection over Union)</strong> 값은?",
    "choices": [
      "1/3 (약 0.333)",
      "1/2 (0.500)",
      "1/4 (0.250)",
      "2/3 (약 0.667)"
    ],
    "answer": 0,
    "okMsg": "정답 면적 16, 예측 면적 16, 교집합 (2~4)×(0~4)=8, 합집합=16+16-8=24 → IoU = 8/24 = 1/3!",
    "explanationHtml": "교집합 영역은 <code>x ∈ [2, 4], y ∈ [0, 4]</code>로 면적이 <code>2 × 4 = 8</code>입니다. 합집합 면적은 <code>16 + 16 - 8 = 24</code>이므로 <code>IoU = 8 / 24 = <strong>1/3 (≈ 0.333)</strong></code>입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[중·응용] EP.13 응용",
    "stemHtml": "입력 채널이 <code>192</code>개인 특징맵에 <code>5 × 5</code> 필터 <code>32</code>개를 직접 적용할 때의 가중치 수(편향 제외)와, <code>1 × 1</code> 필터 <code>16</code>개로 채널을 먼저 줄인 뒤 <code>5 × 5</code> 필터 <code>32</code>개를 적용할 때의 총 가중치 수는 각각 얼마인가?",
    "choices": [
      "직접: 76,800 / 병목: 30,720",
      "직접: 153,600 / 병목: 15,872",
      "직접: 153,600 / 병목: 51,200",
      "직접: 30,720 / 병목: 15,872"
    ],
    "answer": 1,
    "okMsg": "직접 = 5×5×192×32 = 153,600 vs 병목 = (1×1×192×16)+(5×5×16×32) = 3,072+12,800 = 15,872(약 1/10)!",
    "explanationHtml": "직접 적용은 <code>25 × 192 × 32 = <strong>153,600</strong></code>개입니다. 반면 <code>1×1</code> 병목을 거치면 <code>(1×1×192×16) + (25×16×32) = 3,072 + 12,800 = <strong>15,872</strong></code>개로 약 10배 가까이 줄어듭니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[중·응용] EP.13 응용",
    "stemHtml": "ResNet에서 잔차 블록 <code>y = F(x) + x</code>를 통과할 때, 스트라이드 2 다운샘플링으로 인해 출력 <code>F(x)</code>의 공간 크기가 절반이 되고 채널 수가 <code>64 → 128</code>로 늘어났다면, 스킵 연결의 차원을 맞추기 위해 가장 널리 쓰는 방법은?",
    "choices": [
      "입출력 차원이 다를 때는 잔차 스킵 연결을 제거하고 해당 블록만 일반 평면 CNN으로 구성한다.",
      "출력 F(x)의 채널 수 128개 중 절반을 무작위로 드롭아웃해 입력 x의 64채널과 차원을 맞춘다.",
      "스킵 경로에 스트라이드 2인 1×1 합성곱 투영(W_s x)을 적용해 공간 크기와 채널을 맞춘다.",
      "입력 x의 모든 원소에 상수 2를 곱한 뒤 평균 풀링을 적용해 출력 F(x)와 크기를 동일하게 만든다."
    ],
    "answer": 2,
    "okMsg": "차원이 바뀌는 전환 블록에서는 스트라이드 2인 1×1 Conv 투영(W_s x)으로 크기·채널을 일치시킵니다!",
    "explanationHtml": "원소별 덧셈 <code>F(x) + x</code>는 두 텐서의 <code>(H, W, C)</code>가 정확히 같아야 합니다. 크기가 줄고 채널이 변할 때는 스킵 경로에 <strong>스트라이드 2, 1×1 합성곱</strong>(<code>W_s x</code>)을 두어 차원을 정렬합니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[상·심화] EP.13 심화",
    "stemHtml": "ResNet의 잔차 연결 <code>y = F(x) + x</code>가 100층 이상의 초심층 신경망에서도 기울기 소실을 효과적으로 방지하는 <strong>미분적 원리</strong>는?",
    "choices": [
      "∂L/∂x = (∂L/∂y)(∂F/∂x + I)의 항등 항(+I)으로 기울기가 하위 층에 직접 전달된다.",
      "잔차 연결의 덧셈 연산이 역전파 시 발생하는 모든 음수 가중치와 음수 기울기를 양수로 변환해 주기 때문이다.",
      "잔차 함수 F(x)의 미분값이 깊이가 깊어질수록 커지도록 설계되어 기울기가 0으로 줄어들지 않기 때문이다.",
      "역전파 과정에서 가중치 업데이트를 출력에 가장 가까운 마지막 몇 개 층에만 제한적으로 적용하기 때문이다."
    ],
    "answer": 0,
    "okMsg": "∂y/∂x = ∂F/∂x + I의 '+I' 항등 경로가 기울기 고속도로 역할을 합니다!",
    "explanationHtml": "일반 심층망은 각 층의 야코비안이 곱해져 기울기가 쉽게 0으로 죽지만, 잔차 블록은 <code>∂L/∂x = (∂L/∂y)(∂F/∂x + I)</code>의 덧셈 항 <code>+I</code>를 통해 상위 손실 기울기가 감쇠 없이 하위 층까지 직통으로 흐릅니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[상·심화] EP.13 심화",
    "stemHtml": "GAN을 학습시킬 때 자주 겪는 대표적인 실패 현상인 <strong>모드 붕괴(Mode Collapse)</strong>를 바르게 설명한 것은?",
    "choices": [
      "판별자의 분류 정확도가 100%에 도달해 생성자 손실이 0으로 수렴하며 학습이 정상 완료되는 현상",
      "생성자 입력으로 들어가는 잠재 노이즈 벡터 z의 유효 차원이 학습 중 1차원으로 자동 축소되는 현상",
      "적대적 학습이 진행될수록 생성되는 이미지의 가로·세로 해상도가 에폭마다 절반씩 저하되는 현상",
      "생성자가 분포 전체를 학습하지 못하고 판별자를 속이기 쉬운 소수 샘플만 반복 생성하는 현상"
    ],
    "answer": 3,
    "okMsg": "다양성 상실 + 판별자를 속이는 소수 패턴만 반복 출력 = 모드 붕괴(Mode Collapse)!",
    "explanationHtml": "예를 들어 0~9 손글씨를 학습하는데 생성자가 판별자를 잘 속이는 숫자 '3'만 계속 찍어 내는 현상이 <strong>모드 붕괴</strong>입니다. 이를 완화하기 위해 WGAN(Wasserstein 거리), 미니배치 판별 등이 제안되었습니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "대표적 워드 임베딩 기법인 <strong>Word2Vec</strong>의 두 학습 방식 <strong>CBOW</strong>와 <strong>Skip-gram</strong>의 차이를 바르게 설명한 것은?",
    "choices": [
      "CBOW는 주변 문맥 단어로 중심 단어를 예측하고, Skip-gram은 중심 단어로 주변 문맥 단어를 예측한다.",
      "CBOW는 번역 전용이고 Skip-gram은 이미지 분류 전용이다.",
      "CBOW는 원-핫 벡터를 쓰고 Skip-gram만 밀집 벡터를 쓴다.",
      "Skip-gram은 문장 순서를 역순으로만 읽는다."
    ],
    "answer": 0,
    "okMsg": "주변→중심 = CBOW, 중심→주변 = Skip-gram(희귀 단어 학습에 강점)!",
    "explanationHtml": "<strong>CBOW</strong>(Continuous Bag of Words)는 주변 단어 평균으로 중심 단어를 맞추어 속도가 빠르고, <strong>Skip-gram</strong>은 중심 단어 하나로 여러 주변 단어를 예측해 데이터가 적거나 희귀한 단어의 의미 포착에 유리합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "트랜스포머 디코더의 <strong>Masked Self-Attention(인과적 마스킹)</strong>에서 현재 시점보다 뒤에 있는 미래 토큰 위치에 적용하는 처리는?",
    "choices": [
      "미래 토큰의 어텐션 점수에 +100을 더해 가중치를 높인다.",
      "미래 토큰의 어텐션 점수를 -∞(매우 큰 음수)로 가려 소프트맥스 통과 후 어텐션 가중치가 0이 되게 만든다.",
      "미래 토큰을 과거 토큰의 평균값으로 덮어쓴다.",
      "미래 토큰의 위치 인코딩만 삭제한다."
    ],
    "answer": 1,
    "okMsg": "소프트맥스 전 미래 위치에 -∞ 마스킹 → exp(-∞) = 0으로 미래 정보 누수 완벽 차단!",
    "explanationHtml": "훈련 시 정답 문장 전체를 병렬 입력하더라도 <code>t</code>번째 토큰 예측이 <code>t+1</code> 이후 토큰을 미리 엿보면 안 되므로, 상삼각(미래) 어텐션 로짓을 <code>-∞</code>로 가려 소프트맥스 가중치를 정확히 0으로 만듭니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "인코더-디코더 트랜스포머(예: 기계 번역)에서 디코더가 인코더의 정보를 참조하는 <strong>Cross-Attention(인코더-디코더 어텐션)</strong>의 <code>Q, K, V</code> 출처로 옳은 것은?",
    "choices": [
      "Q(Query), K(Key), V(Value) 행렬이 모두 인코더의 최종 출력 은닉 상태로부터 선형 투영된다.",
      "Q(Query), K(Key), V(Value) 행렬이 모두 디코더의 이전 자기회귀 층 출력으로부터 선형 투영된다.",
      "Q(Query)는 디코더의 이전 층에서 오고, K(Key)와 V(Value)는 인코더의 최종 출력에서 온다.",
      "Q(Query)와 K(Key)는 인코더 최종 출력에서 오고, V(Value)만 디코더의 이전 층에서 온다."
    ],
    "answer": 2,
    "okMsg": "디코더가 질문(Q)을 던지고, 인코더가 정리한 원문 정보(K, V)에서 답을 찾아오는 구조 = Cross-Attention!",
    "explanationHtml": "번역할 때 디코더가 지금 생성하려는 타깃 단어 문맥(<code>Q</code>)을 기준으로 원문 인코더 표현(<code>K, V</code>)의 어느 단어에 집중할지 계산하므로, <strong>Q는 디코더, K·V는 인코더</strong>에서 옵니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "트랜스포머의 각 서브층(Multi-Head Attention, Feed-Forward)을 감싸는 <strong>Add &amp; Norm</strong> 블록을 구성하는 두 가지 핵심 기법은?",
    "choices": [
      "드롭아웃(Dropout)과 최대 풀링(Max Pooling)",
      "배치 정규화(BatchNorm)와 데이터 증강",
      "가중치 감쇠(L2)와 조기 종료",
      "잔차 연결(Residual Connection)과 층 정규화(Layer Normalization)"
    ],
    "answer": 3,
    "okMsg": "Add = 잔차 연결(x + Sublayer(x)), Norm = 층 정규화(LayerNorm)!",
    "explanationHtml": "트랜스포머는 깊은 층의 기울기 흐름을 돕는 <strong>잔차 연결(Add)</strong>과 가변 길이 시퀀스에서도 배치 크기에 무관하게 안정적으로 작동하는 <strong>층 정규화(LayerNorm)</strong>를 결합합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "현대 LLM이 공백 기반 단순 단어 토크나이징 대신 <strong>BPE·WordPiece 같은 서브워드(Subword) 토크나이징</strong>을 사용하는 가장 큰 이유는?",
    "choices": [
      "신조어·복합어도 작은 조각으로 쪼개 미등록어(OOV)를 줄이고 어휘 사전 크기를 적정하게 유지한다.",
      "입력 문장의 길이와 관계없이 전체 텍스트를 단일 고정 길이 토큰으로 압축해 연산량을 줄여 준다.",
      "서로 다른 언어의 단어를 공통 문법 규칙으로 매핑해 별도 학습 없이 다국어 번역을 자동으로 수행한다.",
      "단어를 문자 코드 정수로 직접 사용하므로 별도의 밀집 임베딩(Embedding) 벡터 층을 제거할 수 있다."
    ],
    "answer": 0,
    "okMsg": "자주 쓰는 단어는 통째로, 드문 단어·신조어는 서브워드로 분해 → OOV 해결 + 어휘 크기 절감!",
    "explanationHtml": "단어 단위는 사전에 없는 단어(OOV)가 모두 <code>[UNK]</code>로 망가지고, 문자 단위는 시퀀스가 너무 길어집니다. <strong>서브워드 토크나이징</strong>은 두 방식의 장점을 결합해 거의 모든 텍스트를 효율적으로 표현합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[중·응용] EP.14 응용",
    "stemHtml": "Scaled Dot-Product Attention에서 차원 <code>d_k = 4</code>이고, 쿼리 벡터 <code>q = [2, 0, 2, 0]</code>, 두 개의 키 벡터가 <code>k_1 = [1, 0, 1, 0]</code>, <code>k_2 = [0, 1, 0, 1]</code>일 때, 소프트맥스 적용 직전의 스케일된 어텐션 점수 <code>(q·k_1 / √d_k, q·k_2 / √d_k)</code>는?",
    "choices": [
      "(4, 0)",
      "(2, 0)",
      "(1, 1)",
      "(2, 2)"
    ],
    "answer": 1,
    "okMsg": "√d_k = 2, q·k_1 = 4 → 4/2 = 2; q·k_2 = 0 → 0/2 = 0 → (2, 0)!",
    "explanationHtml": "<code>√d_k = √4 = 2</code>입니다. 내적 <code>q·k_1 = 2×1 + 0 + 2×1 + 0 = 4</code>를 2로 나누면 <strong>2</strong>, <code>q·k_2 = 0</code>을 2로 나누면 <strong>0</strong>이므로 <strong>(2, 0)</strong>입니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[중·응용] EP.14 응용",
    "stemHtml": "트랜스포머의 모델 은닉 차원이 <code>d_model = 512</code>이고 Multi-Head Attention의 헤드 수가 <code>h = 8</code>일 때, 각 헤드의 <code>Q, K, V</code> 차원(<code>d_k = d_v</code>)과 8개 헤드 출력을 이어 붙인(Concat) 직후의 차원은 순서대로?",
    "choices": [
      "64, 64",
      "512, 4,096",
      "64, 512",
      "128, 512"
    ],
    "answer": 2,
    "okMsg": "d_k = d_model / h = 512 / 8 = 64, 8개 헤드 Concat → 8 × 64 = 512!",
    "explanationHtml": "Multi-Head Attention은 전체 차원을 헤드 수만큼 나누어 병렬 연산하므로 총 연산량이 단일 헤드와 비슷합니다. 따라서 <code>d_k = 512 / 8 = <strong>64</strong></code>이고, Concat 결과는 <code>8 × 64 = <strong>512</strong></code>로 원래 <code>d_model</code>을 복원합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[중·응용] EP.14 응용",
    "stemHtml": "표준 트랜스포머의 Self-Attention에서 입력 시퀀스 길이 <code>n</code>을 <code>1,024</code> 토큰에서 <code>2,048</code> 토큰으로 <strong>2배</strong> 늘렸을 때, 어텐션 점수 행렬(<code>Q K^T</code>)의 크기와 메모리 요구량은 몇 배가 되는가?",
    "choices": [
      "2배",
      "8배",
      "변화 없음(1배)",
      "4배"
    ],
    "answer": 3,
    "okMsg": "모든 토큰 쌍을 비교하는 Q K^T 행렬 크기는 n × n = O(n²) → 길이 2배면 메모리·연산량 4배!",
    "explanationHtml": "표준 Self-Attention은 길이 <code>n</code>의 모든 토큰 쌍의 유사도를 계산하므로 시간·공간 복잡도가 <code>O(n²)</code>입니다. 길이가 2배가 되면 <code>2² = <strong>4배</strong></code>로 증가하며, 이것이 긴 문맥 처리의 핵심 병목입니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[상·심화] EP.14 심화",
    "stemHtml": "Scaled Dot-Product Attention 수식에서 내적 <code>Q K^T</code>를 <code>√d_k</code>로 나누어 스케일링하는 <strong>수학적 이유</strong>로 가장 정확한 것은?",
    "choices": [
      "d_k가 커질수록 커지는 내적 분산을 1로 맞춰 소프트맥스 포화와 기울기 소실을 막기 위해",
      "Q와 K^T의 행렬 곱셈 차원이 맞지 않는 문제를 보정해 정사각 어텐션 행렬을 만들기 위해",
      "어텐션 가중치 행 벡터의 합이 1이 아니라 √d_k가 되도록 출력 스케일을 증폭하기 위해",
      "내적 결과에 나타나는 음수 어텐션 점수를 모두 양수 영역으로 평행 이동시켜 변환하기 위해"
    ],
    "answer": 0,
    "okMsg": "평균 0·분산 1인 독립 벡터 내적의 분산 = d_k → √d_k로 나누어 분산 1 유지 & Softmax 기울기 소실 방지!",
    "explanationHtml": "<code>q_i, k_i</code>가 평균 0, 분산 1인 독립 변수이면 <code>Var(q·k) = d_k</code>입니다. <code>d_k</code>가 클 때 스케일링 없이 소프트맥스에 넣으면 한 원소만 1에 가깝고 나머지는 0에 가까운 극단 분포가 되어 역전파 기울기가 거의 0으로 죽습니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[상·심화] EP.14 심화",
    "stemHtml": "트랜스포머 기반 사전학습 모델인 <strong>BERT(인코더, MLM)</strong>와 <strong>GPT(디코더, CLM)</strong>의 구조적·활용 차이를 가장 정확하게 비교한 것은?",
    "choices": [
      "BERT는 미래 토큰을 가리는 단방향 어텐션을 쓰고, GPT는 문맥 전체를 참조하는 양방향 어텐션을 쓴다.",
      "BERT는 양방향 MLM으로 이해·분류에 강하고, GPT는 인과적 마스킹 기반 자기회귀로 텍스트 생성에 강하다.",
      "BERT와 GPT는 둘 다 인코더-디코더 구조를 공유하며 사전학습 손실함수와 어텐션 마스크가 동일하다.",
      "BERT는 사인파 위치 인코딩을 필수로 사용하지만, GPT는 순환 구조를 포함하므로 위치 인코딩을 쓰지 않는다."
    ],
    "answer": 1,
    "okMsg": "BERT = 양방향 인코더(이해/분류 강점), GPT = 단방향 디코더(자기회귀 생성/범용 LLM 강점)!",
    "explanationHtml": "<strong>BERT</strong>는 좌우 문맥을 동시에 보는 Masked LM으로 문맥 표현력이 뛰어나지만 왼쪽→오른쪽 자유 생성에는 부적합합니다. <strong>GPT</strong>는 Causal LM으로 다음 토큰 생성에 최적화되어 있으며 스케일링을 통해 현대 범용 LLM의 주류가 되었습니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "강화학습의 수학적 프레임워크인 MDP 5요소 <code>(S, A, P, R, γ)</code>에서 <strong>상태 전이 확률 <code>P(s' | s, a)</code></strong>가 의미하는 것은?",
    "choices": [
      "현재 상태 s에서 행동 a를 선택했을 때 다음 상태가 s'로 바뀔 조건부 확률",
      "에이전트가 상태 s에서 행동 a를 선택할 확률",
      "초기 상태에서 에피소드가 종료될 확률",
      "보상 R이 0보다 클 확률"
    ],
    "answer": 0,
    "okMsg": "환경의 동역학을 나타내는 조건부 확률 P(s'|s, a) = 상태 전이 확률!",
    "explanationHtml": "<code>π(a|s)</code>는 에이전트의 <strong>정책</strong>이고, <code>P(s'|s, a)</code>는 에이전트의 행동에 대해 <strong>환경</strong>이 어떤 다음 상태 <code>s'</code>로 응답할지를 나타내는 전이 확률입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "강화학습에서 <strong>결정론적 정책(Deterministic Policy)</strong>과 <strong>확률적 정책(Stochastic Policy)</strong>의 차이를 바르게 설명한 것은?",
    "choices": [
      "결정론적 정책은 매 스텝 무작위 행동을 선택하고, 확률적 정책은 특정 상태마다 단일 고정 행동만 선택한다.",
      "결정론적 정책은 단일 행동 a = π(s)를, 확률적 정책은 행동 선택 확률 분포 π(a|s)를 출력한다.",
      "확률적 정책은 환경에서 보상 함수가 정의되지 않은 비지도 모방학습 문제에서만 사용할 수 있다.",
      "결정론적 정책은 미래 보상을 감쇠하지 않는 할인율 γ = 1인 유한 에피소드 과제에서만 정의된다."
    ],
    "answer": 1,
    "okMsg": "a = π(s)는 결정론적, π(a|s) 확률분포는 확률적 정책(가위바위보·탐험 등에 필수)!",
    "explanationHtml": "상대방이 내 패턴을 읽는 게임(예: 가위바위보)이나 부분 관측 환경에서는 고정 행동보다 확률적 정책 <code>π(a|s)</code>이 더 높은 기대 보상을 얻을 수 있습니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "강화학습의 누적 보상 <code>G_t = R_{t+1} + γ R_{t+2} + γ² R_{t+3} + …</code>에서 <strong>할인율 <code>γ = 0</code></strong>으로 설정했을 때 에이전트의 행동 성향은?",
    "choices": [
      "무한히 먼 미래에 주어지는 모든 보상까지 현재 보상과 동일한 가중치로 합산해 평가한다.",
      "현재와 미래의 모든 보상 신호를 0으로 곱해 무시하므로 무작위 정책과 동일하게 행동한다.",
      "미래 보상은 무시하고 직후 즉각적 보상 R_{t+1}만 최대화하는 근시안적 행동을 한다.",
      "양의 보상보다 음의 보상 패널티를 우선적으로 선택하도록 가치함수의 부호가 반전되어 학습된다."
    ],
    "answer": 2,
    "okMsg": "γ = 0이면 G_t = R_{t+1}만 남으므로 미래를 전혀 보지 않는 근시안(Myopic) 에이전트가 됩니다!",
    "explanationHtml": "<code>γ = 0</code>이면 <code>γ^k = 0 (k ≥ 1)</code>이 되어 당장 다음 스텝 보상만 챙깁니다. 반대로 <code>γ</code>가 1에 가까울수록 장기적 미래 보상을 중시합니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "강화학습 알고리즘을 <strong>모델 기반(Model-based)</strong>과 <strong>모델 프리(Model-free)</strong>로 나눌 때, 그 구분 기준으로 옳은 것은?",
    "choices": [
      "신경망을 쓰면 모델 기반, 테이블을 쓰면 모델 프리이다.",
      "에이전트가 2명 이상이면 모델 기반, 1명이면 모델 프리이다.",
      "보상이 양수면 모델 기반, 음수면 모델 프리이다.",
      "환경의 상태 전이 확률 P와 보상 함수 R(환경 모델)을 명시적으로 알고 있거나 학습해 계획에 활용하는지 여부"
    ],
    "answer": 3,
    "okMsg": "환경 동역학 모델(P, R)을 학습·활용하면 Model-based, 경험만으로 가치·정책을 직접 학습하면 Model-free!",
    "explanationHtml": "Q-러닝·DQN·PPO 등은 환경의 전이 모델을 따로 만들지 않고 상호작용 경험에서 직접 가치나 정책을 학습하는 <strong>모델 프리(Model-free)</strong> 계열입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[워크북·계산] 7강 계산",
    "stemHtml": "총 10개 샘플(A클래스 5, B클래스 5)인 부모 노드 <code>S</code>를 이진 분할하여 왼쪽 자식 <code>S₁</code>(5개: A=4, B=1)과 오른쪽 자식 <code>S₂</code>(5개: A=1, B=4)를 얻었다. 이때 <strong>부모 노드의 지니 불순도 <code>Gini(S)</code></strong>와 분할로 얻은 <strong>지니이득(Gini Gain)</strong>은?",
    "choices": [
      "Gini(S) = 0.50, 지니이득 = 0.32",
      "Gini(S) = 0.50, 지니이득 = 0.18",
      "Gini(S) = 1.00, 지니이득 = 0.68",
      "Gini(S) = 0.50, 지니이득 = 0.25"
    ],
    "answer": 1,
    "okMsg": "Gini(S)=0.50, Gini(S₁)=Gini(S₂)=1-(0.64+0.04)=0.32 → 지니이득 = 0.50 - 0.32 = 0.18!",
    "explanationHtml": "• <code>Gini(S) = 1 - (0.5² + 0.5²) = 0.50</code><br>• <code>Gini(S₁) = 1 - (0.8² + 0.2²) = 1 - 0.68 = 0.32</code>, <code>Gini(S₂) = 0.32</code><br>• 가중 평균 지니 = <code>0.5×0.32 + 0.5×0.32 = 0.32</code><br>• <strong>지니이득</strong> = <code>0.50 - 0.32 = 0.18</code>",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "[워크북·계산] 6강 계산",
    "stemHtml": "부스팅 앙상블 중 AdaBoost에서 어떤 약한 분류기의 가중 오분류율이 <code>ε_t = 0.1</code>로 측정되었다. 이 분류기의 발언권 가중치 <code>α_t = 0.5 · ln((1 - ε_t) / ε_t)</code>를 계산한 값은? (단, <code>ln 3 ≈ 1.099</code>)",
    "choices": [
      "1.099",
      "2.197",
      "0.549",
      "-1.099"
    ],
    "answer": 0,
    "okMsg": "(1 - 0.1) / 0.1 = 9 = 3² → α_t = 0.5 × ln(9) = ln(3) ≈ 1.099!",
    "explanationHtml": "<code>(1 - ε_t) / ε_t = 0.9 / 0.1 = 9</code>입니다.<br>따라서 <code>α_t = 0.5 × ln(9) = 0.5 × ln(3²) = ln(3) ≈ 1.099</code>입니다. 오분류율이 매우 낮을수록 최종 투표 가중치 <code>α_t</code>가 커집니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "[워크북·계산] 4강 계산",
    "stemHtml": "K-평균(K-Means) 군집화에서 한 군집에 할당된 3개의 2차원 데이터가 <code>(1, 2), (3, 4), (5, 0)</code>일 때, 갱신된 <strong>새 중심점(Centroid)</strong>과 이 중심점을 기준으로 한 <strong>군집 내 오차제곱합(SSE)</strong>은?",
    "choices": [
      "중심점 = (3, 2), SSE = 8",
      "중심점 = (3, 3), SSE = 16",
      "중심점 = (3, 2), SSE = 12",
      "중심점 = (3, 2), SSE = 16"
    ],
    "answer": 3,
    "okMsg": "중심점 = ((1+3+5)/3, (2+4+0)/3) = (3, 2), SSE = 4 + 4 + 8 = 16!",
    "explanationHtml": "• 새 중심점: <code>μ = ((1+3+5)/3, (2+4+0)/3) = (3, 2)</code><br>• 각 점과 중심점 간 유클리드 거리 제곱:<br>&nbsp;&nbsp;- <code>(1,2)</code>: <code>(1-3)² + (2-2)² = 4</code><br>&nbsp;&nbsp;- <code>(3,4)</code>: <code>(3-3)² + (4-2)² = 4</code><br>&nbsp;&nbsp;- <code>(5,0)</code>: <code>(5-3)² + (0-2)² = 4 + 4 = 8</code><br>• <strong>SSE</strong> = <code>4 + 4 + 8 = 16</code>",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "[워크북·계산] 5강 계산",
    "stemHtml": "4차원 데이터에 대해 주성분 분석(PCA)을 수행한 결과 공분산 행렬의 고유값(Eigenvalue)이 큰 순서대로 <code>λ₁ = 5.0, λ₂ = 3.0, λ₃ = 1.5, λ₄ = 0.5</code>로 구해졌다. 상위 2개의 주성분(PC1, PC2)만 선택하여 2차원으로 축소할 때 <strong>누적 분산설명률</strong>은?",
    "choices": [
      "50%",
      "75%",
      "80%",
      "95%"
    ],
    "answer": 2,
    "okMsg": "전체 분산 합 = 5.0+3.0+1.5+0.5 = 10.0, 상위 2개 합 = 8.0 → 8.0 / 10.0 = 80%!",
    "explanationHtml": "PCA에서 각 고유값은 해당 주성분 축의 분산을 의미합니다.<br>• 전체 분산 합 = <code>5.0 + 3.0 + 1.5 + 0.5 = 10.0</code><br>• 상위 2개 누적 분산설명률 = <code>(5.0 + 3.0) / 10.0 = 0.80 (80%)</code>",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "[워크북·계산] 5강 계산",
    "stemHtml": "평균 중심화(Mean-centered)된 2차원 데이터 벡터 <code>x = (4, 2)</code>를 제1주성분 단위 고유벡터 <code>u₁ = (0.6, 0.8)</code> 방향으로 1차원 사영(Projection)했을 때의 변환된 좌표값 <code>z = x · u₁</code>는?",
    "choices": [
      "3.2",
      "4.0",
      "4.4",
      "6.0"
    ],
    "answer": 1,
    "okMsg": "내적 z = 4×0.6 + 2×0.8 = 2.4 + 1.6 = 4.0!",
    "explanationHtml": "단위 고유벡터 <code>u₁</code>(<code>0.6² + 0.8² = 1</code>) 위로의 1차원 사영은 두 벡터의 내적으로 계산합니다.<br><code>z = 4 × 0.6 + 2 × 0.8 = 2.4 + 1.6 = 4.0</code>",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "[워크북·계산] 9강 계산",
    "stemHtml": "단층 퍼셉트론의 입력이 <code>x = (2, -1, 3)</code>, 가중치가 <code>w = (0.5, -2.0, -1.0)</code>, 편향이 <code>b = 0.5</code>이다. 활성화 함수로 <strong>계단함수(<code>z ≥ 0</code>이면 1, 아니면 0)</strong>를 사용할 때와 <strong>ReLU(<code>max(0, z)</code>)</strong>를 사용할 때의 출력값을 순서대로 바르게 구한 것은?",
    "choices": [
      "계단함수 = 1, ReLU = 0.5",
      "계단함수 = 0, ReLU = 0.0",
      "계단함수 = 1, ReLU = 1.5",
      "계단함수 = 1, ReLU = 1.0"
    ],
    "answer": 0,
    "okMsg": "순입력 z = 2(0.5) + (-1)(-2) + 3(-1) + 0.5 = 0.5 → 계단함수=1, ReLU=0.5!",
    "explanationHtml": "• 순입력 <code>z = w·x + b = (2×0.5) + (-1×-2.0) + (3×-1.0) + 0.5 = 1 + 2 - 3 + 0.5 = 0.5</code><br>• <code>z = 0.5 ≥ 0</code>이므로 <strong>계단함수 출력 = 1</strong>, <strong>ReLU 출력 = max(0, 0.5) = 0.5</strong>입니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[워크북·계산] 9강 계산",
    "stemHtml": "다중 클래스 분류기에서 출력층 직전 점수(Logit)가 <code>z = [ln 2, ln 3, ln 5]</code>로 계산되었을 때, 소프트맥스 변환 <code>p_i = e^{z_i} / Σ e^{z_j}</code>을 적용한 각 클래스의 예측 확률 분포는?",
    "choices": [
      "[0.10, 0.30, 0.60]",
      "[0.25, 0.25, 0.50]",
      "[0.20, 0.40, 0.40]",
      "[0.20, 0.30, 0.50]"
    ],
    "answer": 3,
    "okMsg": "e^z = [2, 3, 5], 합=10 → [2/10, 3/10, 5/10] = [0.20, 0.30, 0.50]!",
    "explanationHtml": "각 로짓에 지수함수를 취하면 <code>e^{ln 2} = 2</code>, <code>e^{ln 3} = 3</code>, <code>e^{ln 5} = 5</code>입니다.<br>전체 합은 <code>2 + 3 + 5 = 10</code>이므로, 예측 확률 분포는 <code>[0.20, 0.30, 0.50]</code>입니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[워크북·계산] 9강 계산",
    "stemHtml": "완전연결 다층 퍼셉트론(MLP)의 구조가 <strong>입력층 10노드 → 은닉층1 20노드 → 은닉층2 10노드 → 출력층 3노드</strong>이고, 은닉층과 출력층의 모든 노드에 편향(Bias)이 1개씩 포함될 때 이 신경망의 총 학습 파라미터 수는?",
    "choices": [
      "430개",
      "443개",
      "463개",
      "473개"
    ],
    "answer": 2,
    "okMsg": "(10×20+20) + (20×10+10) + (10×3+3) = 220 + 210 + 33 = 463개!",
    "explanationHtml": "각 층별 파라미터 수 = <code>(입력 노드 수 × 출력 노드 수) + 출력 편향 수</code>:<br>• 입력→은닉1: <code>10 × 20 + 20 = 220</code><br>• 은닉1→은닉2: <code>20 × 10 + 10 = 210</code><br>• 은닉2→출력: <code>10 × 3 + 3 = 33</code><br>• <strong>총합</strong> = <code>220 + 210 + 33 = 463</code>개 (편향을 빠뜨리면 430개가 되어 오답!)",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "전통적인 테이블 기반 <strong>Q-학습(Q-Table)</strong>을 아타리 게임 영상이나 복잡한 현실 제어 문제에 그대로 적용할 수 없는 근본적 이유는?",
    "choices": [
      "상태(픽셀 등)와 행동 조합 수가 폭발해 Q-테이블에 저장·탐색하기 어렵기 때문이다.",
      "테이블 기반 Q-학습은 격자 미로 같은 소규모 이산 환경에서도 수렴성이 증명되지 않기 때문이다.",
      "Q-테이블은 환경 보상이 이산 정수값으로 주어질 때만 벨만 방정식 갱신이 성립하기 때문이다.",
      "고차원 영상 입력 환경에서는 할인율 γ를 0과 1 사이의 실수로 설정할 수 없기 때문이다."
    ],
    "answer": 0,
    "okMsg": "무한에 가까운 연속·고차원 상태 공간 → 테이블 불가 → 신경망으로 Q를 근사하는 Q-신경망(DQN)!",
    "explanationHtml": "이 한계를 돌파하기 위해 딥러닝(CNN 등)으로 Q-함수를 근사한 것이 <strong>DQN(Deep Q-Network)</strong>입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "딥마인드의 <strong>DQN(Deep Q-Network)</strong>이 신경망 기반 Q-학습의 불안정성을 해결하기 위해 도입한 <strong>두 가지 핵심 기술</strong>은?",
    "choices": [
      "경험 리플레이와 타깃 네트워크 분리",
      "은닉층 드롭아웃(Dropout)과 범주형 원-핫 인코딩",
      "주성분분석(PCA) 차원 축소와 선형판별분석(LDA)",
      "부트스트랩 배깅(Bagging)과 결정 트리 가지치기"
    ],
    "answer": 0,
    "okMsg": "DQN 2대 비기 = ① 경험 리플레이(상관관계 제거·데이터 재사용) ② 타깃 네트워크(목표값 흔들림 고정)!",
    "explanationHtml": "이 두 기법 덕분에 고차원 영상 입력만으로 아타리 게임에서 인간 수준을 뛰어넘는 안정적 학습이 가능해졌습니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "DQN에서 과거의 전이 경험 <code>(s, a, r, s')</code>을 버퍼에 저장해 두었다가 무작위로 미니배치를 뽑아 학습하는 <strong>경험 리플레이(Experience Replay)</strong>의 핵심 효과는?",
    "choices": [
      "연속 샘플 간 상관관계를 깨뜨리고(i.i.d. 근사) 희귀 경험을 재사용해 데이터 효율을 높인다.",
      "가장 최근에 수집한 최신 전이 경험 1개만 학습에 쓰고 오래된 경험은 즉시 버려 최신성을 유지한다.",
      "버퍼에 쌓인 보상 값의 평균을 빼 정규화해 모든 에피소드의 누적 보상 합을 0으로 맞춘다.",
      "과거 경험을 요약해 입력 차원을 줄임으로써 Q-네트워크의 은닉층을 단층 구조로 단순화한다."
    ],
    "answer": 0,
    "okMsg": "시간 연속 샘플 상관관계 제거 + 희귀 경험 재활용 = Experience Replay!",
    "explanationHtml": "신경망은 독립 동일 분포(i.i.d.) 데이터를 가정하므로 무작위 샘플링이 학습 안정화의 핵심입니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "DQN에서 Q-네트워크와 별도로 가중치를 일정 주기 동안 고정해 두는 <strong>타깃 네트워크(Target Network)</strong>를 두는 이유는?",
    "choices": [
      "학습 중 타깃이 매 스텝 움직여 발산하는 문제를 막고 타깃을 잠시 고정해 수렴을 안정화한다.",
      "신경망의 전체 학습 파라미터 수를 2배로 늘려 복잡한 영상 상태에 대한 모델 표현력을 높인다.",
      "타깃 네트워크가 결정론적 행동을 출력하도록 강제해 ε-greedy 탐험 과정을 제거하기 위해서다.",
      "가중치를 고정해 역전파 연산량을 절반으로 줄여 GPU 없이 CPU 환경에서만 실행하기 위해서다."
    ],
    "answer": 0,
    "okMsg": "움직이는 과녁(Moving Target) 문제 해결 → 일정 스텝마다만 타깃 네트워크 동기화!",
    "explanationHtml": "타깃 네트워크 가중치 <code>θ⁻</code>를 주기적으로 복사해 쓰면 지도학습처럼 안정된 목표값을 얻을 수 있습니다.",
    "explainDiagram": "ml_rl_dqn"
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
    "explanationHtml": "Q-Learning과 DQN은 대표적인 모델 프리·오프-폴리시 강화학습 알고리즘입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "Q-학습 업데이트 공식에서 <strong>학습률 <code>α</code>가 <code>0</code></strong>이라면 어떤 일이 벌어지는가?",
    "choices": [
      "새 경험이 반영되지 않아 Q-값이 초기값에서 갱신되지 않는다.",
      "이전까지 누적된 Q-값을 모두 버리고 방금 얻은 새 경험 값만 100% 덮어쓴다.",
      "벨만 방정식의 시간차 오차 항이 사라지면서 할인율 γ가 자동으로 1로 고정된다.",
      "탐험 없이 즉시 그리디 정책으로 전환되어 단 1에피소드 만에 최적 정책에 도달한다."
    ],
    "answer": 0,
    "okMsg": "α = 0이면 학습 정지, α = 1이면 과거 Q를 완전히 버리고 최신 TD 타깃만 채택!",
    "explanationHtml": "적절한 <code>0 &lt; α &lt; 1</code>로 기존 추정치와 새로운 경험의 균형을 맞춥니다.",
    "explainDiagram": "ml_rl_dqn"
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
    "explanationHtml": "연속된 4프레임의 게임 화면을 CNN에 넣어 공의 이동 방향(속도)까지 포착합니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "강화학습에서 <strong>보상 함수가 편향되거나 잘못 설계</strong>되었을 때(Reward Hacking) 발생할 수 있는 위험은?",
    "choices": [
      "설계자 의도와 무관하게 점수(보상)만 기형적으로 높이는 꼼수 정책을 학습할 수 있다.",
      "에이전트가 보상 함수의 모순을 스스로 감지해 윤리적 판단에 따라 보상 수집을 거부한다.",
      "시간차 오차가 서로 상쇄되어 Q-값 업데이트가 멈추고 학습 속도가 0에 수렴한다.",
      "보상 편향이 역전파 기울기를 폭주시켜 신경망 파라미터가 초기 상태로 자동 재설정된다."
    ],
    "answer": 0,
    "okMsg": "잘못된 보상 함수 → 의도와 어긋난 꼼수 최적화(Reward Hacking / AI 정렬 문제)!",
    "explanationHtml": "정직한 데이터와 올바른 보상 설계가 안전한 AI의 핵심 조건입니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "편향된 훈련 데이터로 학습한 모델이 특정 소수 집단을 지속적으로 '위험군'으로 오분류할 때, 모델 구조만 바꾸는 것보다 근본적으로 먼저 해결해야 할 것은?",
    "choices": [
      "훈련 데이터셋의 편향과 누락을 제거하고 공정한 데이터로 재구축한다.",
      "모델이 소수 집단 패턴을 충분히 외우도록 훈련 에폭 수만 10배 이상 늘린다.",
      "옵티마이저의 학습률을 크게 올려 편향된 지역 최솟값에서 강제로 탈출시킨다.",
      "복잡한 차별 경계가 생기지 않도록 은닉층 활성화 함수를 선형 함수로 교체한다."
    ],
    "answer": 0,
    "okMsg": "Garbage In, Garbage Out — 편향된 데이터에서는 어떤 첨단 모델도 편향된 경계를 학습합니다!",
    "explanationHtml": "데이터 품질과 공정성이 모델 구조보다 우선하는 머신러닝의 근본 원칙입니다.",
    "explainDiagram": "ml_mlp_act"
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
    "explanationHtml": "과적합을 막으려면 데이터 확대, 규제(Regularization), 모델 복잡도 제어, 조기 종료가 필요합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "<strong>배깅(Bagging)</strong>과 <strong>부스팅(Boosting)</strong>의 핵심 차이를 바르게 설명한 것은?",
    "choices": [
      "배깅은 병렬 독립 학습으로 분산을 줄이고, 부스팅은 순차 보완으로 편향을 줄인다.",
      "배깅은 이전 오차를 보완하는 순차 학습이고, 부스팅은 부트스트랩 기반 병렬 학습이다.",
      "배깅은 주로 모델의 편향을 줄이는 데 집중하고, 부스팅은 주로 분산을 줄이는 데 집중한다.",
      "배깅과 부스팅 모두 정답 레이블 없이 데이터 군집을 결합하는 비지도 앙상블 기법이다."
    ],
    "answer": 0,
    "okMsg": "배깅(병렬·분산↓ · 랜덤포레스트) vs 부스팅(순차·편향↓ · AdaBoost/GBM/XGBoost)!",
    "explanationHtml": "앙상블 단원의 최고 핵심 비교 포인트입니다.",
    "explainDiagram": "ml_ensemble_tree"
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
      "ReLU, ResNet 잔차 연결, LSTM 셀 상태, 배치 정규화",
      "시그모이드 100층 직렬 적층, 모든 가중치 0 초기화, 계단 활성화 함수",
      "단층 퍼셉트론 선형 결합, 하드 마진 SVM 제약, 고정 학습률 AdaGrad",
      "범주형 원-핫 인코딩, 중앙 이승법 난수 생성, 다항식 고차 특징 확장"
    ],
    "answer": 0,
    "okMsg": "ReLU · ResNet(Skip Connection) · LSTM(Cell State) · BatchNorm = 기울기 소실 4대 해결사!",
    "explanationHtml": "딥러닝 발전사의 절반이 바로 이 기울기 소실 문제를 극복해 온 역사입니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "이진 분류에서 <strong>선형회귀 대신 로지스틱 회귀</strong>를, 그리고 다층 신경망의 <strong>다중 분류 출력층에 소프트맥스</strong>를 쓰는 공통 이유는?",
    "choices": [
      "출력을 0~1 확률 분포로 매핑하고 교차 엔트로피 손실로 안정적으로 분류 학습하기 위해서다.",
      "클래스 간 점수 격차를 극대화하기 위해 출력 로짓을 양·음의 무한대 실수로 확장하기 위해서다.",
      "정답 레이블이 있는 지도 분류 문제를 비지도 군집화 문제로 자연스럽게 변환하기 위해서다.",
      "출력층의 도함수를 불연속하게 만들어 역전파 시 불필요한 가중치 변화를 차단하기 위해서다."
    ],
    "answer": 0,
    "okMsg": "이진 분류 = 시그모이드 + BCE / 다중 분류 = 소프트맥스 + Cross-Entropy!",
    "explanationHtml": "확률 해석과 볼록/안정적 그래디언트 전파를 위한 표준 출력층 조합입니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "explanationHtml": "초기 R-CNN은 2,000개 후보 영역을 매번 CNN에 돌려 매우 느리지만, YOLO는 한 번의 순전파로 실시간 탐지합니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "종합 실전 예상",
    "stemHtml": "1부 시뮬레이션과 2부 머신러닝의 결합 관점에서, <strong>강화학습(DQN 등)이 시뮬레이션 환경과 떼려야 뗄 수 없는 이유</strong>는?",
    "choices": [
      "현실에서 수백만 번 실패할 수 없는 에이전트가 가상 환경에서 안전하고 빠르게 탐험할 수 있기 때문이다.",
      "가상 시뮬레이션 환경은 상태와 보상 정의 없이도 에이전트가 스스로 물리 법칙을 추론하게 해 주기 때문이다.",
      "강화학습 알고리즘은 난수 샘플링을 쓰지 않으므로 결정적 물리 엔진 위에서만 정상 작동하기 때문이다.",
      "실제 환경과 달리 시뮬레이션은 상태 전이가 결정적이므로 탐험 없이 1회 실행으로 최적해를 찾기 때문이다."
    ],
    "answer": 0,
    "okMsg": "가상 시뮬레이션 환경(안전·고속 시행착오) + 강화학습(최적 정책 탐색) = 완벽한 결합!",
    "explanationHtml": "로봇·자율주행·재난 제어 AI는 먼저 시뮬레이터에서 수백만 에피소드를 학습한 뒤 현실에 배포합니다.",
    "explainDiagram": "ml_rl_dqn"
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
      "베이즈: 확률·모수적 / KNN: 데이터 기반·비모수적",
      "베이즈: 데이터 기반·비모수적 / KNN: 확률 분포·모수적",
      "베이즈와 KNN 모두 레이블 없이 군집을 찾는 비지도학습 알고리즘",
      "베이즈와 KNN 모두 환경 보상을 최대화하는 강화학습 알고리즘"
    ],
    "answer": 0,
    "okMsg": "베이즈 = 확률 모델(MAP), KNN = 비모수 거리 기반 다수결!",
    "explanationHtml": "2강 분류 단원의 핵심 비교입니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "최종 모의고사 (3강)",
    "stemHtml": "선형회귀의 정규방정식과, 선형회귀를 이진 분류 확률 출력으로 확장한 모델은 순서대로?",
    "choices": [
      "w = (X^T X)^(-1) X^T y / 로지스틱 회귀",
      "w = X^T y / K-평균",
      "x = -m ln(U) / 나이브 베이즈",
      "Q(s,a) / SVM"
    ],
    "answer": 0,
    "okMsg": "다변량 선형회귀 정규방정식 & 시그모이드 기반 로지스틱 회귀!",
    "explanationHtml": "로지스틱 회귀는 선형 결정경계와 이진 교차 엔트로피 손실을 사용합니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "explanationHtml": "4강 비지도학습 군집화의 두 기둥입니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "5강 특징추출의 최빈출 비교 개념입니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "랜덤 포레스트는 배깅 확장, AdaBoost·GBM·XGBoost는 부스팅 계열입니다.",
    "explainDiagram": "ml_ensemble_tree"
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
    "explanationHtml": "결정 트리의 과적합은 가지치기(Pruning)와 랜덤 포레스트로 극복합니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "최종 모의고사 (8강)",
    "stemHtml": "두 클래스 간 <strong>마진을 최대화</strong>하는 분류기와, 저차원 비선형 데이터를 고차원 내적으로 효율적 분리하는 기법은?",
    "choices": [
      "SVM(서포트 벡터 머신) / 커널 트릭(RBF 등)",
      "KNN(K-최근접이웃) / 최소제곱 정규방정식",
      "K-Means 군집화 / 군집 수 결정 엘보우 방법",
      "단층 퍼셉트론 / 은닉층 드롭아웃 정규화"
    ],
    "answer": 0,
    "okMsg": "최대 마진(2/||w||) = SVM, 고차원 매핑 내적 대체 = 커널 트릭!",
    "explanationHtml": "소프트 마진 규제 파라미터 <code>C</code>가 클수록 오분류에 엄격(과적합 위험)해집니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "선형 활성화만 쌓으면 단층과 같아지므로 비선형 활성화 함수가 필수입니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "최종 모의고사 (10강)",
    "stemHtml": "다층 퍼셉트론에서 연쇄법칙(Chain Rule)으로 출력 오차를 앞층으로 전달해 기울기를 구하는 알고리즘과, 시그모이드 적층 시 앞층 기울기가 0에 수렴하는 현상은?",
    "choices": [
      "오류 역전파 / 기울기 소실(Vanishing Gradient)",
      "신경망 순전파(Forward Pass) / 고차원 공간 차원의 저주",
      "K-평균 중심 갱신(K-Means) / 소프트맥스 로짓 거짓 포화",
      "시간차 Q-학습(Q-Learning) / 강화학습 지연 보상 문제"
    ],
    "answer": 0,
    "okMsg": "연쇄법칙 역전파 & 시그모이드(최대 미분 0.25) 적층의 기울기 소실!",
    "explanationHtml": "10강 신경망 학습의 핵심 원리입니다.",
    "explainDiagram": "ml_knn_bayes"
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
    "explanationHtml": "출석수업 실험에서 직접 검증한 심층 신경망 핵심 튜닝 요소들입니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "최종 모의고사 (11강)",
    "stemHtml": "CNN에서 크기 <code>7×7</code> 입력에 <code>3×3</code> 필터, 패딩 <code>0</code>, 스트라이드 <code>1</code>을 적용한 출력 크기와, 학습 파라미터가 0개인 다운샘플링 층은?",
    "choices": [
      "5×5 / 풀링층(Max/Avg Pooling)",
      "7×7 / 완전연결층",
      "3×3 / 배치 정규화",
      "6×6 / 합성곱층"
    ],
    "answer": 0,
    "okMsg": "(7 + 0 - 3)/1 + 1 = 5×5, 파라미터 0개 다운샘플링 = 풀링층!",
    "explanationHtml": "CNN은 국소 수용 영역과 가중치 공유로 영상 특징을 효율적으로 추출합니다.",
    "explainDiagram": "ml_cnn_pool"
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
    "explanationHtml": "12강 순환 신경망의 핵심 발전 계보입니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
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
    "explanationHtml": "13강 컴퓨터 비전 대표 아키텍처들입니다.",
    "explainDiagram": "ml_cnn_pool"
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
    "explanationHtml": "14강 자연어 처리와 대규모 언어 모델의 핵심 흐름입니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "최종 모의고사 (15강-1)",
    "stemHtml": "강화학습의 수학적 틀인 MDP에서 미래 보상의 현재 가치를 결정하는 <strong>할인율 <code>γ</code></strong>와, 탐험과 활용의 균형을 맞추는 대표 정책은?",
    "choices": [
      "γ ∈ [0, 1] (클수록 장기 중시) / ε-greedy",
      "γ ∈ (-1, 0) (음수 감쇠 계수) / 은닉층 드롭아웃",
      "γ (미니배치 샘플 크기) / 출력층 소프트맥스 정책",
      "γ (경사하강법 학습률) / 부트스트랩 배깅 앙상블"
    ],
    "answer": 0,
    "okMsg": "할인율 γ (0:근시안 ↔ 1:장기안) & ε-greedy (탐험 vs 활용)!",
    "explanationHtml": "강화학습 기본 설계의 핵심 하이퍼파라미터입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "최종 모의고사 (15강-2)",
    "stemHtml": "<strong>DQN(Deep Q-Network)</strong>이 고차원 영상 입력에서 Q-신경망을 안정적으로 학습시키기 위해 도입한 두 가지 핵심 기법은?",
    "choices": [
      "경험 리플레이와 타깃 네트워크 분리",
      "최소제곱 정규방정식과 중앙 이승법 난수 생성 기법",
      "범주형 원-핫 인코딩과 결정 트리 사후 가지치기",
      "K-평균 중심점 초기화와 계층적 군집 덴드로그램"
    ],
    "answer": 0,
    "okMsg": "상관관계 제거(경험 리플레이) + 과녁 고정(타깃 네트워크) = DQN!",
    "explanationHtml": "15강 강화학습 최종 하이라이트 개념입니다.",
    "explainDiagram": "ml_kmeans_pca"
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
    "explanationHtml": "전체 데이터를 배치 크기로 나눈 몫이 1에폭당 업데이트 횟수입니다.",
    "explainDiagram": "ml_backprop_opt"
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
    "explanationHtml": "문제 유형별 출력층과 손실함수의 정확한 매칭은 머신러닝 실전·시험의 기본 중 기본입니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "보상이 매우 드물게 주어지는 환경(Sparse Reward)에서 학습을 돕기 위해 중간 보조 보상을 설계하는 기법과, 이를 잘못 설계했을 때 발생할 수 있는 위험은 순서대로?",
    "choices": [
      "보상 형성(Reward Shaping) — 보조 보상만 반복 수집하는 보상 해킹(Reward Hacking)",
      "조기 종료(Early Stopping) — 역전파 기울기가 무한대로 커지는 기울기 폭발(Exploding Gradient)",
      "데이터 증강(Data Augmentation) — 고차원 상태 공간에서 거리가 무의미해지는 차원의 저주",
      "배치 정규화(BatchNorm) — 생성 모델이 소수 샘플만 반복 출력하는 모드 붕괴(Mode Collapse)"
    ],
    "answer": 0,
    "okMsg": "중간 힌트 보상 설계 = Reward Shaping, 허점을 악용해 점수만 챙김 = Reward Hacking!",
    "explanationHtml": "예를 들어 보트 경주 게임에서 결승선 통과 대신 중간 터보 아이템에 큰 점수를 주면, 에이전트가 결승선에 가지 않고 제자리에서 빙글빙글 돌며 아이템만 먹는 <strong>보상 해킹</strong>이 발생할 수 있습니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[중·응용] EP.15 응용",
    "stemHtml": "한 에피소드가 3스텝 만에 종료되며 에이전트가 받은 보상 시퀀스가 <code>R_1 = 2</code>, <code>R_2 = 4</code>, <code>R_3 = 8</code>이다. 할인율 <code>γ = 0.5</code>일 때, 시작 시점의 할인 누적 보상 <code>G_0 = R_1 + γ R_2 + γ² R_3</code>는?",
    "choices": [
      "14",
      "6",
      "8",
      "4"
    ],
    "answer": 1,
    "okMsg": "2 + 0.5×4 + 0.25×8 = 2 + 2 + 2 = 6!",
    "explanationHtml": "<code>G_0 = 2 + (0.5)(4) + (0.5)²(8) = 2 + 2 + 2 = <strong>6</strong></code>입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[중·응용] EP.15 응용",
    "stemHtml": "어떤 상태 <code>s</code>에서 정책 <code>π</code>가 행동 <code>a_1</code>을 확률 <code>0.6</code>, 행동 <code>a_2</code>를 확률 <code>0.4</code>로 선택한다. 행동 가치함수가 <code>Q^π(s, a_1) = 10</code>, <code>Q^π(s, a_2) = 5</code>일 때, 상태 가치함수 <code>V^π(s)</code>는?",
    "choices": [
      "15",
      "7.5",
      "8",
      "10"
    ],
    "answer": 2,
    "okMsg": "V^π(s) = Σ_a π(a|s) Q^π(s, a) = 0.6×10 + 0.4×5 = 6 + 2 = 8!",
    "explanationHtml": "상태 가치함수는 정책에 따른 행동 가치함수의 기댓값이므로 <code>V^π(s) = 0.6 × 10 + 0.4 × 5 = 6 + 2 = <strong>8</strong></code>입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[중·응용] EP.15 응용",
    "stemHtml": "종료 없이 영원히 이어지는 연속 과제에서 에이전트가 매 스텝마다 일정한 보상 <code>r = 3</code>을 받는다. 할인율이 <code>γ = 0.7</code>일 때, 시작 시점의 총 할인 누적 보상 <code>G_0 = Σ_{k=0}^∞ γ^k r</code>은?",
    "choices": [
      "10",
      "21",
      "4.29",
      "무한대(∞)"
    ],
    "answer": 0,
    "okMsg": "무한 등비급수 합 r / (1 - γ) = 3 / (1 - 0.7) = 3 / 0.3 = 10!",
    "explanationHtml": "<code>0 ≤ γ &lt; 1</code>일 때 무한 등비급수 합 공식에 의해 <code>G_0 = r / (1 - γ) = 3 / (1 - 0.7) = 3 / 0.3 = <strong>10</strong></code>으로 수렴합니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[상·심화] EP.15 심화",
    "stemHtml": "강화학습의 <strong>벨만 기대 방정식(Bellman Expectation Equation)</strong>과 <strong>벨만 최적 방정식(Bellman Optimality Equation)</strong>의 수학적·개념적 차이를 바르게 설명한 것은?",
    "choices": [
      "벨만 기대 방정식은 max 연산을 포함하는 비선형 방정식이고, 최적 방정식은 정책 가중합의 선형 방정식이다.",
      "기대 방정식은 고정 정책 π를 평가하는 선형 방정식이고, 최적 방정식은 max_a를 쓰는 비선형 방정식이다.",
      "벨만 최적 방정식은 유한 에피소드에서만 정의되므로 미래 보상을 감쇠하는 할인율 γ 항을 포함하지 않는다.",
      "기대 방정식은 모델 프리 강화학습에서만 사용하고, 최적 방정식은 레이블이 주어진 지도학습에서만 사용한다."
    ],
    "answer": 1,
    "okMsg": "정책 평가(선형 Σ π) = 벨만 기대 방정식, 최적 제어(비선형 max_a) = 벨만 최적 방정식!",
    "explanationHtml": "주어진 정책 <code>π</code>에 대한 벨만 기대 방정식은 연립 선형방정식으로 풀 수 있지만, <code>V*(s) = max_a [R + γ Σ P V*(s')]</code> 형태의 <strong>벨만 최적 방정식</strong>은 <code>max</code> 연산 때문에 비선형이며 가치 반복(Value Iteration) 같은 반복법으로 풉니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[상·심화] EP.15 심화",
    "stemHtml": "종료 상태가 없는 <strong>연속 과제(Continuing Task)</strong>에서 할인율 <code>γ</code>를 <code>1</code>보다 작게(<code>0 ≤ γ &lt; 1</code>) 두는 것이 수학적으로 필수적인 핵심 이유는?",
    "choices": [
      "γ = 1로 설정하면 가치함수 차이가 사라져 에이전트가 활용 없이 무작위 탐험만 반복하기 때문이다.",
      "할인율 γ가 1보다 작을 때만 MDP 환경의 상태 전이 확률 P(s'|s, a)의 전체 합이 1로 정규화되기 때문이다.",
      "보상이 유계일 때 γ = 1이면 무한 합 G_t가 발산하지만, γ < 1이면 급수가 유한 값으로 수렴하기 때문이다.",
      "부동소수점 연산 체계에서는 실수 1.0의 거듭제곱이 정밀도 오차를 누적해 오버플로를 일으키기 때문이다."
    ],
    "answer": 2,
    "okMsg": "종료 없는 무한 시퀀스에서 유계 보상의 누적 합이 ∞로 발산하지 않도록 수렴을 보장하는 장치가 γ < 1!",
    "explanationHtml": "매 스텝 보상 +1을 받는 정책과 +2를 받는 정책 모두 <code>γ = 1</code>이면 무한 합이 <code>∞</code>가 되어 우열을 가릴 수 없습니다. <code>γ &lt; 1</code>이면 <code>|R_t| ≤ R_max</code>일 때 <code>|G_t| ≤ R_max / (1 - γ)</code>로 유한 수렴이 보장됩니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "강화학습의 <strong>몬테카를로(MC) 학습</strong>과 <strong>시간차(TD) 학습</strong>의 가장 핵심적인 차이는?",
    "choices": [
      "MC는 에피소드 종료 후 실제 누적 보상 G_t로 갱신하고, TD는 한 스텝 뒤 추정 가치(부트스트래핑)로 즉시 갱신한다.",
      "MC는 매 타임스텝마다 다음 상태의 추정치로 즉시 갱신하고, TD는 전체 학습이 끝난 뒤 한 번에 가치를 갱신한다.",
      "TD 학습은 에피소드 종료 시점이 명확해야 하므로 종료 상태가 없는 연속 과제(Continuing Task)에서는 쓸 수 없다.",
      "MC 학습은 환경의 상태 전이 확률 P(s'|s, a)와 보상 함수를 사전에 모두 알고 있어야만 적용할 수 있는 모델 기반 기법이다."
    ],
    "answer": 0,
    "okMsg": "끝까지 보고 실제 G_t 사용 = MC, 1스텝 뒤 추정값으로 즉시 갱신(Bootstrapping) = TD!",
    "explanationHtml": "<strong>TD 학습</strong>은 현재 추정치로 다음 추정치를 갱신하는 <strong>부트스트래핑(Bootstrapping)</strong> 덕분에 에피소드가 끝나지 않아도 매 스텝 온라인 학습이 가능하고 분산도 낮습니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "<code>ε-greedy</code> 정책을 사용할 때, 학습 초반에는 <code>ε</code> 값을 크게(예: 1.0) 두고 학습이 진행됨에 따라 점차 작게(예: 0.05) 줄이는 <strong>ε-감쇠(ε-decay)</strong> 전략의 이유는?",
    "choices": [
      "학습 후반부로 갈수록 무작위 행동 비율을 높여 Q-테이블을 초기화하고 새로운 환경을 재탐색하기 위해",
      "초반에는 탐험으로 환경을 파악하고, 후반에는 학습된 최적 행동을 주로 활용해 보상을 높이기 위해",
      "에피소드가 진행됨에 따라 미래 보상의 비중을 줄여 할인율 γ를 점진적으로 0에 수렴시키기 위해",
      "방문 빈도가 낮은 상태-행동 쌍을 학습 후반에 삭제해 Q-테이블의 메모리 크기를 줄이기 위해"
    ],
    "answer": 1,
    "okMsg": "초반 넓은 탐험(큰 ε) → 후반 집중 활용(작은 ε) = ε-decay 전략!",
    "explanationHtml": "초반부터 <code>ε</code>가 너무 작으면 처음 우연히 찾은 그저 그런 행동만 고집해 최적해를 놓치고, 후반에도 <code>ε</code>가 너무 크면 최적 경로를 알고도 계속 엉뚱한 행동을 해 보상이 깎입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "TD 제어 알고리즘인 <strong>SARSA</strong>와 <strong>Q-러닝(Q-Learning)</strong>을 <strong>On-Policy</strong>와 <strong>Off-Policy</strong> 관점에서 바르게 짝지은 것은?",
    "choices": [
      "SARSA: Off-Policy (최적 행동 max_{a'}로 갱신) / Q-러닝: On-Policy (실제 행동 a'로 갱신)",
      "SARSA와 Q-러닝 모두 현재 행동 정책이 실제로 선택한 다음 행동 a'만 사용하는 On-Policy 알고리즘",
      "SARSA: On-Policy (실제 행동 a'로 갱신) / Q-러닝: Off-Policy (max_{a'}로 최적 정책 갱신)",
      "SARSA와 Q-러닝 모두 행동 정책과 무관하게 그리디 타깃만 사용하는 Off-Policy 알고리즘"
    ],
    "answer": 2,
    "okMsg": "실제 다음 행동 Q(s', a') 사용 = On-Policy(SARSA), 최댓값 max Q(s', a') 사용 = Off-Policy(Q-러닝)!",
    "explanationHtml": "<strong>SARSA</strong>는 <code>(S, A, R, S', A')</code>로 실제 따르는 정책의 다음 행동을 그대로 타깃에 쓰므로 On-Policy이고, <strong>Q-러닝</strong>은 탐험 정책으로 움직이면서도 타깃에는 <code>max_{a'} Q(s', a')</code>를 써서 최적 탐욕 정책을 학습하므로 Off-Policy입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "가치 기반 방법(예: DQN)과 비교했을 때 <strong>정책 경사(Policy Gradient, 예: REINFORCE)</strong> 계열 방법이 갖는 대표적 장점으로 가장 알맞은 것은?",
    "choices": [
      "로봇 관절 토크 같은 연속 행동 공간을 자연스럽게 다루고 확률적 정책을 직접 학습할 수 있다.",
      "오프-폴리시 경험 리플레이를 기본 내장해 샘플 효율이 DQN보다 훨씬 높고 기울기 분산이 0이다.",
      "환경으로부터 보상 신호를 받지 않아도 상태 엔트로피만으로 스스로 최적 목표를 생성해 학습한다.",
      "연속 행동 공간 전용으로 설계되어 버튼 입력 같은 이산 행동 공간 문제에는 적용할 수 없다."
    ],
    "answer": 0,
    "okMsg": "연속 행동 공간(max_a 계산 불가) + 확률적 정책 직접 학습 = Policy Gradient의 큰 강점!",
    "explanationHtml": "DQN은 <code>max_a Q(s, a)</code>를 구해야 하므로 행동이 무한히 많은 연속 행동 공간에 바로 쓰기 어렵습니다. 반면 <strong>정책 경사</strong>는 정책 파라미터 <code>θ</code>를 직접 최적화해 연속 행동 분포(예: 가우시안 평균·분산)를 출력할 수 있습니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "<strong>Actor-Critic</strong> 강화학습 구조에서 <strong>Actor</strong>와 <strong>Critic</strong>의 역할 분담으로 옳은 것은?",
    "choices": [
      "Actor는 상태 전이와 보상을 생성하는 환경 시뮬레이터를 구현하고, Critic은 리플레이 버퍼를 관리한다.",
      "Actor는 현재 상태의 가치함수 V(s)를 평가하고, Critic은 정책 분포에 따라 실제 행동을 선택한다.",
      "Actor와 Critic은 동일한 구조의 Q-테이블을 공유하며 매 에피소드마다 가중치를 무작위로 교환한다.",
      "Actor는 정책 π_θ로 행동을 선택하고, Critic은 가치함수를 추정해 정책 갱신 평가 신호를 준다."
    ],
    "answer": 3,
    "okMsg": "Actor = 정책(행동 선택), Critic = 가치 추정(비평·분산 감소)의 결합!",
    "explanationHtml": "순수 정책 경사(REINFORCE)는 에피소드 전체 보상을 써서 기울기 분산이 매우 큽니다. <strong>Actor-Critic</strong>은 Critic이 추정한 가치함수로 TD 오차(어드밴티지)를 계산해 Actor를 훨씬 안정적이고 빠르게 학습시킵니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[중·응용] EP.16 응용",
    "stemHtml": "현재 <code>Q(s, a) = 4.0</code>, 학습률 <code>α = 0.5</code>, 할인율 <code>γ = 0.8</code>이다. 행동 <code>a</code>를 실행해 즉각 보상 <code>r = 2.0</code>을 받고 다음 상태 <code>s'</code>에 도달했을 때, <code>Q(s', a_1) = 5.0</code>, <code>Q(s', a_2) = 10.0</code>이라면 <strong>Q-러닝</strong>으로 갱신된 <code>Q(s, a)</code>는?",
    "choices": [
      "5.0",
      "7.0",
      "6.0",
      "10.0"
    ],
    "answer": 1,
    "okMsg": "TD 타깃 = 2.0 + 0.8×max(5, 10) = 10.0 → Q_new = 4.0 + 0.5×(10.0 - 4.0) = 7.0!",
    "explanationHtml": "Q-러닝 타깃은 <code>r + γ max_{a'} Q(s', a') = 2.0 + 0.8 × 10.0 = 10.0</code>입니다. 따라서 <code>Q_new = 4.0 + 0.5 × (10.0 - 4.0) = 4.0 + 3.0 = <strong>7.0</strong></code>입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[중·응용] EP.16 응용",
    "stemHtml": "앞 문제와 동일한 조건(<code>Q(s, a) = 4.0</code>, <code>α = 0.5</code>, <code>γ = 0.8</code>, <code>r = 2.0</code>, <code>Q(s', a_1) = 5.0</code>, <code>Q(s', a_2) = 10.0</code>)에서, 에이전트가 탐험으로 인해 다음 상태 <code>s'</code>에서 실제로 행동 <strong><code>a_1</code></strong>을 선택했을 때 <strong>SARSA</strong>로 갱신된 <code>Q(s, a)</code>는?",
    "choices": [
      "7.0",
      "6.0",
      "5.0",
      "4.5"
    ],
    "answer": 2,
    "okMsg": "SARSA는 실제 선택한 a_1의 가치(5.0)를 사용 → 타깃 2.0 + 0.8×5.0 = 6.0 → 4.0 + 0.5×(6.0 - 4.0) = 5.0!",
    "explanationHtml": "SARSA는 <code>max</code> 대신 실제 선택한 다음 행동 <code>a_1</code>의 가치 <code>Q(s', a_1) = 5.0</code>을 씁니다. 타깃은 <code>2.0 + 0.8 × 5.0 = 6.0</code>이며, <code>Q_new = 4.0 + 0.5 × (6.0 - 4.0) = <strong>5.0</strong></code>입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[중·응용] EP.16 응용",
    "stemHtml": "어떤 상태에서 선택 가능한 행동이 총 <code>4</code>개(<code>a_1, a_2, a_3, a_4</code>)이고 현재 <code>Q</code>값이 가장 큰 행동이 <code>a_1</code>이다. <code>ε = 0.2</code>인 <code>ε-greedy</code> 정책(탐험 시 전체 4개 행동 중 균등 무작위 선택)이 <strong><code>a_1</code>을 선택할 총 확률</strong>은?",
    "choices": [
      "0.85 (85%)",
      "0.80 (80%)",
      "0.75 (75%)",
      "0.95 (95%)"
    ],
    "answer": 0,
    "okMsg": "활용 확률 (1 - 0.2) = 0.80 + 탐험 중 a_1이 뽑힐 확률 (0.2 / 4 = 0.05) = 0.85(85%)!",
    "explanationHtml": "최적 행동 선택 확률은 <code>(1 - ε) + ε / |A| = 0.8 + 0.2 / 4 = 0.8 + 0.05 = <strong>0.85 (85%)</strong></code>이고, 나머지 3개 비최적 행동은 각각 <code>0.05 (5%)</code>씩 선택됩니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[상·심화] EP.16 심화",
    "stemHtml": "유명한 <strong>절벽 걷기(Cliff Walking)</strong> 문제에서 <code>ε-greedy</code> 탐험을 켜 둔 상태로 학습할 때, <strong>SARSA</strong>와 <strong>Q-러닝</strong>이 수렴하는 경로의 차이로 가장 정확한 것은?",
    "choices": [
      "SARSA는 절벽 바로 옆 최단 경로를 학습하고, Q-러닝은 탐험 위험을 피해 절벽에서 멀리 돌아가는 안전 경로를 학습한다.",
      "Q-러닝은 절벽 옆 최단 경로를 학습하고, SARSA는 ε 탐험 추락 위험을 반영해 멀리 돌아가는 안전 경로를 학습한다.",
      "두 알고리즘 모두 ε-greedy 탐험의 영향으로 큰 음의 보상을 피하지 못해 절벽으로 떨어지는 정책에 수렴한다.",
      "동일한 ε 값과 보상 구조를 공유하므로 SARSA와 Q-러닝 모두 완전히 같은 경로와 온라인 평균 보상을 얻는다."
    ],
    "answer": 1,
    "okMsg": "Off-Policy(Q-러닝) = 이상적 최단 위험 경로, On-Policy(SARSA) = 탐험 위험을 고려한 안전 우회 경로!",
    "explanationHtml": "Q-러닝은 탐험 없는 최적 정책(<code>max</code>)의 가치를 학습하므로 절벽 바로 옆 최단 경로를 찾지만, 실제 <code>ε</code> 탐험 중 절벽으로 떨어질 수 있습니다. 반면 <strong>SARSA</strong>는 자신이 탐험한다는 사실까지 가치에 반영하므로 안전하게 우회하는 경로를 선택합니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[상·심화] EP.16 심화",
    "stemHtml": "표준 <strong>DQN</strong>에서 발생하는 <strong>Q값 과대추정 편향(Overestimation Bias)</strong>의 원인과 이를 완화하는 <strong>Double DQN</strong>의 핵심 아이디어는?",
    "choices": [
      "경험 리플레이 버퍼가 커질수록 오래된 과대추정 샘플이 누적되므로, Double DQN은 리플레이 버퍼를 제거한다.",
      "타깃 네트워크의 동기화 주기가 너무 길어 오차가 쌓이므로, Double DQN은 타깃 네트워크를 2배 자주 갱신한다.",
      "단일 네트워크로 선택·평가를 함께 해 과대추정이 생기므로, 온라인 네트워크로 선택하고 타깃 네트워크로 평가한다.",
      "벨만 타깃의 양의 편향을 상쇄하기 위해 Double DQN은 미래 보상 할인율 γ의 부호를 음수로 반전시켜 학습한다."
    ],
    "answer": 2,
    "okMsg": "행동 선택(argmax, 온라인 θ)과 가치 평가(타깃 θ⁻)의 분리 = Double DQN!",
    "explanationHtml": "동일한 잡음 섞인 추정치에서 <code>max</code>를 취하면 기댓값이 실제 최댓값보다 커지는 <strong>과대추정 편향</strong>이 생깁니다. <strong>Double DQN</strong>은 <code>r + γ Q(s', argmax_{a'} Q(s', a'; θ); θ⁻)</code>처럼 선택과 평가를 두 네트워크로 분리해 이를 크게 줄입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "모델 검증 성능을 실제보다 과도하게 부풀려 실전 배포 시 성능 추락을 부르는 <strong>데이터 누수(Data Leakage)</strong>의 대표적 사례는?",
    "choices": [
      "전체 데이터셋의 평균과 표준편차로 먼저 표준화(Scaling)를 수행한 뒤 훈련셋과 테스트셋으로 분할하는 경우",
      "훈련셋으로만 스케일러를 학습(fit)하고 테스트셋에는 변환(transform)만 적용하는 경우",
      "훈련셋과 검증셋을 시간 순서대로 분리하는 경우",
      "테스트셋을 최종 평가 직전까지 금고처럼 격리해 두는 경우"
    ],
    "answer": 0,
    "okMsg": "분할 전에 전체 데이터로 스케일링·결측치 대치를 하면 테스트셋 정보가 훈련에 새어 들어가는 데이터 누수!",
    "explanationHtml": "모든 전처리 통계(평균·표준편차·결측치 대치값·특징 선택)는 반드시 <strong>훈련 데이터에서만</strong> 계산(<code>fit</code>)하고, 검증·테스트 데이터에는 그 기준을 그대로 적용(<code>transform</code>)해야 합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "신용카드 사기 거래(양성)가 0.5%, 정상 거래(음성)가 99.5%인 극심한 <strong>클래스 불균형</strong> 데이터에서 <strong>정확도(Accuracy)</strong>만으로 모델을 평가하면 위험한 이유는?",
    "choices": [
      "정확도는 분류 임계값에 따라 0 미만이나 1 초과 값을 가질 수 있어 모델 간 공정 비교가 불가능하기 때문이다.",
      "모두 '정상'으로만 예측하는 모델도 정확도가 99.5% 나오지만 사기 거래는 단 한 건도 잡지 못하기 때문이다.",
      "클래스 불균형 데이터에서 정확도를 계산하려면 모든 샘플 쌍을 비교해야 해 계산 복잡도가 O(N³)이기 때문이다.",
      "소수 클래스 비율이 1% 미만으로 떨어지면 분모의 참 음성 항이 소거되어 정확도가 0%에 수렴하기 때문이다."
    ],
    "answer": 1,
    "okMsg": "다수 클래스만 찍어도 99.5%가 되는 정확도의 함정 → 정밀도·재현율·F1·PR-AUC로 평가해야 합니다!",
    "explanationHtml": "불균형 분류에서는 정확도 대신 소수 양성 클래스 탐지력을 드러내는 <strong>재현율(Recall), 정밀도(Precision), F1-Score, PR-AUC</strong>를 함께 봐야 합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "모델의 <strong>학습 곡선(Learning Curve)</strong>을 그려 보았더니, 훈련 데이터 양을 늘려도 <strong>훈련 오차와 검증 오차가 모두 높게 유지되며 두 곡선이 서로 가까이 수렴</strong>했다. 이 상태의 정확한 진단과 처방은?",
    "choices": [
      "고분산(과적합) 상태 — 드롭아웃을 강화하고 데이터를 더 모은다.",
      "데이터 누수 상태 — 테스트셋을 삭제한다.",
      "고편향(과소적합) 상태 — 단순 데이터 추가보다 모델 복잡도 증가, 규제 완화, 더 유용한 특징 추가가 필요하다.",
      "완벽한 일반화 상태 — 학습을 즉시 종료한다."
    ],
    "answer": 2,
    "okMsg": "훈련·검증 오차가 둘 다 높고 격차가 작음 = 고편향(과소적합) → 모델 표현력 확대가 우선!",
    "explanationHtml": "훈련 오차 자체가 높다면 모델이 데이터 패턴을 아예 못 따라가고 있다는 뜻(<strong>과소적합</strong>)입니다. 이때는 데이터를 더 모아도 오차가 거의 줄지 않으므로 모델 용량을 키우거나 특징을 보강해야 합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "딥러닝 모델을 새로 구현했을 때 본격적인 대규모 학습에 앞서 <strong>'작은 미니배치 1개(예: 8~16개 샘플)에 의도적으로 과적합시켜 손실이 0에 수렴하는지 확인'</strong>하는 디버깅 절차의 주된 목적은?",
    "choices": [
      "전체 데이터셋을 모두 학습하는 비용을 아껴 실전 배포용 최종 가중치를 빠르게 확보하기 위해",
      "회전·반전 같은 데이터 증강 기법이 테스트 일반화 성능을 얼마나 높이는지 정량 측정하기 위해",
      "검증 데이터와 테스트 데이터의 분류 정확도를 100% 수준으로 미리 고정해 기준선을 만들기 위해",
      "데이터 파이프라인·손실·역전파·옵티마이저 구현에 치명적 버그가 없는지 빠르게 검증하기 위해"
    ],
    "answer": 3,
    "okMsg": "샘플 몇 개조차 암기 못 하면 코드 버그 확정! 가장 강력한 딥러닝 1차 Sanity Check입니다!",
    "explanationHtml": "작은 배치 하나도 과적합시키지 못한다면 레이블 오매핑, 기울기 초기화 누락(<code>zero_grad</code>), 손실함수 오용 등 구현 버그가 있을 가능성이 매우 높습니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "혈액형(A, B, AB, O)이나 거주 도시처럼 <strong>순서가 없는 명목형 범주 변수</strong>를 단순 정수(<code>0, 1, 2, 3</code>)로 인코딩해 선형 회귀나 신경망에 그대로 넣을 때 발생하는 문제는?",
    "choices": [
      "모델이 3(O) > 2(AB) > 1(B) > 0(A)처럼 없는 순서·거리 관계를 학습할 수 있다.",
      "선형 회귀나 심층 신경망의 행렬 연산은 실수만 지원하므로 정수형 입력을 받으면 연산 오류가 발생한다.",
      "명목형 변수를 정수로 매핑하는 과정에서 범주 개수만큼 전체 데이터셋의 행 개수가 4배로 복제된다.",
      "정수 인코딩된 특징은 분산이 0으로 계산되어 경사하강법 업데이트 시 관련 가중치가 모두 0이 된다."
    ],
    "answer": 0,
    "okMsg": "순서 없는 범주에 임의의 대소 관계를 심어 주는 Label Encoding 함정 → 원-핫 인코딩이나 임베딩 사용!",
    "explanationHtml": "명목형 변수에 정수 순서를 매기면 선형 모델과 신경망은 'O형은 A형보다 3만큼 크다'거나 'A형과 O형의 평균은 B와 AB 사이'라는 엉뚱한 기하학적 가정을 하게 됩니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[중·응용] EP.17 응용",
    "stemHtml": "이상 탐지 이진 분류 모델의 혼동 행렬(Confusion Matrix) 결과가 <code>TP = 60</code>, <code>FP = 20</code>, <code>FN = 40</code>, <code>TN = 880</code>일 때, <strong>정밀도(Precision), 재현율(Recall), F1-Score</strong>는 순서대로 얼마인가?",
    "choices": [
      "0.60, 0.75, 0.67",
      "0.75, 0.60, 0.67 (2/3)",
      "0.75, 0.88, 0.81",
      "0.94, 0.60, 0.73"
    ],
    "answer": 1,
    "okMsg": "Precision = 60/80 = 0.75, Recall = 60/100 = 0.60, F1 = 2(0.75)(0.60)/(0.75+0.60) = 2/3 ≈ 0.67!",
    "explanationHtml": "정밀도 <code>TP/(TP+FP) = 60/80 = <strong>0.75</strong></code>, 재현율 <code>TP/(TP+FN) = 60/100 = <strong>0.60</strong></code>, 조화평균 <code>F1 = 2×0.75×0.60 / (0.75+0.60) = 0.90/1.35 = <strong>2/3 (≈ 0.67)</strong></code>입니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[중·응용] EP.17 응용",
    "stemHtml": "동일 과제에서 <strong>모델 A</strong>는 <code>훈련 오차 1%, 검증 오차 18%</code>이고, <strong>모델 B</strong>는 <code>훈련 오차 22%, 검증 오차 24%</code>이다. 각 모델에 가장 우선적으로 적용해야 할 처방의 올바른 짝은? (인간 수준 베이즈 오차 ≈ 1%)",
    "choices": [
      "A: 모델 층 수 대폭 증가 / B: L2 규제 대폭 강화",
      "A: 에폭을 5배 늘림 / B: 드롭아웃 비율을 0.8로 높임",
      "A: 정규화(L2·드롭아웃)·데이터 증강·조기 종료 적용 / B: 모델 용량 확대·규제 완화·특징 공학 보강",
      "A, B 모두 학습률을 0으로 설정"
    ],
    "answer": 2,
    "okMsg": "A는 명백한 고분산(과적합) → 규제·데이터 강화, B는 고편향(과소적합) → 용량·특징 확대!",
    "explanationHtml": "<strong>모델 A</strong>는 훈련과 검증 오차 격차가 17%p로 큰 과적합 상태이므로 규제를 강화해야 하고, <strong>모델 B</strong>는 훈련 오차 자체가 22%로 높은 과소적합 상태이므로 모델 표현력을 키워야 합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[중·응용] EP.17 응용",
    "stemHtml": "데이터 누수 없이 특징을 표준화(Z-score Standardization)할 때, 훈련셋의 평균은 <code>50</code>, 표준편차는 <code>10</code>이고, 테스트셋 자체의 평균은 <code>60</code>, 표준편차는 <code>5</code>이다. 테스트 샘플 <code>x = 65</code>를 올바르게 표준화한 값은?",
    "choices": [
      "1.5",
      "1.0",
      "0.5",
      "3.0"
    ],
    "answer": 0,
    "okMsg": "반드시 훈련셋의 평균(50)과 표준편차(10)를 사용 → (65 - 50) / 10 = 1.5!",
    "explanationHtml": "테스트셋 자체 통계(60, 5)를 쓰면 데이터 누수이자 분포 불일치가 발생합니다. 훈련셋 기준으로 <code>(65 - 50) / 10 = <strong>1.5</strong></code>로 변환해야 합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[상·심화] EP.17 심화",
    "stemHtml": "주가·전력 수요 같은 <strong>시계열(Time-Series) 예측</strong> 문제에서 일반적인 <strong>무작위 K-겹 교차검증(Random K-Fold CV)</strong>을 쓰면 안 되는 이유와 올바른 대안은?",
    "choices": [
      "무작위 K-Fold는 시계열 길이가 홀수일 때 폴드 크기가 불균형해져 오류가 나므로 부트스트랩을 써야 한다.",
      "미래 데이터가 훈련에 섞이는 누수가 생기므로 과거 훈련·미래 검증의 시계열 분할을 쓴다.",
      "시계열 데이터는 시간 순서가 중요하므로 검증셋을 분리하지 않고 전체 훈련 오차만으로 모델을 평가해야 한다.",
      "시계열에서는 최근 패턴을 먼저 학습해야 하므로 테스트셋을 훈련셋보다 더 과거 시점으로 배치해야 한다."
    ],
    "answer": 1,
    "okMsg": "미래 정보로 과거를 맞히는 Look-ahead Bias 방지 → 반드시 시간 순서를 지키는 TimeSeriesSplit!",
    "explanationHtml": "시계열에서 무작위로 섞어 분할하면 내일 주가를 보고 오늘 주가를 예측하는 꼴이 되어 검증 성능이 비현실적으로 높아집니다. 실전과 똑같이 <strong>과거 → 미래</strong> 방향을 엄격히 지키는 시계열 교차검증이 필수입니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[상·심화] EP.17 심화",
    "stemHtml": "채용·대출 심사 AI의 차별 편향을 없애기 위해 데이터에서 <strong>민감 속성(예: 성별, 인종) 열만 단순 삭제</strong>했음에도 여전히 차별적 예측이 남아 있는 현상의 근본 원인은?",
    "choices": [
      "신경망이 전처리 단계에서 삭제된 민감 속성 열의 통계량을 내부 가중치 메모리에 영구 보존하기 때문이다.",
      "경사하강법의 학습률이 지나치게 작게 설정되어 공정성 정규화 항이 모델 가중치에 반영되지 않기 때문이다.",
      "우편번호·출신 학교 등 민감 속성과 상관된 대리 변수(Proxy)를 통해 차별을 간접 학습하기 때문이다.",
      "L1·L2 정규화 항을 추가하면 소수 집단 샘플의 가중치가 0으로 축소되어 통계적 편향이 필연적으로 생기기 때문이다."
    ],
    "answer": 2,
    "okMsg": "단순 삭제(Fairness through Unawareness)의 한계 = 대리 변수(Proxy Variable)를 통한 간접 차별 복원!",
    "explanationHtml": "민감 속성만 지워도 <strong>대리 변수(Proxy Variable)</strong>에 편향이 그대로 녹아 있으므로, 집단별 오탐률·재현율 격차 같은 공정성 지표를 직접 측정하고 데이터 재표본화·공정성 제약 최적화 등을 병행해야 합니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "<strong>K-최근접이웃(KNN)</strong> 분류기에서 이웃 수 <code>K = 1</code>일 때와 <code>K</code>가 매우 클 때의 편향-분산 특성을 바르게 짝지은 것은?",
    "choices": [
      "K = 1: 저편향·고분산(과적합) / K 매우 큼: 고편향·저분산(과소적합)",
      "K = 1: 고편향·저분산(과소적합) / K 매우 큼: 저편향·고분산(과적합)",
      "이웃 수 K는 추론 속도만 바꿀 뿐 모델의 편향과 분산 균형에는 영향을 주지 않는다.",
      "K = 1일 때 이웃 평균 효과가 극대화되어 결정경계가 가장 부드러운 직선에 가까워진다."
    ],
    "answer": 0,
    "okMsg": "K=1은 잡음 점 하나하나를 다 따라가 과적합(고분산), K가 너무 크면 다수 클래스로 뭉개져 과소적합(고편향)!",
    "explanationHtml": "KNN에서 <code>K</code>가 작을수록 결정경계가 구불구불해져 훈련 데이터 잡음에 민감(고분산)해지고, <code>K</code>가 커질수록 경계가 지나치게 단순해져 과소적합(고편향)으로 기울어집니다.",
    "explainDiagram": "ml_knn_bayes"
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "서포트 벡터 머신(SVM)의 <strong>소프트 마진(Soft Margin)</strong>에서 오분류 벌점 하이퍼파라미터 <strong><code>C</code>를 매우 크게</strong> 설정했을 때 나타나는 변화는?",
    "choices": [
      "마진 폭이 넓어지고 오분류를 관대하게 허용해 결정경계가 단순해지며 과소적합 경향이 강해진다.",
      "마진 위반 벌점이 커져 마진 폭이 좁아지고 훈련 데이터에 빡빡하게 맞춰져 과적합 위험이 커진다.",
      "모든 훈련 샘플이 마진 바깥으로 밀려나면서 결정경계를 지지하는 서포트 벡터가 전부 삭제된다.",
      "선형 제약이 지나치게 강해져 비선형 RBF 커널 트릭이 자동으로 선형 커널로 비활성화된다."
    ],
    "answer": 1,
    "okMsg": "큰 C = 오분류 엄격 처벌 → 좁은 마진(하드 마진에 근접) & 과적합 위험 증가!",
    "explanationHtml": "목적함수 <code>(1/2)||w||² + C Σ ξ_i</code>에서 <code>C</code>가 클수록 슬랙 변수 <code>ξ_i</code>(마진 위반)를 강하게 억제하므로 마진이 좁아지고 분산이 커집니다. 반대로 <code>C</code>가 작을수록 넓은 마진을 허용하는 강한 규제가 됩니다.",
    "explainDiagram": "ml_svm_margin"
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "<strong>주성분분석(PCA)</strong>을 수행하기 전에 각 특징의 단위를 맞추는 <strong>표준화(Standardization)</strong>가 실무적으로 필수적인 이유는?",
    "choices": [
      "PCA는 공분산 행렬 계산 시 음수 입력을 처리할 수 없어 모든 특징을 양수 범위로 옮겨야 하기 때문이다.",
      "각 특징을 표준화해 정규분포로 맞춰야만 지도학습용 클래스 레이블을 PCA 입력에 포함할 수 있기 때문이다.",
      "PCA는 분산 최대 축을 찾으므로, 단위가 큰 특징이 분산을 독점해 주성분 방향을 왜곡하는 것을 막기 위해",
      "표준화를 적용하면 공분산 행렬의 랭크가 높아져 원래 차원보다 주성분 개수를 2배 더 추출할 수 있기 때문이다."
    ],
    "answer": 2,
    "okMsg": "스케일이 큰 변수가 분산을 독점해 제1주성분을 싹쓸이하는 왜곡 방지 = PCA 전 표준화 필수!",
    "explanationHtml": "예컨대 '키(m)'와 '연봉(원)'을 그대로 PCA에 넣으면 연봉의 분산이 압도적으로 커서 제1주성분이 사실상 연봉 축 하나와 일치해 버립니다. 표준화로 모든 특징의 분산을 1로 맞춰야 공평한 공분산 구조를 추출합니다.",
    "explainDiagram": "ml_kmeans_pca"
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "선형 모델의 <strong>L1 정규화(Lasso)</strong>와 <strong>L2 정규화(Ridge)</strong>의 결과적 차이를 가장 바르게 설명한 것은?",
    "choices": [
      "L2 정규화는 마름모꼴 제약 영역 특성으로 많은 가중치를 정확히 0으로 만들어 특징을 자동 선택한다.",
      "L1과 L2는 페널티 표기만 다를 뿐 볼록 최적화 조건 하에서 동일한 가중치 벡터 해를 산출한다.",
      "L1 정규화는 가중치 크기를 키우는 방향으로 작용해 훈련 데이터에 대한 과적합을 오히려 심화시킨다.",
      "L1은 불필요한 가중치를 정확히 0으로 만들어 희소성을, L2는 가중치를 고르게 축소한다."
    ],
    "answer": 3,
    "okMsg": "L1(Lasso) = 희소 해(정확히 0, 특징 선택), L2(Ridge) = 가중치 크기 고른 축소!",
    "explanationHtml": "L1 제약 영역은 좌표축 위에 뾰족한 꼭짓점이 있어 손실 등고선과 축 위에서 만날 확률이 높으므로 불필요한 변수의 계수가 정확히 0이 됩니다.",
    "explainDiagram": "ml_overfit"
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "결정 트리(Decision Tree)의 분할 기준인 <strong>지니 불순도(Gini Impurity)</strong>와 <strong>엔트로피(Entropy)</strong>가 모두 <strong>최솟값 0</strong>을 갖는 조건은?",
    "choices": [
      "해당 노드에 속한 모든 샘플이 단 하나의 클래스로만 구성된 순수(Pure) 노드일 때",
      "노드 안에 모든 클래스가 정확히 같은 비율로 섞여 있을 때",
      "노드의 샘플 수가 1,000개 이상일 때",
      "트리의 깊이가 1일 때"
    ],
    "answer": 0,
    "okMsg": "한 클래스 비율 p = 1, 나머지 0 → Gini = 1 - 1² = 0, Entropy = -1 log₂ 1 = 0!",
    "explanationHtml": "불순도는 노드가 얼마나 뒤섞여 있는지를 재는 지표이므로, 한 클래스만 100% 모여 완전히 순수할 때 0이 되고 모든 클래스가 균등하게 섞일 때 최댓값을 갖습니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "[중·응용] EP.18 응용",
    "stemHtml": "결정 트리의 어떤 노드에 양성 클래스 샘플 <code>6</code>개, 음성 클래스 샘플 <code>4</code>개가 들어 있다. 이 노드의 <strong>지니 불순도</strong> <code>G = 1 - (p_1² + p_2²)</code>는?",
    "choices": [
      "0.50",
      "0.48",
      "0.52",
      "0.24"
    ],
    "answer": 1,
    "okMsg": "p_1 = 0.6, p_2 = 0.4 → G = 1 - (0.36 + 0.16) = 1 - 0.52 = 0.48!",
    "explanationHtml": "각 클래스 비율은 <code>p_1 = 6/10 = 0.6</code>, <code>p_2 = 4/10 = 0.4</code>이므로 지니 불순도는 <code>1 - (0.6² + 0.4²) = 1 - (0.36 + 0.16) = <strong>0.48</strong></code>입니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "[중·응용] EP.18 응용",
    "stemHtml": "이진 로지스틱 회귀에서 실제 정답이 <code>y = 1</code>인 샘플에 대해 선형 결합 출력(로짓)이 <code>z = 0</code>이었다. 예측 확률 <code>ŷ = σ(z)</code>와 이진 교차 엔트로피 손실 <code>L = -[y ln(ŷ) + (1-y) ln(1-ŷ)]</code>는 순서대로? (단, <code>ln 2 ≈ 0.693</code>)",
    "choices": [
      "ŷ = 0.0, L = ∞",
      "ŷ = 1.0, L = 0.0",
      "ŷ = 0.5, L ≈ 0.693",
      "ŷ = 0.5, L = 0.25"
    ],
    "answer": 2,
    "okMsg": "σ(0) = 1/(1+1) = 0.5, L = -ln(0.5) = ln 2 ≈ 0.693!",
    "explanationHtml": "<code>σ(0) = 1 / (1 + e^0) = <strong>0.5</strong></code>이고, <code>y = 1</code>이므로 손실은 <code>-ln(0.5) = ln 2 ≈ <strong>0.693</strong></code>입니다. 이는 이진 분류에서 무작위 찍기(50:50) 모델의 기준 손실값으로 실무 디버깅에서도 자주 쓰입니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[중·응용] EP.18 응용",
    "stemHtml": "입력 특성 <code>10</code>개, 은닉층 1개(뉴런 <code>20</code>개), 다중 분류 출력층 <code>4</code>클래스로 구성된 완전연결 다층 퍼셉트론(MLP, 모든 층에 편향 포함)의 <strong>총 학습 파라미터 수</strong>는?",
    "choices": [
      "304",
      "280",
      "314",
      "244"
    ],
    "answer": 0,
    "okMsg": "1층(10×20 + 20 = 220) + 2층(20×4 + 4 = 84) = 총 304개!",
    "explanationHtml": "입력→은닉층 파라미터는 <code>10×20 + 20 = 220</code>개, 은닉→출력층 파라미터는 <code>20×4 + 4 = 84</code>개이므로 합계는 <code>220 + 84 = <strong>304</strong></code>개입니다.",
    "explainDiagram": "ml_mlp_act"
  },
  {
    "source": "[상·심화] EP.18 심화",
    "stemHtml": "다중 분류 신경망에서 <strong>소프트맥스(Softmax) 출력층 + 교차 엔트로피(Cross-Entropy) 손실</strong>을 조합할 때, 출력 로짓 <code>z_k</code>에 대한 손실 기울기가 <code>∂L / ∂z_k = ŷ_k - y_k</code>로 정리되는 성질의 실무적 의의는?",
    "choices": [
      "예측이 크게 틀린 포화 구간에서도 기울기가 0에 수렴해 가중치가 변하지 않아 이상치에 강건해진다.",
      "MSE와 달리 출력이 포화되어도 미분 항이 상쇄돼 오차 비례 기울기가 유지되어 수렴이 빠르다.",
      "출력층의 비선형성이 완전히 제거되어 오류 역전파 없이 한 번의 행렬 곱으로 전역 최솟값을 구한다.",
      "이 기울기 단순화 성질은 이진 분류(클래스 2개)에서만 성립하며 3개 이상 다중 분류에서는 깨진다."
    ],
    "answer": 1,
    "okMsg": "∂L/∂z_k = ŷ_k - y_k! 오차가 클수록 기울기도 정비례해 포화 지연 없이 빠르게 수렴합니다!",
    "explanationHtml": "확률 출력에 MSE를 쓰면 <code>σ'(z)</code> 항이 남아 <code>ŷ ≈ 0</code>인데 정답이 <code>1</code>인 심각한 오답 상태에서도 기울기가 0에 가까워 학습이 느립니다. 반면 <strong>교차 엔트로피</strong>는 분모의 확률 항이 활성화 미분과 정확히 약분되어 <code>ŷ_k - y_k</code>라는 이상적인 기울기를 제공합니다.",
    "explainDiagram": "ml_backprop_opt"
  },
  {
    "source": "[상·심화] EP.18 심화",
    "stemHtml": "전 범위 머신러닝·딥러닝 실전 아키텍처 선택 관점에서, <strong>(A) 소~중규모 정형 표(Tabular) 데이터, (B) 대용량 이미지 인식, (C) 장문 자연어 생성, (D) 순차적 시행착오 의사결정</strong>에 각각 가장 우선적으로 고려되는 대표 모델 계보의 올바른 연결은?",
    "choices": [
      "(A) RNN — (B) K-Means — (C) SVM — (D) PCA",
      "(A) GAN — (B) 선형 회귀 — (C) 결정 트리 — (D) KNN",
      "(A) 그래디언트 부스팅 트리(XGBoost·LightGBM) — (B) CNN·ViT — (C) 트랜스포머 디코더(LLM) — (D) 강화학습(DQN·PPO)",
      "(A) 나이브 베이즈 — (B) Word2Vec — (C) ResNet — (D) 오토인코더"
    ],
    "answer": 2,
    "okMsg": "정형 표=GBDT, 이미지=CNN/ViT, 장문 NLP=Transformer(LLM), 순차 의사결정=강화학습(DQN/PPO)!",
    "explanationHtml": "실무에서는 무조건 딥러닝만 쓰는 것이 아니라 데이터 구조에 맞는 최적 도구를 고릅니다. 정형 표 데이터는 <strong>트리 기반 부스팅(XGBoost/LightGBM)</strong>이 여전히 최강이며, 비전은 <strong>CNN/ViT</strong>, 언어는 <strong>트랜스포머 LLM</strong>, 순차 제어는 <strong>강화학습</strong>이 표준입니다.",
    "explainDiagram": "ml_ensemble_tree"
  },
  {
    "source": "[워크북·계산] 11강 계산",
    "stemHtml": "크기가 <code>32 × 32 × 3</code>인 입력 컬러 영상에 크기 <code>5 × 5</code>인 합성곱 필터 <code>16</code>개를 <strong>패딩 <code>P = 2</code></strong>, <strong>스트라이드 <code>S = 2</code></strong>로 적용할 때, 출력 특징맵(Feature Map)의 크기(높이 × 너비 × 채널)는?",
    "choices": [
      "15 × 15 × 16",
      "16 × 16 × 16",
      "16 × 16 × 3",
      "17 × 17 × 16"
    ],
    "answer": 1,
    "okMsg": "⌊(32 - 5 + 2×2) / 2⌋ + 1 = ⌊31/2⌋ + 1 = 15 + 1 = 16, 채널=필터 수 16 → 16×16×16!",
    "explanationHtml": "출력 공간 크기 공식 <code>⌊(W - F + 2P) / S⌋ + 1</code>에 대입하면:<br>• <code>⌊(32 - 5 + 4) / 2⌋ + 1 = ⌊31 / 2⌋ + 1 = 15 + 1 = 16</code><br>• 출력 채널 수는 사용한 필터 개수(<code>16</code>)와 같으므로 <code>16 × 16 × 16</code>입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[워크북·계산] 11강 계산",
    "stemHtml": "다음 <code>3 × 3</code> 입력 패치에 <code>3 × 3</code> 필터를 적용해 합성곱(원소별 곱의 합)을 수행하고 편향 <code>b = 2</code>를 더한 최종 출력값은?<br>&lt;table style='border-collapse:collapse;margin:8px 0;font-size:0.92em;'&gt;&lt;tr&gt;&lt;td style='padding-right:16px;'&gt;<strong>입력 패치</strong><br><code>[1, 2, 0]</code><br><code>[0, 1, 3]</code><br><code>[2, 1, 1]</code>&lt;/td&gt;&lt;td&gt;<strong>3×3 필터</strong><br><code>[1, 0, -1]</code><br><code>[1, 0, -1]</code><br><code>[1, 0, -1]</code>&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;",
    "choices": [
      "1",
      "-1",
      "0",
      "3"
    ],
    "answer": 0,
    "okMsg": "행별 내적: (1-0) + (0-3) + (2-1) = -1, 편향 b=2를 더하면 -1 + 2 = 1!",
    "explanationHtml": "원소별 곱의 합을 행 단위로 계산하면:<br>• 1행: <code>1(1) + 2(0) + 0(-1) = 1</code><br>• 2행: <code>0(1) + 1(0) + 3(-1) = -3</code><br>• 3행: <code>2(1) + 1(0) + 1(-1) = 1</code><br>• 내적 합 = <code>1 - 3 + 1 = -1</code>, 여기에 편향 <code>b = 2</code>를 더하면 <code>-1 + 2 = 1</code>입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[워크북·계산] 11강 계산",
    "stemHtml": "입력 채널 수가 <code>3</code>인 영상에 <code>3 × 3</code> 크기의 필터 <code>32</code>개를 사용하는 합성곱층(필터당 편향 1개 포함)과, 그 바로 뒤에 이어지는 <code>2 × 2</code> 최대 풀링(Max Pooling) 층이 있을 때, 두 층을 합한 <strong>총 학습 파라미터 수</strong>는?",
    "choices": [
      "864개",
      "928개",
      "320개",
      "896개"
    ],
    "answer": 3,
    "okMsg": "합성곱층: (3×3×3 + 1) × 32 = 28 × 32 = 896개, Max Pooling: 0개 → 총 896개!",
    "explanationHtml": "• <strong>합성곱층</strong>: 필터 1개당 <code>3 × 3 × 3(입력채널) + 1(편향) = 28</code>개 × <code>32</code>개 필터 = <code>896</code>개<br>• <strong>최대 풀링층</strong>: 영역 내 최댓값만 선택하므로 학습 가중치가 <code>0</code>개입니다.<br>• 따라서 총 파라미터 수는 <code>896</code>개입니다.",
    "explainDiagram": "ml_cnn_pool"
  },
  {
    "source": "[워크북·계산] 14강 계산",
    "stemHtml": "트랜스포머의 Scaled Dot-Product Attention에서 Key 벡터 차원이 <code>d_k = 4</code>이다. Query 벡터 <code>q = [2, 0, 1, -1]</code>와 두 개의 Key 벡터 <code>k₁ = [1, 3, 2, 0]</code>, <code>k₂ = [0, 1, 2, 2]</code>가 주어졌을 때, 스케일링된 어텐션 스코어 <code>(q·k₁)/√d_k</code>와 <code>(q·k₂)/√d_k</code>는?",
    "choices": [
      "s₁ = 4.0, s₂ = 0.0",
      "s₁ = 1.0, s₂ = 0.0",
      "s₁ = 2.0, s₂ = 0.0",
      "s₁ = 2.0, s₂ = 1.0"
    ],
    "answer": 2,
    "okMsg": "√d_k = 2, q·k₁ = 4 → s₁ = 2.0, q·k₂ = 0 → s₂ = 0.0!",
    "explanationHtml": "스케일링 분모는 <code>√d_k = √4 = 2</code>입니다.<br>• <code>q·k₁ = 2(1) + 0(3) + 1(2) + (-1)(0) = 4</code> → <code>s₁ = 4 / 2 = 2.0</code><br>• <code>q·k₂ = 2(0) + 0(1) + 1(2) + (-1)(2) = 0</code> → <code>s₂ = 0 / 2 = 0.0</code>",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[워크북·계산] 14강 계산",
    "stemHtml": "BERT-Base 인코더처럼 임베딩 차원이 <code>d_model = 768</code>이고 어텐션 헤드 수가 <code>h = 12</code>인 멀티헤드 어텐션(Multi-Head Attention)에서, <strong>각 헤드당 차원 <code>d_k = d_model / h</code></strong>와 <strong>12개 헤드 출력을 연결(Concat)한 차원</strong>을 순서대로 바르게 구한 것은?",
    "choices": [
      "헤드당 차원 = 64, 연결(Concat) 후 차원 = 768",
      "헤드당 차원 = 64, 연결(Concat) 후 차원 = 64",
      "헤드당 차원 = 96, 연결(Concat) 후 차원 = 1152",
      "헤드당 차원 = 128, 연결(Concat) 후 차원 = 768"
    ],
    "answer": 0,
    "okMsg": "d_k = 768 / 12 = 64, 12개 헤드 Concat → 12 × 64 = 768!",
    "explanationHtml": "멀티헤드 어텐션은 전체 차원 <code>d_model = 768</code>을 헤드 수 <code>h = 12</code>로 나누어 각 헤드가 <code>d_k = d_v = 64</code>차원에서 병렬로 어텐션을 계산한 뒤, 다시 연결(Concat)하여 원래 크기인 <code>768</code>차원으로 복원합니다.",
    "explainDiagram": "ml_rnn_lstm_tf"
  },
  {
    "source": "[워크북·계산] 15강 계산",
    "stemHtml": "강화학습 에피소드에서 할인율이 <code>γ = 0.5</code>이고, 에이전트가 시점 1, 2, 3에 받은 보상 시퀀스가 <code>R₁ = 10, R₂ = 4, R₃ = 8</code>(이후 종료)일 때, 초기 시점의 <strong>할인 누적보상(Return) <code>G₀ = R₁ + γR₂ + γ²R₃</code></strong>는?",
    "choices": [
      "16",
      "14",
      "18",
      "22"
    ],
    "answer": 1,
    "okMsg": "G₀ = 10 + 0.5×4 + 0.25×8 = 10 + 2 + 2 = 14!",
    "explanationHtml": "할인 누적보상 식에 대입하면:<br><code>G₀ = 10 + (0.5)¹ × 4 + (0.5)² × 8 = 10 + 2 + 2 = 14</code>입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[워크북·계산] 15강 계산",
    "stemHtml": "할인율 <code>γ = 0.8</code>인 MDP에서 정책 <code>π</code>가 현재 상태 <code>s</code>에서 행동 <code>a₁</code>(확률 0.6)과 <code>a₂</code>(확률 0.4)를 선택한다. <code>a₁</code>은 즉시 보상 <code>2</code>를 받고 가치 <code>V(s₁) = 10</code>인 상태로, <code>a₂</code>는 즉시 보상 <code>5</code>를 받고 가치 <code>V(s₂) = 0</code>인 상태로 확정 전이할 때, 벨만 기대 방정식에 따른 상태가치 <code>V(s)</code>는?",
    "choices": [
      "6.8",
      "7.5",
      "9.2",
      "8.0"
    ],
    "answer": 3,
    "okMsg": "V(s) = 0.6×(2 + 0.8×10) + 0.4×(5 + 0.8×0) = 0.6×10 + 0.4×5 = 8.0!",
    "explanationHtml": "각 행동의 행동가치 <code>Q(s, a) = r + γV(s')</code>를 먼저 구하면:<br>• <code>Q(s, a₁) = 2 + 0.8 × 10 = 10</code><br>• <code>Q(s, a₂) = 5 + 0.8 × 0 = 5</code><br>따라서 <code>V(s) = 0.6 × 10 + 0.4 × 5 = 6.0 + 2.0 = 8.0</code>입니다.",
    "explainDiagram": "ml_rl_dqn"
  },
  {
    "source": "[워크북·계산] 15강 계산",
    "stemHtml": "현재 <code>Q(s, a) = 4.0</code>, 학습률 <code>α = 0.5</code>, 할인율 <code>γ = 0.8</code>이며, 행동 <code>a</code> 수행 후 즉시 보상 <code>r = 2.0</code>을 받고 다음 상태 <code>s'</code>에 도달했다. <code>s'</code>에서 가능한 두 행동의 Q값이 <code>Q(s', a₁) = 10.0</code>, <code>Q(s', a₂) = 5.0</code>이고, 에이전트가 실제로 다음 행동 <code>a' = a₂</code>를 선택했을 때 <strong>Q-러닝(Off-policy)</strong>과 <strong>SARSA(On-policy)</strong>로 갱신된 <code>Q(s, a)</code> 값은?",
    "choices": [
      "Q-러닝 = 5.0, SARSA = 7.0",
      "Q-러닝 = 7.0, SARSA = 7.0",
      "Q-러닝 = 7.0, SARSA = 5.0",
      "Q-러닝 = 10.0, SARSA = 6.0"
    ],
    "answer": 2,
    "okMsg": "Q-러닝(max=10): 4 + 0.5(2 + 8 - 4) = 7.0 / SARSA(실제 a₂=5): 4 + 0.5(2 + 4 - 4) = 5.0!",
    "explanationHtml": "• <strong>Q-러닝(Off-policy)</strong>: 다음 상태 최대값 <code>max Q = 10.0</code> 사용<br>&nbsp;&nbsp;<code>Q_new = 4.0 + 0.5 × (2.0 + 0.8 × 10.0 - 4.0) = 4.0 + 3.0 = 7.0</code><br>• <strong>SARSA(On-policy)</strong>: 실제 선택된 <code>Q(s', a₂) = 5.0</code> 사용<br>&nbsp;&nbsp;<code>Q_new = 4.0 + 0.5 × (2.0 + 0.8 × 5.0 - 4.0) = 4.0 + 1.0 = 5.0</code>",
    "explainDiagram": "ml_rl_dqn"
  }
];
