/**
 * Lucy 115上 期末考互動測驗系統 v5.2 — 冒險者 RPG 打怪升級 ＆ 🕵️‍♀️ 科學偵探事務所
 * - 純前端離線 SVG 紙娃娃角色（即時穿戴衣服、頭飾、武器、伴行神獸如 🐍 翡翠小靈蛇，以及破案限定神探裝！）
 * - 雙軌動機循環：考 >=90 分（5題以上）送 1 張 🔎 破案券、錯題畢業滿 3 題送 1 張破案券、也可用 80 金幣買券保底；
 *   整場「零搶快錯題（<15秒）」再加送 🔍 細心獎金幣，獎勵細心不搶快！
 * - 自動追溯既有作答紀錄發放經驗值、金幣與 2 張老玩家歡迎破案券（一次性）。
 */
(function () {
  const TICKET_PRICE = 80;

  const CATALOG = {
    outfit: [
      { id: 'outfit_novice', name: '見習勇者服', price: 0, desc: '乾淨清爽的藍白冒險服', color: '#3B82F6', trim: '#93C5FD', cape: '' },
      { id: 'outfit_star', name: '星空法師袍', price: 120, desc: '點綴金星的深藍魔法袍', color: '#4338CA', trim: '#FDE047', cape: '#312E81' },
      { id: 'outfit_sakura', name: '粉紅櫻花洋裝', price: 200, desc: '夢幻粉色荷葉邊冒險裝', color: '#EC4899', trim: '#FBCFE8', cape: '#F472B6' },
      { id: 'outfit_knight', name: '黃金聖騎士甲', price: 350, desc: '閃亮金甲＋紅披風，專剋數學魔王', color: '#D97706', trim: '#FEF08A', cape: '#DC2626' },
      { id: 'outfit_nebula', name: '彩虹星雲斗篷', price: 500, desc: '紫藍漸層星雲斗篷，智慧＋100', color: '#7C3AED', trim: '#38BDF8', cape: '#6D28D9' },
      { id: 'outfit_phoenix', name: '傳說鳳凰戰袍', price: 800, desc: '炙熱紅金傳說戰袍，滿分必勝！', color: '#DC2626', trim: '#FACC15', cape: '#EA580C' },
      { id: 'outfit_detective', name: '🕵️‍♀️ 科學偵探斗篷', price: 0, achievementCases: 6, desc: '【隱藏限定】偵探所破滿 6 案免費解鎖！格紋神探披風！', color: '#92400E', trim: '#FDE68A', cape: '#78350F' }
    ],
    hat: [
      { id: 'hat_none', name: '俐落原髮型', price: 0, desc: '清爽好心情！' },
      { id: 'hat_ribbon', name: '粉紅蝴蝶結', price: 80, desc: '可愛活力滿分蝴蝶結' },
      { id: 'hat_wizard', name: '星月魔法帽', price: 180, desc: '戴上它腦筋轉超快！' },
      { id: 'hat_crown', name: '閃亮小皇冠', price: 320, desc: '學霸專屬黃金小皇冠' },
      { id: 'hat_cat', name: '夢幻貓耳耳機', price: 420, desc: '聽 ESL 英文聽力超清晰！' },
      { id: 'hat_halo', name: '守護天使光環', price: 650, desc: '專防粗心手滑的黃金光環' },
      { id: 'hat_detective', name: '🎩 傳說神探帽', price: 0, achievementCases: 10, desc: '【隱藏限定】偵探所全破 10 案免費解鎖！終極神探榮耀！' }
    ],
    weapon: [
      { id: 'wp_pencil', name: '巨無霸鉛筆杖', price: 0, desc: '考試必備基本神器' },
      { id: 'wp_starwand', name: '星星魔法棒', price: 150, desc: '一揮秒殺簡單題！' },
      { id: 'wp_book', name: '水晶百科魔典', price: 260, desc: '自然社會全部收進書裡' },
      { id: 'wp_sword', name: '雷電勇者光劍', price: 400, desc: '專斬分數借位大魔王！' },
      { id: 'wp_shield', name: '黃金滿分聖盾', price: 550, desc: '彈開一切審題陷阱！' },
      { id: 'wp_rainbow', name: '傳說彩虹羽翼杖', price: 850, desc: '五科制霸終極神器！' },
      { id: 'wp_magnifier', name: '🔍 神探放大鏡', price: 0, achievementCases: 3, desc: '【隱藏限定】偵探所破滿 3 案免費解鎖！專照出題目陷阱！' }
    ],
    pet: [
      { id: 'pet_none', name: '獨自探險', price: 0, desc: '還沒有領養神獸夥伴' },
      { id: 'pet_cat', name: '🐱 奶油小貓', price: 150, desc: '陪你安靜讀長文閱讀的暖心夥伴' },
      { id: 'pet_shiba', name: '🐶 柴犬小隊長', price: 220, desc: '永遠幫你加油打氣的忠誠夥伴' },
      { id: 'pet_snake', name: '🐍 翡翠小靈蛇', price: 300, desc: '超萌大眼翠玉小靈蛇！聰明機靈最會抓粗心蟲！' },
      { id: 'pet_fox', name: '🦊 九尾火狐', price: 480, desc: '靈巧火狐，連對 3 題火力全開！' },
      { id: 'pet_dragon', name: '🐉 彩虹小飛龍', price: 750, desc: '傳說級學霸守護神龍！' }
    ]
  };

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
    { min: 10, title: '👑 傳說全破大偵探' },
    { min: 6, title: '🥇 金章科學神探' },
    { min: 3, title: '🥈 銀章科學神探' },
    { min: 1, title: '🕵️‍♀️ 見習科學偵探' },
    { min: 0, title: '🔎 實習小偵探' }
  ];

  const WIN_LINES = [
    '⚔️ 漂亮一擊！成功擊退題目怪獸！',
    '✨ 精準命中弱點！你的解題魔法越來越強了！',
    '💥 暴擊破防！離滿分勇者王又更近一步！',
    '🌟 太神啦！這題怪獸完全擋不住你！',
    '🎯 穩穩拿下！大腦經驗值持續飆升中！'
  ];

  const COMBO_LINES = [
    '🔥 連擊充能！怪獸開始發抖了！',
    '⚡ 無敵連斬！今天的 Lucy 手感超火燙！',
    '👑 學霸連勝光環發動！金幣加倍掉出來啦！'
  ];

  const SHIELD_LINES = [
    '🛡️ 魔法護盾擋下這次攻擊！看懂解析＝找到怪獸弱點，下次一招秒殺它！',
    '💪 勇者都會遇到強敵！現在把解析看懂，段考當天它就傷不到你！',
    '🌱 沒關係，你還是拿到了勇氣經驗值！記住這個陷阱就是升級的祕訣！',
    '🔍 抓到一隻隱藏大怪獸了！看懂為什麼錯，你的防禦力立刻＋10！'
  ];

  let activeTab = 'pet';
  let toastTimer = null;
  let activeCaseId = null;
  let openedClues = {};
  let caseFeedback = null;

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
      coins: correctApprox * 8 + graduated * 25 + highExams * 60 + 100,
      starterTickets: 2 // Welcome gift: 2 free tickets so Lucy can crack Cases #01 & #02 today, 1 away from Magnifier!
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
        tickets: retro.starterTickets,
        unlockedCases: [],
        solvedCases: [],
        casesBonusAwarded: true,
        graduatedProgress: 0,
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
      syncAchievementGear(r);
      r.updatedAt = Number(r.updatedAt) || Date.now();
    }
    return progress.rpg;
  }

  function findItem(cat, id) {
    const list = CATALOG[cat] || [];
    return list.find((x) => x.id === id) || list[0];
  }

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

  function showToast(msg, tone) {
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
          bannerText = `🏆 收服 3 隻錯題大魔王！免費獲贈 +1 張 🔎 偵探破案券（+${xpGain} EXP・+${coinGain} 金幣）！`;
          showToast('🔎 連克 3 題錯題畢業！免費獲得 +1 張科學偵探破案券！', 'levelup');
        } else {
          bannerText = `🏆 成功收服錯題大怪獸！+${xpGain} EXP・+${coinGain} 金幣（再畢業 ${3 - rpg.graduatedProgress} 題送偵探券！）`;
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
      showToast(`🎉 LEVEL UP！升級成 Lv.${afterInfo.level}【${afterInfo.title}】！獲得 +${bonusCoins} 金幣大紅包！`, 'levelup');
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
    const beforeLv = getLevelInfo(rpg.xp).level;

    let xpGain = 30, coinGain = 25, rank = '🛡️ 冒險完成';
    let ticketGain = 0;
    let carefulBonus = 0;
    let specialNote = '';

    if (score === 100) { xpGain = 120; coinGain = 100; rank = '👑 SSS 滿分大滿貫！'; }
    else if (score >= 90) { xpGain = 80; coinGain = 65; rank = '🌟 S 級神勇通關！'; }
    else if (score >= 80) { xpGain = 55; coinGain = 45; rank = '⚔️ A 級高分過關！'; }
    if (o.isMockExam) { xpGain += 40; coinGain += 35; }

    // Dual-track Detective Ticket: >= 90 score on 5+ Qs earns 1 free ticket!
    if (total >= 5 && score >= 90) {
      ticketGain = 1;
      rpg.tickets += 1;
    }

    // Careful (Zero Rush-Wrong <15s) Bonus!
    if (total >= 5 && rushWrongs === 0) {
      carefulBonus = 25;
      coinGain += carefulBonus;
      if (score === 100) {
        coinGain += 50;
        carefulBonus += 50;
        specialNote = '🐍 翡翠小靈蛇大喊：「滿分又零搶快粗心！額外加碼 +75 金幣！」';
      } else {
        specialNote = '🔍 細心審題獎：整場零搶快粗心，額外獲得 +25 金幣！';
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
      showToast(`🎉 LEVEL UP！升級成 Lv.${afterInfo.level}【${afterInfo.title}】！額外獲得 +100 金幣！`, 'levelup');
    } else if (ticketGain > 0) {
      showToast('🔎 高分過關獎勵！獲得 +1 張「科學偵探破案券」，快去偵探所破案吧！', 'levelup');
    }

    return { xpGain, coinGain, ticketGain, carefulBonus, specialNote, rank, leveledUp, levelInfo: afterInfo };
  }

  function renderHomeBar(progress) {
    const card = document.getElementById('rpg-hero-card');
    if (!card) return;
    const rpg = ensureRpgState(progress);
    if (!rpg) return;
    const info = getLevelInfo(rpg.xp);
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
    if (tkHome) tkHome.textContent = `🔎 ${rpg.tickets} 張破案券`;
    const expTxt = document.getElementById('rpg-exp-text');
    if (expTxt) expTxt.textContent = `EXP ${info.inLevelXp} / ${info.nextNeedXp}（再 ${info.nextNeedXp - info.inLevelXp} 升級）`;
    const expFill = document.getElementById('rpg-exp-fill');
    if (expFill) expFill.style.width = `${info.pct}%`;
    const petBadge = document.getElementById('rpg-pet-label');
    if (petBadge) {
      const nextGear = ACHIEVEMENT_GEAR.find((g) => solvedCount < g.cases);
      const gearHint = nextGear ? ` ｜ 再破 ${nextGear.cases - solvedCount} 案免費拿「${nextGear.name}」` : ' ｜ 👑 科學偵探全破制霸！';
      petBadge.textContent = petObj.id === 'pet_none'
        ? `🐾 快去商店挑小神獸（有超萌 🐍 翡翠小靈蛇）${gearHint}`
        : `伴行：${petObj.name} ｜ 打倒 ${rpg.monstersDefeated} 怪獸${gearHint}`;
    }

    const navCoins = document.getElementById('btn-rpg-shop');
    if (navCoins) navCoins.textContent = `🎒 商店 🪙${rpg.coins}`;
    const navDet = document.getElementById('btn-detective');
    if (navDet) navDet.textContent = `🔎 偵探 x${rpg.tickets}`;
    const homeDetBtn = document.getElementById('btn-home-detective');
    if (homeDetBtn) homeDetBtn.textContent = `🕵️‍♀️ 偵探所（🔎x${rpg.tickets}・${solvedCount}/${totalCases}）`;
  }

  function renderShop() {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    const info = getLevelInfo(rpg.xp);
    const solvedCount = rpg.solvedCases.length;

    const preview = document.getElementById('rpg-shop-preview');
    if (preview) preview.innerHTML = renderAvatarSvg(rpg, 140);
    const meta = document.getElementById('rpg-shop-meta');
    if (meta) {
      meta.innerHTML = `<strong>Lv.${info.level} ${escapeHtml(info.title)}</strong><div class="rpg-shop-coins">🪙 目前擁有：${rpg.coins} 金幣 ｜ 🔎 破案券：${rpg.tickets} 張</div><div class="muted">答對題目、細心不搶快、破偵探案都會賺金幣＆免費解鎖隱藏神探裝！</div>`;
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

      const div = document.createElement('div');
      div.className = 'rpg-item-card' + (equipped ? ' equipped' : owned ? ' owned' : isAchievementLocked ? ' locked-secret' : '');

      let btnLabel = equipped ? '✅ 穿戴中' : owned ? '👕 換上這個' : `🪙 ${item.price} 購買`;
      let btnCls = equipped ? 'btn btn-sm btn-ghost' : owned ? 'btn btn-sm btn-primary' : (canBuy ? 'btn btn-sm btn-gold' : 'btn btn-sm btn-outline');
      if (isAchievementLocked) {
        btnLabel = `🔒 破滿 ${item.achievementCases} 案免費解鎖（目前 ${solvedCount}/${item.achievementCases}）`;
        btnCls = 'btn btn-sm btn-outline';
      }

      div.innerHTML = `
        <div class="rpg-item-name">${escapeHtml(item.name)}</div>
        <div class="muted" style="font-size:0.82rem;margin:4px 0 10px;">${escapeHtml(item.desc)}</div>
        <button type="button" class="${btnCls}" ${equipped || (!owned && !canBuy) ? 'disabled' : ''}>${btnLabel}</button>
      `;
      const btn = div.querySelector('button');
      if (btn && !btn.disabled) {
        btn.onclick = () => buyOrEquip(activeTab, item.id);
      }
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
      if (item.achievementCases) return; // Cannot buy achievement-only gear
      if (rpg.coins < item.price) return;
      rpg.coins -= item.price;
      rpg.owned.push(item.id);
      showToast(`🛍️ 購買成功！獲得「${item.name}」並立刻裝備上啦！`, 'levelup');
    } else {
      showToast(`✨ 已換上「${item.name}」！`, 'win');
    }
    rpg.equipped[cat] = item.id;
    rpg.updatedAt = Date.now();
    if (window.App && typeof window.App.saveAndRefreshRpg === 'function') {
      window.App.saveAndRefreshRpg();
    }
    renderShop();
  }

  function openShop(cat) {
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

  // ================= 🕵️‍♀️ SCIENCE DETECTIVE AGENCY =================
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
        ? `🎯 再破 <strong>${nextGear.cases - solvedCount} 案</strong>即可免費領取限定裝備「${escapeHtml(nextGear.name)}」！`
        : '👑 恭喜全破 10 宗奇案！全部限定神探裝備皆已收入衣櫃！';
      statusEl.innerHTML = `
        <div class="det-stat-top">
          <span class="rpg-lv-pill">${escapeHtml(rankTitle)}</span>
          <span class="det-ticket-pill">🔎 破案券：${rpg.tickets} 張</span>
          <span class="rpg-coin-pill">🪙 ${rpg.coins} 金幣</span>
          <span class="pill pill-unit">已破案 ${solvedCount} / ${cases.length}</span>
        </div>
        <div class="muted" style="margin-top:6px;">${nextTip}（考 ≥90 分或錯題畢業 3 題送免費券，也可花 🪙 ${TICKET_PRICE} 金幣直接解鎖！）</div>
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
    // Earned badges showcase strip
    const earned = cases.filter((c) => rpg.solvedCases.includes(c.id));
    if (earned.length > 0) {
      const shelf = document.createElement('div');
      shelf.className = 'det-badge-shelf';
      shelf.innerHTML = `<span class="det-shelf-label">🏅 已收藏偵探徽章：</span>` +
        earned.map((c) => `<span class="det-badge-chip">${escapeHtml(c.badgeIcon)} ${escapeHtml(c.badgeName)}</span>`).join('');
      container.appendChild(shelf);
    }

    const grid = document.createElement('div');
    grid.className = 'det-case-grid';
    cases.forEach((c) => {
      const isSolved = rpg.solvedCases.includes(c.id);
      const isUnlocked = isSolved || rpg.unlockedCases.includes(c.id);
      const starStr = '★'.repeat(c.stars) + '☆'.repeat(Math.max(0, 3 - c.stars));
      const card = document.createElement('div');
      card.className = 'det-case-card' + (isSolved ? ' is-solved' : isUnlocked ? ' is-open' : ' is-locked');

      let actionHtml = '';
      if (isSolved) {
        actionHtml = `<button type="button" class="btn btn-sm btn-outline" onclick="LucyRPG.openCase('${c.id}')">✅ 已破案・回顧真相</button>`;
      } else if (isUnlocked) {
        actionHtml = `<button type="button" class="btn btn-sm btn-primary" onclick="LucyRPG.openCase('${c.id}')">🔍 繼續調查破案</button>`;
      } else if (rpg.tickets >= 1) {
        actionHtml = `<button type="button" class="btn btn-sm btn-gold" onclick="LucyRPG.unlockCase('${c.id}','ticket')">🔎 用 1 張破案券接案</button>`;
      } else if (rpg.coins >= TICKET_PRICE) {
        actionHtml = `<button type="button" class="btn btn-sm btn-accent" onclick="LucyRPG.unlockCase('${c.id}','coins')">🪙 花 ${TICKET_PRICE} 金幣接案</button>`;
      } else {
        actionHtml = `<button type="button" class="btn btn-sm btn-outline" disabled>🔒 需 1 張券或 ${TICKET_PRICE} 金幣</button>`;
      }

      card.innerHTML = `
        <div class="det-case-top">
          <span class="pill ${c.tag === '課內神探' ? 'pill-unit' : 'pill-concept'}">${escapeHtml(c.caseNo)}・${escapeHtml(c.tag)}</span>
          <span class="det-stars">${starStr}</span>
        </div>
        <div class="det-case-title">${escapeHtml(c.badgeIcon)} ${escapeHtml(c.title)}</div>
        <div class="muted" style="font-size:0.82rem;margin:4px 0 10px;">${escapeHtml(c.unit)}${isSolved ? ` ｜ 🏅 ${escapeHtml(c.badgeName)}` : ''}</div>
        <div>${actionHtml}</div>
      `;
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  function renderDetectivePlay(container, rpg, c) {
    const isSolved = rpg.solvedCases.includes(c.id);
    const openSet = openedClues[c.id] || {};
    const openCount = isSolved ? c.clues.length : Object.keys(openSet).filter((k) => openSet[k]).length;
    const allOpen = openCount >= c.clues.length;

    const cluesHtml = c.clues.map((cl, i) => {
      const shown = isSolved || Boolean(openSet[i]);
      return `
        <button type="button" class="det-clue-card ${shown ? 'is-open' : ''}" onclick="LucyRPG.flipClue('${c.id}', ${i})">
          <div class="det-clue-head">
            <span>${escapeHtml(cl.icon)} ${escapeHtml(cl.title)}</span>
            <span class="det-clue-state">${shown ? '✅ 已採證' : '👆 點擊調查'}</span>
          </div>
          <div class="det-clue-body">${shown ? escapeHtml(cl.text) : '點一下翻開現場證物，尋找關鍵科學線索！'}</div>
        </button>
      `;
    }).join('');

    const keys = ['A', 'B', 'C', 'D'];
    const optsHtml = c.options.map((opt, idx) => {
      let cls = 'option-btn det-opt-btn';
      if (isSolved && idx === c.answer) cls += ' correct';
      else if (caseFeedback && caseFeedback.caseId === c.id && caseFeedback.picked === idx && !caseFeedback.ok) cls += ' wrong';
      return `<button type="button" class="${cls}" ${isSolved || !allOpen ? 'disabled' : ''} onclick="LucyRPG.submitCaseGuess('${c.id}', ${idx})">
        <span class="opt-key">${keys[idx]}</span><span>${escapeHtml(opt)}</span>
      </button>`;
    }).join('');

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
    } else if (caseFeedback && caseFeedback.caseId === c.id && !caseFeedback.ok) {
      resultHtml = `<div class="det-hint-box">💡 <strong>推理小提醒（不扣破案券喔！）：</strong>${escapeHtml(c.wrongHint)}</div>`;
    }

    container.innerHTML = `
      <div class="det-play-nav">
        <button type="button" class="btn btn-sm btn-ghost" onclick="LucyRPG.backToCaseList()">← 回到案件牆</button>
        <span class="pill pill-unit">${escapeHtml(c.caseNo)}・${escapeHtml(c.unit)}</span>
        ${!allOpen ? `<button type="button" class="btn btn-sm btn-outline" onclick="LucyRPG.revealAllClues('${c.id}')">⚡ 一次展開 3 張證物</button>` : '<span class="pill pill-concept">✅ 證物採集完成</span>'}
      </div>
      <h4 class="det-play-title">${escapeHtml(c.badgeIcon)} ${escapeHtml(c.title)}</h4>
      <div class="det-story-box">${escapeHtml(c.story)}</div>
      <div class="det-section-label">🔍 第一步：點擊採集現場 3 張關鍵證物（目前 ${openCount} / ${c.clues.length}）</div>
      <div class="det-clues-grid">${cluesHtml}</div>
      <div class="det-section-label">🧠 第二步：提出你的科學推理！${!allOpen ? '（先點開上方 3 張證物卡即可解鎖選項）' : ''}</div>
      <div class="det-question-text">${escapeHtml(c.question)}</div>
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

    if (!rpg.unlockedCases.includes(caseId) && !rpg.solvedCases.includes(caseId)) {
      if (method === 'ticket') {
        if (rpg.tickets < 1) return;
        rpg.tickets -= 1;
      } else if (method === 'coins') {
        if (rpg.coins < TICKET_PRICE) return;
        rpg.coins -= TICKET_PRICE;
      } else {
        return;
      }
      rpg.unlockedCases.push(caseId);
      rpg.updatedAt = Date.now();
      if (window.App && typeof window.App.saveAndRefreshRpg === 'function') {
        window.App.saveAndRefreshRpg();
      }
    }
    openCase(caseId);
  }

  function openCase(caseId) {
    activeCaseId = caseId;
    if (!openedClues[caseId]) openedClues[caseId] = {};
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

    if (pickedIdx === cObj.answer) {
      const beforeLv = getLevelInfo(rpg.xp).level;
      rpg.solvedCases.push(caseId);
      if (!rpg.unlockedCases.includes(caseId)) rpg.unlockedCases.push(caseId);
      rpg.xp += 60;
      rpg.coins += 50;
      const newGear = syncAchievementGear(rpg);
      rpg.updatedAt = Date.now();

      const afterInfo = getLevelInfo(rpg.xp);
      if (afterInfo.level > beforeLv) {
        rpg.coins += 100;
      }

      if (window.App && typeof window.App.saveAndRefreshRpg === 'function') {
        window.App.saveAndRefreshRpg();
      }
      if (window.App && typeof window.App.playFanfare === 'function') {
        window.App.playFanfare();
      }

      if (newGear.length > 0) {
        showToast(`🎁 破案成就解鎖！免費獲得隱藏限定裝備【${newGear.map((g) => g.name).join('、')}】，快去商店試穿！`, 'levelup');
      } else {
        showToast(`🕵️‍♀️ 破案成功！獲得【${cObj.badgeName}】＋60 EXP・🪙 +50 金幣！`, 'levelup');
      }
      caseFeedback = { caseId, picked: pickedIdx, ok: true };
    } else {
      caseFeedback = { caseId, picked: pickedIdx, ok: false };
    }
    renderDetective();
  }

  function backToCaseList() {
    activeCaseId = null;
    caseFeedback = null;
    renderDetective();
  }

  function openDetective(caseId) {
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
    const modal = document.getElementById('rpg-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeShop();
      });
    }
    const detModal = document.getElementById('detective-modal');
    if (detModal) {
      detModal.addEventListener('click', (e) => {
        if (e.target === detModal) closeDetective();
      });
    }
  }

  window.LucyRPG = {
    CATALOG,
    ACHIEVEMENT_GEAR,
    TICKET_PRICE,
    init,
    ensureRpgState,
    getLevelInfo,
    getDetectiveRank,
    renderAvatarSvg,
    renderHomeBar,
    awardQuestion,
    awardSessionBonus,
    openShop,
    closeShop,
    setShopTab,
    buyOrEquip,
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
