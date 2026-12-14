/* =========================================================
   전공 웹소설 도서관 — 중앙 과목 레지스트리
   새 과목 추가 시 아래 subjects 배열에 항목 1개만 추가하면
   전 페이지 상단 메뉴·과목 선택기에 자동 반영됩니다.
   ========================================================= */
window.SITE_CONFIG = {
  siteTitle: "전공 웹소설 도서관",
  subjects: [
    {
      id: "pl2",
      course: "프로그래밍 언어론 · 신작",
      shortCourse: "언어론(신작 30화)",
      title: "교수대의 태엽 사형수와 일곱 번의 구문 붕괴",
      episodes: 30,
      ready: true,
      relatedId: "pl",
      relatedLabel: "구작 언어론 (18화) 보기"
    },
    {
      id: "pl",
      course: "프로그래밍 언어론 · 구작",
      shortCourse: "언어론(구작 18화)",
      title: "바벨의 컴파일러",
      episodes: 18,
      ready: true,
      relatedId: "pl2",
      relatedLabel: "신작 언어론 (30화) 보기"
    },
    {
      id: "c-prog",
      course: "C프로그래밍",
      shortCourse: "C프로그래밍",
      title: "널 포인터 공작가의 패배 플래그",
      episodes: 18,
      ready: true
    },
    {
      id: "ds2",
      course: "자료구조 · 신작",
      shortCourse: "자료구조(신작 30화)",
      title: "붕괴 30일 전의 미궁 생태계",
      episodes: 30,
      ready: true,
      relatedId: "ds",
      relatedLabel: "구작 자료구조 (20화) 보기"
    },
    {
      id: "ds",
      course: "자료구조 · 구작",
      shortCourse: "자료구조(구작 20화)",
      title: "스택과 트리의 미궁",
      episodes: 20,
      ready: true,
      relatedId: "ds2",
      relatedLabel: "신작 자료구조 (30화) 보기"
    },
    {
      id: "sim2",
      course: "시뮬레이션 · 신작",
      shortCourse: "시뮬(신작 26화)",
      title: "확률이라는 이름의 마녀사냥",
      episodes: 26,
      ready: true
    },
    {
      id: "ml2",
      course: "머신러닝 · 신작",
      shortCourse: "머신러닝(신작 26화)",
      title: "100번째 회귀의 손실함수",
      episodes: 26,
      ready: true
    },
    {
      id: "sim",
      course: "시뮬레이션 · 구작 1부",
      shortCourse: "시뮬(구작 1부)",
      title: "예측된 파국, 확률의 방주",
      episodes: 18,
      ready: true,
      relatedId: "ml",
      relatedLabel: "구작 2부 머신러닝 보기"
    },
    {
      id: "ml",
      course: "머신러닝 · 구작 2부",
      shortCourse: "머신러닝(구작 2부)",
      title: "손실함수가 0에 수렴할 때",
      episodes: 18,
      ready: true,
      relatedId: "sim",
      relatedLabel: "구작 1부 시뮬레이션 보기"
    },
    {
      id: "ca",
      course: "컴퓨터구조",
      shortCourse: "컴퓨터구조",
      title: "클럭이 뛰는 심장",
      episodes: 18,
      ready: true
    },
    {
      id: "dp",
      course: "디자인 패턴",
      shortCourse: "디자인 패턴(26화)",
      title: "상속 계급의 고딕 성채",
      episodes: 26,
      ready: true
    },
    {
      id: "math1",
      course: "기초수학 · 기초미적분 (1부)",
      shortCourse: "기초수학(1부 36화)",
      title: "백지 서기의 증기 항로",
      episodes: 36,
      ready: true,
      relatedId: "math2",
      relatedLabel: "2부 프로그래머 수학 보기"
    },
    {
      id: "math2",
      course: "프로그래머 수학 (2부)",
      shortCourse: "프로그래머 수학(2부 30화)",
      title: "백지 서기의 차원 항로",
      episodes: 30,
      ready: true,
      relatedId: "math3",
      relatedLabel: "3부 머신러닝 수학(완결) 보기"
    },
    {
      id: "math3",
      course: "머신러닝 수학 (3부 완결)",
      shortCourse: "머신러닝 수학(3부 30화)",
      title: "백지 서기의 확률 항로",
      episodes: 30,
      ready: true,
      relatedId: "math2",
      relatedLabel: "2부 프로그래머 수학 보기"
    },
    {
      id: "eng1",
      course: "공학 영어 (1부)",
      shortCourse: "공학 영어(1부 26화)",
      title: "원문 없는 번역망",
      episodes: 26,
      ready: true,
      relatedId: "eng2",
      relatedLabel: "2부 비즈니스 영어 보기"
    },
    {
      id: "eng2",
      course: "비즈니스 영어 (2부)",
      shortCourse: "비즈니스 영어(2부 26화)",
      title: "시차 너머의 합의서",
      episodes: 26,
      ready: true,
      relatedId: "eng1",
      relatedLabel: "1부 공학 영어 보기"
    },
    {
      id: "zh1",
      course: "개발자 중국어 (1부)",
      shortCourse: "개발자 중국어(1부 26화)",
      title: "성조(声调)가 어긋난 전선의 무전",
      episodes: 26,
      ready: true,
      relatedId: "zh2",
      relatedLabel: "2부 실전 커뮤니티 중국어 보기"
    },
    {
      id: "zh2",
      course: "개발자 중국어 (2부 완결)",
      shortCourse: "개발자 중국어(2부 26화)",
      title: "심연의 객잔과 천외(天外)의 비급",
      episodes: 26,
      ready: true,
      relatedId: "zh1",
      relatedLabel: "1부 입문·기초 중국어 보기"
    }
  ]
};
