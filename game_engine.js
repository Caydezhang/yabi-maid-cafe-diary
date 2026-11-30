(function () {
  const D = window.GAME_DATA;
  const S = window.GAME_STORIES;
  const W = window.GAME_WECHAT || { redPosts: [], byDay: [] };
  const EV = window.GAME_EVENTS || {};
  const DT = window.GAME_DATES || [];

  const STAFF_IDS = ["mahiru", "reine", "kohaku", "millie"];
  const STAFF_MULT = [0.0, 0.55, 0.82, 0.98, 1.08];
  const INITIAL_CHARS = JSON.parse(JSON.stringify(D.characters));

  const state = {
    mode: "title", // title | prologue | game
    tutorialStep: 0, // 0 = off, 1..6 = active step
    unlockedDossiers: ["luchen"],
    dayIdx: 0,
    phase: "roster", // roster -> morning -> afternoon -> evening -> night
    money: 4500,
    fans: 320,
    nextBuff: 1.0,
    rentDefaults: 0,
    totalBreakdowns: 0,
    rentSettledToday: false,
    lastDayBreakdowns: [],
    lastRentNotice: "",
    morningReport: [],
    afternoonReport: [],
    afternoonTotal: 0,
    wxSessions: {}, // { [threadId]: { threadId, cid, turnIdx, log: [], done: false, totalAff: 0, totalStress: 0 } }
    wxActiveThreadId: null,
    pendingDates: [], // array of dateIds unlocked when crossing Lv.2/Lv.3 affection thresholds
    watchedDates: [], // array of completed dateIds
    seenEvents: [], // array of seen random management/show event IDs (non-repeating shuffle bag)
    lastEventByPool: {}, // { [poolKey]: lastEventId }
    drawerOpen: false,
    sideTab: "ops",
    activeStory: null,
    lineIdx: 0,
    typingTimer: null,
    wxReplied: false,
    voiceMuted: false,
    currentVoiceUrl: null,
    stageView: "l2d" // "3d" | "l2d"
  };

  function getAffection(c) {
    return typeof c.affection === "number" ? c.affection : (c.bond || 0);
  }

  function checkAffectionMilestones(cid, nextVal) {
    if (state.mode === "title") return;
    DT.forEach((ev) => {
      if (
        ev.cid === cid &&
        nextVal >= ev.threshold &&
        !state.watchedDates.includes(ev.id) &&
        !state.pendingDates.includes(ev.id)
      ) {
        state.pendingDates.push(ev.id);
        const ch = D.characters[cid];
        showAffectionToast(`💌 解锁好感约会：${ch ? ch.name : ""}《${ev.title}》！`);
      }
    });
  }

  function addAffection(cid, delta) {
    const c = D.characters[cid];
    if (!c || !delta) return 0;
    const next = Math.max(0, Math.min(100, getAffection(c) + delta));
    c.affection = next;
    c.bond = next;
    checkAffectionMilestones(cid, next);
    return delta;
  }

  function syncDrawerDOM() {
    const ws = document.getElementById("workspace");
    if (ws) ws.classList.toggle("drawer-open", !!state.drawerOpen);
    const opsBtn = document.getElementById("hud-ops-btn");
    const phoneBtn = document.getElementById("hud-phone-btn");
    if (opsBtn) {
      opsBtn.classList.toggle("open", state.drawerOpen && state.sideTab === "ops");
      const waitingOps = state.mode === "game" && !state.drawerOpen && state.sideTab === "ops";
      opsBtn.classList.toggle("pulse-hint", waitingOps);
    }
    if (phoneBtn) {
      phoneBtn.classList.toggle("open", state.drawerOpen && state.sideTab === "phone");
    }
    updateGalFooterButtons();
  }

  window.setDrawerOpen = function (open, tab) {
    if (tab) state.sideTab = tab;
    state.drawerOpen = !!open;
    syncDrawerDOM();
    renderAll();
  };

  window.toggleDrawer = function (tab) {
    if (state.drawerOpen && (!tab || state.sideTab === tab)) {
      state.drawerOpen = false;
    } else {
      if (tab) state.sideTab = tab;
      state.drawerOpen = true;
    }
    syncDrawerDOM();
    renderAll();
  };

  window.playDateEvent = function (dateId) {
    const ev = DT.find((d) => d.id === dateId);
    if (!ev) return;
    const ch = D.characters[ev.cid];
    const isFirstWatch = !state.watchedDates.includes(ev.id);
    if (isFirstWatch) {
      state.watchedDates.push(ev.id);
      if (ch) ch.stress = Math.max(0, ch.stress - 20);
    }
    state.pendingDates = state.pendingDates.filter((id) => id !== ev.id);
    applyStageView("l2d");
    playStory(null, {
      bg: "rooftop3f",
      loc: `💌 ${ev.tier} 好感约会 · ${ch ? ch.name : ""}《${ev.title}》`,
      sub: `${ev.place}${isFirstWatch ? " · 压力 -20%" : " · 约会回放"}`,
      isDateEvent: true,
      lines: ev.lines
    });
    renderAll();
  };

  function isPoolEventEligible(ev) {
    if (ev.reqAff) {
      const ch = D.characters[ev.reqAff.cid];
      if (!ch || getAffection(ch) < ev.reqAff.min) return false;
    }
    if (ev.reqTeamAff) {
      const total = STAFF_IDS.reduce((sum, id) => sum + getAffection(D.characters[id]), 0);
      if (total < ev.reqTeamAff) return false;
    }
    return true;
  }

  function pickPoolEvent(poolKey) {
    const pool = EV[poolKey];
    if (!pool || !pool.length) return null;
    const eligible = pool.filter(isPoolEventEligible);
    if (!eligible.length) return null;

    // 1. Prioritize unseen affection-unlocked special performances first!
    const unseenSpecial = eligible.filter(
      (ev) => (ev.reqAff || ev.reqTeamAff) && !state.seenEvents.includes(ev.id)
    );
    if (unseenSpecial.length) {
      return unseenSpecial[Math.floor(Math.random() * unseenSpecial.length)];
    }

    // 2. Next prioritize any unseen normal event (zero repeats until entire pool is seen!)
    const unseenNormal = eligible.filter((ev) => !state.seenEvents.includes(ev.id));
    if (unseenNormal.length) {
      return unseenNormal[Math.floor(Math.random() * unseenNormal.length)];
    }

    // 3. All seen -> random without repeating the exact last one from this pool
    const lastId = state.lastEventByPool[poolKey];
    const others = eligible.filter((ev) => ev.id !== lastId);
    const list = others.length ? others : eligible;
    return list[Math.floor(Math.random() * list.length)];
  }

  function applyEventBonus(ev) {
    if (!ev || !ev.bonus) return;
    const b = ev.bonus;
    if (b.money) state.money += b.money;
    if (b.fans) state.fans += b.fans;
    if (b.stress) {
      STAFF_IDS.forEach((id) => {
        const c = D.characters[id];
        c.stress = Math.max(0, Math.min(100, c.stress + b.stress));
      });
    }
    if (b.affection && typeof b.affection === "object") {
      Object.keys(b.affection).forEach((cid) => addAffection(cid, b.affection[cid]));
    }
  }

  function triggerPoolEvent(poolKey, fallbackStoryKey, subOverride) {
    const ev = pickPoolEvent(poolKey);
    if (!ev) {
      if (fallbackStoryKey && S[fallbackStoryKey]) {
        playStory(fallbackStoryKey);
        return true;
      }
      return false;
    }
    const isSpecial = !!(ev.reqAff || ev.reqTeamAff);
    const isFirst = !state.seenEvents.includes(ev.id);
    if (isFirst) state.seenEvents.push(ev.id);
    state.lastEventByPool[poolKey] = ev.id;
    applyEventBonus(ev);

    if (isSpecial) {
      showAffectionToast(`★ 好感特殊演出触发：《${ev.title}》！`);
    }

    playStory(null, {
      bg: ev.bg || "cafe1f",
      cg: ev.cg || null,
      loc: ev.loc || `🎭 ${ev.title}`,
      sub: subOverride ? `${ev.title} · ${subOverride}` : ev.title,
      lines: ev.lines
    });
    return true;
  }

  function getPoolMetaBadge(poolKey) {
    const pool = EV[poolKey];
    if (!pool || !pool.length) return "";
    const eligible = pool.filter(isPoolEventEligible);
    const unseen = eligible.filter((ev) => !state.seenEvents.includes(ev.id));
    const specialEv = pool.find((ev) => ev.reqAff || ev.reqTeamAff);
    const specialUnlocked = specialEv && isPoolEventEligible(specialEv);
    const specialUnseen = specialUnlocked && !state.seenEvents.includes(specialEv.id);

    let html = `<span class="chip purple">🎭 ${pool.length}段随机演出${unseen.length ? ` · 未看${unseen.length}` : " · 已集齐"}</span>`;
    if (specialEv) {
      if (specialUnseen) {
        html += `<span class="chip gold">★ 好感特殊演出已就绪！</span>`;
      } else if (specialUnlocked) {
        html += `<span class="chip pink">★ 含已解锁好感演出</span>`;
      } else {
        const reqTxt = specialEv.reqAff
          ? `${D.characters[specialEv.reqAff.cid].name}♥${specialEv.reqAff.min}`
          : `全员好感≥${specialEv.reqTeamAff}`;
        html += `<span class="chip">🔒 ${reqTxt}解锁特殊演出</span>`;
      }
    }
    return html;
  }

  window.playPoolEventById = function (evId) {
    let found = null;
    Object.keys(EV).forEach((k) => {
      const m = (EV[k] || []).find((e) => e.id === evId);
      if (m) found = m;
    });
    if (!found) return;
    if (!state.seenEvents.includes(found.id)) state.seenEvents.push(found.id);
    applyStageView("l2d");
    playStory(null, {
      bg: found.bg || "cafe1f",
      cg: found.cg || null,
      loc: found.loc || `🎭 ${found.title}`,
      sub: `经营演出回放 · ${found.title}`,
      lines: found.lines
    });
    renderAll();
  };

  window.openNextPendingDate = function () {
    if (!state.pendingDates.length) {
      window.setDrawerOpen(true, "chapters");
      return;
    }
    window.playDateEvent(state.pendingDates[0]);
  };

  function affectionTier(val) {
    if (val >= 80) return { lv: "Lv.4", label: "双向奔赴", color: "#ff7aa2" };
    if (val >= 55) return { lv: "Lv.3", label: "产生依赖", color: "#e9c76d" };
    if (val >= 30) return { lv: "Lv.2", label: "逐渐卸防", color: "#7fe0a3" };
    return { lv: "Lv.1", label: "戒备试探", color: "#b8aec8" };
  }

  function showAffectionToast(text) {
    if (!text) return;
    const stage = document.querySelector(".stage-wrap");
    if (!stage) return;
    stage.querySelectorAll(".aff-toast").forEach((n) => n.remove());
    const el = document.createElement("div");
    el.className = "aff-toast";
    el.textContent = text;
    stage.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  function availOptions(period, day) {
    const sp = (day || curDay()).specialId;
    return (D.periodOptions[period] || []).filter((o) => !o.specialFor || o.specialFor === sp);
  }

  function ensureValidPlansForDay(day) {
    const mIds = availOptions("morning", day).map((o) => o.id);
    const aIds = availOptions("afternoon", day).map((o) => o.id);
    STAFF_IDS.forEach((cid) => {
      const c = D.characters[cid];
      if (!mIds.includes(c.morningTask)) c.morningTask = c.prefMorning || mIds[0];
      if (!aIds.includes(c.afternoonTask)) c.afternoonTask = c.prefAfternoon || aIds[0];
    });
  }

  function resetRunState() {
    STAFF_IDS.forEach((cid) => {
      Object.assign(D.characters[cid], JSON.parse(JSON.stringify(INITIAL_CHARS[cid])));
    });
    state.dayIdx = 0;
    state.phase = "roster";
    state.money = 4500;
    state.fans = 320;
    state.nextBuff = 1.0;
    state.rentDefaults = 0;
    state.totalBreakdowns = 0;
    state.rentSettledToday = false;
    state.lastDayBreakdowns = [];
    state.lastRentNotice = "";
    state.morningReport = [];
    state.afternoonReport = [];
    state.afternoonTotal = 0;
    state.wxSessions = {};
    state.wxActiveThreadId = null;
    state.pendingDates = [];
    state.watchedDates = [];
    state.seenEvents = [];
    state.lastEventByPool = {};
    state.wxReplied = false;
    ensureValidPlansForDay(D.calendar[0]);
  }

  function effectiveSkill(c, stat) {
    let val = typeof c[stat] === "number" ? c[stat] : 50;
    if (c.fatigue >= 80) val *= 0.65;
    if (c.stress >= 80) val *= 0.6;
    return val;
  }

  function applyStageView(viewMode) {
    state.stageView = viewMode;
    const is3d = viewMode === "3d" && !!window.CAFE_SIM_3D;
    const stageWrap = document.querySelector(".stage-wrap");
    if (stageWrap) stageWrap.classList.toggle("sim3d-mode", is3d);
    if (window.CAFE_SIM_3D) {
      window.CAFE_SIM_3D.setVisible(is3d);
      if (is3d) window.CAFE_SIM_3D.syncWithGameState(state, D);
    }
    const b3d = document.getElementById("btn-view-3d");
    const bl2d = document.getElementById("btn-view-l2d");
    if (b3d) b3d.classList.toggle("active", is3d);
    if (bl2d) bl2d.classList.toggle("active", !is3d);
  }

  window.switchStageView = function (viewMode, ev) {
    if (ev) ev.stopPropagation();
    applyStageView(viewMode);
  };

  // Voice playback currently disabled (local TTS mp3 assets retained offline)

  // ==================== FLOATING (!) TOOLTIP ENGINE ====================
  function escAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function infoTip(title, text) {
    const tAttr = title ? ` data-tip-title="${escAttr(title)}"` : "";
    return `<span class="info-tip" onclick="event.stopPropagation()"${tAttr} data-tip="${escAttr(text)}">!</span>`;
  }

  function initTooltipSystem() {
    let tipEl = document.getElementById("global-tooltip");
    if (!tipEl) {
      tipEl = document.createElement("div");
      tipEl.id = "global-tooltip";
      document.body.appendChild(tipEl);
    }

    let activeTrigger = null;

    function positionTooltip(clientX, clientY, anchorEl) {
      const pad = 12;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = tipEl.getBoundingClientRect();
      const w = rect.width || 240;
      const h = rect.height || 80;

      let x = clientX + 14;
      let y = clientY + 14;

      if (anchorEl && (clientX === 0 && clientY === 0)) {
        const ar = anchorEl.getBoundingClientRect();
        x = ar.left;
        y = ar.bottom + 8;
      }

      if (x + w + pad > vw) {
        x = Math.max(pad, clientX - w - 14);
      }
      if (y + h + pad > vh) {
        y = Math.max(pad, clientY - h - 14);
      }
      tipEl.style.left = Math.round(x) + "px";
      tipEl.style.top = Math.round(y) + "px";
    }

    function showTip(el, cx, cy) {
      const text = el.getAttribute("data-tip");
      if (!text) return;
      const title = el.getAttribute("data-tip-title");
      activeTrigger = el;
      el.classList.add("active");
      tipEl.innerHTML =
        (title ? `<span class="tip-title">${escAttr(title)}</span>` : "") +
        escAttr(text).replace(/\\n/g, "\n");
      tipEl.classList.add("show");
      positionTooltip(cx, cy, el);
    }

    function hideTip() {
      if (activeTrigger) activeTrigger.classList.remove("active");
      activeTrigger = null;
      tipEl.classList.remove("show");
    }
    window._hideGlobalTooltip = hideTip;

    document.addEventListener("mouseover", (e) => {
      const el = e.target && e.target.closest ? e.target.closest(".info-tip[data-tip]") : null;
      if (el) showTip(el, e.clientX, e.clientY);
    });

    document.addEventListener("mousemove", (e) => {
      if (activeTrigger && tipEl.classList.contains("show")) {
        positionTooltip(e.clientX, e.clientY, activeTrigger);
      }
    });

    document.addEventListener("mouseout", (e) => {
      const el = e.target && e.target.closest ? e.target.closest(".info-tip[data-tip]") : null;
      if (el && el === activeTrigger) {
        hideTip();
      }
    });

    document.addEventListener("click", (e) => {
      const el = e.target && e.target.closest ? e.target.closest(".info-tip[data-tip]") : null;
      if (el) {
        e.stopPropagation();
        if (activeTrigger === el && tipEl.classList.contains("show")) {
          hideTip();
        } else {
          showTip(el, e.clientX, e.clientY);
        }
      } else if (activeTrigger) {
        hideTip();
      }
    });
  }

  const VOICE_ENABLED = false;

  function updateVoiceUi() {
    const vBtn = document.getElementById("gal-voice-btn");
    if (vBtn) vBtn.style.display = "none";
  }

  function playVoiceClip() {
    // TTS voice playback disabled (local voice assets retained offline only)
    state.currentVoiceUrl = null;
    updateVoiceUi();
  }

  window.replayCurrentVoice = function (ev) {
    if (ev) ev.stopPropagation();
  };

  window.toggleVoiceMute = function () {};

  function curDay() {
    return D.calendar[state.dayIdx] || D.calendar[0];
  }

  function init() {
    initTooltipSystem();
    if (window.CAFE_SIM_3D) {
      window.CAFE_SIM_3D.init(".stage-wrap");
    }
    if (window.LIVE2D_STAGE) {
      window.LIVE2D_STAGE.init(".stage-wrap");
    }
    applyStageView("l2d");
    renderAll();
    // Pre-load prologue behind title screen
    playStory("prologue_story");
  }

  // ==================== START & MODE SWITCHING ====================
  window.startGameMode = function (modeType) {
    const titleEl = document.getElementById("title-screen");
    if (titleEl) titleEl.classList.add("hidden");
    resetRunState();

    if (modeType === "prologue") {
      state.mode = "prologue";
      state.tutorialStep = 0;
      state.unlockedDossiers = ["luchen"];
      state.drawerOpen = false;
      applyStageView("l2d");
      playStory("prologue_story");
      syncDrawerDOM();
      renderAll();
    } else if (modeType === "tutorial") {
      state.mode = "game";
      state.tutorialStep = 1;
      state.sideTab = "ops";
      playStory("opening_day");
      applyStageView("3d");
      state.drawerOpen = true;
      syncDrawerDOM();
      renderAll();
    } else {
      // sandbox
      state.mode = "game";
      state.tutorialStep = 0;
      state.sideTab = "ops";
      playStory("opening_day");
      applyStageView("3d");
      state.drawerOpen = true;
      syncDrawerDOM();
      renderAll();
    }
  };

  window.showTitleScreen = function () {
    const titleEl = document.getElementById("title-screen");
    if (titleEl) titleEl.classList.remove("hidden");
  };

  window.finishPrologueToTutorial = function () {
    resetRunState();
    state.mode = "game";
    state.tutorialStep = 1;
    state.sideTab = "ops";
    // Set Mahiru stress to 68% so player immediately sees how resting clears high stress
    D.characters.mahiru.stress = 68;
    D.characters.mahiru.onDuty = true;
    playStory("opening_day");
    applyStageView("3d");
    state.drawerOpen = true;
    syncDrawerDOM();
    renderAll();
  };

  window.skipTutorial = function () {
    state.tutorialStep = 0;
    renderAll();
  };

  window.toggleGuideModal = function (show) {
    const modal = document.getElementById("guide-modal");
    if (modal) modal.classList.toggle("show", !!show);
  };

  // ==================== STORY & GALGAME ENGINE ====================
  function updateGalFooterButtons() {
    const openBtn = document.getElementById("gal-open-ops-btn");
    const nextHintEl = document.getElementById("gal-next-hint");
    const st = state.activeStory;
    if (!openBtn || !nextHintEl || !st) return;
    const ln = st.lines[state.lineIdx];
    const hasChoices = !!(ln && ln.choices && ln.choices.length);
    const isLast = state.lineIdx >= st.lines.length - 1;

    if (hasChoices || (ln && ln.isPrologueEnd) || state.mode !== "game") {
      openBtn.style.display = "none";
      return;
    }

    if (isLast && !state.drawerOpen) {
      openBtn.style.display = "inline-flex";
      if (state.sideTab === "phone") {
        openBtn.textContent = "📱 打开手机微信 ▸";
      } else {
        openBtn.textContent = "📋 打开经营面板 ▸";
      }
      nextHintEl.textContent = "点击画面也可弹出";
    } else {
      openBtn.style.display = "none";
      nextHintEl.textContent = isLast ? "▶ 请在右侧面板操作" : "▼ 点击继续";
    }
  }

  function playStory(key, customStory) {
    const st = customStory || S[key];
    if (!st) return;
    state.activeStory = st;
    state.lineIdx = 0;

    // Auto-close floating drawer for immersive fullscreen storytelling whenever a real story/CG/date plays
    const hasCg = !!(st.cg || (st.lines && st.lines.some((l) => l.cg)));
    const hasChoices = !!(st.lines && st.lines.some((l) => l.choices && l.choices.length));
    const isFullStory =
      state.mode === "prologue" ||
      st.isDateEvent ||
      hasCg ||
      hasChoices ||
      (st.lines && st.lines.length > 1);
    if (!st.keepDrawerOpen && isFullStory) {
      state.drawerOpen = false;
    }

    showCurrentLine();
    syncDrawerDOM();
  }

  function showCurrentLine() {
    const st = state.activeStory;
    if (!st) return;
    const ln = st.lines[state.lineIdx];
    if (!ln) return;

    if (ln.unlockDossier && !state.unlockedDossiers.includes(ln.unlockDossier)) {
      state.unlockedDossiers.push(ln.unlockDossier);
      if (state.mode === "prologue") renderAll();
    }

    const bgEl = document.getElementById("stage-bg");
    const cgEl = document.getElementById("stage-cg");
    const locTitle = document.getElementById("loc-title");
    const locSub = document.getElementById("loc-sub");

    const bgKey = ln.bg || st.bg || "cafe1f";
    if (D.backgrounds[bgKey]) bgEl.src = D.backgrounds[bgKey];
    if (window.LIVE2D_STAGE) window.LIVE2D_STAGE.setScene(bgKey);

    // Only show full-screen CG if the current line explicitly specifies ln.cg (or if the story has st.cg and the line has no sprites)
    const cgKey = ln.cg || (!ln.sprites && st.cg) || null;
    if (cgKey && D.cgs[cgKey]) {
      cgEl.src = D.cgs[cgKey];
      cgEl.classList.add("show");
      // Automatically reveal dramatic full-screen CGs (can still toggle back anytime)
      if (state.stageView === "3d") applyStageView("l2d");
    } else {
      cgEl.classList.remove("show");
    }

    locTitle.textContent = st.loc || "1F · 404 女仆喫茶";
    locSub.textContent = st.sub || curDay().weekLabel;

    // Render Live2D rigged models (plus DOM fallback if WebGL disabled)
    const spWrap = document.getElementById("sprite-layer");
    spWrap.innerHTML = "";
    const l2dList = [];
    if (!cgKey && ln.sprites && ln.sprites.length) {
      ln.sprites.forEach((token, idx) => {
        const [cid, mood] = token.split(":");
        const ch = D.characters[cid];
        if (!ch) return;
        const src = (ch.sprites && ch.sprites[mood]) || ch.sprites.normal;
        l2dList.push({ cid, mood: mood || "normal", src });
        if (!window.LIVE2D_STAGE || !window.LIVE2D_STAGE.enabled) {
          const img = document.createElement("img");
          img.className = "sprite-item";
          if (typeof ln.speaking === "number") {
            img.classList.add(ln.speaking === idx ? "speaking" : "dim");
          }
          img.src = src;
          spWrap.appendChild(img);
        }
      });
    }
    if (window.LIVE2D_STAGE && window.LIVE2D_STAGE.enabled) {
      window.LIVE2D_STAGE.setCharacters(l2dList, ln.speaking, !!cgKey);
    }

    document.getElementById("gal-speaker").textContent = ln.speaker || "旁白";
    document.getElementById("gal-tag").textContent = ln.tag || "";

    // Play neural TTS voice clip for this line
    playVoiceClip(ln.voice || null);

    const textEl = document.getElementById("gal-text");
    if (state.typingTimer) clearInterval(state.typingTimer);
    textEl.textContent = "";
    const full = ln.text || "";
    let i = 0;
    state.typingTimer = setInterval(() => {
      textEl.textContent = full.slice(0, ++i);
      if (i >= full.length) clearInterval(state.typingTimer);
    }, 14);

    // Render interactive dialogue choices or prologue completion button in centered Galgame overlay
    const choicesEl = document.getElementById("gal-choices");
    const nextHintEl = document.getElementById("gal-next-hint");
    choicesEl.innerHTML = "";
    choicesEl.classList.remove("active");

    if (ln.choices && ln.choices.length) {
      nextHintEl.textContent = "▲ 请在画面中央做出选择";
      choicesEl.classList.add("active");
      const title = document.createElement("div");
      title.className = "gal-choices-title";
      title.textContent = "◆ 请做出选择 ◆";
      choicesEl.appendChild(title);

      ln.choices.forEach((ch) => {
        const btn = document.createElement("button");
        btn.className = "gal-choice-btn" + (ch.primary ? " primary-cta" : "");
        btn.textContent = ch.label;
        btn.onclick = function (ev) {
          ev.stopPropagation();
          if (ch.affection && typeof ch.affection === "object") {
            const gained = [];
            Object.keys(ch.affection).forEach((cid) => {
              const d = ch.affection[cid];
              if (d && D.characters[cid]) {
                addAffection(cid, d);
                gained.push(`${D.characters[cid].name} 好感 ${d > 0 ? "+" : ""}${d}`);
              }
            });
            if (gained.length) showAffectionToast("♥ " + gained.join(" · "));
          }
          if (typeof ch.action === "function") {
            ch.action();
            return;
          }
          state.lineIdx = ch.nextLine;
          showCurrentLine();
          renderAll();
        };
        choicesEl.appendChild(btn);
      });
    } else if (ln.isPrologueEnd) {
      nextHintEl.textContent = "▲ 点击画面中央开始第一天营业";
      choicesEl.classList.add("active");
      const title = document.createElement("div");
      title.className = "gal-choices-title";
      title.textContent = "◆ 序章完 · 明天开工 ◆";
      choicesEl.appendChild(title);

      const btn = document.createElement("button");
      btn.className = "gal-choice-btn primary-cta";
      btn.textContent = "▶ 收好平板 · 开始第一天试营业";
      btn.onclick = function (ev) {
        ev.stopPropagation();
        window.finishPrologueToTutorial();
      };
      choicesEl.appendChild(btn);
    } else {
      nextHintEl.textContent =
        state.lineIdx < st.lines.length - 1
          ? "▼ 点击继续"
          : state.mode === "prologue"
          ? "▼ 点击进入教学"
          : "▶ 请在右侧面板操作";
    }
    updateGalFooterButtons();

    const prog = document.getElementById("gal-progress");
    prog.textContent = `${state.lineIdx + 1} / ${st.lines.length}`;
  }

  window.onStageClick = function (ev) {
    if (window.LIVE2D_STAGE && ev) {
      window.LIVE2D_STAGE.triggerTapBounce(ev.clientX, ev.clientY);
    }
    window.advanceDialogue();
  };

  window.advanceDialogue = function () {
    const st = state.activeStory;
    if (!st) return;
    const textEl = document.getElementById("gal-text");
    const ln = st.lines[state.lineIdx];
    if (!ln) return;

    if (textEl.textContent.length < ln.text.length) {
      clearInterval(state.typingTimer);
      textEl.textContent = ln.text;
      return;
    }
    if (ln.choices && ln.choices.length) {
      return; // wait for player to click choice
    }
    if (ln.isPrologueEnd) {
      window.finishPrologueToTutorial();
      return;
    }
    if (typeof ln.nextLine === "number" && ln.nextLine < st.lines.length) {
      state.lineIdx = ln.nextLine;
      showCurrentLine();
      return;
    }
    if (state.lineIdx < st.lines.length - 1) {
      state.lineIdx++;
      showCurrentLine();
      return;
    }
    // Reached final line in game mode while drawer is closed -> smoothly pop open operations/phone drawer!
    if (state.mode === "game" && !state.drawerOpen) {
      window.setDrawerOpen(true);
    }
  };

  // ==================== ROSTER & 4-PERIOD OPERATIONS ====================
  window.toggleDuty = function (cid) {
    if (state.phase !== "roster") return;
    const ch = D.characters[cid];
    if (!ch || ch.forcedRest) return; // Burned-out staff must take mandatory 1-day sick leave
    ch.onDuty = !ch.onDuty;
    if (window.CAFE_SIM_3D) window.CAFE_SIM_3D.syncWithGameState(state, D);
    renderAll();
  };

  window.setCharPlan = function (cid, period, optId) {
    if (state.phase !== "roster") return;
    const ch = D.characters[cid];
    if (!ch) return;
    if (period === "morning") ch.morningTask = optId;
    if (period === "afternoon") ch.afternoonTask = optId;
    renderAll();
  };

  window.applyRecommendedPlans = function () {
    if (state.phase !== "roster") return;
    const d = curDay();
    const mAvail = availOptions("morning", d);
    const aAvail = availOptions("afternoon", d);
    const mSpecial = mAvail.find((o) => o.specialFor);
    const aSpecial = aAvail.find((o) => o.specialFor);

    STAFF_IDS.forEach((cid) => {
      const c = D.characters[cid];
      if (!c.onDuty) return;
      if (mSpecial) c.morningTask = mSpecial.id;
      else if (c.stress >= 55) c.morningTask = "m_craft";
      else c.morningTask = c.prefMorning || mAvail[0].id;

      if (aSpecial) c.afternoonTask = aSpecial.id;
      else if (c.stress >= 55) c.afternoonTask = "a_food";
      else c.afternoonTask = c.prefAfternoon || aAvail[0].id;
    });
    showAffectionToast("⚡ 已按每位妹妹的专长与当日限定推荐排班");
    renderAll();
  };

  function executeMorningPlans(day, restedNames, sickNames) {
    const activeChars = STAFF_IDS.map((id) => D.characters[id]).filter((c) => c.onDuty);
    const mAvail = availOptions("morning", day);
    const report = [];
    const statLabel = { food: "美食", charm: "饭撒", stage: "唱跳", social: "社媒" };
    let featuredOpt = null;

    activeChars.forEach((c) => {
      const opt = mAvail.find((o) => o.id === c.morningTask) || mAvail[0];
      if (!opt) return;
      if (opt.stat && typeof c[opt.stat] === "number") {
        c[opt.stat] = Math.min(100, c[opt.stat] + opt.gain);
      }
      c.fatigue = Math.max(0, Math.min(100, c.fatigue + opt.fatigue));
      c.stress = Math.max(0, Math.min(100, c.stress + opt.stress));
      const matched = opt.id === c.prefMorning || !!opt.specialFor;
      const affGain = matched ? 2 : 0;
      addAffection(c.id, affGain);
      report.push({
        cid: c.id,
        name: c.name,
        taskName: opt.name.replace(/^[A-D]\.\s*/, ""),
        statText: `${statLabel[opt.stat] || "能力"} +${opt.gain}`,
        affGain,
        matched
      });
      if (!featuredOpt || opt.specialFor || opt.id === "m_food") {
        featuredOpt = opt;
      }
    });

    state.morningReport = report;
    const isMajorCgDay = ["typhoon_kohaku", "break_badge", "reine_rebel", "new_year_finale"].includes(day.specialId);
    applyStageView(isMajorCgDay ? "l2d" : "3d");
    if (window.CAFE_SIM_3D) {
      window.CAFE_SIM_3D.syncWithGameState({ ...state, phase: "morning" }, D, featuredOpt ? featuredOpt.id : "m_food");
    }

    if (day.specialId === "typhoon_kohaku") {
      playStory("typhoon_kohaku");
    } else if (day.specialId === "break_badge") {
      playStory("break_badge");
    } else if (day.specialId === "reine_rebel") {
      playStory("reine_rebel");
    } else if (day.specialId === "new_year_finale") {
      playStory("new_year_finale");
    } else if (activeChars.length === 0) {
      playStory(null, {
        bg: "cafe1f",
        loc: "1F · 全员休假闭店",
        sub: "今日无人排班 · 全员疲劳与压力清零",
        lines: [
          {
            speaker: "陆沉",
            sprites: ["luchen:normal"],
            speaking: 0,
            text: "“行，今天干脆全员放假拉闸歇一天。拉下卷帘门清点库存，明天满血回来再补营业额。”"
          }
        ]
      });
    } else if (featuredOpt && featuredOpt.specialFor && featuredOpt.storyKey && S[featuredOpt.storyKey]) {
      playStory(featuredOpt.storyKey);
    } else if (activeChars.length > 0) {
      // Pick randomly from all assigned morning tasks that have unseen events (variety every day!)
      const assignedIds = [...new Set(activeChars.map((c) => c.morningTask).filter((id) => EV[id]))];
      const withUnseen = assignedIds.filter((id) =>
        (EV[id] || []).some((e) => isPoolEventEligible(e) && !state.seenEvents.includes(e.id))
      );
      const poolPick =
        (withUnseen.length ? withUnseen[Math.floor(Math.random() * withUnseen.length)] : null) ||
        (assignedIds.length ? assignedIds[Math.floor(Math.random() * assignedIds.length)] : null) ||
        (featuredOpt ? featuredOpt.id : "m_food");
      triggerPoolEvent(poolPick, featuredOpt && featuredOpt.storyKey, "① 上午备场完成");
    } else {
      const restSummary = [];
      if (sickNames.length) restSummary.push(`${sickNames.join("、")} 病休调养`);
      if (restedNames.length) restSummary.push(`${restedNames.join("、")} 今日休假`);
      playStory(null, {
        bg: "cafe1f",
        loc: "1F · ① 上午分头备场",
        sub: restSummary.length ? restSummary.join(" / ") : "全员按各自排班备场中",
        lines: [
          {
            speaker: "陆沉",
            sprites: ["luchen:normal", "kohaku:normal"],
            speaking: 0,
            text: "“各就各位，上午先按各自排好的项目分头练。我四处转转，看看谁那边需要搭把手。”"
          }
        ]
      });
    }
  }

  window.confirmRoster = function () {
    const restedNames = [];
    const sickNames = [];
    STAFF_IDS.forEach((cid) => {
      const ch = D.characters[cid];
      if (!ch.onDuty) {
        if (ch.forcedRest) sickNames.push(ch.name);
        else restedNames.push(ch.name);
        ch.fatigue = 0;
        ch.stress = 0;
        ch.forcedRest = false;
      }
    });
    const day = curDay();
    ensureValidPlansForDay(day);
    state.phase = "morning";
    state.lastDayBreakdowns = [];
    if (state.tutorialStep === 1) state.tutorialStep = 2;
    executeMorningPlans(day, restedNames, sickNames);
    renderAll();
  };

  function executeAfternoonShifts(day) {
    const activeChars = STAFF_IDS.map((id) => D.characters[id]).filter((c) => c.onDuty);
    const nAct = activeChars.length;
    const hMult = STAFF_MULT[nAct] || 0;
    const aAvail = availOptions("afternoon", day);
    const report = [];
    let totalEarned = 0;
    let featuredOpt = null;

    activeChars.forEach((c) => {
      const opt = aAvail.find((o) => o.id === c.afternoonTask) || aAvail[0];
      if (!opt) return;
      const skill = effectiveSkill(c, opt.stat);
      const earned = Math.round((opt.baseMoney / nAct) * (0.72 + skill / 180) * hMult * state.nextBuff);
      totalEarned += earned;
      state.money += earned;
      c[opt.stat] = Math.min(100, c[opt.stat] + 4);
      c.fatigue = Math.max(0, Math.min(100, c.fatigue + opt.fatigue));
      c.stress = Math.max(0, Math.min(100, c.stress + opt.stress));
      const matched = opt.id === c.prefAfternoon || !!opt.specialFor || (opt.stat === "charm" && c.charm >= 75) || (opt.stat === "food" && c.food >= 75);
      const affGain = matched ? 2 : 0;
      addAffection(c.id, affGain);
      report.push({
        cid: c.id,
        name: c.name,
        taskName: opt.name.replace(/^[A-D]\.\s*/, ""),
        earned,
        stressDelta: opt.stress,
        affGain
      });
      if (!featuredOpt || opt.specialFor || opt.baseMoney > featuredOpt.baseMoney) {
        featuredOpt = opt;
      }
    });

    state.afternoonReport = report;
    state.afternoonTotal = totalEarned;
    state.phase = "afternoon";
    if (state.tutorialStep === 2) state.tutorialStep = 3;
    applyStageView("3d");
    if (window.CAFE_SIM_3D) {
      window.CAFE_SIM_3D.syncWithGameState({ ...state, phase: "afternoon" }, D, featuredOpt ? featuredOpt.id : "a_food");
    }

    if (nAct === 0) {
      playStory(null, {
        bg: "cafe1f",
        loc: "1F · 休假闭店中",
        sub: "午市营收 ¥0",
        lines: [
          {
            speaker: "旁白",
            sprites: ["luchen:normal"],
            speaking: 0,
            text: "门口挂着「今日店休」的木牌，零星有熟客透过玻璃朝里张望两眼便转身离开。午市营收 ¥0。"
          }
        ]
      });
    } else if (featuredOpt && featuredOpt.specialFor && featuredOpt.storyKey && S[featuredOpt.storyKey]) {
      playStory(featuredOpt.storyKey);
    } else {
      const assignedIds = [...new Set(activeChars.map((c) => c.afternoonTask).filter((id) => EV[id]))];
      const withUnseen = assignedIds.filter((id) =>
        (EV[id] || []).some((e) => isPoolEventEligible(e) && !state.seenEvents.includes(e.id))
      );
      const poolPick =
        (withUnseen.length ? withUnseen[Math.floor(Math.random() * withUnseen.length)] : null) ||
        (assignedIds.length ? assignedIds[Math.floor(Math.random() * assignedIds.length)] : null) ||
        (featuredOpt ? featuredOpt.id : "a_food");
      triggerPoolEvent(poolPick, featuredOpt && featuredOpt.storyKey, `午市营收 +¥${totalEarned.toLocaleString()}`);
    }
  }

  window.patrolMorning = function (cid) {
    if (state.phase !== "morning") return;
    if (cid && D.characters[cid]) {
      const c = D.characters[cid];
      addAffection(cid, 4);
      c.stress = Math.max(0, c.stress - 8);
      c.fatigue = Math.max(0, c.fatigue - 5);
      showAffectionToast(`♥ ${c.name} 好感 +4 · 压力 -8%`);
    }
    executeAfternoonShifts(curDay());
    renderAll();
  };

  window.patrolAfternoon = function (cid) {
    if (state.phase !== "afternoon") return;
    if (cid && D.characters[cid]) {
      const c = D.characters[cid];
      addAffection(cid, 4);
      c.stress = Math.max(0, c.stress - 10);
      showAffectionToast(`♥ ${c.name} 好感 +4 · 压力 -10%`);
      triggerPoolEvent(`patrol_${cid}`, null, `午市支援 ${c.name} · 压力 -10%`);
    }
    state.phase = "evening";
    if (state.tutorialStep === 3) state.tutorialStep = 4;
    renderAll();
  };

  window.runOption = function (optId) {
    const list = D.periodOptions[state.phase] || [];
    const opt = list.find((o) => o.id === optId);
    if (!opt) return;

    const activeChars = STAFF_IDS.map((id) => D.characters[id]).filter((c) => c.onDuty);
    const hMult = STAFF_MULT[activeChars.length] || 0;

    if (state.phase === "evening") {
      const avgStage = activeChars.length
        ? activeChars.reduce((acc, c) => acc + effectiveSkill(c, "stage"), 0) / activeChars.length
        : 0;
      const earned = Math.round(opt.baseMoney * (0.78 + avgStage / 160) * hMult * state.nextBuff);
      state.money += earned;
      state.fans += Math.round(earned / 35);
      state.nextBuff = 1.0;

      const brokenNames = [];
      activeChars.forEach((c) => {
        c.stage = Math.min(100, c.stage + 5);
        c.fatigue = Math.max(0, Math.min(100, c.fatigue + opt.fatigue));
        c.stress = Math.max(0, Math.min(100, c.stress + opt.stress));
        if (opt.id === "e_full_band" || opt.specialFor) addAffection(c.id, 2);
        else if (opt.id === "e_solo" && c.id === "reine") addAffection(c.id, 3);
        else addAffection(c.id, 1);

        if (c.stress >= 90 || c.fatigue >= 95) {
          c.forcedRest = true;
          addAffection(c.id, -6);
          state.money -= 2500;
          state.totalBreakdowns++;
          brokenNames.push(c.name);
        }
      });
      state.lastDayBreakdowns = brokenNames;

      state.phase = "night";
      state.wxReplied = false;
      state.wxSessions = {};
      state.wxActiveThreadId = null;
      if (state.tutorialStep === 4) state.tutorialStep = 5;
      applyStageView("3d");
      if (window.CAFE_SIM_3D) window.CAFE_SIM_3D.syncWithGameState({ ...state, phase: "evening" }, D, optId);
      if (activeChars.length === 0) {
        playStory(null, {
          bg: "liveB1",
          loc: "B1 · 晚场店休",
          sub: "今晚票房 ¥0 · 进入④打烊后",
          lines: [
            {
              speaker: "旁白",
              sprites: ["luchen:normal"],
              speaking: 0,
              text: "地下舞台熄着灯，今晚没有排演。去右侧决定打烊后的宣发安排，准备迎接明天吧。"
            }
          ]
        });
      } else if (brokenNames.length) {
        const loss = brokenNames.length * 2500;
        playStory(null, {
          bg: "liveB1",
          loc: "⚠️ 状态亮红灯 · 临时收场",
          sub: `票房 +¥${earned.toLocaleString()} ｜ 赔付买药 -¥${loss.toLocaleString()}`,
          lines: [
            {
              speaker: "陆沉",
              sprites: ["luchen:normal", "kohaku:normal"],
              speaking: 0,
              text: `演出刚落幕，${brokenNames.join("、")}扶着墙喘得直不起腰——硬撑过头了。\n“先别算账了，退掉后面几张加拍单，拿店里备用金去买退烧药和糖水。${brokenNames.join("、")}明天强制病休一天，谁劝都不准上岗。”\n（紧急退单与买药支出 ¥${loss.toLocaleString()}，好感 -6，次日已自动锁定病休）`
            }
          ]
        });
      } else if (opt.specialFor && opt.storyKey && S[opt.storyKey]) {
        playStory(opt.storyKey);
      } else if (EV[opt.id] && EV[opt.id].length) {
        triggerPoolEvent(opt.id, opt.storyKey, `票房 +¥${earned.toLocaleString()}`);
      } else if (opt.storyKey && S[opt.storyKey]) {
        playStory(opt.storyKey);
      } else {
        playStory(null, {
          bg: "liveB1",
          loc: "B1 · 演出结束",
          sub: `今晚票房 +¥${earned} · 进入④打烊后`,
          lines: [
            {
              speaker: "白石零音",
              sprites: ["reine:normal", "mahiru:normal"],
              speaking: 0,
              text: `零音把麦克风插回支架，顺手拿毛巾擦了把汗。\n“唱完了，今晚门票大概进了 ¥${earned}。九点半了，楼上准备收摊吧。”`
            }
          ]
        });
      }
    } else if (state.phase === "night") {
      state.nextBuff = typeof opt.buffNext === "number" ? opt.buffNext : 1.0;
      STAFF_IDS.forEach((id) => {
        const c = D.characters[id];
        c.stress = Math.max(0, Math.min(100, c.stress + (opt.stressDelta || 0)));
        addAffection(id, 1);
      });
      if (opt.id === "n_rain_stay" || opt.id === "n_bday_cake") {
        addAffection("mahiru", 8);
        showAffectionToast("♥ 林真昼 好感 +9 · 全员压力大幅缓解");
      } else if (opt.id === "n_video") {
        addAffection("millie", 3);
        showAffectionToast("♥ 苏千禧 好感 +4 · 次日客流 ×1.40");
      } else if (opt.id === "n_red") {
        showAffectionToast("♥ 全员好感 +1 · 次日客流 ×1.28");
      }
      applyStageView("l2d"); // Switch back to intimate Live2D / CG stage for late-night story & WeChat!
      if (opt.specialFor && opt.storyKey && S[opt.storyKey]) {
        playStory(opt.storyKey);
      } else if (EV[opt.id] && EV[opt.id].length) {
        triggerPoolEvent(opt.id, opt.storyKey, "进入睡前手机与微信");
      } else if (opt.storyKey && S[opt.storyKey]) {
        playStory(opt.storyKey);
      }
      if (state.tutorialStep === 5) state.tutorialStep = 6;
      state.sideTab = "phone";
    }
    renderAll();
  };

  // ==================== MULTI-TURN WECHAT ENGINE (ALL THREADS REPLYABLE) ====================
  function getTonightThreads() {
    const list = (W.byDay && W.byDay[state.dayIdx]) || (W.byDay && W.byDay[0]) || [];
    return list;
  }

  function asBubbleList(val) {
    if (!val) return [];
    return Array.isArray(val) ? val : [val];
  }

  function getUnreadWeChatCount() {
    const threads = getTonightThreads();
    return threads.filter((t) => !(state.wxSessions[t.id] && state.wxSessions[t.id].done)).length;
  }

  window.closeWeChatThread = function () {
    state.wxActiveThreadId = null;
    renderAll();
  };

  window.openWeChatThread = function (threadId) {
    const thread = getTonightThreads().find((t) => t.id === threadId);
    if (!thread) return;
    const firstTurn = thread.turns[0];

    if (!state.wxSessions[threadId]) {
      const initLog = [{ type: "recall", text: thread.recall }];
      asBubbleList(firstTurn.incoming).forEach((line, idx) => {
        initLog.push({ type: "her", cid: thread.cid, showAva: idx === 0, text: line });
      });
      state.wxSessions[threadId] = {
        threadId: thread.id,
        cid: thread.cid,
        turnIdx: 0,
        done: false,
        totalAff: 0,
        totalStress: 0,
        log: initLog
      };
    }
    state.wxActiveThreadId = threadId;
    state.drawerOpen = true;
    state.sideTab = "phone";

    applyStageView("l2d");
    const c = D.characters[thread.cid];
    playStory(null, {
      bg: "rooftop3f",
      loc: `💬 微信 · ${c ? c.name : thread.nick}`,
      sub: `${thread.time} · ${thread.title}`,
      keepDrawerOpen: true,
      lines: [
        {
          speaker: "旁白",
          sprites: [`${thread.cid}:${firstTurn.mood || "normal"}`],
          speaking: 0,
          text: `${thread.time}，放在桌边的手机连着震了几下。屏幕亮起，是${c ? c.name : thread.nick}发来的几条微信。`
        }
      ]
    });
    renderAll();
    const logEl = document.getElementById("wx-chat-log");
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
  };

  window.pickWeChatReply = function (optIdx) {
    const sess = state.wxActiveThreadId ? state.wxSessions[state.wxActiveThreadId] : null;
    if (!sess || sess.done) return;
    const thread = getTonightThreads().find((t) => t.id === sess.threadId);
    if (!thread) return;
    const turn = thread.turns[sess.turnIdx];
    const opt = turn && turn.options[optIdx];
    if (!opt) return;

    const c = D.characters[thread.cid];
    const affDelta = addAffection(thread.cid, opt.affection || 0);
    const stressDrop = opt.stress || 0;
    if (c) c.stress = Math.max(0, c.stress - stressDrop);
    sess.totalAff += affDelta;
    sess.totalStress += stressDrop;

    sess.log.push({ type: "me", text: opt.reply });
    sess.log.push({ type: "delta", text: `♥ ${c.name} 好感 +${affDelta} · 压力 -${stressDrop}%` });
    asBubbleList(opt.reaction).forEach((line, idx) => {
      sess.log.push({ type: "her", cid: thread.cid, showAva: idx === 0, text: line });
    });

    showAffectionToast(`♥ ${c.name} 好感 +${affDelta} · 压力 -${stressDrop}%`);

    const nextIdx = sess.turnIdx + 1;
    if (nextIdx < thread.turns.length) {
      sess.turnIdx = nextIdx;
      const nextTurn = thread.turns[nextIdx];
      asBubbleList(nextTurn.incoming).forEach((line, idx) => {
        sess.log.push({ type: "her", cid: thread.cid, showAva: false, newBeat: idx === 0, text: line });
      });
      playStory(null, {
        bg: "rooftop3f",
        loc: `💬 微信 · ${c.name}`,
        sub: `${thread.title} · 对方正在输入…`,
        keepDrawerOpen: true,
        lines: [
          {
            speaker: "旁白",
            sprites: ["luchen:normal", `${thread.cid}:${opt.mood || "normal"}`],
            speaking: 1,
            text: `消息发出去没几秒，屏幕顶端跳了会儿「对方正在输入…」，很快又连着弹回来几条。`
          }
        ]
      });
    } else {
      sess.done = true;
      state.wxReplied = true;
      const remain = getUnreadWeChatCount();
      sess.log.push({
        type: "summary",
        text: `聊完收队：${c.name} 好感 +${sess.totalAff}（当前 ${getAffection(c)}）· 压力 -${sess.totalStress}%`
      });
      playStory(null, {
        bg: "rooftop3f",
        loc: `💬 微信 · ${c.name}`,
        sub: `好感 +${sess.totalAff} · 压力 -${sess.totalStress}%`,
        keepDrawerOpen: true,
        lines: [
          {
            speaker: "旁白",
            sprites: ["luchen:normal", `${thread.cid}:${opt.mood || "normal"}`],
            speaking: 1,
            text:
              remain > 0
                ? `和${c.name}聊完这一轮，点右上角返回微信列表，还能顺手回掉另一条未读消息。`
                : `今晚几条未读消息都回完了。把手机扣回桌上，窗外后巷的霓虹灯牌刚好暗下去，可以关灯睡觉了。`
          }
        ]
      });
    }
    renderAll();
    const logEl = document.getElementById("wx-chat-log");
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
    const wxBox = document.getElementById("wx-reply-box");
    if (wxBox) wxBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  function showFinaleScorecard() {
    applyStageView("l2d");
    const fansOk = state.fans >= 1000;
    let rank = "A · 顺利守住 404";
    let rankDesc = "四期房租全部按时缴清，跨年夜千人原创演出座无虚席。";
    if (state.rentDefaults === 0 && fansOk && state.totalBreakdowns <= 2) {
      rank = "S · 完美保店（全员健康跨年）";
      rankDesc = "既按期交齐了累计 ¥86,000 房租、粉丝破千，又没把四个姑娘当消耗品压榨。";
    } else if (state.rentDefaults === 0 && fansOk) {
      rank = "A · 顺利保店";
      rankDesc = "四期房租全数结清且千人场爆满，虽然中间几回差点熬过头，好在最后稳住了。";
    } else if (state.rentDefaults <= 1) {
      rank = "B · 惊险续命";
      rankDesc = "中间经历过一次房租缺口或人气吃紧，靠陆沉临时垫付撑过了九十天之约。";
    } else {
      rank = "C · 勉强撑到跨年";
      rankDesc = `九十天里累计出现 ${state.rentDefaults} 次房租违约缺口，账本红字累累，但至少没人散伙。`;
    }

    const affLine = STAFF_IDS.map((cid) => {
      const c = D.characters[cid];
      const v = getAffection(c);
      return `${c.name} ♥${v}(${affectionTier(v).label})`;
    }).join(" ｜ ");
    const topCid = STAFF_IDS.slice().sort((a, b) => getAffection(D.characters[b]) - getAffection(D.characters[a]))[0];

    const summaryText =
      `【90 天经营总评 · ${rank}】\n` +
      `最终现金结余：¥${state.money.toLocaleString()} ｜ 粉丝数：${state.fans.toLocaleString()} / 1,000\n` +
      `房租违约：${state.rentDefaults} 次 ｜ 过劳病休：${state.totalBreakdowns} 人次\n` +
      `女主好感：${affLine}\n\n` +
      `${rankDesc}\n零点钟声快敲响了，去三楼露台选一位你想陪她跨年的姑娘吧。`;

    const endMeta = [
      { cid: "mahiru", icon: "🌸", title: "林真昼《99 分与备用钥匙》" },
      { cid: "reine", icon: "🎸", title: "白石零音《不加混响》" },
      { cid: "kohaku", icon: "🍊", title: "陈琥珀《剥好的橘子》" },
      { cid: "millie", icon: "🔌", title: "苏千禧《留给我的插座》" }
    ];

    playStory(null, {
      bg: "rooftop3f",
      cg: "finaleLive",
      loc: "W12 · 跨年夜 90 天经营总评",
      sub: `${rank} · 结余 ¥${state.money.toLocaleString()} · 粉丝 ${state.fans}`,
      lines: [
        {
          speaker: "经营结算",
          cg: "finaleLive",
          text: summaryText,
          choices: [
            ...endMeta.map((m) => {
              const v = getAffection(D.characters[m.cid]);
              const tag = m.cid === topCid ? " · ★最高好感" : v >= 65 ? " · ★羁绊达标" : "";
              return {
                label: `${m.icon} ${m.title}（♥${v}${tag}）`,
                primary: m.cid === topCid,
                action: () => window.triggerTrueEnd(m.cid)
              };
            }),
            { label: "🔄 再开一轮（回到 W1 试营业）", action: () => window.startGameMode("tutorial") }
          ]
        }
      ]
    });
    renderAll();
  }

  window.nextDay = function () {
    state.mode = "game";
    if (state.tutorialStep === 6) state.tutorialStep = 0; // Completed tutorial!

    const prevDay = curDay();
    let rentNotice = "";
    if (prevDay.payRent && !state.rentSettledToday) {
      state.rentSettledToday = true;
      state.money -= prevDay.rentGoal;
      if (state.money < 0) {
        state.rentDefaults++;
        rentNotice = `【⚠️ 房租告急】昨晚实扣房租 ¥${prevDay.rentGoal.toLocaleString()}，资金缺口 ¥${Math.abs(state.money).toLocaleString()}（陆沉先自掏老本垫付记账，违约 +1，后续营收需尽快补齐）。`;
      } else {
        rentNotice = `【💳 房租已结清】昨晚按期扣缴 ¥${prevDay.rentGoal.toLocaleString()}，当前结余 ¥${state.money.toLocaleString()}。`;
      }
    }
    state.lastRentNotice = rentNotice;

    // Completed the final W12 day -> show 90-day settlement & rooftop endings!
    if (state.dayIdx >= D.calendar.length - 1) {
      showFinaleScorecard();
      return;
    }

    state.dayIdx++;
    state.phase = "roster";
    state.sideTab = "ops";
    state.wxReplied = false;
    state.wxSessions = {};
    state.wxActiveThreadId = null;
    state.rentSettledToday = false;
    state.morningReport = [];
    state.afternoonReport = [];
    state.afternoonTotal = 0;

    // Overnight natural sleep recovery (-20% fatigue) + auto-reset onDuty except forcedRest
    const sickToday = [];
    STAFF_IDS.forEach((cid) => {
      const c = D.characters[cid];
      c.fatigue = Math.max(0, c.fatigue - 20);
      if (c.forcedRest) {
        c.onDuty = false;
        sickToday.push(c.name);
      } else {
        c.onDuty = true;
      }
    });
    ensureValidPlansForDay(curDay());

    applyStageView("3d");
    state.drawerOpen = true;
    const d = curDay();
    const extraNotes = [];
    if (rentNotice) extraNotes.push(rentNotice);
    if (sickToday.length) extraNotes.push(`【🩺 强制病休】${sickToday.join("、")} 昨夜过劳/高压亮红灯，今日自动锁定休养一天。`);
    const prefix = extraNotes.length ? extraNotes.join("\n") + "\n\n" : "";

    playStory(null, {
      bg: "cafe1f",
      loc: d.weekLabel + " · " + d.title,
      sub: d.shortHint || d.specialHint,
      keepDrawerOpen: true,
      lines: [
        {
          speaker: "陈琥珀",
          sprites: ["kohaku:normal", "luchen:normal"],
          speaking: 0,
          text: `${prefix}“早啊老板！刚顺路买了豆浆油条放吧台了。今天是 ${d.title}，先给每个人定好上午培训和下午岗位吧。”`
        }
      ]
    });
    renderAll();
  };

  window.jumpToDay = function (idx) {
    state.mode = "game";
    state.tutorialStep = 0;
    state.dayIdx = idx;
    state.phase = "roster";
    state.sideTab = "ops";
    state.wxReplied = false;
    state.wxSessions = {};
    state.wxActiveThreadId = null;
    state.rentSettledToday = false;
    state.morningReport = [];
    state.afternoonReport = [];
    state.afternoonTotal = 0;
    STAFF_IDS.forEach((cid) => {
      const c = D.characters[cid];
      c.forcedRest = false;
      c.onDuty = true;
    });
    ensureValidPlansForDay(curDay());
    const d = curDay();
    if (d.specialId && S[d.specialId]) {
      playStory(d.specialId);
    } else {
      state.drawerOpen = true;
      playStory(null, {
        bg: "cafe1f",
        loc: d.weekLabel + " · " + d.title,
        sub: d.shortHint || d.specialHint,
        keepDrawerOpen: true,
        lines: [
          {
            speaker: "陈琥珀",
            sprites: ["kohaku:normal", "luchen:normal"],
            speaking: 0,
            text: `“已经跳到 ${d.weekLabel} · ${d.title}。先给每个人定好上午和下午排班吧。”`
          }
        ]
      });
    }
    renderAll();
  };

  window.triggerTrueEnd = function (cid) {
    state.mode = "game";
    applyStageView("l2d");
    const key = "true_end_" + cid;
    if (S[key]) {
      playStory(key);
    }
  };

  // ==================== UI RENDERING ====================
  function renderTutorialBanner() {
    if (state.mode !== "game" || !state.tutorialStep || !D.tutorialSteps[state.tutorialStep]) {
      return "";
    }
    const t = D.tutorialSteps[state.tutorialStep];
    return `
      <div class="tutorial-banner">
        <div class="tutorial-head">
          <span class="tutorial-head-left">
            <span class="tutorial-badge">${t.step}</span>
            ${infoTip(t.step, t.detail || t.body || "")}
          </span>
          <button class="tutorial-skip" onclick="skipTutorial()">跳过 ✕</button>
        </div>
        <b>${t.title}</b>
      </div>`;
  }

  function renderAll() {
    if (window._hideGlobalTooltip) window._hideGlobalTooltip();
    const d = curDay();
    document.getElementById("hud-day").textContent =
      state.mode === "prologue" ? "序章 · 10/06" : d.weekLabel;
    const moneyEl = document.getElementById("hud-money");
    moneyEl.textContent =
      (state.money < 0 ? "-¥" : "¥") + Math.abs(state.money).toLocaleString();
    const moneyChip = moneyEl.closest(".stat-chip");
    if (moneyChip) {
      moneyChip.classList.toggle("debt", state.money < 0);
      moneyChip.classList.toggle("tight", state.money >= 0 && d.payRent && state.money < d.rentGoal);
    }

    const rentEl = document.getElementById("hud-rent");
    rentEl.textContent = (d.payRent ? "今日扣 ¥" : "下期 ¥") + d.rentGoal.toLocaleString();
    const rentChip = rentEl.closest(".stat-chip");
    if (rentChip) {
      rentChip.classList.toggle("rent-due", !!d.payRent && state.mode === "game");
    }

    document.getElementById("hud-fans").textContent = state.fans.toLocaleString();

    const phases = [
      { id: "roster", label: "0.排班" },
      { id: "morning", label: "①训练" },
      { id: "afternoon", label: "②午市" },
      { id: "evening", label: "③演出" },
      { id: "night", label: "④夜生活" }
    ];
    const pOrder = phases.map((p) => p.id);
    const curIdx = state.mode === "prologue" ? -1 : pOrder.indexOf(state.phase);
    document.getElementById("hud-phases").innerHTML =
      state.mode === "prologue"
        ? `<span class="phase-pill active">🎬 序章剧情中</span>`
        : phases
            .map(
              (p, i) =>
                `<span class="phase-pill ${i === curIdx ? "active" : i < curIdx ? "done" : ""}">${p.label}</span>`
            )
            .join("");

    document.querySelectorAll(".side-tab").forEach((el) => {
      el.classList.toggle("active", el.dataset.tab === state.sideTab);
    });

    // Update HUD pending affection date button & unread WeChat badge
    const dateBtn = document.getElementById("hud-date-btn");
    if (dateBtn) {
      if (state.mode === "game" && state.pendingDates.length > 0) {
        dateBtn.style.display = "inline-flex";
        dateBtn.textContent = `💌 约会邀请 (${state.pendingDates.length})`;
      } else {
        dateBtn.style.display = "none";
      }
    }
    const phoneBadge = document.getElementById("tab-phone-badge");
    const hudPhoneBtn = document.getElementById("hud-phone-btn");
    const unreadWx = state.mode === "game" ? getUnreadWeChatCount() : 0;
    if (phoneBadge) {
      if (unreadWx > 0) {
        phoneBadge.style.display = "inline-block";
        phoneBadge.textContent = String(unreadWx);
      } else {
        phoneBadge.style.display = "none";
      }
    }
    if (hudPhoneBtn) {
      hudPhoneBtn.textContent = unreadWx > 0 ? `📱 手机 (${unreadWx})` : "📱 手机";
    }
    syncDrawerDOM();

    const body = document.getElementById("side-body");
    if (state.mode === "prologue" && state.sideTab === "ops") {
      renderPrologueSidebar(body);
    } else if (state.sideTab === "ops") {
      renderOpsTab(body, d);
    } else if (state.sideTab === "phone") {
      renderPhoneTab(body);
    } else {
      renderChaptersTab(body);
    }
  }

  function renderPendingDatesBanner() {
    if (!state.pendingDates.length) return "";
    const cards = state.pendingDates
      .map((id) => {
        const ev = DT.find((x) => x.id === id);
        if (!ev) return "";
        const ch = D.characters[ev.cid];
        const thumb = D.cgs[ev.cg] || (ch ? ch.avatar : "");
        return `
          <button class="date-invite-card" onclick="playDateEvent('${ev.id}')">
            <img class="date-thumb" src="${thumb}" alt="${ev.title}">
            <div class="date-meta">
              <b>${ch ? ch.name : ""} · 《${ev.title}》</b>
              <span>${ev.tier} 好感达标 · ${ev.place}（含专属 CG · 减压 -20%）</span>
            </div>
          </button>`;
      })
      .join("");
    return `
      <div class="date-invite-box">
        <div class="date-invite-head">
          <span>💌 好感度关口已解锁！出门约会邀请</span>
          <span class="chip pink">${state.pendingDates.length} 篇待触发</span>
        </div>
        ${cards}
      </div>`;
  }

  function renderPrologueSidebar(body) {
    const cardsHtml = state.unlockedDossiers
      .map((cid) => {
        const c = D.characters[cid];
        if (!c) return "";
        return `
        <div class="char-card">
          <img class="char-avatar" src="${c.avatar}" alt="${c.name}">
          <div class="char-meta">
            <div class="char-top">
              <span class="char-name-row">
                <b>${c.name}</b>
                ${infoTip(c.name + " · 档案", c.styleDesc || "")}
              </span>
              <span class="skill-pill"><em>${c.tag}</em></span>
            </div>
          </div>
        </div>`;
      })
      .join("");

    body.innerHTML = `
      <div class="tutorial-banner">
        <div class="tutorial-head">
          <span class="tutorial-head-left">
            <span class="tutorial-badge">序章剧情</span>
            ${infoTip("序章说明", "点击左侧画面推进雨夜接手 404 喫茶的开篇剧情，下方将随出场逐一解锁人物档案；读完自动进入首日 6 步经营教学。")}
          </span>
          <button class="tutorial-skip" onclick="finishPrologueToTutorial()">跳过序章 ▶</button>
        </div>
        <b>点击左侧推进剧情，逐一解锁店员档案</b>
      </div>
      <div class="section-head">📂 人物档案 (${state.unlockedDossiers.length} / 5) ${infoTip("人物档案", "鼠标悬停各角色名字旁的感叹号可查看详细背景设定。")}</div>
      ${cardsHtml}
      <button class="op-btn special" style="text-align:center;margin-top:auto" onclick="finishPrologueToTutorial()">
        <b>⚡ 跳过序章 · 直接进入首日教学</b>
      </button>`;
  }

  function renderChips(chips) {
    if (!chips || !chips.length) return "";
    return `<div class="op-chips">${chips
      .map((c) => `<span class="chip ${c.tone || ""}">${c.text}</span>`)
      .join("")}</div>`;
  }

  function renderOpsTab(body, d) {
    ensureValidPlansForDay(d);
    const tutBanner = renderTutorialBanner();
    const activeChars = STAFF_IDS.map((cid) => D.characters[cid]).filter((c) => c.onDuty);
    const activeCount = activeChars.length;
    const effPct = Math.round((STAFF_MULT[activeCount] || 0) * 100);
    const mAvail = availOptions("morning", d);
    const aAvail = availOptions("afternoon", d);

    const shortM = (o) => {
      const clean = o.name.replace(/^[A-D]\.\s*/, "");
      const sMap = { food: "美食", stage: "唱跳", charm: "饭撒", social: "社媒" };
      const st = o.stress !== 0 ? ` 压${o.stress > 0 ? "+" : ""}${o.stress}%` : "";
      return `${clean} (${sMap[o.stat] || ""}+${o.gain}${st})`;
    };
    const shortA = (o, c) => {
      const clean = o.name.replace(/^[A-D]\.\s*/, "");
      const sMap = { food: "美食", charm: "饭撒", stage: "唱跳" };
      const st = o.stress !== 0 ? ` 压${o.stress > 0 ? "+" : ""}${o.stress}%` : "";
      return `${clean} (${sMap[o.stat] || ""}${c[o.stat] || 0}${st})`;
    };

    const charHtml = STAFF_IDS.map((cid) => {
      const c = D.characters[cid];
      const aff = getAffection(c);
      const tier = affectionTier(aff);
      const highStress = c.stress >= 60 || c.fatigue >= 60;
      const debuffTags = [];
      if (c.forcedRest) debuffTags.push(`<span class="chip pink">🩺 病休锁定</span>`);
      else {
        if (c.fatigue >= 80) debuffTags.push(`<span class="chip blue">过劳 ×0.65</span>`);
        if (c.stress >= 80) debuffTags.push(`<span class="chip pink">高压 ×0.60</span>`);
      }
      const highlightCard = state.tutorialStep === 1 && cid === "mahiru" ? "tut-highlight" : "";
      const shortRole = (c.tag.split("·")[1] || c.tag).trim();
      const charDetail = `${c.styleDesc}\n\n• 美食 ${c.food} ｜ 饭撒 ${c.charm}\n• 唱跳 ${c.stage} ｜ 社媒 ${c.social}\n• 好感度 ${aff}/100（${tier.lv} ${tier.label}）\n• 休假清零双状态；睡前自动回体 20%；状态≥80%降效，≥90%/95%次日强制病休并赔付 ¥2,500`;
      const dutyBtnLabel = c.forcedRest ? "🩺 病休" : c.onDuty ? "出勤" : "★休假";
      const dutyBtnClass = c.forcedRest ? "sick" : c.onDuty ? "work" : "rest";

      let planHtml = "";
      if (state.phase === "roster") {
        if (c.onDuty) {
          const mOptsHtml = mAvail
            .map((o) => `<option value="${o.id}" ${c.morningTask === o.id ? "selected" : ""}>${shortM(o)}</option>`)
            .join("");
          const aOptsHtml = aAvail
            .map((o) => `<option value="${o.id}" ${c.afternoonTask === o.id ? "selected" : ""}>${shortA(o, c)}</option>`)
            .join("");
          planHtml = `
            <div class="plan-grid">
              <label class="plan-row">
                <span>①上午</span>
                <select class="plan-select" onchange="setCharPlan('${cid}','morning',this.value)">${mOptsHtml}</select>
              </label>
              <label class="plan-row">
                <span>②下午</span>
                <select class="plan-select" onchange="setCharPlan('${cid}','afternoon',this.value)">${aOptsHtml}</select>
              </label>
            </div>`;
        } else {
          planHtml = `<div class="plan-rest-note">${c.forcedRest ? "🩺 今日病休恢复，明日自动归队" : "★ 今日排休：疲劳与压力将全部清零"}</div>`;
        }
      }

      return `
        <div class="char-card ${!c.onDuty ? "resting" : highStress ? "warn" : ""} ${highlightCard}">
          <img class="char-avatar" src="${c.avatar}" alt="${c.name}">
          <div class="char-meta">
            <div class="char-top">
              <span class="char-name-row">
                <b>${c.name}</b>
                <span class="char-role">${shortRole}</span>
                ${infoTip(c.name + " · " + shortRole, charDetail)}
              </span>
              <button class="duty-btn ${dutyBtnClass}" onclick="toggleDuty('${cid}')" ${c.forcedRest ? "disabled" : ""}>
                ${dutyBtnLabel}
              </button>
            </div>
            <div class="bars-row three-col">
              <div class="mini-bar">
                🔵 劳 ${c.fatigue}%
                <div class="track"><div class="fill" style="width:${c.fatigue}%;background:${c.fatigue >= 80 ? "#ff4d6a" : "#70b5ff"}"></div></div>
              </div>
              <div class="mini-bar">
                🌸 压 ${c.stress}%
                <div class="track"><div class="fill" style="width:${c.stress}%;background:${c.stress >= 80 ? "#ff4d6a" : c.stress >= 60 ? "#ff7a59" : "#ff5f91"}"></div></div>
              </div>
              <div class="mini-bar">
                ♥ 好感 ${aff}
                <div class="track"><div class="fill" style="width:${aff}%;background:${tier.color}"></div></div>
              </div>
            </div>
            <div class="skill-pills">
              <span class="skill-pill">美食 <em>${c.food}</em></span>
              <span class="skill-pill">饭撒 <em>${c.charm}</em></span>
              <span class="skill-pill">唱跳 <em>${c.stage}</em></span>
              <span class="skill-pill">社媒 <em>${c.social}</em></span>
              <span class="skill-pill aff-tier" style="color:${tier.color}">${tier.lv} ${tier.label}</span>
              ${debuffTags.join("")}
            </div>
            ${planHtml}
          </div>
        </div>`;
    }).join("");

    let actionBox = "";
    if (state.phase === "roster") {
      const btnHighlight = state.tutorialStep === 1 ? "tut-highlight" : "";
      const rosterTip =
        "在下方每位妹妹卡片里，可以分别定制她的【①上午培训】与【②下午岗位】，也可点击右上角设为【★休假】。\n\n• 客容人手系数：4人 108% / 3人 98% / 2人 82% / 1人 55% / 0人 停业(0%)\n• 安排符合专长或当日限定项目，额外增加 ♥ 好感 +3。";
      const capTone = activeCount >= 3 ? "green" : activeCount === 2 ? "gold" : "pink";
      const capText = activeCount === 0 ? "全休停业 0%" : `出勤 ${activeCount}/4 · 客容 ${effPct}%`;
      actionBox = `
        <div class="op-box">
          <div class="op-title">
            <span class="op-title-left">0. 今日排班与分工 ${infoTip("个性化排班说明", rosterTip)}</span>
            <span class="chip ${capTone}">${capText}</span>
          </div>
          <div class="day-event-bar ${d.payRent ? "rent-alert" : ""}">
            <span>${d.shortHint || d.title}</span>
            ${infoTip(d.weekLabel + " · 今日日程", d.specialHint)}
          </div>
          <div style="display:flex;gap:6px">
            <button id="btn-confirm-roster" class="op-btn special ${btnHighlight}" style="flex:1;text-align:center" onclick="confirmRoster()">
              <b>▶ 确认分工 · ${activeCount === 0 ? "今日店休" : "开始上午备场"}</b>
            </button>
            <button class="op-btn" style="padding:8px 10px;white-space:nowrap" onclick="applyRecommendedPlans()" title="按每位店员的专长与当日限定自动分配">
              <b>⚡ 推荐</b>
            </button>
          </div>
        </div>`;
    } else if (state.phase === "morning") {
      const listHighlight = state.tutorialStep === 2 ? "tut-highlight" : "";
      const reportHtml = state.morningReport.length
        ? `<div class="report-list">${state.morningReport
            .map(
              (r) => `<div class="report-row"><span><b>${r.name}</b> · ${r.taskName}</span><span class="report-val">${r.statText} · ♥+${r.affGain}</span></div>`
            )
            .join("")}</div>`
        : `<div class="report-list"><div class="report-row"><span>今日全员休假闭店，上午未安排培训</span><span class="report-val">状态已清零</span></div></div>`;

      const patrolBtns = activeChars.length
        ? activeChars
            .map(
              (c) => `
            <button class="op-btn" onclick="patrolMorning('${c.id}')">
              <div class="op-btn-row">
                <b>▶ 去帮 ${c.name} 搭把手 · 并进入②下午营业</b>
                <span class="chip pink">♥ 好感 +4</span>
              </div>
              <div class="op-chips">
                <span class="chip green">${c.name}压力 -8%</span>
                <span class="chip blue">疲劳 -5%</span>
                <span class="chip gold">当前好感 ${getAffection(c)}</span>
              </div>
            </button>`
            )
            .join("")
        : `<button class="op-btn special" style="text-align:center" onclick="patrolMorning(null)"><b>▶ 进入 ② 下午营业</b></button>`;

      actionBox = `
        <div class="op-box ${listHighlight}">
          <div class="op-title">
            <span class="op-title-left">① 上午备场结算与巡场 ${infoTip("上午巡场", "各人已按早会定制方案完成培训。挑一位出勤的妹妹去搭把手可额外加 6 点好感并减压，随后自动按定制岗位开始下午营业。")}</span>
            <span class="chip blue">客容 ${effPct}%</span>
          </div>
          ${reportHtml}
          <div class="op-list">${patrolBtns}</div>
        </div>`;
    } else if (state.phase === "afternoon") {
      const listHighlight = state.tutorialStep === 3 ? "tut-highlight" : "";
      const reportHtml = state.afternoonReport.length
        ? `<div class="report-list">${state.afternoonReport
            .map(
              (r) =>
                `<div class="report-row"><span><b>${r.name}</b> · ${r.taskName}</span><span class="report-val gold">+¥${r.earned.toLocaleString()} · ♥+${r.affGain}</span></div>`
            )
            .join("")}<div class="report-row total"><span>午市各岗位合计营收</span><span class="report-val gold">+¥${state.afternoonTotal.toLocaleString()}</span></div></div>`
        : `<div class="report-list"><div class="report-row"><span>今日全员休假闭店</span><span class="report-val">午市 ¥0</span></div></div>`;

      const patrolBtns = activeChars.length
        ? activeChars
            .map(
              (c) => `
            <button class="op-btn" onclick="patrolAfternoon('${c.id}')">
              <div class="op-btn-row">
                <b>▶ 午市去支援 ${c.name} · 并进入③晚间演出</b>
                <span class="chip pink">♥ 好感 +4</span>
              </div>
              <div class="op-chips">
                <span class="chip green">${c.name}压力 -10%</span>
                <span class="chip gold">当前好感 ${getAffection(c)}</span>
              </div>
            </button>`
            )
            .join("")
        : `<button class="op-btn special" style="text-align:center" onclick="patrolAfternoon(null)"><b>▶ 进入 ③ 晚间演出</b></button>`;

      actionBox = `
        <div class="op-box ${listHighlight}">
          <div class="op-title">
            <span class="op-title-left">② 下午各岗位营收与巡场 ${infoTip("下午巡场", "每位出勤店员已按你定制的 1F/2F 岗位各自结算营收与状态。选一位去帮忙盯场可加 6 点好感并降 10% 压力。")}</span>
            <span class="chip gold">午市 +¥${state.afternoonTotal.toLocaleString()}</span>
          </div>
          ${reportHtml}
          <div class="op-list">${patrolBtns}</div>
        </div>`;
    } else {
      const opts = availOptions(state.phase, d);
      const phaseMeta = {
        evening: {
          title: "③ 晚间演出 (19:00)",
          tip: "B1 地下舞台：按唱跳力结算票房和粉丝。全员乐队场高产但耗体 24%；状态吃紧时建议切不插电慢歌夜。"
        },
        night: {
          title: "④ 打烊后 (22:00)",
          tip: "宣发与减压二选一：发小红书次日 +28%（微减压）；熬夜剪片次日 +40%（压力 +8%）；留店 CG 大降 45% 压力、真昼好感 +11 但次日无流量加成。"
        }
      };
      const meta = phaseMeta[state.phase] || { title: "经营决策", tip: "" };
      const listHighlight = state.tutorialStep >= 4 && state.tutorialStep <= 5 ? "tut-highlight" : "";
      actionBox = `
        <div class="op-box ${listHighlight}">
          <div class="op-title">
            <span class="op-title-left">${meta.title} ${infoTip(meta.title, meta.tip)}</span>
            ${state.nextBuff > 1 ? `<span class="chip gold">客流 ×${state.nextBuff.toFixed(2)}</span>` : `<span class="chip blue">客容 ${effPct}%</span>`}
          </div>
          <div class="op-list">
            ${opts
              .map(
                (o) => `
              <button class="op-btn ${o.name.includes("★") ? "special" : ""}" onclick="runOption('${o.id}')">
                <div class="op-btn-row">
                  <b>${o.name}</b>
                  ${infoTip(o.name, o.desc)}
                </div>
                ${renderChips(o.chips)}
                ${EV[o.id] ? `<div class="op-chips" style="margin-top:4px">${getPoolMetaBadge(o.id)}</div>` : ""}
              </button>`
              )
              .join("")}
          </div>
        </div>`;
    }

    const staffTip =
      "Step 0 排班阶段可切换出勤/休假，并给每位出勤妹妹分别定制上午培训与下午岗位。\n• 🔵 疲劳：干活与演出累积，每晚睡觉自动回体 20%\n• 🌸 压力：拍切与熬夜剪片累积\n• ♥ 好感：随剧情选项、排班顺手、巡场互动与微信深聊提升；达 Lv.2(30) 与 Lv.3(55) 解锁专属出门约会 CG";
    body.innerHTML =
      renderPendingDatesBanner() +
      tutBanner +
      actionBox +
      `<div class="section-head">店员状态与分工 ${infoTip("店员面板说明", staffTip)}</div>` +
      charHtml;
  }

  function renderPhoneTab(body) {
    const d = curDay();
    const tutBanner = renderTutorialBanner();
    const wxHighlight = state.tutorialStep === 6 && !state.wxReplied ? "tut-highlight" : "";
    const sleepHighlight = state.tutorialStep === 6 && state.wxReplied ? "tut-highlight" : "";

    const redPost = (W.redPosts && W.redPosts[state.dayIdx]) || (W.redPosts && W.redPosts[0]) || {
      author: "@林真昼_Mahiru",
      time: "00:18",
      img: "game_assets/cg_mahiru_rainy_night.jpg",
      body: "今天拍切排到楼梯拐角，手腕写酸了。好在打烊有热草莓奶喝。",
      tags: "#404女仆喫茶 #下班打卡"
    };

    const threads = getTonightThreads();
    const unreadCnt = getUnreadWeChatCount();
    const activeSess = state.wxActiveThreadId ? state.wxSessions[state.wxActiveThreadId] : null;
    let wxContentHtml = "";
    let wxStatusChip =
      unreadCnt > 0
        ? `<span class="chip pink">未读 ${unreadCnt} 条</span>`
        : `<span class="chip green">已全部回复 ✓</span>`;

    if (!activeSess) {
      // Inbox selection view: can reply to ALL unread threads tonight!
      wxContentHtml = `
        <div class="wx-inbox-hint">${
          unreadCnt > 0
            ? `今晚收到 ${threads.length} 位店员的微信，可以逐一回复：`
            : "今晚的微信都回完了，点开还能翻看聊天记录："
        }</div>
        <div class="op-list" style="margin-top:8px">
          ${threads
            .map((t) => {
              const ch = D.characters[t.cid];
              const aff = ch ? getAffection(ch) : 0;
              const s = state.wxSessions[t.id];
              const isDone = !!(s && s.done);
              const isStarted = !!(s && !s.done);
              const statusBadge = isDone
                ? `<span class="chip blue">✓ 已回复 · ♥+${s.totalAff}</span>`
                : isStarted
                ? `<span class="chip gold">💬 待继续回复</span>`
                : `<span class="chip pink">● 未读</span>`;
              return `
              <button class="op-btn wx-thread-card ${!isDone ? "special" : ""}" onclick="openWeChatThread('${t.id}')">
                <div class="wx-thread-head">
                  <img class="wx-mini-ava" src="${ch ? ch.avatar : ""}" alt="${t.nick}">
                  <div class="wx-thread-meta">
                    <div class="op-btn-row">
                      <b>${!isDone ? '<span class="wx-unread-dot"></span>' : ""}${t.nick}</b>
                      <span class="wx-time">${t.time}</span>
                    </div>
                    <div class="wx-preview">${t.preview}</div>
                  </div>
                </div>
                <div class="op-chips">
                  ${statusBadge}
                  <span class="chip pink">♥ 好感 ${aff}</span>
                  <span class="chip green">压力 ${ch ? ch.stress : 0}%</span>
                </div>
              </button>`;
            })
            .join("")}
        </div>`;
    } else {
      const thread = threads.find((t) => t.id === activeSess.threadId) || threads[0];
      const ch = D.characters[activeSess.cid];
      const curTurn = thread && !activeSess.done ? thread.turns[activeSess.turnIdx] : null;
      wxStatusChip = activeSess.done
        ? `<span class="chip blue">已回复 · ♥+${activeSess.totalAff}</span>`
        : `<span class="chip pink">${thread.time}</span>`;

      const logHtml = activeSess.log
        .map((m) => {
          if (m.type === "recall") return `<div class="wx-bubble recall">${m.text}</div>`;
          if (m.type === "delta") return `<div class="wx-delta-pill">${m.text}</div>`;
          if (m.type === "summary") return `<div class="wx-summary-pill">✨ ${m.text}</div>`;
          if (m.type === "me") return `<div class="wx-msg-row me"><div class="wx-bubble me">${m.text}</div></div>`;
          const avaSrc = ch ? ch.avatar : "";
          return `<div class="wx-msg-row her${m.newBeat ? " new-beat" : ""}">
            ${m.showAva ? `<img class="wx-chat-ava" src="${avaSrc}" alt="">` : `<span class="wx-chat-ava-spacer"></span>`}
            <div class="wx-bubble her">${m.text}</div>
          </div>`;
        })
        .join("");

      const replyBtnsHtml = curTurn
        ? `<div class="op-list" style="margin-top:8px">
            ${curTurn.options
              .map(
                (o, idx) => `
              <button class="op-btn wx-reply-choice" onclick="pickWeChatReply(${idx})">
                <b>${o.reply}</b>
              </button>`
              )
              .join("")}
          </div>`
        : unreadCnt > 0
        ? `<button class="op-btn special" style="margin-top:8px;text-align:center" onclick="closeWeChatThread()">
            <b>← 返回列表 · 还有 ${unreadCnt} 条未读微信</b>
          </button>`
        : "";

      wxContentHtml = `
        <div class="wx-chat-header">
          <div style="display:flex;align-items:center;gap:8px">
            <button class="wx-back-btn" onclick="closeWeChatThread()">← 列表</button>
            <b>${thread.nick}</b>
          </div>
          <span class="chip pink">♥ ${ch ? getAffection(ch) : 0}</span>
        </div>
        <div id="wx-chat-log" class="wx-chat-log">${logHtml}</div>
        ${replyBtnsHtml}`;
    }

    const sleepLabel =
      state.dayIdx >= D.calendar.length - 1
        ? `🌙 关灯结算 · 实扣尾期房租 ¥${d.rentGoal.toLocaleString()} 并进入跨年总评`
        : d.payRent
        ? `🌙 关灯睡觉 · 实扣房租 ¥${d.rentGoal.toLocaleString()} 并进入次日`
        : `🌙 关灯睡觉 · 进入次日${state.tutorialStep === 6 ? "（完成教学）" : ""}`;

    body.innerHTML = `
      ${renderPendingDatesBanner()}
      ${tutBanner}
      <div class="phone-card">
        <div class="op-title">
          <span class="op-title-left">📱 小红书 · ${d.weekLabel} 夜间动态 ${infoTip("小红书动态", "随剧情日程实时更新的店员深夜动态。")}</span>
        </div>
        <div class="red-post">
          <img src="${redPost.img}" alt="小红书配图">
          <div class="red-body">
            <b style="color:#ff8fb0">${redPost.author}</b> · ${redPost.time}<br>
            ${redPost.body}<br>
            <span style="color:#867a99">${redPost.tags}</span>
          </div>
        </div>
      </div>

      <div id="wx-reply-box" class="phone-card ${wxHighlight}">
        <div class="op-title">
          <span class="op-title-left">💬 微信私聊 ${infoTip("自由回复多位微信", "每晚收到 2 位店员的深夜微信，都可以逐一打开回复，不再只能二选一；不同回复会提升好感并减压。")}</span>
          ${wxStatusChip}
        </div>
        ${wxContentHtml}
      </div>

      <button class="op-btn special ${sleepHighlight}" style="text-align:center;padding:11px" onclick="nextDay()">
        <b>${sleepLabel}</b>
      </button>`;
  }

  function renderChaptersTab(body) {
    const isSandbox = state.mode === "game" && state.tutorialStep === 0;
    const dateCards = DT.map((ev) => {
      const ch = D.characters[ev.cid];
      const aff = ch ? getAffection(ch) : 0;
      const unlocked = isSandbox || aff >= ev.threshold || state.watchedDates.includes(ev.id) || state.pendingDates.includes(ev.id);
      const watched = state.watchedDates.includes(ev.id);
      const thumb = D.cgs[ev.cg] || "";
      const tag = watched
        ? "✓ 已看过"
        : aff >= ev.threshold
        ? "★ 已解锁"
        : isSandbox
        ? "沙盒直看"
        : `需 ${ev.tier} ♥${ev.threshold}`;
      return `
        <button class="date-invite-card" ${unlocked ? `onclick="playDateEvent('${ev.id}')"` : 'disabled style="opacity:0.55;cursor:not-allowed"'}>
          <img class="date-thumb ${unlocked ? "" : "locked"}" src="${thumb}" alt="${ev.title}">
          <div class="date-meta">
            <b>${ch ? ch.name : ""} · 《${ev.title}》 <span style="color:var(--gold);font-weight:700;font-size:11px">[${tag}]</span></b>
            <span>${ev.tier} ♥${ev.threshold} · ${ev.place}</span>
          </div>
        </button>`;
    }).join("");

    const allPoolEvents = Object.keys(EV).reduce((acc, k) => acc.concat(EV[k] || []), []);
    const seenPoolCount = allPoolEvents.filter((e) => state.seenEvents.includes(e.id)).length;
    const specialPoolCards = allPoolEvents
      .filter((e) => e.reqAff || e.reqTeamAff)
      .map((ev) => {
        const unlocked = isSandbox || isPoolEventEligible(ev) || state.seenEvents.includes(ev.id);
        const thumb = (ev.cg && D.cgs[ev.cg]) || "";
        const reqLabel = ev.reqAff
          ? `${D.characters[ev.reqAff.cid].name} ♥${ev.reqAff.min}`
          : `全员好感 ≥${ev.reqTeamAff}`;
        const tag = state.seenEvents.includes(ev.id)
          ? "✓ 已触发"
          : isPoolEventEligible(ev)
          ? "★ 已解锁"
          : isSandbox
          ? "沙盒预览"
          : `需 ${reqLabel}`;
        return `
          <button class="date-invite-card" ${unlocked ? `onclick="playPoolEventById('${ev.id}')"` : 'disabled style="opacity:0.55;cursor:not-allowed"'}>
            <img class="date-thumb ${unlocked ? "" : "locked"}" src="${thumb}" alt="${ev.title}">
            <div class="date-meta">
              <b>★ 《${ev.title}》 <span style="color:var(--gold);font-weight:700;font-size:11px">[${tag}]</span></b>
              <span>${ev.loc || "经营特殊演出"} · ${reqLabel}</span>
            </div>
          </button>`;
      })
      .join("");

    const chList = D.calendar
      .map(
        (c, idx) => `
        <button class="op-btn ${idx === state.dayIdx && state.mode === "game" ? "special" : ""}" onclick="jumpToDay(${idx})">
          <div class="op-btn-row">
            <b>${c.weekLabel} · ${c.title}</b>
            ${infoTip(c.title, c.specialHint)}
          </div>
        </button>`
      )
      .join("");

    body.innerHTML = `
      <div class="op-box">
        <div class="op-title"><span class="op-title-left">🎬 序章与教学</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <button class="op-btn special" onclick="startGameMode('prologue')">
            <div class="op-btn-row"><b>▶ 重播序章</b>${infoTip("序章剧情", "重新看一遍陆沉裸辞、雨夜接店和初遇四位店员的开篇。")}</div>
          </button>
          <button class="op-btn" onclick="startGameMode('tutorial')">
            <div class="op-btn-row"><b>📘 首日教学</b>${infoTip("首日教学", "从第 1 天重新开始 6 步经营引导。")}</div>
          </button>
        </div>
      </div>
      <div class="op-box">
        <div class="op-title">
          <span class="op-title-left">💌 好感约会剧情（8 张专属 CG） ${infoTip("好感关口约会", "任意女主好感达到 Lv.2(♥30) 与 Lv.3(♥55) 即自动解锁出门约会剧情与全屏新插图；沙盒模式下也可直接点开预览。")}</span>
        </div>
        <div class="date-gallery-grid">${dateCards}</div>
      </div>
      <div class="op-box">
        <div class="op-title">
          <span class="op-title-left">🎭 经营特殊演出图鉴（总收集 ${seenPoolCount}/${allPoolEvents.length}） ${infoTip("经营随机演出池", "每个上午培训、午市岗位、晚间演出与打烊活动下都有多段不重复的随机小剧场与新插画；当角色或团队好感达标时，还会自动解锁金色「★ 好感特殊演出」与额外加成。")}</span>
        </div>
        <div class="date-gallery-grid">${specialPoolCards}</div>
      </div>
      <div class="op-box">
        <div class="op-title">
          <span class="op-title-left">🌸 跨年露台结局 ${infoTip("结局直达", "直接看跨年演出结束后，三楼露台上的四位店员个人结局。")}</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <button class="op-btn special" onclick="triggerTrueEnd('mahiru')"><div class="op-btn-row"><b>真昼结局</b>${infoTip("林真昼结局", "《99 分与备用钥匙》：零点烟花下，故意算少的那五块钱。")}</div></button>
          <button class="op-btn special" onclick="triggerTrueEnd('reine')"><div class="op-btn-row"><b>零音结局</b>${infoTip("白石零音结局", "《不加混响》：摘掉舞台美瞳后，只唱给一个人的木吉他清唱。")}</div></button>
          <button class="op-btn special" onclick="triggerTrueEnd('kohaku')"><div class="op-btn-row"><b>琥珀结局</b>${infoTip("陈琥珀结局", "《剥好的橘子》：难得肯歇下来、靠在藤椅上喊累的大姐头。")}</div></button>
          <button class="op-btn special" onclick="triggerTrueEnd('millie')"><div class="op-btn-row"><b>千禧结局</b>${infoTip("苏千禧结局", "《留给我的插座》：决定不再删号跑路，留在吧台最里头的女孩。")}</div></button>
        </div>
      </div>
      <div class="op-box">
        <div class="op-title">
          <span class="op-title-left">📅 关键日程跳转 ${infoTip("日程跳转", "点击任意日期直接跳转，悬停右侧感叹号可看当日剧情简介。")}</span>
        </div>
        <div class="op-list">${chList}</div>
      </div>`;
  }

  window.switchSideTab = function (tab) {
    state.sideTab = tab;
    state.drawerOpen = true;
    renderAll();
  };

  window.addEventListener("DOMContentLoaded", init);
})();
