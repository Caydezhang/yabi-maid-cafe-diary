(function () {
  const D = window.GAME_DATA;
  const S = window.GAME_STORIES;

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
    sideTab: "ops",
    activeStory: null,
    lineIdx: 0,
    typingTimer: null,
    wxReplied: false,
    voiceMuted: false,
    currentVoiceUrl: null,
    stageView: "l2d" // "3d" | "l2d"
  };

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
    state.wxReplied = false;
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
      applyStageView("l2d");
      playStory("prologue_story");
      renderAll();
    } else if (modeType === "tutorial") {
      state.mode = "game";
      state.tutorialStep = 1;
      state.sideTab = "ops";
      playStory("opening_day");
      applyStageView("3d");
      renderAll();
    } else {
      // sandbox
      state.mode = "game";
      state.tutorialStep = 0;
      state.sideTab = "ops";
      playStory("opening_day");
      applyStageView("3d");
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
  function playStory(key, customStory) {
    const st = customStory || S[key];
    if (!st) return;
    state.activeStory = st;
    state.lineIdx = 0;
    showCurrentLine();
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
          if (typeof ch.action === "function") {
            ch.action();
            return;
          }
          state.lineIdx = ch.nextLine;
          showCurrentLine();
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
          : "▶ 请在右侧操作";
    }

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
    if (state.lineIdx < st.lines.length - 1) {
      state.lineIdx++;
      showCurrentLine();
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
    const activeCount = STAFF_IDS.filter((cid) => D.characters[cid].onDuty).length;
    state.phase = "morning";
    state.lastDayBreakdowns = [];
    if (state.tutorialStep === 1) state.tutorialStep = 2;
    const day = curDay();
    const isMajorCgDay = ["typhoon_kohaku", "break_badge", "reine_rebel", "new_year_finale"].includes(day.specialId);
    applyStageView(isMajorCgDay ? "l2d" : "3d");
    renderAll();
    if (day.specialId === "typhoon_kohaku") {
      playStory("typhoon_kohaku");
    } else if (day.specialId === "break_badge") {
      playStory("break_badge");
    } else if (day.specialId === "reine_rebel") {
      playStory("reine_rebel");
    } else if (day.specialId === "new_year_finale") {
      playStory("new_year_finale");
    } else {
      const restSummary = [];
      if (sickNames.length) restSummary.push(`${sickNames.join("、")} 病休调养`);
      if (restedNames.length) restSummary.push(`${restedNames.join("、")} 今日休假`);
      const effPct = Math.round((STAFF_MULT[activeCount] || 0) * 100);
      playStory(null, {
        bg: "cafe1f",
        loc: "1F · 早会结束 · 进入①备场",
        sub: restSummary.length
          ? `${restSummary.join(" / ")} · 出勤 ${activeCount}/4（客容 ${effPct}%）`
          : `今日全员出勤（客容 ${effPct}%）`,
        lines: [
          {
            speaker: "陆沉",
            sprites: ["luchen:normal", "kohaku:normal"],
            speaking: 0,
            text:
              activeCount === 0
                ? "“行，今天干脆全员放假拉闸歇一天。明天满血回来再补营业额。”"
                : restSummary.length
                ? `“${restSummary.join("，")}，今天别碰手机也别惦记店里。剩下的 ${activeCount} 个人准备开门前的备场。”`
                : "“人都齐了。离正式开门还有两个钟头，先定一下上午的备场安排。”"
          }
        ]
      });
    }
  };

  window.runOption = function (optId) {
    const list = D.periodOptions[state.phase] || [];
    const opt = list.find((o) => o.id === optId);
    if (!opt) return;

    const activeChars = STAFF_IDS.map((id) => D.characters[id]).filter((c) => c.onDuty);
    const hMult = STAFF_MULT[activeChars.length] || 0;

    if (state.phase === "morning") {
      activeChars.forEach((c) => {
        if (opt.stat && typeof c[opt.stat] === "number") {
          c[opt.stat] = Math.min(100, c[opt.stat] + opt.gain);
        }
        c.fatigue = Math.max(0, Math.min(100, c.fatigue + opt.fatigue));
        c.stress = Math.max(0, Math.min(100, c.stress + opt.stress));
      });
      state.phase = "afternoon";
      if (state.tutorialStep === 2) state.tutorialStep = 3;
      applyStageView("3d");
      if (window.CAFE_SIM_3D) window.CAFE_SIM_3D.syncWithGameState({ ...state, phase: "morning" }, D, optId);
      if (activeChars.length === 0) {
        playStory(null, {
          bg: "cafe1f",
          loc: "1F · 全员休假闭店",
          sub: "今日无人排班 · 上午未训练",
          lines: [
            {
              speaker: "旁白",
              sprites: ["luchen:normal"],
              speaking: 0,
              text: "店里拉着卷帘门，陆沉独自核对完水电和进货单。既然今天全员放假，下午和晚上也会保持闭店状态。"
            }
          ]
        });
      } else if (opt.storyKey && S[opt.storyKey]) {
        playStory(opt.storyKey);
      }
    } else if (state.phase === "afternoon") {
      const avgSkill = activeChars.length
        ? activeChars.reduce((acc, c) => acc + effectiveSkill(c, opt.stat), 0) / activeChars.length
        : 0;
      const earned = Math.round(opt.baseMoney * (0.72 + avgSkill / 180) * hMult * state.nextBuff);
      state.money += earned;
      activeChars.forEach((c) => {
        c[opt.stat] = Math.min(100, c[opt.stat] + 4);
        c.fatigue = Math.max(0, Math.min(100, c.fatigue + opt.fatigue));
        c.stress = Math.max(0, Math.min(100, c.stress + opt.stress));
      });
      state.phase = "evening";
      if (state.tutorialStep === 3) state.tutorialStep = 4;
      applyStageView("3d");
      if (window.CAFE_SIM_3D) window.CAFE_SIM_3D.syncWithGameState({ ...state, phase: "afternoon" }, D, optId);
      if (activeChars.length === 0) {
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
      } else if (opt.storyKey && S[opt.storyKey]) {
        playStory(opt.storyKey);
      }
    } else if (state.phase === "evening") {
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
        if (c.stress >= 90 || c.fatigue >= 95) {
          c.forcedRest = true;
          c.bond = Math.max(0, c.bond - 6);
          state.money -= 2500;
          state.totalBreakdowns++;
          brokenNames.push(c.name);
        }
      });
      state.lastDayBreakdowns = brokenNames;

      state.phase = "night";
      state.wxReplied = false;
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
              text: `演出刚落幕，${brokenNames.join("、")}扶着墙喘得直不起腰——硬撑过头了。\n“先别算账了，退掉后面几张加拍单，拿店里备用金去买退烧药和糖水。${brokenNames.join("、")}明天强制病休一天，谁劝都不准上岗。”\n（紧急退单与买药支出 ¥${loss.toLocaleString()}，次日已自动锁定病休）`
            }
          ]
        });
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
        c.bond = Math.min(100, c.bond + 8);
      });
      applyStageView("l2d"); // Switch back to intimate Live2D / CG stage for late-night story & WeChat!
      if (opt.storyKey && S[opt.storyKey]) {
        playStory(opt.storyKey);
      }
      if (state.tutorialStep === 5) state.tutorialStep = 6;
      state.sideTab = "phone";
    }
    renderAll();
  };

  window.replyWeChat = function (cid, stressClear) {
    if (state.wxReplied) return;
    const ch = D.characters[cid];
    if (ch) {
      ch.stress = Math.max(0, ch.stress - (stressClear || 25));
      ch.bond = Math.min(100, ch.bond + 10);
    }
    state.wxReplied = true;
    applyStageView("l2d");
    if (cid === "mahiru" && S.wx_mahiru_reply) {
      playStory("wx_mahiru_reply");
    } else if (cid === "reine" && S.wx_reine_reply) {
      playStory("wx_reine_reply");
    } else if (cid === "kohaku") {
      playStory(null, {
        bg: "rooftop3f",
        loc: "微信私聊 · 陈琥珀",
        sub: "琥珀压力 -25% · 羁绊 +10",
        lines: [
          {
            speaker: "陆沉",
            sprites: ["luchen:normal", "kohaku:shy"],
            speaking: 0,
            text: "“备菜放那儿别动，明天一早我去菜场搬。今晚早点睡，给外婆带汤的保温桶我已经刷好晾吧台上了。”"
          },
          {
            speaker: "陈琥珀",
            sprites: ["luchen:normal", "kohaku:shy"],
            speaking: 1,
            text: "手机很快震了一下，回过来一个摸鱼躺平的小猫表情包。\n“……老板，你怎么连保温桶放哪儿都记得啊。好，那我真关灯睡了。”"
          }
        ]
      });
    } else if (cid === "millie") {
      playStory(null, {
        bg: "rooftop3f",
        loc: "微信私聊 · 苏千禧",
        sub: "千禧压力 -25% · 羁绊 +10",
        lines: [
          {
            speaker: "陆沉",
            sprites: ["luchen:normal", "millie:happy"],
            speaking: 0,
            text: "“剪片软件关了吧，今晚这版已经够发了。吧台最里头给你留了盒冰牛奶，明天睡醒再说。”"
          },
          {
            speaker: "苏千禧",
            sprites: ["luchen:normal", "millie:happy"],
            speaking: 1,
            text: "过了两分钟，对话框冒出一行极简回复：\n“……收到。没熬夜，刚盖被子。冰牛奶谢谢老板。”"
          }
        ]
      });
    }
    renderAll();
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

    const summaryText =
      `【90 天经营总评 · ${rank}】\n` +
      `最终现金结余：¥${state.money.toLocaleString()} ｜ 粉丝数：${state.fans.toLocaleString()} / 1,000\n` +
      `房租违约次数：${state.rentDefaults} 次 ｜ 过劳/高压病休：${state.totalBreakdowns} 人次\n\n` +
      `${rankDesc}\n零点钟声快敲响了，去三楼露台选一位你想陪她跨年的姑娘吧。`;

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
            { label: "🌸 露台结局 · 林真昼《99 分与备用钥匙》", primary: true, action: () => window.triggerTrueEnd("mahiru") },
            { label: "🎸 露台结局 · 白石零音《不加混响》", action: () => window.triggerTrueEnd("reine") },
            { label: "🍊 露台结局 · 陈琥珀《剥好的橘子》", action: () => window.triggerTrueEnd("kohaku") },
            { label: "🔌 露台结局 · 苏千禧《留给我的插座》", action: () => window.triggerTrueEnd("millie") },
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
    state.rentSettledToday = false;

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

    applyStageView("3d");
    renderAll();
    const d = curDay();
    const extraNotes = [];
    if (rentNotice) extraNotes.push(rentNotice);
    if (sickToday.length) extraNotes.push(`【🩺 强制病休】${sickToday.join("、")} 昨夜过劳/高压亮红灯，今日自动锁定休养一天。`);
    const prefix = extraNotes.length ? extraNotes.join("\n") + "\n\n" : "";

    playStory(null, {
      bg: "cafe1f",
      loc: d.weekLabel + " · " + d.title,
      sub: d.shortHint || d.specialHint,
      lines: [
        {
          speaker: "陈琥珀",
          sprites: ["kohaku:normal", "luchen:normal"],
          speaking: 0,
          text: `${prefix}“早啊老板！刚顺路买了豆浆油条放吧台了。睡了一觉大家体力缓回来了些，今天是 ${d.title}，先看看谁要排休吧。”`
        }
      ]
    });
  };

  window.jumpToDay = function (idx) {
    state.mode = "game";
    state.tutorialStep = 0;
    state.dayIdx = idx;
    state.phase = "roster";
    state.sideTab = "ops";
    state.wxReplied = false;
    state.rentSettledToday = false;
    STAFF_IDS.forEach((cid) => {
      const c = D.characters[cid];
      c.forcedRest = false;
      c.onDuty = true;
    });
    renderAll();
    const d = curDay();
    if (d.specialId && S[d.specialId]) {
      playStory(d.specialId);
    } else {
      playStory(null, {
        bg: "cafe1f",
        loc: d.weekLabel + " · " + d.title,
        sub: d.shortHint || d.specialHint,
        lines: [
          {
            speaker: "陈琥珀",
            sprites: ["kohaku:normal", "luchen:normal"],
            speaking: 0,
            text: `“已经跳到 ${d.weekLabel} · ${d.title}。先确认今天的排班名单吧。”`
          }
        ]
      });
    }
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
    const tutBanner = renderTutorialBanner();
    const activeCount = STAFF_IDS.filter((cid) => D.characters[cid].onDuty).length;
    const effPct = Math.round((STAFF_MULT[activeCount] || 0) * 100);

    const charHtml = STAFF_IDS.map((cid) => {
      const c = D.characters[cid];
      const highStress = c.stress >= 60 || c.fatigue >= 60;
      const debuffTags = [];
      if (c.forcedRest) debuffTags.push(`<span class="chip pink">🩺 病休锁定</span>`);
      else {
        if (c.fatigue >= 80) debuffTags.push(`<span class="chip blue">过劳 ×0.65</span>`);
        if (c.stress >= 80) debuffTags.push(`<span class="chip pink">高压 ×0.60</span>`);
      }
      const highlightCard = state.tutorialStep === 1 && cid === "mahiru" ? "tut-highlight" : "";
      const shortRole = (c.tag.split("·")[1] || c.tag).trim();
      const charDetail = `${c.styleDesc}\n\n• 美食 ${c.food} ｜ 饭撒 ${c.charm}\n• 唱跳 ${c.stage} ｜ 社媒 ${c.social}\n• 羁绊 ${c.bond}%（休假清零双状态；睡前自动回体 20%；状态≥80%降效，≥90%/95%次日强制病休并赔付 ¥2,500）`;
      const dutyBtnLabel = c.forcedRest ? "🩺 病休" : c.onDuty ? "出勤" : "★休假";
      const dutyBtnClass = c.forcedRest ? "sick" : c.onDuty ? "work" : "rest";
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
            <div class="bars-row">
              <div class="mini-bar">
                🔵 疲劳 ${c.fatigue}%
                <div class="track"><div class="fill" style="width:${c.fatigue}%;background:${c.fatigue >= 80 ? "#ff4d6a" : "#70b5ff"}"></div></div>
              </div>
              <div class="mini-bar">
                🌸 压力 ${c.stress}%
                <div class="track"><div class="fill" style="width:${c.stress}%;background:${c.stress >= 80 ? "#ff4d6a" : c.stress >= 60 ? "#ff7a59" : "#ff5f91"}"></div></div>
              </div>
            </div>
            <div class="skill-pills">
              <span class="skill-pill">美食 <em>${c.food}</em></span>
              <span class="skill-pill">饭撒 <em>${c.charm}</em></span>
              <span class="skill-pill">唱跳 <em>${c.stage}</em></span>
              <span class="skill-pill">社媒 <em>${c.social}</em></span>
              ${debuffTags.join("")}
            </div>
          </div>
        </div>`;
    }).join("");

    let actionBox = "";
    if (state.phase === "roster") {
      const btnHighlight = state.tutorialStep === 1 ? "tut-highlight" : "";
      const rosterTip =
        "早会可点店员右上角设为【★休假】，休假当天双状态清零，次日默认自动恢复出勤。\n\n• 客容人手系数：4人 108% / 3人 98% / 2人 82% / 1人 55% / 0人 停业(0%)\n• 状态≥80% 效率折损；晚场结束压力≥90%或疲劳≥95%次日强制病休并扣 ¥2,500 退单/医药费。";
      const capTone = activeCount >= 3 ? "green" : activeCount === 2 ? "gold" : "pink";
      const capText = activeCount === 0 ? "全休停业 0%" : `出勤 ${activeCount}/4 · 客容 ${effPct}%`;
      actionBox = `
        <div class="op-box">
          <div class="op-title">
            <span class="op-title-left">0. 今日排班 ${infoTip("排班与客容说明", rosterTip)}</span>
            <span class="chip ${capTone}">${capText}</span>
          </div>
          <div class="day-event-bar ${d.payRent ? "rent-alert" : ""}">
            <span>${d.shortHint || d.title}</span>
            ${infoTip(d.weekLabel + " · 今日日程", d.specialHint)}
          </div>
          <button id="btn-confirm-roster" class="op-btn special ${btnHighlight}" style="width:100%;text-align:center" onclick="confirmRoster()">
            <b>▶ 确认出勤名单 · ${activeCount === 0 ? "今日店休" : "开始营业"}</b>
          </button>
        </div>`;
    } else {
      const opts = (D.periodOptions[state.phase] || []).filter(
        (o) => !o.specialFor || o.specialFor === d.specialId
      );
      const phaseMeta = {
        morning: {
          title: "① 上午备场 (10:00)",
          tip: "开门前用来练四项基础能力，顺带触发店员搭档日常和专属 CG。"
        },
        afternoon: {
          title: "② 下午营业 (14:00)",
          tip: "午市赚钱主力：1F 点餐看美食力（稳健、压力 +4%），2F 拍切看饭撒力（来钱快但压力 +34%）。"
        },
        evening: {
          title: "③ 晚间演出 (19:00)",
          tip: "B1 地下舞台：按唱跳力结算票房和粉丝。全员乐队场高产但耗体 24%；状态吃紧时建议切不插电慢歌夜。"
        },
        night: {
          title: "④ 打烊后 (22:00)",
          tip: "宣发与减压二选一：发小红书次日 +28%（微减压）；熬夜剪片次日 +40%（压力 +8%）；留店 CG 大降 45% 压力但次日无流量加成。"
        }
      };
      const meta = phaseMeta[state.phase] || { title: "经营决策", tip: "" };
      const listHighlight = state.tutorialStep >= 2 && state.tutorialStep <= 5 ? "tut-highlight" : "";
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
              </button>`
              )
              .join("")}
          </div>
        </div>`;
    }

    const staffTip =
      "点击右上角【出勤 / ★休假】仅在 Step 0 排班阶段可切换。\n• 🔵 疲劳：干活与唱跳累积，每晚睡觉自动回体 20%\n• 🌸 压力：拍切与熬夜剪片累积\n• 状态 ≥80% 效率折损；≥90%(压)/95%(劳) 次日强制病休并扣 ¥2,500";
    body.innerHTML =
      tutBanner +
      actionBox +
      `<div class="section-head">店员状态 ${infoTip("店员面板说明", staffTip)}</div>` +
      charHtml;
  }

  function renderPhoneTab(body) {
    const d = curDay();
    const tutBanner = renderTutorialBanner();
    const wxHighlight = state.tutorialStep === 6 && !state.wxReplied ? "tut-highlight" : "";
    const sleepHighlight = state.tutorialStep === 6 && state.wxReplied ? "tut-highlight" : "";

    const wxTemplates = {
      mahiru: {
        nick: "真昼🍓",
        time: "01:15",
        msg: "刚才有客人说我画的歪嘴猫不如隔壁圆……明天拍切换别人顶吧。",
        btn: "▶ 回复真昼：把歪嘴猫裱起来",
        preview: "“他眼光不行。你画的那张歪嘴猫我拿相框装起来挂收银台后头了，只看不卖。”"
      },
      reine: {
        nick: "零音🎸",
        time: "01:22",
        msg: "刚才在楼梯口摸黑找糖罐撞了脚趾，明天嗓子要是哑了别扣我排班。",
        btn: "▶ 回复零音：顺路送热可可",
        preview: "“别摸黑找糖罐了，刚煮了杯热可可，十分钟后挂你门把手上。”"
      },
      kohaku: {
        nick: "琥珀🍊",
        time: "00:52",
        msg: "明天蛋包饭的酱料我再熬一锅吧，总怕午市高峰不够卖……",
        btn: "▶ 回复琥珀：备菜明天我来搬",
        preview: "“备菜放那儿别动，明天一早我去菜场搬。今晚早点睡，保温桶我刷好了。”"
      },
      millie: {
        nick: "千禧🕹️",
        time: "01:40",
        msg: "刚剪的切片播放卡在五百了，是不是我封面字放太大了，我重剪一版……",
        btn: "▶ 回复千禧：关电脑喝冰牛奶",
        preview: "“剪片软件关了吧，今晚这版已经够发了。吧台里头留了冰牛奶，明早再说。”"
      }
    };

    // Sort staff by stress descending so the most stressed member reaches out first
    const ranked = STAFF_IDS.slice().sort((a, b) => D.characters[b].stress - D.characters[a].stress);
    const primaryId = ranked[0];
    const secondaryId = ranked[1];
    const pMsg = wxTemplates[primaryId];
    const sMsg = wxTemplates[secondaryId];

    const sleepLabel =
      state.dayIdx >= D.calendar.length - 1
        ? `🌙 关灯结算 · 实扣尾期房租 ¥${d.rentGoal.toLocaleString()} 并进入跨年总评`
        : d.payRent
        ? `🌙 关灯睡觉 · 实扣房租 ¥${d.rentGoal.toLocaleString()} 并进入次日`
        : `🌙 关灯睡觉 · 进入次日${state.tutorialStep === 6 ? "（完成教学）" : ""}`;

    body.innerHTML = `
      ${tutBanner}
      <div class="phone-card">
        <div class="op-title">
          <span class="op-title-left">📱 小红书 · 夜间动态 ${infoTip("小红书动态", "店员们打烊后发的日常照片和小号碎碎念。")}</span>
        </div>
        <div class="red-post">
          <img src="game_assets/cg_mahiru_rainy_night.jpg" alt="小红书配图">
          <div class="red-body">
            <b style="color:#ff8fb0">@林真昼_Mahiru</b> · 00:18<br>
            今天拍切排到楼梯拐角，手腕写酸了。好在打烊有热草莓奶喝。<br>
            <span style="color:#867a99">#404女仆喫茶 #下班打卡</span>
          </div>
        </div>
      </div>

      <div id="wx-reply-box" class="phone-card ${wxHighlight}">
        <div class="op-title">
          <span class="op-title-left">💬 微信私聊 ${infoTip("睡前回复", "每晚压力最高的两位店员会发来私聊，只能挑一位顺着安抚（-25% 压力并涨羁绊）。")}</span>
          <span class="chip ${state.wxReplied ? "blue" : "green"}">${state.wxReplied ? "今晚已回复" : "减压 -25%"}</span>
        </div>
        <div class="wx-bubble recall">“${pMsg.nick}” 撤回了一条消息 (${pMsg.time})</div>
        <div class="wx-bubble"><b>${pMsg.nick}：</b>${pMsg.msg}</div>
        <div class="op-list" style="margin-top:8px">
          <button class="op-btn special" onclick="replyWeChat('${primaryId}', 25)" ${state.wxReplied ? "disabled" : ""}>
            <div class="op-btn-row">
              <b>${pMsg.btn}</b>
              ${infoTip("回复预览", pMsg.preview)}
            </div>
            <div class="op-chips"><span class="chip green">${D.characters[primaryId].name}压力 -25%</span><span class="chip pink">羁绊 +10</span></div>
          </button>
          <button class="op-btn" onclick="replyWeChat('${secondaryId}', 25)" ${state.wxReplied ? "disabled" : ""}>
            <div class="op-btn-row">
              <b>${sMsg.btn}</b>
              ${infoTip("回复预览", sMsg.preview)}
            </div>
            <div class="op-chips"><span class="chip green">${D.characters[secondaryId].name}压力 -25%</span><span class="chip pink">羁绊 +10</span></div>
          </button>
        </div>
      </div>

      <button class="op-btn special ${sleepHighlight}" style="text-align:center;padding:11px" onclick="nextDay()">
        <b>${sleepLabel}</b>
      </button>`;
  }

  function renderChaptersTab(body) {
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
    renderAll();
  };

  window.addEventListener("DOMContentLoaded", init);
})();
