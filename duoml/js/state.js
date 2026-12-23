// DuoML — Local State, Persistence, SRS Mastery, Daily Quests, Shop & Achievements
(function () {
  const STORAGE_KEY = 'duoml_progress_v1';

  const SHOP_ITEMS = [
    // Utility
    { id: 'freeze', category: 'utility', name: 'Congela Streak', desc: 'Protegge la tua serie se salti un giorno di studio.', price: 60, icon: 'freeze' },
    // Accessories for Grad
    { id: 'acc_glasses', category: 'accessory', value: 'glasses', name: 'Occhiali da Prof', desc: 'Stile accademico da aula universitaria.', price: 50, icon: 'book' },
    { id: 'acc_scarf', category: 'accessory', value: 'scarf', name: 'Sciarpa Neurale', desc: 'Calda per lunghe sessioni di Backprop.', price: 70, icon: 'sparkle' },
    { id: 'acc_headphones', category: 'accessory', value: 'headphones', name: 'Cuffie Studio', desc: 'Concentrazione massima su SVM e Kernel.', price: 90, icon: 'volumeOn' },
    { id: 'acc_gradcap', category: 'accessory', value: 'gradcap', name: 'Tocco Magistrale', desc: 'Obiettivo: 30 e Lode in ML (654AA).', price: 140, icon: 'exams' },
    { id: 'acc_crown', category: 'accessory', value: 'crown', name: 'Corona Leggendaria', desc: 'Per veri maestri della VC-Dimension.', price: 220, icon: 'crown' },
    // Skins for Grad
    { id: 'skin_duoGreen', category: 'skin', value: 'duoGreen', name: 'Grad Verde Duo', desc: 'Tinta verde iconica stile Duolingo.', price: 100, icon: 'sparkle' },
    { id: 'skin_cyber', category: 'skin', value: 'cyber', name: 'Grad Cyber Tensor', desc: 'Blu elettrico da GPU cluster.', price: 130, icon: 'bolt' },
    { id: 'skin_midnight', category: 'skin', value: 'midnight', name: 'Grad Deep Graph', desc: 'Viola cosmico per le reti profonde.', price: 160, icon: 'moon' },
    { id: 'skin_golden', category: 'skin', value: 'golden', name: 'Grad Oro 30L', desc: 'Edizione d’oro per i campioni d’esame.', price: 260, icon: 'crown' }
  ];

  const ACHIEVEMENTS = [
    { id: 'first_lesson', icon: 'star', name: 'Primo Gradiente', desc: 'Completa la tua prima lezione.' },
    { id: 'combo_5', icon: 'flame', name: 'In Catena (5x)', desc: 'Raggiungi una combo di 5 risposte esatte.' },
    { id: 'combo_10', icon: 'bolt', name: 'Convergenza Rapida', desc: 'Raggiungi una combo di 10 risposte esatte.' },
    { id: 'perfect_lesson', icon: 'practice', name: 'Errore Empirico 0', desc: 'Completa una lezione con 100% di accuratezza.' },
    { id: 'streak_3', icon: 'calendar', name: 'Costanza (3 gg)', desc: 'Mantieni una streak di 3 giorni.' },
    { id: 'unit_1', icon: 'medal', name: 'Prima Unità', desc: 'Sconfiggi il Boss di un’unità completa.' },
    { id: 'legendary_1', icon: 'crown', name: 'Oro Leggendario', desc: 'Completa una sfida Leggendaria.' },
    { id: 'exam_pass', icon: 'exams', name: 'Esame Superato', desc: 'Ottieni almeno 18/30 in una simulazione.' },
    { id: 'exam_30', icon: 'sparkle', name: 'Trenta e Lode', desc: 'Ottieni 30 o 30L in una simulazione.' },
    { id: 'formulas_20', icon: 'sigma', name: 'Atlante Vivente', desc: 'Porta 20 formule al livello padronanza.' },
    { id: 'shop_first', icon: 'shop', name: 'Nuovo Look', desc: 'Acquista un oggetto nello shop per Grad.' },
    { id: 'skip_master', icon: 'rocket', name: 'Salto Quantico', desc: 'Supera un test "Salta qui" per sbloccare un’unità.' }
  ];

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function daysBetween(isoA, isoB) {
    if (!isoA || !isoB) return 999;
    const a = new Date(isoA + 'T00:00:00');
    const b = new Date(isoB + 'T00:00:00');
    return Math.round((b - a) / 86400000);
  }

  function freshDailyQuests() {
    return {
      date: todayISO(),
      xpToday: 0,
      lessonsToday: 0,
      correctToday: 0,
      claimed: { xp: false, lessons: false, correct: false }
    };
  }

  function defaultState() {
    return {
      version: 1,
      xp: 0,
      gems: 50, // starter gems
      streak: 0,
      bestStreak: 0,
      lastStudyDate: null,
      studyDays: [],
      streakFreezes: 1, // 1 free starter freeze
      lessonsCompleted: 0,
      totalCorrect: 0,
      totalAnswered: 0,
      bestCombo: 0,
      unlockedUnits: [1], // Unit 1 unlocked at start; sequential 1->13 + Jump Ahead
      // unitProgress[unitId] = { nodesDone: [0,1,2,3,4], chestClaimed: bool, legendary: bool }
      unitProgress: {},
      // examResults[examId] = { bestGrade: number (0..31 where 31=30L), passed: bool, attempts: number }
      examResults: {},
      // formulaMastery[formulaId] = { level: 0..4, seen: n, right: n, wrong: n, lastSeen: ts }
      formulaMastery: {},
      // mistakes: [{ id, unitId, formulaId, exercise, wrongCount, lastWrong }]
      mistakes: [],
      ownedItems: ['classic'],
      equipped: { skin: 'classic', accessory: null },
      achievements: [],
      readTheoryIds: [],
      daily: freshDailyQuests(),
      settings: {
        theme: 'light',
        muted: false
      }
    };
  }

  class StateManager {
    constructor() {
      this._pendingAchievements = [];
      this.state = this._load();
      this._checkDateRollover();
      this._save();
    }

    _load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultState();
        const parsed = JSON.parse(raw);
        const def = defaultState();
        const studyDays = Array.isArray(parsed.studyDays)
          ? parsed.studyDays.slice(-35)
          : (parsed.lastStudyDate ? [parsed.lastStudyDate] : []);
        return {
          ...def,
          ...parsed,
          studyDays,
          readTheoryIds: Array.isArray(parsed.readTheoryIds) ? parsed.readTheoryIds : [],
          equipped: { ...def.equipped, ...(parsed.equipped || {}) },
          settings: { ...def.settings, ...(parsed.settings || {}) },
          daily: parsed.daily && parsed.daily.date ? parsed.daily : freshDailyQuests()
        };
      } catch (e) {
        return defaultState();
      }
    }

    _save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (e) {
        // ignore quota errors
      }
    }

    _checkDateRollover() {
      const today = todayISO();
      if (!this.state.daily || this.state.daily.date !== today) {
        this.state.daily = freshDailyQuests();
      }
      if (this.state.lastStudyDate) {
        const diff = daysBetween(this.state.lastStudyDate, today);
        if (diff === 2 && this.state.streak > 0 && this.state.streakFreezes > 0) {
          // Consume 1 streak freeze automatically for missed yesterday
          this.state.streakFreezes -= 1;
          // Shift lastStudyDate to yesterday so today continues streak cleanly
          const yest = new Date();
          yest.setDate(yest.getDate() - 1);
          this.state.lastStudyDate = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, '0')}-${String(yest.getDate()).padStart(2, '0')}`;
        } else if (diff > 1) {
          this.state.streak = 0;
        }
      }
    }

    get() {
      return this.state;
    }

    getUnitProgress(unitId) {
      if (!this.state.unitProgress[unitId]) {
        this.state.unitProgress[unitId] = {
          stageSteps: {},
          chestClaimedIds: [],
          nodesDone: [],
          chestClaimed: false,
          legendary: false
        };
      }
      const up = this.state.unitProgress[unitId];
      if (!up.stageSteps) up.stageSteps = {};
      if (!up.chestClaimedIds) up.chestClaimedIds = [];
      // Seamless one-time migration from legacy 5-node saves
      if (Array.isArray(up.nodesDone) && up.nodesDone.length > 0 && Object.keys(up.stageSteps).length === 0 && window.DUO_UNITS) {
        const unit = window.DUO_UNITS.find(u => u.id === unitId);
        if (unit && Array.isArray(unit.stages)) {
          if (up.nodesDone.includes(4)) {
            unit.stages.forEach(st => {
              up.stageSteps[st.id] = st.stepsTotal || 1;
              if (st.kind === 'chest' && !up.chestClaimedIds.includes(st.id)) up.chestClaimedIds.push(st.id);
            });
          } else {
            const doneCount = Math.min(up.nodesDone.length, unit.stages.length);
            for (let i = 0; i < doneCount; i++) {
              const st = unit.stages[i];
              up.stageSteps[st.id] = st.stepsTotal || 1;
            }
          }
        }
      }
      return up;
    }

    getStageCompletedSteps(unitId, stage) {
      const up = this.getUnitProgress(unitId);
      const val = Number(up.stageSteps[stage.id] || 0);
      return Math.min(stage.stepsTotal || 1, Math.max(0, val));
    }

    isStageComplete(unitId, stage) {
      return this.getStageCompletedSteps(unitId, stage) >= (stage.stepsTotal || 1);
    }

    isUnitComplete(unitId, stages) {
      if (!Array.isArray(stages) || stages.length === 0) return false;
      return stages.every(st => this.isStageComplete(unitId, st));
    }

    isUnitUnlocked(unitId) {
      return this.state.unlockedUnits.includes(unitId);
    }

    unlockUnit(unitId) {
      if (!this.state.unlockedUnits.includes(unitId)) {
        this.state.unlockedUnits.push(unitId);
        this.state.unlockedUnits.sort((a, b) => a - b);
        this._save();
      }
    }

    touchStreak() {
      this._checkDateRollover();
      const today = todayISO();
      let increased = false;
      if (!Array.isArray(this.state.studyDays)) this.state.studyDays = [];
      if (!this.state.studyDays.includes(today)) {
        this.state.studyDays.push(today);
        if (this.state.studyDays.length > 35) this.state.studyDays = this.state.studyDays.slice(-35);
      }
      if (this.state.lastStudyDate !== today) {
        const diff = daysBetween(this.state.lastStudyDate, today);
        if (diff === 1 || !this.state.lastStudyDate) {
          this.state.streak += 1;
        } else {
          this.state.streak = 1;
        }
        this.state.lastStudyDate = today;
        if (this.state.streak > this.state.bestStreak) {
          this.state.bestStreak = this.state.streak;
        }
        increased = true;
        if (this.state.streak >= 3) this.unlockAchievement('streak_3');
      }
      this._save();
      return increased;
    }

    getDailyQuests() {
      this._checkDateRollover();
      const d = this.state.daily;
      return [
        { key: 'xp', title: 'Guadagna 50 XP', val: Math.min(50, d.xpToday), max: 50, reward: 20, claimed: !!d.claimed.xp },
        { key: 'lessons', title: 'Completa 2 lezioni', val: Math.min(2, d.lessonsToday), max: 2, reward: 25, claimed: !!d.claimed.lessons },
        { key: 'correct', title: '15 risposte esatte', val: Math.min(15, d.correctToday), max: 15, reward: 20, claimed: !!d.claimed.correct }
      ];
    }

    getClaimableQuestCount() {
      return this.getDailyQuests().filter(q => q.val >= q.max && !q.claimed).length;
    }

    addXP(amount) {
      this._checkDateRollover();
      this.state.xp += amount;
      this.state.daily.xpToday += amount;
      this._save();
    }

    addGems(amount) {
      this.state.gems = Math.max(0, this.state.gems + amount);
      this._save();
    }

    isTheoryRead(cardId) {
      return Array.isArray(this.state.readTheoryIds) && this.state.readTheoryIds.includes(cardId);
    }

    markTheoryRead(cardId) {
      if (!Array.isArray(this.state.readTheoryIds)) this.state.readTheoryIds = [];
      if (this.state.readTheoryIds.includes(cardId)) return false;
      this.state.readTheoryIds.push(cardId);
      this.addXP(10);
      this._save();
      return true;
    }

    recordAnswer(formulaId, isCorrect, combo, unitId, mistakeExercise) {
      this._checkDateRollover();
      this.state.totalAnswered += 1;
      if (isCorrect) {
        this.state.totalCorrect += 1;
        this.state.daily.correctToday += 1;
        if (combo > this.state.bestCombo) this.state.bestCombo = combo;
        if (combo >= 5) this.unlockAchievement('combo_5');
        if (combo >= 10) this.unlockAchievement('combo_10');
      }

      if (formulaId) {
        const m = this.state.formulaMastery[formulaId] || {
          level: 0, seen: 0, right: 0, wrong: 0, lastSeen: 0, intervalDays: 0, ease: 2.5, nextReviewAt: 0
        };
        m.seen += 1;
        m.lastSeen = Date.now();
        if (isCorrect) {
          m.right += 1;
          m.level = Math.min(4, m.level + 1);
          const intervals = [1, 3, 7, 14, 30];
          m.intervalDays = intervals[Math.min(m.level, intervals.length - 1)];
          m.ease = Math.min(2.8, (m.ease || 2.5) + 0.08);
          m.nextReviewAt = Date.now() + m.intervalDays * 86400000;
        } else {
          m.wrong += 1;
          m.level = Math.max(0, m.level - 1);
          m.intervalDays = 0;
          m.ease = Math.max(1.3, (m.ease || 2.5) - 0.2);
          m.nextReviewAt = Date.now(); // due immediately
        }
        this.state.formulaMastery[formulaId] = m;

        const masteredCount = Object.values(this.state.formulaMastery).filter(x => x.level >= 3).length;
        if (masteredCount >= 20) this.unlockAchievement('formulas_20');
      }

      if (!isCorrect && mistakeExercise) {
        const key = mistakeExercise.mistakeKey || formulaId || mistakeExercise.prompt;
        const existing = this.state.mistakes.find(x => x.key === key);
        if (existing) {
          existing.wrongCount += 1;
          existing.lastWrong = Date.now();
        } else {
          this.state.mistakes.unshift({
            key,
            unitId: unitId || 1,
            formulaId: formulaId || null,
            exercise: mistakeExercise,
            wrongCount: 1,
            lastWrong: Date.now()
          });
          if (this.state.mistakes.length > 40) this.state.mistakes.pop();
        }
      } else if (isCorrect && mistakeExercise && mistakeExercise.mistakeKey) {
        // Resolve from mistakes queue when answered correctly in Practice Hub
        this.state.mistakes = this.state.mistakes.filter(x => x.key !== mistakeExercise.mistakeKey);
      }

      this._save();
    }

    completeStageStep(unitId, stage, accuracy, isLegendary) {
      this._checkDateRollover();
      const up = this.getUnitProgress(unitId);
      if (stage && stage.id) {
        const cur = Number(up.stageSteps[stage.id] || 0);
        const maxSteps = stage.stepsTotal || 1;
        up.stageSteps[stage.id] = Math.min(maxSteps, cur + 1);
      }
      if (isLegendary) {
        up.legendary = true;
        this.unlockAchievement('legendary_1');
      }
      if (stage && stage.kind === 'boss') {
        this.unlockAchievement('unit_1');
        if (unitId < 13) this.unlockUnit(unitId + 1);
      }
      this.state.lessonsCompleted += 1;
      this.state.daily.lessonsToday += 1;
      this.unlockAchievement('first_lesson');
      if (accuracy >= 100) this.unlockAchievement('perfect_lesson');
      this.touchStreak();
      this._save();
    }

    claimStageChest(unitId, stageId) {
      const up = this.getUnitProgress(unitId);
      if (up.chestClaimedIds.includes(stageId)) return 0;
      up.chestClaimedIds.push(stageId);
      up.stageSteps[stageId] = 1;
      up.chestClaimed = true;
      const reward = 40;
      this.state.gems += reward;
      this._save();
      return reward;
    }

    completeNode(unitId, nodeIndex, accuracy, isLegendary) {
      const unit = (window.DUO_UNITS || []).find(u => u.id === unitId);
      const stage = unit && unit.stages ? unit.stages[Math.min(nodeIndex, unit.stages.length - 1)] : null;
      this.completeStageStep(unitId, stage || { id: `u${unitId}_legacy_${nodeIndex}`, kind: nodeIndex === 4 ? 'boss' : 'topic', stepsTotal: 1 }, accuracy, isLegendary);
    }

    claimUnitChest(unitId) {
      const unit = (window.DUO_UNITS || []).find(u => u.id === unitId);
      const chest = unit && unit.stages ? unit.stages.find(s => s.kind === 'chest') : null;
      return this.claimStageChest(unitId, chest ? chest.id : `u${unitId}_chest`);
    }

    recordExamResult(examId, grade, passed) {
      const prev = this.state.examResults[examId] || { bestGrade: 0, passed: false, attempts: 0 };
      prev.attempts += 1;
      if (grade > prev.bestGrade) prev.bestGrade = grade;
      if (passed) prev.passed = true;
      this.state.examResults[examId] = prev;
      this.state.lessonsCompleted += 1;
      this.state.daily.lessonsToday += 1;
      this.touchStreak();
      if (passed) this.unlockAchievement('exam_pass');
      if (grade >= 30) this.unlockAchievement('exam_30');
      this._save();
    }

    claimDailyQuest(key, rewardGems) {
      this._checkDateRollover();
      if (this.state.daily.claimed[key]) return false;
      this.state.daily.claimed[key] = true;
      this.state.gems += rewardGems;
      this._save();
      return true;
    }

    buyItem(itemId) {
      const item = SHOP_ITEMS.find(i => i.id === itemId);
      if (!item) return { ok: false, msg: 'Oggetto non trovato.' };
      if (this.state.gems < item.price) return { ok: false, msg: 'Gemme insufficienti!' };

      if (item.category === 'utility' && item.id === 'freeze') {
        if (this.state.streakFreezes >= 3) return { ok: false, msg: 'Hai già il massimo di 3 Congela-Streak!' };
        this.state.gems -= item.price;
        this.state.streakFreezes += 1;
        this.unlockAchievement('shop_first');
        this._save();
        return { ok: true, msg: 'Congela-Streak aggiunto!' };
      }

      if (this.state.ownedItems.includes(item.id)) {
        return { ok: false, msg: 'Già posseduto!' };
      }
      this.state.gems -= item.price;
      this.state.ownedItems.push(item.id);
      if (item.category === 'skin') this.state.equipped.skin = item.value;
      if (item.category === 'accessory') this.state.equipped.accessory = item.value;
      this.unlockAchievement('shop_first');
      this._save();
      return { ok: true, msg: `${item.name} equipaggiato su Grad!` };
    }

    equipItem(category, value) {
      if (category === 'skin') this.state.equipped.skin = value;
      if (category === 'accessory') {
        this.state.equipped.accessory = this.state.equipped.accessory === value ? null : value;
      }
      this._save();
    }

    unlockAchievement(id) {
      if (!this.state.achievements.includes(id)) {
        this.state.achievements.push(id);
        this.state.gems += 20;
        if (!this._pendingAchievements.includes(id)) {
          this._pendingAchievements.push(id);
        }
        this._save();
        return true;
      }
      return false;
    }

    consumeNewAchievements() {
      if (!this._pendingAchievements.length) return [];
      const ids = this._pendingAchievements.slice();
      this._pendingAchievements = [];
      return ids.map(id => ACHIEVEMENTS.find(a => a.id === id)).filter(Boolean);
    }

    // SM-2 Active Recall rating ("Foglio Bianco"): quality 0=Dimenticata, 1=Quasi, 2=Perfetta
    recordRecall(formulaId, quality) {
      this._checkDateRollover();
      const m = this.state.formulaMastery[formulaId] || {
        level: 0, seen: 0, right: 0, wrong: 0, lastSeen: 0, intervalDays: 0, ease: 2.5, nextReviewAt: 0
      };
      m.seen += 1;
      m.lastSeen = Date.now();
      this.state.totalAnswered += 1;

      if (quality === 0) {
        m.wrong += 1;
        m.level = 0;
        m.intervalDays = 0;
        m.ease = Math.max(1.3, (m.ease || 2.5) - 0.25);
        m.nextReviewAt = Date.now();
      } else if (quality === 1) {
        m.right += 1;
        m.level = Math.min(4, Math.max(1, m.level));
        m.intervalDays = 1;
        m.ease = Math.max(1.5, (m.ease || 2.5) - 0.05);
        m.nextReviewAt = Date.now() + 86400000;
        this.state.totalCorrect += 1;
        this.state.daily.correctToday += 1;
      } else {
        m.right += 1;
        m.level = Math.min(4, m.level + 1);
        const prev = m.intervalDays || 0;
        m.intervalDays = prev === 0 ? 1 : (prev === 1 ? 3 : Math.min(30, Math.round(prev * (m.ease || 2.5))));
        m.ease = Math.min(2.8, (m.ease || 2.5) + 0.1);
        m.nextReviewAt = Date.now() + m.intervalDays * 86400000;
        this.state.totalCorrect += 1;
        this.state.daily.correctToday += 1;
      }

      this.state.formulaMastery[formulaId] = m;
      const masteredCount = Object.values(this.state.formulaMastery).filter(x => x.level >= 3).length;
      if (masteredCount >= 20) this.unlockAchievement('formulas_20');
      this._save();
      return m.intervalDays;
    }

    getDueFormulas(allFormulas) {
      const now = Date.now();
      return allFormulas.filter(f => {
        const m = this.state.formulaMastery[f.id];
        if (!m) return this.state.unlockedUnits.includes(f.unitId);
        return !m.nextReviewAt || m.nextReviewAt <= now;
      });
    }

    getExamReadiness(allFormulas, exams) {
      const totalF = Math.max(1, allFormulas.length);
      let levelSum = 0;
      const unitStats = {};

      allFormulas.forEach(f => {
        const m = this.state.formulaMastery[f.id];
        const lvl = m ? m.level : 0;
        levelSum += lvl;
        if (!unitStats[f.unitId]) unitStats[f.unitId] = { unitId: f.unitId, unitTitle: f.unitTitle, sum: 0, count: 0, mastered: 0 };
        unitStats[f.unitId].sum += lvl;
        unitStats[f.unitId].count += 1;
        if (lvl >= 3) unitStats[f.unitId].mastered += 1;
      });

      const formulaPct = Math.round((levelSum / (totalF * 4)) * 100);
      const totalE = Math.max(1, (exams || []).length);
      const passedExams = Object.values(this.state.examResults).filter(r => r.passed).length;
      const examPct = Math.round((passedExams / totalE) * 100);
      const score = Math.round(formulaPct * 0.55 + examPct * 0.45);

      const allUnits = Object.values(unitStats)
        .map(u => ({ ...u, pct: Math.round((u.sum / Math.max(1, u.count * 4)) * 100) }))
        .sort((a, b) => a.unitId - b.unitId);

      const weakestUnits = allUnits
        .slice()
        .sort((a, b) => a.pct - b.pct || a.unitId - b.unitId)
        .slice(0, 3);

      return { score, formulaPct, examPct, passedExams, totalExams: totalE, weakestUnits, allUnits };
    }

    setSetting(key, val) {
      this.state.settings[key] = val;
      this._save();
    }

    exportJSON() {
      return JSON.stringify(this.state, null, 2);
    }

    importJSON(raw) {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || typeof parsed.xp !== 'number') {
        throw new Error('File JSON non valido per DuoML.');
      }
      const def = defaultState();
      this.state = {
        ...def,
        ...parsed,
        equipped: { ...def.equipped, ...(parsed.equipped || {}) },
        settings: { ...def.settings, ...(parsed.settings || {}) }
      };
      this._save();
    }

    resetAll() {
      this.state = defaultState();
      this._save();
    }
  }

  window.DUO_SHOP_ITEMS = SHOP_ITEMS;
  window.DUO_ACHIEVEMENTS = ACHIEVEMENTS;
  window.DuoState = new StateManager();
})();
