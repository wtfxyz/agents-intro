import { ui, lessons, badges, getText, getBadgeName } from "./content.js";
import * as store from "./store.js";

// ===== Состояние приложения =====
let state = store.load();
let currentLessonId = null;

// Streak обновляется при каждом визите
const streakRes = store.touchStreak(state);
store.touchDaily(state);
store.save(state);

// Применяем тему и язык
applyTheme(state.prefs.theme);
applyLangAttr(state.prefs.lang);

// Показываем приветственный streak-тост при возврате
if (streakRes.changed && streakRes.count > 1) {
  setTimeout(() => toast(getText(state.prefs.lang, "streakUp", { n: streakRes.count }), "xp"), 400);
}

// ===== Тема =====
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("themeBtn");
  btn.textContent = theme === "dark" ? "🌙" : "☀️";
}
document.getElementById("themeBtn").addEventListener("click", () => {
  state.prefs.theme = state.prefs.theme === "dark" ? "light" : "dark";
  applyTheme(state.prefs.theme);
  store.save(state);
});

// ===== Язык =====
function applyLangAttr(lang) {
  document.documentElement.setAttribute("lang", lang === "kr" ? "ko" : lang);
}
const langSelect = document.getElementById("langSelect");
langSelect.value = state.prefs.lang;
langSelect.addEventListener("change", (e) => {
  state.prefs.lang = e.target.value;
  applyLangAttr(state.prefs.lang);
  store.save(state);
  renderAll();
});

// ===== Меню мобильное =====
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

// ===== Сброс =====
document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm(getText(state.prefs.lang, "resetConfirm"))) {
    store.reset();
    state = store.load();
    renderAll();
  }
});

// ===== Тосты =====
function toast(msg, type = "") {
  const el = document.createElement("div");
  el.className = "toast " + type;
  el.textContent = msg;
  document.getElementById("toastContainer").appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// ===== Роутер (hash) =====
function getLessonIdFromHash() {
  const m = location.hash.match(/^#\/lesson\/([a-z]+)/);
  return m ? m[1] : lessons[0].id;
}
window.addEventListener("hashchange", () => {
  renderContent();
  renderSidebar();
  document.getElementById("sidebar").classList.remove("open");
});

// ===== Вспомогательное: перевод =====
const t = (key, vars) => getText(state.prefs.lang, key, vars);

// ===== Рендер всего =====
function renderAll() {
  renderTopbar();
  renderSidebar();
  renderContent();
}

function renderTopbar() {
  document.getElementById("xpValue").textContent = state.xp;
  document.getElementById("streakValue").textContent = state.streak.count;
}

function renderSidebar() {
  const { level, current, needed } = store.levelInfo(state.xp);
  document.getElementById("levelBadge").textContent = level;
  document.getElementById("levelTitle").textContent = `${t("level")} ${level}`;
  document.getElementById("levelXp").textContent = `${current} / ${needed} XP`;
  document.getElementById("levelProgressFill").style.width = `${(current / needed) * 100}%`;

  // Daily
  const daily = state.daily;
  const dailyCard = document.getElementById("dailyCard");
  const done = daily.count >= store.DAILY_GOAL;
  dailyCard.classList.toggle("done", done);
  dailyCard.innerHTML = `<span>🎯 ${t("dailyGoal")}: ${Math.min(daily.count, store.DAILY_GOAL)}/${store.DAILY_GOAL}</span>
    <span class="daily-check">${done ? "✓ " + t("dailyDone") : ""}</span>`;

  // Badges
  const grid = document.getElementById("badgesGrid");
  grid.innerHTML = Object.entries(badges).map(([k, b]) => {
    const unlocked = state.badges.includes(k);
    return `<div class="badge ${unlocked ? "unlocked" : ""}" title="${getBadgeName(state.prefs.lang, k)}">${b.icon}</div>`;
  }).join("");

  // Lessons nav
  const nav = document.getElementById("lessonsNav");
  nav.innerHTML = "";
  lessons.forEach((l, i) => {
    const data = l.i18n[state.prefs.lang];
    const done = state.lessons[l.id]?.done;
    const active = l.id === currentLessonId;
    const btn = document.createElement("a");
    btn.href = `#/lesson/${l.id}`;
    btn.className = `lesson-link ${done ? "done" : ""} ${active ? "active" : ""}`;
    btn.innerHTML = `
      <span class="lesson-check">${done ? "✓" : i + 1}</span>
      <span class="lesson-icon">${l.icon}</span>
      <span>${data.title}</span>
    `;
    btn.addEventListener("click", () => store.markVisited(state, l.id));
    nav.appendChild(btn);
  });

  document.getElementById("badgesTitle").textContent = t("achievements");
  document.getElementById("resetBtn").textContent = t("reset");
}

// ===== Рендер урока =====
function renderContent() {
  currentLessonId = getLessonIdFromHash();
  const lesson = lessons.find((l) => l.id === currentLessonId) || lessons[0];
  currentLessonId = lesson.id;
  store.markVisited(state, lesson.id);

  const data = lesson.i18n[state.prefs.lang];
  const container = document.getElementById("content");
  container.innerHTML = "";

  const tag = document.createElement("span");
  tag.className = "lesson-tag";
  tag.textContent = data.tag;
  container.appendChild(tag);

  const title = document.createElement("h1");
  title.className = "lesson-title";
  title.textContent = data.title;
  container.appendChild(title);

  data.blocks.forEach((b) => container.appendChild(renderBlock(b, lesson)));

  // Квиз
  container.appendChild(renderQuiz(lesson, data.quiz));

  // Футер
  const footer = document.createElement("div");
  footer.className = "lesson-footer";
  const prev = lessons[lessons.indexOf(lesson) - 1];
  const next = lessons[lessons.indexOf(lesson) + 1];
  footer.innerHTML = `
    ${prev ? `<a href="#/lesson/${prev.id}" class="btn secondary">← ${t("prev")}</a>` : "<span></span>"}
    ${next ? `<a href="#/lesson/${next.id}" class="btn">${t("next")} →</a>` : ""}
  `;
  container.appendChild(footer);
}

function renderBlock(block, lesson) {
  const wrap = document.createElement("div");
  wrap.className = "lesson-block";

  switch (block.type) {
    case "text":
      wrap.innerHTML = `<p>${block.md}</p>`;
      break;
    case "list":
      wrap.innerHTML = `<ul>${block.items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
      break;
    case "analogy":
      wrap.innerHTML = `<div class="analogy"><div class="analogy-title">${block.title}</div><p>${block.md}</p></div>`;
      break;
    case "grid":
      wrap.innerHTML = `<div class="grid-cards">${block.items.map((it) => `
        <div class="grid-card">
          <div style="font-size:1.6rem; margin-bottom:6px;">${it.icon}</div>
          <div class="grid-card-title">${it.title}</div>
          <div style="font-size:.88rem; color: var(--muted);">${it.desc}</div>
        </div>`).join("")}</div>`;
      break;
    case "table":
      wrap.innerHTML = `<div class="table-wrap"><table>
        <thead><tr>${block.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
        <tbody>${block.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>`;
      break;
    case "code":
      wrap.innerHTML = `<pre class="code">${block.code.replace(/</g, "&lt;")}</pre>`;
      break;
    case "simulator":
      wrap.appendChild(buildSimulator());
      break;
  }
  return wrap;
}

// ===== Квиз =====
function renderQuiz(lesson, quiz) {
  const q = document.createElement("div");
  q.className = "quiz";
  const alreadyDone = state.lessons[lesson.id]?.done;
  const alreadyCorrect = state.lessons[lesson.id]?.quiz;

  q.innerHTML = `<div class="quiz-title">🎯 ${t("quiz")}</div>
    <div class="quiz-q">${quiz.q}</div>
    <div class="quiz-options"></div>
    <div class="quiz-feedback"></div>`;

  const options = q.querySelector(".quiz-options");
  quiz.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt";
    btn.textContent = opt;
    btn.disabled = alreadyDone && alreadyCorrect;
    if (alreadyDone && alreadyCorrect && idx === quiz.correct) btn.classList.add("correct");
    btn.addEventListener("click", () => handleQuizAnswer(lesson, quiz, idx, q));
    options.appendChild(btn);
  });

  if (alreadyDone && alreadyCorrect) {
    q.querySelector(".quiz-feedback").textContent = t("lessonDone") + " ✓";
    q.querySelector(".quiz-feedback").className = "quiz-feedback ok";
  }
  return q;
}

function handleQuizAnswer(lesson, quiz, idx, quizEl) {
  const buttons = quizEl.querySelectorAll(".quiz-opt");
  const feedback = quizEl.querySelector(".quiz-feedback");
  const isCorrect = idx === quiz.correct;

  buttons.forEach((b) => (b.disabled = true));

  if (isCorrect) {
    buttons[idx].classList.add("correct");
    feedback.textContent = t("correct", { xp: 50 });
    feedback.className = "quiz-feedback ok";

    const result = store.completeLesson(state, lesson.id, true);
    renderTopbar();
    renderSidebar();

    if (result.gained > 0) toast(`+${result.gained} XP`, "xp");
    result.newBadges.forEach((k) => {
      toast(t("badgeUnlocked", { name: getBadgeName(state.prefs.lang, k) }), "success");
    });
    if (result.levelUp) {
      toast(t("levelUp", { n: result.newLevel }), "level");
    }
  } else {
    buttons[idx].classList.add("wrong");
    feedback.textContent = t("wrong");
    feedback.className = "quiz-feedback err";
    // Возможность попробовать снова
    setTimeout(() => {
      buttons.forEach((b) => (b.disabled = false));
      buttons[idx].classList.remove("wrong");
      feedback.textContent = "";
    }, 1200);
  }
}

// ===== Симулятор =====
function buildSimulator() {
  const wrap = document.createElement("div");
  wrap.className = "simulator";

  // Локальный state симулятора (не сохраняется в localStorage — учебный тренажёр)
  const simState = [
    { name: "Tier 1: Gemini 2.5", limit: 3, used: 0, cool: false },
    { name: "Tier 2: Groq GPT-OSS", limit: 3, used: 0, cool: false },
    { name: "Tier 3: OpenRouter :free", limit: 4, used: 0, cool: false },
    { name: "Tier 4: Cloudflare", limit: 99, used: 0, cool: false },
  ];
  let contextTokens = 450;

  const controls = document.createElement("div");
  controls.className = "sim-controls";
  controls.innerHTML = `
    <button class="btn" data-action="send">${t("simSend")}</button>
    <button class="btn danger" data-action="force">${t("simForce")}</button>
    <button class="btn secondary" data-action="reset">${t("simReset")}</button>
  `;
  wrap.appendChild(controls);

  const tiers = document.createElement("div");
  wrap.appendChild(tiers);

  const log = document.createElement("div");
  log.className = "sim-log";
  wrap.appendChild(log);

  function render(activeIdx = -1) {
    tiers.innerHTML = simState.map((m, i) => `
      <div class="sim-tier ${i === activeIdx ? "active" : ""} ${m.cool ? "cool" : ""}">
        <div>
          <strong>${m.name}</strong>
          <small>${m.used}/${m.limit} ${state.prefs.lang === "ru" ? "запр/мин" : state.prefs.lang === "kr" ? "요청/분" : "req/min"} · ${contextTokens} tokens</small>
        </div>
        <span class="pill ${m.cool ? "cool" : "ready"}">${m.cool ? t("simCool") : t("simReady")}</span>
      </div>
    `).join("");
  }

  function addLog(msg, color) {
    const line = document.createElement("div");
    line.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
    if (color) line.style.color = color;
    log.appendChild(line);
    log.scrollTop = log.scrollHeight;
  }

  function send(force429) {
    const idx = simState.findIndex((m) => !m.cool && m.used < m.limit);
    if (idx === -1) {
      addLog("⛔ " + (state.prefs.lang === "ru" ? "Все модели на паузе" : state.prefs.lang === "kr" ? "모든 모델 일시정지" : "All models paused"), "#FF3333");
      return;
    }
    const cur = simState[idx];
    if (force429) {
      cur.cool = true;
      addLog(`💥 ${cur.name} → HTTP 429`, "#FF3333");
      render(idx);
      setTimeout(() => send(false), 300);
      return;
    }
    cur.used++;
    contextTokens += 180;
    if (cur.used >= cur.limit) cur.cool = true;
    addLog(`✅ ${cur.name} — OK`, "#33CC33");
    render(idx);
  }

  function reset() {
    simState.forEach((m) => { m.used = 0; m.cool = false; });
    contextTokens = 450;
    log.innerHTML = "";
    addLog("🔄 Reset", "#33CCFF");
    render(-1);
  }

  controls.addEventListener("click", (e) => {
    const action = e.target.getAttribute("data-action");
    if (action === "send") send(false);
    if (action === "force") send(true);
    if (action === "reset") reset();
  });

  render(-1);
  return wrap;
}

// ===== Старт =====
renderAll();