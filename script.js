/* ---------------- Storage ---------------- */

const QUESTIONS_KEY = "trivia_arena_questions";
const LEADERBOARD_KEY = "trivia_arena_leaderboard";

const DEFAULT_QUESTIONS = [
  {
    id: "d1",
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correctIndex: 2,
    timeLimit: 30,
  },
  {
    id: "d2",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctIndex: 1,
    timeLimit: 30,
  },
  {
    id: "d3",
    question: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    correctIndex: 2,
    timeLimit: 30,
  },
  {
    id: "d4",
    question: "What does 'HTML' stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Logic",
      "Home Tool Markup Language",
    ],
    correctIndex: 0,
    timeLimit: 30,
  },
  {
    id: "d5",
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"],
    correctIndex: 2,
    timeLimit: 30,
  },
];

function loadQuestions() {
  try {
    const raw = localStorage.getItem(QUESTIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed) && parsed.length) return parsed;
  } catch (e) {
    /* corrupted storage falls through to defaults */
  }
  return [...DEFAULT_QUESTIONS];
}

function saveQuestions() {
  localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions));
}

function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveLeaderboard() {
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
}

/* ---------------- State ---------------- */

let questions = loadQuestions();
let leaderboard = loadLeaderboard();

let editingQuestionId = null;

const game = {
  order: [],
  current: 0,
  correctCount: 0,
  times: [],
  totalTime: 0,
  timerId: null,
  timeLeft: 0,
  questionStart: 0,
  answered: false,
  finished: false,
};

/* ---------------- DOM helpers ---------------- */

const $ = (id) => document.getElementById(id);

function showView(name) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  $("view-" + name).classList.add("active");
  window.scrollTo({ top: 0 });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

let toastTimer = null;
function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
}

function formatMs(ms) {
  const totalSeconds = ms / 1000;
  return totalSeconds >= 60
    ? `${Math.floor(totalSeconds / 60)}m ${Math.round(totalSeconds % 60)}s`
    : `${totalSeconds.toFixed(1)}s`;
}

/* ---------------- Editor ---------------- */

function renderQuestionList() {
  const list = $("question-list");
  list.innerHTML = "";
  $("question-count").textContent = questions.length;

  if (!questions.length) {
    list.innerHTML = '<li class="empty">No questions yet. Add one on the left!</li>';
    return;
  }

  questions.forEach((q) => {
    const li = document.createElement("li");
    li.className = "question-item";
    li.innerHTML = `
      <div class="q-text">${escapeHtml(q.question)}</div>
      <div class="q-meta">✔ ${escapeHtml(q.options[q.correctIndex])} · ⏱ ${q.timeLimit}s</div>
      <div class="q-actions">
        <button class="btn small outline" data-action="edit">Edit</button>
        <button class="btn small danger" data-action="delete">Delete</button>
      </div>
    `;
    li.querySelector('[data-action="edit"]').addEventListener("click", () => startEditQuestion(q.id));
    li.querySelector('[data-action="delete"]').addEventListener("click", () => deleteQuestion(q.id));
    list.appendChild(li);
  });
}

function resetQuestionForm() {
  editingQuestionId = null;
  $("form-title").textContent = "Add a new question";
  $("question-form").reset();
  $("q-time").value = 30;
  document.querySelector('input[name="correct-option"][value="0"]').checked = true;
  $("btn-cancel-edit").classList.add("hidden");
}

function startEditQuestion(id) {
  const q = questions.find((item) => item.id === id);
  if (!q) return;
  editingQuestionId = id;
  $("form-title").textContent = "Edit question";
  $("q-text").value = q.question;
  document.querySelectorAll(".q-option").forEach((input) => {
    input.value = q.options[Number(input.dataset.index)] || "";
  });
  document.querySelector(`input[name="correct-option"][value="${q.correctIndex}"]`).checked = true;
  $("q-time").value = q.timeLimit;
  $("btn-cancel-edit").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteQuestion(id) {
  if (!confirm("Delete this question?")) return;
  questions = questions.filter((q) => q.id !== id);
  saveQuestions();
  renderQuestionList();
  toast("Question deleted");
}

$("question-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("q-text").value.trim();
  const options = [...document.querySelectorAll(".q-option")].map((input) => input.value.trim());
  if (!text || options.some((opt) => !opt)) {
    toast("Fill in the question and all four options");
    return;
  }
  const correctIndex = Number(document.querySelector('input[name="correct-option"]:checked').value);
  const timeLimit = Math.min(300, Math.max(5, Number($("q-time").value) || 30));

  if (editingQuestionId) {
    const q = questions.find((item) => item.id === editingQuestionId);
    if (q) {
      q.question = text;
      q.options = options;
      q.correctIndex = correctIndex;
      q.timeLimit = timeLimit;
    }
    toast("Question updated");
  } else {
    questions.push({
      id: "q" + Date.now() + Math.random().toString(36).slice(2, 7),
      question: text,
      options,
      correctIndex,
      timeLimit,
    });
    toast("Question added");
  }

  saveQuestions();
  resetQuestionForm();
  renderQuestionList();
});

$("btn-cancel-edit").addEventListener("click", resetQuestionForm);

$("btn-reset-questions").addEventListener("click", () => {
  if (!confirm("Replace all current questions with the default set?")) return;
  questions = [...DEFAULT_QUESTIONS];
  saveQuestions();
  resetQuestionForm();
  renderQuestionList();
  toast("Default questions restored");
});

/* ---------------- Quiz ---------------- */

function startQuiz() {
  if (!questions.length) {
    toast("No questions available — ask the editor to add some!");
    return;
  }
  game.order = [...questions];
  game.current = 0;
  game.correctCount = 0;
  game.times = [];
  game.totalTime = 0;
  game.finished = false;
  clearInterval(game.timerId);
  showView("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = game.order[game.current];
  game.answered = false;

  $("quiz-progress").textContent = `Question ${game.current + 1} / ${game.order.length}`;
  $("quiz-score-live").textContent = `Correct: ${game.correctCount}`;
  $("question-last-time").textContent = game.times.length
    ? `Last answer: ${formatMs(game.times[game.times.length - 1])}`
    : "";
  $("quiz-question").textContent = q.question;
  $("question-timer").textContent = `${q.timeLimit}s`;

  const optionsEl = $("quiz-options");
  optionsEl.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `<strong>${letters[i]}.</strong> ${escapeHtml(opt)}`;
    btn.addEventListener("click", () => answerQuestion(i));
    optionsEl.appendChild(btn);
  });

  startTimer(q.timeLimit);
}

function startTimer(limit) {
  game.timeLeft = limit;
  game.questionStart = Date.now();
  updateTimerBar();
  clearInterval(game.timerId);
  game.timerId = setInterval(() => {
    game.timeLeft -= 0.1;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      updateTimerBar();
      clearInterval(game.timerId);
      answerQuestion(null);
      return;
    }
    updateTimerBar();
  }, 100);
}

function updateTimerBar() {
  const q = game.order[game.current];
  const ratio = game.timeLeft / q.timeLimit;
  const bar = $("timer-bar");
  bar.style.width = `${ratio * 100}%`;
  bar.classList.toggle("warning", ratio <= 0.5 && ratio > 0.2);
  bar.classList.toggle("danger", ratio <= 0.2);
  $("question-timer").textContent = `${Math.ceil(game.timeLeft)}s`;
}

function answerQuestion(index) {
  if (game.answered || game.finished) return;
  game.answered = true;
  clearInterval(game.timerId);

  const q = game.order[game.current];
  const elapsed = Date.now() - game.questionStart;
  game.times.push(elapsed);
  game.totalTime += elapsed;

  const buttons = [...document.querySelectorAll(".option-btn")];
  buttons.forEach((btn) => (btn.disabled = true));
  buttons[q.correctIndex].classList.add("correct");

  if (index === q.correctIndex) {
    game.correctCount += 1;
    toast(`Correct! (${formatMs(elapsed)})`);
  } else {
    if (index !== null) buttons[index].classList.add("wrong");
    toast(index === null ? `Time's up! Answer: ${q.options[q.correctIndex]}` : "Wrong answer!");
  }

  $("quiz-score-live").textContent = `Correct: ${game.correctCount}`;
  setTimeout(nextQuestion, 1300);
}

function nextQuestion() {
  if (game.finished) return;
  game.current += 1;
  if (game.current >= game.order.length) {
    finishGame();
  } else {
    renderQuestion();
  }
}

function finishGame() {
  game.finished = true;
  clearInterval(game.timerId);
  renderResults();
  showView("results");
}

/* ---------------- Results ---------------- */

let pendingScore = null;

function renderResults() {
  const total = game.order.length;
  const avg = game.times.length
    ? game.times.reduce((a, b) => a + b, 0) / game.times.length
    : 0;

  $("results-summary").innerHTML = `
    <div class="stat-box">
      <div class="stat-value">${game.correctCount}/${total}</div>
      <div class="stat-label">Correct answers</div>
    </div>
    <div class="stat-box">
      <div class="stat-value">${formatMs(game.totalTime)}</div>
      <div class="stat-label">Total time</div>
    </div>
    <div class="stat-box">
      <div class="stat-value">${formatMs(avg)}</div>
      <div class="stat-label">Avg / question</div>
    </div>
  `;

  $("player-name").value = "";
  pendingScore = {
    name: null,
    correct: game.correctCount,
    total,
    totalTime: game.totalTime,
    date: new Date().toISOString(),
  };
}

$("name-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("player-name").value.trim();
  if (!name) {
    toast("Please type a username (or save as anonymous)");
    return;
  }
  pendingScore.name = name;
  commitScore();
});

$("btn-anonymous").addEventListener("click", () => {
  pendingScore.name = "Anonymous";
  commitScore();
});

function commitScore() {
  leaderboard.push(pendingScore);
  saveLeaderboard();
  pendingScore = null;
  toast("Score saved to the leaderboard!");
  renderLeaderboard();
  showView("leaderboard");
}

/* ---------------- Leaderboard ---------------- */

function renderLeaderboard() {
  const body = $("leaderboard-body");
  const empty = $("leaderboard-empty");
  body.innerHTML = "";

  if (!leaderboard.length) {
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  const sorted = [...leaderboard].sort((a, b) => {
    if (b.correct !== a.correct) return b.correct - a.correct;
    return a.totalTime - b.totalTime;
  });

  sorted.forEach((entry, i) => {
    const avg = entry.total ? entry.totalTime / entry.total : 0;
    const tr = document.createElement("tr");
    const nameHtml =
      entry.name === "Anonymous"
        ? `<span class="anon-tag">Anonymous</span>`
        : escapeHtml(entry.name);
    tr.innerHTML = `
      <td class="rank-${i + 1}">${i + 1}</td>
      <td>${nameHtml}</td>
      <td>${entry.correct} / ${entry.total}</td>
      <td>${formatMs(entry.totalTime)}</td>
      <td>${formatMs(avg)}</td>
      <td>${new Date(entry.date).toLocaleDateString()}</td>
    `;
    body.appendChild(tr);
  });
}

$("btn-clear-leaderboard").addEventListener("click", () => {
  if (!confirm("Clear all leaderboard scores?")) return;
  leaderboard = [];
  saveLeaderboard();
  renderLeaderboard();
  toast("Leaderboard cleared");
});

/* ---------------- Navigation ---------------- */

$("btn-role-player").addEventListener("click", startQuiz);
$("btn-role-editor").addEventListener("click", () => {
  renderQuestionList();
  showView("editor");
});

$("nav-home").addEventListener("click", () => {
  if (game.timerId) {
    clearInterval(game.timerId);
    game.finished = true;
  }
  showView("home");
});

$("nav-leaderboard").addEventListener("click", () => {
  renderLeaderboard();
  showView("leaderboard");
});

$("btn-quit-quiz").addEventListener("click", () => {
  clearInterval(game.timerId);
  game.finished = true;
  toast("Game quit — score not saved");
  showView("home");
});

/* ---------------- Init ---------------- */

renderQuestionList();
renderLeaderboard();
showView("home");
