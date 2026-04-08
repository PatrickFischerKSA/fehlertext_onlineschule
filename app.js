const storageKey = "fehlertext-onlineschule-progress-v1";
const trainer = window.FEHLERTEXT_DATA || { levels: [] };
const teacherPassword = "viele_fehler";

const state = {
  activeStudentId: null,
  activeLevelId: trainer.levels[0]?.id || null,
  activeMode: "edit",
  showTeacherDashboard: false,
  teacherAccessOpen: false,
  teacherAuthorized: false,
  teacherMode: false,
  profiles: {},
  timerHandle: null,
  dragContext: null
};

const elements = {
  teacherAccessPanel: document.getElementById("teacher-access-panel"),
  studentForm: document.getElementById("student-form"),
  studentNameInput: document.getElementById("student-name-input"),
  studentStatus: document.getElementById("student-status"),
  statsGrid: document.getElementById("stats-grid"),
  modeSwitch: document.getElementById("mode-switch"),
  modeHint: document.getElementById("mode-hint"),
  levelNav: document.getElementById("level-nav"),
  levelPanel: document.getElementById("level-panel"),
  taskPanel: document.getElementById("task-panel"),
  teacherDashboard: document.getElementById("teacher-dashboard"),
  teacherToggle: document.getElementById("teacher-toggle")
};

function loadStore() {
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      profiles: parsed.profiles && typeof parsed.profiles === "object" ? parsed.profiles : {},
      activeStudentId: typeof parsed.activeStudentId === "string" ? parsed.activeStudentId : null,
      teacherAuthorized: Boolean(parsed.teacherAuthorized),
      teacherMode: Boolean(parsed.teacherMode)
    };
  } catch {
    return { profiles: {}, activeStudentId: null, teacherAuthorized: false, teacherMode: false };
  }
}

function saveStore() {
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      profiles: state.profiles,
      activeStudentId: state.activeStudentId,
      teacherAuthorized: state.teacherAuthorized,
      teacherMode: state.teacherMode
    })
  );
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function slugify(value = "") {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .trim();
}

function tokenize(text = "") {
  return text.trim().split(/\s+/).filter(Boolean);
}

function normalizePasswordEntry(value = "") {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isTeacherPasswordValid(value = "") {
  return normalizePasswordEntry(value) === normalizePasswordEntry(teacherPassword);
}

function formatPercent(value) {
  return `${Math.round(value)}%`;
}

function formatDuration(milliseconds = 0) {
  const totalSeconds = Math.max(0, Math.round(milliseconds / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function formatDate(value) {
  if (!value) return "noch offen";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "noch offen";
  return date.toLocaleString("de-CH", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getLevelById(levelId) {
  return trainer.levels.find((level) => level.id === levelId) || trainer.levels[0] || null;
}

function getActiveLevel() {
  return getLevelById(state.activeLevelId);
}

function getCurrentProfile() {
  return state.activeStudentId ? state.profiles[state.activeStudentId] || null : null;
}

function getDisplayProfile() {
  const profile = getCurrentProfile();
  if (profile) return profile;
  if (!state.teacherMode) return null;
  return {
    id: "teacher-preview",
    name: "Lehrvorschau",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    levels: {}
  };
}

function getAvailableModes(level) {
  const modes = [];
  if (level?.editTasks?.length) modes.push("edit");
  if (level?.dragTasks?.length) modes.push("drag");
  return modes;
}

function getEditDiffIndices(task) {
  const sourceTokens = tokenize(task.source);
  const targetTokens = tokenize(task.target);
  return targetTokens
    .map((token, index) => (token !== sourceTokens[index] ? index : -1))
    .filter((index) => index >= 0);
}

function getLevelTotalPoints(level) {
  if (!level) return 0;
  const editPoints = (level.editTasks || []).reduce(
    (sum, task) => sum + getEditDiffIndices(task).length,
    0
  );
  return editPoints + (level.dragTasks || []).length;
}

function createLevelState(level) {
  const editAnswers = {};
  const dragAnswers = {};

  (level.editTasks || []).forEach((task) => {
    editAnswers[task.id] = tokenize(task.source);
  });

  (level.dragTasks || []).forEach((task) => {
    dragAnswers[task.id] = task.startOrder.slice();
  });

  return {
    editAnswers,
    dragAnswers,
    elapsedMs: 0,
    bestScore: 0,
    bestTimeMs: null,
    passedAt: null
  };
}

function ensureLevelState(profile, level) {
  profile.levels ||= {};
  if (!profile.levels[level.id]) {
    profile.levels[level.id] = createLevelState(level);
  }

  const levelState = profile.levels[level.id];
  levelState.editAnswers ||= {};
  levelState.dragAnswers ||= {};

  (level.editTasks || []).forEach((task) => {
    if (!Array.isArray(levelState.editAnswers[task.id])) {
      levelState.editAnswers[task.id] = tokenize(task.source);
    }
  });

  (level.dragTasks || []).forEach((task) => {
    if (!Array.isArray(levelState.dragAnswers[task.id])) {
      levelState.dragAnswers[task.id] = task.startOrder.slice();
    }
  });

  if (typeof levelState.elapsedMs !== "number") levelState.elapsedMs = 0;
  if (typeof levelState.bestScore !== "number") levelState.bestScore = 0;
  if ("bestTimeMs" in levelState === false) levelState.bestTimeMs = null;
  if ("passedAt" in levelState === false) levelState.passedAt = null;

  return levelState;
}

function createProfile(name) {
  return {
    id: slugify(name),
    name,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    levels: {}
  };
}

function getLevelMetrics(profile, level) {
  const levelState = ensureLevelState(profile, level);
  let correctedPoints = 0;

  (level.editTasks || []).forEach((task) => {
    const sourceTokens = tokenize(task.source);
    const targetTokens = tokenize(task.target);
    const answerTokens = levelState.editAnswers[task.id] || sourceTokens;

    getEditDiffIndices(task).forEach((index) => {
      if (answerTokens[index] === targetTokens[index]) {
        correctedPoints += 1;
      }
    });
  });

  (level.dragTasks || []).forEach((task) => {
    const order = levelState.dragAnswers[task.id] || task.startOrder.slice();
    if (order.every((segmentIndex, index) => segmentIndex === index)) {
      correctedPoints += 1;
    }
  });

  const totalPoints = getLevelTotalPoints(level);
  const percent = totalPoints ? (correctedPoints / totalPoints) * 100 : 0;

  return {
    correctedPoints,
    totalPoints,
    openPoints: Math.max(0, totalPoints - correctedPoints),
    percent
  };
}

function updateLevelAchievements(profile, level) {
  const levelState = ensureLevelState(profile, level);
  const metrics = getLevelMetrics(profile, level);

  levelState.bestScore = Math.max(levelState.bestScore || 0, metrics.percent);

  if (metrics.percent >= level.threshold && !levelState.passedAt) {
    levelState.passedAt = new Date().toISOString();
    levelState.bestTimeMs = levelState.elapsedMs;
  }

  profile.updatedAt = new Date().toISOString();
  saveStore();
}

function hasPassedLevel(profile, level) {
  const levelState = ensureLevelState(profile, level);
  return Boolean(levelState.passedAt) || (levelState.bestScore || 0) >= level.threshold;
}

function getHighestUnlockedLevelId(profile) {
  let unlockedLevelId = trainer.levels[0]?.id || null;
  trainer.levels.forEach((level, index) => {
    if (index === 0 || hasPassedLevel(profile, trainer.levels[index - 1])) {
      unlockedLevelId = level.id;
    }
  });
  return unlockedLevelId;
}

function isLevelUnlocked(levelIndex) {
  if (state.teacherMode) return true;
  if (levelIndex <= 0) return true;
  const profile = getCurrentProfile();
  if (!profile) return false;
  return hasPassedLevel(profile, trainer.levels[levelIndex - 1]);
}

function syncModeWithLevel() {
  const level = getActiveLevel();
  const availableModes = getAvailableModes(level);
  if (!availableModes.includes(state.activeMode)) {
    state.activeMode = availableModes[0] || "edit";
  }
}

function setActiveStudent(name) {
  const trimmed = name.trim().replace(/\s+/g, " ");
  if (!trimmed) return;

  const id = slugify(trimmed);
  if (!state.profiles[id]) {
    state.profiles[id] = createProfile(trimmed);
  } else {
    state.profiles[id].name = trimmed;
    state.profiles[id].updatedAt = new Date().toISOString();
  }

  state.activeStudentId = id;
  state.activeLevelId = getHighestUnlockedLevelId(state.profiles[id]);
  elements.studentNameInput.value = trimmed;
  saveStore();
  renderAll();
}

function setActiveLevel(levelId) {
  state.activeLevelId = levelId;
  syncModeWithLevel();
  renderAll();
}

function getCurrentMetrics() {
  const profile = getDisplayProfile();
  const level = getActiveLevel();
  if (!profile || !level) {
    const totalPoints = getLevelTotalPoints(level);
    return { correctedPoints: 0, totalPoints, openPoints: totalPoints, percent: 0 };
  }
  return getLevelMetrics(profile, level);
}

function getOverallPercent(profile) {
  const totals = trainer.levels.reduce(
    (sum, level) => {
      const metrics = getLevelMetrics(profile, level);
      return {
        corrected: sum.corrected + metrics.correctedPoints,
        total: sum.total + metrics.totalPoints
      };
    },
    { corrected: 0, total: 0 }
  );

  if (!totals.total) return 0;
  return (totals.corrected / totals.total) * 100;
}

function getHighestUnlockedLevelForCurrentContext() {
  if (state.teacherMode) {
    return trainer.levels[trainer.levels.length - 1]?.id || trainer.levels[0]?.id || null;
  }
  const profile = getCurrentProfile();
  return profile ? getHighestUnlockedLevelId(profile) : trainer.levels[0]?.id || null;
}

function getHighestReachedLabel(profile) {
  let label = trainer.levels[0]?.label || "Kein Level";
  trainer.levels.forEach((level, index) => {
    if (index === 0 || hasPassedLevel(profile, trainer.levels[index - 1])) {
      label = level.label;
    }
  });
  return label;
}

function getLevelStatusLabel(profile, level, index) {
  const metrics = getLevelMetrics(profile, level);
  if (hasPassedLevel(profile, level)) return `bestanden · ${formatPercent(metrics.percent)}`;
  if (index > 0 && !hasPassedLevel(profile, trainer.levels[index - 1])) return "gesperrt";
  if (metrics.percent > 0) return `in Arbeit · ${formatPercent(metrics.percent)}`;
  return "noch offen";
}

function ensureActiveLevelAllowed() {
  const currentIndex = trainer.levels.findIndex((entry) => entry.id === state.activeLevelId);
  if (currentIndex === -1) {
    state.activeLevelId = trainer.levels[0]?.id || null;
    return;
  }

  if (!isLevelUnlocked(currentIndex)) {
    state.activeLevelId = getHighestUnlockedLevelForCurrentContext();
  }
}

function renderTeacherToggleButton() {
  if (!state.teacherAuthorized) {
    elements.teacherToggle.textContent = state.teacherAccessOpen
      ? "Lehrerprofil schliessen"
      : "Lehrerprofil öffnen";
    return;
  }

  elements.teacherToggle.textContent = state.teacherMode
    ? "Lehrmodus beenden"
    : "Lehrmodus aktivieren";
}

function renderStats() {
  const level = getActiveLevel();
  const profile = getDisplayProfile();
  const metrics = getCurrentMetrics();
  const levelState = profile && level ? ensureLevelState(profile, level) : null;

  const cards = [
    {
      label: "Aktives Profil",
      value: profile ? profile.name : "Kein Profil aktiv",
      meta: state.teacherMode
        ? "Lehrmodus aktiv"
        : profile
          ? "Lokal gespeichert"
          : "Bitte Namen laden"
    },
    {
      label: "Levelstand",
      value: level ? `${level.label} · ${formatPercent(metrics.percent)}` : "Kein Level",
      meta: level ? level.focus : ""
    },
    {
      label: "Fehlerzähler",
      value: `${metrics.correctedPoints} / ${metrics.totalPoints}`,
      meta: `${metrics.openPoints} noch offen`
    },
    {
      label: "Zeit",
      value: levelState ? formatDuration(levelState.elapsedMs) : "00:00",
      meta: levelState?.bestTimeMs ? `Bestzeit ab 80 %: ${formatDuration(levelState.bestTimeMs)}` : "Läuft pro Level"
    }
  ];

  elements.statsGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="stat-card">
          <span>${escapeHtml(card.label)}</span>
          <strong>${escapeHtml(card.value)}</strong>
          <small>${escapeHtml(card.meta)}</small>
        </article>
      `
    )
    .join("");
}

function renderTeacherAccessPanel() {
  elements.teacherAccessPanel.classList.toggle("hidden", !state.teacherAccessOpen);
  if (!state.teacherAccessOpen) {
    elements.teacherAccessPanel.innerHTML = "";
    return;
  }

  elements.teacherAccessPanel.innerHTML = state.teacherAuthorized
    ? `
      <div class="teacher-access-wrap">
        <div>
          <p class="eyebrow">Lehrerprofil</p>
          <h2>Lehrmodus freigeschaltet</h2>
          <p class="section-copy">
            Im Lehrmodus sind alle Level offen. Zusätzlich siehst du unten den Gesamtfortschritt aller Schülerprofile und die markierten Musterlösungen.
          </p>
        </div>
        <div class="teacher-access-card">
          <p class="teacher-access-state">${state.teacherMode ? "Lehrmodus ist aktiv." : "Lehrmodus ist bereit."}</p>
          <div class="teacher-access-actions">
            <button class="btn primary" type="button" id="teacher-mode-activate">
              ${state.teacherMode ? "Lehrmodus aktiv" : "Lehrmodus aktivieren"}
            </button>
            <button class="btn ghost" type="button" id="teacher-mode-exit">Lehrmodus beenden</button>
          </div>
        </div>
      </div>
    `
    : `
      <div class="teacher-access-wrap">
        <div>
          <p class="eyebrow">Lehrerprofil</p>
          <h2>Passwort eingeben</h2>
          <p class="section-copy">
            Nach dem Login werden alle Level freigeschaltet und das Lehrerdashboard zeigt klar, wer wie weit ist.
          </p>
        </div>
        <form id="teacher-access-form" class="teacher-access-form">
          <label for="teacher-password-input">Passwort</label>
          <input id="teacher-password-input" name="password" type="password" autocomplete="current-password" placeholder="Passwort eingeben" />
          <div class="teacher-access-actions">
            <button class="btn primary" type="submit">Lehrerprofil freischalten</button>
            <button class="btn ghost" type="button" id="teacher-access-cancel">Schliessen</button>
          </div>
          <p class="teacher-access-status" id="teacher-access-status"></p>
        </form>
      </div>
    `;
}

function renderModeSwitch() {
  const level = getActiveLevel();
  const availableModes = getAvailableModes(level);

  const options = [
    { id: "edit", label: "Buchstaben verändern" },
    { id: "drag", label: "Satzbau mit Drag-and-drop" }
  ];

  elements.modeSwitch.innerHTML = options
    .map((mode) => {
      const active = state.activeMode === mode.id;
      const disabled = !availableModes.includes(mode.id);
      return `
        <button
          type="button"
          class="mode-button ${active ? "is-active" : ""}"
          data-mode-button="${mode.id}"
          ${disabled ? "disabled" : ""}
        >
          ${escapeHtml(mode.label)}
        </button>
      `;
    })
    .join("");

  elements.modeHint.textContent = state.activeMode === "drag"
    ? "Die Satzteile werden per Drag-and-drop in die richtige Reihenfolge gebracht."
    : "Alle Wörter bleiben bearbeitbar. Dadurch verrät die Darstellung nicht, wo die Fehler sitzen.";
}

function renderLevelNav() {
  const profile = getCurrentProfile();

  elements.levelNav.innerHTML = trainer.levels
    .map((level, index) => {
      const unlocked = isLevelUnlocked(index);
      const active = level.id === state.activeLevelId;
      const metrics = profile ? getLevelMetrics(profile, level) : { percent: 0 };
      const passed = profile ? hasPassedLevel(profile, level) : false;

      return `
        <button
          type="button"
          class="level-button ${active ? "active" : ""} ${unlocked ? "" : "locked"}"
          data-level-button="${level.id}"
          ${unlocked ? "" : "disabled"}
        >
          <div class="level-button-top">
            <span class="level-step">${escapeHtml(level.shortLabel)}</span>
            <strong>${escapeHtml(level.label)}</strong>
          </div>
          <p>${escapeHtml(level.focus)}</p>
          <div class="level-button-footer">
            <span>${state.teacherMode ? "alle offen" : unlocked ? formatPercent(metrics.percent) : "gesperrt"}</span>
            <span>${state.teacherMode ? "Lehrmodus" : passed ? "freigeschaltet" : `ab ${level.threshold}%`}</span>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderLevelPanel() {
  const level = getActiveLevel();
  const profile = getCurrentProfile();
  const metrics = profile ? getLevelMetrics(profile, level) : getCurrentMetrics();
  const index = trainer.levels.findIndex((entry) => entry.id === level.id);
  const unlocked = isLevelUnlocked(index);

  elements.levelPanel.innerHTML = `
    <div class="section-head">
      <div>
        <p class="eyebrow">Aktives Niveau</p>
        <h2>${escapeHtml(level.label)}</h2>
      </div>
      <span class="panel-badge">${escapeHtml(level.focus)}</span>
    </div>
    <p class="section-copy">${escapeHtml(level.intro)}</p>
    <div class="level-summary-grid">
      <article class="summary-card">
        <strong>${metrics.correctedPoints} / ${metrics.totalPoints}</strong>
        <span>Korrigierte Fehler</span>
      </article>
      <article class="summary-card">
        <strong>${formatPercent(metrics.percent)}</strong>
        <span>Aktueller Stand</span>
      </article>
      <article class="summary-card">
        <strong>${level.threshold}%</strong>
        <span>Schwelle fürs nächste Level</span>
      </article>
    </div>
    ${
      unlocked
        ? ""
        : `<p class="unlock-note">Dieses Level bleibt gesperrt, bis im vorherigen mindestens ${level.threshold}% erreicht sind.</p>`
    }
  `;
}

function getTokenWidth(sourceToken, targetToken, currentToken) {
  const longest = Math.max(sourceToken.length, targetToken.length, currentToken.length, 2);
  return Math.min(Math.max(longest + 2, 4), 28);
}

function renderEditTasks(level, profile) {
  const levelState = ensureLevelState(profile, level);
  const previewOnly = profile.id === "teacher-preview";

  return (level.editTasks || [])
    .map((task) => {
      const sourceTokens = tokenize(task.source);
      const targetTokens = tokenize(task.target);
      const answerTokens = levelState.editAnswers[task.id] || sourceTokens;
      const diffIndices = getEditDiffIndices(task);
      const corrected = diffIndices.filter((index) => answerTokens[index] === targetTokens[index]).length;
      const solved = corrected === diffIndices.length;

      const tokenMarkup = answerTokens
        .map((token, index) => {
          const width = getTokenWidth(sourceTokens[index] || "", targetTokens[index] || "", token || "");
          return `
            <input
              type="text"
              class="token-input"
              data-edit-input="${task.id}"
              data-token-index="${index}"
              value="${escapeHtml(token)}"
              style="width:calc(${width}ch + 0.75rem)"
              aria-label="Wort ${index + 1}"
              ${previewOnly ? "disabled" : ""}
            />
          `;
        })
        .join("");

      return `
        <article class="task-card">
          <div class="task-head">
            <div>
              <p class="task-kicker">${escapeHtml(task.title)}</p>
              <h3>${escapeHtml(task.prompt)}</h3>
            </div>
            <span class="task-score ${solved ? "success" : ""}" id="score-${task.id}">${corrected} / ${diffIndices.length}</span>
          </div>
          <div class="task-tags">
            ${task.categories.map((category) => `<span class="tag">${escapeHtml(category)}</span>`).join("")}
          </div>
          <div class="token-editor">${tokenMarkup}</div>
          <div class="task-actions">
            <button class="btn ghost small" type="button" data-reset-edit="${task.id}" ${previewOnly ? "disabled" : ""}>Satz zurücksetzen</button>
            <p class="task-meta">${previewOnly ? "Lehrvorschau ohne aktives Schülerprofil." : solved ? "Alle geplanten Fehler sind korrigiert." : "Sofortkorrektur: Der Zähler aktualisiert sich direkt beim Tippen."}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderDragTasks(level, profile) {
  const levelState = ensureLevelState(profile, level);
  const previewOnly = profile.id === "teacher-preview";

  return (level.dragTasks || [])
    .map((task) => {
      const order = levelState.dragAnswers[task.id] || task.startOrder.slice();
      const solved = order.every((segmentIndex, index) => segmentIndex === index);

      return `
        <article class="task-card">
          <div class="task-head">
            <div>
              <p class="task-kicker">${escapeHtml(task.title)}</p>
              <h3>${escapeHtml(task.prompt)}</h3>
            </div>
            <span class="task-score ${solved ? "success" : ""}">${solved ? "1 / 1" : "0 / 1"}</span>
          </div>
          <div class="task-tags">
            ${task.categories.map((category) => `<span class="tag">${escapeHtml(category)}</span>`).join("")}
          </div>
          <div class="drag-list" data-drag-list="${task.id}">
            ${order
              .map((segmentIndex) => {
                const label = task.segments[segmentIndex];
                return `
                  <button
                    type="button"
                    class="drag-chip"
                    draggable="${previewOnly ? "false" : "true"}"
                    data-drag-chip="${task.id}"
                    data-segment-index="${segmentIndex}"
                    ${previewOnly ? "disabled" : ""}
                  >
                    ${escapeHtml(label)}
                  </button>
                `;
              })
              .join("")}
          </div>
          <div class="task-actions">
            <button class="btn ghost small" type="button" data-reset-drag="${task.id}" ${previewOnly ? "disabled" : ""}>Reihenfolge zurücksetzen</button>
            <p class="task-meta">${previewOnly ? "Lehrvorschau ohne aktives Schülerprofil." : solved ? "Die Satzstruktur stimmt." : "Die Rückmeldung erfolgt nach jeder Umstellung."}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTaskPanel() {
  const level = getActiveLevel();
  const profile = getDisplayProfile();
  const unlocked = isLevelUnlocked(trainer.levels.findIndex((entry) => entry.id === level.id));

  if (!profile) {
    elements.taskPanel.innerHTML = `
      <div class="empty-state">
        <h3>Profil zuerst laden</h3>
        <p>Gib oben einen Namen ein, damit Fehlerstand, Zeit und Freischaltungen gespeichert werden.</p>
      </div>
    `;
      return;
  }

  if (!unlocked) {
    elements.taskPanel.innerHTML = `
      <div class="empty-state">
        <h3>Level noch gesperrt</h3>
        <p>Dieses Level wird automatisch freigeschaltet, sobald das vorherige mit mindestens 80 % abgeschlossen ist.</p>
      </div>
    `;
    return;
  }

  const content = state.activeMode === "drag"
    ? renderDragTasks(level, profile)
    : renderEditTasks(level, profile);

  elements.taskPanel.innerHTML = `
    <div class="section-head">
      <div>
        <p class="eyebrow">Aufgaben</p>
        <h2>${escapeHtml(state.activeMode === "drag" ? "Satzbau verändern" : "Buchstaben verändern")}</h2>
      </div>
      <span class="panel-badge">${escapeHtml(level.label)}</span>
    </div>
    ${
      state.teacherMode && !getCurrentProfile()
        ? '<p class="section-copy">Lehrmodus ohne aktives Schülerprofil: Die Aufgaben werden als Vorschau gezeigt, die eigentlichen Musterlösungen findest du weiter unten im Dashboard.</p>'
        : ""
    }
    <div class="task-list">${content}</div>
  `;
}

function renderMarkedSentence(task) {
  const sourceTokens = tokenize(task.source);
  const targetTokens = tokenize(task.target);
  return sourceTokens
    .map((token, index) => (
      token !== targetTokens[index] ? `<mark>${escapeHtml(token)}</mark>` : escapeHtml(token)
    ))
    .join(" ");
}

function renderTeacherDashboard() {
  elements.teacherDashboard.classList.toggle("hidden", !state.showTeacherDashboard);
  if (!state.showTeacherDashboard) {
    elements.teacherDashboard.innerHTML = "";
    return;
  }

  const profiles = Object.values(state.profiles).sort((a, b) => a.name.localeCompare(b.name, "de"));
  const summaryCards = [
    {
      label: "Schülerprofile",
      value: String(profiles.length),
      meta: "lokal gespeichert"
    },
    {
      label: "Durchschnitt",
      value: profiles.length
        ? formatPercent(profiles.reduce((sum, profile) => sum + getOverallPercent(profile), 0) / profiles.length)
        : "0%",
      meta: "über alle Level"
    },
    {
      label: "Lehrmodus",
      value: state.teacherMode ? "aktiv" : "passiv",
      meta: "alle Level freigeschaltet"
    }
  ];

  const rows = profiles.length
    ? profiles
        .map((profile) => `
          <tr>
            <th scope="row">${escapeHtml(profile.name)}</th>
            <td>${formatPercent(getOverallPercent(profile))}</td>
            <td>${escapeHtml(getHighestReachedLabel(profile))}</td>
            ${trainer.levels
              .map((level, index) => `<td>${escapeHtml(getLevelStatusLabel(profile, level, index))}</td>`)
              .join("")}
            <td>${escapeHtml(formatDate(profile.updatedAt))}</td>
          </tr>
        `)
        .join("")
    : `<tr><td colspan="${trainer.levels.length + 4}">Noch keine Schülerprofile auf diesem Gerät gespeichert.</td></tr>`;

  const solutions = trainer.levels
    .map((level) => {
      const editSolutions = (level.editTasks || [])
        .map((task) => `
          <article class="solution-card">
            <p class="solution-title">${escapeHtml(task.title)}</p>
            <p class="solution-label">Fehlertext mit markierten Stellen</p>
            <p class="solution-sentence">${renderMarkedSentence(task)}</p>
            <p class="solution-label">Musterlösung</p>
            <p class="solution-sentence solution-correct">${escapeHtml(task.target)}</p>
          </article>
        `)
        .join("");

      const dragSolutions = (level.dragTasks || [])
        .map((task) => `
          <article class="solution-card">
            <p class="solution-title">${escapeHtml(task.title)}</p>
            <p class="solution-label">Verstellte Satzteile</p>
            <div class="solution-chip-row">
              ${task.startOrder.map((index) => `<span class="mini-chip">${escapeHtml(task.segments[index])}</span>`).join("")}
            </div>
            <p class="solution-label">Musterlösung</p>
            <p class="solution-sentence solution-correct">${escapeHtml(task.segments.join(" "))}</p>
          </article>
        `)
        .join("");

      return `
        <section class="teacher-section">
          <div class="section-head compact">
            <div>
              <p class="eyebrow">Musterlösungen</p>
              <h3>${escapeHtml(level.label)}</h3>
            </div>
            <span class="panel-badge">${escapeHtml(level.focus)}</span>
          </div>
          <div class="solution-grid">
            ${editSolutions}
            ${dragSolutions}
          </div>
        </section>
      `;
    })
    .join("");

  elements.teacherDashboard.innerHTML = `
    <div class="section-head">
      <div>
        <p class="eyebrow">Lehrerdashboard</p>
        <h2>Fortschritt aller Schülerprofile</h2>
      </div>
      <span class="panel-badge">Lokal auf diesem Gerät</span>
    </div>
    <div class="teacher-summary-grid">
      ${summaryCards
        .map(
          (card) => `
            <article class="summary-card teacher-summary-card">
              <strong>${escapeHtml(card.value)}</strong>
              <span>${escapeHtml(card.label)}</span>
              <small>${escapeHtml(card.meta)}</small>
            </article>
          `
        )
        .join("")}
    </div>
    <div class="teacher-table-wrap">
      <table class="teacher-table">
        <thead>
          <tr>
            <th>Schüler*in</th>
            <th>Gesamt</th>
            <th>Freigeschaltet bis</th>
            ${trainer.levels.map((level) => `<th>${escapeHtml(level.shortLabel)}</th>`).join("")}
            <th>Zuletzt aktiv</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${solutions}
  `;
}

function renderStudentStatus() {
  const profile = getCurrentProfile();
  if (!profile) {
    elements.studentStatus.textContent = "Noch kein Profil aktiv.";
    return;
  }

  const passedLevels = trainer.levels.filter((level) => hasPassedLevel(profile, level)).length;
  elements.studentStatus.textContent = `${profile.name} aktiv · ${passedLevels} von ${trainer.levels.length} Leveln freigespielt.`;
}

function renderAll() {
  ensureActiveLevelAllowed();
  syncModeWithLevel();
  renderTeacherToggleButton();
  renderTeacherAccessPanel();
  renderStudentStatus();
  renderStats();
  renderModeSwitch();
  renderLevelNav();
  renderLevelPanel();
  renderTaskPanel();
  renderTeacherDashboard();
}

function updateProfileAndRender() {
  const profile = getCurrentProfile();
  const level = getActiveLevel();
  if (profile && level) {
    updateLevelAchievements(profile, level);
  }
  renderStudentStatus();
  renderStats();
  renderLevelNav();
  renderLevelPanel();
  renderTeacherDashboard();
}

function handleStudentSubmit(event) {
  event.preventDefault();
  setActiveStudent(elements.studentNameInput.value);
}

function handleModeClick(event) {
  const button = event.target.closest("[data-mode-button]");
  if (!button) return;
  state.activeMode = button.dataset.modeButton;
  renderAll();
}

function handleTeacherAccessSubmit(event) {
  event.preventDefault();
  const form = event.target.closest("#teacher-access-form");
  if (!form) return;
  const password = new FormData(form).get("password");
  const status = document.getElementById("teacher-access-status");

  if (!isTeacherPasswordValid(String(password || ""))) {
    if (status) status.textContent = "Das Passwort stimmt noch nicht.";
    return;
  }

  state.teacherAuthorized = true;
  state.teacherMode = true;
  state.showTeacherDashboard = true;
  state.teacherAccessOpen = true;
  state.activeLevelId = trainer.levels[trainer.levels.length - 1]?.id || state.activeLevelId;
  saveStore();
  renderAll();
}

function handleTeacherAccessClick(event) {
  const cancel = event.target.closest("#teacher-access-cancel");
  if (cancel) {
    state.teacherAccessOpen = false;
    renderAll();
    return;
  }

  const activate = event.target.closest("#teacher-mode-activate");
  if (activate) {
    state.teacherMode = true;
    state.showTeacherDashboard = true;
    state.teacherAccessOpen = true;
    state.activeLevelId = trainer.levels[trainer.levels.length - 1]?.id || state.activeLevelId;
    saveStore();
    renderAll();
    return;
  }

  const exit = event.target.closest("#teacher-mode-exit");
  if (exit) {
    state.teacherMode = false;
    state.showTeacherDashboard = false;
    state.teacherAccessOpen = false;
    state.activeLevelId = getHighestUnlockedLevelForCurrentContext();
    saveStore();
    renderAll();
  }
}

function handleLevelClick(event) {
  const button = event.target.closest("[data-level-button]");
  if (!button) return;
  setActiveLevel(button.dataset.levelButton);
}

function handleEditInput(event) {
  const input = event.target.closest("[data-edit-input]");
  if (!input) return;

  const profile = getCurrentProfile();
  const level = getActiveLevel();
  if (!profile || !level) return;

  const task = (level.editTasks || []).find((entry) => entry.id === input.dataset.editInput);
  if (!task) return;

  const tokenIndex = Number(input.dataset.tokenIndex);
  const levelState = ensureLevelState(profile, level);
  const answerTokens = levelState.editAnswers[task.id] || tokenize(task.source);
  answerTokens[tokenIndex] = input.value.trim();
  levelState.editAnswers[task.id] = answerTokens;

  const targetTokens = tokenize(task.target);
  const corrected = getEditDiffIndices(task).filter((index) => answerTokens[index] === targetTokens[index]).length;
  const total = getEditDiffIndices(task).length;
  const badge = document.getElementById(`score-${task.id}`);
  if (badge) {
    badge.textContent = `${corrected} / ${total}`;
    badge.classList.toggle("success", corrected === total);
  }

  updateProfileAndRender();
}

function reorder(order, draggedSegmentIndex, targetSegmentIndex) {
  const next = order.slice();
  const from = next.indexOf(draggedSegmentIndex);
  const to = next.indexOf(targetSegmentIndex);
  if (from < 0 || to < 0) return next;
  next.splice(from, 1);
  next.splice(to, 0, draggedSegmentIndex);
  return next;
}

function handleTaskClick(event) {
  const resetEdit = event.target.closest("[data-reset-edit]");
  if (resetEdit) {
    const profile = getCurrentProfile();
    const level = getActiveLevel();
    if (!profile || !level) return;

    const task = (level.editTasks || []).find((entry) => entry.id === resetEdit.dataset.resetEdit);
    if (!task) return;
    ensureLevelState(profile, level).editAnswers[task.id] = tokenize(task.source);
    updateLevelAchievements(profile, level);
    renderTaskPanel();
    updateProfileAndRender();
    return;
  }

  const resetDrag = event.target.closest("[data-reset-drag]");
  if (resetDrag) {
    const profile = getCurrentProfile();
    const level = getActiveLevel();
    if (!profile || !level) return;

    const task = (level.dragTasks || []).find((entry) => entry.id === resetDrag.dataset.resetDrag);
    if (!task) return;
    ensureLevelState(profile, level).dragAnswers[task.id] = task.startOrder.slice();
    updateLevelAchievements(profile, level);
    renderTaskPanel();
    updateProfileAndRender();
  }
}

function handleDragStart(event) {
  const chip = event.target.closest("[data-drag-chip]");
  if (!chip) return;
  state.dragContext = {
    taskId: chip.dataset.dragChip,
    segmentIndex: Number(chip.dataset.segmentIndex)
  };
  event.dataTransfer.effectAllowed = "move";
}

function handleDragOver(event) {
  const chip = event.target.closest("[data-drag-chip]");
  if (!chip) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
}

function handleDrop(event) {
  const chip = event.target.closest("[data-drag-chip]");
  if (!chip || !state.dragContext) return;
  event.preventDefault();

  const profile = getCurrentProfile();
  const level = getActiveLevel();
  if (!profile || !level) return;

  const task = (level.dragTasks || []).find((entry) => entry.id === chip.dataset.dragChip);
  if (!task || task.id !== state.dragContext.taskId) return;

  const levelState = ensureLevelState(profile, level);
  const currentOrder = levelState.dragAnswers[task.id] || task.startOrder.slice();
  levelState.dragAnswers[task.id] = reorder(
    currentOrder,
    state.dragContext.segmentIndex,
    Number(chip.dataset.segmentIndex)
  );
  state.dragContext = null;

  updateLevelAchievements(profile, level);
  renderTaskPanel();
  updateProfileAndRender();
}

function tickTimer() {
  const profile = getCurrentProfile();
  const level = getActiveLevel();
  if (!profile || !level) return;

  const levelIndex = trainer.levels.findIndex((entry) => entry.id === level.id);
  if (!isLevelUnlocked(levelIndex)) return;

  const levelState = ensureLevelState(profile, level);
  const metrics = getLevelMetrics(profile, level);
  if (metrics.percent >= 100) return;

  levelState.elapsedMs += 1000;
  profile.updatedAt = new Date().toISOString();
  saveStore();
  renderStats();
  if (state.showTeacherDashboard) {
    renderTeacherDashboard();
  }
}

function ensureTimer() {
  if (state.timerHandle) return;
  state.timerHandle = window.setInterval(tickTimer, 1000);
}

function bindEvents() {
  elements.teacherAccessPanel.addEventListener("submit", handleTeacherAccessSubmit);
  elements.teacherAccessPanel.addEventListener("click", handleTeacherAccessClick);
  elements.studentForm.addEventListener("submit", handleStudentSubmit);
  elements.modeSwitch.addEventListener("click", handleModeClick);
  elements.levelNav.addEventListener("click", handleLevelClick);
  elements.taskPanel.addEventListener("input", handleEditInput);
  elements.taskPanel.addEventListener("click", handleTaskClick);
  elements.taskPanel.addEventListener("dragstart", handleDragStart);
  elements.taskPanel.addEventListener("dragover", handleDragOver);
  elements.taskPanel.addEventListener("drop", handleDrop);
  elements.teacherToggle.addEventListener("click", () => {
    if (!state.teacherAuthorized) {
      state.teacherAccessOpen = !state.teacherAccessOpen;
      renderAll();
      return;
    }

    state.teacherMode = !state.teacherMode;
    state.showTeacherDashboard = state.teacherMode;
    state.teacherAccessOpen = state.teacherMode;
    if (state.teacherMode) {
      state.activeLevelId = trainer.levels[trainer.levels.length - 1]?.id || state.activeLevelId;
    } else {
      state.activeLevelId = getHighestUnlockedLevelForCurrentContext();
    }
    saveStore();
    renderAll();
  });
}

function init() {
  const store = loadStore();
  state.profiles = store.profiles;
  state.activeStudentId = store.activeStudentId;
  state.teacherAuthorized = store.teacherAuthorized;
  state.teacherMode = store.teacherMode;
  state.showTeacherDashboard = state.teacherMode;

  if (state.activeStudentId && state.profiles[state.activeStudentId]) {
    elements.studentNameInput.value = state.profiles[state.activeStudentId].name;
    state.activeLevelId = getHighestUnlockedLevelId(state.profiles[state.activeStudentId]);
  }

  bindEvents();
  ensureTimer();
  renderAll();
}

init();
