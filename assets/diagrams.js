/* =========================================================
   전공 웹소설 도서관 — 핵심 수식(KaTeX) & 개념 도식(SVG) 엔진
   대상: math1, math2, math3, sim2, ml2 (접이식 study-box 상단 자동 삽입)
   ========================================================= */
(function () {
  "use strict";

  function svgBox(inner, w, h) {
    w = w || 380;
    h = h || 190;
    return (
      '<svg class="visual-svg" viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' +
      inner +
      "</svg>"
    );
  }

  var AIDS = {
    /* ===================== MATH 1 ===================== */
    "math1:14": {
      title: "단위원과 삼각함수 (cos θ, sin θ)",
      tex: "\\cos^2\\theta + \\sin^2\\theta = 1, \\quad \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}",
      svg: svgBox(
        '<line x1="40" y1="95" x2="340" y2="95" stroke="currentColor" opacity="0.3"/>' +
        '<line x1="190" y1="15" x2="190" y2="175" stroke="currentColor" opacity="0.3"/>' +
        '<circle cx="190" cy="95" r="68" fill="none" stroke="var(--accent)" stroke-width="2"/>' +
        '<line x1="190" y1="95" x2="246" y2="56" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<line x1="246" y1="56" x2="246" y2="95" stroke="#e05a6d" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="190" y1="95" x2="246" y2="95" stroke="#2563eb" stroke-width="2.5"/>' +
        '<circle cx="246" cy="56" r="4.5" fill="var(--accent)"/>' +
        '<text x="254" y="54" fill="currentColor" font-size="12" font-weight="700">(cos θ, sin θ)</text>' +
        '<text x="252" y="80" fill="#e05a6d" font-size="11" font-weight="700">sin θ</text>' +
        '<text x="206" y="112" fill="#2563eb" font-size="11" font-weight="700">cos θ</text>' +
        '<text x="206" y="86" fill="currentColor" font-size="11">θ</text>'
      )
    },
    "math1:25": {
      title: "할선에서 접선으로 — 도함수의 극한 정의",
      tex: "f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}",
      svg: svgBox(
        '<line x1="40" y1="160" x2="340" y2="160" stroke="currentColor" opacity="0.3"/>' +
        '<path d="M 60 150 Q 170 140 310 28" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<line x1="110" y1="145" x2="305" y2="45" stroke="#e05a6d" stroke-width="1.8" stroke-dasharray="5 4"/>' +
        '<line x1="85" y1="158" x2="265" y2="85" stroke="#0d9488" stroke-width="2.3"/>' +
        '<circle cx="155" cy="130" r="4.5" fill="#0d9488"/>' +
        '<circle cx="255" cy="70" r="4.5" fill="#e05a6d"/>' +
        '<text x="142" y="120" fill="#0d9488" font-size="11" font-weight="700">a (접선)</text>' +
        '<text x="258" y="64" fill="#e05a6d" font-size="11" font-weight="700">a+h (할선 → 접선)</text>'
      )
    },
    "math1:31": {
      title: "정적분의 넓이와 미적분학의 기본정리",
      tex: "\\int_a^b f(x)\\,dx = F(b) - F(a), \\quad \\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)",
      svg: svgBox(
        '<line x1="40" y1="155" x2="340" y2="155" stroke="currentColor" opacity="0.35"/>' +
        '<path d="M 90 155 L 90 110 Q 180 35 280 85 L 280 155 Z" fill="var(--accent)" opacity="0.18"/>' +
        '<path d="M 55 128 Q 175 28 320 96" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<line x1="90" y1="110" x2="90" y2="155" stroke="var(--accent)" stroke-dasharray="4 3"/>' +
        '<line x1="280" y1="85" x2="280" y2="155" stroke="var(--accent)" stroke-dasharray="4 3"/>' +
        '<text x="86" y="172" fill="currentColor" font-size="12" font-weight="700">a</text>' +
        '<text x="276" y="172" fill="currentColor" font-size="12" font-weight="700">b</text>' +
        '<text x="155" y="122" fill="var(--accent)" font-size="13" font-weight="800">넓이 = ∫ f(x) dx</text>'
      )
    },
    "math1:36": {
      title: "극좌표 이중적분과 면적소 r dr dθ",
      tex: "\\iint_D f(x, y)\\,dx\\,dy = \\iint_D f(r\\cos\\theta, r\\sin\\theta)\\,r\\,dr\\,d\\theta",
      svg: svgBox(
        '<line x1="60" y1="155" x2="320" y2="155" stroke="currentColor" opacity="0.3"/>' +
        '<line x1="120" y1="170" x2="120" y2="25" stroke="currentColor" opacity="0.3"/>' +
        '<path d="M 215 110 A 105 105 0 0 0 185 72 L 210 52 A 135 135 0 0 1 248 98 Z" fill="var(--accent)" opacity="0.28" stroke="var(--accent)" stroke-width="2"/>' +
        '<line x1="120" y1="155" x2="248" y2="98" stroke="currentColor" opacity="0.45" stroke-dasharray="3 3"/>' +
        '<line x1="120" y1="155" x2="210" y2="52" stroke="currentColor" opacity="0.45" stroke-dasharray="3 3"/>' +
        '<text x="235" y="70" fill="var(--accent)" font-size="12" font-weight="800">dA = r dr dθ</text>' +
        '<text x="160" y="138" fill="currentColor" font-size="11">r</text>' +
        '<text x="200" y="45" fill="currentColor" font-size="11">dr</text>'
      )
    },

    /* ===================== MATH 2 ===================== */
    "math2:3": {
      title: "극좌표 ↔ 직교좌표 변환과 atan2",
      tex: "x = r\\cos\\theta, \\quad y = r\\sin\\theta, \\quad r = \\sqrt{x^2+y^2}, \\quad \\theta = \\operatorname{atan2}(y, x)",
      svg: svgBox(
        '<line x1="50" y1="150" x2="330" y2="150" stroke="currentColor" opacity="0.3"/>' +
        '<line x1="110" y1="20" x2="110" y2="170" stroke="currentColor" opacity="0.3"/>' +
        '<line x1="110" y1="150" x2="265" y2="55" stroke="var(--accent)" stroke-width="2.6"/>' +
        '<line x1="265" y1="55" x2="265" y2="150" stroke="#e05a6d" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<circle cx="265" cy="55" r="4.5" fill="var(--accent)"/>' +
        '<text x="175" y="92" fill="var(--accent)" font-size="12" font-weight="800">r</text>' +
        '<text x="272" y="54" fill="currentColor" font-size="12" font-weight="700">(x, y)</text>' +
        '<text x="272" y="108" fill="#e05a6d" font-size="11">y = r sin θ</text>' +
        '<text x="165" y="166" fill="currentColor" font-size="11">x = r cos θ</text>'
      )
    },
    "math2:6": {
      title: "3D 외적 u × v — 법선벡터와 평행사변형 넓이",
      tex: "\\|u \\times v\\| = \\|u\\|\\,\\|v\\|\\sin\\theta, \\quad u \\times v = - (v \\times u)",
      svg: svgBox(
        '<polygon points="120,140 245,140 290,95 165,95" fill="var(--accent)" opacity="0.16" stroke="var(--accent)" stroke-width="1.5"/>' +
        '<line x1="120" y1="140" x2="245" y2="140" stroke="#2563eb" stroke-width="2.6"/>' +
        '<line x1="120" y1="140" x2="165" y2="95" stroke="#0d9488" stroke-width="2.6"/>' +
        '<line x1="120" y1="140" x2="120" y2="30" stroke="#e05a6d" stroke-width="3"/>' +
        '<polygon points="120,22 114,34 126,34" fill="#e05a6d"/>' +
        '<text x="130" y="40" fill="#e05a6d" font-size="12" font-weight="800">u × v (수직 법선)</text>' +
        '<text x="250" y="144" fill="#2563eb" font-size="12" font-weight="700">u</text>' +
        '<text x="168" y="90" fill="#0d9488" font-size="12" font-weight="700">v</text>' +
        '<text x="172" y="123" fill="var(--accent)" font-size="11" font-weight="700">넓이 = |u × v|</text>'
      )
    },
    "math2:13": {
      title: "수치 미분: 전진 차분 vs 중심 차분",
      tex: "f'(t) \\approx \\frac{f(t+\\Delta t) - f(t-\\Delta t)}{2\\Delta t} \\quad \\text{(중심 차분, 오차 } O(\\Delta t^2)\\text{)}",
      svg: svgBox(
        '<path d="M 55 155 Q 190 140 325 30" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<line x1="130" y1="142" x2="275" y2="62" stroke="#0d9488" stroke-width="2.4"/>' +
        '<line x1="190" y1="112" x2="295" y2="40" stroke="#e05a6d" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<circle cx="130" cy="136" r="4" fill="#0d9488"/>' +
        '<circle cx="195" cy="108" r="4.5" fill="var(--accent)"/>' +
        '<circle cx="260" cy="70" r="4" fill="#0d9488"/>' +
        '<text x="112" y="156" fill="currentColor" font-size="11">t-dt</text>' +
        '<text x="190" y="130" fill="var(--accent)" font-size="11" font-weight="700">t</text>' +
        '<text x="252" y="92" fill="currentColor" font-size="11">t+dt</text>' +
        '<text x="65" y="45" fill="#0d9488" font-size="11" font-weight="700">중심 차분 (접선과 거의 평행)</text>'
      )
    },
    "math2:20": {
      title: "등고선과 그래디언트 — 힘 F = -∇U",
      tex: "\\nabla U = \\left(\\frac{\\partial U}{\\partial x},\\; \\frac{\\partial U}{\\partial y}\\right), \\quad \\mathbf{F} = -\\nabla U",
      svg: svgBox(
        '<ellipse cx="190" cy="95" rx="115" ry="66" fill="none" stroke="currentColor" opacity="0.25" stroke-width="1.5"/>' +
        '<ellipse cx="190" cy="95" rx="76" ry="44" fill="none" stroke="currentColor" opacity="0.35" stroke-width="1.5"/>' +
        '<ellipse cx="190" cy="95" rx="38" ry="22" fill="none" stroke="currentColor" opacity="0.5" stroke-width="1.5"/>' +
        '<circle cx="190" cy="95" r="3.5" fill="var(--accent)"/>' +
        '<line x1="255" y1="68" x2="295" y2="46" stroke="#e05a6d" stroke-width="2.6"/>' +
        '<line x1="255" y1="68" x2="215" y2="90" stroke="#0d9488" stroke-width="2.6"/>' +
        '<text x="292" y="42" fill="#e05a6d" font-size="11" font-weight="800">+∇U (상승)</text>' +
        '<text x="148" y="88" fill="#0d9488" font-size="11" font-weight="800">F = -∇U</text>'
      )
    },
    "math2:24": {
      title: "푸리에 급수와 직교 함수 내적",
      tex: "b_n = 2\\int_0^1 f(t)\\sin(2\\pi n t)\\,dt, \\quad \\int_0^1 \\sin(2\\pi m t)\\sin(2\\pi n t)\\,dt = \\frac{1}{2}\\delta_{mn}",
      svg: svgBox(
        '<line x1="35" y1="95" x2="345" y2="95" stroke="currentColor" opacity="0.3"/>' +
        '<path d="M 35 95 Q 112 25 190 95 T 345 95" fill="none" stroke="#2563eb" stroke-width="2" opacity="0.55"/>' +
        '<path d="M 35 95 Q 60 65 86 95 T 138 95 T 190 95 T 242 95 T 294 95 T 345 95" fill="none" stroke="#e05a6d" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        '<text x="45" y="34" fill="#2563eb" font-size="11" font-weight="700">1배음 sin(2πt)</text>' +
        '<text x="210" y="34" fill="#e05a6d" font-size="11" font-weight="700">3배음 sin(6πt) → 직교 분해</text>'
      )
    },
    "math2:30": {
      title: "신경망 역전파(Backpropagation) 연쇄법칙",
      tex: "\\frac{\\partial C}{\\partial w} = \\underbrace{\\frac{\\partial C}{\\partial a}\\,\\sigma'(z)}_{\\delta}\\, a_{\\text{prev}}, \\quad \\delta_{\\text{hidden}} = (W^T \\delta_{\\text{out}}) \\odot \\sigma'(z_{\\text{hidden}})",
      svg: svgBox(
        '<rect x="28" y="72" width="64" height="44" rx="10" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<rect x="155" y="72" width="68" height="44" rx="10" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<rect x="286" y="72" width="66" height="44" rx="10" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="60" y="99" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">입력 a</text>' +
        '<text x="189" y="99" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">z→σ(z)</text>' +
        '<text x="319" y="99" text-anchor="middle" fill="#e05a6d" font-size="12" font-weight="700">손실 C</text>' +
        '<line x1="92" y1="84" x2="152" y2="84" stroke="#2563eb" stroke-width="2"/>' +
        '<line x1="223" y1="84" x2="283" y2="84" stroke="#2563eb" stroke-width="2"/>' +
        '<line x1="283" y1="106" x2="226" y2="106" stroke="#e05a6d" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="152" y1="106" x2="95" y2="106" stroke="#e05a6d" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<text x="190" y="50" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">순전파 (Forward) →</text>' +
        '<text x="190" y="146" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="700">← 역전파 (Backward: δ 전달)</text>'
      )
    },

    /* ===================== MATH 3 ===================== */
    "math3:4": {
      title: "L₁ 노름(마름모) vs L₂ 노름(원) & 일반화 내적",
      tex: "\\|x\\|_1 = \\sum_i |x_i|, \\quad \\|x\\|_2 = \\sqrt{\\sum_i x_i^2}, \\quad \\langle x, y \\rangle = x^T A y",
      svg: svgBox(
        '<line x1="40" y1="95" x2="170" y2="95" stroke="currentColor" opacity="0.3"/>' +
        '<line x1="105" y1="30" x2="105" y2="160" stroke="currentColor" opacity="0.3"/>' +
        '<polygon points="105,40 160,95 105,150 50,95" fill="#e05a6d" opacity="0.2" stroke="#e05a6d" stroke-width="2.2"/>' +
        '<text x="105" y="176" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">L₁ 단위공 (마름모)</text>' +
        '<line x1="210" y1="95" x2="340" y2="95" stroke="currentColor" opacity="0.3"/>' +
        '<line x1="275" y1="30" x2="275" y2="160" stroke="currentColor" opacity="0.3"/>' +
        '<circle cx="275" cy="95" r="55" fill="#2563eb" opacity="0.18" stroke="#2563eb" stroke-width="2.2"/>' +
        '<text x="275" y="176" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800">L₂ 단위공 (원)</text>'
      )
    },
    "math3:6": {
      title: "부분공간 직교정사영과 최소 오차 (e ⊥ U)",
      tex: "\\pi_U(x) = P_\\pi x, \\quad P_\\pi = B(B^T B)^{-1} B^T, \\quad (x - \\pi_U(x)) \\perp U",
      svg: svgBox(
        '<polygon points="60,148 255,148 315,105 120,105" fill="var(--accent)" opacity="0.16" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<line x1="110" y1="138" x2="215" y2="42" stroke="#2563eb" stroke-width="2.6"/>' +
        '<line x1="110" y1="138" x2="215" y2="128" stroke="#0d9488" stroke-width="2.6"/>' +
        '<line x1="215" y1="42" x2="215" y2="128" stroke="#e05a6d" stroke-width="2.2" stroke-dasharray="4 3"/>' +
        '<rect x="205" y="118" width="10" height="10" fill="none" stroke="#e05a6d" stroke-width="1.5"/>' +
        '<circle cx="215" cy="42" r="4" fill="#2563eb"/>' +
        '<circle cx="215" cy="128" r="4" fill="#0d9488"/>' +
        '<text x="224" y="44" fill="#2563eb" font-size="12" font-weight="800">x</text>' +
        '<text x="224" y="132" fill="#0d9488" font-size="12" font-weight="800">π(x)</text>' +
        '<text x="224" y="88" fill="#e05a6d" font-size="11" font-weight="700">오차 e ⊥ U</text>' +
        '<text x="72" y="142" fill="var(--accent)" font-size="11" font-weight="700">부분공간 U</text>'
      )
    },
    "math3:8": {
      title: "고유벡터 — 변환 후에도 방향이 불변인 축",
      tex: "A x = \\lambda x \\; (x \\neq 0), \\quad \\det(A - \\lambda I) = 0",
      svg: svgBox(
        '<line x1="45" y1="155" x2="335" y2="35" stroke="currentColor" opacity="0.25" stroke-dasharray="4 4"/>' +
        '<line x1="110" y1="128" x2="185" y2="97" stroke="#2563eb" stroke-width="3"/>' +
        '<line x1="110" y1="128" x2="285" y2="56" stroke="#e05a6d" stroke-width="2.5" stroke-dasharray="6 3"/>' +
        '<circle cx="185" cy="97" r="4" fill="#2563eb"/>' +
        '<circle cx="285" cy="56" r="4.5" fill="#e05a6d"/>' +
        '<text x="172" y="88" fill="#2563eb" font-size="12" font-weight="800">x</text>' +
        '<text x="268" y="45" fill="#e05a6d" font-size="12" font-weight="800">Ax = λx (방향 불변!)</text>'
      )
    },
    "math3:10": {
      title: "특잇값 분해(SVD)의 3단계 기하학 & 저랭크 근사",
      tex: "A = U \\Sigma V^T = \\sum_{i=1}^{r} \\sigma_i u_i v_i^T, \\quad \\hat{A}_k = \\sum_{i=1}^{k} \\sigma_i u_i v_i^T",
      svg: svgBox(
        '<circle cx="62" cy="95" r="32" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
        '<text x="62" y="145" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">입력 원</text>' +
        '<text x="115" y="88" fill="var(--accent)" font-size="11" font-weight="800">Vᵀ 회전 →</text>' +
        '<ellipse cx="190" cy="95" rx="44" ry="22" fill="#0d9488" opacity="0.16" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="190" y="145" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="700">Σ (σ₁, σ₂ 확대)</text>' +
        '<text x="252" y="88" fill="var(--accent)" font-size="11" font-weight="800">U 회전 →</text>' +
        '<ellipse cx="322" cy="95" rx="40" ry="20" transform="rotate(-30 322 95)" fill="#e05a6d" opacity="0.18" stroke="#e05a6d" stroke-width="2.2"/>' +
        '<text x="322" y="145" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="700">최종 타원</text>'
      )
    },
    "math3:15": {
      title: "다변량 가우시안 분포와 마할라노비스 거리",
      tex: "\\mathcal{N}(x\\mid\\mu,\\Sigma) = \\frac{1}{(2\\pi)^{D/2}|\\Sigma|^{1/2}}\\exp\\!\\left(-\\frac{1}{2}(x-\\mu)^T\\Sigma^{-1}(x-\\mu)\\right)",
      svg: svgBox(
        '<ellipse cx="190" cy="95" rx="108" ry="44" transform="rotate(-22 190 95)" fill="var(--accent)" opacity="0.10" stroke="var(--accent)" stroke-width="1.5"/>' +
        '<ellipse cx="190" cy="95" rx="70" ry="28" transform="rotate(-22 190 95)" fill="var(--accent)" opacity="0.16" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<ellipse cx="190" cy="95" rx="34" ry="14" transform="rotate(-22 190 95)" fill="var(--accent)" opacity="0.25" stroke="var(--accent)" stroke-width="2"/>' +
        '<circle cx="190" cy="95" r="4" fill="#e05a6d"/>' +
        '<text x="198" y="92" fill="#e05a6d" font-size="12" font-weight="800">μ</text>' +
        '<text x="190" y="172" text-anchor="middle" fill="currentColor" font-size="11">상관관계(Σ)에 따라 기울어진 타원 등고선</text>'
      )
    },
    "math3:18": {
      title: "라그랑주 승수법 — 등고선과 제약 곡선의 접점",
      tex: "\\mathcal{L}(x, \\lambda) = f(x) + \\sum_i \\lambda_i g_i(x), \\quad \\lambda_i \\ge 0, \\quad \\lambda_i g_i(x) = 0",
      svg: svgBox(
        '<circle cx="150" cy="100" r="65" fill="none" stroke="#2563eb" opacity="0.35" stroke-width="1.8"/>' +
        '<circle cx="150" cy="100" r="42" fill="none" stroke="#2563eb" opacity="0.65" stroke-width="2"/>' +
        '<line x1="175" y1="25" x2="290" y2="165" stroke="#e05a6d" stroke-width="2.5"/>' +
        '<circle cx="200" cy="56" r="5" fill="#0d9488"/>' +
        '<text x="210" y="54" fill="#0d9488" font-size="12" font-weight="800">x* (∇f ∥ ∇g 접점)</text>' +
        '<text x="262" y="152" fill="#e05a6d" font-size="11" font-weight="700">제약 g(x)=0</text>' +
        '<text x="115" y="104" fill="#2563eb" font-size="11" font-weight="700">f(x) 등고선</text>'
      )
    },
    "math3:21": {
      title: "선형회귀의 정규방정식과 직교정사영 해석",
      tex: "\\theta_{\\text{ML}} = (\\Phi^T \\Phi)^{-1} \\Phi^T y, \\quad \\hat{y} = \\Phi\\theta_{\\text{ML}} = \\Phi(\\Phi^T\\Phi)^{-1}\\Phi^T y",
      svg: svgBox(
        '<polygon points="55,148 265,148 320,108 110,108" fill="#0d9488" opacity="0.16" stroke="#0d9488" stroke-width="1.8"/>' +
        '<line x1="100" y1="138" x2="215" y2="38" stroke="#2563eb" stroke-width="2.6"/>' +
        '<line x1="100" y1="138" x2="215" y2="128" stroke="#0d9488" stroke-width="2.8"/>' +
        '<line x1="215" y1="38" x2="215" y2="128" stroke="#e05a6d" stroke-width="2.2" stroke-dasharray="4 3"/>' +
        '<text x="223" y="42" fill="#2563eb" font-size="12" font-weight="800">관측 y</text>' +
        '<text x="223" y="132" fill="#0d9488" font-size="12" font-weight="800">예측 ŷ = Φθ</text>' +
        '<text x="224" y="88" fill="#e05a6d" font-size="11" font-weight="700">잔차 e ⊥ span(Φ)</text>'
      )
    },
    "math3:22": {
      title: "베이지안 선형회귀 — 데이터 구간별 불확실성 띠",
      tex: "p(y_* \\mid x_*, \\mathcal{D}) = \\mathcal{N}\\!\\left(\\phi(x_*)^T m_N,\\; \\phi(x_*)^T S_N \\phi(x_*) + \\sigma^2\\right)",
      svg: svgBox(
        '<path d="M 35 140 Q 115 95 190 92 Q 265 90 345 40 L 345 115 Q 265 112 190 110 Q 115 115 35 168 Z" fill="var(--accent)" opacity="0.18"/>' +
        '<path d="M 35 154 Q 115 105 190 101 Q 265 101 345 78" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<circle cx="135" cy="105" r="4" fill="#e05a6d"/><circle cx="170" cy="99" r="4" fill="#e05a6d"/>' +
        '<circle cx="205" cy="103" r="4" fill="#e05a6d"/><circle cx="238" cy="100" r="4" fill="#e05a6d"/>' +
        '<text x="185" y="134" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="700">데이터 밀집 (불확실성 좁음)</text>' +
        '<text x="305" y="34" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">미탐사 (넓음)</text>'
      )
    },
    "math3:23": {
      title: "주성분분석(PCA) — 최대분산 축 b₁과 재구성 오차",
      tex: "S b_1 = \\lambda_1 b_1, \\quad \\text{최소 재구성 오차} = \\sum_{j=M+1}^{D} \\lambda_j",
      svg: svgBox(
        '<ellipse cx="190" cy="95" rx="110" ry="38" transform="rotate(-24 190 95)" fill="var(--accent)" opacity="0.12" stroke="var(--accent)" stroke-dasharray="4 3"/>' +
        '<line x1="85" y1="142" x2="295" y2="48" stroke="#e05a6d" stroke-width="2.8"/>' +
        '<line x1="170" y1="50" x2="210" y2="140" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="275" y="42" fill="#e05a6d" font-size="12" font-weight="800">제1주성분 b₁ (λ₁ 최대)</text>' +
        '<text x="215" y="148" fill="#2563eb" font-size="11" font-weight="700">제2주성분 b₂ (직교)</text>'
      )
    },
    "math3:25": {
      title: "가우시안 혼합 모델(GMM)과 책임도 r_nk",
      tex: "p(x\\mid\\theta) = \\sum_{k=1}^{K} \\pi_k \\mathcal{N}(x\\mid\\mu_k,\\Sigma_k), \\quad r_{nk} = \\frac{\\pi_k \\mathcal{N}(x_n\\mid\\mu_k,\\Sigma_k)}{\\sum_j \\pi_j \\mathcal{N}(x_n\\mid\\mu_j,\\Sigma_j)}",
      svg: svgBox(
        '<line x1="30" y1="152" x2="350" y2="152" stroke="currentColor" opacity="0.35"/>' +
        '<path d="M 35 152 Q 105 30 175 152" fill="#2563eb" opacity="0.18" stroke="#2563eb" stroke-width="2"/>' +
        '<path d="M 125 152 Q 195 55 265 152" fill="#e05a6d" opacity="0.18" stroke="#e05a6d" stroke-width="2"/>' +
        '<path d="M 205 152 Q 275 40 345 152" fill="#0d9488" opacity="0.18" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="105" y="168" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">봉우리 1 (π₁)</text>' +
        '<text x="195" y="168" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="700">봉우리 2 (π₂)</text>' +
        '<text x="275" y="168" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="700">봉우리 3 (π₃)</text>'
      )
    },
    "math3:27": {
      title: "SVM 분리 초평면과 최대 마진 (2 / ‖w‖₂)",
      tex: "\\min_{w, b} \\frac{1}{2}\\|w\\|_2^2 \\quad \\text{s.t. } y_n(w^T x_n + b) \\ge 1, \\quad \\text{마진 폭} = \\frac{2}{\\|w\\|_2}",
      svg: svgBox(
        '<line x1="125" y1="165" x2="255" y2="25" stroke="var(--accent)" stroke-width="2.8"/>' +
        '<line x1="85" y1="165" x2="215" y2="25" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 4"/>' +
        '<line x1="165" y1="165" x2="295" y2="25" stroke="#e05a6d" stroke-width="1.8" stroke-dasharray="5 4"/>' +
        '<circle cx="150" cy="95" r="6" fill="none" stroke="#2563eb" stroke-width="2.2"/><circle cx="150" cy="95" r="3" fill="#2563eb"/>' +
        '<circle cx="230" cy="95" r="6" fill="none" stroke="#e05a6d" stroke-width="2.2"/><circle cx="230" cy="95" r="3" fill="#e05a6d"/>' +
        '<circle cx="95" cy="70" r="3.5" fill="#2563eb"/><circle cx="285" cy="115" r="3.5" fill="#e05a6d"/>' +
        '<text x="190" y="178" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">최대 마진 폭 = 2 / ‖w‖₂ (이중원 = 서포트 벡터)</text>'
      )
    },
    "math3:29": {
      title: "커널 트릭 — 2D 비선형 동심원 → 3D 선형 초평면",
      tex: "k(x, y) = \\langle \\phi(x), \\phi(y) \\rangle, \\quad k_{\\text{RBF}}(x, y) = \\exp\\!\\left(-\\frac{\\|x-y\\|_2^2}{2\\sigma^2}\\right)",
      svg: svgBox(
        '<circle cx="92" cy="95" r="52" fill="none" stroke="#e05a6d" stroke-width="2.2" stroke-dasharray="5 4"/>' +
        '<circle cx="92" cy="95" r="20" fill="#2563eb" opacity="0.25" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="92" y="168" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">2D 분리 불가</text>' +
        '<text x="182" y="98" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">φ(x) →</text>' +
        '<path d="M 225 45 Q 290 175 355 45" fill="none" stroke="currentColor" opacity="0.45" stroke-width="2"/>' +
        '<line x1="215" y1="98" x2="365" y2="98" stroke="var(--accent)" stroke-width="2.6"/>' +
        '<circle cx="290" cy="126" r="4.5" fill="#2563eb"/><circle cx="250" cy="68" r="4.5" fill="#e05a6d"/><circle cx="330" cy="68" r="4.5" fill="#e05a6d"/>' +
        '<text x="290" y="168" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">3D 평면 한 방에 분리!</text>'
      )
    },

    /* ===================== SIM 2 ===================== */
    "sim2:4": {
      title: "몬테카를로 적분 — 사분원 무작위 점 면적 추정",
      tex: "\\frac{\\text{원 내부 점 수}}{\\text{전체 점 수}} \\approx \\frac{\\pi r^2 / 4}{r^2} = \\frac{\\pi}{4} \\implies \\pi \\approx 4 \\cdot \\frac{N_{\\text{in}}}{N}",
      svg: svgBox(
        '<rect x="115" y="25" width="130" height="130" fill="var(--surface-alt)" stroke="currentColor" opacity="0.5" stroke-width="1.8"/>' +
        '<path d="M 115 25 A 130 130 0 0 1 245 155 L 115 155 Z" fill="var(--accent)" opacity="0.2" stroke="var(--accent)" stroke-width="2"/>' +
        '<circle cx="145" cy="125" r="3" fill="#0d9488"/><circle cx="175" cy="95" r="3" fill="#0d9488"/>' +
        '<circle cx="135" cy="65" r="3" fill="#0d9488"/><circle cx="195" cy="130" r="3" fill="#0d9488"/>' +
        '<circle cx="225" cy="52" r="3" fill="#e05a6d"/><circle cx="232" cy="78" r="3" fill="#e05a6d"/>' +
        '<text x="180" y="176" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">무작위 표본 비율로 넓이·확률 추정</text>'
      )
    },
    "sim2:5": {
      title: "M/M/1 단일 창구 대기행렬 & 리틀의 법칙",
      tex: "\\rho = \\frac{\\lambda}{\\mu} < 1, \\quad L = \\lambda W, \\quad L = \\frac{\\rho}{1 - \\rho}",
      svg: svgBox(
        '<text x="48" y="82" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800">도착률 λ</text>' +
        '<line x1="25" y1="95" x2="88" y2="95" stroke="#2563eb" stroke-width="2.4"/>' +
        '<rect x="92" y="70" width="108" height="50" rx="8" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="146" y="100" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">대기열 (Queue)</text>' +
        '<line x1="200" y1="95" x2="232" y2="95" stroke="currentColor" stroke-width="2"/>' +
        '<circle cx="262" cy="95" r="28" fill="#0d9488" opacity="0.2" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="262" y="99" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">서버 μ</text>' +
        '<line x1="290" y1="95" x2="348" y2="95" stroke="#0d9488" stroke-width="2.4"/>' +
        '<text x="325" y="82" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="700">이탈</text>'
      )
    },
    "sim2:19": {
      title: "선형 합동법(LCG) 난수 생성기",
      tex: "X_{n+1} = (a X_n + c) \\bmod m, \\quad U_n = \\frac{X_n}{m} \\in [0, 1)",
      svg: svgBox(
        '<rect x="35" y="68" width="76" height="48" rx="10" fill="var(--surface-alt)" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="73" y="97" text-anchor="middle" fill="#2563eb" font-size="12" font-weight="800">시드 X₀</text>' +
        '<line x1="111" y1="92" x2="148" y2="92" stroke="currentColor" stroke-width="2"/>' +
        '<rect x="150" y="62" width="110" height="60" rx="10" fill="var(--accent)" opacity="0.16" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="205" y="88" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">(aX + c) mod m</text>' +
        '<text x="205" y="106" text-anchor="middle" fill="currentColor" font-size="10">최대 주기 ≤ m</text>' +
        '<line x1="260" y1="92" x2="294" y2="92" stroke="currentColor" stroke-width="2"/>' +
        '<rect x="296" y="68" width="56" height="48" rx="10" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="324" y="97" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="800">Uₙ</text>'
      )
    },
    "sim2:20": {
      title: "카이제곱(χ²) 적합도 검정과 기각역",
      tex: "\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i}, \\quad \\text{자유도 } df = k - 1",
      svg: svgBox(
        '<line x1="35" y1="150" x2="345" y2="150" stroke="currentColor" opacity="0.35"/>' +
        '<path d="M 40 150 Q 95 25 170 110 T 335 148" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<path d="M 255 135 Q 295 145 335 148 L 335 150 L 255 150 Z" fill="#e05a6d" opacity="0.35"/>' +
        '<line x1="255" y1="75" x2="255" y2="150" stroke="#e05a6d" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<text x="296" y="128" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">기각역 α</text>' +
        '<text x="145" y="168" text-anchor="middle" fill="currentColor" font-size="11">임계값 초과 시 귀무가설 기각</text>'
      )
    },
    "sim2:22": {
      title: "역변환 샘플링 (Inverse Transform Sampling)",
      tex: "u \\sim \\text{Uniform}(0, 1) \\implies x = F^{-1}(u) = -\\frac{1}{\\lambda}\\ln(1 - u)",
      svg: svgBox(
        '<line x1="55" y1="152" x2="330" y2="152" stroke="currentColor" opacity="0.35"/>' +
        '<line x1="55" y1="25" x2="55" y2="152" stroke="currentColor" opacity="0.35"/>' +
        '<path d="M 55 152 Q 115 55 320 35" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<line x1="55" y1="78" x2="152" y2="78" stroke="#e05a6d" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<line x1="152" y1="78" x2="152" y2="152" stroke="#0d9488" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<circle cx="152" cy="78" r="4.5" fill="var(--accent)"/>' +
        '<text x="38" y="82" fill="#e05a6d" font-size="12" font-weight="800">u</text>' +
        '<text x="140" y="169" fill="#0d9488" font-size="11" font-weight="800">x = F⁻¹(u)</text>' +
        '<text x="248" y="54" fill="var(--accent)" font-size="11" font-weight="700">CDF F(x)</text>'
      )
    },

    /* ===================== ML 2 ===================== */
    "ml2:2": {
      title: "편향-분산 트레이드오프와 과적합 U자 곡선",
      tex: "\\mathbb{E}\\left[(y - \\hat{f}(x))^2\\right] = \\text{Bias}^2 + \\text{Variance} + \\sigma^2",
      svg: svgBox(
        '<line x1="45" y1="155" x2="340" y2="155" stroke="currentColor" opacity="0.35"/>' +
        '<line x1="45" y1="25" x2="45" y2="155" stroke="currentColor" opacity="0.35"/>' +
        '<path d="M 60 55 Q 170 135 325 142" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/>' +
        '<path d="M 60 50 Q 185 155 325 45" fill="none" stroke="#e05a6d" stroke-width="2.6"/>' +
        '<line x1="190" y1="30" x2="190" y2="155" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<text x="275" y="135" fill="#2563eb" font-size="11" font-weight="700">훈련 오차</text>' +
        '<text x="280" y="42" fill="#e05a6d" font-size="11" font-weight="800">검증 오차 (과적합↑)</text>' +
        '<text x="190" y="172" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">최적 복잡도</text>'
      )
    },
    "ml2:5": {
      title: "로지스틱 시그모이드 함수 & 교차 엔트로피",
      tex: "\\sigma(z) = \\frac{1}{1 + e^{-z}}, \\quad \\mathcal{L} = -\\big[y\\ln p + (1-y)\\ln(1-p)\\big]",
      svg: svgBox(
        '<line x1="40" y1="150" x2="340" y2="150" stroke="currentColor" opacity="0.3"/>' +
        '<line x1="190" y1="25" x2="190" y2="160" stroke="currentColor" opacity="0.3"/>' +
        '<line x1="40" y1="40" x2="340" y2="40" stroke="currentColor" opacity="0.2" stroke-dasharray="4 4"/>' +
        '<path d="M 45 148 C 145 148 160 95 190 95 C 220 95 235 42 335 42" fill="none" stroke="var(--accent)" stroke-width="2.8"/>' +
        '<circle cx="190" cy="95" r="4.5" fill="#e05a6d"/>' +
        '<text x="198" y="102" fill="#e05a6d" font-size="11" font-weight="800">(0, 0.5)</text>' +
        '<text x="310" y="34" fill="currentColor" font-size="11">p → 1</text>'
      )
    },
    "ml2:8": {
      title: "이진 엔트로피 H(p)와 의사결정나무 불순도",
      tex: "H(p) = -p\\log_2 p - (1-p)\\log_2(1-p), \\quad IG = H(\\text{부모}) - \\sum \\frac{N_j}{N}H(\\text{자식}_j)",
      svg: svgBox(
        '<line x1="50" y1="150" x2="330" y2="150" stroke="currentColor" opacity="0.35"/>' +
        '<path d="M 65 150 Q 190 -45 315 150" fill="var(--accent)" opacity="0.16" stroke="var(--accent)" stroke-width="2.6"/>' +
        '<circle cx="190" cy="52" r="4.5" fill="#e05a6d"/>' +
        '<text x="190" y="38" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">p = 0.5 (최대 혼란 H = 1)</text>' +
        '<text x="65" y="168" text-anchor="middle" fill="currentColor" font-size="11">p=0 (순수)</text>' +
        '<text x="315" y="168" text-anchor="middle" fill="currentColor" font-size="11">p=1 (순수)</text>'
      )
    },
    "ml2:10": {
      title: "SVM 최대 마진과 서포트 벡터",
      tex: "\\max \\frac{2}{\\|w\\|_2} \\iff \\min \\frac{1}{2}\\|w\\|_2^2 \\quad \\text{s.t. } y_i(w^T x_i + b) \\ge 1",
      svg: svgBox(
        '<line x1="125" y1="165" x2="255" y2="25" stroke="var(--accent)" stroke-width="2.8"/>' +
        '<line x1="85" y1="165" x2="215" y2="25" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 4"/>' +
        '<line x1="165" y1="165" x2="295" y2="25" stroke="#e05a6d" stroke-width="1.8" stroke-dasharray="5 4"/>' +
        '<circle cx="150" cy="95" r="6" fill="none" stroke="#2563eb" stroke-width="2.2"/><circle cx="150" cy="95" r="3" fill="#2563eb"/>' +
        '<circle cx="230" cy="95" r="6" fill="none" stroke="#e05a6d" stroke-width="2.2"/><circle cx="230" cy="95" r="3" fill="#e05a6d"/>' +
        '<text x="190" y="178" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">마진 최대화 초평면 & 서포트 벡터</text>'
      )
    },
    "ml2:12": {
      title: "ReLU 활성화 함수 — 기울기 소실 탈출",
      tex: "\\operatorname{ReLU}(z) = \\max(0, z), \\quad \\operatorname{ReLU}'(z) = \\begin{cases} 1 & (z > 0) \\\\ 0 & (z < 0) \\end{cases}",
      svg: svgBox(
        '<line x1="45" y1="135" x2="335" y2="135" stroke="currentColor" opacity="0.3"/>' +
        '<line x1="190" y1="25" x2="190" y2="160" stroke="currentColor" opacity="0.3"/>' +
        '<polyline points="55,135 190,135 315,35" fill="none" stroke="#0d9488" stroke-width="3"/>' +
        '<text x="265" y="55" fill="#0d9488" font-size="12" font-weight="800">기울기 = 1 유지!</text>' +
        '<text x="115" y="122" fill="currentColor" font-size="11">z ≤ 0 → 0</text>'
      )
    },
    "ml2:21": {
      title: "트랜스포머 Scaled Dot-Product Attention",
      tex: "\\operatorname{Attention}(Q, K, V) = \\operatorname{softmax}\\!\\left(\\frac{Q K^T}{\\sqrt{d_k}}\\right) V",
      svg: svgBox(
        '<rect x="26" y="42" width="54" height="32" rx="8" fill="var(--surface-alt)" stroke="#2563eb" stroke-width="2"/><text x="53" y="63" text-anchor="middle" fill="#2563eb" font-size="12" font-weight="800">Q, K</text>' +
        '<line x1="80" y1="58" x2="112" y2="58" stroke="currentColor" stroke-width="2"/>' +
        '<rect x="114" y="38" width="90" height="40" rx="8" fill="var(--accent)" opacity="0.16" stroke="var(--accent)" stroke-width="2"/><text x="159" y="63" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">QKᵀ / √d_k</text>' +
        '<line x1="204" y1="58" x2="232" y2="58" stroke="currentColor" stroke-width="2"/>' +
        '<rect x="234" y="38" width="66" height="40" rx="8" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="2"/><text x="267" y="63" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">softmax</text>' +
        '<rect x="234" y="114" width="66" height="34" rx="8" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/><text x="267" y="136" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="800">× V</text>' +
        '<line x1="267" y1="78" x2="267" y2="112" stroke="currentColor" stroke-width="2"/>' +
        '<text x="148" y="136" text-anchor="middle" fill="currentColor" font-size="11">유사도 가중치로 Value 혼합</text>'
      )
    },
    "ml2:24": {
      title: "강화학습 에이전트-환경 루프 & 벨만 최적 방정식",
      tex: "Q^*(s, a) = \\mathbb{E}\\!\\left[r + \\gamma \\max_{a'} Q^*(s', a')\\right]",
      svg: svgBox(
        '<rect x="42" y="66" width="96" height="54" rx="12" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<text x="90" y="98" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">에이전트</text>' +
        '<rect x="242" y="66" width="96" height="54" rx="12" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="290" y="98" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="800">환경 (Env)</text>' +
        '<path d="M 138 78 Q 190 38 242 78" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
        '<text x="190" y="48" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800">행동 a →</text>' +
        '<path d="M 242 108 Q 190 152 138 108" fill="none" stroke="#e05a6d" stroke-width="2.2"/>' +
        '<text x="190" y="152" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">← 상태 s\', 보상 r</text>'
      )
    },
    "ds2:6": {
      title: "원형 큐 (Circular Queue) 모듈러 순환 구조",
      tex: "\\text{next} = (\\text{idx} + 1) \\bmod M,\\quad \\text{Full}: (\\text{rear}+1)\\bmod M = \\text{front}",
      svg: svgBox(
        '<circle cx="190" cy="96" r="62" fill="none" stroke="var(--border)" stroke-width="22"/>' +
        '<circle cx="190" cy="96" r="62" fill="none" stroke="var(--accent)" stroke-width="22" stroke-dasharray="195 200" stroke-dashoffset="-40" opacity="0.55"/>' +
        '<circle cx="190" cy="96" r="51" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<text x="190" y="92" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">Circular Queue</text>' +
        '<text x="190" y="109" text-anchor="middle" fill="var(--muted)" font-size="10">최대 M - 1개 저장</text>' +
        '<text x="278" y="64" fill="#2563eb" font-size="11" font-weight="800">front (삭제)</text>' +
        '<text x="270" y="142" fill="#e05a6d" font-size="11" font-weight="800">rear (삽입)</text>' +
        '<text x="58" y="96" fill="var(--muted)" font-size="10" font-weight="700">빈 1칸 (구분)</text>'
      )
    },
    "ds2:10": {
      title: "이중 연결 리스트 (Doubly Linked List) 양방향 링크",
      tex: "X.\\text{prev} = A,\\; X.\\text{next} = C,\\; C.\\text{prev} = X,\\; A.\\text{next} = X",
      svg: svgBox(
        '<rect x="26" y="72" width="84" height="44" rx="8" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="68" y="99" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">prev | A | next</text>' +
        '<rect x="148" y="72" width="84" height="44" rx="8" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<text x="190" y="99" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">prev | X | next</text>' +
        '<rect x="270" y="72" width="84" height="44" rx="8" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="312" y="99" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">prev | C | next</text>' +
        '<path d="M 110 84 L 146 84" stroke="#2563eb" stroke-width="2.2"/><path d="M 146 104 L 110 104" stroke="#e05a6d" stroke-width="2.2"/>' +
        '<path d="M 232 84 L 268 84" stroke="#2563eb" stroke-width="2.2"/><path d="M 268 104 L 232 104" stroke="#e05a6d" stroke-width="2.2"/>' +
        '<text x="190" y="148" text-anchor="middle" fill="var(--muted)" font-size="11" font-weight="700">파랑: next →  |  빨강: ← prev  (위치 알면 O(1) 삽입·삭제)</text>'
      )
    },
    "ds2:14": {
      title: "스레드 이진 트리 (Threaded Binary Tree) 중위 후속자 실",
      tex: "\\text{NULL 링크 } (n + 1)\\text{개 재활용} \\implies \\text{스택 없이 } O(1)\\text{ 공간, } O(n)\\text{ 중위 순회}",
      svg: svgBox(
        '<circle cx="190" cy="40" r="18" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="190" y="45" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">A</text>' +
        '<circle cx="120" cy="96" r="18" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="120" y="101" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">B</text>' +
        '<circle cx="260" cy="96" r="18" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="260" y="101" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">C</text>' +
        '<circle cx="76" cy="150" r="17" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="76" y="155" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">D</text>' +
        '<circle cx="164" cy="150" r="17" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="164" y="155" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">E</text>' +
        '<line x1="176" y1="52" x2="134" y2="84" stroke="var(--text)" stroke-width="1.8"/>' +
        '<line x1="204" y1="52" x2="246" y2="84" stroke="var(--text)" stroke-width="1.8"/>' +
        '<line x1="108" y1="110" x2="88" y2="136" stroke="var(--text)" stroke-width="1.8"/>' +
        '<line x1="132" y1="110" x2="152" y2="136" stroke="var(--text)" stroke-width="1.8"/>' +
        '<path d="M 92 145 Q 112 132 118 114" fill="none" stroke="#e05a6d" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<path d="M 176 138 Q 192 98 190 58" fill="none" stroke="#e05a6d" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<text x="292" y="155" text-anchor="middle" fill="#e05a6d" font-size="10" font-weight="800">점선: 중위 후속자 스레드</text>'
      )
    },
    "ds2:15": {
      title: "최대 힙 (Max Heap) 완전 이진 트리 & 1-based 배열 인덱스",
      tex: "\\text{parent}(i)=\\lfloor i/2 \\rfloor,\\; \\text{left}(i)=2i,\\; \\text{right}(i)=2i+1",
      svg: svgBox(
        '<circle cx="190" cy="36" r="18" fill="var(--accent)" opacity="0.22" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<text x="190" y="41" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">95</text>' +
        '<circle cx="122" cy="88" r="17" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="122" y="93" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">75</text>' +
        '<circle cx="258" cy="88" r="17" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="258" y="93" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">90</text>' +
        '<circle cx="88" cy="138" r="15" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.8"/>' +
        '<text x="88" y="143" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">40</text>' +
        '<circle cx="156" cy="138" r="15" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.8"/>' +
        '<text x="156" y="143" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">60</text>' +
        '<circle cx="224" cy="138" r="15" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.8"/>' +
        '<text x="224" y="143" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">50</text>' +
        '<circle cx="292" cy="138" r="15" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.8"/>' +
        '<text x="292" y="143" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">80</text>' +
        '<line x1="176" y1="48" x2="136" y2="76" stroke="var(--text)" stroke-width="1.6"/>' +
        '<line x1="204" y1="48" x2="244" y2="76" stroke="var(--text)" stroke-width="1.6"/>' +
        '<line x1="112" y1="102" x2="96" y2="124" stroke="var(--text)" stroke-width="1.6"/>' +
        '<line x1="132" y1="102" x2="148" y2="124" stroke="var(--text)" stroke-width="1.6"/>' +
        '<line x1="248" y1="102" x2="232" y2="124" stroke="var(--text)" stroke-width="1.6"/>' +
        '<line x1="268" y1="102" x2="284" y2="124" stroke="var(--text)" stroke-width="1.6"/>' +
        '<text x="190" y="176" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">H[1..7] = [ 95, 75, 90, 40, 60, 50, 80 ]</text>'
      )
    },
    "ds2:20": {
      title: "AVL 트리 LL 불균형(BF=+2) → 단순 우회전 복구",
      tex: "BF(v) = h(v_L) - h(v_R) \\in \\{-1, 0, +1\\},\\quad h < 1.44\\log_2(n+2)",
      svg: svgBox(
        '<circle cx="106" cy="40" r="16" fill="#e05a6d" opacity="0.22" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="106" y="45" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">30</text>' +
        '<circle cx="72" cy="92" r="16" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="72" y="97" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="800">20</text>' +
        '<circle cx="38" cy="144" r="16" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="38" y="149" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="800">10</text>' +
        '<line x1="96" y1="53" x2="82" y2="79" stroke="var(--text)" stroke-width="1.8"/>' +
        '<line x1="62" y1="105" x2="48" y2="131" stroke="var(--text)" stroke-width="1.8"/>' +
        '<text x="136" y="44" fill="#e05a6d" font-size="10" font-weight="800">BF=+2</text>' +
        '<path d="M 164 92 L 214 92" stroke="#2563eb" stroke-width="2.5"/>' +
        '<text x="189" y="82" text-anchor="middle" fill="#2563eb" font-size="10.5" font-weight="800">우회전 →</text>' +
        '<circle cx="286" cy="60" r="17" fill="#0d9488" opacity="0.22" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="286" y="65" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="800">20</text>' +
        '<circle cx="244" cy="124" r="16" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="244" y="129" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="800">10</text>' +
        '<circle cx="328" cy="124" r="16" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="328" y="129" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="800">30</text>' +
        '<line x1="274" y1="74" x2="254" y2="110" stroke="var(--text)" stroke-width="1.8"/>' +
        '<line x1="298" y1="74" x2="318" y2="110" stroke="var(--text)" stroke-width="1.8"/>' +
        '<text x="286" y="162" text-anchor="middle" fill="#0d9488" font-size="10.5" font-weight="800">모든 노드 BF = 0 (중위 순회 보존)</text>'
      )
    },
    "ds2:22": {
      title: "B-트리 오버플로 중앙값 승진 분할 (Split)",
      tex: "\\text{최소 키} = \\lceil m/2 \\rceil - 1,\\quad \\text{최대 키} = m - 1,\\quad h = O(\\log_m n)",
      svg: svgBox(
        '<rect x="34" y="68" width="114" height="40" rx="8" fill="#e05a6d" opacity="0.18" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="91" y="93" text-anchor="middle" fill="#e05a6d" font-size="12" font-weight="800">10 | 20 | 30</text>' +
        '<text x="91" y="128" text-anchor="middle" fill="#e05a6d" font-size="10" font-weight="700">Overflow (m=3)</text>' +
        '<path d="M 158 88 L 204 88" stroke="#2563eb" stroke-width="2.4"/>' +
        '<text x="181" y="78" text-anchor="middle" fill="#2563eb" font-size="10.5" font-weight="800">Split →</text>' +
        '<rect x="256" y="34" width="60" height="34" rx="7" fill="#0d9488" opacity="0.22" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="286" y="56" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="800">20</text>' +
        '<rect x="216" y="112" width="56" height="34" rx="7" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="244" y="134" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">10</text>' +
        '<rect x="300" y="112" width="56" height="34" rx="7" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="328" y="134" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">30</text>' +
        '<line x1="274" y1="68" x2="248" y2="112" stroke="var(--text)" stroke-width="1.8"/>' +
        '<line x1="298" y1="68" x2="324" y2="112" stroke="var(--text)" stroke-width="1.8"/>'
      )
    },
    "ds2:26": {
      title: "그래프 탐색: DFS(깊이·스택) vs BFS(너비·큐 최단경로)",
      tex: "\\text{인접 리스트}: O(|V| + |E|),\\quad \\text{인접 행렬}: O(|V|^2)",
      svg: svgBox(
        '<rect x="28" y="30" width="144" height="128" rx="12" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="100" y="54" text-anchor="middle" fill="#e05a6d" font-size="12" font-weight="800">DFS (깊이 우선)</text>' +
        '<text x="100" y="76" text-anchor="middle" fill="var(--text)" font-size="11">스택 / 재귀 · 백트래킹</text>' +
        '<text x="100" y="102" text-anchor="middle" fill="var(--muted)" font-size="10.5">0 → 1 → 3 → 4 → 2</text>' +
        '<text x="100" y="132" text-anchor="middle" fill="#e05a6d" font-size="10.5" font-weight="700">연결 요소 · 사이클 판별</text>' +
        '<rect x="208" y="30" width="144" height="128" rx="12" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="280" y="54" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="800">BFS (너비 우선)</text>' +
        '<text x="280" y="76" text-anchor="middle" fill="var(--text)" font-size="11">큐(FIFO) · 동심원 확장</text>' +
        '<text x="280" y="102" text-anchor="middle" fill="var(--muted)" font-size="10.5">0 → (1, 2) → (3, 4)</text>' +
        '<text x="280" y="132" text-anchor="middle" fill="#0d9488" font-size="10.5" font-weight="700">무가중치 최단 경로 보장!</text>'
      )
    },
    "ds2:28": {
      title: "다익스트라 간선 완화(Relaxation) & 플로이드-워셜 DP",
      tex: "\\text{dist}[v] = \\min(\\text{dist}[v],\\; \\text{dist}[u] + w(u,v)),\\quad O((|V|+|E|)\\log |V|)",
      svg: svgBox(
        '<circle cx="62" cy="96" r="18" fill="var(--accent)" opacity="0.22" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<text x="62" y="101" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">0</text>' +
        '<circle cx="176" cy="48" r="18" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="176" y="53" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">1</text>' +
        '<circle cx="176" cy="144" r="18" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="176" y="149" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="800">2</text>' +
        '<circle cx="308" cy="96" r="18" fill="#0d9488" opacity="0.22" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="308" y="101" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="800">3</text>' +
        '<line x1="78" y1="88" x2="158" y2="54" stroke="#0d9488" stroke-width="2.6"/>' +
        '<text x="114" y="62" fill="#0d9488" font-size="11" font-weight="800">2</text>' +
        '<line x1="78" y1="104" x2="158" y2="138" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        '<text x="114" y="138" fill="var(--muted)" font-size="10.5">5</text>' +
        '<line x1="176" y1="66" x2="176" y2="126" stroke="#0d9488" stroke-width="2.6"/>' +
        '<text x="190" y="100" fill="#0d9488" font-size="11" font-weight="800">1</text>' +
        '<line x1="194" y1="54" x2="290" y2="88" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        '<text x="246" y="62" fill="var(--muted)" font-size="10.5">4</text>' +
        '<line x1="194" y1="138" x2="290" y2="104" stroke="#0d9488" stroke-width="2.6"/>' +
        '<text x="246" y="138" fill="#0d9488" font-size="11" font-weight="800">1</text>' +
        '<text x="190" y="178" text-anchor="middle" fill="#0d9488" font-size="10.5" font-weight="800">최단 경로: 0 → 1 → 2 → 3 (총 비용 4)</text>'
      )
    },
    "dp:2": {
      title: "전략 패턴 (Strategy) — Context ↔ Strategy 인터페이스 위임",
      tex: "\\text{Context} \\xrightarrow{\\text{HAS-A}} \\text{Strategy} \\leftarrow \\{\\text{JetFly},\\; \\text{GlideFly},\\; \\text{NoFly}\\}",
      svg: svgBox(
        '<rect x="26" y="64" width="110" height="58" rx="10" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<text x="81" y="88" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">Context</text>' +
        '<text x="81" y="106" text-anchor="middle" fill="var(--muted)" font-size="10">Sentinel</text>' +
        '<path d="M 136 93 L 182 93" stroke="#2563eb" stroke-width="2.4"/>' +
        '<text x="159" y="84" text-anchor="middle" fill="#2563eb" font-size="9.5" font-weight="800">HAS-A</text>' +
        '<rect x="184" y="24" width="150" height="42" rx="8" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="259" y="50" text-anchor="middle" fill="#0d9488" font-size="11.5" font-weight="800">&laquo;interface&raquo; FlyStrategy</text>' +
        '<rect x="172" y="114" width="84" height="38" rx="7" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.8"/>' +
        '<text x="214" y="138" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">JetFly</text>' +
        '<rect x="268" y="114" width="84" height="38" rx="7" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1.8"/>' +
        '<text x="310" y="138" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">GlideFly</text>' +
        '<line x1="214" y1="114" x2="245" y2="66" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        '<line x1="310" y1="114" x2="275" y2="66" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 3"/>'
      )
    },
    "dp:3": {
      title: "옵저버 패턴 (Observer) — 1:N 느슨한 결합 통지",
      tex: "\\text{Subject} \\xrightarrow{\\text{notifyObservers()}} \\{\\text{Observer}_1,\\; \\text{Observer}_2,\\; \\dots,\\; \\text{Observer}_n\\}",
      svg: svgBox(
        '<rect x="26" y="64" width="118" height="58" rx="10" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<text x="85" y="88" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">Subject</text>' +
        '<text x="85" y="106" text-anchor="middle" fill="var(--muted)" font-size="10">WeatherTower</text>' +
        '<rect x="228" y="22" width="124" height="36" rx="8" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="290" y="45" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">Observer #1 (Pull)</text>' +
        '<rect x="228" y="74" width="124" height="36" rx="8" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="290" y="97" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">Observer #2 (Pull)</text>' +
        '<rect x="228" y="126" width="124" height="36" rx="8" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="290" y="149" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">Observer #3 (Pull)</text>' +
        '<line x1="144" y1="84" x2="226" y2="40" stroke="#2563eb" stroke-width="2"/>' +
        '<line x1="144" y1="93" x2="226" y2="92" stroke="#2563eb" stroke-width="2"/>' +
        '<line x1="144" y1="102" x2="226" y2="144" stroke="#2563eb" stroke-width="2"/>'
      )
    },
    "dp:4": {
      title: "데코레이터 패턴 (Decorator) — 동심원 양파 껍질 래핑",
      tex: "\\text{cost} = \\text{Whip}(\\text{Mocha}(\\text{DarkRoast})) = 200 + 50 + 30 = 280",
      svg: svgBox(
        '<rect x="34" y="18" width="312" height="152" rx="18" fill="#e05a6d" opacity="0.12" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="190" y="38" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">WhipDecorator (+30)</text>' +
        '<rect x="74" y="48" width="232" height="106" rx="14" fill="#2563eb" opacity="0.14" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="190" y="68" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800">MochaDecorator (+50)</text>' +
        '<rect x="118" y="80" width="144" height="58" rx="10" fill="#0d9488" opacity="0.22" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="190" y="106" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="800">DarkRoast (200)</text>' +
        '<text x="190" y="124" text-anchor="middle" fill="var(--muted)" font-size="10">모두 동일 Beverage 타입</text>'
      )
    },
    "dp:7": {
      title: "추상 팩토리 (Abstract Factory) — 제품군 일관성 보장",
      tex: "\\text{NorthPartFactory} \\implies \\{\\text{FrostArmor},\\; \\text{ColdEngine},\\; \\text{BlizzardSensor}\\}",
      svg: svgBox(
        '<rect x="26" y="66" width="110" height="54" rx="10" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<text x="81" y="90" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="800">PartFactory</text>' +
        '<text x="81" y="106" text-anchor="middle" fill="var(--muted)" font-size="10">Abstract Factory</text>' +
        '<rect x="182" y="24" width="170" height="60" rx="10" fill="var(--surface-alt)" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="267" y="46" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800">NorthPartFactory</text>' +
        '<text x="267" y="66" text-anchor="middle" fill="var(--muted)" font-size="10">FrostArmor + ColdEngine</text>' +
        '<rect x="182" y="104" width="170" height="60" rx="10" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="267" y="126" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">SouthPartFactory</text>' +
        '<text x="267" y="146" text-anchor="middle" fill="var(--muted)" font-size="10">MagmaArmor + HeatEngine</text>' +
        '<line x1="136" y1="84" x2="180" y2="54" stroke="#2563eb" stroke-width="2"/>' +
        '<line x1="136" y1="102" x2="180" y2="134" stroke="#e05a6d" stroke-width="2"/>'
      )
    },
    "dp:11": {
      title: "어댑터 패턴 (Adapter) — 호환 불가 인터페이스 번역",
      tex: "\\text{Client} \\xrightarrow{\\text{supply\\_power()}} \\text{Adapter} \\xrightarrow{\\text{send\\_old\\_current(220)}} \\text{Adaptee}",
      svg: svgBox(
        '<rect x="20" y="66" width="84" height="52" rx="9" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="62" y="96" text-anchor="middle" fill="var(--text)" font-size="11.5" font-weight="800">Client</text>' +
        '<rect x="140" y="60" width="100" height="64" rx="10" fill="#0d9488" opacity="0.2" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="190" y="88" text-anchor="middle" fill="#0d9488" font-size="12" font-weight="800">Adapter</text>' +
        '<text x="190" y="106" text-anchor="middle" fill="var(--muted)" font-size="9.5">인터페이스 번역</text>' +
        '<rect x="276" y="66" width="84" height="52" rx="9" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="318" y="96" text-anchor="middle" fill="#e05a6d" font-size="11.5" font-weight="800">Adaptee</text>' +
        '<path d="M 104 92 L 138 92" stroke="#2563eb" stroke-width="2.4"/>' +
        '<path d="M 240 92 L 274 92" stroke="#e05a6d" stroke-width="2.4"/>'
      )
    },
    "dp:13": {
      title: "컴포지트 패턴 (Composite) — 부분-전체 트리 동일 취급",
      tex: "\\text{Composite.getValue()} = \\sum_{c \\in \\text{children}} c.\\text{getValue()}",
      svg: svgBox(
        '<rect x="130" y="20" width="120" height="36" rx="8" fill="var(--accent)" opacity="0.2" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="190" y="43" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="800">GalleryRoom (Root)</text>' +
        '<rect x="40" y="92" width="106" height="34" rx="8" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="93" y="114" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">Artifact (Leaf)</text>' +
        '<rect x="226" y="92" width="124" height="34" rx="8" fill="var(--surface-alt)" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="288" y="114" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800">SubRoom (Composite)</text>' +
        '<rect x="236" y="146" width="104" height="30" rx="7" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="1.8"/>' +
        '<text x="288" y="166" text-anchor="middle" fill="#0d9488" font-size="10.5" font-weight="700">Artifact (Leaf)</text>' +
        '<line x1="162" y1="56" x2="102" y2="92" stroke="var(--text)" stroke-width="1.8"/>' +
        '<line x1="218" y1="56" x2="278" y2="92" stroke="var(--text)" stroke-width="1.8"/>' +
        '<line x1="288" y1="126" x2="288" y2="146" stroke="var(--text)" stroke-width="1.8"/>'
      )
    },
    "dp:20": {
      title: "상태 패턴 (State) — 유한 상태 기계(FSM) 자동 전이",
      tex: "\\text{Empty} \\xrightarrow{\\text{load()}} \\text{Loaded} \\xrightarrow{\\text{fire()}} \\text{Overheated} \\xrightarrow{\\text{cool()}} \\text{Empty}",
      svg: svgBox(
        '<circle cx="76" cy="96" r="34" fill="var(--surface-alt)" stroke="#2563eb" stroke-width="2.2"/>' +
        '<text x="76" y="100" text-anchor="middle" fill="#2563eb" font-size="11.5" font-weight="800">Empty</text>' +
        '<circle cx="190" cy="48" r="34" fill="#0d9488" opacity="0.2" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="190" y="52" text-anchor="middle" fill="#0d9488" font-size="11.5" font-weight="800">Loaded</text>' +
        '<circle cx="304" cy="96" r="36" fill="#e05a6d" opacity="0.18" stroke="#e05a6d" stroke-width="2.2"/>' +
        '<text x="304" y="100" text-anchor="middle" fill="#e05a6d" font-size="10.5" font-weight="800">Overheated</text>' +
        '<path d="M 106 78 L 156 58" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="122" y="58" fill="#0d9488" font-size="10" font-weight="800">load()</text>' +
        '<path d="M 224 58 L 270 78" stroke="#e05a6d" stroke-width="2.2"/>' +
        '<text x="256" y="58" fill="#e05a6d" font-size="10" font-weight="800">fire()</text>' +
        '<path d="M 272 116 Q 190 162 108 116" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
        '<text x="190" y="156" text-anchor="middle" fill="#2563eb" font-size="10.5" font-weight="800">← cool()</text>'
      )
    },
    "dp:24": {
      title: "MVC 아키텍처 — 옵저버 + 전략 + 컴포지트 삼각 편대",
      tex: "\\text{MVC} = \\text{Observer}(\\text{Model}\\to\\text{View}) + \\text{Strategy}(\\text{View}\\to\\text{Controller}) + \\text{Composite}(\\text{View})",
      svg: svgBox(
        '<rect x="134" y="18" width="112" height="44" rx="10" fill="var(--accent)" opacity="0.2" stroke="var(--accent)" stroke-width="2.2"/>' +
        '<text x="190" y="45" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">Model (Subject)</text>' +
        '<rect x="26" y="122" width="126" height="46" rx="10" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="89" y="143" text-anchor="middle" fill="#0d9488" font-size="11.5" font-weight="800">View (Observer)</text>' +
        '<text x="89" y="159" text-anchor="middle" fill="var(--muted)" font-size="9.5">Composite UI</text>' +
        '<rect x="228" y="122" width="126" height="46" rx="10" fill="var(--surface-alt)" stroke="#2563eb" stroke-width="2.2"/>' +
        '<text x="291" y="143" text-anchor="middle" fill="#2563eb" font-size="11.5" font-weight="800">Controller</text>' +
        '<text x="291" y="159" text-anchor="middle" fill="var(--muted)" font-size="9.5">Strategy 객체</text>' +
        '<line x1="158" y1="62" x2="104" y2="122" stroke="#0d9488" stroke-width="2.2"/>' +
        '<text x="104" y="88" fill="#0d9488" font-size="10" font-weight="800">notify</text>' +
        '<line x1="152" y1="145" x2="226" y2="145" stroke="#2563eb" stroke-width="2.2"/>' +
        '<text x="189" y="138" text-anchor="middle" fill="#2563eb" font-size="10" font-weight="800">입력 위임 →</text>' +
        '<line x1="276" y1="122" x2="222" y2="62" stroke="#e05a6d" stroke-width="2.2"/>' +
        '<text x="276" y="88" fill="#e05a6d" font-size="10" font-weight="800">상태 변경</text>'
      )
    },

    /* ===================== PL 2 (프로그래밍 언어론 신작) ===================== */
    "pl2:2": {
      title: "컴파일 vs 순수 인터프리터 vs 하이브리드(VM + JIT)",
      tex: "\\text{Source} \\xrightarrow{\\text{Compiler}} \\text{Bytecode} \\xrightarrow{\\text{VM / JIT}} \\text{Native Execution}",
      svg: svgBox(
        '<rect x="14" y="18" width="90" height="36" rx="8" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="59" y="40" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">컴파일 (AOT)</text>' +
        '<line x1="104" y1="36" x2="148" y2="36" stroke="var(--accent)" stroke-width="2"/>' +
        '<rect x="150" y="18" width="92" height="36" rx="8" fill="var(--accent)" opacity="0.16" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<text x="196" y="40" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">기계어 (최고 속도)</text>' +
        '<rect x="14" y="76" width="90" height="36" rx="8" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="59" y="98" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">순수 인터프리터</text>' +
        '<line x1="104" y1="94" x2="148" y2="94" stroke="#0d9488" stroke-width="2"/>' +
        '<rect x="150" y="76" width="212" height="36" rx="8" fill="#0d9488" opacity="0.14" stroke="#0d9488" stroke-width="1.8"/>' +
        '<text x="256" y="98" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">한 줄씩 즉시 해석 (디버깅 용이 · 느림)</text>' +
        '<rect x="14" y="134" width="90" height="36" rx="8" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="59" y="156" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">하이브리드+JIT</text>' +
        '<line x1="104" y1="152" x2="132" y2="152" stroke="#e05a6d" stroke-width="2"/>' +
        '<rect x="134" y="134" width="88" height="36" rx="8" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="1.8"/>' +
        '<text x="178" y="156" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">바이트코드(IR)</text>' +
        '<line x1="222" y1="152" x2="250" y2="152" stroke="#e05a6d" stroke-width="2"/>' +
        '<rect x="252" y="134" width="110" height="36" rx="8" fill="#e05a6d" opacity="0.16" stroke="#e05a6d" stroke-width="1.8"/>' +
        '<text x="307" y="156" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">VM + 핫스팟 JIT</text>'
      )
    },
    "pl2:4": {
      title: "모호한 문법의 두 갈래 파스 트리 (10 + 5 * 2)",
      tex: "E \\to E + T \\mid T, \\quad T \\to T \\times F \\mid F \\;\\;(\\text{곱셈을 더 깊은 계층에 배치})",
      svg: svgBox(
        '<text x="95" y="20" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">❌ (10 + 5) * 2 = 30</text>' +
        '<circle cx="95" cy="46" r="14" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="95" y="51" text-anchor="middle" fill="#e05a6d" font-size="13" font-weight="800">*</text>' +
        '<line x1="84" y1="57" x2="55" y2="90" stroke="currentColor" opacity="0.5"/>' +
        '<line x1="106" y1="57" x2="135" y2="90" stroke="currentColor" opacity="0.5"/>' +
        '<circle cx="55" cy="100" r="14" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="55" y="105" text-anchor="middle" fill="#e05a6d" font-size="13" font-weight="800">+</text>' +
        '<text x="135" y="105" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">2</text>' +
        '<line x1="46" y1="112" x2="28" y2="144" stroke="currentColor" opacity="0.5"/>' +
        '<line x1="64" y1="112" x2="82" y2="144" stroke="currentColor" opacity="0.5"/>' +
        '<text x="28" y="160" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">10</text>' +
        '<text x="82" y="160" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">5</text>' +
        '<line x1="190" y1="16" x2="190" y2="174" stroke="currentColor" opacity="0.2" stroke-dasharray="4 3"/>' +
        '<text x="285" y="20" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">✅ 10 + (5 * 2) = 20</text>' +
        '<circle cx="285" cy="46" r="14" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="285" y="51" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="800">+</text>' +
        '<line x1="274" y1="57" x2="245" y2="90" stroke="currentColor" opacity="0.5"/>' +
        '<line x1="296" y1="57" x2="325" y2="90" stroke="currentColor" opacity="0.5"/>' +
        '<text x="245" y="105" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">10</text>' +
        '<circle cx="325" cy="100" r="14" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="325" y="105" text-anchor="middle" fill="#0d9488" font-size="13" font-weight="800">*</text>' +
        '<line x1="316" y1="112" x2="298" y2="144" stroke="currentColor" opacity="0.5"/>' +
        '<line x1="334" y1="112" x2="352" y2="144" stroke="currentColor" opacity="0.5"/>' +
        '<text x="298" y="160" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">5</text>' +
        '<text x="352" y="160" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">2</text>'
      )
    },
    "pl2:9": {
      title: "정적(어휘적) 스코프 vs 동적 스코프 탐색 경로",
      tex: "\\text{Static Scope: 텍스트 중첩 부모} \\quad\\text{vs}\\quad \\text{Dynamic Scope: 호출 스택 역순}",
      svg: svgBox(
        '<rect x="18" y="20" width="155" height="150" rx="10" fill="var(--accent)" opacity="0.1" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="95" y="40" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="800">정적 스코프 (전역 tax=5)</text>' +
        '<rect x="34" y="54" width="122" height="44" rx="7" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="1.5"/>' +
        '<text x="95" y="80" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">collect() → tax=5</text>' +
        '<rect x="34" y="110" width="122" height="44" rx="7" fill="var(--surface-alt)" stroke="currentColor" opacity="0.5"/>' +
        '<text x="95" y="136" text-anchor="middle" fill="currentColor" font-size="10.5">peasant(tax=90)</text>' +
        '<rect x="206" y="20" width="156" height="150" rx="10" fill="#e05a6d" opacity="0.1" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="284" y="40" text-anchor="middle" fill="#e05a6d" font-size="11.5" font-weight="800">동적 스코프 (호출 스택)</text>' +
        '<rect x="224" y="54" width="120" height="36" rx="7" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="1.8"/>' +
        '<text x="284" y="76" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="800">collect() 실행</text>' +
        '<line x1="284" y1="90" x2="284" y2="112" stroke="#e05a6d" stroke-width="2.2"/>' +
        '<rect x="224" y="114" width="120" height="40" rx="7" fill="#e05a6d" opacity="0.2" stroke="#e05a6d" stroke-width="1.8"/>' +
        '<text x="284" y="138" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">호출자: tax=90!</text>'
      )
    },
    "pl2:12": {
      title: "제네릭 변성 3법칙 (공변 · 반공변 · 불변)",
      tex: "A <: B \\implies \\text{ReadOnly}\\langle A \\rangle <: \\text{ReadOnly}\\langle B \\rangle, \\quad (B \\to R) <: (A \\to R)",
      svg: svgBox(
        '<rect x="14" y="22" width="108" height="146" rx="10" fill="#0d9488" opacity="0.12" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="68" y="44" text-anchor="middle" fill="#0d9488" font-size="11.5" font-weight="800">공변 (Out)</text>' +
        '<text x="68" y="74" text-anchor="middle" fill="currentColor" font-size="11">Cat &lt;: Animal</text>' +
        '<text x="68" y="102" text-anchor="middle" fill="#0d9488" font-size="14" font-weight="800">↓ 방향 유지</text>' +
        '<text x="68" y="130" text-anchor="middle" fill="currentColor" font-size="10.5">Producer&lt;Cat&gt;</text>' +
        '<text x="68" y="148" text-anchor="middle" fill="currentColor" font-size="10.5">&lt;: Producer&lt;Ani&gt;</text>' +
        '<rect x="136" y="22" width="108" height="146" rx="10" fill="#2563eb" opacity="0.12" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="190" y="44" text-anchor="middle" fill="#2563eb" font-size="11.5" font-weight="800">반공변 (In)</text>' +
        '<text x="190" y="74" text-anchor="middle" fill="currentColor" font-size="11">Cat &lt;: Animal</text>' +
        '<text x="190" y="102" text-anchor="middle" fill="#2563eb" font-size="14" font-weight="800">⇅ 방향 역전</text>' +
        '<text x="190" y="130" text-anchor="middle" fill="currentColor" font-size="10.5">Consumer&lt;Ani&gt;</text>' +
        '<text x="190" y="148" text-anchor="middle" fill="currentColor" font-size="10.5">&lt;: Consumer&lt;Cat&gt;</text>' +
        '<rect x="258" y="22" width="108" height="146" rx="10" fill="#e05a6d" opacity="0.12" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="312" y="44" text-anchor="middle" fill="#e05a6d" font-size="11.5" font-weight="800">불변 (In+Out)</text>' +
        '<text x="312" y="74" text-anchor="middle" fill="currentColor" font-size="11">가변 List&lt;T&gt;</text>' +
        '<text x="312" y="102" text-anchor="middle" fill="#e05a6d" font-size="14" font-weight="800">✕ 관계 없음</text>' +
        '<text x="312" y="130" text-anchor="middle" fill="currentColor" font-size="10.5">List&lt;Cat&gt; ≠</text>' +
        '<text x="312" y="148" text-anchor="middle" fill="currentColor" font-size="10.5">List&lt;Animal&gt;</text>'
      )
    },
    "pl2:15": {
      title: "활성화 레코드 (Activation Record / 스택 프레임) 내부 구조",
      tex: "\\text{Addr}(\\text{local}) = \\text{FP} + \\text{local\\_offset}, \\quad \\text{Non-local} = (\\text{chain\\_offset},\\; \\text{local\\_offset})",
      svg: svgBox(
        '<rect x="90" y="16" width="200" height="30" rx="5" fill="var(--accent)" opacity="0.2" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<text x="190" y="35" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="800">지역 변수 (Local Variables) ← SP</text>' +
        '<rect x="90" y="48" width="200" height="28" rx="5" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="1.6"/>' +
        '<text x="190" y="66" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="700">정적 링크 (Static Link → 어휘 부모)</text>' +
        '<rect x="90" y="78" width="200" height="28" rx="5" fill="var(--surface-alt)" stroke="#2563eb" stroke-width="1.6"/>' +
        '<text x="190" y="96" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">동적 링크 (Dynamic Link → 호출자 FP)</text>' +
        '<rect x="90" y="108" width="200" height="28" rx="5" fill="var(--surface-alt)" stroke="#e05a6d" stroke-width="1.6"/>' +
        '<text x="190" y="126" text-anchor="middle" fill="#e05a6d" font-size="11" font-weight="700">반환 주소 (Return Address → PC)</text>' +
        '<rect x="90" y="138" width="200" height="30" rx="5" fill="var(--surface-alt)" stroke="currentColor" opacity="0.6"/>' +
        '<text x="190" y="157" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">매개변수 (Parameters) ← FP 기준</text>'
      )
    },
    "pl2:20": {
      title: "클로저 (Closure) = 코드 포인터 + 힙 승격 환경",
      tex: "\\text{Closure} = \\langle \\text{CodePtr},\\; \\text{CapturedEnv}_{\\text{Heap}} \\rangle",
      svg: svgBox(
        '<rect x="20" y="46" width="136" height="96" rx="10" fill="var(--accent)" opacity="0.16" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="88" y="70" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">Closure 객체</text>' +
        '<rect x="34" y="80" width="108" height="24" rx="5" fill="var(--surface-alt)" stroke="var(--accent)"/>' +
        '<text x="88" y="96" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">code_ptr →</text>' +
        '<rect x="34" y="110" width="108" height="24" rx="5" fill="var(--surface-alt)" stroke="#0d9488"/>' +
        '<text x="88" y="126" text-anchor="middle" fill="#0d9488" font-size="10.5" font-weight="700">env_ptr →</text>' +
        '<line x1="142" y1="92" x2="210" y2="54" stroke="var(--accent)" stroke-width="2"/>' +
        '<line x1="142" y1="122" x2="210" y2="136" stroke="#0d9488" stroke-width="2"/>' +
        '<rect x="212" y="28" width="146" height="48" rx="8" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="1.8"/>' +
        '<text x="285" y="50" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">코드 영역 (Text)</text>' +
        '<text x="285" y="66" text-anchor="middle" fill="currentColor" font-size="10">fn(x) { return x + n; }</text>' +
        '<rect x="212" y="104" width="146" height="58" rx="8" fill="#0d9488" opacity="0.14" stroke="#0d9488" stroke-width="1.8"/>' +
        '<text x="285" y="126" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">힙 승격 환경 (Heap)</text>' +
        '<text x="285" y="144" text-anchor="middle" fill="currentColor" font-size="10.5">포획된 자유 변수 n = 10</text>'
      )
    },
    "pl2:23": {
      title: "세대별 가비지 컬렉션 (Generational GC)",
      tex: "\\text{Eden} \\xrightarrow{\\text{Minor GC}} \\text{Survivor (S0/S1)} \\xrightarrow{\\text{Promotion}} \\text{Old Gen (Major GC)}",
      svg: svgBox(
        '<rect x="16" y="34" width="194" height="122" rx="10" fill="#0d9488" opacity="0.1" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="113" y="54" text-anchor="middle" fill="#0d9488" font-size="11.5" font-weight="800">Young Generation (빠른 복사 GC)</text>' +
        '<rect x="28" y="66" width="76" height="74" rx="7" fill="var(--surface-alt)" stroke="#0d9488" stroke-width="1.6"/>' +
        '<text x="66" y="100" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="800">Eden</text>' +
        '<text x="66" y="118" text-anchor="middle" fill="var(--muted)" font-size="9.5">신규 할당</text>' +
        '<rect x="116" y="66" width="82" height="32" rx="6" fill="var(--surface-alt)" stroke="#0d9488"/>' +
        '<text x="157" y="86" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Survivor S0</text>' +
        '<rect x="116" y="108" width="82" height="32" rx="6" fill="var(--surface-alt)" stroke="#0d9488"/>' +
        '<text x="157" y="128" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Survivor S1</text>' +
        '<line x1="210" y1="95" x2="250" y2="95" stroke="#e05a6d" stroke-width="2.5"/>' +
        '<text x="230" y="86" text-anchor="middle" fill="#e05a6d" font-size="9.5" font-weight="800">승격 →</text>' +
        '<rect x="252" y="34" width="112" height="122" rx="10" fill="#e05a6d" opacity="0.12" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="308" y="68" text-anchor="middle" fill="#e05a6d" font-size="11.5" font-weight="800">Old Generation</text>' +
        '<text x="308" y="96" text-anchor="middle" fill="currentColor" font-size="10.5">장수 객체 상주</text>' +
        '<text x="308" y="118" text-anchor="middle" fill="var(--muted)" font-size="9.5">Mark-Compact</text>' +
        '<text x="308" y="134" text-anchor="middle" fill="var(--muted)" font-size="9.5">Card Table 추적</text>'
      )
    },
    "pl2:24": {
      title: "Rust 소유권 · 빌림 검사기 (Aliasing XOR Mutability)",
      tex: "\\text{Compile-Time Safety}:\\quad (\\text{다수의 } \\&T) \\;\\oplus\\; (\\text{단독 } \\&\\text{mut } T)",
      svg: svgBox(
        '<rect x="18" y="24" width="156" height="142" rx="10" fill="#0d9488" opacity="0.12" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="96" y="46" text-anchor="middle" fill="#0d9488" font-size="11.5" font-weight="800">✅ 공유 불변 참조 (&amp;T)</text>' +
        '<rect x="44" y="60" width="104" height="30" rx="6" fill="var(--surface-alt)" stroke="#0d9488"/>' +
        '<text x="96" y="79" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Owner: data</text>' +
        '<text x="52" y="128" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">&amp;T (읽기1)</text>' +
        '<text x="140" y="128" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">&amp;T (읽기2)</text>' +
        '<line x1="76" y1="90" x2="56" y2="112" stroke="#0d9488" stroke-width="2"/>' +
        '<line x1="116" y1="90" x2="136" y2="112" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="96" y="152" text-anchor="middle" fill="var(--muted)" font-size="9.5">동시 다수 읽기 안전</text>' +
        '<rect x="206" y="24" width="156" height="142" rx="10" fill="#e05a6d" opacity="0.12" stroke="#e05a6d" stroke-width="2"/>' +
        '<text x="284" y="46" text-anchor="middle" fill="#e05a6d" font-size="11.5" font-weight="800">✅ 단독 가변 참조 (&amp;mut T)</text>' +
        '<rect x="232" y="60" width="104" height="30" rx="6" fill="var(--surface-alt)" stroke="#e05a6d"/>' +
        '<text x="284" y="79" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Owner: data</text>' +
        '<line x1="284" y1="90" x2="284" y2="114" stroke="#e05a6d" stroke-width="2.4"/>' +
        '<text x="284" y="130" text-anchor="middle" fill="#e05a6d" font-size="11.5" font-weight="800">오직 1개의 &amp;mut T</text>' +
        '<text x="284" y="152" text-anchor="middle" fill="var(--muted)" font-size="9.5">데이터 레이스 원천 차단</text>'
      )
    },
    "pl2:27": {
      title: "현대 동시성 3대 모델 (async/await · Actor · CSP)",
      tex: "\\text{async/await (Event Loop)} \\quad|\\quad \\text{Actor (Mailbox)} \\quad|\\quad \\text{CSP (Channel + select)}",
      svg: svgBox(
        '<rect x="14" y="22" width="108" height="146" rx="10" fill="var(--accent)" opacity="0.12" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="68" y="44" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="800">async / await</text>' +
        '<text x="68" y="76" text-anchor="middle" fill="currentColor" font-size="10.5">상태 머신 코루틴</text>' +
        '<text x="68" y="102" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700">이벤트 루프</text>' +
        '<text x="68" y="134" text-anchor="middle" fill="var(--muted)" font-size="9.5">JS · Python · Rust</text>' +
        '<rect x="136" y="22" width="108" height="146" rx="10" fill="#0d9488" opacity="0.12" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="190" y="44" text-anchor="middle" fill="#0d9488" font-size="11" font-weight="800">Actor 모델</text>' +
        '<text x="190" y="76" text-anchor="middle" fill="currentColor" font-size="10.5">격리 상태 + 메일박스</text>' +
        '<text x="190" y="102" text-anchor="middle" fill="#0d9488" font-size="10.5" font-weight="700">수신자 ID 전송</text>' +
        '<text x="190" y="134" text-anchor="middle" fill="var(--muted)" font-size="9.5">Erlang · Akka</text>' +
        '<rect x="258" y="22" width="108" height="146" rx="10" fill="#2563eb" opacity="0.12" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="312" y="44" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="800">CSP 모델</text>' +
        '<text x="312" y="76" text-anchor="middle" fill="currentColor" font-size="10.5">고루틴 + 익명 채널</text>' +
        '<text x="312" y="102" text-anchor="middle" fill="#2563eb" font-size="10.5" font-weight="700">select 다중화</text>' +
        '<text x="312" y="134" text-anchor="middle" fill="var(--muted)" font-size="9.5">Go 언어</text>'
      )
    }
  };

  function injectVisualAid() {
    var body = document.body;
    if (!body || body.getAttribute("data-page") !== "ep") return;
    var subj = body.getAttribute("data-subject") || "";
    var ep = parseInt(body.getAttribute("data-ep") || "0", 10);
    var aid = AIDS[subj + ":" + ep];
    if (!aid) return;

    var studyBox = document.querySelector("details.study-box");
    if (!studyBox || studyBox.querySelector(".visual-aid")) return;

    var wrap = document.createElement("div");
    wrap.className = "visual-aid";
    wrap.innerHTML =
      '<div class="visual-aid-title">📐 ' + aid.title + "</div>" +
      '<div class="visual-aid-body">' +
        '<div class="visual-aid-diagram">' + aid.svg + "</div>" +
        '<div class="visual-aid-formula" data-tex="' + aid.tex.replace(/"/g, "&quot;") + '">$$' + aid.tex + "$$</div>" +
      "</div>";

    var summary = studyBox.querySelector("summary");
    if (summary && summary.nextSibling) {
      studyBox.insertBefore(wrap, summary.nextSibling);
    } else {
      studyBox.appendChild(wrap);
    }

    if (window.renderMathInElement) {
      window.renderMathInElement(wrap, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    }
  }

  window.renderVisualAid = injectVisualAid;
  injectVisualAid();
})();
