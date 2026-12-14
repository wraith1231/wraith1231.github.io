/* =========================================================
   전공 웹소설 도서관 — 인터랙티브 책장 포털 (assets/portal.js)
   카테고리별 책장 전환(◀/▶, 키보드 ←/→, 스와이프) + 책 상세 모달
   ========================================================= */
(function () {
  "use strict";

  var SHELVES = [
    {
      id: "cs-core",
      name: "범용 컴퓨터과학",
      desc: "언어론 · C프로그래밍 · 자료구조 · 컴퓨터구조 · 디자인 패턴 핵심 5권",
      books: [
        {
          id: "pl2",
          course: "프로그래밍 언어론 (신작)",
          spineLabel: "프로그래밍 언어론",
          vol: "신작 · 30화",
          title: "교수대의 태엽 사형수와 일곱 번의 구문 붕괴",
          genre: "중세사극 피카레스크 · 타임 루프 블랙 코미디",
          badge: "신작 완결 · 전 30화 · 310문항",
          synopsis:
            "“완벽한 언어 따윈 없다. 빠르면 위험하고, 안전하면 까다롭고, 유연하면 느릴 뿐—그 영원한 트레이드오프 위에서 버텨 내는 거지.” 14세기 발데마르 왕국 《구문성》의 타임 루프 태엽 사형수 철제 7호와 외계인 서기 세라피온이 어휘·BNF·LL/LR·의미론·바인딩·스코프·제네릭/변성/ADT·활성화 레코드·예외/RAII·vtable·클로저·람다·지연 평가·세대별 GC·Rust 소유권·async/Actor/CSP·Prolog·IR/JIT까지 정복하는 30화 장편.",
          href: "pl2/index.html",
          color: "#b91c1c",
          height: 280,
          width: 92
        },
        {
          id: "c-prog",
          course: "C프로그래밍",
          spineLabel: "C프로그래밍",
          vol: "18화",
          title: "널 포인터 공작가의 패배 플래그",
          genre: "근미래 SF · 로판 스포츠 블랙코미디",
          badge: "리메이크 완결 · 전 18화 공개",
          synopsis:
            "결승 종료 3초 전, 구단주의 ‘약혼 폭죽 매크로’로 쫓겨난 낯가림 천재 코더 백서율. 라이벌 에이스 강시우와 손잡고 순수 C 펌웨어로 스폰서 카르텔을 뒤집는 리메이크 완결편.",
          href: "c-prog/index.html",
          color: "#2b6b9c",
          height: 252,
          width: 82
        },
        {
          id: "ds2",
          course: "자료구조 (신작)",
          spineLabel: "자료구조",
          vol: "신작 · 30화",
          title: "붕괴 30일 전의 미궁 생태계",
          genre: "근미래 던전 아카데미 · 재난물 · 회귀물",
          badge: "신작 완결 · 전 30화 · 310문항",
          synopsis:
            "“데이터에 알맞은 구조를 고르는 건 결국, 각자가 맡은 자리를 지키며 서로를 연결하는 일과 똑같아.” 붕괴 30일 전으로 회귀한 사이보그 관제 리드 강유진이 은빛 용족 세라핌·원소 정령·안드로이드 동료들과 함께 ADT·빅오·스택·큐·연결리스트·트리·힙·허프만·패자트리·BST·AVL·레드블랙·B/B+트리·해싱·그래프·MST·다익스트라·위상정렬까지 완주하는 30화 장편.",
          href: "ds2/index.html",
          color: "#6d28d9",
          height: 278,
          width: 92
        },
        {
          id: "ca",
          course: "컴퓨터구조",
          spineLabel: "컴퓨터구조",
          vol: "18화",
          title: "클럭이 뛰는 심장",
          genre: "실리콘 아키텍처 스릴러",
          badge: "완결 · 전 18화 · 420문항",
          synopsis:
            "“0과 1 사이의 0.4나노초 지연—그 미세한 부정맥이 실리콘 심장 전체를 멈추려 한다.” K-9 선임 논리설계자 서이안이 논리게이트·마이크로코드·파이프라인·캐시·DMA·병렬처리로 크로노스 칩셋의 음모를 파헤치는 5막 18화 스릴러.",
          href: "ca/index.html",
          color: "#b45309",
          height: 258,
          width: 88
        },
        {
          id: "dp",
          course: "디자인 패턴",
          spineLabel: "디자인 패턴",
          vol: "26화",
          title: "상속 계급의 고딕 성채",
          genre: "포스트 아포칼립스 · 고딕 부조리 복수극",
          badge: "완결 · 전 26화 · 270문항",
          synopsis:
            "“상속으로 묶인 300년 신분제를, 조합과 GoF 23대 패턴으로 단칼에 해체한다.” 폐허의 고딕 성채 《오브젝트빌》에서 추방당한 사이보그 아키텍트 베르너가 옛 파트너 마르쿠스·외계인 장인·도자기 골렘과 함께 SOLID·전략·옵저버·데코레이터·팩토리·싱글턴·빌더·프로토타입·어댑터·퍼사드·컴포지트·브리지·플라이웨이트·프록시·커맨드·템플릿·이터레이터·상태·책임연쇄·중재자·메멘토·비지터·인터프리터·MVC·안티패턴까지 완주하는 26화 장편.",
          href: "dp/index.html",
          color: "#4338ca",
          height: 274,
          width: 90
        }
      ]
    },
    {
      id: "ai-sim",
      name: "AI · 시뮬레이션",
      desc: "입문자 눈높이로 풀어낸 머신러닝 & 시뮬레이션 신작 26화 장편",
      books: [
        {
          id: "sim2",
          course: "시뮬레이션",
          spineLabel: "시뮬레이션",
          vol: "26화",
          title: "확률이라는 이름의 마녀사냥",
          genre: "하드 SF · 현대극 사회파 미스터리",
          badge: "신작 완결 · 전 26화 · 410문항",
          synopsis:
            "“인간은 거짓말해도 알고리즘은 거짓말하지 않는다?” 조작된 94.8% 경보로 마녀사냥당하는 동네를 구하기 위해 입문자 눈높이로 몬테카를로·대기행렬·이산사건·합동법·카이제곱 검정을 파헤치는 26화 장편.",
          href: "sim2/index.html",
          color: "#d97706",
          height: 270,
          width: 92
        },
        {
          id: "ml2",
          course: "머신러닝",
          spineLabel: "머신러닝",
          vol: "26화",
          title: "100번째 회귀의 손실함수",
          genre: "현대 판타지 헌터물 · 타임루프",
          badge: "신작 완결 · 전 26화 · 410문항",
          synopsis:
            "“완벽한 손실 0은 과적합일 뿐, 적당한 오차를 품고 일반화하며 살아가는 게 인생이야.” 99번의 회귀를 데이터로 바꾼 C급 분석관 차현서와 함께 분류·회귀·군집·SVM·CNN·트랜스포머·DQN을 정복하는 26화 장편.",
          href: "ml2/index.html",
          color: "#0284c7",
          height: 262,
          width: 92
        }
      ]
    },
    {
      id: "math",
      name: "수학 3부작",
      desc: "백지 서기 유하민의 증기 항로 연작 · 기초수학부터 ML 수학까지",
      books: [
        {
          id: "math1",
          course: "기초수학 · 기초미적분",
          spineLabel: "기초수학·미적분",
          vol: "1부 · 36화",
          title: "백지 서기의 증기 항로",
          genre: "스팀펑크 항해 추리 · 수학 3부작 1부",
          badge: "1부 완결 · 전 36화 · 1,480문항",
          synopsis:
            "“바닥에서 한 줄씩 쌓아 올리면 못 갈 하늘은 없어요.” 기억을 잃은 백지 서기 유하민이 《알바트로스 호》에서 음수·분수·방정식·함수·삼각·수열부터 극한·미분·적분·편미분·중적분까지 완주하는 36화 장편.",
          href: "math1/index.html",
          color: "#0d9488",
          height: 276,
          width: 94
        },
        {
          id: "math2",
          course: "프로그래머 수학",
          spineLabel: "프로그래머 수학",
          vol: "2부 · 30화",
          title: "백지 서기의 차원 항로",
          genre: "스팀펑크 차분기관 추격 스릴러 · 수학 3부작 2부",
          badge: "2부 완결 · 전 30화 · 1,240문항",
          synopsis:
            "“오차가 클수록 우리는 더 강하게 가중치를 고쳐서 다음 에포크로 나아가면 됩니다.” 3차원 구름바다 고대 유적에서 2D/3D 벡터·행렬·동차좌표·오일러 시뮬레이션·AST 기호미분·중력장·푸리에 급수·회귀·MLP·역전파를 코드로 정복하는 30화 장편.",
          href: "math2/index.html",
          color: "#2563eb",
          height: 264,
          width: 90
        },
        {
          id: "math3",
          course: "머신러닝 수학",
          spineLabel: "머신러닝 수학",
          vol: "3부 · 30화",
          title: "백지 서기의 확률 항로",
          genre: "하드 SF 추리 · 두뇌 반격 스릴러 · 수학 3부작 완결편",
          badge: "3부 완결 · 전 30화 · 1,240문항",
          synopsis:
            "“오차와 패배는 끝이 아니라, 다음 걸음의 기울기가 되어 우리를 최적점으로 이끕니다.” 공명탑을 빼앗기고 서쪽 구름바다로 물러난 《알바트로스 호》가 선형대수·SVD·야코비안·베이지안·라그랑주·선형회귀·PCA·GMM(EM)·커널 SVM으로 제국의 독점을 깨뜨리는 3부작 대단원.",
          href: "math3/index.html",
          color: "#6d28d9",
          height: 272,
          width: 92
        }
      ]
    },
    {
      id: "dev-english",
      name: "개발자 외국어",
      desc: "공학·비즈니스 영어 연작 & A0→B2 개발자 중국어 2부작 (총 4권)",
      books: [
        {
          id: "eng1",
          course: "공학 영어 (1부)",
          spineLabel: "공학 영어",
          vol: "1부 · 26화",
          title: "원문 없는 번역망",
          genre: "하드 SF 미스터리 · 오피스 서바이벌 스릴러",
          badge: "1부 완결 · 전 26화 · 810문항",
          synopsis:
            "“신뢰는 완벽한 문법이 아니라 명확한 소통과 원문에 대한 책임에서 나온다.” 실시간 자동 번역망 《바벨-링크》의 오역과 보안 은폐를 깨부수기 위해, 토익 515점 주니어 한도윤이 5형식·RFC·관계절·분사·스택트레이스·API 명세서·Git 커밋·PR·코드 리뷰·RFC 설계 문서까지 원문으로 돌파하는 26화 스릴러.",
          href: "eng1/index.html",
          color: "#0f766e",
          height: 270,
          width: 92
        },
        {
          id: "eng2",
          course: "비즈니스 영어 (2부)",
          spineLabel: "비즈니스 영어",
          vol: "2부 · 26화",
          title: "시차 너머의 합의서",
          genre: "글로벌 출장 생존기 · 리더십 성장 드라마",
          badge: "2부 완결 · 전 26화 · 810문항",
          synopsis:
            "“완벽한 발음보다 명확한 의도, 정직한 책임, 그리고 약속을 지키는 힘.” 기술 리드로 성장한 한도윤이 서울·싱가포르·런던·샌프란시스코 4개 도시를 횡단하며 이메일·슬랙·일정·스몰토크·회의·정중한 반대·사과·장애 보고·거절·가격 협상·SLA·BLUF·프레젠테이션·Q&A·STAR 면접까지 완주하는 26화 비즈니스 영어 완결편.",
          href: "eng2/index.html",
          color: "#0369a1",
          height: 266,
          width: 92
        },
        {
          id: "zh1",
          course: "개발자 중국어 (1부)",
          spineLabel: "개발자 중국어 1부",
          vol: "1부 · 26화",
          title: "성조(声调)가 어긋난 전선의 무전",
          genre: "밀리터리 네오 느와르 · 초현실주의 회귀물",
          badge: "1부 완결 · 전 26화 · 810문항",
          synopsis:
            "“단 하나의 성조가 꺾이는 순간, 보급 모선의 무전은 아군 포격 좌표로 변한다.” 10월 30일 붕괴에서 30일 전으로 회귀한 결정체 외계인 해독 장교 프리즘-7이 지성 문어 모위·엘프 실반·안드로이드 루오·용족 청룡과 함께 한어병음·4성·간체자 10규칙·핵심 문법·IT 인프라·GitHub README·에러 디버깅·PR 리뷰·LLM 아티클·동형이의어·장애 회고까지 완주하는 26화 장편.",
          href: "zh1/index.html",
          color: "#be123c",
          height: 274,
          width: 92
        },
        {
          id: "zh2",
          course: "개발자 중국어 (2부)",
          spineLabel: "개발자 중국어 2부",
          vol: "2부 · 26화",
          title: "심연의 객잔과 천외(天外)의 비급",
          genre: "무협·마도 아포칼립스 · 와이더닛 · 로판 일상 느와르",
          badge: "2부 완결 · 전 26화 · 810문항",
          synopsis:
            "“문은 열어 두자. 앞으로 어떤 손님이 오든, 우리는 모두 든든하게 맞아 줄 수 있으니까.” 대붕괴 7년 후 《성운객잔》을 지키는 강현과 각성한 마도기관 인형 아영, 외계 문객 리오·카엘, 까마귀 묵아가 1~2막 B1 중급 문법 완충(着·방향보어·이합사·之所以·基于·从而·60자 장문 해부)에서 3~5막 掘金·知乎·V2EX 은어·4자 성어·분산/MQ·고가용성·DB/캐시·RFC·PR 반박·RAG·AI 에이전트까지 완주하는 B2 실전 완결편.",
          href: "zh2/index.html",
          color: "#7c2d12",
          height: 278,
          width: 92
        }
      ]
    },
    {
      id: "archive",
      name: "구작 아카이브",
      desc: "언어론 구작 · 자료구조 구작 · 아르카디아/아테나-제로 구작 연작 (총 4권)",
      books: [
        {
          id: "pl",
          course: "프로그래밍 언어론 (구작)",
          spineLabel: "언어론 구작",
          vol: "구작 · 18화",
          title: "바벨의 컴파일러",
          genre: "[구작] 사이버펑크 · 두뇌 서바이벌",
          badge: "구작 · 전 18화 공개",
          synopsis:
            "“이 도시의 물리 법칙은 단 하나— 문법에 어긋나면 소멸한다.” 초지능 언어 엔진 바벨-OS의 구문·바인딩·실행 환경 허점을 찔러 도시를 해방하는 구작 18화 두뇌 스릴러.",
          href: "pl/index.html",
          color: "#d94f62",
          height: 264,
          width: 84
        },
        {
          id: "ds",
          course: "자료구조 (구작)",
          spineLabel: "자료구조 구작",
          vol: "구작 · 20화",
          title: "스택과 트리의 미궁",
          genre: "[구작] 판타지 던전 · 미궁 공략물",
          badge: "구작 · 전 20화 공개",
          synopsis:
            "배열의 회랑, 연결리스트의 다리, 이진 탐색 트리의 탑, 최단경로 그래프 미궁까지. 자료구조를 무기로 층을 돌파하는 구작 20화 판타지.",
          href: "ds/index.html",
          color: "#7348cf",
          height: 268,
          width: 84
        },
        {
          id: "sim",
          course: "시뮬레이션 (구작 1부)",
          spineLabel: "시뮬레이션 구작",
          vol: "구작 1부",
          title: "예측된 파국, 확률의 방주",
          genre: "[구작] 근미래 재난 통제 · 데이터 스릴러",
          badge: "구작 1부 · 전 18화 · 410문항",
          synopsis:
            "국가 예측 시뮬레이터 《아르카디아》의 대기행렬·난수·이산사건 뒤에 숨겨진 선별 배제의 음모. 구작 2부 머신러닝으로 이어지는 18화 하드보일드 스릴러.",
          href: "sim/index.html",
          color: "#9a6700",
          height: 256,
          width: 86
        },
        {
          id: "ml",
          course: "머신러닝 (구작 2부)",
          spineLabel: "머신러닝 구작",
          vol: "구작 2부",
          title: "손실함수가 0에 수렴할 때",
          genre: "[구작] SF AI · 데이터 음모 스릴러",
          badge: "구작 2부 · 전 18화 · 410문항",
          synopsis:
            "아르카디아 사태 2년 뒤 깨어난 자율 학습 엔진 《아테나-제로》. 분류·회귀·신경망·트랜스포머·강화학습으로 이어지는 18화 구작 연작 완결편.",
          href: "ml/index.html",
          color: "#0f8b8d",
          height: 262,
          width: 86
        }
      ]
    }
  ];

  var currentIndex = 0;

  var catNameEl = document.getElementById("shelf-cat-name");
  var catDescEl = document.getElementById("shelf-cat-desc");
  var catCountEl = document.getElementById("shelf-cat-count");
  var cabinetEl = document.getElementById("shelf-cabinet");
  var dotsEl = document.getElementById("shelf-dots");
  var prevBtn = document.getElementById("shelf-prev");
  var nextBtn = document.getElementById("shelf-next");

  var modalBackdrop = document.getElementById("book-modal-backdrop");
  var modalCard = document.getElementById("book-modal");
  var modalCourse = document.getElementById("modal-course");
  var modalGenre = document.getElementById("modal-genre");
  var modalTitle = document.getElementById("modal-title");
  var modalBadge = document.getElementById("modal-badge");
  var modalSynopsis = document.getElementById("modal-synopsis");
  var modalReadBtn = document.getElementById("modal-read-btn");
  var modalContinueBtn = document.getElementById("modal-continue-btn");
  var modalCloseBtns = document.querySelectorAll("[data-modal-close]");

  var continueBar = document.getElementById("continue-reading-bar");
  var continueText = document.getElementById("continue-text");
  var continueGoBtn = document.getElementById("continue-go-btn");
  var continueClearBtn = document.getElementById("continue-clear-btn");

  if (!cabinetEl || !modalBackdrop) return;

  function getBooksPerTier() {
    return window.innerWidth <= 640 ? 4 : 6;
  }
  var lastPerTier = getBooksPerTier();

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function getProgressMap() {
    try {
      var raw = localStorage.getItem("cs_library_progress");
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function renderContinueBar() {
    if (!continueBar) return;
    try {
      var raw = localStorage.getItem("cs_library_last_read");
      if (!raw) {
        continueBar.hidden = true;
        return;
      }
      var rec = JSON.parse(raw);
      if (!rec || !rec.href || !rec.title || !rec.ep) {
        continueBar.hidden = true;
        return;
      }
      var totalStr = rec.total ? " / " + rec.total + "화" : "화";
      continueText.textContent = rec.title + " · 제" + rec.ep + totalStr;
      continueGoBtn.setAttribute("href", rec.href);
      continueBar.hidden = false;
    } catch (e) {
      continueBar.hidden = true;
    }
  }

  if (continueClearBtn) {
    continueClearBtn.addEventListener("click", function () {
      try {
        localStorage.removeItem("cs_library_last_read");
      } catch (e) {}
      if (continueBar) continueBar.hidden = true;
    });
  }

  function renderDots() {
    dotsEl.innerHTML = "";
    SHELVES.forEach(function (shelf, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shelf-pill" + (idx === currentIndex ? " is-active" : "");
      btn.textContent = shelf.name;
      btn.setAttribute("aria-pressed", idx === currentIndex ? "true" : "false");
      btn.addEventListener("click", function () {
        goToShelf(idx);
      });
      dotsEl.appendChild(btn);
    });
  }

  function createBookEl(book) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "book-spine";
    btn.style.setProperty("--book-color", book.color);
    btn.style.setProperty("--book-h", book.height + "px");
    btn.style.setProperty("--book-w", book.width + "px");
    btn.setAttribute("aria-label", book.course + " — " + book.title);

    var bandTop = document.createElement("span");
    bandTop.className = "spine-band spine-band-top";

    var label = document.createElement("span");
    label.className = "spine-course";
    label.textContent = book.spineLabel || book.course;

    var vol = document.createElement("span");
    vol.className = "spine-vol";
    vol.textContent = book.vol;

    var bandBot = document.createElement("span");
    bandBot.className = "spine-band spine-band-bottom";

    btn.appendChild(bandTop);
    btn.appendChild(label);
    btn.appendChild(vol);
    btn.appendChild(bandBot);

    btn.addEventListener("click", function () {
      openModal(book);
    });

    return btn;
  }

  function renderShelf(animateDir) {
    var shelf = SHELVES[currentIndex];
    var perTier = getBooksPerTier();
    lastPerTier = perTier;

    catNameEl.textContent = shelf.name;
    catDescEl.textContent = shelf.desc;
    catCountEl.textContent = shelf.books.length + "권";

    cabinetEl.innerHTML = "";

    for (var start = 0; start < shelf.books.length; start += perTier) {
      var chunk = shelf.books.slice(start, start + perTier);

      var tier = document.createElement("div");
      tier.className = "bookshelf-tier";

      var interior = document.createElement("div");
      interior.className = "bookshelf-interior";

      var row = document.createElement("div");
      row.className = "shelf-books";
      if (animateDir) {
        row.classList.add(animateDir > 0 ? "slide-right" : "slide-left");
      }

      chunk.forEach(function (book) {
        row.appendChild(createBookEl(book));
      });

      var plank = document.createElement("div");
      plank.className = "shelf-plank";
      plank.setAttribute("aria-hidden", "true");

      interior.appendChild(row);
      tier.appendChild(interior);
      tier.appendChild(plank);
      cabinetEl.appendChild(tier);
    }

    renderDots();
  }

  function goToShelf(idx) {
    var next = (idx + SHELVES.length) % SHELVES.length;
    var dir = next >= currentIndex ? 1 : -1;
    currentIndex = next;
    renderShelf(dir);
  }

  function openModal(book) {
    modalCard.style.setProperty("--book-color", book.color);
    modalCourse.textContent = book.course;
    modalGenre.textContent = book.genre;
    modalTitle.textContent = book.title;
    modalBadge.textContent = book.badge;
    modalSynopsis.textContent = book.synopsis;
    modalReadBtn.setAttribute("href", book.href);

    if (modalContinueBtn) {
      var prog = getProgressMap();
      var savedEp = prog[book.id];
      if (savedEp && savedEp > 0) {
        modalContinueBtn.textContent = "제" + savedEp + "화 이어 보기";
        modalContinueBtn.setAttribute("href", book.id + "/ep" + pad2(savedEp) + ".html");
        modalContinueBtn.hidden = false;
      } else {
        modalContinueBtn.hidden = true;
      }
    }

    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalReadBtn.focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  prevBtn.addEventListener("click", function () {
    goToShelf(currentIndex - 1);
  });

  nextBtn.addEventListener("click", function () {
    goToShelf(currentIndex + 1);
  });

  modalCloseBtns.forEach(function (btn) {
    btn.addEventListener("click", closeModal);
  });

  modalBackdrop.addEventListener("click", function (e) {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (modalBackdrop.classList.contains("is-open")) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (e.key === "ArrowLeft") goToShelf(currentIndex - 1);
    else if (e.key === "ArrowRight") goToShelf(currentIndex + 1);
  });

  // Touch swipe on bookshelf cabinet
  var touchStartX = null;
  cabinetEl.addEventListener("touchstart", function (e) {
    if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });
  cabinetEl.addEventListener("touchend", function (e) {
    if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 45) {
      goToShelf(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  // Re-chunk tiers if viewport crosses desktop/mobile threshold
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (getBooksPerTier() !== lastPerTier) {
        renderShelf(0);
      }
    }, 150);
  });

  renderContinueBar();
  renderShelf(0);
})();
