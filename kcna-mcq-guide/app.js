(() => {
  const STORAGE_KEY = "kcna_mcq_progress_v1";
  const DOMAIN_WEIGHTS = {
    "Kubernetes Fundamentals": 44,
    "Container Orchestration": 28,
    "Cloud Native Application Delivery": 16,
    "Cloud Native Architecture": 12
  };
  const EXAM_QUOTA = {
    "Kubernetes Fundamentals": 26,
    "Container Orchestration": 17,
    "Cloud Native Application Delivery": 10,
    "Cloud Native Architecture": 7
  };

  const questions = window.KCNA_QUESTIONS || [];
  let state = loadState();

  // Active session state
  let session = null;
  let timerInterval = null;
  let showAllBankAnswers = false;
  let bankRenderLimit = 60;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      answered: {}, // id -> { selected, correct }
      flagged: {},  // id -> true
      examHistory: [],
      theme: "dark"
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function init() {
    if (state.theme === "light") document.body.classList.add("light-theme");
    $("total-q-count").textContent = questions.length;
    bindNavigation();
    bindDashboard();
    bindPracticeSetup();
    bindQuizControls();
    bindExamView();
    bindBankView();
    bindKeyboard();
    refreshDashboard();
    populateTopics();
    updateMatchCount();
    renderBank();
  }

  function switchView(viewName) {
    document.querySelectorAll(".nav-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.view === viewName);
    });
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${viewName}`);
    });
    if (viewName === "dashboard") refreshDashboard();
    if (viewName === "exam") renderExamHistory();
  }

  function bindNavigation() {
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });
    $("btn-theme-toggle").addEventListener("click", () => {
      document.body.classList.toggle("light-theme");
      state.theme = document.body.classList.contains("light-theme") ? "light" : "dark";
      saveState();
    });
    $("btn-reset-progress").addEventListener("click", () => {
      if (confirm("Reset all saved answers, bookmarks, and exam history?")) {
        state = { answered: {}, flagged: {}, examHistory: [], theme: state.theme };
        saveState();
        refreshDashboard();
        renderExamHistory();
        updateMatchCount();
      }
    });
  }

  function refreshDashboard() {
    const total = questions.length;
    const ansEntries = Object.values(state.answered);
    const answeredCount = ansEntries.length;
    const correctCount = ansEntries.filter((a) => a.correct).length;
    const missedCount = ansEntries.filter((a) => !a.correct).length;
    const flaggedCount = Object.keys(state.flagged).length;

    $("global-progress-pill").textContent = `${answeredCount} / ${total} Answered`;
    $("overall-accuracy").textContent = answeredCount ? `${Math.round((correctCount / answeredCount) * 100)}%` : "--%";
    $("overall-answered-sub").textContent = `${answeredCount} of ${total} attempted`;
    $("missed-count").textContent = missedCount;
    $("flagged-count").textContent = flaggedCount;

    const container = $("domain-cards");
    container.innerHTML = "";
    Object.keys(DOMAIN_WEIGHTS).forEach((domain) => {
      const domQs = questions.filter((q) => q.domain === domain);
      const domAns = domQs.filter((q) => state.answered[q.id]);
      const domCorrect = domAns.filter((q) => state.answered[q.id].correct).length;
      const pct = domQs.length ? Math.round((domAns.length / domQs.length) * 100) : 0;
      const acc = domAns.length ? Math.round((domCorrect / domAns.length) * 100) : 0;

      const card = document.createElement("div");
      card.className = "domain-card";
      card.innerHTML = `
        <div>
          <div class="domain-card-head">
            <h4>${escapeHtml(domain)}</h4>
            <span class="weight-badge">${DOMAIN_WEIGHTS[domain]}% Exam</span>
          </div>
          <div class="domain-stats">
            ${domQs.length} Questions • ${domAns.length} Attempted${domAns.length ? ` (${acc}% acc)` : ""}
          </div>
          <div class="mini-bar"><div class="mini-bar-fill" style="width:${pct}%"></div></div>
        </div>
        <button class="btn btn-secondary btn-sm">Practice Domain →</button>
      `;
      card.querySelector("button").addEventListener("click", () => {
        $("filter-domain").value = domain;
        populateTopics();
        $("filter-status").value = "all";
        updateMatchCount();
        switchView("practice");
        $("practice-setup").classList.remove("hidden");
        $("quiz-runner").classList.add("hidden");
        $("quiz-results").classList.add("hidden");
      });
      container.appendChild(card);
    });
  }

  function bindDashboard() {
    $("dash-start-practice").addEventListener("click", () => {
      switchView("practice");
      $("practice-setup").classList.remove("hidden");
      $("quiz-runner").classList.add("hidden");
      $("quiz-results").classList.add("hidden");
    });
    $("dash-start-exam").addEventListener("click", startMockExam);
    $("dash-review-missed").addEventListener("click", () => {
      const missed = questions.filter((q) => state.answered[q.id] && !state.answered[q.id].correct);
      if (!missed.length) return alert("No missed questions recorded yet!");
      switchView("practice");
      startSession(shuffleArr(missed), "practice", "Review Missed");
    });
    $("dash-review-flagged").addEventListener("click", () => {
      const flagged = questions.filter((q) => state.flagged[q.id]);
      if (!flagged.length) return alert("No bookmarked questions yet!");
      switchView("practice");
      startSession(flagged, "practice", "Bookmarked Review");
    });
  }

  function populateTopics() {
    const dom = $("filter-domain").value;
    const topicSelect = $("filter-topic");
    const topics = Array.from(
      new Set(questions.filter((q) => dom === "all" || q.domain === dom).map((q) => q.topic))
    ).sort();
    topicSelect.innerHTML = `<option value="all">All Subtopics (${topics.length})</option>`;
    topics.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      topicSelect.appendChild(opt);
    });
  }

  function getFilteredQuestions() {
    const dom = $("filter-domain").value;
    const topic = $("filter-topic").value;
    const diff = $("filter-difficulty").value;
    const status = $("filter-status").value;

    return questions.filter((q) => {
      if (dom !== "all" && q.domain !== dom) return false;
      if (topic !== "all" && q.topic !== topic) return false;
      if (diff !== "all" && q.difficulty !== diff) return false;
      if (status === "unanswered" && state.answered[q.id]) return false;
      if (status === "missed" && (!state.answered[q.id] || state.answered[q.id].correct)) return false;
      if (status === "flagged" && !state.flagged[q.id]) return false;
      return true;
    });
  }

  function updateMatchCount() {
    const list = getFilteredQuestions();
    $("practice-match-count").textContent = `Matching questions: ${list.length}`;
  }

  function bindPracticeSetup() {
    $("filter-domain").addEventListener("change", () => {
      populateTopics();
      updateMatchCount();
    });
    ["filter-topic", "filter-difficulty", "filter-status"].forEach((id) => {
      $(id).addEventListener("change", updateMatchCount);
    });
    $("btn-begin-practice").addEventListener("click", () => {
      let pool = getFilteredQuestions();
      if (!pool.length) return alert("No questions match your selected filters.");
      if ($("practice-shuffle").checked) pool = shuffleArr(pool);
      const countVal = $("practice-count").value;
      if (countVal !== "all") pool = pool.slice(0, parseInt(countVal, 10));
      startSession(pool, "practice", "Practice Mode");
    });
  }

  function startMockExam() {
    const examPool = [];
    Object.entries(EXAM_QUOTA).forEach(([domain, count]) => {
      const domQs = shuffleArr(questions.filter((q) => q.domain === domain));
      examPool.push(...domQs.slice(0, count));
    });
    switchView("practice");
    startSession(shuffleArr(examPool), "exam", "Exam Simulator");
  }

  function bindExamView() {
    $("btn-launch-exam").addEventListener("click", startMockExam);
    renderExamHistory();
  }

  function renderExamHistory() {
    const list = $("exam-history-list");
    if (!state.examHistory.length) {
      list.textContent = "No mock exams completed yet.";
      return;
    }
    list.innerHTML = state.examHistory
      .slice()
      .reverse()
      .map(
        (h) => `
      <div class="history-row">
        <span>${new Date(h.date).toLocaleString()}</span>
        <span><strong>${h.score}/${h.total} (${h.pct}%)</strong> — ${h.pct >= 75 ? "✅ PASS" : "❌ FAIL"}</span>
      </div>`
      )
      .join("");
  }

  function startSession(pool, mode, label) {
    clearInterval(timerInterval);
    session = {
      mode,
      label,
      questions: pool,
      index: 0,
      responses: {}, // qIndex -> selectedOptionIndex
      secondsLeft: mode === "exam" ? 90 * 60 : 0,
      finished: false
    };

    $("practice-setup").classList.add("hidden");
    $("quiz-results").classList.add("hidden");
    $("quiz-runner").classList.remove("hidden");
    $("quiz-mode-badge").textContent = label;

    const timerEl = $("exam-timer");
    if (mode === "exam") {
      timerEl.classList.remove("hidden");
      updateTimerDisplay();
      timerInterval = setInterval(() => {
        session.secondsLeft--;
        updateTimerDisplay();
        if (session.secondsLeft <= 0) {
          clearInterval(timerInterval);
          finishSession();
        }
      }, 1000);
    } else {
      timerEl.classList.add("hidden");
    }

    renderNavGrid();
    renderQuestion();
  }

  function updateTimerDisplay() {
    const m = Math.floor(session.secondsLeft / 60);
    const s = session.secondsLeft % 60;
    $("exam-timer").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderQuestion() {
    const q = session.questions[session.index];
    const total = session.questions.length;
    const chosen = session.responses[session.index];
    const isPractice = session.mode === "practice";

    $("quiz-domain-badge").textContent = q.domain;
    $("quiz-topic-badge").textContent = q.topic;
    $("quiz-diff-badge").textContent = q.difficulty;
    $("quiz-q-counter").textContent = `Question ${session.index + 1} of ${total}`;

    const answeredInSession = Object.keys(session.responses).length;
    const correctInSession = Object.entries(session.responses).filter(
      ([idx, ans]) => session.questions[idx].answer === ans
    ).length;
    $("quiz-score-live").textContent = isPractice
      ? `Score: ${correctInSession} / ${answeredInSession}`
      : `Answered: ${answeredInSession} / ${total}`;

    $("quiz-progress-fill").style.width = `${((session.index + 1) / total) * 100}%`;
    $("question-text").textContent = `${session.index + 1}. ${q.question}`;

    const flagBtn = $("btn-flag-question");
    flagBtn.textContent = state.flagged[q.id] ? "★ Bookmarked" : "☆ Bookmark";

    const optList = $("options-list");
    optList.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      if (chosen !== undefined) {
        if (isPractice) {
          btn.disabled = true;
          if (idx === q.answer) btn.classList.add("correct");
          else if (idx === chosen) btn.classList.add("incorrect");
        } else if (idx === chosen) {
          btn.classList.add("selected");
        }
      }
      btn.innerHTML = `<span class="opt-letter">${letters[idx]}</span><span>${escapeHtml(optText)}</span>`;
      btn.addEventListener("click", () => selectOption(idx));
      optList.appendChild(btn);
    });

    const expBox = $("explanation-box");
    if (isPractice && chosen !== undefined) {
      const isRight = chosen === q.answer;
      expBox.classList.remove("hidden", "is-correct", "is-wrong");
      expBox.classList.add(isRight ? "is-correct" : "is-wrong");
      $("explanation-status").textContent = isRight
        ? "✅ Correct!"
        : `❌ Incorrect — Correct answer is ${letters[q.answer]}`;
      $("explanation-text").textContent = q.explanation;
      $("explanation-ref").textContent = q.reference ? `Reference: ${q.reference}` : "";
    } else {
      expBox.classList.add("hidden");
    }

    $("btn-prev-q").disabled = session.index === 0;
    $("btn-next-q").textContent = session.index === total - 1 ? "Finish Session" : "Next →";
    updateNavGrid();
  }

  function selectOption(optIdx) {
    const q = session.questions[session.index];
    if (session.mode === "practice" && session.responses[session.index] !== undefined) return;
    session.responses[session.index] = optIdx;
    state.answered[q.id] = { selected: optIdx, correct: optIdx === q.answer };
    saveState();
    renderQuestion();
  }

  function renderNavGrid() {
    const grid = $("question-nav-grid");
    grid.innerHTML = "";
    session.questions.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = "nav-dot";
      dot.textContent = idx + 1;
      dot.addEventListener("click", () => {
        session.index = idx;
        renderQuestion();
      });
      grid.appendChild(dot);
    });
  }

  function updateNavGrid() {
    const dots = $("question-nav-grid").children;
    for (let i = 0; i < dots.length; i++) {
      const q = session.questions[i];
      const resp = session.responses[i];
      const dot = dots[i];
      dot.className = "nav-dot";
      if (i === session.index) dot.classList.add("current");
      if (state.flagged[q.id]) dot.classList.add("flagged");
      if (resp !== undefined) {
        if (session.mode === "practice") {
          dot.classList.add(resp === q.answer ? "correct" : "incorrect");
        } else {
          dot.classList.add("answered");
        }
      }
    }
  }

  function bindQuizControls() {
    $("btn-prev-q").addEventListener("click", () => {
      if (session && session.index > 0) {
        session.index--;
        renderQuestion();
      }
    });
    $("btn-next-q").addEventListener("click", () => {
      if (!session) return;
      if (session.index < session.questions.length - 1) {
        session.index++;
        renderQuestion();
      } else {
        finishSession();
      }
    });
    $("btn-flag-question").addEventListener("click", () => {
      if (!session) return;
      const q = session.questions[session.index];
      if (state.flagged[q.id]) delete state.flagged[q.id];
      else state.flagged[q.id] = true;
      saveState();
      renderQuestion();
    });
    $("btn-toggle-nav").addEventListener("click", () => {
      $("question-nav-panel").classList.toggle("hidden");
      document.querySelector(".quiz-body-layout").classList.toggle("with-nav");
    });
    $("btn-finish-session").addEventListener("click", () => {
      if (confirm("Finish this session and view your results?")) finishSession();
    });
    $("btn-new-session").addEventListener("click", () => {
      $("quiz-results").classList.add("hidden");
      $("practice-setup").classList.remove("hidden");
      updateMatchCount();
    });
    $("btn-review-session-missed").addEventListener("click", () => {
      const missed = session.questions.filter((q, idx) => session.responses[idx] !== q.answer);
      if (!missed.length) return alert("You got 100% — nothing missed!");
      startSession(missed, "practice", "Review Missed");
    });
  }

  function finishSession() {
    clearInterval(timerInterval);
    session.finished = true;
    const total = session.questions.length;
    let correct = 0;
    const domStats = {};

    session.questions.forEach((q, idx) => {
      const resp = session.responses[idx];
      if (!domStats[q.domain]) domStats[q.domain] = { total: 0, correct: 0 };
      domStats[q.domain].total++;
      if (resp === q.answer) {
        correct++;
        domStats[q.domain].correct++;
      }
    });

    const pct = Math.round((correct / total) * 100);
    if (session.mode === "exam") {
      state.examHistory.push({ date: Date.now(), score: correct, total, pct });
      saveState();
    }

    $("quiz-runner").classList.add("hidden");
    $("quiz-results").classList.remove("hidden");
    $("results-pct").textContent = `${pct}%`;
    $("results-pct").style.borderColor = pct >= 75 ? "var(--success)" : "var(--danger)";
    $("results-verdict").textContent =
      pct >= 75 ? "🎉 Passed (75%+ Benchmark Met)" : "📘 Keep Practicing (<75%)";
    $("results-summary-text").textContent = `You answered ${correct} out of ${total} questions correctly.`;

    $("results-domain-breakdown").innerHTML = Object.entries(domStats)
      .map(([d, s]) => {
        const dpct = Math.round((s.correct / s.total) * 100);
        return `<div class="breakdown-item"><strong>${escapeHtml(d)}</strong><br>${s.correct}/${s.total} (${dpct}%)</div>`;
      })
      .join("");

    const letters = ["A", "B", "C", "D"];
    $("results-review-list").innerHTML = session.questions
      .map((q, idx) => {
        const resp = session.responses[idx];
        const ok = resp === q.answer;
        return `
        <div class="review-item">
          <div><strong>${idx + 1}. ${ok ? "✅" : "❌"} ${escapeHtml(q.question)}</strong></div>
          <div style="font-size:0.88rem;color:var(--text-muted);margin:4px 0;">
            Your answer: ${resp !== undefined ? `${letters[resp]}. ${escapeHtml(q.options[resp])}` : "Unanswered"} |
            Correct: <strong>${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}</strong>
          </div>
          <div style="font-size:0.88rem;">${escapeHtml(q.explanation)}</div>
        </div>`;
      })
      .join("");

    refreshDashboard();
  }

  function bindKeyboard() {
    document.addEventListener("keydown", (e) => {
      if (!session || $("quiz-runner").classList.contains("hidden")) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      const key = e.key.toLowerCase();
      if (["1", "2", "3", "4"].includes(key)) selectOption(parseInt(key, 10) - 1);
      else if (["a", "b", "c", "d"].includes(key)) selectOption(["a", "b", "c", "d"].indexOf(key));
      else if (key === "n" || e.key === "ArrowRight") $("btn-next-q").click();
      else if (key === "p" || e.key === "ArrowLeft") $("btn-prev-q").click();
      else if (key === "f") $("btn-flag-question").click();
    });
  }

  function bindBankView() {
    $("bank-search").addEventListener("input", () => {
      bankRenderLimit = 60;
      renderBank();
    });
    $("bank-domain-filter").addEventListener("change", () => {
      bankRenderLimit = 60;
      renderBank();
    });
    $("btn-toggle-all-answers").addEventListener("click", () => {
      showAllBankAnswers = !showAllBankAnswers;
      renderBank();
    });
  }

  function renderBank() {
    const query = $("bank-search").value.trim().toLowerCase();
    const dom = $("bank-domain-filter").value;
    const filtered = questions.filter((q) => {
      if (dom !== "all" && q.domain !== dom) return false;
      if (!query) return true;
      return (
        q.question.toLowerCase().includes(query) ||
        q.topic.toLowerCase().includes(query) ||
        q.explanation.toLowerCase().includes(query) ||
        q.options.some((o) => o.toLowerCase().includes(query))
      );
    });

    $("bank-count").textContent = `Showing ${Math.min(bankRenderLimit, filtered.length)} of ${filtered.length} matching questions`;
    const letters = ["A", "B", "C", "D"];
    const slice = filtered.slice(0, bankRenderLimit);

    const listEl = $("bank-list");
    listEl.innerHTML = slice
      .map(
        (q) => `
      <div class="bank-item">
        <div class="bank-item-meta">
          <span class="badge">${escapeHtml(q.id)}</span>
          <span class="badge">${escapeHtml(q.domain)}</span>
          <span class="badge">${escapeHtml(q.topic)}</span>
          <span class="badge">${escapeHtml(q.difficulty)}</span>
        </div>
        <div class="bank-item-q">${escapeHtml(q.question)}</div>
        <ol class="bank-item-opts" type="A">
          ${q.options.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
        </ol>
        ${
          showAllBankAnswers
            ? `<div class="bank-item-ans"><strong>Answer: ${letters[q.answer]}</strong> — ${escapeHtml(q.explanation)}</div>`
            : ""
        }
      </div>`
      )
      .join("");

    if (filtered.length > bankRenderLimit) {
      const moreBtn = document.createElement("button");
      moreBtn.className = "btn btn-secondary";
      moreBtn.textContent = `Load More (${filtered.length - bankRenderLimit} remaining)`;
      moreBtn.addEventListener("click", () => {
        bankRenderLimit += 80;
        renderBank();
      });
      listEl.appendChild(moreBtn);
    }
  }

  function shuffleArr(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  document.addEventListener("DOMContentLoaded", init);
})();
