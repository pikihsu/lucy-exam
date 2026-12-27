window.EXAM_EXTRA = window.EXAM_EXTRA || {};

window.EXAM_EXTRA.science = [
  // =========================================================================
  // 第 3 單元：物質的變化（精選中等／困難真題 24 題）
  // =========================================================================
  {
    id: 'sci-ext-001',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '影響鐵生鏽的多重因素',
    conceptGroup: 'sci-matter-rust',
    source: '奇鼎 課堂評量複習卷・翰林課堂練習',
    isVariant: false,
    prompt: '生活中常見的鐵製品放久了容易生鏽，下列哪一項因素與鐵生鏽有關？',
    options: ['水', '空氣', '溫度與酸鹼性', '以上皆是'],
    answer: 3,
    explanation: '影響鐵生鏽的因素不只有水和空氣，溫度高低與接觸到酸性／鹼性物質也都會加速或影響生鏽的程度，因此「以上皆是」。'
  },
  {
    id: 'sci-ext-002',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '影響鐵生鏽的無關因素',
    conceptGroup: 'sci-matter-rust',
    source: '翰林校用卷 第7回（3-1～3-2）',
    isVariant: false,
    prompt: '鐵窗在環境中生鏽的現象，和下列哪一種因素「無關」？',
    options: ['溫度', '空氣溼度', '鐵窗的形狀', '酸鹼性'],
    answer: 2,
    explanation: '鐵生鏽主要受到水（溼度）、空氣（氧氣）、溫度與酸鹼性影響，與鐵窗本身的形狀無關。'
  },
  {
    id: 'sci-ext-003',
    unit: 'U3',
    difficulty: 'medium',
    type: 'tf',
    concept: '物質變化所需的時間長短',
    conceptGroup: 'sci-matter-time',
    source: '翰林校用卷 第16回（期末考查）',
    isVariant: false,
    prompt: '溪流中的大石頭從上游一路經過流水沖刷，只要很短的時間就會很快磨成細細的沙子。',
    answer: false,
    explanation: '錯誤！環境中不同物質變化所需的時間長短不同，石頭被溪水長期沖刷磨成細沙需要非常漫長的時間，不會在短時間內完成。'
  },
  {
    id: 'sci-ext-004',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '物質變化的時間長短比較',
    conceptGroup: 'sci-matter-time',
    source: '翰林校用卷 第13回（第二次考查）',
    isVariant: false,
    prompt: '下列哪一種「不是」短時間內就會發生的物質變化？',
    options: [
      '瓦斯爐架長期受高溫與水氣影響而生鏽',
      '微風吹過平靜水面形成漣漪',
      '熱豆漿加入食醋形成塊狀物',
      '冰塊從冷凍庫拿出後受熱融化'
    ],
    answer: 0,
    explanation: '水面起漣漪、熱豆漿加醋結塊、冰塊融化在幾秒到幾分鐘內就能觀察到；金屬生鏽通常需要較長的時間（數天甚至數個月）才會明顯發生。'
  },
  {
    id: 'sci-ext-005',
    unit: 'U3',
    difficulty: 'medium',
    type: 'single',
    concept: '自然界物質交互影響辨析',
    conceptGroup: 'sci-matter-cause',
    source: '翰林校用卷 第7回（3-1～3-2）',
    isVariant: false,
    prompt: '下列哪一種情形「不是」大自然間物質相互影響所產生的變化？',
    options: [
      '小瑩的頭髮越長越長',
      '豪雨洪水使溪水中混雜大量泥沙',
      '強風吹過湖面造成水面波動',
      '流水長期沖刷使河道的形狀改變'
    ],
    answer: 0,
    explanation: '頭髮越長越長屬於生物自身的生長現象，並非環境中非生物物質相互影響所造成的變化。'
  },
  {
    id: 'sci-ext-006',
    unit: 'U3',
    difficulty: 'medium',
    type: 'match',
    concept: '物質變化的主要影響因素',
    conceptGroup: 'sci-matter-cause',
    source: '奇鼎 課堂評量複習卷 第2次學力評量',
    isVariant: false,
    prompt: '下列生活或自然現象主要是受到哪一個因素影響而產生變化？請配對起來：',
    matchLeft: [
      '巧克力放在陽光下變軟融化',
      '陣風吹過工地造成塵土飛揚',
      '在熱豆漿中加入食醋變成鹹豆漿塊狀',
      '豪雨讓溪流中的沙石被沖往下游'
    ],
    matchRight: ['溫度', '空氣（風）', '酸鹼性', '水（水流）'],
    answer: [0, 1, 2, 3],
    explanation: '巧克力融化受溫度影響；塵土飛揚受空氣流動（風）影響；豆漿加醋結塊受酸鹼性影響；沙石移動受水流影響。'
  },
  {
    id: 'sci-ext-007',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '麵團發酵的適當溫度',
    conceptGroup: 'sci-matter-yeast',
    source: '良品 課堂評量複習卷 期末評量',
    isVariant: false,
    prompt: '揉好加入酵母菌的麵團後，要在怎樣的溫度狀況下最容易順利發酵膨脹？',
    options: [
      '溫度降到 0℃ 以下冷凍',
      '直接放到火上高溫燃燒',
      '溫度保持在約 25℃～30℃ 的溫暖環境',
      '不管什麼溫度發酵速度都完全相同'
    ],
    answer: 2,
    explanation: '酵母菌在約 25℃～30℃ 的適當溫暖環境中活性最好，發酵最順利；溫度過低會幾乎停止發酵，溫度過高則會使酵母菌死亡。'
  },
  {
    id: 'sci-ext-008',
    unit: 'U3',
    difficulty: 'medium',
    type: 'tf',
    concept: '低溫對麵團發酵的影響',
    conceptGroup: 'sci-matter-yeast',
    source: '小統領 評量複習卷 第2回・翰林課堂練習',
    isVariant: false,
    prompt: '把揉好並加入酵母的麵團直接放進冷凍庫裡冰起來，麵團會發酵膨脹得更快。',
    answer: false,
    explanation: '錯誤！冷凍庫溫度遠低於 25℃～30℃，酵母菌活性會大幅降低，麵團反而無法順利發酵膨脹。'
  },
  {
    id: 'sci-ext-009',
    unit: 'U3',
    difficulty: 'medium',
    type: 'single',
    concept: '低溫保存減緩食物變質',
    conceptGroup: 'sci-temp-reversible',
    source: '良品 課堂評量複習卷 期末評量',
    isVariant: false,
    prompt: '想要讓買回家的鮮奶保存久一點、減緩變質腐敗的速度，應該採用下列哪一種方法？',
    options: ['低溫冷藏保存', '加入酵母菌攪拌', '打開瓶蓋接觸空氣', '放在陽臺晒太陽'],
    answer: 0,
    explanation: '溫度會影響食物變質的速度，低溫冷藏可以減緩微生物繁殖與食物變質，延長鮮奶保存期限。'
  },
  {
    id: 'sci-ext-010',
    unit: 'U3',
    difficulty: 'hard',
    type: 'tf',
    concept: '溫度升高對巧克力的影響',
    conceptGroup: 'sci-temp-change',
    source: '良品 課堂評量複習卷 期末評量',
    isVariant: false,
    prompt: '市售巧克力包裝上常註明「請放置於陰涼處」，主要是因為怕溫度下降會讓巧克力融化變形。',
    answer: false,
    explanation: '錯誤！巧克力是怕溫度「上升」而軟化融化變形，不是怕溫度下降！放在陰涼處是為了避免高溫受熱。'
  },
  {
    id: 'sci-ext-011',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '巧克力受熱與冷卻的形態變化',
    conceptGroup: 'sci-temp-change',
    source: '翰林校用卷 第13回（第二次考查）',
    isVariant: false,
    prompt: '關於巧克力在不同溫度狀況下的形態變化，下列哪一個敘述是「錯誤」的？',
    options: [
      '巧克力在溫度較高時會變軟',
      '巧克力在低溫環境下會變硬',
      '巧克力受熱融化成液態後，形狀依然不會改變',
      '液態的巧克力遇到冰塊降溫會重新凝固變硬'
    ],
    answer: 2,
    explanation: '固態巧克力有固定形狀，但受熱融化成「液態」後會流動並配合容器改變形狀，因此「巧克力受熱融化成液態後，形狀依然不會改變」這個敘述是錯誤的。'
  },
  {
    id: 'sci-ext-012',
    unit: 'U3',
    difficulty: 'medium',
    type: 'single',
    concept: '奶油升溫與降溫的狀態轉換',
    conceptGroup: 'sci-temp-change',
    source: '明霖 課堂評量複習卷 第2回期末',
    isVariant: false,
    prompt: '如下圖，將一塊固態奶油加熱使其溫度上升，奶油會變成「甲狀態」；再將它放進冰箱使其溫度下降，又會變成「乙狀態」。請問甲、乙狀態分別為何？',
    svg: `<svg viewBox="0 0 380 140" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="10" y="38" width="90" height="54" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <text x="55" y="62" text-anchor="middle" font-size="14" font-weight="bold" fill="#92400E">奶油塊</text>
      <text x="55" y="80" text-anchor="middle" font-size="12" fill="#B45309">（固態）</text>
      <line x1="104" y1="65" x2="142" y2="65" stroke="#EA580C" stroke-width="3"/>
      <polygon points="148,65 138,59 138,71" fill="#EA580C"/>
      <text x="125" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#EA580C">加熱升溫</text>
      <rect x="150" y="38" width="84" height="54" rx="10" fill="#FFF7ED" stroke="#EA580C" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="192" y="70" text-anchor="middle" font-size="15" font-weight="bold" fill="#C2410C">甲狀態</text>
      <line x1="238" y1="65" x2="276" y2="65" stroke="#0284C7" stroke-width="3"/>
      <polygon points="282,65 272,59 272,71" fill="#0284C7"/>
      <text x="260" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#0284C7">冷藏降溫</text>
      <rect x="284" y="38" width="84" height="54" rx="10" fill="#F0F9FF" stroke="#0284C7" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="326" y="70" text-anchor="middle" font-size="15" font-weight="bold" fill="#0369A1">乙狀態</text>
      <text x="190" y="122" text-anchor="middle" font-size="12" fill="#475569">奶油受熱與冷卻的形態變化實驗</text>
    </svg>`,
    options: ['固態、固態', '液態、固態', '液態、液態', '固態、液態'],
    answer: 1,
    explanation: '固態奶油加熱溫度上升會融化成「液態」（甲）；再放進冰箱溫度下降則會凝固變回「固態」（乙），屬於可回復的變化。'
  },
  {
    id: 'sci-ext-013',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '驗證不可逆變化的實驗設計',
    conceptGroup: 'sci-temp-reversible',
    source: '翰林校用卷 第16回（期末考查）',
    isVariant: false,
    prompt: '如果想透過實驗證明「乾燥玉米粒受熱變成爆米花後，溫度下降也無法回復原狀」，下列哪一個操作方式最正確？',
    options: [
      '將玉米粒泡在冷水中靜置觀察',
      '將玉米粒泡在熱水中觀察是否融化',
      '將玉米粒直接放入冰箱冷凍一小時',
      '將玉米粒放在鍋中加熱變成爆米花後，再關火放涼觀察'
    ],
    answer: 3,
    explanation: '要驗證受熱後的變化是否能隨溫度回復而還原，必須先讓它加熱發生變化（變成爆米花），再使其降溫放涼，確認不會變回原本的玉米粒。'
  },
  {
    id: 'sci-ext-014',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '可回復與不可回復變化辨別',
    conceptGroup: 'sci-temp-reversible',
    source: '翰林校用卷 第16回（期末考查）',
    isVariant: false,
    prompt: '下列哪一種物質的形態變化一旦發生後，是「無法回復」的？',
    options: [
      '冰塊受熱融化成液態水',
      '水加熱燒開變成水蒸氣',
      '溪流中的石頭長期沖刷磨成細沙',
      '微風吹動湖面產生陣陣漣漪'
    ],
    answer: 2,
    explanation: '冰塊融化、水變水蒸氣在降溫後可回復，風停後湖面會恢復平靜；但石頭被磨碎成細沙後無法再自己變回原本的大石頭。'
  },
  {
    id: 'sci-ext-015',
    unit: 'U3',
    difficulty: 'hard',
    type: 'multi',
    concept: '受熱後不可回復的物質分類',
    conceptGroup: 'sci-temp-reversible',
    source: '翰林校用卷 第13回・小統領 第2回',
    isVariant: false,
    prompt: '下列哪些物質在受熱發生形態或顏色改變後，即使放涼降溫，也「無法回復」成原本的樣子？（複選）',
    options: [
      '點燃燃燒成灰的線香',
      '隔水加熱融化的巧克力塊',
      '在煎鍋中煎熟的生雞蛋',
      '烤盤上烤熟變色的生肉片',
      '放在溫水中融化的奶油塊',
      '下鍋煮熟變紅的生蝦子'
    ],
    answer: [0, 2, 3, 5],
    explanation: '線香燒成灰、生雞蛋煎熟、生肉片烤熟、生蝦煮熟後性質已徹底改變，降溫也無法回復；巧克力與奶油冷卻後則可凝固回復固態。'
  },
  {
    id: 'sci-ext-016',
    unit: 'U3',
    difficulty: 'hard',
    type: 'tf',
    concept: '酸鹼在清潔上的正確應用',
    conceptGroup: 'sci-acid-base-clean',
    source: '良品 課堂評量複習卷 期末評量',
    isVariant: false,
    prompt: '生活中常利用「小蘇打溶液」的酸鹼性質，來清除熱水瓶或電鍋內部頑強的白色水垢。',
    answer: false,
    explanation: '錯誤！超高頻陷阱題！清除水垢要用「酸性」的檸檬酸或食醋；鹼性的小蘇打溶液主要用來去除廚房油汙，不能有效溶解水垢。'
  },
  {
    id: 'sci-ext-017',
    unit: 'U3',
    difficulty: 'hard',
    type: 'tf',
    concept: '含糖飲料的酸鹼性迷思',
    conceptGroup: 'sci-acid-base-food',
    source: '翰林校用卷 第8回（3-3 酸與鹼）',
    isVariant: false,
    prompt: '市售的可樂和汽水喝起來甜甜的，所以它們其實是屬於「鹼性」的飲料。',
    answer: false,
    explanation: '錯誤！可樂、汽水等碳酸飲料與運動飲料雖然加入糖分而有甜味，但實際上都屬於「酸性」飲料，滴入紫色高麗菜汁會變紅色系！'
  },
  {
    id: 'sci-ext-018',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '食物製程與酸鹼性推理',
    conceptGroup: 'sci-acid-base-food',
    source: '奇鼎 課堂評量複習卷 第3次學力評量',
    isVariant: false,
    prompt: '市場上常見的黃色「油麵」，製作過程會將麵粉加上食鹽與「鹼水」混合揉製而成。請依此判斷油麵偏向哪一種性質？',
    options: ['酸性', '鹼性', '因為沒加肥皂所以不可能是鹼性', '完全無法判斷'],
    answer: 1,
    explanation: '鹼水是鹼性物質，食品加工時添加鹼水可增添麵條彈性與特殊風味（類似鹼粽），因此油麵偏向「鹼性」。'
  },
  {
    id: 'sci-ext-019',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '紫色高麗菜同色系比較推理',
    conceptGroup: 'sci-acid-base-indicator',
    source: '翰林校用卷 第8回（3-3 酸與鹼）',
    isVariant: false,
    prompt: '將紫色高麗菜分別放入下列哪一組水溶液時，兩杯中的紫色高麗菜會呈現「相同色系」？',
    options: [
      '常見的肥皂水、汽水',
      '小蘇打溶液、白醋',
      '汽水、鹼水',
      '常見的肥皂水、小蘇打溶液'
    ],
    answer: 3,
    explanation: '常見的肥皂水和小蘇打溶液都是「鹼性」，放入紫色高麗菜都會變藍綠色系。其他三組都是一酸一鹼，會分別變成紅色系與藍綠色系。'
  },
  {
    id: 'sci-ext-020',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '中性溶液與紫色高麗菜反應',
    conceptGroup: 'sci-acid-base-indicator',
    source: '翰林校用卷 第8回（3-3 酸與鹼）',
    isVariant: false,
    prompt: '將新鮮的紫色高麗菜放到下列哪一種液體中，顏色「不會」發生明顯變色（維持紫色）？',
    options: ['食醋', '運動飲料', '自來水', '常見的肥皂水'],
    answer: 2,
    explanation: '食醋與運動飲料為酸性（變紅），常見的肥皂水為鹼性（變藍綠），自來水（純水）為中性，紫色高麗菜放入後維持原本紫色。'
  },
  {
    id: 'sci-ext-021',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '天然酸鹼指示劑材料辨別',
    conceptGroup: 'sci-acid-base-indicator',
    source: '小統領 評量複習卷 第2回',
    isVariant: false,
    prompt: '陳老師想要找天然植物材料來檢測水溶液的酸鹼性，請問下列哪一項材料遇到不同的酸鹼物質「不會」產生指示劑的變色效果？',
    options: ['檸檬汁', '紫葡萄皮', '紫色高麗菜', '蝶豆花瓣'],
    answer: 0,
    explanation: '紫葡萄皮、紫色高麗菜與蝶豆花瓣都富含花青素，遇酸鹼會呈現不同顏色，可當天然酸鹼指示劑；檸檬汁本身是酸性溶液，不是指示劑。'
  },
  {
    id: 'sci-ext-022',
    unit: 'U3',
    difficulty: 'medium',
    type: 'multi',
    concept: '生活中常見酸性物質歸類',
    conceptGroup: 'sci-acid-base-food',
    source: '明霖 課堂評量複習卷 第2回期末',
    isVariant: false,
    prompt: '下列生活中常見的物質，哪些屬於「酸性」物質？（複選）',
    options: [
      '製作鹼粽的鹼水',
      '清洗水垢的檸檬酸',
      '幫助消化的乳酸飲料',
      '實驗室常見的小蘇打水',
      '運動後補充電解質的運動飲料',
      '吹泡泡用的肥皂水'
    ],
    answer: [1, 2, 4],
    explanation: '檸檬酸、乳酸飲料、運動飲料皆屬於「酸性」；鹼水、小蘇打水與常見的肥皂水皆屬於「鹼性」。'
  },
  {
    id: 'sci-ext-023',
    unit: 'U3',
    difficulty: 'medium',
    type: 'fill',
    concept: '紫色高麗菜汁檢驗結果判讀',
    conceptGroup: 'sci-acid-base-indicator',
    source: '翰林校用卷 第14回・翰林課堂練習',
    isVariant: false,
    prompt: '如下圖，將紫色高麗菜汁分別滴入甲、乙兩杯未知的透明水溶液，甲杯變成紅色系，乙杯變成藍綠色系。請問「甲杯」屬於哪一種性質的溶液？（請填「酸性」、「鹼性」或「中性」）',
    svg: `<svg viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%;height:auto;display:block;margin:0 auto;">
      <!-- Beaker A -->
      <rect x="46" y="38" width="94" height="82" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="2.5"/>
      <rect x="48" y="66" width="90" height="52" rx="4" fill="#FB7185"/>
      <text x="93" y="28" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">甲杯</text>
      <text x="93" y="96" text-anchor="middle" font-size="14" font-weight="bold" fill="#FFFFFF">紅色系</text>
      <!-- Purple Cabbage Dropper Icon in middle -->
      <circle cx="180" cy="68" r="20" fill="#7E22CE" stroke="#581C87" stroke-width="2"/>
      <text x="180" y="72" text-anchor="middle" font-size="11" font-weight="bold" fill="#FFFFFF">高麗菜汁</text>
      <line x1="158" y1="68" x2="144" y2="68" stroke="#7E22CE" stroke-width="2.5"/>
      <line x1="202" y1="68" x2="216" y2="68" stroke="#7E22CE" stroke-width="2.5"/>
      <!-- Beaker B -->
      <rect x="220" y="38" width="94" height="82" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="2.5"/>
      <rect x="222" y="66" width="90" height="52" rx="4" fill="#14B8A6"/>
      <text x="267" y="28" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">乙杯</text>
      <text x="267" y="96" text-anchor="middle" font-size="14" font-weight="bold" fill="#FFFFFF">藍綠色系</text>
      <text x="180" y="142" text-anchor="middle" font-size="12" fill="#475569">滴入紫色高麗菜汁後的顏色變化</text>
    </svg>`,
    placeholder: '請輸入：酸性、鹼性或中性',
    answer: ['酸性', '酸性溶液', '酸'],
    explanation: '紫色高麗菜汁遇到「酸性」物質會呈現紅色系（甲杯），遇到「鹼性」物質會呈現藍綠色系（乙杯）。'
  },
  {
    id: 'sci-ext-024',
    unit: 'U3',
    difficulty: 'medium',
    type: 'fill',
    concept: '酸性清潔粉末的應用',
    conceptGroup: 'sci-acid-base-clean',
    source: '翰林課堂練習 第3單元',
    isVariant: false,
    prompt: '熱水瓶或電鍋內部用久了容易卡一層白色水垢，生活中常將一種白色粉末狀的酸性清潔物質「＿＿＿」（三個字）加水溶解後，拿來清除水垢。',
    placeholder: '請輸入三個字物質名稱',
    answer: ['檸檬酸', '檸檬酸粉'],
    explanation: '「檸檬酸」是常見的酸性清潔粉末，加水溶解成酸性溶液後，可以有效清除熱水瓶或水龍頭上的水垢。'
  },

  // =========================================================================
  // 第 4 單元：聲音與光（精選中等／困難真題 24 題）
  // =========================================================================
  {
    id: 'sci-ext-025',
    unit: 'U4',
    difficulty: 'hard',
    type: 'tf',
    concept: '人類說話的發聲振動部位',
    conceptGroup: 'sci-sound-vibrate',
    source: '小統領 評量複習卷 第2回',
    isVariant: false,
    prompt: '我們開口講話時之所以能夠發出聲音，主要是因為舌頭、牙齒和嘴唇產生振動的關係。',
    answer: false,
    explanation: '錯誤！我們說話或唱歌發聲時，主要是「喉嚨（聲帶）」產生振動，把手指輕放在喉嚨兩旁就能明顯感覺到振動。'
  },
  {
    id: 'sci-ext-026',
    unit: 'U4',
    difficulty: 'medium',
    type: 'single',
    concept: '驗證發聲與振動關係的實驗',
    conceptGroup: 'sci-sound-vibrate',
    source: '奇鼎 課堂評量複習卷 第3次學力評量',
    isVariant: false,
    prompt: '下列哪一個實驗做法「無法」證明「物體振動時會發出聲音」？',
    options: [
      '打鼓時，將手輕輕放在鼓面上感受',
      '敲鑼後，用手輕碰鑼面感覺抖動',
      '說話時，將手輕輕貼在喉嚨兩側',
      '把綠豆放在完全沒有敲擊的靜止鼓面上'
    ],
    answer: 3,
    explanation: '沒有敲擊的鼓面既沒有振動也沒有發出聲音，無法觀察「振動與發聲」之間的關聯；必須敲擊鼓面觀察綠豆跳動與聲音同時出現才行。'
  },
  {
    id: 'sci-ext-027',
    unit: 'U4',
    difficulty: 'medium',
    type: 'single',
    concept: '停止振動使聲音消失',
    conceptGroup: 'sci-sound-vibrate',
    source: '良品 期末評量・翰林校用卷 第9回',
    isVariant: false,
    prompt: '敲擊木魚或三角鐵發出清脆聲響後，使用下列哪一種方法可以最快讓聲音停止？',
    options: [
      '用手緊緊按住木魚或三角鐵',
      '再用敲擊棒大力敲一次',
      '舉高並快速左右搖晃',
      '對著它大力吹氣'
    ],
    answer: 0,
    explanation: '當發聲的物體停止振動時，聲音就會消失。用手緊緊按住可以立刻阻止物體繼續振動，使聲音馬上停下來。'
  },
  {
    id: 'sci-ext-028',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '自然界瀑布水聲的產生與傳播',
    conceptGroup: 'sci-sound-vibrate',
    source: '翰林校用卷 第9回（4-1 聲音的產生與傳播）',
    isVariant: false,
    prompt: '我們在瀑布旁可以聽到轟隆隆的水聲，「不是」因為下列哪一個原因？',
    options: [
      '瀑布的水互相拍打產生振動',
      '水流拍打到岩石產生振動',
      '振動引起周圍空氣振動傳到耳朵',
      '聲音完全被水吸收了'
    ],
    answer: 3,
    explanation: '聲音是由水互相拍打、水拍打岩石產生振動，再經由空氣傳播到耳朵聽見的；若聲音被完全吸收就聽不見了。'
  },
  {
    id: 'sci-ext-029',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '水中敲擊聲傳播路徑的實驗推論',
    conceptGroup: 'sci-sound-medium',
    source: '奇鼎 課堂評量複習卷 第3次學力評量',
    isVariant: false,
    prompt: '柏銓在游泳池「水中」敲擊三角鐵，站在岸上的同學也能清楚聽見聲音。這個現象「無法」證明下列哪一項？',
    options: [
      '聲音可以透過水傳播',
      '聲音可以透過固體傳播到岸上同學的耳朵',
      '聲音可以透過空氣傳播',
      '聲音可以從水傳播到空氣中'
    ],
    answer: 1,
    explanation: '神級推理題！水中敲三角鐵→聲音透過「水（液體）」→傳到岸上「空氣（氣體）」→進入同學耳朵。過程中同學並未把耳朵貼在池壁上，因此無法證明聲音透過固體傳播。'
  },
  {
    id: 'sci-ext-030',
    unit: 'U4',
    difficulty: 'medium',
    type: 'tf',
    concept: '複合介質傳聲實例',
    conceptGroup: 'sci-sound-medium',
    source: '明霖 課堂評量複習卷 第2回期末',
    isVariant: false,
    prompt: '婷婷在樓下房間裡可以聽到樓上鄰居搬動桌椅的聲音，這是「聲音可以透過固體和空氣傳播」的實例。',
    answer: true,
    explanation: '正確！樓上桌椅摩擦地板產生的振動，先透過樓板（固體）向下傳遞，再經由樓下房間的空氣（氣體）傳到婷婷的耳朵裡。'
  },
  {
    id: 'sci-ext-031',
    unit: 'U4',
    difficulty: 'medium',
    type: 'fill',
    concept: '紙杯棉線傳聲筒的傳聲介質',
    conceptGroup: 'sci-sound-medium',
    source: '翰林校用卷 第9回（4-1 聲音的產生與傳播）',
    isVariant: false,
    prompt: '兩位小朋友拉緊「紙杯與棉線」做成的傳聲筒來講悄悄話，聲音主要是透過拉緊的棉線傳遞，這屬於透過「＿＿＿」傳播聲音。（請填「固體」、「液體」或「氣體」）',
    placeholder: '請輸入：固體、液體或氣體',
    answer: ['固體'],
    explanation: '紙杯和拉緊的棉線都屬於「固體」，說話時的振動透過紙杯底傳到棉線，再傳到另一端的紙杯讓對方聽見。'
  },
  {
    id: 'sci-ext-032',
    unit: 'U4',
    difficulty: 'medium',
    type: 'match',
    concept: '動物發出不同聲音的目的',
    conceptGroup: 'sci-sound-animal',
    source: '翰林校用卷 第9回・明霖 期末評量',
    isVariant: false,
    prompt: '大自然中不同動物發出聲音各有不同的目的，請將下列動物的叫聲與主要目的配對：',
    matchLeft: [
      '青蛙或五色鳥在繁殖期不斷鳴叫',
      '獅子對靠近領域的陌生動物大聲吼叫',
      '狼群仰起頭發出響亮的嚎叫聲',
      '座頭鯨潛到魚群下方發出特定聲波'
    ],
    matchRight: [
      '吸引異性、求偶',
      '警告並嚇退敵人',
      '呼喚並集結同伴',
      '合作圍捕魚群（覓食）'
    ],
    answer: [0, 1, 2, 3],
    explanation: '青蛙與五色鳥鳴叫主要為了求偶；獅子吼叫多用來警告敵人；狼群嚎叫用來集結同伴；座頭鯨則會發聲協助群體覓食與溝通。'
  },
  {
    id: 'sci-ext-033',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '海洋動物水下聲音溝通素養',
    conceptGroup: 'sci-sound-animal',
    source: '明霖 課堂評量複習卷 第2回閱讀素養',
    isVariant: false,
    passage: '　　座頭鯨發出的聲音富有層次，目的包含求偶與覓食。牠們經常成群合作覓食：先潛游到魚群下方，發動進攻前發出特殊的「覓食信號」。神奇的是，魚類似乎能聽懂這個信號——當研究人員在沒有鯨魚出沒的海域，對著青魚群播放座頭鯨的覓食信號時，青魚群立刻做出反應並快速游開。\n　　然而，人類貨輪運輸產生的大量水下噪音，迫使港區附近的鯨魚改變發聲頻率並加大音量，可能嚴重影響鯨魚與同類間的溝通與求偶。',
    prompt: '根據短文內容，當研究人員對魚群播放座頭鯨的覓食信號時，魚群會有什麼反應？而這個信號之所以能在海水中傳遞，是因為聲音能在哪種狀態的物質中傳播？',
    options: [
      '魚群會快速游開；聲音能在液體中傳播',
      '魚群會往聲音來源靠近；聲音能在液體中傳播',
      '因為附近沒有鯨魚，魚群毫無動靜；聲音能在氣體中傳播',
      '魚群快速游開；聲音不需藉由任何物質就能傳播'
    ],
    answer: 0,
    explanation: '短文提到研究人員播放覓食信號後，青魚群即使沒看見鯨魚仍會快速游開；且海水屬於「液體」，證明聲音可以在液體中有效傳播。'
  },
  {
    id: 'sci-ext-034',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '月光的真正來源辨析',
    conceptGroup: 'sci-light-source',
    source: '翰林校用卷 第10回・明霖 期末評量',
    isVariant: false,
    prompt: '夜晚天空中明亮的月亮看起來光彩耀眼，請問我們看見的月光真正是由哪裡來的？',
    options: [
      '月亮本身就是會發光的光源',
      '月亮表面反射太陽發出的光',
      '月亮本身發光加上反射星星的光組合而成',
      '地球發出的光照射到月亮上'
    ],
    answer: 1,
    explanation: '月亮本身「不會」發光，不是光源！我們在地球上看見的柔和月光，完全是月亮表面反射「太陽光」的結果。'
  },
  {
    id: 'sci-ext-035',
    unit: 'U4',
    difficulty: 'hard',
    type: 'tf',
    concept: '光源直接發光與水面反射的區別',
    conceptGroup: 'sci-light-source',
    source: '翰林校用卷 第14回（國慶煙火素養題）',
    isVariant: false,
    prompt: '夜晚在河濱公園看國慶煙火時，我們的眼睛之所以能看見「空中綻放的煙火」，是因為光線的反射現象。',
    answer: false,
    explanation: '錯誤！陷阱在細節：「空中綻放的煙火」本身會發光，屬於「光源」，我們是直接看見它發出的光；「河面上的煙火倒影」才是光線反射現象！'
  },
  {
    id: 'sci-ext-036',
    unit: 'U4',
    difficulty: 'hard',
    type: 'tf',
    concept: '同一光源下影子的方向一致性',
    conceptGroup: 'sci-light-straight',
    source: '明霖 課堂評量複習卷 第2回期末',
    isVariant: false,
    prompt: '下課時敏亨和同學一起在操場陽光下玩耍，他發現每個人的腳底下都有影子，而且同一時間大家的影子都會指向「完全不同的方向」。',
    answer: false,
    explanation: '錯誤！太陽對操場上的每個人來說是同一個方向的遠處光源，因為光沿直線前進，同一時間所有人的影子都會指向「相同」的方向（光源的反方向）。'
  },
  {
    id: 'sci-ext-037',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '門縫透光實驗與直線行進推理',
    conceptGroup: 'sci-light-straight',
    source: '翰林校用卷 第10回（4-2 光的直進與反射）',
    isVariant: false,
    passage: '爸爸加班到深夜才回家，打開客廳的燈後，輕輕推開琪琪漆黑臥室的門留下一小條門縫（如下圖）。臥室地板上的 A 點掉著一隻玩偶，B 點掉著一臺玩具車。',
    prompt: '若琪琪獨自待在房內，根據光的特性判斷，下列哪一個敘述是「正確」的？',
    svg: `<svg viewBox="0 0 380 180" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
      <!-- Dark bedroom floor -->
      <rect x="10" y="15" width="360" height="150" rx="8" fill="#1E293B"/>
      <!-- Wall & Door slit at top -->
      <rect x="10" y="15" width="110" height="14" fill="#64748B"/>
      <rect x="175" y="15" width="195" height="14" fill="#64748B"/>
      <!-- Hallway light label -->
      <text x="148" y="12" text-anchor="middle" font-size="12" font-weight="bold" fill="#D97706">客廳燈光（門縫）</text>
      <!-- Straight light beam polygon -->
      <polygon points="120,29 175,29 215,165 80,165" fill="#FEF08A" opacity="0.88"/>
      <!-- Point A inside beam -->
      <circle cx="145" cy="115" r="18" fill="#F97316" stroke="#7C2D12" stroke-width="2"/>
      <text x="145" y="120" text-anchor="middle" font-size="14" font-weight="bold" fill="#FFFFFF">A</text>
      <text x="145" y="148" text-anchor="middle" font-size="12" font-weight="bold" fill="#78350F">玩偶</text>
      <!-- Point B in dark shadow -->
      <rect x="272" y="100" width="44" height="28" rx="6" fill="#475569" stroke="#94A3B8" stroke-width="2"/>
      <text x="294" y="119" text-anchor="middle" font-size="14" font-weight="bold" fill="#E2E8F0">B</text>
      <text x="294" y="146" text-anchor="middle" font-size="12" fill="#CBD5E1">玩具車（暗處）</text>
    </svg>`,
    options: [
      '琪琪可以看見掉在 A 點的玩偶，但看不見 B 點的玩具車',
      '因為光線會繞過牆壁轉彎，所以琪琪也能清楚看見 B 點的玩具車',
      '玩偶的影子會出現在面向客廳門縫的那一側',
      '門縫透進來的光證明光線可以隨意彎曲前進'
    ],
    answer: 0,
    explanation: '客廳的燈光從門縫「直線」射進臥室，只照亮了 A 點區域，無法轉彎照到暗處的 B 點；且玩偶影子會落在背對門縫的另一側。'
  },
  {
    id: 'sci-ext-038',
    unit: 'U4',
    difficulty: 'medium',
    type: 'single',
    concept: '區分光的直進與光源必要性',
    conceptGroup: 'sci-light-straight',
    source: '翰林校用卷 第16回（期末考查）',
    isVariant: false,
    prompt: '下列哪一個生活現象「無法」用來證明光線會直線前進？',
    options: [
      '夜晚打開手電筒射出的筆直光柱',
      '從門縫中透出的直線燈光',
      '舞臺上筆直延伸的雷射光束',
      '在完全黑暗沒有燈的房間裡什麼都看不見'
    ],
    answer: 3,
    explanation: '全黑房間裡看不到東西，只能證明「需要有光源才能看見物體」，並沒有光線行進路徑可以觀察，因此無法證明光的直線前進。'
  },
  {
    id: 'sci-ext-039',
    unit: 'U4',
    difficulty: 'medium',
    type: 'single',
    concept: '皮影戲原理與影子位置變化',
    conceptGroup: 'sci-light-straight',
    source: '奇鼎 第3次學力評量・良品 期末評量',
    isVariant: false,
    prompt: '傳統「皮影戲」是用燈光照射戲偶，使影子呈現在白色布幕上。這是利用光的哪一種特性？當光源照射方向改變時，影子的位置會如何變化？',
    options: [
      '光的反射；保持原來位置不動',
      '光的直線前進；跟著改變位置',
      '光的反射；跟光源移動到同一側',
      '光的直線前進；影子會直接消失'
    ],
    answer: 1,
    explanation: '皮影戲利用「光的直線前進」遇到不透明戲偶被擋住而形成影子；當光源照射的方向改變時，影子位置也會跟著改變（始終在光源反方向）。'
  },
  {
    id: 'sci-ext-040',
    unit: 'U4',
    difficulty: 'hard',
    type: 'tf',
    concept: '一般物體也能產生光的反射',
    conceptGroup: 'sci-light-reflect',
    source: '翰林校用卷 第10回（4-2 光的直進與反射）',
    isVariant: false,
    prompt: '光只有在照射到「鏡子」上時，才會產生反射現象；照射到其他一般物體上並不會反射。',
    answer: false,
    explanation: '錯誤！光照射在鏡子以外的其他物體表面也會發生反射，只是光滑表面（如鏡子、不鏽鋼、水面）反光特別明顯；我們能看見不發光的物體，正是因為它們反射了光線到眼睛！'
  },
  {
    id: 'sci-ext-041',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '反光背心的發亮科學原理',
    conceptGroup: 'sci-light-reflect',
    source: '明霖 課堂評量複習卷 第2回期末',
    isVariant: false,
    prompt: '夜晚在路口指揮交通的警察身上穿著反光背心，被車燈照到時會看起來亮亮的，其最主要的原因為何？',
    options: [
      '背心上有反光條，能將照到的光線反射出去以達到警示效果',
      '背心塗滿螢光粉，不用任何光源也能自行持續發光',
      '背心內部裝有電池與 LED 燈泡，自行發光提醒駕駛',
      '只是衣服的裝飾設計，沒有反光功能'
    ],
    answer: 0,
    explanation: '反光背心本身不是光源，而是利用特殊反光條將汽機車頭燈的光線「反射」回駕駛眼中，提高夜間辨識度與安全性。'
  },
  {
    id: 'sci-ext-042',
    unit: 'U4',
    difficulty: 'medium',
    type: 'single',
    concept: '不同表面材質的反光程度比較',
    conceptGroup: 'sci-light-reflect',
    source: '良品 期末評量・翰林校用卷 第16回',
    isVariant: false,
    prompt: '用同一個手電筒以相同距離照射下列物品，哪一個物品的反光程度最差、最不容易看到明顯反光？',
    options: ['不鏽鋼餐具', '大樓玻璃帷幕', '錫箔紙', '黑色圖畫紙'],
    answer: 3,
    explanation: '越光滑、明亮的表面反光效果越好（如玻璃、不鏽鋼、錫箔紙）；黑色圖畫紙表面較粗糙且容易吸收光線，反光程度最差。'
  },
  {
    id: 'sci-ext-043',
    unit: 'U4',
    difficulty: 'hard',
    type: 'multi',
    concept: '光的反射現象與器材應用複選',
    conceptGroup: 'sci-light-reflect',
    source: '良品 期末評量・小統領 第2回與第5回',
    isVariant: false,
    prompt: '下列哪些現象或物品的設計原理是利用「光的反射」？（複選）',
    options: [
      '平靜湖面上清晰的水中倒影',
      '夜晚天空中柔和的月光',
      '內部裝有三片鏡子的萬花筒',
      '舞臺上筆直射向天空的雷射光束',
      '將鋁箔紙貼在日光燈座上增加亮度',
      '潛水艇用來觀察海面的潛望鏡'
    ],
    answer: [0, 1, 2, 4, 5],
    explanation: '湖面倒影、月光（反射太陽光）、萬花筒、鋁箔反光燈座、潛望鏡都運用「光的反射」；只有舞臺上筆直的雷射光束表現的是「光的直線前進」。'
  },
  {
    id: 'sci-ext-044',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '垂直鏡面的光線反射路徑作圖',
    conceptGroup: 'sci-light-reflect',
    source: '翰林校用卷 第14回（第三次考查）',
    isVariant: false,
    prompt: '如下圖，一面鏡子垂直固定在左側牆上，手電筒從右下方往左上方斜照向鏡子中央，請問光線反射後應該朝哪一條虛線方向前進？',
    svg: `<svg viewBox="0 0 360 215" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%;height:auto;display:block;margin:0 auto;">
      <!-- Vertical Mirror on Left -->
      <rect x="64" y="20" width="14" height="175" rx="3" fill="#94A3B8" stroke="#334155" stroke-width="2"/>
      <text x="36" y="112" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">鏡子</text>
      <!-- Normal dashed horizontal line -->
      <line x1="78" y1="108" x2="290" y2="108" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="6,4"/>
      <!-- Flashlight at bottom-right aiming top-left -->
      <g transform="translate(245,168) rotate(22)">
        <rect x="0" y="-11" width="44" height="22" rx="5" fill="#F59E0B" stroke="#78350F" stroke-width="2"/>
        <polygon points="0,-15 -12,-9 -12,9 0,15" fill="#FDE68A" stroke="#78350F" stroke-width="2"/>
      </g>
      <!-- Incident ray -->
      <line x1="234" y1="164" x2="78" y2="108" stroke="#EA580C" stroke-width="3.5"/>
      <polygon points="154,135 167,133 162,145" fill="#EA580C"/>
      <text x="172" y="166" font-size="13" font-weight="bold" fill="#EA580C">入射光</text>
      <!-- Ray A: symmetric top-right -->
      <line x1="78" y1="108" x2="234" y2="52" stroke="#4F46E5" stroke-width="2.5" stroke-dasharray="5,4"/>
      <circle cx="246" cy="48" r="13" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
      <text x="246" y="53" text-anchor="middle" font-size="14" font-weight="bold" fill="#3730A3">A</text>
      <!-- Ray B: straight right horizontal -->
      <line x1="78" y1="108" x2="255" y2="108" stroke="#4F46E5" stroke-width="2.5" stroke-dasharray="5,4"/>
      <circle cx="268" cy="108" r="13" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
      <text x="268" y="113" text-anchor="middle" font-size="14" font-weight="bold" fill="#3730A3">B</text>
      <!-- Ray C: passes through mirror -->
      <line x1="78" y1="108" x2="24" y2="80" stroke="#4F46E5" stroke-width="2.5" stroke-dasharray="5,4"/>
      <circle cx="18" cy="74" r="13" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
      <text x="18" y="79" text-anchor="middle" font-size="14" font-weight="bold" fill="#3730A3">C</text>
      <!-- Ray D: straight down along mirror -->
      <line x1="78" y1="108" x2="96" y2="184" stroke="#4F46E5" stroke-width="2.5" stroke-dasharray="5,4"/>
      <circle cx="100" cy="196" r="13" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
      <text x="100" y="201" text-anchor="middle" font-size="14" font-weight="bold" fill="#3730A3">D</text>
    </svg>`,
    options: [
      '方向 A（往右上方對稱反射）',
      '方向 B（沿水平線直接向右）',
      '方向 C（穿過鏡子往左上方）',
      '方向 D（貼著鏡面向下方滑落）'
    ],
    answer: 0,
    explanation: '光線斜照到垂直鏡面時，不會穿透鏡子也不會垂直反彈，而是以水平虛線（法線）為對稱軸，朝「右上方對稱反射」出去，也就是方向 A！'
  },
  {
    id: 'sci-ext-045',
    unit: 'U4',
    difficulty: 'medium',
    type: 'single',
    concept: '改變入射角度對反射方向的影響',
    conceptGroup: 'sci-light-reflect',
    source: '翰林校用卷 第10回・良品 期末評量',
    isVariant: false,
    prompt: '進行「光的反射實驗」時，若鏡子固定不動，但改變手電筒光線照射鏡子的角度，反射出去的光線會有什麼變化？',
    options: [
      '光線會變成彎曲的曲線前進',
      '光線反射後的行進方向會跟著改變',
      '光線會變成鋸齒狀前進',
      '光線行進方向完全沒有任何變化'
    ],
    answer: 1,
    explanation: '光線在空氣中仍維持直線前進，但改變入射角度（或轉動鏡子角度）時，反射光線的行進方向也會跟著改變。'
  },
  {
    id: 'sci-ext-046',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '生活應用中「光」的項目統計',
    conceptGroup: 'sci-sound-light-app',
    source: '翰林校用卷 第11回（4-3 聲與光的應用）',
    isVariant: false,
    prompt: '「太陽能路燈、電話鈴聲、不同顏色的交通號誌燈、垃圾車的音樂提醒、警車的警示燈」——以上五項生活設施中，總共有幾項與「光」的應用有關？',
    options: ['1 項', '2 項', '3 項', '4 項'],
    answer: 2,
    explanation: '逐項清點：與「光」有關的有「太陽能路燈」、「不同顏色的交通號誌燈」、「警車的警示燈」共 3 項；電話鈴聲與垃圾車音樂屬於聲音的應用。'
  },
  {
    id: 'sci-ext-047',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '智慧手環光學感測器反射素養',
    conceptGroup: 'sci-light-reflect',
    source: '奇鼎 課堂評量複習卷 第3次學力評量素養題',
    isVariant: false,
    passage: '　　我們之所以能看見物體的顏色，是由於光線照到物體後「反射」進入眼睛的色光所決定的，例如紅蘋果會反射紅光、吸收其他色光。人類的血液也是紅色的，同樣會反射紅光、吸收其他顏色的光。\n　　許多智慧手環背面配有光學感測器，會發出「綠色 LED 光」穿透皮膚照向血管：當心臟跳動瞬間、血管血流量增多時，綠光被血液吸收的量就會變大；兩次心跳之間血流量較少時，綠光吸收量較小。感測器透過偵測反射回來的綠光變化，就能準確算出每分鐘的心跳次數！',
    prompt: '根據短文說明，紅色的血液主要是「反射」哪一種色光？當心臟跳動瞬間血流量增多時，被血液吸收的綠光量會如何變化？',
    options: [
      '反射紅光；吸收的綠光量變多',
      '反射綠光；吸收的綠光量變多',
      '反射紅光；吸收的綠光量變少',
      '反射綠光；吸收的綠光量變少'
    ],
    answer: 0,
    explanation: '紅色物體（血液）會反射紅光並吸收其他色光；當心臟跳動血流量變大時，血液吸收的綠光變多，反射回感測器的綠光就會相對減少。'
  },
  {
    id: 'sci-ext-048',
    unit: 'U4',
    difficulty: 'medium',
    type: 'fill',
    concept: '軟管實驗驗證光的直線前進',
    conceptGroup: 'sci-light-straight',
    source: '翰林課堂練習 第4單元・翰林校用卷 第10回',
    isVariant: false,
    prompt: '如下圖，將不透明軟管彎曲對著亮著的手電筒看，眼睛完全看不到光線；必須將軟管拉直才能看到光。這個實驗證明光在空氣中是沿著「＿＿＿」前進的。（請填「直線」或「曲線」）',
    svg: `<svg viewBox="0 0 380 140" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
      <!-- Flashlight on left -->
      <rect x="20" y="56" width="44" height="24" rx="5" fill="#F59E0B" stroke="#78350F" stroke-width="2"/>
      <polygon points="64,52 76,58 76,78 64,84" fill="#FDE68A" stroke="#78350F" stroke-width="2"/>
      <!-- Bent opaque tube -->
      <path d="M 86 68 Q 145 68 175 40 Q 210 10 268 42" fill="none" stroke="#334155" stroke-width="24" stroke-linecap="round"/>
      <path d="M 86 68 Q 145 68 175 40 Q 210 10 268 42" fill="none" stroke="#94A3B8" stroke-width="14" stroke-linecap="round"/>
      <!-- Light stopped inside tube -->
      <line x1="80" y1="68" x2="148" y2="68" stroke="#F59E0B" stroke-width="4"/>
      <text x="148" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">光被管壁擋住！</text>
      <!-- Eye on right -->
      <ellipse cx="306" cy="54" rx="22" ry="13" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="300" cy="54" r="6" fill="#0F172A"/>
      <text x="306" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">看不到光線</text>
      <text x="190" y="128" text-anchor="middle" font-size="12" fill="#475569">彎曲軟管觀察光線行進實驗</text>
    </svg>`,
    placeholder: '請輸入：直線 或 曲線',
    answer: ['直線', '直進', '直線前進', '直線行進'],
    explanation: '光會沿著「直線」前進，不會順著軟管轉彎，所以透過彎曲的軟管無法看到另一端的光線。'
  },

  // =========================================================================
  // 高頻易錯「改寫變形題」（14 題：U3 7 題 + U4 7 題，isVariant: true）
  // =========================================================================
  {
    id: 'sci-ext-049',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '戶外與室內鐵製品生鏽差異推理',
    conceptGroup: 'sci-matter-rust',
    source: '✨ 變形改寫題（原自奇鼎・小統領）',
    isVariant: true,
    prompt: '阿明家陽臺上的鐵窗才裝了兩年就鏽跡斑斑，但放在乾燥書房裡用了五年的鐵書櫃卻幾乎沒生鏽。下列哪一個解釋最合理？',
    options: [
      '書房裡的鐵書櫃其實是用塑膠做的，所以不會生鏽',
      '陽臺鐵窗常風吹雨淋，接觸較多水分、潮溼空氣與日晒溫度變化，因此容易生鏽',
      '書房裡面完全沒有空氣，所以鐵櫃不會生鏽',
      '鐵窗形狀比較細長，所以天生比方形鐵櫃容易生鏽'
    ],
    answer: 1,
    explanation: '鐵生鏽與水、空氣、溫度與酸鹼性密切相關。戶外陽臺常淋雨、溼度高且日晒溫度變化大，比乾燥的室內環境更容易加速鐵生鏽。'
  },
  {
    id: 'sci-ext-050',
    unit: 'U3',
    difficulty: 'hard',
    type: 'multi',
    concept: '麵團發酵對照實驗多選推理',
    conceptGroup: 'sci-matter-yeast',
    source: '✨ 變形改寫題（原自良品・小統領）',
    isVariant: true,
    prompt: '媽媽把三團相同大小、都加入酵母菌的麵團，分別放在甲（冷凍庫 -18℃）、乙（室溫溫暖處 28℃）、丙（滾燙蒸籠 100℃）。一小時後觀察結果，下列哪些推論是「正確」的？（複選）',
    options: [
      '乙麵團因為溫度在 25℃～30℃ 最適合發酵，膨脹得最明顯',
      '甲麵團因為環境溫度太低，幾乎沒有發酵膨脹',
      '麵團膨脹主要是酵母菌在適當溫度下的發酵作用，不是酸鹼反應',
      '只要在三個麵團裡都倒入食醋，就能讓它們發酵膨脹得更快'
    ],
    answer: [0, 1, 2],
    explanation: '酵母發酵需要 25℃～30℃ 的適當溫度（乙最明顯，甲過冷不發酵，丙過熱酵母會被燙死）；麵團膨脹是酵母發酵，不是靠加醋（酸鹼性）。'
  },
  {
    id: 'sci-ext-051',
    unit: 'U3',
    difficulty: 'hard',
    type: 'match',
    concept: '溫度變化方向與可逆性綜合配對',
    conceptGroup: 'sci-temp-reversible',
    source: '✨ 變形改寫題（原自明霖・翰林校用卷）',
    isVariant: true,
    prompt: '請判斷下列四種物質變化的「溫度方向」以及「是否可回復原狀」，並完成配對：',
    matchLeft: [
      '把液態牛奶放進冷凍庫結成牛奶冰棒',
      '把生雞蛋打進熱鍋煎成荷包蛋',
      '把固體巧克力塊隔水加熱融化成液體',
      '把點燃的線香燒成香灰'
    ],
    matchRight: [
      '溫度下降，且回溫後可回復原狀',
      '溫度上升，食物煮熟無法回復原狀',
      '溫度上升，且降溫後可回復原狀',
      '溫度上升燃燒，變成新物質無法回復'
    ],
    answer: [0, 1, 2, 3],
    explanation: '牛奶結冰是降溫可逆；巧克力融化是升溫可逆；煎蛋與線香燃燒則是受熱後性質改變、降溫也無法回復原狀的不可逆變化。'
  },
  {
    id: 'sci-ext-052',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '四杯未知溶液紫色高麗菜汁反推',
    conceptGroup: 'sci-acid-base-indicator',
    source: '✨ 變形改寫題（原自翰林校用卷・奇鼎）',
    isVariant: true,
    prompt: '自然課進行神秘溶液闖關，將紫色高麗菜汁滴入四杯溶液後，顏色變化為：甲杯變紅色、乙杯維持紫色、丙杯變藍綠色、丁杯變粉紅色。老師提示這四杯分別是「食醋、純水、常見肥皂水、汽水」，下列推測何者「一定錯誤」？',
    options: [
      '乙杯是中性的純水',
      '丙杯是鹼性的常見肥皂水',
      '甲杯是酸性的食醋',
      '丙杯是甜的汽水'
    ],
    answer: 3,
    explanation: '汽水屬於「酸性」飲料，遇紫色高麗菜汁會變紅色／粉紅色系，不可能讓紫色高麗菜汁變成藍綠色（丙杯一定是鹼性的肥皂水）！'
  },
  {
    id: 'sci-ext-053',
    unit: 'U3',
    difficulty: 'hard',
    type: 'multi',
    concept: '酸鹼生活應用與實驗安全檢核',
    conceptGroup: 'sci-acid-base-clean',
    source: '✨ 變形改寫題（原自良品・翰林課堂練習）',
    isVariant: true,
    prompt: '關於日常生活中物質的酸鹼性應用與實驗安全，下列哪些說法是「正確」的？（複選）',
    options: [
      '清除電鍋或熱水瓶內的白色水垢，應使用酸性的檸檬酸溶液',
      '面對未知的透明水溶液，絕對不可以隨意用嘴品嘗來判斷酸鹼性',
      '因為常見肥皂水是鹼性，滴入紫色高麗菜汁後會變成紅色系',
      '在溫熱豆漿中加入食醋形成塊狀，是酸性物質造成性質改變的應用'
    ],
    answer: [0, 1, 3],
    explanation: '檸檬酸除水垢、不可隨意試吃未知液體、豆漿加醋結塊皆正確；常見肥皂水為鹼性，遇紫色高麗菜汁會變「藍綠色系」，不是紅色系。'
  },
  {
    id: 'sci-ext-054',
    unit: 'U3',
    difficulty: 'medium',
    type: 'fill',
    concept: '紫色高麗菜遇酸性醬汁變色',
    conceptGroup: 'sci-acid-base-indicator',
    source: '✨ 變形改寫題（原自小統領・翰林校用卷）',
    isVariant: true,
    prompt: '餐廳的涼拌紫色高麗菜沙拉原本呈深紫色，淋上含有食醋的油醋醬拌勻後，菜葉顏色會明顯轉變成「＿＿＿」色系。（請填「紅」或「藍綠」）',
    placeholder: '請輸入：紅 或 藍綠',
    answer: ['紅', '紅色', '紅色系', '粉紅', '粉紅色'],
    explanation: '油醋醬含有「醋」（酸性物質），紫色高麗菜遇到酸性物質會從紫色變成「紅」色系（粉紅或紫紅色）。'
  },
  {
    id: 'sci-ext-055',
    unit: 'U3',
    difficulty: 'hard',
    type: 'fill',
    concept: '無字天書的溫度變化條件',
    conceptGroup: 'sci-acid-base-heat',
    source: '✨ 變形改寫題（原自翰林小無敵・校用卷）',
    isVariant: true,
    prompt: '用檸檬汁或小蘇打糊在白紙上寫「無字天書」，晾乾後必須再透過「＿＿＿」（填「高溫」或「低溫」）加熱處理，隱藏的字跡才會顯現出來，且顯現後不可回復。',
    placeholder: '請輸入：高溫 或 低溫',
    answer: ['高溫', '高熱', '加熱'],
    explanation: '無論使用酸性檸檬汁或鹼性小蘇打糊製作無字天書，都必須經過「高溫」（如高瓦數燈泡或熱熨斗）促使物質變化，字跡才會顯現且不可逆。'
  },
  {
    id: 'sci-ext-056',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '真空環境無法傳播聲音素養',
    conceptGroup: 'sci-sound-medium',
    source: '✨ 變形改寫題（原自小統領第5回・翰林校用卷）',
    isVariant: true,
    prompt: '兩位太空人在沒有空氣（真空）的外太空中出艙作業，即使面對面用力喊話，彼此也完全聽不見對方直接傳來的聲音，必須靠無線電溝通。這主要是因為什麼原因？',
    options: [
      '太空人的喉嚨在外太空無法振動',
      '聲音必須依靠固體、液體或氣體等物質傳播，真空中沒有介質無法傳聲',
      '聲音在外太空中會全部轉變成光線',
      '外太空太暗了，沒有光就聽不見聲音'
    ],
    answer: 1,
    explanation: '聲音必須透過「物質」（固體、液體或氣體）才能傳播出去。外太空是沒有空氣的真空環境，缺乏傳播介質，因此聲音無法直接傳播！'
  },
  {
    id: 'sci-ext-057',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '振動幅度大小與音量大小關係',
    conceptGroup: 'sci-sound-vibrate',
    source: '✨ 變形改寫題（原自奇鼎・小統領第5回）',
    isVariant: true,
    prompt: '小晴在鼓面上撒了幾顆綠豆做實驗，第一次輕輕敲鼓，第二次用力敲鼓。請問第二次用力敲鼓時，綠豆的跳動和聽見的聲音會有什麼變化？',
    options: [
      '鼓面振動變大，綠豆跳得更高，聲音也變大聲',
      '鼓面振動變小，綠豆幾乎不動，聲音變小聲',
      '綠豆跳得更低，但聲音反而變大聲',
      '綠豆跳得更高，但聲音大小完全沒有改變'
    ],
    answer: 0,
    explanation: '用力敲鼓會讓鼓面「振動得更劇烈（振幅變大）」，因此鼓面上的綠豆會跳得更高，發出來的聲音也會變得更大聲！'
  },
  {
    id: 'sci-ext-058',
    unit: 'U4',
    difficulty: 'hard',
    type: 'multi',
    concept: '「光源」與「反光物體」精準區分',
    conceptGroup: 'sci-light-source',
    source: '✨ 變形改寫題（原自明霖・翰林校用卷第14回）',
    isVariant: true,
    prompt: '在完全黑暗的環境中，下列哪些物體本身「能夠自己發光」，屬於真正的「光源」？（複選）',
    options: [
      '點燃發亮的蠟燭',
      '夜空中明亮的滿月',
      '開機亮著的手機螢幕',
      '教室牆壁上的大鏡子',
      '夜空中正在綻放的煙火',
      '義交身上穿的反光背心'
    ],
    answer: [0, 2, 4],
    explanation: '點燃的蠟燭、亮著的手機螢幕、綻放的煙火都能自行發光，是「光源」；滿月、鏡子、反光背心本身都不會發光，只是反射其他光源的光。'
  },
  {
    id: 'sci-ext-059',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '由影子方位反推光源位置',
    conceptGroup: 'sci-light-straight',
    source: '✨ 變形改寫題（原自良品・明霖）',
    isVariant: true,
    prompt: '某天下午放學時，小華站在空曠操場上，發現自己的影子往身體的「東邊」拉長。根據光的直線前進特性，此時太陽（光源）最可能位於他的哪一個方向？',
    options: ['東邊', '西邊', '正頭頂上方', '影子的位置與太陽方向無關'],
    answer: 1,
    explanation: '因為光沿直線前進，影子永遠出現在光源的「相反方向」。既然影子在東邊，光源（下午西斜的太陽）就在相反的「西邊」！'
  },
  {
    id: 'sci-ext-060',
    unit: 'U4',
    difficulty: 'hard',
    type: 'match',
    concept: '聲與光科學原理綜合配對',
    conceptGroup: 'sci-light-reflect',
    source: '✨ 變形改寫題（原自翰林校用卷・良品・奇鼎）',
    isVariant: true,
    prompt: '請將下列四個生活情境與背後對應的科學原理配對起來：',
    matchLeft: [
      '皮影戲布幕上出現清晰的人偶黑影',
      '轉角巷口的凸面反光鏡照出對向來車',
      '救護車閃爍紅藍警示燈並鳴響警笛',
      '游泳時潛在水裡聽見岸邊老師吹哨子'
    ],
    matchRight: [
      '光的直線前進',
      '光的反射',
      '聲音與光結合的應用',
      '聲音透過空氣與水（液體）傳播'
    ],
    answer: [0, 1, 2, 3],
    explanation: '皮影戲影子＝光的直線前進；反光鏡＝光的反射；救護車閃燈加鳴笛＝聲光結合應用；水下聽見岸上哨音＝聲音可從氣體傳入液體中。'
  },
  {
    id: 'sci-ext-061',
    unit: 'U4',
    difficulty: 'hard',
    type: 'fill',
    concept: '潛望鏡與萬花筒的共同光學原理',
    conceptGroup: 'sci-light-reflect',
    source: '✨ 變形改寫題（原自小統領第5回・良品）',
    isVariant: true,
    prompt: '潛水艇用來觀察海面動靜的「潛望鏡」，以及轉動就能看到對稱花紋的「萬花筒」，內部都裝有多面鏡子，是利用光的「＿＿＿」原理製作而成的。（請填兩個字）',
    placeholder: '請輸入兩個字科學名詞',
    answer: ['反射', '光的反射'],
    explanation: '潛望鏡利用兩片斜放 45 度的鏡子兩次反射光線，萬花筒利用多面鏡子重複反射，兩者都是「光的反射」的經典應用。'
  },
  {
    id: 'sci-ext-062',
    unit: 'U4',
    difficulty: 'medium',
    type: 'match',
    concept: '生活聲光設計分類配對',
    conceptGroup: 'sci-sound-light-app',
    source: '✨ 變形改寫題（原自翰林校用卷第11回）',
    isVariant: true,
    prompt: '請將下列四種生活設施或現象，依照其主要運用的聲光特性進行配對：',
    matchLeft: [
      '海岸邊夜間指引船隻航行的燈塔',
      '大街小巷提醒民眾出來倒垃圾的音樂聲',
      '火車通過前亮起紅燈並噹噹響的平交道',
      '大太陽下在茂密樹冠下方形成的涼爽樹蔭'
    ],
    matchRight: [
      '純粹光的應用（照明與指引）',
      '純粹聲音的應用（傳遞訊息）',
      '聲音與光結合的警示應用',
      '光直線前進被遮擋形成影子'
    ],
    answer: [0, 1, 2, 3],
    explanation: '燈塔只用光；垃圾車音樂只用聲音；平交道同時結合閃燈（光）與警示鈴（聲音）；樹蔭則是陽光直線前進被樹葉阻擋所形成的影子。'
  },

  // =========================================================================
  // 官方缺口壓軸補強題（7 題：翰林小無敵自然 第24回・翰林課堂練習 U3-4）
  // =========================================================================
  {
    id: 'sci-ext-063',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '閱讀素養：酸鹼中和原理',
    conceptGroup: 'sci-acid-base-indicator',
    source: '翰林小無敵自然 第24回 閱讀素養',
    isVariant: false,
    passage: '　　〈奇妙的酸鹼中和〉\n　　科學上常用 pH 值來表示水溶液的酸鹼性質：pH 值小於 7 為酸性（如檸檬汁、食醋），pH 值等於 7 為中性（如純水），pH 值大於 7 為鹼性（如肥皂水、小蘇打水溶液）。當適當比例的酸性水溶液與鹼性水溶液混合時，會發生「酸鹼中和」作用，使混合後的水溶液趨近中性，此時滴入紫色高麗菜汁就會維持原本的紫色。\n　　生活中常見許多酸鹼中和的運用，例如胃酸過多時服用弱鹼性胃藥中和，或是被蚊蟲叮咬（酸性分泌物）時塗抹弱鹼性的肥皂水或小蘇打水來舒緩不適。',
    prompt: '根據〈奇妙的酸鹼中和〉短文內容，將下列哪一組水溶液混合後，「無法」達成酸鹼中和？',
    options: [
      'pH 值 2.5 的檸檬汁和小蘇打水溶液',
      'pH 值 3.0 的白醋和鹼水',
      'pH 值 7.6 的肥皂水和小蘇打水溶液',
      'pH 值 4.5 的汽水和肥皂水'
    ],
    answer: 2,
    explanation: '酸鹼中和必須將「酸性（pH＜7）」與「鹼性（pH＞7）」水溶液混合才能達成。pH 值 7.6 的肥皂水大於 7 屬於鹼性，小蘇打水溶液也是鹼性，兩者皆為鹼性溶液，因此無法達成酸鹼中和。'
  },
  {
    id: 'sci-ext-064',
    unit: 'U3',
    difficulty: 'hard',
    type: 'single',
    concept: '閱讀素養：酸鹼中和與稀釋辨析',
    conceptGroup: 'sci-acid-base-indicator',
    source: '翰林小無敵自然 第24回 閱讀素養',
    isVariant: false,
    passage: '　　〈奇妙的酸鹼中和（摘要）〉\n　　將酸性溶液（pH＜7）與鹼性溶液（pH＞7）以適當比例混合，會產生趨近中性的「酸鹼中和」作用，減弱原本的酸鹼性質；若只是加入中性的水，則僅是降低濃度的「稀釋」現象，並非酸鹼中和。',
    prompt: '承接〈奇妙的酸鹼中和〉的科學概念，下列哪一個生活實例「不是」酸鹼中和的例子？',
    options: [
      '胃酸分泌過多不適時，依醫師指示服用弱鹼性胃藥',
      '檸檬汁太酸時加入白開水',
      '農田土壤過度酸化時，撒入鹼性的石灰粉改良土壤',
      '皮膚接觸到蚊蟲酸性分泌物時，塗抹弱鹼性肥皂水舒緩'
    ],
    answer: 1,
    explanation: '「檸檬汁太酸時加入白開水」只是加入中性水讓酸味變淡，屬於「稀釋」現象而非酸鹼中和；其餘三個例子都是利用鹼性物質中和酸性物質的應用。'
  },
  {
    id: 'sci-ext-065',
    unit: 'U3',
    difficulty: 'medium',
    type: 'single',
    concept: '鐵生鏽的多重影響因素',
    conceptGroup: 'sci-matter-rust',
    source: '翰林課堂練習 U3',
    isVariant: false,
    prompt: '停放在戶外的鐵製腳踏車與公園鐵欄杆特別容易生鏽，下列哪一項因素會影響鐵生鏽的程度？',
    options: ['溫度', '空氣', '酸鹼性', '以上皆是'],
    answer: 3,
    explanation: '鐵生鏽除了與水分有關之外，還會受到溫度、空氣（氧氣）以及酸鹼性物質的影響，這些因素都會改變生鏽的程度與速度，因此答案為「以上皆是」。'
  },
  {
    id: 'sci-ext-066',
    unit: 'U3',
    difficulty: 'medium',
    type: 'single',
    concept: '使物體溫度升高的方法',
    conceptGroup: 'sci-temp-reversible',
    source: '翰林課堂練習 U3',
    isVariant: false,
    prompt: '生活中常需要改變物體的溫度，下列哪一種方法「不能」使物體的溫度升高？',
    options: ['太陽照射', '物質燃燒', '摩擦', '放入冷凍庫'],
    answer: 3,
    explanation: '太陽照射、物質燃燒與物體互相摩擦都能產生熱量使溫度升高；「放入冷凍庫」只會讓物體降溫變冷，無法使溫度升高。'
  },
  {
    id: 'sci-ext-067',
    unit: 'U4',
    difficulty: 'hard',
    type: 'tf',
    concept: '光的直進與粗糙表面反射迷思',
    conceptGroup: 'sci-light-straight',
    source: '翰林課堂練習 U4',
    isVariant: false,
    prompt: '光碰到表面較粗糙的物體時，會產生明顯的彎曲前進現象。',
    answer: false,
    explanation: '錯誤！光在均勻的空氣中永遠沿著「直線前進」。光碰到表面較粗糙的物體時，只會向四面八方散射反射，並不會變成彎曲前進！'
  },
  {
    id: 'sci-ext-068',
    unit: 'U4',
    difficulty: 'hard',
    type: 'multi',
    concept: '明顯反光物品辨別',
    conceptGroup: 'sci-light-reflect',
    source: '翰林課堂練習 U4',
    isVariant: false,
    prompt: '用手電筒照射下列生活中的物品，哪些物品能夠「明顯反光」，容易觀察到光的反射現象？（複選）',
    options: [
      '報紙',
      '鋁箔紙',
      '湖水表面',
      '金屬片',
      '抹布',
      '資料夾透明內頁'
    ],
    answer: [1, 2, 3, 5],
    explanation: '鋁箔紙、平靜的湖水表面、金屬片與資料夾透明內頁的表面較光滑平整，能明顯反射光線；報紙與抹布表面較粗糙，反光現象不明顯。'
  },
  {
    id: 'sci-ext-069',
    unit: 'U4',
    difficulty: 'hard',
    type: 'single',
    concept: '閱讀素養：現代聲音科技 Podcast',
    conceptGroup: 'sci-sound-light-app',
    source: '翰林小無敵自然 第24回 閱讀素養',
    isVariant: false,
    passage: '　　〈什麼是 PODCAST？〉\n　　Podcast（播客）是一種透過網際網路收聽的現代數位聲音節目。主持人或創作者會先錄製好知識科普、故事或訪談等音訊內容，再上傳到網路平臺。聽眾不需要準時守在收音機旁，只要利用手機、平板電腦或桌上型電腦等連網裝置，就能隨時隨地挑選想聽的集數播放、暫停或重聽。由於節目是事先錄製完成的，收聽時並無法直接與主持人進行即時語音互動，聽眾大多透過平臺留言回饋想法。',
    prompt: '根據〈什麼是 PODCAST？〉短文內容，關於 Podcast 的敘述，下列哪一項是「錯誤」的？',
    options: [
      'Podcast 是運用網際網路傳播聲音節目的現代應用',
      '聽眾可以依照自己的時間隨時播放、暫停或重複收聽',
      'Podcast 只能在手機上播放且能與聽眾即時語音互動',
      '創作者通常會先錄製好節目音訊再上傳到網路平臺'
    ],
    answer: 2,
    explanation: 'Podcast 可在手機、平板與電腦等多種連網裝置上播放，且節目屬於預先錄製上傳，無法在收聽時與主持人進行即時語音互動，因此「Podcast 只能在手機上播放且能與聽眾即時語音互動」的敘述錯誤。'
  }
];
