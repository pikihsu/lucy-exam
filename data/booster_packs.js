/**
 * Lucy 115上 期末考互動測驗系統 v5.0 — 模組化期別補充包註冊表 (Booster Packs)
 * 設計原則：
 * 1. 只增不刪、ID 永不變動，100% 相容既有雲端紀錄與星等畢業機制。
 * 2. 每一期補充包獨立封裝（packId / title / date / badge / items），首頁可一鍵「專練最新補充包（未寫優先）」。
 * 3. 所有題目嚴格鎖定 115上期末範圍，依臺灣教育部標準讀音，零超綱、零劇透。
 */
window.EXAM_BOOSTER_PACKS = window.EXAM_BOOSTER_PACKS || [];

window.EXAM_BOOSTER_PACKS.push({
  packId: 'P01',
  title: '1/1 弱點狙擊包（破 88 → 100 分特訓）',
  shortTitle: 'P01 弱點狙擊包',
  date: '2027-01-01',
  desc: '針對 12/27～1/1 真實錯題設計：數學 U9 假分數比較與紙條重疊、U6 等腰正反角與拼圖、U8 干擾數字陷阱、國語「散」字多音、社會多族與老街對比、自然 U3 發酵酸鹼多選、ESL 80字一字多義！',
  items: {
    // =========================================================================
    // 📐 數學（康軒 4上 U9 / U6 / U8）16 題
    // =========================================================================
    math: [
      {
        id: 'p01-math-001',
        unit: 'U9',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '比較陷阱',
        concept: '假分數、帶分數與整數綜合比較（藏整除項）',
        conceptGroup: 'math-u9-frac-type',
        mathGeneratorKey: 'u9-frac-compare',
        source: '🎯 P01 弱點狙擊包・U9',
        prompt: '比較下面四個數的大小：\n甲 ＝ 19/6、乙 ＝ 3、丙 ＝ 3又2/6、丁 ＝ 18/6\n請問下列哪一項敘述「正確」？',
        options: [
          '乙和丁一樣大（都等於 3），而且四個數裡最大的是丙（3又2/6）',
          '丁（18/6）比乙（3）大，而且丁是最大的一個數',
          '甲（19/6）比丙（3又2/6）還要大',
          '四個數裡面完全沒有一樣大的數'
        ],
        answer: 0,
        explanation: '通通化成同分母 6 的假分數一眼看穿：甲＝19/6、乙＝18/6（＝3）、丙＝20/6、丁＝18/6（＝3）。所以乙＝丁＝3，最大的是丙（20/6＝3又2/6）！'
      },
      {
        id: 'p01-math-002',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '排序填空',
        concept: '假分數、整數與帶分數由大到小排列',
        conceptGroup: 'math-u9-frac-type',
        mathGeneratorKey: 'u9-frac-compare',
        source: '🎯 P01 弱點狙擊包・U9',
        prompt: '請把下面四個數依照「由大到小」排列，直接輸入四個代號（中間不加空格）：\n甲 ＝ 25/8\n乙 ＝ 3\n丙 ＝ 3又3/8\n丁 ＝ 23/8',
        placeholder: '依序輸入四個代號（例如甲乙丙丁）',
        answer: ['丙甲乙丁', '丙 甲 乙 丁', '丙、甲、乙、丁'],
        explanation: '全部換成分母 8 的假分數比較：丙＝27/8 ＞ 甲＝25/8 ＞ 乙＝24/8（＝3）＞ 丁＝23/8。由大到小順序是「丙甲乙丁」！'
      },
      {
        id: 'p01-math-003',
        unit: 'U9',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '偵錯挑刺',
        concept: '假分數化整數與大小判斷偵錯',
        conceptGroup: 'math-u9-frac-type',
        mathGeneratorKey: 'u9-frac-compare',
        source: '🎯 P01 弱點狙擊包・U9',
        prompt: '比較 17/5、3又1/5、3、15/5 四個數時，下列哪一個說法【錯誤】？',
        options: [
          '15/5 是帶分數，而且它的值比整數 3 還要大',
          '17/5 化成帶分數是 3又2/5，是這四個數中最大的',
          '15/5 的分子是分母的 3 倍，它屬於假分數且剛好等於 3',
          '3又1/5 化成假分數是 16/5，介於 15/5 和 17/5 之間'
        ],
        answer: 0,
        explanation: '15/5 只有分子和分母，它是「假分數」（不是帶分數），而且 15÷5＝3，剛好「等於 3」，並沒有比 3 大！'
      },
      {
        id: 'p01-math-004',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '區間帶分數',
        concept: '區間內假分數篩選加總（不含端點・帶分數格式）',
        conceptGroup: 'math-u9-frac-type',
        mathGeneratorKey: 'u9-frac-range',
        source: '🎯 P01 弱點狙擊包・U9',
        prompt: '分母是 6 的所有假分數中，「大於 1又4/6 且小於 2又3/6」的分數全部加起來是多少？\n⚠️ 請將結果寫成【帶分數】（格式：整數又分子/分母）！',
        inputMode: 'fraction',
        placeholder: '輸入帶分數（整數又分子/分母）',
        answer: ['8又2/6', '8又1/3', '8 2/6', '8 1/3'],
        explanation: '先換假分數找區間：1又4/6＝10/6，2又3/6＝15/6。夾在中間（不含兩端）的假分數有：11/6、12/6（＝2 也是假分數！）、13/6、14/6。總和＝(11＋12＋13＋14)/6＝50/6＝8又2/6（或 8又1/3）！'
      },
      {
        id: 'p01-math-005',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '含端點陷阱',
        concept: '區間內假分數篩選加總（含端點・假分數格式）',
        conceptGroup: 'math-u9-frac-type',
        mathGeneratorKey: 'u9-frac-range',
        source: '🎯 P01 弱點狙擊包・U9',
        prompt: '注意「大於或等於」「小於或等於」！\n分母是 5 的假分數中，「大於或等於 2，且小於或等於 2又3/5」的所有分數總和是多少？\n⚠️ 請將結果寫成【假分數】（格式：分子/分母）！',
        inputMode: 'fraction',
        placeholder: '輸入假分數（分子/分母）',
        answer: ['46/5'],
        explanation: '因為包含兩端（等於）：2＝10/5，2又3/5＝13/5，符合條件的有 10/5、11/5、12/5、13/5 四個假分數！分子相加：10＋11＋12＋13＝46，寫成假分數就是 46/5！'
      },
      {
        id: 'p01-math-006',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '紙條重疊',
        concept: '紙條重疊黏貼求總長（帶分數借位）',
        conceptGroup: 'math-u9-frac-sub',
        mathGeneratorKey: 'u9-paper-overlap',
        source: '🎯 P01 弱點狙擊包・U9成對題',
        prompt: '把兩張分別長 3又2/5 公分和 2又1/5 公分的彩色紙條，重疊 4/5 公分黏貼在一起。請問黏好後的紙條「總長」是幾公分？（請寫成帶分數）',
        inputMode: 'fraction',
        placeholder: '輸入帶分數（整數又分子/分母）',
        answer: ['4又4/5', '4 4/5'],
        explanation: '重疊黏貼口訣：「兩張相加 － 重疊 1 次」！先加：3又2/5 ＋ 2又1/5 ＝ 5又3/5。再借 1 減去重疊：5又3/5 － 4/5 ＝ 4又8/5 － 4/5 ＝ 4又4/5（公分）！'
      },
      {
        id: 'p01-math-007',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '反推重疊',
        concept: '紙條重疊黏貼反推重疊長度（帶分數借位）',
        conceptGroup: 'math-u9-frac-sub',
        mathGeneratorKey: 'u9-paper-overlap',
        source: '🎯 P01 弱點狙擊包・U9成對反轉',
        prompt: '（反問題！）把兩張分別長 4又1/7 公分和 3又2/7 公分的紙條重疊黏貼，量出黏好後的總長是 6又5/7 公分。請問「重疊的部分」長幾公分？（請寫成分數）',
        inputMode: 'fraction',
        placeholder: '輸入分數（分子/分母）',
        answer: ['5/7'],
        explanation: '先算沒重疊時原本總長：4又1/7 ＋ 3又2/7 ＝ 7又3/7（公分）。變短的部分就是重疊長：7又3/7 － 6又5/7 ＝ 6又10/7 － 6又5/7 ＝ 5/7（公分）！'
      },
      {
        id: 'p01-math-008',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '兩步借位',
        concept: '連減與帶分數乘整數兩步驟借位',
        conceptGroup: 'math-u9-frac-sub',
        mathGeneratorKey: 'u9-mul-borrow',
        source: '🎯 P01 弱點狙擊包・U9',
        prompt: '一桶冬瓜茶原本有 7 公升，先倒出 1又3/8 公升給甲班，再倒出 3 壺給乙班（每壺 1又2/8 公升）。請問桶子裡最後還「剩下」幾公升？（請寫成帶分數）',
        inputMode: 'fraction',
        placeholder: '輸入帶分數（整數又分子/分母）',
        answer: ['1又7/8', '1 7/8'],
        explanation: '先算乙班 3 壺：1又2/8 × 3 ＝ 10/8 × 3 ＝ 30/8 ＝ 3又6/8（公升）。兩班共倒出：1又3/8 ＋ 3又6/8 ＝ 4又9/8 ＝ 5又1/8（公升）。最後向 7 借 1 減去：6又8/8 － 5又1/8 ＝ 1又7/8（公升）！'
      },
      {
        id: 'p01-math-009',
        unit: 'U9',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '定義多選',
        concept: '真分數、假分數與借位拆解多選陷阱',
        conceptGroup: 'math-u9-frac-type',
        mathGeneratorKey: 'u9-frac-convert',
        source: '🎯 P01 弱點狙擊包・U9防漏勾',
        prompt: '關於分數的概念與換算，下列哪些敘述「正確」？（複選，小心不要漏勾！）',
        options: [
          '6/6、12/6、18/6 全都是假分數',
          '分母是 8 的真分數一共有 7 個（從 1/8 到 7/8）',
          '整數 4 為了減分數而借 1 拆成分母為 9 的寫法，可以寫成 3又9/9',
          '「2又7/5」是一個寫法標準的帶分數'
        ],
        answer: [0, 1, 2],
        explanation: '分子≧分母就是假分數，所以 6/6、12/6、18/6 都是假分數；分母 8 的真分數分子只能是 1～7 共 7 個；4＝3＋9/9＝3又9/9；「2又7/5」的分數部分是假分數，不是標準帶分數（應為 3又2/5）！'
      },
      {
        id: 'p01-math-010',
        unit: 'U6',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '頂角求底角',
        concept: '等腰三角形已知頂角求底角（成對題一）',
        conceptGroup: 'math-u6-isosceles',
        mathGeneratorKey: 'u6-isosceles-join',
        source: '🎯 P01 弱點狙擊包・U6成對題',
        svg: `<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg" style="max-width:260px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="0" y="0" width="260" height="150" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <polygon points="130,22 65,126 195,126" fill="#DBEAFE" stroke="#1E40AF" stroke-width="2.4"/>
          <line x1="92" y1="70" x2="103" y2="76" stroke="#DC2626" stroke-width="2.4"/>
          <line x1="168" y1="70" x2="157" y2="76" stroke="#DC2626" stroke-width="2.4"/>
          <text x="130" y="54" font-size="13" font-weight="bold" text-anchor="middle" fill="#1E3A8A">頂角 48°</text>
          <text x="88" y="118" font-size="13" font-weight="bold" fill="#DC2626">？°</text>
          <text x="163" y="118" font-size="13" font-weight="bold" fill="#DC2626">？°</text>
          <text x="130" y="143" font-size="10.5" text-anchor="middle" fill="#64748B">示意圖（未依實際比例）</text>
        </svg>`,
        prompt: '先看清楚給的是「頂角」！如圖，一個等腰三角形的「頂角」是 48°，請問它的其中一個「底角」是多少度？',
        inputMode: 'number',
        placeholder: '輸入度數',
        answer: ['66', '66度', '66°'],
        explanation: '給頂角求底角口訣：「(180° － 頂角) ÷ 2」！(180° － 48°) ÷ 2 ＝ 132° ÷ 2 ＝ 66°！（檢查：48＋66＋66＝180°）'
      },
      {
        id: 'p01-math-011',
        unit: 'U6',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '底角求頂角',
        concept: '等腰三角形已知底角求頂角（成對反轉題二）',
        conceptGroup: 'math-u6-isosceles',
        mathGeneratorKey: 'u6-isosceles-join',
        source: '🎯 P01 弱點狙擊包・U6成對反轉',
        prompt: '（反問題！看清楚這次給的是「底角」！）\n一個等腰三角形的一個「底角」是 58°，請問它的「頂角」是多少度？',
        inputMode: 'number',
        placeholder: '輸入度數',
        answer: ['64', '64度', '64°'],
        explanation: '給底角求頂角口訣：「180° － 底角 × 2」！兩個底角都是 58°，所以頂角＝180° － 58° － 58° ＝ 180° － 116° ＝ 64°！'
      },
      {
        id: 'p01-math-012',
        unit: 'U6',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '鈍角唯一解',
        concept: '等腰三角形含鈍角（必為頂角）推理',
        conceptGroup: 'math-u6-isosceles',
        mathGeneratorKey: 'u6-isosceles-join',
        source: '🎯 P01 弱點狙擊包・U6魔王',
        prompt: '老師故意不告訴你是頂角還是底角：「有一個等腰三角形，其中一個內角是 110°。」請問另外兩個角各是多少度？',
        options: [
          '一定是 35° 和 35°（因為 110° 只能當頂角，不能當底角）',
          '可能是 110° 和 40°',
          '一定是 55° 和 15°',
          '條件不足，完全無法算出來'
        ],
        answer: 0,
        explanation: '如果 110° 當底角，兩個底角加起來就是 220°＞180°，不可能組成三角形！所以 110°「只能是頂角」，兩底角＝(180°－110°)÷2＝35°！'
      },
      {
        id: 'p01-math-013',
        unit: 'U6',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '全等拼接',
        concept: '兩個全等 30-60-90 直角三角形拼接圖形判斷',
        conceptGroup: 'math-u6-congruent',
        mathGeneratorKey: 'u6-congruent',
        source: '🎯 P01 弱點狙擊包・U6拼接',
        svg: `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg" style="max-width:320px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="0" y="0" width="320" height="155" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <polygon points="160,22 92,135 160,135" fill="#DBEAFE" stroke="#1E40AF" stroke-width="2.2"/>
          <polygon points="160,22 228,135 160,135" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
          <rect x="150" y="125" width="10" height="10" fill="none" stroke="#1E40AF" stroke-width="1.6"/>
          <rect x="160" y="125" width="10" height="10" fill="none" stroke="#B45309" stroke-width="1.6"/>
          <text x="142" y="64" font-size="11" font-weight="bold" fill="#1E3A8A">30°</text>
          <text x="164" y="64" font-size="11" font-weight="bold" fill="#92400E">30°</text>
          <text x="108" y="127" font-size="11.5" font-weight="bold" fill="#1E3A8A">60°</text>
          <text x="195" y="127" font-size="11.5" font-weight="bold" fill="#92400E">60°</text>
          <text x="160" y="149" font-size="10.5" text-anchor="middle" fill="#475569">沿著「較長直角邊」拼在一起</text>
        </svg>`,
        prompt: '如圖，把兩個全等的「30°－60°－90°」直角三角形，沿著較長的直角邊靠在一起，拼成一個大三角形。請問拼出來的大三角形是什麼三角形？',
        options: [
          '正三角形（三個內角都是 60°，也是銳角三角形）',
          '鈍角等腰三角形',
          '直角三角形',
          '三條邊都不一樣長的不等邊三角形'
        ],
        answer: 0,
        explanation: '頂端兩個 30° 拼在一起變成 30°＋30°＝60°！左右兩個底角也都是 60°，三個角都是 60°，所以拼出來是一個「正三角形」（也是銳角三角形）！'
      },
      {
        id: 'p01-math-014',
        unit: 'U8',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '未達門檻陷阱',
        concept: '團體優惠未達門檻＋干擾數字兩步驟應用題',
        conceptGroup: 'math-u8-word',
        mathGeneratorKey: 'u8-word-save',
        source: '🎯 P01 弱點狙擊包・U8防搶快',
        passage: '【森林動物園售票說明】\n• 開放時間：上午 9:00 ～ 下午 5:00\n• 汽機車停車費：每次 60 元\n• 一般門票：每人 240 元\n• 團體優惠：須「滿 15 人（含）以上」才享每人折價 30 元',
        prompt: '⚠️ 看清楚人數有沒有達門檻！班上共有 12 位同學一起買門票入園（老師開車另付 1 次停車費）。請問「只算這 12 位同學的門票錢」一共是多少元？',
        inputMode: 'number',
        placeholder: '輸入金額（元）',
        answer: ['2880', '2880元'],
        explanation: '雙重陷阱！① 12 人「未滿 15 人」，不能折價 30 元，必須用原價 240 元算！② 停車費 60 元是干擾數字不用加。所以門票總額＝240 × 12 ＝ 2880（元）！'
      },
      {
        id: 'p01-math-015',
        unit: 'U8',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '干擾數字',
        concept: '團購達門檻＋干擾運費兩步驟計算',
        conceptGroup: 'math-u8-word',
        mathGeneratorKey: 'u8-word-save',
        source: '🎯 P01 弱點狙擊包・U8成對題',
        passage: '【陽光書局週年慶】\n• 宅配運費：80 元｜禮品包裝紙：25 元\n• 探險故事書：每本原價 185 元\n• 團購優惠：滿 8 本（含）以上，每本折價 25 元',
        prompt: '小晴親自到店買了 12 本探險故事書自己帶回家（不需宅配，也不用禮品包裝）。請問小晴一共要付幾元？',
        inputMode: 'number',
        placeholder: '輸入金額（元）',
        answer: ['1920', '1920元'],
        explanation: '12 本「已滿 8 本」，每本折價後＝185 － 25 ＝ 160（元）。運費和包裝紙都沒用到是干擾資訊！總金額＝160 × 12 ＝ 1920（元）。'
      },
      {
        id: 'p01-math-016',
        unit: 'U8',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '併式挑錯',
        concept: '購物找零與干擾項併成單一算式',
        conceptGroup: 'math-u8-bracket-rule',
        mathGeneratorKey: 'u8-word-bracket',
        source: '🎯 P01 弱點狙擊包・U8併式',
        prompt: '媽媽帶 1000 元去超市，買了 1 盒 280 元的草莓和 3 瓶每瓶 65 元的牛奶（原本想買 120 元餅乾但放回架上了）。請問計算「還剩下幾元」的正確併式與答案是哪一個？',
        options: [
          '1000 － (280 ＋ 65 × 3) ＝ 525',
          '1000 － 280 ＋ 65 × 3 ＝ 915',
          '1000 － (280 ＋ 65 × 3 ＋ 120) ＝ 405',
          '(1000 － 280) × 3 － 65 ＝ 2095'
        ],
        answer: 0,
        explanation: '放回架上的 120 元餅乾沒買，不要減！共花掉 280 ＋ 65×3 ＝ 280 ＋ 195 ＝ 475 元；剩餘用括號併式：1000 － (280 ＋ 65 × 3) ＝ 525（元）。'
      }
    ],

    // =========================================================================
    // 📖 國語（翰林 4上 L7–L12、臺灣教育部標準讀音）4 題
    // =========================================================================
    chinese: [
      {
        id: 'p01-ch-001',
        unit: 'L9',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '散字專攻',
        concept: '多音字「散」同句雙讀音實戰',
        conceptGroup: 'ch-polyphone',
        source: '🎯 P01 弱點狙擊包・Lucy常錯散字',
        prompt: '「傍晚天氣涼爽，爺爺去公園『散』步後，回家坐在書桌前寫了一篇優美的『散』文，直到夜深才打消睡意。」\n請問句中兩個「散」字的讀音依序是？（依臺灣教育部國語辭典）',
        options: [
          'ㄙㄢˋ ／ ㄙㄢˇ',
          'ㄙㄢˇ ／ ㄙㄢˋ',
          'ㄙㄢˋ ／ ㄙㄢˋ',
          'ㄙㄢˇ ／ ㄙㄢˇ'
        ],
        answer: 0,
        explanation: '「散步」讀四聲 ㄙㄢˋ（走開、出去活動）；「散文」讀三聲 ㄙㄢˇ（不拘格律的文體）！記住口訣：「散文、鬆散、散漫、零散」讀 ㄙㄢˇ；「散步、解散、分散、散熱、不歡而散」讀 ㄙㄢˋ！'
      },
      {
        id: 'p01-ch-002',
        unit: 'L9',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '散字專攻',
        concept: '多音字「散」四詞全同音篩選',
        conceptGroup: 'ch-polyphone',
        source: '🎯 P01 弱點狙擊包・Lucy常錯散字',
        prompt: '下面哪一組「三個語詞」裡的「散」字，讀音【全部都是 ㄙㄢˋ】？',
        options: [
          '「散」步 ／ 解「散」 ／ 不見不「散」',
          '「散」文 ／ 鬆「散」 ／ 零「散」',
          '分「散」 ／ 「散」熱 ／ 懶懶「散」散',
          '「散」會 ／ 「散」漫 ／ 不歡而「散」'
        ],
        answer: 0,
        explanation: '「散步、解散、不見不散」三個全讀四聲 ㄙㄢˋ！「散文、鬆散、零散、懶懶散散、散漫」都讀三聲 ㄙㄢˇ。'
      },
      {
        id: 'p01-ch-003',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '教育部正音',
        concept: '多音字「載、禁、沒、惡」臺灣標準正音綜合',
        conceptGroup: 'ch-polyphone',
        source: '🎯 P01 弱點狙擊包・多音綜合',
        prompt: '依臺灣教育部國語辭典，下列哪一組兩個引號字的讀音【完全相同】？',
        options: [
          '記「載」史實 ／ 滿「載」而歸',
          '一年半「載」 ／ 記「載」史實',
          '不「禁」落淚 ／ 「禁」止通行',
          '深「惡」痛絕 ／ 心腸「惡」毒'
        ],
        answer: 0,
        explanation: '臺灣教育部標準：「記載」與「滿載而歸」都讀四聲 ㄗㄞˋ！（只有「一年半載、千載難逢」指「年」時才讀三聲 ㄗㄞˇ）。另外「不禁(ㄐㄧㄣ)／禁止(ㄐㄧㄣˋ)」、「深惡痛絕(ㄨˋ)／惡毒(ㄜˋ)」讀音皆不同。'
      },
      {
        id: 'p01-ch-004',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '雙破音句',
        concept: '同句多音字「鮮、稱、重」讀音排序',
        conceptGroup: 'ch-polyphone',
        source: '🎯 P01 弱點狙擊包・多音綜合',
        prompt: '「這本『鮮』為人知的老食譜，讓『重』新開張的小吃店做出了令客人『稱』心如意的美味。」\n句中三個引號字的讀音依序是？',
        options: [
          'ㄒㄧㄢˇ ／ ㄔㄨㄥˊ ／ ㄔㄣˋ',
          'ㄒㄧㄢ ／ ㄓㄨㄥˋ ／ ㄔㄥ',
          'ㄒㄧㄢˇ ／ ㄓㄨㄥˋ ／ ㄔㄣˋ',
          'ㄒㄧㄢˇ ／ ㄔㄨㄥˊ ／ ㄔㄥ'
        ],
        answer: 0,
        explanation: '「鮮為人知」意指很少人知道，讀 ㄒㄧㄢˇ；「重新」表示再一次，讀 ㄔㄨㄥˊ；「稱心如意」表示符合心意，讀 ㄔㄣˋ！'
      }
    ],

    // =========================================================================
    // 🏛️ 社會（康軒 4上 U3 信仰與老街、U4 作息與節慶）6 題
    // =========================================================================
    social: [
      {
        id: 'p01-soc-001',
        unit: 'U4',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '六族大配對',
        concept: '原住民族祭典與傳統智慧多向配對（組一）',
        conceptGroup: 'soc-festival-indigenous',
        source: '🎯 P01 弱點狙擊包・U4配對',
        prompt: '⚠️ 放慢速度看仔細再配對！請將左邊四個原住民族群與右邊最正確的文化特色配對：',
        matchLeft: ['布農族', '魯凱族', '達悟族（雅美族）', '邵族'],
        matchRight: ['飛魚三祭（終食祭後禁食飛魚）', '木刻畫曆（板曆）記錄農事與祭典', '農曆 3 月春天舉辦播種祭', '冬季低溫打獵讓獵物較易保存'],
        answer: [1, 3, 0, 2],
        explanation: '一次分清最常混淆的四族：布農族→木刻畫曆（板曆）；魯凱族→冬天氣溫低打獵利保存；達悟族→飛魚三祭；邵族→農曆 3 月播種祭！'
      },
      {
        id: 'p01-soc-002',
        unit: 'U4',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '六族大配對',
        concept: '原住民族代表祭典多向配對（組二）',
        conceptGroup: 'soc-festival-indigenous',
        source: '🎯 P01 弱點狙擊包・U4配對',
        prompt: '請將左邊四個原住民族群與右邊對應的傳統祭典名稱配對起來：',
        matchLeft: ['阿美族', '排灣族', '卑南族', '鄒族'],
        matchRight: ['戰祭（祈求戰神庇佑與團結）', '大獵祭（歲末傳承狩獵技能）', '豐年祭（夏季感恩與歡慶豐收）', '五年祭（祭祀祖靈與刺球活動）'],
        answer: [2, 3, 1, 0],
        explanation: '必背口訣：阿美豐年、排灣五年、卑南大獵、鄒族戰祭！'
      },
      {
        id: 'p01-soc-003',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '交叉挑刺',
        concept: '六大原住民族祭典與信仰交叉挑錯',
        conceptGroup: 'soc-festival-indigenous',
        source: '🎯 P01 弱點狙擊包・U4挑刺',
        prompt: '下列關於臺灣各原住民族文化與祭典的配對整理，哪一項【錯誤】？',
        options: [
          '布農族：冬天打獵保存獵物；魯凱族：在木板上刻畫板曆',
          '泰雅族：彩虹橋傳說屬於「祖靈信仰」，教導族人成為有用的人',
          '達悟族：依序舉行招魚祭、收藏祭、終食祭，體現海洋永續智慧',
          '邵族：農曆三月舉辦播種祭，祈求農作物發芽豐收'
        ],
        answer: 0,
        explanation: '剛好寫反了！刻畫「木刻畫曆（板曆）」的是「布農族」，「冬季低溫打獵易保存」才是「魯凱族」！'
      },
      {
        id: 'p01-soc-004',
        unit: 'U3',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '五大老街',
        concept: '五大特色老街建築與歷史轉型綜合配對',
        conceptGroup: 'soc-oldstreet-compare',
        source: '🎯 P01 弱點狙擊包・U3配對',
        prompt: '⚠️ 放慢 5 秒看關鍵字！請將左邊的老街與右邊最具代表性的特色或歷史演變配對：',
        matchLeft: ['彰化鹿港老街', '新北三峽老街', '臺中南屯老街', '新竹湖口老街'],
        matchRight: ['早年販賣打鐵農具，現代呈現「新舊商店並存」', '紅磚拱廊騎樓、藍染工藝與金牛角', '曾因鐵路改道而沒落，後來發展觀光轉型', '閩南式紅磚斜屋頂與牛舌餅，昔因港口繁華'],
        answer: [3, 1, 0, 2],
        explanation: '鹿港（紅磚斜屋頂＋牛舌餅＋港口）、三峽（紅磚拱廊＋藍染＋金牛角）、南屯（打鐵農具＋新舊並存）、湖口（鐵路改道後轉型觀光）！'
      },
      {
        id: 'p01-soc-005',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '多維對比',
        concept: '老街成因、信仰中心與多元街道綜合辨析',
        conceptGroup: 'soc-oldstreet-compare',
        source: '🎯 P01 弱點狙擊包・U3對比',
        prompt: '把「家鄉信仰」和「老街演變」放在一起比較，下面哪一項說法【錯誤】？',
        options: [
          '臺南鹽水橋南老街因為港口淤積而沒落後，就規定永遠不能轉型或出現新店家',
          '早期家鄉廟宇香火鼎盛、人群聚集，常在廟宇附近形成市集與老街',
          '臺北北平西路一帶出現東南亞與印尼特色商店，展現多元文化共融風貌',
          '臺灣最常見的漢人廟宇是土地公廟，現代推動環保減香但信仰功能依然存在'
        ],
        answer: 0,
        explanation: '看到「永遠不能轉型／絕對不能有新店」等極端詞彙立刻警覺！老街隨時代轉型、保存歷史同時融入新活力，才是正確的家鄉文化態度。'
      },
      {
        id: 'p01-soc-006',
        unit: 'U4',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '跨節慶多選',
        concept: '漢人傳統節慶、現代節日與跨國節日綜合多選',
        conceptGroup: 'soc-modern-holiday',
        source: '🎯 P01 弱點狙擊包・U4防搶快',
        prompt: '下列關於傳統節慶、現代節日與新住民節日的敘述，哪些「正確」？（複選）',
        options: [
          '除夕是農曆十二月最後一天，隔天春節是農曆正月初一，剛好跨越兩個農曆月份',
          '泰國潑水節互相潑水象徵洗去過去厄運、祝福新年平安健康',
          '世界地球日（4/22）與世界閱讀日（4/23）屬於「議題倡導類」現代節日',
          '端午節和中秋節屬於「外來文化節日」'
        ],
        answer: [0, 1, 2],
        explanation: '端午節和中秋節都是依農曆舉行的「漢人傳統節慶」，不是外來文化節日！其餘三項全部正確。'
      }
    ],

    // =========================================================================
    // 🔬 自然（翰林 4上 U3 物質的變化，零超綱！）4 題
    // =========================================================================
    science: [
      {
        id: 'p01-sci-001',
        unit: 'U3',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '實驗多選',
        concept: '麵團酵母菌發酵變因表多選推理',
        conceptGroup: 'sci-matter-yeast',
        source: '🎯 P01 弱點狙擊包・U3發酵多選',
        passage: '【麵團發酵進階實驗表】\n小晴準備 4 組麵團觀察 1 小時後的體積變化：\n• 甲組：30℃溫水 ＋ 酵母菌 ＋ 少許糖 → 膨脹得最大、氣孔最多\n• 乙組：30℃溫水 ＋ 酵母菌 ＋ 不加糖 → 有膨脹，但比甲組略小\n• 丙組：5℃冰水 ＋ 酵母菌 ＋ 少許糖 → 幾乎沒膨脹\n• 丁組：95℃滾水 ＋ 酵母菌 ＋ 少許糖 → 完全沒膨脹',
        prompt: '根據實驗紀錄表，下列哪些推論「正確」？（複選，小心別漏勾！）',
        options: [
          '比較甲組和乙組，可發現加入少許糖有助於酵母菌發酵產生更多氣體',
          '比較甲組和丙組，可證明溫度太低會讓酵母菌活動變慢或暫時休眠',
          '丁組完全沒膨脹，是因為 95℃ 高溫已經把酵母菌燙死失去活性',
          '麵團膨脹主要是因為加入「酸鹼指示劑」所造成的變色反應'
        ],
        answer: [0, 1, 2],
        explanation: '麵團膨脹是酵母菌在溫暖環境下發酵產生氣體（不是酸鹼指示劑反應！）；甲vs乙證明糖有幫助、甲vs丙證明低溫減緩、丁組滾水會殺死酵母菌！'
      },
      {
        id: 'p01-sci-002',
        unit: 'U3',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '酸性歸類',
        concept: '生活中常見酸性水溶液多選辨識',
        conceptGroup: 'sci-acid-base-indicator',
        source: '🎯 P01 弱點狙擊包・U3酸鹼',
        prompt: '下列生活常見的水溶液中，哪些滴入「紫色高麗菜汁」後會變成【紅色或粉紅色系（酸性）】？（複選）',
        options: [
          '新鮮檸檬汁',
          '食用白醋',
          '碳酸汽水',
          '小蘇打水溶液',
          '肥皂水',
          '食鹽水'
        ],
        answer: [0, 1, 2],
        explanation: '檸檬汁（檸檬酸）、白醋（醋酸）、汽水（溶有二氧化碳）皆為「酸性」，遇紫色高麗菜汁變紅色系！小蘇打水與肥皂水是「鹼性」（變藍綠色），食鹽水是「中性」（維持紫色）。'
      },
      {
        id: 'p01-sci-003',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '跨表推論',
        concept: '紫色高麗菜汁與石蕊試紙雙指示劑交叉判別',
        conceptGroup: 'sci-acid-base-indicator',
        source: '🎯 P01 弱點狙擊包・U3數據表',
        passage: '【雙指示劑檢驗紀錄表】\n• 溶液 X：使藍色石蕊試紙變紅；滴入紫色高麗菜汁變粉紅色\n• 溶液 Y：紅、藍石蕊試紙都不變色；紫色高麗菜汁維持紫色\n• 溶液 Z：使紅色石蕊試紙變藍；滴入紫色高麗菜汁變藍綠色',
        prompt: '依據紀錄表，下列哪一項配對「最合理」？',
        options: [
          'X＝檸檬酸溶液（除水垢）、Y＝砂糖水、Z＝小蘇打水（去油汙）',
          'X＝肥皂水、Y＝白醋、Z＝純白開水',
          'X＝小蘇打水、Y＝食鹽水、Z＝檸檬汁',
          'X＝食鹽水、Y＝小蘇打水、Z＝白醋'
        ],
        answer: 0,
        explanation: '口訣：「藍試紙變紅＝酸性（X，如檸檬酸可除水垢）」、「雙試紙不變色＝中性（Y，如糖水／鹽水）」、「紅試紙變藍＝鹼性（Z，如小蘇打水可去油汙）」！'
      },
      {
        id: 'p01-sci-004',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '素養閱讀',
        concept: '酸鹼中和閱讀素養與安全迷思',
        conceptGroup: 'sci-acid-base-clean',
        source: '🎯 P01 弱點狙擊包・U3閱讀',
        passage: '【生活裡的酸鹼中和】\n當酸性物質與鹼性物質混合時，彼此原本強烈的酸鹼性質會互相抵銷、減弱，這個現象稱為「酸鹼中和」。例如：農夫有時會在過酸的土壤裡撒上鹼性石灰來調整土質；但如果在家中清潔時，把「檸檬酸（酸）」和「小蘇打（鹼）」混在一起，反而會彼此中和、讓原本單獨除水垢或去油汙的清潔效果變差，而且強酸與強鹼隨意混合還可能產生危險氣體或發熱噴濺！',
        prompt: '讀完這段短文後，下列哪一個觀念「最正確」？',
        options: [
          '清潔時應分開使用（檸檬酸除水垢、小蘇打去油汙），隨意混在一起會互相中和降低清潔力甚至有危險',
          '把檸檬酸和小蘇打全部倒在一起混合，清潔力就會自動變成兩倍強',
          '酸鹼中和代表兩個液體混在一起後，物質會憑空完全消失不見',
          '強酸和強鹼清潔劑混在一起玩泡泡非常安全'
        ],
        answer: 0,
        explanation: '酸鹼中和是讓彼此的酸鹼性質互相減弱（並非物質消失），所以居家清潔要把「酸除水垢」和「鹼去油汙」分開使用，絕不隨意混合清潔劑！'
      }
    ],

    // =========================================================================
    // 🔤 ESL 英文（Phonics Book 3A 官方 80 字「一字多義＋聽力實戰」）10 題
    // =========================================================================
    english: [
      {
        id: 'p01-eng-001',
        unit: 'U7_DR_TR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '一字多義',
        concept: '一字多義辨析（trip：旅行 vs 絆倒）',
        conceptGroup: 'eng-cloze',
        source: '🎯 P01 ESL 多義字狙擊・dr & tr',
        audioText: 'Watch out for the rock on the path, or you will trip and hurt your knee.',
        prompt: '🎧 Choose the best word (注意第二意思！):\n"Watch out for the rock on the path, or you will ___ and hurt your knee."',
        options: ['trip', 'tree', 'train', 'track'],
        answer: 0,
        explanation: 'trip 除了名詞「旅行」，當動詞是「絆倒」！小心路上的石頭，不然會絆倒（trip）摔傷膝蓋！'
      },
      {
        id: 'p01-eng-002',
        unit: 'U2_FL_GL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '一字多義',
        concept: '一字多義辨析（flat：平坦的 vs 輪胎漏氣）',
        conceptGroup: 'eng-cloze',
        source: '🎯 P01 ESL 多義字狙擊・fl & gl',
        audioText: 'Dad cannot ride his bike today because the back tire is flat.',
        prompt: '🎧 Choose the best word (注意第二意思！):\n"Dad cannot ride his bike today because the back tire is ___."',
        options: ['flat', 'float', 'flip', 'flap'],
        answer: 0,
        explanation: 'flat 除了「平坦的」，形容輪胎（tire）時意思是「沒氣、漏氣的（a flat tire）」！'
      },
      {
        id: 'p01-eng-003',
        unit: 'U1_BL_CL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '一字多義',
        concept: '一字多義辨析（block：積木 vs 阻擋／街區）',
        conceptGroup: 'eng-cloze',
        source: '🎯 P01 ESL 多義字狙擊・bl & cl',
        audioText: 'Please move your big umbrella. Do not block my view of the stage.',
        prompt: '🎧 Choose the best word:\n"Please move your big umbrella. Do not ___ my view of the stage."',
        options: ['block', 'blink', 'blow', 'blouse'],
        answer: 0,
        explanation: 'block 除了名詞「積木、街區」，當動詞意思是「阻擋、擋住」！不要擋住（block）我看舞臺的視線！'
      },
      {
        id: 'p01-eng-004',
        unit: 'U1_BL_CL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '一字多義',
        concept: '一字多義辨析（close：關閉 vs 接近的／親近的）',
        conceptGroup: 'eng-cloze',
        source: '🎯 P01 ESL 多義字狙擊・bl & cl',
        audioText: 'Our school is very close to the MRT station, so we walk there in three minutes.',
        prompt: '🎧 Choose the best word (注意形容詞用法！):\n"Our school is very ___ to the MRT station, so we walk there in three minutes."',
        options: ['close', 'clean', 'clap', 'cloud'],
        answer: 0,
        explanation: 'close 當動詞是「關閉」，當形容詞是「接近的、很近的（close to ...）」！走路三分鐘就到代表學校離捷運站很近！'
      },
      {
        id: 'p01-eng-005',
        unit: 'U1_BL_CL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '一字多義',
        concept: '一字多義辨析（clip：迴紋針 vs 修剪）',
        conceptGroup: 'eng-cloze',
        source: '🎯 P01 ESL 多義字狙擊・bl & cl',
        audioText: 'My fingernails are getting too long. I need to clip them tonight.',
        prompt: '🎧 Choose the best word:\n"My fingernails are getting too long. I need to ___ them tonight."',
        options: ['clip', 'climb', 'click', 'clap'],
        answer: 0,
        explanation: 'clip 除了名詞「迴紋針／夾子」，當動詞意思是「修剪（指甲、毛髮）」！'
      },
      {
        id: 'p01-eng-006',
        unit: 'U4_BR_CR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '一字多義',
        concept: '一字多義辨析（cross：穿越 vs 生氣的）',
        conceptGroup: 'eng-cloze',
        source: '🎯 P01 ESL 多義字狙擊・br & cr',
        audioText: 'Mom was very cross with me because I broke her favorite cup and did not tell her.',
        prompt: '🎧 Choose the best word (注意形容詞情緒用法！):\n"Mom was very ___ with me because I broke her favorite cup."',
        options: ['cross', 'crowd', 'crown', 'crew'],
        answer: 0,
        explanation: 'cross 除了動詞「穿越馬路」，當形容詞還有「生氣的、惱怒的（be cross with someone）」的意思！'
      },
      {
        id: 'p01-eng-007',
        unit: 'U5_FR_GR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '一字多義',
        concept: '一字多義辨析（free：免費 vs 有空的）',
        conceptGroup: 'eng-cloze',
        source: '🎯 P01 ESL 多義字狙擊・fr & gr',
        audioText: 'Are you free this Saturday afternoon? Let us go to the library together!',
        prompt: '🎧 Choose the best word:\n"Are you ___ this Saturday afternoon? Let us go to the library together!"',
        options: ['free', 'fresh', 'freeze', 'frown'],
        answer: 0,
        explanation: 'free 除了「免費的、自由的」，問別人 "Are you free?" 是「你有空嗎？」的意思！'
      },
      {
        id: 'p01-eng-008',
        unit: 'U6_PR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '一字多義',
        concept: '一字多義辨析（present：禮物 vs 出席的）',
        conceptGroup: 'eng-cloze',
        source: '🎯 P01 ESL 多義字狙擊・pr',
        audioText: 'All twenty-five students are present in the classroom today; nobody is absent.',
        prompt: '🎧 Choose the best word (與 absent 缺席相反！):\n"All twenty-five students are ___ in the classroom today; nobody is absent."',
        options: ['present', 'pretty', 'proud', 'price'],
        answer: 0,
        explanation: 'present 除了名詞「禮物」，當形容詞意思是「出席的、在場的」，剛好跟 absent（缺席）是反義詞！'
      },
      {
        id: 'p01-eng-009',
        unit: 'U7_DR_TR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '一字多義',
        concept: '一字多義辨析（drop：掉落 vs 一滴）',
        conceptGroup: 'eng-cloze',
        source: '🎯 P01 ESL 多義字狙擊・dr & tr',
        audioText: 'I felt a cold drop of rain land right on my nose.',
        prompt: '🎧 Choose the best word:\n"I felt a cold ___ of rain land right on my nose."',
        options: ['drop', 'drum', 'draw', 'dry'],
        answer: 0,
        explanation: 'drop 除了動詞「掉落」，當名詞意思是「一滴（a drop of rain 一滴雨）」！'
      },
      {
        id: 'p01-eng-010',
        unit: 'U7_DR_TR',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '聽寫多義',
        concept: '聽力聽寫（track 跑道／足跡）',
        conceptGroup: 'eng-spell',
        source: '🎯 P01 ESL 聽寫狙擊・dr & tr',
        audioText: 'track. We followed the muddy animal track through the forest. track.',
        prompt: '🎧✍️ Listen & Spell: 聽英文發音並看語境拼出單字（除了「跑道、鐵軌」，也能當「足跡、蹤跡」！）：\nWe followed the muddy animal ___ through the forest.',
        inputMode: 'english',
        placeholder: '輸入英文單字',
        answer: ['track'],
        explanation: 't-r-a-c-k（track）！除了跑道、鐵軌，也可以指動物留下的「足跡」！'
      }
    ]
  }
});
