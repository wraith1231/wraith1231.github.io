window.QUIZ_POOL = [
  {
    "id": "CP-001",
    "topic": "1. C기초·자료형·입출력",
    "source": "2010-1 기말 #36 · 2013-1 기말 #36 · 2011 동계 계절 #6 외 1회",
    "stemHtml": "다음 중 상수에 대한 설명으로 올바르지 않는 것은? (3점)",
    "choices": [
      "8진 상수를 표현할 때는 숫자 앞에 0(영)을 붙인다.",
      "16진 상수를 표현할 때는 숫자 앞에 0x를 붙인다.",
      "실수형 상수는 지수형식으로 표시할 수 없다.",
      "문자형 상수는 내부적으로 정수 값이 사용된다."
    ],
    "answer": 2,
    "explanationHtml": "C 언어에서 실수형 상수는 소수점 형식뿐만 아니라 e 또는 E를 사용한 지수 형식(예: 1.5e3)으로도 표시할 수 있습니다."
  },
  {
    "id": "CP-003",
    "topic": "1. C기초·자료형·입출력",
    "source": "2012-1 기말 #37 · 2018-1 기말 #2 · 2017-동계 계절 #6",
    "stemHtml": "다음 중 출력양식 변환기호의 설명으로 잘못된 것은? (2점)",
    "choices": [
      "%d는 출력 값을 지수형식으로 나타낸다.",
      "%f는 출력 값을 부동 소수점 형식으로 나타낸다.",
      "%o는 출력 값을 8진수로 나타낸다.",
      "%x는 출력 값을 16진수로 나타낸다."
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2012-1 기말 #37)"
  },
  {
    "id": "CP-004",
    "topic": "1. C기초·자료형·입출력",
    "source": "2011 동계 계절 #2 · 2011-1 기말 #37 · 2017-1 기말 #1",
    "stemHtml": "다음 중 사용자 정의 명칭으로 올바른 것은? (2점)",
    "choices": [
      "For",
      "2knou",
      "int",
      "OUN TV"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2011 동계 계절 #2)"
  },
  {
    "id": "CP-007",
    "topic": "1. C기초·자료형·입출력",
    "source": "2013-1 기말 #41 · 2017-1 기말 #4",
    "stemHtml": "다음 프로그램의 결과로 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>main()<br>{<br>    char var='A';<br>    putchar(var+2);<br>    putchar('K'+1);<br>}",
    "choices": [
      "A+2  K+2",
      "B  L",
      "A+2  K",
      "C  L"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2013-1 기말 #41)"
  },
  {
    "id": "CP-008",
    "topic": "1. C기초·자료형·입출력",
    "source": "2014-1 기말 #10 · 2017-1 기말 #6",
    "stemHtml": "다음 프로그램의 출력결과로 올바른 것은? (3점)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int a=10, b;<br>    b=(a&gt;15)? (a+1): (a-1);<br>    printf(\"b=%d\", b);<br>}",
    "choices": [
      "b=9",
      "b=10",
      "b=14",
      "b=15"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #10)"
  },
  {
    "id": "CP-009",
    "topic": "1. C기초·자료형·입출력",
    "source": "2014-1 기말 #4 · 2018-1 기말 #5",
    "stemHtml": "다음 프로그램의 실행결과로 올바른 것은? (3점)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int a=4, b, c;<br>    b=a&gt;2;<br>    printf(\"b=%d\", b);<br>    c=a&lt;2;<br>    printf(\"c=%d\", c);<br>}",
    "choices": [
      "b=1  c=0",
      "b=4  c=1",
      "b=0  c=1",
      "b=1  c=4"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #4)"
  },
  {
    "id": "CP-010",
    "topic": "1. C기초·자료형·입출력",
    "source": "2015-1 기말 #2 · 2017-동계 계절 #3",
    "stemHtml": "다음 중 변수선언 형식으로 올바른 것은? (여기서 a는 변수명) (2점)",
    "choices": [
      "a int;",
      "short a int;",
      "double a;",
      "int char a;"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #2)"
  },
  {
    "id": "CP-011",
    "topic": "1. C기초·자료형·입출력",
    "source": "2016-1 기말 #5 · 2019-1 기말 #5",
    "stemHtml": "다음 프로그램의 ㉠, ㉡, ㉢에서 각각 10진수, 8진수, 16진수를 출력하려고 한다. 출력양식변환기호가 순서대로 올바르게 나열된 것은? (3점)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int a = 8086<br>    print(\" ㉠ \\n\", a);<br>    print(\" ㉡ \\n\", a);<br>    print(\" ㉢ \\n\", a);<br>}",
    "choices": [
      "%d, %f, %e",
      "%d, %o, %x",
      "%c, %e, %d",
      "%e, %f, %g"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #5)"
  },
  {
    "id": "CP-012",
    "topic": "1. C기초·자료형·입출력",
    "source": "2016-1 기말 #8 · 2019-1 기말 #7",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (2점)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int a=10, b=3 ;<br>    a*=(b-1);<br>    b=(a&gt;15)? (a+1):(a-1);<br>    printf(\"a=%d b=%d\", a, b);<br>}",
    "choices": [
      "a=20 b=21",
      "a=2 b=9",
      "a=20 b=9",
      "a=29 b=11"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #8)"
  },
  {
    "id": "CP-013",
    "topic": "1. C기초·자료형·입출력",
    "source": "2010-1 기말 #42",
    "stemHtml": "다음 프로그램의 결과로 올바른 것은? (3점)<br>#include&lt;stdio.h&gt;<br>main()<br>{<br>char var='A';<br>putchar(var+1);<br>putchar('K'+2);<br>}",
    "choices": [
      "A+1  K+2",
      "B  M",
      "A+1  K",
      "B  K"
    ],
    "answer": 1,
    "explanationHtml": "var에 'A'가 저장되어 있으므로 putchar(var+1)은 'B'를, putchar('K'+2)는 'K'보다 아스키 코드가 2 큰 'M'을 출력합니다."
  },
  {
    "id": "CP-015",
    "topic": "1. C기초·자료형·입출력",
    "source": "2010-1 기말 #40",
    "stemHtml": "문자형(character type) 상수에 대한 설명으로 올바르지 않은  것은? (2점)",
    "choices": [
      "char형은 한 문자를 기억한다.",
      "문자는 내부적으로 ASCII 코드 값으로 처리한다.",
      "문자의 치환시 단일 인용 부호(‘ ’)로 묶는다.",
      "문자의 입력시 문자의 끝에 Null 문자(‘\\0’)가 붙는다."
    ],
    "answer": 3,
    "explanationHtml": "끝에 Null 문자('\\0')가 자동으로 붙는 것은 단일 문자형 상수가 아니라 문자열 상수의 특징입니다.", "explainDiagram": "c_char_overflow"
      },
  {
    "id": "CP-023",
    "topic": "1. C기초·자료형·입출력",
    "source": "2012-1 기말 #40",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br>#include&lt;stdio.h&gt;<br>void main() {<br>int a, b, c, result;<br>a=10; b=20; c=30;<br>result=-a*b/5+c%7;<br>printf(\"result= %d\", result);<br>}",
    "choices": [
      "result= -36",
      "result= -38",
      "result= -10",
      "result= 0"
    ],
    "answer": 1,
    "explanationHtml": "연산자 우선순위에 따라 (-a * b) / 5 + (c % 7)로 계산되므로 (-10 * 20) / 5 + (30 % 7) = -40 + 2 = -38이 출력됩니다."
  },
  {
    "id": "CP-024",
    "topic": "1. C기초·자료형·입출력",
    "source": "2012-1 기말 #41",
    "stemHtml": "다음 프로그램의 결과로 올바른 것은? (3점)<br>#include&lt;stdio.h&gt;<br>main(){<br>char var='A';<br>putchar(var+3);<br>putchar('K'+2);<br>}",
    "choices": [
      "A+3  K+2",
      "B  M",
      "A  K",
      "D  M"
    ],
    "answer": 3,
    "explanationHtml": "'A'+3은 아스키 코드상 3번째 뒤의 문자인 'D'이고 'K'+2는 'M'이므로 putchar 함수로 'D'와 'M'이 차례로 출력됩니다."
  },
  {
    "id": "CP-029",
    "topic": "1. C기초·자료형·입출력",
    "source": "2014-1 기말 #8",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br>#include&lt;stdio.h&gt;<br>void main(){<br>int i=1, j=2;<br>{<br>int i=3;<br>{<br>int i=4;<br>}<br>printf(\"i=%d\", i);<br>}<br>printf(\"i=%d\", i);<br>}",
    "choices": [
      "i=4   i=3",
      "i=4   i=1",
      "i=3   i=1",
      "i=4   i=4"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #8)"
  },
  {
    "id": "CP-030",
    "topic": "1. C기초·자료형·입출력",
    "source": "2014-1 기말 #11",
    "stemHtml": "위에서 설명문은 어느 부분인가? (2점)",
    "choices": [
      "㉡",
      "㉢",
      "㉣",
      "㉤\n출제범위：교재전체(해당 멀티미디어강의 포함)"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #11)"
  },
  {
    "id": "CP-031",
    "topic": "1. C기초·자료형·입출력",
    "source": "2014-1 기말 #3",
    "stemHtml": "다음 설명 중 잘못된 것은? (2점)",
    "choices": [
      "%d는 출력 값을 10진수로 나타낸다.",
      "%x는 출력 값을 16진수로 나타낸다.",
      "%e는 부동소수점 수를 지수형으로 나타낸다.",
      "%c는 출력 값을 부동소수점 형식으로 나타낸다."
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #3)"
  },
  {
    "id": "CP-032",
    "topic": "1. C기초·자료형·입출력",
    "source": "2014-1 기말 #21",
    "stemHtml": "위에서 ㉠의 결과로 올바른 것은? (3점)",
    "choices": [
      "AAA",
      "BBB",
      "CCC",
      "DDD"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #21)"
  },
  {
    "id": "CP-033",
    "topic": "1. C기초·자료형·입출력",
    "source": "2014-1 기말 #22",
    "stemHtml": "위에서 ㉡의 결과로 올바른 것은? (3점)",
    "choices": [
      "AAA",
      "DDD",
      "EEE",
      "FFF"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #22)"
  },
  {
    "id": "CP-034",
    "topic": "1. C기초·자료형·입출력",
    "source": "2011 동계 계절 #3",
    "stemHtml": "다음의 자료형에서 크기가 가장 큰 자료형은? (2점)",
    "choices": [
      "int",
      "char",
      "double",
      "unsigned long int"
    ],
    "answer": 2,
    "explanationHtml": "32비트 환경 기준 char는 1바이트, int와 unsigned long int는 4바이트인 반면 double은 8바이트로 크기가 가장 큽니다."
  },
  {
    "id": "CP-035",
    "topic": "1. C기초·자료형·입출력",
    "source": "2011 동계 계절 #5",
    "stemHtml": "문자형(character type) 상수에 대한 설명으로 올바르지 않은 것은? (2점)",
    "choices": [
      "char형은 한 문자를 기억한다.",
      "문자는 내부적으로 ASCII 코드 값으로 처리한다.",
      "문자의 치환시 단일 인용 부호(' ')로 묶는다.",
      "문자의 치환시 이중 인용 부호(\" \")로 묶는다."
    ],
    "answer": 3,
    "explanationHtml": "문자형 상수는 단일 인용 부호(' ')로 묶어 표현하며, 이중 인용 부호(\" \")는 문자열 상수를 표현할 때 사용합니다.", "explainDiagram": "c_char_overflow"
      },
  {
    "id": "CP-036",
    "topic": "1. C기초·자료형·입출력",
    "source": "2011 동계 계절 #7",
    "stemHtml": "다음 중 변수에 대한 설명으로 올바르지 않은 것은? (2점)",
    "choices": [
      "모든 변수는 이름이 있다.",
      "모든 변수는 정해진 자료형이 있다.",
      "모든 변수는 할당된 값을 갖는다.",
      "모든 변수는 항상 같은 값을 갖는다."
    ],
    "answer": 3,
    "explanationHtml": "변수는 프로그램 실행 중에 저장된 값이 변할 수 있는 기억공간이며, 항상 같은 값을 갖는 것은 상수입니다."
  },
  {
    "id": "CP-037",
    "topic": "1. C기초·자료형·입출력",
    "source": "2011 동계 계절 #8",
    "stemHtml": "다음 프로그램 중 잘못된 문장은? (3점)<br><br>#include&lt;stdio.h&gt; ……………………… ㉠<br>void main(); …………………………… ㉡<br>{<br>    printf(\"keep looking!\"); ……………… ㉢<br>    printf(\"You\\'ll find it! \\n\"); ………… ㉣<br>}",
    "choices": [
      "㉠",
      "㉡",
      "㉢",
      "㉣"
    ],
    "answer": 1,
    "explanationHtml": "㉡의 함수 정의 헤더 void main(); 뒤에 세미콜론(;)을 붙이면 함수 본체와 분리되어 문법 오류가 발생합니다."
  },
  {
    "id": "CP-038",
    "topic": "1. C기초·자료형·입출력",
    "source": "2011 동계 계절 #10",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (10～11) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br>(여기서 'A'의 ASCII값은 65이다.)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    char var='B';<br>    printf(\"var1=%d var2=%c\", var, var); ………… ㉠<br>    putchar(var+2) ; ………………………………… ㉡<br>}</div>위에서 ㉠의 결과로 올바른 것은? (3점)",
    "choices": [
      "var1=A var2=65",
      "var1=66 var2=B",
      "var1=b var2=B",
      "var1=65 var2=66"
    ],
    "answer": 1,
    "explanationHtml": "'A'의 아스키 코드가 65이므로 'B'는 66이며, %d는 정수 66을, %c는 문자 'B'를 출력합니다."
  },
  {
    "id": "CP-039",
    "topic": "1. C기초·자료형·입출력",
    "source": "2011 동계 계절 #11",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (10～11) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br>(여기서 'A'의 ASCII값은 65이다.)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    char var='B';<br>    printf(\"var1=%d var2=%c\", var, var); ………… ㉠<br>    putchar(var+2) ; ………………………………… ㉡<br>}</div>위에서 ㉡의 결과로 올바른 것은? (3점)",
    "choices": [
      "67",
      "68",
      "C",
      "D"
    ],
    "answer": 3,
    "explanationHtml": "putchar(var+2)는 'B'(66)에 2를 더한 아스키 코드 68에 해당하는 문자 'D'를 출력합니다."
  },
  {
    "id": "CP-040",
    "topic": "1. C기초·자료형·입출력",
    "source": "2011 동계 계절 #19",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int a=3, b=10 ;<br>    a*=(b-1);<br>    b=(a&gt;10)? (a+1):(a-1);<br>    printf(\"a=%d b=%d\", a, b);<br>}",
    "choices": [
      "a=27 b=28",
      "a=27 b=26",
      "a=9 b=11",
      "a=9 b=10"
    ],
    "answer": 0,
    "explanationHtml": "a *= (b-1)로 a는 3 * 9 = 27이 되고, 조건 a > 10이 참이므로 b는 a + 1 = 28이 되어 a=27 b=28이 출력됩니다."
  },
  {
    "id": "CP-041",
    "topic": "1. C기초·자료형·입출력",
    "source": "2015-1 기말 #5",
    "stemHtml": "다음 프로그램의 실행결과로 올바른 것은? (3점)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int a=10, b;<br>    b=(a&gt;15)? (a+10) : (a-10);<br>    printf(\"b=%d\", b);<br>}",
    "choices": [
      "b=0",
      "b=9",
      "b=15",
      "b=20"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #5)"
  },
  {
    "id": "CP-042",
    "topic": "1. C기초·자료형·입출력",
    "source": "2017-1 기말 #2",
    "stemHtml": "다음 중 변수선언 형식으로 올바른 것은? (2점)<br>(여기서 a는 변수명이다)",
    "choices": [
      "a int;",
      "double a;",
      "short a int;",
      "int char a;"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #2)"
  },
  {
    "id": "CP-043",
    "topic": "1. C기초·자료형·입출력",
    "source": "2017-1 기말 #3",
    "stemHtml": "다음과 같은 프로그램의 실행결과로 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int a, b, c, result;<br>    a=10, b=20, c=30;<br>    result=-a*b/5+c%7;<br>    printf(\"result=%d\\n\", result);<br>}",
    "choices": [
      "result=-36",
      "result=-37",
      "result=-38",
      "result=-39"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #3)"
  },
  {
    "id": "CP-044",
    "topic": "1. C기초·자료형·입출력",
    "source": "2017-1 기말 #12",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int i=1, j=2;<br>    {<br>        int i=3;<br>        {<br>            int i=4;<br>        }<br>        printf(\"i=%d\", i);<br>    }<br>    printf(\"i=%d\", i);<br>}",
    "choices": [
      "i=4  i=3",
      "i=3  i=1",
      "i=4  i=1",
      "i=4  i=4"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #12)"
  },
  {
    "id": "CP-045",
    "topic": "1. C기초·자료형·입출력",
    "source": "2019-1 기말 #2",
    "stemHtml": "다음 중 상수에 대한 설명으로 올바르지 않는 것은? (2점)",
    "choices": [
      "8진 상수를 표현할 때는 숫자 앞에 0(영)을 붙인다.",
      "16진 상수를 표현할 때는 숫자 앞에 0x를 붙인다.",
      "문자형 상수는 내부적으로 정수 값이 사용된다.",
      "실수형 상수는 지수형식으로 표시할 수 없다."
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #2)"
  },
  {
    "id": "CP-046",
    "topic": "1. C기초·자료형·입출력",
    "source": "2019-1 기말 #9",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int i=1, j=2;<br>    {<br>        int i=3;<br>        {<br>            int i=4;<br>        }<br>        printf(\"i=%d\", i);<br>    }<br>    printf(\"i=%d\", i);<br>}",
    "choices": [
      "i = 3   i = 1",
      "i = 4   i = 1",
      "i = 4   i = 3",
      "i = 4   i = 4"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #9)"
  },
  {
    "id": "CP-047",
    "topic": "1. C기초·자료형·입출력",
    "source": "2017-동계 계절 #2",
    "stemHtml": "다음 중 사용자 정의 명칭으로 올바른 것은? (2점)",
    "choices": [
      "_user",
      "user@1",
      "3user",
      "user 100"
    ],
    "answer": 0,
    "explanationHtml": "C 언어 식별자는 영문자 또는 밑줄(_)로 시작해야 하며 특수문자(@)나 공백을 포함할 수 없으므로 _user만 올바릅니다."
  },
  {
    "id": "CP-048",
    "topic": "1. C기초·자료형·입출력",
    "source": "2017-동계 계절 #12",
    "stemHtml": "다음 중 특정 동작을 반복하기 위해 사용되는 명령어로서 적절하지 않은 것은? (2점)",
    "choices": [
      "goto",
      "do~while",
      "while",
      "for"
    ],
    "answer": 0,
    "explanationHtml": "for, while, do~while은 반복문이지만 goto는 지정된 레이블로 무조건 제어를 이동하는 분기문입니다."
  },
  {
    "id": "CP-049",
    "topic": "2. 연산자·수식",
    "source": "2010-1 기말 #38 · 2013-1 기말 #39 · 2017-동계 계절 #15",
    "stemHtml": "다음 프로그램이 실행된 후 출력되는 값으로 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>main()<br>{<br>    int a=4, b=7, c, d;<br>    c=a&lt;2&amp;&amp;b&gt;8;<br>    d=a&lt;5||b&lt;=7;<br>    printf(\"c=%d d=%d\", c, d);<br>}",
    "choices": [
      "c=0  d=0",
      "c=0  d=1",
      "c=1  d=0",
      "c=1  d=1"
    ],
    "answer": 1,
    "explanationHtml": "a<2 && b>8은 거짓(0)이고 a<5 || b<=7은 참(1)이므로 c=0 d=1이 출력됩니다."
  },
  {
    "id": "CP-050",
    "topic": "2. 연산자·수식",
    "source": "2013-1 기말 #38 · 2012-1 기말 #38 · 2017-동계 계절 #7",
    "stemHtml": "다음 프로그램 중 잘못된 문장은? (2점)<br><br>#include&lt;stdio.h&gt;;             -------- ㉠<br>void main()                     -------- ㉡<br>{<br>    printf(\"keep looking!\");    -------- ㉢<br>    printf(\"You\\'ll find it! \\n\"); ----- ㉣<br>}",
    "choices": [
      "㉠",
      "㉡",
      "㉢",
      "㉣"
    ],
    "answer": 0,
    "explanationHtml": "㉠의 #include<stdio.h>;와 같은 전처리기 지시문 끝에는 세미콜론(;)을 붙여서는 안 됩니다."
  },
  {
    "id": "CP-051",
    "topic": "2. 연산자·수식",
    "source": "2015-1 기말 #9 · 2018-1 기말 #13",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (9～10) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void fcn1();<br>int x;<br>void main() {<br>    printf(\"x= %d\\n \", x);-------------- ㉠<br>    fcn1();<br>    printf(\"x= %d\\n \", x);-------------- ㉡<br>}<br>void fcn1() {<br>    x++;<br>}</div>위에서 ㉠에 대한 결과로서 올바른 것은? (2점)",
    "choices": [
      "x=0",
      "x=1",
      "알 수 없다",
      "에러발생"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #9)"
  },
  {
    "id": "CP-052",
    "topic": "2. 연산자·수식",
    "source": "2015-1 기말 #10 · 2018-1 기말 #14",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (9～10) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void fcn1();<br>int x;<br>void main() {<br>    printf(\"x= %d\\n \", x);-------------- ㉠<br>    fcn1();<br>    printf(\"x= %d\\n \", x);-------------- ㉡<br>}<br>void fcn1() {<br>    x++;<br>}</div>위에서 ㉡에 대한 결과로서 올바른 것은? (2점)",
    "choices": [
      "x=0",
      "x=1",
      "x=2",
      "에러발생"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #10)"
  },
  {
    "id": "CP-053",
    "topic": "2. 연산자·수식",
    "source": "2016-1 기말 #3 · 2019-1 기말 #3",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (3∼4) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br>(여기서 'A'의 ASCII값은 65이다.)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    char var='A';<br>    printf(\"var1=%d var2=%c\", var, var); ------ ㉠<br>    putchar(var+2) ; ---------------------- ㉡<br>}</div>위에서 ㉠의 결과로 올바른 것은? (3점)",
    "choices": [
      "var1=65 var2=A",
      "var1=a var2=65",
      "var1=a var2=A",
      "var1=65 var2=65"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #3)"
  },
  {
    "id": "CP-054",
    "topic": "2. 연산자·수식",
    "source": "2016-1 기말 #4 · 2019-1 기말 #4",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (3∼4) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br>(여기서 'A'의 ASCII값은 65이다.)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    char var='A';<br>    printf(\"var1=%d var2=%c\", var, var); ------ ㉠<br>    putchar(var+2) ; ---------------------- ㉡<br>}</div>위에서 ㉡의 결과로 올바른 것은? (3점)",
    "choices": [
      "65",
      "67",
      "A",
      "C"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #4)"
  },
  {
    "id": "CP-055",
    "topic": "2. 연산자·수식",
    "source": "2011 동계 계절 #18",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int a, b, c, result;<br>    a=10; b=20; c=30;<br>    result=0;<br>    result-=--a+b++;<br>    printf(\"result=%d\\n\",result);<br>}",
    "choices": [
      "result=-29",
      "result=-30",
      "result=29",
      "result=31"
    ],
    "answer": 0,
    "explanationHtml": "--a는 먼저 감소되어 9, b++는 연산 후 증가하므로 20이 되어 result = 0 - (9 + 20) = -29가 출력됩니다."
  },
  {
    "id": "CP-056",
    "topic": "2. 연산자·수식",
    "source": "2011-1 기말 #44",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int a, b, c, result;<br>    a=10; b=20; c=30;<br>    result=0;<br>    result-=++a+b--;<br>    printf(\"result=%d\\n\",result);<br>}",
    "choices": [
      "result=-29",
      "result=-31",
      "result=30",
      "result=31"
    ],
    "answer": 1,
    "explanationHtml": "++a는 먼저 증가되어 11, b--는 연산 후 감소하므로 20이 되어 result = 0 - (11 + 20) = -31이 출력됩니다."
  },
  {
    "id": "CP-057",
    "topic": "2. 연산자·수식",
    "source": "2015-1 기말 #8",
    "stemHtml": "다음 프로그램에서 ㉠, ㉡, ㉢, ㉣의 출력되는 결과가 순서대로 올바르게 나열된 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int i = 1, j = 2;<br>    {<br>        int i =3;<br>        {<br>            int i = 4;<br>            printf(\" %d\", i); ----------- ㉠<br>            printf(\" %d\", j); ----------- ㉡<br>        }<br>        printf(\"%d\", i); ---------------- ㉢<br>    }<br>    printf(\" %d\", i); ------------------- ㉣<br>}",
    "choices": [
      "4, 2, 3, 1",
      "1, 2, 3, 1",
      "4, 2, 3, 4",
      "3, 2, 2, 1"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #8)"
  },
  {
    "id": "CP-058",
    "topic": "2. 연산자·수식",
    "source": "2016-1 기말 #7",
    "stemHtml": "다음 프로그램 중 잘못된 문장은? (2점)<br><br>#include &lt;stdio.h&gt; ---------------------- ㉠<br>void main() { ------------------------- ㉡<br>    printf(\"This is a program with a\");<br>    do_it(\"problem!\"); ----------------- ㉢<br>    return ; ------------------------- ㉣<br>}",
    "choices": [
      "㉠",
      "㉡",
      "㉢",
      "㉣"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #7)"
  },
  {
    "id": "CP-059",
    "topic": "2. 연산자·수식",
    "source": "2017-동계 계절 #11",
    "stemHtml": "다음 중 논리연산자가 아닌 것은? (2점)",
    "choices": [
      "&&",
      "||",
      "!",
      "!="
    ],
    "answer": 3,
    "explanationHtml": "&&, ||, !는 논리연산자이며, !=는 두 값이 다른지 비교하는 관계(비교)연산자입니다."
  },
  {
    "id": "CP-060",
    "topic": "2. 연산자·수식",
    "source": "2017-동계 계절 #13",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (13~14) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br>(여기서 'A'의 ASCII값은 65이다.)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    char var='C';<br>    printf(\"var1=%d var2=%c\", var, var); -------㉠<br>    putchar(var+2);                      -------㉡<br>}</div>위에서 ㉠의 결과로 올바른 것은? (3점)",
    "choices": [
      "var1=67  var2=C",
      "var1=C  var2=65",
      "var1=C  var2=C",
      "var1=65  var2=A"
    ],
    "answer": 0,
    "explanationHtml": "'C'의 아스키 코드 값은 67이므로 %d는 67을, %c는 문자 'C'를 출력합니다."
  },
  {
    "id": "CP-061",
    "topic": "2. 연산자·수식",
    "source": "2017-동계 계절 #14",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (13~14) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br>(여기서 'A'의 ASCII값은 65이다.)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    char var='C';<br>    printf(\"var1=%d var2=%c\", var, var); -------㉠<br>    putchar(var+2);                      -------㉡<br>}</div>위에서 ㉡의 결과로 올바른 것은? (3점)",
    "choices": [
      "65",
      "69",
      "D",
      "E"
    ],
    "answer": 3,
    "explanationHtml": "putchar(var+2)는 'C'(67)에 2를 더한 아스키 코드 69에 해당하는 문자 'E'를 출력합니다."
  },
  {
    "id": "CP-062",
    "topic": "3. 제어문(조건·반복)",
    "source": "2010-1 기말 #37 · 2013-1 기말 #37 · 2012-1 기말 #39 외 4회",
    "stemHtml": "다음 프로그램을 조건 연산자를 사용하여 바꾼다면 가장 올바른 것은? (3점)<br><br>if(a&gt;10)<br>    x=a*100;<br>else<br>    x=a*200;",
    "choices": [
      "x=(a>10; a*100 : a*200);",
      "x=(a>10; a*200 : a*100);",
      "x=(a>10? a*100 : a*200);",
      "x=(a>10? a*200 : a*100);"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2010-1 기말 #37)"
  },
  {
    "id": "CP-063",
    "topic": "3. 제어문(조건·반복)",
    "source": "2010-1 기말 #39 · 2013-1 기말 #40 · 2011 동계 계절 #24 외 2회",
    "stemHtml": "다음 프로그램의 출력결과로 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>main()<br>{<br>    int a=10;<br>    if(a&gt;=0)<br>        if(a==0)<br>            printf(\"첫 번째 if\");<br>        else<br>            printf(\"두 번째 if\");<br>    else<br>        printf(\"세 번째 if\");<br>}",
    "choices": [
      "첫 번째 if",
      "두 번째 if",
      "세 번째 if",
      "두 번째 if 세 번째 if"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2010-1 기말 #39)"
  },
  {
    "id": "CP-064",
    "topic": "3. 제어문(조건·반복)",
    "source": "2013-1 기말 #48 · 2014-1 기말 #14 · 2011-1 기말 #46 외 2회",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (4점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int n=11;<br>    switch(n%5){<br>        case 0: printf(\"나머지는 0\");<br>        case 1: printf(\"나머지는 1\");<br>        case 2: printf(\"나머지는 2\");<br>        break;<br>        default: printf(\"나머지는 3이나 4\\n\");<br>    }<br>}",
    "choices": [
      "나머지는 1",
      "나머지는 1 나머지는 2",
      "나머지는 2",
      "나머지는 2 나머지는 3이나 4"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2013-1 기말 #48)"
  },
  {
    "id": "CP-065",
    "topic": "3. 제어문(조건·반복)",
    "source": "2012-1 기말 #44 · 2016-1 기말 #9 · 2017-동계 계절 #16",
    "stemHtml": "다음 프로그램이 수행되었을 때 sum의 값은? (3점)<br><br>#include &lt;stdio.h&gt;<br>void main()<br>{<br>    int a, b, sum=0;<br>    for(a=1; a&lt;5; a++)<br>        for(b=5; b&gt;1; b--)<br>            sum+=1;<br>}",
    "choices": [
      "4",
      "5",
      "15",
      "16"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2012-1 기말 #44)"
  },
  {
    "id": "CP-066",
    "topic": "3. 제어문(조건·반복)",
    "source": "2014-1 기말 #5 · 2017-1 기말 #5 · 2019-1 기말 #8",
    "stemHtml": "다음 프로그램의 출력결과로 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int i, j;<br>    i=j=4;<br>    if(i==3)<br>        if(i==4)<br>            printf(\"\\n%d\", i=i+j);<br>        else<br>            printf(\"\\n%d\", i=i-j);<br>    printf(\"\\n%d\", i);<br>}",
    "choices": [
      "0",
      "3",
      "4",
      "7"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #5)"
  },
  {
    "id": "CP-067",
    "topic": "3. 제어문(조건·반복)",
    "source": "2013-1 기말 #49 · 2018-1 기말 #6",
    "stemHtml": "다음 프로그램이 실행됐을 때 x는 몇 번 출력되는가? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int i=0, j=0;<br>    for(i=0; i&lt;5; i++)<br>        for(j=5; j&gt;2; j--)<br>            putchar('x');<br>}",
    "choices": [
      "15",
      "18",
      "24",
      "36"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2013-1 기말 #49)"
  },
  {
    "id": "CP-068",
    "topic": "3. 제어문(조건·반복)",
    "source": "2014-1 기말 #15 · 2015-1 기말 #13",
    "stemHtml": "다음 프로그램이 실행됐을 때 x는 몇 번 출력되는가? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int i=0, j=0, k=0;<br>    for(i=0; i&lt;4; i++)<br>        for(j=4; j&gt;1; j--)<br>            for(k=0; k&lt;3; k++)<br>                putchar('x');<br>}",
    "choices": [
      "30",
      "36",
      "72",
      "80"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #15)"
  },
  {
    "id": "CP-069",
    "topic": "3. 제어문(조건·반복)",
    "source": "2011 동계 계절 #25 · 2011-1 기말 #45",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int a=100;<br>    if(a)<br>        printf(\"TRUE\");<br>    if(!a)<br>        printf(\"FALSE\");<br>}",
    "choices": [
      "TRUE",
      "FALSE",
      "어떻게 출력될지 알 수 없다.",
      "에러 발생"
    ],
    "answer": 0,
    "explanationHtml": "C 언어에서 0이 아닌 값(a=100)은 참으로 평가되므로 if(a)만 실행되어 TRUE가 출력됩니다."
  },
  {
    "id": "CP-070",
    "topic": "3. 제어문(조건·반복)",
    "source": "2011 동계 계절 #26 · 2016-1 기말 #13",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int n=29;<br>    switch(n%5) {<br>    case 0: printf(\"A\\n\");<br>    break;<br>    case 1: printf(\"B\\n\");<br>    break;<br>    case 2: printf(\"C\\n\");<br>    break;<br>    default: printf(\"D\\n\");<br>    break;<br>    }<br>}",
    "choices": [
      "A",
      "B",
      "C",
      "D"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2011 동계 계절 #26)"
  },
  {
    "id": "CP-071",
    "topic": "3. 제어문(조건·반복)",
    "source": "2011 동계 계절 #28 · 2011-1 기말 #47",
    "stemHtml": "다음 프로그램이 실행됐을 때 x는 몇 번 출력되는가? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int i=0, j=0, k=0;<br>    for(i=0; i&lt;5; i++)<br>        for(j=5; j&gt;2; j--)<br>            for(k=0; k&lt;2; k++)<br>                putchar('x');<br>}",
    "choices": [
      "30",
      "36",
      "60",
      "72"
    ],
    "answer": 0,
    "explanationHtml": "외부 반복문 i는 5회(0~4), 중간 j는 3회(5~3), 내부 k는 2회(0~1) 반복하므로 총 5 * 3 * 2 = 30번 출력됩니다."
  },
  {
    "id": "CP-072",
    "topic": "3. 제어문(조건·반복)",
    "source": "2015-1 기말 #6 · 2019-1 기말 #10",
    "stemHtml": "다음 프로그램의 출력결과로 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int a, b, sum=0;<br>    for (a=0; a&lt;10; a++)<br>        for(b=5; b&gt;1; b--)<br>            sum+=1<br>        printf(\"%d\", sum);<br>}",
    "choices": [
      "36",
      "40",
      "45",
      "50"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #6)"
  },
  {
    "id": "CP-073",
    "topic": "3. 제어문(조건·반복)",
    "source": "2019-1 기말 #12 · 2017-동계 계절 #17",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (12~14) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;              --------------㉠<br>void display_line(void);        --------------㉡<br>void main() {<br>    display_line();             --------------㉢<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line */       --------------㉣<br>void display_line(void) {       --------------㉤<br>    int counter;                --------------㉥<br>    for(counter=0; counter&lt;20; counter++)<br>        printf(\"*\");<br>}</div>위에서 설명문은 어느 부분인가? (2점)",
    "choices": [
      "㉡",
      "㉢",
      "㉣",
      "㉤"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #12)"
  },
  {
    "id": "CP-074",
    "topic": "3. 제어문(조건·반복)",
    "source": "2010-1 기말 #41",
    "stemHtml": "다음 중 loop 실행 중에 loop의 선두로 제어를 옮기는 기능을  수행하는 것은? (2점)",
    "choices": [
      "return",
      "continue",
      "exit()",
      "void()"
    ],
    "answer": 1,
    "explanationHtml": "continue 문은 반복문 실행 중 나머지 문장을 건너뛰고 다음 반복을 위해 반복문의 선두로 제어를 옮깁니다."
  },
  {
    "id": "CP-075",
    "topic": "3. 제어문(조건·반복)",
    "source": "2010-1 기말 #48",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br>#include &lt;stdio.h&gt;<br>int fcn1(int x, int y) {<br>return(x&gt;y? x: y);<br>}<br>int fcn2(int x, int y) {<br>if(x&gt;y)<br>return y;<br>else<br>return x;<br>}<br>void main() {<br>int i=10, j=20;<br>printf(\"fcn1=%d fcn2=%d\\n\", fcn1(i, j), fcn2(i, j));<br>}",
    "choices": [
      "fcn1=10   fcn2=20",
      "fcn1=20   fcn2=20",
      "fcn1=20   fcn2=10",
      "fcn1=10   fcn2=10"
    ],
    "answer": 2,
    "explanationHtml": "fcn1(10, 20)은 두 수 중 큰 값인 20을, fcn2(10, 20)은 작은 값인 10을 반환하므로 fcn1=20 fcn2=10이 출력됩니다."
  },
  {
    "id": "CP-076",
    "topic": "3. 제어문(조건·반복)",
    "source": "2014-1 기말 #9",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br>#include &lt;stdio.h&gt;<br>int max(int x, int y) {<br>return(x&gt;y? x: y);<br>}<br>int min(int x, int y) {<br>if(x&gt;y)<br>return y;<br>else<br>return x;<br>}<br>void main() {<br>int i=10, j=20;<br>printf(\"%d %d\", max(i, j), min(i, j));<br>}",
    "choices": [
      "10  10",
      "10  20",
      "20  10",
      "20  20"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #9)"
  },
  {
    "id": "CP-077",
    "topic": "3. 제어문(조건·반복)",
    "source": "2011 동계 계절 #12",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (12～16) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>#define condition 1 …………………………………………… ㉠<br>void display_line(void); ……………………………………… ㉡<br>void main(){ ………………………………………………… ㉢<br>    display_line(); …………………………………………… ㉣<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line*/ …………………………………… ㉤<br>void display_line(void){ …………………………………… ㉥<br>    int counter; ……………………………………………… ㉦<br>    for(counter=0; counter&lt;20; counter++) ………………… ㉧<br>        printf(\"*\");<br>}</div>위에서 변수 선언은 어디에서 이루어지고 있는가? (2점)",
    "choices": [
      "㉡",
      "㉣",
      "㉥",
      "㉦"
    ],
    "answer": 3,
    "explanationHtml": "㉦의 int counter;가 정수형 지역변수를 선언하는 문장입니다."
  },
  {
    "id": "CP-078",
    "topic": "3. 제어문(조건·반복)",
    "source": "2011 동계 계절 #13",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (12～16) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>#define condition 1 …………………………………………… ㉠<br>void display_line(void); ……………………………………… ㉡<br>void main(){ ………………………………………………… ㉢<br>    display_line(); …………………………………………… ㉣<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line*/ …………………………………… ㉤<br>void display_line(void){ …………………………………… ㉥<br>    int counter; ……………………………………………… ㉦<br>    for(counter=0; counter&lt;20; counter++) ………………… ㉧<br>        printf(\"*\");<br>}</div>위에서 설명문은 어디인가? (2점)",
    "choices": [
      "㉡",
      "㉢",
      "㉤",
      "㉥"
    ],
    "answer": 2,
    "explanationHtml": "㉤의 /* print asterisk line*/은 /* ... */로 작성된 주석(설명문)입니다."
  },
  {
    "id": "CP-079",
    "topic": "3. 제어문(조건·반복)",
    "source": "2011 동계 계절 #17",
    "stemHtml": "다음 프로그램이 수행되었을 때 sum의 값은? (3점)<br><br>main()<br>{<br>    int a, b, sum=0;<br>    for(a=0; a&lt;10; a++)<br>        for(b=5; b&gt;1; b--)<br>            sum+=1;<br>}",
    "choices": [
      "40",
      "42",
      "44",
      "46"
    ],
    "answer": 0,
    "explanationHtml": "외부 반복문 a는 10회(0~9), 내부 반복문 b는 4회(5~2) 실행되므로 sum은 총 10 * 4 = 40이 됩니다."
  },
  {
    "id": "CP-080",
    "topic": "3. 제어문(조건·반복)",
    "source": "2011-1 기말 #39",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (39～41) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt; ‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉠<br>void display_line(void); ‥‥‥‥‥‥‥‥‥‥‥ ㉡<br>void main(){ ‥‥‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉢<br>    display_line(); ‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉣<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line*/ ‥‥‥‥‥‥‥‥‥‥ ㉤<br>void display_line(void){ ‥‥‥‥‥‥‥‥‥ ㉥<br>    int couner; ‥‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉦<br>    for(counter=0; counter&lt;20; counter++) ‥‥ ㉧<br>        printf(\"*\");<br>}</div>위에서 변수 선언은 어디에서 이루어지고 있는가? (2점)",
    "choices": [
      "㉡",
      "㉣",
      "㉥",
      "㉦"
    ],
    "answer": 3,
    "explanationHtml": "㉦의 int couner;가 정수형 지역변수를 선언하는 문장입니다."
  },
  {
    "id": "CP-081",
    "topic": "3. 제어문(조건·반복)",
    "source": "2011-1 기말 #40",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (39～41) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt; ‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉠<br>void display_line(void); ‥‥‥‥‥‥‥‥‥‥‥ ㉡<br>void main(){ ‥‥‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉢<br>    display_line(); ‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉣<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line*/ ‥‥‥‥‥‥‥‥‥‥ ㉤<br>void display_line(void){ ‥‥‥‥‥‥‥‥‥ ㉥<br>    int couner; ‥‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉦<br>    for(counter=0; counter&lt;20; counter++) ‥‥ ㉧<br>        printf(\"*\");<br>}</div>위에서 설명문은 어디인가? (2점)",
    "choices": [
      "㉡",
      "㉢",
      "㉤",
      "㉥"
    ],
    "answer": 2,
    "explanationHtml": "㉤의 /* print asterisk line*/은 /* ... */로 작성된 주석(설명문)입니다."
  },
  {
    "id": "CP-082",
    "topic": "3. 제어문(조건·반복)",
    "source": "2015-1 기말 #1",
    "stemHtml": "다음 중 C프로그램 언어의 예약어(reserved word)가 아닌 것은? (2점)",
    "choices": [
      "for",
      "switch",
      "standard",
      "define"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #1)"
  },
  {
    "id": "CP-083",
    "topic": "3. 제어문(조건·반복)",
    "source": "2015-1 기말 #11",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int n=15;<br>    switch(n%5) {<br>    case 0: printf(\"나머지는 0\");<br>    break;<br>    case 1: printf(\"나머지는 1\");<br>    break;<br>    case 2: printf(\"나머지는 2\");<br>    break;<br>    default: printf(\"나머지는 3이나 4\");<br>    break;<br>    }<br>}",
    "choices": [
      "나머지는 0",
      "나머지는 1",
      "나머지는 2",
      "나머지는 3이나 4"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #11)"
  },
  {
    "id": "CP-084",
    "topic": "3. 제어문(조건·반복)",
    "source": "2017-1 기말 #7",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (7~11) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;                            ········· ㉠<br>void display_line(void);                     ········· ㉡<br>void main() {                                ········· ㉢<br>    display_line();                          ········· ㉣<br>    printf(\"\\n This is an Example program!\\n\"); ······ ㉤<br>    display_line();<br>}<br>/* print asterisk line*/                     ········· ㉥<br>void display_line(void){                     ········· ㉦<br>    int couner;                              ········· ㉧<br>    for(counter=0; counter&lt;20; counter++)    ········· ㉨<br>        printf(\"*\");                         ········· ㉩<br>}</div>위에서 변수 선언은 어디에서 이루어지고 있는가? (2점)",
    "choices": [
      "㉡",
      "㉣",
      "㉧",
      "㉨"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #7)"
  },
  {
    "id": "CP-085",
    "topic": "3. 제어문(조건·반복)",
    "source": "2017-1 기말 #8",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (7~11) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;                            ········· ㉠<br>void display_line(void);                     ········· ㉡<br>void main() {                                ········· ㉢<br>    display_line();                          ········· ㉣<br>    printf(\"\\n This is an Example program!\\n\"); ······ ㉤<br>    display_line();<br>}<br>/* print asterisk line*/                     ········· ㉥<br>void display_line(void){                     ········· ㉦<br>    int couner;                              ········· ㉧<br>    for(counter=0; counter&lt;20; counter++)    ········· ㉨<br>        printf(\"*\");                         ········· ㉩<br>}</div>위에서 설명문은 어디인가? (2점)",
    "choices": [
      "㉢",
      "㉤",
      "㉥",
      "㉦"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #8)"
  },
  {
    "id": "CP-086",
    "topic": "4. 함수·기억클래스",
    "source": "2010-1 기말 #49 · 2013-1 기말 #42 · 2016-1 기말 #11 외 2회",
    "stemHtml": "다음과 같은 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int a=10;<br>    static int b=20;<br>    {<br>        int a=5;<br>        b=a+10;<br>    }<br>    printf(\"a=%d  b=%d\\n\", a, b);<br>}",
    "choices": [
      "a=5  b=15",
      "a=5  b=20",
      "a=10  b=15",
      "a=10  b=20"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2010-1 기말 #49)"
  },
  {
    "id": "CP-088",
    "topic": "4. 함수·기억클래스",
    "source": "2013-1 기말 #46 · 2014-1 기말 #13",
    "stemHtml": "위에서 사용자 정의 함수의 호출이 일어나는 부분은? (2점)",
    "choices": [
      "㉠",
      "㉡",
      "㉢",
      "㉣"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2013-1 기말 #46)"
  },
  {
    "id": "CP-089",
    "topic": "4. 함수·기억클래스",
    "source": "2014-1 기말 #6 · 2018-1 기말 #11",
    "stemHtml": "다음 중 함수에 대한 설명으로 잘못된 것은? (2점)",
    "choices": [
      "하나의 프로그램에서 반드시 main()함수를 쓸 필요는 없다.",
      "함수를 호출할 때 괄호를 생략해서는 안 된다.",
      "되돌려 줄 자료가 없을 때는 void를 쓴다.",
      "C 언어에서 함수는 서로 독립적이다."
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #6)"
  },
  {
    "id": "CP-090",
    "topic": "4. 함수·기억클래스",
    "source": "2011 동계 계절 #22 · 2017-동계 계절 #22",
    "stemHtml": "다음 중 지역변수와 전역변수의 차이점으로 잘못된 것은? (3점)",
    "choices": [
      "변수의 선언 위치가 다르다.",
      "변수의 초기화가 다르다.",
      "사용되는 자료형이 다르다.",
      "사용범위(유효범위)가 다르다."
    ],
    "answer": 2,
    "explanationHtml": "지역변수와 전역변수는 선언 위치, 기본 초기화 여부, 유효범위가 다르지만 사용할 수 있는 자료형은 동일합니다."
  },
  {
    "id": "CP-091",
    "topic": "4. 함수·기억클래스",
    "source": "2017-1 기말 #15 · 2017-동계 계절 #24",
    "stemHtml": "다음의 설명에 대한 함수 헤더의 정의로 올바른 것은? (4점)<br><br>세 개의 매개변수가 각각 문자형, 정수형, 실수형 변수 a1, a2, a3를 갖고, 배정도 실수형의 자료를 되돌려 주는 함수 fcn",
    "choices": [
      "int fcn(int a1, int a2, int a3)",
      "int fcn(char a1, int a2, float a3)",
      "double fcn(int a1, int a2, int a3)",
      "double fcn(char a1, int a2, float a3)"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #15)"
  },
  {
    "id": "CP-094",
    "topic": "4. 함수·기억클래스",
    "source": "2010-1 기말 #50",
    "stemHtml": "다음과 같이 주어진 사용자 정의 함수의 헤더(header)를 정의할 때 올바른 것은? (2점)<br>정수형 인수 number를 갖고, 실수형의 결과값을 되돌려 주는 함수 fcn4",
    "choices": [
      "float number(int fcn4)",
      "int fcn4(float fcn4)",
      "float fcn4(int number)",
      "fcn4(int number, float fcn4)"
    ],
    "answer": 2,
    "explanationHtml": "반환 자료형이 실수형(float), 함수명이 fcn4, 매개변수가 정수형(int number)이므로 올바른 함수 헤더는 float fcn4(int number)입니다."
  },
  {
    "id": "CP-097",
    "topic": "4. 함수·기억클래스",
    "source": "2014-1 기말 #12",
    "stemHtml": "위에서 함수의 원형선언이 이루어지는 부분은 어디인가? (2점)",
    "choices": [
      "㉠",
      "㉡",
      "㉤",
      "㉥"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #12)"
  },
  {
    "id": "CP-098",
    "topic": "4. 함수·기억클래스",
    "source": "2011 동계 계절 #4",
    "stemHtml": "다음 중 C언어의 예약어(Reserved Word)가 아닌 것은? (2점)",
    "choices": [
      "static",
      "break",
      "sizeof",
      "play"
    ],
    "answer": 3,
    "explanationHtml": "static, break, sizeof는 모두 C언어의 표준 예약어(키워드)이며, play는 예약어가 아닙니다."
  },
  {
    "id": "CP-099",
    "topic": "4. 함수·기억클래스",
    "source": "2011 동계 계절 #15",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (12～16) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>#define condition 1 …………………………………………… ㉠<br>void display_line(void); ……………………………………… ㉡<br>void main(){ ………………………………………………… ㉢<br>    display_line(); …………………………………………… ㉣<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line*/ …………………………………… ㉤<br>void display_line(void){ …………………………………… ㉥<br>    int counter; ……………………………………………… ㉦<br>    for(counter=0; counter&lt;20; counter++) ………………… ㉧<br>        printf(\"*\");<br>}</div>위에서 사용자 정의함수의 헤더(header)는 어디인가? (2점)",
    "choices": [
      "㉠",
      "㉢",
      "㉥",
      "㉦"
    ],
    "answer": 2,
    "explanationHtml": "사용자 정의 함수 display_line()을 정의할 때 반환형, 함수명, 매개변수를 명시하는 함수 헤더는 ㉥(void display_line(void))입니다."
  },
  {
    "id": "CP-100",
    "topic": "4. 함수·기억클래스",
    "source": "2011 동계 계절 #16",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (12～16) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>#define condition 1 …………………………………………… ㉠<br>void display_line(void); ……………………………………… ㉡<br>void main(){ ………………………………………………… ㉢<br>    display_line(); …………………………………………… ㉣<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line*/ …………………………………… ㉤<br>void display_line(void){ …………………………………… ㉥<br>    int counter; ……………………………………………… ㉦<br>    for(counter=0; counter&lt;20; counter++) ………………… ㉧<br>        printf(\"*\");<br>}</div>위에서 함수를 호출하는 부분은 어디인가? (2점)",
    "choices": [
      "㉠",
      "㉣",
      "㉥",
      "㉦"
    ],
    "answer": 1,
    "explanationHtml": "main() 함수 내부에서 사용자 정의 함수를 실행하기 위해 호출하는 부분은 ㉣(display_line();)입니다."
  },
  {
    "id": "CP-101",
    "topic": "4. 함수·기억클래스",
    "source": "2011-1 기말 #48",
    "stemHtml": "다음과 같이 주어진 사용자정의 함수의 함수 헤더(header)를 정의할 때 올바른 것은? (2점)<br><br>세 개의 매개변수가 각각 문자형, 정수형, 실수형 변수 a1, a2, a3를 갖고, 배정도 실수형의 자료를 되돌려 주는 함수 fcn",
    "choices": [
      "int fcn(int a1, int a2, int a3)",
      "int fcn(char a1, int a2, float a3)",
      "double fcn(int a1, int a2, int a3)",
      "double fcn(char a1, int a2, float a3)"
    ],
    "answer": 3,
    "explanationHtml": "반환형이 배정도 실수형(double)이고 매개변수가 순서대로 char a1, int a2, float a3이므로 올바른 함수 헤더는 double fcn(char a1, int a2, float a3)입니다."
  },
  {
    "id": "CP-102",
    "topic": "4. 함수·기억클래스",
    "source": "2017-1 기말 #10",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (7~11) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;                            ········· ㉠<br>void display_line(void);                     ········· ㉡<br>void main() {                                ········· ㉢<br>    display_line();                          ········· ㉣<br>    printf(\"\\n This is an Example program!\\n\"); ······ ㉤<br>    display_line();<br>}<br>/* print asterisk line*/                     ········· ㉥<br>void display_line(void){                     ········· ㉦<br>    int couner;                              ········· ㉧<br>    for(counter=0; counter&lt;20; counter++)    ········· ㉨<br>        printf(\"*\");                         ········· ㉩<br>}</div>위에서 사용자지정함수의 원형선언이 이루어지는 부분은? (2점)",
    "choices": [
      "㉡",
      "㉢",
      "㉤",
      "㉥"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #10)"
  },
  {
    "id": "CP-103",
    "topic": "4. 함수·기억클래스",
    "source": "2017-1 기말 #11",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (7~11) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;                            ········· ㉠<br>void display_line(void);                     ········· ㉡<br>void main() {                                ········· ㉢<br>    display_line();                          ········· ㉣<br>    printf(\"\\n This is an Example program!\\n\"); ······ ㉤<br>    display_line();<br>}<br>/* print asterisk line*/                     ········· ㉥<br>void display_line(void){                     ········· ㉦<br>    int couner;                              ········· ㉧<br>    for(counter=0; counter&lt;20; counter++)    ········· ㉨<br>        printf(\"*\");                         ········· ㉩<br>}</div>위에서 사용자지정함수의 호출이 일어나는 부분은? (3점)",
    "choices": [
      "㉠",
      "㉡",
      "㉣",
      "㉥"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #11)"
  },
  {
    "id": "CP-104",
    "topic": "4. 함수·기억클래스",
    "source": "2019-1 기말 #13",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (12~14) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;              --------------㉠<br>void display_line(void);        --------------㉡<br>void main() {<br>    display_line();             --------------㉢<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line */       --------------㉣<br>void display_line(void) {       --------------㉤<br>    int counter;                --------------㉥<br>    for(counter=0; counter&lt;20; counter++)<br>        printf(\"*\");<br>}</div>위에서 사용자 정의 함수의 원형선언이 이루어지는 부분은 어디인가? (2점)",
    "choices": [
      "㉠",
      "㉡",
      "㉤",
      "㉥"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #13)"
  },
  {
    "id": "CP-105",
    "topic": "4. 함수·기억클래스",
    "source": "2019-1 기말 #14",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (12~14) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;              --------------㉠<br>void display_line(void);        --------------㉡<br>void main() {<br>    display_line();             --------------㉢<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line */       --------------㉣<br>void display_line(void) {       --------------㉤<br>    int counter;                --------------㉥<br>    for(counter=0; counter&lt;20; counter++)<br>        printf(\"*\");<br>}</div>위에서 사용자 정의 함수의 호출이 일어나는 부분은? (2점)",
    "choices": [
      "㉠",
      "㉢",
      "㉣",
      "㉤"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #14)"
  },
  {
    "id": "CP-106",
    "topic": "4. 함수·기억클래스",
    "source": "2017-동계 계절 #18",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (17~19) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;              ----------------㉠<br>void display_line(void);        ----------------㉡<br>void main() {<br>    display_line();             ----------------㉢<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line */       ----------------㉣<br>void display_line(void) {       ----------------㉤<br>    int counter;                ----------------㉥<br>    for(counter=0; counter&lt;20; counter++)<br>        printf(\"*\");<br>}</div>위에서 함수의 원형선언이 이루어지는 부분은 어디인가? (2점)",
    "choices": [
      "㉠",
      "㉡",
      "㉢",
      "㉤"
    ],
    "answer": 1,
    "explanationHtml": "main() 함수 앞에서 사용자 정의 함수의 반환형과 매개변수 형태를 미리 알리는 함수 원형 선언은 ㉡(void display_line(void);)입니다."
  },
  {
    "id": "CP-107",
    "topic": "4. 함수·기억클래스",
    "source": "2017-동계 계절 #19",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (17~19) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;              ----------------㉠<br>void display_line(void);        ----------------㉡<br>void main() {<br>    display_line();             ----------------㉢<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line */       ----------------㉣<br>void display_line(void) {       ----------------㉤<br>    int counter;                ----------------㉥<br>    for(counter=0; counter&lt;20; counter++)<br>        printf(\"*\");<br>}</div>위에서 사용자 정의 함수의 호출이 일어나는 부분은? (2점)",
    "choices": [
      "㉠",
      "㉡",
      "㉢",
      "㉣"
    ],
    "answer": 2,
    "explanationHtml": "main() 함수 내에서 사용자 정의 함수 display_line()을 호출하는 부분은 ㉢입니다."
  },
  {
    "id": "CP-108",
    "topic": "5. 배열·문자열",
    "source": "2014-1 기말 #16 · 2017-1 기말 #17 · 2018-1 기말 #15 외 1회",
    "stemHtml": "다음과 같은 프로그램의 결과로 올바른 것은? (4점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int a[4]={10, 20,  };<br>    printf(\"%d %d %d %d\\n\", a[0], a[1], a[2], a[3]);<br>}",
    "choices": [
      "10 20",
      "10 20 10 20",
      "10 20 20 20",
      "10 20 0 0"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #16)"
  },
  {
    "id": "CP-109",
    "topic": "5. 배열·문자열",
    "source": "2011 동계 계절 #21 · 2011-1 기말 #43 · 2018-1 기말 #9",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (8~9) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    char s[50];<br>    ------------------------ ㉠<br>    ------------------------ ㉡<br>}</div>위에서 입력된 문자열 자료를 출력하기 위해 ㉡의 위치에 사용될 수 있는 표준 출력함수로서 올바르게 나타낸 것은? (3점)",
    "choices": [
      "s=puts();",
      "printf(\"%c\", s);",
      "puts(s);",
      "gets(s);"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2011 동계 계절 #21)"
  },
  {
    "id": "CP-110",
    "topic": "5. 배열·문자열",
    "source": "2013-1 기말 #47 · 2018-1 기말 #12",
    "stemHtml": "다음의 배열에 대한 설명 중 올바르지 않은 것은? (2점)",
    "choices": [
      "모든 배열은 자료형과 기억 클래스를 갖는다.",
      "배열의 각 원소를 변수처럼 사용한다.",
      "배열명을 증가시키거나 감소시킬 수 있다.",
      "배열명은 배열 공간의 시작주소를 가리킨다."
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2013-1 기말 #47)"
  },
  {
    "id": "CP-111",
    "topic": "5. 배열·문자열",
    "source": "2013-1 기말 #50 · 2015-1 기말 #17",
    "stemHtml": "다음과 같은 프로그램의 결과로 올바른 것은? (4점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int array[3][4]={1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12};<br>    printf(\"%d\", array[2][1]);<br>}",
    "choices": [
      "5",
      "6",
      "9",
      "10"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2013-1 기말 #50)"
  },
  {
    "id": "CP-112",
    "topic": "5. 배열·문자열",
    "source": "2012-1 기말 #48 · 2016-1 기말 #14",
    "stemHtml": "다음의 배열에 대한 설명 중 올바르지 않은 것은? (3점)",
    "choices": [
      "모든 배열은 자료형과 기억 클래스를 갖는다.",
      "배열명을 증가시키거나 감소시킬 수 있다.",
      "배열의 각 원소를 변수처럼 사용한다.",
      "배열명은 배열 공간의 주소를 가리킨다."
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2012-1 기말 #48)"
  },
  {
    "id": "CP-113",
    "topic": "5. 배열·문자열",
    "source": "2014-1 기말 #19 · 2017-동계 계절 #28",
    "stemHtml": "다음의 배열에 대한 설명으로 올바르지 않는 것은? (2점)",
    "choices": [
      "배열명을 증가시키거나 감소시킬 수 있다.",
      "배열의 각 원소를 변수처럼 사용한다.",
      "배열의 값을 초기화할 때는 중괄호({ })를 사용한다.",
      "배열은 일차원 배열뿐만 아니라 다차원 배열도 만들 수 있다."
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #19)"
  },
  {
    "id": "CP-114",
    "topic": "5. 배열·문자열",
    "source": "2011 동계 계절 #20 · 2011-1 기말 #42",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (20～21) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    char s[50];<br>    [        ] ―――――― ㉠<br>    [        ] ―――――― ㉡<br>}</div>위에서 문자열 자료를 입력받기 위해 ㉠의 위치에 사용될 수 있는 표준 입력함수로서 올바르게 나타낸 것은? (3점)",
    "choices": [
      "scanf(\"%s\", s);",
      "s=putchar();",
      "puts(s);",
      "gets(&s);"
    ],
    "answer": 0,
    "explanationHtml": "배열명 s 자체가 시작 주소를 의미하므로 문자열 입력 시 scanf(\"%s\", s);를 사용합니다. gets(&s)는 배열명에 &를 잘못 붙였으며, putchar()와 puts()는 출력 함수입니다."
  },
  {
    "id": "CP-115",
    "topic": "5. 배열·문자열",
    "source": "2011 동계 계절 #27 · 2017-동계 계절 #25",
    "stemHtml": "다음과 같은 배열을 선언할 때, 확보되는 배열 공간의 크기는? (3점)<br><br>char name[ ]=\"HONG GIL DONG\" ;",
    "choices": [
      "11",
      "12",
      "13",
      "14"
    ],
    "answer": 3,
    "explanationHtml": "\"HONG GIL DONG\"은 공백 2개를 포함한 13개의 문자와 문자열 끝을 나타내는 널 문자('\\0') 1개가 추가되어 총 14바이트의 배열 공간이 확보됩니다.", "explainDiagram": "c_char_overflow"
      },
  {
    "id": "CP-116",
    "topic": "5. 배열·문자열",
    "source": "2011 동계 계절 #30 · 2017-동계 계절 #30",
    "stemHtml": "다음과 같은 프로그램의 결과로 올바른 것은? (2점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int array[3][4]={1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12};<br>    printf(\"%d\", array[1][2]);<br>}",
    "choices": [
      "3",
      "5",
      "6",
      "7"
    ],
    "answer": 3,
    "explanationHtml": "2차원 배열의 인덱스는 0부터 시작하므로 array[1]은 두 번째 행 {5, 6, 7, 8}을 가리키고, array[1][2]는 그중 세 번째 원소인 7입니다."
  },
  {
    "id": "CP-117",
    "topic": "5. 배열·문자열",
    "source": "2011-1 기말 #51 · 2016-1 기말 #15",
    "stemHtml": "다음과 같은 프로그램의 결과로 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int array[3][4]={1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12};<br>    printf(\"%d\", array[1][3]);<br>}",
    "choices": [
      "3",
      "4",
      "6",
      "8"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2011-1 기말 #51)"
  },
  {
    "id": "CP-118",
    "topic": "5. 배열·문자열",
    "source": "2010-1 기말 #43",
    "stemHtml": "다음 프로그램의 결과로서 올바른 것은? (3점)<br>#include&lt;stdio.h&gt;<br>void main()<br>{<br>char str[ ][15]={\"Load\", \"Save\", \"Tool\", \"Unit\"};<br>int i;<br>for(i=0; i&lt;3; i++)<br>printf(\"%s\", str[i]);<br>}",
    "choices": [
      "L o a",
      "L S T",
      "Load  Save  Tool",
      "Loa  Sav  Too  Uni"
    ],
    "answer": 2,
    "explanationHtml": "for문이 i=0, 1, 2일 때 반복 실행되며 %s 서식으로 각 행의 문자열 str[0], str[1], str[2]를 출력하므로 Load, Save, Tool이 출력됩니다."
  },
  {
    "id": "CP-119",
    "topic": "5. 배열·문자열",
    "source": "2012-1 기말 #45",
    "stemHtml": "위에서 문자열 자료를 입력받기 위해 ㉠의 위치에 사용될 수 있는 표준 입력함수로서 올바르게 나타낸 것은? (4점)",
    "choices": [
      "gets(s);",
      "puts(s);",
      "scanf(\"%c\", s);",
      "s=putchar();"
    ],
    "answer": 0,
    "explanationHtml": "문자열을 표준 입력으로 받을 때는 gets(s);를 사용합니다. puts()와 putchar()는 출력 함수이고, scanf(\"%c\", s)는 단일 문자 입력 서식입니다."
  },
  {
    "id": "CP-120",
    "topic": "5. 배열·문자열",
    "source": "2012-1 기말 #46",
    "stemHtml": "위에서 입력된 문자열 자료를 출력하기 위해 ㉡의 위치에 사용될 수 있는 표준 출력함수로서 올바르게 나타낸 것은? (4점)",
    "choices": [
      "s=puts();",
      "printf(\"%c\", s);",
      "puts(s);",
      "gets(s);"
    ],
    "answer": 2,
    "explanationHtml": "문자열을 표준 출력으로 내보낼 때는 puts(s);를 사용합니다. printf(\"%c\", s)는 단일 문자 출력 서식이며 gets(s)는 입력 함수입니다."
  },
  {
    "id": "CP-121",
    "topic": "5. 배열·문자열",
    "source": "2012-1 기말 #47",
    "stemHtml": "다음과 같은 프로그램의 결과로 올바른 것은? (3점)<br>#include&lt;stdio.h&gt;<br>void main(){<br>int array[3][4]={1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12};<br>printf(\"%d\", array[1][3]);<br>}",
    "choices": [
      "3",
      "6",
      "7",
      "8"
    ],
    "answer": 3,
    "explanationHtml": "배열의 인덱스는 0부터 시작하므로 array[1]은 두 번째 행 {5, 6, 7, 8}이고, array[1][3]은 그중 네 번째 원소인 8입니다."
  },
  {
    "id": "CP-125",
    "topic": "5. 배열·문자열",
    "source": "2016-1 기말 #2",
    "stemHtml": "다음 중 문자열의 입출력에 사용되는 함수가 아닌 것은? (2점)",
    "choices": [
      "puts( )",
      "gets( )",
      "scanf( )",
      "strings( )"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #2)"
  },
  {
    "id": "CP-126",
    "topic": "5. 배열·문자열",
    "source": "2017-1 기말 #16",
    "stemHtml": "다음의 배열에 대한 설명 중 올바르지 않은 것은? (3점)",
    "choices": [
      "배열의 각 원소를 변수처럼 사용한다.",
      "배열명을 증가시키거나 감소시킬 수 있다.",
      "배열의 값을 초기화할 때는 중괄호({ })를 사용한다.",
      "배열은 일차원 배열뿐만 아니라 다차원 배열도 만들 수 있다."
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #16)"
  },
  {
    "id": "CP-127",
    "topic": "5. 배열·문자열",
    "source": "2018-1 기말 #8",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (8~9) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    char s[50];<br>    ------------------------ ㉠<br>    ------------------------ ㉡<br>}</div>위에서 문자열 자료를 입력받기 위해 ㉠의 위치에 사용될 수 있는 표준 입력함수로서 올바르게 나타낸 것은? (3점)",
    "choices": [
      "gets(s);",
      "puts(s);",
      "scanf(\"%c\", s);",
      "s=putchar();"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2018-1 기말 #8)"
  },
  {
    "id": "CP-128",
    "topic": "5. 배열·문자열",
    "source": "2018-1 기말 #16",
    "stemHtml": "다음과 같은 프로그램의 결과로 올바른 것은? (4점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int array[3][4]={1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12};<br>    printf(\"%d\", array[1][2]);<br>}",
    "choices": [
      "5",
      "6",
      "7",
      "10"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2018-1 기말 #16)"
  },
  {
    "id": "CP-129",
    "topic": "5. 배열·문자열",
    "source": "2019-1 기말 #11",
    "stemHtml": "다음과 같은 프로그램의 결과로 올바른 것은? (4점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int array[3][4]={1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12};<br>    printf(\"%d\", array[2][3]);<br>}",
    "choices": [
      "7",
      "8",
      "10",
      "12"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #11)"
  },
  {
    "id": "CP-130",
    "topic": "5. 배열·문자열",
    "source": "2019-1 기말 #15",
    "stemHtml": "다음과 같은 배열을 선언할 때 배열의 크기는 어떻게 되는가? (2점)<br><br>char name[ ]=\"HONG GIL DONG\";",
    "choices": [
      "11",
      "12",
      "13",
      "14"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #15)", "explainDiagram": "c_char_overflow"
      },
  {
    "id": "CP-131",
    "topic": "6. 포인터",
    "source": "2014-1 기말 #18 · 2015-1 기말 #21 · 2017-1 기말 #19 외 2회",
    "stemHtml": "다음 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int a=10, b=20, c=30;<br>    int *array[3]={&amp;a, &amp;b, &amp;c};<br>    printf(\"%d\", *array[1]);<br>}",
    "choices": [
      "10",
      "20",
      "30",
      "에러 발생"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #18)"
  },
  {
    "id": "CP-132",
    "topic": "6. 포인터",
    "source": "2010-1 기말 #51 · 2013-1 기말 #54 · 2012-1 기말 #51",
    "stemHtml": "위에서 실수형 포인터 변수 fptr을 선언한다면 올바른 표현은? (3점)",
    "choices": [
      "float fptr;",
      "float *fptr;",
      "fptr *float;",
      "fptr float;"
    ],
    "answer": 1,
    "explanationHtml": "C언어에서 실수형(float) 포인터 변수 fptr을 선언할 때는 자료형 뒤에 간접 연산자 *를 붙여 float *fptr;로 작성합니다.", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-133",
    "topic": "6. 포인터",
    "source": "2014-1 기말 #20 · 2017-1 기말 #20 · 2019-1 기말 #17",
    "stemHtml": "다음 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    char *names[4]={\"Korea\", \"National\", \"Open\", \"University\"};<br>    printf(\"%s\", names[2]);<br>}",
    "choices": [
      "Ko",
      "KoreaNational",
      "KN",
      "Open"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #20)"
  },
  {
    "id": "CP-134",
    "topic": "6. 포인터",
    "source": "2011 동계 계절 #29 · 2019-1 기말 #20 · 2017-동계 계절 #34",
    "stemHtml": "다음과 같은 배열이 선언되어 있을 때 *(cp+2)의 값은? (3점)<br><br>char *cp, s[ ]=\"computer\";<br>cp=s;",
    "choices": [
      "c",
      "o",
      "m",
      "p"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2011 동계 계절 #29)", "explainDiagram": "c_char_overflow"
      },
  {
    "id": "CP-135",
    "topic": "6. 포인터",
    "source": "2011 동계 계절 #35 · 2011 동계 계절 #36 · 2011 동계 계절 #37",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (35～37) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int n=20;<br>    int *p1=&amp;n;<br>    int *p2=p1;<br>    printf(\"%d\\n\", (*p1)++);-------- ㉠<br>    printf(\"%d\\n\", (*p2)++);------------------- ㉡<br>    printf(\"%d\\n\", n);------------------------ ㉢<br>}</div>위에서 ㉠의 결과로 올바른 것은? (2점)",
    "choices": [
      "20",
      "21",
      "22",
      "23"
    ],
    "answer": 0,
    "explanationHtml": "(*p1)++는 후위 증가 연산자이므로 먼저 p1이 가리키는 n의 현재 값인 20을 출력한 뒤 n을 21로 증가시킵니다."
  },
  {
    "id": "CP-136",
    "topic": "6. 포인터",
    "source": "2011-1 기말 #52 · 2011-1 기말 #53 · 2011-1 기말 #54",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (52～54) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int n=10;<br>    int *p1=&amp;n;<br>    int *p2=p1; printf(\"%d\\n\", (*p1)++);-------- ㉠<br>    printf(\"%d\\n\", (*p2)++);------------------- ㉡<br>    printf(\"%d\\n\", n);------------------------ ㉢<br>}</div>위에서 ㉠의 결과로 올바른 것은? (3점)",
    "choices": [
      "10",
      "11",
      "12",
      "13"
    ],
    "answer": 0,
    "explanationHtml": "(*p1)++는 후위 증가 연산자이므로 먼저 p1이 가리키는 변수 n의 값 10을 출력한 후 n을 11로 증가시킵니다."
  },
  {
    "id": "CP-137",
    "topic": "6. 포인터",
    "source": "2015-1 기말 #18 · 2015-1 기말 #19 · 2015-1 기말 #20",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (18～20) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int n=10;<br>    int *p1=&amp;n;<br>    int *p2=p1;<br>    printf(\"%d\\n\", (*p1)++);------------------ ㉠<br>    printf(\"%d\\n\", (*p2)++);------------------ ㉡<br>    printf(\"%d\\n\", n);------------------------ ㉢<br>}</div>위에서 ㉠의 결과로 올바른 것은? (3점)",
    "choices": [
      "10",
      "11",
      "12",
      "알 수 없다"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #18)"
  },
  {
    "id": "CP-138",
    "topic": "6. 포인터",
    "source": "2014-1 기말 #17 · 2017-1 기말 #18",
    "stemHtml": "다음 프로그램의 실행결과로서 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int i;<br>    int a[5]={1, 2, 3, 4, 5};<br>    int *p=a;<br>    for(i=0; i&lt;5; i++)<br>        p[i]=p[i]+2;<br>    for(i=0; i&lt;5; i++)<br>        printf(\"%d\", p[i]);<br>}",
    "choices": [
      "1 2 3 4 5",
      "1 3 5",
      "3 4 5 6 7",
      "에러 발생"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #17)"
  },
  {
    "id": "CP-139",
    "topic": "6. 포인터",
    "source": "2011-1 기말 #49 · 2011-1 기말 #50",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (49～50) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>int by_value(int a, int b, int c);<br>int by_reference(int *a, int *b, int *c);<br>void main(){<br>    int x=10, y=20, z=30, sum;<br>    sum=by_value(x, y, z);<br>    printf(\"x=%d, y=%d, z=%d, sum=%d\", x, y, z, sum); ----- ㉠<br>    sum=by_reference(&amp;x, &amp;y, &amp;z);<br>    printf(\"x=%d, y=%d, z=%d, sum=%d\", x, y, z, sum); ----- ㉡<br>}<br>int by_value(int a, int b, int c){<br>    int d;<br>    d=a+b+c;<br>    a=b=c=0;<br>    return(d);<br>}<br>int by_reference(int *a, int *b, int *c){<br>    int d;<br>    d=*a+*b+*c;<br>    *a=*b=*c=0;<br>    return(d);<br>}</div>위에서 ㉠의 결과로 올바른 것은? (3점)",
    "choices": [
      "x=0, y=0, z=0, sum=0",
      "x=10, y=20, z=30, sum=60",
      "x=0, y=0, z=0, sum=60",
      "x=10, y=20, z=30, sum=0"
    ],
    "answer": 1,
    "explanationHtml": "by_value()는 값에 의한 호출(Call by Value)이므로 함수 내부에서 매개변수를 0으로 변경해도 원본 변수 x, y, z는 유지되며, 반환값 sum만 60이 됩니다."
  },
  {
    "id": "CP-140",
    "topic": "6. 포인터",
    "source": "2016-1 기말 #19 · 2017-동계 계절 #32",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (19∼20) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    static a[3][3] = {{10,20,30},{40,50,60},{70,80,90}};<br>    int *pt;<br>    pt=a[1];<br>    printf(\"%d \", *pt); ---------- ㉠<br>    printf(\"%d \", *(pt+5)); ------- ㉡<br>}</div>위에서 ㉠의 결과로 올바른 것은? (2점)",
    "choices": [
      "10",
      "20",
      "40",
      "50"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #19)"
  },
  {
    "id": "CP-141",
    "topic": "6. 포인터",
    "source": "2016-1 기말 #20 · 2017-동계 계절 #33",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (19∼20) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    static a[3][3] = {{10,20,30},{40,50,60},{70,80,90}};<br>    int *pt;<br>    pt=a[1];<br>    printf(\"%d \", *pt); ---------- ㉠<br>    printf(\"%d \", *(pt+5)); ------- ㉡<br>}</div>위에서 ㉡의 결과로 올바른 것은? (2점)",
    "choices": [
      "15",
      "50",
      "60",
      "90"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #20)"
  },
  {
    "id": "CP-142",
    "topic": "6. 포인터",
    "source": "2018-1 기말 #20 · 2017-동계 계절 #26",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (20~21) 다음과 같이 변수 선언과 초기화가 되어있을 때 물음에 답하시오.<br><br>float var1, var2;<br>var1=3.14;</div>위에서 실수형 포인터 변수 fptr을 선언한다면 올바른 표현은? (3점)",
    "choices": [
      "float fptr ;",
      "float *fptr ;",
      "fptr *float ;",
      "fptr float;"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2018-1 기말 #20)", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-143",
    "topic": "6. 포인터",
    "source": "2018-1 기말 #21 · 2017-동계 계절 #27",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (20~21) 다음과 같이 변수 선언과 초기화가 되어있을 때 물음에 답하시오.<br><br>float var1, var2;<br>var1=3.14;</div>위에서 포인터 변수 fptr에 주소를 할당하는 방법으로 올바른 것은? (3점)",
    "choices": [
      "fptr=var1 ;",
      "fptr=&var1;",
      "fptr=&3.14 ;",
      "fptr=3.14;"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2018-1 기말 #21)", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-144",
    "topic": "6. 포인터",
    "source": "2010-1 기말 #52",
    "stemHtml": "위에서 포인터 변수 fptr에 변수 number1의 주소를 할당하는 방법으로 올바른 것은? (3점)",
    "choices": [
      "fptr=number1;",
      "fptr=&number1;",
      "fptr=*number1;",
      "fptr=7.3;"
    ],
    "answer": 1,
    "explanationHtml": "변수의 메모리 주소를 포인터 변수에 대입할 때는 주소 연산자(&)를 사용하여 fptr=&number1;과 같이 작성합니다.", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-145",
    "topic": "6. 포인터",
    "source": "2010-1 기말 #53",
    "stemHtml": "위에서 변수 number2에 포인터 변수 fptr이 가리키는 값을 할당하는 방법으로 올바른 것은? (3점)",
    "choices": [
      "*number2=fptr;",
      "number2=fptr;",
      "*number2=*fptr;",
      "number2=*fptr;"
    ],
    "answer": 3,
    "explanationHtml": "포인터 변수 fptr이 가리키는 곳의 값을 참조할 때는 간접 연산자(*)를 사용하므로 number2=*fptr;이 올바른 표현입니다.", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-146",
    "topic": "6. 포인터",
    "source": "2013-1 기말 #55",
    "stemHtml": "위에서 포인터 변수 fptr에 주소를 할당하는 방법으로 올바른 것은? (3점)",
    "choices": [
      "fptr=num1;",
      "fptr=&num1;",
      "fptr=&6.25;",
      "fptr=6.25;"
    ],
    "answer": 1,
    "explanationHtml": "포인터 변수에 주소를 저장하려면 변수명 앞에 주소 연산자(&)를 붙여 fptr=&num1;으로 표현해야 하며, 상수(6.25)에는 & 연산자를 사용할 수 없습니다.", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-147",
    "topic": "6. 포인터",
    "source": "2012-1 기말 #52",
    "stemHtml": "위에서 포인터 변수 fptr에 주소를 할당하는 방법으로 올바른것은? (3점)",
    "choices": [
      "fptr=var1 ;",
      "fptr=&var1;",
      "fptr=&3.14 ;",
      "fptr=3.14;"
    ],
    "answer": 1,
    "explanationHtml": "포인터 변수에 일반 변수의 주소를 할당하려면 주소 연산자(&)를 사용하여 fptr=&var1;과 같이 작성해야 합니다.", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-148",
    "topic": "6. 포인터",
    "source": "2011 동계 계절 #31",
    "stemHtml": "다음 프로그램의 결과로서 올바른 것은? (2점)<br><br>#include &lt;stdio.h&gt;<br>main()<br>{<br>    int *p, a[ ]={10, 20, 30, 40, 50};<br>    p=&amp;a[0];<br>    p=p+2;<br>    printf(\"%d %d\", *p, *(p+2));<br>}",
    "choices": [
      "10 20",
      "10 30",
      "20 40",
      "30 50"
    ],
    "answer": 3,
    "explanationHtml": "p는 a[0]의 주소에서 2만큼 증가해 a[2](값 30)를 가리키므로 *p는 30이고, *(p+2)는 a[4]의 값인 50이 출력됩니다."
  },
  {
    "id": "CP-149",
    "topic": "6. 포인터",
    "source": "2011-1 기말 #55",
    "stemHtml": "다음과 같은 프로그램의 결과로 올바른 것은? (4점)<br><br>#include&lt;stdio.h&gt;<br>void main(){<br>    int i;<br>    int a[5]={1, 2, 3, 4, 5};<br>    int *p=a;<br>    for(i=0; i&lt;5; i++)<br>        p[i]=p[i]+2;<br>    for(i=0; i&lt;5; i++)<br>        printf(\"%d\", p[i]);<br>}",
    "choices": [
      "0 1 2 3 4",
      "1 2 3 4 5",
      "1 3 5",
      "3 4 5 6 7"
    ],
    "answer": 3,
    "explanationHtml": "포인터 p가 배열 a의 시작 주소를 가리키므로 첫 번째 for문에서 각 원소에 2가 더해져 배열은 {3, 4, 5, 6, 7}이 되고, 두 번째 for문에서 이 값들이 출력됩니다."
  },
  {
    "id": "CP-150",
    "topic": "6. 포인터",
    "source": "2015-1 기말 #14",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (14～16) 다음과 같이 변수 선언과 초기화가 되어있을 때 물음에 답하시오.<br><br>float number1, number2;<br>number1=7.3;</div>위에서 실수형 포인터 변수 fptr을 선언한다면 올바른 표현은? (3점)",
    "choices": [
      "float fptr ;",
      "fptr float;",
      "fptr *float ;",
      "float *fptr ;"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #14)", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-151",
    "topic": "6. 포인터",
    "source": "2015-1 기말 #15",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (14～16) 다음과 같이 변수 선언과 초기화가 되어있을 때 물음에 답하시오.<br><br>float number1, number2;<br>number1=7.3;</div>위에서 선언된 포인터 변수 fptr에 변수 number1의 주소를 할당하는 방법으로 올바른 것은? (3점)",
    "choices": [
      "fptr=number1 ;",
      "fptr=&number1;",
      "fptr=*number1 ;",
      "fptr=7.3;"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #15)", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-152",
    "topic": "6. 포인터",
    "source": "2015-1 기말 #16",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (14～16) 다음과 같이 변수 선언과 초기화가 되어있을 때 물음에 답하시오.<br><br>float number1, number2;<br>number1=7.3;</div>위에서 변수 number2에 포인터 변수 fptr이 가리키는 값을 할당하는 방법으로 올바른 것은? (3점)",
    "choices": [
      "*number2=fptr;",
      "number2=fptr;",
      "*number2=*fptr;",
      "number2=*fptr;"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #16)", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-153",
    "topic": "6. 포인터",
    "source": "2016-1 기말 #16",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (16～18) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int *p,*q;<br>    int a[ ]={10,20,30,40,50,60,70,80,90,100};<br>    p=&amp;a[4];<br>    q=p+3;<br>    printf(\"%d %d\\n\", *p, *q); ---- ㉠<br>    printf(\"*(p+3)=%d\\n\", *(p+3)); ---- ㉡<br>    printf(\"p-q= %d\\n\", p-q);----- ㉢<br>}</div>위에서 ㉠의 결과로서 올바른 것은? (3점)",
    "choices": [
      "10 40",
      "30 60",
      "50 53",
      "50 80"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #16)"
  },
  {
    "id": "CP-154",
    "topic": "6. 포인터",
    "source": "2016-1 기말 #17",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (16～18) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int *p,*q;<br>    int a[ ]={10,20,30,40,50,60,70,80,90,100};<br>    p=&amp;a[4];<br>    q=p+3;<br>    printf(\"%d %d\\n\", *p, *q); ---- ㉠<br>    printf(\"*(p+3)=%d\\n\", *(p+3)); ---- ㉡<br>    printf(\"p-q= %d\\n\", p-q);----- ㉢<br>}</div>위에서 ㉡의 결과로서 올바른 것은? (3점)",
    "choices": [
      "*(p+3)=40",
      "*(p+3)=43",
      "*(p+3)=70",
      "*(p+3)=80"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #17)"
  },
  {
    "id": "CP-155",
    "topic": "6. 포인터",
    "source": "2016-1 기말 #18",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (16～18) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int *p,*q;<br>    int a[ ]={10,20,30,40,50,60,70,80,90,100};<br>    p=&amp;a[4];<br>    q=p+3;<br>    printf(\"%d %d\\n\", *p, *q); ---- ㉠<br>    printf(\"*(p+3)=%d\\n\", *(p+3)); ---- ㉡<br>    printf(\"p-q= %d\\n\", p-q);----- ㉢<br>}</div>위에서 ㉢의 결과로서 올바른 것은? (3점)",
    "choices": [
      "p-q=-1",
      "p-q=-3",
      "p-q=30",
      "p-q=-30"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #18)"
  },
  {
    "id": "CP-156",
    "topic": "6. 포인터",
    "source": "2018-1 기말 #18",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (18~19) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int *p, *q;<br>    int a[ ]={10,20,30,40,50,60,70,80,90,100};<br>    p=&amp;a[2];<br>    q=p+4;<br>    printf(\"%d %d\\n\", *p, *q); ----㉠<br>    printf(\"*(p+3)=%d\\n\", *(p+3)); ----㉡<br>    printf(\"p-q= %d\\n\", p-q);-----㉢<br>}</div>위에서 ㉠의 결과로서 올바른 것은? (3점)",
    "choices": [
      "10  50",
      "30  60",
      "30  33",
      "30  70"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2018-1 기말 #18)"
  },
  {
    "id": "CP-157",
    "topic": "6. 포인터",
    "source": "2018-1 기말 #19",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (18~19) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    int *p, *q;<br>    int a[ ]={10,20,30,40,50,60,70,80,90,100};<br>    p=&amp;a[2];<br>    q=p+4;<br>    printf(\"%d %d\\n\", *p, *q); ----㉠<br>    printf(\"*(p+3)=%d\\n\", *(p+3)); ----㉡<br>    printf(\"p-q= %d\\n\", p-q);-----㉢<br>}</div>위에서 ㉡의 결과로서 올바른 것은? (3점)",
    "choices": [
      "*(p+3)=30",
      "*(p+3)=33",
      "*(p+3)=60",
      "*(p+3)=70"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2018-1 기말 #19)"
  },
  {
    "id": "CP-158",
    "topic": "6. 포인터",
    "source": "2019-1 기말 #16",
    "stemHtml": "다음의 포인터에 대한 설명으로 올바르지 않은 것은? (2점)",
    "choices": [
      "메모리를 정적으로 할당받을 수 있다.",
      "포인터는 변수의 주소값을 데이터로 받는다.",
      "자료의 개수가 가변적인 경우 배열보다 효율적이다.",
      "포인터는 배열의 요소를 다룰 수 있다."
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #16)", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-159",
    "topic": "6. 포인터",
    "source": "2019-1 기말 #18",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (18~19) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    static int a[ ]={10, 20, 30, 40, 50};<br>    int *pt, b, c;<br>    pt=a;<br>    b=*pt + *(pt+2);<br>    pt=pt+2;<br>    c=*pt + *(pt+2);<br>    printf(\"b=%d\\n\", b); ----㉠<br>    printf(\"c=%d\\n\", c); ----㉡<br>}</div>위에서 ㉠의 결과로서 올바른 것은? (3점)",
    "choices": [
      "b = 10",
      "b = 30",
      "b = 40",
      "b = 50"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #18)"
  },
  {
    "id": "CP-160",
    "topic": "6. 포인터",
    "source": "2019-1 기말 #19",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (18~19) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>void main() {<br>    static int a[ ]={10, 20, 30, 40, 50};<br>    int *pt, b, c;<br>    pt=a;<br>    b=*pt + *(pt+2);<br>    pt=pt+2;<br>    c=*pt + *(pt+2);<br>    printf(\"b=%d\\n\", b); ----㉠<br>    printf(\"c=%d\\n\", c); ----㉡<br>}</div>위에서 ㉡의 결과로서 올바른 것은? (3점)",
    "choices": [
      "c = 30",
      "c = 40",
      "c = 50",
      "c = 80"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #19)"
  },
  {
    "id": "CP-161",
    "topic": "7. 구조체·공용체",
    "source": "2011 동계 계절 #32 · 2011-1 기말 #56 · 2016-1 기말 #21",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (21∼22) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>struct person{<br>    char x[20];<br>    char y[20];<br>};<br>void main(){<br>    struct person MAN[3]={{\"111\", \"222\"},{\"333\", \"444\"},<br>                          {\"555\", \"666\"}};<br>    printf(\"%s\", MAN[0].x); ------------------------- ㉠<br>    printf(\"%s\", MAN[1].y); ------------------------- ㉡<br>}</div>위에서 ㉠의 결과로 올바른 것은? (2점)",
    "choices": [
      "111",
      "222",
      "333",
      "666"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2011 동계 계절 #32)"
  },
  {
    "id": "CP-162",
    "topic": "7. 구조체·공용체",
    "source": "2011 동계 계절 #33 · 2011-1 기말 #57 · 2016-1 기말 #22",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (21∼22) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>struct person{<br>    char x[20];<br>    char y[20];<br>};<br>void main(){<br>    struct person MAN[3]={{\"111\", \"222\"},{\"333\", \"444\"},<br>                          {\"555\", \"666\"}};<br>    printf(\"%s\", MAN[0].x); ------------------------- ㉠<br>    printf(\"%s\", MAN[1].y); ------------------------- ㉡<br>}</div>위에서 ㉡의 결과로 올바른 것은? (2점)",
    "choices": [
      "111",
      "444",
      "555",
      "666"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2011 동계 계절 #33)"
  },
  {
    "id": "CP-163",
    "topic": "7. 구조체·공용체",
    "source": "2015-1 기말 #22 · 2018-1 기말 #22",
    "stemHtml": "다음 중 \"int형 멤버와 double형 멤버를 갖는 구조체 명이 data 인 구조체를 정의하고, 구조체 변수명이 var 인 구조체를 선언\"한 것으로 올바른 것은? (4점)",
    "choices": [
      "struct var{\n    int x;\n    double y;\n};\nstruct var data;",
      "struct data{\n    int x;\n    double y;\n};\nstruct data var;",
      "struct var{\n    int x;\n    double y;\n}struct var data;",
      "struct data{\n    int x;\n    double y;\n};\nstruct  var;"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #22)"
  },
  {
    "id": "CP-164",
    "topic": "7. 구조체·공용체",
    "source": "2011 동계 계절 #34",
    "stemHtml": "다음 중 배열과 구조체의 설명으로 올바르지 않은 것은? (2점)",
    "choices": [
      "배열은 동일 자료형을 갖는 데이터의 묶음이다.",
      "구조체의 각 멤버가 차지하는 메모리의 크기는 동일하다.",
      "구조체는 서로 다른 자료형을 갖는 데이터의 묶음이다.",
      "구조체들의 묶음도 배열로 표시할 수 있다."
    ],
    "answer": 1,
    "explanationHtml": "구조체는 서로 다른 자료형의 멤버들을 묶을 수 있으므로 각 멤버가 차지하는 메모리 크기는 자료형에 따라 서로 다릅니다.", "explainDiagram": "c_struct_union"
      },
  {
    "id": "CP-165",
    "topic": "7. 구조체·공용체",
    "source": "2017-1 기말 #21",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (21~22) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>struct person{<br>    char x[20];<br>    char y[20];<br>};<br>void main(){<br>    struct person MAN[3]={{\"AAA\", \"BBB\"},{\"CCC\", \"DDD\"},<br>                         {\"EEE\", \"FFF\"}};<br>    printf(\"%s\", MAN[1].x); -----------------------㉠<br>    printf(\"%s\", MAN[2].y); -----------------------㉡<br>}</div>위에서 ㉠의 결과로 올바른 것은? (3점)",
    "choices": [
      "AAA",
      "BBB",
      "CCC",
      "DDD"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #21)"
  },
  {
    "id": "CP-166",
    "topic": "7. 구조체·공용체",
    "source": "2017-1 기말 #22",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (21~22) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>struct person{<br>    char x[20];<br>    char y[20];<br>};<br>void main(){<br>    struct person MAN[3]={{\"AAA\", \"BBB\"},{\"CCC\", \"DDD\"},<br>                         {\"EEE\", \"FFF\"}};<br>    printf(\"%s\", MAN[1].x); -----------------------㉠<br>    printf(\"%s\", MAN[2].y); -----------------------㉡<br>}</div>위에서 ㉡의 결과로 올바른 것은? (3점)",
    "choices": [
      "AAA",
      "DDD",
      "EEE",
      "FFF"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #22)"
  },
  {
    "id": "CP-167",
    "topic": "7. 구조체·공용체",
    "source": "2019-1 기말 #21",
    "stemHtml": "다음과 같은 구조체가 선언되어 있을 때 초기화 방법으로 알맞은 것은? (4점)<br><br>struct person{<br>    char name[8];<br>    int age;<br>    char gender;<br>};<br>struct person x;",
    "choices": [
      "person.x=\"홍길동\";",
      "x.gender='M';",
      "person x.name=\"홍길동\";",
      "struct x='M';"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #21)"
  },
  {
    "id": "CP-168",
    "topic": "7. 구조체·공용체",
    "source": "2019-1 기말 #22",
    "stemHtml": "다음과 같은 프로그램의 결과로 올바른 것은? (3점)<br><br>#include &lt;stdio.h&gt;<br>struct student {<br>    char name[10];<br>    int kor;<br>    int math;<br>};<br>void main() {<br>    struct student hs[4]={{\"KIM HG\",90,95},<br>                         {\"LEE SY\",85,90},<br>                         {\"PARK GS\",70,85},<br>                         {\"CHOI HJ\",95,75}};<br>    struct student *p;<br>    p=hs;<br>    p+=2;<br>    printf(\"%s %d %d\\n\",<br>           p-&gt;name, p-&gt;kor, p-&gt;math);<br>}",
    "choices": [
      "KIM HG 90 95",
      "LEE SY 85 90",
      "PARK GS 70 85",
      "CHOI HJ 95 75"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #22)"
  },
  {
    "id": "CP-169",
    "topic": "7. 구조체·공용체",
    "source": "2017-동계 계절 #35",
    "stemHtml": "다음과 같은 구조체가 선언되어 있을 때 초기화 방법으로 알맞은 것은? (2점)<br><br>struct person{<br>    char name[8];<br>    int age;<br>    char sex;<br>};<br>struct person x;",
    "choices": [
      "person x=\"홍길동\";",
      "x.name=\"홍길동\";",
      "person x.name=\"홍길동\";",
      "struct x=\"홍길동\";"
    ],
    "answer": 1,
    "explanationHtml": "구조체 변수 x의 멤버에 접근할 때는 도트 연산자(.)를 사용하여 x.name 형태로 참조합니다(실제 C 표준에서는 배열 멤버에 문자열 대입 시 strcpy()를 사용하지만, 보기 중 멤버 접근 구문이 올바른 것은 2번입니다)."
  },
  {
    "id": "CP-170",
    "topic": "7. 구조체·공용체",
    "source": "2017-동계 계절 #36",
    "stemHtml": "다음 중 구조체의 특성을 설명한 것으로 잘못된 것은? (3점)",
    "choices": [
      "struct 구조체 태그 {...} 구조체 변수의 형태를 갖는다.",
      "구조체는 같은 자료형의 모임을 다루는데 주로 사용된다.",
      "구조체내에 다른 구조체가 존재할 수 있다.",
      "포인터를 매개변수로 사용할 수 있다."
    ],
    "answer": 1,
    "explanationHtml": "같은 자료형의 모임을 다루는 것은 배열이며, 구조체는 서로 다른 자료형의 데이터를 하나의 단위로 묶어 다루는 데 사용됩니다."
  },
  {
    "id": "CP-171",
    "topic": "7. 구조체·공용체",
    "source": "2017-동계 계절 #37",
    "stemHtml": "다음은 구조체 포인터 연산자의 설명이다. pa가 구조체 포인터일 때 pa-&gt;name 이란 표현과 동일한 표현은? (3점)",
    "choices": [
      "pa.name",
      "*pa->name",
      ".pa->name",
      "(*pa).name"
    ],
    "answer": 3,
    "explanationHtml": "구조체 포인터 pa로 멤버에 접근하는 화살표 연산자 pa->name은 포인터를 역참조한 뒤 도트 연산자를 사용하는 (*pa).name과 동일합니다.", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-172",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2010-1 기말 #60 · 2013-1 기말 #60 · 2012-1 기말 #60",
    "stemHtml": "다음 중 기억 공간 할당 함수들에 대한 설명으로 잘못된 것은?  (2점)",
    "choices": [
      "malloc()함수는 가장 대표적인 기억공간 할당 표준함수이다.",
      "calloc()함수는 할당받은 기억 공간을 0으로 초기화한다.",
      "memset()함수는 기억 공간을 동적으로 할당 또는 해제하기위해 사용한다.",
      "realloc()함수는 새로운 영역에 기억공간을 재 할당을 하게 되면 기존의 기억공간에 있던 자료를 복사해 온다."
    ],
    "answer": 2,
    "explanationHtml": "memset() 함수는 이미 할당된 메모리 영역을 특정 값으로 초기화(채우기)하는 함수이며, 동적 할당이나 해제를 수행하지 않습니다."
  },
  {
    "id": "CP-173",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2014-1 기말 #2 · 2018-1 기말 #3 · 2017-동계 계절 #8",
    "stemHtml": "다음과 같은 프로그램의 실행결과로 올바른 것은? (3점)<br><br>#include&lt;stdio.h&gt;<br>#define SUM(x,y) x+y<br>void main(){<br>    int a;<br>    a=10*SUM(3, 4);<br>    printf(\"a=%d\", a);<br>}",
    "choices": [
      "10",
      "34",
      "45",
      "70"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #2)"
  },
  {
    "id": "CP-174",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011 동계 계절 #38 · 2011-1 기말 #58 · 2017-동계 계절 #38",
    "stemHtml": "다음과 같은 파일포인터가 있을 때 fopen() 함수의 사용이 올바른 것은? (3점)<br><br>FILE *fp;",
    "choices": [
      "fp=fopen(\"sample.dat\", \"w\");",
      "fopen(\"fp\", \"w\");",
      "fp=fopen(fp);",
      "fopen(\"r\", \"sample.dat\");"
    ],
    "answer": 0,
    "explanationHtml": "fopen() 함수는 첫 번째 인수로 파일명, 두 번째 인수로 사용 모드를 문자열로 전달하고 반환되는 파일 포인터를 fp에 대입하여 사용합니다.", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-175",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011-1 기말 #36 · 2016-1 기말 #1 · 2017-동계 계절 #1",
    "stemHtml": "다음 중 C 프로그램 완성과정의 순서로 올바른 것은? (2점)",
    "choices": [
      "코딩→실행→링킹→컴파일링",
      "코딩→링킹→실행→컴파일링",
      "코딩→컴파일링→링킹→실행",
      "코딩→컴파일링→실행→링킹"
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2011-1 기말 #36)"
  },
  {
    "id": "CP-176",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2012-1 기말 #36 · 2019-1 기말 #1",
    "stemHtml": "다음 중 원시 프로그램이 번역되어 실행될 때의 파일 확장자로서 올바른 것은? (2점)",
    "choices": [
      "example.exe",
      "example.obj",
      "example.doc",
      "example.c"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2012-1 기말 #36)", "explainDiagram": "c_heap_file"
      },
  {
    "id": "CP-177",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2014-1 기말 #1 · 2018-1 기말 #1",
    "stemHtml": "C 프로그램 작성 시 반드시 작성해야 하는 함수는? (2점)",
    "choices": [
      "scanf()",
      "printf()",
      "malloc()",
      "main()"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #1)"
  },
  {
    "id": "CP-178",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2014-1 기말 #7 · 2017-동계 계절 #23",
    "stemHtml": "다음 중 표준함수에 대한 설명으로 잘못된 것은? (2점)",
    "choices": [
      "표준함수의 원형은 헤더파일에 선언되어 있다.",
      "표준함수의 헤더파일을 #define 시켜야 한다.",
      "표준함수를 사용하기 위해서는 원형과 실체가 알려져야 한다.",
      "표준함수의 실체는 라이브러리 파일에 수록되어 있다."
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #7)"
  },
  {
    "id": "CP-179",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011 동계 계절 #39 · 2011-1 기말 #59",
    "stemHtml": "다음과 같은 fprintf()함수의 설명으로 올바른 것은? (3점)<br><br>fprintf(stdout, \"This is an example program!\");",
    "choices": [
      "이중 인용부호안의 문장을 모니터에 출력한다.",
      "stdout 이라는 텍스트 파일로 이중 인용부호안의 문장을 출력한다.",
      "파일포인터가 없으므로 이중 인용부호안의 문장이 어디에 출력되는지 알 수 없다.",
      "문법적으로 잘못되어 컴파일 에러가 발생한다."
    ],
    "answer": 0,
    "explanationHtml": "stdout은 표준 출력 장치(모니터)를 가리키는 미리 정의된 파일 포인터이므로, 해당 문장은 printf()와 동일하게 모니터에 출력됩니다."
  },
  {
    "id": "CP-180",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011-1 기말 #38 · 2017-동계 계절 #10",
    "stemHtml": "다음 중 매크로 정의가 올바르게 된 것은? (2점)",
    "choices": [
      "#include condition 1",
      "#define condition 1",
      "#include <condition 1>",
      "#define condition=1"
    ],
    "answer": 1,
    "explanationHtml": "매크로 상수는 #define 매크로명 치환값 형식으로 작성하며 등호(=)나 세미콜론(;)을 붙이지 않으므로 #define condition 1이 올바릅니다."
  },
  {
    "id": "CP-181",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2016-1 기말 #12 · 2017-동계 계절 #9",
    "stemHtml": "선행처리기(preprocessor)의 설명으로 올바르지 않은 것은? (3점)",
    "choices": [
      "반드시 #으로 시작해야 한다.",
      "명령문 끝에는 세미콜론(;)을 붙인다.",
      "한 줄에 하나의 명령만 쓴다.",
      "선행처리 문자열이 한 줄을 넘어설 때는 \\를 사용한다."
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #12)"
  },
  {
    "id": "CP-182",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2016-1 기말 #23 · 2019-1 기말 #23",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (23∼24) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>#include &lt;stdlib.h&gt;<br>void main() {<br>    FILE ㉠ ;<br>    int c;<br>    if((fp= ㉡ (\"oldname.dat\", \"rb\")) == NULL){<br>        exit(1);<br>    }<br>    while((c=fgetc(fp)) != EOF)<br>        fprintf(stdout, \"%c\", c);<br>    fclose(fp);<br>}</div>위에서 빈칸 ㉠에 들어갈 내용으로 올바른 것은? (4점)",
    "choices": [
      "*fp",
      "fopen",
      "stdin",
      "EOF"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #23)"
  },
  {
    "id": "CP-183",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2016-1 기말 #24 · 2019-1 기말 #24",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (23∼24) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>#include &lt;stdlib.h&gt;<br>void main() {<br>    FILE ㉠ ;<br>    int c;<br>    if((fp= ㉡ (\"oldname.dat\", \"rb\")) == NULL){<br>        exit(1);<br>    }<br>    while((c=fgetc(fp)) != EOF)<br>        fprintf(stdout, \"%c\", c);<br>    fclose(fp);<br>}</div>위에서 빈칸 ㉡에 들어갈 내용으로 올바른 것은? (4점)",
    "choices": [
      "fclose",
      "fopen",
      "fscanf",
      "stdio"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2016-1 기말 #24)"
  },
  {
    "id": "CP-184",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2010-1 기말 #59",
    "stemHtml": "다음 중 C언어에서 사용되는 입․출력장치 파일포인터가 아닌 것은? (3점)",
    "choices": [
      "stdin",
      "stdout",
      "stdio",
      "stderr"
    ],
    "answer": 2,
    "explanationHtml": "C언어의 표준 입출력 파일 포인터는 stdin(표준 입력), stdout(표준 출력), stderr(표준 오류)이며, stdio는 파일 포인터가 아닙니다.", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-189",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2014-1 기말 #23",
    "stemHtml": "위에서 빈칸 ㉠에 들어갈 내용으로 올바른 것은? (4점)",
    "choices": [
      "*fp",
      "fopen",
      "fprintf",
      "feof"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #23)"
  },
  {
    "id": "CP-190",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2014-1 기말 #24",
    "stemHtml": "위에서 빈칸 ㉡에 들어갈 내용으로 올바른 것은? (4점)",
    "choices": [
      "fp",
      "fopen",
      "fscanf",
      "file"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #24)"
  },
  {
    "id": "CP-191",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2014-1 기말 #25",
    "stemHtml": "다음 중 힙(heap)에 대한 설명으로 올바르지 않는 것은? (2점)",
    "choices": [
      "힙의 공간할당은 memset() 등의 함수로 할당받을 수 있다.",
      "할당받은 힙 공간은 사용이 끝나면 자동으로 해제되지 않는다.",
      "메모리 동적할당을 위해 프로그래머가 사용하는 영역이다.",
      "프로그램 실행 중에 필요한 만큼의 공간을 할당받을 때 사용되는 메모리 영역이다."
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2014-1 기말 #25)"
  },
  {
    "id": "CP-192",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011 동계 계절 #1",
    "stemHtml": "다음 중 원시 프로그램이 번역되어 실행될 때의 파일 확장자로서 올바른 것은? (2점)",
    "choices": [
      "sample.c",
      "sample.obj",
      "sample.doc",
      "sample.exe"
    ],
    "answer": 3,
    "explanationHtml": "원시 파일(.c)을 컴파일하면 목적 파일(.obj)이 생성되고, 이를 링크하여 실행 가능한 파일로 만들면 확장자가 .exe가 됩니다.", "explainDiagram": "c_heap_file"
      },
  {
    "id": "CP-193",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011 동계 계절 #14",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (12～16) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;<br>#define condition 1 …………………………………………… ㉠<br>void display_line(void); ……………………………………… ㉡<br>void main(){ ………………………………………………… ㉢<br>    display_line(); …………………………………………… ㉣<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line*/ …………………………………… ㉤<br>void display_line(void){ …………………………………… ㉥<br>    int counter; ……………………………………………… ㉦<br>    for(counter=0; counter&lt;20; counter++) ………………… ㉧<br>        printf(\"*\");<br>}</div>위에서 선행처리기는 어디인가? (2점)",
    "choices": [
      "㉠",
      "㉣",
      "㉥",
      "㉦"
    ],
    "answer": 0,
    "explanationHtml": "선행처리기(전처리기) 지시어는 #으로 시작하며, 보기 중 이에 해당하는 부분은 ㉠(#define condition 1)입니다."
  },
  {
    "id": "CP-194",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011 동계 계절 #23",
    "stemHtml": "다음은 표준 함수와 해당되는 헤더 파일을 나타내었다. 올바르지 않은 것은? (3점)",
    "choices": [
      "stdio.h→ fprintf(), fopen()",
      "string.h→ strcat(), strlen()",
      "math.h→ rand(), gsort()",
      "ctype.h→ isalpha(), isdigit()"
    ],
    "answer": 2,
    "explanationHtml": "rand()와 qsort()(보기 오타 gsort)는 math.h가 아니라 표준 유틸리티 헤더 파일인 stdlib.h에 선언된 함수입니다.", "explainDiagram": "c_heap_file"
      },
  {
    "id": "CP-195",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011 동계 계절 #40",
    "stemHtml": "다음 중 랜덤 파일의 입․출력함수로 사용되는 함수만으로 이루어진 것은? (3점)",
    "choices": [
      "fopen(), fclose()",
      "fread(), fwrite()",
      "free(), feof()",
      "getc(), putc()"
    ],
    "answer": 1,
    "explanationHtml": "랜덤 파일(이진 파일)에서 블록 단위로 레코드를 읽고 쓰는 입출력 함수는 fread()와 fwrite()입니다.", "explainDiagram": "c_heap_file"
      },
  {
    "id": "CP-196",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011-1 기말 #41",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (39～41) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt; ‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉠<br>void display_line(void); ‥‥‥‥‥‥‥‥‥‥‥ ㉡<br>void main(){ ‥‥‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉢<br>    display_line(); ‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉣<br>    printf(\"\\n This is an Example program!\\n\");<br>    display_line();<br>}<br>/* print asterisk line*/ ‥‥‥‥‥‥‥‥‥‥ ㉤<br>void display_line(void){ ‥‥‥‥‥‥‥‥‥ ㉥<br>    int couner; ‥‥‥‥‥‥‥‥‥‥‥‥‥‥ ㉦<br>    for(counter=0; counter&lt;20; counter++) ‥‥ ㉧<br>        printf(\"*\");<br>}</div>위에서 선행처리기는 어디인가? (2점)",
    "choices": [
      "㉠",
      "㉣",
      "㉥",
      "㉦"
    ],
    "answer": 0,
    "explanationHtml": "선행처리기(전처리기)는 #으로 시작하는 지시문으로, 보기 중 ㉠(#include<stdio.h>)이 이에 해당합니다."
  },
  {
    "id": "CP-197",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2011-1 기말 #60",
    "stemHtml": "다음의 프로그램은 문자열 배열에 보관된 자료를 '*'를 이용하여 삭제하려고 한다. 이를 위해 □에 들어갈 함수로 적당한 것은? (4점)<br><br>#include&lt;stdio.h&gt;<br>#include&lt;mem.h&gt;<br>#include&lt;string.h&gt;<br>void main(){<br>    char s[]=\"1234567890\";<br>    □<br>}",
    "choices": [
      "strcpy()",
      "memset()",
      "memcmp()",
      "realloc()"
    ],
    "answer": 1,
    "explanationHtml": "메모리 영역의 내용을 특정 문자('*')로 채워 덮어쓰는 데 적합한 함수는 memset()입니다."
  },
  {
    "id": "CP-198",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2015-1 기말 #12",
    "stemHtml": "다음 중 배열과 포인터에 대한 설명으로 올바르지 않은 것은? (4점)",
    "choices": [
      "배열과 포인터는 서로 호환적이다.",
      "배열이름은 포인터로서 포인터 상수이다.",
      "배열과 포인터는 모두 기억 공간을 동적으로 활용한다.",
      "포인터는 배열에 비해 기억 공간의 활용이 보다 효율적이다."
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #12)", "explainDiagram": "c_pointer_arith"
      },
  {
    "id": "CP-199",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2015-1 기말 #23",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (23～24) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>#include &lt;stdlib.h&gt;<br>void main() {<br>    FILE *fp;<br>    int c;<br>    if((fp=fopen(\"oldname.dat\", \"rb\")) == NULL){<br>        ( ㉠ )<br>    }<br>    while((c=fgetc(fp)) != EOF)<br>        fprintf( ( ㉡ ) ,\"%c\", c);<br>    fclose(fp);<br>}</div>위에서 빈칸 ㉠에 들어갈 내용으로 적당한 것은? (2점)",
    "choices": [
      "switch(1);",
      "continue(1);",
      "break(1);",
      "exit(1);"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #23)"
  },
  {
    "id": "CP-200",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2015-1 기말 #24",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (23～24) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>#include &lt;stdlib.h&gt;<br>void main() {<br>    FILE *fp;<br>    int c;<br>    if((fp=fopen(\"oldname.dat\", \"rb\")) == NULL){<br>        ( ㉠ )<br>    }<br>    while((c=fgetc(fp)) != EOF)<br>        fprintf( ( ㉡ ) ,\"%c\", c);<br>    fclose(fp);<br>}</div>위에서 빈칸 ㉡에 들어갈 내용으로 적당한 것은? (2점)",
    "choices": [
      "stdout",
      "stdin",
      "stderr",
      "stdio"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #24)"
  },
  {
    "id": "CP-201",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2015-1 기말 #25",
    "stemHtml": "다음의 기억 공간 할당 함수들에 대한 설명으로 틀린 것은? (4점)",
    "choices": [
      "malloc()함수는 가장 대표적인 기억공간 할당 표준함수이다.",
      "calloc()함수는 할당받은 기억 공간을 0으로 초기화한다.",
      "memset()함수는 기억 공간을 동적으로 할당 또는 해제하기 위해 사용한다.",
      "realloc()함수는 새로운 영역에 기억공간을 재 할당을 하게 되면 기존의 기억공간에 있던 자료를 복사해 온다."
    ],
    "answer": 2,
    "explanationHtml": "공식 정답표 검증 완료 (2015-1 기말 #25)"
  },
  {
    "id": "CP-203",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2017-1 기말 #9",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (7~11) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include&lt;stdio.h&gt;                            ········· ㉠<br>void display_line(void);                     ········· ㉡<br>void main() {                                ········· ㉢<br>    display_line();                          ········· ㉣<br>    printf(\"\\n This is an Example program!\\n\"); ······ ㉤<br>    display_line();<br>}<br>/* print asterisk line*/                     ········· ㉥<br>void display_line(void){                     ········· ㉦<br>    int couner;                              ········· ㉧<br>    for(counter=0; counter&lt;20; counter++)    ········· ㉨<br>        printf(\"*\");                         ········· ㉩<br>}</div>위에서 선행처리기는 어느 부분인가? (2점)",
    "choices": [
      "㉠",
      "㉡",
      "㉣",
      "㉥"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #9)"
  },
  {
    "id": "CP-204",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2017-1 기말 #14",
    "stemHtml": "다음 중 표준함수에 대한 설명으로 올바르지 않은 것은? (4점)",
    "choices": [
      "표준함수의 원형은 헤더파일에 선언되어 있다.",
      "표준함수의 실체는 라이브러리 파일에 수록되어 있다.",
      "표준함수를 사용하기 위해서는 원형과 실체가 알려져 있어야 한다.",
      "표준함수를 사용하기 위해서는 표준함수의 헤더파일을 #define 시켜야 한다."
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #14)"
  },
  {
    "id": "CP-205",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2017-1 기말 #23",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (23~24) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>#include &lt;stdlib.h&gt;<br>void main() {<br>    FILE *fp;<br>    int c;<br>    if((fp= ㉠ (\"oldname.dat\", \"rb\")) == NULL){<br>        exit(1);<br>    }<br>    while((c=fgetc(fp)) != EOF)<br>        fprintf( ㉡ , \"%c\", c);<br>    fclose(fp);<br>}</div>위에서 빈칸 ㉠에 들어갈 내용으로 올바른 것은? (2점)",
    "choices": [
      "fcanf",
      "fopen",
      "fprintf",
      "malloc"
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #23)"
  },
  {
    "id": "CP-206",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2017-1 기말 #24",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (23~24) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>#include &lt;stdlib.h&gt;<br>void main() {<br>    FILE *fp;<br>    int c;<br>    if((fp= ㉠ (\"oldname.dat\", \"rb\")) == NULL){<br>        exit(1);<br>    }<br>    while((c=fgetc(fp)) != EOF)<br>        fprintf( ㉡ , \"%c\", c);<br>    fclose(fp);<br>}</div>위에서 빈칸 ㉡에 들어갈 내용으로 올바른 것은? (2점)",
    "choices": [
      "stdout",
      "stdin",
      "stderr",
      "stdio"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #24)"
  },
  {
    "id": "CP-207",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2017-1 기말 #25",
    "stemHtml": "다음 중 기억공간 힙(heap)에 대한 설명으로 잘못된 것은? (2점)",
    "choices": [
      "메모리 동적할당을 위해 프로그래머가 사용하는 영역이다.",
      "힙의 공간 할당은 memset()등의 함수로 할당받을 수 있다.",
      "할당받은 힙 공간은 사용이 끝나면 자동으로 해제되지 않는다.",
      "프로그램 실행 중에 필요한 만큼의 공간을 할당받을 때 사용되는 메모리 영역이다."
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2017-1 기말 #25)"
  },
  {
    "id": "CP-208",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2018-1 기말 #23",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (23~24) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>#include &lt;stdlib.h&gt;<br>void main() {<br>    FILE ㉠ ;<br>    int c;<br>    if((fp=fopen(\"oldname.dat\", \"rb\")) == NULL){<br>        exit(1);<br>    }<br>    while((c=fgetc(fp)) != EOF)<br>        fprintf(stdout, \"%c\", c);<br>    ㉡ ;<br>}</div>위에서 빈칸 ㉠에 들어갈 내용으로 올바른 것은? (4점)",
    "choices": [
      "*fscanf()",
      "oldname.dat",
      "stdin",
      "*fp"
    ],
    "answer": 3,
    "explanationHtml": "공식 정답표 검증 완료 (2018-1 기말 #23)"
  },
  {
    "id": "CP-209",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2018-1 기말 #24",
    "stemHtml": "<div class='code-snippet' style='margin:0 0 0.7rem 0;font-size:0.85rem;'>※ (23~24) 다음과 같은 프로그램이 있을 때 물음에 답하시오.<br><br>#include &lt;stdio.h&gt;<br>#include &lt;stdlib.h&gt;<br>void main() {<br>    FILE ㉠ ;<br>    int c;<br>    if((fp=fopen(\"oldname.dat\", \"rb\")) == NULL){<br>        exit(1);<br>    }<br>    while((c=fgetc(fp)) != EOF)<br>        fprintf(stdout, \"%c\", c);<br>    ㉡ ;<br>}</div>위에서 빈칸 ㉡에 들어갈 내용으로 올바른 것은? (4점)",
    "choices": [
      "fclose(fp)",
      "fopen(fp)",
      "END",
      "stderr"
    ],
    "answer": 0,
    "explanationHtml": "공식 정답표 검증 완료 (2018-1 기말 #24)"
  },
  {
    "id": "CP-211",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2019-1 기말 #25",
    "stemHtml": "다음 기억공간 할당함수들에 대한 설명으로 잘못된 것은? (2점)",
    "choices": [
      "malloc()함수는 가장 대표적인 기억공간 할당 표준함수이다.",
      "memset()함수는 기억 공간을 동적으로 할당 또는 해제하기 위해 사용한다.",
      "calloc()함수는 할당받은 기억 공간을 0으로 초기화한다.",
      "realloc()함수는 새로운 영역에 기억공간을 재할당을 하게 되면 기존의 기억공간에 있던 자료를 복사해 온다."
    ],
    "answer": 1,
    "explanationHtml": "공식 정답표 검증 완료 (2019-1 기말 #25)"
  },
  {
    "id": "CP-212",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2017-동계 계절 #4",
    "stemHtml": "다음 중 C 프로그램을 작성할 때 반드시 작성해야 하는 함수로 올바른 것은? (2점)",
    "choices": [
      "scanf()",
      "printf()",
      "malloc()",
      "main()"
    ],
    "answer": 3,
    "explanationHtml": "모든 C 프로그램은 main() 함수에서 실행이 시작되므로 반드시 하나의 main() 함수를 포함해야 합니다."
  },
  {
    "id": "CP-213",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2017-동계 계절 #39",
    "stemHtml": "다음 중 순차파일과 랜덤파일에 대한 설명으로 잘못된 것은? (3점)",
    "choices": [
      "랜덤파일은 순차파일에 비해 레코드 검색이 늦다.",
      "랜덤파일은 레코드의 길이가 일정하다.",
      "순차파일은 랜덤파일에 비해 기억공간이 절약된다.",
      "순차파일은 레코드의 길이가 일정하지 않다."
    ],
    "answer": 0,
    "explanationHtml": "랜덤파일은 레코드 길이가 일정해 원하는 위치로 직접 접근할 수 있으므로, 처음부터 차례로 읽는 순차파일에 비해 레코드 검색 속도가 빠릅니다.", "explainDiagram": "c_heap_file"
      },
  {
    "id": "CP-214",
    "topic": "8. 파일처리·동적메모리·선행처리기",
    "source": "2017-동계 계절 #40",
    "stemHtml": "다음 중 파일 입·출력함수만으로 이루어진 것은? (3점)",
    "choices": [
      "fopen(), fclose()",
      "fread(), ferror()",
      "fseek(), fputch()",
      "getc(), putc()"
    ],
    "answer": 3,
    "explanationHtml": "getc()와 putc()는 파일로부터 한 문자씩 읽고 쓰는 표준 파일 입출력 함수입니다. fopen()/fclose()는 파일 열기·닫기, ferror()는 오류 검사, fseek()는 위치 이동 함수입니다.", "explainDiagram": "c_heap_file"
      }
];
