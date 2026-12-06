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
    "explanationHtml": "<code>U[0,1)</code>은 0과 1 사이의 모든 실수가 동일한 확률 밀도로 나오는 <strong>일양분포(Uniform Distribution)</strong>입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "<code>U ∈ [0,1)</code>에 6을 곱해 내림하면 0,1,2,3,4,5가 균등하게 나오므로 1을 더해 1~6을 얻습니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "이산 확률분포의 누적 확률 구간을 나누고 난수 <code>U</code>가 속한 구간에 대응하는 값을 선택합니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "컴퓨터 의사난수(pseudo-random)는 같은 <code>seed</code>를 넣으면 동일한 수열을 반복 발생시킬 수 있어야 합니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "고객 수, 주사위 눈, 앞면 횟수는 이산형이며 <strong>봉사 소요 시간</strong>은 연속형 확률변수입니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "<code>U[0,1)</code>에서 <code>U < 0.1</code>일 확률이 정확히 10%입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "시간의 흐름 없이 특정 시점의 확률적 표본 추출로 결과를 구하는 몬테칼로 시뮬레이션은 <strong>정적 모델</strong>에 해당합니다.",
    "explainDiagram": "sim_montecarlo"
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
    "explanationHtml": "<code>limit = 50000</code>이며, 1사분면 단위 정사각형 내 원 내부 비율 <code>count / limit</code>가 면적 <code>A = π/4</code>입니다.",
    "explainDiagram": "sim_montecarlo"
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
    "explanationHtml": "<code>seed = 35213</code>은 난수 발생기의 초기값(종자값)을 저장하는 변수입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>prarr</code>(probability of arrival)은 단위 시간(1분)당 고객 도착 비율을 나타냅니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "고객이 도착할 때마다 <code>totarr = totarr + 1</code>로 증가시키는 변수가 총 도착 고객 수입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>tpump</code>는 창구(주유기)에서 현재 고객에게 남은 봉사시간을 저장하며 매 스텝 <code>tstep</code>만큼 감소합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "시간당 30명이므로 1분당 도착 비율은 <code>30 / 60 = 0.5 (1/2)</code>입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "창구가 비어 있고 기다리는 고객이 있으면 <code>queue = queue - 1</code> 후 <code>call poissn(seed, mean, p)</code>로 새 봉사시간을 할당합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>tpump</code>가 0 미만으로 내려가면 창구가 비어 있음에도 다음 고객을 받지 못하므로 반드시 0으로 클램핑합니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "시뮬레이션 모델을 표현 형태에 따라 분류할 때, 항공기 축소 모형을 풍동(Wind Tunnel)에 넣어 공기 저항을 실험하는 모델은 무엇에 해당하는가?",
    "choices": [
      "수학적 모델(Mathematical Model)",
      "물리적 모델(Physical Model)",
      "이산사건 모델(Discrete-Event Model)",
      "기호적 모델(Symbolic Model)"
    ],
    "answer": 1,
    "okMsg": "실제 형상을 축소·복제해 실험하는 것은 물리적(실물) 모델입니다!",
    "explanationHtml": "모델은 크게 실물 형태를 갖춘 <strong>물리적 모델</strong>(풍동 모형, 축소 선박 등)과 수식·논리·알고리즘으로 표현하는 <strong>수학적(추상적) 모델</strong>로 나뉩니다."
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "시뮬레이션 모델에서 상태변수가 시간에 따라 변화하는 양상에 따라 <strong>이산형 모델</strong>과 <strong>연속형 모델</strong>로 나눈다. 이산형 모델의 특징으로 가장 알맞은 것은?",
    "choices": [
      "상태변수가 미분방정식에 의해 모든 실수 시각마다 매끄럽게 변한다.",
      "난수를 반드시 배제하고 결정적 수식만으로 상태를 계산한다.",
      "시간의 흐름을 전혀 고려하지 않고 단일 시점의 스냅샷만 표현한다.",
      "상태변수가 사건이 발생하는 특정 불연속 시점에서만 순간적으로 변한다."
    ],
    "answer": 3,
    "okMsg": "이산형 모델은 사건이 발생하는 불연속 시점에만 상태가 점프하듯 변합니다!",
    "explanationHtml": "<strong>이산형 모델</strong>은 고객 도착·출발처럼 사건이 일어나는 특정 시점에만 상태변수가 변합니다. 반면 <strong>연속형 모델</strong>은 온도·속도·수위처럼 시간에 따라 연속적으로 변합니다."
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "시간의 흐름이 시스템 상태 변화의 핵심 요소가 아니며, 특정 시점에서의 시스템 단면이나 고정된 확률 실험을 표현하는 모델은?",
    "choices": [
      "정적 모델(Static Model)",
      "동적 모델(Dynamic Model)",
      "연속형 모델(Continuous Model)",
      "결정적 모델(Deterministic Model)"
    ],
    "answer": 0,
    "okMsg": "시간의 흐름을 반영하지 않는 모델이 바로 정적(Static) 모델입니다!",
    "explanationHtml": "<strong>정적 모델</strong>은 시간이 핵심 변수가 아닌 특정 시점의 시스템 표현(예: 몬테칼로 면적 추정)이며, 시간에 따른 상태 변화를 추적하는 모델은 <strong>동적 모델</strong>입니다."
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "다음 중 시뮬레이션 기법의 <strong>한계 또는 단점</strong>으로 가장 적절한 것은?",
    "choices": [
      "실제 시스템을 직접 중단시키지 않고는 실험할 수 없다.",
      "시간을 압축하거나 확장하여 관찰하는 것이 원리적으로 불가능하다.",
      "모델 구축과 검증에 상당한 시간과 비용이 소요되며, 닫힌 형태의 정확한 최적해를 직접 보장하지 않는다.",
      "확률적 불확실성이 포함된 시스템에는 적용할 수 없다."
    ],
    "answer": 2,
    "okMsg": "시뮬레이션은 근사해를 제공하는 실험 도구이므로 최적해 보장과 구축 비용이 대표적 한계입니다!",
    "explanationHtml": "시뮬레이션은 복잡한 시스템을 안전하게 실험하고 시간 축을 자유롭게 조절할 수 있다는 장점이 있지만, <strong>모델 개발·검증 비용이 크고 최적해가 아닌 추정(근사)해를 제공</strong>한다는 한계가 있습니다."
  },
  {
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "수리적 해석 방법(Analytical Method) 대신 <strong>시뮬레이션</strong>을 선택하는 것이 가장 유리한 상황은?",
    "choices": [
      "간단한 선형 방정식으로 정확한 닫힌 해(Closed-form Solution)를 즉시 구할 수 있을 때",
      "비선형 상호작용과 복잡한 확률 과정이 얽혀 해석적 수식 풀이가 사실상 불가능할 때",
      "시스템의 입력 데이터가 전혀 없고 구조도 정의할 수 없을 때",
      "오차 없이 소수점 무한 자리까지 엄밀한 수학적 증명이 필요할 때"
    ],
    "answer": 1,
    "okMsg": "해석적 해를 구하기 어려운 복잡·비선형·확률적 시스템이 시뮬레이션의 주무대입니다!",
    "explanationHtml": "단순하고 닫힌 해가 존재하는 문제는 해석적 방법이 빠르고 정확하지만, 현실의 복잡한 대기행렬·공정·생태계처럼 <strong>해석적 풀이가 불가능하거나 과도한 가정이 필요할 때</strong> 시뮬레이션이 강력한 대안이 됩니다."
  },
  {
    "source": "[중·응용] EP.01 응용",
    "stemHtml": "결정적 시뮬레이션인 저축문제 I에서 초기 원금 <code>P<sub>0</sub> = 1,000,000</code>원, 연이율 <code>r = 10%</code>(연복리, 추가 입출금 없음)일 때, 3년 후의 잔액 <code>P<sub>3</sub></code>는?",
    "choices": [
      "1,300,000원",
      "1,310,000원",
      "1,331,000원",
      "1,464,100원"
    ],
    "answer": 2,
    "okMsg": "1,000,000 × (1.1)³ = 1,331,000원입니다!",
    "explanationHtml": "복리 점화식 <code>P<sub>t+1</sub> = P<sub>t</sub>(1 + r)</code>에 따라 1년 후 1,100,000원, 2년 후 1,210,000원, 3년 후 <code>1,000,000 × 1.1³ = 1,331,000</code>원이 됩니다. (단리 1,300,000원과 혼동 주의!)"
  },
  {
    "source": "[중·응용] EP.01 응용",
    "stemHtml": "먹이-포식자(Prey-Predator) 이산 모델에서 토끼 수 <code>R</code>의 갱신식이 <code>R<sub>t+1</sub> = R<sub>t</sub> + (0.2R<sub>t</sub> - 0.01R<sub>t</sub>F<sub>t</sub>)</code>로 주어졌다. 현재 토끼 <code>R<sub>0</sub> = 100</code>마리, 여우 <code>F<sub>0</sub> = 10</code>마리일 때 다음 시점의 토끼 수 <code>R<sub>1</sub></code>은?",
    "choices": [
      "110마리",
      "100마리",
      "90마리",
      "120마리"
    ],
    "answer": 0,
    "okMsg": "자연 증가(+20)에서 포식 감소(-10)를 빼면 순증가 +10으로 110마리입니다!",
    "explanationHtml": "<code>R<sub>1</sub> = 100 + (0.2 × 100 - 0.01 × 100 × 10) = 100 + (20 - 10) = 110</code>마리입니다. 먹이 증가항과 포식자 상호작용항의 부호를 정확히 반영해야 합니다."
  },
  {
    "source": "[중·응용] EP.01 응용",
    "stemHtml": "공의 탄성문제에서 초기 높이 <code>100m</code>에서 자유낙하한 공이 바닥과 충돌할 때마다 속력이 반발계수 <code>e = 0.5</code>배로 줄어들어, 직후 도달하는 최고 높이가 <code>e² = 0.25</code>배가 된다. 바닥에 <strong>2회</strong> 충돌한 뒤 도달하는 최고 높이는?",
    "choices": [
      "25.0m",
      "12.5m",
      "3.125m",
      "6.25m"
    ],
    "answer": 3,
    "okMsg": "1회 충돌 후 25m, 2회 충돌 후 25 × 0.25 = 6.25m입니다!",
    "explanationHtml": "위치에너지는 속력의 제곱에 비례하므로 1회 충돌 후 높이는 <code>100 × 0.25 = 25m</code>, 2회 충돌 후 높이는 <code>25 × 0.25 = 6.25m</code>입니다."
  },
  {
    "source": "[상·심화] EP.01 심화",
    "stemHtml": "공의 탄성문제를 시간 간격 <code>δt</code>로 이산화하여 시뮬레이션할 때, <code>δt</code>를 지나치게 크게 잡을 경우와 지나치게 작게 잡을 경우의 문제점을 가장 정확히 짝지은 것은?",
    "choices": [
      "너무 크면 계산 시간이 무한대로 발산 / 너무 작으면 충돌 횟수가 0으로 고정됨",
      "너무 크면 확률변수가 자동 추가됨 / 너무 작으면 결정적 모델이 확률적 모델로 변함",
      "너무 크면 바닥 관통(Overshoot) 및 이산화 오차 증가 / 너무 작으면 계산량 급증 및 부동소수점 반올림 오차 누적 가능",
      "너무 크면 정밀도가 무한히 향상 / 너무 작으면 중력가속도 부호가 반전됨"
    ],
    "answer": 2,
    "okMsg": "이산화 오차(큰 δt)와 계산비용·부동소수점 반올림 오차(극도로 작은 δt) 사이의 트레이드오프가 핵심입니다!",
    "explanationHtml": "<code>δt</code>가 너무 크면 공이 바닥(<code>y = 0</code>)을 뚫고 지나간 뒤에야 충돌을 감지하는 <strong>관통 오차</strong>가 커집니다. 반대로 <code>δt</code>를 극단적으로 작게 하면 반복 횟수가 폭증하고 미세한 부동소수점 반올림 오차가 누적될 수 있어 적절한 균형이 필요합니다."
  },
  {
    "source": "[상·심화] EP.01 심화",
    "stemHtml": "다음 두 시스템 모델의 3축 분류(시간성 / 확률성 / 상태변화)를 바르게 비교한 것은?<br><small>· 모델 A: 난수 없이 미분방정식으로 시간에 따른 로켓의 고도와 속도를 추적하는 모델<br>· 모델 B: 난수 없이 매년 말 이자만 가산하는 저축문제 I</small>",
    "choices": [
      "모델 A: 동적·결정적·연속형 / 모델 B: 동적·결정적·이산형",
      "모델 A: 정적·결정적·연속형 / 모델 B: 동적·확률적·이산형",
      "모델 A: 동적·확률적·연속형 / 모델 B: 정적·결정적·이산형",
      "모델 A: 동적·결정적·이산형 / 모델 B: 동적·결정적·연속형"
    ],
    "answer": 0,
    "okMsg": "두 모델 모두 동적·결정적이지만, 상태변화 축에서 연속형(A) vs 이산형(B)으로 갈립니다!",
    "explanationHtml": "모델 A와 B 모두 시간에 따라 변하고(<strong>동적</strong>) 난수가 없으므로(<strong>결정적</strong>) 앞의 두 축은 같지만, 로켓 고도는 연속 미분방정식(<strong>연속형</strong>), 연말 이자 가산은 연 단위 불연속 갱신(<strong>이산형</strong>)입니다."
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "컴퓨터 시뮬레이션에서 사용하는 <strong>의사난수(Pseudo-Random Number)</strong>의 특징으로 옳은 것은?",
    "choices": [
      "물리적 방사성 붕괴를 측정해 생성하므로 동일한 실험을 다시 재현할 수 없다.",
      "생성되는 수열의 주기는 항상 무한대이며 통계적 검정이 불필요하다.",
      "결정적 수학 알고리즘으로 생성되므로 같은 시드(Seed)를 주면 동일한 수열이 재현되며 유한한 주기를 가진다.",
      "반드시 정수 1부터 100 사이의 값만 생성할 수 있다."
    ],
    "answer": 2,
    "okMsg": "의사난수는 결정적 공식으로 만들어져 재현 가능성(디버깅·비교실험)과 유한 주기를 갖습니다!",
    "explanationHtml": "의사난수는 겉보기에 무작위처럼 보이지만 <strong>결정적 알고리즘</strong>으로 생성됩니다. 덕분에 같은 시드로 실험을 완벽히 재현해 대안을 공정하게 비교할 수 있으며, 유한 상태를 가지므로 반드시 <strong>주기(Period)</strong>가 존재합니다."
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "이산형 확률변수 <code>X</code>의 확률질량함수(PMF) <code>p(x) = P(X = x)</code>가 반드시 만족해야 하는 두 가지 조건은?",
    "choices": [
      "모든 x에 대해 p(x) ≥ 0 이고, 모든 가능한 x에 대한 합 ∑p(x) = 1",
      "모든 x에 대해 p(x) > 1 이고, 모든 가능한 x에 대한 합 ∑p(x) = 0",
      "모든 x에 대해 -1 ≤ p(x) ≤ 1 이고, 평균 E[X] = 0",
      "모든 x에 대해 p(x) = 1/n 으로 항상 균등해야 한다."
    ],
    "answer": 0,
    "okMsg": "각 확률은 0 이상이고 전체 합이 1이어야 유효한 확률질량함수입니다!",
    "explanationHtml": "확률의 공리에 따라 이산확률분포의 확률질량함수는 모든 값에서 <code>0 ≤ p(x) ≤ 1</code>이고, 전체 표본공간에 대한 확률의 총합이 정확히 <code>∑p(x) = 1</code>이어야 합니다."
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "누적분포함수(CDF) <code>F(x) = P(X ≤ x)</code>의 일반적 성질로 <strong>틀린</strong> 것은?",
    "choices": [
      "모든 실수 x에 대해 0 ≤ F(x) ≤ 1 이다.",
      "x<sub>1</sub> < x<sub>2</sub> 이면 F(x<sub>1</sub>) ≤ F(x<sub>2</sub>) 인 단조 비감소 함수이다.",
      "x가 무한대로 커지면 F(x)는 1에 수렴한다.",
      "x가 커질수록 F(x)는 감소하여 0에 수렴한다."
    ],
    "answer": 3,
    "okMsg": "누적분포함수는 확률을 계속 더해 나가므로 절대 감소하지 않고 1로 수렴합니다!",
    "explanationHtml": "<code>F(x) = P(X ≤ x)</code>는 누적 확률이므로 <code>x</code>가 커질수록 증가하거나 유지(단조 비감소)하며, <code>x → -∞</code>일 때 0, <code>x → +∞</code>일 때 1에 수렴합니다."
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "확률변수 <code>X</code>의 분산 <code>Var(X)</code>를 계산하는 동치 공식으로 올바른 것은?",
    "choices": [
      "(E[X])² - E[X²]",
      "E[X²] - (E[X])²",
      "E[X²] + (E[X])²",
      "E[X] - (E[X])²"
    ],
    "answer": 1,
    "okMsg": "분산은 '제곱의 평균 빼기 평균의 제곱', 즉 E[X²] - (E[X])² 입니다!",
    "explanationHtml": "분산의 정의 <code>Var(X) = E[(X - μ)²]</code>를 전개하면 <code>E[X² - 2μX + μ²] = E[X²] - 2μ² + μ² = E[X²] - (E[X])²</code>가 됩니다."
  },
  {
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "확률적 시뮬레이션에서 독립적인 반복 시행 횟수 <code>N</code>을 크게 늘릴수록 표본평균이 이론적 기대값에 가까워지는 현상을 설명하는 정리(법칙)는?",
    "choices": [
      "리틀의 법칙(Little's Law)",
      "베르누이 정리(Bernoulli's Principle)",
      "큰 수의 법칙(Law of Large Numbers)",
      "무기억성 정리(Memoryless Property)"
    ],
    "answer": 2,
    "okMsg": "반복 시행 횟수가 커질수록 표본평균이 모평균(기대값)에 수렴하는 원리가 큰 수의 법칙입니다!",
    "explanationHtml": "<strong>큰 수의 법칙</strong>은 독립동일분포(i.i.d.) 표본의 개수 <code>N</code>이 커질수록 표본평균이 실제 기대값 <code>μ</code>로 수렴함을 보장하며, 확률적 시뮬레이션에서 반복 실행(Replication)이 필수인 이론적 근거입니다."
  },
  {
    "source": "[중·응용] EP.02 응용",
    "stemHtml": "이산형 확률변수 <code>X</code>의 확률분포가 <code>P(X=1)=0.2</code>, <code>P(X=2)=0.5</code>, <code>P(X=4)=0.3</code>일 때, 기대값 <code>E[X]</code>와 분산 <code>Var(X)</code>는 각각 얼마인가?",
    "choices": [
      "E[X] = 2.4, Var(X) = 2.24",
      "E[X] = 2.4, Var(X) = 1.24",
      "E[X] = 2.5, Var(X) = 1.25",
      "E[X] = 2.3, Var(X) = 1.41"
    ],
    "answer": 1,
    "okMsg": "E[X] = 2.4, E[X²] = 7.0이므로 Var(X) = 7.0 - 5.76 = 1.24입니다!",
    "explanationHtml": "<code>E[X] = 1(0.2) + 2(0.5) + 4(0.3) = 0.2 + 1.0 + 1.2 = 2.4</code>입니다.<br><code>E[X²] = 1(0.2) + 4(0.5) + 16(0.3) = 0.2 + 2.0 + 4.8 = 7.0</code>이므로 <code>Var(X) = 7.0 - 2.4² = 7.0 - 5.76 = 1.24</code>입니다."
  },
  {
    "source": "[중·응용] EP.02 응용",
    "stemHtml": "표준 균등난수 <code>U ~ U[0, 1)</code>을 이용해 구간 <code>[10, 30)</code>에서 연속 균등분포 난수 <code>X = 10 + (30 - 10)U</code>를 생성할 때, <code>U = 0.35</code>에 대응하는 <code>X</code> 값은?",
    "choices": [
      "13.5",
      "23.5",
      "20.5",
      "17.0"
    ],
    "answer": 3,
    "okMsg": "10 + 20 × 0.35 = 10 + 7 = 17.0입니다!",
    "explanationHtml": "일반 구간 <code>[a, b)</code>의 균등난수 변환식은 <code>X = a + (b - a)U</code>입니다. <code>a=10, b=30, U=0.35</code>를 대입하면 <code>10 + 20 × 0.35 = 17.0</code>입니다."
  },
  {
    "source": "[중·응용] EP.02 응용",
    "stemHtml": "상품 등급 A(확률 0.15), B(확률 0.35), C(확률 0.50)를 누적확률 구간 <code>A: [0, 0.15)</code>, <code>B: [0.15, 0.50)</code>, <code>C: [0.50, 1.0)</code>에 매핑했다. 연속 생성된 난수 <code>U<sub>1</sub> = 0.48</code>, <code>U<sub>2</sub> = 0.50</code>이 선택하는 등급을 순서대로 고르면?",
    "choices": [
      "B, C",
      "B, B",
      "A, B",
      "C, C"
    ],
    "answer": 0,
    "okMsg": "0.48은 [0.15, 0.50) 구간이므로 B, 경계값 0.50은 반열린구간 [0.50, 1.0)에 속해 C입니다!",
    "explanationHtml": "누적 구간이 반열린구간 <code>[하한, 상한)</code>으로 정의되어 있으므로 <code>0.48 ∈ [0.15, 0.50) → B</code>이고, 경계값 <code>0.50</code>은 B의 상한에 포함되지 않고 <code>[0.50, 1.0) → C</code>에 해당합니다."
  },
  {
    "source": "[상·심화] EP.02 심화",
    "stemHtml": "확률변수 <code>X</code>의 기대값이 <code>E[X] = 5</code>, 분산이 <code>Var(X) = 4</code>일 때, 선형변환 <code>Y = 3X - 2</code>의 기대값 <code>E[Y]</code>와 분산 <code>Var(Y)</code>는?",
    "choices": [
      "E[Y] = 13, Var(Y) = 10",
      "E[Y] = 13, Var(Y) = 12",
      "E[Y] = 15, Var(Y) = 34",
      "E[Y] = 13, Var(Y) = 36"
    ],
    "answer": 3,
    "okMsg": "상수 이동(-2)은 분산에 영향이 없고, 계수(3)는 제곱(9)되어 분산에 곱해집니다!",
    "explanationHtml": "선형변환 공식에 의해 <code>E[aX + b] = aE[X] + b = 3(5) - 2 = 13</code>이며, <code>Var(aX + b) = a²Var(X) = 3² × 4 = 36</code>입니다. 상수항 <code>-2</code>는 분포 전체를 평행이동할 뿐 산포도(분산)를 바꾸지 않습니다."
  },
  {
    "source": "[상·심화] EP.02 심화",
    "stemHtml": "어떤 개발자가 <code>U ~ U[0, 1)</code>로 공정한 주사위 눈(1~6)을 만들려고 <code>floor(U * 6) + 1</code> 대신 실수로 <code>round(U * 5) + 1</code>(반올림)을 작성했다. 이 코드가 만들어내는 분포의 문제점은?",
    "choices": [
      "눈 6이 절대로 나오지 않고 1~5만 나온다.",
      "1~6이 모두 나오지만, 양 끝값 1과 6이 나올 확률이 각각 0.1로 가운데 값(2~5, 각 0.2)의 절반이 되어 비균등해진다.",
      "0과 7까지 총 8개의 값이 생성된다.",
      "실제로는 floor(U * 6) + 1과 완전히 동일한 공정한 주사위가 된다."
    ],
    "answer": 1,
    "okMsg": "반올림 구간 폭이 양 끝(0~0.5, 4.5~5)은 0.5이고 중간은 1.0이라 양 끝 확률이 절반이 되는 치명적 버그입니다!",
    "explanationHtml": "<code>5U ∈ [0, 5)</code>를 반올림하면 <code>0</code>은 <code>[0, 0.5)</code>(폭 0.5 → 확률 0.1), <code>1~4</code>는 각각 폭 1.0(확률 0.2), <code>5</code>는 <code>[4.5, 5)</code>(폭 0.5 → 확률 0.1)에 매핑됩니다. 따라서 1과 6의 확률이 1/6이 아닌 <strong>0.1</strong>로 줄어드는 대표적 난수 변환 버그입니다."
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "몬테칼로(Monte Carlo) 시뮬레이션에 대한 설명으로 가장 알맞은 것은?",
    "choices": [
      "난수를 반복적으로 추출하여 확정적 수치 계산(면적·적분 등)이나 확률적 현상의 근사해를 구하는 정적·확률적 기법이다.",
      "시간의 흐름에 따른 사건 목록을 관리하며 이산사건을 추적하는 동적 기법이다.",
      "미분방정식을 오일러 방법으로 푸는 결정적 수치해석 기법이다.",
      "표본 수를 10개 이내로 제한해 정확한 해석해를 산출하는 기법이다."
    ],
    "answer": 0,
    "okMsg": "몬테칼로 시뮬레이션은 대규모 난수 표본을 이용해 근사해를 구하는 대표적 정적·확률적 방법입니다!",
    "explanationHtml": "몬테칼로 시뮬레이션은 시간 진행이 핵심이 아닌 <strong>정적·확률적 모델</strong>로, 수많은 난수 시행을 통해 원주율 π 추정, 고차원 적분, 위험도 분석 등의 근사해를 구합니다.",
    "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "시뮬레이션 프로젝트에서 <strong>검증(Verification)</strong>과 <strong>타당성 확인(Validation)</strong>의 차이를 바르게 설명한 것은?",
    "choices": [
      "검증은 시뮬레이션 종료 후에만 수행하고, 타당성 확인은 코딩 시작 전에만 수행한다.",
      "검증은 실제 시스템과의 일치 여부를 보고, 타당성 확인은 프로그램의 문법 오류만 검사한다.",
      "검증은 모델이 설계·명세대로 코드로 올바르게 구현되었는지 확인하고, 타당성 확인은 모델이 실제 시스템을 정확히 반영하는지 확인한다.",
      "두 용어는 완전히 같은 뜻이며 구분하지 않고 사용한다."
    ],
    "answer": 2,
    "okMsg": "Verification = '모델을 올바르게 만들었는가(코드 구현)', Validation = '올바른 모델을 만들었는가(현실 반영)'!",
    "explanationHtml": "<strong>검증(Verification)</strong>은 개념 모델이 컴퓨터 프로그램으로 버그 없이 옮겨졌는지 확인하는 과정이고, <strong>타당성 확인(Validation)</strong>은 완성된 모델의 출력이 실제 시스템의 동작을 충분히 대표하는지 비교·입증하는 과정입니다."
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "몬테칼로 시뮬레이션에서 독립 표본 수 <code>N</code>이 증가할 때, 추정량의 표준오차(오차의 크기)가 감소하는 비율은?",
    "choices": [
      "1 / N 에 비례하여 감소",
      "1 / √N 에 비례하여 감소",
      "1 / N² 에 비례하여 감소",
      "1 / log(N) 에 비례하여 감소"
    ],
    "answer": 1,
    "okMsg": "몬테칼로 오차는 항상 1/√N 속도로 수렴합니다!",
    "explanationHtml": "표본평균의 분산은 <code>σ² / N</code>이므로 표준오차(표준편차)는 <code>σ / √N</code>에 비례합니다. 따라서 오차를 절반으로 줄이려면 표본을 4배, 1/10로 줄이려면 100배 늘려야 합니다."
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "고차원(예: 10차원 이상) 수치적분 문제에서 사다리꼴 공식 같은 결정적 격자법보다 몬테칼로 적분이 선호되는 가장 큰 이유는?",
    "choices": [
      "난수를 사용하지 않고 정수 연산만 수행하기 때문",
      "표본이 10개만 있어도 항상 오차가 0이 되기 때문",
      "피적분 함수가 반드시 연속이고 미분 가능해야만 적용할 수 있기 때문",
      "차원이 높아져도 오차 수렴 속도(1/√N)가 차원 d에 독립적이어서 '차원의 저주'를 피할 수 있기 때문"
    ],
    "answer": 3,
    "okMsg": "격자법은 차원 d에 따라 점 개수가 지수적으로 폭증하지만, 몬테칼로는 차원과 무관하게 1/√N 수렴을 유지합니다!",
    "explanationHtml": "결정적 격자 적분은 각 축마다 <code>k</code>개 점을 찍으면 <code>d</code>차원에서 <code>k<sup>d</sup></code>개의 점이 필요해 차원의 저주에 빠지지만, 몬테칼로 적분의 표준오차 <code>O(1/√N)</code>은 <strong>차원에 무관</strong>합니다."
  },
  {
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "시뮬레이션 수행 단계 중 <strong>실험 설계(Experimental Design) 및 출력 분석</strong> 단계에서 주로 수행하는 작업이 <strong>아닌</strong> 것은?",
    "choices": [
      "프로그래밍 언어의 컴파일러를 새로 개발하는 작업",
      "핵심 입력 파라미터 변화에 따른 결과 변화를 살피는 민감도 분석",
      "충분한 정밀도를 얻기 위한 시뮬레이션 실행 길이와 반복 횟수 결정",
      "대안 시스템들의 성능 지표 비교 및 통계적 신뢰구간 산출"
    ],
    "answer": 0,
    "okMsg": "실험 설계·출력 분석은 실행 계획, 신뢰구간 추정, 민감도 분석, 대안 비교를 담당합니다!",
    "explanationHtml": "시뮬레이션 실험 설계와 출력 분석에서는 실행 길이, 반복 횟수, 대안 비교, 민감도 분석 등을 통해 통계적으로 타당한 의사결정 근거를 도출합니다."
  },
  {
    "source": "[중·응용] EP.03 응용",
    "stemHtml": "단위 정사각형 <code>[0, 1] × [0, 1]</code> 내부에 <code>N = 1,000</code>개의 2차원 균등난수 점 <code>(x, y)</code>를 무작위 투하한 결과, <code>x² + y² ≤ 1</code>을 만족한 점이 <code>785</code>개였다. 이 결과로 추정한 원주율 <code>π</code>의 근사값은?",
    "choices": [
      "3.12",
      "0.785",
      "3.16",
      "3.14"
    ],
    "answer": 3,
    "okMsg": "4 × (785 / 1,000) = 4 × 0.785 = 3.14입니다!",
    "explanationHtml": "1/4원의 면적은 <code>π / 4</code>이므로 <code>π̂ = 4 × (원 내부 점 수 / 전체 점 수) = 4 × (785 / 1,000) = 3.14</code>로 추정됩니다.",
    "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "[중·응용] EP.03 응용",
    "stemHtml": "직사각형 영역 <code>0 ≤ x ≤ 2, 0 ≤ y ≤ 4</code>(전체 면적 8)에 <code>500</code>개의 점을 균등하게 무작위 투하했을 때, 곡선 <code>y = x²</code> 아래(<code>y ≤ x²</code>)에 떨어진 점이 <code>165</code>개였다. 몬테칼로 방법으로 추정한 정적분 <code>∫<sub>0</sub><sup>2</sup> x² dx</code> 값은?",
    "choices": [
      "1.32",
      "2.64",
      "2.67",
      "3.30"
    ],
    "answer": 1,
    "okMsg": "전체 면적 8 × 적중 비율 (165 / 500) = 8 × 0.33 = 2.64입니다!",
    "explanationHtml": "기각(Hit-or-Miss) 몬테칼로 적분 공식은 <code>(전체 직사각형 면적) × (곡선 아래 점 수 / 전체 점 수)</code>입니다. 따라서 <code>8 × (165 / 500) = 8 × 0.33 = 2.64</code>입니다. (참고: 이론값은 <code>8/3 ≈ 2.667</code>)"
  },
  {
    "source": "[중·응용] EP.03 응용",
    "stemHtml": "어떤 몬테칼로 시뮬레이션에서 현재 표본 크기 <code>N</code>으로 추정한 결과의 표준오차를 <strong>1/4</strong>로 줄이고자 한다. 표본 크기를 현재의 몇 배로 늘려야 하는가?",
    "choices": [
      "4배",
      "8배",
      "16배",
      "64배"
    ],
    "answer": 2,
    "okMsg": "오차가 1/√N에 비례하므로 오차를 1/4로 줄이려면 4² = 16배의 표본이 필요합니다!",
    "explanationHtml": "표준오차 <code>SE ∝ 1 / √N</code>이므로 <code>SE' = SE / 4</code>가 되려면 <code>√N' = 4√N</code>, 즉 <code>N' = 16N</code>이 되어야 합니다."
  },
  {
    "source": "[상·심화] EP.03 심화",
    "stemHtml": "몬테칼로 <code>π</code> 추정 코드에서 개발자가 실수로 <code>x</code>와 <code>y</code>를 독립 난수로 뽑지 않고, 같은 난수 <code>u = rand()</code>를 <code>x = u; y = u;</code>로 대입한 뒤 <code>x² + y² ≤ 1</code> 비율에 4를 곱했다. 표본 수 <code>N → ∞</code>일 때 이 코드의 출력은 어떤 값으로 수렴하는가?",
    "choices": [
      "4 / √2 = 2√2 ≈ 2.828에 수렴한다.",
      "정상적으로 π ≈ 3.1416에 수렴한다.",
      "2.0에 수렴한다.",
      "4.0에 수렴한다."
    ],
    "answer": 0,
    "okMsg": "x = y = u이면 2u² ≤ 1 ⇔ u ≤ 1/√2 이므로 비율이 1/√2가 되어 4 × (1/√2) = 2√2 ≈ 2.828로 잘못 수렴합니다!",
    "explanationHtml": "<code>x = y = u</code>이면 모든 점이 대각선 <code>y = x</code> 위에만 놓입니다. 조건 <code>u² + u² ≤ 1</code>은 <code>u ≤ 1/√2 ≈ 0.7071</code>과 동치이므로 적중 확률은 <code>1/√2</code>이고, 여기에 4를 곱하면 <code>2√2 ≈ 2.828</code>로 편향 수렴합니다. 몬테칼로에서는 각 좌표 난수의 <strong>독립성</strong>이 절대적으로 필수입니다."
  },
  {
    "source": "[상·심화] EP.03 심화",
    "stemHtml": "몬테칼로 <code>π</code> 추정량 <code>π̂ = 4p̂</code>(여기서 <code>p̂</code>는 <code>N</code>개 점 중 1/4원 내부에 들어간 비율)에서 표본 크기 <code>N</code>을 <strong>100배</strong> 늘렸을 때, 추정량 <code>π̂</code>의 <strong>분산</strong>과 <strong>표준오차</strong>의 변화로 올바른 것은?",
    "choices": [
      "분산은 1/10배, 표준오차는 1/100배가 된다.",
      "분산은 1/10000배, 표준오차는 1/100배가 된다.",
      "분산과 표준오차 모두 1/100배가 된다.",
      "분산은 1/100배, 표준오차는 1/10배가 된다."
    ],
    "answer": 3,
    "okMsg": "Var(π̂) = 16p(1-p)/N 이므로 분산은 1/100배, 그 제곱근인 표준오차는 1/10배가 됩니다!",
    "explanationHtml": "이항비율의 분산은 <code>Var(p̂) = p(1-p)/N</code>이므로 <code>Var(4p̂) = 16p(1-p)/N</code>입니다. <code>N</code>을 100배 늘리면 분산은 정확히 <strong>1/100배</strong>, 표준오차(표준편차)는 <code>√(1/100) = 1/10</code>배로 줄어듭니다."
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "단일 창구 대기행렬(M/M/1)에서 도착률 <code>λ</code>와 봉사율 <code>μ</code>의 비인 가동률(트래픽 강도) <code>ρ = λ / μ</code>가 <strong>정상상태(Steady-State)</strong>에 도달하기 위한 필수 조건은?",
    "choices": [
      "ρ의 값과 무관하게 항상 정상상태가 존재한다.",
      "ρ = 1 (즉, λ = μ)",
      "ρ > 1 (즉, λ > μ)",
      "ρ < 1 (즉, λ < μ)"
    ],
    "answer": 3,
    "okMsg": "도착률이 봉사율보다 엄격히 작아야(ρ < 1) 대기열이 무한히 폭증하지 않고 안정됩니다!",
    "explanationHtml": "<code>ρ ≥ 1</code>이면 평균적으로 창구가 처리하는 속도보다 고객이 같거나 더 빠르게 도착하므로, 시간이 지날수록 대기열 길이가 무한대로 발산하여 정상상태 분포가 존재하지 않습니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "단위 시간당 고객 도착 수가 평균 <code>λ</code>인 <strong>포아송(Poisson) 분포</strong>를 따를 때, 연속해서 도착하는 두 고객 사이의 <strong>도착간격 시간</strong>이 따르는 확률분포와 그 평균은?",
    "choices": [
      "정규분포, 평균 λ",
      "지수분포, 평균 1 / λ",
      "균등분포, 평균 λ / 2",
      "이항분포, 평균 1 / λ"
    ],
    "answer": 1,
    "okMsg": "포아송 도착 과정(도착률 λ)은 지수분포 도착간격(평균 1/λ)과 수학적으로 동치입니다!",
    "explanationHtml": "단위 시간당 도착 횟수가 모수 <code>λ</code>인 포아송 분포를 따르면, 다음 고객이 올 때까지의 시간 간격은 평균이 <code>1 / λ</code>인 <strong>지수분포(Exponential Distribution)</strong>를 따릅니다."
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "고정시간 진행법 기반 단일 창구 시뮬레이션에서 매 스텝마다 <code>if U < prarr</code>로 최대 1명의 고객 도착을 판정한다. 이 근사가 현실의 포아송 도착을 타당하게 모사하기 위한 조건으로 옳은 것은?",
    "choices": [
      "tstep을 매우 크게 잡아 prarr > 1 이 되도록 설정한다.",
      "prarr을 항상 0.5로 고정한다.",
      "tstep을 충분히 작게 잡아 한 스텝 내에 2명 이상 동시 도착할 확률을 무시할 수 있게 한다.",
      "난수 시드(seed)를 매 스텝마다 0으로 초기화한다."
    ],
    "answer": 2,
    "okMsg": "베르누이 근사는 한 스텝에 최대 1명만 처리하므로 tstep이 작아 동시 도착 확률이 무시 가능해야 합니다!",
    "explanationHtml": "<code>if U < prarr</code>는 한 시간 간격 <code>tstep</code> 동안 0명 또는 1명만 도착한다고 가정합니다. 따라서 <code>tstep</code>이 충분히 작아 <code>prarr ≪ 1</code>일 때 포아송 과정을 잘 근사합니다."
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "단일 창구 대기행렬 시뮬레이션에서 어떤 시점에 고객 1명이 창구에서 서비스를 받고 있고, 3명이 줄을 서서 기다리고 있다. 이때 <strong>대기열 길이(<code>queue</code>)</strong>와 <strong>시스템 내 총 고객 수</strong>는 각각 얼마인가?",
    "choices": [
      "queue = 3, 시스템 내 총 고객 수 = 4",
      "queue = 4, 시스템 내 총 고객 수 = 4",
      "queue = 3, 시스템 내 총 고객 수 = 3",
      "queue = 4, 시스템 내 총 고객 수 = 3"
    ],
    "answer": 0,
    "okMsg": "대기열(queue)은 줄 서 있는 3명만 세고, 시스템 내 총 인원은 봉사 중인 1명을 합쳐 4명입니다!",
    "explanationHtml": "대기행렬 이론과 시뮬레이션 코드에서 <code>queue</code>(또는 <code>L<sub>q</sub></code>)는 <strong>서비스를 시작하지 못하고 대기 중인 인원</strong>만을 의미하며, 시스템 내 총 고객 수(<code>L</code>)는 여기에 현재 봉사 중인 고객 수를 더한 값입니다."
  },
  {
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "M/M/1 대기행렬에서 지수분포가 갖는 <strong>무기억성(Memoryless Property)</strong>에 대한 설명으로 가장 알맞은 것은?",
    "choices": [
      "창구가 이전 고객의 이름을 기억하지 못한다.",
      "시뮬레이션이 끝나면 모든 통계 변수가 자동으로 0이 된다.",
      "시간이 지날수록 남은 봉사시간의 평균이 반드시 선형적으로 감소한다.",
      "이미 일정 시간 t만큼 경과했더라도, 앞으로 남은 시간이 특정 기간 s를 초과할 확률은 처음 시작할 때와 동일하다."
    ],
    "answer": 3,
    "okMsg": "P(T > t + s | T > t) = P(T > s)가 바로 지수분포의 무기억성입니다!",
    "explanationHtml": "지수분포는 <code>P(T > t + s | T > t) = P(T > s)</code>를 만족합니다. 즉, 과거에 얼마나 기다렸거나 봉사가 얼마나 진행되었는지와 무관하게 앞으로 남은 시간의 확률분포가 변하지 않습니다."
  },
  {
    "source": "[중·응용] EP.04 응용",
    "stemHtml": "어떤 단일 창구(M/M/1)에 고객이 시간당 평균 <code>12명</code> 도착하고, 1명당 평균 봉사시간이 <code>4분</code>이다. 이 시스템의 가동률 <code>ρ</code>와 창구가 비어 있을 확률 <code>P<sub>0</sub></code>는?",
    "choices": [
      "ρ = 0.80, P<sub>0</sub> = 0.20",
      "ρ = 0.75, P<sub>0</sub> = 0.25",
      "ρ = 0.60, P<sub>0</sub> = 0.40",
      "ρ = 0.48, P<sub>0</sub> = 0.52"
    ],
    "answer": 0,
    "okMsg": "λ = 12명/시간, μ = 60/4 = 15명/시간이므로 ρ = 12/15 = 0.80, P₀ = 1 - 0.80 = 0.20입니다!",
    "explanationHtml": "시간 단위를 맞추면 <code>λ = 12</code>명/시간, 평균 봉사시간 4분은 <code>μ = 60 / 4 = 15</code>명/시간입니다. 따라서 <code>ρ = λ / μ = 12 / 15 = 0.80</code>이고, 유휴 확률은 <code>P<sub>0</sub> = 1 - ρ = 0.20</code>입니다."
  },
  {
    "source": "[워크북·빈칸] 5강 보강",
    "stemHtml": "시뮬레이션 모델의 4가지 역할 중 다음 빈칸에 알맞은 용어는?<br><br>\"시스템이나 문제를 명확히 정의하고 구성요소 간 관계를 이해하도록 돕는 ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )\"",
    "choices": [
      "설명도구",
      "분석도구",
      "설계평가도구",
      "예측도구"
    ],
    "answer": 0,
    "okMsg": "시스템·문제를 정의하고 이해를 주는 역할 = 설명도구!",
    "explanationHtml": "교재 5강에서는 시뮬레이션 모델의 4가지 역할을 <strong>설명도구</strong>(정의·이해), <strong>분석도구</strong>(한계적 구성요소 결정), <strong>설계평가도구</strong>(제한된 해결 방안 종합·평가), <strong>예측도구</strong>(미래 계획 지원)로 구분합니다."
  },
  {
    "source": "[워크북·빈칸] 5강 보강",
    "stemHtml": "시뮬레이션 모델의 4가지 역할 중 댐의 최대 저수량 한계처럼 시스템의 <strong>한계적 구성요소를 결정하는</strong> 역할을 가리키는 빈칸 용어는?",
    "choices": [
      "설명도구",
      "분석도구",
      "설계평가도구",
      "예측도구"
    ],
    "answer": 1,
    "okMsg": "한계적 구성요소를 결정하는 역할 = 분석도구!",
    "explanationHtml": "시스템 구성요소와 상호관계를 살펴 병목이나 <strong>한계적 구성요소를 결정</strong>하는 역할이 <strong>분석도구</strong>입니다."
  },
  {
    "source": "[워크북·빈칸] 5강 보강",
    "stemHtml": "시뮬레이션 모델의 역할에 대한 다음 설명의 빈칸에 들어갈 알맞은 말은?<br><br>\"주어진 제약 범위 내에서 <strong>제한된 해결 방안을 종합하고 평가하여</strong> 대안을 비교하는 ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )\"",
    "choices": [
      "설명도구",
      "분석도구",
      "설계평가도구",
      "예측도구"
    ],
    "answer": 2,
    "okMsg": "제한된 해결 방안을 종합·평가하는 역할 = 설계평가도구!",
    "explanationHtml": "분석 결과를 바탕으로 <strong>제한된 해결 방안을 종합하고 평가</strong>하는 역할이 <strong>설계평가도구</strong>입니다."
  },
  {
    "source": "[워크북·빈칸] 5강 보강",
    "stemHtml": "시뮬레이션 모델의 4가지 역할 중 다양한 시나리오 실험을 통해 <strong>미래의 계획을 돕는</strong> 역할을 뜻하는 빈칸 용어는?",
    "choices": [
      "설명도구",
      "분석도구",
      "설계평가도구",
      "예측도구"
    ],
    "answer": 3,
    "okMsg": "미래의 계획을 돕는 역할 = 예측도구!",
    "explanationHtml": "앞으로 발생할 수 있는 시나리오를 사전 모의실험하여 <strong>미래의 계획을 돕는</strong> 역할이 <strong>예측도구</strong>입니다."
  },
  {
    "source": "[워크북·빈칸] 1강 보강",
    "stemHtml": "다음 빈칸 (가), (나)에 들어갈 시뮬레이션 기본 용어로 옳게 짝지어진 것은?<br><br>\"실세계의 대상인 시스템을 수학적·논리적으로 추상화하여 모델을 설계하는 과정을 ( 가 )이라 하며, 설계된 모델을 컴퓨터 위에서 실제로 실행하는 도구를 ( 나 )라 한다.\"",
    "choices": [
      "(가) 모델링 &nbsp;/&nbsp; (나) 시뮬레이터",
      "(가) 시뮬레이터 &nbsp;/&nbsp; (나) 모델링",
      "(가) 타당성 검토 &nbsp;/&nbsp; (나) 엔티티",
      "(가) 애니메이션 &nbsp;/&nbsp; (나) 시스템"
    ],
    "answer": 0,
    "okMsg": "모델 설계 과정 = 모델링, 실행 도구 = 시뮬레이터!",
    "explanationHtml": "실시스템을 추상화해 모델로 구성하는 과정이 <strong>모델링(Modeling)</strong>이고, 이를 컴퓨터 프로그램 등으로 구동해 실험하는 장치가 <strong>시뮬레이터(Simulator)</strong>입니다."
  },
  {
    "source": "[워크북·빈칸] 5강 보강",
    "stemHtml": "시뮬레이션 과정의 (가), (나) 빈칸에 들어갈 용어로 옳은 것은?<br><br>• ( 가 ): 시뮬레이션 모델이 표현한 내용이 정확하게 컴퓨터 프로그램으로 옮겨져 의도대로 수행되는지 확인<br>• ( 나 ): 시뮬레이션 모델의 결과와 실제 시스템 간의 관계가 일치하는지 확인",
    "choices": [
      "(가) 타당성(Validation) &nbsp;/&nbsp; (나) 검증(Verification)",
      "(가) 검증(Verification) &nbsp;/&nbsp; (나) 타당성(Validation)",
      "(가) 실험계획 &nbsp;/&nbsp; (나) 문서화",
      "(가) 자료수집 &nbsp;/&nbsp; (나) 모델변환"
    ],
    "answer": 1,
    "okMsg": "프로그램 정확 구현 = 검증(Verification), 실시스템 일치 = 타당성(Validation)!",
    "explanationHtml": "<strong>검증(Verification)</strong>은 모델을 프로그램으로 오류 없이 구현했는지 확인(디버깅)하는 단계이며, <strong>타당성(Validation)</strong>은 모델이 실제 시스템을 정확히 대변하는지 확인하는 단계입니다."
  },
  {
    "source": "[워크북·빈칸] 5강 보강",
    "stemHtml": "교재에서 제시하는 일반적인 시뮬레이션 수행 7단계 순서로 빈칸 (가) → (나)에 들어갈 올바른 흐름은?<br><br><code>문제 정의 → 모델 설계 및 자료 수집 → ( 가 ) → ( 나 ) → 실험 계획 및 실행 → 결과 분석 → 구현 및 문서화</code>",
    "choices": [
      "(가) 결과 분석 → (나) 자료 수집",
      "(가) 타당성 검토 → (나) 문제 정의",
      "(가) 모델 변환(프로그래밍) → (나) 검증 및 타당성 검토",
      "(가) 문서화 → (나) 검증 및 타당성 검토"
    ],
    "answer": 2,
    "okMsg": "모델 설계·자료 수집 후 → 모델 변환(코딩) → 검증·타당성 검토 순!",
    "explanationHtml": "모델을 설계하고 입력 자료를 수집한 뒤 컴퓨터 언어로 <strong>모델 변환</strong>을 수행하고, 이어서 <strong>검증(Verification) 및 타당성 검토(Validation)</strong>를 거쳐 실험을 실행합니다."
  },
  {
    "source": "[워크북·빈칸] 5강 보강",
    "stemHtml": "시뮬레이션 모델의 분류 기준과 대표 예시에 관한 빈칸 채우기로 <strong>옳은</strong> 것은?<br><br>\"시간의 흐름과 무관하게 특정 시점의 시스템이나 면적을 확률적으로 추정하는 몬테칼로 원주율 모델은 ( 가 ) 모델이며, 고객의 도착·출발 시점에만 상태변수가 불연속적으로 변하는 대기행렬 모델은 ( 나 ) 모델이다.\"",
    "choices": [
      "(가) 동적·연속 &nbsp;/&nbsp; (나) 정적·결정적",
      "(가) 결정적·이산 &nbsp;/&nbsp; (나) 정적·연속",
      "(가) 물리적·동적 &nbsp;/&nbsp; (나) 수리적·연속",
      "(가) 정적·확률적 &nbsp;/&nbsp; (나) 동적·이산"
    ],
    "answer": 3,
    "okMsg": "몬테칼로 π = 정적·확률적, 대기행렬 = 동적·이산!",
    "explanationHtml": "몬테칼로 원주율 추정은 시간 축이 없는 <strong>정적·확률적 모델</strong>이고, 대기행렬 시스템은 시간 진행에 따라 사건 시점마다 상태가 도약하는 <strong>동적·이산 모델</strong>입니다."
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
    "explanationHtml": "<code>totque</code>는 이후 평균 대기행렬 길이(<code>aveque</code>)와 평균 대기시간(<code>avgwt</code>)을 구하는 분자가 됩니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "시간 단위당 평균 대기 인원이므로 <code>totque</code>를 총 스텝 수 <code>tlimit / tstep</code>으로 나눕니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "고객 1인당 평균 대기시간이므로 누적 대기열(<code>totque</code>, <code>tstep=1</code>일 때 총 대기시간)을 총 고객 수 <code>totarr</code>로 나눕니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "창구가 2개가 되면 각 창구의 남은 봉사시간을 따로 관리해야 하므로 <code>tpump</code>를 <code>tpump(i)</code>로 수정합니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "<code>aveque = totque / (tlimit / tstep)</code>가 평균 대기행렬 길이를 저장합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>poissn</code> 부프로그램이 생성한 봉사시간 값이 출력 매개변수 <code>p</code>에 저장됩니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "<code>aveque = 40 / (100/1) = 0.4</code>, <code>avgwt = 40 / 20 = 2.0</code>입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "안정적 정상 상태(steady state) 조건은 <code>λ < μ</code>(교통밀도 <code>ρ = λ/μ < 1</code>)입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>arrive</code>를 0으로 초기화하지 않으면 고객이 안 온 스텝에도 이전 1이 남아 대기열이 부풀려집니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "총 반복 횟수는 <code>tlimit / tstep = 100 / 0.5 = 200</code>회로 2배 증가합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>aveque = totque/T = (totarr/T) × (totque/totarr) = λ · avgwt</code>로 리틀의 법칙과 정확히 일치합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "도착간격은 직전 고객과의 도착시간 차이이므로 <code>3-1=2</code>, <code>6-3=3</code>, <code>8-6=2</code>입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "출발시간 = <code>max(도착시간, 앞고객 출발시간) + 봉사시간</code>이므로 2번 <code>6+3=9</code>, 3번 <code>9+2=11</code>, 4번 <code>11+4=15</code>입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "앞 고객이 시각 6에 이미 떠났으므로 2번 고객은 시각 8에 즉시 봉사를 받아 <code>8 + 3 = 11</code>에 출발합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "총 대기시간 9분을 총 고객 수 4명으로 나누면 <code>2.25</code>분입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "고객이 도착해 떠날 때까지의 시간은 기다린 시간(대기시간)과 서비스 받은 시간(봉사시간)의 합입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>도착시간 > 직전 출발시간</code>일 때 창구가 쉬는 유휴시간이 발생합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "자신이 도착해 있고 동시에 앞 고객이 떠나야 봉사가 시작되므로 둘 중 큰 값(<code>max</code>)입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "시간당 30대이므로 분당 <code>prarr = 30/60 = 1/2</code>, <code>tlimit = 100</code>, <code>seed = 12345</code>입니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "<code>prarr = 15/60 = 0.25</code>, 평균 봉사시간 <code>mean = 5</code>입니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "두 창구 모두 확인해 빈 창구에 대기자를 배정한 뒤 남은 <code>queue</code>를 <code>totque = totque + queue</code>로 합산합니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "<code>ARRIVE = 1</code>인 시각이 곧 고객 도착 시각이므로 <strong>1, 2, 3, 5, 9</strong>입니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "창구가 0이 된 뒤 새로 배정된 초기값들을 순서대로 읽으면 <strong>3, 5, 5, 3, 9</strong>입니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "<code>totque = Σ QUEUE = 3</code>이며, 각 고객의 봉사 시작+봉사시간으로 1~4번 출발시간은 <strong>4, 7, 9, 10</strong>입니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "도착시각 <code>1,2,4,6,8</code>의 차이는 <code>0, 1, 2, 2, 2</code>입니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "TIME 1(4), TIME 2(5), TIME 5(4), TIME 7(3), TIME 9(6)이므로 <strong>4, 5, 4, 3, 6</strong>입니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "각 창구에서 봉사가 끝나는 시각은 <code>1+4=5</code>, <code>2+5=7</code>, <code>5+4=9</code>, <code>7+3=10</code>입니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "정규분포 난수 생성은 <code>call normal(nseed, nmean, stdev, liters)</code>로 호출합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "기본 준비 1분 + 리터당 1/8분 급유시간을 합친 <strong><code>tpump</code></strong>가 봉사시간입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>nmean</code>이 정규분포 평균, <code>stdev</code>가 표준편차, <code>liters</code>가 생성된 급유량입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>stdev</code>는 연료탱크 용량의 표준편차를 전달하는 매개변수입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>1.0 + 24 / 8.0 = 4.0</code>분입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "대기행렬 이론은 도착·봉사·창구 수·용량·모집단·대기규율로 시스템을 정의합니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[중·응용] EP.04 응용",
    "stemHtml": "고정시간 진행법 단일 창구 시뮬레이션에서 고객 도착률이 시간당 평균 <code>18명</code>이고, 시간 증분 <code>tstep = 2</code>(분)으로 설정했다. 한 스텝당 고객 도착 확률 <code>prarr</code>의 값은?",
    "choices": [
      "0.3",
      "0.9",
      "0.6",
      "0.18"
    ],
    "answer": 2,
    "okMsg": "분당 도착률 (18/60 = 0.3명/분) × tstep(2분) = 0.6입니다!",
    "explanationHtml": "시간당 18명은 분당 <code>18 / 60 = 0.3</code>명입니다. 한 스텝이 <code>tstep = 2</code>분이므로 <code>prarr = 0.3 × 2 = 0.6</code>이 됩니다."
  },
  {
    "source": "[중·응용] EP.04 응용",
    "stemHtml": "가동률 <code>ρ = 0.5</code>인 정상상태 M/M/1 대기행렬에서 시스템 내에 고객이 정확히 <code>2명</code> 있을 확률 <code>P<sub>2</sub> = (1 - ρ)ρ²</code>는?",
    "choices": [
      "0.500 (50%)",
      "0.125 (12.5%)",
      "0.250 (25%)",
      "0.0625 (6.25%)"
    ],
    "answer": 1,
    "okMsg": "(1 - 0.5) × 0.5² = 0.5 × 0.25 = 0.125 (12.5%)입니다!",
    "explanationHtml": "M/M/1 정상상태에서 시스템 내 고객 수 분포는 기하분포 <code>P<sub>n</sub> = (1 - ρ)ρ<sup>n</sup></code>을 따릅니다. <code>n = 2, ρ = 0.5</code>를 대입하면 <code>0.5 × 0.25 = 0.125</code>입니다."
  },
  {
    "source": "[상·심화] EP.04 심화",
    "stemHtml": "단일 창구 고정시간 루프(<code>tstep = 1</code>)에서 시간당 평균 <code>90명</code>이 도착하는 혼잡한 시스템을 모델링하면서 개발자가 <code>tstep = 1</code>(분)을 그대로 두고 <code>prarr = 90 / 60 = 1.5</code>로 설정했다. <code>if U < prarr</code> 문장이 실행될 때 나타나는 치명적 왜곡은?",
    "choices": [
      "시뮬레이션이 자동으로 tstep을 0.5분으로 줄여 정확히 90명을 생성한다.",
      "매 분 1.5명씩 소수점 인원이 대기열에 누적된다.",
      "조건문이 항상 거짓이 되어 고객이 단 한 명도 도착하지 않는다.",
      "난수 U ∈ [0, 1)가 항상 1.5보다 작으므로 매 분 정확히 1명씩만 도착해 실제 시간당 90명이 60명으로 잘려 왜곡된다."
    ],
    "answer": 3,
    "okMsg": "prarr ≥ 1이면 매 스텝 100% 1명만 도착해 최대 도착률이 60명/시간으로 포화(잘림)됩니다!",
    "explanationHtml": "<code>U ∈ [0, 1)</code>이므로 <code>prarr = 1.5</code>이면 조건 <code>U < 1.5</code>가 매 분 참이 되지만, <code>queue = queue + 1</code>은 최대 1명만 추가하므로 시간당 60명 이상을 표현할 수 없습니다. 이런 경우 반드시 <strong><code>tstep</code>을 충분히 작게 줄여</strong> <code>prarr ≪ 1</code>이 되게 해야 합니다."
  },
  {
    "source": "[상·심화] EP.04 심화",
    "stemHtml": "단일 창구 고정시간 알고리즘에서 루프 한 스텝의 처리 순서로 다음 두 버전이 있다.<br><small>· 버전 A: [1] 기존 tpump 차감 → [2] 새 고객 도착 → [3] tpump==0이면 대기 고객 배정<br>· 버전 B: [1] 새 고객 도착 → [2] tpump==0이면 대기 고객 배정 → [3] tpump 차감</small><br>봉사시간 <code>p = 3</code>분인 고객이 빈 창구에 도착했을 때, 두 버전에서 이 고객의 <strong>방금 배정된 스텝 종료 시점 <code>tpump</code> 값</strong> 차이는?",
    "choices": [
      "버전 A는 tpump = 0, 버전 B는 tpump = 3이 된다.",
      "버전 A와 버전 B 모두 tpump = 3으로 완전히 같다.",
      "버전 A는 tpump = 3, 버전 B는 tpump = 2로 1스텝(off-by-one) 차이가 발생한다.",
      "버전 A는 음수가 되고 버전 B는 4가 된다."
    ],
    "answer": 2,
    "okMsg": "배정 직후 같은 스텝에서 바로 차감(버전 B)하면 첫 스텝이 이미 1분 진행된 것으로 계산됩니다!",
    "explanationHtml": "버전 A는 배정 후 차감하지 않으므로 스텝 말에 <code>tpump = 3</code>이 남고, 버전 B는 배정 직후 바로 <code>tpump = tpump - 1</code>을 실행하므로 스텝 말에 <code>tpump = 2</code>가 됩니다. 코드 작성 시 <strong>현재 스텝의 시간 경과를 봉사 시작 전으로 볼지 후로 볼지</strong> 일관되게 설계해야 off-by-one 오류를 피할 수 있습니다."
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "대기행렬의 4대 성능지표 <code>L, L<sub>q</sub>, W, W<sub>q</sub></code>의 의미 연결이 <strong>올바른</strong> 것은?",
    "choices": [
      "L: 대기열 평균 고객 수, L<sub>q</sub>: 시스템 내 평균 고객 수",
      "W: 시스템 내 평균 체류시간(대기+봉사), W<sub>q</sub>: 대기열 평균 대기시간",
      "W: 평균 봉사시간, W<sub>q</sub>: 시스템 내 평균 체류시간",
      "L: 창구 평균 유휴시간, W: 총 도착 고객 수"
    ],
    "answer": 1,
    "okMsg": "아래첨자 q(queue)가 붙으면 대기열 기준(Lq, Wq), 없으면 시스템 전체 기준(L, W)입니다!",
    "explanationHtml": "<code>L</code>은 시스템 내 평균 고객 수, <code>L<sub>q</sub></code>는 대기열 평균 고객 수, <code>W</code>는 시스템 내 평균 체류시간(대기+봉사), <code>W<sub>q</sub></code>는 순수 평균 대기시간을 뜻합니다."
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "평균 봉사율이 <code>μ</code>인 대기행렬 시스템에서 시스템 내 평균 체류시간 <code>W</code>와 평균 대기시간 <code>W<sub>q</sub></code> 사이의 관계식은?",
    "choices": [
      "W = W<sub>q</sub> + 1 / μ",
      "W = W<sub>q</sub> + μ",
      "W = W<sub>q</sub> - 1 / μ",
      "W = W<sub>q</sub> × μ"
    ],
    "answer": 0,
    "okMsg": "총 체류시간(W) = 대기시간(Wq) + 평균 봉사시간(1/μ) 입니다!",
    "explanationHtml": "고객이 시스템에 머무는 시간은 줄 서서 기다린 시간과 실제로 서비스를 받은 시간의 합이므로, 항상 <code>W = W<sub>q</sub> + (1 / μ)</code>가 성립합니다."
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "정상상태 단일 창구 대기행렬(M/M/1)에서 시스템 내 평균 고객 수 <code>L</code>과 대기열 평균 고객 수 <code>L<sub>q</sub></code>의 차이 <code>L - L<sub>q</sub></code>와 항상 같은 값은?",
    "choices": [
      "도착률 λ",
      "유휴 확률 1 - ρ",
      "가동률 ρ (= λ / μ)",
      "봉사율 μ"
    ],
    "answer": 2,
    "okMsg": "L - Lq는 '창구에서 평균적으로 봉사 중인 고객 수'이며, 단일 창구에서는 곧 가동률 ρ입니다!",
    "explanationHtml": "리틀의 법칙을 <code>W = W<sub>q</sub> + 1/μ</code> 양변에 <code>λ</code>를 곱해 적용하면 <code>L = L<sub>q</sub> + λ/μ = L<sub>q</sub> + ρ</code>가 됩니다."
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "리틀의 법칙(Little's Law, <code>L = λW</code> 및 <code>L<sub>q</sub> = λW<sub>q</sub></code>)의 적용 범위에 대한 설명으로 가장 올바른 것은?",
    "choices": [
      "도착이 포아송, 봉사가 지수분포인 M/M/1 시스템에서만 성립한다.",
      "선입선출(FIFO) 규율에서만 성립하고 후입선출(LIFO)에서는 깨진다.",
      "창구가 1개인 경우에만 성립하고 다중 창구(M/M/c)에서는 성립하지 않는다.",
      "도착·봉사 확률분포의 형태나 서비스 규율과 무관하게 안정된 대기행렬 시스템 전반에서 성립한다."
    ],
    "answer": 3,
    "okMsg": "리틀의 법칙은 분포·규율·창구 수에 무관하게 안정된 시스템 전반에서 성립하는 보편 법칙입니다!",
    "explanationHtml": "리틀의 법칙 <code>L = λW</code>는 도착/봉사 분포나 대기행렬 규율(FIFO, LIFO, 우선순위 등), 창구 수에 관계없이 시스템이 안정 상태(정상상태)에 있으면 매우 광범위하게 성립합니다."
  },
  {
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "M/M/1 대기행렬에서 도착률이 서서히 증가해 가동률 <code>ρ</code>가 1에 가까워질 때, 평균 대기시간 <code>W<sub>q</sub> = ρ / [μ(1 - ρ)]</code>의 거동으로 옳은 것은?",
    "choices": [
      "가동률에 비례해 완만하게 직선으로 증가한다.",
      "분모 (1 - ρ)가 0에 가까워지면서 비선형적으로 급격히 폭증(발산)한다.",
      "ρ = 0.8 이후에는 일정한 상수값에 수렴한다.",
      "가동률이 높을수록 효율이 좋아져 대기시간이 0에 가까워진다."
    ],
    "answer": 1,
    "okMsg": "가동률이 1에 근접하면 대기시간이 폭증하는 '비선형 병목(평균의 함정)'이 발생합니다!",
    "explanationHtml": "<code>W<sub>q</sub></code>의 분모에 <code>(1 - ρ)</code>가 있으므로 <code>ρ → 1<sup>-</sup></code>일 때 대기시간과 대기열 길이가 급격히 치솟습니다. 따라서 창구 가동률을 95~99%로 꽉 채워 운영하면 극심한 혼잡을 피할 수 없습니다."
  },
  {
    "source": "[중·응용] EP.05 응용",
    "stemHtml": "도착률 <code>λ = 4</code>명/시간, 봉사율 <code>μ = 5</code>명/시간인 M/M/1 대기행렬의 시스템 내 평균 고객 수 <code>L</code>과 평균 체류시간 <code>W</code>는?",
    "choices": [
      "L = 3.2명, W = 48분",
      "L = 5.0명, W = 75분",
      "L = 4.0명, W = 60분(1시간)",
      "L = 0.8명, W = 12분"
    ],
    "answer": 2,
    "okMsg": "ρ = 0.8이므로 L = 0.8 / 0.2 = 4명, W = 1 / (5 - 4) = 1시간(60분)입니다!",
    "explanationHtml": "<code>ρ = 4/5 = 0.8</code>입니다. M/M/1 공식에 따라 <code>L = ρ / (1 - ρ) = 0.8 / 0.2 = 4</code>명, <code>W = 1 / (μ - λ) = 1 / (5 - 4) = 1</code>시간(60분)입니다. (리틀의 법칙 검산: <code>L = λW = 4 × 1 = 4</code>)"
  },
  {
    "source": "[중·응용] EP.05 응용",
    "stemHtml": "도착률 <code>λ = 3</code>명/시간, 봉사율 <code>μ = 6</code>명/시간인 M/M/1 시스템의 평균 대기열 길이 <code>L<sub>q</sub></code>와 평균 대기시간 <code>W<sub>q</sub></code>는?",
    "choices": [
      "L<sub>q</sub> = 0.25명, W<sub>q</sub> = 5분",
      "L<sub>q</sub> = 1.0명, W<sub>q</sub> = 20분",
      "L<sub>q</sub> = 0.5명, W<sub>q</sub> = 20분",
      "L<sub>q</sub> = 0.5명, W<sub>q</sub> = 10분"
    ],
    "answer": 3,
    "okMsg": "ρ = 0.5 → Lq = 0.25 / 0.5 = 0.5명, Wq = 0.5 / 3시간 = 10분입니다!",
    "explanationHtml": "<code>ρ = 3/6 = 0.5</code>이므로 <code>L<sub>q</sub> = ρ² / (1 - ρ) = 0.25 / 0.5 = 0.5</code>명입니다. 리틀의 법칙으로 <code>W<sub>q</sub> = L<sub>q</sub> / λ = 0.5 / 3 = 1/6</code>시간 = <strong>10분</strong>입니다."
  },
  {
    "source": "[중·응용] EP.05 응용",
    "stemHtml": "어떤 안정된 대기행렬 시스템을 장시간 관측한 결과, 평균 대기열 길이 <code>L<sub>q</sub> = 2.4</code>명, 고객 1인당 평균 대기시간 <code>W<sub>q</sub> = 12</code>분이었다. 리틀의 법칙을 이용해 추정한 시간당 평균 도착률 <code>λ</code>는?",
    "choices": [
      "12명/시간",
      "10명/시간",
      "6명/시간",
      "20명/시간"
    ],
    "answer": 0,
    "okMsg": "12분 = 0.2시간이므로 λ = Lq / Wq = 2.4 / 0.2 = 12명/시간입니다!",
    "explanationHtml": "단위를 시간으로 통일하면 <code>W<sub>q</sub> = 12 / 60 = 0.2</code>시간입니다. 리틀의 법칙 <code>L<sub>q</sub> = λW<sub>q</sub></code>에서 <code>λ = 2.4 / 0.2 = 12</code>명/시간을 구할 수 있습니다."
  },
  {
    "source": "[상·심화] EP.05 심화",
    "stemHtml": "봉사율 <code>μ</code>가 고정된 M/M/1 시스템에서 도착률이 늘어 가동률 <code>ρ</code>가 <code>0.5</code>에서 <code>0.9</code>로 증가(1.8배)했다. 이때 평균 대기열 길이 <code>L<sub>q</sub> = ρ² / (1 - ρ)</code>는 몇 배로 폭증하는가?",
    "choices": [
      "1.8배",
      "16.2배",
      "9.0배",
      "3.24배"
    ],
    "answer": 1,
    "okMsg": "ρ=0.5일 때 Lq=0.5명, ρ=0.9일 때 Lq=8.1명으로 무려 16.2배 폭증합니다!",
    "explanationHtml": "<code>ρ = 0.5</code>일 때 <code>L<sub>q</sub> = 0.25 / 0.5 = 0.5</code>명이고, <code>ρ = 0.9</code>일 때 <code>L<sub>q</sub> = 0.81 / 0.1 = 8.1</code>명입니다. 비율은 <code>8.1 / 0.5 = 16.2</code>배로, 수요가 1.8배 늘었을 뿐인데 대기줄은 16배 이상 길어집니다."
  },
  {
    "source": "[상·심화] EP.05 심화",
    "stemHtml": "빈 시스템(초기 고객 0명, 유휴 상태)에서 출발하는 단일 창구 시뮬레이션을 매우 짧은 시간(<code>tlimit</code> 작음)만 실행해 정상상태 평균 대기열 <code>aveque</code>를 추정할 때 나타나는 대표적 편향과 해결책은?",
    "choices": [
      "초기 상태는 짧은 실행에서도 평균에 전혀 영향을 주지 않는다.",
      "초기 빈 상태의 영향으로 정상상태보다 항상 과대추정되므로, 실행 시간을 최대한 줄여야 한다.",
      "초기 빈 상태의 영향(과도상태 편향)으로 정상상태보다 과소추정되므로, 워밍업(Warm-up) 구간을 제거하거나 실행 시간을 충분히 늘려야 한다.",
      "시드를 0으로 바꾸면 과도상태가 즉시 사라진다."
    ],
    "answer": 2,
    "okMsg": "빈 시스템에서 시작하면 초반의 낮은 혼잡도가 평균을 끌어내리므로 워밍업 구간 제거가 필요합니다!",
    "explanationHtml": "빈 상태로 시작하면 정상상태 혼잡 수준에 도달하기 전까지의 <strong>초기 과도구간(Transient / Warm-up Period)</strong> 동안 대기열이 인위적으로 짧게 기록되어 정상상태 지표가 <strong>과소추정</strong>됩니다. 이를 줄이려면 초기 워밍업 구간 데이터를 버리거나 충분히 길게 실행해야 합니다."
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "단일 창구(FIFO) 대기행렬 사건표에서 <code>i</code>번째 고객(<code>i ≥ 2</code>)의 대기시간 <code>W<sub>q,i</sub></code>를 직전 고객의 출발시각 <code>D<sub>i-1</sub></code>과 자신의 도착시각 <code>A<sub>i</sub></code>로 나타낸 공식은?",
    "choices": [
      "D<sub>i-1</sub> + A<sub>i</sub>",
      "max(0, A<sub>i</sub> - D<sub>i-1</sub>)",
      "max(0, D<sub>i-1</sub> - A<sub>i</sub>)",
      "min(0, D<sub>i-1</sub> - A<sub>i</sub>)"
    ],
    "answer": 2,
    "okMsg": "이전 고객이 아직 안 끝났으면(D_{i-1} > A_i) 그 차이만큼 기다리고, 이미 끝났으면 0입니다!",
    "explanationHtml": "<code>i</code>번 고객이 도착했을 때 <code>i-1</code>번 고객의 출발시각 <code>D<sub>i-1</sub></code>이 더 뒤라면 <code>D<sub>i-1</sub> - A<sub>i</sub></code>만큼 대기해야 하고, 이미 떠났다면 대기시간은 0이므로 <code>max(0, D<sub>i-1</sub> - A<sub>i</sub>)</code>입니다."
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "단일 창구 사건표에서 <code>i</code>번 고객 도착 직전에 발생하는 <strong>창구 유휴시간(Idle Time)</strong>과 전체 시뮬레이션 기간 <code>T</code> 동안의 <strong>창구 가동률</strong> 계산식으로 올바른 것은?",
    "choices": [
      "유휴시간 = D<sub>i</sub> - A<sub>i</sub>, 가동률 = (총 도착 고객 수) / T",
      "유휴시간 = max(0, D<sub>i-1</sub> - A<sub>i</sub>), 가동률 = (총 대기시간) / T",
      "유휴시간 = A<sub>i</sub> - A<sub>i-1</sub>, 가동률 = (총 유휴시간) / T",
      "유휴시간 = max(0, A<sub>i</sub> - D<sub>i-1</sub>), 가동률 = (총 봉사시간) / T"
    ],
    "answer": 3,
    "okMsg": "이전 출발 후 다음 도착까지의 빈 틈이 유휴시간이고, 총 시간 중 실제 봉사한 비율이 가동률입니다!",
    "explanationHtml": "<code>i-1</code>번 고객이 떠난 뒤(<code>D<sub>i-1</sub></code>) <code>i</code>번 고객이 올 때까지(<code>A<sub>i</sub></code>) 창구가 쉬게 되므로 유휴시간은 <code>max(0, A<sub>i</sub> - D<sub>i-1</sub>)</code>이며, 창구 가동률은 <code>(∑봉사시간) / T = 1 - (∑유휴시간) / T</code>입니다."
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "단일 창구 사건표에서 이전 고객의 <strong>출발시각</strong>과 다음 고객의 <strong>도착시각</strong>이 정확히 일치하는 동시사건(예: 시각 6)이 발생했을 때, 일반적으로 <strong>출발 사건을 먼저 처리</strong>하는 주된 이유는?",
    "choices": [
      "창구를 먼저 비워야 새로 도착한 고객이 불필요한 대기나 정원 초과 거절 없이 즉시 서비스를 받을 수 있기 때문",
      "도착 사건을 먼저 처리하면 시뮬레이션 시계가 거꾸로 흐르기 때문",
      "출발 사건이 항상 도착 사건보다 코드 길이가 짧기 때문",
      "동시사건에서는 출발 고객의 봉사시간을 0으로 만들어야 하기 때문"
    ],
    "answer": 0,
    "okMsg": "선출발-후도착으로 처리해야 창구가 즉시 비워져 새 고객의 자연스러운 입장과 통계 일관성이 보장됩니다!",
    "explanationHtml": "동시 시각에 출발을 먼저 처리하면 창구가 유휴 상태가 된 뒤 새 고객이 도착하므로 대기열에 불필요하게 거치거나 유한 용량 시스템에서 억울하게 거절(차단)되는 모순을 방지할 수 있습니다."
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "시각 <code>0</code>부터 <code>T</code>까지 모든 고객이 서비스를 마치고 시스템이 비워졌을 때, 대기열 길이 곡선 아래 면적 <code>∫<sub>0</sub><sup>T</sup> Q(t)dt</code>와 모든 고객의 대기시간 총합 <code>∑W<sub>q,i</sub></code>의 관계는?",
    "choices": [
      "면적이 항상 고객 대기시간 총합의 2배이다.",
      "두 값은 항상 정확히 같다.",
      "면적이 항상 총 봉사시간과 같다.",
      "두 값 사이에는 아무런 수학적 관계가 없다."
    ],
    "answer": 1,
    "okMsg": "세로(시간별 대기 인원)로 더하나 가로(고객별 대기시간)로 더하나 같은 직사각형 면적의 합입니다!",
    "explanationHtml": "각 고객 <code>i</code>가 대기열에 머문 시간 구간만큼 <code>Q(t)</code>를 1씩 높이므로, 전체 면적 <code>∫<sub>0</sub><sup>T</sup> Q(t)dt</code>는 고객별 대기시간 합 <code>∑W<sub>q,i</sub></code>와 정확히 일치합니다."
  },
  {
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "봉사시간이 모두 양수(<code>S<sub>i</sub> > 0</code>)인 선입선출(FIFO) 단일 창구에서 <code>i</code>번 고객의 출발시각 <code>D<sub>i</sub></code>와 <code>i+1</code>번 고객의 출발시각 <code>D<sub>i+1</sub></code> 사이의 관계로 항상 참인 것은?",
    "choices": [
      "도착간격에 따라 D<sub>i+1</sub>이 D<sub>i</sub>보다 작을 수도 있다.",
      "D<sub>i+1</sub> < D<sub>i</sub> (앞지르기가 자주 발생한다)",
      "D<sub>i+1</sub> = D<sub>i</sub> (항상 동시에 출발한다)",
      "D<sub>i+1</sub> > D<sub>i</sub> (항상 엄격히 증가한다)"
    ],
    "answer": 3,
    "okMsg": "단일 창구 FIFO에서는 앞 고객이 끝난 뒤에야 다음 고객이 시작하므로 출발시각은 절대 역전되지 않습니다!",
    "explanationHtml": "<code>D<sub>i+1</sub> = max(A<sub>i+1</sub>, D<sub>i</sub>) + S<sub>i+1</sub> ≥ D<sub>i</sub> + S<sub>i+1</sub> > D<sub>i</sub></code>이므로 단일 창구 FIFO에서는 추월이 불가능합니다."
  },
  {
    "source": "[중·응용] EP.06 응용",
    "stemHtml": "단일 창구에서 고객 1~4의 도착시각이 <code>[0, 3, 5, 10]</code>, 봉사시간이 <code>[4, 3, 2, 3]</code>일 때, 4명의 <strong>총 대기시간</strong>, <strong>총 창구 유휴시간</strong>, <strong>4번 고객 출발시각</strong>을 순서대로 구하면?",
    "choices": [
      "총 대기시간 3, 총 유휴시간 1, 4번 출발시각 13",
      "총 대기시간 2, 총 유휴시간 1, 4번 출발시각 13",
      "총 대기시간 3, 총 유휴시간 0, 4번 출발시각 12",
      "총 대기시간 4, 총 유휴시간 2, 4번 출발시각 14"
    ],
    "answer": 0,
    "okMsg": "C1(0~4), C2(4~7, 대기1), C3(7~9, 대기2), C4(10~13, 유휴1) → 총 대기 3, 유휴 1, 출발 13!",
    "explanationHtml": "· 1번: 도착 0, 시작 0, 출발 4 (대기 0, 유휴 0)<br>· 2번: 도착 3, 시작 4, 출발 7 (대기 1, 유휴 0)<br>· 3번: 도착 5, 시작 7, 출발 9 (대기 2, 유휴 0)<br>· 4번: 도착 10, 시작 10, 출발 13 (대기 0, 유휴 1)<br>따라서 총 대기시간 3, 총 유휴시간 1, 4번 출발시각 13입니다."
  },
  {
    "source": "[중·응용] EP.06 응용",
    "stemHtml": "단일 창구에서 고객 1~3의 도착시각이 <code>[0, 6, 9]</code>, 봉사시간이 <code>[3, 5, 4]</code>일 때, 시각 <code>0</code>부터 3번 고객의 출발시각까지의 <strong>창구 가동률</strong>은?",
    "choices": [
      "60%",
      "80%",
      "75%",
      "100%"
    ],
    "answer": 1,
    "okMsg": "총 봉사시간 12분 / 최종 출발시각 15분 = 80%입니다!",
    "explanationHtml": "1번(0~3), 2번(6~11, 유휴 3분), 3번(11~15, 대기 2분)입니다. 전체 관찰 시간은 <code>15분</code>, 총 봉사시간은 <code>3 + 5 + 4 = 12분</code>이므로 창구 가동률은 <code>12 / 15 = 0.80 (80%)</code>입니다."
  },
  {
    "source": "[중·응용] EP.06 응용",
    "stemHtml": "단일 창구에서 고객 1~4의 도착시각이 <code>[1, 2, 3, 7]</code>, 봉사시간이 <code>[4, 2, 3, 2]</code>일 때, <strong>시각 <code>t = 4</code></strong> 순간의 대기열 길이 <code>Q(4)</code>와 시스템 내 총 고객 수 <code>N(4)</code>는?",
    "choices": [
      "Q(4) = 1, N(4) = 2",
      "Q(4) = 3, N(4) = 3",
      "Q(4) = 2, N(4) = 3",
      "Q(4) = 3, N(4) = 4"
    ],
    "answer": 2,
    "okMsg": "시각 4에는 1번이 봉사 중(1~5)이고 2번·3번이 대기 중이므로 Q(4)=2, N(4)=3입니다!",
    "explanationHtml": "1번 고객은 시각 1~5에 봉사 중이며, 2번(도착 2)과 3번(도착 3)은 이미 도착해 줄을 서 있고, 4번(도착 7)은 아직 도착 전입니다. 따라서 시각 4에 대기열 <code>Q(4) = 2</code>명, 시스템 전체 <code>N(4) = 3</code>명입니다."
  },
  {
    "source": "[상·심화] EP.06 심화",
    "stemHtml": "대기 공간이 전혀 없는(시스템 최대 용량 <code>K = 1</code>) 단일 창구에서, 시각 <code>6</code>에 1번 고객의 출발과 2번 고객의 도착이 <strong>동시에</strong> 발생했다. 동시사건 처리 순서에 따른 결과 차이로 올바른 것은?",
    "choices": [
      "'출발 먼저'와 '도착 먼저' 어느 순서로 처리해도 2번 고객은 항상 서비스를 받는다.",
      "'출발 먼저' 처리하면 2번 고객이 즉시 서비스를 받지만, '도착 먼저' 처리하면 창구가 찬 것으로 판단되어 2번 고객이 거절(손실)된다.",
      "'도착 먼저' 처리해야 2번 고객이 서비스를 받고, '출발 먼저' 처리하면 거절된다.",
      "두 고객 모두 시스템에서 강제 퇴장된다."
    ],
    "answer": 1,
    "okMsg": "유한 용량 시스템에서는 동시사건 타이브레이킹(선출발 vs 선도착)이 고객 손실 여부를 갈라놓습니다!",
    "explanationHtml": "<code>K = 1</code> 시스템에서는 창구가 사용 중일 때 도착한 고객이 즉시 거절(Blocked)됩니다. 시각 6에 <strong>출발을 먼저</strong> 처리하면 창구가 비어 2번 고객이 입장하지만, <strong>도착을 먼저</strong> 처리하면 아직 1번이 점유 중이라 2번이 손실 처리됩니다."
  },
  {
    "source": "[상·심화] EP.06 심화",
    "stemHtml": "단일 창구(FIFO) 사건표의 일부가 지워져 고객 1~3의 <strong>출발시각 <code>[5, 9, 14]</code></strong>, <strong>대기시간 <code>[0, 2, 0]</code></strong>, <strong>봉사시간 <code>[5, 4, 3]</code></strong>만 남아 있다. 이로부터 역추론한 <strong>2번·3번 고객의 도착시각</strong>과 <strong>3번 고객 직전 창구 유휴시간</strong>은?",
    "choices": [
      "2번 도착 2, 3번 도착 11, 유휴시간 3",
      "2번 도착 5, 3번 도착 9, 유휴시간 0",
      "2번 도착 3, 3번 도착 9, 유휴시간 2",
      "2번 도착 3, 3번 도착 11, 유휴시간 2"
    ],
    "answer": 3,
    "okMsg": "봉사시작 = 출발 - 봉사시간 → 도착 = 봉사시작 - 대기시간으로 완벽히 역추론됩니다!",
    "explanationHtml": "· 2번: 시작 <code>9 - 4 = 5</code>, 대기 2이므로 도착 <code>5 - 2 = 3</code>.<br>· 3번: 시작 <code>14 - 3 = 11</code>, 대기 0이므로 도착 <code>11 - 0 = 11</code>.<br>· 3번 직전 유휴시간: 3번 시작(11) - 2번 출발(9) = <strong>2</strong>입니다."
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "동질한 <code>c</code>개의 창구를 가진 다중 창구 대기행렬(M/M/c)에서 도착률이 <code>λ</code>, 창구 1개당 봉사율이 <code>μ</code>일 때, 시스템이 정상상태에 도달하기 위한 안정 조건은?",
    "choices": [
      "λ < cμ (즉, ρ = λ / (cμ) < 1)",
      "λ < μ (창구 수와 무관)",
      "λ > cμ",
      "λ = cμ"
    ],
    "answer": 0,
    "okMsg": "전체 처리 용량 cμ가 도착률 λ보다 커야 다중 창구 시스템이 안정됩니다!",
    "explanationHtml": "<code>c</code>개의 창구가 동시에 작동할 때 시스템의 최대 처리율은 <code>cμ</code>이므로, 전체 가동률 <code>ρ = λ / (cμ) < 1</code>이 정상상태 존재의 필요충분조건입니다.",
    "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "총 도착률과 창구 성능이 동일할 때, <strong>단일 통합 대기열(M/M/c)</strong>이 <strong>창구별 분리 대기열(c개의 독립 M/M/1)</strong>보다 일반적으로 우수한 이유로 가장 적절한 것은?",
    "choices": [
      "통합 대기열에서는 각 창구의 봉사시간이 절반으로 단축되기 때문",
      "한 창구가 유휴 상태인데 다른 창구 줄에 고객이 기다리는 비효율을 원천 차단해 평균 대기시간과 분산을 줄이기 때문",
      "분리 대기열은 고객의 총 도착률을 강제로 증가시키기 때문",
      "통합 대기열은 창구 수를 늘리지 않고도 최대 처리 용량 cμ를 2배로 늘리기 때문"
    ],
    "answer": 1,
    "okMsg": "통합 대기열(은행·공항 방식)은 '옆 줄은 비었는데 내 줄만 막히는' 현상을 없애 대기시간을 줄입니다!",
    "explanationHtml": "분리 대기열에서는 특정 줄에 긴 봉사시간 고객이 걸리면 다른 창구가 놀고 있어도 이동하지 못해 유휴 손실이 발생합니다. 통합 대기열은 이를 방지해 평균 대기시간과 대기시간의 편차(공정성)를 모두 개선합니다."
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "2개 창구(<code>tpump[1], tpump[2]</code>)가 모두 비어 있는 상태에서 고객 1명이 도착해 <code>queue = 1</code>이 되었을 때, 올바른 창구 배정 로직의 결과는?",
    "choices": [
      "두 창구 모두에 고객을 배정하고 queue를 0으로 만든다.",
      "2번 창구에만 배정하고 queue는 1로 유지한다.",
      "두 창구가 모두 비어 있으면 배정을 보류하고 다음 스텝까지 기다린다.",
      "먼저 검사한 1번 창구에만 고객을 배정하고 즉시 queue를 1 감소(queue = 0)시켜 2번 창구에는 중복 배정되지 않게 한다."
    ],
    "answer": 3,
    "okMsg": "한 창구에 배정하는 순간 queue를 차감해야 남은 창구 루프에서 중복 배정이 막힙니다!",
    "explanationHtml": "창구 루프 <code>for i = 1..2</code>에서 <code>if tpump[i] == 0 and queue > 0</code>을 만족하면 <code>queue = queue - 1</code>을 즉시 수행하므로, 1번 창구 배정 직후 <code>queue == 0</code>이 되어 2번 창구는 배정 조건을 통과하지 못합니다."
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "단일 창구 고정시간 시뮬레이션 알고리즘을 <code>c</code>개 복수 창구로 확장할 때 반드시 필요한 구조적 변경으로 가장 알맞은 것은?",
    "choices": [
      "누적 대기열 변수 totque를 삭제한다.",
      "난수 시드 변수를 제거하고 상수 0.5로 대체한다.",
      "남은 봉사시간 변수 tpump를 크기 c인 배열 tpump[1..c]로 확장하고 창구별 처리 루프를 도입한다.",
      "시간 증분 tstep을 창구 수 c로 나누어 고정한다."
    ],
    "answer": 2,
    "okMsg": "각 창구의 남은 서비스 시간을 독립적으로 추적하기 위해 tpump를 배열화하고 내부 루프를 둡니다!",
    "explanationHtml": "복수 창구에서는 각 서버가 서로 다른 고객을 동시에 서비스하므로 창구별 남은 봉사시간을 <strong>배열 <code>tpump[i]</code></strong>로 관리하고, 매 시간 스텝마다 모든 창구 <code>i = 1..c</code>를 순회하며 차감 및 신규 배정을 수행합니다."
  },
  {
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "2개 창구 시뮬레이션에서 두 창구가 모두 유휴 상태일 때 항상 <strong>1번 창구를 우선 배정</strong>하는 규칙을 사용했다. 장시간 실행 후 두 창구의 개별 가동률 <code>ρ<sub>1</sub></code>과 <code>ρ<sub>2</sub></code>의 관계로 옳은 것은?",
    "choices": [
      "ρ<sub>1</sub> > ρ<sub>2</sub> (1번 창구가 2번 창구보다 더 많이 가동된다)",
      "ρ<sub>1</sub> < ρ<sub>2</sub> (2번 창구가 1번 창구보다 더 많이 가동된다)",
      "항상 ρ<sub>1</sub> = ρ<sub>2</sub> = 1 이 된다.",
      "2번 창구는 영원히 한 번도 가동되지 않는다."
    ],
    "answer": 0,
    "okMsg": "두 창구 모두 비어 있을 때마다 1번이 우선 선택되므로 1번 창구의 가동률이 더 높게 나타납니다!",
    "explanationHtml": "1번 창구가 비어 있을 때마다 새 고객이 1번으로 우선 배정되고, 2번 창구는 1번이 사용 중일 때만 배정되므로 자연스럽게 <code>ρ<sub>1</sub> > ρ<sub>2</sub></code>가 됩니다. (전체 평균은 <code>(ρ<sub>1</sub> + ρ<sub>2</sub>)/2 = λ/(2μ)</code>)"
  },
  {
    "source": "[중·응용] EP.07 응용",
    "stemHtml": "고객이 시간당 평균 <code>25명</code> 도착하고, 창구 1개당 평균 봉사시간이 <code>6분</code>(<code>μ = 10</code>명/시간)인 M/M/c 시스템이 정상상태를 유지하기 위한 <strong>최소 창구 수 <code>c</code></strong>와 그때의 <strong>전체 가동률 <code>ρ</code></strong>는?",
    "choices": [
      "c = 2, ρ = 1.25",
      "c = 3, ρ = 5/6 (약 83.3%)",
      "c = 4, ρ = 5/8 (62.5%)",
      "c = 3, ρ = 3/4 (75.0%)"
    ],
    "answer": 1,
    "okMsg": "25 / 10 = 2.5이므로 최소 3개 창구가 필요하며, 그때 가동률은 25 / 30 = 5/6 (약 83.3%)입니다!",
    "explanationHtml": "안정 조건 <code>λ / (cμ) < 1</code>에서 <code>c > λ / μ = 25 / 10 = 2.5</code>이므로 최소 정수 창구 수는 <code>c = 3</code>입니다. 이때 가동률은 <code>ρ = 25 / (3 × 10) = 5/6 ≈ 83.3%</code>입니다."
  },
  {
    "source": "[중·응용] EP.07 응용",
    "stemHtml": "2개 창구(모두 유휴 시 1번 창구 우선 배정)에 고객 1~4가 시각 <code>[0, 1, 2, 4]</code>에 도착하고 봉사시간이 <code>[5, 3, 4, 2]</code>이다. 4명의 <strong>총 대기시간</strong>과 <strong>4번 고객의 출발시각</strong>은?",
    "choices": [
      "총 대기시간 4, 4번 출발시각 8",
      "총 대기시간 2, 4번 출발시각 6",
      "총 대기시간 3, 4번 출발시각 7",
      "총 대기시간 1, 4번 출발시각 7"
    ],
    "answer": 2,
    "okMsg": "C1(S1:0~5), C2(S2:1~4), C3(S2:4~8, 대기2), C4(S1:5~7, 대기1) → 총 대기 3, 4번 출발 7!",
    "explanationHtml": "· 1번(도착 0): 창구1 <code>0~5</code> (대기 0)<br>· 2번(도착 1): 창구2 <code>1~4</code> (대기 0)<br>· 3번(도착 2): 창구2가 시각 4에 먼저 비므로 창구2 <code>4~8</code> (대기 2)<br>· 4번(도착 4): 창구1이 시각 5에 비므로 창구1 <code>5~7</code> (대기 1)<br>총 대기시간은 <code>2 + 1 = 3</code>, 4번 고객 출발시각은 <strong>7</strong>입니다.",
    "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "[중·응용] EP.07 응용",
    "stemHtml": "2개 창구 시스템에 고객 1~3이 시각 <code>[0, 2, 3]</code>에 도착하고 봉사시간이 <code>[6, 2, 4]</code>이다(유휴 시 1번 우선). 시각 <code>0</code>부터 모든 고객이 떠난 최종 출발시각(<code>t = 8</code>)까지 <strong>두 창구의 유휴시간 총합</strong>은?",
    "choices": [
      "2분",
      "8분",
      "6분",
      "4분"
    ],
    "answer": 3,
    "okMsg": "창구1 유휴(6~8: 2분) + 창구2 유휴(0~2: 2분) = 총 4분입니다!",
    "explanationHtml": "· 창구1: 1번 고객(0~6) 후 6~8 유휴(<strong>2분</strong>)<br>· 창구2: 0~2 유휴(<strong>2분</strong>) 후 2번 고객(2~4), 3번 고객(4~8)<br>검산: 총 창구 가용시간 <code>2 × 8 = 16분</code> - 총 봉사시간 <code>(6+2+4=12분)</code> = <strong>4분</strong>!"
  },
  {
    "source": "[상·심화] EP.07 심화",
    "stemHtml": "2창구 시뮬레이션 루프 <code>for i in [1, 2]: if tpump[i] == 0 and queue > 0: tpump[i] = svc()</code>에서 개발자가 실수로 <code>queue = queue - 1</code> 문장을 <strong>루프 내부가 아니라 루프 바깥(뒤)에</strong> 한 번만 작성했다. 두 창구가 모두 비어 있고 <code>queue == 1</code>일 때 발생하는 버그는?",
    "choices": [
      "1번 창구에만 정상 배정되고 2번 창구는 건너뛴다.",
      "아무 창구에도 고객이 배정되지 않고 queue가 음수가 된다.",
      "단 1명의 고객이 1번 창구와 2번 창구 양쪽에 동시에 중복 배정된다.",
      "무한 루프에 빠져 프로그램이 멈춘다."
    ],
    "answer": 2,
    "okMsg": "i=1에서 queue가 줄지 않은 채 i=2로 넘어가므로 같은 1명이 두 창구에 동시에 복제 배정됩니다!",
    "explanationHtml": "<code>i = 1</code>에서 <code>tpump[1]</code>에 배정했지만 <code>queue</code>가 여전히 <code>1</code>이므로, 이어지는 <code>i = 2</code> 검사에서도 <code>tpump[2] == 0 and queue > 0</code>이 참이 되어 <strong>유령 고객(중복 배정)</strong>이 발생합니다."
  },
  {
    "source": "[상·심화] EP.07 심화",
    "stemHtml": "총 처리 용량이 동일한 두 시스템을 비교한다.<br><small>· 시스템 A: 2배 빠른 단일 창구 (M/M/1, 봉사율 2μ)<br>· 시스템 B: 일반 속도 2개 창구 (M/M/2, 각 봉사율 μ)</small><br>같은 도착률 <code>λ</code>(단, <code>ρ = λ/(2μ) < 1</code>)에 대해 정상상태 <strong>평균 대기시간 <code>W<sub>q</sub></code></strong>와 <strong>평균 체류시간 <code>W</code></strong>를 비교한 결과로 옳은 것은?",
    "choices": [
      "W<sub>q</sub>는 시스템 B(2창구)가 더 짧지만, 총 체류시간 W는 시스템 A(빠른 1창구)가 항상 더 짧다.",
      "W<sub>q</sub>와 W 모두 시스템 B(2창구)가 항상 더 짧다.",
      "W<sub>q</sub>와 W 모두 시스템 A(빠른 1창구)가 항상 더 짧다.",
      "총 처리 용량이 2μ로 같으므로 W<sub>q</sub>와 W 모두 두 시스템이 완전히 같다."
    ],
    "answer": 0,
    "okMsg": "2창구는 대기열 진입 확률이 낮아 Wq가 짧지만, 1창구는 봉사시간 자체가 절반(1/2μ)이라 총 체류시간 W가 항상 유리합니다!",
    "explanationHtml": "예를 들어 <code>μ = 1, ρ = 0.5</code>(<code>λ = 1</code>)일 때,<br>· 빠른 1창구(A): <code>W<sub>q</sub> = 0.5</code>, 봉사시간 <code>0.5</code> → <code>W = 1.0</code><br>· 일반 2창구(B): <code>W<sub>q</sub> = ρ² / [μ(1 - ρ²)] = 1/3 ≈ 0.333</code>, 봉사시간 <code>1.0</code> → <code>W = 4/3 ≈ 1.333</code>.<br>따라서 대기시간 <code>W<sub>q</sub></code>는 2창구가 짧지만, 총 체류시간 <code>W</code>는 항상 <strong>빠른 1창구</strong>가 더 짧습니다."
  },
  {
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "정규분포 <code>N(μ, σ²)</code>을 따르는 확률변수에서 값이 평균을 중심으로 <code>μ ± 1σ</code>, <code>μ ± 2σ</code>, <code>μ ± 3σ</code> 구간 안에 들어갈 대략적 확률(경험적 규칙)은?",
    "choices": [
      "약 50%, 75%, 90%",
      "약 70%, 90%, 99%",
      "약 60%, 80%, 95%",
      "약 68%, 95%, 99.7%"
    ],
    "answer": 3,
    "okMsg": "정규분포의 대표적 경험적 규칙은 68% – 95% – 99.7%입니다!",
    "explanationHtml": "정규분포에서는 <code>±1σ</code>에 약 68.3%, <code>±2σ</code>에 약 95.4%, <code>±3σ</code>에 약 99.7%의 데이터가 분포합니다."
  },
  {
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "독립적인 12개의 표준 균등난수 <code>U<sub>1</sub>, ..., U<sub>12</sub> ~ U[0, 1)</code>을 이용해 <code>Z = (∑<sub>i=1</sub><sup>12</sup> U<sub>i</sub>) - 6</code>으로 표준정규난수를 근사 생성할 때, 이 공식의 이론적 배경은?",
    "choices": [
      "역변환법: 정규분포의 누적분포함수가 12차 다항식이기 때문이다.",
      "리틀의 법칙: 12개의 대기열을 합치면 정규분포가 된다.",
      "중심극한정리(Central Limit Theorem): U<sub>i</sub> 하나의 평균이 0.5, 분산이 1/12이므로 12개의 합은 평균 6, 분산 1인 정규분포에 근사한다.",
      "오일러 방법: 미분방정식을 12스텝 적분하면 표준정규분포가 나온다."
    ],
    "answer": 2,
    "okMsg": "U[0,1)의 분산이 1/12이라 정확히 12개를 더하면 분산이 12×(1/12)=1이 되는 절묘한 중심극한정리 응용입니다!",
    "explanationHtml": "<code>U<sub>i</sub> ~ U[0, 1)</code>의 평균은 <code>1/2</code>, 분산은 <code>1/12</code>입니다. 12개를 더하면 평균 <code>6</code>, 분산 <code>1</code>이 되므로 6을 빼면 중심극한정리에 의해 <code>N(0, 1)</code>에 매우 잘 근사합니다."
  },
  {
    "source": "[워크북·빈칸] 10강 보강",
    "stemHtml": "시뮬레이션 전용언어에 대한 다음 설명의 빈칸 (가), (나)에 알맞은 것은?<br><br>\"( 가 )는 트랜잭션(Transaction)이 <code>GENERATE</code>·<code>SEIZE</code>·<code>ADVANCE</code>·<code>RELEASE</code> 블록을 통과하는 프로세스 지향 언어이며, ( 나 )는 SIMAN 언어를 기반으로 그래픽 순서도 모듈을 제공하는 대표적 상용 시뮬레이션 환경이다.\"",
    "choices": [
      "(가) GPSS &nbsp;/&nbsp; (나) Arena",
      "(가) DYNAMO &nbsp;/&nbsp; (나) FORTRAN",
      "(가) Arena &nbsp;/&nbsp; (나) GPSS",
      "(가) C++ &nbsp;/&nbsp; (나) OPNET"
    ],
    "answer": 0,
    "okMsg": "블록 기반 트랜잭션 = GPSS, SIMAN 기반 그래픽 환경 = Arena!",
    "explanationHtml": "<strong>GPSS</strong>는 <code>GENERATE/SEIZE/ADVANCE/RELEASE</code> 등의 블록으로 흐름을 기술하며, <strong>Arena</strong>는 <strong>SIMAN</strong> 시뮬레이션 언어를 기반으로 시각적 모델링을 지원합니다."
  },
  {
    "source": "[워크북·빈칸] 14강 보강",
    "stemHtml": "시뮬레이션 출력의 신뢰구간 폭을 줄이기 위한 <strong>분산감소기법(VRT)</strong>의 빈칸 (가), (나)에 알맞은 기법은?<br><br>• ( 가 ): 두 대안 시스템을 비교할 때 동일한 난수열을 적용해 양(+)의 공분산을 유도하여 차이의 분산을 줄이는 기법<br>• ( 나 ): 난수 <code>U</code>와 보수 <code>1-U</code> 쌍을 함께 사용해 음(-)의 공분산을 유도하여 평균 추정량의 분산을 줄이는 기법",
    "choices": [
      "(가) 대조변수법(AV) &nbsp;/&nbsp; (나) 공통난수법(CRN)",
      "(가) 공통난수법(CRN) &nbsp;/&nbsp; (나) 대조변수법(Antithetic Variates)",
      "(가) 카이제곱 검정 &nbsp;/&nbsp; (나) 런 검정",
      "(가) 고정시간 증분법 &nbsp;/&nbsp; (나) 다음사건 진행법"
    ],
    "answer": 1,
    "okMsg": "대안 비교에 동일 난수 = 공통난수법(CRN), U와 1-U 쌍 = 대조변수법(AV)!",
    "explanationHtml": "<strong>공통난수법(CRN)</strong>은 <code>Cov(X1, X2) &gt; 0</code>으로 <code>Var(X1-X2)</code>를 줄이고, <strong>대조변수법(AV)</strong>은 <code>U</code>와 <code>1-U</code>로 <code>Cov(X, X') &lt; 0</code>을 만들어 <code>Var((X+X')/2)</code>를 줄입니다."
  },
  {
    "source": "[워크북·코드] 5강 추적",
    "stemHtml": "다음은 5강 몬테칼로 원주율(π) 추정 C 프로그램의 일부이다. 2차원 난수 점 쌍의 개수를 저장하는 변수 <code>limit</code>가 <code>50000</code>일 때, 루프가 끝날 때까지 호출되는 <strong>1차원 난수 <code>random()</code>의 총 개수</strong>는?<pre class=\"code-snippet\">long limit = 50000, count = 0;\nfor (long i = 0; i &lt; limit; i++) {\n    x = random(&amp;ix);   /* 0~1 난수 */\n    y = random(&amp;ix);   /* 0~1 난수 */\n    if (x*x + y*y &lt;= 1.0) count++;\n}</pre>",
    "choices": [
      "25,000개",
      "50,000개",
      "100,000개",
      "200,000개"
    ],
    "answer": 2,
    "okMsg": "2차원 좌표 (x, y) 1쌍당 1차원 난수 2개 필요 → 50,000 × 2 = 100,000개!",
    "explanationHtml": "반복 1회마다 <code>x</code>와 <code>y</code> 좌표를 위해 1차원 난수를 <strong>2번</strong> 발생시키므로, <code>limit = 50000</code>이면 총 <code>50000 × 2 = 100,000</code>개의 1차원 난수가 필요합니다.",
    "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "[워크북·코드] 5강 추적",
    "stemHtml": "몬테칼로 사분원 시뮬레이션 코드에서 원 내부 판정 조건 <code>if (x*x + y*y &lt;= 1.0) count++;</code>에 대해 다음 4개의 2차원 난수 쌍이 순서대로 생성되었을 때, 최종 <code>count</code> 값은?<pre class=\"code-snippet\">(0.6, 0.8),  (0.7, 0.7),  (0.8, 0.7),  (0.9, 0.4)</pre>",
    "choices": [
      "1",
      "2",
      "4",
      "3"
    ],
    "answer": 3,
    "okMsg": "0.36+0.64=1.00(O), 0.49+0.49=0.98(O), 0.64+0.49=1.13(X), 0.81+0.16=0.97(O) → count=3!",
    "explanationHtml": "각 점의 <code>x*x + y*y</code>는 차례로 <code>1.00</code>(포함), <code>0.98</code>(포함), <code>1.13</code>(제외), <code>0.97</code>(포함)이므로 조건을 만족해 누적되는 <code>count</code>는 <strong>3</strong>입니다.",
    "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "[워크북·코드] 5강 추적",
    "stemHtml": "다음 몬테칼로 C 코드에서 <code>limit = 50000</code>번 시행 결과 <code>count = 39275</code>가 얻어졌다. 사분원 면적 추정값 <code>a</code>와 원주율 추정값 <code>pi</code>로 옳은 것은?<pre class=\"code-snippet\">double a  = (double)count / limit;\ndouble pi = 4.0 * count / limit;</pre>",
    "choices": [
      "a = 0.7855,  pi = 3.1420",
      "a = 0.7855,  pi = 1.5710",
      "a = 3.1420,  pi = 0.7855",
      "a = 0.3928,  pi = 3.1420"
    ],
    "answer": 0,
    "okMsg": "a = 39275/50000 = 0.7855, pi = 4 × 0.7855 = 3.1420!",
    "explanationHtml": "단위 정사각형 면적 <code>1</code> 대비 사분원 면적 비율이 <code>a = count / limit = 39275 / 50000 = 0.7855</code>이며, 원주율은 사분원 면적의 4배인 <code>pi = 4.0 * 0.7855 = 3.1420</code>입니다.",
    "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "[워크북·코드] 5강 추적",
    "stemHtml": "5강 몬테칼로 C 프로그램에서 난수발생기의 초기 시드 <code>ix</code>를 <code>9965</code>처럼 <strong>짝수보다 홀수로 설정하도록 권장하는 주된 이유</strong>는?",
    "choices": [
      "C 언어에서 짝수 정수는 오버플로를 일으키기 때문이다.",
      "선형합동(LCG) 기반 난수기에서 2의 거듭제곱 법(m=2^k)과 서로소를 유지해 주기와 균등 분포 품질을 보장하기 때문이다.",
      "원 내부 판정 조건 x*x + y*y <= 1.0이 홀수 시드에서만 참이 되기 때문이다.",
      "홀수 시드를 쓰면 1차원 난수 호출 횟수가 절반으로 줄어들기 때문이다."
    ],
    "answer": 1,
    "okMsg": "m = 2^k 법에서 홀수 시드가 서로소 조건을 만족해 긴 주기와 양호한 분포를 보장!",
    "explanationHtml": "교재 5강(및 7장·11강 LCG 이론)에서 승법적 선형합동 발생기(법 <code>m = 2^k</code>)에 짝수 시드를 넣으면 하위 비트가 고정되거나 주기가 급감하므로 <strong>홀수 초기값</strong>을 권장합니다.",
    "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "[워크북·코드] 1강 추적",
    "stemHtml": "다음은 결정적 시뮬레이션인 <strong>저축문제(복리)</strong> C 코드이다. 실행 완료 후 출력되는 <code>balance</code> 값은?<pre class=\"code-snippet\">double balance = 1000.0, rate = 0.10;\nfor (int year = 1; year &lt;= 3; year++) {\n    balance = balance + balance * rate;\n}\nprintf(\"%.1f\", balance);</pre>",
    "choices": [
      "1200.0",
      "1300.0",
      "1331.0",
      "1464.1"
    ],
    "answer": 2,
    "okMsg": "1000 → 1100 → 1210 → 1331.0 (복리 3년)!",
    "explanationHtml": "매년 이자가 원리금에 합산되는 복리 구조이므로 1년차 <code>1100.0</code>, 2년차 <code>1210.0</code>, 3년차 <code>1210 × 1.1 = 1331.0</code>이 출력됩니다."
  },
  {
    "source": "[워크북·코드] 1강 추적",
    "stemHtml": "다음은 <strong>공의 탄성문제</strong>에서 반발계수 <code>e = 0.5</code>일 때 매 충돌 후 도달 높이를 추적하는 C 코드이다. <code>bounce == 3</code> 반복이 끝난 직후 <code>h</code>의 값은?<pre class=\"code-snippet\">double h = 100.0, e = 0.5;\nfor (int bounce = 1; bounce &lt;= 3; bounce++) {\n    h = e * e * h;\n}</pre>",
    "choices": [
      "12.50",
      "6.25",
      "3.125",
      "1.5625"
    ],
    "answer": 3,
    "okMsg": "e² = 0.25씩 곱해짐 → 100 → 25 → 6.25 → 1.5625!",
    "explanationHtml": "매 충돌마다 높이가 <code>e² = 0.25</code>배로 줄어듭니다. 1회 후 <code>25</code>, 2회 후 <code>6.25</code>, 3회 후 <code>6.25 × 0.25 = 1.5625</code>가 됩니다."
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
    "explanationHtml": "서로 다른 사건(도착 vs 봉사)에 별도 시드를 쓰면 한쪽 조건을 바꿔도 다른 쪽 난수열이 틀어지지 않아 공정한 비교가 가능합니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "선착순 봉사 규율은 <strong>FIFO(FCFS)</strong>입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>M</code>은 마르코프(무기억성 지수/포아송) 분포를, <code>1</code>은 단일 창구를 뜻합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "도착 조건은 동일하므로 처리 능력이 늘어나 평균 대기열과 대기시간이 줄어듭니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "이산형 모델은 <strong>사건발생 시간이라는 특정 순간에만</strong> 종속변수가 이산적으로 변하고, 그 사이에는 변하지 않습니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "연속형 모델은 상태변수가 시간에 따라 연속적으로 변하며 <strong>미분방정식(도함수)</strong>으로 표현됩니다. ③④는 혼합형 예시입니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "사건중심·액티비티 관찰중심·프로세스중심 3가지 방법은 <strong>이산형 시뮬레이션</strong> 모델링의 진행방법입니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "가변시간 진행법은 다음 사건 시각으로 바로 건너뛰므로 증가시간이 불규칙하며, 보통 처리 고객 수 기준으로 종료해 최종 시각이 고정되지 않습니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "고정시간법은 일정한 시간 간격(<code>tstep</code>)마다 시계를 전진시키며 종료 시간(<code>tlimit</code>)이 미리 정해져 있습니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "고정시간법은 <code>while (time < tlimit)</code>처럼 <strong>처리 시간</strong>을 종료조건으로 합니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "연속적 상태 변화 도중 특정 사건으로 상태값이 순간 변화하거나 미분방정식이 바뀌는 모델이 <strong>혼합형</strong>입니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "고정시간법은 사건이 없는 구간에서도 매 <code>tstep</code>마다 반복 계산하는 낭비가 생깁니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "미분방정식 적분은 연속형 시뮬레이션 기법입니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "<code>marrvt</code>는 고객 간의 평균 도착시간 간격, <code>mservt</code>는 평균 봉사시간입니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>mservt</code>가 고객의 평균 봉사시간을 나타냅니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<code>e_arr</code>는 도착 간격이며, 현재 시각에 더한 <strong><code>tne[1]</code></strong>이 다음 고객의 도착 예정 시각입니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "<code>timing</code> 루틴은 예정된 사건 중 가장 빠른 시각을 찾아 <code>next</code>(1:도착, 2:출발)를 결정하고 <code>time</code>을 전진시킵니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "빈 시스템에서는 출발 사건이 일어날 수 없으므로 <code>tne[2]</code>를 아주 큰 수로 초기화해야 첫 도착이 먼저 선택됩니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "<code>next</code>는 <code>timing</code>이 선정한 다음 사건 유형 번호입니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "<code>while (numcus < totarr)</code>에서 목표 고객 수 <code>totarr</code>에 도달할 때까지 카운트하는 변수입니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "시뮬레이션 메인 루프가 끝난 뒤 평균 대기시간, 평균 대기열 길이, 창구 이용률 등을 산출해 출력합니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "가장 빠른 예정 사건 시각을 고르므로 <code>9.8 < 12.4</code>에 따라 <code>next = 2</code>, <code>time = 9.8</code>이 됩니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "다음 도착까지의 시간 간격 <code>e_arr</code>를 평균 도착간격 <code>marrvt</code>로 생성한 뒤 <code>tne[1] = time + e_arr</code>에 더합니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "창구가 비어 있을 때(<code>status = 0</code>) 즉시 봉사를 시작하므로 <code>mservt</code>를 넘겨 <code>e_dep</code>를 생성합니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "봉사시간 계산에는 <code>nseed</code>, <code>mservt</code>, <code>e_dep</code>가 쓰이며 <code>marrvt</code>는 도착 간격용입니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "창구가 유휴(0)이면 즉시 봉사를 시작하며 <code>status = 1</code>로 바꾸고, 이미 바쁘면(1) <code>else</code>로 빠져 대기열에 넣습니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "봉사할 다음 고객이 없으므로 창구를 유휴 상태로 돌리고 <code>tne[2]</code>를 무한대로 막아 둡니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "사건 간격 <code>time - tlast</code>가 일정하지 않으므로 직사각형 면적 <code>queue * (time - tlast)</code>를 적분(합산)합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "창구는 계속 바쁜 상태(<code>status = 1</code>)를 유지하며 대기 고객 1명을 꺼내 새 출발 사건을 예약합니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "대기 고객이 나중에 봉사를 시작할 때 <code>현재시각 - 도착시각</code>으로 대기시간을 구할 수 있도록 도착 시각을 저장합니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "창구가 바쁜 상태(<code>status=1</code>)로 유지된 누적 시간 면적을 전체 경과 시간 <code>time</code>으로 나누어 구합니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "현재 도착이 처리될 때 다음 도착 시각 <code>tne[1]</code>을 예약해야 사건 목록이 고갈되지 않습니다.",
    "explainDiagram": "sim_discrete_event"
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
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "켄달 표기법(Kendall's Notation) <code>A/B/c</code>에서 도착은 포아송 분포(지수 도착간격), 주유 봉사시간은 <strong>정규분포</strong>, 주유기는 <strong>1대</strong>인 주유소 시뮬레이션 모델의 올바른 표기는?",
    "choices": [
      "M / M / 1",
      "M / G / 1",
      "G / M / 1",
      "D / G / 1"
    ],
    "answer": 1,
    "okMsg": "포아송 도착(M), 일반 분포인 정규분포 봉사(G), 단일 창구(1)이므로 M/G/1입니다!",
    "explanationHtml": "켄달 표기법에서 <code>M</code>은 마르코프(지수/포아송), <code>D</code>는 결정적(상수), <code>G</code>는 일반 확률분포(정규·균등·삼각 등)를 의미합니다. 따라서 정규분포 봉사시간을 갖는 단일 주유소는 <strong>M/G/1</strong>입니다."
  },
  {
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "연속형 시뮬레이션에서 미분방정식 <code>dy/dt = f(t, y)</code>를 시간 간격 <code>h</code>로 근사 풀이하는 <strong>오일러 방법(Euler's Method)</strong>의 갱신식은?",
    "choices": [
      "y<sub>n+1</sub> = y<sub>n</sub> + h · f(t<sub>n</sub>, y<sub>n</sub>)",
      "y<sub>n+1</sub> = y<sub>n</sub> - h · f(t<sub>n</sub>, y<sub>n</sub>)",
      "y<sub>n+1</sub> = h · y<sub>n</sub> + f(t<sub>n</sub>, y<sub>n</sub>)",
      "y<sub>n+1</sub> = y<sub>n</sub> / (h · f(t<sub>n</sub>, y<sub>n</sub>))"
    ],
    "answer": 0,
    "okMsg": "현재 값 y_n에 현재 기울기 f(t_n, y_n) × 시간 간격 h를 더해 다음 값을 예측합니다!",
    "explanationHtml": "오일러 방법은 현재 시점의 접선 기울기 <code>f(t<sub>n</sub>, y<sub>n</sub>)</code>가 구간 <code>h</code> 동안 일정하다고 근사하여 <code>y<sub>n+1</sub> = y<sub>n</sub> + h · f(t<sub>n</sub>, y<sub>n</sub>)</code>로 상태를 전진시킵니다."
  },
  {
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "연료탱크의 잔량이 미분방정식에 따라 연속적으로 줄어들다가, 잔량이 특정 임계치 이하로 떨어지는 순간 보충 주문 사건이 발생하는 모델은 어떤 시뮬레이션 유형에 해당하는가?",
    "choices": [
      "순수 정적 시뮬레이션",
      "순수 이산사건 시뮬레이션",
      "혼합형(Hybrid, 연속+이산) 시뮬레이션",
      "몬테칼로 시뮬레이션"
    ],
    "answer": 2,
    "okMsg": "연속적 상태 변화(연료 소모)와 이산적 사건(임계치 도달 시 보충)이 결합된 혼합형 시뮬레이션입니다!",
    "explanationHtml": "<strong>혼합형(Hybrid) 시뮬레이션</strong>은 연속형 상태변수(연료 잔량, 온도 등)가 임계값에 도달해 이산 사건(밸브 개폐, 주문 발주)을 촉발하거나, 이산 사건이 연속 변수의 변화율을 바꾸는 시스템을 다룹니다."
  },
  {
    "source": "[중·응용] EP.08 응용",
    "stemHtml": "주유소 시뮬레이션에서 차량의 급유량 <code>liters</code>가 평균 <code>20ℓ</code>, 표준편차 <code>4ℓ</code>인 정규분포 <code>N(20, 4²)</code>를 따르고, 봉사시간이 <code>tpump = 1.0 + liters / 7.0</code>(분)으로 계산된다. 생성된 표준정규난수가 <code>Z = -1.5</code>일 때, 이 차량의 봉사시간 <code>tpump</code>는?",
    "choices": [
      "2.0분",
      "5.0분",
      "4.0분",
      "3.0분"
    ],
    "answer": 3,
    "okMsg": "liters = 20 + 4×(-1.5) = 14ℓ → tpump = 1.0 + 14/7 = 3.0분입니다!",
    "explanationHtml": "정규변환 공식 <code>X = μ + σZ</code>에 따라 <code>liters = 20 + 4 × (-1.5) = 14</code>ℓ입니다. 이를 봉사시간 식에 대입하면 <code>tpump = 1.0 + 14 / 7.0 = 3.0</code>분이 됩니다."
  },
  {
    "source": "[중·응용] EP.08 응용",
    "stemHtml": "연료 탱크의 누출 모델이 미분방정식 <code>dy/dt = -0.5y</code>, 초기값 <code>y(0) = 100</code>으로 주어졌다. 시간 간격 <code>h = 0.2</code>로 <strong>오일러 방법</strong>을 2스텝 적용해 구한 <code>t = 0.4</code>에서의 근사값 <code>y<sub>2</sub></code>는?",
    "choices": [
      "81.0",
      "80.0",
      "82.0",
      "90.0"
    ],
    "answer": 0,
    "okMsg": "y₁ = 100 - 10 = 90, y₂ = 90 - 9 = 81.0입니다!",
    "explanationHtml": "· 1스텝(<code>t=0.2</code>): <code>y<sub>1</sub> = 100 + 0.2 × (-0.5 × 100) = 100 - 10 = 90</code><br>· 2스텝(<code>t=0.4</code>): <code>y<sub>2</sub> = 90 + 0.2 × (-0.5 × 90) = 90 - 9 = 81.0</code>입니다."
  },
  {
    "source": "[중·응용] EP.08 응용",
    "stemHtml": "<code>(s, S) = (20, 60)</code> 재고 시뮬레이션에서 초기 재고 <code>35</code>개, 일별 수요가 1~3일차 각각 <code>[10, 12, 8]</code>개이다. 하루 마감 재고가 <code>s = 20</code> 이하이면 <code>S - 현재재고</code>만큼 발주하고, 주문품은 <strong>다음 날 시작 시(조달기간 1일)</strong> 입고된다. 주문이 발생하는 날과 3일차 마감 재고는?",
    "choices": [
      "1일차 주문, 3일차 마감 재고 40개",
      "2일차 주문, 3일차 마감 재고 52개",
      "2일차 주문, 3일차 마감 재고 47개",
      "3일차 주문, 3일차 마감 재고 5개"
    ],
    "answer": 1,
    "okMsg": "1일차 마감 25 → 2일차 마감 13(≤20, 47개 주문) → 3일차 (13+47)-8 = 52개!",
    "explanationHtml": "· 1일차: <code>35 - 10 = 25</code> (> 20, 주문 없음)<br>· 2일차: <code>25 - 12 = 13</code> (≤ 20 → <code>60 - 13 = 47</code>개 발주)<br>· 3일차: 시작 시 47개 입고로 <code>60</code>개 → 수요 8개 차감 → 마감 재고 <strong>52개</strong>입니다."
  },
  {
    "source": "[상·심화] EP.08 심화",
    "stemHtml": "시뮬레이션에서 봉사시간이나 급유량을 정규분포 <code>N(μ, σ²)</code>으로 직접 생성할 때(특히 <code>μ / σ</code>가 크지 않을 때) 주의해야 할 <strong>수학적 에지 케이스</strong>와 적절한 대응책은?",
    "choices": [
      "정규분포의 이론적 정의역이 (-∞, +∞)이므로 드물게 음수 값이 생성될 수 있어, 재추출(절단 정규분포)이나 양수 하한 제한 처리가 필요하다.",
      "정규분포는 항상 0과 1 사이의 값만 생성하므로 반드시 100을 곱해야 한다.",
      "정규분포는 정수만 생성하므로 소수점 봉사시간을 표현할 수 없다.",
      "정규분포는 분산이 무한대이므로 평균 대기시간을 계산할 수 없다."
    ],
    "answer": 0,
    "okMsg": "정규분포의 왼쪽 꼬리는 음수 영역까지 뻗어 있어 봉사시간·급유량 모델에서는 음수 방어 처리가 필수입니다!",
    "explanationHtml": "정규분포는 <code>(-∞, +∞)</code> 전 구간에서 양의 확률밀도를 가지므로 극단적인 음수 <code>Z</code>가 뽑히면 음수 급유량이나 음수 봉사시간이 발생할 수 있습니다. 실무 시뮬레이션에서는 <strong>음수 발생 시 재추출(절단 정규분포)</strong>하거나 최소 양수 하한을 두어 예외를 방지합니다."
  },
  {
    "source": "[상·심화] EP.08 심화",
    "stemHtml": "감쇠 미분방정식 <code>dy/dt = -ky</code>(<code>k > 0</code>, 이론해는 <code>y(0)e<sup>-kt</sup> → 0</code>)에 오일러 방법 <code>y<sub>n+1</sub> = (1 - kh)y<sub>n</sub></code>을 적용할 때, 시간 간격 <code>h</code>를 너무 크게 잡아 <code>kh > 2</code>가 되면 나타나는 현상은?",
    "choices": [
      "오일러 방법이 자동으로 4차 룽게-쿠타 방법으로 전환된다.",
      "해가 이론해보다 더 빠르게 정확히 0으로 수렴한다.",
      "해가 초기값 y(0)으로 영원히 고정된다.",
      "|1 - kh| > 1 이 되어 해가 0으로 수렴하지 않고 부호가 교대하며 진동·발산한다."
    ],
    "answer": 3,
    "okMsg": "kh > 2이면 증폭인자 (1 - kh) < -1이 되어 매 스텝 부호가 뒤집히며 절대값이 폭발하는 수치 불안정이 발생합니다!",
    "explanationHtml": "오일러 갱신식 <code>y<sub>n</sub> = (1 - kh)<sup>n</sup> y<sub>0</sub></code>이 0으로 감쇠하려면 안정성 조건 <code>|1 - kh| < 1</code>, 즉 <code>0 < kh < 2</code>를 만족해야 합니다. <code>kh > 2</code>이면 <code>1 - kh < -1</code>이 되어 해가 양·음을 오가며 무한대로 발산합니다."
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "<strong>다음사건 시간진행법(Next-Event Time Advance)</strong>에서 시뮬레이션 시계(<code>sim_time</code>)가 진행하는 방식으로 올바른 것은?",
    "choices": [
      "항상 고정된 미세 간격 Δt만큼 한 칸씩 전진한다.",
      "사건이 없는 구간은 건너뛰고, 미래사건목록에서 가장 이른 예정 시각으로 시계를 직접 점프시킨다.",
      "난수를 하나 뽑아 그 값만큼 시계를 무작위로 되감거나 전진시킨다.",
      "고객이 떠날 때만 시계가 움직이고 도착할 때는 시계가 멈춰 있다."
    ],
    "answer": 1,
    "okMsg": "사건이 없는 빈 시간은 단번에 건너뛰고 가장 빠른 다음 사건 시각으로 점프하는 것이 다음사건 진행법입니다!",
    "explanationHtml": "다음사건 시간진행법(가변시간 진행법)은 상태 변화가 없는 구간을 불필요하게 훑지 않고, 예정된 사건 중 <strong>가장 이른 시각</strong>으로 시계를 즉시 이동시켜 정확도와 효율을 동시에 높입니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "이산사건 시뮬레이션의 핵심 자료구조인 <strong>미래사건목록(FEL / <code>tne[]</code> 배열)</strong>이 저장하고 관리하는 정보는?",
    "choices": [
      "이미 과거에 처리 완료된 모든 고객의 이름과 주소",
      "컴퓨터 CPU의 클록 주파수 기록",
      "시뮬레이션 종료 후 출력할 그래프의 색상 정보",
      "앞으로 발생할 예정인 각 사건의 유형과 예정 발생 시각"
    ],
    "answer": 3,
    "okMsg": "미래사건목록(FEL/tne[])은 앞으로 일어날 사건들의 예약 시각표 역할을 합니다!",
    "explanationHtml": "미래사건목록(Future Event List, 코드에서는 <code>time_next_event[]</code> 또는 <code>tne[]</code>)은 도착, 출발, 종료 등 각 사건 유형별로 <strong>다음 발생 예정 시각</strong>을 기록해 두는 핵심 구조입니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "이산사건 시뮬레이션 엔진의 <strong><code>timing()</code> 루틴</strong>이 수행하는 핵심 역할로 가장 알맞은 것은?",
    "choices": [
      "최종 통계 보고서를 파일로 인쇄하고 메모리를 해제한다.",
      "정규분포 난수를 생성해 봉사시간을 계산한다.",
      "사건 목록 tne[]에서 가장 이른 예정 시각을 찾아 다음 사건 유형(next_event_type)을 결정하고 시계(sim_time)를 그 시각으로 갱신한다.",
      "시뮬레이션 시작 시 모든 상태변수를 0으로 초기화한다."
    ],
    "answer": 2,
    "okMsg": "timing()은 tne[]의 최솟값을 찾아 다음 사건을 고르고 sim_time을 전진시키는 심장부 루틴입니다!",
    "explanationHtml": "<code>timing()</code> 루틴은 <code>tne[1..num_events]</code>를 탐색해 최솟값을 갖는 사건을 <code>next_event_type</code>으로 선정하고, <code>sim_time</code>을 해당 예정 시각으로 갱신하여 메인 루프가 해당 사건 핸들러를 호출하도록 넘겨줍니다."
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "이산형 시뮬레이션의 3대 모델링 월드뷰(World View) 중, 고객·제품 같은 <strong>엔티티(개체)가 시스템에 진입해 대기·서비스·퇴장까지 겪는 전체 생애주기 흐름</strong>을 중심으로 모델링하는 접근법은?",
    "choices": [
      "프로세스중심 접근법(Process Interaction)",
      "활동중심 접근법(Activity Scanning)",
      "사건중심 접근법(Event Scheduling)",
      "고정시간 접근법(Fixed-Time Increment)"
    ],
    "answer": 0,
    "okMsg": "엔티티의 생애주기 흐름(도착→대기→봉사→퇴장)을 기술하는 방식이 프로세스중심(Process Interaction)입니다!",
    "explanationHtml": "이산형 시뮬레이션의 3대 월드뷰는 <strong>사건중심</strong>(사건 발생 시 상태변화 규칙 기술), <strong>활동중심</strong>(조건 만족 시 활동 실행), <strong>프로세스중심</strong>(엔티티의 전체 흐름 기술 — Arena, SimPy 등 현대 도구의 주류)으로 나뉩니다."
  },
  {
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "다음사건 진행법에서 현재 창구가 비어 있어 <strong>예정된 출발 사건이 없을 때</strong>, <code>tne[DEPARTURE]</code>에 매우 큰 값(예: <code>1.0e+30</code>, 무한대)을 넣어두는 이유는?",
    "choices": [
      "창구 유휴시간을 1.0e+30초로 강제 기록하기 위해",
      "timing() 루틴이 최솟값을 비교할 때 예정되지 않은 출발 사건이 선택되지 않도록 배제하기 위해",
      "도착 사건이 더 이상 발생하지 않도록 막기 위해",
      "부동소수점 오버플로를 의도적으로 일으켜 시뮬레이션을 종료하기 위해"
    ],
    "answer": 1,
    "okMsg": "무한대(1.0e+30)를 넣어두면 timing()의 최솟값 비교에서 자연스럽게 탈락합니다!",
    "explanationHtml": "<code>timing()</code>은 모든 사건 예정 시각 중 최솟값을 고르므로, 현재 예약되지 않은 사건에 <code>0</code>을 넣으면 잘못 선택됩니다. 따라서 <strong>무한대(<code>1.0e+30</code>)</strong>로 설정해 후보에서 깔끔하게 배제합니다."
  },
  {
    "source": "[중·응용] EP.09 응용",
    "stemHtml": "현재 시각 <code>sim_time = 10.0</code>이고, 사건 목록이 <code>tne = {도착: 14.5, 출발: 12.2, 종료: 50.0}</code>이다. <code>timing()</code> 루틴을 1회 실행한 직후의 <strong>갱신된 <code>sim_time</code></strong>, <strong>선택된 사건</strong>, <strong>직전 사건 이후 경과시간</strong>은?",
    "choices": [
      "sim_time = 12.2, 출발 사건, 경과시간 2.2",
      "sim_time = 14.5, 도착 사건, 경과시간 4.5",
      "sim_time = 11.0, 도착 사건, 경과시간 1.0",
      "sim_time = 50.0, 종료 사건, 경과시간 40.0"
    ],
    "answer": 0,
    "okMsg": "min(14.5, 12.2, 50.0) = 12.2(출발 사건)이며, 경과시간은 12.2 - 10.0 = 2.2입니다!",
    "explanationHtml": "사건 목록 중 최솟값은 <code>12.2</code>(출발 사건)입니다. 따라서 <code>timing()</code> 실행 후 <code>sim_time = 12.2</code>가 되고, 직전 시각 <code>10.0</code>과의 차이인 경과시간 <code>time_since_last_event = 2.2</code>가 계산됩니다."
  },
  {
    "source": "[중·응용] EP.09 응용",
    "stemHtml": "다음사건 시뮬레이션에서 직전 사건 시각 <code>time_last_event = 5.0</code>, 방금 점프한 현재 시각 <code>sim_time = 8.5</code>이며, 이 구간 동안 대기열 길이 <code>num_in_q = 3</code>명이 유지되었다. 직전까지 누적된 대기열 면적 <code>area_num_in_q = 12.0</code>일 때, 갱신된 <code>area_num_in_q</code>는?",
    "choices": [
      "15.0",
      "20.5",
      "37.5",
      "22.5"
    ],
    "answer": 3,
    "okMsg": "12.0 + 3 × (8.5 - 5.0) = 12.0 + 10.5 = 22.5입니다!",
    "explanationHtml": "시간-가중 통계 갱신식 <code>area_num_in_q += num_in_q × (sim_time - time_last_event)</code>에 대입하면 <code>12.0 + 3 × 3.5 = 12.0 + 10.5 = 22.5</code>가 됩니다."
  },
  {
    "source": "[중·응용] EP.09 응용",
    "stemHtml": "총 <code>10,000초</code> 동안 단일 창구를 시뮬레이션할 때, 고정시간 진행법은 <code>Δt = 0.1초</code> 간격으로 실행하고, 다음사건 진행법은 도착·출발 사건이 총 <code>1,000회</code> 발생해 각 사건마다 1회씩 루프를 돈다. 고정시간법 대비 다음사건법의 메인 루프 반복 횟수 비율은?",
    "choices": [
      "1/10 (10,000회 vs 1,000회)",
      "1/1,000 (1,000,000회 vs 1,000회)",
      "1/100 (100,000회 vs 1,000회)",
      "동일함 (1,000회 vs 1,000회)"
    ],
    "answer": 2,
    "okMsg": "고정시간법은 10,000 / 0.1 = 100,000회, 다음사건법은 1,000회로 연산량이 1/100로 줄어듭니다!",
    "explanationHtml": "고정시간법은 사건 유무와 관계없이 <code>10,000 / 0.1 = 100,000</code>번 반복하지만, 다음사건법은 실제 사건 <code>1,000</code>번만 처리하므로 루프 횟수가 <strong>1/100</strong>로 획기적으로 감소합니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[상·심화] EP.09 심화",
    "stemHtml": "다음사건 시뮬레이션의 메인 루프에서 <strong>시간-가중 통계 갱신 함수(<code>update_time_avg_stats()</code>)</strong>를 실수로 사건 처리 함수(예: <code>arrive()</code>가 <code>num_in_q</code>를 +1 증가) <strong>실행 직후</strong>에 호출하도록 배치했다. 이때 발생하는 통계 오류는?",
    "choices": [
      "시뮬레이션 시계가 음수로 변한다.",
      "호출 순서는 덧셈의 교환법칙 때문에 최종 평균에 전혀 영향을 주지 않는다.",
      "면적이 항상 0으로만 누적된다.",
      "직전 구간 동안의 인원이 아니라 방금 변경된 새 인원으로 과거 구간 면적을 계산하게 되어 평균 대기열 길이가 체계적으로 왜곡된다."
    ],
    "answer": 3,
    "okMsg": "직전 구간의 상태가 유지된 채로 먼저 면적을 적분한 뒤, 사건 루틴에서 상태를 바꿔야 정확합니다!",
    "explanationHtml": "구간 <code>[time_last_event, sim_time]</code> 동안 유지된 상태는 <strong>이번 사건이 일어나기 직전의 값</strong>입니다. 따라서 반드시 <code>timing()</code> 직후, 사건 핸들러가 <code>num_in_q</code>나 <code>server_status</code>를 수정하기 <strong>전에</strong> <code>update_time_avg_stats()</code>를 호출해야 합니다."
  },
  {
    "source": "[상·심화] EP.09 심화",
    "stemHtml": "단일 창구 다음사건 시뮬레이션의 출발 사건 처리 루틴(<code>depart()</code>)에서 대기열이 비어 있어 창구를 유휴(IDLE) 상태로 전환했는데, 개발자가 실수로 <strong><code>tne[DEPARTURE] = 1.0e+30</code>(무한대 재설정)</strong> 문장을 누락했다. 다음 반복에서 발생하는 치명적 버그는?",
    "choices": [
      "다음 도착 사건이 정상적으로 선택되어 아무 문제 없이 계속 진행된다.",
      "tne[DEPARTURE]가 방금 지나간 시각 그대로 남아 timing()이 매번 출발 사건을 최솟값으로 선택하므로, 시계가 멈춘 채 무한루프에 빠진다.",
      "창구가 자동으로 2개로 늘어난다.",
      "종료 사건이 즉시 호출되어 시뮬레이션이 1스텝 만에 정상 종료된다."
    ],
    "answer": 1,
    "okMsg": "예정 시각을 무한대로 지우지 않으면 과거 시각이 영원히 최솟값으로 남아 시계가 동결된 무한루프에 빠집니다!",
    "explanationHtml": "<code>depart()</code> 종료 후에도 <code>tne[DEPARTURE]</code>에 방금 처리한 시각 <code>t</code>가 그대로 남아 있으면, 미래 시각(<code>> t</code>)을 가진 도착 사건보다 항상 작거나 같아 <code>timing()</code>이 영원히 출발 사건만 반복 호출하는 <strong>무한루프 버그</strong>가 발생합니다."
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "이산사건 시뮬레이션 주 프로그램에서 직전 사건 발생 시각을 저장하는 변수 <code>tlast</code>가 반드시 필요한 이유는?",
    "choices": [
      "시뮬레이션 종료 후 총 고객 수를 역산하기 위해",
      "현재 사건 시각과 직전 사건 시각의 차(<code>time - tlast</code>)를 구해 시간가중 통계 면적을 누적하기 위해",
      "다음 도착 간격을 생성할 때 난수 시드(seed)로 대입하기 위해",
      "대기열이 가득 찼을 때 고객을 강제 퇴장시키기 위해"
    ],
    "answer": 1,
    "okMsg": "time - tlast가 직전 상태가 유지된 시간 폭(Δt)이므로 시간가중 면적 계산에 필수입니다!",
    "explanationHtml": "가변시간 진행에서는 사건 간격이 일정하지 않으므로 직전 사건 시각 <code>tlast</code>를 기록해 두어야 경과 시간 <code>time - tlast</code>를 곱해 대기열 면적과 창구 가동 면적을 정확히 누적할 수 있습니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "단일 창구 이산사건 시뮬레이션의 초기화 루틴(<code>call init</code>)에서 설정하는 초기값으로 <strong>올바르지 않은</strong> 것은?",
    "choices": [
      "시뮬레이션 시계 <code>time = 0.0</code>",
      "창구 상태 <code>status = 0</code> (유휴 상태)",
      "대기열 길이 <code>queue = 0</code>, 누적 고객 수 <code>numcus = 0</code>",
      "첫 도착 예정 시각 <code>tne[1] = 10^30</code> (무한대)"
    ],
    "answer": 3,
    "okMsg": "무한대(10^30)로 초기화하는 것은 tne[2](출발)이며, tne[1](첫 도착)은 지수분포 등으로 생성합니다!",
    "explanationHtml": "<code>init</code>에서는 아직 봉사 중인 고객이 없으므로 <strong><code>tne[2]</code>(출발)</strong>를 무한대로 두고, <code>tne[1]</code>(첫 도착)은 첫 도착 간격을 생성해 설정해야 시뮬레이션이 시작됩니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "이산사건 시뮬레이션에서 미래 사건 목록(FEL, <code>tne[]</code> 배열)이 담당하는 핵심 기능으로 가장 알맞은 것은?",
    "choices": [
      "향후 발생할 각 사건 유형의 예정 시각을 보관하여 <code>timing</code> 루틴이 가장 이른 다음 사건을 찾게 한다.",
      "이미 완료된 모든 과거 사건의 로그를 영구 저장한다.",
      "고객이 대기열에 도착한 순서를 FIFO 큐로 저장한다.",
      "난수 생성기의 주기를 자동으로 검사한다."
    ],
    "answer": 0,
    "okMsg": "사건 목록(tne[])은 앞으로 발생할 사건들의 예정 시각을 담아 두는 스케줄 표입니다!",
    "explanationHtml": "사건 목록(Event List)은 도착(<code>tne[1]</code>), 출발(<code>tne[2]</code>) 등 각 사건 유형의 다음 발생 예정 시각을 관리하며, <code>timing</code>이 이 중 최솟값을 선택합니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "이산사건 시뮬레이션 주 프로그램의 표준 실행 흐름 순서로 올바른 것은?",
    "choices": [
      "<code>init</code> → <code>report</code> → <code>while (numcus &lt; totarr) { arrive/depart → timing }</code>",
      "<code>timing</code> → <code>init</code> → <code>report</code> → <code>while (numcus &lt; totarr) { arrive/depart }</code>",
      "<code>init</code> → <code>while (numcus &lt; totarr) { timing → arrive/depart }</code> → <code>report</code>",
      "<code>while (numcus &lt; totarr) { init → timing → report }</code>"
    ],
    "answer": 2,
    "okMsg": "초기화(init) → 반복(timing 후 사건 처리) → 최종 보고(report) 순서입니다!",
    "explanationHtml": "먼저 <code>init</code>으로 상태와 첫 사건을 초기화하고, 종료조건까지 <code>timing</code>과 해당 사건 루틴(<code>arrive</code> 또는 <code>depart</code>)을 반복한 뒤 마지막에 <code>report</code>를 호출합니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "단일 창구 이산사건 모델(사건 1: 도착, 사건 2: 출발)에 <strong>시뮬레이션 강제 종료 사건(시각 <code>T_end</code>)</strong>을 3번 사건으로 추가하려 한다. <code>init</code>과 <code>timing</code>의 변경 사항으로 올바른 것은?",
    "choices": [
      "<code>tne[3] = 0</code>으로 초기화하고 <code>timing</code>은 여전히 <code>tne[1]</code>과 <code>tne[2]</code>만 비교한다.",
      "<code>tne[3] = T_end</code>로 초기화하고 <code>timing</code>이 <code>tne[1], tne[2], tne[3]</code> 중 최솟값을 선택해 <code>next = 3</code>이면 종료한다.",
      "<code>tne[1]</code>을 <code>T_end</code>로 덮어써 도착 사건을 제거한다.",
      "<code>status</code> 변수를 3으로 초기화하면 사건 목록을 늘릴 필요가 없다."
    ],
    "answer": 1,
    "okMsg": "종료 사건을 tne[3] = T_end로 등록하고 timing이 3개 중 최솟값을 고르게 확장하면 됩니다!",
    "explanationHtml": "이산사건 시뮬레이션에서 시간 기반 종료를 구현할 때는 종료 시각을 별도 사건(<code>tne[3] = T_end</code>)으로 사건 목록에 등록하여 <code>next = 3</code>이 선택되면 통계를 정산하고 <code>report</code> 후 종료합니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[중·응용] EP.10 응용",
    "stemHtml": "초기 상태가 <code>time = 0.0</code>, <code>tne[1] = 3.2</code>, <code>tne[2] = 10^30</code>, <code>status = 0</code>, <code>queue = 0</code>, <code>numcus = 0</code>이다. 첫 번째 <code>timing</code> 후 <code>arrive</code>가 실행되어 새 도착 간격 <code>e_arr = 4.5</code>, 봉사시간 <code>e_dep = 2.1</code>이 생성되었다. 직후의 변수 값으로 올바른 것은?",
    "choices": [
      "<code>time = 3.2, tne[1] = 7.7, tne[2] = 5.3, status = 1, numcus = 1</code>",
      "<code>time = 3.2, tne[1] = 4.5, tne[2] = 2.1, status = 1, numcus = 1</code>",
      "<code>time = 4.5, tne[1] = 7.7, tne[2] = 6.6, status = 0, numcus = 1</code>",
      "<code>time = 3.2, tne[1] = 7.7, tne[2] = 10^30, status = 1, numcus = 0</code>"
    ],
    "answer": 0,
    "okMsg": "tne[1] = 3.2 + 4.5 = 7.7, tne[2] = 3.2 + 2.1 = 5.3, status = 1, numcus = 1!",
    "explanationHtml": "<code>timing</code>으로 <code>time = 3.2</code>, <code>next = 1</code>이 됩니다. <code>arrive</code>에서 다음 도착은 <code>3.2 + 4.5 = 7.7</code>로 예약되고, 창구가 유휴(<code>status = 0</code>)이므로 즉시 봉사 시작(<code>status = 1</code>, <code>numcus = 1</code>)과 함께 출발 시각 <code>tne[2] = 3.2 + 2.1 = 5.3</code>이 예약됩니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[중·응용] EP.10 응용",
    "stemHtml": "현재 <code>time = 10.0</code>, <code>tne[1] = 14.2</code>, <code>tne[2] = 12.5</code>, <code>status = 1</code>, <code>queue = 2</code>이다. 다음 출발 사건에서 대기열 선두 고객이 배정받는 봉사시간이 <code>e_dep = 3.0</code>이라면, 이어지는 <strong>두 번의 사건 순서와 시각</strong>은?",
    "choices": [
      "<code>t = 12.5</code> 도착 → <code>t = 14.2</code> 출발",
      "<code>t = 12.5</code> 출발 → <code>t = 15.5</code> 출발",
      "<code>t = 12.5</code> 출발 → <code>t = 14.2</code> 도착",
      "<code>t = 14.2</code> 도착 → <code>t = 15.5</code> 출발"
    ],
    "answer": 2,
    "okMsg": "1차: min(14.2, 12.5)=12.5(출발) → tne[2]=12.5+3.0=15.5 → 2차: min(14.2, 15.5)=14.2(도착)!",
    "explanationHtml": "1차 <code>timing</code>에서 <code>tne[2] = 12.5</code>가 선택되어 출발을 처리하고, <code>queue = 2 &gt; 0</code>이므로 다음 고객의 출발 시각이 <code>tne[2] = 12.5 + 3.0 = 15.5</code>로 갱신됩니다. 2차 <code>timing</code>에서는 <code>14.2 &lt; 15.5</code>이므로 <code>t = 14.2</code> 도착이 먼저 실행됩니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[중·응용] EP.10 응용",
    "stemHtml": "단일 창구 M/M/1 이산사건 주 프로그램에서 <code>marrvt = 4.0</code>(분), <code>mservt = 3.0</code>(분), <code>totarr = 600</code>(명)으로 설정했다. 이 시스템의 이론적 창구 이용률(트래픽 강도 ρ)과 600명 도착까지의 대략적 예상 시뮬레이션 시간은?",
    "choices": [
      "ρ = 0.75, 예상 시간 약 1,800분",
      "ρ = 0.25, 예상 시간 약 1,200분",
      "ρ = 1.33, 예상 시간 약 2,400분",
      "ρ = 0.75, 예상 시간 약 2,400분"
    ],
    "answer": 3,
    "okMsg": "ρ = mservt / marrvt = 3.0 / 4.0 = 0.75, 총 예상 시간 ≈ 600 × 4.0 = 2,400분!",
    "explanationHtml": "도착률 λ = 1/4, 봉사률 μ = 1/3이므로 트래픽 강도 ρ = λ/μ = <code>mservt / marrvt</code> = 3.0/4.0 = <strong>0.75</strong>입니다. 평균 도착 간격이 4분이므로 600명이 도착하는 데 걸리는 기대 시간은 <code>600 × 4.0 = 2,400분</code>입니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[상·심화] EP.10 심화",
    "stemHtml": "초기화 루틴 <code>init</code>에서 실수로 <code>tne[2] = 10^30</code> 대신 <code>tne[2] = 0.0</code>으로 설정한 채 시뮬레이션을 실행했다. 첫 <code>timing</code> 호출 직후 발생하는 문제로 가장 정확한 것은?",
    "choices": [
      "아무 문제 없이 첫 도착 사건 <code>tne[1]</code>이 먼저 실행된다.",
      "<code>tne[2] = 0.0</code>이 <code>tne[1] &gt; 0</code>보다 작으므로 고객이 없는데도 <code>depart</code>가 호출되어 비정상 상태(또는 <code>tne[2]</code> 미갱신 시 무한 루프)를 유발한다.",
      "창구 이용률이 자동으로 100%로 고정된다.",
      "컴파일 단계에서 문법 오류가 발생해 실행되지 않는다."
    ],
    "answer": 1,
    "okMsg": "tne[2]=0.0이면 빈 시스템에서 depart가 먼저 실행되어 상태 오염·오작동을 일으킵니다!",
    "explanationHtml": "초기 시점에 <code>tne[1] &gt; 0</code>이므로 <code>tne[2] = 0.0</code>이면 <code>timing</code>이 <code>next = 2</code>(출발)를 선택합니다. 고객이 없는 상태에서 <code>depart</code>가 실행되면 <code>status</code>나 <code>queue</code> 처리가 꼬이거나 통계가 왜곡됩니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[상·심화] EP.10 심화",
    "stemHtml": "<code>timing</code> 루틴에서 도착 시각과 출발 시각이 정확히 일치할 때(<code>tne[1] == tne[2]</code>), 비교 조건을 <code>if (tne[1] &lt;= tne[2]) next = 1</code>(도착 우선)로 쓴 경우와 <code>if (tne[1] &lt; tne[2]) next = 1</code>(출발 우선)로 쓴 경우의 차이로 올바른 것은?",
    "choices": [
      "도착 우선 처리 시 시뮬레이션 시계가 거꾸로 감소한다.",
      "출발 우선 처리 시 도착 사건이 영구히 삭제된다.",
      "도착 우선 처리 시 창구가 아직 바쁜 상태로 인식되어 도착 고객이 잠시 대기열에 들어갔다 같은 시각 출발에서 바로 나오므로, 평균 대기시간은 같더라도 기록되는 최대 대기열 길이가 1 커질 수 있다.",
      "두 방식 모두 평균 대기시간이 2배 이상 차이 난다."
    ],
    "answer": 2,
    "okMsg": "동시 사건 tie-breaking에서 도착 우선이면 순간적으로 queue가 +1 되었다가 즉시 빠집니다!",
    "explanationHtml": "같은 시각 <code>t</code>에 도착이 먼저 처리되면 <code>status == 1</code>이므로 <code>queue</code>가 1 증가했다가 직후 같은 시각 <code>t</code>의 <code>depart</code>에서 바로 꺼내집니다. 경과 시간 <code>Δt = 0</code>이라 면적(<code>totque</code>)과 대기시간은 변하지 않지만 최대 대기열 길이(<code>max_queue</code>) 통계는 1 크게 기록될 수 있습니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "이산사건 대기행렬 시뮬레이션에서 <strong>시간가중(Time-average) 통계량</strong>과 <strong>관측기반(Observation-based) 통계량</strong>이 바르게 짝지어진 것은?",
    "choices": [
      "시간가중: 평균 대기시간(<code>avgwt</code>) / 관측기반: 창구 이용률(<code>util</code>)",
      "시간가중: 총 고객 수(<code>numcus</code>) / 관측기반: 평균 대기열 길이(<code>aveque</code>)",
      "시간가중: 평균 대기열 길이(<code>aveque</code>), 창구 이용률(<code>util</code>) / 관측기반: 평균 대기시간(<code>avgwt</code>)",
      "시간가중과 관측기반 모두 총 시뮬레이션 시간 <code>time</code>으로 나눈다."
    ],
    "answer": 2,
    "okMsg": "면적/총시간(aveque, util)은 시간가중, 총대기시간/고객수(avgwt)는 관측기반 통계량입니다!",
    "explanationHtml": "시간의 흐름에 따라 상태가 유지되는 <code>queue</code>와 <code>status</code>의 평균은 시간 면적을 <code>time</code>으로 나누는 시간가중 통계량이며, 고객별 대기시간의 평균 <code>avgwt</code>는 고객 수 <code>numcus</code>로 나누는 관측기반 통계량입니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "<code>arrive</code>와 <code>depart</code> 부프로그램에서 <code>totque = totque + queue * (time - tlast)</code> 같은 면적 누적 문장을 <code>queue</code>나 <code>status</code> 값 변경 <strong>직전</strong>에 배치하는 이유는?",
    "choices": [
      "구간 <code>[tlast, time]</code> 동안 유지되었던 것은 변경 후의 값이 아니라 변경 직전의 <code>queue</code>와 <code>status</code> 값이기 때문이다.",
      "컴파일러가 덧셈을 먼저 수행해야 속도가 빨라지기 때문이다.",
      "변경 후에 누적하면 <code>time - tlast</code>가 항상 0이 되기 때문이다.",
      "난수 호출 전에 면적을 계산해야 난수열이 변하지 않기 때문이다."
    ],
    "answer": 0,
    "okMsg": "직전 시각 tlast부터 현재 time까지 유지된 상태는 '변경 전' 상태값이기 때문입니다!",
    "explanationHtml": "사건이 발생한 현재 시각 <code>time</code>에 상태가 바뀌므로, 직전 사건 이후 <code>[tlast, time]</code> 구간에 해당하는 직사각형 높이는 반드시 갱신 전의 <code>queue</code>와 <code>status</code>여야 합니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "이산사건 시뮬레이션에서 대기열에 있던 고객이 <code>depart</code> 시점에 봉사를 시작할 때 개인 대기시간 <code>delay = time - arrtime[1]</code>을 구하기 위해 <code>arrive</code> 루틴에서 반드시 수행해야 할 작업은?",
    "choices": [
      "<code>depart</code>가 호출될 때까지 <code>time</code>을 정지시킨다.",
      "창구가 유휴할 때만 <code>arrtime[1] = 0</code>으로 덮어쓴다.",
      "<code>mservt</code> 값을 <code>arrtime</code> 배열에 누적한다.",
      "창구가 바쁠 때(<code>status == 1</code>) 도착한 고객의 현재 시각 <code>time</code>을 대기열 배열(<code>arrtime[queue]</code>)에 저장한다."
    ],
    "answer": 3,
    "okMsg": "대기열에 진입할 때 도착 시각 time을 배열/큐에 저장해 두어야 나중에 delay를 계산할 수 있습니다!",
    "explanationHtml": "창구가 바빠 대기열에 들어가는 고객은 언제 도착했는지 <code>arrtime[]</code>에 기록해 두어야, 추후 <code>depart</code>에서 봉사를 시작할 때 <code>현재 시각 - 도착 시각</code>으로 정확한 대기시간을 계산할 수 있습니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "종료 조건으로 <strong>고정 시뮬레이션 시간 종료(<code>time &lt; T_end</code>)</strong>를 사용할 때, 마지막 사건 시각이 <code>T_end</code>보다 작다면 정확한 시간가중 통계를 위해 필요한 마감 처리는?",
    "choices": [
      "마지막 사건 시각 이후 데이터는 무조건 버리고 분모로 <code>totarr</code>를 사용한다.",
      "마지막 사건 이후 구간 <code>[tlast, T_end]</code>의 잔여 면적을 정산하고 분모로 <code>T_end</code>를 사용한다.",
      "<code>status</code>를 강제로 1로 바꾼 뒤 100을 더한다.",
      "별도 마감 처리 없이 <code>tlast</code>를 0으로 초기화한다."
    ],
    "answer": 1,
    "okMsg": "고정 시간 종료 시 마지막 사건부터 T_end까지의 잔여 구간 면적을 정산해야 정확합니다!",
    "explanationHtml": "종료 사건(<code>t = T_end</code>)을 별도로 두거나 루프 종료 시 <code>totque += queue * (T_end - tlast)</code>를 추가해 <code>T_end</code>까지의 전체 면적을 완성해야 합니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "충분히 오래 실행된 정상 상태 단일 창구 이산사건 시뮬레이션에서 <code>report</code>가 출력한 평균 대기열 길이 <code>aveque</code>, 평균 대기시간 <code>avgwt</code>, 평균 도착률 <code>λ = 1/marrvt</code> 사이에 근사적으로 성립하는 법칙은?",
    "choices": [
      "<code>aveque ≈ λ + avgwt</code>",
      "<code>aveque ≈ avgwt / λ</code>",
      "<code>aveque ≈ λ · avgwt</code> (리틀의 법칙)",
      "<code>aveque ≈ λ² · avgwt</code>"
    ],
    "answer": 2,
    "okMsg": "리틀의 법칙 L_q = λ · W_q! 시뮬레이션 결과의 내부 정합성 검증에도 널리 쓰입니다!",
    "explanationHtml": "리틀의 법칙(Little's Law)에 따라 장기 평균 대기열 길이 <code>L_q(aveque)</code>는 평균 도착률 <code>λ</code>와 평균 대기시간 <code>W_q(avgwt)</code>의 곱과 일치합니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[중·응용] EP.11 응용",
    "stemHtml": "시뮬레이션 시간 <code>t = 0</code>부터 <code>t = 20</code>까지 대기열 길이 <code>queue</code>의 변화가 다음과 같다.<br>• <code>[0, 4)</code>: 0명 &nbsp;• <code>[4, 10)</code>: 2명 &nbsp;• <code>[10, 15)</code>: 1명 &nbsp;• <code>[15, 20)</code>: 3명<br><code>t = 20</code> 시점의 누적 대기 면적 <code>totque</code>와 평균 대기열 길이 <code>aveque</code>는?",
    "choices": [
      "<code>totque = 28, aveque = 1.4</code>",
      "<code>totque = 30, aveque = 1.5</code>",
      "<code>totque = 36, aveque = 1.8</code>",
      "<code>totque = 32, aveque = 1.6</code>"
    ],
    "answer": 3,
    "okMsg": "totque = 0×4 + 2×6 + 1×5 + 3×5 = 32, aveque = 32 / 20 = 1.6명!",
    "explanationHtml": "각 구간 면적의 합은 <code>0×4 + 2×(10-4) + 1×(15-10) + 3×(20-15) = 0 + 12 + 5 + 15 = 32</code>이며, 평균 대기열 길이는 <code>32 / 20 = 1.6</code>명입니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[중·응용] EP.11 응용",
    "stemHtml": "총 50분 동안 수행된 단일 창구 시뮬레이션에서 창구가 유휴 상태(<code>status = 0</code>)였던 구간은 <code>[0, 3]</code>, <code>[18, 25]</code>, <code>[40, 45]</code> 세 구간뿐이었다. 창구 가동 면적 <code>totbusy</code>와 창구 이용률 <code>util</code>은?",
    "choices": [
      "<code>totbusy = 15분, util = 30%</code>",
      "<code>totbusy = 35분, util = 70%</code>",
      "<code>totbusy = 38분, util = 76%</code>",
      "<code>totbusy = 40분, util = 80%</code>"
    ],
    "answer": 1,
    "okMsg": "유휴 합 = 3 + 7 + 5 = 15분 → 가동 totbusy = 50 - 15 = 35분 → util = 35/50 = 70%!",
    "explanationHtml": "전체 50분 중 유휴 구간 합은 <code>3 + 7 + 5 = 15분</code>이므로 가동 시간 <code>totbusy = 50 - 15 = 35분</code>이며, 이용률은 <code>35 / 50 = 0.70 (70%)</code>입니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[중·응용] EP.11 응용",
    "stemHtml": "FIFO 대기열에 고객 A(도착 <code>t = 2.0</code>), B(도착 <code>t = 5.0</code>), C(도착 <code>t = 7.5</code>)가 순서대로 대기 중이다. 현재 시각 <code>t = 11.0</code>에 <code>depart</code>가 호출되었을 때, 새로 봉사를 시작하는 고객의 대기시간 <code>delay</code>와 남은 대기열 길이 <code>queue</code>는?",
    "choices": [
      "<code>delay = 9.0, queue = 2</code>",
      "<code>delay = 3.5, queue = 2</code>",
      "<code>delay = 6.0, queue = 3</code>",
      "<code>delay = 9.0, queue = 3</code>"
    ],
    "answer": 0,
    "okMsg": "FIFO 선두인 A(t=2.0)가 봉사를 시작하므로 delay = 11.0 - 2.0 = 9.0, 남은 queue = 2명(B, C)!",
    "explanationHtml": "선입선출(FIFO) 원칙에 따라 가장 먼저 도착한 A가 대기열에서 빠져나가 봉사를 시작합니다. 대기시간은 <code>11.0 - 2.0 = 9.0</code>이고, 대기열에는 B, C 2명이 남습니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[워크북·코드] 5강 추적",
    "stemHtml": "다음은 5강 <strong>포식자-피식자(prey-predator)</strong> 모델에서 토끼 개체수 <code>r</code>을 1개월(<code>dt=1.0</code>) 갱신하는 C 코드이다. <code>r=500, rmax=1000, f=10</code>일 때 갱신 후 <code>r</code> 값은?<pre class=\"code-snippet\">double dr = (2.0 * r * (1.0 - r / rmax)\n            - 15.0 * f * (r / rmax)) * dt;\nr = r + dr;</pre>",
    "choices": [
      "925.0",
      "850.0",
      "1000.0",
      "425.0"
    ],
    "answer": 0,
    "okMsg": "증가항 2×500×0.5=500, 포식항 15×10×0.5=75 → dr=425 → r=925.0!",
    "explanationHtml": "<code>r/rmax = 0.5</code>이므로 번식항은 <code>2.0 × 500 × (1 - 0.5) = 500</code>, 여우 포식항은 <code>15.0 × 10 × 0.5 = 75</code>입니다. 따라서 <code>dr = 500 - 75 = 425</code>이고 갱신 후 <code>r = 500 + 425 = 925.0</code>입니다."
  },
  {
    "source": "[워크북·코드] 4강 추적",
    "stemHtml": "다음 단일 주유소 고정시간증분(1분 단위) C 코드에서 초기값이 <code>tpump=2, queue=1, totque=0</code>이고, 3분 동안 도착 여부 <code>arrived</code>가 차례로 <code>1, 0, 1</code>(신규 봉사시간 <code>3</code>분 고정)일 때 3분 종료 직후 <code>(tpump, queue, totque)</code>는?<pre class=\"code-snippet\">for (int t = 1; t &lt;= 3; t++) {\n    if (arrived[t]) queue++;\n    if (tpump &gt; 0) tpump--;\n    if (tpump == 0 &amp;&amp; queue &gt; 0) {\n        queue--;\n        tpump = 3;\n    }\n    totque += queue;\n}</pre>",
    "choices": [
      "(1, 2, 4)",
      "(2, 2, 5)",
      "(2, 1, 4)",
      "(3, 1, 5)"
    ],
    "answer": 1,
    "okMsg": "t=1:(1,2,2) → t=2:(3,1,3) → t=3:(2,2,5)!",
    "explanationHtml": "<code>t=1</code>: 도착→<code>q=2</code>, <code>tpump=1</code>, <code>totque=2</code>.<br><code>t=2</code>: 미도착→<code>q=2</code>, <code>tpump=0</code>→봉사개시(<code>q=1, tpump=3</code>), <code>totque=3</code>.<br><code>t=3</code>: 도착→<code>q=2</code>, <code>tpump=2</code>, <code>totque=5</code>. 최종 <strong>(2, 2, 5)</strong>입니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[워크북·코드] 6강 추적",
    "stemHtml": "다음 복수창구(주유대 <code>n_pumps = 2</code>) 시뮬레이션 C 코드에서 <code>tlimit = 120</code>분 실행 후 <code>totbusy = 144</code>가 누적되었다. 주유대 평균 이용률 <code>util</code>은?<pre class=\"code-snippet\">for (int i = 0; i &lt; n_pumps; i++) {\n    if (tpump[i] &gt; 0) {\n        totbusy++;\n        tpump[i]--;\n    }\n}\n/* 종료 후 */\ndouble util = (double)totbusy / (n_pumps * tlimit);</pre>",
    "choices": [
      "0.40 (40%)",
      "0.50 (50%)",
      "0.60 (60%)",
      "1.20 (120%)"
    ],
    "answer": 2,
    "okMsg": "util = 144 / (2 × 120) = 144 / 240 = 0.60 (60%)!",
    "explanationHtml": "2개 창구가 120분 동안 제공할 수 있는 최대 가동시간 합은 <code>2 × 120 = 240</code>분입니다. 따라서 평균 창구 이용률은 <code>144 / 240 = 0.60 (60%)</code>입니다.",
    "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "[워크북·코드] 7강 추적",
    "stemHtml": "단일/다중 주유소 시뮬레이션 종료 보고서 코드에서 <code>tlimit = 240</code>분, 누적 대기행렬 합 <code>totque = 360</code>(대·분)일 때 <code>aveque</code>의 값과 물리적 의미로 옳은 것은?<pre class=\"code-snippet\">double aveque = (double)totque / tlimit;</pre>",
    "choices": [
      "0.67 — 주유소 창구의 평균 유휴 비율",
      "1.50 — 고객 1명이 주유하는 평균 봉사시간(분)",
      "360.0 — 시뮬레이션 동안 도착한 총 차량 수",
      "1.50 — 단위 시점당 대기행렬에 서 있는 평균 차량 수(대)"
    ],
    "answer": 3,
    "okMsg": "aveque = 360 / 240 = 1.50대 (시간평균 대기행렬 길이)!",
    "explanationHtml": "<code>totque</code>는 매 단위시간마다 대기열 길이 <code>queue</code>를 누적한 값(대·분)이므로, 이를 총 시뮬레이션 시간 <code>tlimit = 240</code>으로 나눈 <code>aveque = 1.50</code>은 <strong>평균 대기행렬 길이(대)</strong>를 의미합니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[워크북·코드] 9강 추적",
    "stemHtml": "다음은 9강 다음사건 이산사건 시뮬레이션의 <code>timing()</code>과 <code>depart()</code> 일부이다. 대기열이 비어 서버가 유휴(<code>status = 0</code>)로 바뀔 때 <code>tne[2] = 1.0e+30;</code>을 대입하는 이유로 가장 옳은 것은?<pre class=\"code-snippet\">/* depart() 내 */\nif (queue == 0) {\n    status = 0;\n    tne[2] = 1.0e+30;\n}\n/* timing() 내 */\nif (tne[1] &lt;= tne[2]) { next_event = 1; time = tne[1]; }\nelse                  { next_event = 2; time = tne[2]; }</pre>",
    "choices": [
      "예정된 출발 사건이 없으므로 다음사건 비교(tne[1] <= tne[2])에서 출발 사건이 선택되지 않도록 무한대 시각으로 설정하기 위해서이다.",
      "시뮬레이션 시계 time을 즉시 1.0e+30으로 점프시켜 프로그램을 종료하기 위해서이다.",
      "고객 도착 간격을 지수분포 대신 상수 1.0e+30으로 고정하기 위해서이다.",
      "배열 인덱스 오버플로를 방지하기 위해 tne[1]을 삭제하기 위해서이다."
    ],
    "answer": 0,
    "okMsg": "유휴 상태에는 출발 사건이 없으므로 무한대(1.0e+30)를 넣어 도착 사건이 선택되게 함!",
    "explanationHtml": "<code>tne[1]</code>은 다음 도착시각, <code>tne[2]</code>는 다음 출발시각입니다. 서버가 비면 출발 사건이 존재하지 않으므로 <code>tne[2] = 1.0e+30</code>(사실상 ∞)을 넣어 <code>timing()</code>이 반드시 도착 사건을 선택하도록 만듭니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[워크북·코드] 9강 추적",
    "stemHtml": "다음사건 이산사건 시뮬레이션에서 사건 발생 직전 상태가 <code>tlast = 4.0</code>, <code>queue = 3</code>, <code>totque = 12.0</code>이었고, 새 사건이 <code>time = 9.5</code>에 발생해 아래 코드가 실행되었다. 실행 직후 <code>totque</code>와 <code>tlast</code>의 값은?<pre class=\"code-snippet\">double time_since_last = time - tlast;\ntlast = time;\ntotque += queue * time_since_last;</pre>",
    "choices": [
      "totque = 16.5,  tlast = 4.0",
      "totque = 28.5,  tlast = 9.5",
      "totque = 28.5,  tlast = 4.0",
      "totque = 40.5,  tlast = 9.5"
    ],
    "answer": 1,
    "okMsg": "Δt = 9.5 - 4.0 = 5.5 → 12.0 + 3×5.5 = 28.5, tlast = 9.5!",
    "explanationHtml": "직전 사건 시각 <code>tlast = 4.0</code>부터 현재 시각 <code>time = 9.5</code>까지 <code>5.5</code> 동안 <code>queue = 3</code>이 유지되었으므로 면적 <code>3 × 5.5 = 16.5</code>가 더해져 <code>totque = 28.5</code>, <code>tlast = 9.5</code>가 됩니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[워크북·계산] 6강 계산",
    "stemHtml": "도착률 <code>λ = 12명/시간</code>, 서비스율 <code>μ = 15명/시간</code>인 <strong>M/M/1</strong> 대기행렬 시스템의 정상상태에서 평균 대기열 고객 수 <code>L_q</code>와 평균 대기열 대기시간 <code>W_q</code>(분)는?",
    "choices": [
      "L_q = 4.0명,  W_q = 20분",
      "L_q = 2.4명,  W_q = 12분",
      "L_q = 3.2명,  W_q = 16분",
      "L_q = 3.2명,  W_q = 20분"
    ],
    "answer": 2,
    "okMsg": "ρ=0.8 → Lq = 0.64/0.2 = 3.2명, Wq = 3.2/12시간 = 16분!",
    "explanationHtml": "이용률 <code>ρ = λ/μ = 12/15 = 0.8</code>입니다.<br>• <code>L_q = ρ²/(1-ρ) = 0.64/0.2 = 3.2명</code><br>• <code>W_q = L_q/λ = 3.2/12시간 = 3.2 × 5 = 16분</code> (참고: <code>L = 4명, W = 20분</code>).",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[워크북·계산] 6강 계산",
    "stemHtml": "이용률 <code>ρ = 0.6</code>인 정상상태 <strong>M/M/1</strong> 시스템에서 ① 시스템이 완전히 비어 있을 확률 <code>P_0</code>와 ② 시스템 내 고객이 정확히 2명일 확률 <code>P_2</code>의 조합으로 옳은 것은?",
    "choices": [
      "P_0 = 0.6,  P_2 = 0.216",
      "P_0 = 0.4,  P_2 = 0.360",
      "P_0 = 0.6,  P_2 = 0.144",
      "P_0 = 0.4,  P_2 = 0.144"
    ],
    "answer": 3,
    "okMsg": "P_0 = 1 - 0.6 = 0.4, P_2 = (1 - 0.6)×0.6² = 0.144!",
    "explanationHtml": "M/M/1 정상상태 확률 공식 <code>P_n = (1-ρ)ρ^n</code>을 적용하면 <code>P_0 = 1 - 0.6 = 0.4</code>, <code>P_2 = 0.4 × 0.36 = 0.144</code>입니다."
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
    "explanationHtml": "의사난수의 4대 필수 조건은 ① <strong>반복발생 가능</strong> ② <strong>독립성(무상관)</strong> ③ <strong>고속 발생</strong> ④ <strong>[0,1) 일양분포</strong>입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "난수는 앞선 숫자가 다음 숫자에 영향을 주지 않는 <strong>상호 독립성</strong>을 만족해야 합니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "구간 수가 <code>k = 100</code>이므로 자유도는 <code>k - 1 = 99</code>입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "총 난수 <code>n = 6000</code>, 구간 수 <code>k = 100</code>이므로 각 구간 기대 빈도는 <code>6000 / 100 = 60</code>입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "난수 2개씩 묶어 2차원 좌표 1개를 만드므로 쌍의 총 개수는 <code>6000 / 2 = 3000</code>개이고, 100구간 기대값은 <code>3000 / 100 = 30</code>입니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "<strong>Run-up(Runs) 검정</strong>은 난수열의 증가·감소 패턴(런)을 분석해 독립성을 검정합니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "<code>O_i ≈ n/k</code>일수록 <code>χ²</code> 값이 작아지며, 유의수준 임계치 이하이면 일양성 검정을 통과합니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "<code>χ²</code> 검정은 구간 빈도 기반(대표본), K-S 검정은 누적분포함수 최대 오차 기반(소표본 가능)의 일양성 검정입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "상승 런 <code>(+,+)</code>, 하강 런 <code>(-,-)</code>, 상승 런 <code>(+)</code>로 총 <strong>3개</strong>의 런이 존재합니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "K-S 검정은 <code>D = max |F_n(x) - F(x)|</code>를 이용하므로 구간 설정에 따른 왜곡이 없고 소표본에 유리합니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "자유도 <code>10 - 1 = 9</code>, 기대값 <code>1000 / 10 = 100</code>입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "누적분포함수의 역함수를 직접 구해 일양난수 <code>U</code>를 대입하는 기법이 <strong>역변환법(Inverse Transform Method)</strong>입니다.",
    "explainDiagram": "sim_inverse_transform"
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
    "explanationHtml": "분포가 동일하므로 뺄셈 연산을 하나 줄여 <code>x = -m · ln(U)</code>(단, <code>U > 0</code>)로 효율적으로 계산합니다.",
    "explainDiagram": "sim_inverse_transform"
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
    "explanationHtml": "중심극한정리를 이용해 <code>U[0,1)</code> 12개를 더해 6을 빼면 표준정규분포 <code>N(0,1)</code>에 근사하는 것이 대표적인 결합(회선)법입니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "표준정규변수 <code>Z</code>에 표준편차 <code>σ</code>를 곱하고 평균 <code>μ</code>를 더해 <code>N(μ, σ²)</code>을 생성합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "<strong>Box-Muller 변환</strong>은 두 일양난수를 극좌표 변환해 정확히 독립인 표준정규난수 쌍을 만들어 냅니다.",
    "explainDiagram": "sim_montecarlo"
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
    "explanationHtml": "구간 폭 <code>(b - a)</code>에 <code>U</code>를 곱하고 시작점 <code>a</code>를 더합니다.",
    "explainDiagram": "sim_inverse_transform"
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
    "explanationHtml": "<code>ln(e^-2) = -2</code>이므로 <code>-5 × (-2) = 10</code>분입니다.",
    "explainDiagram": "sim_inverse_transform"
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
    "source": "[상·심화] EP.11 심화",
    "stemHtml": "<code>arrive</code> 루틴의 <code>else</code>(창구 바쁨) 블록에서 개발자가 실수로 <code>queue = queue + 1;</code>을 먼저 실행한 <strong>뒤에</strong> <code>totque = totque + queue * (time - tlast);</code>를 작성했다. 이 버그가 최종 출력 <code>aveque</code>에 미치는 영향은?",
    "choices": [
      "실제 평균 대기열 길이보다 항상 과소 추정된다.",
      "<code>depart</code>에서 상쇄되므로 최종 <code>aveque</code>는 정확하다.",
      "도착 직전 구간 <code>[tlast, time]</code>의 대기 인원이 실제보다 1명 많게 적분되어 <code>aveque</code>가 과대 추정된다.",
      "창구 이용률 <code>util</code>만 0으로 변하고 <code>aveque</code>는 영향이 없다."
    ],
    "answer": 2,
    "okMsg": "상태 변경 후 면적을 계산하면 직전 구간에 새 인원(+1)이 소급 적용되어 과대 계상됩니다!",
    "explanationHtml": "직전 구간 <code>[tlast, time]</code> 동안 실제로는 <code>queue</code>명이 대기했으나 <code>queue + 1</code>을 곱하게 되므로, 매 대기 도착마다 <code>1 × (time - tlast)</code>만큼 면적이 초과 누적되어 <code>aveque</code>가 과대 추정됩니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[상·심화] EP.11 심화",
    "stemHtml": "<code>arrive</code>에는 <code>tlast = time</code>이 정상 구현되었으나 <code>depart</code>에서 <code>tlast = time</code> 갱신을 누락했다. <code>t = 2</code>에 도착 후 <code>queue = 2</code>가 되었고(<code>tlast = 2</code>), <code>t = 5</code>에 출발하여 <code>queue = 1</code>로 줄었으며(<code>tlast</code> 미갱신), <code>t = 9</code>에 다음 도착이 발생했다. <code>t = 9</code> 시점에 잘못 누적되는 구간 면적 오차(버그값 − 실제값)는?",
    "choices": [
      "<code>-3</code> (3만큼 과소 계산)",
      "<code>0</code> (오차 없음)",
      "<code>+6</code> (6만큼 과대 계산)",
      "<code>+3</code> (3만큼 과대 계산)"
    ],
    "answer": 3,
    "okMsg": "실제 [5, 9] 면적은 1×4=4인데 tlast=2가 남아 1×(9-2)=7이 더해져 +3 과대 계산됩니다!",
    "explanationHtml": "<code>t = 5</code> 출발 시 <code>tlast</code>가 5로 갱신되지 않아 2로 남아 있으므로, <code>t = 9</code> 도착 시 구간 <code>[5, 9]</code>의 면적 <code>1 × (9 - 5) = 4</code> 대신 <code>1 × (9 - 2) = 7</code>이 누적되어 <strong>+3</strong>의 중복 적분 오차가 발생합니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "Arena, SIMAN, GPSS 같은 프로세스 지향 시뮬레이션 전용언어에서 고객(개체)이 창구 자원을 할당받아 봉사를 수행한 뒤 반납하는 표준 3단계 블록 시퀀스는?",
    "choices": [
      "<code>SEIZE - DELAY - RELEASE</code>",
      "<code>INIT - TIMING - REPORT</code>",
      "<code>CREATE - SORT - MERGE</code>",
      "<code>PUSH - POP - FREE</code>"
    ],
    "answer": 0,
    "okMsg": "자원 점유(SEIZE) → 봉사 지연(DELAY) → 자원 반납(RELEASE)이 프로세스 지향의 핵심 3단계입니다!",
    "explanationHtml": "프로세스 지향 언어에서는 개체가 자원을 점유(<code>SEIZE</code>), 봉사 시간만큼 체류(<code>DELAY</code>), 완료 후 반납(<code>RELEASE</code>)하는 블록 흐름으로 대기행렬을 직관적으로 표현합니다."
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "초기 대표적 이산사건 시뮬레이션 전용언어인 <strong>GPSS</strong>(General Purpose Simulation System)가 채택한 핵심 모델링 관점은?",
    "choices": [
      "연속 미분방정식 지향(Continuous Differential)",
      "선형계획법 최적화 지향(LP-oriented)",
      "프로세스(트랜잭션 흐름) 지향(Process-oriented)",
      "객체지향 그래픽 셰이더 전용"
    ],
    "answer": 2,
    "okMsg": "GPSS는 트랜잭션(개체)이 GENERATE→SEIZE→ADVANCE→RELEASE→TERMINATE 블록을 통과하는 프로세스 지향 언어입니다!",
    "explanationHtml": "GPSS는 시스템을 통과하는 개체(Transaction)의 생애주기 흐름을 블록 다이어그램으로 기술하는 대표적인 <strong>프로세스 지향</strong> 시뮬레이션 언어입니다."
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "시뮬레이션 전용언어(Arena, AweSim, ProModel 등)가 범용언어(C, Java)와 비교해 기본적으로 자동 제공하는 기능으로 <strong>가장 거리가 먼</strong> 것은?",
    "choices": [
      "내부 사건 목록(FEL) 관리 및 시뮬레이션 시계 자동 전진",
      "운영체제 커널 드라이버 및 하드웨어 펌웨어 직접 컴파일",
      "대기열 길이·이용률·대기시간 등 통계 자동 수집 및 요약 보고서",
      "다양한 확률분포(지수, 정규, 삼각 등) 난수·변량 생성기"
    ],
    "answer": 1,
    "okMsg": "전용언어는 시계 전진·확률변량·통계 수집·애니메이션을 자동 제공하지만, 저수준 OS 커널 개발용은 아닙니다!",
    "explanationHtml": "시뮬레이션 전용언어는 시뮬레이션 공통 구조(사건 스케줄링, 큐 관리, 확률분포 생성, 통계 출력, 애니메이션)를 내장해 모델링 생산성을 극대화합니다."
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "<strong>사건 지향(Event-oriented)</strong> 모델링과 <strong>프로세스 지향(Process-oriented)</strong> 모델링의 차이를 가장 바르게 설명한 것은?",
    "choices": [
      "사건 지향은 고정시간법만 사용하고, 프로세스 지향은 가변시간법만 사용한다.",
      "사건 지향은 확률변수를 쓰지 못하고, 프로세스 지향만 확률변수를 쓴다.",
      "프로세스 지향은 C언어로만 구현할 수 있고, 사건 지향은 Arena로만 구현한다.",
      "사건 지향은 상태가 바뀌는 개별 사건 루틴(arrive, depart 등)을 작성하고, 프로세스 지향은 개체가 시스템을 통과하는 전체 흐름을 작성한다."
    ],
    "answer": 3,
    "okMsg": "사건 지향 = 사건별 상태 전이 루틴 작성 / 프로세스 지향 = 개체의 생애주기 흐름 작성!",
    "explanationHtml": "사건 지향은 시스템 관점에서 각 사건 발생 시 상태 변화를 코딩하는 반면, 프로세스 지향은 고객(개체) 관점에서 입장~퇴장까지의 경로와 자원 사용을 기술합니다."
  },
  {
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "SIMAN(Arena의 기반 언어)에서 <strong>모델 프레임(Model Frame)</strong>과 <strong>실험 프레임(Experiment Frame)</strong>을 분리하여 구성할 때 얻는 가장 큰 이점은?",
    "choices": [
      "시스템 논리 구조(모델)를 건드리지 않고도 자원 수, 도착률, 실행 시간 등 실험 조건만 바꿔 다양한 대안을 빠르게 실험할 수 있다.",
      "난수 생성 없이 결정적 결과만 출력할 수 있다.",
      "프로그래밍 없이 실제 하드웨어 센서를 자동 제작할 수 있다.",
      "모든 연속형 미분방정식을 해석적 적분으로 자동 변환한다."
    ],
    "answer": 0,
    "okMsg": "논리 구조(Model)와 실험 파라미터(Experiment)를 분리하면 대안 시나리오 실험이 매우 간편합니다!",
    "explanationHtml": "SIMAN은 시스템의 논리적 흐름을 정의하는 Model Frame과 자원 용량·통계 수집·반복 횟수 등을 지정하는 Experiment Frame을 분리해 모델 재사용성과 실험 효율을 높입니다."
  },
  {
    "source": "[중·응용] EP.12 응용",
    "stemHtml": "Arena의 <code>Process</code> 모듈에서 은행 고객이 창구 직원 1명을 배정받아 5분간 업무를 처리한 뒤 직원을 반납하는 단일 단계 프로세스를 모델링할 때 선택해야 할 <code>Action</code> 옵션은?",
    "choices": [
      "<code>Delay</code>",
      "<code>Seize Delay</code>",
      "<code>Seize Delay Release</code>",
      "<code>Delay Release</code>"
    ],
    "answer": 2,
    "okMsg": "자원 배정(Seize) + 업무 처리(Delay) + 반납(Release)을 한 번에 처리하는 Seize Delay Release!",
    "explanationHtml": "<code>Delay</code>는 자원 점유 없이 시간만 소비할 때 쓰며, 자원을 점유해 봉사한 뒤 즉시 반납하는 단일 창구 업무에는 <code>Seize Delay Release</code>를 사용합니다."
  },
  {
    "source": "[중·응용] EP.12 응용",
    "stemHtml": "한 기업이 \"자체 개발한 비표준 C++ 최적화 라이브러리와 직접 연동하고, 초고속 대용량 실행 성능 및 맞춤형 보고서 포맷이 최우선\"인 시뮬레이션 프로젝트를 추진하려 한다. 가장 적절한 언어 선택은?",
    "choices": [
      "스프레드시트 수식 — 대용량 이산사건 스케줄링에 최적",
      "GPSS 전용언어 — C++ 라이브러리와 자동 바이너리 호환",
      "제조 전용 애니메이션 도구 — 코드 수정 없이 커널 최적화 가능",
      "범용언어(C/C++, Java 등) — 높은 융통성, 기존 시스템 통합 용이성, 실행 효율 확보"
    ],
    "answer": 3,
    "okMsg": "고도의 융통성·외부 라이브러리 연동·맞춤형 제어가 최우선이면 범용언어(C/C++, Java)가 유리합니다!",
    "explanationHtml": "전용언어는 빠른 모델링에 강점이 있지만 비표준 로직, 외부 라이브러리 긴밀 연동, 보고서 자유도 면에서는 범용언어가 훨씬 높은 융통성을 제공합니다."
  },
  {
    "source": "[중·응용] EP.12 응용",
    "stemHtml": "단일 서버(용량 1)를 사용하는 프로세스 지향 모델 <code>CREATE(매 5분마다 도착) → SEIZE(Server, 1) → DELAY(고정 8분) → RELEASE(Server, 1) → DISPOSE</code>에서 첫 개체가 <code>t = 0</code>에 도착했다. <strong>3번째 개체(<code>t = 10</code> 도착)</strong>가 <code>SEIZE</code>를 통과해 봉사를 시작하는 시각은?",
    "choices": [
      "<code>t = 10</code>",
      "<code>t = 16</code>",
      "<code>t = 13</code>",
      "<code>t = 24</code>"
    ],
    "answer": 1,
    "okMsg": "1번[0~8], 2번[8~16] 봉사 후 t=16에 서버 반납 → 3번 개체는 t=16에 SEIZE 통과!",
    "explanationHtml": "1번째 개체가 <code>[0, 8]</code> 동안 서버를 점유하고 <code>t = 8</code>에 반납합니다. <code>t = 5</code>에 도착해 기다리던 2번째 개체가 <code>[8, 16]</code> 동안 점유 후 <code>t = 16</code>에 반납하므로, <code>t = 10</code>에 도착한 3번째 개체는 <strong><code>t = 16</code></strong>에 봉사를 시작합니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[상·심화] EP.12 심화",
    "stemHtml": "사용자가 Arena나 GPSS 같은 프로세스 지향 전용언어로 <code>SEIZE - DELAY - RELEASE</code> 블록만 배치했을 때, 내부 시뮬레이션 엔진이 실제로 시간을 전진시키고 다수 개체를 병행 처리하는 원리로 올바른 것은?",
    "choices": [
      "내부적으로는 이산사건 스케줄러(FEL)가 각 개체의 <code>DELAY</code> 종료 시각 등을 재개 사건으로 등록하고 가장 이른 사건 시각으로 시계를 점프시킨다.",
      "개체마다 운영체제 물리 CPU 코어를 1개씩 영구 할당해 실시간으로 대기한다.",
      "매 0.001초마다 고정시간 루프를 돌며 모든 블록을 전수 스캔한다.",
      "모든 개체가 직렬로 1명씩 완전히 끝난 뒤에야 다음 개체를 생성한다."
    ],
    "answer": 0,
    "okMsg": "프로세스 지향 언어도 내부 커널은 미래 사건 목록(FEL) 기반의 이산사건 스케줄러로 동작합니다!",
    "explanationHtml": "프로세스 지향은 사용자에게 직관적인 추상화를 제공할 뿐, 엔진 내부에서는 각 개체의 지연 종료·도착 시점을 사건 목록(FEL)에 등록해 가변시간으로 점프하는 이산사건 커널이 구동됩니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[상·심화] EP.12 심화",
    "stemHtml": "프로세스 지향 모델에서 개체가 <code>SEIZE(Machine_1)</code> 후 조건 분기(<code>Decide</code>)를 거치는데, 불량 판정 경로에 실수로 <code>RELEASE(Machine_1)</code> 없이 바로 <code>DISPOSE</code>를 연결했다. 첫 불량 개체가 발생한 직후 시스템에 나타나는 현상은?",
    "choices": [
      "<code>DISPOSE</code>가 모든 자원을 자동 반납하므로 정상 동작한다.",
      "<code>Machine_1</code>이 반납되지 않은 영구 점유(자원 누수/교착) 상태가 되어 이후 도착하는 모든 개체가 대기열에 무한히 쌓인다.",
      "<code>Machine_1</code>의 처리 속도가 2배 빨라진다.",
      "시뮬레이션 시계가 0으로 초기화된다."
    ],
    "answer": 1,
    "okMsg": "SEIZE와 RELEASE 짝이 어긋나면 자원이 영구 고갈(Resource Leak)되어 대기열이 폭발합니다!",
    "explanationHtml": "프로세스 지향 모델에서 <code>SEIZE</code>한 자원을 <code>RELEASE</code>하지 않고 개체를 소멸시키면(또는 별도 경로로 빼내면) 자원 가용 용량이 영구히 잠겨 후속 개체들이 무한 대기하는 치명적 모델링 버그가 발생합니다."
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "컴퓨터가 선형합동법 등 수학적 알고리즘으로 생성하는 난수를 진난수(True Random)가 아니라 <strong>의사난수(Pseudo-random Number)</strong>라고 부르는 이유는?",
    "choices": [
      "출력값이 항상 정수이기 때문이다.",
      "생성 속도가 너무 느려 실시간 시뮬레이션에 쓸 수 없기 때문이다.",
      "컴퓨터 CPU에서는 소수점 계산이 불가능하기 때문이다.",
      "결정적 수식에 의해 생성되어 초기값(시드)이 같으면 동일한 수열이 재현되지만, 통계적 검정에서는 난수처럼 행동하기 때문이다."
    ],
    "answer": 3,
    "okMsg": "결정적 알고리즘이라 시드가 같으면 재현되지만 통계적으로 무작위성을 띠므로 의사난수라 합니다!",
    "explanationHtml": "의사난수 생성기(PRNG)는 결정적 점화식으로 수열을 만들므로 진정한 우연은 아니지만, 일양성과 독립성 등 통계적 난수 성질을 만족합니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "시뮬레이션 실험에서 의사난수 생성기의 <strong>시드(Seed) 고정에 의한 재현성(Reproducibility)</strong>이 단점이 아니라 필수적인 장점으로 평가되는 이유는?",
    "choices": [
      "시드를 고정하면 난수 생성기의 주기가 무한대가 되기 때문이다.",
      "프로그램 디버깅이 쉬워지고, 두 대안 시스템을 동일한 난수 조건에서 공정하게 비교 실험할 수 있기 때문이다.",
      "시드를 고정하면 일양성 검정을 생략할 수 있기 때문이다.",
      "시드를 고정하면 CPU 메모리 사용량이 0이 되기 때문이다."
    ],
    "answer": 1,
    "okMsg": "동일 시드로 버그를 재현해 디버깅하고, 대안 모델 간 공정 비교(공통난수 등)를 수행할 수 있습니다!",
    "explanationHtml": "재현성이 있어야 오류 발생 상황을 똑같이 재연해 디버깅할 수 있으며, 서로 다른 시스템 대안을 같은 입력 난수열로 비교하여 실험 오차를 줄일 수 있습니다."
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "선형합동법(LCG) 점화식 <code>X_i = (a X_{i-1} + c) mod m</code>에서 각 기호의 명칭이 바르게 연결된 것은?",
    "choices": [
      "<code>a</code>: 법(Modulus), <code>c</code>: 승수(Multiplier), <code>m</code>: 증분(Increment)",
      "<code>a</code>: 증분(Increment), <code>c</code>: 초기값(Seed), <code>m</code>: 주기(Period)",
      "<code>a</code>: 승수(Multiplier), <code>c</code>: 증분(Increment), <code>m</code>: 법(Modulus)",
      "<code>a</code>: 초기값(Seed), <code>c</code>: 법(Modulus), <code>m</code>: 승수(Multiplier)"
    ],
    "answer": 2,
    "okMsg": "a = 승수(multiplier), c = 증분(increment), m = 법(modulus), X_0 = 초기값(seed)!",
    "explanationHtml": "선형합동법 <code>X_i = (a X_{i-1} + c) mod m</code>에서 <code>a</code>는 승수, <code>c</code>는 증분, <code>m</code>은 법(나누는 수)입니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "증분 <code>c = 0</code>인 <strong>승산식 합동법</strong> <code>X_i = (a X_{i-1}) mod m</code>에서 초기값 <code>X_0 = 0</code>을 절대 사용하면 안 되는 이유는?",
    "choices": [
      "<code>X_1 = X_2 = … = 0</code>이 되어 0만 영구히 반복 출력된다.",
      "나눗셈 0 오류가 발생해 프로그램이 즉시 강제 종료된다.",
      "주기가 <code>m + 1</code>로 초과되어 오버플로가 난다.",
      "음수 난수가 교대로 출력된다."
    ],
    "answer": 0,
    "okMsg": "c = 0일 때 X_0 = 0이면 곱해도 계속 0이므로 난수열이 0에 고착(퇴화)됩니다!",
    "explanationHtml": "승산식 합동법에서는 <code>X_0 = 0</code>이면 <code>(a × 0) mod m = 0</code>이 반복되므로 반드시 0이 아닌 시드(보통 <code>m</code>과 서로소인 값)를 선택해야 합니다."
  },
  {
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "실무 시뮬레이션용 선형합동법 생성기에서 법(Modulus) <code>m</code>을 <code>2^31 - 1</code>처럼 매우 큰 값으로 설정하는 주된 이유는?",
    "choices": [
      "<code>m</code>이 클수록 시드 <code>X_0</code>를 입력하지 않아도 되기 때문이다.",
      "<code>m</code>이 클수록 <code>U_i = X_i / m</code>의 값이 1보다 커지기 때문이다.",
      "<code>m</code>이 작으면 중앙이승법으로 자동 전환되기 때문이다.",
      "최대 주기가 <code>m</code> 이하로 제한되므로, 시뮬레이션 도중 난수열이 반복되지 않도록 충분히 긴 주기와 높은 해상도를 확보하기 위해서이다."
    ],
    "answer": 3,
    "okMsg": "LCG의 주기는 최대 m이므로, 긴 주기와 촘촘한 [0,1) 구간 분할을 위해 m을 매우 크게 잡습니다!",
    "explanationHtml": "선형합동법의 주기는 최대 <code>m</code>(승산식은 최대 <code>m - 1</code>)을 넘을 수 없으므로, 대규모 시뮬레이션에서는 <code>2^31 - 1</code> 같은 거대한 <code>m</code>을 사용해 주기 반복을 방지합니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[중·응용] EP.13 응용",
    "stemHtml": "4자리 초기값 <code>X_0 = 1234</code>에 폰 노이만의 <strong>중앙이승법(Mid-square Method)</strong>을 1회 적용할 때(8자리 표기 후 중앙 4자리 추출), 생성되는 <code>X_1</code>과 일양난수 <code>U_1</code>은?",
    "choices": [
      "<code>X_1 = 1522, U_1 = 0.1522</code>",
      "<code>X_1 = 5227, U_1 = 0.5227</code>",
      "<code>X_1 = 2275, U_1 = 0.2275</code>",
      "<code>X_1 = 2756, U_1 = 0.2756</code>"
    ],
    "answer": 1,
    "okMsg": "1234² = 1,522,756 → 8자리 '01522756'의 중앙 4자리는 5227 → U_1 = 0.5227!",
    "explanationHtml": "<code>1234² = 1522756</code>을 8자리로 맞추면 <code>01<strong>5227</strong>56</code>입니다. 앞뒤 2자리씩을 버리고 중앙 4자리를 취하면 <code>X_1 = 5227</code>, <code>U_1 = 0.5227</code>이 됩니다."
  },
  {
    "source": "[중·응용] EP.13 응용",
    "stemHtml": "혼합합동법 <code>X_i = (5 X_{i-1} + 1) mod 8</code>에서 초기값 <code>X_0 = 3</code>일 때, <code>X_1, X_2, X_3</code>의 값과 이 수열의 주기(Period)는?",
    "choices": [
      "<code>X_1 = 0, X_2 = 1, X_3 = 6</code>, 주기 = 8",
      "<code>X_1 = 0, X_2 = 1, X_3 = 6</code>, 주기 = 4",
      "<code>X_1 = 2, X_2 = 3, X_3 = 0</code>, 주기 = 2",
      "<code>X_1 = 7, X_2 = 4, X_3 = 5</code>, 주기 = 8"
    ],
    "answer": 0,
    "okMsg": "3 → 0 → 1 → 6 → 7 → 4 → 5 → 2 → 3! 0~7이 모두 한 번씩 나타나므로 최대 주기 8입니다!",
    "explanationHtml": "<code>X_1 = (15+1) mod 8 = 0</code>, <code>X_2 = (0+1) mod 8 = 1</code>, <code>X_3 = (5+1) mod 8 = 6</code>이며, 이어서 <code>7 → 4 → 5 → 2 → 3</code>으로 돌아오므로 주기는 <strong>8</strong>(최대 주기)입니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[중·응용] EP.13 응용",
    "stemHtml": "승산합동법 <code>X_i = (3 X_{i-1}) mod 7</code>에서 초기값 <code>X_0 = 2</code>일 때, <code>X_1, X_2, X_3</code>의 값과 이 수열의 주기는?",
    "choices": [
      "<code>X_1 = 6, X_2 = 4, X_3 = 5</code>, 주기 = 7",
      "<code>X_1 = 5, X_2 = 1, X_3 = 3</code>, 주기 = 6",
      "<code>X_1 = 6, X_2 = 4, X_3 = 5</code>, 주기 = 6",
      "<code>X_1 = 6, X_2 = 2, X_3 = 6</code>, 주기 = 2"
    ],
    "answer": 2,
    "okMsg": "2 → 6 → 4 → 5 → 1 → 3 → 2! 0을 제외한 6개 정수를 모두 순환하므로 주기 = 6(m-1)!",
    "explanationHtml": "<code>X_1 = 6 mod 7 = 6</code>, <code>X_2 = 18 mod 7 = 4</code>, <code>X_3 = 12 mod 7 = 5</code>, <code>X_4 = 1</code>, <code>X_5 = 3</code>, <code>X_6 = 2</code>로 주기는 <strong>6</strong>입니다. 승산합동법은 0을 거치지 않으므로 최대 주기가 <code>m - 1</code>입니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[상·심화] EP.13 심화",
    "stemHtml": "<strong>Hull-Dobell 정리</strong>에 따르면 혼합합동법 <code>X_i = (a X_{i-1} + c) mod m</code>이 최대 주기 <code>m</code>을 갖기 위해서는 ① <code>gcd(c, m) = 1</code>, ② <code>m</code>의 모든 소인수 <code>p</code>가 <code>a - 1</code>을 나눔, ③ <code>4 | m</code>이면 <code>4 | (a - 1)</code>을 모두 만족해야 한다. 다음 중 <strong>최대 주기 <code>m</code>을 달성하는</strong> 생성기는?",
    "choices": [
      "<code>X_i = (5 X_{i-1} + 2) mod 16</code>",
      "<code>X_i = (3 X_{i-1} + 5) mod 16</code>",
      "<code>X_i = (6 X_{i-1} + 7) mod 15</code>",
      "<code>X_i = (9 X_{i-1} + 5) mod 16</code>"
    ],
    "answer": 3,
    "okMsg": "9X + 5 (mod 16): gcd(5,16)=1, 2|(9-1), 4|(9-1) 세 조건을 모두 만족해 주기 16 달성!",
    "explanationHtml": "• <code>5X+2 (mod 16)</code>: <code>gcd(2,16)=2≠1</code> 탈락<br>• <code>3X+5 (mod 16)</code>: <code>4|16</code>인데 <code>a-1=2</code>가 4의 배수 아님 탈락<br>• <code>6X+7 (mod 15)</code>: <code>m=3×5</code>의 소인수 3이 <code>a-1=5</code>를 못 나눔 탈락<br>• <strong><code>9X+5 (mod 16)</code></strong>만 세 조건을 모두 만족해 최대 주기 16을 갖습니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[상·심화] EP.13 심화",
    "stemHtml": "선형합동법(LCG)으로 생성한 연속 난수를 <code>k</code>차원 점 <code>(U_i, U_{i+1}, …, U_{i+k-1})</code>으로 표현할 때 나타나는 구조적 한계(<strong>Marsaglia 효과</strong>)로 올바른 것은?",
    "choices": [
      "생성된 점들이 초입방체 공간에 균등하게 흩어지지 않고 소수의 평행한 초평면(격자 구조) 위에만 정렬된다.",
      "난수값이 항상 0.5 이상으로만 치우쳐 평균이 0.75가 된다.",
      "생성 속도가 지수적으로 느려져 1,000개 이상 생성할 수 없다.",
      "시드를 바꾸어도 항상 완전히 똑같은 난수열이 출력된다."
    ],
    "answer": 0,
    "okMsg": "LCG의 치명적 구조 결함인 Marsaglia 효과: 고차원 좌표가 소수의 평행 초평면 위에 격자 배열됩니다!",
    "explanationHtml": "Marsaglia(1968)는 선형합동법의 연속 <code>k</code>-튜플이 <code>k</code>차원 공간에서 소수의 평행 초평면(Hyperplanes) 위에 규칙적으로 배열됨을 증명했습니다. 이 때문에 현대 시뮬레이션에서는 Mersenne Twister나 PCG 같은 고차 생성기를 사용합니다."
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "난수 통계검정에서 귀무가설 <code>H_0</code>(\"난수열이 일양분포 및 독립성을 만족한다\")를 유의수준 <code>α = 0.05</code>로 검정할 때, <code>α = 0.05</code>의 정확한 통계적 의미는?",
    "choices": [
      "난수열의 5%가 0으로 출력될 확률",
      "실제로는 이상적인 난수열(<code>H_0</code> 참)인데도 표본의 우연 때문에 기각할 확률(제1종 오류의 최대 허용 한계)",
      "불량 난수열을 통과시킬 확률(제2종 오류)",
      "구간 개수 <code>k</code>를 5개로 제한해야 한다는 조건"
    ],
    "answer": 1,
    "okMsg": "유의수준 α = 0.05는 참인 귀무가설(좋은 난수)을 잘못 기각할 제1종 오류 확률이 5%임을 뜻합니다!",
    "explanationHtml": "유의수준 <code>α</code>는 귀무가설 <code>H_0</code>가 사실임에도 이를 기각하는 제1종 오류(Type I Error)의 확률 상한입니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "난수 검정 기법 중 <strong>포커 검정(Poker Test)</strong>의 수행 원리로 가장 알맞은 것은?",
    "choices": [
      "각 난수의 연속된 자릿수(예: 3자리 또는 5자리)에서 같은 숫자가 반복되는 패턴 조합(모두 다름, 원페어, 트리플 등)의 관측빈도를 이론 확률과 χ² 비교한다.",
      "난수를 오름차순 정렬해 이론 누적분포와의 최대 수직 거리를 측정한다.",
      "특정 구간 <code>[α, β]</code>에 속한 난수 사이의 간격 길이만 측정한다.",
      "인접한 두 난수의 차이 부호(+, -)가 바뀌는 횟수만 센다."
    ],
    "answer": 0,
    "okMsg": "포커 검정은 포커 패처럼 자릿수 중복 조합(모두 다름/원페어/트리플 등) 빈도를 이론값과 비교합니다!",
    "explanationHtml": "포커 검정은 난수의 자릿수들을 카드 패에 비유해 숫자 반복 패턴의 출현 빈도를 이론적 다항 확률과 χ² 검정으로 비교함으로써 자릿수 간 독립성을 점검합니다."
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "난수열에서 특정 부분구간 <code>[α, β]</code>에 속하는 숫자가 나타난 뒤, 다음으로 다시 같은 구간에 속하는 숫자가 등장할 때까지 <strong>사이에 끼어 있는 난수의 개수</strong> 분포를 검정하는 방법은?",
    "choices": [
      "중앙이승 검정",
      "포커 검정(Poker Test)",
      "Kolmogorov-Smirnov 검정",
      "간격 검정(Gap Test)"
    ],
    "answer": 3,
    "okMsg": "특정 구간 재등장 사이의 간격(Gap) 길이가 이론 기하분포와 일치하는지 검사하는 간격 검정(Gap Test)!",
    "explanationHtml": "간격 검정(Gap Test)은 특정 구간 <code>[α, β]</code>에 속하는 난수들 사이의 간격 길이(기하분포)가 이론 분포와 맞는지 검정해 난수의 군집(클러스터링) 여부를 탐지합니다."
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "난수열의 <strong>자기상관 검정(Autocorrelation Test)</strong>이 직접적으로 검증하려는 특성은?",
    "choices": [
      "난수열의 평균이 정확히 0.5인지 여부",
      "난수 생성기의 CPU 실행 속도",
      "일정 시차(lag <code>l</code>)만큼 떨어진 난수들 <code>U_i</code>와 <code>U_{i+l}</code> 사이에 선형적 상관관계가 존재하는지 여부",
      "난수열의 최댓값과 최솟값의 차이"
    ],
    "answer": 2,
    "okMsg": "자기상관 검정은 시차 l만큼 떨어진 난수 U_i와 U_{i+l} 간의 상관관계(독립성 위반)를 탐지합니다!",
    "explanationHtml": "자기상관 검정은 시차 <code>l</code>에서의 표본 자기상관계수 <code>ρ̂_{im}</code>이 0과 유의하게 다른지 <code>Z</code> 검정으로 확인하여 주기적 패턴이나 의존성을 찾아냅니다."
  },
  {
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "χ² 적합도 검정에서 검정통계량이 카이제곱 분포를 잘 근사하도록 하기 위해, 각 구간(계급)의 기대빈도 <code>E_i = n / k</code>에 대해 일반적으로 요구되는 기준은?",
    "choices": [
      "<code>E_i = 1</code>이 되도록 구간 수 <code>k</code>를 <code>n</code>과 같게 설정한다.",
      "<code>E_i ≥ 5</code> 이상이 되도록 표본 수 <code>n</code>을 충분히 확보하거나 구간을 적절히 설정한다.",
      "<code>E_i</code>가 반드시 소수(Prime Number)여야 한다.",
      "<code>E_i ≤ 3</code> 이하로 유지해야 자유도가 커진다."
    ],
    "answer": 1,
    "okMsg": "χ² 근사 정확도를 위해 모든 구간의 기대빈도 E_i ≥ 5(보통 n ≥ 5k)를 만족해야 합니다!",
    "explanationHtml": "기대빈도가 5 미만인 구간이 많으면 χ² 분포 근사가 부정확해지므로, <code>E_i = n/k ≥ 5</code>를 만족하도록 구간 수 <code>k</code>를 조절하거나 인접 구간을 합쳐야 합니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[중·응용] EP.14 응용",
    "stemHtml": "<code>n = 100</code>개의 난수를 <code>k = 5</code>개의 동일 구간으로 나누어 χ² 일양성 검정을 수행했더니 관측빈도가 <code>[18, 25, 17, 22, 18]</code>이었다. 기대빈도 <code>E_i = 20</code>일 때 산출되는 <strong>χ² 통계량 값</strong>과 유의수준 0.05(임계값 <code>χ²_{0.05, 4} = 9.488</code>)에서의 판정은?",
    "choices": [
      "<code>χ² = 2.30</code> → 귀무가설 채택(일양성 인정)",
      "<code>χ² = 4.60</code> → 귀무가설 채택(일양성 인정)",
      "<code>χ² = 11.50</code> → 귀무가설 기각(일양성 불합격)",
      "<code>χ² = 2.30</code> → 귀무가설 기각(일양성 불합격)"
    ],
    "answer": 0,
    "okMsg": "((−2)² + 5² + (−3)² + 2² + (−2)²) / 20 = 46 / 20 = 2.30 < 9.488 → 귀무가설 채택!",
    "explanationHtml": "<code>χ² = [(18-20)² + (25-20)² + (17-20)² + (22-20)² + (18-20)²] / 20 = (4 + 25 + 9 + 4 + 4) / 20 = 46 / 20 = <strong>2.30</strong></code>입니다. 임계값 <code>9.488</code>보다 작으므로 귀무가설을 기각하지 않습니다(일양성 통과).",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[중·응용] EP.14 응용",
    "stemHtml": "<code>N = 5</code>개의 난수를 오름차순으로 정렬한 결과가 <code>R_(1)=0.05, R_(2)=0.14, R_(3)=0.44, R_(4)=0.81, R_(5)=0.93</code>이다. <strong>Kolmogorov-Smirnov(K-S) 검정</strong>에서 <code>D^+ = max(i/N - R_(i))</code>, <code>D^- = max(R_(i) - (i-1)/N)</code>로 구한 검정통계량 <code>D = max(D^+, D^-)</code>의 값은?",
    "choices": [
      "<code>0.15</code>",
      "<code>0.21</code>",
      "<code>0.26</code>",
      "<code>0.44</code>"
    ],
    "answer": 2,
    "okMsg": "D^+ = max(0.15, 0.26, 0.16, -0.01, 0.07) = 0.26, D^- = 0.21 → D = 0.26!",
    "explanationHtml": "<code>i/5 = [0.20, 0.40, 0.60, 0.80, 1.00]</code>이므로 <code>D^+ = max(0.20-0.05, 0.40-0.14, 0.60-0.44, 0.80-0.81, 1.00-0.93) = 0.26</code>이고, <code>D^- = max(0.05-0, 0.14-0.20, 0.44-0.40, 0.81-0.60, 0.93-0.80) = 0.21</code>입니다. 따라서 <code>D = max(0.26, 0.21) = <strong>0.26</strong></code>입니다."
  },
  {
    "source": "[중·응용] EP.14 응용",
    "stemHtml": "난수열 <code>0.41, 0.68, 0.89, 0.94, 0.74, 0.31, 0.25, 0.82</code>에 대해 이론 평균 <code>0.5</code>를 기준으로 이상이면 <code>+</code>, 미만이면 <code>-</code>로 변환하는 <strong>평균 상하 런(Runs Above/Below the Mean) 검정</strong>을 수행할 때, 부호열과 총 런(Run)의 개수는?",
    "choices": [
      "<code>- + + + - - - +</code>, 총 4개",
      "<code>- + + + + - - +</code>, 총 3개",
      "<code>+ - - - - + + -</code>, 총 5개",
      "<code>- + + + + - - +</code>, 총 4개"
    ],
    "answer": 3,
    "okMsg": "0.5 기준 부호는 [-][++++][--][+] → 연속 블록(런)이 총 4개입니다!",
    "explanationHtml": "각 값을 0.5와 비교하면 <code>0.41(-), 0.68(+), 0.89(+), 0.94(+), 0.74(+), 0.31(-), 0.25(-), 0.82(+)</code>가 되어 <code>[-] / [++++] / [--] / [+]</code>의 총 <strong>4개</strong> 런이 형성됩니다."
  },
  {
    "source": "[상·심화] EP.14 심화",
    "stemHtml": "어떤 불량 난수 생성기가 <code>0.05, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95</code>의 10개 값을 순서대로 100회 반복하여 총 1,000개를 출력했다. 이 수열에 <strong>10구간 χ² 일양성 검정</strong>과 <strong>Runs 독립성 검정</strong>을 각각 적용한 결과는?",
    "choices": [
      "χ² 일양성 검정 기각, Runs 독립성 검정 채택",
      "χ² 일양성 검정 통과(<code>χ² = 0</code>), Runs 독립성 검정 기각",
      "두 검정 모두 통과",
      "두 검정 모두 <code>χ² = 0</code>으로 판정 불가"
    ],
    "answer": 1,
    "okMsg": "10개 구간에 정확히 100개씩 들어가 χ²=0으로 일양성은 통과하지만, 규칙적 증가 패턴이라 Runs 검정에서 기각됩니다!",
    "explanationHtml": "각 구간에 정확히 100개씩 배정되므로 <code>χ² = 0</code>이 되어 1차원 일양성 검정은 완벽히 통과합니다. 그러나 인접 값의 부호가 9회 연속 <code>+</code> 후 1회 <code>-</code>로 반복되는 비독립 수열이므로 <strong>Runs 검정에서 즉시 기각</strong>됩니다. 따라서 난수는 일양성과 독립성 검정을 모두 통과해야 합니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[상·심화] EP.14 심화",
    "stemHtml": "<code>12,000</code>개의 일양난수로 겹치지 않는 3차원 튜플 <code>(U_1, U_2, U_3), (U_4, U_5, U_6), …</code>을 만들고, 단위 정육면체 <code>[0, 1)^3</code>을 각 축당 5등분(<code>5 × 5 × 5</code>)하여 <strong>3차원 연속형 검정(3D Serial Test)</strong>을 수행할 때 자유도(<code>df</code>)와 셀당 기대빈도(<code>E</code>)는?",
    "choices": [
      "<code>df = 124, E = 96</code>",
      "<code>df = 125, E = 32</code>",
      "<code>df = 124, E = 32</code>",
      "<code>df = 14, E = 800</code>"
    ],
    "answer": 2,
    "okMsg": "3차원 튜플 수 = 12,000/3 = 4,000개, 셀 수 k = 5³ = 125개 → df = 124, E = 4,000/125 = 32!",
    "explanationHtml": "겹치지 않는 3차원 점의 총 개수는 <code>12,000 / 3 = 4,000</code>개이고, 3차원 셀의 총 개수는 <code>k = 5 × 5 × 5 = 125</code>개입니다. 따라서 자유도는 <code>k - 1 = <strong>124</strong></code>, 셀당 기대빈도는 <code>4,000 / 125 = <strong>32</strong></code>입니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "확률질량함수가 알려진 <strong>이산 확률변수</strong>에 역변환법(Inverse Transform Method)을 적용하여 표본을 생성하는 올바른 절차는?",
    "choices": [
      "일양난수 12개를 더해 6을 뺀 뒤 정수로 내림한다.",
      "확률값 <code>p_i</code>에 <code>-ln(U)</code>를 곱한 뒤 반올림한다.",
      "누적분포함수 <code>F(x_i)</code>의 계단 구간 <code>[F(x_{i-1}), F(x_i))</code>에 일양난수 <code>U</code>가 속하는 <code>x_i</code>를 반환한다.",
      "항상 확률이 가장 높은 최빈값 <code>x_i</code>만 반환한다."
    ],
    "answer": 2,
    "okMsg": "이산 역변환법은 누적확률 구간 [F(x_{i-1}), F(x_i))에 U가 떨어지는 x_i를 선택합니다!",
    "explanationHtml": "이산 확률변수는 누적확률분포 <code>F(x)</code>가 0에서 1까지 계단형으로 증가하므로, <code>F(x_{i-1}) ≤ U &lt; F(x_i)</code>를 만족하는 <code>x_i</code>를 선택하면 정확한 이산 확률분포가 생성됩니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "<strong>채택-기각법(Acceptance-Rejection Method)</strong>에서 목표 밀도함수 <code>f(x)</code>를 감싸는 보조 분포 <code>c · g(x) ≥ f(x)</code>를 설계할 때, 계산 효율을 높이기 위한 핵심 원칙은?",
    "choices": [
      "상수 <code>c</code>를 가능한 한 크게(예: <code>c = 100</code>) 잡아야 채택률이 높아진다.",
      "보조 분포 <code>g(x)</code>는 반드시 정규분포만 사용해야 한다.",
      "<code>c · g(x)</code>가 <code>f(x)</code>보다 작아도 무방하다.",
      "상수 <code>c</code>를 1에 가깝게 최소화할수록 평균 채택 확률(<code>1/c</code>)이 높아져 기각되는 낭비가 줄어든다."
    ],
    "answer": 3,
    "okMsg": "채택 확률 = 1/c이므로 c가 1에 가까울수록(g(x)가 f(x)에 밀착할수록) 효율이 극대화됩니다!",
    "explanationHtml": "채택-기각법에서 후보 1개가 채택될 확률은 <code>1/c</code>이고 1개 표본을 얻는 데 필요한 평균 시도 횟수는 <code>c</code>입니다. 따라서 <code>c · g(x) ≥ f(x)</code>를 만족하면서 <code>c</code>를 가능한 한 1에 가깝게 설계해야 합니다."
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "<strong>컨볼루션법(결합법/회선법, Convolution Method)</strong>을 사용하여 확률변량을 생성하는 대표적 사례로 바르게 짝지어진 것은?",
    "choices": [
      "얼랑(Erlang-<code>k</code>) 분포: 독립 지수확률변수 <code>k</code>개의 합 / 이항분포 <code>B(n, p)</code>: 독립 베르누이 시행 <code>n</code>개의 합",
      "지수분포: 정규분포 2개의 제곱합 / 균등분포: 포아송분포 2개의 곱",
      "삼각분포: <code>F^{-1}(U)</code> 직접 계산 / 지수분포: <code>-m ln(U)</code>",
      "베타분포: 채택-기각법으로 후보 기각 / 포아송분포: 중앙이승법"
    ],
    "answer": 0,
    "okMsg": "독립 확률변수의 합으로 표현되는 얼랑-k(지수 k개 합), 이항(베르누이 n개 합)이 대표적 컨볼루션법입니다!",
    "explanationHtml": "컨볼루션법은 목표 확률변수 <code>X = Y_1 + Y_2 + … + Y_k</code>처럼 단순한 독립 확률변수들의 합으로 나타날 때 각 <code>Y_i</code>를 생성해 더하는 방법입니다."
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "중심극한정리를 이용해 12개의 독립 일양난수 합으로 표준정규분포 근사식 <code>Z = (∑_{i=1}^{12} U_i) - 6</code>을 사용할 때의 수학적 근거와 한계로 올바른 것은?",
    "choices": [
      "정확한 이론적 표준정규분포를 생성하므로 Box-Muller 방법보다 정밀도가 높다.",
      "평균 <code>12×0.5 = 6</code>, 분산 <code>12×(1/12) = 1</code>이라 표준화가 간단하지만, 값이 <code>[-6, 6]</code>에 제한되어 극단 꼬리 분포에 근사 오차가 존재한다.",
      "난수 1개만 사용하므로 역변환법보다 항상 빠르다.",
      "분산이 12가 되므로 6으로 나누어야 표준정규분포가 된다."
    ],
    "answer": 1,
    "okMsg": "E[∑U_i]=6, Var(∑U_i)=12×(1/12)=1로 간단히 표준화되지만, 근사법이라 꼬리(±6 밖) 표현에 한계가 있습니다!",
    "explanationHtml": "<code>U_i ~ U(0,1)</code>의 평균은 0.5, 분산은 1/12이므로 12개 합에서 6을 빼면 정확히 평균 0, 분산 1이 됩니다. 다만 근사법이므로 정밀한 정규변량이 필요할 때는 Box-Muller나 Polar 방법을 씁니다."
  },
  {
    "source": "[워크북·계산] 7강 계산",
    "stemHtml": "어느 고객센터에 시간당 평균 <strong>36명</strong>이 도착하고, 고객 1명이 시스템에 머무는 평균 총 체류시간 <code>W</code>가 <strong>10분</strong>, 평균 서비스시간이 <strong>2.5분</strong>이다. <strong>리틀의 법칙(<code>L = λW</code>)</strong>으로 구한 시스템 내 평균 고객 수 <code>L</code>과 대기열 평균 고객 수 <code>L_q</code>는?",
    "choices": [
      "L = 6명,  L_q = 4.5명",
      "L = 360명,  L_q = 90명",
      "L = 6명,  L_q = 1.5명",
      "L = 4.5명,  L_q = 3.0명"
    ],
    "answer": 0,
    "okMsg": "λ = 36/60 = 0.6명/분 → L = 0.6×10 = 6명, Lq = 0.6×7.5 = 4.5명!",
    "explanationHtml": "단위를 분으로 통일하면 <code>λ = 36명/60분 = 0.6명/분</code>입니다.<br>• <code>L = λW = 0.6 × 10 = 6명</code><br>• <code>W_q = 10 - 2.5 = 7.5분</code>이므로 <code>L_q = λW_q = 0.6 × 7.5 = 4.5명</code>입니다."
  },
  {
    "source": "[워크북·계산] 4강 계산",
    "stemHtml": "단일 창구(FIFO)에 고객 4명이 아래와 같이 도착해 서비스를 받는다. 모든 고객의 <strong>총 대기시간</strong>과 서버의 <strong>총 유휴시간</strong>은? (시각 0 시작)<br><br><code>고객1: 도착 0, 서비스 4 | 고객2: 도착 2, 서비스 3 | 고객3: 도착 5, 서비스 2 | 고객4: 도착 11, 서비스 3</code>",
    "choices": [
      "총 대기시간 = 2,  총 유휴시간 = 4",
      "총 대기시간 = 4,  총 유휴시간 = 2",
      "총 대기시간 = 4,  총 유휴시간 = 0",
      "총 대기시간 = 6,  총 유휴시간 = 2"
    ],
    "answer": 1,
    "okMsg": "대기: 0+2+2+0 = 4, 유휴: 고객3 종료(9)~고객4 도착(11) = 2!",
    "explanationHtml": "• 고객1: 0~4 (대기0, 유휴0)<br>• 고객2: 4~7 (대기 4-2=2)<br>• 고객3: 7~9 (대기 7-5=2)<br>• 고객4: 11~14 (유휴 11-9=2, 대기0)<br>따라서 총 대기시간 <strong>4</strong>, 총 유휴시간 <strong>2</strong>입니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[워크북·계산] 6강 계산",
    "stemHtml": "<strong>2개의 동일 창구</strong>(먼저 비는 창구에 배정, 동시이면 창구1 우선)에 고객 5명이 아래와 같이 도착한다. 5명 고객의 <strong>총 대기시간</strong>과 <strong>마지막 고객의 서비스 종료시각</strong>은?<br><br><code>C1(도착0, 서비스5), C2(도착1, 서비스3), C3(도착2, 서비스4), C4(도착5, 서비스2), C5(도착6, 서비스3)</code>",
    "choices": [
      "총 대기시간 = 2,  종료시각 = 9",
      "총 대기시간 = 4,  종료시각 = 11",
      "총 대기시간 = 3,  종료시각 = 10",
      "총 대기시간 = 1,  종료시각 = 10"
    ],
    "answer": 2,
    "okMsg": "C3 대기 2(4-2), C5 대기 1(7-6) → 총 대기 3, C5 종료시각 10!",
    "explanationHtml": "• C1→창구1: 0~5 (대기0)<br>• C2→창구2: 1~4 (대기0)<br>• C3→창구2(4에 빈다): 4~8 (대기 4-2=2)<br>• C4→창구1(5에 빈다): 5~7 (대기0)<br>• C5→창구1(7에 빈다): 7~10 (대기 7-6=1)<br>총 대기시간 <strong>3</strong>, 마지막 종료시각 <strong>10</strong>입니다.",
    "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "[워크북·계산] 9강 계산",
    "stemHtml": "시뮬레이션 구간 <code>[0, 20]</code> 동안 대기행렬 길이 <code>Q(t)</code>가 아래와 같이 변했다. 시간가중 면적 적분 <code>totque = ∑ Q(t)·Δt</code>와 시간평균 대기행렬 길이 <code>aveque</code>는?<br><br><code>[0,3): Q=0 | [3,7): Q=1 | [7,12): Q=3 | [12,16): Q=2 | [16,20): Q=0</code>",
    "choices": [
      "totque = 24,  aveque = 1.20",
      "totque = 30,  aveque = 1.50",
      "totque = 27,  aveque = 1.50",
      "totque = 27,  aveque = 1.35"
    ],
    "answer": 3,
    "okMsg": "0×3 + 1×4 + 3×5 + 2×4 + 0×4 = 27, aveque = 27/20 = 1.35!",
    "explanationHtml": "각 구간 면적 합은 <code>0(3) + 1(4) + 3(5) + 2(4) + 0(4) = 0 + 4 + 15 + 8 + 0 = 27</code>이며, 시간평균은 <code>27 / 20 = 1.35</code>입니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[워크북·계산] 11강 계산",
    "stemHtml": "선형합동발생기(LCG) <code>X_{n+1} = (5X_n + 3) mod 16</code>에서 초기 시드 <code>X_0 = 7</code>일 때, <code>X_1, X_2, X_3</code>와 정규화 난수 <code>U_3 = X_3 / 16</code>으로 옳은 것은?",
    "choices": [
      "X_1=6, X_2=1, X_3=8,  U_3 = 0.50",
      "X_1=6, X_2=3, X_3=2,  U_3 = 0.125",
      "X_1=4, X_2=7, X_3=6,  U_3 = 0.375",
      "X_1=6, X_2=1, X_3=4,  U_3 = 0.25"
    ],
    "answer": 0,
    "okMsg": "X1=(35+3)%16=6, X2=(30+3)%16=1, X3=(5+3)%16=8 → U3 = 8/16 = 0.50!",
    "explanationHtml": "• <code>X_1 = (5×7 + 3) mod 16 = 38 mod 16 = 6</code><br>• <code>X_2 = (5×6 + 3) mod 16 = 33 mod 16 = 1</code><br>• <code>X_3 = (5×1 + 3) mod 16 = 8</code>, <code>U_3 = 8/16 = 0.50</code>입니다.",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[워크북·계산] 11강 계산",
    "stemHtml": "승법적 선형합동발생기 <code>X_{n+1} = 3X_n mod 16</code>에서 초기값 <code>X_0 = 1</code>로 생성되는 난수열의 <strong>주기(Period)</strong>는?",
    "choices": [
      "2",
      "4",
      "8",
      "16"
    ],
    "answer": 1,
    "okMsg": "1 → 3 → 9 → 11 → 1 이므로 주기는 4!",
    "explanationHtml": "<code>X_0=1 → X_1=3 → X_2=9 → X_3=27 mod 16=11 → X_4=33 mod 16=1</code>로 4단계 만에 초기값으로 복귀하므로 주기는 <strong>4</strong>입니다 (<code>m=2^k</code> 승법적 LCG 최대주기는 <code>m/4 = 4</code>).",
    "explainDiagram": "sim_lcg_chi2"
  },
  {
    "source": "[워크북·계산] 11강 계산",
    "stemHtml": "4자리 <strong>중간제곱법(Mid-Square Method)</strong>에서 초기값 <code>Z_0 = 2345</code>일 때, <code>Z_1</code>과 <code>Z_2</code>의 값으로 옳은 것은? (제곱수가 8자리 미만이면 앞에 0을 채운 뒤 가운데 4자리 추출)",
    "choices": [
      "Z_1 = 5499,  Z_2 = 2390",
      "Z_1 = 4990,  Z_2 = 2490",
      "Z_1 = 4990,  Z_2 = 9001",
      "Z_1 = 9902,  Z_2 = 0496"
    ],
    "answer": 2,
    "okMsg": "2345²=05499025 → Z1=4990; 4990²=24900100 → Z2=9001!",
    "explanationHtml": "• <code>2345² = 5,499,025 → 05[4990]25</code>이므로 <code>Z_1 = 4990</code><br>• <code>4990² = 24,900,100 → 24[9001]00</code>이므로 <code>Z_2 = 9001</code>입니다."
  },
  {
    "source": "[워크북·계산] 12강 계산",
    "stemHtml": "난수 <code>N = 100</code>개를 <code>k = 5</code>개의 등간격 구간으로 나누어 균등분포 <strong>카이제곱(χ²) 적합도 검정</strong>을 수행한 결과 관측도수가 <code>[16, 24, 22, 18, 20]</code>이었다. 검정통계량 <code>χ²</code>와 자유도 <code>df</code>는?",
    "choices": [
      "χ² = 1.6,  df = 5",
      "χ² = 2.0,  df = 5",
      "χ² = 4.0,  df = 4",
      "χ² = 2.0,  df = 4"
    ],
    "answer": 3,
    "okMsg": "기대도수 E=20 → (16+16+4+4+0)/20 = 2.0, df = 5 - 1 = 4!",
    "explanationHtml": "각 구간 기대도수는 <code>E_i = 100/5 = 20</code>입니다.<br><code>χ² = ((-4)² + 4² + 2² + (-2)² + 0²) / 20 = 40 / 20 = 2.0</code>, 자유도는 <code>df = k - 1 = 4</code>입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "같은 고객 도착·봉사 시나리오를 두 대안에 똑같이 먹이면 난수 운에 의한 잡음이 상쇄됩니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "몬테칼로 시뮬레이션은 대표적인 정적·확률적 시뮬레이션입니다.",
    "explainDiagram": "sim_montecarlo"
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
    "explanationHtml": "총 누적 대기열을 총 시뮬레이션 스텝 수로 나눕니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "총 대기시간 누적합을 총 도착 고객 수 <code>totarr</code>로 나눕니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "창구가 늘어나면 각 창구의 봉사시간 <code>tpump(i)</code>를 따로 추적해야 합니다.",
    "explainDiagram": "sim_queue_multi"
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
    "explanationHtml": "평균 <code>nmean</code>, 표준편차 <code>stdev</code>를 넘겨 <code>liters</code>를 생성합니다.",
    "explainDiagram": "sim_queue_single"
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
    "explanationHtml": "연속형 모델은 상태변수가 시간에 따라 연속적으로 변화하며 미분방정식으로 표현됩니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "고정시간법은 <code>time < tlimit</code>, 가변시간법은 <code>numcus < totarr</code>가 표준 종료조건입니다.",
    "explainDiagram": "sim_time_advance"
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
    "explanationHtml": "<code>marrvt</code>로 <code>e_arr</code>를, <code>mservt</code>로 <code>e_dep</code>를 지수분포(<code>expon</code>)에서 생성합니다.",
    "explainDiagram": "sim_discrete_event"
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
    "explanationHtml": "기본 난수 발생기는 <code>U[0,1)</code> 일양분포를 만족해야 하며, 다른 분포는 이를 변환해 얻습니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "1차원 <code>χ²</code> 검정에서는 <code>df = 99</code>, <code>n/k = 60</code>입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
    "explanationHtml": "<code>χ²</code>와 K-S는 일양성 검정, <strong>Runs 검정</strong>은 독립성 검정입니다.",
    "explainDiagram": "sim_lcg_chi2"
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
  },
  {
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "확률변량 생성 기법 중 <strong>역변환법(Inverse Transform Method)</strong>이 분산감소기법(공통난수 CRN, 대조변수 Antithetic)과 함께 쓰일 때 특히 선호되는 이유는?",
    "choices": [
      "채택-기각법보다 항상 더 많은 난수를 소비하기 때문이다.",
      "역함수가 존재하지 않는 분포에도 무조건 적용할 수 있기 때문이다.",
      "난수 1개로 변량 1개를 단조 증가 1:1 대응시켜 생성하므로 난수 간 동기화와 상관관계가 완벽히 보존되기 때문이다.",
      "정규분포의 누적분포함수 역함수가 초등함수로 간단히 닫히기 때문이다."
    ],
    "answer": 2,
    "okMsg": "역변환법은 U → X가 1:1 단조 매핑이라 공통난수(CRN)·대조변수(Antithetic)에서 분산감소 효과가 최대화됩니다!",
    "explanationHtml": "채택-기각법은 소비하는 난수 개수가 무작위로 변해 난수 스트림 동기화가 깨지기 쉬운 반면, 역변환법은 정확히 난수 1개로 변량 1개를 단조 변환하므로 분산감소기법에 가장 이상적입니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[중·응용] EP.15 응용",
    "stemHtml": "이산 확률변수 <code>X</code>의 확률분포가 <code>P(X=0) = 0.30</code>, <code>P(X=1) = 0.45</code>, <code>P(X=2) = 0.25</code>이다. 일양난수 <code>U_1 = 0.28</code>, <code>U_2 = 0.72</code>, <code>U_3 = 0.85</code>에 역변환법을 적용해 생성되는 표본 <code>(X_1, X_2, X_3)</code>는?",
    "choices": [
      "<code>(0, 1, 2)</code>",
      "<code>(0, 2, 2)</code>",
      "<code>(1, 1, 2)</code>",
      "<code>(0, 1, 1)</code>"
    ],
    "answer": 0,
    "okMsg": "누적확률 구간 [0, 0.30)→0, [0.30, 0.75)→1, [0.75, 1.00)→2이므로 (0.28, 0.72, 0.85) → (0, 1, 2)!",
    "explanationHtml": "누적분포는 <code>F(0)=0.30</code>, <code>F(1)=0.75</code>, <code>F(2)=1.00</code>입니다. 따라서 <code>0.28 ∈ [0, 0.30) → 0</code>, <code>0.72 ∈ [0.30, 0.75) → 1</code>, <code>0.85 ∈ [0.75, 1.00) → 2</code>가 됩니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[중·응용] EP.15 응용",
    "stemHtml": "구간 <code>[0, 1]</code>에서 확률밀도함수 <code>f(x) = 2x</code>(누적분포함수 <code>F(x) = x²</code>)를 따르는 연속 확률변수가 있다. 일양난수 <code>U = 0.36</code>이 주어졌을 때 역변환법으로 생성되는 확률변량 <code>X</code>의 값은?",
    "choices": [
      "<code>0.18</code>",
      "<code>0.36</code>",
      "<code>0.72</code>",
      "<code>0.60</code>"
    ],
    "answer": 3,
    "okMsg": "F(x) = x² = U → x = √U = √0.36 = 0.60!",
    "explanationHtml": "<code>F(x) = x² = U</code>를 <code>x</code>에 대해 풀면 <code>x = √U</code>입니다. <code>U = 0.36</code>을 대입하면 <code>X = √0.36 = <strong>0.60</strong></code>입니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[중·응용] EP.15 응용",
    "stemHtml": "<strong>Box-Muller 변환</strong> 공식 <code>Z_1 = √(-2 ln U_1) cos(2π U_2)</code>, <code>Z_2 = √(-2 ln U_1) sin(2π U_2)</code>에 독립 일양난수 <code>U_1 = e^{-2}</code>, <code>U_2 = 0.25</code>를 대입했을 때 생성되는 표준정규 표본 쌍 <code>(Z_1, Z_2)</code>는?",
    "choices": [
      "<code>(2, 0)</code>",
      "<code>(0, 2)</code>",
      "<code>(-2, 0)</code>",
      "<code>(√2, √2)</code>"
    ],
    "answer": 1,
    "okMsg": "√(-2 ln e^{-2}) = √4 = 2이고 2π(0.25) = π/2이므로 (2 cos(π/2), 2 sin(π/2)) = (0, 2)!",
    "explanationHtml": "반지름 항은 <code>√(-2 × (-2)) = √4 = 2</code>이고 각도는 <code>2π × 0.25 = π/2</code>입니다. <code>cos(π/2) = 0</code>, <code>sin(π/2) = 1</code>이므로 <code>(Z_1, Z_2) = <strong>(0, 2)</strong></code>가 됩니다."
  },
  {
    "source": "[상·심화] EP.15 심화",
    "stemHtml": "최솟값 <code>a = 0</code>, 최빈값 <code>c = 2</code>, 최댓값 <code>b = 4</code>인 대칭 삼각분포에서 <code>0 ≤ x ≤ 2</code> 구간의 누적분포함수는 <code>F(x) = x² / 8</code>이다. 일양난수 <code>U = 0.18</code>이 생성되었을 때 역변환법으로 얻어지는 확률변량 <code>X</code>의 값은?",
    "choices": [
      "<code>0.72</code>",
      "<code>1.44</code>",
      "<code>1.20</code>",
      "<code>2.80</code>"
    ],
    "answer": 2,
    "okMsg": "U = 0.18 ≤ F(2)=0.5이므로 x²/8 = 0.18 → x² = 1.44 → x = 1.20!",
    "explanationHtml": "대칭 삼각분포에서 <code>F(2) = 0.5</code>이고 <code>U = 0.18 ≤ 0.5</code>이므로 왼쪽 구간 식 <code>x² / 8 = 0.18</code>을 풉니다. <code>x² = 1.44</code>에서 <code>x ≥ 0</code>이므로 <code>X = <strong>1.20</strong></code>입니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[상·심화] EP.15 심화",
    "stemHtml": "지수 확률변량 생성기를 C 언어로 <code>x = -m * log(U);</code>로 구현했다. 만약 난수 생성기가 구간 <code>[0, 1)</code>에서 <code>U = 0.0</code>을 반환할 수 있다면 <code>log(0.0)</code>으로 인해 <code>-∞</code>(런타임 오류)가 발생한다. 분포를 전혀 바꾸지 않고 이 함정을 제거하는 가장 올바른 수정은?",
    "choices": [
      "<code>x = -m * log(U + 1.0);</code>으로 바꾼다.",
      "<code>U = 0.0</code>일 때 <code>x = 0.0</code>으로 강제 치환한다.",
      "<code>x = m * log(U);</code>로 부호만 바꾼다.",
      "<code>x = -m * log(1.0 - U);</code>로 바꾼다."
    ],
    "answer": 3,
    "okMsg": "U ∈ [0, 1)이면 1.0 - U ∈ (0, 1]이므로 log(0)이 절대 발생하지 않고 지수분포도 정확히 유지됩니다!",
    "explanationHtml": "<code>U ∈ [0, 1)</code>일 때 <code>1 - U</code>는 0을 포함하지 않는 <code>(0, 1]</code> 구간에 일양분포하므로 <code>log(1.0 - U)</code>는 <code>log(0)</code> 오류를 원천 차단하면서도 수학적으로 동일한 지수분포를 생성합니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "시뮬레이션에서 실제 시스템의 관측 데이터를 분석해 적절한 확률분포를 선정하는 <strong>입력 데이터 모델링(Input Modeling)</strong>의 표준 절차 순서로 올바른 것은?",
    "choices": [
      "데이터 수집 → 분포 가설 수립(히스토그램 등) → 모수 추정 → 적합도 검정(χ², K-S)",
      "적합도 검정 → 데이터 수집 → 모수 추정 → 분포 가설 수립",
      "모수 추정 → 적합도 검정 → 코드 작성 → 데이터 수집",
      "분포 가설 수립 → 데이터 삭제 → 신뢰구간 계산 → 모수 추정"
    ],
    "answer": 0,
    "okMsg": "데이터 수집 → 분포 후보 가설 → 모수 추정(평균·분산 등) → 적합도 검정(χ²/K-S) 순서입니다!",
    "explanationHtml": "입력 모델링은 현장 데이터를 먼저 수집한 뒤 히스토그램 등으로 후보 분포를 가정하고, 표본으로 모수를 추정한 다음 χ² 또는 K-S 적합도 검정으로 타당성을 검증합니다."
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "시뮬레이션 모델의 <strong>검증(Verification)</strong>을 수행하기 위한 대표적 기법으로 가장 적절한 것은?",
    "choices": [
      "실제 공장의 지난 3년간 생산량과 시뮬레이션 출력을 통계적으로 비교한다.",
      "사건 추적(Trace) 출력, 모듈별 단위 디버깅, 극단/단순화 파라미터를 넣어 이론적 대기행렬 공식과 코드 결과가 일치하는지 확인한다.",
      "현장 작업자에게 모델의 최종 보고서만 보여주고 현실감을 평가하게 한다.",
      "입력 데이터를 수집하지 않고 전문가의 직관으로 평균값만 입력한다."
    ],
    "answer": 1,
    "okMsg": "검증(Verification) = '모델을 올바르게 구현했는가' → Trace, 디버깅, 단순화 이론식 대조!",
    "explanationHtml": "검증은 개념 모델이 프로그램 코드로 정확히 구현되었는지 확인하는 단계이므로 Trace(단계별 변수 추적), 코드 리뷰, 특수 조건에서의 해석해 대조 등이 활용됩니다. 실제 공장 데이터와의 비교는 타당성(Validation)입니다."
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "시뮬레이션 모델의 타당성(Validation) 평가에서 실제 시스템의 출력 결과와 시뮬레이션 출력 결과를 익명으로 섞어 현장 전문가에게 제시하고 구별해 보게 하는 기법은?",
    "choices": [
      "Box-Muller 테스트",
      "중앙이승 검정(Mid-square Test)",
      "튜링 테스트(Turing Test)",
      "배치 평균법(Batch Means)"
    ],
    "answer": 2,
    "okMsg": "전문가가 실제 출력과 시뮬레이션 출력을 구별하지 못하면 타당성이 높다고 보는 튜링 테스트!",
    "explanationHtml": "타당성 확인에서 튜링 테스트는 도메인 전문가에게 실제 데이터와 모델 출력 데이터를 구별하게 하여, 구별하지 못할수록 모델이 현실을 충실히 재현했다고 판단하는 기법입니다."
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "다음 중 자연스러운 종료 시점이 없어 장기적 평균 성능을 분석해야 하는 <strong>정상상태(Steady-state / Non-terminating) 시뮬레이션</strong>에 해당하는 사례는?",
    "choices": [
      "오전 9시에 개점해 오후 4시에 마감하는 은행 지점의 일일 고객 대기시간",
      "오전 8시~10시 출근 러시아워 동안의 고속도로 요금소 혼잡 분석",
      "응급 상황에서 대피 인원 500명이 모두 탈출할 때까지 걸리는 총 소요 시간",
      "24시간 연중무휴 가동되는 통신 백본 라우터의 장기 평균 패킷 지연 시간"
    ],
    "answer": 3,
    "okMsg": "24시간 연속 가동되는 통신 백본 라우터의 장기 성능은 대표적 정상상태 시뮬레이션입니다!",
    "explanationHtml": "영업시간이나 특정 목표 인원 달성으로 끝나는 시스템은 종료형(Terminating)이며, 24시간 중단 없이 계속 운영되는 시스템의 장기 성능 분석이 정상상태(Steady-state) 시뮬레이션입니다."
  },
  {
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "빈 시스템(<code>queue = 0, status = 0</code>)에서 출발하는 정상상태 대기행렬 시뮬레이션에서 초반 <strong>워밍업(Warm-up) 구간을 제거하지 않고</strong> 전체 평균을 계산할 때 나타나는 대표적 편향(Initialization Bias)은?",
    "choices": [
      "초반의 한산한 구간이 포함되어 평균 대기시간과 평균 대기열 길이가 실제 정상상태보다 과소 추정된다.",
      "평균 대기시간이 실제 정상상태보다 항상 10배 과대 추정된다.",
      "창구 이용률이 항상 100%를 초과한다.",
      "편향은 전혀 없고 분산만 0이 된다."
    ],
    "answer": 0,
    "okMsg": "빈 시스템에서 시작하면 초반에 대기가 거의 없으므로 워밍업을 빼지 않으면 평균 대기시간이 과소 추정됩니다!",
    "explanationHtml": "초기 조건이 비어 있으면 초반에 도착한 고객들은 대기 없이 즉시 봉사받게 됩니다. 이 과도기 데이터를 버리지 않으면 장기 정상상태의 평균 대기시간과 대기열 길이가 실제보다 낮게 왜곡됩니다."
  },
  {
    "source": "[중·응용] EP.16 응용",
    "stemHtml": "종료형 시뮬레이션을 <code>n = 16</code>회 독립 반복한 결과 평균 대기시간의 표본평균 <code>X̄ = 12.0분</code>, 표본표준편차 <code>S = 4.0분</code>을 얻었다. 정규근사(<code>z_{0.025} = 1.96</code>) 기준 <strong>95% 신뢰구간의 반폭(Half-width, <code>h</code>)</strong>은?",
    "choices": [
      "<code>0.49분</code>",
      "<code>1.96분</code>",
      "<code>3.92분</code>",
      "<code>7.84분</code>"
    ],
    "answer": 1,
    "okMsg": "h = z × (S / √n) = 1.96 × (4.0 / √16) = 1.96 × 1.0 = 1.96분!",
    "explanationHtml": "신뢰구간 반폭은 <code>h = z_{0.025} · (S / √n) = 1.96 × (4.0 / √16) = 1.96 × 1.0 = <strong>1.96분</strong></code>이며, 95% 신뢰구간은 <code>[10.04, 13.96]</code>입니다."
  },
  {
    "source": "[중·응용] EP.16 응용",
    "stemHtml": "어떤 시뮬레이션을 <code>n = 25</code>회 독립 반복해 구한 95% 신뢰구간 반폭이 <code>h = 2.0분</code>이었다. 표본표준편차가 동일하다고 가정할 때, 신뢰구간 반폭을 절반인 <strong><code>1.0분</code> 이하</strong>로 줄이기 위해 필요한 최소 독립 반복횟수는?",
    "choices": [
      "<code>50회</code>",
      "<code>75회</code>",
      "<code>100회</code>",
      "<code>250회</code>"
    ],
    "answer": 2,
    "okMsg": "반폭 h ∝ 1/√n이므로 반폭을 1/2로 줄이려면 반복횟수를 2² = 4배(25 × 4 = 100회)로 늘려야 합니다!",
    "explanationHtml": "신뢰구간 반폭은 <code>√n</code>에 반비례합니다. 따라서 반폭을 <code>1/2</code>로 줄이려면 <code>n' = n × (2.0 / 1.0)² = 25 × 4 = <strong>100회</strong></code>의 독립 반복이 필요합니다."
  },
  {
    "source": "[중·응용] EP.16 응용",
    "stemHtml": "정상상태 시뮬레이션을 <code>t = 0 ~ 1,000분</code> 동안 실행한 결과 전체 누적 대기열 면적은 <code>totque(1000) = 2,100</code>(명·분)이었고, 초반 워밍업 구간 <code>t = 0 ~ 200분</code>의 누적 면적은 <code>totque(200) = 100</code>(명·분)이었다. 워밍업 구간을 제거한 정상상태 <code>[200, 1000]</code> 구간의 평균 대기열 길이는?",
    "choices": [
      "<code>2.0명</code>",
      "<code>2.1명</code>",
      "<code>2.625명</code>",
      "<code>2.5명</code>"
    ],
    "answer": 3,
    "okMsg": "(2100 - 100) / (1000 - 200) = 2000 / 800 = 2.5명! (워밍업 미제거 시 2.1명으로 과소 추정!)",
    "explanationHtml": "워밍업 이후 구간 <code>[200, 1000]</code>의 순수 누적 면적은 <code>2,100 - 100 = 2,000</code>이고 구간 길이는 <code>1,000 - 200 = 800분</code>이므로 평균 대기열 길이는 <code>2,000 / 800 = <strong>2.5명</strong></code>입니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[상·심화] EP.16 심화",
    "stemHtml": "한 연구팀이 시뮬레이션 출력 평균이 실제 공장 과거 데이터와 1% 이내로 일치하는 것을 보고 타당성(Validation) 통과를 선언했다. 그러나 추후 코드 추적(Trace) 결과, 도착률 입력 단위 오류와 대기시간 계산 버그가 우연히 서로 상쇄되어 있었던 것으로 드러났다. 이 사례가 주는 가장 중요한 방법론적 교훈은?",
    "choices": [
      "검증(Verification)을 통해 코드 구현의 정확성을 먼저 확보하지 않은 채 출력 비교(타당성)만 수행하면 '버그 상쇄에 의한 거짓 타당성'에 속을 수 있다.",
      "출력이 1% 이내로 일치하면 코드 버그는 무시해도 실무 예측에 문제가 없다.",
      "타당성 검사는 항상 코딩 전에 완료해야 한다.",
      "단일 난수 시드만 고정하면 코드 버그는 자동으로 사라진다."
    ],
    "answer": 0,
    "okMsg": "검증(Verification) 없는 타당성(Validation)은 버그 상쇄의 함정에 빠집니다! 검증 → 타당성 순서가 필수!",
    "explanationHtml": "서로 다른 두 오류가 우연히 현재 시나리오에서 상쇄되었더라도 파라미터를 바꾼 미래 예측 시나리오에서는 결과가 완전히 붕괴합니다. 따라서 반드시 <strong>검증(Verification)</strong>을 선행한 뒤 <strong>타당성(Validation)</strong>을 평가해야 합니다."
  },
  {
    "source": "[상·심화] EP.16 심화",
    "stemHtml": "정상상태 대기행렬 시뮬레이션의 단일 실행에서 연속된 고객 1,000명의 대기시간 <code>W_1, W_2, …, W_{1000}</code>은 강한 <strong>양의 자기상관(Positive Autocorrelation)</strong>을 띤다. 이를 무시하고 독립 표본 공식 <code>S² / n</code>으로 모평균의 95% 신뢰구간을 구할 때 발생하는 치명적 문제는?",
    "choices": [
      "신뢰구간 폭이 무한대로 발산한다.",
      "모평균 분산이 심하게 과소 추정되어 신뢰구간 폭이 지나치게 좁아지고, 실제 모평균 포함 확률(Coverage)이 95%보다 훨씬 낮아진다.",
      "표본평균 <code>W̄</code>가 항상 음수가 된다.",
      "독립 표본 공식이 자기상관을 자동으로 보정하므로 문제가 없다."
    ],
    "answer": 1,
    "okMsg": "양의 자기상관을 무시하면 S²/n이 실제 분산을 과소 추정해 지나치게 좁은(과신하는) 신뢰구간을 만듭니다!",
    "explanationHtml": "앞 고객의 대기가 길면 뒷 고객도 길게 대기하는 양의 자기상관이 존재하면, <code>Var(W̄)</code>에는 양의 공분산 항들이 더해지므로 <code>S²/n</code>보다 실제 분산이 훨씬 큽니다. 이를 무시하면 신뢰구간이 지나치게 좁아져 잘못된 의사결정을 유발합니다."
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "분산감소기법 중 <strong>대조변수법(Antithetic Variates)</strong>의 핵심 작동 원리로 가장 올바른 것은?",
    "choices": [
      "반복 횟수를 1회로 줄여 계산 시간만 단축한다.",
      "두 번의 실행에 완전히 똑같은 난수열 <code>U</code>를 사용하여 <code>Cov &gt; 0</code>을 만든다.",
      "난수 대신 상수 0.5만 대입하여 분산을 0으로 만든다.",
      "첫 실행에 난수열 <code>U</code>를, 두 번째 실행에 <code>1 - U</code>를 사용하여 두 결과 <code>X_1, X_2</code> 사이에 음의 상관관계(<code>Cov &lt; 0</code>)를 유도해 평균의 분산을 줄인다."
    ],
    "answer": 3,
    "okMsg": "U와 1-U를 짝지어 음의 상관(Cov < 0)을 유도함으로써 Var((X1+X2)/2)를 줄이는 대조변수법!",
    "explanationHtml": "단일 시스템의 평균을 추정할 때 <code>U</code>와 대조 난수 <code>1 - U</code>를 쌍으로 실행하면 <code>Cov(X_1, X_2) &lt; 0</code>이 되어 <code>Var((X_1+X_2)/2) = (Var(X_1)+Var(X_2)+2Cov)/4</code>가 독립 실행보다 작아집니다."
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "두 대안 시스템의 성능 차이 <code>D = X_1 - X_2</code>를 추정할 때 <strong>공통난수법(CRN, Common Random Numbers)</strong>이 분산을 감소시키는 수학적 원리는?",
    "choices": [
      "<code>Var(X_1)</code>과 <code>Var(X_2)</code>를 각각 0으로 강제 고정한다.",
      "<code>Cov(X_1, X_2) &lt; 0</code>을 유도하여 빼는 항을 음수로 만든다.",
      "<code>Var(X_1 - X_2) = Var(X_1) + Var(X_2) - 2 Cov(X_1, X_2)</code>에서 동일한 난수 환경을 공유해 <code>Cov(X_1, X_2) &gt; 0</code>을 유도한다.",
      "<code>X_1</code>과 <code>X_2</code>를 서로 다른 확률분포로 변경한다."
    ],
    "answer": 2,
    "okMsg": "차이(X_1 - X_2)의 분산에서는 -2Cov가 붙으므로, CRN으로 양의 상관(Cov > 0)을 유도해 분산을 줄입니다!",
    "explanationHtml": "두 대안에 같은 난수열(동일한 도착 패턴·봉사 요구량)을 적용하면 한 대안이 혼잡할 때 다른 대안도 혼잡해져 <code>Cov(X_1, X_2) &gt; 0</code>이 되며, 이에 따라 차이의 분산 <code>Var(X_1 - X_2)</code>가 크게 줄어듭니다."
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "분산감소기법 중 시뮬레이션 출력 <code>Y</code>와 상관관계가 높으면서 이론적 기대값 <code>μ_C</code>를 이미 알고 있는 보조 변수 <code>C</code>(예: 생성된 입력 봉사시간의 표본평균)를 이용해 <code>Y(b) = Y - b(C - μ_C)</code>로 추정량을 보정하는 기법은?",
    "choices": [
      "대조변수법(Antithetic Variates)",
      "제어변수법(Control Variates)",
      "본페로니 보정(Bonferroni Correction)",
      "중요도 추출법(Importance Sampling)"
    ],
    "answer": 1,
    "okMsg": "이론 평균 μ_C를 아는 상관 변수 C의 편차(C - μ_C)로 출력 Y를 보정하는 제어변수법(Control Variates)!",
    "explanationHtml": "제어변수법은 입력 변량의 표본평균 <code>C</code>가 이론 평균 <code>μ_C</code>보다 우연히 크게 나왔을 때 출력 <code>Y</code>도 함께 커지는 상관성을 역이용해 편차를 차감함으로써 불편성을 유지하며 분산을 줄입니다."
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "시뮬레이션 대안 비교에서 <strong>쌍체 t-신뢰구간(Paired-t CI)</strong>과 <strong>본페로니(Bonferroni) 부등식</strong>의 용도가 바르게 연결된 것은?",
    "choices": [
      "쌍체 t-구간: 공통난수로 짝지은 두 대안의 차이 <code>D_j = X_{1j} - X_{2j}</code> 분석 / 본페로니: 3개 이상 대안의 다중비교 시 전체 유의수준 <code>α</code> 유지를 위해 개별 유의수준을 <code>α / c</code>로 조정",
      "쌍체 t-구간: 단일 대안의 일양성 검정 / 본페로니: 난수 주기 연장",
      "쌍체 t-구간: 10개 이상 대안 동시 비교 / 본페로니: 두 대안의 분산 합산",
      "둘 다 워밍업 구간 길이를 결정하는 데만 사용된다."
    ],
    "answer": 0,
    "okMsg": "두 대안(CRN 짝) 비교 = 쌍체 t-구간, c개 동시 다중비교 = 본페로니(개별 α/c)!",
    "explanationHtml": "공통난수로 짝지어진 두 대안은 독립이 아니므로 차이 <code>D_j</code>에 대해 쌍체 t-신뢰구간을 적용하며, <code>c</code>개의 비교를 동시에 수행할 때는 본페로니 부등식에 따라 각 비교의 유의수준을 <code>α / c</code>로 낮춰 전체 신뢰수준 <code>1 - α</code> 이상을 보장합니다."
  },
  {
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "네트워크 시뮬레이션 도구인 <strong>Riverbed Modeler(구 OPNET)</strong>의 3계층 모델링 구조(네트워크 모델 → 노드 모델 → 프로세스 모델)에서 <strong>노드 모델(Node Model)</strong>이 정의하는 내용은?",
    "choices": [
      "전 세계 도시 간 광케이블 토폴로지와 지리적 배치",
      "시뮬레이션 종료 후 작성하는 경영진 보고서 표지",
      "단일 프로토콜 내부의 상태 전이도(FSM) 및 C/C++ 코드",
      "라우터·서버·단말 등 개별 네트워크 장비 내부의 프로세서, 큐, 송수신기 모듈 간의 데이터 흐름 구조"
    ],
    "answer": 3,
    "okMsg": "네트워크(토폴로지) → 노드(장비 내부 모듈 흐름) → 프로세스(FSM 상태 전이도) 3계층!",
    "explanationHtml": "Riverbed Modeler에서 네트워크 모델은 전체 망 토폴로지를, <strong>노드 모델</strong>은 각 장비 내부의 송수신기·큐·프로세서 모듈 연결을, 프로세스 모델은 각 모듈의 상세 프로토콜 동작을 FSM으로 정의합니다."
  },
  {
    "source": "[중·응용] EP.17 응용",
    "stemHtml": "두 대안 시스템 A, B의 출력 분산이 각각 <code>Var(X_A) = 16</code>, <code>Var(X_B) = 25</code>이다. 독립 난수로 비교할 때의 <code>Var(X_A - X_B)</code>와, 공통난수(CRN)를 적용해 공분산 <code>Cov(X_A, X_B) = 12</code>를 얻었을 때의 <code>Var(X_A - X_B)</code>는 순서대로?",
    "choices": [
      "<code>41</code>, <code>29</code>",
      "<code>9</code>, <code>17</code>",
      "<code>41</code>, <code>17</code>",
      "<code>41</code>, <code>65</code>"
    ],
    "answer": 2,
    "okMsg": "독립: 16 + 25 = 41 / CRN: 16 + 25 - 2(12) = 41 - 24 = 17! 분산이 절반 이하로 감소!",
    "explanationHtml": "독립 비교 시 <code>Var(X_A - X_B) = 16 + 25 = <strong>41</strong></code>입니다. CRN 적용 시 <code>Var(X_A - X_B) = 16 + 25 - 2×12 = <strong>17</strong></code>로 분산이 대폭 감소합니다."
  },
  {
    "source": "[중·응용] EP.17 응용",
    "stemHtml": "단일 시스템 시뮬레이션에서 1회 실행 출력의 분산이 <code>Var(X_1) = Var(X_2) = 20</code>이다. 대조변수법(<code>U</code>와 <code>1 - U</code>)을 적용해 공분산 <code>Cov(X_1, X_2) = -12</code>를 얻었을 때, 두 실행의 평균 추정량 <code>Y = (X_1 + X_2) / 2</code>의 분산 <code>Var(Y)</code>는?",
    "choices": [
      "<code>8</code>",
      "<code>4</code>",
      "<code>10</code>",
      "<code>16</code>"
    ],
    "answer": 1,
    "okMsg": "Var((X_1+X_2)/2) = (20 + 20 + 2(-12)) / 4 = 16 / 4 = 4! (독립 시 10 대비 60% 감소!)",
    "explanationHtml": "<code>Var((X_1 + X_2)/2) = [Var(X_1) + Var(X_2) + 2 Cov(X_1, X_2)] / 4 = (20 + 20 - 24) / 4 = 16 / 4 = <strong>4</strong></code>입니다. 독립 실행 2회의 평균 분산 <code>(20+20)/4 = 10</code>보다 60% 감소했습니다."
  },
  {
    "source": "[중·응용] EP.17 응용",
    "stemHtml": "4개의 네트워크 구성 대안(A, B, C, D)에 대해 모든 가능한 쌍을 동시에 비교하고자 한다. 전체 가족별 신뢰수준(Family-wise Confidence Level)을 최소 <strong>94%(<code>α = 0.06</code>)</strong>로 보장하기 위해 본페로니(Bonferroni) 방법을 적용할 때, 총 비교 쌍 수 <code>c</code>와 각 쌍에 적용할 개별 유의수준 <code>α_i</code>는?",
    "choices": [
      "<code>c = 6</code>쌍, <code>α_i = 0.01</code>",
      "<code>c = 4</code>쌍, <code>α_i = 0.015</code>",
      "<code>c = 8</code>쌍, <code>α_i = 0.0075</code>",
      "<code>c = 12</code>쌍, <code>α_i = 0.005</code>"
    ],
    "answer": 0,
    "okMsg": "4개 대안의 쌍 수 c = 4C2 = 6쌍 → 개별 유의수준 α_i = 0.06 / 6 = 0.01 (개별 99% 신뢰구간)!",
    "explanationHtml": "4개 대안에서 2개를 뽑는 조합은 <code>c = 4×3/2 = <strong>6쌍</strong></code>입니다. 본페로니 부등식에 따라 각 쌍의 유의수준을 <code>α_i = 0.06 / 6 = <strong>0.01</strong></code>(개별 99% 신뢰구간)로 설정하면 전체 동시 신뢰수준이 94% 이상 보장됩니다."
  },
  {
    "source": "[상·심화] EP.17 심화",
    "stemHtml": "두 대안(창구 1개 vs 2개)을 비교할 때 같은 시드를 주었으나, 도착 간격 생성과 봉사시간 생성을 <strong>하나의 공통 난수 스트림</strong>으로 섞어 호출했다. 이 경우 공통난수(CRN)의 분산감소 효과가 깨지거나 오히려 역효과가 날 수 있는 근본 원인은?",
    "choices": [
      "단일 스트림은 지수분포를 생성할 수 없기 때문이다.",
      "창구가 2개면 난수 생성 속도가 절반으로 줄어들기 때문이다.",
      "시드가 같으면 두 대안의 출력이 항상 완전히 동일해지기 때문이다.",
      "두 대안에서 사건 순서가 달라지면서 같은 난수가 A에서는 도착 간격에, B에서는 봉사시간에 소비되는 '동기화(Synchronization) 붕괴'가 일어나 양의 상관이 깨지기 때문이다."
    ],
    "answer": 3,
    "okMsg": "CRN의 핵심은 동기화(Synchronization)! 도착용 스트림과 봉사시간용 스트림을 분리해야 합니다!",
    "explanationHtml": "CRN이 제대로 작동하려면 두 대안의 <code>i</code>번째 고객이 같은 도착 간격과 같은 봉사시간을 받도록 <strong>난수 스트림을 목적별(도착용·봉사용)로 분리(동기화)</strong>해야 합니다. 단일 스트림을 섞어 쓰면 어긋남(Desynchronization)으로 인해 <code>Cov(X_1, X_2)</code>가 0에 가까워지거나 음수가 될 수도 있습니다."
  },
  {
    "source": "[상·심화] EP.17 심화",
    "stemHtml": "총 정상상태 관측치 수 <code>N = k · m</code>이 고정된 <strong>배치 평균법(Batch Means)</strong>에서 배치 개수 <code>k</code>와 배치 크기 <code>m</code>의 설정 트레이드오프로 올바른 것은?",
    "choices": [
      "<code>k</code>를 너무 크게(<code>m</code>을 너무 작게) 잡으면 인접 배치 평균 간 자기상관이 남아 분산이 과소 추정되고, 반대로 <code>k</code>를 너무 작게 잡으면 자유도(<code>k - 1</code>)가 줄어 t-신뢰구간이 지나치게 넓어진다.",
      "<code>k</code>가 클수록 자기상관이 줄어들고 자유도도 동시에 줄어든다.",
      "<code>m = 1</code>로 설정하면 자기상관이 완전히 제거된다.",
      "배치 개수 <code>k</code>와 배치 크기 <code>m</code>은 신뢰구간 정확도에 아무 영향을 주지 않는다."
    ],
    "answer": 0,
    "okMsg": "m이 작으면 배치 간 자기상관 잔존(편향), k가 작으면 자유도 부족(넓은 CI)! 보통 k=20~30의 균형을 씁니다!",
    "explanationHtml": "배치 평균법은 각 배치 평균이 근사적으로 독립이 되려면 배치 크기 <code>m</code>이 충분히 커야 하지만, <code>N</code>이 고정된 상태에서 <code>m</code>을 너무 키우면 배치 수 <code>k</code>가 작아져 자유도 <code>k - 1</code> 감소로 신뢰구간이 불안정해집니다."
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "시간의 흐름에 따라 고객 도착·출발 같은 특정 시점에서만 시스템 상태가 변하며, 도착 간격과 봉사시간에 확률분포를 적용하는 대기행렬 시뮬레이션 모델의 3가지 분류 속성 조합은?",
    "choices": [
      "정적(Static) — 연속형(Continuous) — 결정적(Deterministic)",
      "동적(Dynamic) — 이산형(Discrete) — 확률적(Stochastic)",
      "정적(Static) — 이산형(Discrete) — 확률적(Stochastic)",
      "동적(Dynamic) — 연속형(Continuous) — 결정적(Deterministic)"
    ],
    "answer": 1,
    "okMsg": "시간 경과 반영(동적) + 사건 시점 상태 변화(이산형) + 확률분포 사용(확률적)!",
    "explanationHtml": "시간 변화에 따른 시스템 진화를 추적하므로 <strong>동적</strong>, 사건 시점에만 상태가 뛰므로 <strong>이산형</strong>, 도착·봉사시간이 확률변수이므로 <strong>확률적</strong> 모델입니다.",
    "explainDiagram": "sim_discrete_event"
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "시뮬레이션 시간 전진 방식 중 <strong>고정시간 진행법</strong>과 비교했을 때 <strong>가변시간(사건중심) 진행법</strong>이 사건 발생이 드문 시스템에서 압도적으로 효율적인 이유는?",
    "choices": [
      "모든 사건을 동시에 <code>t = 0</code>에 처리하기 때문이다.",
      "난수 생성기를 전혀 호출하지 않아도 되기 때문이다.",
      "사건이 전혀 일어나지 않는 빈 시간 구간을 한 번에 다음 사건 시각으로 건너뛰어 불필요한 반복 검사를 제거하기 때문이다.",
      "고정시간 진행법은 컴퓨터로 구현할 수 없기 때문이다."
    ],
    "answer": 2,
    "okMsg": "가변시간법은 다음 예정 사건 시각으로 시계를 점프시켜 빈 구간의 헛돌기를 없앱니다!",
    "explanationHtml": "고정시간 진행법은 매 <code>Δt</code>마다 사건 유무를 확인하므로 사건이 드물면 계산 낭비가 심하고 <code>Δt</code> 내 사건 순서 오차가 생깁니다. 가변시간법은 다음 사건 시각으로 즉시 점프해 정확도와 효율을 모두 높입니다.",
    "explainDiagram": "sim_time_advance"
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "단일 창구 대기행렬 시뮬레이션을 <strong>복수창구(예: 2개 창구)</strong>로 확장했을 때의 시스템 동작 설명으로 올바른 것은?",
    "choices": [
      "도착한 고객은 두 창구가 모두 유휴 상태일 때 두 창구에서 동시에 봉사를 받는다.",
      "복수창구에서는 선입선출(FIFO) 대기열을 사용할 수 없다.",
      "창구 수가 2배가 되면 대기열 길이도 항상 2배로 늘어난다.",
      "창구별 남은 봉사시간(또는 상태)을 배열로 관리하며, 유휴 창구가 하나라도 있으면 즉시 그 창구에서 봉사를 시작하고 모든 창구가 바쁠 때만 대기열에 진입한다."
    ],
    "answer": 3,
    "okMsg": "복수창구는 창구별 상태/잔여시간을 배열로 관리하며, 빈 창구가 없을 때만 대기열에 들어갑니다!",
    "explanationHtml": "복수창구 모델은 각 창구의 상태와 잔여 봉사시간을 배열(예: <code>remt[1..c]</code>)로 관리하여 빈 창구가 있으면 즉시 배정하고, 모든 창구가 사용 중일 때만 고객을 대기열에 넣습니다.",
    "explainDiagram": "sim_queue_multi"
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "시뮬레이션 전 범위의 핵심 기법과 그 목적이 <strong>잘못 연결된</strong> 것은?",
    "choices": [
      "공통난수법(CRN) — 난수열의 독립성 여부를 검정하는 가설검정",
      "χ² 검정 및 K-S 검정 — 난수의 일양성(Uniformity) 검정",
      "역변환법(<code>x = -m ln U</code>) — 일양난수를 지수 확률변량으로 변환",
      "선형합동법(LCG) — 일양 의사난수 <code>U ∈ [0, 1)</code> 생성"
    ],
    "answer": 0,
    "okMsg": "공통난수법(CRN)은 독립성 검정이 아니라 두 대안 비교 시 분산을 줄이는 분산감소기법입니다!",
    "explanationHtml": "난수의 독립성 검정은 Runs(런)·자기상관·포커·간격 검정이며, 공통난수법(CRN)은 대안 비교에서 <code>Var(X_1 - X_2)</code>를 줄이기 위한 분산감소기법입니다."
  },
  {
    "source": "[하·이론] EP.18 보강",
    "stemHtml": "시뮬레이션 연구의 전체 수행 과정에서 <strong>검증(Verification)</strong>과 <strong>타당성 확인(Validation)</strong>의 관계 및 특성으로 가장 올바른 것은?",
    "choices": [
      "검증과 타당성 확인은 프로젝트 맨 마지막에 딱 한 번만 수행하면 된다.",
      "검증은 코드 구현의 정확성을, 타당성 확인은 모델과 실제 시스템의 일치성을 점검하며, 문제가 발견되면 이전 단계로 되돌아가 수정하는 반복적(Iterative) 과정이다.",
      "검증에 실패하더라도 타당성만 통과하면 즉시 현장에 배포한다.",
      "전용언어(Arena 등)를 사용하면 검증과 타당성 확인이 모두 불필요하다."
    ],
    "answer": 1,
    "okMsg": "검증(코드 정확성)과 타당성(현실 일치성)은 프로젝트 전반에 걸쳐 반복적으로 수행해야 합니다!",
    "explanationHtml": "시뮬레이션 모델링은 일회성 직선 절차가 아니라, 검증과 타당성 확인에서 불일치가 드러날 때마다 모델 구조·입력 분포·코드를 수정하고 재평가하는 반복적(Iterative) 프로세스입니다."
  },
  {
    "source": "[중·응용] EP.18 응용",
    "stemHtml": "혼합합동법 <code>X_i = (5 X_{i-1} + 3) mod 16</code>(초기값 <code>X_0 = 1</code>)으로 첫 번째 일양난수 <code>U_1 = X_1 / 16</code>을 생성한 뒤, 평균 도착간격 <code>marrvt = 4.0</code>인 지수 역변환법 <code>e_arr = -4.0 · ln(U_1)</code>으로 다음 도착 간격을 구한다(단, <code>ln(0.5) ≈ -0.693</code>). 현재 시각 <code>time = 10.0</code>일 때 다음 도착 예정 시각 <code>tne[1]</code>은?",
    "choices": [
      "<code>11.39</code>",
      "<code>14.00</code>",
      "<code>12.77</code>",
      "<code>15.54</code>"
    ],
    "answer": 2,
    "okMsg": "X_1 = 8 → U_1 = 0.5 → e_arr = -4×(-0.693) = 2.772 → tne[1] = 10.0 + 2.772 ≈ 12.77!",
    "explanationHtml": "1) <code>X_1 = (5×1 + 3) mod 16 = 8</code> → <code>U_1 = 8/16 = 0.5</code><br>2) <code>e_arr = -4.0 × ln(0.5) ≈ -4.0 × (-0.693) = 2.772</code><br>3) <code>tne[1] = 10.0 + 2.772 ≈ <strong>12.77</strong></code>입니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[중·응용] EP.18 응용",
    "stemHtml": "단일 창구 시뮬레이션을 <code>T = 1,000분</code> 동안 수행해 총 <code>200명</code>의 고객을 처리한 결과, 누적 대기열 면적 <code>totque = 600</code>(명·분), 누적 창구 가동 시간 <code>totbusy = 750</code>(분)을 얻었다. 평균 대기열 길이(<code>aveque</code>), 창구 이용률(<code>util</code>), 그리고 리틀의 법칙으로 산출한 평균 대기시간(<code>avgwt</code>)은?",
    "choices": [
      "<code>aveque = 0.6명, util = 75%, avgwt = 3.0분</code>",
      "<code>aveque = 0.6명, util = 75%, avgwt = 1.2분</code>",
      "<code>aveque = 3.0명, util = 75%, avgwt = 0.6분</code>",
      "<code>aveque = 0.6명, util = 60%, avgwt = 3.0분</code>"
    ],
    "answer": 0,
    "okMsg": "aveque = 600/1000 = 0.6, util = 750/1000 = 75%, λ = 200/1000 = 0.2 → avgwt = 0.6/0.2 = 3.0분!",
    "explanationHtml": "<code>aveque = 600 / 1000 = <strong>0.6명</strong></code>, <code>util = 750 / 1000 = <strong>75%</strong></code>입니다. 평균 도착률이 <code>λ = 200 / 1000 = 0.2명/분</code>이므로 리틀의 법칙에 의해 <code>avgwt = aveque / λ = 0.6 / 0.2 = <strong>3.0분</strong></code>입니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[중·응용] EP.18 응용",
    "stemHtml": "몬테카를로 시뮬레이션으로 원주율 <code>π</code>를 추정하기 위해 단위 정사각형 <code>[0, 1] × [0, 1]</code> 안에 독립 일양난수 쌍 <code>(U_1, U_2)</code>를 <code>1,000</code>개 생성했다. 사분원 내부 조건 <code>U_1² + U_2² ≤ 1</code>을 만족한 점이 <code>785</code>개였을 때, 추정된 원주율 <code>π̂</code>는?",
    "choices": [
      "<code>2.85</code>",
      "<code>3.10</code>",
      "<code>3.24</code>",
      "<code>3.14</code>"
    ],
    "answer": 3,
    "okMsg": "사분원 면적 π/4 ≈ 785/1000 = 0.785 → π̂ = 4 × 0.785 = 3.14!",
    "explanationHtml": "단위 정사각형(넓이 1) 대비 반지름 1인 사분원의 넓이는 <code>π / 4</code>이므로, <code>π̂ = 4 × (785 / 1000) = <strong>3.14</strong></code>로 추정됩니다.",
    "explainDiagram": "sim_montecarlo"
  },
  {
    "source": "[상·심화] EP.18 심화",
    "stemHtml": "단일 창구 M/M/1 대기행렬 시뮬레이션에서 평균 도착간격 <code>marrvt = 3.0분</code>, 평균 봉사시간 <code>mservt = 3.5분</code>으로 설정하고 10,000분간 실행한 뒤 \"평균 대기열 길이의 정상상태 95% 신뢰구간\"을 보고했다. 이 실험의 근본적인 이론적 결함은?",
    "choices": [
      "실행 시간이 10,000분이라 너무 길어 오버플로가 발생했다.",
      "트래픽 강도 <code>ρ = mservt / marrvt = 3.5 / 3.0 &gt; 1</code>이므로 대기열이 시간에 따라 무한히 발산하여 정상상태(Steady-state) 자체가 존재하지 않는다.",
      "평균 봉사시간이 도착간격보다 크면 창구 이용률이 0%가 된다.",
      "지수분포 대신 삼각분포를 쓰면 정상상태가 자동 보장된다."
    ],
    "answer": 1,
    "okMsg": "ρ = 3.5 / 3.0 = 1.167 ≥ 1이면 시스템이 불안정(폭발)하므로 정상상태 평균 자체가 존재하지 않습니다!",
    "explanationHtml": "단일 창구 대기행렬이 정상상태에 도달하려면 반드시 <code>ρ = λ/μ = mservt / marrvt &lt; 1</code>이어야 합니다. <code>ρ &gt; 1</code>이면 처리 속도보다 도착 속도가 빨라 대기열이 끝없이 증가하므로 정상상태 신뢰구간을 논하는 것 자체가 성립하지 않습니다.",
    "explainDiagram": "sim_queue_single"
  },
  {
    "source": "[상·심화] EP.18 심화",
    "stemHtml": "응급실 운영 대안 A와 B의 정상상태 평균 대기시간 차이를 정밀하게 비교하기 위해 ① 초기 24시간 <strong>워밍업 제거</strong>, ② 도착·진료 스트림을 분리한 <strong>공통난수(CRN)</strong>, ③ 채택-기각법 대신 <strong>역변환법</strong>, ④ 30회 독립 반복 기반 <strong>쌍체 t-신뢰구간</strong>을 결합 설계했다. 이 4가지 설계 요소의 통합적 시너지로 가장 정확한 설명은?",
    "choices": [
      "역변환법과 공통난수를 함께 쓰면 타당성 확인과 검증 단계를 모두 생략할 수 있다.",
      "4가지 기법은 서로 충돌하므로 동시에 적용하면 신뢰구간이 오히려 넓어진다.",
      "초기 과도기 편향을 제거(워밍업)하고, 스트림 동기화와 단조 1:1 매핑으로 양의 상관을 극대화(CRN + 역변환법)한 뒤, 짝지은 차이의 분산 축소를 통계적으로 검정(쌍체 t-구간)해 최소 비용으로 높은 정밀도를 달성한다.",
      "쌍체 t-신뢰구간을 사용하면 워밍업 제거가 필요 없어진다."
    ],
    "answer": 2,
    "okMsg": "워밍업(편향 제거) + CRN·역변환법(동기화·분산 감소 극대화) + 쌍체 t-구간(정확한 차이 추론)의 완벽한 조합입니다!",
    "explanationHtml": "정상상태 대안 비교의 모범 설계는 ① 워밍업으로 초기 편향을 없애고, ② 역변환법과 분리된 난수 스트림으로 CRN의 양의 상관을 극대화하며, ③ 짝지은 차이 <code>D_j</code>에 쌍체 t-신뢰구간을 적용해 적은 반복으로도 좁고 신뢰할 수 있는 신뢰구간을 얻는 것입니다."
  },
  {
    "source": "[워크북·계산] 12강 계산",
    "stemHtml": "크기 <code>N = 4</code>인 정렬된 난수 표본 <code>[0.10, 0.45, 0.65, 0.90]</code>에 대해 <strong>콜모고로프-스미르노프(K-S)</strong> 검정통계량 <code>D = max(D^+, D^-)</code>를 구하면?",
    "choices": [
      "D = 0.20 (D^+ = 0.15, D^- = 0.20)",
      "D = 0.15 (D^+ = 0.15, D^- = 0.10)",
      "D = 0.25 (D^+ = 0.25, D^- = 0.15)",
      "D = 0.10 (D^+ = 0.10, D^- = 0.10)"
    ],
    "answer": 0,
    "okMsg": "D+ = max(0.15, 0.05, 0.10, 0.10)=0.15, D- = max(0.10, 0.20, 0.15, 0.15)=0.20 → D=0.20!",
    "explanationHtml": "• <code>D^+ = max(i/4 - R_i) = max(0.25-0.10, 0.50-0.45, 0.75-0.65, 1.00-0.90) = 0.15</code><br>• <code>D^- = max(R_i - (i-1)/4) = max(0.10-0, 0.45-0.25, 0.65-0.50, 0.90-0.75) = 0.20</code><br>따라서 <code>D = max(0.15, 0.20) = 0.20</code>입니다."
  },
  {
    "source": "[워크북·계산] 12강 계산",
    "stemHtml": "다음 8개 난수열에 대해 <strong>상승·하강 런(Runs Up and Down)</strong> 검정을 수행할 때, 인접 부호열과 총 <strong>런(Run)의 개수</strong>는?<br><br><code>0.21,  0.54,  0.78,  0.32,  0.19,  0.65,  0.83,  0.40</code>",
    "choices": [
      "부호열: + + - - + + -,  런 개수 = 3",
      "부호열: + + - - + + -,  런 개수 = 4",
      "부호열: + - - + + - +,  런 개수 = 5",
      "부호열: + + - - + + -,  런 개수 = 7"
    ],
    "answer": 1,
    "okMsg": "부호열 (++ / -- / ++ / -) → 총 4개의 런!",
    "explanationHtml": "인접한 두 수의 증감을 비교하면 <code>+ + | - - | + + | -</code>로 같은 부호가 연속된 덩어리(런)는 총 <strong>4개</strong>입니다."
  },
  {
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "<strong>역변환법</strong>을 사용하여 ① <code>U(10, 30)</code> 균등분포에서 난수 <code>u_1 = 0.35</code>로 생성한 값 <code>X_1</code>과, ② 평균이 <code>β = 5</code>인 지수분포에서 <code>1 - u_2 = e^{-2}</code>일 때 생성한 값 <code>X_2 = -β ln(1 - u_2)</code>는?",
    "choices": [
      "X_1 = 13.5,  X_2 = 10.0",
      "X_1 = 17.0,  X_2 = 2.5",
      "X_1 = 17.0,  X_2 = 10.0",
      "X_1 = 20.5,  X_2 = 5.0"
    ],
    "answer": 2,
    "okMsg": "X1 = 10 + 20×0.35 = 17.0, X2 = -5 × (-2) = 10.0!",
    "explanationHtml": "• 균등분포: <code>X_1 = 10 + (30 - 10) × 0.35 = 17.0</code><br>• 지수분포: <code>X_2 = -5 × ln(e^{-2}) = -5 × (-2) = 10.0</code>입니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "이산 확률변수 <code>X</code>의 확률분포가 <code>P(1)=0.20, P(2)=0.35, P(3)=0.25, P(4)=0.20</code>일 때, 역변환법으로 균등난수 <code>u_1 = 0.52</code>와 <code>u_2 = 0.81</code>에 대응되는 <code>(X_1, X_2)</code>는?",
    "choices": [
      "(2, 3)",
      "(3, 4)",
      "(1, 3)",
      "(2, 4)"
    ],
    "answer": 3,
    "okMsg": "CDF: 0.20 / 0.55 / 0.80 / 1.00 → 0.52는 X=2, 0.81은 X=4!",
    "explanationHtml": "누적확률분포는 <code>F(1)=0.20, F(2)=0.55, F(3)=0.80, F(4)=1.00</code>입니다. <code>0.20 &lt; 0.52 ≤ 0.55</code>이므로 <code>X_1 = 2</code>, <code>0.80 &lt; 0.81 ≤ 1.00</code>이므로 <code>X_2 = 4</code>입니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[워크북·계산] 13강 계산",
    "stemHtml": "최솟값 <code>a = 0</code>, 최빈값 <code>c = 4</code>, 최댓값 <code>b = 10</code>인 <strong>삼각분포</strong>에서 역변환법으로 난수 <code>u_1 = 0.10</code>과 <code>u_2 = 0.85</code>를 변환한 <code>(X_1, X_2)</code>는? (단, <code>F(c) = (c-a)/(b-a)</code>)",
    "choices": [
      "X_1 = 2.0,  X_2 = 7.0",
      "X_1 = 1.0,  X_2 = 8.5",
      "X_1 = 2.0,  X_2 = 8.5",
      "X_1 = 4.0,  X_2 = 7.0"
    ],
    "answer": 0,
    "okMsg": "F(c)=0.4 → u1=0.10≤0.4: √(0.1×10×4)=2.0; u2=0.85>0.4: 10-√(0.15×10×6)=7.0!",
    "explanationHtml": "분기점 <code>F(4) = 4/10 = 0.4</code>입니다.<br>• <code>u_1 = 0.10 ≤ 0.4</code>: <code>X_1 = 0 + √(0.10 × 10 × 4) = √4 = 2.0</code><br>• <code>u_2 = 0.85 &gt; 0.4</code>: <code>X_2 = 10 - √(0.15 × 10 × 6) = 10 - √9 = 7.0</code>입니다.",
    "explainDiagram": "sim_inverse_transform"
  },
  {
    "source": "[워크북·계산] 13강 계산",
    "stemHtml": "<strong>Box-Muller 변환</strong> <code>Z_1 = √(-2 ln U_1) cos(2πU_2)</code>, <code>Z_2 = √(-2 ln U_1) sin(2πU_2)</code>에 <code>U_1 = e^{-2}</code>, <code>U_2 = 0.25</code>를 대입하여 얻은 표준정규난수 <code>(Z_1, Z_2)</code>와, <code>Z_2</code>를 평균 50·표준편차 10인 정규분포로 변환한 <code>X_2</code>는?",
    "choices": [
      "Z_1 = 2, Z_2 = 0,  X_2 = 50",
      "Z_1 = 0, Z_2 = 2,  X_2 = 70",
      "Z_1 = 0, Z_2 = 1,  X_2 = 60",
      "Z_1 = -2, Z_2 = 0,  X_2 = 30"
    ],
    "answer": 1,
    "okMsg": "√(-2×(-2))=2, 2π(0.25)=π/2 → Z1=0, Z2=2 → X2=50+10×2=70!",
    "explanationHtml": "<code>√(-2 ln e^{-2}) = √4 = 2</code>이고, <code>2π × 0.25 = π/2</code>이므로 <code>cos(π/2) = 0</code>, <code>sin(π/2) = 1</code>입니다. 따라서 <code>Z_1 = 0, Z_2 = 2</code>이며, <code>X_2 = 50 + 10 × 2 = 70</code>입니다."
  },
  {
    "source": "[워크북·계산] 14강 계산",
    "stemHtml": "독립 반복 실험 <code>n = 25</code>회 결과 95% 신뢰구간의 반폭(Half-Width)이 <code>h = 6.0</code>이었다. 동일한 신뢰수준에서 반폭을 <strong><code>h' = 2.0</code>(1/3 수준)</strong>으로 줄이기 위해 필요한 <strong>총 반복 횟수 <code>n'</code></strong>는? (표본표준편차 <code>S</code>와 <code>t</code>값은 근사 일정 가정)",
    "choices": [
      "75회 (3배)",
      "100회 (4배)",
      "225회 (9배)",
      "400회 (16배)"
    ],
    "answer": 2,
    "okMsg": "반폭은 1/√n에 비례 → 1/3로 줄이려면 3² = 9배인 225회 필요!",
    "explanationHtml": "신뢰구간 반폭 <code>h ∝ 1/√n</code>이므로 반폭을 <code>1/2</code>로 줄이려면 <code>4배</code>, <strong><code>1/3</code>로 줄이려면 <code>3² = 9배</code></strong>의 반복이 필요합니다. 따라서 <code>n' = 25 × 9 = 225회</code>입니다."
  },
  {
    "source": "[워크북·계산] 14강 계산",
    "stemHtml": "두 대안 시스템의 성능 출력 <code>X_1, X_2</code>의 분산이 <code>Var(X_1) = 16</code>, <code>Var(X_2) = 25</code>이다. <strong>공통난수법(CRN)</strong>을 적용해 <code>Cov(X_1, X_2) = 12</code>를 얻었을 때, 독립 실험 대비 <code>Var(X_1 - X_2)</code>의 변화로 옳은 것은?",
    "choices": [
      "독립 41 → CRN 65 (분산 증가)",
      "독립 41 → CRN 29 (12 감소)",
      "독립 9 → CRN 17 (분산 증가)",
      "독립 41 → CRN 17 (24 감소)"
    ],
    "answer": 3,
    "okMsg": "독립: 16+25=41, CRN: 16+25 - 2(12) = 17 (24 감소)!",
    "explanationHtml": "<code>Var(X_1 - X_2) = Var(X_1) + Var(X_2) - 2Cov(X_1, X_2)</code>입니다.<br>• 독립 실험(<code>Cov=0</code>): <code>16 + 25 = 41</code><br>• CRN 적용(<code>Cov=12</code>): <code>41 - 2(12) = 17</code>로 분산이 <strong>24</strong> 감소합니다."
  }
];
