// DuoML — Exercise Generator, Reshuffler, and KaTeX Helpers
(function () {
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fitWideFormulas(root) {
    if (!root) return;
    const boxes = root.querySelectorAll('.formula-display-box, .opt-content, .solution-body .katex-display, .modal-content .katex-display');
    boxes.forEach(box => {
      const katexEl = box.classList.contains('katex-display')
        ? box.querySelector(':scope > .katex')
        : box.querySelector('.katex-display > .katex, .katex');
      if (!katexEl) return;
      katexEl.style.fontSize = '';
      const avail = box.clientWidth - 8;
      const needed = katexEl.scrollWidth;
      if (avail > 80 && needed > avail) {
        const scale = Math.max(0.66, avail / needed);
        katexEl.style.fontSize = `${(scale * 100).toFixed(1)}%`;
      }
    });
  }

  function renderMath(root) {
    if (!root) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(root, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false,
          strict: false
        });
        requestAnimationFrame(() => fitWideFormulas(root));
      } catch (e) {
        // ignore KaTeX parse edge cases
      }
    }
  }

  function katexHTML(tex, displayMode = false) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(tex, { displayMode, throwOnError: false, strict: false });
      } catch (e) {
        return `<code>${escapeHtml(tex)}</code>`;
      }
    }
    return displayMode ? `$$${tex}$$` : `$${tex}$`;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getUnitById(id) {
    return (window.DUO_UNITS || []).find(u => u.id === id);
  }

  function getAllFormulas() {
    const out = [];
    (window.DUO_UNITS || []).forEach(u => {
      (u.formulas || []).forEach(f => out.push({ ...f, unitId: u.id, unitTitle: u.title }));
    });
    return out;
  }

  function getFormulaById(id) {
    return getAllFormulas().find(f => f.id === id);
  }

  const RECENT_KEY = 'duoml_recent_variants_v1';
  const MAX_RECENT = 80;
  let recentCache = null;

  function loadRecent() {
    if (recentCache) return recentCache;
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      recentCache = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(recentCache)) recentCache = [];
    } catch (e) {
      recentCache = [];
    }
    return recentCache;
  }

  function recordRecent(key) {
    const arr = loadRecent();
    const idx = arr.indexOf(key);
    if (idx >= 0) arr.splice(idx, 1);
    arr.push(key);
    if (arr.length > MAX_RECENT) arr.splice(0, arr.length - MAX_RECENT);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  // Pick a random item among those NOT recently seen; if all seen, pick the oldest seen!
  function pickLeastRecent(items, prefix) {
    if (!items || items.length === 0) return null;
    if (items.length === 1) return items[0];
    const recent = loadRecent();
    const unseen = [];
    items.forEach((item, idx) => {
      const k = `${prefix}:${idx}`;
      if (!recent.includes(k)) unseen.push({ item, idx, k });
    });
    let chosen;
    if (unseen.length > 0) {
      chosen = unseen[Math.floor(Math.random() * unseen.length)];
    } else {
      // Pick the oldest entry in recent history
      let oldestPos = Infinity;
      items.forEach((item, idx) => {
        const k = `${prefix}:${idx}`;
        const pos = recent.indexOf(k);
        if (pos < oldestPos) { oldestPos = pos; chosen = { item, idx, k }; }
      });
    }
    if (chosen) {
      recordRecent(chosen.k);
      return chosen.item;
    }
    return items[0];
  }

  const NEAR_FAMILIES = {
    confusion_metrics: ['regression_errors', 'validation'],
    regression_errors: ['regularization', 'confusion_metrics', 'bias_variance'],
    linear_closed_form: ['regularization', 'gd_updates'],
    regularization: ['linear_closed_form', 'gd_updates', 'svm_objectives'],
    knn_rules: ['unsupervised_vq_som', 'bias_variance'],
    risk_vc: ['svm_objectives', 'validation'],
    bias_variance: ['regression_errors', 'risk_vc'],
    validation: ['risk_vc', 'bias_variance'],
    activations: ['backprop_deltas', 'cnn_deep'],
    gd_updates: ['backprop_deltas', 'regularization', 'linear_closed_form'],
    backprop_deltas: ['gd_updates', 'activations'],
    svm_objectives: ['kernels', 'regularization', 'risk_vc'],
    kernels: ['svm_objectives', 'unsupervised_vq_som'],
    cnn_deep: ['activations', 'rnn_gnn'],
    unsupervised_vq_som: ['knn_rules', 'kernels'],
    rnn_gnn: ['cnn_deep', 'backprop_deltas']
  };

  // Pick 3 surgical distractor formulas from the SAME semantic family first, then near families
  function pickDistractorFormulas(target, count = 3) {
    const all = getAllFormulas().filter(f => f.id !== target.id);
    const sameFamily = target.family ? shuffle(all.filter(f => f.family === target.family)) : [];
    const nearList = NEAR_FAMILIES[target.family] || [];
    const nearFamily = nearList.length > 0
      ? shuffle(all.filter(f => f.family !== target.family && nearList.includes(f.family)))
      : [];
    const sameUnit = shuffle(all.filter(f => f.unitId === target.unitId && f.family !== target.family && !nearList.includes(f.family)));
    const others = shuffle(all.filter(f => f.unitId !== target.unitId && f.family !== target.family && !nearList.includes(f.family)));
    return sameFamily.concat(nearFamily, sameUnit, others).slice(0, count);
  }

  const MCQ_NAME_PROMPTS = [
    'Quale formula o regola corrisponde a questa espressione?',
    'A quale definizione degli appunti corrisponde questa espressione?',
    'Identifica esattamente il concetto descritto da questa formula:'
  ];

  const MCQ_FORMULA_PROMPTS = [
    name => `Scegli la formula esatta per: ${name}`,
    name => `Quale variante è la formulazione corretta di: ${name}?`,
    name => `Distingui l’espressione esatta (occhio a segni e indici) per: ${name}`
  ];

  function makeExerciseFromFormula(formula, kind, unit, opts = {}) {
    const base = {
      formulaId: formula.id,
      unitId: unit ? unit.id : formula.unitId,
      examTag: formula.examTag || null,
      notationHint: opts.hideHint ? null : (formula.notationHint || null),
      mistakeKey: `${formula.id}:${kind}`
    };

    if (kind === 'mcq_name') {
      const distractors = pickDistractorFormulas(formula, 3);
      const rawOpts = shuffle([
        { label: formula.name, sub: formula.meaning, isCorrect: true },
        ...distractors.map(d => ({ label: d.name, sub: d.meaning, isCorrect: false }))
      ]);
      const promptTxt = pickLeastRecent(MCQ_NAME_PROMPTS, `p_name:${formula.id}`);
      return {
        ...base,
        type: 'mcq',
        badge: 'Riconosci Formula',
        prompt: promptTxt,
        displayLatex: formula.blindLatex || formula.latex,
        options: rawOpts.map(o => o.label),
        correctIndex: rawOpts.findIndex(o => o.isCorrect),
        explanation: `<strong>${formula.name}</strong>: ${formula.meaning}`
      };
    }

    if (kind === 'mcq_formula') {
      const correctTex = formula.blindLatex || formula.latex;
      // Use surgical near-miss confusables so user must distinguish subtle signs/indices/denominators
      const nearMisses = (formula.confusables && formula.confusables.length >= 3)
        ? shuffle(formula.confusables).slice(0, 3)
        : pickDistractorFormulas(formula, 3).map(d => d.blindLatex || d.latex);
      const rawOpts = shuffle([
        { tex: correctTex, isCorrect: true },
        ...nearMisses.map(tex => ({ tex, isCorrect: false }))
      ]);
      const promptFn = pickLeastRecent(MCQ_FORMULA_PROMPTS, `p_form:${formula.id}`);
      return {
        ...base,
        type: 'mcq',
        badge: 'Distingui Formula',
        prompt: promptFn(formula.name),
        options: rawOpts.map(o => `$${o.tex}$`),
        correctIndex: rawOpts.findIndex(o => o.isCorrect),
        explanation: `<strong>${formula.name}</strong>: $${formula.latex}$ — ${formula.meaning}`
      };
    }

    if (kind === 'scenario' && formula.scenario) {
      const correctTex = formula.blindLatex || formula.latex;
      const nearMisses = (formula.confusables && formula.confusables.length >= 3)
        ? shuffle(formula.confusables).slice(0, 3)
        : pickDistractorFormulas(formula, 3).map(d => d.blindLatex || d.latex);
      const rawOpts = shuffle([
        { tex: correctTex, isCorrect: true },
        ...nearMisses.map(tex => ({ tex, isCorrect: false }))
      ]);
      return {
        ...base,
        type: 'mcq',
        badge: 'Scenario d’Esame',
        prompt: formula.scenario,
        options: rawOpts.map(o => `$${o.tex}$`),
        correctIndex: rawOpts.findIndex(o => o.isCorrect),
        explanation: `<strong>${formula.name}</strong>: $${formula.latex}$`
      };
    }

    if (kind === 'cloze' && (formula.cloze || (formula.extraClozes && formula.extraClozes.length > 0))) {
      const allClozes = [formula.cloze, ...(formula.extraClozes || [])].filter(Boolean);
      const pickedCloze = opts.isExam ? allClozes[0] : pickLeastRecent(allClozes, `cloze:${formula.id}`);
      const shuffledOpts = shuffle(pickedCloze.options);
      return {
        ...base,
        type: 'cloze',
        badge: 'Riempi lo Spazio',
        prompt: `Completa la formula: ${formula.name}`,
        subtitle: 'Scegli il termine matematico corretto per completare la formula.',
        before: pickedCloze.before,
        after: pickedCloze.after,
        answer: pickedCloze.answer,
        options: shuffledOpts,
        explanation: `Formula completa: $${formula.latex}$ — ${formula.meaning}`
      };
    }

    if (kind === 'build' && formula.tokens) {
      const useDistractors = opts.hard && formula.distractors && formula.distractors.length > 0;
      const bank = shuffle(
        formula.tokens.concat(useDistractors ? formula.distractors.slice(0, 2) : [])
      );
      return {
        ...base,
        type: 'build',
        badge: useDistractors ? 'Costruisci Formula (+ Distrattori)' : 'Costruisci Formula',
        prompt: `Metti in ordine i blocchi per: ${formula.name}`,
        subtitle: 'Tocca i blocchi nell’ordine corretto per ricostruire la formula.',
        targetTokens: formula.tokens.slice(),
        bankTokens: bank,
        explanation: `Ordine corretto: $${formula.latex}$ — ${formula.meaning}`
      };
    }

    if (kind === 'bug' && (formula.bug || (formula.extraBugs && formula.extraBugs.length > 0))) {
      const allBugs = [formula.bug, ...(formula.extraBugs || [])].filter(Boolean);
      const pickedBug = opts.isExam ? allBugs[0] : pickLeastRecent(allBugs, `bug:${formula.id}`);
      const indexed = pickedBug.options.map((text, idx) => ({
        text,
        isCorrect: idx === pickedBug.correctIndex
      }));
      const shuffled = shuffle(indexed);
      return {
        ...base,
        type: 'bug',
        badge: 'Trova l’Errore',
        prompt: pickedBug.prompt,
        displayLatex: pickedBug.wrongLatex,
        options: shuffled.map(x => {
          // Prose choices already use explicit $...$ for any inline math; pure TeX tokens get wrapped cleanly in $...$
          const txt = String(x.text || '').trim();
          if (txt.includes('$')) return txt;
          const looksProse = /^[A-ZÀ-Ü][a-zà-ü’']{2,}\s+[a-zà-üA-ZÀ-Ü’']/.test(txt);
          return looksProse ? txt : `$${txt}$`;
        }),
        correctIndex: shuffled.findIndex(x => x.isCorrect),
        explanation: pickedBug.explanation
      };
    }

    // Fallback to mcq_name
    return makeExerciseFromFormula(formula, 'mcq_name', unit, opts);
  }

  function makePlotExercise(plotId, unit) {
    const plot = window.DuoPlots && window.DuoPlots.get(plotId);
    if (!plot || !plot.questions || plot.questions.length === 0) return null;
    const q = plot.questions[0];
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
    const shuf = shuffle(indexed);
    return {
      type: 'plot',
      unitId: unit ? unit.id : plot.unitId,
      examTag: plot.examTag || null,
      badge: 'Grafico d’Esame',
      plotTitle: plot.title,
      plotSvg: plot.svg,
      prompt: q.prompt,
      options: shuf.map(x => x.text),
      correctIndex: shuf.findIndex(x => x.isCorrect),
      explanation: q.explanation,
      mistakeKey: `plot:${plot.id}`
    };
  }

  function makeDerivationExercise(drv, unit) {
    const indexed = drv.steps.map((text, idx) => ({ text, origIdx: idx }));
    const shuf = shuffle(indexed);
    return {
      type: 'derive',
      unitId: unit.id,
      examTag: drv.examTag || null,
      badge: 'Derivazione Passo-Passo',
      prompt: `Metti in ordine i passaggi: ${drv.title}`,
      subtitle: 'Tocca i passaggi dalla premessa alla conclusione.',
      targetOrder: drv.steps.slice(),
      bankSteps: shuf.map(x => x.text),
      explanation: drv.explanation,
      mistakeKey: `derive:${drv.id}`
    };
  }

  function buildActiveRecallDeck(onlyDue = true) {
    const all = getAllFormulas();
    const st = window.DuoState;
    let pool = onlyDue ? st.getDueFormulas(all) : all.slice();
    if (pool.length === 0) pool = all.slice();
    // Sort by lowest mastery & oldest review first
    const raw = st.get();
    pool.sort((a, b) => {
      const ma = raw.formulaMastery[a.id] || { level: 0, nextReviewAt: 0 };
      const mb = raw.formulaMastery[b.id] || { level: 0, nextReviewAt: 0 };
      return (ma.level - mb.level) || ((ma.nextReviewAt || 0) - (mb.nextReviewAt || 0));
    });
    return pool.slice(0, 10);
  }

  function makeMatchExercise(unit, useFormulas = false) {
    let pairs = [];
    if (useFormulas && unit.formulas && unit.formulas.length >= 3) {
      pairs = shuffle(unit.formulas).slice(0, 4).map(f => ({
        id: f.id,
        left: `$${f.blindLatex || f.latex}$`,
        right: f.name
      }));
    } else {
      const syms = (unit.symbols || []).map((s, idx) => ({
        id: `sym_${unit.id}_${idx}`,
        left: s.left,
        right: s.right
      }));
      pairs = shuffle(syms).slice(0, Math.min(4, syms.length));
    }
    return {
      type: 'match',
      unitId: unit.id,
      badge: 'Abbina Coppie',
      prompt: useFormulas
        ? 'Abbina ciascuna formula al suo nome esatto'
        : 'Abbina simboli e concetti chiave dell’unità',
      pairs,
      leftItems: shuffle(pairs.map(p => ({ id: p.id, label: p.left }))),
      rightItems: shuffle(pairs.map(p => ({ id: p.id, label: p.right }))),
      explanation: 'Ottimo lavoro! Tutte le coppie collegate.'
    };
  }

  function makeTrapExercise(trap, unit, opts = {}) {
    // Polar Vero/Falso (50/50 balanced True & False statements with anti-repeat memory; official exam uses falseVersion to match writtenSolution)
    if (trap.type === 'polar_tf') {
      const ver = opts.isExam
        ? trap.falseVersion
        : pickLeastRecent([trap.trueVersion, trap.falseVersion], `ptf:${trap.id || unit.id}`);
      const indexed = ver.reasons.map((r, i) => ({ text: r, isCorrect: i === ver.correctReason }));
      const shuf = shuffle(indexed);
      return {
        type: 'tf',
        unitId: unit.id,
        examTag: trap.examTag || null,
        badge: 'Vero / Falso d’Esame',
        statement: ver.statement,
        isTrue: !!ver.isTrue,
        reasonPrompt: ver.reasonPrompt || 'Scegli la motivazione d’esame corretta:',
        reasons: shuf.map(x => x.text),
        correctReason: shuf.findIndex(x => x.isCorrect),
        explanation: ver.explanation,
        mistakeKey: `ptf:${unit.id}:${trap.id || trap.examTag}`
      };
    }

    // Combinatorial Concept Card (rotates prompts + correct paraphrases + 3 of 5 plausible exam distractors!)
    if (trap.type === 'concept_card') {
      const promptTxt = pickLeastRecent(trap.prompts, `cc_p:${trap.id}`);
      const correctTxt = pickLeastRecent(trap.correctVariants, `cc_c:${trap.id}`);
      const distPool = shuffle(trap.plausibleDistractors || []).slice(0, 3);
      const rawOpts = shuffle([
        { text: correctTxt, isCorrect: true },
        ...distPool.map(d => ({ text: d, isCorrect: false }))
      ]);
      return {
        type: 'mcq',
        unitId: unit.id,
        examTag: trap.examTag || null,
        badge: 'Ragionamento d’Esame',
        prompt: promptTxt,
        options: rawOpts.map(x => x.text),
        correctIndex: rawOpts.findIndex(x => x.isCorrect),
        explanation: trap.explanation,
        mistakeKey: `cc:${unit.id}:${trap.id}`
      };
    }

    if (trap.type === 'tf') {
      const indexed = trap.reasons.map((r, i) => ({ text: r, isCorrect: i === trap.correctReason }));
      const shuf = shuffle(indexed);
      return {
        type: 'tf',
        unitId: unit.id,
        examTag: trap.examTag || null,
        badge: 'Vero / Falso d’Esame',
        statement: trap.statement,
        isTrue: trap.isTrue,
        reasonPrompt: trap.reasonPrompt,
        reasons: shuf.map(x => x.text),
        correctReason: shuf.findIndex(x => x.isCorrect),
        explanation: trap.explanation,
        mistakeKey: `tf:${unit.id}:${trap.examTag || trap.statement.slice(0, 20)}`
      };
    }
    // mcq trap
    const indexed = trap.options.map((o, i) => ({ text: o, isCorrect: i === trap.correctIndex }));
    const shuf = shuffle(indexed);
    return {
      type: 'mcq',
      unitId: unit.id,
      examTag: trap.examTag || null,
      badge: 'Domanda d’Esame',
      prompt: trap.prompt,
      options: shuf.map(x => x.text),
      correctIndex: shuf.findIndex(x => x.isCorrect),
      explanation: trap.explanation,
      mistakeKey: `trap:${unit.id}:${trap.examTag || trap.prompt.slice(0, 20)}`
    };
  }

  // Generate a reshuffled variant of the SAME formula (or concept!) when the student makes a mistake!
  function reshuffleForRetry(ex) {
    if (ex.formulaId) {
      const f = getFormulaById(ex.formulaId);
      const u = getUnitById(ex.unitId);
      if (f && u) {
        const altKinds = ['cloze', 'build', 'mcq_formula', 'mcq_name', 'bug'];
        if (f.scenario) altKinds.push('scenario');
        const filtered = altKinds.filter(k => k !== ex.type);
        const picked = filtered[Math.floor(Math.random() * filtered.length)];
        const alt = makeExerciseFromFormula(f, picked, u, { hard: false });
        alt.isRetry = true;
        return alt;
      }
    }
    // If it was a concept_card or polar_tf, regenerate a fresh variant/polarity instead of repeating verbatim!
    if (ex.mistakeKey && (ex.mistakeKey.startsWith('cc:') || ex.mistakeKey.startsWith('ptf:'))) {
      const u = getUnitById(ex.unitId);
      const trapId = ex.mistakeKey.split(':')[2];
      const trap = u && (u.traps || []).find(t => t.id === trapId);
      if (u && trap) {
        const alt = makeTrapExercise(trap, u);
        alt.isRetry = true;
        return alt;
      }
    }
    const clone = JSON.parse(JSON.stringify(ex));
    clone.isRetry = true;
    return clone;
  }

  // Build stage-aware micro-lesson (adaptive thematic stages + 2-step micro-lessons of 5 questions!)
  function buildStageLesson(unitId, stageIdx, stepIdx = 0, options = {}) {
    const unit = getUnitById(unitId);
    if (!unit) return [];
    const stages = unit.stages || [];
    const stage = stages[stageIdx] || stages[stages.length - 1];
    const allUnitFormulas = unit.formulas || [];
    const allUnitTraps = unit.traps || [];
    const hideHint = !!options.isLegendary;

    if (options.isLegendary) {
      const formulas = shuffle(allUnitFormulas);
      const traps = shuffle(allUnitTraps);
      const list = [];
      formulas.slice(0, 4).forEach(f => list.push(makeExerciseFromFormula(f, 'build', unit, { hard: true, hideHint })));
      formulas.slice(0, 2).forEach(f => list.push(makeExerciseFromFormula(f, 'bug', unit, { hideHint })));
      formulas.slice(0, 2).forEach(f => list.push(makeExerciseFromFormula(f, 'mcq_formula', unit, { hideHint })));
      (unit.derivations || []).slice(0, 1).forEach(d => list.push(makeDerivationExercise(d, unit)));
      (unit.plotIds || []).slice(0, 1).forEach(pid => { const p = makePlotExercise(pid, unit); if (p) list.push(p); });
      traps.forEach(t => list.push(makeTrapExercise(t, unit)));
      return shuffle(list).slice(0, 10);
    }

    if (!stage) return [];

    // 1. TOPIC STAGE: 2-step micro-lessons of 5 dynamic questions (~60-90s each)
    // Rotates across ALL stage formulas, traps (trapIds or trapIndices), derivations & plots using least-recently-seen!
    if (stage.kind === 'topic') {
      let stageFormulas = (stage.formulaIds || [])
        .map(fid => allUnitFormulas.find(f => f.id === fid))
        .filter(Boolean);
      if (stageFormulas.length === 0) stageFormulas = shuffle(allUnitFormulas).slice(0, 2);

      // Resolve traps by trapIds (preferred) or legacy trapIndices
      let stageTraps = [];
      if (Array.isArray(stage.trapIds) && stage.trapIds.length > 0) {
        stageTraps = stage.trapIds
          .map(tid => allUnitTraps.find(t => t.id === tid))
          .filter(Boolean);
      } else if (Array.isArray(stage.trapIndices) && stage.trapIndices.length > 0) {
        stageTraps = stage.trapIndices
          .map(ti => allUnitTraps[ti])
          .filter(Boolean);
      }
      const stageDerivations = (stage.derivationIds || [])
        .map(did => (unit.derivations || []).find(d => d.id === did))
        .filter(Boolean);
      const stagePlotIds = (stage.plotIds || []).slice();

      // Rotate formulas so stages with 3-5 formulas cover EVERY formula across plays without repeating!
      const orderedFormulas = [];
      const fPool = stageFormulas.slice();
      while (fPool.length > 0) {
        const picked = pickLeastRecent(fPool, `stf:${stage.id}`) || fPool[0];
        orderedFormulas.push(picked);
        fPool.splice(fPool.indexOf(picked), 1);
      }

      const pickStageTrap = (excludeIds = []) => {
        const pool = stageTraps.filter(t => !excludeIds.includes(t.id));
        if (pool.length === 0) return null;
        return pickLeastRecent(pool, `stt:${stage.id}`);
      };

      const list = [];
      const usedTrapIds = [];

      if (stepIdx % 2 === 0) {
        // STEP 1 (1/2): Balanced mix — 2 formulas (blind name + cloze), 1-2 conceptual traps, 1 plot or match
        if (orderedFormulas[0]) list.push(makeExerciseFromFormula(orderedFormulas[0], 'mcq_name', unit));
        if (orderedFormulas[1]) list.push(makeExerciseFromFormula(orderedFormulas[1], 'cloze', unit));
        else if (orderedFormulas[0]) list.push(makeExerciseFromFormula(orderedFormulas[0], 'cloze', unit));

        // Always inject at least 1 conceptual trap/concept card when stage has traps!
        const t1 = pickStageTrap(usedTrapIds);
        if (t1) {
          usedTrapIds.push(t1.id);
          list.push(makeTrapExercise(t1, unit));
        }

        if (stagePlotIds.length > 0) {
          const pid = pickLeastRecent(stagePlotIds, `stp:${stage.id}`);
          const p = makePlotExercise(pid, unit);
          if (p) list.push(p);
        } else if (orderedFormulas[2]) {
          list.push(makeExerciseFromFormula(orderedFormulas[2], orderedFormulas[2].scenario ? 'scenario' : 'mcq_name', unit));
        } else if (stageIdx === 0 && (unit.symbols || []).length >= 3) {
          list.push(makeMatchExercise(unit, false));
        } else if (allUnitFormulas.length >= 3) {
          list.push(makeMatchExercise(unit, true));
        }

        // 5th slot: 2nd trap if stage is trap-rich, otherwise 3rd/4th formula or cloze
        if (list.length < 5 && stageTraps.length >= 2) {
          const t2 = pickStageTrap(usedTrapIds);
          if (t2) {
            usedTrapIds.push(t2.id);
            list.push(makeTrapExercise(t2, unit));
          }
        }
        const fillKinds = ['cloze', 'scenario', 'mcq_name', 'mcq_formula'];
        let k = 0;
        while (list.length < 5 && orderedFormulas.length > 0) {
          const f = orderedFormulas[(k + 2) % orderedFormulas.length];
          const fk = (fillKinds[k % fillKinds.length] === 'scenario' && !f.scenario) ? 'mcq_formula' : fillKinds[k % fillKinds.length];
          list.push(makeExerciseFromFormula(f, fk, unit));
          k += 1;
        }
        return shuffle(list.slice(0, 5));
      } else {
        // STEP 2 (2/2): Harder mix — scenario/confusable mcq_formula, build+distractors, bug, derivation, 1-2 fresh traps!
        if (orderedFormulas[0]) {
          list.push(makeExerciseFromFormula(orderedFormulas[0], orderedFormulas[0].scenario ? 'scenario' : 'mcq_formula', unit));
        }
        const fBuild = orderedFormulas[1] || orderedFormulas[0];
        if (fBuild) list.push(makeExerciseFromFormula(fBuild, 'build', unit, { hard: true }));

        if (stageDerivations.length > 0) {
          const d = pickLeastRecent(stageDerivations, `std:${stage.id}`);
          if (d) list.push(makeDerivationExercise(d, unit));
        } else if (orderedFormulas[2] || orderedFormulas[0]) {
          list.push(makeExerciseFromFormula(orderedFormulas[2] || orderedFormulas[0], 'bug', unit));
        }

        const t1 = pickStageTrap(usedTrapIds);
        if (t1) {
          usedTrapIds.push(t1.id);
          list.push(makeTrapExercise(t1, unit));
        } else if (orderedFormulas[2]) {
          list.push(makeExerciseFromFormula(orderedFormulas[2], 'cloze', unit));
        }

        // 5th slot: bug on another formula or 2nd trap if many traps
        if (list.length < 5) {
          if (stageTraps.length >= 3 && Math.random() < 0.55) {
            const t2 = pickStageTrap(usedTrapIds);
            if (t2) {
              usedTrapIds.push(t2.id);
              list.push(makeTrapExercise(t2, unit));
            }
          }
          if (list.length < 5) {
            const fBug = orderedFormulas[orderedFormulas.length - 1];
            if (fBug) list.push(makeExerciseFromFormula(fBug, 'bug', unit));
          }
        }
        const hardKinds = ['bug', 'mcq_formula', 'build', 'cloze'];
        let k = 0;
        while (list.length < 5 && orderedFormulas.length > 0) {
          const f = orderedFormulas[k % orderedFormulas.length];
          list.push(makeExerciseFromFormula(f, hardKinds[k % hardKinds.length], unit, { hard: true }));
          k += 1;
        }
        return shuffle(list.slice(0, 5));
      }
    }

    // 2. PERSONALIZED WEAK-REVIEW STAGE ("Ripasso Mirato", dumbbell icon)
    if (stage.kind === 'review') {
      const mastery = (window.DuoState && window.DuoState.get().formulaMastery) || {};
      const sortedWeak = allUnitFormulas.slice().sort((a, b) => {
        const ma = mastery[a.id] || { level: 0, wrong: 0 };
        const mb = mastery[b.id] || { level: 0, wrong: 0 };
        return (ma.level - mb.level) || ((mb.wrong || 0) - (ma.wrong || 0));
      });
      const list = [];
      const kinds = ['scenario', 'cloze', 'bug', 'build'];
      sortedWeak.slice(0, 3).forEach((f, i) => {
        const k = (kinds[i % kinds.length] === 'scenario' && !f.scenario) ? 'mcq_formula' : kinds[i % kinds.length];
        list.push(makeExerciseFromFormula(f, k, unit, { hard: i >= 2 }));
      });
      if (allUnitTraps.length > 0) {
        const t1 = pickLeastRecent(allUnitTraps, `revt:${unit.id}`);
        if (t1) list.push(makeTrapExercise(t1, unit));
        if (allUnitTraps.length > 1) {
          const t2 = pickLeastRecent(allUnitTraps.filter(t => t !== t1), `revt:${unit.id}`);
          if (t2) list.push(makeTrapExercise(t2, unit));
        }
      }
      if ((unit.plotIds || []).length > 0) {
        const pid = pickLeastRecent(unit.plotIds, `revp:${unit.id}`);
        const p = makePlotExercise(pid, unit);
        if (p) list.push(p);
      } else if ((unit.derivations || []).length > 0) {
        const d = pickLeastRecent(unit.derivations, `revd:${unit.id}`);
        if (d) list.push(makeDerivationExercise(d, unit));
      } else if (sortedWeak.length > 3) {
        list.push(makeExerciseFromFormula(sortedWeak[3], 'build', unit, { hard: true }));
      }
      return shuffle(list).slice(0, 6);
    }

    // 3. BOSS STAGE (Exam-grade complete unit mix: 8 questions -> unlocks next unit!)
    const formulas = shuffle(allUnitFormulas);
    const list = [];
    if (allUnitTraps.length > 0) {
      const t1 = pickLeastRecent(allUnitTraps, `bosst:${unit.id}`);
      if (t1) list.push(makeTrapExercise(t1, unit));
      if (allUnitTraps.length > 1) {
        const t2 = pickLeastRecent(allUnitTraps.filter(t => t !== t1), `bosst:${unit.id}`);
        if (t2) list.push(makeTrapExercise(t2, unit));
      }
    }
    if ((unit.derivations || []).length > 0) {
      const d = pickLeastRecent(unit.derivations, `bossd:${unit.id}`);
      if (d) list.push(makeDerivationExercise(d, unit));
    }
    if ((unit.plotIds || []).length > 0) {
      const pid = pickLeastRecent(unit.plotIds, `bossp:${unit.id}`);
      const p = makePlotExercise(pid, unit);
      if (p) list.push(p);
    }
    formulas.slice(0, 2).forEach(f => list.push(makeExerciseFromFormula(f, 'build', unit, { hard: true })));
    formulas.slice(2, 4).forEach(f => list.push(makeExerciseFromFormula(f, f.scenario ? 'scenario' : 'mcq_formula', unit)));
    formulas.slice(4, 5).forEach(f => list.push(makeExerciseFromFormula(f, 'bug', unit)));
    formulas.slice(5, 6).forEach(f => list.push(makeExerciseFromFormula(f, 'cloze', unit)));
    while (list.length < 8 && formulas.length > 0) {
      const f = formulas[list.length % formulas.length];
      list.push(makeExerciseFromFormula(f, 'bug', unit));
    }
    return shuffle(list).slice(0, 8);
  }

  // Backward-compatible wrapper
  function buildUnitLesson(unitId, nodeIndex, options = {}) {
    return buildStageLesson(unitId, nodeIndex, options.stepIdx || 0, options);
  }

  // Placement test to unlock a locked unit early ("Salta qui")
  function buildSkipTest(unitId) {
    const unit = getUnitById(unitId);
    if (!unit) return [];
    const formulas = shuffle(unit.formulas || []);
    const traps = shuffle(unit.traps || []);
    const list = [];
    if (formulas[0]) list.push(makeExerciseFromFormula(formulas[0], 'build', unit, { hard: true, hideHint: true }));
    if (formulas[1]) list.push(makeExerciseFromFormula(formulas[1], 'cloze', unit, { hideHint: true }));
    if (formulas[2]) list.push(makeExerciseFromFormula(formulas[2], 'bug', unit, { hideHint: true }));
    if (formulas[3]) list.push(makeExerciseFromFormula(formulas[3], 'mcq_formula', unit, { hideHint: true }));
    traps.slice(0, 2).forEach(t => list.push(makeTrapExercise(t, unit)));
    while (list.length < 6 && formulas.length > 0) {
      const f = formulas[list.length % formulas.length];
      list.push(makeExerciseFromFormula(f, 'cloze', unit, { hideHint: true }));
    }
    return list.slice(0, 6);
  }

  // Practice Hub (SRS Mistakes + lowest mastery formulas from unlocked units)
  function buildPracticeLesson(mode = 'mistakes') {
    const st = window.DuoState.get();
    const list = [];

    if (mode === 'mistakes' && st.mistakes.length > 0) {
      st.mistakes.slice(0, 8).forEach(m => {
        if (m.formulaId) {
          const f = getFormulaById(m.formulaId);
          const u = getUnitById(m.unitId);
          if (f && u) {
            const kinds = ['cloze', 'build', 'mcq_formula', 'bug'];
            const ex = makeExerciseFromFormula(f, kinds[Math.floor(Math.random() * kinds.length)], u);
            ex.mistakeKey = m.key;
            list.push(ex);
            return;
          }
        }
        if (m.exercise) {
          const ex = JSON.parse(JSON.stringify(m.exercise));
          ex.mistakeKey = m.key;
          list.push(ex);
        }
      });
    }

    // Fill with lowest-mastery formulas across unlocked units (or all units in 'blitz')
    const pool = getAllFormulas().filter(f =>
      mode === 'blitz' ? true : st.unlockedUnits.includes(f.unitId)
    );
    pool.sort((a, b) => {
      const ma = (st.formulaMastery[a.id] && st.formulaMastery[a.id].level) || 0;
      const mb = (st.formulaMastery[b.id] && st.formulaMastery[b.id].level) || 0;
      return ma - mb;
    });

    const kinds = ['cloze', 'build', 'mcq_name', 'mcq_formula', 'bug'];
    for (const f of pool) {
      if (list.length >= 8) break;
      const u = getUnitById(f.unitId);
      const k = kinds[list.length % kinds.length];
      list.push(makeExerciseFromFormula(f, k, u, { hard: mode === 'blitz' }));
    }
    return shuffle(list).slice(0, 8);
  }

  // Resolve an Exam Simulation into a linear list of micro-steps tagged with Q1..Q4 & written solutions
  function buildExamExercises(exam) {
    const out = [];
    exam.questions.forEach((q, qIdx) => {
      q.steps.forEach((step, sIdx) => {
        let ex = null;
        if (step.fromFormula) {
          const f = getFormulaById(step.fromFormula);
          const u = f ? getUnitById(f.unitId) : null;
          if (f && u) {
            ex = makeExerciseFromFormula(f, step.kind || 'cloze', u, { hard: true, hideHint: true, isExam: true });
          }
        } else if (step.fromTrap) {
          const u = getUnitById(step.fromTrap.unitId);
          const trap = u && u.traps ? u.traps[step.fromTrap.trapIndex] : null;
          if (u && trap) ex = makeTrapExercise(trap, u, { isExam: true });
        } else {
          // Inline mcq
          const indexed = step.options.map((o, i) => ({ text: o, isCorrect: i === step.correctIndex }));
          const shuf = shuffle(indexed);
          ex = {
            type: 'mcq',
            badge: 'Simulazione d’Esame',
            prompt: step.prompt,
            options: shuf.map(x => x.text),
            correctIndex: shuf.findIndex(x => x.isCorrect),
            explanation: step.explanation
          };
        }
        if (ex) {
          ex.examQuestion = {
            qNum: q.qNum,
            part: q.part,
            module: q.module,
            fullPrompt: q.prompt,
            isLastStepOfQ: sIdx === q.steps.length - 1,
            writtenSolution: q.writtenSolution,
            checklist: q.checklist,
            qIndex: qIdx
          };
          ex.examTag = `${exam.id} ${q.qNum} · Parte ${q.part}`;
          out.push(ex);
        }
      });
    });
    return out;
  }

  // Re-fit wide KaTeX formulas on viewport resize / iPad orientation change
  let resizeFitTimer = null;
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('resize', () => {
      clearTimeout(resizeFitTimer);
      resizeFitTimer = setTimeout(() => fitWideFormulas(document.body), 120);
    });
  }

  window.DuoExercises = {
    shuffle,
    renderMath,
    katexHTML,
    escapeHtml,
    getUnitById,
    getAllFormulas,
    getFormulaById,
    buildStageLesson,
    buildUnitLesson,
    buildSkipTest,
    buildPracticeLesson,
    buildActiveRecallDeck,
    buildExamExercises,
    reshuffleForRetry
  };
})();
