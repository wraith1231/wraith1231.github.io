/* =========================================================
   전공 웹소설 도서관 — Random Quiz, 25Q Weighted Exam & Theme Engine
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

  // 2. Random Quiz & Weighted 25-Question Mock Exam Engine
  var quizRoot = document.getElementById("quiz-app");
  if (!quizRoot || !window.QUIZ_POOL || !Array.isArray(window.QUIZ_POOL)) {
    return;
  }

  var pool = window.QUIZ_POOL;
  var defaultDraw = Number(quizRoot.getAttribute("data-draw")) || Math.min(6, pool.length);
  var isSubjectBank = document.body.getAttribute("data-page") === "subject" && pool.length >= 25;
  var EXAM_SIZE = 25;

  // mode: "practice" | "all" | "exam"
  var mode = "practice";
  var drawCount = defaultDraw;
  var circleNums = ["①", "②", "③", "④", "⑤"];
  var examTimerId = null;

  function clearExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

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

  // Stratified proportional draw for 25-question weighted mock exam
  function drawWeightedExam(items, targetN) {
    var n = Math.min(targetN, items.length);
    var hasTopics = items.some(function (it) { return Boolean(it.topic); });
    var groups = [];
    var groupMap = {};

    if (hasTopics) {
      items.forEach(function (it) {
        var key = it.topic || "기타";
        if (!groupMap[key]) {
          groupMap[key] = { label: key, items: [] };
          groups.push(groupMap[key]);
        }
        groupMap[key].items.push(it);
      });
    } else {
      // Partition ordered bank into 5 proportional curriculum strata
      var numStrata = 5;
      for (var s = 0; s < numStrata; s++) {
        var start = Math.floor((s * items.length) / numStrata);
        var end = Math.floor(((s + 1) * items.length) / numStrata);
        groups.push({
          label: (s + 1) + "구간",
          items: items.slice(start, end)
        });
      }
    }

    // Largest-remainder proportional allocation
    var quotas = groups.map(function (g) {
      var exact = (n * g.items.length) / items.length;
      var base = Math.min(g.items.length, Math.floor(exact));
      return { group: g, count: base, rem: exact - base };
    });

    var allocated = quotas.reduce(function (acc, q) { return acc + q.count; }, 0);
    quotas.sort(function (a, b) { return b.rem - a.rem; });
    var idx = 0;
    while (allocated < n && idx < quotas.length * 2) {
      var q = quotas[idx % quotas.length];
      if (q.count < q.group.items.length) {
        q.count++;
        allocated++;
      }
      idx++;
    }

    // Sample from each stratum preserving original group order
    var picked = [];
    var breakdown = [];
    groups.forEach(function (g) {
      var qObj = quotas.find(function (x) { return x.group === g; });
      var take = qObj ? qObj.count : 0;
      if (take > 0) {
        var chosen = shuffle(g.items).slice(0, take);
        chosen.forEach(function (item) {
          picked.push({ item: item, stratum: g.label });
        });
        breakdown.push({ label: g.label, total: take });
      }
    });

    return { picked: picked, breakdown: breakdown };
  }

  function renderQuiz() {
    clearExamTimer();
    quizRoot.className = mode === "exam" ? "exam-mode" : "";

    var selected = [];
    var strataLabels = [];
    var examBreakdown = [];

    if (mode === "exam") {
      var res = drawWeightedExam(pool, EXAM_SIZE);
      selected = res.picked.map(function (x) { return x.item; });
      strataLabels = res.picked.map(function (x) { return x.stratum; });
      examBreakdown = res.breakdown;
    } else {
      var count = mode === "all" ? pool.length : Math.min(defaultDraw, pool.length);
      selected = shuffle(pool).slice(0, count);
      strataLabels = selected.map(function (x) { return x.topic || ""; });
    }

    var total = selected.length;
    var answered = {};
    var graded = false;
    var showWrongOnly = false;
    var elapsedSec = 0;

    quizRoot.innerHTML = "";

    // Controls bar
    var ctrlBar = document.createElement("div");
    ctrlBar.className = "quiz-controls";

    var infoText =
      mode === "exam"
        ? '📝 <strong>실전 모의고사 모드</strong> — 단원 비중 배분 <strong>' + total + '문항</strong> · <span id="exam-timer">⏱ 00:00</span>'
        : '문제은행 총 <strong>' + pool.length + '문항</strong> 중 <strong>' + total + '문항</strong> 랜덤 출제 (보기 순서 자동 섞임)';

    var btnsHtml = "";
    if (isSubjectBank) {
      btnsHtml +=
        '<button type="button" class="reset-btn' + (mode === "exam" ? " active-mode" : " exam-btn") + '" id="btn-exam-mode">' +
          (mode === "exam" ? "📝 모의고사 다시 뽑기 (25문항)" : "📝 실전 모의고사 (비중 25문항)") +
        "</button>";
      btnsHtml +=
        '<button type="button" class="reset-btn' + (mode === "practice" ? " active-mode" : "") + '" id="btn-practice-mode">랜덤 ' + defaultDraw + "문항</button>";
      btnsHtml +=
        '<button type="button" class="reset-btn' + (mode === "all" ? " active-mode" : "") + '" id="btn-toggle-all">전체 ' + pool.length + "문항</button>";
    } else {
      if (pool.length > defaultDraw) {
        btnsHtml +=
          '<button type="button" class="reset-btn" id="btn-toggle-all">' +
            (mode === "all" ? "랜덤 " + defaultDraw + "문항만 풀기" : "전체 " + pool.length + "문항 다 풀기") +
          "</button>";
      }
      btnsHtml += '<button type="button" class="reset-btn accent" id="btn-reshuffle">🎲 문제 새로 섞기</button>';
    }

    ctrlBar.innerHTML =
      '<span class="quiz-pool-info">' + infoText + "</span>" +
      '<div class="quiz-ctrl-btns">' + btnsHtml + "</div>";
    quizRoot.appendChild(ctrlBar);

    // Exam breakdown pill bar (when in exam mode)
    if (mode === "exam" && examBreakdown.length > 0) {
      var distBar = document.createElement("div");
      distBar.className = "exam-dist-bar";
      distBar.innerHTML =
        '<span class="exam-dist-title">출제 비중 배분:</span> ' +
        examBreakdown
          .map(function (b) {
            return '<span class="exam-dist-pill">' + escapeHtml(b.label) + " <strong>" + b.total + "</strong></span>";
          })
          .join("");
      quizRoot.appendChild(distBar);

      examTimerId = setInterval(function () {
        if (graded) return;
        elapsedSec++;
        var tEl = document.getElementById("exam-timer");
        if (tEl) tEl.textContent = "⏱ " + formatTime(elapsedSec);
      }, 1000);
    }

    // Exam report placeholder (top)
    var reportBox = document.createElement("div");
    reportBox.className = "exam-report";
    reportBox.id = "exam-report";
    reportBox.style.display = "none";
    quizRoot.appendChild(reportBox);

    // Question cards
    var listWrap = document.createElement("div");
    selected.forEach(function (q, qIdx) {
      var card = document.createElement("div");
      card.className = "quiz-card";
      card.setAttribute("data-qidx", qIdx);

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

      var stratumBadge =
        mode === "exam" && strataLabels[qIdx]
          ? '<span class="quiz-stratum">' + escapeHtml(strataLabels[qIdx]) + "</span>"
          : "";

      var rawSrc = String(q.difficulty || q.source || "");
      var diffLabel = "";
      if (/\[하|(?:\s|^)하(?:\s|$|·)|기초/.test(rawSrc)) diffLabel = "난이도: 하";
      else if (/\[중|(?:\s|^)중(?:\s|$|·)|응용/.test(rawSrc)) diffLabel = "난이도: 중";
      else if (/\[상|(?:\s|^)상(?:\s|$|·)|심화/.test(rawSrc)) diffLabel = "난이도: 상";
      var diffBadge = diffLabel
        ? '<span class="quiz-source">' + diffLabel + "</span>"
        : "";

      card.innerHTML =
        '<div class="quiz-q-top">' +
          '<span class="quiz-num">Q' + (qIdx + 1) + "</span>" +
          stratumBadge +
          diffBadge +
        "</div>" +
        '<p class="quiz-stem">' + q.stemHtml + "</p>" +
        diagramHtml +
        '<div class="quiz-options">' + optionsHtml + "</div>" +
        '<div class="quiz-feedback">' +
          '<div class="fb-status-ok">✅ 정답입니다! ' + escapeHtml(q.okMsg || "") + "</div>" +
          '<div class="fb-status-no">❌ 오답입니다. 정답은 ' + correctDisplayNum + "번입니다.</div>" +
          '<div class="fb-status-blank">⬜ 미응답 문항입니다. 정답은 ' + correctDisplayNum + "번입니다.</div>" +
          "<strong>해설:</strong> " + (q.explanationHtml || q.explanation || "") +
          explainDiagramHtml +
        "</div>";

      listWrap.appendChild(card);
    });
    quizRoot.appendChild(listWrap);

    // Scoreboard footer
    var footer = document.createElement("div");
    footer.className = "quiz-footer";
    if (mode === "exam") {
      footer.innerHTML =
        '<div class="score-display">' +
          '<span id="quiz-score-label">마킹 진행:</span>' +
          '<span class="score-value" id="quiz-score-text">0 / ' + total + "</span>" +
          '<span class="score-progress" id="quiz-progress-text">(아직 채점 전)</span>' +
        "</div>" +
        '<div class="quiz-ctrl-btns">' +
          '<button type="button" class="reset-btn accent" id="btn-grade-exam">✅ 시험 채점하기</button>' +
          '<button type="button" class="reset-btn" id="btn-reshuffle-bottom">🎲 새 25문항 시험지 뽑기</button>' +
        "</div>";
    } else {
      footer.innerHTML =
        '<div class="score-display">' +
          "<span>현재 점수:</span>" +
          '<span class="score-value" id="quiz-score-text">0 / ' + total + "</span>" +
          '<span class="score-progress" id="quiz-progress-text">(0/' + total + " 풀이 완료)</span>" +
        "</div>" +
        '<button type="button" class="reset-btn accent" id="btn-reshuffle-bottom">🎲 새 조합으로 다시 풀기</button>';
    }
    quizRoot.appendChild(footer);

    var scoreText = document.getElementById("quiz-score-text");
    var progressText = document.getElementById("quiz-progress-text");

    listWrap.addEventListener("change", function (e) {
      var target = e.target;
      if (!target || !target.classList.contains("opt-input")) return;
      if (mode === "exam" && graded) return;
      var qIdx = target.getAttribute("data-qidx");
      var isCorrect = target.getAttribute("data-correct") === "1";
      answered[qIdx] = isCorrect;

      var solvedCount = 0;
      var score = 0;
      Object.keys(answered).forEach(function (k) {
        solvedCount++;
        if (answered[k]) score++;
      });

      if (mode === "exam") {
        scoreText.textContent = solvedCount + " / " + total;
        progressText.textContent = solvedCount === total ? "(전 문항 마킹 완료! 채점하세요)" : "(" + (total - solvedCount) + "문항 남음)";
      } else {
        scoreText.textContent = score + " / " + total;
        progressText.textContent = "(" + solvedCount + "/" + total + " 풀이 완료)";
      }
    });

    function gradeExam() {
      if (graded) return;
      graded = true;
      clearExamTimer();
      quizRoot.classList.add("exam-graded");

      var correctCount = 0;
      var stratumStats = {};
      examBreakdown.forEach(function (b) {
        stratumStats[b.label] = { ok: 0, total: b.total };
      });

      var cards = listWrap.querySelectorAll(".quiz-card");
      cards.forEach(function (card, idx) {
        var isRight = answered[idx] === true;
        var isAnswered = Object.prototype.hasOwnProperty.call(answered, idx);
        if (isRight) {
          correctCount++;
          card.classList.add("is-correct");
        } else {
          card.classList.add("is-wrong");
          if (!isAnswered) card.classList.add("is-blank");
        }
        var lbl = strataLabels[idx];
        if (lbl && stratumStats[lbl] && isRight) {
          stratumStats[lbl].ok++;
        }
        // Lock inputs after grading
        card.querySelectorAll(".opt-input").forEach(function (inp) {
          inp.disabled = true;
        });
      });

      var pct = Math.round((correctCount / total) * 100);
      var gradeMsg =
        pct >= 90 ? "🏆 완벽합니다! 실전 A+ 확정 수준!" :
        pct >= 75 ? "✅ 우수합니다! 틀린 문항만 빠르게 복습하세요." :
        pct >= 60 ? "📘 합격권입니다! 취약 단원 위주로 한 번 더 점검하세요." :
                    "🔥 취약 단원 보강이 필요합니다. 아래 오답 해설을 확인해 보세요!";

      var breakdownHtml = Object.keys(stratumStats)
        .map(function (k) {
          var st = stratumStats[k];
          var bad = st.ok < st.total ? " weak" : "";
          return '<span class="exam-dist-pill' + bad + '">' + escapeHtml(k) + " <strong>" + st.ok + "/" + st.total + "</strong></span>";
        })
        .join("");

      reportBox.style.display = "block";
      reportBox.innerHTML =
        '<div class="exam-report-top">' +
          '<div>' +
            '<div class="exam-report-score">' + correctCount + " / " + total + ' <span class="exam-report-pct">(' + pct + "점)</span></div>" +
            '<div class="exam-report-msg">' + gradeMsg + " · 소요 시간 <strong>" + formatTime(elapsedSec) + "</strong></div>" +
          "</div>" +
          '<button type="button" class="reset-btn accent" id="btn-filter-wrong">❌ 오답만 모아보기 (' + (total - correctCount) + "문항)</button>" +
        "</div>" +
        '<div class="exam-dist-bar" style="margin-top:0.75rem;">' +
          '<span class="exam-dist-title">단원별 성적:</span> ' + breakdownHtml +
        "</div>";

      var lblEl = document.getElementById("quiz-score-label");
      if (lblEl) lblEl.textContent = "최종 점수:";
      scoreText.textContent = correctCount + " / " + total + " (" + pct + "점)";
      progressText.textContent = "(소요 " + formatTime(elapsedSec) + ")";
      var gBtn = document.getElementById("btn-grade-exam");
      if (gBtn) gBtn.style.display = "none";

      var filterBtn = document.getElementById("btn-filter-wrong");
      if (filterBtn) {
        filterBtn.addEventListener("click", function () {
          showWrongOnly = !showWrongOnly;
          listWrap.classList.toggle("wrong-only", showWrongOnly);
          filterBtn.textContent = showWrongOnly
            ? "📋 전체 25문항 다시 보기"
            : "❌ 오답만 모아보기 (" + (total - correctCount) + "문항)";
        });
      }

      reportBox.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function scrollAndRender() {
      renderQuiz();
      var quizSec = document.getElementById("quiz");
      if (quizSec) {
        quizSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    var examBtn = document.getElementById("btn-exam-mode");
    if (examBtn) {
      examBtn.addEventListener("click", function () {
        mode = "exam";
        scrollAndRender();
      });
    }
    var pracBtn = document.getElementById("btn-practice-mode");
    if (pracBtn) {
      pracBtn.addEventListener("click", function () {
        mode = "practice";
        scrollAndRender();
      });
    }
    var toggleBtn = document.getElementById("btn-toggle-all");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        mode = mode === "all" ? "practice" : "all";
        renderQuiz();
      });
    }
    var reshuffleBtn = document.getElementById("btn-reshuffle");
    if (reshuffleBtn) reshuffleBtn.addEventListener("click", scrollAndRender);
    var reshuffleBottom = document.getElementById("btn-reshuffle-bottom");
    if (reshuffleBottom) reshuffleBottom.addEventListener("click", scrollAndRender);
    var gradeBtn = document.getElementById("btn-grade-exam");
    if (gradeBtn) gradeBtn.addEventListener("click", gradeExam);
  }

  renderQuiz();
})();
