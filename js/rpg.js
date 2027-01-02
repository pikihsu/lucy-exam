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
  const NON_UPGRADABLE_IDS = new Set(['hat_none', 'pet_none', 'bg_meadow']);
  const FOCUS_STORAGE_KEY = 'lucy_exam_1151_focus_v1';
  const DAILY_CLAIM_KEEP_DAYS = 14;

  const DAILY_QUESTS = [
    { id: 'dq_20', title: '📝 寫滿 20 題', shortLabel: '今日作答滿 20 題', coins: 150, bossTickets: 1, tickets: 0, itemDrop: 'potion_ult', rewardText: '🪙150＋⚔️1＋🧪藥水' },
    { id: 'dq_perfect', title: '💯 拿 1 次 100 分', shortLabel: '今日任一場(≥5題)拿 100 分', coins: 250, bossTickets: 0, tickets: 1, itemDrop: 'candy_crit', rewardText: '🪙250＋🔎1＋🍀糖果' },
    { id: 'dq_big20', title: '🏆 20 題高分卷', shortLabel: '今日單場 ≥20 題且 ≥85 分', coins: 300, bossTickets: 1, tickets: 0, itemDrop: 'charm_shield', rewardText: '🪙300＋⚔️1＋🛡️護符' },
    { id: 'dq_master', title: '🔥 錯題畢業／40題', shortLabel: '今日錯題 2 畢業或滿 40 題', coins: 250, bossTickets: 0, tickets: 1, dailyBox: true, rewardText: '🎁 每日盲盒裝＋🪙250＋🔎1' },
    { id: 'dq_high3', title: '🌟 3 場 ≥90 分', shortLabel: '今日完成 3 場 ≥90 分(≥5題)', coins: 300, bossTickets: 1, tickets: 0, itemDrop: 'potion_ult', rewardText: '🪙300＋⚔️1＋🧪藥水' },
    { id: 'dq_sprint', title: '🚀 60 題／完 4 項', shortLabel: '今日 60 題或達標 4 項任務', coins: 400, bossTickets: 1, tickets: 1, dailyBox: true, rewardText: '🎁 每日盲盒裝＋⚔️1＋🔎1' }
  ];

  const BATTLE_ITEMS = {
    potion_ult: { id: 'potion_ult', icon: '🧪', name: '必殺加倍藥水', short: '下發必殺 ×1.5', desc: '打魔王時喝下，下一次神獸必殺傷害 ×1.5 倍！' },
    charm_shield: { id: 'charm_shield', icon: '🛡️', name: '無敵守護符', short: '減傷90%＋回血25%', desc: '打魔王時發動，立即回血 25% 且本回合魔王傷害減免 90%！' },
    candy_crit: { id: 'candy_crit', icon: '🍀', name: '幸運必暴糖果', short: '2回合必暴擊', desc: '打魔王時吃下，接下來 2 回合 100% 必觸發超級暴擊！' }
  };

  const DAILY_BOX_POOL = [
    { cat: 'hat', id: 'hat_strawberry', name: '🍓 草莓奶油髮箍' },
    { cat: 'weapon', id: 'wp_lollipop', name: '🍭 彩虹棒棒糖魔杖' },
    { cat: 'outfit', id: 'outfit_cloud', name: '☁️ 雲朵棉花糖魔法衣' },
    { cat: 'bg', id: 'bg_rainbow_sky', name: '🌈 彩虹奇蹟天空橋' },
    { cat: 'hat', id: 'hat_shooting_star', name: '⭐ 流星雙翼耳罩' }
  ];

  const MILESTONE_PRIZES = [
    { id: 'ms_first100', title: '💯 滿分小天才', condText: '任一場 ≥5 題測驗拿到 100 分', cat: 'weapon', gearId: 'wp_trophy_wand', gearName: '🏆 滿分榮耀獎盃杖', target: 1 },
    { id: 'ms_big20_90', title: '🌟 20 題高分神手', condText: '單場 ≥20 題測驗考到 ≥90 分', cat: 'hat', gearId: 'hat_star_tiara', gearName: '🌟 星鑽滿分皇冠', target: 1 },
    { id: 'ms_triple100', title: '💯💯 滿分三冠王', condText: '累計拿到 3 次 ≥5 題 100 分', cat: 'pet', gearId: 'pet_gold_chick', gearName: '🐥 黃金滿分小鳳凰', target: 3 },
    { id: 'ms_grad10', title: '🔥 錯題終結者', condText: '累計克服畢業 10 題錯題', cat: 'outfit', gearId: 'outfit_flame_cape', gearName: '🔥 錯題終結者披風', target: 10 }
  ];

  const CATALOG = {
    outfit: [
      { id: 'outfit_novice', name: '見習勇者服', price: 0, def: 8, hp: 20, desc: '乾淨清爽的藍白冒險服', color: '#3B82F6', trim: '#93C5FD', cape: '' },
      { id: 'outfit_star', name: '星空法師袍', price: 120, def: 15, hp: 40, desc: '點綴金星的深藍魔法袍', color: '#4338CA', trim: '#FDE047', cape: '#312E81' },
      { id: 'outfit_sakura', name: '粉紅櫻花洋裝', price: 200, def: 20, hp: 55, desc: '夢幻粉色荷葉邊冒險裝', color: '#EC4899', trim: '#FBCFE8', cape: '#F472B6' },
      { id: 'outfit_sailor', name: '🌸 蝴蝶結水手服', price: 280, def: 24, hp: 65, desc: '青春學院風海軍藍水手服＋粉紅大蝴蝶結', color: '#1D4ED8', trim: '#F472B6', cape: '#DBEAFE' },
      { id: 'outfit_knight', name: '黃金聖騎士甲', price: 350, def: 28, hp: 75, desc: '閃亮金甲＋紅披風，專剋數學魔王', color: '#D97706', trim: '#FEF08A', cape: '#DC2626' },
      { id: 'outfit_nebula', name: '彩虹星雲斗篷', price: 500, def: 35, hp: 95, desc: '紫藍漸層星雲斗篷，智慧＋100', color: '#7C3AED', trim: '#38BDF8', cape: '#6D28D9' },
      { id: 'outfit_labcoat', name: '🧪 小小科學家白袍', price: 620, def: 40, hp: 110, desc: '專業潔白實驗袍＋口袋彩光試管，自然滿分必備！', color: '#F8FAFC', trim: '#06B6D4', cape: '#E0F2FE' },
      { id: 'outfit_phoenix', name: '傳說鳳凰戰袍', price: 800, def: 46, hp: 125, desc: '炙熱紅金傳說戰袍，滿分必勝！', color: '#DC2626', trim: '#FACC15', cape: '#EA580C' },
      { id: 'outfit_mermaid', name: '🧜‍♀️ 海洋人魚禮服', price: 1350, def: 56, hp: 160, desc: '閃耀貝殼與人魚光澤的夢幻深海星光禮服！', color: '#0D9488', trim: '#67E8F9', cape: '#A78BFA' },
      { id: 'outfit_detective', name: '🕵️‍♀️ 科學偵探斗篷', price: 0, def: 42, hp: 115, achievementCases: 6, desc: '【隱藏限定】偵探所破滿 6 案免費解鎖！格紋神探披風！', color: '#92400E', trim: '#FDE68A', cape: '#78350F' },
      { id: 'outfit_cloud', name: '☁️ 雲朵棉花糖魔法衣', price: 0, prizeOnly: true, prizeHint: '每日寶箱盲盒限定', def: 34, hp: 95, desc: '【每日寶箱限定】軟綿綿粉藍雲朵洋裝，每天達標開箱免費抽！', color: '#E0F2FE', trim: '#F9A8D4', cape: '#BAE6FD' },
      { id: 'outfit_flame_cape', name: '🔥 錯題終結者披風', price: 0, prizeOnly: true, prizeHint: '累計克服 10 題錯題獎品', def: 44, hp: 125, desc: '【破關懸賞限定】累計讓 10 題錯題真正畢業免費獲得！燃燒弱點的紅金披風！', color: '#B91C1C', trim: '#FDE047', cape: '#EA580C' },
      { id: 'outfit_phantom_cloak', name: '🧣 幻影星紗斗篷', price: 0, prizeOnly: true, prizeHint: '擊敗 Boss #4 首殺掉落', def: 48, hp: 135, desc: '【魔王首殺限定】擊敗「素養迷宮幻影」直接爆出！星紗紫紅幻影披風！', color: '#9D174D', trim: '#FDE047', cape: '#6D28D9' },
      { id: 'outfit_celestial', name: '🌌 蒼穹星神聖衣', price: 2200, mythic: true, def: 68, hp: 200, desc: '【傳說神裝】星辰織就的神聖戰衣，超高防禦與生命加成！', color: '#1D4ED8', trim: '#FDE047', cape: '#4338CA' },
      { id: 'outfit_genesis_armor', name: '👑 創世滿分金龍聖鎧', price: 0, prizeOnly: true, prizeHint: '擊敗 Boss #7 終極首殺掉落', def: 76, hp: 230, desc: '【終極魔王限定】擊敗「滿分無雙創世神龍」爆出的至高黃金聖鎧！', color: '#D97706', trim: '#FEF08A', cape: '#7C3AED' }
    ],
    hat: [
      { id: 'hat_none', name: '俐落原髮型', price: 0, crit: 0, hp: 0, desc: '清爽好心情！' },
      { id: 'hat_ribbon', name: '粉紅蝴蝶結', price: 80, crit: 6, hp: 15, desc: '可愛活力滿分蝴蝶結' },
      { id: 'hat_beret', name: '🎨 畫家貝雷帽', price: 140, crit: 8, hp: 20, desc: '法式莓紅貝雷帽配金星別針，文藝氣質滿分' },
      { id: 'hat_wizard', name: '星月魔法帽', price: 180, crit: 10, hp: 25, desc: '戴上它腦筋轉超快！' },
      { id: 'hat_starclip', name: '🎀 星空雙星髮夾', price: 260, crit: 12, hp: 32, desc: '金星與天藍星雙色閃亮髮夾，點亮解題靈感！' },
      { id: 'hat_crown', name: '閃亮小皇冠', price: 320, crit: 14, hp: 40, desc: '學霸專屬黃金小皇冠' },
      { id: 'hat_cat', name: '夢幻貓耳耳機', price: 420, crit: 17, hp: 50, desc: '聽 ESL 英文聽力超清晰！' },
      { id: 'hat_halo', name: '守護天使光環', price: 650, crit: 22, hp: 70, desc: '專防粗心手滑的黃金光環' },
      { id: 'hat_butterfly', name: '🦋 精靈羽翼頭飾', price: 920, crit: 27, hp: 92, desc: '幻彩蝴蝶雙翼與星鑽髮冠，輕盈優雅又高暴擊！' },
      { id: 'hat_detective', name: '🎩 傳說神探帽', price: 0, crit: 25, hp: 85, achievementCases: 10, desc: '【隱藏限定】偵探所破滿 10 案免費解鎖！終極神探榮耀！' },
      { id: 'hat_strawberry', name: '🍓 草莓奶油髮箍', price: 0, prizeOnly: true, prizeHint: '每日寶箱盲盒限定', crit: 11, hp: 35, desc: '【每日寶箱限定】香甜可愛的雙草莓奶油髮箍，每天開箱免費抽！' },
      { id: 'hat_slime_crown', name: '👑 果凍王冠', price: 0, prizeOnly: true, prizeHint: '擊敗 Boss #1 首殺掉落', crit: 14, hp: 45, desc: '【魔王首殺限定】擊敗「粗心史萊姆王」免費爆出！Q 彈翠綠果凍小王冠！' },
      { id: 'hat_shooting_star', name: '⭐ 流星雙翼耳罩', price: 0, prizeOnly: true, prizeHint: '每日寶箱盲盒限定', crit: 18, hp: 55, desc: '【每日寶箱限定】閃耀金星的毛絨流星耳罩，專心解題必備！' },
      { id: 'hat_star_tiara', name: '🌟 星鑽滿分皇冠', price: 0, prizeOnly: true, prizeHint: '單場 ≥20 題達 ≥90 分獎品', crit: 20, hp: 65, desc: '【高分懸賞限定】單場 20 題以上測驗考到 ≥90 分免費領取！' },
      { id: 'hat_valkyrie', name: '👑 輝耀女武神冠', price: 1600, mythic: true, crit: 32, hp: 120, desc: '【傳說神裝】金羽冠冕，大幅提升暴擊率與生命上限！' }
    ],
    weapon: [
      { id: 'wp_pencil', name: '巨無霸鉛筆杖', price: 0, atk: 12, desc: '考試必備基本神器' },
      { id: 'wp_starwand', name: '星星魔法棒', price: 150, atk: 24, crit: 3, desc: '一揮秒殺簡單題！' },
      { id: 'wp_book', name: '水晶百科魔典', price: 260, atk: 34, def: 4, desc: '自然社會全部收進書裡' },
      { id: 'wp_sword', name: '雷電勇者光劍', price: 400, atk: 48, crit: 5, desc: '專斬分數借位大魔王！' },
      { id: 'wp_shield', name: '黃金滿分聖盾', price: 550, atk: 44, def: 18, desc: '彈開一切審題陷阱！' },
      { id: 'wp_telescope', name: '🔭 星空望遠鏡魔杖', price: 680, atk: 58, crit: 7, def: 6, desc: '觀星魔法望遠鏡，一眼看穿考卷裡所有細節陷阱！' },
      { id: 'wp_rainbow', name: '傳說彩虹羽翼杖', price: 850, atk: 68, crit: 8, desc: '五科制霸終極神器！' },
      { id: 'wp_twinblade', name: '⚡ 雷霆光之雙刃', price: 1450, atk: 86, crit: 9, def: 6, desc: '天藍與雷金交織的雙重光刃，連擊爆發力驚人！' },
      { id: 'wp_magnifier', name: '🔍 神探放大鏡', price: 0, atk: 52, crit: 12, achievementCases: 3, desc: '【隱藏限定】偵探所破滿 3 案免費解鎖！專照出題目陷阱！' },
      { id: 'wp_lollipop', name: '🍭 彩虹棒棒糖魔杖', price: 0, prizeOnly: true, prizeHint: '每日寶箱盲盒限定', atk: 38, crit: 6, desc: '【每日寶箱限定】旋轉七彩棒棒糖魔法杖，甜蜜擊碎粗心怪！' },
      { id: 'wp_trophy_wand', name: '🏆 滿分榮耀獎盃杖', price: 0, prizeOnly: true, prizeHint: '任一場 ≥5 題拿 100 分獎品', atk: 46, crit: 8, desc: '【滿分懸賞限定】任一場 5 題以上拿到 100 分免費獲得！閃耀 100 分黃金獎盃杖！' },
      { id: 'wp_geo_blade', name: '📐 黃金量角星劍', price: 0, prizeOnly: true, prizeHint: '擊敗 Boss #2 首殺掉落', atk: 54, crit: 9, desc: '【魔王首殺限定】擊敗「等腰幾何巨龍」免費爆出！刻有 180° 星芒的幾何聖劍！' },
      { id: 'wp_alch_flask', name: '🧪 紫焰魔導燒瓶杖', price: 0, prizeOnly: true, prizeHint: '擊敗 Boss #3 首殺掉落', atk: 66, def: 10, crit: 8, desc: '【魔王首殺限定】擊敗「酸鹼實驗魔像」免費爆出！盛滿紫高麗菜魔液的鍊金法杖！' },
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
        id: 'pet_bunny', name: '🐰 月光玉兔', price: 360, atk: 21, def: 14, hp: 62, crit: 4, desc: '額頭鑲著小金月的軟萌玉兔，月光跳斬＋回血護盾超安心！',
        petSkill: { id: 'moon_hop', name: '🐰 月光療癒跳斬', mult: 1.65, hits: 2, healPct: 0.22, shieldPct: 0.20, desc: '2 段月光跳斬＋回復 22% 生命＋20% 月光護盾！' }
      },
      {
        id: 'pet_fox', name: '🦊 九尾火狐', price: 480, atk: 26, def: 8, hp: 45, desc: '靈巧火狐，熾炎爆擊火力全開！',
        petSkill: { id: 'fox_flare', name: '🦊 九尾熾炎爆', mult: 1.95, hits: 1, bonusCrit: 25, desc: '召喚九尾熾炎轟炸，暴擊率額外 +25%！' }
      },
      {
        id: 'pet_owl', name: '🦉 貓頭鷹博士', price: 600, atk: 30, def: 15, hp: 68, crit: 6, desc: '戴著圓眼鏡與學士帽的學霸貓頭鷹，一眼識破魔王弱點！',
        petSkill: { id: 'owl_insight', name: '🦉 智慧星陣破防', mult: 1.85, hits: 1, breakTurns: 2, bonusCrit: 20, desc: '智慧星陣重擊（暴擊 +20%）＋令魔王破防 2 回合！' }
      },
      {
        id: 'pet_dragon', name: '🐉 彩虹小飛龍', price: 750, atk: 34, def: 16, hp: 75, desc: '傳說級學霸守護神龍，七彩龍息破防！',
        petSkill: { id: 'rainbow_breath', name: '🐉 七彩龍息破防', mult: 1.80, hits: 1, breakTurns: 2, desc: '七彩龍息＋令魔王破防 2 回合（受傷 +25%）！' }
      },
      {
        id: 'pet_butterfly', name: '🦋 夢幻精靈蝶', price: 950, atk: 38, def: 18, hp: 85, crit: 8, desc: '灑落七彩星塵的夢幻精靈蝶，三段鱗粉連舞華麗制敵！',
        petSkill: { id: 'fairy_flutter', name: '🦋 幻彩鱗粉三連舞', mult: 2.00, hits: 3, healPct: 0.16, bonusCrit: 18, desc: '3 段幻彩鱗粉連擊（暴擊 +18%）＋回復 16% 生命！' }
      },
      {
        id: 'pet_unicorn', name: '🦄 彩虹獨角獸', price: 1900, atk: 46, def: 24, hp: 110, crit: 10, desc: '夢幻彩虹鬃毛的聖光獨角獸，全能攻防加成守護你的每一戰！',
        petSkill: { id: 'unicorn_prism', name: '🦄 虹光聖角衝鋒', mult: 2.15, hits: 2, healPct: 0.20, atkBuffTurns: 2, atkBuffPct: 0.25, shieldPct: 0.25, desc: '2 段虹光衝鋒＋回血 20%＋攻擊 +25%（2回合）＋25% 虹盾！' }
      },
      {
        id: 'pet_celestial_serpent', name: '🌟 聖域翡翠神龍蛇', price: 3600, mythic: true, atk: 55, def: 28, hp: 130,
        desc: '【傳說神獸】翡翠小靈蛇的終極覺醒型態！三連聖光毒牙＋雙重守護！',
        petSkill: { id: 'celestial_fang', name: '🌟 蒼穹翠玉三連斬', mult: 2.25, hits: 3, poisonBase: 70, poisonTurns: 2, healPct: 0.18, shieldPct: 0.30, desc: '3 段極光毒牙斬＋強力劇毒＋回血 18%＋30% 聖域減傷！' }
      },
      {
        id: 'pet_gold_chick', name: '🐥 黃金滿分小鳳凰', price: 0, prizeOnly: true, prizeHint: '累計 3 次 100 分獎品', atk: 32, def: 16, hp: 80, crit: 8,
        desc: '【滿分三冠王限定】累計拿到 3 次 ≥5 題 100 分免費孵化！會發光的金羽小鳳凰！',
        petSkill: { id: 'gold_phoenix', name: '🐥 滿分金羽連擊', mult: 1.95, hits: 2, healPct: 0.20, bonusCrit: 15, desc: '2 段滿分金羽連擊（暴擊 +15%）＋回復 20% 生命！' }
      },
      {
        id: 'pet_holmes_pup', name: '🐕 福爾摩斯偵探犬', price: 0, prizeOnly: true, prizeHint: '偵探所破滿 16 案免費解鎖', achievementCases: 16, atk: 40, def: 20, hp: 95, crit: 10,
        desc: '【隱藏神探限定】偵探所破滿 16 案免費領養！戴著格子偵探帽的超級神犬！',
        petSkill: { id: 'holmes_bite', name: '🐕 真相追蹤連咬', mult: 2.05, hits: 2, breakTurns: 2, bonusCrit: 15, desc: '2 段真相追蹤連擊（暴擊 +15%）＋令魔王破防 2 回合！' }
      },
      {
        id: 'pet_shadow_dragon', name: '🐲 黑龍皇小神龍', price: 0, prizeOnly: true, prizeHint: '擊敗 Boss #5 首殺掉落', atk: 44, def: 22, hp: 105, crit: 9,
        desc: '【魔王首殺限定】擊敗「期末考終極黑龍王」馴服的超酷暗金小龍王！',
        petSkill: { id: 'shadow_flame', name: '🐲 黑炎龍皇破滅彈', mult: 2.15, hits: 2, breakTurns: 2, atkBuffTurns: 2, atkBuffPct: 0.25, desc: '2 段黑炎轟炸＋破防 2 回合＋攻擊力 +25%！' }
      }
    ],
    bg: [
      { id: 'bg_meadow', name: '🌿 陽光青草地', price: 0, def: 0, hp: 0, desc: '暖陽微風與小花點綴的清爽青草地' },
      { id: 'bg_starry_tower', name: '🌃 星空魔法塔', price: 380, hp: 35, crit: 3, desc: '彎月高掛、點點星光環繞的深藍魔法高塔' },
      { id: 'bg_sakura_garden', name: '🌸 粉紅櫻花庭院', price: 520, hp: 50, def: 6, desc: '花瓣輕舞的夢幻春日粉櫻庭院' },
      { id: 'bg_coral_palace', name: '🐚 深海珊瑚宮殿', price: 780, hp: 70, def: 10, desc: '波光粼粼、珊瑚與泡泡漂浮的夢幻海底宮殿' },
      { id: 'bg_aurora_snow', name: '❄️ 極光魔法雪原', price: 1100, hp: 95, atk: 10, crit: 5, desc: '綠藍紫極光閃耀夜空的夢幻奇蹟雪原！' },
      { id: 'bg_rainbow_sky', name: '🌈 彩虹奇蹟天空橋', price: 0, prizeOnly: true, prizeHint: '每日寶箱盲盒限定', hp: 85, def: 10, crit: 5, desc: '【每日寶箱限定】飛越雲端的七色彩虹天空橋，每天開箱免費抽！' },
      { id: 'bg_detective_hq', name: '🕵️‍♀️ 皇家科學偵探總部', price: 0, hp: 120, atk: 15, crit: 8, achievementCases: 12, desc: '【隱藏限定】偵探所破滿 12 案免費解鎖！藏書與線索牆滿載的頂級總部！' },
      { id: 'bg_twin_temple', name: '🌌 雙子星河神殿', price: 0, prizeOnly: true, prizeHint: '擊敗 Boss #6 首殺掉落', hp: 115, atk: 14, crit: 7, desc: '【魔王首殺限定】擊敗「星界雙子試煉王」開啟的星月雙子神殿！' },
      { id: 'bg_golden_hall', name: '🏆 黃金滿分榮耀殿堂', price: 0, prizeOnly: true, prizeHint: '偵探所全破 20 案終極解鎖', achievementCases: 20, hp: 140, atk: 18, crit: 10, desc: '【終極傳說限定】科學偵探所 20/20 全破榮耀解鎖！滿分黃金聖殿！' }
    ]
  };

  const BOSS_ROSTER = [
    {
      id: 'boss_slime', lv: 5, name: '🟢 粗心史萊姆王', subtitle: '跳題與看錯單位的化身',
      color: '#10B981', accent: '#047857',
      hp: 520, def: 10, atk: 68, ultAtk: 135, ultEvery: 3, ultName: '粗心大跳躍',
      weakLabel: '無（新手暖身關）', weakSkills: [],
      rewardCoins: 180, rewardTickets: 1, firstClearCoins: 150, firstClearWish: 2,
      firstClearDrop: { type: 'title', id: 'title_slime', label: '🛡️ 粗心剋星', gearCat: 'hat', gearId: 'hat_slime_crown', gearName: '👑 果凍王冠' }
    },
    {
      id: 'boss_dragon_geo', lv: 12, name: '📐 等腰幾何巨龍', subtitle: '鎮守三角形與角度迷陣',
      color: '#2563EB', accent: '#1E3A8A',
      hp: 740, def: 20, atk: 102, ultAtk: 210, ultEvery: 3, ultName: '鈍角吐息炮',
      weakLabel: '🦊 火狐／🦋 精靈蝶／🐥 金鳳凰（暴擊連擊 ×1.35）', weakSkills: ['fox_flare', 'fairy_flutter', 'unicorn_prism', 'celestial_fang', 'gold_phoenix'],
      rewardCoins: 300, rewardTickets: 1, firstClearCoins: 250, firstClearWish: 2,
      firstClearDrop: { type: 'title', id: 'title_geo', label: '📐 幾何馴龍師', gearCat: 'weapon', gearId: 'wp_geo_blade', gearName: '📐 黃金量角星劍' }
    },
    {
      id: 'boss_golem', lv: 18, name: '🧪 酸鹼實驗魔像', subtitle: '紫高麗菜汁與石蕊試紙守護者',
      color: '#7C3AED', accent: '#4C1D95',
      hp: 1220, def: 34, atk: 148, ultAtk: 320, ultEvery: 3, ultName: '酸鹼衝擊重拳',
      weakLabel: '🦉 貓頭鷹／🐉 飛龍／🐕 偵探犬（破防必殺 ×1.35）', weakSkills: ['owl_insight', 'rainbow_breath', 'holmes_bite', 'shadow_flame'],
      rewardCoins: 480, rewardTickets: 1, firstClearCoins: 350, firstClearWish: 2,
      firstClearDrop: { type: 'title', id: 'title_golem', label: '🧪 鍊金破魔者', gearCat: 'weapon', gearId: 'wp_alch_flask', gearName: '🧪 紫焰魔導燒瓶杖' }
    },
    {
      id: 'boss_phantom', lv: 25, name: '🌀 素養迷宮幻影', subtitle: '跨科長文閱讀與圖表陷阱大師',
      color: '#DB2777', accent: '#831843',
      hp: 2200, def: 56, atk: 215, ultAtk: 500, ultEvery: 3, ultName: '陷阱題海漩渦',
      weakLabel: '🐍 翡翠小靈蛇／🌟 聖域神龍蛇（劇毒 ×1.35）', weakSkills: ['jade_fang', 'celestial_fang'],
      rewardCoins: 750, rewardTickets: 2, firstClearCoins: 500, firstClearWish: 2,
      firstClearDrop: { type: 'title', id: 'title_phantom', label: '🌀 素養破局者', gearCat: 'outfit', gearId: 'outfit_phantom_cloak', gearName: '🧣 幻影星紗斗篷' }
    },
    {
      id: 'boss_blackdragon', lv: 35, name: '🐉 期末考終極黑龍王', subtitle: '五科總決戰・終極守護魔王',
      color: '#0F172A', accent: '#DC2626',
      hp: 3800, def: 82, atk: 295, ultAtk: 720, ultEvery: 3, ultName: '終焉滿分審判焰',
      weakLabel: '🐰 玉兔／🦄 獨角獸／🐥 金鳳凰（療癒護盾 ×1.35）', weakSkills: ['cat_heal', 'moon_hop', 'unicorn_prism', 'jade_fang', 'celestial_fang', 'gold_phoenix'],
      rewardCoins: 1200, rewardTickets: 3, firstClearCoins: 800, firstClearWish: 3,
      firstClearDrop: { type: 'title', id: 'title_dragon', label: '👑 期末考屠龍至尊', gearCat: 'pet', gearId: 'pet_shadow_dragon', gearName: '🐲 黑龍皇小神龍' }
    },
    {
      id: 'boss_twins', lv: 42, name: '🌌 星界雙子試煉王', subtitle: '星辰引力與幾何雙星的隱藏守護者',
      color: '#312E81', accent: '#38BDF8',
      hp: 5800, def: 110, atk: 375, ultAtk: 940, ultEvery: 2, ultName: '雙星引力崩壞',
      weakLabel: '🦉 貓頭鷹／🐉 飛龍／🐲 黑龍皇／🐕 偵探犬（破防增攻 ×1.35）', weakSkills: ['owl_insight', 'rainbow_breath', 'shiba_roar', 'unicorn_prism', 'holmes_bite', 'shadow_flame'],
      rewardCoins: 1600, rewardTickets: 3, firstClearCoins: 1000, firstClearWish: 3,
      firstClearDrop: { type: 'title', id: 'title_twins', label: '🌌 星界征服者', gearCat: 'bg', gearId: 'bg_twin_temple', gearName: '🌌 雙子星河神殿' }
    },
    {
      id: 'boss_genesis', lv: 50, name: '👑 滿分無雙創世神龍', subtitle: '凌駕五科之巔的終極創世聖龍',
      color: '#F59E0B', accent: '#7C3AED',
      hp: 8200, def: 138, atk: 445, ultAtk: 1150, ultEvery: 2, ultName: '創世滿分星河裁決',
      weakLabel: '✨ 集滿 ≥2 組主題套裝共鳴（全傷害 ×1.25！）', weakSkills: [], weakSetCount: 2,
      rewardCoins: 2200, rewardTickets: 4, firstClearCoins: 1500, firstClearWish: 4,
      firstClearDrop: { type: 'title', id: 'title_genesis', label: '👑 滿分創世神話', gearCat: 'outfit', gearId: 'outfit_genesis_armor', gearName: '👑 創世滿分金龍聖鎧' }
    }
  ];

  const MYTHIC_UNLOCK_OWNED = 12;
  const MYTHIC_UNLOCK_LV = 28;

  const SET_BONUSES = [
    {
      id: 'set_school', name: '🌸 校園學霸組',
      items: ['outfit_sailor', 'hat_ribbon', 'wp_starwand', 'pet_cat'],
      bonus: { hp: 60, crit: 4 },
      desc: '❤️+60・💥+4% 暴擊'
    },
    {
      id: 'set_detective', name: '🕵️‍♀️ 科學神探組',
      items: ['outfit_labcoat', 'hat_cat', 'wp_telescope', 'pet_owl'],
      bonus: { atk: 18, crit: 6 },
      desc: '⚔️+18・💥+6% 暴擊'
    },
    {
      id: 'set_star', name: '🌌 星穹魔法組',
      items: ['outfit_star', 'hat_wizard', 'wp_book', 'bg_starry_tower'],
      bonus: { startMp: 1, hp: 30 },
      desc: '⚡開戰能量+1（首回合開大！）・❤️+30'
    },
    {
      id: 'set_ocean', name: '🐚 夢幻海洋組',
      items: ['outfit_mermaid', 'hat_butterfly', 'pet_butterfly', 'bg_coral_palace'],
      bonus: { def: 18, hp: 80 },
      desc: '🛡️+18・❤️+80'
    },
    {
      id: 'set_serpent', name: '🐍 靈蛇櫻花組',
      items: ['pet_snake', 'pet_bunny', 'outfit_sakura', 'bg_sakura_garden'],
      bonus: { atk: 15, skillBoostPct: 0.20 },
      desc: '⚔️+15・劇毒＆回血效果 +20%'
    }
  ];

  const ACHIEVEMENT_GEAR = [
    { cases: 3, cat: 'weapon', id: 'wp_magnifier', name: '🔍 神探放大鏡' },
    { cases: 6, cat: 'outfit', id: 'outfit_detective', name: '🕵️‍♀️ 科學偵探斗篷' },
    { cases: 10, cat: 'hat', id: 'hat_detective', name: '🎩 傳說神探帽' },
    { cases: 12, cat: 'bg', id: 'bg_detective_hq', name: '🕵️‍♀️ 皇家科學偵探總部' },
    { cases: 16, cat: 'pet', id: 'pet_holmes_pup', name: '🐕 福爾摩斯偵探犬' },
    { cases: 20, cat: 'bg', id: 'bg_golden_hall', name: '🏆 黃金滿分榮耀殿堂' }
  ];

  const DEFAULT_OWNED = ['outfit_novice', 'hat_none', 'wp_pencil', 'pet_none', 'bg_meadow'];
  const DEFAULT_EQUIPPED = { outfit: 'outfit_novice', hat: 'hat_none', weapon: 'wp_pencil', pet: 'pet_none', bg: 'bg_meadow' };

  const TITLES = [
    { minLv: 48, title: '👑 創世五科無雙帝王' },
    { minLv: 42, title: '🌌 星界滿分神話' },
    { minLv: 36, title: '🐉 蒼穹屠龍大賢者' },
    { minLv: 30, title: '⚡ 雷霆五科宗師' },
    { minLv: 25, title: '🌠 星穹解題導師' },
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
    while (xp >= need && lv < 60) {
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
      isMax: lv >= 60,
      pct: lv >= 60 ? 100 : Math.min(100, Math.round((xp / Math.max(1, need)) * 100))
    };
  }

  function getDisplayTitle(rpg, info) {
    const tId = rpg && rpg.equipped && rpg.equipped.title;
    if (tId && Array.isArray(rpg.bossCleared)) {
      const b = BOSS_ROSTER.find((x) => x.firstClearDrop && x.firstClearDrop.id === tId && rpg.bossCleared.includes(x.id));
      if (b) return b.firstClearDrop.label;
    }
    return (info || getLevelInfo((rpg && rpg.xp) || 0)).title;
  }

  function resetModalScroll(modalId) {
    const card = document.querySelector(`#${modalId} .sync-card`);
    if (card) card.scrollTop = 0;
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

  function getCollectionInfo(rpg) {
    const ownedSet = new Set((rpg && Array.isArray(rpg.owned)) ? rpg.owned : DEFAULT_OWNED);
    const allItems = Object.values(CATALOG).reduce((acc, list) => acc.concat(list), []);
    const ownedCount = allItems.filter((it) => ownedSet.has(it.id)).length;
    const bonusItems = Math.max(0, ownedCount - DEFAULT_OWNED.length);
    const sets = SET_BONUSES.map((s) => {
      const have = s.items.filter((id) => ownedSet.has(id)).length;
      return Object.assign({}, s, { have, total: s.items.length, active: have >= s.items.length });
    });
    const activeSets = sets.filter((s) => s.active);
    const setHp = activeSets.reduce((sum, s) => sum + (s.bonus.hp || 0), 0);
    const setAtk = activeSets.reduce((sum, s) => sum + (s.bonus.atk || 0), 0);
    const setDef = activeSets.reduce((sum, s) => sum + (s.bonus.def || 0), 0);
    const setCrit = activeSets.reduce((sum, s) => sum + (s.bonus.crit || 0), 0);
    const startMp = activeSets.reduce((sum, s) => sum + (s.bonus.startMp || 0), 0);
    const skillBoostPct = activeSets.reduce((sum, s) => sum + (s.bonus.skillBoostPct || 0), 0);
    return {
      ownedCount,
      totalItems: allItems.length,
      bonusItems,
      colHp: bonusItems * 6,
      colAtk: bonusItems * 2,
      colDef: bonusItems * 1,
      sets,
      activeSets,
      activeSetCount: activeSets.length,
      setHp, setAtk, setDef, setCrit, startMp, skillBoostPct
    };
  }

  function isMythicUnlocked(rpg) {
    const col = getCollectionInfo(rpg);
    const lv = getLevelInfo((rpg && rpg.xp) || 0).level;
    return col.ownedCount >= MYTHIC_UNLOCK_OWNED || lv >= MYTHIC_UNLOCK_LV;
  }

  function computeHeroStats(rpg) {
    const lv = getLevelInfo(rpg.xp).level;
    const eq = (rpg && rpg.equipped) || DEFAULT_EQUIPPED;
    const ownedSet = new Set((rpg && Array.isArray(rpg.owned)) ? rpg.owned : DEFAULT_OWNED);
    const pet = findItem('pet', eq.pet);
    const petStar = getStarLevel(rpg, pet.id);

    // Transmog / Closet Best-Stats Auto-Apply: Lucy can freely wear ANY cute outfit/hat/weapon/pet/bg without losing battle power!
    const bestSlotStat = (cat, field) => {
      let best = 0;
      (CATALOG[cat] || []).forEach((it) => {
        if (!ownedSet.has(it.id)) return;
        const val = Math.round((it[field] || 0) * getStarMult(getStarLevel(rpg, it.id)));
        if (val > best) best = val;
      });
      return best;
    };

    const col = getCollectionInfo(rpg);
    const maxHp = (100 + lv * 14)
      + bestSlotStat('outfit', 'hp')
      + bestSlotStat('hat', 'hp')
      + bestSlotStat('pet', 'hp')
      + bestSlotStat('bg', 'hp')
      + col.colHp + col.setHp;

    const atk = (18 + lv * 3)
      + bestSlotStat('weapon', 'atk')
      + bestSlotStat('pet', 'atk')
      + bestSlotStat('bg', 'atk')
      + col.colAtk + col.setAtk;

    const def = (6 + Math.floor(lv * 1.5))
      + bestSlotStat('outfit', 'def')
      + bestSlotStat('weapon', 'def')
      + bestSlotStat('pet', 'def')
      + bestSlotStat('bg', 'def')
      + col.colDef + col.setDef;

    const crit = Math.min(85, 8
      + bestSlotStat('hat', 'crit')
      + bestSlotStat('weapon', 'crit')
      + bestSlotStat('pet', 'crit')
      + bestSlotStat('bg', 'crit')
      + col.setCrit);

    // Best pet star scale also honors owned strongest pet star so tactical counter-pets stay competitive!
    let bestPetSkillScale = getPetSkillMult(petStar);
    (CATALOG.pet || []).forEach((it) => {
      if (ownedSet.has(it.id) && it.id !== 'pet_none') {
        const sc = getPetSkillMult(getStarLevel(rpg, it.id));
        if (sc > bestPetSkillScale) bestPetSkillScale = sc;
      }
    });

    return {
      level: lv, maxHp, atk, def, crit, pet, petStar,
      petSkillScale: bestPetSkillScale,
      collection: col
    };
  }

  function formatDateKey(tsOrDate) {
    const d = tsOrDate instanceof Date ? tsOrDate : new Date(tsOrDate);
    if (isNaN(d.getTime())) return '';
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getTodayKey() {
    return formatDateKey(new Date());
  }

  function pruneDailyClaims(claims) {
    const out = {};
    if (!claims || typeof claims !== 'object' || Array.isArray(claims)) return out;
    const keys = Object.keys(claims).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort().slice(-DAILY_CLAIM_KEEP_DAYS);
    keys.forEach((k) => {
      const arr = Array.isArray(claims[k]) ? Array.from(new Set(claims[k].filter((x) => typeof x === 'string' && x))) : [];
      if (arr.length > 0) out[k] = arr;
    });
    return out;
  }

  // ================= 🎯 FOCUS EXAM MODE =================
  let focusMem = null;

  function isFocusMode() {
    try {
      const val = localStorage.getItem(FOCUS_STORAGE_KEY);
      if (val === '1' || val === '0') return val === '1';
    } catch (_) {}
    return Boolean(focusMem);
  }

  function applyFocusMode() {
    const on = isFocusMode();
    document.body.classList.toggle('focus-mode', on);
    if (on) {
      closeShop();
      closeDetective();
      closeArena();
      closePrizeHall();
      closePrizePopup();
    }
    const btn = document.getElementById('btn-focus-mode');
    if (btn) {
      btn.textContent = on ? '🎯 專心考試中（點此解鎖）' : '🎯 專心模式';
      btn.classList.toggle('is-focus-on', on);
    }
  }

  function setFocusMode(flag) {
    focusMem = Boolean(flag);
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

  function syncBossGear(rpg) {
    const cleared = new Set(Array.isArray(rpg.bossCleared) ? rpg.bossCleared : []);
    const newlyUnlocked = [];
    BOSS_ROSTER.forEach((b) => {
      const drop = b.firstClearDrop;
      if (drop && drop.gearId && cleared.has(b.id) && !rpg.owned.includes(drop.gearId)) {
        rpg.owned.push(drop.gearId);
        newlyUnlocked.push({ cat: drop.gearCat, gearId: drop.gearId, gearName: drop.gearName, title: `${b.name} 首殺獎勵` });
      }
    });
    return newlyUnlocked;
  }

  function getMilestoneMetrics(progress) {
    const hist = (progress && Array.isArray(progress.history)) ? progress.history : [];
    const recs = (progress && progress.records && typeof progress.records === 'object') ? progress.records : {};
    let perfectCount = 0;
    let big20HighCount = 0;
    hist.forEach((h) => {
      if (!h || typeof h !== 'object') return;
      const tot = Number(h.total) || 0;
      const sc = Number(h.score) || 0;
      if (tot >= 5 && sc === 100) perfectCount += 1;
      if (tot >= 20 && sc >= 90) big20HighCount += 1;
    });
    let graduatedCount = 0;
    Object.values(recs).forEach((r) => {
      if (r && (Number(r.wrongCount) || 0) > 0 && !r.activeMistake) graduatedCount += 1;
    });
    return { perfectCount, big20HighCount, graduatedCount };
  }

  function syncMilestonePrizes(progress) {
    if (!progress || !progress.rpg) return [];
    const rpg = progress.rpg;
    if (!Array.isArray(rpg.claimedPrizes)) rpg.claimedPrizes = [];
    const m = getMilestoneMetrics(progress);
    const newlyUnlocked = [];
    MILESTONE_PRIZES.forEach((p) => {
      let val = 0;
      if (p.id === 'ms_first100' || p.id === 'ms_triple100') val = m.perfectCount;
      else if (p.id === 'ms_big20_90') val = m.big20HighCount;
      else if (p.id === 'ms_grad10') val = m.graduatedCount;
      if (val >= p.target && !rpg.owned.includes(p.gearId)) {
        rpg.owned.push(p.gearId);
        if (!rpg.claimedPrizes.includes(p.id)) rpg.claimedPrizes.push(p.id);
        newlyUnlocked.push(p);
      }
    });
    return newlyUnlocked;
  }

  function ensureItemsObj(raw) {
    const src = (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
    return {
      potion_ult: Math.max(0, Number(src.potion_ult) || 0),
      charm_shield: Math.max(0, Number(src.charm_shield) || 0),
      candy_crit: Math.max(0, Number(src.candy_crit) || 0)
    };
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
        dailyClaims: {},
        items: { potion_ult: 1, charm_shield: 1, candy_crit: 1 },
        claimedPrizes: [],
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
      r.dailyClaims = pruneDailyClaims(r.dailyClaims);
      if (!r.items || typeof r.items !== 'object') {
        r.items = { potion_ult: 1, charm_shield: 1, candy_crit: 1 };
      } else {
        r.items = ensureItemsObj(r.items);
      }
      r.claimedPrizes = Array.isArray(r.claimedPrizes) ? Array.from(new Set(r.claimedPrizes)) : [];
      syncAchievementGear(r);
      syncBossGear(r);
      syncMilestonePrizes(progress);
      r.updatedAt = Number(r.updatedAt) || Date.now();
    }
    return progress.rpg;
  }

  // ================= SVG AVATAR & BOSS ART =================
  function renderBgSvg(bgId) {
    if (bgId === 'bg_starry_tower') {
      return `<g>
        <rect x="0" y="0" width="160" height="132" rx="14" fill="#1E1B4B"/>
        <ellipse cx="68" cy="62" rx="46" ry="38" fill="#4338CA" opacity="0.42"/>
        <circle cx="132" cy="24" r="10" fill="#FEF08A"/>
        <circle cx="136" cy="21" r="8.5" fill="#1E1B4B"/>
        <rect x="126" y="62" width="22" height="52" fill="#312E81" stroke="#6366F1" stroke-width="1.2"/>
        <polygon points="122,62 137,38 152,62" fill="#4F46E5" stroke="#818CF8" stroke-width="1.2"/>
        <rect x="134" y="72" width="6" height="10" rx="3" fill="#FDE047"/>
        <rect x="12" y="74" width="16" height="38" fill="#312E81" stroke="#6366F1" stroke-width="1.2"/>
        <polygon points="9,74 20,56 31,74" fill="#4F46E5" stroke="#818CF8" stroke-width="1.2"/>
        <rect x="17.5" y="82" width="5" height="8" rx="2.5" fill="#FDE047"/>
        <path d="M0 106 Q80 98 160 106 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#312E81"/>
        <path d="M6 108 Q80 101 154 108" fill="none" stroke="#818CF8" stroke-width="1.6"/>
        <circle cx="24" cy="22" r="1.6" fill="#FEF08A"/><circle cx="48" cy="16" r="1.2" fill="#E0E7FF"/>
        <circle cx="98" cy="18" r="1.8" fill="#FDE047"/><circle cx="114" cy="42" r="1.3" fill="#C7D2FE"/>
        <circle cx="36" cy="42" r="1.2" fill="#FDE047"/><circle cx="146" cy="42" r="1.4" fill="#FEF08A"/>
        <rect x="1" y="1" width="158" height="130" rx="13" fill="none" stroke="#6366F1" stroke-width="1.5"/>
      </g>`;
    }
    if (bgId === 'bg_sakura_garden') {
      return `<g>
        <rect x="0" y="0" width="160" height="132" rx="14" fill="#FFF1F2"/>
        <ellipse cx="80" cy="28" rx="72" ry="24" fill="#FFE4E6" opacity="0.7"/>
        <path d="M0 24 Q24 22 42 12" fill="none" stroke="#9D174D" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M160 28 Q134 26 116 14" fill="none" stroke="#9D174D" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="16" cy="18" r="9" fill="#FBCFE8"/><circle cx="28" cy="15" r="8" fill="#F9A8D4"/><circle cx="38" cy="22" r="6.5" fill="#FBCFE8"/>
        <circle cx="144" cy="20" r="9" fill="#FBCFE8"/><circle cx="130" cy="18" r="8" fill="#F9A8D4"/><circle cx="120" cy="25" r="6.5" fill="#FBCFE8"/>
        <path d="M0 102 Q50 92 104 102 Q134 108 160 98 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#DCFCE7"/>
        <path d="M0 112 Q80 102 160 112 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#FECDD3"/>
        <ellipse cx="24" cy="54" rx="3.2" ry="1.8" fill="#F472B6" transform="rotate(-24 24 54)"/>
        <ellipse cx="142" cy="56" rx="3.2" ry="1.8" fill="#F9A8D4" transform="rotate(28 142 56)"/>
        <ellipse cx="114" cy="44" rx="2.6" ry="1.5" fill="#F472B6" transform="rotate(-18 114 44)"/>
        <ellipse cx="32" cy="84" rx="2.8" ry="1.5" fill="#F9A8D4" transform="rotate(22 32 84)"/>
        <rect x="1" y="1" width="158" height="130" rx="13" fill="none" stroke="#FBCFE8" stroke-width="1.5"/>
      </g>`;
    }
    if (bgId === 'bg_coral_palace') {
      return `<g>
        <rect x="0" y="0" width="160" height="132" rx="14" fill="#CFFAFE"/>
        <polygon points="18,0 44,0 28,96 6,96" fill="#FFFFFF" opacity="0.32"/>
        <polygon points="114,0 138,0 150,96 124,96" fill="#FFFFFF" opacity="0.28"/>
        <path d="M26 106 L26 68 Q38 54 50 68 L50 106 Z" fill="#A5F3FC" opacity="0.85"/>
        <path d="M110 106 L110 64 Q124 48 138 64 L138 106 Z" fill="#A5F3FC" opacity="0.85"/>
        <path d="M0 104 Q80 96 160 104 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#FEF3C7"/>
        <path d="M16 112 Q12 96 18 86 M16 102 Q24 94 24 88" fill="none" stroke="#FB7185" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M144 112 Q148 96 140 84 M144 102 Q136 95 135 90" fill="none" stroke="#C084FC" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="24" cy="44" r="3.5" fill="#FFFFFF" opacity="0.7"/><circle cx="30" cy="30" r="2.2" fill="#FFFFFF" opacity="0.75"/>
        <circle cx="136" cy="40" r="3.8" fill="#FFFFFF" opacity="0.7"/><circle cx="128" cy="24" r="2.2" fill="#FFFFFF" opacity="0.75"/>
        <rect x="1" y="1" width="158" height="130" rx="13" fill="none" stroke="#67E8F9" stroke-width="1.5"/>
      </g>`;
    }
    if (bgId === 'bg_aurora_snow') {
      return `<g>
        <rect x="0" y="0" width="160" height="132" rx="14" fill="#0F172A"/>
        <path d="M4 42 Q44 14 86 30 Q124 44 156 18" fill="none" stroke="#34D399" stroke-width="10" stroke-linecap="round" opacity="0.42"/>
        <path d="M6 52 Q52 24 98 40 Q130 50 156 28" fill="none" stroke="#38BDF8" stroke-width="8" stroke-linecap="round" opacity="0.45"/>
        <path d="M10 34 Q60 12 110 26 Q136 34 154 16" fill="none" stroke="#A78BFA" stroke-width="5" stroke-linecap="round" opacity="0.5"/>
        <ellipse cx="68" cy="62" rx="42" ry="36" fill="#38BDF8" opacity="0.22"/>
        <polygon points="0,104 30,68 62,104" fill="#BAE6FD" opacity="0.55"/>
        <polygon points="104,104 134,64 160,104" fill="#BAE6FD" opacity="0.55"/>
        <path d="M0 104 Q48 94 104 104 Q134 110 160 100 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#E0F2FE"/>
        <path d="M0 112 Q80 104 160 112 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#F0F9FF"/>
        <circle cx="22" cy="24" r="1.5" fill="#FFFFFF"/><circle cx="140" cy="20" r="1.6" fill="#FFFFFF"/>
        <circle cx="120" cy="48" r="1.4" fill="#E0F2FE"/><circle cx="32" cy="56" r="1.5" fill="#FFFFFF"/>
        <circle cx="146" cy="66" r="1.8" fill="#FFFFFF"/><circle cx="16" cy="74" r="1.4" fill="#E0F2FE"/>
        <rect x="1" y="1" width="158" height="130" rx="13" fill="none" stroke="#38BDF8" stroke-width="1.5"/>
      </g>`;
    }
    if (bgId === 'bg_detective_hq') {
      return `<g>
        <rect x="0" y="0" width="160" height="132" rx="14" fill="#FEF3C7"/>
        <path d="M38 100 L38 42 Q68 12 98 42 L98 100 Z" fill="#DBEAFE" stroke="#B45309" stroke-width="2.2"/>
        <line x1="68" y1="26" x2="68" y2="100" stroke="#D97706" stroke-width="1.4" opacity="0.6"/>
        <line x1="38" y1="56" x2="98" y2="56" stroke="#D97706" stroke-width="1.4" opacity="0.6"/>
        <rect x="8" y="26" width="24" height="72" rx="3" fill="#B45309" stroke="#78350F" stroke-width="1.4"/>
        <rect x="11" y="31" width="5" height="14" fill="#EF4444"/><rect x="17" y="33" width="5" height="12" fill="#3B82F6"/><rect x="23" y="30" width="5" height="15" fill="#10B981"/>
        <rect x="11" y="51" width="6" height="14" fill="#8B5CF6"/><rect x="18" y="53" width="5" height="12" fill="#F59E0B"/><rect x="24" y="50" width="5" height="15" fill="#EC4899"/>
        <rect x="116" y="24" width="34" height="44" rx="3" fill="#D97706" stroke="#78350F" stroke-width="1.4"/>
        <rect x="119" y="27" width="28" height="38" rx="2" fill="#FFFBEB"/>
        <rect x="122" y="31" width="9" height="9" fill="#FEF08A"/><rect x="135" y="34" width="9" height="9" fill="#BAE6FD"/>
        <rect x="126" y="49" width="10" height="9" fill="#FECDD3"/>
        <line x1="126" y1="35" x2="139" y2="38" stroke="#EF4444" stroke-width="1.2"/>
        <line x1="139" y1="38" x2="131" y2="53" stroke="#EF4444" stroke-width="1.2"/>
        <path d="M0 100 L160 100 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#FDE68A"/>
        <line x1="0" y1="100" x2="160" y2="100" stroke="#B45309" stroke-width="2"/>
        <rect x="1" y="1" width="158" height="130" rx="13" fill="none" stroke="#D97706" stroke-width="1.8"/>
      </g>`;
    }
    if (bgId === 'bg_rainbow_sky') {
      return `<g>
        <rect x="0" y="0" width="160" height="132" rx="14" fill="#E0F2FE"/>
        <path d="M12 106 A68 62 0 0 1 148 106" fill="none" stroke="#F43F5E" stroke-width="6"/>
        <path d="M18 106 A62 56 0 0 1 142 106" fill="none" stroke="#FB923C" stroke-width="6"/>
        <path d="M24 106 A56 50 0 0 1 136 106" fill="none" stroke="#FACC15" stroke-width="6"/>
        <path d="M30 106 A50 44 0 0 1 130 106" fill="none" stroke="#4ADE80" stroke-width="6"/>
        <path d="M36 106 A44 38 0 0 1 124 106" fill="none" stroke="#38BDF8" stroke-width="6"/>
        <path d="M42 106 A38 32 0 0 1 118 106" fill="none" stroke="#A78BFA" stroke-width="6"/>
        <g fill="#FFFFFF">
          <ellipse cx="24" cy="110" rx="22" ry="12"/><ellipse cx="44" cy="114" rx="18" ry="10"/>
          <ellipse cx="136" cy="110" rx="22" ry="12"/><ellipse cx="116" cy="114" rx="18" ry="10"/>
          <ellipse cx="80" cy="118" rx="34" ry="12"/>
        </g>
        <circle cx="28" cy="24" r="2.2" fill="#FDE047"/><circle cx="134" cy="26" r="2.2" fill="#FDE047"/>
        <rect x="1" y="1" width="158" height="130" rx="13" fill="none" stroke="#93C5FD" stroke-width="1.5"/>
      </g>`;
    }
    if (bgId === 'bg_twin_temple') {
      return `<g>
        <rect x="0" y="0" width="160" height="132" rx="14" fill="#1E1B4B"/>
        <circle cx="32" cy="28" r="11" fill="#FACC15" opacity="0.88"/>
        <circle cx="128" cy="28" r="11" fill="#38BDF8" opacity="0.88"/>
        <circle cx="132" cy="25" r="8.5" fill="#1E1B4B"/>
        <ellipse cx="80" cy="54" rx="58" ry="18" fill="none" stroke="#818CF8" stroke-width="1.6" stroke-dasharray="4,3"/>
        <rect x="16" y="64" width="12" height="50" fill="#312E81" stroke="#A5B4FC" stroke-width="1.2"/>
        <rect x="132" y="64" width="12" height="50" fill="#312E81" stroke="#A5B4FC" stroke-width="1.2"/>
        <path d="M0 108 L160 108 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#312E81"/>
        <circle cx="80" cy="20" r="2" fill="#FEF08A"/><circle cx="60" cy="34" r="1.4" fill="#E0E7FF"/><circle cx="102" cy="34" r="1.4" fill="#BAE6FD"/>
        <rect x="1" y="1" width="158" height="130" rx="13" fill="none" stroke="#818CF8" stroke-width="1.6"/>
      </g>`;
    }
    if (bgId === 'bg_golden_hall') {
      return `<g>
        <rect x="0" y="0" width="160" height="132" rx="14" fill="#FFFBEB"/>
        <polygon points="80,8 28,112 132,112" fill="#FEF08A" opacity="0.38"/>
        <rect x="12" y="34" width="14" height="78" fill="#FDE68A" stroke="#D97706" stroke-width="1.4"/>
        <rect x="134" y="34" width="14" height="78" fill="#FDE68A" stroke="#D97706" stroke-width="1.4"/>
        <path d="M12 34 Q80 10 148 34" fill="none" stroke="#D97706" stroke-width="2.4"/>
        <path d="M0 108 L160 108 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#F59E0B"/>
        <polygon points="48,108 112,108 124,132 36,132" fill="#DC2626"/>
        <circle cx="80" cy="22" r="5" fill="#FACC15" stroke="#B45309" stroke-width="1.4"/>
        <rect x="1" y="1" width="158" height="130" rx="13" fill="none" stroke="#F59E0B" stroke-width="1.8"/>
      </g>`;
    }
    return `<g>
      <rect x="0" y="0" width="160" height="132" rx="14" fill="#E0F2FE"/>
      <circle cx="134" cy="24" r="17" fill="#FEF08A" opacity="0.45"/>
      <circle cx="134" cy="24" r="10" fill="#FDE047"/>
      <g fill="#FFFFFF" opacity="0.92">
        <ellipse cx="28" cy="26" rx="13" ry="7"/><ellipse cx="38" cy="28" rx="10" ry="6"/><ellipse cx="20" cy="29" rx="8" ry="5"/>
        <ellipse cx="104" cy="34" rx="11" ry="5.5"/><ellipse cx="113" cy="36" rx="8" ry="4.5"/>
      </g>
      <path d="M0 98 Q42 82 88 94 Q128 104 160 88 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#BBF7D0"/>
      <path d="M0 108 Q50 96 105 108 Q138 114 160 104 L160 118 Q160 132 146 132 L14 132 Q0 132 0 118 Z" fill="#86EFAC"/>
      <circle cx="22" cy="116" r="2.5" fill="#FFFFFF"/><circle cx="22" cy="116" r="1.1" fill="#FACC15"/>
      <circle cx="142" cy="114" r="2.5" fill="#FBCFE8"/><circle cx="142" cy="114" r="1.1" fill="#FACC15"/>
      <circle cx="118" cy="120" r="2" fill="#FEF08A"/>
      <rect x="1" y="1" width="158" height="130" rx="13" fill="none" stroke="#BAE6FD" stroke-width="1.5"/>
    </g>`;
  }

  function renderOutfitDetailSvg(outfitId) {
    if (outfitId === 'outfit_sailor') {
      return `<g>
        <polygon points="56,82 68,87 56,92" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
        <polygon points="80,82 68,87 80,92" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
        <circle cx="68" cy="87" r="3" fill="#EC4899" stroke="#BE185D" stroke-width="1.2"/>
      </g>`;
    }
    if (outfitId === 'outfit_labcoat') {
      return `<g>
        <rect x="74" y="94" width="10" height="10" rx="2" fill="#E0F2FE" stroke="#06B6D4" stroke-width="1.2"/>
        <rect x="76" y="89" width="2.5" height="7" rx="1" fill="#22D3EE"/>
        <rect x="80" y="90" width="2.5" height="6" rx="1" fill="#F472B6"/>
      </g>`;
    }
    if (outfitId === 'outfit_mermaid') {
      return `<g>
        <path d="M54 88 Q61 80 68 88 Q75 80 82 88" fill="none" stroke="#A5F3FC" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="60" cy="106" r="2" fill="#FEF08A"/><circle cx="76" cy="108" r="2" fill="#A5F3FC"/>
      </g>`;
    }
    if (outfitId === 'outfit_cloud') {
      return `<g>
        <circle cx="56" cy="104" r="5" fill="#FFFFFF" opacity="0.9"/><circle cx="68" cy="106" r="6" fill="#FFFFFF" opacity="0.9"/><circle cx="80" cy="104" r="5" fill="#FFFFFF" opacity="0.9"/>
        <circle cx="68" cy="88" r="3" fill="#F472B6"/>
      </g>`;
    }
    if (outfitId === 'outfit_flame_cape') {
      return `<g>
        <polygon points="62,108 68,94 74,108 68,104" fill="#FDE047" stroke="#EA580C" stroke-width="1.2"/>
        <circle cx="56" cy="96" r="2" fill="#FEF08A"/><circle cx="80" cy="96" r="2" fill="#FEF08A"/>
      </g>`;
    }
    if (outfitId === 'outfit_phantom_cloak') {
      return `<g>
        <polygon points="68,84 72,94 68,104 64,94" fill="#38BDF8" stroke="#FEF08A" stroke-width="1.2"/>
        <circle cx="54" cy="102" r="2" fill="#FDE047"/><circle cx="82" cy="102" r="2" fill="#FDE047"/>
      </g>`;
    }
    if (outfitId === 'outfit_genesis_armor') {
      return `<g>
        <polygon points="54,82 68,92 82,82 78,102 68,110 58,102" fill="#FEF08A" stroke="#7C3AED" stroke-width="1.6"/>
        <circle cx="68" cy="96" r="3.5" fill="#38BDF8" stroke="#1D4ED8" stroke-width="1.2"/>
      </g>`;
    }
    return '';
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
    if (petId === 'pet_bunny') {
      return `<g transform="translate(110,76)">
        <ellipse cx="22" cy="46" rx="15" ry="4.5" fill="rgba(15,23,42,0.12)"/>
        <ellipse cx="15" cy="14" rx="4.5" ry="12" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.8" transform="rotate(-8 15 14)"/>
        <ellipse cx="15" cy="15" rx="2.2" ry="8" fill="#FBCFE8" transform="rotate(-8 15 15)"/>
        <ellipse cx="29" cy="14" rx="4.5" ry="12" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.8" transform="rotate(8 29 14)"/>
        <ellipse cx="29" cy="15" rx="2.2" ry="8" fill="#FBCFE8" transform="rotate(8 29 15)"/>
        <circle cx="35" cy="38" r="5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
        <ellipse cx="22" cy="34" rx="13" ry="12" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
        <path d="M20 25 A3 3 0 1 0 24 28 A2.3 2.3 0 1 1 20 25 Z" fill="#FACC15"/>
        <circle cx="17" cy="32" r="2.2" fill="#1E293B"/><circle cx="27" cy="32" r="2.2" fill="#1E293B"/>
        <circle cx="16.4" cy="31.2" r="0.8" fill="#FFFFFF"/><circle cx="26.4" cy="31.2" r="0.8" fill="#FFFFFF"/>
        <circle cx="13" cy="36" r="2" fill="#FDA4AF" opacity="0.8"/><circle cx="31" cy="36" r="2" fill="#FDA4AF" opacity="0.8"/>
        <path d="M20 36 Q22 38 24 36" stroke="#F472B6" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      </g>`;
    }
    if (petId === 'pet_owl') {
      return `<g transform="translate(110,76)">
        <ellipse cx="22" cy="46" rx="15" ry="4.5" fill="rgba(15,23,42,0.12)"/>
        <ellipse cx="22" cy="31" rx="14" ry="15" fill="#B45309" stroke="#78350F" stroke-width="2"/>
        <ellipse cx="22" cy="35" rx="9" ry="10" fill="#FEF3C7"/>
        <polygon points="11,20 9,12 17,17" fill="#B45309" stroke="#78350F" stroke-width="1.6"/>
        <polygon points="33,20 35,12 27,17" fill="#B45309" stroke="#78350F" stroke-width="1.6"/>
        <polygon points="11,13 22,8 33,13 22,18" fill="#1E293B" stroke="#0F172A" stroke-width="1.2"/>
        <line x1="31" y1="13" x2="34" y2="21" stroke="#FACC15" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="16.5" cy="27" r="4.5" fill="#FFFFFF" stroke="#F59E0B" stroke-width="1.6"/>
        <circle cx="27.5" cy="27" r="4.5" fill="#FFFFFF" stroke="#F59E0B" stroke-width="1.6"/>
        <line x1="21" y1="27" x2="23" y2="27" stroke="#F59E0B" stroke-width="1.6"/>
        <circle cx="16.5" cy="27" r="2" fill="#0F172A"/><circle cx="27.5" cy="27" r="2" fill="#0F172A"/>
        <polygon points="20,31 24,31 22,35" fill="#F59E0B"/>
      </g>`;
    }
    if (petId === 'pet_butterfly') {
      return `<g transform="translate(106,72)">
        <ellipse cx="26" cy="50" rx="14" ry="4" fill="rgba(15,23,42,0.10)"/>
        <ellipse cx="13" cy="22" rx="12" ry="9" fill="#F472B6" stroke="#BE185D" stroke-width="1.6" transform="rotate(-22 13 22)"/>
        <ellipse cx="39" cy="22" rx="12" ry="9" fill="#F472B6" stroke="#BE185D" stroke-width="1.6" transform="rotate(22 39 22)"/>
        <ellipse cx="16" cy="34" rx="9" ry="7" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5" transform="rotate(18 16 34)"/>
        <ellipse cx="36" cy="34" rx="9" ry="7" fill="#38BDF8" stroke="#0284C7" stroke-width="1.5" transform="rotate(-18 36 34)"/>
        <circle cx="11" cy="20" r="3" fill="#FEF08A"/><circle cx="41" cy="20" r="3" fill="#FEF08A"/>
        <circle cx="16" cy="35" r="2.2" fill="#E0F2FE"/><circle cx="36" cy="35" r="2.2" fill="#E0F2FE"/>
        <ellipse cx="26" cy="29" rx="5.5" ry="11" fill="#A855F7" stroke="#6B21A8" stroke-width="1.6"/>
        <circle cx="26" cy="20" r="6" fill="#F5D0FE" stroke="#7E22CE" stroke-width="1.6"/>
        <circle cx="24" cy="19.5" r="1.4" fill="#1E293B"/><circle cx="28" cy="19.5" r="1.4" fill="#1E293B"/>
        <path d="M23 14 Q19 7 16 8 M29 14 Q33 7 36 8" fill="none" stroke="#7E22CE" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="16" cy="8" r="1.8" fill="#FDE047"/><circle cx="36" cy="8" r="1.8" fill="#FDE047"/>
      </g>`;
    }
    if (petId === 'pet_unicorn') {
      return `<g transform="translate(106,74)">
        <ellipse cx="25" cy="48" rx="17" ry="4.5" fill="rgba(15,23,42,0.12)"/>
        <path d="M35 32 Q46 28 43 38 Q46 44 36 42" fill="#C084FC" stroke="#7E22CE" stroke-width="1.4"/>
        <path d="M36 35 Q43 33 41 40" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="25" cy="35" rx="13" ry="9.5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.8"/>
        <rect x="16" y="40" width="4" height="8" rx="1.5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.4"/>
        <rect x="29" y="40" width="4" height="8" rx="1.5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.4"/>
        <circle cx="18" cy="23" r="9.5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.8"/>
        <path d="M21 15 Q29 14 28 24 Q24 20 22 26" fill="#F472B6" stroke="#DB2777" stroke-width="1.3"/>
        <path d="M23 19 Q29 20 27 28" fill="none" stroke="#FACC15" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="15,15 11,3 20,13" fill="#FACC15" stroke="#D97706" stroke-width="1.4"/>
        <circle cx="14.5" cy="22.5" r="2.1" fill="#1E293B"/><circle cx="14" cy="21.8" r="0.7" fill="#FFFFFF"/>
        <circle cx="11.5" cy="26" r="1.8" fill="#FDA4AF" opacity="0.85"/>
      </g>`;
    }
    if (petId === 'pet_gold_chick') {
      return `<g transform="translate(108,80)">
        <ellipse cx="22" cy="42" rx="14" ry="4" fill="rgba(245,158,11,0.2)"/>
        <polygon points="6,26 0,16 12,22" fill="#F59E0B" stroke="#B45309" stroke-width="1.4"/>
        <polygon points="38,26 44,16 32,22" fill="#F59E0B" stroke="#B45309" stroke-width="1.4"/>
        <circle cx="22" cy="28" r="13" fill="#FDE047" stroke="#D97706" stroke-width="2"/>
        <polygon points="17,15 22,8 27,15" fill="#F97316" stroke="#B45309" stroke-width="1.3"/>
        <circle cx="17" cy="26" r="2.2" fill="#1E293B"/><circle cx="27" cy="26" r="2.2" fill="#1E293B"/>
        <polygon points="20,29 24,29 22,33" fill="#EA580C"/>
        <circle cx="13" cy="30" r="2" fill="#FDA4AF"/><circle cx="31" cy="30" r="2" fill="#FDA4AF"/>
      </g>`;
    }
    if (petId === 'pet_holmes_pup') {
      return `<g transform="translate(108,78)">
        <ellipse cx="22" cy="44" rx="15" ry="4.5" fill="rgba(15,23,42,0.14)"/>
        <ellipse cx="22" cy="34" rx="12" ry="9" fill="#D97706" stroke="#78350F" stroke-width="1.8"/>
        <circle cx="22" cy="22" r="10" fill="#F59E0B" stroke="#78350F" stroke-width="1.8"/>
        <ellipse cx="12" cy="24" rx="3.5" ry="6.5" fill="#92400E" stroke="#78350F" stroke-width="1.3"/>
        <ellipse cx="32" cy="24" rx="3.5" ry="6.5" fill="#92400E" stroke="#78350F" stroke-width="1.3"/>
        <path d="M12 14 Q22 6 32 14 Z" fill="#78350F" stroke="#451A03" stroke-width="1.5"/>
        <line x1="9" y1="14" x2="35" y2="14" stroke="#FDE047" stroke-width="2"/>
        <circle cx="18" cy="22" r="2" fill="#0F172A"/><circle cx="26" cy="22" r="2" fill="#0F172A"/>
        <ellipse cx="22" cy="26" rx="2.5" ry="1.8" fill="#1E293B"/>
      </g>`;
    }
    if (petId === 'pet_shadow_dragon') {
      return `<g transform="translate(104,74)">
        <ellipse cx="26" cy="48" rx="18" ry="5" fill="rgba(124,58,237,0.2)"/>
        <polygon points="10,28 0,14 16,22" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.6"/>
        <polygon points="42,28 52,14 36,22" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.6"/>
        <ellipse cx="26" cy="34" rx="14" ry="11" fill="#1E293B" stroke="#FACC15" stroke-width="2"/>
        <polygon points="17,22 14,12 22,19" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
        <polygon points="35,22 38,12 30,19" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
        <circle cx="21" cy="31" r="2.4" fill="#FDE047"/><circle cx="31" cy="31" r="2.4" fill="#FDE047"/>
        <circle cx="21" cy="31" r="1.1" fill="#DC2626"/><circle cx="31" cy="31" r="1.1" fill="#DC2626"/>
        <path d="M21 38 L26 40 L31 38" fill="none" stroke="#FACC15" stroke-width="1.6"/>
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
    if (hatId === 'hat_beret') {
      return `<g transform="translate(68,12)">
        <path d="M-24 20 Q-26 4 0 4 Q26 4 24 20 Q0 24 -24 20 Z" fill="#E11D48" stroke="#881337" stroke-width="2"/>
        <path d="M-21 19 Q0 23 21 19" fill="none" stroke="#881337" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M0 4 Q2 -2 5 0" fill="none" stroke="#881337" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="11,10 12.5,13.5 16,13.5 13.2,15.5 14.2,19 11,17 7.8,19 8.8,15.5 6,13.5 9.5,13.5" fill="#FDE047"/>
      </g>`;
    }
    if (hatId === 'hat_starclip') {
      return `<g transform="translate(68,26)">
        <polygon points="-18,0 -16,5 -11,5 -15,8 -13.5,13 -18,10 -22.5,13 -21,8 -25,5 -20,5" fill="#FDE047" stroke="#D97706" stroke-width="1.3"/>
        <polygon points="18,0 20,5 25,5 21,8 22.5,13 18,10 13.5,13 15,8 11,5 16,5" fill="#38BDF8" stroke="#0284C7" stroke-width="1.3"/>
        <circle cx="-18" cy="6.5" r="1.8" fill="#FFFFFF"/><circle cx="18" cy="6.5" r="1.8" fill="#FFFFFF"/>
      </g>`;
    }
    if (hatId === 'hat_butterfly') {
      return `<g transform="translate(68,8)">
        <path d="M-22 24 A22 18 0 0 1 22 24" fill="none" stroke="#C084FC" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="-20" cy="14" rx="10" ry="6.5" fill="#F472B6" stroke="#BE185D" stroke-width="1.4" transform="rotate(-28 -20 14)"/>
        <ellipse cx="20" cy="14" rx="10" ry="6.5" fill="#F472B6" stroke="#BE185D" stroke-width="1.4" transform="rotate(28 20 14)"/>
        <ellipse cx="-14" cy="22" rx="7" ry="4.5" fill="#38BDF8" stroke="#0284C7" stroke-width="1.3" transform="rotate(16 -14 22)"/>
        <ellipse cx="14" cy="22" rx="7" ry="4.5" fill="#38BDF8" stroke="#0284C7" stroke-width="1.3" transform="rotate(-16 14 22)"/>
        <polygon points="0,6 4,13 0,18 -4,13" fill="#FEF08A" stroke="#D97706" stroke-width="1.3"/>
      </g>`;
    }
    if (hatId === 'hat_strawberry') {
      return `<g transform="translate(68,12)">
        <path d="M-22 22 A22 18 0 0 1 22 22" fill="none" stroke="#FFFFFF" stroke-width="4"/>
        <path d="M-22 22 A22 18 0 0 1 22 22" fill="none" stroke="#FB7185" stroke-width="1.8" stroke-dasharray="4,3"/>
        <circle cx="-13" cy="10" r="6" fill="#F43F5E" stroke="#BE185D" stroke-width="1.5"/>
        <circle cx="13" cy="10" r="6" fill="#F43F5E" stroke="#BE185D" stroke-width="1.5"/>
        <polygon points="-16,5 -13,2 -10,5" fill="#22C55E"/>
        <polygon points="10,5 13,2 16,5" fill="#22C55E"/>
        <circle cx="-13" cy="11" r="1" fill="#FEF08A"/><circle cx="13" cy="11" r="1" fill="#FEF08A"/>
      </g>`;
    }
    if (hatId === 'hat_slime_crown') {
      return `<g transform="translate(68,8)">
        <path d="M-20 22 Q-20 8 0 6 Q20 8 20 22 Z" fill="#34D399" stroke="#047857" stroke-width="2"/>
        <polygon points="-12,10 -8,1 -2,8 0,0 2,8 8,1 12,10" fill="#FACC15" stroke="#B45309" stroke-width="1.5"/>
        <circle cx="-6" cy="15" r="2" fill="#0F172A"/><circle cx="6" cy="15" r="2" fill="#0F172A"/>
      </g>`;
    }
    if (hatId === 'hat_shooting_star') {
      return `<g transform="translate(68,14)">
        <path d="M-26 24 A26 22 0 0 1 26 24" fill="none" stroke="#F59E0B" stroke-width="4"/>
        <circle cx="-26" cy="28" r="7" fill="#FEF08A" stroke="#D97706" stroke-width="1.8"/>
        <circle cx="26" cy="28" r="7" fill="#FEF08A" stroke="#D97706" stroke-width="1.8"/>
        <polygon points="0,0 3,6 9,6 4,10 6,16 0,12 -6,16 -4,10 -9,6 -3,6" fill="#38BDF8" stroke="#0284C7" stroke-width="1.2"/>
      </g>`;
    }
    if (hatId === 'hat_star_tiara') {
      return `<g transform="translate(68,8)">
        <path d="M-22 22 L-16 10 L-6 16 L0 2 L6 16 L16 10 L22 22 Z" fill="#38BDF8" stroke="#1D4ED8" stroke-width="1.8"/>
        <polygon points="0,6 3,12 0,18 -3,12" fill="#FEF08A" stroke="#D97706" stroke-width="1.2"/>
        <circle cx="-13" cy="16" r="2.2" fill="#FDE047"/><circle cx="13" cy="16" r="2.2" fill="#FDE047"/>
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
    if (wpId === 'wp_telescope') {
      return `<g transform="translate(14,42) rotate(-18)">
        <line x1="10" y1="26" x2="10" y2="68" stroke="#4338CA" stroke-width="4.2" stroke-linecap="round"/>
        <rect x="4" y="6" width="12" height="22" rx="3" fill="#312E81" stroke="#FACC15" stroke-width="1.8"/>
        <rect x="3" y="4" width="14" height="5" rx="2" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
        <ellipse cx="10" cy="4" rx="5.5" ry="2" fill="#38BDF8"/>
        <circle cx="10" cy="-3" r="2.2" fill="#FDE047"/><circle cx="3" cy="0" r="1.4" fill="#FEF08A"/><circle cx="17" cy="0" r="1.4" fill="#38BDF8"/>
      </g>`;
    }
    if (wpId === 'wp_twinblade') {
      return `<g transform="translate(12,42)">
        <g transform="rotate(-22 14 34)">
          <polygon points="14,0 18,12 16,46 12,46 10,12" fill="#38BDF8" stroke="#0369A1" stroke-width="1.6"/>
          <line x1="14" y1="6" x2="14" y2="42" stroke="#FEF08A" stroke-width="1.8"/>
          <rect x="8" y="45" width="12" height="4" rx="1.5" fill="#FACC15" stroke="#B45309" stroke-width="1.2"/>
          <rect x="12.5" y="49" width="3" height="10" rx="1" fill="#1E293B"/>
        </g>
        <g transform="rotate(16 14 34)">
          <polygon points="14,2 18,14 16,46 12,46 10,14" fill="#FDE047" stroke="#D97706" stroke-width="1.6"/>
          <line x1="14" y1="8" x2="14" y2="42" stroke="#FFFFFF" stroke-width="1.6"/>
          <rect x="8" y="45" width="12" height="4" rx="1.5" fill="#38BDF8" stroke="#0284C7" stroke-width="1.2"/>
          <rect x="12.5" y="49" width="3" height="10" rx="1" fill="#1E293B"/>
        </g>
      </g>`;
    }
    if (wpId === 'wp_lollipop') {
      return `<g transform="translate(12,46) rotate(-18)">
        <line x1="12" y1="22" x2="12" y2="66" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="12" cy="12" r="12" fill="#F472B6" stroke="#BE185D" stroke-width="2"/>
        <circle cx="12" cy="12" r="8" fill="none" stroke="#FEF08A" stroke-width="2.4"/>
        <circle cx="12" cy="12" r="4" fill="none" stroke="#38BDF8" stroke-width="2"/>
      </g>`;
    }
    if (wpId === 'wp_trophy_wand') {
      return `<g transform="translate(12,42) rotate(-16)">
        <line x1="12" y1="26" x2="12" y2="66" stroke="#B45309" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M2 6 L22 6 L19 20 Q12 27 5 20 Z" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
        <text x="12" y="18" font-size="8" font-weight="bold" text-anchor="middle" fill="#92400E">100</text>
      </g>`;
    }
    if (wpId === 'wp_geo_blade') {
      return `<g transform="translate(14,36) rotate(-20)">
        <polygon points="10,0 16,14 14,50 6,50 4,14" fill="#FDE047" stroke="#1D4ED8" stroke-width="2"/>
        <polygon points="10,12 13,28 7,28" fill="#38BDF8"/>
        <path d="M0 50 A10 10 0 0 1 20 50 Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="1.6"/>
        <rect x="8" y="50" width="4" height="14" rx="1.5" fill="#1E293B"/>
      </g>`;
    }
    if (wpId === 'wp_alch_flask') {
      return `<g transform="translate(12,42) rotate(-18)">
        <line x1="12" y1="28" x2="12" y2="66" stroke="#6D28D9" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M8 4 L16 4 L16 12 L22 24 Q12 30 2 24 L8 12 Z" fill="#E9D5FF" stroke="#7C3AED" stroke-width="2"/>
        <path d="M5 19 L19 19 L21 24 Q12 29 3 24 Z" fill="#EC4899"/>
        <circle cx="10" cy="14" r="2" fill="#34D399"/><circle cx="15" cy="11" r="1.5" fill="#38BDF8"/>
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
      ${renderBgSvg(eq.bg)}
      <ellipse cx="68" cy="122" rx="34" ry="7" fill="rgba(15,23,42,0.16)"/>
      ${capeSvg}
      <ellipse cx="68" cy="56" rx="28" ry="26" fill="#451A03"/>
      <path d="M46 76 Q68 70 90 76 L96 116 Q68 122 40 116 Z" fill="${outfit.color}" stroke="#1E293B" stroke-width="2.2"/>
      <path d="M56 76 L68 92 L80 76" fill="none" stroke="${outfit.trim}" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="68" cy="96" r="4" fill="${outfit.trim}"/>
      ${renderOutfitDetailSvg(outfit.id)}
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
    } else if (boss.id === 'boss_blackdragon') {
      body = `<polygon points="24,60 4,24 38,44" fill="#DC2626" stroke="#7F1D1D" stroke-width="2.2"/>
        <polygon points="96,60 116,24 82,44" fill="#DC2626" stroke="#7F1D1D" stroke-width="2.2"/>
        <circle cx="60" cy="58" r="30" fill="${c}" stroke="#FACC15" stroke-width="3"/>
        <polygon points="40,34 32,14 52,30" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
        <polygon points="80,34 88,14 68,30" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/>
        <polygon points="42,52 54,56 44,60" fill="#EF4444"/><polygon points="78,52 66,56 76,60" fill="#EF4444"/>
        <path d="M46 72 L52 68 L60 74 L68 68 L74 72" fill="none" stroke="#FACC15" stroke-width="2.6"/>`;
    } else if (boss.id === 'boss_twins') {
      body = `<ellipse cx="60" cy="56" rx="48" ry="16" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4,3" opacity="0.8"/>
        <circle cx="36" cy="54" r="21" fill="#312E81" stroke="#FACC15" stroke-width="2.6"/>
        <polygon points="24,35 30,22 36,31 42,22 48,35" fill="#FACC15" stroke="#B45309" stroke-width="1.4"/>
        <circle cx="30" cy="52" r="3.5" fill="#FDE047"/><circle cx="42" cy="52" r="3.5" fill="#FDE047"/>
        <circle cx="84" cy="54" r="21" fill="#1E3A8A" stroke="#38BDF8" stroke-width="2.6"/>
        <path d="M78 24 A9 9 0 1 0 90 34 A7 7 0 1 1 78 24 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.2"/>
        <circle cx="78" cy="52" r="3.5" fill="#38BDF8"/><circle cx="90" cy="52" r="3.5" fill="#38BDF8"/>
        <polygon points="60,42 65,54 60,66 55,54" fill="#FEF08A" stroke="#D97706" stroke-width="1.5"/>`;
    } else {
      body = `<circle cx="60" cy="54" r="38" fill="#FEF08A" opacity="0.25"/>
        <polygon points="26,56 4,18 38,38 14,54 34,64" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
        <polygon points="94,56 116,18 82,38 106,54 86,64" fill="#FACC15" stroke="#B45309" stroke-width="2"/>
        <polygon points="26,58 10,34 36,48" fill="#8B5CF6" opacity="0.85"/>
        <polygon points="94,58 110,34 84,48" fill="#38BDF8" opacity="0.85"/>
        <circle cx="60" cy="56" r="28" fill="#F59E0B" stroke="#7C3AED" stroke-width="3"/>
        <polygon points="42,32 46,14 55,26 60,10 65,26 74,14 78,32" fill="#FEF08A" stroke="#B45309" stroke-width="1.8"/>
        <circle cx="60" cy="24" r="3.2" fill="#38BDF8"/>
        <polygon points="43,50 55,54 45,58" fill="#7C3AED"/><polygon points="77,50 65,54 75,58" fill="#7C3AED"/>
        <circle cx="48" cy="54" r="1.8" fill="#FEF08A"/><circle cx="72" cy="54" r="1.8" fill="#FEF08A"/>
        <rect x="45" y="66" width="30" height="14" rx="5" fill="#FEF9C3" stroke="#B45309" stroke-width="1.5"/>
        <text x="60" y="77" font-size="11" font-weight="bold" text-anchor="middle" fill="#7C3AED">100</text>`;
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

    // 4. v6.0 Battle Consumable Drop (on 100-pt or >=20 Qs >=85%) + Study Milestone Prize Check!
    let droppedItem = null;
    if ((total >= 5 && score === 100) || (total >= 20 && score >= 85)) {
      const itemKeys = Object.keys(BATTLE_ITEMS);
      const pickedKey = itemKeys[Math.floor(Math.random() * itemKeys.length)];
      rpg.items = ensureItemsObj(rpg.items);
      rpg.items[pickedKey] = (rpg.items[pickedKey] || 0) + 1;
      droppedItem = BATTLE_ITEMS[pickedKey];
    }
    const unlockedPrizes = syncMilestonePrizes(progress);

    rpg.xp += xpGain;
    rpg.coins += coinGain;
    rpg.updatedAt = Date.now();

    const afterInfo = getLevelInfo(rpg.xp);
    let leveledUp = false;
    if (afterInfo.level > beforeLv) {
      leveledUp = true;
      rpg.coins += 100;
      showToast(`🎉 LEVEL UP！升級成 Lv.${afterInfo.level}【${afterInfo.title}】！獲得 +100 金幣！`, 'levelup');
    } else if (unlockedPrizes.length > 0) {
      showToast(`🏆 恭喜解鎖免費限定大獎【${unlockedPrizes.map((p) => p.gearName).join('、')}】！`, 'levelup');
    } else if (droppedItem) {
      showToast(`🎁 高分驚喜掉落！獲得打王道具 ${droppedItem.icon}【${droppedItem.name} ×1】！`, 'levelup');
    } else if (bossTicketGain > 0 || ticketGain > 0) {
      const parts = [];
      if (bossTicketGain > 0) parts.push(`⚔️ +${bossTicketGain} 討伐券`);
      if (ticketGain > 0) parts.push(`🔎 +${ticketGain} 破案券`);
      showToast(`🎁 完賽獎勵已存入背包：${parts.join('、')}！有空再挑戰！`, 'levelup');
    }

    return { xpGain, coinGain, ticketGain, bossTicketGain, carefulBonus, specialNote, rank, leveledUp, levelInfo: afterInfo, droppedItem, unlockedPrizes };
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

    const displayTitle = getDisplayTitle(rpg, info);
    const avHome = document.getElementById('rpg-avatar-home');
    if (avHome) avHome.innerHTML = renderAvatarSvg(rpg, 94);
    const lvEl = document.getElementById('rpg-level-badge');
    if (lvEl) lvEl.textContent = `Lv.${info.level} ${displayTitle}`;
    const coinEl = document.getElementById('rpg-coins-num');
    if (coinEl) coinEl.textContent = `🪙 ${rpg.coins} 金幣`;
    const tkHome = document.getElementById('rpg-tickets-num');
    if (tkHome) tkHome.textContent = `🔎 ${rpg.tickets} 破案券`;
    const btkHome = document.getElementById('rpg-bosstk-num');
    if (btkHome) btkHome.textContent = `⚔️ ${rpg.bossTickets} 討伐券`;
    const expTxt = document.getElementById('rpg-exp-text');
    if (expTxt) expTxt.textContent = `${info.isMax ? 'Lv.MAX' : `EXP ${info.inLevelXp}/${info.nextNeedXp}`} ｜ 戰力 ❤️${stats.maxHp} ⚔️${stats.atk} 🛡️${stats.def} 💥${stats.crit}%`;
    const expFill = document.getElementById('rpg-exp-fill');
    if (expFill) expFill.style.width = `${info.pct}%`;
    const petBadge = document.getElementById('rpg-pet-label');
    if (petBadge) {
      const petStarStr = petObj.id === 'pet_none' ? '' : ` ★${getStarLevel(rpg, petObj.id)}`;
      const ownedCount = Object.values(CATALOG).reduce((acc, list) => acc + list.filter((x) => rpg.owned.includes(x.id)).length, 0);
      const totalGear = Object.values(CATALOG).reduce((acc, list) => acc + list.length, 0);
      petBadge.textContent = petObj.id === 'pet_none'
        ? `🐾 快去商店挑神獸（有 🐍 翡翠小靈蛇）｜ 🏆 魔王 ${rpg.bossCleared.length}/${BOSS_ROSTER.length}・破案 ${solvedCount}/${totalCases}・收藏 ${ownedCount}/${totalGear}`
        : `伴行：${petObj.name}${petStarStr} ｜ 🏆 魔王 ${rpg.bossCleared.length}/${BOSS_ROSTER.length}・破案 ${solvedCount}/${totalCases}・收藏 ${ownedCount}/${totalGear}`;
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
    const prizeStat = getExclusivePrizeSummary(rpg);
    const dqNow = getDailyQuestStatus(progress);
    const navPrize = document.getElementById('btn-prize-hall');
    if (navPrize) {
      navPrize.textContent = dqNow.claimableCount > 0
        ? `🎁 獎品牆（可領 ${dqNow.claimableCount}！）`
        : `🎁 獎品牆 ${prizeStat.won}/${prizeStat.total}`;
      navPrize.classList.toggle('has-claim', dqNow.claimableCount > 0);
    }
    const homePrizeBtn = document.getElementById('btn-home-prizes');
    if (homePrizeBtn) {
      homePrizeBtn.textContent = dqNow.claimableCount > 0
        ? `🎁 領取 ${dqNow.claimableCount} 個今日獎品！（${prizeStat.won}/${prizeStat.total}）`
        : `🎁 滿分獎品牆（${prizeStat.won}/${prizeStat.total}）`;
    }
    renderDailyQuests(progress);
  }

  function getExclusivePrizeSummary(rpg) {
    const ownedSet = new Set((rpg && Array.isArray(rpg.owned)) ? rpg.owned : []);
    const allExclusiveIds = [];
    BOSS_ROSTER.forEach((b) => { if (b.firstClearDrop && b.firstClearDrop.gearId) allExclusiveIds.push(b.firstClearDrop.gearId); });
    MILESTONE_PRIZES.forEach((m) => allExclusiveIds.push(m.gearId));
    DAILY_BOX_POOL.forEach((d) => allExclusiveIds.push(d.id));
    ACHIEVEMENT_GEAR.forEach((a) => allExclusiveIds.push(a.id));
    const unique = Array.from(new Set(allExclusiveIds));
    const won = unique.filter((id) => ownedSet.has(id)).length;
    return { won, total: unique.length, ids: unique };
  }

  function grantDailyBlindBox(rpg) {
    const unowned = DAILY_BOX_POOL.filter((it) => !rpg.owned.includes(it.id));
    if (unowned.length > 0) {
      const picked = unowned[Math.floor(Math.random() * unowned.length)];
      rpg.owned.push(picked.id);
      return { type: 'gear', item: picked };
    }
    // All 5 daily blind-box items owned -> grant +300 bonus coins + 1 random battle item!
    rpg.coins += 300;
    const keys = Object.keys(BATTLE_ITEMS);
    const k = keys[Math.floor(Math.random() * keys.length)];
    rpg.items = ensureItemsObj(rpg.items);
    rpg.items[k] = (rpg.items[k] || 0) + 1;
    return { type: 'bonus', coins: 300, battleItem: BATTLE_ITEMS[k] };
  }

  // ================= 📋 DAILY PRIZE MISSIONS (6 QUESTS!) & 🏆 TROPHY CODEX =================
  function getDailyQuestStatus(progress) {
    const tKey = getTodayKey();
    const rpg = ensureRpgState(progress);
    const today = (progress && progress.daily && progress.daily[tKey]) || { answered: 0, mastered: 0 };
    const answered = Math.max(0, Number(today.answered) || 0);
    const mastered = Math.max(0, Number(today.mastered) || 0);
    const hist = (progress && Array.isArray(progress.history)) ? progress.history : [];
    let highExams = 0;
    let perfectExams = 0;
    let big20Exams = 0;
    hist.forEach((h) => {
      if (!h || typeof h !== 'object') return;
      const hKey = h.dateKey || formatDateKey(h.at);
      if (hKey !== tKey) return;
      const tot = Number(h.total) || 0;
      const sc = Number(h.score) || 0;
      if (tot >= 5 && sc >= 90) highExams += 1;
      if (tot >= 5 && sc === 100) perfectExams += 1;
      if (tot >= 20 && sc >= 85) big20Exams += 1;
    });
    const claimedSet = new Set((rpg && rpg.dailyClaims && rpg.dailyClaims[tKey]) || []);

    const baseDone = {
      dq_20: answered >= 20,
      dq_perfect: perfectExams >= 1,
      dq_big20: big20Exams >= 1,
      dq_master: mastered >= 2 || answered >= 40,
      dq_high3: highExams >= 3
    };
    const baseDoneCount = Object.values(baseDone).filter(Boolean).length;

    const quests = DAILY_QUESTS.map((q) => {
      let done = false;
      let progressText = '';
      if (q.id === 'dq_20') {
        done = baseDone.dq_20;
        progressText = `${Math.min(20, answered)}/20題`;
      } else if (q.id === 'dq_perfect') {
        done = baseDone.dq_perfect;
        progressText = `${Math.min(1, perfectExams)}/1場滿分`;
      } else if (q.id === 'dq_big20') {
        done = baseDone.dq_big20;
        progressText = `${Math.min(1, big20Exams)}/1場20題`;
      } else if (q.id === 'dq_master') {
        done = baseDone.dq_master;
        if (mastered >= 2) progressText = '2/2錯題';
        else if (answered >= 40) progressText = '40/40題';
        else progressText = mastered > 0 ? `錯題${mastered}/2` : `${Math.min(40, answered)}/40題`;
      } else if (q.id === 'dq_high3') {
        done = baseDone.dq_high3;
        progressText = `${Math.min(3, highExams)}/3場≥90`;
      } else if (q.id === 'dq_sprint') {
        done = answered >= 60 || baseDoneCount >= 4;
        if (baseDoneCount >= 4) progressText = '4項任務達標';
        else progressText = `${Math.min(60, answered)}/60題`;
      }
      const claimed = claimedSet.has(q.id);
      return Object.assign({}, q, { done, claimed, claimable: done && !claimed, progressText });
    });

    return {
      dateKey: tKey,
      answered,
      mastered,
      highExams,
      perfectExams,
      big20Exams,
      quests,
      claimableCount: quests.filter((x) => x.claimable).length,
      claimedCount: quests.filter((x) => x.claimed).length,
      doneCount: quests.filter((x) => x.done).length
    };
  }

  function claimDailyQuest(qId) {
    if (isFocusMode()) return false;
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return false;
    const rpg = ensureRpgState(progress);
    const st = getDailyQuestStatus(progress);
    const q = st.quests.find((x) => x.id === qId);
    if (!q || !q.claimable) return false;

    const list = Array.isArray(rpg.dailyClaims[st.dateKey]) ? rpg.dailyClaims[st.dateKey] : [];
    if (!list.includes(q.id)) list.push(q.id);
    rpg.dailyClaims[st.dateKey] = list;
    rpg.dailyClaims = pruneDailyClaims(rpg.dailyClaims);

    rpg.coins += q.coins;
    if (q.bossTickets) rpg.bossTickets = (Number(rpg.bossTickets) || 0) + q.bossTickets;
    if (q.tickets) rpg.tickets = (Number(rpg.tickets) || 0) + q.tickets;

    const lines = [];
    if (q.coins) lines.push(`🪙 金幣 +${q.coins}`);
    if (q.bossTickets) lines.push(`⚔️ 魔王討伐券 +${q.bossTickets}`);
    if (q.tickets) lines.push(`🔎 偵探破案券 +${q.tickets}`);

    let boxRes = null;
    if (q.itemDrop && BATTLE_ITEMS[q.itemDrop]) {
      rpg.items = ensureItemsObj(rpg.items);
      rpg.items[q.itemDrop] = (rpg.items[q.itemDrop] || 0) + 1;
      const bi = BATTLE_ITEMS[q.itemDrop];
      lines.push(`${bi.icon} 打王道具：【${bi.name} ×1】（${bi.short}）`);
    }
    if (q.dailyBox) {
      boxRes = grantDailyBlindBox(rpg);
      if (boxRes.type === 'gear') {
        lines.unshift(`🎁 每日限定盲盒開出：【${boxRes.item.name}】（永久加入收藏加成！）`);
      } else {
        lines.unshift(`🎁 每日盲盒已全收！改送加碼 🪙 +${boxRes.coins} 金幣 ＋ ${boxRes.battleItem.icon} ${boxRes.battleItem.name} ×1！`);
      }
    }
    rpg.updatedAt = Date.now();

    if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();
    if (window.App && typeof window.App.playFanfare === 'function') window.App.playFanfare();
    const prizeHall = document.getElementById('prize-hall-modal');
    if (prizeHall && !prizeHall.classList.contains('hidden')) renderPrizeHall();

    showPrizePopup({
      badge: '🎁 每日懸賞寶箱開箱成功！',
      title: boxRes && boxRes.type === 'gear' ? `恭喜抽中限定裝【${boxRes.item.name}】！` : `任務【${q.title}】獎品到手！`,
      subtitle: '認真寫題目拿高分，天天都能開出商店買不到的專屬驚喜！',
      gearCat: boxRes && boxRes.type === 'gear' ? boxRes.item.cat : null,
      gearId: boxRes && boxRes.type === 'gear' ? boxRes.item.id : null,
      lines
    });
    return true;
  }

  function renderDailyQuests(progress) {
    const host = document.getElementById('daily-quest-strip');
    if (!host || !progress) return;
    const st = getDailyQuestStatus(progress);
    const focus = isFocusMode();

    host.innerHTML = st.quests.map((q) => {
      if (focus) {
        return `<div class="dq-pill is-focus ${q.done ? 'is-done' : ''}" title="${escapeHtml(q.shortLabel)}">
          <span class="dq-title">${q.done ? '✓' : '○'} ${escapeHtml(q.title)}</span>
          <span class="dq-meta">${escapeHtml(q.progressText)}</span>
        </div>`;
      }
      if (q.claimed) {
        return `<div class="dq-pill is-claimed" title="${escapeHtml(q.shortLabel)}（今日已領獎）">
          <span class="dq-title">✅ ${escapeHtml(q.title)}</span>
          <span class="dq-meta">已領 ${escapeHtml(q.rewardText)}</span>
        </div>`;
      }
      if (q.claimable) {
        return `<button type="button" class="dq-pill is-ready" onclick="LucyRPG.claimDailyQuest('${q.id}')" title="點我領取 ${escapeHtml(q.rewardText)}">
          <span class="dq-title">🎁 ${escapeHtml(q.title)}</span>
          <span class="dq-meta dq-reward">點領 ${escapeHtml(q.rewardText)}</span>
        </button>`;
      }
      return `<div class="dq-pill is-pending" title="${escapeHtml(q.shortLabel)} → 獎 ${escapeHtml(q.rewardText)}">
        <span class="dq-title">${escapeHtml(q.title)}・${escapeHtml(q.progressText)}</span>
        <span class="dq-meta dq-reward">${escapeHtml(q.rewardText)}</span>
      </div>`;
    }).join('');
  }

  function getTrophyCodexSummary(rpg) {
    const allGearIds = Object.values(CATALOG).reduce((acc, list) => acc.concat(list.map((x) => x.id)), []);
    const ownedSet = new Set(rpg.owned || []);
    const ownedCount = allGearIds.filter((id) => ownedSet.has(id)).length;
    const totalGear = allGearIds.length;
    const totalCases = getAllCases().length || 20;
    const solvedCount = (rpg.solvedCases || []).length;
    const clearedSet = new Set(rpg.bossCleared || []);
    const equippedTitleId = (rpg.equipped && rpg.equipped.title) || '';
    const bossBadges = BOSS_ROSTER.map((b) => ({
      id: b.id, name: b.name, titleId: b.firstClearDrop.id, label: b.firstClearDrop.label,
      cleared: clearedSet.has(b.id), equipped: equippedTitleId === b.firstClearDrop.id
    }));
    const milestones = ACHIEVEMENT_GEAR.slice().sort((a, b) => a.cases - b.cases).map((g) => ({
      cases: g.cases, id: g.id, name: g.name,
      unlocked: solvedCount >= g.cases || ownedSet.has(g.id),
      remain: Math.max(0, g.cases - solvedCount)
    }));
    const nextMilestone = milestones.find((m) => !m.unlocked) || null;
    return {
      ownedCount, totalGear, solvedCount, totalCases,
      bossClearedCount: bossBadges.filter((b) => b.cleared).length,
      bossTotal: bossBadges.length,
      bossBadges, milestones, nextMilestone
    };
  }

  function equipBossTitle(titleId) {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return false;
    const rpg = ensureRpgState(progress);
    const boss = BOSS_ROSTER.find((b) => b.firstClearDrop && b.firstClearDrop.id === titleId);
    if (!boss || !rpg.bossCleared.includes(boss.id)) return false;
    if (rpg.equipped.title === titleId) {
      delete rpg.equipped.title;
      showToast('✨ 已切回等級預設稱號！', 'win');
    } else {
      rpg.equipped.title = titleId;
      showToast(`👑 已裝備首殺榮譽稱號【${boss.firstClearDrop.label}】！`, 'levelup');
    }
    rpg.updatedAt = Date.now();
    if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();
    renderArena();
    return true;
  }

  function renderTrophyCodexHtml(rpg) {
    const c = getTrophyCodexSummary(rpg);
    const bossWall = c.bossBadges.map((b) => {
      if (!b.cleared) return `<span class="trophy-chip is-locked">🔒 ${escapeHtml(b.label)}</span>`;
      return `<button type="button" class="trophy-chip is-earned is-clickable ${b.equipped ? 'is-equipped-title' : ''}" onclick="LucyRPG.equipBossTitle('${b.titleId}')" title="${b.equipped ? '點擊切回等級稱號' : '點擊裝備到首頁勇者徽章'}">${b.equipped ? '★ ' : ''}${escapeHtml(b.label)}</button>`;
    }).join('');
    const gearTrack = c.milestones.map((m) =>
      `<span class="trophy-chip ${m.unlocked ? 'is-earned' : 'is-locked'}">${m.unlocked ? '✅' : `🔒破${m.cases}案`} ${escapeHtml(m.name)}</span>`
    ).join('');
    const nextHint = c.nextMilestone
      ? `距離下件隱藏限定裝【${escapeHtml(c.nextMilestone.name)}】還差 <strong>${c.nextMilestone.remain} 案</strong>（目前 ${c.solvedCount}/${c.nextMilestone.cases}）`
      : '👑 全部隱藏限定裝（3/6/10/12案）已全數收集達成！';

    return `
      <details class="trophy-codex">
        <summary class="trophy-summary">
          <span>🏆 榮譽勳章＆魔王圖鑑</span>
          <span class="trophy-kpis">🎒 裝備 ${c.ownedCount}/${c.totalGear} ｜ 🔎 破案 ${c.solvedCount}/${c.totalCases} ｜ ⚔️ 首殺稱號 ${c.bossClearedCount}/${c.bossTotal}</span>
        </summary>
        <div class="trophy-body">
          <div class="trophy-row"><span class="trophy-lbl">👑 魔王首殺稱號牆（點已獲得稱號可配戴）：</span>${bossWall}</div>
          <div class="trophy-row"><span class="trophy-lbl">🎁 隱藏限定裝進度：</span>${gearTrack}</div>
          <div class="muted" style="font-size:0.78rem;margin-top:4px;">${nextHint}</div>
        </div>
      </details>`;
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

  function formatUpgradeDelta(item, curStar) {
    const curM = getStarMult(curStar);
    const nxtM = getStarMult(curStar + 1);
    const parts = [];
    if (item.atk) parts.push(`⚔️+${Math.round(item.atk * nxtM) - Math.round(item.atk * curM)}`);
    if (item.def) parts.push(`🛡️+${Math.round(item.def * nxtM) - Math.round(item.def * curM)}`);
    if (item.hp) parts.push(`❤️+${Math.round(item.hp * nxtM) - Math.round(item.hp * curM)}`);
    if (item.crit) parts.push(`💥+${Math.round(item.crit * nxtM) - Math.round(item.crit * curM)}%`);
    return parts.length ? `（${parts.join(' ')}）` : '';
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
    const col = stats.collection;
    const mythicOpen = isMythicUnlocked(rpg);
    const setChipsHtml = col.sets.map((s) =>
      `<span class="set-chip ${s.active ? 'is-active' : ''}" title="${escapeHtml(s.desc)}">${escapeHtml(s.name)} ${s.have}/${s.total}${s.active ? ' ✅ ' + escapeHtml(s.desc) : ''}</span>`
    ).join('');
    const meta = document.getElementById('rpg-shop-meta');
    if (meta) {
      meta.innerHTML = `
        <strong>Lv.${info.level} ${escapeHtml(getDisplayTitle(rpg, info))}</strong>
        <div class="rpg-shop-coins">🪙 ${rpg.coins} 金幣 ｜ ⚔️ ${rpg.bossTickets} 討伐券 ｜ 🔎 ${rpg.tickets} 破案券</div>
        <div class="rpg-stat-chips">
          <span>❤️ 生命 ${stats.maxHp}</span>
          <span>⚔️ 攻擊 ${stats.atk}</span>
          <span>🛡️ 防禦 ${stats.def}</span>
          <span>💥 暴擊 ${stats.crit}%</span>
        </div>
        <div class="shop-codex-bar">
          <div>📚 <strong>衣櫃收藏加成（${col.ownedCount}/${col.totalItems}）</strong>：每多收 1 件永久 <strong>❤️+6 ⚔️+2 🛡️+1</strong>（目前已加成 ❤️+${col.colHp} ⚔️+${col.colAtk} 🛡️+${col.colDef}）</div>
          <div>👗 <strong>自由穿搭不掉戰力</strong>：外觀隨心搭，系統自動套用衣櫃最強數值！（神獸穿搭決定攜帶必殺技）</div>
          <div class="set-chip-row"><span style="font-weight:800;color:#4C1D95;">✨ 主題套裝共鳴（${col.activeSetCount}/${col.sets.length}）：</span>${setChipsHtml}</div>
        </div>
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
      const isPrizeOnlyLocked = Boolean(item.prizeOnly) && !item.achievementCases && !owned;
      const isMythicLocked = Boolean(item.mythic) && !owned && !mythicOpen;
      const canBuy = !isAchievementLocked && !isPrizeOnlyLocked && !isMythicLocked && rpg.coins >= item.price;
      const star = getStarLevel(rpg, item.id);
      const upgradable = owned && !NON_UPGRADABLE_IDS.has(item.id) && star < MAX_STAR;
      const upCost = upgradable ? STAR_COSTS[star - 1] : 0;
      const canUpgrade = upgradable && rpg.coins >= upCost;

      const div = document.createElement('div');
      div.className = 'rpg-item-card'
        + (equipped ? ' equipped' : owned ? ' owned' : (isAchievementLocked || isPrizeOnlyLocked || isMythicLocked) ? ' locked-secret' : '')
        + (item.mythic ? ' is-mythic' : '');

      const starTag = owned && !NON_UPGRADABLE_IDS.has(item.id)
        ? `<span class="star-pill">${'★'.repeat(star)}${'☆'.repeat(MAX_STAR - star)}</span>`
        : (item.mythic ? '<span class="mythic-pill">✨ 傳說</span>' : (item.prizeOnly ? '<span class="mythic-pill" style="background:#FEF3C7;color:#B45309;">🎁 獎品限定</span>' : ''));
      const statLine = formatItemStats(item, star);
      const setTagObj = SET_BONUSES.find((s) => s.items.includes(item.id));
      const setTagHtml = setTagObj ? `<div class="set-item-tag">🧩 套裝：${escapeHtml(setTagObj.name)}</div>` : '';
      const skillLine = item.petSkill && item.id !== 'pet_none'
        ? `<div class="pet-skill-line">✨ 必殺：${escapeHtml(item.petSkill.name)}</div>` : '';

      let btnLabel = equipped ? '✅ 穿搭中' : owned ? '👗 換上外觀' : `🪙 ${item.price} 購買（+收藏戰力）`;
      let btnCls = equipped ? 'btn btn-sm btn-ghost' : owned ? 'btn btn-sm btn-primary' : (canBuy ? 'btn btn-sm btn-gold' : 'btn btn-sm btn-outline');
      if (isAchievementLocked) {
        btnLabel = `🔒 破滿 ${item.achievementCases} 案免費解鎖（${solvedCount}/${item.achievementCases}）`;
        btnCls = 'btn btn-sm btn-outline';
      } else if (isPrizeOnlyLocked) {
        btnLabel = `🎁 ${item.prizeHint || '懸賞獎品免費解鎖'}`;
        btnCls = 'btn btn-sm btn-outline';
      } else if (isMythicLocked) {
        btnLabel = `🔒 衣櫃滿 ${MYTHIC_UNLOCK_OWNED} 件（${col.ownedCount}/${MYTHIC_UNLOCK_OWNED}）或 Lv.${MYTHIC_UNLOCK_LV} 解鎖`;
        btnCls = 'btn btn-sm btn-outline';
      }

      const upDelta = upgradable ? formatUpgradeDelta(item, star) : '';
      const upBtnHtml = upgradable
        ? `<button type="button" class="btn btn-sm ${canUpgrade ? 'btn-accent' : 'btn-outline'} btn-upgrade" ${canUpgrade ? '' : 'disabled'}>⭐ 升至 ★${star + 1} 🪙${upCost}${escapeHtml(upDelta)}</button>`
        : (owned && !NON_UPGRADABLE_IDS.has(item.id) ? '<span class="star-max-pill">🌟 已滿星 MAX</span>' : '');

      div.innerHTML = `
        <div>
          <div class="rpg-item-head"><span class="rpg-item-name">${escapeHtml(item.name)}</span>${starTag}</div>
          ${statLine ? `<div class="rpg-item-stats">${escapeHtml(statLine)}</div>` : ''}
          ${setTagHtml}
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
      if (item.achievementCases || item.prizeOnly) return;
      if (item.mythic && !isMythicUnlocked(rpg)) return;
      if (rpg.coins < item.price) return;
      const beforeSets = getCollectionInfo(rpg).activeSetCount;
      rpg.coins -= item.price;
      rpg.owned.push(item.id);
      const afterCol = getCollectionInfo(rpg);
      if (afterCol.activeSetCount > beforeSets) {
        const newSet = afterCol.activeSets[afterCol.activeSets.length - 1];
        showToast(`🎉 買進「${item.name}」並集齊套裝【${newSet.name}】！永久獲得 ${newSet.desc}！`, 'levelup');
      } else {
        showToast(`🛍️ 購買成功！「${item.name}」已入櫃（永久收藏加成 ❤️+6 ⚔️+2 🛡️+1）！`, 'levelup');
      }
    } else {
      showToast(`✨ 已換上「${item.name}」外觀（最強戰力自動保留）！`, 'win');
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
    resetModalScroll('rpg-modal');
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

  function calcBossDmg(rawBossAtk, heroDef, guardMode, petShieldPct) {
    const variance = 0.95 + Math.random() * 0.10;
    const mitigated = Math.max(Math.round(rawBossAtk * 0.18), rawBossAtk - heroDef * 0.85);
    let dmg = mitigated * variance;
    if (guardMode === 'ult') dmg *= 0.25;
    else if (guardMode === 'normal') dmg *= 0.45;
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
      statusEl.classList.toggle('hidden', Boolean(battle));
      if (!battle) {
        statusEl.innerHTML = `
          <div class="det-stat-top">
            <span class="rpg-lv-pill">Lv.${stats.level} 戰力 ❤️${stats.maxHp} ⚔️${stats.atk} 🛡️${stats.def} 💥${stats.crit}%</span>
            <span class="arena-tk-pill">⚔️ 討伐券：${rpg.bossTickets} 張</span>
            <span class="pill pill-unit">已擊破 ${rpg.bossCleared.length} / ${BOSS_ROSTER.length} 階魔王</span>
          </div>
          <div class="muted" style="margin-top:6px;">考打分離規則：每完成 1 份 ≥80 分考卷（5題以上）自動存 +1 張討伐券（「👹 素養魔王專攻」或 40 題大考存 +2 張）！討伐券無法用金幣購買。</div>
          ${renderTrophyCodexHtml(rpg)}
        `;
      }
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

  function isBossUnlocked(rpg, bossIdx) {
    if (bossIdx <= 0) return true;
    const prev = BOSS_ROSTER[bossIdx - 1];
    return Boolean(prev && Array.isArray(rpg.bossCleared) && rpg.bossCleared.includes(prev.id));
  }

  function renderArenaRoster(container, rpg) {
    container.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'det-case-grid';
    BOSS_ROSTER.forEach((b, idx) => {
      const cleared = rpg.bossCleared.includes(b.id);
      const unlocked = isBossUnlocked(rpg, idx);
      const canFight = unlocked && rpg.bossTickets >= 1;
      const prevBoss = idx > 0 ? BOSS_ROSTER[idx - 1] : null;
      const card = document.createElement('div');
      card.className = 'det-case-card boss-roster-card' + (cleared ? ' is-solved' : '');
      const statusBadge = cleared
        ? '<span class="pill pill-unit">✅ 已討伐</span>'
        : (unlocked ? '<span class="pill pill-concept">🔥 挑戰中</span>' : '<span class="pill">🔒 待解鎖</span>');
      const btnText = !unlocked
        ? `🔒 先擊敗【${escapeHtml(prevBoss ? prevBoss.name : '前階魔王')}】解鎖`
        : (canFight ? '⚔️ 消耗 1 張討伐券開戰！' : '🔒 寫完考卷（≥80分）領討伐券');
      card.innerHTML = `
        <div class="det-case-top">
          <span class="pill pill-hard">Lv.${b.lv} 魔王</span>
          ${statusBadge}
        </div>
        <div class="det-case-title" style="margin:4px 0;">${escapeHtml(b.name)}</div>
        <div class="muted" style="font-size:0.8rem;">${escapeHtml(b.subtitle)}</div>
        <div class="boss-mini-stats">❤️ HP ${b.hp} ｜ ⚔️ ${b.atk} ｜ 💥 大招 ${b.ultAtk}</div>
        ${b.weakLabel ? `<div class="boss-weak-line">🎯 弱點剋制：${escapeHtml(b.weakLabel)}</div>` : ''}
        <div class="muted" style="font-size:0.78rem;margin:4px 0 10px;">
          獎品：🪙${b.rewardCoins} ＋ 🔎+${b.rewardTickets}破案券${!cleared && b.firstClearDrop.gearName ? ` ＋ 🎁首殺必掉【${escapeHtml(b.firstClearDrop.gearName)}】` : (!cleared ? ` ＋ 首殺稱號【${escapeHtml(b.firstClearDrop.label)}】` : '')}
        </div>
        <button type="button" class="btn btn-sm ${canFight ? 'btn-danger' : 'btn-outline'}" ${canFight ? '' : 'disabled'} onclick="LucyRPG.startBossBattle('${b.id}')">
          ${btnText}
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
    const bossIdx = BOSS_ROSTER.findIndex((b) => b.id === bossId);
    const boss = bossIdx >= 0 ? BOSS_ROSTER[bossIdx] : null;
    if (!boss || !isBossUnlocked(rpg, bossIdx) || rpg.bossTickets < 1) return;

    rpg.bossTickets -= 1;
    rpg.updatedAt = Date.now();
    if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();

    const stats = computeHeroStats(rpg);
    const startMp = Math.min(3, 1 + (stats.collection ? stats.collection.startMp : 0));
    const initLogs = [`⚔️ 遭遇【${boss.name}】（HP ${boss.hp}）！看準大招預警按 🛡️ 舉盾可觸發完美反擊！`];
    if (startMp >= 2) initLogs.unshift('🌌 【星穹魔法組】套裝共鳴發動！開戰直接獲得 2 能量，首回合就能放必殺！');
    if (boss.weakSetCount && stats.collection && stats.collection.activeSetCount >= boss.weakSetCount) {
      initLogs.unshift(`✨ 集齊 ${stats.collection.activeSetCount} 組主題套裝共鳴！對【${boss.name}】全傷害 ×1.25！`);
    }
    battle = {
      boss,
      hero: stats,
      heroHp: stats.maxHp,
      bossHp: boss.hp,
      mp: startMp,
      turn: 1,
      atkBuffTurns: 0,
      bossBreakTurns: 0,
      poisonTurns: 0,
      poisonDmg: 0,
      shieldPct: 0,
      potionUlt: false,
      charmShield: false,
      critCandyTurns: 0,
      ended: null, // 'win' | 'lose'
      summaryText: '',
      logs: initLogs
    };
    renderArena();
    resetModalScroll('arena-modal');
  }

  function useArenaItem(itemId) {
    if (!battle || battle.ended || !BATTLE_ITEMS[itemId]) return false;
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return false;
    const rpg = ensureRpgState(progress);
    rpg.items = ensureItemsObj(rpg.items);
    if ((rpg.items[itemId] || 0) <= 0) return false;
    const b = battle;
    if (itemId === 'potion_ult' && b.potionUlt) return false;
    if (itemId === 'charm_shield' && b.charmShield) return false;

    rpg.items[itemId] -= 1;
    rpg.updatedAt = Date.now();
    const bi = BATTLE_ITEMS[itemId];
    if (itemId === 'potion_ult') {
      b.potionUlt = true;
      b.logs.unshift(`🧪 使用【${bi.name}】！本場下一次神獸必殺傷害 ×1.5 倍！`);
    } else if (itemId === 'charm_shield') {
      b.charmShield = true;
      const heal = Math.round(b.hero.maxHp * 0.25);
      b.heroHp = Math.min(b.hero.maxHp, b.heroHp + heal);
      b.logs.unshift(`🛡️ 發動【${bi.name}】！立即回復 ${heal} 生命，本回合魔王攻擊減傷 90%！`);
    } else if (itemId === 'candy_crit') {
      b.critCandyTurns = Math.max(b.critCandyTurns || 0, 2);
      b.logs.unshift(`🍀 吃下【${bi.name}】！接下來 2 回合所有攻擊 100% 必暴擊！`);
    }
    b.logs = b.logs.slice(0, 8);
    if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();
    renderArena();
    return true;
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

    const setCounterMult = (boss.weakSetCount && hero.collection && hero.collection.activeSetCount >= boss.weakSetCount) ? 1.25 : 1.0;
    const candyCritNow = (b.critCandyTurns || 0) > 0;

    // 1. Player phase
    if (actionType === 'attack') {
      const hit = calcHeroDmg(hero.atk, 1.0 * setCounterMult, boss.def, hero.crit, { forceCrit: candyCritNow, atkBuffTurns: b.atkBuffTurns, bossBreakTurns: b.bossBreakTurns });
      b.bossHp = Math.max(0, b.bossHp - hit.dmg);
      b.mp = Math.min(3, b.mp + 1);
      turnLogs.push(`⚔️ Lucy 揮出勇者斬擊！造成 ${hit.dmg} 傷害${hit.isCrit ? ' 💥暴擊！' : ''}（能量 +1）`);
    } else if (actionType === 'skill') {
      if (b.mp < 2) return;
      b.mp -= 2;
      const sk = hero.pet.petSkill;
      const isWeakCounter = Array.isArray(boss.weakSkills) && boss.weakSkills.includes(sk.id);
      const weakMult = isWeakCounter ? 1.35 : 1.0;
      const potionMult = b.potionUlt ? 1.5 : 1.0;
      b.potionUlt = false;
      const scaledMult = sk.mult * hero.petSkillScale * weakMult * setCounterMult * potionMult;
      const hit = calcHeroDmg(hero.atk, scaledMult, boss.def, hero.crit, {
        forceCrit: candyCritNow,
        atkBuffTurns: b.atkBuffTurns,
        bossBreakTurns: b.bossBreakTurns,
        bonusCrit: sk.bonusCrit || 0
      });
      b.bossHp = Math.max(0, b.bossHp - hit.dmg);
      let extraDesc = (isWeakCounter ? ' 🎯弱點剋制×1.35！' : '') + (potionMult > 1 ? ' 🧪藥水×1.5！' : '');
      const boostFactor = 1 + ((hero.collection && hero.collection.skillBoostPct) || 0);
      if (sk.healPct) {
        const heal = Math.round(hero.maxHp * sk.healPct * boostFactor);
        b.heroHp = Math.min(hero.maxHp, b.heroHp + heal);
        extraDesc += `・回血 +${heal}`;
      }
      if (sk.shieldPct) {
        b.shieldPct = sk.shieldPct;
        extraDesc += `・展開 ${Math.round(sk.shieldPct * 100)}% 護盾`;
      }
      if (sk.poisonBase) {
        b.poisonDmg = Math.round(sk.poisonBase * getStarMult(hero.petStar) * boostFactor * (isWeakCounter ? 1.25 : 1.0));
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
      turnLogs.push(isUltTurn ? '🛡️ Lucy 看準大招舉起滿分聖盾（減傷 75% 準備完美反擊）！' : '🛡️ Lucy 舉起滿分聖盾防禦（減傷 55%）！');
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
    const guardMode = isGuarding ? (isUltTurn ? 'ult' : 'normal') : '';
    let bossDmg = calcBossDmg(rawAtk, hero.def, guardMode, b.shieldPct);
    b.shieldPct = 0; // shield consumed on hit
    if (b.charmShield) {
      bossDmg = Math.max(1, Math.round(bossDmg * 0.10));
      b.charmShield = false;
      turnLogs.push(`🛡️ 無敵守護符發威，大幅吸收 90% 傷害！`);
    }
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
        const heal = Math.round(hero.maxHp * 0.06);
        b.heroHp = Math.min(hero.maxHp, b.heroHp + heal);
        b.mp = Math.min(3, b.mp + 2);
        turnLogs.push(`⚡ 完美格擋大招！必暴擊反擊 ${counter.dmg} 傷害 ＋ 回血 ${heal} ＋ 能量 +2！`);
      } else {
        const counter = calcHeroDmg(hero.atk, 0.25, boss.def, hero.crit, { atkBuffTurns: b.atkBuffTurns, bossBreakTurns: b.bossBreakTurns });
        b.bossHp = Math.max(0, b.bossHp - counter.dmg);
        b.mp = Math.min(3, b.mp + 1);
        turnLogs.push(`↩️ 順勢小反擊！造成 ${counter.dmg} 傷害（能量 +1）`);
      }
    }

    if (b.atkBuffTurns > 0) b.atkBuffTurns -= 1;
    if (b.bossBreakTurns > 0) b.bossBreakTurns -= 1;
    if (b.critCandyTurns > 0) b.critCandyTurns -= 1;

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
      const drop = boss.firstClearDrop || {};
      let droppedGear = null;
      if (drop.gearId && !rpg.owned.includes(drop.gearId)) {
        rpg.owned.push(drop.gearId);
        droppedGear = { cat: drop.gearCat, id: drop.gearId, name: drop.gearName };
      }
      const coinsGain = boss.rewardCoins + (isFirst ? boss.firstClearCoins : 0);
      const xpGain = 80 + boss.lv * 4;
      rpg.coins += coinsGain;
      rpg.xp += xpGain;
      rpg.tickets += boss.rewardTickets;
      rpg.monstersDefeated = (rpg.monstersDefeated || 0) + 1;
      if (getLevelInfo(rpg.xp).level > beforeLv) rpg.coins += 100;
      rpg.updatedAt = Date.now();
      b.ended = 'win';
      const gearTag = droppedGear ? ` ＋ 🎁爆出魔王限定【${droppedGear.name}】！` : (isFirst ? `（首殺稱號：${drop.label}！）` : '');
      b.summaryText = `🏆 討伐勝利！擊敗【${boss.name}】！獲得 🪙 +${coinsGain} 金幣、+${xpGain} EXP、🔎 +${boss.rewardTickets} 張破案券${gearTag}`;
      turnLogs.unshift(b.summaryText);
      if (window.App && typeof window.App.playFanfare === 'function') window.App.playFanfare();
      showToast(`🏆 擊敗 ${boss.name}！${droppedGear ? `爆出限定【${droppedGear.name}】！` : `獲贈 🔎 +${boss.rewardTickets} 張偵探破案券！`}`, 'levelup');
      if (droppedGear) {
        showPrizePopup({
          badge: '⚔️ 魔王首殺爆出限定神裝！',
          title: `擊敗 ${boss.name}，奪得【${droppedGear.name}】！`,
          subtitle: '這是商店絕對買不到的魔王專屬限定戰利品，已永久加入衣櫃收藏加成！',
          gearCat: droppedGear.cat,
          gearId: droppedGear.id,
          lines: [
            `🎁 魔王專屬掉落：【${droppedGear.name}】`,
            `👑 首殺榮譽稱號：【${drop.label}】`,
            `🪙 討伐獎金 +${coinsGain} 金幣・🔎 破案券 +${boss.rewardTickets}`
          ]
        });
      }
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

    const itemsInv = ensureItemsObj(rpg.items);
    const buffPills = [];
    if (b.potionUlt) buffPills.push('🧪 必殺×1.5 充能中');
    if (b.charmShield) buffPills.push('🛡️ 90% 守護符生效中');
    if (b.critCandyTurns > 0) buffPills.push(`🍀 必暴糖果剩 ${b.critCandyTurns} 回合`);
    const buffsHtml = buffPills.length > 0
      ? `<div class="arena-buff-pills">${buffPills.map((t) => `<span class="arena-buff-pill">${escapeHtml(t)}</span>`).join('')}</div>` : '';
    const itemBarHtml = b.ended ? '' : `
      <div class="arena-items-bar">
        <span style="font-weight:900;font-size:0.82rem;color:#92400E;">🎒 戰鬥道具（不耗回合）：</span>
        ${Object.values(BATTLE_ITEMS).map((bi) => {
          const cnt = itemsInv[bi.id] || 0;
          const activeNow = (bi.id === 'potion_ult' && b.potionUlt) || (bi.id === 'charm_shield' && b.charmShield);
          return `<button type="button" class="arena-item-btn" ${cnt <= 0 || activeNow ? 'disabled' : ''} onclick="LucyRPG.useArenaItem('${bi.id}')" title="${escapeHtml(bi.desc)}">${bi.icon} ${escapeHtml(bi.name)} ×${cnt}</button>`;
        }).join('')}
      </div>`;

    const actionsHtml = b.ended
      ? `<div class="arena-result-box ${b.ended === 'win' ? 'is-win' : 'is-lose'}">
           <div style="font-weight:900;margin-bottom:10px;">${escapeHtml(b.summaryText)}</div>
           <div style="display:flex;gap:8px;flex-wrap:wrap;">
             <button type="button" class="btn btn-primary" onclick="LucyRPG.exitBossFight()">📋 回到魔王名單</button>
             <button type="button" class="btn btn-gold" onclick="LucyRPG.closeArena();LucyRPG.openShop()">🛍️ 去商店強化升星</button>
           </div>
         </div>`
      : `${buffsHtml}${itemBarHtml}<div class="arena-actions">
           <button type="button" class="btn btn-primary" onclick="LucyRPG.arenaAction('attack')">⚔️ 勇者斬擊<br><small>普攻＋能量 +1</small></button>
           <button type="button" class="btn btn-gold" ${b.mp < 2 ? 'disabled' : ''} onclick="LucyRPG.arenaAction('skill')">✨ ${escapeHtml(sk.name)}<br><small>耗 2 能量（目前 ${b.mp}/3）</small></button>
           <button type="button" class="btn btn-accent" onclick="LucyRPG.arenaAction('guard')">🛡️ 聖盾防禦<br><small>${isUltNow ? '⭐ 擋大招75%必暴反擊！' : '減傷 55%＋反擊'}</small></button>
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
    if (battle && !battle.ended && !confirm('戰鬥還在進行中！現在撤退會結束本場討伐且不退還討伐券喔，確定要返回嗎？')) return;
    battle = null;
    renderArena();
    resetModalScroll('arena-modal');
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
        : '👑 隱藏神探四件套（含皇家偵探總部背景）全數解鎖！快挑戰高難度密室重案！';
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
    resetModalScroll('detective-modal');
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
    resetModalScroll('detective-modal');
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

  // ================= 🏆 MEGA PRIZE HALL & 🎉 PRIZE UNBOXING MODAL =================
  function showPrizePopup(opts) {
    if (isFocusMode()) return;
    const modal = document.getElementById('prize-unbox-modal');
    const body = document.getElementById('prize-unbox-body');
    if (!modal || !body) return;
    const o = opts || {};
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    const rpg = progress ? ensureRpgState(progress) : null;

    let previewHtml = '';
    if (rpg && o.gearCat && o.gearId) {
      const previewEq = Object.assign({}, rpg.equipped || DEFAULT_EQUIPPED, { [o.gearCat]: o.gearId });
      previewHtml = `<div class="unbox-preview">${renderAvatarSvg({ equipped: previewEq }, 138)}</div>`;
    }
    const linesHtml = Array.isArray(o.lines) && o.lines.length > 0
      ? `<div class="unbox-list">${o.lines.map((l) => `<div>✨ ${escapeHtml(l)}</div>`).join('')}</div>` : '';
    const equipBtn = (o.gearCat && o.gearId)
      ? `<button type="button" class="btn btn-gold" onclick="LucyRPG.equipFromPopup('${escapeHtml(o.gearCat)}','${escapeHtml(o.gearId)}')">👗 立刻穿戴亮相！</button>` : '';

    body.innerHTML = `
      <div class="unbox-badge">${escapeHtml(o.badge || '🎉 恭喜獲得專屬獎品！')}</div>
      <h3 id="prize-unbox-title" style="margin:4px 0 6px;">${escapeHtml(o.title || '開箱成功！')}</h3>
      <p class="muted" style="margin:0 0 8px;font-size:0.88rem;">${escapeHtml(o.subtitle || '獎勵已永久收進背包！')}</p>
      ${previewHtml}
      ${linesHtml}
      <div class="unbox-actions">
        ${equipBtn}
        <button type="button" class="btn btn-primary" onclick="LucyRPG.closePrizePopup()">收進背包繼續衝刺！</button>
      </div>
    `;
    modal.classList.remove('hidden');
  }

  function closePrizePopup() {
    const modal = document.getElementById('prize-unbox-modal');
    if (modal) modal.classList.add('hidden');
  }

  function equipFromPopup(cat, itemId) {
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!progress) return;
    const rpg = ensureRpgState(progress);
    if (rpg.owned.includes(itemId) && CATALOG[cat]) {
      rpg.equipped[cat] = itemId;
      rpg.updatedAt = Date.now();
      if (window.App && typeof window.App.saveAndRefreshRpg === 'function') window.App.saveAndRefreshRpg();
      showToast('✨ 已換上最新限定大獎外觀啦！', 'levelup');
    }
    closePrizePopup();
    const prizeHall = document.getElementById('prize-hall-modal');
    if (prizeHall && !prizeHall.classList.contains('hidden')) renderPrizeHall();
  }

  function renderPrizeHall() {
    const body = document.getElementById('prize-hall-body');
    const progress = window.App && window.App.getProgress ? window.App.getProgress() : null;
    if (!body || !progress) return;
    const rpg = ensureRpgState(progress);
    const ownedSet = new Set(rpg.owned || []);
    const pStat = getExclusivePrizeSummary(rpg);
    const dq = getDailyQuestStatus(progress);
    const m = getMilestoneMetrics(progress);
    const itemsInv = ensureItemsObj(rpg.items);
    const solvedCases = (rpg.solvedCases || []).length;

    const dailyHtml = dq.quests.map((q) => {
      const cls = q.claimed ? 'is-won' : (q.claimable ? 'is-ready' : '');
      const btn = q.claimed
        ? '<span class="pill pill-unit">✅ 今日已領</span>'
        : (q.claimable
          ? `<button type="button" class="btn btn-sm btn-gold" onclick="LucyRPG.claimDailyQuest('${q.id}')">🎁 立刻開箱領獎！</button>`
          : `<span class="muted" style="font-size:0.78rem;">進度：${escapeHtml(q.progressText)}</span>`);
      return `<div class="prize-card ${cls}">
        <div>
          <div class="prize-card-head"><span>${escapeHtml(q.title)}</span><span>${escapeHtml(q.progressText)}</span></div>
          <div class="muted" style="font-size:0.78rem;margin:3px 0;">條件：${escapeHtml(q.shortLabel)}</div>
          <div style="font-size:0.8rem;font-weight:800;color:#B45309;">獎品：${escapeHtml(q.rewardText)}</div>
        </div>
        <div style="margin-top:4px;">${btn}</div>
      </div>`;
    }).join('');

    const msHtml = MILESTONE_PRIZES.map((p) => {
      const won = ownedSet.has(p.gearId);
      const cur = (p.id === 'ms_first100' || p.id === 'ms_triple100') ? m.perfectCount
        : (p.id === 'ms_big20_90' ? m.big20HighCount : m.graduatedCount);
      return `<div class="prize-card ${won ? 'is-won' : ''}">
        <div>
          <div class="prize-card-head"><span>${escapeHtml(p.gearName)}</span><span>${won ? '✅ 已獲得' : `${Math.min(p.target, cur)}/${p.target}`}</span></div>
          <div class="muted" style="font-size:0.78rem;margin:3px 0;">${escapeHtml(p.title)}：${escapeHtml(p.condText)}</div>
        </div>
        <div>${won ? `<button type="button" class="btn btn-sm btn-primary" onclick="LucyRPG.equipFromPopup('${p.cat}','${p.gearId}')">👗 穿戴這件大獎</button>` : '<span class="muted" style="font-size:0.76rem;">🔒 達成條件立即自動彈窗開箱！</span>'}</div>
      </div>`;
    }).join('');

    const bossHtml = BOSS_ROSTER.map((b) => {
      const d = b.firstClearDrop || {};
      const won = d.gearId && ownedSet.has(d.gearId);
      return `<div class="prize-card ${won ? 'is-won' : ''}">
        <div>
          <div class="prize-card-head"><span>${escapeHtml(d.gearName || d.label)}</span><span>${won ? '✅ 已爆出' : '🔒 未討伐'}</span></div>
          <div class="muted" style="font-size:0.78rem;margin:3px 0;">擊敗 ${escapeHtml(b.name)}（Lv.${b.lv}）首殺必掉！</div>
        </div>
        <div>${won ? `<button type="button" class="btn btn-sm btn-primary" onclick="LucyRPG.equipFromPopup('${d.gearCat}','${d.gearId}')">👗 穿戴這件大獎</button>` : '<button type="button" class="btn btn-sm btn-outline" onclick="LucyRPG.closePrizeHall();LucyRPG.openArena()">⚔️ 前往魔王競技場</button>'}</div>
      </div>`;
    }).join('');

    const boxAndDet = DAILY_BOX_POOL.map((it) => {
      const won = ownedSet.has(it.id);
      return `<div class="prize-card ${won ? 'is-won' : ''}">
        <div>
          <div class="prize-card-head"><span>${escapeHtml(it.name)}</span><span>${won ? '✅ 已開出' : '🎁 每日盲盒'}</span></div>
          <div class="muted" style="font-size:0.78rem;margin:3px 0;">完成每日「錯題畢業/40題」或「60題/完4項」開箱必中（不重複）！</div>
        </div>
        <div>${won ? `<button type="button" class="btn btn-sm btn-primary" onclick="LucyRPG.equipFromPopup('${it.cat}','${it.id}')">👗 穿戴這件大獎</button>` : '<span class="muted" style="font-size:0.76rem;">🎁 每日開箱免費抽！</span>'}</div>
      </div>`;
    }).concat(ACHIEVEMENT_GEAR.map((a) => {
      const won = ownedSet.has(a.id);
      return `<div class="prize-card ${won ? 'is-won' : ''}">
        <div>
          <div class="prize-card-head"><span>${escapeHtml(a.name)}</span><span>${won ? '✅ 已解鎖' : `🔎 ${solvedCases}/${a.cases}案`}</span></div>
          <div class="muted" style="font-size:0.78rem;margin:3px 0;">科學偵探事務所累計破滿 ${a.cases} 案免費領取！</div>
        </div>
        <div>${won ? `<button type="button" class="btn btn-sm btn-primary" onclick="LucyRPG.equipFromPopup('${a.cat}','${a.id}')">👗 穿戴這件大獎</button>` : '<button type="button" class="btn btn-sm btn-outline" onclick="LucyRPG.closePrizeHall();LucyRPG.openDetective()">🔎 前往偵探所</button>'}</div>
      </div>`;
    })).join('');

    body.innerHTML = `
      <div class="prize-summary-bar">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <strong>🏆 免費限定獎品收藏：${pStat.won} / ${pStat.total} 件（商店買不到・每件都永久加收藏戰力！）</strong>
          <span class="rpg-coin-pill">🎒 戰鬥道具：🧪×${itemsInv.potion_ult} ｜ 🛡️×${itemsInv.charm_shield} ｜ 🍀×${itemsInv.candy_crit}</span>
        </div>
        <div class="muted" style="font-size:0.82rem;margin-top:4px;">💡 秘訣：任一場 ≥5 題拿 <strong>100 分</strong> 或單場 <strong>≥20 題達 85 分</strong>，不只解鎖限定大獎，還會立刻隨機掉落 1 個打王神道具！</div>
      </div>
      <div class="prize-sec-title">🎁 今日 6 大每日懸賞獎品箱（今日可領：${dq.claimableCount} 個）</div>
      <div class="prize-grid">${dailyHtml}</div>
      <div class="prize-sec-title">💯 高分＆破關懸賞限定大獎（20題高分／100分滿分／清錯題）</div>
      <div class="prize-grid">${msHtml}</div>
      <div class="prize-sec-title">⚔️ 7 階魔王首殺必掉限定裝備＆神獸</div>
      <div class="prize-grid">${bossHtml}</div>
      <div class="prize-sec-title">🎉 每日盲盒限定（5 件）＆ 科學偵探所破案限定（6 件）</div>
      <div class="prize-grid">${boxAndDet}</div>
    `;
  }

  function openPrizeHall() {
    if (isFocusMode()) return;
    const modal = document.getElementById('prize-hall-modal');
    if (!modal) return;
    renderPrizeHall();
    modal.classList.remove('hidden');
    resetModalScroll('prize-hall-modal');
  }

  function closePrizeHall() {
    const modal = document.getElementById('prize-hall-modal');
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
    const hallModal = document.getElementById('prize-hall-modal');
    if (hallModal) hallModal.addEventListener('click', (e) => { if (e.target === hallModal) closePrizeHall(); });
    const unboxModal = document.getElementById('prize-unbox-modal');
    if (unboxModal) unboxModal.addEventListener('click', (e) => { if (e.target === unboxModal) closePrizePopup(); });
  }

  window.LucyRPG = {
    CATALOG,
    BOSS_ROSTER,
    ACHIEVEMENT_GEAR,
    DAILY_QUESTS,
    BATTLE_ITEMS,
    DAILY_BOX_POOL,
    MILESTONE_PRIZES,
    SET_BONUSES,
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
    getCollectionInfo,
    getExclusivePrizeSummary,
    isMythicUnlocked,
    computeHeroStats,
    getDailyQuestStatus,
    claimDailyQuest,
    renderDailyQuests,
    getTrophyCodexSummary,
    renderTrophyCodexHtml,
    equipBossTitle,
    renderAvatarSvg,
    renderBossSvg,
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
    useArenaItem,
    arenaAction,
    exitBossFight,
    openPrizeHall,
    closePrizeHall,
    showPrizePopup,
    closePrizePopup,
    equipFromPopup,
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
