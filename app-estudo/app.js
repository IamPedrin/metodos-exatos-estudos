// Controlador Principal — Sistema de Estudo Métodos Exatos (XMAC02)
(function () {
  const ALL_QUESTIONS = [
    ...window.QUESTIONS_PART_1,
    ...window.QUESTIONS_PART_2,
    ...window.QUESTIONS_PART_3
  ].sort((a, b) => a.id - b.id);

  const STORAGE_KEY = "metodos_exatos_study_v1";

  const defaultState = {
    theme: "dark",
    activeTab: "plan",
    activeSummaryModule: "M1",
    warPlanDone: {},
    // answers[qId] = { type, selectedKey?, vfSelections?, text?, manualOverrides?, score, passed, validated, timestamp }
    answers: {},
    // errors[qId] = { qId, note, resolved, addedAt }
    errors: {},
    // flashcardBox[fcId] = 0 (unseen), 1 (red), 2 (yellow), 3 (green)
    flashcardBox: {},
    practiceFilter: {
      mode: "critical", // critical | all | obj | open | pending | errors
      module: "ALL",
      search: ""
    },
    currentQuestionId: 1,
    sidePanelOpen: false,
    sidePanelTab: "summary" // summary | pdf | cards
  };

  let state = loadState();
  let hintLevel = 0; // 0, 1, 2, 3 per question view
  let sidePanelSlide = null;
  let sidePanelModOverride = null;

  // Flashcards session state
  let fcState = {
    module: "ALL",
    onlyTraps: false,
    queue: [],
    flipped: false
  };

  // Exam session state
  let examState = {
    active: false,
    submitted: false,
    questions: [],
    responses: {}, // qId -> mc key | vf obj | open text
    results: {},
    startedAt: null,
    elapsedSec: 0,
    timerId: null
  };

  // Pomodoro state
  const POMO_MODES = [
    { label: "25m", sec: 25 * 60 },
    { label: "15m", sec: 15 * 60 },
    { label: "5m", sec: 5 * 60 }
  ];
  let pomo = { modeIdx: 0, remaining: 25 * 60, running: false, intervalId: null };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        practiceFilter: { ...defaultState.practiceFilter, ...(parsed.practiceFilter || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    updateBadges();
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slideBadgeHtml(slides) {
    return (slides || [])
      .map((s) => {
        const label = s.replace(".pdf", "").replace("aula", "Aula ").replace("_modificada", "");
        return `<a class="slide-link" href="/slides/${encodeURIComponent(s)}" target="_blank" rel="noopener">📄 ${escHtml(label)}</a>`;
      })
      .join(" ");
  }

  function moduleLabel(m) {
    const map = {
      M1: "M1 • Fundamentos",
      M2: "M2 • Otim. Irrestrita",
      M3: "M3 • KKT, PL & Dual",
      M4: "M4 • PLI, B&B & B&C",
      M5: "M5 • Lagrangiana",
      MISC: "Síntese / Geral"
    };
    return map[m] || m;
  }

  function typeLabel(t) {
    return t === "mc" ? "Múltipla Escolha" : t === "vf" ? "Verdadeiro / Falso" : "Dissertativa (Feynman)";
  }

  // ==================== POMODORO ====================
  function renderPomo() {
    const m = String(Math.floor(pomo.remaining / 60)).padStart(2, "0");
    const s = String(pomo.remaining % 60).padStart(2, "0");
    document.getElementById("pomoTime").textContent = `${m}:${s}`;
    document.getElementById("pomoToggle").textContent = pomo.running ? "⏸" : "▶";
    document.getElementById("pomoMode").textContent = POMO_MODES[pomo.modeIdx].label;
    document.getElementById("pomoDot").classList.toggle("running", pomo.running);
  }

  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 660;
      gain.gain.value = 0.12;
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {}
  }

  function setupPomo() {
    document.getElementById("pomoToggle").addEventListener("click", () => {
      if (pomo.running) {
        clearInterval(pomo.intervalId);
        pomo.running = false;
      } else {
        pomo.running = true;
        pomo.intervalId = setInterval(() => {
          pomo.remaining--;
          if (pomo.remaining <= 0) {
            clearInterval(pomo.intervalId);
            pomo.running = false;
            pomo.remaining = 0;
            beep();
            showToast("⏰ Sprint concluído! Faça 5 min de pausa para consolidar a memória.");
          }
          renderPomo();
        }, 1000);
      }
      renderPomo();
    });
    document.getElementById("pomoMode").addEventListener("click", () => {
      clearInterval(pomo.intervalId);
      pomo.running = false;
      pomo.modeIdx = (pomo.modeIdx + 1) % POMO_MODES.length;
      pomo.remaining = POMO_MODES[pomo.modeIdx].sec;
      renderPomo();
    });
    document.getElementById("pomoReset").addEventListener("click", () => {
      clearInterval(pomo.intervalId);
      pomo.running = false;
      pomo.remaining = POMO_MODES[pomo.modeIdx].sec;
      renderPomo();
    });
    renderPomo();
  }

  // ==================== NAVIGATION & THEME ====================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeToggle").textContent = state.theme === "dark" ? "☀️ Tema" : "🌙 Tema";
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.body.classList.toggle("wide-layout", tabId === "practice" && !!state.sidePanelOpen);
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tabId}`);
    });
    saveState();
    renderActiveTab();
  }

  function updateBadges() {
    const validatedIds = Object.keys(state.answers).filter((id) => state.answers[id]?.validated);
    document.getElementById("navPracticeBadge").textContent = `${validatedIds.length}/${ALL_QUESTIONS.length}`;

    const masteredFc = window.FLASHCARDS.filter((fc) => state.flashcardBox[fc.id] === 3).length;
    document.getElementById("navFlashBadge").textContent = `${masteredFc}/${window.FLASHCARDS.length}`;

    const openErrors = Object.values(state.errors).filter((e) => !e.resolved).length;
    document.getElementById("navErrorBadge").textContent = openErrors;
  }

  function addError(qId, autoReason = "") {
    if (!state.errors[qId]) {
      state.errors[qId] = { qId, note: autoReason, resolved: false, addedAt: Date.now() };
    } else {
      state.errors[qId].resolved = false;
      if (autoReason && !state.errors[qId].note) state.errors[qId].note = autoReason;
    }
    saveState();
  }

  // ==================== TAB 1: PLANO 24H & MÉTODO ====================
  function renderPlanTab() {
    const el = document.getElementById("tab-plan");
    const criticalQs = ALL_QUESTIONS.filter((q) => q.critical);
    const critDone = criticalQs.filter((q) => state.answers[q.id]?.passed).length;
    const allValidated = ALL_QUESTIONS.filter((q) => state.answers[q.id]?.validated);
    const avgScore = allValidated.length
      ? Math.round(allValidated.reduce((s, q) => s + (state.answers[q.id].score || 0), 0) / allValidated.length)
      : 0;
    const openErrors = Object.values(state.errors).filter((e) => !e.resolved).length;
    const masteredFc = window.FLASHCARDS.filter((fc) => state.flashcardBox[fc.id] === 3).length;

    const moduleStatsHtml = ["M1", "M2", "M3", "M4", "M5", "MISC"].map((m) => {
      const qs = ALL_QUESTIONS.filter((q) => q.module === m);
      const passed = qs.filter((q) => state.answers[q.id]?.passed).length;
      const pct = Math.round((passed / qs.length) * 100);
      return `
        <div class="stat-card" style="cursor:pointer" data-jump-mod="${m}">
          <div class="between">
            <span class="stat-label">${moduleLabel(m)}</span>
            <span class="badge">${passed}/${qs.length}</span>
          </div>
          <div class="progress-bar" style="margin-top:10px"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");

    const warStepsHtml = window.WAR_PLAN_STEPS.map((st) => {
      const done = !!state.warPlanDone[st.id];
      return `
        <div class="war-step ${done ? "done" : ""}">
          <input type="checkbox" ${done ? "checked" : ""} data-war-check="${st.id}" />
          <div style="flex:1">
            <div class="war-time">${escHtml(st.time)}</div>
            <strong>${escHtml(st.title)}</strong>
            <p style="margin:4px 0 8px; font-size:0.86rem; color:var(--text-muted)">${escHtml(st.desc)}</p>
            <button class="btn-ghost" data-war-go="${st.actionTab}" data-war-mod="${st.actionModule}">Ir para este bloco →</button>
          </div>
        </div>
      `;
    }).join("");

    const skillsHtml = window.STUDY_SKILLS.map((sk) => `
      <div class="skill-card">
        <div class="between">
          <h4><span>${sk.icon}</span> ${escHtml(sk.name)}</h4>
          <span class="badge badge-primary">${escHtml(sk.badge)}</span>
        </div>
        <p>${escHtml(sk.why)}</p>
        <div class="skill-how">${sk.how}</div>
      </div>
    `).join("");

    el.innerHTML = `
      <div class="stack">
        <div class="hero-banner">
          <div>
            <h2>🚀 Protocolo Métodos Exatos 24h (Sem Sobrecarga!)</h2>
            <p>A prova é <strong>100% conceitual</strong> (sem contas longas). Você NÃO precisa sofrer fazendo 77 questões na ordem: nossa <strong>Rota Crítica (${criticalQs.length} questões essenciais)</strong> cobre 100% dos conceitos dos 20 slides — e o validador corrige suas respostas na hora!</p>
          </div>
          <div class="row">
            <button class="btn-primary" id="btnStartCritical">⭐ Começar Rota Crítica (${critDone}/${criticalQs.length})</button>
            <button class="btn-secondary" id="btnGoSummaries">🧠 Ver Resumos Relâmpago</button>
          </div>
        </div>

        <div class="grid-4">
          <div class="stat-card">
            <div class="stat-label">Rota Crítica (80/20)</div>
            <div class="stat-val">${critDone}/${criticalQs.length}</div>
            <div class="progress-bar"><div class="progress-fill" style="width:${Math.round((critDone / criticalQs.length) * 100)}%"></div></div>
            <div class="stat-sub" style="margin-top:6px">Cobre 100% da matéria</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Média no Validador</div>
            <div class="stat-val">${avgScore}%</div>
            <div class="stat-sub">${allValidated.length} de 77 questões validadas</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Flashcards Dominados</div>
            <div class="stat-val">${masteredFc}/${window.FLASHCARDS.length}</div>
            <div class="stat-sub">Active Recall Leitner</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Erros para Revisar</div>
            <div class="stat-val" style="color:${openErrors ? "#fb7185" : "#4ade80"}">${openErrors}</div>
            <div class="stat-sub">Revisão cirúrgica amanhã</div>
          </div>
        </div>

        <div class="card">
          <div class="between" style="margin-bottom:12px">
            <h3 style="margin:0">📊 Domínio por Módulo (clique para praticar)</h3>
            <div class="row">
              <button class="btn-ghost" id="btnExportProgress">💾 Exportar Progresso</button>
              <button class="btn-ghost" id="btnResetProgress">🗑️ Zerar Dados</button>
            </div>
          </div>
          <div class="grid-3">${moduleStatsHtml}</div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px">🗓️ Roteiro Cronometrado (Hoje à Noite + Amanhã)</h3>
          <p style="margin:0 0 14px; font-size:0.88rem; color:var(--text-muted)">Siga estes 6 blocos usando o temporizador Pomodoro no topo (25 min foco + 5 min pausa). Dormir bem consolida a memória!</p>
          <div class="stack">${warStepsHtml}</div>
        </div>

        <div>
          <h3 style="margin:4px 0 12px">🔬 As 6 "Skills de Estudo" Científicas Integradas neste App</h3>
          <div class="grid-3">${skillsHtml}</div>
        </div>
      </div>
    `;

    el.querySelector("#btnStartCritical").addEventListener("click", () => {
      state.practiceFilter = { mode: "critical", module: "ALL", search: "" };
      const firstPending = criticalQs.find((q) => !state.answers[q.id]?.passed) || criticalQs[0];
      state.currentQuestionId = firstPending.id;
      hintLevel = 0;
      switchTab("practice");
    });
    el.querySelector("#btnGoSummaries").addEventListener("click", () => switchTab("summaries"));

    el.querySelectorAll("[data-jump-mod]").forEach((card) => {
      card.addEventListener("click", () => {
        const mod = card.dataset.jumpMod;
        state.practiceFilter = { mode: "all", module: mod, search: "" };
        const first = ALL_QUESTIONS.find((q) => q.module === mod);
        if (first) state.currentQuestionId = first.id;
        hintLevel = 0;
        switchTab("practice");
      });
    });

    el.querySelectorAll("[data-war-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.warPlanDone[cb.dataset.warCheck] = cb.checked;
        saveState();
        renderPlanTab();
      });
    });

    el.querySelectorAll("[data-war-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetTab = btn.dataset.warGo;
        const mod = btn.dataset.warMod;
        if (targetTab === "summaries" && mod !== "ALL") {
          state.activeSummaryModule = mod;
        } else if (targetTab === "practice" && mod !== "ALL") {
          state.practiceFilter = { mode: "critical", module: mod, search: "" };
          const first = ALL_QUESTIONS.find((q) => q.module === mod && q.critical) || ALL_QUESTIONS.find((q) => q.module === mod);
          if (first) state.currentQuestionId = first.id;
          hintLevel = 0;
        }
        switchTab(targetTab);
      });
    });

    el.querySelector("#btnExportProgress").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "progresso-metodos-exatos.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Progresso exportado!");
    });

    el.querySelector("#btnResetProgress").addEventListener("click", () => {
      if (confirm("Deseja realmente zerar todo o seu progresso salvo?")) {
        state = structuredClone(defaultState);
        saveState();
        applyTheme();
        renderActiveTab();
        showToast("Progresso zerado.");
      }
    });
  }

  // ==================== TAB 2: MAPAS & RESUMOS ====================
  function renderSummariesTab() {
    const el = document.getElementById("tab-summaries");
    const mod = window.MODULES.find((m) => m.id === state.activeSummaryModule) || window.MODULES[0];

    const pillsHtml = window.MODULES.map((m) => `
      <button class="pill-btn ${m.id === mod.id ? "active" : ""}" data-sum-mod="${m.id}">
        ${escHtml(m.short)}: ${escHtml(m.title)}
      </button>
    `).join("");

    const ideasHtml = mod.keyIdeas.map((idea) => `
      <div class="skill-card">
        <h4>📌 ${escHtml(idea.title)}</h4>
        <p style="color:var(--text); font-size:0.88rem">${idea.body}</p>
      </div>
    `).join("");

    const tableHtml = `
      <table class="data-table">
        <thead><tr>${mod.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join("")}</tr></thead>
        <tbody>
          ${mod.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escHtml(c)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    `;

    el.innerHTML = `
      <div class="stack">
        <div class="module-pills">${pillsHtml}</div>

        <div class="card stack">
          <div class="between">
            <div>
              <span class="badge badge-primary">${escHtml(mod.short)}</span>
              <h2 style="margin:6px 0 4px">${escHtml(mod.title)}</h2>
            </div>
            <div class="row">
              <button class="btn-primary" id="btnPracticeMod">Praticar ${escHtml(mod.short)} →</button>
              <button class="btn-secondary" id="btnFlashMod">⚡ Flashcards ${escHtml(mod.short)}</button>
            </div>
          </div>

          <div class="big-picture">
            <strong>💡 Em 60 segundos:</strong> ${escHtml(mod.bigPicture)}
          </div>

          <div>
            <div class="stat-label" style="margin-bottom:6px">Slides Originais do Prof. Sávio (clique para abrir o PDF):</div>
            <div class="row">${slideBadgeHtml(mod.slides)}</div>
          </div>

          <div class="diagram-box">
            ${window.ModuleDiagrams[mod.svgType] || ""}
          </div>

          <div class="grid-2">${ideasHtml}</div>

          <div style="overflow-x:auto">
            <h4 style="margin:4px 0 10px">📋 Tabela Comparativa "Cola de Prova"</h4>
            ${tableHtml}
          </div>

          <div class="trap-box">
            <h4>⚠️ Top Pegadinhas de Prova neste Módulo</h4>
            <ul>${mod.traps.map((t) => `<li>${escHtml(t)}</li>`).join("")}</ul>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll("[data-sum-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSummaryModule = btn.dataset.sumMod;
        saveState();
        renderSummariesTab();
      });
    });

    el.querySelector("#btnPracticeMod").addEventListener("click", () => {
      state.practiceFilter = { mode: "all", module: mod.id, search: "" };
      const first = ALL_QUESTIONS.find((q) => q.module === mod.id && q.critical) || ALL_QUESTIONS.find((q) => q.module === mod.id);
      if (first) state.currentQuestionId = first.id;
      hintLevel = 0;
      switchTab("practice");
    });

    el.querySelector("#btnFlashMod").addEventListener("click", () => {
      fcState.module = mod.id;
      fcState.onlyTraps = false;
      buildFlashcardQueue();
      switchTab("flashcards");
    });
  }

  // ==================== TAB 3: PRÁTICA & VALIDADOR ====================
  function resolveQuestionModules(q) {
    if (q.module !== "MISC") {
      const exact = window.MODULES.find((m) => m.id === q.module);
      if (exact) return [exact];
    }
    const matched = window.MODULES.filter((m) =>
      m.slides.some((s) => (q.slides || []).includes(s))
    );
    return matched.length > 0 ? matched : [window.MODULES[0]];
  }

  function renderSideStudyPanel(q) {
    const mods = resolveQuestionModules(q);
    const activeMod = mods.find((m) => m.id === sidePanelModOverride) || mods[0];
    const activeSlide = (q.slides && q.slides.includes(sidePanelSlide))
      ? sidePanelSlide
      : (q.slides && q.slides[0]) || activeMod.slides[0];

    const tab = state.sidePanelTab || "summary";
    const qNorm = window.Validator.normalizeText(`${q.title} ${q.prompt}`);
    const qSlideNums = (q.slides || []).map((s) => s.replace(".pdf", "").replace("aula", "").replace("_modificada", ""));

    let bodyHtml = "";
    if (tab === "summary") {
      const modSwitchHtml = mods.length > 1
        ? `<div class="row">${mods.map((m) => `<button class="btn-ghost ${m.id === activeMod.id ? "active" : ""}" style="${m.id === activeMod.id ? "border-color:var(--primary);color:var(--text);background:var(--primary-soft)" : ""}" data-side-mod="${m.id}">${escHtml(m.short)}</button>`).join("")}</div>`
        : "";

      const ideasHtml = activeMod.keyIdeas.map((idea) => {
        const ideaNorm = window.Validator.normalizeText(`${idea.title} ${idea.body}`);
        const matchesSlide = qSlideNums.some((num) => num && ideaNorm.includes(`aula ${num}`));
        const titleWords = window.Validator.normalizeText(q.title).split(/\s+/).filter((w) => w.length >= 4);
        const matchesTopic = titleWords.some((w) => ideaNorm.includes(w));
        const hl = matchesSlide || matchesTopic;
        return `
          <div class="skill-card ${hl ? "highlighted" : ""}">
            <div class="between">
              <h4 style="font-size:0.88rem">📌 ${escHtml(idea.title)}</h4>
              ${hl ? '<span class="badge badge-primary" style="font-size:0.68rem">Foco desta questão</span>' : ""}
            </div>
            <p style="color:var(--text); font-size:0.82rem">${idea.body}</p>
          </div>
        `;
      }).join("");

      bodyHtml = `
        ${modSwitchHtml}
        <div class="big-picture" style="padding:10px 12px; font-size:0.85rem">
          <strong>💡 ${escHtml(activeMod.short)} — Em 60s:</strong> ${escHtml(activeMod.bigPicture)}
        </div>
        <div class="diagram-box" style="padding:8px">${window.ModuleDiagrams[activeMod.svgType] || ""}</div>
        ${ideasHtml}
        <div style="overflow-x:auto">
          <table class="data-table">
            <thead><tr>${activeMod.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join("")}</tr></thead>
            <tbody>${activeMod.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
        <div class="trap-box" style="padding:10px 12px">
          <h4 style="font-size:0.85rem">⚠️ Pegadinhas deste módulo</h4>
          <ul style="font-size:0.8rem">${activeMod.traps.map((t) => `<li>${escHtml(t)}</li>`).join("")}</ul>
        </div>
      `;
    } else if (tab === "pdf") {
      const slideList = (q.slides && q.slides.length > 0) ? q.slides : activeMod.slides;
      const pills = slideList.map((s) => {
        const label = s.replace(".pdf", "").replace("aula", "Aula ").replace("_modificada", "");
        const active = s === activeSlide;
        return `<button class="btn-ghost" style="${active ? "background:var(--primary);color:#fff;border-color:var(--primary)" : ""}" data-side-slide="${escHtml(s)}">📄 ${escHtml(label)}</button>`;
      }).join("");
      bodyHtml = `
        <div class="between">
          <div class="row">${pills}</div>
          <a class="slide-link" href="/slides/${encodeURIComponent(activeSlide)}" target="_blank" rel="noopener">↗ Tela cheia</a>
        </div>
        <iframe class="pdf-frame" src="/slides/${encodeURIComponent(activeSlide)}#view=FitH" title="Slide ${escHtml(activeSlide)}"></iframe>
      `;
    } else {
      const modIds = mods.map((m) => m.id);
      const relatedCards = window.FLASHCARDS.filter((fc) =>
        (q.slides || []).includes(fc.slide) || modIds.includes(fc.module)
      );
      // Sort cards whose exact slide matches Q first
      relatedCards.sort((a, b) => {
        const aExact = (q.slides || []).includes(a.slide) ? 0 : 1;
        const bExact = (q.slides || []).includes(b.slide) ? 0 : 1;
        return aExact - bExact;
      });
      bodyHtml = `
        <p style="margin:0; font-size:0.8rem; color:var(--text-muted)">Clique na pergunta para conferir a resposta rápida (${relatedCards.length} cartões ligados a este tema):</p>
        ${relatedCards.map((fc) => `
          <details class="mini-fc">
            <summary>${fc.trap ? "⚠️ " : ""}${escHtml(fc.q)}</summary>
            <p>${escHtml(fc.a)}</p>
          </details>
        `).join("")}
      `;
    }

    return `
      <aside class="study-side-panel" aria-label="Conteúdo de Apoio Lado a Lado">
        <div class="study-side-header">
          <div class="between">
            <strong style="font-size:0.88rem">📚 Apoio p/ Q${q.id}: ${escHtml(activeMod.short)}</strong>
            <button class="btn-icon" id="btnCloseSidePanel" title="Fechar painel">✕</button>
          </div>
          <div class="study-side-tabs">
            <button class="study-side-tab ${tab === "summary" ? "active" : ""}" data-side-tab="summary">🧠 Resumo</button>
            <button class="study-side-tab ${tab === "pdf" ? "active" : ""}" data-side-tab="pdf">📄 Slide PDF</button>
            <button class="study-side-tab ${tab === "cards" ? "active" : ""}" data-side-tab="cards">⚡ Mini-Cards</button>
          </div>
        </div>
        <div class="study-side-body">${bodyHtml}</div>
      </aside>
    `;
  }

  function getFilteredQuestions() {
    const f = state.practiceFilter;
    const searchNorm = window.Validator.normalizeText(f.search);
    return ALL_QUESTIONS.filter((q) => {
      if (f.module !== "ALL" && q.module !== f.module) return false;
      if (f.mode === "critical" && !q.critical) return false;
      if (f.mode === "obj" && q.type === "open") return false;
      if (f.mode === "open" && q.type !== "open") return false;
      if (f.mode === "pending" && state.answers[q.id]?.passed) return false;
      if (f.mode === "errors" && !(state.errors[q.id] && !state.errors[q.id].resolved)) return false;
      if (searchNorm) {
        const hay = window.Validator.normalizeText(`q${q.id} questao ${q.id} ${q.title} ${q.prompt} ${q.slides.join(" ")}`);
        if (!hay.includes(searchNorm)) return false;
      }
      return true;
    });
  }

  function renderPracticeTab() {
    const el = document.getElementById("tab-practice");
    const filtered = getFilteredQuestions();
    let currentQ = filtered.find((q) => q.id === state.currentQuestionId) || filtered[0] || ALL_QUESTIONS[0];
    if (filtered.length > 0 && currentQ.id !== state.currentQuestionId) {
      state.currentQuestionId = currentQ.id;
      hintLevel = 0;
      sidePanelSlide = null;
      sidePanelModOverride = null;
    }
    const showSide = !!state.sidePanelOpen && filtered.length > 0;
    document.body.classList.toggle("wide-layout", state.activeTab === "practice" && showSide);

    const qGridHtml = filtered.map((q) => {
      const ans = state.answers[q.id];
      let cls = "";
      if (ans?.validated) {
        cls = ans.score >= 70 ? "status-pass" : ans.score >= 45 ? "status-warn" : "status-fail";
      }
      return `
        <button class="q-num ${q.id === currentQ.id ? "active" : ""} ${cls}" data-select-q="${q.id}" title="Q${q.id}: ${escHtml(q.title)}">
          ${q.id}${q.critical ? '<span class="q-star">⭐</span>' : ""}
        </button>
      `;
    }).join("");

    const idxInFiltered = filtered.findIndex((q) => q.id === currentQ.id);
    const prevQ = idxInFiltered > 0 ? filtered[idxInFiltered - 1] : null;
    const nextQ = idxInFiltered >= 0 && idxInFiltered < filtered.length - 1 ? filtered[idxInFiltered + 1] : null;
    const saved = state.answers[currentQ.id] || {};
    const inErrors = !!(state.errors[currentQ.id] && !state.errors[currentQ.id].resolved);

    let interactionHtml = "";
    if (filtered.length === 0) {
      interactionHtml = `<div class="card"><p>Nenhuma questão corresponde a este filtro. Tente mudar para <strong>Todas (77)</strong>.</p></div>`;
    } else if (currentQ.type === "mc") {
      interactionHtml = renderMCBody(currentQ, saved);
    } else if (currentQ.type === "vf") {
      interactionHtml = renderVFBody(currentQ, saved);
    } else {
      interactionHtml = renderOpenBody(currentQ, saved);
    }

    el.innerHTML = `
      <div class="filter-bar">
        <select class="select-input" id="filterMode">
          <option value="critical" ${state.practiceFilter.mode === "critical" ? "selected" : ""}>⭐ Rota Crítica (${ALL_QUESTIONS.filter(q => q.critical).length} essenciais)</option>
          <option value="all" ${state.practiceFilter.mode === "all" ? "selected" : ""}>📚 Todas as 77 Questões</option>
          <option value="obj" ${state.practiceFilter.mode === "obj" ? "selected" : ""}>⚡ Só Objetivas (MC + V/F — 26)</option>
          <option value="open" ${state.practiceFilter.mode === "open" ? "selected" : ""}>🗣️ Só Dissertativas Feynman (51)</option>
          <option value="pending" ${state.practiceFilter.mode === "pending" ? "selected" : ""}>⏳ Apenas Pendentes</option>
          <option value="errors" ${state.practiceFilter.mode === "errors" ? "selected" : ""}>🚨 Apenas do Caderno de Erros</option>
        </select>

        <select class="select-input" id="filterModule">
          <option value="ALL" ${state.practiceFilter.module === "ALL" ? "selected" : ""}>Todos os Módulos</option>
          <option value="M1" ${state.practiceFilter.module === "M1" ? "selected" : ""}>Módulo 1: Fundamentos</option>
          <option value="M2" ${state.practiceFilter.module === "M2" ? "selected" : ""}>Módulo 2: Otim. Irrestrita</option>
          <option value="M3" ${state.practiceFilter.module === "M3" ? "selected" : ""}>Módulo 3: KKT, PL, Simplex, Dual</option>
          <option value="M4" ${state.practiceFilter.module === "M4" ? "selected" : ""}>Módulo 4: PLI, B&amp;B, Cortes, B&amp;C</option>
          <option value="M5" ${state.practiceFilter.module === "M5" ? "selected" : ""}>Módulo 5: Relaxação Lagrangiana</option>
          <option value="MISC" ${state.practiceFilter.module === "MISC" ? "selected" : ""}>Síntese / Miscellaneous</option>
        </select>

        <input class="text-input" id="filterSearch" type="search" placeholder="Buscar por número, conceito ou aula (ex: Gomory, Bland, KKT)..." value="${escHtml(state.practiceFilter.search)}" />

        <button class="btn-side-toggle ${showSide ? "active" : ""}" id="btnToggleSideTop" title="Abrir/Fechar conteúdo de apoio lado a lado">
          ${showSide ? "✕ Fechar Conteúdo" : "📖 Conteúdo ao Lado"}
        </button>
      </div>

      <div class="practice-layout ${showSide ? "with-study-panel" : ""}">
        <aside class="q-sidebar">
          <div class="between">
            <strong style="font-size:0.88rem">Questões (${filtered.length})</strong>
            <span style="font-size:0.74rem; color:var(--text-muted)">⭐ = Crítica</span>
          </div>
          <div class="q-grid">${qGridHtml || '<span style="grid-column:1/-1;font-size:0.82rem;color:var(--text-muted)">Vazio</span>'}</div>
        </aside>

        <div>
          ${filtered.length === 0 ? interactionHtml : `
            <div class="card">
              <div class="between">
                <div class="row">
                  <span class="badge badge-primary">Questão ${currentQ.id}</span>
                  <span class="badge">${moduleLabel(currentQ.module)}</span>
                  <span class="badge">${typeLabel(currentQ.type)}</span>
                  ${currentQ.critical ? '<span class="badge badge-warn">⭐ Rota Crítica</span>' : ""}
                </div>
                <div class="row">
                  ${(currentQ.slides || []).map((s) => {
                    const label = s.replace(".pdf", "").replace("aula", "Aula ").replace("_modificada", "");
                    return `<button class="slide-link" style="cursor:pointer" data-open-slide-side="${escHtml(s)}" title="Abrir ${escHtml(label)} ao lado">📄 ${escHtml(label)}</button>`;
                  }).join(" ")}
                  <button class="btn-side-toggle ${showSide ? "active" : ""}" id="btnToggleSideCard">
                    ${showSide ? "✕ Ocultar Apoio" : "📚 Ver Conteúdo ao Lado"}
                  </button>
                </div>
              </div>

              <h2 style="margin:12px 0 4px">${escHtml(currentQ.title)}</h2>
              ${currentQ.bugNote ? `<div class="bug-alert">${escHtml(currentQ.bugNote)}</div>` : ""}
              <div class="q-prompt">${escHtml(currentQ.prompt)}</div>

              ${interactionHtml}

              <div class="between" style="margin-top:20px; padding-top:14px; border-top:1px solid var(--border)">
                <div class="row">
                  <button class="btn-secondary" id="btnPrevQ" ${prevQ ? "" : "disabled"}>← Anterior</button>
                  <button class="btn-secondary" id="btnNextQ" ${nextQ ? "" : "disabled"}>Próxima →</button>
                </div>
                <button class="btn-ghost" id="btnToggleError">
                  ${inErrors ? "✅ No Caderno de Erros (remover)" : "🚨 Salvar no Caderno de Erros"}
                </button>
              </div>
            </div>
          `}
        </div>
        ${showSide ? renderSideStudyPanel(currentQ) : ""}
      </div>
    `;

    // Bind filters
    el.querySelector("#filterMode").addEventListener("change", (e) => {
      state.practiceFilter.mode = e.target.value;
      hintLevel = 0;
      saveState();
      renderPracticeTab();
    });
    el.querySelector("#filterModule").addEventListener("change", (e) => {
      state.practiceFilter.module = e.target.value;
      hintLevel = 0;
      saveState();
      renderPracticeTab();
    });
    const searchEl = el.querySelector("#filterSearch");
    searchEl.addEventListener("input", (e) => {
      state.practiceFilter.search = e.target.value;
      saveState();
      renderPracticeTab();
      const refreshed = document.getElementById("filterSearch");
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(refreshed.value.length, refreshed.value.length);
      }
    });

    el.querySelectorAll("[data-select-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentQuestionId = Number(btn.dataset.selectQ);
        hintLevel = 0;
        sidePanelSlide = null;
        sidePanelModOverride = null;
        saveState();
        renderPracticeTab();
      });
    });

    const toggleSide = () => {
      state.sidePanelOpen = !state.sidePanelOpen;
      saveState();
      renderPracticeTab();
    };
    const btnSideTop = el.querySelector("#btnToggleSideTop");
    const btnSideCard = el.querySelector("#btnToggleSideCard");
    const btnSideClose = el.querySelector("#btnCloseSidePanel");
    if (btnSideTop) btnSideTop.addEventListener("click", toggleSide);
    if (btnSideCard) btnSideCard.addEventListener("click", toggleSide);
    if (btnSideClose) btnSideClose.addEventListener("click", toggleSide);

    el.querySelectorAll("[data-open-slide-side]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sidePanelSlide = btn.dataset.openSlideSide;
        state.sidePanelOpen = true;
        state.sidePanelTab = "pdf";
        saveState();
        renderPracticeTab();
      });
    });

    el.querySelectorAll("[data-side-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sidePanelTab = btn.dataset.sideTab;
        saveState();
        renderPracticeTab();
      });
    });
    el.querySelectorAll("[data-side-slide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sidePanelSlide = btn.dataset.sideSlide;
        renderPracticeTab();
      });
    });
    el.querySelectorAll("[data-side-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sidePanelModOverride = btn.dataset.sideMod;
        renderPracticeTab();
      });
    });

    if (filtered.length === 0) return;

    const btnPrev = el.querySelector("#btnPrevQ");
    const btnNext = el.querySelector("#btnNextQ");
    if (btnPrev && prevQ) btnPrev.addEventListener("click", () => { state.currentQuestionId = prevQ.id; hintLevel = 0; sidePanelSlide = null; sidePanelModOverride = null; saveState(); renderPracticeTab(); });
    if (btnNext && nextQ) btnNext.addEventListener("click", () => { state.currentQuestionId = nextQ.id; hintLevel = 0; sidePanelSlide = null; sidePanelModOverride = null; saveState(); renderPracticeTab(); });

    el.querySelector("#btnToggleError").addEventListener("click", () => {
      if (inErrors) {
        state.errors[currentQ.id].resolved = true;
        showToast("Removida do Caderno de Erros.");
      } else {
        addError(currentQ.id, "Marcada manualmente para revisão.");
        showToast("Adicionada ao Caderno de Erros!");
      }
      saveState();
      renderPracticeTab();
    });

    if (currentQ.type === "mc") bindMCEvents(el, currentQ);
    else if (currentQ.type === "vf") bindVFEvents(el, currentQ);
    else bindOpenEvents(el, currentQ);
  }

  function renderMCBody(q, saved) {
    const validated = !!saved.validated;
    const optsHtml = q.options.map((opt) => {
      let cls = "";
      if (validated) {
        if (q.answer.includes(opt.key)) cls = "correct";
        else if (saved.selectedKey === opt.key) cls = "wrong";
      } else if (saved.selectedKey === opt.key) {
        cls = "selected";
      }
      return `
        <button class="mc-option ${cls}" data-mc-key="${opt.key}">
          <span class="mc-key">${opt.key}</span>
          <span>${escHtml(opt.text)}</span>
        </button>
      `;
    }).join("");

    let resultHtml = "";
    if (validated) {
      const ok = q.answer.includes(saved.selectedKey);
      resultHtml = `
        <div class="model-answer" style="border-color:${ok ? "var(--success)" : "var(--danger)"}; background:${ok ? "var(--success-soft)" : "var(--danger-soft)"}">
          <strong>${ok ? "✅ Correto!" : `❌ Incorreto — Gabarito: (${q.answer.join(" ou ")})`}</strong>\n${escHtml(q.explanation)}
        </div>
      `;
    }

    return `<div>${optsHtml}</div>${resultHtml}`;
  }

  function bindMCEvents(el, q) {
    el.querySelectorAll("[data-mc-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = window.Validator.validateMC(q, btn.dataset.mcKey);
        state.answers[q.id] = {
          type: "mc",
          selectedKey: res.selectedKey,
          score: res.score,
          passed: res.isCorrect,
          validated: true,
          timestamp: Date.now()
        };
        if (!res.isCorrect) {
          addError(q.id, `Errou Q${q.id}: marcou (${res.selectedKey}), correto era (${res.acceptedKeys.join("/")}).`);
        }
        saveState();
        renderPracticeTab();
      });
    });
  }

  function renderVFBody(q, saved) {
    const sel = saved.vfSelections || {};
    const validated = !!saved.validated;
    const res = validated ? window.Validator.validateVF(q, sel) : null;

    const rowsHtml = q.items.map((item, idx) => {
      const userVal = sel[item.key];
      const detail = res ? res.details[idx] : null;
      const rowCls = detail ? (detail.ok ? "ok" : "bad") : "";
      return `
        <div class="vf-row ${rowCls}">
          <div class="vf-top">
            <div><strong>${item.key})</strong> ${escHtml(item.text)}</div>
            <div class="vf-toggle">
              <button class="vf-btn ${userVal === true ? "active-v" : ""}" data-vf-key="${item.key}" data-vf-val="true">V</button>
              <button class="vf-btn ${userVal === false ? "active-f" : ""}" data-vf-key="${item.key}" data-vf-val="false">F</button>
            </div>
          </div>
          ${detail ? `<div class="vf-exp"><strong>${detail.ok ? "✅" : `❌ Correto: ${detail.expected ? "V" : "F"}`}</strong> — ${escHtml(detail.explanation)}</div>` : ""}
        </div>
      `;
    }).join("");

    const summaryHtml = res ? `
      <div class="row" style="margin-top:12px">
        <span class="badge ${res.score >= 80 ? "badge-success" : "badge-danger"}" style="font-size:0.9rem; padding:6px 12px">
          Resultado: ${res.correctCount}/${res.total} (${res.score}%)
        </span>
      </div>
    ` : "";

    return `
      <div>${rowsHtml}</div>
      <div class="row" style="margin-top:12px">
        <button class="btn-primary" id="btnValidateVF">🔍 Validar V/F</button>
        <button class="btn-ghost" id="btnResetVF">↺ Limpar marcações</button>
      </div>
      ${summaryHtml}
    `;
  }

  function bindVFEvents(el, q) {
    el.querySelectorAll("[data-vf-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = state.answers[q.id] || { type: "vf", vfSelections: {} };
        cur.vfSelections = { ...(cur.vfSelections || {}), [btn.dataset.vfKey]: btn.dataset.vfVal === "true" };
        cur.validated = false;
        state.answers[q.id] = cur;
        saveState();
        renderPracticeTab();
      });
    });

    el.querySelector("#btnValidateVF").addEventListener("click", () => {
      const cur = state.answers[q.id] || { type: "vf", vfSelections: {} };
      const sel = cur.vfSelections || {};
      const missing = q.items.filter((it) => sel[it.key] === undefined);
      if (missing.length > 0) {
        showToast(`Marque V ou F em todos os itens (faltam: ${missing.map((m) => m.key).join(", ")}).`);
        return;
      }
      const res = window.Validator.validateVF(q, sel);
      state.answers[q.id] = {
        type: "vf",
        vfSelections: sel,
        score: res.score,
        passed: res.score >= 80,
        validated: true,
        timestamp: Date.now()
      };
      if (res.score < 100) {
        const missedKeys = res.details.filter((d) => !d.ok).map((d) => d.key).join(", ");
        addError(q.id, `Errou itens (${missedKeys}) em Q${q.id}.`);
      }
      saveState();
      renderPracticeTab();
    });

    el.querySelector("#btnResetVF").addEventListener("click", () => {
      delete state.answers[q.id];
      saveState();
      renderPracticeTab();
    });
  }

  function renderOpenBody(q, saved) {
    const textVal = saved.text || "";
    const manualOverrides = saved.manualOverrides || {};
    const validated = !!saved.validated;
    const evalRes = validated ? window.Validator.validateOpen(q, textVal, manualOverrides) : null;

    let hintHtml = "";
    if (hintLevel >= 1) hintHtml += `<div class="hint-box"><strong>💡 Nível 1 — Estrutura da Resposta:</strong>\n${escHtml(q.hint1)}</div>`;
    if (hintLevel >= 2) hintHtml += `<div class="hint-box"><strong>🔑 Nível 2 — Conceitos / Palavras-Chave:</strong>\n${escHtml(q.hint2)}</div>`;

    let validationHtml = "";
    if (evalRes) {
      const barColor = evalRes.score >= 70 ? "#22c55e" : evalRes.score >= 45 ? "#f59e0b" : "#f43f5e";
      const critHtml = evalRes.criteriaResults.map((c) => `
        <div class="rubric-item ${c.hit ? "hit" : "miss"}">
          <div>
            <strong>${c.hit ? "✅" : "❌"} (${c.weight} pts)</strong> ${escHtml(c.label)}
            ${c.autoHit ? `<div style="font-size:0.76rem;color:var(--text-muted);margin-top:2px">Detectado via: ${c.matchedPatterns.slice(0, 3).map(escHtml).join(", ")}</div>` : ""}
            ${c.overridden && !c.autoHit ? `<div style="font-size:0.76rem;color:var(--accent);margin-top:2px">Confirmado manualmente por você</div>` : ""}
          </div>
          ${!c.autoHit ? `<button class="btn-ghost" style="flex-shrink:0;font-size:0.74rem" data-override-idx="${c.index}">${c.overridden ? "Desmarcar" : "✓ Expliquei c/ outras palavras"}</button>` : ""}
        </div>
      `).join("");

      validationHtml = `
        <div class="rubric-box">
          <div class="between">
            <strong>🎯 Validação Conceitual (Detector de Lacunas Feynman)</strong>
            <span class="badge" style="background:${barColor}; color:#0b1120; font-size:0.88rem; padding:4px 10px">${evalRes.score}%</span>
          </div>
          <div class="progress-bar" style="margin:8px 0"><div class="progress-fill" style="width:${evalRes.score}%; background:${barColor}"></div></div>
          <p style="margin:4px 0 10px; font-size:0.88rem; color:var(--text-muted)">${escHtml(evalRes.feedbackTitle)}</p>
          ${critHtml}
        </div>
      `;
    }

    const showModel = hintLevel >= 3 || validated;
    const modelHtml = showModel ? `
      <div class="model-answer">
        <strong>📖 Gabarito Comentado (Slides: ${escHtml(q.slides.join(", "))})</strong>\n\n${escHtml(q.modelAnswer)}
      </div>
    ` : "";

    return `
      <div class="row" style="margin-bottom:10px">
        <button class="btn-ghost" id="btnHint1">💡 Dica 1: Estrutura</button>
        <button class="btn-ghost" id="btnHint2">🔑 Dica 2: Palavras-chave</button>
        <button class="btn-ghost" id="btnHint3">📖 Ver Gabarito</button>
      </div>
      ${hintHtml}

      <div style="margin-top:12px">
        <label for="feynmanInput" style="display:block; font-size:0.84rem; color:var(--text-muted); margin-bottom:6px">
          🗣️ <strong>Técnica Feynman:</strong> escreva sua explicação com suas próprias palavras (sem copiar!), depois clique em validar:
        </label>
        <textarea id="feynmanInput" class="feynman-area" placeholder="Explique aqui como se estivesse ensinando um colega antes da prova...">${escHtml(textVal)}</textarea>
      </div>

      <div class="row" style="margin-top:10px">
        <button class="btn-primary" id="btnValidateOpen">🔍 Validar Minha Resposta</button>
        <button class="btn-secondary" id="btnCopyAI">📋 Copiar Prompt p/ Correção Profunda</button>
      </div>

      ${validationHtml}
      ${modelHtml}
    `;
  }

  function bindOpenEvents(el, q) {
    el.querySelector("#btnHint1").addEventListener("click", () => { hintLevel = Math.max(hintLevel, 1); renderPracticeTab(); });
    el.querySelector("#btnHint2").addEventListener("click", () => { hintLevel = Math.max(hintLevel, 2); renderPracticeTab(); });
    el.querySelector("#btnHint3").addEventListener("click", () => { hintLevel = 3; renderPracticeTab(); });

    const ta = el.querySelector("#feynmanInput");
    ta.addEventListener("input", () => {
      const cur = state.answers[q.id] || { type: "open" };
      cur.text = ta.value;
      state.answers[q.id] = cur;
      saveState();
    });

    function runOpenValidation(overrides) {
      const curText = ta.value;
      const res = window.Validator.validateOpen(q, curText, overrides);
      state.answers[q.id] = {
        type: "open",
        text: curText,
        manualOverrides: overrides,
        score: res.score,
        passed: res.passed,
        validated: true,
        timestamp: Date.now()
      };
      if (!res.passed) {
        const missed = res.criteriaResults.filter((c) => !c.hit).map((c) => c.label).slice(0, 2).join(" | ");
        addError(q.id, `Lacuna (${res.score}%): ${missed}`);
      }
      saveState();
      renderPracticeTab();
    }

    el.querySelector("#btnValidateOpen").addEventListener("click", () => {
      const cur = state.answers[q.id] || {};
      runOpenValidation(cur.manualOverrides || {});
    });

    el.querySelectorAll("[data-override-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.overrideIdx);
        const cur = state.answers[q.id] || {};
        const ov = { ...(cur.manualOverrides || {}) };
        ov[idx] = !ov[idx];
        runOpenValidation(ov);
      });
    });

    el.querySelector("#btnCopyAI").addEventListener("click", async () => {
      const prompt = window.Validator.buildAICorrectionPrompt(q, ta.value);
      try {
        await navigator.clipboard.writeText(prompt);
        showToast("Prompt copiado! Cole no chat para correção detalhada.");
      } catch {
        showToast("Não foi possível copiar automaticamente.");
      }
    });
  }

  // ==================== TAB 4: FLASHCARDS LEITNER ====================
  function buildFlashcardQueue() {
    let cards = window.FLASHCARDS.filter((fc) => {
      if (fcState.module !== "ALL" && fc.module !== fcState.module) return false;
      if (fcState.onlyTraps && !fc.trap) return false;
      return true;
    });
    // Sort by Leitner priority: box 1 (red) -> 0 (unseen) -> 2 (yellow) -> 3 (green)
    const prio = { 1: 0, 0: 1, 2: 2, 3: 3 };
    cards.sort((a, b) => prio[state.flashcardBox[a.id] || 0] - prio[state.flashcardBox[b.id] || 0]);
    fcState.queue = cards.map((c) => c.id);
    fcState.flipped = false;
  }

  function renderFlashcardsTab() {
    const el = document.getElementById("tab-flashcards");
    if (fcState.queue.length === 0) buildFlashcardQueue();

    const pool = window.FLASHCARDS.filter((fc) => {
      if (fcState.module !== "ALL" && fc.module !== fcState.module) return false;
      if (fcState.onlyTraps && !fc.trap) return false;
      return true;
    });
    const redCount = pool.filter((c) => state.flashcardBox[c.id] === 1).length;
    const yelCount = pool.filter((c) => state.flashcardBox[c.id] === 2).length;
    const grnCount = pool.filter((c) => state.flashcardBox[c.id] === 3).length;

    const currentId = fcState.queue[0];
    const card = window.FLASHCARDS.find((c) => c.id === currentId);

    el.innerHTML = `
      <div class="flashcard-stage stack">
        <div class="between">
          <div>
            <h2 style="margin:0">⚡ Flashcards Active Recall (Leitner Rápido)</h2>
            <p style="margin:2px 0 0; font-size:0.86rem; color:var(--text-muted)">Tente puxar a resposta da cabeça ANTES de virar o cartão (tecla <kbd>Espaço</kbd>).</p>
          </div>
          <div class="row">
            <select class="select-input" id="fcMod">
              <option value="ALL" ${fcState.module === "ALL" ? "selected" : ""}>Todos os Módulos (Intercalado)</option>
              <option value="M1" ${fcState.module === "M1" ? "selected" : ""}>Módulo 1</option>
              <option value="M2" ${fcState.module === "M2" ? "selected" : ""}>Módulo 2</option>
              <option value="M3" ${fcState.module === "M3" ? "selected" : ""}>Módulo 3</option>
              <option value="M4" ${fcState.module === "M4" ? "selected" : ""}>Módulo 4</option>
              <option value="M5" ${fcState.module === "M5" ? "selected" : ""}>Módulo 5</option>
            </select>
            <label class="row" style="font-size:0.84rem; cursor:pointer">
              <input type="checkbox" id="fcTraps" ${fcState.onlyTraps ? "checked" : ""} /> Só Pegadinhas ⚠️
            </label>
          </div>
        </div>

        <div class="grid-3">
          <div class="stat-card"><span class="stat-label">🔴 Difíceis</span><div class="stat-val" style="color:#fb7185">${redCount}</div></div>
          <div class="stat-card"><span class="stat-label">🟡 Revisando</span><div class="stat-val" style="color:#fbbf24">${yelCount}</div></div>
          <div class="stat-card"><span class="stat-label">🟢 Dominados</span><div class="stat-val" style="color:#4ade80">${grnCount}/${pool.length}</div></div>
        </div>

        ${card ? `
          <div class="flashcard" id="flashcardBox">
            <div class="between">
              <div class="row">
                <span class="badge badge-primary">${moduleLabel(card.module)}</span>
                ${card.trap ? '<span class="badge badge-danger">⚠️ Pegadinha de Prova</span>' : ""}
              </div>
              <div>${slideBadgeHtml([card.slide])}</div>
            </div>

            <div class="flashcard-q">${escHtml(card.q)}</div>

            ${fcState.flipped
              ? `<div class="flashcard-a"><strong>Resposta:</strong> ${escHtml(card.a)}</div>`
              : `<div style="color:var(--text-muted); font-size:0.86rem; text-align:center; padding-top:16px">👆 Clique no cartão (ou aperte Espaço) para revelar a resposta</div>`
            }
          </div>

          <div class="leitner-actions">
            <button class="leitner-btn leitner-red" data-leitner="1">🔴 Errei (volta já em 2 cartões)</button>
            <button class="leitner-btn leitner-yellow" data-leitner="2">🟡 Quase (revisar depois)</button>
            <button class="leitner-btn leitner-green" data-leitner="3">🟢 Domino!</button>
          </div>
        ` : `<div class="card"><p>Nenhum flashcard nesse filtro.</p></div>`}
      </div>
    `;

    el.querySelector("#fcMod").addEventListener("change", (e) => {
      fcState.module = e.target.value;
      buildFlashcardQueue();
      renderFlashcardsTab();
    });
    el.querySelector("#fcTraps").addEventListener("change", (e) => {
      fcState.onlyTraps = e.target.checked;
      buildFlashcardQueue();
      renderFlashcardsTab();
    });

    const box = el.querySelector("#flashcardBox");
    if (box) {
      box.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        fcState.flipped = !fcState.flipped;
        renderFlashcardsTab();
      });
    }

    el.querySelectorAll("[data-leitner]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const level = Number(btn.dataset.leitner);
        const id = fcState.queue.shift();
        state.flashcardBox[id] = level;
        if (level === 1) {
          // Re-insert 2 cards ahead for immediate reinforcement
          fcState.queue.splice(Math.min(2, fcState.queue.length), 0, id);
        } else if (level === 2) {
          fcState.queue.splice(Math.min(6, fcState.queue.length), 0, id);
        } else {
          fcState.queue.push(id);
        }
        fcState.flipped = false;
        saveState();
        renderFlashcardsTab();
      });
    });
  }

  // ==================== TAB 5: SIMULADO INTERCALADO ====================
  function startExam(count, mode) {
    let pool = mode === "obj"
      ? ALL_QUESTIONS.filter((q) => q.type !== "open")
      : ALL_QUESTIONS.filter((q) => q.id !== 77); // Q77 is personal reflection

    // Stratified interleaving across modules
    const byMod = {};
    for (const q of pool) {
      (byMod[q.module] = byMod[q.module] || []).push(q);
    }
    Object.values(byMod).forEach((arr) => arr.sort(() => Math.random() - 0.5));

    const picked = [];
    const mods = Object.keys(byMod).sort(() => Math.random() - 0.5);
    let safety = 0;
    while (picked.length < count && safety < 200) {
      safety++;
      for (const m of mods) {
        if (picked.length >= count) break;
        const item = byMod[m].pop();
        if (item) picked.push(item);
      }
    }
    picked.sort(() => Math.random() - 0.5);

    clearInterval(examState.timerId);
    examState = {
      active: true,
      submitted: false,
      questions: picked,
      responses: {},
      results: {},
      startedAt: Date.now(),
      elapsedSec: 0,
      timerId: setInterval(() => {
        examState.elapsedSec++;
        const clock = document.getElementById("examClock");
        if (clock) {
          const mm = String(Math.floor(examState.elapsedSec / 60)).padStart(2, "0");
          const ss = String(examState.elapsedSec % 60).padStart(2, "0");
          clock.textContent = `${mm}:${ss}`;
        }
      }, 1000)
    };
    renderExamTab();
  }

  function submitExam() {
    clearInterval(examState.timerId);
    examState.submitted = true;
    const results = {};

    for (const q of examState.questions) {
      const resp = examState.responses[q.id];
      if (q.type === "mc") {
        results[q.id] = resp ? window.Validator.validateMC(q, resp) : { isCorrect: false, score: 0, explanation: q.explanation, acceptedKeys: q.answer };
      } else if (q.type === "vf") {
        results[q.id] = window.Validator.validateVF(q, resp || {});
      } else {
        results[q.id] = window.Validator.validateOpen(q, resp || "", {});
      }

      if (results[q.id].score < 70) {
        addError(q.id, `Simulado (${results[q.id].score}%): revisar Q${q.id} (${q.title}).`);
      }
    }
    examState.results = results;
    saveState();
    renderExamTab();
  }

  function renderExamTab() {
    const el = document.getElementById("tab-exam");
    if (!examState.active) {
      el.innerHTML = `
        <div class="card stack" style="max-width:760px; margin:0 auto">
          <h2>🎲 Simulado Intercalado (Interleaving da Prova Real)</h2>
          <p style="margin:0; color:var(--text-muted)">
            Na prova, as questões não vêm separadas por slide! O simulado mistura questões de <strong>todos os 5 módulos</strong>, sem dicas até você finalizar — treinando seu cérebro a identificar rapidamente QUAL teorema ou método aplicar.
          </p>
          <div class="grid-3">
            <div class="skill-card">
              <h4>⚡ Sprint Rápido (10)</h4>
              <p>10 questões objetivas (MC + V/F) misturando toda a matéria (~10 min).</p>
              <button class="btn-primary" id="ex10Obj">Iniciar (10 Obj.)</button>
            </div>
            <div class="skill-card">
              <h4>🎯 Simulado Real (12)</h4>
              <p>12 questões mistas (MC + V/F + Dissertativas Feynman) de todos os módulos.</p>
              <button class="btn-primary" id="ex12Mix">Iniciar (12 Mistas)</button>
            </div>
            <div class="skill-card">
              <h4>🔥 Prova Completa (20)</h4>
              <p>20 questões mistas para testar resistência e fechar lacunas finais.</p>
              <button class="btn-secondary" id="ex20Mix">Iniciar (20 Mistas)</button>
            </div>
          </div>
        </div>
      `;
      el.querySelector("#ex10Obj").addEventListener("click", () => startExam(10, "obj"));
      el.querySelector("#ex12Mix").addEventListener("click", () => startExam(12, "mix"));
      el.querySelector("#ex20Mix").addEventListener("click", () => startExam(20, "mix"));
      return;
    }

    const mm = String(Math.floor(examState.elapsedSec / 60)).padStart(2, "0");
    const ss = String(examState.elapsedSec % 60).padStart(2, "0");

    let reportHtml = "";
    if (examState.submitted) {
      const scores = examState.questions.map((q) => examState.results[q.id]?.score || 0);
      const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      const byMod = {};
      for (const q of examState.questions) {
        (byMod[q.module] = byMod[q.module] || []).push(examState.results[q.id]?.score || 0);
      }
      const modBreakdown = Object.entries(byMod).map(([m, arr]) => {
        const mAvg = Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
        return `<span class="badge ${mAvg >= 70 ? "badge-success" : "badge-danger"}">${moduleLabel(m)}: ${mAvg}%</span>`;
      }).join(" ");

      reportHtml = `
        <div class="hero-banner">
          <div>
            <h2>📊 Nota do Simulado: ${avg}%</h2>
            <p>Tempo total: ${mm}:${ss}. Todas as questões abaixo de 70% foram enviadas automaticamente para o seu <strong>Caderno de Erros</strong>!</p>
            <div class="row" style="margin-top:10px">${modBreakdown}</div>
          </div>
          <div class="row">
            <button class="btn-primary" id="btnExamNew">🎲 Novo Simulado</button>
            <button class="btn-secondary" id="btnExamErrors">🚨 Ir ao Caderno de Erros</button>
          </div>
        </div>
      `;
    }

    const qsHtml = examState.questions.map((q, idx) => {
      const resp = examState.responses[q.id];
      const res = examState.submitted ? examState.results[q.id] : null;

      let body = "";
      if (q.type === "mc") {
        body = q.options.map((opt) => {
          let cls = "";
          if (examState.submitted) {
            if (q.answer.includes(opt.key)) cls = "correct";
            else if (resp === opt.key) cls = "wrong";
          } else if (resp === opt.key) cls = "selected";
          return `<button class="mc-option ${cls}" data-ex-mc="${q.id}:${opt.key}" ${examState.submitted ? "disabled" : ""}><span class="mc-key">${opt.key}</span><span>${escHtml(opt.text)}</span></button>`;
        }).join("");
      } else if (q.type === "vf") {
        const sel = resp || {};
        body = q.items.map((it, i) => {
          const det = res ? res.details[i] : null;
          return `
            <div class="vf-row ${det ? (det.ok ? "ok" : "bad") : ""}">
              <div class="vf-top">
                <div><strong>${it.key})</strong> ${escHtml(it.text)}</div>
                <div class="vf-toggle">
                  <button class="vf-btn ${sel[it.key] === true ? "active-v" : ""}" data-ex-vf="${q.id}:${it.key}:true" ${examState.submitted ? "disabled" : ""}>V</button>
                  <button class="vf-btn ${sel[it.key] === false ? "active-f" : ""}" data-ex-vf="${q.id}:${it.key}:false" ${examState.submitted ? "disabled" : ""}>F</button>
                </div>
              </div>
              ${det ? `<div class="vf-exp"><strong>${det.ok ? "✅" : `❌ Correto: ${det.expected ? "V" : "F"}`}</strong> — ${escHtml(det.explanation)}</div>` : ""}
            </div>
          `;
        }).join("");
      } else {
        body = `<textarea class="feynman-area" style="min-height:95px" data-ex-open="${q.id}" ${examState.submitted ? "disabled" : ""} placeholder="Responda de forma objetiva e conceitual...">${escHtml(resp || "")}</textarea>`;
      }

      const postHtml = res ? `
        <div class="model-answer" style="margin-top:10px">
          <strong>Pontuação: ${res.score}%</strong> — ${q.type === "open" ? escHtml(q.modelAnswer) : escHtml(q.explanation || "Veja os comentários acima.")}
        </div>
      ` : "";

      return `
        <div class="card">
          <div class="between">
            <div class="row">
              <span class="badge badge-primary">#${idx + 1} (Lista Q${q.id})</span>
              <span class="badge">${moduleLabel(q.module)}</span>
              <span class="badge">${typeLabel(q.type)}</span>
            </div>
            ${res ? `<span class="badge ${res.score >= 70 ? "badge-success" : "badge-danger"}">${res.score}%</span>` : ""}
          </div>
          <h4 style="margin:10px 0 4px">${escHtml(q.title)}</h4>
          <div class="q-prompt" style="margin:6px 0 12px">${escHtml(q.prompt)}</div>
          ${body}
          ${postHtml}
        </div>
      `;
    }).join("");

    el.innerHTML = `
      <div class="stack">
        <div class="card between">
          <div class="row">
            <strong>🎲 Simulado em Andamento (${examState.questions.length} questões)</strong>
            <span class="badge badge-warn">⏱️ <span id="examClock">${mm}:${ss}</span></span>
          </div>
          <div class="row">
            ${!examState.submitted ? `<button class="btn-primary" id="btnSubmitExam">✅ Finalizar e Corrigir Prova</button>` : ""}
            <button class="btn-ghost" id="btnCancelExam">Sair do Simulado</button>
          </div>
        </div>
        ${reportHtml}
        ${qsHtml}
        ${!examState.submitted ? `<div class="row" style="justify-content:center"><button class="btn-primary" id="btnSubmitExamBottom" style="padding:14px 28px; font-size:1rem">✅ Finalizar e Corrigir Prova</button></div>` : ""}
      </div>
    `;

    el.querySelector("#btnCancelExam").addEventListener("click", () => {
      clearInterval(examState.timerId);
      examState.active = false;
      renderExamTab();
    });
    const sub1 = el.querySelector("#btnSubmitExam");
    const sub2 = el.querySelector("#btnSubmitExamBottom");
    if (sub1) sub1.addEventListener("click", submitExam);
    if (sub2) sub2.addEventListener("click", submitExam);

    const btnNew = el.querySelector("#btnExamNew");
    if (btnNew) btnNew.addEventListener("click", () => { examState.active = false; renderExamTab(); });
    const btnErr = el.querySelector("#btnExamErrors");
    if (btnErr) btnErr.addEventListener("click", () => switchTab("errors"));

    el.querySelectorAll("[data-ex-mc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [qId, key] = btn.dataset.exMc.split(":");
        examState.responses[Number(qId)] = key;
        renderExamTab();
      });
    });
    el.querySelectorAll("[data-ex-vf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [qId, key, val] = btn.dataset.exVf.split(":");
        const id = Number(qId);
        examState.responses[id] = { ...(examState.responses[id] || {}), [key]: val === "true" };
        renderExamTab();
      });
    });
    el.querySelectorAll("[data-ex-open]").forEach((ta) => {
      ta.addEventListener("input", () => {
        examState.responses[Number(ta.dataset.exOpen)] = ta.value;
      });
    });
  }

  // ==================== TAB 6: CADERNO DE ERROS ====================
  function renderErrorsTab() {
    const el = document.getElementById("tab-errors");
    const activeErrors = Object.values(state.errors).filter((e) => !e.resolved);

    const listHtml = activeErrors.length === 0
      ? `<div class="card"><p style="margin:0">🎉 Nenhum erro pendente no momento! Conforme você praticar questões ou fizer simulados, qualquer erro ou lacuna (&lt; 70%) aparecerá automaticamente aqui para sua revisão cirúrgica antes da prova.</p></div>`
      : activeErrors.map((err) => {
          const q = ALL_QUESTIONS.find((item) => item.id === err.qId);
          if (!q) return "";
          return `
            <div class="card stack" style="gap:10px">
              <div class="between">
                <div class="row">
                  <span class="badge badge-danger">Q${q.id}</span>
                  <span class="badge">${moduleLabel(q.module)}</span>
                  <strong>${escHtml(q.title)}</strong>
                </div>
                <div class="row">
                  ${slideBadgeHtml(q.slides)}
                  <button class="btn-secondary" data-err-practice="${q.id}">🔁 Repraticar</button>
                  <button class="btn-ghost" data-err-resolve="${q.id}">✓ Já dominei</button>
                </div>
              </div>
              <p style="margin:0; font-size:0.88rem; color:var(--text-muted)">${escHtml(q.prompt.slice(0, 180))}${q.prompt.length > 180 ? "..." : ""}</p>
              <div>
                <label style="font-size:0.78rem; color:var(--accent); font-weight:700">📝 Sua Regra Anti-Erro ("O que errei / Como não errar amanhã"):</label>
                <input class="text-input" style="width:100%; margin-top:4px" data-err-note="${q.id}" value="${escHtml(err.note || "")}" placeholder="Ex: Para MAX no primal, o dual é MAIOR OU IGUAL ao primal!" />
              </div>
            </div>
          `;
        }).join("");

    el.innerHTML = `
      <div class="stack">
        <div class="hero-banner" style="background:linear-gradient(135deg, rgba(244,63,94,0.16), rgba(245,158,11,0.1)); border-color:rgba(244,63,94,0.35)">
          <div>
            <h2>🚨 Caderno de Erros Automático (${activeErrors.length} pendentes)</h2>
            <p>Na ciência cognitiva, o <strong>Error Log</strong> é o acelerador nº 1 na véspera da prova: amanhã de manhã, feche os slides e revise APENAS esta página!</p>
          </div>
          ${activeErrors.length > 0 ? `<button class="btn-primary" id="btnRepracticeErrors">🔥 Repraticar Apenas Meus Erros</button>` : ""}
        </div>
        ${listHtml}
      </div>
    `;

    const btnRep = el.querySelector("#btnRepracticeErrors");
    if (btnRep) {
      btnRep.addEventListener("click", () => {
        state.practiceFilter = { mode: "errors", module: "ALL", search: "" };
        state.currentQuestionId = activeErrors[0].qId;
        hintLevel = 0;
        switchTab("practice");
      });
    }

    el.querySelectorAll("[data-err-practice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practiceFilter = { mode: "all", module: "ALL", search: "" };
        state.currentQuestionId = Number(btn.dataset.errPractice);
        hintLevel = 0;
        switchTab("practice");
      });
    });

    el.querySelectorAll("[data-err-resolve]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.errors[Number(btn.dataset.errResolve)].resolved = true;
        saveState();
        renderErrorsTab();
        showToast("Erro marcado como dominado! 🎯");
      });
    });

    el.querySelectorAll("[data-err-note]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.errors[Number(inp.dataset.errNote)].note = inp.value;
        saveState();
      });
    });
  }

  function renderActiveTab() {
    if (state.activeTab === "plan") renderPlanTab();
    else if (state.activeTab === "summaries") renderSummariesTab();
    else if (state.activeTab === "practice") renderPracticeTab();
    else if (state.activeTab === "flashcards") renderFlashcardsTab();
    else if (state.activeTab === "exam") renderExamTab();
    else if (state.activeTab === "errors") renderErrorsTab();
  }

  // ==================== INIT ====================
  function init() {
    applyTheme();
    setupPomo();
    updateBadges();

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    // Spacebar flips flashcard when on flashcards tab
    document.addEventListener("keydown", (e) => {
      if (state.activeTab === "flashcards" && e.code === "Space" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        fcState.flipped = !fcState.flipped;
        renderFlashcardsTab();
      }
    });

    switchTab(state.activeTab || "plan");
  }

  init();
})();
