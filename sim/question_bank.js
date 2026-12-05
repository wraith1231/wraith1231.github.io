window.QUIZ_POOL = [
  {
    "source": "2017-2 기말 기출 (37번)",
    "stemHtml": "다음 시뮬레이션 모델에서 <strong>확률변수를 사용하지 않는</strong> 것은?",
    "choices": [
      "이산형 모델",
      "확률적 모델",
      "결정적 모델",
      "동적 모델"
    ],
    "answer": 2,
    "okMsg": "결정적 모델은 확률변수 없이 입력에 따라 결과가 유일하게 정해집니다!",
    "explanationHtml": "<strong>결정적 모델</strong>은 확률변수를 포함하지 않아 동일한 입력에 항상 동일한 출력을 산출합니다."
  },
  {
    "source": "2017-2 기말 기출 (38번)",
    "stemHtml": "토끼와 여우의 관계처럼 천적과 먹이관계인 두 종족 간의 상호작용으로 인한 종족 수를 예측해 보는 모델은?",
    "choices": [
      "prey-predator 모델",
      "V_y(t+δt)=V_y(t)+a_y*δt",
      "저축문제2",
      "몬테칼로 시뮬레이션"
    ],
    "answer": 0,
    "okMsg": "포식자-피식자(prey-predator) 모델!",
    "explanationHtml": "천적과 먹이의 개체 수 변화를 나타내는 대표적인 결정적 모델이 <strong>prey-predator 모델</strong>입니다."
  },
  {
    "source": "2017-2 기말 기출 (39번)",
    "stemHtml": "다음 중 <strong>확률적 시뮬레이션</strong>에 해당하는 것은?",
    "choices": [
      "저축문제 I",
      "대기행렬문제",
      "공의 탄성문제",
      "population 모델"
    ],
    "answer": 1,
    "okMsg": "저축I·공의 탄성·population은 결정적, 대기행렬문제는 확률적!",
    "explanationHtml": "저축문제 I, 공의 탄성문제, population 모델은 결정적 시뮬레이션이며 <strong>대기행렬문제</strong>는 확률적 시뮬레이션입니다."
  },
  {
    "source": "2018-2 기말 기출 (39번)",
    "stemHtml": "시뮬레이션 모델을 분류하는 방법은 여러 형태가 있다. 다음 중 <strong>상태변수가 확률변수를 사용하는지의 여부</strong>에 따라 분류하는 방법은?",
    "choices": [
      "결정적 모델과 확률적 모델",
      "정적 모델과 동적 모델",
      "이산 모델과 연속 모델",
      "물리적 모델과 수리적 모델"
    ],
    "answer": 0,
    "okMsg": "확률변수 사용 여부 → 결정적 vs 확률적 모델!",
    "explanationHtml": "상태변수에 확률변수가 포함되면 <strong>확률적 모델</strong>, 없으면 <strong>결정적 모델</strong>로 분류합니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "실시스템(Real System), 모델(Model), 시뮬레이터(Simulator)의 관계에 대한 설명으로 가장 알맞은 것은?",
    "choices": [
      "모델은 실시스템을 수학적·논리적으로 추상화한 표현이다.",
      "시뮬레이터는 모델 없이 실시스템만 직접 복제한 물리 장치다.",
      "결정적 시뮬레이션에서는 매 실행마다 다른 결과가 나온다.",
      "실시스템이 존재해야만 시뮬레이션을 수행할 수 있다."
    ],
    "answer": 0,
    "okMsg": "모델 = 실시스템의 추상화, 시뮬레이터 = 모델을 컴퓨터로 실행하는 도구!",
    "explanationHtml": "<strong>모델</strong>은 실시스템의 핵심 특성을 추상화한 것이며, <strong>시뮬레이터</strong>는 이를 컴퓨터 프로그램으로 구현해 모의실험하는 도구입니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "결정적 시뮬레이션의 대표 예인 <strong>저축문제 I</strong>과 <strong>공의 탄성문제</strong>의 공통점은?",
    "choices": [
      "난수 발생기를 반드시 호출한다.",
      "시간이 지남에 따라 확률적 오차가 누적된다.",
      "확률변수 없이 수식과 초기 조건만으로 미래 상태가 유일하게 결정된다.",
      "정적 모델에 해당한다."
    ],
    "answer": 2,
    "okMsg": "결정적 시뮬레이션은 난수 없이 수식과 초기값만으로 유일하게 결정!",
    "explanationHtml": "저축문제 I(고정 이자율)과 공의 탄성문제(중력·반발계수)는 모두 <strong>결정적 시뮬레이션</strong>입니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "공의 탄성문제 시뮬레이션에서 시간 간격 <code>δt</code>를 매우 작게 잡을수록 나타나는 현상은?",
    "choices": [
      "실제 연속 운동 궤적에 더 정밀하게 근사하지만 계산량이 증가한다.",
      "계산 속도가 빨라지고 오차가 커진다.",
      "확률적 모델로 자동 변환된다.",
      "공의 반발계수가 0으로 수렴한다."
    ],
    "answer": 0,
    "okMsg": "시간 간격 δt가 작을수록 정밀도↑, 계산량↑!",
    "explanationHtml": "이산 시간 근사에서 <code>δt</code>를 줄이면 정확도는 높아지지만 반복 계산 횟수가 늘어납니다."
  },
  {
    "source": "2017-2 기말 기출 (40번)",
    "stemHtml": "다음은 시뮬레이션의 특징들이다. <strong>잘못 설명된</strong> 것은?",
    "choices": [
      "시뮬레이션 모델은 개발 상 많은 비용과 시간을 요한다.",
      "시뮬레이션에 의해 산출되는 많은 양의 수치들은 연구 결과에 대하여 과잉의 신뢰를 주는 경향이 있다.",
      "확률적 시뮬레이션 모델은 정확한 값을 요구하는 시스템 최적화 등에 적합하다.",
      "실시스템의 실질적인 구축 없이도 평가할 수 있다."
    ],
    "answer": 2,
    "okMsg": "확률적 시뮬레이션은 근사·평가 도구이지, 정확한 수학적 최적화 도구가 아닙니다!",
    "explanationHtml": "확률적 시뮬레이션은 난수를 사용한 <strong>근사적 평가</strong> 기법이므로 정확한 최적해를 요구하는 최적화에는 부적합합니다."
  },
  {
    "source": "2018-2 기말 기출 (42번)",
    "stemHtml": "다음 중 <strong>시뮬레이션의 장점</strong>은?",
    "choices": [
      "시뮬레이션 모델은 개발 상 많은 비용과 시간을 요한다.",
      "시뮬레이션에 의해 산출되는 많은 양의 수치들은 연구 결과에 대하여 과잉의 신뢰를 주는 경향이 있다.",
      "확률적 시뮬레이션 모델은 정확한 값을 요구하는 시스템 최적화 등에 부적합하다.",
      "실시스템의 실질적인 구축 없이도 시뮬레이션을 이용하여 예측 평가할 수 있다."
    ],
    "answer": 3,
    "okMsg": "실시스템을 직접 짓지 않고도 사전 예측·평가 가능!",
    "explanationHtml": "①②③은 시뮬레이션의 단점(한계)이며, ④가 핵심 <strong>장점</strong>입니다."
  },
  {
    "source": "1강 핵심 예상",
    "stemHtml": "시스템의 상태가 시간에 따라 변하는지 여부에 따라 모델을 분류할 때, <strong>시간의 흐름을 반영하는 모델</strong>은?",
    "choices": [
      "정적 모델",
      "동적 모델",
      "물리적 모델",
      "결정적 모델"
    ],
    "answer": 1,
    "okMsg": "시간 변화 반영 = 동적 모델, 특정 시각 스냅샷 = 정적 모델!",
    "explanationHtml": "시간에 따른 상태 변화를 표현하면 <strong>동적 모델</strong>, 특정 시점의 상태만 표현하면 정적 모델입니다."
  },
  {
    "source": "2018-2 기말 기출 (63번)",
    "stemHtml": "<code>U[0,1)</code>의 난수를 발생시키는 데 사용되는 분포는?",
    "choices": [
      "정규분포",
      "일양분포",
      "포아송분포",
      "지수분포"
    ],
    "answer": 1,
    "okMsg": "U[0,1) = 0 이상 1 미만 구간의 연속 일양분포(균일분포)!",
    "explanationHtml": "<code>U[0,1)</code>은 0과 1 사이의 모든 실수가 동일한 확률 밀도로 나오는 <strong>일양분포(Uniform Distribution)</strong>입니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "난수 <code>U ∈ [0, 1)</code>을 이용해 1부터 6까지의 공정한 주사위 눈을 생성하는 공식으로 올바른 것은?",
    "choices": [
      "<code>int(U * 6) + 1</code>",
      "<code>int(U * 6)</code>",
      "<code>int(U * 5) + 1</code>",
      "<code>int(U * 7)</code>"
    ],
    "answer": 0,
    "okMsg": "0 ≤ 6U < 6 이므로 int(6U)는 0~5, 여기에 +1 하면 1~6!",
    "explanationHtml": "<code>U ∈ [0,1)</code>에 6을 곱해 내림하면 0,1,2,3,4,5가 균등하게 나오므로 1을 더해 1~6을 얻습니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "결정적 모델인 저축문제 I과 달리 <strong>저축문제 II</strong>가 확률적 시뮬레이션이 되는 이유는?",
    "choices": [
      "초기 예금액이 항상 0원이기 때문이다.",
      "이자율이나 입출금 변화가 난수 기반 확률변수로 주어지기 때문이다.",
      "시간 간격을 사용하지 않기 때문이다.",
      "실수 연산을 전혀 쓰지 않기 때문이다."
    ],
    "answer": 1,
    "okMsg": "확률변수(이자율·입출금 변동)가 도입되면 확률적 시뮬레이션!",
    "explanationHtml": "저축문제 II는 변동 이자율 등 불확실한 요소를 <strong>확률변수</strong>로 모델링합니다."
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "확률변수의 분류 중 주사위 눈이나 단위 시간당 도착 고객 수처럼 셀 수 있는 값을 가지는 변수는?",
    "choices": [
      "연속형 확률변수",
      "이산형 확률변수",
      "결정적 상수",
      "정적 변수"
    ],
    "answer": 1,
    "okMsg": "셀 수 있는 값 = 이산형, 구간 내 실수 값 = 연속형!",
    "explanationHtml": "정수나 유한·가산 개의 값을 취하면 <strong>이산형 확률변수</strong>, 구간 내 임의의 실수를 취하면 연속형 확률변수입니다."
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "동전 던지기 시뮬레이션에서 <code>U ∈ [0,1)</code>을 발생시켜 앞면 확률 0.5를 구현할 때 올바른 조건은?",
    "choices": [
      "<code>if (U < 0.5)</code> 앞면, 아니면 뒷면",
      "<code>if (U == 0.5)</code> 앞면, 아니면 뒷면",
      "<code>if (U > 1.0)</code> 앞면, 아니면 뒷면",
      "<code>if (U < 0.0)</code> 앞면, 아니면 뒷면"
    ],
    "answer": 0,
    "okMsg": "U[0,1)에서 P(U < p) = p!",
    "explanationHtml": "일양분포 <code>U[0,1)</code>에서 <code>U < p</code>가 될 확률은 정확히 <code>p</code>입니다."
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "이산형 확률변수에서 각 값이 나올 확률 <code>p_i</code>를 누적해 구간 <code>[0,1)</code>에 매핑하여 표본을 추출하는 방식은?",
    "choices": [
      "누적분포함수(CDF) 역매핑",
      "미분방정식 적분",
      "선형 회귀",
      "고정시간 루프"
    ],
    "answer": 0,
    "okMsg": "누적 확률 구간에 U[0,1)을 떨어뜨려 해당 이산값을 선택!",
    "explanationHtml": "이산 확률분포의 누적 확률 구간을 나누고 난수 <code>U</code>가 속한 구간에 대응하는 값을 선택합니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "컴퓨터 난수 발생기에서 <strong>초기값(seed)</strong>을 동일하게 주었을 때의 결과로 올바른 것은?",
    "choices": [
      "매번 완전히 다른 난수열이 나온다.",
      "동일한 난수열이 재현되어 디버깅과 비교 실험이 가능하다.",
      "난수가 0만 출력된다.",
      "일양분포 조건이 깨진다."
    ],
    "answer": 1,
    "okMsg": "동일 seed → 동일 의사난수열 재현 가능!",
    "explanationHtml": "컴퓨터 의사난수(pseudo-random)는 같은 <code>seed</code>를 넣으면 동일한 수열을 반복 발생시킬 수 있어야 합니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "확률적 시뮬레이션 결과를 해석할 때 가장 올바른 태도는?",
    "choices": [
      "단 1회 실행 결과만으로 시스템의 정확한 참값을 단정한다.",
      "충분한 반복 실행과 통계적 평균·분산 분석으로 신뢰도를 확보한다.",
      "난수 시드를 0으로 고정하면 확률 오차가 완전히 사라진다.",
      "표본 크기가 작을수록 정확도가 높아진다."
    ],
    "answer": 1,
    "okMsg": "확률적 시뮬레이션은 충분한 시행 횟수와 통계적 추정이 필수!",
    "explanationHtml": "난수에 의한 변동이 있으므로 충분한 반복 시행(큰 수의 법칙)과 통계 분석이 필요합니다."
  },
  {
    "source": "2강 핵심 예상",
    "stemHtml": "연속형 확률변수의 예로 가장 적절한 것은?",
    "choices": [
      "하루 동안 도착한 고객 수",
      "주사위를 던져 나온 눈의 수",
      "고객 한 명의 봉사(서비스) 소요 시간",
      "동전을 10번 던져 앞면이 나온 횟수"
    ],
    "answer": 2,
    "okMsg": "시간·길이·무게·온도 등 연속 측정값 = 연속형 확률변수!",
    "explanationHtml": "고객 수, 주사위 눈, 앞면 횟수는 이산형이며 <strong>봉사 소요 시간</strong>은 연속형 확률변수입니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "3강 핵심 예상",
    "stemHtml": "불량률이 10%인 공정에서 난수 <code>U[0,1)</code>로 불량품 발생을 모의할 때, 불량 판정 조건으로 적절한 것은?",
    "choices": [
      "<code>U < 0.1</code>",
      "<code>U > 0.1</code>",
      "<code>U == 0.1</code>",
      "<code>U < 0.9</code>"
    ],
    "answer": 0,
    "okMsg": "P(U < 0.1) = 0.1 (10%)!",
    "explanationHtml": "<code>U[0,1)</code>에서 <code>U < 0.1</code>일 확률이 정확히 10%입니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "2017-2 기말 기출 (36번)",
    "stemHtml": "시뮬레이션 모델의 이용 수준 설명과 이름을 바르게 연결한 것은?<br><small>가. 시스템이나 문제를 정의하고 이해를 주는 — ( )<br>나. 한계적 구성요소를 결정하는 — ( )<br>다. 제안된 해결방안을 종합하고 평가하는 — ( )<br>라. 미래의 개발계획을 예측하고 도와주는 — ( )</small><br><small>[A: 예측 도구, B: 분석 도구, C: 설계평가 도구, D: 설명적 장치]</small>",
    "choices": [
      "가-A, 나-B, 다-C, 라-D",
      "가-A, 나-C, 다-B, 라-D",
      "가-D, 나-A, 다-C, 라-B",
      "가-D, 나-B, 다-C, 라-A"
    ],
    "answer": 3,
    "okMsg": "정의·이해=설명적 장치(D), 한계적 요소=분석(B), 종합평가=설계평가(C), 미래예측=예측(A)!",
    "explanationHtml": "가-D(설명적 장치), 나-B(분석 도구), 다-C(설계평가 도구), 라-A(예측 도구)가 정확한 4대 이용 범주입니다."
  },
  {
    "source": "2018-2 기말 기출 (36번)",
    "stemHtml": "다음은 시뮬레이션 모델의 이용 범주에 대한 설명이다. <strong>틀린</strong> 것은?",
    "choices": [
      "시스템이나 문제를 정의하고 이해를 주는 설명적 기능",
      "미래의 개발계획을 예측하고 도와주는 예측적인 도구",
      "실시스템을 수리적인 공식으로 표현하는 해석적 기능",
      "제안된 해결방안을 종합하고 평가하는 설계평가 도구"
    ],
    "answer": 2,
    "okMsg": "수리적 공식으로 푸는 '해석적 기능'이 아니라 한계적 요소를 찾는 '분석 도구'입니다!",
    "explanationHtml": "시뮬레이션 모델의 4대 이용 범주는 설명적 장치, <strong>분석 도구</strong>, 설계평가 도구, 예측 도구이며 수리적 해석 기능이 아닙니다."
  },
  {
    "source": "2019-2 기말 기출 (36번)",
    "stemHtml": "시뮬레이션 모델의 4가지 이용 수준 중 <strong>공장의 제조공정이나 물류시스템을 분석하고 개선점을 찾는 시뮬레이션</strong>과 가장 관련 있는 것은?",
    "choices": [
      "시스템이나 문제를 정의하는 설명적 장치",
      "한계적(critical) 구성요소를 결정하는 분석 도구",
      "제안된 해결방안을 종합하고 평가하는 설계평가 도구",
      "해석적 문제를 풀이하고 해를 구하는 계산 도구"
    ],
    "answer": 2,
    "okMsg": "개선안·해결방안을 종합 평가하는 설계평가 도구!",
    "explanationHtml": "공식 정답표 기준 ③ <strong>제안된 해결방안을 종합하고 평가하는 설계평가 도구</strong>가 정답입니다."
  },
  {
    "source": "2018-2 / 2019-2 기말 기출 (37번)",
    "stemHtml": "다음은 시스템에 대한 설명이다. <strong>설명이 틀린</strong> 것은?",
    "choices": [
      "관심의 대상이 되는 실세계의 부분집합이다.",
      "어느 목적을 위하여 하나 이상 서로 관련 있는 구성요소가 결합된 것이다.",
      "특별한 대상들의 집합은 하위시스템이 될 수 있다.",
      "모든 외적 요인들은 함수식으로 명시된다. (또는 모든 외적 요인이 입력 데이터가 된다.)"
    ],
    "answer": 3,
    "okMsg": "모든 외적 요인이 입력이나 함수식으로 명시되지는 않습니다! 관심 범위 밖 외적 요인은 제외!",
    "explanationHtml": "시스템의 경계와 관심 대상에 따라 필요한 외적 요인만 입력으로 취급하며, <strong>모든</strong> 외적 요인이 입력 데이터나 함수식으로 명시되지는 않습니다."
  },
  {
    "source": "2018-2 기말 기출 (38번)",
    "stemHtml": "시스템 모델링이 어려운 경우에 대한 설명이다. 괄호 안에 들어갈 내용을 올바르게 나열한 것은?<br><small>가. 인간의 ( )이 시스템의 절대적인 부분을 차지한다.<br>나. ( ) 구성요소들이 중요한 요인이 된다.<br>다. 이용 가능한 ( )이 거의 없다.<br>라. ( )하기 어려운 정책적인 입력들이 요구되는 경우</small>",
    "choices": [
      "의사결정, 랜덤한, 기본규칙, 정량화",
      "기본규칙, 정량화, 의사결정, 랜덤화",
      "기본규칙, 의사결정, 랜덤 규칙, 정량화",
      "의사결정, 정량화된, 기본규칙, 랜덤화"
    ],
    "answer": 0,
    "okMsg": "인간의 의사결정 · 랜덤한 요소 · 기본규칙 부재 · 정량화 어려움!",
    "explanationHtml": "모델링이 어려운 4대 요인: 인간의 <strong>의사결정</strong>, <strong>랜덤한</strong> 구성요소, <strong>기본규칙</strong> 부재, <strong>정량화</strong>하기 어려운 정책 입력."
  },
  {
    "source": "2019-2 기말 기출 (38번)",
    "stemHtml": "다음 중 <strong>모델링을 하기 쉬운 경우</strong>는?",
    "choices": [
      "인간의 의사결정이 시스템의 절대적인 부분을 차지한다.",
      "시스템에 부수되는 물리적인 규칙이 이용 가능하다.",
      "랜덤한 구성요소들이 중요한 요인이 된다.",
      "이용 가능한 기본 규칙이 거의 없다."
    ],
    "answer": 1,
    "okMsg": "물리적 법칙·기본 규칙이 명확할수록 모델링이 쉽습니다!",
    "explanationHtml": "①③④는 모델링이 어려운 경우이며, <strong>물리적인 규칙을 이용할 수 있는 경우</strong> 모델링이 쉽습니다."
  },
  {
    "source": "2019-2 기말 기출 (39번)",
    "stemHtml": "다음 중 <strong>특정 시각에서의 시스템 표현</strong>으로 <strong>몬테칼로 시뮬레이션</strong> 등과 관계있는 모델은?",
    "choices": [
      "결정적 모델",
      "정적 모델",
      "이산 모델",
      "수리적 모델"
    ],
    "answer": 1,
    "okMsg": "특정 시각 스냅샷 · 몬테칼로 시뮬레이션 = 정적 모델!",
    "explanationHtml": "시간의 흐름 없이 특정 시점의 확률적 표본 추출로 결과를 구하는 몬테칼로 시뮬레이션은 <strong>정적 모델</strong>에 해당합니다.", "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "2018-2 기말 기출 (40~41번 통합)",
    "stemHtml": "2차원 난수 50,000개로 1/4원 면적 <code>A = π/4</code>를 구하는 몬테칼로 알고리즘에서 <code>while i <= limit</code> 후 <code>s = count / limit</code>, <code>s = s * 4</code>를 수행할 때, <strong>50,000을 담는 변수</strong>와 <strong>면적 A를 구하는 식</strong>은?",
    "choices": [
      "<code>U</code>, <code>s = s * 4</code>",
      "<code>limit</code>, <code>s = count / limit</code>",
      "<code>count</code>, <code>s = count / limit</code>",
      "<code>s</code>, <code>x = U</code>"
    ],
    "answer": 1,
    "okMsg": "총 시행 횟수 = limit (50,000), 1/4원 면적 A = count / limit, π = 4 * A!",
    "explanationHtml": "<code>limit = 50000</code>이며, 1사분면 단위 정사각형 내 원 내부 비율 <code>count / limit</code>가 면적 <code>A = π/4</code>입니다.", "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "2017-2 기말 기출 (41번)",
    "stemHtml": "일반적인 <strong>시뮬레이션 과정 순서</strong>가 올바른 것은?",
    "choices": [
      "문제의 정의 → 모델설계 → 자료수집 → 모델변환 → 검증 → 실험",
      "모델설계 → 모델변환 → 문제의 정의 → 자료수집 → 검증 → 실험",
      "자료수집 → 문제의 정의 → 모델설계 → 모델변환 → 검증 → 실험",
      "문제의 정의 → 모델설계 → 모델변환 → 자료수집 → 검증 → 실험"
    ],
    "answer": 0,
    "okMsg": "문제 정의 → 모델 설계 → 자료 수집 → 모델 변환 → 검증 → 실험!",
    "explanationHtml": "시뮬레이션 표준 절차는 <strong>문제의 정의 → 모델설계 → 자료수집 → 모델변환 → 검증 → 실험</strong> 순입니다."
  },
  {
    "source": "2018-2 / 2019-2 기말 기출 (43번)",
    "stemHtml": "시뮬레이션 과정에 대한 설명으로 <strong>틀린</strong> 것은?",
    "choices": [
      "문제의 정의: 문제해결의 목적을 포함하여 연구하고자 하는 문제를 정의한다.",
      "모델 설계: 문제의 정의에 따라서 시스템을 수학적이고 논리적인 관계로 추상화한다.",
      "모델 변환: 컴퓨터에서의 처리에 적절하게 모델을 준비·변환한다.",
      "타당성 검토: 모델이 의도한 대로 컴퓨터 프로그램이 수행될 수 있도록 준비·확인하는 단계이다."
    ],
    "answer": 3,
    "okMsg": "프로그램이 의도대로 수행되는지 확인하는 건 '검증(Verification)', 실시스템과 일치하는지 확인하는 게 '타당성(Validation)'!",
    "explanationHtml": "④는 <strong>검증(Verification)</strong>에 대한 설명입니다. 타당성(Validation)은 모델이 실시스템을 정확히 표현했는지 비교 분석하는 단계입니다."
  },
  {
    "source": "2017-2 기말 기출 (42번)",
    "stemHtml": "단일 창구 대기행렬 시뮬레이션 코드 <code>tstep=1, prarr=0.25, seed=35213, mean=4</code>에서 <strong>난수의 초기값</strong>을 나타내는 변수는?",
    "choices": [
      "<code>tstep</code>",
      "<code>prarr</code>",
      "<code>seed</code>",
      "<code>mean</code>"
    ],
    "answer": 2,
    "okMsg": "seed = 난수 초기값!",
    "explanationHtml": "<code>seed = 35213</code>은 난수 발생기의 초기값(종자값)을 저장하는 변수입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 기말 기출 (43번)",
    "stemHtml": "단일 창구 대기행렬 시뮬레이션에서 시간당 15명 도착 시 <code>prarr = 0.25</code>로 설정할 때, <strong>고객의 도착 비율</strong>을 나타내는 변수는?",
    "choices": [
      "<code>tstep</code>",
      "<code>prarr</code>",
      "<code>seed</code>",
      "<code>mean</code>"
    ],
    "answer": 1,
    "okMsg": "prarr = 분당 고객 도착 비율 (15명/60분 = 0.25)!",
    "explanationHtml": "<code>prarr</code>(probability of arrival)은 단위 시간(1분)당 고객 도착 비율을 나타냅니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 기말 기출 (44번)",
    "stemHtml": "단일 창구 대기행렬 시뮬레이션에서 <strong>지금까지 도착한 총 고객의 수</strong>를 표현하는 변수는?",
    "choices": [
      "<code>queue</code>",
      "<code>totque</code>",
      "<code>totarr</code>",
      "<code>tpump</code>"
    ],
    "answer": 2,
    "okMsg": "totarr = total arrivals (누적 도착 고객 수)!",
    "explanationHtml": "고객이 도착할 때마다 <code>totarr = totarr + 1</code>로 증가시키는 변수가 총 도착 고객 수입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 기말 기출 (45번)",
    "stemHtml": "단일 창구 대기행렬 시뮬레이션에서 <strong>고객의 봉사시간(남은 서비스 시간)</strong>을 표현하는 변수는?",
    "choices": [
      "<code>queue</code>",
      "<code>totque</code>",
      "<code>totarr</code>",
      "<code>tpump</code>"
    ],
    "answer": 3,
    "okMsg": "tpump = 현재 창구에서 남은 봉사시간!",
    "explanationHtml": "<code>tpump</code>는 창구(주유기)에서 현재 고객에게 남은 봉사시간을 저장하며 매 스텝 <code>tstep</code>만큼 감소합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "고객 도착 상태가 <strong>시간당 평균 30명</strong>이고 <code>tstep = 1</code>(분)일 때, <code>prarr</code>의 초기값은?",
    "choices": [
      "<code>0.5</code> (1/2)",
      "<code>0.33</code> (1/3)",
      "<code>0.25</code> (1/4)",
      "<code>0.2</code> (1/5)"
    ],
    "answer": 0,
    "okMsg": "30명 / 60분 = 0.5!",
    "explanationHtml": "시간당 30명이므로 1분당 도착 비율은 <code>30 / 60 = 0.5 (1/2)</code>입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "단일 창구 대기행렬 루프에서 <code>if U < prarr * tstep then { arrive = 1; queue = queue + arrive; totarr = totarr + 1 }</code>의 의미는?",
    "choices": [
      "난수 U가 도착 확률보다 작으면 고객 1명이 도착해 대기열에 합류한다.",
      "봉사가 끝난 고객을 대기열에서 제거한다.",
      "시뮬레이션 종료 시간을 1분 연장한다.",
      "난수 초기값을 1 증가시킨다."
    ],
    "answer": 0,
    "okMsg": "U < prarr * tstep → 해당 단위시간에 고객 도착 발생!",
    "explanationHtml": "<code>U[0,1)</code>이 <code>prarr * tstep</code>보다 작을 확률로 고객 도착 사건을 발생시켜 대기열과 총 도착 수를 1 늘립니다."
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "단일 창구 알고리즘에서 <code>if tpump == 0 and queue != 0</code> 조건이 참일 때 수행하는 동작은?",
    "choices": [
      "창구가 비었고 대기 고객이 있으므로 대기열에서 1명을 꺼내 새 봉사시간을 배정한다.",
      "시뮬레이션을 즉시 종료한다.",
      "대기 고객 수를 1 증가시킨다.",
      "현재 시각을 0으로 초기화한다."
    ],
    "answer": 0,
    "okMsg": "tpump == 0 (창구 비어 있음) & queue != 0 (대기자 있음) → queue-1, 새 봉사 시작!",
    "explanationHtml": "창구가 비어 있고 기다리는 고객이 있으면 <code>queue = queue - 1</code> 후 <code>call poissn(seed, mean, p)</code>로 새 봉사시간을 할당합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "단일 창구 알고리즘에서 <code>tpump = tpump - tstep</code> 직후 <code>if tpump < 0 then tpump = 0</code>을 넣는 이유는?",
    "choices": [
      "봉사시간이 음수로 떨어져 <code>tpump == 0</code> 판정을 영원히 놓치는 것을 방지하기 위해서다.",
      "대기열 길이를 음수로 만들기 위해서다.",
      "도착 고객 수를 줄이기 위해서다.",
      "난수 생성 속도를 높이기 위해서다."
    ],
    "answer": 0,
    "okMsg": "실수 감산 오차나 초과 감산으로 음수가 되면 tpump == 0 조건을 못 타므로 0으로 보정!",
    "explanationHtml": "<code>tpump</code>가 0 미만으로 내려가면 창구가 비어 있음에도 다음 고객을 받지 못하므로 반드시 0으로 클램핑합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "<code>call poissn(seed, mean, p)</code> 호출에서 <code>mean = 4</code>가 의미하는 것은?",
    "choices": [
      "평균 봉사시간이 4분인 포아송 분포에서 봉사시간 p를 생성한다.",
      "최대 대기 인원이 4명이다.",
      "봉사 창구가 4개이다.",
      "총 시뮬레이션 시간이 4분이다."
    ],
    "answer": 0,
    "okMsg": "mean = 평균 봉사시간(4분)!",
    "explanationHtml": "포아송 분포 평균 매개변수 <code>mean</code>을 넘겨 새 고객의 봉사시간 <code>p</code>를 얻습니다."
  },
  {
    "source": "4강 핵심 예상",
    "stemHtml": "단일 창구 알고리즘에서 매 반복마다 실행되는 <code>totque = totque + queue</code>의 역할은?",
    "choices": [
      "매 시간 단위마다 대기열에 서 있는 고객 수를 누적 합산한다.",
      "현재 창구에서 봉사 중인 고객 수를 센다.",
      "전체 시뮬레이션 제한 시간을 늘린다.",
      "도착하지 않은 고객 수를 계산한다."
    ],
    "answer": 0,
    "okMsg": "totque = 전체 시간 스텝에 걸친 대기열 길이의 누적합!",
    "explanationHtml": "<code>totque</code>는 이후 평균 대기행렬 길이(<code>aveque</code>)와 평균 대기시간(<code>avgwt</code>)을 구하는 분자가 됩니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 기말 기출 (46번)",
    "stemHtml": "단일 창구 대기행렬 시뮬레이션에서 <strong>평균 대기행렬의 길이(<code>aveque</code>)</strong>를 구하는 공식으로 적당한 것은?",
    "choices": [
      "<code>totque / totarr</code>",
      "<code>totque / arrive</code>",
      "<code>totque / queue</code>",
      "<code>totque / (tlimit / tstep)</code>"
    ],
    "answer": 3,
    "okMsg": "평균 대기행렬 길이 = 누적 대기열(totque) / 총 시간 스텝 수(tlimit / tstep)!",
    "explanationHtml": "시간 단위당 평균 대기 인원이므로 <code>totque</code>를 총 스텝 수 <code>tlimit / tstep</code>으로 나눕니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 / 2018-2 / 2019-2 기말 기출 (47/48/50번)",
    "stemHtml": "대기행렬 시뮬레이션에서 <strong>평균 대기시간(<code>avgwt</code>)</strong>을 구하는 공식으로 가장 적당한 것은?",
    "choices": [
      "<code>totque / totarr</code>",
      "<code>totque / arrive</code>",
      "<code>totque / queue</code>",
      "<code>totque / (tlimit / tstep)</code>"
    ],
    "answer": 0,
    "okMsg": "평균 대기시간 = 총 대기시간 누적(totque) / 총 도착 고객 수(totarr)!",
    "explanationHtml": "고객 1인당 평균 대기시간이므로 누적 대기열(<code>totque</code>, <code>tstep=1</code>일 때 총 대기시간)을 총 고객 수 <code>totarr</code>로 나눕니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 기말 기출 (48번)",
    "stemHtml": "단일 창구 대기행렬 알고리즘에서 <strong>봉사창구를 2개로 늘리려고 한다.</strong> 다음 중 직접 관련되어 알고리즘에서 수정(배열화)되는 변수는?",
    "choices": [
      "<code>queue</code>",
      "<code>totque</code>",
      "<code>tpump</code>",
      "<code>totarr</code>"
    ],
    "answer": 2,
    "okMsg": "창구별 남은 봉사시간 tpump → tpump(1), tpump(2)로 배열화!",
    "explanationHtml": "창구가 2개가 되면 각 창구의 남은 봉사시간을 따로 관리해야 하므로 <code>tpump</code>를 <code>tpump(i)</code>로 수정합니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2019-2 기말 기출 (49번)",
    "stemHtml": "대기행렬 시뮬레이션 코드에서 <strong>평균 대기행렬 길이</strong>를 저장하는 변수는?",
    "choices": [
      "<code>aveque</code>",
      "<code>queue</code>",
      "<code>prarr</code>",
      "<code>tpump</code>"
    ],
    "answer": 0,
    "okMsg": "aveque = average queue length!",
    "explanationHtml": "<code>aveque = totque / (tlimit / tstep)</code>가 평균 대기행렬 길이를 저장합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2019-2 기말 기출 (48번)",
    "stemHtml": "<code>call poissn(seed, mean, p)</code>와 <code>tpump(i) = p</code>에서 <strong>현재 봉사하려는 고객의 봉사시간</strong>을 구해 담는 변수는?",
    "choices": [
      "<code>p</code>",
      "<code>queue</code>",
      "<code>prarr</code>",
      "<code>totque</code>"
    ],
    "answer": 0,
    "okMsg": "포아송 함수가 생성해 돌려주는 봉사시간 변수 = p!",
    "explanationHtml": "<code>poissn</code> 부프로그램이 생성한 봉사시간 값이 출력 매개변수 <code>p</code>에 저장됩니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "단일 창구 시뮬레이션에서 <code>tlimit = 100</code>, <code>tstep = 1</code>, <code>totque = 40</code>, <code>totarr = 20</code>일 때, <code>aveque</code>와 <code>avgwt</code>는 각각 얼마인가?",
    "choices": [
      "<code>aveque = 0.4</code>, <code>avgwt = 2.0</code>",
      "<code>aveque = 2.0</code>, <code>avgwt = 0.4</code>",
      "<code>aveque = 4.0</code>, <code>avgwt = 0.5</code>",
      "<code>aveque = 0.2</code>, <code>avgwt = 5.0</code>"
    ],
    "answer": 0,
    "okMsg": "aveque = 40/100 = 0.4명, avgwt = 40/20 = 2.0분!",
    "explanationHtml": "<code>aveque = 40 / (100/1) = 0.4</code>, <code>avgwt = 40 / 20 = 2.0</code>입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "도착률 λ가 봉사율 μ보다 커서 <strong>λ > μ</strong>인 단일 창구 대기행렬을 장시간 시뮬레이션하면 어떤 현상이 발생하는가?",
    "choices": [
      "대기열 길이와 대기시간이 끝없이 발산(폭증)한다.",
      "대기열 길이가 항상 0으로 유지된다.",
      "봉사 창구 유휴율이 100%가 된다.",
      "평균 대기시간이 음수가 된다."
    ],
    "answer": 0,
    "okMsg": "도착률 > 처리율이면 시스템 불안정(대기열 무한 폭증)!",
    "explanationHtml": "안정적 정상 상태(steady state) 조건은 <code>λ < μ</code>(교통밀도 <code>ρ = λ/μ < 1</code>)입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "단일 창구 알고리즘의 <code>while time < tlimit</code> 루프에서 <code>arrive = 0</code>을 매 스텝 초기에 초기화하는 이유는?",
    "choices": [
      "직전 시간 스텝의 도착 기록이 다음 스텝으로 잘못 이어져 중복 가산되는 것을 막기 위해서다.",
      "총 도착 고객 수 <code>totarr</code>를 0으로 리셋하기 위해서다.",
      "대기열 <code>queue</code>를 매분 비우기 위해서다.",
      "창구 봉사시간을 초기화하기 위해서다."
    ],
    "answer": 0,
    "okMsg": "arrive는 '현재 스텝 도착 여부(0 또는 1)' 플래그이므로 매 스텝 0으로 초기화!",
    "explanationHtml": "<code>arrive</code>를 0으로 초기화하지 않으면 고객이 안 온 스텝에도 이전 1이 남아 대기열이 부풀려집니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "고정시간 진행법 기반 단일 창구 시뮬레이션에서 <code>tstep</code>을 1분에서 0.5분으로 줄였을 때, 같은 <code>tlimit = 100</code>분 동안 루프 총 반복 횟수는?",
    "choices": [
      "50회",
      "100회",
      "200회",
      "400회"
    ],
    "answer": 2,
    "okMsg": "tlimit / tstep = 100 / 0.5 = 200회!",
    "explanationHtml": "총 반복 횟수는 <code>tlimit / tstep = 100 / 0.5 = 200</code>회로 2배 증가합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "5강 핵심 예상",
    "stemHtml": "대기행렬 시스템에서 리틀의 법칙(Little's Law)에 해당하는 평균 대기열 길이 <code>L_q</code>, 도착률 <code>λ</code>, 평균 대기시간 <code>W_q</code>의 관계는?",
    "choices": [
      "<code>L_q = λ · W_q</code>",
      "<code>L_q = λ / W_q</code>",
      "<code>W_q = λ · L_q</code>",
      "<code>L_q = λ + W_q</code>"
    ],
    "answer": 0,
    "okMsg": "L = λW! (aveque = (totarr/tlimit) × (totque/totarr) = totque/tlimit!)",
    "explanationHtml": "<code>aveque = totque/T = (totarr/T) × (totque/totarr) = λ · avgwt</code>로 리틀의 법칙과 정확히 일치합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 기말 기출 (51번)",
    "stemHtml": "단일 창구 대기행렬 표에서 고객 1~4의 도착시간이 각각 <code>1, 3, 6, 8</code>일 때, 2~4번 고객의 <strong>도착간격</strong>을 순서대로 구하면?",
    "choices": [
      "1, 2, 2",
      "2, 3, 2",
      "3, 3, 3",
      "9, 11, 15"
    ],
    "answer": 1,
    "okMsg": "3-1=2, 6-3=3, 8-6=2 → 2, 3, 2!",
    "explanationHtml": "도착간격은 직전 고객과의 도착시간 차이이므로 <code>3-1=2</code>, <code>6-3=3</code>, <code>8-6=2</code>입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 기말 기출 (52번)",
    "stemHtml": "단일 창구 대기행렬 표에서 고객 1~4의 도착시간이 <code>1, 3, 6, 8</code>, 봉사시간이 <code>5, 3, 2, 4</code>일 때(1번 출발시간 6), 2~4번 고객의 <strong>출발시간</strong>은?",
    "choices": [
      "1, 2, 2",
      "2, 3, 2",
      "3, 3, 3",
      "9, 11, 15"
    ],
    "answer": 3,
    "okMsg": "2번: max(3,6)+3=9, 3번: max(6,9)+2=11, 4번: max(8,11)+4=15!",
    "explanationHtml": "출발시간 = <code>max(도착시간, 앞고객 출발시간) + 봉사시간</code>이므로 2번 <code>6+3=9</code>, 3번 <code>9+2=11</code>, 4번 <code>11+4=15</code>입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 기말 기출 (53번)",
    "stemHtml": "위 표(도착 <code>1, 3, 6, 8</code> / 출발 <code>6, 9, 11, 15</code> / 봉사 <code>5, 3, 2, 4</code>)에서 2~4번 고객의 <strong>대기시간</strong>은?",
    "choices": [
      "1, 2, 2",
      "2, 3, 2",
      "3, 3, 3",
      "8, 10, 14"
    ],
    "answer": 2,
    "okMsg": "대기시간 = 봉사시작 - 도착! 2번(6-3=3), 3번(9-6=3), 4번(11-8=3)!",
    "explanationHtml": "2번 <code>6-3=3</code>, 3번 <code>9-6=3</code>, 4번 <code>11-8=3</code>으로 모두 3분 대기합니다."
  },
  {
    "source": "2017-2 기말 기출 (54번)",
    "stemHtml": "위 표(도착 <code>1, 3, 6, 8</code> / 출발 <code>6, 9, 11, 15</code>)에서 <strong>도착사건과 출발사건이 동시에 일어나는 시간</strong>은?",
    "choices": [
      "1",
      "3",
      "6",
      "8"
    ],
    "answer": 2,
    "okMsg": "시각 6에 1번 고객 출발 & 3번 고객 도착이 동시 발생!",
    "explanationHtml": "1번 고객의 출발시간이 6이고 3번 고객의 도착시간도 6이므로 시각 <strong>6</strong>에 동시 발생합니다."
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "단일 창구에서 1번 고객이 시각 2에 도착해 봉사시간 4분이고, 2번 고객이 시각 8에 도착해 봉사시간 3분일 때, 2번 고객의 대기시간과 출발시간은?",
    "choices": [
      "대기시간 0분, 출발시간 11",
      "대기시간 2분, 출발시간 13",
      "대기시간 0분, 출발시간 9",
      "대기시간 1분, 출발시간 12"
    ],
    "answer": 0,
    "okMsg": "1번 출발(6) < 2번 도착(8)이므로 창구가 비어 있어 대기 0, 출발 8+3=11!",
    "explanationHtml": "앞 고객이 시각 6에 이미 떠났으므로 2번 고객은 시각 8에 즉시 봉사를 받아 <code>8 + 3 = 11</code>에 출발합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "단일 창구에서 고객 1~4의 대기시간이 각각 <code>0, 3, 3, 3</code>일 때, 4명 고객의 <strong>평균 대기시간</strong>은?",
    "choices": [
      "2.25분",
      "3.0분",
      "1.5분",
      "4.5분"
    ],
    "answer": 0,
    "okMsg": "(0 + 3 + 3 + 3) / 4 = 9 / 4 = 2.25분!",
    "explanationHtml": "총 대기시간 9분을 총 고객 수 4명으로 나누면 <code>2.25</code>분입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "단일 창구에서 어떤 고객의 <strong>시스템 내 총 체류시간(출발시간 - 도착시간)</strong>과 항상 같은 값은?",
    "choices": [
      "대기시간 + 봉사시간",
      "도착간격 + 봉사시간",
      "대기시간 - 봉사시간",
      "출발시간 + 대기시간"
    ],
    "answer": 0,
    "okMsg": "체류시간 = 대기시간 + 봉사시간!",
    "explanationHtml": "고객이 도착해 떠날 때까지의 시간은 기다린 시간(대기시간)과 서비스 받은 시간(봉사시간)의 합입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "단일 창구 대기행렬에서 <strong>창구 유휴시간(Idle Time)</strong>이 발생하는 조건은?",
    "choices": [
      "다음 고객의 도착시간이 앞 고객의 출발시간보다 클 때",
      "다음 고객의 도착시간이 앞 고객의 출발시간보다 작을 때",
      "봉사시간이 도착간격보다 길 때",
      "대기열 길이가 1 이상일 때"
    ],
    "answer": 0,
    "okMsg": "앞 고객이 떠난 뒤 다음 고객이 늦게 오면 그 사이가 창구 유휴시간!",
    "explanationHtml": "<code>도착시간 > 직전 출발시간</code>일 때 창구가 쉬는 유휴시간이 발생합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "고객 도착시간이 <code>0, 2, 5, 6</code>이고 봉사시간이 <code>3, 2, 2, 1</code>일 때, 4번 고객의 출발시간은?",
    "choices": [
      "7",
      "8",
      "9",
      "10"
    ],
    "answer": 1,
    "okMsg": "1번:0+3=3 → 2번:3+2=5 → 3번:5+2=7 → 4번:7+1=8!",
    "explanationHtml": "1번 출발 3, 2번 출발 <code>max(2,3)+2=5</code>, 3번 출발 <code>max(5,5)+2=7</code>, 4번 출발 <code>max(6,7)+1=8</code>입니다."
  },
  {
    "source": "6강 핵심 예상",
    "stemHtml": "단일 창구 대기행렬 시뮬레이션 표에서 <strong>봉사 시작 시각</strong>을 구하는 일반 공식은?",
    "choices": [
      "<code>max(현재 고객 도착시간, 직전 고객 출발시간)</code>",
      "<code>min(현재 고객 도착시간, 직전 고객 출발시간)</code>",
      "<code>현재 고객 도착시간 + 직전 고객 봉사시간</code>",
      "<code>직전 고객 도착시간 + 현재 고객 봉사시간</code>"
    ],
    "answer": 0,
    "okMsg": "창구가 비어 있으면 도착 즉시, 바쁘면 직전 고객이 떠난 직후 시작 → max!",
    "explanationHtml": "자신이 도착해 있고 동시에 앞 고객이 떠나야 봉사가 시작되므로 둘 중 큰 값(<code>max</code>)입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2018-2 기말 기출 (44~46번 통합)",
    "stemHtml": "복수창구 시뮬레이션 조건이 <strong>도착상태=시간당 30대, 봉사시간=평균 5분, 창구=2, 시뮬레이션 시간=100, 난수 초기값=12345</strong>일 때, <code>prarr</code>, <code>tlimit</code>, <code>seed</code>의 초기값은 순서대로?",
    "choices": [
      "<code>1/2, 100, 12345</code>",
      "<code>1/4, 100, 12345</code>",
      "<code>1/2, 30, 5</code>",
      "<code>1/3, 100, 30</code>"
    ],
    "answer": 0,
    "okMsg": "30대/60분=1/2, tlimit=100, seed=12345!",
    "explanationHtml": "시간당 30대이므로 분당 <code>prarr = 30/60 = 1/2</code>, <code>tlimit = 100</code>, <code>seed = 12345</code>입니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2019-2 기말 기출 (44~47번 통합)",
    "stemHtml": "복수창구 시뮬레이션 조건이 <strong>도착상태=시간당 15대, 봉사시간=평균 5분, 시뮬레이션 시간=150, 난수 초기값=35213</strong>일 때, <code>0.25</code>와 <code>5</code>를 초기값으로 갖는 변수는 순서대로?",
    "choices": [
      "<code>tstep, tlimit</code>",
      "<code>prarr, mean</code>",
      "<code>seed, mean</code>",
      "<code>prarr, tlimit</code>"
    ],
    "answer": 1,
    "okMsg": "15대/60분=0.25(prarr), 평균 봉사 5분(mean)!",
    "explanationHtml": "<code>prarr = 15/60 = 0.25</code>, 평균 봉사시간 <code>mean = 5</code>입니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2018-2 기말 기출 (47번)",
    "stemHtml": "복수창구 대기행렬 알고리즘에서 2개 창구 루프(<code>while(i < 2)</code>)가 끝난 직후, 바깥 루프 끝 빈칸에 들어갈 누적 대기열 갱신 문장은?",
    "choices": [
      "<code>totque = totarr + tpump(i)</code>",
      "<code>totque = totque + totarr</code>",
      "<code>totque = totque + tstep</code>",
      "<code>totque = totque + queue</code>"
    ],
    "answer": 3,
    "okMsg": "모든 창구 배정 후 남은 대기자 queue를 totque에 누적!",
    "explanationHtml": "두 창구 모두 확인해 빈 창구에 대기자를 배정한 뒤 남은 <code>queue</code>를 <code>totque = totque + queue</code>로 합산합니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2018-2 기말 기출 (49번)",
    "stemHtml": "복수창구 출력표에서 <code>ARRIVE=1</code>인 시각이 <code>TIME = 1, 2, 3, 5, 9</code>일 때, <strong>고객들에 대한 도착 시간</strong>을 순서대로 나열한 것은?",
    "choices": [
      "1, 2, 3, 5, 8",
      "1, 2, 3, 5, 9",
      "3, 5, 6, 7, 8",
      "4, 6, 7, 8, 9"
    ],
    "answer": 1,
    "okMsg": "ARRIVE 열이 1인 TIME 행만 읽으면 1, 2, 3, 5, 9!",
    "explanationHtml": "<code>ARRIVE = 1</code>인 시각이 곧 고객 도착 시각이므로 <strong>1, 2, 3, 5, 9</strong>입니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2018-2 기말 기출 (50번)",
    "stemHtml": "위 출력표(도착시간 <code>1, 2, 3, 5, 9</code>)에서 고객들의 <strong>도착시간 간격</strong>을 순서대로 구한 것은? (1번 고객 기준 0 포함)",
    "choices": [
      "0, 1, 1, 2, 4",
      "1, 2, 3, 5, 9",
      "3, 5, 6, 9, 10",
      "3, 5, 5, 3, 9"
    ],
    "answer": 0,
    "okMsg": "첫 고객 0, 이후 2-1=1, 3-2=1, 5-3=2, 9-5=4 → 0, 1, 1, 2, 4!",
    "explanationHtml": "인접한 도착시간의 차를 구하면 <code>0, 1, 1, 2, 4</code>입니다."
  },
  {
    "source": "2018-2 기말 기출 (51번)",
    "stemHtml": "2018-2 복수창구 출력표(TIME 1: TPUMP1=3, TIME 2: TPUMP2=5, TIME 4: TPUMP1=5, TIME 7: TPUMP2=3, TIME 9: TPUMP1=9)에서 <strong>고객들에 대한 봉사 시간</strong>을 순서대로 구한 것은?",
    "choices": [
      "0, 1, 1, 2, 4",
      "1, 2, 3, 5, 9",
      "3, 5, 6, 9",
      "3, 5, 5, 3, 9"
    ],
    "answer": 3,
    "okMsg": "새 고객이 창구에 들어갈 때 새로 찍히는 TPUMP 초기값 = 3, 5, 5, 3, 9!",
    "explanationHtml": "창구가 0이 된 뒤 새로 배정된 초기값들을 순서대로 읽으면 <strong>3, 5, 5, 3, 9</strong>입니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2018-2 기말 기출 (52~53번 통합)",
    "stemHtml": "2018-2 복수창구 출력표에서 <code>TIME=1..11</code> 동안 <code>QUEUE</code> 열에 1이 찍힌 시각이 <code>TIME=3, 5, 6</code> 세 번뿐일 때, <strong>TIME=11 시점의 총 대기시간</strong>과 <strong>4번 고객까지 출발시간</strong>은?",
    "choices": [
      "총 대기시간 1 / 출발 1,2,3,4",
      "총 대기시간 2 / 출발 3,4,7,9",
      "총 대기시간 3 / 출발 4,7,9,10",
      "총 대기시간 4 / 출발 5,6,10,12"
    ],
    "answer": 2,
    "okMsg": "QUEUE 합 = 1+1+1 = 3분! 출발시간 = 1+3=4, 2+5=7, 4+5=9, 7+3=10!",
    "explanationHtml": "<code>totque = Σ QUEUE = 3</code>이며, 각 고객의 봉사 시작+봉사시간으로 1~4번 출발시간은 <strong>4, 7, 9, 10</strong>입니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2019-2 기말 기출 (51~52번 통합)",
    "stemHtml": "2019-2 복수창구 출력표에서 <code>ARRIVE=1</code>인 시각이 <code>1, 2, 4, 6, 8</code>일 때, <strong>도착시간</strong>과 <strong>도착시간 간격</strong>은?",
    "choices": [
      "1,2,4,6,8 / 0,1,2,2,2",
      "1,2,3,5,9 / 1,1,2,2,2",
      "3,5,6,7,8 / 1,1,1,2,3",
      "4,6,7,8,9 / 1,1,2,3,2"
    ],
    "answer": 0,
    "okMsg": "도착 1,2,4,6,8 → 간격 0, 1, 2, 2, 2!",
    "explanationHtml": "도착시각 <code>1,2,4,6,8</code>의 차이는 <code>0, 1, 2, 2, 2</code>입니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2019-2 기말 기출 (53번)",
    "stemHtml": "2019-2 복수창구 출력표(TIME 1: TPUMP1=4, TIME 2: TPUMP2=5, TIME 5: TPUMP1=4, TIME 7: TPUMP2=3, TIME 9: TPUMP1=6)에서 <strong>고객들에 대한 봉사 시간</strong>을 순서대로 구한 것은?",
    "choices": [
      "4, 2, 4, 4, 6",
      "4, 3, 4, 3, 6",
      "4, 5, 4, 3, 6",
      "4, 4, 4, 5, 6"
    ],
    "answer": 2,
    "okMsg": "새로 배정된 TPUMP 초기값 순서: 4, 5, 4, 3, 6!",
    "explanationHtml": "TIME 1(4), TIME 2(5), TIME 5(4), TIME 7(3), TIME 9(6)이므로 <strong>4, 5, 4, 3, 6</strong>입니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2019-2 기말 기출 (54번)",
    "stemHtml": "2019-2 복수창구 출력표(봉사 시작: 1번 t=1(봉사4), 2번 t=2(봉사5), 3번 t=5(봉사4), 4번 t=7(봉사3))에서 <strong>4번 고객까지 출발 시간</strong>을 순서대로 구한 것은?",
    "choices": [
      "1, 4, 6, 8",
      "4, 6, 8, 9",
      "5, 7, 9, 10",
      "5, 6, 10, 12"
    ],
    "answer": 2,
    "okMsg": "1+4=5, 2+5=7, 5+4=9, 7+3=10 → 5, 7, 9, 10!",
    "explanationHtml": "각 창구에서 봉사가 끝나는 시각은 <code>1+4=5</code>, <code>2+5=7</code>, <code>5+4=9</code>, <code>7+3=10</code>입니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2017-2 기말 기출 (49번)",
    "stemHtml": "단일 창구 주유소 시뮬레이션에서 <strong>연료탱크가 평균 18ℓ, 표준편차 2인 정규분포</strong>를 따를 때, 급유량 <code>liters</code>를 생성하는 빈칸 호출문은?",
    "choices": [
      "<code>call random(nseed, nmean, U)</code>",
      "<code>call random(nseed, nmean, stdev, liters)</code>",
      "<code>call normal(nseed, nmean, stdev, liters)</code>",
      "<code>call normal(nseed, prarr, stdev, liters)</code>"
    ],
    "answer": 2,
    "okMsg": "정규확률변수 생성 = call normal(nseed, nmean, stdev, liters)!",
    "explanationHtml": "정규분포 난수 생성은 <code>call normal(nseed, nmean, stdev, liters)</code>로 호출합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2017-2 기말 기출 (50번)",
    "stemHtml": "주유소 대기행렬 알고리즘 <code>tpump = 1.0 + 1.0 / 8.0 * liters;</code>에서 <strong>봉사시간</strong>을 나타내는 변수는?",
    "choices": [
      "<code>liters</code>",
      "<code>queue</code>",
      "<code>tpump</code>",
      "<code>aveque</code>"
    ],
    "answer": 2,
    "okMsg": "liters는 급유량, tpump가 최종 봉사시간!",
    "explanationHtml": "기본 준비 1분 + 리터당 1/8분 급유시간을 합친 <strong><code>tpump</code></strong>가 봉사시간입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2018-2 / 2019-2 기말 기출 (54/55번)",
    "stemHtml": "주유소 정규분포 알고리즘 <code>call normal(nseed, nmean, stdev, liters)</code>에서 <strong>정규확률변수의 평균(연료탱크 평균)</strong>을 나타내는 변수는?",
    "choices": [
      "<code>liters</code>",
      "<code>nseed</code>",
      "<code>nmean</code>",
      "<code>stdev</code>"
    ],
    "answer": 2,
    "okMsg": "nmean = normal mean (정규분포 평균)!",
    "explanationHtml": "<code>nmean</code>이 정규분포 평균, <code>stdev</code>가 표준편차, <code>liters</code>가 생성된 급유량입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2018-2 기말 기출 (55번)",
    "stemHtml": "위 알고리즘 <code>call normal(nseed, nmean, stdev, liters)</code>에서 <strong>정규확률변수의 표준편차</strong>를 나타내는 변수는?",
    "choices": [
      "<code>liters</code>",
      "<code>nseed</code>",
      "<code>nmean</code>",
      "<code>stdev</code>"
    ],
    "answer": 3,
    "okMsg": "stdev = standard deviation (표준편차)!",
    "explanationHtml": "<code>stdev</code>는 연료탱크 용량의 표준편차를 전달하는 매개변수입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "급유시간 공식이 <code>tpump = 1.0 + 1.0 / 8.0 * liters</code>이고 생성된 <code>liters = 24</code>일 때, 해당 고객의 봉사시간 <code>tpump</code>는?",
    "choices": [
      "3.0분",
      "4.0분",
      "5.0분",
      "8.0분"
    ],
    "answer": 1,
    "okMsg": "1.0 + (24 / 8.0) = 1.0 + 3.0 = 4.0분!",
    "explanationHtml": "<code>1.0 + 24 / 8.0 = 4.0</code>분입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "대기행렬 이론의 6대 기본 구성 요소(켄달 표기법 <code>A/B/c/K/N/D</code>)에 <strong>해당하지 않는</strong> 것은?",
    "choices": [
      "도착 과정(분포)",
      "봉사시간 분포와 봉사창구 수",
      "대기열 규율(FIFO, LIFO, 우선순위 등)",
      "컴파일러 최적화 단계"
    ],
    "answer": 3,
    "okMsg": "대기행렬 요소: 도착분포·봉사분포·창구수·시스템용량·모집단크기·대기규율!",
    "explanationHtml": "대기행렬 이론은 도착·봉사·창구 수·용량·모집단·대기규율로 시스템을 정의합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "주유소 시뮬레이션에서 도착용 난수 <code>seed</code>와 봉사시간용 정규난수 <code>nseed</code>를 <strong>별도의 시드 변수로 분리</strong>하는 주된 이유는?",
    "choices": [
      "도착 과정과 봉사 과정의 난수 스트림을 독립적으로 유지하고 재현성을 높이기 위해서다.",
      "변수 개수를 늘려 메모리 사용량을 키우기 위해서다.",
      "도착 고객을 항상 0으로 만들기 위해서다.",
      "정규분포를 일양분포로 바꾸기 위해서다."
    ],
    "answer": 0,
    "okMsg": "난수 스트림 분리 → 도착/봉사 독립성 확보 및 분산 감소 실험 유리!",
    "explanationHtml": "서로 다른 사건(도착 vs 봉사)에 별도 시드를 쓰면 한쪽 조건을 바꿔도 다른 쪽 난수열이 틀어지지 않아 공정한 비교가 가능합니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "대기행렬 규율 중 먼저 도착한 고객이 먼저 서비스를 받는 가장 기본적인 방식은?",
    "choices": [
      "FIFO (FCFS)",
      "LIFO (LCFS)",
      "SIRO",
      "PRI"
    ],
    "answer": 0,
    "okMsg": "FIFO (First-In First-Out) = FCFS (First-Come First-Served)!",
    "explanationHtml": "선착순 봉사 규율은 <strong>FIFO(FCFS)</strong>입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "대기행렬 시스템에서 <code>M/M/1</code> 표기가 의미하는 것은?",
    "choices": [
      "도착간격 지수분포(포아송 도착), 봉사시간 지수분포, 창구 1개",
      "도착간격 정규분포, 봉사시간 정규분포, 창구 1개",
      "결정적 도착, 결정적 봉사, 창구 무한대",
      "도착간격 일양분포, 봉사시간 포아송분포, 창구 2개"
    ],
    "answer": 0,
    "okMsg": "M(Markovian/지수·포아송) / M(지수) / 1(단일창구)!",
    "explanationHtml": "<code>M</code>은 마르코프(무기억성 지수/포아송) 분포를, <code>1</code>은 단일 창구를 뜻합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "7강 핵심 예상",
    "stemHtml": "복수창구 시뮬레이션에서 창구 수를 1개에서 2개로 늘렸을 때 일반적으로 기대되는 결과는?",
    "choices": [
      "평균 대기행렬 길이(<code>aveque</code>)와 평균 대기시간(<code>avgwt</code>)이 감소한다.",
      "총 도착 고객 수(<code>totarr</code>)가 2배로 강제 증가한다.",
      "난수 초기값(<code>seed</code>)이 자동으로 바뀐다.",
      "봉사시간 분포가 결정적으로 바뀐다."
    ],
    "answer": 0,
    "okMsg": "창구 증설 → 처리 용량 증가 → 대기열·대기시간 감소!",
    "explanationHtml": "도착 조건은 동일하므로 처리 능력이 늘어나 평균 대기열과 대기시간이 줄어듭니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "2017-2 기말 기출 (55번)",
    "stemHtml": "다음 이산형 시뮬레이션에 대한 설명 중 <strong>틀린</strong> 것은?",
    "choices": [
      "종속변수에서의 이산적 변화가 어떤 시간에도 일어날 수 있으면 이산형 모델이 되고, 명시된 순간에만 일어날 수 있으면 연속형 모델이 된다.",
      "시뮬레이션 시간에서 종속변수가 사건발생 시간이라고 불리는 특정한 시간에 이산적으로 변화할 경우에 해당한다.",
      "대기행렬 시스템은 이산형 시뮬레이션에 해당되며, 종속변수는 대기행렬 내의 고객 수가 된다.",
      "일반적으로 이산형 모델의 종속변수의 값은 사건발생 시간 사이에는 변하지 않는다."
    ],
    "answer": 0,
    "okMsg": "①은 이산형/연속형 구분을 완전히 뒤바꿔 놓은 오답입니다!",
    "explanationHtml": "이산형 모델은 <strong>사건발생 시간이라는 특정 순간에만</strong> 종속변수가 이산적으로 변하고, 그 사이에는 변하지 않습니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "2017-2 기말 기출 (56번)",
    "stemHtml": "다음 중 <strong>연속형 시뮬레이션 모델링</strong>인 경우는?",
    "choices": [
      "대기행렬 시스템",
      "미분방정식처럼 모델이 상태함수들의 도함수로 표시된다.",
      "호수에 화학약품을 살포하는 경우 호수에 서식하는 특수한 종류의 수가 순간적으로 감소할 수 있다.",
      "우주선이 결합을 완료하면 우주선의 비행을 시뮬레이션하는 방정식은 결합 전의 방정식과는 다르게 바뀌어야 한다."
    ],
    "answer": 1,
    "okMsg": "미분방정식·상태함수의 도함수 표현 = 연속형! (③④는 혼합형, ①은 이산형!)",
    "explanationHtml": "연속형 모델은 상태변수가 시간에 따라 연속적으로 변하며 <strong>미분방정식(도함수)</strong>으로 표현됩니다. ③④는 혼합형 예시입니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "2018-2 기말 기출 (56번)",
    "stemHtml": "다음 설명은 무엇에 관한 것인가?<br><small>“시뮬레이션 모델 개발에 있어서 분석가는 모델 대상이 되는 시스템을 설명하기 위하여 개념적인 기본구조를 갖고 있어야 한다… 어떤 경우이든 간에 모델 작성자에 의해 사용되는 기본구조는 시스템 표현을 명확히 해주는 개념적인 도구가 된다.”</small>",
    "choices": [
      "시스템",
      "시뮬레이터",
      "월드뷰",
      "확률변수"
    ],
    "answer": 2,
    "okMsg": "시스템을 바라보고 표현하는 개념적 기본구조 = 모델링 월드뷰(World View)!",
    "explanationHtml": "시스템의 기능적 관계를 표현하는 전체적인 시각이자 개념적 틀을 <strong>월드뷰(World View)</strong>라고 합니다."
  },
  {
    "source": "2019-2 기말 기출 (56번)",
    "stemHtml": "다음 중 모델링 월드뷰에 대한 설명 중 <strong>틀린</strong> 것은?",
    "choices": [
      "분석가는 모델 대상 시스템을 설명하기 위한 개념적 기본구조(framework)를 갖고 있어야 한다.",
      "이 기본구조는 전체적인 시각인 월드뷰(world view)에 의하여 결정된다.",
      "시뮬레이션 언어를 사용하면 기본구조는 언어에 의해 암시적으로 표현된다.",
      "혼합형 시뮬레이션 모델링의 경우 사건중심 진행방법, 액티비티 관찰중심방법, 프로세스중심 진행방법들이 있다."
    ],
    "answer": 3,
    "okMsg": "사건중심·액티비티 관찰중심·프로세스중심은 '혼합형'이 아니라 '이산형' 시뮬레이션의 3대 진행방법!",
    "explanationHtml": "사건중심·액티비티 관찰중심·프로세스중심 3가지 방법은 <strong>이산형 시뮬레이션</strong> 모델링의 진행방법입니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "2017-2 기말 기출 (57번)",
    "stemHtml": "다음 중 <strong>가변시간 진행법</strong>과 관계없는 것은?",
    "choices": [
      "사건이 발생하면 시간을 진행시킨다.",
      "시뮬레이션 증가시간이 일정하지 않다.",
      "고정시간 진행법과 반대되는 개념이다.",
      "최종 시뮬레이션 시간은 고정된다."
    ],
    "answer": 3,
    "okMsg": "가변시간(사건중심)법은 고객 수 등 사건 기준 종료가 많아 최종 시뮬레이션 시간이 미리 고정되지 않습니다!",
    "explanationHtml": "가변시간 진행법은 다음 사건 시각으로 바로 건너뛰므로 증가시간이 불규칙하며, 보통 처리 고객 수 기준으로 종료해 최종 시각이 고정되지 않습니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "2018-2 기말 기출 (57번)",
    "stemHtml": "다음 중 <strong>고정시간법</strong>의 특징은?",
    "choices": [
      "사건중심으로 진행하는 경우 효율적이다.",
      "처리 고객 수를 미리 알 수 있다.",
      "언제 끝날지 종료 시간을 미리 알 수 없다.",
      "1분, 1시간 등 고정시간 단위로 진행한다."
    ],
    "answer": 3,
    "okMsg": "고정시간법 = tstep(1분 등) 고정 단위로 진행, 종료 시간 고정!",
    "explanationHtml": "고정시간법은 일정한 시간 간격(<code>tstep</code>)마다 시계를 전진시키며 종료 시간(<code>tlimit</code>)이 미리 정해져 있습니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "2019-2 기말 기출 (57번)",
    "stemHtml": "다음 중 <strong>고정시간법</strong>의 특징으로 올바른 것은?",
    "choices": [
      "사건중심으로 진행하는 경우 효율적이다.",
      "종료조건을 봉사 고객 수로 한다.",
      "종료조건을 처리 시간으로 한다.",
      "언제 끝날지 종료 시간을 미리 알 수 없다."
    ],
    "answer": 2,
    "okMsg": "고정시간법 종료조건 = 처리 시간(tlimit)! 가변시간법 = 봉사 고객 수!",
    "explanationHtml": "고정시간법은 <code>while (time < tlimit)</code>처럼 <strong>처리 시간</strong>을 종료조건으로 합니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "연속형 모델과 이산형 모델의 특성이 동시에 나타나는 <strong>혼합형 시뮬레이션</strong>의 예로 가장 적절한 것은?",
    "choices": [
      "우주선이 연속 궤도로 비행하다가 도킹 순간 상태 방정식이 불연속적으로 바뀌는 경우",
      "단일 창구 은행 대기행렬",
      "고정 이자율 저축 문제",
      "동전 던지기 100회 실험"
    ],
    "answer": 0,
    "okMsg": "연속 변화 + 특정 순간 불연속 점프/방정식 전환 = 혼합형!",
    "explanationHtml": "연속적 상태 변화 도중 특정 사건으로 상태값이 순간 변화하거나 미분방정식이 바뀌는 모델이 <strong>혼합형</strong>입니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "사건이 매우 드물게 발생하는 시스템에서 <strong>고정시간 진행법</strong>이 비효율적인 이유는?",
    "choices": [
      "아무 사건도 일어나지 않는 빈 시간 간격까지 매번 루프를 돌며 검사해야 하기 때문이다.",
      "난수를 발생시킬 수 없기 때문이다.",
      "종료 시간을 알 수 없기 때문이다.",
      "연속 미분방정식만 풀 수 있기 때문이다."
    ],
    "answer": 0,
    "okMsg": "사건 없는 빈 스텝을 계속 헛돌기 때문 → 이럴 때 사건중심 가변시간법이 압도적 유리!",
    "explanationHtml": "고정시간법은 사건이 없는 구간에서도 매 <code>tstep</code>마다 반복 계산하는 낭비가 생깁니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "8강 핵심 예상",
    "stemHtml": "이산형 시뮬레이션의 3대 진행방법(월드뷰)이 <strong>아닌</strong> 것은?",
    "choices": [
      "사건중심 진행방법 (Event-scheduling)",
      "액티비티 관찰중심방법 (Activity-scanning)",
      "프로세스중심 진행방법 (Process-interaction)",
      "미분방정식 적분방법 (Continuous-integration)"
    ],
    "answer": 3,
    "okMsg": "이산형 3대 방법 = 사건중심 · 액티비티 관찰중심 · 프로세스중심!",
    "explanationHtml": "미분방정식 적분은 연속형 시뮬레이션 기법입니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "2017-2 / 2018-2 / 2019-2 기말 기출 (58/60번)",
    "stemHtml": "이산사건 진행 방식 대기행렬 주 프로그램 <code>while (numcus < totarr) { call timing; if (next = 1) call arrive else call depart }</code>에서 <strong>시뮬레이션 종료조건으로 처리해야 할 총 고객 수</strong>를 나타내는 변수는?",
    "choices": [
      "<code>totarr</code>",
      "<code>timing</code>",
      "<code>next</code>",
      "<code>nseed</code>"
    ],
    "answer": 0,
    "okMsg": "numcus < totarr → 총 목표 고객 수 = totarr!",
    "explanationHtml": "<code>totarr = 1000</code>처럼 이산사건 시뮬레이션 종료조건인 총 처리 고객 수를 담는 변수가 <strong><code>totarr</code></strong>입니다."
  },
  {
    "source": "2019-2 기말 기출 (58번)",
    "stemHtml": "이산사건 주 프로그램 <code>marrvt = 5.0; mservt = 2.5; totarr = 1000;</code>에서 <strong>고객의 평균 도착시간 간격</strong>을 나타내는 변수는?",
    "choices": [
      "<code>marrvt</code>",
      "<code>mservt</code>",
      "<code>totarr</code>",
      "<code>numcus</code>"
    ],
    "answer": 0,
    "okMsg": "marrvt = mean inter-arrival time (평균 도착시간 간격)!",
    "explanationHtml": "<code>marrvt</code>는 고객 간의 평균 도착시간 간격, <code>mservt</code>는 평균 봉사시간입니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2019-2 기말 기출 (59번)",
    "stemHtml": "이산사건 주 프로그램 <code>marrvt = 5.0; mservt = 2.5; totarr = 1000;</code>에서 <strong>고객의 평균 봉사시간</strong>을 나타내는 변수는?",
    "choices": [
      "<code>marrvt</code>",
      "<code>mservt</code>",
      "<code>totarr</code>",
      "<code>numcus</code>"
    ],
    "answer": 1,
    "okMsg": "mservt = mean service time (평균 봉사시간)!",
    "explanationHtml": "<code>mservt</code>가 고객의 평균 봉사시간을 나타냅니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "2018-2 기말 기출 (60번)",
    "stemHtml": "이산사건 시뮬레이션 <code>arrive</code> 부프로그램에서 <code>tne[1] = time + e_arr</code>, <code>tne[2] = time + e_dep</code>일 때, <strong>다음에 도착하는 고객의 예정 시간</strong>을 저장하는 변수는?",
    "choices": [
      "<code>e_arr</code>",
      "<code>e_dep</code>",
      "<code>tne[1]</code>",
      "<code>tne[2]</code>"
    ],
    "answer": 2,
    "okMsg": "tne[1] = time of next arrival event (다음 도착 시각), tne[2] = 다음 출발 시각!",
    "explanationHtml": "<code>e_arr</code>는 도착 간격이며, 현재 시각에 더한 <strong><code>tne[1]</code></strong>이 다음 고객의 도착 예정 시각입니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 시뮬레이션에서 <code>call timing</code> 부프로그램이 수행하는 핵심 역할은?",
    "choices": [
      "사건 목록(<code>tne[1]</code>, <code>tne[2]</code>) 중 가장 이른 다음 사건을 골라 <code>next</code>를 정하고 시뮬레이션 시계 <code>time</code>을 그 시각으로 점프시킨다.",
      "모든 고객의 대기시간을 0으로 초기화한다.",
      "난수 초기값 <code>seed</code>를 변경한다.",
      "최종 보고서를 출력하고 프로그램을 종료한다."
    ],
    "answer": 0,
    "okMsg": "timing = 사건 목록에서 최소 시각 사건 선택(next) + 시계(time) 전진!",
    "explanationHtml": "<code>timing</code> 루틴은 예정된 사건 중 가장 빠른 시각을 찾아 <code>next</code>(1:도착, 2:출발)를 결정하고 <code>time</code>을 전진시킵니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 시뮬레이션의 초기 설정 루틴 <code>call init</code>에서 아직 봉사 중인 고객이 없을 때 다음 출발 예정 시각 <code>tne[2]</code>를 어떻게 초기화하는가?",
    "choices": [
      "매우 큰 값(무한대 <code>10^30</code> 등)으로 설정해 첫 사건으로 도착이 먼저 선택되게 한다.",
      "0으로 설정해 출발 사건부터 실행되게 한다.",
      "음수(-1)로 설정한다.",
      "<code>totarr</code>와 같은 값으로 설정한다."
    ],
    "answer": 0,
    "okMsg": "출발할 고객이 없으므로 tne[2] = 매우 큰 값(∞) → timing이 tne[1](도착) 선택!",
    "explanationHtml": "빈 시스템에서는 출발 사건이 일어날 수 없으므로 <code>tne[2]</code>를 아주 큰 수로 초기화해야 첫 도착이 먼저 선택됩니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 시뮬레이션에서 <code>if (next = 1) then call arrive else call depart</code>의 분기 의미는?",
    "choices": [
      "다음 사건이 도착(1)이면 도착 부프로그램을, 출발(2)이면 출발 부프로그램을 호출한다.",
      "창구 번호가 1번이면 도착, 2번이면 출발을 처리한다.",
      "고객 수가 1명일 때만 도착을 처리한다.",
      "시뮬레이션 시간이 1분일 때만 도착을 처리한다."
    ],
    "answer": 0,
    "okMsg": "next = 1 → arrive(도착 사건), next = 2 → depart(출발 사건)!",
    "explanationHtml": "<code>next</code>는 <code>timing</code>이 선정한 다음 사건 유형 번호입니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 시뮬레이션에서 <code>numcus</code> 변수가 의미하는 것은?",
    "choices": [
      "지금까지 봉사를 시작(또는 완료)한 고객의 누적 수",
      "현재 대기열에 서 있는 고객 수",
      "봉사 창구의 총 개수",
      "다음 사건까지의 시간 간격"
    ],
    "answer": 0,
    "okMsg": "numcus = number of customers (처리 진행 고객 수, totarr 도달 시 종료)!",
    "explanationHtml": "<code>while (numcus < totarr)</code>에서 목표 고객 수 <code>totarr</code>에 도달할 때까지 카운트하는 변수입니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 시뮬레이션에서 <code>call report</code>가 호출되는 시점은?",
    "choices": [
      "<code>while (numcus < totarr)</code> 루프가 완전히 종료된 직후",
      "매 고객이 도착할 때마다",
      "<code>init</code> 호출 직전",
      "대기열이 비어 있을 때마다"
    ],
    "answer": 0,
    "okMsg": "모든 목표 고객 처리 후 마지막에 call report로 통계 보고서 출력!",
    "explanationHtml": "시뮬레이션 메인 루프가 끝난 뒤 평균 대기시간, 평균 대기열 길이, 창구 이용률 등을 산출해 출력합니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "사건 목록 <code>tne[1] = 12.4</code>(도착), <code>tne[2] = 9.8</code>(출발)일 때, <code>call timing</code> 실행 후 <code>time</code>과 <code>next</code>의 값은?",
    "choices": [
      "<code>time = 9.8, next = 2</code>",
      "<code>time = 12.4, next = 1</code>",
      "<code>time = 22.2, next = 1</code>",
      "<code>time = 2.6, next = 2</code>"
    ],
    "answer": 0,
    "okMsg": "더 이른 시각인 tne[2] = 9.8이 선택되므로 time = 9.8, next = 2(출발)!",
    "explanationHtml": "가장 빠른 예정 사건 시각을 고르므로 <code>9.8 < 12.4</code>에 따라 <code>next = 2</code>, <code>time = 9.8</code>이 됩니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "2017-2 기말 기출 (59번)",
    "stemHtml": "이산사건 <code>arrive</code> 부프로그램에서 다음 도착 시각 <code>tne[1] = time + e_arr</code> 직전 빈칸에 들어갈 지수확률변수 생성 호출문은?",
    "choices": [
      "<code>call expon(seed, marrvt, e_arr)</code>",
      "<code>call expon(seed, mservt, e_arr)</code>",
      "<code>call expon(seed, marrvt, tne[1])</code>",
      "<code>call expon(seed, mservt, tne[1])</code>"
    ],
    "answer": 0,
    "okMsg": "도착 간격 e_arr 생성 = 평균 도착간격 marrvt 전달 → call expon(seed, marrvt, e_arr)!",
    "explanationHtml": "다음 도착까지의 시간 간격 <code>e_arr</code>를 평균 도착간격 <code>marrvt</code>로 생성한 뒤 <code>tne[1] = time + e_arr</code>에 더합니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "2017-2 기말 기출 (60번)",
    "stemHtml": "이산사건 <code>arrive</code> 부프로그램의 <code>if (status = 0)</code> 블록 안에서 <code>tne[2] = time + e_dep</code> 직전 빈칸에 들어갈 봉사시간 생성 호출문은?",
    "choices": [
      "<code>call expon(nseed, marrvt, tne[2])</code>",
      "<code>call expon(nseed, mservt, tne[2])</code>",
      "<code>call expon(nseed, marrvt, e_dep)</code>",
      "<code>call expon(nseed, mservt, e_dep)</code>"
    ],
    "answer": 3,
    "okMsg": "봉사시간 e_dep 생성 = 평균 봉사시간 mservt 전달 → call expon(nseed, mservt, e_dep)!",
    "explanationHtml": "창구가 비어 있을 때(<code>status = 0</code>) 즉시 봉사를 시작하므로 <code>mservt</code>를 넘겨 <code>e_dep</code>를 생성합니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "2018-2 기말 기출 (59번)",
    "stemHtml": "이산사건 시뮬레이션에서 <strong>현재 고객의 봉사시간을 구하려고 한다(<code>call expon(nseed, mservt, e_dep)</code>).</strong> 관계없는 변수는?",
    "choices": [
      "<code>nseed</code>",
      "<code>e_dep</code>",
      "<code>marrvt</code>",
      "<code>mservt</code>"
    ],
    "answer": 2,
    "okMsg": "marrvt는 도착 간격 평균이므로 봉사시간 계산과는 무관!",
    "explanationHtml": "봉사시간 계산에는 <code>nseed</code>, <code>mservt</code>, <code>e_dep</code>가 쓰이며 <code>marrvt</code>는 도착 간격용입니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 <code>arrive</code> 부프로그램에서 <code>status = 0</code>과 <code>status = 1</code>이 각각 의미하는 창구 상태는?",
    "choices": [
      "<code>status = 0</code>은 창구 유휴(Idle), <code>status = 1</code>은 창구 봉사 중(Busy)",
      "<code>status = 0</code>은 시뮬레이션 종료, <code>status = 1</code>은 시작",
      "<code>status = 0</code>은 대기열 포화, <code>status = 1</code>은 공백",
      "<code>status = 0</code>은 출발, <code>status = 1</code>은 도착"
    ],
    "answer": 0,
    "okMsg": "status == 0 (비어 있음 → 즉시 봉사, status=1 전환), status == 1 (바쁨 → 대기열 합류)!",
    "explanationHtml": "창구가 유휴(0)이면 즉시 봉사를 시작하며 <code>status = 1</code>로 바꾸고, 이미 바쁘면(1) <code>else</code>로 빠져 대기열에 넣습니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 <code>depart</code> 부프로그램에서 고객이 떠난 직후 <strong>대기열이 비어 있는 경우(<code>queue == 0</code>)</strong> 수행해야 할 조치는?",
    "choices": [
      "<code>status = 0</code>으로 바꾸고, 다음 출발 예정 시각 <code>tne[2]</code>를 매우 큰 값(∞)으로 설정한다.",
      "<code>status = 1</code>을 유지하고 <code>tne[2] = 0</code>으로 설정한다.",
      "<code>queue = -1</code>로 감소시킨다.",
      "<code>tne[1]</code>을 무한대로 설정한다."
    ],
    "answer": 0,
    "okMsg": "대기자가 없으니 창구 유휴(status=0) + 출발 사건 비활성화(tne[2]=∞)!",
    "explanationHtml": "봉사할 다음 고객이 없으므로 창구를 유휴 상태로 돌리고 <code>tne[2]</code>를 무한대로 막아 둡니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 시뮬레이션에서 가변시간 간격 동안의 누적 대기 면적 <code>totque</code>를 정확히 계산하는 방식은?",
    "choices": [
      "<code>totque = totque + queue * (time - tlast)</code>",
      "<code>totque = totque + queue</code>",
      "<code>totque = totque + time</code>",
      "<code>totque = totque / tlast</code>"
    ],
    "answer": 0,
    "okMsg": "가변시간이므로 (직전 사건 이후 경과시간) × (그동안의 대기열 길이) 면적 누적!",
    "explanationHtml": "사건 간격 <code>time - tlast</code>가 일정하지 않으므로 직사각형 면적 <code>queue * (time - tlast)</code>를 적분(합산)합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 <code>depart</code> 부프로그램에서 고객이 떠났을 때 <strong>대기열에 기다리는 고객이 남아 있다면(<code>queue > 0</code>)</strong> 수행하는 동작은?",
    "choices": [
      "<code>queue = queue - 1</code>, 대기시간 누적, <code>numcus = numcus + 1</code>, 새 봉사시간 <code>e_dep</code> 생성 후 <code>tne[2] = time + e_dep</code>",
      "<code>status = 0</code>으로 설정 후 종료",
      "<code>tne[1]</code>을 무한대로 변경",
      "아무것도 하지 않고 반환"
    ],
    "answer": 0,
    "okMsg": "대기열 맨 앞 고객을 꺼내 즉시 봉사 시작하고 다음 출발 시각 tne[2] 예약!",
    "explanationHtml": "창구는 계속 바쁜 상태(<code>status = 1</code>)를 유지하며 대기 고객 1명을 꺼내 새 출발 사건을 예약합니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 <code>arrive</code>에서 <code>status == 1</code>(창구 바쁨)일 때 <code>else</code> 블록에서 수행하는 핵심 작업은?",
    "choices": [
      "<code>queue = queue + 1</code> 후 현재 도착 시각 <code>time</code>을 대기열 배열에 기록한다.",
      "<code>tne[2]</code>를 즉시 0으로 만든다.",
      "<code>status = 0</code>으로 바꾼다.",
      "<code>numcus</code>를 감소시킨다."
    ],
    "answer": 0,
    "okMsg": "창구가 바쁘므로 대기열 길이 +1 & 나중에 대기시간 계산을 위해 도착 시각 저장!",
    "explanationHtml": "대기 고객이 나중에 봉사를 시작할 때 <code>현재시각 - 도착시각</code>으로 대기시간을 구할 수 있도록 도착 시각을 저장합니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 시뮬레이션에서 <strong>창구 이용률(Utilization)</strong>을 구하는 식으로 올바른 것은?",
    "choices": [
      "<code>(총 창구 가동 면적) / time</code>",
      "<code>totque / totarr</code>",
      "<code>numcus / time</code>",
      "<code>marrvt / mservt</code>"
    ],
    "answer": 0,
    "okMsg": "이용률 = 전체 시뮬레이션 시간 중 창구가 status=1로 바빴던 시간의 비율!",
    "explanationHtml": "창구가 바쁜 상태(<code>status=1</code>)로 유지된 누적 시간 면적을 전체 경과 시간 <code>time</code>으로 나누어 구합니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "9강 핵심 예상",
    "stemHtml": "이산사건 시뮬레이션에서 <code>arrive</code> 부프로그램이 호출되자마자 가장 먼저 다음 도착 사건 <code>tne[1] = time + e_arr</code>를 예약하는 이유는?",
    "choices": [
      "도착 사건 사슬이 끊기지 않고 시뮬레이션 종료까지 계속 이어지도록 보장하기 위해서다.",
      "현재 도착한 고객을 바로 돌려보내기 위해서다.",
      "출발 사건을 막기 위해서다.",
      "창구 수를 2개로 늘리기 위해서다."
    ],
    "answer": 0,
    "okMsg": "부트스트래핑(자기 스케줄링): 도착 사건이 다음 도착 사건을 예약해야 시뮬레이션이 멈추지 않음!",
    "explanationHtml": "현재 도착이 처리될 때 다음 도착 시각 <code>tne[1]</code>을 예약해야 사건 목록이 고갈되지 않습니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "2017-2 기말 기출 (61번)",
    "stemHtml": "다음 중 <strong>시뮬레이션 전용언어가 아닌</strong> 것은?",
    "choices": [
      "AweSim",
      "ProModel",
      "AutoMod",
      "Visual C++"
    ],
    "answer": 3,
    "okMsg": "AweSim, ProModel, AutoMod는 전용언어 / Visual C++는 범용언어!",
    "explanationHtml": "<strong>Visual C++</strong>는 범용 프로그래밍 언어이며, AweSim·ProModel·AutoMod는 시뮬레이션 전용언어입니다."
  },
  {
    "source": "2018-2 기말 기출 (61번)",
    "stemHtml": "다음 중 <strong>시뮬레이션 전용언어가 아닌</strong> 것은?",
    "choices": [
      "OPNET",
      "AweSim",
      "ProModel",
      "JAVA"
    ],
    "answer": 3,
    "okMsg": "OPNET·AweSim·ProModel은 전용언어, JAVA는 범용언어!",
    "explanationHtml": "<strong>JAVA</strong>는 C·BASIC과 같은 범용언어입니다."
  },
  {
    "source": "2019-2 기말 기출 (61번)",
    "stemHtml": "다음 중 <strong>네트워크 설계 및 성능평가, 네트워크상의 문제해결, 응용프로그램 성능 분석 및 진단</strong> 등 네트워크 전반에 걸쳐 활용되는 네트워크 시뮬레이션 전용언어는?",
    "choices": [
      "Riverbed Modeler (OPNET)",
      "AweSim",
      "ProModel",
      "SLAM"
    ],
    "answer": 0,
    "okMsg": "네트워크 전용 시뮬레이션 언어 = Riverbed Modeler (구 OPNET)!",
    "explanationHtml": "<strong>Riverbed Modeler(구 OPNET)</strong>는 통신·네트워크 분야 대표 시뮬레이션 전용 도구입니다."
  },
  {
    "source": "2017-2 기말 기출 (62번)",
    "stemHtml": "다음은 시뮬레이션 언어에 대한 설명이다. <strong>틀린</strong> 것은?",
    "choices": [
      "시뮬레이션 모델을 설계하기 위한 일반화된 구조를 제시한다.",
      "시뮬레이션 모델을 다시 컴퓨터 프로그램으로 바꾸는 신속한 기능을 제시한다.",
      "시뮬레이션 모델의 변경이 용이하고 이와 같은 변경이 프로그램으로 즉시 적용될 수 있게 한다.",
      "산출되는 출력 보고서의 형태를 자유롭게 작성할 수 있다."
    ],
    "answer": 3,
    "okMsg": "전용언어는 정형화된 자동 보고서 제공이 장점인 대신, 출력 보고서 형태를 완전히 자유롭게 커스터마이징하기엔 제약이 있습니다!",
    "explanationHtml": "공식 정답표 기준 ④가 틀린 설명입니다. 시뮬레이션 전용언어는 표준 출력 보고서를 자동 생성하지만 형식의 완전한 자유도는 범용언어보다 낮습니다."
  },
  {
    "source": "2018-2 기말 기출 (62번)",
    "stemHtml": "다음은 범용언어와 시뮬레이션 언어에 대한 설명들이다. <strong>틀린</strong> 것은?",
    "choices": [
      "시뮬레이션 언어는 모델을 설계하기 위한 일반화된 구조를 제시한다.",
      "시뮬레이션 언어는 프로그래밍 시간이 길고 출력 보고서의 형태도 자유롭게 작성할 수 있다.",
      "시뮬레이션 언어는 모델 설계 및 변경이 용이하고 이와 같은 변경이 기계어 프로그램으로 즉시 적용될 수 있게 한다.",
      "범용언어는 C, JAVA, BASIC 등으로 사용자가 사용하기 쉽고 융통성이 많다."
    ],
    "answer": 1,
    "okMsg": "시뮬레이션 전용언어는 프로그래밍 시간이 '짧고' 모델링이 신속합니다!",
    "explanationHtml": "시뮬레이션 전용언어는 내장 블록·통계 기능을 제공하므로 <strong>프로그래밍 시간이 짧다</strong>는 것이 핵심 장점입니다."
  },
  {
    "source": "2019-2 기말 기출 (62번)",
    "stemHtml": "다음 중 시뮬레이션에서 <strong>범용언어를 사용하는 경우의 장점</strong>은?",
    "choices": [
      "시뮬레이션 모델 설계에 일반화된 구조를 제공한다.",
      "사용자가 사용하기 쉽고 융통성이 많다.",
      "모델링과 프로그래밍 시간이 적게 걸린다.",
      "출력결과를 다양한 그래픽과 애니메이션으로 표현한다."
    ],
    "answer": 1,
    "okMsg": "①③④는 전용언어 장점, ② 친숙함·높은 융통성·이식성이 범용언어 장점!",
    "explanationHtml": "C, Java 같은 <strong>범용언어</strong>는 익숙하고 <strong>융통성이 많으며</strong> 거의 모든 컴퓨터에서 실행 가능하다는 장점이 있습니다."
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "시뮬레이션 전용언어 중 <strong>제조공정 및 물류 시스템</strong> 모델링에 널리 쓰이는 패키지로 짝지어진 것은?",
    "choices": [
      "ProModel, AutoMod, Arena",
      "HTML, CSS, SQL",
      "Fortran, COBOL, BASIC",
      "Assembly, Verilog, VHDL"
    ],
    "answer": 0,
    "okMsg": "제조·물류 전용 = ProModel, AutoMod, Arena, WITNESS 등!",
    "explanationHtml": "ProModel, AutoMod, Arena 등은 공장 제조·물류 라인의 애니메이션과 통계 분석에 특화된 전용 도구입니다."
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "시뮬레이션 전용언어를 선택할 때 고려하는 <strong>단점(제약)</strong>으로 가장 적절한 것은?",
    "choices": [
      "소프트웨어 구입 비용이 비싸고, 새로운 전용 문법 학습이 필요하며, 특이한 로직 구현 시 융통성이 떨어질 수 있다.",
      "난수 발생 기능이 전혀 없다.",
      "대기행렬 모델을 만들 수 없다.",
      "통계 보고서를 전혀 출력하지 못한다."
    ],
    "answer": 0,
    "okMsg": "전용언어 단점 = 라이선스 비용 · 별도 학습 부담 · 특수 로직의 융통성 한계!",
    "explanationHtml": "전용언어는 빠르고 편리하지만 고가 라이선스·특정 도메인 종속·융통성 한계가 단점입니다."
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "범용언어(C, Java 등)로 시뮬레이션을 직접 구현할 때 발생하는 대표적인 단점은?",
    "choices": [
      "사건 목록 관리, 난수 생성, 통계 수집, 애니메이션 등을 직접 코딩해야 하므로 개발 시간이 오래 걸린다.",
      "거의 모든 컴퓨터에서 실행할 수 없다.",
      "출력 보고서 형식을 자유롭게 바꿀 수 없다.",
      "알고리즘을 세밀하게 제어할 수 없다."
    ],
    "answer": 0,
    "okMsg": "범용언어는 자유도는 최고지만 시뮬레이션 기본 인프라를 직접 짜야 해서 개발 시간↑!",
    "explanationHtml": "시뮬레이션 엔진 부품을 밑바닥부터 구현해야 하므로 모델링과 프로그래밍 시간이 길어집니다."
  },
  {
    "source": "10강 핵심 예상",
    "stemHtml": "SLAM(Simulation Language for Alternative Modeling)과 이를 계승한 AweSim의 특징으로 알맞은 것은?",
    "choices": [
      "이산형(사건/네트워크)과 연속형 시뮬레이션을 모두 지원하는 범용 시뮬레이션 언어 계열이다.",
      "오직 웹 브라우저 UI만 그리는 마크업 언어다.",
      "결정적 저축 문제만 풀 수 있는 계산기다.",
      "네트워크 패킷 캡처 전용 하드웨어다."
    ],
    "answer": 0,
    "okMsg": "SLAM / AweSim = 이산·연속·혼합 모델링을 포괄 지원하는 대표 시뮬레이션 언어!",
    "explanationHtml": "SLAM과 후속 AweSim은 네트워크·이산사건·연속형 시뮬레이션을 통합 지원합니다."
  },
  {
    "source": "2017-2 기말 기출 (63번)",
    "stemHtml": "컴퓨터를 이용하여 난수를 발생하는 경우 <strong>갖추어야 할 점이 아닌</strong> 것은?",
    "choices": [
      "반복발생이 불가능해야 한다.",
      "상관관계가 없어야 한다.",
      "난수의 발생속도가 빨라야 한다.",
      "[0,1) 범위에서 일양분포를 만족해야 한다."
    ],
    "answer": 0,
    "okMsg": "디버깅과 동일 조건 비교를 위해 같은 시드로 '반복발생이 가능'해야 합니다!",
    "explanationHtml": "의사난수의 4대 필수 조건은 ① <strong>반복발생 가능</strong> ② <strong>독립성(무상관)</strong> ③ <strong>고속 발생</strong> ④ <strong>[0,1) 일양분포</strong>입니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "2019-2 기말 기출 (63번)",
    "stemHtml": "컴퓨터를 이용하여 난수를 발생하는 경우 <strong>갖추어야 할 점이 아닌</strong> 것은?",
    "choices": [
      "반복발생이 가능해야 한다.",
      "상관관계가 없어야 한다.",
      "난수들 상호간에 종속적이어야 한다.",
      "[0,1) 범위에서 일양분포를 만족해야 한다."
    ],
    "answer": 2,
    "okMsg": "난수들 상호간에 종속이 아니라 '독립적'이어야 합니다!",
    "explanationHtml": "난수는 앞선 숫자가 다음 숫자에 영향을 주지 않는 <strong>상호 독립성</strong>을 만족해야 합니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "2018-2 / 2019-2 기말 기출 (64번)",
    "stemHtml": "난수 발생식 <code>X_i = 5X_{i-1} + 3 (mod 10)</code> (또는 <code>2X_{i-1} + 3 (mod 10)</code>)의 이름은?",
    "choices": [
      "중앙 이승법",
      "shift 연산법",
      "승산식 합동법",
      "혼합식 합동법"
    ],
    "answer": 3,
    "okMsg": "aX + c (mod m)에서 c ≠ 0이면 혼합식 합동법! (c = 0이면 승산식 합동법!)",
    "explanationHtml": "곱셈(<code>a</code>)과 덧셈(<code>c ≠ 0</code>)이 함께 쓰였으므로 <strong>혼합식 합동법</strong>입니다."
  },
  {
    "source": "2017-2 기말 기출 (64~66번 통합)",
    "stemHtml": "<code>X_i = 2X_{i-1} + 3 (mod 10)</code>에서 <code>X_0 = 5</code>일 때, <code>X_1</code>, <code>X_2</code>와 이 수열의 <strong>주기</strong>는?",
    "choices": [
      "<code>X_1 = 3, X_2 = 9, 주기 = 4</code>",
      "<code>X_1 = 5, X_2 = 3, 주기 = 3</code>",
      "<code>X_1 = 6, X_2 = 5, 주기 = 5</code>",
      "<code>X_1 = 9, X_2 = 1, 주기 = 6</code>"
    ],
    "answer": 0,
    "okMsg": "X0=5 → X1=(10+3)%10=3 → X2=(6+3)%10=9 → X3=(18+3)%10=1 → X4=(2+3)%10=5! (5→3→9→1 반복, 주기 4!)",
    "explanationHtml": "<code>5 → 3 → 9 → 1 → 5</code>로 4개마다 반복되므로 <code>X_1=3, X_2=9, 주기=4</code>입니다."
  },
  {
    "source": "2018-2 기말 기출 (65~66번 통합)",
    "stemHtml": "<code>X_i = 5X_{i-1} + 3 (mod 10)</code>에서 <code>X_0 = 1</code>일 때, <code>X_1</code>과 이 수열의 <strong>주기</strong>는?",
    "choices": [
      "<code>X_1 = 3, 주기 = 4</code>",
      "<code>X_1 = 5, 주기 = 3</code>",
      "<code>X_1 = 8, 주기 = 2</code>",
      "<code>X_1 = 10, 주기 = 5</code>"
    ],
    "answer": 2,
    "okMsg": "X0=1 → X1=(5+3)%10=8 → X2=(40+3)%10=3 → X3=(15+3)%10=8! (8→3 반복, 주기 2!)",
    "explanationHtml": "<code>X_1 = (5×1+3) mod 10 = 8</code>, <code>X_2 = 3</code>, <code>X_3 = 8</code>이므로 <code>8, 3</code>이 반복되어 주기는 <strong>2</strong>입니다."
  },
  {
    "source": "2019-2 기말 기출 (65~67번 통합)",
    "stemHtml": "<code>X_i = 2X_{i-1} + 3 (mod 10)</code>에서 <code>X_0 = 3</code>일 때, <code>X_1</code>, <code>X_2</code>와 <strong>주기</strong>는?",
    "choices": [
      "<code>X_1 = 9, X_2 = 1, 주기 = 4</code>",
      "<code>X_1 = 3, X_2 = 9, 주기 = 3</code>",
      "<code>X_1 = 5, X_2 = 3, 주기 = 5</code>",
      "<code>X_1 = 1, X_2 = 5, 주기 = 6</code>"
    ],
    "answer": 0,
    "okMsg": "X0=3 → X1=9 → X2=1 → X3=5 → X4=3! (3→9→1→5 반복, 주기 4!)",
    "explanationHtml": "<code>X_1=(2×3+3)%10=9</code>, <code>X_2=(2×9+3)%10=1</code>, <code>X_3=5</code>, <code>X_4=3</code>으로 주기 <strong>4</strong>입니다."
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "선형 합동법 <code>X_i = (aX_{i-1} + c) mod m</code>에서 <code>c = 0</code>으로 설정한 방식의 이름은?",
    "choices": [
      "승산식 합동법 (Multiplicative Congruential Method)",
      "혼합식 합동법 (Mixed Congruential Method)",
      "가산식 합동법 (Additive Congruential Method)",
      "중앙 이승법 (Mid-square Method)"
    ],
    "answer": 0,
    "okMsg": "c = 0이면 곱셈만 남으므로 승산식 합동법!",
    "explanationHtml": "<code>X_i = aX_{i-1} (mod m)</code> 형태가 <strong>승산식 합동법</strong>입니다."
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "폰 노이만이 제안한 <strong>중앙 이승법(Mid-square Method)</strong>의 치명적인 단점으로 알맞은 것은?",
    "choices": [
      "중간에 0이 나오면 이후 계속 0만 생성되거나 주기가 매우 짧아질 수 있다.",
      "곱셈 연산을 전혀 쓰지 못한다.",
      "같은 시드를 넣어도 반복 발생이 불가능하다.",
      "무조건 최대 주기 m을 보장한다."
    ],
    "answer": 0,
    "okMsg": "중앙 이승법은 제곱 후 중간 자릿수가 0000이 되면 영원히 0에 빠지는 단점!",
    "explanationHtml": "중앙 이승법은 퇴화(0으로 고착)와 짧은 주기 문제 때문에 실전에서는 선형 합동법으로 대체되었습니다."
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "선형 합동법 <code>X_i = (aX_{i-1} + c) mod m</code>으로 생성한 정수 <code>X_i</code>를 <code>[0, 1)</code> 구간의 일양 난수 <code>U_i</code>로 변환하는 공식은?",
    "choices": [
      "<code>U_i = X_i / m</code>",
      "<code>U_i = X_i * m</code>",
      "<code>U_i = X_i + c</code>",
      "<code>U_i = X_i / a</code>"
    ],
    "answer": 0,
    "okMsg": "0 ≤ X_i ≤ m-1 이므로 m으로 나누면 정확히 [0, 1) 범위!",
    "explanationHtml": "나머지 <code>X_i</code>는 <code>0 ~ m-1</code> 사이 정수이므로 <code>m</code>으로 나누어 <code>[0,1)</code> 난수를 얻습니다."
  },
  {
    "source": "11강 핵심 예상",
    "stemHtml": "선형 합동법 <code>X_i = (aX_{i-1} + c) mod m</code>에서 이론상 얻을 수 있는 <strong>최대 주기</strong>는?",
    "choices": [
      "<code>m</code>",
      "<code>a</code>",
      "<code>c</code>",
      "<code>X_0</code>"
    ],
    "answer": 0,
    "okMsg": "mod m의 나머지는 0 ~ m-1까지 최대 m개이므로 이론상 최대 주기는 m!",
    "explanationHtml": "가능한 상태가 <code>m</code>개뿐이므로 최대 주기는 <code>m</code>을 넘을 수 없으며, 실전에서는 매우 큰 <code>m</code>을 선택합니다."
  },
  {
    "source": "2017-2 / 2018-2 기말 기출 (67번)",
    "stemHtml": "<code>χ²</code>-검정에서 <strong>6,000개의 난수를 발생시켜 100개의 구간</strong>으로 나누었다. 이 검정의 <strong>자유도(df)</strong>는?",
    "choices": [
      "99",
      "100",
      "101",
      "102"
    ],
    "answer": 0,
    "okMsg": "χ² 검정 자유도 = k - 1 = 100 - 1 = 99!",
    "explanationHtml": "구간 수가 <code>k = 100</code>이므로 자유도는 <code>k - 1 = 99</code>입니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "2017-2 / 2018-2 / 2019-2 기말 기출 (68번)",
    "stemHtml": "<code>χ²</code>-검정에서 <strong>6,000개의 난수를 100개의 구간</strong>으로 나누었을 때, <strong>구간별 기대값 <code>n/k</code></strong>는?",
    "choices": [
      "30",
      "40",
      "50",
      "60"
    ],
    "answer": 3,
    "okMsg": "n / k = 6000 / 100 = 60!",
    "explanationHtml": "총 난수 <code>n = 6000</code>, 구간 수 <code>k = 100</code>이므로 각 구간 기대 빈도는 <code>6000 / 100 = 60</code>입니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "2019-2 기말 기출 (69번)",
    "stemHtml": "같은 수의 난수 <strong>6,000개</strong>로 2차원의 <code>(x, y)</code> 난수 쌍을 만들고 <strong>100(10×10)개의 2차원 구간</strong>으로 나누어 2차원 연속형 검정을 할 때, 구간별 기대값은?",
    "choices": [
      "30",
      "40",
      "50",
      "60"
    ],
    "answer": 0,
    "okMsg": "6000개 난수로 (x,y) 쌍을 만들면 총 3000쌍! 3000 / 100 = 30!",
    "explanationHtml": "난수 2개씩 묶어 2차원 좌표 1개를 만드므로 쌍의 총 개수는 <code>6000 / 2 = 3000</code>개이고, 100구간 기대값은 <code>3000 / 100 = 30</code>입니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "2018-2 기말 기출 (69번)",
    "stemHtml": "난수의 검정 중에서 <strong>독립성(무상관)을 검정</strong>하는 것은?",
    "choices": [
      "<code>χ²</code> 검정",
      "연속형 검정",
      "Run-up 검정 (Runs 검정)",
      "Kolmogorov-Smirnov 검정"
    ],
    "answer": 2,
    "okMsg": "χ²·K-S는 일양성(분포 적합도) 검정, Run-up(Runs) 검정은 독립성 검정!",
    "explanationHtml": "<strong>Run-up(Runs) 검정</strong>은 난수열의 증가·감소 패턴(런)을 분석해 독립성을 검정합니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "<code>χ² = (k/n) Σ (O_i - n/k)²</code> 검정에서 산출된 <code>χ²</code> 통계량 값이 임계값보다 <strong>작을 때</strong>의 해석은?",
    "choices": [
      "관측 빈도와 기대 빈도의 차이가 작으므로 일양분포 가설을 기각하지 않는다(양호한 난수).",
      "난수가 전혀 일양분포를 따르지 않으므로 즉시 폐기한다.",
      "난수의 주기가 0임을 뜻한다.",
      "자유도가 음수임을 뜻한다."
    ],
    "answer": 0,
    "okMsg": "O_i가 기대값 n/k에 가까울수록 χ² 값이 작아져 일양성 합격!",
    "explanationHtml": "<code>O_i ≈ n/k</code>일수록 <code>χ²</code> 값이 작아지며, 유의수준 임계치 이하이면 일양성 검정을 통과합니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "난수의 <strong>일양성(Uniformity)</strong>을 검정하는 대표적인 두 가지 방법은?",
    "choices": [
      "<code>χ²</code> 검정과 Kolmogorov-Smirnov(K-S) 검정",
      "Runs 검정과 자기상관 검정",
      "중앙 이승법과 승산식 합동법",
      "역변환법과 채택기각법"
    ],
    "answer": 0,
    "okMsg": "일양성(적합도) 검정 = χ² 검정 & K-S 검정!",
    "explanationHtml": "<code>χ²</code> 검정은 구간 빈도 기반(대표본), K-S 검정은 누적분포함수 최대 오차 기반(소표본 가능)의 일양성 검정입니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "난수열 <code>0.2, 0.5, 0.8, 0.3, 0.1, 0.6</code>에서 인접 부호 변화(<code>+, +, -, -, +</code>)를 기준으로 세는 <strong>Runs(런)의 총 개수</strong>는?",
    "choices": [
      "2개",
      "3개",
      "4개",
      "5개"
    ],
    "answer": 1,
    "okMsg": "(+, +) / (-, -) / (+) → 연속된 같은 부호 덩어리 총 3개!",
    "explanationHtml": "상승 런 <code>(+,+)</code>, 하강 런 <code>(-,-)</code>, 상승 런 <code>(+)</code>로 총 <strong>3개</strong>의 런이 존재합니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "<code>χ²</code> 검정과 비교했을 때 <strong>Kolmogorov-Smirnov(K-S) 검정</strong>의 특징으로 올바른 것은?",
    "choices": [
      "구간을 나눌 필요 없이 개별 표본의 누적분포함수 차이를 보므로 표본 크기 <code>n</code>이 작을 때도 적용 가능하다.",
      "반드시 표본이 10,000개 이상이어야만 쓸 수 있다.",
      "독립성만 검정하고 일양성은 검정하지 못한다.",
      "이산형 데이터에만 사용할 수 있다."
    ],
    "answer": 0,
    "okMsg": "K-S 검정 = 구간 분할 불필요, 소표본에서도 강력한 연속형 일양성 검정!",
    "explanationHtml": "K-S 검정은 <code>D = max |F_n(x) - F(x)|</code>를 이용하므로 구간 설정에 따른 왜곡이 없고 소표본에 유리합니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "난수 검정에서 <strong>2차원 연속형 검정(Serial Test)</strong>을 수행하는 주된 이유는?",
    "choices": [
      "1차원 일양성은 통과하더라도 연속된 두 난수 쌍 <code>(U_i, U_{i+1})</code>이 특정 영역에 몰리는 종속성을 잡아내기 위해서다.",
      "난수 발생 속도를 2배로 높이기 위해서다.",
      "시드 값을 자동으로 찾기 위해서다.",
      "정규분포의 평균을 구하기 위해서다."
    ],
    "answer": 0,
    "okMsg": "1차원 빈도는 고르지만 (U_i, U_{i+1}) 순서쌍이 편향된 가짜 난수를 적발!",
    "explanationHtml": "예를 들어 <code>0.1, 0.2, ..., 0.9</code>는 1차원 일양성은 통과하지만 2차원 연속형 검정에서 즉시 탈락합니다."
  },
  {
    "source": "12강 핵심 예상",
    "stemHtml": "<code>χ²</code> 검정에서 <code>n = 1000</code>개 난수를 <code>k = 10</code>개 구간으로 나누었을 때 자유도와 구간별 기대값은?",
    "choices": [
      "자유도 9, 기대값 100",
      "자유도 10, 기대값 100",
      "자유도 9, 기대값 10",
      "자유도 11, 기대값 100"
    ],
    "answer": 0,
    "okMsg": "자유도 k-1 = 9, 기대값 n/k = 1000/10 = 100!",
    "explanationHtml": "자유도 <code>10 - 1 = 9</code>, 기대값 <code>1000 / 10 = 100</code>입니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "2017-2 기말 기출 (69번)",
    "stemHtml": "지수 확률변수를 발생시키는 과정 <code>F(x) = 1 - e^(-x/m) = U</code> → <code>log_e(1 - U) = -x/m</code> → <code>x = -m · log_e(U)</code>처럼 <strong>역함수를 이용하는 방법</strong>의 이름은?",
    "choices": [
      "역변환법",
      "합성법",
      "결합법",
      "채택기각법"
    ],
    "answer": 0,
    "okMsg": "누적분포함수 F(x) = U의 역함수 x = F⁻¹(U) 활용 = 역변환법!",
    "explanationHtml": "누적분포함수의 역함수를 직접 구해 일양난수 <code>U</code>를 대입하는 기법이 <strong>역변환법(Inverse Transform Method)</strong>입니다.", "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "지수분포 역변환법 <code>x = -m · ln(1 - U)</code>에서 <code>1 - U</code> 대신 <code>U</code>를 그대로 써서 <code>x = -m · ln(U)</code>로 계산해도 되는 수학적 이유는?",
    "choices": [
      "<code>U</code>가 <code>[0,1)</code> 일양분포를 따르면 <code>1 - U</code> 역시 동일한 <code>(0,1]</code> 일양분포를 따르기 때문이다.",
      "<code>ln(1-U)</code>와 <code>ln(U)</code>의 값이 모든 <code>U</code>에서 항상 같기 때문이다.",
      "<code>m</code>이 항상 0이기 때문이다.",
      "지수분포는 음수 값을 갖기 때문이다."
    ],
    "answer": 0,
    "okMsg": "U ~ Uniform(0,1)이면 1-U도 동일한 Uniform(0,1) 분포!",
    "explanationHtml": "분포가 동일하므로 뺄셈 연산을 하나 줄여 <code>x = -m · ln(U)</code>(단, <code>U > 0</code>)로 효율적으로 계산합니다.", "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "누적분포함수 <code>F(x)</code>의 역함수를 해석적으로 구하기 어려울 때, 보조 분포에서 후보를 뽑아 확률밀도함수 아래 영역에 들어오는 값만 취하는 확률변수 발생 기법은?",
    "choices": [
      "채택기각법 (Acceptance-Rejection Method)",
      "역변환법",
      "중앙 이승법",
      "선형 합동법"
    ],
    "answer": 0,
    "okMsg": "후보 추출 후 조건 만족 시 채택, 아니면 기각 재시도 = 채택기각법!",
    "explanationHtml": "역함수가 닫힌 형태로 나오지 않는 복잡한 분포(베타·감마 등)에 <strong>채택기각법</strong>을 사용합니다."
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "목표 확률분포를 여러 개의 단순한 하위 분포들의 가중합(혼합 분포)으로 분해한 뒤, 먼저 하위 분포를 선택하고 그 분포에서 표본을 뽑는 기법은?",
    "choices": [
      "합성법 (Composition Method)",
      "역변환법",
      "채택기각법",
      "회선법"
    ],
    "answer": 0,
    "okMsg": "여러 하위 분포의 조합으로 분해해 추출 = 합성법(Composition)!",
    "explanationHtml": "복잡한 밀도함수를 여러 단순 분포의 혼합으로 분해해 표본을 얻는 방법이 <strong>합성법</strong>입니다."
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "독립적인 여러 확률변수의 <strong>합</strong>으로 정의되는 분포(예: 지수분포 k개의 합인 얼랑 분포, 일양분포 12개 합으로 정규분포 근사)를 생성하는 기법은?",
    "choices": [
      "회선법 (Convolution Method / 결합법)",
      "중앙 이승법",
      "Runs 검정",
      "고정시간법"
    ],
    "answer": 0,
    "okMsg": "독립 확률변수들의 합으로 목표 분포 생성 = 회선법(결합법)!",
    "explanationHtml": "중심극한정리를 이용해 <code>U[0,1)</code> 12개를 더해 6을 빼면 표준정규분포 <code>N(0,1)</code>에 근사하는 것이 대표적인 결합(회선)법입니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "표준정규 확률변수 <code>Z ~ N(0, 1)</code>을 얻었을 때, 평균이 <code>μ</code>이고 표준편차가 <code>σ</code>인 정규확률변수 <code>X</code>로 변환하는 공식은?",
    "choices": [
      "<code>X = μ + σ · Z</code>",
      "<code>X = μ · Z + σ</code>",
      "<code>X = (Z - μ) / σ</code>",
      "<code>X = μ - Z / σ</code>"
    ],
    "answer": 0,
    "okMsg": "X = μ + σZ! (표준화 Z = (X-μ)/σ의 역변환!)",
    "explanationHtml": "표준정규변수 <code>Z</code>에 표준편차 <code>σ</code>를 곱하고 평균 <code>μ</code>를 더해 <code>N(μ, σ²)</code>을 생성합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "두 개의 독립 일양난수 <code>U_1, U_2</code>로부터 <code>√(-2 ln U_1) cos(2π U_2)</code> 공식으로 정확한 정규확률변수를 직접 생성하는 유명한 방법은?",
    "choices": [
      "Box-Muller 변환법",
      "중앙 이승법",
      "K-S 검정",
      "유클리드 호제법"
    ],
    "answer": 0,
    "okMsg": "정규난수 생성의 정석 = Box-Muller 변환!",
    "explanationHtml": "<strong>Box-Muller 변환</strong>은 두 일양난수를 극좌표 변환해 정확히 독립인 표준정규난수 쌍을 만들어 냅니다.", "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "구간 <code>[a, b]</code> 위의 연속 일양분포 확률변수를 <code>U ∈ [0,1)</code>로부터 역변환법으로 생성하는 공식은?",
    "choices": [
      "<code>X = a + (b - a) · U</code>",
      "<code>X = b + a · U</code>",
      "<code>X = (a + b) · U</code>",
      "<code>X = a - b · U</code>"
    ],
    "answer": 0,
    "okMsg": "U=0일 때 a, U→1일 때 b → X = a + (b - a)U!",
    "explanationHtml": "구간 폭 <code>(b - a)</code>에 <code>U</code>를 곱하고 시작점 <code>a</code>를 더합니다.", "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "포아송 분포(단위 시간당 사건 발생 횟수)와 지수분포(사건 간 도착 간격)의 관계로 올바른 것은?",
    "choices": [
      "단위 시간당 도착 횟수가 평균 λ인 포아송 분포를 따르면, 도착 간격은 평균 1/λ인 지수분포를 따른다.",
      "둘은 서로 아무 관련이 없는 독립 이론이다.",
      "포아송 분포는 연속형, 지수분포는 이산형이다.",
      "도착 간격이 커질수록 도착률 λ가 커진다."
    ],
    "answer": 0,
    "okMsg": "포아송 도착(이산, 평균 λ) ↔ 지수 도착간격(연속, 평균 1/λ)!",
    "explanationHtml": "포아송 과정의 도착 횟수는 이산형 포아송 분포, 사건 간 간격은 연속형 지수분포입니다."
  },
  {
    "source": "13강 핵심 예상",
    "stemHtml": "평균 봉사시간이 <code>m = 5</code>분인 지수분포에서 <code>U = e^(-2)</code>가 뽑혔을 때, 역변환법 <code>x = -m · ln(U)</code>로 계산된 봉사시간은?",
    "choices": [
      "2분",
      "5분",
      "10분",
      "25분"
    ],
    "answer": 2,
    "okMsg": "-5 × ln(e^-2) = -5 × (-2) = 10분!",
    "explanationHtml": "<code>ln(e^-2) = -2</code>이므로 <code>-5 × (-2) = 10</code>분입니다.", "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "시뮬레이션 모델의 <strong>검증(Verification)</strong>과 <strong>타당성(Validation)</strong>을 바르게 구별한 것은?",
    "choices": [
      "검증은 모델이 프로그램으로 의도대로 정확히 구현되었는지(디버깅), 타당성은 모델이 실시스템을 정확히 대변하는지 확인한다.",
      "검증은 실시스템과 비교하는 것이고, 타당성은 코드 문법 오류를 찾는 것이다.",
      "검증과 타당성은 완전히 같은 용어다.",
      "타당성만 통과하면 프로그램 버그는 무시해도 된다."
    ],
    "answer": 0,
    "okMsg": "Verification(검증) = Build the model right(구현 정확성) / Validation(타당성) = Build the right model(현실 일치성)!",
    "explanationHtml": "검증은 코드가 설계대로 돌아가는지, 타당성은 그 설계가 실제 현실 시스템과 일치하는지 평가합니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "정상 상태(Steady-state) 시뮬레이션 결과를 분석할 때 초반 과도기(Transient Period) 데이터를 제거하는 기법은?",
    "choices": [
      "워밍업(Warm-up) 기간 설정",
      "난수 시드 0 고정",
      "자유도 축소",
      "역변환 생략"
    ],
    "answer": 0,
    "okMsg": "빈 시스템에서 시작하는 초반 편향(과도기)을 버리는 것이 Warm-up 기간!",
    "explanationHtml": "초기 빈 상태의 편향을 제거하고 안정된 정상 상태 통계만 수집하기 위해 워밍업 구간을 제외합니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "시뮬레이션 결과의 신뢰구간 폭을 좁혀 통계적 정확도를 높이는 가장 기본적인 방법은?",
    "choices": [
      "독립적인 반복 실행(Replication) 횟수 또는 시뮬레이션 실행 시간을 충분히 늘린다.",
      "매 실행마다 똑같은 난수 시드를 반복 사용한다.",
      "시간 간격 <code>tstep</code>을 무한대로 키운다.",
      "확률변수를 모두 상수로 바꾼다."
    ],
    "answer": 0,
    "okMsg": "서로 다른 시드로 독립 반복(Replication) 횟수를 늘리면 표본오차(σ/√n)가 감소!",
    "explanationHtml": "독립 반복 횟수 <code>n</code>이 커질수록 신뢰구간 반폭이 <code>1/√n</code>에 비례해 줄어듭니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "두 대안 시스템(예: 창구 1개 vs 2개)을 공정하게 비교하기 위해 <strong>동일한 난수열(공통 난수, CRN)</strong>을 두 대안에 적용하는 기법의 목적은?",
    "choices": [
      "두 대안 성능 차이의 분산을 줄여(분산 감소 기법) 순수한 설계 차이만 또렷하게 비교하기 위해서다.",
      "난수 발생기를 고장 내기 위해서다.",
      "두 대안의 결과를 강제로 똑같이 만들기 위해서다.",
      "시뮬레이션 시간을 10배 늘리기 위해서다."
    ],
    "answer": 0,
    "okMsg": "공통 난수(Common Random Numbers) = 대표적 분산 감소 기법!",
    "explanationHtml": "같은 고객 도착·봉사 시나리오를 두 대안에 똑같이 먹이면 난수 운에 의한 잡음이 상쇄됩니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "시뮬레이션 모델의 입력 파라미터(예: 도착률, 봉사시간)를 조금씩 변화시켰을 때 출력 결과가 얼마나 민감하게 변하는지 살펴보는 분석은?",
    "choices": [
      "민감도 분석 (Sensitivity Analysis)",
      "중앙 이승법",
      "Runs 검정",
      "구문 분석"
    ],
    "answer": 0,
    "okMsg": "입력 변화에 따른 출력 민감도 점검 = 민감도 분석!",
    "explanationHtml": "어떤 변수가 시스템 성능에 가장 큰 영향을 미치는 한계적 요소인지 파악하는 데 <strong>민감도 분석</strong>을 사용합니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "종료 시점이 명확한 시뮬레이션(예: 은행 영업시간 9시~16시)을 무엇이라 부르는가?",
    "choices": [
      "종료형 시뮬레이션 (Terminating Simulation)",
      "비종료형(정상상태) 시뮬레이션",
      "결정적 시뮬레이션",
      "연속형 시뮬레이션"
    ],
    "answer": 0,
    "okMsg": "자연스러운 시작·종료 시점이 정해진 시스템 = 종료형 시뮬레이션!",
    "explanationHtml": "특정 사건이나 영업 마감으로 끝나는 시스템을 <strong>종료형 시뮬레이션</strong>이라 합니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "시뮬레이션 모델의 타당성(Validation)을 검증할 때 실제 시스템의 과거 관측 데이터와 모델 출력 데이터를 비교하는 접근은?",
    "choices": [
      "역사적 데이터(실측치) 기반 타당성 검정",
      "컴파일러 구문 검사",
      "메모리 누수 검사",
      "난수 주기 계산"
    ],
    "answer": 0,
    "okMsg": "과거 실측 입력을 모델에 넣어 실제 과거 출력과 통계적으로 비교!",
    "explanationHtml": "모델이 실제 현실을 충실히 반영하는지 과거 실측치와 대조해 타당성을 입증합니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "시뮬레이션 출력 데이터가 자기상관(Autocorrelation)을 띠는 대표적 예는?",
    "choices": [
      "대기행렬에서 앞 고객의 대기시간이 길면 바로 뒤 고객의 대기시간도 길어지는 현상",
      "독립된 주사위를 두 번 던진 결과",
      "서로 다른 시드로 돌린 두 복제 실험의 평균",
      "정적 몬테카를로 π 추정"
    ],
    "answer": 0,
    "okMsg": "연속된 고객들의 대기시간은 서로 강하게 양의 자기상관을 가짐!",
    "explanationHtml": "대기행렬의 개별 고객 대기시간은 독립이 아니므로, 단순 표본분산 대신 독립 복제(Replication)나 배치 평균법을 씁니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "긴 단일 실행에서 정상 상태 데이터를 여러 구간(배치)으로 잘라 각 구간 평균을 독립 표본처럼 다루는 출력 분석 기법은?",
    "choices": [
      "배치 평균법 (Batch Means Method)",
      "역변환법",
      "채택기각법",
      "고정시간법"
    ],
    "answer": 0,
    "okMsg": "긴 실행을 여러 배치로 나누어 자기상관을 줄이는 배치 평균법!",
    "explanationHtml": "워밍업 이후 구간을 충분히 큰 <code>k</code>개 배치로 나누어 배치별 평균으로 신뢰구간을 추정합니다."
  },
  {
    "source": "14강 핵심 예상",
    "stemHtml": "시뮬레이션 연구에서 <strong>과잉 신뢰(Overconfidence)</strong> 위험을 줄이기 위해 반드시 병행해야 할 사항은?",
    "choices": [
      "모델의 가정·한계와 신뢰구간을 명시하고 타당성 검정을 거친다.",
      "출력 소수점을 20자리까지 늘려 표기한다.",
      "난수를 1회만 실행하고 결과를 숨긴다.",
      "애니메이션만 화려하게 만든다."
    ],
    "answer": 0,
    "okMsg": "화려한 수치·애니메이션에 현혹되지 말고 가정·신뢰구간·타당성을 명확히 검증!",
    "explanationHtml": "시뮬레이션은 근사 모델이므로 가정과 통계적 오차 범위를 투명하게 보고해야 합니다."
  },
  {
    "source": "2017-2 기말 기출 (70번)",
    "stemHtml": "다음은 시뮬레이션의 응용사례들이다. <strong>시뮬레이션 목적이 나머지 셋과 가장 다른</strong> 것은?",
    "choices": [
      "일기예보",
      "자동차 드라이빙 시뮬레이터",
      "원자력 발전소 시뮬레이터",
      "파일러트(조종사) 시뮬레이션"
    ],
    "answer": 0,
    "okMsg": "일기예보는 '예측용', 나머지 셋(운전·원자력·조종사)은 '훈련·교육용' 시뮬레이터!",
    "explanationHtml": "<strong>일기예보</strong>는 미래 기상 현상을 예측하는 예측용 시뮬레이션이고, 나머지 셋은 운용자 훈련용 시뮬레이터입니다."
  },
  {
    "source": "2018-2 기말 기출 (70번)",
    "stemHtml": "다음은 시뮬레이션의 응용사례들이다. 다음 중 <strong>나머지 셋과는 목적이 다르며 예측용 시뮬레이션</strong>인 것은?",
    "choices": [
      "원자력 발전소 시뮬레이터",
      "운전연습 시뮬레이터",
      "일기예보 시뮬레이션",
      "파일러트(조종사) 시뮬레이션"
    ],
    "answer": 2,
    "okMsg": "예측용 = 일기예보 시뮬레이션!",
    "explanationHtml": "원자력·운전·조종사 시뮬레이터는 훈련용이며 <strong>일기예보</strong>가 예측용 시뮬레이션입니다."
  },
  {
    "source": "2019-2 기말 기출 (70번)",
    "stemHtml": "다음은 시뮬레이션의 응용사례들이다. <strong>시뮬레이션 목적이 미래를 예측하는 것으로 나머지 셋과 가장 관련 없는</strong> 것은?",
    "choices": [
      "원자력 발전소 시뮬레이터",
      "운전연습 시뮬레이터",
      "성형 시뮬레이션",
      "파일러트(조종사) 시뮬레이션"
    ],
    "answer": 2,
    "okMsg": "성형 시뮬레이션은 시술 후 결과를 미리 예측하는 예측용, 나머지 셋은 훈련용!",
    "explanationHtml": "<strong>성형 시뮬레이션</strong>은 미래 결과 예측 목적이므로 훈련용인 ①②④와 목적이 다릅니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "15강 네트워크 시뮬레이션 실습에서 사용하는 <strong>Riverbed Modeler(구 OPNET)</strong>의 일반적인 작업 순서로 가장 알맞은 것은?",
    "choices": [
      "네트워크 토폴로지(모델) 설계 → 조건 설정 및 통계 항목 선택 → 시나리오 실행 → 결과 그래프 분석",
      "결과 그래프 분석 → 토폴로지 설계 → 실행",
      "난수 삭제 → 실행 → 토폴로지 설계",
      "컴파일러 제작 → OS 설치 → 실행"
    ],
    "answer": 0,
    "okMsg": "모델 설계 → 조건/통계 설정 → 시나리오 실행 → 결과 분석!",
    "explanationHtml": "네트워크 토폴로지와 트래픽 프로필을 설계한 뒤 여러 시나리오를 실행해 지연·처리량 등을 비교 분석합니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "Riverbed Modeler(OPNET)에서 기존 네트워크에 서버를 증설하거나 대역폭을 늘렸을 때의 성능을 비교하기 위해 활용하는 핵심 기능은?",
    "choices": [
      "시나리오 복제(Duplicate Scenario) 후 다중 시나리오 결과 오버레이 비교",
      "하드디스크 포맷",
      "수동 전선 배선",
      "중앙 이승법 수계산"
    ],
    "answer": 0,
    "okMsg": "Baseline 시나리오를 복제해 변경안을 만들고 한 그래프에 겹쳐 비교!",
    "explanationHtml": "동일 조건의 기준 시나리오를 복제해 대안 시나리오를 생성·비교하는 것이 핵심 워크플로우입니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "네트워크 시뮬레이션에서 주로 측정·분석하는 핵심 성능 지표가 <strong>아닌</strong> 것은?",
    "choices": [
      "종단 간 지연시간 (End-to-End Delay)",
      "처리량 (Throughput) 및 패킷 손실률",
      "링크 이용률 (Utilization)",
      "원자력 연료봉 반감기"
    ],
    "answer": 3,
    "okMsg": "네트워크 핵심 지표 = 지연(Delay), 처리량(Throughput), 손실률, 이용률!",
    "explanationHtml": "네트워크 시뮬레이션은 지연·처리량·큐 길이·패킷 드롭률·이용률을 중점 분석합니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "네트워크 시뮬레이션 도구(Riverbed Modeler, NS-3 등)가 실제 네트워크 장비를 구축하기 전에 반드시 활용되는 이유는?",
    "choices": [
      "고가의 실제 라우터·스위치 장비 투자나 서비스 중단 없이 병목과 장애 시나리오를 사전 검증할 수 있기 때문이다.",
      "실제 네트워크보다 항상 100% 동일한 물리 전파를 복제하기 때문이다.",
      "네트워크 프로토콜 표준을 없애기 위해서다.",
      "트래픽을 영구적으로 0으로 만들기 위해서다."
    ],
    "answer": 0,
    "okMsg": "비용·위험 없이 대규모 트래픽 병목과 장애 대안을 사전 평가!",
    "explanationHtml": "실시스템 구축 비용과 운영 중단 리스크 없이 다양한 토폴로지와 부하 조건을 안전하게 테스트할 수 있습니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "Riverbed Modeler의 계층적 모델링 구조 중 노드 내부의 프로토콜 동작을 상태 전이도(FSM)로 정의하는 수준은?",
    "choices": [
      "프로세스 모델 (Process Model)",
      "네트워크 모델 (Network Model)",
      "건물 도면 모델",
      "물리적 지형 모델"
    ],
    "answer": 0,
    "okMsg": "OPNET 3계층: 네트워크 모델 → 노드 모델 → 프로세스 모델(FSM)!",
    "explanationHtml": "네트워크(전체 배치) → 노드(장비 내부 모듈) → <strong>프로세스(상태 전이 로직)</strong>의 3계층 구조를 가집니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "훈련용 시뮬레이터(조종사·원자력·운전)가 실제 현장 훈련보다 갖는 가장 큰 장점은?",
    "choices": [
      "실제로 재현하기 위험하거나 치명적 사고를 부르는 극한 비상 상황을 안전하게 반복 훈련할 수 있다.",
      "실제 기기와 전혀 다른 조작법으로 훈련한다.",
      "난수를 전혀 쓰지 않는다.",
      "훈련생의 실수를 기록하지 않는다."
    ],
    "answer": 0,
    "okMsg": "엔진 화재·원자로 냉각 상실 등 치명적 비상 상황을 안전하고 저비용으로 반복 훈련!",
    "explanationHtml": "인명·재산 피해 위험이 큰 극한 상황을 안전하게 무한 반복 연습할 수 있다는 점이 핵심입니다."
  },
  {
    "source": "15강 핵심 예상",
    "stemHtml": "시뮬레이션 결과 데이터를 대량 축적해 차세대 인공지능(머신러닝) 학습 데이터로 연계할 때 얻을 수 있는 가장 큰 이점은?",
    "choices": [
      "현실에서 수집하기 어려운 희귀 재난·극한 상황의 합성 학습 데이터를 안전하게 대량 생성할 수 있다.",
      "실제 데이터 검증이 영원히 불필요해진다.",
      "확률 오차가 항상 0이 된다.",
      "컴퓨터 연산량이 0이 된다."
    ],
    "answer": 0,
    "okMsg": "시뮬레이터는 현실에서 얻기 힘든 희귀·극한 시나리오의 학습 데이터를 만들어 냅니다!",
    "explanationHtml": "시뮬레이션과 머신러닝은 합성 데이터 생성 및 강화학습 가상 환경 구축으로 강력하게 결합됩니다."
  },
  {
    "source": "최종 모의고사 (2017-2 #37)",
    "stemHtml": "다음 시뮬레이션 모델 중 <strong>확률변수를 사용하지 않는</strong> 것은?",
    "choices": [
      "이산형 모델",
      "확률적 모델",
      "결정적 모델",
      "동적 모델"
    ],
    "answer": 2,
    "okMsg": "결정적 모델은 확률변수를 사용하지 않습니다!",
    "explanationHtml": "확률변수 유무에 따라 결정적 모델과 확률적 모델로 나뉩니다."
  },
  {
    "source": "최종 모의고사 (2017-2 #39)",
    "stemHtml": "다음 중 <strong>확률적 시뮬레이션</strong>에 해당하는 것은?",
    "choices": [
      "저축문제 I",
      "대기행렬문제",
      "공의 탄성문제",
      "prey-predator 모델"
    ],
    "answer": 1,
    "okMsg": "대기행렬문제는 도착·봉사가 확률변수인 대표적 확률적 시뮬레이션!",
    "explanationHtml": "저축I, 공의 탄성, prey-predator는 결정적 모델입니다."
  },
  {
    "source": "최종 모의고사 (2019-2 #39)",
    "stemHtml": "특정 시각에서의 시스템 표현으로 <strong>몬테칼로 시뮬레이션</strong>과 관계있는 모델은?",
    "choices": [
      "결정적 모델",
      "정적 모델",
      "이산 모델",
      "연속 모델"
    ],
    "answer": 1,
    "okMsg": "시간 흐름 없는 특정 시각 표본 추출 = 정적 모델!",
    "explanationHtml": "몬테칼로 시뮬레이션은 대표적인 정적·확률적 시뮬레이션입니다.", "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "최종 모의고사 (2017-2 #41)",
    "stemHtml": "일반적인 시뮬레이션 과정 순서가 올바른 것은?",
    "choices": [
      "문제의 정의 → 모델설계 → 자료수집 → 모델변환 → 검증 → 실험",
      "자료수집 → 문제의 정의 → 모델설계 → 모델변환 → 검증 → 실험",
      "문제의 정의 → 모델변환 → 모델설계 → 자료수집 → 검증 → 실험",
      "모델설계 → 문제의 정의 → 자료수집 → 모델변환 → 실험 → 검증"
    ],
    "answer": 0,
    "okMsg": "문제 정의 → 모델 설계 → 자료 수집 → 모델 변환 → 검증 → 실험!",
    "explanationHtml": "시뮬레이션 표준 6단계 순서입니다."
  },
  {
    "source": "최종 모의고사 (2018-2 #43)",
    "stemHtml": "시뮬레이션 과정에서 <strong>실시스템을 정확히 표현했는지 일치 여부를 분석하는 단계</strong>와 <strong>모델이 의도대로 프로그램으로 수행되는지 확인하는 단계</strong>는 순서대로?",
    "choices": [
      "타당성(Validation), 검증(Verification)",
      "검증(Verification), 타당성(Validation)",
      "모델변환, 자료수집",
      "실험, 문제정의"
    ],
    "answer": 0,
    "okMsg": "현실 일치 = 타당성(Validation), 프로그램 구현 정확성 = 검증(Verification)!",
    "explanationHtml": "가장 자주 헷갈리는 함정 포인트입니다. 현실 일치 = 타당성, 코드 구현 = 검증!"
  },
  {
    "source": "최종 모의고사 (2017-2 #46)",
    "stemHtml": "단일 창구 대기행렬 시뮬레이션에서 <strong>평균 대기행렬 길이(<code>aveque</code>)</strong> 공식은?",
    "choices": [
      "<code>totque / totarr</code>",
      "<code>totque / arrive</code>",
      "<code>totque / queue</code>",
      "<code>totque / (tlimit / tstep)</code>"
    ],
    "answer": 3,
    "okMsg": "평균 대기행렬 길이 = totque / (tlimit / tstep)!",
    "explanationHtml": "총 누적 대기열을 총 시뮬레이션 스텝 수로 나눕니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "최종 모의고사 (2018-2 #48)",
    "stemHtml": "대기행렬 시뮬레이션에서 <strong>평균 대기시간(<code>avgwt</code>)</strong> 공식은?",
    "choices": [
      "<code>totque / totarr</code>",
      "<code>totque / arrive</code>",
      "<code>totque / queue</code>",
      "<code>totque / (tlimit / tstep)</code>"
    ],
    "answer": 0,
    "okMsg": "평균 대기시간 = totque / totarr!",
    "explanationHtml": "총 대기시간 누적합을 총 도착 고객 수 <code>totarr</code>로 나눕니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "최종 모의고사 (2017-2 #48)",
    "stemHtml": "단일 창구 대기행렬 알고리즘을 <strong>2개 복수창구</strong>로 확장할 때 배열로 직접 수정되는 변수는?",
    "choices": [
      "<code>queue</code>",
      "<code>totque</code>",
      "<code>tpump</code>",
      "<code>totarr</code>"
    ],
    "answer": 2,
    "okMsg": "창구별 남은 봉사시간 tpump → tpump(1), tpump(2)!",
    "explanationHtml": "창구가 늘어나면 각 창구의 봉사시간 <code>tpump(i)</code>를 따로 추적해야 합니다.", "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "최종 모의고사 (2017-2 #49)",
    "stemHtml": "주유소 대기행렬에서 연료탱크가 정규분포를 따를 때 급유량 <code>liters</code>를 생성하는 호출문은?",
    "choices": [
      "<code>call random(nseed, nmean, U)</code>",
      "<code>call poissn(nseed, nmean, liters)</code>",
      "<code>call normal(nseed, nmean, stdev, liters)</code>",
      "<code>call expon(nseed, nmean, liters)</code>"
    ],
    "answer": 2,
    "okMsg": "정규확률변수 생성 = call normal(nseed, nmean, stdev, liters)!",
    "explanationHtml": "평균 <code>nmean</code>, 표준편차 <code>stdev</code>를 넘겨 <code>liters</code>를 생성합니다.", "explainDiagram": "sim_queue_single"
  },
  {
    "source": "최종 모의고사 (2017-2 #56)",
    "stemHtml": "다음 중 <strong>연속형 시뮬레이션 모델링</strong>에 해당하는 설명은?",
    "choices": [
      "대기행렬 시스템",
      "미분방정식처럼 모델이 상태함수들의 도함수로 표시된다.",
      "사건발생 시간 사이에 종속변수가 변하지 않는다.",
      "호수에 화학약품 살포 시 개체 수가 순간 감소한다."
    ],
    "answer": 1,
    "okMsg": "미분방정식(상태함수의 도함수) 표현 = 연속형 모델!",
    "explanationHtml": "연속형 모델은 상태변수가 시간에 따라 연속적으로 변화하며 미분방정식으로 표현됩니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "최종 모의고사 (2019-2 #56)",
    "stemHtml": "사건중심 진행방법, 액티비티 관찰중심방법, 프로세스중심 진행방법이 속하는 시뮬레이션 모델링은?",
    "choices": [
      "이산형 시뮬레이션",
      "연속형 시뮬레이션",
      "혼합형 시뮬레이션",
      "정적 시뮬레이션"
    ],
    "answer": 0,
    "okMsg": "사건·액티비티·프로세스 3대 월드뷰 = 이산형 시뮬레이션!",
    "explanationHtml": "2019-2 기출에서 '혼합형'이라고 속여 출제된 대표 함정입니다. 정답은 <strong>이산형</strong>!"
  },
  {
    "source": "최종 모의고사 (2019-2 #57)",
    "stemHtml": "<strong>고정시간법</strong>과 <strong>가변시간(사건중심)법</strong>의 종료조건을 바르게 연결한 것은?",
    "choices": [
      "고정시간법: 처리 시간 / 가변시간법: 처리 고객 수(사건 기준)",
      "고정시간법: 처리 고객 수 / 가변시간법: 처리 시간",
      "둘 다 항상 처리 시간만 사용",
      "둘 다 종료조건이 없음"
    ],
    "answer": 0,
    "okMsg": "고정시간법 = tlimit(처리 시간), 가변시간법 = totarr(처리 고객 수)!",
    "explanationHtml": "고정시간법은 <code>time < tlimit</code>, 가변시간법은 <code>numcus < totarr</code>가 표준 종료조건입니다.", "explainDiagram": "sim_time_advance"
  },
  {
    "source": "최종 모의고사 (2017-2 #59~60)",
    "stemHtml": "이산사건 <code>arrive</code> 부프로그램에서 다음 도착 간격 <code>e_arr</code>와 새 봉사시간 <code>e_dep</code>를 생성하는 호출문은 순서대로?",
    "choices": [
      "<code>call expon(seed, marrvt, e_arr)</code> / <code>call expon(nseed, mservt, e_dep)</code>",
      "<code>call expon(seed, mservt, e_arr)</code> / <code>call expon(nseed, marrvt, e_dep)</code>",
      "<code>call random(seed, marrvt, tne[1])</code> / <code>call random(nseed, mservt, tne[2])</code>",
      "<code>call normal(seed, marrvt, e_arr)</code> / <code>call poissn(nseed, mservt, e_dep)</code>"
    ],
    "answer": 0,
    "okMsg": "도착간격은 marrvt → e_arr, 봉사시간은 mservt → e_dep!",
    "explanationHtml": "<code>marrvt</code>로 <code>e_arr</code>를, <code>mservt</code>로 <code>e_dep</code>를 지수분포(<code>expon</code>)에서 생성합니다.", "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "최종 모의고사 (2019-2 #61)",
    "stemHtml": "다음 중 <strong>네트워크 시뮬레이션 전용언어</strong>와 <strong>범용언어</strong>가 바르게 짝지어진 것은?",
    "choices": [
      "Riverbed Modeler(OPNET) / JAVA",
      "JAVA / AweSim",
      "Visual C++ / ProModel",
      "ProModel / AutoMod"
    ],
    "answer": 0,
    "okMsg": "Riverbed Modeler(OPNET) = 네트워크 전용, JAVA = 범용언어!",
    "explanationHtml": "AweSim, ProModel, AutoMod, OPNET은 전용언어이고 C, Java, Visual C++는 범용언어입니다."
  },
  {
    "source": "최종 모의고사 (2017-2 #63)",
    "stemHtml": "컴퓨터 난수 발생의 4대 필수 조건에 <strong>해당하지 않는</strong> 것은?",
    "choices": [
      "반복발생이 가능해야 한다.",
      "상호 독립(무상관)이어야 한다.",
      "발생 속도가 빨라야 한다.",
      "정규분포 <code>N(0,1)</code>을 기본으로 직접 생성해야 한다."
    ],
    "answer": 3,
    "okMsg": "기본 난수는 정규분포가 아니라 [0,1) 구간의 '일양분포'를 만족해야 합니다!",
    "explanationHtml": "기본 난수 발생기는 <code>U[0,1)</code> 일양분포를 만족해야 하며, 다른 분포는 이를 변환해 얻습니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "최종 모의고사 (2018-2 #64)",
    "stemHtml": "<code>X_i = 5X_{i-1} + 3 (mod 10)</code>은 어떤 난수 발생 방법인가?",
    "choices": [
      "중앙 이승법",
      "승산식 합동법",
      "혼합식 합동법",
      "역변환법"
    ],
    "answer": 2,
    "okMsg": "곱셈(5)과 덧셈(3)이 혼합 → 혼합식 합동법!",
    "explanationHtml": "<code>aX + c (mod m)</code>에서 <code>c ≠ 0</code>이면 혼합식 합동법입니다."
  },
  {
    "source": "최종 모의고사 (2017-2 #67~68)",
    "stemHtml": "6,000개의 난수를 100개 구간으로 나누어 <code>χ²</code> 검정을 할 때 <strong>자유도</strong>와 <strong>구간별 기대값</strong>은?",
    "choices": [
      "자유도 99, 기대값 60",
      "자유도 100, 기대값 60",
      "자유도 99, 기대값 30",
      "자유도 100, 기대값 30"
    ],
    "answer": 0,
    "okMsg": "1차원: 자유도 k-1=99, 기대값 n/k=60! (2차원 연속형은 3000쌍/100=30!)",
    "explanationHtml": "1차원 <code>χ²</code> 검정에서는 <code>df = 99</code>, <code>n/k = 60</code>입니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "최종 모의고사 (2018-2 #69)",
    "stemHtml": "난수열의 <strong>독립성</strong>을 검정하는 방법은?",
    "choices": [
      "<code>χ²</code> 검정",
      "Kolmogorov-Smirnov 검정",
      "Run-up(Runs) 검정",
      "역변환법"
    ],
    "answer": 2,
    "okMsg": "독립성 검정 = Runs(Run-up) 검정!",
    "explanationHtml": "<code>χ²</code>와 K-S는 일양성 검정, <strong>Runs 검정</strong>은 독립성 검정입니다.", "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "최종 모의고사 (2017-2 #69)",
    "stemHtml": "지수분포 <code>F(x) = 1 - e^(-x/m) = U</code>에서 <code>x = -m · ln(U)</code>를 유도해 확률변수를 발생시키는 방법은?",
    "choices": [
      "역변환법",
      "합성법",
      "결합법",
      "채택기각법"
    ],
    "answer": 0,
    "okMsg": "역함수 x = F⁻¹(U) 사용 = 역변환법!",
    "explanationHtml": "누적분포함수의 역함수를 이용하는 <strong>역변환법</strong>입니다."
  },
  {
    "source": "최종 모의고사 (2017-2/2019-2 #70)",
    "stemHtml": "다음 중 <strong>훈련용 시뮬레이터가 아니라 미래 예측용 시뮬레이션</strong>으로 묶인 것은?",
    "choices": [
      "일기예보 시뮬레이션, 성형 시뮬레이션",
      "원자력 발전소 시뮬레이터, 운전연습 시뮬레이터",
      "조종사(파일럿) 시뮬레이터, 원자력 발전소 시뮬레이터",
      "운전연습 시뮬레이터, 조종사 시뮬레이터"
    ],
    "answer": 0,
    "okMsg": "일기예보·성형 = 예측용! 운전·조종사·원자력 = 훈련용!",
    "explanationHtml": "매년 70번 단골 출제 문제입니다. 예측용(일기예보·성형) vs 훈련용(운전·조종사·원자력)!"
  }
];
