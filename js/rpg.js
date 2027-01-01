/**
 * Lucy 115上 期末考互動測驗系統 v5.3 — RPG 戰力商店・⭐ 升星・⚔️ 魔王討伐競技場・🕵️‍♀️ 進階科學偵探所・🎯 專心考試模式
 * - 考打完全分離：作答時 100% 專心計時，交卷後靜默存入「⚔️ 討伐券」與「🔎 破案券」；無券不能打怪，徹底防沉迷！
 * - 專心考試模式：一鍵開啟隱藏所有娛樂入口，解除需輸入 4 位家庭通關碼（複用 PinGate salted FNV-1a，零明碼）。
 * - 31 件裝備含 4 件傳說神裝（含 🌟 聖域翡翠神龍蛇）＋ 1~5 星強化系統 ＋ 5 階 Boss 回合制舉盾策略戰 ＋ 16 宗分級偵探案（含兩段式密室重案）。
 */
(function () {
  const TICKET_PRICE = 80;
  const MAX_STAR = 5;
  const STAR_COSTS = [250, 500, 900, 1500];
  const NON_UPGRADABLE_IDS = new Set(['hat_none', 'pet_none']);
  const FOCUS_STORAGE_KEY = 'lucy_exam_1151_focus_v1';

  const CATALOG = {
    outfit: [
      { id: 'outfit_novice', name: '見習勇者服', price: 0, def: 8, hp: 20, desc: '乾淨清爽的藍白冒險服', color: '#3B82F6', trim: '#93C5FD', cape: '' },
      { id: 'outfit_star', name: '星空法師袍', price: 120, def: 15, hp: 40, desc: '點綴金星的深藍魔法袍', color: '#4338CA', trim: '#FDE047', cape: '#312E81' },
      { id: 'outfit_sakura', name: '粉紅櫻花洋裝', price: 200, def: 20, hp: 55, desc: '夢幻粉色荷葉邊冒險裝', color: '#EC4899', trim: '#FBCFE8', cape: '#F472B6' },
      { id: 'outfit_knight', name: '黃金聖騎士甲', price: 350, def: 28, hp: 75, desc: '閃亮金甲＋紅披風，專剋數學魔王', color: '#D97706', trim: '#FEF08A', cape: '#DC2626' },
      { id: 'outfit_nebula', name: '彩虹星雲斗篷', price: 500, def: 35, hp: 95, desc: '紫藍漸層星雲斗篷，智慧＋100', color: '#7C3AED', trim: '#38BDF8', cape: '#6D28D9' },
      { id: 'outfit_phoenix', name: '傳說鳳凰戰袍', price: 800, def: 46, hp: 125, desc: '炙熱紅金傳說戰袍，滿分必勝！', color: '#DC2626', trim: '#FACC15', cape: '#EA580C' },
      { id: 'outfit_detective', name: '🕵️‍♀️ 科學偵探斗篷', price: 0, def: 42, hp: 115, achievementCases: 6, desc: '【隱藏限定】偵探所破滿 6 案免費解鎖！格紋神探披風！', color: '#92400E', trim: '#FDE68A', cape: '#78350F' },
      { id: 'outfit_celestial', name: '🌌 蒼穹星神聖衣', price: 2200, mythic: true, def: 68, hp: 200, desc: '【傳說神裝】星辰織就的神聖戰衣，超高防禦與生命加成！', color: '#1D4ED8', trim: '#FDE047', cape: '#4338CA' }
    ],
    hat: [
      { id: 'hat_none', name: '俐落原髮型', price: 0, crit: 0, hp: 0, desc: '清爽好心情！' },
      { id: 'hat_ribbon', name: '粉紅蝴蝶結', price: 80, crit: 6, hp: 15, desc: '可愛活力滿分蝴蝶結' },
      { id: 'hat_wizard', name: '星月魔法帽', price: 180, crit: 10, hp: 25, desc: '戴上它腦筋轉超快！' },
      { id: 'hat_crown', name: '閃亮小皇冠', price: 320, crit: 14, hp: 40, desc: '學霸專屬黃金小皇冠' },
      { id: 'hat_cat', name: '夢幻貓耳耳機', price: 420, crit: 17, hp: 50, desc: '聽 ESL 英文聽力超清晰！' },
      { id: 'hat_halo', name: '守護天使光環', price: 650, crit: 22, hp: 70, desc: '專防粗心手滑的黃金光環' },
      { id: 'hat_detective', name: '🎩 傳說神探帽', price: 0, crit: 25, hp: 85, achievementCases: 10, desc: '【隱藏限定】偵探所破滿 10 案免費解鎖！終極神探榮耀！' },
      { id: 'hat_valkyrie', name: '👑 輝耀女武神冠', price: 1600, mythic: true, crit: 32, hp: 120, desc: '【傳說神裝】金羽冠冕，大幅提升暴擊率與生命上限！' }
    ],
    weapon: [
      { id: 'wp_pencil', name: '巨無霸鉛筆杖', price: 0, atk: 12, desc: '考試必備基本神器' },
      { id: 'wp_starwand', name: '星星魔法棒', price: 150, atk: 24, crit: 3, desc: '一揮秒殺簡單題！' },
      { id: 'wp_book', name: '水晶百科魔典', price: 260, atk: 34, def: 4, desc: '自然社會全部收進書裡' },
      { id: 'wp_sword', name: '雷電勇者光劍', price: 400, atk: 48, crit: 5, desc: '專斬分數借位大魔王！' },
      { id: 'wp_shield', name: '黃金滿分聖盾', price: 550, atk: 44, def: 18, desc: '彈開一切審題陷阱！' },
      { id: 'wp_rainbow', name: '傳說彩虹羽翼杖', price: 850, atk: 68, crit: 8, desc: '五科制霸終極神器！' },
      { id: 'wp_magnifier', name: '🔍 神探放大鏡', price: 0, atk: 52, crit: 12, achievementCases: 3, desc: '【隱藏限定】偵探所破滿 3 案免費解鎖！專照出題目陷阱！' },
      { id: 'wp_excalibur', name: '⚔️ 創世極光聖劍', price: 2800, mythic: true, atk: 105, crit: 10, def: 10, desc: '【傳說神裝】斬斷一切考卷難題的極光聖劍，全能神級火力！' }
    ],
    pet: [
      {
        id: 'pet_none', name: '獨自探險', price: 0, atk: 0, def: 0, hp: 0, desc: '還沒有領養神獸夥伴',
        petSkill: { id: 'hero_burst', name: '⭐ 滿分星爆斬', mult: 1.55, hits: 1, healPct: 0.10, desc: '勇者全力星爆斬並回復 10% 生命' }
      },
      {
        id: 'pet_cat', name: '🐱 奶油小貓', price: 150, atk: 6, def: 6, hp: 30, desc: '陪你安靜讀長文閱讀的暖心夥伴',
        petSkill: { id: 'cat_heal', name: '🐱 暖心療癒掌', mult: 1.20, hits: 1, healPct: 0.20, desc: '輕巧爪擊並回復 20% 生命！' }
      },
      {
        id: 'pet_shiba', name: '🐶 柴犬小隊長', price: 220, atk: 12, def: 8, hp: 35, desc: '永遠幫你加油打氣的忠誠夥伴',
        petSkill: { id: 'shiba_roar', name: '🐶 元氣旺旺衝鋒', mult: 1.45, hits: 1, atkBuffTurns: 2, atkBuffPct: 0.25, desc: '元氣衝撞＋接下來 2 回合攻擊力 +25%！' }
      },
      {
        id: 'pet_snake', name: '🐍 翡翠小靈蛇', price: 300, atk: 18, def: 12, hp: 50, desc: '超萌大眼翠玉小靈蛇！毒牙連擊＋翡翠護盾回血！',
        petSkill: { id: 'jade_fang', name: '🐍 翠玉毒牙連擊', mult: 1.70, hits: 2, poisonBase: 45, poisonTurns: 2, healPct: 0.14, shieldPct: 0.25, desc: '2 段翠玉毒牙連擊＋2 回合劇毒＋回血 14%＋展開 25% 鱗盾！' }
      },
      {
        id: 'pet_fox', name: '🦊 九尾火狐', price: 480, atk: 26, def: 8, hp: 45, desc: '靈巧火狐，熾炎爆擊火力全開！',
        petSkill: { id: 'fox_flare', name: '🦊 九尾熾炎爆', mult: 1.95, hits: 1, bonusCrit: 25, desc: '召喚九尾熾炎轟炸，暴擊率額外 +25%！' }
      },
      {
        id: 'pet_dragon', name: '🐉 彩虹小飛龍', price: 750, atk: 34, def: 16, hp: 75, desc: '傳說級學霸守護神龍，七彩龍息破防！',
        petSkill: { id: 'rainbow_breath', name: '🐉 七彩龍息破防', mult: 1.80, hits: 1, breakTurns: 2, desc: '七彩龍息＋令魔王破防 2 回合（受傷 +25%）！' }
      },
      {
        id: 'pet_celestial_serpent', name: '🌟 聖域翡翠神龍蛇', price: 3600, mythic: true, atk: 55, def: 28, hp: 130,
        desc: '【傳說神獸】翡翠小靈蛇的終極覺醒型態！三連聖光毒牙＋雙重守護！',
        petSkill: { id: 'celestial_fang', name: '🌟 蒼穹翠玉三連斬', mult: 2.25, hits: 3, poisonBase: 70, poisonTurns: 2, healPct: 0.18, shieldPct: 0.30, desc: '3 段極光毒牙斬＋強力劇毒＋回血 18%＋30% 聖域減傷！' }
      }
    ]
  };

  const BOSS_ROSTER = [
    {
      id: 'boss_slime', lv: 5, name: '🟢 粗心史萊姆王', subtitle: '跳題與看錯單位的化身',
      color: '#10B981', accent: '#047857',
      hp: 520, def: 10, atk: 68, ultAtk: 135, ultEvery: 3, ultName: '粗心大跳躍',
      rewardCoins: 180, rewardTickets: 1, firstClearCoins: 150,
      firstClearDrop: { type: 'title', id: 'title_slime', label: '🛡️ 粗心剋星' }
    },
    {
      id: 'boss_dragon_geo', lv: 12, name: '📐 等腰幾何巨龍', subtitle: '鎮守三角形與角度迷陣',
      color: '#2563EB', accent: '#1E3A8A',
      hp: 740, def: 20, atk: 102, ultAtk: 210, ultEvery: 3, ultName: '鈍角吐息炮',
      rewardCoins: 300, rewardTickets: 1, firstClearCoins: 250,
      firstClearDrop: { type: 'title', id: 'title_geo', label: '📐 幾何馴龍師' }
    },
    {
      id: 'boss_golem', lv: 18, name: '🧪 酸鹼實驗魔像', subtitle: '紫高麗菜汁與石蕊試紙守護者',
      color: '#7C3AED', accent: '#4C1D95',
      hp: 1220, def: 34, atk: 148, ultAtk: 320, ultEvery: 3, ultName: '酸鹼衝擊重拳',
      rewardCoins: 480, rewardTickets: 1, firstClearCoins: 350,
      firstClearDrop: { type: 'title', id: 'title_golem', label: '🧪 鍊金破魔者' }
    },
    {
      id: 'boss_phantom', lv: 25, name: '🌀 素養迷宮幻影', subtitle: '跨科長文閱讀與圖表陷阱大師',
      color: '#DB2777', accent: '#831843',
      hp: 1950, def: 52, atk: 198, ultAtk: 460, ultEvery: 2, ultName: '陷阱題海漩渦',
      rewardCoins: 750, rewardTickets: 2, firstClearCoins: 500,
      firstClearDrop: { type: 'title', id: 'title_phantom', label: '🌀 素養破局者' }
    },
    {
      id: 'boss_blackdragon', lv: 35, name: '🐉 期末考終極黑龍王', subtitle: '五科總決戰・終極守護魔王',
      color: '#0F172A', accent: '#DC2626',
      hp: 2850, def: 72, atk: 248, ultAtk: 620, ultEvery: 2, ultName: '終焉滿分審判焰',
      rewardCoins: 1200, rewardTickets: 3, firstClearCoins: 800,
      firstClearDrop: { type: 'title', id: 'title_dragon', label: '👑 期末考屠龍至尊' }
    }
  ];

  const ACHIEVEMENT_GEAR = [
    { cases: 3, cat: 'weapon', id: 'wp_magnifier', name: '🔍 神探放大鏡' },
    { cases: 6, cat: 'outfit', id: 'outfit_detective', name: '🕵️‍♀️ 科學偵探斗篷' },
    { cases: 10, cat: 'hat', id: 'hat_detective', name: '🎩 傳說神探帽' }
  ];

  const DEFAULT_OWNED = ['outfit_novice', 'hat_none', 'wp_pencil', 'pet_none'];
  const DEFAULT_EQUIPPED = { outfit: 'outfit_novice', hat: 'hat_none', weapon: 'wp_pencil', pet: 'pet_none' };

  const TITLES = [
    { minLv: 19, title: '👑 期末考無雙勇者王' },
    { minLv: 15, title: '🌟 傳說滿分大賢者' },
    { minLv: 11, title: '💎 鑽石學霸導師' },
    { minLv: 8, title: '⚔️ 金冠解題騎士' },
    { minLv: 5, title: '✨ 銀星魔法師' },
    { minLv: 3, title: '🛡️ 銅盾學徒' },
    { minLv: 1, title: '🌱 見習小勇者' }
  ];

  const DETECTIVE_RANKS = [
    { min: 14, title: '🌌 傳說滿星大偵探' },
    { min: 10, title: '👑 傳說科學名偵探' },
    { min: 6, title: '🥇 金章科學神探' },
    { min: 3, title: '🥈 銀章科學神探' },
    { min: 1, title: '🕵️‍♀️ 見習科學偵探' },
    { min: 0, title: '🔎 實習小偵探' }
  ];

  const WIN_LINES = [
    '✨ 漂亮作答！大腦戰力值又往上跳一截！',
    '🎯 精準命中重點！你的實力越來越穩了！',
    '🌟 太神啦！這題考點完全被你看穿！',
    '💪 穩紮穩打！又多存了一筆升級與強化資金！'
  ];

  const COMBO_LINES = [
    '🔥 連對充能！今天的手感超級火燙！',
    '⚡ 無敵連勝！金幣與經驗值加速入袋！',
    '👑 學霸連勝光環發動！高分破案券近在眼前！'
  ];

  const SHIELD_LINES = [
    '🛡️ 沒關係！看懂這題解析就是最值錢的升級經驗！',
    '💪 發現隱藏陷阱題了！現在記熟，段考當天絕對不中招！',
    '🌱 還是拿到勇氣經驗值囉！把這題收進錯題本一起攻克！'
  ];

  let activeTab = 'pet';
  let toastTimer = null;
  let activeCaseId = null;
  let openedClues = {};
  let stageProgress = {}; // caseId -> 0 or 1 for two-stage legendary cases
  let caseFeedback = null;
  let battle = null; // Active Boss Arena fight state

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function xpNeedForLevel(lv) {
    return 120 + (lv - 1) * 40;
  }

  function getLevelInfo(totalXp) {
    let xp = Math.max(0, Math.floor(Number(totalXp) || 0));
    let lv = 1;
    let need = xpNeedForLevel(lv);
    while (xp >= need && lv < 50) {
      xp -= need;
      lv += 1;
      need = xpNeedForLevel(lv);
    }
    const titleObj = TITLES.find((t) => lv >= t.minLv) || TITLES[TITLES.length - 1];
    return {
      level: lv,
      title: titleObj.title,
      inLevelXp: xp,
      nextNeedXp: need,
      pct: Math.min(100, Math.round((xp / Math.max(1, need)) * 100))
    };
  }

  function getDetectiveRank(solvedCount) {
    const n = Math.max(0, Number(solvedCount) || 0);
    return (DETECTIVE_RANKS.find((r) => n >= r.min) || DETECTIVE_RANKS[DETECTIVE_RANKS.length - 1]).title;
  }

  function getAllCases() {
    return Array.isArray(window.DETECTIVE_CASES) ? window.DETECTIVE_CASES : [];
  }

  function getStarLevel(rpg, itemId) {
    if (!rpg || !rpg.starLevels || NON_UPGRADABLE_IDS.has(itemId)) return 1;
    return Math.max(1, Math.min(MAX_STAR, Number(rpg.starLevels[itemId]) || 1));
  }

  function getStarMult(star) {
    return 1 + (Math.max(1, Math.min(MAX_STAR, star)) - 1) * 0.20;
  }

  function getPetSkillMult(star) {
    return 1 + (Math.max(1, Math.min(MAX_STAR, star)) - 1) * 0.12;
  }

  function findItem(cat, id) {
    const list = CATALOG[cat] || [];
    return list.find((x) => x.id === id) || list[0];
  }

  function computeHeroStats(rpg) {
    const lv = getLevelInfo(rpg.xp).level;
    const eq = (rpg && rpg.equipped) || DEFAULT_EQUIPPED;
    const outfit = findItem('outfit', eq.outfit);
    const hat = findItem('hat', eq.hat);
    const weapon = findItem('weapon', eq.weapon);
    const pet = findItem('pet', eq.pet);

    const sOut = getStarMult(getStarLevel(rpg, outfit.id));
    const sHat = getStarMult(getStarLevel(rpg, hat.id));
    const sWp = getStarMult(getStarLevel(rpg, weapon.id));
    const petStar = getStarLevel(rpg, pet.id);
    const sPet = getStarMult(petStar);

    const maxHp = (100 + lv * 14)
      + Math.round((outfit.hp || 0) * sOut)
      + Math.round((hat.hp || 0) * sHat)
      + Math.round((pet.hp || 0) * sPet);

    const atk = (18 + lv * 3)
      + Math.round((weapon.atk || 0) * sWp)
      + Math.round((pet.atk || 0) * sPet);

    const def = (6 + Math.floor(lv * 1.5))
      + Math.round((outfit.def || 0) * sOut)
      + Math.round((weapon.def || 0) * sWp)
      + Math.round((pet.def || 0) * sPet);

    const crit = Math.min(85, 8
      + Math.round((hat.crit || 0) * sHat)
      + Math.round((weapon.crit || 0) * sWp)
      + Math.round((pet.crit || 0) * sPet));

    return { level: lv, maxHp, atk, def, crit, pet, petStar, petSkillScale: getPetSkillMult(petStar) };
  }

  // ================= 🎯 FOCUS EXAM MODE =================
  function isFocusMode() {
    try { return localStorage.getItem(FOCUS_STORAGE_KEY) === '1'; } catch (_) { return false; }
  }

  function applyFocusMode() {
    const on = isFocusMode();
    document.body.classList.toggle('focus-mode', on);
    if (on) {
      closeShop();
      closeDetective();
      closeArena();
    }
    const btn = document.getElementById('btn-focus-mode');
    if (btn) {
      btn.textContent = on ? '🎯 專心考試中（點此解鎖）' : '🎯 專心模式';
      btn.classList.toggle('is-focus-on', on);
    }
  }

  function setFocusMode(flag) {
    try { localStorage.setItem(FOCUS_STORAGE_KEY, flag ? '1' : '0'); } catch (_) {}
    applyFocusMode();
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (progress) renderHomeBar(progress);
  }

  function toggleFocusMode() {
    if (!isFocusMode()) {
      setFocusMode(true);
    } else {
      if (window.PinGate && typeof window.PinGate.verifyFor === 'function') {
        window.PinGate.verifyFor(() => {
          setFocusMode(false);
          showToast('🔓 已解除專心考試模式！存好的金幣、偵探券與討伐券都在等你喔！', 'win');
        }, '🔓 解除專心考試模式', '請家長輸入 4 位家庭通關碼，開放商店、科學偵探所與魔王競技場！');
      } else {
        setFocusMode(false);
      }
    }
  }

  // ================= STATE & RETROACTIVE INIT =================
  function computeRetroactiveBase(progress) {
    const recs = (progress && progress.records) || {};
    const hist = (progress && progress.history) || [];
    let correctApprox = 0;
    let graduated = 0;
    Object.values(recs).forEach((r) => {
      if (!r) return;
      const att = Number(r.attempts) || 0;
      const w = Number(r.wrongCount) || 0;
      correctApprox += Math.max(0, att - w);
      if (w > 0 && !r.activeMistake) graduated += 1;
    });
    let highExams = 0;
    hist.forEach((h) => {
      if (h && (Number(h.score) || 0) >= 90) highExams += 1;
    });
    return {
      xp: correctApprox * 15 + graduated * 40 + highExams * 80,
      coins: correctApprox * 8 + graduated * 25 + highExams * 60 + 100
    };
  }

  function syncAchievementGear(rpg) {
    const solvedLen = Array.isArray(rpg.solvedCases) ? rpg.solvedCases.length : 0;
    const newlyUnlocked = [];
    ACHIEVEMENT_GEAR.forEach((g) => {
      if (solvedLen >= g.cases && !rpg.owned.includes(g.id)) {
        rpg.owned.push(g.id);
        newlyUnlocked.push(g);
      }
    });
    return newlyUnlocked;
  }

  function ensureRpgState(progress) {
    if (!progress || typeof progress !== 'object') return null;
    if (!progress.rpg || typeof progress.rpg !== 'object') {
      const retro = computeRetroactiveBase(progress);
      progress.rpg = {
        xp: retro.xp,
        coins: retro.coins,
        owned: DEFAULT_OWNED.slice(),
        equipped: Object.assign({}, DEFAULT_EQUIPPED),
        monstersDefeated: Math.floor(retro.xp / 15),
        tickets: 2,
        unlockedCases: [],
        solvedCases: [],
        casesBonusAwarded: true,
        graduatedProgress: 0,
        bossTickets: 2,
        bossCleared: [],
        starLevels: {},
        arenaBonusAwarded: true,
        updatedAt: Date.now()
      };
    } else {
      const r = progress.rpg;
      r.xp = Math.max(0, Number(r.xp) || 0);
      r.coins = Math.max(0, Number(r.coins) || 0);
      r.owned = Array.isArray(r.owned) ? Array.from(new Set(DEFAULT_OWNED.concat(r.owned))) : DEFAULT_OWNED.slice();
      r.equipped = Object.assign({}, DEFAULT_EQUIPPED, r.equipped || {});
      r.monstersDefeated = Math.max(0, Number(r.monstersDefeated) || 0);
      r.unlockedCases = Array.isArray(r.unlockedCases) ? Array.from(new Set(r.unlockedCases)) : [];
      r.solvedCases = Array.isArray(r.solvedCases) ? Array.from(new Set(r.solvedCases)) : [];
      r.graduatedProgress = Math.max(0, Math.min(2, Number(r.graduatedProgress) || 0));
      if (!r.casesBonusAwarded) {
        r.tickets = Math.max(0, Number(r.tickets) || 0) + 2;
        r.casesBonusAwarded = true;
      } else {
        r.tickets = Math.max(0, Number(r.tickets) || 0);
      }
      r.bossCleared = Array.isArray(r.bossCleared) ? Array.from(new Set(r.bossCleared)) : [];
      r.starLevels = (r.starLevels && typeof r.starLevels === 'object' && !Array.isArray(r.starLevels)) ? r.starLevels : {};
      if (!r.arenaBonusAwarded) {
        r.bossTickets = Math.max(0, Number(r.bossTickets) || 0) + 2;
        r.arenaBonusAwarded = true;
      } else {
        r.bossTickets = Math.max(0, Number(r.bossTickets) || 0);
      }
      syncAchievementGear(r);
      r.updatedAt = Number(r.updatedAt) || Date.now();
    }
    return progress.rpg;
  }

  // ================= SVG AVATAR & BOSS ART =================
  function renderPetSvg(petId) {
    if (petId === 'pet_snake') {
      return `<g transform="translate(110,82)">
        <ellipse cx="22" cy="40" rx="16" ry="5" fill="rgba(15,23,42,0.12)"/>
        <path d="M12 36 C2 36 4 22 16 22 C28 22 36 30 30 36 C24 41 16 39 12 36 Z" fill="#10B981" stroke="#047857" stroke-width="2"/>
        <path d="M17 24 C17 12 29 10 31 18 C33 25 22 28 17 24 Z" fill="#34D399" stroke="#047857" stroke-width="2"/>
        <circle cx="23" cy="17" r="3" fill="#FFFFFF"/><circle cx="23.8" cy="17" r="1.6" fill="#0F172A"/>
        <circle cx="29" cy="17" r="2.6" fill="#FFFFFF"/><circle cx="29.5" cy="17" r="1.4" fill="#0F172A"/>
        <circle cx="20" cy="21" r="1.8" fill="#FDA4AF"/>
        <path d="M29 22 L35 23 L33 21 M35 23 L33 25" stroke="#F43F5E" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        <polygon points="24,10 26,6 28,10" fill="#FACC15" stroke="#B45309" stroke-width="1"/>
      </g>`;
    }
    if (petId === 'pet_celestial_serpent') {
      return `<g transform="translate(106,74)">
        <ellipse cx="26" cy="48" rx="18" ry="5.5" fill="rgba(16,185,129,0.22)"/>
        <path d="M8 28 L0 16 L12 24 Z" fill="#FDE047" stroke="#D97706" stroke-width="1.4"/>
        <path d="M36 28 L46 16 L34 24 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.4"/>
        <path d="M10 42 C0 42 4 24 18 24 C32 24 40 34 33 42 C26 48 16 45 10 42 Z" fill="#059669" stroke="#FACC15" stroke-width="2.2"/>
        <path d="M17 26 C17 12 31 10 34 19 C36 27 22 30 17 26 Z" fill="#34D399" stroke="#FACC15" stroke-width="2"/>
        <circle cx="24" cy="18" r="3.2" fill="#FFFFFF"/><circle cx="24.8" cy="18" r="1.7" fill="#0F172A"/>
        <circle cx="31" cy="18" r="2.8" fill="#FFFFFF"/><circle cx="31.5" cy="18" r="1.5" fill="#0F172A"/>
        <polygon points="21,11 25,3 29,11" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
        <circle cx="25" cy="6" r="1.6" fill="#38BDF8"/>
      </g>`;
    }
    if (petId === 'pet_cat') {
      return `<g transform="translate(112,84)">
        <ellipse cx="20" cy="38" rx="14" ry="4.5" fill="rgba(15,23,42,0.12)"/>
        <ellipse cx="20" cy="28" rx="13" ry="11" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
        <polygon points="10,18 12,8 19,15" fill="#FDE68A" stroke="#D97706" stroke-width="1.8"/>
        <polygon points="30,18 28,8 21,15" fill="#FDE68A" stroke="#D97706" stroke-width="1.8"/>
        <circle cx="16" cy="24" r="2" fill="#1E293B"/><circle cx="24" cy="24" r="2" fill="#1E293B"/>
        <path d="M18 28 Q20 30 22 28" stroke="#92400E" stroke-width="1.6" fill="none"/>
        <path d="M32 30 Q39 22 36 16" stroke="#D97706" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>`;
    }
    if (petId === 'pet_shiba') {
      return `<g transform="translate(112,84)">
        <ellipse cx="20" cy="38" rx="14" ry="4.5" fill="rgba(15,23,42,0.12)"/>
        <circle cx="20" cy="25" r="13" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
        <ellipse cx="20" cy="29" rx="9" ry="7" fill="#FEF3C7"/>
        <polygon points="9,16 11,6 18,13" fill="#F59E0B" stroke="#92400E" stroke-width="1.8"/>
        <polygon points="31,16 29,6 22,13" fill="#F59E0B" stroke="#92400E" stroke-width="1.8"/>
        <circle cx="15" cy="23" r="2" fill="#1E293B"/><circle cx="25" cy="23" r="2" fill="#1E293B"/>
        <circle cx="20" cy="27" r="2" fill="#1E293B"/>
      </g>`;
    }
    if (petId === 'pet_fox') {
      return `<g transform="translate(110,82)">
        <ellipse cx="22" cy="40" rx="16" ry="4.5" fill="rgba(15,23,42,0.12)"/>
        <path d="M30 33 Q44 26 39 14 Q33 22 30 26" fill="#FB923C" stroke="#C2410C" stroke-width="1.8"/>
        <circle cx="20" cy="26" r="13" fill="#F97316" stroke="#9A3412" stroke-width="2"/>
        <polygon points="9,17 9,5 18,14" fill="#F97316" stroke="#9A3412" stroke-width="1.8"/>
        <polygon points="31,17 31,5 22,14" fill="#F97316" stroke="#9A3412" stroke-width="1.8"/>
        <ellipse cx="20" cy="31" rx="8" ry="6" fill="#FFF7ED"/>
        <circle cx="15" cy="24" r="2" fill="#1E293B"/><circle cx="25" cy="24" r="2" fill="#1E293B"/>
      </g>`;
    }
    if (petId === 'pet_dragon') {
      return `<g transform="translate(108,76)">
        <ellipse cx="24" cy="46" rx="16" ry="4.5" fill="rgba(15,23,42,0.12)"/>
        <path d="M12 24 L2 14 L10 30 Z" fill="#A855F7" stroke="#6B21A8" stroke-width="1.6"/>
        <path d="M34 24 L44 14 L36 30 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="1.6"/>
        <ellipse cx="23" cy="30" rx="12" ry="13" fill="#22D3EE" stroke="#0E7490" stroke-width="2"/>
        <ellipse cx="23" cy="34" rx="7" ry="8" fill="#FEF08A"/>
        <polygon points="16,17 14,9 20,16" fill="#FACC15"/><polygon points="30,17 32,9 26,16" fill="#FACC15"/>
        <circle cx="19" cy="25" r="2.2" fill="#0F172A"/><circle cx="27" cy="25" r="2.2" fill="#0F172A"/>
      </g>`;
    }
    return '';
  }

  function renderHatSvg(hatId) {
    if (hatId === 'hat_ribbon') {
      return `<g transform="translate(68,16)">
        <ellipse cx="-10" cy="8" rx="11" ry="7" fill="#F472B6" stroke="#BE185D" stroke-width="1.8"/>
        <ellipse cx="10" cy="8" rx="11" ry="7" fill="#F472B6" stroke="#BE185D" stroke-width="1.8"/>
        <circle cx="0" cy="8" r="5" fill="#EC4899" stroke="#BE185D" stroke-width="1.8"/>
      </g>`;
    }
    if (hatId === 'hat_wizard') {
      return `<g transform="translate(68,6)">
        <ellipse cx="0" cy="24" rx="32" ry="7" fill="#4338CA" stroke="#1E1B4B" stroke-width="2"/>
        <polygon points="-20,23 2,-4 20,23" fill="#4F46E5" stroke="#1E1B4B" stroke-width="2"/>
        <text x="-4" y="18" font-size="11" fill="#FDE047">★</text>
      </g>`;
    }
    if (hatId === 'hat_crown') {
      return `<g transform="translate(68,8)">
        <polygon points="-18,22 -20,6 -8,14 0,2 8,14 20,6 18,22" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
        <circle cx="0" cy="15" r="3" fill="#EF4444"/><circle cx="-11" cy="16" r="2.2" fill="#3B82F6"/><circle cx="11" cy="16" r="2.2" fill="#10B981"/>
      </g>`;
    }
    if (hatId === 'hat_cat') {
      return `<g transform="translate(68,10)">
        <path d="M-26 28 A26 24 0 0 1 26 28" fill="none" stroke="#A855F7" stroke-width="4.5"/>
        <polygon points="-22,18 -18,4 -8,13" fill="#C084FC" stroke="#7E22CE" stroke-width="1.8"/>
        <polygon points="22,18 18,4 8,13" fill="#C084FC" stroke="#7E22CE" stroke-width="1.8"/>
        <rect x="-31" y="26" width="8" height="16" rx="4" fill="#EC4899"/>
        <rect x="23" y="26" width="8" height="16" rx="4" fill="#EC4899"/>
      </g>`;
    }
    if (hatId === 'hat_halo') {
      return `<g transform="translate(68,6)">
        <ellipse cx="0" cy="8" rx="22" ry="6" fill="none" stroke="#FACC15" stroke-width="4"/>
        <ellipse cx="0" cy="8" rx="22" ry="6" fill="none" stroke="#FEF9C3" stroke-width="1.5"/>
      </g>`;
    }
    if (hatId === 'hat_detective') {
      return `<g transform="translate(68,8)">
        <ellipse cx="0" cy="22" rx="30" ry="6" fill="#78350F" stroke="#451A03" stroke-width="2"/>
        <path d="M-20 22 Q-18 4 0 4 Q18 4 20 22 Z" fill="#B45309" stroke="#451A03" stroke-width="2"/>
        <path d="M-19 18 Q0 14 19 18" fill="none" stroke="#FDE047" stroke-width="3"/>
        <circle cx="0" cy="6" r="3.5" fill="#FDE047" stroke="#78350F" stroke-width="1.4"/>
      </g>`;
    }
    if (hatId === 'hat_valkyrie') {
      return `<g transform="translate(68,6)">
        <path d="M-18 22 L-34 8 L-24 22 L-30 18 L-18 25 Z" fill="#FEF08A" stroke="#D97706" stroke-width="1.6"/>
        <path d="M18 22 L34 8 L24 22 L30 18 L18 25 Z" fill="#FEF08A" stroke="#D97706" stroke-width="1.6"/>
        <polygon points="-18,24 -14,6 0,2 14,6 18,24" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
        <circle cx="0" cy="14" r="3.6" fill="#38BDF8" stroke="#0369A1" stroke-width="1.2"/>
      </g>`;
    }
    return '';
  }

  function renderWeaponSvg(wpId) {
    if (wpId === 'wp_pencil') {
      return `<g transform="translate(18,52) rotate(-18)">
        <rect x="0" y="10" width="9" height="46" rx="2" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
        <polygon points="0,10 4.5,0 9,10" fill="#FDE68A" stroke="#B45309" stroke-width="1.5"/>
        <polygon points="3,3 4.5,0 6,3" fill="#1E293B"/>
        <rect x="0" y="52" width="9" height="7" rx="1" fill="#F472B6"/>
      </g>`;
    }
    if (wpId === 'wp_starwand') {
      return `<g transform="translate(16,46) rotate(-16)">
        <line x1="8" y1="18" x2="8" y2="66" stroke="#EC4899" stroke-width="4.5" stroke-linecap="round"/>
        <polygon points="8,0 11,7 18,7 12.5,11 14.5,18 8,14 1.5,18 3.5,11 -2,7 5,7" fill="#FDE047" stroke="#D97706" stroke-width="1.6"/>
      </g>`;
    }
    if (wpId === 'wp_book') {
      return `<g transform="translate(10,72) rotate(-10)">
        <rect x="0" y="0" width="26" height="32" rx="4" fill="#0EA5E9" stroke="#0369A1" stroke-width="2"/>
        <rect x="4" y="4" width="18" height="24" rx="2" fill="#E0F2FE"/>
        <text x="13" y="21" font-size="13" text-anchor="middle" fill="#0284C7" font-weight="bold">★</text>
      </g>`;
    }
    if (wpId === 'wp_sword') {
      return `<g transform="translate(16,42) rotate(-20)">
        <rect x="5" y="4" width="6" height="46" rx="3" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
        <rect x="0" y="48" width="16" height="5" rx="2" fill="#FACC15" stroke="#B45309" stroke-width="1.5"/>
        <rect x="6" y="53" width="4" height="12" rx="1.5" fill="#475569"/>
      </g>`;
    }
    if (wpId === 'wp_shield') {
      return `<g transform="translate(10,70)">
        <path d="M14 0 L28 6 L26 22 Q14 34 2 22 L0 6 Z" fill="#FACC15" stroke="#B45309" stroke-width="2.2"/>
        <path d="M14 5 L22 9 L21 20 Q14 28 7 20 L6 9 Z" fill="#FEF9C3"/>
        <text x="14" y="21" font-size="11" font-weight="bold" text-anchor="middle" fill="#B45309">100</text>
      </g>`;
    }
    if (wpId === 'wp_rainbow') {
      return `<g transform="translate(14,40) rotate(-15)">
        <line x1="10" y1="22" x2="10" y2="70" stroke="#7C3AED" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M-2 16 Q10 2 22 16" fill="none" stroke="#F43F5E" stroke-width="3.5"/>
        <path d="M1 19 Q10 8 19 19" fill="none" stroke="#FACC15" stroke-width="3"/>
        <path d="M4 22 Q10 14 16 22" fill="none" stroke="#38BDF8" stroke-width="2.8"/>
        <circle cx="10" cy="18" r="5" fill="#FFFFFF" stroke="#7C3AED" stroke-width="1.8"/>
      </g>`;
    }
    if (wpId === 'wp_magnifier') {
      return `<g transform="translate(10,54) rotate(-18)">
        <line x1="12" y1="26" x2="12" y2="54" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>
        <circle cx="12" cy="14" r="12" fill="#BAE6FD" stroke="#D97706" stroke-width="3.2"/>
        <path d="M6 10 Q10 5 16 9" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      </g>`;
    }
    if (wpId === 'wp_excalibur') {
      return `<g transform="translate(14,34) rotate(-22)">
        <polygon points="9,0 14,12 13,52 5,52 4,12" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
        <line x1="9" y1="6" x2="9" y2="48" stroke="#FDE047" stroke-width="2.2"/>
        <polygon points="0,50 18,50 15,56 3,56" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
        <rect x="7" y="56" width="4" height="12" rx="1.5" fill="#1D4ED8"/>
        <circle cx="9" cy="69" r="3.2" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
      </g>`;
    }
    return '';
  }

  function renderAvatarSvg(rpg, sizePx) {
    const eq = (rpg && rpg.equipped) || DEFAULT_EQUIPPED;
    const outfit = findItem('outfit', eq.outfit);
    const sz = sizePx || 96;
    const capeSvg = outfit.cape
      ? `<path d="M42 78 L28 118 Q68 126 108 118 L94 78 Z" fill="${outfit.cape}" opacity="0.9"/>`
      : '';
    return `<svg viewBox="0 0 160 132" width="${sz}" height="${Math.round(sz * 132 / 160)}" xmlns="http://www.w3.org/2000/svg" style="display:block;flex-shrink:0;">
      <ellipse cx="68" cy="122" rx="34" ry="7" fill="rgba(15,23,42,0.12)"/>
      ${capeSvg}
      <ellipse cx="68" cy="56" rx="28" ry="26" fill="#451A03"/>
      <path d="M46 76 Q68 70 90 76 L96 116 Q68 122 40 116 Z" fill="${outfit.color}" stroke="#1E293B" stroke-width="2.2"/>
      <path d="M56 76 L68 92 L80 76" fill="none" stroke="${outfit.trim}" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="68" cy="96" r="4" fill="${outfit.trim}"/>
      <circle cx="68" cy="52" r="23" fill="#FFEDD5" stroke="#1E293B" stroke-width="2.2"/>
      <path d="M45 48 Q52 28 68 30 Q84 28 91 48 Q82 39 74 44 Q68 37 62 44 Q54 39 45 48 Z" fill="#451A03"/>
      <circle cx="59" cy="54" r="3" fill="#1E293B"/><circle cx="77" cy="54" r="3" fill="#1E293B"/>
      <circle cx="58" cy="53" r="1" fill="#FFFFFF"/><circle cx="76" cy="53" r="1" fill="#FFFFFF"/>
      <ellipse cx="53" cy="59" rx="3.8" ry="2.2" fill="#FDA4AF" opacity="0.8"/>
      <ellipse cx="83" cy="59" rx="3.8" ry="2.2" fill="#FDA4AF" opacity="0.8"/>
      <path d="M62 61 Q68 67 74 61" fill="none" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round"/>
      ${renderHatSvg(eq.hat)}
      ${renderWeaponSvg(eq.weapon)}
      ${renderPetSvg(eq.pet)}
    </svg>`;
  }

  function renderBossSvg(boss, isCharging) {
    const glow = isCharging ? '<circle cx="60" cy="58" r="46" fill="rgba(239,68,68,0.18)" stroke="#EF4444" stroke-width="2" stroke-dasharray="5,4"/>' : '';
    const c = boss.color;
    const ac = boss.accent;
    let body = '';
    if (boss.id === 'boss_slime') {
      body = `<path d="M22 86 Q20 42 60 36 Q100 42 98 86 Q60 96 22 86 Z" fill="${c}" stroke="${ac}" stroke-width="3"/>
        <polygon points="44,36 48,22 56,32 60,18 64,32 72,22 76,36" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
        <circle cx="46" cy="62" r="5" fill="#FFFFFF"/><circle cx="47" cy="62" r="2.6" fill="#0F172A"/>
        <circle cx="74" cy="62" r="5" fill="#FFFFFF"/><circle cx="73" cy="62" r="2.6" fill="#0F172A"/>
        <path d="M50 76 Q60 70 70 76" fill="none" stroke="${ac}" stroke-width="3" stroke-linecap="round"/>`;
    } else if (boss.id === 'boss_dragon_geo') {
      body = `<polygon points="18,62 6,34 34,48" fill="#60A5FA" stroke="${ac}" stroke-width="2.2"/>
        <polygon points="102,62 114,34 86,48" fill="#60A5FA" stroke="${ac}" stroke-width="2.2"/>
        <polygon points="60,22 24,88 96,88" fill="${c}" stroke="${ac}" stroke-width="3"/>
        <circle cx="48" cy="60" r="5" fill="#FEF08A"/><circle cx="48" cy="60" r="2.5" fill="#DC2626"/>
        <circle cx="72" cy="60" r="5" fill="#FEF08A"/><circle cx="72" cy="60" r="2.5" fill="#DC2626"/>
        <text x="60" y="81" font-size="14" font-weight="bold" text-anchor="middle" fill="#FEF08A">180°</text>`;
    } else if (boss.id === 'boss_golem') {
      body = `<rect x="28" y="34" width="64" height="54" rx="12" fill="${c}" stroke="${ac}" stroke-width="3"/>
        <rect x="44" y="20" width="32" height="16" rx="5" fill="#A78BFA" stroke="${ac}" stroke-width="2"/>
        <circle cx="46" cy="54" r="6" fill="#34D399"/><circle cx="74" cy="54" r="6" fill="#F43F5E"/>
        <rect x="44" y="70" width="32" height="8" rx="3" fill="#E9D5FF"/>`;
    } else if (boss.id === 'boss_phantom') {
      body = `<path d="M26 88 L26 48 Q26 20 60 20 Q94 20 94 48 L94 88 L80 78 L68 88 L60 78 L52 88 L40 78 Z" fill="${c}" stroke="${ac}" stroke-width="3"/>
        <circle cx="46" cy="50" r="6" fill="#FEF08A"/><circle cx="74" cy="50" r="6" fill="#FEF08A"/>
        <circle cx="46" cy="50" r="2.5" fill="#0F172A"/><circle cx="74" cy="50" r="2.5" fill="#0F172A"/>
        <text x="60" y="72" font-size="14" font-weight="bold" text-anchor="middle" fill="#FFFFFF">?!?</text>`;
    } else {
      body = `<polygon points="24,60 4,24 38,44" fill="#DC2626" stroke="#7F1D1D" stroke-width="2.2"/>
        <polygon points="96,60 116,24 82,44" fill="#DC2626" stroke="#7F1D1D" stroke-width="2.2"/>
        <circle cx="60" cy="58" r="30" fill="${c}" stroke="#FACC15" stroke-width="3"/>
        <polygon points="40,34 32,14 52,30" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
        <polygon points="80,34 88,14 68,30" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
        <polygon points="42,52 54,56 44,60" fill="#EF4444"/><polygon points="78,52 66,56 76,60" fill="#EF4444"/>
        <path d="M46 72 L52 68 L60 74 L68 68 L74 72" fill="none" stroke="#FACC15" stroke-width="2.6"/>`;
    }
    return `<svg viewBox="0 0 120 104" width="112" height="98" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
      <ellipse cx="60" cy="95" rx="36" ry="6" fill="rgba(15,23,42,0.16)"/>
      ${glow}${body}
    </svg>`;
  }

  function showToast(msg, tone) {
    if (isFocusMode()) return; // Silent in Focus Exam Mode!
    const el = document.getElementById('rpg-toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'rpg-toast show ' + (tone || 'win');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
    }, 3800);
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // ================= QUIZ REWARDS (SILENTLY STORED, NO MID-QUIZ BATTLE!) =================
  function awardQuestion(progress, opts) {
    const rpg = ensureRpgState(progress);
    if (!rpg) return null;
    const o = opts || {};
    const beforeLv = getLevelInfo(rpg.xp).level;
    let xpGain = 0;
    let coinGain = 0;
    let ticketGain = 0;
    let bannerText = '';

    if (o.isCorrect) {
      xpGain = 15 + (o.isTeacherChallenge ? 5 : 0) + ((o.combo || 0) >= 3 ? 5 : 0);
      coinGain = 10 + (o.isTeacherChallenge ? 5 : 0) + ((o.combo || 0) >= 3 ? 5 : 0);
      rpg.monstersDefeated = (rpg.monstersDefeated || 0) + 1;
      if (o.graduated) {
        xpGain += 40;
        coinGain += 30;
        rpg.graduatedProgress = (rpg.graduatedProgress || 0) + 1;
        if (rpg.graduatedProgress >= 3) {
          rpg.graduatedProgress = 0;
          rpg.tickets += 1;
          ticketGain = 1;
          bannerText = `🏆 連克 3 題錯題畢業！免費存進 +1 張 🔎 偵探破案券（+${xpGain} EXP・+${coinGain} 金幣）！`;
          showToast('🔎 連克 3 題錯題畢業！免費存入 +1 張科學偵探破案券！', 'levelup');
        } else {
          bannerText = `🏆 成功克服錯題畢業！+${xpGain} EXP・+${coinGain} 金幣（再畢業 ${3 - rpg.graduatedProgress} 題送偵探券！）`;
        }
      } else if ((o.combo || 0) >= 3) {
        bannerText = `${pick(COMBO_LINES)}（+${xpGain} EXP・+${coinGain} 金幣）`;
      } else {
        bannerText = `${pick(WIN_LINES)}（+${xpGain} EXP・+${coinGain} 金幣）`;
      }
    } else {
      xpGain = 5;
      coinGain = 2;
      bannerText = `${pick(SHIELD_LINES)}（勇氣 +5 EXP・+2 金幣）`;
    }

    rpg.xp += xpGain;
    rpg.coins += coinGain;
    rpg.updatedAt = Date.now();

    const afterInfo = getLevelInfo(rpg.xp);
    let leveledUp = false;
    if (afterInfo.level > beforeLv) {
      leveledUp = true;
      const bonusCoins = 100;
      rpg.coins += bonusCoins;
      showToast(`🎉 LEVEL UP！升級成 Lv.${afterInfo.level}【${afterInfo.title}】！獲得 +${bonusCoins} 金幣！`, 'levelup');
    }

    return { xpGain, coinGain, ticketGain, leveledUp, levelInfo: afterInfo, bannerText };
  }

  function awardSessionBonus(progress, opts) {
    const rpg = ensureRpgState(progress);
    if (!rpg) return null;
    const o = opts || {};
    const score = Number(o.score) || 0;
    const total = Number(o.total) || 0;
    const rushWrongs = Number(o.rushWrongs) || 0;
    const isTeacherMode = Boolean(o.isTeacherMode);
    const beforeLv = getLevelInfo(rpg.xp).level;

    let xpGain = 30, coinGain = 25, rank = '🛡️ 冒險完成';
    let ticketGain = 0;
    let bossTicketGain = 0;
    let carefulBonus = 0;
    let specialNote = '';

    if (score === 100) { xpGain = 120; coinGain = 100; rank = '👑 SSS 滿分大滿貫！'; }
    else if (score >= 90) { xpGain = 80; coinGain = 65; rank = '🌟 S 級神勇通關！'; }
    else if (score >= 80) { xpGain = 55; coinGain = 45; rank = '⚔️ A 級高分過關！'; }
    if (o.isMockExam) { xpGain += 40; coinGain += 35; }
    if (isTeacherMode) { xpGain += 40; coinGain += 40; }

    // 1. Boss Tickets (ONLY earned by finishing quizzes >=5 Qs & >=80%, never buyable!)
    if (total >= 5 && score >= 80) {
      const isBig = isTeacherMode || total >= 40;
      bossTicketGain = isBig ? 2 : 1;
      rpg.bossTickets = (Number(rpg.bossTickets) || 0) + bossTicketGain;
    }

    // 2. Detective Tickets (>=90 on 5+ Qs)
    if (total >= 5 && score >= 90) {
      ticketGain = 1;
      rpg.tickets += 1;
    }

    // 3. Careful Zero-Rush Bonus (<15s rushWrongs === 0)
    if (total >= 5 && rushWrongs === 0) {
      carefulBonus = 25;
      coinGain += carefulBonus;
      if (score === 100) {
        coinGain += 50;
        carefulBonus += 50;
        specialNote = '🐍 翡翠小靈蛇歡呼：「滿分又零搶快粗心！額外加碼 +75 金幣！」';
      } else {
        specialNote = '🔍 細心審題獎：整場零搶快粗心，額外存入 +25 金幣！';
      }
    }

    rpg.xp += xpGain;
    rpg.coins += coinGain;
    rpg.updatedAt = Date.now();

    const afterInfo = getLevelInfo(rpg.xp);
    let leveledUp = false;
    if (afterInfo.level > beforeLv) {
      leveledUp = true;
      rpg.coins += 100;
      showToast(`🎉 LEVEL UP！升級成 Lv.${afterInfo.level}【${afterInfo.title}】！獲得 +100 金幣！`, 'levelup');
    } else if (bossTicketGain > 0 || ticketGain > 0) {
      const parts = [];
      if (bossTicketGain > 0) parts.push(`⚔️ +${bossTicketGain} 討伐券`);
      if (ticketGain > 0) parts.push(`🔎 +${ticketGain} 破案券`);
      showToast(`🎁 完賽獎勵已存入背包：${parts.join('、')}！有空再挑戰！`, 'levelup');
    }

    return { xpGain, coinGain, ticketGain, bossTicketGain, carefulBonus, specialNote, rank, leveledUp, levelInfo: afterInfo };
  }

  // ================= HOME BAR RENDER =================
  function renderHomeBar(progress) {
    const rpg = ensureRpgState(progress);
    if (!rpg) return;
    const info = getLevelInfo(rpg.xp);
    const stats = computeHeroStats(rpg);
    const petObj = findItem('pet', rpg.equipped.pet);
    const totalCases = getAllCases().length;
    const solvedCount = rpg.solvedCases.length;

    const avHome = document.getElementById('rpg-avatar-home');
    if (avHome) avHome.innerHTML = renderAvatarSvg(rpg, 94);
    const lvEl = document.getElementById('rpg-level-badge');
    if (lvEl) lvEl.textContent = `Lv.${info.level} ${info.title}`;
    const coinEl = document.getElementById('rpg-coins-num');
    if (coinEl) coinEl.textContent = `🪙 ${rpg.coins} 金幣`;
    const tkHome = document.getElementById('rpg-tickets-num');
    if (tkHome) tkHome.textContent = `🔎 ${rpg.tickets} 破案券`;
    const btkHome = document.getElementById('rpg-bosstk-num');
    if (btkHome) btkHome.textContent = `⚔️ ${rpg.bossTickets} 討伐券`;
    const expTxt = document.getElementById('rpg-exp-text');
    if (expTxt) expTxt.textContent = `EXP ${info.inLevelXp}/${info.nextNeedXp} ｜ 戰力 ❤️${stats.maxHp} ⚔️${stats.atk} 🛡️${stats.def} 💥${stats.crit}%`;
    const expFill = document.getElementById('rpg-exp-fill');
    if (expFill) expFill.style.width = `${info.pct}%`;
    const petBadge = document.getElementById('rpg-pet-label');
    if (petBadge) {
      const petStarStr = petObj.id === 'pet_none' ? '' : ` ★${getStarLevel(rpg, petObj.id)}`;
      petBadge.textContent = petObj.id === 'pet_none'
        ? `🐾 快去商店挑神獸（有 🐍 翡翠小靈蛇）｜ 已擊破 ${rpg.bossCleared.length}/${BOSS_ROSTER.length} 階魔王`
        : `伴行：${petObj.name}${petStarStr} ｜ 已擊破 ${rpg.bossCleared.length}/${BOSS_ROSTER.length} 階魔王・破案 ${solvedCount}/${totalCases}`;
    }

    const navCoins = document.getElementById('btn-rpg-shop');
    if (navCoins) navCoins.textContent = `🎒 商店 🪙${rpg.coins}`;
    const navDet = document.getElementById('btn-detective');
    if (navDet) navDet.textContent = `🔎 偵探 x${rpg.tickets}`;
    const navArena = document.getElementById('btn-boss-arena');
    if (navArena) navArena.textContent = `⚔️ 討伐 x${rpg.bossTickets}`;
    const homeDetBtn = document.getElementById('btn-home-detective');
    if (homeDetBtn) homeDetBtn.textContent = `🕵️‍♀️ 偵探所（🔎x${rpg.tickets}・${solvedCount}/${totalCases}）`;
    const homeArenaBtn = document.getElementById('btn-home-arena');
    if (homeArenaBtn) homeArenaBtn.textContent = `⚔️ 魔王競技場（x${rpg.bossTickets}）`;
  }

  // ================= SHOP + ⭐ STAR UPGRADES =================
  function formatItemStats(item, star) {
    const mult = getStarMult(star);
    const parts = [];
    if (item.atk) parts.push(`⚔️+${Math.round(item.atk * mult)}`);
    if (item.def) parts.push(`🛡️+${Math.round(item.def * mult)}`);
    if (item.hp) parts.push(`❤️+${Math.round(item.hp * mult)}`);
    if (item.crit) parts.push(`💥+${Math.round(item.crit * mult)}%`);
    return parts.join(' ');
  }

  function renderShop() {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    const info = getLevelInfo(rpg.xp);
    const stats = computeHeroStats(rpg);
    const solvedCount = rpg.solvedCases.length;

    const preview = document.getElementById('rpg-shop-preview');
    if (preview) preview.innerHTML = renderAvatarSvg(rpg, 136);
    const meta = document.getElementById('rpg-shop-meta');
    if (meta) {
      meta.innerHTML = `
        <strong>Lv.${info.level} ${escapeHtml(info.title)}</strong>
        <div class="rpg-shop-coins">🪙 ${rpg.coins} 金幣 ｜ ⚔️ ${rpg.bossTickets} 討伐券 ｜ 🔎 ${rpg.tickets} 破案券</div>
        <div class="rpg-stat-chips">
          <span>❤️ 生命 ${stats.maxHp}</span>
          <span>⚔️ 攻擊 ${stats.atk}</span>
          <span>🛡️ 防禦 ${stats.def}</span>
          <span>💥 暴擊 ${stats.crit}%</span>
        </div>
        <div class="muted" style="font-size:0.82rem;margin-top:4px;">已擁有的裝備＆神獸都能花金幣「⭐ 升星強化」（每星戰力 +20%）！</div>
      `;
    }

    document.querySelectorAll('#rpg-shop-tabs .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.cat === activeTab);
    });

    const grid = document.getElementById('rpg-shop-grid');
    if (!grid) return;
    grid.innerHTML = '';
    (CATALOG[activeTab] || []).forEach((item) => {
      const owned = rpg.owned.includes(item.id);
      const equipped = rpg.equipped[activeTab] === item.id;
      const isAchievementLocked = Boolean(item.achievementCases) && !owned;
      const canBuy = !isAchievementLocked && rpg.coins >= item.price;
      const star = getStarLevel(rpg, item.id);
      const upgradable = owned && !NON_UPGRADABLE_IDS.has(item.id) && star < MAX_STAR;
      const upCost = upgradable ? STAR_COSTS[star - 1] : 0;
      const canUpgrade = upgradable && rpg.coins >= upCost;

      const div = document.createElement('div');
      div.className = 'rpg-item-card'
        + (equipped ? ' equipped' : owned ? ' owned' : isAchievementLocked ? ' locked-secret' : '')
        + (item.mythic ? ' is-mythic' : '');

      const starTag = owned && !NON_UPGRADABLE_IDS.has(item.id)
        ? `<span class="star-pill">${'★'.repeat(star)}${'☆'.repeat(MAX_STAR - star)}</span>`
        : (item.mythic ? '<span class="mythic-pill">✨ 傳說</span>' : '');
      const statLine = formatItemStats(item, star);
      const skillLine = item.petSkill && item.id !== 'pet_none'
        ? `<div class="pet-skill-line">✨ 必殺：${escapeHtml(item.petSkill.name)}</div>` : '';

      let btnLabel = equipped ? '✅ 穿戴中' : owned ? '👕 換上這個' : `🪙 ${item.price} 購買`;
      let btnCls = equipped ? 'btn btn-sm btn-ghost' : owned ? 'btn btn-sm btn-primary' : (canBuy ? 'btn btn-sm btn-gold' : 'btn btn-sm btn-outline');
      if (isAchievementLocked) {
        btnLabel = `🔒 破滿 ${item.achievementCases} 案免費解鎖（${solvedCount}/${item.achievementCases}）`;
        btnCls = 'btn btn-sm btn-outline';
      }

      const upBtnHtml = upgradable
        ? `<button type="button" class="btn btn-sm ${canUpgrade ? 'btn-accent' : 'btn-outline'} btn-upgrade" ${canUpgrade ? '' : 'disabled'}>⭐ 升至 ★${star + 1}（🪙${upCost}）</button>`
        : (owned && !NON_UPGRADABLE_IDS.has(item.id) ? '<span class="star-max-pill">🌟 已滿星 MAX</span>' : '');

      div.innerHTML = `
        <div>
          <div class="rpg-item-head"><span class="rpg-item-name">${escapeHtml(item.name)}</span>${starTag}</div>
          ${statLine ? `<div class="rpg-item-stats">${escapeHtml(statLine)}</div>` : ''}
          ${skillLine}
          <div class="muted" style="font-size:0.8rem;margin:4px 0 8px;">${escapeHtml(item.desc)}</div>
        </div>
        <div class="rpg-item-btns">
          <button type="button" class="${btnCls} btn-main-act" ${equipped || (!owned && !canBuy) ? 'disabled' : ''}>${btnLabel}</button>
          ${upBtnHtml}
        </div>
      `;
      const mainBtn = div.querySelector('.btn-main-act');
      if (mainBtn && !mainBtn.disabled) mainBtn.onclick = () => buyOrEquip(activeTab, item.id);
      const upBtn = div.querySelector('.btn-upgrade');
      if (upBtn && !upBtn.disabled) upBtn.onclick = () => upgradeItem(activeTab, item.id);
      grid.appendChild(div);
    });
  }

  function buyOrEquip(cat, itemId) {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    const item = findItem(cat, itemId);
    if (!item) return;

    if (!rpg.owned.includes(item.id)) {
      if (item.achievementCases) return;
      if (rpg.coins < item.price) return;
      rpg.coins -= item.price;
      rpg.owned.push(item.id);
      showToast(`🛍️ 購買成功！獲得「${item.name}」並立刻裝備上啦！`, 'levelup');
    } else {
      showToast(`✨ 已換上「${item.name}」！`, 'win');
    }
    rpg.equipped[cat] = item.id;
    rpg.updatedAt = Date.now();
    if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();
    renderShop();
  }

  function upgradeItem(cat, itemId) {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    if (!rpg.owned.includes(itemId) || NON_UPGRADABLE_IDS.has(itemId)) return;
    const curStar = getStarLevel(rpg, itemId);
    if (curStar >= MAX_STAR) return;
    const cost = STAR_COSTS[curStar - 1];
    if (rpg.coins < cost) return;

    rpg.coins -= cost;
    rpg.starLevels[itemId] = curStar + 1;
    rpg.updatedAt = Date.now();
    const item = findItem(cat, itemId);
    showToast(`⭐ 強化成功！「${item.name}」升為 ★${curStar + 1}，戰力暴增 +20%！`, 'levelup');
    if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();
    renderShop();
  }

  function openShop(cat) {
    if (isFocusMode()) return;
    if (cat && CATALOG[cat]) activeTab = cat;
    const modal = document.getElementById('rpg-modal');
    if (!modal) return;
    renderShop();
    modal.classList.remove('hidden');
  }

  function closeShop() {
    const modal = document.getElementById('rpg-modal');
    if (modal) modal.classList.add('hidden');
  }

  function setShopTab(cat) {
    if (!CATALOG[cat]) return;
    activeTab = cat;
    renderShop();
  }

  // ================= ⚔️ BOSS BATTLE ARENA (STRICTLY TICKET-GATED, 20-30s TACTICAL) =================
  function calcHeroDmg(heroAtk, mult, bossDef, critRate, opts) {
    const o = opts || {};
    const atkEff = heroAtk * (o.atkBuffTurns > 0 ? 1.25 : 1.0);
    const variance = 0.95 + Math.random() * 0.10;
    const base = Math.max(12, atkEff * mult - bossDef * 0.55);
    const isCrit = Boolean(o.forceCrit) || (Math.random() * 100 < Math.min(85, critRate + (o.bonusCrit || 0)));
    const critMult = isCrit ? 1.65 : 1.0;
    const breakMult = o.bossBreakTurns > 0 ? 1.25 : 1.0;
    return { dmg: Math.round(base * variance * critMult * breakMult), isCrit };
  }

  function calcBossDmg(rawBossAtk, heroDef, isGuarding, petShieldPct) {
    const variance = 0.95 + Math.random() * 0.10;
    const mitigated = Math.max(Math.round(rawBossAtk * 0.18), rawBossAtk - heroDef * 0.85);
    let dmg = mitigated * variance;
    if (isGuarding) dmg *= 0.25;
    if (petShieldPct > 0) dmg *= (1 - petShieldPct);
    return Math.max(5, Math.round(dmg));
  }

  function renderArena() {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    const stats = computeHeroStats(rpg);

    const statusEl = document.getElementById('arena-status-bar');
    if (statusEl) {
      statusEl.innerHTML = `
        <div class="det-stat-top">
          <span class="rpg-lv-pill">Lv.${stats.level} 戰力 ❤️${stats.maxHp} ⚔️${stats.atk} 🛡️${stats.def} 💥${stats.crit}%</span>
          <span class="arena-tk-pill">⚔️ 討伐券：${rpg.bossTickets} 張</span>
          <span class="pill pill-unit">已擊破 ${rpg.bossCleared.length} / ${BOSS_ROSTER.length} 階魔王</span>
        </div>
        <div class="muted" style="margin-top:6px;">考打分離規則：每完成 1 份 ≥80 分考卷（5題以上）自動存 +1 張討伐券（「👹 素養魔王專攻」或 40 題大考存 +2 張）！討伐券無法用金幣購買。</div>
      `;
    }

    const listEl = document.getElementById('arena-list-view');
    const fightEl = document.getElementById('arena-fight-view');
    if (!listEl || !fightEl) return;

    if (!battle) {
      listEl.classList.remove('hidden');
      fightEl.classList.add('hidden');
      renderArenaRoster(listEl, rpg);
    } else {
      listEl.classList.add('hidden');
      fightEl.classList.remove('hidden');
      renderArenaFight(fightEl, rpg);
    }
  }

  function renderArenaRoster(container, rpg) {
    container.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'det-case-grid';
    BOSS_ROSTER.forEach((b) => {
      const cleared = rpg.bossCleared.includes(b.id);
      const canFight = rpg.bossTickets >= 1;
      const card = document.createElement('div');
      card.className = 'det-case-card boss-roster-card' + (cleared ? ' is-solved' : '');
      card.innerHTML = `
        <div class="det-case-top">
          <span class="pill pill-hard">Lv.${b.lv} 魔王</span>
          <span class="pill ${cleared ? 'pill-unit' : 'pill-concept'}">${cleared ? '✅ 已討伐' : '🔥 挑戰中'}</span>
        </div>
        <div class="det-case-title" style="margin:4px 0;">${escapeHtml(b.name)}</div>
        <div class="muted" style="font-size:0.8rem;">${escapeHtml(b.subtitle)}</div>
        <div class="boss-mini-stats">❤️ HP ${b.hp} ｜ ⚔️ ${b.atk} ｜ 💥 大招 ${b.ultAtk}</div>
        <div class="muted" style="font-size:0.78rem;margin:4px 0 10px;">
          獎品：🪙${b.rewardCoins} ＋ 🔎+${b.rewardTickets}破案券${!cleared ? ` ＋ 首殺稱號【${escapeHtml(b.firstClearDrop.label)}】` : ''}
        </div>
        <button type="button" class="btn btn-sm ${canFight ? 'btn-danger' : 'btn-outline'}" ${canFight ? '' : 'disabled'} onclick="LucyRPG.startBossBattle('${b.id}')">
          ${canFight ? '⚔️ 消耗 1 張討伐券開戰！' : '🔒 寫完考卷（≥80分）領討伐券'}
        </button>
      `;
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  function startBossBattle(bossId) {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    const boss = BOSS_ROSTER.find((b) => b.id === bossId);
    if (!boss || rpg.bossTickets < 1) return;

    rpg.bossTickets -= 1;
    rpg.updatedAt = Date.now();
    if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();

    const stats = computeHeroStats(rpg);
    battle = {
      boss,
      hero: stats,
      heroHp: stats.maxHp,
      bossHp: boss.hp,
      mp: 1,
      turn: 1,
      atkBuffTurns: 0,
      bossBreakTurns: 0,
      poisonTurns: 0,
      poisonDmg: 0,
      shieldPct: 0,
      ended: null, // 'win' | 'lose'
      summaryText: '',
      logs: [`⚔️ 遭遇【${boss.name}】（HP ${boss.hp}）！看準大招預警按 🛡️ 舉盾可觸發完美反擊！`]
    };
    renderArena();
  }

  function arenaAction(actionType) {
    if (!battle || battle.ended) return;
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    const b = battle;
    const boss = b.boss;
    const hero = b.hero;
    const isUltTurn = (b.turn % boss.ultEvery === 0);
    const turnLogs = [];
    let isGuarding = false;

    // 1. Player phase
    if (actionType === 'attack') {
      const hit = calcHeroDmg(hero.atk, 1.0, boss.def, hero.crit, { atkBuffTurns: b.atkBuffTurns, bossBreakTurns: b.bossBreakTurns });
      b.bossHp = Math.max(0, b.bossHp - hit.dmg);
      b.mp = Math.min(3, b.mp + 1);
      turnLogs.push(`⚔️ Lucy 揮出勇者斬擊！造成 ${hit.dmg} 傷害${hit.isCrit ? ' 💥暴擊！' : ''}（能量 +1）`);
    } else if (actionType === 'skill') {
      if (b.mp < 2) return;
      b.mp -= 2;
      const sk = hero.pet.petSkill;
      const scaledMult = sk.mult * hero.petSkillScale;
      const hit = calcHeroDmg(hero.atk, scaledMult, boss.def, hero.crit, {
        atkBuffTurns: b.atkBuffTurns,
        bossBreakTurns: b.bossBreakTurns,
        bonusCrit: sk.bonusCrit || 0
      });
      b.bossHp = Math.max(0, b.bossHp - hit.dmg);
      let extraDesc = '';
      if (sk.healPct) {
        const heal = Math.round(hero.maxHp * sk.healPct);
        b.heroHp = Math.min(hero.maxHp, b.heroHp + heal);
        extraDesc += `・回血 +${heal}`;
      }
      if (sk.shieldPct) {
        b.shieldPct = sk.shieldPct;
        extraDesc += `・展開 ${Math.round(sk.shieldPct * 100)}% 護盾`;
      }
      if (sk.poisonBase) {
        b.poisonDmg = Math.round(sk.poisonBase * getStarMult(hero.petStar));
        b.poisonTurns = sk.poisonTurns || 2;
        extraDesc += `・附帶劇毒(${b.poisonDmg}/回合)`;
      }
      if (sk.atkBuffTurns) {
        b.atkBuffTurns = sk.atkBuffTurns;
        extraDesc += '・攻擊力 +25%';
      }
      if (sk.breakTurns) {
        b.bossBreakTurns = sk.breakTurns;
        extraDesc += '・魔王破防';
      }
      const hitTag = (sk.hits || 1) > 1 ? `【${sk.hits}連擊】` : '';
      turnLogs.push(`✨ 發動【${sk.name}】${hitTag}！轟出 ${hit.dmg} 傷害${hit.isCrit ? ' 💥超級暴擊！' : ''}${extraDesc}`);
    } else if (actionType === 'guard') {
      isGuarding = true;
      turnLogs.push('🛡️ Lucy 舉起滿分聖盾嚴陣以待（減傷 75%）！');
    } else {
      return;
    }

    // Poison tick at end of player action
    if (b.bossHp > 0 && b.poisonTurns > 0) {
      b.bossHp = Math.max(0, b.bossHp - b.poisonDmg);
      b.poisonTurns -= 1;
      turnLogs.push(`🐍 翠玉劇毒發作！額外扣除魔王 ${b.poisonDmg} HP！`);
    }

    // Check Boss Defeated
    if (b.bossHp <= 0) {
      finishArenaBattle(rpg, true, turnLogs);
      return;
    }

    // 2. Boss phase
    const rawAtk = isUltTurn ? boss.ultAtk : boss.atk;
    const bossDmg = calcBossDmg(rawAtk, hero.def, isGuarding, b.shieldPct);
    b.shieldPct = 0; // shield consumed on hit
    b.heroHp = Math.max(0, b.heroHp - bossDmg);
    if (isUltTurn) {
      turnLogs.push(`🔥 ${boss.name} 施放大招【${boss.ultName}】！${isGuarding ? '被聖盾完美格擋，只受' : '造成'} ${bossDmg} 傷害！`);
    } else {
      turnLogs.push(`👾 ${boss.name} 攻擊！造成 ${bossDmg} 傷害。`);
    }

    // Guard counterattack if hero survived!
    if (b.heroHp > 0 && isGuarding) {
      if (isUltTurn) {
        const counter = calcHeroDmg(hero.atk, 1.35, boss.def, hero.crit, { forceCrit: true, atkBuffTurns: b.atkBuffTurns, bossBreakTurns: b.bossBreakTurns });
        b.bossHp = Math.max(0, b.bossHp - counter.dmg);
        const heal = Math.round(hero.maxHp * 0.10);
        b.heroHp = Math.min(hero.maxHp, b.heroHp + heal);
        b.mp = Math.min(3, b.mp + 2);
        turnLogs.push(`⚡ 完美格擋大招！必暴擊反擊 ${counter.dmg} 傷害 ＋ 回血 ${heal} ＋ 能量 +2！`);
      } else {
        const counter = calcHeroDmg(hero.atk, 0.65, boss.def, hero.crit, { atkBuffTurns: b.atkBuffTurns, bossBreakTurns: b.bossBreakTurns });
        b.bossHp = Math.max(0, b.bossHp - counter.dmg);
        b.mp = Math.min(3, b.mp + 1);
        turnLogs.push(`↩️ 順勢反擊！造成 ${counter.dmg} 傷害（能量 +1）`);
      }
    }

    if (b.atkBuffTurns > 0) b.atkBuffTurns -= 1;
    if (b.bossBreakTurns > 0) b.bossBreakTurns -= 1;

    if (b.bossHp <= 0) {
      finishArenaBattle(rpg, true, turnLogs);
      return;
    }
    if (b.heroHp <= 0) {
      finishArenaBattle(rpg, false, turnLogs);
      return;
    }

    b.turn += 1;
    b.logs = turnLogs.concat(b.logs).slice(0, 8);
    renderArena();
  }

  function finishArenaBattle(rpg, won, turnLogs) {
    const b = battle;
    const boss = b.boss;
    const beforeLv = getLevelInfo(rpg.xp).level;
    if (won) {
      const isFirst = !rpg.bossCleared.includes(boss.id);
      if (isFirst) rpg.bossCleared.push(boss.id);
      const coinsGain = boss.rewardCoins + (isFirst ? boss.firstClearCoins : 0);
      const xpGain = 80 + boss.lv * 4;
      rpg.coins += coinsGain;
      rpg.xp += xpGain;
      rpg.tickets += boss.rewardTickets;
      rpg.monstersDefeated = (rpg.monstersDefeated || 0) + 1;
      if (getLevelInfo(rpg.xp).level > beforeLv) rpg.coins += 100;
      rpg.updatedAt = Date.now();
      b.ended = 'win';
      b.summaryText = `🏆 討伐勝利！擊敗【${boss.name}】！獲得 🪙 +${coinsGain} 金幣、+${xpGain} EXP、🔎 +${boss.rewardTickets} 張科學偵探破案券！${isFirst ? `（首殺限定榮耀：${boss.firstClearDrop.label}！）` : ''}`;
      turnLogs.unshift(b.summaryText);
      if (window.App && typeof window.App.playFanfare === 'function') window.App.playFanfare();
      showToast(`🏆 成功擊敗 ${boss.name}！獲贈 🔎 +${boss.rewardTickets} 張偵探破案券！`, 'levelup');
    } else {
      rpg.xp += 30;
      rpg.coins += 30;
      rpg.updatedAt = Date.now();
      b.ended = 'lose';
      b.summaryText = `💪 差一點點！獲得勇氣獎勵 +30 EXP・🪙 +30 金幣。秘訣：去寫素養魔王卷升級賺金幣，把裝備與神獸「⭐ 升星」再看準紅字大招按 🛡️ 舉盾，一定能復仇！`;
      turnLogs.unshift(b.summaryText);
    }
    b.logs = turnLogs.concat(b.logs).slice(0, 8);
    if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();
    renderArena();
  }

  function renderArenaFight(container, rpg) {
    const b = battle;
    const boss = b.boss;
    const hero = b.hero;
    const isUltNow = !b.ended && (b.turn % boss.ultEvery === 0);
    const isUltNext = !b.ended && ((b.turn + 1) % boss.ultEvery === 0);
    const bossPct = Math.round((b.bossHp / Math.max(1, boss.hp)) * 100);
    const heroPct = Math.round((b.heroHp / Math.max(1, hero.maxHp)) * 100);
    const sk = hero.pet.petSkill;

    const warnHtml = isUltNow
      ? `<div class="arena-ult-warn">⚠️ 大招預警！${escapeHtml(boss.name)} 本回合即將施放【${escapeHtml(boss.ultName)}】（${boss.ultAtk} 威力），快按 🛡️ 聖盾防禦觸發完美暴擊反擊！</div>`
      : (isUltNext ? `<div class="arena-ult-soon">👀 偵測到魔王正在蓄力，下回合將放大招，記得留心舉盾！</div>` : '');

    const actionsHtml = b.ended
      ? `<div class="arena-result-box ${b.ended === 'win' ? 'is-win' : 'is-lose'}">
           <div style="font-weight:900;margin-bottom:10px;">${escapeHtml(b.summaryText)}</div>
           <div style="display:flex;gap:8px;flex-wrap:wrap;">
             <button type="button" class="btn btn-primary" onclick="LucyRPG.exitBossFight()">📋 回到魔王名單</button>
             <button type="button" class="btn btn-gold" onclick="LucyRPG.closeArena();LucyRPG.openShop()">🛍️ 去商店強化升星</button>
           </div>
         </div>`
      : `<div class="arena-actions">
           <button type="button" class="btn btn-primary" onclick="LucyRPG.arenaAction('attack')">⚔️ 勇者斬擊<br><small>普攻＋能量 +1</small></button>
           <button type="button" class="btn btn-gold" ${b.mp < 2 ? 'disabled' : ''} onclick="LucyRPG.arenaAction('skill')">✨ ${escapeHtml(sk.name)}<br><small>耗 2 能量（目前 ${b.mp}/3）</small></button>
           <button type="button" class="btn btn-accent" onclick="LucyRPG.arenaAction('guard')">🛡️ 聖盾防禦<br><small>${isUltNow ? '⭐ 擋大招必暴反擊！' : '減傷 75%＋反擊'}</small></button>
         </div>`;

    container.innerHTML = `
      <div class="det-play-nav">
        <button type="button" class="btn btn-sm btn-ghost" onclick="LucyRPG.exitBossFight()">← 返回競技場</button>
        <span class="pill pill-hard">第 ${b.turn} 回合</span>
      </div>
      ${warnHtml}
      <div class="arena-stage">
        <div class="arena-fighter hero-side">
          ${renderAvatarSvg(rpg, 118)}
          <div class="arena-fname">Lucy（Lv.${hero.level}）</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${heroPct}%;background:#16A34A"></div></div>
          <div class="arena-hp-txt">❤️ ${b.heroHp} / ${hero.maxHp} ｜ ⚡ 能量 ${'●'.repeat(b.mp)}${'○'.repeat(3 - b.mp)}</div>
        </div>
        <div class="arena-vs">VS</div>
        <div class="arena-fighter boss-side ${isUltNow ? 'is-charging' : ''}">
          ${renderBossSvg(boss, isUltNow)}
          <div class="arena-fname">${escapeHtml(boss.name)}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${bossPct}%;background:#DC2626"></div></div>
          <div class="arena-hp-txt">❤️ ${b.bossHp} / ${boss.hp}${b.poisonTurns > 0 ? ' 🐍中毒' : ''}${b.bossBreakTurns > 0 ? ' 💥破防' : ''}</div>
        </div>
      </div>
      ${actionsHtml}
      <div class="arena-log">
        ${b.logs.map((line) => `<div>${escapeHtml(line)}</div>`).join('')}
      </div>
    `;
  }

  function exitBossFight() {
    battle = null;
    renderArena();
  }

  function openArena() {
    if (isFocusMode()) return;
    const modal = document.getElementById('arena-modal');
    if (!modal) return;
    renderArena();
    modal.classList.remove('hidden');
  }

  function closeArena() {
    const modal = document.getElementById('arena-modal');
    if (modal) modal.classList.add('hidden');
  }

  // ================= 🕵️‍♀️ SCIENCE DETECTIVE AGENCY (1/2/3 TICKETS + 2-STAGE CASES!) =================
  function getCaseCost(c) {
    return Math.max(1, Number(c.ticketCost) || 1);
  }

  function renderDetective() {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    const cases = getAllCases();
    const solvedCount = rpg.solvedCases.length;
    const rankTitle = getDetectiveRank(solvedCount);

    const statusEl = document.getElementById('detective-status-bar');
    if (statusEl) {
      const nextGear = ACHIEVEMENT_GEAR.find((g) => solvedCount < g.cases);
      const nextTip = nextGear
        ? `🎯 再破 <strong>${nextGear.cases - solvedCount} 案</strong>免費領限定裝備「${escapeHtml(nextGear.name)}」！`
        : '👑 隱藏神探三件套全數解鎖！快挑戰 2~3 張券的高難度密室重案！';
      statusEl.innerHTML = `
        <div class="det-stat-top">
          <span class="rpg-lv-pill">${escapeHtml(rankTitle)}</span>
          <span class="det-ticket-pill">🔎 破案券：${rpg.tickets} 張</span>
          <span class="rpg-coin-pill">🪙 ${rpg.coins} 金幣</span>
          <span class="pill pill-unit">已破案 ${solvedCount} / ${cases.length}</span>
        </div>
        <div class="muted" style="margin-top:6px;">${nextTip}（入門案 1 券・進階懸案 2 券含假線索・傳說密室 3 券兩段連環推理！）</div>
      `;
    }

    const listEl = document.getElementById('detective-list-view');
    const playEl = document.getElementById('detective-play-view');
    if (!listEl || !playEl) return;

    if (!activeCaseId) {
      listEl.classList.remove('hidden');
      playEl.classList.add('hidden');
      renderDetectiveGrid(listEl, rpg, cases);
    } else {
      listEl.classList.add('hidden');
      playEl.classList.remove('hidden');
      const cObj = cases.find((x) => x.id === activeCaseId);
      if (cObj) renderDetectivePlay(playEl, rpg, cObj);
      else { activeCaseId = null; renderDetective(); }
    }
  }

  function renderDetectiveGrid(container, rpg, cases) {
    container.innerHTML = '';
    const earned = cases.filter((c) => rpg.solvedCases.includes(c.id));
    if (earned.length > 0) {
      const shelf = document.createElement('div');
      shelf.className = 'det-badge-shelf';
      shelf.innerHTML = `<span class="det-shelf-label">🏅 已收藏徽章 (${earned.length})：</span>` +
        earned.map((c) => `<span class="det-badge-chip">${escapeHtml(c.badgeIcon)} ${escapeHtml(c.badgeName)}</span>`).join('');
      container.appendChild(shelf);
    }

    const sections = [
      { title: '👑 傳說密室重案（5★・需 3 張券・兩段式跨科連環推理！）', list: cases.filter((c) => c.tier === 'legendary') },
      { title: '🔥 進階燒腦懸案（4★・需 2 張券・含假證詞干擾線索）', list: cases.filter((c) => c.tier === 'advanced') },
      { title: '⭐ 經典科學入門案（1~3★・需 1 張券）', list: cases.filter((c) => !c.tier) }
    ];

    sections.forEach((sec) => {
      if (sec.list.length === 0) return;
      const hdr = document.createElement('div');
      hdr.className = 'det-tier-hdr';
      hdr.textContent = sec.title;
      container.appendChild(hdr);

      const grid = document.createElement('div');
      grid.className = 'det-case-grid';
      sec.list.forEach((c) => {
        const isSolved = rpg.solvedCases.includes(c.id);
        const isUnlocked = isSolved || rpg.unlockedCases.includes(c.id);
        const cost = getCaseCost(c);
        const coinCost = cost * TICKET_PRICE;
        const starStr = '★'.repeat(c.stars);
        const card = document.createElement('div');
        card.className = 'det-case-card'
          + (isSolved ? ' is-solved' : isUnlocked ? ' is-open' : ' is-locked')
          + (c.tier === 'legendary' ? ' is-legendary' : c.tier === 'advanced' ? ' is-advanced' : '');

        let actionHtml = '';
        if (isSolved) {
          actionHtml = `<button type="button" class="btn btn-sm btn-outline" onclick="LucyRPG.openCase('${c.id}')">✅ 已破案・回顧真相</button>`;
        } else if (isUnlocked) {
          actionHtml = `<button type="button" class="btn btn-sm btn-primary" onclick="LucyRPG.openCase('${c.id}')">🔍 繼續調查破案</button>`;
        } else if (rpg.tickets >= cost) {
          actionHtml = `<button type="button" class="btn btn-sm btn-gold" onclick="LucyRPG.unlockCase('${c.id}','ticket')">🔎 用 ${cost} 張破案券接案</button>`;
        } else if (rpg.coins >= coinCost) {
          actionHtml = `<button type="button" class="btn btn-sm btn-accent" onclick="LucyRPG.unlockCase('${c.id}','coins')">🪙 花 ${coinCost} 金幣接案</button>`;
        } else {
          actionHtml = `<button type="button" class="btn btn-sm btn-outline" disabled>🔒 需 ${cost} 張券或 ${coinCost} 金幣</button>`;
        }

        card.innerHTML = `
          <div class="det-case-top">
            <span class="pill ${c.tier === 'legendary' ? 'pill-hard' : c.tier === 'advanced' ? 'pill-due' : 'pill-unit'}">${escapeHtml(c.caseNo)}・${escapeHtml(c.tag)}</span>
            <span class="det-stars">${starStr}</span>
          </div>
          <div class="det-case-title">${escapeHtml(c.badgeIcon)} ${escapeHtml(c.title)}</div>
          <div class="muted" style="font-size:0.8rem;margin:4px 0 10px;">${escapeHtml(c.unit)}${Array.isArray(c.stages) ? '・兩段式推理' : ''}</div>
          <div>${actionHtml}</div>
        `;
        grid.appendChild(card);
      });
      container.appendChild(grid);
    });
  }

  function renderDetectivePlay(container, rpg, c) {
    const isSolved = rpg.solvedCases.includes(c.id);
    const openSet = openedClues[c.id] || {};
    const openCount = isSolved ? c.clues.length : Object.keys(openSet).filter((k) => openSet[k]).length;
    const allOpen = openCount >= c.clues.length;
    const hasStages = Array.isArray(c.stages) && c.stages.length > 0;
    const curStageIdx = hasStages ? (isSolved ? c.stages.length - 1 : (stageProgress[c.id] || 0)) : 0;
    const activeQ = hasStages ? c.stages[curStageIdx] : c;

    const cluesHtml = c.clues.map((cl, i) => {
      const shown = isSolved || Boolean(openSet[i]);
      return `
        <button type="button" class="det-clue-card ${shown ? 'is-open' : ''}" onclick="LucyRPG.flipClue('${c.id}', ${i})">
          <div class="det-clue-head">
            <span>${escapeHtml(cl.icon)} ${escapeHtml(cl.title)}</span>
            <span class="det-clue-state">${shown ? '✅ 已採證' : '👆 點擊調查'}</span>
          </div>
          <div class="det-clue-body" style="white-space:pre-line;">${shown ? escapeHtml(cl.text) : '點一下翻開現場證物，尋找關鍵科學線索！'}</div>
        </button>
      `;
    }).join('');

    const keys = ['A', 'B', 'C', 'D'];
    const optsHtml = activeQ.options.map((opt, idx) => {
      let cls = 'option-btn det-opt-btn';
      if (isSolved && idx === activeQ.answer) cls += ' correct';
      else if (caseFeedback && caseFeedback.caseId === c.id && caseFeedback.stageIdx === curStageIdx && caseFeedback.picked === idx && !caseFeedback.ok) cls += ' wrong';
      return `<button type="button" class="${cls}" ${isSolved || !allOpen ? 'disabled' : ''} onclick="LucyRPG.submitCaseGuess('${c.id}', ${idx})">
        <span class="opt-key">${keys[idx]}</span><span>${escapeHtml(opt)}</span>
      </button>`;
    }).join('');

    const stageBarHtml = hasStages
      ? `<div class="det-stage-bar">
           <span class="pill ${curStageIdx > 0 || isSolved ? 'pill-unit' : 'pill-hard'}">${curStageIdx > 0 || isSolved ? '✅' : '①'} 第一關：${escapeHtml(c.stages[0].title)}</span>
           <span class="pill ${isSolved ? 'pill-unit' : curStageIdx === 1 ? 'pill-hard' : 'pill-concept'}">${isSolved ? '✅' : '②'} 第二關：${escapeHtml(c.stages[1].title)}</span>
         </div>`
      : '';

    const stagePassHtml = (hasStages && !isSolved && curStageIdx === 1 && c.stages[0].passNote)
      ? `<div class="det-stage-pass">${escapeHtml(c.stages[0].passNote)}</div>` : '';

    let resultHtml = '';
    if (isSolved) {
      resultHtml = `
        <div class="det-solved-box">
          <div class="det-solved-title">${escapeHtml(c.badgeIcon)} ${escapeHtml(c.caseClosed)}</div>
          <div class="det-science-note">${escapeHtml(c.scienceNote)}</div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            <span class="det-badge-chip">🏅 獲得徽章：${escapeHtml(c.badgeName)}</span>
            <button type="button" class="btn btn-sm btn-primary" onclick="LucyRPG.backToCaseList()">📋 回到案件檔案牆</button>
          </div>
        </div>
      `;
    } else if (caseFeedback && caseFeedback.caseId === c.id && caseFeedback.stageIdx === curStageIdx && !caseFeedback.ok) {
      resultHtml = `<div class="det-hint-box">💡 <strong>推理小提醒（不扣破案券喔！）：</strong>${escapeHtml(activeQ.wrongHint)}</div>`;
    }

    container.innerHTML = `
      <div class="det-play-nav">
        <button type="button" class="btn btn-sm btn-ghost" onclick="LucyRPG.backToCaseList()">← 回到案件牆</button>
        <span class="pill pill-unit">${escapeHtml(c.caseNo)}・${escapeHtml(c.unit)}</span>
        ${!allOpen ? `<button type="button" class="btn btn-sm btn-outline" onclick="LucyRPG.revealAllClues('${c.id}')">⚡ 一次展開全部證物</button>` : '<span class="pill pill-concept">✅ 證物採集完成</span>'}
      </div>
      <h4 class="det-play-title">${escapeHtml(c.badgeIcon)} ${escapeHtml(c.title)}</h4>
      <div class="det-story-box">${escapeHtml(c.story)}</div>
      <div class="det-section-label">🔍 第一步：點擊採集現場 ${c.clues.length} 張證物（目前 ${openCount} / ${c.clues.length}${c.clues.length >= 4 ? '，小心假證詞！' : ''}）</div>
      <div class="det-clues-grid ${c.clues.length === 4 ? 'grid-2x2' : ''}">${cluesHtml}</div>
      ${stageBarHtml}
      ${stagePassHtml}
      <div class="det-section-label">🧠 第二步：${hasStages ? escapeHtml(activeQ.title) : '提出你的科學推理！'}${!allOpen ? `（先點開上方 ${c.clues.length} 張證物卡即可解鎖選項）` : ''}</div>
      <div class="det-question-text">${escapeHtml(activeQ.question)}</div>
      <div class="options-list">${optsHtml}</div>
      ${resultHtml}
    `;
  }

  function unlockCase(caseId, method) {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    const cObj = getAllCases().find((x) => x.id === caseId);
    if (!cObj) return;
    const cost = getCaseCost(cObj);
    const coinCost = cost * TICKET_PRICE;

    if (!rpg.unlockedCases.includes(caseId) && !rpg.solvedCases.includes(caseId)) {
      if (method === 'ticket') {
        if (rpg.tickets < cost) return;
        rpg.tickets -= cost;
      } else if (method === 'coins') {
        if (rpg.coins < coinCost) return;
        rpg.coins -= coinCost;
      } else {
        return;
      }
      rpg.unlockedCases.push(caseId);
      rpg.updatedAt = Date.now();
      if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();
    }
    openCase(caseId);
  }

  function openCase(caseId) {
    activeCaseId = caseId;
    if (!openedClues[caseId]) openedClues[caseId] = {};
    if (stageProgress[caseId] == null) stageProgress[caseId] = 0;
    caseFeedback = null;
    renderDetective();
  }

  function flipClue(caseId, idx) {
    if (!openedClues[caseId]) openedClues[caseId] = {};
    openedClues[caseId][idx] = true;
    renderDetective();
  }

  function revealAllClues(caseId) {
    const cObj = getAllCases().find((x) => x.id === caseId);
    if (!cObj) return;
    openedClues[caseId] = {};
    cObj.clues.forEach((_, i) => { openedClues[caseId][i] = true; });
    renderDetective();
  }

  function submitCaseGuess(caseId, pickedIdx) {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    const cObj = getAllCases().find((x) => x.id === caseId);
    if (!cObj || rpg.solvedCases.includes(caseId)) return;

    const hasStages = Array.isArray(cObj.stages) && cObj.stages.length > 0;
    const curStageIdx = hasStages ? (stageProgress[caseId] || 0) : 0;
    const activeQ = hasStages ? cObj.stages[curStageIdx] : cObj;

    if (pickedIdx === activeQ.answer) {
      if (hasStages && curStageIdx < cObj.stages.length - 1) {
        stageProgress[caseId] = curStageIdx + 1;
        caseFeedback = null;
        showToast('✅ 第一關破解成功！準備進行第二關終極推理！', 'win');
        renderDetective();
        return;
      }

      const beforeLv = getLevelInfo(rpg.xp).level;
      const xpGain = Number(cObj.rewardXp) || 60;
      const coinGain = Number(cObj.rewardCoins) || 50;
      rpg.solvedCases.push(caseId);
      if (!rpg.unlockedCases.includes(caseId)) rpg.unlockedCases.push(caseId);
      rpg.xp += xpGain;
      rpg.coins += coinGain;
      const newGear = syncAchievementGear(rpg);
      rpg.updatedAt = Date.now();
      if (getLevelInfo(rpg.xp).level > beforeLv) rpg.coins += 100;

      if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();
      if (window.App && typeof window.App.playFanfare === 'function') window.App.playFanfare();

      if (newGear.length > 0) {
        showToast(`🎁 破案成就解鎖！免費獲得隱藏神探裝備【${newGear.map((g) => g.name).join('、')}】！`, 'levelup');
      } else {
        showToast(`🕵️‍♀️ 破案成功！獲得【${cObj.badgeName}】＋${xpGain} EXP・🪙 +${coinGain} 金幣！`, 'levelup');
      }
      caseFeedback = { caseId, stageIdx: curStageIdx, picked: pickedIdx, ok: true };
    } else {
      caseFeedback = { caseId, stageIdx: curStageIdx, picked: pickedIdx, ok: false };
    }
    renderDetective();
  }

  function backToCaseList() {
    activeCaseId = null;
    caseFeedback = null;
    renderDetective();
  }

  function openDetective(caseId) {
    if (isFocusMode()) return;
    const modal = document.getElementById('detective-modal');
    if (!modal) return;
    activeCaseId = caseId || null;
    caseFeedback = null;
    renderDetective();
    modal.classList.remove('hidden');
  }

  function closeDetective() {
    const modal = document.getElementById('detective-modal');
    if (modal) modal.classList.add('hidden');
  }

  function init() {
    applyFocusMode();
    const modal = document.getElementById('rpg-modal');
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeShop(); });
    const detModal = document.getElementById('detective-modal');
    if (detModal) detModal.addEventListener('click', (e) => { if (e.target === detModal) closeDetective(); });
    const arenaModal = document.getElementById('arena-modal');
    if (arenaModal) arenaModal.addEventListener('click', (e) => { if (e.target === arenaModal) closeArena(); });
  }

  window.LucyRPG = {
    CATALOG,
    BOSS_ROSTER,
    ACHIEVEMENT_GEAR,
    STAR_COSTS,
    TICKET_PRICE,
    init,
    isFocusMode,
    setFocusMode,
    toggleFocusMode,
    applyFocusMode,
    ensureRpgState,
    getLevelInfo,
    getDetectiveRank,
    getStarLevel,
    computeHeroStats,
    renderAvatarSvg,
    renderHomeBar,
    awardQuestion,
    awardSessionBonus,
    openShop,
    closeShop,
    setShopTab,
    buyOrEquip,
    upgradeItem,
    openArena,
    closeArena,
    startBossBattle,
    arenaAction,
    exitBossFight,
    openDetective,
    closeDetective,
    unlockCase,
    openCase,
    flipClue,
    revealAllClues,
    submitCaseGuess,
    backToCaseList,
    showToast
  };
})();
