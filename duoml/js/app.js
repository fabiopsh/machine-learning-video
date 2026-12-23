// DuoML — Main Application Controller (SPA Tabs, Serpentine Path, Interactive Player, Exam Simulator, Shop, Profile)
(function () {
  const { renderMath, katexHTML, getUnitById, getAllFormulas, getFormulaById } = window.DuoExercises;
  const ico = (name, size = 18) => window.DuoIcons.icon(name, size);

  let currentTab = 'path';
  let activeSession = null;
  let examTimerInterval = null;
  let savedScrollY = 0;
  let openPopoverKey = null;
  let atlasUnitFilter = 0;
  let atlasStatusFilter = 'all';
  let atlasSearch = '';
  let atlasBlurMode = false;
  let examFilter = 'all';
  let examTimedMode = false;
  let shopPreview = { skin: null, accessory: null };
  let gradQuoteIdxMap = {};
  let pathObserver = null;
  let didInitialPathScroll = false;

  function lockBodyScroll() {
    if (document.body.classList.contains('scroll-locked')) return;
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.style.top = `-${savedScrollY}px`;
    document.body.classList.add('scroll-locked');
  }

  function unlockBodyScroll() {
    const lessonOpen = !$('#lesson-overlay').classList.contains('hidden');
    const modalOpen = !$('#modal-backdrop').classList.contains('hidden');
    const confirmOpen = $('#confirm-backdrop') && !$('#confirm-backdrop').classList.contains('hidden');
    if (lessonOpen || modalOpen || confirmOpen) return;
    if (!document.body.classList.contains('scroll-locked')) return;
    document.body.classList.remove('scroll-locked');
    document.body.style.top = '';
    window.scrollTo(0, savedScrollY);
  }

  // Custom Duolingo-style Confirm Dialog (replaces jarring browser window.confirm)
  function closeConfirmDialog() {
    const bd = $('#confirm-backdrop');
    if (!bd) return;
    bd.classList.add('hidden');
    bd.innerHTML = '';
    unlockBodyScroll();
  }

  function openConfirmDialog({
    title = 'Sei sicuro?',
    message = '',
    confirmLabel = 'Esci',
    cancelLabel = 'Continua',
    mood = 'oops',
    danger = true,
    onConfirm
  }) {
    const bd = $('#confirm-backdrop');
    if (!bd) {
      if (onConfirm) onConfirm();
      return;
    }
    bd.innerHTML = `
      <div class="confirm-sheet" role="dialog" aria-modal="true">
        <div class="confirm-mascot">${window.DuoMascot.render({ mood, size: 84 })}</div>
        <h3 class="confirm-title">${title}</h3>
        ${message ? `<p class="confirm-msg">${message}</p>` : ''}
        <div class="confirm-actions">
          <button class="btn btn-primary btn-block" id="confirm-cancel-btn">${cancelLabel}</button>
          <button class="btn ${danger ? 'btn-danger-ghost' : 'btn-outline'} btn-block" id="confirm-ok-btn">${confirmLabel}</button>
        </div>
      </div>`;
    bd.classList.remove('hidden');
    lockBodyScroll();

    const cancelBtn = $('#confirm-cancel-btn', bd);
    const okBtn = $('#confirm-ok-btn', bd);
    cancelBtn.addEventListener('click', () => {
      window.DuoAudio.tap();
      closeConfirmDialog();
    });
    okBtn.addEventListener('click', () => {
      window.DuoAudio.tap();
      closeConfirmDialog();
      if (onConfirm) onConfirm();
    });
    bd.onclick = e => {
      if (e.target === bd) {
        window.DuoAudio.tap();
        closeConfirmDialog();
      }
    };
  }

  const SERPENTINE_PATTERN = [0, -56, -74, -32, 32, 68, 34, -22];
  const SERPENTINE_MOBILE = [0, -46, -54, -22, 30, 50, 22, -16];

  const GRAD_PATH_QUOTES = {
    1: 'Bias & ROC!',
    2: 'Minimi quadrati!',
    3: 'Occhio ai K vicini!',
    4: 'VC-Dimension!',
    5: 'Bias vs Varianza!',
    6: 'Mai toccare TS!',
    7: 'Convergenza!',
    8: 'Chain Rule!',
    9: 'Momentum & WD!',
    10: 'Margine max!',
    11: 'Weight sharing!',
    12: 'Ordine topologico!',
    13: 'Message passing!'
  };

  function getSerpentineOffset(idx, unitIdx) {
    const isMob = window.innerWidth <= 760;
    const pat = isMob ? SERPENTINE_MOBILE : SERPENTINE_PATTERN;
    const base = pat[idx % pat.length];
    return base * (unitIdx % 2 === 0 ? 1 : -1);
  }

  // Render Duolingo-style perspective-matched elliptical SVG progress ring around 3D stage node
  function renderNodeRingSvg(completedSteps, stepsTotal, color, isLegendary) {
    if (!stepsTotal || stepsTotal <= 1) return '';
    const activeColor = isLegendary ? '#FFC800' : color;
    // Perspective-foreshortened ellipse (rx=48, ry=41) matching the 74x62 3D button + 7px bevel
    // Path starts at 12 o'clock (56, 9) with normalized pathLength=100 for exact equal segments
    const d = 'M 56,9 A 48,41 0 1,1 55.99,9 Z';
    const gap = 7;
    const segLen = (100 - gap * stepsTotal) / stepsTotal;
    const trackArcs = [];
    const fillArcs = [];
    for (let i = 0; i < stepsTotal; i++) {
      const offset = -(i * (segLen + gap) + gap / 2);
      trackArcs.push(
        `<path d="${d}" pathLength="100" fill="none" stroke="var(--border-strong)" stroke-width="7.5" stroke-linecap="round" stroke-dasharray="${segLen.toFixed(2)} ${(100 - segLen).toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" opacity="0.42"/>`
      );
      if (i < completedSteps) {
        fillArcs.push(
          `<path d="${d}" pathLength="100" fill="none" stroke="${activeColor}" stroke-width="7.5" stroke-linecap="round" stroke-dasharray="${segLen.toFixed(2)} ${(100 - segLen).toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"/>`
        );
      }
    }
    return `<svg class="node-ring-svg" viewBox="0 0 112 100" aria-hidden="true">${trackArcs.join('')}${fillArcs.join('')}</svg>`;
  }

  function $(sel, root = document) { return root.querySelector(sel); }
  function $$(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

  function showToast(msg) {
    const old = $('.toast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function burstConfetti(count = 28) {
    const colors = ['#58CC02', '#1CB0F6', '#FFC800', '#FF9600', '#CE82FF', '#FF4B4B'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${10 + Math.random() * 80}vw`;
      piece.style.top = `${-10 + Math.random() * 20}px`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      piece.style.width = `${7 + Math.random() * 7}px`;
      piece.style.height = `${7 + Math.random() * 7}px`;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1700);
    }
  }

  function spawnXpFloat(label = '+10 XP') {
    const el = document.createElement('div');
    el.className = 'xp-float';
    el.textContent = label;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
    if (navigator.vibrate) {
      try { navigator.vibrate(14); } catch (e) {}
    }
  }

  function hydrateStaticIcons() {
    $$('[data-ico]').forEach(el => {
      el.innerHTML = ico(el.dataset.ico, 24);
    });
  }

  function applySettings() {
    const st = window.DuoState.get();
    const isDark = st.settings.theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    window.DuoAudio.setMuted(!!st.settings.muted);
    const metaTheme = $('#meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#131f24' : '#ffffff');
    const themeIcon = $('#theme-icon');
    const themeLabel = $('#theme-label');
    if (themeIcon) themeIcon.innerHTML = ico(isDark ? 'sun' : 'moon', 22);
    if (themeLabel) themeLabel.textContent = isDark ? 'Tema Chiaro' : 'Tema Scuro';
    const muteIcon = $('#mute-icon');
    const muteLabel = $('#mute-label');
    if (muteIcon) muteIcon.innerHTML = ico(st.settings.muted ? 'volumeOff' : 'volumeOn', 22);
    if (muteLabel) muteLabel.textContent = st.settings.muted ? 'Suoni OFF' : 'Suoni ON';
    renderHeaderStats();
  }

  function renderHeaderStats() {
    const st = window.DuoState.get();
    const isDark = st.settings.theme === 'dark';
    const claimable = window.DuoState.getClaimableQuestCount();
    const mob = $('#mobile-stats');
    if (mob) {
      mob.innerHTML = `
        <span class="stat-pill streak" title="Streak giornaliera">${ico('flame', 18)} ${st.streak}</span>
        <span class="stat-pill gems" title="Gemme">${ico('gem', 18)} ${st.gems}</span>
        <button class="mobile-icon-btn" id="mob-btn-quests" aria-label="Missioni di oggi" title="Missioni di oggi">
          ${ico('quest', 19)}
          ${claimable > 0 ? `<span class="mobile-icon-dot" aria-label="${claimable} riscattabili">${claimable}</span>` : ''}
        </button>
        <button class="mobile-icon-btn" id="mob-btn-theme" aria-label="Cambia tema" title="Cambia tema">
          ${ico(isDark ? 'sun' : 'moon', 18)}
        </button>
        <button class="mobile-icon-btn" id="mob-btn-mute" aria-label="Attiva o disattiva suoni" title="Suoni">
          ${ico(st.settings.muted ? 'volumeOff' : 'volumeOn', 18)}
        </button>
      `;
      $('#mob-btn-quests', mob).addEventListener('click', () => {
        window.DuoAudio.tap();
        openMobileQuestsModal();
      });
      $('#mob-btn-theme', mob).addEventListener('click', () => {
        window.DuoAudio.tap();
        toggleTheme();
      });
      $('#mob-btn-mute', mob).addEventListener('click', toggleMute);
    }
    const mistakesCount = st.mistakes.length;
    const badge = $('#nav-mistakes-badge');
    const dot = $('#mobile-mistakes-dot');
    if (badge) {
      badge.textContent = mistakesCount;
      badge.classList.toggle('hidden', mistakesCount === 0);
    }
    if (dot) dot.classList.toggle('hidden', mistakesCount === 0);
  }

  function renderQuestsListHtml() {
    const quests = window.DuoState.getDailyQuests();
    return quests.map(q => {
      const pct = Math.round((q.val / q.max) * 100);
      const done = q.val >= q.max;
      return `
        <div class="quest-row">
          <div class="quest-head">
            <span>${q.title}</span>
            <span style="color:var(--text-muted);font-size:13px;">${q.val}/${q.max}</span>
          </div>
          <div class="quest-bar">
            <div class="quest-bar-fill ${done ? 'done' : ''}" style="width:${pct}%"></div>
          </div>
          ${done && !q.claimed
            ? `<button class="btn btn-gold btn-sm" data-claim-quest="${q.key}" data-reward="${q.reward}">Riscatta +${q.reward} ${ico('gem', 16)}</button>`
            : q.claimed ? `<span style="font-size:12px;font-weight:800;color:var(--green-text);display:inline-flex;align-items:center;gap:4px;">${ico('check', 14)} Riscattata</span>` : ''}
        </div>`;
    }).join('');
  }

  function bindQuestClaimButtons(root, onClaimed) {
    $$('[data-claim-quest]', root).forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.claimQuest;
        const reward = Number(btn.dataset.reward);
        if (window.DuoState.claimDailyQuest(key, reward)) {
          window.DuoAudio.chest();
          burstConfetti(18);
          showToast(`Missione completata: +${reward} Gemme!`);
          renderAll();
          if (onClaimed) onClaimed();
        }
      });
    });
  }

  function openMobileQuestsModal() {
    const st = window.DuoState.get();
    const mastered = Object.values(st.formulaMastery).filter(m => m.level >= 3).length;
    const totalFormulas = getAllFormulas().length;
    const readiness = window.DuoState.getExamReadiness(getAllFormulas(), window.DUO_EXAMS || []);
    const dueCount = window.DuoState.getDueFormulas(getAllFormulas()).length;
    const backdrop = $('#modal-backdrop');
    backdrop.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true">
        <div class="modal-head" style="background:var(--blue);color:#fff;">
          <h3 style="display:flex;align-items:center;gap:8px;">${ico('quest', 20)} Missioni & Prontezza</h3>
          <button class="close-btn" id="close-modal" style="color:#fff;">${ico('cross', 20)}</button>
        </div>
        <div class="modal-content">
          <div class="card" style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
            <div>${window.DuoMascot.render({ mood: st.streak > 0 ? 'happy' : 'idle', size: 70 })}</div>
            <div>
              <div style="font-weight:900;font-size:15.5px;color:var(--text-strong);">Prontezza Esame: ${readiness.score}%</div>
              <div style="font-size:12.5px;font-weight:700;color:var(--text-muted);margin-top:4px;display:flex;flex-direction:column;gap:3px;">
                <span>Formule: <strong>${mastered}/${totalFormulas}</strong> · In scadenza: <strong>${dueCount}</strong></span>
                <span>Esami superati: <strong>${readiness.passedExams}/${readiness.totalExams}</strong> · XP: <strong>${st.xp}</strong></span>
                <span style="display:inline-flex;align-items:center;gap:5px;">Congela-Streak: ${ico('freeze', 15)} <strong>${st.streakFreezes}</strong></span>
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-title">
              <span>Missioni di oggi</span>
              <span style="font-size:12px;color:var(--blue);font-weight:800;">Gemme bonus</span>
            </div>
            ${renderQuestsListHtml()}
          </div>
        </div>
      </div>`;
    backdrop.classList.remove('hidden');
    lockBodyScroll();
    $('#close-modal', backdrop).addEventListener('click', closeModal);
    backdrop.onclick = e => { if (e.target === backdrop) closeModal(); };
    bindQuestClaimButtons(backdrop, () => openMobileQuestsModal());
  }

  function renderRightRail() {
    const rail = $('#right-rail');
    if (!rail) return;
    const st = window.DuoState.get();
    const mastered = Object.values(st.formulaMastery).filter(m => m.level >= 3).length;
    const totalFormulas = getAllFormulas().length;
    const readiness = window.DuoState.getExamReadiness(getAllFormulas(), window.DUO_EXAMS || []);
    const dueCount = window.DuoState.getDueFormulas(getAllFormulas()).length;

    rail.innerHTML = `
      <div class="stats-strip">
        <span class="stat-pill streak" title="Streak + ${st.streakFreezes} Congela-Streak">${ico('flame', 20)} ${st.streak}</span>
        <span class="stat-pill gems" title="Gemme">${ico('gem', 20)} ${st.gems}</span>
        <span class="stat-pill xp" title="XP Totali">${ico('bolt', 20)} ${st.xp}</span>
      </div>

      <div class="card" style="display:flex;align-items:center;gap:14px;">
        <div>${window.DuoMascot.render({ mood: st.streak > 0 ? 'happy' : 'idle', size: 76 })}</div>
        <div>
          <div style="font-weight:900;font-size:15px;color:var(--text-strong);">Prontezza Esame: ${readiness.score}%</div>
          <div style="font-size:12.5px;font-weight:700;color:var(--text-muted);margin-top:4px;display:flex;flex-direction:column;gap:3px;">
            <span>Formule: <strong>${mastered}/${totalFormulas}</strong> · In scadenza: <strong>${dueCount}</strong></span>
            <span>Esami superati: <strong>${readiness.passedExams}/${readiness.totalExams}</strong></span>
            <span style="display:inline-flex;align-items:center;gap:5px;">Congela-Streak: ${ico('freeze', 15)} <strong>${st.streakFreezes}</strong></span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>Missioni di oggi</span>
          <span style="font-size:12px;color:var(--blue);font-weight:800;">Gemme bonus</span>
        </div>
        ${renderQuestsListHtml()}
      </div>
    `;

    bindQuestClaimButtons(rail);
  }

  // =========================================================================
  // TAB 1: DUOLINGO SERPENTINE PATH VIEW (Adaptive 5-8 Stages, Rings, 3D Popovers)
  // =========================================================================
  function closeNodePopover() {
    openPopoverKey = null;
    $$('.node-popover').forEach(el => el.remove());
  }

  function openNodePopover(unit, stage, stageIdx, nodeWrapEl, locked) {
    const key = `${unit.id}:${stage.id}`;
    if (openPopoverKey === key) {
      closeNodePopover();
      return;
    }
    closeNodePopover();
    openPopoverKey = key;

    const stepsDone = window.DuoState.getStageCompletedSteps(unit.id, stage);
    const stepsTotal = stage.stepsTotal || 1;
    const isComplete = stepsDone >= stepsTotal;
    const up = window.DuoState.getUnitProgress(unit.id);
    const isChest = stage.kind === 'chest';
    const isBoss = stage.kind === 'boss';
    const isReview = stage.kind === 'review';

    let subtitle = '';
    let ctaLabel = '';
    let bgColor = unit.color;
    let darkColor = unit.colorDark;

    if (locked) {
      bgColor = '#777777';
      darkColor = '#555555';
      subtitle = window.DuoState.isUnitUnlocked(unit.id)
        ? 'Completa la tappa precedente per sbloccare questa lezione.'
        : 'Sblocca questa unità completando la precedente o con "Salta qui".';
      ctaLabel = '';
    } else if (isChest) {
      bgColor = '#E5A200';
      darkColor = '#B57E00';
      subtitle = isComplete ? 'Forziere già riscattato! Continua verso il Boss.' : 'Premio di metà unità: +40 Gemme bonus!';
      ctaLabel = isComplete ? '' : 'APRI FORZIERE +40 GEMME';
    } else if (isReview) {
      subtitle = isComplete
        ? 'Ripasso mirato completato · Rigioca sui tuoi punti deboli'
        : '6 domande personalizzate sulle formule più deboli dell’unità';
      ctaLabel = isComplete ? 'RIPASSA +15 XP' : 'INIZIA RIPASSO +25 XP';
    } else if (isBoss) {
      subtitle = isComplete
        ? 'Boss sconfitto! Rigioca il mix completo d’esame'
        : `8 domande d’esame · Sblocca ${unit.id < 13 ? `Unità ${unit.id + 1}` : 'il completamento del corso'}`;
      ctaLabel = isComplete ? 'RIGIOCA BOSS +20 XP' : 'SFIDA BOSS +45 XP';
    } else {
      const nextStep = Math.min(stepsDone + 1, stepsTotal);
      if (isComplete) {
        subtitle = `Completata (${stepsTotal}/${stepsTotal}) · Rigioca per consolidare`;
        ctaLabel = 'RIPASSA +15 XP';
      } else {
        subtitle = nextStep === 1
          ? `Lezione 1 di ${stepsTotal} · 5 domande base (~1 min)`
          : `Lezione ${nextStep} di ${stepsTotal} · 5 domande mix avanzato`;
        ctaLabel = `INIZIA +20 XP`;
      }
    }

    const pop = document.createElement('div');
    pop.className = 'node-popover';
    pop.style.background = bgColor;
    pop.style.boxShadow = `0 6px 0 ${darkColor}, 0 12px 26px rgba(0,0,0,0.22)`;
    const showPreStudy = !locked && !isChest;
    pop.innerHTML = `
      <div class="node-popover-arrow" style="border-bottom-color:${bgColor};"></div>
      <div class="node-popover-title">${stage.title}</div>
      <div class="node-popover-sub">${subtitle}</div>
      ${ctaLabel ? `<button class="node-popover-btn" style="color:${darkColor};" data-launch-stage="1">${ctaLabel}</button>` : ''}
      ${showPreStudy ? `<button class="node-popover-ghost" data-prestudy-stage="1">${ico('book', 15)} Ripassa prima (30s)</button>` : ''}
    `;

    // Anchor to the parent path-row (centered cleanly so it never overflows 390px iPhone!)
    const rowEl = nodeWrapEl.closest('.path-row') || nodeWrapEl;
    rowEl.appendChild(pop);

    // Position the arrow right under the actual node button
    const rowRect = rowEl.getBoundingClientRect();
    const nodeBtn = $('.path-node', nodeWrapEl);
    if (nodeBtn) {
      const btnRect = nodeBtn.getBoundingClientRect();
      const popRect = pop.getBoundingClientRect();
      const arrowLeft = Math.max(24, Math.min(popRect.width - 24, (btnRect.left + btnRect.width / 2) - popRect.left));
      const arrowEl = $('.node-popover-arrow', pop);
      if (arrowEl) arrowEl.style.left = `${arrowLeft}px`;
    }

    const launchBtn = $('[data-launch-stage]', pop);
    if (launchBtn) {
      launchBtn.addEventListener('click', e => {
        e.stopPropagation();
        closeNodePopover();
        window.DuoAudio.tap();
        if (isChest) {
          const reward = window.DuoState.claimStageChest(unit.id, stage.id);
          if (reward > 0) {
            window.DuoAudio.chest();
            burstConfetti(30);
            showToast(`Forziere Unità ${unit.id} aperto: +${reward} Gemme!`);
            renderAll();
          }
        } else {
          window.DuoAudio.lessonStart();
          const nextStepIdx = isComplete ? Math.floor(Math.random() * stepsTotal) : stepsDone;
          startStageLesson(unit.id, stageIdx, nextStepIdx, false);
        }
      });
    }

    const preStudyBtn = $('[data-prestudy-stage]', pop);
    if (preStudyBtn) {
      preStudyBtn.addEventListener('click', e => {
        e.stopPropagation();
        closeNodePopover();
        window.DuoAudio.reveal();
        const nextStepIdx = isComplete ? Math.floor(Math.random() * stepsTotal) : stepsDone;
        openStagePreStudyModal(unit, stage, stageIdx, nextStepIdx);
      });
    }

    pop.addEventListener('click', e => e.stopPropagation());
  }

  function getGradUnitQuotes(unit) {
    const base = GRAD_PATH_QUOTES[unit.id] || 'Avanti!';
    const tips = (unit.summaryPoints || []).map(p => {
      const clean = String(p).replace(/<[^>]+>/g, '').replace(/\$\$?[^$]+\$\$?/g, '').trim();
      const firstSentence = clean.split(/[.:;()]/)[0].trim();
      if (firstSentence.length <= 28) return firstSentence;
      return firstSentence.slice(0, 26).trim() + '…';
    }).filter(Boolean).slice(0, 3);
    return [base, ...tips];
  }

  function openUnitJumperModal() {
    const units = window.DUO_UNITS || [];
    const st = window.DuoState.get();
    const backdrop = $('#modal-backdrop');
    backdrop.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true">
        <div class="modal-head" style="background:var(--green);color:#fff;">
          <h3 style="display:flex;align-items:center;gap:8px;">${ico('list', 20)} Salta a un’Unità (U1–U${units.length})</h3>
          <button class="close-btn" id="close-modal" style="color:#fff;">${ico('cross', 20)}</button>
        </div>
        <div class="modal-content">
          <div class="unit-jumper-grid">
            ${units.map(u => {
              const unlocked = window.DuoState.isUnitUnlocked(u.id);
              const up = window.DuoState.getUnitProgress(u.id);
              const stages = u.stages || [];
              const doneCount = stages.filter(s => window.DuoState.isStageComplete(u.id, s)).length;
              const uFormulas = u.formulas || [];
              const masteredCount = uFormulas.filter(f => (st.formulaMastery[f.id]?.level || 0) >= 3).length;
              const statusBadge = up.legendary
                ? `<span class="jumper-status gold">${ico('crown', 13)} Oro</span>`
                : (!unlocked
                    ? `<span class="jumper-status locked">${ico('lock', 12)} Bloccata</span>`
                    : (doneCount >= stages.length
                        ? `<span class="jumper-status done">${ico('check', 12)} Fatta</span>`
                        : `<span class="jumper-status">${doneCount}/${stages.length}</span>`));
              return `
                <button class="unit-jumper-item ${unlocked ? '' : 'locked'}" data-jump-unit="${u.id}">
                  <span class="jumper-dot" style="background:${unlocked ? u.color : '#afafaf'};">U${u.id}</span>
                  <span class="jumper-info">
                    <span class="jumper-title">${u.title}</span>
                    <span class="jumper-meta">Formule: ${masteredCount}/${uFormulas.length}</span>
                  </span>
                  ${statusBadge}
                </button>`;
            }).join('')}
          </div>
        </div>
      </div>`;
    backdrop.classList.remove('hidden');
    lockBodyScroll();
    $('#close-modal', backdrop).addEventListener('click', closeModal);
    backdrop.onclick = e => { if (e.target === backdrop) closeModal(); };
    $$('[data-jump-unit]', backdrop).forEach(btn => {
      btn.addEventListener('click', () => {
        const uid = Number(btn.dataset.jumpUnit);
        closeModal();
        window.DuoAudio.tap();
        const el = $(`#unit-${uid}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function layoutPathTrails() {
    $$('.unit-section').forEach(sec => {
      const container = $('.path-nodes', sec);
      const svg = $('.path-trail-svg', sec);
      if (!container || !svg) return;
      const rows = $$('.path-row', container);
      if (rows.length < 2) return;
      const cRect = container.getBoundingClientRect();
      if (cRect.width < 10 || cRect.height < 10) return;
      const pts = rows.map(row => {
        const ring = $('.node-ring-wrap', row);
        if (!ring) return null;
        const r = ring.getBoundingClientRect();
        return {
          x: (r.left + r.width / 2) - cRect.left,
          y: (r.top + r.height / 2) - cRect.top,
          done: row.dataset.segDone === '1',
          color: sec.dataset.unitColor || '#58CC02'
        };
      }).filter(Boolean);
      if (pts.length < 2) return;
      const W = Math.round(cRect.width);
      const H = Math.round(cRect.height);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.style.width = `${W}px`;
      svg.style.height = `${H}px`;
      const segs = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const midY = (a.y + b.y) / 2;
        segs.push(
          `<path d="M${a.x.toFixed(1)},${a.y.toFixed(1)} C${a.x.toFixed(1)},${midY.toFixed(1)} ${b.x.toFixed(1)},${midY.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}" fill="none" stroke="${a.done ? a.color : 'var(--border-strong)'}" stroke-width="5" stroke-linecap="round" ${a.done ? 'opacity="0.88"' : 'stroke-dasharray="8 9" opacity="0.45"'}/>`
        );
      }
      svg.innerHTML = segs.join('');
    });
  }

  function removePathFab() {
    if (pathObserver) {
      pathObserver.disconnect();
      pathObserver = null;
    }
    const oldFab = $('#path-jump-fab');
    if (oldFab) oldFab.remove();
  }

  function scrollToActivePathNode(smooth = true) {
    const target = $('.path-row[data-is-current="1"]');
    if (!target) return;
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' });
  }

  function renderPathView() {
    closeNodePopover();
    removePathFab();
    const view = $('#main-view');
    const units = window.DUO_UNITS || [];
    const stState = window.DuoState.get();

    // Locate the first incomplete stage across unlocked units
    let firstActiveTarget = null;
    let firstActiveMeta = null;
    for (const u of units) {
      if (!window.DuoState.isUnitUnlocked(u.id)) continue;
      const stages = u.stages || [];
      for (const st of stages) {
        if (!window.DuoState.isStageComplete(u.id, st)) {
          firstActiveTarget = `${u.id}:${st.id}`;
          firstActiveMeta = { unitId: u.id, unitTitle: u.title, stageTitle: st.title, color: u.color };
          break;
        }
      }
      if (firstActiveTarget) break;
    }

    const quickBarHtml = `
      <div class="path-quick-bar">
        <button class="path-quick-btn" id="btn-open-unit-jumper">
          ${ico('list', 17)}
          <span>Indice U1–U${units.length}</span>
        </button>
        ${firstActiveMeta ? `
          <button class="path-quick-btn accent" id="btn-jump-active-stage" style="--accent-c:${firstActiveMeta.color};">
            ${ico('target', 16)}
            <span>Tappa attiva: U${firstActiveMeta.unitId}</span>
          </button>` : ''}
      </div>`;

    view.innerHTML = quickBarHtml + units.map((u, uIdx) => {
      const unlocked = window.DuoState.isUnitUnlocked(u.id);
      const up = window.DuoState.getUnitProgress(u.id);
      const stages = u.stages || [];
      const unitComplete = window.DuoState.isUnitComplete(u.id, stages);
      const isLegendary = up.legendary;

      const gradRowIdx = 1;
      const unitTheoryCards = (window.DuoTheory && window.DuoTheory.getUnitTheoryCards(u.id)) || [];
      const theory1RowIdx = stages.length >= 7 ? 3 : 2;
      const theory2RowIdx = stages.length >= 7 ? stages.length - 2 : (stages.length >= 5 ? stages.length - 2 : -1);

      const nodesHtml = stages.map((st, idx) => {
        const stepsTotal = st.stepsTotal || 1;
        const stepsDone = window.DuoState.getStageCompletedSteps(u.id, st);
        const done = stepsDone >= stepsTotal;
        const prevDone = idx === 0 || window.DuoState.isStageComplete(u.id, stages[idx - 1]);
        const nodeUnlocked = unlocked && (prevDone || done || stepsDone > 0);
        const isCurrent = `${u.id}:${st.id}` === firstActiveTarget;
        const offsetX = getSerpentineOffset(idx, uIdx);
        const isChest = st.kind === 'chest';

        let bgStyle = `background:${u.color}; box-shadow:0 7px 0 ${u.colorDark}; color:#fff;`;
        let iconHtml = ico(st.iconName || 'star', 29);
        let extraClass = '';

        if (!nodeUnlocked) {
          extraClass = 'locked';
          bgStyle = '';
          iconHtml = ico(isChest ? 'chest' : 'lock', 25);
        } else if (isChest) {
          iconHtml = ico(done ? 'check' : 'chest', 30);
          bgStyle = `background:var(--gold); box-shadow:0 7px 0 var(--gold-dark); color:#3a2700;`;
          if (!done) extraClass = 'current';
        } else if (done) {
          iconHtml = ico(isLegendary ? 'crown' : 'check', 27);
          if (isLegendary) extraClass = 'legendary';
        } else if (isCurrent) {
          extraClass = 'current';
        }

        const ringHtml = (nodeUnlocked && !isChest && stepsTotal > 1)
          ? renderNodeRingSvg(stepsDone, stepsTotal, u.color, isLegendary)
          : '';

        const stepPillText = isCurrent
          ? (isChest ? 'APRI' : (stepsDone > 0 && stepsTotal > 1 ? `${stepsDone}/${stepsTotal}` : 'INIZIA'))
          : '';

        // Alternating large animated Grad (row 1) + 2 clickable Theory Pill Icons along the path borders!
        let sideDecorHtml = '';
        if (idx === gradRowIdx) {
          const gradSide = offsetX <= 0 ? 'right' : 'left';
          const quotes = getGradUnitQuotes(u);
          const qIdx = gradQuoteIdxMap[u.id] || 0;
          const quote = unlocked ? quotes[qIdx % quotes.length] : 'Pronto a sbloccare?';
          sideDecorHtml = `
            <button type="button" class="path-decor-side path-grad-side ${gradSide}" data-grad-unit="${u.id}" style="--decor-tint:${unlocked ? u.color : '#8a9ba8'};" aria-label="Tocca Grad per un consiglio su Unità ${u.id}">
              <div class="path-grad-bubble">${quote}</div>
              <div class="path-grad-aura">
                ${window.DuoMascot.render({ mood: isLegendary ? 'legendary' : (unlocked ? 'idle' : 'thinking'), size: 132 })}
              </div>
            </button>`;
        } else if ((idx === theory1RowIdx && unitTheoryCards[0]) || (idx === theory2RowIdx && idx !== theory1RowIdx && unitTheoryCards[1])) {
          const card = idx === theory1RowIdx ? unitTheoryCards[0] : unitTheoryCards[1];
          const propSide = offsetX <= 0 ? 'right' : 'left';
          const isRead = window.DuoState.isTheoryRead(card.id);
          const artColor = unlocked ? u.color : '#8a9ba8';
          const artSvg = window.DuoTheory.renderTheoryBadgeArt(card, artColor);
          sideDecorHtml = `
            <button type="button" class="path-decor-side path-prop-side path-theory-btn ${propSide} ${isRead ? 'is-read' : ''}" data-theory-card="${card.id}" data-theory-unit="${u.id}" style="--decor-tint:${artColor};" aria-label="Leggi scheda teorica: ${card.title}">
              <div class="unit-prop-badge theory-badge-wrap">
                <span class="theory-status-chip ${isRead ? 'done' : ''}" title="${isRead ? 'Scheda letta' : 'Leggi teoria (+10 XP)'}">
                  ${ico(isRead ? 'check' : 'book', 12)}
                </span>
                ${artSvg}
                <span class="unit-prop-label">${card.badgeLabel}</span>
              </div>
            </button>`;
        }

        const isPulse = isCurrent || (nodeUnlocked && isChest && !done);
        const pulseColor = isChest ? 'var(--gold)' : u.color;
        const segDone = unlocked && done;

        return `
          <div class="path-row ${stepPillText ? 'has-start-pill' : ''}" data-seg-done="${segDone ? '1' : '0'}" ${isCurrent ? 'data-is-current="1"' : ''}>
            ${sideDecorHtml}
            <div class="node-wrap" style="transform:translateX(${offsetX}px)">
              ${stepPillText ? `<div class="node-start-pill">${stepPillText}</div>` : ''}
              <div class="node-ring-wrap ${isPulse ? 'is-current' : ''}" style="--node-accent:${pulseColor};">
                ${ringHtml}
                <button
                  class="path-node ${extraClass}"
                  style="${bgStyle}"
                  data-unit="${u.id}"
                  data-stage-idx="${idx}"
                  data-locked="${nodeUnlocked ? '0' : '1'}"
                  aria-label="${st.title}"
                >${iconHtml}</button>
              </div>
              <div class="node-label ${nodeUnlocked ? 'active' : ''}">${st.title}</div>
            </div>
          </div>`;
      }).join('');

      const legendaryBtn = unitComplete ? `
        <div style="text-align:center;margin-top:8px;">
          <button class="btn ${isLegendary ? 'btn-outline' : 'btn-gold'} btn-sm" data-legendary="${u.id}">
            ${ico('crown', 18)}
            <span>${isLegendary ? 'Rigioca Leggendario' : 'Sfida Leggendaria Oro (30 Gemme)'}</span>
          </button>
        </div>` : '';

      const jumpCard = !unlocked ? `
        <div class="jump-ahead-card">
          <p>Unità bloccata. Conosci già <strong>${u.title}</strong>?</p>
          <button class="btn btn-blue btn-sm" data-skip-unit="${u.id}">${ico('rocket', 17)} Salta qui (Test rapido 6 domande)</button>
        </div>` : '';

      const doneStagesCount = stages.filter(st => window.DuoState.isStageComplete(u.id, st)).length;
      const unitPct = Math.round((doneStagesCount / Math.max(1, stages.length)) * 100);
      const uFormulas = u.formulas || [];
      const masteredInUnit = uFormulas.filter(f => (stState.formulaMastery[f.id]?.level || 0) >= 3).length;

      return `
        <article class="unit-section" id="unit-${u.id}" data-unit-color="${u.color}">
          <div class="unit-banner ${unlocked ? '' : 'locked'}" style="background:${u.color};">
            <div style="min-width:0;">
              <div class="unit-kicker">Unità ${u.id} · ${doneStagesCount}/${stages.length} tappe · ${masteredInUnit}/${uFormulas.length} formule</div>
              <h2 class="unit-title">${u.title}</h2>
              <div class="unit-sub">${u.subtitle}</div>
            </div>
            <button class="unit-guide-btn" data-guide-unit="${u.id}" style="display:inline-flex;align-items:center;gap:6px;">
              ${ico('book', 17)} Guida
            </button>
            <div class="unit-banner-progress" aria-hidden="true">
              <div class="unit-banner-progress-fill" style="width:${unitPct}%"></div>
            </div>
          </div>
          ${jumpCard}
          <div class="path-nodes">
            <svg class="path-trail-svg" aria-hidden="true"></svg>
            ${nodesHtml}
          </div>
          ${legendaryBtn}
        </article>`;
    }).join('');

    const jumperBtn = $('#btn-open-unit-jumper', view);
    if (jumperBtn) {
      jumperBtn.addEventListener('click', () => {
        window.DuoAudio.tap();
        openUnitJumperModal();
      });
    }
    const jumpActiveBtn = $('#btn-jump-active-stage', view);
    if (jumpActiveBtn) {
      jumpActiveBtn.addEventListener('click', () => {
        window.DuoAudio.tap();
        scrollToActivePathNode(true);
      });
    }

    // Interactive clickable Theory Pill Icons along the path borders
    $$('[data-theory-card]', view).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        closeNodePopover();
        const card = window.DuoTheory && window.DuoTheory.getTheoryCardById(btn.dataset.theoryCard);
        const unit = getUnitById(Number(btn.dataset.theoryUnit));
        if (!card || !unit) return;
        window.DuoAudio.reveal();
        openTheoryCardModal(unit, card);
      });
    });

    // Interactive Grad tap on the Path
    $$('[data-grad-unit]', view).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const uid = Number(btn.dataset.gradUnit);
        const unit = getUnitById(uid);
        if (!unit) return;
        window.DuoAudio.purr();
        const quotes = getGradUnitQuotes(unit);
        gradQuoteIdxMap[uid] = ((gradQuoteIdxMap[uid] || 0) + 1) % quotes.length;
        const bubble = $('.path-grad-bubble', btn);
        if (bubble) {
          bubble.textContent = window.DuoState.isUnitUnlocked(uid) ? quotes[gradQuoteIdxMap[uid]] : 'Supera il test Salta qui!';
          bubble.classList.remove('pop-bubble');
          void bubble.offsetWidth;
          bubble.classList.add('pop-bubble');
        }
        btn.classList.remove('grad-tapped');
        void btn.offsetWidth;
        btn.classList.add('grad-tapped');
      });
    });

    // Pixel-perfect curved SVG trails computed from real node center coordinates
    requestAnimationFrame(() => {
      layoutPathTrails();
      const activeRow = $('.path-row[data-is-current="1"]', view);
      if (activeRow) {
        if (!didInitialPathScroll && firstActiveMeta && firstActiveMeta.unitId > 1) {
          didInitialPathScroll = true;
          setTimeout(() => scrollToActivePathNode(true), 120);
        } else {
          didInitialPathScroll = true;
        }
        // Floating FAB appears whenever the active node scrolls out of viewport
        const fab = document.createElement('button');
        fab.id = 'path-jump-fab';
        fab.className = 'path-jump-fab hidden';
        fab.innerHTML = `${ico('target', 17)} <span>Tappa U${firstActiveMeta.unitId}</span>`;
        fab.addEventListener('click', () => {
          window.DuoAudio.tap();
          scrollToActivePathNode(true);
        });
        document.body.appendChild(fab);
        if ('IntersectionObserver' in window) {
          pathObserver = new IntersectionObserver(entries => {
            const entry = entries[0];
            fab.classList.toggle('hidden', entry && entry.isIntersecting);
          }, { threshold: 0.1 });
          pathObserver.observe(activeRow);
        }
      }
    });

    $$('.path-node', view).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const unitId = Number(btn.dataset.unit);
        const stageIdx = Number(btn.dataset.stageIdx);
        const locked = btn.dataset.locked === '1';
        const unit = getUnitById(unitId);
        const stage = unit && unit.stages ? unit.stages[stageIdx] : null;
        if (!unit || !stage) return;
        if (locked) window.DuoAudio.locked();
        else window.DuoAudio.nodeTap();
        openNodePopover(unit, stage, stageIdx, btn.closest('.node-wrap'), locked);
      });
    });

    $$('[data-guide-unit]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        closeNodePopover();
        window.DuoAudio.tap();
        openUnitGuideModal(Number(btn.dataset.guideUnit));
      });
    });

    $$('[data-skip-unit]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        closeNodePopover();
        window.DuoAudio.tap();
        startSkipTest(Number(btn.dataset.skipUnit));
      });
    });

    $$('[data-legendary]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        closeNodePopover();
        const unitId = Number(btn.dataset.legendary);
        const unit = getUnitById(unitId);
        const up = window.DuoState.getUnitProgress(unitId);
        if (!up.legendary) {
          if (window.DuoState.get().gems < 30) {
            window.DuoAudio.wrong();
            showToast('Servono 30 Gemme per tentare la sfida Leggendaria.');
            return;
          }
          window.DuoState.addGems(-30);
          renderHeaderStats();
          renderRightRail();
        }
        window.DuoAudio.tap();
        const bossIdx = unit && unit.stages ? unit.stages.length - 1 : 0;
        startStageLesson(unitId, bossIdx, 0, true);
      });
    });
  }

  // Shared Formula Anatomy renderer (Simboli & Dimensioni + Ipotesi/Validità + Fonte & Simulazioni)
  function renderAnatomyBlock(formula, opts = {}) {
    const an = formula && formula.anatomy;
    if (!an) return '';
    const inner = `
      <div class="anatomy-body">
        ${(an.symbols && an.symbols.length > 0) ? `
          <div class="anatomy-sec-label">Simboli e dimensioni</div>
          <div class="anatomy-sym-grid">
            ${an.symbols.map(s => `
              <div class="anatomy-sym-row">
                <span class="anatomy-sym-pill">${s.sym}</span>
                <span class="anatomy-sym-desc">${s.desc}</span>
              </div>`).join('')}
          </div>` : ''}
        ${an.validity ? `
          <div class="anatomy-sec-label" style="margin-top:10px;">Ipotesi e quando fallisce</div>
          <div class="anatomy-validity">${an.validity}</div>` : ''}
        <div class="anatomy-meta-row">
          ${an.sourceRef ? `<span class="anatomy-source">${ico('book', 13)} ${an.sourceRef}</span>` : ''}
          ${opts.showExamLinks !== false && an.examIds && an.examIds.length > 0
            ? an.examIds.map(eid => `<button class="anatomy-exam-pill" data-jump-exam="${eid}">${ico('exams', 13)} Simulazione ${eid}</button>`).join('')
            : ''}
        </div>
      </div>`;

    if (opts.collapsible === false) return inner;
    return `
      <details class="anatomy-details" ${opts.open ? 'open' : ''}>
        <summary class="anatomy-summary">
          <span>Anatomia: simboli, validità, appunti</span>
          <span class="anatomy-chevron" aria-hidden="true">▾</span>
        </summary>
        ${inner}
      </details>`;
  }

  function bindExamJumpLinks(root) {
    $$('[data-jump-exam]', root).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const examId = btn.dataset.jumpExam;
        const exam = (window.DUO_EXAMS || []).find(x => x.id === examId);
        if (!exam) return;
        closeModal();
        if (activeSession) closeSession();
        window.DuoAudio.lessonStart();
        startExamSession(exam);
      });
    });
  }

  // TIER 1 (#1): Pre-Lesson 30s Micro-Sheet Modal (focused ONLY on the tapped stage's 2-3 formulas!)
  function openStagePreStudyModal(unit, stage, stageIdx, nextStepIdx) {
    const allUnitFormulas = unit.formulas || [];
    let stageFormulas = [];
    if (stage.formulaIds && stage.formulaIds.length > 0) {
      stageFormulas = stage.formulaIds.map(id => allUnitFormulas.find(f => f.id === id)).filter(Boolean);
    } else if (stage.kind === 'review') {
      const mastery = (window.DuoState && window.DuoState.get().formulaMastery) || {};
      stageFormulas = allUnitFormulas.slice().sort((a, b) => {
        const ma = mastery[a.id] || { level: 0, wrong: 0 };
        const mb = mastery[b.id] || { level: 0, wrong: 0 };
        return (ma.level - mb.level) || ((mb.wrong || 0) - (ma.wrong || 0));
      }).slice(0, 3);
    } else {
      stageFormulas = allUnitFormulas.slice(0, 4);
    }

    const stagePlots = (stage.plotIds || []).map(pid => window.DuoPlots && window.DuoPlots.get(pid)).filter(Boolean);
    const backdrop = $('#modal-backdrop');
    backdrop.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true">
        <div class="modal-head" style="background:${unit.color};color:#fff;">
          <div style="min-width:0;">
            <div style="font-size:11px;font-weight:900;text-transform:uppercase;opacity:0.9;letter-spacing:0.7px;">
              Micro-Scheda Pre-Lezione · Unità ${unit.id}
            </div>
            <h3 style="display:flex;align-items:center;gap:8px;margin-top:2px;">${ico('book', 19)} ${stage.title}</h3>
          </div>
          <button class="close-btn" id="close-modal" style="color:#fff;">${ico('cross', 20)}</button>
        </div>
        <div class="modal-content">
          <p style="margin:0 0 14px;font-size:13.5px;font-weight:700;color:var(--text-muted);">
            Ripassa queste <strong>${stageFormulas.length} formule chiave</strong> e i loro simboli in 30 secondi prima di iniziare la tappa.
          </p>
          ${stageFormulas.map(f => `
            <div class="atlas-card">
              <div class="atlas-top">
                <strong style="color:var(--text-strong);font-size:15px;">${f.name}</strong>
                ${f.examTag ? `<span class="ex-exam-tag">${f.examTag}</span>` : ''}
              </div>
              <div class="formula-display-box" style="margin:8px 0;padding:12px;">${katexHTML(f.latex, true)}</div>
              <div style="font-size:13.5px;color:var(--text-strong);font-weight:700;margin-bottom:8px;">${f.meaning}</div>
              ${renderAnatomyBlock(f, { collapsible: false, showExamLinks: false })}
            </div>`).join('')}

          ${stagePlots.length > 0 ? stagePlots.map(pl => `
            <div class="exam-plot-wrap" style="margin-top:12px;">
              ${pl.svg}
              <div class="exam-plot-caption">${pl.title} (${pl.examTag})</div>
            </div>`).join('') : ''}

          ${(unit.summaryPoints && unit.summaryPoints.length > 0) ? `
            <div class="prestudy-notes-box">
              <div class="anatomy-sec-label" style="margin-bottom:6px;">Concetti chiave d’esame (Unità ${unit.id})</div>
              <ul style="padding-left:18px;margin:0;">
                ${unit.summaryPoints.slice(0, 3).map(p => `<li style="margin-bottom:5px;font-weight:700;font-size:13.5px;">${p}</li>`).join('')}
              </ul>
            </div>` : ''}
        </div>
        <div class="modal-foot">
          <button class="btn btn-primary btn-block" id="btn-prestudy-start">
            ${ico('rocket', 18)} Ho capito — Inizia Lezione
          </button>
        </div>
      </div>`;

    backdrop.classList.remove('hidden');
    lockBodyScroll();
    renderMath(backdrop);
    $('#close-modal', backdrop).addEventListener('click', closeModal);
    backdrop.onclick = e => { if (e.target === backdrop) closeModal(); };
    $('#btn-prestudy-start', backdrop).addEventListener('click', () => {
      closeModal();
      window.DuoAudio.lessonStart();
      startStageLesson(unit.id, stageIdx, nextStepIdx, false);
    });
  }

  // TIER 1 (#2): Layered Deep Feedback + Error Diagnosis Modal during a lesson
  function openDeepFeedbackModal(ex, session) {
    const formula = ex.formulaId ? getFormulaById(ex.formulaId) : null;
    const unit = getUnitById(ex.unitId || (formula && formula.unitId));

    // Build concrete Error Diagnosis contrasting what the user chose vs the exact right answer
    let diagHtml = '';
    if (!session.lastCorrect) {
      let userChoice = '';
      let rightChoice = '';
      if ((ex.type === 'mcq' || ex.type === 'bug' || ex.type === 'plot') && session.selectedOption !== null) {
        userChoice = ex.options[session.selectedOption] || '';
        rightChoice = ex.options[ex.correctIndex] || '';
      } else if (ex.type === 'cloze' && session.selectedOption !== null) {
        userChoice = `$${ex.options[session.selectedOption]}$`;
        rightChoice = `$${ex.answer}$`;
      } else if (ex.type === 'tf') {
        userChoice = `${session.tfChoice ? 'VERO' : 'FALSO'} — ${ex.reasons[session.tfReason] || ''}`;
        rightChoice = `${ex.isTrue ? 'VERO' : 'FALSO'} — ${ex.reasons[ex.correctReason] || ''}`;
      }
      if (userChoice && rightChoice) {
        diagHtml = `
          <div class="diag-compare-grid">
            <div class="diag-box wrong">
              <div class="diag-label">${ico('cross', 14)} La tua scelta</div>
              <div class="diag-val">${userChoice}</div>
            </div>
            <div class="diag-box right">
              <div class="diag-label">${ico('check', 14)} Risposta esatta</div>
              <div class="diag-val">${rightChoice}</div>
            </div>
          </div>`;
      }
    }

    const backdrop = $('#modal-backdrop');
    backdrop.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true">
        <div class="modal-head" style="background:${session.lastCorrect ? 'var(--green)' : 'var(--red)'};color:#fff;">
          <h3 style="display:flex;align-items:center;gap:8px;">
            ${ico('book', 19)} ${session.lastCorrect ? 'Approfondimento dagli Appunti' : 'Diagnosi Errore & Appunti'}
          </h3>
          <button class="close-btn" id="close-modal" style="color:#fff;">${ico('cross', 20)}</button>
        </div>
        <div class="modal-content">
          ${diagHtml}
          ${ex.explanation ? `
            <div class="deep-explain-callout">
              <div class="anatomy-sec-label">Spiegazione</div>
              <div style="font-size:14.5px;font-weight:700;color:var(--text-strong);margin-top:4px;line-height:1.48;">${ex.explanation}</div>
            </div>` : ''}
          ${formula ? `
            <div class="atlas-card" style="margin-top:12px;">
              <div class="atlas-top">
                <strong style="font-size:15.5px;color:var(--text-strong);">${formula.name}</strong>
                ${formula.examTag ? `<span class="ex-exam-tag">${formula.examTag}</span>` : ''}
              </div>
              <div class="formula-display-box" style="margin:8px 0;padding:12px;">${katexHTML(formula.latex, true)}</div>
              <div style="font-size:13.5px;font-weight:700;color:var(--text-muted);margin-bottom:8px;">${formula.meaning}</div>
              ${renderAnatomyBlock(formula, { collapsible: false, showExamLinks: false })}
            </div>` : (unit && unit.summaryPoints ? `
            <div class="prestudy-notes-box" style="margin-top:12px;">
              <div class="anatomy-sec-label" style="margin-bottom:6px;">Richiamo dagli appunti · Unità ${unit.id}: ${unit.title}</div>
              <ul style="padding-left:18px;margin:0;">
                ${unit.summaryPoints.map(p => `<li style="margin-bottom:6px;font-weight:700;font-size:13.5px;">${p}</li>`).join('')}
              </ul>
            </div>` : '')}
        </div>
        <div class="modal-foot">
          <button class="btn ${session.lastCorrect ? 'btn-primary' : 'btn-blue'} btn-block" id="btn-close-deep">
            Torna alla lezione
          </button>
        </div>
      </div>`;

    backdrop.classList.remove('hidden');
    lockBodyScroll();
    renderMath(backdrop);
    $('#close-modal', backdrop).addEventListener('click', closeModal);
    $('#btn-close-deep', backdrop).addEventListener('click', () => {
      window.DuoAudio.tap();
      closeModal();
    });
    backdrop.onclick = e => { if (e.target === backdrop) closeModal(); };
  }

  function openTheoryCardModal(unit, card) {
    const isRead = window.DuoState.isTheoryRead(card.id);
    const linkedFormulas = (card.formulaIds || [])
      .map(fid => getFormulaById(fid))
      .filter(Boolean);
    const plot = card.plotId && window.DuoPlots ? window.DuoPlots.get(card.plotId) : null;

    const backdrop = $('#modal-backdrop');
    backdrop.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true">
        <div class="modal-head" style="background:${unit.color};color:#fff;">
          <div style="min-width:0;">
            <div style="font-size:11px;font-weight:900;text-transform:uppercase;opacity:0.92;letter-spacing:0.65px;">
              Scheda Teorica · Unità ${unit.id} · ${card.sourceRef}
            </div>
            <h3 style="display:flex;align-items:center;gap:8px;margin-top:2px;">${ico('book', 19)} ${card.title}</h3>
          </div>
          <button class="close-btn" id="close-modal" style="color:#fff;">${ico('cross', 20)}</button>
        </div>
        <div class="modal-content">
          ${(card.sections || []).map(sec => `
            <div class="theory-section">
              <div class="theory-sec-heading">${sec.heading}</div>
              <div class="theory-sec-body">${sec.body}</div>
            </div>`).join('')}

          ${plot ? `
            <div class="exam-plot-wrap" style="margin:12px 0;">
              ${plot.svg}
              <div class="exam-plot-caption">${plot.title} (${plot.examTag})</div>
            </div>` : ''}

          ${card.trapCallout ? `
            <div class="theory-trap-box">
              <div class="theory-trap-label">${ico('shield', 15)} Attenzione all’Esame</div>
              <div class="theory-trap-text">${card.trapCallout}</div>
            </div>` : ''}

          ${linkedFormulas.length > 0 ? `
            <div style="margin-top:14px;">
              <div class="anatomy-sec-label" style="margin-bottom:8px;">Formule chiave di questa scheda (${linkedFormulas.length})</div>
              ${linkedFormulas.map(f => `
                <div class="atlas-card" style="margin-bottom:9px;">
                  <div class="atlas-top">
                    <strong style="font-size:14.5px;color:var(--text-strong);">${f.name}</strong>
                    ${f.examTag ? `<span class="ex-exam-tag">${f.examTag}</span>` : ''}
                  </div>
                  <div class="formula-display-box" style="margin:6px 0;padding:10px;font-size:0.98rem;">${katexHTML(f.latex, true)}</div>
                  <div style="font-size:13px;font-weight:700;color:var(--text-muted);">${f.meaning}</div>
                </div>`).join('')}
            </div>` : ''}
        </div>
        <div class="modal-foot">
          <button class="btn ${isRead ? 'btn-outline' : 'btn-primary'} btn-block" id="btn-theory-done">
            ${isRead ? `${ico('check', 17)} Scheda già letta · Chiudi` : `${ico('check', 17)} Ho capito! (+10 XP)`}
          </button>
        </div>
      </div>`;

    backdrop.classList.remove('hidden');
    lockBodyScroll();
    renderMath(backdrop);
    $('#close-modal', backdrop).addEventListener('click', closeModal);
    backdrop.onclick = e => { if (e.target === backdrop) closeModal(); };
    $('#btn-theory-done', backdrop).addEventListener('click', () => {
      if (window.DuoState.markTheoryRead(card.id)) {
        window.DuoAudio.correct(2);
        spawnXpFloat('+10 XP');
        showToast('Scheda teorica completata: +10 XP!');
        closeModal();
        renderAll();
      } else {
        window.DuoAudio.tap();
        closeModal();
      }
    });
  }

  function openUnitGuideModal(unitId) {
    const unit = getUnitById(unitId);
    if (!unit) return;
    const theoryCards = (window.DuoTheory && window.DuoTheory.getUnitTheoryCards(unitId)) || [];
    const backdrop = $('#modal-backdrop');
    backdrop.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true">
        <div class="modal-head" style="background:${unit.color};color:#fff;">
          <h3 style="display:flex;align-items:center;gap:8px;">${ico('book', 20)} Guida Unità ${unit.id}: ${unit.title}</h3>
          <button class="close-btn" id="close-modal" style="color:#fff;">${ico('cross', 20)}</button>
        </div>
        <div class="modal-content">
          ${theoryCards.length > 0 ? `
            <div style="margin-bottom:14px;">
              <strong style="font-size:12.5px;text-transform:uppercase;color:var(--text-muted);">Schede Teoriche di Lettura</strong>
              <div class="guide-theory-chips">
                ${theoryCards.map(c => {
                  const read = window.DuoState.isTheoryRead(c.id);
                  return `
                    <button class="guide-theory-chip ${read ? 'read' : ''}" data-open-theory="${c.id}">
                      ${ico(read ? 'check' : 'book', 15)}
                      <span>${c.title}</span>
                    </button>`;
                }).join('')}
              </div>
            </div>` : ''}
          <div style="margin-bottom:14px;">
            <strong style="font-size:13px;text-transform:uppercase;color:var(--text-muted);">Punti chiave d’esame</strong>
            <ul style="padding-left:18px;margin:8px 0;">
              ${(unit.summaryPoints || []).map(p => `<li style="margin-bottom:6px;font-weight:700;font-size:14.5px;">${p}</li>`).join('')}
            </ul>
          </div>
          ${(unit.plotIds && unit.plotIds.length > 0 && window.DuoPlots) ? `
            <div style="margin-bottom:16px;">
              <strong style="font-size:13px;text-transform:uppercase;color:var(--text-muted);">Grafici d’Esame</strong>
              <div style="margin-top:8px;">
                ${unit.plotIds.map(pid => {
                  const pl = window.DuoPlots.get(pid);
                  return pl ? `<div class="exam-plot-wrap">${pl.svg}<div class="exam-plot-caption">${pl.title} (${pl.examTag})</div></div>` : '';
                }).join('')}
              </div>
            </div>` : ''}
          <strong style="font-size:13px;text-transform:uppercase;color:var(--text-muted);">Formule dell’Unità (${(unit.formulas || []).length})</strong>
          <div style="margin-top:10px;">
            ${(unit.formulas || []).map(f => `
              <div class="atlas-card">
                <div class="atlas-top">
                  <strong>${f.name}</strong>
                  ${f.examTag ? `<span class="ex-exam-tag">${f.examTag}</span>` : ''}
                </div>
                <div class="formula-display-box" style="margin:8px 0;padding:12px;">${katexHTML(f.latex, true)}</div>
                <div style="font-size:13.5px;color:var(--text-muted);font-weight:700;">${f.meaning}</div>
                ${renderAnatomyBlock(f, { open: false, showExamLinks: true })}
              </div>`).join('')}
          </div>
        </div>
      </div>`;
    backdrop.classList.remove('hidden');
    lockBodyScroll();
    renderMath(backdrop);
    bindExamJumpLinks(backdrop);
    $$('[data-open-theory]', backdrop).forEach(btn => {
      btn.addEventListener('click', () => {
        const card = window.DuoTheory && window.DuoTheory.getTheoryCardById(btn.dataset.openTheory);
        if (!card) return;
        window.DuoAudio.reveal();
        openTheoryCardModal(unit, card);
      });
    });
    $('#close-modal', backdrop).addEventListener('click', closeModal);
    backdrop.onclick = e => { if (e.target === backdrop) closeModal(); };
  }

  function closeModal() {
    $('#modal-backdrop').classList.add('hidden');
    unlockBodyScroll();
  }

  // =========================================================================
  // TAB 2: SIMULAZIONI D'ESAME (T01–T12 + DEMO)
  // =========================================================================
  function renderExamsView() {
    removePathFab();
    const view = $('#main-view');
    const st = window.DuoState.get();
    const exams = window.DUO_EXAMS || [];
    const results = exams.map(ex => ({ ex, res: st.examResults[ex.id] || null }));
    const passedList = results.filter(x => x.res && x.res.passed);
    const gradedList = results.filter(x => x.res && x.res.bestGrade > 0);
    const avgGrade = gradedList.length > 0
      ? (gradedList.reduce((acc, x) => acc + Math.min(30, x.res.bestGrade), 0) / gradedList.length).toFixed(1)
      : '—';
    const nextRecommended = results.find(x => !x.res) || results.find(x => !x.res.passed) || results[0];

    const filtered = results.filter(({ res }) => {
      if (examFilter === 'todo') return !res;
      if (examFilter === 'passed') return !!(res && res.passed);
      if (examFilter === 'failed') return !!(res && !res.passed);
      return true;
    });

    view.innerHTML = `
      <div class="section-header">
        <h1 class="section-title">${ico('exams', 28)} Simulazioni d’Esame (654AA)</h1>
        <p class="section-desc">
          Tutte le 12 simulazioni ufficiali + Demo del docente (${passedList.length}/${exams.length} superate).
          4 blocchi Q1–Q4 (Parte 1 Base per la sufficienza, Parte 2 per voti alti), voto in trentesimi e soluzione completa per lo scritto.
        </p>
      </div>

      <div class="card exam-dashboard-card">
        <div class="exam-dash-stats">
          <div class="exam-dash-stat">
            <span class="exam-dash-label">Superate</span>
            <strong class="exam-dash-val" style="color:var(--green-text);">${passedList.length}/${exams.length}</strong>
          </div>
          <div class="exam-dash-stat">
            <span class="exam-dash-label">Media Voti</span>
            <strong class="exam-dash-val" style="color:var(--blue);">${avgGrade}</strong>
          </div>
          <div class="exam-dash-stat">
            <span class="exam-dash-label">Timer</span>
            <div class="exam-timer-switch" role="group" aria-label="Modalità timer esame">
              <button class="timer-switch-btn ${!examTimedMode ? 'active' : ''}" data-exam-timer="free">Libero</button>
              <button class="timer-switch-btn ${examTimedMode ? 'active' : ''}" data-exam-timer="timed">90 min</button>
            </div>
          </div>
        </div>
        ${nextRecommended ? `
          <div class="exam-dash-cta">
            <span style="font-size:13px;font-weight:800;color:var(--text-muted);">
              Consigliata: <strong style="color:var(--text-strong);">${nextRecommended.ex.code} — ${nextRecommended.ex.title}</strong>
            </span>
            <button class="btn btn-primary btn-sm" data-start-exam="${nextRecommended.ex.id}">
              ${ico('rocket', 15)} Avvia
            </button>
          </div>` : ''}
      </div>

      <div class="atlas-filter-bar" style="margin-bottom:14px;">
        <button class="atlas-filter-pill ${examFilter === 'all' ? 'active' : ''}" data-exam-filter="all">Tutte (${exams.length})</button>
        <button class="atlas-filter-pill ${examFilter === 'todo' ? 'active' : ''}" data-exam-filter="todo">Da fare (${results.filter(x => !x.res).length})</button>
        <button class="atlas-filter-pill ${examFilter === 'passed' ? 'active' : ''}" data-exam-filter="passed">Superate (${passedList.length})</button>
        <button class="atlas-filter-pill ${examFilter === 'failed' ? 'active' : ''}" data-exam-filter="failed">Da rifare (${results.filter(x => x.res && !x.res.passed).length})</button>
      </div>

      <div class="exam-grid">
        ${filtered.length === 0 ? `
          <div class="card" style="text-align:center;padding:24px;">
            <strong style="color:var(--text-strong);">Nessuna simulazione in questo filtro.</strong>
          </div>` : filtered.map(({ ex, res }) => {
          const gradeStr = res ? (res.bestGrade === 31 ? '30L' : `${res.bestGrade}/30`) : null;
          const cardStateCls = res ? (res.passed ? 'exam-passed' : 'exam-failed') : '';
          return `
            <div class="exam-card ${cardStateCls}">
              <div class="exam-card-top">
                <div>
                  <span class="exam-code">${ex.code}</span>
                  <div style="font-weight:900;font-size:17px;color:var(--text-strong);">${ex.title}</div>
                </div>
                ${gradeStr ? `<span class="exam-grade-badge ${res.passed ? '' : 'fail'}">${gradeStr}</span>` : ''}
              </div>
              <div class="exam-topics">
                ${ex.topics.map((t, i) => `<span class="topic-chip">Q${i + 1}: ${t}</span>`).join('')}
              </div>
              <div style="display:flex;gap:10px;margin-top:4px;align-items:center;">
                <button class="btn ${res && !res.passed ? 'btn-danger' : 'btn-primary'} btn-sm" style="flex:1;" data-start-exam="${ex.id}">
                  ${res ? 'Ripeti Simulazione' : 'Avvia Simulazione'}${examTimedMode ? ' (90m)' : ''}
                </button>
              </div>
            </div>`;
        }).join('')}
      </div>`;

    $$('[data-exam-timer]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        examTimedMode = btn.dataset.examTimer === 'timed';
        renderExamsView();
      });
    });

    $$('[data-exam-filter]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        examFilter = btn.dataset.examFilter;
        renderExamsView();
      });
    });

    $$('[data-start-exam]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.lessonStart();
        const exam = (window.DUO_EXAMS || []).find(e => e.id === btn.dataset.startExam);
        if (exam) startExamSession(exam);
      });
    });
  }

  // =========================================================================
  // TAB 3: PRACTICE HUB (Ripassa Errori + Blitz Formule + Atlante Formule)
  // =========================================================================
  function getFilteredAtlasFormulas() {
    const st = window.DuoState.get();
    const now = Date.now();
    const mistakeIds = new Set((st.mistakes || []).map(m => m.formulaId).filter(Boolean));
    const q = atlasSearch.trim().toLowerCase();

    return getAllFormulas().filter(f => {
      if (atlasUnitFilter !== 0 && f.unitId !== atlasUnitFilter) return false;
      const m = st.formulaMastery[f.id] || { level: 0, seen: 0, nextReviewAt: 0 };
      if (atlasStatusFilter === 'due') {
        const isDue = m.seen > 0 ? (!m.nextReviewAt || m.nextReviewAt <= now) : window.DuoState.isUnitUnlocked(f.unitId);
        if (!isDue) return false;
      } else if (atlasStatusFilter === 'mistakes') {
        if (!mistakeIds.has(f.id) && (m.wrong || 0) === 0) return false;
      } else if (atlasStatusFilter === 'mastered') {
        if (m.level < 3) return false;
      }
      if (q) {
        const hay = [
          f.name, f.meaning, f.latex, f.examTag, f.unitTitle, `u${f.unitId}`, `unità ${f.unitId}`,
          f.anatomy && f.anatomy.sourceRef,
          ...(f.anatomy && f.anatomy.symbols ? f.anatomy.symbols.map(s => `${s.sym} ${s.desc}`) : [])
        ].filter(Boolean).join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderAtlasListOnly() {
    const container = $('#atlas-list-container');
    const countEl = $('#atlas-count-label');
    if (!container) return;
    const st = window.DuoState.get();
    const now = Date.now();
    const list = getFilteredAtlasFormulas();
    if (countEl) countEl.textContent = String(list.length);

    container.classList.toggle('atlas-blurred', atlasBlurMode);

    if (list.length === 0) {
      container.innerHTML = `
        <div class="card" style="text-align:center;padding:24px;">
          <div style="margin-bottom:8px;">${window.DuoMascot.render({ mood: 'thinking', size: 64 })}</div>
          <div style="font-weight:900;color:var(--text-strong);">Nessuna formula trovata</div>
          <div style="font-size:13px;font-weight:700;color:var(--text-muted);margin-top:4px;">Prova a cambiare filtro o parola chiave.</div>
        </div>`;
      return;
    }

    container.innerHTML = list.map(f => {
      const m = st.formulaMastery[f.id] || { level: 0, nextReviewAt: 0 };
      const dots = [1, 2, 3, 4].map(lvl =>
        `<span class="mastery-dot ${m.level >= lvl ? (m.level === 4 ? 'gold' : 'on') : ''}"></span>`
      ).join('');
      let srsLabel = 'Nuova';
      if (m.seen > 0) {
        if (!m.nextReviewAt || m.nextReviewAt <= now) srsLabel = 'Da ripassare';
        else {
          const days = Math.max(1, Math.round((m.nextReviewAt - now) / 86400000));
          srsLabel = `Tra ${days}g`;
        }
      }
      return `
        <div class="atlas-card">
          <div class="atlas-top">
            <div>
              <span style="font-size:11px;font-weight:900;color:var(--text-muted);text-transform:uppercase;">Unità ${f.unitId} · ${srsLabel}</span>
              <div style="font-weight:900;font-size:15px;color:var(--text-strong);">${f.name}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              ${f.examTag ? `<span class="ex-exam-tag">${f.examTag}</span>` : ''}
              <div class="mastery-dots" title="Padronanza ${m.level}/4">${dots}</div>
            </div>
          </div>
          <div class="formula-display-box atlas-formula-box" style="margin:6px 0;padding:10px;font-size:1rem;" data-atlas-blur-box="1">
            <span class="atlas-formula-inner">${katexHTML(f.latex, true)}</span>
            <span class="atlas-blur-hint">${ico('eye', 15)} Tocca per rivelare</span>
          </div>
          <div style="font-size:13px;font-weight:700;color:var(--text-muted);">${f.meaning}</div>
          ${renderAnatomyBlock(f, { open: false, showExamLinks: true })}
        </div>`;
    }).join('');

    renderMath(container);
    bindExamJumpLinks(container);

    $$('[data-atlas-blur-box]', container).forEach(box => {
      box.addEventListener('click', () => {
        if (!atlasBlurMode) return;
        window.DuoAudio.tap();
        box.classList.toggle('is-revealed');
      });
    });
  }

  function renderPracticeView() {
    removePathFab();
    const view = $('#main-view');
    const st = window.DuoState.get();
    const formulas = getAllFormulas();
    const dueList = window.DuoState.getDueFormulas(formulas);
    const hasMistakes = st.mistakes.length > 0;

    view.innerHTML = `
      <div class="section-header">
        <h1 class="section-title">${ico('practice', 28)} Centro Ripasso & Atlante Formule</h1>
        <p class="section-desc">Spaced Repetition SM-2, modalità Foglio Bianco (Active Recall puro) e Atlante completo di tutte le ${formulas.length} formule del corso.</p>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(185px, 1fr));gap:12px;margin-bottom:22px;">
        <div class="card" style="display:flex;flex-direction:column;gap:10px;">
          <div style="color:var(--blue);">${ico('doc', 30)}</div>
          <div style="font-weight:900;font-size:16px;color:var(--text-strong);">Foglio Bianco (${dueList.length} oggi)</div>
          <div style="font-size:13px;font-weight:700;color:var(--text-muted);flex:1;">
            Active Recall SM-2 con lavagna a mano opzionale: richiama la formula e valuta la tua memoria.
          </div>
          <button class="btn btn-blue btn-sm" id="btn-practice-recall">Avvia Active Recall</button>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:10px;">
          <div style="color:${hasMistakes ? 'var(--red)' : 'var(--green)'};">${ico(hasMistakes ? 'repeat' : 'check', 30)}</div>
          <div style="font-weight:900;font-size:16px;color:var(--text-strong);">${hasMistakes ? `Ripassa Errori (${st.mistakes.length})` : 'Zero Errori in Coda'}</div>
          <div style="font-size:13px;font-weight:700;color:var(--text-muted);flex:1;">
            ${hasMistakes ? 'Ripropone in salsa diversa le formule dove hai esitato.' : 'Nessun errore pendente! Puoi fare un mix rapido di consolidamento.'}
          </div>
          <button class="btn ${hasMistakes ? 'btn-danger' : 'btn-outline'} btn-sm" id="btn-practice-mistakes">
            ${hasMistakes ? 'Ripassa ora' : 'Mix Formule Base'}
          </button>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:10px;">
          <div style="color:var(--purple);">${ico('bolt', 30)}</div>
          <div style="font-weight:900;font-size:16px;color:var(--text-strong);">Blitz Formule</div>
          <div style="font-size:13px;font-weight:700;color:var(--text-muted);flex:1;">
            8 sfide rapide con distrattori simili sulle formule più deboli di tutto il corso.
          </div>
          <button class="btn btn-purple btn-sm" id="btn-practice-blitz">Avvia Blitz</button>
        </div>
      </div>

      <div class="atlas-header-row">
        <h3 style="font-weight:900;margin:0;display:flex;align-items:center;gap:8px;">
          ${ico('sigma', 20)} Atlante Formule (<span id="atlas-count-label">${formulas.length}</span>)
        </h3>
        <button class="atlas-blur-toggle ${atlasBlurMode ? 'active' : ''}" id="btn-atlas-blur" type="button">
          ${ico(atlasBlurMode ? 'eyeOff' : 'eye', 16)}
          <span>${atlasBlurMode ? 'Mostra tutte' : 'Oscura formule'}</span>
        </button>
      </div>

      <div class="atlas-search-wrap">
        <span class="atlas-search-ico">${ico('search', 17)}</span>
        <input
          type="search"
          id="atlas-search-input"
          class="atlas-search-input"
          placeholder="Cerca formula, simbolo o esame (es. ROC, SVM, KKT, T04)..."
          value="${atlasSearch.replace(/"/g, '&quot;')}"
          autocomplete="off"
        />
      </div>

      <div class="atlas-filter-bar" style="padding-bottom:6px;">
        <button class="atlas-filter-pill ${atlasStatusFilter === 'all' ? 'active' : ''}" data-atlas-status="all">Tutti gli stati</button>
        <button class="atlas-filter-pill ${atlasStatusFilter === 'due' ? 'active' : ''}" data-atlas-status="due">Da ripassare</button>
        <button class="atlas-filter-pill ${atlasStatusFilter === 'mistakes' ? 'active' : ''}" data-atlas-status="mistakes">Errori</button>
        <button class="atlas-filter-pill ${atlasStatusFilter === 'mastered' ? 'active' : ''}" data-atlas-status="mastered">Padroneggiate</button>
      </div>

      <div class="atlas-filter-bar">
        <button class="atlas-filter-pill ${atlasUnitFilter === 0 ? 'active' : ''}" data-atlas-unit="0">Tutte (${formulas.length})</button>
        ${(window.DUO_UNITS || []).map(u => `
          <button class="atlas-filter-pill ${atlasUnitFilter === u.id ? 'active' : ''}" data-atlas-unit="${u.id}">U${u.id}</button>
        `).join('')}
      </div>

      <div id="atlas-list-container"></div>`;

    renderAtlasListOnly();

    const searchInput = $('#atlas-search-input', view);
    searchInput.addEventListener('input', e => {
      atlasSearch = e.target.value;
      renderAtlasListOnly();
    });

    $('#btn-atlas-blur', view).addEventListener('click', () => {
      window.DuoAudio.tap();
      atlasBlurMode = !atlasBlurMode;
      const btn = $('#btn-atlas-blur', view);
      btn.classList.toggle('active', atlasBlurMode);
      btn.innerHTML = `${ico(atlasBlurMode ? 'eyeOff' : 'eye', 16)} <span>${atlasBlurMode ? 'Mostra tutte' : 'Oscura formule'}</span>`;
      const listEl = $('#atlas-list-container', view);
      if (listEl) {
        listEl.classList.toggle('atlas-blurred', atlasBlurMode);
        if (!atlasBlurMode) $$('.is-revealed', listEl).forEach(el => el.classList.remove('is-revealed'));
      }
    });

    $$('[data-atlas-status]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        atlasStatusFilter = btn.dataset.atlasStatus;
        $$('[data-atlas-status]', view).forEach(b => b.classList.toggle('active', b === btn));
        renderAtlasListOnly();
      });
    });

    $$('[data-atlas-unit]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        atlasUnitFilter = Number(btn.dataset.atlasUnit);
        $$('[data-atlas-unit]', view).forEach(b => b.classList.toggle('active', b === btn));
        renderAtlasListOnly();
      });
    });

    $('#btn-practice-recall', view).addEventListener('click', () => {
      window.DuoAudio.lessonStart();
      startActiveRecallSession();
    });
    $('#btn-practice-mistakes', view).addEventListener('click', () => {
      window.DuoAudio.lessonStart();
      startPracticeSession('mistakes');
    });
    $('#btn-practice-blitz', view).addEventListener('click', () => {
      window.DuoAudio.lessonStart();
      startPracticeSession('blitz');
    });
  }

  // =========================================================================
  // TAB 4: SHOP (Zero XP Potions! Only Streak Freeze + Grad Skins/Accessories)
  // =========================================================================
  function renderNewAchievementsCard(badges) {
    if (!badges || badges.length === 0) return '';
    return `
      <div class="achievement-unlock-banner">
        <div class="achievement-unlock-head">${ico('medal', 20)} Medaglia Sbloccata! (+${badges.length * 20} Gemme)</div>
        <div class="achievement-unlock-list">
          ${badges.map(b => `
            <div class="achievement-unlock-row">
              <span class="achievement-unlock-ico">${ico(b.icon || 'medal', 22)}</span>
              <div>
                <div style="font-weight:900;font-size:14px;color:var(--text-strong);">${b.name}</div>
                <div style="font-size:12.5px;font-weight:700;color:var(--text-muted);">${b.desc}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderShopView() {
    removePathFab();
    const view = $('#main-view');
    const st = window.DuoState.get();
    const items = window.DUO_SHOP_ITEMS || [];
    const activeSkin = shopPreview.skin || st.equipped.skin;
    const activeAcc = shopPreview.accessory !== null ? shopPreview.accessory : st.equipped.accessory;
    const isPreviewing = !!(shopPreview.skin || shopPreview.accessory !== null);
    const previewItem = isPreviewing
      ? items.find(i => (shopPreview.skin && i.value === shopPreview.skin) || (shopPreview.accessory && i.value === shopPreview.accessory))
      : null;

    const renderGroup = (title, cat) => {
      const group = items.filter(i => i.category === cat);
      return `
        <h3 style="font-weight:900;margin:18px 0 12px;">${title}</h3>
        <div class="shop-grid">
          ${group.map(item => {
            const owned = item.category !== 'utility' && st.ownedItems.includes(item.id);
            const equipped = (item.category === 'skin' && st.equipped.skin === item.value) ||
              (item.category === 'accessory' && st.equipped.accessory === item.value);
            const isBeingPreviewed = (item.category === 'skin' && shopPreview.skin === item.value) ||
              (item.category === 'accessory' && shopPreview.accessory === item.value);
            const preview = item.category === 'skin'
              ? window.DuoMascot.render({ mood: 'happy', skin: item.value, size: 70 })
              : item.category === 'accessory'
                ? window.DuoMascot.render({ mood: 'idle', accessory: item.value, size: 70 })
                : `<div style="height:70px;display:flex;align-items:center;justify-content:center;">${ico(item.icon || 'freeze', 48)}</div>`;

            let btnHtml = '';
            if (owned) {
              btnHtml = `<button class="btn ${equipped ? 'btn-primary' : 'btn-outline'} btn-sm btn-block" data-equip-cat="${item.category}" data-equip-val="${item.value}">${equipped ? `${ico('check', 15)} Indossato` : 'Indossa'}</button>`;
            } else {
              btnHtml = `
                <div style="display:flex;gap:6px;width:100%;">
                  ${item.category !== 'utility' ? `<button class="btn btn-outline btn-sm" style="padding:9px 10px;" data-preview-cat="${item.category}" data-preview-val="${item.value}" title="Prova su Grad">${ico('eye', 15)}</button>` : ''}
                  <button class="btn btn-blue btn-sm" style="flex:1;" data-buy-item="${item.id}" ${st.gems < item.price ? 'disabled' : ''}>${ico('gem', 16)} ${item.price}</button>
                </div>`;
            }
            return `
              <div class="shop-item ${equipped ? 'equipped' : ''} ${isBeingPreviewed ? 'previewing' : ''}">
                ${preview}
                <div class="shop-item-name">${item.name}</div>
                <div class="shop-item-desc">${item.desc}</div>
                ${btnHtml}
              </div>`;
          }).join('')}
        </div>`;
    };

    view.innerHTML = `
      <div class="section-header">
        <h1 class="section-title">${ico('shop', 28)} Negozio di Grad</h1>
        <p class="section-desc" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>Spendi le tue</span>
          <strong style="display:inline-flex;align-items:center;gap:4px;color:var(--blue);">${ico('gem', 16)} ${st.gems} Gemme</strong>
          <span>in Congela-Streak, accessori e skin per Grad (tocca l’occhio per provarli prima).</span>
        </p>
      </div>

      <div class="card shop-hero-card ${isPreviewing ? 'previewing' : ''}">
        <div>${window.DuoMascot.render({ mood: 'happy', skin: activeSkin, accessory: activeAcc, size: 96 })}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="font-weight:900;font-size:17px;color:var(--text-strong);">${isPreviewing && previewItem ? `Anteprima: ${previewItem.name}` : 'Look attuale di Grad'}</div>
            ${isPreviewing ? `<span class="ex-exam-tag">Anteprima</span>` : ''}
          </div>
          <div style="font-size:13.5px;font-weight:700;color:var(--text-muted);margin:4px 0 10px;display:flex;align-items:center;gap:5px;">
            Congela-Streak disponibili: ${ico('freeze', 16)} <strong>${st.streakFreezes}/3</strong>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${isPreviewing && previewItem ? `
              <button class="btn btn-blue btn-sm" data-buy-item="${previewItem.id}" ${st.gems < previewItem.price ? 'disabled' : ''}>
                Acquista (${ico('gem', 15)} ${previewItem.price})
              </button>
              <button class="btn btn-outline btn-sm" id="btn-clear-preview">Chiudi anteprima</button>` : ''}
            ${!isPreviewing && st.equipped.skin !== 'classic' ? `<button class="btn btn-outline btn-sm" id="btn-classic-skin">Torna a Gatto Classico</button>` : ''}
          </div>
        </div>
      </div>

      ${renderGroup('Protezione Streak', 'utility')}
      ${renderGroup('Accessori per Grad', 'accessory')}
      ${renderGroup('Skin di Grad', 'skin')}
    `;

    $$('[data-preview-cat]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        const cat = btn.dataset.previewCat;
        const val = btn.dataset.previewVal;
        if (cat === 'skin') {
          shopPreview.skin = shopPreview.skin === val ? null : val;
        } else if (cat === 'accessory') {
          shopPreview.accessory = shopPreview.accessory === val ? null : val;
        }
        renderShopView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const clearPrevBtn = $('#btn-clear-preview', view);
    if (clearPrevBtn) {
      clearPrevBtn.addEventListener('click', () => {
        window.DuoAudio.tap();
        shopPreview = { skin: null, accessory: null };
        renderShopView();
      });
    }

    $$('[data-buy-item]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        const res = window.DuoState.buyItem(btn.dataset.buyItem);
        if (res.ok) {
          shopPreview = { skin: null, accessory: null };
          const unlockedBadges = window.DuoState.consumeNewAchievements();
          if (unlockedBadges.length > 0) {
            window.DuoAudio.badge();
            showToast(`Medaglia sbloccata: ${unlockedBadges[0].name} (+20 Gemme)!`);
          } else {
            window.DuoAudio.buy();
            showToast(res.msg);
          }
          burstConfetti(22);
          renderAll();
        } else {
          window.DuoAudio.wrong();
          showToast(res.msg);
        }
      });
    });

    $$('[data-equip-cat]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        shopPreview = { skin: null, accessory: null };
        window.DuoState.equipItem(btn.dataset.equipCat, btn.dataset.equipVal);
        renderAll();
      });
    });

    const classicBtn = $('#btn-classic-skin', view);
    if (classicBtn) {
      classicBtn.addEventListener('click', () => {
        window.DuoAudio.tap();
        shopPreview = { skin: null, accessory: null };
        window.DuoState.equipItem('skin', 'classic');
        renderAll();
      });
    }
  }

  // =========================================================================
  // TAB 5: PROFILE, ACHIEVEMENTS & LOCAL JSON BACKUP / SETTINGS
  // =========================================================================
  function renderWeekStreakStrip(studyDays) {
    const daySet = new Set(studyDays || []);
    const letters = ['D', 'L', 'M', 'M', 'G', 'V', 'S'];
    const days = [];
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date();
      d.setDate(d.getDate() - offset);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      days.push({
        iso,
        letter: letters[d.getDay()],
        done: daySet.has(iso),
        isToday: offset === 0
      });
    }
    return `
      <div class="week-streak-strip">
        ${days.map(d => `
          <div class="week-day-col ${d.isToday ? 'today' : ''}">
            <span class="week-day-label">${d.letter}</span>
            <span class="week-day-dot ${d.done ? 'done' : ''}">
              ${d.done ? ico('check', 15) : ''}
            </span>
          </div>`).join('')}
      </div>`;
  }

  function renderProfileView() {
    removePathFab();
    const view = $('#main-view');
    const st = window.DuoState.get();
    const acc = st.totalAnswered > 0 ? Math.round((st.totalCorrect / st.totalAnswered) * 100) : 0;
    const mastered = Object.values(st.formulaMastery).filter(m => m.level >= 3).length;
    const totalFormulas = getAllFormulas().length;
    const readiness = window.DuoState.getExamReadiness(getAllFormulas(), window.DUO_EXAMS || []);
    const ringColor = readiness.score >= 75 ? 'var(--green)' : (readiness.score >= 40 ? 'var(--orange)' : 'var(--blue)');
    const unitsById = Object.fromEntries((window.DUO_UNITS || []).map(u => [u.id, u]));

    view.innerHTML = `
      <div class="section-header">
        <h1 class="section-title">${ico('profile', 28)} Profilo & Prontezza d’Esame</h1>
        <p class="section-desc">Statistiche, mappa completa delle 13 unità, costanza settimanale, medaglie e backup locale JSON.</p>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="readiness-bar-wrap">
          <div class="readiness-ring" style="background:conic-gradient(${ringColor} ${readiness.score * 3.6}deg, var(--border) 0deg);">
            <div class="readiness-ring-inner">${readiness.score}%</div>
          </div>
          <div style="flex:1;">
            <div style="font-family:var(--font-display);font-size:20px;font-weight:700;color:var(--text-strong);">Indice Prontezza Esame (654AA)</div>
            <div style="font-size:13.5px;font-weight:700;color:var(--text-muted);margin-top:3px;">
              Padronanza formule: <strong>${readiness.formulaPct}%</strong> (${mastered}/${totalFormulas}) · Simulazioni superate: <strong>${readiness.passedExams}/${readiness.totalExams}</strong>
            </div>
          </div>
        </div>
        <div style="margin-top:14px;padding-top:12px;border-top:2px solid var(--border);">
          <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:var(--text-muted);margin-bottom:8px;">3 Unità più deboli da rafforzare</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${readiness.weakestUnits.map(wu => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13.5px;font-weight:800;">
                <span>Unità ${wu.unitId}: ${wu.unitTitle} <span style="color:var(--text-muted);">(${wu.pct}%)</span></span>
                <button class="btn btn-outline btn-sm" data-train-weak="${wu.unitId}" style="padding:6px 11px;">Allena</button>
              </div>`).join('')}
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-title" style="margin-bottom:10px;">
          <span style="display:inline-flex;align-items:center;gap:7px;">${ico('flame', 19)} Ultimi 7 giorni</span>
          <span style="font-size:12.5px;font-weight:800;color:var(--orange);">Record: ${st.bestStreak || st.streak} gg</span>
        </div>
        ${renderWeekStreakStrip(st.studyDays)}
      </div>

      <div class="card" style="display:flex;align-items:center;gap:18px;margin-bottom:18px;">
        <div>${window.DuoMascot.render({ mood: 'happy', size: 92 })}</div>
        <div style="flex:1;">
          <div style="font-family:var(--font-display);font-size:22px;font-weight:700;color:var(--text-strong);">Studente ML (654AA)</div>
          <div style="font-size:14px;font-weight:700;color:var(--text-muted);margin-top:4px;">
            Lezioni completate: <strong>${st.lessonsCompleted}</strong> · Accuratezza: <strong>${acc}%</strong><br/>
            Combo record: <strong>${st.bestCombo}x</strong> · Formule padroneggiate: <strong>${mastered}/${totalFormulas}</strong>
          </div>
        </div>
      </div>

      <div class="summary-stats" style="margin-bottom:22px;">
        <div class="summary-box">
          <div class="summary-box-label">Streak</div>
          <div class="summary-box-val" style="color:var(--orange);display:flex;align-items:center;justify-content:center;gap:6px;">${ico('flame', 22)} ${st.streak}</div>
        </div>
        <div class="summary-box">
          <div class="summary-box-label">XP Totali</div>
          <div class="summary-box-val xp-val-text" style="display:flex;align-items:center;justify-content:center;gap:6px;">${ico('bolt', 22)} ${st.xp}</div>
        </div>
        <div class="summary-box">
          <div class="summary-box-label">Gemme</div>
          <div class="summary-box-val" style="color:var(--blue);display:flex;align-items:center;justify-content:center;gap:6px;">${ico('gem', 22)} ${st.gems}</div>
        </div>
      </div>

      <div class="card" style="margin-bottom:22px;">
        <div class="card-title">
          <span>Panoramica 13 Unità</span>
          <span style="font-size:12px;color:var(--text-muted);font-weight:800;">Padronanza formule</span>
        </div>
        <div class="unit-matrix-list">
          ${(readiness.allUnits || []).map(u => {
            const meta = unitsById[u.unitId];
            const barColor = meta ? meta.color : 'var(--green)';
            return `
              <div class="unit-matrix-row">
                <div class="unit-matrix-head">
                  <span class="unit-matrix-name"><strong>U${u.unitId}</strong> · ${u.unitTitle}</span>
                  <span class="unit-matrix-pct">${u.mastered}/${u.count} · <strong>${u.pct}%</strong></span>
                </div>
                <div class="unit-matrix-bar-wrap">
                  <div class="unit-matrix-bar">
                    <div class="unit-matrix-bar-fill" style="width:${u.pct}%;background:${barColor};"></div>
                  </div>
                  <button class="unit-matrix-btn" data-train-weak="${u.unitId}">Allena</button>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>

      <h3 style="font-weight:900;margin:0 0 12px;">Medaglie (${st.achievements.length}/${window.DUO_ACHIEVEMENTS.length})</h3>
      <div class="badge-grid" style="margin-bottom:26px;">
        ${window.DUO_ACHIEVEMENTS.map(a => {
          const ok = st.achievements.includes(a.id);
          return `
            <div class="badge-card ${ok ? 'unlocked' : ''}">
              <div class="badge-icon-wrap" style="color:var(--orange);">${ico(a.icon || 'medal', 28)}</div>
              <div class="badge-name">${a.name}</div>
              <div class="badge-desc">${a.desc}</div>
            </div>`;
        }).join('')}
      </div>

      <div class="card">
        <div class="card-title"><span style="display:inline-flex;align-items:center;gap:8px;">${ico('settings', 19)} Impostazioni & Backup JSON</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button class="btn btn-outline btn-sm" id="prof-theme">
            ${ico(st.settings.theme === 'dark' ? 'sun' : 'moon', 17)}
            <span>${st.settings.theme === 'dark' ? 'Tema Chiaro' : 'Tema Scuro'}</span>
          </button>
          <button class="btn btn-outline btn-sm" id="prof-mute">
            ${ico(st.settings.muted ? 'volumeOn' : 'volumeOff', 17)}
            <span>${st.settings.muted ? 'Attiva Suoni' : 'Silenzia Suoni'}</span>
          </button>
          <button class="btn btn-blue btn-sm" id="prof-export">${ico('download', 17)} Esporta Progressi (.json)</button>
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            ${ico('upload', 17)} Importa JSON
            <input type="file" accept="application/json" id="prof-import" class="hidden" />
          </label>
          <button class="btn btn-outline btn-sm" id="prof-update">${ico('repeat', 17)} Aggiorna App</button>
          <button class="btn btn-danger btn-sm" id="prof-reset">${ico('trash', 17)} Azzera Progressi</button>
        </div>
        <p style="font-size:12.5px;color:var(--text-muted);font-weight:700;margin:12px 0 0;">
          Suggerimento iPhone: apri questo sito in Safari, tocca Condividi → "Aggiungi a schermata Home" per usarlo a tutto schermo anche offline.
        </p>
      </div>`;

    $$('[data-train-weak]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        const uid = Number(btn.dataset.trainWeak);
        const u = getUnitById(uid);
        const revIdx = u && u.stages ? u.stages.findIndex(st => st.kind === 'review') : 0;
        startStageLesson(uid, revIdx >= 0 ? revIdx : 0, 0, false);
      });
    });

    $('#prof-theme', view).addEventListener('click', toggleTheme);
    $('#prof-mute', view).addEventListener('click', toggleMute);

    $('#prof-export', view).addEventListener('click', () => {
      const blob = new Blob([window.DuoState.exportJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `duoml-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup JSON scaricato!');
    });

    $('#prof-import', view).addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.DuoState.importJSON(reader.result);
          applySettings();
          showToast('Progressi importati con successo!');
          renderAll();
        } catch (err) {
          window.DuoAudio.wrong();
          showToast('Errore: file JSON non valido.');
        }
      };
      reader.readAsText(file);
    });

    $('#prof-update', view).addEventListener('click', async () => {
      window.DuoAudio.tap();
      showToast('Controllo aggiornamenti (progressi al sicuro)...');
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.filter(k => k.startsWith('duoml-app') || k.startsWith('duoml-cache')).map(k => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg) await reg.update();
        }
      } catch (e) {}
      window.location.reload();
    });

    $('#prof-reset', view).addEventListener('click', () => {
      window.DuoAudio.tap();
      openConfirmDialog({
        title: 'Azzerare tutti i progressi?',
        message: 'Perderai XP, streak, gemme, padronanza delle formule e simulazioni locali. Esporta prima un backup JSON se vuoi conservarli.',
        cancelLabel: 'Annulla',
        confirmLabel: 'Azzera tutto',
        mood: 'oops',
        danger: true,
        onConfirm: () => {
          window.DuoState.resetAll();
          applySettings();
          showToast('Progressi azzerati.');
          renderAll();
        }
      });
    });
  }

  // =========================================================================
  // INTERACTIVE LESSON / EXAM / SKIP / PRACTICE PLAYER
  // =========================================================================
  function startStageLesson(unitId, stageIdx, stepIdx = 0, isLegendary = false) {
    const unit = getUnitById(unitId);
    const stage = unit && unit.stages ? unit.stages[stageIdx] : null;
    const queue = window.DuoExercises.buildStageLesson(unitId, stageIdx, stepIdx, { isLegendary });
    launchSession({
      mode: isLegendary ? 'legendary' : 'unit',
      unitId,
      stageIdx,
      stepIdx,
      stage,
      isLegendary,
      queue,
      totalInitial: queue.length
    });
  }

  function startUnitLesson(unitId, nodeIndex, isLegendary) {
    startStageLesson(unitId, nodeIndex, 0, isLegendary);
  }

  function startSkipTest(unitId) {
    const queue = window.DuoExercises.buildSkipTest(unitId);
    launchSession({
      mode: 'skip',
      unitId,
      queue,
      totalInitial: queue.length
    });
  }

  function startPracticeSession(practiceMode) {
    const queue = window.DuoExercises.buildPracticeLesson(practiceMode);
    launchSession({
      mode: 'practice',
      practiceMode,
      queue,
      totalInitial: queue.length
    });
  }

  function initScratchpadCanvas(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width || 320));
    const h = Math.max(130, Math.round(rect.height || 150));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.6;

    const getStrokeColor = () => document.documentElement.getAttribute('data-theme') === 'dark' ? '#e5eff5' : '#1f1f1f';
    let drawing = false;
    let lastPt = null;

    const getPt = e => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      lastPt = getPt(e);
      ctx.strokeStyle = getStrokeColor();
      ctx.fillStyle = getStrokeColor();
      ctx.beginPath();
      ctx.arc(lastPt.x, lastPt.y, 1.3, 0, Math.PI * 2);
      ctx.fill();
    });

    canvas.addEventListener('pointermove', e => {
      if (!drawing || !lastPt) return;
      e.preventDefault();
      const pt = getPt(e);
      ctx.strokeStyle = getStrokeColor();
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      lastPt = pt;
    });

    const stopDraw = () => { drawing = false; lastPt = null; };
    canvas.addEventListener('pointerup', stopDraw);
    canvas.addEventListener('pointercancel', stopDraw);
  }

  function startActiveRecallSession() {
    const deck = window.DuoExercises.buildActiveRecallDeck(true);
    activeSession = {
      mode: 'recall',
      deck,
      idx: 0,
      revealed: false,
      scratchOpen: false,
      ratings: { 0: 0, 1: 0, 2: 0 },
      correctCount: 0,
      wrongCount: 0,
      combo: 0,
      maxCombo: 0,
      lastPct: 0
    };
    $('#lesson-overlay').classList.remove('hidden');
    lockBodyScroll();
    renderRecallCard();
  }

  function revealRecallAnswer() {
    const ov = $('#lesson-overlay');
    const s = activeSession;
    if (!s || s.mode !== 'recall' || s.revealed) return;
    const f = s.deck[s.idx];
    if (!f) return;
    window.DuoAudio.reveal();
    s.revealed = true;

    const pct = Math.min(100, Math.round(((s.idx + 0.5) / Math.max(1, s.deck.length)) * 100));
    s.lastPct = pct;
    const pf = $('#lesson-progress-fill', ov);
    if (pf) pf.style.width = `${pct}%`;

    const mascotSlot = $('#recall-mascot-slot', ov);
    if (mascotSlot) mascotSlot.innerHTML = window.DuoMascot.render({ mood: 'happy', size: 74 });

    const revealWrap = $('#recall-action-slot', ov);
    if (revealWrap) {
      revealWrap.innerHTML = `
        <div class="recall-answer-box">
          <div class="formula-display-box" style="margin:0 0 10px;">${katexHTML(f.latex, true)}</div>
          ${f.notationHint ? `<div style="font-size:13px;font-weight:800;color:var(--blue-dark);margin-bottom:6px;">${f.notationHint}</div>` : ''}
          ${renderAnatomyBlock(f, { open: false, showExamLinks: false })}
        </div>`;
      renderMath(revealWrap);
    }

    const footerInner = $('.lesson-footer-inner', ov);
    const footerEl = $('.lesson-footer', ov);
    if (footerInner && footerEl) {
      footerEl.classList.add('footer-slide-up');
      footerInner.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;">
          <button class="btn btn-danger btn-sm" data-recall-q="0">Dimenticata (Oggi)</button>
          <button class="btn btn-gold btn-sm" data-recall-q="1">Quasi (1g)</button>
          <button class="btn btn-primary btn-sm" data-recall-q="2">Perfetta (SM-2)</button>
        </div>`;
      bindRecallRatingButtons(ov, f);
    }
  }

  function bindRecallRatingButtons(ov, f) {
    const s = activeSession;
    $$('[data-recall-q]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        const q = Number(btn.dataset.recallQ);
        const days = window.DuoState.recordRecall(f.id, q);
        s.ratings[q] += 1;
        if (q === 0) {
          s.wrongCount += 1;
          s.combo = 0;
          window.DuoAudio.wrong();
          if (s.deck.length < 16) s.deck.push(f);
        } else {
          s.correctCount += 1;
          s.combo += 1;
          window.DuoAudio.correct(s.combo);
          spawnXpFloat(q === 2 ? '+15 XP' : '+8 XP');
          showToast(q === 2 ? `Prossimo ripasso tra ${days} giorni` : 'Prossimo ripasso domani');
        }
        s.idx += 1;
        s.revealed = false;
        renderRecallCard();
      });
    });
  }

  function renderRecallCard() {
    const ov = $('#lesson-overlay');
    const s = activeSession;
    if (!s || s.mode !== 'recall') return;
    if (s.idx >= s.deck.length) {
      renderRecallSummary();
      return;
    }

    const f = s.deck[s.idx];
    const prevPct = s.lastPct || 0;
    const pct = Math.min(100, Math.round((s.idx / Math.max(1, s.deck.length)) * 100));
    s.lastPct = pct;

    ov.innerHTML = `
      <div class="lesson-header">
        <button class="close-btn" id="btn-exit-recall" aria-label="Chiudi">${ico('cross', 22)}</button>
        <div class="progress-track">
          <div class="progress-fill" id="lesson-progress-fill" style="width:${prevPct}%"></div>
        </div>
        <span class="lesson-step-pill">${s.idx + 1}/${s.deck.length}</span>
      </div>

      <div class="lesson-body ex-stage-enter">
        <div class="ex-badge-row">
          <span class="ex-type-badge">Foglio Bianco · Active Recall SM-2</span>
          <span class="ex-exam-tag">Unità ${f.unitId}${f.examTag ? ` · ${f.examTag}` : ''}</span>
        </div>

        <div class="recall-card">
          <div id="recall-mascot-slot" style="margin-bottom:10px;display:flex;justify-content:center;">${window.DuoMascot.render({ mood: 'thinking', size: 74 })}</div>
          <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:var(--text-muted);letter-spacing:0.6px;">
            Ricostruisci a memoria (o scrivi nella lavagna):
          </div>
          <h2 style="font-family:var(--font-display);font-size:23px;margin:8px 0 6px;color:var(--text-strong);">${f.name}</h2>
          <p style="margin:0;font-size:14px;font-weight:700;color:var(--text-muted);">${f.meaning}</p>

          <div class="scratchpad-controls">
            <button class="btn btn-outline btn-sm" id="btn-toggle-scratch" type="button">
              ${ico('pen', 15)} <span>${s.scratchOpen ? 'Nascondi lavagna' : 'Lavagna a mano'}</span>
            </button>
            <button class="btn btn-outline btn-sm ${s.scratchOpen ? '' : 'hidden'}" id="btn-clear-scratch" type="button">
              ${ico('trash', 14)} Cancella
            </button>
          </div>

          <div class="scratchpad-wrap ${s.scratchOpen ? '' : 'hidden'}" id="scratchpad-wrap">
            <canvas class="scratchpad-canvas" id="scratchpad-canvas"></canvas>
            <span class="scratchpad-watermark">Scrivi qui col dito o Apple Pencil</span>
          </div>

          <div id="recall-action-slot" style="margin-top:18px;">
            <button class="btn btn-blue" id="btn-reveal-recall" style="min-width:210px;">Mostra Formula</button>
          </div>
        </div>
      </div>

      <div class="lesson-footer">
        <div class="lesson-footer-inner" style="justify-content:center;">
          <span style="font-size:13.5px;font-weight:800;color:var(--text-muted);">Richiama la formula prima di rivelarla per massimizzare la memoria (Spazio/Invio).</span>
        </div>
      </div>`;

    renderMath(ov);
    requestAnimationFrame(() => {
      const pf = $('#lesson-progress-fill', ov);
      if (pf) pf.style.width = `${pct}%`;
      if (s.scratchOpen) initScratchpadCanvas($('#scratchpad-canvas', ov));
    });

    $('#btn-exit-recall', ov).addEventListener('click', () => {
      window.DuoAudio.tap();
      openConfirmDialog({
        title: 'Uscire dal Foglio Bianco?',
        message: 'Le formule che hai già valutato sono già salvate nel tuo piano SM-2.',
        cancelLabel: 'Continua a ripassare',
        confirmLabel: 'Esci',
        mood: 'thinking',
        danger: true,
        onConfirm: closeSession
      });
    });

    $('#btn-toggle-scratch', ov).addEventListener('click', () => {
      window.DuoAudio.tap();
      s.scratchOpen = !s.scratchOpen;
      const wrap = $('#scratchpad-wrap', ov);
      const clearBtn = $('#btn-clear-scratch', ov);
      const togBtn = $('#btn-toggle-scratch', ov);
      if (wrap) wrap.classList.toggle('hidden', !s.scratchOpen);
      if (clearBtn) clearBtn.classList.toggle('hidden', !s.scratchOpen);
      if (togBtn) togBtn.innerHTML = `${ico('pen', 15)} <span>${s.scratchOpen ? 'Nascondi lavagna' : 'Lavagna a mano'}</span>`;
      if (s.scratchOpen) {
        const cvs = $('#scratchpad-canvas', ov);
        if (cvs && !cvs.dataset.ready) {
          cvs.dataset.ready = '1';
          initScratchpadCanvas(cvs);
        }
      }
    });

    $('#btn-clear-scratch', ov).addEventListener('click', () => {
      window.DuoAudio.popBack();
      const cvs = $('#scratchpad-canvas', ov);
      if (cvs) {
        const ctx = cvs.getContext('2d');
        ctx.clearRect(0, 0, cvs.width, cvs.height);
      }
    });

    const revBtn = $('#btn-reveal-recall', ov);
    if (revBtn) revBtn.addEventListener('click', revealRecallAnswer);
  }

  function renderRecallSummary() {
    const ov = $('#lesson-overlay');
    const s = activeSession;
    const total = Math.max(1, s.correctCount + s.wrongCount);
    const acc = Math.round((s.correctCount / total) * 100);
    const xpGain = 20 + s.ratings[2] * 10 + s.ratings[1] * 5;
    const gemGain = 15;
    window.DuoState.addXP(xpGain);
    window.DuoState.addGems(gemGain);
    window.DuoState.touchStreak();
    const newBadges = window.DuoState.consumeNewAchievements();
    if (newBadges.length > 0) window.DuoAudio.badge();
    else window.DuoAudio.fanfare();
    burstConfetti(30);

    ov.innerHTML = `
      <div class="summary-screen">
        <div>${window.DuoMascot.render({ mood: 'happy', size: 124 })}</div>
        <h1 class="summary-title">Foglio Bianco Completato!</h1>
        <p style="margin:0;font-weight:700;color:var(--text-muted);font-size:15px;">
          Perfette: <strong>${s.ratings[2]}</strong> · Quasi: <strong>${s.ratings[1]}</strong> · Ripassate: <strong>${s.ratings[0]}</strong>
        </p>
        ${renderNewAchievementsCard(newBadges)}
        <div class="summary-stats">
          <div class="summary-box"><div class="summary-box-label">XP</div><div class="summary-box-val xp-val-text">+${xpGain}</div></div>
          <div class="summary-box"><div class="summary-box-label">Ritenzione</div><div class="summary-box-val" style="color:var(--green);">${acc}%</div></div>
          <div class="summary-box"><div class="summary-box-label">Gemme</div><div class="summary-box-val" style="color:var(--blue);display:flex;align-items:center;justify-content:center;gap:5px;">+${gemGain} ${ico('gem', 20)}</div></div>
        </div>
        <button class="btn btn-primary btn-block" id="btn-finish-recall">Continua</button>
      </div>`;
    $('#btn-finish-recall', ov).addEventListener('click', () => {
      window.DuoAudio.tap();
      closeSession();
    });
  }

  function startExamSession(exam) {
    const queue = window.DuoExercises.buildExamExercises(exam);
    launchSession({
      mode: 'exam',
      exam,
      timedMode: examTimedMode,
      timeLimitSec: 90 * 60,
      timeExpiredNotified: false,
      queue,
      totalInitial: queue.length,
      startTime: Date.now(),
      part1Correct: 0,
      part1Total: 0,
      part2Correct: 0,
      part2Total: 0,
      examBlockResults: {}
    });
  }

  function launchSession(config) {
    activeSession = {
      ...config,
      idx: 0,
      correctCount: 0,
      wrongCount: 0,
      combo: 0,
      maxCombo: 0,
      checked: false,
      lastCorrect: false,
      selectedOption: null,
      tfChoice: null,
      tfReason: null,
      builtIndices: [],
      matchSelectedLeft: null,
      matchSelectedRight: null,
      matchedIds: [],
      matchErrors: 0,
      lastRenderedIdx: -1,
      lastPct: 0
    };
    $('#lesson-overlay').classList.remove('hidden');
    lockBodyScroll();
    if (examTimerInterval) clearInterval(examTimerInterval);
    if (activeSession.mode === 'exam') {
      examTimerInterval = setInterval(updateExamTimer, 1000);
    }
    renderActiveExercise();
  }

  function updateExamTimer() {
    const el = $('#exam-timer');
    if (!el || !activeSession) return;
    const elapsed = Math.floor((Date.now() - activeSession.startTime) / 1000);
    if (activeSession.timedMode) {
      const rem = Math.max(0, (activeSession.timeLimitSec || 5400) - elapsed);
      const m = String(Math.floor(rem / 60)).padStart(2, '0');
      const s = String(rem % 60).padStart(2, '0');
      el.innerHTML = `${ico('clock', 15)} ${m}:${s}`;
      el.classList.toggle('timer-warn', rem <= 900 && rem > 300);
      el.classList.toggle('timer-crit', rem <= 300);
      if (rem === 0 && !activeSession.timeExpiredNotified) {
        activeSession.timeExpiredNotified = true;
        window.DuoAudio.wrong();
        showToast('Tempo 90 min scaduto! Puoi comunque completare e consegnare.');
      }
    } else {
      const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const s = String(elapsed % 60).padStart(2, '0');
      el.innerHTML = `${ico('clock', 15)} ${m}:${s}`;
    }
  }

  function closeSession() {
    if (examTimerInterval) { clearInterval(examTimerInterval); examTimerInterval = null; }
    activeSession = null;
    $('#lesson-overlay').classList.add('hidden');
    unlockBodyScroll();
    renderAll();
  }

  function resetExerciseInputs() {
    activeSession.checked = false;
    activeSession.lastCorrect = false;
    activeSession.selectedOption = null;
    activeSession.tfChoice = null;
    activeSession.tfReason = null;
    activeSession.builtIndices = [];
    activeSession.matchSelectedLeft = null;
    activeSession.matchSelectedRight = null;
    activeSession.matchedIds = [];
    activeSession.matchErrors = 0;
  }

  function computeCanCheck(s, ex) {
    if (s.checked) return false;
    if (ex.type === 'mcq' || ex.type === 'bug' || ex.type === 'cloze' || ex.type === 'plot') return s.selectedOption !== null;
    if (ex.type === 'build') return s.builtIndices.length > 0;
    if (ex.type === 'derive') return s.builtIndices.length === ex.targetOrder.length;
    if (ex.type === 'tf') return s.tfChoice !== null && s.tfReason !== null;
    return false;
  }

  function renderBuildAnswerZoneHtml(s, ex) {
    if (s.builtIndices.length === 0) {
      return `<div class="build-placeholder">Tocca i blocchi qui sotto nell’ordine esatto della formula</div>`;
    }
    return s.builtIndices.map((bankIdx, pos) => {
      let cls = 'in-answer';
      if (s.checked) {
        const isPosRight = pos < ex.targetTokens.length && ex.bankTokens[bankIdx] === ex.targetTokens[pos];
        cls = isPosRight ? 'token-ok' : 'token-bad';
      }
      return `
        <button class="token-chip ${cls}" data-remove-pos="${pos}" ${s.checked ? 'disabled' : ''}>
          ${katexHTML(ex.bankTokens[bankIdx])}
        </button>`;
    }).join('');
  }

  function renderDeriveOrderZoneHtml(s, ex) {
    if (s.builtIndices.length === 0) {
      return `<div class="build-placeholder">Tocca i passaggi qui sotto nell’ordine logico corretto (1 → ${ex.targetOrder.length})</div>`;
    }
    return s.builtIndices.map((bankIdx, pos) => {
      let cls = 'in-order';
      if (s.checked) {
        const isPosRight = pos < ex.targetOrder.length && ex.bankSteps[bankIdx] === ex.targetOrder[pos];
        cls = isPosRight ? 'step-ok' : 'step-bad';
      }
      return `
        <button class="derive-step-btn ${cls}" data-remove-pos="${pos}" ${s.checked ? 'disabled' : ''}>
          <span class="derive-step-num">${pos + 1}</span>
          <span>${ex.bankSteps[bankIdx]}</span>
        </button>`;
    }).join('');
  }

  function bindBuildRemoveButtons(ov, ex) {
    const s = activeSession;
    $$('[data-remove-pos]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        if (!s || s.checked) return;
        window.DuoAudio.popBack();
        s.builtIndices.splice(Number(btn.dataset.removePos), 1);
        syncExerciseSelectionUI();
      });
    });
  }

  // Non-destructive DOM sync during selection (ZERO header/mascot flicker, ZERO full KaTeX re-parse!)
  function syncExerciseSelectionUI() {
    const ov = $('#lesson-overlay');
    const s = activeSession;
    if (!s || !ov) return;
    const ex = s.queue[s.idx];
    if (!ex) return;

    if (ex.type === 'mcq' || ex.type === 'bug' || ex.type === 'plot') {
      $$('[data-opt]', ov).forEach(btn => {
        btn.classList.toggle('selected', Number(btn.dataset.opt) === s.selectedOption);
      });
    } else if (ex.type === 'cloze') {
      $$('[data-opt]', ov).forEach(btn => {
        btn.classList.toggle('selected', Number(btn.dataset.opt) === s.selectedOption);
      });
      const box = $('#cloze-formula-box', ov);
      if (box) {
        const chosen = s.selectedOption !== null ? ex.options[s.selectedOption] : null;
        const slotTex = chosen
          ? `\\boxed{\\color{#1899D6}{\\;${chosen}\\;}}`
          : `\\boxed{\\color{#1CB0F6}{\\;\\text{?}\\;}}`;
        box.innerHTML = katexHTML(`${ex.before || ''}${slotTex}${ex.after || ''}`, true);
      }
    } else if (ex.type === 'tf') {
      $$('[data-tf]', ov).forEach(btn => {
        btn.classList.toggle('selected', (btn.dataset.tf === 'true') === s.tfChoice);
      });
      $$('[data-tf-reason]', ov).forEach(btn => {
        btn.classList.toggle('selected', Number(btn.dataset.tfReason) === s.tfReason);
      });
    } else if (ex.type === 'build') {
      const zone = $('.build-answer-zone', ov);
      if (zone) {
        zone.innerHTML = renderBuildAnswerZoneHtml(s, ex);
        bindBuildRemoveButtons(ov, ex);
      }
      $$('[data-bank-idx]', ov).forEach(btn => {
        const used = s.builtIndices.includes(Number(btn.dataset.bankIdx));
        btn.classList.toggle('used', used);
        btn.disabled = used;
      });
    } else if (ex.type === 'derive') {
      const zone = $('.derive-order-zone', ov);
      if (zone) {
        zone.innerHTML = renderDeriveOrderZoneHtml(s, ex);
        renderMath(zone);
        bindBuildRemoveButtons(ov, ex);
      }
      $$('[data-bank-idx]', ov).forEach(btn => {
        const used = s.builtIndices.includes(Number(btn.dataset.bankIdx));
        btn.classList.toggle('used', used);
        btn.disabled = used;
      });
    } else if (ex.type === 'match') {
      $$('[data-match-side="left"]', ov).forEach(btn => {
        const id = btn.dataset.matchId;
        const matched = s.matchedIds.includes(id);
        btn.classList.toggle('matched', matched);
        btn.classList.toggle('selected', !matched && s.matchSelectedLeft === id);
        btn.disabled = matched;
      });
      $$('[data-match-side="right"]', ov).forEach(btn => {
        const id = btn.dataset.matchId;
        const matched = s.matchedIds.includes(id);
        btn.classList.toggle('matched', matched);
        btn.classList.toggle('selected', !matched && s.matchSelectedRight === id);
        btn.disabled = matched;
      });
    }

    const checkBtn = $('#btn-check-ex', ov);
    if (checkBtn) checkBtn.disabled = !computeCanCheck(s, ex);
  }

  // Non-destructive checked-state update + token-per-token build/derive feedback + slide-up footer
  function applyCheckedExerciseUI() {
    const ov = $('#lesson-overlay');
    const s = activeSession;
    if (!s || !ov) return;
    const ex = s.queue[s.idx];
    if (!ex) return;

    // 1. Update progress bar & combo pill smoothly
    const willAdvanceOnCheck = s.checked && (
      s.lastCorrect || s.mode === 'exam' || s.mode === 'legendary' || s.mode === 'skip' || ex.isRetry
    );
    const completedSteps = s.idx + (willAdvanceOnCheck ? 1 : 0);
    const rawPct = Math.round((completedSteps / Math.max(1, s.queue.length)) * 100);
    const pct = Math.min(100, Math.max(s.lastPct || 0, rawPct));
    s.lastPct = pct;

    const pf = $('#lesson-progress-fill', ov);
    if (pf) {
      pf.style.width = `${pct}%`;
      pf.classList.toggle('hot', s.combo >= 3);
    }
    const stepPill = $('.lesson-step-pill', ov);
    if (stepPill) stepPill.textContent = `${Math.min(s.idx + 1, s.queue.length)}/${s.queue.length}`;

    const comboSlot = $('#lesson-combo-slot', ov);
    if (comboSlot) {
      comboSlot.innerHTML = s.combo >= 2
        ? `<span class="combo-pill pop">${ico('flame', 16)} ${s.combo}x</span>`
        : '';
    }

    // 2. Update Grad mood reaction smoothly
    const mood = s.lastCorrect ? (s.combo >= 4 ? 'legendary' : 'happy') : 'oops';
    const mascotSlot = $('.ex-mascot-slot', ov);
    if (mascotSlot) mascotSlot.innerHTML = window.DuoMascot.render({ mood, size: 68 });

    // 3. Mark answers & lock inputs
    if (ex.type === 'mcq' || ex.type === 'bug' || ex.type === 'plot') {
      $$('[data-opt]', ov).forEach(btn => {
        const i = Number(btn.dataset.opt);
        btn.disabled = true;
        btn.classList.remove('selected');
        if (i === ex.correctIndex) btn.classList.add('correct');
        else if (i === s.selectedOption) btn.classList.add('wrong');
      });
    } else if (ex.type === 'cloze') {
      const box = $('#cloze-formula-box', ov);
      if (box) {
        const chosen = s.selectedOption !== null ? ex.options[s.selectedOption] : ex.answer;
        const slotColor = s.lastCorrect ? '#46A302' : '#EA2B2B';
        const slotTex = `\\boxed{\\color{${slotColor}}{\\;${chosen}\\;}}`;
        box.innerHTML = katexHTML(`${ex.before || ''}${slotTex}${ex.after || ''}`, true);
      }
      $$('[data-opt]', ov).forEach(btn => {
        const i = Number(btn.dataset.opt);
        btn.disabled = true;
        btn.classList.remove('selected');
        if (ex.options[i] === ex.answer) btn.classList.add('correct');
        else if (i === s.selectedOption) btn.classList.add('wrong');
      });
    } else if (ex.type === 'tf') {
      $$('[data-tf]', ov).forEach(btn => {
        const val = btn.dataset.tf === 'true';
        btn.disabled = true;
        btn.classList.remove('selected');
        if (val === ex.isTrue) btn.classList.add('correct');
        else if (val === s.tfChoice) btn.classList.add('wrong');
      });
      $$('[data-tf-reason]', ov).forEach(btn => {
        const i = Number(btn.dataset.tfReason);
        btn.disabled = true;
        btn.classList.remove('selected');
        if (i === ex.correctReason) btn.classList.add('correct');
        else if (i === s.tfReason) btn.classList.add('wrong');
      });
    } else if (ex.type === 'build') {
      const zone = $('.build-answer-zone', ov);
      if (zone) zone.innerHTML = renderBuildAnswerZoneHtml(s, ex);
      $$('[data-bank-idx]', ov).forEach(btn => { btn.disabled = true; });
      if (!s.lastCorrect) {
        const extraSlot = $('#ex-postcheck-slot', ov);
        if (extraSlot) {
          extraSlot.innerHTML = `
            <div class="correct-order-box">
              <div class="correct-order-label">${ico('check', 15)} Ordine esatto della formula</div>
              <div class="correct-order-chips">
                ${ex.targetTokens.map(tok => `<span class="token-chip token-ok" style="pointer-events:none;">${katexHTML(tok)}</span>`).join('')}
              </div>
            </div>`;
        }
      }
    } else if (ex.type === 'derive') {
      const zone = $('.derive-order-zone', ov);
      if (zone) {
        zone.innerHTML = renderDeriveOrderZoneHtml(s, ex);
        renderMath(zone);
      }
      $$('[data-bank-idx]', ov).forEach(btn => { btn.disabled = true; });
      if (!s.lastCorrect) {
        const extraSlot = $('#ex-postcheck-slot', ov);
        if (extraSlot) {
          extraSlot.innerHTML = `
            <div class="correct-order-box">
              <div class="correct-order-label">${ico('check', 15)} Sequenza logica corretta</div>
              <div style="display:flex;flex-direction:column;gap:7px;">
                ${ex.targetOrder.map((stepTxt, pos) => `
                  <div class="derive-step-btn step-ok" style="pointer-events:none;">
                    <span class="derive-step-num">${pos + 1}</span>
                    <span>${stepTxt}</span>
                  </div>`).join('')}
              </div>
            </div>`;
          renderMath(extraSlot);
        }
      }
    } else if (ex.type === 'match') {
      syncExerciseSelectionUI();
    }

    // 4. Append Exam written solution card if last step of Q
    if (ex.examQuestion && ex.examQuestion.isLastStepOfQ) {
      const solSlot = $('#ex-solution-slot', ov);
      if (solSlot) {
        solSlot.innerHTML = `
          <div class="solution-card">
            <h4 style="display:flex;align-items:center;gap:6px;">${ico('doc', 17)} Soluzione completa per lo scritto (${ex.examQuestion.qNum})</h4>
            <div class="solution-body">
              ${ex.examQuestion.writtenSolution}
              <div style="margin-top:10px;font-weight:900;font-size:13px;color:var(--text-muted);text-transform:uppercase;">Checklist d’esame:</div>
              <ul>${ex.examQuestion.checklist.map(c => `<li>${c}</li>`).join('')}</ul>
            </div>
          </div>`;
        renderMath(solSlot);
      }
    }

    // 5. Slide up Duolingo feedback footer smoothly
    const footerEl = $('.lesson-footer', ov);
    if (footerEl) {
      footerEl.classList.remove('correct', 'wrong', 'footer-slide-up');
      void footerEl.offsetWidth;
      footerEl.classList.add(s.lastCorrect ? 'correct' : 'wrong', 'footer-slide-up');

      const canDeepStudy = !!(ex.formulaId || ex.unitId);
      footerEl.innerHTML = `
        <div class="lesson-footer-inner">
          <div class="feedback-block">
            <div class="feedback-heading-row">
              <div class="feedback-heading">
                ${s.lastCorrect
                  ? (s.combo >= 3 ? `${ico('flame', 20)} Combo ${s.combo}x! Perfetto!` : `${ico('check', 20)} Esatto!`)
                  : `${ico('cross', 20)} Quasi! Rivedi questa formula`}
              </div>
              ${canDeepStudy ? `<button class="btn-deep-study" id="btn-deep-feedback">${ico('book', 14)} Approfondisci</button>` : ''}
            </div>
            <p class="feedback-explain">${ex.explanation || ''}</p>
          </div>
          <button class="btn ${s.lastCorrect ? 'btn-primary' : 'btn-danger'}" id="btn-next-ex" style="min-width:160px;">Continua</button>
        </div>`;
      renderMath(footerEl);

      $('#btn-next-ex', footerEl).addEventListener('click', advanceExercise);
      const deepBtn = $('#btn-deep-feedback', footerEl);
      if (deepBtn) {
        deepBtn.addEventListener('click', () => {
          window.DuoAudio.reveal();
          openDeepFeedbackModal(ex, s);
        });
      }
    }
  }

  function renderActiveExercise() {
    const ov = $('#lesson-overlay');
    const s = activeSession;
    if (!s) return;

    if (s.idx >= s.queue.length) {
      renderSessionSummary();
      return;
    }

    const ex = s.queue[s.idx];
    s.lastRenderedIdx = s.idx;

    const rawPct = Math.round((s.idx / Math.max(1, s.queue.length)) * 100);
    const prevPct = s.lastPct || 0;
    const pct = Math.min(100, Math.max(prevPct, rawPct));
    s.lastPct = pct;

    const mood = (ex.type === 'bug' || ex.type === 'tf') ? 'thinking' : 'idle';

    const examBanner = ex.examQuestion ? `
      <div style="background:var(--blue-bg);border:2px solid var(--blue);border-radius:14px;padding:11px 14px;margin-bottom:14px;">
        <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:var(--blue-dark);">
          ${ex.examQuestion.qNum} · Parte ${ex.examQuestion.part} (${ex.examQuestion.part === 1 ? 'Base / Sufficienza' : 'Approfondimento'}) · ${ex.examQuestion.module}
        </div>
        <div style="font-size:13.5px;font-weight:700;color:var(--text-strong);margin-top:3px;">
          ${ex.examQuestion.fullPrompt}
        </div>
      </div>` : '';

    let bodyHtml = '';

    if (ex.type === 'mcq' || ex.type === 'bug' || ex.type === 'plot') {
      const displayBox = ex.type === 'plot'
        ? `<div class="exam-plot-wrap">${ex.plotSvg}<div class="exam-plot-caption">${ex.plotTitle}</div></div>`
        : (ex.displayLatex ? `<div class="formula-display-box">${katexHTML(ex.displayLatex, true)}</div>` : '');
      bodyHtml = `
        ${displayBox}
        <div class="options-grid">
          ${ex.options.map((opt, i) => `
            <button class="option-card" data-opt="${i}">
              <span class="opt-key">${i + 1}</span>
              <span class="opt-content">${opt}</span>
            </button>`).join('')}
        </div>`;
    }

    if (ex.type === 'derive') {
      bodyHtml = `
        <div class="derive-order-zone">${renderDeriveOrderZoneHtml(s, ex)}</div>
        <div style="display:flex;flex-direction:column;gap:9px;">
          ${ex.bankSteps.map((stepTxt, i) => `
            <button class="derive-step-btn" data-bank-idx="${i}">
              <span class="opt-key">${i + 1}</span>
              <span>${stepTxt}</span>
            </button>`).join('')}
        </div>`;
    }

    if (ex.type === 'cloze') {
      const slotTex = `\\boxed{\\color{#1CB0F6}{\\;\\text{?}\\;}}`;
      const fullClozeTex = `${ex.before || ''}${slotTex}${ex.after || ''}`;
      bodyHtml = `
        <div class="formula-display-box" id="cloze-formula-box">
          ${katexHTML(fullClozeTex, true)}
        </div>
        <div class="options-grid two-col">
          ${ex.options.map((opt, i) => `
            <button class="option-card" data-opt="${i}">
              <span class="opt-key">${i + 1}</span>
              <span class="opt-content" style="text-align:center;">${katexHTML(opt)}</span>
            </button>`).join('')}
        </div>`;
    }

    if (ex.type === 'build') {
      bodyHtml = `
        <div class="build-answer-zone">${renderBuildAnswerZoneHtml(s, ex)}</div>
        <div class="word-bank">
          ${ex.bankTokens.map((tok, i) => `
            <button class="token-chip" data-bank-idx="${i}">
              ${katexHTML(tok)}
            </button>`).join('')}
        </div>`;
    }

    if (ex.type === 'match') {
      bodyHtml = `
        <div class="match-grid">
          <div class="match-col">
            ${ex.leftItems.map(item => `
              <button class="match-card" data-match-side="left" data-match-id="${item.id}">
                <span>${item.label}</span>
              </button>`).join('')}
          </div>
          <div class="match-col">
            ${ex.rightItems.map(item => `
              <button class="match-card" data-match-side="right" data-match-id="${item.id}">
                <span>${item.label}</span>
              </button>`).join('')}
          </div>
        </div>`;
    }

    if (ex.type === 'tf') {
      bodyHtml = `
        <div class="formula-display-box" style="text-align:left;font-size:15.5px;font-weight:800;line-height:1.45;">
          “${ex.statement}”
        </div>
        <div class="options-grid two-col" style="margin-bottom:14px;">
          ${[true, false].map(val => `
            <button class="option-card" data-tf="${val}" style="justify-content:center;">
              ${ico(val ? 'check' : 'cross', 17)}
              <strong>${val ? 'VERO' : 'FALSO'}</strong>
            </button>`).join('')}
        </div>
        <div style="font-size:14px;font-weight:900;color:var(--text-muted);margin-bottom:8px;">${ex.reasonPrompt}</div>
        <div class="options-grid">
          ${ex.reasons.map((r, i) => `
            <button class="option-card" data-tf-reason="${i}">
              <span class="opt-key">${i + 1}</span>
              <span class="opt-content">${r}</span>
            </button>`).join('')}
        </div>`;
    }

    const hintHtml = ex.notationHint ? `
      <div class="feedback-block">
        <p class="feedback-explain" style="color:var(--text-muted);font-size:13px;display:flex;align-items:center;gap:6px;">
          ${ico('bulb', 16)} <span>${ex.notationHint}</span>
        </p>
      </div>` : `<div></div>`;

    ov.innerHTML = `
      <div class="lesson-header">
        <button class="close-btn" id="btn-exit-lesson" aria-label="Chiudi">${ico('cross', 22)}</button>
        <div class="progress-track">
          <div class="progress-fill ${s.isLegendary ? 'gold' : ''} ${s.combo >= 3 ? 'hot' : ''}" id="lesson-progress-fill" style="width:${prevPct}%"></div>
        </div>
        <span class="lesson-step-pill" aria-label="Progresso">${Math.min(s.idx + 1, s.queue.length)}/${s.queue.length}</span>
        ${s.mode === 'exam' ? `<span class="combo-pill" id="exam-timer" style="background:var(--blue-bg);color:var(--blue-dark);">${ico('clock', 15)} ${s.timedMode ? '90:00' : '00:00'}</span>` : ''}
        <span id="lesson-combo-slot">${s.combo >= 2 ? `<span class="combo-pill pop">${ico('flame', 16)} ${s.combo}x</span>` : ''}</span>
      </div>

      <div class="lesson-body ex-stage-enter">
        ${examBanner}
        <div class="ex-badge-row">
          <span class="ex-type-badge">${ex.badge || 'Esercizio'}</span>
          ${ex.examTag ? `<span class="ex-exam-tag" style="display:inline-flex;align-items:center;gap:4px;">${ico('pin', 14)} ${ex.examTag}</span>` : ''}
          ${ex.isRetry ? `<span class="ex-retry-tag" style="display:inline-flex;align-items:center;gap:4px;">${ico('repeat', 14)} Ripetizione Mirata</span>` : ''}
        </div>

        <div class="ex-prompt-wrap">
          <div class="ex-mascot-slot" style="flex-shrink:0;">${window.DuoMascot.render({ mood, size: 68 })}</div>
          <div class="ex-speech-bubble">
            <h2 class="ex-title">${ex.type === 'tf' ? 'Vero o Falso? Motiva come all’esame!' : ex.prompt}</h2>
            ${ex.subtitle ? `<p class="ex-subtitle">${ex.subtitle}</p>` : ''}
          </div>
        </div>

        ${bodyHtml}
        <div id="ex-postcheck-slot"></div>
        <div id="ex-solution-slot"></div>
      </div>

      <div class="lesson-footer">
        <div class="lesson-footer-inner">
          ${hintHtml}
          ${ex.type !== 'match'
            ? `<button class="btn btn-primary" id="btn-check-ex" style="min-width:160px;" disabled>Controlla</button>`
            : `<span style="font-size:13px;font-weight:800;color:var(--text-muted);">Abbina tutte le coppie</span>`}
        </div>
      </div>`;

    renderMath(ov);
    requestAnimationFrame(() => {
      const pf = $('#lesson-progress-fill', ov);
      if (pf) pf.style.width = `${pct}%`;
    });
    if (s.mode === 'exam') updateExamTimer();

    $('#btn-exit-lesson', ov).addEventListener('click', () => {
      window.DuoAudio.tap();
      openConfirmDialog({
        title: s.mode === 'exam' ? 'Abbandonare la simulazione?' : 'Vuoi davvero uscire?',
        message: 'Se esci ora perderai il progresso di questa sessione.',
        cancelLabel: 'Continua a studiare',
        confirmLabel: 'Esci',
        mood: 'oops',
        danger: true,
        onConfirm: closeSession
      });
    });

    $$('[data-opt]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        if (s.checked) return;
        window.DuoAudio.tap();
        s.selectedOption = Number(btn.dataset.opt);
        syncExerciseSelectionUI();
      });
    });

    $$('[data-bank-idx]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        if (s.checked) return;
        const idx = Number(btn.dataset.bankIdx);
        if (s.builtIndices.includes(idx)) return;
        window.DuoAudio.chipAdd(s.builtIndices.length);
        s.builtIndices.push(idx);
        syncExerciseSelectionUI();
      });
    });

    $$('[data-tf]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        if (s.checked) return;
        window.DuoAudio.tap();
        s.tfChoice = btn.dataset.tf === 'true';
        syncExerciseSelectionUI();
      });
    });

    $$('[data-tf-reason]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        if (s.checked) return;
        window.DuoAudio.tap();
        s.tfReason = Number(btn.dataset.tfReason);
        syncExerciseSelectionUI();
      });
    });

    $$('[data-match-side]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        if (s.checked) return;
        handleMatchClick(btn.dataset.matchSide, btn.dataset.matchId, ex);
      });
    });

    const checkBtn = $('#btn-check-ex', ov);
    if (checkBtn) checkBtn.addEventListener('click', checkCurrentAnswer);
  }

  function handleMatchClick(side, id, ex) {
    const s = activeSession;
    if (side === 'left') s.matchSelectedLeft = s.matchSelectedLeft === id ? null : id;
    if (side === 'right') s.matchSelectedRight = s.matchSelectedRight === id ? null : id;

    if (s.matchSelectedLeft && s.matchSelectedRight) {
      if (s.matchSelectedLeft === s.matchSelectedRight) {
        s.matchedIds.push(id);
        window.DuoAudio.matchHit(s.matchedIds.length - 1);
        s.matchSelectedLeft = null;
        s.matchSelectedRight = null;
        if (s.matchedIds.length === ex.pairs.length) {
          s.checked = true;
          s.lastCorrect = true;
          s.correctCount += 1;
          s.combo += 1;
          if (s.combo > s.maxCombo) s.maxCombo = s.combo;
          window.DuoState.recordAnswer(null, true, s.combo, ex.unitId, null);
          applyCheckedExerciseUI();
        } else {
          syncExerciseSelectionUI();
        }
      } else {
        window.DuoAudio.wrong();
        s.matchErrors += 1;
        s.combo = 0;
        const leftId = s.matchSelectedLeft;
        const rightId = s.matchSelectedRight;
        s.matchSelectedLeft = null;
        s.matchSelectedRight = null;
        syncExerciseSelectionUI();
        const ov = $('#lesson-overlay');
        const lEl = $(`[data-match-side="left"][data-match-id="${leftId}"]`, ov);
        const rEl = $(`[data-match-side="right"][data-match-id="${rightId}"]`, ov);
        [lEl, rEl].forEach(el => {
          if (!el) return;
          el.classList.remove('shake');
          void el.offsetWidth;
          el.classList.add('shake');
          setTimeout(() => el.classList.remove('shake'), 380);
        });
      }
    } else {
      window.DuoAudio.tap();
      syncExerciseSelectionUI();
    }
  }

  function checkCurrentAnswer() {
    const s = activeSession;
    if (!s || s.checked) return;
    const ex = s.queue[s.idx];
    let ok = false;

    if (ex.type === 'mcq' || ex.type === 'bug' || ex.type === 'plot') {
      ok = s.selectedOption === ex.correctIndex;
    } else if (ex.type === 'cloze') {
      ok = ex.options[s.selectedOption] === ex.answer;
    } else if (ex.type === 'build') {
      const built = s.builtIndices.map(i => ex.bankTokens[i]);
      ok = built.length === ex.targetTokens.length && built.every((t, i) => t === ex.targetTokens[i]);
    } else if (ex.type === 'derive') {
      const built = s.builtIndices.map(i => ex.bankSteps[i]);
      ok = built.length === ex.targetOrder.length && built.every((t, i) => t === ex.targetOrder[i]);
    } else if (ex.type === 'tf') {
      ok = (s.tfChoice === ex.isTrue) && (s.tfReason === ex.correctReason);
    }

    s.checked = true;
    s.lastCorrect = ok;

    if (s.mode === 'exam' && ex.examQuestion) {
      const eq = ex.examQuestion;
      if (eq.part === 1) {
        s.part1Total += 1;
        if (ok) s.part1Correct += 1;
      } else {
        s.part2Total += 1;
        if (ok) s.part2Correct += 1;
      }
      if (!s.examBlockResults) s.examBlockResults = {};
      if (!s.examBlockResults[eq.qNum]) {
        s.examBlockResults[eq.qNum] = {
          qNum: eq.qNum,
          part: eq.part,
          module: eq.module,
          fullPrompt: eq.fullPrompt,
          writtenSolution: eq.writtenSolution,
          checklist: eq.checklist || [],
          correct: 0,
          total: 0
        };
      }
      s.examBlockResults[eq.qNum].total += 1;
      if (ok) s.examBlockResults[eq.qNum].correct += 1;
    }

    if (ok) {
      s.correctCount += 1;
      s.combo += 1;
      if (s.combo > s.maxCombo) s.maxCombo = s.combo;
      if (s.combo === 5 || s.combo === 10) window.DuoAudio.comboMilestone();
      else window.DuoAudio.correct(s.combo);
      spawnXpFloat(s.combo >= 3 ? `+${10 + s.combo * 2} XP` : '+10 XP');
      window.DuoState.recordAnswer(ex.formulaId, true, s.combo, ex.unitId, ex);
    } else {
      s.wrongCount += 1;
      s.combo = 0;
      window.DuoAudio.wrong();
      window.DuoState.recordAnswer(ex.formulaId, false, 0, ex.unitId, ex);

      if ((s.mode === 'unit' || s.mode === 'practice') && !ex.isRetry) {
        const retryEx = window.DuoExercises.reshuffleForRetry(ex);
        s.queue.push(retryEx);
      }
    }

    applyCheckedExerciseUI();
  }

  function advanceExercise() {
    if (!activeSession) return;
    window.DuoAudio.tap();
    activeSession.idx += 1;
    resetExerciseInputs();
    renderActiveExercise();
  }

  function renderSessionSummary() {
    const ov = $('#lesson-overlay');
    const s = activeSession;
    if (examTimerInterval) { clearInterval(examTimerInterval); examTimerInterval = null; }

    const total = Math.max(1, s.correctCount + s.wrongCount);
    const acc = Math.round((s.correctCount / total) * 100);

    let title = 'Lezione Completata!';
    let sub = 'Ottimo allenamento: queste formule sono sempre più solide!';
    let xpGain = 25 + Math.round(acc / 5) + (s.maxCombo >= 5 ? 10 : 0);
    let gemGain = acc === 100 ? 15 : 8;
    let mascotMood = 'happy';
    let extraBanner = '';

    if (s.mode === 'unit' || s.mode === 'legendary') {
      const stage = s.stage || { id: `u${s.unitId}_boss`, kind: 'boss', stepsTotal: 1, title: `Unità ${s.unitId}` };
      if (s.isLegendary) {
        if (acc >= 85) {
          title = 'Sfida Leggendaria Vinta!';
          sub = `Unità ${s.unitId} incoronata in Oro!`;
          xpGain = 100;
          gemGain = 50;
          mascotMood = 'legendary';
          window.DuoState.completeStageStep(s.unitId, stage, acc, true);
          window.DuoAudio.legendary();
          burstConfetti(48);
        } else {
          title = 'Quasi Leggendario!';
          sub = `Hai ottenuto ${acc}% (serve almeno 85%). Riprova per la corona d’oro!`;
          xpGain = 25;
          gemGain = 5;
          mascotMood = 'thinking';
        }
      } else {
        window.DuoState.completeStageStep(s.unitId, stage, acc, false);
        const doneSteps = window.DuoState.getStageCompletedSteps(s.unitId, stage);
        const totalSteps = stage.stepsTotal || 1;
        if (stage.kind === 'boss') {
          title = `Boss Unità ${s.unitId} Sconfitto!`;
          sub = s.unitId < 13 ? `Hai sbloccato l’Unità ${s.unitId + 1}!` : 'Hai completato tutte le 13 unità del corso!';
          xpGain += 25;
          gemGain += 15;
          mascotMood = 'legendary';
        } else if (stage.kind === 'review') {
          title = 'Ripasso Mirato Completato!';
          sub = 'I tuoi punti deboli ora sono più solidi: pronto per il Boss!';
          xpGain = 25 + Math.round(acc / 5);
        } else if (doneSteps < totalSteps) {
          title = `Lezione ${doneSteps}/${totalSteps} Completata!`;
          sub = `${stage.title}: prossimo passo → mix avanzato su queste stesse formule!`;
          xpGain = 20 + Math.round(acc / 6);
        } else {
          title = `Tappa Completata!`;
          sub = `${stage.title} padroneggiata: avanti verso la prossima tappa!`;
          xpGain = 22 + Math.round(acc / 5);
        }
        window.DuoAudio.fanfare();
        burstConfetti(34);
      }
    } else if (s.mode === 'skip') {
      const passed = acc >= 80;
      if (passed) {
        title = `Unità ${s.unitId} Sbloccata!`;
        sub = 'Test di salto superato! Ora puoi studiare questa unità.';
        xpGain = 40;
        gemGain = 20;
        mascotMood = 'legendary';
        window.DuoState.unlockUnit(s.unitId);
        window.DuoState.unlockAchievement('skip_master');
        window.DuoState.touchStreak();
        window.DuoAudio.legendary();
        burstConfetti(42);
      } else {
        title = 'Salto non riuscito';
        sub = `Hai ottenuto ${acc}% (serve almeno 80%). Ripassa le formule o riprova!`;
        xpGain = 10;
        gemGain = 0;
        mascotMood = 'oops';
      }
    } else if (s.mode === 'practice') {
      title = 'Ripasso Completato!';
      sub = 'Gli errori risolti sono stati rimossi dalla coda.';
      xpGain = 25 + Math.round(acc / 5);
      gemGain = 12;
      window.DuoState.touchStreak();
      window.DuoAudio.fanfare();
      burstConfetti(26);
    } else if (s.mode === 'exam') {
      const p1Ratio = s.part1Total > 0 ? s.part1Correct / s.part1Total : 1;
      const p2Ratio = s.part2Total > 0 ? s.part2Correct / s.part2Total : 1;
      let grade = Math.round(p1Ratio * 18 + p2Ratio * 13);
      if (p1Ratio < 0.5) grade = Math.min(grade, 16);
      const passed = grade >= 18;
      const gradeLabel = grade >= 31 ? '30L' : `${grade}/30`;

      window.DuoState.recordExamResult(s.exam.id, Math.min(31, grade), passed);
      title = passed ? `Esame Superato: ${gradeLabel}` : `Esame Non Superato (${gradeLabel})`;
      sub = passed
        ? 'Ottima padronanza! Apri i blocchi Q1–Q4 qui sotto per rivedere le soluzioni scritte.'
        : (p1Ratio < 0.5 ? 'Soglia Parte 1 (Base Q1–Q2) non raggiunta: ripassa le basi!' : 'Ancora un po’ di pratica e ci sei!');
      xpGain = passed ? 70 : 25;
      gemGain = passed ? 30 : 5;
      mascotMood = grade >= 30 ? 'legendary' : (passed ? 'happy' : 'oops');

      const blocks = Object.values(s.examBlockResults || {});
      extraBanner = `
        <div class="card" style="width:100%;text-align:left;font-size:14px;font-weight:800;">
          Parte 1 (Base Q1–Q2): <span style="color:${p1Ratio >= 0.5 ? 'var(--green-text)' : 'var(--red)'};">${s.part1Correct}/${s.part1Total}</span><br/>
          Parte 2 (Approfondimento Q3–Q4): <span style="color:var(--blue);">${s.part2Correct}/${s.part2Total}</span>
        </div>
        ${blocks.length > 0 ? `
          <div class="exam-review-blocks">
            <div class="anatomy-sec-label" style="text-align:left;margin-bottom:6px;">Revisione blocchi Q1–Q4 (tocca per soluzione scritta)</div>
            ${blocks.map(b => {
              const cls = b.correct === b.total ? 'ok' : (b.correct > 0 ? 'partial' : 'bad');
              return `
                <details class="exam-review-item ${cls}">
                  <summary class="exam-review-head">
                    <span><strong>${b.qNum}</strong> · ${b.module}</span>
                    <span class="exam-review-score">${b.correct}/${b.total} ▾</span>
                  </summary>
                  <div class="exam-review-body">
                    <div style="font-size:12.5px;font-weight:700;color:var(--text-muted);margin-bottom:8px;">${b.fullPrompt}</div>
                    <div class="solution-body">
                      ${b.writtenSolution}
                      ${b.checklist.length > 0 ? `<div style="margin-top:8px;font-weight:900;font-size:12px;color:var(--text-muted);text-transform:uppercase;">Checklist:</div><ul>${b.checklist.map(c => `<li>${c}</li>`).join('')}</ul>` : ''}
                    </div>
                  </div>
                </details>`;
            }).join('')}
          </div>` : ''}`;
      if (passed) {
        window.DuoAudio.legendary();
        burstConfetti(44);
      }
    }

    window.DuoState.addXP(xpGain);
    window.DuoState.addGems(gemGain);
    const newBadges = window.DuoState.consumeNewAchievements();
    if (newBadges.length > 0) {
      setTimeout(() => window.DuoAudio.badge(), 450);
    }

    ov.innerHTML = `
      <div class="summary-scroll-wrap">
        <div class="summary-screen">
          <div>${window.DuoMascot.render({ mood: mascotMood, size: 128 })}</div>
          <h1 class="summary-title">${title}</h1>
          <p style="margin:0;font-weight:700;color:var(--text-muted);font-size:15px;">${sub}</p>
          ${renderNewAchievementsCard(newBadges)}
          ${extraBanner}
          <div class="summary-stats">
            <div class="summary-box">
              <div class="summary-box-label">XP</div>
              <div class="summary-box-val xp-val-text">+${xpGain}</div>
            </div>
            <div class="summary-box">
              <div class="summary-box-label">Accuratezza</div>
              <div class="summary-box-val" style="color:var(--green);">${acc}%</div>
            </div>
            <div class="summary-box">
              <div class="summary-box-label">Gemme</div>
              <div class="summary-box-val" style="color:var(--blue);display:flex;align-items:center;justify-content:center;gap:5px;">+${gemGain} ${ico('gem', 20)}</div>
            </div>
          </div>
          <button class="btn btn-primary btn-block" id="btn-finish-summary" style="margin-top:8px;">Continua</button>
        </div>
      </div>`;

    renderMath(ov);
    $('#btn-finish-summary', ov).addEventListener('click', () => {
      window.DuoAudio.tap();
      closeSession();
    });
  }

  // =========================================================================
  // NAVIGATION & GLOBAL SHORTCUTS
  // =========================================================================
  function switchTab(tab) {
    currentTab = tab;
    if (tab !== 'shop') shopPreview = { skin: null, accessory: null };
    $$('[data-tab]').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tab));
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderCurrentView() {
    if (currentTab === 'path') renderPathView();
    else if (currentTab === 'exams') renderExamsView();
    else if (currentTab === 'practice') renderPracticeView();
    else if (currentTab === 'shop') renderShopView();
    else if (currentTab === 'profile') renderProfileView();
  }

  function renderAll() {
    renderHeaderStats();
    renderRightRail();
    renderCurrentView();
  }

  function toggleTheme() {
    const cur = window.DuoState.get().settings.theme;
    window.DuoState.setSetting('theme', cur === 'dark' ? 'light' : 'dark');
    applySettings();
    if (currentTab === 'profile') renderProfileView();
  }

  function toggleMute() {
    const cur = window.DuoState.get().settings.muted;
    window.DuoState.setSetting('muted', !cur);
    applySettings();
    if (!window.DuoState.get().settings.muted) window.DuoAudio.tap();
    if (currentTab === 'profile') renderProfileView();
  }

  document.addEventListener('click', () => {
    if (openPopoverKey) closeNodePopover();
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (currentTab !== 'path') return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layoutPathTrails, 120);
  });

  document.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const inTextInput = tag === 'input' || tag === 'textarea' || (e.target && e.target.isContentEditable);

    if (e.key === 'Escape') {
      const confirmBd = $('#confirm-backdrop');
      if (confirmBd && !confirmBd.classList.contains('hidden')) {
        closeConfirmDialog();
        return;
      }
      const modalBd = $('#modal-backdrop');
      if (modalBd && !modalBd.classList.contains('hidden')) {
        closeModal();
        return;
      }
      if (openPopoverKey) {
        closeNodePopover();
        return;
      }
      if (activeSession) {
        const exitBtn = $('#btn-exit-lesson') || $('#btn-exit-recall');
        if (exitBtn) exitBtn.click();
        return;
      }
      return;
    }

    if (inTextInput) return;
    if (!activeSession) return;
    const confirmBd = $('#confirm-backdrop');
    if (confirmBd && !confirmBd.classList.contains('hidden')) return;

    const s = activeSession;
    if (s.mode === 'recall') {
      if (!s.revealed && (e.key === ' ' || e.key === 'Enter')) {
        const rev = $('#btn-reveal-recall');
        if (rev) { rev.click(); e.preventDefault(); }
      } else if (s.revealed && ['1', '2', '3'].includes(e.key)) {
        const qBtn = $(`[data-recall-q="${Number(e.key) - 1}"]`, $('#lesson-overlay'));
        if (qBtn) { qBtn.click(); e.preventDefault(); }
      }
      return;
    }

    const ex = s.queue[s.idx];
    if (!ex) return;

    if (e.key === 'Enter') {
      const nextBtn = $('#btn-next-ex');
      const checkBtn = $('#btn-check-ex');
      if (nextBtn) { nextBtn.click(); e.preventDefault(); }
      else if (checkBtn && !checkBtn.disabled) { checkBtn.click(); e.preventDefault(); }
      return;
    }

    if (s.checked) return;

    if (ex.type === 'tf' && (e.key === 'v' || e.key === 'V' || e.key === 'f' || e.key === 'F')) {
      window.DuoAudio.tap();
      s.tfChoice = (e.key === 'v' || e.key === 'V');
      syncExerciseSelectionUI();
      e.preventDefault();
      return;
    }

    if ((ex.type === 'build' || ex.type === 'derive') && e.key === 'Backspace') {
      if (s.builtIndices.length > 0) {
        window.DuoAudio.popBack();
        s.builtIndices.pop();
        syncExerciseSelectionUI();
        e.preventDefault();
      }
      return;
    }

    if (/^[1-9]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      if ((ex.type === 'mcq' || ex.type === 'bug' || ex.type === 'cloze' || ex.type === 'plot') && idx < ex.options.length) {
        window.DuoAudio.tap();
        s.selectedOption = idx;
        syncExerciseSelectionUI();
      } else if (ex.type === 'tf' && idx < ex.reasons.length) {
        window.DuoAudio.tap();
        s.tfReason = idx;
        syncExerciseSelectionUI();
      } else if (ex.type === 'build' && idx < ex.bankTokens.length && !s.builtIndices.includes(idx)) {
        window.DuoAudio.chipAdd(s.builtIndices.length);
        s.builtIndices.push(idx);
        syncExerciseSelectionUI();
      } else if (ex.type === 'derive' && idx < ex.bankSteps.length && !s.builtIndices.includes(idx)) {
        window.DuoAudio.chipAdd(s.builtIndices.length);
        s.builtIndices.push(idx);
        syncExerciseSelectionUI();
      }
    }
  });

  window.addEventListener('DOMContentLoaded', () => {
    hydrateStaticIcons();
    applySettings();
    $$('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tabSwitch();
        switchTab(btn.dataset.tab);
      });
    });
    const themeBtn = $('#btn-toggle-theme');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    const muteBtn = $('#btn-toggle-mute');
    if (muteBtn) muteBtn.addEventListener('click', toggleMute);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
        .then(reg => {
          document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') reg.update().catch(() => {});
          });
        })
        .catch(() => {});
    }

    renderAll();
    window.addEventListener('load', () => {
      renderMath(document.body);
      if (currentTab === 'path') layoutPathTrails();
    });
  });
})();
