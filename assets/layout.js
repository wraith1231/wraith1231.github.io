/* =========================================================
   전공 웹소설 도서관 — 공통 레이아웃 엔진 (Topbar / Pager / Footer)
   <body data-subject="..." data-page="portal|subject|ep" data-ep="N">
   ========================================================= */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG;
  if (!cfg || !Array.isArray(cfg.subjects)) return;

  var body = document.body;
  var pageType = body.getAttribute("data-page") || "portal";
  var subjId = body.getAttribute("data-subject") || "";
  var epNum = parseInt(body.getAttribute("data-ep") || "0", 10);
  var isRoot = pageType === "portal";
  var rootPrefix = isRoot ? "" : "../";

  var currentSubj = null;
  for (var i = 0; i < cfg.subjects.length; i++) {
    if (cfg.subjects[i].id === subjId) {
      currentSubj = cfg.subjects[i];
      break;
    }
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function buildSubjectSwitcher() {
    var opts = '<option value="' + rootPrefix + 'index.html"' + (isRoot ? " selected" : "") + '>📚 전체 서재</option>';
    cfg.subjects.forEach(function (s) {
      var href = rootPrefix + s.id + "/index.html";
      var label = s.shortCourse + (s.ready ? "" : " (준비중)");
      var sel = !isRoot && s.id === subjId ? " selected" : "";
      var dis = s.ready ? "" : " disabled";
      opts += '<option value="' + href + '"' + sel + dis + ">" + label + "</option>";
    });
    return (
      '<select class="subject-switcher" aria-label="과목 바로가기">' +
        opts +
      "</select>"
    );
  }

  function buildTopbarHtml() {
    var brandHref, brandTitle, brandTag, navLinks;

    if (isRoot) {
      brandHref = "index.html";
      brandTitle = cfg.siteTitle;
      brandTag = cfg.subjects.length + "과목";
      navLinks =
        buildSubjectSwitcher() +
        '<a class="nav-link" href="#library">과목별 서재</a>';
    } else if (pageType === "subject" && currentSubj) {
      brandHref = "index.html";
      brandTitle = currentSubj.title;
      brandTag = currentSubj.course;
      navLinks =
        '<a class="nav-link" href="../index.html">전체 서재</a>' +
        buildSubjectSwitcher() +
        '<a class="nav-link" href="#episodes">목차</a>' +
        '<a class="nav-link" href="#quiz">문제은행</a>';
    } else if (pageType === "ep" && currentSubj) {
      brandHref = "index.html";
      brandTitle = currentSubj.title;
      brandTag = "EP." + pad2(epNum);
      navLinks =
        '<a class="nav-link" href="../index.html">전체 서재</a>' +
        buildSubjectSwitcher() +
        '<a class="nav-link" href="index.html">목차</a>' +
        '<a class="nav-link" href="#quiz">퀴즈</a>';
    } else {
      return null;
    }

    return (
      '<div class="topbar-inner">' +
        '<a class="brand" href="' + brandHref + '">' +
          '<span class="brand-title">' + brandTitle + "</span>" +
          '<span class="brand-tag">' + brandTag + "</span>" +
        "</a>" +
        '<nav class="nav-actions">' +
          navLinks +
          '<label class="theme-toggle" for="dark-mode" title="테마 전환">' +
            '<span class="icon-moon">🌙 다크</span>' +
            '<span class="icon-sun">☀️ 라이트</span>' +
          "</label>" +
        "</nav>" +
      "</div>"
    );
  }

  function buildEpPagerHtml() {
    if (pageType !== "ep" || !currentSubj || !epNum) return null;
    var prevBtn =
      epNum > 1
        ? '<a class="btn btn-secondary" href="ep' + pad2(epNum - 1) + '.html">← 제' + (epNum - 1) + "화</a>"
        : '<a class="btn btn-secondary" href="index.html">← 목차</a>';
    var midBtn = '<a class="btn btn-secondary ep-nav-toc" href="index.html">목차</a>';
    var nextBtn =
      epNum < currentSubj.episodes
        ? '<a class="btn btn-primary" href="ep' + pad2(epNum + 1) + '.html">제' + (epNum + 1) + "화 계속 읽기 →</a>"
        : '<a class="btn btn-primary" href="index.html">완결 · 목차로 →</a>';
    return prevBtn + midBtn + nextBtn;
  }

  function buildFooterHtml() {
    if (isRoot) {
      var readyCount = cfg.subjects.filter(function (s) { return s.ready; }).length;
      return cfg.siteTitle + " · " + readyCount + " / " + cfg.subjects.length + "과목 공개 중";
    }
    if (!currentSubj) return null;
    var parts = [currentSubj.title + " (" + currentSubj.course + ")"];
    if (pageType === "ep") {
      parts.push('<a href="index.html">목차</a>');
    }
    if (currentSubj.relatedId) {
      parts.push('<a href="../' + currentSubj.relatedId + '/index.html">' + currentSubj.relatedLabel + "</a>");
    }
    parts.push('<a href="../index.html">전체 서재</a>');
    return parts.join(" · ");
  }

  // Render Topbar
  var topbar = document.querySelector("header.topbar");
  var topHtml = buildTopbarHtml();
  if (topbar && topHtml) {
    topbar.innerHTML = topHtml;
    var sel = topbar.querySelector(".subject-switcher");
    if (sel) {
      sel.addEventListener("change", function () {
        if (sel.value) {
          window.location.href = sel.value;
        }
      });
    }
  }

  // Render Unified Episode Bottom Navigation
  if (pageType === "ep") {
    var pager = document.querySelector("nav.ep-nav, nav.ep-pager");
    var pagerHtml = buildEpPagerHtml();
    if (pager && pagerHtml) {
      pager.className = "ep-nav";
      pager.innerHTML = pagerHtml;
    }
  }

  // Render Unified Footer
  var footer = document.querySelector("footer");
  var footerHtml = buildFooterHtml();
  if (footer && footerHtml) {
    footer.innerHTML = footerHtml;
  }

  // Sync Dark Mode Persistence (for pages without quiz.js, e.g., portal)
  var themeToggle = document.getElementById("dark-mode");
  if (themeToggle && !themeToggle.dataset.themeBound) {
    themeToggle.dataset.themeBound = "1";
    try {
      if (localStorage.getItem("pl_novel_theme") === "dark") {
        themeToggle.checked = true;
      }
      themeToggle.addEventListener("change", function () {
        try {
          localStorage.setItem("pl_novel_theme", themeToggle.checked ? "dark" : "light");
        } catch (e) {}
      });
    } catch (e) {}
  }

  // Save Reading Progress on Episode Pages (localStorage)
  if (pageType === "ep" && currentSubj && epNum > 0) {
    try {
      var record = {
        id: currentSubj.id,
        course: currentSubj.course,
        title: currentSubj.title,
        ep: epNum,
        total: currentSubj.episodes,
        href: currentSubj.id + "/ep" + pad2(epNum) + ".html",
        updatedAt: Date.now()
      };
      localStorage.setItem("cs_library_last_read", JSON.stringify(record));

      var progRaw = localStorage.getItem("cs_library_progress");
      var prog = progRaw ? JSON.parse(progRaw) : {};
      if (prog && typeof prog === "object") {
        prog[currentSubj.id] = epNum;
        localStorage.setItem("cs_library_progress", JSON.stringify(prog));
      }
    } catch (e) {}
  }

  // Load KaTeX + Visual Diagrams Engine on Episode Pages
  if (pageType === "ep") {
    var katexCss = document.createElement("link");
    katexCss.rel = "stylesheet";
    katexCss.href = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";
    document.head.appendChild(katexCss);

    var diagScript = document.createElement("script");
    diagScript.src = rootPrefix + "assets/diagrams.js";
    diagScript.defer = true;
    document.body.appendChild(diagScript);

    var katexJs = document.createElement("script");
    katexJs.src = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js";
    katexJs.defer = true;
    katexJs.onload = function () {
      var autoJs = document.createElement("script");
      autoJs.src = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js";
      autoJs.defer = true;
      autoJs.onload = function () {
        if (window.renderMathInElement) {
          window.renderMathInElement(document.body, {
            delimiters: [
              { left: "$$", right: "$$", display: true },
              { left: "\\(", right: "\\)", display: false }
            ],
            throwOnError: false
          });
        }
      };
      document.body.appendChild(autoJs);
    };
    document.body.appendChild(katexJs);
  }
})();
