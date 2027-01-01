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

window.EXAM_BOOSTER_PACKS.push({
  packId: 'P02',
  title: '高階素養魔王加強包（95 → 100 學霸極限挑戰）',
  shortTitle: 'P02 高階素養魔王包',
  date: '2027-01-01',
  desc: '專為基礎已達 90～100 分的學霸設計！四科各 6 題高難度跨觀念魔王題：國語海洋反諷與劇本推理＋教育部正音＆同音詞陷阱、數學等比例複合幾何與省略軸雙折線圖、自然變因表與漫反射真空實驗、社會跨單元日記除錯與五族／五大老街／東南亞跨國大比較！',
  items: {
    chinese: [
      {
        id: 'p02-ch-001',
        unit: 'L10',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '閱讀反諷推理',
        concept: '長文閱讀理解：海洋生態事實與反諷寫作手法推理',
        conceptGroup: 'ch-L10-content',
        source: '🔥 P02 高階素養魔王包・閱讀推理',
        passage: '【會搬家的「海洋大廈」】\n潛入清澈的淺海，你會看見一座色彩繽紛的「海洋大廈」——珊瑚礁。許多人誤以為珊瑚是海底盛開的花朵，其實它是由成千上萬隻微小的「珊瑚蟲」群體建造出來的動物家園，就像熱帶雨林一樣，養活了四分之一以上的海洋生物。\n然而近年來，海面上常漂浮著人類隨手丟棄的透明塑膠袋。在海龜眼中，隨波逐流的塑膠袋活像美味的水母，一不小心就會誤食而危及生命。要是海洋繼續收到人類大方贈送的這些「豪華點心」，這座熱鬧的海洋大廈恐怕很快就會拉下鐵門、人去樓空了。',
        prompt: '根據這篇短文的內容與寫作手法，下列哪一項推理「最準確」？',
        options: [
          '作者將塑膠垃圾稱為「豪華點心」，運用了「反諷（倒反）」手法，表面誇讚、實際是在嚴厲呼籲人類停止汙染海洋',
          '作者把珊瑚礁比喻為「海洋大廈」，主要是為了強調珊瑚是外型像大樓的大型海底植物',
          '文末「拉下鐵門、人去樓空」是指海龜與魚群學會了自己蓋新房子搬到陸地上居住',
          '海龜會去吃塑膠袋，是因為塑膠袋漂浮在海中會吸收養分，變得跟真水母一樣有營養'
        ],
        answer: 0,
        explanation: '珊瑚是「動物」（由珊瑚蟲群體構成），並非植物！作者刻意把致命塑膠垃圾反稱作「豪華點心」，正是課文《美食島》學過的反諷（倒反）寫法；「拉下鐵門、人去樓空」則是比喻棲地遭到破壞、海洋生物消失殆盡。'
      },
      {
        id: 'p02-ch-002',
        unit: 'L9',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '劇本深度推理',
        concept: '劇本文體特色（舞臺指示）與人物態度轉折推理',
        conceptGroup: 'ch-L9-content',
        source: '🔥 P02 高階素養魔王包・劇本閱讀',
        passage: '【科展小橋測試室（劇本節錄）】\n人物：阿翰、小妍、承宇\n時間：星期五下午\n地點：自然教室\n（三人各忙各的，把三段冰棒棍橋面勉強拼在一起。阿翰放上第一個砝碼，橋面立刻「啪」一聲斷裂。）\n阿翰（雙手插腰，焦急地）：早知道就全照我的設計黏，現在白忙一場了！\n小妍（蹲下撿起散落的冰棒棍，眉頭微皺又隨即舒展）：別急著怪彼此。剛剛我們只顧著比誰黏得快，卻沒讓接縫處的支架互相扣緊。這次失敗其實是在幫我們找出最脆弱的地方！\n承宇（眼睛一亮，指著橋墩）：沒錯！如果阿翰負責加固橋墩、小妍設計交叉支架、我來對齊接縫，三股力量合在一起，一定比單獨做牢固得多！\n（三人點頭微笑，重新分工合作。半小時後，新小橋穩穩撐住了十個砝碼。）',
        prompt: '讀完這段劇本後，下列哪一項解讀「最符合」劇本特色與文章主旨？',
        options: [
          '劇本只需要把人物對話寫出來就夠了，括號裡關於動作與神情的說明全是可有可無的補充',
          '小妍看到橋面斷裂後「眉頭微皺又隨即舒展」的舞臺指示，細膩展現了她先懊惱、隨即冷靜把失敗當線索的心境轉折',
          '小橋一開始斷裂是因為冰棒棍材質太差，跟三人各自為政、沒有合作扣緊支架完全無關',
          '承宇最後建議每個人各自做一座獨立的小橋來比賽，不要把三段合在一起'
        ],
        answer: 1,
        explanation: '劇本中的括號屬於「舞臺指示」，用來交代場景、動作與人物神情變化！「眉頭微皺又隨即舒展」正好呈現小妍從短暫挫折迅速轉為正向思考的態度，並與承宇一起體現「團結合作、分工互補」的關鍵主旨。'
      },
      {
        id: 'p02-ch-003',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '教育部正音魔王',
        concept: '多音字「載、散、禁」臺灣教育部標準正音綜合辨析',
        conceptGroup: 'ch-polyphone',
        source: '🔥 P02 高階素養魔王包・正音辨析',
        prompt: '依臺灣教育部《重編國語辭典修訂本》標準讀音，下列哪一個選項中「全部三個」引號字的注音都【完全正確】？',
        options: [
          '記「載」（ㄗㄞˇ） ／ 「散」步（ㄙㄢˋ） ／ 「禁」止（ㄐㄧㄣˋ）',
          '記「載」（ㄗㄞˋ） ／ 「散」步（ㄙㄢˋ） ／ 情不自「禁」（ㄐㄧㄣ）',
          '一年半「載」（ㄗㄞˋ） ／ 零「散」（ㄙㄢˇ） ／ 「禁」止（ㄐㄧㄣˋ）',
          '記「載」（ㄗㄞˋ） ／ 「散」文（ㄙㄢˋ） ／ 情不自「禁」（ㄐㄧㄣˋ）'
        ],
        answer: 1,
        explanation: '臺灣教育部標準讀音必記三大魔王：①「記載」讀四聲 ㄗㄞˋ（只有「一年半載、千載難逢」指「年」才讀 ㄗㄞˇ）；②「散步」讀四聲 ㄙㄢˋ（「散文、零散」讀 ㄙㄢˇ）；③「情不自禁、忍俊不禁」讀一聲 ㄐㄧㄣ（「禁止」才讀四聲 ㄐㄧㄣˋ）。因此只有第二組全對！'
      },
      {
        id: 'p02-ch-004',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '同音詞多選',
        concept: '易混淆同音詞（啟事/啟示、必須/必需、反映/反應、在/再）語境辨析',
        conceptGroup: 'ch-typo',
        source: '🔥 P02 高階素養魔王包・形音義',
        prompt: '下列各句中引號內的「易混淆同音詞」，哪些句子用字【全部正確無誤】？（複選，請逐詞檢查！）',
        options: [
          '校門口布告欄「在」昨天貼了一張尋物「啟事」，希望能找回遺失的水壺。',
          '這本傳記給了我很大的「啟示」，讓我明白成功「必須」靠平日累積，不能「再」拖延。',
          '水和空氣是生存的「必須」品，如果發現河水變髒，我們應該主動向環保局「反應」。',
          '看到同學的建議被「反映」到班會上，老師的「反應」非常親切，立刻「再」三叮嚀大家放心。'
        ],
        answer: [0, 1, 3],
        explanation: '第三句藏了雙重錯字：① 不可或缺的物品是「必需品」（非「必須品」）；② 把情況或意見陳述出去是「反映」（非「反應」）。其餘三句中：在（時間點）、再（重複／繼續）、啟事（公告）、啟示（啟發）、必須（一定要）、反映（傳達意見）、反應（回應表現）全部正確！'
      },
      {
        id: 'p02-ch-005',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '成語邏輯除錯',
        concept: '成語意義與主詞情境誤用偵錯',
        conceptGroup: 'ch-idiom',
        source: '🔥 P02 高階素養魔王包・成語改錯',
        prompt: '老師請同學用本學期學過的成語造句，請問下列哪一位同學的成語使用【最不恰當】？',
        options: [
          '小晴：「海洋生態與人類的飲食健康『息息相關』，我們絕不能隨意亂丟垃圾。」',
          '詩涵：「下大雨卻忘了帶傘，我站在騎樓下急得『不知所措』，幸好遇見好心姐姐相助。」',
          '阿凱：「聽到班上決定要辦淨灘活動，我一個人坐在書桌前『異口同聲』地拍手叫好。」',
          '承恩：「這道基礎計算題對平時勤練思考的班長來說簡直『易如反掌』，不到十秒就算完了。」'
        ],
        answer: 2,
        explanation: '邏輯陷阱抓到了！「異口同聲」指「許多不同人的口說出完全相同的話」（形容大家意見一致），只能用在「多數人」身上，絕不能用在「我一個人」身上！'
      },
      {
        id: 'p02-ch-006',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '四大修辭配對',
        concept: '譬喻、擬人、設問、排比修辭情境精準配對',
        conceptGroup: 'ch-L10-content',
        source: '🔥 P02 高階素養魔王包・修辭綜合',
        prompt: '請仔細閱讀左邊四個句子，將它們與右邊最主要的「修辭技巧」正確配對：',
        matchLeft: [
          '「失敗不是句點，而是提醒我們再出發的逗號。」',
          '「海浪輕輕拍打著礁石，熱情的珊瑚伸出觸手向魚群揮手打招呼。」',
          '「為什麼這些塑膠袋會出現在無人島的海灘上呢？原來都是順著洋流漂來的！」',
          '「有時候他是幫路人撐傘的英雄，有時候他是主動撿垃圾的志工，有時候他是陪同學解題的小老師。」'
        ],
        matchRight: [
          '設問修辭（提出問題引起思考，再自行回答）',
          '排比修辭（連續使用三個以上結構相似的句子增強語氣）',
          '譬喻修辭（將抽象的「失敗」比喻成具體的「逗號」）',
          '擬人修辭（賦予海洋生物人類的動作與情感）'
        ],
        answer: [2, 3, 0, 1],
        explanation: '「失敗是逗號」→暗喻（譬喻）；「珊瑚伸出觸手揮手打招呼」→擬人；「為什麼…呢？原來…」→自問自答（設問）；連續三個「有時候他是…」→排比！'
      }
    ],
    math: [
      {
        id: 'p02-math-001',
        unit: 'U6',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '複合幾何拼接',
        concept: '正三角形與等腰三角形共線拼接角度三步推理',
        conceptGroup: 'math-u6-isosceles',
        mathGeneratorKey: 'u6-isosceles-join',
        source: '🔥 P02 高階素養魔王包・U6幾何',
        svg: `<svg viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg" style="max-width:300px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="0" y="0" width="300" height="170" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <line x1="16" y1="140" x2="284" y2="140" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4,3"/>
          <polygon points="88,40 30,140 145,140" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
          <polygon points="145,140 255,140 172,33" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
          <line x1="154" y1="84" x2="165" y2="87" stroke="#DC2626" stroke-width="2.2"/>
          <line x1="198" y1="134" x2="198" y2="146" stroke="#DC2626" stroke-width="2.2"/>
          <path d="M 131,115 A 28,28 0 0,1 153,113" fill="none" stroke="#DC2626" stroke-width="2.2"/>
          <text x="88" y="33" font-size="12" font-weight="bold" text-anchor="middle" fill="#1E3A8A">A</text>
          <text x="23" y="155" font-size="12" font-weight="bold" fill="#1E3A8A">B</text>
          <text x="145" y="157" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">C</text>
          <text x="262" y="155" font-size="12" font-weight="bold" fill="#92400E">D</text>
          <text x="176" y="27" font-size="12" font-weight="bold" fill="#92400E">E</text>
          <text x="88" y="106" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">正三角形</text>
          <text x="220" y="131" font-size="11.5" font-weight="bold" fill="#92400E">52°</text>
          <text x="144" y="105" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#DC2626">？°</text>
          <text x="150" y="166" font-size="10" text-anchor="middle" fill="#64748B">點 B、C、D 在同一直線上，線段 CE ＝ 線段 CD</text>
        </svg>`,
        prompt: '如圖，點 B、C、D 在同一條直線上（平角 180°）。左邊的三角形 ABC 是「正三角形」，右邊的三角形 CDE 是「等腰三角形」（線段 CE ＝ 線段 CD），且 ∠D ＝ 52°。請問夾在兩個三角形中間的 ∠ACE 是多少度？',
        inputMode: 'number',
        placeholder: '輸入度數',
        answer: ['44', '44度', '44°'],
        explanation: '三步驟解鎖！① 正三角形 ABC 三角都是 60°，所以 ∠ACB ＝ 60°。② 等腰三角形 CDE 中，CE ＝ CD，所以 ∠E ＝ ∠D ＝ 52°（兩底角相等），頂角 ∠ECD ＝ 180° － 52° × 2 ＝ 180° － 104° ＝ 76°。③ B－C－D 成一直線（180°），所以 ∠ACE ＝ 180° － 60° － 76° ＝ 44°！（驗算：60 ＋ 44 ＋ 76 ＝ 180°）'
      },
      {
        id: 'p02-math-002',
        unit: 'U7',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '混單位連鎖比較',
        concept: '二位小數公尺公分換算、補0陷阱與反敘述連鎖比較',
        conceptGroup: 'math-u7-decimal-word',
        mathGeneratorKey: 'u7-decimal-compare-chain',
        source: '🔥 P02 高階素養魔王包・U7小數',
        passage: '【四年級立定跳遠成績紀錄】\n• 小晴跳了 1 公尺 48 公分\n• 小晴比阿哲「短」了 0.25 公尺\n• 妮妮比阿哲「短」了 19 公分\n• 承宇跳了 1 公尺 9 公分',
        prompt: '請先將四人的成績全部統一換成「公尺」再比較，請問跳得「最遠」和「最近」的兩位同學，成績相差幾公尺？（請以小數作答）',
        inputMode: 'number',
        placeholder: '輸入小數（公尺）',
        answer: ['0.64', '0.64公尺', '0.64m'],
        explanation: '全部換成公尺並破解三大陷阱：① 小晴 ＝ 1.48 公尺。② 小晴比阿哲短 → 阿哲比較遠：1.48 ＋ 0.25 ＝ 1.73（公尺）。③ 19 公分 ＝ 0.19 公尺，妮妮 ＝ 1.73 － 0.19 ＝ 1.54（公尺）。④ 補 0 陷阱！1 公尺 9 公分 ＝ 1.09 公尺（不是 1.9！）。比較大小：阿哲 1.73 ＞ 妮妮 1.54 ＞ 小晴 1.48 ＞ 承宇 1.09。最遠與最近相差：1.73 － 1.09 ＝ 0.64（公尺）！'
      },
      {
        id: 'p02-math-003',
        unit: 'U7',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '小數帳單找零',
        concept: '二位小數補0對齊加減、優惠門檻與整數借位找零',
        conceptGroup: 'math-u7-decimal-calc',
        mathGeneratorKey: 'u7-decimal-sub',
        source: '🔥 P02 高階素養魔王包・U7帳單',
        passage: '【機場文創店紀念品價目表（單位：美元）】\n• 彩繪明信片組：3.75 美元\n• 迷你飛機吊飾：6.8 美元\n• 機場限定水壺：12.45 美元（已售完）\n• 會員折扣：消費滿 10 美元，現場折抵 1.5 美元',
        prompt: '爸爸帶了一張 20 美元鈔票，買了 1 組彩繪明信片和 1 個迷你飛機吊飾（水壺已售完沒買）。結帳使用會員折扣後，店員應該「找回」幾美元？',
        inputMode: 'number',
        placeholder: '輸入金額（美元）',
        answer: ['10.95', '10.95美元', '10.95元'],
        explanation: '① 水壺已售完為干擾條件。② 先補 0 對齊小數點算小計：3.75 ＋ 6.80 ＝ 10.55（美元）。③ 10.55 美元已滿 10 美元，扣折扣：10.55 － 1.50 ＝ 9.05（美元）。④ 整數補 0 連續借位找零：20.00 － 9.05 ＝ 10.95（美元）！（驗算：10.95 ＋ 9.05 ＝ 20.00）'
      },
      {
        id: 'p02-math-004',
        unit: 'U8',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '干擾條件＋括號',
        concept: '含雙重干擾條件之多步驟四則併式與連除括號法則',
        conceptGroup: 'math-u8-bracket-rule',
        mathGeneratorKey: 'u8-word-bracket',
        source: '🔥 P02 高階素養魔王包・U8四則',
        passage: '【烘焙教室材料採購單】\n• 教室場地租金：每小時 300 元（學校全額補助免費）\n• 鮮奶油：每箱有 6 盒，每盒有 4 瓶；老師買了 1 箱共付 1920 元\n• 巧克力豆：老師單買了 5 包，每包 65 元',
        prompt: '根據採購單，請問「買 1 瓶鮮奶油」比「買 1 包巧克力豆」貴幾元？下列哪一個併式與答案【完全正確】？',
        options: [
          '1920 ÷ 6 × 4 － 65 ＝ 1215',
          '1920 － 65 × 5 ＝ 1595',
          '1920 ÷ (6 × 4) － 65 ＝ 15',
          '(1920 ＋ 300) ÷ 6 － 65 ＝ 305'
        ],
        answer: 2,
        explanation: '雙重干擾條件！① 場地租金 300 元免費不用算；② 題目只比「1 瓶」鮮奶油和「1 包」巧克力豆，所以「5 包」也是干擾數字！先算 1 箱總瓶數 (6 × 4) ＝ 24 瓶，因此 1 瓶鮮奶油 ＝ 1920 ÷ (6 × 4) ＝ 1920 ÷ 24 ＝ 80（元）（注意：一定要加括號，或寫成連除 1920 ÷ 6 ÷ 4！）。最後 80 － 65 ＝ 15（元）！'
      },
      {
        id: 'p02-math-005',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '雙重借位魔王',
        concept: '分數乘整數、補進加減與兩次帶分數借位減法情境',
        conceptGroup: 'math-u9-frac-sub',
        mathGeneratorKey: 'u9-mul-borrow',
        source: '🔥 P02 高階素養魔王包・U9分數',
        passage: '【園遊會蜂蜜檸檬汁調配紀錄】\n• 開攤時，大茶桶裝滿 10 公升蜂蜜檸檬汁\n• 上午賣出 4 大杯，每大杯裝 1又4/9 公升\n• 中午休息時，老師又往桶裡補倒進 2又1/9 公升\n• 下午賣出 5 小杯，每小杯裝 7/9 公升',
        prompt: '請問收攤時，大茶桶裡最後還「剩下」幾公升蜂蜜檸檬汁？（請將結果寫成【帶分數】）',
        inputMode: 'fraction',
        placeholder: '輸入帶分數（整數又分子/分母）',
        answer: ['2又4/9', '2 4/9'],
        explanation: '步步驗算：① 上午賣出：1又4/9 × 4 ＝ 13/9 × 4 ＝ 52/9 ＝ 5又7/9（公升）。② 上午剩（第 1 次借位）：10 － 5又7/9 ＝ 9又9/9 － 5又7/9 ＝ 4又2/9（公升）。③ 中午補倒後：4又2/9 ＋ 2又1/9 ＝ 6又3/9（公升）。④ 下午賣出：7/9 × 5 ＝ 35/9 ＝ 3又8/9（公升）。⑤ 最後剩（第 2 次借位）：6又3/9 － 3又8/9 ＝ 5又12/9 － 3又8/9 ＝ 2又4/9（公升）！'
      },
      {
        id: 'p02-math-006',
        unit: 'U10',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '省略軸＋百元陷阱',
        concept: '含省略符號與百元單位之雙折線圖綜合推理與視覺陷阱',
        conceptGroup: 'math-u10-line-chart',
        mathGeneratorKey: 'u10-omitted-dual-line',
        source: '🔥 P02 高階素養魔王包・U10統計圖',
        svg: `<svg viewBox="0 0 340 215" xmlns="http://www.w3.org/2000/svg" style="max-width:340px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="0" y="0" width="340" height="215" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="170" y="16" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">書局甲、乙兩分店 9～12 月營業額折線圖</text>
          <text x="12" y="30" font-size="9.5" font-weight="bold" fill="#DC2626">(百元)</text>
          <line x1="50" y1="26" x2="320" y2="26" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="50" y1="46" x2="320" y2="46" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="50" y1="66" x2="320" y2="66" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="50" y1="86" x2="320" y2="86" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="50" y1="106" x2="320" y2="106" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="50" y1="126" x2="320" y2="126" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="50" y1="146" x2="320" y2="146" stroke="#CBD5E1" stroke-width="1.2"/>
          <line x1="50" y1="24" x2="50" y2="154" stroke="#334155" stroke-width="1.6"/>
          <path d="M 45,158 Q 50,154 55,158 Q 50,162 45,166" fill="none" stroke="#DC2626" stroke-width="1.8"/>
          <line x1="50" y1="166" x2="50" y2="178" stroke="#334155" stroke-width="1.6"/>
          <line x1="50" y1="178" x2="320" y2="178" stroke="#334155" stroke-width="1.6"/>
          <text x="43" y="30" font-size="10" text-anchor="end" fill="#334155">60</text>
          <text x="43" y="50" font-size="9.5" text-anchor="end" fill="#64748B">55</text>
          <text x="43" y="70" font-size="10" text-anchor="end" fill="#334155">50</text>
          <text x="43" y="90" font-size="9.5" text-anchor="end" fill="#64748B">45</text>
          <text x="43" y="110" font-size="10" text-anchor="end" fill="#334155">40</text>
          <text x="43" y="130" font-size="9.5" text-anchor="end" fill="#64748B">35</text>
          <text x="43" y="150" font-size="10" text-anchor="end" fill="#334155">30</text>
          <text x="43" y="181" font-size="10" text-anchor="end" fill="#334155">0</text>
          <text x="85" y="192" font-size="10.5" text-anchor="middle" fill="#334155">9月</text>
          <text x="155" y="192" font-size="10.5" text-anchor="middle" fill="#334155">10月</text>
          <text x="225" y="192" font-size="10.5" text-anchor="middle" fill="#334155">11月</text>
          <text x="295" y="192" font-size="10.5" text-anchor="middle" fill="#334155">12月</text>
          <polyline points="85,126 155,86 225,106 295,46" fill="none" stroke="#2563EB" stroke-width="2.4"/>
          <polyline points="85,66 155,86 225,126 295,106" fill="none" stroke="#EA580C" stroke-width="2.4" stroke-dasharray="5,3"/>
          <circle cx="85" cy="126" r="4" fill="#2563EB"/>
          <circle cx="155" cy="86" r="4" fill="#2563EB"/>
          <circle cx="225" cy="106" r="4" fill="#2563EB"/>
          <circle cx="295" cy="46" r="4" fill="#2563EB"/>
          <rect x="81" y="62" width="8" height="8" fill="#EA580C"/>
          <rect x="151" y="82" width="8" height="8" fill="#EA580C" fill-opacity="0.75"/>
          <rect x="221" y="122" width="8" height="8" fill="#EA580C"/>
          <rect x="291" y="102" width="8" height="8" fill="#EA580C"/>
          <text x="85" y="140" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">35</text>
          <text x="155" y="77" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0F172A">45</text>
          <text x="225" y="98" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">40</text>
          <text x="295" y="38" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">55</text>
          <text x="85" y="58" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#C2410C">50</text>
          <text x="225" y="140" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#C2410C">35</text>
          <text x="295" y="120" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#C2410C">40</text>
          <line x1="78" y1="205" x2="100" y2="205" stroke="#2563EB" stroke-width="2.4"/>
          <circle cx="89" cy="205" r="3" fill="#2563EB"/>
          <text x="106" y="209" font-size="10" fill="#1E3A8A">甲店（實線）</text>
          <line x1="188" y1="205" x2="210" y2="205" stroke="#EA580C" stroke-width="2.4" stroke-dasharray="5,3"/>
          <rect x="196" y="202" width="6" height="6" fill="#EA580C"/>
          <text x="216" y="209" font-size="10" fill="#9A3412">乙店（虛線）</text>
        </svg>`,
        prompt: '仔細觀察上方雙折線圖（務必看清縱軸單位「百元」與省略符號！），下列哪些敘述「正確」？（複選）',
        options: [
          '12 月時，甲店的營業額比乙店多出 1500 元（而非 15 元）',
          '9 月到 12 月這四個月的總營業額，甲店一共比乙店多 500 元',
          '圖上 12 月甲店的點離橫軸高度超過 11 月乙店的兩倍，所以 12 月甲店營業額超過 11 月乙店的兩倍',
          '10 月是兩間分店唯一營業額相同的月份，且甲店從 11 月到 12 月的成長金額是全圖相鄰月份變化最大的'
        ],
        answer: [0, 1, 3],
        explanation: '破解兩大統計圖魔王陷阱！① 縱軸單位是「百元」：12 月甲 5500 元 － 乙 4000 元 ＝ 1500 元（對）。② 四月總額：甲 ＝ 35＋45＋40＋55 ＝ 175（百元）＝ 17500 元；乙 ＝ 50＋45＋35＋40 ＝ 170（百元）＝ 17000 元，甲多 500 元（對）。③ 省略符號視覺陷阱！12 月甲 5500 元、11 月乙 3500 元，3500 × 2 ＝ 7000 元，並沒有超過兩倍（錯）。④ 10 月皆為 4500 元；甲 11→12 月增加 1500 元，大於其他各段 500 或 1000 元變化（對）！'
      }
    ],
    science: [
      {
        id: 'p02-sci-001',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '控制vs操作變因',
        concept: '鐵釘生鏽實驗對照組設計（控制變因與操作變因辨析）',
        conceptGroup: 'sci-matter-rust',
        source: '🔥 P02 高階素養魔王包・U3實驗表',
        passage: '【鐵釘生鏽條件實驗設計表】\n小宇想驗證「空氣是不是造成鐵釘生鏽的必要條件」，準備了 4 支完全相同、已磨亮的新鐵釘放進玻璃瓶觀察 5 天：\n• 甲瓶：裝半瓶自來水 ＋ 不加蓋（鐵釘一半浸水、一半接觸空氣）→ 嚴重生鏽\n• 乙瓶：裝滿「煮沸冷卻的開水」＋ 水面滴厚食用油隔絕空氣 ＋ 鎖緊瓶蓋 → 幾乎沒生鏽\n• 丙瓶：乾燥空瓶 ＋ 放乾燥劑 ＋ 鎖緊瓶蓋（有空氣、沒有水）→ 幾乎沒生鏽\n• 丁瓶：裝半瓶白醋 ＋ 不加蓋 → 生鏽得比甲瓶更快、更嚴重',
        prompt: '依據「每次只改變一項操作變因，其餘維持相同控制變因」的科學原則，下列哪一項分析「最正確」？',
        options: [
          '要單獨驗證「有沒有空氣」的影響，應比較【甲瓶與乙瓶】，因為兩瓶都有水，唯一不同的是有沒有接觸空氣',
          '要單獨驗證「有沒有空氣」的影響，應比較【乙瓶與丙瓶】，因為它們的結果都是幾乎沒生鏽',
          '比較甲瓶與丁瓶可知，只要把鐵釘放進液體裡就一定會生鏽，跟空氣完全沒有關係',
          '比較丙瓶與丁瓶能單獨驗證「水」的影響，因為這兩組只有「有沒有水」這一個條件不同'
        ],
        answer: 0,
        explanation: '實驗設計黃金原則：「只留一個操作變因不同」！甲 vs 乙都有水，只差「有無空氣」，可驗證空氣是必要條件（甲 vs 丙才是驗證水）。乙 vs 丙同時改變了「水」和「空氣」兩個變因；丙 vs 丁則同時改變了「液體性質（白醋）」與「是否密封」，皆無法做單一變因推論！'
      },
      {
        id: 'p02-sci-002',
        unit: 'U3',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '雙指示劑＋中和',
        concept: '石蕊試紙、紫色高麗菜汁雙重推理與酸鹼中和迷思',
        conceptGroup: 'sci-acid-base-indicator',
        source: '🔥 P02 高階素養魔王包・U3酸鹼',
        passage: '【神秘廚房溶液偵探表】\n桌上有 A、B、C 三杯無色透明液體，檢驗結果如下：\n• A 液：使藍色石蕊試紙變紅；滴入溫熱的無糖豆漿後，豆漿漸漸結成塊狀\n• B 液：紅、藍石蕊試紙都不變色；滴入紫色高麗菜汁維持紫色\n• C 液：使紅色石蕊試紙變藍；滴入紫色高麗菜汁呈藍綠色；摸起來滑滑的且能去油汙',
        prompt: '根據偵探表與酸鹼概念，下列哪些推論「正確」？（複選）',
        options: [
          '如果把紫色高麗菜汁滴進 A 液中，顏色會變成紅色或粉紅色系',
          'B 液屬於中性水溶液，可能是食鹽水或砂糖水',
          '把足量的 A 液慢慢倒入已滴有紫色高麗菜汁的 C 液中，溶液顏色有機會由藍綠色往紫色方向變化，屬於酸鹼中和現象',
          '清潔油膩的廚房時，把 A 液（酸）和 C 液（鹼）全部混在同一瓶一起噴，清潔效果會變得最強'
        ],
        answer: [0, 1, 2],
        explanation: 'A 液為酸性（如白醋、檸檬酸，遇紫高麗菜汁變紅／粉紅，可讓溫豆漿結塊）、B 液為中性（鹽水／糖水）、C 液為鹼性（如小蘇打水）。酸鹼混合會發生「酸鹼中和」，彼此性質抵銷減弱（由藍綠往紫色變），反而讓清潔力變差且有安全風險，所以居家清潔絕不可隨意混用！'
      },
      {
        id: 'p02-sci-003',
        unit: 'U3',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '變化大分類',
        concept: '受熱可逆、受熱不可逆、酵母發酵與鐵生鏽綜合判別',
        conceptGroup: 'sci-temp-reversible',
        source: '🔥 P02 高階素養魔王包・U3物質變化',
        prompt: '生活中物質的變化各有不同原因，請將左邊四種生活現象與右邊最正確的「變化類型與特性」配對：',
        matchLeft: [
          '巧克力塊隔水加熱融化，放涼冰回冰箱後又變回固體',
          '玉米粒放進鍋子加熱後，「啵啵」爆開變成蓬鬆的爆米花',
          '麵粉加水、少許糖與酵母菌揉成麵團，放在 30℃ 溫暖處靜置膨脹',
          '沒擦乾的鐵製剪刀放在潮濕陽臺幾天後，表面長出紅褐色粉末'
        ],
        matchRight: [
          '受熱不可逆變化（性質改變，降溫後無法恢復原本樣貌）',
          '需同時有水與空氣才能發生的不可逆變化（鐵生鏽）',
          '受熱可逆變化（只改變形態，降溫後可回復原本性質）',
          '微生物在溫暖環境下活動產生氣體的發酵變化'
        ],
        answer: [2, 0, 3, 1],
        explanation: '巧克力融化再凝固→受熱可逆變化；爆米花→受熱不可逆變化；酵母菌在 25℃～30℃ 溫暖環境產生氣體使麵團膨脹→發酵變化；鐵剪刀遇水與空氣長紅褐色粉末→鐵生鏽（不可逆）！'
      },
      {
        id: 'p02-sci-004',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '鏡面vs漫反射',
        concept: '平滑表面鏡面反射與粗糙表面漫反射原理比較',
        conceptGroup: 'sci-light-reflect',
        source: '🔥 P02 高階素養魔王包・U4光的反射',
        prompt: '在教室裡，我們從各個角度都能清楚看見白紙上的字，卻無法在白紙上照出自己的人影；相對地，平靜的湖面和平面鏡卻能照出清晰的倒影。下列哪一項科學解釋「最正確」？',
        options: [
          '平靜湖面和鏡子表面極為平滑，光線照射後會朝固定方向整齊反射（鏡面反射），所以能形成清晰影像；白紙表面有微小凹凸，光線會向四面八方反射（漫反射），因此各角度都看得見但無法照出人影',
          '因為鏡子自己會發光所以照得出人影，而白紙完全不會反射任何光線',
          '只有金屬和玻璃兩種材質才能反射光線，紙張與木頭永遠不會反射光',
          '白紙能把所有照到上面的光線全部吸收掉，完全沒有光進入我們的眼睛'
        ],
        answer: 0,
        explanation: '看得見不發光的物體，正是因為它把光反射進我們的眼睛！平滑表面（鏡子、平靜湖面）會整齊地朝固定方向反射（鏡面反射）而成像；較粗糙表面（白紙、牆壁）會把光向四面八方分散反射（漫反射），所以各角度都看得見卻照不出清晰倒影！'
      },
      {
        id: 'p02-sci-005',
        unit: 'U4',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '聲學實驗多選',
        concept: '聲音由振動產生、固液氣傳聲與真空不傳聲綜合實驗推理',
        conceptGroup: 'sci-sound-medium',
        source: '🔥 P02 高階素養魔王包・U4聲音',
        passage: '【聲音傳播實驗室紀錄】\n小晴進行了三項實驗：\n1. 敲響音叉後立刻把手輕按在音叉上，發現音叉停止抖動，嗡嗡聲也同時消失。\n2. 把正在響的鬧鐘放進透明真空罩裡，用抽氣機把罩內空氣抽光，結果隔著透明罩仍看得見小槌子在敲打，卻完全聽不到鈴聲。\n3. 游泳時把耳朵浸在水中，能聽見遠端輕敲池壁的聲音；上岸後耳朵貼緊長木桌，也能聽見另一端輕抓桌面的聲音。',
        prompt: '綜合以上三個實驗結果，下列哪些科學推論「正確」？（複選）',
        options: [
          '實驗 1 證明聲音是由物體「振動」產生的，只要振動停止，聲音就會跟著停止',
          '實驗 2 證明聲音無法在沒有空氣的「真空」中傳播，但「光」依然能穿過真空讓我們看見鬧鐘',
          '實驗 3 證明水（液體）和木桌（固體）都能傳播聲音，並非只有空氣（氣體）能傳聲',
          '實驗 2 聽不到鬧鐘聲音，是因為透明玻璃罩把聲音和光線全部都完全擋住了'
        ],
        answer: [0, 1, 2],
        explanation: '實驗 2 抽成真空後仍「看得見」小槌子敲打，證明光可以穿過真空和玻璃罩，唯獨聲音必須靠物質（固體、液體、氣體）傳播，在真空（如外太空）無法傳聲！'
      },
      {
        id: 'p02-sci-006',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '光源與影子推理',
        concept: '真光源辨識、光線直進與影子位置大小變化推理',
        conceptGroup: 'sci-light-source',
        source: '🔥 P02 高階素養魔王包・U4光源與影子',
        prompt: '晚上停電時，小晴在客廳點燃一支蠟燭，並將一隻不透明玩具熊放在蠟燭與白牆之間，牆上立刻出現清晰的黑影；她也在旁邊擺了一面沒發光的平面鏡。請問下列哪一項敘述「完全正確」？',
        options: [
          '燃燒的燭火是「光源」，玩具熊的影子會落在與燭火相反的牆面側；若把玩具熊往「更靠近燭火」的方向移動，牆上的影子會變得更大',
          '擺在旁邊的平面鏡能照出亮光，所以平面鏡和夜晚的滿月一樣，都是自己會發光的「光源」',
          '如果把玩具熊往「更靠近白牆」的方向移動，牆上的影子會變得越來越大',
          '影子形成的原因，是光線遇到不透明的玩具熊時會自己轉彎繞到背後前進'
        ],
        answer: 0,
        explanation: '① 自己會發光才是光源（燭火是光源；平面鏡與滿月只靠反射，不是光源）。② 光沿直線前進，被不透明物體擋住就會在光源「相反側」形成影子。③ 物體越「靠近光源」，擋住的光線角度越寬，牆上的影子就會變得越大！'
      }
    ],
    social: [
      {
        id: 'p02-soc-001',
        unit: 'U3',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '跨單元日記除錯',
        concept: '老街歷史轉型、多元文化街道與清明節氣跨單元除錯',
        conceptGroup: 'soc-oldstreet-change',
        source: '🔥 P02 高階素養魔王包・跨單元閱讀',
        passage: '【小宇的臺灣文化環島筆記（藏有錯誤！）】\n① 星期六我去了「彰化鹿港老街」，在天后宮附近買了牛舌餅，並欣賞紅磚斜屋頂的閩南式街屋。\n② 下午轉往「臺中南屯老街」，導覽員說這條老街早期多為打鐵農具店，現在規定不准開新商店，整條街完全沒有現代店家。\n③ 星期天我們到臺北北平西路，看見許多印尼特色商店，賣著香噴噴的薑黃飯，感受多元文化共融的魅力。\n④ 回家前我查了資料：每年「清明節」是依照固定農曆日期決定，跟除夕、端午節一樣都是純農曆節慶。',
        prompt: '化身社會科小偵探！請找出小宇筆記中敘述【錯誤】的段落？（複選）',
        options: [
          '第 ① 段（鹿港老街位於彰化，鄰近天后宮，有紅磚斜屋頂與牛舌餅）',
          '第 ② 段（南屯老街規定不准開新商店、完全沒有現代店家）',
          '第 ③ 段（臺北北平西路聚集印尼特色商店與薑黃飯）',
          '第 ④ 段（清明節是依照固定農曆日期決定的純農曆節慶）'
        ],
        answer: [1, 3],
        explanation: '揪出兩個跨單元陷阱！① 第 ② 段錯：臺中南屯老街早年雖多打鐵農具店，但現代呈現「傳統老店與現代新興商家並存」的活力，絕非禁止開新店！② 第 ④ 段錯：清明節是依「國曆二十四節氣」（約國曆 4/4 或 4/5），不是固定農曆日期！'
      },
      {
        id: 'p02-soc-002',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '五族祭典比較',
        concept: '達悟、布農、邵、阿美、賽夏原住民族祭典與曆法深度辨析',
        conceptGroup: 'soc-festival-indigenous',
        source: '🔥 P02 高階素養魔王包・U4原民文化',
        prompt: '比較臺灣多個原住民族的傳統祭典與生活智慧，請問下列哪一項說明【完全正確】？',
        options: [
          '達悟族在蘭嶼依「招魚祭 → 收藏祭 → 終食祭」三階段規範捕撈與食用飛魚，終食祭後就不再吃飛魚，展現保護海洋資源的永續智慧',
          '達悟族會在木板上刻畫圖形符號製作「木刻畫曆（板曆）」來記錄一整年的農事與祭典時間',
          '邵族的「播種祭」與阿美族的「豐年祭」都是在冬天舉辦，目的是慶祝冬季打獵大豐收',
          '賽夏族的「矮靈祭」是一年舉辦四次的歡樂慶豐收派對，與族群歷史傳說及敬畏祈福無關'
        ],
        answer: 0,
        explanation: '逐項破解錯誤：①「木刻畫曆（板曆）」是「布農族」的智慧（非達悟族）；② 邵族「播種祭」在農曆 3 月春季、阿美族「豐年祭」在夏季感恩慶豐收（冬季低溫打獵易保存才是「魯凱族」）；③ 賽夏族「矮靈祭」莊嚴慎重，源於對矮黑人傳說的敬畏、懺悔與祈求平安！只有達悟族飛魚三祭完全正確！'
      },
      {
        id: 'p02-soc-003',
        unit: 'U4',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '原民智慧配對',
        concept: '布農、邵、阿美、賽夏四族曆法與祭典精準配對',
        conceptGroup: 'soc-calendar-bunun',
        source: '🔥 P02 高階素養魔王包・U4配對',
        prompt: '請仔細區分每個族群專屬的季節、曆法與祭典內涵，將左邊四個原住民族與右邊最正確的特色配對：',
        matchLeft: [
          '布農族',
          '邵族',
          '阿美族',
          '賽夏族'
        ],
        matchRight: [
          '夏季舉辦「豐年祭」，族人歌舞聯歡、感恩祖靈並慶祝農作豐收',
          '舉辦莊嚴的「矮靈祭」，透過祭歌與儀式表達敬畏、感恩並祈求族群平安',
          '製作「木刻畫曆（板曆）」，以圖形符號記錄一年農事與打耳祭等重要祭典',
          '農曆三月春季舉辦「播種祭」，祈求新的一年農作物順利發芽與豐收'
        ],
        answer: [2, 3, 0, 1],
        explanation: '高頻必背四族對照：布農族→木刻畫曆（板曆）與打耳祭；邵族→農曆 3 月春季播種祭；阿美族→夏季豐年祭；賽夏族→莊嚴慎重的矮靈祭！'
      },
      {
        id: 'p02-soc-004',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '五大老街大對決',
        concept: '鹿港、三峽、湖口、鹽水橋南、南屯五大老街特色與轉型分析',
        conceptGroup: 'soc-oldstreet-compare',
        source: '🔥 P02 高階素養魔王包・U3五大老街',
        passage: '【臺灣五大老街田野調查資料卡】\n• A 老街：昔日因河港航運發達、鄰近天后宮而繁榮，保有閩南式紅磚斜屋頂與牛舌餅名產。\n• B 老街：保有華麗紅磚拱廊牌樓，遊客能體驗傳統藍染工藝並品嘗金牛角麵包。\n• C 老街：早年曾是貨物集散重鎮，後來因「鐵路改道」一度沒落，近年發展觀光成功轉型。\n• D 老街：早年因港口淤積使商業轉淡，但仍保存古色古香的打鐵鋪與歷史街景。\n• E 老街：早年以販賣犁頭、鐮刀等打鐵農具聞名，現今呈現傳統老店與現代新興商家並存的風貌。',
        prompt: '根據這五張田野調查卡，下列哪一組「代號與老街名稱配對」【完全正確】？',
        options: [
          'A＝彰化鹿港、B＝新北三峽、C＝新竹湖口、D＝臺南鹽水橋南、E＝臺中南屯',
          'A＝臺中南屯、B＝彰化鹿港、C＝臺南鹽水橋南、D＝新竹湖口、E＝新北三峽',
          'A＝彰化鹿港、B＝新竹湖口、C＝新北三峽、D＝臺中南屯、E＝臺南鹽水橋南',
          'A＝新北三峽、B＝彰化鹿港、C＝新竹湖口、D＝臺中南屯、E＝臺南鹽水橋南'
        ],
        answer: 0,
        explanation: '一口氣鎖定五大老街關鍵字：鹿港（彰化、天后宮、牛舌餅）、三峽（紅磚拱廊、藍染、金牛角）、湖口（鐵路改道沒落後轉型觀光）、鹽水橋南（港口淤積、古樸打鐵鋪）、南屯（早期打鐵農具、現代新舊並存）！'
      },
      {
        id: 'p02-soc-005',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '信仰與產業思辨',
        concept: '家鄉廟宇社會功能、老街聚落成因與現代環保轉型',
        conceptGroup: 'soc-belief-temple',
        source: '🔥 P02 高階素養魔王包・U3信仰',
        prompt: '走訪臺灣各地老街時，常會發現老街的起點或中心座落著歷史悠久的廟宇（例如土地公廟、媽祖廟）。關於「家鄉信仰與老街生活」，下列哪一項分析「最深刻且正確」？',
        options: [
          '早期民眾去廟宇最主要的功能是請神明代替醫生動手術治病，所以老街從前不需要診所或藥房',
          '早期廟宇既是心靈寄託，也是居民聚會與交流消息的中心，聚集的人潮帶動周邊攤販與老街繁榮；現代推動「減香、以米代金」則是兼顧傳統信仰與環境保護的作法',
          '現代許多廟宇推動減香與環保金爐，代表人們已經不再需要信仰，廟宇很快就會全部改建成百貨公司',
          '臺灣最常見的漢人廟宇是專為外國觀光客興建的媽祖廟，土地公廟只在深山裡才能看得到'
        ],
        answer: 1,
        explanation: '臺灣最常見的漢人廟宇是貼近社區與田邊的「土地公廟」！早期廟宇扮演信仰、聚會、互助中心的角色（沒有治病功能），進而帶動周邊市集與老街發展；現代減香、以米代金是為了環保與健康，但信仰凝聚人心的功能依然存在！'
      },
      {
        id: 'p02-soc-006',
        unit: 'U4',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '跨國節日大比較',
        concept: '農曆傳統節慶、現代國曆節日五大分類與泰越印尼文化比較',
        conceptGroup: 'soc-modern-holiday',
        source: '🔥 P02 高階素養魔王包・U4跨國文化',
        prompt: '把「漢人農曆傳統節慶」、「現代國曆節日」與「東南亞（泰、越、印尼）文化節慶」放在一起比較，下列哪些敘述「正確」？（複選，小心分類陷阱！）',
        options: [
          '泰國「潑水節」多在每年國曆 4 月舉行，互相潑水象徵洗去過去厄運、祝福新年平安吉祥',
          '越南除了有紀念祖先的「雄王節」，也和臺灣一樣會慶祝農曆新年與中秋節（越南孩童中秋時常提燈籠、吃月餅）',
          '印尼穆斯林在齋戒月結束後歡慶的「開齋節」，在臺灣與開國紀念日（1/1）、國慶日（10/10）同屬於「國家重要紀念日」',
          '臺灣現代國曆節日各有主題：「勞動節（5/1）、教師節（9/28）」屬於各行各業節日；「世界地球日（4/22）、世界閱讀日（4/23）」屬於議題倡導類節日'
        ],
        answer: [0, 1, 3],
        explanation: '分類陷阱在第三項！印尼的「開齋節」屬於新住民與外來宗教文化節慶，跟開國紀念日、國慶日（「國家重要紀念日」）不同分類！泰國潑水節、越南雄王節與中秋文化、以及臺灣現代國曆節日分類皆完全正確！'
      }
    ]
  }
});
