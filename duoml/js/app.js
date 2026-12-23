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

  function lockBodyScroll() {
    if (document.body.classList.contains('scroll-locked')) return;
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.style.top = `-${savedScrollY}px`;
    document.body.classList.add('scroll-locked');
  }

  function unlockBodyScroll() {
    const lessonOpen = !$('#lesson-overlay').classList.contains('hidden');
    const modalOpen = !$('#modal-backdrop').classList.contains('hidden');
    if (lessonOpen || modalOpen) return;
    if (!document.body.classList.contains('scroll-locked')) return;
    document.body.classList.remove('scroll-locked');
    document.body.style.top = '';
    window.scrollTo(0, savedScrollY);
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
    document.documentElement.setAttribute('data-theme', st.settings.theme || 'light');
    window.DuoAudio.setMuted(!!st.settings.muted);
    const themeIcon = $('#theme-icon');
    const themeLabel = $('#theme-label');
    if (themeIcon) themeIcon.innerHTML = ico(st.settings.theme === 'dark' ? 'sun' : 'moon', 22);
    if (themeLabel) themeLabel.textContent = st.settings.theme === 'dark' ? 'Tema Chiaro' : 'Tema Scuro';
    const muteIcon = $('#mute-icon');
    const muteLabel = $('#mute-label');
    if (muteIcon) muteIcon.innerHTML = ico(st.settings.muted ? 'volumeOff' : 'volumeOn', 22);
    if (muteLabel) muteLabel.textContent = st.settings.muted ? 'Suoni OFF' : 'Suoni ON';
  }

  function renderHeaderStats() {
    const st = window.DuoState.get();
    const mob = $('#mobile-stats');
    if (mob) {
      mob.innerHTML = `
        <span class="stat-pill streak" title="Streak giornaliera">${ico('flame', 19)} ${st.streak}</span>
        <span class="stat-pill gems" title="Gemme">${ico('gem', 19)} ${st.gems}</span>
        <span class="stat-pill xp" title="XP totali">${ico('bolt', 19)} ${st.xp}</span>
      `;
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

  function renderRightRail() {
    const rail = $('#right-rail');
    if (!rail) return;
    const st = window.DuoState.get();
    const d = st.daily;
    const mastered = Object.values(st.formulaMastery).filter(m => m.level >= 3).length;
    const totalFormulas = getAllFormulas().length;
    const readiness = window.DuoState.getExamReadiness(getAllFormulas(), window.DUO_EXAMS || []);
    const dueCount = window.DuoState.getDueFormulas(getAllFormulas()).length;

    const quests = [
      { key: 'xp', title: 'Guadagna 50 XP', val: Math.min(50, d.xpToday), max: 50, reward: 20 },
      { key: 'lessons', title: 'Completa 2 lezioni', val: Math.min(2, d.lessonsToday), max: 2, reward: 25 },
      { key: 'correct', title: '15 risposte esatte', val: Math.min(15, d.correctToday), max: 15, reward: 20 }
    ];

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
        ${quests.map(q => {
          const pct = Math.round((q.val / q.max) * 100);
          const done = q.val >= q.max;
          const claimed = d.claimed[q.key];
          return `
            <div class="quest-row">
              <div class="quest-head">
                <span>${q.title}</span>
                <span style="color:var(--text-muted);font-size:13px;">${q.val}/${q.max}</span>
              </div>
              <div class="quest-bar">
                <div class="quest-bar-fill ${done ? 'done' : ''}" style="width:${pct}%"></div>
              </div>
              ${done && !claimed
                ? `<button class="btn btn-gold btn-sm" data-claim-quest="${q.key}" data-reward="${q.reward}">Riscatta +${q.reward} ${ico('gem', 16)}</button>`
                : claimed ? `<span style="font-size:12px;font-weight:800;color:var(--green-text);display:inline-flex;align-items:center;gap:4px;">${ico('check', 14)} Riscattata</span>` : ''}
            </div>`;
        }).join('')}
      </div>
    `;

    $$('[data-claim-quest]', rail).forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.claimQuest;
        const reward = Number(btn.dataset.reward);
        if (window.DuoState.claimDailyQuest(key, reward)) {
          window.DuoAudio.chest();
          burstConfetti(18);
          showToast(`Missione completata: +${reward} Gemme!`);
          renderAll();
        }
      });
    });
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

  function renderPathView() {
    closeNodePopover();
    const view = $('#main-view');
    const units = window.DUO_UNITS || [];

    // Locate the first incomplete stage across unlocked units
    let firstActiveTarget = null;
    for (const u of units) {
      if (!window.DuoState.isUnitUnlocked(u.id)) continue;
      const stages = u.stages || [];
      for (const st of stages) {
        if (!window.DuoState.isStageComplete(u.id, st)) {
          firstActiveTarget = `${u.id}:${st.id}`;
          break;
        }
      }
      if (firstActiveTarget) break;
    }

    view.innerHTML = units.map((u, uIdx) => {
      const unlocked = window.DuoState.isUnitUnlocked(u.id);
      const up = window.DuoState.getUnitProgress(u.id);
      const stages = u.stages || [];
      const unitComplete = window.DuoState.isUnitComplete(u.id, stages);
      const isLegendary = up.legendary;

      const gradRowIdx = 1;
      const propRowIdx = stages.length >= 6 ? stages.length - 3 : Math.min(3, stages.length - 1);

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

        // Alternating large animated Grad (row 1) + rich ML Unit Prop (lower row) filling the serpentine pockets!
        let sideDecorHtml = '';
        if (idx === gradRowIdx) {
          const gradSide = offsetX <= 0 ? 'right' : 'left';
          const quote = unlocked ? (GRAD_PATH_QUOTES[u.id] || 'Avanti!') : 'Pronto a sbloccare?';
          sideDecorHtml = `
            <div class="path-decor-side path-grad-side ${gradSide}" style="--decor-tint:${unlocked ? u.color : '#8a9ba8'};">
              <div class="path-grad-bubble">${quote}</div>
              <div class="path-grad-aura">
                ${window.DuoMascot.render({ mood: isLegendary ? 'legendary' : (unlocked ? 'idle' : 'thinking'), size: 132 })}
              </div>
            </div>`;
        } else if (idx === propRowIdx && idx !== gradRowIdx) {
          const propSide = offsetX <= 0 ? 'right' : 'left';
          sideDecorHtml = `
            <div class="path-decor-side path-prop-side ${propSide}" style="--decor-tint:${unlocked ? u.color : '#8a9ba8'};">
              ${window.DuoMascot.renderUnitProp(u.id, unlocked ? u.color : '#AFAFAF')}
            </div>`;
        }

        const isPulse = isCurrent || (nodeUnlocked && isChest && !done);
        const pulseColor = isChest ? 'var(--gold)' : u.color;

        return `
          <div class="path-row">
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

      // Dynamic continuous curved SVG trail connecting all stages.length nodes
      const rowStep = 124;
      const svgH = Math.max(220, (stages.length - 1) * rowStep + 130);
      const pts = stages.map((_, i) => ({
        x: 130 + getSerpentineOffset(i, uIdx),
        y: 74 + i * rowStep
      }));
      const trailSegments = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const midY = (a.y + b.y) / 2;
        const segDone = unlocked && window.DuoState.isStageComplete(u.id, stages[i]);
        trailSegments.push(
          `<path d="M${a.x},${a.y} C${a.x},${midY} ${b.x},${midY} ${b.x},${b.y}" fill="none" stroke="${segDone ? u.color : 'var(--border-strong)'}" stroke-width="5" stroke-linecap="round" ${segDone ? 'opacity="0.88"' : 'stroke-dasharray="8 9" opacity="0.45"'}/>`
        );
      }
      const trailSvg = `<svg class="path-trail-svg" viewBox="0 0 260 ${svgH}" preserveAspectRatio="none" aria-hidden="true">${trailSegments.join('')}</svg>`;

      const doneStagesCount = stages.filter(st => window.DuoState.isStageComplete(u.id, st)).length;

      return `
        <article class="unit-section" id="unit-${u.id}">
          <div class="unit-banner ${unlocked ? '' : 'locked'}" style="background:${u.color};">
            <div style="min-width:0;">
              <div class="unit-kicker">Unità ${u.id} · ${doneStagesCount}/${stages.length} tappe · ${(u.examTags || []).slice(0, 3).join(' · ')}</div>
              <h2 class="unit-title">${u.title}</h2>
              <div class="unit-sub">${u.subtitle}</div>
            </div>
            <button class="unit-guide-btn" data-guide-unit="${u.id}" style="display:inline-flex;align-items:center;gap:6px;">
              ${ico('book', 17)} Guida
            </button>
          </div>
          ${jumpCard}
          <div class="path-nodes">
            ${trailSvg}
            ${nodesHtml}
          </div>
          ${legendaryBtn}
        </article>`;
    }).join('');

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
      <div class="modal-panel">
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
              <div class="formula-display-box" style="margin:8px 0;padding:12px;">$$${f.latex}$$</div>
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
      <div class="modal-panel">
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
              <div class="formula-display-box" style="margin:8px 0;padding:12px;">$$${formula.latex}$$</div>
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

  function openUnitGuideModal(unitId) {
    const unit = getUnitById(unitId);
    if (!unit) return;
    const backdrop = $('#modal-backdrop');
    backdrop.innerHTML = `
      <div class="modal-panel">
        <div class="modal-head" style="background:${unit.color};color:#fff;">
          <h3 style="display:flex;align-items:center;gap:8px;">${ico('book', 20)} Guida Unità ${unit.id}: ${unit.title}</h3>
          <button class="close-btn" id="close-modal" style="color:#fff;">${ico('cross', 20)}</button>
        </div>
        <div class="modal-content">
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
                <div class="formula-display-box" style="margin:8px 0;padding:12px;">$$${f.latex}$$</div>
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
    const view = $('#main-view');
    const st = window.DuoState.get();
    const exams = window.DUO_EXAMS || [];
    const passedCount = Object.values(st.examResults).filter(r => r.passed).length;

    view.innerHTML = `
      <div class="section-header">
        <h1 class="section-title">${ico('exams', 28)} Simulazioni d’Esame (654AA)</h1>
        <p class="section-desc">
          Tutte le 12 simulazioni ufficiali + Demo del docente (${passedCount}/${exams.length} superate).
          4 blocchi Q1–Q4 (Parte 1 Base necessaria per la sufficienza, Parte 2 per voti alti), voto in trentesimi e soluzione completa per lo scritto.
        </p>
      </div>
      <div class="exam-grid">
        ${exams.map(ex => {
          const res = st.examResults[ex.id];
          const gradeStr = res ? (res.bestGrade === 31 ? '30L' : `${res.bestGrade}/30`) : null;
          return `
            <div class="exam-card">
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
              <div style="display:flex;gap:10px;margin-top:4px;">
                <button class="btn btn-primary btn-sm" style="flex:1;" data-start-exam="${ex.id}">
                  ${res ? 'Ripeti Simulazione' : 'Avvia Simulazione'}
                </button>
              </div>
            </div>`;
        }).join('')}
      </div>`;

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
  function renderPracticeView() {
    const view = $('#main-view');
    const st = window.DuoState.get();
    const formulas = getAllFormulas();
    const dueList = window.DuoState.getDueFormulas(formulas);
    const now = Date.now();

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
            Active Recall SM-2: leggi solo il nome, scrivi la formula a mente o su carta e valuta la tua memoria.
          </div>
          <button class="btn btn-blue btn-sm" id="btn-practice-recall">Avvia Active Recall</button>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:10px;">
          <div style="color:var(--red);">${ico('repeat', 30)}</div>
          <div style="font-weight:900;font-size:16px;color:var(--text-strong);">Ripassa Errori (${st.mistakes.length})</div>
          <div style="font-size:13px;font-weight:700;color:var(--text-muted);flex:1;">
            Ripropone in salsa diversa le formule dove hai esitato.
          </div>
          <button class="btn btn-danger btn-sm" id="btn-practice-mistakes">
            ${st.mistakes.length > 0 ? 'Ripassa ora' : 'Mix Formule Base'}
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

      <h3 style="font-weight:900;margin:0 0 10px;display:flex;align-items:center;gap:8px;">
        ${ico('sigma', 20)} Atlante Formule Ragionato (${atlasUnitFilter === 0 ? formulas.length : formulas.filter(f => f.unitId === atlasUnitFilter).length})
      </h3>
      <div class="atlas-filter-bar">
        <button class="atlas-filter-pill ${atlasUnitFilter === 0 ? 'active' : ''}" data-atlas-unit="0">Tutte (${formulas.length})</button>
        ${(window.DUO_UNITS || []).map(u => `
          <button class="atlas-filter-pill ${atlasUnitFilter === u.id ? 'active' : ''}" data-atlas-unit="${u.id}">U${u.id}</button>
        `).join('')}
      </div>
      <div>
        ${formulas.filter(f => atlasUnitFilter === 0 || f.unitId === atlasUnitFilter).map(f => {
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
              <div class="formula-display-box" style="margin:6px 0;padding:10px;font-size:1rem;">$$${f.latex}$$</div>
              <div style="font-size:13px;font-weight:700;color:var(--text-muted);">${f.meaning}</div>
              ${renderAnatomyBlock(f, { open: false, showExamLinks: true })}
            </div>`;
        }).join('')}
      </div>`;

    renderMath(view);
    bindExamJumpLinks(view);

    $$('[data-atlas-unit]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        atlasUnitFilter = Number(btn.dataset.atlasUnit);
        renderPracticeView();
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
  function renderShopView() {
    const view = $('#main-view');
    const st = window.DuoState.get();
    const items = window.DUO_SHOP_ITEMS || [];

    const renderGroup = (title, cat) => {
      const group = items.filter(i => i.category === cat);
      return `
        <h3 style="font-weight:900;margin:18px 0 12px;">${title}</h3>
        <div class="shop-grid">
          ${group.map(item => {
            const owned = item.category !== 'utility' && st.ownedItems.includes(item.id);
            const equipped = (item.category === 'skin' && st.equipped.skin === item.value) ||
              (item.category === 'accessory' && st.equipped.accessory === item.value);
            const preview = item.category === 'skin'
              ? window.DuoMascot.render({ mood: 'happy', skin: item.value, size: 70 })
              : item.category === 'accessory'
                ? window.DuoMascot.render({ mood: 'idle', accessory: item.value, size: 70 })
                : `<div style="height:70px;display:flex;align-items:center;justify-content:center;">${ico(item.icon || 'freeze', 48)}</div>`;

            let btnHtml = '';
            if (owned) {
              btnHtml = `<button class="btn ${equipped ? 'btn-primary' : 'btn-outline'} btn-sm btn-block" data-equip-cat="${item.category}" data-equip-val="${item.value}">${equipped ? `${ico('check', 15)} Indossato` : 'Indossa'}</button>`;
            } else {
              btnHtml = `<button class="btn btn-blue btn-sm btn-block" data-buy-item="${item.id}" ${st.gems < item.price ? 'disabled' : ''}>${ico('gem', 16)} ${item.price}</button>`;
            }
            return `
              <div class="shop-item ${equipped ? 'equipped' : ''}">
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
          <span>in Congela-Streak, accessori e skin per Grad (niente pozioni XP).</span>
        </p>
      </div>

      <div class="card" style="display:flex;align-items:center;gap:18px;margin-bottom:14px;">
        <div>${window.DuoMascot.render({ mood: 'happy', size: 96 })}</div>
        <div>
          <div style="font-weight:900;font-size:17px;color:var(--text-strong);">Look attuale di Grad</div>
          <div style="font-size:13.5px;font-weight:700;color:var(--text-muted);margin:4px 0 8px;display:flex;align-items:center;gap:5px;">
            Congela-Streak disponibili: ${ico('freeze', 16)} <strong>${st.streakFreezes}/3</strong>
          </div>
          ${st.equipped.skin !== 'classic' ? `<button class="btn btn-outline btn-sm" id="btn-classic-skin">Torna a Gatto Classico</button>` : ''}
        </div>
      </div>

      ${renderGroup('Protezione Streak', 'utility')}
      ${renderGroup('Accessori per Grad', 'accessory')}
      ${renderGroup('Skin di Grad', 'skin')}
    `;

    $$('[data-buy-item]', view).forEach(btn => {
      btn.addEventListener('click', () => {
        const res = window.DuoState.buyItem(btn.dataset.buyItem);
        if (res.ok) {
          window.DuoAudio.buy();
          burstConfetti(22);
          showToast(res.msg);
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
        window.DuoState.equipItem(btn.dataset.equipCat, btn.dataset.equipVal);
        renderAll();
      });
    });

    const classicBtn = $('#btn-classic-skin', view);
    if (classicBtn) {
      classicBtn.addEventListener('click', () => {
        window.DuoAudio.tap();
        window.DuoState.equipItem('skin', 'classic');
        renderAll();
      });
    }
  }

  // =========================================================================
  // TAB 5: PROFILE, ACHIEVEMENTS & LOCAL JSON BACKUP / SETTINGS
  // =========================================================================
  function renderProfileView() {
    const view = $('#main-view');
    const st = window.DuoState.get();
    const acc = st.totalAnswered > 0 ? Math.round((st.totalCorrect / st.totalAnswered) * 100) : 0;
    const mastered = Object.values(st.formulaMastery).filter(m => m.level >= 3).length;
    const totalFormulas = getAllFormulas().length;
    const readiness = window.DuoState.getExamReadiness(getAllFormulas(), window.DUO_EXAMS || []);
    const ringColor = readiness.score >= 75 ? 'var(--green)' : (readiness.score >= 40 ? 'var(--orange)' : 'var(--blue)');

    view.innerHTML = `
      <div class="section-header">
        <h1 class="section-title">${ico('profile', 28)} Profilo & Prontezza d’Esame</h1>
        <p class="section-desc">Statistiche, argomenti più deboli, medaglie e backup locale JSON per sincronizzare PC e iPhone.</p>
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
          <div class="summary-box-val" style="color:var(--gold-dark);display:flex;align-items:center;justify-content:center;gap:6px;">${ico('bolt', 22)} ${st.xp}</div>
        </div>
        <div class="summary-box">
          <div class="summary-box-label">Gemme</div>
          <div class="summary-box-val" style="color:var(--blue);display:flex;align-items:center;justify-content:center;gap:6px;">${ico('gem', 22)} ${st.gems}</div>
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
      if (confirm('Vuoi davvero azzerare tutti i progressi locali di DuoML?')) {
        window.DuoState.resetAll();
        applySettings();
        showToast('Progressi azzerati.');
        renderAll();
      }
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

  function startActiveRecallSession() {
    const deck = window.DuoExercises.buildActiveRecallDeck(true);
    activeSession = {
      mode: 'recall',
      deck,
      idx: 0,
      revealed: false,
      ratings: { 0: 0, 1: 0, 2: 0 },
      correctCount: 0,
      wrongCount: 0,
      combo: 0,
      maxCombo: 0
    };
    $('#lesson-overlay').classList.remove('hidden');
    lockBodyScroll();
    renderRecallCard();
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
    const pct = Math.min(100, Math.round(((s.idx + (s.revealed ? 0.5 : 0)) / Math.max(1, s.deck.length)) * 100));
    s.lastPct = pct;
    ov.innerHTML = `
      <div class="lesson-header">
        <button class="close-btn" id="btn-exit-recall" aria-label="Chiudi">${ico('cross', 22)}</button>
        <div class="progress-track">
          <div class="progress-fill" id="lesson-progress-fill" style="width:${prevPct}%"></div>
        </div>
        <span class="combo-pill" style="background:var(--blue-bg);color:var(--blue-dark);">${s.idx + 1}/${s.deck.length}</span>
      </div>

      <div class="lesson-body ${!s.revealed ? 'ex-stage-enter' : ''}">
        <div class="ex-badge-row">
          <span class="ex-type-badge">Foglio Bianco · Active Recall SM-2</span>
          <span class="ex-exam-tag">Unità ${f.unitId}${f.examTag ? ` · ${f.examTag}` : ''}</span>
        </div>

        <div class="recall-card">
          <div style="margin-bottom:10px;">${window.DuoMascot.render({ mood: s.revealed ? 'happy' : 'thinking', size: 74 })}</div>
          <div style="font-size:12px;font-weight:900;text-transform:uppercase;color:var(--text-muted);letter-spacing:0.6px;">
            Ricostruisci a memoria (o scrivi su carta):
          </div>
          <h2 style="font-family:var(--font-display);font-size:23px;margin:8px 0 6px;color:var(--text-strong);">${f.name}</h2>
          <p style="margin:0;font-size:14px;font-weight:700;color:var(--text-muted);">${f.meaning}</p>

          ${s.revealed ? `
            <div class="recall-answer-box">
              <div class="formula-display-box" style="margin:0 0 10px;">$$${f.latex}$$</div>
              ${f.notationHint ? `<div style="font-size:13px;font-weight:800;color:var(--blue-dark);">${f.notationHint}</div>` : ''}
            </div>` : `
            <div style="margin-top:22px;">
              <button class="btn btn-blue" id="btn-reveal-recall" style="min-width:210px;">Mostra Formula</button>
            </div>`}
        </div>
      </div>

      <div class="lesson-footer">
        <div class="lesson-footer-inner" style="justify-content:center;">
          ${s.revealed ? `
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;">
              <button class="btn btn-danger btn-sm" data-recall-q="0">Dimenticata (Oggi)</button>
              <button class="btn btn-gold btn-sm" data-recall-q="1">Quasi (1g)</button>
              <button class="btn btn-primary btn-sm" data-recall-q="2">Perfetta (SM-2)</button>
            </div>` : `<span style="font-size:13.5px;font-weight:800;color:var(--text-muted);">Richiama la formula prima di rivelarla per massimizzare la memoria.</span>`}
        </div>
      </div>`;

    renderMath(ov);
    requestAnimationFrame(() => {
      const pf = $('#lesson-progress-fill', ov);
      if (pf) pf.style.width = `${pct}%`;
    });

    $('#btn-exit-recall', ov).addEventListener('click', () => {
      if (confirm('Uscire dalla sessione Foglio Bianco?')) closeSession();
    });

    const revBtn = $('#btn-reveal-recall', ov);
    if (revBtn) {
      revBtn.addEventListener('click', () => {
        window.DuoAudio.reveal();
        s.revealed = true;
        renderRecallCard();
      });
    }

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
    window.DuoAudio.fanfare();
    burstConfetti(30);

    ov.innerHTML = `
      <div class="summary-screen">
        <div>${window.DuoMascot.render({ mood: 'happy', size: 124 })}</div>
        <h1 class="summary-title">Foglio Bianco Completato!</h1>
        <p style="margin:0;font-weight:700;color:var(--text-muted);font-size:15px;">
          Perfette: <strong>${s.ratings[2]}</strong> · Quasi: <strong>${s.ratings[1]}</strong> · Ripassate: <strong>${s.ratings[0]}</strong>
        </p>
        <div class="summary-stats">
          <div class="summary-box"><div class="summary-box-label">XP</div><div class="summary-box-val" style="color:var(--gold-dark);">+${xpGain}</div></div>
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
      queue,
      totalInitial: queue.length,
      startTime: Date.now(),
      part1Correct: 0,
      part1Total: 0,
      part2Correct: 0,
      part2Total: 0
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
    const sec = Math.floor((Date.now() - activeSession.startTime) / 1000);
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    el.innerHTML = `${ico('clock', 15)} ${m}:${s}`;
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

  function renderActiveExercise() {
    const ov = $('#lesson-overlay');
    const s = activeSession;
    if (!s) return;

    if (s.idx >= s.queue.length) {
      renderSessionSummary();
      return;
    }

    const ex = s.queue[s.idx];
    const isNewExercise = s.lastRenderedIdx !== s.idx;
    const prevBody = $('.lesson-body', ov);
    const prevScrollTop = (!isNewExercise && prevBody) ? prevBody.scrollTop : 0;
    s.lastRenderedIdx = s.idx;

    // Accurate Duolingo progress bar:
    // - Advances immediately when you check an answer (reaching 100% on the final question!)
    // - Never shrinks backwards when a retry question is appended after a mistake
    const willAdvanceOnCheck = s.checked && (
      s.lastCorrect || s.mode === 'exam' || s.mode === 'legendary' || s.mode === 'skip' || ex.isRetry
    );
    const completedSteps = s.idx + (willAdvanceOnCheck ? 1 : 0);
    const rawPct = Math.round((completedSteps / Math.max(1, s.queue.length)) * 100);
    const prevPct = s.lastPct || 0;
    const pct = Math.min(100, Math.max(prevPct, rawPct));
    s.lastPct = pct;

    const mood = s.checked
      ? (s.lastCorrect ? (s.combo >= 4 ? 'legendary' : 'happy') : 'oops')
      : (ex.type === 'bug' || ex.type === 'tf' ? 'thinking' : 'idle');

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
        : (ex.displayLatex ? `<div class="formula-display-box">$$${ex.displayLatex}$$</div>` : '');
      bodyHtml = `
        ${displayBox}
        <div class="options-grid">
          ${ex.options.map((opt, i) => {
            let cls = '';
            if (s.checked) {
              if (i === ex.correctIndex) cls = 'correct';
              else if (i === s.selectedOption) cls = 'wrong';
            } else if (i === s.selectedOption) {
              cls = 'selected';
            }
            return `
              <button class="option-card ${cls}" data-opt="${i}" ${s.checked ? 'disabled' : ''}>
                <span class="opt-key">${i + 1}</span>
                <span class="opt-content">${opt}</span>
              </button>`;
          }).join('')}
        </div>`;
    }

    if (ex.type === 'derive') {
      const orderedHtml = s.builtIndices.length === 0
        ? `<div class="build-placeholder">Tocca i passaggi qui sotto nell’ordine logico corretto (1 → ${ex.targetOrder.length})</div>`
        : s.builtIndices.map((bankIdx, pos) => `
            <button class="derive-step-btn in-order" data-remove-pos="${pos}" ${s.checked ? 'disabled' : ''}>
              <span class="derive-step-num">${pos + 1}</span>
              <span>${ex.bankSteps[bankIdx]}</span>
            </button>`).join('');

      bodyHtml = `
        <div class="derive-order-zone">${orderedHtml}</div>
        <div style="display:flex;flex-direction:column;gap:9px;">
          ${ex.bankSteps.map((stepTxt, i) => {
            const used = s.builtIndices.includes(i);
            return `
              <button class="derive-step-btn ${used ? 'used' : ''}" data-bank-idx="${i}" ${s.checked || used ? 'disabled' : ''}>
                <span class="opt-key">${i + 1}</span>
                <span>${stepTxt}</span>
              </button>`;
          }).join('')}
        </div>`;
    }

    if (ex.type === 'cloze') {
      const chosen = s.selectedOption !== null ? ex.options[s.selectedOption] : null;
      const slotColor = s.checked ? (s.lastCorrect ? '#46A302' : '#EA2B2B') : '#1899D6';
      const slotTex = chosen
        ? `\\boxed{\\color{${slotColor}}{\\;${chosen}\\;}}`
        : `\\boxed{\\color{#1CB0F6}{\\;\\text{?}\\;}}`;
      const fullClozeTex = `${ex.before || ''}${slotTex}${ex.after || ''}`;
      bodyHtml = `
        <div class="formula-display-box">
          ${katexHTML(fullClozeTex, true)}
        </div>
        <div class="options-grid two-col">
          ${ex.options.map((opt, i) => {
            let cls = '';
            if (s.checked) {
              if (opt === ex.answer) cls = 'correct';
              else if (i === s.selectedOption) cls = 'wrong';
            } else if (i === s.selectedOption) {
              cls = 'selected';
            }
            return `
              <button class="option-card ${cls}" data-opt="${i}" ${s.checked ? 'disabled' : ''}>
                <span class="opt-key">${i + 1}</span>
                <span class="opt-content" style="text-align:center;">${katexHTML(opt)}</span>
              </button>`;
          }).join('')}
        </div>`;
    }

    if (ex.type === 'build') {
      const builtHtml = s.builtIndices.length === 0
        ? `<div class="build-placeholder">Tocca i blocchi qui sotto nell’ordine esatto della formula</div>`
        : s.builtIndices.map((bankIdx, pos) => `
            <button class="token-chip in-answer" data-remove-pos="${pos}" ${s.checked ? 'disabled' : ''}>
              ${katexHTML(ex.bankTokens[bankIdx])}
            </button>`).join('');

      bodyHtml = `
        <div class="build-answer-zone">${builtHtml}</div>
        <div class="word-bank">
          ${ex.bankTokens.map((tok, i) => {
            const used = s.builtIndices.includes(i);
            return `
              <button class="token-chip ${used ? 'used' : ''}" data-bank-idx="${i}" ${s.checked || used ? 'disabled' : ''}>
                ${katexHTML(tok)}
              </button>`;
          }).join('')}
        </div>`;
    }

    if (ex.type === 'match') {
      bodyHtml = `
        <div class="match-grid">
          <div class="match-col">
            ${ex.leftItems.map(item => {
              const matched = s.matchedIds.includes(item.id);
              const selected = s.matchSelectedLeft === item.id;
              return `
                <button class="match-card ${matched ? 'matched' : ''} ${selected ? 'selected' : ''}"
                  data-match-side="left" data-match-id="${item.id}" ${matched ? 'disabled' : ''}>
                  <span>${item.label}</span>
                </button>`;
            }).join('')}
          </div>
          <div class="match-col">
            ${ex.rightItems.map(item => {
              const matched = s.matchedIds.includes(item.id);
              const selected = s.matchSelectedRight === item.id;
              return `
                <button class="match-card ${matched ? 'matched' : ''} ${selected ? 'selected' : ''}"
                  data-match-side="right" data-match-id="${item.id}" ${matched ? 'disabled' : ''}>
                  <span>${item.label}</span>
                </button>`;
            }).join('')}
          </div>
        </div>`;
    }

    if (ex.type === 'tf') {
      bodyHtml = `
        <div class="formula-display-box" style="text-align:left;font-size:15.5px;font-weight:800;line-height:1.45;">
          “${ex.statement}”
        </div>
        <div class="options-grid two-col" style="margin-bottom:14px;">
          ${[true, false].map(val => {
            let cls = '';
            if (s.checked) {
              if (val === ex.isTrue) cls = 'correct';
              else if (val === s.tfChoice) cls = 'wrong';
            } else if (s.tfChoice === val) {
              cls = 'selected';
            }
            return `
              <button class="option-card ${cls}" data-tf="${val}" ${s.checked ? 'disabled' : ''} style="justify-content:center;">
                ${ico(val ? 'check' : 'cross', 17)}
                <strong>${val ? 'VERO' : 'FALSO'}</strong>
              </button>`;
          }).join('')}
        </div>
        <div style="font-size:14px;font-weight:900;color:var(--text-muted);margin-bottom:8px;">${ex.reasonPrompt}</div>
        <div class="options-grid">
          ${ex.reasons.map((r, i) => {
            let cls = '';
            if (s.checked) {
              if (i === ex.correctReason) cls = 'correct';
              else if (i === s.tfReason) cls = 'wrong';
            } else if (s.tfReason === i) {
              cls = 'selected';
            }
            return `
              <button class="option-card ${cls}" data-tf-reason="${i}" ${s.checked ? 'disabled' : ''}>
                <span class="opt-key">${i + 1}</span>
                <span class="opt-content">${r}</span>
              </button>`;
          }).join('')}
        </div>`;
    }

    const solutionHtml = (s.checked && ex.examQuestion && ex.examQuestion.isLastStepOfQ) ? `
      <div class="solution-card">
        <h4 style="display:flex;align-items:center;gap:6px;">${ico('doc', 17)} Soluzione completa per lo scritto (${ex.examQuestion.qNum})</h4>
        <div class="solution-body">
          ${ex.examQuestion.writtenSolution}
          <div style="margin-top:10px;font-weight:900;font-size:13px;color:var(--text-muted);text-transform:uppercase;">Checklist d’esame:</div>
          <ul>${ex.examQuestion.checklist.map(c => `<li>${c}</li>`).join('')}</ul>
        </div>
      </div>` : '';

    let canCheck = false;
    if (!s.checked) {
      if (ex.type === 'mcq' || ex.type === 'bug' || ex.type === 'cloze' || ex.type === 'plot') canCheck = s.selectedOption !== null;
      if (ex.type === 'build') canCheck = s.builtIndices.length > 0;
      if (ex.type === 'derive') canCheck = s.builtIndices.length === ex.targetOrder.length;
      if (ex.type === 'tf') canCheck = s.tfChoice !== null && s.tfReason !== null;
      if (ex.type === 'match') canCheck = false;
    }

    const footerClass = s.checked ? (s.lastCorrect ? 'correct' : 'wrong') : '';
    const canDeepStudy = s.checked && (ex.formulaId || ex.unitId);
    const feedbackHtml = s.checked ? `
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
      </div>` : (ex.notationHint ? `
      <div class="feedback-block">
        <p class="feedback-explain" style="color:var(--text-muted);font-size:13px;display:flex;align-items:center;gap:6px;">
          ${ico('bulb', 16)} <span>${ex.notationHint}</span>
        </p>
      </div>` : `<div></div>`);

    ov.innerHTML = `
      <div class="lesson-header">
        <button class="close-btn" id="btn-exit-lesson" aria-label="Chiudi">${ico('cross', 22)}</button>
        <div class="progress-track">
          <div class="progress-fill ${s.isLegendary ? 'gold' : ''} ${s.combo >= 3 ? 'hot' : ''}" id="lesson-progress-fill" style="width:${prevPct}%"></div>
        </div>
        <span class="lesson-step-pill" aria-label="Progresso">${Math.min(s.idx + 1, s.queue.length)}/${s.queue.length}</span>
        ${s.mode === 'exam' ? `<span class="combo-pill" id="exam-timer" style="background:var(--blue-bg);color:var(--blue-dark);">${ico('clock', 15)} 00:00</span>` : ''}
        ${s.combo >= 2 ? `<span class="combo-pill pop">${ico('flame', 16)} ${s.combo}x</span>` : ''}
      </div>

      <div class="lesson-body ${isNewExercise ? 'ex-stage-enter' : ''}">
        ${examBanner}
        <div class="ex-badge-row">
          <span class="ex-type-badge">${ex.badge || 'Esercizio'}</span>
          ${ex.examTag ? `<span class="ex-exam-tag" style="display:inline-flex;align-items:center;gap:4px;">${ico('pin', 14)} ${ex.examTag}</span>` : ''}
          ${ex.isRetry ? `<span class="ex-retry-tag" style="display:inline-flex;align-items:center;gap:4px;">${ico('repeat', 14)} Ripetizione Mirata</span>` : ''}
        </div>

        <div class="ex-prompt-wrap">
          <div style="flex-shrink:0;">${window.DuoMascot.render({ mood, size: 68 })}</div>
          <div class="ex-speech-bubble">
            <h2 class="ex-title">${ex.type === 'tf' ? 'Vero o Falso? Motiva come all’esame!' : ex.prompt}</h2>
            ${ex.subtitle ? `<p class="ex-subtitle">${ex.subtitle}</p>` : ''}
          </div>
        </div>

        ${bodyHtml}
        ${solutionHtml}
      </div>

      <div class="lesson-footer ${footerClass}">
        <div class="lesson-footer-inner">
          ${feedbackHtml}
          ${s.checked
            ? `<button class="btn ${s.lastCorrect ? 'btn-primary' : 'btn-danger'}" id="btn-next-ex" style="min-width:160px;">Continua</button>`
            : (ex.type !== 'match'
                ? `<button class="btn btn-primary" id="btn-check-ex" style="min-width:160px;" ${canCheck ? '' : 'disabled'}>Controlla</button>`
                : `<span style="font-size:13px;font-weight:800;color:var(--text-muted);">Abbina tutte le coppie</span>`)}
        </div>
      </div>`;

    renderMath(ov);
    requestAnimationFrame(() => {
      const pf = $('#lesson-progress-fill', ov);
      if (pf) pf.style.width = `${pct}%`;
    });
    const newBody = $('.lesson-body', ov);
    if (newBody && prevScrollTop > 0) newBody.scrollTop = prevScrollTop;
    if (s.mode === 'exam') updateExamTimer();

    $('#btn-exit-lesson', ov).addEventListener('click', () => {
      if (confirm('Uscire dalla sessione corrente?')) closeSession();
    });

    $$('[data-opt]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        s.selectedOption = Number(btn.dataset.opt);
        renderActiveExercise();
      });
    });

    $$('[data-bank-idx]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.chipAdd(s.builtIndices.length);
        s.builtIndices.push(Number(btn.dataset.bankIdx));
        renderActiveExercise();
      });
    });

    $$('[data-remove-pos]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.popBack();
        s.builtIndices.splice(Number(btn.dataset.removePos), 1);
        renderActiveExercise();
      });
    });

    $$('[data-tf]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        s.tfChoice = btn.dataset.tf === 'true';
        renderActiveExercise();
      });
    });

    $$('[data-tf-reason]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        window.DuoAudio.tap();
        s.tfReason = Number(btn.dataset.tfReason);
        renderActiveExercise();
      });
    });

    $$('[data-match-side]', ov).forEach(btn => {
      btn.addEventListener('click', () => {
        handleMatchClick(btn.dataset.matchSide, btn.dataset.matchId, ex);
      });
    });

    const checkBtn = $('#btn-check-ex', ov);
    if (checkBtn) checkBtn.addEventListener('click', checkCurrentAnswer);

    const nextBtn = $('#btn-next-ex', ov);
    if (nextBtn) nextBtn.addEventListener('click', advanceExercise);

    const deepBtn = $('#btn-deep-feedback', ov);
    if (deepBtn) {
      deepBtn.addEventListener('click', () => {
        window.DuoAudio.reveal();
        openDeepFeedbackModal(ex, s);
      });
    }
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
        }
        renderActiveExercise();
      } else {
        window.DuoAudio.wrong();
        s.matchErrors += 1;
        s.combo = 0;
        const leftId = s.matchSelectedLeft;
        const rightId = s.matchSelectedRight;
        s.matchSelectedLeft = null;
        s.matchSelectedRight = null;
        renderActiveExercise();
        const lEl = $(`[data-match-side="left"][data-match-id="${leftId}"]`, $('#lesson-overlay'));
        const rEl = $(`[data-match-side="right"][data-match-id="${rightId}"]`, $('#lesson-overlay'));
        if (lEl) lEl.classList.add('shake');
        if (rEl) rEl.classList.add('shake');
      }
    } else {
      window.DuoAudio.tap();
      renderActiveExercise();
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
      if (ex.examQuestion.part === 1) {
        s.part1Total += 1;
        if (ok) s.part1Correct += 1;
      } else {
        s.part2Total += 1;
        if (ok) s.part2Correct += 1;
      }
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

    renderActiveExercise();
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
        ? 'Ottima padronanza! Rivedi la checklist scritta per puntare al 30L.'
        : (p1Ratio < 0.5 ? 'Soglia Parte 1 (Base Q1–Q2) non raggiunta: ripassa le basi!' : 'Ancora un po’ di pratica e ci sei!');
      xpGain = passed ? 70 : 25;
      gemGain = passed ? 30 : 5;
      mascotMood = grade >= 30 ? 'legendary' : (passed ? 'happy' : 'oops');
      extraBanner = `
        <div class="card" style="width:100%;text-align:left;font-size:14px;font-weight:800;">
          Parte 1 (Base Q1–Q2): <span style="color:${p1Ratio >= 0.5 ? 'var(--green-text)' : 'var(--red)'};">${s.part1Correct}/${s.part1Total}</span><br/>
          Parte 2 (Approfondimento Q3–Q4): <span style="color:var(--blue);">${s.part2Correct}/${s.part2Total}</span>
        </div>`;
      if (passed) {
        window.DuoAudio.legendary();
        burstConfetti(44);
      }
    }

    window.DuoState.addXP(xpGain);
    window.DuoState.addGems(gemGain);

    ov.innerHTML = `
      <div class="summary-screen">
        <div>${window.DuoMascot.render({ mood: mascotMood, size: 128 })}</div>
        <h1 class="summary-title">${title}</h1>
        <p style="margin:0;font-weight:700;color:var(--text-muted);font-size:15px;">${sub}</p>
        ${extraBanner}
        <div class="summary-stats">
          <div class="summary-box">
            <div class="summary-box-label">XP</div>
            <div class="summary-box-val" style="color:var(--gold-dark);">+${xpGain}</div>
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
      </div>`;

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

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openPopoverKey) {
      closeNodePopover();
      return;
    }
    if (!activeSession) return;
    const s = activeSession;
    if (s.mode === 'recall') {
      if (e.key === ' ' || e.key === 'Enter') {
        const rev = $('#btn-reveal-recall');
        if (rev) { rev.click(); e.preventDefault(); }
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

    if (!s.checked && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (ex.type === 'mcq' || ex.type === 'bug' || ex.type === 'cloze' || ex.type === 'plot') {
        if (idx < ex.options.length) {
          window.DuoAudio.tap();
          s.selectedOption = idx;
          renderActiveExercise();
        }
      } else if (ex.type === 'tf' && idx < ex.reasons.length) {
        window.DuoAudio.tap();
        s.tfReason = idx;
        renderActiveExercise();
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
    window.addEventListener('load', () => renderMath(document.body));
  });
})();
