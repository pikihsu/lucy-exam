/**
 * 全四科動態變形題引擎 (Variant Engine v3.0)
 * v3.0 重大升級：
 * 1. 修復 generateBatch 永遠只抽第一個題型的 Bug，改為洗牌輪抽並支援單元過濾 (unitIds)
 * 2. 修復 generateForQuestion 跨觀念錯配（嚴格比對 CONCEPT_TO_GEN，絕不張冠李戴亂畢業！）
 * 3. 新增 7 個核心觀念動態生成器（共 16 個非數學動態生成器 + 21 個數學生成器 = 37 大動態題型！）
 * 4. 修復 QA 稽核問題：移除中性洗碗精、修正邵族農曆3月、修正原住民/老街陷阱不出現重複名稱、擴充多音字池
 */
(function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  // ========================
  // 1. 自然科動態變形題生成器（6 大題型，涵蓋 U3 & U4）
  // ========================
  const ACID_ITEMS = [
    { name: '檸檬汁', note: '含有檸檬酸，屬於酸性' },
    { name: '食用白醋', note: '含有醋酸，屬於酸性' },
    { name: '乳酸飲料', note: '含有乳酸，屬於酸性' },
    { name: '汽水', note: '溶有二氧化碳，屬於酸性' },
    { name: '檸檬酸溶液', note: '明顯酸性物質' }
  ];
  const BASE_ITEMS = [
    { name: '小蘇打溶液', note: '常見鹼性溶液，摸起來滑滑的' },
    { name: '肥皂水', note: '常見鹼性清潔水溶液' },
    { name: '製作鹼粽用的鹼水', note: '鹼性食品添加液' },
    { name: '石灰水', note: '鹼性水溶液' }
  ];
  const NEUTRAL_ITEMS = [
    { name: '純白開水', note: '中性，不會使紫色高麗菜汁變色' },
    { name: '食鹽水', note: '中性，維持原本紫色' },
    { name: '砂糖水', note: '中性水溶液，不改變指示劑顏色' }
  ];

  function genSciAcidBase() {
    const askBase = Math.random() < 0.5;
    if (askBase) {
      const correct = pick(BASE_ITEMS);
      const wrongs = shuffle(ACID_ITEMS.concat(NEUTRAL_ITEMS)).slice(0, 3);
      const opts = shuffle([correct, ...wrongs]);
      return {
        id: uid('dyn-sci-ab'), subjectId: 'science', subjectName: '自然',
        unit: 'U3', difficulty: 'hard', type: 'single',
        concept: '紫色高麗菜汁檢驗酸鹼（動態變形）', conceptGroup: 'sci-acid-base-indicator',
        source: '🎲 自然動態變形題', isDynamic: true, isVariant: true,
        prompt: '把紫色高麗菜汁滴入下列哪一杯溶液中，顏色最可能會變成「藍綠色（或偏綠色系）」？',
        options: opts.map((x) => x.name),
        answer: opts.indexOf(correct),
        explanation: `紫色高麗菜汁遇「鹼性」變藍綠色、遇「酸性」變紅色、遇「中性」維持紫色。「${correct.name}」${correct.note}，所以會變藍綠色！`
      };
    }
    const correct = pick(ACID_ITEMS);
    const wrongs = shuffle(BASE_ITEMS.concat(NEUTRAL_ITEMS)).slice(0, 3);
    const opts = shuffle([correct, ...wrongs]);
    return {
      id: uid('dyn-sci-ab'), subjectId: 'science', subjectName: '自然',
      unit: 'U3', difficulty: 'hard', type: 'single',
      concept: '紫色高麗菜汁檢驗酸鹼（動態變形）', conceptGroup: 'sci-acid-base-indicator',
      source: '🎲 自然動態變形題', isDynamic: true, isVariant: true,
      prompt: '把紫色高麗菜汁滴入下列哪一杯溶液中，顏色最可能會變成「紅色（或粉紅色系）」？',
      options: opts.map((x) => x.name),
      answer: opts.indexOf(correct),
      explanation: `紫色高麗菜汁遇「酸性」會變紅色系。「${correct.name}」${correct.note}，因此呈現紅色系！`
    };
  }

  const REV_ITEMS = ['巧克力塊受熱融化', '奶油塊加熱變液態', '冰塊在室溫融化成水', '冰淇淋融化成液體', '蠟燭的蠟油受熱融化'];
  const IRREV_ITEMS = ['玉米粒加熱變成爆米花', '生雞蛋煎成荷包蛋', '生肉片烤熟變色', '白紙點火燃燒成黑灰', '吐司烤焦變黑', '麵團發酵烤成麵包'];

  function genSciTempReversible() {
    const askRev = Math.random() < 0.5;
    const correct = pick(askRev ? REV_ITEMS : IRREV_ITEMS);
    const wrongs = shuffle(askRev ? IRREV_ITEMS : REV_ITEMS).slice(0, 3);
    const opts = shuffle([correct, ...wrongs]);
    return {
      id: uid('dyn-sci-tr'), subjectId: 'science', subjectName: '自然',
      unit: 'U3', difficulty: 'medium', type: 'single',
      concept: '溫度變化可逆與不可逆（動態變形）', conceptGroup: 'sci-temp-reversible',
      source: '🎲 自然動態變形題', isDynamic: true, isVariant: true,
      prompt: askRev
        ? '下列哪一種物質受熱發生變化後，當溫度「降回原本的低溫」時，仍然「可以回復」原本的形態？'
        : '下列哪一種物質受熱後的變化，即使溫度降回原來溫度，也「無法回復」原本的模樣？',
      options: opts,
      answer: opts.indexOf(correct),
      explanation: askRev
        ? `「${correct}」屬於融化形態變化，降溫凝固後可回復原狀；其餘三項性質已改變，無法回復。`
        : `「${correct}」受熱後性質已永久改變（不可回復）；其他三項降溫後皆能重新凝固回復固態。`
    };
  }

  function genSciMatterCause() {
    const cases = [
      {
        prompt: '製作麵包時麵團會變得蓬鬆膨脹，主要是受到下列哪一種因素影響？',
        options: ['加入酵母菌並在適當溫度（25℃～30℃）下發酵', '加入鹼水讓麵粉變色', '放進零下 18℃ 的冷凍庫低溫定型', '用手電筒強光長時間照射'],
        answer: 0,
        explanation: '麵團膨脹是酵母菌在溫暖室溫（約 25℃～30℃）下進行發酵作用產生氣體的結果，太冷會休眠、太燙會死亡。'
      },
      {
        prompt: '下列哪一種保存方式「最容易」讓鐵釘加速氧化生鏽？',
        options: ['浸泡在酸性檸檬水中並接觸空氣', '完全塗上一層厚厚的防鏽油漆', '擦乾後放進抽真空的密封乾燥罐', '擦乾後放在乾燥陰涼的抽屜裡'],
        answer: 0,
        explanation: '水分、空氣（氧氣）、溫度與酸鹼性都會影響鐵生鏽！同時接觸水、空氣與酸性物質會讓鐵鏽得特別快。'
      },
      {
        prompt: '家庭清潔時，想去除熱水瓶內壁的白色水垢以及瓦斯爐上的油汙，分別最適合使用哪兩種物質？',
        options: ['檸檬酸除水垢、小蘇打去油汙', '小蘇打除水垢、檸檬酸去油汙', '白開水除水垢、食鹽水去油汙', '砂糖水除水垢、白醋去油汙'],
        answer: 0,
        explanation: '居家清潔必背口訣：「酸性檸檬酸（或醋）除水垢」、「鹼性小蘇打去油汙」！'
      }
    ];
    const c = pick(cases);
    return {
      id: uid('dyn-sci-mc'), subjectId: 'science', subjectName: '自然',
      unit: 'U3', difficulty: 'hard', type: 'single',
      concept: '物質變化因素與酸鹼應用（動態變形）', conceptGroup: 'sci-matter-cause',
      source: '🎲 自然動態變形題', isDynamic: true, isVariant: true,
      ...c
    };
  }

  const LIGHT_REFLECT = ['轉角處的凸面反光鏡', '稻草人身上掛光碟片驅鳥', '夜間交通警察穿的反光背心', '平靜湖面映出山巒倒影', '汽車擋風玻璃的銀色反光遮陽罩', '萬花筒裡千變萬化的圖案'];
  const LIGHT_STRAIGHT = ['手電筒照向玩偶在後方產生影子', '門縫中透出筆直的陽光光束', '雷射筆射出一直線指示簡報位置', '夜晚汽車頭燈向前射出筆直光柱'];
  const SOUND_ONLY = ['垃圾車播放音樂提醒民眾倒垃圾', '手機使用語音輸入法打字', '博物館語音導覽機解說展品', '收聽 Podcast 網路廣播節目'];
  const SOUND_AND_LIGHT = ['警車閃爍紅藍警示燈並鳴笛', '平交道響起噹噹聲並閃爍紅燈', '救護車閃燈同時拉響警笛', '跨年煙火在夜空綻放光芒與巨響'];

  function genSciSoundLight() {
    const mode = pick(['reflect', 'straight', 'both']);
    if (mode === 'reflect') {
      const c = pick(LIGHT_REFLECT);
      const w = shuffle([...LIGHT_STRAIGHT, ...SOUND_ONLY]).slice(0, 3);
      const opts = shuffle([c, ...w]);
      return {
        id: uid('dyn-sci-sl'), subjectId: 'science', subjectName: '自然',
        unit: 'U4', difficulty: 'hard', type: 'single',
        concept: '光的反射現象辨析（動態變形）', conceptGroup: 'sci-light-reflect',
        source: '🎲 自然動態變形題', isDynamic: true, isVariant: true,
        prompt: '下列哪一個生活現象或物品，主要是利用「光的反射」原理？',
        options: opts, answer: opts.indexOf(c),
        explanation: `「${c}」是利用光滑表面把光線反射出去（光的反射）；其他選項屬於光的直進或聲音的應用。`
      };
    }
    if (mode === 'straight') {
      const c = pick(LIGHT_STRAIGHT);
      const w = shuffle([...LIGHT_REFLECT, ...SOUND_ONLY]).slice(0, 3);
      const opts = shuffle([c, ...w]);
      return {
        id: uid('dyn-sci-sl'), subjectId: 'science', subjectName: '自然',
        unit: 'U4', difficulty: 'hard', type: 'single',
        concept: '光的直進現象辨析（動態變形）', conceptGroup: 'sci-light-straight',
        source: '🎲 自然動態變形題', isDynamic: true, isVariant: true,
        prompt: '下列哪一個生活現象，最能證明「光是沿著直線前進（光的直進）」？',
        options: opts, answer: opts.indexOf(c),
        explanation: `「${c}」正是光的直進特性所造成的現象！`
      };
    }
    const c = pick(SOUND_AND_LIGHT);
    const w = shuffle([...SOUND_ONLY, ...LIGHT_REFLECT]).slice(0, 3);
    const opts = shuffle([c, ...w]);
    return {
      id: uid('dyn-sci-sl'), subjectId: 'science', subjectName: '自然',
      unit: 'U4', difficulty: 'medium', type: 'single',
      concept: '聲與光結合應用（動態變形）', conceptGroup: 'sci-sound-light-app',
      source: '🎲 自然動態變形題', isDynamic: true, isVariant: true,
      prompt: '下列哪一個例子同時結合了「聲音」和「光」兩種應用？',
      options: opts, answer: opts.indexOf(c),
      explanation: `「${c}」同時運用了發光視覺警示與聲音聽覺提醒，屬於聲光結合的應用！`
    };
  }

  function genSciSoundMedium() {
    const scenarios = [
      { ctx: '耳朵貼著木頭桌面，聽見同學輕敲桌腳的聲音', ans: '固體', exp: '桌面屬於固體，聲音透過固體傳播得相當清楚！' },
      { ctx: '潛入游泳池水裡，聽見岸上教練敲擊水中三角鐵的聲音', ans: '液體', exp: '水屬於液體，聲音在水中依然可以傳播！' },
      { ctx: '坐在教室裡，聽見操場廣播傳來的集合通知聲', ans: '氣體', exp: '空氣屬於氣體，日常對話與廣播主要靠空氣傳播！' },
      { ctx: '太空人在沒有空氣的外太空直接開口大喊，旁邊同伴聽不見', ans: '真空（無介質無法傳聲）', exp: '外太空幾乎是真空，缺少固體、液體或氣體等傳播介質，因此聲音無法傳遞！' }
    ];
    const target = pick(scenarios);
    const allOpts = ['固體', '液體', '氣體', '真空（無介質無法傳聲）'];
    const opts = shuffle(allOpts);
    return {
      id: uid('dyn-sci-sm'), subjectId: 'science', subjectName: '自然',
      unit: 'U4', difficulty: 'medium', type: 'single',
      concept: '聲音傳播介質（動態變形）', conceptGroup: 'sci-sound-medium',
      source: '🎲 自然動態變形題', isDynamic: true, isVariant: true,
      prompt: `情境：「${target.ctx}」。請問這與聲音透過哪一種介質（或狀態）有關？`,
      options: opts, answer: opts.indexOf(target.ans),
      explanation: target.exp
    };
  }

  function genSciLightSource() {
    const sources = ['打開的手電筒', '燃燒中的蠟燭火苗', '夜晚點亮的路燈', '綻放光芒的煙火', '發光中的螢火蟲'];
    const nonSources = ['皎潔的滿月', '光滑的平面鏡', '道路轉角的凸面反光鏡', '反光背心', '閃閃發亮的光碟片'];
    const askTrue = Math.random() < 0.5;
    const c = pick(askTrue ? sources : nonSources);
    const w = shuffle(askTrue ? nonSources : sources).slice(0, 3);
    const opts = shuffle([c, ...w]);
    return {
      id: uid('dyn-sci-ls'), subjectId: 'science', subjectName: '自然',
      unit: 'U4', difficulty: 'hard', type: 'single',
      concept: '光源與反光物體辨析（動態變形）', conceptGroup: 'sci-light-source',
      source: '🎲 自然動態變形題', isDynamic: true, isVariant: true,
      prompt: askTrue
        ? '在完全漆黑的環境中，下列哪一個物體能自己發光，屬於真正的「光源」？'
        : '下列哪一個物體「不是」光源，本身不會發光，而是靠反射其他光線才亮起來？',
      options: opts, answer: opts.indexOf(c),
      explanation: askTrue
        ? `「${c}」能自己發出光線，是真正的光源；其餘三項都是反射光線的物體！`
        : `「${c}」本身不會發光，只是反射太陽光或燈光，所以不是光源！`
    };
  }

  // ========================
  // 2. 社會科動態變形題生成器（5 大題型，純 U3 & U4 期末範圍）
  // ========================
  const TRIBE_FESTIVALS = [
    { tribe: '布農族', item: '木刻畫曆（板曆）與打耳祭', desc: '用刀子在木板上刻畫符號記錄農事與祭典作息' },
    { tribe: '鄒族', item: '戰祭（Mayasvi）', desc: '過去祈求征戰勝利，現在祈求天神保佑與祝福' },
    { tribe: '排灣族', item: '五年祭', desc: '迎接祖靈每五年回部落探訪子孫，表達感謝與追念' },
    { tribe: '卑南族', item: '大獵祭', desc: '長老帶領男子狩獵考驗，傳承狩獵技巧與文化' },
    { tribe: '阿美族', item: '豐年祭', desc: '透過傳統歌舞與祭典，感謝上天與祖靈賜予豐收' },
    { tribe: '邵族', item: '播種祭', desc: '春季（農曆 3 月）舉行，祈求農作物順利成長豐收' },
    { tribe: '達悟族（雅美族）', item: '飛魚祭與飛魚終食祭', desc: '規範捕撈與食用飛魚的季節，展現永續海洋智慧' },
    { tribe: '泰雅族', item: '彩虹橋祖靈信仰', desc: '相信生前成為有用的人，死後可通過彩虹橋與祖靈相聚' },
    { tribe: '魯凱族', item: '冬季打獵傳統', desc: '冬天氣溫寒冷，捕獲的獵物較容易保存且避開繁殖期' },
    { tribe: '太魯閣族', item: '祖靈祭', desc: '作物收成後準備豬肉與農作祭拜祖靈，祈求明年豐收' }
  ];

  // 已修 QA 問題：從剩餘未出現的第 5 族借用名字，確保 4 個選項絕不出現重複族名！
  function genSocTribeTrap() {
    const pool = shuffle(TRIBE_FESTIVALS);
    const picked = pool.slice(0, 4);
    const spare = pool[4];
    const trapIdx = Math.floor(Math.random() * 4);
    const opts = picked.map((p, idx) =>
      idx === trapIdx
        ? `${spare.tribe} — ${p.item}（${p.desc}）`
        : `${p.tribe} — ${p.item}（${p.desc}）`
    );
    return {
      id: uid('dyn-soc-tr'), subjectId: 'social', subjectName: '社會',
      unit: 'U4', difficulty: 'hard', type: 'single',
      concept: '原住民族祭典與文化辨析（動態變形）', conceptGroup: 'soc-festival-indigenous',
      source: '🎲 社會動態變形題', isDynamic: true, isVariant: true,
      prompt: '下列哪一項「原住民族與傳統文化／祭典」的配對是「錯誤」的？',
      options: opts,
      answer: trapIdx,
      explanation: `「${picked[trapIdx].item}」其實是「${picked[trapIdx].tribe}」的文化特色，並不是 ${spare.tribe} 喔！`
    };
  }

  const HOLIDAY_GROUPS = {
    '人生不同階段的節日': ['兒童節（4/4）', '青年節（3/29）', '母親節（5月第二個星期日）', '父親節（8/8）'],
    '各行各業的節日': ['勞動節（5/1）', '警察節（6/15）', '教師節（9/28）', '軍人節（9/3）'],
    '國家重要節日': ['開國紀念日（1/1）', '和平紀念日（2/28）', '國慶日（10/10）'],
    '與議題相關的節日': ['世界地球日（4/22）', '世界閱讀日（4/23）', '世界水資源日（3/22）']
  };

  function genSocHolidayClass() {
    const groupNames = Object.keys(HOLIDAY_GROUPS);
    const mainGroup = pick(groupNames);
    const otherGroup = pick(groupNames.filter((g) => g !== mainGroup));
    const threes = shuffle(HOLIDAY_GROUPS[mainGroup]).slice(0, 3);
    const intruder = pick(HOLIDAY_GROUPS[otherGroup]);
    const opts = shuffle([...threes, intruder]);
    return {
      id: uid('dyn-soc-hl'), subjectId: 'social', subjectName: '社會',
      unit: 'U4', difficulty: 'hard', type: 'single',
      concept: '現代節日分類判別（動態變形）', conceptGroup: 'soc-modern-holiday',
      source: '🎲 社會動態變形題', isDynamic: true, isVariant: true,
      prompt: `下列哪一個現代節日「不屬於」『${mainGroup}』？`,
      options: opts,
      answer: opts.indexOf(intruder),
      explanation: `「${intruder}」屬於「${otherGroup}」，其餘三個皆屬於「${mainGroup}」！`
    };
  }

  const OLD_STREETS = [
    { name: '彰化鹿港老街', fact: '鄰近天后宮與龍山寺，保留紅磚斜屋頂閩南式建築，名產為牛舌餅' },
    { name: '新北三峽老街', fact: '擁有紅磚拱廊牌樓建築，可體驗藍染，特色點心是金牛角麵包' },
    { name: '臺中南屯老街', fact: '早期以打鐵與農具店聞名，如今傳統商店與新興特色商店並存' },
    { name: '臺南鹽水橋南老街', fact: '早期因臨近港口熱鬧繁華，後來因港口泥沙淤積而轉型沒落' },
    { name: '新竹湖口老街', fact: '昔日稱為「新街」，因鐵路地形因素改道搬遷而逐漸沉寂' },
    { name: '臺北北平西路商店街', fact: '聚集了許多印尼特色商店與餐廳，能品嘗薑黃飯等東南亞料理' }
  ];

  // 已修 QA 問題：從 6 條老街中取第 5 條名字製造陷阱，4 個選項老街名稱絕不重複！
  function genSocOldStreet() {
    const pool = shuffle(OLD_STREETS);
    const picked = pool.slice(0, 4);
    const spare = pool[4];
    const wrongIdx = Math.floor(Math.random() * 4);
    const opts = picked.map((s, i) =>
      i === wrongIdx ? `${spare.name}：${s.fact}` : `${s.name}：${s.fact}`
    );
    return {
      id: uid('dyn-soc-os'), subjectId: 'social', subjectName: '社會',
      unit: 'U3', difficulty: 'hard', type: 'single',
      concept: '臺灣老街與多元商店街比較（動態變形）', conceptGroup: 'soc-oldstreet-compare',
      source: '🎲 社會動態變形題', isDynamic: true, isVariant: true,
      prompt: '關於臺灣各地老街與特色街道的配對敘述，哪一項是「錯誤」的？',
      options: opts,
      answer: wrongIdx,
      explanation: `「${picked[wrongIdx].fact}」其實是「${picked[wrongIdx].name}」的特色，誤植成 ${spare.name} 了！`
    };
  }

  const HAN_FESTIVALS = [
    { name: '除夕', fact: '家人團圓吃圍爐飯、長輩發壓歲錢' },
    { name: '元宵節', fact: '春節尾聲，舉辦賞花燈、猜燈謎與吃湯圓' },
    { name: '清明節', fact: '依國曆節氣訂定，家人一起掃墓祭祖' },
    { name: '端午節', fact: '天氣轉熱易生蚊蟲疾病，門口插艾草、配戴香包與划龍舟' },
    { name: '中元節', fact: '祭拜無主孤魂、普渡與基隆放水燈' },
    { name: '中秋節', fact: '農曆八月十五，家人團聚賞月、吃月餅與柚子' }
  ];

  function genSocHanFestival() {
    const pool = shuffle(HAN_FESTIVALS);
    const picked = pool.slice(0, 4);
    const spare = pool[4];
    const wrongIdx = Math.floor(Math.random() * 4);
    const opts = picked.map((f, i) =>
      i === wrongIdx ? `${spare.name}：${f.fact}` : `${f.name}：${f.fact}`
    );
    return {
      id: uid('dyn-soc-hf'), subjectId: 'social', subjectName: '社會',
      unit: 'U4', difficulty: 'medium', type: 'single',
      concept: '漢人傳統節慶與習俗辨析（動態變形）', conceptGroup: 'soc-festival-han',
      source: '🎲 社會動態變形題', isDynamic: true, isVariant: true,
      prompt: '下列哪一項「漢人傳統節慶與習俗」的配對是「錯誤」的？',
      options: opts, answer: wrongIdx,
      explanation: `「${picked[wrongIdx].fact}」是「${picked[wrongIdx].name}」的習俗，不是 ${spare.name} 喔！`
    };
  }

  function genSocTempleBelief() {
    const cases = [
      {
        prompt: '關於家鄉傳統宗教信仰與現代變遷，下列哪一個說法是「正確」的？',
        options: [
          '臺灣最常見的廟宇是土地公廟（福德正神），現代提倡減香是為響應環保',
          '早期廟宇同時擔任醫院，居民生重病都只靠廟宇治病',
          '現代人推動減香環保，代表應該改用雙手合掌取代教會做禮拜',
          '老街與廟宇毫無關聯，早期市集通常離廟宇非常遠'
        ],
        answer: 0,
        explanation: '土地公廟最常見、減香是為環保減汙且不改變不同宗教（如教會禮拜）；廟宇無治病功能，而早期市集常聚集在廟宇附近。'
      },
      {
        prompt: '家鄉社區裡住著許多不同宗教與文化背景的居民，下面哪一種做法最能展現多元文化的尊重？',
        options: [
          '招待信仰伊斯蘭教的印尼朋友時，避免準備含有豬肉的料理',
          '要求所有新住民都必須改過漢人的傳統節慶',
          '認為泰國潑水節互相潑水像在吵架，應該全面禁止',
          '只保留古老傳統店鋪，不讓任何異國餐廳進入老街'
        ],
        answer: 0,
        explanation: '尊重不同信仰飲食禁忌（如伊斯蘭教不吃豬肉）與欣賞各國文化節慶（如潑水節祝福），才是多元共融的態度。'
      }
    ];
    const c = pick(cases);
    return {
      id: uid('dyn-soc-tb'), subjectId: 'social', subjectName: '社會',
      unit: 'U3', difficulty: 'medium', type: 'single',
      concept: '信仰中心與多元宗教尊重（動態變形）', conceptGroup: 'soc-belief-temple',
      source: '🎲 社會動態變形題', isDynamic: true, isVariant: true,
      ...c
    };
  }

  // ========================
  // 3. 國語科動態變形題生成器（5 大題型）
  // ========================
  const CONFUSABLE_PAIRS = [
    { chars: '擇／譯', sentence: '哥哥選【　】當一名專業翻【　】員。', ans: '擇譯', explain: '「選擇」用手挑→手部「擇」；「翻譯」與語言有關→言部「譯」。' },
    { chars: '祈／折', sentence: '他誠心【　】求能有將功【　】罪的機會。', ans: '祈折', explain: '「祈求」與祭祀禱告有關→示部「祈」；「折罪」→手部「折」。' },
    { chars: '傅／博', sentence: '這位修繕古蹟的師【　】非常【　】學多聞。', ans: '傅博', explain: '「師傅」為人部；「博學多聞」為十部「博」。' },
    { chars: '澡／藻', sentence: '冬天在家泡【　】很舒服，海底則有隨水流搖擺的海【　】。', ans: '澡藻', explain: '「泡澡」用水→水部「澡」；「海藻」是植物→艸部「藻」。' },
    { chars: '豚／逐', sentence: '因為海洋汙染，海【　】的數量正【　】漸減少。', ans: '豚逐', explain: '「海豚」為肉（月）部；「逐漸」為辵（辶）部。' },
    { chars: '賓／爐', sentence: '主辦單位邀請貴【　】品嘗剛出【　】的手工麵包。', ans: '賓爐', explain: '「貴賓／嘉賓」為貝部；「出爐」與火有關→火部「爐」。' },
    { chars: '惱／腦', sentence: '弟弟因為忘記帶作業而十分煩【　】，動【　】筋想辦法補救。', ans: '惱腦', explain: '「煩惱」是心情困擾→心部；「頭腦」是身體器官→肉（月）部，兩字都有「囟」。' },
    { chars: '措／錯', sentence: '突如其來的停電讓大家不知所【　】，幸好沒有出任何差【　】。', ans: '措錯', explain: '「不知所措」為手部「措」；「差錯」為金部「錯」。' }
  ];

  function genChConfusable() {
    const item = pick(CONFUSABLE_PAIRS);
    const asFill = Math.random() < 0.55;
    if (asFill) {
      return {
        id: uid('dyn-ch-cf'), subjectId: 'chinese', subjectName: '國語',
        unit: 'L_ALL', difficulty: 'hard', type: 'fill',
        concept: '形近字鍵盤填空（動態變形）', conceptGroup: 'ch-confusable-1',
        source: '🎲 國語動態變形題', isDynamic: true, isVariant: true,
        prompt: `請分辨形近字「${item.chars}」，並依序輸入兩個正確的國字完成句子：\n${item.sentence}\n（中間不需空格）`,
        placeholder: '依序輸入兩個國字',
        answer: [item.ans, item.ans[0] + ' ' + item.ans[1], item.ans[0] + '、' + item.ans[1]],
        explanation: item.explain
      };
    }
    const rev = item.ans[1] + item.ans[0];
    const dup1 = item.ans[0] + item.ans[0];
    const dup2 = item.ans[1] + item.ans[1];
    const opts = shuffle([
      `${item.ans[0]} ／ ${item.ans[1]}`,
      `${rev[0]} ／ ${rev[1]}`,
      `${dup1[0]} ／ ${dup1[1]}`,
      `${dup2[0]} ／ ${dup2[1]}`
    ]);
    return {
      id: uid('dyn-ch-cf'), subjectId: 'chinese', subjectName: '國語',
      unit: 'L_ALL', difficulty: 'medium', type: 'single',
      concept: '形近字辨析選擇（動態變形）', conceptGroup: 'ch-confusable-1',
      source: '🎲 國語動態變形題', isDynamic: true, isVariant: true,
      prompt: `請選出最適合依序填入【　】中的正確國字：\n${item.sentence}`,
      options: opts,
      answer: opts.indexOf(`${item.ans[0]} ／ ${item.ans[1]}`),
      explanation: item.explain
    };
  }

  const IDIOM_BANK = [
    { idiom: '膽小如鼠', ctx: '表哥長得又高又壯，卻連一隻小蝴蝶都能把他嚇哭，真是□□□□。', explain: '比喻膽量極小、非常容易受驚嚇。' },
    { idiom: '息息相關', ctx: '海平面上升與全球氣候變遷□□□□，需要全人類共同面對。', explain: '比喻彼此關係極為密切，無法分開。' },
    { idiom: '暴跳如雷', ctx: '聽到有人惡意破壞珍貴的珊瑚礁，保育員氣得□□□□。', explain: '形容非常憤怒、大發雷霆的樣子。' },
    { idiom: '易如反掌', ctx: '這道計算題對每天練習的她來說簡直□□□□，一下子就算出來了。', explain: '比喻事情非常容易做到。' },
    { idiom: '異口同聲', ctx: '問到校外教學最喜歡哪一站，全班同學□□□□的說：「海洋館！」', explain: '形容大家說的話完全一致。' },
    { idiom: '不知所措', ctx: '小貓走失三天都找不到，主人急得□□□□，不知道該怎麼辦才好。', explain: '形容面對突發狀況驚慌失措，不知如何應對。' },
    { idiom: '忠心不二', ctx: '將軍多年來守護國家、從不背叛，對國王可說是□□□□。', explain: '形容非常忠誠，毫無二心。' },
    { idiom: '淚如雨下', ctx: '讀到故事中感人的離別片段，妹妹忍不住□□□□。', explain: '形容眼淚像下雨般流個不停，非常悲傷感動。' }
  ];

  function genChIdiom() {
    const target = pick(IDIOM_BANK);
    const wrongs = shuffle(IDIOM_BANK.filter((x) => x.idiom !== target.idiom)).slice(0, 3);
    const opts = shuffle([target, ...wrongs]);
    return {
      id: uid('dyn-ch-id'), subjectId: 'chinese', subjectName: '國語',
      unit: 'L_ALL', difficulty: 'hard', type: 'single',
      concept: '四字成語情境運用（動態變形）', conceptGroup: 'ch-idiom',
      source: '🎲 國語動態變形題', isDynamic: true, isVariant: true,
      prompt: `請選出最適合填入□□□□中的四字語詞：\n「${target.ctx}」`,
      options: opts.map((x) => x.idiom),
      answer: opts.indexOf(target),
      explanation: `「${target.idiom}」${target.explain}`
    };
  }

  const POLYPHONE_SETS = [
    { same: true, pair: '「鑽」木取火 ／ 「鑽」研學問', read: '皆讀 ㄗㄨㄢ（動詞）；名詞「鑽石」才讀 ㄗㄨㄢˋ' },
    { same: true, pair: '滿「載」而歸 ／ 「載」運漁貨', read: '皆讀 ㄗㄞˋ（裝運）；「一年半載」讀 ㄗㄞˇ' },
    { same: true, pair: '不「禁」落淚 ／ 情不自「禁」', read: '皆讀 ㄐㄧㄣ（承受、忍住）；「禁止」才讀 ㄐㄧㄣˋ' },
    { same: true, pair: '「散」文創作 ／ 鬆「散」結構', read: '皆讀 ㄙㄢˇ（鬆弛、不聚集）；「散步／解散」讀 ㄙㄢˋ' },
    { same: true, pair: '解「散」隊伍 ／ 「散」步聊天', read: '皆讀 ㄙㄢˋ（分開、出去）；「散文／鬆散」讀 ㄙㄢˇ' },
    { same: true, pair: '「重」新開始 ／ 「重」複練習', read: '皆讀 ㄔㄨㄥˊ（再次）；「重量／體重」讀 ㄓㄨㄥˋ' },
    { same: true, pair: '拍手「稱」讚 ／ 眾人「稱」頌', read: '皆讀 ㄔㄥ（讚揚）；「稱心如意」讀 ㄔㄣˋ' },
    { same: false, pair: '「散」步聊天 ／ 鬆「散」結構', read: '前者讀 ㄙㄢˋ（動作出去），後者讀 ㄙㄢˇ（鬆弛）' },
    { same: false, pair: '分「散」人群 ／ 「散」文創作', read: '前者讀 ㄙㄢˋ（分開），後者讀 ㄙㄢˇ（文體）' },
    { same: false, pair: '一年半「載」 ／ 「載」運漁貨', read: '前者讀 ㄗㄞˇ（年），後者讀 ㄗㄞˋ（裝運）' },
    { same: false, pair: '沉「沒」海底 ／ 「沒」有辦法', read: '前者讀 ㄇㄛˋ（淹沒），後者讀 ㄇㄟˊ（無）' },
    { same: false, pair: '「重」新開始 ／ 「重」量變輕', read: '前者讀 ㄔㄨㄥˊ（再次），後者讀 ㄓㄨㄥˋ（份量）' },
    { same: false, pair: '「縫」補衣服 ／ 珊瑚礁「縫」隙', read: '前者讀 ㄈㄥˊ（動詞），後者讀 ㄈㄥˋ（裂縫名詞）' },
    { same: false, pair: '挑撥離「間」 ／ 寬敞房「間」', read: '前者讀 ㄐㄧㄢˋ（離間），後者讀 ㄐㄧㄢ（空間）' },
    { same: false, pair: '新「鮮」麵包 ／ 「鮮」為人知', read: '前者讀 ㄒㄧㄢ（新鮮），後者讀 ㄒㄧㄢˇ（少）' }
  ];

  function genChPolyphone() {
    const samePool = POLYPHONE_SETS.filter((x) => x.same);
    const diffPool = POLYPHONE_SETS.filter((x) => !x.same);
    const askDiff = Math.random() < 0.45;
    const correct = pick(askDiff ? diffPool : samePool);
    const wrongs = shuffle(askDiff ? samePool : diffPool).slice(0, 3);
    const opts = shuffle([correct, ...wrongs]);
    return {
      id: uid('dyn-ch-py'), subjectId: 'chinese', subjectName: '國語',
      unit: 'L_ALL', difficulty: 'hard', type: 'single',
      concept: '多音字讀音辨析（動態變形）', conceptGroup: 'ch-polyphone',
      isTeacherChallenge: true, teacherTag: '一字多音',
      source: '🎲 國語動態變形題', isDynamic: true, isVariant: true,
      prompt: askDiff
        ? '下列哪一組語詞中，「　」裡的字讀音【完全不同】？'
        : '下列哪一組語詞中，「　」裡的字讀音「完全相同」？',
      options: opts.map((x) => x.pair),
      answer: opts.indexOf(correct),
      explanation: `正確答案：${correct.pair}（${correct.read}）。其餘三組與題目要求相反！`
    };
  }

  function genChRadical() {
    const sets = [
      { pair: '「惱」和「腦」', ans: '囟', wrongs: ['心', '月', '凶'], exp: '「惱」「腦」右側皆含「囟」，與頭腦思考、心情反應有關。' },
      { pair: '「總」和「窗」', ans: '囪', wrongs: ['穴', '心', '勿'], exp: '「總」（糹+囪+心）與「窗」（穴+囪）都含有共同部件「囪」。' },
      { pair: '「譯」「澤」「擇」', ans: '睪', wrongs: ['幸', '言', '手'], exp: '三個字右半邊都是共同聲旁部件「睪」，左邊部首決定字義！' },
      { pair: '「祈」和「折」', ans: '斤', wrongs: ['示', '手', '斥'], exp: '「祈」與「折」右側都有共同部件「斤」。' }
    ];
    const target = pick(sets);
    const opts = shuffle([target.ans, ...target.wrongs]);
    return {
      id: uid('dyn-ch-rd'), subjectId: 'chinese', subjectName: '國語',
      unit: 'L_ALL', difficulty: 'medium', type: 'single',
      concept: '字形部件推理（動態變形）', conceptGroup: 'ch-radical',
      source: '🎲 國語動態變形題', isDynamic: true, isVariant: true,
      prompt: `請問 ${target.pair} 這組國字裡，共同藏著哪一個部件？`,
      options: opts, answer: opts.indexOf(target.ans),
      explanation: target.exp
    };
  }

  function genChNoticeType() {
    const notices = [
      { type: '徵人啟事', ctx: '松鼠先生想找一位愛吃麵包的試吃員，貼出招募告示' },
      { type: '尋貓啟事', ctx: '家裡的小虎斑貓走失三天，印海報希望好心人幫忙找回' },
      { type: '失物招領啟事', ctx: '在公園長椅撿到一把藍色雨傘，貼公告請失主前來認領' },
      { type: '徵稿啟事', ctx: '學校校刊向全校同學徵求海洋保育小故事文章' }
    ];
    const target = pick(notices);
    const opts = shuffle(notices.map((n) => n.type));
    return {
      id: uid('dyn-ch-nt'), subjectId: 'chinese', subjectName: '國語',
      unit: 'L_ALL', difficulty: 'medium', type: 'single',
      concept: '統整三・啟事種類判斷（動態變形）', conceptGroup: 'ch-notice-types',
      source: '🎲 國語動態變形題', isDynamic: true, isVariant: true,
      prompt: `情境：「${target.ctx}」。請問這張公告最應該使用哪一種標題？`,
      options: opts, answer: opts.indexOf(target.type),
      explanation: `「${target.type}」最符合這個公告目的；注意「啟事」是公告，別寫成「啟示」喔！`
    };
  }

  // === v4.0 新增：自然科控制變因實驗對照表生成器 ===
  function genSciLabVariable() {
    const isRust = Math.random() < 0.5;
    if (isRust) {
      const targetWater = Math.random() < 0.5;
      const passage = '【四支鐵釘對照實驗紀錄表】\n• 甲管：浸一半自來水、開口（有水＋有空氣）\n• 乙管：完全浸入煮沸冷卻水、水面滴油並塞緊（有水＋隔絕空氣）\n• 丙管：乾燥試管放乾燥劑並塞緊（無水＋有空氣）\n• 丁管：浸一半白醋、開口（酸性液體＋有空氣）';
      const opts = shuffle(targetWater ? [
        { t: '甲管和丙管（空氣條件相同，只改變「有沒有水」）', ok: true },
        { t: '甲管和乙管（兩者都有水）', ok: false },
        { t: '乙管和丙管（水與空氣條件都不同）', ok: false },
        { t: '丙管和丁管（水與酸鹼性都不同）', ok: false }
      ] : [
        { t: '甲管和乙管（都有水，只改變「有沒有空氣」）', ok: true },
        { t: '甲管和丙管（都有空氣，只改變有沒有水）', ok: false },
        { t: '乙管和丙管（水與空氣條件都不同）', ok: false },
        { t: '甲管和丁管（改變的是液體酸鹼性）', ok: false }
      ]);
      return {
        id: uid('dyn-sci-lab'), subjectId: 'science', subjectName: '自然',
        unit: 'U3', difficulty: 'hard', type: 'single',
        concept: '鐵生鏽控制變因實驗設計（動態延伸）', conceptGroup: 'sci-matter-rust',
        isTeacherChallenge: true, teacherTag: '實驗變因',
        source: '🎲 命題老師動態變形題', isDynamic: true, isVariant: true,
        passage,
        prompt: targetWater
          ? '如果想驗證「水是不是鐵釘生鏽的必要條件」，一次只能改變一個變因，應該比較哪兩支試管？'
          : '如果想驗證「空氣是不是鐵釘生鏽的必要條件」，一次只能改變一個變因，應該比較哪兩支試管？',
        options: opts.map((x) => x.t),
        answer: opts.findIndex((x) => x.ok),
        explanation: targetWater
          ? '甲管和丙管都有空氣，唯一不同的是「有無水分」，最能驗證水的影響！'
          : '甲管和乙管都泡在水裡，唯一不同的是乙管用油層「隔絕空氣」，最能驗證空氣的影響！'
      };
    }
    const askYeast = Math.random() < 0.5;
    const passage = '【四碗麵團發酵實驗表】\n• A 碗：加酵母菌｜28℃ 溫暖室溫 → 大幅膨脹\n• B 碗：加酵母菌｜4℃ 冰箱冷藏 → 幾乎沒膨脹\n• C 碗：加酵母菌｜95℃ 滾水拌揉 → 完全沒膨脹\n• D 碗：不加酵母菌｜28℃ 溫暖室溫 → 完全沒膨脹';
    const opts = shuffle(askYeast ? [
      { t: 'A 碗和 D 碗（溫度相同，只改變「有沒有加酵母菌」）', ok: true },
      { t: 'A 碗和 B 碗（比較溫度高低）', ok: false },
      { t: 'B 碗和 D 碗（溫度和酵母菌同時改變）', ok: false },
      { t: 'C 碗和 D 碗（溫度和酵母菌同時改變）', ok: false }
    ] : [
      { t: 'A 碗和 B 碗（都加酵母菌，只改變「溫度」）', ok: true },
      { t: 'A 碗和 D 碗（溫度相同，只改變有無酵母菌）', ok: false },
      { t: 'B 碗和 D 碗（溫度和酵母菌同時改變）', ok: false },
      { t: 'C 碗和 D 碗（溫度和酵母菌同時改變）', ok: false }
    ]);
    return {
      id: uid('dyn-sci-lab'), subjectId: 'science', subjectName: '自然',
      unit: 'U3', difficulty: 'hard', type: 'single',
      concept: '酵母菌發酵控制變因實驗設計（動態延伸）', conceptGroup: 'sci-matter-yeast',
      isTeacherChallenge: true, teacherTag: '實驗變因',
      source: '🎲 命題老師動態變形題', isDynamic: true, isVariant: true,
      passage,
      prompt: askYeast
        ? '如果想驗證「麵團膨脹是不是由酵母菌引起的」，應該選擇哪兩碗對照？'
        : '如果想驗證「溫度會不會影響酵母菌讓麵團膨脹」，應該選擇哪兩碗對照？',
      options: opts.map((x) => x.t),
      answer: opts.findIndex((x) => x.ok),
      explanation: askYeast
        ? '控制溫度都是 28℃，只改變「有無加酵母菌」，所以選 A 碗和 D 碗！'
        : '兩碗都加酵母菌，只改變「溫度」（28℃ vs 4℃），所以選 A 碗和 B 碗！'
    };
  }

  // === v4.0 新增：社會科文化筆記挑刺生成器 ===
  function genSocDiarySpotError() {
    const facts = [
      { t: '達悟族（雅美族）的飛魚季有招魚祭、收藏祭、終食祭，終食祭後就不再食用飛魚。', err: '達悟族舉行完飛魚終食祭後，依然可以全年繼續捕撈並大吃新鮮飛魚。', exp: '飛魚終食祭代表飛魚季結束，之後禁止再繼續食用飛魚！' },
      { t: '布農族會在木板上刻畫圖形符號（木刻畫曆／板曆）來記錄月圓月缺與農耕狩獵時間。', err: '在木板上刻畫圖形符號的「木刻畫曆（板曆）」是由魯凱族發明的。', exp: '發明木刻畫曆（板曆）的是「布農族」；冬季低溫打獵易保存才是魯凱族！' },
      { t: '邵族在農曆 3 月春天舉辦播種祭，祈求一年作物順利生長。', err: '邵族是在每年冬天 12 月舉辦播種祭，慶祝稻米收割完畢。', exp: '邵族「播種祭」是在農曆 3 月春天舉辦，祈求播種的農作物順利長大！' },
      { t: '臺灣的清明節配合陽曆節氣（多在國曆 4 月 4 日或 5 日），越南雄王節則是依農曆三月初十。', err: '臺灣的清明節與越南雄王節每年都在國曆完全相同的同一天慶祝。', exp: '清明節依陽曆節氣（4/4 或 4/5），越南雄王節則依農曆三月初十！' },
      { t: '泰國潑水節互相溫柔潑水，象徵洗去過去厄運、祝福新年平安。', err: '泰國潑水節的潑水只是因為天氣太熱大家隨便打水仗，沒有任何祝福意義。', exp: '泰國潑水節潑水象徵「洗去厄運、祝福平安」，有深厚的祈福文化意涵！' },
      { t: '端午節、中秋節、元宵節屬於漢人傳統節慶；勞動節與教師節屬於各行各業節日。', err: '端午節、中秋節、元宵節屬於現代節日中的「外來文化節日」。', exp: '端午、中秋、元宵都是依農曆舉行的「漢人傳統節慶」，不是外來文化節日！' }
    ];
    const picked = shuffle(facts).slice(0, 4);
    const bad = picked[0];
    const items = shuffle([
      { text: bad.err, isErr: true },
      { text: picked[1].t, isErr: false },
      { text: picked[2].t, isErr: false },
      { text: picked[3].t, isErr: false }
    ]);
    return {
      id: uid('dyn-soc-diary'), subjectId: 'social', subjectName: '社會',
      unit: 'U4', difficulty: 'hard', type: 'single',
      concept: 'U4 節慶與原民文化筆記挑刺（動態延伸）', conceptGroup: 'soc-festival-indigenous',
      isTeacherChallenge: true, teacherTag: '筆記挑刺',
      source: '🎲 命題老師動態變形題', isDynamic: true, isVariant: true,
      prompt: '下面是同學寫的四條「家鄉作息與節慶」複習筆記，請問哪一條敘述【錯誤】？',
      options: items.map((x) => x.text),
      answer: items.findIndex((x) => x.isErr),
      explanation: `錯誤的是：「${bad.err}」。正確觀念：${bad.exp}`
    };
  }

  // ========================================================
  // 5. ESL 英文動態變形題生成器（使用全部 80 個官方 Phonics 高頻單字！）
  // ========================================================
  function getEslPool(unitIds) {
    const all = window.ESL_PHONICS_WORDS || [];
    if (Array.isArray(unitIds) && unitIds.length > 0) {
      const sub = all.filter((w) => unitIds.includes(w.unit));
      if (sub.length >= 4) return sub;
    }
    return all;
  }

  function genEngListenWord(unitIds) {
    const pool = getEslPool(unitIds);
    const all = window.ESL_PHONICS_WORDS || pool;
    const target = pick(pool);
    // Prefer confusing distractors from same unit or same blend!
    const sameUnit = all.filter((w) => w.word !== target.word && w.unit === target.unit);
    const others = all.filter((w) => w.word !== target.word && w.unit !== target.unit);
    const wrongs = shuffle(sameUnit).concat(shuffle(others)).slice(0, 3);
    const opts = shuffle([target, ...wrongs]);
    return {
      id: uid('dyn-eng-lw'), subjectId: 'english', subjectName: 'ESL 英文',
      unit: target.unit, difficulty: 'hard', type: 'single',
      concept: `聽力辨字（${target.blend}・動態隨機）`, conceptGroup: 'eng-listen',
      isTeacherChallenge: true, teacherTag: '聽力隨機',
      source: '🎲 🎧 ESL 聽力動態題', isDynamic: true, isVariant: true,
      audioText: `${target.word}. ${target.sent} ${target.word}.`,
      prompt: '🎧 Listening: Listen carefully to the word and sentence, then choose the word you hear.',
      options: opts.map((w) => w.word),
      answer: opts.indexOf(target),
      explanation: `正確單字是「${target.word}」（${target.zh}），複合子音：${target.blend}。例句：${target.sent}`
    };
  }

  function genEngListenSpell(unitIds) {
    const pool = getEslPool(unitIds);
    const target = pick(pool);
    const isCap = Boolean(target.caseSensitive);
    const firstHint = target.word === 'igloo' ? '（gl 在字中！）' : `（${target.blend}- 開頭）`;
    return {
      id: uid('dyn-eng-sp'), subjectId: 'english', subjectName: 'ESL 英文',
      unit: target.unit, difficulty: 'hard', type: 'fill', inputMode: 'english',
      caseSensitive: isCap,
      concept: `聽寫拼字（${target.blend}・動態隨機）`, conceptGroup: 'eng-spell',
      isTeacherChallenge: true, teacherTag: '聽寫拼字',
      source: '🎲 🎧 ESL 聽寫動態題', isDynamic: true, isVariant: true,
      audioText: `${target.word}. ${target.sent} ${target.word}.`,
      prompt: `🎧✍️ Listen & Spell: 聽英文發音並參考提示，拼出完整英文單字：\n中文意思：${target.zh} ${firstHint}\n例句：${target.cloze}${isCap ? '\n⚠️ 注意：專有名詞字首必須大寫！' : ''}`,
      placeholder: isCap ? '輸入英文（注意大小寫）' : '輸入英文單字',
      answer: [target.word],
      explanation: `正確拼法：${target.word}（${target.zh}）。例句：${target.sent}`
    };
  }

  function genEngBlendTrap(unitIds) {
    const all = window.ESL_PHONICS_WORDS || [];
    const pool = getEslPool(unitIds);
    const target = pick(pool);
    const sameBlend = shuffle(all.filter((w) => w.blend === target.blend && w.word !== target.word));
    const diffBlend = shuffle(all.filter((w) => w.blend !== target.blend));
    if (sameBlend.length < 3 || diffBlend.length < 1) return genEngListenWord(unitIds);
    const odd = diffBlend[0];
    const threes = sameBlend.slice(0, 3);
    const opts = shuffle([odd, ...threes]);
    return {
      id: uid('dyn-eng-bl'), subjectId: 'english', subjectName: 'ESL 英文',
      unit: target.unit, difficulty: 'medium', type: 'single',
      concept: `子音群異類挑錯（${target.blend}・動態隨機）`, conceptGroup: 'eng-blend',
      source: '🎲 ESL Phonics 動態題', isDynamic: true, isVariant: true,
      prompt: 'Odd One Out（請挑出複合子音群和其他三個「不同」的單字）:',
      options: opts.map((w) => w.word),
      answer: opts.indexOf(odd),
      explanation: `${threes.map((w) => w.word).join('、')} 都是「${target.blend}」子音群；只有「${odd.word}」（${odd.zh}）是「${odd.blend}」子音群！`
    };
  }

  function genEngContextCloze(unitIds) {
    const pool = getEslPool(unitIds);
    const all = window.ESL_PHONICS_WORDS || pool;
    const target = pick(pool);
    const sameUnit = all.filter((w) => w.word !== target.word && w.unit === target.unit);
    const others = all.filter((w) => w.word !== target.word && w.unit !== target.unit);
    const wrongs = shuffle(sameUnit).concat(shuffle(others)).slice(0, 3);
    const opts = shuffle([target, ...wrongs]);
    return {
      id: uid('dyn-eng-cz'), subjectId: 'english', subjectName: 'ESL 英文',
      unit: target.unit, difficulty: 'medium', type: 'single',
      concept: `句意克漏字（${target.blend}・動態隨機）`, conceptGroup: 'eng-cloze',
      source: '🎲 ESL 句意動態題', isDynamic: true, isVariant: true,
      audioText: target.sent,
      prompt: `Choose the best word to complete the sentence:\n"${target.cloze}"`,
      options: opts.map((w) => w.word),
      answer: opts.indexOf(target),
      explanation: `正確答案是「${target.word}」（${target.zh}）。完整句子：${target.sent}`
    };
  }

  // === v5.4 新增：自然 U3 三合一控制變因＆雙指示劑推理生成器（鐵生鏽／酵母發酵／紫高麗菜＋石蕊） ===
  function genSciU3VariableLab() {
    const mode = pick(['rust', 'yeast', 'indicator']);
    const labels = ['甲組', '乙組', '丙組'];
    if (mode === 'rust') {
      const target = pick(['water', 'air', 'acid']);
      let title, rows, askText, whyText;
      if (target === 'water') {
        title = '【鐵釘生鏽控制變因實驗表】';
        rows = [
          { key: 'A', text: '浸一半白開水、試管開口（有水＋有空氣）→ 明顯生鏽' },
          { key: 'B', text: '放入乾燥劑保持乾燥、有空氣（無水＋有空氣）→ 沒有生鏽' },
          { key: 'C', text: '完全浸入煮沸冷卻水並滴油隔絕空氣（有水＋無空氣）→ 幾乎沒生鏽' }
        ];
        askText = '如果想驗證「水分是不是影響鐵釘生鏽的因素」，依照一次只能改變一個變因的原則，應該比較哪兩組？';
        whyText = '兩組都必須維持「有空氣」，只改變「有沒有水」，因此應選擇該兩組對照！';
      } else if (target === 'air') {
        title = '【鐵釘生鏽控制變因實驗表】';
        rows = [
          { key: 'A', text: '浸一半白開水、試管開口（有水＋有空氣）→ 明顯生鏽' },
          { key: 'B', text: '完全浸入煮沸冷卻水、水面滴油並塞緊（有水＋無空氣）→ 幾乎沒生鏽' },
          { key: 'C', text: '乾燥試管不加水、開口（無水＋有空氣）→ 沒有生鏽' }
        ];
        askText = '如果想驗證「空氣是不是影響鐵釘生鏽的因素」，應該選擇哪兩組進行對照？';
        whyText = '兩組都必須維持「有水」，只改變「有沒有接觸空氣（滴油隔絕）」，才能單獨驗證空氣的影響！';
      } else {
        title = '【鐵釘生鏽與液體酸鹼實驗表】';
        rows = [
          { key: 'A', text: '浸一半中性白開水、開口（中性液體＋有空氣）→ 輕微生鏽' },
          { key: 'B', text: '浸一半食用白醋、開口（酸性液體＋有空氣）→ 嚴重且快速生鏽' },
          { key: 'C', text: '乾燥試管放乾燥劑、不加液體（無液體＋有空氣）→ 沒有生鏽' }
        ];
        askText = '如果想驗證「酸性液體會不會讓鐵釘生鏽得更快」，應該選擇哪兩組進行對照？';
        whyText = '兩組都必須同時有「液體與空氣」，只改變「中性水 vs 酸性白醋」，才能驗證酸鹼對生鏽速度的影響！';
      }
      const order = shuffle(rows);
      const labelOf = {};
      order.forEach((r, i) => { labelOf[r.key] = labels[i]; });
      const passage = title + '\n' + order.map((r, i) => `• ${labels[i]}：${r.text}`).join('\n');
      const pairAB = [labelOf.A, labelOf.B].sort().join('和');
      const pairAC = [labelOf.A, labelOf.C].sort().join('和');
      const pairBC = [labelOf.B, labelOf.C].sort().join('和');
      const opts = shuffle([
        { t: `${pairAB}（其他條件相同，只改變要測量的單一變因）`, ok: true },
        { t: `${pairAC}（因為兩組現象都與生鏽有關）`, ok: false },
        { t: `${pairBC}（同時改變兩個條件更能加快實驗）`, ok: false },
        { t: '任選一組單獨觀察即可，不需要對照組', ok: false }
      ]);
      return {
        id: uid('dyn-sci-u3v'), subjectId: 'science', subjectName: '自然',
        unit: 'U3', difficulty: 'hard', type: 'single',
        concept: 'U3 鐵生鏽單一操作變因推理（動態變形）', conceptGroup: 'sci-u3-variable-lab',
        isTeacherChallenge: true, teacherTag: '控制變因',
        source: '🎲 自然 U3 動態實驗題', isDynamic: true, isVariant: true,
        passage, prompt: askText,
        options: opts.map((x) => x.t),
        answer: opts.findIndex((x) => x.ok),
        explanation: `正確對照為「${pairAB}」。${whyText}`
      };
    }

    if (mode === 'yeast') {
      const target = pick(['temp', 'sugar', 'yeastOnly']);
      let rows, askText, whyText;
      if (target === 'temp') {
        const extremeTemp = pick([
          '5℃ 冰水 ＋ 酵母菌 ＋ 少許糖 → 幾乎沒膨脹',
          '95℃ 滾水 ＋ 酵母菌 ＋ 少許糖 → 完全沒膨脹'
        ]);
        rows = [
          { key: 'A', text: '28℃ 溫水 ＋ 酵母菌 ＋ 少許糖 → 大幅膨脹、氣孔多' },
          { key: 'B', text: extremeTemp },
          { key: 'C', text: '28℃ 溫水 ＋ 酵母菌 ＋ 不加糖 → 有膨脹，但體積較小' }
        ];
        askText = '如果想驗證「水溫高低會不會影響酵母菌發酵讓麵團膨脹」，應該比較哪兩組？';
        whyText = '兩組都維持「加酵母菌＋加少許糖」，只有「水溫」不同，才能準確驗證溫度的影響！';
      } else if (target === 'sugar') {
        rows = [
          { key: 'A', text: '30℃ 溫水 ＋ 酵母菌 ＋ 少許糖 → 膨脹得最大、氣孔最多' },
          { key: 'B', text: '30℃ 溫水 ＋ 酵母菌 ＋ 不加糖 → 有膨脹，但比加糖組小' },
          { key: 'C', text: '5℃ 冰水 ＋ 酵母菌 ＋ 少許糖 → 幾乎沒膨脹' }
        ];
        askText = '如果想驗證「加入少許糖是否有助於酵母菌發酵膨脹」，應該比較哪兩組？';
        whyText = '兩組都控制「30℃ 溫水＋加酵母菌」，唯一不同的是「有沒有加糖」，最符合單一操作變因原則！';
      } else {
        rows = [
          { key: 'A', text: '28℃ 溫水 ＋ 酵母菌 ＋ 少許糖 → 麵團明顯膨脹' },
          { key: 'B', text: '28℃ 溫水 ＋ 不加酵母菌 ＋ 少許糖 → 完全沒膨脹' },
          { key: 'C', text: '5℃ 冰水 ＋ 酵母菌 ＋ 少許糖 → 幾乎沒膨脹' }
        ];
        askText = '如果想驗證「麵團膨脹是不是因為加入酵母菌所引起」，應該比較哪兩組？';
        whyText = '兩組都控制「28℃ 溫水＋少許糖」，只改變「有沒有加酵母菌」，才能證實酵母菌的作用！';
      }
      const order = shuffle(rows);
      const labelOf = {};
      order.forEach((r, i) => { labelOf[r.key] = labels[i]; });
      const passage = '【麵團酵母菌發酵對照實驗表】\n' + order.map((r, i) => `• ${labels[i]}：${r.text}`).join('\n');
      const pairAB = [labelOf.A, labelOf.B].sort().join('和');
      const pairAC = [labelOf.A, labelOf.C].sort().join('和');
      const pairBC = [labelOf.B, labelOf.C].sort().join('和');
      const opts = shuffle([
        { t: `${pairAB}（其餘條件固定，只改變要測驗的單一條件）`, ok: true },
        { t: `${pairAC}（比較不同項目的膨脹程度）`, ok: false },
        { t: `${pairBC}（同時改變兩個條件比較效果）`, ok: false },
        { t: '三組條件都不同，無法從表內找出任何對照組', ok: false }
      ]);
      return {
        id: uid('dyn-sci-u3v'), subjectId: 'science', subjectName: '自然',
        unit: 'U3', difficulty: 'hard', type: 'single',
        concept: 'U3 酵母菌發酵控制變因推理（動態變形）', conceptGroup: 'sci-u3-variable-lab',
        isTeacherChallenge: true, teacherTag: '控制變因',
        source: '🎲 自然 U3 動態實驗題', isDynamic: true, isVariant: true,
        passage, prompt: askText,
        options: opts.map((x) => x.t),
        answer: opts.findIndex((x) => x.ok),
        explanation: `正確對照為「${pairAB}」。${whyText}`
      };
    }

    const acid = pick(ACID_ITEMS);
    const neut = pick(NEUTRAL_ITEMS);
    const base = pick(BASE_ITEMS);
    const trio = shuffle([
      { kind: 'acid', name: acid.name, clue: '使藍色石蕊試紙變紅；滴入紫色高麗菜汁變紅色（或粉紅色系）' },
      { kind: 'neut', name: neut.name, clue: '紅、藍石蕊試紙都不變色；滴入紫色高麗菜汁維持紫色' },
      { kind: 'base', name: base.name, clue: '使紅色石蕊試紙變藍；滴入紫色高麗菜汁變藍綠色系' }
    ]);
    const cupLabels = ['甲液', '乙液', '丙液'];
    const passage = '【雙指示劑（石蕊試紙＋紫色高麗菜汁）檢驗表】\n' +
      trio.map((x, i) => `• ${cupLabels[i]}：${x.clue}`).join('\n');

    if (Math.random() < 0.55) {
      const okStr = `甲液是${trio[0].name}、乙液是${trio[1].name}、丙液是${trio[2].name}`;
      const w1 = `甲液是${trio[1].name}、乙液是${trio[0].name}、丙液是${trio[2].name}`;
      const w2 = `甲液是${trio[0].name}、乙液是${trio[2].name}、丙液是${trio[1].name}`;
      const w3 = `甲液是${trio[2].name}、乙液是${trio[0].name}、丙液是${trio[1].name}`;
      const opts = shuffle([okStr, w1, w2, w3]);
      return {
        id: uid('dyn-sci-u3v'), subjectId: 'science', subjectName: '自然',
        unit: 'U3', difficulty: 'hard', type: 'single',
        concept: 'U3 紫高麗菜汁＋石蕊試紙雙重推理（動態變形）', conceptGroup: 'sci-u3-variable-lab',
        isTeacherChallenge: true, teacherTag: '雙指示劑',
        source: '🎲 自然 U3 動態實驗題', isDynamic: true, isVariant: true,
        passage,
        prompt: '根據雙指示劑的檢驗結果，下列哪一組「甲液、乙液、丙液」的物質推測完全正確？',
        options: opts,
        answer: opts.indexOf(okStr),
        explanation: `藍石蕊變紅＋紫高麗菜汁變紅＝酸性（${acid.name}）；皆不變色＋維持紫＝中性（${neut.name}）；紅石蕊變藍＋變藍綠＝鹼性（${base.name}）。故為「${okStr}」！`
      };
    }

    const acidCup = cupLabels[trio.findIndex((x) => x.kind === 'acid')];
    const neutCup = cupLabels[trio.findIndex((x) => x.kind === 'neut')];
    const baseCup = cupLabels[trio.findIndex((x) => x.kind === 'base')];
    const opts = shuffle([
      { t: `用「${acidCup}」去除熱水瓶水垢，用「${baseCup}」清潔瓦斯爐油汙`, ok: true },
      { t: `用「${baseCup}」去除熱水瓶水垢，用「${acidCup}」清潔瓦斯爐油汙`, ok: false },
      { t: `用「${neutCup}」去除熱水瓶水垢，用「${acidCup}」清潔瓦斯爐油汙`, ok: false },
      { t: `把「${acidCup}」和「${baseCup}」混在一起使用，清潔效果會加倍`, ok: false }
    ]);
    return {
      id: uid('dyn-sci-u3v'), subjectId: 'science', subjectName: '自然',
      unit: 'U3', difficulty: 'hard', type: 'single',
      concept: 'U3 雙指示劑判別與居家酸鹼清潔（動態變形）', conceptGroup: 'sci-u3-variable-lab',
      isTeacherChallenge: true, teacherTag: '雙指示劑',
      source: '🎲 自然 U3 動態實驗題', isDynamic: true, isVariant: true,
      passage,
      prompt: '依據檢驗結果，如果要分別「去除熱水瓶內壁水垢」與「清除瓦斯爐油汙」，哪一種做法最正確？',
      options: opts.map((x) => x.t),
      answer: opts.findIndex((x) => x.ok),
      explanation: `口訣「酸除水垢、鹼去油汙，且酸鹼不可隨意混用」！${acidCup}為酸性（除水垢）、${baseCup}為鹼性（去油汙）。`
    };
  }

  // Track each generator's unit so generateBatch respects selected unitIds!
  const SUBJECT_GENERATORS = {
    science: [
      { unit: 'U3', fn: genSciAcidBase },
      { unit: 'U3', fn: genSciTempReversible },
      { unit: 'U3', fn: genSciMatterCause },
      { unit: 'U3', fn: genSciLabVariable },
      { unit: 'U3', fn: genSciU3VariableLab },
      { unit: 'U4', fn: genSciSoundLight },
      { unit: 'U4', fn: genSciSoundMedium },
      { unit: 'U4', fn: genSciLightSource }
    ],
    social: [
      { unit: 'U3', fn: genSocOldStreet },
      { unit: 'U3', fn: genSocTempleBelief },
      { unit: 'U4', fn: genSocTribeTrap },
      { unit: 'U4', fn: genSocDiarySpotError },
      { unit: 'U4', fn: genSocHolidayClass },
      { unit: 'U4', fn: genSocHanFestival }
    ],
    chinese: [
      { unit: 'L_ALL', fn: genChConfusable },
      { unit: 'L_ALL', fn: genChIdiom },
      { unit: 'L_ALL', fn: genChPolyphone },
      { unit: 'L_ALL', fn: genChRadical },
      { unit: 'L_ALL', fn: genChNoticeType }
    ],
    english: [
      { unit: 'ALL', fn: genEngListenWord },
      { unit: 'ALL', fn: genEngListenSpell },
      { unit: 'ALL', fn: genEngBlendTrap },
      { unit: 'ALL', fn: genEngContextCloze }
    ]
  };

  const CONCEPT_TO_GEN = {
    'sci-acid-base-indicator': genSciAcidBase,
    'sci-acid-base-detect': genSciAcidBase,
    'sci-acid-base-food': genSciMatterCause,
    'sci-acid-base-clean': genSciMatterCause,
    'sci-matter-cause': genSciMatterCause,
    'sci-matter-rust': genSciLabVariable,
    'sci-matter-yeast': genSciLabVariable,
    'sci-lab-variable': genSciLabVariable,
    'sci-u3-variable-lab': genSciU3VariableLab,
    'sci-temp-reversible': genSciTempReversible,
    'sci-light-reflect': genSciSoundLight,
    'sci-light-straight': genSciSoundLight,
    'sci-sound-light-app': genSciSoundLight,
    'sci-sound-medium': genSciSoundMedium,
    'sci-sound-vibrate': genSciSoundMedium,
    'sci-light-source': genSciLightSource,
    'soc-festival-indigenous': genSocDiarySpotError,
    'soc-diary-spot-error': genSocDiarySpotError,
    'soc-calendar-bunun': genSocTribeTrap,
    'soc-indigenous-belief': genSocTribeTrap,
    'soc-modern-holiday': genSocHolidayClass,
    'soc-oldstreet-compare': genSocOldStreet,
    'soc-oldstreet-change': genSocOldStreet,
    'soc-oldstreet-origin': genSocOldStreet,
    'soc-festival-han': genSocHanFestival,
    'soc-belief-temple': genSocTempleBelief,
    'ch-confusable-1': genChConfusable,
    'ch-confusable-2': genChConfusable,
    'ch-typo': genChConfusable,
    'ch-idiom': genChIdiom,
    'ch-polyphone': genChPolyphone,
    'ch-radical': genChRadical,
    'ch-notice-types': genChNoticeType,
    'eng-listen': genEngListenWord,
    'eng-spell': genEngListenSpell,
    'eng-blend': genEngBlendTrap,
    'eng-cloze': genEngContextCloze,
    'eng-reading': genEngContextCloze
  };

  window.VARIANT_ENGINE = {
    hasConceptGenerator(q) {
      if (!q) return false;
      if (q.subjectId === 'math' && q.mathGeneratorKey && window.MATH_GENERATOR) return true;
      return Boolean(q.conceptGroup && CONCEPT_TO_GEN[q.conceptGroup]);
    },
    generateForQuestion(q) {
      if (!q) return null;
      if (q.subjectId === 'math' && q.mathGeneratorKey && window.MATH_GENERATOR) {
        const dyn = window.MATH_GENERATOR.generateByKey(q.mathGeneratorKey);
        dyn.subjectId = 'math';
        dyn.subjectName = '數學';
        dyn.isVariant = true;
        return dyn;
      }
      // Strict concept match ONLY! Never return an unrelated concept that could falsely graduate a mistake!
      if (q.conceptGroup && CONCEPT_TO_GEN[q.conceptGroup]) {
        return CONCEPT_TO_GEN[q.conceptGroup]();
      }
      return null;
    },
    generateBatch(subjectId, unitIds, count) {
      if (subjectId === 'math' && window.MATH_GENERATOR) {
        return window.MATH_GENERATOR.generateBatch(unitIds, count).map((q) => ({
          ...q, subjectId: 'math', subjectName: '數學', isVariant: true
        }));
      }
      if (subjectId === 'english') {
        const list = SUBJECT_GENERATORS.english || [];
        const shuffled = shuffle(list);
        const out = [];
        for (let i = 0; i < count; i++) {
          out.push(shuffled[i % shuffled.length].fn(unitIds));
        }
        return out;
      }
      let list = SUBJECT_GENERATORS[subjectId] || [];
      if (Array.isArray(unitIds) && unitIds.length > 0) {
        list = list.filter((item) => unitIds.includes(item.unit));
      }
      if (list.length === 0) return [];
      const shuffled = shuffle(list);
      const out = [];
      for (let i = 0; i < count; i++) {
        out.push(shuffled[i % shuffled.length].fn());
      }
      return out;
    }
  };
})();
