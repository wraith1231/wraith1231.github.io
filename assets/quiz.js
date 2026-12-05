/* =========================================================
   우리 사이, 아직 바인딩 전 — Random Quiz & Theme Engine
   Works on iOS/iPadOS/macOS Safari & all modern browsers
   ========================================================= */
(function () {
  "use strict";

  // 1. Dark Mode Persistence (localStorage)
  var themeToggle = document.getElementById("dark-mode");
  if (themeToggle) {
    try {
      var savedTheme = localStorage.getItem("pl_novel_theme");
      if (savedTheme === "dark") {
        themeToggle.checked = true;
      }
      themeToggle.addEventListener("change", function () {
        try {
          localStorage.setItem("pl_novel_theme", themeToggle.checked ? "dark" : "light");
        } catch (e) {}
      });
    } catch (e) {}
  }

  // 2. Random Quiz Engine
  var quizRoot = document.getElementById("quiz-app");
  if (!quizRoot || !window.QUIZ_POOL || !Array.isArray(window.QUIZ_POOL)) {
    return;
  }

  var pool = window.QUIZ_POOL;
  var defaultDraw = Number(quizRoot.getAttribute("data-draw")) || Math.min(6, pool.length);
  var drawCount = defaultDraw;
  var circleNums = ["①", "②", "③", "④", "⑤"];

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderQuiz() {
    var selected = shuffle(pool).slice(0, Math.min(drawCount, pool.length));
    var total = selected.length;
    var answered = {};
    var score = 0;

    quizRoot.innerHTML = "";

    // Controls bar
    var ctrlBar = document.createElement("div");
    ctrlBar.className = "quiz-controls";
    ctrlBar.innerHTML =
      '<span class="quiz-pool-info">문제은행 총 <strong>' + pool.length + '문항</strong> 중 <strong>' + total + '문항</strong> 랜덤 출제 (보기 순서 자동 섞임)</span>' +
      '<div class="quiz-ctrl-btns">' +
      (pool.length > defaultDraw
        ? '<button type="button" class="reset-btn" id="btn-toggle-all">' +
          (drawCount === pool.length ? "랜덤 " + defaultDraw + "문항만 풀기" : "전체 " + pool.length + "문항 다 풀기") +
          "</button>"
        : "") +
      '<button type="button" class="reset-btn accent" id="btn-reshuffle">🎲 문제 새로 섞기</button>' +
      "</div>";
    quizRoot.appendChild(ctrlBar);

    // Question cards
    var listWrap = document.createElement("div");
    selected.forEach(function (q, qIdx) {
      var card = document.createElement("div");
      card.className = "quiz-card";

      // Shuffle choices while tracking which index is correct
      var indexedChoices = q.choices.map(function (text, idx) {
        return { text: text, isCorrect: idx === q.answer };
      });
      var shuffledChoices = shuffle(indexedChoices);
      var correctDisplayNum = "";
      shuffledChoices.forEach(function (c, idx) {
        if (c.isCorrect) correctDisplayNum = circleNums[idx] || String(idx + 1);
      });

      var optionsHtml = shuffledChoices
        .map(function (c, cIdx) {
          var inputId = "q-" + qIdx + "-" + cIdx;
          var cls = c.isCorrect ? "opt-input opt-correct" : "opt-input opt-wrong";
          var prefix = circleNums[cIdx] || (cIdx + 1) + ".";
          return (
            '<input class="' + cls + '" type="radio" name="q-' + qIdx + '" id="' + inputId + '" data-qidx="' + qIdx + '" data-correct="' + (c.isCorrect ? "1" : "0") + '">' +
            '<label class="opt-label" for="' + inputId + '">' + prefix + " " + escapeHtml(c.text) + "</label>"
          );
        })
        .join("");

      var diagramHtml =
        q.diagram && window.DIAGRAMS && window.DIAGRAMS[q.diagram]
          ? window.DIAGRAMS[q.diagram]
          : "";

      var explainDiagramHtml =
        q.explainDiagram && window.DIAGRAMS && window.DIAGRAMS[q.explainDiagram]
          ? window.DIAGRAMS[q.explainDiagram]
          : "";

      card.innerHTML =
        '<div class="quiz-q-top">' +
          '<span class="quiz-num">Q' + (qIdx + 1) + "</span>" +
          '<span class="quiz-source">' + escapeHtml(q.source || "") + "</span>" +
        "</div>" +
        '<p class="quiz-stem">' + q.stemHtml + "</p>" +
        diagramHtml +
        '<div class="quiz-options">' + optionsHtml + "</div>" +
        '<div class="quiz-feedback">' +
          '<div class="fb-status-ok">✅ 정답입니다! ' + escapeHtml(q.okMsg || "") + "</div>" +
          '<div class="fb-status-no">❌ 오답입니다. 정답은 ' + correctDisplayNum + "번입니다.</div>" +
          "<strong>해설:</strong> " + (q.explanationHtml || q.explanation || "") +
          explainDiagramHtml +
        "</div>";

      listWrap.appendChild(card);
    });
    quizRoot.appendChild(listWrap);

    // Scoreboard footer
    var footer = document.createElement("div");
    footer.className = "quiz-footer";
    footer.innerHTML =
      '<div class="score-display">' +
        "<span>현재 점수:</span>" +
        '<span class="score-value" id="quiz-score-text">0 / ' + total + "</span>" +
        '<span class="score-progress" id="quiz-progress-text">(0/' + total + " 풀이 완료)</span>" +
      "</div>" +
      '<button type="button" class="reset-btn accent" id="btn-reshuffle-bottom">🎲 새 조합으로 다시 풀기</button>';
    quizRoot.appendChild(footer);

    var scoreText = document.getElementById("quiz-score-text");
    var progressText = document.getElementById("quiz-progress-text");

    listWrap.addEventListener("change", function (e) {
      var target = e.target;
      if (!target || !target.classList.contains("opt-input")) return;
      var qIdx = target.getAttribute("data-qidx");
      var isCorrect = target.getAttribute("data-correct") === "1";
      answered[qIdx] = isCorrect;

      var solvedCount = 0;
      score = 0;
      Object.keys(answered).forEach(function (k) {
        solvedCount++;
        if (answered[k]) score++;
      });

      scoreText.textContent = score + " / " + total;
      progressText.textContent = "(" + solvedCount + "/" + total + " 풀이 완료)";
    });

    function doReshuffle() {
      renderQuiz();
      var quizSec = document.getElementById("quiz");
      if (quizSec) {
        quizSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    document.getElementById("btn-reshuffle").addEventListener("click", doReshuffle);
    document.getElementById("btn-reshuffle-bottom").addEventListener("click", doReshuffle);

    var toggleBtn = document.getElementById("btn-toggle-all");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        drawCount = drawCount === pool.length ? defaultDraw : pool.length;
        renderQuiz();
      });
    }
  }

  renderQuiz();
})();
