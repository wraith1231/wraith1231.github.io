window.QUIZ_POOL = [
  {
    "source": "EP.01 하",
    "stemHtml": "추상 자료형(ADT, Abstract Data Type)을 구성하는 두 가지 핵심 요소로 가장 알맞은 것은?",
    "choices": [
      "데이터 객체의 집합과 허용되는 연산 명세",
      "CPU 클럭 주파수와 메인보드 버스 대역폭의 물리적 조합",
      "소스코드의 전체 줄 수와 컴파일러 버전 및 빌드 환경 설정",
      "변수 이름 명명 규칙과 모니터 해상도 출력 설정값"
    ],
    "answer": 0,
    "okMsg": "ADT는 '데이터 객체의 정의'와 '그 객체에 허용되는 연산들의 명세' 두 가지로 구성됩니다!",
    "explanationHtml": "ADT는 구현 세부 사항을 제외하고 데이터 객체와 연산의 입출력 명세(What)만 추상적으로 정의합니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 중 <strong>추상화(Abstraction)</strong>와 <strong>구체화(Implementation)</strong>의 관계에 대한 설명으로 옳은 것은?",
    "choices": [
      "추상화는 무엇(What)을, 구체화는 어떻게(How)를 다룬다",
      "추상화는 메모리 주소 계산만 다루고, 구체화는 수학 공식만 다룬다",
      "추상화는 반드시 배열로만 구현해야 하며 연결 리스트는 쓸 수 없다",
      "추상화와 구체화는 완전히 같은 개념으로 구분할 필요가 없다"
    ],
    "answer": 0,
    "okMsg": "ADT(추상화)는 What, 자료구조 구현(구체화)은 How에 해당합니다!",
    "explanationHtml": "What(연산 명세)과 How(내부 메모리 구현)를 분리하면 유지보수성과 교체 유연성이 극대화됩니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "자료구조 설계에서 외부 코드가 내부 저장 방식(배열·포인터 등)에 직접 접근하지 못하게 막고 오직 ADT 연산만 통하게 하는 원칙은?",
    "choices": [
      "정보 은닉 (Information Hiding)",
      "무한 재귀 (Infinite Recursion)",
      "전역 변수 남용 (Global Mutation)",
      "메모리 누수 (Memory Leak)"
    ],
    "answer": 0,
    "okMsg": "정보 은닉(Information Hiding)을 통해 내부 구현이 바뀌어도 외부 호출 코드를 보호할 수 있습니다!",
    "explanationHtml": "ADT 인터페이스 뒤에 내부 구현을 숨기는 것이 정보 은닉과 캡슐화의 핵심입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 중 현실 세계의 자료를 컴퓨터에서 다루기 위해 <strong>자료구조와 반드시 함께 고려해야 하는</strong> 핵심 짝꿍은?",
    "choices": [
      "알고리즘 (Algorithm)",
      "프린터 드라이버 (Printer Driver)",
      "화면 밝기 설정 (Display Brightness)",
      "마우스 감도 (Mouse DPI)"
    ],
    "answer": 0,
    "okMsg": "니클라우스 비르트의 명언처럼 '프로그램 = 자료구조 + 알고리즘'입니다!",
    "explanationHtml": "자료구조의 선택에 따라 연산 알고리즘의 시간·공간 효율이 극적으로 달라집니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 중 <strong>선형(Linear) 자료구조</strong>에 속하지 않는 것은?",
    "choices": [
      "배열 (Array)",
      "스택 (Stack)",
      "큐 (Queue)",
      "트리 (Tree)"
    ],
    "answer": 3,
    "okMsg": "배열·스택·큐·연결 리스트는 1:1 선형 구조이고, 트리·그래프는 1:N / N:M 비선형 구조입니다!",
    "explanationHtml": "선형 구조는 원소들이 앞뒤 1:1 순서로 이어지며, 트리는 계층적 1:N 비선형 구조입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "같은 <code>Stack ADT</code>(push, pop, peek)를 내부적으로 <strong>배열</strong>에서 <strong>연결 리스트</strong>로 교체했을 때, ADT 원칙을 잘 지킨 시스템에서 일어나는 변화로 옳은 것은?",
    "choices": [
      "ADT 인터페이스만 호출하던 외부 코드는 수정 없이 동작한다",
      "외부의 모든 함수 호출 문법과 매개변수 타입을 전부 새로 작성해야 한다",
      "스택의 LIFO 논리적 동작 규칙이 내부 구현에 따라 FIFO로 자동 변경된다",
      "연결 리스트는 메모리가 비연속적이므로 Stack ADT를 논리적으로 구현할 수 없다"
    ],
    "answer": 0,
    "okMsg": "ADT 인터페이스(What)가 동일하게 유지되므로 내부 구현(How)을 교체해도 외부 코드는 안전합니다!",
    "explanationHtml": "이것이 바로 추상 자료형(ADT)을 도입하는 가장 큰 소프트웨어 공학적 이점입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "다음 <보기> 중 ADT 명세서에 포함되어야 할 내용으로 <strong>옳은 것만</strong>을 모두 고른 것은?<br><blockquote>ㄱ. 데이터의 논리적 구조와 범위 &nbsp; ㄴ. 각 연산의 입력·출력 및 예외 조건 &nbsp; ㄷ. 특정 언어의 포인터 바이트 크기와 CPU 레지스터 번호</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ADT는 언어·하드웨어에 독립적인 데이터 범위(ㄱ)와 연산 명세(ㄴ)만 정의하며, 포인터 바이트 크기(ㄷ)는 구체화 영역입니다!",
    "explanationHtml": "ㄷ은 특정 프로그래밍 언어와 하드웨어에 종속된 구현 세부 사항이므로 ADT 명세에서 제외합니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "스토리 속 자판기 비유에서 <strong>음료 선택 버튼(외부 조작부)</strong>과 <strong>자판기 내부 배선·모터</strong>는 자료구조의 어떤 개념에 각각 대응하는가?",
    "choices": [
      "버튼: ADT 인터페이스(What) / 내부 배선: 구체화 구현(How)",
      "버튼: 구체화 구현(How) / 내부 배선: ADT 인터페이스(What)",
      "버튼: 시간 복잡도 / 내부 배선: 공간 복잡도",
      "버튼: 선형 구조 / 내부 배선: 비선형 구조"
    ],
    "answer": 0,
    "okMsg": "사용자가 누르는 버튼이 ADT 인터페이스(What), 덮개 안쪽 기계 장치가 구체화 구현(How)입니다!",
    "explanationHtml": "외부 사용자는 버튼(인터페이스)만 통해 안전하게 기능을 사용하고, 내부 기계가 교체되어도 사용법은 같습니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "한 연구실의 기존 코드에서 여러 외부 모듈이 미궁 자원 배열의 인덱스를 직접 수정하다가 연쇄 붕괴가 발생했다. 이를 해결하기 위해 가장 먼저 적용해야 할 자료구조 설계 원칙은?",
    "choices": [
      "자원 배열의 크기를 무조건 10배 늘리고 기존 외부 모듈의 직접 인덱스 접근을 그대로 유지한다",
      "내부 저장소를 은닉하고 검증된 ADT 연산 인터페이스로만 접근하게 분리한다",
      "모든 연산의 예외 처리와 경계 검사를 삭제해 오류가 화면에 표시되지 않도록 사전에 차단한다",
      "모든 배열 변수 이름을 한 글자로 줄여 전체 메모리 점유량과 접근 지연 시간을 단축한다"
    ],
    "answer": 1,
    "okMsg": "내부 저장소를 숨기고(정보 은닉) 불변식·임계치 검증이 내장된 ADT 연산만 노출해야 연쇄 오염을 차단할 수 있습니다!",
    "explanationHtml": "데이터 무결성(Invariant)을 지키려면 외부의 무분별한 직접 접근을 차단하고 검증된 ADT 연산을 강제해야 합니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "자료구조에서 <strong>논리적 구조(추상화)</strong>와 <strong>물리적 저장 구조(구체화)</strong>의 관계에 대한 설명으로 <u>틀린</u> 것은?",
    "choices": [
      "배열은 논리적 순서와 물리적 메모리 연속 배치가 일치하는 대표적인 구조이다",
      "연결 리스트는 논리적으로는 순서가 있지만 물리적 메모리에서는 흩어져 저장될 수 있다",
      "하나의 ADT(예: 우선순위 큐)는 배열, 연결 리스트, 힙 등 서로 다른 물리적 구조로 구현할 수 있다",
      "모든 자료구조는 반드시 논리적 순서와 물리적 메모리 주소가 1:1로 연속 일치해야만 한다"
    ],
    "answer": 3,
    "okMsg": "연결 리스트나 트리처럼 물리적 메모리가 비연속적이어도 포인터(링크)로 논리적 구조를 완벽히 표현할 수 있습니다!",
    "explanationHtml": "논리적 관계와 물리적 저장이 항상 같을 필요는 없으며, 이 차이가 배열과 연결 리스트의 핵심 트레이드오프를 만듭니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "어떤 알고리즘의 기본 연산 횟수가 <code>T(n) = 5n² + 120n + 400</code>일 때, 빅오(Big-O) 표기법으로 바르게 나타낸 것은?",
    "choices": [
      "O(n)",
      "O(n log n)",
      "O(n²)",
      "O(n³)"
    ],
    "answer": 2,
    "okMsg": "빅오 표기법은 최고차항(n²)만 남기고 상수 계수(5)와 하위 항(120n + 400)을 제거합니다!",
    "explanationHtml": "<code>n</code>이 커질수록 최고차항 <code>n²</code>가 지배적이므로 <code>O(n²)</code>입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "다음 시간 복잡도를 <strong>실행 속도가 가장 빠른 것부터 느린 순서대로</strong> 바르게 나열한 것은?",
    "choices": [
      "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)",
      "O(1) < O(n) < O(log n) < O(n²) < O(n log n) < O(2ⁿ)",
      "O(log n) < O(1) < O(n) < O(n log n) < O(2ⁿ) < O(n²)",
      "O(1) < O(log n) < O(n log n) < O(n) < O(n²) < O(2ⁿ)"
    ],
    "answer": 0,
    "okMsg": "상수(1) < 로그(log n) < 선형(n) < 선형로그(n log n) < 이차(n²) < 지수(2ⁿ) 순입니다!",
    "explanationHtml": "알고리즘 효율 분석에서 이 6단계 성장률 순서는 반드시 암기해야 할 기본 뼈대입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "점근적 표기법 3종 중 <strong>알고리즘 실행 시간의 최악 상한(Upper Bound)</strong>을 나타내는 기호는?",
    "choices": [
      "O (Big-O)",
      "Ω (Big-Omega)",
      "o (Little-o)",
      "∑ (Sigma)"
    ],
    "answer": 0,
    "okMsg": "빅오(O)는 상한, 빅오메가(Ω)는 하한, 빅세타(Θ)는 상·하한이 일치하는 밀착 한계입니다!",
    "explanationHtml": "실무에서는 최악의 상황에서도 성능을 보증하기 위해 상한인 <code>O(g(n))</code>을 가장 많이 사용합니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "알고리즘의 효율성을 측정할 때 실제 실행 시간(초) 대신 <strong>빅오 시간 복잡도</strong>를 사용하는 가장 큰 이유는?",
    "choices": [
      "CPU 성능, 운영체제, 언어 환경과 무관하게 입력 크기 n 증가에 따른 알고리즘 자체의 성장률을 비교할 수 있기 때문이다",
      "스톱워치로 시간을 재면 항상 0초만 측정되어 비교가 불가능하기 때문이다",
      "빅오 표기법은 입력 크기가 10 이하인 초소형 데이터에서만 정확하기 때문이다",
      "공간 복잡도를 측정할 필요가 완전히 사라지기 때문이다"
    ],
    "answer": 0,
    "okMsg": "하드웨어 성능에 좌우되지 않고 입력 규모 증가에 따른 본질적 확장성(Scalability)을 비교하기 위함입니다!",
    "explanationHtml": "좋은 컴퓨터에서 돌린 <code>O(n²)</code>도 <code>n</code>이 커지면 결국 느린 컴퓨터의 <code>O(n log n)</code>에게 추월당합니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "알고리즘이 실행되는 동안 추가로 필요로 하는 <strong>메모리 사용량</strong>을 입력 크기 <code>n</code>의 함수로 분석하는 척도는?",
    "choices": [
      "공간 복잡도 (Space Complexity)",
      "시간 복잡도 (Time Complexity)",
      "네트워크 대역폭 (Bandwidth)",
      "코드 가독성 (Readability)"
    ],
    "answer": 0,
    "okMsg": "실행 연산 횟수는 시간 복잡도, 실행 중 필요한 메모리 크기는 공간 복잡도입니다!",
    "explanationHtml": "시간이 빨라도 <code>O(n²)</code> 메모리를 쓰면 대용량 데이터에서 메모리 부족(OOM)으로 시스템이 뻗을 수 있습니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "시간 복잡도가 <strong><code>O(n²)</code></strong>인 알고리즘에서 입력 데이터 크기 <code>n</code>이 <strong>5배</strong> 증가했을 때, 예상되는 연산 횟수는 대략 몇 배로 증가하는가?",
    "choices": [
      "약 5배",
      "약 10배",
      "약 25배",
      "약 125배"
    ],
    "answer": 2,
    "okMsg": "O(n²)에서 입력이 5배 늘면 연산량은 5² = 25배로 폭증합니다!",
    "explanationHtml": "<code>(5n)² = 25n²</code>이므로 입력이 5배 증가하면 연산 시간은 약 25배 늘어납니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "다음 코드 조각의 시간 복잡도는?<br><blockquote><code>i = n<br>while i > 1:<br>&nbsp;&nbsp;&nbsp;&nbsp;i = i // 2</code></blockquote>",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "answer": 1,
    "okMsg": "매 반복마다 탐색 범위가 절반(÷2)으로 줄어들므로 실행 횟수는 log₂ n번, 즉 O(log n)입니다!",
    "explanationHtml": "<code>n</code>을 2로 몇 번 나누어야 1 이하가 되는지가 바로 <code>log₂ n</code>이므로 시간 복잡도는 <code>O(log n)</code>입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "다음 <코드>의 시간 복잡도와 추가 공간 복잡도(입력 배열 제외)를 올바르게 짝지은 것은?<br><blockquote><code>total = 0<br>for x in arr: total += x</code> (단, <code>len(arr) = n</code>)</blockquote>",
    "choices": [
      "시간 O(n), 추가 공간 O(1)",
      "시간 O(1), 추가 공간 O(n)",
      "시간 O(n²), 추가 공간 O(1)",
      "시간 O(n), 추가 공간 O(n)"
    ],
    "answer": 0,
    "okMsg": "원소 n개를 한 번 순회하므로 시간 O(n), 누적 변수 total 하나만 쓰므로 추가 공간 O(1)입니다!",
    "explanationHtml": "입력 크기가 커져도 추가 변수는 <code>total</code> 하나뿐이므로 보조 공간 복잡도는 상수 <code>O(1)</code>입니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "다음 중 빅오 표기법의 수학적 성질에 대한 설명으로 <u>틀린</u> 것은?",
    "choices": [
      "f(n) = 1000n + 5000이면 f(n) = O(n)이다",
      "f(n) = 2n² + 3n이면 f(n) = O(n³)이라고 표기해도 상한 정의상 참이다",
      "이중 반복문에서 안쪽 루프가 항상 상수 10번만 돈다면 전체 시간 복잡도는 O(n²)이다",
      "서로 독립적인 두 연산 O(n)과 O(n log n)을 순차 실행하면 전체는 O(n log n)이다"
    ],
    "answer": 2,
    "okMsg": "안쪽 루프가 입력 n과 무관하게 상수 10번만 돈다면 총 연산은 10n번이므로 O(n²)이 아니라 O(n)입니다!",
    "explanationHtml": "바깥 루프 <code>n</code>번 × 안쪽 상수 10번 = <code>10n = O(n)</code>입니다. 이중 루프라고 무조건 <code>O(n²)</code>이 아닙니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "알고리즘 A는 <code>T_A(n) = 100n</code>이고, 알고리즘 B는 <code>T_B(n) = 2n²</code>이다. <code>n</code>이 매우 커지는 대규모 환경과 소규모 환경에 대한 분석으로 가장 옳은 것은?",
    "choices": [
      "n < 50에서는 B가 더 적은 연산을 수행하지만, n > 50 이후부터는 A가 압도적으로 유리해진다",
      "모든 자연수 n에 대해 A가 항상 B보다 적은 연산을 수행한다",
      "모든 자연수 n에 대해 B가 항상 A보다 적은 연산을 수행한다",
      "두 알고리즘의 빅오 복잡도는 모두 O(n²)으로 동일하다"
    ],
    "answer": 0,
    "okMsg": "100n = 2n²의 교차점이 n = 50! n < 50에서는 B가 작지만, 대규모(n > 50)에서는 O(n)인 A가 압승합니다!",
    "explanationHtml": "이것이 빅오가 '충분히 큰 n(점근적)'에서 상수 계수보다 차수를 우선시하는 정확한 수학적 이유입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "배열(Array)에서 인덱스를 알 때 특정 원소에 접근하는 <strong>임의 접근(Random Access)</strong>의 시간 복잡도는?",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    "answer": 0,
    "okMsg": "배열은 연속 메모리에 저장되므로 base + i × size 수식 한 번으로 O(1)에 즉시 접근합니다!",
    "explanationHtml": "물리적 메모리 연속성 덕분에 인덱스 계산만으로 상수 시간 <code>O(1)</code>에 접근할 수 있습니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "시작 주소가 <code>1000</code>이고 원소 1개의 크기가 <code>4바이트</code>인 1차원 정수 배열 <code>A</code>에서 <code>A[5]</code>의 메모리 주소는? (단, 인덱스는 0부터 시작)",
    "choices": [
      "1005",
      "1016",
      "1020",
      "1024"
    ],
    "answer": 2,
    "okMsg": "1000 + 5 × 4 = 1020!",
    "explanationHtml": "<code>addr(A[5]) = 1000 + 5 × 4 = 1020</code>입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "원소의 대부분이 0으로 채워진 거대한 행렬을 메모리 효율적으로 저장하기 위해 <code>(행, 열, 값)</code> 형태로 0이 아닌 원소만 저장하는 대상은?",
    "choices": [
      "희소행렬 (Sparse Matrix)",
      "단위행렬 (Identity Matrix)",
      "완전이진트리 (Complete Binary Tree)",
      "원형 큐 (Circular Queue)"
    ],
    "answer": 0,
    "okMsg": "대부분의 원소가 0인 희소행렬(Sparse Matrix)은 3원소 튜플(row, col, val)로 압축 저장합니다!",
    "explanationHtml": "0이 아닌 유효 원소만 3원소 표현으로 저장하면 메모리 낭비를 획기적으로 줄일 수 있습니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "크기 <code>n</code>인 배열의 맨 앞(인덱스 0)에 새 원소를 삽입하거나 삭제할 때의 시간 복잡도는?",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "answer": 2,
    "okMsg": "뒤에 있는 n개의 원소를 모두 한 칸씩 밀거나 당겨야 하므로 O(n)이 걸립니다!",
    "explanationHtml": "배열은 조회가 <code>O(1)</code>인 대신 중간·맨 앞 삽입/삭제 시 이동 비용 <code>O(n)</code>이 발생합니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "C 언어나 파이썬(NumPy 기본)에서 2차원 배열을 1차원 메모리에 저장할 때 사용하는 표준 배치 방식은?",
    "choices": [
      "행우선 (Row-Major)",
      "열우선 (Column-Major)",
      "대각선 우선 (Diagonal-Major)",
      "무작위 해시 배치 (Random Hash)"
    ],
    "answer": 0,
    "okMsg": "C, C++, Java, Python 등은 같은 행의 원소들을 메모리에 나란히 두는 행우선(Row-Major) 방식을 씁니다!",
    "explanationHtml": "행우선 배치에서는 안쪽 반복문이 열 인덱스(<code>j</code>)를 증가시킬 때 캐시 지역성이 극대화됩니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "크기가 <code>4 × 5</code>(4행 5열)이고 시작 주소가 <code>2000</code>, 원소 크기가 <code>4바이트</code>인 2차원 배열 <code>A</code>가 <strong>행우선(Row-Major)</strong>으로 저장될 때, <code>A[2][3]</code>의 메모리 주소는? (0-indexed)",
    "choices": [
      "2044",
      "2052",
      "2056",
      "2060"
    ],
    "answer": 1,
    "okMsg": "2000 + (2 × 5 + 3) × 4 = 2000 + 13 × 4 = 2052!",
    "explanationHtml": "행우선 공식 <code>base + (i × C + j) × s = 2000 + (2×5 + 3)×4 = 2052</code>입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "열의 개수가 <code>C</code>, 0이 아닌 원소 개수가 <code>t</code>인 희소행렬 3원소 표현에서 <strong>단순 전치</strong>와 <strong>빠른 전치(Fast Transpose)</strong>의 시간 복잡도를 순서대로 바르게 짝지은 것은?",
    "choices": [
      "O(C · t) / O(C + t)",
      "O(C + t) / O(C · t)",
      "O(t²) / O(1)",
      "O(C²) / O(log t)"
    ],
    "answer": 0,
    "okMsg": "단순 전치는 열마다 전체 스캔 O(C·t), 빠른 전치는 시작 위치 사전 계산으로 O(C + t)입니다!",
    "explanationHtml": "<code>row_terms</code>와 <code>starting_pos</code> 보조 배열을 활용해 1회 순회로 배치하므로 <code>O(C + t)</code>로 단축됩니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "행우선(Row-Major)으로 저장된 <code>1000 × 1000</code> 2차원 배열의 모든 원소 합을 구할 때, <code>A[i][j]</code>를 <strong>행 기준(바깥 i, 안쪽 j)</strong>으로 순회하는 것이 <strong>열 기준(바깥 j, 안쪽 i)</strong>보다 훨씬 빠른 이유는?",
    "choices": [
      "행 기준 순회가 전체 덧셈 횟수를 절반으로 줄여 주기 때문이다",
      "메모리에 연속 배치된 인접 주소를 순서대로 읽어 CPU 캐시 적중률(공간 지역성)이 높아지기 때문이다",
      "열 기준 순회는 배열의 마지막 행을 아예 접근할 수 없기 때문이다",
      "행 기준 순회에서는 빅오 시간 복잡도가 O(n²)에서 O(n)으로 낮아지기 때문이다"
    ],
    "answer": 1,
    "okMsg": "연산 횟수는 O(R·C)로 같지만, 연속 메모리를 순서대로 읽는 공간 지역성 덕분에 캐시 히트율이 압도적으로 높습니다!",
    "explanationHtml": "열 기준 순회는 매 스텝마다 <code>C × size</code>만큼 멀리 점프해 캐시 미스가 반복 발생합니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "<code>100 × 100</code> 정수(4바이트) 행렬을 3원소 표현(메타 행 1개 포함, 행당 3정수 = 12바이트)으로 저장할 때, 일반 2차원 배열보다 <strong>메모리를 절약하기 위한 0이 아닌 원소 수 <code>t</code>의 최대 상한</strong>에 가장 가까운 값은?",
    "choices": [
      "약 3,332개 미만",
      "약 5,000개 미만",
      "약 7,500개 미만",
      "약 9,999개 미만"
    ],
    "answer": 0,
    "okMsg": "일반 배열은 10,000×4 = 40,000B, 3원소 표현은 (t+1)×12B → t+1 < 3333.3이므로 약 3,332개 미만일 때 이득!",
    "explanationHtml": "3원소 표현은 원소 하나당 3개의 정수를 쓰므로, 0이 아닌 원소가 전체의 <strong>1/3 미만</strong>일 때부터 메모리가 절약됩니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "희소행렬 빠른 전치에서 <code>starting_pos[0] = 0</code>이고 <code>row_terms = [2, 0, 3, 1]</code>일 때, <code>starting_pos</code> 배열의 값으로 올바른 것은?",
    "choices": [
      "[0, 2, 2, 5]",
      "[0, 2, 3, 6]",
      "[2, 2, 5, 6]",
      "[0, 1, 2, 3]"
    ],
    "answer": 0,
    "okMsg": "starting_pos[i] = starting_pos[i-1] + row_terms[i-1] → [0, 0+2=2, 2+0=2, 2+3=5]!",
    "explanationHtml": "0번 열에 2개(인덱스 0~1), 1번 열에 0개, 2번 열에 3개(인덱스 2~4), 3번 열에 1개(인덱스 5)가 배치됩니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "스택(Stack) 자료구조의 입출력 원리를 가장 정확하게 설명하는 약어는?",
    "choices": [
      "LIFO (Last-In, First-Out)",
      "FIFO (First-In, First-Out)",
      "LILO (Last-In, Last-Out)",
      "RANDOM (임의 입출력)"
    ],
    "answer": 0,
    "okMsg": "스택은 가장 나중에 들어온 원소가 가장 먼저 나가는 후입선출(LIFO) 구조입니다!",
    "explanationHtml": "입구와 출구가 <code>top</code> 한 곳뿐이므로 <code>LIFO</code> 원리로 동작합니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "스택이 이미 가득 찬 상태(<code>top == MAX - 1</code>)에서 새로운 원소를 <code>push</code>하려고 할 때 발생하는 오류는?",
    "choices": [
      "스택 오버플로 (Stack Overflow)",
      "스택 언더플로 (Stack Underflow)",
      "데드락 (Deadlock)",
      "캐시 히트 (Cache Hit)"
    ],
    "answer": 0,
    "okMsg": "가득 찬 스택에 push하면 Overflow, 텅 빈 스택에서 pop하면 Underflow입니다!",
    "explanationHtml": "배열 기반 고정 크기 스택에서는 <code>push</code> 전에 <code>isFull()</code>을, <code>pop</code> 전에 <code>isEmpty()</code>를 반드시 확인해야 합니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "스택의 <code>push</code>, <code>pop</code>, <code>peek</code> 연산의 시간 복잡도는 모두 얼마인가?",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    "answer": 0,
    "okMsg": "세 연산 모두 맨 위 인덱스 top 하나만 참조·갱신하므로 상수 시간 O(1)입니다!",
    "explanationHtml": "다른 원소들을 이동시킬 필요가 전혀 없으므로 항상 <code>O(1)</code>에 완료됩니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "초기에 비어 있는 스택에 <code>push(1) → push(2) → pop() → push(3) → push(4) → pop()</code> 순서로 연산을 수행했을 때, 마지막에 <code>peek()</code>이 반환하는 값은?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "okMsg": "[1] → [1,2] → [1] → [1,3] → [1,3,4] → [1,3]이므로 맨 위(top)는 3입니다!",
    "explanationHtml": "2와 4가 차례로 <code>pop</code>되어 스택에는 아래부터 <code>1, 3</code>이 남으므로 <code>peek()</code>은 <code>3</code>을 반환합니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "다음 중 스택(Stack) 자료구조가 가장 직접적으로 활용되는 사례와 거리가 <u>먼</u> 것은?",
    "choices": [
      "함수 호출 및 재귀 실행 시 복귀 주소 관리(시스템 호출 스택)",
      "문서 편집기의 실행 취소(Undo) 및 웹 브라우저 뒤로 가기",
      "괄호 짝 검사 및 미로 탐색 백트래킹",
      "프린터 인쇄 대기열의 선착순 작업 처리"
    ],
    "answer": 3,
    "okMsg": "프린터 인쇄 대기열은 먼저 온 작업을 먼저 처리하는 선입선출(FIFO) 큐(Queue)의 대표 응용입니다!",
    "explanationHtml": "역순 복귀·중첩 구조는 스택(LIFO), 선착순 대기 처리는 큐(FIFO)를 사용합니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "괄호 유효성 검사에서 단순 정수 카운터(여는 괄호 +1, 닫는 괄호 -1)만 쓰지 않고 <strong>스택</strong>을 써야 하는 결정적 반례 문자열은?",
    "choices": [
      "((()))",
      "()[]{}",
      "([)]",
      "(())()"
    ],
    "answer": 2,
    "okMsg": "([)]는 각 괄호 종류별 개수는 맞지만 중첩 순서가 어긋나 있어, 스택으로만 정확히 오류를 잡아낼 수 있습니다!",
    "explanationHtml": "스택은 가장 최근에 열린 <code>[</code>가 <code>)</code>보다 먼저 닫혀야 함을 <code>pop()</code> 비교로 즉시 검출합니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "입력 순서가 <code>1, 2, 3, 4</code>일 때, 하나의 스택에 순서대로 <code>push</code>하고 적절한 시점에 <code>pop</code>하여 <strong>절대 만들 수 없는</strong> 출력 수열은?",
    "choices": [
      "4, 3, 2, 1",
      "2, 1, 4, 3",
      "3, 4, 2, 1",
      "3, 1, 2, 4"
    ],
    "answer": 3,
    "okMsg": "3이 먼저 출력되려면 1, 2가 이미 스택 아래에 깔려 있으므로(아래부터 1, 2), 1보다 2가 반드시 먼저 나와야 합니다!",
    "explanationHtml": "<code>3</code>을 꺼낸 직후 스택에는 <code>[1, 2]</code>(top=2)가 남아 있으므로 <code>1</code>이 <code>2</code>보다 먼저 나올 수 없습니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "재귀 함수에서 종료 조건(Base Case)을 빠뜨렸을 때 <strong>Stack Overflow</strong>가 발생하는 직접적인 이유는?",
    "choices": [
      "함수가 반환(pop)되지 못한 채 호출될 때마다 활성화 레코드(스택 프레임)가 시스템 호출 스택에 무한히 push되기 때문이다",
      "재귀 함수는 스택 대신 항상 큐(Queue)를 사용하기 때문이다",
      "종료 조건이 없으면 CPU가 덧셈 연산을 멈추기 때문이다",
      "스택의 크기가 함수 호출 한 번마다 절반으로 줄어들기 때문이다"
    ],
    "answer": 0,
    "okMsg": "pop(함수 반환) 없이 활성화 레코드가 계속 push되면서 호출 스택 메모리 상한을 초과해 Stack Overflow가 발생합니다!",
    "explanationHtml": "재귀 함수는 반드시 언젠가 종료 조건에 도달해 스택 프레임이 차례로 <code>pop</code>되며 되감겨야 합니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "괄호 검사 알고리즘에서 문자열을 끝까지 다 읽은 뒤 <strong>마지막에 <code>isEmpty() == True</code>를 반드시 확인해야 하는</strong> 이유는 어떤 입력을 걸러내기 위함인가?",
    "choices": [
      "닫는 괄호가 먼저 나오는 입력 (예: \")(\")",
      "짝이 어긋나게 교차된 입력 (예: \"([)]\")",
      "여는 괄호만 남고 닫히지 않은 입력 (예: \"((()\")",
      "빈 문자열 입력 (예: \"\")"
    ],
    "answer": 2,
    "okMsg": "\"((()\"처럼 중간에 짝 오류는 없었지만 닫히지 않은 여는 괄호가 스택에 남아 있는 경우를 마지막 isEmpty()로 잡아냅니다!",
    "explanationHtml": "문자열 종료 시 스택에 원소가 남아 있다면 닫히지 않은 여는 괄호가 존재하므로 <code>False</code>를 반환해야 합니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "크기가 <code>5</code>인 배열 기반 스택(초기 <code>top = -1</code>)에 <code>push</code>를 4번, <code>pop</code>을 2번, <code>push</code>를 3번 순서대로 실행했을 때 최종 <code>top</code> 인덱스와 스택 상태는?",
    "choices": [
      "top = 4, 가득 참 (isFull = True)",
      "top = 5, 오버플로 발생",
      "top = 3, 여유 공간 1칸",
      "top = -1, 비어 있음 (isEmpty = True)"
    ],
    "answer": 0,
    "okMsg": "-1 + 4 = 3 → 3 - 2 = 1 → 1 + 3 = 4! 크기 5 배열(인덱스 0~4)에서 top = 4는 딱 가득 찬 상태(isFull)입니다!",
    "explanationHtml": "총 <code>4 - 2 + 3 = 5</code>개의 원소가 들어가 <code>top = 4 = MAX - 1</code>로 오버플로 없이 정확히 가득 찼습니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "중위 표기식 <code>A + B * C</code>를 <strong>후위 표기법(Postfix)</strong>으로 바르게 변환한 것은?",
    "choices": [
      "A B + C *",
      "A B C * +",
      "+ A * B C",
      "A * B + C"
    ],
    "answer": 1,
    "okMsg": "곱셈(B * C → B C *)이 먼저 결합한 뒤 A와 더해지므로 A B C * +입니다!",
    "explanationHtml": "우선순위가 높은 <code>*</code>가 먼저 수행되어 <code>B C *</code>가 되고, 그 결과와 <code>A</code>가 <code>+</code>로 결합해 <code>A B C * +</code>가 됩니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "중위 표기식 <code>(A + B) * C</code>를 <strong>후위 표기법(Postfix)</strong>으로 바르게 변환한 것은?",
    "choices": [
      "A B + C *",
      "A B C * +",
      "A B C + *",
      "* + A B C"
    ],
    "answer": 0,
    "okMsg": "괄호 안의 A + B가 먼저 A B +로 변환된 뒤 C와 곱해져 A B + C *가 됩니다!",
    "explanationHtml": "후위 표기법에서는 괄호 없이도 연산 순서가 <code>A B + C *</code>로 유일하게 결정됩니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "후위 표기식 <code>5 3 + 2 *</code>를 스택으로 계산한 결과값은?",
    "choices": [
      "11",
      "13",
      "16",
      "30"
    ],
    "answer": 2,
    "okMsg": "(5 + 3) × 2 = 8 × 2 = 16!",
    "explanationHtml": "<code>5, 3</code>을 push → <code>+</code>로 <code>8</code> push → <code>2</code> push → <code>*</code>로 <code>16</code>이 됩니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "컴퓨터가 수식을 계산할 때 중위 표기법 대신 <strong>후위 표기법(Postfix)</strong>을 선호하는 가장 큰 이유는?",
    "choices": [
      "괄호와 연산자 우선순위를 따질 필요 없이 스택 하나로 왼쪽에서 오른쪽으로 1회 순회(O(n)) 계산이 가능하기 때문이다",
      "후위 표기법은 덧셈과 뺄셈만 지원하고 곱셈은 생략하기 때문이다",
      "후위 표기법은 항상 중위 표기법보다 문자 길이가 절반 이하이기 때문이다",
      "스택을 전혀 사용하지 않고 배열 인덱스 0번만 읽기 때문이다"
    ],
    "answer": 0,
    "okMsg": "괄호 제거 + 우선순위 내재화 + 단일 왼쪽→오른쪽 O(n) 스캔 계산이 후위 표기법의 핵심 장점입니다!",
    "explanationHtml": "컴파일러는 중위 수식을 후위 수식(또는 AST)으로 바꾼 뒤 스택 머신에서 빠르게 평가합니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "후위 표기식 <code>9 4 -</code>를 스택으로 계산할 때, <code>-</code> 연산자를 만나면 먼저 <code>pop</code>되는 값(<code>op2</code>)과 두 번째로 <code>pop</code>되는 값(<code>op1</code>)의 계산 결과는?",
    "choices": [
      "5 (op1 - op2 = 9 - 4)",
      "-5 (op2 - op1 = 4 - 9)",
      "13 (op1 + op2 = 9 + 4)",
      "36 (op1 × op2 = 9 × 4)"
    ],
    "answer": 0,
    "okMsg": "스택에 9 다음 4가 들어가므로, 먼저 꺼낸 4가 오른쪽(op2), 나중에 꺼낸 9가 왼쪽(op1) → 9 - 4 = 5!",
    "explanationHtml": "비교환 연산자(<code>-</code>, <code>/</code>)는 반드시 <code>두 번째 pop - 첫 번째 pop</code> 순서로 계산해야 합니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "중위→후위 변환 알고리즘에서 여는 괄호 <code>(</code>의 <strong>스택 밖 우선순위(ICP)</strong>와 <strong>스택 안 우선순위(ISP)</strong> 설정으로 올바른 것은?",
    "choices": [
      "ICP는 가장 높고, ISP는 가장 낮다",
      "ICP는 가장 낮고, ISP는 가장 높다",
      "ICP와 ISP 모두 가장 높다",
      "ICP와 ISP 모두 가장 낮다"
    ],
    "answer": 0,
    "okMsg": "들어올 때(ICP)는 어떤 연산자 위에도 바로 push되도록 최상위, 들어간 뒤(ISP)는 괄호 안 연산자들이 위에 쌓이도록 최하위!",
    "explanationHtml": "<code>(</code>는 <code>)</code>를 만날 때까지 스택에서 밀려나면 안 되므로 <code>ISP</code>를 가장 낮게 설정합니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "후위 표기식 <code>6 2 + 3 * 4 2 / -</code>를 스택으로 계산한 최종 결과값은?",
    "choices": [
      "18",
      "20",
      "22",
      "24"
    ],
    "answer": 2,
    "okMsg": "(6 + 2) × 3 - (4 / 2) = 24 - 2 = 22!",
    "explanationHtml": "<code>6 2 + → 8</code>, <code>8 3 * → 24</code>, <code>4 2 / → 2</code>, <code>24 2 - → 22</code>입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "중위 표기식 <code>A * B + C / D</code>를 후위 표기법으로 바르게 변환한 것은?",
    "choices": [
      "A B * C D / +",
      "A B C D * / +",
      "A B + C D * /",
      "A B * C + D /"
    ],
    "answer": 0,
    "okMsg": "(A * B) → A B *, (C / D) → C D /, 두 결과를 +로 묶어 A B * C D / +!",
    "explanationHtml": "곱셈과 나눗셈이 각각 먼저 변환된 뒤 마지막에 덧셈 <code>+</code>가 맨 뒤에 붙습니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "중위 표기식 <code>(A + B) * (C - D) / E</code>를 후위 표기법으로 변환할 때, <strong><code>/</code> 기호가 입력되는 시점</strong>에 연산자 스택에서 <code>pop</code>되어 출력되는 연산자는?",
    "choices": [
      "+",
      "-",
      "*",
      "아무것도 pop되지 않는다"
    ],
    "answer": 2,
    "okMsg": "(A+B)와 (C-D)는 이미 닫혀 스택에 *만 남아 있으며, /와 *는 우선순위가 같으므로 *가 먼저 pop됩니다!",
    "explanationHtml": "좌결합 연산자인 <code>*</code>와 <code>/</code>는 우선순위가 같으므로 스택 안의 <code>*</code>를 먼저 <code>pop</code>한 뒤 <code>/</code>를 <code>push</code>합니다. 최종 결과: <code>A B + C D - * E /</code>."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "후위 표기식 <code>2 3 4 * + 5 -</code>를 스택으로 평가하는 도중, 피연산자 스택에 <strong>동시에 들어 있는 원소의 최대 개수</strong>는?",
    "choices": [
      "2개",
      "3개",
      "4개",
      "5개"
    ],
    "answer": 1,
    "okMsg": "2, 3, 4가 차례로 push될 때 [2, 3, 4]로 최대 3개! 이후 *에서 2개로 줄어들며 끝까지 3개를 넘지 않습니다!",
    "explanationHtml": "스택 변화: <code>[2] → [2,3] → [2,3,4](최대 3) → [2,12] → [14] → [14,5] → [9]</code>입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "큐(Queue) 자료구조의 입출력 원리와 삽입·삭제 위치를 바르게 짝지은 것은?",
    "choices": [
      "FIFO / 삽입: rear, 삭제: front",
      "LIFO / 삽입: front, 삭제: rear",
      "FIFO / 삽입: front, 삭제: front",
      "LIFO / 삽입: rear, 삭제: rear"
    ],
    "answer": 0,
    "okMsg": "큐는 선입선출(FIFO) 구조로, 뒤쪽(rear)에서 삽입하고 앞쪽(front)에서 삭제합니다!",
    "explanationHtml": "줄 서기와 마찬가지로 맨 뒤(<code>rear</code>)에 서고 맨 앞(<code>front</code>)부터 나갑니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "배열 크기가 <code>MAX = 8</code>이고 한 칸을 비워 공백과 포화를 구분하는 <strong>원형 큐(Circular Queue)</strong>에 실제로 저장할 수 있는 최대 원소 개수는?",
    "choices": [
      "6개",
      "7개",
      "8개",
      "9개"
    ],
    "answer": 1,
    "okMsg": "공백(front == rear)과 포화((rear+1)%MAX == front)를 구분하기 위해 1칸을 비우므로 최대 MAX - 1 = 7개입니다!",
    "explanationHtml": "크기 <code>MAX</code>인 원형 큐는 한 칸을 경계로 남겨 두므로 최대 <code>MAX - 1</code>개의 원소를 저장합니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "선형 배열 큐에서 앞쪽 공간이 비어 있음에도 <code>rear == MAX - 1</code>에 도달해 더 이상 삽입할 수 없게 되는 현상은?",
    "choices": [
      "거짓 포화 (False Overflow)",
      "언더플로 (Underflow)",
      "해시 충돌 (Hash Collision)",
      "균형 붕괴 (Imbalance)"
    ],
    "answer": 0,
    "okMsg": "실제 공간이 남아 있는데도 끝 인덱스에 닿아 포화로 오인하는 현상이 거짓 포화이며, 원형 큐로 해결합니다!",
    "explanationHtml": "원형 큐는 <code>% MAX</code> 연산으로 앞쪽 빈 공간을 <code>O(1)</code>에 재활용합니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>front</code>와 <code>rear</code> <strong>양쪽 끝 모두에서 <code>O(1)</code> 시간에 삽입과 삭제</strong>가 가능한 선형 자료구조는?",
    "choices": [
      "덱 (Deque)",
      "스택 (Stack)",
      "단순 선형 큐 (Linear Queue)",
      "희소행렬 (Sparse Matrix)"
    ],
    "answer": 0,
    "okMsg": "덱(Double-Ended Queue)은 양쪽 끝에서 모두 삽입·삭제가 가능해 스택과 큐를 모두 포괄합니다!",
    "explanationHtml": "긴급 패킷을 맨 앞(<code>add_front</code>)에 끼워 넣는 등 유연한 버퍼링에 덱이 널리 쓰입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "크기 <code>MAX</code>인 원형 큐에서 <strong>공백(Empty)</strong> 조건과 <strong>포화(Full)</strong> 조건이 올바르게 짝지어진 것은? (한 칸 비움 기준)",
    "choices": [
      "공백: front == rear / 포화: (rear + 1) % MAX == front",
      "공백: (rear + 1) % MAX == front / 포화: front == rear",
      "공백: front == 0 / 포화: rear == MAX - 1",
      "공백: front == -1 / 포화: rear == -1"
    ],
    "answer": 0,
    "okMsg": "공백은 front == rear, 포화는 rear 바로 다음 칸이 front인 (rear + 1) % MAX == front입니다!",
    "explanationHtml": "이 두 조건 덕분에 별도 카운터 변수 없이도 공백과 포화를 <code>O(1)</code>에 구분합니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "크기 <code>MAX = 6</code>인 원형 큐에서 현재 <code>front = 4</code>, <code>rear = 1</code>일 때, 현재 큐 안에 저장되어 있는 원소의 개수는?",
    "choices": [
      "2개",
      "3개",
      "4개",
      "5개"
    ],
    "answer": 1,
    "okMsg": "(rear - front + MAX) % MAX = (1 - 4 + 6) % 6 = 3개 (인덱스 5, 0, 1)!",
    "explanationHtml": "원형 큐 원소 개수 공식 <code>(rear - front + MAX) % MAX = (1 - 4 + 6) % 6 = 3</code>입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "원형 배열로 구현한 크기 <code>MAX = 8</code>인 덱(Deque)에서 현재 <code>front = 0</code>일 때, 맨 앞에 새 원소를 삽입(<code>add_front</code>)하기 위해 <code>front</code>를 반시계 방향으로 한 칸 이동한 새 인덱스는?",
    "choices": [
      "-1",
      "1",
      "7",
      "8"
    ],
    "answer": 2,
    "okMsg": "(front - 1 + MAX) % MAX = (0 - 1 + 8) % 8 = 7! 0번에서 반시계로 한 칸 가면 마지막 인덱스 7번입니다!",
    "explanationHtml": "음수 인덱스를 막기 위해 <code>MAX</code>를 더한 뒤 나머지 연산 <code>(front - 1 + MAX) % MAX</code>를 사용합니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "초기에 비어 있는 큐에 <code>enqueue(A) → enqueue(B) → dequeue() → enqueue(C) → enqueue(D) → dequeue()</code>를 실행했을 때, 큐에 남아 있는 원소(앞→뒤 순)는?",
    "choices": [
      "A, B",
      "C, D",
      "B, C",
      "D, C"
    ],
    "answer": 1,
    "okMsg": "먼저 들어온 A와 B가 차례로 dequeue되므로 큐에는 C, D가 순서대로 남습니다!",
    "explanationHtml": "<code>[A] → [A,B] → [B] → [B,C] → [B,C,D] → [C,D]</code>입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "크기 <code>MAX = 5</code>인 원형 큐(초기 <code>front = 0, rear = 0</code>)에 <code>enqueue</code> 4번 → <code>dequeue</code> 2번 → <code>enqueue</code> 2번을 차례로 수행했을 때, 최종 <code>(front, rear)</code> 값은?",
    "choices": [
      "(2, 1)",
      "(2, 4)",
      "(0, 4)",
      "(1, 2)"
    ],
    "answer": 0,
    "okMsg": "rear: (0+4)%5=4 → (4+2)%5=1, front: (0+2)%5=2 → 최종 (front=2, rear=1)!",
    "explanationHtml": "총 삽입 6회로 <code>rear = 6 % 5 = 1</code>, 총 삭제 2회로 <code>front = 2 % 5 = 2</code>이며, 원소 수는 <code>(1-2+5)%5 = 4</code>개로 포화 상태입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "선형 큐에서 거짓 포화를 해결하기 위해 매 <code>dequeue()</code>마다 모든 원소를 앞으로 한 칸씩 당기는 방식과 <strong>원형 큐</strong>의 성능 차이를 바르게 비교한 것은?",
    "choices": [
      "앞으로 당기기는 dequeue가 O(n)이지만 원형 큐는 O(1)로 상수 시간에 동작한다",
      "앞으로 당기기는 dequeue가 O(1)이고 원형 큐는 O(n)이다",
      "두 방식 모두 dequeue가 O(log n)으로 동일하다",
      "원형 큐는 FIFO 순서를 보장하지 못하고 LIFO로 동작한다"
    ],
    "answer": 0,
    "okMsg": "앞으로 당기기는 O(n) 이동 비용이 들지만, 원형 큐는 포인터 인덱스만 % MAX로 갱신해 O(1)을 유지합니다!",
    "explanationHtml": "원형 큐는 데이터 자체를 전혀 이동시키지 않고 <code>front</code>와 <code>rear</code> 인덱스만 순환시킵니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "단순 연결 리스트(Singly Linked List)의 마지막 노드가 가진 링크(<code>next</code>) 필드에 저장되는 값은?",
    "choices": [
      "NULL (또는 None)",
      "0번 인덱스",
      "첫 번째 노드(head)의 데이터값",
      "전체 노드의 개수"
    ],
    "answer": 0,
    "okMsg": "단순 연결 리스트의 끝을 표시하기 위해 마지막 노드의 next 포인터는 NULL(None)을 가리킵니다!",
    "explanationHtml": "반면 마지막 노드의 <code>next</code>가 다시 <code>head</code>를 가리키면 원형 연결 리스트가 됩니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "단순 연결 리스트에서 <strong>삽입할 직전 노드 <code>prev</code>의 포인터를 이미 알고 있을 때</strong>, <code>prev</code> 바로 뒤에 새 노드를 삽입하는 시간 복잡도는?",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    "answer": 0,
    "okMsg": "원소를 밀 필요 없이 포인터 연결 두 줄만 바꾸면 되므로 상수 시간 O(1)입니다!",
    "explanationHtml": "단, <code>prev</code>를 찾기 위해 <code>head</code>부터 탐색해야 하는 경우 탐색 시간은 <code>O(n)</code>이 추가됩니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "크기가 <code>n</code>인 단순 연결 리스트에서 <strong><code>k</code>번째 원소를 조회(탐색)</strong>하는 최악의 시간 복잡도는?",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "answer": 2,
    "okMsg": "배열과 달리 임의 접근이 불가능해 head부터 링크를 따라 순차 이동해야 하므로 O(n)입니다!",
    "explanationHtml": "이것이 배열(<code>O(1)</code> 조회)과 연결 리스트(<code>O(n)</code> 조회)의 가장 큰 차이점입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "배열과 비교한 <strong>단순 연결 리스트의 장점</strong>으로 가장 알맞은 것은?",
    "choices": [
      "비연속 공간에서도 동적으로 크기를 늘리거나 줄일 수 있다",
      "포인터를 저장하지 않으므로 노드당 메모리 사용량이 배열보다 항상 적다",
      "인덱스 계산만으로 k번째 원소에 O(1) 시간에 즉시 접근할 수 있다",
      "CPU 캐시 지역성(공간 지역성)이 배열보다 항상 압도적으로 높다"
    ],
    "answer": 0,
    "okMsg": "연결 리스트는 분산된 빈 메모리를 동적으로 엮어 크기를 유연하게 바꿀 수 있습니다!",
    "explanationHtml": "포인터 추가 메모리, <code>O(n)</code> 순차 접근, 낮은 캐시 지역성은 오히려 연결 리스트의 단점입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "단순 연결 리스트에서 <code>head</code>가 가리키는 <strong>맨 앞 노드</strong>를 삭제할 때 필요한 핵심 연산은?",
    "choices": [
      "head = head.next 및 기존 노드 해제",
      "head.next = NULL로 뒷부분 전체를 한 번에 단절",
      "나머지 모든 노드를 앞쪽 주소로 한 칸씩 복사 이동",
      "마지막 노드의 next를 NULL로 변경해 리스트 종료"
    ],
    "answer": 0,
    "okMsg": "head 포인터를 두 번째 노드(head.next)로 옮기고 기존 첫 노드를 해제하면 O(1)에 삭제됩니다!",
    "explanationHtml": "맨 앞 삽입과 맨 앞 삭제 모두 <code>head</code>만 조작하므로 <code>O(1)</code> 시간에 완료됩니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "단순 연결 리스트에서 <code>prev</code> 뒤에 <code>new_node</code>를 삽입할 때, 반드시 지켜야 하는 <strong>올바른 포인터 연결 순서</strong>는?",
    "choices": [
      "① new_node.next = prev.next → ② prev.next = new_node",
      "① prev.next = new_node → ② new_node.next = prev.next",
      "① prev.next = NULL → ② new_node.next = prev",
      "① new_node.next = head → ② head = prev"
    ],
    "answer": 0,
    "okMsg": "반드시 새 노드가 먼저 뒷부분(prev.next)을 붙잡은 뒤에 prev.next를 새 노드로 바꿔야 뒤쪽 노드 주소를 잃지 않습니다!",
    "explanationHtml": "2번처럼 실행하면 <code>prev.next</code>가 이미 <code>new_node</code>로 덮어씌워져 자기 자신을 가리키는 무한 루프와 메모리 누수가 발생합니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "다음 중 단순 연결 리스트에서 <code>prev</code> 바로 뒤의 노드(<code>target = prev.next</code>)를 삭제할 때 올바른 코드는?",
    "choices": [
      "prev.next = target.next; free(target)",
      "target.next = prev.next; free(prev)로 직전 노드 제거",
      "prev.next = NULL; free(target)으로 뒷부분 전체 단절",
      "head = target.next; free(prev)로 시작 위치 강제 변경"
    ],
    "answer": 0,
    "okMsg": "prev.next가 target을 건너뛰고 target.next를 가리키게 만든 뒤 target 메모리를 해제합니다!",
    "explanationHtml": "<code>prev.next = NULL</code>을 하면 <code>target</code> 뒤에 이어진 나머지 리스트 전체가 유실됩니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "다음 <상황>에 가장 적합한 자료구조 선택을 올바르게 짝지은 것은?<br><blockquote>ㄱ. 크기 고정, 인덱스 기반 임의 조회가 초당 100만 회 발생<br>ㄴ. 크기 변동이 극심하고, 알려진 위치에서의 중간 삽입·삭제가 빈번</blockquote>",
    "choices": [
      "ㄱ-배열 / ㄴ-연결 리스트",
      "ㄱ-연결 리스트 / ㄴ-배열",
      "ㄱ-스택 / ㄴ-배열",
      "ㄱ-연결 리스트 / ㄴ-원형 큐"
    ],
    "answer": 0,
    "okMsg": "빈번한 O(1) 인덱스 조회는 배열, 빈번한 동적 크기 변화·중간 삽입/삭제는 연결 리스트가 적합합니다!",
    "explanationHtml": "자료구조 선택은 항상 어떤 연산(조회 vs 삽입/삭제)이 지배적인지에 따라 결정합니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "단순 연결 리스트에서 <code>prev</code>의 포인터는 모르고 <strong>오직 삭제할 노드 <code>cur</code>의 포인터만 알고 있을 때</strong>(단, <code>cur</code>은 마지막 노드가 아님), <code>head</code>부터 다시 탐색하지 않고 <code>O(1)</code> 시간에 <code>cur</code>의 데이터를 지우는 트릭은?",
    "choices": [
      "cur.next 값을 cur에 복사하고 cur.next를 삭제한다",
      "cur.next = NULL로 대입해 cur 이후의 뒷부분 전체를 한꺼번에 버린다",
      "cur = NULL로 대입하면 앞 노드의 링크 포인터가 자동으로 다음 노드로 바뀐다",
      "단순 연결 리스트에서는 어떠한 트릭을 써도 O(n)보다 빠르게 삭제할 수 없다"
    ],
    "answer": 0,
    "okMsg": "다음 노드의 값을 cur에 덮어쓰고 다음 노드를 제거하면, 논리적으로 cur가 O(1)에 삭제된 것과 완전히 같습니다!",
    "explanationHtml": "<code>cur.data = cur.next.data; cur.next = cur.next.next</code>는 코딩 인터뷰 단골 <code>O(1)</code> 노드 삭제 기법입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "단순 연결 리스트에 <code>tail</code>(마지막 노드 포인터)을 추가로 유지하더라도, <strong>여전히 <code>O(n)</code> 시간이 걸리는 연산</strong>은?",
    "choices": [
      "맨 앞(head)에 새 노드 삽입",
      "맨 뒤(tail)에 새 노드 삽입",
      "맨 앞(head) 노드 삭제",
      "맨 뒤(tail) 노드 삭제"
    ],
    "answer": 3,
    "okMsg": "맨 뒤(tail) 노드를 삭제하려면 tail의 '직전 노드'의 next를 NULL로 바꿔야 하는데, 단순 연결 리스트는 역방향 링크가 없어 head부터 O(n) 탐색이 필요합니다!",
    "explanationHtml": "이 한계를 해결하기 위해 앞뒤 양방향 포인터를 두는 것이 바로 이중 연결 리스트(DLL)입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "단순 연결 리스트로 <strong>연결 스택(Linked Stack)</strong>을 구현할 때, <code>push</code>와 <code>pop</code>을 모두 <code>O(1)</code> 시간에 수행하기 위해 <code>top</code> 포인터를 두는 위치는?",
    "choices": [
      "리스트의 맨 앞 (head)",
      "리스트의 정중앙 (mid)",
      "리스트의 맨 뒤 (NULL 직전 노드)",
      "별도의 배열 인덱스 0번"
    ],
    "answer": 0,
    "okMsg": "단순 연결 리스트에서 맨 앞(head) 삽입과 삭제가 모두 O(1)이므로 head를 top으로 삼습니다!",
    "explanationHtml": "맨 뒤를 <code>top</code>으로 쓰면 <code>pop</code> 시 직전 노드를 찾느라 <code>O(n)</code>이 걸리므로 반드시 맨 앞(<code>head</code>)을 <code>top</code>으로 둡니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "단순 연결 리스트로 구현한 <strong>연결 큐(Linked Queue)</strong>에서 <code>enqueue</code>와 <code>dequeue</code>를 모두 <code>O(1)</code>에 수행하기 위해 유지해야 하는 두 포인터는?",
    "choices": [
      "front와 rear",
      "top(최상단)과 mid(정중앙)",
      "left(왼쪽 자식)와 right(오른쪽 자식)",
      "parent(부모)와 child(자식 노드)"
    ],
    "answer": 0,
    "okMsg": "rear 뒤에 enqueue(O(1)), front에서 dequeue(O(1))를 수행하기 위해 front와 rear 두 포인터를 유지합니다!",
    "explanationHtml": "<code>rear</code> 포인터가 없으면 삽입할 때마다 끝까지 탐색해야 해 <code>O(n)</code>이 됩니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "배열 기반 스택과 비교했을 때 <strong>연결 리스트 기반 스택</strong>의 가장 큰 장점은?",
    "choices": [
      "고정 크기 오버플로 없이 동적으로 확장된다",
      "포인터를 저장할 메모리가 필요 없어 원소당 메모리 사용량이 항상 더 적다",
      "중간에 있는 k번째 원소에 O(1) 시간에 임의 접근할 수 있다",
      "push와 pop의 시간 복잡도가 O(1)에서 O(log n)으로 줄어든다"
    ],
    "answer": 0,
    "okMsg": "동적 메모리 할당을 사용하므로 고정 크기 배열의 오버플로 제약이 없습니다!",
    "explanationHtml": "단, 노드마다 링크 포인터 공간이 추가로 필요하고 캐시 지역성은 배열보다 떨어집니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "항의 개수가 각각 <code>m</code>개, <code>n</code>개인 지수 내림차순 정렬 희소 다항식 두 개를 연결 리스트로 더할 때의 시간 복잡도는?",
    "choices": [
      "O(1)",
      "O(m + n)",
      "O(m × n)",
      "O(max_exp)"
    ],
    "answer": 1,
    "okMsg": "두 포인터 p, q가 각 리스트를 앞에서 뒤로 딱 한 번씩만 훑고 지나가므로 O(m + n)입니다!",
    "explanationHtml": "최고차항 지수(예: 100,000)와 무관하게 실제 항의 개수 합 <code>m + n</code>에 비례하는 선형 시간에 끝납니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "연결 리스트 다항식 덧셈에서 두 항의 지수가 같아 계수를 더했더니 <strong>합이 0</strong>이 되었을 때 올바른 처리는?",
    "choices": [
      "결과에 추가하지 않고 두 포인터 모두 전진시킨다",
      "계수가 0인 노드를 반드시 결과 리스트 맨 끝에 삽입한 뒤 덧셈을 즉시 종료한다",
      "상쇄가 감지되면 덧셈 알고리즘 전체를 즉시 중단하고 예외 오류를 반환한다",
      "두 포인터 중 지수가 더 큰 쪽 하나만 전진시키고 나머지 하나는 그대로 둔다"
    ],
    "answer": 0,
    "okMsg": "계수가 0인 항은 의미 없는 0항이므로 결과 희소 다항식에 추가하지 않고 건너뛰어야 합니다!",
    "explanationHtml": "0항을 넣으면 희소 다항식의 압축 의미가 깨지고 불필요한 메모리가 낭비됩니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "연결 큐(Linked Queue)에 원소가 <strong>딱 1개</strong> 남아 있을 때 <code>dequeue()</code>를 실행한 직후 반드시 처리해야 하는 경계 조건은?",
    "choices": [
      "rear도 NULL로 함께 초기화한다",
      "rear를 새 빈 더미 노드로 동적 할당해 두어야 한다",
      "front 포인터를 방금 삭제된 노드의 주소로 되돌려 놓는다",
      "연결 큐의 최대 크기를 절반으로 축소하는 재할당을 수행한다"
    ],
    "answer": 0,
    "okMsg": "마지막 원소를 꺼낼 때 rear = NULL로 초기화하지 않으면 rear가 이미 해제된 댕글링 포인터를 가리키게 됩니다!",
    "explanationHtml": "<code>if front is None: rear = None</code> 한 줄이 연결 큐 구현에서 가장 흔히 빠뜨리는 버그 포인트입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "다항식 <code>A(x) = 4x¹⁰⁰⁰ + 3x² + 5</code>와 <code>B(x) = -4x¹⁰⁰⁰ + 2x⁵⁰ + 3x²</code>를 연결 리스트 덧셈 알고리즘으로 더했을 때, 최종 결과 리스트에 생성되는 <strong>노드의 개수</strong>는?",
    "choices": [
      "2개",
      "3개",
      "4개",
      "5개"
    ],
    "answer": 1,
    "okMsg": "x¹⁰⁰⁰ 항은 4 + (-4) = 0으로 소거되고, 2x⁵⁰, 6x², 5 세 항만 남아 총 3개 노드입니다!",
    "explanationHtml": "결과 다항식은 <code>2x⁵⁰ + 6x² + 5</code>이므로 노드는 3개 생성됩니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "다항식 <code>A(x) = 5x¹⁰⁰⁰⁰⁰ + 1</code>처럼 최고차항은 매우 크지만 0이 아닌 항이 극소수인 다항식을 표현할 때, <strong>배열 표현(인덱스=지수)</strong>보다 <strong>연결 리스트 표현</strong>이 압도적으로 유리한 이유는?",
    "choices": [
      "0이 아닌 2개 항만 저장해 메모리와 덧셈 시간을 절약한다",
      "연결 리스트는 지수가 음수이거나 분수인 항만 선택적으로 저장할 수 있기 때문이다",
      "배열 표현에서는 두 다항식의 동류항 덧셈 연산 자체가 문법적으로 불가능하기 때문이다",
      "연결 리스트는 노드가 분산 저장되므로 항상 배열보다 CPU 캐시 적중 속도가 빠르기 때문이다"
    ],
    "answer": 0,
    "okMsg": "최고차항 크기(10만)가 아니라 실제 항의 개수(2개)에만 비례하는 메모리와 시간을 사용합니다!",
    "explanationHtml": "희소 다항식은 <code>[coef | exp | next]</code> 연결 리스트로 표현할 때 공간과 시간 모두 최적입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "다항식 덧셈 함수 구현 시 결과 리스트 맨 앞에 <strong>더미 헤드 노드(Dummy Head Node)</strong>를 하나 두고 시작하는 실무 기법의 주된 장점은?",
    "choices": [
      "첫 항과 이후 항 삽입을 if 분기 없이 통일할 수 있다",
      "더미 노드가 전체 다항식 덧셈의 시간 복잡도를 O(m + n)에서 O(log(m + n))으로 낮춰 준다",
      "더미 노드를 두면 계수 합이 0이 되는 상쇄 항을 하드웨어 차원에서 자동으로 제거해 준다",
      "포인터 변수를 전혀 사용하지 않고 내부적으로 고정 크기 배열로 자동 변환해 준다"
    ],
    "answer": 0,
    "okMsg": "더미 헤드 노드를 두면 '결과가 비었을 때 head 초기화' 특수 분기가 사라져 코드가 깔끔해지고 버그가 줄어듭니다!",
    "explanationHtml": "마지막에 <code>return dummy.next</code>만 반환하면 되므로 연결 리스트 병합·덧셈 구현의 필수 패턴입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "단순 연결 리스트로 큐를 구현할 때, 만약 <code>front</code>를 리스트의 맨 뒤에 두고 <code>rear</code>를 리스트의 맨 앞에 두면 발생하는 성능 문제는?",
    "choices": [
      "dequeue 시 직전 노드 탐색이 필요해 O(n)으로 느려진다",
      "dequeue는 O(1)로 빠르지만, enqueue할 때 끝까지 탐색해야 해 O(n)으로 느려진다",
      "enqueue와 dequeue 모두 여전히 O(1)로 원래 구현과 성능 차이가 전혀 없다",
      "선입선출(FIFO) 규칙이 깨지고 후입선출(LIFO) 스택과 완전히 동일하게 동작하게 된다"
    ],
    "answer": 0,
    "okMsg": "단순 연결 리스트는 맨 뒤 삭제가 O(n)이므로, 반드시 삭제(dequeue)는 맨 앞(head), 삽입(enqueue)은 맨 뒤(tail)에 두어야 둘 다 O(1)입니다!",
    "explanationHtml": "단방향 포인터 특성상 맨 앞 삭제만 <code>O(1)</code>이고 맨 뒤 삭제는 직전 노드 탐색 때문에 <code>O(n)</code>이 걸립니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "원형 연결 리스트(Circular Linked List)가 일반 단순 연결 리스트와 다른 가장 핵심적인 구조적 특징은?",
    "choices": [
      "마지막 노드의 next가 첫 노드를 가리킨다",
      "모든 노드가 반드시 물리적 메모리 연속 주소에 나란히 배치된다",
      "노드 안에 데이터 필드가 없고 오직 링크 필드만 존재한다",
      "삽입과 삭제 연산이 오직 리스트의 정중앙 노드에서만 허용된다"
    ],
    "answer": 0,
    "okMsg": "마지막 노드의 next가 첫 번째 노드로 이어져 끝이 없는 고리를 이루는 것이 원형 연결 리스트입니다!",
    "explanationHtml": "<code>NULL</code> 종단이 없으므로 어느 노드에서 시작해도 고리를 따라 모든 노드를 방문할 수 있습니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "원형 연결 리스트에서 <code>head</code> 대신 <strong>마지막 노드 포인터 <code>tail</code></strong>을 유지할 때 얻을 수 있는 가장 큰 장점은?",
    "choices": [
      "맨 앞(tail.next)과 맨 뒤(tail) 모두 O(1)에 접근·삽입한다",
      "임의의 k번째 노드를 인덱스로 탐색하는 시간이 O(n)에서 O(1)로 빨라진다",
      "각 노드가 저장해야 하는 링크 포인터 필드를 아예 없앨 수 있다",
      "리스트 전체를 순회할 때 별도의 종료 조건을 검사할 필요가 없어진다"
    ],
    "answer": 0,
    "okMsg": "tail 하나만 있으면 tail.next가 곧 head이므로 맨 앞 삽입과 맨 뒤 삽입 모두 O(1)에 가능합니다!",
    "explanationHtml": "<code>tail</code> 기반 원형 연결 리스트는 단일 포인터로 큐의 <code>enqueue/dequeue</code>를 모두 <code>O(1)</code>에 구현할 수 있습니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "원형 연결 리스트를 순회할 때 <code>while (cur != NULL)</code> 조건을 그대로 사용하면 발생하는 치명적 버그는?",
    "choices": [
      "NULL이 없어 무한 루프에 빠진다",
      "첫 번째 노드 하나만 읽고 곧바로 반복문이 정상 종료된다",
      "고리의 마지막 노드가 메모리에서 자동으로 해제되어 삭제된다",
      "포인터의 메모리 주소값이 오버플로로 인해 음수로 바뀐다"
    ],
    "answer": 0,
    "okMsg": "원형 연결 리스트에는 NULL이 없으므로 반드시 시작 노드로 돌아왔는지(cur == start) 검사해야 합니다!",
    "explanationHtml": "종료 조건을 잘못 걸면 영원히 고리를 맴도는 무한 루프가 발생합니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>tailA</code>와 <code>tailB</code> 포인터를 각각 가진 두 개의 원형 연결 리스트 A(길이 m)와 B(길이 n)를 하나의 원형 리스트로 <strong>연결(Concatenate)</strong>하는 시간 복잡도는?",
    "choices": [
      "O(1)",
      "O(m)",
      "O(m + n)",
      "O(m × n)"
    ],
    "answer": 0,
    "okMsg": "tailA.next와 tailB.next 두 포인터만 서로 맞바꾸면 리스트 길이와 무관하게 O(1)에 합쳐집니다!",
    "explanationHtml": "단순 연결 리스트는 A의 끝을 찾느라 <code>O(m)</code>이 걸리지만, <code>tail</code>을 아는 원형 리스트는 <code>O(1)</code>입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "원형 연결 리스트가 실무·운영체제에서 가장 대표적으로 활용되는 사례는?",
    "choices": [
      "라운드 로빈 CPU 스케줄링 및 순환 재생 목록",
      "중첩된 괄호 짝 검사 및 재귀 함수의 시스템 호출 스택",
      "정렬된 배열에서의 이진 탐색 기반 O(log n) 고속 검색",
      "2차원 희소행렬의 행우선 메모리 주소 계산과 빠른 전치"
    ],
    "answer": 0,
    "okMsg": "여러 프로세스에 돌아가며 공평하게 CPU 시간을 배분하는 라운드 로빈 스케줄링이 원형 연결 리스트의 대표 응용입니다!",
    "explanationHtml": "끝에서 다시 처음으로 자연스럽게 돌아가야 하는 순환 구조에 원형 연결 리스트가 최적화되어 있습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "<code>N = 7</code>개의 노드가 원형으로 놓여 있고 1번부터 시계 방향으로 세어 매 <code>k = 3</code>번째 노드를 제거하는 <strong>요세푸스 문제</strong>에서, 최후에 남는 1개의 노드 번호는?",
    "choices": [
      "1",
      "2",
      "4",
      "7"
    ],
    "answer": 2,
    "okMsg": "제거 순서 3 → 6 → 2 → 7 → 5 → 1, 최후 생존 노드는 4번입니다!",
    "explanationHtml": "고리를 따라 3번째마다 제거하면 <code>3, 6, 2, 7, 5, 1</code> 순으로 빠지고 <code>4</code>가 마지막에 남습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "<code>tail</code> 포인터를 유지하는 비어 있지 않은 원형 연결 리스트의 <strong>맨 뒤</strong>에 새 노드 <code>node</code>를 삽입하는 올바른 코드 순서는?",
    "choices": [
      "node.next = tail.next; tail.next = node; tail = node",
      "tail = node; node.next = tail.next; tail.next = node",
      "tail.next = node; node.next = NULL; tail = node",
      "node.next = tail; tail = node"
    ],
    "answer": 0,
    "okMsg": "먼저 node.next가 첫 노드(tail.next)를 가리키고, 기존 tail.next가 node를 가리킨 뒤, tail을 node로 옮겨야 합니다!",
    "explanationHtml": "마지막에 <code>tail = node</code>를 생략하면 맨 뒤 삽입이 아니라 맨 앞 삽입이 됩니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "<code>N = 5</code>, <code>k = 2</code>인 요세푸스 문제(1번부터 시작해 매 2번째 제거)에서 <strong>세 번째로 제거되는 노드</strong>와 <strong>최후 생존자</strong>는?",
    "choices": [
      "세 번째 제거: 1 / 최후 생존자: 3",
      "세 번째 제거: 5 / 최후 생존자: 1",
      "세 번째 제거: 4 / 최후 생존자: 5",
      "세 번째 제거: 2 / 최후 생존자: 4"
    ],
    "answer": 0,
    "okMsg": "제거 순서: 2 → 4 → 1 → 5, 최후 생존자는 3번입니다!",
    "explanationHtml": "<code>[1,2,3,4,5]</code>에서 2 제거 → 4 제거 → 1 제거(세 번째) → 5 제거 → <code>3</code> 생존!"
  },
  {
    "source": "EP.09 상",
    "stemHtml": "원형 연결 리스트에 원소가 <strong>딱 1개</strong> 남아 있을 때, 그 유일한 노드 <code>p</code>의 특징으로 올바른 것은?",
    "choices": [
      "p.next == p",
      "p.next == NULL (리스트 종단 표시)",
      "tail == NULL (비어 있는 상태 표시)",
      "p.next == p.data (데이터와 주소 일치)"
    ],
    "answer": 0,
    "okMsg": "유일한 1개 노드는 첫 번째이자 마지막 노드이므로 p.next == p로 자기 자신을 가리킵니다!",
    "explanationHtml": "요세푸스 시뮬레이션에서도 <code>while prev.next != prev:</code>를 종료 조건으로 쓰면 원소가 1개 남을 때 정확히 멈춥니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "<code>tail</code> 포인터를 유지하는 단방향 원형 연결 리스트에서 <strong>여전히 <code>O(n)</code> 시간이 걸리는 연산</strong>은?",
    "choices": [
      "맨 앞(head) 삽입",
      "맨 뒤(tail) 삽입",
      "맨 앞(head) 삭제",
      "맨 뒤(tail) 삭제"
    ],
    "answer": 3,
    "okMsg": "맨 뒤(tail) 노드를 삭제하려면 tail의 직전 노드를 찾아야 하는데, 단방향 고리에서는 한 바퀴 돌아야 하므로 O(n)이 걸립니다!",
    "explanationHtml": "양방향 이동과 임의 노드 <code>O(1)</code> 삭제가 필요할 때 다음 화의 이중 연결 리스트(DLL)를 도입합니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "이중 연결 리스트(Doubly Linked List)의 각 노드가 기본적으로 포함하는 세 가지 필드는?",
    "choices": [
      "llink, data, rlink",
      "행 번호(row), 열 번호(col), 값(val)의 3원소 쌍",
      "배열 인덱스(idx), 해시값(hash), 버킷 크기(size)",
      "부모 포인터(parent), 높이(height), 차수(degree)"
    ],
    "answer": 0,
    "okMsg": "이중 연결 리스트 노드는 앞(llink/prev)과 뒤(rlink/next) 두 방향의 포인터와 데이터를 가집니다!",
    "explanationHtml": "양방향 포인터 덕분에 앞뒤 어느 방향으로든 이동할 수 있습니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "이중 연결 리스트에서 삭제할 노드 <code>target</code>의 포인터만 주어졌을 때(직전 노드 탐색 없이) <code>target</code>을 삭제하는 시간 복잡도는?",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    "answer": 0,
    "okMsg": "target.llink로 직전 노드를 O(1)에 바로 알 수 있으므로, 포인터 2줄만 수정해 O(1)에 삭제합니다!",
    "explanationHtml": "단순 연결 리스트에서는 <code>target</code>의 직전 노드를 찾느라 <code>O(n)</code>이 걸리지만, 이중 연결 리스트는 <code>O(1)</code>입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "이중 연결 리스트에서 가운데 노드 <code>t</code>를 삭제하기 위한 올바른 포인터 수정 2줄은?",
    "choices": [
      "t.llink.rlink = t.rlink; t.rlink.llink = t.llink",
      "t.llink = t.rlink; t.rlink = t.llink",
      "t.llink.llink = t.rlink; t.rlink.rlink = t.llink",
      "t.rlink = NULL; t.llink = NULL"
    ],
    "answer": 0,
    "okMsg": "왼쪽 노드(t.llink)의 rlink를 오른쪽(t.rlink)으로, 오른쪽 노드(t.rlink)의 llink를 왼쪽(t.llink)으로 연결합니다!",
    "explanationHtml": "양쪽 이웃 노드가 <code>t</code>를 건너뛰고 서로를 직접 가리키게 만들면 <code>t</code>가 깔끔하게 분리됩니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "헤더 노드(<code>HEAD</code>)가 있는 원형 이중 연결 리스트가 <strong>완전히 비어 있는(Empty)</strong> 상태를 나타내는 조건은?",
    "choices": [
      "HEAD.llink == HEAD 이고 HEAD.rlink == HEAD",
      "HEAD.llink == NULL 이고 HEAD.rlink == NULL",
      "HEAD == NULL",
      "HEAD.rlink == 0"
    ],
    "answer": 0,
    "okMsg": "원형 이중 연결 리스트에서는 비어 있을 때 헤더 노드의 양쪽 링크가 모두 자기 자신(HEAD)을 가리킵니다!",
    "explanationHtml": "덕분에 <code>NULL</code> 링크가 전혀 존재하지 않아 모든 삽입·삭제 코드가 경계 분기 없이 통일됩니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "단순 연결 리스트 대비 <strong>이중 연결 리스트의 단점(트레이드오프)</strong>으로 가장 알맞은 것은?",
    "choices": [
      "역방향 포인터 메모리와 갱신 포인터 수가 늘어난다",
      "임의의 k번째 노드를 순차 탐색하는 시간이 O(n)에서 O(n²)으로 크게 악화된다",
      "리스트의 맨 앞과 맨 뒤 노드에 새 원소를 삽입하는 연산이 불가능해진다",
      "고정 크기 배열처럼 실행 도중 리스트의 전체 크기를 동적으로 늘릴 수 없게 된다"
    ],
    "answer": 0,
    "okMsg": "추가 포인터 1개 공간과 포인터 갱신 횟수 증가가 단점이지만, 페이로드가 크면 메모리 비중은 매우 작습니다!",
    "explanationHtml": "약간의 추가 메모리로 역방향 순회와 임의 노드 <code>O(1)</code> 삭제라는 강력한 이점을 얻습니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "이중 연결 리스트에서 노드 <code>p</code> 바로 뒤에 새 노드 <code>x</code>를 삽입할 때, 4개의 포인터 연결 문장 중 <strong>반드시 가장 마지막(또는 ②·③ 이후)에 실행되어야 하는</strong> 문장은?",
    "choices": [
      "x.llink = p",
      "x.rlink = p.rlink",
      "p.rlink.llink = x",
      "p.rlink = x"
    ],
    "answer": 3,
    "okMsg": "p.rlink = x를 먼저 실행하면 기존 뒷노드(p.rlink)의 주소를 잃어버려 x.rlink와 p.rlink.llink를 연결할 수 없게 됩니다!",
    "explanationHtml": "반드시 기존 <code>p.rlink</code>를 참조하는 ②, ③번을 먼저 끝낸 뒤 마지막에 <code>p.rlink = x</code>를 실행해야 합니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "헤더 노드가 있는 <strong>원형 이중 연결 리스트</strong>를 실무에서 선호하는 가장 큰 이유는?",
    "choices": [
      "공백·양끝 경계의 NULL 분기가 사라져 코드가 통일된다",
      "정렬된 데이터에서 이진 탐색(Binary Search)을 O(log n) 시간에 수행할 수 있기 때문이다",
      "동적 할당된 모든 노드가 배열처럼 물리적 연속 메모리에 자동 정렬되기 때문이다",
      "노드당 링크 포인터를 단 1개만 사용해도 앞뒤 양방향 이동이 모두 가능하기 때문이다"
    ],
    "answer": 0,
    "okMsg": "NULL 포인터 자체가 없어지므로 공백·맨 앞·맨 뒤 특수 케이스 분기가 통째로 사라집니다!",
    "explanationHtml": "리눅스 커널의 <code>list_head</code>도 바로 이 헤더 노드 원형 이중 연결 리스트 패턴을 사용합니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "다음 중 <strong>이중 연결 리스트</strong>가 핵심 자료구조로 활용되는 대표적인 실무 응용은?",
    "choices": [
      "LRU 캐시 교체 알고리즘과 덱(Deque)",
      "단순 괄호 짝 유효성 검사기와 후위 수식 계산기",
      "크기가 고정된 2차원 이미지 픽셀 연속 메모리 버퍼",
      "재귀 함수 호출 시 복귀 주소를 쌓는 시스템 호출 스택"
    ],
    "answer": 0,
    "okMsg": "LRU 캐시는 해시 테이블 + 이중 연결 리스트를 결합해 최근 사용 노드를 O(1)에 맨 앞으로 옮기고 가장 오래된 노드를 O(1)에 제거합니다!",
    "explanationHtml": "임의 위치 노드의 <code>O(1)</code> 분리와 맨 앞 이동이 필요한 LRU 캐시에서 이중 연결 리스트는 필수입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "노드당 데이터 크기가 <code>512바이트</code>이고 포인터 크기가 <code>8바이트</code>인 시스템에서, 단순 연결 리스트를 이중 연결 리스트로 변경할 때 노드당 전체 메모리 크기는 몇 바이트에서 몇 바이트로 증가하는가?",
    "choices": [
      "520바이트 → 528바이트 (약 1.5% 증가)",
      "512바이트 → 1024바이트 (100% 증가)",
      "520바이트 → 1040바이트 (100% 증가)",
      "516바이트 → 520바이트 (약 0.8% 증가)"
    ],
    "answer": 0,
    "okMsg": "단순: 512 + 8 = 520B, 이중: 512 + 8 + 8 = 528B! 증가폭은 8/520 ≈ 1.54%에 불과합니다!",
    "explanationHtml": "포인터 자체는 2배(8B→16B)지만 데이터 페이로드가 크면 전체 메모리 오버헤드는 매우 미미합니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "원형 이중 연결 리스트에서 <code>HEAD</code> 바로 앞에 있는 노드(<code>HEAD.llink</code>)와 바로 뒤에 있는 노드(<code>HEAD.rlink</code>)는 각각 리스트의 어느 위치에 해당하는가?",
    "choices": [
      "HEAD.llink = 마지막 노드(tail) / HEAD.rlink = 첫 번째 노드(first)",
      "HEAD.llink = 첫 번째 노드(first) / HEAD.rlink = 마지막 노드(tail)",
      "HEAD.llink = 정중앙 노드 / HEAD.rlink = NULL",
      "둘 다 항상 자기 자신(HEAD)만 가리킨다"
    ],
    "answer": 0,
    "okMsg": "고리가 닫혀 있으므로 HEAD의 오른쪽(rlink)이 첫 노드, HEAD의 왼쪽(llink)이 마지막 노드(tail)입니다!",
    "explanationHtml": "따라서 <code>HEAD</code> 포인터 하나만으로 맨 앞과 맨 뒤 삽입·삭제가 모두 <code>O(1)</code>에 가능합니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "삭제되어 더 이상 사용하지 않는 노드들을 운영체제에 매번 반납하지 않고 재활용하기 위해 모아 두는 연결 리스트는?",
    "choices": [
      "가용 공간 리스트 (avail)",
      "그래프 인접 행렬 (Adjacency Matrix)",
      "이진 힙 기반 우선순위 큐 (Priority Queue)",
      "희소행렬 빠른 전치표 (Fast Transpose Table)"
    ],
    "answer": 0,
    "okMsg": "가용 공간 리스트(avail)는 빈 노드를 O(1)에 반납·재할당하여 동적 메모리 오버헤드를 크게 줄입니다!",
    "explanationHtml": "<code>get_node()</code>와 <code>ret_node()</code>가 <code>avail</code> 스택 맨 앞에서 모두 <code>O(1)</code>에 동작합니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>tail</code> 포인터를 가진 길이 <code>n</code>의 <strong>원형 연결 리스트 전체</strong>를 가용 공간 리스트(<code>avail</code>)로 한꺼번에 반납하는 시간 복잡도는?",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    "answer": 0,
    "okMsg": "원형 고리의 끝(tail.next)을 avail에 연결하고 avail을 첫 노드로 옮기는 포인터 조작 3줄로 O(1)에 끝납니다!",
    "explanationHtml": "단순 연결 리스트는 끝 노드를 찾느라 <code>O(n)</code>이 걸리지만, <code>tail</code>을 아는 원형 리스트는 <code>O(1)</code>에 통째 반납합니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "가비지 컬렉션(GC) 기법 중 <strong>참조 카운팅(Reference Counting)</strong>의 가장 치명적인 약점은?",
    "choices": [
      "고립된 순환 참조(A ↔ B)를 회수하지 못한다",
      "참조 카운트가 정확히 0이 되어도 할당된 노드를 절대 회수하지 않는다",
      "단순 연결 리스트나 트리 같은 동적 노드 구조에서는 아예 사용할 수 없다",
      "루트 셋(Root Set)에서 출발해 매번 전체 힙 메모리를 2회씩 스캔해야 한다"
    ],
    "answer": 0,
    "okMsg": "순환 참조(A ↔ B)는 외부에서 도달 불가능해도 서로의 참조 카운트가 1로 남아 회수되지 않는 메모리 누수를 일으킵니다!",
    "explanationHtml": "이 순환 참조 문제를 해결하기 위해 Mark-and-Sweep 같은 추적 기반(Tracing) GC가 사용됩니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<strong>Mark-and-Sweep(표시-회수)</strong> 가비지 컬렉션의 두 단계가 올바르게 짝지어진 것은?",
    "choices": [
      "Mark: 생존 노드 표시 / Sweep: 미표시 노드 회수",
      "Mark: 이미 죽은 노드에만 표시 / Sweep: 표시되지 않은 생존 노드를 모두 삭제",
      "Mark: 전체 노드의 데이터 값을 0으로 초기화 / Sweep: 리스트를 오름차순 정렬",
      "Mark: 모든 노드의 참조 카운트를 1씩 증가 / Sweep: 전체 포인터를 NULL로 변경"
    ],
    "answer": 0,
    "okMsg": "루트 셋에서 도달 가능한 노드를 Mark(표시)하고, 표시가 없는 모든 노드를 Sweep(회수)합니다!",
    "explanationHtml": "도달 가능성(Reachability) 기준이므로 외부와 단절된 순환 참조 고리도 완벽히 회수됩니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "가용 공간 리스트 <code>avail</code>에서 새 노드를 요청하는 <code>get_node()</code> 함수가 실제로 운영체제에 새 메모리 할당(<code>malloc</code>)을 요청하는 조건은?",
    "choices": [
      "avail == NULL일 때",
      "avail != NULL (재활용할 빈 노드가 남아 있을 때)",
      "새 노드를 요청할 때마다 항상 무조건 malloc을 호출한다",
      "avail 창고에 반납된 빈 노드가 10개 이상 쌓였을 때"
    ],
    "answer": 0,
    "okMsg": "avail에 빈 노드가 있으면 O(1)에 꺼내 재사용하고, 비어 있을 때(avail == NULL)만 새로 할당합니다!",
    "explanationHtml": "덕분에 빈번한 생성·삭제 환경에서 OS 시스템 콜과 메모리 단편화를 크게 줄일 수 있습니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "<code>tail</code> 포인터를 가진 원형 연결 리스트를 <code>avail</code> 리스트 맨 앞에 <strong><code>O(1)</code> 시간에 통째로 반납</strong>하는 올바른 코드는?",
    "choices": [
      "first = tail.next; tail.next = avail; avail = first",
      "avail = tail; tail.next = NULL; first = avail.next; tail = NULL",
      "tail.next = avail; avail = tail.next; first = tail; tail = NULL",
      "first = avail; avail = NULL; tail.next = first; tail = avail"
    ],
    "answer": 0,
    "okMsg": "첫 노드(tail.next)를 보관하고, 끝 노드(tail.next)를 기존 avail에 이은 뒤, avail을 첫 노드로 옮깁니다!",
    "explanationHtml": "3번처럼 <code>first</code>를 미리 보관하지 않고 <code>tail.next = avail</code>을 먼저 덮어쓰면 첫 노드의 주소를 잃어버립니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "다음 <설명>이 가리키는 동적 메모리 관리 현상으로 올바른 것은?<br><blockquote>동적 할당과 해제를 반복하다 보니 전체 빈 메모리 합계는 100MB인데, 빈 공간이 1KB짜리 작은 조각들로 흩어져 있어 10MB 연속 배열을 할당하지 못하는 현상</blockquote>",
    "choices": [
      "외부 단편화",
      "배열 스택 언더플로 (Stack Underflow)",
      "CPU 캐시 적중 (Cache Hit Rate)",
      "고립된 순환 참조 (Circular Reference)"
    ],
    "answer": 0,
    "okMsg": "총 빈 용량은 충분하지만 연속된 큰 블록이 없어 할당에 실패하는 현상이 외부 단편화입니다!",
    "explanationHtml": "연결 리스트와 가용 공간 리스트(동일 크기 노드 풀)는 외부 단편화 문제를 효과적으로 완화합니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "노드 풀(<code>avail</code>)에서 <code>ret_node(p)</code>로 노드 <code>p</code>를 반납한 뒤에도, 기존 코드가 여전히 <code>p</code> 포인터를 통해 값을 읽거나 수정하려 할 때 발생하는 위험한 메모리 버그는?",
    "choices": [
      "댕글링 포인터 (Dangling Pointer)",
      "선형 배열 큐의 거짓 포화 (False Overflow)",
      "정렬 배열의 이진 탐색 실패 (Binary Search Miss)",
      "점근적 표기법의 빅오 상한 초과 (Big-O Overflow)"
    ],
    "answer": 0,
    "okMsg": "이미 반납·해제된 메모리를 가리키는 포인터를 댕글링 포인터(Dangling Pointer)라고 합니다!",
    "explanationHtml": "반납된 노드가 다른 용도로 재할당된 뒤 옛 포인터로 덮어쓰면 치명적인 데이터 오염이 발생합니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "Mark-and-Sweep GC와 참조 카운팅(Reference Counting)을 비교한 설명 중 <strong>옳은 것만</strong>을 모두 고른 것은?<br><blockquote>ㄱ. Mark-and-Sweep은 순환 참조(A ↔ B)도 안전하게 회수할 수 있다.<br>ㄴ. 참조 카운팅은 카운트가 0이 되는 즉시 회수되어 멈춤(Stop-the-World) 현상이 적다.<br>ㄷ. Mark-and-Sweep은 전체 힙을 스캔하는 동안 응용 프로그램이 잠시 멈추는 지연(Pause)이 발생할 수 있다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 3,
    "okMsg": "ㄱ, ㄴ, ㄷ 모두 정확한 설명입니다! 현대 언어(Python 등)는 그래서 참조 카운팅 + 순환 참조 전용 GC를 함께 씁니다!",
    "explanationHtml": "두 기법의 장단점이 상호 보완적이므로 실제 런타임에서는 하이브리드 전략을 많이 채택합니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "동적 메모리 할당 시 빈 블록 리스트에서 요청 크기 이상의 <strong>가장 먼저 발견되는 빈 블록</strong>을 할당하는 전략과, <strong>가장 크기가 딱 맞는(남는 조각이 최소인) 빈 블록</strong>을 고르는 전략을 순서대로 바르게 짝지은 것은?",
    "choices": [
      "최초 적합 (First Fit) / 최적 적합 (Best Fit)",
      "최적 적합 (Best Fit) / 최초 적합 (First Fit)",
      "최악 적합 (Worst Fit) / 최초 적합 (First Fit)",
      "순환 적합 (Next Fit) / 최악 적합 (Worst Fit)"
    ],
    "answer": 0,
    "okMsg": "가장 먼저 찾은 빈 블록 = 최초 적합(First Fit), 남는 공간이 최소인 블록 = 최적 적합(Best Fit)!",
    "explanationHtml": "최초 적합은 탐색 속도가 빠르고, 최적 적합은 전체 리스트를 뒤져야 하지만 큰 빈 블록을 보존하려는 특성이 있습니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "루트의 레벨을 1로 정의할 때, 높이가 <code>h = 5</code>인 포화 이진 트리(Full Binary Tree)에 들어 있는 <strong>전체 노드의 개수</strong>는?",
    "choices": [
      "15개",
      "31개",
      "32개",
      "63개"
    ],
    "answer": 1,
    "okMsg": "높이 h인 포화 이진 트리의 노드 수는 2^h - 1 = 2^5 - 1 = 31개입니다!",
    "explanationHtml": "레벨 1~5의 노드 수 합은 <code>1 + 2 + 4 + 8 + 16 = 31</code>개입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "1번 인덱스부터 시작하는 배열로 표현된 완전 이진 트리에서, 인덱스 <strong><code>i = 6</code></strong>인 노드의 <strong>부모, 왼쪽 자식, 오른쪽 자식</strong> 인덱스를 순서대로 바르게 나열한 것은?",
    "choices": [
      "부모: 3 / 왼쪽 자식: 12 / 오른쪽 자식: 13",
      "부모: 2 / 왼쪽 자식: 11 / 오른쪽 자식: 12",
      "부모: 3 / 왼쪽 자식: 11 / 오른쪽 자식: 12",
      "부모: 4 / 왼쪽 자식: 12 / 오른쪽 자식: 14"
    ],
    "answer": 0,
    "okMsg": "부모 = ⌊6/2⌋ = 3, 왼쪽 자식 = 2×6 = 12, 오른쪽 자식 = 2×6 + 1 = 13!",
    "explanationHtml": "1-indexed 완전 이진 트리 배열 공식 <code>(⌊i/2⌋, 2i, 2i+1)</code>을 적용합니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "공집합이 아닌 어떤 이진 트리에서 <strong>차수가 2인 노드(자식이 2개인 노드)가 9개</strong>일 때, <strong>단말 노드(리프 노드, 자식 0개)의 개수</strong>는?",
    "choices": [
      "8개",
      "9개",
      "10개",
      "18개"
    ],
    "answer": 2,
    "okMsg": "이진 트리 불변식 n₀ = n₂ + 1에 의해 9 + 1 = 10개입니다!",
    "explanationHtml": "차수가 1인 노드가 몇 개이든 상관없이 항상 <code>n₀ = n₂ + 1</code>이 성립합니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "노드의 개수가 <code>n</code>개인 모든 트리(일반 트리 포함)에 존재하는 <strong>간선(Edge)의 개수</strong>는 항상 얼마인가?",
    "choices": [
      "n - 1",
      "n",
      "n + 1",
      "2n"
    ],
    "answer": 0,
    "okMsg": "트리는 사이클 없는 연결 그래프이므로 루트를 제외한 모든 노드가 부모 간선을 1개씩 가져 총 n - 1개입니다!",
    "explanationHtml": "간선이 <code>n</code>개 이상이면 반드시 사이클이 생기고, <code>n - 2</code>개 이하이면 트리가 분리됩니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "다음 중 이진 트리를 <strong>1차원 배열로 표현</strong>했을 때 메모리 낭비가 가장 극심하게 발생하는 트리 형태는?",
    "choices": [
      "포화 이진 트리 (Full Binary Tree)",
      "완전 이진 트리 (Complete Binary Tree)",
      "편향 이진 트리 (Skewed Binary Tree)",
      "높이가 1인 이진 트리"
    ],
    "answer": 2,
    "okMsg": "편향 이진 트리는 노드 n개가 높이 n을 차지해 배열 크기가 2^n - 1만큼 필요하므로 극심한 메모리 낭비가 발생합니다!",
    "explanationHtml": "반면 포화·완전 이진 트리는 빈칸이 없어 배열 표현에 가장 이상적입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "노드가 <strong><code>n = 15</code>개</strong>인 이진 트리를 연결 표현(각 노드가 <code>left, right</code> 링크 2개 보유)으로 저장할 때, 전체 링크 중 <strong><code>NULL</code>을 가리키는 빈 링크의 개수</strong>는?",
    "choices": [
      "14개",
      "15개",
      "16개",
      "30개"
    ],
    "answer": 2,
    "okMsg": "전체 링크 2n = 30개 중 간선으로 쓰이는 링크가 n - 1 = 14개이므로, 빈 NULL 링크는 항상 n + 1 = 16개입니다!",
    "explanationHtml": "이 <code>n + 1</code>개의 낭비되는 <code>NULL</code> 링크를 재활용해 스택 없이 순회하는 구조가 바로 스레드 이진 트리입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "노드가 <strong><code>n = 100</code>개</strong>인 <strong>완전 이진 트리(Complete Binary Tree)</strong>의 높이 <code>h</code>는? (루트 레벨 = 1)",
    "choices": [
      "6",
      "7",
      "8",
      "10"
    ],
    "answer": 1,
    "okMsg": "높이 6의 최대 노드는 2⁶-1 = 63개, 높이 7의 최대 노드는 2⁷-1 = 127개이므로 100개는 높이 7입니다!",
    "explanationHtml": "<code>⌈log₂(100 + 1)⌉ = ⌈log₂ 101⌉ = 7</code>입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "다음 <설명> 중 <strong>완전 이진 트리(Complete Binary Tree)</strong>의 정의로 올바른 것은?",
    "choices": [
      "마지막 레벨을 제외한 모든 레벨이 가득 차 있고, 마지막 레벨은 왼쪽부터 차례대로 채워진 이진 트리",
      "모든 노드가 반드시 자식을 정확히 2개씩만 가지는 이진 트리",
      "모든 노드가 왼쪽 자식만 가지며 오른쪽 자식이 전혀 없는 이진 트리",
      "루트 노드의 키 값이 항상 모든 자식 노드의 값보다 큰 이진 트리"
    ],
    "answer": 0,
    "okMsg": "마지막 레벨이 왼쪽부터 빈틈없이 채워져 있어야 배열 인덱스에 구멍이 생기지 않는 완전 이진 트리입니다!",
    "explanationHtml": "4번은 완전 이진 트리에 대소 조건을 추가한 '최대 힙'의 설명입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "어떤 이진 트리의 전체 노드 수가 <code>25</code>개이고, 차수가 1인 노드(자식 1개)가 <code>4</code>개일 때, 이 트리의 <strong>단말 노드(<code>n₀</code>)</strong>와 <strong>차수가 2인 노드(<code>n₂</code>)</strong>의 개수는 각각?",
    "choices": [
      "n₀ = 11개, n₂ = 10개",
      "n₀ = 10개, n₂ = 11개",
      "n₀ = 12개, n₂ = 9개",
      "n₀ = 13개, n₂ = 8개"
    ],
    "answer": 0,
    "okMsg": "n₀ + 4 + n₂ = 25 → n₀ + n₂ = 21이고 n₀ = n₂ + 1이므로, 2n₂ + 1 = 21 → n₂ = 10, n₀ = 11!",
    "explanationHtml": "두 연립방정식 <code>n₀ + n₂ = 21</code>과 <code>n₀ - n₂ = 1</code>을 풀면 <code>n₀ = 11, n₂ = 10</code>입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "0번 인덱스부터 시작하는(0-indexed) 배열로 완전 이진 트리를 표현할 때, 인덱스 <code>i</code>인 노드의 <strong>왼쪽 자식</strong>과 <strong>오른쪽 자식</strong> 인덱스 공식으로 올바른 것은?",
    "choices": [
      "왼쪽: 2i + 1 / 오른쪽: 2i + 2",
      "왼쪽: 2i / 오른쪽: 2i + 1",
      "왼쪽: 2i - 1 / 오른쪽: 2i",
      "왼쪽: i + 1 / 오른쪽: i + 2"
    ],
    "answer": 0,
    "okMsg": "루트가 0번이면 자식은 1, 2번이므로 왼쪽 = 2i + 1, 오른쪽 = 2i + 2, 부모 = ⌊(i - 1) / 2⌋입니다!",
    "explanationHtml": "1-indexed는 <code>(2i, 2i+1)</code>, 0-indexed는 <code>(2i+1, 2i+2)</code>로 인덱스가 1씩 어긋나므로 구현 시 주의해야 합니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이진 트리 순회 중 <strong>왼쪽 서브트리(L) → 루트(V) → 오른쪽 서브트리(R)</strong> 순서로 방문하는 순회는?",
    "choices": [
      "전위 순회 (Preorder)",
      "중위 순회 (Inorder)",
      "후위 순회 (Postorder)",
      "레벨 순회 (Level-Order)"
    ],
    "answer": 1,
    "okMsg": "L-V-R은 중위(Inorder), V-L-R은 전위(Preorder), L-R-V는 후위(Postorder)입니다!",
    "explanationHtml": "루트(<code>V</code>)의 방문 위치가 앞이면 전위, 가운데면 중위, 뒤면 후위 순회입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이진 트리의 모든 노드를 메모리에서 안전하게 해제(삭제)하거나, 각 폴더의 하위 전체 용량을 합산할 때 <strong>자식 노드를 먼저 처리하고 부모를 마지막에 방문</strong>해야 하므로 가장 적합한 순회는?",
    "choices": [
      "전위 순회 (Preorder)",
      "중위 순회 (Inorder)",
      "후위 순회 (Postorder)",
      "레벨 순회 (Level-Order)"
    ],
    "answer": 2,
    "okMsg": "후위 순회(L-R-V)는 자식 노드를 모두 해제·집계한 뒤 마지막에 부모 노드를 처리합니다!",
    "explanationHtml": "부모를 먼저 해제(전위 순회)하면 자식 노드의 주소를 잃어 메모리 누수가 발생합니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "이진 트리의 <strong>레벨 순회(Level-Order Traversal)</strong>를 구현할 때 핵심적으로 사용하는 보조 자료구조는?",
    "choices": [
      "큐 (Queue)",
      "스택 (Stack)",
      "희소행렬 (Sparse Matrix)",
      "해시 함수 (Hash Function)"
    ],
    "answer": 0,
    "okMsg": "레벨 순회는 위층 노드를 먼저 꺼내고 그 자식들을 뒤에 줄 세우는 선입선출(FIFO) 큐를 사용합니다!",
    "explanationHtml": "전위·중위·후위는 스택(또는 재귀), 레벨 순회는 큐를 사용합니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "루트 <code>A</code>의 왼쪽 자식이 <code>B</code>, 오른쪽 자식이 <code>C</code>이고, <code>B</code>의 왼쪽 자식이 <code>D</code>, 오른쪽 자식이 <code>E</code>인 이진 트리의 <strong>전위 순회(VLR)</strong> 결과는?",
    "choices": [
      "A B D E C",
      "D B E A C",
      "D E B C A",
      "A B C D E"
    ],
    "answer": 0,
    "okMsg": "루트 A → 왼쪽 서브트리(B → D → E) → 오른쪽(C) 순이므로 A B D E C입니다!",
    "explanationHtml": "중위는 <code>D B E A C</code>, 후위는 <code>D E B C A</code>, 레벨은 <code>A B C D E</code>입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "노드가 <code>n</code>개인 이진 트리에서 전위·중위·후위·레벨 순회를 수행할 때의 시간 복잡도는 모두 얼마인가?",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    "answer": 2,
    "okMsg": "네 가지 순회 모두 트리의 n개 노드를 정확히 한 번씩 방문하므로 시간 복잡도는 O(n)입니다!",
    "explanationHtml": "각 노드의 방문과 간선 이동이 상수 번 일어나므로 전체 시간은 노드 수 <code>n</code>에 비례합니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "루트 <code>+</code>의 왼쪽 자식이 <code>*</code>(자식 <code>3, 4</code>), 오른쪽 자식이 <code>5</code>인 수식 트리를 <strong>후위 순회(LRV)</strong>한 결과는?",
    "choices": [
      "3 4 * 5 +",
      "+ * 3 4 5",
      "3 * 4 + 5",
      "3 4 5 * +"
    ],
    "answer": 0,
    "okMsg": "왼쪽 서브트리(3 4 *) → 오른쪽(5) → 루트(+) = 3 4 * 5 + (후위 표기법과 정확히 일치)!",
    "explanationHtml": "수식 트리를 전위 순회하면 전위 표기식, 중위 순회하면 중위 표기식, 후위 순회하면 후위 표기식이 됩니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "다음 중 순회 결과 두 가지만 주어졌을 때, 원본 이진 트리를 <strong>유일하게 복원할 수 없는</strong> 조합은?",
    "choices": [
      "전위 순회 + 중위 순회",
      "후위 순회 + 중위 순회",
      "전위 순회 + 후위 순회",
      "레벨 순회 + 중위 순회"
    ],
    "answer": 2,
    "okMsg": "중위 순회가 빠진 '전위 + 후위'만으로는 자식이 1개일 때 왼쪽 자식인지 오른쪽 자식인지 구별할 수 없습니다!",
    "explanationHtml": "예: <code>A</code>의 왼쪽 자식이 <code>B</code>인 트리와 오른쪽 자식이 <code>B</code>인 트리는 전위(<code>AB</code>)와 후위(<code>BA</code>)가 완전히 같습니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "어떤 이진 트리의 <strong>전위 순회가 <code>A B D E C</code></strong>이고 <strong>중위 순회가 <code>D B E A C</code></strong>일 때, 이 트리의 <strong>후위 순회</strong> 결과는?",
    "choices": [
      "D E B C A",
      "E D B C A",
      "D B E C A",
      "C D E B A"
    ],
    "answer": 0,
    "okMsg": "루트 A, 왼쪽 서브트리(루트 B, 좌 D, 우 E), 오른쪽(C) → 후위(L-R-V)는 D E B C A!",
    "explanationHtml": "전위에서 루트 <code>A</code>를 찾고 중위에서 <code>{D,B,E} | A | {C}</code>로 분할해 복원하면 후위는 <code>D E B C A</code>입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "어떤 이진 트리의 <strong>후위 순회가 <code>D E B F C A</code></strong>이고 <strong>중위 순회가 <code>D B E A C F</code></strong>일 때, 노드 <strong><code>C</code>의 오른쪽 자식</strong>은 무엇인가?",
    "choices": [
      "F",
      "B",
      "E",
      "없음 (NULL)"
    ],
    "answer": 0,
    "okMsg": "후위 맨 끝 A가 루트 → 중위에서 오른쪽 서브트리는 {C, F} → 후위에서 {F, C}의 끝 C가 서브트리 루트 → 중위 C|F이므로 F는 C의 오른쪽 자식!",
    "explanationHtml": "후위 순회의 마지막 원소가 해당 서브트리의 루트라는 성질을 재귀적으로 적용해 복원합니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "재귀 호출을 사용해 높이 <code>h</code>인 이진 트리를 중위 순회할 때, <strong>시스템 호출 스택이 차지하는 최대 보조 공간 복잡도</strong>는?",
    "choices": [
      "O(1)",
      "O(h) (최선 O(log n), 편향 최악 O(n))",
      "O(n²)",
      "O(2^h)"
    ],
    "answer": 1,
    "okMsg": "재귀 호출은 루트에서 가장 깊은 리프까지 최대 높이 h만큼 스택 프레임이 쌓이므로 보조 공간은 O(h)입니다!",
    "explanationHtml": "이 <code>O(h)</code> 스택 공간조차 쓰지 않고 <code>O(1)</code> 공간에 중위 순회하기 위해 다음 화의 스레드 이진 트리를 사용합니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "스레드 이진 트리(Threaded Binary Tree)를 도입하는 가장 핵심적인 목적은?",
    "choices": [
      "빈 NULL 링크를 재활용해 스택·재귀 없이 O(1) 공간으로 중위 순회하기 위해",
      "모든 노드의 차수를 3 이상으로 확장해 트리의 높이를 항상 1 이하로 압축하기 위해",
      "배열 인덱스 대신 연결 리스트만으로 해시 충돌을 상수 시간에 완전히 제거하기 위해",
      "전위·중위·후위·레벨 순회 네 가지를 동시에 O(log n) 시간에 수행하기 위해"
    ],
    "answer": 0,
    "okMsg": "n + 1개의 빈 NULL 링크에 중위 선행자·후속자 주소를 꿰어 스택 없이 중위 순회를 수행합니다!",
    "explanationHtml": "메모리가 극도로 제한된 환경에서 재귀 스택(<code>O(h)</code>) 없이 <code>O(1)</code> 보조 공간으로 순회할 수 있습니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "스레드 이진 트리의 각 노드에 <code>left_thread</code>와 <code>right_thread</code> 불리언 플래그를 추가로 두는 이유는?",
    "choices": [
      "포인터가 실제 자식 노드인지 스레드 링크인지 구분하기 위해",
      "노드에 저장된 키 값이 양수인지 음수인지 빠르게 판별하기 위해",
      "삭제된 노드를 가비지 컬렉터가 즉시 회수할 수 있도록 표시하기 위해",
      "현재 노드가 트리의 홀수 레벨인지 짝수 레벨인지 기록해 두기 위해"
    ],
    "answer": 0,
    "okMsg": "플래그가 없으면 실제 자식 포인터와 스레드 포인터를 구분할 수 없어 무한 루프에 빠집니다!",
    "explanationHtml": "<code>True</code>면 스레드(선행자/후속자), <code>False</code>면 실제 자식 노드로 구분합니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "중위 스레드 이진 트리에서 단말 노드의 <strong>빈 왼쪽 링크</strong>와 <strong>빈 오른쪽 링크</strong>가 각각 가리키는 대상은?",
    "choices": [
      "왼쪽: 중위 선행자(Predecessor) / 오른쪽: 중위 후속자(Successor)",
      "왼쪽: 중위 후속자(Successor) / 오른쪽: 중위 선행자(Predecessor)",
      "왼쪽: 항상 루트 노드 / 오른쪽: 항상 NULL",
      "왼쪽: 부모 노드 / 오른쪽: 가장 깊은 리프 노드"
    ],
    "answer": 0,
    "okMsg": "중위 순회(L-V-R)에서 왼쪽은 앞(선행자), 오른쪽은 뒤(후속자)를 가리킵니다!",
    "explanationHtml": "덕분에 <code>right_thread == True</code>일 때 <code>p.right</code>로 중위 후속자에 <code>O(1)</code>에 점프할 수 있습니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "노드가 <code>n = 20</code>개인 일반 이진 트리를 중위 스레드 이진 트리로 변환할 때, 스레드(또는 헤더 연결)로 재활용되는 기존 <code>NULL</code> 링크의 총 개수는?",
    "choices": [
      "19개",
      "20개",
      "21개",
      "40개"
    ],
    "answer": 2,
    "okMsg": "노드 n개 이진 트리의 빈 NULL 링크는 항상 n + 1 = 21개입니다!",
    "explanationHtml": "전체 링크 <code>2n = 40</code>개 중 실제 자식 간선 <code>n - 1 = 19</code>개를 제외한 <code>21</code>개가 재활용 대상입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "스레드 이진 트리에서 스택을 쓰지 않고 전체 <code>n</code>개 노드를 중위 순회할 때의 <strong>시간 복잡도</strong>와 <strong>보조 공간 복잡도</strong>는?",
    "choices": [
      "시간 O(n), 보조 공간 O(1)",
      "시간 O(n²), 보조 공간 O(1)",
      "시간 O(n), 보조 공간 O(n)",
      "시간 O(log n), 보조 공간 O(log n)"
    ],
    "answer": 0,
    "okMsg": "모든 간선과 스레드를 상수 번만 통과하므로 시간 O(n), 스택 없이 포인터 변수만 쓰므로 공간 O(1)입니다!",
    "explanationHtml": "재귀 중위 순회의 <code>O(h)</code> 스택 공간을 <code>O(1)</code>로 완전히 없앤 것이 핵심입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "스레드 이진 트리에서 현재 노드 <code>p</code>의 <strong><code>p.right_thread == False</code></strong>(실제 오른쪽 자식이 존재함)일 때, <code>p</code>의 중위 후속자(<code>insucc(p)</code>)를 찾는 올바른 방법은?",
    "choices": [
      "p.right로 이동한 뒤 left_thread가 True일 때까지 왼쪽으로 내려간다",
      "p.right가 곧바로 중위 후속자이므로 더 이상 내려가지 않고 즉시 p.right를 반환한다",
      "p.left로 한 칸 내려간 뒤 right_thread가 True가 될 때까지 오른쪽으로 끝까지 내려간다",
      "헤더 노드나 루트 노드로 되돌아가서 처음부터 중위 순회를 다시 시작해 찾는다"
    ],
    "answer": 0,
    "okMsg": "오른쪽 서브트리에서 가장 먼저 방문되는 노드, 즉 '오른쪽 서브트리의 맨 왼쪽 끝 노드'가 중위 후속자입니다!",
    "explanationHtml": "<code>t = p.right; while not t.left_thread: t = t.left</code>가 중위 후속자 탐색의 핵심 코드입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "중위 순회 결과가 <code>D → B → E → A → C</code>인 이진 트리(루트 <code>A</code>, <code>A</code>의 좌 <code>B</code>·우 <code>C</code>, <code>B</code>의 좌 <code>D</code>·우 <code>E</code>)를 스레드 이진 트리로 만들었을 때, 단말 노드 <strong><code>E</code>의 왼쪽 스레드와 오른쪽 스레드</strong>가 가리키는 노드는 각각?",
    "choices": [
      "왼쪽: B / 오른쪽: A",
      "왼쪽: D / 오른쪽: C",
      "왼쪽: A / 오른쪽: B",
      "왼쪽: HEAD / 오른쪽: C"
    ],
    "answer": 0,
    "okMsg": "중위 순서 D → B → E → A → C에서 E의 바로 앞(선행자)은 B, 바로 뒤(후속자)는 A입니다!",
    "explanationHtml": "중위 순회 나열에서 해당 노드의 직전 원소가 왼쪽 스레드, 직후 원소가 오른쪽 스레드입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "스레드 이진 트리의 단점(트레이드오프)으로 가장 알맞은 것은?",
    "choices": [
      "삽입·삭제 시 자식 링크 외에 인접 스레드와 플래그도 갱신해야 한다",
      "스택을 쓰지 않는 대신 중위 순회의 전체 시간 복잡도가 O(n²)으로 크게 느려진다",
      "스레드 플래그를 유지하기 위해 일반 이진 트리보다 재귀 호출 스택이 두 배 더 필요하다",
      "단말 노드가 하나라도 존재하는 이진 트리에서는 스레드를 구성할 수 없다"
    ],
    "answer": 0,
    "okMsg": "순회는 빠르고 메모리가 적게 들지만, 동적 삽입·삭제 시 스레드 포인터를 유지·갱신하는 비용과 복잡도가 올라갑니다!",
    "explanationHtml": "따라서 트리 구조 변경이 잦지 않고 순회가 매우 빈번한 환경에 스레드 이진 트리가 적합합니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "헤더 노드(<code>HEAD</code>)를 둔 중위 스레드 이진 트리에서, <strong>중위 순회의 맨 첫 번째 노드</strong>의 왼쪽 스레드와 <strong>맨 마지막 노드</strong>의 오른쪽 스레드는 각각 어디를 가리키도록 연결하는가?",
    "choices": [
      "둘 다 헤더 노드(HEAD)를 가리킨다",
      "둘 다 실제 트리의 루트 노드를 가리킨다",
      "둘 다 NULL 포인터로 비워 둔다",
      "서로 반대쪽 끝 단말 노드를 교차해 가리킨다"
    ],
    "answer": 0,
    "okMsg": "양 끝 노드의 빈 스레드를 모두 HEAD로 연결해 두면 NULL 없이 HEAD 복귀 여부만으로 깔끔하게 순회를 종료합니다!",
    "explanationHtml": "헤더 노드 원형 이중 연결 리스트와 동일한 아이디어로 <code>NULL</code> 예외 분기를 없앱니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "중위 스레드 이진 트리에서 임의의 노드 <code>s</code>의 <strong>오른쪽 자식 위치에 새 노드 <code>r</code>을 삽입</strong>할 때(기존 <code>s</code>의 오른쪽 서브트리를 <code>r</code>의 오른쪽 자식으로 넘김), 반드시 추가 갱신이 필요한 스레드는?",
    "choices": [
      "r의 중위 후속자(기존 오른쪽 서브트리의 맨 왼쪽 노드)의 왼쪽 스레드를 r로 갱신한다",
      "기존 트리의 루트 노드가 가진 왼쪽 스레드와 오른쪽 스레드를 모두 r로 즉시 변경한다",
      "새 노드가 삽입될 때마다 트리 전체의 모든 단말 노드 스레드를 처음부터 다시 계산한다",
      "오른쪽 자식으로 삽입할 때는 기존 스레드 연결이 전혀 바뀌지 않으므로 추가 갱신이 없다"
    ],
    "answer": 0,
    "okMsg": "r이 s와 기존 오른쪽 서브트리 사이에 끼어들었으므로, 그 오른쪽 서브트리 맨 왼쪽 끝 노드의 중위 선행자가 s에서 r로 바뀝니다!",
    "explanationHtml": "<code>temp = insucc(r); temp.left = r</code> 한 줄을 놓치면 역방향 중위 순회가 깨지게 됩니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "최대 힙(Max Heap)이 반드시 만족해야 하는 두 가지 조건으로 옳은 것은?",
    "choices": [
      "포화 이진 트리이며 왼쪽 자식이 항상 오른쪽 자식보다 작아야 한다",
      "완전 이진 트리이며 모든 부모 노드의 키가 자식 노드보다 크거나 같다",
      "편향 이진 트리이며 모든 단말 노드의 값이 서로 같아야 한다",
      "이진 탐색 트리이며 중위 순회 결과가 항상 오름차순이어야 한다"
    ],
    "answer": 1,
    "okMsg": "최대 힙은 완전 이진 트리 구조와 부모 >= 자식 순서 조건 두 가지만 만족하면 됩니다!",
    "explanationHtml": "형제 노드 간의 대소 관계나 중위 순회 정렬 여부는 힙의 조건이 아닙니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "루트를 <strong>1번 인덱스</strong>에 저장하는 배열 기반 완전 이진 트리(힙)에서, 인덱스 <code>i</code> 노드의 부모와 오른쪽 자식 인덱스는?",
    "choices": [
      "부모: floor(i / 2), 오른쪽 자식: 2i + 1",
      "부모: floor(i / 2), 오른쪽 자식: 2i",
      "부모: i - 1, 오른쪽 자식: 2i + 2",
      "부모: floor((i - 1) / 2), 오른쪽 자식: 2i + 1"
    ],
    "answer": 0,
    "okMsg": "1-based 힙 배열에서 부모는 floor(i/2), 왼쪽 자식은 2i, 오른쪽 자식은 2i+1입니다!",
    "explanationHtml": "0-based 배열이었다면 부모 <code>floor((i-1)/2)</code>, 왼쪽 <code>2i+1</code>, 오른쪽 <code>2i+2</code>가 됩니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "원소가 $n$개인 최대 힙에서 <strong>삽입(Upheap)</strong>과 <strong>삭제(Downheap)</strong> 연산의 최악 시간 복잡도는?",
    "choices": [
      "삽입 O(1), 삭제 O(n)",
      "삽입 O(n), 삭제 O(1)",
      "삽입 O(log n), 삭제 O(log n)",
      "삽입 O(n log n), 삭제 O(log n)"
    ],
    "answer": 2,
    "okMsg": "완전 이진 트리의 높이가 floor(log2 n)이므로 삽입과 삭제 모두 O(log n)입니다!",
    "explanationHtml": "루트에서 단말까지의 경로 길이가 $O(\\log n)$으로 제한되기 때문입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "최대 힙에서 루트 노드를 삭제한 직후, 완전 이진 트리 구조를 유지하기 위해 빈 루트 자리에 가장 먼저 옮겨 놓는 원소는?",
    "choices": [
      "루트의 왼쪽 자식 노드",
      "루트의 오른쪽 자식 노드",
      "전체 노드 중 값이 두 번째로 큰 노드",
      "배열의 맨 마지막에 위치한 노드"
    ],
    "answer": 3,
    "okMsg": "배열 맨 끝 원소를 루트로 올리고 크기를 1 줄여야 완전 이진 트리 형태가 깨지지 않습니다!",
    "explanationHtml": "그 다음 두 자식 중 더 큰 자식과 비교하며 아래로 내려가는 Downheap을 수행합니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "힙 정렬(Heap Sort)의 시간 복잡도와 추가 공간 복잡도 특성으로 가장 알맞은 것은?",
    "choices": [
      "최악 O(n^2), 추가 공간 O(n), 안정 정렬",
      "최악 O(n log n), 추가 공간 O(1), 불안정 정렬",
      "최악 O(n log n), 추가 공간 O(n), 안정 정렬",
      "최악 O(n), 추가 공간 O(1), 안정 정렬"
    ],
    "answer": 1,
    "okMsg": "힙 정렬은 모든 경우 O(n log n), 제자리 O(1) 공간, 그리고 불안정 정렬입니다!",
    "explanationHtml": "루트와 맨 끝 원소를 멀리 맞바꾸기 때문에 동일 키의 상대 순서가 보존되지 않습니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "1-based 최대 힙 배열 <code>[ -, 90, 75, 80, 40, 60, 50 ]</code>에 새 원소 <strong>95</strong>를 삽입한 직후의 배열 상태는?",
    "choices": [
      "[ -, 95, 75, 90, 40, 60, 50, 80 ]",
      "[ -, 95, 90, 80, 40, 60, 50, 75 ]",
      "[ -, 95, 75, 80, 40, 60, 50, 90 ]",
      "[ -, 90, 95, 80, 40, 60, 50, 75 ]"
    ],
    "answer": 0,
    "okMsg": "7번에 95 삽입 -> 3번(80)과 교환 -> 1번(90)과 교환하여 [95, 75, 90, 40, 60, 50, 80]이 됩니다!",
    "explanationHtml": "업힙은 오직 부모 경로(7 → 3 → 1)만 따라가므로 2번(75) 서브트리는 전혀 변하지 않습니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "최대 힙의 Downheap 과정에서 현재 노드에게 왼쪽 자식과 오른쪽 자식이 모두 존재할 때 반드시 지켜야 하는 비교 규칙은?",
    "choices": [
      "항상 왼쪽 자식과 먼저 비교하여 크면 교환한다",
      "항상 오른쪽 자식과 먼저 비교하여 크면 교환한다",
      "두 자식 중 더 큰 자식을 골라 현재 노드와 비교한다",
      "두 자식의 평균값을 구해 현재 노드와 비교한다"
    ],
    "answer": 2,
    "okMsg": "두 자식 중 더 큰 자식을 위로 올려야 부모가 두 자식 모두보다 크거나 같다는 조건이 유지됩니다!",
    "explanationHtml": "더 작은 자식을 부모로 올리면 남은 형제 노드보다 부모가 작아져 최대 힙 조건이 깨집니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "임의의 무작위 배열 $n$개를 <strong>상향식 힙 생성(Bottom-Up Build-Heap)</strong>으로 최대 힙으로 만들 때, Downheap을 시작하는 첫 인덱스와 전체 시간 복잡도는?",
    "choices": [
      "인덱스 n부터 시작, O(n log n)",
      "인덱스 1부터 시작, O(n log n)",
      "인덱스 floor(n / 2)부터 시작, O(n)",
      "인덱스 floor(n / 2) + 1부터 시작, O(n)"
    ],
    "answer": 2,
    "okMsg": "뒤쪽 절반은 이미 단말 노드이므로 마지막 내부 노드 floor(n/2)부터 1까지 거꾸로 수행해 O(n)에 끝납니다!",
    "explanationHtml": "높이가 낮은 노드가 대다수이고 높은 노드는 극소수여서 합산 이동 횟수가 $O(n)$으로 수렴합니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "원소 $n$개가 들어 있는 <strong>최대 힙</strong>에서 <strong>최솟값</strong>을 찾아야 할 때, 탐색 대상이 되는 위치와 최악 시간 복잡도로 옳은 것은?",
    "choices": [
      "루트의 왼쪽 자식만 확인하면 되므로 O(1)",
      "배열의 맨 마지막 원소 H[n]이 항상 최솟값이므로 O(1)",
      "모든 단말 노드(뒤쪽 절반)를 확인해야 하므로 O(n)",
      "이진 탐색으로 내려가면 되므로 O(log n)"
    ],
    "answer": 2,
    "okMsg": "최대 힙에서 최솟값은 반드시 단말 노드 중 하나에 있지만 어느 단말인지는 알 수 없어 O(n) 탐색이 필요합니다!",
    "explanationHtml": "내부 노드는 항상 자식보다 크거나 같으므로 최솟값이 될 수 없으며, 약 $\\lceil n/2 \\rceil$개의 단말 노드를 모두 확인해야 합니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "최대 힙에 서로 다른 키를 가진 $n = 15$개의 원소가 저장되어 있다. 이 중에서 <strong>세 번째로 큰 원소</strong>가 위치할 수 있는 최대 깊이는? (루트 깊이 = 0)",
    "choices": [
      "깊이 1까지만 가능하다",
      "깊이 2까지 가능하다",
      "깊이 3까지 가능하다",
      "어느 단말 노드에도 있을 수 있다"
    ],
    "answer": 1,
    "okMsg": "1등은 깊이 0, 2등은 깊이 1에 있고, 3등은 1등의 다른 자식(깊이 1) 또는 2등의 자식(깊이 2)에 올 수 있습니다!",
    "explanationHtml": "깊이 3 노드는 루트까지 조상이 3명(깊이 0, 1, 2)이나 있으므로 많아야 4등 이하만 될 수 있습니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "가변 길이 압축에서 <strong>접두어 코드(Prefix-Free Code)</strong>가 반드시 지켜야 하는 조건은?",
    "choices": [
      "모든 기호의 비트 길이가 서로 동일해야 한다",
      "어떤 기호의 코드도 다른 기호 코드의 앞부분이 되지 않아야 한다",
      "모든 코드는 반드시 1로 시작하고 0으로 끝나야 한다",
      "빈도가 높은 기호일수록 더 긴 비트 코드를 배정해야 한다"
    ],
    "answer": 1,
    "okMsg": "어떤 코드도 다른 코드의 접두어가 되지 않아야 구분 기호 없이도 유일하게 해독됩니다!",
    "explanationHtml": "이진 트리에서 모든 기호를 단말 노드에만 배치하면 접두어 코드 조건이 자동으로 만족됩니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "허프만 트리(Huffman Tree)를 구축할 때 매 단계에서 가장 먼저 합병하는 두 노드는?",
    "choices": [
      "빈도가 가장 큰 두 노드",
      "빈도가 가장 작은 두 노드",
      "가장 먼저 입력된 두 노드",
      "알파벳 순서가 가장 빠른 두 노드"
    ],
    "answer": 1,
    "okMsg": "빈도가 가장 작은 두 노드부터 합쳐야 깊은 곳으로 내려가 전체 비트 수가 최소화됩니다!",
    "explanationHtml": "최소 힙 기반 우선순위 큐에서 최솟값 2개를 꺼내 합치고 다시 삽입하는 탐욕 기법입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "서로 다른 기호가 $n$개일 때, <strong>최소 힙</strong>을 이용해 허프만 트리를 구축하는 전체 시간 복잡도는?",
    "choices": [
      "O(n)",
      "O(n log n)",
      "O(n^2)",
      "O(2^n)"
    ],
    "answer": 1,
    "okMsg": "n - 1번의 합병마다 최소 힙 연산 O(log n)이 수행되므로 총 O(n log n)입니다!",
    "explanationHtml": "힙 대신 정렬되지 않은 배열을 쓰면 매번 O(n) 탐색이 필요해 O(n^2)으로 느려집니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "우선순위 큐(Priority Queue)를 구현하는 자료구조별 시간 복잡도 중 <strong>삽입과 최솟값 삭제가 모두 $O(\\log n)$</strong>인 것은?",
    "choices": [
      "정렬되지 않은 배열",
      "정렬된 단일 연결 리스트",
      "이진 최소 힙",
      "원형 큐"
    ],
    "answer": 2,
    "okMsg": "이진 힙은 삽입(Upheap)과 삭제(Downheap) 모두 균형 잡힌 O(log n)을 보장합니다!",
    "explanationHtml": "비정렬 배열은 삭제가 O(n), 정렬 리스트는 삽입이 O(n)이 걸립니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "기호가 $n$개인 허프만 트리에서 생성되는 <strong>전체 노드 수</strong>(단말 노드 + 내부 노드)는 항상 몇 개인가?",
    "choices": [
      "n + 1",
      "2n - 1",
      "2n",
      "n log n"
    ],
    "answer": 1,
    "okMsg": "단말 노드 n개에 대해 n - 1번 합병하여 내부 노드 n - 1개가 생기므로 총 2n - 1개입니다!",
    "explanationHtml": "모든 내부 노드의 자식이 정확히 2개인 정이진 트리(Full Binary Tree)이기 때문입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "네 기호의 빈도가 <code>A: 10, B: 15, C: 30, D: 45</code>일 때, 허프만 코딩으로 얻어지는 최소 <strong>가중 외부 경로 길이(WPL)</strong>는?",
    "choices": [
      "165",
      "180",
      "200",
      "225"
    ],
    "answer": 1,
    "okMsg": "(10+15)=25, (25+30)=55, (55+45)=100이므로 내부 노드 합 25 + 55 + 100 = 180입니다!",
    "explanationHtml": "깊이별 계산으로도 $45\\times 1 + 30\\times 2 + 15\\times 3 + 10\\times 3 = 45 + 60 + 45 + 30 = 180$입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "다음 중 <strong>접두어 코드(Prefix-Free Code)</strong> 조건을 만족하여 모호함 없이 유일하게 디코딩 가능한 코드 집합은?",
    "choices": [
      "{0, 01, 10, 11}",
      "{0, 10, 110, 111}",
      "{1, 10, 100, 00}",
      "{00, 01, 010, 11}"
    ],
    "answer": 1,
    "okMsg": "{0, 10, 110, 111}은 어떤 코드도 다른 코드의 앞부분이 되지 않는 완벽한 접두어 코드입니다!",
    "explanationHtml": "1번은 0이 01의 접두어, 3번은 1이 10의 접두어, 4번은 01이 010의 접두어여서 모호합니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "허프만 트리의 구조적 성질에 대한 설명으로 <strong>틀린</strong> 것은?",
    "choices": [
      "모든 내부 노드의 합산 가중치를 더하면 WPL과 정확히 같다",
      "자식이 딱 하나뿐인 내부 노드는 존재할 수 없다",
      "동일한 빈도표에 대해 허프만 트리의 모양은 항상 유일하다",
      "빈도가 가장 작은 두 기호는 트리에서 가장 깊은 레벨에 형제로 놓일 수 있다"
    ],
    "answer": 2,
    "okMsg": "좌우 자식 배치나 동률 빈도 선택에 따라 트리 모양은 달라질 수 있지만 최소 WPL 값은 항상 같습니다!",
    "explanationHtml": "허프만 코드 패턴 자체는 유일하지 않으나, 최적 압축 비트 총합(WPL)은 유일한 최솟값입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "5개 기호의 빈도가 피보나치 수열 <code>1, 1, 2, 3, 5</code>로 주어졌을 때, 허프만 트리의 형태와 가장 긴 코드의 비트 길이는?",
    "choices": [
      "완전 균형 이진 트리, 최대 3비트",
      "한쪽으로 치우친 편향 트리, 최대 4비트",
      "포화 이진 트리, 최대 2비트",
      "모든 기호가 동일한 3비트"
    ],
    "answer": 1,
    "okMsg": "1+1=2, 2+2=4, 4+3=7, 7+5=12로 매번 이전 합과 다음 항이 합쳐져 깊이 4의 편향 트리가 됩니다!",
    "explanationHtml": "피보나치 빈도 분포는 허프만 트리의 깊이가 최악인 $n - 1$까지 깊어지는 대표 사례입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "허프만 코드 <code>A=0, B=100, C=101, D=11</code>이 주어졌을 때, 수신된 비트열 <code>1010111000</code>을 디코딩한 문자열은?",
    "choices": [
      "CADBA",
      "CBADA",
      "CABDA",
      "CDABA"
    ],
    "answer": 0,
    "okMsg": "101(C) - 0(A) - 11(D) - 100(B) - 0(A) 순서로 단 하나의 모호함 없이 CADBA로 해독됩니다!",
    "explanationHtml": "접두어 코드이므로 앞에서부터 단말 노드에 닿는 즉시 기호를 끊어 읽으면 됩니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "선택 트리(Selection Tree)가 가장 대표적으로 활용되는 알고리즘 분야는?",
    "choices": [
      "정렬된 k개 런을 합치는 k-way 외부 합병 정렬",
      "가중치 그래프에서 두 정점 사이의 최단 경로를 구하는 다익스트라 탐색",
      "해시 테이블에서 충돌이 발생한 버킷들을 연결 리스트로 체이닝 연결",
      "중위 표기식 수식을 연산자 우선순위에 따라 후위 표기식으로 변환"
    ],
    "answer": 0,
    "okMsg": "선택 트리는 k개의 정렬된 런에서 다음 최솟값을 O(log k)에 뽑아내는 k-way 합병의 핵심 구조입니다!",
    "explanationHtml": "단순 선형 비교의 O(nk)를 O(n log k)로 크게 단축시켜 대용량 외부 정렬에 쓰입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "<strong>승자 트리(Winner Tree)</strong>와 <strong>패자 트리(Loser Tree)</strong>의 내부 노드에 각각 저장되는 값으로 옳은 것은?",
    "choices": [
      "승자 트리: 두 자식 중 패자 / 패자 트리: 두 자식 중 승자",
      "승자 트리: 두 자식 중 승자 / 패자 트리: 두 자식 중 패자",
      "승자 트리: 두 자식의 합 / 패자 트리: 두 자식의 차",
      "둘 다 승자만 저장하고 단말 노드 배치만 다르다"
    ],
    "answer": 1,
    "okMsg": "승자 트리는 각 경기의 승자를, 패자 트리는 각 경기의 패자를 내부 노드에 저장합니다!",
    "explanationHtml": "패자 트리에서는 최종 우승자만 별도의 최상단 0번 노드에 보관합니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "패자 트리(Loser Tree)에서 모든 라운드를 이기고 올라온 <strong>최종 우승자</strong>가 저장되는 위치는?",
    "choices": [
      "가장 왼쪽 끝에 있는 단말 노드 자리",
      "가장 오른쪽 끝에 있는 단말 노드 자리",
      "루트 위에 따로 둔 0번 노드",
      "내부 노드 중 가장 깊은 레벨의 노드"
    ],
    "answer": 2,
    "okMsg": "내부 노드 1 ~ k-1에는 각 라운드의 패자가 남고, 최종 우승자는 0번 노드에 저장됩니다!",
    "explanationHtml": "0번 노드의 승자를 출력한 뒤 해당 런에서 새 원소를 불러와 재경기를 시작합니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "$k$개의 정렬된 런을 선택 트리로 합병할 때, 최종 승자 1개를 꺼내고 새 원소로 교체한 뒤 <strong>재경기(재구성)</strong>에 필요한 비교 횟수는?",
    "choices": [
      "O(1)",
      "O(log k)",
      "O(k)",
      "O(k log k)"
    ],
    "answer": 1,
    "okMsg": "새 원소가 들어온 단말에서 루트까지의 경로 위에서만 재경기를 하므로 ceil(log2 k) = O(log k)입니다!",
    "explanationHtml": "다른 서브트리의 경기 결과는 변하지 않으므로 그대로 재사용합니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "승자 트리 대신 <strong>패자 트리</strong>를 실전에서 더 선호하는 가장 큰 이유는?",
    "choices": [
      "전체 트리의 높이가 승자 트리보다 항상 절반 이하로 줄어들기 때문",
      "재경기 시 형제 없이 부모 노드와만 비교하면 되기 때문",
      "런의 개수가 2의 거듭제곱이 아니어도 추가 배열 크기가 0이 되기 때문",
      "정렬되지 않은 원본 데이터도 사전 정렬 없이 바로 합병할 수 있기 때문"
    ],
    "answer": 1,
    "okMsg": "패자 트리는 부모 노드에 직전 경기의 상대(패자)가 이미 기록되어 있어 형제 노드 조회가 전혀 필요 없습니다!",
    "explanationHtml": "비교 횟수 자체는 둘 다 ceil(log2 k)로 같지만, 패자 트리는 메모리 접근과 구현 루프가 훨씬 효율적입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "8개의 런 선두 값이 <code>[10, 9, 20, 6, 8, 9, 90, 17]</code>인 최소 승자 트리에서 <strong>최종 승자 6</strong>을 꺼내고, 그 자리에 새 원소 <strong>15</strong>가 들어왔을 때 재경기 후 새로운 최종 승자는?",
    "choices": [
      "8",
      "9",
      "10",
      "15"
    ],
    "answer": 0,
    "okMsg": "15 vs 20 -> 15 승, 15 vs 9 -> 9 승, 9 vs 8 -> 8이 새로운 최종 승자가 됩니다!",
    "explanationHtml": "오른쪽 절반 서브트리의 승자 8은 변동이 없으므로 결승에서 9를 꺾고 우승합니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "런이 $k = 16$개이고 전체 레코드 수가 $n = 1{,}000{,}000$개일 때, 선택 트리를 이용한 전체 $k$-way 합병의 시간 복잡도는?",
    "choices": [
      "O(n + k)",
      "O(n log k)",
      "O(n k)",
      "O(k log n)"
    ],
    "answer": 1,
    "okMsg": "초기 구축 O(k) + n개 레코드마다 재경기 O(log k)이므로 전체 시간 복잡도는 O(n log k)입니다!",
    "explanationHtml": "k = 16이면 레코드당 4번 비교로 끝나므로 단순 선형 비교(15번)보다 훨씬 빠릅니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "4개의 런 선두 값 <code>[10, 9, 20, 6]</code>으로 최소 <strong>패자 트리</strong>를 구축했을 때, 0번 노드(최종 승자)와 1번 루트 노드(결승 패자)에 저장되는 값은?",
    "choices": [
      "0번: 6, 1번: 9",
      "0번: 6, 1번: 10",
      "0번: 9, 1번: 6",
      "0번: 6, 1번: 20"
    ],
    "answer": 0,
    "okMsg": "1라운드 승자 9와 6이 결승에서 겨뤄 6이 0번 최종 승자, 패배한 9가 1번 루트에 남습니다!",
    "explanationHtml": "1라운드 패자인 10과 20은 각각 2번과 3번 내부 노드에 기록됩니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "최소 <strong>패자 트리</strong>에서 $k = 8$개 런의 선두 값을 유지할 때, 재경기 루프 도중 현재 승자 후보 <code>s</code>가 부모 노드 <code>tree[p]</code>에 기록된 패자보다 <strong>키 값이 더 크다면</strong> 취해야 할 동작은?",
    "choices": [
      "s를 그대로 유지하고 tree[p]에 있던 패자만 다음 부모로 올려보낸다",
      "s와 tree[p]를 맞바꾸어 원래 패자를 새 승자 후보로 올린다",
      "현재 라운드에서 재경기를 즉시 중단하고 s를 0번 노드에 기록한다",
      "tree[p]의 값을 무한대로 초기화한 뒤 왼쪽 자식 노드로 다시 내려간다"
    ],
    "answer": 1,
    "okMsg": "최소 패자 트리에서 키가 더 크다는 것은 패배했다는 뜻이므로, s를 그 자리에 패자로 남기고 더 작은 tree[p]를 승자로 올려보냅니다!",
    "explanationHtml": "즉 <code>if vals[s] &gt; vals[tree[p]]: s, tree[p] = tree[p], s</code> 한 줄이 패자 트리 재경기의 전부입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "패자 트리 기반 $k$-way 합병을 구현할 때, 특정 런의 데이터가 모두 소진되어 더 이상 꺼낼 원소가 없을 때 가장 깔끔하게 처리하는 표준 기법은?",
    "choices": [
      "트리의 크기를 k - 1로 줄이고 매번 전체 패자 트리를 처음부터 새로 구축한다",
      "소진된 런의 키를 양의 무한대 센티넬로 채워 항상 지게 만든다",
      "소진된 런의 키 값을 0으로 채워 두어 0번 노드로 빠르게 빠져나가게 만든다",
      "해당 런의 단말 노드를 NULL로 삭제한 뒤 인접 노드에 스레드 링크로 연결한다"
    ],
    "answer": 1,
    "okMsg": "최소 패자 트리에서 소진된 런에 무한대(+inf) 센티넬을 넣으면 항상 지므로 트리 구조를 바꿀 필요가 없습니다!",
    "explanationHtml": "결국 0번 최종 우승자마저 무한대(+inf)가 되는 순간 모든 런의 합병이 완료되었음을 알 수 있습니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "일반 트리를 LCRS(Left-Child Right-Sibling) 방식으로 이진 트리로 변환할 때, 변환된 이진 노드의 <strong>왼쪽 포인터</strong>와 <strong>오른쪽 포인터</strong>가 각각 가리키는 대상은?",
    "choices": [
      "왼쪽: 부모 노드 / 오른쪽: 첫째 자식",
      "왼쪽: 첫째 자식 / 오른쪽: 바로 다음 형제",
      "왼쪽: 바로 다음 형제 / 오른쪽: 첫째 자식",
      "왼쪽: 가장 작은 자식 / 오른쪽: 가장 큰 자식"
    ],
    "answer": 1,
    "okMsg": "LCRS에서 left는 가장 왼쪽 첫째 자식(Left-Child), right는 바로 다음 오른쪽 형제(Right-Sibling)를 가리킵니다!",
    "explanationHtml": "이 규칙 덕분에 차수가 아무리 큰 일반 트리도 포인터 2개짜리 이진 노드로 손실 없이 표현됩니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "<strong>단 한 그루의 일반 트리</strong>를 LCRS 방식으로 이진 트리로 변환했을 때 항상 성립하는 구조적 성질은?",
    "choices": [
      "변환된 이진 트리의 루트는 오른쪽 자식이 항상 NULL이다",
      "변환된 이진 트리의 루트는 왼쪽 자식이 항상 NULL이다",
      "변환된 이진 트리는 항상 포화 이진 트리가 된다",
      "변환된 이진 트리의 높이는 원래 트리의 높이와 항상 같다"
    ],
    "answer": 0,
    "okMsg": "단일 일반 트리의 루트는 형제가 없으므로, 변환된 이진 트리의 루트는 오른쪽 자식이 항상 NULL입니다!",
    "explanationHtml": "반대로 트리가 2그루 이상인 숲을 변환하면 다른 트리의 루트들이 오른쪽 자식으로 연결됩니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "노드 $n$개로 만들 수 있는 서로 다른 이진 트리의 개수를 나타내는 <strong>카탈란 수($C_n$)</strong>의 닫힌 공식은?",
    "choices": [
      "1/(n + 1) * C(2n, n)",
      "1/n * C(2n + 1, n)",
      "2^(n + 1) - 1",
      "n! / ((n + 1) * 2)"
    ],
    "answer": 0,
    "okMsg": "카탈란 수의 닫힌 공식은 (1 / (n + 1)) * (2n choose n)입니다!",
    "explanationHtml": "n = 3일 때 (1/4) * C(6, 3) = 20/4 = 5가지가 됩니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "서로 다른 3그루의 일반 트리로 이루어진 <strong>숲(Forest)</strong>을 하나의 이진 트리로 변환할 때, 세 트리의 루트 노드 $R_1, R_2, R_3$은 어떻게 연결되는가?",
    "choices": [
      "R1의 왼쪽 자식이 R2, R2의 왼쪽 자식이 R3로 이어진다",
      "R1의 오른쪽이 R2, R2의 오른쪽이 R3가 된다",
      "새로운 더미 루트를 만들어 R1, R2, R3을 모두 왼쪽에 단다",
      "R1의 왼쪽 자식에 R2, 오른쪽 자식에 R3을 각각 연결한다"
    ],
    "answer": 1,
    "okMsg": "숲의 각 트리 루트들은 서로 형제처럼 취급하므로 오른쪽 포인터 사슬(R1 -> R2 -> R3)로 연결됩니다!",
    "explanationHtml": "각 루트의 원래 첫째 자식은 그대로 왼쪽 포인터에 매달립니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "노드가 <strong>4개</strong>일 때 만들 수 있는 서로 다른 구조의 이진 트리는 총 몇 가지인가?",
    "choices": [
      "5가지",
      "12가지",
      "14가지",
      "16가지"
    ],
    "answer": 2,
    "okMsg": "C_4 = (1/5) * C(8, 4) = 70 / 5 = 14가지입니다!",
    "explanationHtml": "C_0=1, C_1=1, C_2=2, C_3=5, C_4=14, C_5=42는 반드시 외워 두면 유용한 수열입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "일반 트리를 LCRS 이진 트리로 변환했을 때, 변환된 이진 트리의 <strong>전위 순회</strong>와 <strong>중위 순회</strong>는 각각 원래 일반 트리의 어떤 순회와 일치하는가?",
    "choices": [
      "전위 = 원래 전위 / 중위 = 원래 후위",
      "전위 = 원래 후위 / 중위 = 원래 전위",
      "전위 = 원래 레벨 / 중위 = 원래 후위",
      "전위 = 원래 전위 / 중위 = 원래 레벨"
    ],
    "answer": 0,
    "okMsg": "LCRS에서 left는 자식, right는 형제이므로 이진 전위(V-L-R)는 원래 전위, 이진 중위(L-V-R)는 원래 후위와 일치합니다!",
    "explanationHtml": "중위 순회 L-V-R은 모든 자식(L)을 먼저 처리한 뒤 부모(V)를 방문하고 다음 형제(R)로 넘어가므로 일반 트리의 후위 순회입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "최대 차수가 $k$이고 노드 수가 $n$개인 일반 트리를 모든 노드에 $k$개의 포인터 배열을 두어 직접 저장할 때, <strong>낭비되는 <code>NULL</code> 포인터의 개수</strong>는?",
    "choices": [
      "n + k + 1",
      "n(k - 1) + 1",
      "n(k + 1) - 1",
      "n(k - 2) + 2"
    ],
    "answer": 1,
    "okMsg": "전체 링크 수 nk개 중 실제 간선 (n - 1)개를 뺀 nk - (n - 1) = n(k - 1) + 1개가 NULL로 낭비됩니다!",
    "explanationHtml": "k = 2(이진 트리)를 대입하면 n(2-1) + 1 = n + 1이 되어 앞서 배운 공식과 정확히 일치합니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "루트 <code>A</code> 아래에 세 자식 <code>B, C, D</code>가 순서대로 달린 일반 트리를 LCRS 이진 트리로 변환했을 때, 노드 <code>D</code>의 위치는?",
    "choices": [
      "A의 오른쪽 자식의 오른쪽 자식 위치",
      "A의 왼쪽 → 오른쪽 → 오른쪽 자식",
      "A의 왼쪽 자식의 왼쪽 자식의 왼쪽 자식",
      "B의 왼쪽 자식의 오른쪽 자식 위치"
    ],
    "answer": 1,
    "okMsg": "A의 첫째 자식 B(left) -> B의 형제 C(right) -> C의 형제 D(right) 경로에 위치합니다!",
    "explanationHtml": "형제들은 오른쪽 포인터로 일렬 연결되므로 B.right = C, C.right = D가 됩니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "카탈란 수 $C_n$이 세는 대상과 수학적으로 <strong>일대일 대응(개수가 항상 동일)</strong>이 <strong>아닌</strong> 것은?",
    "choices": [
      "노드 n개로 만들 수 있는 서로 다른 이진 트리의 개수",
      "올바르게 짝지어진 괄호 쌍 n개의 배열 개수",
      "스택 하나를 거쳐 1..n을 입력해 얻을 수 있는 출력 순열의 개수",
      "정점 n개로 만들 수 있는 서로 다른 단순 연결 그래프의 개수"
    ],
    "answer": 3,
    "okMsg": "이진 트리, 올바른 괄호 쌍, 스택 출력 순열은 모두 카탈란 수 C_n이지만, 단순 연결 그래프의 개수는 전혀 다른 수열입니다!",
    "explanationHtml": "n = 3일 때 C_3 = 5이지만, 정점 3개짜리 라벨 연결 그래프는 4개, 비라벨 연결 그래프는 2개뿐입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "카탈란 수 점화식 $C_n = \\sum_{i=0}^{n-1} C_i C_{n-1-i}$과 $C_0=1, C_1=1, C_2=2, C_3=5, C_4=14$를 이용해 계산한 <strong>노드 5개짜리 이진 트리의 총 개수($C_5$)</strong>는?",
    "choices": [
      "28가지",
      "36가지",
      "42가지",
      "56가지"
    ],
    "answer": 2,
    "okMsg": "C0*C4 + C1*C3 + C2*C2 + C3*C1 + C4*C0 = 14 + 5 + 4 + 5 + 14 = 42가지입니다!",
    "explanationHtml": "닫힌 공식으로도 (1/6) * C(10, 5) = 252 / 6 = 42로 정확히 일치합니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이진 탐색 트리(BST)를 순회했을 때 모든 키 값을 항상 <strong>오름차순</strong>으로 얻을 수 있는 순회 방법은?",
    "choices": [
      "전위 순회 (Preorder)",
      "중위 순회 (Inorder)",
      "후위 순회 (Postorder)",
      "레벨 순회 (Level-order)"
    ],
    "answer": 1,
    "okMsg": "왼쪽 서브트리(작은 값) -> 루트 -> 오른쪽 서브트리(큰 값) 순인 중위 순회는 항상 오름차순을 출력합니다!",
    "explanationHtml": "이 성질 덕분에 BST의 중위 순회는 정렬 검증 수단으로도 자주 쓰입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "일반 이진 탐색 트리(BST)에 노드 $n$개가 저장되어 있을 때, <strong>최악의 경우(편향 트리)</strong> 탐색 시간 복잡도는?",
    "choices": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "answer": 2,
    "okMsg": "한쪽으로 완전히 기운 편향 BST는 높이가 n - 1이 되어 연결 리스트와 똑같은 O(n)이 걸립니다!",
    "explanationHtml": "이미 오름차순이나 내림차순으로 정렬된 데이터를 순서대로 삽입할 때 대표적으로 발생합니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이진 탐색 트리에서 <strong>새로운 키를 삽입</strong>할 때 새 노드가 항상 위치하게 되는 곳은?",
    "choices": [
      "항상 트리의 맨 위 루트 노드 자리",
      "탐색이 실패한 NULL 단말 자리",
      "루트 노드의 바로 왼쪽 자식 자리",
      "트리에서 노드가 가장 적은 레벨 자리"
    ],
    "answer": 1,
    "okMsg": "새 키로 탐색을 내려가다 실패하여 NULL 링크를 만난 바로 그 자리에 단말 노드로 매달립니다!",
    "explanationHtml": "기존 노드들의 구조를 재배치하지 않고 단말에 붙이기 때문에 입력 순서에 따라 트리 모양이 크게 달라집니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이진 탐색 트리에서 <strong>자식이 2개인 노드</strong>를 삭제할 때, 빈자리를 채울 대체자 후보로 옳은 것은?",
    "choices": [
      "왼쪽 서브트리의 최솟값 또는 오른쪽 서브트리의 최댓값 노드",
      "왼쪽 서브트리 최댓값 또는 오른쪽 서브트리 최솟값",
      "삭제할 노드의 직계 부모 노드 또는 바로 위 조부모 노드",
      "트리 전체에서 가장 깊은 레벨에 위치한 아무 단말 노드"
    ],
    "answer": 1,
    "okMsg": "왼쪽 서브트리의 최댓값이나 오른쪽 서브트리의 최솟값을 올려야 BST의 대소 관계가 유지됩니다!",
    "explanationHtml": "두 후보 모두 자식이 최대 1개뿐이므로 대체 후 원래 자리에서 손쉽게 제거할 수 있습니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "비어 있는 이진 탐색 트리에 키 <code>10, 20, 30, 40, 50</code>을 이 순서대로 삽입했을 때 만들어지는 트리의 형태는?",
    "choices": [
      "높이가 2로 균형 잡힌 완전 이진 트리",
      "오른쪽으로만 늘어진 편향 이진 트리",
      "왼쪽으로만 길게 늘어진 편향 이진 트리",
      "좌우 서브트리가 대칭인 포화 이진 트리"
    ],
    "answer": 1,
    "okMsg": "오름차순 데이터를 그대로 삽입하면 매번 오른쪽 자식으로만 매달려 오른쪽 편향 트리가 됩니다!",
    "explanationHtml": "반대로 내림차순(50, 40, 30, 20, 10)으로 삽입하면 왼쪽 편향 트리가 됩니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "빈 BST에 <code>50, 30, 70, 20, 40, 60, 80, 55</code>를 순서대로 삽입한 뒤 루트 <strong>50</strong>을 <strong>중위 후속자</strong>로 대체 삭제했다. 삭제 직후 새 루트의 값과 <code>60</code>의 왼쪽 자식은?",
    "choices": [
      "새 루트: 40 / 60의 왼쪽 자식: 55",
      "새 루트: 55 / 60의 왼쪽 자식: NULL",
      "새 루트: 60 / 60의 왼쪽 자식: 55",
      "새 루트: 55 / 60의 왼쪽 자식: 40"
    ],
    "answer": 1,
    "okMsg": "50의 오른쪽 서브트리 최솟값인 55가 루트로 올라가고, 60의 왼쪽 자식이었던 원래 55 자리는 NULL이 됩니다!",
    "explanationHtml": "50 -> 오른쪽(70) -> 왼쪽(60) -> 왼쪽(55)이 중위 후속자입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "이진 탐색 트리에서 <strong>오른쪽 서브트리의 최솟값(중위 후속자)</strong>이 결코 가질 수 없는 링크는?",
    "choices": [
      "왼쪽 자식 링크 (항상 NULL)",
      "오른쪽 자식 링크 (항상 NULL)",
      "부모로부터 내려오는 링크",
      "단말 노드가 아닌 내부 노드 위치"
    ],
    "answer": 0,
    "okMsg": "만약 왼쪽 자식이 있었다면 그 왼쪽 자식이 더 작은 값이므로 최솟값이 될 수 없습니다!",
    "explanationHtml": "오른쪽 자식은 있을 수 있지만 왼쪽 자식은 반드시 NULL이므로 자식이 최대 1개뿐입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "어떤 이진 트리가 올바른 <strong>이진 탐색 트리(BST)</strong>인지 검사할 때, 단순히 모든 노드에서 <code>left.key &lt; node.key &lt; right.key</code>만 확인하는 코드가 <strong>실패하는 이유</strong>는?",
    "choices": [
      "단말 노드는 양쪽 자식이 모두 비어 있어서 비교 조건식을 계산할 수 없기 때문",
      "서브트리의 깊은 자손이 조상 노드 범위를 어기는 반례를 놓치기 때문",
      "루트 노드의 키 값이 항상 0보다 커야 한다는 양수 조건을 빠뜨렸기 때문",
      "모든 노드를 방문해 비교하는 시간 복잡도가 O(n^2)으로 너무 느려지기 때문"
    ],
    "answer": 1,
    "okMsg": "예를 들어 루트가 10, 왼쪽 자식이 5, 그 오른쪽 자식이 12이면 직계 부모-자식은 맞지만 12 > 10이라 BST가 아닙니다!",
    "explanationHtml": "올바른 BST 검증은 각 노드에 허용 범위 (min, max)를 내려보내거나 중위 순회가 엄격한 오름차순인지 확인해야 합니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "어떤 이진 탐색 트리(BST)의 <strong>전위 순회</strong> 결과가 <code>50, 30, 20, 40, 70, 60, 80</code>일 때, 이 트리의 <strong>후위 순회</strong> 결과는?",
    "choices": [
      "20, 40, 30, 60, 80, 70, 50",
      "20, 30, 40, 50, 60, 70, 80",
      "20, 40, 30, 80, 60, 70, 50",
      "40, 20, 30, 60, 80, 70, 50"
    ],
    "answer": 0,
    "okMsg": "BST는 전위 순회만 주어져도 중위 순회(정렬 결과)를 자동으로 알 수 있어 유일하게 복원되며, 후위는 20, 40, 30, 60, 80, 70, 50입니다!",
    "explanationHtml": "50보다 작은 [30, 20, 40]이 왼쪽 서브트리, 큰 [70, 60, 80]이 오른쪽 서브트리로 유일하게 분할됩니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "일반 BST에서 <strong>최솟값</strong>과 <strong>최댓값</strong>을 찾는 연산의 평균 및 최악 시간 복잡도로 옳은 것은?",
    "choices": [
      "평균 O(1), 최악 O(log n)",
      "평균 O(log n), 최악 O(n)",
      "평균 O(log n), 최악 O(log n)",
      "평균 O(n), 최악 O(n)"
    ],
    "answer": 1,
    "okMsg": "최솟값은 왼쪽 끝까지, 최댓값은 오른쪽 끝까지 내려가므로 높이에 비례해 평균 O(log n), 최악 편향 시 O(n)입니다!",
    "explanationHtml": "힙은 최댓값(또는 최솟값) 조회가 O(1)이지만, BST는 O(h)인 대신 임의 키 탐색과 범위 검색에 강합니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "AVL 트리에서 임의의 노드 $v$의 <strong>균형 인수(Balance Factor, BF)</strong> 정의와 정상 상태의 허용 범위는?",
    "choices": [
      "왼쪽 서브트리 높이 - 오른쪽 서브트리 높이, 허용 범위 {-1, 0, +1}",
      "왼쪽 서브트리 노드 수 - 오른쪽 서브트리 노드 수, 허용 범위 {-1, 0, +1}",
      "왼쪽 서브트리 높이 + 오른쪽 서브트리 높이, 허용 범위 {0, 1, 2}",
      "루트에서 v까지의 깊이 - 리프까지의 높이, 허용 범위 {-2, 0, +2}"
    ],
    "answer": 0,
    "okMsg": "AVL 트리의 균형 인수는 왼쪽 서브트리 높이에서 오른쪽 서브트리 높이를 뺀 값이며, 항상 -1, 0, +1 중 하나여야 합니다!",
    "explanationHtml": "노드 개수가 아니라 서브트리의 높이 차이라는 점에 주의하세요."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "빈 AVL 트리에 키 <code>10, 20, 30</code>을 순서대로 삽입했을 때 발생하는 불균형 유형과 이를 해결하는 회전은?",
    "choices": [
      "LL 불균형 -> 단순 우회전",
      "RR 불균형 -> 단순 좌회전",
      "LR 불균형 -> 좌회전 후 우회전",
      "RL 불균형 -> 우회전 후 좌회전"
    ],
    "answer": 1,
    "okMsg": "10 -> 오른쪽 20 -> 오른쪽 30으로 기울어 RR 불균형이 발생하며, 단순 좌회전 1회로 20이 루트가 됩니다!",
    "explanationHtml": "오름차순 3개 삽입은 RR, 내림차순 3개 삽입(30, 20, 10)은 LL 불균형입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "AVL 트리에서 <strong>LR 불균형</strong>이 발생했을 때 수행해야 하는 올바른 회전 순서는?",
    "choices": [
      "불균형 노드를 우회전한 뒤 오른쪽 자식을 좌회전한다",
      "불균형 노드의 왼쪽 자식을 좌회전한 뒤 불균형 노드를 우회전한다",
      "불균형 노드의 오른쪽 자식을 우회전한 뒤 불균형 노드를 좌회전한다",
      "불균형 노드를 단순 우회전 1회만 수행한다"
    ],
    "answer": 1,
    "okMsg": "LR은 먼저 왼쪽 자식을 좌회전해 LL 모양으로 편 뒤, 불균형 노드를 우회전하는 이중 회전입니다!",
    "explanationHtml": "RL은 반대로 오른쪽 자식을 우회전해 RR 모양으로 편 뒤, 불균형 노드를 좌회전합니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "AVL 트리에서 노드 $n$개에 대한 <strong>최악의 경우</strong> 탐색·삽입·삭제 시간 복잡도는?",
    "choices": [
      "탐색 O(log n), 삽입 O(n), 삭제 O(n)",
      "탐색 O(1), 삽입 O(log n), 삭제 O(log n)",
      "탐색 O(log n), 삽입 O(log n), 삭제 O(log n)",
      "탐색 O(log n), 삽입 O(log n), 삭제 O(n)"
    ],
    "answer": 2,
    "okMsg": "AVL 트리는 높이가 항상 1.44 log2(n+2) 미만으로 유지되므로 세 연산 모두 최악 O(log n)을 보장합니다!",
    "explanationHtml": "회전 자체는 포인터 몇 개만 교체하는 O(1) 연산이기 때문입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "AVL 트리에서 <strong>회전(Rotation)</strong> 연산을 수행한 직후에도 절대 변하지 않고 그대로 유지되는 성질은?",
    "choices": [
      "트리의 루트 노드 키 값",
      "트리의 중위 순회 결과(BST 대소 순서)",
      "모든 단말 노드의 깊이",
      "트리의 전체 높이"
    ],
    "answer": 1,
    "okMsg": "회전은 루트와 높이를 바꾸면서 균형을 잡지만, BST의 핵심인 중위 순회(오름차순)는 100% 보존합니다!",
    "explanationHtml": "중위 순회가 깨진다면 더 이상 이진 탐색 트리가 아니게 됩니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "빈 AVL 트리에 키 <code>30, 10, 20</code>을 이 순서대로 삽입하여 균형을 복구한 직후, 트리의 <strong>루트</strong>와 <strong>왼쪽/오른쪽 자식</strong>은?",
    "choices": [
      "루트 30, 왼쪽 10, 오른쪽 20",
      "루트 10, 왼쪽 NULL, 오른쪽 20",
      "루트 20, 왼쪽 10, 오른쪽 30",
      "루트 20, 왼쪽 30, 오른쪽 10"
    ],
    "answer": 2,
    "okMsg": "30 -> 왼쪽 10 -> 오른쪽 20은 LR 불균형이므로 이중 회전 후 가운데 값 20이 루트, 10과 30이 양쪽 자식이 됩니다!",
    "explanationHtml": "10을 좌회전하면 30-20-10(LL)이 되고, 30을 우회전하면 20이 루트로 올라옵니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "AVL 트리에서 <strong>삽입 후 재균형</strong>과 <strong>삭제 후 재균형</strong>의 회전 횟수 차이에 대한 설명으로 옳은 것은?",
    "choices": [
      "삽입은 최대 O(log n)회 회전이 필요하고, 삭제는 항상 최대 1회 회전으로 끝난다",
      "삽입은 최대 1회(단순/이중) 회전으로 끝나지만, 삭제는 루트까지 최대 O(log n)회 회전할 수 있다",
      "삽입과 삭제 모두 회전이 필요하면 반드시 트리의 모든 노드(O(n))를 회전한다",
      "삽입 시에는 회전이 필요 없고 삭제 시에만 회전이 발생한다"
    ],
    "answer": 1,
    "okMsg": "삽입은 1회 회전으로 서브트리 높이가 원래대로 돌아가 끝나지만, 삭제는 높이가 줄어 위쪽 조상까지 연쇄 회전이 일어날 수 있습니다!",
    "explanationHtml": "이 때문에 삭제가 극도로 잦은 환경에서는 회전 횟수가 더 적은 레드-블랙 트리가 선호되기도 합니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "노드 <code>y</code>를 기준으로 <strong>단순 우회전(Right Rotation)</strong>을 수행해 왼쪽 자식 <code>x</code>를 위로 올릴 때, 원래 <code>x</code>가 가지고 있던 <strong>오른쪽 서브트리 <code>T2</code></strong>는 어디로 이동하는가?",
    "choices": [
      "x의 왼쪽 자식으로 이동한다",
      "y의 왼쪽 자식으로 이동한다",
      "y의 오른쪽 자식으로 이동한다",
      "삭제되어 가비지 컬렉션된다"
    ],
    "answer": 1,
    "okMsg": "T2의 모든 키는 x보다 크고 y보다 작으므로, 회전 후 y의 왼쪽 자식으로 붙어야 BST 순서가 유지됩니다!",
    "explanationHtml": "x < T2 < y 관계가 회전 전후 모두 그대로 보존됩니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "높이가 $h = 3$(루트 높이 0 기준, 총 4레벨)인 AVL 트리가 가질 수 있는 <strong>최소 노드 수 $N(3)$</strong>은? (단, $N(0) = 1,\\; N(1) = 2$)",
    "choices": [
      "4개",
      "5개",
      "7개",
      "8개"
    ],
    "answer": 2,
    "okMsg": "N(h) = N(h-1) + N(h-2) + 1이므로 N(2) = 2 + 1 + 1 = 4, N(3) = 4 + 2 + 1 = 7개입니다!",
    "explanationHtml": "N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12로 피보나치 수 F(h+3) - 1과 정확히 일치합니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "어떤 AVL 트리의 노드 <code>P</code>에서 균형 인수가 <code>+2</code>이고, 그 왼쪽 자식 <code>L</code>의 균형 인수가 <code>0</code>인 상태가 <strong>삭제 연산 직후</strong> 발생했다. 이때 적용해야 하는 회전은?",
    "choices": [
      "LL과 동일하게 단순 우회전 1회",
      "LR과 동일하게 좌회전 후 우회전",
      "RR과 동일하게 단순 좌회전 1회",
      "BF가 0이므로 회전할 수 없어 재구축해야 한다"
    ],
    "answer": 0,
    "okMsg": "삭제 직후 L의 BF가 0인 경우(BF >= 0)에는 단순 우회전 1회만으로 균형이 깔끔하게 복구됩니다!",
    "explanationHtml": "단순 우회전 후 새 루트 L의 BF는 -1, 내려간 P의 BF는 +1이 되어 전체 서브트리 높이도 변하지 않고 종료됩니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "스플레이 트리(Splay Tree)의 가장 핵심적인 동작 원리로 옳은 것은?",
    "choices": [
      "모든 노드에 균형 인수를 저장해 매번 높이 차이를 1 이하로 강제한다",
      "방금 탐색하거나 삽입한 노드를 회전시켜 매번 트리의 루트로 끌어올린다",
      "자주 접근하지 않는 노드만 골라 주기적으로 루트 위치에 고정한다",
      "모든 노드를 빨강과 검정으로 칠해 흑색 높이를 동일하게 맞춘다"
    ],
    "answer": 1,
    "okMsg": "스플레이 트리는 별도 균형 정보 없이 방금 접근한 노드를 루트로 올리는 Splay 연산으로 시간 지역성을 극대화합니다!",
    "explanationHtml": "자주 찾는 키가 자연스럽게 루트 근처에 머물러 캐시처럼 빠르게 재접근할 수 있습니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "레드-블랙 트리(Red-Black Tree)의 5가지 불변 규칙 중 <strong>틀린</strong> 것은?",
    "choices": [
      "트리의 맨 위 루트 노드는 항상 검정(Black) 색상으로 유지되어야 한다",
      "트리의 모든 말단 NIL 리프 노드는 항상 검정(Black) 색상으로 간주한다",
      "빨강(Red) 노드의 자식 노드는 반드시 검정(Black) 색상이어야 한다",
      "임의의 노드에서 NIL까지 모든 경로의 빨강 노드 개수가 같아야 한다"
    ],
    "answer": 3,
    "okMsg": "모든 경로에서 개수가 같아야 하는 것은 빨강 노드가 아니라 검정 노드(흑색 높이)입니다!",
    "explanationHtml": "검정 노드 수가 같고 Red-Red가 금지되므로 최장 경로가 최단 경로의 최대 2배로 제한됩니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "스플레이 트리의 <strong>단일 연산 최악 시간 복잡도</strong>와 <strong>분할 상환(Amortized) 시간 복잡도</strong>를 순서대로 바르게 짝지은 것은?",
    "choices": [
      "단일 최악 O(log n), 분할 상환 O(1)",
      "단일 최악 O(n), 분할 상환 O(log n)",
      "단일 최악 O(log n), 분할 상환 O(log n)",
      "단일 최악 O(n), 분할 상환 O(n)"
    ],
    "answer": 1,
    "okMsg": "스플레이 트리는 일시적으로 편향되어 단일 연산이 O(n)일 수 있지만, 연속 연산의 분할 상환 복잡도는 O(log n)입니다!",
    "explanationHtml": "Zig-Zig 회전이 깊은 경로를 절반 가까이 납작하게 압축해 주기 때문입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "AVL 트리와 레드-블랙 트리를 비교했을 때, <strong>삽입·삭제가 매우 빈번한 범용 표준 라이브러리</strong>(C++ <code>std::map</code>, Java <code>TreeMap</code> 등)가 레드-블랙 트리를 더 선호하는 주된 이유는?",
    "choices": [
      "레드-블랙 트리가 AVL 트리보다 모든 탐색 연산의 평균 속도가 항상 2배 이상 빠르기 때문",
      "삽입·삭제 시 색상 변경 위주로 처리해 회전이 O(1)회로 적기 때문",
      "레드-블랙 트리는 키의 대소 순서를 정렬하지 않고도 무작위로 저장할 수 있기 때문",
      "AVL 트리는 삽입만 지원하고 동적 삭제 연산 시 균형 복구를 지원하지 않기 때문"
    ],
    "answer": 1,
    "okMsg": "레드-블랙 트리는 삽입 시 최대 2회, 삭제 시 최대 3회의 회전만으로 복구되어 쓰기 비용이 적습니다!",
    "explanationHtml": "반면 읽기(탐색) 위주 워크로드에서는 높이가 더 낮은 AVL 트리가 미세하게 유리합니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "노드 $n$개가 저장된 레드-블랙 트리의 최대 높이 상한으로 옳은 것은?",
    "choices": [
      "h <= log2(n)",
      "h <= 1.44 log2(n + 2)",
      "h <= 2 log2(n + 1)",
      "h <= n / 2"
    ],
    "answer": 2,
    "okMsg": "최장 경로가 최단 경로의 2배 이하이므로 레드-블랙 트리의 높이는 항상 2 log2(n + 1) 이하입니다!",
    "explanationHtml": "1.44 log2(n + 2)는 AVL 트리의 더 엄격한 높이 상한입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "스플레이 트리에서 대상 노드 <code>x</code>, 부모 <code>p</code>, 조부모 <code>g</code>가 <strong>왼쪽-왼쪽 일직선</strong>으로 놓여 있을 때 수행하는 <strong>Zig-Zig</strong> 회전의 올바른 순서는?",
    "choices": [
      "p를 먼저 우회전한 뒤 g를 우회전한다",
      "g를 먼저 우회전한 뒤 p를 우회전한다",
      "x를 좌회전한 뒤 g를 우회전한다",
      "g를 좌회전한 뒤 p를 좌회전한다"
    ],
    "answer": 1,
    "okMsg": "Zig-Zig은 반드시 조부모 g를 먼저 회전시킨 뒤 부모 p를 회전시켜야 깊은 경로의 높이가 절반으로 줄어듭니다!",
    "explanationHtml": "반대로 x를 먼저 올리는 단순 연속 회전은 최악의 분할 상환 O(log n)을 깨뜨립니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "레드-블랙 트리에서 어떤 경로의 <strong>흑색 높이(루트 제외, NIL 포함 검정 노드 수)</strong>가 4일 때, 이 트리가 가질 수 있는 최장 경로의 최대 간선(또는 노드) 길이는 최단 경로 길이의 최대 몇 배인가?",
    "choices": [
      "1.44배",
      "2배",
      "3배",
      "4배"
    ],
    "answer": 1,
    "okMsg": "최단 경로는 검정만 연속(bh), 최장 경로는 검정과 빨강이 교대(2*bh)이므로 최대 2배를 넘지 못합니다!",
    "explanationHtml": "빨강 노드가 두 번 연속 나타날 수 없다는 규칙 4 때문입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "레드-블랙 트리에 새 노드를 삽입할 때, 처음에 새 노드의 색상을 <strong>빨강(Red)</strong>으로 칠하고 시작하는 이유는?",
    "choices": [
      "루트 노드는 항상 빨강이어야 하기 때문",
      "모든 경로의 흑색 높이(규칙 5)를 깨뜨리지 않기 위해",
      "빨강 노드는 자식을 3개까지 가질 수 있기 때문",
      "메모리에서 빨강 비트가 0으로 초기화되기 때문"
    ],
    "answer": 1,
    "okMsg": "새 노드를 검정으로 넣으면 즉시 흑색 높이가 깨지므로, 일단 빨강으로 넣고 부모도 빨강(Red-Red)일 때만 수습합니다!",
    "explanationHtml": "Red-Red 충돌은 삼촌 노드의 색상에 따라 색상 반전(Recoloring) 또는 회전(Restructuring)으로 해결합니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "다음 중 <strong>스플레이 트리(Splay Tree)</strong>가 AVL 트리나 레드-블랙 트리보다 실질적인 성능 우위를 보이는 워크로드 패턴은?",
    "choices": [
      "전체 키를 균등한 확률로 무작위 조회하는 읽기 전용 워크로드 환경",
      "소수 핫 키 5%에 전체 조회의 90%가 몰리는 편중 워크로드",
      "단일 요청마다 엄격한 실시간 응답 상한(Hard Real-Time)이 필수인 항공 제어 시스템",
      "디스크 블록 단위로 수십억 건의 연속 범위 스캔을 수행하는 관계형 데이터베이스"
    ],
    "answer": 1,
    "okMsg": "스플레이 트리는 80/20 법칙 같은 극심한 시간 지역성 편중에서 핫 키들이 루트 바로 근처에 모여 압도적으로 빠릅니다!",
    "explanationHtml": "반면 단일 최악 O(n) 가능성이 있어 Hard Real-Time에는 부적합하며, 디스크 DB에는 B/B+트리가 적합합니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "레드-블랙 트리 삽입 과정에서 <strong>새 빨강 노드 <code>x</code>의 부모 <code>p</code>도 빨강</strong>인 Red-Red 충돌이 발생했다. 이때 <code>p</code>의 형제인 <strong>삼촌 노드 <code>u</code> 역시 빨강</strong>이라면 수행하는 해결 방법은?",
    "choices": [
      "회전 없이 부모·삼촌을 검정, 조부모를 빨강으로 색상 반전한다",
      "조부모 g를 기준으로 즉시 이중 회전(LR 또는 RL)을 수행한 뒤 색상을 모두 초기화한다",
      "새로 삽입한 노드 x를 즉시 삭제하고 반대쪽 리프 자리에 검정 노드로 다시 삽입한다",
      "루트 노드를 빨강으로 바꾼 뒤 트리 전체의 흑색 높이를 처음부터 다시 재구축한다"
    ],
    "answer": 0,
    "okMsg": "삼촌이 빨강이면 회전 없이 부모·삼촌을 검정, 조부모를 빨강으로 바꾸는 Recoloring만으로 해결합니다!",
    "explanationHtml": "삼촌이 검정(또는 NIL)일 때만 비로소 AVL과 유사한 LL/RR/LR/RL 회전을 수행합니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "대용량 디스크 기반 데이터베이스 색인에서 AVL 트리나 레드-블랙 트리 대신 <strong>B-트리</strong>를 사용하는 가장 큰 이유는?",
    "choices": [
      "한 노드에 많은 키를 담아 높이를 낮춰 디스크 I/O를 줄이기 위해",
      "키를 정렬하지 않고 무작위 순서로 저장해 삽입과 분할 비용을 완전히 없애기 위해",
      "모든 노드가 자식을 최대 2개만 가지도록 제한해 주 메모리 사용량을 절약하기 위해",
      "해시 함수를 내부 노드에 결합해 충돌 없이 O(1) 시간에 디스크를 직접 접근하기 위해"
    ],
    "answer": 0,
    "okMsg": "디스크 블록 1개에 수백 개의 키를 채워 차수 m을 키우면 10억 건도 3~4번의 디스크 I/O로 탐색할 수 있습니다!",
    "explanationHtml": "디스크 접근은 RAM보다 십만 배 이상 느리므로 트리 높이(log_m n)를 낮추는 것이 핵심입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "차수 $m = 5$인 B-트리에서 루트 노드를 제외한 일반 내부 노드가 가질 수 있는 <strong>최소 키 개수</strong>와 <strong>최대 키 개수</strong>는?",
    "choices": [
      "최소 1개, 최대 4개",
      "최소 2개, 최대 4개",
      "최소 2개, 최대 5개",
      "최소 3개, 최대 5개"
    ],
    "answer": 1,
    "okMsg": "차수 m = 5이면 최소 자식 ceil(5/2) = 3개 -> 최소 키 2개, 최대 자식 5개 -> 최대 키 4개입니다!",
    "explanationHtml": "일반 공식: 최소 키 = ceil(m / 2) - 1, 최대 키 = m - 1."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "B-트리의 5대 불변 조건 중 <strong>모든 리프(단말) 노드</strong>에 대해 반드시 성립해야 하는 성질은?",
    "choices": [
      "모든 리프 노드는 정확히 같은 개수의 키를 가져야 한다",
      "모든 리프 노드는 반드시 동일한 레벨(깊이)에 위치해야 한다",
      "모든 리프 노드는 키를 최대 1개만 가져야 한다",
      "모든 리프 노드는 루트와 직접 포인터로 연결되어야 한다"
    ],
    "answer": 1,
    "okMsg": "B-트리는 루트가 분할될 때만 위쪽으로 높이가 커지므로 모든 리프 노드가 항상 완벽히 같은 레벨에 놓입니다!",
    "explanationHtml": "이 성질 덕분에 B-트리는 어떤 순서로 키가 삽입되어도 편향되지 않습니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "B-트리에 새 키를 삽입하다가 리프 노드의 키 개수가 $m$개가 되어 <strong>오버플로(Overflow)</strong>가 발생했을 때 수행하는 연산은?",
    "choices": [
      "노드에서 가장 작은 키를 삭제하고 전체 트리의 균형을 처음부터 재구축한다",
      "중앙값 키를 부모로 올리고 나머지 키를 좌·우로 분할(Split)한다",
      "노드에서 가장 큰 키를 인접한 오른쪽 형제 노드로 무조건 복사해 넘겨준다",
      "오버플로가 발생한 리프 노드 아래에 새로운 자식 리프 노드를 하나 더 매단다"
    ],
    "answer": 1,
    "okMsg": "오버플로 시 중앙값 키를 부모로 승진시키고 노드를 좌우로 분할(Split)합니다!",
    "explanationHtml": "아래에 새 리프를 달면 모든 리프가 같은 레벨이라는 조건이 즉시 깨집니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "B-트리에서 키를 삭제해 <strong>언더플로(Underflow)</strong>가 발생했을 때, 인접한 형제 노드로부터 키를 빌려올 여유가 있는 경우 수행하는 복구 방식은?",
    "choices": [
      "부모 키를 내려받고 형제 키를 올리는 재분배(Redistribution)",
      "인접한 형제 노드와 부모 구분자 키를 현재 노드 하나로 합치는 합병(Merge)",
      "루트 노드를 강제로 삭제하고 트리 전체의 높이를 1 줄이는 축소(Shrink)",
      "해당 노드를 빈 상태로 남겨 두고 삭제 표식만 기록하는 지연 삭제(Lazy Delete)"
    ],
    "answer": 0,
    "okMsg": "형제에게 여유 키가 있으면 부모 키를 매개로 키를 회전시켜 균형을 맞추는 재분배(Redistribution)를 우선 수행합니다!",
    "explanationHtml": "양쪽 형제 모두 최소 키만 가지고 있어 빌려줄 수 없을 때 비로소 합병(Merge)을 수행합니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "차수 $m = 4$인 B-트리의 한 내부 노드에 <strong>3개의 키</strong>가 저장되어 있다면, 이 내부 노드가 가지는 <strong>자식 포인터의 개수</strong>는?",
    "choices": [
      "2개",
      "3개",
      "4개",
      "5개"
    ],
    "answer": 2,
    "okMsg": "내부 노드의 키 개수가 k - 1개이면 자식 포인터는 항상 k개이므로, 키 3개일 때 자식은 4개입니다!",
    "explanationHtml": "키 K1, K2, K3가 구간을 4개(< K1, K1~K2, K2~K3, > K3)로 나누기 때문입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "비어 있는 차수 $m = 3$ B-트리(최대 키 2개)에 <code>10, 20, 30, 40, 50</code>을 순서대로 삽입한 직후, <strong>루트 노드</strong>에 들어 있는 키들은?",
    "choices": [
      "[20]",
      "[30]",
      "[20, 40]",
      "[10, 30]"
    ],
    "answer": 2,
    "okMsg": "30 삽입 시 20 승진 -> 루트 [20], 리프 [10], [30] -> 40, 50 삽입 시 [30,40,50] 분할해 40 승진 -> 루트 [20, 40]이 됩니다!",
    "explanationHtml": "이 시점의 리프 노드들은 [10], [30], [50] 세 개이며 루트 [20, 40]은 아직 오버플로가 나지 않았습니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "B-트리의 <strong>전체 높이 $h$가 1 증가</strong>하는 유일한 시점은?",
    "choices": [
      "트리의 임의의 리프 노드가 오버플로로 처음 분할되어 키가 올라갈 때",
      "루트 노드가 분할되어 중앙값이 새 루트가 될 때",
      "두 개의 내부 노드가 언더플로 때문에 형제와 하나로 합병될 때",
      "현재 트리의 최댓값보다 큰 새로운 키가 가장 오른쪽에 삽입될 때"
    ],
    "answer": 1,
    "okMsg": "B-트리는 오직 루트 노드가 분할되어 새 루트가 꼭대기에 생길 때만 높이가 1 증가합니다!",
    "explanationHtml": "덕분에 기존 모든 리프 노드의 깊이가 일제히 +1씩 똑같이 늘어납니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "차수 $m = 5$인 B-트리에서 삭제 도중 <strong>언더플로가 난 리프 노드(키 1개)</strong>와 <strong>최소 키(2개)만 가진 형제 노드</strong>를 <strong>합병(Merge)</strong>할 때, 부모 노드에서 구분자 키 1개까지 함께 내려와 만들어지는 합병 노드의 키 개수는?",
    "choices": [
      "2개",
      "3개",
      "4개",
      "5개"
    ],
    "answer": 2,
    "okMsg": "언더플로 노드(1개) + 부모 구분자 키(1개) + 형제 노드(2개) = 총 4개로, 차수 5의 최대 키(4개)에 딱 맞습니다!",
    "explanationHtml": "일반적으로 (ceil(m/2) - 2) + 1 + (ceil(m/2) - 1) <= m - 1이 항상 성립해 합병 직후 오버플로가 나지 않습니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "차수 $m = 100$인 B-트리가 높이 3(루트 1층 + 내부 2층 + 리프 3층)일 때, 이 트리에 저장할 수 있는 <strong>최대 키 개수</strong>는? (루트 최대 99개, 2층 최대 100노드, 3층 최대 10,000노드)",
    "choices": [
      "999,999개",
      "1,000,000개",
      "990,000개",
      "100,000개"
    ],
    "answer": 0,
    "okMsg": "99 + (100 * 99) + (10,000 * 99) = 99 * 10,101 = 999,999개(= 100^3 - 1)입니다!",
    "explanationHtml": "차수 m, 높이 h인 B-트리의 최대 키 개수는 항상 m^h - 1입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "현대 관계형 데이터베이스(MySQL InnoDB 등)가 일반 B-트리보다 <strong>B+트리</strong>를 압도적으로 선호하는 가장 큰 이유 두 가지는?",
    "choices": [
      "내부 노드 차수가 커지고 리프 연결 리스트로 범위 검색이 빨라서",
      "키를 정렬하지 않고 무작위로 저장할 수 있으며 해시 충돌이 전혀 발생하지 않기 때문",
      "모든 탐색이 루트 노드에서 O(1)에 즉시 종료되고 리프 노드가 아예 필요 없기 때문",
      "단순 이진 트리 구조라 구현이 가장 쉬우며 디스크 블록을 전혀 사용하지 않기 때문"
    ],
    "answer": 0,
    "okMsg": "내부 노드에 데이터 포인터를 빼 차수를 키우고(높이 감소), 리프 연결 리스트로 순차 범위 검색을 고속화합니다!",
    "explanationHtml": "데이터베이스의 핵심 쿼리인 BETWEEN, ORDER BY 같은 범위 스캔에서 압도적인 성능 차이를 만듭니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "B+트리의 <strong>내부 노드(인덱스 세트)</strong>와 <strong>리프 노드(순차 세트)</strong>의 역할 분담으로 옳은 것은?",
    "choices": [
      "내부 노드에만 모든 실제 데이터가 모여 있고 리프 노드는 빈 센티넬 노드다",
      "내부 노드는 인덱스 키만, 리프 노드는 모든 실제 데이터를 갖는다",
      "내부 노드와 리프 노드가 중복 없이 전체 키를 정확히 절반씩 나누어 저장한다",
      "내부 노드들끼리만 연결 리스트로 이어지고 리프 노드들은 서로 단절되어 있다"
    ],
    "answer": 1,
    "okMsg": "B+트리에서 내부 노드는 순수 라우팅용 인덱스 세트, 리프 노드는 모든 데이터와 연결 리스트를 품은 순차 세트입니다!",
    "explanationHtml": "이 구조 덕분에 모든 검색이 반드시 리프 노드에서 끝나며 탐색 깊이가 항상 동일합니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<strong>2-3 트리</strong>와 <strong>2-3-4 트리</strong>는 각각 차수 $m$이 얼마인 B-트리와 구조적으로 동일한가?",
    "choices": [
      "2-3 트리: 차수 2, 2-3-4 트리: 차수 3",
      "2-3 트리: 차수 3, 2-3-4 트리: 차수 4",
      "2-3 트리: 차수 4, 2-3-4 트리: 차수 5",
      "둘 다 차수 2인 이진 탐색 트리다"
    ],
    "answer": 1,
    "okMsg": "2-3 트리는 최대 자식이 3개인 차수 3 B-트리, 2-3-4 트리는 최대 자식이 4개인 차수 4 B-트리입니다!",
    "explanationHtml": "노드의 이름(2-노드, 3-노드, 4-노드)은 해당 노드가 가질 수 있는 자식 수(키 수 + 1)를 뜻합니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<strong>2-3-4 트리</strong>와 수학적으로 정확히 일대일 <strong>동형(Isomorphic)</strong> 관계를 이루는 이진 균형 탐색 트리는?",
    "choices": [
      "최대 힙 (Max Heap)",
      "레드-블랙 트리 (Red-Black Tree)",
      "스레드 이진 트리 (Threaded Binary Tree)",
      "허프만 트리 (Huffman Tree)"
    ],
    "answer": 1,
    "okMsg": "2-3-4 트리의 2/3/4-노드를 검정 부모와 빨강 자식 조합으로 펼치면 정확히 레드-블랙 트리가 됩니다!",
    "explanationHtml": "이 동형성 덕분에 레드-블랙 트리의 흑색 높이 불변과 Red-Red 금지 규칙이 직관적으로 이해됩니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "B+트리에서 특정 키 <code>K</code>를 <strong>단일 동등 탐색</strong>할 때 탐색이 종료되는 위치는?",
    "choices": [
      "인덱스 세트(내부 노드)에서 K를 발견하는 즉시 종료된다",
      "항상 맨 아래쪽 순차 세트(리프 노드)까지 내려가야 종료된다",
      "루트 노드에서 K가 없으면 탐색을 즉시 중단한다",
      "리프 연결 리스트의 맨 앞에서부터 끝까지 선형 탐색해 종료된다"
    ],
    "answer": 1,
    "okMsg": "B+트리는 실제 데이터(포인터)가 오직 리프 노드에만 있으므로, 내부 노드에서 같은 키를 만나도 반드시 리프까지 내려갑니다!",
    "explanationHtml": "반면 일반 B-트리는 내부 노드에도 실제 데이터 포인터가 있어 중간에서 조기 종료할 수 있습니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "B-트리와 B+트리에서 <strong>리프 노드가 오버플로로 분할(Split)</strong>될 때 중앙값 키를 처리하는 방식의 차이점은?",
    "choices": [
      "B-트리는 중앙값을 부모로 복사해 리프에 남기고, B+트리는 부모로 이동시켜 리프에서 지운다",
      "B-트리는 중앙값을 이동해 지우고, B+트리는 부모로 복사하되 리프에 남긴다",
      "두 트리 모두 분할 시 중앙값 키를 리프와 부모 양쪽에서 완전히 삭제해 버린다",
      "두 트리 모두 리프 분할 시 중앙값 키를 리프와 부모 양쪽에 항상 복사해 남겨 둔다"
    ],
    "answer": 1,
    "okMsg": "B+트리는 모든 실제 키가 리프에 남아야 하므로, 리프 분할 시 중앙값을 부모로 복사만 하고 리프에도 그대로 유지합니다!",
    "explanationHtml": "단, B+트리에서도 내부 노드끼리 분할할 때는 일반 B-트리와 동일하게 중앙값을 이동(Move-up)시킵니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "2-3-4 트리를 <strong>레드-블랙 트리</strong>로 대응시켜 변환할 때, 키가 3개이고 자식이 4개인 <strong>4-노드</strong>는 어떤 색상 조합으로 표현되는가?",
    "choices": [
      "빨강 부모 1개와 검정 자식 2개",
      "검정 부모 1개와 빨강 자식 2개",
      "검정 노드 3개가 일직선으로 연결된 형태",
      "빨강 노드 3개가 일직선으로 연결된 형태"
    ],
    "answer": 1,
    "okMsg": "4-노드 [K1, K2, K3]는 가운데 K2가 검정 부모, 양쪽 K1과 K3가 빨강 자식이 되는 3노드 서브트리로 대응됩니다!",
    "explanationHtml": "2-노드는 검정 1개, 3-노드는 검정 1개 + 빨강 자식 1개로 대응됩니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "B+트리에서 <code>400 &lt;= key &lt;= 900</code>인 모든 레코드를 조회하는 <strong>범위 검색</strong>의 올바른 수행 절차와 시간 복잡도는? (결과 레코드 수 = $r$, 전체 노드 수 = $n$)",
    "choices": [
      "400 리프를 O(log_m n)에 찾고 연결 리스트로 900까지 스캔 -> O(log_m n + r)",
      "400부터 900까지 모든 정수 키마다 루트에서 매번 개별 탐색을 반복 수행 -> O(r log_m n)",
      "인덱스 세트와 순차 세트 전체를 중위 순회하며 400과 900 사이 값을 수집 -> O(n)",
      "루트에서 900이 속한 리프를 찾은 뒤 전체 리프를 처음부터 역순회하며 정렬 -> O(n log n)"
    ],
    "answer": 0,
    "okMsg": "시작점 리프 1회 탐색 O(log_m n) + 리프 순차 연결 리스트를 따라 r개 읽기 O(r)로 끝납니다!",
    "explanationHtml": "디스크 순차 읽기(Sequential Read)는 랜덤 I/O보다 훨씬 빨라 실무 체감 성능 차이는 더 큽니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "디스크 블록 크기가 4,096바이트이고, 키 크기가 8바이트, 자식 포인터가 8바이트, 실제 데이터 레코드 포인터가 16바이트라 하자. 같은 블록 크기로 <strong>B-트리</strong>와 <strong>B+트리</strong>의 내부 노드를 만들 때, B+트리의 내부 노드가 한 블록에 더 많은 자식 포인터(더 높은 차수)를 가질 수 있는 이유는?",
    "choices": [
      "내부 노드에서 16B 데이터 포인터가 빠져 항목 크기가 16B로 줄기 때문",
      "B+트리의 내부 노드는 자식 노드를 가리키는 포인터를 아예 저장하지 않기 때문",
      "B+트리의 내부 노드는 모든 키 값을 실시간 허프만 코딩으로 압축해 담기 때문",
      "B+트리의 내부 노드는 디스크 블록 2개를 합쳐 항상 8,192바이트 단위로 쓰기 때문"
    ],
    "answer": 0,
    "okMsg": "B-트리는 내부 노드 항목당 키(8)+자식(8)+데이터포인터(16)=32B가 들지만, B+트리는 16B만 들어 차수가 약 2배 커집니다!",
    "explanationHtml": "차수가 2배 커지면 트리의 높이가 더 낮아져 디스크 I/O 횟수까지 줄어듭니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "2-3 트리에 키 <code>10, 20, 30, 40</code>을 순서대로 삽입했을 때, 최종 트리의 <strong>루트 노드</strong>와 <strong>리프 노드들</strong>의 상태는?",
    "choices": [
      "루트 [20], 리프 [10], [30, 40]",
      "루트 [20, 30], 리프 [10], [40]",
      "루트 [30], 리프 [10, 20], [40]",
      "루트 [10, 20], 리프 [30, 40]"
    ],
    "answer": 0,
    "okMsg": "10, 20 삽입 -> 30 삽입 시 20 승진하여 루트 [20], 리프 [10], [30] -> 40은 오른쪽 리프에 붙어 [30, 40]이 됩니다!",
    "explanationHtml": "2-3 트리(차수 3 B-트리)는 노드당 최대 키가 2개이므로 [30, 40]은 아직 분할되지 않습니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "잘 설계된 해시 테이블(Hash Table)에서 탐색·삽입·삭제 연산의 <strong>평균 시간 복잡도</strong>와 <strong>최악 시간 복잡도</strong>는?",
    "choices": [
      "평균 O(1), 최악 O(log n)",
      "평균 O(1), 최악 O(n)",
      "평균 O(log n), 최악 O(n)",
      "평균 O(1), 최악 O(1)"
    ],
    "answer": 1,
    "okMsg": "해시 테이블은 평균 O(1) 상수 시간이지만, 모든 키가 한 버킷에 충돌하는 최악에는 O(n)까지 느려집니다!",
    "explanationHtml": "이 때문에 좋은 해시 함수 선택과 적재율 관리(리해싱)가 필수적입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "개방 주소법(Open Addressing) 중 <strong>선형 조사(Linear Probing)</strong>를 사용할 때 충돌된 데이터들이 인접 칸에 눈덩이처럼 뭉쳐 성능이 급락하는 현상은?",
    "choices": [
      "1차 군집화 (Primary Clustering)",
      "스택 오버플로 (Stack Overflow)",
      "단편화 압축 (Compaction)",
      "편향 트리 퇴화 (Skewing)"
    ],
    "answer": 0,
    "okMsg": "선형 조사는 한 칸씩 옆으로 밀어 채우므로 연속된 블록이 커질수록 더 많은 키가 빨려 들어가는 1차 군집화가 발생합니다!",
    "explanationHtml": "이차 조사는 1차 군집화를 없애고, 이중 해싱은 1차·2차 군집화를 모두 해결합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "해시 테이블의 <strong>적재율(Load Factor, $\\alpha$)</strong> 정의로 옳은 것은? (저장된 키 개수 = $n$, 전체 버킷 수 = $M$)",
    "choices": [
      "M / n",
      "n / M",
      "n * M",
      "(M - n) / M"
    ],
    "answer": 1,
    "okMsg": "적재율 alpha = n / M은 테이블 전체 칸 대비 데이터가 얼마나 차 있는지를 나타내는 핵심 지표입니다!",
    "explanationHtml": "개방 주소법은 항상 alpha <= 1이지만, 체이닝은 alpha > 1도 가능합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "다음 중 해시 테이블보다 <strong>균형 탐색 트리(AVL, 레드-블랙, B+트리)</strong>가 압도적으로 유리한 연산은?",
    "choices": [
      "특정 사용자 ID 1건의 존재 여부를 즉시 판별하는 동등 조회",
      "키 100~500 사이 레코드를 오름차순으로 꺼내는 범위 검색",
      "대용량 로그에서 중복 문자열을 제거하는 단순 집합(Set) 멤버십 검사",
      "고유 세션 토큰 1개에 대응하는 인증 값을 즉시 갱신하는 연산"
    ],
    "answer": 1,
    "okMsg": "해시 테이블은 키의 대소 순서를 무작위로 흩어 놓으므로 범위 검색과 정렬 순회에는 트리가 압도적으로 유리합니다!",
    "explanationHtml": "반대로 순서가 필요 없는 1대1 동등 조회와 멤버십 검사에는 해시 테이블이 평균 O(1)로 가장 빠릅니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "제산 해시 함수 $h(k) = k \\bmod M$을 설계할 때, 충돌을 최소화하기 위해 테이블 크기 $M$으로 가장 권장되는 수는?",
    "choices": [
      "2의 거듭제곱 형태인 짝수 (예: 1024)",
      "10의 거듭제곱 형태인 정수 (예: 1000)",
      "2의 거듭제곱에서 먼 소수 (예: 1009)",
      "저장할 모든 키의 최대공약수로 정한 수"
    ],
    "answer": 2,
    "okMsg": "2의 거듭제곱에서 먼 소수 M을 써야 키의 패턴과 관계없이 나머지 값이 버킷 전체에 균등하게 퍼집니다!",
    "explanationHtml": "M = 2^k이면 키의 하위 k비트만 해시 값에 반영되어 충돌이 잦아집니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "개방 주소법 해시 테이블에서 키를 삭제할 때 해당 칸을 즉시 <code>EMPTY</code>로 비우지 않고 <strong>묘비(Tombstone / DELETED)</strong> 표시를 남기는 이유는?",
    "choices": [
      "실수로 삭제된 데이터를 나중에 이전 상태로 복구(Undo)하기 위해",
      "충돌로 뒤에 밀려난 키의 탐색 사슬이 끊기지 않게 하기 위해",
      "제산 해시 함수가 음수 버킷 인덱스를 반환하는 오류를 막기 위해",
      "테이블의 적재율을 항상 1.0 이상으로 강제 유지해 공간을 채우기 위해"
    ],
    "answer": 1,
    "okMsg": "탐색은 EMPTY를 만나면 멈추므로, 삭제 자리에 Tombstone을 남겨야 뒤에 밀려난 키까지 끝까지 추적할 수 있습니다!",
    "explanationHtml": "탐색 시에는 Tombstone을 통과하고, 삽입 시에는 Tombstone 자리에 새 키를 덮어씁니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<strong>분리 연쇄법(Chaining)</strong>과 <strong>개방 주소법(Open Addressing)</strong>을 비교한 설명으로 <strong>틀린</strong> 것은?",
    "choices": [
      "분리 연쇄법은 적재율 alpha가 1을 초과해도 연결 리스트에 계속 삽입할 수 있다",
      "개방 주소법은 추가 포인터가 없어 CPU 캐시 지역성이 분리 연쇄법보다 훨씬 우수하다",
      "분리 연쇄법은 삭제 시 Tombstone 표시 없이 연결 리스트 노드를 바로 제거할 수 있다",
      "개방 주소법은 alpha가 1에 가까워져도 조사 횟수가 항상 1회다"
    ],
    "answer": 3,
    "okMsg": "개방 주소법은 alpha가 1에 가까워질수록 빈 칸이 거의 없어져 조사 횟수가 1/(1 - alpha)로 급격히 폭증합니다!",
    "explanationHtml": "따라서 개방 주소법은 보통 alpha가 0.7~0.75를 넘기 전에 리해싱을 수행합니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "크기 $M = 7$인 해시 테이블에 선형 조사 $h(k, i) = (k + i) \\bmod 7$을 적용해 키 <code>10, 17, 24, 11</code>을 순서대로 삽입했다. 마지막 키 <strong>11</strong>이 최종 저장되는 버킷 인덱스는?",
    "choices": [
      "3번",
      "4번",
      "5번",
      "6번"
    ],
    "answer": 3,
    "okMsg": "10->3번, 17(3충돌)->4번, 24(3,4충돌)->5번이 차례로 차므로, 11(11 mod 7 = 4)은 4, 5 충돌 후 6번에 저장됩니다!",
    "explanationHtml": "바로 이처럼 3번에서 시작된 충돌 덩어리가 4번 해시 값인 11까지 밀어내는 현상이 1차 군집화입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "이중 해싱 $(h_1(k) + i \\cdot h_2(k)) \\bmod M$에서 보조 해시 함수 $h_2(k)$가 반드시 만족해야 하는 두 가지 수학적 조건은?",
    "choices": [
      "h2(k) != 0이며 M과 서로소여야 한다",
      "h2(k)는 항상 짝수이고 h1(k)보다 큰 값을 반환해야 한다",
      "h2(k)는 항상 테이블 크기 M의 약수이고 음수여야 한다",
      "h2(k)는 모든 키에 대해 항상 h1(k)와 완전히 같아야 한다"
    ],
    "answer": 0,
    "okMsg": "h2(k) = 0이면 제자리 무한 루프에 빠지고, M과 서로소가 아니면 일부 버킷만 맴돌아 빈 칸을 못 찾게 됩니다!",
    "explanationHtml": "M을 소수로 잡고 h2(k) = R - (k mod R) (R < M인 소수)로 두면 두 조건이 항상 보장됩니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "해시 테이블의 적재율이 0.75를 넘을 때마다 테이블 크기를 2배로 늘려 전체 원소를 재삽입하는 <strong>동적 리해싱(Rehashing)</strong>을 수행할 때, $n$번 연속 삽입의 총 시간과 1회당 분할 상환 시간 복잡도는?",
    "choices": [
      "총 O(n^2), 1회당 분할 상환 O(n)",
      "총 O(n log n), 1회당 분할 상환 O(log n)",
      "총 O(n), 1회당 분할 상환 O(1)",
      "총 O(1), 1회당 분할 상환 O(1)"
    ],
    "answer": 2,
    "okMsg": "테이블 크기가 2배씩 커지므로 리해싱 복사 횟수의 등비급수 합은 2n 미만(총 O(n))이며 1회당 분할 상환 O(1)입니다!",
    "explanationHtml": "가끔 한 번 O(n) 스파이크가 튈 뿐 전체 평균 삽입 비용은 상수 시간으로 유지됩니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "정점이 $n$개인 <strong>무방향 완전 그래프($K_n$)</strong>와 <strong>방향 완전 그래프</strong>가 가질 수 있는 최대 간선 수는 각각 얼마인가?",
    "choices": [
      "무방향 n - 1, 방향 n",
      "무방향 n(n - 1) / 2, 방향 n(n - 1)",
      "무방향 n(n - 1), 방향 n^2",
      "무방향 2n, 방향 n(n + 1) / 2"
    ],
    "answer": 1,
    "okMsg": "무방향 완전 그래프는 nC2 = n(n-1)/2개, 방향 완전 그래프는 양방향을 따로 세어 n(n-1)개의 간선을 가집니다!",
    "explanationHtml": "자기 루프(Self-loop)와 다중 간선이 없는 단순 그래프 기준입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "정점 수가 $|V| = 100{,}000$이고 간선 수가 $|E| = 200{,}000$인 <strong>희소 그래프(Sparse Graph)</strong>를 메모리에 효율적으로 저장하기에 가장 적합한 표현 방식과 공간 복잡도는?",
    "choices": [
      "인접 행렬, O(|V|^2)",
      "인접 리스트, O(|V| + |E|)",
      "인접 행렬, O(|V| + |E|)",
      "완전 이진 트리 배열, O(|E|^2)"
    ],
    "answer": 1,
    "okMsg": "간선이 적은 희소 그래프는 실제 존재하는 간선만 저장하는 인접 리스트가 O(|V| + |E|) 공간으로 압도적으로 유리합니다!",
    "explanationHtml": "인접 행렬은 10만 x 10만 = 100억 칸이 필요해 메모리가 즉시 고갈됩니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "<strong>인접 행렬(Adjacency Matrix)</strong> 표현이 인접 리스트보다 시간 복잡도 면에서 명확히 우위를 가지는 연산은?",
    "choices": [
      "특정 정점 u에 직접 인접한 모든 이웃 정점 목록을 빠짐없이 나열하기",
      "두 정점 u, v 사이의 간선 존재 여부를 O(1)에 확인하기",
      "그래프 전체에 존재하는 모든 간선을 한 번씩 빠짐없이 방문하기",
      "새로운 정점과 간선을 그래프 메모리에 동적으로 계속 추가하기"
    ],
    "answer": 1,
    "okMsg": "인접 행렬은 adj[u][v] 배열 인덱스 접근 한 번으로 두 정점의 연결 여부를 O(1)에 즉시 확인합니다!",
    "explanationHtml": "반면 인접 리스트는 u의 이웃 리스트를 순회해야 하므로 O(deg(u))가 걸립니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "무방향 그래프에서 모든 정점의 차수(Degree)를 합산한 값과 전체 간선 수 $|E|$ 사이의 관계(악수 정리)로 옳은 것은?",
    "choices": [
      "모든 정점의 차수 합 = |E|",
      "모든 정점의 차수 합 = 2|E|",
      "모든 정점의 차수 합 = |V| - 1",
      "모든 정점의 차수 합 = |E|^2"
    ],
    "answer": 1,
    "okMsg": "무방향 간선 하나는 양쪽 끝 정점 2개의 차수를 각각 1씩 증가시키므로 전체 차수 합은 항상 2|E|입니다!",
    "explanationHtml": "이로부터 '차수가 홀수인 정점의 개수는 항상 짝수'라는 성질도 바로 유도됩니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "정점이 $|V|$개인 무방향 그래프가 <strong>트리(Tree)</strong>가 되기 위한 필요충분조건으로 옳은 것은?",
    "choices": [
      "모든 정점의 차수가 2 이상이고 간선 수가 |V|개다",
      "사이클이 없고 모든 정점이 하나로 연결되어 있으며 간선 수가 |V| - 1개다",
      "방향 간선만 존재하고 진입 차수가 0인 정점이 없다",
      "임의의 두 정점 사이에 항상 서로 다른 경로가 2개 이상 존재한다"
    ],
    "answer": 1,
    "okMsg": "트리는 사이클이 없는 연결 무방향 그래프이며, 간선 수는 정확히 |V| - 1개입니다!",
    "explanationHtml": "임의의 두 정점 사이에 단순 경로가 정확히 1개만 존재한다는 점도 트리의 동치 조건입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "무방향 그래프를 <strong>인접 리스트</strong>로 표현했을 때, 정점 $u$에 연결된 <strong>모든 이웃 정점을 순회</strong>하는 시간 복잡도와 <strong>전체 리스트 노드 수</strong>는?",
    "choices": [
      "이웃 순회 O(|V|), 전체 노드 수 |E|",
      "이웃 순회 O(deg(u)), 전체 노드 수 2|E|",
      "이웃 순회 O(1), 전체 노드 수 |V| + |E|",
      "이웃 순회 O(|E|), 전체 노드 수 |V|^2"
    ],
    "answer": 1,
    "okMsg": "u의 이웃 리스트 길이만큼만 보므로 O(deg(u))이며, 무방향 간선은 양쪽 리스트에 1번씩 기록되어 총 2|E|개 노드가 생깁니다!",
    "explanationHtml": "방향 그래프의 인접 리스트라면 출발 정점 쪽에만 1번 기록되므로 전체 노드 수가 |E|개입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "단순 무방향 그래프를 <strong>인접 행렬</strong>로 표현했을 때, 이 행렬이 항상 만족하는 성질로 <strong>틀린</strong> 것은?",
    "choices": [
      "주대각선 원소 adj[i][i]는 모두 0이다",
      "전치 행렬과 원래 행렬이 같은 대칭 행렬이다",
      "행렬 전체에서 값이 1인 원소의 총 개수는 2|E|개다",
      "i번 행의 합은 정점 i의 차수와 항상 다르다"
    ],
    "answer": 3,
    "okMsg": "무방향 인접 행렬에서 i번 행(또는 i번 열)의 원소 합은 정확히 정점 i의 차수 deg(i)와 같습니다!",
    "explanationHtml": "방향 그래프에서는 i번 행의 합이 진출 차수(out-degree), i번 열의 합이 진입 차수(in-degree)입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "방향 그래프의 인접 행렬에서 정점 $i$의 <strong>진입 차수(In-degree)</strong>와 <strong>진출 차수(Out-degree)</strong>를 각각 구하는 올바른 방법은?",
    "choices": [
      "진입 차수 = i번 행의 합 / 진출 차수 = i번 열의 합",
      "진입 차수 = i번 열의 합 / 진출 차수 = i번 행의 합",
      "진입 차수 = 대각선의 합 / 진출 차수 = 전체 행렬의 합",
      "인접 행렬에서는 진입·진출 차수를 구할 수 없다"
    ],
    "answer": 1,
    "okMsg": "adj[i][j] = 1은 i에서 j로 나가는 간선이므로, i번 행의 합이 진출 차수, i번 열의 합이 진입 차수입니다!",
    "explanationHtml": "방향 그래프의 인접 리스트에서는 진출 차수는 O(1)이지만, 진입 차수를 구하려면 전체 리스트 O(|V|+|E|)를 훑거나 역인접 리스트가 필요합니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "정점이 6개인 어떤 단순 무방향 그래프의 각 정점 차수열이 될 수 <strong>없는</strong> 것은?",
    "choices": [
      "(2, 2, 2, 2, 2, 2)",
      "(5, 4, 3, 2, 2, 2)",
      "(4, 3, 3, 2, 2, 1)",
      "(5, 3, 3, 2, 2, 1)"
    ],
    "answer": 2,
    "okMsg": "(4, 3, 3, 2, 2, 1)의 차수 합은 15(홀수)이므로 악수 정리(합 = 2|E|, 항상 짝수)에 위배되어 그래프가 존재할 수 없습니다!",
    "explanationHtml": "다른 세 보기의 합은 각각 12, 18, 16으로 모두 짝수이며 실제 단순 그래프로 구성 가능합니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "인접 리스트와 인접 행렬을 각각 사용해 <strong>그래프의 모든 간선을 한 번씩 방문하는 전체 탐색(DFS/BFS)</strong>을 수행할 때, 전체 시간 복잡도가 올바르게 짝지어진 것은?",
    "choices": [
      "인접 리스트 O(|V| + |E|), 인접 행렬 O(|V|^2)",
      "인접 리스트 O(|V|^2), 인접 행렬 O(|V| + |E|)",
      "인접 리스트 O(|V| log |E|), 인접 행렬 O(|V| |E|)",
      "인접 리스트 O(|E|), 인접 행렬 O(|V|)"
    ],
    "answer": 0,
    "okMsg": "인접 리스트는 정점과 간선 수만큼 O(|V|+|E|), 인접 행렬은 매 정점마다 한 행 |V|칸을 다 보므로 O(|V|^2)가 걸립니다!",
    "explanationHtml": "희소 그래프에서 DFS/BFS를 인접 행렬로 짜면 성능이 크게 떨어지는 이유입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<strong>깊이 우선 탐색(DFS)</strong>과 <strong>너비 우선 탐색(BFS)</strong>을 구현할 때 각각 핵심적으로 사용하는 보조 자료구조는?",
    "choices": [
      "DFS: 큐 / BFS: 스택",
      "DFS: 스택(또는 재귀) / BFS: 큐",
      "DFS: 최소 힙 / BFS: 해시 테이블",
      "DFS: 원형 큐 / BFS: 이진 탐색 트리"
    ],
    "answer": 1,
    "okMsg": "DFS는 최근 방문 정점으로 되돌아가는 스택(재귀), BFS는 먼저 발견한 얕은 정점부터 확장하는 큐(FIFO)를 씁니다!",
    "explanationHtml": "재귀 호출 역시 내부적으로 시스템 콜 스택을 사용하는 스택 기반 DFS입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "모든 간선의 가중치가 동일한 <strong>무가중치 그래프</strong>에서 시작 정점 $s$로부터 목표 정점 $t$까지의 <strong>최단 경로(최소 간선 수)</strong>를 항상 보장하는 탐색 알고리즘은?",
    "choices": [
      "깊이 우선 탐색 (DFS)",
      "너비 우선 탐색 (BFS)",
      "중위 순회 (Inorder Traversal)",
      "후위 순회 (Postorder Traversal)"
    ],
    "answer": 1,
    "okMsg": "BFS는 시작점에서 거리 1, 2, 3 순으로 동심원처럼 확장하므로 처음 도달한 경로가 항상 최소 간선 최단 경로입니다!",
    "explanationHtml": "단, 간선마다 가중치가 서로 다른 가중치 그래프에서는 BFS가 최단 경로를 보장하지 않으며 다익스트라 등이 필요합니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "인접 리스트로 표현된 그래프 $G = (V, E)$에서 <strong>DFS</strong>와 <strong>BFS</strong>의 전체 시간 복잡도는?",
    "choices": [
      "둘 다 O(|V|)",
      "둘 다 O(|V| + |E|)",
      "둘 다 O(|V|^2)",
      "DFS는 O(|V| log |E|), BFS는 O(|V| + |E|)"
    ],
    "answer": 1,
    "okMsg": "인접 리스트에서 DFS와 BFS는 모든 정점과 간선을 상수 번씩만 확인하므로 둘 다 O(|V| + |E|)입니다!",
    "explanationHtml": "인접 행렬을 사용하면 매 정점마다 |V|칸을 훑어야 하므로 둘 다 O(|V|^2)가 됩니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "그래프 탐색(DFS/BFS)에서 트리 순회와 달리 <strong>방문 표시 배열 <code>visited[]</code></strong>가 반드시 필요한 이유는?",
    "choices": [
      "사이클이 존재해 같은 정점을 무한히 반복 방문할 수 있어서",
      "그래프의 모든 정점 번호가 항상 음수 인덱스로 주어지기 때문",
      "탐색 도중 스택이나 큐의 최대 크기를 자동으로 2배씩 늘리기 위해",
      "음수가 섞인 모든 간선의 가중치를 양수 값으로 자동 변환하기 위해"
    ],
    "answer": 0,
    "okMsg": "트리는 사이클이 없어 visited가 불필요하지만, 그래프는 사이클이 있어 visited 없이는 무한 루프에 빠집니다!",
    "explanationHtml": "visited 배열 덕분에 각 정점을 정확히 한 번씩만 방문해 O(|V| + |E|)가 보장됩니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "연결되지 않은 무방향 그래프에서 전체 정점에 대해 <code>not visited[v]</code>일 때마다 DFS(또는 BFS)를 호출해 탐색을 마쳤을 때, <strong>탐색을 새로 시작한 총 횟수</strong>가 의미하는 것은?",
    "choices": [
      "그래프 전체에 존재하는 모든 간선의 총 개수",
      "그래프의 연결 요소(Connected Component) 개수",
      "그래프에서 가장 많은 간선을 가진 정점의 최대 차수",
      "시작 정점에서 가장 먼 정점까지의 최단 경로 길이"
    ],
    "answer": 1,
    "okMsg": "한 번의 DFS/BFS가 하나의 연결 요소를 모두 방문하므로, 새로 호출한 총 횟수가 곧 연결 요소의 개수입니다!",
    "explanationHtml": "전체가 하나로 연결된 그래프라면 단 1번의 호출로 모든 정점이 방문됩니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "BFS를 큐로 구현할 때 <code>visited[next] = True</code> 방문 표시를 <strong>큐에서 꺼낼 때(Dequeue)</strong>가 아니라 <strong>큐에 넣을 때(Enqueue)</strong> 수행해야 하는 이유는?",
    "choices": [
      "큐에서 꺼낼 때 표시하면 시작점으로부터의 최단 거리가 반대로 계산되기 때문",
      "꺼낼 때 표시하면 같은 정점이 큐에 여러 번 중복 삽입되기 때문",
      "큐에 넣을 때 바로 표시하지 않으면 재귀 호출 스택 오버플로가 발생하기 때문",
      "BFS에서 사용하는 큐의 최대 크기가 항상 전체 정점 수보다 작아야 하기 때문"
    ],
    "answer": 1,
    "okMsg": "Enqueue 시점에 바로 방문 표시를 해야 같은 정점이 여러 이웃으로부터 중복 삽입되는 성능 저하를 막을 수 있습니다!",
    "explanationHtml": "특히 밀집 그래프에서 Dequeue 시점 표시를 쓰면 큐에 O(|E|)개까지 중복 원소가 쌓입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "정점 <code>0, 1, 2, 3, 4</code>가 간선 <code>(0,1), (0,2), (1,3), (1,4), (2,4)</code>로 연결된 무방향 그래프에서, 인접 정점을 <strong>번호 오름차순</strong>으로 방문할 때 <code>0</code>부터 시작한 <strong>DFS</strong>와 <strong>BFS</strong> 방문 순서는?",
    "choices": [
      "DFS: 0-1-3-4-2 / BFS: 0-1-2-3-4",
      "DFS: 0-1-2-3-4 / BFS: 0-1-3-4-2",
      "DFS: 0-2-4-1-3 / BFS: 0-2-1-4-3",
      "DFS: 0-1-3-2-4 / BFS: 0-1-2-4-3"
    ],
    "answer": 0,
    "okMsg": "DFS는 0->1->3(막힘)->4->2 순으로 깊이 파고들고, BFS는 0 -> (1,2) -> (3,4) 순으로 레벨별 방문합니다!",
    "explanationHtml": "DFS에서 4에 도달하면 이웃 2가 아직 미방문이므로 2까지 바로 이어서 방문합니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "정점이 $|V|$개이고 간선이 $|E|$개인 연결 무방향 그래프에서 DFS를 수행해 얻은 <strong>깊이 우선 신장 트리(DFS Spanning Tree)</strong>의 간선 개수는 항상 몇 개인가?",
    "choices": [
      "|E|",
      "|V| - 1",
      "|V|",
      "|E| - |V| + 1"
    ],
    "answer": 1,
    "okMsg": "신장 트리는 모든 |V|개 정점을 사이클 없이 잇는 트리이므로 간선 개수는 항상 |V| - 1개입니다!",
    "explanationHtml": "나머지 |E| - (|V| - 1)개의 간선은 사이클을 형성하는 비트리(역방향) 간선입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "무방향 그래프에서 <strong>DFS를 이용해 사이클(Cycle) 존재 여부를 판별</strong>하는 올바른 조건은?",
    "choices": [
      "이미 방문한 이웃 정점이 하나라도 존재하기만 하면 무조건 사이클이다",
      "이미 방문한 이웃이 직계 부모(parent)가 아니면 사이클이다",
      "인접 리스트의 길이가 2 이상인 정점이 그래프에 하나라도 있으면 사이클이다",
      "같은 시작 정점에서 구한 DFS 방문 순서와 BFS 방문 순서가 다르면 사이클이다"
    ],
    "answer": 1,
    "okMsg": "무방향 간선은 양방향이므로 직계 부모로 돌아가는 간선은 제외하고, 부모가 아닌 이미 방문한 정점을 만나면 사이클입니다!",
    "explanationHtml": "방향 그래프에서는 단순 visited 대신 현재 재귀 호출 스택 위에 있는지(회색/방문 중 상태)를 확인해야 합니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "정점 수가 $V = 1{,}000$, 간선 수가 $E = 2{,}000$인 연결 그래프에서 <strong>인접 행렬</strong>로 BFS를 돌릴 때와 <strong>인접 리스트</strong>로 BFS를 돌릴 때의 대략적인 연산 규모 비율은?",
    "choices": [
      "두 표현 방식 모두 약 3,000회 수준으로 연산량이 거의 비슷하다",
      "행렬 약 1,000,000회 vs 리스트 약 3,000회 (약 330배 차이)",
      "인접 행렬은 약 2,000회 수준이지만 인접 리스트는 약 1,000,000회 걸린다",
      "인접 행렬은 약 10,000회 수준이지만 인접 리스트는 약 2,000회 걸린다"
    ],
    "answer": 1,
    "okMsg": "인접 행렬은 V^2 = 1,000,000, 인접 리스트는 V + E = 3,000이므로 희소 그래프에서 수백 배 차이가 납니다!",
    "explanationHtml": "알고리즘 자체는 동일한 BFS여도 기반 자료구조 선택이 실제 실행 속도를 수백 배 가릅니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "정점이 $|V|$개인 가중치 연결 무방향 그래프에서 구한 <strong>최소 비용 신장 트리(MST)</strong>가 항상 포함하는 간선의 개수는?",
    "choices": [
      "|V|",
      "|V| - 1",
      "|E| - 1",
      "|V| / 2"
    ],
    "answer": 1,
    "okMsg": "MST 역시 모든 정점을 사이클 없이 잇는 신장 트리이므로 간선 수는 항상 정확히 |V| - 1개입니다!",
    "explanationHtml": "간선이 |V|개 이상이면 반드시 사이클이 생기고, |V| - 2개 이하이면 그래프가 단절됩니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "<strong>크루스칼(Kruskal) 알고리즘</strong>이 새로운 간선을 추가할 때 사이클 형성 여부를 사실상 $O(1)$에 판별하기 위해 사용하는 핵심 자료구조는?",
    "choices": [
      "원형 큐 자료구조 (Circular Queue)",
      "서로소 집합 (Union-Find)",
      "스레드 이진 트리 (Threaded Binary Tree)",
      "이중 연결 리스트 (Doubly Linked List)"
    ],
    "answer": 1,
    "okMsg": "Union-Find의 find(u) == find(v) 검사로 두 정점이 이미 같은 집합에 속해 있는지 즉시 판별해 사이클을 막습니다!",
    "explanationHtml": "경로 압축과 랭크별 합치기를 적용하면 연산당 역아커만 함수 O(alpha(V)) ≈ O(1)이 됩니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "<strong>크루스칼 알고리즘</strong>과 <strong>프림 알고리즘</strong>의 탐색 전략과 주요 시간 복잡도가 올바르게 짝지어진 것은?",
    "choices": [
      "크루스칼: 간선 중심 O(E log E) / 프림: 정점 중심 O(E log V)",
      "크루스칼: 정점 중심 O(|V|^2) / 프림: 간선 중심 O(|E| log |E|)",
      "크루스칼: 간선 중심 O(|V| + |E|) / 프림: 정점 중심 O(|V| + |E|)",
      "크루스칼: 정점 중심 O(|V|^3) / 프림: 간선 중심 O(|V|^2)"
    ],
    "answer": 0,
    "okMsg": "크루스칼은 간선 정렬 중심 O(|E| log |E|), 프림은 최소 힙 기반 정점 확장 중심 O(|E| log |V|)입니다!",
    "explanationHtml": "간선이 적은 희소 그래프는 크루스칼, 간선이 매우 많은 밀집 그래프는 배열 기반 프림 O(|V|^2)이 유리합니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "프림(Prim) 알고리즘의 진행 과정으로 옳은 설명은?",
    "choices": [
      "모든 간선을 가중치 오름차순으로 정렬해 여기저기 떨어진 조각 숲을 하나로 합쳐 간다",
      "한 정점에서 출발해 트리와 외부를 잇는 최소 간선을 매번 추가한다",
      "항상 가장 가중치가 큰 간선부터 차례로 제거하며 모든 사이클을 하나씩 없앤다",
      "시작 정점에서 각 정점까지의 누적 경로 거리가 가장 짧은 정점을 매번 선택한다"
    ],
    "answer": 1,
    "okMsg": "프림은 단일 시작 정점에서 현재 트리 T를 밖으로 잇는 가장 싼 다리 간선을 매번 골라 하나의 트리를 확장합니다!",
    "explanationHtml": "4번 보기는 프림이 아니라 다익스트라 최단 경로 알고리즘의 기준입니다."
  },
  {
    "source": "EP.27 하",
    "stemHtml": "최소 비용 신장 트리(MST)의 성질에 대한 설명으로 <strong>틀린</strong> 것은?",
    "choices": [
      "그래프의 모든 간선 가중치가 서로 다르면 MST는 유일하다",
      "동일한 가중치 간선이 여러 개 있으면 MST 모양은 여러 개일 수 있지만 총 가중치 합은 항상 같다",
      "MST에서 임의의 두 정점 사이의 경로는 원래 그래프에서의 최단 경로와 항상 일치한다",
      "음수 가중치 간선이 포함되어 있어도 크루스칼과 프림 알고리즘은 정상 동작한다"
    ],
    "answer": 2,
    "okMsg": "MST는 전체 간선 가중치의 합을 최소화할 뿐, 특정 두 정점 사이의 최단 경로를 보장하지는 않습니다!",
    "explanationHtml": "예를 들어 삼각형 (A-B: 2, B-C: 2, A-C: 3)에서 MST는 A-B, B-C(총합 4)이지만 A->C 최단 경로는 직통 3입니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "정점 4개 <code>{A, B, C, D}</code>와 간선 <code>(A,B,1), (B,C,2), (A,C,3), (C,D,4), (B,D,5)</code>로 이루어진 그래프의 <strong>MST 총 가중치</strong>는?",
    "choices": [
      "6",
      "7",
      "8",
      "9"
    ],
    "answer": 1,
    "okMsg": "(A,B,1) -> (B,C,2) -> (A,C,3은 사이클이라 기각!) -> (C,D,4)를 선택해 총합 1 + 2 + 4 = 7입니다!",
    "explanationHtml": "정점이 4개이므로 간선 3개를 선택한 시점에 종료합니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "Union-Find 자료구조에서 <code>find(x)</code>를 호출할 때 거치는 모든 중간 노드의 부모를 루트 노드에 직접 연결해 트리를 납작하게 만드는 최적화 기법은?",
    "choices": [
      "이중 회전 균형화 (Double Rotation)",
      "경로 압축 (Path Compression)",
      "동적 리해싱 확장 (Dynamic Rehashing)",
      "힙 재구성 연산 (Downheap Restore)"
    ],
    "answer": 1,
    "okMsg": "경로 압축(Path Compression)은 find 과정에서 만난 노드들을 루트에 직접 붙여 이후 탐색을 O(1)에 가깝게 만듭니다!",
    "explanationHtml": "파이썬에서는 <code>if p[x] != x: p[x] = find(p, p[x])</code> 단 두 줄로 구현됩니다."
  },
  {
    "source": "EP.27 중",
    "stemHtml": "정점 수가 $|V| = 500$이고 거의 모든 정점 쌍이 연결된 <strong>초밀집 그래프($|E| \\approx 120{,}000$)</strong>에서 MST를 구할 때, 가장 빠른 시간 복잡도를 보이는 알고리즘 조합은?",
    "choices": [
      "배열 기반 프림 알고리즘: O(|V|^2)",
      "크루스칼 알고리즘: O(|E| log |E|)",
      "BFS 기반 신장 트리: O(|V| + |E|)",
      "모든 신장 트리 전수 탐색: O(|V|^(|V|-2))"
    ],
    "answer": 0,
    "okMsg": "초밀집 그래프(|E| ≈ |V|^2)에서는 log 인자가 붙지 않는 배열 기반 프림 O(|V|^2)이 O(|E| log |E|)보다 빠릅니다!",
    "explanationHtml": "BFS 신장 트리는 간선 가중치를 고려하지 않으므로 MST를 구할 수 없습니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "가중치 무방향 그래프에서 어떤 간선 $e$가 그래프 내 <strong>어느 한 사이클에서 가중치가 엄격하게 가장 큰(유일한 최대) 간선</strong>이라면, 이 간선 $e$에 대해 항상 성립하는 정리(Cycle Property)는?",
    "choices": [
      "간선 e는 반드시 모든 MST에 포함된다",
      "간선 e는 어떤 MST에도 결코 포함되지 않는다",
      "간선 e는 정점 수가 짝수일 때만 MST에 포함된다",
      "간선 e의 가중치가 음수일 때만 MST에서 제외된다"
    ],
    "answer": 1,
    "okMsg": "사이클 내 유일한 최대 가중치 간선은 더 싼 다른 간선으로 대체할 수 있으므로 어떤 MST에도 절대 포함되지 않습니다!",
    "explanationHtml": "이 성질(Cycle Property)과 절단 성질(Cut Property)이 크루스칼과 프림 탐욕 알고리즘의 수학적 정당성 근거입니다."
  },
  {
    "source": "EP.27 상",
    "stemHtml": "이미 완성된 MST의 모든 간선 가중치에 똑같이 <strong>+10을 더했을 때</strong>와, 똑같이 <strong>2배를 곱했을 때</strong>, 기존 MST가 여전히 새 그래프의 MST로 유지되는가?",
    "choices": [
      "+10을 더하면 모든 MST가 그대로 유지되지만, 2배를 곱하면 MST가 바뀐다",
      "2배를 곱하면 모든 MST가 그대로 유지되지만, +10을 더하면 MST가 바뀐다",
      "둘 다 간선 수가 |V|-1개로 같고 순서가 보존되어 유지된다",
      "둘 다 가중치 비율이 달라져 기존 MST가 깨지므로 처음부터 다시 구해야 한다"
    ],
    "answer": 2,
    "okMsg": "모든 신장 트리는 간선 수가 정확히 |V| - 1개로 동일하므로, +10을 더하면 모든 신장 트리 비용이 똑같이 10(|V|-1)만큼 늘고, 2배를 곱해도 순서가 불변입니다!",
    "explanationHtml": "참고로 최단 경로 문제에서는 경로마다 간선 수가 다르므로 +10을 더하면 최단 경로가 바뀔 수 있습니다!"
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<strong>다익스트라(Dijkstra) 알고리즘</strong>이 올바른 최단 경로를 보장하기 위해 그래프의 간선 가중치가 반드시 만족해야 하는 조건은?",
    "choices": [
      "그래프 내 모든 간선의 가중치가 서로 다른 고유값이어야 한다",
      "모든 간선의 가중치가 0 이상이어야 한다",
      "그래프 내 모든 간선의 가중치가 1로 똑같이 고정되어야 한다",
      "방향 그래프 내부에 어떤 사이클도 전혀 존재하지 않아야 한다"
    ],
    "answer": 1,
    "okMsg": "다익스트라는 한 번 확정된 정점의 거리가 이후 더 짧아지지 않는다는 탐욕 전제 때문에 음수 가중치가 없어야 합니다!",
    "explanationHtml": "음수 가중치가 존재할 때는 벨만-포드(O(|V||E|))나 플로이드-워셜(O(|V|^3))을 사용해야 합니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "인접 리스트와 <strong>최소 힙 우선순위 큐</strong>를 이용해 다익스트라 알고리즘을 구현했을 때의 시간 복잡도는?",
    "choices": [
      "O(|V| + |E|) 선형 시간",
      "O((|V| + |E|) log |V|)",
      "O(|V|^3) 삼차 시간",
      "O(|V| * |E|) 곱셈 시간"
    ],
    "answer": 1,
    "okMsg": "각 정점과 간선이 힙 연산 O(log |V|)을 거쳐 처리되므로 총 O((|V| + |E|) log |V|)입니다!",
    "explanationHtml": "단순 배열로 최솟값을 찾으면 O(|V|^2)가 걸립니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<strong>모든 정점 쌍(All-Pairs)</strong> 사이의 최단 경로를 동적 계획법으로 한 번에 구하는 <strong>플로이드-워셜(Floyd-Warshall)</strong> 알고리즘의 시간 복잡도와 공간 복잡도는?",
    "choices": [
      "시간 O(|V|^2), 공간 O(|V|)",
      "시간 O(|V|^3), 공간 O(|V|^2)",
      "시간 O(|E| log |V|), 공간 O(|V| + |E|)",
      "시간 O(|V| * |E|), 공간 O(|V|^2)"
    ],
    "answer": 1,
    "okMsg": "3중 반복문(k, i, j)을 수행하므로 시간 O(|V|^3), 2차원 거리 행렬을 유지하므로 공간 O(|V|^2)입니다!",
    "explanationHtml": "구현이 매우 간결해 정점 수가 수백 개 이하일 때 모든 쌍 최단 거리를 구하는 데 최적화되어 있습니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "플로이드-워셜 알고리즘의 3중 반복문에서 <strong>반드시 맨 바깥쪽 루프</strong>에 위치해야 하는 반복 변수는?",
    "choices": [
      "출발 정점 i",
      "도착 정점 j",
      "경유지 정점 k",
      "세 변수의 순서는 아무렇게나 바꿔도 결과는 같다"
    ],
    "answer": 2,
    "okMsg": "경유지 k를 1부터 |V|까지 단계적으로 허용하며 DP 테이블을 갱신해야 하므로 반드시 k가 맨 바깥 루프여야 합니다!",
    "explanationHtml": "i, j를 바깥에 두고 k를 안쪽에 넣으면 다중 경유 경로가 반영되지 않아 잘못된 답이 나옵니다."
  },
  {
    "source": "EP.28 하",
    "stemHtml": "<strong>프림(Prim) MST 알고리즘</strong>과 <strong>다익스트라(Dijkstra) 최단 경로 알고리즘</strong>의 가장 핵심적인 선택 기준 차이는?",
    "choices": [
      "프림은 단일 간선 w(u,v) 최소, 다익스트라는 누적 거리 dist[u]+w(u,v) 최소",
      "프림은 깊이 우선 스택을 핵심으로 쓰고, 다익스트라는 너비 우선 큐를 핵심으로 쓴다",
      "프림은 방향 그래프 전용 알고리즘이고, 다익스트라는 무방향 그래프 전용 알고리즘이다",
      "프림은 음수 가중치가 있으면 실패하고, 다익스트라는 음수 가중치에서도 항상 성공한다"
    ],
    "answer": 0,
    "okMsg": "둘 다 최소 힙을 쓰지만 프림은 개별 간선 가중치, 다익스트라는 시작점에서의 누적 경로 길이를 기준으로 삼습니다!",
    "explanationHtml": "오히려 프림은 음수 가중치에서도 정상 동작하지만, 다익스트라는 음수 가중치에서 실패합니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "방향 그래프 <code>0→1(2), 0→2(5), 1→2(1), 1→3(4), 2→3(1)</code>에서 정점 <code>0</code>을 출발점으로 다익스트라를 수행했을 때, <code>0</code>에서 각 정점 <code>[0, 1, 2, 3]</code>까지의 최단 거리 배열은?",
    "choices": [
      "[0, 2, 5, 6]",
      "[0, 2, 3, 4]",
      "[0, 2, 3, 6]",
      "[0, 1, 3, 4]"
    ],
    "answer": 1,
    "okMsg": "0->1(2) 확정 후 2가 2+1=3으로 완화, 3이 2+4=6으로 완화 -> 2(3) 확정 후 3이 3+1=4로 재완화되어 [0, 2, 3, 4]입니다!",
    "explanationHtml": "0 -> 1 -> 2 -> 3 경로의 총 비용이 2 + 1 + 1 = 4로 직통 경로들보다 짧습니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "<strong>음수 가중치 간선</strong>이 포함된 방향 그래프에서 단일 출발점 최단 경로를 구하고 <strong>음수 사이클</strong> 존재 여부까지 판별할 수 있는 표준 알고리즘과 시간 복잡도는?",
    "choices": [
      "다익스트라(Dijkstra), O(|E| log |V|)",
      "벨만-포드, O(|V| |E|)",
      "너비 우선 탐색(BFS), O(|V| + |E|)",
      "크루스칼(Kruskal), O(|E| log |E|)"
    ],
    "answer": 1,
    "okMsg": "벨만-포드는 모든 간선을 |V| - 1번 완화하여 음수 간선을 처리하며, |V|번째 완화에서 갱신이 일어나면 음수 사이클을 탐지합니다!",
    "explanationHtml": "최단 단순 경로는 최대 |V| - 1개의 간선만 거치기 때문에 |V|번째에도 거리가 줄면 음수 사이클이 존재합니다."
  },
  {
    "source": "EP.28 중",
    "stemHtml": "플로이드-워셜 알고리즘 수행이 모두 끝난 직후, 2차원 최단 거리 행렬 <code>D</code>를 보고 그래프 내에 <strong>음수 사이클(Negative Cycle)</strong>이 존재하는지 판별하는 방법은?",
    "choices": [
      "2차원 거리 행렬의 모든 원소를 합한 값이 0보다 작은지 확인한다",
      "주대각선 원소 D[i][i] 중 음수가 있는지 확인한다",
      "행렬 안에서 가장 큰 원소 값이 무한대(INF)로 남아 있는지 확인한다",
      "플로이드-워셜 알고리즘은 그래프 내 음수 사이클 존재 여부를 판별할 수 없다"
    ],
    "answer": 1,
    "okMsg": "자기 자신 i에서 출발해 i로 돌아오는 최단 거리 D[i][i]가 음수가 되었다면 i를 지나는 음수 사이클이 존재한다는 뜻입니다!",
    "explanationHtml": "초기에는 모든 D[i][i] = 0으로 시작하므로, 음수 사이클이 없다면 D[i][i]는 결코 음수가 되지 않습니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "방향 그래프 <code>S→A(2), S→B(5), B→A(-4)</code>에서 출발점 <code>S</code>로 <strong>다익스트라(방문 확정 시 재방문 안 함)</strong>를 돌렸을 때 다익스트라가 잘못 출력하는 <code>A</code>의 거리와, 실제 최단 거리의 차이는?",
    "choices": [
      "다익스트라 2 vs 실제 최단 1 (오차 1)",
      "다익스트라 1 vs 실제 최단 2 (오차 1)",
      "다익스트라 5 vs 실제 최단 1 (오차 4)",
      "다익스트라와 실제 최단 거리 모두 1로 일치한다"
    ],
    "answer": 0,
    "okMsg": "다익스트라는 A(2)를 먼저 꺼내 확정해 버리므로 나중에 B(5) -> A(-4) = 1 경로를 반영하지 못해 오답 2를 냅니다!",
    "explanationHtml": "이처럼 음수 간선이 단 하나만 있어도 다익스트라의 탐욕적 확정 가정이 무너집니다."
  },
  {
    "source": "EP.28 상",
    "stemHtml": "정점이 $|V| = 1{,}000$개이고 간선이 $|E| = 3{,}000$개인 <strong>양의 가중치 희소 그래프</strong>에서 <strong>모든 정점 쌍</strong>의 최단 거리를 구해야 한다. 플로이드-워셜 1회와 모든 정점에서 다익스트라 $|V|$회 수행의 시간 복잡도를 비교하면?",
    "choices": [
      "플로이드 O(V^3) vs 다익스트라 V회 O(V E log V) -> 다익스트라가 빠름",
      "플로이드 O(V^2) ≈ 10^6 vs 다익스트라 V회 O(V^3) ≈ 10^9 -> 플로이드가 훨씬 빠름",
      "희소 그래프에서도 두 알고리즘은 정확히 동일한 연산 횟수가 걸린다",
      "다익스트라는 단일 출발점 전용이라 모든 정점 쌍 최단 경로에는 아예 쓸 수 없다"
    ],
    "answer": 0,
    "okMsg": "희소 그래프(|E| = O(|V|))에서는 각 정점에서 최소 힙 다익스트라를 |V|번 돌리는 O(V E log V)가 O(V^3)보다 훨씬 빠릅니다!",
    "explanationHtml": "반면 밀집 그래프(|E| ≈ |V|^2)에서는 플로이드-워셜 O(V^3)이 더 간결하고 빠릅니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "<strong>위상 정렬(Topological Sort)</strong>이 가능하기 위한 방향 그래프의 필수 조건은?",
    "choices": [
      "그래프의 모든 정점이 진입 차수를 1 이상씩 반드시 가져야 한다",
      "방향 사이클이 없는 방향 비순환 그래프(DAG)여야 한다",
      "그래프의 모든 방향 간선 가중치가 항상 0보다 큰 양수여야 한다",
      "임의의 두 정점 사이에 항상 간선이 존재하는 완전 그래프여야 한다"
    ],
    "answer": 1,
    "okMsg": "방향 사이클이 있으면 선후 관계가 모순되므로, 오직 DAG(Directed Acyclic Graph)에서만 위상 정렬이 가능합니다!",
    "explanationHtml": "반대로 무방향 그래프에서는 방향성 자체가 없으므로 위상 정렬을 정의하지 않습니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "진입 차수(In-degree)와 큐를 사용하는 <strong>칸(Kahn)의 위상 정렬 알고리즘</strong>에서, 큐가 비었을 때 결과 리스트에 들어간 정점의 개수가 전체 정점 수 $|V|$보다 적다면 무엇을 의미하는가?",
    "choices": [
      "입력으로 주어진 방향 그래프에 정점이 하나도 없이 비어 있다는 뜻이다",
      "그래프 내부에 방향 사이클이 존재한다는 뜻이다",
      "가능한 위상 정렬 결과가 유일하게 딱 1가지만 존재한다는 뜻이다",
      "알고리즘의 전체 시간 복잡도가 O(|V|^2)으로 증가했다는 뜻이다"
    ],
    "answer": 1,
    "okMsg": "사이클에 속한 정점들은 서로를 기다리느라 진입 차수가 끝내 0이 되지 못해 결과 리스트에 들어가지 못합니다!",
    "explanationHtml": "이 성질 덕분에 Kahn 알고리즘은 위상 정렬과 동시에 방향 그래프 사이클 판별기로도 쓰입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "다음 $O(n \\log n)$ 비교 정렬 알고리즘 중 <strong>최악의 경우에도 $O(n \\log n)$을 보장</strong>하면서 <strong>안정 정렬(Stable Sort)</strong>인 것은?",
    "choices": [
      "퀵 정렬 (Quick Sort)",
      "힙 정렬 (Heap Sort)",
      "합병 정렬 (Merge Sort)",
      "선택 정렬 (Selection Sort)"
    ],
    "answer": 2,
    "okMsg": "합병 정렬은 최악 O(n log n)과 안정 정렬을 모두 만족합니다! (대신 O(n) 추가 공간 필요)",
    "explanationHtml": "퀵 정렬은 최악 O(n^2)에 불안정, 힙 정렬은 최악 O(n log n)이지만 불안정 정렬입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "이미 <strong>거의 정렬되어 있는 데이터</strong>를 정렬할 때 최선 시간 복잡도 <strong>$O(n)$</strong>으로 가장 빠른 성능을 보여, 실전 하이브리드 정렬(Timsort 등)의 소구간 정렬로 널리 쓰이는 알고리즘은?",
    "choices": [
      "선택 정렬 (Selection Sort)",
      "삽입 정렬 (Insertion Sort)",
      "힙 정렬 (Heap Sort)",
      "고정 피벗 퀵 정렬 (Quick Sort)"
    ],
    "answer": 1,
    "okMsg": "삽입 정렬은 이미 정렬된 배열에서는 원소당 비교 1번만 하고 끝나므로 최선 O(n)에 안정·제자리 정렬입니다!",
    "explanationHtml": "반면 선택 정렬은 정렬된 배열에서도 최솟값을 끝까지 찾으므로 항상 O(n^2)입니다."
  },
  {
    "source": "EP.29 하",
    "stemHtml": "원소끼리의 대소 비교를 사용하지 않고 자릿수별 버킷 분배로 정렬하여 비교 정렬의 하한 $\\Omega(n \\log n)$을 돌파하는 선형 시간 정렬은?",
    "choices": [
      "퀵 정렬 (Quick Sort)",
      "힙 정렬 (Heap Sort)",
      "기수 정렬 (Radix Sort)",
      "합병 정렬 (Merge Sort)"
    ],
    "answer": 2,
    "okMsg": "기수 정렬(Radix Sort)은 자릿수 d와 기수 k에 대해 O(d(n + k))의 선형 시간으로 정렬합니다!",
    "explanationHtml": "계수 정렬(Counting Sort) 역시 비비교 선형 시간 O(n + k) 정렬입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<strong>퀵 정렬(Quick Sort)</strong>에서 최악의 시간 복잡도 <strong>$O(n^2)$</strong>이 발생하는 대표적인 상황은?",
    "choices": [
      "데이터가 완전히 무작위로 섞여 있고 매 단계 정확한 중앙값이 피벗으로 선택될 때",
      "이미 정렬된 데이터에서 맨 앞·끝 원소를 피벗으로 고를 때",
      "입력 배열의 전체 길이가 정확히 2의 거듭제곱으로 나누어 떨어질 때",
      "입력 배열에 저장된 모든 원소의 키 값이 중복 없이 서로 다를 때"
    ],
    "answer": 1,
    "okMsg": "이미 정렬된 배열에서 끝 원소를 피벗으로 고르면 파티션이 0개와 (n-1)개로 극단 편향되어 O(n^2)이 됩니다!",
    "explanationHtml": "무작위 피벗 선택이나 3개 원소 중앙값(Median-of-Three) 피벗으로 이 최악 상황을 실전에서 회피합니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "인접 리스트로 표현된 DAG에서 칸(Kahn)의 위상 정렬 알고리즘의 시간 복잡도는?",
    "choices": [
      "O(|V|)",
      "O(|V| + |E|)",
      "O(|V| log |E|)",
      "O(|V|^2)"
    ],
    "answer": 1,
    "okMsg": "모든 정점을 최대 1번 큐에 넣고 모든 간선을 1번씩 진입 차수 감소에 사용하므로 정확히 O(|V| + |E|)입니다!",
    "explanationHtml": "DFS 기반 위상 정렬(후위 종료 순서의 역순) 역시 인접 리스트에서 O(|V| + |E|)입니다."
  },
  {
    "source": "EP.29 중",
    "stemHtml": "<strong>안정 정렬(Stable Sort)</strong>의 정확한 의미와, 다음 중 <strong>불안정 정렬(Unstable Sort)</strong>만으로 올바르게 묶인 것은?",
    "choices": [
      "동일 키의 상대 순서 보존 / 불안정: 선택 정렬, 힙 정렬, 퀵 정렬",
      "최악에도 O(n log n) 보장 / 불안정: 삽입 정렬, 합병 정렬, 기수 정렬",
      "추가 메모리 O(1) 사용 / 불안정: 합병 정렬, 계수 정렬, 버블 정렬",
      "음수 키 정렬 가능 / 불안정: 삽입 정렬, 선택 정렬, 합병 정렬"
    ],
    "answer": 0,
    "okMsg": "안정 정렬은 같은 키를 가진 원소의 원래 상대 순서가 유지되는 성질이며, 선택·힙·퀵 정렬은 대표적인 불안정 정렬입니다!",
    "explanationHtml": "삽입, 버블, 합병, 계수, 기수 정렬은 대표적인 안정 정렬입니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "임의의 <strong>비교 기반 정렬 알고리즘</strong>의 최악 시간 복잡도가 수학적으로 $\\Omega(n \\log n)$보다 더 빨라질 수 없는 근본적인 증명 근거는?",
    "choices": [
      "메모리 정렬을 위해 배열의 길이가 항상 2의 거듭제곱으로 제한되어야 하기 때문",
      "n!개 순열을 구분하는 결정 트리 높이가 최소 log2(n!) = Omega(n log n)이라서",
      "현대 컴퓨터의 CPU 캐시 크기가 최대 n log n 바이트로 물리적 제한이 있기 때문",
      "모든 비교 기반 정렬 알고리즘은 내부적으로 반드시 이진 힙을 거쳐야 하기 때문"
    ],
    "answer": 1,
    "okMsg": "한 번의 비교로 경우의 수를 최대 절반씩만 줄일 수 있으므로, n!개 순열을 구분하는 결정 트리의 높이는 최소 log2(n!) = Omega(n log n)입니다!",
    "explanationHtml": "스털링 근사(Stirling's Approximation)에 의해 log2(n!) = n log2 n - O(n) = Omega(n log n)이 증명됩니다."
  },
  {
    "source": "EP.29 상",
    "stemHtml": "<strong>LSD 기수 정렬(Least Significant Digit Radix Sort)</strong>이 1의 자리 → 10의 자리 → 100의 자리 순서로 정렬할 때, 각 자릿수 단계에서 반드시 <strong>안정 정렬(예: 계수 정렬)</strong>을 사용해야 하는 이유는?",
    "choices": [
      "상위 자릿수가 같은 원소 사이에서 하위 자릿수 정렬 순서가 깨져서",
      "불안정 정렬은 음수 키가 포함된 정수 배열을 전혀 처리할 수 없기 때문",
      "매 단계마다 안정 정렬을 써야만 전체 공간 복잡도가 O(1) 제자리가 되기 때문",
      "안정 정렬을 쓰지 않으면 전체 기수 정렬의 시간 복잡도가 O(2^n)으로 폭발하기 때문"
    ],
    "answer": 0,
    "okMsg": "상위 자릿수가 같은 원소들 사이에서는 직전 단계까지 정렬해 둔 하위 자릿수 순서가 그대로 유지되어야 하므로 안정 정렬이 필수입니다!",
    "explanationHtml": "예를 들어 21과 29가 1의 자리 정렬로 [21, 29]가 된 뒤, 10의 자리(둘 다 2)에서 순서가 뒤집히면 오답이 됩니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "다음 빅오(Big-O) 시간 복잡도를 실행 속도가 <strong>가장 빠른 것부터 느린 순서</strong>로 바르게 나열한 것은?",
    "choices": [
      "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)",
      "O(1) < O(n) < O(log n) < O(n log n) < O(2^n) < O(n^2)",
      "O(log n) < O(1) < O(n) < O(n^2) < O(n log n) < O(2^n)",
      "O(1) < O(log n) < O(n log n) < O(n) < O(n^2) < O(2^n)"
    ],
    "answer": 0,
    "okMsg": "상수 < 로그 < 선형 < 선형로그 < 이차 < 지수 순서가 점근적 복잡도의 기본 서열입니다!",
    "explanationHtml": "n이 커질수록 O(n log n)과 O(n^2)의 격차는 수천~수백만 배로 벌어집니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "배열 기반 <strong>원형 큐(Circular Queue)</strong> 크기 <code>MAX</code>에서 포화(Full)와 공백(Empty)을 구별하기 위해 한 칸을 비워 둘 때, 포화 상태 검사 조건은?",
    "choices": [
      "front == rear",
      "(rear + 1) % MAX == front",
      "(front + 1) % MAX == rear",
      "rear == MAX - 1"
    ],
    "answer": 1,
    "okMsg": "공백은 front == rear, 포화는 (rear + 1) % MAX == front로 깔끔하게 구별합니다!",
    "explanationHtml": "이 방식에서는 최대 MAX - 1개의 원소를 저장할 수 있습니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "후위 표기식(Postfix) <code>6 2 / 3 - 4 2 * +</code>를 스택으로 계산한 최종 결과값은?",
    "choices": [
      "6",
      "8",
      "10",
      "12"
    ],
    "answer": 1,
    "okMsg": "(6 / 2) = 3 -> (3 - 3) = 0 -> (4 * 2) = 8 -> (0 + 8) = 8입니다!",
    "explanationHtml": "후위 표기식은 괄호 없이 스택 하나로 왼쪽에서 오른쪽으로 한 번만 훑어 계산할 수 있습니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "단일 연결 리스트(Singly Linked List)와 비교한 <strong>이중 연결 리스트(Doubly Linked List)</strong>의 가장 큰 장점은?",
    "choices": [
      "노드당 링크 포인터가 줄어 메모리 사용량이 단일 연결 리스트의 절반으로 줄어든다",
      "노드 p의 포인터만 알면 선행 탐색 없이 p 자신을 O(1)에 삭제할 수 있다",
      "임의의 k번째 원소에 배열 인덱스처럼 O(1) 상수 시간에 즉시 임의 접근할 수 있다",
      "별도 포인터 필드를 전혀 사용하지 않고 항상 연속된 메모리 블록에 저장된다"
    ],
    "answer": 1,
    "okMsg": "이중 연결 리스트는 prev 포인터로 직전 노드에 O(1)에 접근할 수 있어 삭제와 양방향 순회가 매우 간편합니다!",
    "explanationHtml": "대신 노드당 링크 포인터가 2개(prev, next) 필요해 메모리 오버헤드가 약간 늘어납니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "노드 개수가 $n$개인 임의의 이진 트리에서 전체 링크 $2n$개 중 <strong>실제 간선 수</strong>와 <strong>빈 <code>NULL</code> 링크 수</strong>는 각각 몇 개인가?",
    "choices": [
      "간선 n개, NULL 링크 n개",
      "간선 n - 1개, NULL 링크 n + 1개",
      "간선 n + 1개, NULL 링크 n - 1개",
      "간선 2n - 1개, NULL 링크 1개"
    ],
    "answer": 1,
    "okMsg": "트리의 간선은 항상 n - 1개이므로, 2n - (n - 1) = n + 1개의 NULL 링크가 남습니다!",
    "explanationHtml": "스레드 이진 트리는 바로 이 버려지는 n + 1개의 NULL 링크를 중위 선행자/후속자 실로 재활용합니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "1-based 배열로 저장된 <strong>최대 힙(Max Heap)</strong>에서 상향식 힙 생성(Build-Heap), 삽입(Upheap), 삭제(Downheap)의 시간 복잡도가 순서대로 바르게 짝지어진 것은?",
    "choices": [
      "O(n log n), O(log n), O(log n)",
      "O(n), O(log n), O(log n)",
      "O(n), O(1), O(log n)",
      "O(log n), O(log n), O(n)"
    ],
    "answer": 1,
    "okMsg": "상향식 힙 생성은 O(n) 선형 시간, 개별 삽입과 삭제는 트리 높이에 비례하는 O(log n)입니다!",
    "explanationHtml": "힙 정렬은 O(n) 구축 후 (n-1)회 삭제를 반복하므로 총 O(n log n) 제자리 정렬이 됩니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "일반 이진 탐색 트리(BST)에서 이미 오름차순으로 정렬된 데이터 $n$개를 순서대로 삽입했을 때의 최악 탐색 시간 복잡도와, 이를 해결하는 자가 균형 트리(AVL·레드-블랙)의 최악 탐색 시간 복잡도는?",
    "choices": [
      "일반 BST O(n) / 자가 균형 트리 O(log n)",
      "일반 BST O(log n) / 자가 균형 트리 O(1)",
      "일반 BST O(n^2) / 자가 균형 트리 O(n)",
      "일반 BST O(n) / 자가 균형 트리 O(1)"
    ],
    "answer": 0,
    "okMsg": "일반 BST는 편향 트리로 퇴화해 O(n)이 되지만, AVL과 레드-블랙 트리는 회전으로 높이를 O(log n)에 가둡니다!",
    "explanationHtml": "AVL은 높이 1.44 log2 n, 레드-블랙은 높이 2 log2 n 이하를 항상 보장합니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "대용량 디스크 데이터베이스 색인에서 <strong>B+트리</strong>가 일반 B-트리보다 <strong>범위 검색(Range Query)</strong>에서 압도적으로 빠른 핵심 구조적 이유는?",
    "choices": [
      "모든 실제 키가 리프에 모이고 리프끼리 연결 리스트로 이어져 있어서",
      "모든 키에 해시 함수를 적용해 리프 블록 주소를 항상 O(1)에 직접 계산하기 때문",
      "내부 노드가 자식 포인터를 최대 2개만 가지도록 제한해 비교 횟수를 줄이기 때문",
      "디스크 쓰기 성능을 높이기 위해 키를 정렬하지 않고 입력 순서대로 쌓아 두기 때문"
    ],
    "answer": 0,
    "okMsg": "B+트리는 시작 리프 1회 탐색 후 리프 연결 리스트를 따라 옆으로 쭉 스캔하면 되므로 범위 검색이 매우 빠릅니다!",
    "explanationHtml": "또한 내부 노드에 데이터 포인터가 없어 차수가 커지고 트리 높이도 더 낮아집니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "그래프 탐색 알고리즘 <strong>DFS</strong>와 <strong>BFS</strong>를 인접 리스트로 구현했을 때의 시간 복잡도와, 무가중치 최단 경로를 보장하는 알고리즘은?",
    "choices": [
      "둘 다 O(|V| + |E|), 무가중치 최단 경로 보장: BFS",
      "둘 다 O(|V| + |E|), 무가중치 최단 경로 보장: DFS",
      "둘 다 O(|V|^2), 무가중치 최단 경로 보장: BFS",
      "DFS O(|V| log |E|), BFS O(|V| + |E|), 최단 경로 보장: DFS"
    ],
    "answer": 0,
    "okMsg": "인접 리스트에서 DFS·BFS 모두 O(|V| + |E|)이며, 큐 기반 레벨 확장인 BFS가 무가중치 최단 경로를 보장합니다!",
    "explanationHtml": "가중치가 있는 그래프의 최단 경로에는 다익스트라(음수 없음)나 벨만-포드/플로이드-워셜을 씁니다."
  },
  {
    "source": "EP.30 하",
    "stemHtml": "<strong>위상 정렬(Topological Sort)</strong>을 수행할 수 있는 그래프의 조건과, Kahn 알고리즘의 시간 복잡도는?",
    "choices": [
      "무방향 연결 그래프, O(|V| log |E|)",
      "방향 비순환 그래프(DAG), O(|V| + |E|)",
      "가중치 완전 그래프, O(|V|^3)",
      "음수 사이클이 있는 방향 그래프, O(|V| * |E|)"
    ],
    "answer": 1,
    "okMsg": "위상 정렬은 사이클이 없는 방향 그래프(DAG)에서만 가능하며, 인접 리스트 기반 O(|V| + |E|)에 수행됩니다!",
    "explanationHtml": "출력된 정점 수가 |V|보다 적으면 방향 사이클이 존재한다는 확실한 증거가 됩니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "어떤 이진 트리의 <strong>전위 순회</strong>가 <code>A B D E C F</code>이고 <strong>중위 순회</strong>가 <code>D B E A F C</code>일 때, 이 트리의 <strong>후위 순회</strong> 결과는?",
    "choices": [
      "D E B F C A",
      "D B E F C A",
      "E D B F C A",
      "D E B C F A"
    ],
    "answer": 0,
    "okMsg": "루트 A, 왼쪽 서브트리(전위 BDE, 중위 DBE -> 후위 DEB), 오른쪽 서브트리(전위 CF, 중위 FC -> 후위 FC) -> D E B F C A!",
    "explanationHtml": "전위+중위 또는 후위+중위 쌍이 주어지면 이진 트리가 유일하게 복원됩니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "빈 <strong>AVL 트리</strong>에 키 <code>10, 30, 20</code>을 이 순서대로 삽입했을 때 발생하는 불균형 유형과 회전 복구 후의 새 루트 노드는?",
    "choices": [
      "LR 불균형, 새 루트 20",
      "RL 불균형, 새 루트 20",
      "RR 불균형, 새 루트 30",
      "LL 불균형, 새 루트 10"
    ],
    "answer": 1,
    "okMsg": "10 -> 오른쪽 30 -> 왼쪽 20이므로 RL 불균형이며, 30 우회전 후 10 좌회전하면 20이 새 루트가 됩니다!",
    "explanationHtml": "회전 후 중위 순회는 여전히 10 -> 20 -> 30으로 완벽히 보존됩니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "해시 테이블에서 <strong>개방 주소법(Open Addressing)</strong>을 사용할 때의 특성과 주의사항으로 <strong>틀린</strong> 것은?",
    "choices": [
      "포인터를 쓰지 않고 배열 내부에 직접 저장하므로 CPU 캐시 적중률이 높다",
      "선형 조사는 1차 군집화가 발생하지만 이중 해싱은 1차·2차 군집화를 모두 해소한다",
      "키를 삭제할 때는 탐색 사슬이 끊기지 않도록 묘비(Tombstone) 표시를 남겨야 한다",
      "적재율 alpha가 1을 초과해도 빈 칸을 자동으로 찾아 계속 삽입할 수 있다"
    ],
    "answer": 3,
    "okMsg": "개방 주소법은 배열 크기 M 안에 모든 키를 넣어야 하므로 적재율 alpha <= 1이 필수이며, 보통 0.75 전에 리해싱합니다!",
    "explanationHtml": "적재율 alpha > 1을 허용하는 충돌 해결 방식은 분리 연쇄법(Chaining)입니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "<strong>크루스칼(Kruskal) MST</strong>, <strong>프림(Prim) MST</strong>, <strong>다익스트라(Dijkstra) 최단 경로</strong> 세 알고리즘에 대한 비교로 옳은 것은?",
    "choices": [
      "크루스칼은 Union-Find, 프림·다익스트라는 최소 힙을 주로 쓴다",
      "세 알고리즘 모두 음수 가중치 간선이 하나라도 포함되면 반드시 오답을 출력한다",
      "같은 가중치 그래프에서 프림과 다익스트라는 항상 완전히 똑같은 트리를 생성한다",
      "크루스칼은 방향 그래프 전용이고 다익스트라는 무방향 그래프 전용 알고리즘이다"
    ],
    "answer": 0,
    "okMsg": "크루스칼은 간선 정렬 + Union-Find, 프림과 다익스트라는 최소 힙 우선순위 큐를 핵심 도구로 사용합니다!",
    "explanationHtml": "크루스칼·프림은 음수 가중치도 정상 동작하지만 다익스트라는 음수 가중치에서 실패하며, MST와 최단 경로 트리는 다릅니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "다음 정렬 알고리즘 중 <strong>최악 시간 복잡도가 $O(n \\log n)$</strong>이면서 <strong>추가 공간 복잡도가 $O(1)$</strong>인 제자리 정렬은?",
    "choices": [
      "합병 정렬 (Merge Sort)",
      "퀵 정렬 (Quick Sort)",
      "힙 정렬 (Heap Sort)",
      "기수 정렬 (Radix Sort)"
    ],
    "answer": 2,
    "okMsg": "힙 정렬은 최악에도 O(n log n)을 보장하면서 추가 배열 없이 O(1) 공간으로 동작하는 제자리 정렬입니다!",
    "explanationHtml": "합병 정렬은 O(n) 공간, 퀵 정렬은 최악 O(n^2) + O(log n) 스택 공간, 기수 정렬은 O(n + k) 공간이 필요합니다."
  },
  {
    "source": "EP.30 중",
    "stemHtml": "<strong>2-3-4 트리</strong>, <strong>레드-블랙 트리</strong>, <strong>AVL 트리</strong>, <strong>스플레이 트리</strong> 중 다음 설명에 각각 가장 알맞게 연결된 쌍은?<br>① 2-3-4 트리와 수학적 일대일 동형<br>② 균형 정보 없이 최근 접근 키를 루트로 올려 시간 지역성 극대화",
    "choices": [
      "① AVL 트리 / ② 레드-블랙 트리",
      "① 레드-블랙 트리 / ② 스플레이 트리",
      "① 스플레이 트리 / ② AVL 트리",
      "① 레드-블랙 트리 / ② AVL 트리"
    ],
    "answer": 1,
    "okMsg": "① 2-3-4 트리와 동형인 트리는 레드-블랙 트리, ② 접근 노드를 루트로 올리는 시간 지역성 트리는 스플레이 트리입니다!",
    "explanationHtml": "AVL 트리는 균형 인수 {-1, 0, +1}로 높이를 가장 엄격히 제한해 읽기 위주 탐색에 특화되어 있습니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "<strong>허프만 코딩(Huffman Coding)</strong>으로 5개 기호(빈도: <code>5, 9, 12, 13, 16</code>)의 최적 접두어 코드를 만들 때, 전체 트리의 <strong>모든 내부 노드 값의 합(WPL)</strong>은?",
    "choices": [
      "110",
      "124",
      "135",
      "148"
    ],
    "answer": 1,
    "okMsg": "(5+9)=14 -> (12+13)=25 -> (14+16)=30 -> (25+30)=55이므로, 내부 노드 합 = 14 + 25 + 30 + 55 = 124입니다!",
    "explanationHtml": "깊이별 검산: 5*3 + 9*3 + 16*2 + 12*2 + 13*2 = 15 + 27 + 32 + 24 + 26 = 124로 완벽히 일치합니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "다음 네 가지 시나리오에 대해 가장 적합한 자료구조/알고리즘을 순서대로 짝지은 것은?<br>가. 초당 1,000만 건 세션 토큰의 순서 무관 1대1 일치 검사<br>나. 10억 건 디스크 DB의 <code>WHERE id BETWEEN 100 AND 500</code> 범위 스캔<br>다. 음수 가중치가 없는 도로망에서 출발지 1곳 → 모든 도시 최단 시간<br>라. 정렬된 64개 대용량 디스크 로그 런의 외부 다중 합병",
    "choices": [
      "가: 해시 / 나: B+트리 / 다: 다익스트라 / 라: 패자 트리",
      "가: AVL 트리 / 나: 해시 테이블 / 다: 크루스칼 MST / 라: 스택",
      "가: 해시 테이블 / 나: 최소 힙 / 다: 플로이드-워셜 / 라: 원형 큐",
      "가: 일반 B-트리 / 나: 스플레이 트리 / 다: BFS 탐색 / 라: 인접 행렬"
    ],
    "answer": 0,
    "okMsg": "동등 조회는 해시 테이블, 디스크 범위 스캔은 B+트리, 양의 가중치 단일 출발 최단 경로는 다익스트라, k-way 합병은 패자 트리가 정석입니다!",
    "explanationHtml": "실무 시스템 설계의 핵심은 문제의 제약 조건(순서·범위·디스크·가중치)에 정확히 맞는 자료구조를 선택하는 것입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "노드 개수가 $n$개인 <strong>일반 트리 3그루로 이루어진 숲</strong>을 LCRS 이진 트리로 변환했을 때와, <strong>노드 4개짜리 서로 다른 이진 트리의 총 개수($C_4$)</strong>에 대한 설명으로 모두 옳은 것은?",
    "choices": [
      "루트의 오른쪽 사슬에 3개 루트가 연결되며 C_4 = 14이다",
      "변환된 이진 트리 루트의 오른쪽 자식은 항상 NULL이며, C_4 = 14이다",
      "변환된 이진 트리 루트의 왼쪽 포인터 사슬에 3개 루트가 연결되며, C_4 = 16이다",
      "변환된 이진 트리의 중위 순회는 원래 숲의 전위 순회와 같으며, C_4 = 12이다"
    ],
    "answer": 0,
    "okMsg": "3그루의 숲 루트들은 서로 형제이므로 오른쪽 포인터 사슬로 연결되며, 노드 4개짜리 카탈란 수 C_4 = (1/5)*C(8,4) = 14입니다!",
    "explanationHtml": "루트의 오른쪽 자식이 항상 NULL인 경우는 숲이 아니라 '단일 일반 트리'를 변환했을 때입니다."
  },
  {
    "source": "EP.30 상",
    "stemHtml": "<strong>스레드 이진 트리</strong>, <strong>가용 공간 리스트(Available Space List)</strong>, <strong>차수 5 B-트리</strong>, <strong>플로이드-워셜</strong>에 대한 설명 중 <strong>틀린</strong> 것은?",
    "choices": [
      "스레드 이진 트리는 스택과 재귀 없이 O(1) 보조 공간으로 O(n) 중위 순회를 수행한다",
      "가용 공간 리스트를 원형 리스트의 첫·끝 포인터와 결합하면 원형 리스트 전체를 O(1)에 반환할 수 있다",
      "차수 5 B-트리의 루트 제외 내부 노드는 최소 2개, 최대 4개의 키를 가진다",
      "플로이드-워셜 알고리즘은 음수 가중치 간선이 하나라도 포함되면 절대 사용할 수 없다"
    ],
    "answer": 3,
    "okMsg": "플로이드-워셜은 음수 사이클만 없다면 음수 가중치 간선도 정상 처리하며, 음수 사이클은 D[i][i] < 0으로 탐지합니다!",
    "explanationHtml": "음수 가중치 간선이 하나라도 있으면 사용할 수 없는 알고리즘은 플로이드-워셜이 아니라 다익스트라입니다."
  }
];
