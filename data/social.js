window.EXAM_BANKS = window.EXAM_BANKS || {};

window.EXAM_BANKS.social = {
  id: 'social',
  name: '社會',
  publisher: '康軒 4上',
  examTitle: '第二次段考（期末）',
  scopeLabel: '第 3 ～ 4 單元',
  color: '#D97706',
  accentSoft: '#FFFBEB',
  icon: '🏛️',
  units: [
    { id: 'U3', name: '第3單元 家鄉的信仰與老街生活' },
    { id: 'U4', name: '第4單元 家鄉的作息與節慶' }
  ],
  questions: [
    // === 是非題（專門挑易錯陷阱與反轉敘述）===
    {
      id: 'soc-001',
      unit: 'U3',
      difficulty: 'hard',
      type: 'tf',
      concept: '漢人信仰與常見廟宇',
      conceptGroup: 'soc-belief-temple',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '漢人廟宇供奉的神明，常見的有土地公和媽祖，其中「媽祖廟」是臺灣最常見的廟宇。',
      answer: false,
      explanation: '錯誤！臺灣最常見的廟宇是「土地公廟」（福德正神），幾乎大街小巷、田頭田尾都看得到。'
    },
    {
      id: 'soc-002',
      unit: 'U3',
      difficulty: 'hard',
      type: 'tf',
      concept: '原住民信仰類型',
      conceptGroup: 'soc-indigenous-belief',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '「彩虹橋傳說」是泰雅族的自然神靈信仰，他們相信只要成為有用的人，死後就可以通過彩虹橋，成為山神的子民。',
      answer: false,
      explanation: '錯誤！彩虹橋傳說是泰雅族的「祖靈信仰」（並非自然神靈），相信死後通過彩虹橋可以與「祖靈」相聚。'
    },
    {
      id: 'soc-003',
      unit: 'U3',
      difficulty: 'medium',
      type: 'tf',
      concept: '廟宇與老街的關聯',
      conceptGroup: 'soc-oldstreet-origin',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '早期的市集和商店街，大多離廟宇很遠，只有少數在廟宇附近的商店街，才會形成現在的老街。',
      answer: false,
      explanation: '錯誤！早期廟宇是人群聚集的中心，因此會吸引許多商人、小販在廟宇「附近」聚集販賣，進而形成市集與老街。'
    },
    {
      id: 'soc-004',
      unit: 'U3',
      difficulty: 'medium',
      type: 'tf',
      concept: '老街的現代轉變',
      conceptGroup: 'soc-oldstreet-change',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '由於新住民和國際移工的增加，家鄉的老街已經完全被取代，成為各種不同文化的商店街。',
      answer: false,
      explanation: '錯誤！新住民和國際移工的加入並「沒有」讓老街完全被取代，而是讓家鄉的街道呈現更豐富、多元的風貌。'
    },
    {
      id: 'soc-005',
      unit: 'U3',
      difficulty: 'medium',
      type: 'tf',
      concept: '老街的現代轉變',
      conceptGroup: 'soc-oldstreet-change',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '為了維護老街的傳統價值，必須保留最原始的風貌，絕對不能出現新的商店。',
      answer: false,
      explanation: '錯誤！老街會隨時代發展而轉變，無論是保留原始建築，或是像臺中南屯老街那樣「傳統與新興商店並存」，都能展現重要的文化特色。'
    },
    {
      id: 'soc-006',
      unit: 'U3',
      difficulty: 'medium',
      type: 'tf',
      concept: '廟宇的功能演變',
      conceptGroup: 'soc-belief-temple',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '早期家鄉的廟宇是當地的信仰中心，但人們常藉由廟宇儀式和祭典進行休閒聚會與聯絡感情，所以廟宇的信仰功能現在已經消失了。',
      answer: false,
      explanation: '錯誤！廟宇除了凝聚情感與休閒聚會，至今「信仰功能依舊存在」。'
    },
    {
      id: 'soc-007',
      unit: 'U4',
      difficulty: 'hard',
      type: 'tf',
      concept: '原住民木刻畫曆',
      conceptGroup: 'soc-calendar-bunun',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '原住民族會利用口耳相傳或畫圖的方式傳授生活經驗，其中「魯凱族」會用刀子在木板上刻畫圖形符號（板曆），提醒族人生活要規律。',
      answer: false,
      explanation: '錯誤！使用木刻畫曆（板曆）記錄農事與祭典的是「布農族」，不是魯凱族！這是段考超高頻陷阱題。'
    },
    {
      id: 'soc-008',
      unit: 'U4',
      difficulty: 'hard',
      type: 'tf',
      concept: '農曆與陽曆的差異',
      conceptGroup: 'soc-calendar-lunar',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '漢人的祖先觀察自然的變化發明農曆，並搭配星期制，成為現在我們使用的「陽曆」。',
      answer: false,
      explanation: '錯誤！漢人祖先發明的是「農曆」，用來安排農事與傳統節慶；陽曆與星期制是後來從西方傳入並通用的曆法。'
    },
    {
      id: 'soc-009',
      unit: 'U4',
      difficulty: 'hard',
      type: 'tf',
      concept: '原住民祭典時間',
      conceptGroup: 'soc-festival-indigenous',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '原住民族會配合生活環境與季節變化安排祭典，其中「邵族」舉行播種祭的時間，大約在國曆 7～9 月。',
      answer: false,
      explanation: '錯誤！邵族舉行播種祭的時間是在「春季」，大約在農曆 3 月，目的是祈求作物順利成長、豐收。'
    },
    {
      id: 'soc-010',
      unit: 'U4',
      difficulty: 'medium',
      type: 'tf',
      concept: '原住民飛魚祭',
      conceptGroup: 'soc-festival-indigenous',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '雅美族（達悟族）捕撈飛魚的相關祭典中，「飛魚終食祭」是一年中最後一次享用飛魚乾，並將剩下的飛魚乾送出或丟棄，以表達對自然的敬畏。',
      answer: true,
      explanation: '正確！達悟族透過招魚祭、飛魚收藏祭到飛魚終食祭等嚴謹規範，展現永續利用海洋資源的智慧。'
    },
    {
      id: 'soc-011',
      unit: 'U4',
      difficulty: 'medium',
      type: 'tf',
      concept: '漢人傳統節慶習俗',
      conceptGroup: 'soc-festival-han',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '漢人在「元宵節」這天會與家人圍爐團圓，吃完團圓飯後長輩還會發壓歲錢給晚輩。',
      answer: false,
      explanation: '錯誤！圍爐吃團圓飯與發壓歲錢是「除夕」的習俗；元宵節則是賞花燈、猜燈謎、吃湯圓。'
    },
    {
      id: 'soc-012',
      unit: 'U4',
      difficulty: 'medium',
      type: 'tf',
      concept: '多元文化節慶',
      conceptGroup: 'soc-modern-holiday',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '潑水節活動是泰國傳統的新年習俗，後來因為互相潑水看起來像是吵架，現在已經取消這樣的活動。',
      answer: false,
      explanation: '錯誤！潑水節互相潑水是表達祝福、洗去過去一年不順利的儀式，至今仍是重要且受歡迎的新年活動。'
    },

    // === 選擇題（中等與困難）===
    {
      id: 'soc-013',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      concept: '原住民祭典演變',
      conceptGroup: 'soc-festival-indigenous',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '下列哪一個「鄒族」的祭典活動，過去是祈求征戰勝利，現在則是祈求天神的保佑與祝福？',
      options: ['戰祭', '祖靈祭', '飛魚祭', '大獵祭'],
      answer: 0,
      explanation: '鄒族的「戰祭（Mayasvi）」過去祈求征戰勝利，現今轉化為祈求天神保佑部落平安與傳承文化。'
    },
    {
      id: 'soc-014',
      unit: 'U3',
      difficulty: 'medium',
      type: 'single',
      concept: '早期廟宇的功能',
      conceptGroup: 'soc-belief-temple',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '下列哪一項「不是」早期家鄉廟宇的功能？',
      options: ['舉辦各種儀式與祭典', '聯絡家鄉居民的情感', '幫家鄉居民治病', '是當地的信仰中心'],
      answer: 2,
      explanation: '廟宇是信仰中心、祭典場所與凝聚居民情感的地方，但不具備專業醫療治病的功能（生病仍須看醫生）。'
    },
    {
      id: 'soc-015',
      unit: 'U3',
      difficulty: 'medium',
      type: 'single',
      concept: '傳統信仰與環保',
      conceptGroup: 'soc-belief-temple',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '現代有些廟宇會採取「減香」或集中焚燒紙錢，主要是為了下列哪一項原因？',
      options: ['信徒變少', '受到其他宗教的影響', '表達對神明的不敬', '響應環保、減少空氣汙染'],
      answer: 3,
      explanation: '現代廟宇減少燒香與金紙，主要是為了響應環保、減少空氣汙染，同時以雙手合十維持對神明的誠敬。'
    },
    {
      id: 'soc-016',
      unit: 'U3',
      difficulty: 'medium',
      type: 'single',
      concept: '老街街屋構造',
      conceptGroup: 'soc-oldstreet-origin',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '老街是各種貨物交易的地方，早期當地商家平常起居作息的場所通常在哪裡？',
      options: ['店鋪正前方', '離老街有點距離的住家', '店鋪後方或樓上', '店鋪外的騎樓'],
      answer: 2,
      explanation: '老街街屋多為「住商混合」設計，前方做生意，後方或樓上作為家人起居生活空間，門前設有遮陽避雨的騎樓。'
    },
    {
      id: 'soc-017',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      concept: '臺灣各地老街特色',
      conceptGroup: 'soc-oldstreet-compare',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '關於臺灣各地老街轉變的敘述，下列哪一項是「正確」的？',
      options: [
        '鹿港老街最有名的特色點心是金牛角麵包',
        '南屯老街現在傳統商店及新興商店並存',
        '三峽老街保留了紅磚斜屋頂的閩南式建築風格',
        '金城老街轉變為寧靜純住宅區'
      ],
      answer: 1,
      explanation: '臺中「南屯老街」早期多農具店，現在傳統與新興商店並存。鹿港老街是閩南式紅磚斜屋頂＋牛舌餅；三峽老街是紅磚拱廊＋染布＋金牛角麵包。'
    },
    {
      id: 'soc-018',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      concept: '多元文化商店街',
      conceptGroup: 'soc-oldstreet-change',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '現在到臺北市「北平西路」上，可以看到許多來自哪一個國家的特色商店與料理？',
      options: ['印尼', '越南', '韓國', '埃及'],
      answer: 0,
      explanation: '臺北車站旁的北平西路聚集了許多「印尼」特色商店、餐廳與日用品店（例如薑黃飯也是印尼常見特色美食）。'
    },
    {
      id: 'soc-019',
      unit: 'U3',
      difficulty: 'medium',
      type: 'single',
      concept: '神明別稱與宗教活動',
      conceptGroup: 'soc-belief-temple',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '下列哪一位神明又稱為「福德正神」，守護地方平安與農作豐收？',
      options: ['保生大帝', '土地公', '城隍爺', '三山國王'],
      answer: 1,
      explanation: '土地公尊稱為「福德正神」，是臺灣最親民、廟宇數量最多的地方守護神。'
    },
    {
      id: 'soc-020',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      concept: '傳統農耕與作息',
      conceptGroup: 'soc-calendar-lunar',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '農耕是早期漢人最主要的生產活動，下列關於種稻的敘述，哪一項「錯誤」？',
      options: [
        '順序大致為插秧、除草施肥、收割',
        '目前許多農事已經機械化',
        '目前全臺灣都維持一年只種植並收穫一次',
        '農家會利用農閒時間舉辦節慶活動'
      ],
      answer: 2,
      explanation: '臺灣氣候溫暖，許多地區稻米一年可「二穫」（收成兩次），並不是維持一年只收穫一次。'
    },
    {
      id: 'soc-021',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      concept: '原住民狩獵與季節智慧',
      conceptGroup: 'soc-calendar-bunun',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '魯凱族長輩告訴子孫「打獵要在冬天」，主要是因為什麼原因？',
      options: [
        '作物種植剛結束才有力氣打獵',
        '利用動物全部冬眠時比較好抓',
        '天氣寒冷，捕獲的獵物比較容易保存',
        '很多動物只會在冬天出來找食物'
      ],
      answer: 2,
      explanation: '冬天氣溫較低，沒有冰箱的早期社會裡，獵物較不容易腐壞、方便保存，也避開動物春季繁殖期。'
    },
    {
      id: 'soc-022',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      concept: '現代節日分類',
      conceptGroup: 'soc-modern-holiday',
      source: '康軒新挑戰 期末評量(一)',
      prompt: '下列關於現代節日的敘述，哪一項是「正確」的？',
      options: [
        '所有的現代節日都會放假',
        '現代節日大多以農曆訂定',
        '耶誕節是屬於「與議題相關」的節日',
        '我們國家的開國紀念日是一年的第一天（1 月 1 日）'
      ],
      answer: 3,
      explanation: '開國紀念日為國曆 1 月 1 日。現代節日多以「陽曆」訂定、並非全部放假（如青年節、母親節、世界閱讀日），耶誕節則屬於「與外來文化相關的節日」。'
    },
    {
      id: 'soc-023',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      concept: '現代節日分類',
      conceptGroup: 'soc-modern-holiday',
      source: '康軒新挑戰 期末評量(一) & (二)',
      prompt: '下列哪一個節日「不屬於」人生不同階段的節日？',
      options: ['兒童節', '青年節', '母親節', '教師節'],
      answer: 3,
      explanation: '兒童節、青年節、母親節、父親節屬於「人生不同階段的節日」；「教師節」與勞動節、警察節同屬「各行各業的節日」。'
    },
    {
      id: 'soc-024',
      unit: 'U4',
      difficulty: 'medium',
      type: 'single',
      concept: '端午節習俗意義',
      conceptGroup: 'soc-festival-han',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '端午節時天氣漸漸炎熱，容易孳生蚊蟲與疾病，因此發展出下列哪一項習俗？',
      options: [
        '用植物的葉子包粽子',
        '配戴香包或在門口插艾草、菖蒲',
        '舉辦划龍舟比賽',
        '在中午的時候立蛋'
      ],
      answer: 1,
      explanation: '艾草、菖蒲與香包內的中藥草具有特殊氣味，能驅趕蚊蟲、避邪防疫，對應夏季防病的需求。'
    },
    {
      id: 'soc-025',
      unit: 'U4',
      difficulty: 'medium',
      type: 'single',
      concept: '原住民太魯閣族祖靈祭',
      conceptGroup: 'soc-festival-indigenous',
      source: '康軒新挑戰 期末評量(二)',
      prompt: '太魯閣族在作物收成後，會準備豬肉和各種作物祭拜祖靈，主要是祈求什麼事？',
      options: ['明年作物豐收', '出海漁獲滿載', '通過彩虹橋', '比賽獲勝'],
      answer: 0,
      explanation: '太魯閣族在作物收成後舉行祖靈祭，感謝祖靈保佑並祈求來年農作物依然豐收。'
    },

    // === 配合題／連連看（平板點選配對）===
    {
      id: 'soc-026',
      unit: 'U4',
      difficulty: 'hard',
      type: 'match',
      concept: '各族群傳統祭典配對',
      conceptGroup: 'soc-festival-indigenous',
      source: '康軒新挑戰 期末評量(一) 配合題',
      prompt: '請將下列「傳統信仰與節慶」和對應的說明配對起來：',
      matchLeft: [
        '中元節',
        '媽祖遶境',
        '排灣族五年祭',
        '卑南族大獵祭',
        '元宵節',
        '阿美族豐年祭'
      ],
      matchRight: [
        '漢人祭拜孤魂、放水燈等習俗',
        '漢人傳統信仰神明，每年舉辦遶境活動',
        '迎接祖靈回部落探訪子孫，表達感謝與追念',
        '長老帶領男子進行狩獵考驗，傳承狩獵技巧',
        '春節慶祝的尾聲，舉辦燈會、猜燈謎',
        '透過傳統歌舞與祭典，感謝上天恩賜'
      ],
      answer: [0, 1, 2, 3, 4, 5],
      explanation: '區分各族重點祭典：排灣族＝五年祭；卑南族＝大獵祭；阿美族＝豐年祭；邵族＝播種祭；賽夏族＝祖靈祭／矮靈祭。'
    },
    {
      id: 'soc-027',
      unit: 'U4',
      difficulty: 'hard',
      type: 'match',
      concept: '現代節日與日期配對',
      conceptGroup: 'soc-modern-holiday',
      source: '康軒新挑戰 期末評量(一) 連連看',
      prompt: '請將下列「現代節日」與對應的「國曆日期」配對起來：',
      matchLeft: ['世界閱讀日', '青年節', '開國紀念日', '父親節', '警察節', '母親節'],
      matchRight: ['4 月 23 日', '3 月 29 日', '1 月 1 日', '8 月 8 日', '6 月 15 日', '5 月第二個星期日'],
      answer: [0, 1, 2, 3, 4, 5],
      explanation: '記憶小撇步：1/1 開國紀念日、3/29 青年節、4/23 世界閱讀日、5 月第二週日母親節、6/15 警察節、8/8 父親節。'
    },
    {
      id: 'soc-028',
      unit: 'U3',
      difficulty: 'medium',
      type: 'match',
      concept: '家鄉多元信仰場所配對',
      conceptGroup: 'soc-belief-temple',
      source: '康軒第3單元 多元信仰統整配對',
      prompt: '臺灣家鄉擁有多元豐富的宗教文化，請將下列「信仰場所」與對應的信仰特色配對起來：',
      matchLeft: ['土地公廟', '媽祖廟', '教會', '清真寺'],
      matchRight: [
        '臺灣最常見的廟宇，供奉福德正神，守護地方平安與農作豐收',
        '供奉天上聖母，早期保佑航海平安，每年常舉辦盛大的遶境活動',
        '基督教或天主教信徒做禮拜、唱詩歌與凝聚社區情感的場所',
        '伊斯蘭教信徒禮拜與聚會的場所，信徒遵循不吃豬肉等飲食規範'
      ],
      answer: [0, 1, 2, 3],
      explanation: '土地公廟（福德正神）是臺灣最常見的廟宇；媽祖廟（天上聖母）每年常舉辦熱鬧的遶境活動；教會是信徒做禮拜唱詩歌的場所；清真寺則是伊斯蘭教信徒禮拜聚會之地。'
    },

    // === 多選素養勾選題（完全還原 PDF 素養養成題）===
    {
      id: 'soc-029',
      unit: 'U3',
      difficulty: 'hard',
      type: 'multi',
      concept: '老街文化素養題',
      conceptGroup: 'soc-oldstreet-compare',
      source: '康軒新挑戰 期末評量(一) 素養養成題',
      passage: '　　豐傑和家人參加鹿港文化之旅，參觀香火鼎盛的天后宮和龍山寺，也走訪離廟宇很近的鹿港老街。解說員說，鹿港老街保留了紅磚斜屋頂的閩南式建築風格，和三峽老街的紅磚拱廊建築不同。他們還看了老師傅現場製作燈籠，買了老街特色產品牛舌餅，滿載而歸。',
      prompt: '閱讀短文後，請選出所有「正確」的敘述（複選）：',
      options: [
        '老街附近通常都有廟宇，天后宮和龍山寺是鹿港老街附近有名的廟宇',
        '三峽老街保留了紅磚拱門（拱廊）的建築特色',
        '鹿港老街保留了臺中市重要的傳統老街文化',
        '到鹿港老街除了可以看到早期的閩南式建築，也可以看到民俗工藝的製作',
        '鹿港老街有許多賣金牛角麵包的店家'
      ],
      answer: [0, 1, 3],
      explanation: '「鹿港老街保留了臺中市重要的傳統老街文化」錯誤，因為鹿港位於彰化縣而非臺中市；「鹿港老街有許多賣金牛角麵包的店家」也錯誤，金牛角麵包是三峽老街名產，鹿港名產是牛舌餅。其餘關於天后宮與龍山寺、三峽紅磚拱廊以及鹿港閩南式建築與民俗工藝的敘述皆正確。'
    },
    {
      id: 'soc-030',
      unit: 'U4',
      difficulty: 'hard',
      type: 'multi',
      concept: '布農族板曆與曆法素養',
      conceptGroup: 'soc-calendar-bunun',
      source: '康軒新挑戰 期末評量(二) 素養養成題',
      passage: '　　依琳全家到原住民文物館參觀。奶奶在布農族的「板曆」前看了很久，驚奇的說：「原來原住民族也有他們的農民曆！」爸爸笑著說，漢人的農民曆和布農族的板曆都是祖先的智慧，現代人習慣用陽曆和星期制，但也應該多認識這些珍貴的文化寶藏。',
      prompt: '閱讀短文後，請選出所有「正確」的敘述（複選）：',
      options: [
        '板曆就是木刻畫曆，會把漢人的農民曆直接刻在木板上',
        '布農族的祖先用板曆來提醒族人生活作息，也傳承知識與文化',
        '現代人為了配合傳統節慶與安排活動，已經全部改回使用農曆',
        '板曆和農民曆以不同的形式，記載著和日常生活相關的事項'
      ],
      answer: [1, 3],
      explanation: '「會把漢人的農民曆直接刻在木板上」錯誤，板曆是布農族用自己發明的圖形符號刻畫祭典與農事；「現代人已經全部改回使用農曆」也錯誤，現代人主要使用陽曆與星期制，傳統節慶才參考農曆。正確敘述為板曆用來提醒作息並傳承文化，以及板曆和農民曆以不同形式記載日常生活事項。'
    }
  ]
};
