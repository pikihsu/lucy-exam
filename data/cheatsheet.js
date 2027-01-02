/**
 * 四科期末考必背陷阱速查寶典 (Built-in Reference Cheat Sheet v3.0)
 * 嚴格對齊 115上期末考範圍：國語(翰林 L7-12)、數學(康軒 U6-10)、自然(翰林 U3-4)、社會(康軒 U3-4)
 * 支援「🙈 遮罩自我抽考（點擊翻牌）」＋「弱點觀念自動高亮」＋「A4 列印」！
 */
window.EXAM_CHEATSHEET = [
  // ========================
  // 📐 數學（康軒 第6～10單元）
  // ========================
  {
    id: 'cs-math-1',
    subjectId: 'math',
    unitLabel: 'U6 三角形',
    title: '📐 三角形分類與全等必考地雷',
    headers: ['核心觀念', '必記口訣與易錯陷阱（點我抽考）'],
    rows: [
      { key: '依角度分類（銳/直/鈍）', secret: '三角形內角和＝180°。一定要先算出「第三角」再看最大角！＞90°鈍角、＝90°直角、三個都＜90°才是銳角。', conceptGroup: 'math-u6-types' },
      { key: '正三角形 vs 等腰三角形', secret: '正三角形三邊等長、三角皆 60°，它「同時也是」銳角三角形＆特殊的等腰三角形！', conceptGroup: 'math-u6-types' },
      { key: '等腰三角形角度與周長', secret: '兩個底角相等！頂角＝180°－2×底角；底角＝(180°－頂角)÷2。周長＝兩條腰＋一條底邊（別漏第二條腰！）。', conceptGroup: 'math-u6-isosceles' },
      { key: '兩個全等直角三角形拼接', secret: '沿相等直角邊背靠背拼起來，兩條等長斜邊變成兩條腰 → 一定拼成「等腰三角形」！', conceptGroup: 'math-u6-congruent' }
    ]
  },
  {
    id: 'cs-math-2',
    subjectId: 'math',
    unitLabel: 'U7 小數 ＆ U8 四則計算',
    title: '🔢 小數補 0 陷阱 ＆ 四則去括號法則',
    headers: ['題型與算式', '正確解法與防呆提醒（點我抽考）'],
    rows: [
      { key: '公尺與公分換算小數', secret: '1 公分＝0.01 公尺。例如 10 公尺 7 公分＝10.07 公尺（不是 10.7！十分位要補 0）。', conceptGroup: 'math-u7-unit-decimal' },
      { key: '一位小數減二位小數 / 整數減小數', secret: '先「補 0」對齊小數點再借位！例如 20－7.56 要看成 20.00－7.56＝12.44。', conceptGroup: 'math-u7-decimal-calc' },
      { key: '連減與連除去括號口訣', secret: 'a－(b＋c)＝a－b－c（減和＝連減）；a÷(b×c)＝a÷b÷c（除積＝連除）！括號在除數時一定要先算括號內。', conceptGroup: 'math-u8-bracket-rule' },
      { key: '「比…短」反敘述與時間換算', secret: '「黑線比白線短」→ 白線比較長（用加法）！看到「一年」記得乘 12 個月、「一星期」乘 7 天。', conceptGroup: 'math-u7-decimal-word' },
      { key: '團體票與門票「干擾資訊」排雷法', secret: '讀題先圈「票種、人數、有無持卡」：① 全是學生直接畫掉全票價 ② 人數未達團體門檻（如未滿 20 人）直接把團體折扣打叉 ③ 合買 1 本手冊只加 1 次，別誤乘人數！', conceptGroup: 'math-u8-word' }
    ]
  },
  {
    id: 'cs-math-3',
    subjectId: 'math',
    unitLabel: 'U9 分數 ＆ U10 統計圖',
    title: '🍰 分數陷阱 ＆ 統計圖三大地雷',
    headers: ['核心觀念', '必記口訣與易錯陷阱（點我抽考）'],
    rows: [
      { key: '真分數 vs 假分數陷阱', secret: '分子＜分母才是真分數；分子 ≥ 分母全是「假分數」（所以 19/19、7/7 都是假分數！）。', conceptGroup: 'math-u9-frac-type' },
      { key: '帶分數借位減法 ＆ 乘整數', secret: '分子不夠減向整數借 1 化成「分母/分母」；分數乘整數「分母不變，分子乘整數」，結果為假分數要換帶分數。', conceptGroup: 'math-u9-frac-sub' },
      { key: '統計圖三大失分陷阱', secret: '① 看清縱軸單位（是否寫「百個」要×100！）② 看清「省略符號 ~」與每小格刻度 ③ 堆疊長條圖算上段要用「頂端減下段」。', conceptGroup: 'math-u10-line-chart' },
      { key: '省略軸「兩倍高度」視覺陷阱＆百元單位', secret: '看到縱軸有波浪省略符號「～」時，柱高看起來是 2 倍「絕不代表」數值是 2 倍！務必讀出實際刻度數字再相除；另先圈縱軸單位（看到「百元／百個」記得 ×100）！', conceptGroup: 'math-u10-line-chart' }
    ]
  },

  // ========================
  // 🔬 自然（翰林 第3～4單元）
  // ========================
  {
    id: 'cs-sci-1',
    subjectId: 'science',
    unitLabel: 'U3 物質的變化',
    title: '🧪 紫色高麗菜汁三色表 ＆ 物質變化總覽',
    headers: ['性質／現象', '核心結論與代表例子（點我抽考）'],
    rows: [
      { key: '紫色高麗菜汁變色表', secret: '酸性→「紅色系」（檸檬汁、醋、汽水、乳酸飲料）；中性→「紫色」（白開水、鹽水、糖水）；鹼性→「藍綠色系」（小蘇打水、肥皂水、鹼水）。', conceptGroup: 'sci-acid-base-indicator' },
      { key: '受熱「可逆」vs「不可逆」', secret: '可逆（降溫可回復）：冰塊、奶油、巧克力、蠟燭融化。不可逆（性質改變）：爆米花、煎荷包蛋、烤肉、麵團發酵烤熟、無字天書顯字。', conceptGroup: 'sci-temp-reversible' },
      { key: '鐵生鏽 ＆ 麵團發酵條件', secret: '鐵生鏽需同時有「水和空氣」（不可逆）；麵團膨脹是「酵母菌」在 25℃～30℃ 溫暖環境下發酵（非酸鹼變化）。', conceptGroup: 'sci-matter-rust' },
      { key: '酸鹼生活應用（食與潔）', secret: '溫豆漿加醋（酸）變塊狀；鹼粽加鹼水（鹼）變黃Q彈；「檸檬酸除水垢、小蘇打去油汙」。', conceptGroup: 'sci-acid-base-clean' },
      { key: '單一操作變因判斷口訣（實驗表必勝）', secret: '口訣「要測什麼，就只改什麼；其他條件全部鎖死一樣」！測水分→找「空氣相同、只差有無水」；測溫度→找「酵母與糖相同、只差溫度」。一次改兩項就無法判斷！', conceptGroup: 'sci-u3-variable-lab' }
    ]
  },
  {
    id: 'cs-sci-2',
    subjectId: 'science',
    unitLabel: 'U4 聲音與光',
    title: '🔊 聲音傳播 ＆ 光的直進與反射對照',
    headers: ['科學概念', '必考重點與區分方式（點我抽考）'],
    rows: [
      { key: '聲音的產生與介質', secret: '聲音靠「振動」產生（停止振動聲音即停）。固體、液體、氣體都能傳聲，唯獨「真空（外太空）」無法傳聲！', conceptGroup: 'sci-sound-medium' },
      { key: '真光源 vs 反光物體', secret: '自己會發光才是光源（太陽、開著的電燈、手電筒、燭火、煙火）；鏡子、滿月、反光背心不會發光，只靠反射！', conceptGroup: 'sci-light-source' },
      { key: '光的直進（影子）vs 反射', secret: '直進：車燈光柱、雷射筆、門縫透光、影子落在光源「相反側」。反射：鏡子、湖面倒影、凸面反光鏡、光碟片、萬花筒、潛望鏡（入射角＝反射角）。', conceptGroup: 'sci-light-reflect' },
      { key: '聲、光、聲光結合應用', secret: '只用光：紅綠燈、路燈、燈塔；只用聲：垃圾車音樂、語音輸入、導覽機；聲光結合：警車／救護車（閃燈＋鳴笛）、平交道（閃燈＋噹噹聲）。', conceptGroup: 'sci-sound-light-app' }
    ]
  },

  // ========================
  // 🏛️ 社會（康軒 第3～4單元）
  // ========================
  {
    id: 'cs-soc-1',
    subjectId: 'social',
    unitLabel: 'U3 家鄉的信仰與老街生活',
    title: '🏮 信仰中心 ＆ 臺灣四大老街特色總表',
    headers: ['地點／信仰', '代表特色與必考對比（點我抽考）'],
    rows: [
      { key: '漢人常見廟宇與功能', secret: '臺灣最常見的是「土地公廟（福德正神）」！早期廟宇是信仰與聚會中心（無治病功能），現代減香是響應環保、信仰功能仍在。', conceptGroup: 'soc-belief-temple' },
      { key: '彰化 鹿港老街', secret: '位於彰化（非臺中）！鄰近天后宮與龍山寺，保留「紅磚斜屋頂閩南式建築」，特色名產「牛舌餅」。', conceptGroup: 'soc-oldstreet-compare' },
      { key: '新北 三峽老街', secret: '保留華麗「紅磚拱廊牌樓」，可體驗「染布（藍染）」，特色點心「金牛角麵包」。', conceptGroup: 'soc-oldstreet-compare' },
      { key: '臺中 南屯老街 ＆ 臺北北平西路', secret: '南屯老街早期多「打鐵農具店」，現今「傳統與新興商店並存」；臺北北平西路聚集「印尼特色商店（薑黃飯）」。', conceptGroup: 'soc-oldstreet-change' }
    ]
  },
  {
    id: 'cs-soc-2',
    subjectId: 'social',
    unitLabel: 'U4 家鄉的作息與節慶',
    title: '🌾 原住民族文化祭典 ＆ 曆法速記表（超高頻！）',
    headers: ['原住民族', '專屬祭典／信仰／智慧（點我抽考）'],
    rows: [
      { key: '布農族', secret: '「木刻畫曆（板曆）」刻圖形符號記錄農事祭典（不是魯凱族！）、打耳祭。', conceptGroup: 'soc-calendar-bunun' },
      { key: '達悟族（雅美族）', secret: '蘭嶼飛魚季（2～6 月）：招魚祭 → 飛魚收藏祭 →「飛魚終食祭」（永續海洋智慧）。', conceptGroup: 'soc-festival-indigenous' },
      { key: '泰雅族 ／ 魯凱族', secret: '泰雅族＝「彩虹橋祖靈信仰」（非自然神靈）；魯凱族＝「冬天打獵」（天冷獵物易保存）。', conceptGroup: 'soc-indigenous-belief' },
      { key: '排灣／卑南／阿美／鄒／邵／太魯閣', secret: '排灣「五年祭」、卑南「大獵祭」、阿美「豐年祭」、鄒族「戰祭」、邵族「播種祭（農曆3月春季）」、太魯閣「祖靈祭（收成後祈來年豐收）」。', conceptGroup: 'soc-festival-indigenous' },
      { key: '布農板曆 vs 達悟飛魚三祭防混口訣', secret: '口訣「布農木板刻打耳，達悟飛魚招→收→終」！布農族＝木刻畫曆（板曆）＋打耳祭（非魯凱族）；達悟族依序「招魚祭→收藏祭→終食祭」，終食祭後即不再吃飛魚！', conceptGroup: 'soc-calendar-bunun' }
    ]
  },
  {
    id: 'cs-soc-3',
    subjectId: 'social',
    unitLabel: 'U4 傳統節慶與現代節日',
    title: '📅 漢人節慶 ＆ 現代節日五大分類陷阱',
    headers: ['分類／節日', '核心習俗與日期陷阱（點我抽考）'],
    rows: [
      { key: '除夕 vs 元宵 vs 清明 vs 端午', secret: '除夕圍爐壓歲錢（非元宵！）；元宵賞燈猜謎；清明掃墓依「國曆節氣」；端午艾草香包驅蚊防疫；中元普渡放水燈。', conceptGroup: 'soc-festival-han' },
      { key: '國家重要 ／ 人生階段', secret: '國家重要：開國紀念日(1/1)、和平紀念日(2/28)、國慶日(10/10)。人生階段：兒童節(4/4)、青年節(3/29)、母親節(5月第2週日)、父親節(8/8)。', conceptGroup: 'soc-modern-holiday' },
      { key: '各行各業 ／ 議題 ／ 外來文化', secret: '各行各業：勞動(5/1)、警察(6/15)、教師(9/28)。議題：地球日(4/22)、世界閱讀日(4/23)。外來：耶誕節、泰國潑水節(4月祝福)、越南雄王節。', conceptGroup: 'soc-modern-holiday' }
    ]
  },

  // ========================
  // 📖 國語（翰林 第7～12課）
  // ========================
  {
    id: 'cs-ch-1',
    subjectId: 'chinese',
    unitLabel: 'L7～L12 字形字音',
    title: '✏️ 高頻形近字部首記憶 ＆ 多音字總整理',
    headers: ['易混字組', '部首記憶法與正確讀音（點我抽考）'],
    rows: [
      { key: '擇／譯／澤 ｜ 祈／折', secret: '選「擇」(手部)、翻「譯」(言部)、沼「澤」(水部)；「祈」求(示部，禱告)、將功「折」罪(手部)。', conceptGroup: 'ch-confusable-1' },
      { key: '傅／博 ｜ 澡／藻 ｜ 豚／逐', secret: '師「傅」(人部) vs 「博」學多聞(十部)；泡「澡」(水部) vs 海「藻」(艸部)；海「豚」(月部) vs 「逐」漸(辶部)。', conceptGroup: 'ch-confusable-2' },
      { key: '惱／腦 ｜ 措／錯 ｜ 賓／爐', secret: '「惱」「腦」皆含部件「囟」；不知所「措」(手部) vs 差「錯」(金部)；嘉「賓」(貝部)、出「爐」(火部)；協尋「啟事」(公告，非啟示)。', conceptGroup: 'ch-typo' },
      { key: '必考多音字（載／散／禁／沒／縫／鑽）', secret: '一年半載(ㄗㄞˇ) vs 記載・載運(ㄗㄞˋ)；散步(ㄙㄢˋ) vs 散文(ㄙㄢˇ)；情不自禁(ㄐㄧㄣ) vs 禁止(ㄐㄧㄣˋ)；沉沒(ㄇㄛˋ) vs 沒有(ㄇㄟˊ)；縫合(ㄈㄥˊ) vs 門縫(ㄈㄥˋ)；鑽研(ㄗㄨㄢ) vs 鑽石(ㄗㄨㄢˋ)。', conceptGroup: 'ch-polyphone' }
    ]
  },
  {
    id: 'cs-ch-2',
    subjectId: 'chinese',
    unitLabel: 'L7～L12 課文主旨與成語',
    title: '📚 第 7～12 課核心考點 ＆ 譬喻成語速記',
    headers: ['課次／語文重點', '關鍵內容與易考陷阱（點我抽考）'],
    rows: [
      { key: 'L7～L9 課文重點', secret: 'L7《松鼠先生的麵包》徵「麵包試吃員」、失敗是逗號；L8《平凡的大俠》騎樓躲雨姐姐借傘；L9《王子折箭》劇本文體、4位王子（可強/可忠/可仁/可智）體會團結合作。', conceptGroup: 'ch-L9-content' },
      { key: 'L10～L12 海洋單元', secret: 'L10《海中的熱帶雨林》「珊瑚是動物非植物！」；L11《美食島》反諷海洋垃圾、繩子纏住生物、「從來」表強調；L12《寧靜的音樂會》魚兒唱友愛快樂（無悲傷）、作者唱歌跳舞回應。', conceptGroup: 'ch-L10-content' },
      { key: '期末高頻成語', secret: '膽小如鼠(極膽小)、息息相關(關係極密)、暴跳如雷(大怒)、易如反掌(極容易)、淚如雨下(大哭)、忠心不二(極忠誠)、異口同聲(說法一致)、不知所措(慌亂無計)。', conceptGroup: 'ch-idiom' },
      { key: '反諷修辭（L11）＆ 劇本舞臺指示（L9）', secret: '① 反諷（倒反）：故意說反話（把海洋垃圾稱「美食島／豪華點心」），表面讚美、實際嚴肅批判汙染！② 劇本括號是「舞臺指示」（交代動作、神情與場景），常暗藏人物心境轉折，讀題絕不可跳過！', conceptGroup: 'ch-L11-content' }
    ]
  },

  // ========================
  // 🔤 ESL 英文（Phonics Book 3A — 80 個高頻單字）
  // ========================
  {
    id: 'cs-eng-1',
    subjectId: 'english',
    unitLabel: 'Phonics 3A 全部 80 字總表',
    title: '🔤 七大複合子音群（L-blends & R-blends）80 單字速背表',
    headers: ['子音群（字數）', '官方期末必背高頻單字（點我翻牌抽考）'],
    rows: [
      { key: 'bl & cl (11字)', secret: 'blow(吹)、blink(眨眼)、block(積木)、blouse(女襯衫) ｜ clap(拍手)、clean(乾淨)、click(點擊)、climb(爬)、clip(夾子)、close(關)、cloud(雲)', conceptGroup: 'eng-blend' },
      { key: 'fl & gl (10字)', secret: 'flap(拍翅)、flashlight(手電筒)、flat(平的)、flight(航班)、flip(翻轉)、float(漂浮) ｜ glass(玻璃杯)、globe(地球儀)、glow(發微光)、igloo(冰屋-gl在字中!)', conceptGroup: 'eng-blend' },
      { key: 'pl & sl (16字)', secret: 'plate(盤子)、playground(操場)、plane(飛機)、planet(行星)、plant(植物)、please(請)、plug(插頭)、plus(加) ｜ slide(溜滑梯)、slam(摔門)、sleep(睡)、slice(薄片)、slim(苗條)、slippers(拖鞋)、slope(斜坡)、slow(慢)', conceptGroup: 'eng-blend' },
      { key: 'br & cr (11字)', secret: 'brain(大腦)、brave(勇敢)、breakfast(早餐)、broom(掃把)、breeze(微風)、brush(刷子) ｜ crazy(瘋狂)、crew(船員/團隊)、cross(穿越)、crowd(人群)、crown(皇冠)', conceptGroup: 'eng-blend' },
      { key: 'fr & gr (12字)', secret: 'fruit(水果)、freeze(結冰)、free(免費)、fresh(新鮮)、Friday(星期五-大寫!)、friend(朋友)、frown(皺眉)、fry(煎炸) ｜ grass(草)、grin(大笑)、ground(地面)、grow(生長)', conceptGroup: 'eng-blend' },
      { key: 'pr (8字) & dr / tr (12字)', secret: 'pr: prize(獎品)、pray(祈禱)、present(禮物)、press(按)、pretty(漂亮)、price(價格)、print(列印)、proud(自豪) ｜ dr: drum、drink、drive、draw、dream、dress、drop、dry ｜ tr: track(跑道)、train(火車)、tree(樹)、trip(旅行/絆倒)', conceptGroup: 'eng-blend' }
    ]
  },
  {
    id: 'cs-eng-2',
    subjectId: 'english',
    unitLabel: 'ESL 老師必考 10 大聽力與拼字地雷',
    title: '⚠️ ESL 期末考最易失分陷阱總整理（考前必掃）',
    headers: ['必考陷阱類型', '防錯口訣與辨析重點（點我翻牌抽考）'],
    rows: [
      { key: '無聲字母 & 位置陷阱', secret: 'climb（字尾 b 不發音）、flight（中間 gh 不發音）、igloo（全表唯一 gl 在單字中間，不是字首！）。', conceptGroup: 'eng-spell' },
      { key: '大小寫 & 雙寫字母', secret: 'Friday（星期幾首字 F 必大寫！）、slippers（雙寫 pp＋s）、pretty（e 發 /ɪ/＋雙寫 tt）、friend（口訣 fri+end，勿寫反 ei）、fruit（u+i 勿漏 i）。', conceptGroup: 'eng-spell' },
      { key: '聽力極近音對照', secret: 'crowd(人群 /d/) vs crown(皇冠 /n/)；price(價格 /s/) vs prize(獎品 /z/)；slice(片 /s/) vs slide(溜滑梯 /d/)；plane(飛機) vs planet(行星) vs plant(植物) vs plate(盤子)！', conceptGroup: 'eng-listen' },
      { key: '押韻 & 反義詞高頻組', secret: '押韻：breeze/freeze、frown/crown、blow/glow/slow/grow、brain/train；反義詞：grin(笑) vs frown(皺眉)、dry(乾) vs wet(濕)、slow(慢) vs fast(快)、close(關) vs open(開)。', conceptGroup: 'eng-cloze' }
    ]
  }
];
