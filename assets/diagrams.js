/* =========================================================
   전공 웹소설 도서관 — 라이트/다크 자동 대응 SVG 도식 라이브러리
   ========================================================= */
window.DIAGRAMS = (function () {
  var S = 'fill="var(--surface-alt)" stroke="var(--cs-blue)" stroke-width="1.8"';
  var A = 'fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"';
  var B = 'fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"';
  var T = 'fill="var(--text)" font-family="var(--font-sans)" font-size="12" text-anchor="middle"';
  var M = 'fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11" text-anchor="middle"';
  var C = 'fill="var(--text)" font-family="var(--font-mono)" font-size="12" font-weight="700" text-anchor="middle"';
  var L = 'stroke="var(--text-muted)" stroke-width="1.6" fill="none"';
  var LA = 'stroke="var(--accent)" stroke-width="2" fill="none"';

  function wrap(w, h, caption, body) {
    return (
      '<figure class="quiz-diagram">' +
        '<svg viewBox="0 0 ' + w + ' ' + h + '" class="quiz-svg" role="img" aria-label="' + caption + '">' +
          '<defs>' +
            '<marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
              '<path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>' +
            '</marker>' +
            '<marker id="arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
              '<path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/>' +
            '</marker>' +
          '</defs>' +
          body +
        '</svg>' +
        '<figcaption>' + caption + '</figcaption>' +
      '</figure>'
    );
  }

  return {
    /* ==================== 1. 자료구조 (DS) ==================== */
    ds_taxonomy: wrap(440, 125, "자료구조 4대 분류: 단순 · 선형(1:1) · 비선형(1:N, N:M) · 파일",
      '<rect x="150" y="6" width="140" height="28" rx="7" ' + A + '/><text x="220" y="24" ' + C + '>자료구조</text>' +
      '<path d="M220 34 V48 M55 48 H385 M55 48 V60 M165 48 V60 M275 48 V60 M385 48 V60" ' + L + '/>' +
      '<rect x="10" y="60" width="90" height="54" rx="7" ' + B + '/><text x="55" y="79" ' + C + '>단순 구조</text><text x="55" y="99" ' + M + '>int·char</text>' +
      '<rect x="115" y="60" width="100" height="54" rx="7" ' + S + '/><text x="165" y="79" ' + C + '>선형 (1:1)</text><text x="165" y="99" ' + M + '>배열·스택·큐</text>' +
      '<rect x="225" y="60" width="100" height="54" rx="7" ' + A + '/><text x="275" y="79" ' + C + '>비선형</text><text x="275" y="99" ' + M + '>트리·그래프</text>' +
      '<rect x="335" y="60" width="95" height="54" rx="7" ' + B + '/><text x="382" y="79" ' + C + '>파일 구조</text><text x="382" y="99" ' + M + '>순차·색인</text>'
    ),

    ds_bigo: wrap(440, 130, "빅오(Big-O) 시간 복잡도 증가율 비교",
      '<line x1="35" y1="108" x2="415" y2="108" ' + L + ' marker-end="url(#arr)"/>' +
      '<line x1="35" y1="108" x2="35" y2="12" ' + L + ' marker-end="url(#arr)"/>' +
      '<path d="M35 104 L390 104" stroke="#22c55e" stroke-width="2" fill="none"/><text x="405" y="106" ' + M + '>O(1)</text>' +
      '<path d="M35 104 Q160 88 380 84" stroke="#06b6d4" stroke-width="2" fill="none"/><text x="405" y="86" ' + M + '>O(log n)</text>' +
      '<path d="M35 104 L360 56" stroke="var(--cs-blue)" stroke-width="2" fill="none"/><text x="392" y="58" ' + M + '>O(n)</text>' +
      '<path d="M35 104 Q180 76 285 26" stroke="#f59e0b" stroke-width="2" fill="none"/><text x="325" y="26" ' + M + '>O(n log n)</text>' +
      '<path d="M35 104 Q125 88 180 18" stroke="var(--accent)" stroke-width="2.2" fill="none"/><text x="210" y="20" ' + C + '>O(n²)</text>' +
      '<path d="M35 104 Q75 94 100 16" stroke="#ef4444" stroke-width="2.2" fill="none"/><text x="128" y="18" ' + M + '>O(2ⁿ)</text>'
    ),

    ds_array_2d: wrap(440, 118, "2차원 배열 A[2][3]의 행 우선(Row-Major) 메모리 연속 배치",
      '<text x="58" y="20" ' + C + '>논리적 2×3</text>' +
      '<rect x="14" y="28" width="28" height="24" ' + S + '/><text x="28" y="44" ' + M + '>0,0</text>' +
      '<rect x="42" y="28" width="28" height="24" ' + S + '/><text x="56" y="44" ' + M + '>0,1</text>' +
      '<rect x="70" y="28" width="28" height="24" ' + S + '/><text x="84" y="44" ' + M + '>0,2</text>' +
      '<rect x="14" y="52" width="28" height="24" ' + A + '/><text x="28" y="68" ' + M + '>1,0</text>' +
      '<rect x="42" y="52" width="28" height="24" ' + A + '/><text x="56" y="68" ' + M + '>1,1</text>' +
      '<rect x="70" y="52" width="28" height="24" ' + A + '/><text x="84" y="68" ' + M + '>1,2</text>' +
      '<path d="M108 52 H136" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<text x="285" y="20" ' + C + '>행 우선(Row-Major) 물리 메모리</text>' +
      '<rect x="145" y="34" width="46" height="36" ' + S + '/><text x="168" y="56" ' + C + '>[0][0]</text>' +
      '<rect x="191" y="34" width="46" height="36" ' + S + '/><text x="214" y="56" ' + C + '>[0][1]</text>' +
      '<rect x="237" y="34" width="46" height="36" ' + S + '/><text x="260" y="56" ' + C + '>[0][2]</text>' +
      '<rect x="283" y="34" width="46" height="36" ' + A + '/><text x="306" y="56" ' + C + '>[1][0]</text>' +
      '<rect x="329" y="34" width="46" height="36" ' + A + '/><text x="352" y="56" ' + C + '>[1][1]</text>' +
      '<rect x="375" y="34" width="46" height="36" ' + A + '/><text x="398" y="56" ' + C + '>[1][2]</text>' +
      '<text x="285" y="96" ' + M + '>주소 = α + (i × N + j) × k</text>'
    ),

    ds_sparse: wrap(440, 118, "희소행렬(Sparse Matrix)의 3-튜플 <행, 열, 값> 압축 표현",
      '<text x="72" y="18" ' + C + '>원본 희소행렬</text>' +
      '<rect x="20" y="26" width="104" height="76" rx="6" ' + B + '/>' +
      '<text x="72" y="48" ' + M + '>0  15   0   0</text>' +
      '<text x="72" y="68" ' + M + '>0   0   0  -6</text>' +
      '<text x="72" y="88" ' + M + '>91  0   0   0</text>' +
      '<path d="M132 64 H174" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<text x="305" y="18" ' + C + '>3-튜플 압축 (0번행=메타정보)</text>' +
      '<rect x="184" y="26" width="242" height="22" ' + A + '/><text x="305" y="41" ' + C + '>[0] 행:3 | 열:4 | 비영항:3</text>' +
      '<rect x="184" y="48" width="242" height="20" ' + S + '/><text x="305" y="62" ' + M + '>[1]  (0, 1, 15)</text>' +
      '<rect x="184" y="68" width="242" height="20" ' + S + '/><text x="305" y="82" ' + M + '>[2]  (1, 3, -6)</text>' +
      '<rect x="184" y="88" width="242" height="20" ' + S + '/><text x="305" y="102" ' + M + '>[3]  (2, 0, 91)</text>'
    ),

    ds_stack: wrap(440, 125, "스택(Stack) LIFO 구조 — top에서 push(삽입)와 pop(삭제) 동시 발생",
      '<path d="M165 20 V110 H275 V20" stroke="var(--text)" stroke-width="2.4" fill="none"/>' +
      '<rect x="175" y="80" width="90" height="24" rx="4" ' + B + '/><text x="220" y="96" ' + C + '>A (bottom)</text>' +
      '<rect x="175" y="52" width="90" height="24" rx="4" ' + S + '/><text x="220" y="68" ' + C + '>B</text>' +
      '<rect x="175" y="24" width="90" height="24" rx="4" ' + A + '/><text x="220" y="40" ' + C + '>C ← top</text>' +
      '<path d="M90 18 Q135 12 162 34" ' + LA + ' marker-end="url(#arrA)"/><text x="72" y="22" ' + C + '>push(C)</text>' +
      '<path d="M278 34 Q305 12 350 18" stroke="var(--cs-blue)" stroke-width="2" fill="none" marker-end="url(#arr)"/><text x="374" y="22" ' + C + '>pop() → C</text>' +
      '<text x="358" y="86" ' + M + '>초기값: top = -1</text>' +
      '<text x="358" y="104" ' + M + '>후입선출 (LIFO)</text>'
    ),

    ds_queue_circular: wrap(440, 130, "원형 큐(Circular Queue) — 포화 조건 (rear+1)%M == front (최대 M-1개)",
      '<text x="98" y="20" ' + C + '>선형 큐 거짓 포화</text>' +
      '<rect x="16" y="34" width="38" height="32" ' + B + '/><text x="35" y="54" ' + M + '>빈칸</text>' +
      '<rect x="54" y="34" width="38" height="32" ' + B + '/><text x="73" y="54" ' + M + '>빈칸</text>' +
      '<rect x="92" y="34" width="38" height="32" ' + S + '/><text x="111" y="54" ' + C + '>C</text>' +
      '<rect x="130" y="34" width="38" height="32" ' + A + '/><text x="149" y="54" ' + C + '>D</text>' +
      '<text x="149" y="82" ' + M + '>rear=끝!</text>' +
      '<text x="92" y="106" ' + M + '>앞이 비어도 삽입 불가</text>' +
      '<circle cx="315" cy="66" r="46" fill="none" stroke="var(--cs-blue)" stroke-width="2"/>' +
      '<circle cx="315" cy="66" r="22" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/>' +
      '<circle cx="315" cy="20" r="11" ' + A + '/><text x="315" y="24" ' + M + '>F</text>' +
      '<circle cx="361" cy="66" r="11" ' + S + '/><text x="361" y="70" ' + M + '>1</text>' +
      '<circle cx="315" cy="112" r="11" ' + S + '/><text x="315" y="116" ' + M + '>2</text>' +
      '<circle cx="269" cy="66" r="11" ' + A + '/><text x="269" y="70" ' + M + '>R</text>' +
      '<text x="315" y="70" ' + M + '>mod M</text>'
    ),

    ds_linked_list: wrap(440, 120, "단순 연결 리스트(위) vs 이중 연결 리스트(아래 llink/rlink)",
      '<text x="34" y="32" ' + C + '>head</text><path d="M55 28 H80" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="82" y="14" width="44" height="28" ' + S + '/><text x="104" y="32" ' + C + '>10</text><rect x="126" y="14" width="24" height="28" ' + B + '/>' +
      '<path d="M138 28 H186" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="188" y="14" width="44" height="28" ' + S + '/><text x="210" y="32" ' + C + '>20</text><rect x="232" y="14" width="24" height="28" ' + B + '/>' +
      '<path d="M244 28 H292" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="294" y="14" width="44" height="28" ' + A + '/><text x="316" y="32" ' + C + '>30</text><rect x="338" y="14" width="38" height="28" ' + B + '/><text x="357" y="32" ' + M + '>NULL</text>' +
      '<rect x="82" y="72" width="26" height="28" ' + B + '/><text x="95" y="90" ' + M + '>L</text>' +
      '<rect x="108" y="72" width="46" height="28" ' + S + '/><text x="131" y="90" ' + C + '>A</text>' +
      '<rect x="154" y="72" width="26" height="28" ' + B + '/><text x="167" y="90" ' + M + '>R</text>' +
      '<path d="M180 80 H238" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<path d="M238 92 H180" stroke="var(--cs-blue)" stroke-width="1.8" fill="none" marker-end="url(#arr)"/>' +
      '<rect x="240" y="72" width="26" height="28" ' + B + '/><text x="253" y="90" ' + M + '>L</text>' +
      '<rect x="266" y="72" width="46" height="28" ' + A + '/><text x="289" y="90" ' + C + '>B</text>' +
      '<rect x="312" y="72" width="26" height="28" ' + B + '/><text x="325" y="90" ' + M + '>R</text>'
    ),

    ds_binary_tree: wrap(440, 132, "이진트리 구조 (레벨 i 최대 2^(i-1)개 · 단말 n0 = n2 + 1)",
      '<line x1="220" y1="24" x2="140" y2="62" ' + L + '/><line x1="220" y1="24" x2="300" y2="62" ' + L + '/>' +
      '<line x1="140" y1="62" x2="95" y2="104" ' + L + '/><line x1="140" y1="62" x2="185" y2="104" ' + L + '/>' +
      '<line x1="300" y1="62" x2="260" y2="104" ' + L + '/><line x1="300" y1="62" x2="340" y2="104" ' + L + '/>' +
      '<circle cx="220" cy="24" r="15" ' + A + '/><text x="220" y="28" ' + C + '>A</text>' +
      '<circle cx="140" cy="62" r="15" ' + S + '/><text x="140" y="66" ' + C + '>B</text>' +
      '<circle cx="300" cy="62" r="15" ' + S + '/><text x="300" y="66" ' + C + '>C</text>' +
      '<circle cx="95" cy="104" r="14" ' + B + '/><text x="95" y="108" ' + C + '>D</text>' +
      '<circle cx="185" cy="104" r="14" ' + B + '/><text x="185" y="108" ' + C + '>E</text>' +
      '<circle cx="260" cy="104" r="14" ' + B + '/><text x="260" y="108" ' + C + '>F</text>' +
      '<circle cx="340" cy="104" r="14" ' + B + '/><text x="340" y="108" ' + C + '>G</text>' +
      '<text x="40" y="28" ' + M + '>Lv 1</text><text x="40" y="66" ' + M + '>Lv 2</text><text x="40" y="108" ' + M + '>Lv 3</text>'
    ),

    ds_bst_heap: wrap(440, 130, "이진 탐색 트리(좌 < 루트 < 우) vs 최대 히프(부모 ≥ 자식)",
      '<text x="115" y="16" ' + C + '>BST (중위순회=오름차순)</text>' +
      '<line x1="115" y1="36" x2="70" y2="74" ' + L + '/><line x1="115" y1="36" x2="160" y2="74" ' + L + '/>' +
      '<line x1="70" y1="74" x2="46" y2="108" ' + L + '/><line x1="70" y1="74" x2="94" y2="108" ' + L + '/>' +
      '<circle cx="115" cy="36" r="14" ' + A + '/><text x="115" y="40" ' + C + '>50</text>' +
      '<circle cx="70" cy="74" r="14" ' + S + '/><text x="70" y="78" ' + C + '>30</text>' +
      '<circle cx="160" cy="74" r="14" ' + S + '/><text x="160" y="78" ' + C + '>70</text>' +
      '<circle cx="46" cy="108" r="13" ' + B + '/><text x="46" y="112" ' + M + '>20</text>' +
      '<circle cx="94" cy="108" r="13" ' + B + '/><text x="94" y="112" ' + M + '>40</text>' +
      '<text x="325" y="16" ' + C + '>최대 히프 (완전이진트리)</text>' +
      '<line x1="325" y1="36" x2="280" y2="74" ' + L + '/><line x1="325" y1="36" x2="370" y2="74" ' + L + '/>' +
      '<line x1="280" y1="74" x2="256" y2="108" ' + L + '/><line x1="280" y1="74" x2="304" y2="108" ' + L + '/>' +
      '<circle cx="325" cy="36" r="14" ' + A + '/><text x="325" y="40" ' + C + '>90</text>' +
      '<circle cx="280" cy="74" r="14" ' + S + '/><text x="280" y="78" ' + C + '>75</text>' +
      '<circle cx="370" cy="74" r="14" ' + S + '/><text x="370" y="78" ' + C + '>60</text>' +
      '<circle cx="256" cy="108" r="13" ' + B + '/><text x="256" y="112" ' + M + '>40</text>' +
      '<circle cx="304" cy="108" r="13" ' + B + '/><text x="304" y="112" ' + M + '>50</text>'
    ),

    ds_avl_rotate: wrap(440, 126, "AVL 트리 LL 불균형(BF=+2) → 우회전으로 균형 복구(BF=0)",
      '<line x1="125" y1="26" x2="88" y2="62" ' + LA + '/><line x1="88" y1="62" x2="52" y2="98" ' + LA + '/>' +
      '<circle cx="125" cy="26" r="15" ' + A + '/><text x="125" y="30" ' + C + '>30</text><text x="162" y="30" ' + M + '>BF=+2</text>' +
      '<circle cx="88" cy="62" r="15" ' + S + '/><text x="88" y="66" ' + C + '>20</text>' +
      '<circle cx="52" cy="98" r="15" ' + B + '/><text x="52" y="102" ' + C + '>10</text>' +
      '<path d="M190 62 H248" ' + LA + ' marker-end="url(#arrA)"/><text x="219" y="54" ' + C + '>LL 우회전</text>' +
      '<line x1="330" y1="36" x2="285" y2="84" ' + L + '/><line x1="330" y1="36" x2="375" y2="84" ' + L + '/>' +
      '<circle cx="330" cy="36" r="15" ' + S + '/><text x="330" y="40" ' + C + '>20</text><text x="366" y="40" ' + M + '>BF=0</text>' +
      '<circle cx="285" cy="84" r="15" ' + B + '/><text x="285" y="88" ' + C + '>10</text>' +
      '<circle cx="375" cy="84" r="15" ' + B + '/><text x="375" y="88" ' + C + '>30</text>'
    ),

    ds_graph_dfs_bfs: wrap(440, 128, "그래프 탐색: DFS(스택·깊이 우선) vs BFS(큐·너비 우선)",
      '<line x1="110" y1="26" x2="55" y2="66" ' + L + '/><line x1="110" y1="26" x2="165" y2="66" ' + L + '/>' +
      '<line x1="55" y1="66" x2="35" y2="106" ' + L + '/><line x1="55" y1="66" x2="95" y2="106" ' + L + '/>' +
      '<line x1="165" y1="66" x2="165" y2="106" ' + L + '/><line x1="95" y1="106" x2="165" y2="106" ' + L + '/>' +
      '<circle cx="110" cy="26" r="13" ' + A + '/><text x="110" y="30" ' + C + '>0</text>' +
      '<circle cx="55" cy="66" r="13" ' + S + '/><text x="55" y="70" ' + C + '>1</text>' +
      '<circle cx="165" cy="66" r="13" ' + S + '/><text x="165" y="70" ' + C + '>2</text>' +
      '<circle cx="35" cy="106" r="13" ' + B + '/><text x="35" y="110" ' + C + '>3</text>' +
      '<circle cx="95" cy="106" r="13" ' + B + '/><text x="95" y="110" ' + C + '>4</text>' +
      '<circle cx="165" cy="106" r="13" ' + B + '/><text x="165" y="110" ' + C + '>5</text>' +
      '<rect x="215" y="16" width="210" height="44" rx="8" ' + A + '/><text x="320" y="34" ' + C + '>DFS (스택/재귀)</text><text x="320" y="51" ' + M + '>0 → 1 → 3 → 4 → 5 → 2</text>' +
      '<rect x="215" y="70" width="210" height="44" rx="8" ' + S + '/><text x="320" y="88" ' + C + '>BFS (큐 · 최단 간선)</text><text x="320" y="105" ' + M + '>0 → 1 → 2 → 3 → 4 → 5</text>'
    ),

    ds_mst_dijkstra: wrap(440, 126, "가중치 그래프: MST(최소 신장 트리 n-1 간선) · 최단경로(Dijkstra)",
      '<line x1="75" y1="30" x2="210" y2="24" ' + LA + '/><text x="142" y="19" ' + C + '>2</text>' +
      '<line x1="75" y1="30" x2="115" y2="98" ' + L + '/><text x="82" y="70" ' + M + '>7</text>' +
      '<line x1="210" y1="24" x2="115" y2="98" ' + LA + '/><text x="150" y="64" ' + C + '>3</text>' +
      '<line x1="210" y1="24" x2="345" y2="62" ' + L + '/><text x="285" y="35" ' + M + '>8</text>' +
      '<line x1="115" y1="98" x2="345" y2="62" ' + LA + '/><text x="235" y="96" ' + C + '>4</text>' +
      '<circle cx="75" cy="30" r="14" ' + A + '/><text x="75" y="34" ' + C + '>A</text>' +
      '<circle cx="210" cy="24" r="14" ' + S + '/><text x="210" y="28" ' + C + '>B</text>' +
      '<circle cx="115" cy="98" r="14" ' + S + '/><text x="115" y="102" ' + C + '>C</text>' +
      '<circle cx="345" cy="62" r="14" ' + A + '/><text x="345" y="66" ' + C + '>D</text>' +
      '<text x="372" y="112" ' + M + '>MST 합 = 2+3+4 = 9</text>'
    ),

    ds_hash_chaining: wrap(440, 126, "해싱 충돌 해결: 체이닝(연결 리스트) vs 개방 주소법(선형 조사)",
      '<text x="90" y="18" ' + C + '>해시 테이블 (k mod 5)</text>' +
      '<rect x="35" y="26" width="52" height="22" ' + B + '/><text x="61" y="41" ' + M + '>[0]</text>' +
      '<rect x="35" y="48" width="52" height="22" ' + A + '/><text x="61" y="63" ' + C + '>[1]</text>' +
      '<rect x="35" y="70" width="52" height="22" ' + S + '/><text x="61" y="85" ' + M + '>[2]</text>' +
      '<rect x="35" y="92" width="52" height="22" ' + B + '/><text x="61" y="107" ' + M + '>[3]</text>' +
      '<path d="M87 59 H122" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="124" y="48" width="44" height="22" rx="4" ' + A + '/><text x="146" y="63" ' + C + '>11</text>' +
      '<path d="M168 59 H198" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="200" y="48" width="44" height="22" rx="4" ' + A + '/><text x="222" y="63" ' + C + '>26</text>' +
      '<path d="M244 59 H274" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="276" y="48" width="44" height="22" rx="4" ' + A + '/><text x="298" y="63" ' + C + '>41</text>' +
      '<text x="372" y="63" ' + M + '>← 체이닝(충돌 연결)</text>' +
      '<path d="M87 81 H122" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="124" y="70" width="44" height="22" rx="4" ' + S + '/><text x="146" y="85" ' + C + '>17</text>'
    ),

    /* ==================== 2. 프로그래밍 언어론 (PL) ==================== */
    pl_compile_pipe: wrap(440, 118, "컴파일 기법 파이프라인 vs 하이브리드 가상머신(JVM)",
      '<rect x="10" y="16" width="76" height="30" rx="6" ' + S + '/><text x="48" y="35" ' + C + '>원시코드</text>' +
      '<path d="M86 31 H106" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="108" y="16" width="76" height="30" rx="6" ' + A + '/><text x="146" y="35" ' + C + '>컴파일러</text>' +
      '<path d="M184 31 H204" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="206" y="16" width="66" height="30" rx="6" ' + B + '/><text x="239" y="35" ' + M + '>목적모듈</text>' +
      '<path d="M272 31 H292" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="294" y="16" width="54" height="30" rx="6" ' + S + '/><text x="321" y="35" ' + C + '>링커</text>' +
      '<path d="M348 31 H368" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="370" y="16" width="60" height="30" rx="6" ' + A + '/><text x="400" y="35" ' + C + '>로더실행</text>' +
      '<rect x="46" y="70" width="90" height="30" rx="6" ' + B + '/><text x="91" y="89" ' + M + '>Java 원시코드</text>' +
      '<path d="M136 85 H166" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="168" y="70" width="96" height="30" rx="6" ' + S + '/><text x="216" y="89" ' + C + '>바이트코드</text>' +
      '<path d="M264 85 H294" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="296" y="70" width="98" height="30" rx="6" ' + A + '/><text x="345" y="89" ' + C + '>JVM/CLR 실행</text>'
    ),

    pl_syntax_diagram: wrap(440, 112, "구문 도표(Syntax Diagram): 사각형=비단말 기호 · 원/타원=단말 기호",
      '<path d="M18 52 H58" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="60" y="34" width="84" height="36" rx="4" ' + S + '/><text x="102" y="56" ' + C + '>비단말(E)</text>' +
      '<path d="M144 52 H186" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="188" y="34" width="66" height="36" rx="18" ' + A + '/><text x="221" y="56" ' + C + '>단말(+)</text>' +
      '<path d="M254 52 H296" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="298" y="34" width="84" height="36" rx="4" ' + S + '/><text x="340" y="56" ' + C + '>비단말(T)</text>' +
      '<path d="M382 52 H422" ' + L + ' marker-end="url(#arr)"/>' +
      '<text x="220" y="98" ' + M + '>EBNF: 선택 [ ] · 반복 { } · 택일 ( ) · 단말 \' \'</text>'
    ),

    pl_parse_tree: wrap(440, 130, "모호한 문법: 동일 문장 A + B * C에 서로 다른 파스 트리 2개 존재",
      '<text x="110" y="16" ' + C + '>트리 1: (A + B) * C</text>' +
      '<line x1="110" y1="32" x2="70" y2="66" ' + L + '/><line x1="110" y1="32" x2="150" y2="66" ' + L + '/>' +
      '<line x1="70" y1="66" x2="45" y2="102" ' + L + '/><line x1="70" y1="66" x2="95" y2="102" ' + L + '/>' +
      '<circle cx="110" cy="32" r="13" ' + A + '/><text x="110" y="36" ' + C + '>*</text>' +
      '<circle cx="70" cy="66" r="13" ' + S + '/><text x="70" y="70" ' + C + '>+</text>' +
      '<circle cx="150" cy="66" r="13" ' + B + '/><text x="150" y="70" ' + C + '>C</text>' +
      '<circle cx="45" cy="102" r="12" ' + B + '/><text x="45" y="106" ' + C + '>A</text>' +
      '<circle cx="95" cy="102" r="12" ' + B + '/><text x="95" y="106" ' + C + '>B</text>' +
      '<text x="330" y="16" ' + C + '>트리 2: A + (B * C)</text>' +
      '<line x1="330" y1="32" x2="290" y2="66" ' + L + '/><line x1="330" y1="32" x2="370" y2="66" ' + L + '/>' +
      '<line x1="370" y1="66" x2="345" y2="102" ' + L + '/><line x1="370" y1="66" x2="395" y2="102" ' + L + '/>' +
      '<circle cx="330" cy="32" r="13" ' + S + '/><text x="330" y="36" ' + C + '>+</text>' +
      '<circle cx="290" cy="66" r="13" ' + B + '/><text x="290" y="70" ' + C + '>A</text>' +
      '<circle cx="370" cy="66" r="13" ' + A + '/><text x="370" y="70" ' + C + '>*</text>' +
      '<circle cx="345" cy="102" r="12" ' + B + '/><text x="345" y="106" ' + C + '>B</text>' +
      '<circle cx="395" cy="102" r="12" ' + B + '/><text x="395" y="106" ' + C + '>C</text>'
    ),

    pl_ll_lr: wrap(440, 122, "하향식 LL 파서(루트→단말, 좌순환 금지) vs 상향식 LR 파서(단말→루트, 이동·환원)",
      '<rect x="18" y="16" width="184" height="92" rx="10" ' + S + '/>' +
      '<text x="110" y="36" ' + C + '>하향식 (LL 파서)</text>' +
      '<text x="110" y="56" ' + M + '>루트 ━━▶ 단말 (좌측 유도)</text>' +
      '<text x="110" y="76" ' + M + '>좌순환 A → Aα 시 무한재귀!</text>' +
      '<text x="110" y="96" ' + M + '>재귀 하강 파싱</text>' +
      '<rect x="238" y="16" width="184" height="92" rx="10" ' + A + '/>' +
      '<text x="330" y="36" ' + C + '>상향식 (LR 파서)</text>' +
      '<text x="330" y="56" ' + M + '>단말 ━━▶ 루트 (우측유도 역순)</text>' +
      '<text x="330" y="76" ' + M + '>이동(Shift) · 환원(Reduce)</text>' +
      '<text x="330" y="96" ' + M + '>좌순환 허용 · 강력한 범위</text>'
    ),

    pl_barron: wrap(440, 118, "Barron 변수 표기법 — 변수의 4요소: 식별자 · 자료속성 · 주소(L-value) · 값(R-value)",
      '<rect x="26" y="36" width="90" height="44" rx="8" ' + S + '/><text x="71" y="54" ' + C + '>식별자</text><text x="71" y="71" ' + M + '>count</text>' +
      '<path d="M116 58 H152" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="154" y="36" width="96" height="44" rx="8" ' + B + '/><text x="202" y="54" ' + C + '>자료 속성</text><text x="202" y="71" ' + M + '>int (4B)</text>' +
      '<path d="M250 58 H286" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="288" y="20" width="128" height="36" ' + A + '/><text x="352" y="42" ' + C + '>L-value: 0x1040</text>' +
      '<rect x="288" y="56" width="128" height="36" ' + S + '/><text x="352" y="78" ' + C + '>R-value: 42</text>'
    ),

    pl_memory_areas: wrap(440, 122, "기억장소 3대 영역: 정적(Static) · 스택(Stack, 준동적) · 힙(Heap, 동적)",
      '<rect x="16" y="16" width="126" height="92" rx="8" ' + B + '/><text x="79" y="38" ' + C + '>정적 (Static)</text><text x="79" y="58" ' + M + '>전역 · static</text><text x="79" y="76" ' + M + '>수명 = 전체 실행</text><text x="79" y="94" ' + M + '>재귀 호출 불가</text>' +
      '<rect x="157" y="16" width="126" height="92" rx="8" ' + S + '/><text x="220" y="38" ' + C + '>스택 (Stack)</text><text x="220" y="58" ' + M + '>지역변수 · LIFO</text><text x="220" y="76" ' + M + '>호출시 생성/반환소멸</text><text x="220" y="94" ' + M + '>재귀 호출 지원!</text>' +
      '<rect x="298" y="16" width="126" height="92" rx="8" ' + A + '/><text x="361" y="38" ' + C + '>힙 (Heap)</text><text x="361" y="58" ' + M + '>malloc · new</text><text x="361" y="76" ' + M + '>수동해제 / GC</text><text x="361" y="94" ' + M + '>누수·댕글링 주의</text>'
    ),

    pl_activation_record: wrap(440, 130, "활성화 레코드(스택 프레임)와 동적 체인 · 정적 체인 · Display[]",
      '<rect x="24" y="12" width="165" height="22" ' + B + '/><text x="106" y="27" ' + M + '>지역 변수 (Local)</text>' +
      '<rect x="24" y="34" width="165" height="22" ' + S + '/><text x="106" y="49" ' + C + '>정적 링크 (어휘 부모)</text>' +
      '<rect x="24" y="56" width="165" height="22" ' + A + '/><text x="106" y="71" ' + C + '>동적 링크 (호출자)</text>' +
      '<rect x="24" y="78" width="165" height="22" ' + B + '/><text x="106" y="93" ' + M + '>복귀 주소 (Return Addr)</text>' +
      '<rect x="24" y="100" width="165" height="22" ' + B + '/><text x="106" y="115" ' + M + '>매개변수 (Params)</text>' +
      '<rect x="225" y="18" width="196" height="42" rx="8" ' + S + '/><text x="323" y="36" ' + C + '>정적 체인 → 비지역 변수 탐색</text><text x="323" y="52" ' + M + '>Display[] 배열로 O(1) 단축</text>' +
      '<rect x="225" y="72" width="196" height="42" rx="8" ' + A + '/><text x="323" y="90" ' + C + '>동적 체인 → 호출 순서 역추적</text><text x="323" y="106" ' + M + '>함수 반환 시 스택 프레임 해제</text>'
    ),

    /* ==================== 3. C프로그래밍 (C-PROG) ==================== */
    c_build_pipe: wrap(440, 108, "C 프로그램 빌드 과정: .c → 전처리 → 컴파일(.obj) → 링킹(.exe) → 실행",
      '<rect x="10" y="34" width="70" height="36" rx="7" ' + B + '/><text x="45" y="56" ' + C + '>소스(.c)</text>' +
      '<path d="M80 52 H102" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="104" y="34" width="84" height="36" rx="7" ' + S + '/><text x="146" y="56" ' + C + '>컴파일러</text>' +
      '<path d="M188 52 H210" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="212" y="34" width="76" height="36" rx="7" ' + B + '/><text x="250" y="56" ' + C + '>목적(.obj)</text>' +
      '<path d="M288 52 H310" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="312" y="34" width="52" height="36" rx="7" ' + A + '/><text x="338" y="56" ' + C + '>링커</text>' +
      '<path d="M364 52 H382" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="384" y="34" width="48" height="36" rx="7" ' + S + '/><text x="408" y="56" ' + C + '>.exe</text>'
    ),

    c_char_overflow: wrap(440, 120, "1바이트 signed char 표현 범위(-128 ~ +127)와 오버플로 순환",
      '<circle cx="140" cy="60" r="44" fill="none" stroke="var(--cs-blue)" stroke-width="2.2"/>' +
      '<text x="140" y="28" ' + C + '>0</text>' +
      '<text x="198" y="64" ' + C + '>+127</text>' +
      '<text x="80" y="64" ' + C + '>-128</text>' +
      '<path d="M174 86 A44 44 0 0 1 106 86" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<text x="140" y="114" ' + M + '>+127 + 1 → -128!</text>' +
      '<rect x="235" y="20" width="188" height="82" rx="8" ' + B + '/>' +
      '<text x="329" y="40" ' + C + '>C 기본 자료형 크기</text>' +
      '<text x="329" y="58" ' + M + '>char: 1B | short: 2B</text>' +
      '<text x="329" y="76" ' + M + '>int / float / ulong: 4B</text>' +
      '<text x="329" y="94" ' + C + '>double: 8B (최대)</text>'
    ),

    c_switch_fall: wrap(440, 122, "switch-case에서 break 누락 시 아래 case까지 연쇄 실행(Fall-Through)",
      '<rect x="18" y="16" width="186" height="90" rx="8" ' + B + '/>' +
      '<text x="111" y="36" ' + C + '>n = 11 → n % 5 == 1</text>' +
      '<text x="111" y="56" ' + M + '>case 1: 안전모드 (break 없음!)</text>' +
      '<text x="111" y="76" ' + C + '>case 2: 최대토크 강제개방</text>' +
      '<text x="111" y="96" ' + M + '>break; ← 여기서 정지</text>' +
      '<path d="M210 60 H252" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="256" y="24" width="166" height="74" rx="8" ' + A + '/>' +
      '<text x="339" y="48" ' + C + '>case 1 + case 2</text>' +
      '<text x="339" y="68" ' + C + '>둘 다 연쇄 실행!</text>' +
      '<text x="339" y="86" ' + M + '>반드시 break; 확인</text>'
    ),

    c_string_null: wrap(440, 114, "C 문자열의 끝 널 문자 \'\\0\' — strlen(\"HELLO\")=5 vs sizeof=6바이트",
      '<rect x="28" y="28" width="54" height="38" ' + S + '/><text x="55" y="51" ' + C + '>\'H\'</text><text x="55" y="82" ' + M + '>[0]</text>' +
      '<rect x="82" y="28" width="54" height="38" ' + S + '/><text x="109" y="51" ' + C + '>\'E\'</text><text x="109" y="82" ' + M + '>[1]</text>' +
      '<rect x="136" y="28" width="54" height="38" ' + S + '/><text x="163" y="51" ' + C + '>\'L\'</text><text x="163" y="82" ' + M + '>[2]</text>' +
      '<rect x="190" y="28" width="54" height="38" ' + S + '/><text x="217" y="51" ' + C + '>\'L\'</text><text x="217" y="82" ' + M + '>[3]</text>' +
      '<rect x="244" y="28" width="54" height="38" ' + S + '/><text x="271" y="51" ' + C + '>\'O\'</text><text x="271" y="82" ' + M + '>[4]</text>' +
      '<rect x="298" y="28" width="66" height="38" ' + A + '/><text x="331" y="51" ' + C + '>\'\\0\'</text><text x="331" y="82" ' + C + '>[5] 널!</text>' +
      '<text x="220" y="104" ' + M + '>strlen = 5 (순수 길이)  |  sizeof = 6 (널 문자 1B 포함)</text>'
    ),

    c_pointer_arith: wrap(440, 122, "포인터 간접 참조(*p), 이중 포인터(**pp), 포인터 산술(p + 3)",
      '<rect x="16" y="22" width="84" height="44" rx="6" ' + A + '/><text x="58" y="40" ' + C + '>pp</text><text x="58" y="57" ' + M + '>0x2000</text>' +
      '<path d="M100 44 H146" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="148" y="22" width="94" height="44" rx="6" ' + S + '/><text x="195" y="40" ' + C + '>p (0x2000)</text><text x="195" y="57" ' + M + '>0x1000</text>' +
      '<path d="M242 44 H288" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="290" y="22" width="128" height="44" rx="6" ' + B + '/><text x="354" y="40" ' + C + '>a[4] (0x1000)</text><text x="354" y="57" ' + C + '>값 = 50</text>' +
      '<text x="220" y="90" ' + C + '>*p == 50   |   **pp == 50   |   q = p + 3 → a[7] (80)</text>' +
      '<text x="220" y="108" ' + M + '>포인터 차 p - q = 바이트가 아닌 원소 칸 수(-3)!</text>'
    ),

    c_struct_union: wrap(440, 122, "구조체(struct: 멤버별 독립 공간 합) vs 공용체(union: 최대 멤버 공간 공유)",
      '<text x="108" y="18" ' + C + '>struct (독립 메모리 합)</text>' +
      '<rect x="24" y="28" width="84" height="44" ' + S + '/><text x="66" y="48" ' + C + '>int a</text><text x="66" y="64" ' + M + '>4 bytes</text>' +
      '<rect x="108" y="28" width="90" height="44" ' + A + '/><text x="153" y="48" ' + C + '>double b</text><text x="153" y="64" ' + M + '>8 bytes</text>' +
      '<text x="110" y="96" ' + M + '>접근: x.a / p-&gt;a = (*p).a</text>' +
      '<text x="330" y="18" ' + C + '>union (동일 주소 공유!)</text>' +
      '<rect x="250" y="28" width="164" height="44" rx="6" ' + A + '/><text x="332" y="47" ' + C + '>blood_pressure / kill_cmd</text><text x="332" y="64" ' + M + '>같은 4B 메모리 공유</text>' +
      '<text x="332" y="96" ' + M + '>크기 = 가장 큰 멤버 1개 크기</text>'
    ),

    c_heap_file: wrap(440, 118, "동적 힙 메모리(malloc/free)와 파일 모드(\"rb\" vs \"w\" 덮어쓰기)",
      '<rect x="16" y="16" width="194" height="88" rx="8" ' + S + '/>' +
      '<text x="113" y="36" ' + C + '>힙 동적 할당 (&lt;stdlib.h&gt;)</text>' +
      '<text x="113" y="56" ' + M + '>malloc(크기) → 힙 할당 (실패 NULL)</text>' +
      '<text x="113" y="74" ' + M + '>free(p) 누락 → 메모리 누수!</text>' +
      '<text x="113" y="92" ' + M + '>calloc(0초기화) · realloc(재할당)</text>' +
      '<rect x="230" y="16" width="194" height="88" rx="8" ' + A + '/>' +
      '<text x="327" y="36" ' + C + '>파일 입출력 (&lt;stdio.h&gt;)</text>' +
      '<text x="327" y="56" ' + M + '>"w" : 기존 내용 삭제 후 쓰기</text>' +
      '<text x="327" y="74" ' + M + '>"rb": 이진 읽기 · EOF 끝 검사</text>' +
      '<text x="327" y="92" ' + M + '>fseek(fp, 0, SEEK_SET) 위치 이동</text>'
    ),

    /* ==================== 4. 시뮬레이션 (SIM) ==================== */
    sim_montecarlo: wrap(440, 128, "몬테카를로 π 추정 — 1사분면 단위 정사각형 내 1/4원(A = π/4) 점 비율",
      '<rect x="34" y="16" width="92" height="92" ' + B + '/>' +
      '<path d="M34 108 L34 16 A92 92 0 0 1 126 108 Z" ' + A + '/>' +
      '<circle cx="58" cy="84" r="3" fill="var(--accent)"/><circle cx="76" cy="60" r="3" fill="var(--accent)"/>' +
      '<circle cx="94" cy="92" r="3" fill="var(--accent)"/><circle cx="114" cy="30" r="3" fill="var(--text-muted)"/>' +
      '<text x="72" y="78" ' + C + '>A=π/4</text><text x="24" y="22" ' + M + '>1</text><text x="128" y="120" ' + M + '>1</text>' +
      '<rect x="160" y="18" width="260" height="90" rx="8" ' + S + '/>' +
      '<text x="290" y="38" ' + C + '>2차원 난수 (x, y) ∈ [0,1)² · 50,000개</text>' +
      '<text x="290" y="58" ' + M + '>x² + y² ≤ 1 이면 count = count + 1</text>' +
      '<text x="290" y="78" ' + C + '>A = count / limit (50,000)</text>' +
      '<text x="290" y="98" ' + C + '>π ≈ 4 × A  (정적 · 확률적 모델)</text>'
    ),

    sim_queue_single: wrap(440, 122, "단일 창구 대기행렬 — 도착(prarr) → 대기열(queue) → 창구(tpump)",
      '<rect x="14" y="34" width="84" height="42" rx="8" ' + B + '/><text x="56" y="52" ' + C + '>도착</text><text x="56" y="68" ' + M + '>U &lt; prarr·dt</text>' +
      '<path d="M98 55 H126" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="128" y="34" width="110" height="42" rx="6" ' + S + '/><text x="183" y="52" ' + C + '>대기열 (queue)</text><text x="183" y="68" ' + M + '>totque += queue</text>' +
      '<path d="M238 55 H266" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<circle cx="302" cy="55" r="30" ' + A + '/><text x="302" y="52" ' + C + '>창구</text><text x="302" y="67" ' + M + '>tpump</text>' +
      '<path d="M332 55 H366" ' + L + ' marker-end="url(#arr)"/><text x="398" y="59" ' + C + '>출발</text>' +
      '<text x="220" y="106" ' + M + '>aveque = totque / (tlimit/tstep)   |   avgwt = totque / totarr</text>'
    ),

    sim_queue_multi: wrap(440, 126, "복수 창구(2창구) 병렬 대기행렬 — tpump(1), tpump(2) 배열 제어",
      '<rect x="18" y="42" width="114" height="42" rx="8" ' + S + '/><text x="75" y="60" ' + C + '>공통 대기열</text><text x="75" y="76" ' + M + '>queue · totarr</text>' +
      '<path d="M132 55 L196 34" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<path d="M132 71 L196 92" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="200" y="14" width="120" height="38" rx="18" ' + A + '/><text x="260" y="37" ' + C + '>창구 1: tpump(1)</text>' +
      '<rect x="200" y="74" width="120" height="38" rx="18" ' + A + '/><text x="260" y="97" ' + C + '>창구 2: tpump(2)</text>' +
      '<path d="M320 33 H360 M320 93 H360" ' + L + ' marker-end="url(#arr)"/>' +
      '<text x="396" y="66" ' + M + '>while(i&lt;2)</text>'
    ),

    sim_time_advance: wrap(440, 124, "시간 진행법: 고정시간법(일정 tstep) vs 가변시간법(사건 시각으로 점프)",
      '<text x="58" y="26" ' + C + '>고정시간법</text>' +
      '<line x1="110" y1="22" x2="412" y2="22" ' + L + ' marker-end="url(#arr)"/>' +
      '<line x1="130" y1="14" x2="130" y2="30" ' + L + '/><line x1="175" y1="14" x2="175" y2="30" ' + L + '/><line x1="220" y1="14" x2="220" y2="30" ' + L + '/><line x1="265" y1="14" x2="265" y2="30" ' + L + '/><line x1="310" y1="14" x2="310" y2="30" ' + L + '/><line x1="355" y1="14" x2="355" y2="30" ' + L + '/>' +
      '<text x="260" y="46" ' + M + '>tstep 일정 간격 · 종료조건 = 처리 시간(tlimit)</text>' +
      '<text x="58" y="80" ' + C + '>가변시간법</text>' +
      '<line x1="110" y1="76" x2="412" y2="76" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<circle cx="135" cy="76" r="5" fill="var(--accent)"/><circle cx="218" cy="76" r="5" fill="var(--accent)"/><circle cx="255" cy="76" r="5" fill="var(--accent)"/><circle cx="362" cy="76" r="5" fill="var(--accent)"/>' +
      '<path d="M135 68 Q176 52 215 68" ' + LA + ' marker-end="url(#arrA)"/><path d="M255 68 Q308 50 359 68" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<text x="260" y="106" ' + M + '>다음 사건 시각(tne)으로 점프 · 종료조건 = 고객 수(totarr)</text>'
    ),

    sim_discrete_event: wrap(440, 124, "이산사건 시뮬레이션 루프: timing → arrive(tne[1]) / depart(tne[2])",
      '<rect x="16" y="42" width="84" height="36" rx="8" ' + B + '/><text x="58" y="64" ' + C + '>call init</text>' +
      '<path d="M100 60 H126" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="128" y="38" width="96" height="44" rx="8" ' + A + '/><text x="176" y="57" ' + C + '>call timing</text><text x="176" y="73" ' + M + '>min(tne[1,2])</text>' +
      '<path d="M224 50 L268 28" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<path d="M224 70 L268 92" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="272" y="12" width="150" height="36" rx="8" ' + S + '/><text x="347" y="34" ' + C + '>next=1: arrive (marrvt)</text>' +
      '<rect x="272" y="72" width="150" height="36" rx="8" ' + S + '/><text x="347" y="94" ' + C + '>next=2: depart (mservt)</text>'
    ),

    sim_lcg_chi2: wrap(440, 120, "선형 합동법 주기 순환 & χ² 난수 검정 (df=k-1, 기대값 n/k)",
      '<rect x="16" y="16" width="194" height="88" rx="8" ' + S + '/>' +
      '<text x="113" y="36" ' + C + '>선형 합동법</text>' +
      '<text x="113" y="56" ' + C + '>X_i = (aX_{i-1} + c) mod m</text>' +
      '<text x="113" y="76" ' + M + '>c≠0 혼합식 | c=0 승산식</text>' +
      '<text x="113" y="94" ' + M + '>U_i = X_i / m ∈ [0,1)</text>' +
      '<rect x="230" y="16" width="194" height="88" rx="8" ' + A + '/>' +
      '<text x="327" y="36" ' + C + '>난수 검정 (n=6000, k=100)</text>' +
      '<text x="327" y="56" ' + M + '>1차원 χ²: df=99, n/k=60</text>' +
      '<text x="327" y="74" ' + M + '>2차원 연속형: 3000쌍/100=30</text>' +
      '<text x="327" y="92" ' + C + '>독립성 검정 = Runs 검정</text>'
    ),

    sim_inverse_transform: wrap(440, 126, "역변환법(Inverse Transform) — U[0,1) → x = F⁻¹(U) = -m·ln(U)",
      '<line x1="44" y1="104" x2="210" y2="104" ' + L + ' marker-end="url(#arr)"/>' +
      '<line x1="44" y1="104" x2="44" y2="14" ' + L + ' marker-end="url(#arr)"/>' +
      '<path d="M44 104 Q75 34 198 24" stroke="var(--cs-blue)" stroke-width="2.2" fill="none"/>' +
      '<line x1="44" y1="54" x2="96" y2="54" ' + LA + ' stroke-dasharray="4 3"/>' +
      '<line x1="96" y1="54" x2="96" y2="104" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<text x="26" y="58" ' + C + '>U</text><text x="96" y="118" ' + C + '>x</text><text x="160" y="20" ' + M + '>F(x)=1-e^(-x/m)</text>' +
      '<rect x="232" y="22" width="192" height="82" rx="8" ' + B + '/>' +
      '<text x="328" y="44" ' + C + '>확률변수 발생 4기법</text>' +
      '<text x="328" y="64" ' + C + '>역변환법: x = -m·ln(U)</text>' +
      '<text x="328" y="82" ' + M + '>합성법 · 결합법(Box-Muller)</text>' +
      '<text x="328" y="98" ' + M + '>채택기각법 (역함수 불가 시)</text>'
    ),

    /* ==================== 5. 머신러닝 (ML) ==================== */
    ml_overfit: wrap(440, 126, "편향-분산 트레이드오프 & 과다적합(Overfitting) 조기 종료 지점",
      '<line x1="36" y1="104" x2="412" y2="104" ' + L + ' marker-end="url(#arr)"/>' +
      '<line x1="36" y1="104" x2="36" y2="14" ' + L + ' marker-end="url(#arr)"/>' +
      '<path d="M44 26 Q180 76 390 94" stroke="var(--cs-blue)" stroke-width="2.2" fill="none"/><text x="366" y="88" ' + M + '>훈련 손실</text>' +
      '<path d="M44 22 Q180 96 225 66 T390 22" stroke="var(--accent)" stroke-width="2.4" fill="none"/><text x="360" y="18" ' + C + '>검증 손실</text>' +
      '<line x1="215" y1="18" x2="215" y2="104" stroke="#22c55e" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<text x="122" y="118" ' + M + '>과소적합(고편향)</text><text x="215" y="118" ' + C + '>최적점</text><text x="325" y="118" ' + C + '>과다적합(고분산)</text>'
    ),

    ml_knn_bayes: wrap(440, 124, "KNN(거리 기반 다수결 · 스케일링 필수) vs 로지스틱 시그모이드",
      '<circle cx="110" cy="64" r="38" ' + A + ' stroke-dasharray="4 3"/>' +
      '<circle cx="110" cy="64" r="5" fill="var(--text)"/>' +
      '<circle cx="92" cy="52" r="5" fill="var(--accent)"/><circle cx="126" cy="54" r="5" fill="var(--accent)"/><circle cx="104" cy="84" r="5" fill="var(--cs-blue)"/>' +
      '<text x="110" y="116" ' + M + '>KNN (K=3: 빨강 2 vs 파랑 1)</text>' +
      '<line x1="236" y1="98" x2="416" y2="98" ' + L + '/><line x1="326" y1="104" x2="326" y2="16" ' + L + '/>' +
      '<path d="M242 94 C298 94 304 24 410 24" stroke="var(--cs-blue)" stroke-width="2.4" fill="none"/>' +
      '<circle cx="326" cy="59" r="4" fill="var(--accent)"/><text x="364" y="63" ' + C + '>σ(0)=0.5</text>' +
      '<text x="326" y="116" ' + M + '>로지스틱 회귀 σ(z)=1/(1+e⁻ᶻ)</text>'
    ),

    ml_kmeans_pca: wrap(440, 124, "비지도 K-Means 군집화 vs PCA(분산 최대) · LDA(클래스 분리)",
      '<circle cx="72" cy="48" r="24" ' + S + ' stroke-dasharray="3 2"/><circle cx="72" cy="48" r="4" fill="var(--accent)"/>' +
      '<circle cx="144" cy="80" r="24" ' + A + ' stroke-dasharray="3 2"/><circle cx="144" cy="80" r="4" fill="var(--cs-blue)"/>' +
      '<text x="108" y="116" ' + M + '>K-Means: 할당 ↔ 중심점 갱신</text>' +
      '<line x1="238" y1="92" x2="404" y2="26" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<line x1="292" y1="30" x2="348" y2="94" stroke="var(--cs-blue)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<text x="366" y="22" ' + C + '>PC1 (분산 최대)</text>' +
      '<text x="330" y="116" ' + M + '>PCA(비지도·직교) vs LDA(지도·C-1)</text>'
    ),

    ml_ensemble_tree: wrap(440, 124, "앙상블: 배깅/랜덤포레스트(병렬·분산↓) vs 부스팅(순차·편향↓)",
      '<rect x="16" y="16" width="194" height="90" rx="8" ' + S + '/>' +
      '<text x="113" y="36" ' + C + '>배깅 · 랜덤 포레스트</text>' +
      '<text x="113" y="56" ' + M + '>복원추출 + 병렬 독립 트리</text>' +
      '<text x="113" y="74" ' + M + '>노드마다 특징 무작위 선택</text>' +
      '<text x="113" y="94" ' + C + '>과적합(분산) 대폭 감소</text>' +
      '<rect x="230" y="16" width="194" height="90" rx="8" ' + A + '/>' +
      '<text x="327" y="36" ' + C + '>부스팅 (AdaBoost · GBM)</text>' +
      '<text x="327" y="56" ' + M + '>트리1 → 오답/잔차 → 트리2</text>' +
      '<text x="327" y="74" ' + M + '>순차적 오차 집중 보완</text>' +
      '<text x="327" y="94" ' + C + '>편향(Bias) 대폭 감소</text>'
    ),

    ml_svm_margin: wrap(440, 126, "SVM 최대 마진 초평면(2/||w||) & 서포트 벡터",
      '<line x1="88" y1="112" x2="218" y2="14" stroke="var(--text)" stroke-width="2.4"/>' +
      '<line x1="56" y1="112" x2="186" y2="14" stroke="var(--cs-blue)" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<line x1="120" y1="112" x2="250" y2="14" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<circle cx="96" cy="82" r="6" ' + S + '/><circle cx="142" cy="48" r="6" ' + S + '/>' +
      '<circle cx="182" cy="65" r="6" ' + A + '/><circle cx="148" cy="91" r="6" ' + A + '/>' +
      '<rect x="256" y="18" width="168" height="90" rx="8" ' + B + '/>' +
      '<text x="340" y="40" ' + C + '>마진 폭 = 2 / ||w||</text>' +
      '<text x="340" y="60" ' + M + '>경계 점 = 서포트 벡터</text>' +
      '<text x="340" y="78" ' + M + '>소프트 마진 C↑ → 좁은 마진</text>' +
      '<text x="340" y="96" ' + C + '>비선형 → RBF 커널 트릭</text>'
    ),

    ml_mlp_act: wrap(440, 124, "다층 퍼셉트론(MLP) 구조 & 핵심 활성화 함수 ReLU / Leaky ReLU",
      '<circle cx="48" cy="40" r="10" ' + B + '/><circle cx="48" cy="84" r="10" ' + B + '/>' +
      '<circle cx="122" cy="26" r="10" ' + S + '/><circle cx="122" cy="62" r="10" ' + S + '/><circle cx="122" cy="98" r="10" ' + S + '/>' +
      '<circle cx="192" cy="62" r="11" ' + A + '/>' +
      '<path d="M58 40 L112 26 M58 40 L112 62 M58 40 L112 98 M58 84 L112 26 M58 84 L112 62 M58 84 L112 98 M132 26 L181 62 M132 62 L181 62 M132 98 L181 62" ' + L + '/>' +
      '<text x="120" y="118" ' + M + '>은닉층으로 XOR 돌파</text>' +
      '<line x1="242" y1="90" x2="412" y2="90" ' + L + '/><line x1="316" y1="104" x2="316" y2="18" ' + L + '/>' +
      '<path d="M248 90 L316 90 L398 22" stroke="var(--accent)" stroke-width="2.4" fill="none"/>' +
      '<path d="M248 98 L316 90" stroke="var(--cs-blue)" stroke-width="2" stroke-dasharray="4 2" fill="none"/>' +
      '<text x="366" y="34" ' + C + '>ReLU</text><text x="278" y="114" ' + M + '>Leaky ReLU(αx)</text>'
    ),

    ml_backprop_opt: wrap(440, 118, "신경망 학습 루프: 순전파 → 손실 → 연쇄법칙 역전파 → Adam 갱신",
      '<rect x="14" y="24" width="84" height="36" rx="8" ' + S + '/><text x="56" y="46" ' + C + '>순전파</text>' +
      '<path d="M98 42 H122" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="124" y="24" width="84" height="36" rx="8" ' + B + '/><text x="166" y="46" ' + C + '>손실 계산</text>' +
      '<path d="M208 42 H232" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="234" y="24" width="94" height="36" rx="8" ' + A + '/><text x="281" y="46" ' + C + '>오류 역전파</text>' +
      '<path d="M328 42 H350" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="352" y="24" width="76" height="36" rx="8" ' + S + '/><text x="390" y="46" ' + C + '>Adam 갱신</text>' +
      '<text x="220" y="84" ' + M + '>Dropout(훈련시 차단) · Weight Decay(L2) · BatchNorm · He 초기화</text>' +
      '<text x="220" y="102" ' + M + '>1 Epoch = 전체 데이터 / Batch Size iterations</text>'
    ),

    ml_cnn_pool: wrap(440, 124, "CNN 합성곱(공간 보존·가중치 공유) & Max Pooling(파라미터 0개)",
      '<rect x="18" y="22" width="72" height="72" ' + B + '/><rect x="26" y="30" width="28" height="28" ' + A + '/>' +
      '<text x="54" y="108" ' + M + '>입력 7×7</text>' +
      '<path d="M96 56 H128" ' + LA + ' marker-end="url(#arrA)"/><text x="112" y="48" ' + M + '>3×3</text>' +
      '<rect x="134" y="30" width="56" height="56" ' + S + '/><text x="162" y="62" ' + C + '>5×5</text><text x="162" y="108" ' + M + '>특징맵</text>' +
      '<path d="M196 56 H232" ' + L + ' marker-end="url(#arr)"/><text x="214" y="48" ' + M + '>Pool</text>' +
      '<rect x="238" y="38" width="40" height="40" ' + A + '/><text x="258" y="62" ' + C + '>Max</text><text x="258" y="108" ' + M + '>파라미터 0</text>' +
      '<rect x="296" y="22" width="130" height="78" rx="8" ' + B + '/>' +
      '<text x="361" y="44" ' + C + '>ResNet: F(x)+x</text>' +
      '<text x="361" y="64" ' + M + '>YOLO: 1-Stage 실시간</text>' +
      '<text x="361" y="84" ' + M + '>GAP: FC 과적합 방지</text>'
    ),

    ml_rnn_lstm_tf: wrap(440, 124, "시퀀스 진화: RNN → LSTM(셀 상태 3게이트) → Transformer(Self-Attention)",
      '<rect x="14" y="18" width="122" height="86" rx="8" ' + B + '/><text x="75" y="40" ' + C + '>RNN (BPTT)</text><text x="75" y="60" ' + M + '>h_{t-1} → h_t 순차</text><text x="75" y="80" ' + M + '>장기의존성 소실</text>' +
      '<path d="M136 60 H156" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="158" y="18" width="126" height="86" rx="8" ' + S + '/><text x="221" y="40" ' + C + '>LSTM / GRU</text><text x="221" y="60" ' + M + '>셀 상태 C_t 고속도로</text><text x="221" y="80" ' + M + '>망각·입력·출력 게이트</text>' +
      '<path d="M284 60 H304" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="306" y="18" width="122" height="86" rx="8" ' + A + '/><text x="367" y="40" ' + C + '>Transformer</text><text x="367" y="60" ' + M + '>Self-Attention(Q,K,V)</text><text x="367" y="80" ' + M + '>위치인코딩 · BERT/GPT</text>'
    ),

    ml_rl_dqn: wrap(440, 124, "강화학습 MDP 루프(S, A, R) & DQN(경험 리플레이 + 타깃 네트워크)",
      '<rect x="22" y="18" width="150" height="36" rx="8" ' + A + '/><text x="97" y="40" ' + C + '>에이전트 (정책 π · Q)</text>' +
      '<rect x="22" y="76" width="150" height="36" rx="8" ' + S + '/><text x="97" y="98" ' + C + '>환경 (MDP · 시뮬레이터)</text>' +
      '<path d="M140 54 V74" ' + LA + ' marker-end="url(#arrA)"/><text x="164" y="68" ' + M + '>행동 A</text>' +
      '<path d="M54 76 V56" stroke="var(--cs-blue)" stroke-width="2" fill="none" marker-end="url(#arr)"/><text x="26" y="68" ' + M + '>S, R</text>' +
      '<rect x="206" y="18" width="218" height="94" rx="8" ' + B + '/>' +
      '<text x="315" y="38" ' + C + '>Q-학습 &amp; DQN 핵심</text>' +
      '<text x="315" y="58" ' + M + '>벨만: r + γ max Q(s\', a\')</text>' +
      '<text x="315" y="76" ' + M + '>ε-greedy (탐험 vs 활용)</text>' +
      '<text x="315" y="94" ' + C + '>경험 리플레이 + 타깃 네트워크</text>'
    ),

    /* ==================== 문제 전용 1:1 정확 도식 (DS) ==================== */
    ds_q_graph_v1_v7: wrap(420, 165, "문제 그래프: 정점 v1~v7 · 무방향 간선 8개",
      '<line x1="210" y1="22" x2="125" y2="62" ' + L + '/><line x1="210" y1="22" x2="295" y2="62" ' + L + '/>' +
      '<line x1="125" y1="62" x2="75" y2="108" ' + L + '/><line x1="125" y1="62" x2="175" y2="108" ' + L + '/>' +
      '<line x1="295" y1="62" x2="295" y2="108" ' + L + '/>' +
      '<line x1="75" y1="108" x2="210" y2="146" ' + L + '/><line x1="175" y1="108" x2="210" y2="146" ' + L + '/><line x1="295" y1="108" x2="210" y2="146" ' + L + '/>' +
      '<circle cx="210" cy="22" r="15" ' + A + '/><text x="210" y="26" ' + C + '>v1</text>' +
      '<circle cx="125" cy="62" r="15" ' + S + '/><text x="125" y="66" ' + C + '>v2</text>' +
      '<circle cx="295" cy="62" r="15" ' + S + '/><text x="295" y="66" ' + C + '>v3</text>' +
      '<circle cx="75" cy="108" r="15" ' + B + '/><text x="75" y="112" ' + C + '>v4</text>' +
      '<circle cx="175" cy="108" r="15" ' + B + '/><text x="175" y="112" ' + C + '>v5</text>' +
      '<circle cx="295" cy="108" r="15" ' + B + '/><text x="295" y="112" ' + C + '>v6</text>' +
      '<circle cx="210" cy="146" r="15" ' + A + '/><text x="210" y="150" ' + C + '>v7</text>'
    ),

    ds_q_graph_a_h: wrap(420, 165, "문제 그래프: 정점 a~h · 무방향 간선 10개",
      '<line x1="210" y1="22" x2="130" y2="62" ' + L + '/><line x1="210" y1="22" x2="290" y2="62" ' + L + '/>' +
      '<line x1="130" y1="62" x2="70" y2="108" ' + L + '/><line x1="130" y1="62" x2="165" y2="108" ' + L + '/>' +
      '<line x1="290" y1="62" x2="255" y2="108" ' + L + '/><line x1="290" y1="62" x2="350" y2="108" ' + L + '/>' +
      '<line x1="70" y1="108" x2="210" y2="146" ' + L + '/><line x1="165" y1="108" x2="210" y2="146" ' + L + '/>' +
      '<line x1="255" y1="108" x2="210" y2="146" ' + L + '/><line x1="350" y1="108" x2="210" y2="146" ' + L + '/>' +
      '<circle cx="210" cy="22" r="14" ' + A + '/><text x="210" y="26" ' + C + '>a</text>' +
      '<circle cx="130" cy="62" r="14" ' + S + '/><text x="130" y="66" ' + C + '>b</text>' +
      '<circle cx="290" cy="62" r="14" ' + S + '/><text x="290" y="66" ' + C + '>c</text>' +
      '<circle cx="70" cy="108" r="14" ' + B + '/><text x="70" y="112" ' + C + '>d</text>' +
      '<circle cx="165" cy="108" r="14" ' + B + '/><text x="165" y="112" ' + C + '>e</text>' +
      '<circle cx="255" cy="108" r="14" ' + B + '/><text x="255" y="112" ' + C + '>f</text>' +
      '<circle cx="350" cy="108" r="14" ' + B + '/><text x="350" y="112" ' + C + '>g</text>' +
      '<circle cx="210" cy="146" r="14" ' + A + '/><text x="210" y="150" ' + C + '>h</text>'
    ),

    ds_q_graph_1234: wrap(360, 130, "문제 그래프: 정점 1~4 · 간선 (1,2),(1,4),(2,3),(2,4),(3,4)",
      '<line x1="115" y1="28" x2="245" y2="28" ' + L + '/><line x1="115" y1="28" x2="115" y2="102" ' + L + '/>' +
      '<line x1="245" y1="28" x2="245" y2="102" ' + L + '/><line x1="245" y1="28" x2="115" y2="102" ' + L + '/>' +
      '<line x1="245" y1="102" x2="115" y2="102" ' + L + '/>' +
      '<circle cx="115" cy="28" r="15" ' + S + '/><text x="115" y="32" ' + C + '>1</text>' +
      '<circle cx="245" cy="28" r="15" ' + S + '/><text x="245" y="32" ' + C + '>2</text>' +
      '<circle cx="245" cy="102" r="15" ' + B + '/><text x="245" y="106" ' + C + '>3</text>' +
      '<circle cx="115" cy="102" r="15" ' + A + '/><text x="115" y="106" ' + C + '>4</text>'
    ),

    ds_q_digraph_123: wrap(360, 110, "문제 방향 그래프: 2 → 1, 2 → 3",
      '<line x1="180" y1="26" x2="115" y2="76" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<line x1="180" y1="26" x2="245" y2="76" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<circle cx="180" cy="24" r="15" ' + A + '/><text x="180" y="28" ' + C + '>2</text>' +
      '<circle cx="106" cy="84" r="15" ' + S + '/><text x="106" y="88" ' + C + '>1</text>' +
      '<circle cx="254" cy="84" r="15" ' + S + '/><text x="254" y="88" ' + C + '>3</text>'
    ),

    ds_q_tree_abcd: wrap(360, 130, "문제 이진트리: 루트 A(좌 B, 우 C), B의 좌 D",
      '<line x1="180" y1="24" x2="120" y2="66" ' + L + '/><line x1="180" y1="24" x2="240" y2="66" ' + L + '/>' +
      '<line x1="120" y1="66" x2="80" y2="108" ' + L + '/>' +
      '<circle cx="180" cy="24" r="15" ' + A + '/><text x="180" y="28" ' + C + '>A</text>' +
      '<circle cx="120" cy="66" r="15" ' + S + '/><text x="120" y="70" ' + C + '>B</text>' +
      '<circle cx="240" cy="66" r="15" ' + S + '/><text x="240" y="70" ' + C + '>C</text>' +
      '<circle cx="80" cy="108" r="15" ' + B + '/><text x="80" y="112" ' + C + '>D</text>'
    ),

    ds_q_tree_cnrh: wrap(360, 130, "문제 이진트리: 루트 C(좌 N, 우 R), N의 좌 H",
      '<line x1="180" y1="24" x2="120" y2="66" ' + L + '/><line x1="180" y1="24" x2="240" y2="66" ' + L + '/>' +
      '<line x1="120" y1="66" x2="80" y2="108" ' + L + '/>' +
      '<circle cx="180" cy="24" r="15" ' + A + '/><text x="180" y="28" ' + C + '>C</text>' +
      '<circle cx="120" cy="66" r="15" ' + S + '/><text x="120" y="70" ' + C + '>N</text>' +
      '<circle cx="240" cy="66" r="15" ' + S + '/><text x="240" y="70" ' + C + '>R</text>' +
      '<circle cx="80" cy="108" r="15" ' + B + '/><text x="80" y="112" ' + C + '>H</text>'
    ),

    ds_q_expr_tree: wrap(360, 130, "문제 수식 이진트리: 루트 +(좌 *, 우 4), *의 자식 2, 3",
      '<line x1="180" y1="24" x2="120" y2="66" ' + L + '/><line x1="180" y1="24" x2="240" y2="66" ' + L + '/>' +
      '<line x1="120" y1="66" x2="82" y2="108" ' + L + '/><line x1="120" y1="66" x2="158" y2="108" ' + L + '/>' +
      '<circle cx="180" cy="24" r="15" ' + A + '/><text x="180" y="28" ' + C + '>+</text>' +
      '<circle cx="120" cy="66" r="15" ' + S + '/><text x="120" y="70" ' + C + '>*</text>' +
      '<circle cx="240" cy="66" r="15" ' + B + '/><text x="240" y="70" ' + C + '>4</text>' +
      '<circle cx="82" cy="108" r="15" ' + B + '/><text x="82" y="112" ' + C + '>2</text>' +
      '<circle cx="158" cy="108" r="15" ' + B + '/><text x="158" y="112" ' + C + '>3</text>'
    ),

    ds_q_gentree_abcd: wrap(360, 108, "문제 일반 트리: 루트 A와 자식 B, C, D",
      '<line x1="180" y1="24" x2="95" y2="82" ' + L + '/><line x1="180" y1="24" x2="180" y2="82" ' + L + '/><line x1="180" y1="24" x2="265" y2="82" ' + L + '/>' +
      '<circle cx="180" cy="24" r="15" ' + A + '/><text x="180" y="28" ' + C + '>A</text>' +
      '<circle cx="95" cy="82" r="15" ' + S + '/><text x="95" y="86" ' + C + '>B</text>' +
      '<circle cx="180" cy="82" r="15" ' + S + '/><text x="180" y="86" ' + C + '>C</text>' +
      '<circle cx="265" cy="82" r="15" ' + S + '/><text x="265" y="86" ' + C + '>D</text>'
    ),

    ds_q_btree_4_12_8: wrap(380, 114, "문제 트리: 루트 [4] · 왼쪽 자식 [1, 2] · 오른쪽 자식 [8]",
      '<line x1="190" y1="42" x2="110" y2="70" ' + L + '/><line x1="190" y1="42" x2="270" y2="70" ' + L + '/>' +
      '<rect x="165" y="14" width="50" height="28" rx="6" ' + A + '/><text x="190" y="32" ' + C + '>4</text>' +
      '<rect x="68" y="70" width="84" height="28" rx="6" ' + S + '/><text x="110" y="88" ' + C + '>1 | 2</text>' +
      '<rect x="245" y="70" width="50" height="28" rx="6" ' + S + '/><text x="270" y="88" ' + C + '>8</text>'
    ),

    ds_q_linked_week: wrap(440, 116, "문제 메모리 배치: head → 75 (주소 · 데이터 · 다음 링크)",
      '<text x="220" y="18" ' + C + '>head = 75</text>' +
      '<rect x="10" y="28" width="56" height="66" rx="6" ' + B + '/><text x="38" y="45" ' + M + '>17</text><text x="38" y="65" ' + C + '>목</text><text x="38" y="84" ' + M + '>→124</text>' +
      '<rect x="70" y="28" width="56" height="66" rx="6" ' + B + '/><text x="98" y="45" ' + M + '>33</text><text x="98" y="65" ' + C + '>일</text><text x="98" y="84" ' + M + '>→0</text>' +
      '<rect x="130" y="28" width="56" height="66" rx="6" ' + B + '/><text x="158" y="45" ' + M + '>50</text><text x="158" y="65" ' + C + '>수</text><text x="158" y="84" ' + M + '>→17</text>' +
      '<rect x="190" y="28" width="56" height="66" rx="6" ' + B + '/><text x="218" y="45" ' + M + '>62</text><text x="218" y="65" ' + C + '>화</text><text x="218" y="84" ' + M + '>→50</text>' +
      '<rect x="250" y="28" width="56" height="66" rx="6" ' + A + '/><text x="278" y="45" ' + C + '>75</text><text x="278" y="65" ' + C + '>월</text><text x="278" y="84" ' + M + '>→62</text>' +
      '<rect x="310" y="28" width="56" height="66" rx="6" ' + B + '/><text x="338" y="45" ' + M + '>80</text><text x="338" y="65" ' + C + '>토</text><text x="338" y="84" ' + M + '>→33</text>' +
      '<rect x="370" y="28" width="60" height="66" rx="6" ' + B + '/><text x="400" y="45" ' + M + '>124</text><text x="400" y="65" ' + C + '>금</text><text x="400" y="84" ' + M + '>→80</text>'
    ),

    ds_q_matrix_8x9: (function () {
      var rows = [
        [0, 20, 0, 0, 9, 0, 0, 11, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0],
        [78, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 67, 0, 0, 0, 0],
        [0, 31, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 91, 0, 0, 44, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 19, 0, 0, 27, 0]
      ];
      var s = "";
      var x0 = 50, y0 = 24, cw = 40, ch = 22;
      for (var c = 0; c < 9; c++) {
        s += '<text x="' + (x0 + c * cw + cw / 2) + '" y="16" ' + M + '>[' + c + ']</text>';
      }
      for (var r = 0; r < 8; r++) {
        var ry = y0 + r * ch;
        s += '<text x="26" y="' + (ry + 15) + '" ' + M + '>[' + r + ']</text>';
        for (var col = 0; col < 9; col++) {
          var v = rows[r][col];
          var rx = x0 + col * cw;
          s += '<rect x="' + rx + '" y="' + ry + '" width="' + cw + '" height="' + ch + '" ' + (v ? A : B) + '/>';
          s += '<text x="' + (rx + cw / 2) + '" y="' + (ry + 15) + '" ' + (v ? C : M) + '>' + v + '</text>';
        }
      }
      return wrap(430, 212, "문제 행렬 A (8×9, 인덱스 [0]~[7] × [0]~[8])", s);
    })(),

    ds_q_thread_preorder: wrap(360, 140, "문제 스레드 이진트리: 실선(자식 링크) · 점선(스레드 포인터)",
      '<line x1="180" y1="24" x2="120" y2="66" ' + L + '/><line x1="180" y1="24" x2="240" y2="66" ' + L + '/>' +
      '<line x1="120" y1="66" x2="82" y2="112" ' + L + '/><line x1="120" y1="66" x2="158" y2="112" ' + L + '/>' +
      '<path d="M97 112 Q120 132 141 114" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 3" fill="none" marker-end="url(#arrA)"/>' +
      '<path d="M173 112 Q218 112 236 83" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 3" fill="none" marker-end="url(#arrA)"/>' +
      '<circle cx="180" cy="24" r="15" ' + A + '/><text x="180" y="28" ' + C + '>+</text>' +
      '<circle cx="120" cy="66" r="15" ' + S + '/><text x="120" y="70" ' + C + '>*</text>' +
      '<circle cx="240" cy="66" r="15" ' + B + '/><text x="240" y="70" ' + C + '>4</text>' +
      '<circle cx="82" cy="112" r="15" ' + B + '/><text x="82" y="116" ' + C + '>2</text>' +
      '<circle cx="158" cy="112" r="15" ' + B + '/><text x="158" y="116" ' + C + '>3</text>'
    ),

    ds_q_tree_234: wrap(380, 124, "문제 트리: 루트 [4] · 왼쪽 4-노드 [1 | 2 | 3] · 오른쪽 2-노드 [8]",
      '<line x1="190" y1="42" x2="116" y2="70" ' + L + '/><line x1="190" y1="42" x2="280" y2="70" ' + L + '/>' +
      '<rect x="165" y="14" width="50" height="28" rx="6" ' + A + '/><text x="190" y="32" ' + C + '>4</text>' +
      '<rect x="56" y="70" width="120" height="28" rx="6" ' + S + '/><text x="116" y="88" ' + C + '>1 | 2 | 3</text>' +
      '<line x1="68" y1="98" x2="68" y2="112" ' + L + '/><line x1="100" y1="98" x2="100" y2="112" ' + L + '/>' +
      '<line x1="132" y1="98" x2="132" y2="112" ' + L + '/><line x1="164" y1="98" x2="164" y2="112" ' + L + '/>' +
      '<rect x="255" y="70" width="50" height="28" rx="6" ' + S + '/><text x="280" y="88" ' + C + '>8</text>' +
      '<line x1="268" y1="98" x2="268" y2="112" ' + L + '/><line x1="292" y1="98" x2="292" y2="112" ' + L + '/>'
    ),

    /* ==================== 컴퓨터구조 (CA) 문제 전용 1:1 도식 ==================== */
    ca_q_mux4_logic: wrap(410, 152, "문제 논리연산장치: 4×1 MUX (S1=하위비트, S0=상위비트)",
      '<text x="36" y="34" ' + C + '>Ai</text><text x="36" y="54" ' + C + '>Bi</text>' +
      '<rect x="86" y="20" width="68" height="24" rx="5" ' + B + '/><text x="120" y="36" ' + C + '>AND (A·B)</text>' +
      '<rect x="86" y="50" width="68" height="24" rx="5" ' + B + '/><text x="120" y="66" ' + C + '>OR (A+B)</text>' +
      '<rect x="86" y="80" width="68" height="24" rx="5" ' + B + '/><text x="120" y="96" ' + C + '>XOR (A⊕B)</text>' +
      '<rect x="86" y="110" width="68" height="24" rx="5" ' + B + '/><text x="120" y="126" ' + C + '>NOT (A\')</text>' +
      '<line x1="154" y1="32" x2="220" y2="42" ' + L + '/><line x1="154" y1="62" x2="220" y2="66" ' + L + '/>' +
      '<line x1="154" y1="92" x2="220" y2="90" ' + L + '/><line x1="154" y1="122" x2="220" y2="114" ' + L + '/>' +
      '<rect x="220" y="26" width="84" height="104" rx="8" ' + A + '/>' +
      '<text x="262" y="74" ' + C + '>4 × 1</text><text x="262" y="92" ' + C + '>MUX</text>' +
      '<text x="232" y="45" ' + M + '>0</text><text x="232" y="69" ' + M + '>1</text>' +
      '<text x="232" y="93" ' + M + '>2</text><text x="232" y="117" ' + M + '>3</text>' +
      '<line x1="250" y1="8" x2="250" y2="26" ' + LA + ' marker-end="url(#arrA)"/><text x="236" y="16" ' + C + '>S0</text>' +
      '<line x1="276" y1="8" x2="276" y2="26" ' + LA + ' marker-end="url(#arrA)"/><text x="292" y="16" ' + C + '>S1</text>' +
      '<line x1="304" y1="78" x2="366" y2="78" ' + LA + ' marker-end="url(#arrA)"/><text x="382" y="82" ' + C + '>Gi</text>'
    ),

    ca_q_ctrl_proc_io: wrap(420, 128, "문제 구성도: (가) ↔ (나) 상호작용 및 신호 (A), (B)",
      '<line x1="110" y1="12" x2="110" y2="34" ' + LA + ' marker-end="url(#arrA)"/><text x="110" y="10" ' + M + '>제어입력</text>' +
      '<line x1="310" y1="12" x2="310" y2="34" ' + LA + ' marker-end="url(#arrA)"/><text x="310" y="10" ' + M + '>데이터입력</text>' +
      '<rect x="60" y="36" width="100" height="52" rx="8" ' + A + '/><text x="110" y="66" ' + C + '>(가)</text>' +
      '<rect x="260" y="36" width="100" height="52" rx="8" ' + S + '/><text x="310" y="66" ' + C + '>(나)</text>' +
      '<line x1="160" y1="52" x2="256" y2="52" ' + LA + ' marker-end="url(#arrA)"/><text x="210" y="46" ' + C + '>(A)</text>' +
      '<line x1="260" y1="74" x2="164" y2="74" ' + L + ' marker-end="url(#arr)"/><text x="210" y="90" ' + C + '>(B)</text>' +
      '<line x1="110" y1="88" x2="110" y2="112" ' + L + ' marker-end="url(#arr)"/><text x="110" y="124" ' + M + '>제어출력</text>' +
      '<line x1="310" y1="88" x2="310" y2="112" ' + L + ' marker-end="url(#arr)"/><text x="310" y="124" ' + M + '>데이터출력</text>'
    ),

    ca_q_proc_block: wrap(430, 184, "문제 처리장치 블록도: ㉮(디코더), ㉯(상태레지스터), ㉰(ALU), ㉱(시프터)",
      '<rect x="64" y="10" width="136" height="30" rx="6" ' + S + '/><text x="132" y="29" ' + C + '>레지스터 세트</text>' +
      '<rect x="64" y="54" width="64" height="26" rx="6" ' + A + '/><text x="96" y="71" ' + C + '>㉮</text>' +
      '<text x="32" y="71" ' + C + '>D →</text><line x1="96" y1="54" x2="96" y2="42" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="210" y="54" width="66" height="26" rx="6" ' + B + '/><text x="243" y="71" ' + C + '>MUX B</text>' +
      '<rect x="292" y="54" width="66" height="26" rx="6" ' + B + '/><text x="325" y="71" ' + C + '>MUX A</text>' +
      '<text x="192" y="71" ' + C + '>B→</text><text x="382" y="71" ' + C + '>←A</text>' +
      '<text x="325" y="24" ' + M + '>입력 데이터</text><line x1="325" y1="28" x2="325" y2="52" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="64" y="96" width="64" height="26" rx="6" ' + A + '/><text x="96" y="113" ' + C + '>㉯</text><text x="32" y="113" ' + C + '>E ←</text>' +
      '<rect x="210" y="96" width="148" height="28" rx="6" ' + A + '/><text x="284" y="114" ' + C + '>㉰</text><text x="382" y="114" ' + C + '>←F</text>' +
      '<line x1="210" y1="110" x2="132" y2="110" ' + L + ' marker-end="url(#arr)"/>' +
      '<rect x="210" y="138" width="148" height="26" rx="6" ' + S + '/><text x="284" y="155" ' + C + '>㉱</text><text x="382" y="155" ' + C + '>←H</text>' +
      '<line x1="284" y1="124" x2="284" y2="136" ' + L + ' marker-end="url(#arr)"/>' +
      '<text x="284" y="178" ' + M + '>↓ 출력 데이터 (→ 레지스터 세트 귀환)</text>'
    ),

    ca_q_ctrl_word: wrap(430, 86, "문제 16비트 제어단어(Control Word) 필드 구성",
      '<text x="58" y="22" ' + M + '>1~3 (3b)</text><text x="130" y="22" ' + M + '>4~6 (3b)</text><text x="202" y="22" ' + M + '>7~9 (3b)</text>' +
      '<text x="286" y="22" ' + M + '>10~13 (4b)</text><text x="372" y="22" ' + M + '>14~16 (3b)</text>' +
      '<rect x="22" y="30" width="72" height="36" rx="5" ' + S + '/><text x="58" y="53" ' + C + '>A</text>' +
      '<rect x="94" y="30" width="72" height="36" rx="5" ' + S + '/><text x="130" y="53" ' + C + '>B</text>' +
      '<rect x="166" y="30" width="72" height="36" rx="5" ' + S + '/><text x="202" y="53" ' + C + '>D</text>' +
      '<rect x="238" y="30" width="96" height="36" rx="5" ' + A + '/><text x="286" y="53" ' + C + '>F</text>' +
      '<rect x="334" y="30" width="76" height="36" rx="5" ' + B + '/><text x="372" y="53" ' + C + '>H</text>'
    ),

    ca_q_micro_ctrl_64: wrap(440, 178, "문제 마이크로프로그램 제어기 (주소 6비트 · ROM 26비트 단어)",
      '<rect x="18" y="20" width="58" height="30" rx="6" ' + B + '/><text x="47" y="39" ' + C + '>MUX1</text><text x="47" y="64" ' + M + '>6비트</text>' +
      '<rect x="104" y="20" width="64" height="30" rx="6" ' + A + '/><text x="136" y="39" ' + C + '>㉮</text><text x="136" y="64" ' + M + '>증가/적재</text>' +
      '<line x1="76" y1="35" x2="100" y2="35" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="202" y="14" width="126" height="72" rx="8" ' + S + '/>' +
      '<text x="265" y="36" ' + C + '>제어기억장치 ROM</text><text x="265" y="56" ' + C + '>㉯ (? × ?)</text>' +
      '<text x="265" y="76" ' + M + '>1~16|17|18~20|21~26</text>' +
      '<line x1="168" y1="35" x2="198" y2="35" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="104" y="96" width="84" height="32" rx="6" ' + B + '/><text x="146" y="116" ' + C + '>MUX2 (3b)</text>' +
      '<text x="146" y="142" ' + M + '>0 1 C C\' Z Z\' S V</text>' +
      '<rect x="250" y="112" width="116" height="38" rx="8" ' + A + '/><text x="308" y="135" ' + C + '>㉰</text>' +
      '<text x="394" y="106" ' + M + '>㉱ (16비트)</text><text x="218" y="162" ' + M + '>㉲ (상태비트)</text>' +
      '<path d="M328 32 H390 V130 H370" stroke="var(--accent)" stroke-width="1.8" fill="none" marker-end="url(#arrA)"/>' +
      '<path d="M250 135 H188" stroke="var(--cs-blue)" stroke-width="1.6" fill="none" marker-end="url(#arr)"/>'
    ),

    ca_q_micro_ctrl_128: wrap(440, 178, "문제 마이크로프로그램 제어기 (주소 7비트 · ROM 27비트 단어)",
      '<rect x="18" y="20" width="58" height="30" rx="6" ' + B + '/><text x="47" y="39" ' + C + '>MUX1</text><text x="47" y="64" ' + M + '>7비트</text>' +
      '<rect x="104" y="20" width="64" height="30" rx="6" ' + A + '/><text x="136" y="39" ' + C + '>㉮</text><text x="136" y="64" ' + M + '>증가/적재</text>' +
      '<line x1="76" y1="35" x2="100" y2="35" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="202" y="14" width="126" height="72" rx="8" ' + S + '/>' +
      '<text x="265" y="36" ' + C + '>제어기억장치 ROM</text><text x="265" y="56" ' + C + '>㉯ (? × ?)</text>' +
      '<text x="265" y="76" ' + M + '>1~16|17|18~20|21~27</text>' +
      '<line x1="168" y1="35" x2="198" y2="35" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<rect x="104" y="96" width="84" height="32" rx="6" ' + B + '/><text x="146" y="116" ' + C + '>MUX2 (3b)</text>' +
      '<text x="146" y="142" ' + M + '>0 1 C C\' Z Z\' S V</text>' +
      '<rect x="250" y="112" width="116" height="38" rx="8" ' + A + '/><text x="308" y="135" ' + C + '>㉰</text>' +
      '<text x="394" y="106" ' + M + '>㉱ (16비트)</text><text x="218" y="162" ' + M + '>㉲ (상태비트)</text>' +
      '<path d="M328 32 H390 V130 H370" stroke="var(--accent)" stroke-width="1.8" fill="none" marker-end="url(#arrA)"/>' +
      '<path d="M250 135 H188" stroke="var(--cs-blue)" stroke-width="1.6" fill="none" marker-end="url(#arr)"/>'
    ),

    ca_q_addr_map_256: wrap(430, 198, "문제 메모리 맵: PC=256 · R1=400 · 연산코드: AC에 적재 · ADRS=500",
      '<rect x="14" y="24" width="112" height="28" rx="6" ' + A + '/><text x="70" y="42" ' + C + '>PC = 256</text>' +
      '<rect x="14" y="62" width="112" height="28" rx="6" ' + S + '/><text x="70" y="80" ' + C + '>R1 = 400</text>' +
      '<rect x="14" y="100" width="112" height="44" rx="6" ' + B + '/><text x="70" y="118" ' + C + '>AC</text><text x="70" y="134" ' + M + '>피연산자 적재</text>' +
      '<text x="280" y="16" ' + C + '>기억장치 (주소 → 내용)</text>' +
      '<rect x="150" y="22" width="264" height="20" ' + A + '/><text x="282" y="36" ' + C + '>256 : 연산코드 | 주소방식</text>' +
      '<rect x="150" y="42" width="264" height="20" ' + A + '/><text x="282" y="56" ' + C + '>257 : ADRS, NBR = 500</text>' +
      '<rect x="150" y="62" width="264" height="20" ' + S + '/><text x="282" y="76" ' + C + '>258 : 다음 명령어</text>' +
      '<rect x="150" y="84" width="132" height="20" ' + B + '/><text x="216" y="98" ' + C + '>400 : 800</text>' +
      '<rect x="282" y="84" width="132" height="20" ' + B + '/><text x="348" y="98" ' + C + '>500 : 818</text>' +
      '<rect x="150" y="104" width="132" height="20" ' + B + '/><text x="216" y="118" ' + C + '>756 : 502</text>' +
      '<rect x="282" y="104" width="132" height="20" ' + B + '/><text x="348" y="118" ' + C + '>758 : 700</text>' +
      '<rect x="150" y="124" width="132" height="20" ' + B + '/><text x="216" y="138" ' + C + '>800 : 300</text>' +
      '<rect x="282" y="124" width="132" height="20" ' + B + '/><text x="348" y="138" ' + C + '>818 : 456</text>' +
      '<rect x="150" y="144" width="264" height="20" ' + B + '/><text x="282" y="158" ' + C + '>900 : 458</text>'
    ),

    ca_q_addr_map_200: wrap(430, 198, "문제 메모리 맵: PC=200 · R1=500 · 연산코드: AC에 적재 · ADRS=400",
      '<rect x="14" y="24" width="112" height="28" rx="6" ' + A + '/><text x="70" y="42" ' + C + '>PC = 200</text>' +
      '<rect x="14" y="62" width="112" height="28" rx="6" ' + S + '/><text x="70" y="80" ' + C + '>R1 = 500</text>' +
      '<rect x="14" y="100" width="112" height="44" rx="6" ' + B + '/><text x="70" y="118" ' + C + '>AC</text><text x="70" y="134" ' + M + '>피연산자 적재</text>' +
      '<text x="280" y="16" ' + C + '>기억장치 (주소 → 내용)</text>' +
      '<rect x="150" y="22" width="264" height="20" ' + A + '/><text x="282" y="36" ' + C + '>200 : 연산코드 | 주소방식</text>' +
      '<rect x="150" y="42" width="264" height="20" ' + A + '/><text x="282" y="56" ' + C + '>201 : ADRS, NBR = 400</text>' +
      '<rect x="150" y="62" width="264" height="20" ' + S + '/><text x="282" y="76" ' + C + '>202 : 다음 명령어</text>' +
      '<rect x="150" y="84" width="132" height="20" ' + B + '/><text x="216" y="98" ' + C + '>400 : 742</text>' +
      '<rect x="282" y="84" width="132" height="20" ' + B + '/><text x="348" y="98" ' + C + '>500 : 692</text>' +
      '<rect x="150" y="104" width="132" height="20" ' + B + '/><text x="216" y="118" ' + C + '>600 : 452</text>' +
      '<rect x="282" y="104" width="132" height="20" ' + B + '/><text x="348" y="118" ' + C + '>602 : 960</text>' +
      '<rect x="150" y="124" width="132" height="20" ' + B + '/><text x="216" y="138" ' + C + '>742 : 616</text>' +
      '<rect x="282" y="124" width="132" height="20" ' + B + '/><text x="348" y="138" ' + C + '>900 : 748</text>'
    ),

    ca_q_addr_map_100: wrap(430, 198, "문제 메모리 맵: PC=100 · R1=300 · 연산코드: AC에 적재 · ADRS=200",
      '<rect x="14" y="24" width="112" height="28" rx="6" ' + A + '/><text x="70" y="42" ' + C + '>PC = 100</text>' +
      '<rect x="14" y="62" width="112" height="28" rx="6" ' + S + '/><text x="70" y="80" ' + C + '>R1 = 300</text>' +
      '<rect x="14" y="100" width="112" height="44" rx="6" ' + B + '/><text x="70" y="118" ' + C + '>AC</text><text x="70" y="134" ' + M + '>피연산자 적재</text>' +
      '<text x="280" y="16" ' + C + '>기억장치 (주소 → 내용)</text>' +
      '<rect x="150" y="22" width="264" height="20" ' + A + '/><text x="282" y="36" ' + C + '>100 : 연산코드 | 주소방식</text>' +
      '<rect x="150" y="42" width="264" height="20" ' + A + '/><text x="282" y="56" ' + C + '>101 : ADRS, NBR = 200</text>' +
      '<rect x="150" y="62" width="264" height="20" ' + S + '/><text x="282" y="76" ' + C + '>102 : 다음 명령어</text>' +
      '<rect x="150" y="84" width="132" height="20" ' + B + '/><text x="216" y="98" ' + C + '>200 : 500</text>' +
      '<rect x="282" y="84" width="132" height="20" ' + B + '/><text x="348" y="98" ' + C + '>300 : 618</text>' +
      '<rect x="150" y="104" width="132" height="20" ' + B + '/><text x="216" y="118" ' + C + '>302 : 502</text>' +
      '<rect x="282" y="104" width="132" height="20" ' + B + '/><text x="348" y="118" ' + C + '>500 : 300</text>' +
      '<rect x="150" y="124" width="132" height="20" ' + B + '/><text x="216" y="138" ' + C + '>618 : 456</text>' +
      '<rect x="282" y="124" width="132" height="20" ' + B + '/><text x="348" y="138" ' + C + '>700 : 458</text>'
    ),

    /* ==================== 컴퓨터구조 (CA) 해설용 개념 도식 ==================== */
    ca_inst_cycle: wrap(430, 106, "명령어 사이클 4단계: 인출 → 간접 → 실행 → 인터럽트",
      '<rect x="12" y="24" width="90" height="52" rx="8" ' + A + '/><text x="57" y="46" ' + C + '>1. 인출</text><text x="57" y="64" ' + M + '>MAR←PC</text>' +
      '<rect x="118" y="24" width="90" height="52" rx="8" ' + B + '/><text x="163" y="46" ' + C + '>2. 간접</text><text x="163" y="64" ' + M + '>EA 계산</text>' +
      '<rect x="224" y="24" width="90" height="52" rx="8" ' + S + '/><text x="269" y="46" ' + C + '>3. 실행</text><text x="269" y="64" ' + M + '>ALU 연산</text>' +
      '<rect x="330" y="24" width="90" height="52" rx="8" ' + B + '/><text x="375" y="46" ' + C + '>4. 인터럽트</text><text x="375" y="64" ' + M + '>PC 저장</text>' +
      '<line x1="102" y1="50" x2="115" y2="50" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<line x1="208" y1="50" x2="221" y2="50" ' + LA + ' marker-end="url(#arrA)"/>' +
      '<line x1="314" y1="50" x2="327" y2="50" ' + LA + ' marker-end="url(#arrA)"/>'
    ),

    ca_pipeline_4: wrap(430, 118, "4단계 명령어 파이프라인: IF · ID · OF · EX 중첩 실행",
      '<text x="30" y="34" ' + C + '>I1</text><rect x="52" y="18" width="60" height="22" rx="4" ' + A + '/><text x="82" y="33" ' + C + '>IF</text>' +
      '<rect x="116" y="18" width="60" height="22" rx="4" ' + S + '/><text x="146" y="33" ' + C + '>ID</text>' +
      '<rect x="180" y="18" width="60" height="22" rx="4" ' + B + '/><text x="210" y="33" ' + C + '>OF</text>' +
      '<rect x="244" y="18" width="60" height="22" rx="4" ' + S + '/><text x="274" y="33" ' + C + '>EX</text>' +
      '<text x="30" y="64" ' + C + '>I2</text><rect x="116" y="48" width="60" height="22" rx="4" ' + A + '/><text x="146" y="63" ' + C + '>IF</text>' +
      '<rect x="180" y="48" width="60" height="22" rx="4" ' + S + '/><text x="210" y="63" ' + C + '>ID</text>' +
      '<rect x="244" y="48" width="60" height="22" rx="4" ' + B + '/><text x="274" y="63" ' + C + '>OF</text>' +
      '<rect x="308" y="48" width="60" height="22" rx="4" ' + S + '/><text x="338" y="63" ' + C + '>EX</text>' +
      '<text x="30" y="94" ' + C + '>I3</text><rect x="180" y="78" width="60" height="22" rx="4" ' + A + '/><text x="210" y="93" ' + C + '>IF</text>' +
      '<rect x="244" y="78" width="60" height="22" rx="4" ' + S + '/><text x="274" y="93" ' + C + '>ID</text>' +
      '<rect x="308" y="78" width="60" height="22" rx="4" ' + B + '/><text x="338" y="93" ' + C + '>OF</text>' +
      '<rect x="372" y="78" width="52" height="22" rx="4" ' + S + '/><text x="398" y="93" ' + C + '>EX</text>'
    ),

    ca_mem_hierarchy: wrap(430, 134, "기억장치 계층구조: 위로 갈수록 속도↑·비용↑ / 아래로 갈수록 용량↑",
      '<rect x="145" y="10" width="140" height="24" rx="5" ' + A + '/><text x="215" y="26" ' + C + '>레지스터 (최고속)</text>' +
      '<rect x="115" y="38" width="200" height="24" rx="5" ' + S + '/><text x="215" y="54" ' + C + '>캐시 기억장치 (SRAM · 지역성)</text>' +
      '<rect x="80" y="66" width="270" height="24" rx="5" ' + B + '/><text x="215" y="82" ' + C + '>주기억장치 (DRAM · 워드 단위)</text>' +
      '<rect x="40" y="94" width="350" height="26" rx="5" ' + B + '/><text x="215" y="111" ' + C + '>보조기억장치 (SSD/HDD · 대용량 · 가상메모리)</text>'
    ),

    ca_cache_map: wrap(430, 108, "캐시 사상(Mapping): 직접 vs 완전연관 vs 집합연관",
      '<rect x="14" y="16" width="124" height="76" rx="8" ' + S + '/><text x="76" y="38" ' + C + '>직접 사상</text><text x="76" y="58" ' + M + '>Tag | Line | Word</text><text x="76" y="76" ' + M + '>간단·충돌↑</text>' +
      '<rect x="152" y="16" width="126" height="76" rx="8" ' + A + '/><text x="215" y="38" ' + C + '>연관 사상</text><text x="215" y="58" ' + M + '>Tag | Word</text><text x="215" y="76" ' + M + '>유연·비교기 비용↑</text>' +
      '<rect x="292" y="16" width="124" height="76" rx="8" ' + S + '/><text x="354" y="38" ' + C + '>집합연관 (k-way)</text><text x="354" y="58" ' + M + '>Tag | Set | Word</text><text x="354" y="76" ' + M + '>절충형 (실무 표준)</text>'
    ),

    ca_io_dma: wrap(430, 108, "입출력 제어: DMA는 CPU 개입 없이 사이클 요청으로 직접 전송",
      '<rect x="16" y="20" width="96" height="58" rx="8" ' + S + '/><text x="64" y="45" ' + C + '>CPU</text><text x="64" y="63" ' + M + '>초기 설정만</text>' +
      '<rect x="156" y="20" width="118" height="58" rx="8" ' + A + '/><text x="215" y="43" ' + C + '>DMA 제어기</text><text x="215" y="63" ' + M + '>주소·단어계수·제어</text>' +
      '<rect x="318" y="20" width="96" height="58" rx="8" ' + B + '/><text x="366" y="45" ' + C + '>주기억장치</text><text x="366" y="63" ' + M + '>직접 전송</text>' +
      '<line x1="112" y1="49" x2="152" y2="49" ' + L + ' marker-end="url(#arr)"/>' +
      '<line x1="274" y1="49" x2="314" y2="49" ' + LA + ' marker-end="url(#arrA)"/>'
    ),

    ca_flynn_feng: wrap(430, 108, "병렬처리 분류: 플린(명령어·데이터 스트림) vs 펭(단어·비트 병렬성)",
      '<rect x="14" y="16" width="194" height="76" rx="8" ' + A + '/><text x="111" y="36" ' + C + '>플린(Flynn) 분류</text>' +
      '<text x="111" y="56" ' + M + '>SISD · SIMD(배열)</text><text x="111" y="74" ' + M + '>MISD · MIMD(다중처리기)</text>' +
      '<rect x="222" y="16" width="194" height="76" rx="8" ' + S + '/><text x="319" y="36" ' + C + '>펭(Feng) 분류</text>' +
      '<text x="319" y="56" ' + M + '>WSBS · WPBS</text><text x="319" y="74" ' + M + '>WSBP · WPBP</text>'
    )
  };
})();
