/**
 * Main Application Entry & Router Controller.
 * Orchestrates navigation, persistent localStorage state, mobile drawer,
 * live toasts, and view lifecycle cleanup.
 */
import { icon } from "./icons.js";
import { TOPICS } from "./data/topics.js";
import {
  loadState, recordAnswer, recordTestComplete, updateGameRecord, resetAllProgress
} from "./engine/storage.js";
import { renderHomeView } from "./views/homeView.js";
import { mountQuizView } from "./views/quizView.js";
import { mountGamesHubView } from "./views/gamesHubView.js";
import { renderNotesView } from "./views/notesView.js";
import { renderStatsView } from "./views/statsView.js";

const NAV_ITEMS = [
  { id: "home", label: "Bosh sahifa", icon: "home" },
  { id: "quiz", label: "Test rejimi", icon: "quiz" },
  { id: "games", label: "O‘yinlar markazi", icon: "games" },
  { id: "notes", label: "Formulalar", icon: "book" },
  { id: "stats", label: "Statistika", icon: "chart" }
];

let appState = loadState();
let currentRoute = "home";
let activeViewHandle = null;
let pendingQuizConfig = null;
let pendingGameId = null;

const viewRoot = document.getElementById("view-root");
const navRoot = document.getElementById("main-nav");
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("sidebar-backdrop");
const menuBtn = document.getElementById("mobile-menu-btn");
const closeBtn = document.getElementById("sidebar-close-btn");

function initChrome() {
  document.getElementById("sidebar-brand-icon").innerHTML = icon("brand");
  document.getElementById("mobile-brand-icon").innerHTML = icon("brand");
  document.getElementById("mobile-menu-icon").innerHTML = icon("menu");
  document.getElementById("sidebar-close-icon").innerHTML = icon("close");

  navRoot.innerHTML = NAV_ITEMS.map((item) => `
    <button type="button" class="nav-item" data-nav="${item.id}">
      ${icon(item.icon)}
      <span>${item.label}</span>
    </button>
  `).join("");

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      navigate(el.dataset.nav);
    });
  });

  menuBtn.addEventListener("click", () => toggleDrawer(true));
  closeBtn.addEventListener("click", () => toggleDrawer(false));
  backdrop.addEventListener("click", () => toggleDrawer(false));

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("is-open")) {
      toggleDrawer(false);
    }
  });
}

function toggleDrawer(open) {
  sidebar.classList.toggle("is-open", open);
  backdrop.hidden = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
}

function showToast(message) {
  const region = document.getElementById("toast-region");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

function syncSidebarMetrics() {
  const acc = appState.totalSolved > 0
    ? Math.round((appState.totalCorrect / appState.totalSolved) * 100)
    : 0;
  document.getElementById("sb-solved").textContent = String(appState.totalSolved);
  document.getElementById("sb-accuracy").textContent = `${acc}%`;
  document.getElementById("sb-progress-fill").style.width = `${acc}%`;
  document.getElementById("mobile-xp-pill").textContent = `${appState.xp} XP`;
}

function teardownCurrentView() {
  if (activeViewHandle && typeof activeViewHandle.destroy === "function") {
    activeViewHandle.destroy();
  }
  activeViewHandle = null;
}

function navigate(route) {
  teardownCurrentView();
  currentRoute = route;
  toggleDrawer(false);

  navRoot.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.nav === route);
  });

  const handleAnswer = (payload) => {
    appState = recordAnswer(appState, payload);
    syncSidebarMetrics();
  };

  const handleGameRecord = (patch, xpGain) => {
    appState = updateGameRecord(appState, patch, xpGain);
    syncSidebarMetrics();
  };

  const startQuiz = (cfg) => {
    pendingQuizConfig = cfg;
    navigate("quiz");
  };

  const drillSingleTopic = (topicId) => {
    startQuiz({ topicIds: [topicId], count: 6, difficulty: "all", mode: "practice" });
  };

  if (route === "home") {
    renderHomeView(viewRoot, {
      appState,
      onStartQuiz: startQuiz,
      onOpenGame: (gameId) => {
        pendingGameId = gameId;
        navigate("games");
      },
      onOpenNotes: () => navigate("notes")
    });
  } else if (route === "quiz") {
    const cfg = pendingQuizConfig || {
      topicIds: TOPICS.map((t) => t.id),
      count: 10,
      difficulty: "all",
      mode: "practice"
    };
    pendingQuizConfig = null;
    activeViewHandle = mountQuizView(viewRoot, {
      config: cfg,
      appState,
      onAnswer: handleAnswer,
      onComplete: (bonusXp) => {
        appState = recordTestComplete(appState, bonusXp);
        syncSidebarMetrics();
      },
      onExit: () => navigate("home"),
      onToast: showToast
    });
  } else if (route === "games") {
    const gId = pendingGameId;
    pendingGameId = null;
    activeViewHandle = mountGamesHubView(viewRoot, {
      initialGame: gId,
      appState,
      onAnswer: handleAnswer,
      onRecord: handleGameRecord,
      onToast: showToast
    });
  } else if (route === "notes") {
    renderNotesView(viewRoot, { onDrillTopic: drillSingleTopic });
  } else if (route === "stats") {
    renderStatsView(viewRoot, {
      appState,
      onDrillTopic: drillSingleTopic,
      onStartFirstTest: () => startQuiz({ topicIds: TOPICS.map((t) => t.id), count: 10, difficulty: "all", mode: "practice" }),
      onReset: () => {
        appState = resetAllProgress();
        syncSidebarMetrics();
        showToast("Barcha statistika tozalandi");
        navigate("stats");
      }
    });
  }

  document.getElementById("main-content").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}

initChrome();
syncSidebarMetrics();
navigate("home");
