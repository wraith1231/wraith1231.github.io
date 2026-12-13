window.QUIZ_POOL = [
  {
    "source": "EP.01 하",
    "stemHtml": "다음 영문 기술 문장의 <strong>동사(V)</strong>와 <strong>목적어(O)</strong>를 올바르게 짝지은 것은?<br><blockquote><code>This API requires a valid key in every header.</code></blockquote>",
    "choices": [
      "동사: This API / 목적어: in every header",
      "동사: requires / 목적어: a valid key",
      "동사: valid key / 목적어: every header",
      "동사: requires / 목적어: in every header"
    ],
    "answer": 1,
    "okMsg": "전치사구(in every header)는 수식어이고, 핵심 뼈대는 requires(동사) + a valid key(목적어)입니다!",
    "explanationHtml": "<code>This API</code>(주어) + <code>requires</code>(동사) + <code>a valid key</code>(목적어)의 3형식 문장입니다. <code>in every header</code>는 위치를 나타내는 전치사구입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "개발 문서에서 <code>The function returns an integer.</code>의 가장 자연스러운 해석은?",
    "choices": [
      "이 함수는 정수형 값을 반환한다",
      "이 함수는 정수를 입력으로 요구한다",
      "이 함수는 정수 오버플로를 무시한다",
      "이 함수는 이전 상태로 되돌아간다"
    ],
    "answer": 0,
    "okMsg": "return + 목적어(3형식)는 프로그래밍에서 '~을 반환하다'를 뜻합니다!",
    "explanationHtml": "<code>return</code> 뒤에 목적어(<code>an integer</code>)가 바로 오면 ‘~을 반환하다’라는 뜻의 3형식 문장이 됩니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 중 4형식(<code>S + V + IO + DO</code>: ~에게 ~을 전달하다) 구조로 쓰인 문장은?",
    "choices": [
      "The cache stays warm during peak hours.",
      "The parser throws a syntax error immediately.",
      "The server sends the client an error code.",
      "The config keeps the log file read-only."
    ],
    "answer": 2,
    "okMsg": "sends 뒤에 the client(~에게)와 an error code(~을) 두 명사가 이어지는 4형식입니다!",
    "explanationHtml": "<code>sends + the client(간접목적어) + an error code(직접목적어)</code>가 전형적인 4형식 구조입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 5형식 문장에서 밑줄 친 <u>visible</u>의 문법적 역할과 해석으로 알맞은 것은?<br><blockquote><code>The debug flag makes the token buffer <u>visible</u>.</code></blockquote>",
    "choices": [
      "주어 — 눈에 보이는 디버그 플래그가 직접 작동한다",
      "목적격 보어 — 토큰 버퍼를 보이는 상태로 만든다",
      "간접목적어 — 토큰 버퍼에 출력 화면을 전달한다",
      "전치사구 — 외부 모니터의 출력 위치를 설명한다"
    ],
    "answer": 1,
    "okMsg": "make + 목적어 + 형용사(목적격 보어)는 '목적어를 ~한 상태로 만들다'라는 5형식입니다!",
    "explanationHtml": "5형식 동사 <code>makes</code>는 목적어(<code>the token buffer</code>)의 상태를 보어(<code>visible</code>)로 변화시킵니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 중 기술 문서에서 주로 <strong>5형식(목적어 + 목적격 보어)</strong>을 이끄는 동사와 거리가 먼 것은?",
    "choices": [
      "make",
      "keep",
      "force",
      "occur"
    ],
    "answer": 3,
    "okMsg": "occur는 '발생하다'라는 뜻의 자동사(1형식)로 목적어를 취하지 않습니다!",
    "explanationHtml": "<code>make</code>, <code>keep</code>, <code>force</code>는 목적어와 보어를 취하는 대표적 5형식 동사지만, <code>occur</code>(발생하다)는 목적어 없이 쓰이는 자동사입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "다음 설명에 해당하는 동사를 순서대로 짝지은 것은?<br><blockquote>ㄱ. 함수가 호출자에게 결과값을 돌려줄 때: <code>___ a value</code><br>ㄴ. 클라이언트가 반드시 재시도하게 강제할 때: <code>___ the client to retry</code><br>ㄷ. 함수 실행에 특정 인자가 꼭 필요할 때: <code>___ an argument</code></blockquote>",
    "choices": [
      "ㄱ-requires, ㄴ-returns, ㄷ-forces",
      "ㄱ-returns, ㄴ-forces, ㄷ-requires",
      "ㄱ-forces, ㄴ-requires, ㄷ-returns",
      "ㄱ-returns, ㄴ-requires, ㄷ-forces"
    ],
    "answer": 1,
    "okMsg": "돌려주다(returns) - 강제하다(forces + O + to V) - 요구하다(requires)!",
    "explanationHtml": "ㄱ은 <code>returns</code>(반환하다), ㄴ은 <code>forces O to V</code>(O가 V하도록 강제하다), ㄷ은 <code>requires</code>(요구하다)가 정확합니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "다음 중 문장 구조와 의미 분석이 <strong>옳은 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>Keep the local cache safe.</code>는 명령문 형태의 5형식이다.<br>ㄴ. <code>This option allows users to skip login.</code>에서 <code>to skip login</code>은 목적격 보어이다.<br>ㄷ. <code>for internal auditing</code>은 문장의 주어를 결정하는 필수 목적어이다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": 2,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ의 for internal auditing은 목적을 덧붙이는 전치사구(수식어)입니다!",
    "explanationHtml": "ㄱ: <code>Keep + O(the local cache) + OC(safe)</code>의 5형식 명령문(참). ㄴ: <code>allow + O + to V</code>의 5형식 구조(참). ㄷ: 전치사구는 필수 목적어가 아니라 수식어(거짓)."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "다음 영문 API 문서를 한국어 번역기가 <em>“이 설정은 세션을 유지합니다”</em>라고만 번역했다. 원문과 대조했을 때 <strong>가장 치명적으로 누락된 핵심 정보</strong>는?<br><blockquote><code>This setting keeps the session active even after logout without encryption.</code></blockquote>",
    "choices": [
      "세션의 기본 만료 시간이 30분으로 고정되어 변경할 수 없다는 점",
      "로그아웃 후에도 암호화 없이 세션이 활성 상태로 남는다는 점",
      "사용자가 직접 세션을 종료할 수 있는 버튼이 비활성화된다는 점",
      "이 설정은 일반 사용자 없이 관리자 계정에서만 적용된다는 점"
    ],
    "answer": 1,
    "okMsg": "even after logout(로그아웃 후에도) + without encryption(암호화 없이)이라는 보안 핵심 조건이 통째로 빠졌습니다!",
    "explanationHtml": "뼈대는 <code>keeps the session active</code>(세션을 활성 상태로 유지)이고, 뒤의 수식어 <code>even after logout without encryption</code>이 치명적 보안 리스크를 알려줍니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "다음 영문 문장에는 5형식 문법 오류가 1곳 숨어 있다. 올바르게 수정한 것은?<br><blockquote><code>The retry policy forces the worker thread reconnects immediately.</code></blockquote>",
    "choices": [
      "forces를 requires로 바꾸고 reconnects는 현재형 그대로 둔다",
      "reconnects를 to reconnect로 고쳐 목적격 보어를 맞춘다",
      "the worker thread 앞에 전치사 to를 추가해 4형식으로 바꾼다",
      "immediately를 문장 맨 앞으로 이동시켜 주어 자리에 배치한다"
    ],
    "answer": 1,
    "okMsg": "force는 5형식에서 목적격 보어로 to부정사(to reconnect)를 취합니다!",
    "explanationHtml": "<code>force + 목적어 + to부정사</code>가 올바른 5형식 구문이므로 <code>reconnects</code>를 <code>to reconnect</code>로 고쳐야 합니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "다음 두 문장의 의미 차이로 가장 정확한 것은?<br><blockquote>(A) <code>The server sends the proxy an alert.</code><br>(B) <code>The server makes the proxy an alert monitor.</code></blockquote>",
    "choices": [
      "(A)와 (B) 모두 프록시에게 경고 메시지를 전송하는 동일한 4형식이다",
      "(A)는 프록시가 경고 모니터가 되는 5형식, (B)는 경고를 보내는 4형식이다",
      "(A)는 경고를 보내는 4형식, (B)는 프록시를 경고 모니터로 만드는 5형식이다",
      "(A)와 (B) 모두 목적어가 하나뿐인 3형식 문장에 전치사구가 생략된 형태이다"
    ],
    "answer": 2,
    "okMsg": "4형식은 'IO ≠ DO'(전달), 5형식은 'O = OC'(상태/자격 변화)로 구별합니다!",
    "explanationHtml": "(A)는 <code>proxy ≠ alert</code>(프록시에게 경고를 보냄: 4형식)이고, (B)는 <code>proxy = alert monitor</code>(프록시를 경고 모니터로 만듦: 5형식)입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 기술 문장에서 <strong>동사(V)와 목적어(O)</strong>의 짝으로 옳은 것은?<br><blockquote><code>This middleware filters malformed requests before routing.</code></blockquote>",
    "choices": [
      "동사: filters / 목적어: malformed requests",
      "동사: before / 목적어: malformed requests",
      "동사: filters / 목적어: before routing",
      "동사: malformed / 목적어: before routing"
    ],
    "answer": 0,
    "okMsg": "핵심 뼈대는 filters + malformed requests입니다!",
    "explanationHtml": "before routing은 시간 전치사구이고 핵심 뼈대는 filters + malformed requests입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 기술 문장에서 <strong>동사(V)와 목적어(O)</strong>의 짝으로 옳은 것은?<br><blockquote><code>The parser extracts JSON fields from the body.</code></blockquote>",
    "choices": [
      "동사: from / 목적어: JSON fields",
      "동사: extracts / 목적어: JSON fields",
      "동사: JSON / 목적어: from the body",
      "동사: extracts / 목적어: from the body"
    ],
    "answer": 1,
    "okMsg": "핵심 뼈대는 extracts + JSON fields입니다!",
    "explanationHtml": "from the body는 전치사구이며 동사 extracts의 목적어는 JSON fields입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 기술 문장에서 <strong>동사(V)와 목적어(O)</strong>의 짝으로 옳은 것은?<br><blockquote><code>The load balancer distributes incoming traffic across nodes.</code></blockquote>",
    "choices": [
      "동사: distributes / 목적어: incoming traffic",
      "동사: load balancer / 목적어: across nodes",
      "동사: distributes / 목적어: across nodes",
      "동사: across nodes / 목적어: incoming traffic"
    ],
    "answer": 0,
    "okMsg": "핵심 뼈대는 distributes + incoming traffic입니다!",
    "explanationHtml": "across nodes는 위치 수식어이고 3형식 뼈대는 distributes + incoming traffic입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 기술 문장에서 <strong>동사(V)와 목적어(O)</strong>의 짝으로 옳은 것은?<br><blockquote><code>The daemon monitors disk usage every five seconds.</code></blockquote>",
    "choices": [
      "동사: disk / 목적어: every five seconds",
      "동사: every / 목적어: disk usage",
      "동사: monitors / 목적어: every five seconds",
      "동사: monitors / 목적어: disk usage"
    ],
    "answer": 3,
    "okMsg": "핵심 뼈대는 monitors + disk usage입니다!",
    "explanationHtml": "every five seconds는 빈도 부사구이고 목적어는 disk usage입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 기술 문장에서 <strong>동사(V)와 목적어(O)</strong>의 짝으로 옳은 것은?<br><blockquote><code>The CLI tool generates a signed token for testing.</code></blockquote>",
    "choices": [
      "동사: CLI tool / 목적어: for testing",
      "동사: generates / 목적어: a signed token",
      "동사: for testing / 목적어: a signed token",
      "동사: generates / 목적어: for testing"
    ],
    "answer": 1,
    "okMsg": "핵심 뼈대는 generates + a signed token입니다!",
    "explanationHtml": "for testing은 목적 전치사구이며 동사 generates의 목적어는 a signed token입니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 5형식 문장의 가장 자연스러운 해석은?<br><blockquote><code>The flag keeps the connection alive.</code></blockquote>",
    "choices": [
      "연결에게 새 플래그를 보낸다",
      "연결을 즉시 강제 종료한다",
      "연결의 지연 시간을 두 배로 늘린다",
      "연결을 활성 상태로 유지한다"
    ],
    "answer": 3,
    "okMsg": "5형식(S+V+O+OC)으로 목적어의 상태나 동작을 설명합니다!",
    "explanationHtml": "<code>The flag keeps the connection alive.</code>는 5형식 구문으로 ‘연결을 활성 상태로 유지한다’를 뜻합니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 5형식 문장의 가장 자연스러운 해석은?<br><blockquote><code>The policy forces every node to encrypt logs.</code></blockquote>",
    "choices": [
      "정책이 모든 노드의 로그 파일 크기를 측정한다",
      "모든 노드가 로그를 선택적으로만 남기도록 한다",
      "모든 노드의 기존 로그 암호화 설정을 해제한다",
      "모든 노드가 로그를 암호화하게 강제한다"
    ],
    "answer": 3,
    "okMsg": "5형식(S+V+O+OC)으로 목적어의 상태나 동작을 설명합니다!",
    "explanationHtml": "<code>The policy forces every node to encrypt logs.</code>는 5형식 구문으로 ‘모든 노드가 로그를 암호화하게 강제한다’를 뜻합니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 5형식 문장의 가장 자연스러운 해석은?<br><blockquote><code>This patch makes the endpoint idempotent.</code></blockquote>",
    "choices": [
      "이 패치는 엔드포인트의 기본 포트를 변경한다",
      "이 패치는 사용하지 않는 엔드포인트를 삭제한다",
      "이 패치는 엔드포인트를 멱등하게 만든다",
      "이 패치는 엔드포인트에 새 인증 키를 전달한다"
    ],
    "answer": 2,
    "okMsg": "5형식(S+V+O+OC)으로 목적어의 상태나 동작을 설명합니다!",
    "explanationHtml": "<code>This patch makes the endpoint idempotent.</code>는 5형식 구문으로 ‘이 패치는 엔드포인트를 멱등하게 만든다’를 뜻합니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 5형식 문장의 가장 자연스러운 해석은?<br><blockquote><code>The wrapper leaves the original buffer intact.</code></blockquote>",
    "choices": [
      "래퍼는 원본 버퍼를 손대지 않고 그대로 둔다",
      "래퍼는 원본 버퍼를 외부 디스크로 내보낸다",
      "래퍼는 원본 버퍼를 새 데이터로 즉시 덮어쓴다",
      "래퍼는 원본 버퍼의 할당 크기를 절반으로 줄인다"
    ],
    "answer": 0,
    "okMsg": "5형식(S+V+O+OC)으로 목적어의 상태나 동작을 설명합니다!",
    "explanationHtml": "<code>The wrapper leaves the original buffer intact.</code>는 5형식 구문으로 ‘래퍼는 원본 버퍼를 손대지 않고 그대로 둔다’를 뜻합니다."
  },
  {
    "source": "EP.01 하",
    "stemHtml": "다음 5형식 문장의 가장 자연스러운 해석은?<br><blockquote><code>The config allows clients to skip local caching.</code></blockquote>",
    "choices": [
      "클라이언트가 로컬 캐싱을 생략하게 허용한다",
      "클라이언트의 로컬 캐시를 자동으로 암호화한다",
      "클라이언트가 로컬 캐싱을 반드시 쓰게 강제한다",
      "로컬 캐시가 없는 클라이언트의 연결을 차단한다"
    ],
    "answer": 0,
    "okMsg": "5형식(S+V+O+OC)으로 목적어의 상태나 동작을 설명합니다!",
    "explanationHtml": "<code>The config allows clients to skip local caching.</code>는 5형식 구문으로 ‘이 설정은 클라이언트가 로컬 캐싱을 생략하게 허용한다’를 뜻합니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "다음 중 <strong>4형식(S + V + IO + DO: ~에게 ~을 전달)</strong> 문장은?",
    "choices": [
      "The auth service keeps the session active.",
      "The auth service makes the worker read-only.",
      "The auth service grants the worker temporary access.",
      "The auth service forces the worker to restart by default."
    ],
    "answer": 2,
    "okMsg": "grants + the worker(~에게) + temporary access(~을)가 4형식입니다!",
    "explanationHtml": "<code>grant + IO + DO</code>는 4형식, 나머지는 모두 5형식입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "다음 중 <strong>5형식(S + V + O + OC)</strong>이 <strong>아닌</strong> 문장은?",
    "choices": [
      "The gateway makes the header immutable on every request.",
      "The gateway passes the backend a verified token.",
      "The gateway keeps the socket open.",
      "The gateway allows the proxy to retry."
    ],
    "answer": 1,
    "okMsg": "passes + the backend(~에게) + a verified token(~을)는 4형식입니다!",
    "explanationHtml": "<code>pass + IO + DO</code>는 전달을 나타내는 4형식입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "빈칸 ㄱ, ㄴ에 들어갈 동사 짝으로 알맞은 것은?<br><blockquote>ㄱ. <code>The option ( ㄱ ) the client to retry.</code><br>ㄴ. <code>The server ( ㄴ ) the user a receipt.</code></blockquote>",
    "choices": [
      "ㄱ-occurs, ㄴ-makes",
      "ㄱ-keeps, ㄴ-requires",
      "ㄱ-forces, ㄴ-sends",
      "ㄱ-sends, ㄴ-forces"
    ],
    "answer": 2,
    "okMsg": "forces O to V(5형식) / sends IO DO(4형식)!",
    "explanationHtml": "<code>force</code>는 <code>to</code>부정사 보어를 취하고, <code>send</code>는 4형식으로 쓰입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "다음 문장에서 <strong>수식어 껍질을 모두 제거한 핵심 뼈대</strong>는?<br><blockquote><code>During peak load, the cache server returns stale entries for five seconds.</code></blockquote>",
    "choices": [
      "the cache server during peak load",
      "the cache server returns stale entries",
      "During peak load returns for five seconds",
      "stale entries for five seconds"
    ],
    "answer": 1,
    "okMsg": "전치사구(During peak load, for five seconds)를 걷어내면 3형식 뼈대만 남습니다!",
    "explanationHtml": "주어 <code>the cache server</code> + 동사 <code>returns</code> + 목적어 <code>stale entries</code>입니다."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "다음 문장에서 목적격 보어 자리에 올 수 있는 형태로 바른 것은?<br><blockquote><code>This flag enables the daemon ___ automatically.</code></blockquote>",
    "choices": [
      "for recover",
      "recovers",
      "to recover",
      "recovered"
    ],
    "answer": 2,
    "okMsg": "enable + 목적어 + to부정사(to recover)가 5형식 표준 구문입니다!",
    "explanationHtml": "<code>enable / allow / force + O + to V</code> 패턴을 기억하세요."
  },
  {
    "source": "EP.01 중",
    "stemHtml": "다음 문장 <code>The hook renders the signature invalid.</code>에서 <code>render</code>의 실무적 의미는?",
    "choices": [
      "서명 데이터를 데이터베이스에서 조회하다",
      "검증된 서명을 원격 서버로 전송하다",
      "화면에 3D 그래픽 객체를 출력하다",
      "~한 상태로 만들다(make와 유사)"
    ],
    "answer": 3,
    "okMsg": "5형식 render + O + 형용사는 '~한 상태로 만들다(make)'라는 뜻의 단골 격식 동사입니다!",
    "explanationHtml": "기술·보안 문서의 <code>render X invalid</code>는 ‘X를 무효하게 만들다’입니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "다음 5형식 문장의 문법 오류를 바르게 고친 것은?<br><blockquote><code>The strict rule makes the proxy drops unsigned packets.</code></blockquote>",
    "choices": [
      "drops를 drop으로 고쳐 사역동사 뒤 원형을 맞춘다",
      "the proxy 앞에 전치사 to를 넣어 4형식으로 바꾼다",
      "makes를 requires로 고치고 drops를 그대로 유지한다",
      "unsigned packets를 주어 자리로 이동시켜 수동태로 만든다"
    ],
    "answer": 0,
    "okMsg": "사역동사 make + 목적어 + 동사원형(drop)이 올바른 5형식입니다!",
    "explanationHtml": "<code>make + O + 동사원형</code>이므로 <code>drops</code>를 <code>drop</code>으로 고쳐야 합니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "다음 5형식 문장의 문법 오류를 바르게 고친 것은?<br><blockquote><code>The config allows the worker thread skips validation.</code></blockquote>",
    "choices": [
      "the worker thread를 생략해 단순 3형식 문장으로 만든다",
      "skips를 skipping으로 고쳐 현재진행형 구조로 바꾼다",
      "skips를 to skip으로 고쳐 allow의 보어를 맞춘다",
      "allows를 사역동사 makes로 바꾸고 skips를 그대로 둔다"
    ],
    "answer": 2,
    "okMsg": "allow + 목적어 + to부정사(to skip)가 올바른 5형식입니다!",
    "explanationHtml": "<code>allow</code>는 사역동사가 아니므로 목적격 보어로 <code>to skip</code>을 취합니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "다음 두 문장의 구조 차이로 옳은 것은?<br><blockquote>(A) <code>The API gives the app a warning.</code><br>(B) <code>The API considers the app untrusted.</code></blockquote>",
    "choices": [
      "(A)와 (B) 모두 대상에게 값을 보내는 4형식이다",
      "(A)는 4형식(전달), (B)는 5형식(신뢰불가 상태)이다",
      "(A)와 (B) 모두 목적어가 하나뿐인 3형식 문장이다",
      "(A)는 상태를 뜻하는 5형식, (B)는 전달 4형식이다"
    ],
    "answer": 1,
    "okMsg": "gives는 4형식(app ≠ warning), considers는 5형식(app = untrusted)입니다!",
    "explanationHtml": "4형식은 <code>IO ≠ DO</code>, 5형식은 <code>O = OC</code> 관계로 구별합니다."
  },
  {
    "source": "EP.01 상",
    "stemHtml": "번역기가 <code>The debug mode leaves sensitive tokens exposed in plain logs.</code>를 ‘디버그 모드가 로그를 남깁니다’라고 번역했다. 누락된 핵심 보안 위협은?",
    "choices": [
      "디버그 모드가 5초 후 생성된 로그를 자동 삭제한다는 점",
      "민감한 토큰이 평문 로그에 노출된 채 방치된다는 점",
      "디버그 모드가 기록된 로그 파일을 자동 암호화한다는 점",
      "민감한 토큰이 디스크 없이 메모리에만 임시 보관된다는 점"
    ],
    "answer": 1,
    "okMsg": "leave + O(sensitive tokens) + OC(exposed) = 노출된 상태로 방치하다!",
    "explanationHtml": "5형식 <code>leaves tokens exposed</code>가 핵심 보안 리스크입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "기술 문서에서 <code>The gateway validates every token before routing.</code>처럼 <strong>현재시제</strong>를 쓰는 주된 이유는?",
    "choices": [
      "어제 발생한 일회성 장애 이력을 기록하기 위해",
      "항상 성립하는 시스템 동작 규칙을 설명하기 위해",
      "향후 업데이트에서 삭제될 구버전 기능을 예고하기 위해",
      "사용자에게 직접 명령을 내리는 명령문을 만들기 위해"
    ],
    "answer": 1,
    "okMsg": "기술 명세서에서 현재시제는 변하지 않는 시스템의 기본 동작 규칙(스펙)을 나타냅니다!",
    "explanationHtml": "개발 문서의 현재시제는 시점과 무관하게 항상 적용되는 시스템의 규칙·명세를 서술할 때 사용합니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "개발 로그에서 동사 <code>revoke</code>의 의미로 가장 적절한 것은?",
    "choices": [
      "메모리를 새로 할당하다",
      "권한이나 토큰을 취소·회수하다",
      "파일 끝에 내용을 덧붙이다",
      "네트워크 주소를 변환하다"
    ],
    "answer": 1,
    "okMsg": "revoke는 발급된 인증 토큰, 세션, 접근 권한 등을 취소·무효화할 때 쓰는 단골 동사입니다!",
    "explanationHtml": "<code>revoke</code>는 ‘(토큰·권한·인증서를) 취소·철회하다’를 뜻합니다. 할당은 <code>allocate</code>, 덧붙이기는 <code>append</code>입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "다음 중 <code>deprecate</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "새 기능을 정식으로 출시해 기본 옵션으로 설정하다",
      "구버전 사용을 비권장하고 향후 폐기 예정으로 표시하다",
      "서버의 CPU와 메모리 사용량을 절반 이하로 최적화하다",
      "데이터베이스의 백업 본을 다른 리전 서버로 복제하다"
    ],
    "answer": 1,
    "okMsg": "deprecated는 당장 에러가 안 나더라도 곧 사라질 구버전 기능이니 쓰지 말라는 경고입니다!",
    "explanationHtml": "<code>deprecate</code>는 ‘더 이상 사용을 권장하지 않으며 향후 버전에서 제거될 예정으로 표시하다’라는 뜻입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "다음 문장의 <code>will overwrite</code>가 전달하는 뉘앙스로 가장 알맞은 것은?<br><blockquote><code>Calling reset will overwrite the audit buffer.</code></blockquote>",
    "choices": [
      "리셋 호출 시 감사 버퍼가 덮어써지는 확정적 결과다",
      "과거에 리셋을 호출했을 때 감사 버퍼가 복구된 적이 있다",
      "감사 버퍼가 가득 차면 리셋 기능이 자동으로 비활성화된다",
      "리셋을 호출하더라도 감사 버퍼의 기존 데이터는 유지된다"
    ],
    "answer": 0,
    "okMsg": "기술 문서의 will은 특정 동작 실행 시 반드시 뒤따르는 결과·경고를 나타냅니다!",
    "explanationHtml": "<code>overwrite</code>는 ‘덮어쓰다’, 미래시제 <code>will</code>은 조건 실행 시 이어지는 확정적 결과를 경고합니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "다음 중 ‘작업 중단·종료·폐기’ 계열의 동사와 거리가 <strong>먼</strong> 것은?",
    "choices": [
      "terminate",
      "abort",
      "discard",
      "allocate"
    ],
    "answer": 3,
    "okMsg": "allocate는 메모리나 자원을 '할당하다'라는 생성 계열 동사입니다!",
    "explanationHtml": "<code>terminate</code>(종료하다), <code>abort</code>(강제 중단하다), <code>discard</code>(버리다)는 중단·폐기 계열이고, <code>allocate</code>는 자원 할당 동사입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "다음 개발 동작 설명에 해당하는 영문 동사를 순서대로 짝지은 것은?<br><blockquote>ㄱ. 버퍼에 쌓인 데이터를 출력/디스크로 밀어내 비우다<br>ㄴ. 기존 파일이나 리스트의 맨 뒤에 새 항목을 덧붙이다<br>ㄷ. 문자열이나 패킷의 구조를 문법에 따라 분석하다</blockquote>",
    "choices": [
      "ㄱ-append, ㄴ-flush, ㄷ-parse",
      "ㄱ-flush, ㄴ-append, ㄷ-parse",
      "ㄱ-parse, ㄴ-append, ㄷ-flush",
      "ㄱ-flush, ㄴ-parse, ㄷ-append"
    ],
    "answer": 1,
    "okMsg": "버퍼 비우기(flush) - 뒤에 덧붙이기(append) - 구문 분석하기(parse)!",
    "explanationHtml": "ㄱ은 <code>flush</code>, ㄴ은 <code>append</code>, ㄷ은 <code>parse</code>가 정확한 실무 동사입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "다음 두 로그 문장의 <strong>시제 차이</strong>를 올바르게 해석한 것은?<br><blockquote>(A) <code>The server cached the expired key at 00:01.</code><br>(B) <code>The server has already cached the expired key.</code></blockquote>",
    "choices": [
      "(A)는 현재도 캐시에 남아 있음을 강조하고, (B)는 과거 시점의 단순 기록이다",
      "(A)는 과거 시점의 사건 기록이고, (B)는 그 결과가 현재까지 유지됨을 뜻한다",
      "(A)는 앞으로 캐시될 예정임을 뜻하고, (B)는 캐시 기능 자체가 삭제되었음을 뜻한다",
      "(A)와 (B)는 시제 표기만 다를 뿐 시스템의 현재 캐시 상태를 동일하게 나타낸다"
    ],
    "answer": 1,
    "okMsg": "과거시제(cached)는 과거 사건 기록, 현재완료(has cached)는 과거에 캐시되어 지금도 그 상태임을 강조합니다!",
    "explanationHtml": "과거형은 특정 시각의 사실 기록이고, 현재완료(<code>has + p.p.</code>)는 과거 동작의 결과가 현재 시스템 상태에 여전히 남아 있음을 강조합니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "다음 보기 중 영문 로그와 해석의 짝이 <strong>옳은 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>The parser resolves the host name.</code> → 파서가 호스트 이름을 해석(변환)한다.<br>ㄴ. <code>The client discards duplicate packets.</code> → 클라이언트가 중복 패킷을 영구 저장한다.<br>ㄷ. <code>The auditor has locked the buffer.</code> → 감사관이 버퍼를 잠가 지금도 잠긴 상태다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 2,
    "okMsg": "ㄱ과 ㄷ이 참! ㄴ의 discard는 영구 저장이 아니라 '버리다/폐기하다'입니다!",
    "explanationHtml": "ㄱ: <code>resolve</code>는 DNS/이름 해석·해결(참). ㄴ: <code>discard</code>는 버리다(거짓). ㄷ: 현재완료 <code>has locked</code>는 잠금이 현재까지 유지됨을 뜻함(참)."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "장애 대응 중 <em>“코어 데몬이 4.2 빌드부터 구형 키를 폐기 예정 처리해 지금까지 유지 중이다”</em>라는 상황을 가장 정확하게 표현한 영문 문장은?",
    "choices": [
      "The core daemon will deprecate the legacy key in build 4.2.",
      "The core daemon deprecated the legacy key next week.",
      "The core daemon has deprecated the legacy key since build 4.2.",
      "The core daemon is overwriting the legacy key since build 4.2."
    ],
    "answer": 2,
    "okMsg": "since + 과거 시점과 함께 현재까지 이어지는 상태를 나타낼 때는 현재완료(has deprecated)를 씁니다!",
    "explanationHtml": "과거 특정 시점(<code>since build 4.2</code>)부터 현재까지 지속되는 상태는 현재완료 <code>has deprecated</code>로 표현해야 정확합니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "다음 영문 경고문에서 <strong>시제와 동사 의미의 조합</strong>으로 인해 개발자가 즉시 취해야 할 가장 적절한 조치는?<br><blockquote><code>This migration tool has already initialized the schema, and running it again will overwrite existing records.</code></blockquote>",
    "choices": [
      "스키마가 아직 초기화되지 않았으므로 도구를 한 번 더 실행해 초기화를 완료한다",
      "이미 초기화가 끝났고 재실행 시 기존 레코드가 덮어써지므로 실행을 중단한다",
      "기존 레코드가 자동으로 백업된 뒤 새 레코드가 끝에 덧붙여지므로 안심하고 재실행한다",
      "도구가 폐기 예정 상태라 스키마 초기화 자체가 무시되므로 로그만 정리하고 끝낸다"
    ],
    "answer": 1,
    "okMsg": "has already initialized(이미 초기화 완료) + will overwrite(재실행 시 덮어쓰기 경고)이므로 재실행을 멈춰야 합니다!",
    "explanationHtml": "앞절의 현재완료는 이미 초기화가 완료된 현재 상태를, 뒷절의 <code>will overwrite</code>는 재실행 시 기존 데이터가 덮어써지는 확정적 위험을 경고합니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>initialize</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "네트워크로 전송하다",
      "영구 삭제하다",
      "초기화하다",
      "압축 해제하다"
    ],
    "answer": 2,
    "okMsg": "initialize = '초기화하다'!",
    "explanationHtml": "개발 문서에서 <code>initialize</code>는 ‘초기화하다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>allocate</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "구문을 분석하다",
      "일반적으로 프로세스를 중단하다",
      "권한을 회수하다",
      "메모리·자원을 할당하다"
    ],
    "answer": 3,
    "okMsg": "allocate = '메모리·자원을 할당하다'!",
    "explanationHtml": "개발 문서에서 <code>allocate</code>는 ‘메모리·자원을 할당하다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>validate</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "기존 파일을 덮어쓰다",
      "캐시를 비우다",
      "끝에 덧붙이다",
      "유효성을 검증하다"
    ],
    "answer": 3,
    "okMsg": "validate = '유효성을 검증하다'!",
    "explanationHtml": "개발 문서에서 <code>validate</code>는 ‘유효성을 검증하다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>overwrite</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "메모리를 할당하다",
      "기존 내용을 덮어쓰다",
      "작업을 중단하다",
      "주소를 해석하다"
    ],
    "answer": 1,
    "okMsg": "overwrite = '기존 내용을 덮어쓰다'!",
    "explanationHtml": "개발 문서에서 <code>overwrite</code>는 ‘기존 내용을 덮어쓰다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>append</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "권한을 취소하다",
      "버퍼를 비우다",
      "끝에 덧붙이다",
      "데이터를 폐기하다"
    ],
    "answer": 2,
    "okMsg": "append = '끝에 덧붙이다'!",
    "explanationHtml": "개발 문서에서 <code>append</code>는 ‘끝에 덧붙이다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>flush</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "호스트를 차단하다",
      "토큰을 암호화하다",
      "버퍼를 비워 출력/디스크로 밀어내다",
      "새 객체를 생성하다"
    ],
    "answer": 2,
    "okMsg": "flush = '버퍼를 비워 출력/디스크로 밀어내다'!",
    "explanationHtml": "개발 문서에서 <code>flush</code>는 ‘버퍼를 비워 출력/디스크로 밀어내다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>terminate</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "데이터를 이관하다",
      "유효성을 검증하다",
      "프로세스를 종료하다",
      "메모리를 예약하다"
    ],
    "answer": 2,
    "okMsg": "terminate = '프로세스를 종료하다'!",
    "explanationHtml": "개발 문서에서 <code>terminate</code>는 ‘프로세스를 종료하다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>discard</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "스키마를 초기화하다",
      "데이터를 버리다·폐기하다",
      "패킷을 복제하다",
      "지연을 측정하다"
    ],
    "answer": 1,
    "okMsg": "discard = '데이터를 버리다·폐기하다'!",
    "explanationHtml": "개발 문서에서 <code>discard</code>는 ‘데이터를 버리다·폐기하다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>migrate</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "권한을 거부하다",
      "예외를 던지다",
      "문자열을 자르다",
      "데이터·시스템을 이관하다"
    ],
    "answer": 3,
    "okMsg": "migrate = '데이터·시스템을 이관하다'!",
    "explanationHtml": "개발 문서에서 <code>migrate</code>는 ‘데이터·시스템을 이관하다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 하",
    "stemHtml": "영문 기술 문서와 로그에서 동사 <code>resolve</code>의 실무적 의미로 가장 알맞은 것은?",
    "choices": [
      "파일을 삭제하다",
      "버퍼를 덮어쓰다",
      "주소·이름을 해석하거나 문제를 해결하다",
      "스레드를 잠그다"
    ],
    "answer": 2,
    "okMsg": "resolve = '주소·이름을 해석하거나 문제를 해결하다'!",
    "explanationHtml": "개발 문서에서 <code>resolve</code>는 ‘주소·이름을 해석하거나 문제를 해결하다’라는 뜻으로 자주 쓰입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "시제 감각상 <code>The worker has already revoked the token.</code>이 전달하는 현재 상태는?",
    "choices": [
      "토큰이 매시간 정각마다 반복적으로 재발급된다",
      "토큰이 취소되기 직전이라 지금은 아직 유효하다",
      "토큰이 내일 오전 정기 점검 때 취소될 예정이다",
      "토큰이 이미 취소되어 현재도 무효 상태다"
    ],
    "answer": 3,
    "okMsg": "현재완료(has revoked)는 과거 동작이 현재 상태까지 이어짐을 강조합니다!",
    "explanationHtml": "<code>has already + p.p.</code>는 이미 완료되어 현재도 그 상태임을 뜻합니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "로그 <code>The daemon crashed at 02:14:09.</code>에 단순 과거시제를 쓴 이유는?",
    "choices": [
      "특정 과거 시각에 발생해 끝난 사건 기록이기 때문이다",
      "항상 성립하는 시스템 기본 동작 규칙이기 때문이다",
      "앞으로 발생할 확정적 오류 경고를 예고하기 때문이다",
      "현재 시점까지도 충돌이 무한 반복 중임을 강조하기 때문이다"
    ],
    "answer": 0,
    "okMsg": "타임스탬프와 함께 쓰이는 과거형은 특정 시점의 로그 사건 기록입니다!",
    "explanationHtml": "특정 시각(<code>at 02:14:09</code>)의 로그는 단순 과거시제를 씁니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "문서 경고 <code>Running flush will discard uncommitted writes.</code>에서 <code>will</code>의 기능은?",
    "choices": [
      "이미 버퍼가 깨끗하게 비워져 있음을 보고한다",
      "과거 실행에서 발생했던 일회성 오류를 회상한다",
      "실행 시 반드시 뒤따르는 확정적 결과를 경고한다",
      "사용자의 선택적 희망 사항을 정중하게 확인한다"
    ],
    "answer": 2,
    "okMsg": "기술 문서의 will은 특정 동작 실행 시 발생하는 확정적 결과·경고입니다!",
    "explanationHtml": "<code>will discard</code>는 실행 시 미커밋 쓰기가 버려지는 확정 결과를 경고합니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "다음 동사 그룹 중 <strong>‘중단·폐기·회수’</strong> 계열로만 묶인 것은?",
    "choices": [
      "allocate, initialize, generate, create",
      "append, migrate, cache, instantiate",
      "abort, revoke, terminate, discard",
      "validate, parse, verify, resolve"
    ],
    "answer": 2,
    "okMsg": "abort(중단), revoke(회수), terminate(종료), discard(폐기)가 중단·폐기 계열입니다!",
    "explanationHtml": "나머지는 각각 생성, 검증, 변경·이관 계열입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "빈칸 ㄱ, ㄴ에 알맞은 동사 짝은?<br><blockquote>ㄱ. <code>The DNS client ( ㄱ ) the domain name.</code><br>ㄴ. <code>The logger ( ㄴ ) new lines to the file.</code></blockquote>",
    "choices": [
      "ㄱ-revokes, ㄴ-allocates",
      "ㄱ-resolves, ㄴ-appends",
      "ㄱ-terminates, ㄴ-parses",
      "ㄱ-appends, ㄴ-resolves"
    ],
    "answer": 1,
    "okMsg": "도메인 해석(resolves) / 파일 끝에 줄 추가(appends)!",
    "explanationHtml": "DNS 해석은 <code>resolve</code>, 파일 끝에 덧붙이기는 <code>append</code>입니다."
  },
  {
    "source": "EP.02 중",
    "stemHtml": "문장 <code>The service validates every signature before forwarding.</code>의 시제 의미는?",
    "choices": [
      "다음 메이저 버전부터 새로 도입될 미래 기능이다",
      "어젯밤 딱 한 번 실행되고 종료된 임시 작업이다",
      "이미 폐기되어 더 이상 실행되지 않는 구버전 규칙이다",
      "시점과 무관하게 항상 적용되는 동작 규칙이다"
    ],
    "answer": 3,
    "okMsg": "기술 문서의 현재시제는 항상 성립하는 스펙·규칙을 나타냅니다!",
    "explanationHtml": "현재시제 <code>validates</code>는 상시 규칙을 서술합니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "다음 문장의 시제 오류를 고친 것으로 가장 알맞은 것은?<br><blockquote><code>The server deprecated the v1 key since March 2024.</code></blockquote>",
    "choices": [
      "deprecated를 allocates로 바꾸어 키 할당 의미로 고친다",
      "since를 will로 바꾸어 미래 시제 문장으로 통일한다",
      "deprecated를 has deprecated로 고쳐 현재 지속을 맞춘다",
      "March 2024를 at runtime으로 바꾸어 시점을 지운다"
    ],
    "answer": 2,
    "okMsg": "since + 과거 시점은 현재완료(has deprecated)와 짝을 이뤄야 합니다!",
    "explanationHtml": "<code>since March 2024</code>는 과거부터 현재까지 지속이므로 현재완료가 맞습니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "다음 두 경고문을 비교했을 때 <strong>지금 당장 실행해도 안전하지 않은(데이터 손실 위험이 있는)</strong> 조치는?<br><blockquote><code>The tool has already migrated the table. Running it again will overwrite live rows.</code></blockquote>",
    "choices": [
      "이관 도구를 한 번 더 재실행하는 것",
      "재실행을 멈추고 이관 완료 로그를 확인하는 것",
      "현재 테이블 상태를 읽기 전용으로 점검하는 것",
      "라이브 행 백업 여부를 먼저 확인하는 것"
    ],
    "answer": 0,
    "okMsg": "이미 이관 완료(has migrated) + 재실행 시 덮어쓰기(will overwrite) 경고입니다!",
    "explanationHtml": "재실행하면 <code>will overwrite live rows</code>로 라이브 데이터가 손실됩니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "다음 문장에서 <strong>과거에 시작되어 지금도 메모리를 점유 중인 상태</strong>를 가장 정확히 표현한 것은?",
    "choices": [
      "The worker has allocated 2GB since startup and has not freed it yet.",
      "The worker will allocate 2GB when the next batch arrives.",
      "The worker allocated 2GB yesterday and freed it immediately in production.",
      "The worker allocates 2GB whenever a user clicks reset."
    ],
    "answer": 0,
    "okMsg": "has allocated ... and has not freed it yet(현재완료)이 현재 점유 상태를 나타냅니다!",
    "explanationHtml": "현재완료는 과거 동작의 결과가 지금 이 순간까지 남아 있음을 강조합니다."
  },
  {
    "source": "EP.02 상",
    "stemHtml": "다음 로그 3줄을 보고 현재 시스템 상태를 가장 정확히 진단한 것은?<br><blockquote><code>1. Config initialized at 01:00.<br>2. Admin has revoked key-A.<br>3. Calling sync will flush the queue.</code></blockquote>",
    "choices": [
      "key-A는 아직 유효하며 1시에 대기 큐가 이미 비워졌다",
      "key-A가 곧 취소될 예정이며 sync는 기존 큐를 보존한다",
      "1시에 초기화됐고 key-A는 무효며 sync 시 큐가 비워진다",
      "설정이 아직 초기화되지 않아 sync를 호출해야 초기화된다"
    ],
    "answer": 2,
    "okMsg": "과거(초기화됨) + 현재완료(현재 무효) + 미래(호출 시 비워짐) 3대 시제의 정확한 조합입니다!",
    "explanationHtml": "세 시제의 상태 차이를 모두 정확히 읽은 1번이 정답입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "영문 기술 문서나 시스템 로그에서 <code>by ~</code> 없는 <strong>수동태</strong>가 자주 쓰이는 가장 큰 이유는?",
    "choices": [
      "영어 문법상 주어가 사물일 때는 능동태를 쓸 수 없기 때문이다",
      "행위자보다 처리 대상 데이터나 시스템 상태가 중요하기 때문이다",
      "수동태를 쓰면 기술 문장의 길이가 항상 절반 이하로 줄기 때문이다",
      "컴퓨터 로그에는 과거시제 능동 동사를 직접 표기할 수 없기 때문이다"
    ],
    "answer": 1,
    "okMsg": "기술 문서에서는 '누가 했는가'보다 '어떤 객체·데이터가 어떻게 처리되는가'가 핵심입니다!",
    "explanationHtml": "기술 영어에서는 행위자가 뻔하거나 중요하지 않은 경우가 많아 처리 대상(버퍼, 메모리, 토큰 등)을 주어로 세우는 수동태를 선호합니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "다음 문장의 가장 자연스러운 해석은?<br><blockquote><code>Allocated memory must be freed after use.</code></blockquote>",
    "choices": [
      "할당된 메모리는 사용 후 반드시 해제되어야 한다",
      "할당된 메모리가 스스로 다른 프로세스를 해제했다",
      "사용자는 메모리 할당 전 반드시 버퍼를 잠가야 한다",
      "할당된 메모리는 사용 후에도 자동으로 유지된다"
    ],
    "answer": 0,
    "okMsg": "must be + 과거분사(freed)는 '~되어야 한다'라는 의무 수동태입니다!",
    "explanationHtml": "<code>must be freed</code>는 조동사 + 수동태 구조로 ‘반드시 해제되어야 한다’는 스펙 의무를 뜻합니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "다음 중 <strong>현재완료 수동태(<code>has/have been + p.p.</code>)</strong>가 올바르게 쓰인 문장은?",
    "choices": [
      "The token was modified at midnight.",
      "The routing table has been altered.",
      "The server has altered the routing table.",
      "The routing table is altering right now."
    ],
    "answer": 1,
    "okMsg": "has been + altered(과거분사)가 현재완료 수동태입니다!",
    "explanationHtml": "<code>has been altered</code>가 현재완료 수동태입니다. 3번 <code>has altered</code>는 현재완료 능동태입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "다음 로그 문장에서 <strong>행위자(동작을 수행한 주체)</strong>는 무엇인가?<br><blockquote><code>The filter rule was updated by Babel-Link Core Service at 00:01:28.</code></blockquote>",
    "choices": [
      "The filter rule",
      "was updated",
      "Babel-Link Core Service",
      "00:01:28"
    ],
    "answer": 2,
    "okMsg": "수동태 문장에서 실제 동작을 수행한 주체는 전치사 by 뒤에 위치합니다!",
    "explanationHtml": "<code>The filter rule</code>은 업데이트를 당한 대상이고, 실제 업데이트를 수행한 행위자는 <code>by</code> 뒤의 <code>Babel-Link Core Service</code>입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "다음 중 <strong>수동태가 아닌(능동태)</strong> 문장은?",
    "choices": [
      "The request was rejected.",
      "Sensitive keys must not be logged.",
      "The audit buffer is initialized at startup.",
      "The server rejected the invalid request."
    ],
    "answer": 3,
    "okMsg": "The server rejected ~는 be동사 없이 동사 과거형만 쓰인 능동태입니다!",
    "explanationHtml": "수동태는 반드시 <code>be + 과거분사</code> 형태를 갖습니다. 4번은 <code>be</code>동사가 없는 과거 능동태입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "다음 수동태 형태와 그 의미/용도를 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>is initialized</code> — (가)<br>ㄴ. <code>has been altered</code> — (나)<br>ㄷ. <code>must not be logged</code> — (다)</blockquote>",
    "choices": [
      "ㄱ-금지 규칙, ㄴ-현재 상태 유지, ㄷ-상시 동작",
      "ㄱ-상시 동작, ㄴ-금지 규칙, ㄷ-현재 상태 유지",
      "ㄱ-상시 동작, ㄴ-현재 상태 유지, ㄷ-금지 규칙",
      "ㄱ-현재 상태 유지, ㄴ-상시 동작, ㄷ-금지 규칙"
    ],
    "answer": 2,
    "okMsg": "현재 수동태(상시 동작) - 현재완료 수동태(변조되어 지금도 그 상태) - must not be p.p.(금지 규칙)!",
    "explanationHtml": "ㄱ은 상시 동작(현재 수동), ㄴ은 과거에 변조되어 현재까지 유지되는 상태(현재완료 수동), ㄷ은 금지 의무(조동사 수동)입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "능동태 문장 <code>The parser ignores empty lines.</code>를 기술 문서 스타일의 <strong>수동태</strong>로 바르게 전환한 것은?",
    "choices": [
      "Empty lines are ignored by the parser.",
      "Empty lines ignored the parser.",
      "Empty lines were ignoring by the parser.",
      "Empty lines have ignoring the parser."
    ],
    "answer": 0,
    "okMsg": "목적어(Empty lines)가 복수이고 현재시제이므로 are + ignored가 됩니다!",
    "explanationHtml": "현재시제 + 복수 주어(<code>Empty lines</code>)이므로 <code>are ignored</code>로 전환해야 합니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "다음 보기 중 문법과 해석이 <strong>옳은 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>The file was deleted.</code> → 그 파일이 삭제되었다.<br>ㄴ. <code>The file deleted.</code> → 그 파일이 삭제되었다.<br>ㄷ. <code>The cache can be cleared manually.</code> → 캐시는 수동으로 비워질 수 있다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 2,
    "okMsg": "ㄱ과 ㄷ이 참! ㄴ처럼 be동사를 빼면 '파일이 (무언가를) 삭제했다'는 어색한 능동태가 됩니다!",
    "explanationHtml": "<code>delete</code>는 목적어가 필요한 타동사이므로 사물(<code>The file</code>)이 주어일 때는 <code>was deleted</code>처럼 수동태로 써야 합니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "다음 보안 감사 로그 문장에는 수동태 문법 오류가 1곳 숨어 있다. 올바르게 수정한 것은?<br><blockquote><code>All user passwords must encrypted before they are stored in the database.</code></blockquote>",
    "choices": [
      "must encrypted를 must be encrypted로 고친다",
      "are stored를 storing으로 고쳐 능동태 형태로 바꾼다",
      "before를 전치사 by로 바꾸어 암호화 행위자를 명시한다",
      "All user passwords를 단수형으로 바꾸고 must를 삭제한다"
    ],
    "answer": 0,
    "okMsg": "조동사(must) 뒤에 수동태를 만들 때는 반드시 be를 넣어 must be + p.p. 형태로 써야 합니다!",
    "explanationHtml": "조동사 뒤에는 동사원형이 와야 하므로 수동태는 <code>must be encrypted</code>가 되어야 합니다. <code>be</code>를 빠뜨리는 것은 토익 500대 영작의 대표적 실수입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "다음 두 문장을 비교했을 때, 장애 조사 보고서에서 <strong>(B) 문장이 (A)보다 더 강력한 증거가 되는 이유</strong>는?<br><blockquote>(A) <code>The routing table was altered at 00:01:30.</code><br>(B) <code>The routing table has been altered by an external proxy since 00:01:30.</code></blockquote>",
    "choices": [
      "(B)는 변조가 이미 자동 복구되어 현재는 안전함을 보장하기 때문이다",
      "(B)는 행위자(by ~)와 현재까지 변조 상태가 지속됨을 함께 밝히기 때문이다",
      "(B)는 수동태가 아닌 능동태로 쓰여 보고서 문장이 훨씬 간결하기 때문이다",
      "(A)는 과거 시점을 알 수 없지만 (B)는 향후 예정된 패치를 설명하기 때문이다"
    ],
    "answer": 1,
    "okMsg": "현재완료 수동태(has been altered)로 현재 지속 상태를, by an external proxy로 행위자까지 특정했기 때문입니다!",
    "explanationHtml": "(A)는 과거 사건 기록만 남기지만, (B)는 <code>has been altered</code>(지금도 변조 상태)와 <code>by an external proxy</code>(행위자 명시)를 동시에 전달합니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "수동태 문장 <code>The buffer is flushed every 10 seconds.</code>의 해석은?",
    "choices": [
      "버퍼는 10초 뒤에 새로 생성된다",
      "버퍼가 10초마다 서버를 종료한다",
      "버퍼가 10초 동안 잠긴다",
      "버퍼는 10초마다 비워진다"
    ],
    "answer": 3,
    "okMsg": "현재 수동태(is flushed)는 상시 반복 동작입니다.",
    "explanationHtml": "현재 수동태(is flushed)는 상시 반복 동작입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "수동태 문장 <code>The key was revoked by the admin.</code>에서 실제 행위자는?",
    "choices": [
      "was revoked",
      "the key",
      "the admin",
      "by"
    ],
    "answer": 2,
    "okMsg": "수동태 행위자는 by 뒤에 옵니다.",
    "explanationHtml": "수동태 행위자는 by 뒤에 옵니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "다음 중 조동사 수동태(<code>조동사 + be + p.p.</code>)로 올바른 형태는?",
    "choices": [
      "Tokens must be verify on every request.",
      "Tokens must verified.",
      "Tokens must be verified.",
      "Tokens must verifying."
    ],
    "answer": 2,
    "okMsg": "조동사 뒤 수동태는 반드시 be + p.p.입니다.",
    "explanationHtml": "조동사 뒤 수동태는 반드시 be + p.p.입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "<code>The schema has been updated.</code>의 정확한 시제·태는?",
    "choices": [
      "현재완료 수동태 (갱신되어 지금도 그 상태)",
      "단순 과거 능동태",
      "미래 진행 능동태",
      "현재 단순 능동태"
    ],
    "answer": 0,
    "okMsg": "has been + p.p.가 현재완료 수동태입니다.",
    "explanationHtml": "has been + p.p.가 현재완료 수동태입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "다음 중 <strong>능동태</strong> 문장은?",
    "choices": [
      "The header is modified.",
      "The header has been modified by default.",
      "The header was modified.",
      "The proxy modified the header."
    ],
    "answer": 3,
    "okMsg": "be동사 없이 주어(The proxy)가 직접 동작하는 능동태입니다.",
    "explanationHtml": "be동사 없이 주어(The proxy)가 직접 동작하는 능동태입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "<code>Raw passwords should not be stored in logs.</code>의 해석은?",
    "choices": [
      "보안 감사를 위해 원본 비밀번호를 반드시 로그에 저장해야 한다",
      "원본 비밀번호는 로그에 저장하지 않는 것이 권장된다",
      "원본 비밀번호가 이미 로그 파일에서 안전하게 복구되었다",
      "로그 시스템이 저장 시 비밀번호를 자동으로 암호화한다"
    ],
    "answer": 1,
    "okMsg": "should not be + p.p.는 비권장 수동태입니다.",
    "explanationHtml": "should not be + p.p.는 비권장 수동태입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "<code>The connection was dropped due to timeout.</code>에서 <code>by ~</code>가 생략된 이유는?",
    "choices": [
      "영어 문법상 timeout 앞에는 by를 쓸 수 없기 때문이다",
      "단순 과거시제 문장에서는 by를 생략해야 하기 때문이다",
      "연결이 스스로 자신을 끊어 낸 능동태 문장이기 때문이다",
      "행위자보다 연결이 끊긴 사건이 중요하기 때문이다"
    ],
    "answer": 3,
    "okMsg": "기술 로그는 행위자보다 처리 대상을 강조합니다.",
    "explanationHtml": "기술 로그는 행위자보다 처리 대상을 강조합니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "<code>All inputs are sanitized before parsing.</code>의 해석은?",
    "choices": [
      "모든 입력은 파싱 전에 정화(살균)된다",
      "파싱이 끝난 뒤에 입력이 모두 삭제된다",
      "들어온 입력 중 일부만 선택적으로 무시된다",
      "모든 입력이 파서 설정을 직접 수정한다"
    ],
    "answer": 0,
    "okMsg": "are sanitized는 현재 수동태 규칙입니다.",
    "explanationHtml": "are sanitized는 현재 수동태 규칙입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "<code>The memory can be freed manually.</code>의 해석은?",
    "choices": [
      "할당된 메모리가 자동으로 두 배 확장된다",
      "할당된 메모리는 절대 수동 해제할 수 없다",
      "메모리는 수동으로 해제될 수 있다",
      "메모리가 시스템 부팅 시 강제로 잠긴다"
    ],
    "answer": 2,
    "okMsg": "can be + p.p.는 가능 수동태입니다.",
    "explanationHtml": "can be + p.p.는 가능 수동태입니다."
  },
  {
    "source": "EP.03 하",
    "stemHtml": "<code>The packet was intercepted by a relay.</code>의 능동태 전환은?",
    "choices": [
      "The packet is intercepting a relay.",
      "A relay was intercepted the packet.",
      "The packet intercepted a relay.",
      "A relay intercepted the packet."
    ],
    "answer": 3,
    "okMsg": "by 뒤의 행위자(A relay)를 주어로 세우면 능동태가 됩니다.",
    "explanationHtml": "by 뒤의 행위자(A relay)를 주어로 세우면 능동태가 됩니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "능동태 <code>The gateway rejects invalid tokens.</code>를 수동태로 바꾼 것은?",
    "choices": [
      "Invalid tokens rejected the gateway.",
      "Invalid tokens is rejected by the gateway by default.",
      "Invalid tokens are rejected by the gateway.",
      "Invalid tokens are rejecting the gateway."
    ],
    "answer": 2,
    "okMsg": "복수 주어(Invalid tokens) + 현재시제이므로 are rejected가 맞습니다.",
    "explanationHtml": "복수 주어(Invalid tokens) + 현재시제이므로 are rejected가 맞습니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "다음 중 수동태 문법이 <strong>올바른 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>The file was encrypted.</code><br>ㄴ. <code>The file encrypted yesterday.</code><br>ㄷ. <code>The cache has been cleared.</code></blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ"
    ],
    "answer": 3,
    "okMsg": "사물 주어에 타동사 encrypt를 쓸 때는 was encrypted처럼 수동태가 필요합니다.",
    "explanationHtml": "사물 주어에 타동사 encrypt를 쓸 때는 was encrypted처럼 수동태가 필요합니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "<code>The audit log was altered.</code> vs <code>The audit log has been altered.</code>의 차이는?",
    "choices": [
      "전자는 미래의 변경 예고, 후자는 단순 과거 완료다",
      "두 문장은 시제와 현재 상태 뉘앙스가 완전히 같다",
      "전자는 행위자 중심 능동태, 후자는 대상 중심 수동태다",
      "전자는 과거 기록, 후자는 지금도 변조된 상태임을 뜻한다"
    ],
    "answer": 3,
    "okMsg": "현재완료 수동태(has been p.p.)는 현재까지 유지되는 상태를 강조합니다.",
    "explanationHtml": "현재완료 수동태(has been p.p.)는 현재까지 유지되는 상태를 강조합니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "빈칸에 알맞은 형태는?<br><blockquote><code>Sensitive fields must not ___ in error messages.</code></blockquote>",
    "choices": [
      "exposed",
      "to expose by default",
      "exposing",
      "be exposed"
    ],
    "answer": 3,
    "okMsg": "조동사 must not 뒤 수동태는 be + p.p.입니다.",
    "explanationHtml": "조동사 must not 뒤 수동태는 be + p.p.입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "다음 문장 <code>The job was aborted by the scheduler.</code>에서 동작을 당한 대상과 행위자는?",
    "choices": [
      "대상: The job / 행위자: 문장에 명시 없음",
      "대상: the scheduler / 행위자: The job",
      "대상: The job / 행위자: the scheduler",
      "대상: aborted / 행위자: The job(주어)"
    ],
    "answer": 2,
    "okMsg": "주어가 대상, by 뒤가 행위자입니다.",
    "explanationHtml": "주어가 대상, by 뒤가 행위자입니다."
  },
  {
    "source": "EP.03 중",
    "stemHtml": "기술 문서에서 <code>The port is bound at startup.</code>의 <code>bound</code> 원형과 뜻은?",
    "choices": [
      "bind — 포트가 시작 시 묶인다(할당된다)",
      "break — 포트가 시작 시 충돌해 끊긴다",
      "bounce — 포트가 재시작하며 튕겨 나간다",
      "build — 포트가 실행 전에 새로 빌드된다"
    ],
    "answer": 0,
    "okMsg": "bind의 과거분사가 bound입니다.",
    "explanationHtml": "bind의 과거분사가 bound입니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "문법 오류가 있는 곳을 바르게 고친 것은?<br><blockquote><code>All temporary files should deleted after the build finishes.</code></blockquote>",
    "choices": [
      "should deleted를 should be deleted로 고친다",
      "All temporary files를 단수형 명사로 바꾸어 맞춘다",
      "finishes를 과거형 finished로 고쳐 시제를 맞춘다",
      "접속사 after를 전치사 by로 고쳐 행위자를 나타낸다"
    ],
    "answer": 0,
    "okMsg": "조동사 뒤 수동태에는 반드시 be가 필요합니다.",
    "explanationHtml": "조동사 뒤 수동태에는 반드시 be가 필요합니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "문법 오류가 있는 곳을 바르게 고친 것은?<br><blockquote><code>The session token has altered by an unknown proxy since midnight.</code></blockquote>",
    "choices": [
      "since를 전치사 for로 고쳐 지속 기간을 나타낸다",
      "has altered를 has been altered로 고친다",
      "행위자 by를 도구 전치사 with로 고쳐 문맥을 맞춘다",
      "과거분사 altered를 현재분사 altering으로 고친다"
    ],
    "answer": 1,
    "okMsg": "토큰이 변조를 당하고 뒤에 by 행위자가 있으므로 has been altered여야 합니다.",
    "explanationHtml": "토큰이 변조를 당하고 뒤에 by 행위자가 있으므로 has been altered여야 합니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "다음 감사 보고서 문장이 <strong>책임 소재를 특정할 수 있는 이유</strong>는?<br><blockquote><code>The whitelist rule was overwritten by service-account-04 at 03:12.</code></blockquote>",
    "choices": [
      "보안을 위해 행위자를 의도적으로 생략했기 때문이다",
      "by 뒤의 행위자(service-account-04)와 시각이 명시됐다",
      "수동태 대신 책임 주체가 드러나는 능동태로 쓰였기 때문이다",
      "현재완료 시제를 사용해 향후 덮어쓰기 동작을 예고했기 때문이다"
    ],
    "answer": 1,
    "okMsg": "by service-account-04로 행위자를 명시했습니다.",
    "explanationHtml": "by service-account-04로 행위자를 명시했습니다."
  },
  {
    "source": "EP.03 상",
    "stemHtml": "다음 두 문장의 의미 차이로 가장 정확한 것은?<br><blockquote>(A) <code>The server closed the socket.</code><br>(B) <code>The socket was closed.</code></blockquote>",
    "choices": [
      "(A)는 클라이언트가 닫았음을, (B)는 서버가 닫았음을 뜻한다",
      "(A)는 미래의 종료 예고이고, (B)는 항상 적용되는 규칙이다",
      "(A)는 서버를 행위자로 밝히고, (B)는 닫힌 사실만 알린다",
      "(A)는 소켓이 아직 열려 있고, (B)는 이미 닫혀 있음을 뜻한다"
    ],
    "answer": 2,
    "okMsg": "능동태는 행위자를 밝히고, by 없는 수동태는 결과 사실만 기술합니다.",
    "explanationHtml": "능동태는 행위자를 밝히고, by 없는 수동태는 결과 사실만 기술합니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "기술 문서에서 포트 번호(<code>port 8443</code>)나 운영체제 플랫폼(<code>Linux</code>) 앞에 가장 자연스럽게 붙는 전치사는?",
    "choices": [
      "in",
      "on",
      "at",
      "from"
    ],
    "answer": 1,
    "okMsg": "포트, 운영체제, 서버 등 플랫폼 표면 위에서 실행될 때는 on을 씁니다!",
    "explanationHtml": "<code>on port 8443</code>, <code>on Linux</code>, <code>on the server</code>처럼 서비스가 올라가 동작하는 기반 표면에는 <code>on</code>을 사용합니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "다음 문장에서 전치사 <code>via</code>의 의미로 가장 알맞은 것은?<br><blockquote><code>The payload is routed from Seoul to Zurich via relay-09.</code></blockquote>",
    "choices": [
      "relay-09를 제외하고",
      "relay-09를 경유하여",
      "relay-09의 내부에 저장되어",
      "relay-09가 종료된 이후에"
    ],
    "answer": 1,
    "okMsg": "via는 네트워크·데이터 흐름에서 '~을 경유하여/통하여'를 뜻합니다!",
    "explanationHtml": "<code>via</code>는 중간 지점이나 경로를 거친다는 뜻으로, <code>through</code>와 함께 네트워크 라우팅 로그에 자주 등장합니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "다음 중 정확한 시각·인덱스·실행 시점(핀포인트 좌표)을 나타낼 때 쓰는 <code>at</code>의 올바른 예시는?",
    "choices": [
      "at memory",
      "at runtime",
      "at AES-256",
      "at Linux"
    ],
    "answer": 1,
    "okMsg": "at runtime(실행 시점에), at index 0, at 00:01:25처럼 정확한 한 지점에는 at을 씁니다!",
    "explanationHtml": "<code>in memory</code>, <code>with AES-256</code>, <code>on Linux</code>가 올바르며, <code>at runtime</code>이 정확한 <code>at</code>의 용법입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "다음 문장에서 <code>within 50ms</code>의 정확한 의미는?<br><blockquote><code>The response must arrive within 50ms.</code></blockquote>",
    "choices": [
      "정확히 50밀리초가 지난 뒤에",
      "50밀리초 이내에",
      "50밀리초마다 반복해서",
      "50밀리초를 초과하여"
    ],
    "answer": 1,
    "okMsg": "within은 시간이나 거리의 허용 범위 '이내에'를 뜻합니다!",
    "explanationHtml": "<code>within + 시간/거리</code>는 ‘그 범위 안쪽에(이내에)’라는 뜻입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "다음 중 ‘~없이’라는 부재의 의미를 전달해 보안·예외 조건에서 자주 쓰이는 전치사는?",
    "choices": [
      "with",
      "within",
      "without",
      "through"
    ],
    "answer": 2,
    "okMsg": "without modification(수정 없이), without authentication(인증 없이)처럼 부재를 나타냅니다!",
    "explanationHtml": "<code>without</code>은 ‘~없이’를 뜻하며, 보안 명세에서 누락·무단 접근 조건을 기술할 때 핵심이 됩니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "다음 빈칸 ㄱ, ㄴ, ㄷ에 들어갈 전치사를 순서대로 올바르게 짝지은 것은?<br><blockquote><code>The header is signed ( ㄱ ) key-A, verified ( ㄴ ) gateway-B, and cached ( ㄷ ) memory.</code></blockquote>",
    "choices": [
      "ㄱ-by, ㄴ-with, ㄷ-on",
      "ㄱ-with, ㄴ-by, ㄷ-in",
      "ㄱ-in, ㄴ-by, ㄷ-with",
      "ㄱ-with, ㄴ-in, ㄷ-on"
    ],
    "answer": 1,
    "okMsg": "도구(with key-A) - 행위자(by gateway-B) - 공간 내부(in memory)!",
    "explanationHtml": "서명 도구에는 <code>with</code>, 검증 행위자에는 <code>by</code>, 메모리 공간 내부에는 <code>in</code>이 정확합니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "다음 보기 중 전치사 사용이 <strong>자연스럽고 올바른 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>The bug occurs at index 0.</code><br>ㄴ. <code>The certificate expires on March 12.</code><br>ㄷ. <code>Data flows to Seoul from Zurich.</code> (취리히에서 서울로 이동)</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 3,
    "okMsg": "ㄱ(정확한 인덱스 at), ㄴ(특정 날짜 on), ㄷ(from 출발지 + to 도착지는 어순이 바뀌어도 뜻이 유지됨) 모두 옳습니다!",
    "explanationHtml": "ㄱ·ㄴ은 표준 전치사 용법이며, ㄷ은 <code>from Zurich</code>(출발)과 <code>to Seoul</code>(도착)이므로 순서와 무관하게 ‘취리히에서 서울로’라는 뜻이 정확합니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "두 문장의 시간 표현 차이로 가장 알맞은 것은?<br><blockquote>(A) <code>Submit the patch by 09:00.</code><br>(B) <code>Submit the patch within 2 hours.</code></blockquote>",
    "choices": [
      "(A)는 소요 기간의 상한을 말하고, (B)는 특정 마감 시각을 말한다",
      "(A)는 9시 마감 시각까지를, (B)는 2시간 기간 이내를 말한다",
      "(A)는 9시 정각 이후를 뜻하고, (B)는 2시간 동안 계속 제출함을 뜻한다",
      "(A)와 (B) 모두 마감 제한 없이 자율적으로 제출해도 된다는 권고다"
    ],
    "answer": 1,
    "okMsg": "by + 시점(~까지 마감), within + 기간(~이내에)으로 구분합니다!",
    "explanationHtml": "<code>by</code> 뒤에는 특정 마감 시점(<code>09:00</code>), <code>within</code> 뒤에는 허용 기간·범위(<code>2 hours</code>)가 옵니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "다음 영문 문장에는 전치사 오용이 1곳 숨어 있다. 보안·기술 문맥에 맞게 올바르게 고친 것은?<br><blockquote><code>The session token was encrypted by AES-256 and sent without port 443.</code></blockquote>",
    "choices": [
      "without port 443을 on으로, by AES-256을 with로 고친다",
      "encrypted를 encrypting으로 바꾸고 by를 from으로 고쳐 출발지를 명시한다",
      "sent를 arrived로 바꾸고 without을 within으로 고쳐 제한 시간을 나타낸다",
      "AES-256 앞에 at을 붙이고 port 443 앞은 in으로 고쳐 내부 저장을 뜻하게 한다"
    ],
    "answer": 0,
    "okMsg": "암호화 알고리즘/도구는 with(with AES-256), 전송 포트는 on/over(on port 443)를 써야 문맥이 맞습니다!",
    "explanationHtml": "<code>without port 443</code>은 ‘443 포트 없이’라는 엉뚱한 뜻이 되므로 <code>on/over port 443</code>으로, 암호화 도구는 <code>with AES-256</code>으로 고쳐야 자연스럽습니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "다음 네트워크 정책 문장을 정확히 해석했을 때, <strong>스펙 위반(장애/보안 경고)</strong>에 해당하는 사례는?<br><blockquote><code>Internal packets must travel from Seoul to Zurich via authorized relays within 50ms without altering the header.</code></blockquote>",
    "choices": [
      "서울에서 출발해 승인된 중계기를 거쳐 32ms 만에 헤더 변경 없이 취리히에 도착했다",
      "서울에서 출발해 승인된 중계기를 거쳐 49ms 만에 원문 헤더 그대로 취리히에 도착했다",
      "서울에서 승인 중계기를 거쳐 18ms 만에 도착했으나 헤더 1바이트가 수정됐다",
      "서울에서 출발해 직통 경로로 12ms 만에 헤더 변경 없이 취리히에 도착했다"
    ],
    "answer": 2,
    "okMsg": "without altering the header(헤더 변경 없이) 조건을 어겼으므로 18ms 만에 도착했더라도 명백한 스펙 위반입니다!",
    "explanationHtml": "<code>within 50ms</code>는 만족했지만 <code>without altering the header</code>(헤더 수정 없이)를 위반했으므로 3번이 스펙 위반 사례입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>The app runs ___ Docker ___ Linux.</code> 빈칸에 알맞은 전치사 쌍은?",
    "choices": [
      "by / without",
      "on / in",
      "in / on",
      "at / via"
    ],
    "answer": 2,
    "okMsg": "컨테이너 내부(in Docker), OS 플랫폼 위(on Linux)입니다.",
    "explanationHtml": "컨테이너 내부(in Docker), OS 플랫폼 위(on Linux)입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>The error occurred ___ index 42 ___ runtime.</code> 빈칸에 알맞은 전치사 쌍은?",
    "choices": [
      "at / at",
      "via / within",
      "on / by",
      "in / on"
    ],
    "answer": 0,
    "okMsg": "정확한 지점·시점에는 at을 씁니다.",
    "explanationHtml": "정확한 지점·시점에는 at을 씁니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>Data is encrypted ___ AES-256.</code>에서 암호화 도구 앞에 쓰는 전치사는?",
    "choices": [
      "under",
      "at",
      "with",
      "from"
    ],
    "answer": 2,
    "okMsg": "도구·재료에는 with를 씁니다.",
    "explanationHtml": "도구·재료에는 with를 씁니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>The request is routed ___ a reverse proxy.</code>에서 ‘~을 경유해’를 뜻하는 전치사는?",
    "choices": [
      "at",
      "between",
      "without",
      "via"
    ],
    "answer": 3,
    "okMsg": "경유지는 via 또는 through를 씁니다.",
    "explanationHtml": "경유지는 via 또는 through를 씁니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>The response must arrive ___ 100ms.</code>에서 ‘100ms 이내에’를 뜻하는 전치사는?",
    "choices": [
      "by",
      "within",
      "on",
      "without"
    ],
    "answer": 1,
    "okMsg": "허용 기간·범위 이내는 within입니다.",
    "explanationHtml": "허용 기간·범위 이내는 within입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>Never deploy ___ running tests.</code>에서 ‘테스트 실행 없이’를 뜻하는 전치사는?",
    "choices": [
      "within",
      "with",
      "via",
      "without"
    ],
    "answer": 3,
    "okMsg": "부재(~없이)는 without입니다.",
    "explanationHtml": "부재(~없이)는 without입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>The certificate expires ___ June 30.</code>에서 특정 날짜 앞 전치사는?",
    "choices": [
      "by",
      "on",
      "at",
      "in"
    ],
    "answer": 1,
    "okMsg": "특정 날짜에는 on을 씁니다.",
    "explanationHtml": "특정 날짜에는 on을 씁니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>Tokens are stored ___ memory.</code>에서 공간 내부 전치사는?",
    "choices": [
      "in",
      "on",
      "at",
      "via"
    ],
    "answer": 0,
    "okMsg": "메모리·DB·헤더 내부는 in입니다.",
    "explanationHtml": "메모리·DB·헤더 내부는 in입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>Packets travel ___ Seoul ___ Tokyo.</code>에서 출발·도착 전치사 쌍은?",
    "choices": [
      "in / on",
      "from / to",
      "to / from",
      "with / by"
    ],
    "answer": 1,
    "okMsg": "출발지 from, 도착지 to입니다.",
    "explanationHtml": "출발지 from, 도착지 to입니다."
  },
  {
    "source": "EP.04 하",
    "stemHtml": "<code>Submit the report ___ 18:00.</code>에서 마감 시점(~까지)을 뜻하는 전치사는?",
    "choices": [
      "via",
      "within",
      "by",
      "without"
    ],
    "answer": 2,
    "okMsg": "특정 마감 시각 앞에는 by를 씁니다.",
    "explanationHtml": "특정 마감 시각 앞에는 by를 씁니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "빈칸 ㄱ, ㄴ, ㄷ에 알맞은 전치사는?<br><blockquote><code>Stored ( ㄱ ) Redis, served ( ㄴ ) port 6379, verified ( ㄷ ) auth-node.</code></blockquote>",
    "choices": [
      "ㄱ-on, ㄴ-in, ㄷ-with",
      "ㄱ-in, ㄴ-at, ㄷ-via",
      "ㄱ-at, ㄴ-on, ㄷ-by",
      "ㄱ-in, ㄴ-on, ㄷ-by"
    ],
    "answer": 3,
    "okMsg": "공간 내부 in, 포트 위 on, 행위자 by입니다.",
    "explanationHtml": "공간 내부 in, 포트 위 on, 행위자 by입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>by 5pm</code>과 <code>within 5 hours</code>의 차이로 옳은 것은?",
    "choices": [
      "둘 다 기준 시점보다 5시간 초과를 뜻한다",
      "둘 다 마감 없이 제출하는 선택 사항을 뜻한다",
      "by는 마감 시점, within은 허용 기간 이내다",
      "by는 허용 기간, within은 특정 마감 시각을 뜻한다"
    ],
    "answer": 2,
    "okMsg": "by + 시점, within + 기간입니다.",
    "explanationHtml": "by + 시점, within + 기간입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>signed with key-A</code>와 <code>signed by service-B</code>의 차이는?",
    "choices": [
      "둘 다 별도의 서명 없이 평문으로 전송됨을 뜻한다",
      "둘 다 패킷이 거쳐 가는 중간 경유지를 나타낸다",
      "with는 서명 도구(키), by는 서명 주체(서비스)다",
      "with는 서명 행위자, by는 암호화 도구를 나타낸다"
    ],
    "answer": 2,
    "okMsg": "도구는 with, 행위자는 by입니다.",
    "explanationHtml": "도구는 with, 행위자는 by입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "다음 중 전치사 사용이 <strong>어색한</strong> 표현은?",
    "choices": [
      "listening on port 8080",
      "failing at runtime",
      "stored on memory",
      "routed through relay-02"
    ],
    "answer": 2,
    "okMsg": "메모리 내부는 on memory가 아니라 in memory입니다.",
    "explanationHtml": "메모리 내부는 on memory가 아니라 in memory입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>The file was loaded into memory and written out of the buffer.</code>의 방향 해석은?",
    "choices": [
      "메모리와 버퍼 사이에서 전송이 영구 정지했다",
      "메모리 안으로 적재되고 버퍼 밖으로 빠져나갔다",
      "메모리를 경유해 버퍼 없이 바로 전송되었다",
      "메모리 밖으로 삭제되고 버퍼 안으로 새로 들어갔다"
    ],
    "answer": 1,
    "okMsg": "into(안으로 진입), out of(밖으로 이탈)입니다.",
    "explanationHtml": "into(안으로 진입), out of(밖으로 이탈)입니다."
  },
  {
    "source": "EP.04 중",
    "stemHtml": "<code>Latency stays between 2ms and 5ms.</code>의 의미는?",
    "choices": [
      "정상 구간을 벗어나 지연 시간이 5ms를 초과한다",
      "응답 속도가 빨라져 지연 시간이 2ms 미만이다",
      "지연 시간이 2ms와 5ms 사이로 유지된다",
      "지연 시간이 두 값의 합인 정확히 7ms다"
    ],
    "answer": 2,
    "okMsg": "between A and B는 A와 B 사이입니다.",
    "explanationHtml": "between A and B는 A와 B 사이입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "전치사 오용을 바르게 수정한 것은?<br><blockquote><code>The service listens in port 443 and must reply by 50ms.</code></blockquote>",
    "choices": [
      "50ms를 마감 시각 09:00으로 바꾸고 in port 표현은 그대로 둔다",
      "in port는 on port로, by 50ms는 within 50ms로 고친다",
      "in을 시각 전치사 at으로 바꾸고 by를 제외 전치사 without으로 고친다",
      "port 443을 내부 저장소인 memory로 바꾸어 전치사 in에 맞춘다"
    ],
    "answer": 1,
    "okMsg": "포트는 on, 기간 이내는 within이 정확합니다.",
    "explanationHtml": "포트는 on, 기간 이내는 within이 정확합니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "다음 보안 정책을 위반한 사례는?<br><blockquote><code>Keys must be sent via TLS on port 443 within 200ms without logging raw bytes.</code></blockquote>",
    "choices": [
      "TLS 443 포트로 150ms 만에 원본 로그 없이 안전하게 전송했다",
      "TLS 443 포트로 12ms 만에 평문 기록 없이 정상적으로 전송했다",
      "TLS 443 포트로 199ms 만에 원본 바이트 비노출로 전송했다",
      "TLS 443 포트로 80ms 만에 보냈으나 원본 바이트를 로깅했다"
    ],
    "answer": 3,
    "okMsg": "without logging raw bytes를 위반했습니다.",
    "explanationHtml": "without logging raw bytes를 위반했습니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "<code>Data flows into the queue from producers via TCP.</code>에서 출발지·목적지·수단은?",
    "choices": [
      "출발: TCP / 목적지: queue / 수단: producers",
      "출발: producers / 목적지: queue / 수단: TCP",
      "출발: queue / 목적지: producers / 수단: TCP",
      "출발: producers / 목적지: TCP / 수단: queue"
    ],
    "answer": 1,
    "okMsg": "from(출발), into(진입 목적지), via(수단·경로)입니다.",
    "explanationHtml": "from(출발), into(진입 목적지), via(수단·경로)입니다."
  },
  {
    "source": "EP.04 상",
    "stemHtml": "<code>Access is blocked without a token signed with key-A by auth-server.</code>가 허용하는 유일한 경우는?",
    "choices": [
      "key-A 서명 없이 auth-server가 직접 보낸 요청일 때",
      "auth-server가 key-A로 서명한 토큰이 있을 때",
      "서명이 없는 일반 토큰을 포트 443으로 보낼 때",
      "auth-server를 거치지 않고 key-A 값만 단독으로 보낼 때"
    ],
    "answer": 1,
    "okMsg": "without의 부정을 해소하려면 key-A(도구)로 auth-server(행위자)가 서명한 토큰이 필요합니다.",
    "explanationHtml": "without의 부정을 해소하려면 key-A(도구)로 auth-server(행위자)가 서명한 토큰이 필요합니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "RFC 2119 기준에서 <code>MUST</code>와 <strong>완전히 동일한 절대적 의무</strong>를 나타내는 조동사는?",
    "choices": [
      "MAY",
      "SHOULD",
      "SHALL",
      "MIGHT"
    ],
    "answer": 2,
    "okMsg": "기술 명세서와 계약서에서 SHALL은 미래형이 아니라 MUST와 동일한 절대 의무입니다!",
    "explanationHtml": "RFC 2119에서 <code>MUST</code>, <code>REQUIRED</code>, <code>SHALL</code>은 예외 없는 절대 요구사항을 뜻합니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "다음 RFC 문장의 강도와 해석으로 가장 알맞은 것은?<br><blockquote><code>Relay nodes MUST NOT modify signed headers.</code></blockquote>",
    "choices": [
      "중계 노드는 서명된 헤더를 선택적으로 수정할 수 있다",
      "중계 노드는 서명된 헤더를 절대 수정해서는 안 된다",
      "중계 노드는 서명된 헤더를 가급적 수정하지 않는 편이 좋다",
      "중계 노드는 서명된 헤더를 반드시 수정한 뒤 전달해야 한다"
    ],
    "answer": 1,
    "okMsg": "MUST NOT은 예외가 허용되지 않는 절대 금지입니다!",
    "explanationHtml": "<code>MUST NOT</code>(및 <code>SHALL NOT</code>)은 어떤 경우에도 위반할 수 없는 절대 금지를 의미합니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "RFC 2119에서 구현자가 원하면 적용해도 되고, 생략해도 스펙 위반이 아닌 <strong>완전 선택(허용)</strong> 키워드는?",
    "choices": [
      "SHALL",
      "MUST",
      "SHOULD",
      "MAY"
    ],
    "answer": 3,
    "okMsg": "MAY(및 OPTIONAL)는 구현자의 재량에 맡기는 선택 사항을 뜻합니다!",
    "explanationHtml": "<code>MAY</code>와 <code>OPTIONAL</code>은 구현 여부를 자유롭게 선택할 수 있는 항목을 표시합니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "다음 문장에서 <code>SHOULD</code>가 전달하는 실무적 의미로 가장 적절한 것은?<br><blockquote><code>Clients SHOULD validate server certificates.</code></blockquote>",
    "choices": [
      "검증 여부는 완전히 자유라 무시해도 문제가 없다",
      "타당한 예외가 없다면 따르는 것이 강력히 권장된다",
      "인증서 검증 기능은 구버전이라 향후 삭제될 예정이다",
      "서버가 클라이언트의 인증서를 강제로 폐기해야 한다"
    ],
    "answer": 1,
    "okMsg": "SHOULD(RECOMMENDED)는 타당한 이유와 영향 분석 없이는 반드시 따르는 것이 좋은 강력 권고입니다!",
    "explanationHtml": "<code>SHOULD</code>는 절대 의무(<code>MUST</code>)보다는 한 단계 낮지만, 정당한 사유 없이 무시해서는 안 되는 강력 권고를 뜻합니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "다음 중 RFC 2119의 <strong>요구 강도가 가장 약한 것에서 가장 강한 것</strong> 순서로 바르게 나열된 것은?",
    "choices": [
      "MAY → SHOULD → MUST",
      "MUST → SHOULD → MAY",
      "SHOULD → MAY → MUST",
      "MAY → MUST → SHOULD"
    ],
    "answer": 0,
    "okMsg": "선택(MAY) → 강력 권고(SHOULD) → 절대 의무(MUST) 순으로 강해집니다!",
    "explanationHtml": "RFC 2119 스펙 강도는 <code>MAY(선택) < SHOULD(강력 권고) < MUST/SHALL(절대 의무)</code> 순입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "다음 RFC 2119 키워드와 동의어 짝이 <strong>모두 올바르게</strong> 연결된 것은?<br><blockquote>ㄱ. <code>MUST</code> — (가)<br>ㄴ. <code>SHOULD</code> — (나)<br>ㄷ. <code>MAY</code> — (다)</blockquote>",
    "choices": [
      "ㄱ-OPTIONAL, ㄴ-REQUIRED, ㄷ-RECOMMENDED",
      "ㄱ-REQUIRED, ㄴ-RECOMMENDED, ㄷ-OPTIONAL",
      "ㄱ-RECOMMENDED, ㄴ-OPTIONAL, ㄷ-REQUIRED",
      "ㄱ-REQUIRED, ㄴ-OPTIONAL, ㄷ-RECOMMENDED"
    ],
    "answer": 1,
    "okMsg": "MUST = REQUIRED, SHOULD = RECOMMENDED, MAY = OPTIONAL!",
    "explanationHtml": "RFC 2119 표준 동의어 쌍은 <code>MUST=SHALL=REQUIRED</code>, <code>SHOULD=RECOMMENDED</code>, <code>MAY=OPTIONAL</code>입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "다음 보기 중 RFC 명세 해석이 <strong>옳은 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>The API SHALL return JSON.</code> → 이 API는 반드시 JSON을 반환해야 한다.<br>ㄴ. <code>Users SHOULD NOT share tokens.</code> → 사용자는 토큰을 공유하지 않는 것이 권장된다.<br>ㄷ. <code>Servers MAY compress payloads.</code> → 서버는 페이로드를 반드시 압축해야 한다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 2,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ의 MAY는 '반드시 압축'이 아니라 '압축할 수도 있다(선택)'입니다!",
    "explanationHtml": "ㄱ: <code>SHALL</code>은 절대 의무(참). ㄴ: <code>SHOULD NOT</code>은 비권장(참). ㄷ: <code>MAY</code>는 선택 허용이므로 거짓."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "다음 API 보안 명세를 한국어로 번역할 때, <strong>가장 심각한 오역(강도 왜곡)</strong>에 해당하는 것은?<br><blockquote><code>The gateway SHALL NOT store raw passwords in log files.</code></blockquote>",
    "choices": [
      "게이트웨이는 원본 비밀번호를 로그 파일에 절대 저장해서는 안 된다",
      "게이트웨이는 로그 파일에 평문 비밀번호를 저장하는 것이 금지된다",
      "게이트웨이는 원본 비밀번호를 로그 파일에 저장하지 않을 것이다",
      "게이트웨이는 어떤 경우에도 로그 파일에 원본 비밀번호를 기록하면 안 된다"
    ],
    "answer": 2,
    "okMsg": "SHALL NOT을 단순 미래('저장하지 않을 것이다')로 번역하면 절대 금지 의무가 사라지는 치명적 오역이 됩니다!",
    "explanationHtml": "명세서의 <code>SHALL NOT</code>은 단순 미래 예측이 아니라 <code>MUST NOT</code>과 같은 절대 금지 규칙입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "다음 프로토콜 명세를 만족하는 구현체 중 <strong>스펙을 위반한(불합격)</strong> 사례는?<br><blockquote><code>A server MUST validate the signature, SHOULD reject weak ciphers, and MAY cache the session key.</code></blockquote>",
    "choices": [
      "서명을 검증하고, 약한 암호를 거절하며, 세션 키를 캐시하지 않았다",
      "서명을 검증하고, 타당한 레거시 호환 사유를 문서화해 약한 암호를 일시 허용하며, 세션 키를 캐시했다",
      "약한 암호를 거절하고 세션 키를 캐시했으나, 성능 향상을 위해 서명 검증을 생략했다",
      "서명을 검증하고, 약한 암호를 거절하며, 세션 키를 메모리에 5분간 캐시했다"
    ],
    "answer": 2,
    "okMsg": "MUST validate(절대 의무)를 생략하면 다른 조건을 아무리 잘 지켜도 즉시 스펙 위반입니다!",
    "explanationHtml": "<code>MAY</code>는 생략 가능하고 <code>SHOULD</code>는 타당한 사유가 있을 때 예외가 가능하지만, <code>MUST</code>(서명 검증)는 어떤 이유로도 생략할 수 없습니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "다음 영문 계약·감사 공지문을 읽고, <strong>서울 지사가 반드시 지켜야 할 의무</strong>와 <strong>본사가 행사할 수 있는 재량</strong>을 바르게 짝지은 것은?<br><blockquote><code>All regional leads SHALL attend the review session. Any unverified claim MAY be dismissed without notice.</code></blockquote>",
    "choices": [
      "의무: 참석 여부는 자율 선택 / 재량: 검증되지 않은 주장은 반드시 기각됨",
      "의무: 모든 지역 리드 필수 참석 / 재량: 미검증 주장은 예고 없이 기각될 수 있음",
      "의무: 모든 지역 리드 참석 권장 / 재량: 미검증 주장은 사전 통보 필요",
      "의무: 검증된 주장만 참석 가능 / 재량: 지역 리드는 세션을 예고 없이 취소할 수 있음"
    ],
    "answer": 1,
    "okMsg": "SHALL attend(필수 참석 의무) + MAY be dismissed without notice(예고 없이 기각될 수 있는 재량)!",
    "explanationHtml": "첫 문장의 <code>SHALL</code>은 필수 참석 의무를, 둘째 문장의 <code>MAY be dismissed without notice</code>는 예고 없이 기각할 수 있는 재량(선택권)을 뜻합니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "RFC 2119에서 <code>MUST NOT</code>과 완전히 같은 강도의 절대 금지 표현은?",
    "choices": [
      "MIGHT NOT",
      "SHALL NOT",
      "SHOULD NOT",
      "MAY NOT"
    ],
    "answer": 1,
    "okMsg": "MUST NOT = SHALL NOT이 1등급 절대 금지입니다.",
    "explanationHtml": "MUST NOT = SHALL NOT이 1등급 절대 금지입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "RFC 2119에서 <code>OPTIONAL</code>과 동의어인 조동사는?",
    "choices": [
      "SHALL",
      "MUST",
      "SHOULD",
      "MAY"
    ],
    "answer": 3,
    "okMsg": "MAY = OPTIONAL(선택 허용)입니다.",
    "explanationHtml": "MAY = OPTIONAL(선택 허용)입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "RFC 2119에서 <code>RECOMMENDED</code>와 동의어인 조동사는?",
    "choices": [
      "SHALL",
      "MUST NOT",
      "SHOULD",
      "MAY"
    ],
    "answer": 2,
    "okMsg": "SHOULD = RECOMMENDED(강력 권고)입니다.",
    "explanationHtml": "SHOULD = RECOMMENDED(강력 권고)입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "<code>The client MUST verify the signature.</code>의 강도는?",
    "choices": [
      "절대 금지",
      "가벼운 권고",
      "단순 선택 사항",
      "예외 없는 절대 의무"
    ],
    "answer": 3,
    "okMsg": "MUST는 절대 의무입니다.",
    "explanationHtml": "MUST는 절대 의무입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "<code>Logs SHOULD NOT contain user emails.</code>의 강도는?",
    "choices": [
      "비권장(특별한 사유 없으면 금지)",
      "완전 자유 선택",
      "절대 의무",
      "미래 예측"
    ],
    "answer": 0,
    "okMsg": "SHOULD NOT = NOT RECOMMENDED입니다.",
    "explanationHtml": "SHOULD NOT = NOT RECOMMENDED입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "<code>Servers MAY support compression.</code>의 해석은?",
    "choices": [
      "서버는 응답 압축을 절대 지원해서는 안 된다",
      "서버는 압축을 선택적으로 지원할 수 있다",
      "서버는 향후 버전에서 압축을 지원하지 않을 것이다",
      "서버는 모든 응답에서 압축을 반드시 지원해야 한다"
    ],
    "answer": 1,
    "okMsg": "MAY는 구현자 재량의 선택 허용입니다.",
    "explanationHtml": "MAY는 구현자 재량의 선택 허용입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "계약서·명세서에서 <code>The vendor SHALL deliver source code.</code>의 뜻은?",
    "choices": [
      "공급사가 상황에 따라 소스코드를 인도할지도 모른다",
      "공급사는 소스코드를 반드시 인도해야 한다",
      "공급사는 원하지 않으면 소스코드를 인도하지 않아도 된다",
      "공급사가 이전 계약 단계에서 소스코드를 인도했다"
    ],
    "answer": 1,
    "okMsg": "명세서·계약서의 SHALL은 MUST와 같은 의무입니다.",
    "explanationHtml": "명세서·계약서의 SHALL은 MUST와 같은 의무입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "다음 중 요구 강도가 가장 강한 키워드는?",
    "choices": [
      "MAY",
      "REQUIRED",
      "OPTIONAL",
      "RECOMMENDED"
    ],
    "answer": 1,
    "okMsg": "REQUIRED = MUST = SHALL이 최상위 1등급입니다.",
    "explanationHtml": "REQUIRED = MUST = SHALL이 최상위 1등급입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "<code>MUST NOT</code>을 ‘가급적 하지 않는 것이 좋습니다’로 번역하면 생기는 문제는?",
    "choices": [
      "한국어 문법이 더 부드럽고 정확하게 바뀐다",
      "원문의 금지 강도와 아무런 의미 차이가 없다",
      "권장 사항을 절대 의무 수준으로 끌어올린다",
      "절대 금지를 단순 비권장으로 낮추는 오역이다"
    ],
    "answer": 3,
    "okMsg": "MUST NOT(절대 금지) ≠ SHOULD NOT(비권장)입니다.",
    "explanationHtml": "MUST NOT(절대 금지) ≠ SHOULD NOT(비권장)입니다."
  },
  {
    "source": "EP.05 하",
    "stemHtml": "다음 중 RFC 2119 표준 강도 키워드가 <strong>아닌</strong> 것은?",
    "choices": [
      "OPTIONAL",
      "SHOULD",
      "PROBABLY",
      "SHALL"
    ],
    "answer": 2,
    "okMsg": "PROBABLY는 RFC 2119 공식 키워드가 아닙니다.",
    "explanationHtml": "PROBABLY는 RFC 2119 공식 키워드가 아닙니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "강도 순서를 강한 것부터 약한 순으로 바르게 배열한 것은?",
    "choices": [
      "SHOULD → SHALL → MAY",
      "MAY → SHOULD → SHALL",
      "SHALL → MAY → SHOULD",
      "SHALL → SHOULD → MAY"
    ],
    "answer": 3,
    "okMsg": "절대 의무(SHALL) > 강력 권고(SHOULD) > 선택(MAY)입니다.",
    "explanationHtml": "절대 의무(SHALL) > 강력 권고(SHOULD) > 선택(MAY)입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "다음 중 <code>SHOULD</code> 조항을 따르지 않아도 스펙 위반이 되지 않는 경우는?",
    "choices": [
      "어떤 기술적 예외도 스펙상 절대 허용되지 않는다",
      "타당한 기술적 사유와 영향 분석이 검토된 예외일 때",
      "SHOULD는 MAY와 같은 뜻이라 자유롭게 생략할 때",
      "일정이 촉박해 개발자가 해당 문서를 건너뛸 때"
    ],
    "answer": 1,
    "okMsg": "SHOULD는 타당한 이유와 영향 이해가 전제된 예외만 허용합니다.",
    "explanationHtml": "SHOULD는 타당한 이유와 영향 이해가 전제된 예외만 허용합니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "다음 보기 중 해석이 <strong>옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>SHALL NOT</code> = 절대 금지<br>ㄴ. <code>REQUIRED</code> = 절대 의무<br>ㄷ. <code>MAY</code> = 강력 권고</blockquote>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ"
    ],
    "answer": 0,
    "okMsg": "MAY는 강력 권고가 아니라 완전 선택입니다.",
    "explanationHtml": "MAY는 강력 권고가 아니라 완전 선택입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "<code>Clients MUST send UTF-8 and MAY omit optional headers.</code>를 준수한 클라이언트는?",
    "choices": [
      "UTF-16으로 보내고 선택 헤더를 포함했다",
      "UTF-8로 보내고 선택 헤더를 생략했다",
      "인코딩 없이 빈 요청만 보냈다",
      "UTF-8 없이 선택 헤더만 보냈다"
    ],
    "answer": 1,
    "okMsg": "MUST는 필수, MAY는 생략 가능합니다.",
    "explanationHtml": "MUST는 필수, MAY는 생략 가능합니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "<code>Proxies SHOULD preserve timestamps.</code>의 가장 정확한 번역은?",
    "choices": [
      "프록시는 전달 전에 타임스탬프를 반드시 삭제해야 한다",
      "프록시는 타임스탬프를 보존하는 것이 강력히 권장된다",
      "프록시는 타임스탬프를 어떤 경우에도 보존하면 안 된다",
      "프록시는 타임스탬프를 보존할지 완전히 자유롭게 고른다"
    ],
    "answer": 1,
    "okMsg": "SHOULD는 강력 권고입니다.",
    "explanationHtml": "SHOULD는 강력 권고입니다."
  },
  {
    "source": "EP.05 중",
    "stemHtml": "영문 보안 가이드 <code>Debug endpoints MUST NOT be exposed in production.</code>의 의미는?",
    "choices": [
      "운영 환경에서도 디버그 엔드포인트를 열어 두는 것이 권장된다",
      "운영 환경에서 디버그 엔드포인트 노출은 팀별 선택 사항이다",
      "운영 환경에서 디버그 엔드포인트를 절대 노출하면 안 된다",
      "운영 환경으로 배포되면 디버그 엔드포인트가 자동으로 꺼진다"
    ],
    "answer": 2,
    "okMsg": "MUST NOT + 수동태 = 절대 금지입니다.",
    "explanationHtml": "MUST NOT + 수동태 = 절대 금지입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "다음 명세를 모두 준수한 서버 구현체는?<br><blockquote><code>Servers SHALL reject expired tokens, MUST NOT log raw keys, SHOULD enable TLS 1.3, and MAY cache metadata.</code></blockquote>",
    "choices": [
      "만료 토큰을 허용하고 원본 키 로깅은 막으며 TLS 1.3을 켰다",
      "메타데이터는 캐시했으나 만료 토큰 검증 로직을 생략했다",
      "만료 토큰을 거절하고 원본 키 미로깅, TLS 1.3을 켰다",
      "만료 토큰은 거절했으나 디버깅용 원본 키를 평문 로깅했다"
    ],
    "answer": 2,
    "okMsg": "SHALL과 MUST NOT은 필수, MAY(캐시)는 생략 가능합니다.",
    "explanationHtml": "SHALL과 MUST NOT은 필수, MAY(캐시)는 생략 가능합니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "번역기가 <code>The relay SHALL NOT modify signed bytes.</code>를 ‘중계기가 서명 바이트를 수정하지 않을 것입니다’로 번역했을 때의 치명적 문제는?",
    "choices": [
      "명세서의 현재 시제를 과거 시제로 바꾸어 타임라인을 왜곡했다",
      "수동태 문장을 능동태로 바꾸어 실제 행위자를 문장에서 숨겼다",
      "절대 금지를 단순 미래 예측으로 오역해 준수 의무를 지웠다",
      "권고 수준의 강도를 과도하게 높여 구현자를 불필요하게 제한했다"
    ],
    "answer": 2,
    "okMsg": "SHALL NOT은 미래 예측이 아니라 절대 금지입니다.",
    "explanationHtml": "SHALL NOT은 미래 예측이 아니라 절대 금지입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "다음 중 <strong>스펙 위반(불합격)</strong>에 해당하는 구현은?<br><blockquote><code>A client MUST retry on 503, SHOULD use jitter, and MUST NOT retry on 400.</code></blockquote>",
    "choices": [
      "503에서 지터와 함께 3회 재시도하고, 400에서는 재시도하지 않았다",
      "503에서 지터와 함께 재시도하고, 400에서는 즉시 중단했다",
      "503에서 지터 없이 3회 재시도하고, 400에서는 재시도하지 않았다",
      "503에서 지터와 함께 재시도하고, 400에서도 1회 재시도했다"
    ],
    "answer": 3,
    "okMsg": "MUST NOT retry on 400을 어겼으므로 1번이 명백한 위반입니다.",
    "explanationHtml": "MUST NOT retry on 400을 어겼으므로 1번이 명백한 위반입니다."
  },
  {
    "source": "EP.05 상",
    "stemHtml": "RFC 문서에서 <code>MAY</code>와 <code>SHOULD</code>를 구분해 설계해야 하는 가장 큰 이유는?",
    "choices": [
      "SHOULD는 다음 버전에서 폐기될 구버전 표현이기 때문이다",
      "단순 선택(MAY)과 리스크 검토가 필요한 권고(SHOULD)를 구분한다",
      "MAY는 보안 정책에만, SHOULD는 성능 튜닝에만 쓰는 규칙이다",
      "MAY가 SHOULD보다 계약상 더 강한 법적 구속력을 갖기 때문이다"
    ],
    "answer": 1,
    "okMsg": "두 등급의 예외 허용 기준이 명확히 다릅니다.",
    "explanationHtml": "두 등급의 예외 허용 기준이 명확히 다릅니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "다음 문장에서 진짜 <strong>주절의 본동사</strong>는 무엇인가?<br><blockquote><code>A proxy server that modifies signed headers breaks the security contract.</code></blockquote>",
    "choices": [
      "modifies",
      "signed",
      "breaks",
      "contract"
    ],
    "answer": 2,
    "okMsg": "that modifies signed headers는 A proxy server를 꾸미는 관계절이고, 본동사는 breaks입니다!",
    "explanationHtml": "<code>that modifies signed headers</code>를 괄호로 묶어 덜어내면 <code>A proxy server breaks the security contract.</code>가 남습니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "다음 문장에서 <code>where</code>가 꾸며 주는 선행사와 역할로 알맞은 것은?<br><blockquote><code>In an environment where automated filters rewrite metadata, errors occur.</code></blockquote>",
    "choices": [
      "주절 errors를 꾸미는 시간 접속사",
      "an environment를 꾸미는 관계부사",
      "동사 뒤 metadata를 꾸미는 목적격 대명사",
      "동사 rewrite를 꾸미는 비교 전치사"
    ],
    "answer": 1,
    "okMsg": "where는 환경·시스템·상황 같은 추상적 공간(an environment) 뒤에서 관계부사로 쓰입니다!",
    "explanationHtml": "기술 영어에서 <code>environment</code>, <code>system</code>, <code>state</code>, <code>case</code> 등 뒤에는 완전한 문장을 이끄는 관계부사 <code>where</code>가 자주 붙습니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "다음 중 <strong>콤마 + <code>which</code></strong>가 앞 문장 전체의 결과를 이어 주는 용법으로 올바르게 해석된 것은?<br><blockquote><code>The gateway drops the packet, which triggers an immediate alert.</code></blockquote>",
    "choices": [
      "게이트웨이가 패킷을 버리고, 그 결과가 즉각 경보를 유발한다",
      "경보를 유발하는 게이트웨이가 정상 패킷을 골라 보존한다",
      "게이트웨이는 즉각적인 경보가 울린 뒤에만 패킷을 버린다",
      "패킷을 버리는 조건이 충족될 때 게이트웨이가 기존 경보를 삭제한다"
    ],
    "answer": 0,
    "okMsg": "콤마 뒤의 which는 앞 문장 전체(게이트웨이가 패킷을 버리는 것)를 받아 결과를 이어 줍니다!",
    "explanationHtml": "계속적 용법의 <code>, which</code>는 앞 절 전체의 내용을 선행사로 받아 ‘그런데 그것은 ~한다’로 순차 해석하면 깔끔합니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "다음 문장에서 생략된 단어와 그 위치로 알맞은 것은?<br><blockquote><code>The token the Seoul module sent failed validation.</code></blockquote>",
    "choices": [
      "The token과 the Seoul 사이에 that(which)이 생략됨",
      "동사 sent와 failed 사이에 등위 접속사 and가 생략됨",
      "failed와 validation 사이에 방향 전치사 to가 생략됨",
      "주어 module과 동사 sent 사이에 수동태 was가 생략됨"
    ],
    "answer": 0,
    "okMsg": "명사(The token) + 명사(the Seoul module) + 동사(sent)가 연달아 나오면 목적격 관계대명사 that/which가 생략된 자리입니다!",
    "explanationHtml": "<code>The token [(that) the Seoul module sent] failed validation.</code> 구조로, 주어는 <code>The token</code>, 본동사는 <code>failed</code>입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "다음 중 기술 문서에서 사물 선행사 뒤의 관계절을 이끄는 말로 <strong>어색한(잘못된)</strong> 것은?",
    "choices": [
      "a function that returns null",
      "a module which handles auth",
      "a sandbox where network is disabled",
      "a buffer who stores raw bytes"
    ],
    "answer": 3,
    "okMsg": "who는 사람 선행사에만 쓰며, 버퍼 같은 사물에는 that 또는 which를 써야 합니다!",
    "explanationHtml": "<code>a buffer</code>는 사물이므로 <code>who</code>가 아니라 <code>that</code> 또는 <code>which</code>를 사용해야 합니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "다음 세 문장의 빈칸 ㄱ, ㄴ, ㄷ에 들어갈 관계사를 순서대로 짝지은 것은?<br><blockquote>ㄱ. <code>The service runs in a cluster ( ㄱ ) nodes share memory.</code><br>ㄴ. <code>The timeout occurred, ( ㄴ ) forced the client to retry.</code><br>ㄷ. <code>We fixed the bug ( ㄷ ) caused the crash.</code></blockquote>",
    "choices": [
      "ㄱ-which, ㄴ-where, ㄷ-that",
      "ㄱ-where, ㄴ-which, ㄷ-that",
      "ㄱ-where, ㄴ-that, ㄷ-which",
      "ㄱ-that, ㄴ-which, ㄷ-where"
    ],
    "answer": 1,
    "okMsg": "완전한 절이 오는 공간(where) - 콤마 뒤 앞절 수식(which, 콤마 뒤 that 불가!) - 주격 수식(that)!",
    "explanationHtml": "ㄱ은 뒤에 완전한 문장이 오므로 관계부사 <code>where</code>, ㄴ은 콤마 뒤 계속적 용법이므로 <code>which</code>(<code>that</code> 불가), ㄷ은 주격 관계대명사 <code>that</code>이 정확합니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "다음 보기 중 문장 분석이 <strong>옳은 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>The key the client generated expired.</code>의 본동사는 <code>expired</code>이다.<br>ㄴ. <code>, that</code>은 콤마 뒤에서 앞 문장 전체를 받는 계속적 용법으로 자주 쓰인다.<br>ㄷ. <code>a case where the buffer overflows</code>는 관계부사 <code>where</code>가 추상적 상황을 꾸미는 바른 표현이다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄷ이 참! 콤마 뒤 계속적 용법에는 that을 쓸 수 없고 반드시 which를 써야 합니다!",
    "explanationHtml": "ㄱ: <code>the client generated</code>가 관계절이므로 본동사는 <code>expired</code>(참). ㄴ: 콤마 뒤에는 <code>that</code> 사용 불가(거짓). ㄷ: <code>case/state/environment</code> 뒤에 <code>where</code> 사용 가능(참)."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "다음 문장에서 <strong>실제로 검증에 실패한 대상</strong>과 <strong>그 대상을 보낸 주체</strong>를 올바르게 짝지은 것은?<br><blockquote><code>The request payload the backup relay forwarded to Zurich failed checksum verification.</code></blockquote>",
    "choices": [
      "실패 대상: 백업 중계기 / 보낸 주체: 취리히 게이트웨이",
      "실패 대상: 요청 페이로드 / 보낸 주체: 백업 중계기",
      "실패 대상: 체크섬 검증기 / 보낸 주체: 요청 페이로드",
      "실패 대상: 취리히 게이트웨이 / 보낸 주체: 요청 페이로드"
    ],
    "answer": 1,
    "okMsg": "The request payload [(that) the backup relay forwarded to Zurich] failed ~ 구조이므로 실패 대상은 요청 페이로드, 보낸 주체는 백업 중계기입니다!",
    "explanationHtml": "목적격 관계대명사 생략을 괄호로 묶으면 주어(<code>The request payload</code>)가 실패했고, 이를 취리히로 전달(<code>forwarded</code>)한 주체는 <code>the backup relay</code>입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다음 영문 기술 문장에는 관계사 문법 오류가 1곳 숨어 있다. 올바르게 수정한 것은?<br><blockquote><code>The server rejected the token, that caused the payment gateway to hang.</code></blockquote>",
    "choices": [
      "that을 which로 고쳐 콤마 뒤 계속적 용법을 맞춘다",
      "rejected를 rejecting으로 고쳐 수동태로 바꾼다",
      "to hang을 hanging으로 고쳐 4형식으로 바꾼다",
      "the token 뒤의 콤마를 제거하고 caused를 삭제한다"
    ],
    "answer": 0,
    "okMsg": "콤마 뒤에서 앞 문장 전체를 받아 이어 줄 때는 that을 쓸 수 없고 which를 써야 합니다!",
    "explanationHtml": "영어 문법에서 콤마(<code>,</code>) 뒤 계속적 용법에는 <code>that</code>을 쓸 수 없으므로 <code>, which caused ~</code>로 수정해야 합니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다음 두 영문 기술 스펙의 <strong>의미 차이</strong>로 가장 정확한 것은?<br><blockquote>(A) <code>Delete all logs that contain raw keys.</code><br>(B) <code>Delete all logs, which contain raw keys.</code></blockquote>",
    "choices": [
      "(A)와 (B) 모두 원본 키가 들어있는 일부 로그만 선별해 삭제하라는 뜻이다",
      "(A)는 원본 키 포함 로그만, (B)는 모든 로그에 키가 있으니 전부 삭제하라는 뜻이다",
      "(A)는 모든 로그를 무조건 삭제하고, (B)는 원본 키가 든 로그만 예외로 남기라는 뜻이다",
      "(A)는 로그 삭제를 개발자 선택으로 두고, (B)는 삭제 자체를 금지하는 표현이다"
    ],
    "answer": 1,
    "okMsg": "콤마 없는 제한적 용법(A)은 조건에 맞는 일부만 한정하고, 콤마 있는 계속적 용법(B)은 전체에 대한 부연 설명입니다!",
    "explanationHtml": "(A)는 ‘원본 키를 포함하는 로그만’ 한정 삭제, (B)는 ‘모든 로그(그런데 그것들 전부 원본 키를 포함함)를 삭제하라’는 뜻으로, 콤마 하나로 삭제 범위가 완전히 달라집니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>A server that caches keys reduces latency.</code>의 본동사는?",
    "choices": [
      "that",
      "keys",
      "reduces",
      "caches"
    ],
    "answer": 2,
    "okMsg": "that caches keys는 수식어, 본동사는 reduces입니다.",
    "explanationHtml": "that caches keys는 수식어, 본동사는 reduces입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>The API which returns XML is deprecated.</code>의 본동사는?",
    "choices": [
      "which",
      "is",
      "returns",
      "XML"
    ],
    "answer": 1,
    "okMsg": "which returns XML을 묶으면 The API is deprecated가 남습니다.",
    "explanationHtml": "which returns XML을 묶으면 The API is deprecated가 남습니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>a cluster where nodes share state</code>에서 <code>where</code>의 역할은?",
    "choices": [
      "시간 접속사",
      "장소·환경(cluster)을 꾸미는 관계부사",
      "비교 전치사",
      "목적격 대명사"
    ],
    "answer": 1,
    "okMsg": "cluster/environment/state 뒤에는 관계부사 where가 옵니다.",
    "explanationHtml": "cluster/environment/state 뒤에는 관계부사 where가 옵니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>The patch the team merged fixed the bug.</code>에서 생략된 말은?",
    "choices": [
      "merged와 fixed 사이의 and in production",
      "team 뒤의 was",
      "The patch와 the team 사이의 that/which",
      "fixed 뒤의 to"
    ],
    "answer": 2,
    "okMsg": "명사+명사+동사 연쇄는 목적격 관계대명사 생략입니다.",
    "explanationHtml": "명사+명사+동사 연쇄는 목적격 관계대명사 생략입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>The node crashed, which triggered failover.</code>에서 <code>, which</code>가 가리키는 것은?",
    "choices": [
      "앞 문장 전체(노드가 충돌한 사실)",
      "failover",
      "the node만 단독으로",
      "triggered"
    ],
    "answer": 0,
    "okMsg": "콤마 뒤 which는 앞 절 전체를 받아 결과를 잇습니다.",
    "explanationHtml": "콤마 뒤 which는 앞 절 전체를 받아 결과를 잇습니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "사물 선행사 <code>a buffer</code> 뒤에 올 수 없는 관계사는?",
    "choices": [
      "where(공간 의미일 때)",
      "who",
      "which",
      "that"
    ],
    "answer": 1,
    "okMsg": "who는 사람 선행사에만 씁니다.",
    "explanationHtml": "who는 사람 선행사에만 씁니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>The key the client sent expired.</code>의 본동사는?",
    "choices": [
      "sent",
      "expired",
      "key",
      "client"
    ],
    "answer": 1,
    "okMsg": "the client sent는 관계절, 본동사는 expired입니다.",
    "explanationHtml": "the client sent는 관계절, 본동사는 expired입니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>a state where retries stop</code>의 해석은?",
    "choices": [
      "재시도가 없는 오류 코드",
      "재시도가 어디서 멈추는지 묻는 의문문",
      "재시도를 강제로 시작하는 상태",
      "재시도가 멈추는 상태"
    ],
    "answer": 3,
    "okMsg": "where는 선행사 state를 꾸밉니다.",
    "explanationHtml": "where는 선행사 state를 꾸밉니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>The log that contains raw keys must be purged.</code>에서 삭제 대상은?",
    "choices": [
      "원본 키를 포함한 로그",
      "삭제된 로그의 백업",
      "모든 로그 전체",
      "원본 키가 없는 로그"
    ],
    "answer": 0,
    "okMsg": "that contains raw keys가 대상을 한정합니다.",
    "explanationHtml": "that contains raw keys가 대상을 한정합니다."
  },
  {
    "source": "EP.06 하",
    "stemHtml": "<code>The gateway dropped the request, which caused a 502 error.</code>의 해석은?",
    "choices": [
      "전달된 요청이 502 에러를 스스로 복구해 고쳤다",
      "게이트웨이가 요청을 버려 502 에러를 일으켰다",
      "게이트웨이가 발생한 502 에러를 기록 없이 무시했다",
      "발생한 502 에러가 게이트웨이 인스턴스를 삭제했다"
    ],
    "answer": 1,
    "okMsg": "콤마 뒤 which는 앞 절 결과를 순차 연결합니다.",
    "explanationHtml": "콤마 뒤 which는 앞 절 결과를 순차 연결합니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "빈칸 ㄱ, ㄴ에 알맞은 관계사는?<br><blockquote>ㄱ. <code>a sandbox ( ㄱ ) network is blocked</code><br>ㄴ. <code>It timed out, ( ㄴ ) caused an alert.</code></blockquote>",
    "choices": [
      "ㄱ-who, ㄴ-which",
      "ㄱ-which, ㄴ-that by default",
      "ㄱ-where, ㄴ-which",
      "ㄱ-where, ㄴ-that"
    ],
    "answer": 2,
    "okMsg": "완전한 절 앞은 where, 콤마 뒤는 which(that 불가)입니다.",
    "explanationHtml": "완전한 절 앞은 where, 콤마 뒤는 which(that 불가)입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "다음 중 문법적으로 <strong>틀린</strong> 문장은?",
    "choices": [
      "The server crashed, that broke the build.",
      "The bug that broke the build was fixed.",
      "The file the admin edited was locked.",
      "The server crashed, which broke the build."
    ],
    "answer": 0,
    "okMsg": "콤마 뒤 계속적 용법에는 that을 쓸 수 없습니다.",
    "explanationHtml": "콤마 뒤 계속적 용법에는 that을 쓸 수 없습니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>The response the proxy altered failed verification.</code>에서 검증에 실패한 주어는?",
    "choices": [
      "verification",
      "The response",
      "the proxy",
      "altered"
    ],
    "answer": 1,
    "okMsg": "the proxy altered는 관계절이고 주어는 The response입니다.",
    "explanationHtml": "the proxy altered는 관계절이고 주어는 The response입니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>The config file which the script reads lives in /etc.</code>의 본동사는?",
    "choices": [
      "script",
      "reads",
      "config",
      "lives"
    ],
    "answer": 3,
    "okMsg": "which the script reads를 덜어내면 The config file lives in /etc가 남습니다.",
    "explanationHtml": "which the script reads를 덜어내면 The config file lives in /etc가 남습니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "다음 중 관계부사 <code>where</code> 뒤에 올 수 있는 형태는?",
    "choices": [
      "주어와 동사를 빠짐없이 갖춘 완전한 문장",
      "주어가 빠져 있어 보충이 필요한 불완전한 문장",
      "동사 없이 명사를 수식하는 단일 형용사구",
      "목적어가 빠져 있어 보충이 필요한 불완전한 문장"
    ],
    "answer": 0,
    "okMsg": "관계부사 where 뒤에는 완전한 문장이 옵니다.",
    "explanationHtml": "관계부사 where 뒤에는 완전한 문장이 옵니다."
  },
  {
    "source": "EP.06 중",
    "stemHtml": "<code>Delete files that exceed 10MB.</code>와 <code>Delete files, which exceed 10MB.</code>의 차이는?",
    "choices": [
      "전자는 10MB 초과만 삭제, 후자는 전체 삭제",
      "콤마 유무만 다를 뿐 실제 삭제 범위는 같다",
      "전자는 전체 파일 삭제, 후자는 초과분만 삭제",
      "둘 다 10MB 이하의 작은 파일만 골라 삭제"
    ],
    "answer": 0,
    "okMsg": "콤마 유무로 한정 삭제 vs 전체 삭제가 갈립니다.",
    "explanationHtml": "콤마 유무로 한정 삭제 vs 전체 삭제가 갈립니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "오류를 바르게 수정한 것은?<br><blockquote><code>In a system which every node caches tokens, invalidation is hard.</code></blockquote>",
    "choices": [
      "which를 where(또는 in which)로 고친다",
      "동사 caches를 분사 caching으로 고친다",
      "주어 역할을 하는 every node를 삭제한다",
      "주절 동사 is를 복수형 are로 바꾸어 쓴다"
    ],
    "answer": 0,
    "okMsg": "뒤에 완전한 문장이 오므로 관계부사 where 또는 in which가 필요합니다.",
    "explanationHtml": "뒤에 완전한 문장이 오므로 관계부사 where 또는 in which가 필요합니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다음 문장에서 <strong>실제로 경보를 보낸 주체</strong>는?<br><blockquote><code>The monitor that watches the relay the Seoul team deployed sent an alert.</code></blockquote>",
    "choices": [
      "deployed",
      "The monitor",
      "the Seoul team",
      "the relay"
    ],
    "answer": 1,
    "okMsg": "이중 관계절을 걷어내면 The monitor sent an alert가 핵심 뼈대입니다.",
    "explanationHtml": "이중 관계절을 걷어내면 The monitor sent an alert가 핵심 뼈대입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "다음 중 목적격 관계대명사가 생략된 문장을 올바르게 괄호로 묶은 것은?",
    "choices": [
      "The token the gateway [issued expired] at noon.",
      "[The token the gateway] issued expired at noon.",
      "The token the [gateway issued expired] at noon.",
      "The token [the gateway issued] expired at noon."
    ],
    "answer": 3,
    "okMsg": "명사(The token) 뒤 [the gateway issued]가 관계절입니다.",
    "explanationHtml": "명사(The token) 뒤 [the gateway issued]가 관계절입니다."
  },
  {
    "source": "EP.06 상",
    "stemHtml": "<code>The bug, which affected 10% of users, was patched.</code>에서 콤마 쌍 사이의 역할은?",
    "choices": [
      "이미 특정된 그 버그에 대한 부가 설명(삽입절)",
      "10% 사용자에게만 버그를 남겨 두라는 조건절",
      "패치를 수행한 행위자를 밝히는 수동태 부사구",
      "문장의 본동사를 대신하는 독립된 주절 구조"
    ],
    "answer": 0,
    "okMsg": "양쪽 콤마로 묶인 계속적 관계절은 부가 설명입니다.",
    "explanationHtml": "양쪽 콤마로 묶인 계속적 관계절은 부가 설명입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "다음 문장에서 진짜 <strong>주절의 본동사</strong>는 무엇인가?<br><blockquote><code>The packet returned by the legacy node crashed the parser.</code></blockquote>",
    "choices": [
      "returned",
      "legacy",
      "crashed",
      "parser"
    ],
    "answer": 2,
    "okMsg": "returned by the legacy node는 The packet을 꾸미는 과거분사 덩어리이고, 진짜 본동사는 crashed입니다!",
    "explanationHtml": "<code>returned by the legacy node</code>는 수동 수식어(<code>which was returned ~</code>의 축약)이므로 주절의 본동사는 <code>crashed</code>입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "기술 문서 문장 맨 앞에 쓰인 <code>Given a regional language flag, ...</code>의 가장 자연스러운 해석은?",
    "choices": [
      "지역 언어 플래그를 삭제한 뒤에",
      "지역 언어 플래그가 주어졌을 때",
      "지역 언어 플래그를 무시한 채로",
      "지역 언어 플래그가 없더라도"
    ],
    "answer": 1,
    "okMsg": "Given + 명사는 기술·수학 영어에서 '~이 주어졌을 때 / ~을 고려하면'을 뜻하는 단골 분사구문입니다!",
    "explanationHtml": "<code>Given</code>은 조건·전제를 제시할 때 쓰는 관용 분사구문으로 ‘~이 주어졌을 때’로 해석합니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "다음 문장에서 <code>running on Zurich</code>의 문법적 역할과 의미로 알맞은 것은?<br><blockquote><code>The bug crashed the parser running on Zurich.</code></blockquote>",
    "choices": [
      "the parser를 수식하는 현재분사 — 취리히에서 실행 중인 파서",
      "문장의 주어로 쓰인 동명사 — 취리히 환경에서 직접 실행하는 것",
      "the bug를 뒤에서 꾸미는 과거분사 — 취리히에서 중단된 버그",
      "crashed의 목적격 보어 — 파서가 취리히 노드로 옮겨 가게 강제함"
    ],
    "answer": 0,
    "okMsg": "명사(the parser) 뒤에 -ing(running)가 붙어 '취리히에서 실행 중인 파서'라는 능동·진행 수식을 합니다!",
    "explanationHtml": "<code>the parser (which is) running on Zurich</code>에서 <code>which is</code>가 생략된 현재분사 후치 수식입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "다음 중 <code>Assuming the signature is verified upstream, ...</code>의 올바른 해석은?",
    "choices": [
      "서명이 앞단에서 검증되지 않았다고 단정하고",
      "서명이 앞단에서 검증되었다고 가정하면",
      "서명이 뒷단에서 암호화되는 것을 막기 위해",
      "서명이 앞단에서 자동으로 폐기된 이후에"
    ],
    "answer": 1,
    "okMsg": "Assuming (that) ~은 '~라고 가정하면 / ~을 전제로 하고'를 뜻합니다!",
    "explanationHtml": "<code>assume</code>은 ‘가정하다’라는 동사이며, 분사구문 <code>Assuming ~</code>은 ‘~라고 가정하면’으로 해석합니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "다음 중 명사와 분사의 <strong>능동(-ing) / 수동(-ed)</strong> 결합이 어색한 것은?",
    "choices": [
      "a function returning an integer (정수를 반환하는 함수)",
      "memory allocated on startup (시작 시 할당된 메모리)",
      "a packet containing raw keys (원본 키를 포함하는 패킷)",
      "a file encrypting by the admin (관리자가 암호화한 파일)"
    ],
    "answer": 3,
    "okMsg": "파일이 관리자에 의해 암호화되는 것은 수동이므로 encrypting이 아니라 encrypted by the admin이어야 합니다!",
    "explanationHtml": "뒤에 행위자 <code>by the admin</code>이 있고 파일은 암호화를 당하는 대상이므로 과거분사 <code>encrypted</code>를 써야 합니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "다음 분사구문 표현과 그 뜻이 <strong>모두 올바르게</strong> 짝지어진 것은?<br><blockquote>ㄱ. <code>Ignoring the checksum</code> — (가)<br>ㄴ. <code>Allocated on boot</code> — (나)<br>ㄷ. <code>Using AES-256</code> — (다)</blockquote>",
    "choices": [
      "ㄱ-부팅 시 할당되어, ㄴ-체크섬을 무시한 채, ㄷ-AES-256을 사용하여",
      "ㄱ-체크섬을 무시한 채, ㄴ-부팅 시 할당되어, ㄷ-AES-256을 사용하여",
      "ㄱ-체크섬을 검증한 뒤, ㄴ-부팅 시 해제되어, ㄷ-AES-256 없이",
      "ㄱ-체크섬을 무시한 채, ㄴ-AES-256을 사용하여, ㄷ-부팅 시 할당되어"
    ],
    "answer": 1,
    "okMsg": "Ignoring(무시한 채) - Allocated on boot(부팅 시 할당되어) - Using(사용하여)!",
    "explanationHtml": "ㄱ은 능동 분사구문 <code>Ignoring</code>(무시한 채), ㄴ은 수동 분사구문 <code>Allocated</code>(할당되어), ㄷ은 능동 분사구문 <code>Using</code>(사용하여)입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "다음 보기 중 문장 분석이 <strong>옳은 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>Called with a null key, the API throws an error.</code>에서 <code>Called</code>는 API가 호출되는 수동 관계다.<br>ㄴ. <code>The data sent to Zurich expired.</code>의 본동사는 <code>sent</code>이다.<br>ㄷ. <code>The relay rewrites the field, ignoring the checksum.</code>에서 <code>ignoring</code>의 주체는 <code>the relay</code>이다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄷ이 참! ㄴ의 sent는 The data를 꾸미는 과거분사이고, 진짜 본동사는 expired입니다!",
    "explanationHtml": "ㄱ: API가 호출되는 수동 분사구문(참). ㄴ: <code>sent to Zurich</code>는 수식어, 본동사는 <code>expired</code>(거짓). ㄷ: 분사구문의 의미상 주어는 주절 주어 <code>the relay</code>(참)."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "다음 두 문장을 하나의 <strong>분사구문</strong> 문장으로 가장 자연스럽게 압축한 것은?<br><blockquote><code>When it is triggered by a timeout, the worker restarts automatically.</code></blockquote>",
    "choices": [
      "Triggering by a timeout, the worker restarts automatically.",
      "Triggered by a timeout, the worker restarts automatically.",
      "To trigger by a timeout, the worker restarts automatically.",
      "Triggers by a timeout, the worker restarts automatically."
    ],
    "answer": 1,
    "okMsg": "접속사(When) + 주어(it) + be동사(is)를 생략하면 수동 과거분사 Triggered by a timeout만 남습니다!",
    "explanationHtml": "수동태 부사절(<code>When it is triggered ~</code>)을 분사구문으로 줄이면 <code>Being</code>까지 생략되어 <code>Triggered by a timeout, ~</code>가 됩니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "다음 코드 주석에는 분사구문 문법 오류가 1곳 숨어 있다. 올바르게 수정한 것은?<br><blockquote><code>Allocating on boot, the shadow buffer stores raw tokens before stripping them.</code></blockquote>",
    "choices": [
      "Allocating을 Allocated로 고쳐 수동 관계를 맞춘다",
      "stripping을 stripped로 고쳐 전치사 뒤에 과거분사를 둔다",
      "주절 본동사 stores를 storing으로 고쳐 분사로 바꾼다",
      "on boot를 in boot로 고쳐 공간 전치사 용법을 맞춘다"
    ],
    "answer": 0,
    "okMsg": "주절의 주어인 the shadow buffer는 스스로 할당하는 게 아니라 '할당되는(Allocated)' 대상이므로 과거분사를 써야 합니다!",
    "explanationHtml": "분사구문의 의미상 주어는 주절 주어(<code>the shadow buffer</code>)이므로, 수동 관계에 맞춰 <code>Allocated on boot</code>로 고쳐야 합니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "다음 주석 문장을 정확히 해석했을 때, <strong>마커스 측의 해명과 정면으로 충돌하는 핵심 사실</strong>은?<br><blockquote><code>Called with the legacy header, the relay rewrites the modal field, ignoring the downstream checksum.</code></blockquote>",
    "choices": [
      "중계기는 뒷단 체크섬을 미리 검증한 뒤 안전한 경우에만 헤더를 수정했다",
      "중계기는 레거시 헤더가 오면 체크섬을 무시한 채 조동사 필드를 고쳤다",
      "레거시 헤더가 호출되면 중계기가 번역을 멈추고 원문을 그대로 통과시켰다",
      "뒷단 체크섬 검증기가 먼저 조동사 필드를 수정해 중계기에 오류를 넘겼다"
    ],
    "answer": 1,
    "okMsg": "rewrites the modal field(조동사 필드를 다시 쓴다) + ignoring the downstream checksum(뒷단 체크섬을 무시한 채)이 결정적 증거입니다!",
    "explanationHtml": "단순 가정 오류가 아니라, 레거시 헤더가 들어올 때 뒷단 체크섬을 의도적으로 무시(<code>ignoring</code>)하고 조동사 필드를 덮어쓰도록(<code>rewrites</code>) 구현되어 있습니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>Given a null input, the parser returns 0.</code>에서 <code>Given</code>의 뜻은?",
    "choices": [
      "~에도 불구하고",
      "~을 삭제한 뒤",
      "~을 무시하고",
      "~이 주어졌을 때"
    ],
    "answer": 3,
    "okMsg": "Given + 명사는 '~이 주어졌을 때'입니다.",
    "explanationHtml": "Given + 명사는 '~이 주어졌을 때'입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>Assuming the cache is warm, latency stays low.</code>에서 <code>Assuming</code>의 뜻은?",
    "choices": [
      "~을 덮어쓰고",
      "~에 반대하여",
      "~라고 가정하면",
      "~을 취소하면"
    ],
    "answer": 2,
    "okMsg": "Assuming은 '~라고 가정하면'입니다.",
    "explanationHtml": "Assuming은 '~라고 가정하면'입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>The token signed by Zurich is valid.</code>의 본동사는?",
    "choices": [
      "is",
      "signed",
      "token",
      "Zurich"
    ],
    "answer": 0,
    "okMsg": "signed by Zurich는 과거분사 수식어입니다.",
    "explanationHtml": "signed by Zurich는 과거분사 수식어입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>The service listening on port 80 handles HTTP.</code>의 본동사는?",
    "choices": [
      "port",
      "service",
      "handles",
      "listening"
    ],
    "answer": 2,
    "okMsg": "listening on port 80은 현재분사 수식어입니다.",
    "explanationHtml": "listening on port 80은 현재분사 수식어입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>Using TLS 1.3, the client secures traffic.</code>에서 <code>Using</code>의 뜻은?",
    "choices": [
      "TLS 1.3에 의해 차단되어",
      "TLS 1.3을 무시하고",
      "TLS 1.3이 없는 상태에서",
      "TLS 1.3을 사용하여"
    ],
    "answer": 3,
    "okMsg": "Using은 능동 분사구문 '~을 사용하여'입니다.",
    "explanationHtml": "Using은 능동 분사구문 '~을 사용하여'입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>Triggered by high CPU, autoscaling starts.</code>의 해석은?",
    "choices": [
      "CPU 사용량이 낮을 때만 오토스케일링이 멈춘다",
      "높은 CPU 경고를 무시하고 서버 전원을 끈다",
      "높은 CPU로 촉발되어 오토스케일링이 시작된다",
      "오토스케일링 모듈이 CPU 프로세스를 강제 종료한다"
    ],
    "answer": 2,
    "okMsg": "Triggered by는 수동 분사구문입니다.",
    "explanationHtml": "Triggered by는 수동 분사구문입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>The memory allocated at boot must be freed.</code>에서 <code>allocated</code>는?",
    "choices": [
      "능동 진행형 동사",
      "문장의 본동사(과거형)",
      "전치사구",
      "The memory를 꾸미는 과거분사(할당된)"
    ],
    "answer": 3,
    "okMsg": "be동사 없이 명사 뒤에서 수동 수식을 합니다.",
    "explanationHtml": "be동사 없이 명사 뒤에서 수동 수식을 합니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>The worker runs in the background, logging errors.</code>의 해석은?",
    "choices": [
      "워커가 백그라운드의 에러 기록을 생략한다",
      "워커는 백그라운드에서 실행되며 에러를 기록한다",
      "발생한 에러가 실행 중인 워커를 종료한다",
      "백그라운드 스케줄러가 유휴 워커를 즉시 삭제한다"
    ],
    "answer": 1,
    "okMsg": "콤마 뒤 -ing는 동시 동작/부대상황입니다.",
    "explanationHtml": "콤마 뒤 -ing는 동시 동작/부대상황입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>Ignoring the warning, the script continued.</code>의 해석은?",
    "choices": [
      "경고가 전혀 없어서 실행이 종료되었다",
      "발생한 경고가 스크립트 코드를 수정했다",
      "경고 메시지를 확인한 뒤 스크립트가 즉시 멈췄다",
      "경고를 무시한 채 스크립트가 계속 실행되었다"
    ],
    "answer": 3,
    "okMsg": "Ignoring은 '~을 무시한 채'입니다.",
    "explanationHtml": "Ignoring은 '~을 무시한 채'입니다."
  },
  {
    "source": "EP.07 하",
    "stemHtml": "<code>Called with no arguments, the tool prints help.</code>의 해석은?",
    "choices": [
      "인자 없이 호출될 때 도구는 도움말을 출력한다",
      "필수 인자가 모두 있을 때만 도움말을 출력한다",
      "실행된 도구가 외부 인자를 직접 다시 호출한다",
      "도움말 출력 기능이 입력 인자를 모두 삭제한다"
    ],
    "answer": 0,
    "okMsg": "Called with는 수동 분사구문입니다.",
    "explanationHtml": "Called with는 수동 분사구문입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "빈칸에 알맞은 분사는?<br><blockquote><code>The data ___ by the sensor is stored in Redis.</code></blockquote>",
    "choices": [
      "collect",
      "collects",
      "collecting",
      "collected"
    ],
    "answer": 3,
    "okMsg": "데이터가 센서에 의해 수집되는 수동 관계이므로 collected입니다.",
    "explanationHtml": "데이터가 센서에 의해 수집되는 수동 관계이므로 collected입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "빈칸에 알맞은 분사는?<br><blockquote><code>A daemon ___ encrypted packets needs a private key.</code></blockquote>",
    "choices": [
      "decrypts",
      "decrypted on every request",
      "decrypting",
      "decrypt"
    ],
    "answer": 2,
    "okMsg": "패킷을 직접 복호화하는 능동 관계이므로 decrypting입니다.",
    "explanationHtml": "패킷을 직접 복호화하는 능동 관계이므로 decrypting입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "<code>When it is deployed on Linux, the app uses epoll.</code>을 분사구문으로 줄인 것은?",
    "choices": [
      "Deployed on Linux, the app uses epoll.",
      "Deploying on Linux, the app uses epoll.",
      "Deploys on Linux, the app uses epoll.",
      "To deploy on Linux, the app uses epoll."
    ],
    "answer": 0,
    "okMsg": "수동 부사절 축약 시 과거분사 Deployed만 남습니다.",
    "explanationHtml": "수동 부사절 축약 시 과거분사 Deployed만 남습니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "다음 중 문법이 <strong>올바른 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>Given valid credentials, access is granted.</code><br>ㄴ. <code>Allocating on startup, the buffer holds keys.</code><br>ㄷ. <code>The request sent by client-1 timed out.</code></blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "버퍼는 할당되는 대상이므로 Allocated on startup이어야 합니다.",
    "explanationHtml": "버퍼는 할당되는 대상이므로 Allocated on startup이어야 합니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "<code>The patch merged yesterday fixed the leak.</code>의 본동사와 분사는?",
    "choices": [
      "본동사: merged / 과거분사: fixed",
      "본동사: yesterday / 분사: merged",
      "본동사: fixed / 분사: merged",
      "둘 다 대등한 본동사(병렬 구조)"
    ],
    "answer": 2,
    "okMsg": "merged yesterday는 The patch를 꾸미는 과거분사입니다.",
    "explanationHtml": "merged yesterday는 The patch를 꾸미는 과거분사입니다."
  },
  {
    "source": "EP.07 중",
    "stemHtml": "<code>Assuming no network loss, delivery takes 5ms.</code>의 전제 조건은?",
    "choices": [
      "네트워크 손실이 반드시 발생할 때",
      "패킷 전달 시간이 5ms를 초과할 때",
      "네트워크 연결을 완전히 차단했을 때",
      "네트워크 손실이 없다고 가정할 때"
    ],
    "answer": 3,
    "okMsg": "Assuming no network loss가 전제 조건입니다.",
    "explanationHtml": "Assuming no network loss가 전제 조건입니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "분사구문 오류를 바르게 고친 것은?<br><blockquote><code>Encrypting with AES-256, the payload travels safely over HTTP.</code></blockquote>",
    "choices": [
      "도구 전치사 with를 행위자 by로 고친다",
      "부사 safely를 형용사 safe로 바꾸어 쓴다",
      "Encrypting을 Encrypted로 고친다",
      "주절 동사 travels를 분사 traveling으로 고친다"
    ],
    "answer": 2,
    "okMsg": "주절 주어 the payload는 암호화되는 대상이므로 Encrypted가 맞습니다.",
    "explanationHtml": "주절 주어 the payload는 암호화되는 대상이므로 Encrypted가 맞습니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "분사구문 오류를 바르게 고친 것은?<br><blockquote><code>Given that the key expired, causing the server to reject login.</code></blockquote>",
    "choices": [
      "부정사 to reject를 분사 rejecting으로 고친다",
      "과거분사 Given을 현재분사 Giving으로 고친다",
      "causing을 the server rejected로 고쳐 주절을 완성한다",
      "동사 expired를 현재분사 expiring으로 바꾸어 쓴다"
    ],
    "answer": 2,
    "okMsg": "분사구문만 있고 주절 본동사가 없는 비문이므로 주절 동사를 세워야 합니다.",
    "explanationHtml": "분사구문만 있고 주절 본동사가 없는 비문이므로 주절 동사를 세워야 합니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "<code>The packet forwarded by relay-09, containing modified bytes, failed checks.</code>의 진짜 뼈대는?",
    "choices": [
      "modified bytes failed relay-09.",
      "relay-09 contained modified bytes.",
      "The packet failed checks.",
      "The packet forwarded relay-09."
    ],
    "answer": 2,
    "okMsg": "forwarded ~와 containing ~ 두 분사 덩어리를 빼면 The packet failed checks만 남습니다.",
    "explanationHtml": "forwarded ~와 containing ~ 두 분사 덩어리를 빼면 The packet failed checks만 남습니다."
  },
  {
    "source": "EP.07 상",
    "stemHtml": "<code>Parsed lazily, large JSON files consume less memory.</code>에서 <code>Parsed lazily</code>의 의미는?",
    "choices": [
      "지연 파싱될 때(필요 시 조금씩 해석될 때)",
      "파싱 과정이 실패해 구문 에러를 던질 때",
      "개발자가 파서 설정을 수동으로 삭제할 때",
      "JSON 파일이 스스로 가용 메모리를 늘릴 때"
    ],
    "answer": 0,
    "okMsg": "주절 주어 large JSON files가 지연 파싱되는 수동 분사구문입니다.",
    "explanationHtml": "주절 주어 large JSON files가 지연 파싱되는 수동 분사구문입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "프로그래밍의 <code>if (!A) { B; }</code> 로직과 의미가 완전히 일치하는 영어 조건문은?",
    "choices": [
      "B, provided that A.",
      "B, unless A.",
      "B, in case of A.",
      "A; otherwise, B."
    ],
    "answer": 1,
    "okMsg": "unless A는 'if NOT A(~하지 않는 한)'이므로 if (!A)와 정확히 일치합니다!",
    "explanationHtml": "<code>unless A</code>는 <code>if not A</code>(A가 거짓일 때)를 뜻하므로 <code>if (!A) { B; }</code>와 같습니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "다음 기술 명세에서 <code>provided that</code>의 의미로 가장 알맞은 것은?<br><blockquote><code>Engineers can inspect raw logs, provided that the audit ticket is approved.</code></blockquote>",
    "choices": [
      "감사 티켓이 승인된 경우에만 (조건하에)",
      "감사 티켓이 아직 승인되지 않았음에도 불구하고",
      "감사 티켓을 엔지니어에게 미리 제공한 뒤에",
      "감사 티켓이 승인되기 전에 미리 취소하여"
    ],
    "answer": 0,
    "okMsg": "provided (that)은 '제공하다'가 아니라 '~라는 조건이 충족되는 한(단, ~인 경우에만)'을 뜻하는 접속사입니다!",
    "explanationHtml": "<code>provided (that)</code>은 <code>on condition that</code>과 같은 조건 접속사로, 까다로운 전제 조건을 명시할 때 씁니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "다음 문장에서 <code>otherwise</code>의 역할과 해석으로 가장 적절한 것은?<br><blockquote><code>Verify the signature first; otherwise, drop the payload.</code></blockquote>",
    "choices": [
      "그리고 동시에 — 서명 검증과 페이로드 삭제를 병렬 실행한다",
      "그렇지 않으면 — 서명 검증 실패 시 페이로드를 버린다",
      "그 결과로 — 서명이 검증되었으므로 페이로드를 즉시 버린다",
      "마찬가지로 — 페이로드도 서명과 똑같은 방식으로 암호화한다"
    ],
    "answer": 1,
    "okMsg": "otherwise는 코드의 else와 똑같이 '그렇지 않으면'이라는 반대 분기를 이끕니다!",
    "explanationHtml": "세미콜론(<code>;</code>) 뒤의 <code>otherwise</code>는 앞 조건이 지켜지지 않았을 때 실행되는 <code>else</code> 분기입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "빈칸에 들어갈 표현으로 문법적으로 가장 알맞은 것은?<br><blockquote><code>Use the backup node ___ a network failure.</code></blockquote>",
    "choices": [
      "in case of",
      "unless",
      "provided that",
      "otherwise"
    ],
    "answer": 0,
    "okMsg": "뒤에 동사 없는 명사구(a network failure)가 왔으므로 전치사구 in case of가 정확합니다!",
    "explanationHtml": "<code>in case of</code>는 전치사구이므로 뒤에 명사(<code>a network failure</code>)가 옵니다. <code>unless</code>와 <code>provided that</code> 뒤에는 주어+동사 절이 와야 합니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "다음 중 조건·예외를 나타내는 표현과 거리가 <strong>먼</strong> 것은?",
    "choices": [
      "unless",
      "provided that",
      "in case of",
      "therefore"
    ],
    "answer": 3,
    "okMsg": "therefore는 조건이 아니라 '그러므로/따라서'라는 결과를 나타내는 연결 부사입니다!",
    "explanationHtml": "<code>unless</code>, <code>provided that</code>, <code>in case of</code>는 조건·예외 표현이고, <code>therefore</code>는 인과(결과) 표현입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "다음 코드 로직과 영어 표현을 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>if (!is_admin) reject();</code><br>ㄴ. <code>if (is_verified) allow();</code><br>ㄷ. <code>else { retry(); }</code></blockquote>",
    "choices": [
      "ㄱ-unless, ㄴ-provided that, ㄷ-otherwise",
      "ㄱ-provided that, ㄴ-unless, ㄷ-otherwise",
      "ㄱ-unless, ㄴ-otherwise, ㄷ-provided that",
      "ㄱ-otherwise, ㄴ-provided that, ㄷ-unless"
    ],
    "answer": 0,
    "okMsg": "if (!A) = unless / if (A 조건하에) = provided that / else = otherwise!",
    "explanationHtml": "부정 조건은 <code>unless</code>, 전제 조건은 <code>provided that</code>, 대안 분기는 <code>otherwise</code>에 대응합니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "다음 명세를 정확히 해석했을 때, <strong>헤더가 수정될 수 있는 경우</strong>는 언제인가?<br><blockquote><code>The relay preserves the original header unless the HQ override flag is enabled.</code></blockquote>",
    "choices": [
      "HQ 오버라이드 플래그가 꺼져 있을 때",
      "HQ 오버라이드 플래그가 켜져 있을 때",
      "플래그 상태와 무관하게 항상 수정할 수 없을 때",
      "원본 헤더가 비어 있지 않을 때만 수정할 때"
    ],
    "answer": 1,
    "okMsg": "플래그가 켜지지 않는 한(!enabled) 보존하므로, 플래그가 켜져 있을 때(enabled)는 보존하지 않고 수정할 수 있습니다!",
    "explanationHtml": "<code>unless</code>는 <code>if not</code>이므로, 조건(<code>override flag is enabled</code>)이 참이 되면 주절(<code>preserves the original header</code>)이 해제됩니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "다음 보기 중 문법과 의미가 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>in case of timeout</code> → 타임아웃 발생 시(명사구 연결)<br>ㄴ. <code>in case the server crashes</code> → 서버가 충돌할 경우에 대비해(절 연결)<br>ㄷ. <code>unless you do not pass a key</code> → 키를 전달하지 않는 한(자연스러운 표준 표현)</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! unless 자체에 이미 부정(not)이 들어 있으므로 unless 뒤에 not을 또 쓰는 ㄷ은 이중 부정이 되어 부자연스럽습니다!",
    "explanationHtml": "<code>unless</code>는 이미 부정 의미를 포함하므로 <code>unless you pass a key</code>로 써야 합니다. <code>in case of + 명사</code>, <code>in case + 절</code>은 모두 옳습니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "다음 영문 스펙에는 조건문 접속사 오용이 1곳 숨어 있다. 올바르게 수정한 것은?<br><blockquote><code>The worker retries three times in case of the connection drops unexpectedly.</code></blockquote>",
    "choices": [
      "in case of를 in case(if)로 고쳐 절이 오게 맞춘다",
      "주절 동사 retries를 retrying으로 고쳐 분사로 바꾼다",
      "동사 drops를 dropped로 고쳐 수동태 구조로 바꾼다",
      "반복 횟수 three times 앞에 조건 접속사 unless를 붙인다"
    ],
    "answer": 0,
    "okMsg": "in case of 뒤에는 명사만 올 수 있고, 주어+동사 절(the connection drops) 앞에는 of를 뺀 in case(또는 if)를 써야 합니다!",
    "explanationHtml": "전치사구 <code>in case of</code> 뒤에는 명사구(<code>a connection drop</code>)만 가능하며, 문장 앞에는 접속사 <code>in case</code> 또는 <code>if</code>를 써야 합니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "다음 두 문장을 종합했을 때, <strong>최종적으로 403 에러가 반환되는 상황</strong>은?<br><blockquote><code>Access is granted provided that the token is valid. Otherwise, the server returns 403 unless the request originates from an internal health-check IP.</code></blockquote>",
    "choices": [
      "토큰이 유효하고 외부 IP에서 요청이 정상적으로 들어온 경우",
      "토큰이 무효하지만 내부 헬스체크 IP에서 요청이 온 경우",
      "토큰이 무효하고 헬스체크 IP도 아닌 곳에서 요청이 온 경우",
      "토큰이 유효하고 내부 헬스체크 IP에서 요청이 들어온 경우"
    ],
    "answer": 2,
    "okMsg": "토큰이 무효(Otherwise 진입)이면서 AND 내부 헬스체크 IP가 아닐 때(unless 조건 거짓) 403이 반환됩니다!",
    "explanationHtml": "1단계: 토큰이 유효하면 접근 허용. 2단계(<code>Otherwise</code>, 토큰 무효 시): 내부 헬스체크 IP가 아닌 한(<code>unless</code>) 403 반환. 따라서 3번만 403을 받습니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>The token expires unless refreshed.</code>를 코드로 옮기면?",
    "choices": [
      "expire(); refresh();",
      "if (refreshed) expire();",
      "if (!refreshed) expire();",
      "while (refreshed) expire();"
    ],
    "answer": 2,
    "okMsg": "unless = if not입니다.",
    "explanationHtml": "unless = if not입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>Access is allowed provided that TLS is active.</code>에서 <code>provided that</code>은?",
    "choices": [
      "TLS를 제공한 직후에 무조건",
      "TLS와 무관하게",
      "TLS가 꺼져 있더라도",
      "단, TLS가 활성화된 경우에만"
    ],
    "answer": 3,
    "okMsg": "provided that은 엄격한 조건 접속사입니다.",
    "explanationHtml": "provided that은 엄격한 조건 접속사입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>Check auth first; otherwise, return 401.</code>에서 <code>otherwise</code>는?",
    "choices": [
      "그렇지 않으면(else)",
      "동시에(while)",
      "반면에(whereas)",
      "그러므로(therefore)"
    ],
    "answer": 0,
    "okMsg": "otherwise는 코드의 else에 해당합니다.",
    "explanationHtml": "otherwise는 코드의 else에 해당합니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>Use fallback ___ disk failure.</code> 빈칸에 알맞은 표현은?",
    "choices": [
      "otherwise",
      "in case of",
      "unless",
      "provided that"
    ],
    "answer": 1,
    "okMsg": "명사구(disk failure) 앞에는 in case of를 씁니다.",
    "explanationHtml": "명사구(disk failure) 앞에는 in case of를 씁니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>Keep a backup in case the server crashes.</code>에서 <code>in case</code> 뒤의 형태는?",
    "choices": [
      "주어+동사(완전한 절)",
      "단일 형용사",
      "명령형 동사",
      "전치사 of + 명사"
    ],
    "answer": 0,
    "okMsg": "of 없는 in case는 접속사로 뒤에 절이 옵니다.",
    "explanationHtml": "of 없는 in case는 접속사로 뒤에 절이 옵니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>Do not retry unless the error is 503.</code>의 해석은?",
    "choices": [
      "에러 코드와 무관하게 무조건 재시도하라",
      "에러가 503이 아닌 한 재시도하지 마라",
      "에러가 503일 때 재시도하지 마라",
      "503 에러가 나면 무시하고 즉시 종료하라"
    ],
    "answer": 1,
    "okMsg": "503일 때만 재시도하라는 뜻입니다.",
    "explanationHtml": "503일 때만 재시도하라는 뜻입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>The cache stays valid provided that TTL has not elapsed.</code>의 해석은?",
    "choices": [
      "TTL이 모두 지나야만 캐시가 유효해진다",
      "TTL 만료와 무관하게 캐시가 영구 유지된다",
      "TTL이 지나지 않은 조건하에 캐시가 유지된다",
      "캐시가 만료되면 TTL 값이 자동으로 늘어난다"
    ],
    "answer": 2,
    "okMsg": "provided that = ~인 조건하에입니다.",
    "explanationHtml": "provided that = ~인 조건하에입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>Close the file handle; otherwise, a leak occurs.</code>의 해석은?",
    "choices": [
      "메모리 누수가 발생해야 파일 핸들이 닫힌다",
      "파일 핸들을 닫아라; 아니면 누수가 발생한다",
      "사용이 끝난 파일 핸들은 자동으로 안전하게 닫힌다",
      "파일 핸들을 명시적으로 닫으면 누수가 발생한다"
    ],
    "answer": 1,
    "okMsg": "otherwise = 그렇지 않으면입니다.",
    "explanationHtml": "otherwise = 그렇지 않으면입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "다음 중 조건·예외 표현이 <strong>아닌</strong> 것은?",
    "choices": [
      "in case of",
      "provided that",
      "unless",
      "consequently"
    ],
    "answer": 3,
    "okMsg": "consequently는 인과(결과) 부사입니다.",
    "explanationHtml": "consequently는 인과(결과) 부사입니다."
  },
  {
    "source": "EP.08 하",
    "stemHtml": "<code>Retries stop if the limit is reached.</code>와 같은 뜻은?",
    "choices": [
      "Retries continue if the limit is reached.",
      "Retries stop provided that the limit is zero.",
      "Retries stop unless the limit is reached.",
      "Retries continue unless the limit is reached."
    ],
    "answer": 3,
    "okMsg": "한도에 도달하면 멈춘다 = 한도에 도달하지 않는 한 계속된다입니다.",
    "explanationHtml": "한도에 도달하면 멈춘다 = 한도에 도달하지 않는 한 계속된다입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "<code>The server rejects requests unless a valid key is provided.</code>에서 요청이 <strong>허용되는</strong> 경우는?",
    "choices": [
      "키가 만료되었을 때",
      "유효한 키가 없을 때",
      "유효한 키가 제공되었을 때",
      "어떤 경우에도 허용 안 됨"
    ],
    "answer": 2,
    "okMsg": "if (!valid_key) reject()이므로 valid_key가 참이면 허용됩니다.",
    "explanationHtml": "if (!valid_key) reject()이므로 valid_key가 참이면 허용됩니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "빈칸 ㄱ, ㄴ에 알맞은 것은?<br><blockquote>ㄱ. <code>Switch to backup ( ㄱ ) power loss.</code><br>ㄴ. <code>Save state ( ㄴ ) the process crashes.</code></blockquote>",
    "choices": [
      "ㄱ-in case, ㄴ-in case of",
      "ㄱ-in case of, ㄴ-in case",
      "ㄱ-otherwise, ㄴ-in case of",
      "ㄱ-unless, ㄴ-otherwise"
    ],
    "answer": 1,
    "okMsg": "명사구 앞은 in case of, 절 앞은 in case입니다.",
    "explanationHtml": "명사구 앞은 in case of, 절 앞은 in case입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "문법적으로 <strong>어색한(이중 부정)</strong> 문장은?",
    "choices": [
      "Do not deploy unless tests do not pass.",
      "Pass tests; otherwise, block deployment.",
      "Do not deploy unless tests pass.",
      "Deploy only if all tests pass."
    ],
    "answer": 0,
    "okMsg": "unless 자체에 부정이 있으므로 뒤에 not을 또 쓰면 이중 부정이 됩니다.",
    "explanationHtml": "unless 자체에 부정이 있으므로 뒤에 not을 또 쓰면 이중 부정이 됩니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "<code>You may skip SSL verification, provided that you are on localhost.</code>에서 운영 서버에 적용하면?",
    "choices": [
      "운영 서버에서도 원하면 자유롭게 생략 가능하다",
      "로컬호스트 환경에서만 SSL 검증이 필수 조건이다",
      "로컬호스트가 아니므로 SSL 검증을 생략할 수 없다",
      "운영 서버 배포 시 SSL 검증 기능이 영구 삭제된다"
    ],
    "answer": 2,
    "okMsg": "provided that 조건이 깨지므로 생략 불가입니다.",
    "explanationHtml": "provided that 조건이 깨지므로 생략 불가입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "다음 중 <code>if (!A) { B; } else { C; }</code>와 일치하는 영어 서술은?",
    "choices": [
      "Execute A in case of B; otherwise, C.",
      "Execute C unless A; otherwise, execute B.",
      "Execute B provided that A; otherwise, execute C.",
      "Execute B unless A; otherwise, execute C."
    ],
    "answer": 3,
    "okMsg": "unless A가 !A 분기입니다.",
    "explanationHtml": "unless A가 !A 분기입니다."
  },
  {
    "source": "EP.08 중",
    "stemHtml": "<code>In case of mismatch, drop the packet.</code>을 접속사 절로 바꾼 것은?",
    "choices": [
      "In case a mismatch occurs, drop the packet.",
      "Otherwise a mismatch occurs, drop the packet.",
      "In case of a mismatch occurs, drop the packet.",
      "Unless a mismatch occurs, drop the packet."
    ],
    "answer": 0,
    "okMsg": "접속사 in case 뒤에 주어+동사 절을 씁니다.",
    "explanationHtml": "접속사 in case 뒤에 주어+동사 절을 씁니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "문법 오류를 바르게 수정한 것은?<br><blockquote><code>Enable fallback in case of the primary database becomes unreachable.</code></blockquote>",
    "choices": [
      "명령문 동사 Enable을 과거분사 Enabled로 고친다",
      "in case of를 in case(if)로 고친다",
      "동사 becomes를 현재분사 becoming으로 고친다",
      "형용사 unreachable을 동사 reach로 바꾸어 쓴다"
    ],
    "answer": 1,
    "okMsg": "뒤에 주어+동사 절이 왔으므로 of를 빼야 합니다.",
    "explanationHtml": "뒤에 주어+동사 절이 왔으므로 of를 빼야 합니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "다음 정책에서 <strong>캐시가 무효화(invalidated)되는</strong> 경우는?<br><blockquote><code>The cache remains active unless a write occurs; otherwise, it is invalidated unless locked by admin.</code></blockquote>",
    "choices": [
      "관리자가 잠갔고 별도 쓰기도 없을 때",
      "쓰기가 발생했고 관리자가 잠그지 않았을 때",
      "쓰기가 발생했지만 관리자가 잠가 두었을 때",
      "쓰기가 전혀 발생하지 않고 조회만 될 때"
    ],
    "answer": 1,
    "okMsg": "write 발생 → otherwise 진입 → !locked_by_admin일 때 무효화됩니다.",
    "explanationHtml": "write 발생 → otherwise 진입 → !locked_by_admin일 때 무효화됩니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "<code>The API returns 200 provided that auth passes; otherwise 401, unless the path is /health.</code>에서 미인증 상태로 <code>/health</code>를 호출하면?",
    "choices": [
      "내부 오류로 500 서버 에러가 반환된다",
      "경로와 무관하게 무조건 401 에러가 반환된다",
      "인증이 통과된 것으로 기록되고 403이 뜬다",
      "401 대신 예외적으로 통과(200)된다"
    ],
    "answer": 3,
    "okMsg": "unless the path is /health가 401의 예외 조건입니다.",
    "explanationHtml": "unless the path is /health가 401의 예외 조건입니다."
  },
  {
    "source": "EP.08 상",
    "stemHtml": "다음 중 <code>unless</code>를 잘못 번역해 보안 사고를 부르는 오역은?<br><blockquote><code>Block all external IPs unless whitelisted.</code></blockquote>",
    "choices": [
      "화이트리스트에 등록되지 않는 한 외부 IP를 차단하라",
      "화이트리스트에 등록된 외부 IP를 모두 차단하라",
      "화이트리스트 외 모든 외부 IP를 막아라",
      "화이트리스트에 없는 외부 IP를 모두 차단하라"
    ],
    "answer": 1,
    "okMsg": "unless whitelisted는 '화이트리스트에 없는 한'인데 반대로 오역했습니다.",
    "explanationHtml": "unless whitelisted는 '화이트리스트에 없는 한'인데 반대로 오역했습니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "다음 문장에서 <strong>원인</strong>과 <strong>결과</strong>를 올바르게 짝지은 것은?<br><blockquote><code>The validation failure resulted from the 4-byte rewrite.</code></blockquote>",
    "choices": [
      "원인: 검증 실패 / 결과: 4바이트 재작성",
      "원인: 4바이트 재작성 / 결과: 검증 실패",
      "원인: 검증 성공 / 결과: 4바이트 삭제",
      "원인: 패킷 암호화 / 결과: 4바이트 압축"
    ],
    "answer": 1,
    "okMsg": "A results from B는 'A(결과)가 B(원인)로부터 비롯되었다'라는 방향입니다!",
    "explanationHtml": "<code>result from</code>은 <code>[결과] ← [원인]</code> 방향이므로 원인은 <code>the 4-byte rewrite</code>, 결과는 <code>the validation failure</code>입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "다음 빈칸에 문법적으로 가장 알맞은 표현은?<br><blockquote><code>The service crashed ___ a corrupted configuration file.</code></blockquote>",
    "choices": [
      "because",
      "therefore",
      "due to",
      "consequently"
    ],
    "answer": 2,
    "okMsg": "뒤에 동사 없는 명사구(a corrupted configuration file)가 왔으므로 전치사구 due to가 정확합니다!",
    "explanationHtml": "<code>due to</code>(및 <code>because of</code>)는 전치사구이므로 뒤에 명사구가 오고, <code>because</code> 뒤에는 주어+동사 절이 와야 합니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "다음 중 <strong>[원인 → 결과]</strong> 방향을 나타내는 동사·표현과 거리가 <strong>먼</strong> 것은?",
    "choices": [
      "result in",
      "lead to",
      "trigger",
      "result from"
    ],
    "answer": 3,
    "okMsg": "result from만 [결과 ← 원인]으로 방향이 정반대입니다!",
    "explanationHtml": "<code>result in</code>, <code>lead to</code>, <code>trigger</code>는 모두 <code>원인 → 결과</code> 방향이고, <code>result from</code>은 <code>결과 ← 원인</code> 방향입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "다음 문장에서 세미콜론 뒤 <code>therefore</code>의 역할로 가장 적절한 것은?<br><blockquote><code>The signature became invalid; therefore, the gate rejected the packet.</code></blockquote>",
    "choices": [
      "앞 원인을 받아 뒤의 결론·결과를 이끈다",
      "앞 문장과 정반대되는 예외 조건을 제시한다",
      "앞 문장의 동작을 시간상 더 과거로 되돌린다",
      "앞 문장의 주어를 수동태 행위자로 전환한다"
    ],
    "answer": 0,
    "okMsg": "therefore(그러므로/따라서)는 앞선 원인의 논리적 결과를 이끄는 연결 부사입니다!",
    "explanationHtml": "<code>therefore</code>, <code>consequently</code>, <code>thus</code>는 모두 앞 문장을 원인으로 삼아 뒤 문장의 결과를 연결합니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "다음 문장의 가장 자연스러운 해석은?<br><blockquote><code>The missing lock led to a race condition.</code></blockquote>",
    "choices": [
      "레이스 컨디션 때문에 잠금이 누락되었다",
      "누락된 잠금이 레이스 컨디션으로 이어졌다",
      "잠금이 누락되지 않는 한 레이스 컨디션이 발생한다",
      "레이스 컨디션은 잠금 누락과 무관하게 종료되었다"
    ],
    "answer": 1,
    "okMsg": "A led to B는 'A가 B로 이어졌다(B를 초래했다)'라는 원인 → 결과 표현입니다!",
    "explanationHtml": "<code>lead to</code>의 과거형 <code>led to</code>는 <code>[원인] → [결과]</code> 방향을 나타냅니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "다음 세 문장의 빈칸 ㄱ, ㄴ, ㄷ에 들어갈 표현을 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>The timeout occurred ( ㄱ ) a slow database query.</code><br>ㄴ. <code>The slow query resulted ( ㄴ ) a timeout.</code><br>ㄷ. <code>The timeout resulted ( ㄷ ) a slow query.</code></blockquote>",
    "choices": [
      "ㄱ-because, ㄴ-from, ㄷ-in",
      "ㄱ-due to, ㄴ-in, ㄷ-from",
      "ㄱ-due to, ㄴ-from, ㄷ-in",
      "ㄱ-therefore, ㄴ-in, ㄷ-from"
    ],
    "answer": 1,
    "okMsg": "명사 앞 원인(due to) - 원인→결과(resulted in) - 결과←원인(resulted from)!",
    "explanationHtml": "ㄱ은 명사구 앞이므로 <code>due to</code>, ㄴ은 원인(느린 쿼리)→결과(타임아웃)이므로 <code>in</code>, ㄷ은 결과←원인이므로 <code>from</code>입니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "다음 보기 중 문법과 인과 방향이 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>The crash stemmed from a null pointer.</code> (널 포인터가 원인)<br>ㄴ. <code>Because of the server was overloaded, requests failed.</code><br>ㄷ. <code>The token expired; consequently, access was denied.</code></blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄷ이 참! ㄴ은 뒤에 주어+동사 절(the server was overloaded)이 왔으므로 Because of가 아니라 Because를 써야 합니다!",
    "explanationHtml": "ㄱ: <code>stem from</code>은 <code>result from</code>과 같은 <code>결과 ← 원인</code>(참). ㄴ: 절 앞에는 <code>because of</code> 불가(거짓). ㄷ: <code>consequently</code>로 결과 연결(참)."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "다음 두 문장 중 <strong>‘헤더 변조’를 원인으로 지목하는 문장</strong>으로 올바른 것은?<br><blockquote>(A) <code>The header rewrite resulted in the alert.</code><br>(B) <code>The header rewrite resulted from the alert.</code></blockquote>",
    "choices": [
      "(A)만 헤더 변조를 원인으로 지목한다",
      "(B)만 헤더 변조를 원인으로 지목한다",
      "(A)와 (B) 모두 헤더 변조를 원인으로 지목한다",
      "(A)와 (B) 모두 경보를 원인으로 지목한다"
    ],
    "answer": 0,
    "okMsg": "resulted in은 [원인 → 결과]이므로 (A)만 헤더 변조가 원인이고, (B)는 경보 때문에 헤더 변조가 일어났다는 정반대 뜻입니다!",
    "explanationHtml": "(A)는 헤더 변조 → 경보, (B)는 경보 → 헤더 변조로 인과 방향이 정반대입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "다음 장애 보고서 문장에는 인과 표현의 문법 오류가 1곳 숨어 있다. 올바르게 수정한 것은?<br><blockquote><code>Due to the proxy modified four bytes in the header, the checksum failed.</code></blockquote>",
    "choices": [
      "Due to를 Because(Since)로 고쳐 절이 오게 맞춘다",
      "failed를 resulted from으로 고쳐 결과를 앞으로 보낸다",
      "동사 modified를 modifying으로 고쳐 명사구로 쓴다",
      "목적어 four bytes 앞에 전치사 due to를 붙여 쓴다"
    ],
    "answer": 0,
    "okMsg": "the proxy modified ~는 주어+동사가 있는 완전한 절이므로 전치사구 Due to 대신 접속사 Because/Since를 써야 합니다!",
    "explanationHtml": "<code>Due to</code> 뒤에는 명사구(<code>the proxy's modification</code>)만 올 수 있고, 주어+동사 절 앞에는 접속사 <code>Because</code> 또는 <code>Since</code>를 써야 합니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "다음 3단계 인과 서술을 읽고, 사건이 일어난 <strong>시간 순서(최초 원인 → 중간 단계 → 최종 결과)</strong>를 바르게 배열한 것은?<br><blockquote><code>The service outage stemmed from a queue overflow, which was triggered by a retry storm; thus, clients received 503 errors.</code></blockquote>",
    "choices": [
      "503 에러 수신 → 큐 오버플로 → 재시도 폭풍 → 서비스 장애",
      "재시도 폭풍 → 큐 오버플로 → 서비스 장애 → 503 에러 수신",
      "서비스 장애 → 재시도 폭풍 → 큐 오버플로 → 503 에러 수신",
      "큐 오버플로 → 서비스 장애 → 재시도 폭풍 → 503 에러 수신"
    ],
    "answer": 1,
    "okMsg": "retry storm(최초 촉발) → queue overflow(중간) → service outage(발생) → 503 errors(최종 결과)!",
    "explanationHtml": "<code>triggered by a retry storm</code>이 최초 원인, 그로 인해 <code>queue overflow</code>가 발생했고, 그로부터 <code>service outage</code>가 비롯되었으며(<code>stemmed from</code>), 따라서(<code>thus</code>) 클라이언트가 503 에러를 받았습니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>Latency spiked due to a slow query.</code>에서 원인은?",
    "choices": [
      "spiked",
      "due to",
      "a slow query",
      "Latency spiked"
    ],
    "answer": 2,
    "okMsg": "due to 뒤가 원인입니다.",
    "explanationHtml": "due to 뒤가 원인입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>The bug led to a crash.</code>에서 결과는?",
    "choices": [
      "The bug",
      "a crash",
      "bug",
      "led to"
    ],
    "answer": 1,
    "okMsg": "lead to 뒤가 결과입니다.",
    "explanationHtml": "lead to 뒤가 결과입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>The crash resulted from a null pointer.</code>에서 원인은?",
    "choices": [
      "resulted from",
      "The crash",
      "a null pointer",
      "crash"
    ],
    "answer": 2,
    "okMsg": "result from 뒤가 원인입니다.",
    "explanationHtml": "result from 뒤가 원인입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>A null pointer resulted in a crash.</code>에서 결과는?",
    "choices": [
      "null",
      "A null pointer",
      "a crash",
      "resulted in"
    ],
    "answer": 2,
    "okMsg": "result in 뒤가 결과입니다.",
    "explanationHtml": "result in 뒤가 결과입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>The key expired; therefore, login failed.</code>에서 <code>therefore</code>의 뜻은?",
    "choices": [
      "~하지 않는 한",
      "~에도 불구하고",
      "그러므로(따라서)",
      "반면에"
    ],
    "answer": 2,
    "okMsg": "therefore는 결과를 이끕니다.",
    "explanationHtml": "therefore는 결과를 이끕니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>The outage stemmed from a bad config.</code>에서 <code>stem from</code>의 뜻은?",
    "choices": [
      "~로 이어지다",
      "~을 건너뛰다",
      "~에서 비롯되다(result from과 동일)",
      "~을 덮어쓰다"
    ],
    "answer": 2,
    "okMsg": "stem from = result from(결과 ← 원인)입니다.",
    "explanationHtml": "stem from = result from(결과 ← 원인)입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "빈칸에 알맞은 것은?<br><blockquote><code>The build failed ___ a syntax error.</code></blockquote>",
    "choices": [
      "thus",
      "therefore",
      "due to",
      "because"
    ],
    "answer": 2,
    "okMsg": "명사구 앞에는 due to를 씁니다.",
    "explanationHtml": "명사구 앞에는 due to를 씁니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "빈칸에 알맞은 것은?<br><blockquote><code>The build failed ___ a semicolon was missing.</code></blockquote>",
    "choices": [
      "therefore",
      "due to",
      "because of",
      "because"
    ],
    "answer": 3,
    "okMsg": "주어+동사 절 앞에는 because를 씁니다.",
    "explanationHtml": "주어+동사 절 앞에는 because를 씁니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "<code>Traffic surged; consequently, CPU hit 100%.</code>에서 <code>consequently</code>는?",
    "choices": [
      "반면에",
      "예를 들어",
      "그 결과(따라서)",
      "그렇지 않으면"
    ],
    "answer": 2,
    "okMsg": "consequently = therefore/thus입니다.",
    "explanationHtml": "consequently = therefore/thus입니다."
  },
  {
    "source": "EP.09 하",
    "stemHtml": "다음 중 <strong>[결과 ← 원인]</strong> 방향인 동사는?",
    "choices": [
      "result in in production",
      "trigger",
      "result from",
      "lead to"
    ],
    "answer": 2,
    "okMsg": "result from만 결과 ← 원인 방향입니다.",
    "explanationHtml": "result from만 결과 ← 원인 방향입니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "빈칸 ㄱ, ㄴ에 알맞은 전치사는?<br><blockquote>ㄱ. <code>Memory leak resulted ( ㄱ ) an OOM kill.</code><br>ㄴ. <code>OOM kill resulted ( ㄴ ) a memory leak.</code></blockquote>",
    "choices": [
      "ㄱ-from, ㄴ-in",
      "ㄱ-by, ㄴ-in",
      "ㄱ-in, ㄴ-from",
      "ㄱ-to, ㄴ-by"
    ],
    "answer": 2,
    "okMsg": "원인→결과는 in, 결과←원인은 from입니다.",
    "explanationHtml": "원인→결과는 in, 결과←원인은 from입니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "다음 중 문법적으로 <strong>틀린</strong> 문장은?",
    "choices": [
      "Due to the disk was full, writes failed.",
      "The disk was full; thus, writes failed.",
      "Due to a full disk, writes failed.",
      "Because the disk was full, writes failed."
    ],
    "answer": 0,
    "okMsg": "Due to 뒤에 주어+동사 절을 쓸 수 없습니다.",
    "explanationHtml": "Due to 뒤에 주어+동사 절을 쓸 수 없습니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "<code>A caused B.</code>를 <code>result from</code>을 써서 같은 뜻으로 바꾼 것은?",
    "choices": [
      "B resulted from A.",
      "B resulted in A.",
      "A stemmed from B.",
      "A resulted from B."
    ],
    "answer": 0,
    "okMsg": "원인 A가 결과 B를 유발 = B가 A로부터 비롯됨입니다.",
    "explanationHtml": "원인 A가 결과 B를 유발 = B가 A로부터 비롯됨입니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "<code>The missing lock triggered a race condition; thus, data was corrupted.</code>의 인과 순서는?",
    "choices": [
      "데이터 손상 → 레이스 컨디션 → 락 누락",
      "데이터 손상 → 락 누락 → 레이스 컨디션",
      "락 누락 → 레이스 컨디션 → 데이터 손상",
      "레이스 컨디션 → 락 누락 → 데이터 손상"
    ],
    "answer": 2,
    "okMsg": "triggered(→)와 thus(→)를 순서대로 따라갑니다.",
    "explanationHtml": "triggered(→)와 thus(→)를 순서대로 따라갑니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "다음 중 <code>because of</code>와 문법적으로 완전히 교체 가능한 표현은?",
    "choices": [
      "due to",
      "consequently",
      "therefore",
      "because"
    ],
    "answer": 0,
    "okMsg": "둘 다 명사구를 받는 전치사구입니다.",
    "explanationHtml": "둘 다 명사구를 받는 전치사구입니다."
  },
  {
    "source": "EP.09 중",
    "stemHtml": "<code>The timeout stemmed from high latency due to packet loss.</code>의 최초 원인은?",
    "choices": [
      "high latency",
      "The timeout",
      "stemmed",
      "packet loss"
    ],
    "answer": 3,
    "okMsg": "패킷 손실 → 높은 지연 → 타임아웃 순입니다.",
    "explanationHtml": "패킷 손실 → 높은 지연 → 타임아웃 순입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "오류를 바르게 고친 것은?<br><blockquote><code>Because of the token was expired, the server returned 401.</code></blockquote>",
    "choices": [
      "전치사구 Because of를 부사 Therefore로 고친다",
      "Because of를 Because(Since)로 고친다",
      "수동태 was expired를 현재분사 expiring으로 고친다",
      "주절 본동사 returned를 현재분사 returning으로 고친다"
    ],
    "answer": 1,
    "okMsg": "절 앞에는 of 없는 Because를 씁니다.",
    "explanationHtml": "절 앞에는 of 없는 Because를 씁니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "두 문장이 <strong>서로 반대 인과관계</strong>를 말하는 짝은?",
    "choices": [
      "(A) Y occurred due to X. / (B) X triggered Y.",
      "(A) X led to Y. / (B) Y stemmed from X.",
      "(A) X resulted in Y. / (B) X resulted from Y.",
      "(A) X happened; thus, Y. / (B) Y resulted from X."
    ],
    "answer": 2,
    "okMsg": "X resulted in Y(X→Y) vs X resulted from Y(Y→X)는 정반대입니다.",
    "explanationHtml": "X resulted in Y(X→Y) vs X resulted from Y(Y→X)는 정반대입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "<code>The crash resulted from a bug triggered by an update; consequently, we reverted v2.</code>의 시간 순서는?",
    "choices": [
      "업데이트 → 버그 촉발 → 충돌 → v2 롤백",
      "서비스 충돌 → 업데이트 → 버그 발생 → 롤백",
      "v2 롤백 → 업데이트 → 버그 → 충돌",
      "버그 발생 → 롤백 → 업데이트 → 충돌"
    ],
    "answer": 0,
    "okMsg": "triggered by(최초) → bug → crash → reverted v2 순입니다.",
    "explanationHtml": "triggered by(최초) → bug → crash → reverted v2 순입니다."
  },
  {
    "source": "EP.09 상",
    "stemHtml": "보고서 문장 <code>The rewrite resulted from the mismatch.</code>를 <code>resulted in</code>으로 오독하면 생기는 오류는?",
    "choices": [
      "긍정 서술이 부정문으로 바뀌어 버린다",
      "과거 사건의 시제가 미래 예고로 바뀐다",
      "두 표현의 의미 차이가 전혀 발생하지 않는다",
      "원인과 결과가 뒤바뀌어 재작성이 원인이 된다"
    ],
    "answer": 3,
    "okMsg": "in과 from의 방향이 180도 반대입니다.",
    "explanationHtml": "in과 from의 방향이 180도 반대입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "다음 성능 스펙에서 <code>up to 38ms</code>가 나타내는 정확한 수치 범위는?",
    "choices": [
      "38ms 초과 (> 38ms)",
      "최대 38ms 이하 (<= 38ms)",
      "최소 38ms 이상 (>= 38ms)",
      "정확히 38ms 미만 (< 38ms)"
    ],
    "answer": 1,
    "okMsg": "up to N과 at most N은 모두 '최대 N까지(<= N, 경계값 포함)'를 뜻합니다!",
    "explanationHtml": "<code>up to 38ms</code>는 상한선으로 38ms 이하(<code><= 38ms</code>)를 의미합니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "다음 문장에서 <code>While</code>의 의미로 가장 자연스러운 것은?<br><blockquote><code>While normal nodes drop bodies larger than 4KB, relay-09 buffers 64KB.</code></blockquote>",
    "choices": [
      "~하는 동안에 (시간)",
      "~인 반면에 (대조)",
      "~하기 때문에 (원인)",
      "~하지 않는 한 (조건)"
    ],
    "answer": 1,
    "okMsg": "두 노드(normal nodes vs relay-09)의 동작을 대비할 때 While은 whereas와 같은 '~인 반면에(대조)'로 쓰입니다!",
    "explanationHtml": "기술 문서에서 두 대상의 스펙이나 동작을 대조할 때 <code>While</code>은 <code>whereas</code>(‘~인 반면에’)와 동일한 의미로 쓰입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "다음 문장의 가장 자연스러운 해석은?<br><blockquote><code>The daemon copies encrypted blocks rather than skipping them.</code></blockquote>",
    "choices": [
      "데몬은 암호화된 블록을 건너뛰기보다는 복사한다",
      "데몬은 암호화된 블록을 복사한 뒤에 즉시 건너뛴다",
      "데몬은 암호화된 블록을 건너뛸 때만 복사를 허용한다",
      "데몬은 암호화된 블록을 복사하지 않고 삭제한다"
    ],
    "answer": 0,
    "okMsg": "A rather than B는 'B하기보다는 A하다'라는 대체·선택 표현입니다!",
    "explanationHtml": "<code>rather than</code>은 뒤의 동작(<code>skipping</code>) 대신 앞의 동작(<code>copies</code>)을 선택함을 뜻합니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "성능 제한 문장 <code>Idle threads must stay under 16.</code>를 만족하는 최대 정수 스레드 개수는?",
    "choices": [
      "15개",
      "16개",
      "17개",
      "18개"
    ],
    "answer": 0,
    "okMsg": "under 16은 16 미만(< 16, 16 불포함)이므로 정수 기준 최대 15개까지 허용됩니다!",
    "explanationHtml": "<code>under</code>와 <code>less than</code>은 경계값을 포함하지 않는 미만(<code>< 16</code>)이므로 최대 정수는 15입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "다음 중 ‘최대치(상한선)’를 나타내는 표현과 거리가 <strong>먼</strong> 것은?",
    "choices": [
      "up to 100",
      "at most 100",
      "must not exceed 100",
      "at least 100"
    ],
    "answer": 3,
    "okMsg": "at least 100은 '최소 100 이상(>= 100)'이라는 하한선 표현입니다!",
    "explanationHtml": "<code>up to</code>, <code>at most</code>, <code>not exceed</code>는 모두 <code><= 100</code>(상한선)이고, <code>at least</code>는 <code>>= 100</code>(하한선)입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "다음 수치 조건과 부등호 표기가 <strong>모두 올바르게</strong> 짝지어진 것은?<br><blockquote>ㄱ. <code>at least 64KB</code> — (가)<br>ㄴ. <code>at most 5ms</code> — (나)<br>ㄷ. <code>exceed 512MB</code> — (다)</blockquote>",
    "choices": [
      "ㄱ: ≤ 64KB, ㄴ: ≥ 5ms, ㄷ: 512MB 미만",
      "ㄱ: ≥ 64KB, ㄴ: ≤ 5ms, ㄷ: 512MB 초과",
      "ㄱ: 64KB 초과, ㄴ: 5ms 미만, ㄷ: ≥ 512MB",
      "ㄱ: ≥ 64KB, ㄴ: 5ms 미만, ㄷ: ≤ 512MB"
    ],
    "answer": 1,
    "okMsg": "at least(이상 ≥) - at most(이하 ≤) - exceed(초과)!",
    "explanationHtml": "<code>at least</code>는 이상(<code>>=</code>), <code>at most</code>는 이하(<code><=</code>), <code>exceed</code>는 초과(<code>></code>)입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "다음 보기 중 문법과 의미가 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>Instead of forwarding the header, it modifies it.</code><br>ㄴ. <code>Memory usage must not exceed 512MB.</code> → 512MB 딱 맞는 사용량은 허용된다.<br>ㄷ. <code>Relay-09 takes 38ms, whereas standard relays take 5ms.</code> → 두 중계기의 지연을 대조한다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 3,
    "okMsg": "ㄱ(instead of + -ing), ㄴ(not exceed 512 = 512 초과 금지이므로 512 포함 허용), ㄷ(whereas 대조) 모두 참입니다!",
    "explanationHtml": "<code>exceed 512MB</code>가 ‘512MB 초과(<code>> 512</code>)’이므로, 그 부정인 <code>must not exceed 512MB</code>는 <code><= 512MB</code>로 512MB까지는 허용됩니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "다음 두 문장의 <strong>동작 차이</strong>를 올바르게 비교한 것은?<br><blockquote>(A) <code>The cache stores at least 10 items.</code><br>(B) <code>The cache stores at most 10 items.</code></blockquote>",
    "choices": [
      "(A)는 10개 이하만 저장하고, (B)는 10개 이상을 저장한다",
      "(A)는 10개 이상(≥10), (B)는 10개 이하(≤10)를 저장한다",
      "(A)와 (B) 모두 정확히 10개만 저장한다는 동일한 제약이다",
      "(A)는 10개 미만(≤9)이고, (B)는 10개 초과(≥11)를 뜻한다"
    ],
    "answer": 1,
    "okMsg": "at least는 하한(>= 10), at most는 상한(<= 10)으로 방향이 정반대입니다!",
    "explanationHtml": "<code>at least 10</code>은 최소 10개 이상, <code>at most 10</code>은 최대 10개 이하입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "다음 영문 가이드에는 <code>instead of</code>의 문법 오류가 1곳 숨어 있다. 올바르게 수정한 것은?<br><blockquote><code>Instead of use plain HTTP, enable TLS for all internal API calls.</code></blockquote>",
    "choices": [
      "use를 using으로 고쳐 of 뒤 동명사를 맞춘다",
      "Instead of를 접속사 Whereas로 고쳐 대조 절을 만든다",
      "명령문 동사 enable을 enabling으로 고쳐 본동사를 없앤다",
      "all internal API calls를 under API calls로 바꾼다"
    ],
    "answer": 0,
    "okMsg": "instead of는 전치사구이므로 뒤에 동사원형(use)이 아니라 동명사(using)나 명사가 와야 합니다!",
    "explanationHtml": "전치사 <code>of</code> 뒤에는 동사원형이 올 수 없으므로 <code>Instead of using plain HTTP</code>로 고쳐야 합니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "다음 모니터링 경보 규칙을 적용했을 때, <strong>알람이 울리는(위반)</strong> 서버 상태는?<br><blockquote><code>An alert fires if memory exceeds 512MB, latency is at least 40ms, or active workers fall under 4.</code></blockquote>",
    "choices": [
      "메모리 512MB, 지연 39ms, 활성 워커 4개",
      "메모리 500MB, 지연 38ms, 활성 워커 5개",
      "메모리 512MB, 지연 40ms, 활성 워커 4개",
      "메모리 480MB, 지연 35ms, 활성 워커 4개"
    ],
    "answer": 2,
    "okMsg": "latency is at least 40ms(>= 40ms, 경계값 40 포함!) 조건에 정확히 걸려 3번에서 알람이 울립니다!",
    "explanationHtml": "512MB는 <code>exceeds 512MB</code>(<code>> 512</code>)에 안 걸리고, 워커 4개는 <code>under 4</code>(<code>< 4</code>)에 안 걸리지만, 지연 40ms는 <code>at least 40ms</code>(<code>>= 40</code>)에 해당해 알람이 울립니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>at most 10 retries</code>의 수치 범위는?",
    "choices": [
      "최소 10회 이상",
      "10회 미만",
      "최대 10회 이하 (10 포함)",
      "10회 초과"
    ],
    "answer": 2,
    "okMsg": "at most N = up to N = ≤ N입니다.",
    "explanationHtml": "at most N = up to N = ≤ N입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>at least 3 replicas</code>의 수치 범위는?",
    "choices": [
      "정확히 2개",
      "최대 3개 이하",
      "3개 미만",
      "최소 3개 이상 (3 포함)"
    ],
    "answer": 3,
    "okMsg": "at least N = ≥ N입니다.",
    "explanationHtml": "at least N = ≥ N입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>exceed 100ms</code>의 수치 범위는?",
    "choices": [
      "100ms 미만",
      "100ms 이상",
      "100ms 이하",
      "100ms 초과 (100 불포함)"
    ],
    "answer": 3,
    "okMsg": "exceed N = > N입니다.",
    "explanationHtml": "exceed N = > N입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>under 8 threads</code>를 만족하는 최대 정수는?",
    "choices": [
      "9",
      "7",
      "8",
      "10"
    ],
    "answer": 1,
    "okMsg": "under 8은 8 미만(< 8)입니다.",
    "explanationHtml": "under 8은 8 미만(< 8)입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>Redis is fast, whereas disk IO is slow.</code>에서 <code>whereas</code>는?",
    "choices": [
      "~하지 않는 한(조건)",
      "그러므로(결과)",
      "반면에(대조)",
      "왜냐하면(원인)"
    ],
    "answer": 2,
    "okMsg": "whereas는 대조 접속사입니다.",
    "explanationHtml": "whereas는 대조 접속사입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>Use JSON rather than XML.</code>의 뜻은?",
    "choices": [
      "JSON과 XML을 둘 다 버려라",
      "XML보다는 JSON을 사용하라",
      "JSON 대신 XML만 단독으로 사용하라",
      "JSON을 XML로 변환하라"
    ],
    "answer": 1,
    "okMsg": "A rather than B = B보다 A입니다.",
    "explanationHtml": "A rather than B = B보다 A입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>Instead of polling, use WebSockets.</code>의 뜻은?",
    "choices": [
      "폴링과 웹소켓을 동시에 끄라",
      "웹소켓 대신 폴링을 사용하라",
      "폴링하는 대신 웹소켓을 사용하라",
      "폴링이 끝나면 웹소켓을 삭제하라"
    ],
    "answer": 2,
    "okMsg": "Instead of A, B = A 대신 B입니다.",
    "explanationHtml": "Instead of A, B = A 대신 B입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>up to 500 users</code>에 500명 접속은 허용되는가?",
    "choices": [
      "접속이 차단된다",
      "허용되지 않는다 (499명까지)",
      "허용된다 (최대 500명 포함)",
      "501명부터 허용된다"
    ],
    "answer": 2,
    "okMsg": "up to N은 N을 포함합니다.",
    "explanationHtml": "up to N은 N을 포함합니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>While TCP guarantees order, UDP does not.</code>에서 <code>While</code>의 뜻은?",
    "choices": [
      "~인 반면에(대조)",
      "~할 때까지(기한)",
      "~하는 동안에(시간)",
      "~이기 때문에(원인)"
    ],
    "answer": 0,
    "okMsg": "두 프로토콜 대조 시 While은 '반면에'입니다.",
    "explanationHtml": "두 프로토콜 대조 시 While은 '반면에'입니다."
  },
  {
    "source": "EP.10 하",
    "stemHtml": "<code>less than 1% error</code>에 정확히 1% 에러는 포함되는가?",
    "choices": [
      "1% 초과만 포함된다",
      "포함되지 않는다 (1% 미만)",
      "항상 포함된다",
      "일반적으로 포함된다 (1% 이하)"
    ],
    "answer": 1,
    "okMsg": "less than N은 N 불포함(< N)입니다.",
    "explanationHtml": "less than N은 N 불포함(< N)입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "<code>Memory must not exceed 256MB.</code>에서 256MB 사용은?",
    "choices": [
      "메모리를 즉시 0으로 비워야 한다",
      "허용된다 (256MB 초과만 금지)",
      "최소 256MB 이상을 써야 한다",
      "위반이다 (255MB까지만 허용)"
    ],
    "answer": 1,
    "okMsg": "not exceed 256 = ≤ 256입니다.",
    "explanationHtml": "not exceed 256 = ≤ 256입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "문법적으로 <strong>올바른</strong> 문장은?",
    "choices": [
      "Whereas copy the buffer, pass a pointer.",
      "Instead of copying the buffer, pass a pointer.",
      "Instead of copy the buffer, pass a pointer on every request.",
      "At least copy the buffer, pass a pointer."
    ],
    "answer": 1,
    "okMsg": "instead of 뒤에는 동명사(-ing)나 명사가 와야 합니다.",
    "explanationHtml": "instead of 뒤에는 동명사(-ing)나 명사가 와야 합니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "<code>more than 10</code>과 <code>at least 10</code>의 차이는?",
    "choices": [
      "두 표현 사이에 수치상 차이가 전혀 없다",
      "두 표현 모두 10 이하의 범위만을 뜻한다",
      "전자는 10 불포함(11~), 후자는 10 포함(10~)",
      "전자는 10 포함(10~), 후자는 10 불포함(11~)"
    ],
    "answer": 2,
    "okMsg": "more than(>10) vs at least(≥10)입니다.",
    "explanationHtml": "more than(>10) vs at least(≥10)입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "<code>The parser skips comments rather than failing.</code>의 해석은?",
    "choices": [
      "주석이 없으면 파서 실행이 즉시 멈춘다",
      "파서가 주석 문자열을 코드로 직접 실행한다",
      "파서는 실패하기보다는 주석을 건너뛴다",
      "파서가 주석을 만나면 예외를 던지고 실패한다"
    ],
    "answer": 2,
    "okMsg": "A rather than B 구조입니다.",
    "explanationHtml": "A rather than B 구조입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "빈칸 ㄱ, ㄴ에 알맞은 것은?<br><blockquote><code>Latency stays ( ㄱ ) 20ms, ( ㄴ ) CPU stays under 50%.</code></blockquote>",
    "choices": [
      "ㄱ-whereas, ㄴ-up to",
      "ㄱ-rather than, ㄴ-at least",
      "ㄱ-up to, ㄴ-while",
      "ㄱ-exceed, ㄴ-instead of"
    ],
    "answer": 2,
    "okMsg": "상한 up to + 대조/병렬 while입니다.",
    "explanationHtml": "상한 up to + 대조/병렬 while입니다."
  },
  {
    "source": "EP.10 중",
    "stemHtml": "<code>Over 1000 requests failed.</code>가 뜻하는 최소 실패 정수 건수는?",
    "choices": [
      "1000건",
      "1001건",
      "999건",
      "500건"
    ],
    "answer": 1,
    "okMsg": "over 1000은 1000 초과(> 1000)입니다.",
    "explanationHtml": "over 1000은 1000 초과(> 1000)입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "오류를 바르게 고친 것은?<br><blockquote><code>Instead of write to disk, buffer events in memory.</code></blockquote>",
    "choices": [
      "write를 writing으로 고친다",
      "in memory를 on memory로 고친다",
      "buffer를 buffering으로 고친다",
      "Instead of를 Whereas로 고친다"
    ],
    "answer": 0,
    "okMsg": "전치사 of 뒤에는 동명사 writing이 와야 합니다.",
    "explanationHtml": "전치사 of 뒤에는 동명사 writing이 와야 합니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "규칙 <code>Reject if size exceeds 10MB, items are under 1, or retries are at least 5.</code>에 걸려 <strong>거절되는</strong> 요청은?",
    "choices": [
      "크기 9MB, 항목 1개, 재시도 4회",
      "크기 10MB, 항목 10개, 재시도 4회",
      "크기 10MB, 항목 2개, 재시도 5회",
      "크기 9MB, 항목 5개, 재시도 0회"
    ],
    "answer": 2,
    "okMsg": "retries are at least 5(≥5) 조건에 정확히 걸립니다.",
    "explanationHtml": "retries are at least 5(≥5) 조건에 정확히 걸립니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "규칙 <code>Allow up to 60 req/min; block if over 60.</code>에서 분당 60건 요청은?",
    "choices": [
      "차단된다",
      "허용된다 (up to 60 포함, over 60 불포함)",
      "59건까지만 허용된다",
      "무조건 503 에러가 난다"
    ],
    "answer": 1,
    "okMsg": "up to 60(≤60)은 허용, over 60(>60)부터 차단입니다.",
    "explanationHtml": "up to 60(≤60)은 허용, over 60(>60)부터 차단입니다."
  },
  {
    "source": "EP.10 상",
    "stemHtml": "<code>While v1 buffered up to 4KB, v2 streams chunks rather than buffering.</code>의 핵심 변화는?",
    "choices": [
      "v1과 v2 모두 메모리 버퍼링 자체를 전면 금지한다",
      "v2는 최대 버퍼 크기를 기존 4KB에서 8KB로 늘렸다",
      "v2는 스트리밍 대신 4KB 고정 버퍼링을 강제한다",
      "v1은 최대 4KB 버퍼링, v2는 청크 스트리밍을 쓴다"
    ],
    "answer": 3,
    "okMsg": "While 대조 + rather than 대체를 정확히 읽어야 합니다.",
    "explanationHtml": "While 대조 + rather than 대체를 정확히 읽어야 합니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "다음 문장에서 <code>hardly</code>의 올바른 의미와 해석은?<br><blockquote><code>Modern tools can hardly isolate legacy kernel hooks.</code></blockquote>",
    "choices": [
      "열심히 — 최신 도구는 레거시 커널 훅을 열심히 격리할 수 있다",
      "거의 ~않다 — 최신 도구는 레거시 커널 훅을 거의 격리 못 한다",
      "반드시 — 최신 도구는 레거시 커널 훅을 반드시 격리해야 한다",
      "빠르게 — 최신 도구는 레거시 커널 훅을 지연 없이 빠르게 격리한다"
    ],
    "answer": 1,
    "okMsg": "hardly는 '열심히'가 아니라 '거의 ~하지 않는다'라는 준부정 부사입니다!",
    "explanationHtml": "<code>hardly</code>, <code>rarely</code>, <code>seldom</code>, <code>barely</code>는 <code>not</code> 없이 문장을 부정하는 준부정 부사입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "기술 문서에서 <code>This API is no longer supported.</code>의 정확한 의미는?",
    "choices": [
      "이 API는 이전보다 더 오래 지원된다",
      "이 API는 더 이상 지원되지 않는다",
      "이 API는 아직 출시되지 않았다",
      "이 API는 관리자 계정에서만 지원된다"
    ],
    "answer": 1,
    "okMsg": "no longer는 과거에는 되었으나 '더 이상 ~하지 않는다'라는 상태 종료를 뜻합니다!",
    "explanationHtml": "<code>no longer</code>(= <code>not ... anymore</code>)는 기존 지원이나 동작이 중단되었음을 나타냅니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "다음 문장의 올바른 해석은?<br><blockquote><code>Neither the sandbox nor the firewall blocks the hook.</code></blockquote>",
    "choices": [
      "샌드박스와 방화벽 둘 다 그 훅을 완벽히 차단한다",
      "샌드박스는 훅을 차단하지만 방화벽은 차단하지 못한다",
      "샌드박스도 방화벽도 둘 다 그 훅을 차단하지 못한다",
      "샌드박스나 방화벽 중 하나만 훅을 차단하면 충분하다"
    ],
    "answer": 2,
    "okMsg": "Neither A nor B는 'A도 B도 둘 다 ~아니다'라는 양쪽 전체 부정입니다!",
    "explanationHtml": "동사 <code>blocks</code>가 긍정형이라도 <code>Neither A nor B</code>가 주어이면 양쪽 모두 부정합니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "다음 중 ‘거의 ~하지 않는다’라는 준부정 부사 계열에 속하지 <strong>않는</strong> 것은?",
    "choices": [
      "hardly",
      "rarely",
      "seldom",
      "frequently"
    ],
    "answer": 3,
    "okMsg": "frequently는 '자주/빈번하게'라는 긍정 빈도 부사입니다!",
    "explanationHtml": "<code>hardly</code>, <code>rarely</code>, <code>seldom</code>은 준부정 부사이고, <code>frequently</code>는 ‘자주’를 뜻합니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "다음 부분 부정 문장 <code>Not all traces are recoverable.</code>의 정확한 의미는?",
    "choices": [
      "모든 흔적이 단 하나의 예외도 없이 전부 복구 불가능하다",
      "모든 흔적이 다 복구 가능한 것은 아니다(일부 불가)",
      "모든 흔적이 관리자 개입 없이 자동으로 완벽히 복구된다",
      "흔적이 하나도 남아 있지 않아 별도의 복구가 불필요하다"
    ],
    "answer": 1,
    "okMsg": "not all은 전체 부정이 아니라 '모두 ~한 것은 아니다(일부는 아니고 일부는 맞다)'라는 부분 부정입니다!",
    "explanationHtml": "<code>not all</code>, <code>not always</code>, <code>not every</code>는 전체를 부정하는 것이 아니라 ‘일부 예외가 있음’을 나타내는 부분 부정입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "다음 표현과 그 의미가 <strong>모두 올바르게</strong> 짝지어진 것은?<br><blockquote>ㄱ. <code>only if A</code> — (가)<br>ㄴ. <code>no longer</code> — (나)<br>ㄷ. <code>not always</code> — (다)</blockquote>",
    "choices": [
      "ㄱ-더 이상 ~않다, ㄴ-오직 A인 경우에만, ㄷ-항상 ~인 것은 아니다",
      "ㄱ-오직 A인 경우에만, ㄴ-더 이상 ~않다, ㄷ-항상 ~인 것은 아니다",
      "ㄱ-오직 A인 경우에만, ㄴ-항상 ~인 것은 아니다, ㄷ-절대 ~않다",
      "ㄱ-A가 아닌 한, ㄴ-더 이상 ~않다, ㄷ-거의 ~않다"
    ],
    "answer": 1,
    "okMsg": "only if(오직 ~인 경우에만) - no longer(더 이상 ~않다) - not always(항상 ~인 것은 아니다)!",
    "explanationHtml": "ㄱ은 엄격한 조건(<code>only if</code>), ㄴ은 상태 종료(<code>no longer</code>), ㄷ은 부분 부정(<code>not always</code>)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "다음 보기 중 영문 문장과 해석이 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>This error rarely occurs in production.</code> → 이 에러는 운영 환경에서 거의 발생하지 않는다.<br>ㄴ. <code>The build succeeds only if all tests pass.</code> → 모든 테스트가 통과한 경우에만 빌드가 성공한다.<br>ㄷ. <code>Neither A nor B is valid.</code> → A와 B 중 하나는 반드시 유효하다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ의 Neither A nor B는 'A도 B도 둘 다 유효하지 않다'입니다!",
    "explanationHtml": "ㄱ: <code>rarely</code>=거의 ~않다(참). ㄴ: <code>only if</code>=오직 ~인 경우에만(참). ㄷ: <code>Neither ~ nor ~</code>는 둘 다 부정(거짓)."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "다음 두 문장의 의미 차이로 가장 알맞은 것은?<br><blockquote>(A) <code>None of the logs were recovered.</code><br>(B) <code>Not all of the logs were recovered.</code></blockquote>",
    "choices": [
      "(A)는 일부 로그만 복구되었음을 뜻하고, (B)는 단 하나도 복구되지 않았음을 뜻한다",
      "(A)는 단 하나도 복구되지 않음을, (B)는 전부 복구된 것은 아님을 뜻한다",
      "(A)와 (B) 모두 전체 로그가 100% 완전히 복구되었다는 동일한 결과를 뜻한다",
      "(A)는 미래의 백업 복구 계획이고, (B)는 과거의 복구 완료 기록을 뜻한다"
    ],
    "answer": 1,
    "okMsg": "None of(전체 부정: 0%) vs Not all of(부분 부정: 100%는 아님)!",
    "explanationHtml": "<code>None</code>은 전체 부정(단 하나도 ~않다), <code>Not all</code>은 부분 부정(모두 ~한 것은 아니다)입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "다음 영문 기술 문장에는 부정 표현의 문법 오류가 1곳 숨어 있다. 올바르게 수정한 것은?<br><blockquote><code>The legacy script cannot hardly run without administrator privileges.</code></blockquote>",
    "choices": [
      "cannot hardly를 can hardly로 고쳐 이중 부정을 없앤다",
      "without을 with로 바꾸어 관리자 권한이 없어도 항상 실행되게 고친다",
      "run을 running으로 고쳐 문장 전체를 행위자 없는 수동태로 전환한다",
      "hardly를 rarely로 교체하고 부정 조동사 cannot은 원래대로 유지한다"
    ],
    "answer": 0,
    "okMsg": "hardly 자체가 이미 부정 의미를 가지므로 cannot과 함께 쓰면 이중 부정 오류가 됩니다! can hardly가 맞습니다!",
    "explanationHtml": "준부정 부사 <code>hardly</code>, <code>rarely</code>, <code>barely</code>는 <code>not</code>과 함께 쓰지 않고 <code>can hardly run</code>처럼 긍정 조동사와 결합합니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "다음 레거시 모듈 주의사항을 정확히 읽었을 때, <strong>원문 아카이브가 삭제되지 않고 안전하게 보존되는 경우</strong>는?<br><blockquote><code>The raw archive survives only if the dry-run flag is passed before execution. Neither default settings nor sandbox mode disables the purge hook.</code></blockquote>",
    "choices": [
      "드라이런 플래그 없이 샌드박스 모드에서 실행한 경우",
      "기본 설정으로 실행한 뒤 실행 도중에 드라이런 플래그를 추가한 경우",
      "실행 전에 드라이런 플래그를 먼저 전달한 뒤 실행한 경우",
      "기본 설정과 샌드박스 모드를 동시에 켜고 드라이런 플래그는 생략한 경우"
    ],
    "answer": 2,
    "okMsg": "only if the dry-run flag is passed before execution(실행 전 드라이런 플래그 전달) 조건을 만족하는 3번만 살아남습니다!",
    "explanationHtml": "기본 설정도 샌드박스 모드도 삭제 훅을 끄지 못하며(<code>Neither ~ nor ~</code>), 오직 실행 전 드라이런 플래그를 전달한 경우(<code>only if ~ before execution</code>)에만 아카이브가 보존됩니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>The service rarely fails.</code>의 정확한 해석은?",
    "choices": [
      "서비스가 자주 실패한다",
      "서비스가 반드시 실패한다",
      "서비스가 거의 실패하지 않는다",
      "서비스가 즉시 종료된다"
    ],
    "answer": 2,
    "okMsg": "rarely는 '거의 ~하지 않는다'는 준부정 부사입니다.",
    "explanationHtml": "rarely는 '거의 ~하지 않는다'는 준부정 부사입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>v1 is no longer available.</code>의 뜻은?",
    "choices": [
      "v1은 더 이상 사용할 수 없다",
      "v1이 기본값으로 승격되었다",
      "v1은 이전보다 더 길게 제공된다",
      "v1은 아직 출시 전이다"
    ],
    "answer": 0,
    "okMsg": "no longer = 더 이상 ~않다입니다.",
    "explanationHtml": "no longer = 더 이상 ~않다입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>Neither A nor B passed.</code>의 뜻은?",
    "choices": [
      "A와 B 두 항목 모두 정상 통과했다",
      "A만 통과하고 B는 검증에 실패했다",
      "A도 B도 둘 다 통과하지 못했다",
      "A와 B 중 적어도 하나는 통과했다"
    ],
    "answer": 2,
    "okMsg": "Neither A nor B는 양쪽 전체 부정입니다.",
    "explanationHtml": "Neither A nor B는 양쪽 전체 부정입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>The script runs only if root is active.</code>의 뜻은?",
    "choices": [
      "root가 꺼져 있어도 스크립트가 항상 실행된다",
      "오직 root가 활성화된 경우에만 실행된다",
      "root가 활성화되면 스크립트 실행이 중단된다",
      "root 권한 여부와 무관하게 자동으로 실행된다"
    ],
    "answer": 1,
    "okMsg": "only if는 엄격한 필요조건입니다.",
    "explanationHtml": "only if는 엄격한 필요조건입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>Not all warnings are critical.</code>의 뜻은?",
    "choices": [
      "단 하나의 경고도 시스템에 치명적이지 않다",
      "발생한 모든 경고가 예외 없이 전부 치명적이다",
      "모든 경고가 치명적인 것은 아니다(일부만 해당)",
      "운영 환경에서는 경고가 아예 발생하지 않는다"
    ],
    "answer": 2,
    "okMsg": "Not all은 부분 부정입니다.",
    "explanationHtml": "Not all은 부분 부정입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>We barely met the 50ms SLA.</code>에서 <code>barely</code>는?",
    "choices": [
      "가까스로·거의 ~않게",
      "절대적으로",
      "항상",
      "여유롭게"
    ],
    "answer": 0,
    "okMsg": "barely는 준부정/극소 부사입니다.",
    "explanationHtml": "barely는 준부정/극소 부사입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>This hook is seldom triggered.</code>에서 <code>seldom</code>은?",
    "choices": [
      "쉽게",
      "거의 ~하지 않는다",
      "반드시",
      "매초마다"
    ],
    "answer": 1,
    "okMsg": "seldom = rarely(거의 ~않다)입니다.",
    "explanationHtml": "seldom = rarely(거의 ~않다)입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>Caching is not always safe.</code>의 뜻은?",
    "choices": [
      "캐싱이 항상 안전한 것은 아니다",
      "캐싱이 이미 삭제되었다",
      "캐싱은 절대 안전하지 않다",
      "캐싱은 언제나 100% 안전하다"
    ],
    "answer": 0,
    "okMsg": "not always는 부분 부정입니다.",
    "explanationHtml": "not always는 부분 부정입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>hardly</code>의 올바른 뜻은?",
    "choices": [
      "빠르게",
      "열심히",
      "거의 ~하지 않는다",
      "단단하게"
    ],
    "answer": 2,
    "okMsg": "hardly는 hard의 부사가 아니라 준부정 부사입니다.",
    "explanationHtml": "hardly는 hard의 부사가 아니라 준부정 부사입니다."
  },
  {
    "source": "EP.11 하",
    "stemHtml": "<code>None of the nodes replied.</code>의 뜻은?",
    "choices": [
      "첫 노드만 응답했다",
      "단 하나의 노드도 응답하지 않았다",
      "일부 노드는 응답했다",
      "모든 노드가 응답했다"
    ],
    "answer": 1,
    "okMsg": "None of는 0% 전체 부정입니다.",
    "explanationHtml": "None of는 0% 전체 부정입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "문법 오류가 있는 이중 부정 문장은?",
    "choices": [
      "Neither v1 nor v2 is supported.",
      "The parser rarely reads v1 files.",
      "The parser cannot hardly read v1 files.",
      "The parser can hardly read v1 files by default."
    ],
    "answer": 2,
    "okMsg": "hardly 자체가 부정이므로 cannot과 같이 쓰면 이중 부정입니다.",
    "explanationHtml": "hardly 자체가 부정이므로 cannot과 같이 쓰면 이중 부정입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "<code>None of the tests passed.</code> vs <code>Not all of the tests passed.</code> 차이는?",
    "choices": [
      "전자는 0개 통과, 후자는 일부만 통과",
      "두 문장의 의미 차이가 전혀 없다",
      "전자는 일부 통과, 후자는 0개 통과",
      "두 문장 모두 100% 전체 통과를 뜻한다"
    ],
    "answer": 0,
    "okMsg": "None(전체 부정) vs Not all(부분 부정)입니다.",
    "explanationHtml": "None(전체 부정) vs Not all(부분 부정)입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "<code>Neither the client nor the server logs raw keys.</code>에서 원본 키를 로깅하는 쪽은?",
    "choices": [
      "둘 다 로깅하지 않는다",
      "둘 다 로깅한다",
      "클라이언트만 로깅한다",
      "서버만 로깅한다"
    ],
    "answer": 0,
    "okMsg": "Neither A nor B는 둘 다 부정합니다.",
    "explanationHtml": "Neither A nor B는 둘 다 부정합니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "빈칸에 알맞은 준부정 부사는?<br><blockquote><code>Legacy v1 is ___ used in modern deployments.</code></blockquote>",
    "choices": [
      "frequently",
      "always",
      "rarely",
      "strongly"
    ],
    "answer": 2,
    "okMsg": "문맥상 거의 쓰이지 않으므로 rarely가 맞습니다.",
    "explanationHtml": "문맥상 거의 쓰이지 않으므로 rarely가 맞습니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "<code>The job commits only if all checks succeed.</code>에서 10개 중 9개만 성공하면?",
    "choices": [
      "부분 커밋된다",
      "커밋되지 않는다",
      "체크를 건너뛴다",
      "자동으로 성공 처리된다"
    ],
    "answer": 1,
    "okMsg": "only if all checks succeed이므로 1개라도 실패하면 커밋 불가입니다.",
    "explanationHtml": "only if all checks succeed이므로 1개라도 실패하면 커밋 불가입니다."
  },
  {
    "source": "EP.11 중",
    "stemHtml": "<code>Older clients are no longer supported.</code>와 같은 뜻은?",
    "choices": [
      "Older clients are always supported in production.",
      "Older clients are not supported anymore.",
      "Older clients are supported longer.",
      "Older clients are newly supported."
    ],
    "answer": 1,
    "okMsg": "no longer = not ... anymore입니다.",
    "explanationHtml": "no longer = not ... anymore입니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "오류를 고친 것은?<br><blockquote><code>This tool doesn't rarely crash under load.</code></blockquote>",
    "choices": [
      "doesn't rarely를 rarely로 고쳐 이중 부정을 뺀다",
      "전치사 under를 on으로 고쳐 부하 조건을 바꾼다",
      "rarely를 hardly로 바꾸고 조동사 doesn't는 유지한다",
      "본동사 crash를 현재분사 crashing으로 바꾸어 쓴다"
    ],
    "answer": 0,
    "okMsg": "rarely는 부정 의미라 doesn't와 결합할 수 없습니다.",
    "explanationHtml": "rarely는 부정 의미라 doesn't와 결합할 수 없습니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "<code>Neither default mode nor debug mode enables encryption; data is encrypted only if TLS_STRICT=1.</code>에서 암호화가 켜지는 경우는?",
    "choices": [
      "어떤 모드나 설정에서도 절대 켜지지 않는다",
      "별도 설정 없이 기본 모드에서 자동으로 켜진다",
      "TLS_STRICT=1일 때만 켜진다",
      "개발용 디버그 모드에서 자동으로 켜진다"
    ],
    "answer": 2,
    "okMsg": "Neither ~ nor로 둘 다 꺼짐, only if TLS_STRICT=1일 때만 켜집니다.",
    "explanationHtml": "Neither ~ nor로 둘 다 꺼짐, only if TLS_STRICT=1일 때만 켜집니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "<code>Not every timeout results from network loss.</code>에서 추론 가능한 사실은?",
    "choices": [
      "네트워크 손실은 어떤 경우에도 타임아웃을 일으키지 않는다",
      "패치 이후에는 타임아웃 오류가 더 이상 발생하지 않는다",
      "네트워크 손실 외 다른 원인으로 타임아웃이 날 수 있다",
      "발생하는 모든 타임아웃은 100% 네트워크 손실 때문이다"
    ],
    "answer": 2,
    "okMsg": "부분 부정(Not every)은 예외 원인의 존재를 시사합니다.",
    "explanationHtml": "부분 부정(Not every)은 예외 원인의 존재를 시사합니다."
  },
  {
    "source": "EP.11 상",
    "stemHtml": "<code>Barely 2% of packets hit the fallback path.</code>의 해석은?",
    "choices": [
      "겨우 2% 남짓한 패킷만 폴백 경로를 탔다",
      "설정에 의해 폴백 경로가 완전히 비활성화됐다",
      "전체의 2%를 초과하는 패킷은 모두 폐기됐다",
      "전체 중 98%의 패킷이 폴백 경로로 우회했다"
    ],
    "answer": 0,
    "okMsg": "Barely + 수치는 '겨우 ~에 불과한'입니다.",
    "explanationHtml": "Barely + 수치는 '겨우 ~에 불과한'입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "원격 인증 서버에서 네트워크 호출을 통해 키를 받아오는 함수 이름으로 가장 적절한 동사 접두사는?",
    "choices": [
      "get",
      "fetch",
      "is",
      "has"
    ],
    "answer": 1,
    "okMsg": "fetch는 네트워크나 DB 등 외부에서 지연·실패 가능성이 있는 데이터를 가져올 때 쓰는 단골 동사입니다!",
    "explanationHtml": "메모리 접근은 <code>get</code>, 네트워크·DB 원격 조회는 <code>fetch</code>를 쓰는 것이 실무 관례입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "다음 중 참·거짓(Boolean) 값을 담는 변수 이름으로 가장 <strong>부적절한</strong> 것은?",
    "choices": [
      "isValid",
      "hasPermission",
      "canRetry",
      "isNotInvalid"
    ],
    "answer": 3,
    "okMsg": "isNotInvalid는 이중 부정으로 가독성을 해치고 조건문 버그를 유발하므로 긍정형 isValid를 써야 합니다!",
    "explanationHtml": "불리언 이름은 긍정형(<code>isValid</code>, <code>hasPermission</code>, <code>canRetry</code>)으로 지어야 <code>!</code> 연산자와 결합할 때 헷갈리지 않습니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "실무 코드에서 자주 쓰이는 표준 약어 <code>ctx</code>와 <code>buf</code>가 각각 뜻하는 원어 조합은?",
    "choices": [
      "context — buffer",
      "control — backup",
      "counter — binary",
      "content — branch"
    ],
    "answer": 0,
    "okMsg": "ctx는 context(문맥/실행 환경), buf는 buffer(임시 저장 공간)의 표준 약어입니다!",
    "explanationHtml": "<code>ctx</code> = <code>context</code>, <code>buf</code> = <code>buffer</code>는 C, Go, Rust, Python 등 전 언어에서 통용되는 표준 약어입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "문자열로 들어온 HTTP 헤더를 분석해 키-값 구조로 변환하는 함수명으로 가장 자연스러운 것은?",
    "choices": [
      "parseHeader()",
      "headerWork() (not applicable here)",
      "isHeader()",
      "headers()"
    ],
    "answer": 0,
    "okMsg": "함수명은 동사+명사 조합이 기본이며, 문자열을 구조화해 해석할 때는 parse가 가장 정확합니다!",
    "explanationHtml": "<code>parse</code>는 원시 텍스트·바이트를 문법에 따라 해석할 때 쓰는 대표 동사입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "여러 개의 세션 토큰을 담고 있는 배열 변수의 이름으로 가장 알맞은 것은?",
    "choices": [
      "token",
      "tokens",
      "isToken",
      "getToken"
    ],
    "answer": 1,
    "okMsg": "배열·리스트 같은 컬렉션은 복수형(tokens)으로 지어야 단일 객체와 헷갈리지 않습니다!",
    "explanationHtml": "단일 값은 단수(<code>token</code>), 컬렉션은 복수(<code>tokens</code>)를 쓰는 것이 기본 네이밍 규칙입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "다음 함수의 역할 설명에 알맞은 동사 접두사를 순서대로 짝지은 것은?<br><blockquote>ㄱ. 체크섬 해시값을 수학적으로 새로 계산하다<br>ㄴ. 원시 JSON 문자열을 객체로 구문 분석하다<br>ㄷ. 외부 API에서 최신 설정을 원격 조회하다</blockquote>",
    "choices": [
      "ㄱ-parse, ㄴ-compute, ㄷ-fetch",
      "ㄱ-compute, ㄴ-parse, ㄷ-fetch",
      "ㄱ-fetch, ㄴ-compute, ㄷ-parse",
      "ㄱ-compute, ㄴ-fetch, ㄷ-parse"
    ],
    "answer": 1,
    "okMsg": "연산 계산(compute) - 구문 분석(parse) - 원격 조회(fetch)!",
    "explanationHtml": "ㄱ은 <code>compute</code>, ㄴ은 <code>parse</code>, ㄷ은 <code>fetch</code>가 가장 정확한 실무 동사입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "다음 보기 중 실무 네이밍 원칙에 <strong>부합하는 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>shouldFlushBuffer</code> — 버퍼를 비워야 하는지 나타내는 불리언<br>ㄴ. <code>req / res / cfg</code> — 널리 합의된 표준 약어<br>ㄷ. <code>proc_x(f1, f2)</code> — 함수 길이를 줄여 가독성을 높인 모범 사례</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ처럼 의미를 알 수 없는 임의 약어(proc_x, f1, f2)는 가독성을 망치는 최악의 습관입니다!",
    "explanationHtml": "<code>should~</code> 불리언과 <code>req/res/cfg</code> 표준 약어는 좋지만, <code>proc_x(f1, f2)</code>는 의도를 숨기는 나쁜 네이밍입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "코드 리뷰에서 <code>if (!isNotDisabled)</code>라는 조건문을 발견했을 때, 가장 올바른 리팩토링 방안은?",
    "choices": [
      "변수명을 isEnabled로 바꾸고 if (!isEnabled)로 쓴다",
      "변수명을 isDisabled로 바꾸고 if (!isDisabled)로 쓴다",
      "변수명을 isEnabled로 바꾸고 if (isEnabled)로 쓴다",
      "변수명을 flag1로 바꾸고 의미를 설명하는 주석을 세 줄 단다"
    ],
    "answer": 0,
    "okMsg": "isNotDisabled = 활성화됨(isEnabled)이므로, !isNotDisabled는 if (!isEnabled)와 논리적으로 완전히 동일합니다!",
    "explanationHtml": "<code>isNotDisabled</code>는 ‘활성화된 상태(<code>isEnabled</code>)’를 뜻하므로, 그 부정인 <code>!isNotDisabled</code>는 ‘활성화되지 않은 상태’ 즉 <code>if (!isEnabled)</code>와 논리적으로 같습니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "다음 영문 함수 시그니처에서 <strong>네이밍 관례상 오해를 부르는 가장 큰 문제점</strong>은?<br><blockquote><code>List&lt;User&gt; getUser(String query)</code></blockquote>",
    "choices": [
      "반환 타입이 복수인데 함수명은 단수라 단일 객체로 오해한다",
      "매개변수 이름 query는 데이터베이스에서 쓸 수 없는 예약어다",
      "get이라는 동사는 영어 문법상 명사 User 앞에 붙일 수 없다",
      "String 입력을 받을 때는 함수명 앞에 반드시 is를 붙여야 한다"
    ],
    "answer": 0,
    "okMsg": "여러 사용자를 담은 리스트를 반환한다면 getUsers()나 fetchUsers()처럼 복수형으로 지어야 호출자가 단수로 착각하지 않습니다!",
    "explanationHtml": "반환 타입이 컬렉션(<code>List&lt;User&gt;</code>)인데 함수명이 단수(<code>getUser</code>)이면 호출자가 단일 객체를 기대해 버그를 유발합니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "다음 네 가지 식별자 중 <strong>동료 개발자가 내부 구현을 열어 보지 않고도 의도와 반환 타입을 가장 정확히 예측할 수 있는</strong> 것은?",
    "choices": [
      "doCheck(a, b)",
      "processData2(list) (not applicable here)",
      "hasValidSignature(header)",
      "flag_tmp(x)"
    ],
    "answer": 2,
    "okMsg": "hasValidSignature(header)는 '헤더가 유효한 서명을 가졌는지(Boolean)'를 이름만으로 완벽히 드러냅니다!",
    "explanationHtml": "<code>has + 형용사 + 명사</code> 구조의 <code>hasValidSignature(header)</code>는 입력과 불리언 반환 의도가 명확히 드러나는 모범 네이밍입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "메모리에서 이미 로드된 사용자 ID를 바로 꺼내는 함수명으로 가장 알맞은 것은?",
    "choices": [
      "getUserId()",
      "parseUserId()",
      "fetchUserId()",
      "isUserId()"
    ],
    "answer": 0,
    "okMsg": "로컬 메모리 조회는 get~이 관례입니다.",
    "explanationHtml": "로컬 메모리 조회는 get~이 관례입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "불리언(Boolean) 변수 접두사로 알맞지 않은 것은?",
    "choices": [
      "is",
      "compute",
      "has",
      "should"
    ],
    "answer": 1,
    "okMsg": "is/has/can/should가 불리언 접두사입니다.",
    "explanationHtml": "is/has/can/should가 불리언 접두사입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "표준 약어 <code>req / res</code>의 원어 쌍은?",
    "choices": [
      "resolve / restore on every request",
      "require / reset",
      "request / response",
      "read / return"
    ],
    "answer": 2,
    "okMsg": "req=request, res=response입니다.",
    "explanationHtml": "req=request, res=response입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "표준 약어 <code>cfg</code>의 원어는?",
    "choices": [
      "cache flag",
      "code file",
      "control graph in production",
      "config (configuration)"
    ],
    "answer": 3,
    "okMsg": "cfg는 config의 표준 약어입니다.",
    "explanationHtml": "cfg는 config의 표준 약어입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "표준 약어 <code>prev / curr</code>의 원어 쌍은?",
    "choices": [
      "private / core",
      "preview / curve",
      "prevent / cursor by default",
      "previous / current"
    ],
    "answer": 3,
    "okMsg": "연결리스트·루프에서 prev=previous, curr=current입니다.",
    "explanationHtml": "연결리스트·루프에서 prev=previous, curr=current입니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "여러 개의 노드를 담는 배열 변수명으로 가장 알맞은 것은?",
    "choices": [
      "getNode",
      "nodes",
      "node",
      "isNode"
    ],
    "answer": 1,
    "okMsg": "컬렉션은 복수형(nodes)을 씁니다.",
    "explanationHtml": "컬렉션은 복수형(nodes)을 씁니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "밀리초 단위 타임아웃 변수명으로 가장 명확한 것은?",
    "choices": [
      "t",
      "flag_t",
      "timeoutMs",
      "time1"
    ],
    "answer": 2,
    "okMsg": "단위(Ms)를 변수명 끝에 붙이면 단위 혼동을 막습니다.",
    "explanationHtml": "단위(Ms)를 변수명 끝에 붙이면 단위 혼동을 막습니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "해시값을 수학적으로 새로 계산하는 함수명으로 가장 자연스러운 것은?",
    "choices": [
      "hashList()",
      "isHash()",
      "getRemoteHash()",
      "computeHash()"
    ],
    "answer": 3,
    "okMsg": "연산 계산은 compute~ 또는 calculate~를 씁니다.",
    "explanationHtml": "연산 계산은 compute~ 또는 calculate~를 씁니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "불리언 변수 <code>isNotEmpty</code>보다 권장되는 긍정형 이름은?",
    "choices": [
      "isNotBlank on every request",
      "isEmpty (또는 hasItems)",
      "notNoItems",
      "flagEmpty2"
    ],
    "answer": 1,
    "okMsg": "이중 부정을 막기 위해 긍정형을 씁니다.",
    "explanationHtml": "이중 부정을 막기 위해 긍정형을 씁니다."
  },
  {
    "source": "EP.12 하",
    "stemHtml": "표준 약어 <code>idx</code>의 원어는?",
    "choices": [
      "index",
      "include",
      "identity",
      "identifier"
    ],
    "answer": 0,
    "okMsg": "idx는 index의 표준 약어입니다.",
    "explanationHtml": "idx는 index의 표준 약어입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "<code>validateAndSaveAndEmail()</code> 같은 함수명이 나쁜 신호인 이유는?",
    "choices": [
      "함수명이 20자를 넘으면 컴파일러가 문법 에러를 내기 때문이다",
      "영어 네이밍 문법상 접속사 And를 두 번 이상 쓸 수 없기 때문이다",
      "함수명이 동사 원형이 아닌 명사 형태로 잘못 시작되었기 때문이다",
      "한 함수가 세 가지 책임을 맡아 단일 책임 원칙을 어기기 때문이다"
    ],
    "answer": 3,
    "okMsg": "And가 반복되면 함수 분리가 필요하다는 신호입니다.",
    "explanationHtml": "And가 반복되면 함수 분리가 필요하다는 신호입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "<code>fetchConfig()</code>와 <code>getConfig()</code>의 실무 뉘앙스 차이는?",
    "choices": [
      "실무 네이밍에서 두 접두사의 의미 차이는 전혀 없다",
      "fetch는 원격(네트워크/DB) 조회, get은 로컬 조회",
      "fetch는 메모리 로컬 조회, get은 원격 서버 조회",
      "fetch는 기존 설정 삭제, get은 새 설정 생성"
    ],
    "answer": 1,
    "okMsg": "fetch는 지연·실패 가능성이 있는 원격 조회를 암시합니다.",
    "explanationHtml": "fetch는 지연·실패 가능성이 있는 원격 조회를 암시합니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "다음 중 <strong>의도를 숨기는 나쁜 네이밍</strong>은?",
    "choices": [
      "proc_x(a, f1, f2)",
      "parseHeader(rawBytes)",
      "validateToken(token)",
      "hasWriteScope(user)"
    ],
    "answer": 0,
    "okMsg": "proc_x, f1, f2는 내부를 열기 전엔 전혀 알 수 없습니다.",
    "explanationHtml": "proc_x, f1, f2는 내부를 열기 전엔 전혀 알 수 없습니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "<code>if (!isNotValid)</code>를 긍정형 변수로 깔끔히 고친 것은?",
    "choices": [
      "if (isValid)",
      "if (!flag1)",
      "if (!isValid)",
      "if (isInvalid)"
    ],
    "answer": 0,
    "okMsg": "!isNotValid = isValid입니다.",
    "explanationHtml": "!isNotValid = isValid입니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "함수 <code>canRetry(attemptCount)</code>의 예상 반환 타입은?",
    "choices": [
      "boolean (참/거짓)",
      "string",
      "list",
      "integer"
    ],
    "answer": 0,
    "okMsg": "can~ 접두사는 불리언 반환을 암시합니다.",
    "explanationHtml": "can~ 접두사는 불리언 반환을 암시합니다."
  },
  {
    "source": "EP.12 중",
    "stemHtml": "표준 약어 <code>auth / err / msg</code>의 원어 조합은?",
    "choices": [
      "author / erase / merge in production",
      "audit / exit / memory",
      "auto / early / mask",
      "authentication / error / message"
    ],
    "answer": 3,
    "okMsg": "auth, err, msg는 대표 표준 약어입니다.",
    "explanationHtml": "auth, err, msg는 대표 표준 약어입니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "시그니처 <code>User fetchUsers(id)</code>의 네이밍 모순은?",
    "choices": [
      "단일 User를 반환하는데 함수명이 복수 fetchUsers다",
      "fetch 접두사는 데이터베이스 조회 함수에 쓸 수 없다",
      "매개변수 id는 언어 예약어라 함수 인자로 못 쓴다",
      "반환 타입 User는 관례상 전부 소문자로 써야 한다"
    ],
    "answer": 0,
    "okMsg": "단수 반환이면 fetchUser(id)로 맞춰야 합니다.",
    "explanationHtml": "단수 반환이면 fetchUser(id)로 맞춰야 합니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "변수명 <code>delay = 5000</code>에서 발생할 수 있는 실무 버그와 해결 네이밍은?",
    "choices": [
      "delay는 참·거짓 불리언이므로 isDelay로 고쳐야 한다",
      "5000은 고정된 상수 목록이므로 delayList로 고쳐야 한다",
      "초·밀리초 혼동 위험이 있어 delayMs로 단위를 명시한다",
      "변수 길이를 줄이기 위해 한 글자 d로 고쳐야 안전하다"
    ],
    "answer": 2,
    "okMsg": "단위를 변수명에 포함(delayMs)하면 단위 착각 버그를 막습니다.",
    "explanationHtml": "단위를 변수명에 포함(delayMs)하면 단위 착각 버그를 막습니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "다음 중 동료가 코드 내부를 보지 않고도 <strong>부수 효과·비용·반환형</strong>을 가장 잘 예측하는 함수명은?",
    "choices": [
      "fetchActiveUsersFromDb()",
      "handleData() in production",
      "doUsers()",
      "get_u2()"
    ],
    "answer": 0,
    "okMsg": "원격 조회(fetch), 대상(ActiveUsers), 출처(FromDb)가 명확합니다.",
    "explanationHtml": "원격 조회(fetch), 대상(ActiveUsers), 출처(FromDb)가 명확합니다."
  },
  {
    "source": "EP.12 상",
    "stemHtml": "<code>shouldEncryptPayload</code>와 <code>encryptPayload()</code>의 역할 구분은?",
    "choices": [
      "전자는 암호화를 실행하는 함수, 후자는 고정된 상수다",
      "둘 다 암호화된 문자열 결과를 반환하는 일반 변수다",
      "전자는 암호화 여부 불리언, 후자는 암호화 실행 함수다",
      "두 식별자는 괄호 표기만 다를 뿐 역할 차이가 없다"
    ],
    "answer": 2,
    "okMsg": "should~는 불리언 상태, 동사+명사는 실행 함수입니다.",
    "explanationHtml": "should~는 불리언 상태, 동사+명사는 실행 함수입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "긴 영문 스택트레이스에서 <strong>가장 먼저 확인해야 할 근본 원인(Root Cause)</strong>을 가리키는 키워드는?",
    "choices": [
      "Deprecated",
      "Caused by:",
      "Expected",
      "Optional"
    ],
    "answer": 1,
    "okMsg": "스택트레이스 맨 아래의 Caused by: 줄에 실제 장애를 유발한 근본 원인이 찍힙니다!",
    "explanationHtml": "예외가 여러 계층으로 감싸져 있을 때 <code>Caused by:</code>를 따라 맨 아래로 내려가면 최초 발생 원인을 찾을 수 있습니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "에러 로그 <code>Expected 0x4F2A, got 0x4F2E</code>가 나타내는 오류 유형은?",
    "choices": [
      "Mismatch (기대값과 실제값 불일치)",
      "Timeout (제한 시간 초과)",
      "Permission denied (접근 권한 거부)",
      "Out of bounds (인덱스 범위 초과)"
    ],
    "answer": 0,
    "okMsg": "Expected A, got B는 기대한 값과 실제로 받은 값이 다른 Mismatch(불일치) 오류입니다!",
    "explanationHtml": "<code>Expected X, got Y</code>는 체크섬·타입·형식 불일치(<code>Mismatch</code>) 로그의 전형적인 문구입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "다음 에러 메시지의 가장 정확한 해석은?<br><blockquote><code>Missing required field 'api_key' in header</code></blockquote>",
    "choices": [
      "헤더의 api_key 값이 만료되었다",
      "헤더에 필수 항목인 api_key가 누락되었다",
      "헤더의 api_key가 중복으로 두 번 들어갔다",
      "헤더의 api_key 권한이 관리자에 의해 취소되었다"
    ],
    "answer": 1,
    "okMsg": "Missing required field는 '필수 항목이 빠져 있다(누락됨)'는 뜻입니다!",
    "explanationHtml": "<code>Missing</code>은 누락됨, <code>required field</code>는 필수 항목을 뜻합니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>IndexOutOfBoundsError</code>가 발생했을 때 가장 먼저 의심해야 할 원인은?",
    "choices": [
      "배열이나 리스트의 유효한 인덱스 범위를 벗어난 접근",
      "외부 데이터베이스 서버와의 네트워크 연결 시간 초과",
      "운영체제 파일 시스템의 디렉터리 쓰기 권한 부족",
      "향후 삭제 예정인 구버전 폐기 함수의 반복 호출"
    ],
    "answer": 0,
    "okMsg": "Out of bounds는 경계(범위) 밖으로 벗어났다는 뜻으로, 배열 인덱스 초과 오류입니다!",
    "explanationHtml": "<code>bounds</code>는 경계·범위를 뜻하며, <code>Out of bounds</code>는 허용된 인덱스 범위를 넘었을 때 발생합니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "다음 중 ‘권한 또는 인증 실패’와 직접 관련된 에러 키워드는?",
    "choices": [
      "Unexpected EOF in production",
      "Permission denied",
      "Null pointer",
      "Stack overflow"
    ],
    "answer": 1,
    "okMsg": "Permission denied(권한 거부)와 Unauthorized(미인증)는 접근 제어 관련 에러입니다!",
    "explanationHtml": "<code>Permission denied</code>는 파일·리소스 접근 권한이 거부되었음을 뜻합니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "다음 에러 키워드와 의미를 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>Unexpected EOF</code> — (가)<br>ㄴ. <code>Timed out</code> — (나)<br>ㄷ. <code>Invalid syntax</code> — (다)</blockquote>",
    "choices": [
      "ㄱ-문법이 유효하지 않음, ㄴ-시간 초과, ㄷ-예상치 못한 파일 끝",
      "ㄱ-예상치 못한 파일 끝, ㄴ-시간 초과, ㄷ-유효하지 않은 문법",
      "ㄱ-시간 초과, ㄴ-예상치 못한 파일 끝, ㄷ-유효하지 않은 문법",
      "ㄱ-예상치 못한 파일 끝, ㄴ-유효하지 않은 문법, ㄷ-시간 초과"
    ],
    "answer": 1,
    "okMsg": "Unexpected EOF(예상치 못한 파일 끝) - Timed out(시간 초과) - Invalid syntax(유효하지 않은 문법)!",
    "explanationHtml": "<code>EOF</code>는 End of File(파일 끝)을 뜻하며, 괄호나 따옴표를 닫지 않았을 때 <code>Unexpected EOF</code>가 자주 뜹니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "다음 보기 중 에러 로그 해석이 <strong>옳은 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>Upstream gateway timed out after 3000ms.</code> → 앞단 게이트웨이가 3초 후 시간 초과되었다.<br>ㄴ. <code>DeprecatedMethodWarning</code> → 당장 실행이 실패해 서버가 중단되는 치명적 오류다.<br>ㄷ. <code>Cannot read property 'id' of undefined.</code> → 값이 비어 있는(undefined) 대상의 id 속성을 읽으려 했다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄷ이 참! ㄴ의 DeprecatedWarning은 당장 서버가 죽는 치명적 에러가 아니라 향후 삭제 예정이니 교체하라는 경고입니다!",
    "explanationHtml": "<code>Deprecated</code> 경고는 당장은 동작하지만 향후 버전에서 제거될 예정임을 알리는 경고(Warning)입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "다음 로그를 보고 개발자가 <strong>가장 먼저 열어 봐야 할 파일과 위치</strong>는?<br><blockquote><code>at java.net.Socket.connect(Socket.java:589)<br>at com.core.HttpClient.send(HttpClient.java:112)<br>at com.seoul.Settlement.verify(Settlement.java:142)<br>Caused by: ConnectionTimeoutError: Remote host unreachable</code></blockquote>",
    "choices": [
      "JDK 내부 표준 라이브러리인 Socket.java 589번 줄의 소스를 직접 수정한다",
      "내 모듈인 Settlement.java 142번 줄의 호스트 연결 설정을 확인한다",
      "HttpClient.java 파일 전체를 삭제하고 새 네트워크 프레임워크로 교체한다",
      "에러가 발생한 시각의 운영체제 커널 이미지를 즉시 초기화하고 재부팅한다"
    ],
    "answer": 1,
    "okMsg": "표준 라이브러리 내부보다 내가 작성한 코드(Settlement.java:142)와 Caused by(원격 호스트 도달 불가)를 먼저 점검해야 합니다!",
    "explanationHtml": "스택트레이스에서는 외부 라이브러리 코드보다 <code>Caused by</code>의 근본 원인과 내 프로젝트 코드의 호출 지점(<code>Settlement.java:142</code>)을 우선 확인합니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "다음 에러 메시지 <code>JSONParseError: Unexpected token ',' in JSON at position 48</code>이 발생했을 때, 가장 유력한 원인은?",
    "choices": [
      "48번째 문자 위치에 문법상 올 수 없는 쉼표가 들어갔다",
      "JSON 파일의 전체 크기가 48바이트를 초과해 메모리 할당이 거부되었다",
      "네트워크 지연이 48밀리초를 넘어 파서가 JSON 수신을 즉시 중단했다",
      "JSON 파서 라이브러리가 폐기 예정 상태라 쉼표 처리를 지원하지 않는다"
    ],
    "answer": 0,
    "okMsg": "Unexpected token ',' at position 48은 48번째 위치에 불필요하거나 문법에 어긋난 쉼표(예: 마지막 요소 뒤 쉼표)가 있다는 뜻입니다!",
    "explanationHtml": "<code>Unexpected token X at position N</code>은 N번째 위치에서 문법상 허용되지 않는 문자 X를 만났다는 구문 오류입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "다음 로그에서 <strong>겉으로 드러난 결과 에러</strong>와 <strong>실제 근본 원인</strong>을 바르게 짝지은 것은?<br><blockquote><code>ServiceUnavailableException: Payment failed<br>  at Gateway.charge(Gateway.java:88)<br>Caused by: PermissionDeniedError: Missing write scope on /var/audit/buffer</code></blockquote>",
    "choices": [
      "결과 에러: 권한 거부 / 근본 원인: 결제 금액 계산 로직 오류",
      "결과 에러: 결제 실패 / 근본 원인: 감사 버퍼 쓰기 권한 누락",
      "결과 에러: 감사 버퍼 권한 누락 / 근본 원인: 네트워크 타임아웃",
      "결과 에러: 게이트웨이 포트 충돌 / 근본 원인: 폐기 예정 함수 호출"
    ],
    "answer": 1,
    "okMsg": "상단의 ServiceUnavailableException(결제 실패)이 표면 결과이고, 하단 Caused by의 감사 버퍼 쓰기 권한 누락이 진짜 근본 원인입니다!",
    "explanationHtml": "예외 체인에서 상단은 호출자에게 노출된 결과 예외, <code>Caused by:</code> 이하가 실제 장애를 일으킨 근본 원인입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>InvalidArgumentException</code>의 원인은?",
    "choices": [
      "권한이 거부되었다",
      "디스크 용량이 가득 찼다",
      "함수에 유효하지 않은 인자값이 전달되었다",
      "네트워크 시간이 초과되었다"
    ],
    "answer": 2,
    "okMsg": "Invalid argument = 유효하지 않은 인자입니다.",
    "explanationHtml": "Invalid argument = 유효하지 않은 인자입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>NullPointerException</code>의 원인은?",
    "choices": [
      "배열이나 리스트의 유효 인덱스가 범위를 넘었다",
      "이미 삭제된 구버전 폐기 함수를 잘못 호출했다",
      "파싱 도중 파일의 끝을 예상치 못하게 만났다",
      "비어 있는(null) 객체 참조에 접근하려 했다"
    ],
    "answer": 3,
    "okMsg": "null 참조 접근 오류입니다.",
    "explanationHtml": "null 참조 접근 오류입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>UnauthorizedError (401)</code>의 뜻은?",
    "choices": [
      "서버 메모리가 부족하다",
      "페이지를 찾을 수 없다",
      "문법 오류가 발생했다",
      "인증되지 않은 요청이다"
    ],
    "answer": 3,
    "okMsg": "Unauthorized = 미인증입니다.",
    "explanationHtml": "Unauthorized = 미인증입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>TypeMismatchError</code>의 뜻은?",
    "choices": [
      "포트 번호가 중복되었다",
      "권한이 없다",
      "기대한 자료형과 실제 전달된 자료형이 일치하지 않는다",
      "타임아웃이 발생했다"
    ],
    "answer": 2,
    "okMsg": "Type mismatch = 타입 불일치입니다.",
    "explanationHtml": "Type mismatch = 타입 불일치입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>ConnectionRefusedError</code>의 뜻은?",
    "choices": [
      "대상 디스크가 읽기 전용으로 잠겨 있다",
      "대상 서버·포트가 연결을 거부했다",
      "전송된 JSON 본문의 문법이 틀렸다",
      "대상 서버와 연결이 정상 암호화되었다"
    ],
    "answer": 1,
    "okMsg": "Connection refused = 연결 거부입니다.",
    "explanationHtml": "Connection refused = 연결 거부입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>OutOfMemoryError (OOM)</code>의 뜻은?",
    "choices": [
      "사용 가능한 메모리가 고갈되었다",
      "일반적으로 네트워크 대역폭이 남는다",
      "파일 권한이 없다",
      "토큰이 만료되었다"
    ],
    "answer": 0,
    "okMsg": "Out of memory = 메모리 부족입니다.",
    "explanationHtml": "Out of memory = 메모리 부족입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>FileNotFoundError</code>의 뜻은?",
    "choices": [
      "파일 쓰기 권한이 있다",
      "파일이 이미 암호화되었다",
      "지정한 경로에 파일이 존재하지 않는다",
      "파일이 너무 크다"
    ],
    "answer": 2,
    "okMsg": "File not found = 파일 없음입니다.",
    "explanationHtml": "File not found = 파일 없음입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>Unexpected EOF</code>에서 <code>EOF</code>의 원어는?",
    "choices": [
      "Empty Object Field",
      "Error On Function",
      "End Of File (파일 끝)",
      "Execute Or Fail"
    ],
    "answer": 2,
    "okMsg": "EOF = End Of File입니다.",
    "explanationHtml": "EOF = End Of File입니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>ReadOnlyFileSystemError</code>의 뜻은?",
    "choices": [
      "네트워크가 끊겼다",
      "파일을 읽을 수 없다",
      "메모리가 할당됐다",
      "읽기 전용 파일 시스템에 쓰기를 시도했다"
    ],
    "answer": 3,
    "okMsg": "Read-only file system에 쓰기 시도 시 발생합니다.",
    "explanationHtml": "Read-only file system에 쓰기 시도 시 발생합니다."
  },
  {
    "source": "EP.13 하",
    "stemHtml": "<code>DeprecationWarning</code>의 올바른 대응은?",
    "choices": [
      "경고 무시 플래그를 걸고 수정 없이 영구 방치한다",
      "권장되는 새 대체 API로 교체 계획을 세워 수정한다",
      "보안 위험이 크므로 당장 운영 서버를 영구 폐쇄한다",
      "경고를 띄우는 현재 컴파일러를 삭제하고 재설치한다"
    ],
    "answer": 1,
    "okMsg": "폐기 예정 경고이므로 대체 API로 이전해야 합니다.",
    "explanationHtml": "폐기 예정 경고이므로 대체 API로 이전해야 합니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "스택트레이스에 30줄이 찍혔을 때 가장 먼저 봐야 할 두 곳은?",
    "choices": [
      "로그 맨 앞 타임스탬프의 밀리초 단위 시각",
      "스택 맨 위 외부 프레임워크 내부의 1~3번 줄",
      "에러 시점에 출력된 운영체제 커널 버전 정보",
      "맨 아래 Caused by: 줄과 내가 작성한 파일·줄번호"
    ],
    "answer": 3,
    "okMsg": "근본 원인(Caused by)과 내 코드 위치를 먼저 봅니다.",
    "explanationHtml": "근본 원인(Caused by)과 내 코드 위치를 먼저 봅니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "<code>Expected int, got str at calc.py:19</code>의 해결 방향은?",
    "choices": [
      "정수 대신 문자열을 받도록 언어 타입 스펙을 바꾼다",
      "오류가 난 calc.py 19번 줄 코드 전체를 삭제한다",
      "calc.py 19번 줄에 문자열 대신 정수를 넘기게 고친다",
      "서비스가 사용하는 네트워크 포트를 19번으로 변경한다"
    ],
    "answer": 2,
    "okMsg": "Expected int, got str는 타입 불일치입니다.",
    "explanationHtml": "Expected int, got str는 타입 불일치입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "<code>PermissionDeniedError: Missing execute bit on run.sh</code>의 해결책은?",
    "choices": [
      "클라이언트와 서버의 네트워크 타임아웃을 늘린다",
      "권한 오류가 난 run.sh 스크립트 파일을 삭제한다",
      "run.sh 파일에 실행 권한(chmod +x)을 부여한다",
      "run.sh의 파일명을 모두 대문자로 바꾸어 저장한다"
    ],
    "answer": 2,
    "okMsg": "Missing execute bit = 실행 권한 누락입니다.",
    "explanationHtml": "Missing execute bit = 실행 권한 누락입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "<code>KeyError: 'user_id'</code>가 파이썬에서 떴을 때의 원인은?",
    "choices": [
      "외부 데이터베이스의 기본 키 인덱스가 손상됐다",
      "딕셔너리에 'user_id' 키가 존재하지 않는다",
      "실행 도중 사용자의 키보드 입력 연결이 끊겼다",
      "원격 서버 접속에 쓰는 SSH 인증 키가 만료되었다"
    ],
    "answer": 1,
    "okMsg": "KeyError는 딕셔너리 키 누락 오류입니다.",
    "explanationHtml": "KeyError는 딕셔너리 키 누락 오류입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "<code>Timed out after 5000ms waiting for lock</code>의 원인은?",
    "choices": [
      "락(잠금) 획득을 5초 기다렸으나 시간 초과되었다",
      "단일 프로세스에 락 객체가 5000개 중복 생성되었다",
      "5초 동안 트랜잭션 데이터가 성공적으로 저장되었다",
      "잠금이 걸린 임시 파일을 5초 만에 강제로 삭제했다"
    ],
    "answer": 0,
    "okMsg": "waiting for lock에서 5000ms 타임아웃입니다.",
    "explanationHtml": "waiting for lock에서 5000ms 타임아웃입니다."
  },
  {
    "source": "EP.13 중",
    "stemHtml": "<code>StackOverflowError</code>의 가장 흔한 원인은?",
    "choices": [
      "JSON 쉼표 누락",
      "네트워크 패킷 손실",
      "디스크 읽기 권한 부족",
      "종료 조건 없는 무한 재귀 호출"
    ],
    "answer": 3,
    "okMsg": "재귀 호출이 콜 스택 한계를 넘으면 StackOverflow가 발생합니다.",
    "explanationHtml": "재귀 호출이 콜 스택 한계를 넘으면 StackOverflow가 발생합니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "<code>SyntaxError: Unexpected token '}' at line 12</code>가 12번 줄에 떴는데 12번 줄 자체는 정상이라면 의심할 곳은?",
    "choices": [
      "실행 환경의 운영체제 가용 메모리 부족",
      "11번 줄 이전의 괄호 미닫힘이나 쉼표 누락",
      "외부 네트워크 방화벽의 특정 포트 차단",
      "파일 끝 100번 줄의 주석에 들어간 단순 오타"
    ],
    "answer": 1,
    "okMsg": "구문 오류는 직전 줄의 누락 때문에 다음 줄 토큰에서 보고되는 경우가 많습니다.",
    "explanationHtml": "구문 오류는 직전 줄의 누락 때문에 다음 줄 토큰에서 보고되는 경우가 많습니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "<code>RuntimeException: Order failed → Caused by: SQLTimeoutException → Caused by: SocketTimeoutException</code>의 최초 근본 원인은?",
    "choices": [
      "클라이언트 화면의 UI 렌더링 처리 실패",
      "주문 결제 로직의 할인율 계산 및 적용 오류",
      "데이터베이스 쿼리 문자열의 SQL 문법 오류",
      "소켓 타임아웃(SocketTimeoutException)"
    ],
    "answer": 3,
    "okMsg": "가장 아래쪽 Caused by가 최초 근본 원인입니다.",
    "explanationHtml": "가장 아래쪽 Caused by가 최초 근본 원인입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "운영 환경 API 응답에 내부 스택트레이스를 그대로 노출하면 안 되는 이유는?",
    "choices": [
      "스택트레이스 문자열은 JSON으로 직렬화할 수 없기 때문이다",
      "HTTP 스펙상 500 에러 응답은 본문을 가질 수 없기 때문이다",
      "스택트레이스를 숨기면 서버 CPU 처리 속도가 10배 빨라진다",
      "내부 파일 경로·라이브러리 버전·SQL 구조가 노출되기 때문이다"
    ],
    "answer": 3,
    "okMsg": "내부 구현 정보 노출은 대표적 보안 취약점입니다.",
    "explanationHtml": "내부 구현 정보 노출은 대표적 보안 취약점입니다."
  },
  {
    "source": "EP.13 상",
    "stemHtml": "<code>AssertionError: Expected length >= 1, got 0</code>이 테스트에서 실패했을 때 의미하는 바는?",
    "choices": [
      "로컬 환경에 테스트 프레임워크가 정상 설치되지 않았다",
      "결과 길이가 0이어야 하는데 실제로는 1이 반환되었다",
      "결과 길이가 1을 초과해 정수 버퍼 오버플로가 발생했다",
      "길이가 1 이상이어야 하는데 빈 결과(길이 0)가 반환되었다"
    ],
    "answer": 3,
    "okMsg": "Expected >= 1, got 0은 빈 결과가 나왔다는 뜻입니다.",
    "explanationHtml": "Expected >= 1, got 0은 빈 결과가 나왔다는 뜻입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "알고리즘 시간 복잡도 <code>O(n<sup>2</sup>)</code>을 가리키는 영어 형용사로 가장 정확한 것은?",
    "choices": [
      "constant time",
      "linear time",
      "quadratic time",
      "logarithmic time"
    ],
    "answer": 2,
    "okMsg": "O(n^2)는 quadratic time(이차/제곱 시간)이라고 부릅니다!",
    "explanationHtml": "<code>constant</code>=O(1), <code>logarithmic</code>=O(log n), <code>linear</code>=O(n), <code>quadratic</code>=O(n²), <code>exponential</code>=O(2ⁿ)입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "부등식 <code>x ≥ 64</code>를 영어로 가장 정확하게 읽은 것은?",
    "choices": [
      "x is greater than 64",
      "x is greater than or equal to 64",
      "x is less than or equal to 64",
      "x is not equal to 64"
    ],
    "answer": 1,
    "okMsg": "≥ 기호는 'greater than or equal to'로 읽습니다!",
    "explanationHtml": "<code>&gt;</code>는 <code>greater than</code>, <code>&ge;</code>는 <code>greater than or equal to</code>입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "성능 리포트에서 동사 <code>halve</code>의 의미로 가장 알맞은 것은?",
    "choices": [
      "두 배로 늘어나다",
      "절반으로 줄어들다",
      "네 배로 폭증하다",
      "일정하게 유지되다"
    ],
    "answer": 1,
    "okMsg": "half(절반)의 동사형이 halve(절반으로 줄이다/줄어들다)입니다!",
    "explanationHtml": "<code>double</code>=2배, <code>halve</code>=절반, <code>quadruple</code>=4배를 뜻합니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "수식 <code>2<sup>n</sup></code>을 영어로 가장 자연스럽게 읽은 것은?",
    "choices": [
      "two squared n",
      "two to the power of n",
      "square root of two n",
      "two divided by n"
    ],
    "answer": 1,
    "okMsg": "a^b는 'a to the power of b' 또는 줄여서 'a to the b'로 읽습니다!",
    "explanationHtml": "일반 거듭제곱은 <code>base + to the power of + exponent</code>로 읽습니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "다음 중 입력 크기가 커져도 실행 시간이 일정하게 유지되는 <code>O(1)</code>을 뜻하는 표현은?",
    "choices": [
      "exponential time",
      "quadratic time",
      "constant time",
      "linear time"
    ],
    "answer": 2,
    "okMsg": "constant는 '변하지 않는/상수의'라는 뜻으로 O(1) 상수 시간을 나타냅니다!",
    "explanationHtml": "해시 테이블 조회나 배열 인덱스 접근처럼 입력 크기에 무관한 <code>O(1)</code>을 <code>constant time</code>이라 합니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "다음 빅오 복잡도와 영어 명칭을 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>O(log n)</code> — (가)<br>ㄴ. <code>O(n)</code> — (나)<br>ㄷ. <code>O(2<sup>n</sup>)</code> — (다)</blockquote>",
    "choices": [
      "ㄱ-linear, ㄴ-logarithmic, ㄷ-quadratic",
      "ㄱ-logarithmic, ㄴ-linear, ㄷ-exponential",
      "ㄱ-constant, ㄴ-linear, ㄷ-exponential",
      "ㄱ-logarithmic, ㄴ-quadratic, ㄷ-constant"
    ],
    "answer": 1,
    "okMsg": "O(log n) = logarithmic / O(n) = linear / O(2^n) = exponential!",
    "explanationHtml": "로그 시간은 <code>logarithmic</code>, 선형 시간은 <code>linear</code>, 지수 시간은 <code>exponential</code>입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "다음 보기 중 수식과 영어 읽기의 짝이 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>3/4</code> → <code>three fourths</code> (또는 <code>three quarters</code>)<br>ㄴ. <code>n<sup>3</sup></code> → <code>n cubed</code><br>ㄷ. <code>√n</code> → <code>n squared</code></blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ의 √n은 n squared가 아니라 square root of n입니다!",
    "explanationHtml": "<code>n squared</code>는 <code>n²</code>이고, <code>√n</code>은 <code>square root of n</code>으로 읽습니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "다음 성능 분석 문장에서 <strong>입력 크기와 실행 시간의 관계</strong>로 옳은 것은?<br><blockquote><code>When the input doubles in size, execution time quadruples.</code></blockquote>",
    "choices": [
      "입력이 2배가 되면 실행 시간이 절반으로 줄어든다",
      "입력이 2배가 되면 실행 시간이 4배로 늘어난다",
      "입력이 4배가 되면 실행 시간이 2배로 늘어난다",
      "입력이 늘어나도 실행 시간은 항상 일정하다"
    ],
    "answer": 1,
    "okMsg": "double(2배) → quadruple(4배)은 전형적인 O(n^2) 이차 시간의 특징입니다!",
    "explanationHtml": "<code>doubles</code>(2배)일 때 <code>quadruples</code>(4배)가 되므로 실행 시간은 입력의 제곱에 비례합니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "다음 영문 문장 중 <strong>가장 성능 확장성이 뛰어난(실행 시간 증가가 가장 느린)</strong> 알고리즘을 설명한 것은?",
    "choices": [
      "This lookup algorithm runs in logarithmic time by halving the search range each step.",
      "This nested loop runs in quadratic time because it compares every pair of elements.",
      "This solver runs in exponential time, doubling its steps for each additional input item.",
      "This scanner runs in linear time, visiting every byte in the buffer sequentially."
    ],
    "answer": 0,
    "okMsg": "로그 시간 O(log n)이 선형 O(n), 이차 O(n^2), 지수 O(2^n)보다 증가 속도가 가장 느려 확장성이 뛰어납니다!",
    "explanationHtml": "복잡도 크기 비교는 <code>O(log n) &lt; O(n) &lt; O(n²) &lt; O(2ⁿ)</code> 순이므로 <code>logarithmic time</code>이 가장 빠릅니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "다음 영문 스펙을 수식으로 옮겼을 때 <strong>조건을 만족하는 최소 정수 <code>n</code></strong>은?<br><blockquote><code>The warning triggers when n squared is strictly greater than 100 and n is an integer.</code></blockquote>",
    "choices": [
      "10",
      "11",
      "100",
      "101"
    ],
    "answer": 1,
    "okMsg": "n squared(n^2) > 100(strictly greater than = 초과, 100 불포함!)을 만족하는 최소 양의 정수는 11(11^2 = 121)입니다!",
    "explanationHtml": "<code>strictly greater than 100</code>은 $n^2 > 100$(100 불포함)이므로 $n=10$($100$)은 해당하지 않고 $n=11$($121$)부터 조건을 만족합니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>O(log n)</code>의 영어 명칭은?",
    "choices": [
      "quadratic time",
      "logarithmic time",
      "linear time",
      "constant time"
    ],
    "answer": 1,
    "okMsg": "O(log n) = logarithmic time입니다.",
    "explanationHtml": "O(log n) = logarithmic time입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>O(n)</code>의 영어 명칭은?",
    "choices": [
      "quadratic time",
      "linear time",
      "constant time",
      "exponential time"
    ],
    "answer": 1,
    "okMsg": "O(n) = linear time입니다.",
    "explanationHtml": "O(n) = linear time입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>O(2^n)</code>의 영어 명칭은?",
    "choices": [
      "logarithmic time",
      "linear time",
      "constant time",
      "exponential time"
    ],
    "answer": 3,
    "okMsg": "O(2^n) = exponential time입니다.",
    "explanationHtml": "O(2^n) = exponential time입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>n^2</code>을 영어로 읽으면?",
    "choices": [
      "n divided by two",
      "n cubed",
      "n squared",
      "square root of n"
    ],
    "answer": 2,
    "okMsg": "제곱은 squared, 세제곱은 cubed입니다.",
    "explanationHtml": "제곱은 squared, 세제곱은 cubed입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>√n</code>을 영어로 읽으면?",
    "choices": [
      "two to the n",
      "square root of n",
      "n squared",
      "n cubed"
    ],
    "answer": 1,
    "okMsg": "제곱근은 square root of n입니다.",
    "explanationHtml": "제곱근은 square root of n입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>x ≤ y</code>를 영어로 읽으면?",
    "choices": [
      "x is less than y",
      "x is not equal to y",
      "x is greater than y",
      "x is less than or equal to y"
    ],
    "answer": 3,
    "okMsg": "≤는 less than or equal to입니다.",
    "explanationHtml": "≤는 less than or equal to입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>1/3</code>을 영어로 읽으면?",
    "choices": [
      "one third",
      "three first",
      "one half",
      "one three"
    ],
    "answer": 0,
    "okMsg": "분자는 기수, 분모는 서수로 읽습니다.",
    "explanationHtml": "분자는 기수, 분모는 서수로 읽습니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>double</code>의 뜻은?",
    "choices": [
      "절반으로 줄다",
      "2배가 되다",
      "0이 되다",
      "4배가 되다"
    ],
    "answer": 1,
    "okMsg": "double=2배, halve=절반, quadruple=4배입니다.",
    "explanationHtml": "double=2배, halve=절반, quadruple=4배입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>quadruple</code>의 뜻은?",
    "choices": [
      "2배가 되다",
      "3분의 1이 되다",
      "절반으로 줄다",
      "4배가 되다"
    ],
    "answer": 3,
    "okMsg": "quadruple은 4배입니다.",
    "explanationHtml": "quadruple은 4배입니다."
  },
  {
    "source": "EP.14 하",
    "stemHtml": "<code>0.05</code>를 영어로 읽으면?",
    "choices": [
      "zero point zero five",
      "zero point fifty in production",
      "five over ten",
      "zero dot five"
    ],
    "answer": 0,
    "okMsg": "소수점은 point, 소수점 아래는 한 자리씩 읽습니다.",
    "explanationHtml": "소수점은 point, 소수점 아래는 한 자리씩 읽습니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "증가 속도가 가장 빠른(가장 비효율적인) 시간 복잡도는?",
    "choices": [
      "linear time O(n)",
      "exponential time O(2^n)",
      "logarithmic time O(log n)",
      "quadratic time O(n^2)"
    ],
    "answer": 1,
    "okMsg": "O(1) < O(log n) < O(n) < O(n^2) < O(2^n) 순입니다.",
    "explanationHtml": "O(1) < O(log n) < O(n) < O(n^2) < O(2^n) 순입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "<code>Memory grows proportionally to n.</code>의 의미는?",
    "choices": [
      "메모리가 입력 크기와 무관하게 상수 O(1)로 고정된다",
      "메모리가 입력이 늘수록 지수적으로 급격히 증가한다",
      "메모리가 입력 n이 커질수록 절반씩 반비례해 줄어든다",
      "메모리가 n에 비례해 선형적으로 증가한다"
    ],
    "answer": 3,
    "okMsg": "proportionally to n = n에 비례해(선형)입니다.",
    "explanationHtml": "proportionally to n = n에 비례해(선형)입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "<code>scales linearly with the number of nodes</code>의 뜻은?",
    "choices": [
      "노드가 2배 되면 비용이 4배로 뛴다",
      "노드가 늘어도 성능이 전혀 늘지 않는다",
      "노드 수에 따라 선형적으로 확장된다",
      "노드가 1개일 때만 동작한다"
    ],
    "answer": 2,
    "okMsg": "scale linearly = 선형 확장입니다.",
    "explanationHtml": "scale linearly = 선형 확장입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "<code>x != y</code>를 영어로 읽은 것은?",
    "choices": [
      "x is not equal to y",
      "x equals y",
      "x is less than y",
      "x is greater than y"
    ],
    "answer": 0,
    "okMsg": "!=는 is not equal to입니다.",
    "explanationHtml": "!=는 is not equal to입니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "<code>a / b</code>를 영어로 읽는 표준 표현 2가지는?",
    "choices": [
      "a minus b / a squared b on every request",
      "a root b / a mod b",
      "a times b / a plus b",
      "a divided by b / a over b"
    ],
    "answer": 3,
    "okMsg": "나눗셈은 divided by 또는 over로 읽습니다.",
    "explanationHtml": "나눗셈은 divided by 또는 over로 읽습니다."
  },
  {
    "source": "EP.14 중",
    "stemHtml": "<code>3/4</code>을 영어로 읽은 것은?",
    "choices": [
      "three over four squared in production",
      "four thirds",
      "third fourth",
      "three fourths (또는 three quarters)"
    ],
    "answer": 3,
    "okMsg": "3/4 = three fourths / three quarters입니다.",
    "explanationHtml": "3/4 = three fourths / three quarters입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "<code>n = 100</code>일 때 <code>O(n)</code>과 <code>O(n^2)</code>의 연산량 비율은?",
    "choices": [
      "10배 많다",
      "O(n^2)이 O(n)보다 100배 많다",
      "같다",
      "2배 많다"
    ],
    "answer": 1,
    "okMsg": "100^2 / 100 = 100배입니다.",
    "explanationHtml": "100^2 / 100 = 100배입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "<code>For n strictly less than 10, run insertion sort.</code>에서 삽입 정렬이 실행되는 최대 정수 n은?",
    "choices": [
      "8",
      "9",
      "11",
      "10"
    ],
    "answer": 1,
    "okMsg": "strictly less than 10은 10 미만(< 10)이므로 최대 정수는 9입니다.",
    "explanationHtml": "strictly less than 10은 10 미만(< 10)이므로 최대 정수는 9입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "<code>Halving the search range each step yields logarithmic time.</code>가 설명하는 알고리즘은?",
    "choices": [
      "완전 탐색(Brute Force)",
      "이진 탐색(Binary Search)",
      "선형 탐색(Linear Search)",
      "버블 정렬(Bubble Sort)"
    ],
    "answer": 1,
    "okMsg": "매 단계 절반(halving) → O(log n) 이진 탐색입니다.",
    "explanationHtml": "매 단계 절반(halving) → O(log n) 이진 탐색입니다."
  },
  {
    "source": "EP.14 상",
    "stemHtml": "<code>When input triples, quadratic runtime increases by a factor of ___.</code> 빈칸에 알맞은 수는?",
    "choices": [
      "9 (3의 제곱)",
      "3",
      "27",
      "6"
    ],
    "answer": 0,
    "okMsg": "이차 시간(n^2)이므로 입력이 3배가 되면 3^2 = 9배가 됩니다.",
    "explanationHtml": "이차 시간(n^2)이므로 입력이 3배가 되면 3^2 = 9배가 됩니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "같은 API 요청을 네트워크 재시도로 여러 번 보내도 처음 한 번 실행한 것과 동일한 결과가 유지되는 성질을 뜻하는 영문 용어는?",
    "choices": [
      "Ephemeral",
      "Idempotent",
      "Volatile",
      "Deprecated"
    ],
    "answer": 1,
    "okMsg": "Idempotent(멱등성)는 중복 요청에도 시스템 상태가 망가지지 않도록 보장하는 핵심 개념입니다!",
    "explanationHtml": "<code>Idempotent</code>는 연산을 여러 번 적용해도 결과가 달라지지 않는 성질을 뜻합니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "네트워크·서버 성능 지표 중 ‘요청 1건의 응답 소요 시간(ms)’과 ‘초당 처리 요청 수(req/s)’를 순서대로 올바르게 짝지은 것은?",
    "choices": [
      "Throughput — Latency",
      "Latency — Throughput",
      "Overhead — Bottleneck",
      "Concurrency — Parallelism"
    ],
    "answer": 1,
    "okMsg": "요청 1건의 지연 시간은 Latency, 단위 시간당 처리량은 Throughput입니다!",
    "explanationHtml": "<code>Latency</code>는 지연 시간(낮을수록 좋음), <code>Throughput</code>은 처리량(높을수록 좋음)입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "데이터베이스 트랜잭션에서 <code>atomic</code> 연산이 보장하는 원칙으로 가장 알맞은 것은?",
    "choices": [
      "전부 성공하거나 실패 시 전부 롤백된다",
      "데이터가 메모리에서만 임시로 유지되다가 곧 사라진다",
      "단일 코어에서 여러 작업을 빠르게 번갈아 실행한다",
      "네트워크 대역폭을 절반으로 압축해 원격으로 전송한다"
    ],
    "answer": 0,
    "okMsg": "Atomic(원자적)은 쪼갤 수 없는 한 덩어리(All or Nothing)를 뜻합니다!",
    "explanationHtml": "<code>atomic</code> 연산은 중간 상태가 노출되지 않고 전부 반영되거나 전부 취소됩니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "서버가 재부팅되어도 디스크에 안전하게 남아 있는 영구 데이터를 가리키는 형용사는?",
    "choices": [
      "ephemeral",
      "volatile",
      "persistent",
      "transient"
    ],
    "answer": 2,
    "okMsg": "Persistent는 영구 저장되는 성질을 뜻하며, ephemeral/volatile은 사라지는 임시·휘발성입니다!",
    "explanationHtml": "<code>persistent</code>(영구적)의 반대 개념이 <code>ephemeral</code>, <code>volatile</code>, <code>transient</code>(임시·휘발성)입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "시스템 전체의 성능을 가로막고 있는 가장 느린 구간을 가리키는 공학 어휘는?",
    "choices": [
      "Bottleneck",
      "Idempotency",
      "Persistence",
      "Atomicity"
    ],
    "answer": 0,
    "okMsg": "병목(Bottleneck)은 전체 처리 흐름을 제한하는 가장 좁은 지점을 뜻합니다!",
    "explanationHtml": "<code>Bottleneck</code>은 병의 좁은 목처럼 시스템 전체 처리량을 제한하는 병목 구간을 의미합니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "다음 설명에 해당하는 영문 공학 어휘를 순서대로 짝지은 것은?<br><blockquote>ㄱ. 멀티 코어에서 여러 작업을 물리적으로 같은 순간에 동시 실행<br>ㄴ. 단일 코어에서도 여러 작업을 빠르게 번갈아 다루는 구조<br>ㄷ. 본 연산 외에 암호화·로깅 등으로 추가로 드는 부가 비용</blockquote>",
    "choices": [
      "ㄱ-Concurrency, ㄴ-Parallelism, ㄷ-Overhead",
      "ㄱ-Parallelism, ㄴ-Concurrency, ㄷ-Overhead",
      "ㄱ-Parallelism, ㄴ-Overhead, ㄷ-Concurrency",
      "ㄱ-Throughput, ㄴ-Concurrency, ㄷ-Latency"
    ],
    "answer": 1,
    "okMsg": "물리적 동시 실행(Parallelism) - 번갈아 다루는 구조(Concurrency) - 부가 비용(Overhead)!",
    "explanationHtml": "ㄱ은 <code>Parallelism</code>(병렬성), ㄴ은 <code>Concurrency</code>(동시성), ㄷ은 <code>Overhead</code>(오버헤드)입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "다음 보기 중 영문 로그 해석이 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>High latency detected, while throughput dropped.</code> → 지연은 높아진 반면 처리량은 떨어졌다.<br>ㄴ. <code>Ephemeral tokens were discarded.</code> → 영구 저장된 사용자 데이터가 삭제되었다.<br>ㄷ. <code>Atomic rollback prevented partial updates.</code> → 원자적 롤백이 부분 갱신을 막았다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄷ이 참! ㄴ의 Ephemeral은 영구 저장이 아니라 '수명이 짧은 임시·휘발성'입니다!",
    "explanationHtml": "<code>ephemeral</code>은 임시·휘발성을 뜻하므로 ㄴ은 거짓입니다. ㄱ과 ㄷ은 정확한 해석입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "결제 API 설계 문서에 <code>POST /charge is non-idempotent; clients MUST attach an idempotency key.</code>라고 적혀 있을 때, 이 경고의 핵심 의도는?",
    "choices": [
      "결제 API는 영구 저장을 지원하지 않으므로 매번 캐시를 비워야 한다",
      "재시도 시 중복 결제가 생길 수 있으므로 멱등성 키를 붙여야 한다",
      "결제 요청의 지연 시간이 너무 짧으므로 인위적으로 대기를 추가해야 한다",
      "멀티 코어 병렬 실행을 막기 위해 반드시 단일 스레드로만 호출해야 한다"
    ],
    "answer": 1,
    "okMsg": "non-idempotent(비멱등)이므로 재시도 시 이중 결제를 막기 위해 멱등성 키(idempotency key)가 필수입니다!",
    "explanationHtml": "비멱등(<code>non-idempotent</code>) 요청은 재전송 시 중복 변경이 생기므로 고유한 <code>idempotency key</code>로 중복을 방지합니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "다음 영문 시스템 진단 결과에서 <strong>성능 저하의 진짜 원인과 현상</strong>을 가장 정확히 요약한 것은?<br><blockquote><code>Adding TLS scanning introduced significant overhead, which doubled per-request latency and halved overall throughput.</code></blockquote>",
    "choices": [
      "부가 비용 증가로 지연은 2배, 처리량은 절반이 되었다",
      "TLS 스캔을 제거하자 부가 비용이 줄어 요청당 지연은 절반이 되고 처리량이 2배로 늘었다",
      "TLS 스캔이 원자적 롤백을 유발해 영구 저장된 데이터가 절반으로 영구 손실되었다",
      "TLS 스캔으로 병렬성이 2배 증가하면서 지연 시간과 처리량이 함께 크게 개선되었다"
    ],
    "answer": 0,
    "okMsg": "overhead(부가 비용) 증가 → doubled latency(지연 2배) + halved throughput(처리량 절반)!",
    "explanationHtml": "<code>overhead</code>(부가 비용), <code>doubled latency</code>(지연 2배), <code>halved throughput</code>(처리량 절반)의 조합을 정확히 읽어야 합니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "다음 중 <code>Concurrency</code>와 <code>Parallelism</code>의 차이를 가장 정확하게 구별한 영문 설명은?",
    "choices": [
      "Concurrency requires multiple CPU cores, whereas parallelism runs on a single core.",
      "Concurrency deals with multiple tasks at once, while parallelism executes them simultaneously.",
      "Both concurrency and parallelism mean storing persistent data in volatile memory.",
      "Parallelism guarantees idempotency, whereas concurrency guarantees atomic rollback."
    ],
    "answer": 1,
    "okMsg": "Rob Pike의 유명한 정의처럼 동시성(Concurrency)은 여러 일을 다루는 구조(dealing with), 병렬성(Parallelism)은 동시에 실행(executing simultaneously)입니다!",
    "explanationHtml": "동시성은 여러 작업을 번갈아 다루는 구조(<code>deals with</code>), 병렬성은 멀티 코어에서 실제로 같은 순간에 동시 실행(<code>executes simultaneously</code>)하는 개념입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Latency</code>의 정확한 뜻은?",
    "choices": [
      "스레드 동시 실행",
      "초당 처리 요청 수",
      "메모리 영구 저장",
      "요청 1건의 응답 지연 시간"
    ],
    "answer": 3,
    "okMsg": "Latency = 지연 시간(낮을수록 좋음)입니다.",
    "explanationHtml": "Latency = 지연 시간(낮을수록 좋음)입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Throughput</code>의 정확한 뜻은?",
    "choices": [
      "임시 휘발성 메모리",
      "단위 시간당 처리량(예: req/s)",
      "요청 1건의 왕복 시간",
      "암호화 부가 비용"
    ],
    "answer": 1,
    "okMsg": "Throughput = 처리량(높을수록 좋음)입니다.",
    "explanationHtml": "Throughput = 처리량(높을수록 좋음)입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Volatile</code> / <code>Ephemeral</code>의 뜻은?",
    "choices": [
      "전원·세션 종료 시 사라지는 휘발성·임시성",
      "멀티 코어에서 동시에 병렬로 실행되는 성질",
      "전원이 꺼져도 디스크에 영구 보존되는 성질",
      "실패 시 이전 상태로 전부 되돌리는 원자적 성질"
    ],
    "answer": 0,
    "okMsg": "volatile/ephemeral ↔ persistent입니다.",
    "explanationHtml": "volatile/ephemeral ↔ persistent입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Overhead</code>의 뜻은?",
    "choices": [
      "데이터 영구 저장소",
      "본 작업 외에 추가로 드는 부가 비용(시간·메모리)",
      "네트워크 패킷 손실",
      "최대 허용 처리량"
    ],
    "answer": 1,
    "okMsg": "Overhead = 부가 비용입니다.",
    "explanationHtml": "Overhead = 부가 비용입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Parallelism</code>의 뜻은?",
    "choices": [
      "단일 코어에서 작업을 번갈아 처리함",
      "트랜잭션 실패 시 되돌리는 롤백 기능",
      "멀티 코어에서 작업을 물리적으로 동시 실행함",
      "같은 요청을 여러 번 보내도 결과가 항상 같음"
    ],
    "answer": 2,
    "okMsg": "Parallelism = 물리적 병렬 실행입니다.",
    "explanationHtml": "Parallelism = 물리적 병렬 실행입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Concurrency</code>의 뜻은?",
    "choices": [
      "여러 작업을 번갈아 다루는 논리적 구조",
      "요청 처리 지연 시간의 측정 단위",
      "파일을 디스크에 영구 저장하는 방식",
      "반드시 멀티 코어가 필요한 물리적 동시 실행"
    ],
    "answer": 0,
    "okMsg": "Concurrency = 동시성입니다.",
    "explanationHtml": "Concurrency = 동시성입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Bottleneck</code>의 뜻은?",
    "choices": [
      "최고 성능을 내는 캐시 계층",
      "무중단 롤백 스위치",
      "전체 시스템 성능을 가로막는 병목 구간",
      "임시 토큰 저장소"
    ],
    "answer": 2,
    "okMsg": "Bottleneck = 병목입니다.",
    "explanationHtml": "Bottleneck = 병목입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Atomic</code>의 뜻은?",
    "choices": [
      "작업을 나눠 일부만 부분 커밋하는 연산",
      "입력 크기에 비례해 선형 시간에 끝나는 정렬",
      "재시작 시 사라지는 메모리에만 쓰는 연산",
      "전부 성공하거나 전부 실패하는 불가분 연산"
    ],
    "answer": 3,
    "okMsg": "Atomic = All or Nothing입니다.",
    "explanationHtml": "Atomic = All or Nothing입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Persistent storage</code>의 예로 알맞은 것은?",
    "choices": [
      "휘발성 임시 RAM 캐시",
      "전송 중인 임시 버퍼",
      "SSD / 데이터베이스 디스크",
      "CPU 레지스터"
    ],
    "answer": 2,
    "okMsg": "전원이 꺼져도 남는 저장소가 persistent입니다.",
    "explanationHtml": "전원이 꺼져도 남는 저장소가 persistent입니다."
  },
  {
    "source": "EP.15 하",
    "stemHtml": "<code>Idempotent</code> HTTP 메서드의 대표 예는?",
    "choices": [
      "GET / PUT / DELETE",
      "비멱등 카운터 증가",
      "일반적으로 POST (일반 결제 생성)",
      "중복 주문 생성"
    ],
    "answer": 0,
    "okMsg": "GET/PUT/DELETE는 멱등, 일반 POST는 비멱등입니다.",
    "explanationHtml": "GET/PUT/DELETE는 멱등, 일반 POST는 비멱등입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "네트워크 지연은 2ms로 매우 낮지만 초당 5건밖에 처리 못 하는 서버의 문제는?",
    "choices": [
      "원자성 위반",
      "낮은 처리량(Low Throughput)",
      "높은 지연 시간(High Latency)",
      "휘발성 메모리 누수"
    ],
    "answer": 1,
    "okMsg": "초당 건수는 Throughput입니다.",
    "explanationHtml": "초당 건수는 Throughput입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>DB disk IO is the main bottleneck.</code>의 뜻은?",
    "choices": [
      "DB 디스크 입출력이 전체 성능의 주된 병목이다",
      "DB 디스크가 재부팅 후에도 데이터를 영구 보존한다",
      "DB 디스크가 요청당 오버헤드를 없앤다",
      "DB 디스크가 중복 요청의 멱등성을 보장한다"
    ],
    "answer": 0,
    "okMsg": "main bottleneck = 주된 병목입니다.",
    "explanationHtml": "main bottleneck = 주된 병목입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>Encryption adds 3ms of overhead per request.</code>의 뜻은?",
    "choices": [
      "암호화가 요청당 3ms의 부가 비용을 추가한다",
      "암호화가 전체 네트워크 지연을 3ms 줄여 준다",
      "암호화가 초당 처리량을 기존보다 3배 높여 준다",
      "암호화 세션이 3ms 뒤에 자동으로 만료·해제된다"
    ],
    "answer": 0,
    "okMsg": "adds overhead = 부가 비용 추가입니다.",
    "explanationHtml": "adds overhead = 부가 비용 추가입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>Non-idempotent endpoints require an idempotency key.</code>의 이유는?",
    "choices": [
      "모든 API 요청의 지연 시간을 0ms로 줄이기 위해",
      "서버의 영구 저장소를 휘발성 메모리로 바꾸기 위해",
      "단일 코어 환경을 멀티 코어 병렬 구조로 늘리기 위해",
      "재시도 시 중복 결제·중복 생성을 막기 위해"
    ],
    "answer": 3,
    "okMsg": "재시도 중복 방지용 키입니다.",
    "explanationHtml": "재시도 중복 방지용 키입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>The transfer must be atomic.</code>를 어긴 장애 사례는?",
    "choices": [
      "A 출금만 되고 B 입금은 실패한 채 끝났다",
      "계좌 이체 요청이 10ms 만에 정상 완료되었다",
      "입금 실패 시 A 계좌 출금도 함께 롤백되었다",
      "출금과 입금이 하나의 트랜잭션으로 성공했다"
    ],
    "answer": 0,
    "okMsg": "부분 성공(출금만 성공)이 원자성 위반입니다.",
    "explanationHtml": "부분 성공(출금만 성공)이 원자성 위반입니다."
  },
  {
    "source": "EP.15 중",
    "stemHtml": "<code>Ephemeral containers lose local files on restart.</code>의 뜻은?",
    "choices": [
      "컨테이너가 재시작해도 로컬 파일을 영구 보존한다",
      "재시작 직전에 로컬 파일이 외부로 자동 백업된다",
      "임시 컨테이너는 한 번 실행하면 재시작할 수 없다",
      "임시 컨테이너는 재시작 시 로컬 파일을 잃는다"
    ],
    "answer": 3,
    "okMsg": "ephemeral = 임시·휘발성입니다.",
    "explanationHtml": "ephemeral = 임시·휘발성입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "<code>Batching increases throughput at the cost of slightly higher latency.</code>의 정확한 해석은?",
    "choices": [
      "배치 처리는 시스템의 모든 부가 비용을 제거한다",
      "배치 처리는 지연을 0으로 만드는 대신 처리량을 줄인다",
      "배치 처리는 지연 증가를 대가로 처리량을 높인다",
      "배치 처리는 처리량과 지연 시간을 모두 악화시킨다"
    ],
    "answer": 2,
    "okMsg": "at the cost of ~ = ~을 대가로입니다.",
    "explanationHtml": "at the cost of ~ = ~을 대가로입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "단일 코어 CPU에서 Node.js나 Python asyncio가 수천 개의 HTTP 연결을 동시에 다루는 개념은?",
    "choices": [
      "Persistence (영구성)",
      "Concurrency (동시성)",
      "Parallelism (물리적 병렬성)",
      "Atomicity (원자성)"
    ],
    "answer": 1,
    "okMsg": "단일 코어에서 I/O 대기를 번갈아 처리하는 것은 Concurrency입니다.",
    "explanationHtml": "단일 코어에서 I/O 대기를 번갈아 처리하는 것은 Concurrency입니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "<code>Making the webhook handler idempotent prevented duplicate charges during the retry storm.</code>의 의미는?",
    "choices": [
      "웹훅 핸들러가 모든 재시도를 차단해 결제가 실패했다",
      "웹훅 핸들러가 결제 이력을 휘발성 메모리에 버렸다",
      "멱등한 핸들러 덕분에 재시도 중 이중 청구를 막았다",
      "재시도 폭풍으로 멱등성이 깨져 중복 청구가 발생했다"
    ],
    "answer": 2,
    "okMsg": "idempotent 설계로 중복 청구를 방지했습니다.",
    "explanationHtml": "idempotent 설계로 중복 청구를 방지했습니다."
  },
  {
    "source": "EP.15 상",
    "stemHtml": "<code>Persistent volume vs Ephemeral disk</code> 선택 기준 중 옳은 것은?",
    "choices": [
      "DB 파일은 Ephemeral, 임시 캐시는 Persistent를 쓴다",
      "두 스토리지 모두 재부팅하면 저장된 데이터가 영구 삭제된다",
      "두 스토리지 모두 디스크 영구 저장이라 실무상 차이가 없다",
      "DB 파일은 Persistent, 임시 캐시는 Ephemeral을 쓴다"
    ],
    "answer": 3,
    "okMsg": "영구 데이터는 Persistent, 임시 데이터는 Ephemeral입니다.",
    "explanationHtml": "영구 데이터는 Persistent, 임시 데이터는 Ephemeral입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "API 릴리스 노트에서 <code>Breaking change</code>가 의미하는 바는?",
    "choices": [
      "성능이 두 배 이상 빨라지는 내부 최적화 패치다",
      "하위 호환성을 깨뜨려 코드 수정이 필요한 변경",
      "보안 취약점 없이 내부 주석만 정리한 사소한 변경",
      "선택적 인자의 기본값을 문서에 새로 추가한 변경"
    ],
    "answer": 1,
    "okMsg": "Breaking change는 기존 호출 코드의 하위 호환성을 깨뜨리는 중대한 변경을 뜻합니다!",
    "explanationHtml": "<code>Breaking change</code>가 포함된 메이저 업그레이드는 기존 코드가 실패할 수 있으므로 호출부 수정이 필수입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "API 레퍼런스의 <code>Throws</code>(또는 파이썬의 <code>Raises</code>) 섹션이 설명하는 내용은?",
    "choices": [
      "함수가 정상 종료될 때 돌려주는 반환값",
      "함수 실행 중 발생할 수 있는 예외와 그 조건",
      "함수 호출 시 반드시 넘겨야 하는 필수 인자 목록",
      "라이브러리 설치에 필요한 운영체제 사양"
    ],
    "answer": 1,
    "okMsg": "Throws/Raises 섹션은 어떤 조건에서 어떤 예외(에러)가 발생하는지 알려 줍니다!",
    "explanationHtml": "<code>Throws</code>(Java/JS 등)와 <code>Raises</code>(Python)는 함수가 던질 수 있는 예외 목록을 명시합니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "<code>Parameters</code> 명세에서 <code>strictMode (boolean, optional, default: true)</code>의 정확한 의미는?",
    "choices": [
      "반드시 전달해야 하며 생략 시 문법 오류가 난다",
      "생략 가능하며 생략하면 기본값 true가 적용된다",
      "문자열만 전달 가능하며 기본값은 false다",
      "구버전 전용 인자라 현재 버전에서는 무시된다"
    ],
    "answer": 1,
    "okMsg": "optional은 생략 가능, default: true는 생략 시 기본값 true가 들어감을 뜻합니다!",
    "explanationHtml": "<code>optional</code>은 선택 인자이고, <code>default: true</code>는 호출자가 넘기지 않았을 때 기본으로 적용되는 값입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "API 문서의 <code>This function has no side effects.</code>가 보장하는 성질은?",
    "choices": [
      "외부 상태나 입력 버퍼를 몰래 변경하지 않는다",
      "함수가 어떤 입력을 받아도 절대 예외를 던지지 않고 종료된다",
      "함수가 입력 크기와 무관하게 항상 O(1) 상수 시간에 끝난다",
      "함수가 내부적으로 데이터베이스에 자동 백업 로그를 남긴다"
    ],
    "answer": 0,
    "okMsg": "no side effects(부수 효과 없음)는 전역 변수·DB·입력 객체 등 외부 상태를 바꾸지 않음을 뜻합니다!",
    "explanationHtml": "<code>side effects</code>는 반환값 외에 외부 상태를 변경하는 부수 효과를 의미합니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "다음 중 API 레퍼런스의 표준 섹션 이름과 거리가 <strong>먼</strong> 것은?",
    "choices": [
      "Parameters",
      "Returns",
      "Throws",
      "Quadratic"
    ],
    "answer": 3,
    "okMsg": "Quadratic은 O(n^2) 시간 복잡도 용어이며 API 레퍼런스 표준 섹션 이름이 아닙니다!",
    "explanationHtml": "<code>Parameters</code>, <code>Returns</code>, <code>Throws</code>는 API 문서의 핵심 표준 섹션입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "다음 API 문서 섹션과 설명을 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>Parameters</code> — (가)<br>ㄴ. <code>Returns</code> — (나)<br>ㄷ. <code>Warning</code> — (다)</blockquote>",
    "choices": [
      "ㄱ-반환값 명세, ㄴ-입력 인자 명세, ㄷ-위험·호환성 경고",
      "ㄱ-입력 인자 명세, ㄴ-반환값 명세, ㄷ-위험·호환성 경고",
      "ㄱ-위험·호환성 경고, ㄴ-반환값 명세, ㄷ-입력 인자 명세",
      "ㄱ-입력 인자 명세, ㄴ-예외 목록, ㄷ-참고 메모"
    ],
    "answer": 1,
    "okMsg": "Parameters(입력 인자) - Returns(반환값) - Warning(위험·호환성 경고)!",
    "explanationHtml": "API 레퍼런스의 기본 흐름은 입력(<code>Parameters</code>) → 출력(<code>Returns</code>) → 예외(<code>Throws</code>) → 주의/경고(<code>Warning</code>)입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "다음 보기 중 API 명세 해석이 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>by default</code> → 별도 옵션을 주지 않았을 때 기본 설정으로<br>ㄴ. <code>silently returns null</code> → 에러를 던지지 않고 조용히 null을 반환한다<br>ㄷ. <code>backward compatibility</code> → 오직 최신 미래 버전에서만 작동하는 성질</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ의 backward compatibility는 '구버전 코드와도 호환되는 하위 호환성'을 뜻합니다!",
    "explanationHtml": "<code>backward compatibility</code>는 하위(구버전) 호환성이므로 ㄷ은 거짓입니다. ㄱ과 ㄴ은 정확한 실무 표현입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "다음 명세에 따라 <code>parseHeaderV2(rawBytes)</code>를 호출했을 때 체크섬 검증이 실패하면 어떤 일이 벌어지는가?<br><blockquote><code>parseHeaderV2(rawBytes, strictMode = true)<br>Returns: ParsedHeader if valid; null only when strictMode is false.<br>Throws: ChecksumMismatchError if strictMode is true and verification fails.</code></blockquote>",
    "choices": [
      "조용히 null을 반환하고 정상 종료된다",
      "ChecksumMismatchError 예외가 발생한다",
      "빈 ParsedHeader 객체를 기본값으로 반환한다",
      "strictMode가 자동으로 false로 바뀐 뒤 재시도한다"
    ],
    "answer": 1,
    "okMsg": "두 번째 인자를 생략했으므로 strictMode의 기본값 true가 적용되어 ChecksumMismatchError가 발생합니다!",
    "explanationHtml": "<code>strictMode</code> 기본값이 <code>true</code>이므로 검증 실패 시 <code>null</code>이 아니라 <code>ChecksumMismatchError</code>를 던집니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "다음 릴리스 노트 경고를 읽고, v1에서 v2로 업그레이드할 때 개발자가 <strong>반드시 수정해야 할 코드 패턴</strong>은?<br><blockquote><code>Warning: Breaking change in v2.0 — Unlike v1, fetchKey() no longer returns null on timeout; it now throws TimeoutError by default.</code></blockquote>",
    "choices": [
      "fetchKey()에 try-catch로 TimeoutError를 처리한다",
      "fetchKey()의 반환값이 null인지 검사하는 if문만 유지하고 예외 처리는 삭제한다",
      "v2.0은 하위 호환성이 유지되므로 기존 v1 호출 코드를 수정하지 않고 그대로 배포한다",
      "fetchKey() 대신 getKey()를 호출해 네트워크 타임아웃 자체를 영구히 비활성화한다"
    ],
    "answer": 0,
    "okMsg": "v2.0부터는 타임아웃 시 null 대신 TimeoutError를 던지므로 try-catch 예외 처리로 반드시 수정해야 합니다!",
    "explanationHtml": "<code>no longer returns null</code>(더 이상 null을 반환하지 않음)이고 <code>throws TimeoutError by default</code>이므로 기존 <code>null</code> 체크 대신 예외 처리를 추가해야 합니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "다음 API 문서의 <code>Note</code> 항목이 멀티스레드 환경에서 개발자에게 주는 가장 중요한 기술적 시사점은?<br><blockquote><code>Note: This parser mutates the input buffer in place and is not thread-safe.</code></blockquote>",
    "choices": [
      "입력 버퍼를 원본 그대로 보존하므로 여러 스레드가 잠금 없이 공유해도 완전히 안전하다",
      "원본 버퍼를 직접 수정하고 스레드 안전하지 않아 동기화가 필요하다",
      "멀티 코어 병렬 실행을 자동으로 지원하므로 입력 크기가 커져도 상수 시간에 끝난다",
      "호출 후 부수 효과가 전혀 없는 순수 함수이므로 별도 복사 없이 캐싱에 바로 사용한다"
    ],
    "answer": 1,
    "okMsg": "mutates in place(제자리에서 원본 수정 = 부수 효과 있음) + not thread-safe(스레드 안전하지 않음)이므로 동기화나 복사가 필수입니다!",
    "explanationHtml": "<code>mutate in place</code>는 입력 버퍼를 직접 덮어쓰는 부수 효과를 뜻하며, <code>not thread-safe</code>이므로 멀티스레드 공유 시 락(동기화) 또는 복사본 전달이 필요합니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "API 문서의 <code>Parameters</code> 섹션이 설명하는 것은?",
    "choices": [
      "발생 가능한 예외 목록",
      "함수·엔드포인트의 입력 인자 목록",
      "하위 호환성 경고",
      "라이선스 정보"
    ],
    "answer": 1,
    "okMsg": "Parameters = 입력 인자입니다.",
    "explanationHtml": "Parameters = 입력 인자입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "API 문서의 <code>Returns</code> 섹션이 설명하는 것은?",
    "choices": [
      "깃 커밋 규칙",
      "정상 실행 시 반환되는 값과 타입",
      "설치 전 사전 요구사항",
      "에러 스택트레이스"
    ],
    "answer": 1,
    "okMsg": "Returns = 반환값입니다.",
    "explanationHtml": "Returns = 반환값입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "파이썬 API 문서에서 Java의 <code>Throws</code>에 해당하는 섹션 이름은?",
    "choices": [
      "Raises",
      "Skips",
      "Drops",
      "Pushes"
    ],
    "answer": 0,
    "okMsg": "파이썬은 Raises, Java/JS는 Throws를 씁니다.",
    "explanationHtml": "파이썬은 Raises, Java/JS는 Throws를 씁니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "<code>optional, default: 30</code>의 뜻은?",
    "choices": [
      "전달한 인자가 30초 뒤에 자동 삭제된다",
      "해당 API는 최대 30번까지만 호출할 수 있다",
      "필수 입력 항목이며 값으로 30은 지정 불가다",
      "생략 가능하며 생략 시 기본값 30이 적용된다"
    ],
    "answer": 3,
    "okMsg": "optional + default 값의 의미입니다.",
    "explanationHtml": "optional + default 값의 의미입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "<code>required</code> 인자를 생략하고 호출하면?",
    "choices": [
      "별도의 경고 없이 호출이 조용히 무시된다",
      "누락된 값을 빈 문자열로 채워 성공한다",
      "예외(에러)가 발생하거나 호출이 거절된다",
      "컴파일러가 기본값 0을 자동으로 대신 넣어 준다"
    ],
    "answer": 2,
    "okMsg": "required는 필수 인자입니다.",
    "explanationHtml": "required는 필수 인자입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "<code>pure function</code>의 특징은?",
    "choices": [
      "호출할 때마다 외부 전역 변수를 변경한다",
      "같은 입력을 넣어도 매번 랜덤 값을 반환한다",
      "부수 효과가 없고 같은 입력에 항상 같은 출력",
      "실행 결과를 로컬 디스크 파일에 직접 덮어쓴다"
    ],
    "answer": 2,
    "okMsg": "순수 함수는 no side effects입니다.",
    "explanationHtml": "순수 함수는 no side effects입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "<code>silently ignores invalid keys</code>의 뜻은?",
    "choices": [
      "유효하지 않은 키를 자동으로 교정해 저장한다",
      "예외를 던지지 않고 무효 키를 조용히 무시한다",
      "즉시 치명적 에러를 던지고 프로세스를 종료한다",
      "경고 알림을 띄우고 관리자에게 메일을 보낸다"
    ],
    "answer": 1,
    "okMsg": "silently = 에러/경고 없이 조용히입니다.",
    "explanationHtml": "silently = 에러/경고 없이 조용히입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "<code>by default</code>의 뜻은?",
    "choices": [
      "관리자 권한이 있을 때만",
      "오류가 났을 때만",
      "구버전에서만",
      "별도 지정이 없을 때 기본 설정으로"
    ],
    "answer": 3,
    "okMsg": "by default = 기본적으로입니다.",
    "explanationHtml": "by default = 기본적으로입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "<code>deprecated; use fetchV2() instead</code>의 뜻은?",
    "choices": [
      "기존 함수와 fetchV2()를 동시에 호출해야 한다",
      "가장 최근에 추가된 공식 권장 함수로 우선 사용하라",
      "폐기 예정이니 대신 fetchV2()를 사용하라",
      "fetchV2()가 삭제되었으니 이 함수를 쓰라"
    ],
    "answer": 2,
    "okMsg": "deprecated + use X instead 패턴입니다.",
    "explanationHtml": "deprecated + use X instead 패턴입니다."
  },
  {
    "source": "EP.16 하",
    "stemHtml": "<code>backward compatible</code>의 뜻은?",
    "choices": [
      "이전 버전 코드와 호환이 유지된다",
      "업그레이드 시 호환성 검사를 생략한다",
      "이전 버전의 호출 코드가 모두 깨진다",
      "최신 미래 버전에서만 제한적으로 실행된다"
    ],
    "answer": 0,
    "okMsg": "backward compatible = 하위 호환 유지입니다.",
    "explanationHtml": "backward compatible = 하위 호환 유지입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "Semantic Versioning(<code>MAJOR.MINOR.PATCH</code>)에서 <code>Breaking change</code>가 있으면 올라가는 자리는?",
    "choices": [
      "MAJOR (예: 1.4.2 → 2.0.0)",
      "MINOR (예: 1.4.2 → 1.5.0)",
      "버전이 올라가지 않는다",
      "PATCH (예: 1.4.2 → 1.4.3)"
    ],
    "answer": 0,
    "okMsg": "하위 호환이 깨지면 MAJOR 버전을 올립니다.",
    "explanationHtml": "하위 호환이 깨지면 MAJOR 버전을 올립니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "<code>Mutates the input array in place.</code>가 뜻하는 부수 효과는?",
    "choices": [
      "원본 배열을 건드리지 않고 새 복사본을 반환한다",
      "복사본 없이 전달받은 원본 배열을 직접 수정한다",
      "배열의 길이와 요소를 읽기 전용으로 영구 잠근다",
      "입력 배열을 JSON 문자열 형태로 직렬화해 돌려준다"
    ],
    "answer": 1,
    "okMsg": "mutate in place = 제자리에서 원본 직접 수정입니다.",
    "explanationHtml": "mutate in place = 제자리에서 원본 직접 수정입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "<code>Returns null if not found; never throws.</code>를 호출하는 올바른 코드는?",
    "choices": [
      "try-catch만 쓰고 null 체크는 안 한다",
      "무조건 객체가 있다고 가정하고 바로 접근한다",
      "예외가 날 때까지 무한 루프를 돈다",
      "반환값이 null인지 if문으로 확인한다"
    ],
    "answer": 3,
    "okMsg": "never throws이고 null을 반환하므로 null 체크가 필수입니다.",
    "explanationHtml": "never throws이고 null을 반환하므로 null 체크가 필수입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "<code>Throws RateLimitError when exceeding 100 req/min.</code>에서 분당 120건 호출 시 결과는?",
    "choices": [
      "100건만 즉시 처리하고 나머지는 다음 날 보낸다",
      "오류 없이 조용히 null 값을 반환하고 종료된다",
      "RateLimitError 예외가 발생한다",
      "허용 한도가 120건으로 자동 상향 조정된다"
    ],
    "answer": 2,
    "okMsg": "exceeding 100 시 RateLimitError를 던집니다.",
    "explanationHtml": "exceeding 100 시 RateLimitError를 던집니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "API 문서의 <code>Note</code>와 <code>Warning</code>의 차이로 옳은 것은?",
    "choices": [
      "Warning은 단순 오타나 문체 안내를 적는 섹션이다",
      "Note가 Warning보다 훨씬 치명적인 장애를 다룬다",
      "두 항목 모두 선택 인자와 기본값 목록을 정리한다",
      "Note는 참고 사항, Warning은 위험·파괴 경고"
    ],
    "answer": 3,
    "okMsg": "Warning은 반드시 주의해야 할 위험 경고입니다.",
    "explanationHtml": "Warning은 반드시 주의해야 할 위험 경고입니다."
  },
  {
    "source": "EP.16 중",
    "stemHtml": "<code>Thread-safe: No</code>라고 적힌 API 객체를 멀티스레드에서 쓸 때 필요한 조치는?",
    "choices": [
      "공유 충돌을 막기 위해 변수명을 복수형으로 바꾼다",
      "동기화 락으로 보호하거나 스레드별 인스턴스를 쓴다",
      "대기 지연을 없애기 위해 타임아웃을 0으로 설정한다",
      "별도 보호 조치 없이 모든 스레드가 그대로 공유한다"
    ],
    "answer": 1,
    "okMsg": "not thread-safe 객체는 동기화나 격리가 필수입니다.",
    "explanationHtml": "not thread-safe 객체는 동기화나 격리가 필수입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>Breaking change in v3: timeout is now in milliseconds (was seconds in v2).</code>를 안 읽고 <code>timeout=5</code>를 그대로 두면?",
    "choices": [
      "5000초로 해석되어 요청이 무한 대기에 빠진다",
      "하위 호환이 자동 적용되어 기존처럼 5초로 동작한다",
      "5밀리초로 해석되어 요청이 즉시 타임아웃된다",
      "단위 불일치로 컴파일 에러가 나며 빌드가 중단된다"
    ],
    "answer": 2,
    "okMsg": "단위가 초에서 밀리초로 바뀐 대표적 Breaking change입니다.",
    "explanationHtml": "단위가 초에서 밀리초로 바뀐 대표적 Breaking change입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>This method is idempotent, pure, and thread-safe.</code>가 보장하는 성질이 <strong>아닌</strong> 것은?",
    "choices": [
      "여러 스레드가 동시에 호출해도 안전하게 동작한다",
      "호출 과정에서 외부 상태나 버퍼를 변경하지 않는다",
      "호출할 때마다 전역 카운터를 1씩 증가시킨다",
      "같은 인자로 여러 번 호출해도 결과가 항상 같다"
    ],
    "answer": 2,
    "okMsg": "pure function은 전역 상태를 변경하지 않습니다.",
    "explanationHtml": "pure function은 전역 상태를 변경하지 않습니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>Parameters: limit (int, optional, default: 20, max: 100). Throws ValueError if limit > 100.</code>에서 <code>limit=150</code>을 넘기면?",
    "choices": [
      "150개가 모두 정상 반환된다",
      "ValueError 예외가 발생한다",
      "자동으로 100으로 잘려서 실행된다",
      "기본값 20이 대신 적용된다"
    ],
    "answer": 1,
    "okMsg": "Throws ValueError if limit > 100 명세 때문입니다.",
    "explanationHtml": "Throws ValueError if limit > 100 명세 때문입니다."
  },
  {
    "source": "EP.16 상",
    "stemHtml": "<code>Deprecated in v2.1; will be removed in v3.0.</code>를 본 팀의 가장 올바른 대응은?",
    "choices": [
      "경고 로그가 보이지 않도록 필터링해 숨겨 둔다",
      "v3.0 전에 대체 API로 마이그레이션하고 검증한다",
      "v2.1에서 이미 삭제되었으므로 즉시 서버를 내린다",
      "v3.0에서도 계속 지원되므로 별도 수정 없이 둔다"
    ],
    "answer": 1,
    "okMsg": "v3.0 삭제 예정이므로 사전에 마이그레이션해야 합니다.",
    "explanationHtml": "v3.0 삭제 예정이므로 사전에 마이그레이션해야 합니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "Git 커밋 메시지 제목에서 <code>Fixed bug</code> 대신 <code>Fix bug</code>처럼 <strong>명령형 동사원형</strong>을 쓰는 기준 문장은?",
    "choices": [
      "Yesterday, the developer carefully ___.",
      "If applied, this commit will ___.",
      "This entire repository was never ___.",
      "Before pushing code, users might ___."
    ],
    "answer": 1,
    "okMsg": "'If applied, this commit will ___' 문장을 자연스럽게 완성하는 동사원형을 씁니다!",
    "explanationHtml": "Git 공식 가이드라인은 <code>If applied, this commit will [동사원형]</code>에 맞춰 명령형으로 작성하도록 권장합니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "Conventional Commits에서 <strong>기능 동작은 바꾸지 않고 내부 코드 구조만 개선</strong>했을 때 쓰는 접두사는?",
    "choices": [
      "feat:",
      "fix:",
      "refactor:",
      "docs:"
    ],
    "answer": 2,
    "okMsg": "refactor:는 외부 동작 변화 없이 코드 가독성이나 구조를 개선할 때 쓰는 접두사입니다!",
    "explanationHtml": "<code>feat:</code>는 새 기능, <code>fix:</code>는 버그 수정, <code>refactor:</code>는 리팩토링, <code>docs:</code>는 문서 수정입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "Git 커밋 메시지 제목(Subject) 작성 관례로 <strong>올바르지 않은</strong> 것은?",
    "choices": [
      "제목은 공백 포함 50자 이내로 간결하게 작성한다",
      "제목 맨 끝에 마침표(.)를 붙이지 않고 생략한다",
      "과거형 동사(Added, Fixed)로 제목을 시작한다",
      "제목과 본문 사이에 빈 줄을 반드시 한 줄 둔다"
    ],
    "answer": 2,
    "okMsg": "커밋 제목은 과거형(Added, Fixed)이 아니라 명령형 동사원형(Add, Fix)으로 시작해야 합니다!",
    "explanationHtml": "명령형 동사원형, 50자 이내, 마침표 생략, 제목-본문 사이 빈 줄 1개가 표준 커밋 작성 규칙입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "빌드 스크립트 수정이나 패키지 의존성 버전 정리처럼 <strong>프로덕션 코드 변경 없는 잡무</strong>에 붙이는 커밋 접두사는?",
    "choices": [
      "feat:",
      "chore:",
      "fix:",
      "perf:"
    ],
    "answer": 1,
    "okMsg": "chore:는 빌드 설정, 패키지 업데이트 등 자잘한 관리 작업에 붙이는 접두사입니다!",
    "explanationHtml": "<code>chore</code>는 ‘잡무/관리 작업’을 뜻하며, 설정·빌드 도구 업데이트 커밋에 사용됩니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "Git 커밋 본문(Body)을 작성할 때 <strong>가장 중점적으로 담아야 할 내용</strong>은?",
    "choices": [
      "모든 수정된 파일의 줄 번호와 전체 diff 목록",
      "코드만 봐서는 알기 어려운 변경 이유(Why)",
      "개발자가 당일 작업에 사용한 편집기와 테마 종류",
      "컴파일러가 출력한 전체 경고 로그와 타임스탬프"
    ],
    "answer": 1,
    "okMsg": "어떻게(How) 고쳤는지는 코드 diff에 나오므로, 본문에는 왜(Why) 그렇게 고쳤는지를 남겨야 합니다!",
    "explanationHtml": "커밋 본문은 동료나 미래의 자신이 ‘왜 이런 결정을 내렸는지(Why)’를 이해할 수 있도록 맥락을 기록합니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "다음 작업 내용에 알맞은 Conventional Commits 접두사를 순서대로 짝지은 것은?<br><blockquote>ㄱ. API README 문서의 오타 수정<br>ㄴ. 64KB 페이로드 타임아웃 버그 수정<br>ㄷ. 체크섬 검증 단위 테스트 추가</blockquote>",
    "choices": [
      "ㄱ-docs, ㄴ-fix, ㄷ-test",
      "ㄱ-chore, ㄴ-feat, ㄷ-test",
      "ㄱ-docs, ㄴ-refactor, ㄷ-chore",
      "ㄱ-test, ㄴ-fix, ㄷ-docs"
    ],
    "answer": 0,
    "okMsg": "문서(docs) - 버그 수정(fix) - 테스트 추가(test)!",
    "explanationHtml": "ㄱ은 <code>docs:</code>, ㄴ은 <code>fix:</code>, ㄷ은 <code>test:</code>가 정확합니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "다음 보기 중 <strong>표준 Git 커밋 메시지 규칙을 모두 지킨 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>fix(auth): prevent token leak on timeout</code><br>ㄴ. <code>feat(api): Added new login endpoint.</code><br>ㄷ. <code>refactor(relay): extract header checksum helper</code></blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄷ이 모범 커밋! ㄴ은 과거형(Added)과 마침표(.)를 둘 다 써서 규칙에 어긋납니다!",
    "explanationHtml": "ㄱ과 ㄷ은 명령형 동사원형(<code>prevent</code>, <code>extract</code>), 50자 이내, 마침표 생략을 모두 지켰습니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "다음 나쁜 커밋 메시지를 가장 모범적인 영문 커밋 제목으로 고친 것은?<br><blockquote><code>Fixed the problem where the server was crashing when the header was empty.</code></blockquote>",
    "choices": [
      "fix(server): avoid crash on empty header",
      "fix(server): Fixed crashing problem on empty header.",
      "chore(server): Updating some header crash stuff.",
      "feat(server): Server was crashing when header is empty."
    ],
    "answer": 0,
    "okMsg": "접두사(fix) + 범위(server) + 명령형 동사(avoid) + 50자 이내 + 마침표 생략까지 완벽합니다!",
    "explanationHtml": "1번 <code>fix(server): avoid crash on empty header</code>가 40자로 간결하며 모든 커밋 관례를 충족합니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "다음 커밋 제목과 본문 조합에서 <strong>가장 큰 문제점</strong>은?<br><blockquote><code>fix(parser): update parser.py<br><br>Changed line 42 from if x == None to try-except block.</code></blockquote>",
    "choices": [
      "제목이 불명확하고 본문에 '왜(Why)'가 빠져 있다",
      "제목에 마침표를 찍지 않았고 50자보다 너무 짧게 작성해 규칙을 어겼다",
      "접두사 fix 뒤에 괄호로 범위(parser)를 표기하는 것은 Git 문법 오류다",
      "본문에 과거형 동사 Changed를 쓰는 것은 절대 금지된 영어 문법이다"
    ],
    "answer": 0,
    "okMsg": "'update parser.py'는 무엇을 고쳤는지 불명확하고, 본문도 diff를 보면 아는 줄 번호 변경(How)만 적고 이유(Why)를 빼먹었습니다!",
    "explanationHtml": "제목은 구체적 변경 의도를 드러내야 하며, 본문은 단순 코드 변경(How) 대신 변경 이유(Why)와 영향 범위를 설명해야 합니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "Conventional Commits에서 <strong>하위 호환성을 깨뜨리는 변경(Breaking Change)</strong>이 포함된 커밋임을 제목에 명시하는 표준 표기법은?",
    "choices": [
      "feat(api)!: drop legacy v1 header support",
      "fix(api)?: drop legacy v1 header support",
      "chore(api)*: drop legacy v1 header support",
      "docs(api)#: drop legacy v1 header support"
    ],
    "answer": 0,
    "okMsg": "Conventional Commits에서는 콜론(:) 바로 앞에 느낌표(!)를 붙여 Breaking Change임을 명시합니다!",
    "explanationHtml": "<code>feat(api)!:</code>처럼 타입/범위 뒤에 느낌표(<code>!</code>)를 붙이거나 본문 푸터에 <code>BREAKING CHANGE:</code>를 명시하는 것이 표준입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "새 기능을 추가할 때 쓰는 Conventional Commits 접두사는?",
    "choices": [
      "fix:",
      "chore:",
      "feat:",
      "docs:"
    ],
    "answer": 2,
    "okMsg": "feat: = feature(새 기능)입니다.",
    "explanationHtml": "feat: = feature(새 기능)입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "버그를 고쳤을 때 쓰는 접두사는?",
    "choices": [
      "docs:",
      "fix:",
      "style:",
      "feat:"
    ],
    "answer": 1,
    "okMsg": "fix: = 버그 수정입니다.",
    "explanationHtml": "fix: = 버그 수정입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "테스트 코드만 추가했을 때 쓰는 접두사는?",
    "choices": [
      "chore:",
      "test:",
      "fix:",
      "feat:"
    ],
    "answer": 1,
    "okMsg": "test: = 테스트 추가·수정입니다.",
    "explanationHtml": "test: = 테스트 추가·수정입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "문서나 주석만 수정했을 때 쓰는 접두사는?",
    "choices": [
      "refactor:",
      "fix:",
      "feat:",
      "docs:"
    ],
    "answer": 3,
    "okMsg": "docs: = 문서 수정입니다.",
    "explanationHtml": "docs: = 문서 수정입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "다음 중 올바른 명령형 커밋 제목은?",
    "choices": [
      "fix(auth): I fixed token reuse",
      "fix(auth): preventing expired token reuse",
      "fix(auth): prevented expired token reuse.",
      "fix(auth): prevent expired token reuse"
    ],
    "answer": 3,
    "okMsg": "명령형 동사원형 + 마침표 생략이 정석입니다.",
    "explanationHtml": "명령형 동사원형 + 마침표 생략이 정석입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "커밋 제목 권장 최대 글자 수는?",
    "choices": [
      "50자 이내",
      "200자 이내",
      "10자 이내",
      "제한 없음"
    ],
    "answer": 0,
    "okMsg": "50자 규칙(50/72 rule)이 표준입니다.",
    "explanationHtml": "50자 규칙(50/72 rule)이 표준입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "커밋 제목 끝에 마침표(.)를 붙이는가?",
    "choices": [
      "반드시 붙인다",
      "붙이지 않는다(생략)",
      "물음표를 붙인다",
      "항상 두 개 붙인다"
    ],
    "answer": 1,
    "okMsg": "제목 끝 마침표는 생략합니다.",
    "explanationHtml": "제목 끝 마침표는 생략합니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "<code>perf(query): speed up user lookup</code>에서 <code>perf:</code>의 뜻은?",
    "choices": [
      "성능 최적화(performance)",
      "임시 패치(temporary patch)",
      "권한 설정(permission)",
      "영구 저장(persistent)"
    ],
    "answer": 0,
    "okMsg": "perf: = 성능 개선 커밋입니다.",
    "explanationHtml": "perf: = 성능 개선 커밋입니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "커밋 제목과 본문 사이에는 무엇을 두는가?",
    "choices": [
      "세미콜론 3개",
      "바로 이어서 붙임",
      "별표 5개",
      "빈 줄 1줄"
    ],
    "answer": 3,
    "okMsg": "빈 줄 1줄로 제목과 본문을 구분합니다.",
    "explanationHtml": "빈 줄 1줄로 제목과 본문을 구분합니다."
  },
  {
    "source": "EP.17 하",
    "stemHtml": "<code>fix(parser): ...</code>에서 괄호 안 <code>parser</code>의 역할은?",
    "choices": [
      "커밋 작성자 이름",
      "변경이 적용된 범위(scope)",
      "에러 코드 번호",
      "브랜치 이름"
    ],
    "answer": 1,
    "okMsg": "괄호 안은 변경 범위(scope)입니다.",
    "explanationHtml": "괄호 안은 변경 범위(scope)입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "<code>If applied, this commit will ___.</code> 빈칸에 들어갈 수 없는 것은?",
    "choices": [
      "remove unused imports",
      "fix memory leak",
      "fixed memory leak",
      "add unit tests"
    ],
    "answer": 2,
    "okMsg": "will 뒤에는 과거형 fixed가 올 수 없습니다.",
    "explanationHtml": "will 뒤에는 과거형 fixed가 올 수 없습니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "커밋 본문에 ‘어떻게(How)’보다 ‘왜(Why)’를 적는 이유는?",
    "choices": [
      "How를 본문에 쓰면 Git이 원격 푸시를 막기 때문이다",
      "Why는 5단어 이내로만 작성해야 하는 규칙 때문이다",
      "코드 diff에는 변경된 코드 내용이 안 나오기 때문이다",
      "How는 diff로 보이지만 Why(의도)는 커밋에만 남는다"
    ],
    "answer": 3,
    "okMsg": "코드는 How를, 커밋 본문은 Why를 설명합니다.",
    "explanationHtml": "코드는 How를, 커밋 본문은 Why를 설명합니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "<code>feat(api)!: change timeout unit to ms</code>에서 <code>!</code>의 의미는?",
    "choices": [
      "초안 커밋(WIP)",
      "하위 호환성을 깨뜨리는 Breaking Change 포함",
      "테스트 생략",
      "긴급 배포(Hotfix)"
    ],
    "answer": 1,
    "okMsg": "콜론 앞 !는 Breaking Change 표기입니다.",
    "explanationHtml": "콜론 앞 !는 Breaking Change 표기입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "다음 중 <code>refactor:</code> 접두사를 써야 하는 작업은?",
    "choices": [
      "동작은 유지하고 중복 함수를 깔끔히 분리함",
      "README 문서의 오타와 깨진 링크를 고침",
      "결제 취소 API 엔드포인트를 새로 개발함",
      "로그인 예외 처리 버그를 고쳐 500 에러를 없앰"
    ],
    "answer": 0,
    "okMsg": "기능 변화 없는 구조 개선이 refactor:입니다.",
    "explanationHtml": "기능 변화 없는 구조 개선이 refactor:입니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "다음 중 <strong>나쁜 커밋 제목</strong>은?",
    "choices": [
      "update stuff",
      "fix(cache): avoid race condition on write",
      "docs(readme): add troubleshooting section",
      "test(relay): cover 64KB payload timeout"
    ],
    "answer": 0,
    "okMsg": "'update stuff'는 무엇을 왜 바꿨는지 전혀 알 수 없습니다.",
    "explanationHtml": "'update stuff'는 무엇을 왜 바꿨는지 전혀 알 수 없습니다."
  },
  {
    "source": "EP.17 중",
    "stemHtml": "커밋 본문 푸터(Footer)에 <code>Closes #42</code>를 넣으면?",
    "choices": [
      "병합 즉시 작업 브랜치가 강제로 초기화된다",
      "이전에 올린 커밋 #42가 이력에서 삭제된다",
      "병합 시 이슈 #42가 자동으로 닫힌다",
      "연결된 단위 테스트 42개가 실행에서 생략된다"
    ],
    "answer": 2,
    "okMsg": "이슈 자동 종료 키워드입니다.",
    "explanationHtml": "이슈 자동 종료 키워드입니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "하나의 커밋에 ‘로그인 버그 수정 + 다크모드 신기능 + README 오타 수정’을 다 섞지 말아야 하는 이유는?",
    "choices": [
      "문제 시 특정 변경만 revert하거나 리뷰하기 어렵다",
      "변경이 많을수록 커밋 해시 문자열이 길어지기 때문이다",
      "Git은 한 커밋에 3개 이상 파일을 못 담기 때문이다",
      "접두사를 세 개 연속으로 쓰면 문법 오류가 나기 때문이다"
    ],
    "answer": 0,
    "okMsg": "원자적(atomic) 커밋 원칙을 지켜야 리뷰와 revert가 안전합니다.",
    "explanationHtml": "원자적(atomic) 커밋 원칙을 지켜야 리뷰와 revert가 안전합니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "다음 커밋을 표준 규칙으로 가장 잘 고친 것은?<br><blockquote><code>Added retry logic and fixed a bug in auth.py.</code></blockquote>",
    "choices": [
      "기능(feat)과 버그(fix)를 두 명령형 커밋으로 분리한다",
      "동사 Added만 현재분사 Adding으로 바꿔 다시 올린다",
      "기존 커밋 제목 끝에 느낌표를 붙여 중요도를 강조한다",
      "chore: misc changes 하나의 제목으로 뭉뚱그려 올린다"
    ],
    "answer": 0,
    "okMsg": "서로 다른 목적의 변경은 커밋을 분리하고 명령형으로 작성합니다.",
    "explanationHtml": "서로 다른 목적의 변경은 커밋을 분리하고 명령형으로 작성합니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "<code>BREAKING CHANGE: remove v1 endpoint</code>를 본문 하단(Footer)에 적는 효과는?",
    "choices": [
      "기존 v1 엔드포인트 코드가 자동으로 복구된다",
      "작업 중인 브랜치가 자동으로 비공개로 전환된다",
      "해당 커밋이 병합 직후 자동으로 revert 처리된다",
      "릴리스 도구가 MAJOR 버전 상승과 경고를 생성한다"
    ],
    "answer": 3,
    "okMsg": "Conventional Commits 기반 자동 버전 관리(SemVer)와 연동됩니다.",
    "explanationHtml": "Conventional Commits 기반 자동 버전 관리(SemVer)와 연동됩니다."
  },
  {
    "source": "EP.17 상",
    "stemHtml": "<code>revert: feat(relay): add legacy scanner</code> 커밋 제목의 의미는?",
    "choices": [
      "이전에 추가한 legacy scanner 커밋을 되돌리는 커밋이다",
      "legacy scanner 기능을 새 브랜치에 추가하는 커밋이다",
      "legacy scanner의 실행 성능을 최적화하는 커밋이다",
      "legacy scanner의 사용 문서를 새로 작성하는 커밋이다"
    ],
    "answer": 0,
    "okMsg": "revert:는 이전 커밋을 되돌릴 때 쓰는 표준 접두사입니다.",
    "explanationHtml": "revert:는 이전 커밋을 되돌릴 때 쓰는 표준 접두사입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "영문 버그 리포트에서 <code>Workaround</code> 항목에 작성해야 할 내용으로 가장 알맞은 것은?",
    "choices": [
      "버그를 처음 발견한 개발자의 입사 연도와 직급",
      "정식 패치 전까지 장애를 피하는 임시 우회책",
      "이슈를 자동으로 닫기 위한 관리자용 보안 암호",
      "전체 프로젝트의 연간 서버 유지 비용 내역표"
    ],
    "answer": 1,
    "okMsg": "Workaround는 근본 수정(Fix)이 나오기 전까지 당장 문제를 피해 가는 임시 우회책입니다!",
    "explanationHtml": "<code>workaround</code>는 영구적 수정(<code>permanent fix</code>)이 나오기 전에 적용할 수 있는 임시 방편을 뜻합니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "GitHub Issue의 <code>Steps to reproduce</code>를 작성할 때 가장 권장되는 문체와 형식은?",
    "choices": [
      "번호를 매긴 명령형 동사원형 단계 목록",
      "감정과 추측을 담은 긴 과거형 수필 문체",
      "로그 없이 에러 코드 숫자만 나열한 한 줄",
      "해결책만 먼저 쓰고 발생 조건은 생략한 문장"
    ],
    "answer": 0,
    "okMsg": "누구나 그대로 따라 해서 똑같이 버그를 재현할 수 있도록 번호 매긴 명령형 단계로 작성합니다!",
    "explanationHtml": "<code>1. Generate ... 2. Route ... 3. Compare ...</code>처럼 번호와 명령형 동사원형을 쓰면 재현성이 극대화됩니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "이전 버전에서는 정상 작동하던 기능이 최근 업데이트 이후 갑자기 깨졌을 때 쓰는 영문 버그 용어는?",
    "choices": [
      "Workaround",
      "Regression",
      "Idempotency",
      "Throughput"
    ],
    "answer": 1,
    "okMsg": "Regression(퇴행 버그)은 잘 되던 기능이 새 변경 후 다시 망가진 현상을 뜻합니다!",
    "explanationHtml": "<code>regression</code>은 소프트웨어 품질이 이전보다 후퇴해 기존 기능이 깨진 버그를 가리킵니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "다음 중 GitHub Issue의 <strong>버그 제목(Title)</strong>으로 가장 구체적이고 우수한 것은?",
    "choices": [
      "Help! Server not working! (not applicable here)",
      "Bug in relay",
      "[Bug] relay-09 times out on payloads ≥ 64KB",
      "Something is weird today"
    ],
    "answer": 2,
    "okMsg": "위치(relay-09) + 조건(64KB 이상) + 증상(타임아웃)이 한 줄에 명확히 담긴 3번이 모범 제목입니다!",
    "explanationHtml": "좋은 이슈 제목은 대상 모듈, 트리거 조건, 증상을 간결하고 구체적으로 담아야 합니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "메인테이너가 버그 리포트에 <code>Cannot reproduce. Closing.</code>이라고 댓글을 달았을 때의 의미는?",
    "choices": [
      "버그를 완벽히 수정했으므로 이슈를 닫는다",
      "버그를 재현할 수 없어서 이슈를 닫는다",
      "임시 우회책이 위험해서 서버를 종료한다",
      "테스트 환경이 최신 버전이라 배포를 승인한다"
    ],
    "answer": 1,
    "okMsg": "reproduce는 '재현하다'이므로 Cannot reproduce는 '재현 불가'라는 뜻입니다!",
    "explanationHtml": "재현 절차(<code>Steps to reproduce</code>)나 환경(<code>Environment</code>)이 부실하면 <code>Cannot reproduce</code>로 이슈가 종료됩니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "다음 버그 리포트 항목과 들어갈 예문을 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>Environment</code> — (가)<br>ㄴ. <code>Expected behavior</code> — (나)<br>ㄷ. <code>Actual behavior</code> — (다)</blockquote>",
    "choices": [
      "ㄱ: Ubuntu 24.04, v2.4.1 / ㄴ: Latency spikes to 3072ms / ㄷ: Should finish within 50ms",
      "ㄱ: Ubuntu 24.04, v2.4.1 / ㄴ: Should finish within 50ms / ㄷ: Latency spikes to 3072ms",
      "ㄱ: Should finish within 50ms / ㄴ: Ubuntu 24.04, v2.4.1 / ㄷ: Latency spikes to 3072ms",
      "ㄱ: Latency spikes to 3072ms / ㄴ: Should finish within 50ms / ㄷ: Ubuntu 24.04, v2.4.1"
    ],
    "answer": 1,
    "okMsg": "실행 환경(Environment) - 기대 동작(Expected) - 실제 발생 현상(Actual)!",
    "explanationHtml": "OS·버전은 <code>Environment</code>, 정상 기대값은 <code>Expected behavior</code>, 실제 오류 현상은 <code>Actual behavior</code>에 적습니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "다음 보기 중 버그 리포트 관련 영문 표현의 해석이 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>intermittent failure</code> → 매번이 아니라 간헐적으로 발생하는 실패<br>ㄴ. <code>end-to-end latency</code> → 출발지부터 최종 목적지까지의 종단 간 지연<br>ㄷ. <code>permanent workaround</code> → 근본 원인을 완전히 제거한 최종 정식 패치</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! workaround는 근본 수정이 아니라 임시 우회책이므로 ㄷ은 거짓입니다!",
    "explanationHtml": "<code>intermittent</code>는 간헐적인, <code>end-to-end</code>는 종단 간을 뜻합니다. 근본 수정은 <code>root-cause fix</code>라 부릅니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "다음 문장이 버그 리포트의 어느 섹션에 들어가기에 가장 적절한가?<br><blockquote><code>Split settlement batches under 32KB until the v2.5 patch is released.</code></blockquote>",
    "choices": [
      "Environment",
      "Workaround",
      "Actual behavior",
      "Stack trace"
    ],
    "answer": 1,
    "okMsg": "v2.5 정식 패치가 나오기 전까지 32KB 미만으로 쪼개 보내는 임시 방편이므로 Workaround입니다!",
    "explanationHtml": "정식 패치 출시 전(<code>until the v2.5 patch is released</code>) 장애를 피하는 임시 방법이므로 <code>Workaround</code> 항목입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "다음 버그 리포트 초안에서 메인테이너가 <strong>추가 정보를 요청할 가능성이 가장 높은 결정적 누락</strong>은?<br><blockquote><code>Title: [Bug] Login fails with 500 error<br>Steps: 1. Open login page. 2. Click submit.<br>Expected: 200 OK. Actual: 500 Error.</code></blockquote>",
    "choices": [
      "구체적인 입력값과 실행 환경(OS·버전)이 빠져 있다",
      "제목 앞에 [Bug] 태그를 붙이는 것은 GitHub 공식 문법에 어긋나는 표기이다",
      "Expected behavior에 200 OK 대신 500 Error를 적어야 문맥이 자연스럽다",
      "Steps 항목을 2단계로 끊지 않고 반드시 10단계 이상으로 늘려야 한다"
    ],
    "answer": 0,
    "okMsg": "단순히 Submit을 클릭했다고만 적으면 재현이 안 됩니다! 구체적인 입력 데이터, 환경(버전/OS), 에러 로그가 핵심입니다!",
    "explanationHtml": "재현 가능한 버그 리포트가 되려면 구체적인 입력 조건, 실행 환경(<code>Environment</code>), 실제 에러 로그가 반드시 포함되어야 합니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "다음 이슈 댓글의 의도를 가장 정확하게 파악한 것은?<br><blockquote><code>This looks like a regression introduced in v2.4.1; it worked fine in v2.4.0, and the bug is reproducible 100% of the time.</code></blockquote>",
    "choices": [
      "v2.4.0부터 있던 간헐적 버그라 재현이 불가능하므로 이슈를 닫아야 한다",
      "v2.4.0에선 정상이었고 v2.4.1에서 유입된 100% 재현 퇴행 버그다",
      "v2.4.1에서 문제가 완전히 해결되어 임시 우회책이 더 이상 필요하지 않다",
      "v2.4.0으로 롤백해도 버그가 동일하게 재현되므로 환경 설정 오류로 보인다"
    ],
    "answer": 1,
    "okMsg": "regression introduced in v2.4.1(v2.4.1에서 유입된 퇴행 버그) + reproducible 100% of the time(100% 재현 가능)!",
    "explanationHtml": "<code>worked fine in v2.4.0</code>이었고 <code>introduced in v2.4.1</code>이며 <code>reproducible 100%</code>이므로 2번이 정확합니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "버그 리포트에서 버그를 똑같이 발생시키는 절차 섹션 이름은?",
    "choices": [
      "Changelog",
      "License",
      "Workaround in production",
      "Steps to reproduce"
    ],
    "answer": 3,
    "okMsg": "Steps to reproduce = 재현 절차입니다.",
    "explanationHtml": "Steps to reproduce = 재현 절차입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "정상 스펙대로라면 일어나야 할 동작을 적는 섹션은?",
    "choices": [
      "Expected behavior",
      "Actual behavior by default",
      "Environment",
      "Workaround"
    ],
    "answer": 0,
    "okMsg": "Expected behavior = 기대 동작입니다.",
    "explanationHtml": "Expected behavior = 기대 동작입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "실제로 터진 오류 현상을 적는 섹션은?",
    "choices": [
      "Expected behavior",
      "Actual behavior",
      "Non-goals",
      "Prerequisites"
    ],
    "answer": 1,
    "okMsg": "Actual behavior = 실제 동작입니다.",
    "explanationHtml": "Actual behavior = 실제 동작입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "운영체제, 브라우저, 런타임 버전을 적는 섹션은?",
    "choices": [
      "Expected behavior",
      "Environment",
      "Checklist",
      "Workaround"
    ],
    "answer": 1,
    "okMsg": "Environment = 실행 환경입니다.",
    "explanationHtml": "Environment = 실행 환경입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "임시 우회책을 뜻하는 영어 단어는?",
    "choices": [
      "Sanitize",
      "Workaround",
      "Intermittent",
      "Regression"
    ],
    "answer": 1,
    "okMsg": "Workaround = 임시 우회책입니다.",
    "explanationHtml": "Workaround = 임시 우회책입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "매번이 아니라 가끔씩만 터지는 간헐적 버그를 뜻하는 형용사는?",
    "choices": [
      "persistent on every request",
      "idempotent",
      "intermittent",
      "atomic"
    ],
    "answer": 2,
    "okMsg": "intermittent = 간헐적인입니다.",
    "explanationHtml": "intermittent = 간헐적인입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "이전 버전에서 되던 기능이 새 배포 후 깨진 버그는?",
    "choices": [
      "feature",
      "regression",
      "workaround",
      "milestone"
    ],
    "answer": 1,
    "okMsg": "regression = 퇴행 버그입니다.",
    "explanationHtml": "regression = 퇴행 버그입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "<code>reproducible 100% of the time</code>의 뜻은?",
    "choices": [
      "요청 후 100초 뒤에 문제가 재현된다",
      "어떤 조건에서도 버그가 재현되지 않는다",
      "전체 사용자 100명 중 1명만 겪는다",
      "시도할 때마다 100% 항상 재현된다"
    ],
    "answer": 3,
    "okMsg": "항상 재현 가능한 결정적 버그입니다.",
    "explanationHtml": "항상 재현 가능한 결정적 버그입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "이슈 제목으로 가장 부적절한 것은?",
    "choices": [
      "[Bug] 500 error on DELETE /users/0",
      "It is broken, please fix ASAP",
      "[Bug] Memory leak when parsing >10MB XML",
      "[Bug] NullPointerError on empty email login"
    ],
    "answer": 1,
    "okMsg": "증상·위치·조건 없는 제목은 최악입니다.",
    "explanationHtml": "증상·위치·조건 없는 제목은 최악입니다."
  },
  {
    "source": "EP.18 하",
    "stemHtml": "<code>Cannot reproduce</code>의 뜻은?",
    "choices": [
      "재현할 수 없다",
      "수정 완료했다",
      "성능이 향상되었다",
      "임시 우회책이 있다"
    ],
    "answer": 0,
    "okMsg": "reproduce = 재현하다입니다.",
    "explanationHtml": "reproduce = 재현하다입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "<code>Steps to reproduce</code>에 가장 알맞은 문장은?",
    "choices": [
      "Yesterday I tried logging in and it felt really slow by default.",
      "Please fix the login server right away.",
      "Expected 400 but got 500.",
      "1. Send POST /login with empty email. 2. Check status code."
    ],
    "answer": 3,
    "okMsg": "번호 매긴 명령형 동사원형이 정석입니다.",
    "explanationHtml": "번호 매긴 명령형 동사원형이 정석입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "버그 리포트에 <code>Workaround</code>를 함께 적어 주면 좋은 이유는?",
    "choices": [
      "패치 전까지 다른 사용자와 운영팀이 장애를 피할 수 있다",
      "임시 우회책이 있으면 에러 로그를 첨부하지 않아도 된다",
      "우회책만으로 충분해 정식 패치를 안 만들어도 되기 때문이다",
      "우회책을 적어 두면 이슈가 메인테이너 검토 없이 닫힌다"
    ],
    "answer": 0,
    "okMsg": "운영 대응력과 협업 신뢰도를 높입니다.",
    "explanationHtml": "운영 대응력과 협업 신뢰도를 높입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "<code>This bug is intermittent and occurs only under high concurrency.</code>의 뜻은?",
    "choices": [
      "간헐적이며 높은 동시성 상황에서만 발생한다",
      "최신 패치로 이미 해결되어 더 이상 발생하지 않는다",
      "트래픽과 동시성이 낮을 때만 제한적으로 발생한다",
      "단일 요청 환경에서도 매번 100% 동일하게 발생한다"
    ],
    "answer": 0,
    "okMsg": "intermittent + under high concurrency입니다.",
    "explanationHtml": "intermittent + under high concurrency입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "<code>Expected: 400 Bad Request / Actual: 500 Internal Server Error</code>가 보여 주는 문제는?",
    "choices": [
      "서버가 입력 오류에 정상적으로 400을 반환했다",
      "클라이언트 측 네트워크 연결이 중간에 끊겼다",
      "입력 오류를 검증 못 해 서버 크래시(500)로 번졌다",
      "500 응답이 기대 동작이고 400 응답이 실제 버그다"
    ],
    "answer": 2,
    "okMsg": "Expected(400)와 Actual(500)의 대조입니다.",
    "explanationHtml": "Expected(400)와 Actual(500)의 대조입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "버그 리포트에 로그를 첨부할 때 반드시 지켜야 할 보안 원칙은?",
    "choices": [
      "원본 비밀번호를 그대로 올려 재현성을 최대한 높인다",
      "핵심 에러 줄을 임의로 지워 로그를 짧게 줄인다",
      "로그는 절대 첨부하지 않고 증상만 말로 설명한다",
      "토큰·비밀번호 등 민감 정보를 마스킹한 뒤 올린다"
    ],
    "answer": 3,
    "okMsg": "민감 정보 제거(sanitize)는 필수입니다.",
    "explanationHtml": "민감 정보 제거(sanitize)는 필수입니다."
  },
  {
    "source": "EP.18 중",
    "stemHtml": "<code>Duplicate of #812</code> 라벨이 이슈에 붙었을 때의 의미는?",
    "choices": [
      "이미 #812 이슈에 등록된 중복 버그 이슈다",
      "하나의 버그가 두 개의 PR로 나뉘어 진행 중이다",
      "#812 이슈의 우선순위를 두 배로 높여 수정한다",
      "#812 이슈가 재현 불가한 거짓 보고로 판명되었다"
    ],
    "answer": 0,
    "okMsg": "Duplicate of #N = 중복 이슈입니다.",
    "explanationHtml": "Duplicate of #N = 중복 이슈입니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "<code>Works on my machine</code> 상황을 막기 위해 버그 리포트에서 가장 중요한 섹션은?",
    "choices": [
      "장애가 얼마나 급한지 강조하는 감정적 심각도 호소문",
      "보고자가 패치 완료를 희망하는 개인적 마감 일정표",
      "Environment(OS·버전·커밋)와 정확한 재현 단계",
      "프로젝트 저장소에 포함된 오픈소스 라이선스 전문"
    ],
    "answer": 2,
    "okMsg": "환경과 정확한 재현 단계가 있어야 타인 머신에서도 재현됩니다.",
    "explanationHtml": "환경과 정확한 재현 단계가 있어야 타인 머신에서도 재현됩니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "<code>Regression introduced in commit 9f2a1</code>이라는 정보가 디버깅에 결정적인 이유는?",
    "choices": [
      "해당 커밋 이후 성능이 9배 빨라졌다는 증거이기 때문이다",
      "원인 커밋이 알려졌으니 이슈를 재현 불가로 닫을 수 있다",
      "유입 커밋이 특정되어 diff 비교와 revert가 바로 가능하다",
      "그 커밋 이후에 작성된 모든 코드를 삭제해야 하기 때문이다"
    ],
    "answer": 2,
    "okMsg": "유입 커밋이 특정되면 원인 파악과 복구가 몇 분 안에 끝납니다.",
    "explanationHtml": "유입 커밋이 특정되면 원인 파악과 복구가 몇 분 안에 끝납니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "다음 중 <strong>가장 완성도 높은 버그 리포트 요약</strong>은?",
    "choices": [
      "v2.4.1 on Ubuntu 24.04: Sending 64KB payload returns 504 after 3000ms (expected 200 within 50ms). Workaround: keep payloads under 32KB.",
      "Expected 504, got 200. No steps available.",
      "I think the relay has a bug somewhere in Python.",
      "Server is slow today. Please check."
    ],
    "answer": 0,
    "okMsg": "환경, 조건, 실제/기대 결과, 우회책이 모두 들어 있습니다.",
    "explanationHtml": "환경, 조건, 실제/기대 결과, 우회책이 모두 들어 있습니다."
  },
  {
    "source": "EP.18 상",
    "stemHtml": "<code>Minimal reproduction repo</code>를 이슈에 함께 링크하는 이유는?",
    "choices": [
      "메인테이너가 바로 클론·실행해 버그를 확인하도록 돕는다",
      "최소 저장소가 있으면 별도의 테스트 코드를 생략할 수 있다",
      "이슈 제보 시 회사 전체 소스코드를 공개해야 하기 때문이다",
      "링크를 여러 개 첨부해 이슈 댓글과 조회 수를 늘리기 위해"
    ],
    "answer": 0,
    "okMsg": "최소 재현 저장소는 버그 해결 속도를 극적으로 높입니다.",
    "explanationHtml": "최소 재현 저장소는 버그 해결 속도를 극적으로 높입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "GitHub PR 설명서에 적어 두면 해당 PR이 메인 브랜치에 병합(Merge)될 때 <strong>이슈 #9042를 자동으로 닫아 주는</strong> 키워드는?",
    "choices": [
      "Ignores #9042",
      "Closes #9042",
      "Reverts #9042",
      "Mocks #9042"
    ],
    "answer": 1,
    "okMsg": "Closes #N, Fixes #N, Resolves #N을 적으면 PR 머지 시 연결된 이슈가 자동으로 닫힙니다!",
    "explanationHtml": "GitHub/GitLab은 <code>Closes</code>, <code>Fixes</code>, <code>Resolves</code> 뒤에 이슈 번호를 적으면 병합 시 자동 종료 기능을 제공합니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "PR 제목에 붙는 약어 <code>WIP</code>의 원래 영어 표현과 의미로 알맞은 것은?",
    "choices": [
      "Work In Progress — 아직 작업 중인 초안 상태",
      "Wait In Production — 운영 배포 완료 대기 상태",
      "Write In Python — 파이썬 언어 전용 수정 패치",
      "Warning In Patch — 치명적 보안 경고 포함 패치"
    ],
    "answer": 0,
    "okMsg": "WIP는 Work In Progress(작업 진행 중)로, Draft PR과 함께 아직 머지하지 말라는 신호입니다!",
    "explanationHtml": "<code>WIP</code>는 <code>Work In Progress</code>의 약자로, 아직 완성되지 않았으나 중간 피드백을 구할 때 씁니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "PR 설명서에서 <code>Refactoring legacy logs is out of scope for this PR.</code>가 전달하는 의도는?",
    "choices": [
      "레거시 로그 리팩토링이 이 PR의 최우선 핵심 목표다",
      "레거시 로그 리팩토링은 이번 PR의 작업 범위 밖이다",
      "레거시 로그 파일이 저장소에서 영구 삭제되었다",
      "레거시 로그 리팩토링 때문에 병합 충돌이 발생했다"
    ],
    "answer": 1,
    "okMsg": "out of scope는 '이번 작업 범위 밖'이라는 뜻으로 PR이 비대해지는 것을 막는 핵심 표현입니다!",
    "explanationHtml": "<code>out of scope</code>는 현재 PR이나 작업의 범위를 벗어나는 항목임을 명확히 선 긋는 실무 표현입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "다른 브랜치에 있는 여러 커밋 중 <strong>딱 필요한 특정 커밋 1개만 골라</strong> 내 브랜치에 가져오는 Git 용어는?",
    "choices": [
      "Revert",
      "Cherry-pick",
      "Merge conflict",
      "Workaround"
    ],
    "answer": 1,
    "okMsg": "체리 바구니에서 잘 익은 체리만 쏙 집어 오듯 특정 커밋만 골라 적용하는 것이 Cherry-pick입니다!",
    "explanationHtml": "<code>git cherry-pick</code>은 다른 브랜치의 특정 커밋 해시만 선택해 현재 브랜치에 반영합니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이미 메인 브랜치에 병합된 커밋에서 장애가 터졌을 때, 히스토리를 안전하게 보존하면서 <strong>그 변경을 취소하는 새 커밋</strong>을 만드는 작업은?",
    "choices": [
      "Revert",
      "Draft",
      "Refactor",
      "Resolve"
    ],
    "answer": 0,
    "okMsg": "Revert는 기존 커밋의 변경 사항을 정확히 반대로 되돌리는 새 커밋을 생성해 안전하게 복구합니다!",
    "explanationHtml": "공유 브랜치에서는 <code>reset</code>으로 히스토리를 지우기보다 <code>revert</code>로 되돌리기 커밋을 남기는 것이 안전합니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "다음 PR 설명서 섹션과 들어갈 내용을 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>Why</code> — (가)<br>ㄴ. <code>Changes</code> — (나)<br>ㄷ. <code>How to test</code> — (다)</blockquote>",
    "choices": [
      "ㄱ: Run pytest tests/ / ㄴ: Remove proc_x hook / ㄷ: Violates RFC MUST NOT",
      "ㄱ: Violates RFC MUST NOT / ㄴ: Remove proc_x hook / ㄷ: Run pytest tests/",
      "ㄱ: Remove proc_x hook / ㄴ: Violates RFC MUST NOT / ㄷ: Run pytest tests/",
      "ㄱ: Violates RFC MUST NOT / ㄴ: Run pytest tests/ / ㄷ: Remove proc_x hook"
    ],
    "answer": 1,
    "okMsg": "변경 이유(Why) - 변경 내역(Changes) - 검증 방법(How to test)!",
    "explanationHtml": "<code>Why</code>에는 문제·이유, <code>Changes</code>에는 명령형 변경 내역, <code>How to test</code>에는 실행할 테스트 명령을 적습니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "다음 보기 중 PR 협업 용어의 설명이 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>Merge conflict</code> → 두 브랜치가 같은 파일의 같은 줄을 다르게 수정해 자동 병합이 막힌 상태<br>ㄴ. <code>Draft PR</code> → 작업 중임을 명시해 실수로 머지되는 것을 방지하는 초안 PR<br>ㄷ. <code>Backward compatible</code> → 기존 사용자 코드를 전부 수정해야만 동작하는 호환성 파괴 패치</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ의 Backward compatible은 기존 코드를 깨지 않고 호환된다는 뜻(No breaking changes)입니다!",
    "explanationHtml": "<code>backward compatible</code>은 하위 호환성이 유지된다는 뜻이므로 ㄷ은 거짓입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "다음 PR의 <code>How to test</code> 섹션 작성 예 중 리뷰어가 가장 신뢰할 수 있는 모범 사례는?",
    "choices": [
      "Tested on my laptop and it looks good.",
      "Run pytest test_relay.py; 64KB latency drops from 3072ms to 4ms.",
      "Please test this yourself after merging to main under default rules.",
      "No tests needed because the diff is small."
    ],
    "answer": 1,
    "okMsg": "구체적인 테스트 명령어와 정량적인 전후 비교 수치(3072ms → 4ms)를 제시한 2번이 모범 사례입니다!",
    "explanationHtml": "‘내 컴퓨터에선 잘 됨(works on my machine)’ 대신 재현 가능한 테스트 명령과 구체적 검증 수치를 제시해야 합니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "다음 PR 설명서를 읽고 <strong>리뷰어가 즉시 확인·승인할 수 없는 이유(누락된 핵심 요소)</strong>는?<br><blockquote><code>Summary: Update relay config.<br>Changes: Edited relay.conf and utils.py.</code></blockquote>",
    "choices": [
      "변경 이유(Why)·이슈 링크·검증 방법이 모두 빠졌다",
      "Changes 항목에 과거형 동사 Edited를 썼으므로 GitHub 시스템이 PR 생성을 차단한다",
      "Summary가 50자를 초과하여 리뷰어 화면에서 파일 목록이 자동으로 숨겨진다",
      "파일 두 개를 동시에 수정할 때는 반드시 Cherry-pick으로 두 개의 저장소에 나눠 올려야 한다"
    ],
    "answer": 0,
    "okMsg": "무엇을 왜 고쳤는지(Why), 어떤 이슈를 닫는지, 어떻게 테스트했는지(How to test)가 전혀 없어 리뷰어가 판단할 수 없습니다!",
    "explanationHtml": "단순히 ‘파일을 편집했다’는 내용만으로는 변경 목적(<code>Why</code>)과 검증 결과(<code>How to test</code>)를 알 수 없어 좋은 리뷰를 받기 어렵습니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "다음 PR 코멘트 상황에서 개발자가 <strong>가장 적절하게 대응하는 영문 답변</strong>은?<br><blockquote>리뷰어: <em>“While you're in this file, could you also rewrite the entire v1 logging subsystem?”</em></blockquote>",
    "choices": [
      "That is out of scope; I will open a follow-up issue.",
      "No, I refuse to touch anything else because you have merge conflicts in your head.",
      "Sure, I will revert this PR and delete the entire v1 logging subsystem right now.",
      "I already marked this as WIP, so please merge it immediately without any testing."
    ],
    "answer": 0,
    "okMsg": "PR 범위를 벗어나는 큰 요구에는 'out of scope for this PR' + '별도 후속 이슈(follow-up issue)로 추적하겠다'가 정석 대응입니다!",
    "explanationHtml": "PR 하나에 무관한 대규모 리팩토링이 섞이지 않도록 <code>out of scope</code>로 선을 긋고 <code>follow-up issue</code>를 제안하는 것이 모범적입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "PR이 머지될 때 이슈 #55를 자동으로 닫아 주는 키워드는?",
    "choices": [
      "Ignores #55",
      "Drops #55",
      "Fixes #55 (또는 Closes #55)",
      "Skips #55"
    ],
    "answer": 2,
    "okMsg": "Closes/Fixes/Resolves #N이 자동 종료 키워드입니다.",
    "explanationHtml": "Closes/Fixes/Resolves #N이 자동 종료 키워드입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "아직 작업 중이라 머지하지 말라는 PR 상태는?",
    "choices": [
      "LGTM",
      "Merged",
      "Draft PR / WIP",
      "Ready for review"
    ],
    "answer": 2,
    "okMsg": "Draft PR / WIP(Work In Progress)입니다.",
    "explanationHtml": "Draft PR / WIP(Work In Progress)입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "두 브랜치가 같은 줄을 다르게 고쳐 자동 병합이 막힌 상태는?",
    "choices": [
      "Cherry-pick",
      "Workaround",
      "Fast-forward on every request",
      "Merge conflict"
    ],
    "answer": 3,
    "okMsg": "Merge conflict = 병합 충돌입니다.",
    "explanationHtml": "Merge conflict = 병합 충돌입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "다른 브랜치의 특정 커밋 1개만 골라 가져오는 작업은?",
    "choices": [
      "Revert",
      "Draft",
      "Cherry-pick",
      "Squash"
    ],
    "answer": 2,
    "okMsg": "Cherry-pick = 특정 커밋 선별 적용입니다.",
    "explanationHtml": "Cherry-pick = 특정 커밋 선별 적용입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "이미 머지된 커밋을 안전하게 되돌리는 새 커밋을 만드는 작업은?",
    "choices": [
      "Revert",
      "Fork",
      "Cherry-pick",
      "Clone"
    ],
    "answer": 0,
    "okMsg": "Revert = 되돌리기 커밋 생성입니다.",
    "explanationHtml": "Revert = 되돌리기 커밋 생성입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "PR 설명서에서 ‘이번 PR에서 일부러 다루지 않는 범위’를 뜻하는 표현은?",
    "choices": [
      "Out of scope",
      "By default",
      "In a nutshell",
      "In transit"
    ],
    "answer": 0,
    "okMsg": "Out of scope = 이번 범위 밖입니다.",
    "explanationHtml": "Out of scope = 이번 범위 밖입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "PR 설명서의 <code>How to test</code> 섹션에 적어야 할 내용은?",
    "choices": [
      "리뷰어가 직접 실행해 볼 테스트 명령과 검증 결과",
      "회사 조직도",
      "개발자의 퇴근 시간",
      "이전 버전의 전체 코드"
    ],
    "answer": 0,
    "okMsg": "How to test = 검증 방법입니다.",
    "explanationHtml": "How to test = 검증 방법입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "PR 설명서의 <code>Changes</code> 섹션 작성에 가장 알맞은 문체는?",
    "choices": [
      "에러 코드만 나열",
      "불릿 리스트 + 명령형 동사원형",
      "감탄사 위주의 구어체",
      "번호 없는 100줄짜리 일기체"
    ],
    "answer": 1,
    "okMsg": "명령형 불릿 리스트가 가장 읽기 쉽습니다.",
    "explanationHtml": "명령형 불릿 리스트가 가장 읽기 쉽습니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "<code>Ready for review</code> 상태의 뜻은?",
    "choices": [
      "아직 작성 중인 초안",
      "작업이 완료되어 정식 리뷰를 요청하는 상태",
      "이미 거절되어 닫힌 PR",
      "병합 충돌이 발생한 상태"
    ],
    "answer": 1,
    "okMsg": "Ready for review = 리뷰 준비 완료입니다.",
    "explanationHtml": "Ready for review = 리뷰 준비 완료입니다."
  },
  {
    "source": "EP.19 하",
    "stemHtml": "<code>No breaking changes</code>의 뜻은?",
    "choices": [
      "테스트가 하나도 없다",
      "에러가 수정되지 않았다",
      "코드 변경이 전혀 없다",
      "하위 호환성을 깨뜨리는 변경이 없다"
    ],
    "answer": 3,
    "okMsg": "하위 호환이 유지된다는 뜻입니다.",
    "explanationHtml": "하위 호환이 유지된다는 뜻입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "<code>Squash and merge</code> 옵션의 효과는?",
    "choices": [
      "발생한 병합 충돌을 무시하고 강제로 덮어쓴다",
      "연결된 이슈를 닫지 않고 자동으로 열어 둔다",
      "PR의 여러 커밋을 1개로 합쳐 메인에 병합한다",
      "병합 전 PR에 포함된 모든 코드를 삭제한다"
    ],
    "answer": 2,
    "okMsg": "Squash = 여러 커밋을 하나로 압축입니다.",
    "explanationHtml": "Squash = 여러 커밋을 하나로 압축입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "PR 설명서에 <code>Before / After</code> 수치나 스크린샷을 넣는 이유는?",
    "choices": [
      "별도의 커밋 메시지와 설명서를 생략하기 위해",
      "리뷰어가 변경 효과와 개선을 직관적으로 확인한다",
      "PR에 첨부되는 파일 개수와 용량을 늘리기 위해",
      "단위 테스트와 통합 테스트 코드를 안 짜기 위해"
    ],
    "answer": 1,
    "okMsg": "Before/After 비교는 리뷰 속도와 설득력을 높입니다.",
    "explanationHtml": "Before/After 비교는 리뷰 속도와 설득력을 높입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "PR이 2,000줄짜리 거대한 변경일 때 권장되는 실무 전략은?",
    "choices": [
      "리뷰어 승인 절차를 생략하고 강제 푸시한다",
      "설명을 비워 둔 채 충돌 전에 빨리 머지한다",
      "논리적 단위로 작은 PR 여러 개로 쪼개 올린다",
      "CI 통과를 위해 실패한 테스트를 주석 처리한다"
    ],
    "answer": 2,
    "okMsg": "작고 집중된 PR이 리뷰 품질과 안정성이 높습니다.",
    "explanationHtml": "작고 집중된 PR이 리뷰 품질과 안정성이 높습니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "<code>This PR depends on #9040 being merged first.</code>의 뜻은?",
    "choices": [
      "이 PR이 #9040을 대체하므로 #9040을 먼저 닫아라",
      "#9040 브랜치에 심각한 병합 충돌이 발생해 있다",
      "이 PR은 #9040의 변경 내용과 전혀 무관하게 동작한다",
      "이 PR은 #9040이 먼저 병합되어야 진행할 수 있다"
    ],
    "answer": 3,
    "okMsg": "depends on = 선행 의존성 명시입니다.",
    "explanationHtml": "depends on = 선행 의존성 명시입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "<code>Follow-up PR</code>의 의미는?",
    "choices": [
      "이번 PR 범위 밖의 개선을 이어서 다룰 후속 PR",
      "이전에 병합된 PR의 변경을 전부 삭제하는 PR",
      "CI 봇이 의존성 버전을 올려 자동 생성한 커밋",
      "아직 리뷰 준비가 안 된 작업 중인 Draft PR"
    ],
    "answer": 0,
    "okMsg": "Follow-up PR = 후속 PR입니다.",
    "explanationHtml": "Follow-up PR = 후속 PR입니다."
  },
  {
    "source": "EP.19 중",
    "stemHtml": "<code>Rebase onto main</code>을 요청받았을 때 할 일은?",
    "choices": [
      "원격 main 브랜치를 이전 과거 시점으로 되돌린다",
      "충돌이 난 내 작업 브랜치를 저장소에서 삭제한다",
      "코드는 그대로 두고 PR 제목과 라벨만 수정한다",
      "최신 main 위로 내 커밋을 다시 올려 충돌을 푼다"
    ],
    "answer": 3,
    "okMsg": "Rebase = 최신 베이스 위로 커밋 재정렬입니다.",
    "explanationHtml": "Rebase = 최신 베이스 위로 커밋 재정렬입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "리뷰어가 무관한 레거시 코드 리팩토링을 요구할 때 가장 세련된 대응은?",
    "choices": [
      "No, I hate refactoring.",
      "Please merge anyway without fixing anything.",
      "I will rewrite the whole repo in this PR right now.",
      "That is out of scope for this PR; I'll open a follow-up issue to track it."
    ],
    "answer": 3,
    "okMsg": "out of scope + follow-up issue가 정석입니다.",
    "explanationHtml": "out of scope + follow-up issue가 정석입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "<code>Closes #101, #102</code>를 PR 본문에 넣었는데 PR이 아직 <code>Draft</code> 상태라면 이슈는?",
    "choices": [
      "연결된 이슈 #101과 #102가 영구 삭제된다",
      "Draft PR을 생성하는 즉시 이슈가 자동 닫힌다",
      "이슈 번호가 있으면 Draft PR이 강제 머지된다",
      "머지 전이므로 이슈 #101, #102는 아직 열려 있다"
    ],
    "answer": 3,
    "okMsg": "이슈 자동 종료는 기본 브랜치에 병합(Merge)될 때 실행됩니다.",
    "explanationHtml": "이슈 자동 종료는 기본 브랜치에 병합(Merge)될 때 실행됩니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "PR 체크리스트에 <code>[x] Unit tests added</code>, <code>[x] Docs updated</code>를 넣는 실무적 이점은?",
    "choices": [
      "검증·문서 항목을 스스로 점검하고 투명하게 알린다",
      "체크박스를 선택하면 테스트 코드가 자동 생성된다",
      "체크리스트를 채우면 CI 테스트 실행을 건너뛸 수 있다",
      "항목을 모두 체크하면 리뷰어 승인 없이 머지할 수 있다"
    ],
    "answer": 0,
    "okMsg": "누락 방지와 리뷰 신뢰 확보가 목적입니다.",
    "explanationHtml": "누락 방지와 리뷰 신뢰 확보가 목적입니다."
  },
  {
    "source": "EP.19 상",
    "stemHtml": "<code>Please cherry-pick commit 7b2c into release/v2.5</code> 요청의 정확한 의미는?",
    "choices": [
      "커밋 7b2c만 골라 release/v2.5 브랜치에 적용해 달라",
      "release/v2.5 릴리스 브랜치를 저장소에서 삭제해 달라",
      "커밋 7b2c의 변경 내용을 되돌려(revert) 적용해 달라",
      "전체 main 브랜치 내용을 release/v2.5에 덮어써 달라"
    ],
    "answer": 0,
    "okMsg": "핫픽스 커밋 1개만 릴리스 브랜치에 반영할 때 cherry-pick을 씁니다.",
    "explanationHtml": "핫픽스 커밋 1개만 릴리스 브랜치에 반영할 때 cherry-pick을 씁니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "글로벌 코드 리뷰 댓글 맨 앞에 붙는 <code>Nit:</code> 라벨의 의미로 가장 알맞은 것은?",
    "choices": [
      "치명적 보안 버그이므로 즉시 배포를 차단하라",
      "사소한 스타일·변수명 제안이며 머지를 막지 않는다",
      "단위 테스트가 실패했으므로 PR을 완전히 삭제하라",
      "네트워크 지연이 발생했으므로 서버를 재부팅하라"
    ],
    "answer": 1,
    "okMsg": "Nit(nitpick)은 사소한 개선 제안으로, 꼭 고치지 않아도 승인을 막지 않는다는 배려의 라벨입니다!",
    "explanationHtml": "<code>Nit:</code>은 오타·네이밍·포맷 등 사소한 의견을 표시해 리뷰 강도를 낮춰 줍니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "코드 리뷰에서 <code>You wrote this wrong. Change it.</code>보다 <code>Could we extract this into a helper?</code>가 훨씬 좋은 이유는?",
    "choices": [
      "사람(You) 대신 우리(We)와 코드에 초점을 맞추기 때문이다",
      "영어 문법상 코드 리뷰 댓글에서는 주어 You를 절대 쓸 수 없기 때문이다",
      "Could we 표현은 수정이 전혀 필요 없다는 칭찬 전용 문장이기 때문이다",
      "질문형으로 쓰면 CI 파이프라인이 자동으로 코드를 수정해 주기 때문이다"
    ],
    "answer": 0,
    "okMsg": "'You'로 사람을 겨냥하지 않고 'We'와 코드 자체에 집중하는 것이 건강한 코드 리뷰의 기본입니다!",
    "explanationHtml": "협업형 주어 <code>we</code>와 정중한 질문형(<code>Could we...?</code>)은 상대방의 반발을 줄이고 코드 품질 논의에 집중하게 합니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "코드 리뷰에서 <strong>머지(Merge) 전에 반드시 수정해야 하는 치명적 버그나 보안 결함</strong>을 표시하는 라벨은?",
    "choices": [
      "Nit:",
      "Optional:",
      "Blocking:",
      "Non-blocking:"
    ],
    "answer": 2,
    "okMsg": "Blocking:(또는 Must fix:)은 이 문제가 해결되기 전에는 PR을 병합할 수 없다는 명확한 신호입니다!",
    "explanationHtml": "<code>Blocking:</code>은 머지를 막는 필수 수정 사항, <code>Nit: / Optional: / Non-blocking:</code>은 선택 사항입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "다음 리뷰 댓글의 의도로 가장 적절한 것은?<br><blockquote><code>Is it possible that rawBytes could be null here?</code></blockquote>",
    "choices": [
      "null이 들어올 수 있는 엣지 케이스를 정중히 짚고 있다",
      "rawBytes 변수의 이름을 더 짧은 약어로 줄여 달라고 요청하고 있다",
      "이 함수가 아주 완벽하므로 즉시 메인 브랜치에 병합하자고 칭찬하고 있다",
      "null 체크 코드를 전부 삭제해 성능을 높이자고 강하게 제안하고 있다"
    ],
    "answer": 0,
    "okMsg": "Is it possible that ~?는 단정적 비난 대신 잠재적 버그·엣지 케이스를 부드럽게 짚는 실무 패턴입니다!",
    "explanationHtml": "<code>Is it possible that ~?</code>는 상대방이 놓쳤을 수 있는 예외 상황을 정중하게 질문형으로 환기합니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "다음 중 정중한 코드 리뷰 제안 표현과 거리가 <strong>먼</strong> 것은?",
    "choices": [
      "Could we simplify this loop?",
      "What do you think about using a map here? (not applicable here)",
      "Would it make sense to add a retry limit?",
      "Why on earth did you write such terrible code?"
    ],
    "answer": 3,
    "okMsg": "4번은 감정적인 인격 공격으로, 글로벌 협업에서 절대 피해야 할 최악의 리뷰 표현입니다!",
    "explanationHtml": "1~3번은 모범적인 질문형 제안이지만, 4번은 상대방을 비난하는 무례한 표현입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "다음 리뷰 상황과 가장 잘 어울리는 Conventional Comments 라벨을 순서대로 짝지은 것은?<br><blockquote>ㄱ. 동시성 레이스 컨디션으로 데이터 손상 위험 발견<br>ㄴ. 상수 이름을 대문자 스네이크 케이스로 맞추자는 사소한 의견<br>ㄷ. 특정 타임아웃 값 3000ms를 선택한 설계 배경이 궁금함</blockquote>",
    "choices": [
      "ㄱ-Nit, ㄴ-Blocking, ㄷ-Question",
      "ㄱ-Blocking, ㄴ-Nit, ㄷ-Question",
      "ㄱ-Question, ㄴ-Nit, ㄷ-Blocking",
      "ㄱ-Blocking, ㄴ-Question, ㄷ-Nit"
    ],
    "answer": 1,
    "okMsg": "데이터 손상 위험(Blocking) - 스타일 제안(Nit) - 배경 확인(Question)!",
    "explanationHtml": "치명적 결함은 <code>Blocking:</code>, 사소한 스타일은 <code>Nit:</code>, 의도 확인은 <code>Question:</code>이 정확합니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "다음 보기 중 <strong>프로페셔널한 코드 리뷰 원칙에 맞는 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>Non-blocking: We could also extract this in a follow-up PR.</code><br>ㄴ. <code>What do you think about caching the key to reduce latency?</code><br>ㄷ. <code>Fix this now. You always make this exact same mistake.</code></blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 모범 리뷰! ㄷ은 명령조와 과거 실수 비난(You always ~)이 결합된 최악의 리뷰입니다!",
    "explanationHtml": "ㄱ과 ㄴ은 강도를 명시하고 협업형 제안을 사용했지만, ㄷ은 인격 비난이므로 부적절합니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "직역 표현 <code>Use constant instead of magic number 50.</code>을 가장 자연스럽고 정중한 리뷰 문장으로 바꾼 것은?",
    "choices": [
      "What do you think about replacing 50 with a named constant?",
      "You used a magic number 50 again, so delete it immediately.",
      "Nit: I will revert your entire PR because of number 50.",
      "Blocking: Never write numbers anywhere in source code."
    ],
    "answer": 0,
    "okMsg": "What do you think about + -ing? 구조로 매직 넘버를 상수로 바꾸자고 부드럽게 제안한 1번이 정답입니다!",
    "explanationHtml": "<code>What do you think about + -ing?</code>는 기술적 근거와 함께 상대방의 의견을 존중하는 대표 리뷰 패턴입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "다음 리뷰 댓글을 작성한 리뷰어의 <strong>진짜 의도와 머지 승인 여부</strong>로 가장 정확한 것은?<br><blockquote><code>Nit (non-blocking): Could we sort these imports alphabetically? Everything else looks super clean!</code></blockquote>",
    "choices": [
      "import 정렬이 안 되어 있으므로 정렬 전까지 PR 병합을 강력히 차단하겠다",
      "사소한 정렬 제안일 뿐 머지를 막지 않으며, 전반적 코드 품질은 매우 훌륭하다",
      "코드 전체가 지저분하므로 import 외의 모든 함수를 처음부터 다시 작성해야 한다",
      "질문 사항에 답변이 달릴 때까지 CI 테스트 실행을 수동으로 중단하겠다"
    ],
    "answer": 1,
    "okMsg": "Nit (non-blocking)은 사소한 제안이며 머지를 안 막겠다는 뜻이고, 나머지는 매우 깔끔하다는 칭찬입니다!",
    "explanationHtml": "<code>Nit (non-blocking)</code>과 <code>Everything else looks super clean!</code>을 통해 사소한 스타일 제안일 뿐 승인 의사가 있음을 알 수 있습니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "보안 취약점이 있는 코드를 발견했을 때, <strong>단호함과 정중함을 동시에 챙긴 최상의 리뷰 문장</strong>은?",
    "choices": [
      "Nit: Maybe we can stop leaking raw user passwords if you happen to have spare time.",
      "Blocking: Could we avoid logging raw passwords to prevent leaks?",
      "Question: Why are you deliberately leaking user passwords to external attackers right now?",
      "Optional: Logging raw passwords is totally fine, just a minor personal style preference."
    ],
    "answer": 1,
    "okMsg": "비밀번호 유출 같은 치명적 보안 결함에는 단호히 Blocking:을 붙이되, 표현은 Could we avoid ~로 정중하고 명확하게 이유를 밝힙니다!",
    "explanationHtml": "보안 결함에 <code>Nit/Optional</code>을 붙이면 위험하고, 3번은 인격 공격입니다. 2번이 단호한 라벨(<code>Blocking</code>)과 정중한 해결 제안을 모두 갖춘 모범 답안입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "사소한 오타·스타일 제안에 붙이는 라벨은?",
    "choices": [
      "Critical:",
      "Must fix:",
      "Nit:",
      "Blocking:"
    ],
    "answer": 2,
    "okMsg": "Nit(nitpick) = 사소한 제안입니다.",
    "explanationHtml": "Nit(nitpick) = 사소한 제안입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "머지 전에 꼭 고쳐야 하는 치명적 결함 라벨은?",
    "choices": [
      "FYI:",
      "Nit:",
      "Optional:",
      "Blocking:"
    ],
    "answer": 3,
    "okMsg": "Blocking: = 머지 차단 필수 수정입니다.",
    "explanationHtml": "Blocking: = 머지 차단 필수 수정입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "비난이 아닌 단순 의문·배경 확인 라벨은?",
    "choices": [
      "Blocking:",
      "Reject:",
      "Question:",
      "Error:"
    ],
    "answer": 2,
    "okMsg": "Question: = 의도·맥락 질문입니다.",
    "explanationHtml": "Question: = 의도·맥락 질문입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "지금 안 고치고 넘어가도 승인 가능하다는 라벨은?",
    "choices": [
      "Non-blocking:",
      "Blocking: in production",
      "Critical:",
      "Must fix:"
    ],
    "answer": 0,
    "okMsg": "Non-blocking = 비차단 제안입니다.",
    "explanationHtml": "Non-blocking = 비차단 제안입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "<code>Could we rename x to count?</code>에서 <code>we</code>를 쓰는 이유는?",
    "choices": [
      "사람이 아닌 '우리 코드'를 함께 고치는 협업 톤이다",
      "영어 문법상 코드 리뷰에서 you는 틀린 표현이다",
      "문장을 간결한 수동태 구조로 바꾸기 위해서이다",
      "혼자 개발하는 1인 프로젝트 팀이기 때문이다"
    ],
    "answer": 0,
    "okMsg": "we는 방어 심리를 줄이는 협업 주어입니다.",
    "explanationHtml": "we는 방어 심리를 줄이는 협업 주어입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "<code>What do you think about using a Set here?</code>의 뜻은?",
    "choices": [
      "여기에 Set을 쓰는 건 어떻게 생각하세요?",
      "당장 Set으로 바꾸지 않으면 PR을 거절하겠다",
      "이 구간에서는 절대로 Set을 쓰면 안 된다",
      "Set 자료구조가 무엇인지 댓글로 설명하라"
    ],
    "answer": 0,
    "okMsg": "상대 의견을 존중하는 부드러운 제안입니다.",
    "explanationHtml": "상대 의견을 존중하는 부드러운 제안입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "<code>Would it make sense to cache this?</code>의 뜻은?",
    "choices": [
      "캐시를 당장 삭제하라",
      "캐시는 말이 안 된다",
      "캐시가 이미 고장 났다",
      "이것을 캐시하는 게 타당할까요?"
    ],
    "answer": 3,
    "okMsg": "논리적 타당성을 정중히 묻는 패턴입니다.",
    "explanationHtml": "논리적 타당성을 정중히 묻는 패턴입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "<code>Is it possible that user could be null?</code>의 뜻은?",
    "choices": [
      "불필요한 null 체크 코드를 전부 삭제하라",
      "이 시점에서 user는 절대 null이 아니다",
      "여기서 user가 null이 될 가능성은 없을까요?",
      "초기화 단계에서 user를 null로 바꿔라"
    ],
    "answer": 2,
    "okMsg": "엣지 케이스를 질문형으로 부드럽게 짚습니다.",
    "explanationHtml": "엣지 케이스를 질문형으로 부드럽게 짚습니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "<code>Suggestion:</code> 라벨의 역할은?",
    "choices": [
      "더 나은 구조나 구현 방식을 제안할 때 붙인다",
      "긴급한 보안 사고나 취약점을 신고할 때 붙인다",
      "CI 파이프라인 테스트 실패를 알릴 때 붙인다",
      "리뷰 없이 PR을 즉시 닫아야 할 때 붙인다"
    ],
    "answer": 0,
    "okMsg": "Suggestion = 개선 제안입니다.",
    "explanationHtml": "Suggestion = 개선 제안입니다."
  },
  {
    "source": "EP.20 하",
    "stemHtml": "코드 리뷰에서 피해야 할 최악의 문장은?",
    "choices": [
      "Nit: typo in the comment.",
      "You always write sloppy code like this.",
      "Question: why 3000ms here?",
      "Could we simplify this condition? in production"
    ],
    "answer": 1,
    "okMsg": "사람을 비난하는 표현은 절대 금물입니다.",
    "explanationHtml": "사람을 비난하는 표현은 절대 금물입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "<code>Change this loop immediately.</code>를 협업형 질문으로 바꾼 것은?",
    "choices": [
      "Never write loops again.",
      "You must change this loop now.",
      "Why did you write such a slow loop? by default",
      "Could we refactor this loop for readability?"
    ],
    "answer": 3,
    "okMsg": "Could we ~?로 정중하고 구체적으로 제안합니다.",
    "explanationHtml": "Could we ~?로 정중하고 구체적으로 제안합니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "<code>Nit (non-blocking): ...</code> 댓글을 받은 작성자의 올바른 이해는?",
    "choices": [
      "사소한 제안이라 안 고쳐도 PR 승인은 막히지 않는다",
      "반드시 수정해서 푸시해야만 PR이 최종 승인된다",
      "치명적인 보안 취약점이 발견되어 배포가 중단되었다",
      "설계 방향이 잘못되어 PR 전체가 거절되었다"
    ],
    "answer": 0,
    "okMsg": "Nit (non-blocking)은 비차단 의견입니다.",
    "explanationHtml": "Nit (non-blocking)은 비차단 의견입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "보안 키 평문 노출을 발견했을 때 가장 적절한 라벨과 문장은?",
    "choices": [
      "Optional: Raw keys in logs are fine.",
      "Blocking: Could we mask raw keys here to avoid credential leaks?",
      "Nit: Maybe hide passwords if you feel like it.",
      "Why are you leaking secrets on purpose?"
    ],
    "answer": 1,
    "okMsg": "단호한 Blocking 라벨 + 정중한 이유 제시가 정석입니다.",
    "explanationHtml": "단호한 Blocking 라벨 + 정중한 이유 제시가 정석입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "리뷰에서 ‘왜 그렇게 고쳐야 하는지’ 이유를 함께 적는 이유는?",
    "choices": [
      "작성자가 납득하고 더 나은 대안을 찾을 수 있다",
      "리뷰 댓글 길이를 늘려 평가 점수를 받기 위해서다",
      "댓글이 길어야 CI 자동 검사를 통과하기 때문이다",
      "상대방의 코딩 실력과 설계 역량을 깎아내리기 위해"
    ],
    "answer": 0,
    "okMsg": "근거(why)를 밝히면 생산적인 논의가 됩니다.",
    "explanationHtml": "근거(why)를 밝히면 생산적인 논의가 됩니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "<code>Consider extracting this logic into a helper.</code>에서 <code>Consider + -ing</code>의 톤은?",
    "choices": [
      "단순 감사 인사",
      "강요하지 않고 검토해 보길 권하는 부드러운 제안",
      "절대 금지 명령",
      "즉각적인 배포 취소"
    ],
    "answer": 1,
    "okMsg": "Consider + -ing는 매우 세련된 제안 표현입니다.",
    "explanationHtml": "Consider + -ing는 매우 세련된 제안 표현입니다."
  },
  {
    "source": "EP.20 중",
    "stemHtml": "<code>Could you clarify why the lock is skipped here?</code>의 의도는?",
    "choices": [
      "별도 수정 없이 PR을 즉시 승인한다는 의미다",
      "락을 생략한 작성자의 실수를 비난하는 공격이다",
      "락을 생략한 설계 의도를 설명해 달라는 질문이다",
      "성능을 위해 락 코드를 영구 삭제하라는 명령이다"
    ],
    "answer": 2,
    "okMsg": "clarify = 명확히 설명하다입니다.",
    "explanationHtml": "clarify = 명확히 설명하다입니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "다음 중 <strong>코드 자체에만 집중하고 사람을 공격하지 않은</strong> 리뷰는?",
    "choices": [
      "Why do you always mix DB code with parsers?",
      "You clearly didn't read the clean code book before writing this.",
      "This function handles both parsing and DB writes; could we split it for easier testing?",
      "Fix your messy function right now."
    ],
    "answer": 2,
    "okMsg": "코드의 구조적 문제와 이유(easier testing)만 짚었습니다.",
    "explanationHtml": "코드의 구조적 문제와 이유(easier testing)만 짚었습니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "<code>Blocking: Potential race condition if two requests update balance simultaneously.</code>에 대응하는 최선의 조치은?",
    "choices": [
      "트랜잭션이나 락으로 동시성 문제를 풀고 테스트한다",
      "리뷰가 번거로우므로 해당 블록 댓글을 삭제한다",
      "실운영엔 동시 요청이 없다고 가정하고 무시한다",
      "Nit라고 짧게 답글을 달고 수정 없이 머지한다"
    ],
    "answer": 0,
    "okMsg": "Blocking 보안/동시성 결함은 반드시 수정 후 재리뷰를 받습니다.",
    "explanationHtml": "Blocking 보안/동시성 결함은 반드시 수정 후 재리뷰를 받습니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "<code>Not sure if this is intentional, but...</code>으로 시작하는 리뷰 화법의 장점은?",
    "choices": [
      "리뷰어가 코드를 제대로 안 읽었음을 솔직히 고백한다",
      "이유 설명 없이 PR 병합을 강제로 차단하는 효과가 있다",
      "상대방이 명백히 실수했다고 단정 짓고 수정을 지시한다",
      "놓친 맥락을 열어 두어 상대방의 방어 심리를 낮춘다"
    ],
    "answer": 3,
    "okMsg": "겸손하고 열린 질문으로 건설적 대화를 엽니다.",
    "explanationHtml": "겸손하고 열린 질문으로 건설적 대화를 엽니다."
  },
  {
    "source": "EP.20 상",
    "stemHtml": "리뷰 댓글이 15개 이상 길어지며 텍스트로 오해가 쌓일 때 가장 좋은 대처는?",
    "choices": [
      "논점을 이기기 위해 더 긴 장문 반박을 계속 단다",
      "리뷰어 승인 규칙을 우회해 메인에 강제 푸시한다",
      "짧은 음성/화상 싱크로 합의하고 결론을 댓글에 남긴다",
      "오해를 풀지 않은 채 PR을 말없이 닫고 잠적한다"
    ],
    "answer": 2,
    "okMsg": "텍스트 논쟁이 길어지면 짧은 대화로 풀고 결론만 문서화합니다.",
    "explanationHtml": "텍스트 논쟁이 길어지면 짧은 대화로 풀고 결론만 문서화합니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "코드 리뷰에서 리뷰어가 PR을 승인할 때 남기는 가장 흔한 약어 <code>LGTM</code>의 원어 표현은?",
    "choices": [
      "Let Git Test Merge",
      "Looks Good To Me",
      "Logs Go To Memory",
      "Limit Global Thread Max"
    ],
    "answer": 1,
    "okMsg": "LGTM = Looks Good To Me('제 눈엔 좋아 보입니다, 승인합니다!')입니다!",
    "explanationHtml": "<code>LGTM</code>은 코드 리뷰 승인 시 전 세계 개발자가 가장 널리 쓰는 관용 약어입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "리뷰어가 내가 놓친 버그나 엣지 케이스를 정확히 짚어 주었을 때, 기분 좋게 인정하며 쓰는 표현은?",
    "choices": [
      "Out of scope!",
      "Good catch!",
      "Cannot reproduce!",
      "Breaking change!"
    ],
    "answer": 1,
    "okMsg": "Good catch!(또는 Great catch!)는 상대방이 빈틈을 잘 잡아 줬을 때 쓰는 최고의 칭찬·인정 표현입니다!",
    "explanationHtml": "<code>Good catch!</code>는 ‘잘 잡으셨네요!’라는 뜻으로 리뷰어의 예리한 지적을 기분 좋게 인정합니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "다음 리뷰 답글에서 동사 <code>mitigate</code>의 의미로 가장 알맞은 것은?<br><blockquote><code>To mitigate that risk, we added a 60-second TTL.</code></blockquote>",
    "choices": [
      "그 위험을 두 배로 증폭시키기 위해",
      "그 위험을 완화하기(줄이기) 위해",
      "그 위험을 문서에서 삭제하기 위해",
      "그 위험을 다른 팀에 떠넘기기 위해"
    ],
    "answer": 1,
    "okMsg": "mitigate는 보안·장애·트레이드오프 논의에서 '위험이나 부작용을 완화하다'를 뜻하는 핵심 동사입니다!",
    "explanationHtml": "<code>mitigate</code>는 위험·피해·부작용의 강도를 줄이고 완화할 때 자주 쓰입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "상대방의 리뷰 의견이 타당해 그대로 수정 반영했을 때 쓰는 자연스러운 표현은?",
    "choices": [
      "Makes sense, updated in the latest commit.",
      "You are wrong, so I ignored your comment under default rules.",
      "This is deprecated and cannot be fixed.",
      "Please revert your review comment now."
    ],
    "answer": 0,
    "okMsg": "Makes sense(일리가 있네요/타당합니다) + updated in ~는 수정 반영 보고의 정석 표현입니다!",
    "explanationHtml": "<code>Makes sense</code>로 동의를 표하고 <code>updated</code> 또는 <code>fixed</code>로 반영 사실을 알리는 것이 모범적입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "다음 중 정중한 코드 리뷰 반론을 시작할 때 쓰는 ‘1단계 우려 인정’ 표현으로 가장 적절한 것은?",
    "choices": [
      "That's a fair concern.",
      "Your idea makes zero sense.",
      "Stop blocking my pull request.",
      "Never comment on this file again."
    ],
    "answer": 0,
    "okMsg": "That's a fair concern.(타당한 우려입니다) 또는 I see your point.로 먼저 인정하고 본론을 꺼내는 것이 프로의 화법입니다!",
    "explanationHtml": "상대방의 관점을 먼저 인정(<code>That's a fair concern</code>)한 뒤 <code>However, ...</code>로 근거를 제시해야 건설적인 합의가 됩니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "다음 리뷰 답글 상황에 알맞은 영어 표현을 순서대로 짝지은 것은?<br><blockquote>ㄱ. PR 검토 완료 및 승인<br>ㄴ. 놓친 엣지 케이스 지적에 감사<br>ㄷ. 설계 선택의 객관적 이유 설명</blockquote>",
    "choices": [
      "ㄱ-Good catch!, ㄴ-LGTM!, ㄷ-The reason I chose X is...",
      "ㄱ-LGTM!, ㄴ-Good catch!, ㄷ-The reason I chose X is...",
      "ㄱ-LGTM!, ㄴ-The reason I chose X is..., ㄷ-Good catch!",
      "ㄱ-Makes sense!, ㄴ-LGTM!, ㄷ-Out of scope!"
    ],
    "answer": 1,
    "okMsg": "승인(LGTM!) - 지적 감사(Good catch!) - 선택 근거(The reason I chose X is...)!",
    "explanationHtml": "각 상황에 맞는 정확한 실무 리뷰 표현의 조합은 2번입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "다음 보기 중 코드 리뷰 답글의 의미 해석이 <strong>모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>Thanks for pointing that out.</code> → 그 점을 짚어 주셔서 감사합니다.<br>ㄴ. <code>I'd prefer to keep X because...</code> → ... 때문에 X를 유지하는 편이 좋겠습니다.<br>ㄷ. <code>out-of-band metrics</code> → 메인 요청 경로를 멈추고 동기적으로 처리하는 지표</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ의 out-of-band는 메인 경로를 방해하지 않고 별도·비동기 경로로 처리하는 방식입니다!",
    "explanationHtml": "메인 경로에 직접 끼어드는 것은 <code>in-line</code>, 메인 경로 밖에서 별도로 처리하는 것이 <code>out-of-band</code>입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "다음 두 반론 댓글 중 <strong>글로벌 협업에서 훨씬 건설적이고 설득력 있는</strong> 것은?<br><blockquote>(A) <code>No, removing the cache is a bad idea. Keep it.</code><br>(B) <code>I see your point; however, the reason I kept the cache is to keep latency under 10ms.</code></blockquote>",
    "choices": [
      "(A)가 더 짧고 단호하므로 글로벌 협업에서는 항상 (A)를 써야 한다",
      "(B)가 상대를 존중하며 수치 근거를 제시해 더 설득력 있다",
      "(A)와 (B) 모두 상대방의 수정 제안을 100% 수용하겠다는 뜻이다",
      "(B)는 캐시를 즉시 삭제하고 지연 시간을 포기하겠다고 동의하는 표현이다"
    ],
    "answer": 1,
    "okMsg": "단순 거절(A)보다 상대 관점 인정 + 객관적 수치 근거(under 10ms)를 제시한 (B)가 훨씬 프로페셔널합니다!",
    "explanationHtml": "감정적 거절 대신 <code>I see your point; however, the reason ... is ...</code> 구조로 객관적 근거를 제시하는 것이 정석입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "다음 리뷰 답글의 3단 논리 흐름을 올바르게 분석한 것은?<br><blockquote><code>That's a fair concern. However, the reason I chose read-only pass-through is to comply with RFC 2119. To mitigate visibility gaps, we can add opt-in metrics separately.</code></blockquote>",
    "choices": [
      "우려 인정 → RFC 근거 제시 → 옵트인 완화 대안 제시",
      "상대 의견 전면 부정 → 캐시 삭제 선언 → PR 병합 동결 요청",
      "치명적 버그 인정 → 커밋 되돌리기 약속 → 임시 우회책 삭제",
      "사소한 스타일 제안(Nit) → 변수명 변경 → 즉시 승인(LGTM)"
    ],
    "answer": 0,
    "okMsg": "1단계 우려 인정(fair concern) → 2단계 객관적 근거(comply with RFC) → 3단계 완화 대안(mitigate ~ separately)!",
    "explanationHtml": "전형적인 3단 쿠션 반론 공식(인정 → 근거 → 완화책)이 완벽하게 적용된 모범 답글입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "다음 상황에서 <code>opt-in</code> 방식으로 기능을 설계한다는 것의 정확한 의미는?<br><blockquote><code>Telemetry collection must be strictly opt-in rather than enabled by default.</code></blockquote>",
    "choices": [
      "기본으로 켜 두되 사용자가 원하면 수동으로 끌 수 있게 설정한다",
      "기본은 꺼져 있으며 사용자가 명시적으로 동의·선택한 경우에만 켠다",
      "사용자의 동의와 무관하게 모든 지사 서버에 강제로 활성화한다",
      "테스트 환경에서는 켜고 운영 환경에서는 영구적으로 삭제한다"
    ],
    "answer": 1,
    "okMsg": "opt-in은 기본 OFF 상태에서 사용자가 직접 동의해 켜는 방식, opt-out은 기본 ON에서 직접 끄는 방식입니다!",
    "explanationHtml": "<code>opt-in</code>(자발적 참여·동의 시 활성화) vs <code>opt-out</code>(기본 활성화, 거부 시 비활성화)은 보안·프라이버시 문서의 필수 어휘입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "<code>LGTM</code>의 원어 표현은?",
    "choices": [
      "Let Git Try Merge",
      "Log Great Test Metrics",
      "Load Global Token Map",
      "Looks Good To Me"
    ],
    "answer": 3,
    "okMsg": "Looks Good To Me = 승인합니다입니다.",
    "explanationHtml": "Looks Good To Me = 승인합니다입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "리뷰어가 놓친 버그를 잘 잡아 줬을 때 쓰는 칭찬은?",
    "choices": [
      "Good catch!",
      "Cannot reproduce!",
      "Won't fix!",
      "Out of scope!"
    ],
    "answer": 0,
    "okMsg": "Good catch! = 잘 잡으셨네요입니다.",
    "explanationHtml": "Good catch! = 잘 잡으셨네요입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "상대방 의견이 일리 있다고 동의할 때 쓰는 표현은?",
    "choices": [
      "Out of bounds!",
      "Makes sense!",
      "No way!",
      "Deprecated!"
    ],
    "answer": 1,
    "okMsg": "Makes sense = 타당합니다/일리 있네요입니다.",
    "explanationHtml": "Makes sense = 타당합니다/일리 있네요입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "<code>Thanks for pointing that out.</code>의 뜻은?",
    "choices": [
      "그 점을 짚어 주셔서 감사합니다",
      "지적하신 해당 부분은 삭제했습니다",
      "말씀하신 부분은 이번 작업 범위 밖입니다",
      "앞으로 그런 사소한 점은 지적하지 마세요"
    ],
    "answer": 0,
    "okMsg": "point out = 짚어 주다입니다.",
    "explanationHtml": "point out = 짚어 주다입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "<code>mitigate</code>의 뜻은?",
    "choices": [
      "위험을 증폭시키다",
      "테스트를 건너뛰다",
      "위험·우려를 완화하다",
      "코드를 삭제하다"
    ],
    "answer": 2,
    "okMsg": "mitigate = 완화하다입니다.",
    "explanationHtml": "mitigate = 완화하다입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "<code>That's a fair concern.</code>의 뜻은?",
    "choices": [
      "타당한 우려입니다",
      "그건 제 책임이 아닙니다",
      "말도 안 되는 걱정입니다",
      "우려가 전혀 없습니다"
    ],
    "answer": 0,
    "okMsg": "반론 1단계 우려 인정 표현입니다.",
    "explanationHtml": "반론 1단계 우려 인정 표현입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "<code>Done! Updated in commit a1b2.</code>의 뜻은?",
    "choices": [
      "커밋 a1b2를 취소했습니다",
      "아직 시작도 못 했습니다",
      "완료했습니다! 커밋 a1b2에 반영했습니다",
      "수정을 거절합니다"
    ],
    "answer": 2,
    "okMsg": "수정 반영 완료 보고입니다.",
    "explanationHtml": "수정 반영 완료 보고입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "<code>opt-in</code>의 뜻은?",
    "choices": [
      "기본 OFF, 사용자가 명시적으로 동의해 켜는 방식",
      "사용 중인 설정과 데이터를 완전히 삭제하는 방식",
      "사용자 의사와 무관하게 항상 강제 활성화하는 방식",
      "기본 ON, 원치 않는 사용자가 직접 꺼야 하는 방식"
    ],
    "answer": 0,
    "okMsg": "opt-in ↔ opt-out입니다.",
    "explanationHtml": "opt-in ↔ opt-out입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "<code>out-of-band</code> 처리의 뜻은?",
    "choices": [
      "메인 요청 경로를 막지 않고 별도·비동기 경로로 처리",
      "네트워크 차단",
      "메인 경로 한가운데서 동기 처리",
      "대역폭 초과 오류"
    ],
    "answer": 0,
    "okMsg": "out-of-band ↔ in-line입니다.",
    "explanationHtml": "out-of-band ↔ in-line입니다."
  },
  {
    "source": "EP.21 하",
    "stemHtml": "<code>Clean solution!</code>의 뜻은?",
    "choices": [
      "충돌이 발생했습니다!",
      "캐시를 비우세요!",
      "깔끔한 해결책이네요!",
      "코드를 전부 지우세요!"
    ],
    "answer": 2,
    "okMsg": "동료 코드를 칭찬하는 표현입니다.",
    "explanationHtml": "동료 코드를 칭찬하는 표현입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "정중한 반론 3단 쿠션 공식의 올바른 순서는?",
    "choices": [
      "감정적 거절 → PR 강제 닫기 → 리뷰어 댓글 무시",
      "상대 비난 → 기술 근거 생략 → 메인 브랜치 강제 머지",
      "우려 인정 → 객관적 근거 제시 → 완화 대안 제시",
      "무조건 수용 → 기존 코드 삭제 → 형식적 사과 반복"
    ],
    "answer": 2,
    "okMsg": "인정 → 근거 → 완화책 3단계입니다.",
    "explanationHtml": "인정 → 근거 → 완화책 3단계입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "<code>I'd prefer to keep X because it avoids extra DB queries.</code>의 톤은?",
    "choices": [
      "근거 없이 무조건 내 말대로 하라는 일방적 협박",
      "정확도를 위해 DB 쿼리 횟수를 늘리자는 제안",
      "객관적 이유를 들어 X를 유지하자는 정중한 의견",
      "리뷰 의견을 받아들여 X를 삭제하겠다는 동의"
    ],
    "answer": 2,
    "okMsg": "I'd prefer to keep X because ~는 깔끔한 선호·근거 표현입니다.",
    "explanationHtml": "I'd prefer to keep X because ~는 깔끔한 선호·근거 표현입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "<code>LGTM with one minor nit!</code>을 받았을 때 의미하는 바는?",
    "choices": [
      "사소한 스타일 제안 때문에 PR 병합을 거절한다",
      "전반적으로 승인하며 사소한 제안 1개만 참고해 달라",
      "바빠서 아직 코드 검토를 시작하지 않았다는 알림",
      "구조가 잘못되었으니 전체 코드를 처음부터 다시 짜라"
    ],
    "answer": 1,
    "okMsg": "승인 + 선택적 Nit 1개입니다.",
    "explanationHtml": "승인 + 선택적 Nit 1개입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "<code>in-line scanning</code>과 <code>out-of-band telemetry</code>의 차이는?",
    "choices": [
      "후자는 수집된 계측 데이터를 즉시 영구 삭제한다",
      "둘 다 메인 스레드를 막는 똑같은 동기 처리 방식이다",
      "전자는 메인 경로에 끼어들고, 후자는 별도 경로로 분리된다",
      "전자가 더 빠르고 후자가 요청 처리 지연을 유발한다"
    ],
    "answer": 2,
    "okMsg": "in-line vs out-of-band의 핵심 차이입니다.",
    "explanationHtml": "in-line vs out-of-band의 핵심 차이입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "<code>Good catch! Fixed in the latest commit.</code>가 효과적인 이유는?",
    "choices": [
      "리뷰어의 기여를 인정하고 수정 완료를 명확히 알린다",
      "문제가 커져서 이전 커밋을 전부 되돌렸기 때문이다",
      "리뷰어의 수정 의견을 정중히 거절하는 표현이기 때문이다",
      "시간이 부족해 단위 테스트 작성을 생략했기 때문이다"
    ],
    "answer": 0,
    "okMsg": "감사 + 수정 완료 확인의 정석입니다.",
    "explanationHtml": "감사 + 수정 완료 확인의 정석입니다."
  },
  {
    "source": "EP.21 중",
    "stemHtml": "<code>opt-out</code> 방식의 정확한 의미는?",
    "choices": [
      "오류가 발생하면 프로세스가 자동 종료되는 방식",
      "사용자가 절대로 기능을 끌 수 없는 강제 적용 방식",
      "기본으로 꺼져 있으며 동의해야 켜지는 선택 방식",
      "기본으로 켜져 있으며 원치 않으면 직접 끄는 방식"
    ],
    "answer": 3,
    "okMsg": "opt-out은 기본 ON입니다.",
    "explanationHtml": "opt-out은 기본 ON입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "다음 중 <strong>3단 쿠션 반론 공식</strong>이 가장 완벽하게 쓰인 답글은?",
    "choices": [
      "I will delete the cache even though it breaks SLA.",
      "This is a Nit, so please stop commenting.",
      "I see your point; however, keeping the local cache cuts latency by 80%. To mitigate stale reads, we set a 30s TTL.",
      "No, you are wrong about the cache."
    ],
    "answer": 2,
    "okMsg": "인정(I see your point) + 수치 근거(80%) + 완화책(30s TTL)입니다.",
    "explanationHtml": "인정(I see your point) + 수치 근거(80%) + 완화책(30s TTL)입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "리뷰어가 틀린 지적을 했을 때 가장 프로페셔널한 대응은?",
    "choices": [
      "틀린 지적이라도 갈등을 피하려 시키는 대로 고친다",
      "아무 답글도 남기지 않고 PR에서 리뷰어를 제거한다",
      "동작 근거와 공식 문서 링크를 공유하며 오해를 푼다",
      "공개 리뷰 댓글에서 리뷰어의 실력을 직설적으로 조롱한다"
    ],
    "answer": 2,
    "okMsg": "근거와 문서로 차분히 합의하는 것이 프로의 태도입니다.",
    "explanationHtml": "근거와 문서로 차분히 합의하는 것이 프로의 태도입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "<code>Agreed! Let's go with your approach — it's much cleaner.</code>가 팀 문화에 주는 효과는?",
    "choices": [
      "더 나은 의견에 열려 있어 심리적 안전감과 품질을 높인다",
      "의견 충돌이 생겨 PR 병합이 영구적으로 동결된다",
      "서로 양보하느라 필수 코드 리뷰 절차를 건너뛰게 만든다",
      "다른 제안을 수용하면 자신의 전문성을 스스로 깎아내린다"
    ],
    "answer": 0,
    "okMsg": "건강한 엔지니어링 문화의 핵심 표현입니다.",
    "explanationHtml": "건강한 엔지니어링 문화의 핵심 표현입니다."
  },
  {
    "source": "EP.21 상",
    "stemHtml": "<code>To mitigate visibility gaps, we can emit opt-in anonymized metrics.</code>에서 두 가지 보안·프라이버시 장치는?",
    "choices": [
      "명시적 동의(opt-in)와 개인정보 익명화(anonymized)",
      "로컬 디스크 파일 영구 삭제와 메모리 캐시 비활성화",
      "메인 스레드 동기 블로킹과 원본 인증 키 평문 복사",
      "동의 없는 강제 지표 수집과 원시 로그 평문 저장"
    ],
    "answer": 0,
    "okMsg": "opt-in + anonymized 두 장치를 결합했습니다.",
    "explanationHtml": "opt-in + anonymized 두 장치를 결합했습니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "영문 <code>README.md</code>에서 설치 전에 미리 갖춰야 할 OS·런타임 버전·권한 등을 적는 섹션 이름은?",
    "choices": [
      "Troubleshooting",
      "Prerequisites",
      "Changelog",
      "Workaround"
    ],
    "answer": 1,
    "okMsg": "Prerequisites(Pre=미리 + requisite=필수 조건)는 사전 요구사항 섹션입니다!",
    "explanationHtml": "<code>Prerequisites</code>는 설치 및 실행 전에 반드시 준비되어야 할 환경과 도구를 안내합니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "README의 <code>Troubleshooting</code> 섹션을 가장 체계적으로 구성하는 3박자 흐름은?",
    "choices": [
      "Symptom(증상) → Cause(원인) → Solution(해결책)",
      "License(라이선스) → Author(저자) → Date(작성일)",
      "Clone(복제) → Build(빌드) → Deploy(운영 배포)",
      "Goal(목표) → Budget(예산) → Marketing(홍보 전략)"
    ],
    "answer": 0,
    "okMsg": "증상(Symptom/Issue) → 원인(Cause) → 해결책(Solution) 3박자로 정리해야 사용자가 10초 만에 해결합니다!",
    "explanationHtml": "좋은 트러블슈팅 가이드는 발생한 증상, 발생 원인, 구체적 해결 단계를 짝지어 제공합니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "README에서 <code>Python 3.11 or higher</code>가 의미하는 버전 조건은?",
    "choices": [
      "파이썬 3.11 미만 버전만 지원",
      "파이썬 3.11 이상 버전 지원",
      "파이썬 3.11 버전만 단독 지원",
      "파이썬 3.11 버전은 폐기 예정"
    ],
    "answer": 1,
    "okMsg": "3.11 or higher(= 3.11+)는 3.11을 포함한 그 이상의 버전을 뜻합니다!",
    "explanationHtml": "<code>X or higher</code> 또는 <code>X+</code>는 X 이상의 버전을 의미합니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "설정 설명문 <code>Triggers a warning if forwarding exceeds the threshold.</code>에서 <code>threshold</code>의 뜻은?",
    "choices": [
      "암호화 키",
      "임계값(기준선)",
      "소스 저장소",
      "임시 우회책"
    ],
    "answer": 1,
    "okMsg": "threshold는 경보나 특정 동작이 발동되는 경계 기준선인 '임계값'을 뜻합니다!",
    "explanationHtml": "<code>threshold</code>는 성능·모니터링·머신러닝 문서에서 ‘임계값/기준치’로 매우 자주 등장합니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "README에서 <code>in transit</code>이 가리키는 데이터의 상태는?",
    "choices": [
      "디스크에 영구 저장되어 정지해 있는 보안 보관 상태",
      "네트워크를 통해 목적지로 전송 중인 상태",
      "가비지 컬렉터에 의해 메모리에서 완전히 삭제된 상태",
      "컴파일러가 문법 오류로 빌드를 즉시 중단한 상태"
    ],
    "answer": 1,
    "okMsg": "in transit은 네트워크 전송 중인 상태(↔ at rest: 저장소에 정지해 있는 상태)입니다!",
    "explanationHtml": "보안 문서에서는 저장 데이터(<code>data at rest</code>)와 전송 중 데이터(<code>data in transit</code>)를 구분해 기술합니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "다음 README 섹션과 들어갈 내용을 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>Quick Start</code> — (가)<br>ㄴ. <code>Configuration</code> — (나)<br>ㄷ. <code>Known Limitations</code> — (다)</blockquote>",
    "choices": [
      "ㄱ: Does not support v1 archives / ㄴ: MAX_LATENCY_MS default 50 / ㄷ: Run pip install & pytest",
      "ㄱ: Run pip install & pytest / ㄴ: MAX_LATENCY_MS default 50 / ㄷ: Does not support v1 archives",
      "ㄱ: MAX_LATENCY_MS default 50 / ㄴ: Run pip install & pytest / ㄷ: Does not support v1 archives",
      "ㄱ: Run pip install & pytest / ㄴ: Does not support v1 archives / ㄷ: MAX_LATENCY_MS default 50"
    ],
    "answer": 1,
    "okMsg": "빠른 실행(Quick Start) - 환경변수 표(Configuration) - 알려진 제약(Known Limitations)!",
    "explanationHtml": "실행 명령은 <code>Quick Start</code>, 설정 변수는 <code>Configuration</code>, 제약 사항은 <code>Known Limitations</code>에 적습니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "다음 보기 중 README 작성 모범 관례에 <strong>부합하는 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>Quick Start</code> 단계는 복사·실행 가능한 명령형 동사원형으로 작성한다.<br>ㄴ. <code>Configuration</code> 표에는 변수명, 필수 여부, 기본값, 설명을 함께 적는다.<br>ㄷ. <code>Known Limitations</code>는 약점이 드러나므로 어떤 경우에도 숨기고 적지 않는다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ과 달리 알려진 제약 사항을 투명하게 명시해야 사용자와 감사관의 신뢰를 얻습니다!",
    "explanationHtml": "제약 사항(<code>Known Limitations</code>)을 솔직하게 적어 두어야 오용과 불필요한 버그 리포트를 줄일 수 있습니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "README의 <code>Quick Start</code>에서 <code>Install required dependencies.</code>가 의미하는 작업은?",
    "choices": [
      "실행에 필요한 외부 라이브러리·패키지를 설치한다",
      "이전 버전의 데이터베이스 레코드를 모두 삭제한다",
      "운영체제의 커널 소스 코드를 새로 컴파일한다",
      "서버 방화벽의 모든 포트를 외부에 개방한다"
    ],
    "answer": 0,
    "okMsg": "dependencies는 프로젝트가 실행되기 위해 의존하는 필수 패키지·라이브러리를 뜻합니다!",
    "explanationHtml": "<code>dependencies</code>(의존성)는 <code>requirements.txt</code>나 <code>package.json</code>에 정의된 외부 패키지를 가리킵니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "다음 <code>Configuration</code> 표의 한 줄을 정확히 해석했을 때, 환경변수를 <strong>별도로 설정하지 않고</strong> 실행하면 어떻게 동작하는가?<br><blockquote><code>Variable: STRICT_HEADER_MODE | Required: No | Default: true | Description: Rejects packets if any signed byte is altered in transit.</code></blockquote>",
    "choices": [
      "필수 항목 누락으로 서버가 시작 시점에 즉시 에러를 내고 충돌한다",
      "기본값 true가 적용되어 변조된 패킷을 거절한다",
      "기본값이 비어 있으므로 서명 검증을 건너뛰고 모든 패킷을 그대로 통과시킨다",
      "false로 자동 전환되어 변조된 패킷을 섀도 버퍼에 복사한 뒤 전송한다"
    ],
    "answer": 1,
    "okMsg": "Required: No(생략 가능) + Default: true이므로 설정하지 않아도 엄격 모드가 켜져 변조 패킷을 거절합니다!",
    "explanationHtml": "필수가 아니므로 생략해도 실행되며, 기본값 <code>true</code>가 적용되어 <code>in transit</code> 중 서명 변조 패킷을 거절합니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "다음 트러블슈팅 항목에서 <strong>원인(Cause)</strong>과 <strong>해결책(Solution)</strong>이 논리적으로 가장 잘 맞물린 것은?",
    "choices": [
      "Issue: Connection refused → Cause: Port 8443 blocked → Solution: Open port 8443.",
      "Issue: 401 Unauthorized → Cause: Local disk is completely full → Solution: Rename README to lowercase.",
      "Issue: Out of memory → Cause: Valid API key provided → Solution: Disable all unit tests permanently.",
      "Issue: Syntax error → Cause: Very low network latency → Solution: Restart the router every 5 minutes."
    ],
    "answer": 0,
    "okMsg": "연결 거부(Connection refused) ← 포트 8443 차단 → 방화벽에서 8443 포트 개방이 논리적으로 완벽합니다!",
    "explanationHtml": "1번만 증상·원인·해결책의 기술적 인과관계가 정확히 일치합니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "설치 전 필수 환경(OS·버전·권한)을 적는 README 섹션은?",
    "choices": [
      "License",
      "Changelog",
      "Prerequisites",
      "Contributing in production"
    ],
    "answer": 2,
    "okMsg": "Prerequisites = 사전 요구사항입니다.",
    "explanationHtml": "Prerequisites = 사전 요구사항입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "3분 안에 따라 쳐서 실행해 보는 섹션은?",
    "choices": [
      "Quick Start",
      "Known Limitations",
      "License",
      "FAQ"
    ],
    "answer": 0,
    "okMsg": "Quick Start = 빠른 시작입니다.",
    "explanationHtml": "Quick Start = 빠른 시작입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "환경변수와 기본값을 표로 정리하는 섹션은?",
    "choices": [
      "Troubleshooting",
      "Overview",
      "Contributing",
      "Configuration"
    ],
    "answer": 3,
    "okMsg": "Configuration = 설정 안내입니다.",
    "explanationHtml": "Configuration = 설정 안내입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "자주 발생하는 에러와 해결책을 정리하는 섹션은?",
    "choices": [
      "License",
      "Prerequisites in production",
      "Troubleshooting",
      "Overview"
    ],
    "answer": 2,
    "okMsg": "Troubleshooting = 문제 해결입니다.",
    "explanationHtml": "Troubleshooting = 문제 해결입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "알려진 제약 사항이나 미지원 기능을 솔직히 적는 섹션은?",
    "choices": [
      "Quick Start",
      "Installation by default",
      "Badge",
      "Known Limitations"
    ],
    "answer": 3,
    "okMsg": "Known Limitations = 알려진 제약입니다.",
    "explanationHtml": "Known Limitations = 알려진 제약입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>Node 18 or higher</code>의 뜻은?",
    "choices": [
      "Node 18 이상",
      "Node 18 폐기",
      "Node 18 미만",
      "Node 18 전용"
    ],
    "answer": 0,
    "okMsg": "X or higher = X 이상입니다.",
    "explanationHtml": "X or higher = X 이상입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>dependencies</code>의 뜻은?",
    "choices": [
      "실행에 필요한 외부 의존성 패키지",
      "에러 스택트레이스",
      "삭제된 구버전 파일",
      "보안 감사관"
    ],
    "answer": 0,
    "okMsg": "dependencies = 의존성 패키지입니다.",
    "explanationHtml": "dependencies = 의존성 패키지입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>threshold</code>의 뜻은?",
    "choices": [
      "설치 경로",
      "임계값(경보·동작 기준선)",
      "임시 우회책",
      "비밀번호"
    ],
    "answer": 1,
    "okMsg": "threshold = 임계값입니다.",
    "explanationHtml": "threshold = 임계값입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>data at rest</code> vs <code>data in transit</code>에서 후자는?",
    "choices": [
      "디스크에 저장된 정지 데이터",
      "손상된 데이터",
      "삭제된 데이터",
      "네트워크를 통해 전송 중인 데이터"
    ],
    "answer": 3,
    "okMsg": "in transit = 전송 중입니다.",
    "explanationHtml": "in transit = 전송 중입니다."
  },
  {
    "source": "EP.22 하",
    "stemHtml": "<code>FAQ</code>의 원어 표현은?",
    "choices": [
      "File Access Queue in production",
      "Frequently Asked Questions",
      "Fix All Queries",
      "Fast API Query"
    ],
    "answer": 1,
    "okMsg": "FAQ = 자주 묻는 질문입니다.",
    "explanationHtml": "FAQ = 자주 묻는 질문입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>Troubleshooting</code>의 표준 3박자 구성은?",
    "choices": [
      "Goal → Non-goal → Trade-off by default",
      "Author → Date → License",
      "Clone → Commit → Push",
      "Issue(증상) → Cause(원인) → Solution(해결책)"
    ],
    "answer": 3,
    "okMsg": "증상-원인-해결책 3박자입니다.",
    "explanationHtml": "증상-원인-해결책 3박자입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>Configuration</code> 표에 필수적으로 들어가야 할 4개 열은?",
    "choices": [
      "Variable / Required / Default / Description",
      "Bug / PR / Review / Merge",
      "OS / CPU / RAM / Disk",
      "Author / Date / Commit / Hash on every request"
    ],
    "answer": 0,
    "okMsg": "변수명·필수여부·기본값·설명이 핵심입니다.",
    "explanationHtml": "변수명·필수여부·기본값·설명이 핵심입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>Quick Start</code> 명령어를 작성할 때 가장 좋은 습관은?",
    "choices": [
      "예제가 바로 돌도록 실제 API 키를 하드코딩한다",
      "복사해 터미널에 바로 실행할 수 있는 명령형으로 쓴다",
      "명령어 코드 블록 없이 자연어 문장으로만 길게 설명한다",
      "독자가 직접 맞추도록 설치 순서를 무작위로 섞어 적는다"
    ],
    "answer": 1,
    "okMsg": "복사-실행 가능한 명령형 단계가 최고입니다.",
    "explanationHtml": "복사-실행 가능한 명령형 단계가 최고입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>Clone the repo, install dependencies, and run tests.</code>의 단계 순서는?",
    "choices": [
      "저장소 복제 → 의존성 설치 → 테스트 실행",
      "저장소 복제 → 기존 파일 삭제 → 의존성 설치",
      "단위 테스트 실행 → 저장소 복제 → 의존성 설치",
      "의존성 패키지 설치 → 테스트 실행 → 저장소 복제"
    ],
    "answer": 0,
    "okMsg": "Clone → Install → Run 순서입니다.",
    "explanationHtml": "Clone → Install → Run 순서입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>Contributing</code> 섹션의 목적은?",
    "choices": [
      "운영 서버 장애 발생 시 긴급 보고 연락처 안내",
      "상용 플랜 유료 결제 및 라이선스 구매 절차 안내",
      "외부·동료 개발자의 이슈 제보와 PR 기여 절차 안내",
      "설치된 라이브러리와 캐시를 완전히 삭제하는 방법 안내"
    ],
    "answer": 2,
    "okMsg": "Contributing = 기여 가이드입니다.",
    "explanationHtml": "Contributing = 기여 가이드입니다."
  },
  {
    "source": "EP.22 중",
    "stemHtml": "<code>README</code>에 <code>Known Limitations</code>를 적으면 좋은 이유는?",
    "choices": [
      "제약 사항을 모으면 README 전체 분량이 짧아진다",
      "한계를 적어 두면 실패하는 테스트가 자동 통과한다",
      "알려진 제약으로 적으면 버그를 고칠 필요가 없어진다",
      "미지원 기능을 버그로 오해하지 않아 신뢰도가 높아진다"
    ],
    "answer": 3,
    "okMsg": "투명한 제약 명시가 신뢰를 만듭니다.",
    "explanationHtml": "투명한 제약 명시가 신뢰를 만듭니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>PORT | Required: No | Default: 8080</code> 설정에서 <code>PORT</code>를 지정하지 않고 실행하면?",
    "choices": [
      "매초 무작위 포트로 자동 변경되며 실행된다",
      "필수 환경변수 누락 에러로 즉시 충돌한다",
      "포트 0으로 바인딩되어 외부 접속이 불가능하다",
      "기본값 8080 포트로 정상 실행된다"
    ],
    "answer": 3,
    "okMsg": "Required: No + Default: 8080입니다.",
    "explanationHtml": "Required: No + Default: 8080입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>Requires Python 3.11+ and read-only access to /etc/certs</code>를 보고 Python 3.9 환경에서 설치하려 할 때 올바른 판단은?",
    "choices": [
      "인증서 폴더에 쓰기 권한을 주면 3.9에서도 정상 동작한다",
      "Prerequisites 항목은 선택 사항이므로 무시하고 설치한다",
      "버전 번호상 3.9가 3.11보다 높으므로 바로 설치를 진행한다",
      "사전 요구사항 미달이므로 Python 3.11 이상으로 올린다"
    ],
    "answer": 3,
    "okMsg": "3.11+는 3.11 이상 필수 조건입니다.",
    "explanationHtml": "3.11+는 3.11 이상 필수 조건입니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "다음 트러블슈팅 중 <strong>실무 가치가 가장 높은</strong> 것은?",
    "choices": [
      "Issue: EADDRINUSE on port 8080 → Cause: Another process uses 8080 → Solution: Set PORT=8081 or stop the conflicting process.",
      "Issue: Slow → Cause: Unknown → Solution: Buy a new laptop.",
      "Issue: Error → Cause: Bug → Solution: Try again.",
      "Issue: Crash → Cause: Code → Solution: Contact support."
    ],
    "answer": 0,
    "okMsg": "구체적 에러명, 정확한 원인, 즉시 실행 가능한 해결책이 갖춰졌습니다.",
    "explanationHtml": "구체적 에러명, 정확한 원인, 즉시 실행 가능한 해결책이 갖춰졌습니다."
  },
  {
    "source": "EP.22 상",
    "stemHtml": "<code>Data is encrypted both at rest and in transit.</code>가 보장하는 보안 범위는?",
    "choices": [
      "디스크 저장 시에만 암호화되고 전송 중에는 평문으로 오간다",
      "프로세스 메모리 캐시에만 암호화되고 디스크엔 평문 저장된다",
      "네트워크 전송 중에만 암호화되고 디스크에는 평문으로 저장된다",
      "디스크 저장 상태와 네트워크 전송 상태 모두 암호화된다"
    ],
    "answer": 3,
    "okMsg": "at rest(저장) + in transit(전송) 모두 암호화입니다.",
    "explanationHtml": "at rest(저장) + in transit(전송) 모두 암호화입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "아키텍처 설계 문서(RFC)에서 <code>Non-goals</code> 섹션을 명시하는 가장 중요한 이유는?",
    "choices": [
      "이번 설계에서 제외한 범위를 선 그어 팽창을 막기 위해",
      "프로젝트 전체가 실패했을 때 책임질 개발자 명단을 미리 적어 두기 위해",
      "성능 테스트에서 통과하지 못한 실패 케이스들을 외부에서 숨기기 위해",
      "설계 문서의 분량을 최소 50페이지 이상으로 늘려 격식을 갖추기 위해"
    ],
    "answer": 0,
    "okMsg": "Non-goals는 '이번 설계에서 안 할 것'을 명확히 못 박아 불필요한 범위 확장(Scope Creep)을 막는 방패입니다!",
    "explanationHtml": "<code>Non-goals</code>를 명시해야 리뷰 중 무관한 요구사항이 끼어드는 것을 방지할 수 있습니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "트레이드오프 표현 <code>We trade memory usage for faster lookup speed.</code>의 정확한 해석은?",
    "choices": [
      "빠른 조회 속도를 위해 메모리 사용량을 감수한다",
      "메모리 사용량을 절반으로 줄이기 위해 조회 속도를 완전히 포기한다",
      "메모리 사용량과 조회 속도를 둘 다 포기하고 디스크 저장만 사용한다",
      "조회 속도를 높이면 메모리 사용량도 자동으로 0바이트로 수렴한다"
    ],
    "answer": 0,
    "okMsg": "trade A for B는 'B를 얻기 위해 A를 내주다(희생하다)'라는 방향입니다!",
    "explanationHtml": "<code>trade A for B</code>에서 A는 내주는(감수하는) 비용, B는 얻고자 하는 이득입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "설계 문서에서 검토한 대안들을 객관적으로 비교할 때 쓰는 ‘장점’과 ‘단점’의 영문 쌍은?",
    "choices": [
      "Goals / Non-goals",
      "Pros / Cons",
      "Steps / Causes",
      "Throws / Returns"
    ],
    "answer": 1,
    "okMsg": "Pros(장점)와 Cons(단점)는 기술 대안 비교표의 만국 공용 영문 쌍입니다!",
    "explanationHtml": "<code>Pros</code>는 장점(찬성 논거), <code>Cons</code>는 단점(반대 논거)을 뜻합니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "설계 문서의 <code>Rollback Plan</code>에 포함된 <code>zero downtime</code>이 의미하는 바는?",
    "choices": [
      "서비스 중단 시간 없이 무중단으로 전환·복구한다",
      "서버가 0초 동안만 켜졌다가 즉시 꺼진다",
      "장애 복구 계획을 아예 세우지 않고 배포한다",
      "백업 데이터를 영구 삭제해 용량을 0으로 만든다"
    ],
    "answer": 0,
    "okMsg": "downtime은 서비스 중단 시간이므로 zero downtime은 '무중단'을 뜻합니다!",
    "explanationHtml": "<code>zero downtime</code>은 사용자 요청이 끊기지 않는 무중단 배포·롤백을 의미합니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "설계 문서의 약어 <code>RFC</code>의 원래 영어 표현은?",
    "choices": [
      "Run Fast Code",
      "Request For Comments",
      "Relay Filter Config",
      "Rollback Failed Commit"
    ],
    "answer": 1,
    "okMsg": "RFC = Request For Comments('의견을 구합니다')에서 유래한 설계 제안 문서입니다!",
    "explanationHtml": "인터넷 표준 문서와 사내 아키텍처 제안서 모두 <code>Request For Comments</code>(RFC)라고 부릅니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "다음 RFC 설계 문서 섹션과 내용을 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>Alternatives Considered</code> — (가)<br>ㄴ. <code>Rollback Plan</code> — (나)<br>ㄷ. <code>Trade-offs</code> — (다)</blockquote>",
    "choices": [
      "ㄱ: Option A rejected / ㄴ: Toggle feature flag to revert / ㄷ: Trade visibility for integrity",
      "ㄱ: Toggle feature flag to revert / ㄴ: Option A rejected / ㄷ: Trade visibility for integrity",
      "ㄱ: Option A rejected / ㄴ: Trade visibility for integrity / ㄷ: Toggle feature flag to revert",
      "ㄱ: Trade visibility for integrity / ㄴ: Toggle feature flag to revert / ㄷ: Option A rejected"
    ],
    "answer": 0,
    "okMsg": "검토 대안(Option A rejected) - 롤백 계획(feature flag) - 트레이드오프(trade A for B)!",
    "explanationHtml": "각 섹션의 목적에 정확히 대응하는 조합은 1번입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "다음 보기 중 <code>X comes at the cost of Y</code> 구문의 해석이 <strong>옳은 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>Higher throughput comes at the cost of higher memory usage.</code> → 더 높은 처리량은 더 높은 메모리 사용이라는 대가를 치른다.<br>ㄴ. <code>Strong consistency comes at the cost of increased latency.</code> → 강한 일관성은 지연 시간 증가를 대가로 얻어진다.<br>ㄷ. <code>Zero downtime comes at the cost of simplicity.</code> → 무중단 운영 덕분에 시스템이 훨씬 단순해진다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ은 무중단 운영을 얻기 위해 단순함(simplicity)을 희생한다는 뜻이므로 거짓입니다!",
    "explanationHtml": "<code>at the cost of Y</code>는 ‘Y를 희생/대가로 하여’라는 뜻이므로 ㄷ은 정반대로 해석했습니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "성능 목표 <code>Keep p99 latency under 10ms</code>의 정확한 의미는?",
    "choices": [
      "전체 요청 중 가장 빠른 1%만 10ms 미만으로 처리하도록 제한한다",
      "전체 요청의 99%가 10ms 미만 안에 응답되도록 유지한다",
      "초당 99개의 요청이 10ms마다 실패하도록 제한한다",
      "전체 요청의 평균 지연 시간이 정확히 99ms가 되게 한다"
    ],
    "answer": 1,
    "okMsg": "p99(99th percentile)는 하위 99% 요청의 상한선이므로, 꼬리 지연까지 포함해 99%가 10ms 미만이라는 뜻입니다!",
    "explanationHtml": "<code>p99 latency</code>는 전체 요청 중 99%가 완료되는 시간 기준(상위 1% 꼬리 지연 경계)을 뜻합니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "다음 <code>Rollback Plan</code> 문장을 정확히 해석했을 때, 장애 시 개발자가 취할 수 있는 복구 방식은?<br><blockquote><code>If error rate exceeds 0.1%, toggle PASSTHROUGH_ENABLED=false via feature flag to revert within 10 seconds with zero downtime.</code></blockquote>",
    "choices": [
      "서버를 완전히 종료하고 10초간 점검 페이지를 띄운 뒤 코드를 새로 재배포한다",
      "에러율 0.1% 초과 시 기능 플래그로 10초 내 무중단 원복한다",
      "에러율이 0.1% 이하일 때만 기능 플래그를 수동으로 꺼서 서버를 재부팅한다",
      "기능 플래그 없이 데이터베이스 전체를 어제 백업 시점으로 영구 초기화한다"
    ],
    "answer": 1,
    "okMsg": "feature flag(기능 토글)를 꺼서 코드 재배포나 서버 중단 없이 10초 안에 무중단(zero downtime) 복구하는 전략입니다!",
    "explanationHtml": "<code>exceeds 0.1%</code> 시 <code>feature flag</code>를 <code>false</code>로 전환해 10초 이내에 무중단(<code>zero downtime</code>)으로 되돌립니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "아키텍처 리뷰에서 <code>Alternatives Considered</code> 섹션이 설득력을 얻기 위해 <strong>반드시 포함해야 할 핵심 요소</strong>는?",
    "choices": [
      "내 제안은 단점이 없고 다른 대안은 장점조차 없다는 단정적 주장",
      "기각된 대안의 장단점(Pros/Cons)과 기각한 객관적 근거",
      "모든 대안을 실제 운영 서버에 한 달씩 배포해 본 비용 영수증",
      "대안을 제안한 동료의 실명과 개인적인 코딩 성향에 대한 평가"
    ],
    "answer": 1,
    "okMsg": "대안의 장점(Pros)과 단점(Cons)을 공정하게 비교한 뒤 객관적 기각 근거(Decision)를 밝혀야 리뷰어가 신뢰합니다!",
    "explanationHtml": "공정한 장단점 비교와 객관적 기각 사유(<code>Decision: Rejected because ...</code>)가 설계 문서의 핵심 설득력입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "설계 문서 약어 <code>RFC</code>의 뜻은?",
    "choices": [
      "Rollback Failed Commit",
      "Read File Config",
      "Request For Comments",
      "Run Fast Code"
    ],
    "answer": 2,
    "okMsg": "Request For Comments입니다.",
    "explanationHtml": "Request For Comments입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "이번 설계에서 의도적으로 제외하는 범위를 적는 섹션은?",
    "choices": [
      "Goals",
      "Rollback Plan",
      "Context",
      "Non-goals"
    ],
    "answer": 3,
    "okMsg": "Non-goals = 비목표입니다.",
    "explanationHtml": "Non-goals = 비목표입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "검토했으나 기각한 다른 설계안들을 기록하는 섹션은?",
    "choices": [
      "Quick Start",
      "FAQ",
      "Troubleshooting on every request",
      "Alternatives Considered"
    ],
    "answer": 3,
    "okMsg": "Alternatives Considered = 검토한 대안들입니다.",
    "explanationHtml": "Alternatives Considered = 검토한 대안들입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "장점과 단점을 뜻하는 영문 쌍은?",
    "choices": [
      "Before / After",
      "Goals / Non-goals",
      "Pros / Cons",
      "Req / Res"
    ],
    "answer": 2,
    "okMsg": "Pros(장점) / Cons(단점)입니다.",
    "explanationHtml": "Pros(장점) / Cons(단점)입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<code>trade A for B</code>의 뜻은?",
    "choices": [
      "B를 얻기 위해 A를 포기(감수)하다",
      "A를 얻기 위해 B를 포기(감수)하다",
      "A와 B 두 가지를 동시에 공짜로 얻다",
      "트레이드오프 없이 A와 B를 둘 다 버리다"
    ],
    "answer": 0,
    "okMsg": "trade A for B = B를 위해 A를 내주다입니다.",
    "explanationHtml": "trade A for B = B를 위해 A를 내주다입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<code>zero downtime</code>의 뜻은?",
    "choices": [
      "복구 계획 없음",
      "서버 완전 정지",
      "일반적으로 0초 동안만 서비스",
      "서비스 중단 없이 무중단으로"
    ],
    "answer": 3,
    "okMsg": "zero downtime = 무중단입니다.",
    "explanationHtml": "zero downtime = 무중단입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<code>feature flag</code>의 역할은?",
    "choices": [
      "깃 브랜치 삭제",
      "코드 재배포 없이 기능을 켜고 끌 수 있는 스위치",
      "비밀번호 암호화",
      "에러 로그 색깔 변경"
    ],
    "answer": 1,
    "okMsg": "feature flag = 기능 토글 스위치입니다.",
    "explanationHtml": "feature flag = 기능 토글 스위치입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<code>p99 latency</code>가 의미하는 지표는?",
    "choices": [
      "전체 요청의 99%가 완료되는 꼬리 지연 기준",
      "초당 에러 건수",
      "가장 빠른 1%의 속도",
      "전체 요청의 평균값"
    ],
    "answer": 0,
    "okMsg": "p99 = 99백분위 꼬리 지연입니다.",
    "explanationHtml": "p99 = 99백분위 꼬리 지연입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<code>explicitly out of scope</code>의 뜻은?",
    "choices": [
      "이미 완료되었다",
      "암묵적으로 포함된다",
      "명시적으로 이번 범위 밖이다",
      "최우선 목표다"
    ],
    "answer": 2,
    "okMsg": "explicitly = 명시적으로입니다.",
    "explanationHtml": "explicitly = 명시적으로입니다."
  },
  {
    "source": "EP.23 하",
    "stemHtml": "<code>X comes at the cost of Y</code>의 뜻은?",
    "choices": [
      "Y를 버리면 X의 성능도 함께 사라진다",
      "X와 Y는 아키텍처상 서로 완전히 무관하다",
      "X는 Y라는 비용을 대가로 얻어진다",
      "X를 도입하면 Y 비용이 0으로 줄어든다"
    ],
    "answer": 2,
    "okMsg": "at the cost of Y = Y를 대가로입니다.",
    "explanationHtml": "at the cost of Y = Y를 대가로입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "설계 문서에 <code>Rollback Plan</code>을 미리 적어 두는 이유는?",
    "choices": [
      "설계 문서의 최소 페이지 분량 기준을 채우기 위해",
      "새 배포가 운영에서 절대 실패하지 않음을 보장하기 위해",
      "롤백 계획이 있으면 단위 테스트 코드를 안 짜도 되기 위해",
      "배포 후 예상치 못한 장애 시 빠르고 안전하게 복구하기 위해"
    ],
    "answer": 3,
    "okMsg": "안전한 복구 절차를 사전에 합의해 둡니다.",
    "explanationHtml": "안전한 복구 절차를 사전에 합의해 둡니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "<code>We trade write speed for faster read queries.</code>의 설계 선택은?",
    "choices": [
      "쓰기 속도를 높이기 위해 읽기 쿼리 성능을 포기한다",
      "읽기 쿼리 속도를 높이려 쓰기 속도 저하를 감수한다",
      "불필요한 락 때문에 읽기와 쓰기 속도가 모두 느려진다",
      "쓰기 부하를 없애기 위해 기존 인덱스를 전부 삭제한다"
    ],
    "answer": 1,
    "okMsg": "A(쓰기 속도)를 내주고 B(빠른 읽기)를 얻습니다.",
    "explanationHtml": "A(쓰기 속도)를 내주고 B(빠른 읽기)를 얻습니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "<code>Option B — Decision: Rejected due to high maintenance overhead.</code>의 뜻은?",
    "choices": [
      "옵션 B가 리뷰 만장일치로 최종 채택되었다",
      "옵션 B는 향후 유지보수 비용이 전혀 들지 않는다",
      "옵션 B는 높은 유지보수 비용 때문에 기각되었다",
      "옵션 B는 일정 부족으로 아예 검토하지 않았다"
    ],
    "answer": 2,
    "okMsg": "Rejected due to ~ = ~때문에 기각됨입니다.",
    "explanationHtml": "Rejected due to ~ = ~때문에 기각됨입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "<code>Scope creep</code>을 막아 주는 RFC 핵심 섹션은?",
    "choices": [
      "License",
      "Changelog",
      "Overview",
      "Non-goals"
    ],
    "answer": 3,
    "okMsg": "Non-goals가 범위 팽창(scope creep)을 차단합니다.",
    "explanationHtml": "Non-goals가 범위 팽창(scope creep)을 차단합니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "<code>Context & Problem Statement</code>에 들어가야 할 내용은?",
    "choices": [
      "구현이 끝난 최종 소스 코드 전체 붙여넣기",
      "프로젝트에 적용되는 오픈소스 라이선스 전문",
      "최근 커밋에서 바뀐 변수명과 파일명 변경 이력",
      "현재 시스템의 한계와 이 설계가 필요한 배경 설명"
    ],
    "answer": 3,
    "okMsg": "배경과 문제 정의가 RFC의 출발점입니다.",
    "explanationHtml": "배경과 문제 정의가 RFC의 출발점입니다."
  },
  {
    "source": "EP.23 중",
    "stemHtml": "<code>Feature flag rollback</code>이 코드 <code>git revert</code> 재배포보다 빠른 이유는?",
    "choices": [
      "설정 변경 시 서버를 강제 재부팅해 빠르기 때문이다",
      "빌드·배포 대기 없이 설정 토글로 몇 초 만에 원복된다",
      "기능 플래그를 쓰면 배포 전 테스트를 건너뛰기 때문이다",
      "이전 깃 히스토리를 삭제해 저장소가 가벼워지기 때문이다"
    ],
    "answer": 1,
    "okMsg": "무중단 초단위 원복이 가능합니다.",
    "explanationHtml": "무중단 초단위 원복이 가능합니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "<code>Adding a cache improves p99 latency from 200ms to 8ms, at the cost of eventual consistency.</code>에서 포기하는 것은?",
    "choices": [
      "즉각적인 강한 일관성(약간의 최종 일관성 감수)",
      "운영 환경의 p99 응답 지연 지표 측정 기능",
      "인메모리 캐시 저장소와 할당된 메모리 자체",
      "200ms에서 8ms로 줄어든 낮은 응답 지연 시간"
    ],
    "answer": 0,
    "okMsg": "at the cost of eventual consistency가 트레이드오프 비용입니다.",
    "explanationHtml": "at the cost of eventual consistency가 트레이드오프 비용입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "RFC 리뷰에서 <code>Alternatives Considered</code>에 오직 내가 선택한 안 1개만 적으면 생기는 문제는?",
    "choices": [
      "리뷰어가 다른 대안 검토 여부를 의심해 질문을 반복한다",
      "선택지가 하나뿐이라 시스템의 트레이드오프가 사라진다",
      "비교할 대안이 없어 문서 작성과 구현 속도가 빨라진다",
      "단일 안만 적으면 아키텍처 리뷰가 자동으로 승인된다"
    ],
    "answer": 0,
    "okMsg": "대안 비교와 기각 사유가 있어야 합의가 빠릅니다.",
    "explanationHtml": "대안 비교와 기각 사유가 있어야 합의가 빠릅니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "<code>Goals: Keep p99 < 10ms / Non-goals: Multi-region active-active sync</code>를 보고 리뷰어가 다중 리전 동기화를 요구할 때 대응은?",
    "choices": [
      "리뷰어 요청대로 이번 RFC에 다중 리전 동기화를 바로 넣는다",
      "Non-goal로 명시했으니 차기 RFC로 분리하자고 답한다",
      "동기화 지연이 늘어나므로 기존 p99 응답 목표를 삭제한다",
      "요구사항이 충돌하므로 작성 중이던 RFC 전체를 폐기한다"
    ],
    "answer": 1,
    "okMsg": "Non-goals는 범위 논쟁을 깔끔히 정리하는 기준입니다.",
    "explanationHtml": "Non-goals는 범위 논쟁을 깔끔히 정리하는 기준입니다."
  },
  {
    "source": "EP.23 상",
    "stemHtml": "<code>Rollback trigger: error rate > 0.5% for 2 consecutive minutes</code>의 정확한 발동 조건은?",
    "choices": [
      "단 1초라도 에러율이 0.5%가 되면 즉시 롤백한다",
      "에러율 0.5% 초과 상태가 2분 연속 지속될 때 발동",
      "에러율이 0.5% 이하로 떨어졌을 때 롤백을 발동한다",
      "2분 동안 에러가 0%로 유지될 때 롤백을 발동한다"
    ],
    "answer": 1,
    "okMsg": "exceeds 0.5% + 2 consecutive minutes(2분 연속)입니다.",
    "explanationHtml": "exceeds 0.5% + 2 consecutive minutes(2분 연속)입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "스택오버플로나 글로벌 팀 채널에 질문할 때 <code>I've tried X, but Y happened.</code>를 반드시 포함해야 하는 이유는?",
    "choices": [
      "시도한 내용과 에러를 보여 줘야 핵심 답변이 빠르기 때문이다",
      "영어 문법상 질문글 첫 문장에는 반드시 과거완료 시제만 써야 하기 때문이다",
      "에러 메시지를 숨기고 추측만 적어야 사내 보안 감사를 통과할 수 있기 때문이다",
      "질문 길이를 최소 100줄 이상으로 늘려야 검색 엔진 상단에 노출되기 때문이다"
    ],
    "answer": 0,
    "okMsg": "시도한 것(X)과 정확한 실패 현상(Y)을 보여 줘야 중복 조언을 피하고 빠른 답변을 받을 수 있습니다!",
    "explanationHtml": "‘안 돼요 도와주세요’ 대신 자신이 이미 시도한 방법과 정확한 에러를 공유하는 것이 기술 질문의 기본 예의입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "기술 질문에서 <code>MRE (Minimal Reproducible Example)</code>가 뜻하는 것은?",
    "choices": [
      "프로젝트 전체 소스코드 수만 줄을 압축해 올린 파일",
      "불필요한 코드를 빼고 문제만 재현하는 최소 예제",
      "에러가 발생하지 않는 정상 작동 코드만 모은 백업본",
      "질문자의 이력서와 사용 중인 컴퓨터 하드웨어 사양표"
    ],
    "answer": 1,
    "okMsg": "Minimal Reproducible Example(MRE)은 핵심 문제만 10~20줄로 압축해 누구나 똑같이 재현할 수 있게 만든 최소 예제입니다!",
    "explanationHtml": "<code>MRE</code>는 관련 없는 비즈니스 로직을 모두 제거하고 오류만 깔끔히 재현하는 최소 코드를 뜻합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "외부 포럼에 로그나 코드를 올리기 전에 API 키·회사명·내부 IP를 제거하는 작업을 뜻하는 영문 동사는?",
    "choices": [
      "sanitize",
      "quadruple",
      "deprecate",
      "append"
    ],
    "answer": 0,
    "okMsg": "sanitize는 민감 정보나 악성 입력을 안전하게 제거·정화할 때 쓰는 보안·협업 단골 동사입니다!",
    "explanationHtml": "<code>sanitize</code>는 기밀 정보 마스킹이나 SQL/HTML 입력 정화에 널리 쓰입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "개발자 커뮤니티에서 말하는 <code>XY Problem</code>의 의미로 가장 알맞은 것은?",
    "choices": [
      "진짜 목표(X) 대신 엉뚱한 방법(Y)만 묻는 실수",
      "좌표평면의 X축과 Y축 수식을 잘못 입력해 발생하는 그래픽 렌더링 버그",
      "두 개의 변수 X와 Y의 이름을 중복 선언해 발생하는 기본 컴파일 오류",
      "질문을 영어(X)와 한국어(Y)로 동시에 올려 답변 속도가 두 배 빨라지는 현상"
    ],
    "answer": 0,
    "okMsg": "진짜 해결하려는 목적(X)을 말해야 더 좋은 정석 해법을 얻을 수 있는데, 막힌 우회 수단(Y)만 묻는 것이 XY Problem입니다!",
    "explanationHtml": "<code>XY Problem</code>을 피하려면 질문 맨 앞에 최종 목표(<code>Goal</code>)를 먼저 밝혀야 합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "다음 중 글로벌 채널에 올리는 <strong>질문 제목</strong>으로 가장 우수하고 구체적인 것은?",
    "choices": [
      "Urgent!! Please help me!!",
      "Linux error not working",
      "How to detach an eBPF hook in a locked Linux 6.8 namespace without EPERM?",
      "Quick question about my code"
    ],
    "answer": 2,
    "okMsg": "환경(Linux 6.8), 대상(eBPF hook), 증상(EPERM), 목표(detach)가 한 줄에 다 담긴 3번이 모범 제목입니다!",
    "explanationHtml": "구체적인 환경·도구·에러 키워드가 제목에 들어가야 전문가의 시선을 끌고 검색에도 잘 잡힙니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "다음 질문글 구성 요소와 예문을 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>Goal</code> — (가)<br>ㄴ. <code>What I've tried</code> — (나)<br>ㄷ. <code>Specific Question</code> — (다)</blockquote>",
    "choices": [
      "ㄱ: I've tried bpftool, but got EPERM / ㄴ: I'm trying to detach a hook / ㄷ: Is there a safe way to...?",
      "ㄱ: I'm trying to detach a hook / ㄴ: I've tried bpftool, but got EPERM / ㄷ: Is there a safe way to...?",
      "ㄱ: Is there a safe way to...? / ㄴ: I've tried bpftool, but got EPERM / ㄷ: I'm trying to detach a hook",
      "ㄱ: I'm trying to detach a hook / ㄴ: Is there a safe way to...? / ㄷ: I've tried bpftool, but got EPERM"
    ],
    "answer": 1,
    "okMsg": "목표(I'm trying to...) - 시도와 결과(I've tried..., but...) - 구체적 질문(Is there a safe way to...?)!",
    "explanationHtml": "질문 4단 공식의 순서에 정확히 일치하는 조합은 2번입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "다음 보기 중 영문 기술 질문 작성 시 <strong>올바른 습관만</strong> 모두 고른 것은?<br><blockquote>ㄱ. 에러 메시지를 자기 말로 대충 요약하지 않고 원문 그대로 붙여 넣는다.<br>ㄴ. 실제 운영 서버의 API 키와 고객 이메일을 그대로 포함해 재현성을 높인다.<br>ㄷ. 진짜 최종 목표(Goal)를 먼저 밝혀 XY Problem을 예방한다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄷ이 참! ㄴ처럼 실제 API 키나 고객 정보를 그대로 올리면 심각한 보안 유출 사고이므로 반드시 sanitize해야 합니다!",
    "explanationHtml": "에러 원문 첨부와 목표 명시(ㄱ, ㄷ)는 필수이며, 민감 정보는 반드시 제거(<code>sanitize</code>)해야 합니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "다음 답변 댓글에서 <code>fallback</code>의 의미로 가장 알맞은 것은?<br><blockquote><code>Watch out: legacy hooks with an on_detach fallback may flush the ring buffer.</code></blockquote>",
    "choices": [
      "정상 동작이 실패·분리될 때 대신 실행되는 예비 안전장치",
      "네트워크 처리 속도를 두 배로 끌어올리는 최신 가속 알고리즘",
      "문제가 생긴 코드를 이전 커밋으로 영구 삭제하는 강제 명령",
      "기술 문서의 영문 오타를 자동으로 교정해 주는 맞춤법 검사기"
    ],
    "answer": 0,
    "okMsg": "fallback은 기본 경로가 실패·중단될 때 자동으로 대체 실행되는 예비 동작/안전장치를 뜻합니다!",
    "explanationHtml": "<code>fallback</code>은 장애나 예외 상황 시 대안으로 전환되는 예비 경로·동작을 의미합니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "다음 질문글이 <strong>XY Problem</strong>에 빠진 전형적인 사례인 이유는?<br><blockquote><em>“How can I extract the last 3 characters of a filename in bash?”</em> (실제 목표: 파일 확장자를 얻어 이미지 파일인지 판별하려는 것)</blockquote>",
    "choices": [
      "목표(확장자 판별) 대신 '3글자 추출'만 물어 4글자 확장자에서 깨진다",
      "질문 문장이 의문문이 아니라 명령형으로 쓰여 영어 문법적으로 완전히 틀렸기 때문이다",
      "bash 스크립트 대신 파이썬 코드를 최소 재현 예제로 첨부하지 않았기 때문이다",
      "질문 제목의 길이가 50자를 초과해 포럼 시스템이 자동으로 글을 닫아 버리기 때문이다"
    ],
    "answer": 0,
    "okMsg": "확장자가 3글자(.jpg)뿐 아니라 4글자(.jpeg, .webp)도 있는데 목표(X: 확장자 추출) 대신 3글자 자르기(Y)만 물은 전형적 XY Problem입니다!",
    "explanationHtml": "진짜 목적(확장자 추출)을 밝히면 <code>${file##*.}</code> 같은 정확한 해법을 얻을 수 있지만, Y(마지막 3글자)만 물으면 4글자 확장자에서 버그가 생깁니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "다음 중 글로벌 오픈소스 포럼에서 <strong>가장 빠르고 정확한 답변을 이끌어 낼 수 있는 질문 초안</strong>은?",
    "choices": [
      "My Docker app cannot connect to DB at all. Anyone know why this happens? Please reply ASAP!",
      "Trying to connect Docker to host Postgres 16. Tried localhost:5432, got 'Connection refused'. Use host.docker.internal?",
      "Postgres is broken and throws random errors on my laptop. Here is my 4,000-line production config with live passwords under default rules.",
      "Can you rewrite my entire backend server in Go from scratch so I do not have to debug this database connection error?"
    ],
    "answer": 1,
    "okMsg": "목표(Docker→host Postgres 16) + 시도(localhost:5432) + 정확한 에러('Connection refused') + 구체적 질문이 완벽하게 담긴 2번이 정답입니다!",
    "explanationHtml": "2번은 4단 질문 공식(<code>Goal / What I've tried / Exact Error / Specific Question</code>)을 간결하고 안전하게 모두 갖추었습니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "기술 질문에서 <code>MRE</code>의 원어 표현은?",
    "choices": [
      "Manual Review Entry",
      "Minimal Reproducible Example",
      "Memory Read Exception in production",
      "Maximum Runtime Error"
    ],
    "answer": 1,
    "okMsg": "최소 재현 예제입니다.",
    "explanationHtml": "최소 재현 예제입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "질문 전 API 키·회사명·비밀번호를 지우는 작업은?",
    "choices": [
      "sanitize",
      "quadruple",
      "revert",
      "append"
    ],
    "answer": 0,
    "okMsg": "sanitize = 민감 정보 정화/제거입니다.",
    "explanationHtml": "sanitize = 민감 정보 정화/제거입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "진짜 목표(X)를 숨기고 엉뚱한 우회 수단(Y)만 묻는 실수는?",
    "choices": [
      "Race Condition",
      "Breaking Change",
      "XY Problem",
      "Off-by-one Error"
    ],
    "answer": 2,
    "okMsg": "XY Problem입니다.",
    "explanationHtml": "XY Problem입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>I've tried X, but Y happened.</code>의 역할은?",
    "choices": [
      "아무 시도 없이 해결책 요구",
      "상대방 코드 비난",
      "내가 이미 시도해 본 방법과 정확한 실패 결과를 공유",
      "이슈 강제 종료"
    ],
    "answer": 2,
    "okMsg": "답변을 부르는 핵심 문장 패턴입니다.",
    "explanationHtml": "답변을 부르는 핵심 문장 패턴입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>fallback</code>의 뜻은?",
    "choices": [
      "네트워크 가속기",
      "기본 동작 실패 시 대신 실행되는 예비 안전장치",
      "영구 삭제 명령",
      "최우선 기본 경로"
    ],
    "answer": 1,
    "okMsg": "fallback = 예비 대체 동작입니다.",
    "explanationHtml": "fallback = 예비 대체 동작입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>escrow</code>의 뜻은?",
    "choices": [
      "제3자 중립 보관소",
      "에러 로그 파일",
      "빌드 스크립트",
      "일반적으로 로컬 캐시 메모리"
    ],
    "answer": 0,
    "okMsg": "escrow = 중립 위탁 보관소입니다.",
    "explanationHtml": "escrow = 중립 위탁 보관소입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "질문글에 에러 메시지를 올릴 때 올바른 방법은?",
    "choices": [
      "글이 길어지지 않게 에러 메시지는 생략한다",
      "보기 좋게 에러 줄을 임의로 고쳐서 올린다",
      "에러 원문 전체를 정확히 복사해 붙여 넣는다",
      "'이상한 에러가 나요'처럼 짧게 요약만 적는다"
    ],
    "answer": 2,
    "okMsg": "정확한 에러 원문이 핵심 단서입니다.",
    "explanationHtml": "정확한 에러 원문이 핵심 단서입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>Goal: I am trying to ...</code>를 맨 앞에 적는 이유는?",
    "choices": [
      "질문 글의 분량을 길게 늘려 성의를 보이기 위해",
      "영어 문법상 과거 시제 사용을 피하기 위해서다",
      "실제 작업 중인 핵심 소스 코드를 숨기기 위해",
      "최종 목표를 밝혀 XY Problem을 막기 위해"
    ],
    "answer": 3,
    "okMsg": "최종 목표 명시가 핵심입니다.",
    "explanationHtml": "최종 목표 명시가 핵심입니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "다음 중 좋은 질문 제목은?",
    "choices": [
      "Urgent help please!!",
      "Why doesn't my code work?",
      "Linux problem",
      "How to fix EPERM on bpftool detach in Linux 6.8?"
    ],
    "answer": 3,
    "okMsg": "환경·도구·에러가 제목에 들어가야 합니다.",
    "explanationHtml": "환경·도구·에러가 제목에 들어가야 합니다."
  },
  {
    "source": "EP.24 하",
    "stemHtml": "<code>Is there a safe way to...?</code>의 뜻은?",
    "choices": [
      "안전하지 않아도 되니 당장 고쳐 주세요",
      "이 방법은 보안상 절대 불가능합니다",
      "문제가 해결되었으니 질문을 닫아 주세요",
      "~할 수 있는 안전한 방법이 있을까요?"
    ],
    "answer": 3,
    "okMsg": "구체적 해법을 묻는 정중한 질문 패턴입니다.",
    "explanationHtml": "구체적 해법을 묻는 정중한 질문 패턴입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "포럼에서 <code>Please provide an MRE.</code>라는 댓글을 받았을 때 할 일은?",
    "choices": [
      "불필요한 코드를 뺀 10~20줄짜리 최소 예제를 추가한다",
      "재현이 잘 되도록 프로젝트 전체 5만 줄을 압축해 올린다",
      "예제 작성이 번거로우므로 올렸던 질문글을 즉시 삭제한다",
      "요구사항이 지나치다며 댓글을 단 답변자를 공개 비난한다"
    ],
    "answer": 0,
    "okMsg": "MRE 제공 요청입니다.",
    "explanationHtml": "MRE 제공 요청입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>No hello</code>(또는 <code>Don't ask to ask</code>) 글로벌 채팅 에티켓의 뜻은?",
    "choices": [
      "효율을 위해 채팅에서 인사는 절대 하지 않는 규칙이다",
      "글로벌 채널이므로 반드시 영어로만 질문해야 하는 규칙이다",
      "시차를 고려해 밤 시간대에는 메시지를 보내지 않는 규칙이다",
      "'질문해도 될까요?'만 보내지 말고 첫 메시지에 핵심을 적는다"
    ],
    "answer": 3,
    "okMsg": "비동기 원격 협업에서 왕복 대기 시간을 줄이는 핵심 에티켓입니다.",
    "explanationHtml": "비동기 원격 협업에서 왕복 대기 시간을 줄이는 핵심 에티켓입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "질문글에 환경 정보(<code>OS, runtime version, library version</code>)를 꼭 적어야 하는 이유는?",
    "choices": [
      "사내 보안 감사 절차를 우회해 빨리 질문하기 위해",
      "질문자와 답변자의 컴퓨터 하드웨어 가격을 비교하기 위해",
      "버전별 동작 차이나 구버전 버그 여부를 바로 판별한다",
      "커뮤니티 규정상 필수인 영어 문법 규칙이기 때문"
    ],
    "answer": 2,
    "okMsg": "버전 정보가 없으면 엉뚱한 답이 달립니다.",
    "explanationHtml": "버전 정보가 없으면 엉뚱한 답이 달립니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>Sanitized logs attached below.</code>의 뜻은?",
    "choices": [
      "보안을 위해 관련 에러 로그를 영구 삭제했습니다",
      "원본 비밀번호가 그대로 포함된 로그를 첨부했습니다",
      "민감 정보를 제거(정화)한 로그를 아래에 첨부했습니다",
      "로그 파일이 손상되어 원문을 읽을 수 없는 상태입니다"
    ],
    "answer": 2,
    "okMsg": "sanitized = 민감 정보 제거 완료입니다.",
    "explanationHtml": "sanitized = 민감 정보 제거 완료입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "질문 후 스스로 해결책을 찾았을 때 가장 좋은 커뮤니티 매너는?",
    "choices": [
      "해결 방법과 원인을 답글로 남겨 다른 사람들을 돕는다",
      "원하는 답을 얻었으니 커뮤니티 계정을 바로 탈퇴한다",
      "'해결했어요!'라고만 적고 구체적인 방법은 남기지 않는다",
      "초보적인 실수가 부끄러워 질문글을 말없이 즉시 삭제한다"
    ],
    "answer": 0,
    "okMsg": "해결 과정을 공유하는 것이 오픈소스 문화입니다.",
    "explanationHtml": "해결 과정을 공유하는 것이 오픈소스 문화입니다."
  },
  {
    "source": "EP.24 중",
    "stemHtml": "<code>Any pointers would be appreciated.</code>의 뜻은?",
    "choices": [
      "답변할 때 C언어 포인터 변수 예제만 써 주세요",
      "어떤 힌트나 방향 제시라도 주시면 감사하겠습니다",
      "급한 이슈이니 가능한 한 빨리 답변을 달아 주세요",
      "설명 대신 동작하는 전체 코드를 대신 다 짜 주세요"
    ],
    "answer": 1,
    "okMsg": "pointers = 힌트/방향 제시입니다.",
    "explanationHtml": "pointers = 힌트/방향 제시입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "다음 중 <strong>XY Problem</strong>에 해당하는 질문은?",
    "choices": [
      "목표는 JSON 파싱인데 '정규표현식으로 중괄호 안 텍스트 자르는 법'만 묻는 질문",
      "Linux 6.8에서 eBPF 훅 분리 시 EPERM 원인을 묻는 질문",
      "Docker에서 호스트 DB 연결 시 Connection refused 해결법을 묻는 질문",
      "JSON 문자열을 파싱하려는데 표준 라이브러리 사용법을 묻는 질문"
    ],
    "answer": 0,
    "okMsg": "진짜 목표(JSON 파싱) 대신 엉뚱한 수단(정규표현식)만 묻는 대표 XY Problem입니다.",
    "explanationHtml": "진짜 목표(JSON 파싱) 대신 엉뚱한 수단(정규표현식)만 묻는 대표 XY Problem입니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "비동기 슬랙 채널에 보낼 질문으로 가장 우수한 것은?",
    "choices": [
      "Can I ask a quick Redis question?",
      "Hi! Are you there?",
      "Redis is broken on my machine. Help ASAP!",
      "Hi team, I'm trying to connect to staging Redis 7.2 from Python 3.11. I tried TLS on port 6379, but got 'ConnectionResetError'. Do we need a client cert?"
    ],
    "answer": 3,
    "okMsg": "인사+목표+시도+에러+구체적 질문을 한 메시지에 담았습니다.",
    "explanationHtml": "인사+목표+시도+에러+구체적 질문을 한 메시지에 담았습니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "외부 포럼에 올릴 로그 <code>Authorization: Bearer sk_live_98a7f...</code>를 <code>sanitize</code>한 올바른 결과는?",
    "choices": [
      "로그 전체를 빈 칸으로 삭제",
      "Authorization: Bearer sk_live_98a7f...",
      "Authorization: Bearer <REDACTED_TOKEN>",
      "Bearer 단어만 삭제하고 토큰은 유지"
    ],
    "answer": 2,
    "okMsg": "민감 토큰만 <REDACTED> 등으로 치환해 구조는 유지하면서 기밀을 보호합니다.",
    "explanationHtml": "민감 토큰만 <REDACTED> 등으로 치환해 구조는 유지하면서 기밀을 보호합니다."
  },
  {
    "source": "EP.24 상",
    "stemHtml": "<code>What I expected vs What actually happened</code>를 질문에 넣어야 하는 이유는?",
    "choices": [
      "답변자에게 더 길고 상세한 설명을 받아 내기 위해",
      "불필요한 스택 트레이스와 에러 메시지를 숨기기 위해",
      "질문글을 학술 논문 형식에 맞춰 격식 있게 꾸미기 위해",
      "답변자가 코드 버그인지 질문자 오해인지 바로 구분한다"
    ],
    "answer": 3,
    "okMsg": "기대와 실제의 간극을 보여 줘야 정확한 진단이 가능합니다.",
    "explanationHtml": "기대와 실제의 간극을 보여 줘야 정확한 진단이 가능합니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "긴 영문 기술 블로그의 제목·소제목·문단 첫 문장만 빠르게 훑어 전체 흐름(숲)을 파악하는 독해 전략은?",
    "choices": [
      "Skimming",
      "Debugging",
      "Reverting",
      "Sanitizing"
    ],
    "answer": 0,
    "okMsg": "Skimming은 전체 개요와 흐름을 빠르게 훑어 보는 전략, Scanning은 특정 키워드를 콕 집어 찾는 전략입니다!",
    "explanationHtml": "<code>Skimming</code>은 전체 구조를 훑어 읽기, <code>Scanning</code>은 목표 키워드·수치만 찾아내기를 뜻합니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "영문 기술 블로그나 PR 상단에 적힌 <code>TL;DR</code>의 원래 의미와 역할은?",
    "choices": [
      "Too Long; Didn't Read — 핵심 2~3줄 요약",
      "Test Log; Data Recovery — 장애 복구용 로그 저장소",
      "Top Latency; Direct Route — 최단 네트워크 라우팅 경로",
      "Total Limit; Default Rule — 시스템 기본 제한 설정 규칙"
    ],
    "answer": 0,
    "okMsg": "TL;DR(Too Long; Didn't Read)은 바쁜 개발자를 위해 맨 앞이나 맨 끝에 두는 핵심 요약입니다!",
    "explanationHtml": "<code>TL;DR</code>은 긴 기술 글의 결론을 2~3줄로 압축해 보여 주는 실무 관용 표기입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "영문 논문 초록에서 <code>One caveat is that...</code>가 이끄는 내용은 무엇인가?",
    "choices": [
      "이 기술이 가진 가장 화려하고 압도적인 성능 우위",
      "반드시 알아야 할 주의 단서·한계점",
      "논문 저자들의 소속 대학과 공식 이메일 연락처",
      "실험에 사용된 무료 오픈소스 라이선스 전체 목록"
    ],
    "answer": 1,
    "okMsg": "caveat은 기술 문서와 논문에서 '단서, 주의사항, 한계점'을 알리는 핵심 표지판 단어입니다!",
    "explanationHtml": "<code>caveat</code>는 ‘경고·단서·제약 조건’을 뜻하며, <code>However</code>와 함께 숨은 한계를 드러냅니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "기술 블로그 결론부에서 <code>In a nutshell, ...</code>의 가장 자연스러운 해석은?",
    "choices": [
      "요약하자면(간단히 말해)",
      "반면에(대조적으로)",
      "예외적인 경우에만",
      "과거 버전과 달리"
    ],
    "answer": 0,
    "okMsg": "호두 껍질 안에 쏙 들어갈 만큼 작게 압축한다는 뜻에서 '요약하자면 / 한마디로 말해'라는 뜻입니다!",
    "explanationHtml": "<code>In a nutshell</code>은 긴 설명을 한두 문장으로 압축해 정리할 때 쓰는 관용 표현입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "영문 논문 초록(Abstract)의 전형적인 4단계 전개 순서로 가장 알맞은 것은?",
    "choices": [
      "Problem → Approach → Evaluation → Limitation/Conclusion",
      "Conclusion → License → Problem → Approach",
      "Evaluation → Limitation → Greeting → Problem (not applicable here)",
      "Approach → Budget → Problem → Marketing"
    ],
    "answer": 0,
    "okMsg": "기존 문제(Problem) → 제안 방법(Approach) → 실험 결과(Evaluation) → 한계/결론(Limitation/Conclusion)!",
    "explanationHtml": "거의 모든 공학 논문 초록은 문제 제기 → 제안 해법 → 성능 검증 → 한계 및 결론 순으로 구성됩니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "다음 영문 초록 문장들과 해당하는 4단 구조를 순서대로 올바르게 짝지은 것은?<br><blockquote>ㄱ. <code>Existing relays suffer from high latency.</code><br>ㄴ. <code>We propose a zero-copy pass-through design.</code><br>ㄷ. <code>Experiments show a 700x latency reduction.</code></blockquote>",
    "choices": [
      "ㄱ-Approach, ㄴ-Problem, ㄷ-Evaluation",
      "ㄱ-Problem, ㄴ-Approach, ㄷ-Evaluation",
      "ㄱ-Evaluation, ㄴ-Approach, ㄷ-Problem",
      "ㄱ-Problem, ㄴ-Evaluation, ㄷ-Approach"
    ],
    "answer": 1,
    "okMsg": "기존 문제(suffer from) - 제안(We propose) - 실험 성과(Experiments show)!",
    "explanationHtml": "ㄱ은 기존 문제(<code>Problem</code>), ㄴ은 제안 해법(<code>Approach</code>), ㄷ은 정량적 평가(<code>Evaluation</code>)입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "다음 보기 중 <code>Skimming</code>과 <code>Scanning</code>에 대한 설명으로 <strong>옳은 것만</strong> 모두 고른 것은?<br><blockquote>ㄱ. <code>Skimming</code>은 글 전체의 주제와 구조를 빠르게 파악할 때 유용하다.<br>ㄴ. <code>Scanning</code>은 <code>limitation</code>, <code>however</code>, 특정 수치 같은 키워드를 찾아낼 때 유용하다.<br>ㄷ. 40페이지 영문 백서를 볼 때는 첫 단어부터 사전을 찾으며 정독하는 것이 항상 최선이다.</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 1,
    "okMsg": "ㄱ과 ㄴ이 참! ㄷ처럼 긴 영문 기술 문서를 첫 줄부터 사전 찾으며 정독하면 시간 내에 핵심을 못 잡습니다!",
    "explanationHtml": "먼저 <code>Skimming</code>으로 전체 뼈대를 잡고, 필요한 부분만 <code>Scanning</code>으로 찾아 정독하는 것이 실무 속독의 정석입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "기술 블로그 맨 아래의 <code>Key Takeaways</code> 섹션에서 독자가 얻을 수 있는 정보는?",
    "choices": [
      "이 글을 읽고 반드시 기억할 핵심 교훈·요점",
      "글 작성 도중 삭제되어 버려진 옛 코드 조각 목록",
      "서버에서 강제로 회수(revoke)된 인증 토큰 목록",
      "블로그 댓글창에 올라온 스팸 광고 필터링 규칙"
    ],
    "answer": 0,
    "okMsg": "Key Takeaways는 '가져갈 핵심 요점/교훈'으로, 바쁠 때 TL;DR과 함께 가장 먼저 보는 섹션입니다!",
    "explanationHtml": "<code>takeaway</code>는 발표나 글에서 독자가 머릿속에 챙겨 가야 할 핵심 요점을 뜻합니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "다음 백서 초록 문장을 스캐닝했을 때, <strong>이 시스템이 운영 환경에서 보안 사고를 낼 수 있는 숨은 조건</strong>은?<br><blockquote><code>In a nutshell, Babel-Link cuts reading time by 62%; however, one caveat is that under high concurrency, the neural filter may relax binding modal verbs to sustain throughput.</code></blockquote>",
    "choices": [
      "높은 동시성에서 처리량을 위해 조동사를 완화할 수 있다",
      "낮은 동시성 상황에서 독해 시간이 62% 증가해 서버가 자동으로 즉시 종료된다",
      "처리량이 0으로 떨어지더라도 조동사 번역 정확도는 예외 없이 100% 유지된다",
      "신경망 필터가 영어 원문을 영구 삭제하고 자동으로 RFC 표준 문서로 변환한다"
    ],
    "answer": 0,
    "okMsg": "however, one caveat is that 뒤의 '높은 동시성 아래서 구속력 있는 조동사를 완화할 수 있다'가 핵심 함정입니다!",
    "explanationHtml": "<code>under high concurrency</code>일 때 <code>relax binding modal verbs</code>(구속력 있는 조동사 완화)가 발생할 수 있다는 점이 결정적 한계입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "새로운 오픈소스 라이브러리를 팀 프로젝트에 도입하기 전, 10분 안에 영문 공식 블로그와 문서를 검토해야 한다면 <strong>가장 효율적인 속독 순서</strong>는?",
    "choices": [
      "라이선스 전문 정독 → 커밋 로그 1000개 정독 → 마지막에 제목 확인",
      "TL;DR·초록 Skimming → Benchmarks·Caveats Scanning → 정독",
      "모든 단어를 사전에 검색해 한국어로 번역한 뒤 첫 단락만 정독하기",
      "성능 장점(Pros) 문단만 골라 읽고 However와 Caveat 문단은 건너뛰기"
    ],
    "answer": 1,
    "okMsg": "TL;DR·초록으로 숲을 보고(Skimming), 벤치마크와 한계·주의점(Caveats)을 스캔(Scanning)한 뒤 필요한 API만 정독하는 것이 최상입니다!",
    "explanationHtml": "기술 도입 검토에서는 장점보다 <code>Limitations / Caveats</code>와 <code>Breaking changes</code>를 빠르게 스캔해 리스크를 먼저 확인해야 합니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "제목·소제목·문단 첫 문장만 빠르게 훑어 전체 구조를 잡는 전략은?",
    "choices": [
      "Skimming",
      "Scanning",
      "Debugging",
      "Sanitizing"
    ],
    "answer": 0,
    "okMsg": "Skimming = 숲 보기(훑어 읽기)입니다.",
    "explanationHtml": "Skimming = 숲 보기(훑어 읽기)입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "특정 키워드(<code>latency</code>, <code>caveat</code> 등)만 눈으로 찍어 찾는 전략은?",
    "choices": [
      "Scanning",
      "Skimming",
      "Reverting",
      "Polling"
    ],
    "answer": 0,
    "okMsg": "Scanning = 나무/키워드 찾기입니다.",
    "explanationHtml": "Scanning = 나무/키워드 찾기입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "<code>TL;DR</code>의 원어와 뜻은?",
    "choices": [
      "Test Log; Data Read",
      "Too Long; Didn't Read (핵심 요약)",
      "Total Load; Default Rule on every request",
      "Time Limit; Direct Run"
    ],
    "answer": 1,
    "okMsg": "긴 글의 2~3줄 핵심 요약입니다.",
    "explanationHtml": "긴 글의 2~3줄 핵심 요약입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "<code>Caveat</code>의 뜻은?",
    "choices": [
      "감사 인사",
      "설치 방법",
      "주의 단서·한계점",
      "성능 우위"
    ],
    "answer": 2,
    "okMsg": "Caveat = 주의 단서/제약입니다.",
    "explanationHtml": "Caveat = 주의 단서/제약입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "<code>In a nutshell</code>의 뜻은?",
    "choices": [
      "예를 들어",
      "그럼에도 불구하고",
      "반면에",
      "요약하자면(한마디로)"
    ],
    "answer": 3,
    "okMsg": "In a nutshell = 간단히 말해입니다.",
    "explanationHtml": "In a nutshell = 간단히 말해입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "<code>Key takeaways</code>의 뜻은?",
    "choices": [
      "버그 재현 절차",
      "반드시 챙겨 가야 할 핵심 요점·교훈",
      "외부 참고 문헌",
      "삭제된 기능 목록"
    ],
    "answer": 1,
    "okMsg": "Key takeaways = 핵심 요점입니다.",
    "explanationHtml": "Key takeaways = 핵심 요점입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "논문 초록의 <code>We propose...</code>가 해당하는 단계는?",
    "choices": [
      "Limitation (한계)",
      "Evaluation (실험 결과)",
      "Problem (기존 문제)",
      "Approach (제안 방법)"
    ],
    "answer": 3,
    "okMsg": "We propose/present = 제안 방법입니다.",
    "explanationHtml": "We propose/present = 제안 방법입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "논문 초록의 <code>Existing systems suffer from...</code>가 해당하는 단계는?",
    "choices": [
      "Caveat (단서)",
      "Conclusion (결론)",
      "Problem (기존 한계·문제)",
      "Evaluation (실험 결과)"
    ],
    "answer": 2,
    "okMsg": "suffer from = 기존 문제 제기입니다.",
    "explanationHtml": "suffer from = 기존 문제 제기입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "논문 초록의 <code>Our experiments show a 40% speedup.</code>가 해당하는 단계는?",
    "choices": [
      "Prerequisite (사전조건)",
      "Evaluation (실험 성과)",
      "Problem (문제)",
      "Non-goal (비목표)"
    ],
    "answer": 1,
    "okMsg": "experiments/benchmarks show = 평가 결과입니다.",
    "explanationHtml": "experiments/benchmarks show = 평가 결과입니다."
  },
  {
    "source": "EP.25 하",
    "stemHtml": "<code>Benchmark</code>의 뜻은?",
    "choices": [
      "코드 리뷰 라벨",
      "임시 우회책",
      "보안 취약점",
      "성능 비교 기준 및 측정 결과"
    ],
    "answer": 3,
    "okMsg": "Benchmark = 성능 비교 측정입니다.",
    "explanationHtml": "Benchmark = 성능 비교 측정입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "긴 영문 기술 문단에서 핵심 주장이 가장 높은 확률로 놓이는 위치는?",
    "choices": [
      "괄호 속 예시",
      "문단의 정중앙",
      "각주 번호",
      "문단의 첫 문장(Topic Sentence)"
    ],
    "answer": 3,
    "okMsg": "영어 기술 글은 두괄식(Topic Sentence)이 기본입니다.",
    "explanationHtml": "영어 기술 글은 두괄식(Topic Sentence)이 기본입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "기술 백서에서 숨겨진 제약이나 조건부 실패를 찾으려 할 때 스캐닝할 키워드는?",
    "choices": [
      "However / Caveat / Limitations / Trade-offs",
      "Introduction / Welcome / Abstract on every request",
      "Acknowledgements / References",
      "Copyright / Author"
    ],
    "answer": 0,
    "okMsg": "역접과 한계 표지판 뒤에 리스크가 나옵니다.",
    "explanationHtml": "역접과 한계 표지판 뒤에 리스크가 나옵니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>In contrast to X, our method uses O(1) memory.</code>에서 <code>In contrast to</code>의 뜻은?",
    "choices": [
      "X와 마찬가지로",
      "X의 결과로",
      "X와 대조적으로(달리)",
      "X 때문에"
    ],
    "answer": 2,
    "okMsg": "In contrast to = ~와 대조적으로입니다.",
    "explanationHtml": "In contrast to = ~와 대조적으로입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>Outperforms baseline by 3x</code>의 뜻은?",
    "choices": [
      "기존 기준 모델(baseline)보다 3배 뛰어난 성능을 낸다",
      "정확도 검증을 위해 기존 모델을 3번 반복 재실행한다",
      "부가 비용 때문에 기존 기준 모델보다 속도가 3배 느리다",
      "알고리즘은 다르지만 기존 기준 모델과 성능이 거의 같다"
    ],
    "answer": 0,
    "okMsg": "outperform = ~보다 뛰어난 성능을 내다입니다.",
    "explanationHtml": "outperform = ~보다 뛰어난 성능을 내다입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>Skimming</code>과 <code>Scanning</code>을 함께 쓰는 가장 이상적인 순서는?",
    "choices": [
      "참고문헌 목록부터 거꾸로 올라가며 본문을 정독한다",
      "결론 문단만 먼저 읽고 제목과 한계점은 절대 보지 않는다",
      "처음부터 끝까지 단어 하나씩 사전을 찾으며 정독한다",
      "Skimming으로 구조를 잡고 필요한 부분만 Scanning한다"
    ],
    "answer": 3,
    "okMsg": "숲(Skimming) → 키워드(Scanning) → 핵심 정독 순입니다.",
    "explanationHtml": "숲(Skimming) → 키워드(Scanning) → 핵심 정독 순입니다."
  },
  {
    "source": "EP.25 중",
    "stemHtml": "<code>At a glance</code>가 기술 문서 소제목으로 쓰일 때의 뜻은?",
    "choices": [
      "세부 소스코드 전체",
      "한눈에 보기(요약 개요)",
      "오류 코드 사전",
      "역사적 배경"
    ],
    "answer": 1,
    "okMsg": "At a glance = 한눈에 보기입니다.",
    "explanationHtml": "At a glance = 한눈에 보기입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "초록 <code>We cut memory by 60%; however, cold-start latency increases by 120ms.</code>에서 기술 도입 전 반드시 검토해야 할 리스크는?",
    "choices": [
      "메모리 사용량이 60% 늘어나 OOM 장애가 발생한다",
      "콜드 스타트 지연 120ms 증가가 서비스에 맞는지 검토한다",
      "초기 지연이 120ms 줄어들어 응답이 지나치게 빠르다",
      "메모리가 줄었고 단점이 없으므로 검토 없이 바로 도입한다"
    ],
    "answer": 1,
    "okMsg": "however 뒤의 120ms 콜드 스타트 증가가 핵심 트레이드오프입니다.",
    "explanationHtml": "however 뒤의 120ms 콜드 스타트 증가가 핵심 트레이드오프입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "<code>Evaluated on synthetic benchmarks; real-world workloads may vary.</code>라는 주의 문구의 실무적 의미는?",
    "choices": [
      "합성 데이터에서만 동작하고 실제 데이터에선 크래시가 난다",
      "벤치마크 실행 자체가 실패해 신뢰할 수 있는 결과가 없다",
      "인위적 벤치마크 결과라 실제 운영 성능은 다를 수 있다",
      "어떤 실제 운영 환경에서도 100% 동일한 성능이 보장된다"
    ],
    "answer": 2,
    "okMsg": "synthetic(인위적/합성) vs real-world(실제 운영)의 한계 명시입니다.",
    "explanationHtml": "synthetic(인위적/합성) vs real-world(실제 운영)의 한계 명시입니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "40페이지 영문 오픈소스 RFC를 5분 안에 의사결정용으로 읽어야 할 때 <strong>건너뛰어도 되는</strong> 부분은?",
    "choices": [
      "Abstract / TL;DR",
      "세부 바이트 패딩 예시나 부록(Appendix)의 긴 패킷 덤프",
      "Security Considerations & Caveats in production",
      "Goals & Non-goals"
    ],
    "answer": 1,
    "okMsg": "의사결정 1차 검토에서는 요약·목표·보안/한계를 먼저 보고 부록은 나중에 봅니다.",
    "explanationHtml": "의사결정 1차 검토에서는 요약·목표·보안/한계를 먼저 보고 부록은 나중에 봅니다."
  },
  {
    "source": "EP.25 상",
    "stemHtml": "<code>In a nutshell, zero-copy parsing doubles throughput, provided that input is valid UTF-8.</code>의 핵심 요약과 전제 조건은?",
    "choices": [
      "요약: 모든 인코딩에서 2배 빠름 / 전제: 별도 조건 없음",
      "요약: UTF-8 문자열을 삭제함 / 전제: 처리량이 절반일 때",
      "요약: 전체 처리량이 2배 줄어듦 / 전제: 입력 인코딩 무관",
      "요약: 제로카피 파싱으로 처리량 2배 / 전제: 유효한 UTF-8"
    ],
    "answer": 3,
    "okMsg": "In a nutshell(요약) + provided that(조건)의 결합입니다.",
    "explanationHtml": "In a nutshell(요약) + provided that(조건)의 결합입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "다음 5형식 문장에서 목적어와 목적격 보어의 관계를 올바르게 해석한 것은?<br><blockquote><code>This option keeps the audit buffer read-only.</code></blockquote>",
    "choices": [
      "이 옵션은 감사 버퍼를 읽기 전용 상태로 유지한다",
      "이 옵션은 감사 버퍼에게 읽기 전용 파일을 보낸다",
      "이 옵션은 감사 버퍼의 모든 데이터를 영구 삭제한다",
      "이 옵션은 읽기 전용 상태에서만 오류가 발생한다"
    ],
    "answer": 0,
    "okMsg": "keep + O(the audit buffer) + OC(read-only)는 '목적어를 보어 상태로 유지하다'라는 5형식입니다!",
    "explanationHtml": "5형식 동사 <code>keeps</code>가 목적어(<code>the audit buffer</code>)를 형용사 보어(<code>read-only</code>) 상태로 유지합니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "RFC 2119 기준에서 <code>The gateway SHALL reject unsigned packets.</code>의 요구 강도는?",
    "choices": [
      "완전 선택(MAY와 동일)",
      "절대 의무(MUST와 동일)",
      "단순 미래 예측(will과 동일)",
      "가벼운 권장(SHOULD보다 약함)"
    ],
    "answer": 1,
    "okMsg": "명세서와 계약서에서 SHALL은 MUST와 완전히 동일한 절대 의무입니다!",
    "explanationHtml": "RFC 2119에서 <code>MUST</code>, <code>SHALL</code>, <code>REQUIRED</code>는 예외 없는 1등급 절대 의무입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "네트워크 로그 <code>Traffic is routed from Seoul to Zurich via relay-09 on port 443.</code>에서 <code>via</code>의 뜻은?",
    "choices": [
      "~을 제외하고",
      "~을 경유하여",
      "~의 대가로",
      "~의 이전에"
    ],
    "answer": 1,
    "okMsg": "via는 중간 노드를 거쳐 지나가는 '~을 경유하여'를 뜻합니다!",
    "explanationHtml": "<code>via</code>(및 <code>through</code>)는 패킷이나 데이터가 통과하는 경유지를 나타냅니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "코드 로직 <code>if (!isVerified) drop();</code>과 의미가 정확히 일치하는 영어 표현은?",
    "choices": [
      "Drop the packet unless it is verified.",
      "Drop the packet provided that it is verified.",
      "Drop the packet because it is verified.",
      "Drop the packet due to verification."
    ],
    "answer": 0,
    "okMsg": "unless A는 'if (!A)'이므로 검증되지 않는 한 버린다는 1번이 정확합니다!",
    "explanationHtml": "<code>unless</code> = <code>if not</code>이므로 <code>if (!isVerified)</code>와 정확히 같습니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "다음 중 <code>hardly</code>가 들어간 문장의 정확한 해석은?<br><blockquote><code>The sandbox can hardly block kernel-level hooks.</code></blockquote>",
    "choices": [
      "샌드박스는 커널 수준 훅을 열심히 차단할 수 있다",
      "샌드박스는 커널 수준 훅을 거의 차단할 수 없다",
      "샌드박스는 커널 수준 훅을 반드시 차단해야 한다",
      "샌드박스는 커널 수준 훅을 자동으로 복구한다"
    ],
    "answer": 1,
    "okMsg": "hardly는 '열심히'가 아니라 '거의 ~하지 않는다'라는 준부정 부사입니다!",
    "explanationHtml": "<code>hardly</code>, <code>rarely</code>, <code>seldom</code>은 <code>not</code> 없이 문장을 부정합니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "원격 API 서버에서 사용자 데이터를 네트워크로 가져오는 함수 이름으로 가장 알맞은 접두사는?",
    "choices": [
      "fetch",
      "is",
      "has",
      "nit"
    ],
    "answer": 0,
    "okMsg": "네트워크·DB 원격 조회에는 지연과 실패 가능성을 암시하는 fetch를 씁니다!",
    "explanationHtml": "<code>fetch~</code>는 원격 조회, <code>get~</code>은 메모리/로컬 조회에 쓰는 것이 실무 관례입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "같은 요청을 여러 번 반복 호출해도 최초 1회 실행한 것과 동일한 결과를 보장하는 성질은?",
    "choices": [
      "Idempotent",
      "Ephemeral",
      "Quadratic",
      "Deprecated"
    ],
    "answer": 0,
    "okMsg": "Idempotent(멱등성)는 중복 재시도에도 상태가 망가지지 않는 핵심 성질입니다!",
    "explanationHtml": "결제·주문 API의 안전한 재시도 설계에서 <code>idempotent</code>는 필수 개념입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "Git 커밋 메시지 제목 <code>fix(relay): prevent header mutation</code>이 모범적인 이유로 알맞은 것은?",
    "choices": [
      "과거형 동사를 쓰고 마침표로 문장을 깔끔하게 끝냈기 때문이다",
      "접두사·명령형 동사원형·50자 이내를 지켰기 때문이다",
      "제목 안에 수정된 파일의 모든 줄 번호를 빠짐없이 나열했기 때문이다",
      "버그 수정 대신 새 기능(feat) 접두사를 대표로 붙였기 때문이다"
    ],
    "answer": 1,
    "okMsg": "접두사(fix) + 명령형(prevent) + 50자 이내 + 마침표 생략을 모두 지킨 모범 커밋입니다!",
    "explanationHtml": "<code>If applied, this commit will prevent header mutation.</code>에 정확히 들어맞습니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "코드 리뷰 댓글에서 <code>LGTM</code>과 <code>Nit:</code>이 각각 뜻하는 조합으로 옳은 것은?",
    "choices": [
      "LGTM: 승인함 / Nit: 사소한 제안(머지 안 막음)",
      "LGTM: 치명적 오류 / Nit: 검토 없이 즉시 병합 승인",
      "LGTM: 버그 재현 불가 / Nit: 임시 우회책 적용 요청",
      "LGTM: 하위 호환 파괴 / Nit: 배포 전 필수 보안 수정"
    ],
    "answer": 0,
    "okMsg": "LGTM(Looks Good To Me = 승인) / Nit(nitpick = 사소한 제안, 비차단)!",
    "explanationHtml": "전 세계 개발자 코드 리뷰에서 가장 많이 쓰이는 대표 약어 쌍입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "영문 릴리스 노트에서 <code>Breaking Changes: None.</code>이 사용자에게 알려 주는 사실은?",
    "choices": [
      "기존 코드의 하위 호환성을 깨뜨리는 변경이 없다",
      "이번 버전에는 수정된 버그가 단 하나도 없다",
      "기존 버전을 사용하는 모든 코드를 전면 수정해야 한다",
      "이번 릴리스는 테스트 없이 배포된 초안 버전이다"
    ],
    "answer": 0,
    "okMsg": "Breaking Changes: None은 기존 호출 코드를 깨뜨리지 않고 안전하게 업그레이드할 수 있다는 뜻입니다!",
    "explanationHtml": "<code>Breaking Changes: None</code>은 <code>fully backward compatible</code>과 같은 의미입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "다음 문장에서 진짜 <strong>주절의 본동사</strong>와 <strong>수식어 덩어리</strong>를 올바르게 찾은 것은?<br><blockquote><code>The payload returned by the legacy node triggered a timeout.</code></blockquote>",
    "choices": [
      "본동사: returned / 수식어: triggered a timeout",
      "본동사: triggered / 수식어: returned by the legacy node",
      "본동사: legacy / 수식어: The payload returned",
      "본동사: timeout / 수식어: by the legacy node"
    ],
    "answer": 1,
    "okMsg": "returned by the legacy node는 The payload를 꾸미는 과거분사 수식어이고, 진짜 본동사는 triggered입니다!",
    "explanationHtml": "<code>The payload [(which was) returned by the legacy node] triggered a timeout.</code> 구조입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "다음 두 문장의 <strong>인과 방향</strong>을 올바르게 구별한 것은?<br><blockquote>(A) <code>The rewrite resulted in a mismatch.</code><br>(B) <code>The mismatch resulted from the rewrite.</code></blockquote>",
    "choices": [
      "(A)는 재작성이 원인이고, (B)는 불일치가 원인이다",
      "(A)와 (B) 모두 재작성이 원인이고 불일치가 결과이다",
      "(A)와 (B) 모두 불일치가 원인이고 재작성이 결과이다",
      "(A)는 조건문이고, (B)는 대조문이다"
    ],
    "answer": 1,
    "okMsg": "result in은 [원인→결과], result from은 [결과←원인]이므로 주어·목적어 위치가 바뀐 두 문장은 결국 같은 인과(재작성 → 불일치)를 뜻합니다!",
    "explanationHtml": "(A) 재작성 → 불일치, (B) 불일치 ← 재작성이므로 두 문장 모두 ‘재작성이 원인, 불일치가 결과’입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "다음 성능 조건 3개를 부등호로 바르게 옮긴 조합은?<br><blockquote>ㄱ. <code>up to 50ms</code> / ㄴ. <code>at least 64KB</code> / ㄷ. <code>exceed 512MB</code></blockquote>",
    "choices": [
      "ㄱ: ≤ 50ms, ㄴ: ≥ 64KB, ㄷ: 512MB 초과",
      "ㄱ: ≥ 50ms, ㄴ: ≤ 64KB, ㄷ: 512MB 미만",
      "ㄱ: 50ms 미만, ㄴ: 64KB 초과, ㄷ: ≤ 512MB",
      "ㄱ: ≤ 50ms, ㄴ: 64KB 초과, ㄷ: ≥ 512MB"
    ],
    "answer": 0,
    "okMsg": "up to(이하 ≤) / at least(이상 ≥) / exceed(초과)!",
    "explanationHtml": "경계값 포함 여부(<code>up to / at least</code>는 포함, <code>exceed / under</code>는 불포함)를 정확히 구분해야 합니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "다음 보기 중 <strong>실무 문서·협업 용어의 뜻이 모두 옳은 것만</strong> 고른 것은?<br><blockquote>ㄱ. <code>Workaround</code> → 정식 수정 전까지 장애를 피하는 임시 우회책<br>ㄴ. <code>Non-goals</code> → 설계 문서(RFC)에서 의도적으로 제외한 범위<br>ㄷ. <code>XY Problem</code> → 진짜 목표(X)를 숨기고 엉뚱한 우회 수단(Y)만 묻는 실수</blockquote>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": 3,
    "okMsg": "Workaround, Non-goals, XY Problem 세 가지 모두 정확하게 설명되었습니다!",
    "explanationHtml": "ㄱ, ㄴ, ㄷ 모두 실무 공학 영어의 핵심 개념을 정확히 기술하고 있습니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "시간 복잡도 설명 <code>When input size doubles, runtime quadruples.</code>에 해당하는 빅오 표기와 영어 명칭은?",
    "choices": [
      "O(n) — linear time",
      "O(log n) — logarithmic time",
      "O(n²) — quadratic time",
      "O(1) — constant time"
    ],
    "answer": 2,
    "okMsg": "입력이 2배가 될 때 실행 시간이 4배(2^2)로 뛰면 O(n^2) quadratic time입니다!",
    "explanationHtml": "<code>doubles</code> → <code>quadruples</code>는 $n^2$에 비례하는 <code>quadratic time</code>의 대표적 특징입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "영문 논문 초록이나 기술 백서를 속독할 때 <strong>숨겨진 제약 조건이나 리스크를 가장 빨리 찾기 위해 스캐닝(Scanning)해야 할 핵심 표지판 단어</strong>는?",
    "choices": [
      "However / Caveat / Limitations",
      "Acknowledgements / References / Appendix",
      "Greeting / Title / Copyright",
      "Installation / License / Logo"
    ],
    "answer": 0,
    "okMsg": "글쓴이가 숨기고 싶거나 반드시 주의해야 할 한계점은 언제나 However, Caveat, Limitations 뒤에 나옵니다!",
    "explanationHtml": "<code>However</code>, <code>One caveat is that</code>, <code>Limitations</code>는 기술 문서의 핵심 제약과 함정을 드러내는 표지판입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "다음 4개 영문 문장 중 <strong>문법 오류가 숨어 있는 문장</strong>은 어느 것인가?",
    "choices": [
      "The token the Seoul module sent failed checksum validation under default rules.",
      "Allocated on boot, the shadow buffer stores raw tokens.",
      "The server rejected the key, that triggered an immediate alert.",
      "All sensitive keys must not be logged in plain text."
    ],
    "answer": 2,
    "okMsg": "콤마 뒤 계속적 용법에는 that을 쓸 수 없고 which(, which triggered ~)를 써야 합니다!",
    "explanationHtml": "1번(목적격 관계대명사 생략), 2번(수동 분사구문), 4번(조동사 수동태)은 모두 올바르며, 3번만 콤마 뒤 <code>that</code> 오류입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "다음 API 스펙과 에러 로그를 함께 분석했을 때, <strong>장애의 근본 원인과 올바른 수정 방향</strong>은?<br><blockquote>스펙: <code>parseV2(bytes, strict = true) — Throws ChecksumError by default. Breaking change in v2.0.</code><br>로그: <code>Caused by: ChecksumError: Expected 0x4F2A, got 0x4F2E at app.py:88</code></blockquote>",
    "choices": [
      "app.py:88 예외 처리 추가 및 4바이트 변조 원인 제거",
      "v2.0은 하위 호환이 100% 유지되므로 app.py:88을 건드리지 말고 로그 레벨만 숨겨야 한다",
      "strict 기본값이 false이므로 null 반환을 막기 위해 bytes 인자를 빈 문자열로 바꿔야 한다",
      "app.py:88은 외부 표준 라이브러리이므로 운영체제 커널을 구버전으로 다운그레이드해야 한다"
    ],
    "answer": 0,
    "okMsg": "Breaking change(기본 예외 발생) 대응(try-catch) + 체크섬 불일치(Expected vs got) 근본 원인 해결이 정답입니다!",
    "explanationHtml": "<code>strict = true</code> 기본값으로 예외가 발생하므로 <code>app.py:88</code> 예외 처리와 체크섬 불일치 원인 해결이 모두 필요합니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "코드 리뷰에서 상대방이 <em>“Keeping the cache may serve stale data for 30 seconds.”</em>라고 우려를 표했을 때, <strong>3단 쿠션 공식(인정 → 근거 → 완화책)</strong>을 가장 완벽하게 구현한 답글은?",
    "choices": [
      "No, your concern is completely wrong. We definitely need the cache, so please approve this PR immediately.",
      "Fair concern. We trade 30s staleness for 10x lower latency; we added write invalidation to mitigate risk.",
      "Good catch! I deleted the entire cache module and reverted all commits without running any unit tests.",
      "Nit: Could you please stop leaving blocking review comments on my PR? This topic is totally out of scope."
    ],
    "answer": 1,
    "okMsg": "우려 인정(fair concern) → 트레이드오프 근거(trade A for B) → 완화책(mitigate via invalidation)까지 1부 핵심이 모두 집약된 모범 답글입니다!",
    "explanationHtml": "2번이 정중한 인정, 객관적 트레이드오프 근거, 구체적 완화 대안을 모두 갖춘 최상의 협업 응답입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "다음 영문 릴리스 노트 v2.5.0을 읽고 <strong>사실과 일치하지 않는 것</strong>을 고르면?<br><blockquote><code>Summary: Enforces RFC 2119 header integrity and switches Babel-Link to opt-in mode. Bug Fixes: Removed O(n^2) proc_x scanner, cutting p99 latency on 64KB payloads from 3072ms to 4ms (Closes #9042). Breaking Changes: None.</code></blockquote>",
    "choices": [
      "바벨-링크는 이제 기본 강제가 아니라 사용자가 명시적으로 선택하는 opt-in 모드로 전환되었다",
      "64KB 페이로드의 p99 지연 시간이 3072ms에서 4ms로 대폭 감소했다",
      "이 릴리스가 병합되면서 연결된 이슈 #9042가 함께 닫혔다",
      "하위 호환성이 깨졌으므로 기존 v2.4 클라이언트는 전면 재작성이 필수이다"
    ],
    "answer": 3,
    "okMsg": "Breaking Changes: None이라고 명시되어 있으므로 기존 v2.4 클라이언트와 하위 호환이 유지됩니다!",
    "explanationHtml": "<code>Breaking Changes: None</code>이므로 하위 호환성이 유지되어 4번이 사실과 다릅니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "3형식 <code>The parser validates the header.</code>의 목적어는?",
    "choices": [
      "validates",
      "the header",
      "The parser",
      "없음"
    ],
    "answer": 1,
    "okMsg": "동사 validates의 목적어는 the header입니다.",
    "explanationHtml": "동사 validates의 목적어는 the header입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "5형식 <code>The flag keeps the port open.</code>의 해석은?",
    "choices": [
      "플래그가 삭제된다",
      "포트가 플래그를 보낸다",
      "플래그가 포트를 열린 상태로 유지한다",
      "플래그가 포트를 닫는다"
    ],
    "answer": 2,
    "okMsg": "keep + O + OC(open) 5형식입니다.",
    "explanationHtml": "keep + O + OC(open) 5형식입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "현재완료 <code>The key has expired.</code>가 뜻하는 현재 상태는?",
    "choices": [
      "키가 내일 만료될 예정이다",
      "키가 영구 유효하다",
      "키가 이미 만료되어 지금도 무효다",
      "키가 지금 막 발급되었다"
    ],
    "answer": 2,
    "okMsg": "현재완료는 현재 상태 지속을 나타냅니다.",
    "explanationHtml": "현재완료는 현재 상태 지속을 나타냅니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "수동태 <code>Memory must be freed.</code>의 해석은?",
    "choices": [
      "할당된 메모리를 임의로 해제하면 안 된다",
      "운영체제 없이 메모리가 스스로 할당한다",
      "메모리는 반드시 해제되어야 한다",
      "이미 모든 메모리가 비어 있는 상태다"
    ],
    "answer": 2,
    "okMsg": "must be + p.p. 의무 수동태입니다.",
    "explanationHtml": "must be + p.p. 의무 수동태입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>on port 443</code>에 <code>on</code>을 쓰는 이유는?",
    "choices": [
      "행위자라서",
      "메모리 상자 내부라서",
      "정확한 시각이라서",
      "포트·OS·서버 같은 플랫폼 표면 위를 뜻하기 때문"
    ],
    "answer": 3,
    "okMsg": "포트와 OS에는 on을 씁니다.",
    "explanationHtml": "포트와 OS에는 on을 씁니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>RFC 2119</code>에서 <code>SHOULD</code>의 강도는?",
    "choices": [
      "단순 미래",
      "강력 권고(타당한 사유 없으면 준수)",
      "절대 금지",
      "완전 선택"
    ],
    "answer": 1,
    "okMsg": "SHOULD = RECOMMENDED입니다.",
    "explanationHtml": "SHOULD = RECOMMENDED입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>The bug the team found was critical.</code>의 본동사는?",
    "choices": [
      "team",
      "found",
      "was",
      "bug"
    ],
    "answer": 2,
    "okMsg": "the team found는 목적격 관계절 생략입니다.",
    "explanationHtml": "the team found는 목적격 관계절 생략입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>Given a valid key, access is granted.</code>에서 <code>Given</code>은?",
    "choices": [
      "~을 무시하고",
      "~이 주어졌을 때",
      "~에도 불구하고",
      "~을 삭제해"
    ],
    "answer": 1,
    "okMsg": "Given = ~이 주어졌을 때입니다.",
    "explanationHtml": "Given = ~이 주어졌을 때입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>Retry unless the error is 400.</code>의 뜻은?",
    "choices": [
      "발생한 400 에러를 로그 없이 무시하라",
      "응답 에러가 400일 때만 요청을 재시도하라",
      "에러가 400이 아닌 한 재시도하라",
      "어떤 에러가 나도 절대 재시도하지 마라"
    ],
    "answer": 2,
    "okMsg": "unless = if not입니다.",
    "explanationHtml": "unless = if not입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>The crash stemmed from a bad config.</code>에서 원인은?",
    "choices": [
      "The crash by default",
      "stemmed",
      "from",
      "a bad config"
    ],
    "answer": 3,
    "okMsg": "stem from = 결과 ← 원인입니다.",
    "explanationHtml": "stem from = 결과 ← 원인입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>at most 5 retries</code>의 최대 허용 횟수는?",
    "choices": [
      "5회",
      "무제한",
      "6회",
      "4회"
    ],
    "answer": 0,
    "okMsg": "at most 5 = ≤ 5입니다.",
    "explanationHtml": "at most 5 = ≤ 5입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>Neither A nor B works.</code>의 뜻은?",
    "choices": [
      "둘 다 작동한다",
      "B만 작동한다",
      "A도 B도 둘 다 작동하지 않는다",
      "A만 작동한다"
    ],
    "answer": 2,
    "okMsg": "Neither A nor B는 양쪽 부정입니다.",
    "explanationHtml": "Neither A nor B는 양쪽 부정입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "불리언 변수 이름으로 가장 적절한 것은?",
    "choices": [
      "getPerm",
      "permFlag2",
      "hasPermission",
      "isNotDenied by default"
    ],
    "answer": 2,
    "okMsg": "긍정형 is/has/can/should가 정석입니다.",
    "explanationHtml": "긍정형 is/has/can/should가 정석입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "스택트레이스에서 최초 근본 원인을 가리키는 키워드는?",
    "choices": [
      "Deprecated:",
      "Caused by:",
      "Returns:",
      "Optional:"
    ],
    "answer": 1,
    "okMsg": "Caused by:가 근본 원인입니다.",
    "explanationHtml": "Caused by:가 근본 원인입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "<code>O(n log n)</code>보다 증가 속도가 빠른(느린) 복잡도는?",
    "choices": [
      "O(log n) logarithmic time",
      "O(1) constant time",
      "O(n²) quadratic time",
      "O(n) linear time"
    ],
    "answer": 2,
    "okMsg": "O(n²) > O(n log n)입니다.",
    "explanationHtml": "O(n²) > O(n log n)입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "초당 처리 요청 수(req/s)를 뜻하는 지표는?",
    "choices": [
      "Overhead",
      "Latency",
      "Threshold by default",
      "Throughput"
    ],
    "answer": 3,
    "okMsg": "Throughput = 처리량입니다.",
    "explanationHtml": "Throughput = 처리량입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "API 명세에서 <code>Breaking change</code>의 뜻은?",
    "choices": [
      "사소한 오타 수정",
      "성능 최적화",
      "하위 호환성을 깨뜨리는 변경",
      "내부 주석 추가"
    ],
    "answer": 2,
    "okMsg": "기존 호출 코드 수정이 필요한 변경입니다.",
    "explanationHtml": "기존 호출 코드 수정이 필요한 변경입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "Git 커밋 제목의 표준 동사 형태는?",
    "choices": [
      "명령형 동사원형 (Add, Fix)",
      "진행형 (Adding, Fixing)",
      "과거형 (Added, Fixed)",
      "수동태 (Was fixed)"
    ],
    "answer": 0,
    "okMsg": "If applied, this commit will [동사원형]입니다.",
    "explanationHtml": "If applied, this commit will [동사원형]입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "버그 리포트의 임시 우회책 섹션 이름은?",
    "choices": [
      "Caveat",
      "Workaround",
      "Non-goals",
      "Prerequisites"
    ],
    "answer": 1,
    "okMsg": "Workaround = 임시 우회책입니다.",
    "explanationHtml": "Workaround = 임시 우회책입니다."
  },
  {
    "source": "EP.26 하",
    "stemHtml": "기술 블로그 핵심 요약 약어는?",
    "choices": [
      "TL;DR",
      "LGTM",
      "MRE",
      "WIP"
    ],
    "answer": 0,
    "okMsg": "TL;DR = Too Long; Didn't Read입니다.",
    "explanationHtml": "TL;DR = Too Long; Didn't Read입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>The server sends the client a token</code>(A) vs <code>makes the token valid</code>(B)의 형식 쌍은?",
    "choices": [
      "(A) 5형식 / (B) 4형식",
      "둘 다 3형식",
      "둘 다 4형식",
      "(A) 4형식 / (B) 5형식"
    ],
    "answer": 3,
    "okMsg": "sends IO DO(4형식), makes O OC(5형식)입니다.",
    "explanationHtml": "sends IO DO(4형식), makes O OC(5형식)입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>signed with key-A by auth-node</code>에서 도구와 행위자는?",
    "choices": [
      "도구: auth-node / 행위자: key-A",
      "key-A와 auth-node 둘 다 서명 도구",
      "도구: key-A / 행위자: auth-node",
      "key-A와 auth-node 둘 다 서명 행위자"
    ],
    "answer": 2,
    "okMsg": "with=도구, by=행위자입니다.",
    "explanationHtml": "with=도구, by=행위자입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>The file was encrypted</code> vs <code>has been encrypted</code>의 차이는?",
    "choices": [
      "전자는 미래, 후자는 과거",
      "전자는 과거 사건, 후자는 지금도 암호화된 상태 강조",
      "전자는 능동, 후자는 수동",
      "차이가 없다"
    ],
    "answer": 1,
    "okMsg": "현재완료 수동태는 현재 상태 유지를 강조합니다.",
    "explanationHtml": "현재완료 수동태는 현재 상태 유지를 강조합니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>result in</code>과 <code>result from</code>의 화살표 방향 쌍은?",
    "choices": [
      "result in: 결과←원인 / result from: 원인→결과",
      "result in과 result from 둘 다 원인→결과 방향",
      "result in: 원인→결과 / result from: 결과←원인",
      "result in과 result from 둘 다 결과←원인 방향"
    ],
    "answer": 2,
    "okMsg": "in은 결과로, from은 원인으로부터입니다.",
    "explanationHtml": "in은 결과로, from은 원인으로부터입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>While v1 uses XML, v2 uses JSON.</code>에서 <code>While</code>의 뜻은?",
    "choices": [
      "~하지 않는 한(조건)",
      "~하는 동안에(시간)",
      "~인 반면에(대조)",
      "~이기 때문에(원인)"
    ],
    "answer": 2,
    "okMsg": "두 버전 대조 시 While = whereas입니다.",
    "explanationHtml": "두 버전 대조 시 While = whereas입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>Not all errors are fatal.</code>과 <code>None of the errors are fatal.</code>의 차이는?",
    "choices": [
      "전자는 전체 부정(0건), 후자는 부분 부정(일부)을 뜻한다",
      "전자는 부분 부정(일부 치명적), 후자는 전체 부정(0건)",
      "두 문장 모두 모든 에러가 치명적이라는 강한 긍정이다",
      "강조 어감만 다를 뿐 논리적 의미 차이는 전혀 없다"
    ],
    "answer": 1,
    "okMsg": "Not all(부분) vs None(전체)입니다.",
    "explanationHtml": "Not all(부분) vs None(전체)입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "<code>Concurrency</code>와 <code>Parallelism</code>의 핵심 차이는?",
    "choices": [
      "동시성은 작업 처리 구조, 병렬성은 물리적 동시 실행",
      "동시성은 멀티코어 필수, 병렬성은 단일코어 전용 개념",
      "두 용어 모두 디스크 영구 저장 방식을 가리키는 말이다",
      "문맥상 표현만 다를 뿐 기술적 의미 차이는 전혀 없다"
    ],
    "answer": 0,
    "okMsg": "dealing with vs executing simultaneously입니다.",
    "explanationHtml": "dealing with vs executing simultaneously입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "PR 본문에 <code>Closes #42</code>를 쓰는 이유는?",
    "choices": [
      "병합과 동시에 이슈 #42를 저장소에서 삭제하기 위해",
      "검토가 끝나지 않은 PR을 Draft 상태로 바꾸기 위해",
      "연결된 이슈가 있으면 CI 테스트를 생략하기 위해서다",
      "PR 병합 시 이슈 #42를 자동 종료하고 연결하기 위해"
    ],
    "answer": 3,
    "okMsg": "자동 이슈 종료 및 추적 연결입니다.",
    "explanationHtml": "자동 이슈 종료 및 추적 연결입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "코드 리뷰 <code>Nit: Could we rename x?</code>의 의미는?",
    "choices": [
      "사소한 네이밍 제안이며 머지를 막지 않는다",
      "치명적 버그가 발견되어 머지를 차단한다는 뜻",
      "리뷰를 마쳤고 별도 수정 없이 이미 승인했다",
      "설계가 잘못되었으니 PR을 즉시 닫으라는 요청"
    ],
    "answer": 0,
    "okMsg": "Nit는 비차단 사소 제안입니다.",
    "explanationHtml": "Nit는 비차단 사소 제안입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "설계 문서(RFC)에서 <code>Non-goals</code>와 <code>Trade-offs</code>의 역할은?",
    "choices": [
      "이번 릴리스 배포에 포함될 커밋 해시와 작성자 목록 정리",
      "범위 제한(Non-goals)과 득실 명시(Trade-offs)",
      "라이브러리 초기 설치 절차와 오픈소스 라이선스 전문 안내",
      "운영 장애 시 발생한 에러 스택트레이스와 원시 로그 기록"
    ],
    "answer": 1,
    "okMsg": "RFC의 핵심 의사결정 방패입니다.",
    "explanationHtml": "RFC의 핵심 의사결정 방패입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "질문글에서 <code>MRE</code>와 <code>sanitize</code>가 함께 필요한 이유는?",
    "choices": [
      "질문글에서 불필요한 에러 메시지를 숨기기 위해",
      "최소 코드로 재현성을 높이고 기밀 유출을 막기 위해",
      "답변이 달리기 전에 질문을 자동으로 닫기 위해서다",
      "전체 코드를 길게 올리고 비밀번호까지 공개하기 위해"
    ],
    "answer": 1,
    "okMsg": "재현성과 보안의 동시 확보입니다.",
    "explanationHtml": "재현성과 보안의 동시 확보입니다."
  },
  {
    "source": "EP.26 중",
    "stemHtml": "릴리스 노트에서 <code>Bug Fixes</code>와 <code>Breaking Changes</code>의 구분은?",
    "choices": [
      "두 섹션 모두 정식 패치 전 임시 우회책 목록이다",
      "전자는 새 기능 추가, 후자는 문서 오타 수정 목록",
      "표현만 다를 뿐 릴리스 노트에서 구분 차이가 없다",
      "전자는 수정된 버그, 후자는 코드 수정이 필요한 변경"
    ],
    "answer": 3,
    "okMsg": "업그레이드 리스크 판단의 핵심 섹션입니다.",
    "explanationHtml": "업그레이드 리스크 판단의 핵심 섹션입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "문법 오류가 있는 문장은?",
    "choices": [
      "The proxy modified the header, which broke validation.",
      "The proxy modified the header, that broke validation.",
      "The token the client sent expired.",
      "Allocated on boot, the buffer holds keys."
    ],
    "answer": 1,
    "okMsg": "콤마 뒤 계속적 용법에는 that을 쓸 수 없습니다.",
    "explanationHtml": "콤마 뒤 계속적 용법에는 that을 쓸 수 없습니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "최종 릴리즈 체크리스트 문장의 의미로 가장 알맞은 것은?<br><blockquote><code>All breaking changes must be documented before tagging v2.0.</code></blockquote>",
    "choices": [
      "v2.0 태그 전에 하위 호환성 깨짐 변경을 문서화해야 한다",
      "v2.0 태그를 붙인 뒤에는 모든 변경 사항 문서를 삭제해도 된다",
      "하위 호환성 변경 사항은 v2.0 이후 릴리즈로 자동 이관된다",
      "문서화되지 않은 변경 사항만 v2.0 태그에 포함할 수 있다"
    ],
    "answer": 0,
    "okMsg": "breaking changes = 하위 호환성을 깨뜨리는 변경, must be documented before tagging = 태그 전에 문서화 필수!",
    "explanationHtml": "<code>must be documented before tagging</code>은 릴리즈 태그 생성 전에 문서화가 완료되어야 한다는 의무 조항입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "규칙 <code>Alert if latency is at least 50ms or memory exceeds 512MB.</code>에서 알람이 <strong>안 울리는</strong> 상태는?",
    "choices": [
      "지연 50ms, 메모리 512MB",
      "지연 55ms, 메모리 400MB",
      "지연 49ms, 메모리 513MB",
      "지연 49ms, 메모리 512MB"
    ],
    "answer": 3,
    "okMsg": "49 < 50이고 512는 exceeds 512에 걸리지 않으므로 안전합니다.",
    "explanationHtml": "49 < 50이고 512는 exceeds 512에 걸리지 않으므로 안전합니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "<code>RFC: MUST verify signature, SHOULD use TLS 1.3, MAY cache keys.</code>에서 스펙 위반은?",
    "choices": [
      "TLS 1.3을 켜고 키를 캐시했으나 서명 검증을 생략했다",
      "서명을 검증하고 문서화된 예외로 TLS 1.2를 임시 사용했다",
      "서명을 검증하고 키를 캐시하며 TLS 1.3을 켰다",
      "서명을 검증하고 TLS 1.3을 켰으며 키는 캐시하지 않았다"
    ],
    "answer": 0,
    "okMsg": "MUST(서명 검증) 생략은 무조건 위반입니다.",
    "explanationHtml": "MUST(서명 검증) 생략은 무조건 위반입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "<code>Trade-off: We trade memory for O(1) lookup; to mitigate OOM, we cap cache at 256MB.</code>의 분석은?",
    "choices": [
      "메모리 부족(OOM)이 발생해야 비로소 캐시가 켜진다",
      "조회 속도를 위해 캐시를 256MB 이상으로 무제한 늘린다",
      "메모리를 0으로 줄이기 위해 O(1) 조회 성능을 포기한다",
      "O(1) 조회를 얻으려 메모리를 쓰되 256MB로 OOM을 막는다"
    ],
    "answer": 3,
    "okMsg": "trade A for B + mitigate 위험 완화 결합입니다.",
    "explanationHtml": "trade A for B + mitigate 위험 완화 결합입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "<code>Release v3.0.0: Removed deprecated v1 API (Breaking change). Fixed O(n^2) leak (Closes #99).</code>를 보고 v1 사용자 팀이 해야 할 일은?",
    "choices": [
      "해결된 이슈 #99를 확인을 위해 수동으로 다시 연다",
      "O(n^2) 메모리 누수를 유지하기 위해 자동 테스트를 끈다",
      "v1이 삭제되었으므로 업그레이드 전에 v2/v3로 교체한다",
      "하위 호환이 유지되므로 코드 수정 없이 바로 업그레이드한다"
    ],
    "answer": 2,
    "okMsg": "Breaking change(v1 삭제) 대응이 필수입니다.",
    "explanationHtml": "Breaking change(v1 삭제) 대응이 필수입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "<code>I've tried increasing pool size to 50, but connections still time out under 200 concurrent users.</code>가 좋은 질문인 이유는?",
    "choices": [
      "원하는 진짜 목표를 숨겨 XY Problem을 완벽히 구현했다",
      "재현이 잘 되도록 민감한 DB 비밀번호까지 함께 포함했다",
      "시도(pool=50)·증상(timeout)·부하(200명)가 다 담겼다",
      "직접 해 본 시도 없이 해결책 코드만 간결하게 요구했다"
    ],
    "answer": 2,
    "okMsg": "구체적 시도·수치·증상이 완비된 모범 질문입니다.",
    "explanationHtml": "구체적 시도·수치·증상이 완비된 모범 질문입니다."
  },
  {
    "source": "EP.26 상",
    "stemHtml": "<code>In a nutshell, v2 cuts p99 latency by 70%; however, one caveat is that writes are no longer strictly atomic.</code>에서 도입 시 가장 주의할 점은?",
    "choices": [
      "쓰기가 완벽히 원자적이라 어떤 정합성 장애도 없다",
      "원자성이 약화되므로 결제·이체 같은 구간엔 신중해야 한다",
      "성능 최적화 과정에서 데이터 읽기 기능이 완전히 삭제되었다",
      "p99 응답 지연이 70% 늘어나므로 전체 속도가 크게 느려진다"
    ],
    "answer": 1,
    "okMsg": "however + caveat + no longer atomic이 핵심 경고입니다.",
    "explanationHtml": "however + caveat + no longer atomic이 핵심 경고입니다."
  }
];
