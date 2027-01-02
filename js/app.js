/**
 * Lucy 115上 期末考互動測驗系統 v3.0
 * 四代理聯合深度優化版：
 * - P0 修復：動態錯題防 +2 秒畢業、帶/假分數精準判題與單位容錯、iPad 雙鍵盤防打架與注音 IME Enter 防誤交、黃金卷與變形題嚴格觀念對齊、Safari 匯出與 storage 容錯
 * - 教學法升級：兩段式不爆雷提示 (HINT_ENGINE)、100分擬真期末模擬考（20題配分+35分計時+分單元診斷）、四科必考陷阱寶典 (EXAM_CHEATSHEET)、4階間隔複習防假懂、家長5秒紅綠燈與今晚15分鐘處方箋、閱讀螢光筆與審題地雷詞漸進訓練
 * - 平板體驗：橫屏左文圖(sticky)右作答雙欄、TTS 符號淨化＋斷句＋語速切換、田字格手寫描寫
 */
(function () {
  const STORAGE_KEY_V3 = 'lucy_exam_1151_progress_v3';
  const STORAGE_KEY_V2 = 'lucy_exam_1151_progress_v2';
  const STORAGE_KEY_V1 = 'lucy_exam_1151_progress_v1';
  const HOT_PACK_STORAGE_KEY = 'lucy_exam_1151_hotpack_v1';
  const EXAM_DATE_STR = '2027-01-11';
  const SUBJECT_ORDER = ['chinese', 'math', 'science', 'social', 'english'];
  const STATIC_CORE_IDS = new Set();
  const BOOSTER_IDS = new Set();
  let lastHotPackUpdatedAt = 0;
  let hotPackMeta = null;
  const PAIR_COLORS = ['#2563EB', '#D97706', '#0D9488', '#DB2777', '#7C3AED', '#EA580C'];
  const PAIR_LABELS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const DAILY_TARGET = 20;
  const COOLDOWN_MS = 8 * 3600 * 1000; // 8 小時跨時段防假懂冷卻期
  const IS_TOUCH = typeof window !== 'undefined' && (
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 0
  );

  // === MERGE EXTRA BANKS + v4.0 TEACHER PACK + v5.0 BOOSTER PACKS + HOT PACK ===
  function isValidQuestionObj(q) {
    return Boolean(q && typeof q === 'object' && q.id && q.type && q.prompt && q.answer !== undefined);
  }

  function mergePackItems(packItems, packId, isHot) {
    if (!packItems || typeof packItems !== 'object') return 0;
    let addedOrUpdated = 0;
    SUBJECT_ORDER.forEach((sid) => {
      const bank = window.EXAM_BANKS && window.EXAM_BANKS[sid];
      const list = packItems[sid];
      if (!bank || !Array.isArray(list)) return;
      list.forEach((rawQ) => {
        if (!isValidQuestionObj(rawQ)) return;
        const q = Object.assign({}, rawQ, { packId: packId || rawQ.packId || 'HOT', isHotPack: Boolean(isHot) });
        if (isHot && STATIC_CORE_IDS.has(q.id)) return; // Lock static core IDs against hot overwrite!
        const existingIdx = bank.questions.findIndex((x) => x.id === q.id);
        if (existingIdx >= 0) {
          if (isHot) {
            bank.questions[existingIdx] = q; // Idempotent in-place correction for hot-pack Qs
            BOOSTER_IDS.add(q.id);
            addedOrUpdated += 1;
          }
        } else {
          bank.questions.push(q);
          BOOSTER_IDS.add(q.id);
          addedOrUpdated += 1;
        }
      });
    });
    return addedOrUpdated;
  }

  function loadCachedHotPack() {
    try {
      const raw = localStorage.getItem(HOT_PACK_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function mergeExtraBanks() {
    const extra = window.EXAM_EXTRA || {};
    const v4 = window.EXAM_V4_PACK || {};
    SUBJECT_ORDER.forEach((sid) => {
      const bank = window.EXAM_BANKS && window.EXAM_BANKS[sid];
      if (!bank) return;
      const seen = new Set(bank.questions.map((q) => q.id));
      bank.questions.forEach((q) => { if (q && q.id) STATIC_CORE_IDS.add(q.id); });
      [extra[sid], v4[sid]].forEach((list) => {
        if (!Array.isArray(list)) return;
        list.forEach((q) => {
          if (isValidQuestionObj(q) && !seen.has(q.id)) {
            seen.add(q.id);
            STATIC_CORE_IDS.add(q.id);
            bank.questions.push(q);
          }
        });
      });
    });

    // Merge static modular Booster Packs (data/booster_packs.js)
    const packs = Array.isArray(window.EXAM_BOOSTER_PACKS) ? window.EXAM_BOOSTER_PACKS : [];
    packs.forEach((p) => {
      if (p && p.items) {
        mergePackItems(p.items, p.packId || 'P01', false);
        // Lock static booster IDs too
        SUBJECT_ORDER.forEach((sid) => {
          (p.items[sid] || []).forEach((q) => { if (q && q.id) STATIC_CORE_IDS.add(q.id); });
        });
      }
    });

    // Synchronously merge any cached Gist hot pack from localStorage (prevents cold-start race!)
    const cachedHot = loadCachedHotPack();
    if (cachedHot && cachedHot.items) {
      mergePackItems(cachedHot.items, cachedHot.packId || 'HOT', true);
      hotPackMeta = cachedHot;
      lastHotPackUpdatedAt = Number(cachedHot.updatedAt) || 0;
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // === PROGRESS LOAD & SCHEMA NORMALIZATION ===
  function defaultProgress() {
    return {
      version: 3,
      records: {},
      history: [],
      daily: {},
      prefs: { fontSize: 'md', eyecare: false, sound: true, speechRate: 1.0 }
    };
  }

  function normalizeProgressSchema(raw) {
    const base = defaultProgress();
    if (!raw || typeof raw !== 'object') return base;
    const out = {
      version: 3,
      records: (raw.records && typeof raw.records === 'object' && !Array.isArray(raw.records)) ? raw.records : {},
      history: Array.isArray(raw.history) ? raw.history.slice(-60) : [],
      daily: (raw.daily && typeof raw.daily === 'object' && !Array.isArray(raw.daily)) ? raw.daily : {},
      prefs: { ...base.prefs, ...(raw.prefs && typeof raw.prefs === 'object' ? raw.prefs : {}) },
      updatedAt: Number(raw.updatedAt) || 0
    };
    if (raw.rpg && typeof raw.rpg === 'object') out.rpg = raw.rpg;
    return out;
  }

  function loadProgress() {
    try {
      for (const k of [STORAGE_KEY_V3, STORAGE_KEY_V2, STORAGE_KEY_V1]) {
        const raw = localStorage.getItem(k);
        if (raw) {
          const norm = normalizeProgressSchema(JSON.parse(raw));
          if (k !== STORAGE_KEY_V3) saveProgress(norm, true);
          return norm;
        }
      }
    } catch (e) {
      console.warn('loadProgress failed', e);
    }
    return defaultProgress();
  }

  let storageWarned = false;
  function saveProgress(data, skipSync) {
    try {
      if (!skipSync) data.updatedAt = Date.now();
      // Trim daily logs older than 90 days to protect quota
      const keys = Object.keys(data.daily || {}).sort();
      if (keys.length > 90) {
        keys.slice(0, keys.length - 90).forEach((k) => delete data.daily[k]);
      }
      localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(data));
      if (!skipSync && window.CloudSync && typeof window.CloudSync.scheduleAutoSync === 'function') {
        window.CloudSync.scheduleAutoSync();
      }
    } catch (e) {
      if (!storageWarned) {
        storageWarned = true;
        const w = document.getElementById('storage-warn');
        if (w) w.classList.remove('hidden');
      }
    }
  }

  // === WEB AUDIO FEEDBACK (with iOS Safari resume!) ===
  const SoundFX = {
    ctx: null,
    play(type) {
      if (!state.progress.prefs.sound) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!this.ctx) this.ctx = new AudioCtx();
        if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
          this.ctx.resume().catch(() => {});
        }
        const now = this.ctx.currentTime;
        const beep = (freq, start, dur, gainVal) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + start);
          gain.gain.setValueAtTime(gainVal, now + start);
          gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + start);
          osc.stop(now + start + dur);
        };
        if (type === 'correct') { beep(587.33, 0, 0.12, 0.12); beep(880, 0.1, 0.18, 0.14); }
        else if (type === 'wrong') { beep(260, 0, 0.18, 0.1); }
        else if (type === 'fanfare') {
          beep(523.25, 0, 0.12, 0.12); beep(659.25, 0.11, 0.12, 0.12);
          beep(783.99, 0.22, 0.15, 0.12); beep(1046.5, 0.36, 0.28, 0.14);
        }
      } catch (_) {}
    }
  };

  // === SPEECH SYNTHESIS++ (Symbol cleaner + sentence chunk queue + iOS safe) ===
  function cleanTextForSpeech(raw) {
    let s = String(raw || '');
    s = s.replace(/□+/g, '，空格，');
    s = s.replace(/[【（(「『]\s*[】）)」』]/g, '，空格，');
    s = s.replace(/(\d+)\s*又\s*(\d+)\s*[/／]\s*(\d+)/g, '$1又$3分之$2');
    s = s.replace(/(\d+)\s*[/／]\s*(\d+)/g, '$2分之$1');
    s = s.replace(/[/／]/g, '，跟，');
    s = s.replace(/△/g, '三角形');
    s = s.replace(/∠/g, '角');
    s = s.replace(/＋/g, '加').replace(/－/g, '減').replace(/×/g, '乘以').replace(/÷/g, '除以');
    s = s.replace(/＝/g, '等於').replace(/＞/g, '大於').replace(/＜/g, '小於').replace(/→/g, '對應');
    s = s.replace(/[★☆🔥🎯💡⚡🎲🔁📌📐📖🔬🏛️]/g, '');
    return s;
  }

  const Speaker = {
    speaking: false,
    queue: [],
    lang: 'zh-TW',
    rateOverride: null,
    _currentUtter: null,
    _speakTimer: null,
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
    cachedVoice: null,
    cachedEnVoice: null,
    _loadVoices() {
      if (!this.supported || !window.speechSynthesis.getVoices) return;
      const vs = window.speechSynthesis.getVoices() || [];
      if (!vs.length) return;
      this.cachedVoice = vs.find((v) => /zh[-_]TW/i.test(v.lang)) || vs.find((v) => /zh/i.test(v.lang)) || null;
      this.cachedEnVoice = vs.find((v) => /en[-_]US/i.test(v.lang) && /Samantha|Alex|Aria|Zira|Jenny|Google US/i.test(v.name || ''))
        || vs.find((v) => /en[-_]US/i.test(v.lang))
        || vs.find((v) => /^en/i.test(v.lang))
        || null;
    },
    init() {
      if (!this.supported) return;
      this._loadVoices();
      if ('onvoiceschanged' in window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
      }
    },
    stop() {
      if (this._speakTimer) { clearTimeout(this._speakTimer); this._speakTimer = null; }
      this.queue = [];
      this.speaking = false;
      this._currentUtter = null;
      this.rateOverride = null;
      if (this.supported) {
        try {
          if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
            window.speechSynthesis.cancel();
          }
        } catch (_) {}
      }
      const btn = document.getElementById('btn-tts');
      if (btn) btn.textContent = '🔊 朗讀';
    },
    _startQueue(chunks, lang, rateOverride) {
      const wasActive = this.supported && (window.speechSynthesis.speaking || window.speechSynthesis.pending);
      this.stop();
      if (!chunks || chunks.length === 0) return;
      if (!this.cachedVoice || !this.cachedEnVoice) this._loadVoices();
      this.queue = chunks.slice();
      this.lang = lang || 'zh-TW';
      this.rateOverride = rateOverride || null;
      this.speaking = true;
      const btn = document.getElementById('btn-tts');
      if (btn) btn.textContent = '⏹️ 停止';
      if (wasActive) {
        this._speakTimer = setTimeout(() => {
          this._speakTimer = null;
          this._speakNext();
        }, 60);
      } else {
        this._speakNext();
      }
    },
    toggle(rawText) {
      if (!this.supported) return;
      if (this.speaking) { this.stop(); return; }
      const cleaned = cleanTextForSpeech(rawText);
      // Split into short chunks (no lookbehind for iPadOS < 16.4!) so Safari never cuts off after 15s
      const chunks = (cleaned.match(/[^。！？\n]+[。！？\n]?/g) || []).map((x) => x.trim()).filter(Boolean);
      this._startQueue(chunks, 'zh-TW', null);
    },
    _speakNext() {
      if (!this.speaking || this.queue.length === 0) { this.stop(); return; }
      const chunk = this.queue.shift();
      const utter = new SpeechSynthesisUtterance(chunk);
      utter.lang = this.lang;
      if (this.lang === 'en-US') {
        utter.rate = this.rateOverride || Math.min(1.0, (state.progress.prefs.speechRate || 1.0) * 0.92);
        if (this.cachedEnVoice) utter.voice = this.cachedEnVoice;
      } else {
        utter.rate = state.progress.prefs.speechRate || 1.0;
        if (this.cachedVoice) utter.voice = this.cachedVoice;
      }
      this._currentUtter = utter;
      utter.onend = () => {
        if (this._currentUtter === utter) this._speakNext();
      };
      utter.onerror = () => {
        if (this._currentUtter === utter) this.stop();
      };
      window.speechSynthesis.speak(utter);
    },
    playEnglish(rawText, rateOverride) {
      if (!this.supported) {
        alert('這台裝置的瀏覽器不支援語音朗讀，建議使用 Safari 或 Chrome 開啟！');
        return;
      }
      const s = String(rawText || '').trim();
      if (!s) return;
      // Chunk English passages by sentence without breaking decimal numbers (e.g. 3.5)
      const chunks = (s.match(/[^.!?\n]+(?:[.!?]+(?=\s|$)|\n?)/g) || [s]).map((x) => x.trim()).filter(Boolean);
      this._startQueue(chunks, 'en-US', rateOverride || null);
    }
  };

  // === NORMALIZATION & RATIONAL EQUIVALENCE (Fixes P0 #2 & QA variant chars!) ===
  const UNIT_STRIP_RE = /(平方公分|毫公升|公分|公尺|公里|公升|公斤|公克|毫升|分鐘|小時|元|顆|盒|件|杯|度|°|人|包|條|瓶|袋|個|張|本|隻|枝|塊|片|箱|罐)/g;
  const VARIANT_CHAR_MAP = {
    '臺': '台', '溼': '濕', '裡': '裏', '汙': '污', '著': '着', '為': '爲',
    '啓': '啟', '嚐': '嘗', '脣': '唇', '溫': '温', '線': '綫', '沈': '沉'
  };

  function normalizeVariantChars(s) {
    return s.replace(/[臺溼裡汙著為啓嚐脣溫線沈]/g, (ch) => VARIANT_CHAR_MAP[ch] || ch);
  }

  function normalizeText(str) {
    if (str == null) return '';
    let s = String(str).trim().replace(/[\uFF01-\uFF5E]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0xFEE0)
    );
    return s.replace(/\u3000/g, ' ').replace(/\s+/g, ' ');
  }

  function parseRational(str) {
    const s = normalizeText(str).replace(UNIT_STRIP_RE, '').trim();
    let m = s.match(/^(\d+)\s*(?:又|\s)\s*(\d+)\s*\/\s*(\d+)$/);
    if (m) {
      const whole = parseInt(m[1], 10), fNum = parseInt(m[2], 10), den = parseInt(m[3], 10);
      if (den === 0) return null;
      return {
        num: whole * den + fNum, den,
        isMixed: true,
        isProperMixed: fNum > 0 && fNum < den,
        isImproper: false
      };
    }
    m = s.match(/^(\d+)\s*\/\s*(\d+)$/);
    if (m) {
      const num = parseInt(m[1], 10), den = parseInt(m[2], 10);
      if (den === 0) return null;
      return {
        num, den,
        isMixed: false,
        isProperMixed: false,
        isImproper: num >= den
      };
    }
    if (/^\d+$/.test(s)) {
      return { num: parseInt(s, 10), den: 1, isMixed: false, isProperMixed: true, isImproper: false, isInt: true };
    }
    return null;
  }

  function normalizeFillForCompare(str, inputMode, isFraction, caseSensitive) {
    if (inputMode === 'english') {
      const cleaned = normalizeText(str).replace(/[.,!?;:'"()]/g, '').trim();
      return caseSensitive ? cleaned : cleaned.toLowerCase();
    }
    let s = normalizeText(str);
    s = s.replace(/^(\d+)\s+(\d+\s*\/\s*\d+)$/, '$1又$2');
    s = s.replace(/\s*又\s*/g, '又').replace(/\s*\/\s*/g, '/');
    if (inputMode === 'decimal' || inputMode === 'numeric') {
      s = s.replace(UNIT_STRIP_RE, '').trim();
      if (/^-?\d+(\.\d+)?$/.test(s)) return String(parseFloat(s));
    }
    if (!isFraction) {
      s = normalizeVariantChars(s).replace(/[、,，;；/／。「」『』\s]/g, '');
    } else {
      s = s.replace(/[、,，\s]/g, '');
    }
    return s;
  }

  function getRecordKey(q) {
    if (!q) return '';
    return q.isDynamic ? `dyn:${q.mathGeneratorKey || q.conceptGroup || q.subjectId}` : q.id;
  }

  function getAllQuestionsFlat() {
    const out = [];
    SUBJECT_ORDER.forEach((sid) => {
      const bank = window.EXAM_BANKS && window.EXAM_BANKS[sid];
      if (!bank) return;
      bank.questions.forEach((q) => out.push({ ...q, subjectId: sid, subjectName: bank.name }));
    });
    return out;
  }

  function getQuestionById(qid) {
    return getAllQuestionsFlat().find((q) => q.id === qid) || null;
  }

  function getUnitName(subjectId, unitId) {
    const bank = window.EXAM_BANKS && window.EXAM_BANKS[subjectId];
    if (!bank) return unitId;
    const u = bank.units.find((x) => x.id === unitId);
    return u ? u.name : unitId;
  }

  const state = {
    progress: loadProgress(),
    config: { subject: 'chinese', units: [], difficulty: 'all', mode: 'instant', count: 10 },
    mistakeFilter: 'all',
    cramTab: 'ref', // 'ref' (必考寶典) | 'personal' (個人錯題)
    cramFilter: 'all',
    cramMasked: false,
    session: null,
    timerInterval: null
  };

  function syncTopbarHeight() {
    const tb = document.getElementById('top-bar');
    if (tb) document.documentElement.style.setProperty('--topbar-h', tb.offsetHeight + 'px');
  }

  function applyPrefs() {
    const p = state.progress.prefs;
    document.body.dataset.theme = p.eyecare ? 'eyecare' : '';
    document.body.dataset.fontsize = p.fontSize || 'md';
    const bSound = document.getElementById('btn-sound');
    if (bSound) { bSound.textContent = p.sound ? '🔔' : '🔇'; bSound.classList.toggle('active', p.sound); }
    const bEye = document.getElementById('btn-eyecare');
    if (bEye) bEye.classList.toggle('active', p.eyecare);
    const bFont = document.getElementById('btn-fontsize');
    if (bFont) bFont.textContent = p.fontSize === 'xl' ? 'A++' : p.fontSize === 'lg' ? 'A+' : 'A';
    const bRate = document.getElementById('btn-tts-rate');
    if (bRate) bRate.textContent = (p.speechRate || 1.0).toFixed(2).replace(/\.00$/, '.0') + 'x';
    requestAnimationFrame(syncTopbarHeight);
  }

  // === SPACED REPETITION TIERS (4-Level Mastery!) ===
  function getMasteryTier(rec) {
    if (!rec) return { code: 'unseen', stars: '☆☆☆', label: '未練習' };
    if (!rec.activeMistake) return { code: 'mastered', stars: '★★★', label: '已畢業' };
    const now = Date.now();
    if ((rec.streak || 0) === 0) return { code: 'weak', stars: '☆☆☆', label: '🔥 待攻克' };
    const isDue = !rec.nextReviewAt || rec.nextReviewAt <= now || (rec.lastIndependentDateKey && rec.lastIndependentDateKey !== todayKey());
    if (isDue) return { code: 'due', stars: '★★☆', label: '⏰ 今日到期！獨立對 1 次畢業' };
    return { code: 'cooldown', stars: '★☆☆', label: '🌱 剛練過・明日再驗證' };
  }

  function getActiveMistakeEntries(subjectFilter) {
    const entries = [];
    Object.entries(state.progress.records).forEach(([key, rec]) => {
      if (!rec || !rec.activeMistake) return;
      if (subjectFilter && subjectFilter !== 'all' && rec.subjectId !== subjectFilter) return;
      const staticQ = key.startsWith('dyn:') ? null : getQuestionById(key);
      if (!key.startsWith('dyn:') && !staticQ) return;
      entries.push({ key, rec, staticQ, tier: getMasteryTier(rec) });
    });
    return entries;
  }

  function bumpDaily(field) {
    const k = todayKey();
    if (!state.progress.daily[k]) state.progress.daily[k] = { answered: 0, mastered: 0 };
    state.progress.daily[k][field] = (state.progress.daily[k][field] || 0) + 1;
  }

  function canHaveVariant(q) {
    if (!q) return false;
    if (q.subjectId === 'math' && q.mathGeneratorKey) return true;
    if (window.VARIANT_ENGINE && window.VARIANT_ENGINE.hasConceptGenerator(q)) return true;
    const bank = window.EXAM_BANKS && window.EXAM_BANKS[q.subjectId];
    if (bank && q.conceptGroup) {
      return bank.questions.some((x) => x.conceptGroup === q.conceptGroup && x.id !== q.id);
    }
    return false;
  }

  // === RECORD ATTEMPT (Fixes P0 #1 + Anti-Fake-Graduation + Hint Tracking!) ===
  function applyCorrectCredit(rec, isVariantOrDyn, usedHint) {
    const now = Date.now();
    const tKey = todayKey();
    if (usedHint) {
      rec.hintUsedCount = (rec.hintUsedCount || 0) + 1;
      rec.assistedCorrect = (rec.assistedCorrect || 0) + 1;
      return { graduated: false, cooled: false, assisted: true };
    }
    if (isVariantOrDyn) rec.variantPassed = true;

    // Cross-session check: 2nd streak requires either different day OR >= 8h cooldown since 1st independent correct!
    const alreadyHas1 = (rec.streak || 0) >= 1;
    const inCooldown = alreadyHas1 && rec.lastIndependentDateKey === tKey && rec.lastIndependentAt && (now - rec.lastIndependentAt < COOLDOWN_MS);
    if (inCooldown) {
      return { graduated: false, cooled: true, assisted: false };
    }

    rec.streak = (rec.streak || 0) + 1;
    rec.lastIndependentAt = now;
    rec.lastIndependentDateKey = tKey;
    rec.nextReviewAt = now + COOLDOWN_MS;

    const needsVariant = Boolean(rec.hasVariantSupport);
    if (rec.activeMistake && rec.streak >= 2 && (!needsVariant || rec.variantPassed)) {
      rec.activeMistake = false;
      bumpDaily('mastered');
      return { graduated: true, cooled: false, assisted: false };
    }
    return { graduated: false, cooled: false, assisted: false };
  }

  function recordAttempt(q, isCorrect, usedHint, elapsedSec) {
    const key = getRecordKey(q);
    const rec = state.progress.records[key] || {
      subjectId: q.subjectId || state.config.subject,
      unit: q.unit,
      concept: q.concept,
      conceptGroup: q.conceptGroup || '',
      generatorKey: q.mathGeneratorKey || '',
      isDynamic: Boolean(q.isDynamic),
      hasVariantSupport: canHaveVariant(q),
      attempts: 0,
      wrongCount: 0,
      streak: 0,
      variantPassed: false,
      activeMistake: false,
      lastAt: 0,
      nextReviewAt: 0,
      lastIndependentAt: 0,
      lastIndependentDateKey: '',
      hintUsedCount: 0,
      assistedCorrect: 0,
      timeSamples: 0,
      totalSec: 0,
      avgSec: 0,
      rushWrongs: 0,
      errorReasons: { careless: 0, misread: 0, concept: 0 }
    };
    rec.attempts += 1;
    rec.lastAt = Date.now();
    rec.hasVariantSupport = canHaveVariant(q);
    const cleanSec = (typeof elapsedSec === 'number' && !isNaN(elapsedSec) && elapsedSec > 0)
      ? Math.min(600, Math.max(1, Math.round(elapsedSec)))
      : 0;
    if (cleanSec > 0) {
      rec.timeSamples = (Number(rec.timeSamples) || 0) + 1;
      rec.totalSec = (Number(rec.totalSec) || 0) + cleanSec;
      rec.avgSec = Math.round(rec.totalSec / rec.timeSamples);
    }
    bumpDaily('answered');

    let outcome = { graduated: false, cooled: false, assisted: false };
    const isVariantOrDyn = Boolean(q.isVariant || q.isDynamic);

    if (isCorrect) {
      outcome = applyCorrectCredit(rec, isVariantOrDyn, usedHint);
      // Guard: ONLY credit parent if _parentMistakeKey !== key (Fixes P0 #1 +2 streak bug!)
      if (q._parentMistakeKey && q._parentMistakeKey !== key && state.progress.records[q._parentMistakeKey]) {
        const pOutcome = applyCorrectCredit(state.progress.records[q._parentMistakeKey], true, usedHint);
        if (pOutcome.graduated) outcome.graduated = true;
      }
    } else {
      rec.wrongCount += 1;
      if (cleanSec > 0 && cleanSec < 15) {
        rec.rushWrongs = (Number(rec.rushWrongs) || 0) + 1;
      }
      rec.streak = 0;
      rec.variantPassed = false;
      rec.activeMistake = true;
      rec.nextReviewAt = Date.now();
      if (usedHint) rec.hintUsedCount = (rec.hintUsedCount || 0) + 1;
      // Reset parent streak on variant miss!
      if (q._parentMistakeKey && q._parentMistakeKey !== key && state.progress.records[q._parentMistakeKey]) {
        const pRec = state.progress.records[q._parentMistakeKey];
        pRec.streak = 0;
        pRec.nextReviewAt = Date.now();
      }
    }

    state.progress.records[key] = rec;
    saveProgress(state.progress);
    return { key, outcome };
  }

  // === SAFE OPTION SHUFFLING (Fixes QA false-positive '都是' lock!) ===
  const LOCK_PATTERN = /(以上皆|上述皆|以上兩者|上述兩者|前兩者|兩者皆|皆正確|皆錯誤|都不對|全都是|全都不是|以上都是|以上都不是|都不是分數|完全無法判斷|無法判斷)/;

  function prepareQuestionInstance(rawQ, shouldShuffleOptions) {
    const q = JSON.parse(JSON.stringify(rawQ));
    if (q.type === 'match') {
      q._shuffledRightOrder = shuffle(q.matchRight.map((_, idx) => idx));
      return q;
    }
    if (shouldShuffleOptions && (q.type === 'single' || q.type === 'multi') && Array.isArray(q.options) && q.options.length > 1 && !q.keepOptionOrder) {
      const lastLocked = LOCK_PATTERN.test(q.options[q.options.length - 1]);
      const anyMiddleLocked = q.options.slice(0, -1).some((o) => LOCK_PATTERN.test(o));
      if (!anyMiddleLocked) {
        const movableCount = lastLocked ? q.options.length - 1 : q.options.length;
        const order = shuffle(Array.from({ length: movableCount }, (_, i) => i));
        if (lastLocked) order.push(q.options.length - 1);
        q.options = order.map((oldIdx) => rawQ.options[oldIdx]);
        if (q.type === 'single') q.answer = order.indexOf(rawQ.answer);
        else q.answer = rawQ.answer.map((oldIdx) => order.indexOf(oldIdx)).sort((a, b) => a - b);
      }
    }
    return q;
  }

  function findVariantForQuestion(q, excludeIds) {
    if (!q) return null;
    if (q.subjectId === 'math' && q.mathGeneratorKey && window.MATH_GENERATOR) {
      const dyn = window.MATH_GENERATOR.generateByKey(q.mathGeneratorKey);
      dyn.subjectId = 'math'; dyn.subjectName = '數學'; dyn.isVariant = true;
      return dyn;
    }
    const bank = window.EXAM_BANKS && window.EXAM_BANKS[q.subjectId || state.config.subject];
    if (bank && q.conceptGroup) {
      const candidates = bank.questions.filter(
        (x) => x.conceptGroup === q.conceptGroup && x.id !== q.id && !excludeIds.has(x.id)
      );
      if (candidates.length > 0) {
        const picked = candidates[Math.floor(Math.random() * candidates.length)];
        return { ...picked, subjectId: bank.id, subjectName: bank.name, isVariant: true };
      }
    }
    if (window.VARIANT_ENGINE) {
      return window.VARIANT_ENGINE.generateForQuestion(q);
    }
    return null;
  }

  // === RENDER HOME ===
  function getBoosterQuestionList() {
    const out = [];
    const seen = new Set();
    const allQs = getAllQuestionsFlat();
    const packs = Array.isArray(window.EXAM_BOOSTER_PACKS) ? window.EXAM_BOOSTER_PACKS : [];
    const latest = packs.length > 0 ? packs[packs.length - 1] : null;
    const latestList = [];

    // Newest-first tiering: Latest static pack (e.g. P04) + Cloud Hot Pack -> P03 -> P02 -> P01
    if (latest) {
      allQs.filter((q) => q.packId === latest.packId && !q.isHotPack).forEach((q) => {
        if (!seen.has(q.id)) { seen.add(q.id); out.push(q); latestList.push(q); }
      });
    }
    const hotQs = [];
    allQs.filter((q) => q.isHotPack).forEach((q) => {
      if (!seen.has(q.id)) { seen.add(q.id); out.push(q); hotQs.push(q); }
    });
    for (let i = packs.length - 2; i >= 0; i--) {
      const pid = packs[i].packId;
      allQs.filter((q) => q.packId === pid && !q.isHotPack).forEach((q) => {
        if (!seen.has(q.id)) { seen.add(q.id); out.push(q); }
      });
    }
    const hasHot = Boolean(hotPackMeta && hotPackMeta.items && hotQs.length > 0);
    return { list: out, latest, latestList, hotQs, hasHot };
  }

  function renderCountdownStamp() {
    const el = document.getElementById('exam-countdown-badge');
    if (!el) return;
    const now = new Date();
    const target = new Date(EXAM_DATE_STR + 'T00:00:00');
    const diffDays = Math.max(0, Math.ceil((target.getTime() - now.getTime()) / (24 * 3600 * 1000)));
    const activeDays = Object.entries(state.progress.daily || {}).filter(([, v]) => v && (v.answered || 0) > 0).length;
    const stamps = Math.min(10, activeDays);
    el.textContent = diffDays === 0
      ? `🏁 期末考加油！集章 ${stamps}/10`
      : `⏳ 倒數 ${diffDays} 天・集章 ${stamps}/10${stamps >= 3 ? ' ⭐' : ''}`;
  }

  // === v5.1 SMART UNSEEN-FIRST QUEUE HELPERS ===
  function classifyQuestionStatus(q) {
    const rec = q && state.progress.records[q.id];
    if (!rec || (rec.attempts || 0) === 0) return 'unseen';
    if (rec.activeMistake) return 'mistake';
    return 'mastered';
  }

  function isSkipMasteredOn() {
    const el = document.getElementById('chk-skip-mastered');
    return el ? el.checked : true;
  }

  function orderCandidatesByTier(list, skipMastered, prioritizeHard) {
    const sortSub = (arr) => {
      if (!prioritizeHard) return shuffle(arr);
      return shuffle(arr.filter((q) => q.isTeacherChallenge)).concat(
        shuffle(arr.filter((q) => !q.isTeacherChallenge && q.difficulty === 'hard')),
        shuffle(arr.filter((q) => !q.isTeacherChallenge && q.difficulty !== 'hard'))
      );
    };
    if (!skipMastered) return sortSub(list);
    const unseen = [];
    const mistakes = [];
    const mastered = [];
    const now = Date.now();
    list.forEach((q) => {
      const st = classifyQuestionStatus(q);
      if (st === 'unseen') unseen.push(q);
      else if (st === 'mistake') mistakes.push(q);
      else mastered.push(q);
    });
    mistakes.sort((a, b) => {
      const ra = state.progress.records[a.id] || {};
      const rb = state.progress.records[b.id] || {};
      const aDue = (!ra.nextReviewAt || ra.nextReviewAt <= now) ? 1 : 0;
      const bDue = (!rb.nextReviewAt || rb.nextReviewAt <= now) ? 1 : 0;
      if (aDue !== bDue) return bDue - aDue;
      return (rb.wrongCount || 0) - (ra.wrongCount || 0);
    });
    return sortSub(unseen).concat(mistakes, sortSub(mastered));
  }

  function renderHome() {
    applyPrefs();
    renderCountdownStamp();
    if (window.LucyRPG) LucyRPG.renderHomeBar(state.progress);
    const today = state.progress.daily[todayKey()] || { answered: 0, mastered: 0 };
    document.getElementById('daily-progress-text').textContent = `${today.answered} / ${DAILY_TARGET} 題`;
    document.getElementById('daily-progress-fill').style.width = `${Math.min(100, Math.round((today.answered / DAILY_TARGET) * 100))}%`;
    document.getElementById('daily-sub-text').textContent =
      today.answered >= DAILY_TARGET
        ? `🏆 今日目標達成！已克服 ${today.mastered} 題錯題，太厲害了！`
        : `今日已克服 ${today.mastered} 題錯題・再寫 ${DAILY_TARGET - today.answered} 題達標！`;

    // Tonight's 15-min prescription tip
    const allMistakes = getActiveMistakeEntries('all');
    const dueCount = allMistakes.filter((e) => e.tier.code === 'due').length;
    const weakCount = allMistakes.filter((e) => e.tier.code === 'weak').length;
    const rCounts = getReasonTotals();
    let tip = '💡 家長陪伴小提示：鼓勵 Lucy 先自己思考，卡住時再點「💡 先想一下」拿不爆雷提示！';
    if (rCounts.misread > 0 && rCounts.misread >= rCounts.concept && rCounts.misread >= rCounts.careless) {
      tip = '💡 家長陪伴提示：近期「沒看清題目」比例最高，陪寫時請讓 Lucy 先把最後一句念出來再答！';
    } else if (rCounts.careless > 0 && rCounts.careless >= rCounts.concept) {
      tip = '💡 家長陪伴提示：近期「粗心算錯」較多，提醒 Lucy 打開計算紙寫整齊直式並驗算！';
    } else if (rCounts.concept > 0) {
      tip = '💡 家長陪伴提示：有觀念不熟的考點，建議先花 2 分鐘翻「🚑 必考寶典」遮罩抽考再開始！';
    }
    document.getElementById('rx-summary-text').textContent =
      dueCount > 0
        ? `今日有 ${dueCount} 題到期必驗證 ＋ ${weakCount} 題待攻克，一鍵開出今晚黃金 10 題處方！`
        : '自動組合弱點觀念 ＋ 未練單元補漏 ＋ 動態變形題（10 題防背答案）！';
    document.getElementById('rx-parent-tip').textContent = tip;

    // v5.0-v5.91 Multi-Pack Modular Booster Card (Shows latest pack + ALL unseen booster/hot packs!)
    const bCard = document.getElementById('booster-card');
    if (bCard) {
      const { list: bList, latest, latestList, hotQs, hasHot } = getBoosterQuestionList();
      if (bList.length > 0) {
        const isDone = (q) => Boolean(state.progress.records[q.id] && state.progress.records[q.id].attempts > 0);
        const doneCnt = bList.filter(isDone).length;
        const remainCnt = Math.max(0, bList.length - doneCnt);
        const latestRemain = latestList.filter((q) => !isDone(q)).length;
        const hotRemain = hotQs.filter((q) => !isDone(q)).length;
        let titleTxt = '🎁 最新弱點補充包';
        if (latest && hasHot && hotRemain > 0) {
          titleTxt = `🎁 ${latest.shortTitle || latest.packId} ＋ 雲端熱推 ${hotPackMeta.shortTitle || hotPackMeta.packId}`;
        } else if (latest) {
          titleTxt = `🎁 新關卡 ${latest.shortTitle || latest.packId}`;
        } else if (hasHot && hotPackMeta && hotPackMeta.title) {
          titleTxt = `🎁 ${hotPackMeta.title}`;
        }
        document.getElementById('booster-title').textContent = titleTxt;
        document.getElementById('booster-count-pill').textContent = remainCnt > 0
          ? `共剩 ${remainCnt} 題未寫（最新 ${latest ? latest.packId : '包'} 剩 ${latestRemain}/${latestList.length}）`
          : `🏆 全破！${bList.length}/${bList.length} 題`;
        document.getElementById('booster-desc').textContent =
          (latest && latest.desc) || (hasHot && hotPackMeta && hotPackMeta.desc) || '針對近期錯題量身打造，優先出零舊題！';
        document.getElementById('booster-progress-fill').style.width = `${Math.round((doneCnt / bList.length) * 100)}%`;
        const hotPill = document.getElementById('booster-hot-pill');
        if (hotPill) hotPill.classList.toggle('hidden', !hasHot);
        bCard.classList.remove('hidden');
      } else {
        bCard.classList.add('hidden');
      }
    }

    const totalMistakes = allMistakes.length;
    const navBadge = document.getElementById('nav-mistake-badge');
    const banner = document.getElementById('mistake-banner');
    if (totalMistakes > 0) {
      navBadge.textContent = totalMistakes;
      navBadge.classList.remove('hidden');
      document.getElementById('banner-mistake-title').textContent =
        dueCount > 0
          ? `⏰ 今日有 ${dueCount} 題已到期必驗證！（另共有 ${totalMistakes} 題待加強）`
          : `🔥 有 ${totalMistakes} 題待加強錯題！`;
      banner.classList.remove('hidden');
    } else {
      navBadge.classList.add('hidden');
      banner.classList.add('hidden');
    }

    const grid = document.getElementById('subject-grid');
    grid.innerHTML = '';
    SUBJECT_ORDER.forEach((sid) => {
      const bank = window.EXAM_BANKS[sid];
      if (!bank) return;
      const wrongNum = getActiveMistakeEntries(sid).length;
      const unseenNum = bank.questions.filter((q) => classifyQuestionStatus(q) === 'unseen').length;
      const card = document.createElement('button');
      card.className = 'subject-card' + (state.config.subject === sid ? ' selected' : '');
      card.style.setProperty('--subj-color', bank.color);
      card.style.setProperty('--subj-soft', bank.accentSoft);
      card.onclick = () => {
        state.config.subject = sid;
        state.config.units = [];
        renderHome();
      };
      card.innerHTML = `
        <div class="subj-top">
          <span class="subj-icon">${bank.icon}</span>
          <span class="subj-count">${unseenNum > 0 ? `🆕 剩 ${unseenNum} 新題` : `✅ ${bank.questions.length} 題全破`}</span>
        </div>
        <div class="subj-name">${escapeHtml(bank.name)}</div>
        <div class="subj-pub">${escapeHtml(bank.publisher)}</div>
        <div class="subj-scope">${escapeHtml(bank.scopeLabel)}</div>
        ${wrongNum > 0 ? `<div class="subj-wrong-tag">待加強 ${wrongNum} 題</div>` : ''}
      `;
      grid.appendChild(card);
    });

    renderConfigPanel();
  }

  function renderConfigPanel() {
    const bank = window.EXAM_BANKS[state.config.subject];
    document.getElementById('cfg-icon').textContent = bank.icon;
    document.getElementById('cfg-subject-name').textContent = `${bank.name}（${bank.examTitle}）`;
    document.getElementById('cfg-subject-meta').textContent = `${bank.publisher} ｜ 範圍：${bank.scopeLabel}`;

    const chips = document.getElementById('unit-chips');
    chips.innerHTML = '';
    const allChip = document.createElement('button');
    allChip.className = 'chip' + (state.config.units.length === 0 ? ' active' : '');
    const allUnseen = bank.questions.filter((q) => classifyQuestionStatus(q) === 'unseen').length;
    allChip.textContent = allUnseen > 0 ? `✨ 全部期末單元 (新${allUnseen})` : '✨ 全部期末單元 ✅';
    allChip.onclick = () => { state.config.units = []; renderConfigPanel(); };
    chips.appendChild(allChip);

    bank.units.forEach((u) => {
      const btn = document.createElement('button');
      const isSelected = state.config.units.includes(u.id);
      const uUnseen = bank.questions.filter((q) => q.unit === u.id && classifyQuestionStatus(q) === 'unseen').length;
      btn.className = 'chip' + (isSelected ? ' active' : '');
      btn.textContent = uUnseen > 0 ? `${u.name} (新${uUnseen})` : `${u.name} ✅`;
      btn.onclick = () => {
        if (isSelected) state.config.units = state.config.units.filter((x) => x !== u.id);
        else state.config.units.push(u.id);
        renderConfigPanel();
      };
      chips.appendChild(btn);
    });

    ['diff-seg', 'mode-seg', 'count-seg'].forEach((id) => {
      const mapKey = id === 'diff-seg' ? 'difficulty' : id === 'mode-seg' ? 'mode' : 'count';
      document.querySelectorAll(`#${id} .seg-btn`).forEach((btn) => {
        btn.classList.toggle('active', String(state.config[mapKey]) === String(btn.dataset.val));
      });
    });

    const pool = getFilteredPool();
    const unseenCnt = pool.filter((q) => classifyQuestionStatus(q) === 'unseen').length;
    const mistakeCnt = pool.filter((q) => classifyQuestionStatus(q) === 'mistake').length;
    const masteredCnt = pool.length - unseenCnt - mistakeCnt;
    const skipOn = isSkipMasteredOn();
    document.getElementById('cfg-available-hint').textContent =
      `🆕 剩 ${unseenCnt} 題沒寫過 ｜ 🔥 ${mistakeCnt} 題舊錯題 ｜ ✅ 已過關 ${masteredCnt} 題（${skipOn ? '自動跳過' : '包含抽題'}）`;

    const btnFull = document.getElementById('btn-full-mock');
    const btnQuick = document.getElementById('btn-quick-mock');
    if (btnFull) {
      btnFull.textContent = state.config.subject === 'english'
        ? '🏆 40題・40分 ESL 期末考（含聽力）'
        : '🏆 40題・60分擬真大考';
    }
    if (btnQuick) {
      btnQuick.textContent = state.config.subject === 'english'
        ? '⏱️ 20題・20分 ESL 速戰模擬'
        : '⏱️ 20題・35分速戰模擬';
    }
  }

  function getFilteredPool(subjectOverride, unitsOverride, diffOverride) {
    const sid = subjectOverride || state.config.subject;
    const units = unitsOverride !== undefined ? unitsOverride : state.config.units;
    const diff = diffOverride !== undefined ? diffOverride : state.config.difficulty;
    const bank = window.EXAM_BANKS[sid];
    if (!bank) return [];
    return bank.questions
      .filter((q) => {
        if (units.length > 0 && !units.includes(q.unit)) return false;
        if (diff === 'teacher') return Boolean(q.isTeacherChallenge || q.passage || q.svg || q.audioText);
        if (diff !== 'all' && q.difficulty !== diff) return false;
        return true;
      })
      .sort((a, b) => (diff === 'teacher' ? (Number(Boolean(b.isTeacherChallenge)) - Number(Boolean(a.isTeacherChallenge))) : 0))
      .map((q) => ({ ...q, subjectId: bank.id, subjectName: bank.name }));
  }

  // === MOCK FINAL EXAM TIMER ===
  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function startMockTimer() {
    stopTimer();
    const s0 = state.session;
    const limitMin = (s0 && s0.timeLimitMin) ? s0.timeLimitMin : 35;
    const timerEl = document.getElementById('quiz-timer-text');
    if (timerEl && s0 && !s0.timerHidden) timerEl.textContent = `⏱️ ${String(limitMin).padStart(2, '0')}:00`;
    state.timerInterval = setInterval(() => {
      const s = state.session;
      if (!s || !s.isMockExam || s.completed) { stopTimer(); return; }
      const lim = s.timeLimitMin || 35;
      const elapsedSec = Math.floor((Date.now() - s.startedAt) / 1000);
      const remain = Math.max(0, lim * 60 - elapsedSec);
      const mm = String(Math.floor(remain / 60)).padStart(2, '0');
      const ss = String(remain % 60).padStart(2, '0');
      const el = document.getElementById('quiz-timer-text');
      if (el) el.textContent = s.timerHidden ? '⏱️ 已隱藏' : `⏱️ ${mm}:${ss}`;
      if (remain === 0 && !s.timeoutNotified) {
        s.timeoutNotified = true;
        alert(`⏰ ${lim} 分鐘模擬考時間到囉！別緊張，把剩下的題目穩穩寫完再交卷就好！`);
      }
    }, 1000);
  }

  function flushCurrentQuestionTime() {
    const s = state.session;
    if (!s || s.completed) return;
    const now = Date.now();
    const entered = s.questionEnteredAt || now;
    const delta = Math.min(600, Math.max(0, (now - entered) / 1000));
    if (!s.questionTimes) s.questionTimes = {};
    s.questionTimes[s.index] = (s.questionTimes[s.index] || 0) + delta;
    s.questionEnteredAt = now;
  }

  // === QUIZ SESSION ENGINE ===
  function startSession(title, questions, mode, subjectTag, opts) {
    if (!questions || questions.length === 0) {
      alert('目前條件下沒有符合的題目，請放寬難度或單元篩選！');
      return;
    }
    const o = opts || {};
    const forceShuffle = o.forceShuffle !== undefined
      ? o.forceShuffle
      : (document.getElementById('chk-mix-dynamic') ? document.getElementById('chk-mix-dynamic').checked : true);
    Speaker.stop();
    stopTimer();
    if (window.Scratchpad) Scratchpad.clear();

    state.session = {
      title,
      subjectTag: subjectTag || state.config.subject,
      mode,
      isMockExam: Boolean(o.isMockExam),
      timeLimitMin: o.timeLimitMin || 35,
      isTeacherMode: Boolean(o.isTeacherMode),
      timerHidden: false,
      timeoutNotified: false,
      startedAt: Date.now(),
      questionEnteredAt: Date.now(),
      questionTimes: {},
      questions: questions.map((q) => prepareQuestionInstance(q, forceShuffle)),
      index: 0,
      answers: {},
      graded: {},
      flagged: {},
      reasonTagged: {},
      hintLevel: {},      // idx -> 0 | 1 | 2
      useOsKeyboard: {},  // idx -> boolean (for touch Math keypad toggle)
      combo: 0,
      matchPickLeft: null,
      completed: false
    };
    switchView('quiz');
    renderQuestion();
    if (state.session.isMockExam) startMockTimer();
  }

  function formatCorrectAnswerText(q) {
    if (q.type === 'single') return q.options[q.answer];
    if (q.type === 'tf') return q.answer ? '⭕ 正確（O）' : '❌ 錯誤（X）';
    if (q.type === 'multi') return q.answer.map((i) => `(${i + 1}) ${q.options[i]}`).join('、');
    if (q.type === 'fill') return q.answer[0];
    if (q.type === 'match') {
      return q.matchLeft.map((l, i) => `「${l}」→「${q.matchRight[q.answer[i]]}」`).join('；');
    }
    return '';
  }

  // Fixes P0 #2: Strict mixed vs improper fraction rules + multi numeric sort + variant chars!
  function evaluateAnswer(q, userAns) {
    if (userAns == null) return false;
    if (q.type === 'single' || q.type === 'tf') return userAns === q.answer;
    if (q.type === 'multi') {
      if (!Array.isArray(userAns)) return false;
      const a = userAns.slice().sort((x, y) => x - y).join(',');
      const b = q.answer.slice().sort((x, y) => x - y).join(',');
      return a === b;
    }
    if (q.type === 'fill') {
      const isFracQ = q.inputMode !== 'english' && (q.answer.some((a) => String(a).includes('/')) || /帶分數|假分數/.test(q.prompt || ''));
      const normUser = normalizeFillForCompare(userAns, q.inputMode, isFracQ, Boolean(q.caseSensitive));
      if (!normUser) return false;

      if (isFracQ) {
        const userFrac = parseRational(userAns);
        if (userFrac) {
          const prompt = q.prompt || '';
          const mustBeImproper = /(化成|寫成|換成|用).{0,5}「?假分數/.test(prompt);
          const mustBeMixed = /(化成|寫成|換成|用).{0,6}「?帶分數/.test(prompt);
          if (mustBeImproper && userFrac.isMixed) return false; // Reject un-converted mixed fraction!
          if (mustBeMixed && !userFrac.isProperMixed && !userFrac.isInt) return false; // Reject 2又6/5 or raw improper!
          return q.answer.some((ans) => {
            const expFrac = parseRational(ans);
            return expFrac && userFrac.num * expFrac.den === expFrac.num * userFrac.den;
          });
        }
      }
      return q.answer.some((ans) => normalizeFillForCompare(ans, q.inputMode, isFracQ, Boolean(q.caseSensitive)) === normUser);
    }
    if (q.type === 'match') {
      if (typeof userAns !== 'object') return false;
      for (let i = 0; i < q.matchLeft.length; i++) {
        if (userAns[i] !== q.answer[i]) return false;
      }
      return true;
    }
    return false;
  }

  function isAnswered(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (q.type === 'fill') return Boolean(normalizeText(ans));
    if (q.type === 'multi') return Array.isArray(ans) && ans.length > 0;
    if (q.type === 'match') return Object.keys(ans).length >= q.matchLeft.length;
    return true;
  }

  function renderExamNav() {
    const s = state.session;
    const bar = document.getElementById('exam-nav-bar');
    if (!s || s.mode !== 'exam') { bar.classList.add('hidden'); return; }
    bar.classList.remove('hidden');
    bar.innerHTML = '';
    s.questions.forEach((q, idx) => {
      const dot = document.createElement('button');
      dot.className = 'exam-dot';
      if (idx === s.index) dot.classList.add('current');
      else if (isAnswered(q, s.answers[idx])) dot.classList.add('answered');
      dot.textContent = String(idx + 1);
      if (s.flagged[idx]) {
        const f = document.createElement('span');
        f.className = 'flag-mark';
        f.textContent = '🚩';
        dot.appendChild(f);
      }
      dot.onclick = () => {
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        flushCurrentQuestionTime();
        Speaker.stop();
        s.index = idx;
        s.matchPickLeft = null;
        renderQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
      bar.appendChild(dot);
    });
  }

  // Highlight trap keywords ONLY in practice mode (fading out in exam mode!)
  const PROMPT_TRAP_RE = /(錯誤|不包括|不屬於|不是|無關|最不恰當|無法回復|完全相同|不相同|完全不同|帶分數|假分數|百個|百元|周長|相差最多|相差最少|原來|一共便宜|頂角|底角|重疊|只算)/g;

  function renderPromptWithTraps(promptStr, isExamMode) {
    const escaped = escapeHtml(promptStr);
    if (isExamMode) return escaped;
    return escaped.replace(PROMPT_TRAP_RE, '<span class="trap-word">$1</span>');
  }

  // Render clickable highlighter sentences for Reading Passages (iPadOS <16.4 safe + supports Chinese & English!)
  function renderPassageWithHighlighter(passageText) {
    const el = document.getElementById('q-passage');
    el.innerHTML = '';
    const parts = passageText.match(/[^。！？.!?\n]+(?:[。！？.!?]+(?=\s|$)|[。！？\n]?)|\n/g) || [passageText];
    parts.forEach((seg) => {
      if (!seg) return;
      if (seg === '\n') { el.appendChild(document.createTextNode('\n')); return; }
      const span = document.createElement('span');
      span.className = 'passage-sent';
      span.textContent = seg;
      span.onclick = () => span.classList.toggle('hl');
      el.appendChild(span);
    });
  }

  function renderQuestion() {
    const s = state.session;
    const q = s.questions[s.index];
    const total = s.questions.length;
    const graded = s.graded[s.index];
    const isLocked = Boolean(graded);

    document.getElementById('quiz-title-label').textContent = s.title;
    document.getElementById('quiz-progress-text').textContent = `第 ${s.index + 1} / ${total} 題`;
    document.getElementById('quiz-progress-fill').style.width = `${((s.index + 1) / total) * 100}%`;

    const timerWrap = document.getElementById('quiz-timer-wrap');
    timerWrap.classList.toggle('hidden', !s.isMockExam);

    const comboEl = document.getElementById('quiz-combo-pill');
    if (s.combo >= 3 && s.mode === 'instant') {
      comboEl.textContent = s.combo >= 8 ? `👑 ${s.combo} 連對學霸！` : `🔥 ${s.combo} 連對！`;
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }

    const ttsBtn = document.getElementById('btn-tts');
    const rateBtn = document.getElementById('btn-tts-rate');
    if (ttsBtn) ttsBtn.classList.toggle('hidden', !Speaker.supported);
    if (rateBtn) rateBtn.classList.toggle('hidden', !Speaker.supported);

    renderExamNav();

    // Hint button (Practice mode only, hidden in exam/mock! TA v5.0: Hint 1 is free condition-check!)
    const hintBtn = document.getElementById('btn-hint');
    const curHintLvl = s.hintLevel[s.index] || 0;
    const showHintBtn = s.mode === 'instant' && !isLocked && Boolean(window.HINT_ENGINE);
    hintBtn.classList.toggle('hidden', !showHintBtn);
    hintBtn.textContent = curHintLvl === 0 ? '🔍 核對條件（不中斷連對）' : curHintLvl === 1 ? '🧩 再給進階提示（2/2）' : '💡 已顯示全部提示（2/2）';
    hintBtn.disabled = curHintLvl >= 2;

    const hintBox = document.getElementById('q-hint-box');
    if (curHintLvl > 0 && window.HINT_ENGINE) {
      const hints = window.HINT_ENGINE.getHints(q);
      const shown = hints.slice(0, curHintLvl);
      hintBox.innerHTML = shown.map((h, i) => `<div class="hint-line"><strong>${i === 0 ? '💡 提示 1：' : '🧩 提示 2：'}</strong>${escapeHtml(h)}</div>`).join('');
      hintBox.classList.remove('hidden');
    } else {
      hintBox.classList.add('hidden');
    }

    // Flag button (exam mode)
    const flagBtn = document.getElementById('btn-flag-q');
    flagBtn.classList.toggle('hidden', s.mode !== 'exam');
    flagBtn.classList.toggle('flagged', Boolean(s.flagged[s.index]));
    flagBtn.textContent = s.flagged[s.index] ? '🚩 已標記（待檢查）' : '🚩 標記不確定';

    // Badges
    document.getElementById('q-unit-badge').textContent = getUnitName(q.subjectId || state.config.subject, q.unit);
    const diffBadge = document.getElementById('q-diff-badge');
    diffBadge.textContent = q.difficulty === 'hard' ? '困難・素養' : '中等';
    diffBadge.className = 'pill ' + (q.difficulty === 'hard' ? 'pill-hard' : 'pill-medium');

    const typeMap = { single: '單選題', tf: '是非題', multi: '複選題', fill: '鍵盤填空', match: '點擊配對' };
    document.getElementById('q-type-badge').textContent = typeMap[q.type] || q.type;
    document.getElementById('q-concept-badge').textContent = q.concept || '重點觀念';
    const tBadge = document.getElementById('q-teacher-badge');
    if (tBadge) {
      tBadge.classList.toggle('hidden', !q.isTeacherChallenge);
      if (q.isTeacherChallenge) tBadge.textContent = `👨‍🏫 ${q.teacherTag || '老師素養'}`;
    }
    document.getElementById('q-variant-badge').classList.toggle('hidden', !(q.isVariant || q.isDynamic));

    const audioBox = document.getElementById('q-audio-box');
    if (audioBox) audioBox.classList.toggle('hidden', !q.audioText);

    // Landscape Split-View Media Pane (Passage + SVG)
    const hasPassage = Boolean(q.passage);
    const hasSvg = Boolean(q.svg);
    const hasMedia = hasPassage || hasSvg;
    const mediaPane = document.getElementById('q-media-pane');
    const passWrap = document.getElementById('q-passage-wrap');
    const svgEl = document.getElementById('q-svg');

    mediaPane.classList.toggle('hidden', !hasMedia);
    mediaPane.scrollTop = 0; // Reset scroll on question switch!
    document.getElementById('question-card').classList.toggle('has-media', hasMedia);
    document.getElementById('main-content').classList.toggle('split-wide', hasMedia);

    if (hasPassage) {
      passWrap.classList.remove('hidden');
      renderPassageWithHighlighter(q.passage);
    } else {
      passWrap.classList.add('hidden');
    }

    if (hasSvg) {
      svgEl.innerHTML = q.svg;
      svgEl.classList.remove('hidden');
    } else {
      svgEl.innerHTML = '';
      svgEl.classList.add('hidden');
    }

    document.getElementById('q-prompt').innerHTML = renderPromptWithTraps(q.prompt, s.mode === 'exam');
    document.getElementById('q-source').textContent = `出處：${q.source || '115上期末題庫'}`;

    renderAnswerArea(q, isLocked);

    // Feedback box
    const fb = document.getElementById('q-feedback');
    const btnVariant = document.getElementById('btn-variant');
    const btnGridWrite = document.getElementById('btn-grid-write');
    const reasonBox = document.getElementById('q-reason-box');

    if (graded && s.mode === 'instant') {
      fb.classList.remove('hidden', 'is-correct', 'is-wrong');
      fb.classList.add(graded.isCorrect ? 'is-correct' : 'is-wrong');
      let headerMsg = '💡 這題答錯囉，看看解析再加強！';
      if (graded.isCorrect) {
        if (graded.outcome && graded.outcome.assisted) {
          headerMsg = '💡 順著提示想出來很棒！下次不看提示再挑戰一次就能累計畢業喔！';
        } else if (graded.outcome && graded.outcome.graduated) {
          headerMsg = '🏆 恭喜！這題跨時段獨立過關，拿到 ★★★ 正式從錯題本畢業！';
        } else if (graded.outcome && graded.outcome.cooled) {
          headerMsg = '👍 印象很深刻！明天（或 8 小時後）再獨立答對一次變形題就能拿 ★★★ 畢業！';
        } else {
          headerMsg = '🎉 答對了！觀念非常清楚！';
        }
      }
      document.getElementById('q-feedback-header').textContent = headerMsg;
      document.getElementById('q-feedback-answer').textContent = `正確答案：${graded.expectedText}`;
      document.getElementById('q-feedback-explain').textContent = `解析：${q.explanation}`;
      const rpgBan = document.getElementById('q-rpg-banner');
      if (rpgBan) {
        rpgBan.classList.toggle('hidden', !graded.rpgText);
        if (graded.rpgText) rpgBan.textContent = graded.rpgText;
      }

      if (!graded.isCorrect) {
        reasonBox.classList.remove('hidden');
        const picked = s.reasonTagged[s.index];
        reasonBox.querySelectorAll('.reason-btn').forEach((b) => {
          b.classList.toggle('picked', b.dataset.reason === picked);
        });
      } else {
        reasonBox.classList.add('hidden');
      }

      btnVariant.classList.toggle('hidden', !canSpawnVariantFor(q));
      const isChineseWriteMiss = !graded.isCorrect && q.subjectId === 'chinese' && q.type === 'fill';
      btnGridWrite.classList.toggle('hidden', !isChineseWriteMiss);
    } else {
      fb.classList.add('hidden');
    }

    // Footer buttons
    const btnPrev = document.getElementById('btn-prev');
    const btnCheck = document.getElementById('btn-check');
    const btnNext = document.getElementById('btn-next');

    btnPrev.classList.toggle('hidden', s.index === 0 || s.mode === 'instant');
    if (s.mode === 'instant') {
      if (isLocked) {
        btnCheck.classList.add('hidden');
        btnNext.classList.remove('hidden');
        btnNext.textContent = s.index === total - 1 ? '查看本次成績報告 →' : '下一題 →';
      } else {
        btnCheck.classList.remove('hidden');
        btnCheck.textContent = '確認送出';
        btnNext.classList.add('hidden');
      }
    } else {
      btnCheck.classList.add('hidden');
      btnNext.classList.remove('hidden');
      btnNext.textContent = s.index === total - 1 ? '📩 交卷計分' : '下一題 →';
    }
  }

  function renderAnswerArea(q, isLocked) {
    const s = state.session;
    const area = document.getElementById('q-answer-area');
    area.innerHTML = '';
    const curAns = s.answers[s.index];

    if (q.type === 'single') {
      const list = document.createElement('div');
      list.className = 'options-list';
      const keys = ['A', 'B', 'C', 'D', 'E', 'F'];
      q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        if (curAns === i) btn.classList.add('selected');
        if (isLocked) {
          if (i === q.answer) btn.classList.add('correct');
          else if (curAns === i && i !== q.answer) btn.classList.add('wrong');
          btn.disabled = true;
        }
        btn.onclick = () => {
          s.answers[s.index] = i;
          list.querySelectorAll('.option-btn').forEach((el, idx) => el.classList.toggle('selected', idx === i));
          renderExamNav();
        };
        btn.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${escapeHtml(opt)}</span>`;
        list.appendChild(btn);
      });
      area.appendChild(list);
    } else if (q.type === 'tf') {
      const grid = document.createElement('div');
      grid.className = 'tf-grid';
      [{ val: true, label: '⭕ 正確（O）' }, { val: false, label: '❌ 錯誤（X）' }].forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn tf-btn';
        if (curAns === item.val) btn.classList.add('selected');
        if (isLocked) {
          if (item.val === q.answer) btn.classList.add('correct');
          else if (curAns === item.val && item.val !== q.answer) btn.classList.add('wrong');
          btn.disabled = true;
        }
        btn.onclick = () => {
          s.answers[s.index] = item.val;
          grid.querySelectorAll('.tf-btn').forEach((el, i2) => el.classList.toggle('selected', i2 === idx));
          renderExamNav();
        };
        btn.textContent = item.label;
        grid.appendChild(btn);
      });
      area.appendChild(grid);
    } else if (q.type === 'multi') {
      const selectedArr = Array.isArray(curAns) ? curAns : [];
      const list = document.createElement('div');
      list.className = 'options-list';
      q.options.forEach((opt, i) => {
        const isSel = selectedArr.includes(i);
        const btn = document.createElement('button');
        btn.className = 'option-btn' + (isSel ? ' selected' : '');
        if (isLocked) {
          if (q.answer.includes(i)) btn.classList.add('correct');
          else if (isSel && !q.answer.includes(i)) btn.classList.add('wrong');
          btn.disabled = true;
        }
        btn.onclick = () => {
          const cur = Array.isArray(s.answers[s.index]) ? s.answers[s.index] : [];
          const next = cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i];
          s.answers[s.index] = next;
          // In-place update without DOM rebuild jump!
          const nowSel = next.includes(i);
          btn.classList.toggle('selected', nowSel);
          btn.querySelector('.opt-key').textContent = nowSel ? '✓' : String(i + 1);
          renderExamNav();
        };
        btn.innerHTML = `<span class="opt-key">${isSel ? '✓' : i + 1}</span><span>${escapeHtml(opt)}</span>`;
        list.appendChild(btn);
      });
      area.appendChild(list);
    } else if (q.type === 'fill') {
      const wrap = document.createElement('div');
      wrap.className = 'fill-wrap';

      const isMathKeypad =
        q.subjectId === 'math' ||
        q.inputMode === 'numeric' ||
        q.inputMode === 'decimal' ||
        (q.placeholder && q.placeholder.includes('/'));

      const useOsKb = Boolean(s.useOsKeyboard[s.index]);
      const useCustomOnly = isMathKeypad && IS_TOUCH && !useOsKb && !isLocked;

      const row = document.createElement('div');
      row.className = 'fill-input-row';
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'fill-input' + (useCustomOnly ? ' keypad-active' : '');
      input.id = 'active-fill-input';
      input.placeholder = q.placeholder || '請輸入答案';
      input.value = curAns || '';
      input.setAttribute('autocomplete', 'off');
      input.setAttribute('autocorrect', 'off');
      input.setAttribute('autocapitalize', 'off');
      input.setAttribute('spellcheck', 'false');
      input.setAttribute('enterkeyhint', 'done');

      if (useCustomOnly) {
        // Fixes P0 #3: Prevent iPadOS keyboard from clashing with custom math keypad!
        input.readOnly = true;
        input.setAttribute('inputmode', 'none');
      } else {
        if (q.inputMode === 'decimal') input.setAttribute('inputmode', 'decimal');
        else if (q.inputMode === 'numeric') input.setAttribute('inputmode', 'numeric');
        input.addEventListener('focus', () => {
          setTimeout(() => input.scrollIntoView({ behavior: 'smooth', block: 'center' }), 280);
        });
      }

      input.disabled = isLocked;
      input.oninput = (e) => {
        s.answers[s.index] = e.target.value;
        renderExamNav();
      };
      // Fixes P0 #3: Guard Zhuyin IME composition Enter key!
      input.onkeydown = (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Enter' && !isLocked && s.mode === 'instant') App.submitCurrent();
      };
      row.appendChild(input);

      if (isMathKeypad && IS_TOUCH && !isLocked) {
        const kbToggle = document.createElement('button');
        kbToggle.type = 'button';
        kbToggle.className = 'btn btn-sm btn-outline';
        kbToggle.textContent = useOsKb ? '🔢 數學鍵盤' : '⌨️ 系統鍵盤';
        kbToggle.onclick = () => {
          s.useOsKeyboard[s.index] = !useOsKb;
          renderAnswerArea(q, isLocked);
          if (!useOsKb) {
            const el = document.getElementById('active-fill-input');
            if (el) el.focus();
          }
        };
        row.appendChild(kbToggle);
      }
      wrap.appendChild(row);

      if (isMathKeypad && !isLocked && (!IS_TOUCH || !useOsKb)) {
        const pad = document.createElement('div');
        pad.className = 'math-keypad';
        const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '又', '/', '⌫', '清空'];
        keys.forEach((k) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'mk-btn' + (k === '又' || k === '/' || k === '.' ? ' mk-accent' : k === '⌫' || k === '清空' ? ' mk-warn' : '');
          btn.textContent = k;
          btn.addEventListener('pointerdown', (e) => e.preventDefault());
          btn.onclick = () => {
            if (k === '⌫') input.value = input.value.slice(0, -1);
            else if (k === '清空') input.value = '';
            else input.value += k;
            s.answers[s.index] = input.value;
            renderExamNav();
          };
          pad.appendChild(btn);
        });
        wrap.appendChild(pad);
      }
      area.appendChild(wrap);
    } else if (q.type === 'match') {
      const pairs = curAns || {};
      const guide = document.createElement('div');
      guide.className = 'match-guide';
      guide.textContent = s.matchPickLeft != null
        ? `已選取左邊「${q.matchLeft[s.matchPickLeft]}」，請點擊右邊對應項目完成配對！`
        : '操作方式：先點「左邊」項目，再點「右邊」對應項目即可配對（再點一次可取消）。';
      area.appendChild(guide);

      const grid = document.createElement('div');
      grid.className = 'match-grid';
      const leftCol = document.createElement('div');
      leftCol.className = 'match-col';
      const rightCol = document.createElement('div');
      rightCol.className = 'match-col';

      const rightToLeft = {};
      Object.entries(pairs).forEach(([lIdx, rOrig]) => { rightToLeft[rOrig] = Number(lIdx); });

      q.matchLeft.forEach((txt, lIdx) => {
        const btn = document.createElement('button');
        btn.className = 'match-item';
        if (s.matchPickLeft === lIdx) btn.classList.add('active-pick');
        const pairedRight = pairs[lIdx];
        const color = PAIR_COLORS[lIdx % PAIR_COLORS.length];
        if (pairedRight !== undefined) { btn.style.borderColor = color; btn.style.background = '#F8FAFC'; }
        if (isLocked) {
          btn.disabled = true;
          const ok = pairedRight === q.answer[lIdx];
          btn.style.borderColor = ok ? '#16A34A' : '#DC2626';
          btn.style.background = ok ? '#F0FDF4' : '#FEF2F2';
        }
        btn.onclick = () => {
          if (pairedRight !== undefined) {
            const copy = { ...pairs }; delete copy[lIdx];
            s.answers[s.index] = copy; s.matchPickLeft = lIdx;
          } else {
            s.matchPickLeft = s.matchPickLeft === lIdx ? null : lIdx;
          }
          renderAnswerArea(q, isLocked);
          renderExamNav();
        };
        const badge = pairedRight !== undefined
          ? `<span class="match-tag" style="background:${color}">${PAIR_LABELS[lIdx]}</span>`
          : `<span class="match-tag" style="background:#CBD5E1;color:#334155">${PAIR_LABELS[lIdx]}</span>`;
        btn.innerHTML = `<span>${escapeHtml(txt)}</span>${badge}`;
        leftCol.appendChild(btn);
      });

      q._shuffledRightOrder.forEach((origRightIdx) => {
        const txt = q.matchRight[origRightIdx];
        const btn = document.createElement('button');
        btn.className = 'match-item';
        const pairedLeft = rightToLeft[origRightIdx];
        if (pairedLeft !== undefined) {
          btn.style.borderColor = PAIR_COLORS[pairedLeft % PAIR_COLORS.length];
          btn.style.background = '#F8FAFC';
        }
        if (isLocked) {
          btn.disabled = true;
          const ok = pairedLeft !== undefined && q.answer[pairedLeft] === origRightIdx;
          btn.style.borderColor = ok ? '#16A34A' : '#DC2626';
          btn.style.background = ok ? '#F0FDF4' : '#FEF2F2';
        }
        btn.onclick = () => {
          if (s.matchPickLeft == null) {
            if (pairedLeft !== undefined) {
              const copy = { ...pairs }; delete copy[pairedLeft];
              s.answers[s.index] = copy;
              renderAnswerArea(q, isLocked); renderExamNav();
            }
            return;
          }
          const copy = { ...pairs };
          Object.keys(copy).forEach((k) => { if (copy[k] === origRightIdx) delete copy[k]; });
          copy[s.matchPickLeft] = origRightIdx;
          s.answers[s.index] = copy;
          s.matchPickLeft = null;
          renderAnswerArea(q, isLocked); renderExamNav();
        };
        const badge = pairedLeft !== undefined
          ? `<span class="match-tag" style="background:${PAIR_COLORS[pairedLeft % PAIR_COLORS.length]}">配對 ${PAIR_LABELS[pairedLeft]}</span>`
          : '';
        btn.innerHTML = `<span>${escapeHtml(txt)}</span>${badge}`;
        rightCol.appendChild(btn);
      });

      grid.appendChild(leftCol);
      grid.appendChild(rightCol);
      area.appendChild(grid);
    }
  }

  function canSpawnVariantFor(q) {
    if (!q) return false;
    if (q.subjectId === 'math' && q.mathGeneratorKey) return true;
    if (window.VARIANT_ENGINE && window.VARIANT_ENGINE.hasConceptGenerator(q)) return true;
    const usedIds = new Set(state.session ? state.session.questions.map((x) => x.id) : []);
    return Boolean(findVariantForQuestion(q, usedIds));
  }

  // === FINISH & SCHOOL-STYLE DIAGNOSTIC SUMMARY ===
  function finishQuizAndShowSummary() {
    const s = state.session;
    if (!s || s.completed) return; // Double-submit guard!
    flushCurrentQuestionTime();
    s.completed = true;
    stopTimer();
    Speaker.stop();
    if (window.Scratchpad && Scratchpad.open) Scratchpad.toggle(false);

    let correctCount = 0;
    const wrongQuestions = [];
    const unitMap = {};

    let examXpSum = 0;
    let examCoinSum = 0;
    let sessionRushWrongs = 0;
    s.questions.forEach((q, idx) => {
      const qSec = (s.questionTimes && s.questionTimes[idx]) || 0;
      if (!s.graded[idx]) {
        const isCorrect = evaluateAnswer(q, s.answers[idx]);
        const usedHint = (s.hintLevel[idx] || 0) >= 2;
        const { key, outcome } = recordAttempt(q, isCorrect, usedHint, qSec);
        if (window.LucyRPG) {
          const rRes = LucyRPG.awardQuestion(state.progress, { isCorrect, combo: 0, graduated: outcome.graduated, isTeacherChallenge: Boolean(q.isTeacherChallenge) });
          if (rRes) { examXpSum += rRes.xpGain; examCoinSum += rRes.coinGain; }
        }
        s.graded[idx] = { isCorrect, expectedText: formatCorrectAnswerText(q), recKey: key, outcome };
      }
      const uKey = `${q.subjectId}::${q.unit}`;
      if (!unitMap[uKey]) unitMap[uKey] = { subjectId: q.subjectId, unit: q.unit, ok: 0, total: 0 };
      unitMap[uKey].total += 1;
      if (s.graded[idx].isCorrect) { correctCount += 1; unitMap[uKey].ok += 1; }
      else {
        wrongQuestions.push(q);
        if (qSec > 0 && qSec < 15) sessionRushWrongs += 1;
      }
    });

    const total = s.questions.length;
    const score = Math.round((correctCount / total) * 100);
    const durSec = Math.max(1, Math.round((Date.now() - s.startedAt) / 1000));
    const durStr = `${Math.floor(durSec / 60)} 分 ${durSec % 60} 秒`;
    if (score >= 90) SoundFX.play('fanfare');

    let sessLoot = null;
      state.progress.history.push({
      at: Date.now(), dateKey: todayKey(), subject: s.subjectTag,
      title: s.title, mode: s.mode, isMockExam: s.isMockExam,
      score, correct: correctCount, total, durationSec: durSec
    });
    if (state.progress.history.length > 60) state.progress.history = state.progress.history.slice(-60);
    if (window.LucyRPG) {
      sessLoot = LucyRPG.awardSessionBonus(state.progress, {
        score, total, isMockExam: s.isMockExam, rushWrongs: sessionRushWrongs,
        isTeacherMode: Boolean(s.isTeacherMode)
      });
      if (sessLoot && (sessLoot.leveledUp || (sessLoot.unlockedPrizes && sessLoot.unlockedPrizes.length > 0))) SoundFX.play('fanfare');
    }
    saveProgress(state.progress);
    if (window.LucyRPG) LucyRPG.renderHomeBar(state.progress);

    const lootEl = document.getElementById('sum-rpg-loot');
    if (lootEl && sessLoot) {
      const totalXpGain = examXpSum + sessLoot.xpGain;
      const totalCoinGain = examCoinSum + sessLoot.coinGain;
      const tkNow = (state.progress.rpg && state.progress.rpg.tickets) || 0;
      const btkNow = (state.progress.rpg && state.progress.rpg.bossTickets) || 0;
      const bossTkHtml = sessLoot.bossTicketGain > 0
        ? ` <span class="arena-tk-pill">⚔️ +${sessLoot.bossTicketGain} 張討伐券！</span>` : '';
      const ticketHtml = sessLoot.ticketGain > 0
        ? ` <span class="det-ticket-pill">🔎 +${sessLoot.ticketGain} 張破案券！</span>`
        : '';
      const itemDropHtml = sessLoot.droppedItem
        ? ` <span class="rpg-coin-pill">${escapeHtml(sessLoot.droppedItem.icon)} +1 ${escapeHtml(sessLoot.droppedItem.name)}！</span>` : '';
      const unlockedHtml = (sessLoot.unlockedPrizes && sessLoot.unlockedPrizes.length > 0)
        ? `<div style="margin-top:5px;font-weight:900;color:#B45309;">🎁 恭喜解鎖免費限定大獎：${sessLoot.unlockedPrizes.map((p) => escapeHtml(p.gearName)).join('、')}！</div>` : '';
      const noteHtml = sessLoot.specialNote
        ? `<div style="margin-top:4px;font-weight:800;color:#0F766E;">${escapeHtml(sessLoot.specialNote)}</div>`
        : '';
      const focusOn = Boolean(window.LucyRPG && LucyRPG.isFocusMode());
      const focusTip = focusOn
        ? '<div class="muted" style="margin-top:4px;">🎯 專心考試模式中：獎勵、道具與限定獎品已安全存進背包，解除專心模式即可開箱！</div>' : '';
      const dqStat = (!focusOn && window.LucyRPG && typeof LucyRPG.getDailyQuestStatus === 'function')
        ? LucyRPG.getDailyQuestStatus(state.progress) : null;
      const dqReminderHtml = (dqStat && dqStat.claimableCount > 0)
        ? `<div><span class="sum-dq-alert">🎁 有 ${dqStat.claimableCount} 個每日獎品箱可領！回首頁立即開箱領限定裝備＆道具！</span></div>` : '';
      lootEl.classList.remove('hidden');
      lootEl.innerHTML = `
        <div>
          <strong>${escapeHtml(sessLoot.rank)} 戰利品：+${totalXpGain} EXP・🪙 +${totalCoinGain} 金幣${bossTkHtml}${ticketHtml}${itemDropHtml}</strong>
          ${unlockedHtml}${noteHtml}${focusTip}${dqReminderHtml}
          <div class="muted" style="margin-top:3px;">Lv.${sessLoot.levelInfo.level} ${escapeHtml(sessLoot.levelInfo.title)} ｜ 🪙 ${(state.progress.rpg && state.progress.rpg.coins) || 0} 金幣 ｜ ⚔️ ${btkNow} 討伐券 ｜ 🔎 ${tkNow} 破案券</div>
        </div>
        <div class="rpg-loot-actions" style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-accent btn-sm" onclick="LucyRPG.openPrizeHall()">🎁 獎品牆</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="LucyRPG.openArena()">⚔️ 魔王競技場（x${btkNow}）</button>
          <button type="button" class="btn btn-primary btn-sm" onclick="LucyRPG.openDetective()">🕵️‍♀️ 偵探所（x${tkNow}）</button>
          <button type="button" class="btn btn-gold btn-sm" onclick="LucyRPG.openShop()">🛍️ 商店</button>
        </div>
      `;
      if (!focusOn && window.LucyRPG && typeof LucyRPG.showPrizePopup === 'function') {
        if ((sessLoot.unlockedPrizes && sessLoot.unlockedPrizes.length > 0) || sessLoot.droppedItem) {
          const firstGear = sessLoot.unlockedPrizes && sessLoot.unlockedPrizes[0];
          const lines = [];
          (sessLoot.unlockedPrizes || []).forEach((p) => lines.push(`🏆 懸賞限定裝備：【${p.gearName}】（${p.title}）`));
          if (sessLoot.droppedItem) lines.push(`${sessLoot.droppedItem.icon} 戰鬥消耗道具：【${sessLoot.droppedItem.name} ×1】（${sessLoot.droppedItem.short}）`);
          LucyRPG.showPrizePopup({
            badge: firstGear ? '🏆 懸賞大獎解鎖！' : '🎁 滿分／高分驚喜掉落！',
            title: firstGear ? `恭喜抱回【${firstGear.gearName}】！` : `太神啦！獲得打王道具【${sessLoot.droppedItem.name}】！`,
            subtitle: score === 100 ? '100 分滿分不是隨便寫寫就能拿到的，你真的超強！' : '紮實高分過關，這份專屬獎品是你應得的！',
            gearCat: firstGear ? firstGear.cat : null,
            gearId: firstGear ? firstGear.gearId : null,
            lines
          });
        }
      }
    } else if (lootEl) {
      lootEl.classList.add('hidden');
    }

    document.getElementById('sum-score-ring').textContent = score;
    document.getElementById('sum-headline').textContent =
      score === 100 ? '🏆 滿分大滿貫！超級厲害！' :
      score >= 85 ? '🌟 表現超棒！離滿分只差一步！' :
      score >= 70 ? '👍 基礎不錯，把錯題變形練熟就能衝高分！' :
      '💪 沒關係！現在找到弱點，段考就不會再錯！';
    document.getElementById('sum-sub').textContent = `${s.title} ｜ 答對 ${correctCount} / ${total} 題 ｜ 用時 ${durStr}`;

    // Render Unit Score Breakdown
    const ubEl = document.getElementById('sum-unit-breakdown');
    const unitRows = Object.values(unitMap);
    if (unitRows.length > 1) {
      ubEl.classList.remove('hidden');
      ubEl.innerHTML = '<strong>📋 各單元得分診斷單</strong>';
      unitRows.forEach((u) => {
        const pct = Math.round((u.ok / u.total) * 100);
        const row = document.createElement('div');
        row.className = 'ub-row';
        const status = pct === 100 ? '✅ 滿分穩固' : pct >= 70 ? '🟡 小心細節' : '⚠️ 建議優先補救';
        row.innerHTML = `
          <span><strong>${escapeHtml(getUnitName(u.subjectId, u.unit))}</strong>：答對 ${u.ok} / ${u.total} 題（${pct}%）${status}</span>
          ${pct < 100 ? `<button class="btn btn-sm btn-outline" onclick="App.trainUnitNow('${escapeHtml(u.subjectId)}','${escapeHtml(u.unit)}')">🎯 特訓本單元</button>` : ''}
        `;
        ubEl.appendChild(row);
      });
    } else {
      ubEl.classList.add('hidden');
    }

    // Render v4.0 Per-Question Timing & Time-Sink Diagnostics
    const timingEl = document.getElementById('sum-timing-box');
    if (timingEl) {
      const qTimes = s.questionTimes || {};
      const avgSec = total > 0 ? Math.round(durSec / total) : 0;
      const targetPerQ = s.isMockExam ? Math.round(((s.timeLimitMin || 35) * 60) / Math.max(1, total)) : 60;
      const paceCls = avgSec <= targetPerQ * 0.9 ? 'ok' : avgSec <= targetPerQ * 1.15 ? 'warn' : 'slow';
      const paceText = paceCls === 'ok' ? '配速充裕' : paceCls === 'warn' ? '剛剛好・留意檢查' : '偏慢・要練提速';

      const catStats = {};
      const catLabel = (q) => {
        if (q.isTeacherChallenge || q.passage || q.svg) return '👨‍🏫 素養／圖表題';
        if (q.type === 'tf') return '⭕ 是非題';
        if (q.type === 'single') return '🔘 單選題';
        if (q.type === 'fill') return '⌨️ 填空／計算';
        return '☑️ 複選／配對';
      };
      const holeItems = [];
      s.questions.forEach((q, idx) => {
        const sec = Math.max(1, Math.round(qTimes[idx] || 0));
        const ok = Boolean(s.graded[idx] && s.graded[idx].isCorrect);
        const cat = catLabel(q);
        if (!catStats[cat]) catStats[cat] = { ok: 0, total: 0, sumSec: 0 };
        catStats[cat].total += 1;
        catStats[cat].sumSec += sec;
        if (ok) catStats[cat].ok += 1;
        holeItems.push({ idx, sec, ok, concept: q.concept || '重點觀念' });
      });
      holeItems.sort((a, b) => b.sec - a.sec);
      const top5 = holeItems.slice(0, 5);

      timingEl.classList.remove('hidden');
      timingEl.innerHTML = `
        <div class="timing-box-head">
          <strong>⏱️ 配速與時間黑洞診斷（平均 ${avgSec} 秒／題，建議 ≤ ${targetPerQ} 秒）</strong>
          <span class="timing-pace-pill ${paceCls}">${paceText}</span>
        </div>
        <div class="timing-grid">
          ${Object.entries(catStats).map(([lbl, st]) => `
            <div class="timing-type-card">
              <strong>${escapeHtml(lbl)}</strong>
              <div>正確 ${st.ok}/${st.total}（${Math.round((st.ok / st.total) * 100)}%）</div>
              <div class="muted">均時 ${Math.round(st.sumSec / st.total)} 秒／題</div>
            </div>
          `).join('')}
        </div>
        <div style="font-size:0.88rem;font-weight:800;margin-bottom:6px;">🕳️ 最花時間 Top ${top5.length} 題（優先練審題與計算速度）</div>
        <div class="timing-holes">
          ${top5.map((h) => `
            <div class="timing-hole-row ${h.ok ? 'is-ok' : 'is-wrong'}">
              <span><strong>第 ${h.idx + 1} 題</strong>｜${h.ok ? '✅' : '❌'} ${escapeHtml(h.concept)}</span>
              <span class="timing-sec-badge">⏱️ ${h.sec} 秒</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    document.getElementById('btn-retry-wrong').classList.toggle('hidden', wrongQuestions.length === 0);
    document.getElementById('btn-variant-wrong').classList.toggle('hidden', wrongQuestions.length === 0);

    // Summary review list WITH exam-mode root-cause tagging!
    const list = document.getElementById('sum-review-list');
    list.innerHTML = '';
    s.questions.forEach((q, idx) => {
      const g = s.graded[idx];
      const div = document.createElement('div');
      div.className = 'review-item ' + (g.isCorrect ? 'ok' : 'bad');
      const reasonHtml = !g.isCorrect ? `
        <div class="reason-btns" style="margin-top:8px;">
          <span class="muted" style="align-self:center;">標記錯因：</span>
          ${[['careless','😵 粗心算錯'],['misread','👀 沒看清題目'],['concept','🧩 觀念不熟']].map(([rk, rl]) => `
            <button class="reason-btn ${s.reasonTagged[idx] === rk ? 'picked' : ''}" onclick="App.tagSummaryReason(${idx},'${rk}',this)">${rl}</button>
          `).join('')}
        </div>` : '';

      div.innerHTML = `
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
          <strong>第 ${idx + 1} 題｜${g.isCorrect ? '✅ 答對' : '❌ 答錯'}（${escapeHtml(q.concept)}）<span class="review-time-pill">⏱️ ${Math.max(1, Math.round((s.questionTimes && s.questionTimes[idx]) || 0))} 秒</span></strong>
          <span class="muted">${escapeHtml(q.source || '')}</span>
        </div>
        <div style="margin-bottom:8px;white-space:pre-line;">${escapeHtml(q.prompt)}</div>
        <div style="font-weight:800;color:#0F172A;margin-bottom:4px;">正確答案：${escapeHtml(g.expectedText)}</div>
        <div class="muted" style="color:#334155;">解析：${escapeHtml(q.explanation)}</div>
        ${reasonHtml}
      `;
      list.appendChild(div);
    });

    switchView('summary');
  }

  // === MISTAKES VIEW (Grouped by Spaced-Repetition Tiers!) ===
  function renderMistakes() {
    const filterWrap = document.getElementById('mistakes-filter');
    filterWrap.innerHTML = '';
    [{ id: 'all', label: '全部科目' }].concat(
      SUBJECT_ORDER.map((sid) => ({ id: sid, label: `${window.EXAM_BANKS[sid].icon} ${window.EXAM_BANKS[sid].name}` }))
    ).forEach((item) => {
      const btn = document.createElement('button');
      btn.className = 'chip' + (state.mistakeFilter === item.id ? ' active' : '');
      btn.textContent = item.label;
      btn.onclick = () => { state.mistakeFilter = item.id; renderMistakes(); };
      filterWrap.appendChild(btn);
    });

    const entries = getActiveMistakeEntries(state.mistakeFilter);
    const list = document.getElementById('mistakes-list');
    list.innerHTML = '';
    if (entries.length === 0) {
      list.innerHTML = '<div class="muted" style="padding:28px;text-align:center;">🎉 目前沒有待加強的錯題！去試試「🏆 100 分模擬段考」或「💊 今晚處方箋」吧！</div>';
      return;
    }

    const tiers = [
      { code: 'due', title: '⏰ 今日到期必驗證（獨立答對 1 次變形題就拿 ★★★ 畢業！）' },
      { code: 'weak', title: '🔥 待攻克錯題（依答錯次數排序）' },
      { code: 'cooldown', title: '🌱 剛練過・待跨日或 8 小時後再驗證（防短期記憶假懂）' }
    ];

    tiers.forEach((t) => {
      const group = entries
        .filter((e) => e.tier.code === t.code)
        .sort((a, b) => (b.rec.wrongCount || 0) - (a.rec.wrongCount || 0));
      if (group.length === 0) return;

      const hdr = document.createElement('div');
      hdr.className = 'tier-header';
      hdr.textContent = `${t.title}（${group.length} 題）`;
      list.appendChild(hdr);

      group.forEach(({ key, rec, staticQ, tier }) => {
        const subjName = (window.EXAM_BANKS[rec.subjectId] || {}).name || rec.subjectId;
        const div = document.createElement('div');
        div.className = 'review-item bad';
        if (t.code === 'cooldown') div.style.opacity = '0.78';
        const tierPillCls = t.code === 'due' ? 'pill-due' : t.code === 'cooldown' ? 'pill-cool' : 'pill-hard';
        if (staticQ) {
          div.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <div>
                <span class="pill pill-unit">${escapeHtml(subjName)}</span>
                <span class="pill pill-concept">${escapeHtml(staticQ.concept)}</span>
                <span class="pill ${tierPillCls}">${tier.stars} ${tier.label}（錯 ${rec.wrongCount} 次）</span>
              </div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-sm btn-accent" onclick="App.practiceSingleMistake('${escapeHtml(key)}', true)">🔁 練變形題</button>
                <button class="btn btn-sm btn-outline" onclick="App.practiceSingleMistake('${escapeHtml(key)}', false)">重練原題</button>
              </div>
            </div>
            <div style="font-weight:700;margin-bottom:6px;white-space:pre-line;">${escapeHtml(staticQ.prompt)}</div>
            <div style="font-weight:800;color:#15803D;margin-bottom:4px;">正確答案：${escapeHtml(formatCorrectAnswerText(staticQ))}</div>
            <div class="muted" style="color:#334155;">解析：${escapeHtml(staticQ.explanation)}</div>
          `;
        } else {
          div.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <div>
                <span class="pill pill-unit">${escapeHtml(subjName)}</span>
                <span class="pill pill-variant">🎲 動態題型</span>
                <span class="pill pill-concept">${escapeHtml(rec.concept)}</span>
                <span class="pill ${tierPillCls}">${tier.stars} ${tier.label}（錯 ${rec.wrongCount} 次）</span>
              </div>
              <button class="btn btn-sm btn-accent" onclick="App.practiceSingleMistake('${escapeHtml(key)}', true)">🎲 出新變形題重練</button>
            </div>
            <div class="muted">此為動態變形觀念，點擊按鈕立即產生全新數字／情境的變形題加強！</div>
          `;
        }
        list.appendChild(div);
      });
    });
  }

  // === CRAM SHEET & BUILT-IN CHEAT SHEET ===
  function renderCram() {
    document.getElementById('tab-cram-ref').classList.toggle('active', state.cramTab === 'ref');
    document.getElementById('tab-cram-personal').classList.toggle('active', state.cramTab === 'personal');

    const filterWrap = document.getElementById('cram-filter');
    filterWrap.innerHTML = '';
    [{ id: 'all', label: '全部科目' }].concat(
      SUBJECT_ORDER.map((sid) => ({ id: sid, label: `${window.EXAM_BANKS[sid].icon} ${window.EXAM_BANKS[sid].name}` }))
    ).forEach((item) => {
      const btn = document.createElement('button');
      btn.className = 'chip' + (state.cramFilter === item.id ? ' active' : '');
      btn.textContent = item.label;
      btn.onclick = () => { state.cramFilter = item.id; renderCram(); };
      filterWrap.appendChild(btn);
    });

    const maskBtn = document.getElementById('btn-cram-mask');
    maskBtn.textContent = state.cramMasked ? '👁️ 顯示全部答案' : '🙈 開啟遮罩抽考';

    const list = document.getElementById('cram-list');
    list.innerHTML = '';

    if (state.cramTab === 'ref') {
      // Built-in 4-Subject Trap Cheat Sheet!
      const weakGroups = new Set();
      Object.values(state.progress.records).forEach((r) => {
        if (r && r.activeMistake && r.conceptGroup) weakGroups.add(r.conceptGroup);
      });
      const sheets = (window.EXAM_CHEATSHEET || []).filter(
        (s) => state.cramFilter === 'all' || s.subjectId === state.cramFilter
      );
      sheets.forEach((sheet) => {
        const box = document.createElement('div');
        box.className = 'cs-card';
        const rowsHtml = sheet.rows.map((r) => {
          const isWeak = r.conceptGroup && weakGroups.has(r.conceptGroup);
          const weakBadge = isWeak ? ' <span class="pill pill-hard">🔥 你常錯這條</span>' : '';
          return `<tr class="${isWeak ? 'is-weak' : ''}">
            <td style="width:32%;font-weight:800;">${escapeHtml(r.key)}${weakBadge}</td>
            <td class="cs-secret-cell ${state.cramMasked ? 'masked' : ''}" onclick="if(this.classList.contains('masked') || App.isCramMasked()) this.classList.toggle('masked')">
              <div class="cs-secret-inner">${escapeHtml(r.secret)}</div>
            </td>
          </tr>`;
        }).join('');
        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${escapeHtml(sheet.title)}</strong>
            <span class="pill pill-unit">${escapeHtml(sheet.unitLabel)}</span>
          </div>
          <table class="cs-table">
            <thead><tr><th>${escapeHtml(sheet.headers[0])}</th><th>${escapeHtml(sheet.headers[1])}</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        `;
        list.appendChild(box);
      });
      return;
    }

    // Personal Mistake Cram Cards (with balanced 4-subject fallback + SVG & passage support!)
    const items = [];
    Object.entries(state.progress.records).forEach(([key, rec]) => {
      if (!rec || (rec.wrongCount || 0) <= 0) return;
      if (state.cramFilter !== 'all' && rec.subjectId !== state.cramFilter) return;
      if (key.startsWith('dyn:')) {
        items.push({ q: null, rec, key });
      } else {
        const q = getQuestionById(key);
        if (q) items.push({ q, rec, key });
      }
    });

    if (items.length === 0) {
      const notice = document.createElement('div');
      notice.className = 'muted no-print';
      notice.style.gridColumn = '1 / -1';
      notice.textContent = '💡 目前尚無個人答錯紀錄，以下先均衡精選各科高頻困難陷阱題供速讀；答錯後會自動收錄你的專屬錯題卡！';
      list.appendChild(notice);
      const subjList = state.cramFilter === 'all' ? SUBJECT_ORDER : [state.cramFilter];
      const perSubj = state.cramFilter === 'all' ? 2 : 6;
      subjList.forEach((sid) => {
        const bank = window.EXAM_BANKS[sid];
        if (!bank) return;
        bank.questions.filter((q) => q.difficulty === 'hard').slice(0, perSubj).forEach((q) => {
          list.appendChild(buildCramCard({ ...q, subjectId: sid, subjectName: bank.name }, null));
        });
      });
      return;
    }

    items.sort((a, b) => (b.rec.wrongCount || 0) - (a.rec.wrongCount || 0));
    items.forEach(({ q, rec }) => {
      if (q) list.appendChild(buildCramCard(q, rec));
      else {
        const card = document.createElement('div');
        card.className = 'cram-card';
        const subjName = (window.EXAM_BANKS[rec.subjectId] || {}).name || rec.subjectId;
        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:6px;">
            <span class="pill pill-unit">${escapeHtml(subjName)}｜🎲 動態常錯題型</span>
            <span class="pill pill-hard">曾錯 ${rec.wrongCount} 次</span>
          </div>
          <div style="font-weight:800;color:#5B21B6;margin-bottom:6px;">📌 ${escapeHtml(rec.concept)}</div>
          <div class="muted">建議考前到「錯題複習」按「出新變形題重練」，確保換數字也能 100% 答對！</div>
        `;
        list.appendChild(card);
      }
    });
  }

  function buildCramCard(q, rec) {
    const card = document.createElement('div');
    card.className = 'cram-card' + (state.cramMasked ? ' masked mask-ready' : '');
    card.onclick = () => { if (state.cramMasked || card.classList.contains('masked')) card.classList.toggle('masked'); };
    const statTag = rec
      ? `<span class="pill pill-hard">曾錯 ${rec.wrongCount} 次${rec.activeMistake ? '・待加強' : '・已畢業'}</span>`
      : `<span class="pill pill-hard">高頻陷阱精選</span>`;
    const svgHtml = q.svg ? `<div style="margin:8px 0;">${q.svg}</div>` : '';
    const passHtml = q.passage ? `<div class="muted" style="background:#FFFBEB;padding:8px;border-radius:8px;margin:6px 0;white-space:pre-line;">${escapeHtml(q.passage)}</div>` : '';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <span class="pill pill-unit">${escapeHtml(q.subjectName)}｜${escapeHtml(getUnitName(q.subjectId, q.unit))}</span>
        ${statTag}
      </div>
      <div style="font-weight:800;color:#5B21B6;margin-bottom:4px;">📌 ${escapeHtml(q.concept)}</div>
      ${passHtml}${svgHtml}
      <div style="font-size:0.94rem;white-space:pre-line;">${escapeHtml(q.prompt)}</div>
      <div class="cram-secret">
        <div style="font-weight:900;color:#15803D;margin-bottom:4px;">✅ 答案：${escapeHtml(formatCorrectAnswerText(q))}</div>
        <div style="font-size:0.88rem;color:#334155;">💡 ${escapeHtml(q.explanation)}</div>
      </div>
    `;
    return card;
  }

  // === STATS / PARENT 5-SEC READINESS / HEATMAP ===
  function getReasonTotals() {
    const r = { careless: 0, misread: 0, concept: 0 };
    Object.values(state.progress.records).forEach((rec) => {
      if (rec && rec.errorReasons) {
        r.careless += rec.errorReasons.careless || 0;
        r.misread += rec.errorReasons.misread || 0;
        r.concept += rec.errorReasons.concept || 0;
      }
    });
    return r;
  }

  // === v5.6 PARENT COUNTDOWN SPRINT RADAR ===
  function renderParentSprintRadar() {
    const wrap = document.getElementById('parent-sprint-radar');
    if (!wrap) return;

    const target = new Date(EXAM_DATE_STR + 'T00:00:00');
    const diffDays = Math.max(0, Math.ceil((target.getTime() - Date.now()) / (24 * 3600 * 1000)));
    const records = state.progress.records || {};

    let totalUnseen = 0;
    let totalActiveM = 0;
    const perSubj = [];

    SUBJECT_ORDER.forEach((sid) => {
      const bank = window.EXAM_BANKS && window.EXAM_BANKS[sid];
      if (!bank) return;
      let unseen = 0;
      bank.questions.forEach((q) => {
        const rec = records[q.id];
        if (!rec || (rec.attempts || 0) === 0) unseen += 1;
      });
      let attempts = 0, wrongs = 0, activeM = 0;
      Object.values(records).forEach((rec) => {
        if (rec && rec.subjectId === sid) {
          attempts += rec.attempts || 0;
          wrongs += rec.wrongCount || 0;
          if (rec.activeMistake) activeM += 1;
        }
      });
      const acc = attempts > 0 ? Math.round(((attempts - wrongs) / attempts) * 100) : -1;
      totalUnseen += unseen;
      totalActiveM += activeM;
      perSubj.push({ sid, name: bank.name, icon: bank.icon, unseen, activeM, acc, attempts });
    });

    // Top 3 most time-consuming concepts by avgSec (weighted by timeSamples when available)
    const timeAgg = {};
    Object.values(records).forEach((rec) => {
      if (!rec || !(rec.avgSec > 0)) return;
      const samples = Math.max(1, Number(rec.timeSamples) || 1);
      const tot = Number(rec.totalSec) > 0 ? Number(rec.totalSec) : rec.avgSec * samples;
      const key = `${rec.subjectId}::${rec.conceptGroup || rec.concept}`;
      if (!timeAgg[key]) {
        timeAgg[key] = {
          subjectId: rec.subjectId,
          subjectName: (window.EXAM_BANKS[rec.subjectId] || {}).name || rec.subjectId,
          concept: rec.concept || '重點觀念',
          conceptGroup: rec.conceptGroup || '',
          totalSec: 0,
          samples: 0
        };
      }
      timeAgg[key].totalSec += tot;
      timeAgg[key].samples += samples;
    });
    const topSlow = Object.values(timeAgg)
      .map((x) => ({ ...x, avgSec: Math.round(x.totalSec / Math.max(1, x.samples)) }))
      .sort((a, b) => b.avgSec - a.avgSec)
      .slice(0, 3);

    // Determine weakest subject & unseen/booster status for plain-language advice
    const weakest = perSubj.slice().sort((a, b) => {
      if (b.activeM !== a.activeM) return b.activeM - a.activeM;
      const aScore = a.acc < 0 ? 75 : a.acc;
      const bScore = b.acc < 0 ? 75 : b.acc;
      if (aScore !== bScore) return aScore - bScore;
      return b.unseen - a.unseen;
    })[0] || { sid: 'math', name: '數學', activeM: 0, unseen: 0 };

    const mostUnseen = perSubj.slice().sort((a, b) => b.unseen - a.unseen)[0] || weakest;
    const { list: bList, latest, hasHot } = getBoosterQuestionList();
    const boosterRemain = bList.filter((q) => !records[q.id] || (records[q.id].attempts || 0) === 0).length;
    const boosterLabel = hasHot && hotPackMeta && hotPackMeta.shortTitle
      ? hotPackMeta.shortTitle
      : (latest ? (latest.packId || latest.shortTitle || '最新補充包') : '最新補充包');

    let advice = '';
    if (totalActiveM > 0 && boosterRemain > 0) {
      advice = `目前【${weakest.name}】待畢業錯題最多（${weakest.activeM} 題）、${mostUnseen.name}尚有 ${mostUnseen.unseen} 題新題未寫，建議今天優先刷 1 回${weakest.name}弱點＋1 回 ${boosterLabel} 新題（剩 ${boosterRemain} 題）！`;
    } else if (totalActiveM > 0) {
      const slowTip = topSlow[0] ? `，且「${topSlow[0].concept}」平均耗時 ${topSlow[0].avgSec} 秒` : '';
      advice = `目前【${weakest.name}】待畢業錯題最多（${weakest.activeM} 題）${slowTip}，建議今天先攻克${weakest.name}弱點，並印出紙本錯題卷手寫覆盤！`;
    } else if (totalUnseen > 0) {
      const nextStep = boosterRemain > 0 ? `${boosterLabel} 新題（剩 ${boosterRemain} 題）` : `${mostUnseen.name}未寫新題`;
      advice = `太棒了！五科目前 0 題待畢業錯題，剩餘 ${totalUnseen} 題新題（${mostUnseen.name}剩 ${mostUnseen.unseen} 題），建議今天刷 1 回 ${nextStep} 保持滿分手感！`;
    } else {
      advice = `五科全題庫與錯題皆已清零！考前最後 ${diffDays} 天建議每日 1 回模擬考＋列印高頻素養紙本卷維持穩定度！`;
    }

    const unseenDetail = perSubj.map((s) => `${s.name}${s.unseen}`).join('・');
    const mistakeDetail = perSubj.filter((s) => s.activeM > 0).map((s) => `${s.name}${s.activeM}`).join('・') || '五科皆已清零 🎉';

    wrap.innerHTML = `
      <div class="sr-top">
        <div class="sr-title">🗓️ 家長考前弱點雷達 ＆ 今日最佳行動</div>
        <span class="sr-countdown">${diffDays === 0 ? '🏁 期末考就是今天！' : `⏳ 距離 1/11 期末考倒數 ${diffDays} 天`}</span>
      </div>
      <div class="sr-kpis">
        <div class="sr-kpi">
          <div class="sr-kpi-lbl">📦 剩餘未寫新題總數</div>
          <div class="sr-kpi-val">${totalUnseen} 題</div>
          <div class="sr-kpi-sub">${escapeHtml(unseenDetail)}</div>
        </div>
        <div class="sr-kpi">
          <div class="sr-kpi-lbl">🔥 待畢業錯題總數</div>
          <div class="sr-kpi-val" style="color:${totalActiveM > 0 ? '#DC2626' : '#15803D'};">${totalActiveM} 題</div>
          <div class="sr-kpi-sub">${escapeHtml(mistakeDetail)}</div>
        </div>
        <div class="sr-kpi">
          <div class="sr-kpi-lbl">⏱️ 最花時間 Top 3 觀念</div>
          <div id="sr-slow-list" class="sr-slow-list"></div>
        </div>
      </div>
      <div class="sr-advice-bar">
        <div class="sr-advice-txt">💡 今日建議：${escapeHtml(advice)}</div>
        <div class="sr-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="App.startWeakestSubjectDrill('${escapeHtml(weakest.sid)}')">🎯 立刻攻克最弱科（${escapeHtml(weakest.name)}）</button>
          <button type="button" class="btn btn-accent btn-sm" onclick="App.printMistakeWorksheet()">🖨️ 印出紙本錯題卷</button>
        </div>
      </div>
    `;

    const slowWrap = document.getElementById('sr-slow-list');
    if (slowWrap) {
      if (topSlow.length === 0) {
        slowWrap.innerHTML = '<span class="sr-kpi-sub">作答後自動統計平均耗時 Top 3</span>';
      } else {
        topSlow.forEach((item) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sr-slow-chip';
          btn.title = '點擊立即針對此觀念練 5 題';
          btn.textContent = `【${item.subjectName}】${item.concept} (${item.avgSec}s)`;
          btn.onclick = () => App.trainConceptNow(item.subjectId, item.conceptGroup, item.concept);
          slowWrap.appendChild(btn);
        });
      }
    }
  }

  // === v5.6 ZERO-POPUP A4 PAPER MISTAKE WORKSHEET (Safari AirPrint + Desktop PDF) ===
  let _worksheetPrintTimer = null;

  function selectWorksheetQuestions() {
    const MAX_Q = 15;
    const MIN_BEFORE_BACKFILL = 12;
    const records = state.progress.records || {};
    const picked = [];
    const usedIds = new Set();

    // Tier 1: Active mistakes (static questions only), prioritized by due -> wrongCount -> lastAt
    const activeEntries = getActiveMistakeEntries('all')
      .filter((e) => e.staticQ && !e.key.startsWith('dyn:'))
      .sort((a, b) => {
        const ord = { due: 0, weak: 1, cooldown: 2 };
        const diff = (ord[a.tier.code] ?? 9) - (ord[b.tier.code] ?? 9);
        if (diff !== 0) return diff;
        if ((b.rec.wrongCount || 0) !== (a.rec.wrongCount || 0)) return (b.rec.wrongCount || 0) - (a.rec.wrongCount || 0);
        return (b.rec.lastAt || 0) - (a.rec.lastAt || 0);
      });

    activeEntries.forEach((e) => {
      if (picked.length < MAX_Q && !usedIds.has(e.staticQ.id)) {
        usedIds.add(e.staticQ.id);
        picked.push({ q: e.staticQ, sourceTag: `待畢業錯題（錯 ${e.rec.wrongCount || 1} 次）`, tier: 'active' });
      }
    });

    // Tier 2: If < 12, backfill with historical wrongCount > 0 (graduated static mistakes) up to 15
    if (picked.length < MIN_BEFORE_BACKFILL) {
      const histWrongs = Object.entries(records)
        .filter(([k, rec]) => rec && !k.startsWith('dyn:') && !rec.activeMistake && (rec.wrongCount || 0) > 0 && !usedIds.has(k))
        .sort((a, b) => ((b[1].wrongCount || 0) - (a[1].wrongCount || 0)) || ((b[1].lastAt || 0) - (a[1].lastAt || 0)));

      for (let i = 0; i < histWrongs.length && picked.length < MAX_Q; i++) {
        const [qid, rec] = histWrongs[i];
        const sq = getQuestionById(qid);
        if (sq && !usedIds.has(sq.id)) {
          usedIds.add(sq.id);
          picked.push({ q: sq, sourceTag: `歷史曾錯複檢（錯 ${rec.wrongCount} 次）`, tier: 'history' });
        }
      }
    }

    // Tier 3: If still < 15 (only triggered when Tier 1 was < 12), round-robin backfill high-freq isTeacherChallenge across subjects
    if (picked.length < MAX_Q && (picked.length < MIN_BEFORE_BACKFILL || picked.some((x) => x.tier !== 'active'))) {
      const queues = SUBJECT_ORDER.map((sid) => {
        const bank = window.EXAM_BANKS && window.EXAM_BANKS[sid];
        if (!bank) return [];
        const cands = bank.questions
          .filter((q) => !usedIds.has(q.id) && !q.audioText && (q.isTeacherChallenge || q.difficulty === 'hard'))
          .map((q) => ({ ...q, subjectId: sid, subjectName: bank.name }));
        const unseenTeacher = shuffle(cands.filter((q) => q.isTeacherChallenge && (!records[q.id] || !records[q.id].attempts)));
        const seenTeacher = shuffle(cands.filter((q) => q.isTeacherChallenge && records[q.id] && records[q.id].attempts > 0));
        const otherHard = shuffle(cands.filter((q) => !q.isTeacherChallenge));
        return unseenTeacher.concat(seenTeacher, otherHard);
      });

      let progressMade = true;
      while (picked.length < MAX_Q && progressMade) {
        progressMade = false;
        for (let i = 0; i < queues.length && picked.length < MAX_Q; i++) {
          const nextQ = queues[i].shift();
          if (nextQ && !usedIds.has(nextQ.id)) {
            usedIds.add(nextQ.id);
            picked.push({
              q: nextQ,
              sourceTag: nextQ.isTeacherChallenge ? '高頻素養精選' : '高頻進階精選',
              tier: 'teacher'
            });
            progressMade = true;
          }
        }
      }
    }

    // Group nicely in subject order (國→數→自→社→英) while preserving priority within each subject
    picked.sort((a, b) => SUBJECT_ORDER.indexOf(a.q.subjectId) - SUBJECT_ORDER.indexOf(b.q.subjectId));

    // Pre-shuffle match right columns deterministically for this printout so question & answer key stay aligned
    return picked.map((item) => {
      if (item.q.type === 'match' && Array.isArray(item.q.matchRight)) {
        return { ...item, matchRightOrder: shuffle(item.q.matchRight.map((_, idx) => idx)) };
      }
      return item;
    });
  }

  function formatWorksheetAnswer(item) {
    const q = item.q;
    if (q.type === 'single') return `(${q.answer + 1}) ${q.options[q.answer]}`;
    if (q.type === 'tf') return q.answer ? '○ 正確（O）' : '✕ 錯誤（X）';
    if (q.type === 'multi') return q.answer.map((i) => `(${i + 1}) ${q.options[i]}`).join('、');
    if (q.type === 'fill') {
      const alts = Array.isArray(q.answer) ? q.answer.slice(1, 3) : [];
      const primary = Array.isArray(q.answer) ? q.answer[0] : String(q.answer);
      return alts.length > 0 ? `${primary}（亦可答：${alts.join('／')}）` : primary;
    }
    if (q.type === 'match' && Array.isArray(q.matchLeft)) {
      const order = item.matchRightOrder || q.matchRight.map((_, i) => i);
      return q.matchLeft.map((l, i) => {
        const letterIdx = order.indexOf(q.answer[i]);
        const letter = String.fromCharCode(65 + Math.max(0, letterIdx));
        return `${i + 1}→${letter}（${l} → ${q.matchRight[q.answer[i]]}）`;
      }).join('；');
    }
    return formatCorrectAnswerText(q);
  }

  function buildWorksheetHtml(items) {
    const dateStr = todayKey();
    const activeCnt = items.filter((x) => x.tier === 'active').length;
    const histCnt = items.filter((x) => x.tier === 'history').length;
    const teacherCnt = items.filter((x) => x.tier === 'teacher').length;
    const subParts = [];
    if (activeCnt > 0) subParts.push(`待畢業錯題 ${activeCnt} 題`);
    if (histCnt > 0) subParts.push(`歷史曾錯複檢 ${histCnt} 題`);
    if (teacherCnt > 0) subParts.push(`各科高頻素養 ${teacherCnt} 題`);

    const questionsHtml = items.map((item, idx) => {
      const q = item.q;
      const num = idx + 1;
      const unitName = getUnitName(q.subjectId, q.unit);
      const typeTag = q.type === 'multi' ? '【多選題】' : q.type === 'tf' ? '【是非題】' : q.type === 'fill' ? '【填空／計算】' : q.type === 'match' ? '【配對題】' : '';
      const prefixBlank = (q.type === 'single' || q.type === 'tf') ? '（　　）' : '';
      const passageHtml = q.passage ? `<div class="pw-passage">${escapeHtml(q.passage)}</div>` : '';
      const svgHtml = q.svg ? `<div class="pw-svg">${q.svg}</div>` : '';
      const audioNoteHtml = q.audioText ? `<div class="pw-audio-note">🎧 聽力題：請家長依末頁「解答頁題稿」朗讀 2 遍後作答。</div>` : '';

      let bodyHtml = '';
      if (q.type === 'single' && Array.isArray(q.options)) {
        const longOpt = q.options.some((o) => String(o).length > 18);
        bodyHtml = `<div class="pw-options${longOpt ? ' single-col' : ''}">` +
          q.options.map((opt, i) => `<div>(${i + 1}) ${escapeHtml(opt)}</div>`).join('') +
          `</div>`;
      } else if (q.type === 'multi' && Array.isArray(q.options)) {
        const longOpt = q.options.some((o) => String(o).length > 18);
        bodyHtml = `<div class="pw-options${longOpt ? ' single-col' : ''}">` +
          q.options.map((opt, i) => `<div>□ (${i + 1}) ${escapeHtml(opt)}</div>`).join('') +
          `</div>`;
      } else if (q.type === 'tf') {
        bodyHtml = `<div class="pw-options"><div>□ ○ 正確（O）</div><div>□ ✕ 錯誤（X）</div></div>`;
      } else if (q.type === 'fill') {
        bodyHtml = `<div class="pw-fill-line">作答：________________________</div>`;
      } else if (q.type === 'match' && Array.isArray(q.matchLeft)) {
        const order = item.matchRightOrder || q.matchRight.map((_, i) => i);
        const leftCol = q.matchLeft.map((l, i) => `<div>（　）${i + 1}. ${escapeHtml(l)}</div>`).join('');
        const rightCol = order.map((origIdx, pos) => `<div>${String.fromCharCode(65 + pos)}. ${escapeHtml(q.matchRight[origIdx])}</div>`).join('');
        bodyHtml = `<div class="pw-match-grid"><div>${leftCol}</div><div>${rightCol}</div></div>`;
      }

      return `
        <article class="pw-q-item">
          <div class="pw-q-head">
            <span class="pw-q-tag">${escapeHtml(q.subjectName)}｜${escapeHtml(unitName)}</span>
            <span>${escapeHtml(item.sourceTag)}${typeTag ? '・' + typeTag : ''}</span>
          </div>
          ${passageHtml}${svgHtml}${audioNoteHtml}
          <div class="pw-q-prompt">${prefixBlank}${num}. ${escapeHtml(q.prompt)}</div>
          ${bodyHtml}
        </article>
      `;
    }).join('');

    const answersHtml = items.map((item, idx) => {
      const q = item.q;
      const unitName = getUnitName(q.subjectId, q.unit);
      const ansText = formatWorksheetAnswer(item);
      const audioLine = q.audioText ? `<div class="pw-ans-exp">🎧 聽力題稿：${escapeHtml(q.audioText)}</div>` : '';
      return `
        <div class="pw-ans-item">
          <div class="pw-ans-line">第 ${idx + 1} 題【${escapeHtml(q.subjectName)}・${escapeHtml(unitName)}】✅ 答案：${escapeHtml(ansText)}</div>
          ${audioLine}
          <div class="pw-ans-exp">💡 ${escapeHtml(q.explanation || '請回顧本單元重點觀念。')}</div>
        </div>
      `;
    }).join('');

    return `
      <header class="pw-header">
        <h1>Lucy 115上 期末考・專屬弱點紙本特訓卷</h1>
        <div class="pw-meta">列印日期：${escapeHtml(dateStr)}｜共 ${items.length} 題｜姓名：Lucy｜分數：________</div>
        <div class="pw-submeta">題卷組成：${escapeHtml(subParts.join(' ＋ '))}（寫完請翻至最後一頁自行對答案！）</div>
      </header>
      <div class="pw-questions">${questionsHtml}</div>
      <section class="pw-answer-page">
        <header class="pw-header">
          <h1>🔑 解答與精簡解析頁（Lucy 專屬弱點紙本特訓卷）</h1>
          <div class="pw-meta">列印日期：${escapeHtml(dateStr)}｜共 ${items.length} 題｜家長／Lucy 核對專用</div>
        </header>
        <div class="pw-answers">${answersHtml}</div>
      </section>
    `;
  }

  function renderStats() {
    renderParentSprintRadar();
    // 1. Parent 5-Second Traffic Light Readiness Cards!
    const pWrap = document.getElementById('parent-readiness');
    pWrap.innerHTML = '';
    SUBJECT_ORDER.forEach((sid) => {
      const bank = window.EXAM_BANKS[sid];
      let attempts = 0, wrongs = 0, activeM = 0, touchedUnique = 0;
      Object.entries(state.progress.records).forEach(([k, rec]) => {
        if (rec && rec.subjectId === sid) {
          attempts += rec.attempts || 0;
          wrongs += rec.wrongCount || 0;
          if (rec.activeMistake) activeM += 1;
          if (!k.startsWith('dyn:')) touchedUnique += 1;
        }
      });
      const acc = attempts > 0 ? Math.round(((attempts - wrongs) / attempts) * 100) : -1;
      const cov = Math.round((touchedUnique / Math.max(1, bank.questions.length)) * 100);
      let lightCls = 'light-gray', lightText = '⚪ 尚未開練', summary = '還沒練過這科，建議先做 10 題摸底！';
      if (attempts > 0) {
        if (acc >= 85 && activeM <= 2 && cov >= 20) {
          lightCls = 'light-green'; lightText = '🟢 備戰穩固';
          summary = `正確率 ${acc}%（覆蓋 ${cov}%），可挑戰「🏆 100 分模擬考」維持手感！`;
        } else if (acc >= 68) {
          lightCls = 'light-yellow'; lightText = '🟡 鞏固中';
          summary = `正確率 ${acc}%，尚有 ${activeM} 題待克服錯題，持續刷變形題即可衝高分！`;
        } else {
          lightCls = 'light-red'; lightText = '🔴 優先搶救';
          summary = `目前正確率 ${acc}%、待加強 ${activeM} 題，建議先看「🚑 必考寶典」再特訓紅區單元！`;
        }
      }
      const box = document.createElement('div');
      box.className = 'parent-card';
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
          <strong>${bank.icon} ${escapeHtml(bank.name)}（${escapeHtml(bank.publisher)}）</strong>
          <span class="light-pill ${lightCls}">${lightText}</span>
        </div>
        <div class="muted" style="color:#334155;font-weight:600;margin-bottom:4px;">${summary}</div>
        <div class="muted">題庫 ${bank.questions.length} 題｜已練 ${attempts} 次｜正確率 ${acc < 0 ? '—' : acc + '%'}｜待加強 ${activeM} 題</div>
        <div class="stat-bar-bg"><div class="stat-bar-fill" style="width:${Math.max(0, acc)}%;background:${bank.color}"></div></div>
      `;
      pWrap.appendChild(box);
    });

    // 2. Unit Mastery Heatmap (Click resets difficulty='all' & starts 10-Q drill!)
    const hmWrap = document.getElementById('stats-heatmap');
    hmWrap.innerHTML = '';
    SUBJECT_ORDER.forEach((sid) => {
      const bank = window.EXAM_BANKS[sid];
      const row = document.createElement('div');
      row.className = 'hm-row';
      row.innerHTML = `<div class="hm-row-title">${bank.icon} ${escapeHtml(bank.name)}</div>`;
      const cells = document.createElement('div');
      cells.className = 'hm-cells';

      bank.units.forEach((u) => {
        let att = 0, wr = 0;
        Object.values(state.progress.records).forEach((rec) => {
          if (rec && rec.subjectId === sid && rec.unit === u.id) {
            att += rec.attempts || 0;
            wr += rec.wrongCount || 0;
          }
        });
        const acc = att > 0 ? Math.round(((att - wr) / att) * 100) : -1;
        const cls = acc < 0 ? 'hm-unseen' : acc < 60 ? 'hm-red' : acc < 80 ? 'hm-orange' : acc < 95 ? 'hm-yellow' : 'hm-green';
        const btn = document.createElement('button');
        btn.className = `hm-cell ${cls}`;
        btn.textContent = `${u.name}（${acc < 0 ? '未練' : acc + '%'}）`;
        btn.onclick = () => App.trainUnitNow(sid, u.id);
        cells.appendChild(btn);
      });
      row.appendChild(cells);
      hmWrap.appendChild(row);
    });

    // 3. Error Reasons Summary
    const rTotals = getReasonTotals();
    const rSum = rTotals.careless + rTotals.misread + rTotals.concept;
    const reasonEl = document.getElementById('stats-reasons');
    if (rSum === 0) {
      reasonEl.innerHTML = '<div class="muted">答錯時點選「粗心算錯／沒看清題目／觀念還不熟」，這裡會自動診斷失分主因並給家長陪伴建議！</div>';
    } else {
      const pct = (n) => Math.round((n / rSum) * 100);
      let advice = '繼續保持穩健節奏！';
      if (rTotals.concept >= rTotals.careless && rTotals.concept >= rTotals.misread) {
        advice = '💡 建議：優先多用「🚑 必考寶典」遮罩複習觀念，再練「🔁 同觀念變形題」！';
      } else if (rTotals.misread >= rTotals.careless) {
        advice = '💡 建議：練習時注意橘色地雷詞，考試時養成用手指點著「錯誤／不包括／百個」再作答！';
      } else {
        advice = '💡 建議：善用「✏️ 計算紙（右側欄）」寫整齊直式，寫完後順手驗算一次就能救回超多分！';
      }
      reasonEl.innerHTML = `
        <div style="margin-bottom:6px;">😵 粗心算錯：<strong>${rTotals.careless} 次（${pct(rTotals.careless)}%）</strong></div>
        <div style="margin-bottom:6px;">👀 沒看清題目：<strong>${rTotals.misread} 次（${pct(rTotals.misread)}%）</strong></div>
        <div style="margin-bottom:10px;">🧩 觀念還不熟：<strong>${rTotals.concept} 次（${pct(rTotals.concept)}%）</strong></div>
        <div style="font-size:0.9rem;color:#5B21B6;font-weight:700;">${advice}</div>
      `;
    }

    // 4. Score Trend SVG
    const trendEl = document.getElementById('stats-trend');
    const hist = (state.progress.history || []).slice(-7);
    if (hist.length === 0) {
      trendEl.innerHTML = '<div class="muted">完成測驗後，這裡會自動畫出最近 7 次分數進步折線圖！</div>';
    } else {
      const pts = hist.map((h, i) => ({
        x: hist.length === 1 ? 150 : 30 + (i * 240) / (hist.length - 1),
        y: 115 - (h.score / 100) * 90,
        score: h.score,
        isMock: h.isMockExam
      }));
      const poly = pts.map((p) => `${p.x},${p.y}`).join(' ');
      trendEl.innerHTML = `
        <svg viewBox="0 0 300 135" style="width:100%;max-width:320px;height:auto;display:block;margin:0 auto;">
          <line x1="20" y1="25" x2="280" y2="25" stroke="#E2E8F0"/>
          <line x1="20" y1="70" x2="280" y2="70" stroke="#E2E8F0"/>
          <line x1="20" y1="115" x2="280" y2="115" stroke="#94A3B8" stroke-width="1.5"/>
          <polyline fill="none" stroke="#2563EB" stroke-width="3" points="${poly}"/>
          ${pts.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="${p.isMock ? 6.5 : 4.5}" fill="${p.isMock ? '#D97706' : '#2563EB'}"/><text x="${p.x}" y="${p.y - 9}" text-anchor="middle" font-size="11" font-weight="bold" fill="${p.isMock ? '#B45309' : '#1E40AF'}">${p.score}</text>`).join('')}
        </svg>
        <div class="muted" style="text-align:center;font-size:0.8rem;">🔵 一般練習 ／ 🟠 100分模擬段考</div>
      `;
    }

    // 5. Clickable Weak Concepts Ranking!
    const conceptAgg = {};
    Object.values(state.progress.records).forEach((rec) => {
      if (!rec || (rec.wrongCount || 0) <= 0) return;
      const key = `${rec.subjectId}::${rec.conceptGroup || rec.concept}`;
      if (!conceptAgg[key]) {
        conceptAgg[key] = {
          subjectId: rec.subjectId,
          subjectName: (window.EXAM_BANKS[rec.subjectId] || {}).name || rec.subjectId,
          concept: rec.concept,
          conceptGroup: rec.conceptGroup || '',
          wrongs: 0, attempts: 0
        };
      }
      conceptAgg[key].wrongs += rec.wrongCount;
      conceptAgg[key].attempts += rec.attempts;
    });
    const ranked = Object.values(conceptAgg).sort((a, b) => b.wrongs - a.wrongs).slice(0, 10);
    const weakEl = document.getElementById('stats-weak-concepts');
    weakEl.innerHTML = '';
    if (ranked.length === 0) {
      weakEl.innerHTML = '<div class="muted">尚無錯題紀錄，開始作答後會自動抓出最常失分的觀念排行！</div>';
    } else {
      ranked.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'review-item bad clickable';
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.alignItems = 'center';
        row.style.gap = '10px';
        row.style.flexWrap = 'wrap';
        row.innerHTML = `
          <span><strong>#${idx + 1} 【${escapeHtml(item.subjectName)}】${escapeHtml(item.concept)}</strong> — 累計錯 ${item.wrongs} 次（練習 ${item.attempts} 次）</span>
          <button class="btn btn-sm btn-accent">🎯 立刻練 5 題</button>
        `;
        row.onclick = () => App.trainConceptNow(item.subjectId, item.conceptGroup, item.concept);
        weakEl.appendChild(row);
      });
    }
  }

  function switchView(viewName) {
    document.body.classList.remove('printing-worksheet');
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.view === viewName);
    });
    if (viewName !== 'quiz') {
      Speaker.stop();
      stopTimer();
      document.getElementById('main-content').classList.remove('split-wide');
      if (window.Scratchpad && Scratchpad.open) Scratchpad.toggle(false);
    }
    if (viewName === 'home') renderHome();
    if (viewName === 'mistakes') renderMistakes();
    if (viewName === 'cram') renderCram();
    if (viewName === 'stats') renderStats();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // === WEIGHTED GOLDEN SPRINT & TONIGHT'S PRESCRIPTION (Fixes P0 #4!) ===
  function buildWeightedGoldenSprint(scopeSubject, totalCount) {
    const subjects = scopeSubject === 'all' ? SUBJECT_ORDER : [scopeSubject];
    const now = Date.now();
    const candidates = [];
    subjects.forEach((sid) => {
      const bank = window.EXAM_BANKS[sid];
      if (!bank) return;
      bank.questions.forEach((q) => {
        const rec = state.progress.records[q.id];
        let weight = 1 + (q.difficulty === 'hard' ? 1.5 : 0);
        if (!rec) weight += 2.2;
        else {
          weight += (rec.wrongCount || 0) * 3;
          weight += ((rec.errorReasons && rec.errorReasons.concept) || 0) * 4;
          if (rec.activeMistake && (!rec.nextReviewAt || rec.nextReviewAt <= now)) weight += 6;
          weight -= (rec.streak || 0) * 1.2;
        }
        candidates.push({ q: { ...q, subjectId: sid, subjectName: bank.name }, w: Math.max(0.5, weight) });
      });
    });

    const dynTarget = Math.max(2, Math.round(totalCount * 0.4));
    const staticTarget = totalCount - dynTarget;
    const pickedStatic = [];
    const pool = candidates.slice();
    while (pickedStatic.length < staticTarget && pool.length > 0) {
      const sumW = pool.reduce((acc, x) => acc + x.w, 0);
      let r = Math.random() * sumW;
      let idx = 0;
      for (let i = 0; i < pool.length; i++) {
        r -= pool[i].w;
        if (r <= 0) { idx = i; break; }
      }
      pickedStatic.push(pool.splice(idx, 1)[0].q);
    }

    // Fixes P0 #4: Call generateBatch ONCE per subject so shuffled generators vary instead of repeating index 0!
    const dynList = [];
    const basePerSubj = Math.floor(dynTarget / subjects.length);
    let rem = dynTarget % subjects.length;
    shuffle(subjects).forEach((sid) => {
      const need = basePerSubj + (rem-- > 0 ? 1 : 0);
      if (need > 0 && window.VARIANT_ENGINE) {
        dynList.push(...window.VARIANT_ENGINE.generateBatch(sid, [], need));
      }
    });
    return shuffle(pickedStatic.concat(dynList)).slice(0, totalCount);
  }

  // === REALISTIC 100-POINT MOCK FINAL EXAM BUILDER (20 Questions × 5 pts) ===
  function buildMockFinalExam(subjectId) {
    const bank = window.EXAM_BANKS[subjectId];
    if (!bank) return [];
    const skipMastered = isSkipMasteredOn();
    const pickFromUnit = (uId, count, usedIds) => {
      const rawPool = bank.questions.filter((q) => q.unit === uId && !usedIds.has(q.id));
      const pool = orderCandidatesByTier(rawPool, skipMastered, false);
      const out = [];
      for (const q of pool) {
        if (out.length >= count) break;
        usedIds.add(q.id);
        out.push({ ...q, subjectId: bank.id, subjectName: bank.name });
      }
      return out;
    };

    const used = new Set();
    let paper = [];
    if (subjectId === 'math') {
      const quota = { U6: 4, U7: 4, U8: 5, U9: 4, U10: 3 };
      Object.entries(quota).forEach(([u, n]) => {
        const dynN = u === 'U10' ? 1 : 1;
        const statN = n - dynN;
        paper.push(...pickFromUnit(u, statN, used));
        if (window.MATH_GENERATOR) {
          paper.push(...window.MATH_GENERATOR.generateBatch([u], dynN).map((q) => ({ ...q, subjectId: 'math', subjectName: '數學', isVariant: true })));
        }
      });
    } else if (subjectId === 'science' || subjectId === 'social') {
      paper.push(...pickFromUnit('U3', 10, used));
      paper.push(...pickFromUnit('U4', 10, used));
    } else if (subjectId === 'chinese') {
      ['L7', 'L8', 'L9', 'L10', 'L11', 'L12'].forEach((u) => paper.push(...pickFromUnit(u, 2, used)));
      paper.push(...pickFromUnit('L_ALL', 8, used));
    } else if (subjectId === 'english') {
      ['U1_BL_CL', 'U2_FL_GL', 'U3_PL_SL', 'U4_BR_CR', 'U5_FR_GR', 'U6_PR', 'U7_DR_TR'].forEach((u) => {
        paper.push(...pickFromUnit(u, 2, used));
      });
      if (window.VARIANT_ENGINE) {
        paper.push(...window.VARIANT_ENGINE.generateBatch('english', [], 6));
      }
    }
    // Backfill if any unit was short (still prioritizing unseen -> mistake -> mastered!)
    if (paper.length < 20) {
      const rest = orderCandidatesByTier(bank.questions.filter((q) => !used.has(q.id)), skipMastered, false);
      rest.slice(0, 20 - paper.length).forEach((q) => paper.push({ ...q, subjectId: bank.id, subjectName: bank.name }));
    }
    return paper.slice(0, 20);
  }

  // === v4.0: 40-QUESTION / 60-MIN REALISTIC MIXED FINAL EXAM ===
  function buildFullMockExam(subjectId) {
    const bank = window.EXAM_BANKS[subjectId];
    if (!bank) return [];
    const used = new Set();
    const paper = [];
    const allPool = bank.questions.map((q) => ({ ...q, subjectId: bank.id, subjectName: bank.name }));

    const skipMastered = isSkipMasteredOn();
    const takeMatching = (pred, limit, prioritizeHard) => {
      const raw = allPool.filter((q) => !used.has(q.id) && pred(q));
      const cands = orderCandidatesByTier(raw, skipMastered, prioritizeHard);
      const out = [];
      for (const q of cands) {
        if (out.length >= limit) break;
        used.add(q.id);
        out.push(q);
      }
      return out;
    };

    // Special structured 40-Q ESL Paper (Part A: Listening 12 -> Part B: Phonics/TF 10 -> Part C: Cloze/Reading 10 -> Part D: Spelling 8)
    if (subjectId === 'english') {
      paper.push(...takeMatching((q) => Boolean(q.audioText) && q.type === 'single', 12, true));
      paper.push(...takeMatching((q) => q.conceptGroup === 'eng-blend' || q.type === 'tf', 10, true));
      paper.push(...takeMatching((q) => q.conceptGroup === 'eng-reading' || q.conceptGroup === 'eng-cloze' || q.type === 'match', 10, true));
      paper.push(...takeMatching((q) => q.type === 'fill', 8, true));
      if (paper.length < 40) paper.push(...takeMatching(() => true, 40 - paper.length, false));
      if (paper.length < 40 && window.VARIANT_ENGINE) {
        window.VARIANT_ENGINE.generateBatch('english', [], 40 - paper.length).forEach((dq) => {
          if (paper.length < 40 && !used.has(dq.id)) { used.add(dq.id); paper.push(dq); }
        });
      }
      const eslRank = (q) => {
        if (q.audioText && q.type === 'single') return 0;
        if (q.type === 'tf' || q.conceptGroup === 'eng-blend') return 1;
        if (q.type === 'fill') return 3;
        return 2;
      };
      paper.sort((a, b) => eslRank(a) - eslRank(b));
      return paper.slice(0, 40);
    }

    // 1. Reserve 8 teacher / literacy / SVG questions first (group adjacent if shared passage!)
    const litPicked = takeMatching((q) => Boolean(q.isTeacherChallenge || q.passage || q.svg), 8, true);
    paper.push(...litPicked);

    // 2. Question-type quotas approximating real Grade 4 40-Q mixed exam papers
    const tfQuota = subjectId === 'math' ? 2 : 6;
    const fillQuota = (subjectId === 'math' || subjectId === 'chinese') ? 8 : 4;
    const multiMatchQuota = 4;
    paper.push(...takeMatching((q) => q.type === 'tf', tfQuota, false));
    paper.push(...takeMatching((q) => q.type === 'multi' || q.type === 'match', multiMatchQuota, true));
    paper.push(...takeMatching((q) => q.type === 'fill', fillQuota, true));

    // Fill math dynamic fill items if static fills are short
    if (subjectId === 'math' && window.MATH_GENERATOR) {
      let fillCount = paper.filter((q) => q.type === 'fill').length;
      const fillKeys = ['u9-mul-borrow', 'u9-fraction-borrow', 'u10-omitted-dual-line', 'u7-decimal-compare-chain', 'u8-order-ops', 'u6-isosceles-angle'];
      let fi = 0;
      while (fillCount < 8 && paper.length < 36) {
        const dyn = { ...window.MATH_GENERATOR.generateByKey(fillKeys[fi % fillKeys.length]), subjectId: 'math', subjectName: '數學', isVariant: true };
        if (!used.has(dyn.id)) {
          used.add(dyn.id);
          paper.push(dyn);
          fillCount += 1;
        }
        fi += 1;
      }
    }

    // 3. Single-choice questions to approach 40
    const remainForSingle = Math.max(0, 40 - paper.length);
    paper.push(...takeMatching((q) => q.type === 'single', remainForSingle, true));

    // 4. Backfill from any remaining unused questions in the bank
    if (paper.length < 40) {
      paper.push(...takeMatching(() => true, 40 - paper.length, false));
    }

    // 5. Final dynamic backfill if a subject ever had < 40 static questions
    if (paper.length < 40 && window.VARIANT_ENGINE) {
      const dynExtra = window.VARIANT_ENGINE.generateBatch(subjectId, [], 40 - paper.length);
      dynExtra.forEach((dq) => {
        if (paper.length < 40 && !used.has(dq.id)) {
          used.add(dq.id);
          paper.push(dq);
        }
      });
    }

    // Order realistically: TF -> Single -> Multi/Match -> Fill -> Literacy/Teacher sets
    const typeRank = (q) => {
      if (q.isTeacherChallenge || q.passage) return 4;
      if (q.type === 'tf') return 0;
      if (q.type === 'single') return 1;
      if (q.type === 'multi' || q.type === 'match') return 2;
      return 3;
    };
    paper.sort((a, b) => {
      const ra = typeRank(a), rb = typeRank(b);
      if (ra !== rb) return ra - rb;
      if (ra === 4 && a.passage && b.passage && a.passage !== b.passage) return a.passage.localeCompare(b.passage);
      return 0;
    });
    return paper.slice(0, 40);
  }

  // === PUBLIC APP API ===
  window.App = {
    getCurrentSubject() { return state.config.subject; },
    getMistakeFilter() { return state.mistakeFilter; },
    isCramMasked() { return state.cramMasked; },
    safeNav(viewName) {
      if (state.session && !state.session.completed && viewName !== 'quiz') {
        if (!confirm('測驗還在進行中，確定要離開並放棄目前的作答進度嗎？')) return;
        state.session = null;
      }
      switchView(viewName);
    },
    goHome() { state.session = null; switchView('home'); },
    toggleSound() { state.progress.prefs.sound = !state.progress.prefs.sound; saveProgress(state.progress); applyPrefs(); },
    toggleEyecare() { state.progress.prefs.eyecare = !state.progress.prefs.eyecare; saveProgress(state.progress); applyPrefs(); },
    cycleFontSize() {
      const order = ['md', 'lg', 'xl'];
      state.progress.prefs.fontSize = order[(order.indexOf(state.progress.prefs.fontSize || 'md') + 1) % order.length];
      saveProgress(state.progress); applyPrefs();
    },
    toggleSpeechRate() {
      state.progress.prefs.speechRate = (state.progress.prefs.speechRate || 1.0) >= 0.95 ? 0.85 : 1.0;
      saveProgress(state.progress); applyPrefs();
      if (Speaker.speaking) { Speaker.stop(); App.toggleSpeak(); }
    },
    toggleTimerHide() {
      if (!state.session) return;
      state.session.timerHidden = !state.session.timerHidden;
      const el = document.getElementById('quiz-timer-text');
      if (el && state.session.timerHidden) el.textContent = '⏱️ 已隱藏';
    },
    setConfig(key, val) { state.config[key] = val; renderConfigPanel(); },
    setCramTab(tab) { state.cramTab = tab; renderCram(); },
    toggleCramMask() { state.cramMasked = !state.cramMasked; renderCram(); },
    clearPassageHighlights() {
      document.querySelectorAll('#q-passage .passage-sent.hl').forEach((el) => el.classList.remove('hl'));
    },
    revealNextHint() {
      const s = state.session;
      if (!s || s.mode !== 'instant') return;
      const cur = s.hintLevel[s.index] || 0;
      if (cur < 2) {
        s.hintLevel[s.index] = cur + 1;
        renderQuestion();
      }
    },
    openChineseGridForCurrent() {
      const s = state.session;
      if (!s || !window.Scratchpad) return;
      const q = s.questions[s.index];
      const target = (Array.isArray(q.answer) && q.answer[0]) ? String(q.answer[0]) : '';
      Scratchpad.openGridPractice(target);
    },
    startConfiguredQuiz() {
      const bank = window.EXAM_BANKS[state.config.subject];
      const rawPool = getFilteredPool();
      const mixOn = document.getElementById('chk-mix-dynamic').checked;
      const skipMastered = isSkipMasteredOn();
      const isAll = state.config.count === 999;

      let pool = [];
      if (skipMastered) {
        // v5.1 Smart 4-Tier Queue: ~75% Unseen + ~25% Active Mistakes + Dynamic, SKIPPING Mastered!
        const unseen = shuffle(rawPool.filter((q) => classifyQuestionStatus(q) === 'unseen'));
        const mistakes = orderCandidatesByTier(rawPool.filter((q) => classifyQuestionStatus(q) === 'mistake'), true, false);
        const mastered = shuffle(rawPool.filter((q) => classifyQuestionStatus(q) === 'mastered'));

        const dynBudget = (mixOn && window.VARIANT_ENGINE)
          ? (isAll ? (state.config.subject === 'math' ? 8 : 4) : Math.max(1, Math.floor(state.config.count * 0.2)))
          : 0;
        const dynBatch = dynBudget > 0
          ? window.VARIANT_ENGINE.generateBatch(state.config.subject, state.config.units, dynBudget)
          : [];

        if (isAll) {
          const fresh = unseen.concat(mistakes);
          pool = fresh.length > 0 ? shuffle(fresh.concat(dynBatch)) : shuffle(mastered.concat(dynBatch));
        } else {
          const staticBudget = Math.max(0, state.config.count - dynBatch.length);
          const mistakeQuota = mistakes.length > 0 ? Math.min(mistakes.length, Math.max(1, Math.round(staticBudget * 0.25))) : 0;
          const usedIds = new Set();
          const pickedMistakes = [];
          for (let i = 0; i < mistakeQuota; i++) {
            const mq = mistakes[i];
            usedIds.add(mq.id);
            pickedMistakes.push(mq);
          }
          const unseenQuota = Math.max(0, staticBudget - pickedMistakes.length);
          const pickedUnseen = unseen.slice(0, unseenQuota);
          pickedUnseen.forEach((q) => usedIds.add(q.id));

          let combined = pickedUnseen.concat(pickedMistakes);
          // If unseen ran low, fill remaining slots with extra mistakes -> extra unseen -> extra dynamic -> mastered fallback
          if (combined.length < staticBudget) {
            mistakes.slice(mistakeQuota).forEach((q) => {
              if (combined.length < staticBudget && !usedIds.has(q.id)) { usedIds.add(q.id); combined.push(q); }
            });
          }
          if (combined.length < staticBudget && mixOn && window.VARIANT_ENGINE) {
            const extraDyn = window.VARIANT_ENGINE.generateBatch(state.config.subject, state.config.units, staticBudget - combined.length);
            combined = combined.concat(extraDyn);
          }
          if (combined.length < staticBudget) {
            mastered.forEach((q) => {
              if (combined.length < staticBudget && !usedIds.has(q.id)) { usedIds.add(q.id); combined.push(q); }
            });
          }
          pool = shuffle(combined.concat(dynBatch)).slice(0, state.config.count);
        }
      } else {
        pool = shuffle(rawPool);
        if (mixOn && window.VARIANT_ENGINE) {
          const extraBatch = window.VARIANT_ENGINE.generateBatch(
            state.config.subject,
            state.config.units,
            isAll ? (state.config.subject === 'math' ? 8 : 4) : Math.max(2, Math.floor(state.config.count * (state.config.subject === 'math' ? 0.35 : 0.25)))
          );
          if (isAll) {
            pool = shuffle(pool.concat(extraBatch));
          } else {
            const staticCount = Math.max(0, state.config.count - extraBatch.length);
            pool = shuffle(pool.slice(0, staticCount).concat(extraBatch));
          }
        } else if (!isAll) {
          pool = pool.slice(0, state.config.count);
        }
      }

      const modeText = state.config.mode === 'instant' ? '即時練習' : '模擬考';
      startSession(`${bank.name}・${modeText}${skipMastered ? '（新題優先）' : ''}`, pool, state.config.mode, bank.id);
    },
    startBoosterPack(limitCount) {
      const { list, latest, latestList, hotQs, hasHot } = getBoosterQuestionList();
      if (list.length === 0) {
        alert('目前沒有最新補充包題目！');
        return;
      }
      const isSeen = (q) => Boolean(state.progress.records[q.id] && state.progress.records[q.id].attempts > 0);
      const topIds = new Set(latestList.concat(hotQs).map((q) => q.id));
      const topUnseen = shuffle(list.filter((q) => topIds.has(q.id) && !isSeen(q)));
      const olderUnseen = shuffle(list.filter((q) => !topIds.has(q.id) && !isSeen(q)));
      const unseen = topUnseen.concat(olderUnseen);
      const seen = shuffle(list.filter(isSeen));
      const ordered = unseen.concat(seen);
      const maxN = Number(limitCount) || 10;
      const cap = maxN >= 999 ? Math.min(40, Math.max(10, unseen.length || ordered.length)) : maxN;
      const picked = (unseen.length > 0 ? unseen : ordered).slice(0, cap);
      const label = (latest ? (latest.shortTitle || latest.packId) : (hasHot && hotPackMeta ? hotPackMeta.shortTitle : '最新補充包'));
      startSession(`🎁 ${label}（${unseen.length > 0 ? '零舊題優先' : '全破重刷'}）`, picked, 'instant', 'all', { forceShuffle: true });
    },
    startBossLiteracyDrill() {
      const sid = state.config.subject;
      const bank = window.EXAM_BANKS[sid];
      if (!bank) return;
      const allHard = bank.questions
        .filter((q) => q.isTeacherChallenge || q.difficulty === 'hard')
        .map((q) => ({ ...q, subjectId: sid, subjectName: bank.name }));
      const unseenTeacher = shuffle(allHard.filter((q) => q.isTeacherChallenge && (!state.progress.records[q.id] || state.progress.records[q.id].attempts === 0)));
      const unseenHard = shuffle(allHard.filter((q) => !q.isTeacherChallenge && (!state.progress.records[q.id] || state.progress.records[q.id].attempts === 0)));
      const seenTeacher = shuffle(allHard.filter((q) => q.isTeacherChallenge && state.progress.records[q.id] && state.progress.records[q.id].attempts > 0));
      const seenHard = shuffle(allHard.filter((q) => !q.isTeacherChallenge && state.progress.records[q.id] && state.progress.records[q.id].attempts > 0));
      const ordered = unseenTeacher.concat(unseenHard, seenTeacher, seenHard);
      const picked = ordered.slice(0, 10);
      if (picked.length === 0) {
        alert('本科目前沒有困難素養題可出！');
        return;
      }
      startSession(`👹 ${bank.name}・素養魔王專攻（雙倍討伐券）`, picked, 'instant', sid, { forceShuffle: true, isTeacherMode: true });
    },
    startMockFinalExam() {
      const sid = state.config.subject;
      const bank = window.EXAM_BANKS[sid];
      const mins = sid === 'english' ? 20 : 35;
      const paper = buildMockFinalExam(sid);
      startSession(`🏆 ${bank.name}・20題速戰模擬考${sid === 'english' ? '（含聽力）' : ''}`, paper, 'exam', sid, { isMockExam: true, timeLimitMin: mins, forceShuffle: true });
    },
    startFullMockExam(minutes) {
      const sid = state.config.subject;
      const bank = window.EXAM_BANKS[sid];
      const mins = Number(minutes) || (sid === 'english' ? 40 : 60);
      const paper = buildFullMockExam(sid);
      startSession(`🏆 ${bank.name}・40題 ${mins}分擬真期末大考${sid === 'english' ? '（含聽力）' : ''}`, paper, 'exam', sid, { isMockExam: true, timeLimitMin: mins, forceShuffle: true });
    },
    startExtendedMistakeDrill(scope) {
      const sc = scope || 'all';
      const weakRecords = Object.entries(state.progress.records || {})
        .filter(([, rec]) => rec && (rec.activeMistake || (rec.wrongCount || 0) >= 2) && (sc === 'all' || rec.subjectId === sc))
        .sort((a, b) => {
          const aDue = a[1].activeMistake ? 1 : 0;
          const bDue = b[1].activeMistake ? 1 : 0;
          if (aDue !== bDue) return bDue - aDue;
          return (b[1].wrongCount || 0) - (a[1].wrongCount || 0);
        });
      if (weakRecords.length === 0) {
        alert('目前還沒有錯題紀錄可以延伸變形喔！先挑戰一份「👨‍🏫 老師素養魔王」或「40題擬真大考」吧！');
        return;
      }
      const picked = [];
      const used = new Set();
      const targetMax = Math.min(12, Math.max(8, weakRecords.length));
      // Avoid repeating the exact original question IDs
      weakRecords.forEach(([key]) => { if (!key.startsWith('dyn:')) used.add(key); });

      weakRecords.forEach(([key, rec]) => {
        if (picked.length >= targetMax) return;
        const sid = rec.subjectId;
        const bank = window.EXAM_BANKS[sid];
        if (!bank) return;

        // 1. Try generating a fresh dynamic variant matching this exact weak concept
        let added = null;
        if (rec.generatorKey && window.MATH_GENERATOR) {
          const dyn = { ...window.MATH_GENERATOR.generateByKey(rec.generatorKey), subjectId: 'math', subjectName: '數學', isVariant: true, _parentMistakeKey: key };
          added = dyn;
        } else if (window.VARIANT_ENGINE) {
          const staticQ = key.startsWith('dyn:') ? null : getQuestionById(key);
          const v = staticQ
            ? window.VARIANT_ENGINE.generateForQuestion(staticQ)
            : window.VARIANT_ENGINE.generateForQuestion({ subjectId: sid, conceptGroup: rec.conceptGroup });
          if (v) { v._parentMistakeKey = key; added = v; }
        }
        if (added && !used.has(added.id)) {
          used.add(added.id);
          picked.push(added);
          return;
        }

        // 2. Otherwise pull a matching-concept or matching-unit v4 teacher challenge question
        const tCands = shuffle(bank.questions.filter((q) => !used.has(q.id) && (
          (rec.conceptGroup && q.conceptGroup === rec.conceptGroup) ||
          (q.isTeacherChallenge && rec.unit && q.unit === rec.unit)
        )));
        if (tCands.length > 0) {
          const pickQ = { ...tCands[0], subjectId: sid, subjectName: bank.name, _parentMistakeKey: key, isVariant: true };
          used.add(pickQ.id);
          picked.push(pickQ);
        }
      });

      // Backfill with v4 teacher challenge questions from weak subjects so drill feels substantial
      if (picked.length < 8) {
        const weakSubjs = [...new Set(weakRecords.map(([, r]) => r.subjectId))];
        const pool = [];
        weakSubjs.forEach((sid) => {
          const b = window.EXAM_BANKS[sid];
          if (!b) return;
          b.questions.filter((q) => q.isTeacherChallenge && !used.has(q.id))
            .forEach((q) => pool.push({ ...q, subjectId: sid, subjectName: b.name }));
        });
        shuffle(pool).slice(0, 8 - picked.length).forEach((q) => {
          used.add(q.id);
          picked.push(q);
        });
      }

      if (picked.length === 0) {
        alert('這個範圍的延伸變形題已經都練過囉，試試全五科或擬真大考吧！');
        return;
      }
      startSession('🧬 錯題延伸變形特訓（只出變化與素養）', shuffle(picked), 'instant', sc, { forceShuffle: true });
    },
    startSubjectDynamicChallenge() {
      const bank = window.EXAM_BANKS[state.config.subject];
      const dynQs = window.VARIANT_ENGINE.generateBatch(state.config.subject, state.config.units, 10);
      if (dynQs.length === 0) {
        alert('目前勾選的單元以精選靜態題為主，將自動從靜態題庫隨機洗牌出題！');
        App.startConfiguredQuiz();
        return;
      }
      startSession(`${bank.name}・🎲 動態變形題特訓`, dynQs, 'instant', bank.id, { forceShuffle: true });
    },
    startGoldenSprint(scope) {
      const qs = buildWeightedGoldenSprint(scope || 'all', 10);
      const label = scope === 'all' ? '全五科' : window.EXAM_BANKS[scope].name;
      startSession(`⚡ ${label}黃金衝刺卷`, qs, 'instant', scope || 'all', { forceShuffle: true });
    },
    startTonightPrescription() {
      const entries = getActiveMistakeEntries('all');
      const dueEntries = entries.filter((e) => e.tier.code === 'due');
      const weakEntries = entries.filter((e) => e.tier.code === 'weak').sort((a, b) => (b.rec.wrongCount || 0) - (a.rec.wrongCount || 0));
      const picked = [];
      const used = new Set();

      const addFromEntry = (entry) => {
        if (entry.staticQ) {
          const v = findVariantForQuestion(entry.staticQ, used);
          if (v) { v._parentMistakeKey = entry.key; used.add(v.id); picked.push(v); return; }
          if (!used.has(entry.staticQ.id)) { used.add(entry.staticQ.id); picked.push(entry.staticQ); }
        } else if (entry.rec.generatorKey && window.MATH_GENERATOR) {
          const d = { ...window.MATH_GENERATOR.generateByKey(entry.rec.generatorKey), subjectId: 'math', subjectName: '數學', _parentMistakeKey: entry.key };
          picked.push(d);
        } else if (window.VARIANT_ENGINE) {
          const dyn = window.VARIANT_ENGINE.generateForQuestion({ subjectId: entry.rec.subjectId, conceptGroup: entry.rec.conceptGroup });
          if (dyn) { dyn._parentMistakeKey = entry.key; picked.push(dyn); }
        }
      };

      dueEntries.slice(0, 4).forEach(addFromEntry);
      weakEntries.slice(0, Math.max(0, 7 - picked.length)).forEach(addFromEntry);

      if (picked.length < 10) {
        const fill = buildWeightedGoldenSprint('all', 10 - picked.length);
        fill.forEach((q) => { if (!used.has(q.id)) { used.add(q.id); picked.push(q); } });
      }
      startSession('💊 今晚 15 分鐘複習處方箋', shuffle(picked).slice(0, 10), 'instant', 'all', { forceShuffle: true });
    },
    trainUnitNow(sid, unitId) {
      state.config.subject = sid;
      state.config.units = [unitId];
      state.config.difficulty = 'all';
      state.config.mode = 'instant';
      state.config.count = 10;
      const pool = shuffle(getFilteredPool(sid, [unitId], 'all')).slice(0, 10);
      startSession(`🎯 ${window.EXAM_BANKS[sid].name}・${getUnitName(sid, unitId)}`, pool, 'instant', sid, { forceShuffle: true });
    },
    trainConceptNow(sid, conceptGroup, conceptLabel) {
      const bank = window.EXAM_BANKS[sid];
      if (!bank) return;
      let qs = bank.questions
        .filter((q) => (conceptGroup && q.conceptGroup === conceptGroup) || q.concept === conceptLabel)
        .map((q) => ({ ...q, subjectId: sid, subjectName: bank.name }));
      if (window.VARIANT_ENGINE && qs.length > 0 && qs.length < 5) {
        const need = 5 - qs.length;
        for (let i = 0; i < need; i++) {
          const v = window.VARIANT_ENGINE.generateForQuestion(qs[0]);
          if (v) qs.push(v);
        }
      }
      startSession(`🎯 觀念特訓・${conceptLabel}`, shuffle(qs).slice(0, 5), 'instant', sid, { forceShuffle: true });
    },
    startMistakeQuiz(scope, preferVariant) {
      const entries = getActiveMistakeEntries(scope || 'all');
      if (entries.length === 0) { alert('目前沒有待加強錯題囉！'); return; }
      // Prioritize due -> weak -> cooldown; pre-populate used set to prevent duplicates!
      entries.sort((a, b) => {
        const order = { due: 0, weak: 1, cooldown: 2 };
        return (order[a.tier.code] ?? 9) - (order[b.tier.code] ?? 9);
      });
      const used = new Set(entries.filter((e) => e.staticQ).map((e) => e.staticQ.id));
      const qs = [];
      entries.forEach(({ key, rec, staticQ }) => {
        if (staticQ) {
          if (preferVariant) {
            const v = findVariantForQuestion(staticQ, used);
            if (v) { v._parentMistakeKey = key; used.add(v.id); qs.push(v); return; }
          }
          qs.push(staticQ);
        } else if (rec.generatorKey && window.MATH_GENERATOR) {
          const dyn = { ...window.MATH_GENERATOR.generateByKey(rec.generatorKey), subjectId: 'math', subjectName: '數學', _parentMistakeKey: key, isVariant: true };
          qs.push(dyn);
        } else if (window.VARIANT_ENGINE) {
          const dyn = window.VARIANT_ENGINE.generateForQuestion({ subjectId: rec.subjectId, conceptGroup: rec.conceptGroup });
          if (dyn) { dyn._parentMistakeKey = key; qs.push(dyn); }
        }
      });
      startSession(preferVariant ? '🛡️ 錯題防背答案變形重考' : '🔥 錯題原題重考', shuffle(qs), 'instant', scope || 'all', { forceShuffle: true });
    },
    practiceSingleMistake(key, preferVariant) {
      const rec = state.progress.records[key];
      const staticQ = key.startsWith('dyn:') ? null : getQuestionById(key);
      if (staticQ) {
        if (preferVariant) {
          const v = findVariantForQuestion(staticQ, new Set([staticQ.id]));
          if (v) {
            v._parentMistakeKey = key;
            startSession(`🔁 變形題強化・${staticQ.subjectName}`, [v], 'instant', staticQ.subjectId, { forceShuffle: true });
            return;
          }
        }
        startSession(`🔥 單題強化・${staticQ.subjectName}`, [staticQ], 'instant', staticQ.subjectId, { forceShuffle: true });
      } else if (rec) {
        const dyn = rec.generatorKey && window.MATH_GENERATOR
          ? { ...window.MATH_GENERATOR.generateByKey(rec.generatorKey), subjectId: 'math', subjectName: '數學', isVariant: true }
          : window.VARIANT_ENGINE.generateForQuestion({ subjectId: rec.subjectId, conceptGroup: rec.conceptGroup });
        if (dyn) {
          dyn._parentMistakeKey = key;
          startSession('🎲 動態變形題強化', [dyn], 'instant', rec.subjectId, { forceShuffle: true });
        }
      }
    },
    toggleSpeak() {
      const s = state.session;
      if (!s) return;
      if (Speaker.speaking) { Speaker.stop(); return; }
      const q = s.questions[s.index];
      if (q.audioText) {
        Speaker.playEnglish(q.audioText);
        return;
      }
      if (q.subjectId === 'english') {
        const cleanEn = ((q.passage ? q.passage + '. ' : '') + q.prompt)
          .replace(/[（(][^）)]*[\u4e00-\u9fff][^）)]*[）)]/g, ' ')
          .replace(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]+/g, ' ')
          .replace(/🎧|✍️|⚠️|🔤|📖|⭐/g, ' ')
          .replace(/_+/g, ' blank ')
          .replace(/\s+/g, ' ').trim();
        Speaker.playEnglish(cleanEn || q.prompt);
        return;
      }
      const text = (q.passage ? q.passage + '。' : '') + q.prompt;
      Speaker.toggle(text);
    },
    playQuestionAudio(rate) {
      const s = state.session;
      if (!s) return;
      const q = s.questions[s.index];
      if (q && q.audioText) {
        Speaker.playEnglish(q.audioText, rate);
      }
    },
    toggleFlagCurrent() {
      const s = state.session;
      if (!s) return;
      s.flagged[s.index] = !s.flagged[s.index];
      renderQuestion();
    },
    tagErrorReason(reason) {
      const s = state.session;
      if (!s) return;
      const g = s.graded[s.index];
      if (!g || !g.recKey) return;
      this._applyReason(s.index, g.recKey, reason);
      renderQuestion();
    },
    tagSummaryReason(idx, reason, btnEl) {
      const s = state.session;
      if (!s || !s.graded[idx]) return;
      this._applyReason(idx, s.graded[idx].recKey, reason);
      const wrap = btnEl.parentElement;
      wrap.querySelectorAll('.reason-btn').forEach((b) => b.classList.remove('picked'));
      btnEl.classList.add('picked');
    },
    _applyReason(idx, recKey, reason) {
      const s = state.session;
      const rec = state.progress.records[recKey];
      if (!rec) return;
      if (!rec.errorReasons) rec.errorReasons = { careless: 0, misread: 0, concept: 0 };
      const prev = s.reasonTagged[idx];
      if (prev && rec.errorReasons[prev] > 0) rec.errorReasons[prev] -= 1;
      rec.errorReasons[reason] = (rec.errorReasons[reason] || 0) + 1;
      s.reasonTagged[idx] = reason;
      saveProgress(state.progress);
    },
    submitCurrent() {
      const s = state.session;
      if (!s || s.graded[s.index]) return; // Double-tap guard!
      const q = s.questions[s.index];
      const userAns = s.answers[s.index];
      if (!isAnswered(q, userAns)) {
        alert(q.type === 'match' ? '請把左邊所有項目都配對完成再送出喔！' : '請先選擇或輸入答案再送出喔！');
        return;
      }
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      flushCurrentQuestionTime();
      const isCorrect = evaluateAnswer(q, userAns);
      // TA v5.0: Hint 1 is free condition-check; only Hint 2 counts as assisted!
      const usedHint = (s.hintLevel[s.index] || 0) >= 2;
      const qSec = (s.questionTimes && s.questionTimes[s.index]) || 0;
      const { key, outcome } = recordAttempt(q, isCorrect, usedHint, qSec);
      s.combo = (isCorrect && !usedHint) ? s.combo + 1 : 0;
      let rpgText = '';
      if (window.LucyRPG) {
        const rRes = LucyRPG.awardQuestion(state.progress, {
          isCorrect,
          combo: s.combo,
          graduated: outcome.graduated,
          isTeacherChallenge: Boolean(q.isTeacherChallenge)
        });
        if (rRes) {
          rpgText = rRes.bannerText;
          saveProgress(state.progress);
          if (rRes.leveledUp) SoundFX.play('fanfare');
        }
      }
      s.graded[s.index] = { isCorrect, expectedText: formatCorrectAnswerText(q), recKey: key, outcome, rpgText };
      SoundFX.play(isCorrect ? 'correct' : 'wrong');
      renderQuestion();
    },
    _collectBugHuntTargets() {
      const s = state.session;
      if (!s) return [];
      const scored = [];
      const TRAP_KEY = /(頂角|底角|重疊|假分數|帶分數|只算|不相同|完全不同|百元|百個|未滿|不含)/;
      s.questions.forEach((q, idx) => {
        const sec = Math.round((s.questionTimes && s.questionTimes[idx]) || 0);
        const reasons = [];
        let prio = 0;
        if (s.flagged[idx]) { prio += 100; reasons.push('🚩 標記不確定'); }
        if (sec > 0 && sec < 15 && (q.type === 'fill' || q.type === 'multi' || q.type === 'match')) {
          prio += 60; reasons.push(`⚡ 僅花 ${sec} 秒手滑高風險`);
        } else if (sec > 0 && sec < 8) {
          prio += 45; reasons.push(`⚡ 僅花 ${sec} 秒超快答`);
        }
        if (TRAP_KEY.test(q.prompt || '')) { prio += 30; reasons.push('🎯 含審題陷阱詞'); }
        if (q.type === 'multi') { prio += 20; reasons.push('☑️ 複選防漏勾'); }
        if (prio > 0) scored.push({ idx, sec, prio, reason: reasons.slice(0, 2).join('・'), concept: q.concept || '重點題' });
      });
      scored.sort((a, b) => b.prio - a.prio);
      return scored.slice(0, 3);
    },
    openBugHuntModal(targets, remainMin) {
      const modal = document.getElementById('bughunt-modal');
      const list = document.getElementById('bughunt-list');
      const sub = document.getElementById('bughunt-sub');
      if (!modal || !list) { finishQuizAndShowSummary(); return; }
      state.session._bugHuntTargets = targets;
      if (sub) sub.textContent = `還剩約 ${remainMin} 分鐘！系統幫你挑出最容易藏粗心蟲的 ${targets.length} 題，點題號就能秒跳回查！`;
      list.innerHTML = '';
      targets.forEach((t) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bughunt-chip';
        btn.innerHTML = `<span>👉 第 ${t.idx + 1} 題｜${escapeHtml(t.concept)}</span><span class="timing-sec-badge">${escapeHtml(t.reason)}</span>`;
        btn.onclick = () => {
          modal.classList.add('hidden');
          state.session.index = t.idx;
          state.session.questionEnteredAt = Date.now();
          renderQuestion();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        list.appendChild(btn);
      });
      modal.classList.remove('hidden');
    },
    jumpToFirstBugHunt() {
      const s = state.session;
      const modal = document.getElementById('bughunt-modal');
      if (modal) modal.classList.add('hidden');
      if (s && Array.isArray(s._bugHuntTargets) && s._bugHuntTargets.length > 0) {
        s.index = s._bugHuntTargets[0].idx;
        s.questionEnteredAt = Date.now();
        renderQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    closeBugHunt(forceSubmit) {
      const modal = document.getElementById('bughunt-modal');
      if (modal) modal.classList.add('hidden');
      if (forceSubmit) finishQuizAndShowSummary();
    },
    nextQuestion() {
      const s = state.session;
      if (!s) return;
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      flushCurrentQuestionTime();
      Speaker.stop();
      s.matchPickLeft = null;
      if (s.index < s.questions.length - 1) {
        s.index += 1;
        renderQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        if (s.mode === 'exam') {
          const unanswered = [], flagged = [];
          s.questions.forEach((q, idx) => {
            if (!isAnswered(q, s.answers[idx])) unanswered.push(idx + 1);
            if (s.flagged[idx]) flagged.push(idx + 1);
          });
          // v5.0 Gamified 30-sec Bug-Hunter modal if mock exam finished >= 10 min early (only once per session!)
          if (s.isMockExam && !s.bugHuntShown && unanswered.length === 0) {
            const elapsedSec = Math.floor((Date.now() - s.startedAt) / 1000);
            const remainMin = Math.floor(Math.max(0, (s.timeLimitMin || 35) * 60 - elapsedSec) / 60);
            const targets = this._collectBugHuntTargets();
            if (remainMin >= 10 && targets.length > 0) {
              s.bugHuntShown = true;
              this.openBugHuntModal(targets, remainMin);
              return;
            }
          }
          if (unanswered.length > 0 || flagged.length > 0) {
            const parts = [];
            if (unanswered.length > 0) parts.push(`尚未作答題號：第 ${unanswered.join('、')} 題`);
            if (flagged.length > 0) parts.push(`標記不確定 🚩：第 ${flagged.join('、')} 題`);
            if (!confirm(`${parts.join('\n')}\n\n確定現在就要交卷計分嗎？`)) return;
          }
        }
        finishQuizAndShowSummary();
      }
    },
    prevQuestion() {
      const s = state.session;
      if (!s) return;
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      flushCurrentQuestionTime();
      Speaker.stop();
      s.matchPickLeft = null;
      if (s.index > 0) {
        s.index -= 1;
        renderQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    spawnVariantQuestion() {
      const s = state.session;
      const curQ = s.questions[s.index];
      const usedIds = new Set(s.questions.map((x) => x.id));
      const variant = findVariantForQuestion(curQ, usedIds);
      if (!variant) { alert('這個觀念的變形題都已經練完囉！'); return; }
      const g = s.graded[s.index];
      if (g && g.recKey) variant._parentMistakeKey = g.recKey;

      flushCurrentQuestionTime();
      s.questions.splice(s.index + 1, 0, prepareQuestionInstance(variant, true));
      const shiftMap = (obj) => {
        const out = {};
        Object.entries(obj).forEach(([k, v]) => { const n = Number(k); out[n > s.index ? n + 1 : n] = v; });
        return out;
      };
      s.answers = shiftMap(s.answers);
      s.graded = shiftMap(s.graded);
      s.flagged = shiftMap(s.flagged);
      s.reasonTagged = shiftMap(s.reasonTagged);
      s.hintLevel = shiftMap(s.hintLevel);
      s.useOsKeyboard = shiftMap(s.useOsKeyboard);
      s.questionTimes = shiftMap(s.questionTimes || {});
      s.questionEnteredAt = Date.now();
      s.index += 1;
      s.matchPickLeft = null;
      Speaker.stop();
      renderQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    retrySessionWrongs() {
      const s = state.session;
      const wrongs = s.questions.filter((_, i) => s.graded[i] && !s.graded[i].isCorrect);
      startSession('🔥 重練本次原錯題', wrongs, 'instant', s.subjectTag, { forceShuffle: true });
    },
    practiceSessionVariants() {
      const s = state.session;
      const wrongs = s.questions.filter((_, i) => s.graded[i] && !s.graded[i].isCorrect);
      const used = new Set(s.questions.map((x) => x.id));
      const variants = [];
      wrongs.forEach((w) => {
        const v = findVariantForQuestion(w, used);
        if (v) {
          used.add(v.id);
          v._parentMistakeKey = getRecordKey(w);
          variants.push(v);
        } else {
          variants.push(w);
        }
      });
      startSession('🔁 本次錯題變形加強', variants, 'instant', s.subjectTag, { forceShuffle: true });
    },
    confirmExitQuiz() {
      if (confirm('確定要離開目前的測驗返回首頁嗎？')) App.goHome();
    },
    startWeakestSubjectDrill(sid) {
      const targetSid = (sid && window.EXAM_BANKS[sid]) ? sid : 'math';
      const bank = window.EXAM_BANKS[targetSid];
      const entries = getActiveMistakeEntries(targetSid);
      if (entries.length >= 3) {
        this.startMistakeQuiz(targetSid, true);
        return;
      }
      // Fewer than 3 active mistakes: combine active mistakes (variant-first) + unseen/teacher-challenge questions up to 10!
      const picked = [];
      const used = new Set();
      entries.forEach(({ key, rec, staticQ }) => {
        if (staticQ) {
          const v = findVariantForQuestion(staticQ, used);
          if (v) { v._parentMistakeKey = key; used.add(v.id); picked.push(v); }
          else if (!used.has(staticQ.id)) { used.add(staticQ.id); picked.push(staticQ); }
        } else if (rec.generatorKey && window.MATH_GENERATOR) {
          picked.push({ ...window.MATH_GENERATOR.generateByKey(rec.generatorKey), subjectId: 'math', subjectName: '數學', _parentMistakeKey: key, isVariant: true });
        } else if (window.VARIANT_ENGINE) {
          const dyn = window.VARIANT_ENGINE.generateForQuestion({ subjectId: rec.subjectId, conceptGroup: rec.conceptGroup });
          if (dyn) { dyn._parentMistakeKey = key; picked.push(dyn); }
        }
      });
      const records = state.progress.records || {};
      const pool = bank.questions
        .filter((q) => !used.has(q.id))
        .map((q) => ({ ...q, subjectId: targetSid, subjectName: bank.name }));
      const unseen = shuffle(pool.filter((q) => !records[q.id] || (records[q.id].attempts || 0) === 0));
      const hardSeen = shuffle(pool.filter((q) => records[q.id] && records[q.id].attempts > 0 && (q.isTeacherChallenge || q.difficulty === 'hard')));
      const rest = shuffle(pool.filter((q) => records[q.id] && records[q.id].attempts > 0 && !q.isTeacherChallenge && q.difficulty !== 'hard'));
      unseen.concat(hardSeen, rest).slice(0, Math.max(0, 10 - picked.length)).forEach((q) => picked.push(q));

      if (picked.length === 0) {
        alert('這科目前沒有可出題的題目！');
        return;
      }
      startSession(`🎯 攻克最弱科・${bank.name}特訓`, shuffle(picked), 'instant', targetSid, { forceShuffle: true });
    },
    printCramSheet() {
      document.body.classList.remove('printing-worksheet');
      const container = document.getElementById('print-worksheet');
      if (container) container.setAttribute('aria-hidden', 'true');
      window.print();
    },
    printMistakeWorksheet() {
      const container = document.getElementById('print-worksheet');
      if (!container) { alert('找不到列印容器，請重新整理頁面後再試！'); return; }
      const items = selectWorksheetQuestions();
      if (items.length === 0) {
        alert('目前題庫尚未載入完成，無法產生紙本考卷！');
        return;
      }
      if (_worksheetPrintTimer) { clearTimeout(_worksheetPrintTimer); _worksheetPrintTimer = null; }
      container.innerHTML = buildWorksheetHtml(items);
      container.setAttribute('aria-hidden', 'false');
      document.body.classList.add('printing-worksheet');

      const mql = window.matchMedia ? window.matchMedia('print') : null;
      let seenPrintMedia = false;
      let cleaned = false;
      const onMediaChange = (ev) => {
        if (ev.matches) seenPrintMedia = true;
        else if (seenPrintMedia) cleanup();
      };
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        document.body.classList.remove('printing-worksheet');
        container.setAttribute('aria-hidden', 'true');
        container.innerHTML = '';
        window.removeEventListener('afterprint', cleanup);
        if (mql) {
          if (typeof mql.removeEventListener === 'function') mql.removeEventListener('change', onMediaChange);
          else if (typeof mql.removeListener === 'function') mql.removeListener(onMediaChange);
        }
      };
      window.addEventListener('afterprint', cleanup, { once: true });
      if (mql) {
        if (typeof mql.addEventListener === 'function') mql.addEventListener('change', onMediaChange);
        else if (typeof mql.addListener === 'function') mql.addListener(onMediaChange);
      }
      window.print();
    },
    // Safari-safe export (DOM append + 10s delayed revoke!)
    exportProgress() {
      const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `lucy_exam_progress_${todayKey()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    },
    importProgress(ev) {
      const file = ev.target.files[0];
      ev.target.value = ''; // Allow re-importing same filename
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== 'object' || !parsed.records) {
            alert('匯入失敗：檔案缺少學習紀錄欄位（records），請確認是本系統匯出的備份檔。');
            return;
          }
          state.progress = normalizeProgressSchema(parsed);
          saveProgress(state.progress);
          alert('匯入成功！學習進度與錯題本已更新。');
          renderStats();
          renderHome();
        } catch (e) {
          alert('檔案格式不正確（非合法 JSON），請選擇原本匯出的備份檔。');
        }
      };
      reader.readAsText(file);
    },
    applyHotPack(hotObj, opts) {
      if (!hotObj || typeof hotObj !== 'object' || !hotObj.items) return 0;
      const updAt = Number(hotObj.updatedAt) || 0;
      if (updAt > 0 && updAt === lastHotPackUpdatedAt) return 0; // Idempotent no-op when unchanged
      const changed = mergePackItems(hotObj.items, hotObj.packId || 'HOT', true);
      hotPackMeta = hotObj;
      lastHotPackUpdatedAt = updAt || Date.now();
      if (opts && opts.persist) {
        try { localStorage.setItem(HOT_PACK_STORAGE_KEY, JSON.stringify(hotObj)); } catch (_) {}
      }
      // QA Safeguard: NEVER disturb an active quiz session; only refresh non-quiz views!
      const activeEl = document.querySelector('.view.active');
      const activeId = activeEl ? activeEl.id : 'view-home';
      if (changed > 0 && activeId !== 'view-quiz') {
        if (activeId === 'view-home') renderHome();
        else if (activeId === 'view-mistakes') renderMistakes();
        else if (activeId === 'view-stats') renderStats();
      }
      return changed;
    },
    saveAndRefreshRpg() {
      saveProgress(state.progress);
      if (window.LucyRPG) LucyRPG.renderHomeBar(state.progress);
    },
    playFanfare() {
      SoundFX.play('fanfare');
    },
    getProgress() {
      return state.progress;
    },
    applyExternalProgress(merged) {
      state.progress = normalizeProgressSchema(merged);
      if (window.LucyRPG) LucyRPG.ensureRpgState(state.progress);
      saveProgress(state.progress, true);
      applyPrefs();
      if (window.LucyRPG) LucyRPG.renderHomeBar(state.progress);
      const activeEl = document.querySelector('.view.active');
      const activeId = activeEl ? activeEl.id : 'view-home';
      if (activeId === 'view-home') renderHome();
      else if (activeId === 'view-mistakes') renderMistakes();
      else if (activeId === 'view-cram') renderCram();
      else if (activeId === 'view-stats') renderStats();
      else {
        const badge = document.getElementById('nav-mistake-badge');
        if (badge) {
          const n = getActiveMistakeEntries('all').length;
          badge.textContent = n;
          badge.classList.toggle('hidden', n === 0);
        }
      }
    },
    resetProgress() {
      if (confirm('確定要清除這台裝置的所有作答、錯題與統計紀錄嗎？（不會清除雲端 Gist 備份）')) {
        state.progress = defaultProgress();
        saveProgress(state.progress, true);
        renderStats();
        renderHome();
      }
    }
  };

  // === FAMILY 4-DIGIT PIN LOCK (Remembers unlocked tablet in localStorage) ===
  const PIN_STORE_KEY = 'lucy_exam_1151_pin_v3';
  // Salted FNV-1a hash of 4-digit family PIN (no plaintext stored)
  function pinHash(str) {
    let h = 2166136261;
    const salted = 'lucy1151#' + String(str);
    for (let i = 0; i < salted.length; i++) {
      h ^= salted.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }
  const EXPECTED_PIN_HASH = 'dd44a065';

  const PinGate = {
    buf: '',
    pendingCallback: null,
    _resetTimer: null,
    _clearTimer() {
      if (this._resetTimer) { clearTimeout(this._resetTimer); this._resetTimer = null; }
    },
    isUnlocked() {
      try { return localStorage.getItem(PIN_STORE_KEY) === EXPECTED_PIN_HASH; } catch (_) { return false; }
    },
    setPromptCopy(title, desc, showCancel) {
      const t = document.getElementById('pin-title');
      const d = document.getElementById('pin-desc');
      const c = document.getElementById('pin-cancel-btn');
      if (t) t.textContent = title || 'Lucy 115上 期末考小幫手';
      if (d) d.textContent = desc || '請輸入 4 位數家庭通關碼（平板輸入一次就會記住，下次不用重打！）';
      if (c) c.classList.toggle('hidden', !showCancel);
    },
    verifyFor(onSuccess, title, desc) {
      const gate = document.getElementById('pin-gate');
      if (!gate) return;
      this._clearTimer();
      this.pendingCallback = typeof onSuccess === 'function' ? onSuccess : null;
      this.buf = '';
      this.setPromptCopy(title || '🔓 家長通關碼驗證', desc || '請輸入 4 位數家庭通關碼確認操作', true);
      document.getElementById('pin-error').classList.add('hidden');
      this.renderDots();
      gate.classList.remove('hidden');
      document.body.classList.add('pin-verifying');
    },
    cancel() {
      if (!this.pendingCallback) return;
      this._clearTimer();
      this.pendingCallback = null;
      this.buf = '';
      document.getElementById('pin-gate').classList.add('hidden');
      document.body.classList.remove('pin-locked');
      document.body.classList.remove('pin-verifying');
    },
    init() {
      const gate = document.getElementById('pin-gate');
      if (!gate) return;
      if (this.isUnlocked()) {
        gate.classList.add('hidden');
        document.body.classList.remove('pin-locked');
      } else {
        this.setPromptCopy(null, null, false);
        gate.classList.remove('hidden');
        document.body.classList.add('pin-locked');
        this.renderDots();
      }
      window.addEventListener('keydown', (e) => {
        if (gate.classList.contains('hidden')) return;
        if (/^[0-9]$/.test(e.key)) this.press(e.key);
        else if (e.key === 'Backspace') this.back();
        else if (e.key === 'Escape') {
          if (this.pendingCallback) this.cancel();
          else this.clear();
        }
      });
    },
    renderDots() {
      const dots = document.querySelectorAll('#pin-dots .pin-dot');
      dots.forEach((d, i) => d.classList.toggle('filled', i < this.buf.length));
    },
    press(digit) {
      this._clearTimer();
      if (this.buf.length >= 4) return;
      document.getElementById('pin-error').classList.add('hidden');
      this.buf += digit;
      this.renderDots();
      if (this.buf.length === 4) {
        if (pinHash(this.buf) === EXPECTED_PIN_HASH) {
          const cb = this.pendingCallback;
          this.pendingCallback = null;
          this.buf = '';
          if (!cb) {
            try { localStorage.setItem(PIN_STORE_KEY, EXPECTED_PIN_HASH); } catch (_) {}
          }
          document.getElementById('pin-gate').classList.add('hidden');
          document.body.classList.remove('pin-locked');
          document.body.classList.remove('pin-verifying');
          SoundFX.play('correct');
          syncTopbarHeight();
          if (cb) cb();
        } else {
          SoundFX.play('wrong');
          const dotsEl = document.getElementById('pin-dots');
          dotsEl.classList.remove('shake');
          void dotsEl.offsetWidth;
          dotsEl.classList.add('shake');
          document.getElementById('pin-error').classList.remove('hidden');
          this._resetTimer = setTimeout(() => { this._resetTimer = null; this.buf = ''; this.renderDots(); }, 320);
        }
      }
    },
    back() { this._clearTimer(); this.buf = this.buf.slice(0, -1); this.renderDots(); },
    clear() { this._clearTimer(); this.buf = ''; document.getElementById('pin-error').classList.add('hidden'); this.renderDots(); }
  };
  window.PinGate = PinGate;

  window.addEventListener('DOMContentLoaded', () => {
    mergeExtraBanks();
    PinGate.init();
    Speaker.init();
    if (window.Scratchpad) Scratchpad.init();
    if (window.LucyRPG) {
      const hadRpg = Boolean(state.progress.rpg);
      LucyRPG.ensureRpgState(state.progress);
      if (!hadRpg) saveProgress(state.progress, true);
      LucyRPG.init();
    }
    const chk = document.getElementById('chk-mix-dynamic');
    if (chk) chk.addEventListener('change', renderConfigPanel);
    const chkSkip = document.getElementById('chk-skip-mastered');
    if (chkSkip) chkSkip.addEventListener('change', renderConfigPanel);
    window.addEventListener('resize', syncTopbarHeight);
    window.addEventListener('orientationchange', () => setTimeout(syncTopbarHeight, 120));
    window.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const pinGate = document.getElementById('pin-gate');
      if (pinGate && !pinGate.classList.contains('hidden')) return;
      const bh = document.getElementById('bughunt-modal');
      if (bh && !bh.classList.contains('hidden')) { App.closeBugHunt(false); return; }
      const syncM = document.getElementById('sync-modal');
      if (syncM && !syncM.classList.contains('hidden') && window.CloudSync) { CloudSync.closeModal(); return; }
      const rpgM = document.getElementById('rpg-modal');
      if (rpgM && !rpgM.classList.contains('hidden') && window.LucyRPG) { LucyRPG.closeShop(); return; }
      const detM = document.getElementById('detective-modal');
      if (detM && !detM.classList.contains('hidden') && window.LucyRPG) { LucyRPG.closeDetective(); return; }
      const arenaM = document.getElementById('arena-modal');
      if (arenaM && !arenaM.classList.contains('hidden') && window.LucyRPG) { LucyRPG.closeArena(); return; }
      const unboxM = document.getElementById('prize-unbox-modal');
      if (unboxM && !unboxM.classList.contains('hidden') && window.LucyRPG) { LucyRPG.closePrizePopup(); return; }
      const hallM = document.getElementById('prize-hall-modal');
      if (hallM && !hallM.classList.contains('hidden') && window.LucyRPG) { LucyRPG.closePrizeHall(); return; }
      if (window.Scratchpad && Scratchpad.open) Scratchpad.toggle(false);
    });
    renderHome();
    if (window.CloudSync) window.CloudSync.init();
  });
})();
