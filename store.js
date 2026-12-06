// Единственный модуль, который знает про localStorage и правила геймификации.
// Всё остальное (app.js) — только читает и вызывает методы.

import { lessons, badges } from "./content.js";

const KEY = "agent-intro-v1";
const DAILY_GOAL = 1;

const defaultState = () => ({
  version: 1,
  lessons: {},                        // { id: { done: true, quiz: true, ts } }
  xp: 0,
  badges: [],                         // ['firstStep', ...]
  streak: { count: 0, lastActive: null },
  daily: { date: null, count: 0 },
  prefs: { lang: null, theme: null },
});

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...defaultState(), ...JSON.parse(raw) };
  } catch {}
  const s = defaultState();
  // Автоопределение языка и темы
  const bl = (navigator.language || "en").slice(0, 2);
  s.prefs.lang = bl === "ru" ? "ru" : bl === "ko" ? "kr" : "en";
  s.prefs.theme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  return s;
}

export function save(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function reset() {
  localStorage.removeItem(KEY);
}

const dateKey = (d) => d.toISOString().slice(0, 10);

// ===== Уровни =====
export const xpForLevel = (lvl) => lvl * 100;
export function levelInfo(xp) {
  const level = Math.floor(xp / 100) + 1;
  const cur = xp % 100;
  return { level, current: cur, needed: 100 };
}

// ===== Streak =====
export function touchStreak(state) {
  const today = dateKey(new Date());
  if (state.streak.lastActive === today) return { changed: false };
  const yesterday = dateKey(new Date(Date.now() - 86400000));
  const prev = state.streak.count;
  state.streak.count = state.streak.lastActive === yesterday ? prev + 1 : 1;
  state.streak.lastActive = today;
  return { changed: true, count: state.streak.count };
}

// ===== Ежедневная цель =====
export function touchDaily(state) {
  const today = dateKey(new Date());
  if (state.daily.date !== today) {
    state.daily = { date: today, count: 0 };
  }
  return state.daily;
}

// ===== Значки =====
function tryUnlock(state, key) {
  if (state.badges.includes(key)) return null;
  state.badges.push(key);
  return key;
}

function checkBadges(state) {
  const unlocked = [];
  const doneIds = Object.keys(state.lessons).filter((id) => state.lessons[id].done);
  const quizAllCorrect = lessons.every((l) => state.lessons[l.id]?.quiz === true);

  if (doneIds.length >= 1) { const u = tryUnlock(state, "firstStep"); if (u) unlocked.push(u); }
  if (doneIds.length === lessons.length) { const u = tryUnlock(state, "finisher"); if (u) unlocked.push(u); }
  if (state.lessons["code"]?.done) { const u = tryUnlock(state, "coder"); if (u) unlocked.push(u); }
  if (quizAllCorrect) { const u = tryUnlock(state, "quizMaster"); if (u) unlocked.push(u); }
  if (state.streak.count >= 3) { const u = tryUnlock(state, "streak3"); if (u) unlocked.push(u); }
  if (state.streak.count >= 7) { const u = tryUnlock(state, "streak7"); if (u) unlocked.push(u); }
  // «Explorer»: урок открывался — считаем через отдельный флаг визита
  // (мы устанавливаем visited: true при навигации)
  const visitedAll = lessons.every((l) => state.lessons[l.id]?.visited || state.lessons[l.id]?.done);
  if (visitedAll) { const u = tryUnlock(state, "explorer"); if (u) unlocked.push(u); }
  return unlocked;
}

// ===== Действия =====
export function markVisited(state, lessonId) {
  state.lessons[lessonId] = state.lessons[lessonId] || {};
  state.lessons[lessonId].visited = true;
  save(state);
}

export function completeLesson(state, lessonId, quizCorrect) {
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return { gained: 0, newBadges: [], levelUp: false };

  const before = state.lessons[lessonId] || {};
  const already = before.done;
  let gained = 0;

  // Опыт за первое прохождение
  if (!already) gained += lesson.xp;
  // Бонус за верный квиз (только один раз)
  if (quizCorrect && !before.quiz) gained += 50;

  const prevLevel = levelInfo(state.xp).level;
  state.lessons[lessonId] = { ...before, done: true, quiz: before.quiz || quizCorrect, ts: Date.now() };
  state.xp += gained;

  // Streak и daily обновляем только при первом «done»
  if (!already) {
    state.daily.count = (state.daily.count || 0) + 1;
    if (state.streak.lastActive !== dateKey(new Date())) touchStreak(state);
  }

  const newBadges = checkBadges(state);
  const newLevel = levelInfo(state.xp).level;
  save(state);

  return { gained, newBadges, levelUp: newLevel > prevLevel, newLevel, dailyCount: state.daily.count };
}

export { DAILY_GOAL };
