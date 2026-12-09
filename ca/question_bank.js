window.QUIZ_POOL = [
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2017-하계 #1",
    "stemHtml": "다음 중 컴퓨터 시스템의 주요 구성요소가 아닌 것은?",
    "choices": [
      "출력장치",
      "시스템버스",
      "중앙처리장치",
      "링 장치"
    ],
    "answer": 3,
    "okMsg": "컴퓨터 시스템의 4대 기본 구성요소는 CPU, 주기억장치, 입출력장치, 시스템버스입니다.",
    "explanationHtml": "컴퓨터 시스템은 크게 &lt;b&gt;중앙처리장치(CPU)&lt;/b&gt;, &lt;b&gt;주기억장치&lt;/b&gt;, &lt;b&gt;입력·출력장치&lt;/b&gt;, 그리고 이들을 연결하는 &lt;b&gt;시스템버스&lt;/b&gt;로 구성됩니다. &lt;b&gt;링 장치&lt;/b&gt;는 네트워크 토폴로지 개념이며 컴퓨터 시스템의 주요 구성요소가 아닙니다.",
    "id": "CA-001"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2017-하계 #2",
    "stemHtml": "다음 설명에 해당하는 컴퓨터 구성요소는?<br>&lt;blockquote&gt;컴퓨터의 두뇌에 해당하는 부분으로서, 실제 연산을 수행하며 컴퓨터의 각 요소들을 순서에 맞추어 작동시키는 제어작용을 한다.&lt;/blockquote&gt;",
    "choices": [
      "주기억장치",
      "시스템버스",
      "캐시 기억장치",
      "중앙처리장치"
    ],
    "answer": 3,
    "okMsg": "연산(ALU)과 제어(CU)를 담당하는 컴퓨터의 두뇌는 중앙처리장치(CPU)입니다.",
    "explanationHtml": "&lt;b&gt;중앙처리장치(CPU)&lt;/b&gt;는 산술·논리 연산을 수행하는 &lt;b&gt;처리장치(연산장치)&lt;/b&gt;와 명령어를 해독해 각 장치의 동작을 통제하는 &lt;b&gt;제어장치&lt;/b&gt;로 구성되어 컴퓨터의 두뇌 역할을 합니다.",
    "id": "CA-002"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2017-하계 #3",
    "stemHtml": "다음 중 &lt;b&gt;프로그램 내장 방식(Stored-Program Concept)&lt;/b&gt;에 대한 설명으로 적절한 것은?",
    "choices": [
      "컴퓨터 내부에 숫자 형태로 사용될 프로그램을 고정시켜 사용하는 방식",
      "프로그램의 명령어가 필요할 때마다 입력장치를 통해 읽어 들이는 방식",
      "프로그램을 중앙처리장치에 영구적으로 기억시키는 방식",
      "2진 코드의 형태로서 컴퓨터 명령어를 주기억장치에 저장시키는 방식"
    ],
    "answer": 3,
    "okMsg": "폰 노이만이 제안한 프로그램 내장 방식은 명령어와 데이터를 2진 코드로 주기억장치에 저장해 순차 실행합니다.",
    "explanationHtml": "&lt;b&gt;프로그램 내장 방식&lt;/b&gt;은 명령어와 데이터를 모두 2진 코드 형태로 &lt;b&gt;주기억장치(Main Memory)&lt;/b&gt;에 저장해 두고, CPU가 이를 순차적으로 인출(Fetch)하여 실행하는 방식입니다.",
    "id": "CA-003"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2012-2 기말 #1",
    "stemHtml": "다음 중 컴퓨터의 발전과정의 소자 특징들이 발전 순서대로 올바르게 열거된 것은?",
    "choices": [
      "트랜지스터 - 진공관 - 집적회로(IC) - 대규모 집적회로(LSI)",
      "진공관 - 집적회로(IC) - 트랜지스터 - 대규모 집적회로(LSI)",
      "집적회로(IC) - 진공관 - 대규모 집적회로(LSI) - 트랜지스터",
      "진공관 - 트랜지스터 - 집적회로(IC) - 대규모 집적회로(LSI)"
    ],
    "answer": 3,
    "okMsg": "컴퓨터 세대별 핵심 소자는 진공관(1세대) → 트랜지스터(2세대) → IC(3세대) → LSI/VLSI(4세대) 순입니다.",
    "explanationHtml": "1세대 &lt;b&gt;진공관&lt;/b&gt;(ENIAC 등) → 2세대 &lt;b&gt;트랜지스터&lt;/b&gt; → 3세대 &lt;b&gt;집적회로(IC)&lt;/b&gt; → 4세대 &lt;b&gt;대규모 집적회로(LSI/VLSI)&lt;/b&gt; 순서로 소형화·고속화되었습니다.",
    "id": "CA-004"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2014-2 기말 #11",
    "stemHtml": "컴퓨터 내부에서 제어장치와 처리장치(데이터 경로) 사이의 상호작용 시, 제어장치에서 처리장치로 전달되는 신호 (A)와 처리장치에서 제어장치로 피드백되는 신호 (B)를 순서대로 바르게 나열한 것은?",
    "choices": [
      "입력 데이터, 출력 데이터",
      "제어신호, 상태신호",
      "제어장치, 처리장치",
      "처리신호, 제어신호"
    ],
    "answer": 1,
    "okMsg": "제어장치는 처리장치에 제어신호를 보내고, 처리장치는 연산 결과의 상태신호(플래그)를 제어장치로 돌려줍니다.",
    "explanationHtml": "&lt;b&gt;제어장치 → 처리장치&lt;/b&gt; 방향으로는 마이크로연산을 지시하는 &lt;b&gt;제어신호(Control Signal)&lt;/b&gt;가 전달되고, &lt;b&gt;처리장치 → 제어장치&lt;/b&gt; 방향으로는 자리올림·제로·부호·오버플로 등의 &lt;b&gt;상태신호(Status Signal)&lt;/b&gt;가 전달됩니다.",
    "id": "CA-005"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2016-하계 #4",
    "stemHtml": "두 입력 <code>A</code>, <code>B</code>가 서로 다를 때에만 출력이 <code>1</code>이 되고, 서로 같으면 출력이 <code>0</code>이 되는 논리게이트는?",
    "choices": [
      "XOR 게이트",
      "XNOR 게이트",
      "NAND 게이트",
      "NOR 게이트"
    ],
    "answer": 0,
    "okMsg": "두 입력이 서로 다를 때 1을 출력하는 게이트는 배타적 논리합(XOR)입니다.",
    "explanationHtml": "&lt;b&gt;XOR(Exclusive-OR)&lt;/b&gt; 게이트는 <code>F = A ⊕ B = A'B + AB'</code>로 정의되며, 두 입력이 서로 다를 때(<code>0,1</code> 또는 <code>1,0</code>)만 출력이 <code>1</code>이 됩니다. 반대로 같을 때 1을 출력하는 것은 XNOR입니다.",
    "id": "CA-006"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2015-하계 #2",
    "stemHtml": "다음 중 어떤 논리함수라도 단독 한 종류의 게이트만으로 구현할 수 있는 &lt;b&gt;범용 게이트(Universal Gate)&lt;/b&gt;만으로 짝지어진 것은?",
    "choices": [
      "AND, OR",
      "XOR, XNOR",
      "NAND, NOR",
      "NOT, XOR"
    ],
    "answer": 2,
    "okMsg": "NAND와 NOR 게이트는 각각 단독으로 NOT, AND, OR을 모두 구현할 수 있는 범용 게이트입니다.",
    "explanationHtml": "&lt;b&gt;NAND&lt;/b&gt;와 &lt;b&gt;NOR&lt;/b&gt; 게이트는 입력을 묶어 NOT을 만들 수 있고, 이를 조합해 AND·OR까지 모두 구현 가능하므로 &lt;b&gt;범용 게이트(완전 논리소자)&lt;/b&gt;라고 합니다.",
    "id": "CA-007"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2018-하계 #3",
    "stemHtml": "불대수의 &lt;b&gt;드모르간 정리(De Morgan's Theorem)&lt;/b&gt;를 올바르게 표현한 것은?",
    "choices": [
      "(A + B)' = A' + B'",
      "(A · B)' = A' · B'",
      "(A + B)' = A' · B'",
      "A + (B · C) = (A + B) · C"
    ],
    "answer": 2,
    "okMsg": "드모르간 정리에 의해 합의 보수는 보수의 곱, 곱의 보수는 보수의 합입니다.",
    "explanationHtml": "드모르간 정리는 <code>(A + B)' = A' · B'</code> 및 <code>(A · B)' = A' + B'</code>입니다. 보수를 분배할 때 연산자(<code>+</code> ↔ <code>·</code>)가 반전됩니다.",
    "id": "CA-008"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2019-하계 #2",
    "stemHtml": "다음 중 불대수의 &lt;b&gt;흡수법칙(Absorption Law)&lt;/b&gt;에 해당하는 식은?",
    "choices": [
      "A + A · B = A",
      "A + A' = 1",
      "A · (B + C) = A·B + A·C",
      "(A')' = A"
    ],
    "answer": 0,
    "okMsg": "A + AB = A(1 + B) = A·1 = A로 흡수법칙이 성립합니다.",
    "explanationHtml": "&lt;b&gt;흡수법칙&lt;/b&gt;은 <code>A + AB = A</code> 및 <code>A(A + B) = A</code>입니다. <code>A + A' = 1</code>은 보수법칙, <code>A(B+C)=AB+AC</code>는 분배법칙, <code>(A')'=A</code>는 이중부정(대합) 법칙입니다.",
    "id": "CA-009"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2017-하계 #45",
    "stemHtml": "다음 중 컴퓨터 내부장치(CPU·주기억장치)와 입출력장치의 차이점으로 볼 수 &lt;b&gt;없는&lt;/b&gt; 것은?",
    "choices": [
      "데이터 전송 속도의 차이",
      "데이터 처리 단위의 차이",
      "에러율의 차이",
      "전원 전압의 절대적 동일성"
    ],
    "answer": 3,
    "okMsg": "내부장치와 입출력장치는 속도, 처리단위, 에러율, 신호 종류 등에서 큰 차이를 보입니다.",
    "explanationHtml": "컴퓨터 내부장치와 주변 입출력장치 사이에는 &lt;b&gt;데이터 전송 속도&lt;/b&gt;, &lt;b&gt;데이터 처리 단위(워드 vs 바이트/비트)&lt;/b&gt;, &lt;b&gt;에러율&lt;/b&gt;, &lt;b&gt;데이터 신호 종류(디지털 vs 아날로그/기계적)&lt;/b&gt; 등의 차이가 존재하므로 별도의 입출력 인터페이스가 필요합니다.",
    "id": "CA-010"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "컴퓨터의 시스템버스(System Bus)를 구성하는 3가지 버스로 올바르게 짝지어진 것은?",
    "choices": [
      "데이터 버스, 주소 버스, 제어 버스",
      "데이터 버스, 명령어 버스, 캐시 버스",
      "주소 버스, 인터럽트 버스, 입출력 버스",
      "제어 버스, 상태 버스, 클럭 버스"
    ],
    "answer": 0,
    "okMsg": "시스템버스는 데이터 버스, 주소 버스, 제어 버스의 3종으로 구성됩니다.",
    "explanationHtml": "&lt;b&gt;시스템버스&lt;/b&gt;는 데이터를 양방향 전송하는 &lt;b&gt;데이터 버스&lt;/b&gt;, 기억장치/포트 주소를 단방향 전송하는 &lt;b&gt;주소 버스&lt;/b&gt;, 읽기/쓰기 및 타이밍 신호를 전달하는 &lt;b&gt;제어 버스&lt;/b&gt;로 나뉩니다.",
    "id": "CA-011"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "두 입력이 모두 <code>1</code>일 때에만 출력이 <code>0</code>이 되고, 나머지 경우에는 모두 <code>1</code>을 출력하는 논리게이트는?",
    "choices": [
      "NOR 게이트",
      "NAND 게이트",
      "XNOR 게이트",
      "AND 게이트"
    ],
    "answer": 1,
    "okMsg": "AND 출력(1,1일 때만 1)을 반전시킨 것이 NAND 게이트입니다.",
    "explanationHtml": "&lt;b&gt;NAND&lt;/b&gt; 게이트는 <code>F = (A · B)'</code>이므로 두 입력이 모두 <code>1</code>일 때만 출력이 <code>0</code>이고, 하나라도 <code>0</code>이면 출력이 <code>1</code>입니다.",
    "id": "CA-012"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "불대수에서 <code>A + 1</code>과 <code>A · 0</code>의 결과를 순서대로 올바르게 나타낸 것은?",
    "choices": [
      "A, 0",
      "1, A",
      "1, 0",
      "A, 1"
    ],
    "answer": 2,
    "okMsg": "지배법칙에 의해 A + 1 = 1, A · 0 = 0입니다.",
    "explanationHtml": "불대수의 지배법칙(경계법칙)에 따라 어떤 변수 <code>A</code>에 대해서도 <code>A + 1 = 1</code>이며, <code>A · 0 = 0</code>이 항상 성립합니다.",
    "id": "CA-013"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "다음 중 불대수의 &lt;b&gt;분배법칙&lt;/b&gt;으로 올바른 것은? (일반 산술 대수와 달리 불대수에서만 성립하는 형태 포함)",
    "choices": [
      "A + (B · C) = (A + B) · (A + C)",
      "A + (B · C) = (A · B) + (A · C)",
      "A · (B + C) = (A + B) · (A + C)",
      "A + B = A · B"
    ],
    "answer": 0,
    "okMsg": "불대수에서는 곱셈의 덧셈 분배뿐 아니라 덧셈의 곱셈 분배 A+(BC)=(A+B)(A+C)도 성립합니다.",
    "explanationHtml": "불대수에서는 <code>A(B+C) = AB + AC</code>뿐만 아니라 쌍대 원리에 의해 <code>A + BC = (A+B)(A+C)</code>도 성립합니다. 우변을 전개하면 <code>AA + AC + AB + BC = A(1+C+B) + BC = A + BC</code>로 확인됩니다.",
    "id": "CA-014"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.01 보강",
    "stemHtml": "컴퓨터 구조에서 중앙처리장치(CPU) 내부의 핵심 구성요소 3가지로 가장 적절한 것은?",
    "choices": [
      "주기억장치(RAM), 보조기억장치(SSD), 캐시메모리",
      "산술논리연산장치(ALU), 제어장치(CU), 레지스터",
      "입력장치, 출력장치, 시스템버스(주소·데이터·제어)",
      "명령어 디코더, 우선순위 인코더, 프로그램 카운터"
    ],
    "answer": 1,
    "okMsg": "CPU 내부는 ALU, 제어장치(CU), 레지스터 집합으로 구성됩니다.",
    "explanationHtml": "&lt;b&gt;CPU&lt;/b&gt;는 연산을 담당하는 &lt;b&gt;ALU&lt;/b&gt;, 명령어 해독과 제어신호 생성을 담당하는 &lt;b&gt;제어장치(CU)&lt;/b&gt;, 그리고 초고속 임시 저장소인 &lt;b&gt;레지스터(Register)&lt;/b&gt;로 이루어집니다.",
    "id": "CA-015"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[중·응용] EP.01 응용",
    "stemHtml": "불식 <code>F = (A + B)' + (A' + B)'</code>을 드모르간 정리와 불대수 법칙으로 간소화한 결과는?",
    "choices": [
      "A'",
      "B'",
      "A' · B'",
      "A + B'"
    ],
    "answer": 1,
    "okMsg": "드모르간 정리를 적용하면 A'B' + AB' = (A'+A)B' = B'가 됩니다.",
    "explanationHtml": "드모르간 정리를 적용하면 <code>(A + B)' = A'B'</code>, <code>(A' + B)' = AB'</code>입니다. 따라서 <code>F = A'B' + AB' = (A' + A)B' = 1 · B' = B'</code>로 간소화됩니다.",
    "id": "CA-016"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[중·응용] EP.01 응용",
    "stemHtml": "불식 <code>F = A · B + A · B' + A' · B</code>를 가장 간단히 간소화한 결과는?",
    "choices": [
      "A · B",
      "A' + B'",
      "A + B",
      "A ⊕ B"
    ],
    "answer": 2,
    "okMsg": "A(B+B') + A'B = A + A'B = A + B로 간소화됩니다.",
    "explanationHtml": "앞의 두 항을 묶으면 <code>A(B + B') = A · 1 = A</code>입니다. 남은 식 <code>A + A'B</code>에 분배법칙을 적용하면 <code>(A + A')(A + B) = 1 · (A + B) = A + B</code>가 됩니다.",
    "id": "CA-017"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[중·응용] EP.01 응용",
    "stemHtml": "3입력 논리회로 <code>F = (A ⊕ B) · C'</code>에서 <code>A=1, B=0, C=0</code>일 때 출력 <code>F</code>의 값은?",
    "choices": [
      "0",
      "1",
      "A'",
      "판별 불가"
    ],
    "answer": 1,
    "okMsg": "1 ⊕ 0 = 1이고 0' = 1이므로 1 · 1 = 1입니다.",
    "explanationHtml": "<code>A=1, B=0</code>이므로 <code>A ⊕ B = 1 ⊕ 0 = 1</code>입니다. 또한 <code>C=0</code>이므로 <code>C' = 1</code>입니다. 따라서 <code>F = 1 · 1 = 1</code>입니다.",
    "id": "CA-018"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[상·심화] EP.01 심화",
    "stemHtml": "2입력 &lt;b&gt;NAND 게이트만&lt;/b&gt;을 사용하여 2입력 &lt;b&gt;OR 게이트&lt;/b&gt;(<code>F = A + B</code>)를 구현할 때 필요한 최소 NAND 게이트 개수는?",
    "choices": [
      "1개",
      "2개",
      "3개",
      "4개"
    ],
    "answer": 2,
    "okMsg": "드모르간 정리 A+B = ((A)'·(B)')'에 따라 NOT 2개 + NAND 1개 = 총 3개가 필요합니다.",
    "explanationHtml": "드모르간 정리에 의해 <code>A + B = (A' · B')'</code>입니다. NAND 게이트 2개로 각각 <code>A' = (A·A)'</code>, <code>B' = (B·B)'</code>를 만들고, 이 두 출력을 세 번째 NAND 게이트에 입력하면 <code>(A'·B')' = A + B</code>가 완성되므로 최소 &lt;b&gt;3개&lt;/b&gt;가 필요합니다.",
    "id": "CA-019"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[상·심화] EP.01 심화",
    "stemHtml": "불함수 <code>F(A, B, C) = A·B + A'·C + B·C</code>를 불대수의 합의 정리(Consensus Theorem)로 간소화한 결과로 올바른 것은?",
    "choices": [
      "A·B + A'·C",
      "A·B + B·C",
      "A'·C + B·C",
      "A + B + C"
    ],
    "answer": 0,
    "okMsg": "합의 정리 XY + X'Z + YZ = XY + X'Z에 의해 중복항 BC가 제거됩니다.",
    "explanationHtml": "<code>B·C = (A + A')·B·C = A·B·C + A'·B·C</code>이므로, <code>F = AB + ABC + A'C + A'BC = AB(1+C) + A'C(1+B) = AB + A'C</code>가 됩니다. <code>BC</code>는 중복항(Consensus term)으로 소거됩니다.",
    "id": "CA-020"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2015-하계 #4",
    "stemHtml": "조합논리회로(Combinational Logic Circuit)의 특징으로 가장 적절한 것은?",
    "choices": [
      "현재의 입력값뿐만 아니라 이전의 출력 상태도 현재 출력에 영향을 미친다.",
      "기억소자(플립플롭)와 클럭 신호가 반드시 필요하다.",
      "상태표와 상태도를 통해서만 설계할 수 있다.",
      "현재의 입력값들의 조합에 의해서만 출력값이 결정된다."
    ],
    "answer": 3,
    "okMsg": "조합논리회로는 기억소자 없이 오직 현재 입력의 조합만으로 출력이 결정됩니다.",
    "explanationHtml": "&lt;b&gt;조합논리회로&lt;/b&gt;는 내부 기억소자(피드백 경로)가 없어 출력이 오직 &lt;b&gt;현재 입력값의 조합&lt;/b&gt;에만 의존합니다. 반가산기, 전가산기, 디코더, 인코더, 멀티플렉서 등이 대표적입니다.",
    "id": "CA-021"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2016-하계 #6",
    "stemHtml": "2개의 1비트 이진수 <code>X</code>, <code>Y</code>를 더하여 합(<code>S</code>)과 자리올림(<code>C</code>)을 출력하는 &lt;b&gt;반가산기(Half Adder)&lt;/b&gt;의 논리식으로 올바른 것은?",
    "choices": [
      "S = X · Y, C = X ⊕ Y",
      "S = X + Y, C = X · Y",
      "S = X ⊕ Y, C = X + Y",
      "S = X ⊕ Y, C = X · Y"
    ],
    "answer": 3,
    "okMsg": "반가산기의 합은 XOR(X⊕Y), 자리올림은 AND(X·Y)로 구현됩니다.",
    "explanationHtml": "반가산기 진리표에서 <code>X=1, Y=1</code>일 때 <code>S=0, C=1</code>이고, 둘 중 하나만 1일 때 <code>S=1, C=0</code>입니다. 따라서 합 <code>S = X ⊕ Y</code>, 자리올림 <code>C = X · Y</code>입니다.",
    "id": "CA-022"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2017-하계 #5",
    "stemHtml": "&lt;b&gt;전가산기(Full Adder)&lt;/b&gt;를 반가산기(Half Adder)와 기본 논리게이트를 이용해 구성할 때 필요한 부품 조합으로 올바른 것은?",
    "choices": [
      "반가산기 1개 + AND 게이트 1개",
      "반가산기 3개 + XOR 게이트 1개",
      "반가산기 2개 + AND 게이트 1개",
      "반가산기 2개 + OR 게이트 1개"
    ],
    "answer": 3,
    "okMsg": "전가산기는 반가산기 2개와 두 자리올림을 합치는 OR 게이트 1개로 구성됩니다.",
    "explanationHtml": "전가산기는 입력 <code>X, Y</code>를 첫 번째 반가산기에 넣고, 그 합과 하위 자리올림 <code>C_in</code>을 두 번째 반가산기에 넣은 뒤, 두 반가산기의 자리올림 출력을 &lt;b&gt;OR 게이트 1개&lt;/b&gt;로 결합하여 최종 <code>C_out</code>을 생성합니다.",
    "id": "CA-023"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2018-하계 #5",
    "stemHtml": "<code>n</code>개의 입력선으로부터 최대 <code>2ⁿ</code>개의 출력선 중 입력 이진 코드에 해당하는 단 하나의 출력선만 활성화하는 조합논리회로는?",
    "choices": [
      "인코더(Encoder)",
      "디코더(Decoder)",
      "멀티플렉서(Multiplexer)",
      "전가산기(Full Adder)"
    ],
    "answer": 1,
    "okMsg": "n개 입력을 2ⁿ개 출력 중 하나로 해독해 활성화하는 회로는 디코더입니다.",
    "explanationHtml": "&lt;b&gt;디코더(Decoder)&lt;/b&gt;는 <code>n</code>비트 이진 코드를 입력받아 최대 <code>2ⁿ</code>개의 출력선 중 해당 코드에 대응하는 1개의 출력선만 <code>1</code>(활성)로 만드는 조합회로입니다.",
    "id": "CA-024"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2019-하계 #4",
    "stemHtml": "디코더(Decoder)와 정반대의 기능을 수행하며, 최대 <code>2ⁿ</code>개의 입력선 중 활성화된 입력에 대응하는 <code>n</code>비트 이진 코드를 출력하는 회로는?",
    "choices": [
      "인코더(Encoder)",
      "디멀티플렉서(Demultiplexer)",
      "비교기(Comparator)",
      "시프트 레지스터(Shift Register)"
    ],
    "answer": 0,
    "okMsg": "2ⁿ개 입력을 n비트 2진 코드로 부호화하는 회로는 인코더입니다.",
    "explanationHtml": "&lt;b&gt;인코더(Encoder)&lt;/b&gt;는 최대 <code>2ⁿ</code>개의 입력선 중 하나가 활성화되었을 때, 그 입력에 해당하는 <code>n</code>비트 2진 코드를 출력하는 부호화 회로입니다.",
    "id": "CA-025"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2016-하계 #7",
    "stemHtml": "여러 개의 데이터 입력선 중에서 선택선(Selection Line)의 비트 조합에 따라 단 하나의 입력을 선택하여 출력선으로 내보내는 조합논리회로는?",
    "choices": [
      "디코더(Decoder)",
      "인코더(Encoder)",
      "전감산기(Full Subtractor)",
      "멀티플렉서(Multiplexer)"
    ],
    "answer": 3,
    "okMsg": "여러 입력 중 선택신호로 하나를 골라 단일 출력으로 보내는 회로는 멀티플렉서(MUX)입니다.",
    "explanationHtml": "&lt;b&gt;멀티플렉서(MUX, 데이터 선택기)&lt;/b&gt;는 <code>2ⁿ</code>개의 입력 데이터 중 <code>n</code>개의 선택 입력(Selection Input)이 지정하는 하나의 입력을 단일 출력으로 전달합니다.",
    "id": "CA-026"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2018-하계 #6",
    "stemHtml": "<code>16 × 1</code> 멀티플렉서(MUX)를 구성할 때 필요한 선택선(Selection Line)의 개수는?",
    "choices": [
      "2개",
      "3개",
      "4개",
      "8개"
    ],
    "answer": 2,
    "okMsg": "2⁴ = 16이므로 16개 입력 중 하나를 선택하려면 4개의 선택선이 필요합니다.",
    "explanationHtml": "<code>2ⁿ × 1</code> 멀티플렉서에는 <code>n</code>개의 선택선이 필요합니다. <code>16 = 2⁴</code>이므로 선택선은 &lt;b&gt;4개&lt;/b&gt;입니다.",
    "id": "CA-027"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2015-하계 #5",
    "stemHtml": "카르노맵(Karnaugh Map)을 이용한 불함수 간소화에서, 인접한 <code>1</code>들을 묶을 때 허용되는 묶음의 크기로 올바른 것은?",
    "choices": [
      "2의 배수(2, 4, 6, 8개)",
      "2의 거듭제곱(1, 2, 4, 8개 등)",
      "3의 거듭제곱(1, 3, 9개)",
      "임의의 직사각형 크기"
    ],
    "answer": 1,
    "okMsg": "카르노맵에서는 반드시 2의 거듭제곱(1, 2, 4, 8, ...) 크기의 직사각형으로만 묶을 수 있습니다.",
    "explanationHtml": "카르노맵에서 인접 셀은 1개 변수만 다른 그레이 코드 순서로 배치되므로, 변수를 소거하려면 반드시 &lt;b&gt;<code>2^k</code>개(1, 2, 4, 8, ...)&lt;/b&gt; 단위로 묶어야 합니다. 6개처럼 2의 거듭제곱이 아닌 묶음은 불가능합니다.",
    "id": "CA-028"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2017-하계 #6",
    "stemHtml": "3변수 카르노맵(<code>A, B, C</code>)에서 인접한 <code>1</code>이 &lt;b&gt;4개&lt;/b&gt; 묶였을 때, 이 묶음이 나타내는 곱항(Product Term)에 남는 변수의 개수는?",
    "choices": [
      "0개",
      "1개",
      "2개",
      "3개"
    ],
    "answer": 1,
    "okMsg": "3변수 맵에서 4(=2²)개를 묶으면 2개 변수가 소거되어 1개 변수만 남습니다.",
    "explanationHtml": "<code>n</code>변수 카르노맵에서 <code>2^k</code>개의 셀을 묶으면 <code>k</code>개의 변수가 소거되고 <code>n - k</code>개의 변수가 남습니다. 3변수에서 <code>4 = 2²</code>개를 묶으면 <code>3 - 2 = 1</code>개의 변수만 남습니다.",
    "id": "CA-029"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2019-하계 #5",
    "stemHtml": "카르노맵에서 입력 조건이 실제로 발생하지 않거나 출력값이 0이든 1이든 상관없는 &lt;b&gt;무관조건(Don't Care Condition, X)&lt;/b&gt;의 활용 방법으로 올바른 것은?",
    "choices": [
      "반드시 0으로만 취급하여 묶음에서 제외한다.",
      "반드시 1로만 취급하여 모든 X를 묶어야 한다.",
      "무관조건이 있으면 카르노맵 간소화를 적용할 수 없다.",
      "간소화에 유리할 때만 1로 간주하여 묶음에 포함시키고, 불필요하면 0으로 무시한다."
    ],
    "answer": 3,
    "okMsg": "무관조건(X)은 1의 묶음을 더 크게 만드는 데 도움이 될 때만 1로 포함시킵니다.",
    "explanationHtml": "&lt;b&gt;무관조건(Don't Care, <code>d</code> 또는 <code>X</code>)&lt;/b&gt;은 기존 <code>1</code>들과 함께 더 큰 <code>2^k</code> 묶음을 만들 수 있을 때만 선택적으로 <code>1</code>로 취급하고, 굳이 단독으로 묶을 필요는 없습니다.",
    "id": "CA-030"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "3개의 입력(<code>A, B, C_in</code>)을 받아 합(<code>S</code>)과 자리올림(<code>C_out</code>)을 출력하는 전가산기에서 <code>A=1, B=1, C_in=1</code>일 때 출력 <code>(C_out, S)</code>는?",
    "choices": [
      "(0, 1)",
      "(1, 0)",
      "(1, 1)",
      "(0, 0)"
    ],
    "answer": 2,
    "okMsg": "1 + 1 + 1 = 3 = (11)₂이므로 C_out=1, S=1입니다.",
    "explanationHtml": "전가산기에서 세 입력의 산술합은 <code>1 + 1 + 1 = 3 = (11)₂</code>입니다. 따라서 자리올림 <code>C_out = 1</code>, 합 <code>S = 1</code>이 출력됩니다.",
    "id": "CA-031"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "<code>3 × 8</code> 디코더에서 입력 <code>(A₂, A₁, A₀) = (1, 0, 1)</code>이 인가되었을 때 활성화(<code>1</code>)되는 출력선은?",
    "choices": [
      "D₃",
      "D₄",
      "D₅",
      "D₆"
    ],
    "answer": 2,
    "okMsg": "2진수 (101)₂ = 5이므로 출력선 D₅가 활성화됩니다.",
    "explanationHtml": "입력 <code>(101)₂ = 4 + 0 + 1 = 5</code>이므로 <code>3 × 8</code> 디코더의 8개 출력선(<code>D₀~D₇</code>) 중 &lt;b&gt;<code>D₅</code>&lt;/b&gt;만 <code>1</code>이 되고 나머지는 <code>0</code>이 됩니다.",
    "id": "CA-032"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "단일 입력 데이터를 선택신호에 따라 <code>2ⁿ</code>개의 출력선 중 지정된 하나의 출력선으로 분배하는 조합논리회로는?",
    "choices": [
      "멀티플렉서(MUX)",
      "디멀티플렉서(DEMUX)",
      "인코더(Encoder)",
      "반가산기(Half Adder)"
    ],
    "answer": 1,
    "okMsg": "단일 입력을 선택신호에 따라 여러 출력선 중 하나로 보내는 회로는 디멀티플렉서입니다.",
    "explanationHtml": "&lt;b&gt;디멀티플렉서(DEMUX, 데이터 분배기)&lt;/b&gt;는 멀티플렉서와 반대로 1개의 입력 데이터를 <code>n</code>개의 선택신호에 따라 <code>2ⁿ</code>개의 출력선 중 하나로 전달합니다.",
    "id": "CA-033"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "4변수 카르노맵(<code>A, B, C, D</code>)의 전체 셀(최소항) 개수는 몇 개인가?",
    "choices": [
      "8개",
      "12개",
      "16개",
      "32개"
    ],
    "answer": 2,
    "okMsg": "n변수 카르노맵의 셀 수는 2ⁿ개이므로 4변수는 2⁴ = 16개입니다.",
    "explanationHtml": "변수가 <code>n</code>개일 때 가능한 최소항(Minterm)의 수는 <code>2ⁿ</code>개입니다. 따라서 4변수 카르노맵은 <code>2⁴ = 16</code>개의 셀(4×4 격자)로 구성됩니다.",
    "id": "CA-034"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.02 보강",
    "stemHtml": "카르노맵에서 행과 열의 비트 순서를 <code>00, 01, 10, 11</code>이 아니라 <code>00, 01, 11, 10</code>으로 배열하는 이유는?",
    "choices": [
      "각 셀의 이진 좌표를 10진수 크기 순서와 일대일로 정확히 일치시키기 위해",
      "인접한 두 셀 사이에 1비트만 변하도록(그레이 코드) 하기 위해",
      "카르노맵에 배치되는 모든 인접 셀의 최소항 번호를 짝수로 맞추기 위해",
      "논리 게이트 전파 지연을 줄여 조합 회로의 클럭 주기를 절반으로 줄이기 위해"
    ],
    "answer": 1,
    "okMsg": "인접 셀 간 1비트만 차이나는 그레이 코드 배열 덕분에 묶을 때 해당 변수가 소거됩니다.",
    "explanationHtml": "<code>00 → 01 → 11 → 10</code>은 인접 코드 간 해밍 거리가 1인 &lt;b&gt;그레이 코드(Gray Code)&lt;/b&gt;입니다. 덕분에 인접한 두 셀을 묶으면 변화하는 1개 변수가 <code>X + X' = 1</code>로 깔끔하게 소거됩니다.",
    "id": "CA-035"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[중·응용] EP.02 응용",
    "stemHtml": "3변수 불함수 <code>F(A, B, C) = Σm(0, 1, 2, 3)</code>을 카르노맵으로 간소화한 결과는?",
    "choices": [
      "A'",
      "A",
      "B'",
      "C'"
    ],
    "answer": 0,
    "okMsg": "최소항 0(000), 1(001), 2(010), 3(011)은 모두 A=0인 영역이므로 F = A'입니다.",
    "explanationHtml": "<code>m₀=000, m₁=001, m₂=010, m₃=011</code>은 <code>A=0</code>인 4개의 셀 전체에 해당합니다. <code>B</code>와 <code>C</code>가 모두 변하면서 소거되므로 <code>F = A'</code>입니다.",
    "id": "CA-036"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[중·응용] EP.02 응용",
    "stemHtml": "3변수 불함수 <code>F(A, B, C) = Σm(1, 3, 5, 7)</code>을 카르노맵으로 간소화한 결과는?",
    "choices": [
      "A",
      "B",
      "C",
      "A' + C"
    ],
    "answer": 2,
    "okMsg": "홀수 최소항 1(001), 3(011), 5(101), 7(111)은 모두 C=1이므로 F = C입니다.",
    "explanationHtml": "<code>m₁=001, m₃=011, m₅=101, m₇=111</code>은 공통으로 최하위 비트 <code>C=1</code>이고 <code>A, B</code>는 모든 조합(00,01,10,11)을 취합니다. 따라서 <code>F = C</code>로 간소화됩니다.",
    "id": "CA-037"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[중·응용] EP.02 응용",
    "stemHtml": "4비트 병렬 가산기(Ripple Carry Adder)로 두 이진수 <code>A = (1011)₂</code>와 <code>B = (0110)₂</code>를 더할 때(초기 <code>C₀ = 0</code>), 최종 출력 <code>(C₄, S₃S₂S₁S₀)</code>는?",
    "choices": [
      "(1, 0001)",
      "(0, 1101)",
      "(1, 0011)",
      "(1, 0101)"
    ],
    "answer": 0,
    "okMsg": "1011(11) + 0110(6) = 17 = (10001)₂이므로 C₄=1, 합은 0001입니다.",
    "explanationHtml": "십진수로 검증하면 <code>(1011)₂ = 11</code>, <code>(0110)₂ = 6</code>이며 합은 <code>17 = 16 + 1 = (10001)₂</code>입니다. 따라서 최종 캐리 <code>C₄ = 1</code>, 4비트 합 <code>S₃S₂S₁S₀ = 0001</code>입니다.",
    "id": "CA-038"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[상·심화] EP.02 심화",
    "stemHtml": "4변수 불함수 <code>F(A, B, C, D) = Σm(0, 2, 8, 10)</code>을 카르노맵으로 간소화한 결과는? (맵의 네 모서리 인접성 활용)",
    "choices": [
      "B' · D'",
      "A' · C'",
      "B' · C'",
      "A' · D'"
    ],
    "answer": 0,
    "okMsg": "네 모서리 m0(0000), m2(0010), m8(1000), m10(1010)은 공통으로 B=0, D=0이므로 B'·D'입니다.",
    "explanationHtml": "4변수 카르노맵은 상하·좌우 끝이 순환 인접합니다. <code>m₀=0000, m₂=0010, m₈=1000, m₁₀=1010</code>은 맵의 네 모서리를 이루며 하나의 4셀 묶음이 됩니다. 변하지 않는 변수는 <code>B=0, D=0</code>뿐이므로 <code>F = B' · D'</code>입니다.",
    "id": "CA-039"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[상·심화] EP.02 심화",
    "stemHtml": "<code>4 × 1</code> 멀티플렉서(선택선 <code>S₁=A, S₀=B</code>)와 인버터만으로 3변수 불함수 <code>F(A, B, C) = Σm(1, 2, 4, 7)</code>을 구현할 때, MUX의 4개 데이터 입력 <code>(I₀, I₁, I₂, I₃)</code>에 연결해야 할 값으로 올바른 것은?",
    "choices": [
      "(C, C', C', C)",
      "(C', C, C, C')",
      "(C, C, C', C')",
      "(0, C', C, 1)"
    ],
    "answer": 0,
    "okMsg": "AB=00→m1(C), AB=01→m2(C'), AB=10→m4(C'), AB=11→m7(C)이므로 (C, C', C', C)입니다.",
    "explanationHtml": "<code>(A, B)</code>별로 <code>C</code>에 따른 출력을 정리합니다:<br>• <code>AB=00</code>: <code>m₀=0, m₁=1</code> → <code>I₀ = C</code><br>• <code>AB=01</code>: <code>m₂=1, m₃=0</code> → <code>I₁ = C'</code><br>• <code>AB=10</code>: <code>m₄=1, m₅=0</code> → <code>I₂ = C'</code><br>• <code>AB=11</code>: <code>m₆=0, m₇=1</code> → <code>I₃ = C</code><br>따라서 <code>(I₀, I₁, I₂, I₃) = (C, C', C', C)</code>입니다.",
    "id": "CA-040"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2015-하계 #6",
    "stemHtml": "순서논리회로(Sequential Logic Circuit)에 대한 설명으로 가장 적절한 것은?",
    "choices": [
      "현재 입력값만으로 출력이 결정되며 기억능력이 없다.",
      "반가산기와 디코더가 대표적인 순서논리회로이다.",
      "현재 입력값과 이전의 내부 상태(기억소자)에 의해 현재 출력과 다음 상태가 결정된다.",
      "피드백 경로가 전혀 존재하지 않는 회로이다."
    ],
    "answer": 2,
    "okMsg": "순서논리회로는 플립플롭 같은 기억소자를 포함해 현재 입력과 이전 상태 모두에 의존합니다.",
    "explanationHtml": "&lt;b&gt;순서논리회로&lt;/b&gt;는 조합논리회로에 &lt;b&gt;기억소자(플립플롭)&lt;/b&gt;와 피드백 경로를 결합한 회로로, 출력이 현재 입력과 &lt;b&gt;이전 상태&lt;/b&gt;에 의해 결정됩니다. 레지스터와 카운터가 대표적입니다.",
    "id": "CA-041"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2016-하계 #8",
    "stemHtml": "1비트의 2진 정보를 기억할 수 있는 가장 기본적인 순서논리 소자는?",
    "choices": [
      "멀티플렉서(MUX)",
      "디코더(Decoder)",
      "플립플롭(Flip-Flop)",
      "전가산기(Full Adder)"
    ],
    "answer": 2,
    "okMsg": "1비트 이진 정보를 저장하는 기본 기억소자는 플립플롭입니다.",
    "explanationHtml": "&lt;b&gt;플립플롭(Flip-Flop)&lt;/b&gt;은 클럭 신호에 동기화되어 <code>0</code> 또는 <code>1</code>의 1비트 상태를 유지·전환할 수 있는 가장 기본적인 기억소자입니다.",
    "id": "CA-042"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2017-하계 #7",
    "stemHtml": "&lt;b&gt;SR 플립플롭&lt;/b&gt;에서 <code>S=1, R=1</code>이 동시에 인가되었을 때의 동작 상태로 올바른 것은?",
    "choices": [
      "이전 상태 유지(No Change)",
      "세트(Set, Q=1)",
      "리셋(Reset, Q=0)",
      "부정 상태(Indeterminate / 금지)"
    ],
    "answer": 3,
    "okMsg": "SR 플립플롭에서 S=1, R=1은 Q와 Q'가 동시에 같아지는 모순(부정/금지 상태)을 일으킵니다.",
    "explanationHtml": "SR 플립플롭의 특성표는 <code>S=0,R=0</code>(유지), <code>S=0,R=1</code>(리셋 0), <code>S=1,R=0</code>(세트 1), <code>S=1,R=1</code>(&lt;b&gt;부정/금지&lt;/b&gt;)입니다. 이 단점을 해결한 것이 JK 플립플롭입니다.",
    "id": "CA-043"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2018-하계 #7",
    "stemHtml": "&lt;b&gt;JK 플립플롭&lt;/b&gt;에서 <code>J=1, K=1</code>이 입력되고 클럭 펄스가 인가되면 출력 <code>Q(t+1)</code>은 어떻게 변하는가?",
    "choices": [
      "항상 0으로 리셋된다.",
      "항상 1로 세트된다.",
      "이전 상태 Q(t)를 그대로 유지한다.",
      "이전 상태의 보수 Q'(t)로 반전(Toggle)된다."
    ],
    "answer": 3,
    "okMsg": "JK 플립플롭은 J=1, K=1일 때 이전 출력을 반전(Toggle)시켜 SR의 부정 상태를 해결합니다.",
    "explanationHtml": "&lt;b&gt;JK 플립플롭&lt;/b&gt;은 <code>J=K=0</code>(유지), <code>J=0,K=1</code>(0), <code>J=1,K=0</code>(1), <code>J=1,K=1</code>(&lt;b&gt;반전, Toggle: Q(t+1)=Q'(t)&lt;/b&gt;)으로 동작합니다.",
    "id": "CA-044"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2019-하계 #6",
    "stemHtml": "입력 <code>D</code>의 값이 클럭 펄스에 동기화되어 그대로 다음 상태 <code>Q(t+1) = D</code>로 전달되므로 데이터 저장(레지스터)에 가장 널리 쓰이는 플립플롭은?",
    "choices": [
      "SR 플립플롭",
      "T 플립플롭",
      "D 플립플롭",
      "비동기 래치"
    ],
    "answer": 2,
    "okMsg": "D(Data/Delay) 플립플롭은 특성방정식이 Q(t+1) = D로, 데이터 저장용 레지스터에 최적화되어 있습니다.",
    "explanationHtml": "&lt;b&gt;D 플립플롭&lt;/b&gt;은 SR 플립플롭의 두 입력 사이에 인버터를 연결해 <code>S=D, R=D'</code>로 만든 것으로, 부정 상태가 없으며 <code>Q(t+1) = D</code>가 되어 레지스터 구성에 널리 사용됩니다.",
    "id": "CA-045"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2014-하계 #8",
    "stemHtml": "JK 플립플롭의 두 입력 <code>J</code>와 <code>K</code>를 하나로 묶어 단일 입력 <code>T</code>로 만든 &lt;b&gt;T 플립플롭&lt;/b&gt;의 특성방정식으로 올바른 것은?",
    "choices": [
      "Q(t+1) = T'",
      "Q(t+1) = T · Q(t)",
      "Q(t+1) = T + Q(t)",
      "Q(t+1) = T ⊕ Q(t)"
    ],
    "answer": 3,
    "okMsg": "T=0이면 유지(Q), T=1이면 반전(Q')이므로 특성방정식은 Q(t+1) = T ⊕ Q(t)입니다.",
    "explanationHtml": "T 플립플롭은 <code>T=0</code>일 때 <code>Q(t+1)=Q(t)</code>, <code>T=1</code>일 때 <code>Q(t+1)=Q'(t)</code>이므로 <code>Q(t+1) = T'Q(t) + TQ'(t) = T ⊕ Q(t)</code>입니다. 카운터 설계에 핵심적으로 쓰입니다.",
    "id": "CA-046"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2012-2 기말 #25",
    "stemHtml": "다음 중 CPU 내부의 &lt;b&gt;레지스터(Register)&lt;/b&gt;에 대한 설명으로 가장 적절한 것은?",
    "choices": [
      "레지스터는 데이터의 임시 저장장소로서 컴퓨터의 기억장치 중에서 액세스 속도가 가장 빠르다.",
      "다음에 수행해야 할 명령어가 저장된 기억장치 주소를 저장하는 레지스터는 누산기(AC)이다.",
      "명령어 레지스터(IR)는 오퍼랜드나 연산결과를 일시적으로 저장한다.",
      "스택 포인터(SP)는 특수 레지스터로서 스택 영역에 들어있는 데이터를 저장한다."
    ],
    "answer": 0,
    "okMsg": "레지스터는 플립플롭 집합으로 CPU 내부에 위치해 기억장치 계층 중 속도가 가장 빠릅니다.",
    "explanationHtml": "&lt;b&gt;레지스터&lt;/b&gt;는 플립플롭으로 구성된 CPU 내부의 초고속 임시 저장소입니다. 다음 명령어 주소는 &lt;b&gt;PC&lt;/b&gt;, 현재 실행 중인 명령어는 &lt;b&gt;IR&lt;/b&gt;, 스택 최상위 &lt;b&gt;주소&lt;/b&gt;는 &lt;b&gt;SP&lt;/b&gt;가 저장합니다.",
    "id": "CA-047"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2016-하계 #9",
    "stemHtml": "입력되는 클럭 펄스의 개수를 세어 미리 정해진 이진 순서대로 상태가 변하는 순서논리회로는?",
    "choices": [
      "디코더(Decoder)",
      "멀티플렉서(Multiplexer)",
      "카운터(Counter)",
      "전가산기(Full Adder)"
    ],
    "answer": 2,
    "okMsg": "클럭 펄스를 계수하며 정해진 상태 순서를 순환하는 회로는 카운터입니다.",
    "explanationHtml": "&lt;b&gt;카운터(Counter)&lt;/b&gt;는 플립플롭들을 연결하여 클럭 펄스가 인가될 때마다 정해진 상태 순서(예: 0→1→2→…→15→0)를 따라 상태를 전이하는 순서논리회로입니다.",
    "id": "CA-048"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2018-하계 #9",
    "stemHtml": "아래 &lt;b&gt;4×1 MUX를 이용한 1비트 논리연산장치&lt;/b&gt; 그림에서 선택 입력이 <code>S₁ = 0, S₀ = 1</code>일 때 출력 <code>Eᵢ</code>로 수행되는 논리연산은?",
    "choices": [
      "AND (Aᵢ · Bᵢ)",
      "XOR (Aᵢ ⊕ Bᵢ)",
      "OR (Aᵢ + Bᵢ)",
      "NOT (Aᵢ')"
    ],
    "answer": 2,
    "okMsg": "S₁S₀ = 01은 MUX의 1번 입력(OR 게이트 출력)을 선택합니다.",
    "explanationHtml": "4×1 MUX 논리연산장치에서 선택신호 <code>(S₁, S₀)</code>에 따른 연산은 다음과 같습니다:<br>• <code>00</code> → 0번 입력: &lt;b&gt;AND&lt;/b&gt; (<code>Aᵢ · Bᵢ</code>)<br>• <code>01</code> → 1번 입력: &lt;b&gt;OR&lt;/b&gt; (<code>Aᵢ + Bᵢ</code>)<br>• <code>10</code> → 2번 입력: &lt;b&gt;XOR&lt;/b&gt; (<code>Aᵢ ⊕ Bᵢ</code>)<br>• <code>11</code> → 3번 입력: &lt;b&gt;NOT&lt;/b&gt; (<code>Aᵢ'</code>)",
    "diagram": "ca_q_mux4_logic",
    "id": "CA-049"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[기출] 2019-하계 #8",
    "stemHtml": "아래 &lt;b&gt;4×1 MUX 논리연산장치&lt;/b&gt;에서 <code>S₁ = 1, S₀ = 0</code>일 때, <code>Aᵢ = 1, Bᵢ = 1</code>이면 출력 <code>Eᵢ</code>의 값은?",
    "choices": [
      "0",
      "1",
      "Bᵢ'",
      "알 수 없음"
    ],
    "answer": 0,
    "okMsg": "S₁S₀ = 10은 XOR 연산을 선택하며, 1 ⊕ 1 = 0입니다.",
    "explanationHtml": "<code>S₁=1, S₀=0</code>은 2번 입력인 &lt;b&gt;XOR 게이트&lt;/b&gt;(<code>Aᵢ ⊕ Bᵢ</code>)를 선택합니다. <code>Aᵢ=1, Bᵢ=1</code>이므로 <code>1 ⊕ 1 = 0</code>이 출력됩니다.",
    "diagram": "ca_q_mux4_logic",
    "id": "CA-050"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "<code>n</code>비트의 이진 데이터를 병렬로 저장하는 레지스터를 구성하기 위해 필요한 플립플롭의 최소 개수는?",
    "choices": [
      "log₂ n개",
      "n개",
      "2n개",
      "2ⁿ개"
    ],
    "answer": 1,
    "okMsg": "플립플롭 1개가 1비트를 저장하므로 n비트 레지스터에는 n개의 플립플롭이 필요합니다.",
    "explanationHtml": "플립플롭 1개당 1비트의 정보를 기억하므로, <code>n</code>비트 레지스터를 구성하려면 정확히 &lt;b&gt;<code>n</code>개&lt;/b&gt;의 플립플롭이 필요합니다.",
    "id": "CA-051"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "클럭 펄스가 인가될 때마다 저장된 비트들을 왼쪽이나 오른쪽 인접 플립플롭으로 한 칸씩 이동시키는 레지스터는?",
    "choices": [
      "시프트 레지스터(Shift Register)",
      "병렬 가산기",
      "우선순위 인코더",
      "주소 디코더"
    ],
    "answer": 0,
    "okMsg": "비트를 좌우로 이동시키는 레지스터는 시프트 레지스터입니다.",
    "explanationHtml": "&lt;b&gt;시프트 레지스터(Shift Register)&lt;/b&gt;는 플립플롭들을 직렬로 연결하여 클럭마다 저장된 비트를 좌/우로 이동시키며, 직렬↔병렬 데이터 변환이나 곱셈·나눗셈 연산에 활용됩니다.",
    "id": "CA-052"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "동기식(Synchronous) 카운터와 비동기식(Asynchronous, 리플) 카운터를 비교한 설명으로 올바른 것은?",
    "choices": [
      "비동기식 카운터는 모든 플립플롭에 동일한 공통 클럭이 동시에 인가된다.",
      "동기식 카운터는 모든 플립플롭에 공통 클럭이 동시에 인가되어 지연 누적 문제가 적다.",
      "비동기식 카운터가 동기식 카운터보다 고속 동작에 유리하다.",
      "동기식 카운터는 플립플롭 없이 조합게이트만으로 구성된다."
    ],
    "answer": 1,
    "okMsg": "동기식 카운터는 공통 클럭이 모든 플립플롭에 동시에 들어가 리플 지연이 누적되지 않습니다.",
    "explanationHtml": "&lt;b&gt;동기식 카운터&lt;/b&gt;는 모든 플립플롭이 하나의 공통 클럭에 맞춰 동시에 상태가 바뀌므로 고속 동작이 가능합니다. 반면 &lt;b&gt;비동기식(리플) 카운터&lt;/b&gt;는 앞단 출력이 뒷단 클럭으로 들어가 전파 지연이 누적됩니다.",
    "id": "CA-053"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "아래 &lt;b&gt;4×1 MUX 논리연산장치&lt;/b&gt;에서 <code>Aᵢ</code>의 1의 보수(NOT, <code>Aᵢ'</code>)를 출력하기 위한 선택신호 <code>(S₁, S₀)</code>는?",
    "choices": [
      "(0, 0)",
      "(0, 1)",
      "(1, 0)",
      "(1, 1)"
    ],
    "answer": 3,
    "okMsg": "3번 입력(NOT 게이트)을 선택하려면 S₁=1, S₀=1을 인가해야 합니다.",
    "explanationHtml": "그림에서 3번 입력선(<code>I₃</code>)에 <code>Aᵢ</code>의 인버터(NOT) 출력이 연결되어 있으므로, 선택선 <code>(S₁, S₀) = (1, 1)</code>일 때 <code>Eᵢ = Aᵢ'</code>가 출력됩니다.",
    "diagram": "ca_q_mux4_logic",
    "id": "CA-054"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[하·이론] EP.03 보강",
    "stemHtml": "플립플롭이 클럭 펄스의 상승 에지(Rising Edge) 또는 하강 에지(Falling Edge) 순간에만 입력을 받아들여 상태를 갱신하는 방식을 무엇이라 하는가?",
    "choices": [
      "레벨 트리거(Level-Triggered)",
      "에지 트리거(Edge-Triggered)",
      "비동기 리셋(Asynchronous Reset)",
      "폴링(Polling)"
    ],
    "answer": 1,
    "okMsg": "클럭의 0→1 또는 1→0 전이 순간에만 반응하는 방식을 에지 트리거라고 합니다.",
    "explanationHtml": "클럭이 High인 구간 내내 투명하게 동작하는 래치(레벨 트리거)와 달리, &lt;b&gt;에지 트리거(Edge-Triggered)&lt;/b&gt; 플립플롭은 클럭의 상승/하강 순간에만 상태를 갱신해 레이스(Race) 현상을 방지합니다.",
    "id": "CA-055"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[중·응용] EP.03 응용",
    "stemHtml": "4비트 2진 카운터가 현재 <code>1011</code> 상태에 있을 때, 클럭 펄스가 &lt;b&gt;3번&lt;/b&gt; 더 인가된 후의 카운터 상태는?",
    "choices": [
      "1101",
      "1110",
      "1111",
      "0000"
    ],
    "answer": 1,
    "okMsg": "1011(11) + 3 = 14 = (1110)₂입니다.",
    "explanationHtml": "현재 값 <code>(1011)₂ = 11</code>에 클럭 펄스 3번이 추가되면 <code>11 + 3 = 14</code>가 됩니다. 14를 4비트 2진수로 나타내면 <code>8 + 4 + 2 = (1110)₂</code>입니다.",
    "id": "CA-056"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[중·응용] EP.03 응용",
    "stemHtml": "4비트 이진수 <code>A = 1010</code>, <code>B = 1100</code>에 대해 아래 &lt;b&gt;4×1 MUX 논리연산장치&lt;/b&gt;를 4단 병렬 연결하고 <code>S₁ = 0, S₀ = 0</code>을 인가했을 때 4비트 출력 <code>E</code>는?",
    "choices": [
      "1000",
      "1110",
      "0110",
      "0101"
    ],
    "answer": 0,
    "okMsg": "S₁S₀ = 00은 비트별 AND 연산이므로 1010 AND 1100 = 1000입니다.",
    "explanationHtml": "<code>S₁=0, S₀=0</code>은 &lt;b&gt;AND&lt;/b&gt; 연산을 선택합니다. 비트별로 계산하면 <code>1010 · 1100 = 1000</code>이 됩니다. (참고: OR=<code>1110</code>, XOR=<code>0110</code>, NOT A=<code>0101</code>)",
    "diagram": "ca_q_mux4_logic",
    "id": "CA-057"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[중·응용] EP.03 응용",
    "stemHtml": "초기 상태가 <code>Q = 0</code>인 JK 플립플롭에 클럭 펄스마다 순서대로 <code>(J,K) = (1,0) → (1,1) → (0,0) → (0,1)</code>이 입력되었다. 4번째 클럭 이후 최종 출력 <code>Q</code>는?",
    "choices": [
      "0",
      "1",
      "부정 상태",
      "토글 반복"
    ],
    "answer": 0,
    "okMsg": "0 → (1,0:세트) 1 → (1,1:반전) 0 → (0,0:유지) 0 → (0,1:리셋) 0입니다.",
    "explanationHtml": "단계별 상태 전이:<br>1) 초기 <code>Q=0</code>, 입력 <code>(1,0)</code>(Set) → <code>Q=1</code><br>2) 입력 <code>(1,1)</code>(Toggle) → <code>Q=0</code><br>3) 입력 <code>(0,0)</code>(Hold) → <code>Q=0</code><br>4) 입력 <code>(0,1)</code>(Reset) → <code>Q=0</code><br>최종 출력은 &lt;b&gt;<code>0</code>&lt;/b&gt;입니다.",
    "id": "CA-058"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[상·심화] EP.03 심화",
    "stemHtml": "<code>0</code>부터 <code>9</code>까지 10개의 상태를 순환하는 &lt;b&gt;MOD-10(10진) 카운터&lt;/b&gt;를 설계할 때 필요한 최소 플립플롭 개수와, 사용되지 않는 미사용 상태(Unused States)의 개수는?",
    "choices": [
      "플립플롭 3개, 미사용 상태 2개",
      "플립플롭 4개, 미사용 상태 6개",
      "플립플롭 4개, 미사용 상태 4개",
      "플립플롭 5개, 미사용 상태 22개"
    ],
    "answer": 1,
    "okMsg": "2³ < 10 ≤ 2⁴이므로 플립플롭 4개(총 16상태)가 필요하고, 미사용 상태는 16 - 10 = 6개입니다.",
    "explanationHtml": "10개의 상태를 표현하려면 <code>2ⁿ ≥ 10</code>을 만족하는 최소 정수 <code>n = 4</code>개의 플립플롭이 필요합니다. 4개 플립플롭은 총 <code>2⁴ = 16</code>개의 상태를 가지므로, 10개(0~9)를 제외한 &lt;b&gt;<code>16 - 10 = 6</code>개&lt;/b&gt;(10~15)가 미사용 상태가 됩니다.",
    "id": "CA-059"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[상·심화] EP.03 심화",
    "stemHtml": "&lt;b&gt;JK 플립플롭&lt;/b&gt;의 특성방정식 <code>Q(t+1) = J·Q'(t) + K'·Q(t)</code>을 이용해 현재 상태 <code>Q(t)=1</code>에서 다음 상태 <code>Q(t+1)=0</code>으로 전이시키기 위한 여기표(Excitation Table) 입력 <code>(J, K)</code>는?",
    "choices": [
      "(0, X)",
      "(1, X)",
      "(X, 0)",
      "(X, 1)"
    ],
    "answer": 3,
    "okMsg": "1 → 0 전이는 리셋(0,1) 또는 토글(1,1) 모두 가능하므로 J는 무관(X), K=1입니다.",
    "explanationHtml": "현재 <code>Q(t)=1</code>일 때 특성방정식에 대입하면 <code>Q(t+1) = J·0 + K'·1 = K'</code>입니다. <code>Q(t+1)=0</code>이 되려면 <code>K'=0</code> 즉 &lt;b&gt;<code>K=1</code>&lt;/b&gt;이어야 하며, <code>J</code>는 0이든 1이든 무관(<code>X</code>)합니다. 따라서 <code>(J, K) = (X, 1)</code>입니다.",
    "id": "CA-060"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2018-2 기말 #1",
    "stemHtml": "다음 중 컴퓨터 명령어를 구성하는 대표적인 필드가 &lt;b&gt;아닌&lt;/b&gt; 것은?",
    "choices": [
      "기억장치 주소 혹은 처리장치 레지스터를 선택하기 위한 주소 필드",
      "주소 필드에 대한 해석방법을 지정하는 방식(Mode) 필드",
      "수행할 연산을 나타내는 연산코드(OP code) 필드",
      "인터럽트 요청을 위한 제어 필드"
    ],
    "answer": 3,
    "okMsg": "컴퓨터 명령어의 3대 대표 필드는 방식(Mode), 연산코드(OP code), 주소(Address) 필드입니다.",
    "explanationHtml": "컴퓨터 명령어는 크게 &lt;b&gt;방식 필드(Mode)&lt;/b&gt;, &lt;b&gt;연산코드 필드(OP code)&lt;/b&gt;, &lt;b&gt;주소 필드(Address)&lt;/b&gt;의 3가지로 구성됩니다. 인터럽트 요청 제어 필드는 명령어 형식이 아니라 CPU 제어버스/인터럽트 제어기의 영역입니다.",
    "id": "CA-061"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2013-2 기말 #1",
    "stemHtml": "다음 중 컴퓨터 명령어를 구성하는 &lt;b&gt;주소 필드(Address Field)&lt;/b&gt;에 대한 설명으로 가장 적절한 것은?",
    "choices": [
      "기억장치 주소 혹은 처리장치 레지스터를 선택하기 위한 필드이다.",
      "명령어의 주소지정방식을 지정하는 필드이다.",
      "중앙처리장치에서 수행할 연산을 지정하는 필드이다.",
      "인터럽트 요청을 위한 제어 필드이다."
    ],
    "answer": 0,
    "okMsg": "주소 필드는 오퍼랜드가 위치한 기억장치 주소나 CPU 레지스터를 지정합니다.",
    "explanationHtml": "&lt;b&gt;주소 필드(Address Field)&lt;/b&gt;는 연산에 사용할 피연산자(오퍼랜드)의 기억장치 주소 또는 처리장치 내부 레지스터 번호를 지정합니다. 주소 해석 방법은 방식 필드, 수행 연산은 연산코드 필드가 담당합니다.",
    "id": "CA-062"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 기말 #1",
    "stemHtml": "다음 중 컴퓨터 명령어를 구성하는 &lt;b&gt;연산코드 필드(OP code field)&lt;/b&gt;에 대한 설명으로 가장 적절한 것은?",
    "choices": [
      "기억장치 주소 혹은 처리장치 레지스터를 선택하기 위한 필드이다.",
      "명령어의 주소지정방식을 지정하는 필드이다.",
      "인터럽트 요청을 위한 제어 필드이다.",
      "중앙처리장치에서 수행할 연산을 지정하는 필드이다."
    ],
    "answer": 3,
    "okMsg": "연산코드(OP code) 필드는 ADD, SUB, LOAD 등 CPU가 수행할 연산의 종류를 지정합니다.",
    "explanationHtml": "&lt;b&gt;연산코드 필드(OP code field)&lt;/b&gt;는 중앙처리장치(CPU)가 실행할 구체적인 연산(가산, 감산, 전송, 분기 등)을 2진 코드로 지정하는 필드입니다.",
    "id": "CA-063"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 출대 #1",
    "stemHtml": "다음 중 <code>M[X] ← TOS</code>의 기능을 수행하는 컴퓨터 명령어는? (여기서 <code>M</code>은 Memory, <code>TOS</code>는 Top of Stack을 의미한다.)",
    "choices": [
      "POP X",
      "PUSH X",
      "STORE X",
      "LOAD X"
    ],
    "answer": 0,
    "okMsg": "스택의 최상단(TOS) 값을 꺼내 메모리 X번지에 저장하는 명령어는 POP X입니다.",
    "explanationHtml": "<code>M[X] ← TOS</code>는 스택의 최상위(Top of Stack) 데이터를 꺼내 기억장치 <code>X</code>번지에 저장하는 동작이므로 &lt;b&gt;<code>POP X</code>&lt;/b&gt;입니다. 반대로 <code>TOS ← M[X]</code>는 <code>PUSH X</code>입니다.",
    "id": "CA-064"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2016-2 기말 #2",
    "stemHtml": "다음 중 <code>TOS ← M[X]</code>의 기능을 수행하는 컴퓨터 명령어는? (여기서 <code>M</code>은 Memory, <code>TOS</code>는 Top of Stack을 의미한다.)",
    "choices": [
      "POP X",
      "LOAD X",
      "STORE X",
      "PUSH X"
    ],
    "answer": 3,
    "okMsg": "메모리 X번지의 데이터를 스택 최상단(TOS)에 삽입하는 명령어는 PUSH X입니다.",
    "explanationHtml": "<code>TOS ← M[X]</code>는 기억장치 <code>X</code>번지의 값을 읽어 스택의 최상단(TOS)에 쌓는 동작이므로 &lt;b&gt;<code>PUSH X</code>&lt;/b&gt;입니다. <code>LOAD X</code>는 <code>AC ← M[X]</code>, <code>STORE X</code>는 <code>M[X] ← AC</code>입니다.",
    "id": "CA-065"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2018-2 출대 #1",
    "stemHtml": "다음의 명령어 중 &lt;b&gt;스택(Stack) 구조&lt;/b&gt;를 이용한 컴퓨터의 명령어 형식에 해당하는 것은?",
    "choices": [
      "ADD X",
      "PUSH X",
      "STORE R1, X",
      "SUB R1, R2"
    ],
    "answer": 1,
    "okMsg": "스택 구조 컴퓨터는 데이터 입출력을 위해 PUSH X, POP X와 0-주소 연산명령을 사용합니다.",
    "explanationHtml": "스택 구조 컴퓨터(0-주소 명령어 체계)는 메모리와 스택 간 데이터 이동에 &lt;b&gt;<code>PUSH X</code>&lt;/b&gt;, <code>POP X</code>를 사용하고, 산술연산은 주소 없이 <code>ADD</code>, <code>MUL</code>처럼 표기합니다. <code>ADD X</code>는 단일 누산기(1-주소), <code>SUB R1, R2</code>는 다중 레지스터(2-주소) 명령어입니다.",
    "id": "CA-066"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2013-2 출대 #1",
    "stemHtml": "다음의 명령어 중 &lt;b&gt;단일 누산기(Accumulator) 구조&lt;/b&gt;를 이용한 명령어 형식은?",
    "choices": [
      "ADD R1, R2",
      "MOVE R1, R2",
      "ADD X",
      "ADD"
    ],
    "answer": 2,
    "okMsg": "누산기(AC)가 묵시적 피연산자이자 결과 저장소로 쓰이는 1-주소 명령어 ADD X입니다.",
    "explanationHtml": "단일 누산기 구조에서는 1-주소 명령어 형식을 사용합니다. &lt;b&gt;<code>ADD X</code>&lt;/b&gt;는 <code>AC ← AC + M[X]</code>를 수행합니다. <code>ADD R1, R2</code>와 <code>MOVE R1, R2</code>는 2-주소, <code>ADD</code>는 0-주소(스택) 명령어입니다.",
    "id": "CA-067"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 기말 #2",
    "stemHtml": "다음 컴퓨터 명령어에 관한 설명으로 적절한 것은?<br><code>ADD X</code>",
    "choices": [
      "2-주소 컴퓨터 명령어이다.",
      "데이터 전송을 위한 컴퓨터 명령어이다.",
      "컴퓨터의 내부구조로 볼 때 누산기를 이용하는 컴퓨터 명령어이다.",
      "컴퓨터의 내부구조로 볼 때 다중 레지스터를 이용하는 컴퓨터 명령어이다."
    ],
    "answer": 2,
    "okMsg": "ADD X는 1-주소 산술 연산 명령어로, 단일 누산기(AC) 구조에 해당합니다.",
    "explanationHtml": "<code>ADD X</code>는 주소 필드가 1개인 &lt;b&gt;1-주소 명령어&lt;/b&gt;이며, 산술 연산 명령어이고, 묵시적으로 누산기(AC)를 사용하는 &lt;b&gt;단일 누산기 구조&lt;/b&gt;의 명령어입니다.",
    "id": "CA-068"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2018-2 기말 #2",
    "stemHtml": "다음 컴퓨터 명령어에 관한 설명으로 적절한 것은?<br><code>AND R1, R2, R3</code>",
    "choices": [
      "2-주소 컴퓨터 명령어이다.",
      "데이터 전송을 위한 컴퓨터 명령어이다.",
      "컴퓨터의 내부구조로 볼 때 누산기를 이용하는 컴퓨터 명령어이다.",
      "컴퓨터의 내부구조로 볼 때 다중 레지스터를 이용하는 컴퓨터 명령어이다."
    ],
    "answer": 3,
    "okMsg": "AND R1, R2, R3는 3개의 레지스터를 지정하는 3-주소 논리연산 명령어로 다중 레지스터 구조입니다.",
    "explanationHtml": "<code>AND R1, R2, R3</code>는 <code>R1 ← R2 ∧ R3</code>를 수행하는 &lt;b&gt;3-주소 명령어&lt;/b&gt;(논리 연산)이며, 여러 개의 범용 레지스터를 갖춘 &lt;b&gt;다중 레지스터 구조&lt;/b&gt;에서 사용됩니다.",
    "id": "CA-069"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2016-2 기말 #3",
    "stemHtml": "다음 중 컴퓨터 명령어 형식과 컴퓨터의 내부구조와의 관계가 적절하게 연결된 것은?",
    "choices": [
      "0-주소 명령 : 스택을 이용한 구조",
      "1-주소 명령 : 다중 레지스터를 이용한 구조",
      "2-주소 명령 : 프로그램 카운터를 이용한 구조",
      "3-주소 명령 : 단일 누산기를 이용한 구조"
    ],
    "answer": 0,
    "okMsg": "0-주소는 스택, 1-주소는 단일 누산기, 2·3-주소는 다중 레지스터 구조와 대응됩니다.",
    "explanationHtml": "컴퓨터 내부구조와 명령어 형식의 대응 관계는 다음과 같습니다:<br>• &lt;b&gt;0-주소 명령어&lt;/b&gt; ↔ &lt;b&gt;스택(Stack) 구조&lt;/b&gt;<br>• &lt;b&gt;1-주소 명령어&lt;/b&gt; ↔ &lt;b&gt;단일 누산기(AC) 구조&lt;/b&gt;<br>• &lt;b&gt;2-주소 / 3-주소 명령어&lt;/b&gt; ↔ &lt;b&gt;다중 레지스터(범용 레지스터) 구조&lt;/b&gt;",
    "id": "CA-070"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "명령어의 연산코드(OP code) 필드가 <code>k</code>비트로 구성되어 있을 때, 이 컴퓨터가 정의할 수 있는 서로 다른 연산의 최대 개수는?",
    "choices": [
      "2k개",
      "k²개",
      "2ᵏ개",
      "2ᵏ - 1개"
    ],
    "answer": 2,
    "okMsg": "k비트로 표현 가능한 서로 다른 이진 조합의 수는 2ᵏ개입니다.",
    "explanationHtml": "<code>k</code>비트 이진수로는 <code>0</code>부터 <code>2ᵏ - 1</code>까지 총 &lt;b&gt;<code>2ᵏ</code>개&lt;/b&gt;의 고유한 코드를 표현할 수 있으므로 최대 <code>2ᵏ</code>종류의 연산을 지정할 수 있습니다.",
    "id": "CA-071"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "3-주소 명령어 형식과 0-주소 명령어 형식을 비교한 설명으로 올바른 것은?",
    "choices": [
      "3-주소 명령어는 개별 명령어의 비트 길이가 짧고 전체 프로그램의 명령어 수는 많다.",
      "3-주소 명령어는 개별 명령어의 비트 길이가 길지만 전체 프로그램의 명령어 수는 적다.",
      "0-주소 명령어는 개별 명령어의 비트 길이가 가장 길다.",
      "0-주소 명령어는 반드시 3개의 범용 레지스터를 명시해야 한다."
    ],
    "answer": 1,
    "okMsg": "주소 필드가 많을수록 한 명령어는 길어지지만, 한 번에 많은 일을 처리해 전체 명령어 개수는 줄어듭니다.",
    "explanationHtml": "&lt;b&gt;3-주소 명령어&lt;/b&gt;는 한 명령어에 3개의 주소를 모두 담으므로 명령어 길이는 길지만, <code>ADD R1, A, B</code>처럼 한 줄에 연산을 끝낼 수 있어 프로그램의 총 명령어 수가 적습니다.",
    "id": "CA-072"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "2-주소 명령어 <code>ADD R1, R2</code>가 수행하는 일반적인 마이크로연산으로 올바른 것은?",
    "choices": [
      "R1 ← R1 + R2",
      "AC ← R1 + R2",
      "R2 ← R1 + AC",
      "TOS ← R1 + R2"
    ],
    "answer": 0,
    "okMsg": "2-주소 명령어에서는 첫 번째 오퍼랜드가 출발지이자 결과 도착지로 덮어쓰여집니다.",
    "explanationHtml": "2-주소 명령어 <code>ADD R1, R2</code>는 두 레지스터를 더한 결과를 첫 번째 오퍼랜드에 저장(<code>R1 ← R1 + R2</code>)합니다. 이 과정에서 기존 <code>R1</code>의 값은 덮어쓰기(파괴)됩니다.",
    "id": "CA-073"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "컴퓨터 명령어의 주소 필드에서 &lt;b&gt;묵시적(Implied) 피연산자&lt;/b&gt;를 가장 적극적으로 활용하는 명령어 형식은?",
    "choices": [
      "0-주소 명령어",
      "2-주소 명령어",
      "3-주소 명령어",
      "4-주소 명령어"
    ],
    "answer": 0,
    "okMsg": "0-주소 명령어는 피연산자와 결과 저장 위치가 모두 스택 최상단(TOS)으로 묵시적 고정되어 있습니다.",
    "explanationHtml": "&lt;b&gt;0-주소 명령어&lt;/b&gt;(예: <code>ADD</code>, <code>MUL</code>)는 주소 필드가 전혀 없으며, 스택의 최상위 두 원소를 꺼내 연산하고 결과를 다시 스택에 넣는 동작이 묵시적으로 정해져 있습니다.",
    "id": "CA-074"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.04 보강",
    "stemHtml": "1-주소 명령어 체계에서 기억장치 <code>X</code>번지의 값을 누산기 <code>AC</code>로 적재하고, 반대로 <code>AC</code>의 값을 기억장치 <code>X</code>번지에 저장하는 명령어 쌍은?",
    "choices": [
      "PUSH X, POP X",
      "LOAD X, STORE X",
      "MOVE X, ADD X",
      "IN X, OUT X"
    ],
    "answer": 1,
    "okMsg": "AC ← M[X]는 LOAD X, M[X] ← AC는 STORE X입니다.",
    "explanationHtml": "단일 누산기(1-주소) 구조에서 <code>LOAD X</code>는 <code>AC ← M[X]</code>를, <code>STORE X</code>는 <code>M[X] ← AC</code>를 수행합니다.",
    "id": "CA-075"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.04 응용",
    "stemHtml": "어떤 컴퓨터가 총 &lt;b&gt;50개&lt;/b&gt;의 서로 다른 연산을 지원해야 한다면, 연산코드(OP code) 필드는 최소 몇 비트가 필요한가?",
    "choices": [
      "5비트",
      "6비트",
      "7비트",
      "8비트"
    ],
    "answer": 1,
    "okMsg": "2⁵ = 32 < 50 ≤ 64 = 2⁶이므로 최소 6비트가 필요합니다.",
    "explanationHtml": "<code>k</code>비트로 최대 <code>2ᵏ</code>개의 연산을 표현할 수 있습니다. <code>2⁵ = 32</code>로는 부족하고 <code>2⁶ = 64 ≥ 50</code>이므로 최소 &lt;b&gt;6비트&lt;/b&gt;가 필요합니다.",
    "id": "CA-076"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.04 응용",
    "stemHtml": "명령어 길이가 총 &lt;b&gt;16비트&lt;/b&gt;인 1-주소 컴퓨터에서 방식(Mode) 필드가 &lt;b&gt;1비트&lt;/b&gt;, 연산코드 필드가 &lt;b&gt;4비트&lt;/b&gt;를 차지한다면, 직접 지정할 수 있는 최대 기억장치 워드(주소 공간)의 크기는?",
    "choices": [
      "1,024 워드 (1K)",
      "2,048 워드 (2K)",
      "4,096 워드 (4K)",
      "8,192 워드 (8K)"
    ],
    "answer": 1,
    "okMsg": "주소 필드는 16 - 1 - 4 = 11비트이므로 2¹¹ = 2,048 워드(2K)를 지정할 수 있습니다.",
    "explanationHtml": "전체 16비트 중 방식(1비트)과 연산코드(4비트)를 제외한 주소 필드는 <code>16 - 1 - 4 = 11</code>비트입니다. 따라서 직접 지정 가능한 최대 주소 공간은 <code>2¹¹ = 2,048</code> 워드(&lt;b&gt;2K&lt;/b&gt;)입니다.",
    "id": "CA-077"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.04 응용",
    "stemHtml": "명령어 길이가 &lt;b&gt;32비트&lt;/b&gt;이고 &lt;b&gt;3-주소&lt;/b&gt; 레지스터 명령어 형식을 사용하는 CPU에서 범용 레지스터가 &lt;b&gt;32개&lt;/b&gt; 존재한다. 방식 필드가 별도로 없을 때, 연산코드(OP code) 필드에 할당할 수 있는 최대 비트 수는?",
    "choices": [
      "12비트",
      "15비트",
      "17비트",
      "20비트"
    ],
    "answer": 2,
    "okMsg": "레지스터 32개 = 5비트 × 3개 주소 = 15비트이므로, 연산코드는 32 - 15 = 17비트입니다.",
    "explanationHtml": "32개 레지스터 중 하나를 지정하는 데 <code>log₂ 32 = 5</code>비트가 필요합니다. 3-주소 명령어이므로 주소 필드 합계는 <code>5 × 3 = 15</code>비트입니다. 남은 연산코드 비트는 <code>32 - 15 = 17</code>비트입니다.",
    "id": "CA-078"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[상·심화] EP.04 심화",
    "stemHtml": "고정 길이 &lt;b&gt;16비트&lt;/b&gt; 명령어에서 주소 1개가 &lt;b&gt;4비트&lt;/b&gt;를 차지한다. &lt;b&gt;확장 연산코드(Expanding Opcode)&lt;/b&gt; 기법을 사용하여 3-주소 명령어 &lt;b&gt;14개&lt;/b&gt;와 2-주소 명령어 &lt;b&gt;30개&lt;/b&gt;를 정의했다면, 추가로 정의할 수 있는 1-주소 명령어의 최대 개수는?",
    "choices": [
      "16개",
      "30개",
      "32개",
      "64개"
    ],
    "answer": 2,
    "okMsg": "3-주소 잔여 코드 2개 → 2-주소 슬롯 2×16=32개 중 30개 사용 → 잔여 2개 → 1-주소 2×16=32개입니다.",
    "explanationHtml": "• 3-주소 명령어: 상위 4비트(총 16개 코드) 중 14개 사용 → &lt;b&gt;2개&lt;/b&gt; 남음(확장 접두어).<br>• 2-주소 명령어: 확장된 <code>2 × 2⁴ = 32</code>개 슬롯 중 30개 사용 → &lt;b&gt;2개&lt;/b&gt; 남음.<br>• 1-주소 명령어: 남은 2개를 4비트 확장하면 최대 <code>2 × 2⁴ = 32</code>개를 정의할 수 있습니다.",
    "id": "CA-079"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[상·심화] EP.04 심화",
    "stemHtml": "수식 <code>X = (A + B) × (C + D)</code>를 계산할 때, &lt;b&gt;원본 피연산자 <code>A, B, C, D</code>의 메모리 값을 파괴하지 않으면서&lt;/b&gt; 필요한 최소 명령어 개수가 가장 적은 명령어 형식은?",
    "choices": [
      "0-주소 명령어 (스택)",
      "1-주소 명령어 (누산기)",
      "2-주소 명령어 (다중 레지스터)",
      "3-주소 명령어 (다중 레지스터)"
    ],
    "answer": 3,
    "okMsg": "3-주소 명령어는 ADD R1,A,B / ADD R2,C,D / MUL X,R1,R2 단 3개의 명령어로 완료됩니다.",
    "explanationHtml": "• &lt;b&gt;3-주소&lt;/b&gt;: <code>ADD R1, A, B</code> → <code>ADD R2, C, D</code> → <code>MUL X, R1, R2</code> (&lt;b&gt;3개&lt;/b&gt;)<br>• &lt;b&gt;2-주소&lt;/b&gt;: <code>MOV R1,A; ADD R1,B; MOV R2,C; ADD R2,D; MUL R1,R2; MOV X,R1</code> (6개)<br>• &lt;b&gt;1-주소&lt;/b&gt;: <code>LOAD A; ADD B; STORE T; LOAD C; ADD D; MUL T; STORE X</code> (7개)<br>• &lt;b&gt;0-주소&lt;/b&gt;: <code>PUSH A; PUSH B; ADD; PUSH C; PUSH D; ADD; MUL; POP X</code> (8개)",
    "id": "CA-080"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2018-2 기말 #3",
    "stemHtml": "다음 프로그램을 실행하여 계산되는 수식으로 올바른 것은?&lt;pre class=\"code-snippet\"&gt;LOAD  A      ; AC ← M[A]       (a)\nSUB   B      ; AC ← AC - M[B]  (b)\nSTORE T      ; M[T] ← AC       (c)\nLOAD  C      ; AC ← M[C]       (d)\nMUL   T      ; AC ← AC × M[T]  (e)\nSTORE X      ; M[X] ← AC       (f)&lt;/pre&gt;",
    "choices": [
      "X = A - (B × C)",
      "X = (A + B) × C",
      "X = (A - B) × C",
      "X = (C - B) × A"
    ],
    "answer": 2,
    "okMsg": "T에 (A-B)를 임시 저장한 뒤 C와 곱하여 X에 저장하므로 X = (A - B) × C입니다.",
    "explanationHtml": "단계별 추적:<br>(a) <code>AC = A</code><br>(b) <code>AC = A - B</code><br>(c) <code>M[T] = A - B</code><br>(d) <code>AC = C</code><br>(e) <code>AC = C × (A - B)</code><br>(f) <code>M[X] = (A - B) × C</code>",
    "id": "CA-081"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2018-2 기말 #4",
    "stemHtml": "아래 프로그램에서 <code>(f)</code>의 괄호 안에 들어갈 마이크로연산 식으로 알맞은 것은?&lt;pre class=\"code-snippet\"&gt;LOAD  A      ; AC ← M[A]       (a)\nSUB   B      ; AC ← AC - M[B]  (b)\nSTORE T      ; M[T] ← AC       (c)\nLOAD  C      ; AC ← M[C]       (d)\nMUL   T      ; AC ← AC × M[T]  (e)\nSTORE X      ; (     ?     )   (f)&lt;/pre&gt;",
    "choices": [
      "AC ← M[X]",
      "AC ← AC × M[X]",
      "M[X] ← M[T]",
      "M[X] ← AC"
    ],
    "answer": 3,
    "okMsg": "STORE X는 누산기(AC)의 내용을 기억장치 X번지에 저장하는 M[X] ← AC입니다.",
    "explanationHtml": "<code>STORE X</code> 명령어는 현재 누산기(<code>AC</code>)에 들어 있는 최종 연산 결과를 기억장치 <code>X</code>번지로 저장하므로 &lt;b&gt;<code>M[X] ← AC</code>&lt;/b&gt;가 들어갑니다.",
    "id": "CA-082"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2018-2 기말 #5",
    "stemHtml": "다음 프로그램에서 사용된 명령어 형식과 관계가 깊은 컴퓨터 내부구조는?&lt;pre class=\"code-snippet\"&gt;LOAD  A\nSUB   B\nSTORE T\nLOAD  C\nMUL   T\nSTORE X&lt;/pre&gt;",
    "choices": [
      "스택(Stack)을 가진 구조",
      "다중 레지스터를 가진 구조",
      "단일 누산기(Accumulator)를 가진 구조",
      "프로그램 카운터만을 가진 구조"
    ],
    "answer": 2,
    "okMsg": "LOAD, SUB, MUL, STORE 뒤에 주소 1개만 오므로 1-주소 명령어(단일 누산기 구조)입니다.",
    "explanationHtml": "모든 명령어가 피연산자 주소를 1개만 명시하는 &lt;b&gt;1-주소 명령어&lt;/b&gt;이며, 연산 결과가 묵시적으로 누산기(<code>AC</code>)에 누적되므로 &lt;b&gt;단일 누산기를 가진 구조&lt;/b&gt;입니다.",
    "id": "CA-083"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 기말 #3",
    "stemHtml": "다음 2-주소 명령어 프로그램은 어느 수식을 계산하는 것인가?&lt;pre class=\"code-snippet\"&gt;MOV  R1, A   ; R1 ← M[A]       (a)\nADD  R1, B   ; R1 ← R1 + M[B]  (b)\nMOV  R2, C   ; R2 ← M[C]       (c)\nADD  R2, D   ; R2 ← R2 + M[D]  (d)\nMUL  R1, R2  ; R1 ← R1 × R2    (e)\nMOV  X, R1   ; M[X] ← R1       (f)&lt;/pre&gt;",
    "choices": [
      "X = A + B × C + D",
      "X = (A - B) × (C - D)",
      "X = (A × B) + (C × D)",
      "X = (A + B) × (C + D)"
    ],
    "answer": 3,
    "okMsg": "R1에 A+B, R2에 C+D를 구한 뒤 R1×R2를 X에 저장하므로 X = (A + B) × (C + D)입니다.",
    "explanationHtml": "• (a)~(b): <code>R1 = A + B</code><br>• (c)~(d): <code>R2 = C + D</code><br>• (e): <code>R1 = (A + B) × (C + D)</code><br>• (f): <code>M[X] = (A + B) × (C + D)</code>",
    "id": "CA-084"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 기말 #4",
    "stemHtml": "다음 프로그램의 <code>(a)</code> 괄호 안에 들어갈 마이크로연산으로 알맞은 것은?&lt;pre class=\"code-snippet\"&gt;MOV  R1, A   ; (     ?     )   (a)\nADD  R1, B   ; R1 ← R1 + M[B]  (b)\nMOV  R2, C   ; R2 ← M[C]       (c)\nADD  R2, D   ; R2 ← R2 + M[D]  (d)\nMUL  R1, R2  ; R1 ← R1 × R2    (e)\nMOV  X, R1   ; M[X] ← R1       (f)&lt;/pre&gt;",
    "choices": [
      "M[A] ← R1",
      "R1 ← R1 + M[A]",
      "R1 ← M[A]",
      "AC ← M[A]"
    ],
    "answer": 2,
    "okMsg": "MOV R1, A는 메모리 A의 내용을 레지스터 R1으로 전송하는 R1 ← M[A]입니다.",
    "explanationHtml": "2-주소 <code>MOV dst, src</code> 명령어에서 첫 번째 인자가 도착지, 두 번째 인자가 출발지입니다. 따라서 <code>MOV R1, A</code>는 &lt;b&gt;<code>R1 ← M[A]</code>&lt;/b&gt;를 의미합니다.",
    "id": "CA-085"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 기말 #5",
    "stemHtml": "다음 프로그램에 사용된 명령어 형식은?&lt;pre class=\"code-snippet\"&gt;MOV  R1, A\nADD  R1, B\nMOV  R2, C\nADD  R2, D\nMUL  R1, R2\nMOV  X, R1&lt;/pre&gt;",
    "choices": [
      "3-주소 명령어",
      "0-주소 명령어",
      "1-주소 명령어",
      "2-주소 명령어"
    ],
    "answer": 3,
    "okMsg": "각 명령어가 2개의 오퍼랜드(도착지, 출발지)를 가지므로 2-주소 명령어입니다.",
    "explanationHtml": "<code>MOV R1, A</code>, <code>ADD R1, B</code>, <code>MUL R1, R2</code> 모두 2개의 주소(레지스터 또는 메모리)를 명시하는 &lt;b&gt;2-주소 명령어&lt;/b&gt; 형식이며, 다중 레지스터 구조에 해당합니다.",
    "id": "CA-086"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 출대 #2",
    "stemHtml": "다음 스택 기반 프로그램은 어느 수식을 계산하는 것인가?&lt;pre class=\"code-snippet\"&gt;PUSH A   ; TOS ← M[A]           (a)\nPUSH B   ; TOS ← M[B]           (b)\nADD      ; TOS ← (A + B)        (c)\nPUSH C   ; TOS ← M[C]           (d)\nPUSH D   ; TOS ← M[D]           (e)\nSUB      ; TOS ← (C - D)        (f)\nMUL      ; TOS ← (A+B) × (C-D)  (g)\nPOP  X   ; M[X] ← TOS           (h)&lt;/pre&gt;",
    "choices": [
      "X = (A + B) × (C - D)",
      "X = (A - B) × (C + D)",
      "X = (A + B) - (C × D)",
      "X = A + (B × C) - D"
    ],
    "answer": 0,
    "okMsg": "스택에 A+B와 C-D를 차례로 만든 뒤 MUL로 곱해 X에 팝하므로 X = (A + B) × (C - D)입니다.",
    "explanationHtml": "• <code>PUSH A; PUSH B; ADD</code> → 스택: <code>[A+B]</code><br>• <code>PUSH C; PUSH D; SUB</code> → 스택: <code>[A+B, C-D]</code><br>• <code>MUL</code> → 스택: <code>[(A+B)×(C-D)]</code><br>• <code>POP X</code> → <code>M[X] = (A + B) × (C - D)</code>",
    "id": "CA-087"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 출대 #3",
    "stemHtml": "다음 스택 프로그램에서 <code>(b)</code>의 괄호 안에 들어갈 식으로 알맞은 것은?&lt;pre class=\"code-snippet\"&gt;PUSH A   ; TOS ← M[A]       (a)\nPUSH B   ; (     ?     )    (b)\nADD      ; TOS ← (A + B)    (c)\nPOP  X   ; M[X] ← TOS       (d)&lt;/pre&gt;",
    "choices": [
      "M[B] ← TOS",
      "AC ← M[B]",
      "TOS ← M[B]",
      "TOS ← TOS + M[B]"
    ],
    "answer": 2,
    "okMsg": "PUSH B는 메모리 B의 값을 스택 최상단(TOS)에 푸시하는 TOS ← M[B]입니다.",
    "explanationHtml": "<code>PUSH B</code>는 기억장치 <code>B</code>번지의 값을 읽어 스택 최상위(<code>TOS</code>)에 적재하는 동작이므로 &lt;b&gt;<code>TOS ← M[B]</code>&lt;/b&gt;입니다.",
    "id": "CA-088"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 출대 #4",
    "stemHtml": "<code>PUSH</code>, <code>POP</code>과 오퍼랜드 없는 <code>ADD</code>, <code>SUB</code>, <code>MUL</code> 명령어로 이루어진 프로그램에서 사용된 컴퓨터 명령어의 형식은?",
    "choices": [
      "0-주소 명령어",
      "1-주소 명령어",
      "2-주소 명령어",
      "3-주소 명령어"
    ],
    "answer": 0,
    "okMsg": "연산 명령어(ADD, SUB, MUL)에 주소 필드가 없으므로 0-주소 명령어 형식입니다.",
    "explanationHtml": "스택 컴퓨터는 연산 명령어(<code>ADD</code>, <code>SUB</code>, <code>MUL</code> 등)가 피연산자 주소를 명시하지 않는 &lt;b&gt;0-주소 명령어&lt;/b&gt; 형식을 사용합니다. (단, 메모리 입출력용 <code>PUSH X</code>, <code>POP X</code>만 예외적으로 1개 주소를 가집니다.)",
    "id": "CA-089"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2016-2 기말 #5",
    "stemHtml": "다음 3-주소 명령어 프로그램에서 <code>(c)</code>의 괄호 안에 들어갈 마이크로연산으로 올바른 것은?&lt;pre class=\"code-snippet\"&gt;ADD  R1, A, B   ; R1 ← M[A] + M[B]  (a)\nSUB  R2, C, D   ; R2 ← M[C] - M[D]  (b)\nMUL  X, R1, R2  ; (       ?       ) (c)&lt;/pre&gt;",
    "choices": [
      "R1 ← M[X] × R2",
      "M[X] ← R1 × R2",
      "R2 ← M[X] × R1",
      "AC ← R1 × R2"
    ],
    "answer": 1,
    "okMsg": "3-주소 명령어 MUL X, R1, R2는 R1 × R2 결과를 첫 번째 주소 M[X]에 저장합니다.",
    "explanationHtml": "3-주소 명령어 <code>OP dst, src1, src2</code>는 <code>dst ← src1 OP src2</code>로 동작합니다. 따라서 <code>MUL X, R1, R2</code>는 &lt;b&gt;<code>M[X] ← R1 × R2</code>&lt;/b&gt;를 수행합니다.",
    "id": "CA-090"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "1-주소 명령어 프로그램에서 <code>X = (A + B) × (C + D)</code>를 계산할 때 임시 기억장소 <code>T</code>(<code>STORE T</code>)가 반드시 필요한 이유는?",
    "choices": [
      "누산기(AC)가 1개뿐이라 중간 결과 A + B를 잠시 대피시켜야 하기 때문",
      "1-주소 명령어 구조에서는 곱셈 명령어 MUL이 누산기 값을 참조할 수 없기 때문",
      "주기억장치에서 동일한 변수의 피연산자 값을 두 번 이상 연속해 읽을 수 없기 때문",
      "1-주소 컴퓨터 명령어 집합에는 괄호 안의 덧셈을 직접 처리하는 명령어가 없기 때문"
    ],
    "answer": 0,
    "okMsg": "단일 누산기 구조는 연산 레지스터가 AC 하나뿐이어서 C+D를 계산하기 전에 A+B를 메모리 T에 백업해야 합니다.",
    "explanationHtml": "단일 누산기 구조에서는 모든 연산이 <code>AC</code>를 거치므로, <code>A + B</code>를 계산한 뒤 <code>C + D</code>를 <code>AC</code>에서 계산하려면 먼저 <code>STORE T</code>로 중간 결과를 메모리에 저장해 두어야 합니다.",
    "id": "CA-091"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "다음 스택(0-주소) 명령어 시퀀스가 나타내는 후위 표기식(Postfix Notation)은?&lt;pre class=\"code-snippet\"&gt;PUSH A\nPUSH B\nMUL\nPUSH C\nADD&lt;/pre&gt;",
    "choices": [
      "A B × C +",
      "A B C + ×",
      "A B + C ×",
      "A C + B ×"
    ],
    "answer": 0,
    "okMsg": "PUSH A, PUSH B, MUL → (A B ×), 이어서 PUSH C, ADD → A B × C +입니다.",
    "explanationHtml": "0-주소 스택 프로그램은 수식의 &lt;b&gt;후위 표기법(역폴란드 표기법)&lt;/b&gt; 순서와 1:1로 일치합니다. <code>A</code>, <code>B</code>를 넣고 <code>×</code>한 뒤 <code>C</code>를 넣고 <code>+</code>하므로 &lt;b&gt;<code>A B × C +</code>&lt;/b&gt; (중위식 <code>A×B + C</code>)입니다.",
    "id": "CA-092"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "2-주소 명령어에서 <code>SUB R1, R2</code>의 의미가 <code>R1 ← R1 - R2</code>일 때, 이 명령어 실행 직후 값이 &lt;b&gt;변경되지 않고 보존되는&lt;/b&gt; 레지스터는?",
    "choices": [
      "R1",
      "R2",
      "R1과 R2 모두 변경된다",
      "R1과 R2 모두 보존된다"
    ],
    "answer": 1,
    "okMsg": "R1은 뺄셈 결과로 덮어쓰여지지만, 출발지 오퍼랜드인 R2는 값이 그대로 유지됩니다.",
    "explanationHtml": "<code>R1 ← R1 - R2</code>에서 <code>R1</code>은 결과 저장 위치이므로 기존 값이 덮어쓰여지지만, 두 번째 오퍼랜드 &lt;b&gt;<code>R2</code>&lt;/b&gt;는 읽기만 수행되므로 원래 값이 보존됩니다.",
    "id": "CA-093"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "다음 1-주소 명령어 중 실행 시 <code>AC</code>의 값이 &lt;b&gt;변경되지 않는&lt;/b&gt; 명령어는?",
    "choices": [
      "LOAD A",
      "ADD B",
      "SUB C",
      "STORE X"
    ],
    "answer": 3,
    "okMsg": "STORE X는 AC의 값을 메모리 X로 복사(M[X] ← AC)할 뿐, AC 자체는 바꾸지 않습니다.",
    "explanationHtml": "<code>LOAD</code>, <code>ADD</code>, <code>SUB</code>는 모두 <code>AC ← ...</code> 형태로 누산기 값을 갱신합니다. 반면 &lt;b&gt;<code>STORE X</code>&lt;/b&gt;는 <code>M[X] ← AC</code>로 메모리에 쓰기만 수행하므로 <code>AC</code> 값은 그대로 유지됩니다.",
    "id": "CA-094"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.05 보강",
    "stemHtml": "다음 3-주소 프로그램이 계산하는 수식은?&lt;pre class=\"code-snippet\"&gt;MUL R1, A, B\nMUL R2, C, D\nSUB X, R1, R2&lt;/pre&gt;",
    "choices": [
      "X = (A - B) × (C - D)",
      "X = (A × B) - (C × D)",
      "X = (A × C) - (B × D)",
      "X = (C × D) - (A × B)"
    ],
    "answer": 1,
    "okMsg": "R1 = A×B, R2 = C×D, X = R1 - R2이므로 X = (A × B) - (C × D)입니다.",
    "explanationHtml": "• <code>MUL R1, A, B</code> → <code>R1 = A × B</code><br>• <code>MUL R2, C, D</code> → <code>R2 = C × D</code><br>• <code>SUB X, R1, R2</code> → <code>M[X] = R1 - R2 = (A × B) - (C × D)</code>",
    "id": "CA-095"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.05 응용",
    "stemHtml": "메모리에 <code>M[A]=10, M[B]=4, M[C]=3</code>이 저장되어 있을 때, 아래 프로그램 실행 완료 후 <code>M[X]</code>에 저장되는 값은?&lt;pre class=\"code-snippet\"&gt;LOAD  A\nSUB   B\nMUL   C\nADD   B\nSTORE X&lt;/pre&gt;",
    "choices": [
      "18",
      "22",
      "26",
      "34"
    ],
    "answer": 1,
    "okMsg": "AC: 10 → 10-4=6 → 6×3=18 → 18+4=22이므로 M[X] = 22입니다.",
    "explanationHtml": "순서대로 <code>AC</code> 변화를 추적합니다:<br>1) <code>LOAD A</code>: <code>AC = 10</code><br>2) <code>SUB B</code>: <code>AC = 10 - 4 = 6</code><br>3) <code>MUL C</code>: <code>AC = 6 × 3 = 18</code><br>4) <code>ADD B</code>: <code>AC = 18 + 4 = 22</code><br>5) <code>STORE X</code>: <code>M[X] = 22</code>",
    "id": "CA-096"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.05 응용",
    "stemHtml": "메모리에 <code>M[A]=5, M[B]=3, M[C]=7, M[D]=2</code>가 저장되어 있을 때, 아래 스택 프로그램 실행 후 <code>M[X]</code>의 값은? (단, <code>SUB</code>는 <code>(아래 원소) - (최상단 원소)</code>로 정의한다.)&lt;pre class=\"code-snippet\"&gt;PUSH A\nPUSH B\nADD\nPUSH C\nPUSH D\nSUB\nMUL\nPOP  X&lt;/pre&gt;",
    "choices": [
      "35",
      "40",
      "45",
      "-40"
    ],
    "answer": 1,
    "okMsg": "(5 + 3) × (7 - 2) = 8 × 5 = 40입니다.",
    "explanationHtml": "스택 상태(바닥 → 꼭대기) 추적:<br>• <code>PUSH A; PUSH B; ADD</code> → <code>[5+3] = [8]</code><br>• <code>PUSH C; PUSH D; SUB</code> → <code>[8, 7-2] = [8, 5]</code><br>• <code>MUL</code> → <code>[8×5] = [40]</code><br>• <code>POP X</code> → <code>M[X] = 40</code>",
    "id": "CA-097"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.05 응용",
    "stemHtml": "메모리에 <code>M[A]=6, M[B]=2, M[C]=5</code>가 저장되어 있을 때, 아래 2-주소 프로그램 실행 후 레지스터 <code>R1</code>과 <code>R2</code>의 최종 값은?&lt;pre class=\"code-snippet\"&gt;MOV R1, A\nMOV R2, B\nADD R1, R2\nMUL R2, C\nSUB R2, R1&lt;/pre&gt;",
    "choices": [
      "R1 = 8, R2 = 2",
      "R1 = 8, R2 = 10",
      "R1 = 6, R2 = 2",
      "R1 = 8, R2 = -2"
    ],
    "answer": 0,
    "okMsg": "R1=6→8, R2=2→10→10-8=2이므로 최종 R1=8, R2=2입니다.",
    "explanationHtml": "단계별 레지스터 변화:<br>1) <code>MOV R1, A</code> → <code>R1 = 6</code><br>2) <code>MOV R2, B</code> → <code>R2 = 2</code><br>3) <code>ADD R1, R2</code> → <code>R1 = 6 + 2 = 8</code><br>4) <code>MUL R2, C</code> → <code>R2 = 2 × 5 = 10</code><br>5) <code>SUB R2, R1</code> → <code>R2 = 10 - 8 = 2</code>",
    "id": "CA-098"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[상·심화] EP.05 심화",
    "stemHtml": "아래 스택(0-주소) 프로그램을 실행하는 동안, 스택에 동시에 쌓이는 &lt;b&gt;최대 원소 개수(최대 스택 깊이)&lt;/b&gt;는?&lt;pre class=\"code-snippet\"&gt;PUSH A\nPUSH B\nADD\nPUSH C\nPUSH D\nPUSH E\nMUL\nADD\nMUL\nPOP  X&lt;/pre&gt;",
    "choices": [
      "2개",
      "3개",
      "4개",
      "5개"
    ],
    "answer": 2,
    "okMsg": "PUSH E 직후 스택에 [A+B, C, D, E] 총 4개의 원소가 동시에 존재합니다.",
    "explanationHtml": "각 명령어 직후 스택 깊이:<br>• <code>PUSH A</code>(1) → <code>PUSH B</code>(2) → <code>ADD</code>(1: <code>[A+B]</code>)<br>• <code>PUSH C</code>(2) → <code>PUSH D</code>(3) → <code>PUSH E</code>(&lt;b&gt;4&lt;/b&gt;: <code>[A+B, C, D, E]</code>)<br>• <code>MUL</code>(3) → <code>ADD</code>(2) → <code>MUL</code>(1) → <code>POP X</code>(0)<br>따라서 최대 스택 깊이는 &lt;b&gt;4개&lt;/b&gt;입니다.",
    "id": "CA-099"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[상·심화] EP.05 심화",
    "stemHtml": "다음 중 수식 <code>X = A × B + C × D</code>를 1-주소(단일 누산기) 명령어로 계산할 때, &lt;b&gt;데이터 접근을 위한 주기억장치 읽기/쓰기 횟수&lt;/b&gt;(명령어 인출 제외)가 가장 적은 올바른 프로그램은 몇 번의 메모리 데이터 접근이 필요한가?",
    "choices": [
      "4번",
      "5번",
      "6번",
      "7번"
    ],
    "answer": 3,
    "okMsg": "LOAD A(1), MUL B(2), STORE T(3), LOAD C(4), MUL D(5), ADD T(6), STORE X(7)로 총 7번입니다.",
    "explanationHtml": "1-주소 프로그램: <code>LOAD A</code>(읽기1) → <code>MUL B</code>(읽기2) → <code>STORE T</code>(쓰기3) → <code>LOAD C</code>(읽기4) → <code>MUL D</code>(읽기5) → <code>ADD T</code>(읽기6) → <code>STORE X</code>(쓰기7). 임시변수 <code>T</code>의 저장·재읽기 2회를 포함해 총 &lt;b&gt;7번&lt;/b&gt;의 메모리 데이터 접근이 필요합니다.",
    "id": "CA-100"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 기말 #7",
    "stemHtml": "아래 메모리 맵에서 <code>PC = 256</code>, <code>R1 = 400</code>이고 명령어의 주소 필드 값이 <code>500</code>일 때, &lt;b&gt;직접 주소지정방식&lt;/b&gt;과 &lt;b&gt;간접 주소지정방식&lt;/b&gt;의 &lt;b&gt;유효주소(EA)&lt;/b&gt;를 순서대로 구한 것은?",
    "choices": [
      "500, 400",
      "818, 900",
      "818, 456",
      "500, 818"
    ],
    "answer": 3,
    "okMsg": "직접 EA = ADRS = 500, 간접 EA = M[500] = 818입니다.",
    "explanationHtml": "• &lt;b&gt;직접 주소지정방식&lt;/b&gt;: 명령어의 주소 필드 자체가 유효주소 → <code>EA = 500</code><br>• &lt;b&gt;간접 주소지정방식&lt;/b&gt;: 주소 필드가 가리키는 메모리의 내용이 유효주소 → <code>EA = M[500] = 818</code>",
    "diagram": "ca_q_addr_map_256",
    "id": "CA-101"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 기말 #8",
    "stemHtml": "아래 메모리 맵(<code>PC = 256, R1 = 400, ADRS = 500</code>)에서 연산코드가 피연산자를 <code>AC</code>에 적재하라는 명령일 때, &lt;b&gt;간접 주소지정방식&lt;/b&gt;과 &lt;b&gt;상대 주소지정방식&lt;/b&gt;으로 <code>AC</code>에 적재되는 값은?",
    "choices": [
      "456, 502",
      "456, 700",
      "500, 818",
      "818, 456"
    ],
    "answer": 1,
    "okMsg": "간접: EA=M[500]=818 → AC=M[818]=456 / 상대: EA=258+500=758 → AC=M[758]=700입니다.",
    "explanationHtml": "• &lt;b&gt;간접&lt;/b&gt;: <code>EA = M[500] = 818</code> → <code>AC = M[818] = 456</code><br>• &lt;b&gt;상대&lt;/b&gt;: 2워드 명령어 인출 후 다음 명령어 주소 <code>PC = 258</code>이므로 <code>EA = 258 + 500 = 758</code> → <code>AC = M[758] = 700</code> (주의: 256+500=756이 아님!)",
    "diagram": "ca_q_addr_map_256",
    "id": "CA-102"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 기말 #9",
    "stemHtml": "아래 메모리 맵(<code>PC = 256, R1 = 400, ADRS = 500</code>)에서 &lt;b&gt;인덱스된 주소지정방식&lt;/b&gt;(인덱스 레지스터 <code>R1</code>)과 &lt;b&gt;레지스터 주소지정방식&lt;/b&gt;으로 각각 <code>AC</code>에 적재되는 값은?",
    "choices": [
      "458, 400",
      "500, 818",
      "800, 818",
      "900, 800"
    ],
    "answer": 0,
    "okMsg": "인덱스: EA=R1+500=900 → AC=M[900]=458 / 레지스터: AC=R1=400입니다.",
    "explanationHtml": "• &lt;b&gt;인덱스된 주소지정방식&lt;/b&gt;: <code>EA = R1 + ADRS = 400 + 500 = 900</code> → <code>AC = M[900] = 458</code><br>• &lt;b&gt;레지스터 주소지정방식&lt;/b&gt;: 레지스터 <code>R1</code>의 값 자체가 피연산자 → <code>AC = R1 = 400</code>",
    "diagram": "ca_q_addr_map_256",
    "id": "CA-103"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2017-하계 #11",
    "stemHtml": "아래 메모리 맵(<code>PC = 256, R1 = 400, ADRS = 500</code>)에서 &lt;b&gt;직접 주소지정방식&lt;/b&gt;을 이용한다면 <code>AC</code>에 적재되는 값은?",
    "choices": [
      "300",
      "456",
      "800",
      "818"
    ],
    "answer": 3,
    "okMsg": "직접 주소지정방식은 EA = 500이므로 AC = M[500] = 818입니다.",
    "explanationHtml": "직접 주소지정방식에서는 주소 필드 값 <code>500</code>이 곧 유효주소(<code>EA</code>)이므로 <code>AC = M[500] = 818</code>이 적재됩니다.",
    "diagram": "ca_q_addr_map_256",
    "id": "CA-104"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2017-하계 #12",
    "stemHtml": "아래 메모리 맵(<code>PC = 256, R1 = 400, ADRS = 500</code>)에서 &lt;b&gt;상대 주소지정방식&lt;/b&gt;을 이용한다면 <code>AC</code>에 적재되는 값은?",
    "choices": [
      "456",
      "458",
      "700",
      "818"
    ],
    "answer": 2,
    "okMsg": "상대 주소지정방식은 다음 명령어 주소 258 + 500 = 758이므로 AC = M[758] = 700입니다.",
    "explanationHtml": "2워드 명령어(256~257번지)를 인출하면 <code>PC</code>는 다음 명령어 주소 <code>258</code>을 가리킵니다. 따라서 <code>EA = 258 + 500 = 758</code>이며, <code>AC = M[758] = 700</code>입니다.",
    "diagram": "ca_q_addr_map_256",
    "id": "CA-105"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2017-하계 #13",
    "stemHtml": "아래 메모리 맵(<code>PC = 256, R1 = 400, ADRS = 500</code>)에서 &lt;b&gt;인덱스된 주소지정방식&lt;/b&gt;(인덱스 레지스터 <code>R1</code>)을 이용한다면 &lt;b&gt;유효주소(EA)&lt;/b&gt;는?",
    "choices": [
      "400",
      "758",
      "800",
      "900"
    ],
    "answer": 3,
    "okMsg": "인덱스 주소지정방식의 유효주소는 EA = R1 + ADRS = 400 + 500 = 900입니다.",
    "explanationHtml": "인덱스된 주소지정방식에서는 인덱스 레지스터 <code>R1</code>의 값과 주소 필드 값을 더하여 유효주소를 구합니다. <code>EA = R1 + ADRS = 400 + 500 = 900</code>입니다.",
    "diagram": "ca_q_addr_map_256",
    "id": "CA-106"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2012-2 출대 #5",
    "stemHtml": "아래 메모리 맵(<code>PC = 200, R1 = 500, ADRS = 400</code>)에서 &lt;b&gt;직접 주소지정방식&lt;/b&gt;과 &lt;b&gt;레지스터 간접 주소지정방식&lt;/b&gt;을 이용한다면 각각 어떤 값이 <code>AC</code>에 적재되는가?",
    "choices": [
      "400, 742",
      "616, 960",
      "742, 500",
      "742, 692"
    ],
    "answer": 3,
    "okMsg": "직접: AC = M[400] = 742 / 레지스터 간접: EA = R1 = 500 → AC = M[500] = 692입니다.",
    "explanationHtml": "• &lt;b&gt;직접&lt;/b&gt;: <code>EA = 400</code> → <code>AC = M[400] = 742</code><br>• &lt;b&gt;레지스터 간접&lt;/b&gt;: 레지스터 <code>R1</code>의 값 <code>500</code>이 유효주소 → <code>AC = M[500] = 692</code>",
    "diagram": "ca_q_addr_map_200",
    "id": "CA-107"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2012-2 출대 #6",
    "stemHtml": "아래 메모리 맵(<code>PC = 200, R1 = 500, ADRS = 400</code>)에서 &lt;b&gt;간접 주소지정방식&lt;/b&gt;과 &lt;b&gt;상대 주소지정방식&lt;/b&gt;을 이용한다면 각각의 &lt;b&gt;유효주소(EA)&lt;/b&gt;는?",
    "choices": [
      "500, 692",
      "602, 692",
      "742, 602",
      "742, 616"
    ],
    "answer": 2,
    "okMsg": "간접 EA = M[400] = 742, 상대 EA = 202 + 400 = 602입니다.",
    "explanationHtml": "• &lt;b&gt;간접&lt;/b&gt;: <code>EA = M[ADRS] = M[400] = 742</code><br>• &lt;b&gt;상대&lt;/b&gt;: 다음 명령어 주소 <code>202</code> + 주소 필드 <code>400</code> = <code>602</code>",
    "diagram": "ca_q_addr_map_200",
    "id": "CA-108"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2015-2 출대 #5",
    "stemHtml": "아래 메모리 맵(<code>PC = 200, R1 = 500, ADRS = 400</code>)에서 &lt;b&gt;직접 주소지정방식&lt;/b&gt;과 &lt;b&gt;상대 주소지정방식&lt;/b&gt;을 이용한다면 각각 어떤 값이 <code>AC</code>에 적재되는가?",
    "choices": [
      "400, 742",
      "742, 616",
      "742, 452",
      "742, 960"
    ],
    "answer": 3,
    "okMsg": "직접: AC = M[400] = 742 / 상대: EA = 202 + 400 = 602 → AC = M[602] = 960입니다.",
    "explanationHtml": "• &lt;b&gt;직접&lt;/b&gt;: <code>EA = 400</code> → <code>AC = M[400] = 742</code><br>• &lt;b&gt;상대&lt;/b&gt;: <code>EA = 202 + 400 = 602</code> → <code>AC = M[602] = 960</code> (주의: 200+400=600의 값 452가 아님!)",
    "diagram": "ca_q_addr_map_200",
    "id": "CA-109"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2015-2 출대 #6",
    "stemHtml": "아래 메모리 맵(<code>PC = 200, R1 = 500, ADRS = 400</code>)에서 &lt;b&gt;즉치(Immediate) 주소지정방식&lt;/b&gt;과 &lt;b&gt;인덱스된 주소지정방식&lt;/b&gt;을 이용한다면 각각의 &lt;b&gt;유효주소(EA)&lt;/b&gt;는? (단, 인덱스 레지스터는 <code>R1</code>)",
    "choices": [
      "400, 500",
      "400, 900",
      "201, 900",
      "400, 742"
    ],
    "answer": 2,
    "okMsg": "즉치 방식에서 피연산자(400)가 위치한 번지는 201번지이고, 인덱스 EA = 500 + 400 = 900입니다.",
    "explanationHtml": "• &lt;b&gt;즉치 주소지정방식&lt;/b&gt;: 피연산자 값 <code>400</code> 자체가 명령어의 두 번째 워드인 &lt;b&gt;<code>201</code>번지&lt;/b&gt;에 저장되어 있으므로 <code>EA = 201</code>입니다.<br>• &lt;b&gt;인덱스된 주소지정방식&lt;/b&gt;: <code>EA = R1 + ADRS = 500 + 400 = 900</code>입니다.",
    "diagram": "ca_q_addr_map_200",
    "id": "CA-110"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "명령어의 주소 필드 자체에 피연산자(실제 데이터 상수)가 직접 들어 있어 추가적인 기억장치 참조 없이 즉시 연산에 사용하는 주소지정방식은?",
    "choices": [
      "간접(Indirect) 주소지정방식",
      "직접(Direct) 주소지정방식",
      "즉치(Immediate) 주소지정방식",
      "상대(Relative) 주소지정방식"
    ],
    "answer": 2,
    "okMsg": "명령어 내에 오퍼랜드 상수가 직접 포함되는 방식은 즉치(Immediate) 주소지정방식입니다.",
    "explanationHtml": "&lt;b&gt;즉치 주소지정방식&lt;/b&gt;은 명령어를 인출할 때 데이터까지 함께 가져오므로 실행 단계에서 별도의 메모리 읽기가 필요 없고 상수 초기화에 매우 빠릅니다.",
    "id": "CA-111"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "피연산자가 기억장치가 아니라 CPU 내부의 범용 레지스터에 저장되어 있어, 주소 필드가 레지스터 번호를 지정하는 주소지정방식은?",
    "choices": [
      "직접 주소지정방식",
      "레지스터 주소지정방식",
      "레지스터 간접 주소지정방식",
      "상대 주소지정방식"
    ],
    "answer": 1,
    "okMsg": "CPU 내부 레지스터에 데이터가 직접 들어 있는 방식은 레지스터 주소지정방식입니다.",
    "explanationHtml": "&lt;b&gt;레지스터 주소지정방식&lt;/b&gt;은 메모리 접근 없이 CPU 내부 레지스터에서 곧바로 피연산자를 읽어오므로 속도가 빠르고 주소 필드 비트 수도 적게 듭니다.",
    "id": "CA-112"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "다음 중 &lt;b&gt;상대(Relative) 주소지정방식&lt;/b&gt;에서 유효주소(EA)를 계산하는 공식으로 올바른 것은?",
    "choices": [
      "EA = (다음 명령어 주소 PC) + (명령어의 주소 필드 값)",
      "EA = (인덱스 레지스터) + (명령어의 주소 필드 값)",
      "EA = M[명령어의 주소 필드 값]",
      "EA = (누산기 AC) + (명령어의 주소 필드 값)"
    ],
    "answer": 0,
    "okMsg": "상대 주소지정방식은 현재 명령어 인출 후 갱신된 PC(다음 명령어 주소)에 변위(ADRS)를 더합니다.",
    "explanationHtml": "&lt;b&gt;상대 주소지정방식&lt;/b&gt;은 <code>EA = PC(다음 명령어 주소) + 변위(ADRS)</code>로 계산하며, 프로그램 코드 내에서 가까운 분기(Branch)나 위치 독립 코드(PIC) 작성에 유리합니다.",
    "id": "CA-113"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "&lt;b&gt;간접(Indirect) 주소지정방식&lt;/b&gt;의 특징으로 가장 적절한 것은?",
    "choices": [
      "명령어 인출 후 피연산자를 가져오기 위해 메모리를 1번만 참조한다.",
      "주소 필드가 가리키는 메모리 위치에 실제 피연산자의 유효주소가 저장되어 있다.",
      "유효주소 계산에 반드시 프로그램 카운터(PC)를 더해야 한다.",
      "레지스터 내부의 값만을 피연산자로 사용한다."
    ],
    "answer": 1,
    "okMsg": "간접 주소지정방식은 명령어 주소 필드가 유효주소의 주소(포인터)를 가리켜 메모리를 2회 참조합니다.",
    "explanationHtml": "&lt;b&gt;간접 주소지정방식&lt;/b&gt;은 <code>EA = M[ADRS]</code>, <code>오퍼랜드 = M[EA] = M[M[ADRS]]</code>로 동작합니다. 좁은 주소 필드로도 전체 메모리 공간을 가리킬 수 있지만 메모리 참조가 2번 필요합니다.",
    "id": "CA-114"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.06 보강",
    "stemHtml": "레지스터에 피연산자의 &lt;b&gt;실제 메모리 주소&lt;/b&gt;가 들어 있어, 그 레지스터가 가리키는 메모리 번지에서 피연산자를 읽어오는 주소지정방식은?",
    "choices": [
      "즉치 주소지정방식",
      "레지스터 주소지정방식",
      "레지스터 간접 주소지정방식",
      "묵시적 주소지정방식"
    ],
    "answer": 2,
    "okMsg": "레지스터의 내용을 메모리 주소(EA)로 사용하여 M[R]을 읽는 방식은 레지스터 간접 주소지정방식입니다.",
    "explanationHtml": "&lt;b&gt;레지스터 간접 주소지정방식&lt;/b&gt;은 <code>EA = R</code>, <code>오퍼랜드 = M[R]</code>로 동작합니다. 일반 간접 방식보다 메모리 참조 횟수가 1회 적다는 장점이 있습니다.",
    "id": "CA-115"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.06 응용",
    "stemHtml": "아래 메모리 맵(<code>PC = 100, R1 = 300, ADRS = 200</code>)에서 &lt;b&gt;직접 주소지정방식&lt;/b&gt;과 &lt;b&gt;간접 주소지정방식&lt;/b&gt;으로 <code>AC</code>에 적재되는 값을 순서대로 구하면?",
    "choices": [
      "200, 500",
      "500, 300",
      "500, 618",
      "300, 618"
    ],
    "answer": 1,
    "okMsg": "직접: AC = M[200] = 500 / 간접: EA = M[200] = 500 → AC = M[500] = 300입니다.",
    "explanationHtml": "• &lt;b&gt;직접&lt;/b&gt;: <code>EA = 200</code> → <code>AC = M[200] = 500</code><br>• &lt;b&gt;간접&lt;/b&gt;: <code>EA = M[200] = 500</code> → <code>AC = M[500] = 300</code>",
    "diagram": "ca_q_addr_map_100",
    "id": "CA-116"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.06 응용",
    "stemHtml": "아래 메모리 맵(<code>PC = 100, R1 = 300, ADRS = 200</code>)에서 &lt;b&gt;상대 주소지정방식&lt;/b&gt;과 &lt;b&gt;레지스터 간접 주소지정방식&lt;/b&gt;으로 <code>AC</code>에 적재되는 값을 순서대로 구하면?",
    "choices": [
      "502, 618",
      "618, 502",
      "502, 300",
      "300, 618"
    ],
    "answer": 0,
    "okMsg": "상대: EA = 102 + 200 = 302 → AC = M[302] = 502 / 레지스터 간접: EA = R1 = 300 → AC = M[300] = 618입니다.",
    "explanationHtml": "• &lt;b&gt;상대&lt;/b&gt;: 다음 명령어 주소 <code>102</code> + <code>200</code> = <code>302</code> → <code>AC = M[302] = 502</code><br>• &lt;b&gt;레지스터 간접&lt;/b&gt;: <code>EA = R1 = 300</code> → <code>AC = M[300] = 618</code>",
    "diagram": "ca_q_addr_map_100",
    "id": "CA-117"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.06 응용",
    "stemHtml": "아래 메모리 맵(<code>PC = 100, R1 = 300, ADRS = 200</code>)에서 &lt;b&gt;즉치 주소지정방식&lt;/b&gt;과 &lt;b&gt;인덱스된 주소지정방식&lt;/b&gt;(인덱스 레지스터 <code>R1</code>)으로 <code>AC</code>에 적재되는 값을 순서대로 구하면?",
    "choices": [
      "200, 500",
      "200, 300",
      "101, 500",
      "300, 500"
    ],
    "answer": 1,
    "okMsg": "즉치: AC = 200 / 인덱스: EA = R1 + 200 = 500 → AC = M[500] = 300입니다.",
    "explanationHtml": "• &lt;b&gt;즉치&lt;/b&gt;: 주소 필드의 값 자체가 오퍼랜드 → <code>AC = 200</code><br>• &lt;b&gt;인덱스&lt;/b&gt;: <code>EA = R1 + ADRS = 300 + 200 = 500</code> → <code>AC = M[500] = 300</code>",
    "diagram": "ca_q_addr_map_100",
    "id": "CA-118"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[상·심화] EP.06 심화",
    "stemHtml": "아래 메모리 맵(<code>PC = 256, R1 = 400, ADRS = 500</code>)에서 &lt;b&gt;상대 주소지정방식&lt;/b&gt;의 유효주소(<code>EA</code>)가 <code>756</code>이 아니라 &lt;b&gt;<code>758</code>&lt;/b&gt;이 되는 결정적인 이유는?",
    "choices": [
      "2워드 명령어(256·257번지) 인출 직후 PC가 이미 다음 주소 258로 증가했기 때문",
      "유효주소 계산 과정에서 인덱스 레지스터 R1의 하위 2비트 오프셋 값을 추가로 가산해야 하기 때문",
      "상대 주소지정방식은 메모리 정렬 규칙상 짝수 번지만 참조할 수 있어 2바이트를 보정해야 하기 때문",
      "명령어 주소 필드 값 500에 연산코드(Opcode) 길이 2워드를 별도로 합산해 유효주소를 계산하기 때문"
    ],
    "answer": 0,
    "okMsg": "2워드 명령어를 인출하고 나면 PC는 다음 명령어 시작 번지(258)를 가리키므로 EA = 258 + 500 = 758입니다.",
    "explanationHtml": "상대 주소지정방식의 기준은 현재 명령어 시작 번지(256)가 아니라 &lt;b&gt;인출이 끝난 뒤의 <code>PC</code>(다음 명령어 주소 258)&lt;/b&gt;입니다. 따라서 <code>EA = 258 + 500 = 758</code>이며, <code>M[756]=502</code>는 대표적인 오답 함정입니다.",
    "diagram": "ca_q_addr_map_256",
    "id": "CA-119"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[상·심화] EP.06 심화",
    "stemHtml": "아래 메모리 맵(<code>PC = 100, R1 = 300, ADRS = 200</code>)에서 서로 다른 두 주소지정방식이 &lt;b&gt;동일한 값 <code>300</code>&lt;/b&gt;을 <code>AC</code>에 적재하는 조합을 모두 고른 것은?",
    "choices": [
      "간접, 레지스터, 인덱스된 주소지정방식",
      "직접, 레지스터, 상대 주소지정방식",
      "즉치, 간접, 레지스터 간접 주소지정방식",
      "직접, 간접, 인덱스된 주소지정방식"
    ],
    "answer": 0,
    "okMsg": "간접(M[500]=300), 레지스터(R1=300), 인덱스(M[300+200]=M[500]=300) 세 방식 모두 AC=300입니다.",
    "explanationHtml": "각 방식의 <code>AC</code> 적재값을 계산해 보면:<br>• 즉치: <code>200</code><br>• 직접: <code>M[200] = 500</code><br>• &lt;b&gt;간접&lt;/b&gt;: <code>M[M[200]] = M[500] = 300</code><br>• &lt;b&gt;레지스터&lt;/b&gt;: <code>R1 = 300</code><br>• 레지스터 간접: <code>M[300] = 618</code><br>• 상대: <code>M[302] = 502</code><br>• &lt;b&gt;인덱스&lt;/b&gt;: <code>M[300+200] = M[500] = 300</code>",
    "diagram": "ca_q_addr_map_100",
    "id": "CA-120"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2012-2 출대 #1",
    "stemHtml": "다음 명령어 중 지정된 기억장치 번지의 내용이 누산기(Accumulator)에 기억되는 명령어는?",
    "choices": [
      "스토어(STORE) 명령어",
      "연산 명령어",
      "로드(LOAD) 명령어",
      "분기(BRANCH) 명령어"
    ],
    "answer": 2,
    "okMsg": "메모리의 지정 번지 내용을 누산기(AC)로 적재하는 데이터 전송 명령어는 LOAD입니다.",
    "explanationHtml": "&lt;b&gt;로드(LOAD) 명령어&lt;/b&gt;는 <code>AC ← M[EA]</code>를 수행하여 지정된 기억장치 번지의 데이터를 누산기에 적재합니다. 반대로 <code>STORE</code>는 누산기 값을 메모리에 저장합니다.",
    "id": "CA-121"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2012-2 출대 #8",
    "stemHtml": "다음 CPU 내부 레지스터 중 &lt;b&gt;기억장치의 주소&lt;/b&gt;를 갖고 있지 &lt;b&gt;않는&lt;/b&gt; 레지스터는?",
    "choices": [
      "SP (Stack Pointer)",
      "PC (Program Counter)",
      "IR (Instruction Register)",
      "MAR (Memory Address Register)"
    ],
    "answer": 2,
    "okMsg": "PC, SP, MAR은 모두 기억장치 주소를 저장하지만, IR은 현재 실행 중인 명령어 자체를 저장합니다.",
    "explanationHtml": "<code>PC</code>(다음 명령어 주소), <code>SP</code>(스택 최상위 주소), <code>MAR</code>(접근할 기억장치 주소)는 모두 주소를 저장합니다. 반면 &lt;b&gt;<code>IR</code>(명령어 레지스터)&lt;/b&gt;은 인출된 &lt;b&gt;명령어 코드 자체&lt;/b&gt;를 보관합니다.",
    "id": "CA-122"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2012-2 기말 #23",
    "stemHtml": "다음 중 &lt;b&gt;PC(Program Counter)&lt;/b&gt;에 대한 설명으로 &lt;b&gt;잘못된&lt;/b&gt; 것은?",
    "choices": [
      "다음에 수행되어질 명령어가 들어 있는 기억장치 주소를 갖고 있다.",
      "비트 수는 기억장치의 주소 공간 용량에 따라 결정된다.",
      "현재의 명령어를 인출한 후에는 자동적으로 다음 명령어 주소로 증가한다.",
      "스택 공간의 최상위 주소를 갖고 있다."
    ],
    "answer": 3,
    "okMsg": "스택 공간의 최상위 주소를 보관하는 레지스터는 PC가 아니라 SP(Stack Pointer)입니다.",
    "explanationHtml": "&lt;b&gt;PC(프로그램 카운터)&lt;/b&gt;는 다음에 실행할 명령어의 주소를 보관하며, 명령어 인출 직후 자동으로 증가합니다. 스택 공간의 최상위 주소를 보관하는 것은 &lt;b&gt;SP(스택 포인터)&lt;/b&gt;입니다.",
    "id": "CA-123"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2013-2 기말 #23",
    "stemHtml": "다음 중 &lt;b&gt;IR(Instruction Register)&lt;/b&gt;에 대한 설명으로 올바른 것은?",
    "choices": [
      "다음에 수행되어질 명령어가 들어 있는 주소를 갖고 있다.",
      "비트 수는 기억장치의 주소 용량에 따라 결정된다.",
      "현재 수행되는 명령어를 갖고 있다.",
      "스택 공간의 최상위 주소를 갖고 있다."
    ],
    "answer": 2,
    "okMsg": "IR(명령어 레지스터)은 메모리에서 인출되어 현재 해독·실행 중인 명령어를 저장합니다.",
    "explanationHtml": "&lt;b&gt;IR(명령어 레지스터)&lt;/b&gt;은 기억장치로부터 인출한 &lt;b&gt;현재 수행 중인 명령어&lt;/b&gt;를 보관하여 제어장치(명령어 해독기)가 해석할 수 있게 합니다.",
    "id": "CA-124"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2015-2 기말 #22",
    "stemHtml": "다음 중 &lt;b&gt;SP(Stack Pointer)&lt;/b&gt;에 대한 설명으로 &lt;b&gt;잘못된&lt;/b&gt; 것은?",
    "choices": [
      "비트 수는 기억장치의 용량에 따라 결정된다.",
      "PC(Program Counter)와 동일한 비트 수를 갖는다.",
      "다음에 수행되어질 명령어가 들어 있는 주소를 갖고 있다.",
      "스택 공간의 최상위 주소를 갖고 있다."
    ],
    "answer": 2,
    "okMsg": "다음에 수행될 명령어의 주소를 갖는 것은 SP가 아니라 PC입니다.",
    "explanationHtml": "&lt;b&gt;SP(스택 포인터)&lt;/b&gt;는 주기억장치 내 스택 영역의 최상위(Top) 주소를 저장하는 주소 레지스터이므로 <code>PC</code>와 비트 수가 같습니다. 다음 명령어 주소는 <code>PC</code>의 역할입니다.",
    "id": "CA-125"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2016-2 기말 #21",
    "stemHtml": "다음 CPU의 특수 레지스터 중에서 주소나 명령어가 아닌 &lt;b&gt;연산 데이터&lt;/b&gt;를 기억하는 레지스터는?",
    "choices": [
      "IR (Instruction Register)",
      "SP (Stack Pointer)",
      "PC (Program Counter)",
      "AC (Accumulator)"
    ],
    "answer": 3,
    "okMsg": "AC(누산기)는 ALU 연산에 사용되는 피연산자와 연산 결과를 임시 저장하는 데이터 레지스터입니다.",
    "explanationHtml": "<code>PC</code>와 <code>SP</code>는 기억장치 주소, <code>IR</code>은 현재 명령어를 저장합니다. &lt;b&gt;<code>AC</code>(누산기)&lt;/b&gt;는 산술·논리 연산의 중간 &lt;b&gt;데이터&lt;/b&gt;를 기억하는 대표적 레지스터입니다.",
    "id": "CA-126"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2015-2 기말 #26",
    "stemHtml": "다음 설명에서 괄호 <code>(㉮)</code>와 <code>(㉯)</code>에 들어갈 용어로 적절한 것은?<br>&lt;blockquote&gt;명령어 사이클 중 &lt;b&gt;( ㉮ )&lt;/b&gt;은 기억장치로부터 명령어를 가져오는 것을 말한다. 이때 가져올 명령어의 주소는 &lt;b&gt;( ㉯ )&lt;/b&gt;에 들어 있다.&lt;/blockquote&gt;",
    "choices": [
      "㉮ 제어 사이클, ㉯ 명령어 레지스터",
      "㉮ 인출 사이클, ㉯ 데이터 레지스터",
      "㉮ 실행 사이클, ㉯ 스택 포인터",
      "㉮ 인출 사이클, ㉯ 프로그램 카운터"
    ],
    "answer": 3,
    "okMsg": "기억장치에서 명령어를 가져오는 단계는 인출 사이클이며, 그 주소는 프로그램 카운터(PC)에 들어 있습니다.",
    "explanationHtml": "명령어 사이클의 첫 단계는 기억장치에서 명령어를 가져오는 &lt;b&gt;인출 사이클(Fetch Cycle)&lt;/b&gt;이며, 이때 인출할 명령어의 주소는 &lt;b&gt;프로그램 카운터(PC)&lt;/b&gt;가 가리킵니다.",
    "id": "CA-127"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2017-하계 #35",
    "stemHtml": "다음 설명에서 괄호 안에 들어갈 용어로 적절한 것은?<br>&lt;blockquote&gt;명령어 실행 사이클은 명령어를 실행하는 단계로서 &lt;b&gt;( &nbsp;&nbsp;&nbsp;&nbsp; )&lt;/b&gt;에 실린 명령어를 해독하고, 해독한 명령어에 따라 필요한 연산이 수행되는 과정이다.&lt;/blockquote&gt;",
    "choices": [
      "프로그램 카운터(PC)",
      "명령어 레지스터(IR)",
      "메모리 주소 레지스터(MAR)",
      "누산기(AC)"
    ],
    "answer": 1,
    "okMsg": "인출된 명령어가 저장되어 해독되는 곳은 명령어 레지스터(IR)입니다.",
    "explanationHtml": "인출 사이클에서 메모리로부터 읽어 온 명령어는 &lt;b&gt;명령어 레지스터(IR)&lt;/b&gt;에 적재되며, 실행 사이클에서는 이 <code>IR</code>의 연산코드와 주소지정방식을 해독하여 연산을 수행합니다.",
    "id": "CA-128"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2017-하계 #30",
    "stemHtml": "다음 중 &lt;b&gt;프로그램 카운터(PC)&lt;/b&gt;에 대한 설명으로 &lt;b&gt;잘못된&lt;/b&gt; 것은?",
    "choices": [
      "다음에 수행되어질 명령어가 들어 있는 주소를 갖고 있다.",
      "비트 수는 기억장치의 용량에 따라 결정된다.",
      "현재의 명령어를 인출한 후에는 자동적으로 다음 주소로 증가한다.",
      "비트 수는 명령어의 연산코드(OP code) 비트 수와 같다."
    ],
    "answer": 3,
    "okMsg": "PC의 비트 수는 연산코드가 아니라 기억장치 주소 공간(주소선 수)에 의해 결정됩니다.",
    "explanationHtml": "<code>PC</code>는 기억장치의 번지를 지정해야 하므로 비트 수는 &lt;b&gt;주기억장치의 주소 크기(예: 64K 워드 → 16비트)&lt;/b&gt;에 의해 결정되며, 연산코드(OP code) 비트 수와는 무관합니다.",
    "id": "CA-129"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[기출] 2019-2 기말 #26",
    "stemHtml": "다음 중 CPU에 있는 레지스터에 대한 설명으로 &lt;b&gt;잘못된&lt;/b&gt; 것은?",
    "choices": [
      "레지스터는 데이터의 임시 저장장소로서 컴퓨터의 기억장치 중에서 액세스 속도가 가장 빠르다.",
      "명령어 레지스터(IR)는 현재 수행되는 명령어를 갖고 있다.",
      "프로그램 카운터(PC)는 다음에 수행되어질 명령어가 들어 있는 주소를 갖고 있다.",
      "스택 포인터(SP)는 특수 레지스터로서 스택에 있는 데이터를 갖고 있다."
    ],
    "answer": 3,
    "okMsg": "SP는 스택에 들어 있는 데이터 자체가 아니라 스택 최상위 위치의 '주소'를 저장합니다.",
    "explanationHtml": "&lt;b&gt;스택 포인터(SP)&lt;/b&gt;는 스택에 저장된 데이터 값이 아니라, 스택의 최상단(Top)을 가리키는 &lt;b&gt;기억장치 주소&lt;/b&gt;를 저장하는 레지스터입니다.",
    "id": "CA-130"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "컴퓨터 명령어를 기능별로 크게 3가지 범주로 분류할 때 올바르게 짝지어진 것은?",
    "choices": [
      "데이터 전송 명령어, 데이터 연산(처리) 명령어, 프로그램 제어 명령어",
      "0-주소 명령어, 1-주소 명령어, 2-주소 명령어",
      "즉치 명령어, 직접 명령어, 간접 명령어",
      "산술 명령어, 시프트 명령어, 인터럽트 명령어"
    ],
    "answer": 0,
    "okMsg": "컴퓨터 명령어는 기능에 따라 데이터 전송, 데이터 연산(조작), 프로그램 제어의 3종으로 분류합니다.",
    "explanationHtml": "컴퓨터 명령어는 기능상 ① &lt;b&gt;데이터 전송&lt;/b&gt;(LOAD, STORE, MOV, PUSH, POP), ② &lt;b&gt;데이터 연산/처리&lt;/b&gt;(ADD, SUB, AND, SHIFT), ③ &lt;b&gt;프로그램 제어&lt;/b&gt;(BR, JMP, CALL, RET) 명령어로 분류됩니다.",
    "id": "CA-131"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "<code>CMA</code>(누산기 보수), <code>INC</code>(누산기 1 증가), <code>CLA</code>(누산기 클리어)처럼 명령어 자체에 피연산자의 위치가 암묵적으로 지정되어 별도의 주소 필드가 필요 없는 주소지정방식은?",
    "choices": [
      "묵시적(Implied) 주소지정방식",
      "즉치(Immediate) 주소지정방식",
      "베이스 레지스터 주소지정방식",
      "자동감소 주소지정방식"
    ],
    "answer": 0,
    "okMsg": "연산코드 자체에 피연산자가 내포된 방식을 묵시적(Implied) 주소지정방식이라고 합니다.",
    "explanationHtml": "&lt;b&gt;묵시적(Implied/Implicit) 주소지정방식&lt;/b&gt;은 명령어의 연산코드 정의 속에 피연산자 위치(예: AC 또는 TOS)가 고정되어 있어 주소 필드가 불필요합니다.",
    "id": "CA-132"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "배열(Array)이나 테이블의 원소들을 순차적으로 접근할 때, 시작 주소(변위)를 명령어에 두고 레지스터 값을 0, 1, 2, …씩 증가시키며 유효주소를 계산하는 데 가장 적합한 주소지정방식은?",
    "choices": [
      "즉치 주소지정방식",
      "인덱스(Indexed) 주소지정방식",
      "간접 주소지정방식",
      "묵시적 주소지정방식"
    ],
    "answer": 1,
    "okMsg": "배열의 시작 주소 + 인덱스 레지스터 값으로 원소를 순회하는 데 인덱스 주소지정방식이 최적화되어 있습니다.",
    "explanationHtml": "&lt;b&gt;인덱스 주소지정방식&lt;/b&gt;은 <code>EA = 배열 시작주소(ADRS) + 인덱스 레지스터(XR)</code>로 계산하므로, 루프를 돌며 <code>XR</code>만 1씩 증가시키면 배열 원소에 순차 접근할 수 있습니다.",
    "id": "CA-133"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "프로그램을 메모리의 어느 위치에 적재하더라도 코드 수정 없이 실행할 수 있도록 &lt;b&gt;프로그램 재배치(Relocation)&lt;/b&gt;를 지원하는 데 가장 적합한 주소지정방식은?",
    "choices": [
      "직접 주소지정방식",
      "베이스 레지스터(Base Register) 주소지정방식",
      "즉치 주소지정방식",
      "레지스터 주소지정방식"
    ],
    "answer": 1,
    "okMsg": "베이스 레지스터에 프로그램 시작 번지를 넣고 상대 변위를 더하면 재배치가 매우 쉬워집니다.",
    "explanationHtml": "&lt;b&gt;베이스 레지스터 주소지정방식&lt;/b&gt;은 <code>EA = 베이스 레지스터(기준 주소) + 변위(ADRS)</code>로 계산합니다. 프로그램이 메모리 다른 영역으로 이동해도 베이스 레지스터 값만 바꾸면 그대로 실행(재배치)됩니다.",
    "id": "CA-134"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[하·이론] EP.07 보강",
    "stemHtml": "다음 중 &lt;b&gt;프로그램 제어 명령어&lt;/b&gt;에 해당하며, 실행 시 <code>PC</code>(프로그램 카운터)의 값을 직접 변경하여 실행 흐름을 바꾸는 명령어는?",
    "choices": [
      "LOAD X",
      "ADD X",
      "BR X (분기 명령어)",
      "STORE X"
    ],
    "answer": 2,
    "okMsg": "분기(Branch/Jump) 명령어는 조건에 따라 PC에 목표 주소를 적재해 실행 순서를 바꿉니다.",
    "explanationHtml": "<code>BR X</code>(Branch), <code>JMP X</code>, <code>CALL X</code> 같은 &lt;b&gt;프로그램 제어 명령어&lt;/b&gt;는 <code>PC ← EA</code>를 수행해 다음 실행할 명령어의 흐름을 변경합니다.",
    "id": "CA-135"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.07 응용",
    "stemHtml": "아래 메모리 맵(<code>PC = 256, R1 = 400, ADRS = 500</code>)에서 &lt;b&gt;레지스터 간접 주소지정방식&lt;/b&gt;의 <code>(유효주소 EA, AC 적재값)</code> 쌍으로 올바른 것은?",
    "choices": [
      "(400, 800)",
      "(500, 818)",
      "(800, 300)",
      "(400, 400)"
    ],
    "answer": 0,
    "okMsg": "레지스터 간접은 EA = R1 = 400이고, AC = M[400] = 800입니다.",
    "explanationHtml": "레지스터 간접 주소지정방식은 레지스터 <code>R1</code>의 값이 곧 유효주소입니다.<br>• <code>EA = R1 = 400</code><br>• <code>AC = M[EA] = M[400] = 800</code><br>따라서 &lt;b&gt;<code>(400, 800)</code>&lt;/b&gt;입니다.",
    "diagram": "ca_q_addr_map_256",
    "id": "CA-136"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.07 응용",
    "stemHtml": "아래 메모리 맵(<code>PC = 200, R1 = 500, ADRS = 400</code>)에서 &lt;b&gt;간접 주소지정방식&lt;/b&gt;의 <code>(유효주소 EA, AC 적재값)</code> 쌍으로 올바른 것은?",
    "choices": [
      "(400, 742)",
      "(742, 616)",
      "(602, 960)",
      "(900, 748)"
    ],
    "answer": 1,
    "okMsg": "간접 주소지정방식은 EA = M[400] = 742, AC = M[742] = 616입니다.",
    "explanationHtml": "간접 주소지정방식은 주소 필드가 가리키는 메모리의 내용을 유효주소로 취합니다.<br>• <code>EA = M[400] = 742</code><br>• <code>AC = M[742] = 616</code><br>따라서 &lt;b&gt;<code>(742, 616)</code>&lt;/b&gt;입니다.",
    "diagram": "ca_q_addr_map_200",
    "id": "CA-137"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[중·응용] EP.07 응용",
    "stemHtml": "아래 메모리 맵(<code>PC = 100, R1 = 300, ADRS = 200</code>)에서 &lt;b&gt;상대 주소지정방식&lt;/b&gt;의 <code>(유효주소 EA, AC 적재값)</code> 쌍으로 올바른 것은?",
    "choices": [
      "(300, 618)",
      "(302, 502)",
      "(500, 300)",
      "(200, 500)"
    ],
    "answer": 1,
    "okMsg": "상대 주소지정방식은 EA = 102 + 200 = 302, AC = M[302] = 502입니다.",
    "explanationHtml": "2워드 명령어(100~101번지) 인출 후 다음 명령어 주소 <code>PC = 102</code>입니다.<br>• <code>EA = 102 + 200 = 302</code><br>• <code>AC = M[302] = 502</code><br>따라서 &lt;b&gt;<code>(302, 502)</code>&lt;/b&gt;입니다.",
    "diagram": "ca_q_addr_map_100",
    "id": "CA-138"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[상·심화] EP.07 심화",
    "stemHtml": "명령어 인출(Fetch) 완료 후, &lt;b&gt;피연산자를 가져오기 위해 필요한 주기억장치 참조 횟수&lt;/b&gt;가 적은 순서대로 주소지정방식을 올바르게 나열한 것은?",
    "choices": [
      "즉치(0회) < 직접(1회) < 간접(2회)",
      "직접(0회) < 즉치(1회) < 간접(2회)",
      "즉치(0회) < 간접(1회) < 직접(2회)",
      "레지스터 간접(0회) < 직접(1회) < 간접(2회)"
    ],
    "answer": 0,
    "okMsg": "실행 단계 메모리 참조 횟수는 즉치·레지스터(0회) < 직접·레지스터 간접·상대·인덱스(1회) < 간접(2회)입니다.",
    "explanationHtml": "명령어 인출 이후 오퍼랜드를 얻기 위한 메모리 참조 횟수:<br>• &lt;b&gt;0회&lt;/b&gt;: 즉치(Immediate), 레지스터(Register), 묵시적(Implied)<br>• &lt;b&gt;1회&lt;/b&gt;: 직접(Direct), 레지스터 간접, 상대, 인덱스, 베이스<br>• &lt;b&gt;2회&lt;/b&gt;: 간접(Indirect) — 유효주소 읽기 1회 + 실제 데이터 읽기 1회",
    "id": "CA-139"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[상·심화] EP.07 심화",
    "stemHtml": "인덱스 레지스터와 베이스 레지스터 주소지정방식은 모두 <code>EA = 레지스터 + 변위</code> 형태로 수식이 동일해 보이지만 설계 목적이 다르다. 두 방식의 차이를 가장 정확히 설명한 것은?",
    "choices": [
      "인덱스 방식은 명령어 필드가 배열 기준 주소·레지스터가 오프셋이고, 베이스 방식은 레지스터가 기준 주소·명령어 필드가 변위이다.",
      "인덱스 방식은 유효주소 계산을 위해 주기억장치를 2회 연속 참조하지만, 베이스 방식은 명령어 인출 외에 메모리 참조가 필요 없다.",
      "인덱스 방식은 프로그램 카운터(PC)를 기준 레지스터로 고정 사용하고, 베이스 방식은 스택 포인터(SP)를 기준 레지스터로 사용한다.",
      "베이스 방식은 배열 원소의 순차 반복 순회에 특화되어 있고, 인덱스 방식은 프로그램 코드 전체의 메모리 재배치에 주로 사용된다."
    ],
    "answer": 0,
    "okMsg": "인덱스 방식은 '고정 시작주소(명령어) + 가변 인덱스(레지스터)', 베이스 방식은 '재배치 기준주소(레지스터) + 고정 변위(명령어)'입니다.",
    "explanationHtml": "• &lt;b&gt;인덱스 주소지정방식&lt;/b&gt;: 명령어의 주소 필드가 배열의 시작 주소(큰 값), 인덱스 레지스터가 0,1,2…로 변하는 오프셋을 담당합니다.<br>• &lt;b&gt;베이스 레지스터 방식&lt;/b&gt;: 베이스 레지스터가 프로그램/세그먼트의 시작 기준 주소(큰 값), 명령어의 주소 필드가 고정 변위를 담당하여 &lt;b&gt;프로그램 재배치&lt;/b&gt;에 활용됩니다.",
    "id": "CA-140"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2012-2 출석대체 #9",
    "stemHtml": "아래 그림은 컴퓨터의 두 가지 구성요소인 제어장치와 처리장치 사이의 상호관계를 보여 주고 있다. 괄호 &lt;b&gt;(A)&lt;/b&gt;와 &lt;b&gt;(B)&lt;/b&gt;에 각각 들어갈 용어를 순서대로 나열한 것은?",
    "choices": [
      "입력 데이터, 출력 데이터",
      "제어신호, 상태신호",
      "제어장치, 처리장치",
      "처리신호, 제어신호"
    ],
    "answer": 1,
    "okMsg": "정답! 제어장치→처리장치는 제어신호(A), 처리장치→제어장치는 상태신호(B)입니다.",
    "explanationHtml": "&lt;b&gt;제어장치(Control Unit)&lt;/b&gt;는 처리장치의 각 구성요소 동작을 지시하는 &lt;b&gt;제어신호(A)&lt;/b&gt;를 보내고, &lt;b&gt;처리장치(Processor Unit)&lt;/b&gt;는 연산 결과의 상태(C, V, Z, S 등)를 담은 &lt;b&gt;상태신호(B)&lt;/b&gt;를 제어장치로 되돌려 분기 판단에 쓰도록 합니다.",
    "diagram": "ca_q_ctrl_proc_io",
    "id": "CA-141"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2017 하계 #16",
    "stemHtml": "아래 그림은 중앙처리장치 내부의 두 핵심 구성요소 간 상호관계를 나타낸 것이다. 괄호 &lt;b&gt;(가)&lt;/b&gt;와 &lt;b&gt;(나)&lt;/b&gt;에 들어갈 용어로 바르게 나열한 것은?",
    "choices": [
      "입력장치, 출력장치",
      "입력장치, 처리장치",
      "제어장치, 처리장치",
      "제어장치, 기억장치"
    ],
    "answer": 2,
    "okMsg": "정답! (가)는 제어장치, (나)는 처리장치입니다.",
    "explanationHtml": "외부로부터 데이터가 입출력되며 실제 연산을 수행하는 쪽이 &lt;b&gt;처리장치(나)&lt;/b&gt;이고, 처리장치에 제어신호를 보내고 상태비트를 받아 다음 동작을 결정하는 쪽이 &lt;b&gt;제어장치(가)&lt;/b&gt;입니다.",
    "diagram": "ca_q_ctrl_proc_io",
    "id": "CA-142"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2018-2 기말 #10",
    "stemHtml": "다음 중 중앙처리장치의 &lt;b&gt;내부 버스(Internal Bus)&lt;/b&gt;에 대한 설명으로 &lt;u&gt;올바르지 않은&lt;/u&gt; 것은?",
    "choices": [
      "중앙처리장치 내부의 연산장치와 레지스터 간의 데이터 전송을 위한 공통 선로의 집합이다.",
      "멀티플렉서와 디코더를 이용해서 구성할 수 있다.",
      "레지스터와 ALU를 이용해서 구성할 수 있다.",
      "중앙처리장치 내부에서 정보를 전달할 수 있는 경로이다."
    ],
    "answer": 2,
    "okMsg": "정답! 내부 버스는 멀티플렉서(출발 선택)와 디코더(도착 선택)로 구성합니다.",
    "explanationHtml": "중앙처리장치 내부 버스는 다수의 레지스터와 ALU 사이의 공통 데이터 전송 경로로, 출발 레지스터를 고르는 &lt;b&gt;멀티플렉서(MUX)&lt;/b&gt;와 도착 레지스터를 고르는 &lt;b&gt;디코더(Decoder)&lt;/b&gt;를 이용해 구성합니다. 레지스터와 ALU 자체로 버스를 구성한다는 설명은 틀렸습니다.",
    "id": "CA-143"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2014-2 출석대체 #7",
    "stemHtml": "다음 중 &lt;b&gt;마이크로연산(Micro-operation)&lt;/b&gt;에 대한 설명으로 &lt;u&gt;부적절한&lt;/u&gt; 것은?",
    "choices": [
      "한 클럭 주기 동안 수행된다.",
      "일련의 비트에 대해 병렬로 수행된다.",
      "레지스터에 저장된 데이터를 대상으로 수행된다.",
      "하나의 마이크로연산은 여러 개의 마이크로명령어로 수행된다."
    ],
    "answer": 3,
    "okMsg": "정답! 하나의 마이크로명령어가 하나 이상의 마이크로연산을 동시에 수행합니다.",
    "explanationHtml": "마이크로연산은 레지스터에 저장된 비트들을 대상으로 &lt;b&gt;한 클럭 주기&lt;/b&gt; 동안 병렬로 실행되는 가장 기본적인 연산입니다. 반대로 &lt;b&gt;하나의 마이크로명령어&lt;/b&gt;가 하나 또는 여러 개의 마이크로연산을 동시에(병렬로) 지시합니다.",
    "id": "CA-144"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2019-2 출석대체 #7",
    "stemHtml": "다음 조건부 마이크로연산에 관한 설명으로 적절한 것은?<br><code>YT1 : R0 ← R0 + R1</code><br><code>Y'T1 : R0 ← R0 + R1' + 1</code>",
    "choices": [
      "Y=0, T1=0일 때, R0와 R1을 더하여 결과를 R0에 적재한다.",
      "Y=1, T1=0일 때, R0와 R1을 더하여 결과를 R0에 적재한다.",
      "Y=0, T1=1일 때, R1의 2의 보수를 계산 후 R0에 적재한다.",
      "Y=0, T1=1일 때, R0에서 R1을 빼어 결과를 R0에 적재한다."
    ],
    "answer": 3,
    "okMsg": "정답! Y'T1=1(Y=0, T1=1)일 때 R0 + (R1'+1) = R0 - R1을 수행합니다.",
    "explanationHtml": "<code>Y'T1</code> 조건은 &lt;b&gt;Y=0이고 T1=1&lt;/b&gt;일 때 참(1)이 됩니다. 이때 <code>R1' + 1</code>은 R1의 2의 보수(-R1)이므로 <code>R0 + R1' + 1</code>은 &lt;b&gt;R0에서 R1을 빼는(R0 - R1) 감산 연산&lt;/b&gt;을 수행해 R0에 저장합니다.",
    "id": "CA-145"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2014-2 출석대체 #6",
    "stemHtml": "다음 조건부 마이크로연산에 관한 설명으로 적절한 것은?<br><code>YT1 : R0 ← R0 ∨ R1</code><br><code>Y'T1 : R0 ← R1' + 1</code>",
    "choices": [
      "Y=0, T1=0일 때, R0와 R1의 OR 연산 후 R0에 적재한다.",
      "Y=1, T1=0일 때, R1에 1을 더한 후 결과를 R0에 적재한다.",
      "Y=0, T1=1일 때, R1의 2의 보수를 계산 후 R0에 적재한다.",
      "Y=0, T1=1일 때, R1에 1을 더한 후 결과를 R0에 적재한다."
    ],
    "answer": 2,
    "okMsg": "정답! Y=0, T1=1이면 Y'T1=1이 되어 R1'+1(R1의 2의 보수)을 R0에 적재합니다.",
    "explanationHtml": "<code>Y'T1</code>은 &lt;b&gt;Y=0, T1=1&lt;/b&gt;일 때 활성화됩니다. <code>R1'</code>은 R1의 1의 보수(비트 반전)이며 여기에 1을 더한 <code>R1' + 1</code>은 &lt;b&gt;R1의 2의 보수&lt;/b&gt;입니다.",
    "id": "CA-146"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2016-2 기말 #6",
    "stemHtml": "다음 마이크로연산에 관한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?<br><code>T1 + T2 : R0 ← R1 + R2' + 1,  R3 ← R4 ∧ R5</code>",
    "choices": [
      "T1 + T2는 두 제어 변수 T1과 T2의 논리합(OR) 조건이다.",
      "R0에는 R1에서 R2를 뺀 결과(R1 + R2의 2의 보수)가 저장된다.",
      "R0에는 R2의 1의 보수만 저장된다.",
      "R3에는 R4와 R5의 논리곱(AND) 연산 결과가 저장된다."
    ],
    "answer": 2,
    "okMsg": "정답! R0에는 R1 + (R2' + 1), 즉 R1 - R2의 결과가 저장됩니다.",
    "explanationHtml": "제어 조건 <code>T1 + T2</code>에서 <code>+</code>는 논리 OR을 뜻합니다. 조건이 참이면 쉼표로 연결된 두 연산이 동시에 실행되어, <code>R0</code>에는 <code>R1 - R2</code>(R1 + R2의 2의 보수), <code>R3</code>에는 <code>R4 ∧ R5</code>(논리곱 AND) 결과가 저장됩니다.",
    "id": "CA-147"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2018-2 출석대체 #7",
    "stemHtml": "다음 중 &lt;b&gt;시프트(Shift) 마이크로연산&lt;/b&gt;에 대한 설명으로 &lt;u&gt;부적절한&lt;/u&gt; 것은?",
    "choices": [
      "레지스터 내의 데이터를 좌우로 시프트시키는 연산이다.",
      "데이터의 측면 이동(직렬 데이터 전송·곱셈/나눗셈 등)에 사용된다.",
      "연산의 종류로는 왼쪽 시프트와 오른쪽 시프트가 있다.",
      "왼쪽과 오른쪽 논리 시프트에 있어서 빈자리의 입력비트는 1로 가정한다."
    ],
    "answer": 3,
    "okMsg": "정답! 기본 논리 시프트에서 빈자리로 들어오는 입력비트는 0으로 가정합니다.",
    "explanationHtml": "논리 시프트(<code>shl</code>, <code>shr</code>)에서 레지스터의 빈 최하위 또는 최상위 비트 위치로 유입되는 기본 입력비트는 &lt;b&gt;0&lt;/b&gt;입니다. 입력비트를 1로 가정한다는 설명은 잘못되었습니다.",
    "id": "CA-148"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2019-2 출석대체 #8",
    "stemHtml": "산술논리연산장치(ALU)에서 부호 있는 두 수를 가산할 때, 결과를 저장할 수 있는 레지스터의 자릿수(표현 범위)가 모자라는 경우에 발생되는 에러가 세트(set)되는 상태 레지스터의 플래그(flag)는?",
    "choices": [
      "overflow bit (V)",
      "zero bit (Z)",
      "carry bit (C)",
      "sign bit (S)"
    ],
    "answer": 0,
    "okMsg": "정답! 레지스터의 표현 범위(자릿수) 초과 에러는 오버플로우 비트(V)에 세트됩니다.",
    "explanationHtml": "&lt;b&gt;오버플로우 플래그(V, overflow bit)&lt;/b&gt;는 부호 있는 수의 산술 연산 결과가 레지스터로 표현 가능한 범위를 벗어날 때(자릿수가 모자라 부호가 뒤집힐 때) 1로 세트됩니다.",
    "id": "CA-149"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2015-2 출석대체 #7",
    "stemHtml": "산술논리연산장치(ALU)의 가·감산 결과 &lt;b&gt;최상위 비트(MSB)에서 자리올림(carry)이나 자리내림(borrow)&lt;/b&gt;이 발생했을 경우 세트(set)되는 상태 레지스터의 플래그(flag)는?",
    "choices": [
      "carry flag (C)",
      "zero flag (Z)",
      "sign flag (S)",
      "overflow flag (V)"
    ],
    "answer": 0,
    "okMsg": "정답! 최상위 비트의 자리올림/자리내림은 캐리 플래그(C)에 기록됩니다.",
    "explanationHtml": "&lt;b&gt;캐리 플래그(C, carry flag)&lt;/b&gt;는 가산 시 최상위 비트 밖으로 자리올림이 발생하거나 감산 시 자리내림이 발생할 때 세트되며, 부호 없는 수 연산 및 다중 정밀도 연산에 핵심적으로 쓰입니다.",
    "id": "CA-150"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "상태 레지스터(Flag Register)를 구성하는 4개의 대표 플래그(C, V, Z, S) 중, ALU 연산 결과의 &lt;b&gt;모든 비트가 0일 때&lt;/b&gt; 1로 세트되는 플래그와 &lt;b&gt;연산 결과의 최상위 부호 비트가 1(음수)일 때&lt;/b&gt; 1로 세트되는 플래그를 순서대로 바르게 짝지은 것은?",
    "choices": [
      "C (carry), V (overflow)",
      "Z (zero), S (sign)",
      "S (sign), Z (zero)",
      "V (overflow), C (carry)"
    ],
    "answer": 1,
    "okMsg": "정답! 결과가 0이면 Z(zero)=1, 음수(MSB=1)이면 S(sign)=1입니다.",
    "explanationHtml": "상태 레지스터의 4비트 중 &lt;b&gt;Z(Zero bit)&lt;/b&gt;는 연산 결과가 0일 때 1로 세트되고, &lt;b&gt;S(Sign bit)&lt;/b&gt;는 연산 결과의 최상위 비트(부호 비트)가 1(음수)일 때 1로 세트됩니다.",
    "id": "CA-151"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "중앙처리장치 내부 버스를 멀티플렉서(MUX)와 디코더(Decoder)로 구성할 때, 두 구성요소의 역할을 올바르게 설명한 것은?",
    "choices": [
      "멀티플렉서는 출발 레지스터를 선택하고, 디코더는 도착 레지스터를 선택한다.",
      "멀티플렉서는 도착 레지스터를 선택하고, 디코더는 출발 레지스터를 선택한다.",
      "멀티플렉서와 디코더 모두 ALU의 산술 연산 종류를 선택한다.",
      "멀티플렉서는 상태 플래그를 저장하고, 디코더는 시프트 방향을 결정한다."
    ],
    "answer": 0,
    "okMsg": "정답! MUX는 출발 레지스터 선택, 디코더는 도착 레지스터 선택을 담당합니다.",
    "explanationHtml": "내부 버스 구조에서 &lt;b&gt;멀티플렉서(MUX)&lt;/b&gt;는 여러 레지스터 중 ALU로 보낼 &lt;b&gt;출발 레지스터&lt;/b&gt;를 선택하고, &lt;b&gt;디코더(Decoder)&lt;/b&gt;는 연산 결과를 적재할 &lt;b&gt;도착 레지스터&lt;/b&gt;의 로드(Load) 입력을 활성화합니다.",
    "id": "CA-152"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "디지털 컴퓨터에서 수행되는 4가지 기본 마이크로연산 유형 중, 두 레지스터의 각 비트 위치별로 AND(∧), OR(∨), XOR(⊕), NOT(') 등을 독립적으로 수행하는 연산은?",
    "choices": [
      "레지스터 전송 마이크로연산",
      "논리 마이크로연산",
      "산술 마이크로연산",
      "시프트 마이크로연산"
    ],
    "answer": 1,
    "okMsg": "정답! 비트별 AND, OR, XOR, NOT 연산은 논리 마이크로연산입니다.",
    "explanationHtml": "마이크로연산은 크게 ① 레지스터 전송(<code>R2 ← R1</code>), ② 산술(가감산·증감), ③ &lt;b&gt;논리(비트별 AND/OR/XOR/보수)&lt;/b&gt;, ④ 시프트(좌우 이동)의 4가지로 분류됩니다.",
    "id": "CA-153"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "시프트 마이크로연산 중 &lt;b&gt;순환 시프트(Circular Shift / Rotate)&lt;/b&gt;에 대한 설명으로 올바른 것은?",
    "choices": [
      "시프트 후 비어 있는 자리에는 항상 0이 채워진다.",
      "부호 비트를 유지하면서 오른쪽으로만 이동할 수 있다.",
      "시프트로 밀려난 끝 비트는 영구적으로 폐기된다.",
      "한쪽 끝에서 밀려난 비트가 정보 손실 없이 반대쪽 끝 비트로 다시 입력된다."
    ],
    "answer": 3,
    "okMsg": "정답! 순환 시프트(cil/cir)는 밀려난 비트를 반대쪽 끝으로 되돌려 정보 손실이 없습니다.",
    "explanationHtml": "&lt;b&gt;순환 시프트(rotate)&lt;/b&gt;는 레지스터의 한쪽 끝에서 밀려 나온 비트를 버리지 않고 반대쪽 빈자리로 순환 입력하므로 비트 정보의 손실이 발생하지 않습니다.",
    "id": "CA-154"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.08 보강",
    "stemHtml": "아래 제어장치와 처리장치의 상호관계 그림에 대한 설명으로 &lt;u&gt;올바른&lt;/u&gt; 것은?",
    "choices": [
      "외부 데이터는 처리장치로 입력되고 연산 결과도 처리장치에서 외부로 출력된다.",
      "외부 데이터는 제어장치로 직접 입력되어 제어장치 내부에서 산술 연산된다.",
      "제어신호는 처리장치에서 생성되어 제어장치로 전달된다.",
      "상태신호는 제어장치에서 생성되어 처리장치의 레지스터를 선택한다."
    ],
    "answer": 0,
    "okMsg": "정답! 외부 데이터 입출력은 처리장치 담당, 제어장치와는 제어신호·상태신호로 통신합니다.",
    "explanationHtml": "그림에서 볼 수 있듯 외부 데이터의 입출력과 실제 연산은 &lt;b&gt;처리장치&lt;/b&gt;가 담당하며, &lt;b&gt;제어장치&lt;/b&gt;는 제어신호(A)를 보내고 상태신호(B)를 받아 전체 실행 흐름을 조율합니다.",
    "diagram": "ca_q_ctrl_proc_io",
    "id": "CA-155"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[중·응용] EP.08 응용",
    "stemHtml": "4비트 2의 보수 표현을 사용하는 레지스터에 <code>R1 = 0110 (+6)</code>, <code>R2 = 0101 (+5)</code>가 저장되어 있다. 마이크로연산 <code>R0 ← R1 + R2</code>를 수행한 직후의 결과와 상태 플래그 &lt;b&gt;(C, V, Z, S)&lt;/b&gt;로 올바른 것은?",
    "choices": [
      "R0 = 1011, (C=1, V=0, Z=0, S=1)",
      "R0 = 1011, (C=0, V=1, Z=0, S=1)",
      "R0 = 1011, (C=0, V=0, Z=0, S=1)",
      "R0 = 0011, (C=1, V=1, Z=0, S=0)"
    ],
    "answer": 1,
    "okMsg": "정답! 0110 + 0101 = 1011이며 양수+양수=음수가 되어 V=1, C=0, Z=0, S=1입니다.",
    "explanationHtml": "4비트 이진 덧셈 <code>0110 + 0101 = 1011</code>입니다.<br>• 최상위 자리올림 없음 → &lt;b&gt;C = 0&lt;/b&gt;<br>• 양수(+6) + 양수(+5) = 음수(-5, 1011)로 부호 반전(또는 최상위 비트 입력캐리 1 ⊕ 출력캐리 0 = 1) → &lt;b&gt;V = 1&lt;/b&gt;<br>• 결과가 0이 아님 → &lt;b&gt;Z = 0&lt;/b&gt;<br>• 최상위 부호 비트가 1 → &lt;b&gt;S = 1&lt;/b&gt;",
    "id": "CA-156"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[중·응용] EP.08 응용",
    "stemHtml": "4비트 레지스터 <code>R1 = 1011</code>, <code>R2 = 0110</code>일 때, 한 클럭 주기에 병렬 마이크로연산 <code>R0 ← R1 ∧ R2,  R3 ← shl R1</code>(논리 왼쪽 1비트 시프트)을 동시에 수행한 결과는?",
    "choices": [
      "R0 = 1111, R3 = 0110",
      "R0 = 0010, R3 = 0111",
      "R0 = 0010, R3 = 0110",
      "R0 = 1101, R3 = 0101"
    ],
    "answer": 2,
    "okMsg": "정답! 1011 ∧ 0110 = 0010, shl(1011) = 0110(오른쪽 빈자리 0 입력)입니다.",
    "explanationHtml": "• 논리곱(AND): <code>1011 ∧ 0110 = 0010</code> → &lt;b&gt;R0 = 0010&lt;/b&gt;<br>• 논리 왼쪽 시프트(<code>shl</code>): 왼쪽 최상위 1이 밀려나고 오른쪽 최하위 빈자리에 0이 채워지므로 <code>shl(1011) = 0110</code> → &lt;b&gt;R3 = 0110&lt;/b&gt;",
    "id": "CA-157"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[중·응용] EP.08 응용",
    "stemHtml": "다음 조건부 마이크로연산에서 4비트 레지스터 <code>R2 = 0101</code>이고, 제어 변수 <code>T1 = 1, P = 0</code>일 때 레지스터 <code>R1</code>에 저장되는 값은?<br><code>T1·P : R1 ← R2 + 1</code><br><code>T1·P' : R1 ← R2'</code>",
    "choices": [
      "1010",
      "0110",
      "1011",
      "0101"
    ],
    "answer": 0,
    "okMsg": "정답! T1=1, P=0이므로 T1·P'=1이 되어 R2의 1의 보수(비트 반전) 1010이 저장됩니다.",
    "explanationHtml": "<code>T1 = 1, P = 0</code>이면 <code>T1·P = 0</code>, <code>T1·P' = 1·1 = 1</code>이 되어 두 번째 마이크로연산 <code>R1 ← R2'</code>가 실행됩니다. <code>0101</code>의 1의 보수(각 비트 반전)는 &lt;b&gt;1010&lt;/b&gt;입니다.",
    "id": "CA-158"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[상·심화] EP.08 심화",
    "stemHtml": "4비트 2의 보수 체계에서 <code>R1 = 1000 (-8)</code>, <code>R2 = 0001 (+1)</code>일 때, 감산 마이크로연산 <code>R0 ← R1 + R2' + 1</code>을 수행한 결과와 상태 플래그 &lt;b&gt;(C, V, Z, S)&lt;/b&gt;는?",
    "choices": [
      "R0 = 0111, (C=0, V=1, Z=0, S=0)",
      "R0 = 0111, (C=1, V=1, Z=0, S=0)",
      "R0 = 0111, (C=1, V=0, Z=0, S=0)",
      "R0 = 1001, (C=0, V=0, Z=0, S=1)"
    ],
    "answer": 1,
    "okMsg": "정답! 1000 + 1110 + 1 = (1)0111 → C=1, V=1(-8-1=-9 범위 초과), Z=0, S=0입니다.",
    "explanationHtml": "<code>R2' = 1110</code>이므로 <code>R1 + R2' + 1 = 1000 + 1110 + 0001 = 1 0111₂</code>입니다.<br>• 4비트 결과: &lt;b&gt;R0 = 0111&lt;/b&gt;<br>• 최상위 비트 출력 캐리 발생 → &lt;b&gt;C = 1&lt;/b&gt;<br>• 최상위 비트 입력 캐리(0) ⊕ 출력 캐리(1) = 1 (음수 -8에서 양수 +1을 뺐는데 양수 +7이 됨) → &lt;b&gt;V = 1&lt;/b&gt;<br>• 결과 ≠ 0 → &lt;b&gt;Z = 0&lt;/b&gt;, 최상위 부호 비트 0 → &lt;b&gt;S = 0&lt;/b&gt;",
    "id": "CA-159"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[상·심화] EP.08 심화",
    "stemHtml": "8비트 2의 보수 음수 <code>R1 = 10110100</code>에 대하여 &lt;b&gt;산술 오른쪽 1비트 시프트(ashr)&lt;/b&gt;와 &lt;b&gt;논리 오른쪽 1비트 시프트(shr)&lt;/b&gt;를 각각 수행한 결과를 순서대로 올바르게 짝지은 것은?",
    "choices": [
      "ashr: 01011010,  shr: 11011010",
      "ashr: 11011010,  shr: 11011010",
      "ashr: 01011010,  shr: 01011010",
      "ashr: 11011010,  shr: 01011010"
    ],
    "answer": 3,
    "okMsg": "정답! 산술 오른쪽 시프트(ashr)는 부호 비트 1을 유지(부호 확장), 논리 시프트(shr)는 0을 채웁니다.",
    "explanationHtml": "• &lt;b&gt;산술 오른쪽 시프트(ashr)&lt;/b&gt;: 부호 있는 수의 2로 나누기 기능을 유지하기 위해 최상위 부호 비트(1)를 그대로 복사하여 채우므로 <code>11011010</code>이 됩니다.<br>• &lt;b&gt;논리 오른쪽 시프트(shr)&lt;/b&gt;: 최상위 빈자리에 무조건 0을 입력하므로 <code>01011010</code>이 됩니다.",
    "id": "CA-160"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2019-2 출석대체 #10",
    "stemHtml": "다음 그림은 16비트 제어단어의 각 필드를 나타내고 있다. 여기서 각 필드에 관한 설명으로 &lt;u&gt;올바른&lt;/u&gt; 것은?",
    "choices": [
      "A와 D는 출발 레지스터를 선택하는 필드이다.",
      "B는 도착 레지스터를 선택하는 필드이다.",
      "F는 ALU에서 수행되는 연산의 하나를 선택하는 필드이다.",
      "H는 상태 레지스터의 상태 값을 선택하는 필드이다."
    ],
    "answer": 2,
    "okMsg": "정답! F(4비트)는 ALU 연산 선택 필드입니다. (A·B=출발, D=도착, H=시프터)",
    "explanationHtml": "16비트 제어단어 <code>[A(3)|B(3)|D(3)|F(4)|H(3)]</code>에서:<br>• &lt;b&gt;A, B&lt;/b&gt;: 출발 레지스터 선택<br>• &lt;b&gt;D&lt;/b&gt;: 도착 레지스터 선택<br>• &lt;b&gt;F&lt;/b&gt;: ALU 연산 선택(최대 16종)<br>• &lt;b&gt;H&lt;/b&gt;: 시프터 연산 선택(최대 8종)",
    "diagram": "ca_q_ctrl_word",
    "id": "CA-161"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2015-2 기말 #13",
    "stemHtml": "아래 16비트 제어단어 그림으로부터 알 수 있는 사실로서 &lt;u&gt;부적절한&lt;/u&gt; 것은?",
    "choices": [
      "A가 3비트이므로 외부 입력까지 고려한다면 레지스터 세트에는 최대한 7개의 레지스터가 포함될 수 있다.",
      "D가 3비트이므로 외부 출력까지 고려한다면 레지스터 세트에는 최대한 7개의 레지스터가 포함될 수 있다.",
      "F가 4비트이므로 ALU에서 이루어지는 연산의 종류가 최대한 16개이다.",
      "H가 3비트이므로 최대 8개의 상태 값이 존재한다."
    ],
    "answer": 3,
    "okMsg": "정답! H(3비트)는 상태 값이 아니라 시프터(Shifter) 연산 종류(최대 8개)를 선택합니다.",
    "explanationHtml": "<code>H</code> 필드는 상태 레지스터의 상태 값이 아니라 &lt;b&gt;시프터(Shifter)에서 수행할 시프트 연산 종류&lt;/b&gt;를 선택하는 3비트 필드(최대 2³=8종)입니다. 상태 레지스터는 4비트(C, V, Z, S)로 구성됩니다.",
    "diagram": "ca_q_ctrl_word",
    "id": "CA-162"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2018-2 출석대체 #8",
    "stemHtml": "다음 중 처리장치에 있는 각 구성요소의 &lt;b&gt;선택신호(제어단어)&lt;/b&gt;를 설명하는 것으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?",
    "choices": [
      "처리장치에서 수행되는 마이크로연산을 선택하는 신호이다.",
      "처리장치의 각 구성요소(MUX, 디코더, ALU, 시프터)를 제어한다.",
      "선택신호의 비트 조합으로 특정 마이크로연산을 지정한다.",
      "처리장치를 구동하는 클럭(Clock) 신호이다."
    ],
    "answer": 3,
    "okMsg": "정답! 선택신호(제어단어)는 마이크로연산을 선택하는 제어 비트이며, 클럭 신호가 아닙니다.",
    "explanationHtml": "선택신호(A, B, D, F, H)는 처리장치 내부의 데이터 경로와 연산 종류를 결정하는 &lt;b&gt;제어단어(Control Word)&lt;/b&gt;이며, 동기화 타이밍을 제공하는 &lt;b&gt;클럭(Clock) 신호&lt;/b&gt;와는 별개입니다.",
    "id": "CA-163"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2013-2 기말 #14",
    "stemHtml": "아래 처리장치 블록도 그림에서 &lt;b&gt;㉮&lt;/b&gt;와 &lt;b&gt;㉯&lt;/b&gt;에 해당되는 구성요소는 각각 무엇인가?",
    "choices": [
      "디코더, 상태 레지스터",
      "디코더, ALU",
      "멀티플렉서, 디코더",
      "ALU, 시프터"
    ],
    "answer": 0,
    "okMsg": "정답! ㉮는 디코더(도착 레지스터 선택), ㉯는 상태 레지스터(플래그 보관)입니다.",
    "explanationHtml": "처리장치 블록도의 4개 핵심 요소는 &lt;b&gt;㉮ = 디코더(Decoder)&lt;/b&gt;, &lt;b&gt;㉯ = 상태 레지스터(Flag Register)&lt;/b&gt;, &lt;b&gt;㉰ = ALU&lt;/b&gt;, &lt;b&gt;㉱ = 시프터(Shifter)&lt;/b&gt;입니다.",
    "diagram": "ca_q_proc_block",
    "id": "CA-164"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2018-2 기말 #12",
    "stemHtml": "아래 처리장치 블록도 그림에서 &lt;b&gt;㉯&lt;/b&gt;와 &lt;b&gt;㉱&lt;/b&gt;에 해당되는 것은 각각 무엇인가?",
    "choices": [
      "Flag Register, Shifter",
      "Decoder, ALU",
      "Decoder, Shifter",
      "Flag Register, Multiplexer"
    ],
    "answer": 0,
    "okMsg": "정답! ㉯는 상태 레지스터(Flag Register), ㉱는 시프터(Shifter)입니다.",
    "explanationHtml": "ALU(㉰)의 상태 비트를 저장하는 &lt;b&gt;㉯&lt;/b&gt;가 &lt;b&gt;Flag Register(상태 레지스터)&lt;/b&gt;이고, ALU(㉰)의 출력 결과를 비트 단위로 이동시키는 &lt;b&gt;㉱&lt;/b&gt;가 &lt;b&gt;Shifter(시프터)&lt;/b&gt;입니다.",
    "diagram": "ca_q_proc_block",
    "id": "CA-165"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2019-2 출석대체 #11",
    "stemHtml": "아래 처리장치 블록도 그림에서 &lt;b&gt;㉱&lt;/b&gt;에 대한 설명으로 적절한 것은?",
    "choices": [
      "상태비트를 보관하는 데 필요하다.",
      "도착 레지스터를 결정하는 데 필요하다.",
      "출발 레지스터의 내용을 ALU로 보내는 데 필요하다.",
      "ALU의 결과를 비트 단위로 이동시키기 위해 필요하다."
    ],
    "answer": 3,
    "okMsg": "정답! ㉱는 시프터(Shifter)로, ALU의 출력을 비트 단위로 시프트합니다.",
    "explanationHtml": "그림에서 &lt;b&gt;㉱는 시프터(Shifter)&lt;/b&gt;입니다. H 필드의 선택신호에 따라 ALU(㉰)에서 나온 연산 결과를 그대로 통과시키거나 좌·우로 비트 이동시켜 출력 버스 및 도착 레지스터로 보냅니다.",
    "diagram": "ca_q_proc_block",
    "id": "CA-166"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2014-2 출석대체 #13",
    "stemHtml": "아래 처리장치 블록도 그림에서 ㉯는 ( ㉠ )로서 ( ㉡ )로 이루어져 있다. 괄호 안에 들어갈 내용을 순서대로 바르게 나타낸 것은?",
    "choices": [
      "시프트 레지스터, 4비트",
      "상태 레지스터, 4비트",
      "레지스터, 8비트",
      "시프트 레지스터, 8비트"
    ],
    "answer": 1,
    "okMsg": "정답! ㉯는 상태 레지스터(Flag Register)이며 C, V, Z, S의 4비트로 구성됩니다.",
    "explanationHtml": "㉯는 ALU 연산 후 발생하는 &lt;b&gt;캐리(C), 오버플로우(V), 제로(Z), 부호(S)&lt;/b&gt;의 &lt;b&gt;4비트&lt;/b&gt; 상태 플래그를 저장하는 &lt;b&gt;상태 레지스터&lt;/b&gt;입니다.",
    "diagram": "ca_q_proc_block",
    "id": "CA-167"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2019-2 기말 #15",
    "stemHtml": "아래 처리장치 블록도에서 레지스터 세트에 &lt;b&gt;15개의 레지스터&lt;/b&gt;가 있고, ㉰(ALU)는 &lt;b&gt;21개의 연산&lt;/b&gt;, ㉱(시프터)는 &lt;b&gt;7개의 연산&lt;/b&gt;을 수행한다고 가정했을 때 제어단어는 총 몇 비트가 되겠는가?",
    "choices": [
      "20비트",
      "22비트",
      "23비트",
      "24비트"
    ],
    "answer": 0,
    "okMsg": "정답! A·B·D 각 4비트(15+1=16) + F 5비트(21≤32) + H 3비트(7≤8) = 20비트입니다.",
    "explanationHtml": "&lt;b&gt;핵심 공식&lt;/b&gt;: 외부 입출력 1개를 반드시 더합니다!<br>• A, B, D 필드: <code>15 + 1 = 16 = 2⁴</code> → 각 &lt;b&gt;4비트&lt;/b&gt; (4 × 3 = 12비트)<br>• F 필드(ALU 21개): <code>2⁴ &lt; 21 ≤ 2⁵</code> → &lt;b&gt;5비트&lt;/b&gt;<br>• H 필드(시프터 7개): <code>2² &lt; 7 ≤ 2³</code> → &lt;b&gt;3비트&lt;/b&gt;<br>• 합계 = <code>12 + 5 + 3 = 20비트</code>",
    "diagram": "ca_q_proc_block",
    "id": "CA-168"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2015-2 출석대체 #10",
    "stemHtml": "아래 처리장치 블록도에서 레지스터 세트에 &lt;b&gt;31개의 레지스터&lt;/b&gt;가 있고, ㉰(ALU)는 &lt;b&gt;15개의 연산&lt;/b&gt;, ㉱(시프터)는 &lt;b&gt;10개의 연산&lt;/b&gt;을 수행한다고 가정했을 때 제어단어는 총 몇 비트가 되겠는가?",
    "choices": [
      "20비트",
      "21비트",
      "23비트",
      "25비트"
    ],
    "answer": 2,
    "okMsg": "정답! A·B·D 각 5비트(31+1=32) + F 4비트(15≤16) + H 4비트(10≤16) = 23비트입니다.",
    "explanationHtml": "• A, B, D 필드: <code>31 + 1 = 32 = 2⁵</code> → 각 &lt;b&gt;5비트&lt;/b&gt; (5 × 3 = 15비트)<br>• F 필드(ALU 15개): <code>2³ &lt; 15 ≤ 2⁴</code> → &lt;b&gt;4비트&lt;/b&gt;<br>• H 필드(시프터 10개): <code>2³ &lt; 10 ≤ 2⁴</code> → &lt;b&gt;4비트&lt;/b&gt;<br>• 합계 = <code>15 + 4 + 4 = 23비트</code>",
    "diagram": "ca_q_proc_block",
    "id": "CA-169"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[기출] 2019-2 출석대체 #12",
    "stemHtml": "아래 처리장치 블록도에서 레지스터 세트에 &lt;b&gt;61개의 레지스터&lt;/b&gt;가 있고, ㉰(ALU)는 &lt;b&gt;20개의 연산&lt;/b&gt;, ㉱(시프터)는 &lt;b&gt;10개의 연산&lt;/b&gt;을 수행한다고 가정했을 때 제어단어는 총 몇 비트가 되겠는가?",
    "choices": [
      "24비트",
      "25비트",
      "26비트",
      "27비트"
    ],
    "answer": 3,
    "okMsg": "정답! A·B·D 각 6비트(61+1=62≤64) + F 5비트(20≤32) + H 4비트(10≤16) = 27비트입니다.",
    "explanationHtml": "• A, B, D 필드: <code>61 + 1 = 62 ≤ 2⁶(64)</code> → 각 &lt;b&gt;6비트&lt;/b&gt; (6 × 3 = 18비트)<br>• F 필드(ALU 20개): <code>2⁴ &lt; 20 ≤ 2⁵(32)</code> → &lt;b&gt;5비트&lt;/b&gt;<br>• H 필드(시프터 10개): <code>2³ &lt; 10 ≤ 2⁴(16)</code> → &lt;b&gt;4비트&lt;/b&gt;<br>• 합계 = <code>18 + 5 + 4 = 27비트</code>",
    "diagram": "ca_q_proc_block",
    "id": "CA-170"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "아래 16비트 제어단어 <code>[A(3)|B(3)|D(3)|F(4)|H(3)]</code>를 사용하는 기본 처리장치에서 레지스터 세트에 레지스터가 7개뿐인데도 A, B, D 필드가 각각 3비트(8가지 표현)로 설계된 이유는?",
    "choices": [
      "패리티 비트를 1비트씩 추가하기 위해서이다.",
      "외부 데이터 입력 또는 외부 데이터 출력 경로를 선택하는 코드(1가지)를 포함하기 위해서이다.",
      "ALU의 상태 플래그 1비트를 함께 저장하기 위해서이다.",
      "제어단어의 길이를 2의 거듭제곱으로 맞추기 위해 빈 비트를 넣었기 때문이다."
    ],
    "answer": 1,
    "okMsg": "정답! 레지스터 7개 + 외부 입출력 1가지 = 8가지(2³)를 구분하기 위해 각 3비트가 필요합니다.",
    "explanationHtml": "처리장치는 내부 레지스터(R1~R7)뿐 아니라 &lt;b&gt;외부 입력 데이터&lt;/b&gt;를 MUX로 선택하거나 &lt;b&gt;외부 출력&lt;/b&gt;으로 내보내는 경우(보통 코드 <code>000</code>)를 포함해야 하므로, 레지스터가 R개일 때 항상 <code>R + 1</code>가지를 표현할 비트 수가 필요합니다.",
    "diagram": "ca_q_ctrl_word",
    "id": "CA-171"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "아래 처리장치 블록도에서 &lt;b&gt;㉰&lt;/b&gt;의 명칭과 역할로 가장 적절한 것은?",
    "choices": [
      "디코더(Decoder) — 목적지 레지스터 선택 신호를 해독해 로드 제어신호를 생성한다.",
      "상태 레지스터(Status Register) — 조건부 분기 판단을 위한 C, Z, N, V 플래그를 저장한다.",
      "ALU(산술논리연산장치) — A, B 멀티플렉서 출력으로 산술·논리 연산을 수행한다.",
      "시프터(Shifter) — 연산 완료된 결과 비트를 좌우 방향으로 1비트씩 이동시켜 출력한다."
    ],
    "answer": 2,
    "okMsg": "정답! ㉰는 ALU로, 출발 레지스터(또는 외부 입력) 데이터를 받아 산술·논리 연산을 수행합니다.",
    "explanationHtml": "블록도의 &lt;b&gt;㉰는 ALU(산술논리연산장치)&lt;/b&gt;이며, 제어단어의 <code>F</code> 필드에 따라 A·B 버스로부터 전달된 두 피연산자에 대해 덧셈·뺄셈·AND·OR 등의 산술·논리 마이크로연산을 수행합니다.",
    "diagram": "ca_q_proc_block",
    "id": "CA-172"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "아래 처리장치 블록도에서 제어단어의 &lt;b&gt;A, B 필드&lt;/b&gt;와 &lt;b&gt;D 필드&lt;/b&gt;의 역할을 올바르게 비교한 것은?",
    "choices": [
      "A, B는 도착 레지스터를 선택하고, D는 출발 레지스터를 선택한다.",
      "A, B는 멀티플렉서를 통해 출발 레지스터를 선택하고, D는 디코더(㉮)를 통해 도착 레지스터를 선택한다.",
      "A는 ALU 연산을 선택하고, B와 D는 시프터 연산을 선택한다.",
      "A, B는 외부 출력만 제어하고, D는 상태 레지스터(㉯)를 제어한다."
    ],
    "answer": 1,
    "okMsg": "정답! A·B는 MUX로 출발 레지스터 선택, D는 디코더(㉮)로 도착 레지스터 선택입니다.",
    "explanationHtml": "제어단어에서 &lt;b&gt;A, B 필드&lt;/b&gt;는 두 개의 멀티플렉서(MUX A, MUX B)에 입력되어 ALU로 보낼 &lt;b&gt;출발 레지스터&lt;/b&gt;를 선택하고, &lt;b&gt;D 필드&lt;/b&gt;는 디코더(㉮)에 입력되어 결과를 저장할 &lt;b&gt;도착 레지스터&lt;/b&gt;를 결정합니다.",
    "diagram": "ca_q_proc_block",
    "id": "CA-173"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "16비트 제어단어 <code>[A(3)|B(3)|D(3)|F(4)|H(3)]</code>에서 <code>F</code> 필드와 <code>H</code> 필드가 각각 선택할 수 있는 연산의 최대 개수는?",
    "choices": [
      "ALU 연산 최대 16개, 시프터 연산 최대 8개",
      "ALU 연산 최대 8개, 시프터 연산 최대 16개",
      "ALU 연산 최대 15개, 시프터 연산 최대 7개",
      "ALU 연산 최대 32개, 시프터 연산 최대 16개"
    ],
    "answer": 0,
    "okMsg": "정답! F가 4비트이므로 2⁴=16개, H가 3비트이므로 2³=8개입니다.",
    "explanationHtml": "연산 선택 필드(F, H)는 외부 입출력 예약 코드가 필요 없으므로 비트 수 그대로 2의 거듭제곱만큼 연산을 지정할 수 있습니다. 따라서 &lt;b&gt;F(4비트) = 최대 16개&lt;/b&gt;, &lt;b&gt;H(3비트) = 최대 8개&lt;/b&gt;입니다.",
    "diagram": "ca_q_ctrl_word",
    "id": "CA-174"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[하·이론] EP.09 보강",
    "stemHtml": "처리장치의 레지스터 세트에 &lt;b&gt;30개의 레지스터&lt;/b&gt;가 있다면, 외부 입출력을 고려했을 때 제어단어의 &lt;b&gt;A, B, D 필드&lt;/b&gt;는 각각 몇 비트가 되겠는가?",
    "choices": [
      "4, 4, 4",
      "5, 4, 4",
      "6, 6, 6",
      "5, 5, 5"
    ],
    "answer": 3,
    "okMsg": "정답! 30 + 1 = 31 ≤ 2⁵(32)이므로 A, B, D 모두 5비트씩입니다.",
    "explanationHtml": "레지스터 30개에 외부 입출력 1가지를 더하면 &lt;b&gt;31가지&lt;/b&gt;입니다. <code>2⁴(16) &lt; 31 ≤ 2⁵(32)</code>이므로 A, B, D 필드는 모두 동일하게 &lt;b&gt;5비트씩(5, 5, 5)&lt;/b&gt; 필요합니다.",
    "id": "CA-175"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[중·응용] EP.09 응용",
    "stemHtml": "처리장치의 레지스터 세트에 &lt;b&gt;10개의 레지스터&lt;/b&gt;가 있고, ALU는 &lt;b&gt;20개의 연산&lt;/b&gt;, 시프터는 &lt;b&gt;10개의 연산&lt;/b&gt;을 수행한다고 할 때, 제어단어의 총 비트 수는?",
    "choices": [
      "19비트",
      "21비트",
      "22비트",
      "24비트"
    ],
    "answer": 1,
    "okMsg": "정답! A·B·D 각 4비트(10+1=11≤16) + F 5비트(20≤32) + H 4비트(10≤16) = 21비트입니다.",
    "explanationHtml": "• A, B, D 필드: <code>10 + 1 = 11 ≤ 2⁴(16)</code> → 각 &lt;b&gt;4비트&lt;/b&gt; (4 × 3 = 12비트)<br>• F 필드(ALU 20개): <code>2⁴ &lt; 20 ≤ 2⁵(32)</code> → &lt;b&gt;5비트&lt;/b&gt;<br>• H 필드(시프터 10개): <code>2³ &lt; 10 ≤ 2⁴(16)</code> → &lt;b&gt;4비트&lt;/b&gt;<br>• 총 비트 수 = <code>12 + 5 + 4 = 21비트</code>",
    "id": "CA-176"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[중·응용] EP.09 응용",
    "stemHtml": "처리장치의 레지스터 세트에 &lt;b&gt;30개의 레지스터&lt;/b&gt;가 있고, ALU는 &lt;b&gt;20개의 연산&lt;/b&gt;, 시프터는 &lt;b&gt;15개의 연산&lt;/b&gt;을 수행한다고 할 때, 제어단어의 총 비트 수는?",
    "choices": [
      "22비트",
      "23비트",
      "24비트",
      "27비트"
    ],
    "answer": 2,
    "okMsg": "정답! A·B·D 각 5비트(30+1=31≤32) + F 5비트(20≤32) + H 4비트(15≤16) = 24비트입니다.",
    "explanationHtml": "• A, B, D 필드: <code>30 + 1 = 31 ≤ 2⁵(32)</code> → 각 &lt;b&gt;5비트&lt;/b&gt; (5 × 3 = 15비트)<br>• F 필드(ALU 20개): <code>2⁴ &lt; 20 ≤ 2⁵(32)</code> → &lt;b&gt;5비트&lt;/b&gt;<br>• H 필드(시프터 15개): <code>2³ &lt; 15 ≤ 2⁴(16)</code> → &lt;b&gt;4비트&lt;/b&gt;<br>• 총 비트 수 = <code>15 + 5 + 4 = 24비트</code>",
    "id": "CA-177"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[중·응용] EP.09 응용",
    "stemHtml": "처리장치의 레지스터 세트에 &lt;b&gt;63개의 레지스터&lt;/b&gt;가 있고, ALU는 &lt;b&gt;20개의 연산&lt;/b&gt;, 시프터는 &lt;b&gt;15개의 연산&lt;/b&gt;을 수행한다고 할 때, 제어단어의 총 비트 수는?",
    "choices": [
      "27비트",
      "24비트",
      "26비트",
      "30비트"
    ],
    "answer": 0,
    "okMsg": "정답! A·B·D 각 6비트(63+1=64=2⁶) + F 5비트(20≤32) + H 4비트(15≤16) = 27비트입니다.",
    "explanationHtml": "• A, B, D 필드: <code>63 + 1 = 64 = 2⁶</code> → 각 &lt;b&gt;6비트&lt;/b&gt; (6 × 3 = 18비트)<br>• F 필드(ALU 20개): <code>2⁴ &lt; 20 ≤ 2⁵(32)</code> → &lt;b&gt;5비트&lt;/b&gt;<br>• H 필드(시프터 15개): <code>2³ &lt; 15 ≤ 2⁴(16)</code> → &lt;b&gt;4비트&lt;/b&gt;<br>• 총 비트 수 = <code>18 + 5 + 4 = 27비트</code>",
    "id": "CA-178"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[상·심화] EP.09 심화",
    "stemHtml": "처리장치의 레지스터 세트에 정확히 &lt;b&gt;16개의 레지스터&lt;/b&gt;가 있고(외부 입출력 고려), ALU는 &lt;b&gt;16개의 연산&lt;/b&gt;, 시프터는 &lt;b&gt;8개의 연산&lt;/b&gt;을 수행한다고 할 때, 제어단어의 총 비트 수는?",
    "choices": [
      "19비트",
      "22비트",
      "23비트",
      "24비트"
    ],
    "answer": 1,
    "okMsg": "정답! 함정 주의! 레지스터 16개 + 외부 입출력 1개 = 17가지이므로 A·B·D는 4비트가 아닌 5비트입니다!",
    "explanationHtml": "&lt;b&gt;대표적인 경계값 함정 문제!&lt;/b&gt;<br>• A, B, D 필드: 레지스터가 16개이면 외부 입출력 1개를 더해 <code>16 + 1 = 17가지</code>가 되므로 4비트(16)로 부족하여 각 &lt;b&gt;5비트&lt;/b&gt;(5 × 3 = 15비트)가 필요합니다!<br>• F 필드(ALU 16개): <code>16 = 2⁴</code> → &lt;b&gt;4비트&lt;/b&gt;<br>• H 필드(시프터 8개): <code>8 = 2³</code> → &lt;b&gt;3비트&lt;/b&gt;<br>• 합계 = <code>15 + 4 + 3 = 22비트</code>",
    "id": "CA-179"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[상·심화] EP.09 심화",
    "stemHtml": "어떤 처리장치의 제어단어 총 길이가 &lt;b&gt;26비트&lt;/b&gt;이고, ALU 연산은 &lt;b&gt;30개&lt;/b&gt;, 시프터 연산은 &lt;b&gt;8개&lt;/b&gt;이다. 외부 입출력 경로(1가지)를 고려할 때, 이 처리장치의 레지스터 세트에 포함할 수 있는 &lt;b&gt;최대 레지스터 개수&lt;/b&gt;는?",
    "choices": [
      "31개",
      "64개",
      "63개",
      "32개"
    ],
    "answer": 2,
    "okMsg": "정답! F=5비트, H=3비트이므로 A+B+D=18비트(각 6비트) → 최대 레지스터 = 2⁶ - 1 = 63개입니다.",
    "explanationHtml": "• F 필드(ALU 30개): <code>2⁴ &lt; 30 ≤ 2⁵(32)</code> → &lt;b&gt;5비트&lt;/b&gt;<br>• H 필드(시프터 8개): <code>8 = 2³</code> → &lt;b&gt;3비트&lt;/b&gt;<br>• A + B + D 잔여 비트 = <code>26 - 5 - 3 = 18비트</code> → 각 필드당 <code>18 ÷ 3 = 6비트</code><br>• 6비트로 표현 가능한 <code>2⁶ = 64가지</code> 중 1가지는 외부 입출력이므로 최대 레지스터 개수는 <code>64 - 1 = 63개</code>입니다.",
    "id": "CA-180"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2018-2 기말 #17",
    "stemHtml": "아래 마이크로프로그램 제어기 그림에서 &lt;b&gt;MUX 1&lt;/b&gt;에 대한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?",
    "choices": [
      "내부 주소(분기주소)와 외부 주소 중의 하나를 선택하는 장치이다.",
      "MUX 1의 선택신호로는 1비트(17번 비트)가 필요하다.",
      "선택신호로서 (0)₂은 내부주소를, (1)₂은 외부주소를 선택한다.",
      "MUX 1의 출력은 디코더와 연결된다."
    ],
    "answer": 3,
    "okMsg": "정답! MUX 1의 출력은 디코더가 아니라 제어주소 레지스터(CAR, ㉮)와 연결됩니다.",
    "explanationHtml": "MUX 1은 제어기억장치(ROM)의 17번 비트(1비트)를 선택신호로 받아 <code>(0)₂</code>이면 내부 분기주소, <code>(1)₂</code>이면 외부주소를 선택하여 &lt;b&gt;제어주소 레지스터(CAR, ㉮)&lt;/b&gt;로 전달합니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-181"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2018-2 출석대체 #14",
    "stemHtml": "아래 마이크로프로그램 제어기 그림에서 &lt;b&gt;MUX 2의 선택신호(18~20번 비트)&lt;/b&gt;에 대한 설명으로 올바른 것은?",
    "choices": [
      "선택된 상태비트의 값에 따라 제어주소 레지스터(CAR)의 적재/증가를 구동한다.",
      "0과 1의 조합으로 내부주소와 외부주소를 선택한다.",
      "처리장치의 ALU 마이크로연산 종류를 결정한다.",
      "처리장치의 출발 및 도착 레지스터의 종류를 선택한다."
    ],
    "answer": 0,
    "okMsg": "정답! MUX 2는 3비트 선택신호로 상태비트를 골라 CAR의 Load(분기)/Increment(순차 증가)를 제어합니다.",
    "explanationHtml": "MUX 2는 3비트 선택신호로 8가지 조건(<code>0, 1, C, C', Z, Z', S, V</code>) 중 하나를 선택해 CAR로 출력합니다. 출력이 1이면 CAR에 MUX 1의 주소를 적재(분기)하고, 0이면 CAR을 1 증가시킵니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-182"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2015-2 기말 #19",
    "stemHtml": "아래 마이크로프로그램 제어기 그림에서 &lt;b&gt;㉮&lt;/b&gt;와 &lt;b&gt;㉰&lt;/b&gt;에 들어갈 내용으로 적절한 것은?",
    "choices": [
      "처리장치, 제어장치",
      "디코더, 처리장치",
      "제어주소 레지스터, 처리장치",
      "디코더, MUX 3"
    ],
    "answer": 2,
    "okMsg": "정답! ㉮는 제어주소 레지스터(CAR), ㉰는 처리장치(Processor Unit)입니다.",
    "explanationHtml": "마이크로프로그램 제어기 블록도에서:<br>• &lt;b&gt;㉮&lt;/b&gt; = 제어주소 레지스터(CAR)<br>• &lt;b&gt;㉯&lt;/b&gt; = 제어기억장치(ROM)<br>• &lt;b&gt;㉰&lt;/b&gt; = 처리장치<br>• &lt;b&gt;㉱&lt;/b&gt; = 제어단어(16비트)<br>• &lt;b&gt;㉲&lt;/b&gt; = 상태비트",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-183"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2016-2 기말 #19",
    "stemHtml": "아래 마이크로프로그램 제어기 그림에서 &lt;b&gt;㉱&lt;/b&gt;와 &lt;b&gt;㉲&lt;/b&gt;에 들어갈 내용으로 가장 적절한 것은?",
    "choices": [
      "입력신호, 출력신호",
      "제어 단어, 마이크로 연산",
      "제어 단어, 상태 비트",
      "입력 신호, 연산 결과"
    ],
    "answer": 2,
    "okMsg": "정답! ㉱는 제어기억장치→처리장치로 가는 제어단어(16비트), ㉲는 처리장치→MUX 2로 가는 상태비트입니다.",
    "explanationHtml": "제어기억장치(㉯)의 1~16번 비트가 &lt;b&gt;제어단어(㉱)&lt;/b&gt;로서 처리장치(㉰)에 입력되고, 처리장치 연산 결과인 &lt;b&gt;상태비트(㉲)&lt;/b&gt;가 MUX 2로 피드백됩니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-184"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2019-2 기말 #18",
    "stemHtml": "아래 128×27 마이크로프로그램 제어기 그림에서 &lt;b&gt;㉰&lt;/b&gt;에 관련된 내용으로 적절한 것은?",
    "choices": [
      "처리장치로서 입력 16비트는 제어단어이다.",
      "인코더로서 입력 16비트를 상태비트로 인코딩한다.",
      "시프터로서 입력 16비트는 시프트 연산의 종류를 결정한다.",
      "산술논리연산장치로서 입력 16비트는 산술논리연산의 종류를 결정한다."
    ],
    "answer": 0,
    "okMsg": "정답! ㉰는 처리장치이며, ROM의 1~16번 비트인 16비트 제어단어를 입력받습니다.",
    "explanationHtml": "마이크로프로그램 제어기에서 &lt;b&gt;㉰는 처리장치&lt;/b&gt;이며, 제어기억장치(ROM)에서 출력되는 16비트 &lt;b&gt;제어단어&lt;/b&gt;를 입력받아 해당 클럭의 마이크로연산을 실행합니다.",
    "diagram": "ca_q_micro_ctrl_128",
    "id": "CA-185"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2018-2 출석대체 #13",
    "stemHtml": "아래 6비트 주소를 사용하는 마이크로프로그램 제어기 그림에서 &lt;b&gt;㉯(제어기억장치 ROM)&lt;/b&gt;에 들어갈 크기로 올바른 것은?",
    "choices": [
      "64 × 26",
      "128 × 26",
      "64 × 27",
      "256 × 26"
    ],
    "answer": 0,
    "okMsg": "정답! 주소 6비트 → 워드 수 2⁶=64, 비트 수 16+1+3+6=26 → 64 × 26입니다.",
    "explanationHtml": "&lt;b&gt;ROM 크기 공식&lt;/b&gt;: 주소가 <code>k</code>비트일 때 <code>2^k × (16 + 1 + 3 + k)</code>입니다.<br>여기서는 주소가 6비트이므로 <code>2⁶ × (20 + 6) = 64 × 26</code>이 됩니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-186"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2014-2 기말 #19",
    "stemHtml": "아래 7비트 주소를 사용하는 마이크로프로그램 제어기 그림에서 &lt;b&gt;㉯(제어기억장치 ROM)&lt;/b&gt;에 들어갈 크기로 올바른 것은?",
    "choices": [
      "64 × 26",
      "128 × 27",
      "256 × 27",
      "256 × 28"
    ],
    "answer": 1,
    "okMsg": "정답! 주소 7비트 → 워드 수 2⁷=128, 비트 수 16+1+3+7=27 → 128 × 27입니다.",
    "explanationHtml": "주소가 &lt;b&gt;7비트&lt;/b&gt;이므로 ROM 워드 수는 <code>2⁷ = 128</code>개, 워드당 비트 수는 <code>16(제어단어) + 1(MUX1) + 3(MUX2) + 7(분기주소) = 27비트</code>가 되어 &lt;b&gt;128 × 27&lt;/b&gt;입니다.",
    "diagram": "ca_q_micro_ctrl_128",
    "id": "CA-187"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2018-2 기말 #18",
    "stemHtml": "아래 64×26 마이크로프로그램 제어기 그림에서 만일 MUX 1에서 ㉮(CAR)로 입력되는 데이터가 &lt;b&gt;7비트&lt;/b&gt;로 변경되고 다른 조건은 변동이 없다면, &lt;b&gt;㉯(ROM)&lt;/b&gt;는 어떻게 바뀌는가?",
    "choices": [
      "64 × 26",
      "128 × 27",
      "256 × 28",
      "512 × 28"
    ],
    "answer": 1,
    "okMsg": "정답! 주소 7비트 → 2⁷ × (16+1+3+7) = 128 × 27로 바뀝니다.",
    "explanationHtml": "CAR 입력 주소가 7비트가 되면 ROM의 워드 수는 <code>2⁷ = 128</code>개가 되고, 분기주소 필드도 7비트가 되어 워드당 비트 수는 <code>20 + 7 = 27비트</code> → &lt;b&gt;128 × 27&lt;/b&gt;이 됩니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-188"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2015-2 기말 #18",
    "stemHtml": "아래 64×26 마이크로프로그램 제어기 그림에서 만일 MUX 1에서 ㉮(CAR)로 입력되는 데이터가 &lt;b&gt;8비트&lt;/b&gt;로 변경되고 다른 조건은 변동이 없다면, &lt;b&gt;㉯(ROM)&lt;/b&gt;는 어떻게 바뀌는가?",
    "choices": [
      "64 × 26",
      "128 × 27",
      "256 × 28",
      "512 × 28"
    ],
    "answer": 2,
    "okMsg": "정답! 주소 8비트 → 2⁸ × (16+1+3+8) = 256 × 28입니다.",
    "explanationHtml": "주소가 &lt;b&gt;8비트&lt;/b&gt;이면 워드 수는 <code>2⁸ = 256</code>개, 워드당 비트 수는 <code>16 + 1 + 3 + 8 = 28비트</code>가 되어 &lt;b&gt;256 × 28&lt;/b&gt;로 변경됩니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-189"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2019-2 기말 #19",
    "stemHtml": "아래 128×27 마이크로프로그램 제어기 그림에서 만일 MUX 1에서 ㉮(CAR)로 입력되는 데이터가 &lt;b&gt;6비트&lt;/b&gt;로 줄어들고 다른 조건은 변동이 없다면, &lt;b&gt;㉯(ROM)&lt;/b&gt;는 어떻게 바뀌는가?",
    "choices": [
      "64 × 26",
      "128 × 27",
      "256 × 27",
      "256 × 28"
    ],
    "answer": 0,
    "okMsg": "정답! 주소 6비트 → 2⁶ × (16+1+3+6) = 64 × 26입니다.",
    "explanationHtml": "CAR 주소가 6비트로 줄어들면 워드 수는 <code>2⁶ = 64</code>, 워드당 비트 수는 <code>16 + 1 + 3 + 6 = 26</code>이 되어 &lt;b&gt;64 × 26&lt;/b&gt;이 됩니다.",
    "diagram": "ca_q_micro_ctrl_128",
    "id": "CA-190"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "아래 64×26 마이크로프로그램 제어기에서 26비트 마이크로명령어의 비트별 필드 구성을 순서대로 올바르게 나열한 것은?",
    "choices": [
      "1~16: 분기주소 / 17: MUX1 / 18~20: MUX2 / 21~26: 제어단어",
      "1~16: 제어단어 / 17: MUX1 선택 / 18~20: MUX2 상태선택 / 21~26: 분기주소",
      "1~16: 제어단어 / 17~19: MUX1 선택 / 20: MUX2 선택 / 21~26: 분기주소",
      "1~16: 상태비트 / 17: 클럭 / 18~20: 제어단어 / 21~26: 외부주소"
    ],
    "answer": 1,
    "okMsg": "정답! [1~16 제어단어 | 17 MUX1 | 18~20 MUX2 | 21~26 분기주소] 총 26비트입니다.",
    "explanationHtml": "64×26 ROM의 한 워드(26비트)는 &lt;b&gt;1~16번(제어단어 16비트)&lt;/b&gt;, &lt;b&gt;17번(MUX1 선택 1비트)&lt;/b&gt;, &lt;b&gt;18~20번(MUX2 상태선택 3비트)&lt;/b&gt;, &lt;b&gt;21~26번(분기주소 6비트)&lt;/b&gt;으로 구성됩니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-191"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "마이크로프로그램 제어기에서 &lt;b&gt;제어주소 레지스터(CAR, ㉮)&lt;/b&gt;의 동작 방식에 대한 설명으로 올바른 것은?",
    "choices": [
      "MUX 2의 출력이 1이면 다음 마이크로명령어 순차 실행을 위해 CAR ← CAR + 1이 수행된다.",
      "MUX 2의 출력 상태나 조건 플래그 값과 무관하게 매 클럭 펄스마다 CAR 값이 1씩 순차 증가한다.",
      "CAR에는 산술논리연산장치(ALU)가 처리장치 내부에서 직접 연산할 피연산자 데이터가 저장된다.",
      "MUX 2 출력이 1이면 MUX 1 주소로 분기하고, 0이면 CAR ← CAR + 1을 수행한다."
    ],
    "answer": 3,
    "okMsg": "정답! MUX 2 출력=1이면 Load(분기), 출력=0이면 Increment(CAR ← CAR + 1)입니다.",
    "explanationHtml": "CAR(제어주소 레지스터)는 다음 실행할 마이크로명령어의 주소를 보관합니다. &lt;b&gt;MUX 2 출력이 1(조건 참)&lt;/b&gt;이면 MUX 1이 선택한 주소로 &lt;b&gt;분기(Load)&lt;/b&gt;하고, &lt;b&gt;0(조건 거짓)&lt;/b&gt;이면 &lt;b&gt;CAR ← CAR + 1(순차 증가)&lt;/b&gt;을 수행합니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-192"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "마이크로프로그램 제어기에서 ROM의 &lt;b&gt;17번 비트(MUX 1 선택신호)&lt;/b&gt;가 <code>(1)₂</code>로 설정되었을 때의 동작으로 올바른 것은?",
    "choices": [
      "제어기억장치 내부의 분기주소(21~26번 비트)를 선택한다.",
      "처리장치의 ALU 연산을 강제로 중단한다.",
      "외부로부터 입력되는 외부주소(예: 명령어 연산코드 매핑 주소)를 선택한다.",
      "상태 레지스터의 모든 플래그를 0으로 초기화한다."
    ],
    "answer": 2,
    "okMsg": "정답! 17번 비트가 0이면 내부 분기주소, 1이면 외부주소를 선택합니다.",
    "explanationHtml": "MUX 1의 선택신호인 17번 비트는 &lt;b&gt;0이면 내부주소(ROM 분기주소)&lt;/b&gt;, &lt;b&gt;1이면 외부주소&lt;/b&gt;(명령어 레지스터의 연산코드로부터 매핑된 시작 주소 등)를 선택하여 CAR로 보냅니다.",
    "id": "CA-193"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "MUX 2의 8개 입력 <code>(0, 1, C, C', Z, Z', S, V)</code> 중, 상태 플래그의 값과 관계없이 &lt;b&gt;무조건 순차 실행(CAR ← CAR + 1)&lt;/b&gt;을 하려면 MUX 2가 어떤 입력을 선택해야 하는가?",
    "choices": [
      "상수 1 입력",
      "Z (Zero) 입력",
      "C' (Carry 보수) 입력",
      "상수 0 입력"
    ],
    "answer": 3,
    "okMsg": "정답! 무조건 CAR ← CAR + 1을 하려면 MUX 2 출력이 항상 0이 되도록 상수 0을 선택합니다.",
    "explanationHtml": "MUX 2 출력이 &lt;b&gt;0&lt;/b&gt;일 때 CAR이 1 증가(순차 실행)하고 &lt;b&gt;1&lt;/b&gt;일 때 분기(Load)하므로, &lt;b&gt;무조건 순차 실행은 상수 0&lt;/b&gt;, &lt;b&gt;무조건 분기는 상수 1&lt;/b&gt;을 선택합니다.",
    "id": "CA-194"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.10 보강",
    "stemHtml": "마이크로프로그램 제어기의 제어기억장치(Control Memory, ㉯)로 주로 &lt;b&gt;ROM(Read-Only Memory)&lt;/b&gt;을 사용하는 가장 주된 이유는?",
    "choices": [
      "ROM은 주기억장치(RAM)보다 용량이 훨씬 크기 때문이다.",
      "마이크로프로그램은 전원이 꺼져도 유지되어야 하며 실행 중 내용이 거의 변경되지 않기 때문이다.",
      "ROM은 쓰기 속도가 레지스터보다 빠르기 때문이다.",
      "ROM을 써야만 하드와이어드 제어방식을 구현할 수 있기 때문이다."
    ],
    "answer": 1,
    "okMsg": "정답! 마이크로프로그램은 비휘발성이어야 하고 실행 중 변경이 거의 없어 ROM에 저장합니다.",
    "explanationHtml": "제어기억장치에는 CPU의 명령어 집합을 해석·실행하는 마이크로프로그램(펌웨어)이 영구적으로 저장되므로, 비휘발성이고 읽기 속도가 빠른 &lt;b&gt;ROM&lt;/b&gt;이 주로 사용됩니다.",
    "id": "CA-195"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[중·응용] EP.10 응용",
    "stemHtml": "표준 마이크로프로그램 제어기(제어단어 16비트, MUX 1 선택 1비트, MUX 2 선택 3비트)에서 MUX 1로부터 CAR(㉮)로 입력되는 주소가 &lt;b&gt;9비트&lt;/b&gt;일 때, 제어기억장치(ROM)의 크기는?",
    "choices": [
      "256 × 28",
      "256 × 29",
      "512 × 28",
      "512 × 29"
    ],
    "answer": 3,
    "okMsg": "정답! 주소 9비트 → 워드 수 2⁹=512, 워드당 비트 수 16+1+3+9=29 → 512 × 29입니다.",
    "explanationHtml": "• 워드 수 = <code>2⁹ = 512</code>워드<br>• 워드당 비트 수 = <code>16(제어단어) + 1(MUX1) + 3(MUX2) + 9(분기주소) = 29비트</code><br>• 따라서 ROM 크기는 &lt;b&gt;512 × 29&lt;/b&gt;입니다.",
    "id": "CA-196"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[중·응용] EP.10 응용",
    "stemHtml": "아래 128×27 마이크로프로그램 제어기에서 &lt;b&gt;무조건 분기하여 내부 주소 85번지&lt;/b&gt;로 이동하려 한다. 이때 17번 비트, MUX 2 선택 입력, 21~27번 비트의 설정으로 올바른 것은?",
    "choices": [
      "17번=(1)₂, MUX2=상수 1 선택, 21~27번=1010101₂",
      "17번=(0)₂, MUX2=상수 0 선택, 21~27번=1010101₂",
      "17번=(0)₂, MUX2=상수 1 선택, 21~27번=1010101₂",
      "17번=(0)₂, MUX2=상수 1 선택, 21~27번=1010011₂"
    ],
    "answer": 2,
    "okMsg": "정답! 내부주소이므로 17번=0, 무조건 분기이므로 MUX2=상수 1, 85₁₀ = 64+16+4+1 = 1010101₂입니다.",
    "explanationHtml": "• 내부 분기주소 선택 → &lt;b&gt;17번 비트 = (0)₂&lt;/b&gt;<br>• 무조건 분기(CAR Load) → &lt;b&gt;MUX 2는 상수 1 선택&lt;/b&gt;<br>• 10진수 85의 7비트 이진수: <code>64 + 16 + 4 + 1 = 1010101₂</code>",
    "diagram": "ca_q_micro_ctrl_128",
    "id": "CA-197"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[중·응용] EP.10 응용",
    "stemHtml": "64 × 26 크기의 제어기억장치(ROM)가 저장할 수 있는 &lt;b&gt;총 비트(bit) 용량&lt;/b&gt;은 얼마인가?",
    "choices": [
      "1,536비트",
      "1,664비트",
      "1,728비트",
      "3,456비트"
    ],
    "answer": 1,
    "okMsg": "정답! 64 × 26 = 1,664비트입니다.",
    "explanationHtml": "제어기억장치의 총 비트 용량은 <code>워드 수 × 워드당 비트 수</code>입니다. 따라서 <code>64 × 26 = 1,664비트</code>(208바이트)입니다.",
    "id": "CA-198"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[상·심화] EP.10 심화",
    "stemHtml": "처리장치를 확장하여 레지스터 &lt;b&gt;15개&lt;/b&gt;(외부 입출력 포함), ALU 연산 &lt;b&gt;20개&lt;/b&gt;, 시프터 연산 &lt;b&gt;8개&lt;/b&gt;를 지원하도록 제어단어를 재설계하였다. 이 처리장치를 &lt;b&gt;256워드&lt;/b&gt; 제어기억장치(MUX 1 선택 1비트, MUX 2 선택 3비트)와 연결할 때 필요한 ROM의 크기는?",
    "choices": [
      "256 × 32",
      "256 × 28",
      "256 × 31",
      "512 × 32"
    ],
    "answer": 0,
    "okMsg": "정답! 제어단어 20비트(12+5+3) + MUX1(1) + MUX2(3) + 주소(8) = 32비트 → 256 × 32입니다.",
    "explanationHtml": "&lt;b&gt;1단계 (제어단어 비트 수)&lt;/b&gt;:<br>• A, B, D: <code>15 + 1 = 16 = 2⁴</code> → 각 4비트 (12비트)<br>• F(ALU 20개): 5비트, H(시프터 8개): 3비트<br>• 제어단어 = <code>12 + 5 + 3 = 20비트</code><br>&lt;b&gt;2단계 (ROM 크기)&lt;/b&gt;:<br>• 256워드 = <code>2⁸</code> → 주소 &lt;b&gt;8비트&lt;/b&gt;<br>• 워드당 비트 수 = <code>20 + 1 + 3 + 8 = 32비트</code> → &lt;b&gt;256 × 32&lt;/b&gt;",
    "id": "CA-199"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[상·심화] EP.10 심화",
    "stemHtml": "마이크로프로그램 제어기에서 상태 조건을 확장하여 MUX 2가 총 &lt;b&gt;16가지 상태 조건&lt;/b&gt; 중 하나를 선택하도록 설계하였다. 제어단어는 &lt;b&gt;16비트&lt;/b&gt;, MUX 1 선택신호는 &lt;b&gt;1비트&lt;/b&gt;, 제어기억장치는 &lt;b&gt;512워드&lt;/b&gt;일 때 ROM의 크기는?",
    "choices": [
      "512 × 28",
      "512 × 29",
      "512 × 31",
      "512 × 30"
    ],
    "answer": 3,
    "okMsg": "정답! MUX2 선택신호 log₂(16)=4비트, 주소 log₂(512)=9비트 → 16+1+4+9 = 30비트 → 512 × 30입니다.",
    "explanationHtml": "• 제어단어 = &lt;b&gt;16비트&lt;/b&gt;<br>• MUX 1 선택 = &lt;b&gt;1비트&lt;/b&gt;<br>• MUX 2 선택(16가지 조건) = <code>log₂(16) = 4비트</code><br>• 분기주소(512워드 = 2⁹) = &lt;b&gt;9비트&lt;/b&gt;<br>• 워드당 비트 수 = <code>16 + 1 + 4 + 9 = 30비트</code> → &lt;b&gt;512 × 30&lt;/b&gt;",
    "id": "CA-200"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2019-2 출석대체 #9",
    "stemHtml": "다음 중 &lt;b&gt;마이크로프로그램에 의한 제어 방식&lt;/b&gt;에 대한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?",
    "choices": [
      "다양한 주소지정방식을 갖기 용이하다.",
      "명령어 집합을 변경하거나 추가하기 쉽다.",
      "비교적 복잡한 명령어 집합 컴퓨터(CISC)에 적합하다.",
      "하드웨어(하드와이어드)에 의한 방식에 비해 컴퓨터의 처리속도가 향상된다."
    ],
    "answer": 3,
    "okMsg": "정답! 마이크로프로그램 제어는 ROM 접근 지연 때문에 하드와이어드 방식보다 속도가 느립니다.",
    "explanationHtml": "마이크로프로그램 제어는 제어기억장치(ROM)에서 마이크로명령어를 읽어 해석하는 과정이 필요하므로, 논리 게이트로 직접 구현한 &lt;b&gt;하드와이어드 방식보다 처리속도가 느립니다&lt;/b&gt;.",
    "id": "CA-201"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2013-2 출석대체 #9",
    "stemHtml": "&lt;b&gt;하드웨어(하드와이어드)에 의한 제어방식&lt;/b&gt;이 마이크로프로그램에 의한 제어방식보다 &lt;u&gt;좋은 점(장점)&lt;/u&gt;은?",
    "choices": [
      "구조화된 제어구조를 제공한다.",
      "명령어 집합을 쉽게 변경할 수 있다.",
      "컴퓨터의 처리 속도를 빠르게 할 수 있다.",
      "비교적 복잡한 명령어 집합을 가진 시스템에 적합하다."
    ],
    "answer": 2,
    "okMsg": "정답! 하드와이어드 제어의 가장 큰 장점은 빠른 처리 속도입니다.",
    "explanationHtml": "하드와이어드(고정배선) 제어는 조합논리회로로 제어신호를 즉시 생성하므로 &lt;b&gt;처리 속도가 매우 빠르다&lt;/b&gt;는 장점이 있습니다. 나머지 보기들은 모두 마이크로프로그램 제어의 장점입니다.",
    "id": "CA-202"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2014-2 기말 #12",
    "stemHtml": "다음 중 &lt;b&gt;마이크로프로그램(펌웨어)&lt;/b&gt;에 관한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?",
    "choices": [
      "마이크로명령어를 이용해서 작성된 프로그램을 말한다.",
      "펌웨어(Firmware)라고도 한다.",
      "일반 소프트웨어 프로그램을 작성하는 것보다 용이하다.",
      "하드웨어와 소프트웨어의 중간 성격임을 의미한다."
    ],
    "answer": 2,
    "okMsg": "정답! 마이크로프로그램은 하드웨어 내부 구조를 정밀하게 제어해야 하므로 일반 소프트웨어보다 작성이 훨씬 어렵습니다.",
    "explanationHtml": "마이크로프로그램(펌웨어)은 레지스터, 버스, ALU, 시프터 등의 하드웨어 세부 타이밍을 비트 단위로 직접 제어해야 하므로, 고급 언어로 작성하는 &lt;b&gt;일반 소프트웨어보다 작성과 디버깅이 훨씬 어렵습니다&lt;/b&gt;.",
    "id": "CA-203"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2012-2 기말 #21",
    "stemHtml": "아래 64×26 마이크로프로그램 제어기에서 다음 연산을 수행하려 할 때, 제어기억장치의 &lt;b&gt;26개 비트&lt;/b&gt;에 대한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?<br><code>R5 ← R6 + R3,  if(C=0) then (CAR ← 62) else (CAR ← CAR + 1)</code>",
    "choices": [
      "1번~16번 비트는 조건문 if(C=0)를 수행한다.",
      "17번 비트는 (0)₂이어야 한다.",
      "18~20번 비트는 캐리(C)의 상태에 따라 결정된다.",
      "21~26번 비트는 분기 주소 62번지를 나타낸다."
    ],
    "answer": 0,
    "okMsg": "정답! 1~16번 비트는 조건문이 아니라 마이크로연산 R5 ← R6 + R3을 수행하는 제어단어입니다.",
    "explanationHtml": "• &lt;b&gt;1~16번 비트&lt;/b&gt;: 제어단어 → <code>R5 ← R6 + R3</code> 수행<br>• &lt;b&gt;17번 비트&lt;/b&gt;: 내부 분기주소 62번지 선택 → <code>(0)₂</code><br>• &lt;b&gt;18~20번 비트&lt;/b&gt;: MUX 2가 <code>C'</code>(C=0일 때 1)을 선택 → 조건문 <code>if(C=0)</code> 수행<br>• &lt;b&gt;21~26번 비트&lt;/b&gt;: 6비트 이진수 <code>111110₂</code> = 62번지",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-204"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2013-2 기말 #21",
    "stemHtml": "아래 128×27 마이크로프로그램 제어기에서 다음 연산을 수행하려 할 때, 제어기억장치의 &lt;b&gt;27개 비트&lt;/b&gt;에 대한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?<br><code>R5 ← R6 + R3,  if(C=0) then (CAR ← 62) else (CAR ← CAR + 1)</code>",
    "choices": [
      "1번~16번 비트는 마이크로연산 R5 ← R6 + R3를 수행한다.",
      "17번 비트는 (0)₂이어야 한다.",
      "18~20번 비트는 캐리(C)의 상태에 따라 결정된다.",
      "21~27번 비트는 조건문 if(C=0)를 수행한다."
    ],
    "answer": 3,
    "okMsg": "정답! 21~27번 비트는 조건문이 아니라 분기 목적지 주소 62번지(0111110₂)를 나타냅니다.",
    "explanationHtml": "조건문 <code>if(C=0)</code>을 판별하는 것은 &lt;b&gt;18~20번 비트(MUX 2 선택신호)&lt;/b&gt;이고, &lt;b&gt;21~27번 비트&lt;/b&gt;는 분기할 내부 주소 &lt;b&gt;62번지&lt;/b&gt;를 나타내는 분기주소 필드입니다.",
    "diagram": "ca_q_micro_ctrl_128",
    "id": "CA-205"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2014-2 기말 #21",
    "stemHtml": "아래 128×27 마이크로프로그램 제어기에서 다음 연산을 수행하려 할 때, 제어기억장치의 &lt;b&gt;27개 비트&lt;/b&gt;에 대한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?<br><code>R4 ← 0,  if(S=1) then (CAR ← 37) else (CAR ← CAR + 1)</code>",
    "choices": [
      "1번~16번 비트는 마이크로연산 R4 ← 0을 수행한다.",
      "17번 비트는 (1)₂이어야 한다.",
      "18~20번 비트는 조건문 if(S=1)을 수행한다.",
      "21~27번 비트는 주소 37번지를 나타낸다."
    ],
    "answer": 1,
    "okMsg": "정답! 37번지는 ROM 내부 분기주소이므로 17번 비트는 (1)₂가 아니라 (0)₂이어야 합니다.",
    "explanationHtml": "<code>CAR ← 37</code>은 마이크로명령어 내부의 분기주소 필드(21~27번 비트)를 사용하는 내부 분기이므로, MUX 1 선택신호인 &lt;b&gt;17번 비트는 반드시 (0)₂&lt;/b&gt;이어야 합니다.",
    "diagram": "ca_q_micro_ctrl_128",
    "id": "CA-206"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2016-2 기말 #20",
    "stemHtml": "아래 128×27 마이크로프로그램 제어기에서 다음 연산을 수행하려 할 때, 제어기억장치의 &lt;b&gt;27개 비트&lt;/b&gt;에 대한 설명으로 &lt;u&gt;올바른&lt;/u&gt; 것은?<br><code>R5 ← R6 + R3,  if(C=0) then (CAR ← 62) else (CAR ← CAR + 1)</code>",
    "choices": [
      "1~16번 비트는 조건문 if(C=0)를 수행한다.",
      "17번 비트는 (1)₂이어야 한다.",
      "18~20번 비트는 마이크로연산 R5 ← R6 + R3를 수행한다.",
      "21~27번 비트는 분기 주소 62번지를 나타낸다."
    ],
    "answer": 3,
    "okMsg": "정답! 21~27번 비트가 분기주소 62번지입니다. (1~16: 연산, 17: 0, 18~20: 조건 if(C=0))",
    "explanationHtml": "1~16번 비트는 <code>R5 ← R6 + R3</code>, 17번 비트는 <code>(0)₂</code>, 18~20번 비트는 <code>if(C=0)</code> 조건 선택, 그리고 &lt;b&gt;21~27번 비트는 분기주소 62번지&lt;/b&gt;를 나타냅니다.",
    "diagram": "ca_q_micro_ctrl_128",
    "id": "CA-207"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2015-2 출석대체 #15",
    "stemHtml": "256×28 마이크로프로그램 제어기에서 다음 연산을 수행하려 할 때, 제어기억장치의 &lt;b&gt;28개 비트&lt;/b&gt;에 대한 설명으로 &lt;u&gt;올바른&lt;/u&gt; 것은?<br><code>R5 ← R6 + R3,  if(C=0) then (CAR ← 62) else (CAR ← CAR + 1)</code>",
    "choices": [
      "1~16번 비트는 이 연산에 아무 영향을 미치지 않는다.",
      "17번 비트는 (1)₂이어야 한다.",
      "18~20번 비트는 캐리(C)의 상태 조건을 선택하는 데 사용된다.",
      "21~28번 비트는 CAR ← CAR + 1을 수행하도록 해준다."
    ],
    "answer": 2,
    "okMsg": "정답! 18~20번 비트는 MUX 2 선택신호로서 캐리 상태 조건(C')을 선택합니다.",
    "explanationHtml": "256×28 제어기에서도 1~16번은 <code>R5 ← R6 + R3</code> 제어단어, 17번은 <code>(0)₂</code>(내부주소), &lt;b&gt;18~20번은 캐리 상태 조건(C') 선택&lt;/b&gt;, 21~28번은 8비트 분기주소 62번지(<code>00111110₂</code>)를 담습니다.",
    "id": "CA-208"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2013-2 기말 #26",
    "stemHtml": "다음 중 하드와이어드 제어를 주로 채택하는 &lt;b&gt;단축명령어 세트 컴퓨터(RISC)&lt;/b&gt;의 특징으로 적절한 것은?",
    "choices": [
      "주소지정방식의 수가 매우 다양하게 사용된다.",
      "명령어의 형식은 여러 가지 가변 길이를 갖는다.",
      "마이크로프로그램에 의한 제어가 주로 이루어진다.",
      "고도의 파이프라인(Pipeline) 구조를 가진다."
    ],
    "answer": 3,
    "okMsg": "정답! RISC는 고정 길이·단순 명령어와 하드와이어드 제어를 바탕으로 고도의 파이프라이닝에 유리합니다.",
    "explanationHtml": "• &lt;b&gt;RISC&lt;/b&gt;: 단순·고정 길이 명령어, 적은 주소지정방식, &lt;b&gt;하드와이어드 제어&lt;/b&gt;, &lt;b&gt;고도의 파이프라인&lt;/b&gt;<br>• &lt;b&gt;CISC&lt;/b&gt;: 복잡·가변 길이 명령어, 다양한 주소지정방식, &lt;b&gt;마이크로프로그램 제어&lt;/b&gt;",
    "id": "CA-209"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[기출] 2018-2 기말 #21",
    "stemHtml": "아래 64×26 마이크로프로그램 제어기에서 <code>R4 ← 0, if(S=1) then (CAR ← 37) else (CAR ← CAR + 1)</code>을 수행할 때, &lt;b&gt;21~26번 비트&lt;/b&gt;에 저장되는 6비트 이진 주소와 &lt;b&gt;17번 비트&lt;/b&gt;의 값은?",
    "choices": [
      "21~26번: 100101₂,  17번: (0)₂",
      "21~26번: 100101₂,  17번: (1)₂",
      "21~26번: 100011₂,  17번: (0)₂",
      "21~26번: 101001₂,  17번: (0)₂"
    ],
    "answer": 0,
    "okMsg": "정답! 37₁₀ = 32+4+1 = 100101₂이고, 내부 분기주소이므로 17번 비트는 (0)₂입니다.",
    "explanationHtml": "10진수 37을 6비트 2진수로 변환하면 <code>32 + 4 + 1 = 100101₂</code>이며, 내부 분기주소로 점프하므로 MUX 1 선택신호인 &lt;b&gt;17번 비트는 (0)₂&lt;/b&gt;입니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-210"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "&lt;b&gt;수평형(Horizontal) 마이크로명령어&lt;/b&gt; 형식의 특징으로 올바른 것은?",
    "choices": [
      "각 제어신호에 비트가 직접 대응되어 디코딩이 거의 불필요하고 병렬성이 높다.",
      "제어 필드를 강하게 인코딩하므로 마이크로명령어의 길이가 매우 짧다.",
      "복잡한 외부 디코더가 반드시 필요해 실행 속도가 수직형보다 느리다.",
      "한 클럭에 단 하나의 제어신호만 활성화할 수 있다."
    ],
    "answer": 0,
    "okMsg": "정답! 수평형은 비인코딩(직접 대응) 방식으로 길이는 길지만 디코딩 지연이 없고 병렬성이 높습니다.",
    "explanationHtml": "&lt;b&gt;수평형 마이크로명령어&lt;/b&gt;는 각 비트(또는 최소 그룹)가 개별 제어선에 직접 연결되어 &lt;b&gt;디코더가 불필요하고, 병렬 처리 능력이 높으며, 실행 속도가 빠릅니다&lt;/b&gt;. 대신 명령어 길이가 길어 ROM 용량이 커집니다.",
    "id": "CA-211"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "&lt;b&gt;수직형(Vertical) 마이크로명령어&lt;/b&gt; 형식의 특징으로 올바른 것은?",
    "choices": [
      "별도의 디코딩 회로 없이 각 비트가 제어장치 내부의 제어선을 직접 1:1로 구동한다.",
      "제어신호를 인코딩해 명령어 길이와 ROM 용량을 줄이지만 디코더가 필요하다.",
      "수평형 마이크로명령어보다 한 클럭 사이클에 더 많은 마이크로연산을 병렬로 수행한다.",
      "제어 기억장치의 워드 길이가 길어지고 비인코딩 필드가 많아질수록 수직형에 가까워진다."
    ],
    "answer": 1,
    "okMsg": "정답! 수직형은 인코딩으로 명령어 길이와 ROM 크기를 줄이는 대신 디코더 지연이 생기고 병렬성이 낮아집니다.",
    "explanationHtml": "&lt;b&gt;수직형 마이크로명령어&lt;/b&gt;는 상호 배타적인 제어신호들을 짧은 코드로 &lt;b&gt;인코딩&lt;/b&gt;하여 저장하므로 &lt;b&gt;명령어 길이가 짧고 ROM 용량을 절약&lt;/b&gt;할 수 있지만, 디코더가 필요하고 병렬성이 낮습니다.",
    "id": "CA-212"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "&lt;b&gt;하드와이어드(고정배선, Hardwired) 제어방식&lt;/b&gt;의 특징을 설명한 것으로 &lt;u&gt;틀린&lt;/u&gt; 것은?",
    "choices": [
      "논리 게이트와 플립플롭 등 조합·순차 논리회로로 직접 구현한다.",
      "새로운 기계어 명령어를 추가하거나 수정할 때 ROM 내용만 바꾸면 된다.",
      "명령어 집합이 단순하고 고속 실행이 필요한 RISC 프로세서에 적합하다.",
      "명령어가 복잡해질수록 회로 설계와 디버깅이 기하급수적으로 어려워진다."
    ],
    "answer": 1,
    "okMsg": "정답! ROM 내용만 수정해 명령어를 변경하는 것은 마이크로프로그램 제어방식의 특징입니다.",
    "explanationHtml": "하드와이어드 제어는 제어 논리가 물리적 배선(회로)으로 고정되어 있어 명령어를 추가·변경하려면 &lt;b&gt;하드웨어 회로를 다시 설계·배선&lt;/b&gt;해야 합니다.",
    "id": "CA-213"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "&lt;b&gt;마이크로프로그램 제어방식&lt;/b&gt;과 &lt;b&gt;하드와이어드 제어방식&lt;/b&gt;을 비교한 설명으로 올바른 것은?",
    "choices": [
      "하드와이어드 방식이 마이크로프로그램 방식보다 설계의 체계성과 유연성이 높다.",
      "마이크로프로그램 방식은 제어기억장치(ROM)가 필요 없어 하드웨어 비용이 항상 더 낮다.",
      "마이크로프로그램 방식은 복잡한 명령어(CISC) 구현과 유지보수에 유리하고, 하드와이어드 방식은 고속 처리에 유리하다.",
      "두 방식 모두 실행 속도는 동일하며 전력 소모만 다르다."
    ],
    "answer": 2,
    "okMsg": "정답! 마이크로프로그램=복잡한 CISC·유연성·체계적 설계, 하드와이어드=고속 처리·RISC입니다.",
    "explanationHtml": "핵심 대비: &lt;b&gt;마이크로프로그램 제어&lt;/b&gt;는 ROM을 사용해 설계가 체계적이고 명령어 변경·확장(CISC)에 유리하며, &lt;b&gt;하드와이어드 제어&lt;/b&gt;는 논리회로 직접 구현으로 실행 속도(RISC)에 유리합니다.",
    "id": "CA-214"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[하·이론] EP.11 보강",
    "stemHtml": "마이크로프로그램이 저장된 ROM과 같이 &lt;b&gt;하드웨어와 소프트웨어의 중간적 성격&lt;/b&gt;을 지니며, 기계어 명령어의 실행 절차를 저수준 마이크로명령어로 정의해 둔 것을 무엇이라 하는가?",
    "choices": [
      "펌웨어(Firmware)",
      "미들웨어(Middleware)",
      "컴파일러(Compiler)",
      "링커(Linker)"
    ],
    "answer": 0,
    "okMsg": "정답! ROM에 저장된 마이크로프로그램을 펌웨어(Firmware)라고 부릅니다.",
    "explanationHtml": "&lt;b&gt;펌웨어(Firmware)&lt;/b&gt;는 하드웨어(ROM)에 영구적으로 기록된 소프트웨어 성격의 마이크로프로그램을 뜻하며, 하드웨어와 소프트웨어의 중간 계층 역할을 합니다.",
    "id": "CA-215"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[중·응용] EP.11 응용",
    "stemHtml": "서로 배타적인 &lt;b&gt;32개의 제어신호&lt;/b&gt;(한 번에 하나만 활성화)를 마이크로명령어로 표현할 때, &lt;b&gt;완전 수평형(비인코딩)&lt;/b&gt;과 &lt;b&gt;완전 수직형(인코딩)&lt;/b&gt;에 각각 필요한 비트 수와 수직형에 필요한 디코더 규격은?",
    "choices": [
      "수평형 5비트, 수직형 32비트, 디코더 불필요",
      "수평형 32비트, 수직형 5비트, 5×32 디코더 필요",
      "수평형 32비트, 수직형 6비트, 6×32 디코더 필요",
      "수평형 16비트, 수직형 5비트, 5×16 디코더 필요"
    ],
    "answer": 1,
    "okMsg": "정답! 수평형은 신호당 1비트(32비트), 수직형은 log₂(32)=5비트와 5×32 디코더가 필요합니다.",
    "explanationHtml": "• &lt;b&gt;완전 수평형&lt;/b&gt;: 32개 제어선에 1비트씩 직접 할당 → &lt;b&gt;32비트&lt;/b&gt; (디코더 불필요)<br>• &lt;b&gt;완전 수직형&lt;/b&gt;: 32가지를 2진 인코딩 → <code>log₂(32) = 5비트</code>, 5비트 코드를 32개 제어선으로 풀어낼 &lt;b&gt;5×32 디코더&lt;/b&gt;가 필요합니다.",
    "id": "CA-216"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[중·응용] EP.11 응용",
    "stemHtml": "현재 <code>CAR = 12</code>번지에서 마이크로명령어 <code>R2 ← R2 - 1, if(Z=0) then (CAR ← 10) else (CAR ← CAR + 1)</code>을 실행하려 한다. 실행 직전 <code>R2 = 1</code>이었다면, 이 명령어 실행 직후의 &lt;b&gt;Z 플래그 값&lt;/b&gt;과 다음 클럭의 &lt;b&gt;CAR 값&lt;/b&gt;은?",
    "choices": [
      "Z = 0, CAR = 10",
      "Z = 1, CAR = 10",
      "Z = 0, CAR = 13",
      "Z = 1, CAR = 13"
    ],
    "answer": 3,
    "okMsg": "정답! R2가 1→0이 되어 Z=1이므로 조건(Z=0)이 거짓 → else 분기인 CAR = 12 + 1 = 13이 됩니다.",
    "explanationHtml": "1. <code>R2 ← 1 - 1 = 0</code>이 되어 연산 결과가 0이므로 &lt;b&gt;Z = 1&lt;/b&gt;로 세트됩니다.<br>2. 분기 조건 <code>if(Z=0)</code>이 거짓(False)이므로 <code>else</code> 절이 선택되어 &lt;b&gt;CAR ← 12 + 1 = 13&lt;/b&gt;이 됩니다.",
    "id": "CA-217"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[중·응용] EP.11 응용",
    "stemHtml": "아래 64×26 마이크로프로그램 제어기에서 명령어 인출이 끝난 뒤 &lt;b&gt;외부주소(연산코드 매핑 주소)로 무조건 분기&lt;/b&gt;하여 실행 루틴으로 진입하려 한다. 이때 &lt;b&gt;17번 비트&lt;/b&gt;와 &lt;b&gt;MUX 2의 선택 대상&lt;/b&gt;으로 올바른 것은?",
    "choices": [
      "17번 비트 = (0)₂, MUX 2 = 상수 1 선택",
      "17번 비트 = (1)₂, MUX 2 = 상수 1 선택",
      "17번 비트 = (1)₂, MUX 2 = 상수 0 선택",
      "17번 비트 = (0)₂, MUX 2 = 상수 0 선택"
    ],
    "answer": 1,
    "okMsg": "정답! 외부주소 선택은 17번=(1)₂, 무조건 분기(CAR Load)는 MUX 2에서 상수 1을 선택합니다.",
    "explanationHtml": "• 외부주소를 MUX 1 출력으로 통과시키려면 &lt;b&gt;17번 비트 = (1)₂&lt;/b&gt;<br>• 상태 플래그와 무관하게 CAR에 무조건 적재(분기)하려면 &lt;b&gt;MUX 2가 상수 1&lt;/b&gt;을 선택해야 합니다.",
    "diagram": "ca_q_micro_ctrl_64",
    "id": "CA-218"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[상·심화] EP.11 심화",
    "stemHtml": "초기값이 <code>R1 = 3, R2 = 0</code>인 상태에서 다음과 같은 마이크로프로그램을 <code>CAR = 20</code>부터 실행하였다. 제어 흐름이 <code>CAR = 22</code>에 도달했을 때 &lt;b&gt;R2의 최종 값&lt;/b&gt;과 &lt;b&gt;주소 20번지가 실행된 총 횟수&lt;/b&gt;는?<br><code>20: R2 ← R2 + R1,  CAR ← CAR + 1</code><br><code>21: R1 ← R1 - 1,  if(Z=0) then (CAR ← 20) else (CAR ← CAR + 1)</code>",
    "choices": [
      "R2 = 5, 실행 횟수 2회",
      "R2 = 6, 실행 횟수 2회",
      "R2 = 6, 실행 횟수 3회",
      "R2 = 9, 실행 횟수 3회"
    ],
    "answer": 2,
    "okMsg": "정답! 1회차(R2=3,R1=2,Z=0)→2회차(R2=5,R1=1,Z=0)→3회차(R2=6,R1=0,Z=1→CAR=22)이므로 R2=6, 총 3회입니다.",
    "explanationHtml": "단계별 추적:<br>• &lt;b&gt;1회차&lt;/b&gt;: 20번(<code>R2=0+3=3</code>) → 21번(<code>R1=2, Z=0</code> → CAR←20)<br>• &lt;b&gt;2회차&lt;/b&gt;: 20번(<code>R2=3+2=5</code>) → 21번(<code>R1=1, Z=0</code> → CAR←20)<br>• &lt;b&gt;3회차&lt;/b&gt;: 20번(<code>R2=5+1=6</code>) → 21번(<code>R1=0, Z=1</code> → 조건 거짓 → CAR←22)<br>따라서 &lt;b&gt;R2 = 6&lt;/b&gt;, 주소 20번지 실행 횟수는 &lt;b&gt;3회&lt;/b&gt;입니다.",
    "id": "CA-219"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[상·심화] EP.11 심화",
    "stemHtml": "서로 배타적인 3개의 제어 그룹 A, B, C가 각각 &lt;b&gt;15개, 7개, 30개&lt;/b&gt;의 제어신호를 가지며, 각 그룹은 '연산 없음(NOP)' 상태 1가지를 추가로 표현해야 한다. 완전 수평형(신호당 1비트) 대신 그룹별 수직형 인코딩을 적용할 때 &lt;b&gt;절감되는 비트 수&lt;/b&gt;는?",
    "choices": [
      "40비트",
      "42비트",
      "39비트",
      "12비트"
    ],
    "answer": 0,
    "okMsg": "정답! 수평형 52비트(15+7+30) - 수직형 12비트(4+3+5) = 40비트 절감됩니다.",
    "explanationHtml": "• &lt;b&gt;완전 수평형&lt;/b&gt;: <code>15 + 7 + 30 = 52비트</code> (모두 0이면 자연히 NOP)<br>• &lt;b&gt;그룹별 수직형(NOP 1개씩 포함)&lt;/b&gt;:<br>  - 그룹 A: <code>15 + 1 = 16 = 2⁴</code> → &lt;b&gt;4비트&lt;/b&gt;<br>  - 그룹 B: <code>7 + 1 = 8 = 2³</code> → &lt;b&gt;3비트&lt;/b&gt;<br>  - 그룹 C: <code>30 + 1 = 31 ≤ 2⁵(32)</code> → &lt;b&gt;5비트&lt;/b&gt;<br>  - 합계 = <code>4 + 3 + 5 = 12비트</code><br>• &lt;b&gt;절감 비트 수&lt;/b&gt; = <code>52 - 12 = 40비트</code>",
    "id": "CA-220"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2017-하계 #32",
    "stemHtml": "다음 중 <strong>중앙처리장치(CPU)</strong>의 구성요소인 것은?",
    "choices": [
      "레지스터(Register)",
      "캐시메모리(Cache Memory)",
      "주기억장치(Main Memory)",
      "보조기억장치(Auxiliary Memory)"
    ],
    "answer": 0,
    "okMsg": "정확합니다! CPU는 제어장치, 연산장치(ALU), 레지스터(및 내부 버스)로 구성됩니다.",
    "explanationHtml": "중앙처리장치(CPU)의 핵심 구성요소는 <strong>연산장치(ALU)</strong>, <strong>제어장치(CU)</strong>, 그리고 고속 임시 저장장치인 <strong>레지스터(Register)</strong>입니다. 주기억장치, 캐시메모리, 보조기억장치는 기억장치 계층에 속하는 장치입니다.",
    "id": "CA-221"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2012-2 대체 #8",
    "stemHtml": "다음 중 <strong>기억장치의 주소</strong>를 갖고 있지 않는 레지스터는?",
    "choices": [
      "MAR (Memory Address Register)",
      "PC (Program Counter)",
      "IR (Instruction Register)",
      "SP (Stack Pointer)"
    ],
    "answer": 2,
    "okMsg": "맞습니다! IR은 주소가 아니라 현재 실행할 '명령어 자체'를 저장합니다.",
    "explanationHtml": "<strong>PC</strong>(다음 명령어 주소), <strong>SP</strong>(스택 최상위 주소), <strong>MAR</strong>(접근할 기억장치 주소)은 모두 기억장치의 주소를 저장하며 비트 수가 기억장치 용량에 의해 결정됩니다. 반면 <strong>IR(명령어 레지스터)</strong>은 인출된 <strong>명령어 코드 자체</strong>를 보관합니다.",
    "id": "CA-222"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2016-2 기말 #21",
    "stemHtml": "다음의 CPU에 있는 특수 레지스터 중에서 <strong>데이터(연산 결과)를 기억하는 레지스터</strong>는?",
    "choices": [
      "SP (Stack Pointer)",
      "PC (Program Counter)",
      "IR (Instruction Register)",
      "AC (Accumulator)"
    ],
    "answer": 3,
    "okMsg": "정답입니다! 누산기(AC)는 연산에 쓰이는 데이터와 연산 결과를 임시 저장합니다.",
    "explanationHtml": "<strong>누산기(AC, Accumulator)</strong>는 ALU의 연산 대상 데이터와 연산 결과를 일시적으로 저장하는 데이터 레지스터입니다. PC와 SP는 주소 레지스터, IR은 명령어 레지스터입니다.",
    "id": "CA-223"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2012-2 기말 #16",
    "stemHtml": "다음 중 중앙처리장치에서 명령어의 <strong>연산 코드(OP code)</strong>가 보관되는 데 사용되는 레지스터는?",
    "choices": [
      "PC",
      "IR",
      "SP",
      "AC"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 명령어 전체(연산 코드 + 주소부)는 명령어 레지스터(IR)에 보관됩니다.",
    "explanationHtml": "주기억장치에서 인출된 명령어는 MBR을 거쳐 <strong>명령어 레지스터(IR)</strong>로 전송되며, 제어장치는 IR에 담긴 <strong>연산 코드(OP code)</strong>를 해독(decode)하여 실행에 필요한 제어신호를 발생시킵니다.",
    "id": "CA-224"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2017-하계 #30",
    "stemHtml": "다음 중 <strong>프로그램 카운터(PC)</strong>에 대한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?",
    "choices": [
      "비트 수는 기억장치의 용량에 따라 결정된다.",
      "비트 수는 명령어의 연산 코드 비트 수와 같다.",
      "다음에 수행될 명령어가 들어 있는 주소를 갖고 있다.",
      "현재 명령어를 인출한 후에는 자동적으로 다음 명령어 주소로 증가한다."
    ],
    "answer": 1,
    "okMsg": "핵심 포인트! PC의 비트 수는 연산 코드가 아니라 '기억장치 용량(주소 공간)'에 의해 결정됩니다.",
    "explanationHtml": "프로그램 카운터(PC)는 기억장치의 번지(주소)를 저장하는 레지스터이므로, 기억장치 용량이 2ⁿ 워드이면 PC의 비트 수는 <strong>n비트</strong>가 됩니다. 명령어의 연산 코드(OP code) 비트 수와는 무관합니다.",
    "id": "CA-225"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2015-2 기말 #22",
    "stemHtml": "다음 중 <strong>스택 포인터(SP, Stack Pointer)</strong>에 대한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?",
    "choices": [
      "비트 수는 기억장치의 용량에 따라 결정된다.",
      "PC(Program Counter)와 동일한 비트 수를 갖는다.",
      "다음에 수행될 명령어가 들어 있는 주소를 갖고 있다.",
      "스택 공간의 최상위(Top) 주소를 갖고 있다."
    ],
    "answer": 2,
    "okMsg": "맞습니다! 다음에 수행될 명령어 주소를 갖는 것은 SP가 아니라 PC입니다.",
    "explanationHtml": "스택 포인터(SP)는 주기억장치 내 스택 영역의 최상위 주소(TOS 주소)를 가리키는 주소 레지스터이므로 PC와 동일하게 기억장치 용량에 따른 비트 수를 갖습니다. 다음에 실행할 명령어의 주소를 보관하는 것은 <strong>PC</strong>입니다.",
    "id": "CA-226"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2019-2 기말 #26",
    "stemHtml": "다음 중 CPU에 있는 레지스터에 대한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?",
    "choices": [
      "레지스터는 데이터의 임시 저장장소로서 컴퓨터의 기억장치 중에서 액세스 속도가 가장 빠르다.",
      "명령어 레지스터(IR)는 현재 수행되는 명령어를 갖고 있다.",
      "스택 포인터(SP)는 특수 레지스터로서 스택에 있는 데이터를 직접 저장하고 있다.",
      "프로그램 카운터(PC)는 다음에 수행될 명령어가 들어 있는 주소를 갖고 있다."
    ],
    "answer": 2,
    "okMsg": "정확합니다! SP는 스택의 '데이터'가 아니라 스택 최상위의 '주소'를 저장합니다.",
    "explanationHtml": "스택 포인터(SP)는 스택 영역의 데이터 자체가 아니라 <strong>스택 최상위(Top)의 기억장치 주소</strong>를 가리키는 포인터 레지스터입니다. 나머지 보기는 모두 옳은 설명입니다.",
    "id": "CA-227"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2013-2 기말 #25",
    "stemHtml": "다음 중 CPU의 <strong>명령어 수행 사이클(Instruction Cycle)</strong> 4단계에 해당되지 &lt;u&gt;않는&lt;/u&gt; 것은?",
    "choices": [
      "실행 사이클(Execute Cycle)",
      "인출 사이클(Fetch Cycle)",
      "저장 사이클(Store Cycle)",
      "간접 사이클(Indirect Cycle)"
    ],
    "answer": 2,
    "okMsg": "맞습니다! 명령어 사이클 4단계는 인출·간접·실행·인터럽트 사이클입니다.",
    "explanationHtml": "명령어 사이클은 <strong>인출(Fetch) → 간접(Indirect) → 실행(Execute) → 인터럽트(Interrupt)</strong>의 4개 부사이클(subcycle)로 구성됩니다. '저장 사이클'이라는 별도 단계는 없으며, 데이터 저장(STORE)은 실행 사이클 내에서 처리됩니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-228"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2015-2 기말 #24",
    "stemHtml": "다음과 같은 일련의 마이크로연산은 명령어 사이클 중 어느 사이클을 나타내는가?&lt;div class=\"code-box\"&gt;T<sub>0</sub> : MAR ← PC<br>T<sub>1</sub> : MBR ← M[MAR], PC ← PC + 1<br>T<sub>2</sub> : IR ← MBR&lt;/div&gt;",
    "choices": [
      "인출 사이클(Fetch Cycle)",
      "간접 사이클(Indirect Cycle)",
      "인터럽트 사이클(Interrupt Cycle)",
      "실행 사이클(Execute Cycle)"
    ],
    "answer": 0,
    "okMsg": "완벽합니다! PC의 주소로 메모리에서 명령어를 읽어 IR에 적재하고 PC를 증가시키는 인출 사이클입니다.",
    "explanationHtml": "<strong>인출 사이클</strong>은 <code>MAR ← PC</code>로 명령어 주소를 보내고, <code>MBR ← M[MAR]</code>로 명령어를 읽어오는 동시에 <code>PC ← PC + 1</code>로 다음 주소를 준비한 뒤, <code>IR ← MBR</code>로 명령어를 적재하는 과정입니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-229"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2012-2 기말 #22",
    "stemHtml": "다음과 같은 일련의 마이크로연산은 어느 명령어의 실행 사이클을 수행하는 것인가?&lt;div class=\"code-box\"&gt;T<sub>0</sub> : MAR ← IR(adrs)<br>T<sub>1</sub> : MBR ← AC<br>T<sub>2</sub> : M[MAR] ← MBR&lt;/div&gt;",
    "choices": [
      "ADD 명령어",
      "STORE 명령어",
      "LOAD 명령어",
      "AND 명령어"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 누산기(AC)의 값을 MBR을 거쳐 주기억장치 M[MAR]에 기록하는 STORE 명령어입니다.",
    "explanationHtml": "<code>IR(adrs)</code>를 MAR에 보내고, 누산기 <code>AC</code>의 내용을 <code>MBR</code>로 옮긴 뒤 <code>M[MAR] ← MBR</code>로 메모리에 저장하므로 <strong>STORE</strong> 명령어의 실행 사이클입니다.",
    "id": "CA-230"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "다음과 같은 일련의 마이크로연산은 어느 명령어의 실행 사이클에 해당하는가?&lt;div class=\"code-box\"&gt;T<sub>0</sub> : MAR ← IR(adrs)<br>T<sub>1</sub> : MBR ← M[MAR]<br>T<sub>2</sub> : AC ← MBR&lt;/div&gt;",
    "choices": [
      "JUMP 명령어",
      "LOAD 명령어",
      "STORE 명령어",
      "ADD 명령어"
    ],
    "answer": 1,
    "okMsg": "정답입니다! 메모리 M[MAR]에서 데이터를 읽어 MBR을 거쳐 누산기(AC)에 적재하는 LOAD 명령어입니다.",
    "explanationHtml": "메모리의 지정 번지 <code>IR(adrs)</code>에서 데이터를 읽어 <code>MBR</code>에 담고 이를 그대로 <code>AC</code>에 적재(<code>AC ← MBR</code>)하는 연산은 <strong>LOAD</strong> 명령어입니다. (참고: 2016-2 기말 #22 빈출 유형)",
    "id": "CA-231"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "누산기(AC)의 값과 주기억장치의 지정 번지 데이터를 더해 결과를 다시 AC에 저장하는 <strong>ADD 명령어</strong>의 실행 사이클 마이크로연산으로 옳은 것은?",
    "choices": [
      "T0: MAR ← IR(adrs) / T1: MBR ← M[MAR] / T2: AC ← AC + MBR",
      "T0: MAR ← PC / T1: MBR ← M[MAR] / T2: IR ← MBR",
      "T0: MAR ← IR(adrs) / T1: MBR ← M[MAR] / T2: IR(adrs) ← MBR",
      "T0: MAR ← IR(adrs) / T1: MBR ← AC / T2: M[MAR] ← MBR"
    ],
    "answer": 0,
    "okMsg": "정확합니다! M[MAR]에서 피연산자를 MBR로 가져온 뒤 AC ← AC + MBR을 수행합니다.",
    "explanationHtml": "<strong>ADD</strong> 명령어 실행 사이클은 피연산자 주소를 MAR로 보내(<code>MAR ← IR(adrs)</code>) 데이터를 읽고(<code>MBR ← M[MAR]</code>), 마지막으로 <code>AC ← AC + MBR</code>을 수행합니다. 나머지 보기는 각각 인출(<code>MAR←PC</code>), STORE(<code>M[MAR]←MBR</code>), 간접(<code>IR(adrs)←MBR</code>) 사이클입니다.",
    "id": "CA-232"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "간접 주소지정방식에서 실제 피연산자가 저장된 <strong>유효주소(Effective Address)</strong>를 기억장치로부터 한 번 더 읽어오는 <strong>간접 사이클(Indirect Cycle)</strong>의 마이크로연산은?",
    "choices": [
      "T0: MBR ← PC / T1: MAR ← SP / T2: M[MAR] ← MBR",
      "T0: MAR ← PC / T1: MBR ← M[MAR], PC ← PC + 1 / T2: IR ← MBR",
      "T0: MAR ← IR(adrs) / T1: MBR ← M[MAR] / T2: AC ← AC ∧ MBR",
      "T0: MAR ← IR(adrs) / T1: MBR ← M[MAR] / T2: IR(adrs) ← MBR"
    ],
    "answer": 3,
    "okMsg": "맞습니다! 메모리에서 읽어온 유효주소를 다시 IR의 주소 필드 IR(adrs)에 덮어씁니다.",
    "explanationHtml": "간접 사이클은 명령어 주소부 <code>IR(adrs)</code>가 가리키는 메모리 위치에 실제 유효주소가 들어 있으므로, <code>MAR ← IR(adrs)</code> → <code>MBR ← M[MAR]</code> → <code>IR(adrs) ← MBR</code> 순으로 유효주소를 인출해 IR 주소부를 갱신합니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-233"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "인터럽트 요청이 수락되었을 때 수행되는 <strong>인터럽트 사이클(Interrupt Cycle)</strong>의 핵심 동작으로 옳은 것은?",
    "choices": [
      "명령어 레지스터(IR)의 현재 명령어를 삭제하고 누산기(AC)와 상태 플래그를 0으로 초기화한다.",
      "메모리 주소 레지스터(MAR)에 현재 명령어의 연산 코드를 저장하고 제어장치 클럭을 정지한다.",
      "복귀할 현재 PC를 스택에 저장하고, PC에 인터럽트 서비스 루틴 시작 주소를 적재한다.",
      "프로그램 카운터(PC) 값을 1 감소시켜 방금 실행을 마친 이전 명령어를 메모리에서 다시 인출한다."
    ],
    "answer": 2,
    "okMsg": "정확합니다! 인터럽트 처리 후 원래 프로그램으로 돌아오기 위해 PC를 저장하고 ISR 주소로 분기합니다.",
    "explanationHtml": "인터럽트 사이클의 대표 마이크로연산은 <code>T0: MBR ← PC</code>, <code>T1: MAR ← SP, PC ← ISR 시작주소</code>, <code>T2: M[MAR] ← MBR</code>입니다. 현재 PC(복귀 주소)를 안전하게 보존한 뒤 인터럽트 서비스 루틴(ISR)을 실행합니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-234"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.12 보강",
    "stemHtml": "CPU와 주기억장치 사이의 인터페이스를 담당하는 <strong>MAR</strong>과 <strong>MBR</strong>의 역할 연결로 옳은 것은?",
    "choices": [
      "MAR: 스택 최상위 데이터 저장 / MBR: 입출력 장치 번호 저장",
      "MAR: 연산 결과 저장 / MBR: 다음 명령어 주소 저장",
      "MAR: 명령어 해독 / MBR: 상태 플래그 저장",
      "MAR: 접근할 기억장치 주소 저장 / MBR: 기억장치와 주고받는 데이터·명령어 임시 저장"
    ],
    "answer": 3,
    "okMsg": "정확합니다! MAR은 주소 버스, MBR은 데이터 버스와 직접 연결됩니다.",
    "explanationHtml": "<strong>MAR(Memory Address Register)</strong>은 읽기/쓰기할 주기억장치의 주소를 주소 버스로 내보내며, <strong>MBR(Memory Buffer Register)</strong>은 주기억장치로부터 읽거나 쓸 데이터·명령어를 데이터 버스를 통해 임시 보관합니다.",
    "id": "CA-235"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[중·응용] EP.12 응용",
    "stemHtml": "주기억장치의 용량이 <strong>64K × 16비트</strong>(워드 주소지정, 1K = 2<sup>10</sup>)인 컴퓨터에서 <strong>PC, MAR, MBR</strong>의 비트 수를 순서대로 바르게 나타낸 것은?",
    "choices": [
      "16비트, 14비트, 16비트",
      "16비트, 16비트, 8비트",
      "14비트, 14비트, 16비트",
      "16비트, 16비트, 16비트"
    ],
    "answer": 3,
    "okMsg": "정확한 계산입니다! 64K = 2¹⁶이므로 주소 레지스터(PC, MAR)는 16비트, 워드 크기인 MBR도 16비트입니다.",
    "explanationHtml": "기억장치 워드 수가 <code>64K = 2⁶ × 2¹⁰ = 2¹⁶</code>이므로 주소를 지정하는 <strong>PC</strong>와 <strong>MAR</strong>은 각각 <strong>16비트</strong>가 필요합니다. 또한 한 워드의 크기가 16비트이므로 데이터를 주고받는 <strong>MBR</strong>도 <strong>16비트</strong>입니다.",
    "id": "CA-236"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[중·응용] EP.12 응용",
    "stemHtml": "주기억장치의 용량이 <strong>1M × 32비트</strong>(워드 주소지정, 1M = 2<sup>20</sup>)이고, 모든 명령어의 길이가 <strong>1워드(32비트)</strong>인 컴퓨터에서 <strong>PC</strong>와 <strong>IR</strong>의 비트 수는 각각 얼마인가?",
    "choices": [
      "PC = 20비트, IR = 32비트",
      "PC = 20비트, IR = 20비트",
      "PC = 32비트, IR = 20비트",
      "PC = 32비트, IR = 32비트"
    ],
    "answer": 0,
    "okMsg": "정확합니다! PC는 주소 개수(2²⁰ → 20비트), IR은 명령어 길이(32비트)로 결정됩니다.",
    "explanationHtml": "기억장치 용량이 <code>1M = 2²⁰</code> 워드이므로 명령어 주소를 저장하는 <strong>PC는 20비트</strong>입니다. 반면 <strong>IR</strong>은 1개의 명령어 전체를 저장하므로 명령어 길이와 같은 <strong>32비트</strong>가 됩니다.",
    "id": "CA-237"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[중·응용] EP.12 응용",
    "stemHtml": "현재 누산기 <code>AC = 10110010<sub>(2)</sub></code>이고, 주기억장치 X번지의 내용 <code>M[X] = 11001101<sub>(2)</sub></code>일 때, <strong><code>AND X</code></strong> 명령어의 실행 사이클(<code>AC ← AC ∧ MBR</code>) 완료 후 AC에 저장되는 값은?",
    "choices": [
      "10000000(2)",
      "11111111(2)",
      "10110000(2)",
      "01111111(2)"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 비트별 AND 연산 결과 최상위 비트만 둘 다 1이므로 10000000₂가 됩니다.",
    "explanationHtml": "<code>AND X</code>는 <code>MAR ← X</code>, <code>MBR ← M[X]</code> 후 비트별 논리곱(AND) <code>AC ← AC ∧ MBR</code>을 수행합니다.<br><code>10110010 ∧ 11001101 = 10000000<sub>(2)</sub></code> (두 비트가 모두 1인 최상위 비트만 1).",
    "id": "CA-238"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[상·심화] EP.12 심화",
    "stemHtml": "주기억장치 100번지에 간접 주소지정 명령어 <code>ADD @200</code>이 저장되어 있고, <code>M[200] = 350</code>, <code>M[350] = 45</code>, 초기 <code>PC = 100</code>, <code>AC = 120</code>이다. 이 명령어의 <strong>인출 → 간접 → 실행 사이클</strong>이 모두 끝난 직후 <code>(PC, MAR, MBR, AC)</code>의 값으로 옳은 것은?",
    "choices": [
      "(101, 350, 165, 165)",
      "(100, 350, 45, 165)",
      "(101, 200, 350, 470)",
      "(101, 350, 45, 165)"
    ],
    "answer": 3,
    "okMsg": "완벽한 추적입니다! 인출(PC=101) → 간접(유효주소 350 획득) → 실행(M[350]=45 가산 → AC=165)!",
    "explanationHtml": "1) <strong>인출 사이클</strong>: <code>MAR←100</code>, <code>MBR←ADD @200</code>, <code>PC←101</code>, <code>IR←ADD @200</code><br>2) <strong>간접 사이클</strong>: <code>MAR←200</code>, <code>MBR←M[200]=350</code>, <code>IR(adrs)←350</code><br>3) <strong>실행 사이클</strong>: <code>MAR←350</code>, <code>MBR←M[350]=45</code>, <code>AC←120+45=165</code>.<br>따라서 최종 상태는 <strong>(101, 350, 45, 165)</strong>입니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-239"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[상·심화] EP.12 심화",
    "stemHtml": "바이트 주소지정(byte-addressable) 방식을 사용하는 32비트 CPU에서 모든 명령어 길이가 <strong>4바이트</strong> 고정이다. 현재 <code>0x1000</code>번지에 있는 무조건 분기 명령어 <code>JMP 0x2040</code>을 인출하여 실행할 때, 인출 사이클 직후의 PC 값과 실행 사이클 직후의 PC 값으로 옳은 것은?",
    "choices": [
      "인출 직후: 0x1000, 실행 직후: 0x2040",
      "인출 직후: 0x1004, 실행 직후: 0x2040",
      "인출 직후: 0x1001, 실행 직후: 0x2040",
      "인출 직후: 0x1004, 실행 직후: 0x2044"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 바이트 주소지정에서는 명령어 크기(4바이트)만큼 PC가 증가하고, JMP 실행 시 목표 주소로 덮어씁니다.",
    "explanationHtml": "바이트 주소지정 메모리에서 32비트(4바이트) 명령어를 인출하면 <code>PC ← PC + 4</code>가 되어 인출 직후 <code>PC = 0x1004</code>가 됩니다. 이어지는 <code>JMP 0x2040</code> 실행 사이클에서는 <code>PC ← IR(adrs)</code> 마이크로연산이 수행되어 최종 <strong>0x2040</strong>이 됩니다.",
    "id": "CA-240"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2012-2 기말 #26",
    "stemHtml": "다음 중 <strong>4단계 명령어 파이프라인</strong>에 해당되지 &lt;u&gt;않는&lt;/u&gt; 단계는?",
    "choices": [
      "명령어 해독(ID)",
      "오퍼랜드 실행",
      "오퍼랜드 인출(OF)",
      "명령어 인출(IF)"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 4단계는 명령어 인출(IF) → 명령어 해독(ID) → 오퍼랜드 인출(OF) → 명령어 실행(EX)입니다.",
    "explanationHtml": "교재의 4단계 명령어 파이프라인은 <strong>① 명령어 인출(IF) ② 명령어 해독(ID) ③ 오퍼랜드 인출(OF) ④ 명령어 실행(EX)</strong>으로 구성됩니다. '오퍼랜드 실행'은 존재하지 않는 잘못된 명칭입니다.",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-241"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2013-2 기말 #26",
    "stemHtml": "다음 중 <strong>축소명령어 세트 컴퓨터(RISC)</strong>의 특징으로 적절한 것은?",
    "choices": [
      "고도의 파이프라인을 가진다.",
      "마이크로프로그램에 의한 제어가 이루어진다.",
      "주소지정방식의 수가 매우 다양하게 사용된다.",
      "명령어의 형식은 여러 가지 가변 길이를 갖는다."
    ],
    "answer": 0,
    "okMsg": "맞습니다! RISC는 단순·고정 길이 명령어 덕분에 고도의 파이프라이닝에 매우 유리합니다.",
    "explanationHtml": "<strong>RISC</strong>는 적은 수의 단순한 명령어, 고정 길이 명령어 형식, 소수의 주소지정방식, 하드와이어드(고정배선) 제어, 다수의 범용 레지스터, 그리고 <strong>고도의 파이프라인</strong>이 특징입니다. 나머지 보기는 모두 CISC의 특징입니다.",
    "id": "CA-242"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2014-2 기말 #26",
    "stemHtml": "다음 중 <strong>CISC(Complex Instruction Set Computer)</strong>의 특징으로 올바르지 &lt;u&gt;않은&lt;/u&gt; 것은?",
    "choices": [
      "주로 마이크로프로그램에 의한 제어 방식을 사용한다.",
      "여러 사이클이 걸리는 복잡한 명령어 형식을 갖는다.",
      "고도의 파이프라인을 가진다.",
      "많은 명령어와 다양한 주소지정방식을 가진다."
    ],
    "answer": 2,
    "okMsg": "정확합니다! 가변 길이와 복잡한 명령어 구조 때문에 CISC는 고도의 파이프라이닝이 어렵습니다.",
    "explanationHtml": "CISC는 명령어 길이가 가변적이고 실행 사이클 수가 명령어마다 달라 <strong>고도의 파이프라인 구현이 어렵습니다</strong>. 고도의 파이프라인은 RISC의 대표적인 특징입니다.",
    "id": "CA-243"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2018-2 기말 #16",
    "stemHtml": "CISC에서 주로 채택하는 <strong>마이크로프로그램에 의한 제어 방식</strong>에 대한 설명으로 &lt;u&gt;잘못된&lt;/u&gt; 것은?",
    "choices": [
      "비교적 복잡한 명령어 집합 컴퓨터(CISC)에 적합하다.",
      "다양한 주소지정방식을 구현하기 쉽다.",
      "명령어 집합을 변경하거나 확장하기 쉽다.",
      "하드웨어(고정배선) 제어 방식에 비해 컴퓨터의 처리속도가 향상된다."
    ],
    "answer": 3,
    "okMsg": "맞습니다! 마이크로프로그램 제어는 제어기억장치(ROM) 접근이 필요해 하드와이어드 제어보다 속도가 느립니다.",
    "explanationHtml": "마이크로프로그램 제어 방식은 설계가 규칙적이고 명령어 변경·확장이 쉽다는 장점이 있지만, 매 사이클 제어기억장치(Control Memory)를 읽어야 하므로 <strong>하드와이어드(고정배선) 제어 방식보다 속도가 느립니다</strong>.",
    "id": "CA-244"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출] 2015-2 기말 #35",
    "stemHtml": "다음 중 프로그램 수행에 필요한 명령어 처리 작업을 <strong>시간적으로 중첩하여 수행</strong>시키는 처리기는?",
    "choices": [
      "배열 처리기(Array Processor)",
      "파이프라인 처리기(Pipeline Processor)",
      "데이터 흐름 컴퓨터(Data Flow Machine)",
      "VLSI 처리기(VLSI Processor)"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 파이프라인 처리기는 여러 명령어의 서로 다른 단계를 시간적으로 중첩 실행합니다.",
    "explanationHtml": "<strong>파이프라인 처리기</strong>는 하나의 작업을 여러 세부 단계로 나누어 앞 명령어의 다음 단계와 뒷 명령어의 앞 단계를 <strong>시간적으로 중첩(overlap)</strong>시켜 처리량(throughput)을 높입니다.",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-245"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출변형] EP.13 핵심",
    "stemHtml": "4단계 명령어 파이프라인에서 하나의 명령어가 거치는 올바른 단계 순서는?",
    "choices": [
      "오퍼랜드 인출(OF) → 명령어 인출(IF) → 명령어 해독(ID) → 명령어 실행(EX)",
      "명령어 해독(ID) → 명령어 인출(IF) → 오퍼랜드 인출(OF) → 명령어 실행(EX)",
      "명령어 인출(IF) → 명령어 해독(ID) → 오퍼랜드 인출(OF) → 명령어 실행(EX)",
      "명령어 인출(IF) → 오퍼랜드 인출(OF) → 명령어 해독(ID) → 명령어 실행(EX)"
    ],
    "answer": 2,
    "okMsg": "정확합니다! IF → ID → OF → EX 순서로 파이프라인을 통과합니다.",
    "explanationHtml": "명령어는 먼저 메모리에서 가져온 뒤(<strong>IF</strong>), 어떤 연산인지 해독하고(<strong>ID</strong>), 필요한 피연산자를 인출한 다음(<strong>OF</strong>), ALU 등에서 실제 연산을 수행(<strong>EX</strong>)합니다.",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-246"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출변형] EP.13 핵심",
    "stemHtml": "RISC와 CISC의 제어장치 구현 방식을 바르게 짝지은 것은?",
    "choices": [
      "RISC: 마이크로프로그램 제어 / CISC: 하드와이어드 제어",
      "RISC: 하드와이어드(고정배선) 제어 / CISC: 마이크로프로그램 제어",
      "RISC: DMA 제어 / CISC: 마이크로프로그램 제어",
      "RISC: 소프트웨어 폴링 제어 / CISC: 하드와이어드 제어"
    ],
    "answer": 1,
    "okMsg": "맞습니다! RISC는 고속 하드와이어드 제어, CISC는 유연한 마이크로프로그램 제어를 주로 사용합니다.",
    "explanationHtml": "RISC는 명령어 수가 적고 단순하므로 논리 게이트로 직접 구현하는 <strong>하드와이어드(Hardwired) 제어</strong>로 고속 실행을 달성하며, CISC는 복잡한 명령어를 제어기억장치의 <strong>마이크로프로그램</strong>으로 구현합니다.",
    "id": "CA-247"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출변형] EP.13 핵심",
    "stemHtml": "RISC 아키텍처의 <strong>Load/Store 구조</strong>에 대한 설명으로 옳은 것은?",
    "choices": [
      "주기억장치 접근은 LOAD와 STORE 명령어만 수행하고, 모든 연산은 레지스터 간에만 수행한다.",
      "메모리 간 직접 복사 명령어를 하드웨어로 지원한다.",
      "레지스터 수를 최소화하고 모든 데이터를 스택에 저장한다.",
      "모든 산술·논리 명령어가 주기억장치의 데이터를 직접 연산할 수 있다."
    ],
    "answer": 0,
    "okMsg": "정확합니다! Load/Store 구조는 메모리 접근을 분리하여 단일 사이클 실행과 파이프라이닝을 가능하게 합니다.",
    "explanationHtml": "RISC의 <strong>Load/Store 구조</strong>에서는 오직 <code>LOAD</code>와 <code>STORE</code> 명령어만 주기억장치에 접근하며, <code>ADD</code>·<code>SUB</code> 등 모든 연산 명령어는 CPU 내부 레지스터 간에만 수행됩니다.",
    "id": "CA-248"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출변형] EP.13 핵심",
    "stemHtml": "파이프라인의 이상적인 성능 향상을 방해하는 <strong>3대 해저드(Hazard)</strong>에 해당하지 &lt;u&gt;않는&lt;/u&gt; 것은?",
    "choices": [
      "제어 해저드(Control Hazard)",
      "데이터 해저드(Data Hazard)",
      "기억장치 단편화 해저드(Fragmentation Hazard)",
      "구조적 해저드(Structural Hazard)"
    ],
    "answer": 2,
    "okMsg": "정확합니다! 파이프라인 3대 해저드는 구조적·데이터·제어 해저드입니다.",
    "explanationHtml": "파이프라인 해저드는 하드웨어 자원 충돌인 <strong>구조적 해저드</strong>, 명령어 간 데이터 의존성인 <strong>데이터 해저드</strong>, 분기 명령어로 인한 <strong>제어(분기) 해저드</strong>의 3가지로 분류됩니다. 단편화는 가상/주기억장치 관리 용어입니다.",
    "id": "CA-249"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[기출변형] EP.13 핵심",
    "stemHtml": "RISC 설계 철학에 부합하는 특징만을 모두 고른 것은?&lt;div class=\"code-box\"&gt;㉠ 고정 길이 명령어 형식 &nbsp;&nbsp; ㉡ 다수의 범용 레지스터<br>㉢ 복잡한 주소지정방식 &nbsp;&nbsp;&nbsp; ㉣ 단일 클럭 사이클 실행 지향&lt;/div&gt;",
    "choices": [
      "㉠, ㉡, ㉣",
      "㉠, ㉡, ㉢, ㉣",
      "㉡, ㉢, ㉣",
      "㉠, ㉢"
    ],
    "answer": 0,
    "okMsg": "정확합니다! RISC는 고정 길이 명령어, 다수 레지스터, 단일 사이클 실행을 지향하며 주소지정방식은 단순합니다.",
    "explanationHtml": "RISC는 <strong>고정 길이 명령어(㉠)</strong>, <strong>다수의 범용 레지스터(㉡)</strong>, <strong>단일 클럭 사이클 실행(㉣)</strong>이 핵심입니다. 복잡한 주소지정방식(㉢)은 CISC의 특징입니다.",
    "id": "CA-250"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "파이프라인에서 명령어 인출(IF) 단계와 오퍼랜드 인출(OF) 단계가 동시에 하나의 주기억장치에 접근하려 할 때 발생하는 해저드와 그 대표적 해결책은?",
    "choices": [
      "데이터 해저드 — 실행 단계 결과를 앞당기는 데이터 포워딩 적용",
      "데이터 해저드 — 컴파일러가 분기 뒤에 지연 분기 슬롯 삽입",
      "제어 해저드 — 분기 이력 테이블 기반 동적 분기 예측기 도입",
      "구조적 해저드 — 명령어·데이터 캐시 분리(하버드 구조)"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 동일 하드웨어 자원(메모리) 충돌은 구조적 해저드이며, I-Cache/D-Cache 분리로 해결합니다.",
    "explanationHtml": "서로 다른 단계가 동일한 하드웨어 자원을 동시에 요구할 때 <strong>구조적 해저드(Structural Hazard)</strong>가 발생합니다. 명령어 캐시(I-Cache)와 데이터 캐시(D-Cache)를 분리하면 IF와 OF가 충돌 없이 동시 수행됩니다.",
    "id": "CA-251"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "앞 명령어가 아직 레지스터에 결과를 쓰기 전에 뒤 명령어가 그 레지스터 값을 읽으려 할 때 발생하는 <strong>RAW(Read After Write) 데이터 해저드</strong>를 지연 없이 완화하는 하드웨어 기법은?",
    "choices": [
      "사이클 스틸링(Cycle Stealing / 버스 가로채기)",
      "메모리 인터리빙(Memory Interleaving / 뱅크 분산)",
      "요구 페이징(Demand Paging / 가상메모리 기법)",
      "데이터 포워딩(Data Forwarding)"
    ],
    "answer": 3,
    "okMsg": "정답입니다! 포워딩은 ALU 출력 결과를 레지스터 기록 전 다음 명령어의 ALU 입력으로 직접 전달합니다.",
    "explanationHtml": "<strong>데이터 포워딩(전방전달, Bypassing)</strong>은 앞 명령어의 EX 단계에서 계산된 결과를 레지스터 파일에 쓰일 때까지 기다리지 않고, 내부 경로를 통해 다음 명령어의 ALU 입력으로 즉시 전달하여 파이프라인 멈춤(stall)을 줄입니다.",
    "id": "CA-252"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "조건 분기(Branch) 명령어로 인해 다음에 인출할 명령어 주소가 확정되지 않아 발생하는 <strong>제어 해저드(Control Hazard)</strong>의 해결 기법이 &lt;u&gt;아닌&lt;/u&gt; 것은?",
    "choices": [
      "지연 분기(Delayed Branch)",
      "기억장치 인터리빙(Memory Interleaving)",
      "분기 목표 버퍼(BTB, Branch Target Buffer)",
      "분기 예측(Branch Prediction)"
    ],
    "answer": 1,
    "okMsg": "맞습니다! 기억장치 인터리빙은 주기억장치 대역폭 향상 기법으로 제어 해저드와 무관합니다.",
    "explanationHtml": "제어 해저드 완화 기법에는 <strong>분기 예측(Branch Prediction)</strong>, 컴파일러가 분기 뒤 빈 슬롯에 무관한 명령어를 채우는 <strong>지연 분기(Delayed Branch)</strong>, 분기 주소를 캐싱하는 <strong>BTB</strong> 등이 있습니다.",
    "id": "CA-253"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "RISC와 CISC에서 <strong>컴파일러의 역할과 부담</strong>을 바르게 비교한 것은?",
    "choices": [
      "RISC는 하드웨어가 복잡하므로 컴파일러 최적화가 거의 필요 없다.",
      "RISC는 단순한 명령어와 많은 레지스터를 효율적으로 활용하기 위해 컴파일러의 최적화 역할이 매우 크다.",
      "CISC는 고급언어와 기계어 간격이 넓어 RISC보다 항상 컴파일러가 더 복잡하다.",
      "RISC는 어셈블리어만 지원하고 고급언어 컴파일러를 사용하지 않는다."
    ],
    "answer": 1,
    "okMsg": "정확합니다! RISC는 하드웨어 복잡도를 줄이는 대신 컴파일러의 명령어 스케줄링·레지스터 할당 최적화가 중요합니다.",
    "explanationHtml": "RISC는 하드웨어를 단순화해 고속화하는 대신, 레지스터 할당, 지연 분기 채우기, 해저드 회피 등 <strong>컴파일러의 최적화 비중</strong>이 크게 높아집니다.",
    "id": "CA-254"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[하·이론] EP.13 보강",
    "stemHtml": "명령어 파이프라인의 각 단계 사이에 배치되는 <strong>파이프라인 레지스터(버퍼 래치)</strong>의 주된 목적은?",
    "choices": [
      "가상기억장치 시스템에서 CPU가 생성한 논리주소를 주기억장치 물리주소로 빠르게 변환한다.",
      "여러 외부 입출력 장치가 동시에 인터럽트를 요청할 때 하드웨어 우선순위를 신속히 판별한다.",
      "현재 단계의 출력 결과를 임시 저장해 다음 클럭에 다음 단계로 전달한다.",
      "캐시 미스 발생 시 교체 알고리즘에 따라 주기억장치로 내보낼 희생 블록을 선택한다."
    ],
    "answer": 2,
    "okMsg": "정확합니다! 단계 간 파이프라인 레지스터가 각 명령어의 중간 결과를 격리·보관해 동시 실행을 가능하게 합니다.",
    "explanationHtml": "파이프라인에서는 여러 명령어가 서로 다른 단계에서 동시에 실행되므로, 각 단계의 결과가 서로 덮어쓰이지 않도록 <strong>파이프라인 레지스터(IF/ID, ID/OF, OF/EX 등)</strong>에 중간 결과를 래치(latch)해 다음 클럭에 넘겨줍니다.",
    "id": "CA-255"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[중·응용] EP.13 응용",
    "stemHtml": "해저드가 없는 <strong>4단계 명령어 파이프라인(k = 4)</strong>에서 각 단계의 실행 시간이 1클럭일 때, <strong>100개의 명령어(n = 100)</strong>를 모두 실행하는 데 필요한 총 클럭 수와 비파이프라인(400클럭) 대비 속도향상률은?",
    "choices": [
      "400클럭, 1.00배",
      "100클럭, 4.00배",
      "104클럭, 3.85배",
      "103클럭, 약 3.88배"
    ],
    "answer": 3,
    "okMsg": "정확합니다! k + n - 1 = 4 + 100 - 1 = 103클럭, 속도향상률 = 400 / 103 ≈ 3.88배입니다.",
    "explanationHtml": "k단계 파이프라인에서 n개 명령어 실행 시간은 <code>T<sub>pipe</sub> = k + (n - 1) = 4 + 99 = 103</code> 클럭입니다.<br>비파이프라인 실행 시간은 <code>T<sub>non</sub> = k × n = 4 × 100 = 400</code> 클럭이므로, 속도향상률은 <code>400 / 103 ≈ 3.88배</code>입니다.",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-256"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[중·응용] EP.13 응용",
    "stemHtml": "어떤 5단계 파이프라인의 각 단계 수행 시간이 각각 <strong>12ns, 15ns, 20ns, 18ns, 10ns</strong>이고, 각 단계 사이의 파이프라인 레지스터(래치) 지연 시간이 <strong>2ns</strong>일 때, 이 파이프라인의 최소 클럭 주기(τ)는?",
    "choices": [
      "20ns",
      "77ns",
      "17ns",
      "22ns"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 파이프라인 클럭 주기는 가장 느린 단계(20ns) + 래치 지연(2ns) = 22ns로 결정됩니다.",
    "explanationHtml": "동기식 파이프라인의 클럭 주기 <code>τ</code>는 가장 시간이 오래 걸리는 병목 단계에 래치 지연을 더한 값입니다.<br><code>τ = max(12, 15, 20, 18, 10) + 2 = 20 + 2 = 22ns</code>.",
    "id": "CA-257"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[중·응용] EP.13 응용",
    "stemHtml": "다음 연속된 두 명령어가 파이프라인에 진입할 때 발생하는 데이터 종속성의 종류는?&lt;div class=\"code-box\"&gt;I<sub>1</sub> : ADD R1, R2, R3 &nbsp;&nbsp;(R1 ← R2 + R3)<br>I<sub>2</sub> : SUB R4, R1, R5 &nbsp;&nbsp;(R4 ← R1 - R5)&lt;/div&gt;",
    "choices": [
      "RAW (Read After Write) 진종속성",
      "WAW (Write After Write) 출력종속성",
      "WAR (Write After Read) 역종속성",
      "종속성 없음"
    ],
    "answer": 0,
    "okMsg": "정확합니다! I₁이 R1에 쓴 값을 I₂가 읽어야 하므로 RAW(Read After Write) 진종속성입니다.",
    "explanationHtml": "명령어 <code>I₁</code>이 목적지 레지스터 <code>R1</code>에 결과를 기록(Write)하기 전에 바로 뒤 명령어 <code>I₂</code>가 <code>R1</code>을 피연산자로 읽기(Read) 때문에 <strong>RAW(Read After Write)</strong> 데이터 해저드가 발생합니다.",
    "id": "CA-258"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[상·심화] EP.13 심화",
    "stemHtml": "이상적 CPI가 <strong>1.0</strong>인 5단계 파이프라인 프로세서에서 전체 명령어의 <strong>20%</strong>가 조건 분기 명령어이고, 분기 예측 실패율이 <strong>25%</strong>, 예측 실패 시 파이프라인 플러시 페널티가 <strong>3클럭</strong>이다. 다른 해저드가 없을 때 이 프로세서의 <strong>실효 CPI(Effective CPI)</strong>는?",
    "choices": [
      "1.05",
      "1.75",
      "1.15",
      "1.60"
    ],
    "answer": 2,
    "okMsg": "완벽합니다! 1.0 + (0.20 × 0.25 × 3) = 1.0 + 0.15 = 1.15입니다.",
    "explanationHtml": "분기 해저드로 인한 명령어당 평균 지연 사이클은 <code>분기 비율 × 예측 실패율 × 페널티 = 0.20 × 0.25 × 3 = 0.15</code> 클럭입니다.<br>따라서 실효 CPI = <code>1.0 + 0.15 = 1.15</code>입니다.",
    "id": "CA-259"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[상·심화] EP.13 심화",
    "stemHtml": "<strong>6단계 파이프라인(k = 6)</strong>에서 해저드가 없을 때, 실행할 명령어 수가 <strong>n = 10개</strong>일 때의 속도향상률과 <strong>n = 1,000개</strong>일 때의 속도향상률(소수 둘째 자리 반올림)을 바르게 짝지은 것은?",
    "choices": [
      "n=10: 4.00배 / n=1000: 5.97배",
      "n=10: 6.00배 / n=1000: 6.00배",
      "n=10: 3.75배 / n=1000: 5.95배",
      "n=10: 4.00배 / n=1000: 5.50배"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 명령어 수 n이 커질수록 속도향상률은 이론적 최대치인 단계 수 k(=6배)에 수렴합니다.",
    "explanationHtml": "속도향상률 공식 <code>S(n) = (k × n) / (k + n - 1)</code>을 적용하면:<br>• <code>n = 10</code>: <code>(6 × 10) / (6 + 10 - 1) = 60 / 15 = 4.00배</code><br>• <code>n = 1000</code>: <code>(6 × 1000) / (6 + 1000 - 1) = 6000 / 1005 ≈ 5.97배</code><br>즉, <code>n → ∞</code>일 때 최대 속도향상률은 <code>k = 6배</code>에 근접합니다.",
    "id": "CA-260"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2014-2 기말 #27",
    "stemHtml": "다음의 기억장치를 <strong>기억용량이 큰 순서</strong>부터 바르게 나열한 것은?&lt;div class=\"code-box\"&gt;㉠ 레지스터 &nbsp; ㉡ 캐시기억장치 &nbsp; ㉢ 주기억장치 &nbsp; ㉣ 보조기억장치&lt;/div&gt;",
    "choices": [
      "㉣ - ㉢ - ㉡ - ㉠",
      "㉠ - ㉡ - ㉢ - ㉣",
      "㉣ - ㉡ - ㉠ - ㉢",
      "㉢ - ㉣ - ㉡ - ㉠"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 용량은 보조 > 주 > 캐시 > 레지스터 순이고, 속도는 그 정반대입니다.",
    "explanationHtml": "기억장치 계층에서 아래로 갈수록 <strong>용량은 커지고 비트당 가격은 싸지며 접근 속도는 느려집니다</strong>. 따라서 용량이 큰 순서대로 <strong>보조기억장치(㉣) &gt; 주기억장치(㉢) &gt; 캐시기억장치(㉡) &gt; 레지스터(㉠)</strong>입니다.",
    "explainDiagram": "ca_mem_hierarchy",
    "id": "CA-261"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2012-2 기말 #27",
    "stemHtml": "다음 중 기억장치의 성능평가에 사용되는 요인으로서, 기억장치에서 <strong>데이터를 판독하거나 기록하는 데 걸리는 시간</strong>을 나타내는 것은?",
    "choices": [
      "hit time(적중 시간)",
      "access time(액세스 시간)",
      "transfer time(전송 시간)",
      "cycle time(사이클 시간)"
    ],
    "answer": 1,
    "okMsg": "맞습니다! 읽기/쓰기 요청부터 완료까지 걸리는 시간이 액세스 타임(access time)입니다.",
    "explanationHtml": "<strong>액세스 타임(Access Time)</strong>은 기억장치에 주소를 제공한 시점부터 데이터를 실제로 읽거나 쓰는 동작이 완료될 때까지 걸리는 시간입니다. 사이클 타임은 연속적인 두 번의 기억장치 접근 사이의 최소 시간 간격입니다.",
    "id": "CA-262"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2014-2 기말 #30",
    "stemHtml": "다음 중 주기억장치의 <strong>성능을 평가하는 단위(요인)</strong>로 사용되지 &lt;u&gt;않는&lt;/u&gt; 것은?",
    "choices": [
      "기억 용량(Memory Capacity)",
      "기억 소자(Memory Element)",
      "액세스 타임(Access Time)",
      "사이클 타임(Cycle Time)"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 기억 소자는 물리적 구성 부품이지 성능 평가 척도가 아닙니다.",
    "explanationHtml": "주기억장치의 대표적 성능 평가 척도는 <strong>기억 용량</strong>, <strong>액세스 타임</strong>, <strong>사이클 타임</strong>, <strong>데이터 전송률(대역폭)</strong> 등입니다. '기억 소자'는 하드웨어 부품을 뜻합니다.",
    "id": "CA-263"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2016-2 기말 #26",
    "stemHtml": "다음의 설명과 가장 관계가 깊은 기억장치 참조 특성은?&lt;div class=\"code-box\"&gt;“어떤 내용이 한 번 참조되면, 곧바로 다시 참조되기 쉽다.”&lt;/div&gt;",
    "choices": [
      "공간적 지역성(Spatial Locality)",
      "내부적 참조성",
      "시간적 지역성(Temporal Locality)",
      "외부적 참조성"
    ],
    "answer": 2,
    "okMsg": "정답입니다! 최근 참조된 내용이 가까운 시간 내에 다시 참조되는 성질이 시간적 지역성입니다.",
    "explanationHtml": "반복문(loop)의 제어 변수나 자주 호출되는 함수처럼 한 번 참조된 데이터가 가까운 미래에 다시 참조되는 경향을 <strong>시간적 지역성(Temporal Locality)</strong>이라 합니다. (인접 주소가 참조되는 경향은 공간적 지역성)",
    "id": "CA-264"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2013-2 기말 #28",
    "stemHtml": "다음은 특수 기억장치와 그 핵심 특성을 연결한 것이다. &lt;u&gt;잘못&lt;/u&gt; 연결된 것은?",
    "choices": [
      "복수모듈기억장치 — memory 공간 확대",
      "연관기억장치 — memory access 속도 증가",
      "캐시기억장치 — memory access 속도 증가",
      "가상기억장치 — memory 공간 확대"
    ],
    "answer": 0,
    "okMsg": "핵심 기출! 복수모듈기억장치는 인터리빙을 통해 '공간 확대'가 아니라 '접근 속도 증가'를 얻습니다.",
    "explanationHtml": "4대 기억장치 중 <strong>기억 공간 확대</strong>가 목적인 것은 <strong>가상기억장치</strong>뿐입니다. <strong>캐시·연관·복수모듈 기억장치</strong>는 모두 <strong>접근 속도(효율) 증가</strong>가 주된 목적입니다.",
    "id": "CA-265"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2013-2 기말 #30",
    "stemHtml": "기억장치에 기억되어 있는 <strong>데이터의 내용</strong>을 이용하여 기억장치에 접근할 수 있기 때문에 <strong>내용 주소화 기억장치(CAM: Content Addressable Memory)</strong>라고도 불리는 기억장치는?",
    "choices": [
      "가상기억장치",
      "캐시기억장치",
      "복수모듈기억장치",
      "연관기억장치"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 주소가 아니라 저장된 내용(키)으로 병렬 검색하는 장치가 연관기억장치(CAM)입니다.",
    "explanationHtml": "<strong>연관기억장치(Associative Memory)</strong>는 주소 대신 저장된 내용의 일부를 모든 셀과 동시에 비교하여 검색하므로 <strong>CAM(Content Addressable Memory)</strong>이라고 합니다.",
    "id": "CA-266"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2013-2 기말 #27",
    "stemHtml": "다음의 키워드와 가장 관계가 깊은 기억장치는?&lt;div class=\"code-box\"&gt;‘물리주소’ &nbsp; ‘희생블록’ &nbsp; ‘조각화’ &nbsp; ‘페이지’&lt;/div&gt;",
    "choices": [
      "캐시기억장치",
      "가상기억장치",
      "주기억장치",
      "연관기억장치"
    ],
    "answer": 1,
    "okMsg": "맞습니다! 논리주소↔물리주소 매핑, 페이지/세그먼트, 희생블록, 조각화는 가상기억장치 핵심 용어입니다.",
    "explanationHtml": "<strong>가상기억장치</strong>는 보조기억장치의 일부를 주기억장치처럼 활용해 주소 공간을 확대하며, <strong>페이지(Page)</strong>, <strong>세그먼트</strong>, <strong>물리주소 매핑</strong>, 교체 대상인 <strong>희생블록(희생페이지)</strong>, <strong>조각화(단편화)</strong> 개념을 다룹니다.",
    "id": "CA-267"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2015-2 기말 #28",
    "stemHtml": "다음 중 <strong>캐시기억장치와 주기억장치 사이의 데이터 교환</strong>을 일컫는 용어는?",
    "choices": [
      "buffering(버퍼링)",
      "paging(페이징)",
      "mapping(매핑)",
      "blocking(블로킹)"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 캐시↔주기억장치 교환은 blocking(블록 단위), 가상↔주기억장치 주소 조정은 mapping입니다.",
    "explanationHtml": "캐시기억장치와 주기억장치 사이는 <strong>블록(block)</strong> 단위로 데이터를 교환하므로 <strong>blocking</strong>이라 하며, 가상기억장치와 주기억장치 사이의 페이지 교환은 paging, 주소 변환은 mapping이라 합니다.",
    "id": "CA-268"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2012-2 기말 #31",
    "stemHtml": "다음 중 <strong>캐시기억장치의 사상(Mapping) 방식</strong>에 해당되지 &lt;u&gt;않는&lt;/u&gt; 것은?",
    "choices": [
      "집합-연관 사상(Set-Associative Mapping)",
      "연관 사상(Associative Mapping)",
      "직접-분리 사상(Direct-Split Mapping)",
      "직접 사상(Direct Mapping)"
    ],
    "answer": 2,
    "okMsg": "정답입니다! 캐시 3대 사상 방식은 직접, 연관(완전 연관), 집합-연관 사상입니다.",
    "explanationHtml": "캐시 사상 방식에는 <strong>직접 사상(Direct)</strong>, <strong>연관 사상(Associative)</strong>, 그리고 두 방식의 절충안인 <strong>집합-연관 사상(Set-Associative)</strong>의 3가지가 있습니다.",
    "explainDiagram": "ca_cache_map",
    "id": "CA-269"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[기출] 2014-2 기말 #31",
    "stemHtml": "다음 중 복수모듈기억장치에서 <strong>기억장치 인터리빙(Memory Interleaving)</strong> 방법을 사용하는 주된 목적은?",
    "choices": [
      "입출력 장치의 증설",
      "전력 소모 감소",
      "기억용량의 증대",
      "메모리 액세스 효율(속도) 증대"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 인접 주소를 서로 다른 메모리 모듈에 분산 배치하여 동시(중첩) 접근 속도를 높입니다.",
    "explanationHtml": "<strong>기억장치 인터리빙</strong>은 연속된 메모리 주소를 여러 개의 독립된 메모리 모듈에 번갈아 배치하여, 하나의 기억장치 사이클 동안 여러 워드를 중첩·병렬로 읽어 <strong>메모리 액세스 효율을 극대화</strong>합니다.",
    "id": "CA-270"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "배열 원소를 순차적으로 탐색하거나 프로그램 명령어가 연속 번지에서 차례로 실행될 때, <strong>참조된 주소와 인접한 주소의 데이터가 곧 참조되는 경향</strong>을 무엇이라 하는가?",
    "choices": [
      "공간적 지역성(Spatial Locality)",
      "연관적 주소지정(Associative Addressing)",
      "순차적 단편화(Sequential Fragmentation)",
      "시간적 지역성(Temporal Locality)"
    ],
    "answer": 0,
    "okMsg": "맞습니다! 캐시가 1워드가 아닌 '블록' 단위로 인접 데이터를 함께 가져오는 이유가 공간적 지역성입니다.",
    "explanationHtml": "<strong>공간적 지역성(Spatial Locality)</strong>은 특정 기억장소가 참조되면 그 주변 주소도 곧 참조될 가능성이 높다는 성질입니다. 캐시 블록(라인)과 가상메모리 페이지가 여러 워드를 한꺼번에 적재하는 이론적 근거가 됩니다.",
    "id": "CA-271"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "가상기억장치에서 논리주소(가상주소)를 물리주소로 변환하는 시간을 단축하기 위해, 자주 사용되는 페이지 테이블 항목을 고속 <strong>연관기억장치(CAM)</strong>에 캐싱해 두는 하드웨어는?",
    "choices": [
      "MAR (Memory Address Register, 주기억장치 주소 레지스터)",
      "우선순위 인코더 (Priority Encoder, 인터럽트 판별 회로)",
      "DMA 제어기 (Direct Memory Access Controller)",
      "TLB (Translation Lookaside Buffer)"
    ],
    "answer": 3,
    "okMsg": "정확합니다! TLB는 페이지 테이블의 고속 캐시로, 연관기억장치(CAM) 구조를 활용합니다.",
    "explanationHtml": "주기억장치에 있는 페이지 테이블을 매번 참조하면 메모리 접근이 2배로 늘어납니다. 이를 해결하기 위해 최근 변환된 가상→물리 주소 쌍을 <strong>TLB(변환 색인 버퍼)</strong>에 저장해 병렬 검색으로 즉시 변환합니다.",
    "id": "CA-272"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "캐시 쓰기 정책 중 <strong>나중 쓰기(Write-Back)</strong> 방식에 대한 설명으로 옳은 것은?",
    "choices": [
      "주기억장치와 캐시의 일관성이 항상 자동으로 유지되어 제어 회로가 가장 단순하다.",
      "캐시 블록만 먼저 갱신하고 변경 비트(Dirty bit)를 1로 둔 뒤, 해당 블록이 교체될 때만 주기억장치에 기록한다.",
      "쓰기 동작이 발생할 때마다 캐시 전체를 비우고 주기억장치에서 다시 읽는다.",
      "캐시에 데이터를 쓸 때마다 즉시 주기억장치에도 동시에 기록한다."
    ],
    "answer": 1,
    "okMsg": "정확합니다! Write-Back은 메모리 쓰기 횟수를 크게 줄이는 대신 Dirty bit 관리가 필요합니다.",
    "explanationHtml": "<strong>Write-Back(나중 쓰기)</strong>은 수정된 캐시 블록이 교체(eviction)될 때만 주기억장치에 반영하므로 버스 트래픽이 적고 빠릅니다. 반면 매번 동시에 쓰는 방식은 <strong>Write-Through(즉시 쓰기)</strong>입니다.",
    "id": "CA-273"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "캐시 미스 발생 시, 캐시 내에 적재된 블록 중 <strong>가장 오랫동안 참조되지 않은 블록</strong>을 희생 블록으로 선택해 교체하는 알고리즘은?",
    "choices": [
      "LRU (Least Recently Used)",
      "Random (무작위 교체)",
      "LFU (Least Frequently Used)",
      "FIFO (First-In First-Out)"
    ],
    "answer": 0,
    "okMsg": "맞습니다! LRU는 시간적 지역성을 가장 잘 반영하는 대표적인 교체 정책입니다.",
    "explanationHtml": "<strong>LRU(Least Recently Used)</strong>는 최근에 사용되지 않은 블록일수록 앞으로도 사용될 가능성이 낮다는 시간적 지역성에 기반해 교체 대상을 선택합니다. FIFO는 가장 먼저 들어온 블록, LFU는 참조 빈도가 가장 적은 블록을 교체합니다.",
    "id": "CA-274"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[하·이론] EP.14 보강",
    "stemHtml": "다음 중 <strong>보조기억장치</strong>(HDD, SSD 등)의 특징으로 &lt;u&gt;옳지 않은&lt;/u&gt; 것은? (2017-하계 #44 유형)",
    "choices": [
      "주기억장치보다 비트당 가격이 저렴하다.",
      "주기억장치보다 정보를 읽고 쓰는 액세스 속도가 빠르다.",
      "대형 프로그램과 파일을 보관할 수 있다.",
      "대용량 데이터를 비휘발성으로 영구 저장할 수 있다."
    ],
    "answer": 1,
    "okMsg": "정확합니다! 보조기억장치는 대용량·저비용이지만 주기억장치보다 접근 속도가 훨씬 느립니다.",
    "explanationHtml": "기억장치 계층 최하단에 위치한 보조기억장치는 용량이 크고 비트당 가격이 싸며 비휘발성이지만, <strong>주기억장치(RAM)보다 액세스 속도가 훨씬 느립니다</strong>.",
    "explainDiagram": "ca_mem_hierarchy",
    "id": "CA-275"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[중·응용] EP.14 응용",
    "stemHtml": "캐시 접근시간이 <strong>10ns</strong>, 주기억장치 접근시간이 <strong>100ns</strong>이고, 캐시 적중률(Hit Ratio)이 <strong>90%(0.9)</strong>이다. 캐시 미스 시 캐시를 확인한 뒤 주기억장치에 추가로 접근하는 계층적(순차) 방식일 때 <strong>평균 기억장치 접근시간(AMAT)</strong>은?",
    "choices": [
      "10ns",
      "25ns",
      "20ns",
      "11ns"
    ],
    "answer": 2,
    "okMsg": "정확합니다! AMAT = 10 + (1 - 0.9) × 100 = 10 + 10 = 20ns입니다.",
    "explanationHtml": "계층적(순차) 접근 모델의 평균 기억장치 접근시간 공식은 <code>AMAT = T<sub>c</sub> + (1 - h) × T<sub>m</sub></code>입니다.<br>대입하면 <code>10ns + (1 - 0.9) × 100ns = 10ns + 10ns = 20ns</code>입니다.",
    "id": "CA-276"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[중·응용] EP.14 응용",
    "stemHtml": "바이트 주소지정 시스템에서 주기억장치 크기가 <strong>64KB(16비트 주소)</strong>, <strong>직접 사상(Direct Mapping)</strong> 캐시 크기가 <strong>4KB</strong>, 블록 크기가 <strong>16바이트</strong>일 때, 주기억장치 주소의 <code>(태그 : 라인(인덱스) : 워드 오프셋)</code> 비트 분할로 옳은 것은?",
    "choices": [
      "4비트 : 8비트 : 4비트",
      "4비트 : 6비트 : 6비트",
      "6비트 : 6비트 : 4비트",
      "8비트 : 4비트 : 4비트"
    ],
    "answer": 0,
    "okMsg": "완벽합니다! 블록 16B(4비트), 라인 수 4KB/16B = 256개(8비트), 나머지 태그 = 16 - 8 - 4 = 4비트!",
    "explanationHtml": "1) <strong>오프셋(Word)</strong>: 블록 크기 <code>16B = 2⁴</code> → <strong>4비트</strong><br>2) <strong>라인(Index)</strong>: 캐시 라인 수 <code>4KB / 16B = 4096 / 16 = 256 = 2⁸</code> → <strong>8비트</strong><br>3) <strong>태그(Tag)</strong>: 전체 16비트 - (8 + 4) = <strong>4비트</strong>.",
    "explainDiagram": "ca_cache_map",
    "id": "CA-277"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[중·응용] EP.14 응용",
    "stemHtml": "32비트 바이트 주소를 사용하는 컴퓨터에 <strong>32KB</strong> 용량의 <strong>4-way 집합 연관 사상(Set-Associative)</strong> 캐시가 장착되어 있고, 블록 크기가 <strong>64바이트</strong>이다. 주소 필드의 <code>(태그 : 집합 번호 : 블록 오프셋)</code> 비트 수는?",
    "choices": [
      "18비트 : 8비트 : 6비트",
      "17비트 : 9비트 : 6비트",
      "19비트 : 7비트 : 6비트",
      "20비트 : 6비트 : 6비트"
    ],
    "answer": 2,
    "okMsg": "정확합니다! 블록 64B(6비트), 집합 수 = 32KB / (64B × 4) = 128개(7비트), 태그 = 32 - 7 - 6 = 19비트!",
    "explanationHtml": "1) <strong>블록 오프셋</strong>: <code>64B = 2⁶</code> → <strong>6비트</strong><br>2) <strong>집합 수</strong>: 총 라인 수 <code>32KB / 64B = 512</code>라인, 4-way이므로 집합 수는 <code>512 / 4 = 128 = 2⁷</code> → <strong>7비트</strong><br>3) <strong>태그</strong>: <code>32 - 7 - 6 = 19비트</code>.",
    "explainDiagram": "ca_cache_map",
    "id": "CA-278"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[상·심화] EP.14 심화",
    "stemHtml": "2단계 캐시 시스템에서 <strong>L1 캐시</strong> 접근시간은 <strong>1ns</strong>(적중률 <strong>90%</strong>), <strong>L2 캐시</strong> 접근시간은 <strong>10ns</strong>(L1 미스 중 지역 적중률 <strong>80%</strong>), <strong>주기억장치</strong> 접근시간은 <strong>100ns</strong>이다. 순차 계층 접근 시 전체 <strong>평균 기억장치 접근시간(AMAT)</strong>은?",
    "choices": [
      "11.0ns",
      "2.0ns",
      "4.0ns",
      "3.0ns"
    ],
    "answer": 2,
    "okMsg": "정확한 다단계 AMAT 계산입니다! 1 + 0.1 × (10 + 0.2 × 100) = 1 + 3 = 4.0ns!",
    "explanationHtml": "다단계 캐시 AMAT 공식: <code>AMAT = T<sub>L1</sub> + (1 - h<sub>1</sub>) × [T<sub>L2</sub> + (1 - h<sub>2</sub>) × T<sub>RAM</sub>]</code><br>• L1 미스율 = <code>0.1</code>, L2 지역 미스율 = <code>0.2</code><br>• <code>AMAT = 1 + 0.1 × (10 + 0.2 × 100) = 1 + 0.1 × 30 = 4.0ns</code>.",
    "id": "CA-279"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[상·심화] EP.14 심화",
    "stemHtml": "4개의 독립 모듈(M0~M3)로 구성된 <strong>하위 비트 인터리빙(Low-order Interleaving)</strong> 기억장치에서 연속 주소 <code>0, 1, 2, 3, 4, 5</code>가 배치되는 모듈 번호와, 이 방식이 순차 명령어 인출에 유리한 이유로 옳은 것은?",
    "choices": [
      "M0, M1, M2, M3, M3, M2 — 역순 접근으로 캐시 미스를 방지하기 때문",
      "M0, M0, M0, M0, M1, M1 — 하나의 모듈에 데이터를 모아 전력 소모를 줄이기 때문",
      "M0, M0, M1, M1, M2, M2 — 상위 비트로 모듈을 선택해 확장성이 좋기 때문",
      "M0, M1, M2, M3, M0, M1 — 연속 주소가 서로 다른 모듈에 분산되어 메모리 사이클을 중첩할 수 있기 때문"
    ],
    "answer": 3,
    "okMsg": "완벽합니다! 주소 하위 2비트(주소 mod 4)로 모듈을 선택하므로 연속 주소가 M0→M1→M2→M3 순으로 분산됩니다.",
    "explanationHtml": "하위 비트 인터리빙은 주소의 최하위 <code>log₂4 = 2비트</code>(<code>주소 mod 4</code>)로 모듈을 선택합니다. 따라서 <code>0→M0, 1→M1, 2→M2, 3→M3, 4→M0, 5→M1</code>에 배치되어 연속 데이터 접근 시 4개 모듈이 동시에 병렬 동작할 수 있습니다.",
    "id": "CA-280"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2013-2 기말 #31",
    "stemHtml": "다음 중 컴퓨터 <strong>내부장치와 입출력(I/O) 장치의 차이점</strong>이 &lt;u&gt;아닌&lt;/u&gt; 것은?",
    "choices": [
      "데이터 전송 속도의 차이",
      "데이터 처리 단위의 차이",
      "에러율의 차이",
      "데이터 신호 종류의 차이"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 내부장치와 입출력장치 모두 디지털 신호(0과 1)를 사용하므로 신호 종류의 차이는 해당하지 않습니다.",
    "explanationHtml": "컴퓨터 내부장치(CPU·메모리)와 입출력장치의 3대 차이점은 <strong>① 데이터 전송 속도(빠름 vs 느림)</strong>, <strong>② 데이터 처리 단위(워드 vs 바이트/문자)</strong>, <strong>③ 에러율(낮음 vs 높음)</strong>입니다. 둘 다 디지털 신호를 기반으로 데이터를 교환합니다.",
    "id": "CA-281"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2014-2 기말 #32",
    "stemHtml": "다음 중 <strong>입출력장치 인터페이스(I/O Interface)</strong>에 포함되어야 하는 기본 하드웨어가 &lt;u&gt;아닌&lt;/u&gt; 것은?",
    "choices": [
      "장치번호 디코더(Device Address Decoder)",
      "데이터 버퍼(Data Buffer)",
      "장치의 동작 상태를 나타내는 플래그(Status Flag)",
      "멀티플렉서(Multiplexer)"
    ],
    "answer": 3,
    "okMsg": "맞습니다! I/O 인터페이스의 3대 필수 하드웨어는 데이터 버퍼, 상태 플래그, 장치번호 디코더입니다.",
    "explanationHtml": "입출력 인터페이스는 CPU와 주변장치 간의 속도·형식 차이를 중재하기 위해 <strong>데이터 버퍼(레지스터)</strong>, 장치 준비 여부를 알리는 <strong>상태 플래그</strong>, 자신의 주소를 판별하는 <strong>장치번호 디코더</strong>를 포함합니다. 멀티플렉서는 필수 구성요소가 아닙니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-282"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2013-2 기말 #33",
    "stemHtml": "다음 중 시스템 <strong>버스의 사용을 중재(Bus Arbitration)하는 방식</strong>에 해당되는 것은?",
    "choices": [
      "데이지 체인(Daisy Chain)",
      "핸드셰이킹(Handshaking)",
      "벤치마크(Benchmark)",
      "DMA"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 데이지 체인은 버스 승인 신호를 직렬로 연결하는 대표적인 버스 중재 방식입니다.",
    "explanationHtml": "<strong>데이지 체인(Daisy Chain)</strong>은 버스 중재 방식입니다. DMA는 입출력 제어 방식, 핸드셰이킹은 비동기 데이터 전송 방식, 벤치마크는 컴퓨터 성능 평가 척도입니다.",
    "id": "CA-283"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2014-2 기말 #34",
    "stemHtml": "버스 중재에 있어서 <strong>버스 중재기(Arbiter)에서 물리적으로 가까운 순으로 우선순위</strong>가 주어지는 방법은?",
    "choices": [
      "데이지 체인(Daisy Chain) 방법",
      "우선순위 인코더 방법",
      "폴링 중재 방법",
      "중앙집중식 병렬 중재 방법"
    ],
    "answer": 0,
    "okMsg": "정답입니다! 데이지 체인은 버스 승인(BG) 선이 직렬로 통과하므로 중재기에 가장 가까운 장치가 최우선순위를 가집니다.",
    "explanationHtml": "<strong>데이지 체인 방식</strong>은 하나의 버스 승인(Bus Grant) 신호가 중재기에서 출발해 장치들을 직렬(사슬 형태)로 거쳐 전달되므로, 중재기에 가장 가까이 연결된 장치가 가장 높은 우선순위를 갖습니다.",
    "id": "CA-284"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2015-2 기말 #33",
    "stemHtml": "다음 중 버스의 중재에 있어서 우선순위를 정하는 방법으로 <strong>외부의 하드웨어 회로를 직렬로 이용하는 방식</strong>은?",
    "choices": [
      "입출력 제어 방식",
      "데이지 체인 방식",
      "핸드셰이킹 방식",
      "프로그램 제어 방식"
    ],
    "answer": 1,
    "okMsg": "맞습니다! 데이지 체인은 하드웨어 직렬 연결로 우선순위를 결정합니다.",
    "explanationHtml": "<strong>데이지 체인 방식</strong>은 별도 소프트웨어 폴링 없이 하드웨어 승인선(BG)을 직렬로 연결하여 우선순위를 결정하는 대표적인 하드웨어 버스 중재 기법입니다.",
    "id": "CA-285"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2017-하계 #46",
    "stemHtml": "다음 중 입출력 장치의 <strong>입출력 제어방식</strong>이 &lt;u&gt;아닌&lt;/u&gt; 것은?",
    "choices": [
      "채널(Channel)에 의한 제어",
      "DMA 제어",
      "스트로브(Strobe) 제어",
      "중앙처리장치(CPU) 제어"
    ],
    "answer": 2,
    "okMsg": "정확합니다! 스트로브는 입출력 제어방식이 아니라 '비동기 데이터 전송 방식'입니다.",
    "explanationHtml": "입출력 제어방식에는 CPU(프로그램/인터럽트) 제어, DMA 제어, 채널(IOP) 제어가 있습니다. <strong>스트로브(Strobe)</strong>는 핸드셰이킹과 함께 <strong>비동기 데이터 전송 방식</strong>에 해당합니다.",
    "id": "CA-286"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.15 핵심",
    "stemHtml": "입출력 주소지정 방식 중 <strong>고립형 입출력(Isolated I/O)</strong>과 <strong>메모리 사상 입출력(Memory-Mapped I/O)</strong>에 대한 설명으로 옳은 것은?",
    "choices": [
      "고립형 입출력은 메모리와 I/O가 하나의 주소 공간을 공유하므로 주기억장치 주소 공간이 줄어든다.",
      "고립형 입출력은 I/O 전용 제어선(IOR, IOW)을 사용하지 않는다.",
      "메모리 사상 입출력은 주기억장치 주소 공간의 일부를 I/O에 할당하여 일반 메모리 접근 명령어로 I/O를 제어한다.",
      "메모리 사상 입출력은 반드시 전용 IN, OUT 명령어만 사용하여 I/O 포트에 접근해야 한다."
    ],
    "answer": 2,
    "okMsg": "정확합니다! 메모리 사상 I/O는 메모리 주소 일부를 I/O에 배정해 LOAD/STORE 같은 일반 명령어로 제어합니다.",
    "explanationHtml": "<strong>메모리 사상 I/O</strong>는 메모리와 I/O가 주소 공간을 공유하여 모든 메모리 참조 명령어로 I/O를 다룰 수 있는 대신 사용 가능한 주기억장치 주소 공간이 일부 줄어듭니다. 반면 <strong>고립형 I/O</strong>는 I/O 전용 주소 공간과 전용 명령어(<code>IN/OUT</code>), 별도 제어선을 사용합니다.",
    "id": "CA-287"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.15 핵심",
    "stemHtml": "비동기 데이터 전송 방식 중 <strong>스트로브(Strobe) 방식</strong>과 비교한 <strong>핸드셰이킹(Handshaking) 방식</strong>의 가장 큰 특징은?",
    "choices": [
      "송신측과 수신측이 공통 시스템 클럭 펄스에 맞춰 모든 데이터를 동기식으로 전송한다.",
      "단일 스트로브 제어선만 사용하여 인터페이스 배선 비용과 지연 시간을 최소화한다.",
      "송수신측이 응답(Acknowledge) 신호를 교환해 전송 신뢰성이 높다.",
      "수신측의 데이터 수신 완료 여부를 확인할 수 없어 고속 근거리 전송에만 적합하다."
    ],
    "answer": 2,
    "okMsg": "정답입니다! 핸드셰이킹은 Data Valid와 Data Accepted 같은 상호 응답 신호로 안전한 전송을 보장합니다.",
    "explanationHtml": "<strong>스트로브 방식</strong>은 한쪽에서만 단일 제어 펄스를 보내므로 상대방의 수신 완료를 확인할 수 없습니다. <strong>핸드셰이킹 방식</strong>은 두 개의 제어선을 이용해 상호 확인(응답) 신호를 주고받으므로 신뢰성이 매우 높습니다.",
    "id": "CA-288"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.15 핵심",
    "stemHtml": "버스 중재 방식 중 소프트웨어적으로 또는 카운터를 이용해 각 장치를 차례로 검사하며, <strong>우선순위를 유연하게 변경할 수 있는 방식</strong>은?",
    "choices": [
      "폴링(Polling) 중재 방식",
      "고정 배선(Hardwired) 직렬 방식",
      "데이지 체인(Daisy Chain) 방식",
      "스트로브(Strobe) 방식"
    ],
    "answer": 0,
    "okMsg": "맞습니다! 폴링 방식은 장치 검사 순서(폴링 주소)를 바꾸어 우선순위를 유연하게 변경할 수 있습니다.",
    "explanationHtml": "<strong>폴링 중재 방식</strong>은 중재기가 장치 번호(폴링 선)를 차례로 내보내 버스 요청 여부를 확인합니다. 데이지 체인과 달리 물리적 배선을 바꾸지 않고도 <strong>우선순위를 유연하게 변경</strong>할 수 있습니다.",
    "id": "CA-289"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.15 핵심",
    "stemHtml": "시스템 버스를 구성하는 3대 버스 중 <strong>주소 버스(Address Bus)</strong>와 <strong>데이터 버스(Data Bus)</strong>의 신호 전송 방향성으로 옳은 것은?",
    "choices": [
      "주소 버스: 양방향 / 데이터 버스: 단방향",
      "주소 버스: 단방향 / 데이터 버스: 단방향",
      "주소 버스: 양방향 / 데이터 버스: 양방향",
      "주소 버스: 단방향(CPU → 메모리·I/O) / 데이터 버스: 양방향"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 주소는 CPU(또는 버스 마스터)가 일방적으로 지정하고, 데이터는 읽기·쓰기 양방향으로 오갑니다.",
    "explanationHtml": "<strong>주소 버스</strong>는 CPU(또는 DMA 마스터)가 기억장치·I/O 주소를 보내는 <strong>단방향</strong> 버스이고, <strong>데이터 버스</strong>는 읽기/쓰기 데이터를 주고받는 <strong>양방향</strong> 버스입니다.",
    "id": "CA-290"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "다음 중 <strong>입출력 인터페이스(I/O Interface)</strong>가 수행하는 핵심 기능으로 거리가 &lt;u&gt;먼&lt;/u&gt; 것은?",
    "choices": [
      "워드 단위와 바이트/직렬 단위 간의 데이터 형식을 변환한다.",
      "가상주소를 물리주소로 변환하는 페이지 테이블을 관리한다.",
      "CPU와 느린 주변장치 간의 속도 차이를 버퍼로 완충한다.",
      "주변장치의 준비 상태(Ready/Busy)와 오류 상태를 플래그로 보고한다."
    ],
    "answer": 1,
    "okMsg": "정확합니다! 가상주소→물리주소 변환은 메모리 관리장치(MMU)의 역할이며 I/O 인터페이스 기능이 아닙니다.",
    "explanationHtml": "입출력 인터페이스는 속도 완충(버퍼링), 데이터 형식 변환(병렬↔직렬 등), 상태 감시, 장치 주소 디코딩을 담당합니다. 가상주소 변환은 CPU 내 <strong>MMU</strong>가 담당합니다.",
    "id": "CA-291"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "<strong>중앙집중식 병렬 중재(우선순위 인코더 활용)</strong> 방식의 장단점으로 옳은 것은?",
    "choices": [
      "중재기에 물리적으로 가까운 장치가 고장 나면 하위에 직렬 연결된 모든 장치가 버스 승인을 받지 못한다.",
      "전체 장치에 공유되는 제어선 수가 가장 적어 배선 비용은 최소이지만, 직렬 전파로 인해 중재 속도가 느리다.",
      "장치별 독립 요청·승인선으로 중재가 빠르고 고장 전파가 없지만 배선 수가 증가한다.",
      "모든 장치의 버스 우선순위가 동일하게 고정되어 있어 동시 요청 발생 시 버스 충돌을 해결할 수 없다."
    ],
    "answer": 2,
    "okMsg": "정확합니다! 독립적 요구/승인선 + 우선순위 인코더는 고속·고신뢰성 대신 배선 수가 늘어납니다.",
    "explanationHtml": "<strong>중앙집중식 병렬 중재(독립적 요구 방식)</strong>는 모든 버스 마스터가 중재기와 개별 <code>BR/BG</code> 선으로 연결되어 있어 <strong>중재 속도가 매우 빠르고 고장 격리</strong>가 되지만, 장치 수에 비례해 배선과 하드웨어가 늘어납니다.",
    "id": "CA-292"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "<strong>데이지 체인(Daisy Chain)</strong> 버스 중재 방식의 대표적인 단점으로 &lt;u&gt;옳지 않은&lt;/u&gt; 것은?",
    "choices": [
      "앞쪽(상위) 장치가 버스를 자주 사용하면 뒤쪽(하위) 장치가 기아(Starvation) 상태에 빠질 수 있다.",
      "우선순위가 물리적 연결 위치에 따라 고정되어 변경하기 어렵다.",
      "중간 장치가 고장 나면 버스 승인(BG) 신호가 뒤쪽 장치로 전달되지 못한다.",
      "각 장치마다 독립된 버스 승인선이 필요하여 배선이 지나치게 복잡하다."
    ],
    "answer": 3,
    "okMsg": "맞습니다! 데이지 체인은 승인선 1개를 직렬로 공유하므로 오히려 배선이 가장 단순하다는 것이 장점입니다.",
    "explanationHtml": "데이지 체인의 최대 장점은 <strong>회로와 배선이 매우 단순하다</strong>는 점입니다. 반면 우선순위 고정, 하위 장치 기아 현상, 중간 장치 고장 시 뒷단 차단, 신호 전파 지연이 단점입니다.",
    "id": "CA-293"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "<strong>동기식 버스(Synchronous Bus)</strong>와 <strong>비동기식 버스(Asynchronous Bus)</strong>를 바르게 비교한 것은?",
    "choices": [
      "비동기식 버스는 연결된 모든 입출력 장치가 동일한 고정 클럭 속도로만 동작해야 한다.",
      "비동기식 버스는 클럭 스큐(Clock Skew) 현상 때문에 물리적 버스 길이를 길게 만들기 어렵다.",
      "동기식 버스는 공통 클럭 신호를 사용하지 않고 송수신 간 핸드셰이킹 제어선으로 동작한다.",
      "동기식은 공통 클럭으로 고속 전송에 유리하고, 비동기식은 다양한 속도의 장치 수용이 유연하다."
    ],
    "answer": 3,
    "okMsg": "정확합니다! 동기식은 공통 클럭 기반으로 빠르고 단순하며, 비동기식은 핸드셰이킹으로 다양한 속도 장치에 유연합니다.",
    "explanationHtml": "<strong>동기식 버스</strong>는 공통 클럭 신호를 기준으로 동작해 인터페이스가 단순하고 빠르지만 가장 느린 장치에 클럭을 맞춰야 하고 긴 버스에서 클럭 스큐가 생깁니다. <strong>비동기식 버스</strong>는 핸드셰이킹으로 다양한 속도의 장치를 유연하게 연결합니다.",
    "id": "CA-294"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.15 보강",
    "stemHtml": "<strong>송신원 개시(Source-Initiated) 핸드셰이킹</strong>에서 데이터 전송을 시작하고 완료하는 신호 순서로 옳은 것은?",
    "choices": [
      "송신측과 수신측이 공통 시스템 클럭 펄스를 동시에 인가하고 별도 응답 확인 없이 전송을 즉시 종료",
      "데이터 적재·Data Valid 인가 → Data Accepted 인가 → Data Valid 해제 → Data Accepted 해제",
      "송신측이 데이터 버스에서 값을 먼저 제거 → 송신측 Data Valid 인가 → 수신측 데이터 수신 후 Data Accepted 인가",
      "수신측이 먼저 Data Accepted 신호를 인가 → 송신측 데이터 송출 및 버스 대기 → 수신측 Data Valid 인가 후 종료"
    ],
    "answer": 1,
    "okMsg": "완벽합니다! 데이터 적재·Data Valid → 수신·Data Accepted → Valid 해제 → Accepted 해제의 4단계입니다.",
    "explanationHtml": "송신원 개시 핸드셰이킹은 <strong>① 송신측: 데이터 배치 + Data Valid 활성화 → ② 수신측: 데이터 수신 + Data Accepted 활성화 → ③ 송신측: Data Valid 비활성화 → ④ 수신측: Data Accepted 비활성화</strong> 순으로 안전하게 완료됩니다.",
    "id": "CA-295"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[중·응용] EP.15 응용",
    "stemHtml": "<strong>16비트 주소 버스</strong>(바이트 주소지정, 총 64KB 주소 공간)를 사용하는 시스템에서 <strong>메모리 사상 입출력(Memory-Mapped I/O)</strong> 방식을 채택하여 상위 <strong>4KB</strong>(<code>0xF000~0xFFFF</code>)를 I/O 포트 주소로 할당하였다. 이때 실제 주기억장치(RAM)로 사용할 수 있는 최대 주소 공간은?",
    "choices": [
      "60KB",
      "64KB",
      "56KB",
      "32KB"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 메모리 사상 I/O는 전체 주소 공간을 공유하므로 64KB - 4KB = 60KB가 됩니다.",
    "explanationHtml": "16비트 주소 공간의 전체 크기는 <code>2¹⁶ = 65,536B = 64KB</code>입니다. 메모리 사상 I/O에서는 I/O에 배정된 4KB만큼 주기억장치 주소 공간이 줄어들므로 <code>64KB - 4KB = 60KB</code>가 됩니다.",
    "id": "CA-296"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[중·응용] EP.15 응용",
    "stemHtml": "클럭 주파수가 <strong>100MHz</strong>이고 데이터 버스 폭이 <strong>32비트(4바이트)</strong>인 동기식 버스에서 1회 워드 전송에 <strong>2클럭 사이클</strong>이 소요된다. 이 버스의 최대 데이터 전송률(대역폭)은? (단, 1MB = 10<sup>6</sup>바이트)",
    "choices": [
      "800 MB/s",
      "200 MB/s",
      "100 MB/s",
      "400 MB/s"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 초당 전송 횟수(100M / 2 = 5천만 회) × 4바이트 = 200 MB/s입니다.",
    "explanationHtml": "• 초당 버스 전송 횟수 = <code>100 × 10⁶ Hz ÷ 2클럭 = 50 × 10⁶ 회/초</code><br>• 1회 전송량 = <code>32비트 = 4바이트</code><br>• 최대 대역폭 = <code>50 × 10⁶ × 4B = 200 × 10⁶ B/s = 200 MB/s</code>.",
    "id": "CA-297"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[중·응용] EP.15 응용",
    "stemHtml": "버스 중재기에 가까운 순서대로 <strong>장치 D1 → D2 → D3 → D4</strong>가 데이지 체인으로 연결되어 있다. 어느 시점에 <strong>D2와 D4가 동시에 버스 요청(BR)</strong>을 보냈을 때, 버스 승인(BG) 신호의 전달 경로와 최종 버스 사용권을 획득하는 장치는?",
    "choices": [
      "중재기 → D1 → D2 → D3 → D4, 획득 장치: D4",
      "중재기 → D1 → D2(차단), 획득 장치: D2",
      "중재기 → D2 직접 전달, 획득 장치: D2",
      "D2와 D4가 충돌하여 둘 다 버스를 획득하지 못함"
    ],
    "answer": 1,
    "okMsg": "정확합니다! BG 신호는 D1을 통과해 요청 상태인 D2에서 멈추며, D2가 버스를 점유합니다.",
    "explanationHtml": "공통 <code>BR</code> 선으로 요청이 접수되면 중재기가 <code>BG</code> 신호를 내보냅니다. 요청하지 않은 <strong>D1</strong>은 BG를 다음으로 통과시키고, 요청 중인 <strong>D2</strong>는 BG를 받아 뒤쪽(D3, D4)으로의 전달을 차단한 채 버스 사용권을 획득합니다.",
    "id": "CA-298"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[상·심화] EP.15 심화",
    "stemHtml": "<strong>고립형 I/O</strong>와 <strong>메모리 사상 I/O</strong>의 설계 트레이드오프에 대한 설명 중 &lt;u&gt;틀린&lt;/u&gt; 것은?",
    "choices": [
      "메모리 사상 I/O에서는 CPU의 일반 산술·논리 명령어로 I/O 제어 레지스터의 비트를 직접 조작할 수 있다.",
      "고립형 I/O는 주기억장치 주소 공간을 전혀 잠식하지 않으므로 최대 메모리 용량을 온전히 활용할 수 있다.",
      "메모리 사상 I/O는 메모리 제어선과 별도로 I/O 전용 읽기/쓰기 제어선(IOR, IOW)을 반드시 추가해야 한다.",
      "고립형 I/O는 I/O 전용 명령어(IN, OUT 등)가 필요해 명령어 집합 설계와 해독 회로가 추가된다."
    ],
    "answer": 2,
    "okMsg": "정확합니다! 별도의 IOR/IOW 제어선이 필요한 것은 메모리 사상 I/O가 아니라 '고립형 I/O'입니다.",
    "explanationHtml": "<strong>메모리 사상 I/O</strong>는 I/O 포트를 메모리 주소처럼 취급하므로 <strong>기존 메모리 읽기/쓰기 제어선(MEMR/MEMW)을 그대로 사용</strong>하며 별도의 IOR/IOW 제어선이 필요 없습니다. 별도 IOR/IOW 제어선은 <strong>고립형 I/O</strong>의 특징입니다.",
    "id": "CA-299"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[상·심화] EP.15 심화",
    "stemHtml": "비동기 4-사이클(Fully Interlocked) 핸드셰이킹 방식이 스트로브(Strobe) 방식보다 <strong>전송 지연시간은 길지만 데이터 무결성이 높은 이유</strong>로 가장 정확한 것은?",
    "choices": [
      "각 신호 전이가 상대방의 응답 신호를 확인한 뒤에만 다음 단계로 진행하는 폐쇄 루프(Closed-loop) 제어를 수행하기 때문",
      "송신측이 데이터 전송 후 오류 정정 코드(ECC)를 소프트웨어로 재계산하기 때문",
      "모든 입출력 장치가 시스템 클럭에 강제로 동기화되어 클럭 주기가 늘어나기 때문",
      "데이터 버스를 두 배로 늘려 동일한 데이터를 2번씩 중복 전송하기 때문"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 상호 응답을 기다리는 폐쇄 루프(Interlocked) 구조 덕분에 속도 차이에 따른 데이터 유실이 원천 차단됩니다.",
    "explanationHtml": "핸드셰이킹은 송신측의 <code>Data Valid</code>와 수신측의 <code>Data Accepted</code>가 서로의 상태 변화를 확인한 뒤에만 전이되는 <strong>완전 연동(Fully Interlocked) 폐쇄 루프</strong> 방식입니다. 왕복 전파 지연이 추가되지만 속도가 다른 장치 간에도 데이터 손실 없이 완벽한 무결성을 보장합니다.",
    "id": "CA-300"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2012-2 기말 #32",
    "stemHtml": "다음 중 <strong>DMA(Direct Memory Access) 제어</strong>에 대한 설명으로 올바른 것은?",
    "choices": [
      "모든 데이터 워드마다 중앙처리장치(CPU)의 레지스터를 거쳐 전송하는 방식",
      "입출력 전용 프로세서인 채널이 독자적 프로그램을 실행하는 제어방식",
      "직접 주기억장치에 접근해서 이루어지는 입출력 제어방식",
      "CPU가 상태 플래그를 반복 검사하는 프로그램 제어 방식"
    ],
    "answer": 2,
    "okMsg": "정확합니다! DMA는 CPU를 거치지 않고 입출력장치와 주기억장치 사이에 직접 데이터를 전송합니다.",
    "explanationHtml": "<strong>DMA(직접 기억장치 접근)</strong>는 CPU의 개입을 최소화하고 DMA 제어기가 시스템 버스를 넘겨받아 <strong>주기억장치와 입출력장치 사이에 직접 블록 데이터를 전송</strong>하는 방식입니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-301"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2012-2 기말 #33",
    "stemHtml": "다음 중 <strong>DMA 제어기(DMAC) 내부의 구성요소</strong>가 &lt;u&gt;아닌&lt;/u&gt; 것은?",
    "choices": [
      "누산기(Accumulator)",
      "단어 계수 레지스터(Word Count Register)",
      "제어 회로(Control Logic / Register)",
      "주소 레지스터(Address Register)"
    ],
    "answer": 0,
    "okMsg": "정답입니다! 누산기(AC)는 CPU 연산장치(ALU)에 속하며 DMA 제어기 내부 구성요소가 아닙니다.",
    "explanationHtml": "DMA 제어기의 핵심 내부 구성요소는 <strong>① 주소 레지스터</strong>(메모리 번지), <strong>② 단어 계수 레지스터</strong>(전송할 남은 워드 수), <strong>③ 제어 회로(제어 레지스터)</strong>, 그리고 데이터 버퍼입니다. <strong>누산기(AC)</strong>는 CPU 내부 레지스터입니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-302"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2013-2 기말 #32",
    "stemHtml": "데이터의 입출력 전송이 CPU를 경유하지 않고 <strong>직접 주기억장치와 입출력 장치 사이에서 이루어지도록</strong> 하는 인터페이스(장치)를 무엇이라 하는가?",
    "choices": [
      "가상 메모리(Virtual Memory)",
      "데이지 체인(Daisy Chain)",
      "캐시(Cache)",
      "DMA (Direct Memory Access)"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 고속 대용량 블록 전송을 위해 주기억장치와 I/O 사이에 DMA 제어기를 둡니다.",
    "explanationHtml": "디스크 등 고속 주변장치의 대량 데이터를 CPU 부담 없이 주기억장치와 직접 주고받게 하는 장치가 <strong>DMA</strong>입니다.",
    "id": "CA-303"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출] 2014-2 기말 #33",
    "stemHtml": "중앙처리장치의 개입 없이 직접 주기억장치로 접근하여 데이터의 입출력을 수행하기 위해 <strong>주기억장치와 입출력장치 사이에 위치하는 장치</strong>는?",
    "choices": [
      "가상 메모리",
      "캐시 메모리",
      "연관 메모리",
      "DMA 제어기"
    ],
    "answer": 3,
    "okMsg": "맞습니다! DMA 제어기가 주기억장치와 입출력장치 사이에서 버스 마스터 역할을 수행합니다.",
    "explanationHtml": "<strong>DMA 제어기</strong>는 CPU로부터 시작 주소, 전송 워드 수, 전송 방향(읽기/쓰기)을 넘겨받은 뒤 CPU 개입 없이 직접 주기억장치에 접근하여 입출력을 완료합니다.",
    "id": "CA-304"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.16 핵심",
    "stemHtml": "다음 중 <strong>DMA 제어기 내부에 포함되지 않는 구성요소</strong>는?",
    "choices": [
      "인덱스 레지스터(Index Register)",
      "주소 레지스터(Address Register)",
      "단어 계수 레지스터(Word Count Register)",
      "제어 회로(Control Circuit)"
    ],
    "answer": 0,
    "okMsg": "핵심 빈출! 인덱스 레지스터는 CPU의 주소지정용 레지스터이며 DMA 제어기 구성요소가 아닙니다.",
    "explanationHtml": "DMA 제어기는 <strong>주소 레지스터</strong>, <strong>단어 계수 레지스터</strong>, <strong>제어 회로(제어/상태 레지스터)</strong>, <strong>데이터 버퍼</strong>로 구성됩니다. <strong>인덱스 레지스터</strong>와 <strong>누산기(AC)</strong>는 CPU 내부 레지스터이므로 오답 함정으로 자주 출제됩니다.",
    "id": "CA-305"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.16 핵심",
    "stemHtml": "DMA 전송 방식 중 DMA 제어기가 CPU로부터 시스템 버스 사용권을 <strong>한 번에 1버스 사이클씩만 양보받아 1워드를 전송</strong>하고 즉시 버스를 반환하는 기법은?",
    "choices": [
      "버스트 모드(Burst Mode / 블록 연속 전송)",
      "사이클 스틸링(Cycle Stealing)",
      "바쁜 대기(Busy Waiting / 상태 폴링)",
      "메모리 인터리빙(Memory Interleaving)"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 사이클 스틸링(사이클 요청)은 CPU의 메모리 사이클을 1사이클씩만 빌려 쓰므로 CPU 지연이 적습니다.",
    "explanationHtml": "<strong>사이클 요청(Cycle Stealing)</strong>은 DMA가 CPU의 버스 사이클을 한 사이클씩만 가져와 1워드를 전송하고 돌려주는 방식입니다. 반면 블록 전체가 끝날 때까지 버스를 독점하는 방식은 <strong>버스트 모드(Burst Mode)</strong>입니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-306"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.16 핵심",
    "stemHtml": "입출력 제어방식을 <strong>CPU의 입출력 관여(부담)가 큰 순서에서 작은 순서</strong>로 바르게 나열한 것은?",
    "choices": [
      "프로그램 제어 I/O → 인터럽트 기반 I/O → DMA → 채널(IOP)",
      "인터럽트 기반 I/O → 프로그램 제어 I/O → DMA → 채널(IOP)",
      "프로그램 제어 I/O → DMA → 인터럽트 기반 I/O → 채널(IOP)",
      "채널(IOP) → DMA → 인터럽트 기반 I/O → 프로그램 제어 I/O"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 프로그램 제어 → 인터럽트 → DMA → 채널(IOP) 순으로 발전하며 CPU 부담이 줄어듭니다.",
    "explanationHtml": "입출력 제어는 CPU가 계속 폴링하는 <strong>프로그램 제어 I/O</strong> → 준비 시에만 개입하는 <strong>인터럽트 기반 I/O</strong> → 블록 전송을 위임하는 <strong>DMA</strong> → 독립 I/O 프로그램을 실행하는 <strong>채널(IOP)</strong> 순으로 CPU 부담이 감소합니다.",
    "id": "CA-307"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.16 핵심",
    "stemHtml": "<strong>프로그램 제어 입출력(Programmed I/O)</strong> 방식의 가장 큰 단점은?",
    "choices": [
      "인터럽트 벡터 테이블과 복귀 주소 스택 관리로 인해 주기억장치의 가용 용량이 크게 줄어든다.",
      "주기억장치와 입출력장치 사이에 별도의 데이터 버퍼 레지스터를 배치해 임시 저장할 수 없다.",
      "CPU가 상태 플래그를 반복 검사하는 바쁜 대기(Busy Waiting)로 시간이 낭비된다.",
      "입출력 전송을 시작할 때마다 DMA 제어기와 전용 입출력 채널 하드웨어가 추가로 필요하다."
    ],
    "answer": 2,
    "okMsg": "정답입니다! 느린 I/O 장치가 준비될 때까지 CPU가 루프를 돌며 기다리는 바쁜 대기가 치명적 단점입니다.",
    "explanationHtml": "프로그램 제어 I/O는 하드웨어가 단순하지만, CPU가 I/O 장치의 <code>Ready</code> 플래그가 1이 될 때까지 계속 확인하는 <strong>바쁜 대기(Busy Waiting / Polling)</strong> 때문에 CPU 활용률이 크게 떨어집니다.",
    "id": "CA-308"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.16 핵심",
    "stemHtml": "<strong>채널(Channel)</strong> 또는 <strong>입출력 프로세서(IOP)</strong>에 대한 설명으로 가장 옳은 것은?",
    "choices": [
      "CPU가 매 워드 전송 시점마다 직접 인터럽트 서비스 루틴을 호출해 데이터를 복사해야 한다.",
      "주기억장치에는 직접 접근할 수 없고 CPU 내부 범용 레지스터를 경유해서만 데이터를 전달한다.",
      "저속 직렬 입출력 장치 1대만 전담 연결하여 바이트 단위 동기 전송만 수행하는 단순 회로이다.",
      "자체 입출력 명령어로 주기억장치의 채널 프로그램을 독자 실행해 다수 I/O 장치를 제어한다."
    ],
    "answer": 3,
    "okMsg": "정확합니다! 채널(IOP)은 DMA를 발전시켜 독자적인 채널 프로그램을 실행하는 I/O 전용 프로세서입니다.",
    "explanationHtml": "<strong>채널(IOP)</strong>은 DMA보다 한 단계 더 발전한 I/O 전용 프로세서로, 주기억장치에 저장된 채널 프로그램(CCW)을 스스로 인출·실행하여 CPU 개입을 최소화하면서 여러 입출력 장치를 제어합니다.",
    "id": "CA-309"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[기출변형] EP.16 핵심",
    "stemHtml": "<strong>벡터 인터럽트(Vectored Interrupt)</strong> 방식이 비벡터(폴링) 인터럽트 방식보다 빠른 이유는?",
    "choices": [
      "인터럽트 발생 시 현재 실행 중인 PC와 상태 레지스터 값을 스택에 저장하지 않고 생략하기 때문",
      "운영체제가 소프트웨어 폴링으로 모든 장치의 상태 플래그를 우선순위대로 빠르게 순회하기 때문",
      "요청 장치가 자신의 ISR 분기 주소(벡터)를 데이터 버스로 CPU에 직접 제공하기 때문",
      "DMA 제어기가 CPU를 대신해 인터럽트 서비스 루틴을 주기억장치에서 직접 실행해 주기 때문"
    ],
    "answer": 2,
    "okMsg": "정확합니다! 요청 장치가 직접 분기 주소(벡터)를 알려주므로 폴링 탐색 시간 없이 즉시 ISR로 분기합니다.",
    "explanationHtml": "비벡터 인터럽트는 CPU가 어떤 장치가 인터럽트를 걸었는지 소프트웨어 폴링으로 하나씩 확인해야 하지만, <strong>벡터 인터럽트</strong>는 장치가 직접 <strong>인터럽트 벡터(분기 주소 또는 번호)</strong>를 제공해 즉시 해당 ISR로 분기합니다.",
    "id": "CA-310"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "DMA를 이용한 블록 데이터 전송의 올바른 3단계 순서는?",
    "choices": [
      "CPU의 장치 상태 플래그 폴링 대기 → CPU 레지스터 경유 워드별 복사 → DMA 제어기 종료",
      "전송 완료 인터럽트 보고 → CPU의 DMA 제어기 주소·카운터 초기화 → DMA 직접 블록 전송",
      "DMA의 주기억장치 직접 블록 전송 → CPU의 전송 방향 및 단어수 초기화 → 완료 인터럽트 보고",
      "CPU의 DMA 제어기 초기화 → DMA의 직접 블록 전송 → 전송 완료 인터럽트 보고"
    ],
    "answer": 3,
    "okMsg": "완벽합니다! 초기화(CPU) → 직접 전송(DMA) → 완료 인터럽트 보고(DMA→CPU)의 3단계입니다.",
    "explanationHtml": "DMA 전송 시 CPU는 <strong>시작 단계(초기화)</strong>와 <strong>종료 단계(완료 인터럽트 처리)</strong>에만 관여하며, 실제 대량 데이터 이동은 중간 단계에서 DMA 제어기가 단독으로 수행합니다.",
    "id": "CA-311"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "DMA 전송 모드 중 <strong>버스트 모드(Burst Mode / 블록 전송 모드)</strong>에 대한 설명으로 옳은 것은?",
    "choices": [
      "워드 단위 전송 방식이라 속도는 느리지만 전송 도중 CPU의 메모리 접근이 중단되지 않는다.",
      "데이터 1바이트를 전송할 때마다 인터럽트를 발생시켜 CPU가 매번 전송 완료를 확인한다.",
      "전체 블록 전송이 끝날 때까지 DMA가 버스를 연속 독점해 빠르지만 CPU 접근이 지연된다.",
      "CPU가 내부 캐시에 접근해 시스템 버스가 유휴 상태일 때만 1워드씩 틈틈이 데이터를 전송한다."
    ],
    "answer": 2,
    "okMsg": "정확합니다! 버스트 모드는 전체 블록을 한 번에 고속 전송하는 대신 전송 중 CPU의 버스 사용이 중단됩니다.",
    "explanationHtml": "<strong>버스트 모드</strong>는 DMA가 버스를 한 번 획득하면 단어 계수가 0이 될 때까지 전체 블록을 연속 전송합니다. 처리량은 최대이지만, 전송 동안 CPU가 주기억장치에 접근하지 못합니다.",
    "id": "CA-312"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "CPU가 인터럽트 요청을 받아들였을 때 수행하는 처리 순서로 가장 올바른 것은?",
    "choices": [
      "인터럽트 서비스 루틴(ISR) 즉시 실행 → 현재 명령어 완료 → PC 값 저장 → 스택 포인터 초기화",
      "현재 명령어 완료 → PC·상태 레지스터 스택 저장 → ISR 실행 → 상태 복원 후 복귀",
      "현재 PC 값 스택 저장 → 실행 중인 명령어 즉시 중단 → DMA 채널 초기화 → 본 프로그램 복귀",
      "실행 중인 명령어 즉시 폐기 → 인터럽트 서비스 루틴 실행 → 복귀 주소 저장 → 시스템 재시작"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 실행 중인 명령어는 끝까지 마친 뒤 문맥(PC·레지스터)을 저장하고 ISR을 실행합니다.",
    "explanationHtml": "CPU는 명령어 실행 도중에 인터럽트가 들어와도 <strong>현재 명령어를 완료</strong>한 후 인터럽트 사이클로 진입하여 복귀 주소(PC)와 상태를 저장하고 ISR을 수행한 뒤 원래 위치로 복귀합니다.",
    "id": "CA-313"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "여러 장치가 동시에 인터럽트를 요청했을 때 우선순위를 판별하는 <strong>소프트웨어 폴링 방식</strong>과 <strong>하드웨어 데이지 체인 방식</strong>의 비교로 옳은 것은?",
    "choices": [
      "두 방식 모두 별도의 직렬 체인 없이 동시에 요청된 여러 인터럽트를 단일 클럭에 병렬 처리한다.",
      "폴링은 느리지만 우선순위 변경이 유연하고, 데이지 체인은 빠르지만 물리 위치로 고정된다.",
      "소프트웨어 폴링은 전용 우선순위 인코더 회로가 필요해 비용이 높고 우선순위 변경이 어렵다.",
      "데이지 체인은 연결 장치 수가 늘어날수록 인터럽트 판별용 소프트웨어 폴링 코드가 길어진다."
    ],
    "answer": 1,
    "okMsg": "정확합니다! 폴링은 유연성↑·속도↓, 데이지 체인은 속도↑·유연성↓의 트레이드오프가 있습니다.",
    "explanationHtml": "<strong>소프트웨어 폴링</strong>은 검사 루틴 순서만 바꾸면 우선순위를 쉽게 변경할 수 있지만 탐색 시간이 오래 걸립니다. <strong>하드웨어 데이지 체인</strong>은 응답이 빠르지만 배선 순서에 따라 우선순위가 고정됩니다.",
    "id": "CA-314"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[하·이론] EP.16 보강",
    "stemHtml": "입출력 채널의 종류 중 <strong>셀렉터 채널(Selector Channel)</strong>과 <strong>바이트 멀티플렉서 채널(Byte Multiplexer Channel)</strong>의 용도를 바르게 연결한 것은?",
    "choices": [
      "두 채널 모두 고속 디스크 장치 전용으로 설계되어 저속 문자 입출력 장치는 연결할 수 없다.",
      "셀렉터 채널: 저속 장치 다수를 시분할 동시 제어 / 바이트 멀티플렉서 채널: 고속 장치 1대 독점 전송",
      "셀렉터 채널: CPU 내부 범용 레지스터 간 데이터 이동 제어 / 바이트 멀티플렉서 채널: 캐시 블록 교체 제어",
      "셀렉터 채널: 고속 장치 1대 선택해 블록 전송 / 바이트 멀티플렉서 채널: 저속 장치 다수 시분할 제어"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 셀렉터=고속 1대 독점, 바이트 멀티플렉서=저속 여러 대 시분할(바이트 인터리빙)입니다.",
    "explanationHtml": "<strong>셀렉터 채널</strong>은 자기디스크 같은 고속 장치 하나를 선택해 전송이 끝날 때까지 전담합니다. <strong>바이트 멀티플렉서 채널</strong>은 키보드·프린터 같은 여러 저속 장치를 바이트 단위로 번갈아 처리합니다.",
    "id": "CA-315"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[중·응용] EP.16 응용",
    "stemHtml": "CPU가 DMA 제어기의 <strong>주소 레지스터에 <code>2000</code></strong>, <strong>단어 계수(Word Count) 레지스터에 <code>256</code></strong>을 설정하고 주소 자동 증가 모드로 DMA 전송을 시작하였다. <strong>100번째 워드 전송이 완료된 직후</strong> 주소 레지스터와 단어 계수 레지스터의 값은?",
    "choices": [
      "주소 레지스터: 2100, 단어 계수: 156",
      "주소 레지스터: 2099, 단어 계수: 156",
      "주소 레지스터: 2100, 단어 계수: 100",
      "주소 레지스터: 1900, 단어 계수: 156"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 1워드 전송마다 주소는 +1(2000+100=2100), 단어 계수는 -1(256-100=156) 갱신됩니다.",
    "explanationHtml": "DMA는 1워드를 전송할 때마다 <strong>주소 레지스터를 1 증가</strong>시키고 <strong>단어 계수 레지스터를 1 감소</strong>시키며, 단어 계수가 0이 되면 완료 인터럽트를 발생시킵니다.<br>• 주소 레지스터 = <code>2000 + 100 = 2100</code><br>• 단어 계수 레지스터 = <code>256 - 100 = 156</code>.",
    "id": "CA-316"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[중·응용] EP.16 응용",
    "stemHtml": "데이터 전송률이 <strong>4 MB/s</strong>(4 × 10<sup>6</sup> B/s)인 디스크 장치가 <strong>4바이트(1워드)</strong> 단위로 사이클 스틸링(Cycle Stealing) DMA 전송을 수행한다. 1회 DMA 워드 전송 시 시스템 버스를 <strong>100ns</strong> 동안 점유한다면, DMA가 전체 버스 시간 중 차지하는 비율은?",
    "choices": [
      "1%",
      "10%",
      "25%",
      "40%"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 초당 10⁶회 전송 × 100ns = 0.1초/초 = 10%입니다.",
    "explanationHtml": "• 초당 DMA 전송 횟수 = <code>(4 × 10⁶ B/s) ÷ 4B = 10⁶ 회/초</code><br>• 초당 DMA 버스 점유 시간 = <code>10⁶ × 100 × 10⁻⁹ 초 = 0.1초</code><br>• 버스 시간 점유 비율 = <code>0.1 / 1.0 × 100% = 10%</code>.",
    "id": "CA-317"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[중·응용] EP.16 응용",
    "stemHtml": "클럭 주파수가 <strong>500MHz</strong>인 CPU에서 입출력 장치의 인터럽트가 <strong>초당 1,000회</strong> 발생하고, 1회 인터럽트 처리(문맥 저장·ISR·복귀 포함)에 <strong>500클럭 사이클</strong>이 소요된다. 이 인터럽트 처리가 차지하는 CPU 시간 비율은?",
    "choices": [
      "0.1%",
      "1.0%",
      "10.0%",
      "0.01%"
    ],
    "answer": 0,
    "okMsg": "정확합니다! (1,000 × 500) / (500 × 10⁶) = 5×10⁵ / 5×10⁸ = 0.001 = 0.1%입니다.",
    "explanationHtml": "• 초당 인터럽트 소모 클럭 = <code>1,000회 × 500클럭 = 500,000 (5 × 10⁵) 클럭</code><br>• 초당 전체 CPU 클럭 = <code>500 × 10⁶ 클럭</code><br>• CPU 점유율 = <code>(5 × 10⁵) / (5 × 10⁸) = 0.001 = 0.1%</code>.",
    "id": "CA-318"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[상·심화] EP.16 심화",
    "stemHtml": "<strong>8KB(8,192바이트)</strong> 데이터 블록을 입출력할 때 두 방식의 CPU 소모 클럭을 비교하자.<br>• <strong>인터럽트 기반 I/O</strong>: 4바이트마다 인터럽트 1회 발생(1회당 200클럭 소요)<br>• <strong>DMA 방식</strong>: 전송 시작 초기화에 1,000클럭, 전체 전송 완료 인터럽트에 200클럭 소요<br>두 방식의 총 CPU 소모 클럭을 바르게 짝지은 것은?",
    "choices": [
      "인터럽트: 409,600클럭 / DMA: 200클럭",
      "인터럽트: 409,600클럭 / DMA: 1,200클럭",
      "인터럽트: 204,800클럭 / DMA: 1,200클럭",
      "인터럽트: 1,638,400클럭 / DMA: 1,200클럭"
    ],
    "answer": 1,
    "okMsg": "완벽한 계산입니다! 인터럽트 409,600클럭 vs DMA 1,200클럭으로 DMA가 약 341배 CPU 클럭을 절감합니다.",
    "explanationHtml": "• <strong>인터럽트 기반 I/O</strong>: 총 인터럽트 수 = <code>8,192 ÷ 4 = 2,048회</code> → <code>2,048 × 200 = 409,600클럭</code><br>• <strong>DMA 방식</strong>: 초기화 <code>1,000클럭</code> + 완료 인터럽트 <code>200클럭</code> = <code>1,200클럭</code>.<br>대용량 블록 전송에서 DMA의 압도적 효율을 확인할 수 있습니다.",
    "id": "CA-319"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[상·심화] EP.16 심화",
    "stemHtml": "중첩 인터럽트(Nested Interrupt)가 허용되고 우선순위가 <strong>장치 A(최상) &gt; 장치 B(중) &gt; 장치 C(최하)</strong>인 시스템에서 다음과 같이 인터럽트가 발생했다.<br>① 메인 프로그램 실행 중 <strong>C 발생</strong> → ② C의 ISR 실행 중 <strong>A 발생</strong> → ③ A의 ISR 실행 중 <strong>B 발생</strong>.<br>각 루틴이 <strong>실행을 완료하는 순서</strong>로 옳은 것은?",
    "choices": [
      "B → A → C → 메인",
      "A → C → B → 메인",
      "A → B → C → 메인",
      "C → A → B → 메인"
    ],
    "answer": 2,
    "okMsg": "정확합니다! A는 B보다 우선순위가 높으므로 A를 끝까지 마친 뒤 보류된 B를 실행하고, 이어서 C → 메인 순으로 완료됩니다.",
    "explanationHtml": "1) C 실행 중 더 높은 A가 발생 → C 중단, A 시작<br>2) A 실행 중 더 낮은 B가 발생 → <strong>B는 대기(보류)</strong>, A 끝까지 완료<br>3) A 종료 후 대기 중인 B가 중단된 C보다 우선순위가 높으므로 B 실행·완료<br>4) 이어서 C 재개·완료 → 마지막으로 메인 프로그램 복귀·완료.<br>따라서 완료 순서는 <strong>A → B → C → 메인</strong>입니다.",
    "id": "CA-320"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출] 2014-2 기말 #35",
    "stemHtml": "컴퓨터의 분류 방식 중 <strong>명령어 스트림(Instruction Stream)과 데이터 스트림(Data Stream)</strong>이 컴퓨터 내에서 하나뿐인가 혹은 여러 개인가를 기준으로 분류하는 방식은?",
    "choices": [
      "플린(Flynn)의 분류",
      "펭(Feng)의 분류",
      "기억장치에 의한 분류",
      "구조에 의한 분류"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 명령어·데이터 스트림 개수로 SISD/SIMD/MISD/MIMD를 나누는 것이 플린의 분류입니다.",
    "explanationHtml": "<strong>플린(Flynn)의 분류</strong>는 명령어 스트림(SI/MI)과 데이터 스트림(SD/MD)의 조합으로 컴퓨터를 <strong>SISD, SIMD, MISD, MIMD</strong>의 4가지로 분류합니다.",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-321"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출] 2013-2 기말 #34",
    "stemHtml": "다음 중 병렬처리기를 <strong>처리기의 상호연결망(Interconnection Network) 구조</strong>에 따라 분류한 것으로 옳은 것은?",
    "choices": [
      "SISD, SIMD, MISD, MIMD",
      "공유 기억장치 시스템, 메시지 전달 시스템",
      "다중장치 처리기, 파이프라인 처리기",
      "버스(Bus), 크로스바(Crossbar), 트리(Tree), 입방체(Cube)"
    ],
    "answer": 3,
    "okMsg": "맞습니다! 버스·크로스바·트리·입방체(하이퍼큐브)가 상호연결망 토폴로지 분류입니다.",
    "explanationHtml": "병렬처리기의 <strong>상호연결망 구조</strong>에 따른 분류에는 <strong>버스, 크로스바, 트리, 입방체(하이퍼큐브), 링, 메쉬</strong> 등이 있습니다. SISD~MIMD는 플린의 분류, 공유 기억장치/메시지 전달은 기억장치 구성에 따른 분류입니다.",
    "id": "CA-322"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출] 2013-2 기말 #35",
    "stemHtml": "다음 중 <strong>병렬 알고리즘을 직접 하드웨어로 구현</strong>하는 새로운 처리기 구조는?",
    "choices": [
      "데이터 흐름 컴퓨터(Data Flow Computer)",
      "배열 처리기(Array Processor)",
      "VLSI 처리기(VLSI Processor)",
      "다중 처리기(Multiprocessor)"
    ],
    "answer": 2,
    "okMsg": "정확합니다! 초고밀도 집적회로 기술로 병렬 알고리즘을 직접 하드웨어 칩으로 구현한 것이 VLSI 처리기입니다.",
    "explanationHtml": "<strong>VLSI 처리기</strong>는 시스톨릭 배열(Systolic Array) 등 특정 병렬 알고리즘의 데이터 흐름과 연산 구조를 <strong>직접 하드웨어 회로로 구현</strong>하여 초고속 처리를 달성하는 구조입니다.",
    "id": "CA-323"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출] 2012-2 기말 #35",
    "stemHtml": "다음 중 프로그램 수행에 필요한 작업을 여러 단계로 나누어 <strong>시간적으로 중첩하여 수행</strong>시키는 병렬 처리기는?",
    "choices": [
      "VLSI Processor (VLSI 처리기)",
      "Multiple Processor (다중 처리기)",
      "Array Processor (배열 처리기)",
      "Pipeline Processor (파이프라인 처리기)"
    ],
    "answer": 3,
    "okMsg": "정답입니다! 시간적 중첩(시간 병렬성)을 이용하는 구조가 파이프라인 처리기입니다.",
    "explanationHtml": "<strong>파이프라인 처리기</strong>는 작업을 세부 단계로 분할해 시간적으로 중첩 실행(시간 병렬성)합니다. 반면 배열 처리기(SIMD)와 다중 처리기(MIMD)는 여러 연산기를 동시에 가동하는 공간 병렬성을 이용합니다.",
    "id": "CA-324"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출변형] EP.17 핵심",
    "stemHtml": "플린(Flynn)의 분류 중 <strong>단일 제어장치(CU)에서 나오는 하나의 명령어 스트림으로 다수의 처리요소(PE)가 서로 다른 데이터를 동시에 처리</strong>하는 구조(예: 배열 처리기, 벡터 프로세서, GPU)는?",
    "choices": [
      "MIMD (Multiple Instruction, Multiple Data)",
      "SIMD (Single Instruction, Multiple Data)",
      "MISD (Multiple Instruction, Single Data)",
      "SISD (Single Instruction, Single Data)"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 배열 처리기와 GPU 같은 데이터 병렬 처리가 대표적인 SIMD 구조입니다.",
    "explanationHtml": "<strong>SIMD</strong>는 하나의 명령어를 여러 데이터에 동시에 적용하므로 행렬 연산, 영상 처리, 딥러닝 등 <strong>배열 처리기(Array Processor)</strong>와 <strong>GPU</strong>에 최적화되어 있습니다.",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-325"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출변형] EP.17 핵심",
    "stemHtml": "플린(Flynn)의 분류 중 여러 개의 독립된 CPU(코어)가 각자 <strong>서로 다른 명령어 스트림과 서로 다른 데이터 스트림</strong>을 동시에 수행하는 다중 처리기·멀티코어 시스템에 해당하는 것은?",
    "choices": [
      "SIMD",
      "MISD",
      "MIMD",
      "SISD"
    ],
    "answer": 2,
    "okMsg": "맞습니다! 현대의 멀티코어 CPU, SMP 다중처리기, 클러스터는 모두 MIMD 구조입니다.",
    "explanationHtml": "<strong>MIMD(Multiple Instruction, Multiple Data)</strong>는 다수의 프로세서가 독립적으로 서로 다른 명령어와 데이터를 처리하는 가장 범용적인 병렬 컴퓨터 구조입니다.",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-326"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출변형] EP.17 핵심",
    "stemHtml": "<strong>펭(Feng)의 분류 방식</strong>에서 컴퓨터 시스템을 <code>WSBS, WPBS, WSBP, WPBP</code>의 4가지로 분류하는 기준으로 옳은 것은?",
    "choices": [
      "명령어 스트림과 데이터 스트림의 동시 처리 개수(플린의 분류 체계)",
      "주기억장치의 물리적 공유 여부와 캐시 일관성 유지 프로토콜의 종류",
      "단어(Word) 처리와 비트(Bit) 슬라이스의 직렬·병렬 여부",
      "프로세서 간 상호연결망의 정적·동적 토폴로지와 패킷 라우팅 지연"
    ],
    "answer": 2,
    "okMsg": "정확합니다! 펭(Feng)은 단어 길이(n)와 비트 슬라이스 길이(m)의 직렬/병렬 조합으로 분류합니다.",
    "explanationHtml": "<strong>펭(Feng)의 분류</strong>는 한 번에 처리할 수 있는 <strong>단어(Word) 수</strong>와 <strong>비트(Bit) 수</strong>의 직렬(Serial)/병렬(Parallel) 여부에 따라 <code>WSBS, WPBS, WSBP, WPBP</code>로 분류합니다.",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-327"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출변형] EP.17 핵심",
    "stemHtml": "전통적인 폰 노이만 구조의 프로그램 카운터(PC)에 의한 순차 제어 흐름에서 벗어나, <strong>연산에 필요한 모든 피연산자(데이터)가 준비되면 즉시 해당 명령어를 병렬 실행</strong>하는 컴퓨터 구조는?",
    "choices": [
      "배열 처리기(Array Processor / SIMD 구조)",
      "데이터 흐름 컴퓨터(Data Flow Computer)",
      "SISD 순차 처리기(단일 명령어·단일 데이터)",
      "단일 누산기 기반 폰 노이만 제어 흐름 구조"
    ],
    "answer": 1,
    "okMsg": "정답입니다! PC 없이 데이터(토큰) 가용성에 의해 실행이 구동되는 구조가 데이터 흐름 컴퓨터입니다.",
    "explanationHtml": "<strong>데이터 흐름 컴퓨터(Data Flow Machine)</strong>는 명령어 순서(제어 흐름)가 아니라 <strong>데이터 의존성 그래프</strong>에 따라 필요한 입력 데이터가 모두 도착한 연산 노드들을 자동으로 병렬 실행합니다.",
    "id": "CA-328"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출변형] EP.17 핵심",
    "stemHtml": "컴퓨터 성능 척도에 대한 설명 중 &lt;u&gt;잘못된&lt;/u&gt; 것은?",
    "choices": [
      "MIPS는 초당 실행할 수 있는 백만 개의 명령어 수를 나타낸다.",
      "벤치마크(Benchmark)는 표준화된 실제 응용 프로그램 집합을 실행하여 시스템 성능을 종합 평가하는 방법이다.",
      "MIPS 값이 높은 컴퓨터는 명령어 집합 구조(ISA)가 달라도 항상 실제 프로그램 실행 시간이 더 짧다.",
      "MFLOPS는 과학·공학 계산에서 초당 백만 개의 부동소수점 연산 수를 나타낸다."
    ],
    "answer": 2,
    "okMsg": "핵심 포인트! ISA가 다르면 같은 작업에 필요한 명령어 수 자체가 달라지므로 MIPS만으로 실제 속도를 단정할 수 없습니다.",
    "explanationHtml": "<strong>MIPS</strong>는 명령어당 처리 능력(복잡도)을 반영하지 않으므로, RISC와 CISC처럼 명령어 집합이 다르거나 컴파일러가 다르면 MIPS가 높아도 실행 시간이 더 길어질 수 있습니다. 가장 신뢰할 수 있는 척도는 실제 실행 시간과 <strong>벤치마크</strong>입니다.",
    "id": "CA-329"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[기출변형] EP.17 핵심",
    "stemHtml": "<strong>배열 처리기(Array Processor)</strong>와 <strong>다중 처리기(Multiprocessor)</strong>의 구조적 차이를 바르게 설명한 것은?",
    "choices": [
      "배열 처리기는 단일 제어장치가 다수 PE를 동기 제어(SIMD)하고, 다중 처리기는 여러 CPU가 독립 동작(MIMD)한다.",
      "배열 처리기는 독립된 제어장치와 지역 메모리를 갖춘 MIMD 구조이고, 다중 처리기는 단일 제어장치 기반의 SIMD 구조이다.",
      "다중 처리기는 하나의 명령어 스트림으로 모든 처리요소를 동기화하고, 배열 처리기는 프로세서마다 별도 운영체제를 실행한다.",
      "배열 처리기는 공유 메모리를 사용할 수 없어 메시지 전달만 지원하며, 다중 처리기는 네트워크 통신만 이용해 데이터를 교환한다."
    ],
    "answer": 0,
    "okMsg": "정확합니다! 배열 처리기 = 단일 CU + 다수 PE(SIMD), 다중 처리기 = 다수 독립 CPU(MIMD)입니다.",
    "explanationHtml": "<strong>배열 처리기</strong>는 1개의 중앙 제어장치(CU) 아래 여러 개의 처리요소(PE: ALU+레지스터+지역메모리)가 동일 명령을 동시 수행합니다(SIMD). <strong>다중 처리기</strong>는 각 프로세서가 자체 제어장치를 가진 완전한 CPU입니다(MIMD).",
    "id": "CA-330"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "펭(Feng)의 분류에서 <strong><code>WSBP</code></strong>(Word-Serial, Bit-Parallel)의 의미와 대표적 예시로 옳은 것은?",
    "choices": [
      "한 번에 하나의 단어를 처리하되 그 단어 내의 모든 비트는 동시에 병렬 처리 (전통적인 일반 단일 CPU)",
      "여러 단어와 여러 비트를 모두 동시에 병렬 처리 (배열 처리기·다중 처리기)",
      "여러 단어를 동시에 처리하되 각 단어의 비트는 직렬로 처리 (연관 처리기)",
      "단어와 비트를 모두 한 번에 하나씩 직렬로 처리 (초기 직렬 컴퓨터)"
    ],
    "answer": 0,
    "okMsg": "정확합니다! 일반적인 32/64비트 단일 CPU는 1워드를 처리하되 32/64비트를 병렬 연산하므로 WSBP입니다.",
    "explanationHtml": "펭(Feng)의 4분류:<br>• <strong>WSBS</strong>: 단어 직렬·비트 직렬<br>• <strong>WSBP</strong>: 단어 직렬·비트 병렬 (일반 단일 CPU)<br>• <strong>WPBS</strong>: 단어 병렬·비트 직렬 (연관 처리기)<br>• <strong>WPBP</strong>: 단어 병렬·비트 병렬 (배열/다중 처리기).",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-331"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "다중처리기 시스템에서 <strong>밀결합(Tightly-Coupled / 공유 기억장치)</strong> 시스템과 <strong>소결합(Loosely-Coupled / 메시지 전달)</strong> 시스템의 비교로 옳은 것은?",
    "choices": [
      "밀결합은 공유 메모리로 고속 통신하지만 경합으로 확장성에 한계가 있고, 소결합은 메시지 전달로 확장성이 높다.",
      "소결합 시스템은 모든 프로세서가 단일 주기억장치와 시스템 버스를 공유하므로 메모리 접근 경합이 매우 심하다.",
      "밀결합 시스템은 프로세서마다 독립된 지역 메모리와 운영체제를 두고 네트워크 패킷 메시지로만 데이터를 교환한다.",
      "밀결합 시스템은 공유 버스 대역폭 제약이 없어 수만 대의 프로세서 노드를 성능 저하 없이 선형적으로 확장한다."
    ],
    "answer": 0,
    "okMsg": "정확합니다! 밀결합(공유메모리)=고속통신·확장성 제한, 소결합(메시지전달)=확장성 우수·통신오버헤드!",
    "explanationHtml": "<strong>공유 기억장치(밀결합)</strong> 시스템은 하나의 주소 공간을 공유해 통신이 빠르고 프로그래밍이 쉽지만 버스·메모리 경합 때문에 프로세서 수 확장에 한계가 있습니다. <strong>메시지 전달(소결합)</strong> 시스템은 각 노드가 독립 메모리를 가져 대규모 확장에 유리합니다.",
    "id": "CA-332"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "<strong>암달의 법칙(Amdahl's Law)</strong>이 병렬처리 시스템 설계에 주는 핵심 교훈은?",
    "choices": [
      "프로그램 내에서 병렬화할 수 없는 순차적(Serial) 부분의 비율이 전체 시스템의 최대 속도향상률 상한을 결정한다.",
      "캐시 용량을 늘리면 병렬화 불가능한 코드도 자동으로 병렬 실행된다.",
      "프로세서 수를 2배로 늘리면 모든 프로그램의 실행 속도가 항상 정확히 2배 빨라진다.",
      "클럭 주파수만 높이면 프로세서 개수는 성능에 전혀 영향을 미치지 않는다."
    ],
    "answer": 0,
    "okMsg": "맞습니다! 순차 영역(1-P)이 남아 있는 한 프로세서를 아무리 늘려도 1/(1-P)배를 넘을 수 없습니다.",
    "explanationHtml": "암달의 법칙 <code>S = 1 / [(1 - P) + P / N]</code>에서 프로세서 수 <code>N → ∞</code>가 되어도 <code>S<sub>max</sub> = 1 / (1 - P)</code>에 수렴합니다. 즉, <strong>순차 영역의 비율(1-P)을 줄이는 것</strong>이 병렬 성능 향상의 핵심입니다.",
    "id": "CA-333"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "병렬처리기의 상호연결망 중 스위치를 통해 통신 경로를 동적으로 설정할 수 있는 <strong>동적 연결망(Dynamic Network)</strong>에 해당하는 것만 묶은 것은?",
    "choices": [
      "트리(Tree), 하이퍼큐브(Hypercube), 완전 연결망",
      "링(Ring), 메쉬(Mesh), 하이퍼큐브(Hypercube)",
      "선형 배열(Linear Array), 2차원 격자(2D Mesh), 트리(Tree)",
      "공유 버스(Shared Bus), 크로스바 스위치(Crossbar Switch), 다단계 연결망(MIN)"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 공유 버스·크로스바·다단계 연결망(오메가망 등)이 대표적인 동적 연결망입니다.",
    "explanationHtml": "<strong>정적 연결망</strong>은 노드 간 물리적 링크가 고정된 링, 메쉬, 트리, 하이퍼큐브 등이고, <strong>동적 연결망</strong>은 스위칭 소자로 경로를 동적 설정하는 <strong>공유 버스, 크로스바 스위치, 다단계 상호연결망(MIN)</strong>입니다.",
    "id": "CA-334"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[하·이론] EP.17 보강",
    "stemHtml": "공유 기억장치 기반의 대칭형 다중처리기(SMP)에서 각 프로세서가 개별 캐시를 가질 때, <strong>동일 메모리 주소의 사본 값이 서로 달라지는 현상</strong>과 이를 해결하기 위해 버스를 감시하는 대표 기법은?",
    "choices": [
      "버스 기아 현상 — 데이지 체인(Daisy Chain)",
      "캐시 일관성(Cache Coherence) 문제 — 스누핑(Snooping) 프로토콜",
      "기억장치 단편화 — 페이징(Paging)",
      "파이프라인 해저드 — 분기 예측(Branch Prediction)"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 공유 버스의 메모리 쓰기 트랜잭션을 각 캐시 제어기가 감시(Snooping)해 일관성을 유지합니다.",
    "explanationHtml": "다중처리기에서 한 프로세서가 자기 캐시의 공유 변수를 수정하면 다른 프로세서의 캐시 사본이 구버전이 되는 <strong>캐시 일관성(Cache Coherence) 문제</strong>가 발생합니다. 이를 해결하기 위해 <strong>스누핑(Snooping, 예: MESI)</strong>이나 디렉터리 프로토콜을 사용합니다.",
    "id": "CA-335"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[중·응용] EP.17 응용",
    "stemHtml": "어떤 프로그램의 전체 실행 시간 중 <strong>80%(P = 0.8)</strong>가 병렬화 가능하고 나머지 <strong>20%</strong>는 반드시 순차적으로 실행되어야 한다. 이 프로그램을 <strong>4개의 프로세서(N = 4)</strong>로 병렬 실행할 때 <strong>암달의 법칙</strong>에 따른 전체 속도향상률(Speedup)은?",
    "choices": [
      "4.0배",
      "2.5배",
      "3.2배",
      "2.0배"
    ],
    "answer": 1,
    "okMsg": "정확합니다! 1 / (0.2 + 0.8/4) = 1 / (0.2 + 0.2) = 1 / 0.4 = 2.5배입니다.",
    "explanationHtml": "암달의 법칙 공식 <code>S = 1 / [(1 - P) + P / N]</code>에 <code>P = 0.8, N = 4</code>를 대입하면:<br><code>S = 1 / (0.2 + 0.8 / 4) = 1 / (0.2 + 0.2) = 1 / 0.4 = 2.5배</code>입니다.",
    "id": "CA-336"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[중·응용] EP.17 응용",
    "stemHtml": "전체 실행 시간 중 <strong>75%(P = 0.75)</strong>를 병렬화할 수 있는 프로그램이 있다. 암달의 법칙에 따라 프로세서 개수를 <strong>무한대(N → ∞)</strong>로 늘릴 때 얻을 수 있는 <strong>이론적 최대 속도향상률</strong>은?",
    "choices": [
      "무한대",
      "5배",
      "3배",
      "4배"
    ],
    "answer": 3,
    "okMsg": "정확합니다! 순차 영역이 25%(0.25)이므로 최대 속도향상률은 1 / 0.25 = 4배를 넘을 수 없습니다.",
    "explanationHtml": "<code>N → ∞</code>이면 <code>P / N → 0</code>이므로 최대 속도향상률은 <code>S<sub>max</sub> = 1 / (1 - P) = 1 / (1 - 0.75) = 1 / 0.25 = 4배</code>입니다.",
    "id": "CA-337"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[중·응용] EP.17 응용",
    "stemHtml": "클럭 주파수가 <strong>2GHz</strong>이고 명령어당 평균 클럭 사이클 수(<strong>CPI</strong>)가 <strong>2.5</strong>인 프로세서의 성능은 몇 <strong>MIPS</strong>인가?",
    "choices": [
      "1,250 MIPS",
      "500 MIPS",
      "800 MIPS",
      "1,000 MIPS"
    ],
    "answer": 2,
    "okMsg": "정확합니다! MIPS = f / (CPI × 10⁶) = 2,000 / 2.5 = 800 MIPS입니다.",
    "explanationHtml": "MIPS 계산 공식은 <code>MIPS = 클럭 주파수(Hz) / (CPI × 10⁶) = 클럭 주파수(MHz) / CPI</code>입니다.<br><code>2GHz = 2,000MHz</code>이므로 <code>2,000 / 2.5 = 800 MIPS</code>입니다.",
    "id": "CA-338"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[상·심화] EP.17 심화",
    "stemHtml": "<strong>N = 16개</strong>의 프로세서를 연결할 때, <strong>(A) 16×16 크로스바 스위치</strong>의 총 스위치 교차점 수와 <strong>(B) 4차원 하이퍼큐브(입방체, 2<sup>4</sup>=16)</strong>의 <code>(노드당 링크 수(차수), 지름, 전체 링크 수)</code>를 바르게 짝지은 것은?",
    "choices": [
      "(A) 256개 / (B) (4, 8, 32)",
      "(A) 128개 / (B) (3, 4, 24)",
      "(A) 64개 / (B) (4, 4, 64)",
      "(A) 256개 / (B) (4, 4, 32)"
    ],
    "answer": 3,
    "okMsg": "완벽합니다! 크로스바는 N²=256, 4차원 하이퍼큐브는 차수=4, 지름=4, 총 링크=(N·log₂N)/2=32개입니다.",
    "explanationHtml": "• <strong>(A) 크로스바 스위치</strong>: <code>N × N = 16 × 16 = 256개</code>의 교차 스위치 필요(비용 <code>O(N²)</code>)<br>• <strong>(B) n차원 하이퍼큐브</strong> (<code>2ⁿ = 16 → n = 4</code>):<br>&nbsp;&nbsp;- 각 노드의 차수 = <code>n = 4</code><br>&nbsp;&nbsp;- 네트워크 지름(최대 홉 수) = <code>n = 4</code><br>&nbsp;&nbsp;- 전체 양방향 링크 수 = <code>(N × n) / 2 = (16 × 4) / 2 = 32개</code>.",
    "id": "CA-339"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[상·심화] EP.17 심화",
    "stemHtml": "클럭 주파수 <strong>3GHz</strong>인 동일 CPU에서 같은 프로그램을 두 컴파일러로 번역해 실행했다.<br>• <strong>컴파일러 A</strong>: 총 명령어 수 10억(10<sup>9</sup>) 개, 평균 CPI = 1.5<br>• <strong>컴파일러 B</strong>: 총 명령어 수 6억(6×10<sup>8</sup>) 개, 평균 CPI = 2.0<br>두 경우의 MIPS와 실제 실행 시간에 대한 분석으로 옳은 것은?",
    "choices": [
      "컴파일러 A가 MIPS(2,000)도 더 높고 실제 프로그램 실행 시간(0.4초)도 컴파일러 B보다 더 짧다.",
      "컴파일러 A가 MIPS(2,000 vs 1,500)는 높지만 실행 시간은 B(0.4초 vs 0.5초)가 짧다.",
      "컴파일러 B가 MIPS(2,000)도 더 높고 실제 프로그램 실행 시간(0.4초)도 컴파일러 A보다 더 짧다.",
      "동일한 3GHz CPU에서 실행했으므로 두 컴파일러의 MIPS는 1,500, 실행 시간은 0.5초로 동일하다."
    ],
    "answer": 1,
    "okMsg": "완벽한 분석입니다! MIPS의 역설(명령어 수를 무시해 A가 높아 보이지만 실제 실행은 B가 0.4초로 더 빠름)을 정확히 계산했습니다.",
    "explanationHtml": "• <strong>컴파일러 A</strong>: <code>MIPS = 3,000 / 1.5 = 2,000 MIPS</code>, 실행 시간 = <code>(10⁹ × 1.5) / (3 × 10⁹) = 0.5초</code><br>• <strong>컴파일러 B</strong>: <code>MIPS = 3,000 / 2.0 = 1,500 MIPS</code>, 실행 시간 = <code>(6 × 10⁸ × 2.0) / (3 × 10⁹) = 0.4초</code>.<br>따라서 <strong>MIPS는 A가 높지만 실제 성능(실행 시간)은 B가 더 우수</strong>합니다.",
    "id": "CA-340"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "2의 보수 표현을 사용하는 ALU의 산술 덧셈 연산과 상태 플래그(C, V)에 대한 설명으로 가장 옳은 것은?",
    "choices": [
      "부호 있는 2의 보수 덧셈에서 오버플로(V)는 MSB로 들어오는 올림수와 나가는 올림수가 다를 때 발생한다.",
      "부호 있는 2의 보수 덧셈에서는 최상위 비트 밖으로 올림수 플래그(C)가 1로 발생하면 곧바로 오버플로로 판정한다.",
      "서로 반대 부호를 가진 두 2의 보수 피연산자를 덧셈할 때도 표현 범위를 초과하여 오버플로(V)가 발생할 수 있다.",
      "상태 플래그 Z(Zero)는 산술 연산 결과의 최상위 부호 비트가 0인 양수 또는 0일 때 1로 세트되는 플래그이다."
    ],
    "answer": 0,
    "okMsg": "부호 있는 2의 보수 오버플로는 V = C_n ⊕ C_(n-1) = 1 (같은 부호끼리 더해 반대 부호가 나올 때)!",
    "explanationHtml": "부호 없는 수의 오버플로는 올림수 플래그 <strong>C</strong>로 판단하지만, 부호 있는 2의 보수 오버플로는 <strong>V = C<sub>n</sub> ⊕ C<sub>n-1</sub></strong>로 판단합니다. 서로 다른 부호의 덧셈에서는 절대 오버플로가 발생하지 않으며, <code>Z</code> 플래그는 연산 결과의 모든 비트가 0일 때 1이 됩니다.",
    "id": "CA-341"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "조합논리회로(MUX·디코더)가 CPU 내부 데이터패스 및 제어장치에서 수행하는 역할로 옳지 <strong>않은</strong> 것은?",
    "choices": [
      "4×1 멀티플렉서(MUX)는 선택선 2비트를 이용해 AND·OR·XOR·NOT 등 4가지 논리 마이크로연산을 선택할 수 있다.",
      "공통 버스 시스템에서 멀티플렉서는 여러 레지스터 중 하나를 선택해 버스에 데이터를 올리는 역할을 한다.",
      "제어단어의 D(목적지) 필드는 디코더를 거쳐 특정 레지스터의 적재(Load) 입력을 활성화한다.",
      "디코더는 플립플롭으로 구성된 순서논리회로이므로 클럭 신호가 없으면 출력이 변하지 않는다."
    ],
    "answer": 3,
    "okMsg": "디코더와 멀티플렉서는 모두 기억 소자가 없는 조합논리회로!",
    "explanationHtml": "디코더(Decoder)와 멀티플렉서(MUX)는 모두 현재 입력만으로 출력이 결정되는 <strong>조합논리회로</strong>입니다. 클럭에 동기화되어 상태를 저장하는 회로는 플립플롭 기반의 <strong>순서논리회로</strong>(레지스터, 카운터 등)입니다.",
    "id": "CA-342"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "명령어 형식(0/1/2/3-주소)과 CPU 내부 구조의 대응 및 트레이드오프에 대한 설명으로 가장 옳은 것은?",
    "choices": [
      "3-주소 명령어는 프로그램 길이가 가장 길어지지만 명령어 자체의 비트 길이는 가장 짧다.",
      "1-주소 명령어는 묵시적 오퍼랜드로 누산기(AC)를 사용하며, 0-주소 명령어는 스택(Stack) 구조를 기반으로 한다.",
      "0-주소 명령어는 모든 연산 명령어가 오퍼랜드 필드를 1개씩 포함해야 하므로 명령어 길이가 길다.",
      "2-주소 명령어는 3-주소 명령어와 달리 원본 오퍼랜드 레지스터의 값이 덮어씌워지지 않고 보존된다."
    ],
    "answer": 1,
    "okMsg": "0-주소=스택(TOS), 1-주소=누산기(AC), 2/3-주소=범용 레지스터!",
    "explanationHtml": "<strong>0-주소</strong>는 스택(<code>ADD</code>, <code>MUL</code> 등은 주소 필드 없음), <strong>1-주소</strong>는 누산기(<code>AC</code>), <strong>2/3-주소</strong>는 범용 레지스터 구조를 사용합니다. 주소 필드가 많을수록 단일 명령어 길이는 길어지지만 전체 프로그램의 명령어 수는 줄어들며, 2-주소 명령어는 결과 저장 시 원본 오퍼랜드 중 하나가 덮어씌워집니다.",
    "id": "CA-343"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "주소지정방식과 명령어 사이클의 기억장치 접근 횟수(명령어 인출 제외, 순수 오퍼랜드 인출 기준)를 바르게 짝지은 것은?",
    "choices": [
      "즉치 주소지정방식 — 1회, 직접 주소지정방식 — 2회",
      "레지스터 주소지정방식 — 1회, 간접 주소지정방식 — 1회",
      "즉치 주소지정방식 — 0회, 직접 주소지정방식 — 1회, 간접 주소지정방식 — 2회",
      "상대 주소지정방식 — 2회, 인덱스 주소지정방식 — 2회"
    ],
    "answer": 2,
    "okMsg": "오퍼랜드 인출 기준: 즉치·레지스터(0회) < 직접·상대·인덱스(1회) < 간접(2회)!",
    "explanationHtml": "명령어 인출 후 오퍼랜드를 얻기 위한 추가 주기억장치 접근 횟수는 <strong>즉치·레지스터 방식 0회</strong>, <strong>직접·상대·인덱스 방식 1회</strong>, <strong>간접 방식 2회</strong>(간접단계 1회 + 실행단계 1회)입니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-344"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "제어장치 구현 방식(하드와이어드 vs 마이크로프로그램)과 CPU 설계 철학(RISC vs CISC)을 연결한 설명으로 옳은 것은?",
    "choices": [
      "하드와이어드 제어는 제어기억장치(ROM)를 사용하므로 명령어 집합 수정이 매우 유연하다.",
      "마이크로프로그램 제어는 조합논리 게이트로 직접 구현되어 하드와이어드 제어보다 동작 속도가 빠르다.",
      "RISC는 명령어가 단순하고 고정 길이를 가지므로 고속의 하드와이어드 제어 방식을 선호한다.",
      "CISC는 명령어 수가 적어 제어기억장치 없이 하드와이어드 제어만으로 설계하는 것이 일반적이다."
    ],
    "answer": 2,
    "okMsg": "RISC = 단순·고정길이 → 고속 하드와이어드 제어, CISC = 복잡·가변길이 → 유연한 마이크로프로그램 제어!",
    "explanationHtml": "<strong>하드와이어드 제어</strong>는 게이트 회로로 직접 구성해 빠르지만 수정이 어려워 단순한 명령어 체계인 <strong>RISC</strong>에 적합합니다. 반면 <strong>마이크로프로그램 제어</strong>는 제어기억장치(ROM)에 마이크로명령어를 저장하므로 복잡한 명령어를 지원하는 <strong>CISC</strong>에 유리합니다.",
    "id": "CA-345"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "명령어 사이클의 <strong>인출(Fetch) 단계</strong>에서 일어나는 마이크로연산 순서와 레지스터 역할로 가장 옳은 것은?",
    "choices": [
      "MAR ← PC → MBR ← M[MAR], PC ← PC + 1 → IR ← MBR",
      "IR ← PC → MAR ← IR → MBR ← M[MAR] → PC ← PC + 1",
      "PC ← MAR → M[MAR] ← MBR → IR ← MBR",
      "MBR ← PC → MAR ← MBR → AC ← M[MAR]"
    ],
    "answer": 0,
    "okMsg": "인출 단계 표준 3단계: MAR←PC → (MBR←M[MAR], PC←PC+1) → IR←MBR!",
    "explanationHtml": "인출 단계는 <code>T0: MAR ← PC</code>(다음 명령어 주소를 주소 레지스터로), <code>T1: MBR ← M[MAR], PC ← PC + 1</code>(명령어 인출과 동시에 PC 증가), <code>T2: IR ← MBR</code>(명령어 레지스터로 적재) 순으로 진행됩니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-346"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "파이프라인 해저드(Hazard) 3종류와 그 대표적인 완화 기법을 올바르게 연결한 것은?",
    "choices": [
      "구조적 해저드 — 분기 예측 / 데이터 해저드 — 하버드 구조 / 제어 해저드 — 포워딩",
      "구조적 해저드 — 명령어·데이터 캐시 분리 / 데이터 해저드 — 포워딩(전방전달) / 제어 해저드 — 분기 예측·지연 분기",
      "구조적 해저드 — 포워딩 / 데이터 해저드 — 지연 분기 / 제어 해저드 — 레지스터 파일 증설",
      "구조적 해저드 — 인터럽트 마스킹 / 데이터 해저드 — DMA / 제어 해저드 — 인터리빙"
    ],
    "answer": 1,
    "okMsg": "구조적=자원분리(I/D 캐시), 데이터=포워딩, 제어=분기예측·지연분기!",
    "explanationHtml": "하드웨어 자원 충돌인 <strong>구조적 해저드</strong>는 명령어/데이터 캐시 분리 등으로, 피연산자 의존성인 <strong>데이터 해저드</strong>는 <strong>포워딩(Forwarding)</strong>으로, 분기 명령어에 의한 <strong>제어 해저드</strong>는 <strong>분기 예측 및 지연 분기</strong>로 완화합니다.",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-347"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "기억장치 계층 구조와 캐시 메모리의 참조 지역성(Locality of Reference)에 대한 설명으로 옳지 <strong>않은</strong> 것은?",
    "choices": [
      "기억장치 계층에서 상위로 갈수록 접근 속도는 빨라지고 비트당 단가는 높아지며 용량은 작아진다.",
      "시간적 지역성(Temporal Locality)은 최근에 참조된 데이터나 명령어가 가까운 미래에 다시 참조될 가능성이 높다는 성질이다.",
      "공간적 지역성(Spatial Locality)은 참조된 주소와 인접한 주소의 데이터가 곧 참조될 가능성이 높다는 성질로, 블록(라인) 단위 인출의 근거가 된다.",
      "참조 지역성이 낮을수록 캐시 적중률이 높아져 평균 기억장치 접근 시간(AMAT)이 감소한다."
    ],
    "answer": 3,
    "okMsg": "참조 지역성이 높을수록 캐시 적중률이 올라가고 AMAT이 줄어든다!",
    "explanationHtml": "캐시 메모리는 프로그램의 <strong>시간적 지역성</strong>(반복문 등)과 <strong>공간적 지역성</strong>(배열 순차 접근 등)이 높을수록 적중률이 극대화되어 평균 접근 시간이 줄어듭니다. 지역성이 낮으면 캐시 미스가 빈발합니다.",
    "explainDiagram": "ca_mem_hierarchy",
    "id": "CA-348"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "입출력(I/O) 제어 방식의 발전 과정을 CPU 개입도가 <strong>높은 순서에서 낮은 순서</strong>로 바르게 나열하고 특징을 설명한 것은?",
    "choices": [
      "프로그램 I/O → 인터럽트 I/O → DMA → I/O 채널 (채널은 자체 명령어를 실행하는 전용 I/O 프로세서다)",
      "DMA → 인터럽트 I/O → 프로그램 I/O → I/O 채널 (DMA는 폴링 방식으로 CPU가 매 바이트를 복사한다)",
      "인터럽트 I/O → 프로그램 I/O → I/O 채널 → DMA (프로그램 I/O는 비동기 인터럽트로 CPU 낭비가 없다)",
      "I/O 채널 → DMA → 인터럽트 I/O → 프로그램 I/O (프로그램 I/O가 대용량 블록 전송에 가장 효율적이다)"
    ],
    "answer": 0,
    "okMsg": "CPU 개입도: 프로그램 I/O(폴링) > 인터럽트 I/O > DMA(블록 직접전송) > I/O 채널(전용 프로세서)!",
    "explanationHtml": "<strong>프로그램 I/O</strong>는 CPU가 상태 플래그를 계속 검사(폴링)해 가장 개입도가 높고, <strong>인터럽트 I/O</strong>는 준비 시에만 개입합니다. <strong>DMA</strong>는 CPU 개입 없이 메모리-I/O 간 블록을 직접 전송하며, <strong>I/O 채널</strong>은 자체 채널 프로그램을 수행해 CPU 부담을 최소화합니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-349"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[하·이론] EP.18 종합",
    "stemHtml": "플린(Flynn)의 컴퓨터 구조 분류 중 명령어 스트림과 데이터 스트림의 조합으로 옳은 것은?",
    "choices": [
      "SISD — 다중코어 병렬 프로세서(대칭형 다중처리)의 대표적 구조다.",
      "SIMD — 단일 명령어 스트림으로 다수의 데이터 요소에 동일한 연산을 동시에 수행한다(벡터·배열 프로세서).",
      "MISD — 현대 상용 GPU와 멀티코어 CPU에서 가장 널리 채택되는 범용 구조다.",
      "MIMD — 모든 처리기(PE)가 하나의 제어장치에서 브로드캐스트된 동일 명령어만 동기 실행한다."
    ],
    "answer": 1,
    "okMsg": "SIMD = 단일 명령어 × 다수 데이터(벡터/배열 프로세서), MIMD = 다수 명령어 × 다수 데이터(멀티코어)!",
    "explanationHtml": "<strong>SISD</strong>는 전통적 단일 폰 노이만 컴퓨터, <strong>SIMD</strong>는 단일 명령어로 여러 데이터를 동시 처리하는 벡터·배열 프로세서, <strong>MIMD</strong>는 독립 제어장치를 갖춘 다중프로세서·멀티코어 구조입니다. MISD는 실용적 상용 사례가 거의 없습니다.",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-350"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[중·응용] EP.18 종합응용",
    "stemHtml": "1워드=1주소인 컴퓨터에서 <code>PC = 200</code>이며, 기억장치 내용이 <code>M[200] = (LOAD, 간접비트 I=1, 주소부=300)</code>, <code>M[300] = 450</code>, <code>M[450] = 777</code>이다. 이 명령어의 인출·간접·실행 단계가 모두 완료된 직후 <code>(PC, 유효주소 EA, AC)</code>의 값은?",
    "choices": [
      "(200, 300, 450)",
      "(201, 300, 450)",
      "(201, 450, 777)",
      "(202, 450, 777)"
    ],
    "answer": 2,
    "okMsg": "인출 시 PC←201, 간접단계에서 EA←M[300]=450, 실행단계에서 AC←M[450]=777!",
    "explanationHtml": "① <strong>인출 단계</strong>: <code>M[200]</code>을 인출하고 <code>PC ← 200 + 1 = 201</code>.<br>② <strong>간접 단계</strong>: <code>I = 1</code>이므로 <code>M[300]</code>을 읽어 유효주소 <code>EA = 450</code>을 획득.<br>③ <strong>실행 단계</strong>: <code>LOAD</code> 연산으로 <code>AC ← M[450] = 777</code>을 적재합니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-351"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[중·응용] EP.18 종합응용",
    "stemHtml": "범용 레지스터 16개(<code>A</code>, <code>B</code>, <code>D</code> 필드), ALU 연산 16종(<code>F</code> 필드), 시프터 4종(<code>H</code> 필드)으로 구성된 CPU의 제어단어 비트 수와, 여기에 분기조건 2비트 및 제어기억장치(128워드) 다음주소 필드를 합친 마이크로프로그램 ROM의 총 용량(비트)은?",
    "choices": [
      "제어단어 16비트, ROM 총 용량 3,200비트(128×25)",
      "제어단어 18비트, ROM 총 용량 3,456비트(128×27)",
      "제어단어 18비트, ROM 총 용량 3,584비트(128×28)",
      "제어단어 20비트, ROM 총 용량 3,712비트(128×29)"
    ],
    "answer": 1,
    "okMsg": "A(4)+B(4)+D(4)+F(4)+H(2)=18비트! + BR(2) + NextAddr(7) = 27비트 → 128×27 = 3,456비트!",
    "explanationHtml": "레지스터 16개는 각 <code>log<sub>2</sub>(16) = 4</code>비트이므로 <code>A+B+D = 12</code>비트, <code>F = 4</code>비트, <code>H = log<sub>2</sub>(4) = 2</code>비트 → 제어단어는 <strong>18비트</strong>입니다. 제어기억장치 128워드의 주소 필드는 <code>log<sub>2</sub>(128) = 7</code>비트이므로 마이크로명령어 폭은 <code>18 + 2 + 7 = 27</code>비트, 총 용량은 <code>128 × 27 = 3,456</code>비트입니다.",
    "id": "CA-352"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[중·응용] EP.18 종합응용",
    "stemHtml": "8비트 2의 보수 레지스터에 <code>R1 = 0110 0100<sub>(2)</sub></code>(+100), <code>R2 = 1011 1010<sub>(2)</sub></code>(-70)이 저장되어 있다. 마이크로연산 <code>R0 ← R1 + R2' + 1</code>을 수행한 결과 <code>R0</code>(16진수)와 상태 플래그 <code>(C, V, S, Z)</code>의 값은?",
    "choices": [
      "0xAA, (C=0, V=1, S=1, Z=0)",
      "0xAA, (C=1, V=0, S=1, Z=0)",
      "0x1E, (C=1, V=0, S=0, Z=0)",
      "0xA9, (C=0, V=1, S=1, Z=0)"
    ],
    "answer": 0,
    "okMsg": "R2'+1 = +70(0100 0110), 100+70 = 170 = 0xAA(1010 1010)! MSB 올림수 C_in=1, C_out=0 → C=0, V=1, S=1, Z=0!",
    "explanationHtml": "<code>R2' + 1</code>은 <code>R2</code>(-70)의 2의 보수인 <code>+70 = 0100 0110<sub>(2)</sub></code>입니다. <code>0110 0100 + 0100 0110 = 1010 1010<sub>(2)</sub> = 0xAA</code>이며, 비트 6에서 비트 7(MSB)로 올림수 <code>1</code>이 전달되고 MSB 출력 올림수는 <code>0</code>이므로 <code>C = 0</code>, <code>V = 1 ⊕ 0 = 1</code>(양수+양수=음수 오버플로), <code>S = 1</code>, <code>Z = 0</code>입니다.",
    "id": "CA-353"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[중·응용] EP.18 종합응용",
    "stemHtml": "각 단계 소요 시간이 10ns인 4단계 파이프라인 프로세서에서 해저드 없이 100개의 명령어를 실행할 때, 총 실행 시간과 비파이프라인 대비 속도향상률(Speedup)은?",
    "choices": [
      "1,000ns, 4.00배",
      "1,030ns, 약 3.60배",
      "1,040ns, 약 3.85배",
      "1,030ns, 약 3.88배"
    ],
    "answer": 3,
    "okMsg": "파이프라인 시간 = (4 + 100 - 1) × 10ns = 1,030ns, 속도향상률 = 4,000 / 1,030 ≈ 3.88배!",
    "explanationHtml": "비파이프라인 실행 시간은 <code>k × n × τ = 4 × 100 × 10 = 4,000ns</code>, 파이프라인 실행 시간은 <code>(k + n - 1) × τ = (4 + 100 - 1) × 10 = 1,030ns</code>입니다. 따라서 속도향상률은 <code>4,000 / 1,030 ≈ 3.88배</code>입니다.",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-354"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[중·응용] EP.18 종합응용",
    "stemHtml": "바이트 주소지정 방식의 64KB 주기억장치(주소 16비트)에 데이터 용량 2KB, 블록 크기 32B인 <strong>직접 사상(Direct Mapping)</strong> 캐시를 연결하였다. 주소의 <code>(Tag, Index, Offset)</code> 비트 분할과, 캐시 적중률 90%·적중 시 5ns·미스 시 총 85ns일 때의 평균 메모리 접근 시간(AMAT)은?",
    "choices": [
      "(5, 6, 5)비트, AMAT = 18ns",
      "(6, 5, 5)비트, AMAT = 13ns",
      "(5, 6, 5)비트, AMAT = 13ns",
      "(4, 7, 5)비트, AMAT = 13ns"
    ],
    "answer": 2,
    "okMsg": "Offset=5(32B), 라인=2048/32=64 → Index=6, Tag=16-6-5=5! AMAT = 0.9×5 + 0.1×85 = 13ns!",
    "explanationHtml": "블록 크기 32B → <code>Offset = log<sub>2</sub>(32) = 5</code>비트. 캐시 라인 수 = <code>2048 / 32 = 64</code> → <code>Index = log<sub>2</sub>(64) = 6</code>비트. <code>Tag = 16 - 6 - 5 = 5</code>비트입니다. AMAT은 <code>0.9 × 5 + 0.1 × 85 = 4.5 + 8.5 = 13ns</code>입니다.",
    "explainDiagram": "ca_cache_map",
    "id": "CA-355"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[중·응용] EP.18 종합응용",
    "stemHtml": "전체 실행 시간의 80%를 병렬화할 수 있는 프로그램에 암달의 법칙(Amdahl's Law)을 적용할 때, 4개의 프로세서를 사용했을 때의 속도향상률과 프로세서 수를 무한대(∞)로 늘렸을 때의 이론적 최대 속도향상률은?",
    "choices": [
      "4코어: 2.0배, 무한대: 4.0배",
      "4코어: 2.5배, 무한대: 4.0배",
      "4코어: 3.2배, 무한대: 5.0배",
      "4코어: 2.5배, 무한대: 5.0배"
    ],
    "answer": 3,
    "okMsg": "S(4) = 1 / (0.2 + 0.8/4) = 1 / 0.4 = 2.5배, S(∞) = 1 / 0.2 = 5.0배!",
    "explanationHtml": "직렬 비율 <code>s = 0.2</code>, 병렬 비율 <code>p = 0.8</code>이므로 <code>S(4) = 1 / (0.2 + 0.8/4) = 1 / 0.4 = 2.5배</code>입니다. 프로세서를 무한대로 늘려도 직렬 구간 20%는 줄지 않으므로 최대 한계는 <code>1 / 0.2 = 5.0배</code>입니다.",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-356"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[상·심화] EP.18 종합심화",
    "stemHtml": "32비트 가상주소, 256MB 물리메모리(28비트 물리주소), 페이지 크기 4KB인 페이징 시스템에 대한 분석으로 가장 옳은 것은?",
    "choices": [
      "가상 페이지 번호(VPN)는 20비트, 물리 프레임 번호(PFN)는 16비트이며, 페이지 크기를 8KB로 2배 키우면 페이지 테이블 엔트리 수는 절반으로 줄지만 내부 단편화는 증가한다.",
      "가상 페이지 번호(VPN)는 16비트, 물리 프레임 번호(PFN)는 20비트이며, 주소 변환 시 페이지 오프셋 12비트도 함께 재매핑된다.",
      "페이지 크기를 4KB에서 8KB로 키우면 페이지 테이블 엔트리 수는 2배로 증가하고 외부 단편화가 심화된다.",
      "가상 페이지 번호(VPN)는 20비트, 물리 프레임 번호(PFN)는 16비트이며, 페이지 크기를 8KB로 키워도 페이지 테이블 엔트리 수는 220개로 동일하다."
    ],
    "answer": 0,
    "okMsg": "VPN=32-12=20비트, PFN=28-12=16비트! 페이지 2배(8KB) → 엔트리 수 절반(2^19), 내부 단편화 증가!",
    "explanationHtml": "페이지 크기 <code>4KB = 2<sup>12</sup>B</code>이므로 오프셋은 12비트(주소 변환 시 불변)입니다. 따라서 <code>VPN = 32 - 12 = 20</code>비트(엔트리 <code>2<sup>20</sup></code>개), <code>PFN = 28 - 12 = 16</code>비트입니다. 페이지를 8KB(<code>2<sup>13</sup>B</code>)로 키우면 <code>VPN = 19</code>비트가 되어 테이블 엔트리 수는 절반으로 줄지만, 마지막 페이지의 낭비 공간인 <strong>내부 단편화</strong>는 커집니다.",
    "id": "CA-357"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[상·심화] EP.18 종합심화",
    "stemHtml": "이상적 CPI가 <code>1.0</code>인 5단계 RISC 파이프라인에서 전체 명령어의 20%가 조건분기(예측 실패율 25%, 실패 시 페널티 2클럭), 30%가 Load 명령어(이 중 50%가 직후 명령어와 Load-Use 해저드 발생, 포워딩 적용 시 스톨 1클럭)이다. 이 프로세서의 실효 CPI는?",
    "choices": [
      "1.15",
      "1.20",
      "1.25",
      "1.40"
    ],
    "answer": 2,
    "okMsg": "실효 CPI = 1.0 + (0.20×0.25×2) + (0.30×0.50×1) = 1.0 + 0.10 + 0.15 = 1.25!",
    "explanationHtml": "① 분기 스톨 기여분 = <code>0.20 × 0.25 × 2 = 0.10</code>클럭.<br>② Load-Use 스톨 기여분 = <code>0.30 × 0.50 × 1 = 0.15</code>클럭.<br>③ 실효 CPI = <code>1.0 + 0.10 + 0.15 = 1.25</code>입니다.",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-358"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[상·심화] EP.18 종합심화",
    "stemHtml": "시스템 메모리 버스의 최대 처리량이 초당 2,000,000워드(1워드=4B, 즉 8MB/s)인 컴퓨터에서 DMA 컨트롤러가 <strong>1.6MB/s</strong> 속도로 사이클 스틸링 전송을 수행하고 있다. DMA가 없을 때 매 사이클 메모리에 접근하며 <strong>10초</strong> 걸리던 CPU 프로그램이 DMA 동작 중 완료되는 데 걸리는 총 시간은?",
    "choices": [
      "11.6초",
      "12.0초",
      "14.0초",
      "12.5초"
    ],
    "answer": 3,
    "okMsg": "DMA가 버스의 20%(1.6/8)를 점유 → CPU 가용 대역폭은 80% → 10 / 0.8 = 12.5초! (12.0초 함정 주의!)",
    "explanationHtml": "DMA는 초당 <code>1,600,000 / 4 = 400,000</code>워드를 전송하므로 전체 버스 사이클의 <code>400,000 / 2,000,000 = 20%</code>를 훔칩니다. CPU는 남은 <strong>80%</strong>의 사이클만 사용할 수 있으므로, 완료 시간은 <code>10 × 1.2 = 12초</code>가 아니라 <code>10 / 0.8 = 12.5초</code>가 됩니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-359"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[상·심화] EP.18 종합심화",
    "stemHtml": "총 4개의 캐시 라인을 가진 <strong>2-웨이 집합연관(Set-Associative) 캐시</strong>(세트 2개, 블록 크기 16B, LRU 교체 정책)가 처음에 비어 있다. 바이트 주소 <code>0x00 → 0x20 → 0x40 → 0x00 → 0x20</code>을 순차 접근할 때, 총 5회 접근 중 캐시 적중(Hit) 횟수와 미스(Miss) 횟수는?",
    "choices": [
      "적중 2회, 미스 3회",
      "적중 0회, 미스 5회",
      "적중 3회, 미스 2회",
      "적중 1회, 미스 4회"
    ],
    "answer": 1,
    "okMsg": "블록 번호 0, 2, 4가 모두 Set 0(짝수)에 몰려 2-웨이 LRU에서 매번 축출 → 적중 0회, 미스 5회(스래싱)!",
    "explanationHtml": "블록 크기가 16B(<code>0x10</code>)이므로 접근 블록 번호는 <code>0, 2, 4, 0, 2</code>입니다. 세트 번호는 <code>블록번호 mod 2</code>이므로 3개 블록 모두 <strong>Set 0</strong>으로 매핑됩니다. 2-웨이 LRU 추적: <code>[0](M) → [0,2](M) → [2,4](M, 0축출) → [4,0](M, 2축출) → [0,2](M, 4축출)</code>로 <strong>적중 0회, 미스 5회</strong>의 충돌 스래싱이 발생합니다.",
    "explainDiagram": "ca_cache_map",
    "id": "CA-360"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.06+EP.12",
    "stemHtml": "<code>LOAD</code> 명령어를 (가) 즉치, (나) 직접, (다) 간접 주소지정방식으로 실행할 때, <strong>명령어 인출(Fetch) 단계를 포함한</strong> 총 주기억장치 접근 횟수를 순서대로 바르게 나타낸 것은?",
    "choices": [
      "즉치 0회, 직접 1회, 간접 2회",
      "즉치 1회, 직접 2회, 간접 3회",
      "즉치 1회, 직접 1회, 간접 2회",
      "즉치 2회, 직접 2회, 간접 4회"
    ],
    "answer": 1,
    "okMsg": "인출(1회) 포함! 즉치=1+0=1회, 직접=1+1=2회, 간접=1+1(간접단계)+1(실행)=3회!",
    "explanationHtml": "모든 방식은 <strong>인출 단계에서 1회</strong> 주기억장치에 접근합니다. 이후 즉치는 오퍼랜드가 명령어 안에 있어 0회(총 1회), 직접은 실행 단계에서 1회(총 2회), 간접은 <strong>간접 단계(<code>MBR ← M[MAR]</code>) 1회 + 실행 단계 1회</strong>로 총 <strong>3회</strong> 접근합니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-361"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.04+EP.13",
    "stemHtml": "0/1/2/3-주소 가변 길이 명령어를 혼용하는 CISC와 비교하여, RISC가 <strong>고정 길이(예: 32비트) 및 Load/Store(레지스터-레지스터) 명령어 형식</strong>을 채택함으로써 파이프라인에서 얻는 핵심 이점으로 가장 옳은 것은?",
    "choices": [
      "명령어 인출(IF)과 해독(ID) 단계의 지연 시간이 일정해져 파이프라인 클럭 주기를 단축하고 단계 간 균형을 맞추기 쉽다.",
      "단일 명령어가 복잡한 메모리-메모리 연산을 한 번에 처리하므로 컴파일러의 최적화가 전혀 필요 없다.",
      "프로그램의 총 명령어 개수(코드 크기)가 CISC보다 항상 절반 이하로 줄어든다.",
      "데이터 해저드와 제어 해저드가 원천적으로 사라져 포워딩이나 분기 예측이 불필요하다."
    ],
    "answer": 0,
    "okMsg": "고정 길이 + 단순 형식 = IF/ID 단계 균일화 → 파이프라인 효율 극대화!",
    "explanationHtml": "가변 길이 명령어는 다음 명령어 시작 주소를 해독 전까지 알기 어렵고 단계별 실행 시간이 불균일해 파이프라인 효율이 떨어집니다. RISC는 고정 길이와 Load/Store 구조로 각 단계 지연을 균일화해 <strong>높은 파이프라인 처리율</strong>을 달성합니다(대신 코드 크기는 커질 수 있으며 해저드 대응은 여전히 필요합니다).",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-362"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.03+EP.08+EP.09",
    "stemHtml": "4×1 MUX로 구현한 4종 논리연산과 8종 산술연산을 합쳐 총 12종 ALU 연산을 지원하는 CPU에서 제어단어 <code>F</code> 필드의 최소 비트 수와, 4비트 2의 보수 <code>R1 = 0101<sub>(2)</sub></code>(+5), <code>R2 = 1011<sub>(2)</sub></code>(-5)에 대해 <code>R0 ← R1 + R2' + 1</code>을 수행한 결과 <code>(R0, C, V)</code>는?",
    "choices": [
      "F=3비트, R0=1010, C=0, V=1",
      "F=4비트, R0=1010, C=1, V=0",
      "F=4비트, R0=1010, C=0, V=1",
      "F=4비트, R0=0000, C=1, V=0"
    ],
    "answer": 2,
    "okMsg": "12종 연산 → F=4비트(2^3<12≤2^4)! +5 - (-5) = +10 = 1010(4비트 오버플로: C=0, V=1)!",
    "explanationHtml": "12종 연산을 구분하려면 <code>⌈log<sub>2</sub>(12)⌉ = 4</code>비트가 필요합니다. <code>R2 = 1011</code>(-5)의 2의 보수 <code>R2' + 1 = 0101</code>(+5)이므로 <code>0101 + 0101 = 1010</code>(-6)이 됩니다. 비트 2→3 올림수 1, 비트 3 출력 올림수 0이므로 <code>C = 0</code>, <code>V = 1 ⊕ 0 = 1</code>입니다.",
    "id": "CA-363"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.09+EP.10",
    "stemHtml": "범용 레지스터 8개(<code>A, B, D</code> 각 3비트), <code>F</code>(5비트), <code>H</code>(2비트), 분기조건(2비트), 기타제어(2비트), 제어기억장치 64워드(다음주소 6비트)로 구성된 <code>64×26</code>비트 마이크로프로그램 ROM이 있다. 레지스터를 <strong>16개</strong>로, 제어기억장치를 <strong>256워드</strong>로 확장할 때 새로운 ROM 용량은?",
    "choices": [
      "256 × 28비트 (7,168비트)",
      "256 × 29비트 (7,424비트)",
      "256 × 32비트 (8,192비트)",
      "256 × 31비트 (7,936비트)"
    ],
    "answer": 3,
    "okMsg": "레지스터 8→16(+1비트×3필드=+3), ROM 64→256(주소 6→8비트=+2) → 폭 26+5=31비트 → 256×31 = 7,936비트!",
    "explanationHtml": "레지스터가 8개에서 16개로 늘면 <code>A, B, D</code> 필드가 각각 3→4비트로 <strong>총 +3비트</strong> 증가합니다. 제어기억장치가 64워드에서 256워드로 늘면 다음주소 필드가 6→8비트로 <strong>+2비트</strong> 증가합니다. 따라서 워드 폭은 <code>26 + 3 + 2 = 31</code>비트, 총 용량은 <code>256 × 31 = 7,936</code>비트입니다.",
    "id": "CA-364"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.11+EP.13",
    "stemHtml": "제어장치 설계 방식(EP.11)과 명령어 집합 아키텍처(EP.13)의 상호 관계를 설명한 내용 중 옳지 <strong>않은</strong> 것은?",
    "choices": [
      "CISC는 가변 길이·다수 주소지정방식을 지원하기 위해 제어기억장치(ROM) 기반의 마이크로프로그램 제어를 주로 사용한다.",
      "RISC는 단일 클럭 실행과 고속 파이프라이닝을 위해 조합논리 회로 기반의 하드와이어드 제어를 주로 사용한다.",
      "마이크로프로그램 제어는 제어기억장치에서 마이크로명령어를 인출하는 시간이 추가되므로 하드와이어드 제어보다 고속 클럭 구현에 불리하다.",
      "하드와이어드 제어는 제어기억장치의 펌웨어만 교체하면 새로운 복합 명령어를 손쉽게 추가할 수 있어 CISC 확장에 가장 적합하다."
    ],
    "answer": 3,
    "okMsg": "펌웨어(ROM) 교체로 명령어 추가가 쉬운 것은 마이크로프로그램 제어! 하드와이어드는 배선/회로 재설계가 필요!",
    "explanationHtml": "<strong>하드와이어드 제어</strong>는 물리적 논리게이트 회로로 고정되어 있어 명령어를 추가·변경하려면 하드웨어 자체를 재설계해야 합니다. ROM 내용 교체만으로 제어 논리를 수정할 수 있는 것은 <strong>마이크로프로그램 제어</strong>의 장점입니다.",
    "id": "CA-365"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.12+EP.14",
    "stemHtml": "바이트 주소지정 컴퓨터의 프로그램 카운터(<code>PC</code>) 크기가 <strong>20비트</strong>일 때, 이 CPU가 직접 주소지정할 수 있는 최대 주기억장치 용량과 여기에 데이터 크기 4KB·블록 크기 16B인 직접 사상 캐시를 연결했을 때의 <code>(Tag, Index, Offset)</code> 비트 수는?",
    "choices": [
      "1MB, (8, 8, 4)비트",
      "1MB, (7, 9, 4)비트",
      "2MB, (8, 8, 4)비트",
      "512KB, (8, 7, 5)비트"
    ],
    "answer": 0,
    "okMsg": "2^20 B = 1MB! Offset=4(16B), 라인=4096/16=256 → Index=8, Tag=20-8-4=8!",
    "explanationHtml": "<code>PC</code>가 20비트이므로 최대 주소 공간은 <code>2<sup>20</sup>B = 1MB</code>입니다. 블록 크기 16B → <code>Offset = 4</code>비트, 캐시 라인 수 = <code>4096 / 16 = 256</code> → <code>Index = log<sub>2</sub>(256) = 8</code>비트, <code>Tag = 20 - 8 - 4 = 8</code>비트입니다.",
    "explainDiagram": "ca_cache_map",
    "id": "CA-366"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.13+EP.14",
    "stemHtml": "기본 CPI가 <code>1.0</code>인 파이프라인 CPU에서 명령어당 평균 메모리 접근 횟수는 <code>1.4회</code>, 캐시 미스율은 <code>5%</code>이다. 4-웨이 <strong>메모리 인터리빙</strong>을 도입해 캐시 미스 페널티를 20클럭에서 10클럭으로 절반 단축했을 때, 도입 후 실효 CPI와 도입 전 대비 속도향상률은?",
    "choices": [
      "실효 CPI = 1.35, 속도향상 약 1.78배",
      "실효 CPI = 1.70, 속도향상 약 1.41배",
      "실효 CPI = 1.70, 속도향상 약 2.00배",
      "실효 CPI = 1.50, 속도향상 약 1.60배"
    ],
    "answer": 1,
    "okMsg": "도입 전 CPI = 1 + 1.4×0.05×20 = 2.40, 도입 후 CPI = 1 + 1.4×0.05×10 = 1.70 → 2.40/1.70 ≈ 1.41배!",
    "explanationHtml": "① 도입 전: <code>CPI<sub>before</sub> = 1.0 + 1.4 × 0.05 × 20 = 2.40</code>.<br>② 도입 후: <code>CPI<sub>after</sub> = 1.0 + 1.4 × 0.05 × 10 = 1.70</code>.<br>③ 속도향상률 = <code>2.40 / 1.70 ≈ 1.41배</code>입니다.",
    "explainDiagram": "ca_mem_hierarchy",
    "id": "CA-367"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.12+EP.15+EP.16",
    "stemHtml": "DMA의 <strong>사이클 스틸링(Cycle Stealing)</strong>, <strong>데이지체인 버스 중재</strong>, 그리고 <strong>CPU 명령어 사이클</strong>의 동작 시점을 종합 비교한 설명으로 가장 옳은 것은?",
    "choices": [
      "사이클 스틸링은 인터럽트 사이클과 마찬가지로 CPU가 현재 실행 중인 명령어를 완전히 끝낸 뒤에만 버스 사용권을 넘겨받는다.",
      "데이지체인 버스 중재에서는 CPU와 중재기에서 물리적으로 가장 멀리 떨어진 장치가 가장 높은 버스 사용 우선순위를 부여받는다.",
      "DMA가 중재로 버스를 얻어 명령어 완료를 기다리지 않고 유휴·메모리 사이클 종료 시점에 1워드씩 가로채 전송한다.",
      "DMA 블록 전송 중에도 모든 데이터 워드는 CPU의 누산기(AC)와 메모리 버퍼 레지스터(MBR)를 경유해 주기억장치로 이동한다."
    ],
    "answer": 2,
    "okMsg": "인터럽트는 명령어 사이클 끝에서, DMA 사이클 스틸링은 버스(메모리) 사이클 단위로 CPU 레지스터를 거치지 않고 직접 전송!",
    "explanationHtml": "<strong>인터럽트</strong>는 명령어 사이클 종료 시점에 검사되지만, <strong>DMA 사이클 스틸링</strong>은 메모리(버스) 사이클 단위로 버스를 1사이클씩 가로채 CPU 레지스터를 거치지 않고 직접 전송합니다. 또한 데이지체인에서는 <strong>물리적으로 가장 가까운 장치</strong>가 최우선순위를 갖습니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-368"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.13+EP.17",
    "stemHtml": "단계당 클럭 주기가 <code>5ns</code>인 4단계 파이프라인에서 해저드 없이 12개의 명령어를 실행할 때의 속도향상률과, 플린(Flynn) 분류에서 단일 명령어 스트림으로 다수 데이터에 동일 연산을 병렬 수행하는 구조의 명칭을 바르게 짝지은 것은?",
    "choices": [
      "3.0배, SISD",
      "3.2배, SIMD",
      "3.2배, MIMD",
      "4.0배, SIMD"
    ],
    "answer": 1,
    "okMsg": "비파이프라인 4×12×5=240ns, 파이프라인 (4+12-1)×5=75ns → 240/75 = 3.2배! 단일명령·다수데이터 = SIMD!",
    "explanationHtml": "비파이프라인 시간은 <code>4 × 12 × 5 = 240ns</code>, 파이프라인 시간은 <code>(4 + 12 - 1) × 5 = 75ns</code>이므로 속도향상률은 <code>240 / 75 = 3.2배</code>입니다. 단일 명령어로 여러 데이터를 동시 처리하는 구조는 <strong>SIMD</strong>입니다.",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-369"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.14+EP.15+EP.16",
    "stemHtml": "컴퓨터 시스템 내부의 속도 격차를 해소하는 아키텍처 기법들을 계층별로 바르게 연결한 것은?",
    "choices": [
      "CPU-주기억장치 속도차: 캐시(SRAM)·인터리빙 / CPU-주변장치 속도·형식차: I/O 인터페이스(버퍼)·DMA·채널",
      "CPU-주기억장치 속도차: 폴링·데이지체인 / CPU-주변장치 속도·형식차: 가상메모리 TLB·직접 사상 캐시",
      "CPU-주기억장치 속도차: DMA 사이클 스틸링 / CPU-주변장치 속도·형식차: 레지스터 파일·포워딩",
      "CPU-주기억장치 속도차: I/O 채널 / CPU-주변장치 속도·형식차: 제어기억장치(ROM)·하드와이어드 제어"
    ],
    "answer": 0,
    "okMsg": "CPU↔주기억장치 병목은 캐시·인터리빙, CPU↔주변장치 속도·신호 격차는 I/O 인터페이스·DMA·채널!",
    "explanationHtml": "전자식 고속 장치인 CPU와 주기억장치(DRAM) 사이의 속도 차이는 <strong>캐시 메모리와 복수모듈 인터리빙</strong>으로 완화하고, 기계적·저속 주변장치와의 속도 및 데이터 형식 차이는 <strong>I/O 인터페이스(버퍼 레지스터)와 DMA/채널</strong>로 해결합니다.",
    "explainDiagram": "ca_mem_hierarchy",
    "id": "CA-370"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.04+EP.05+EP.06",
    "stemHtml": "수식 <code>X = (A + B) * (C - D)</code>를 <strong>0-주소 스택 기계</strong> 명령어(<code>PUSH</code>, <code>POP</code>, <code>ADD</code>, <code>SUB</code>, <code>MUL</code>)로 번역해 왼쪽부터 순서대로 실행할 때, 필요한 총 명령어 수와 실행 도중 스택에 동시에 쌓이는 <strong>최대 원소 개수(최대 깊이)</strong>는?",
    "choices": [
      "총 7개 명령어, 최대 깊이 2",
      "총 8개 명령어, 최대 깊이 2",
      "총 8개 명령어, 최대 깊이 3",
      "총 9개 명령어, 최대 깊이 4"
    ],
    "answer": 2,
    "okMsg": "PUSH A, PUSH B, ADD(깊이1), PUSH C(깊이2), PUSH D(깊이3!), SUB(깊이2), MUL(깊이1), POP X(깊이0) → 8개, 최대 3!",
    "explanationHtml": "후위 표기식 <code>A B + C D - *</code>에 따라 <code>PUSH A</code>(1) → <code>PUSH B</code>(2) → <code>ADD</code>(1) → <code>PUSH C</code>(2) → <code>PUSH D</code>(<strong>3</strong>) → <code>SUB</code>(2) → <code>MUL</code>(1) → <code>POP X</code>(0)로 총 <strong>8개 명령어</strong>가 필요하며, <code>PUSH D</code> 직후 스택 최대 깊이는 <strong>3</strong>입니다.",
    "id": "CA-371"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.02+EP.08",
    "stemHtml": "8비트 2의 보수 레지스터 <code>R1 = 1110 1000<sub>(2)</sub></code>(-24)에 대해 (가) <strong>산술 우측 시프트(ashr) 2회</strong>를 수행한 결과(부호 있는 10진수)와 (나) <strong>논리 우측 시프트(shr) 2회</strong>를 수행한 결과(부호 없는 10진수)를 바르게 짝지은 것은?",
    "choices": [
      "(가) +58, (나) -6",
      "(가) -12, (나) +58",
      "(가) -6, (나) +122",
      "(가) -6, (나) +58"
    ],
    "answer": 3,
    "okMsg": "ashr 2회: 부호비트 1 유지 → 1111 1010(-6, -24÷4)! shr 2회: 0 채움 → 0011 1010(+58)!",
    "explanationHtml": "① <strong>산술 우측 시프트(ashr)</strong> 2회는 MSB 부호비트 <code>1</code>을 유지하며 이동하므로 <code>1111 1010<sub>(2)</sub> = -6</code>(<code>-24 / 4</code>)이 됩니다.<br>② <strong>논리 우측 시프트(shr)</strong> 2회는 왼쪽을 <code>0</code>으로 채우므로 <code>0011 1010<sub>(2)</sub> = 32 + 16 + 8 + 2 = +58</code>이 됩니다.",
    "id": "CA-372"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.06+EP.12",
    "stemHtml": "1워드=1주소인 컴퓨터의 기억장치 <code>100</code>번지에 <strong>상대 주소지정방식(PC-Relative)</strong> 분기 명령어가 저장되어 있으며, 이 명령어의 주소부(변위)가 <code>+25</code>이다. 명령어 인출 단계의 <code>PC</code> 동작을 고려할 때 계산되는 유효주소(EA)는?",
    "choices": [
      "124",
      "125",
      "126",
      "127"
    ],
    "answer": 2,
    "okMsg": "인출 단계에서 PC ← 100 + 1 = 101이 먼저 증가! EA = PC + 변위 = 101 + 25 = 126!",
    "explanationHtml": "상대 주소지정방식의 유효주소는 <code>EA = PC + 변위</code>입니다. 이때 명령어 인출 단계에서 이미 <code>PC ← PC + 1</code>이 수행되어 <code>PC = 101</code>이 되어 있으므로 <code>EA = 101 + 25 = 126</code>이 됩니다(<code>100 + 25 = 125</code> 함정 주의!).",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-373"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.07+EP.09",
    "stemHtml": "16비트 레지스터 8개를 멀티플렉서(MUX) 기반의 <strong>공통 버스 시스템</strong>으로 연결하여 임의의 한 레지스터 값을 버스에 출력하려 한다. 이때 필요한 멀티플렉서의 크기·개수와 버스 선택선 비트 수로 옳은 것은?",
    "choices": [
      "16×1 MUX 8개, 선택선 4비트",
      "8×1 MUX 16개, 선택선 3비트",
      "8×1 MUX 8개, 선택선 3비트",
      "4×1 MUX 16개, 선택선 2비트"
    ],
    "answer": 1,
    "okMsg": "레지스터 8개 중 1개 선택 = 8×1 MUX(선택선 3비트), 데이터 폭이 16비트이므로 총 16개 필요!",
    "explanationHtml": "공통 버스에서 <strong>MUX의 입력 수 = 레지스터 개수(8개)</strong>이므로 <code>8×1 MUX</code>가 필요하고, <strong>MUX의 개수 = 레지스터 비트 폭(16비트)</strong>이므로 총 <strong>16개</strong>가 필요합니다. 선택선은 <code>log<sub>2</sub>(8) = 3</code>비트입니다.",
    "id": "CA-374"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.10+EP.11",
    "stemHtml": "총 24개의 제어신호를 마이크로명령어에 표현할 때, (가) <strong>수평적(비인코딩)</strong> 방식과 (나) 상호배타적인 3개 그룹(각 8개 신호)으로 묶은 <strong>수직적(인코딩)</strong> 방식을 비교한 결과로 옳은 것은?",
    "choices": [
      "수평적은 24비트(디코더 불필요), 수직적은 9비트(3×8 디코더 3개 필요)로 제어기억장치 폭이 15비트 절감된다.",
      "수평적은 24비트(3×8 디코더 3개 필요), 수직적은 12비트(디코더 불필요)로 동작 속도가 더 빠르다.",
      "수평적은 9비트, 수직적은 24비트이며 수직적 방식이 동시에 여러 제어신호를 병렬 활성화하기에 유리하다.",
      "수평적과 수직적 모두 제어기억장치 폭은 24비트로 동일하지만 디코더 지연만 다르다."
    ],
    "answer": 0,
    "okMsg": "수평적=24비트(디코더 X, 고속·병렬), 수직적=3그룹×log2(8)=9비트(3×8 디코더 3개, 15비트 절감)!",
    "explanationHtml": "수평적 방식은 제어신호 1개당 1비트를 할당해 <strong>24비트</strong>(디코더 불필요, 고속)이며, 수직적 방식은 각 8개 신호 그룹을 <code>log<sub>2</sub>(8) = 3</code>비트로 인코딩해 총 <strong>9비트</strong>(외부 3×8 디코더 3개 필요)만 사용하여 ROM 폭을 <code>24 - 9 = 15</code>비트 절감합니다.",
    "id": "CA-375"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.12+EP.16",
    "stemHtml": "하드웨어 인터럽트가 발생했을 때 CPU의 <strong>인터럽트 사이클</strong>과 <strong>데이지체인(Daisy-Chain) 우선순위 인터럽트</strong>의 동작을 연결한 설명으로 옳은 것은?",
    "choices": [
      "인터럽트 요청이 들어오면 실행 중인 명령어를 즉시 중단·폐기하고, 현재 PC 값은 스택에 저장하지 않은 채 ISR로 분기한다.",
      "인터럽트 서비스 루틴(ISR)이 완료되면 CPU는 주기억장치 스택이 아닌 MAR에서 복귀 주소를 읽어 다음 명령어를 재개한다.",
      "데이지체인 방식에서는 CPU가 모든 입출력 장치를 소프트웨어 폴링으로 순차 검사해 우선순위를 정하므로 PI/PO 선이 불필요하다.",
      "가장 가까운 요청 장치가 PI=1을 받아 PO=0으로 하위를 막고 벡터 주소(VAD)를 보내며, CPU는 PC 저장 후 분기한다."
    ],
    "answer": 3,
    "okMsg": "명령어 완료 → PC 스택 저장 → 데이지체인 최우선 장치(PI=1, PO=0)가 VAD 제공 → ISR 분기!",
    "explanationHtml": "CPU는 현재 명령어를 마친 뒤 인터럽트 응답(INTA)을 보내고, 데이지체인에서 가장 가까운 요청 장치가 <code>PI=1</code>을 수신해 <code>PO=0</code>으로 차단한 뒤 자신의 <strong>벡터 주소(VAD)</strong>를 버스에 올립니다. CPU는 복귀 주소(<code>PC</code>)를 스택에 저장(<code>M[SP] ← PC</code>)하고 ISR로 분기합니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-376"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.12+EP.14",
    "stemHtml": "클럭 주파수가 <strong>400MHz</strong>인 CPU에 2단계 기억장치 계층(캐시 적중률 <code>95%</code>, 캐시 접근 시간 <code>2ns</code>, 캐시 미스 시 주기억장치에서 추가로 <code>40ns</code> 소요)이 연결되어 있다. 평균 메모리 접근 시간(AMAT)과 이를 CPU 클럭 사이클 수로 환산한 값은?",
    "choices": [
      "AMAT = 4.0ns, 평균 1.6클럭",
      "AMAT = 4.0ns, 평균 2.0클럭",
      "AMAT = 4.1ns, 평균 1.64클럭",
      "AMAT = 3.9ns, 평균 1.56클럭"
    ],
    "answer": 0,
    "okMsg": "AMAT = 2 + 0.05×40 = 4.0ns! 400MHz 클럭 주기 = 2.5ns → 4.0 / 2.5 = 1.6클럭!",
    "explanationHtml": "① <code>AMAT = T<sub>hit</sub> + (1 - h) × T<sub>miss_penalty</sub> = 2 + 0.05 × 40 = 4.0ns</code>.<br>② 400MHz CPU의 1클럭 주기는 <code>1 / (400 × 10<sup>6</sup>) = 2.5ns</code>.<br>③ 평균 소요 클럭 = <code>4.0 / 2.5 = 1.6클럭</code>입니다.",
    "explainDiagram": "ca_mem_hierarchy",
    "id": "CA-377"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.03+EP.08",
    "stemHtml": "1비트 전가산기(FA) 16개와 입력 제어용 XOR 게이트로 구성한 <strong>16비트 리플 캐리(Ripple-Carry) 가산기/감산기</strong>가 있다. 제어신호 <code>M = 1</code>(감산 <code>A - B</code> 수행)일 때 XOR 게이트 지연이 <code>2ns</code>, 전가산기 1개의 올림수 전달 지연이 <code>4ns</code>라면, 최악의 경우 최종 결과가 안정화되는 데 걸리는 지연 시간은?",
    "choices": [
      "34ns",
      "64ns",
      "66ns",
      "96ns"
    ],
    "answer": 2,
    "okMsg": "XOR 게이트 16개는 병렬 동작(2ns) + 리플 캐리 16단 직렬 전파(16×4ns=64ns) = 66ns!",
    "explanationHtml": "<code>M = 1</code>일 때 16개의 XOR 게이트는 <code>B</code>의 각 비트를 <strong>동시에(병렬로)</strong> 반전시키므로 지연은 <code>2ns</code>만 추가됩니다. 이후 올림수 <code>C<sub>0</sub> = 1</code>이 최하위 비트부터 최상위 비트까지 16개 전가산기를 순차 통과하므로 <code>2 + 16 × 4 = 66ns</code>가 걸립니다.",
    "id": "CA-378"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.13+EP.17",
    "stemHtml": "직렬 구간이 <code>25%</code>, 병렬 가능 구간이 <code>75%</code>인 프로그램이 기준 단일 코어에서 <strong>100초</strong> 걸린다. (A) 클럭 속도만 2배로 높인 단일 코어와 (B) 동일 클럭의 <strong>5코어 MIMD</strong> 병렬 프로세서 중 어느 쪽이 얼마나 더 빠른가? (오버헤드 무시)",
    "choices": [
      "(A)가 10초 더 빠르다 (A: 40초, B: 50초)",
      "(B)가 10초 더 빠르다 (A: 50초, B: 40초)",
      "(B)가 20초 더 빠르다 (A: 50초, B: 30초)",
      "두 시스템의 실행 시간이 50초로 동일하다."
    ],
    "answer": 1,
    "okMsg": "(A) 2배 고속 단일코어 = 100/2 = 50초 vs (B) 5코어 MIMD = 100×(0.25 + 0.75/5) = 40초 → (B)가 10초 빠름!",
    "explanationHtml": "① (A) 클럭 2배 단일 코어는 직렬·병렬 모두 2배 빨라지므로 <code>100 / 2 = 50초</code>.<br>② (B) 5코어 MIMD는 암달의 법칙에 의해 <code>100 × (0.25 + 0.75 / 5) = 100 × 0.40 = 40초</code>.<br>따라서 <strong>(B)가 10초 더 빠릅니다</strong>.",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-379"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[복합·통합] EP.04+EP.06+EP.14",
    "stemHtml": "32비트 고정 길이 명령어가 <code>연산코드(8비트) + 주소모드(2비트) + 레지스터(2비트) + 바이트 주소 오퍼랜드</code>로 구성되어 있다. 이 주소 체계에 데이터 용량 16KB, 블록 크기 32B인 <strong>4-웨이 집합연관 캐시</strong>를 연결할 때, 직접 주소지정 가능한 최대 메모리 용량과 캐시 주소의 <code>(Tag, Index, Offset)</code> 비트 수는?",
    "choices": [
      "1MB, (6, 9, 5)비트",
      "4MB, (10, 7, 5)비트",
      "1MB, (9, 6, 5)비트",
      "1MB, (8, 7, 5)비트"
    ],
    "answer": 3,
    "okMsg": "주소부 = 32-8-2-2 = 20비트(1MB)! Offset=5(32B), 라인=512 → 4-웨이 세트=128 → Index=7, Tag=20-7-5=8!",
    "explanationHtml": "① 오퍼랜드 주소 비트 = <code>32 - (8 + 2 + 2) = 20</code>비트 → 최대 직접 주소 공간 = <code>2<sup>20</sup>B = 1MB</code>.<br>② <code>Offset = log<sub>2</sub>(32) = 5</code>비트, 총 라인 수 = <code>16384 / 32 = 512</code>개, 4-웨이 세트 수 = <code>512 / 4 = 128</code>개 → <code>Index = log<sub>2</sub>(128) = 7</code>비트.<br>③ <code>Tag = 20 - 7 - 5 = 8</code>비트입니다.",
    "explainDiagram": "ca_cache_map",
    "id": "CA-380"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[워크북·빈칸] 1강 보강",
    "stemHtml": "다음은 폰 노이만이 제안한 프로그램 내장방식(Stored-Program Concept)에 대한 설명이다. 빈칸 (가), (나)에 들어갈 알맞은 말은?<br>&lt;blockquote&gt;명령어와 데이터를 모두 2진 코드 형태로 &lt;b&gt;(가)&lt;/b&gt;에 저장해 두고, CPU가 프로그램 카운터(PC)를 이용해 명령어를 &lt;b&gt;(나)&lt;/b&gt;으로 인출하여 실행한다.&lt;/blockquote&gt;",
    "choices": [
      "(가) 주기억장치, (나) 순차적",
      "(가) 보조기억장치, (나) 병렬적",
      "(가) 캐시 메모리, (나) 임의적",
      "(가) 레지스터, (나) 비동기적"
    ],
    "answer": 0,
    "okMsg": "프로그램 내장방식은 명령어와 데이터를 2진 코드로 주기억장치에 저장하고 순차적으로 실행합니다.",
    "explanationHtml": "폰 노이만 구조의 핵심인 &lt;b&gt;프로그램 내장방식&lt;/b&gt;은 프로그램(명령어)과 데이터를 구분 없이 2진 코드로 &lt;b&gt;주기억장치(Main Memory)&lt;/b&gt;에 저장한 뒤, 분기 명령이 없는 한 &lt;b&gt;순차적&lt;/b&gt;으로 인출·해독·실행하는 원리입니다.",
    "id": "CA-381"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[워크북·빈칸] 4강 보강",
    "stemHtml": "다음은 기계어 명령어의 기본 구조에 관한 설명이다. 빈칸 (가), (나)에 알맞은 용어는?<br>&lt;blockquote&gt;명령어는 CPU가 수행할 연산의 종류를 지정하는 &lt;b&gt;(가)&lt;/b&gt; 필드와, 연산 대상이 되는 데이터 자체 또는 데이터가 저장된 주소를 지정하는 &lt;b&gt;(나)&lt;/b&gt; 필드로 구성된다.&lt;/blockquote&gt;",
    "choices": [
      "(가) 오퍼랜드(Operand), (나) 연산코드(OP code)",
      "(가) 연산코드(OP code), (나) 오퍼랜드(Operand)",
      "(가) 주소모드(Mode), (나) 플래그(Flag)",
      "(가) 레지스터(Register), (나) 세그먼트(Segment)"
    ],
    "answer": 1,
    "okMsg": "명령어의 기본 두 필드는 연산 종류를 나타내는 연산코드(OP code)와 피연산자/주소를 나타내는 오퍼랜드(Operand)입니다.",
    "explanationHtml": "명령어 형식은 크게 수행할 동작을 지시하는 &lt;b&gt;연산코드(OP code)&lt;/b&gt;와 연산 대상 데이터나 기억장치 주소를 나타내는 &lt;b&gt;오퍼랜드(Operand, 주소 필드)&lt;/b&gt;로 나뉘며, 필요에 따라 주소지정방식을 표시하는 모드(Mode) 비트가 추가됩니다.",
    "id": "CA-382"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[워크북·빈칸] 5강 보강",
    "stemHtml": "다음은 CPU 내부의 제어장치와 처리장치 간 신호 흐름에 대한 설명이다. 빈칸 (가), (나)에 들어갈 용어로 옳은 것은?<br>&lt;blockquote&gt;제어장치는 처리장치의 레지스터·ALU·시프터 동작을 지시하기 위해 &lt;b&gt;(가)&lt;/b&gt;를(을) 전달하고, 처리장치는 연산 결과의 자리올림·오버플로·제로·부호 정보를 담은 &lt;b&gt;(나)&lt;/b&gt;를(을) 제어장치로 피드백한다.&lt;/blockquote&gt;",
    "choices": [
      "(가) 상태신호(상태비트), (나) 제어단어(제어신호)",
      "(가) 인터럽트 벡터, (나) 버스 중재신호",
      "(가) 제어단어(제어신호), (나) 상태신호(상태비트)",
      "(가) 유효주소, (나) 페이지 폴트 신호"
    ],
    "answer": 2,
    "okMsg": "제어장치→처리장치는 제어단어(제어신호), 처리장치→제어장치는 상태신호(C, V, Z, S)가 전달됩니다.",
    "explanationHtml": "CPU 내부에서 제어장치는 <code>[A|B|D|F|H]</code>로 구성된 &lt;b&gt;제어단어(제어신호)&lt;/b&gt;를 처리장치로 보내 마이크로연산을 수행하게 하며, 처리장치는 연산 결과의 <code>C, V, Z, S</code> 등 &lt;b&gt;상태신호(상태비트)&lt;/b&gt;를 제어장치로 되돌려 분기 결정 등에 활용합니다.",
    "id": "CA-383"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[워크북·빈칸] 8강 보강",
    "stemHtml": "다음은 기본 명령어 사이클(Instruction Cycle)의 주요 단계에 관한 설명이다. 빈칸 (가), (나)에 들어갈 알맞은 말은?<br>&lt;blockquote&gt;PC가 가리키는 주기억장치 번지에서 명령어를 읽어 명령어 레지스터(IR)에 적재하는 단계를 &lt;b&gt;(가)&lt;/b&gt;이라 하고, 명령어의 주소 필드가 간접 주소지정방식일 때 유효주소를 구하기 위해 메모리를 한 번 더 참조하는 단계를 &lt;b&gt;(나)&lt;/b&gt;이라 한다.&lt;/blockquote&gt;",
    "choices": [
      "(가) 실행(Execute) 사이클, (나) 인터럽트(Interrupt) 사이클",
      "(가) 간접(Indirect) 사이클, (나) 인출(Fetch) 사이클",
      "(가) 해독(Decode) 사이클, (나) 쓰기(Write-Back) 사이클",
      "(가) 인출(Fetch) 사이클, (나) 간접(Indirect) 사이클"
    ],
    "answer": 3,
    "okMsg": "명령어를 IR로 읽어오는 단계는 인출 사이클, 간접 주소의 유효주소를 얻는 단계는 간접 사이클입니다.",
    "explanationHtml": "명령어 사이클은 &lt;b&gt;인출(Fetch) → 간접(Indirect) → 실행(Execute) → 인터럽트(Interrupt)&lt;/b&gt; 사이클로 구성됩니다. 인출 사이클에서 <code>IR ← M[PC]</code>가 수행되고, 간접 비트가 1이면 간접 사이클에서 유효주소를 메모리로부터 한 번 더 읽어옵니다.",
    "explainDiagram": "ca_inst_cycle",
    "id": "CA-384"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[워크북·빈칸] 10강 보강",
    "stemHtml": "다음은 기억장치의 접근 방식에 대한 설명이다. 빈칸 (가), (나)에 들어갈 알맞은 용어는?<br>&lt;blockquote&gt;물리적 위치와 무관하게 주소를 통해 어느 셀이든 동일한 시간에 접근하는 방식을 &lt;b&gt;(가)&lt;/b&gt;이라 하고, 주소 대신 저장된 데이터 내용의 일부를 병렬로 비교하여 일치하는 워드를 탐색하는 방식을 &lt;b&gt;(나)&lt;/b&gt;이라 한다.&lt;/blockquote&gt;",
    "choices": [
      "(가) 순차접근(Sequential Access), (나) 직접접근(Direct Access)",
      "(가) 임의접근(Random Access), (나) 연관접근(Associative Access)",
      "(가) 직접접근(Direct Access), (나) 순차접근(Sequential Access)",
      "(가) 연관접근(Associative Access), (나) 임의접근(Random Access)"
    ],
    "answer": 1,
    "okMsg": "주소에 관계없이 동일 시간에 접근하는 것은 임의접근(RAM), 내용 비교로 병렬 탐색하는 것은 연관접근(CAM)입니다.",
    "explanationHtml": "기억장치 접근 방식은 &lt;b&gt;순차접근&lt;/b&gt;(자기테이프), &lt;b&gt;직접접근&lt;/b&gt;(자기디스크), &lt;b&gt;임의접근&lt;/b&gt;(주기억장치 RAM), &lt;b&gt;연관접근&lt;/b&gt;(연관기억장치 CAM·캐시 태그/TLB)의 4가지로 구분됩니다.",
    "explainDiagram": "ca_mem_hierarchy",
    "id": "CA-385"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[워크북·빈칸] 12강 보강",
    "stemHtml": "다음은 시스템 버스의 중앙집중식 중재(Arbitration) 방식에 대한 설명이다. 빈칸 (가), (나)에 들어갈 알맞은 말은?<br>&lt;blockquote&gt;버스 허가(BG) 신호선을 모든 장치에 직렬로 통과시켜 중재기와 물리적으로 가까운 장치에 높은 우선순위를 부여하는 방식을 &lt;b&gt;(가)&lt;/b&gt; 방식이라 하고, 각 장치가 중재기와 독립된 요구(BR)·허가(BG) 신호선 쌍을 가지는 방식을 &lt;b&gt;(나)&lt;/b&gt; 방식이라 한다.&lt;/blockquote&gt;",
    "choices": [
      "(가) 폴링(Polling), (나) 데이지 체인(Daisy-Chain)",
      "(가) 분산 중재, (나) 사이클 스틸링",
      "(가) 데이지 체인(Daisy-Chain), (나) 독립 요구(병렬 중재)",
      "(가) 라운드 로빈, (나) 인터럽트 벡터"
    ],
    "answer": 2,
    "okMsg": "직렬 허가선으로 물리적 위치 우선순위를 정하는 것은 데이지 체인, 각 장치별 독립 BR/BG선을 두는 것은 독립 요구(병렬 중재)입니다.",
    "explanationHtml": "&lt;b&gt;데이지 체인&lt;/b&gt;은 배선이 간단하지만 우선순위가 고정되고 기아(Starvation) 현상이 발생할 수 있습니다. 반면 &lt;b&gt;독립 요구(병렬 중재)&lt;/b&gt; 방식은 중재 속도가 빠르고 우선순위 정책을 유연하게 바꿀 수 있으나 제어선 수가 많아집니다.",
    "id": "CA-386"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[워크북·빈칸] 13강 보강",
    "stemHtml": "다음은 DMA(직접기억장치접근) 제어기 내부의 핵심 레지스터에 관한 설명이다. 빈칸 (가), (나)에 알맞은 것은?<br>&lt;blockquote&gt;DMA 전송 시 데이터가 읽히거나 쓰일 주기억장치의 시작 주소를 보관하고 전송마다 1씩 증가하는 레지스터는 &lt;b&gt;(가)&lt;/b&gt;이며, 전송할 전체 워드 수를 보관하다가 매 전송마다 1씩 감소해 0이 되면 CPU에 완료 인터럽트를 보내는 레지스터는 &lt;b&gt;(나)&lt;/b&gt;이다.&lt;/blockquote&gt;",
    "choices": [
      "(가) 워드 카운터(WC), (나) 데이터 버퍼 레지스터(DBR)",
      "(가) 프로그램 카운터(PC), (나) 상태 레지스터(SR)",
      "(가) 제어 레지스터(CR), (나) 명령어 레지스터(IR)",
      "(가) 주소 레지스터(AR), (나) 워드 카운터(WC)"
    ],
    "answer": 3,
    "okMsg": "DMA 제어기에서 메모리 주소를 관리하는 것은 주소 레지스터(AR), 남은 전송량을 계수하는 것은 워드 카운터(WC)입니다.",
    "explanationHtml": "DMA 제어기는 &lt;b&gt;주소 레지스터(AR)&lt;/b&gt;, &lt;b&gt;워드 카운터(WC)&lt;/b&gt;, &lt;b&gt;데이터 레지스터&lt;/b&gt;, &lt;b&gt;제어/상태 레지스터&lt;/b&gt;로 구성됩니다. 블록 전송이 진행될 때마다 AR은 증가하고 WC는 감소하여 <code>WC = 0</code>이 되면 CPU에 인터럽트로 종료를 알립니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-387"
  },
  {
    "topic": "8. 병렬처리시스템",
    "source": "[워크북·빈칸] 15강 보강",
    "stemHtml": "다음은 병렬처리 컴퓨터의 대표적인 분류 체계에 대한 설명이다. 빈칸 (가), (나)에 들어갈 학자 이름으로 옳은 것은?<br>&lt;blockquote&gt;명령어 스트림과 데이터 스트림의 개수에 따라 SISD, SIMD, MISD, MIMD의 4가지로 분류하는 체계는 &lt;b&gt;(가)&lt;/b&gt;의 분류이고, 동시에 처리하는 워드 길이(W)와 비트 슬라이스 길이(B)의 곱으로 병렬도를 나타내는 체계는 &lt;b&gt;(나)&lt;/b&gt;의 분류이다.&lt;/blockquote&gt;",
    "choices": [
      "(가) 플린(Flynn), (나) 펭(Feng)",
      "(가) 펭(Feng), (나) 플린(Flynn)",
      "(가) 암달(Amdahl), (나) 폰 노이만(von Neumann)",
      "(가) 핸들러(Händler), (나) 무어(Moore)"
    ],
    "answer": 0,
    "okMsg": "명령어·데이터 스트림 기반 4분류는 플린(Flynn), 워드 길이×비트 슬라이스 기반 분류는 펭(Feng)입니다.",
    "explanationHtml": "&lt;b&gt;플린(Flynn)&lt;/b&gt;은 명령어/데이터 스트림 수로 SISD·SIMD·MISD·MIMD를 구분했고, &lt;b&gt;펭(Feng)&lt;/b&gt;은 <code>(W, B)</code> 쌍으로 단어 직렬/병렬과 비트 직렬/병렬 조합(WSBS, WPBS, WSBP, WPBP)을 분류했습니다.",
    "explainDiagram": "ca_flynn_feng",
    "id": "CA-388"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[워크북·계산] 2강 계산",
    "stemHtml": "10진수 <code>219.625<sub>(10)</sub></code>을 2진수와 16진수로 각각 바르게 변환한 것은?",
    "choices": [
      "11011011.110(2), DB.C(16)",
      "11010111.101(2), D7.A(16)",
      "11011011.101(2), DB.A(16)",
      "11011011.101(2), DB.5(16)"
    ],
    "answer": 2,
    "okMsg": "219 = 11011011(2) = DB(16), 0.625 = 0.101(2) = 0.A(16)입니다.",
    "explanationHtml": "정수부 <code>219 = 128 + 64 + 16 + 8 + 2 + 1 = 1101 1011<sub>(2)</sub></code>이며 4비트씩 묶으면 <code>1101=D</code>, <code>1011=B</code>이므로 <code>DB<sub>(16)</sub></code>입니다. 소수부 <code>0.625 = 0.5 + 0.125 = 0.101<sub>(2)</sub></code>이며 소수점 아래 4비트 <code>1010<sub>(2)</sub> = 10 = A<sub>(16)</sub></code>이므로 <code>DB.A<sub>(16)</sub></code>입니다.",
    "id": "CA-389"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[워크북·계산] 2강 계산",
    "stemHtml": "10진수 <code>-54</code>를 8비트 &lt;b&gt;1의 보수&lt;/b&gt; 표현과 &lt;b&gt;2의 보수&lt;/b&gt; 표현으로 각각 순서대로 바르게 나타낸 것은?",
    "choices": [
      "11001010, 11001001",
      "10110110, 11001010",
      "11001000, 11001001",
      "11001001, 11001010"
    ],
    "answer": 3,
    "okMsg": "+54 = 00110110이므로 1의 보수는 비트 반전한 11001001, 2의 보수는 여기에 1을 더한 11001010입니다.",
    "explanationHtml": "먼저 <code>+54 = 32 + 16 + 4 + 2 = 00110110<sub>(2)</sub></code>입니다. 모든 비트를 반전하면 1의 보수 <code>11001001</code>이 되고, 여기에 <code>1</code>을 더하면 2의 보수 <code>11001010</code>이 됩니다. 참고로 <code>10110110</code>은 부호화 크기(Sign-Magnitude) 표현입니다.",
    "id": "CA-390"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[워크북·계산] 5강 계산",
    "stemHtml": "8비트 부호 있는 2의 보수 레지스터 <code>R1 = 00110101</code>(+53), <code>R2 = 01001110</code>(+78)에 대하여 뺄셈 마이크로연산 <code>R1 ← R1 + R2' + 1</code>을 수행했을 때, 8비트 결과와 상태 플래그 <code>(C, V, Z, S)</code>로 옳은 것은?",
    "choices": [
      "결과 11100111, (C=0, V=0, Z=0, S=1)",
      "결과 11100111, (C=1, V=0, Z=0, S=1)",
      "결과 11100111, (C=0, V=1, Z=0, S=1)",
      "결과 11100110, (C=0, V=0, Z=0, S=1)"
    ],
    "answer": 0,
    "okMsg": "53 - 78 = -25(11100111)이며, 최상위 자리올림 C=0, 오버플로 없음 V=0, 0 아님 Z=0, 음수 S=1입니다.",
    "explanationHtml": "<code>R2' = 10110001</code>, <code>R2' + 1 = 10110010</code>(-78)입니다. <code>00110101 + 10110010 = 11100111</code>(-25)이 되며, MSB로 들어오는 캐리(<code>C<sub>7</sub>=0</code>)와 나가는 캐리(<code>C<sub>8</sub>=0</code>)가 같으므로 <code>C=0</code>, <code>V = C<sub>7</sub> ⊕ C<sub>8</sub> = 0</code>, 결과가 0이 아니므로 <code>Z=0</code>, 부호 비트가 1이므로 <code>S=1</code>입니다.",
    "id": "CA-391"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[워크북·계산] 5강 계산",
    "stemHtml": "8비트 부호 있는 2의 보수 레지스터 <code>R1 = 01011010</code>(+90), <code>R2 = 11001100</code>(-52)에 대하여 뺄셈 마이크로연산 <code>R1 ← R1 + R2' + 1</code>을 수행했을 때, 8비트 결과와 상태 플래그 <code>(C, V, Z, S)</code>로 옳은 것은?",
    "choices": [
      "결과 10001110, (C=0, V=0, Z=0, S=1)",
      "결과 10001110, (C=0, V=1, Z=0, S=1)",
      "결과 10001110, (C=1, V=1, Z=0, S=1)",
      "결과 10001101, (C=0, V=1, Z=0, S=1)"
    ],
    "answer": 1,
    "okMsg": "+90 - (-52) = +142는 8비트 부호 범위(+127)를 초과하므로 오버플로 V=1이 발생합니다.",
    "explanationHtml": "<code>R2' = 00110011</code>, <code>R2' + 1 = 00110100</code>(+52)입니다. <code>01011010 + 00110100 = 10001110</code>이 되며, MSB로 들어오는 캐리 <code>C<sub>7</sub>=1</code>, 밖으로 나가는 캐리 <code>C<sub>8</sub>=0</code>이므로 <code>C=0</code>, <code>V = 1 ⊕ 0 = 1</code>(양수+양수=음수 꼴로 오버플로), <code>Z=0</code>, <code>S=1</code>입니다.",
    "id": "CA-392"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "논리함수 <code>F = ((A' + B)' + (A · B'))'</code>을 드모르간 정리와 불대수 법칙으로 가장 간단히 간소화한 식은?",
    "choices": [
      "A · B'",
      "A' + B",
      "A + B'",
      "A' · B"
    ],
    "answer": 1,
    "okMsg": "안쪽 항 (A'+B)' = A·B'이므로 중복 제거 후 드모르간 정리를 적용하면 A' + B가 됩니다.",
    "explanationHtml": "먼저 <code>(A' + B)' = A · B'</code>입니다. 따라서 <code>F = (A·B' + A·B')'</code>가 되고, 멱등법칙(<code>X + X = X</code>)에 의해 <code>F = (A · B')'</code>입니다. 다시 드모르간 정리를 적용하면 <code>A' + B</code>가 됩니다.",
    "id": "CA-393"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "3변수 논리함수 <code>F(A, B, C) = Σm(1, 3, 4, 5, 6, 7)</code>을 카르노맵(K-Map)으로 간소화한 최소 곱의 합(SOP)은?",
    "choices": [
      "A + B",
      "A·B + C",
      "A + C",
      "A' + C"
    ],
    "answer": 2,
    "okMsg": "최소항 {4,5,6,7} 묶음은 A, {1,3,5,7} 묶음은 C이므로 간소화 결과는 A + C입니다.",
    "explanationHtml": "3변수 카르노맵에서 <code>m(4, 5, 6, 7)</code> 4칸을 묶으면 <code>B, C</code>가 소거되어 <code>A</code>가 되고, <code>m(1, 3, 5, 7)</code> 4칸을 묶으면 <code>A, B</code>가 소거되어 <code>C</code>가 됩니다. 따라서 최소식은 <code>A + C</code>입니다.",
    "id": "CA-394"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "4변수 논리함수 <code>F(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10, 13, 15)</code>을 카르노맵(K-Map)으로 간소화한 최소 곱의 합(SOP)은?",
    "choices": [
      "A'C' + AC",
      "B'D + BD'",
      "A'D' + BD",
      "B'D' + BD"
    ],
    "answer": 3,
    "okMsg": "네 모서리 묶음 m(0,2,8,10)=B'D'와 중앙 4칸 묶음 m(5,7,13,15)=BD의 합인 B'D' + BD입니다.",
    "explanationHtml": "4변수 카르노맵에서 <code>m(0, 2, 8, 10)</code>은 <code>A, C</code>가 변하고 <code>B=0, D=0</code>으로 고정되므로 <code>B'D'</code>입니다. <code>m(5, 7, 13, 15)</code>는 <code>A, C</code>가 변하고 <code>B=1, D=1</code>로 고정되므로 <code>BD</code>입니다. 따라서 <code>F = B'D' + BD</code>(즉 <code>B ⊙ D</code>)입니다.",
    "id": "CA-395"
  },
  {
    "topic": "1. 개요·논리회로",
    "source": "[워크북·계산] 3강 계산",
    "stemHtml": "전가산기(Full Adder)의 입력이 <code>X = 1, Y = 0, C<sub>in</sub> = 1</code>일 때, 전가산기의 출력 합 <code>S</code>와 자리올림 <code>C<sub>out</sub></code>을 4×1 멀티플렉서(MUX)의 선택선 <code>(S<sub>1</sub> = S, S<sub>0</sub> = C<sub>out</sub>)</code>에 연결하였다. MUX의 데이터 입력이 <code>(I<sub>0</sub>, I<sub>1</sub>, I<sub>2</sub>, I<sub>3</sub>) = (0, 1, 0, 1)</code>일 때, <code>(S, C<sub>out</sub>, MUX 출력)</code>은?",
    "choices": [
      "(0, 1, 1)",
      "(1, 0, 0)",
      "(0, 1, 0)",
      "(1, 1, 1)"
    ],
    "answer": 0,
    "okMsg": "전가산기(1,0,1)의 출력은 S=0, Cout=1이며 선택선 (0,1)은 MUX 입력 I1=1을 선택합니다.",
    "explanationHtml": "전가산기에서 <code>S = X ⊕ Y ⊕ C<sub>in</sub> = 1 ⊕ 0 ⊕ 1 = 0</code>이고, <code>C<sub>out</sub> = XY + C<sub>in</sub>(X ⊕ Y) = 0 + 1·1 = 1</code>입니다. 따라서 MUX 선택선은 <code>(S<sub>1</sub>, S<sub>0</sub>) = (0, 1)<sub>(2)</sub> = 1</code>이 되어 <code>I<sub>1</sub> = 1</code>이 출력됩니다.",
    "id": "CA-396"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[워크북·계산] 4강 계산",
    "stemHtml": "다음 0-주소(스택 구조) 명령어 프로그램을 <code>A = 6, B = 4, C = 9, D = 2</code> 조건으로 실행할 때, 최종적으로 <code>X</code>에 저장되는 값과 실행 중 스택의 최대 깊이(저장된 최대 원소 수)는?<br>&lt;blockquote&gt;<code>PUSH A → PUSH B → ADD → PUSH C → PUSH D → SUB → MUL → POP X</code>&lt;/blockquote&gt;",
    "choices": [
      "X = 70, 최대 스택 깊이 4",
      "X = 56, 최대 스택 깊이 3",
      "X = 110, 최대 스택 깊이 2",
      "X = 70, 최대 스택 깊이 3"
    ],
    "answer": 3,
    "okMsg": "스택 추적 결과 X = (6+4)×(9-2) = 70이며, PUSH D 직후 [10, 9, 2]로 최대 깊이 3에 도달합니다.",
    "explanationHtml": "스택 변화를 순서대로 추적하면 <code>[6] → [6, 4] → [10] → [10, 9] → [10, 9, 2]</code>(최대 깊이 3) <code>→ [10, 7] → [70] → []</code>(<code>X=70</code>)입니다. <code>SUB</code>는 나중에 넣은 <code>D(2)</code>를 <code>C(9)</code>에서 빼므로 <code>9 - 2 = 7</code>입니다.",
    "id": "CA-397"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[워크북·계산] 4강 계산",
    "stemHtml": "다음 1-주소(누산기 AC 기반) 명령어 프로그램을 <code>A = 15, B = 6, C = 4, D = 7</code> 조건으로 실행할 때, 최종적으로 <code>X</code>에 저장되는 값은?<br>&lt;blockquote&gt;<code>LOAD A → SUB B → STORE T → LOAD C → MUL T → ADD D → STORE X</code>&lt;/blockquote&gt;",
    "choices": [
      "43",
      "36",
      "64",
      "91"
    ],
    "answer": 0,
    "okMsg": "AC 추적 결과 T = 15-6 = 9, X = 4×9 + 7 = 43입니다.",
    "explanationHtml": "누산기(AC) 값을 순서대로 추적하면 <code>LOAD A</code>(AC=15) → <code>SUB B</code>(AC=9) → <code>STORE T</code>(T=9) → <code>LOAD C</code>(AC=4) → <code>MUL T</code>(AC=36) → <code>ADD D</code>(AC=43) → <code>STORE X</code>(X=43)입니다. 수식으로는 <code>X = C × (A - B) + D</code>에 해당합니다.",
    "id": "CA-398"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[워크북·계산] 4강 계산",
    "stemHtml": "수식 <code>X = (A + B) × (C - D)</code>를 아래와 같은 3-주소 명령어 3개로 구현하였다. <code>R1, R2</code>는 CPU 내부 레지스터이고 <code>A, B, C, D, X</code>는 주기억장치 오퍼랜드이며 각 명령어는 1워드 크기일 때, 이 프로그램 전체 실행 시 발생하는 &lt;b&gt;총 주기억장치 참조 횟수&lt;/b&gt;(명령어 인출 + 데이터 읽기/쓰기)는?<br>&lt;blockquote&gt;<code>ADD R1, A, B</code><br><code>SUB R2, C, D</code><br><code>MUL X, R1, R2</code>&lt;/blockquote&gt;",
    "choices": [
      "5회",
      "8회",
      "9회",
      "12회"
    ],
    "answer": 1,
    "okMsg": "명령어 인출 3회 + 메모리 읽기 4회(A,B,C,D) + 메모리 쓰기 1회(X) = 총 8회입니다.",
    "explanationHtml": "CPU 내부 레지스터(<code>R1, R2</code>) 접근은 주기억장치 참조에 포함되지 않습니다.<br>• <code>ADD R1, A, B</code>: 명령어 인출 1 + <code>A, B</code> 읽기 2 = 3회<br>• <code>SUB R2, C, D</code>: 명령어 인출 1 + <code>C, D</code> 읽기 2 = 3회<br>• <code>MUL X, R1, R2</code>: 명령어 인출 1 + <code>X</code> 쓰기 1 = 2회<br>따라서 총 <code>3 + 3 + 2 = 8</code>회입니다.",
    "id": "CA-399"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[워크북·계산] 4강 계산",
    "stemHtml": "아래 주기억장치 상태에서 200번지의 <code>LOAD 400</code> 명령어(오퍼랜드 주소 필드 = <code>400</code>)를 실행할 때, &lt;b&gt;직접(Direct) 주소지정방식&lt;/b&gt;과 &lt;b&gt;간접(Indirect) 주소지정방식&lt;/b&gt;으로 누산기(AC)에 적재되는 값을 순서대로 고르면?&lt;table class=\"cs-table\"&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;주소&lt;/th&gt;&lt;th&gt;200&lt;/th&gt;&lt;th&gt;400&lt;/th&gt;&lt;th&gt;500&lt;/th&gt;&lt;th&gt;820&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;&lt;b&gt;기억 내용&lt;/b&gt;&lt;/td&gt;&lt;td&gt;LOAD 400&lt;/td&gt;&lt;td&gt;500&lt;/td&gt;&lt;td&gt;820&lt;/td&gt;&lt;td&gt;990&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;",
    "choices": [
      "직접: 400, 간접: 500",
      "직접: 500, 간접: 990",
      "직접: 500, 간접: 820",
      "직접: 820, 간접: 990"
    ],
    "answer": 2,
    "okMsg": "직접 주소지정은 M[400]=500을, 간접 주소지정은 EA=M[400]=500이므로 M[500]=820을 적재합니다.",
    "explanationHtml": "• &lt;b&gt;직접 주소지정&lt;/b&gt;: <code>EA = 400</code> → <code>AC ← M[400] = 500</code><br>• &lt;b&gt;간접 주소지정&lt;/b&gt;: <code>EA = M[400] = 500</code> → <code>AC ← M[500] = 820</code><br>간접 주소지정은 유효주소를 얻기 위해 메모리를 한 번 더 참조합니다.",
    "id": "CA-400"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[워크북·계산] 4강 계산",
    "stemHtml": "레지스터 <code>R1 = 450</code>이고 아래 주기억장치 상태일 때, 오퍼랜드 필드가 <code>450</code>(또는 <code>R1</code>)인 적재 명령을 &lt;b&gt;즉시(Immediate) 주소지정방식&lt;/b&gt;(오퍼랜드 <code>450</code>)과 &lt;b&gt;레지스터 간접(Register Indirect) 주소지정방식&lt;/b&gt;(레지스터 <code>R1</code>)으로 각각 실행했을 때 AC에 적재되는 값은?&lt;table class=\"cs-table\"&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;주소&lt;/th&gt;&lt;th&gt;450&lt;/th&gt;&lt;th&gt;730&lt;/th&gt;&lt;th&gt;910&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;&lt;b&gt;기억 내용&lt;/b&gt;&lt;/td&gt;&lt;td&gt;730&lt;/td&gt;&lt;td&gt;910&lt;/td&gt;&lt;td&gt;120&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;",
    "choices": [
      "즉시: 450, 레지스터 간접: 910",
      "즉시: 730, 레지스터 간접: 910",
      "즉시: 730, 레지스터 간접: 450",
      "즉시: 450, 레지스터 간접: 730"
    ],
    "answer": 3,
    "okMsg": "즉시 주소지정은 오퍼랜드 값 450 자체를 적재하고, 레지스터 간접은 EA=R1=450이므로 M[450]=730을 적재합니다.",
    "explanationHtml": "• &lt;b&gt;즉시 주소지정&lt;/b&gt;: 명령어의 오퍼랜드 필드 자체가 데이터이므로 메모리 참조 없이 <code>AC ← 450</code>입니다.<br>• &lt;b&gt;레지스터 간접 주소지정&lt;/b&gt;: 레지스터 <code>R1</code>의 값이 유효주소(<code>EA = 450</code>)가 되어 <code>AC ← M[450] = 730</code>이 적재됩니다.",
    "id": "CA-401"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[워크북·계산] 4강 계산",
    "stemHtml": "아래 메모리에서 <code>300</code>번지와 <code>301</code>번지에 걸쳐 저장된 &lt;b&gt;2워드 크기&lt;/b&gt;의 &lt;b&gt;PC 상대(Relative) 주소지정&lt;/b&gt; 명령어(변위 <code>+48</code>)를 인출하여 실행할 때, 유효주소(EA)와 AC에 적재되는 값은?&lt;table class=\"cs-table\"&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;주소&lt;/th&gt;&lt;th&gt;300&lt;/th&gt;&lt;th&gt;301&lt;/th&gt;&lt;th&gt;348&lt;/th&gt;&lt;th&gt;349&lt;/th&gt;&lt;th&gt;350&lt;/th&gt;&lt;th&gt;352&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;&lt;b&gt;기억 내용&lt;/b&gt;&lt;/td&gt;&lt;td&gt;LOAD (PC상대)&lt;/td&gt;&lt;td&gt;+48&lt;/td&gt;&lt;td&gt;510&lt;/td&gt;&lt;td&gt;575&lt;/td&gt;&lt;td&gt;640&lt;/td&gt;&lt;td&gt;710&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;",
    "choices": [
      "EA = 350, AC = 640",
      "EA = 348, AC = 510",
      "EA = 349, AC = 575",
      "EA = 352, AC = 710"
    ],
    "answer": 0,
    "okMsg": "2워드 명령어 인출 후 PC는 다음 명령어 주소 302가 되므로 EA = 302 + 48 = 350, AC = M[350] = 640입니다.",
    "explanationHtml": "PC 상대 주소지정에서 기준이 되는 PC 값은 &lt;b&gt;현재 명령어 인출이 끝난 뒤 증가된 다음 명령어의 주소&lt;/b&gt;입니다. 300~301번지의 2워드 명령어를 인출하면 <code>PC = 302</code>가 되므로 <code>EA = 302 + 48 = 350</code>이고, <code>AC ← M[350] = 640</code>입니다.",
    "id": "CA-402"
  },
  {
    "topic": "2. 명령어·주소지정방식",
    "source": "[워크북·계산] 4강 계산",
    "stemHtml": "인덱스 레지스터 <code>XR = 30</code>, 베이스 레지스터 <code>BR = 500</code>이고 명령어의 주소(변위) 필드가 <code>120</code>일 때, 아래 주기억장치에서 &lt;b&gt;인덱스(Indexed) 주소지정방식&lt;/b&gt;과 &lt;b&gt;베이스 레지스터(Base-Register) 주소지정방식&lt;/b&gt;으로 AC에 적재되는 값을 순서대로 고르면?&lt;table class=\"cs-table\"&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;주소&lt;/th&gt;&lt;th&gt;120&lt;/th&gt;&lt;th&gt;150&lt;/th&gt;&lt;th&gt;500&lt;/th&gt;&lt;th&gt;620&lt;/th&gt;&lt;th&gt;650&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;&lt;b&gt;기억 내용&lt;/b&gt;&lt;/td&gt;&lt;td&gt;410&lt;/td&gt;&lt;td&gt;880&lt;/td&gt;&lt;td&gt;700&lt;/td&gt;&lt;td&gt;940&lt;/td&gt;&lt;td&gt;990&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;",
    "choices": [
      "인덱스: 410, 베이스 레지스터: 700",
      "인덱스: 880, 베이스 레지스터: 940",
      "인덱스: 880, 베이스 레지스터: 990",
      "인덱스: 940, 베이스 레지스터: 880"
    ],
    "answer": 1,
    "okMsg": "인덱스는 EA = 120 + 30 = 150(값 880), 베이스 레지스터는 EA = 500 + 120 = 620(값 940)입니다.",
    "explanationHtml": "• &lt;b&gt;인덱스 주소지정&lt;/b&gt;: <code>EA = 주소필드 + XR = 120 + 30 = 150</code> → <code>AC ← M[150] = 880</code><br>• &lt;b&gt;베이스 레지스터 주소지정&lt;/b&gt;: <code>EA = BR + 변위 = 500 + 120 = 620</code> → <code>AC ← M[620] = 940</code>",
    "id": "CA-403"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[워크북·계산] 6강 계산",
    "stemHtml": "내부 레지스터가 &lt;b&gt;8개&lt;/b&gt;(<code>R1~R8</code>, 외부 입출력 경로 포함)이고, ALU 연산이 &lt;b&gt;16종류&lt;/b&gt;, 시프터 연산이 &lt;b&gt;4종류&lt;/b&gt;인 처리장치에서 제어단어 <code>[A | B | D | F | H]</code>의 총 비트 수는?",
    "choices": [
      "18비트",
      "15비트",
      "17비트",
      "20비트"
    ],
    "answer": 0,
    "okMsg": "외부 입출력(1)을 포함해 8+1=9가지 선택이 필요하므로 A, B, D는 각 4비트! 4+4+4+4+2 = 18비트입니다.",
    "explanationHtml": "레지스터 <code>R=8</code>개에 외부 입력/출력 경로 1개를 더하면 <code>8 + 1 = 9</code>가지를 구분해야 하므로 <code>A, B, D</code>는 각각 <code>⌈log<sub>2</sub> 9⌉ = 4</code>비트입니다. <code>F = ⌈log<sub>2</sub> 16⌉ = 4</code>비트, <code>H = ⌈log<sub>2</sub> 4⌉ = 2</code>비트이므로 총 <code>4 + 4 + 4 + 4 + 2 = 18</code>비트입니다.",
    "id": "CA-404"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[워크북·계산] 6강 계산",
    "stemHtml": "내부 레지스터가 &lt;b&gt;16개&lt;/b&gt;(외부 입출력 경로 포함), ALU 연산이 &lt;b&gt;12종류&lt;/b&gt;, 시프터 연산이 &lt;b&gt;6종류&lt;/b&gt;인 처리장치에서 제어단어 <code>[A | B | D | F | H]</code>의 총 비트 수는?",
    "choices": [
      "19비트",
      "22비트",
      "21비트",
      "23비트"
    ],
    "answer": 1,
    "okMsg": "16+1=17가지이므로 A, B, D는 각 5비트, F=4비트, H=3비트로 총 5+5+5+4+3 = 22비트입니다.",
    "explanationHtml": "<code>A, B, D</code> 각 필드는 외부 입출력을 포함해 <code>16 + 1 = 17</code>가지를 표현해야 하므로 <code>⌈log<sub>2</sub> 17⌉ = 5</code>비트씩 필요합니다. ALU는 <code>⌈log<sub>2</sub> 12⌉ = 4</code>비트, 시프터는 <code>⌈log<sub>2</sub> 6⌉ = 3</code>비트이므로 총 <code>5×3 + 4 + 3 = 22</code>비트입니다.",
    "id": "CA-405"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[워크북·계산] 6강 계산",
    "stemHtml": "내부 레지스터가 &lt;b&gt;32개&lt;/b&gt;(외부 입출력 경로 포함), ALU 연산이 &lt;b&gt;20종류&lt;/b&gt;, 시프터 연산이 &lt;b&gt;8종류&lt;/b&gt;인 처리장치에서 제어단어 <code>[A | B | D | F | H]</code>의 총 비트 수는?",
    "choices": [
      "23비트",
      "25비트",
      "26비트",
      "27비트"
    ],
    "answer": 2,
    "okMsg": "32+1=33가지이므로 A, B, D 각 6비트, F=5비트(20종), H=3비트(8종)로 총 6+6+6+5+3 = 26비트입니다.",
    "explanationHtml": "<code>R + 1 = 33</code>이므로 <code>A, B, D</code>는 각각 <code>⌈log<sub>2</sub> 33⌉ = 6</code>비트입니다. <code>F = ⌈log<sub>2</sub> 20⌉ = 5</code>비트, <code>H = ⌈log<sub>2</sub> 8⌉ = 3</code>비트이므로 총 <code>6×3 + 5 + 3 = 26</code>비트입니다.",
    "id": "CA-406"
  },
  {
    "topic": "3. 처리장치·마이크로연산",
    "source": "[워크북·계산] 6강 계산",
    "stemHtml": "내부 레지스터가 &lt;b&gt;64개&lt;/b&gt;(외부 입출력 경로 포함), ALU 연산이 &lt;b&gt;32종류&lt;/b&gt;, 시프터 연산이 &lt;b&gt;4종류&lt;/b&gt;인 처리장치에서 제어단어 <code>[A | B | D | F | H]</code>의 총 비트 수는?",
    "choices": [
      "25비트",
      "27비트",
      "30비트",
      "28비트"
    ],
    "answer": 3,
    "okMsg": "64+1=65가지이므로 A, B, D 각 7비트, F=5비트, H=2비트로 총 7+7+7+5+2 = 28비트입니다.",
    "explanationHtml": "<code>R + 1 = 65</code>이므로 <code>A, B, D</code>는 각각 <code>⌈log<sub>2</sub> 65⌉ = 7</code>비트입니다. <code>F = ⌈log<sub>2</sub> 32⌉ = 5</code>비트, <code>H = ⌈log<sub>2</sub> 4⌉ = 2</code>비트이므로 총 <code>7×3 + 5 + 2 = 28</code>비트입니다.",
    "id": "CA-407"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[워크북·계산] 7강 계산",
    "stemHtml": "마이크로프로그램 제어기의 제어기억장치(Control ROM)에 최대 &lt;b&gt;64개&lt;/b&gt;의 마이크로명령어를 저장할 수 있고, 처리장치 제어단어 <code>CW = 18</code>비트, 분기 제어(Load) <code>1</code>비트, 상태조건 &lt;b&gt;8종&lt;/b&gt; 선택 필드(<code>S</code>), 다음 주소 필드(<code>k</code>)로 구성될 때, 제어 ROM의 규격(워드 수 × 단어 비트 수)은?",
    "choices": [
      "64 × 22비트",
      "64 × 28비트",
      "64 × 27비트",
      "64 × 30비트"
    ],
    "answer": 1,
    "okMsg": "k=6(2^6=64), S=3(8종)이므로 단어 길이는 18 + 1 + 3 + 6 = 28비트, 규격은 64 × 28비트입니다.",
    "explanationHtml": "마이크로명령어 64개를 주소지정하려면 <code>k = log<sub>2</sub> 64 = 6</code>비트가 필요하고, 상태조건 8종은 <code>S = log<sub>2</sub> 8 = 3</code>비트입니다. 따라서 1워드 길이 = <code>CW + 1 + S + k = 18 + 1 + 3 + 6 = 28</code>비트이며 ROM 규격은 <code>64 × 28</code>비트입니다.",
    "id": "CA-408"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[워크북·계산] 7강 계산",
    "stemHtml": "제어주소레지스터(CAR)가 &lt;b&gt;8비트&lt;/b&gt;이고, 각 마이크로명령어가 제어단어 <code>CW = 20</code>비트, 분기 제어 <code>1</code>비트, 상태조건 &lt;b&gt;16종&lt;/b&gt; 선택 필드, 다음 주소 필드로 구성될 때, 이 제어 ROM의 총 비트 용량은?",
    "choices": [
      "6,400비트 (800바이트)",
      "8,192비트 (1,024바이트)",
      "8,448비트 (1,056바이트)",
      "8,704비트 (1,088바이트)"
    ],
    "answer": 2,
    "okMsg": "워드 수 2^8=256, 단어 길이 20+1+4+8=33비트이므로 총 256 × 33 = 8,448비트(1,056바이트)입니다.",
    "explanationHtml": "<code>k = 8</code>이므로 워드 수는 <code>2<sup>8</sup> = 256</code>개, 상태조건 16종이므로 <code>S = log<sub>2</sub> 16 = 4</code>비트입니다. 1워드 길이는 <code>20 + 1 + 4 + 8 = 33</code>비트이므로 총 용량은 <code>256 × 33 = 8,448</code>비트(= <code>1,056</code>바이트)입니다.",
    "id": "CA-409"
  },
  {
    "topic": "4. 제어장치·마이크로프로그램",
    "source": "[워크북·계산] 7강 계산",
    "stemHtml": "내부 레지스터 &lt;b&gt;7개&lt;/b&gt;(외부 입출력 포함), ALU 연산 &lt;b&gt;16종&lt;/b&gt;, 시프터 &lt;b&gt;4종&lt;/b&gt;인 처리장치를 제어하기 위해, 마이크로명령어 최대 &lt;b&gt;128개&lt;/b&gt;, 상태조건 &lt;b&gt;4종&lt;/b&gt;, 분기 제어 <code>1</code>비트를 포함하는 마이크로프로그램 제어 ROM을 설계할 때, ROM의 규격과 총 비트 용량은?",
    "choices": [
      "128 × 28비트 (총 3,584비트)",
      "128 × 24비트 (총 3,072비트)",
      "128 × 23비트 (총 2,944비트)",
      "128 × 25비트 (총 3,200비트)"
    ],
    "answer": 3,
    "okMsg": "CW = 3+3+3+4+2 = 15비트, k=7, S=2이므로 단어 길이 15+1+2+7 = 25비트, 총 128×25 = 3,200비트입니다.",
    "explanationHtml": "먼저 <code>R = 7</code>이므로 <code>R + 1 = 8</code> → <code>A, B, D</code>는 각 3비트, <code>F = 4</code>비트, <code>H = 2</code>비트로 <code>CW = 15</code>비트입니다. 128워드이므로 <code>k = 7</code>, 상태조건 4종이므로 <code>S = 2</code>가 되어 단어 길이 = <code>15 + 1 + 2 + 7 = 25</code>비트, 총 용량은 <code>128 × 25 = 3,200</code>비트입니다.",
    "id": "CA-410"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[워크북·계산] 8강 계산",
    "stemHtml": "주기억장치의 용량이 &lt;b&gt;1M × 32비트&lt;/b&gt;이고 1워드가 1개의 명령어 길이에 해당하는 컴퓨터에서, <code>(MAR, PC, MBR, IR)</code>의 비트 수를 순서대로 바르게 나열한 것은?",
    "choices": [
      "(20, 20, 32, 32)",
      "(20, 32, 20, 32)",
      "(16, 16, 32, 32)",
      "(32, 20, 32, 20)"
    ],
    "answer": 0,
    "okMsg": "주소 공간 1M = 2^20이므로 주소를 담는 MAR·PC는 20비트, 워드를 담는 MBR·IR은 32비트입니다.",
    "explanationHtml": "주기억장치 워드 수가 <code>1M = 2<sup>20</sup></code>개이므로 주소를 지정하는 &lt;b&gt;MAR&lt;/b&gt;과 &lt;b&gt;PC&lt;/b&gt;는 <code>20</code>비트입니다. 또한 1워드가 <code>32</code>비트이고 1명령어 = 1워드이므로 데이터·명령어를 저장하는 &lt;b&gt;MBR&lt;/b&gt;과 &lt;b&gt;IR&lt;/b&gt;은 <code>32</code>비트입니다.",
    "id": "CA-411"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[워크북·계산] 9강 계산",
    "stemHtml": "4단계(<code>k = 4</code>) 명령어 파이프라인 프로세서에서 해저드 없이 <code>n = 100</code>개의 명령어를 연속 실행할 때 소요되는 &lt;b&gt;총 클럭 수&lt;/b&gt;와 비파이프라인 방식(명령어당 4클럭) 대비 &lt;b&gt;속도향상률(Speedup)&lt;/b&gt;은? (소수점 셋째 자리에서 반올림)",
    "choices": [
      "104클럭, 약 3.85배",
      "103클럭, 약 3.88배",
      "100클럭, 4.00배",
      "103클럭, 약 3.96배"
    ],
    "answer": 1,
    "okMsg": "총 클럭 수는 k+(n-1) = 4+99 = 103클럭, 속도향상률은 400 / 103 ≈ 3.88배입니다.",
    "explanationHtml": "파이프라인 총 클럭 수는 <code>k + (n - 1) = 4 + (100 - 1) = 103</code>클럭입니다. 비파이프라인 실행에는 <code>4 × 100 = 400</code>클럭이 걸리므로 속도향상률 <code>S = 400 / 103 ≈ 3.883</code> → 약 <code>3.88</code>배입니다.",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-412"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[워크북·계산] 9강 계산",
    "stemHtml": "5단계 파이프라인의 각 단계 처리 시간이 <code>IF = 18ns, ID = 22ns, EX = 25ns, MEM = 20ns, WB = 15ns</code>이고, 단계 간 파이프라인 레지스터(래치) 지연이 <code>5ns</code>일 때, &lt;b&gt;1클럭 주기&lt;/b&gt;와 해저드 없이 <code>n = 50</code>개 명령어를 실행하는 &lt;b&gt;총 실행시간&lt;/b&gt;은?",
    "choices": [
      "클럭 주기 25ns, 총 실행시간 1,350ns",
      "클럭 주기 30ns, 총 실행시간 1,500ns",
      "클럭 주기 30ns, 총 실행시간 1,620ns",
      "클럭 주기 30ns, 총 실행시간 1,650ns"
    ],
    "answer": 2,
    "okMsg": "클럭 주기 = max(단계)+래치 = 25+5 = 30ns, 총 클럭 수 = 5+(50-1) = 54클럭이므로 54 × 30 = 1,620ns입니다.",
    "explanationHtml": "파이프라인 1클럭 주기는 가장 느린 단계에 래치 지연을 더한 <code>max(18, 22, 25, 20, 15) + 5 = 30ns</code>입니다. 50개 명령어 실행에 필요한 클럭 수는 <code>5 + (50 - 1) = 54</code>클럭이므로 총 시간은 <code>54 × 30ns = 1,620ns</code>입니다.",
    "explainDiagram": "ca_pipeline_4",
    "id": "CA-413"
  },
  {
    "topic": "5. CPU·파이프라인·RISC",
    "source": "[워크북·계산] 9강 계산",
    "stemHtml": "이상적인 기본 CPI가 <code>1.0</code>인 파이프라인 프로세서에서 전체 명령어 중 분기 명령어 비율이 &lt;b&gt;20%&lt;/b&gt;, 분기 명령어 중 실제로 분기가 발생하는(Taken) 비율이 &lt;b&gt;60%&lt;/b&gt;이며, 분기 발생 시 &lt;b&gt;3클럭&lt;/b&gt;의 스톨(지연)이 발생한다면 이 프로세서의 &lt;b&gt;유효 CPI&lt;/b&gt;는?",
    "choices": [
      "1.60",
      "1.24",
      "1.18",
      "1.36"
    ],
    "answer": 3,
    "okMsg": "유효 CPI = 1.0 + (0.20 × 0.60 × 3) = 1.0 + 0.36 = 1.36입니다.",
    "explanationHtml": "분기 해저드에 의한 명령어당 평균 지연 클럭 수는 <code>분기 비율 × 분기 발생 확률 × 지연 클럭 = 0.20 × 0.60 × 3 = 0.36</code>입니다. 따라서 <code>유효 CPI = 1.0 + 0.36 = 1.36</code>입니다.",
    "id": "CA-414"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[워크북·계산] 10강 계산",
    "stemHtml": "주기억장치 주소가 &lt;b&gt;32비트&lt;/b&gt;(바이트 주소지정)이고, 캐시 데이터 용량이 &lt;b&gt;64KB&lt;/b&gt;, 블록(라인) 크기가 &lt;b&gt;32B&lt;/b&gt;인 &lt;b&gt;직접 사상(Direct Mapping)&lt;/b&gt; 캐시에서 주소 분할 <code>(Tag, Index, Offset)</code>의 비트 수는?",
    "choices": [
      "(15, 12, 5)",
      "(16, 10, 6)",
      "(16, 11, 5)",
      "(17, 10, 5)"
    ],
    "answer": 2,
    "okMsg": "Offset=log2(32)=5, 라인 수=64KB/32B=2048(Index=11), Tag=32-11-5=16비트입니다.",
    "explanationHtml": "• <code>Offset = log<sub>2</sub>(32B) = 5</code>비트<br>• 캐시 라인 수 = <code>64KB / 32B = 2<sup>16</sup> / 2<sup>5</sup> = 2<sup>11</sup></code> → <code>Index = 11</code>비트<br>• <code>Tag = 32 - 11 - 5 = 16</code>비트입니다.",
    "explainDiagram": "ca_cache_map",
    "id": "CA-415"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[워크북·계산] 10강 계산",
    "stemHtml": "주기억장치 주소가 &lt;b&gt;24비트&lt;/b&gt;(바이트 주소지정)이고, 캐시 용량이 &lt;b&gt;16KB&lt;/b&gt;, 블록 크기가 &lt;b&gt;64B&lt;/b&gt;인 &lt;b&gt;4-way 집합연관(Set-Associative)&lt;/b&gt; 캐시에서 주소 분할 <code>(Tag, Set, Offset)</code>의 비트 수는?",
    "choices": [
      "(10, 8, 6)",
      "(11, 7, 6)",
      "(12, 8, 4)",
      "(12, 6, 6)"
    ],
    "answer": 3,
    "okMsg": "Offset=6비트, 총 블록 256개 ÷ 4-way = 64집합(Set=6비트), Tag=24-6-6=12비트입니다.",
    "explanationHtml": "• <code>Offset = log<sub>2</sub>(64B) = 6</code>비트<br>• 총 블록 수 = <code>16KB / 64B = 256</code>개, 4-way이므로 집합 수 = <code>256 / 4 = 64 = 2<sup>6</sup></code> → <code>Set = 6</code>비트<br>• <code>Tag = 24 - 6 - 6 = 12</code>비트입니다.",
    "explainDiagram": "ca_cache_map",
    "id": "CA-416"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[워크북·계산] 10강 계산",
    "stemHtml": "캐시 적중률 <code>h = 0.95</code>, 캐시 접근시간 <code>T<sub>c</sub> = 4ns</code>, 미스 시 주기억장치 접근시간 <code>T<sub>m</sub> = 84ns</code>일 때, 평균 메모리 접근시간 <code>AMAT = h·T<sub>c</sub> + (1 - h)·T<sub>m</sub></code>은?",
    "choices": [
      "8.0ns",
      "8.2ns",
      "6.4ns",
      "12.0ns"
    ],
    "answer": 0,
    "okMsg": "AMAT = 0.95 × 4 + 0.05 × 84 = 3.8 + 4.2 = 8.0ns입니다.",
    "explanationHtml": "주어진 식에 대입하면 <code>AMAT = 0.95 × 4ns + (1 - 0.95) × 84ns = 3.8ns + 4.2ns = 8.0ns</code>입니다. 적중률이 95%로 높아 주기억장치 단독(84ns)보다 10배 이상 빠른 평균 접근시간을 얻습니다.",
    "explainDiagram": "ca_mem_hierarchy",
    "id": "CA-417"
  },
  {
    "topic": "6. 기억장치·캐시·가상메모리",
    "source": "[워크북·계산] 11강 계산",
    "stemHtml": "가상주소 공간이 &lt;b&gt;4GB&lt;/b&gt;(32비트 바이트 주소), 물리적 주기억장치가 &lt;b&gt;512MB&lt;/b&gt;, 페이지 크기가 &lt;b&gt;4KB&lt;/b&gt;인 페이징 가상메모리 시스템에서 <code>(가상 페이지 번호 비트 수, 페이지 오프셋 비트 수, 물리 프레임 수)</code>는?",
    "choices": [
      "(20비트, 12비트, 65,536개)",
      "(20비트, 12비트, 131,072개)",
      "(22비트, 10비트, 131,072개)",
      "(17비트, 12비트, 131,072개)"
    ],
    "answer": 1,
    "okMsg": "4KB 페이지 → 오프셋 12비트, 가상 페이지 번호 = 32-12 = 20비트, 물리 프레임 수 = 512MB/4KB = 2^17 = 131,072개입니다.",
    "explanationHtml": "• 페이지 크기 <code>4KB = 2<sup>12</sup>B</code> → &lt;b&gt;오프셋 12비트&lt;/b&gt;<br>• 가상주소 32비트 중 &lt;b&gt;가상 페이지 번호(VPN) = 32 - 12 = 20비트&lt;/b&gt;<br>• 물리 프레임 수 = <code>512MB / 4KB = 2<sup>29</sup> / 2<sup>12</sup> = 2<sup>17</sup> = 131,072</code>개(128K개)입니다.",
    "id": "CA-418"
  },
  {
    "topic": "7. 입출력·버스·DMA",
    "source": "[워크북·계산] 13강 계산",
    "stemHtml": "시스템 버스의 최대 대역폭이 &lt;b&gt;100MB/s&lt;/b&gt;인 컴퓨터에서 전송 속도가 &lt;b&gt;10MB/s&lt;/b&gt;인 디스크 장치가 &lt;b&gt;DMA 사이클 스틸링(Cycle Stealing)&lt;/b&gt; 방식으로 &lt;b&gt;4MB&lt;/b&gt; 데이터를 주기억장치로 전송할 때, <code>(DMA의 버스 점유율, 총 전송 소요 시간)</code>은?",
    "choices": [
      "버스 점유율 10%, 소요 시간 0.4초(400ms)",
      "버스 점유율 10%, 소요 시간 0.04초(40ms)",
      "버스 점유율 25%, 소요 시간 0.4초(400ms)",
      "버스 점유율 4%, 소요 시간 0.25초(250ms)"
    ],
    "answer": 0,
    "okMsg": "DMA 버스 점유율은 10/100 = 10%, 총 전송 시간은 4MB / (10MB/s) = 0.4초(400ms)입니다.",
    "explanationHtml": "• &lt;b&gt;버스 점유율&lt;/b&gt;: 디스크 전송률 <code>10MB/s</code> ÷ 버스 대역폭 <code>100MB/s</code> = <code>10%</code> (나머지 90% 사이클은 CPU가 버스 사용)<br>• &lt;b&gt;총 전송 시간&lt;/b&gt;: <code>4MB ÷ 10MB/s = 0.4초 = 400ms</code>입니다.",
    "explainDiagram": "ca_io_dma",
    "id": "CA-419"
  },
  {
    "topic": "9. 전범위·복합통합",
    "source": "[워크북·계산] 15강 계산",
    "stemHtml": "실행 명령어 수가 <code>10<sup>10</sup></code>개인 프로그램을 &lt;b&gt;200 MIPS&lt;/b&gt; 성능의 단일 프로세서에서 실행할 때, 전체 실행시간 중 병렬화 가능한 비율이 <code>p = 0.8</code>(80%)이다. 이 프로그램을 <code>N = 8</code>개의 동일 프로세서로 병렬 실행할 때, 암달의 법칙(<code>S = 1 / ((1 - p) + p / N)</code>)에 의한 <code>(단일 실행시간, 속도향상률 S, 병렬 실행시간)</code>은?",
    "choices": [
      "단일 50초, S = 4.00배, 병렬 12.5초",
      "단일 50초, S ≈ 5.00배, 병렬 10초",
      "단일 50초, S ≈ 3.33배, 병렬 15초",
      "단일 20초, S ≈ 3.33배, 병렬 6초"
    ],
    "answer": 2,
    "okMsg": "단일 실행시간 10^10/(200×10^6) = 50초, S = 1/(0.2 + 0.1) ≈ 3.33배, 병렬 실행시간 50 / (10/3) = 15초입니다.",
    "explanationHtml": "• &lt;b&gt;단일 실행시간&lt;/b&gt;: <code>T<sub>1</sub> = 10<sup>10</sup> / (200 × 10<sup>6</sup>) = 50초</code><br>• &lt;b&gt;암달의 법칙 속도향상률&lt;/b&gt;: <code>S = 1 / ((1 - 0.8) + 0.8 / 8) = 1 / (0.2 + 0.1) = 10/3 ≈ 3.33배</code><br>• &lt;b&gt;병렬 실행시간&lt;/b&gt;: <code>T<sub>8</sub> = 50초 ÷ (10/3) = 15초</code>(순차 10초 + 병렬 40/8=5초)입니다.",
    "id": "CA-420"
  }
];
