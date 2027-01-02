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
        audioText: 'Watch out for the rock on the path, or you will blank and hurt your knee.',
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
        audioText: 'Dad cannot ride his bike today because the back tire is blank.',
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
        audioText: 'Please move your big umbrella. Do not blank my view of the stage.',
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
        audioText: 'Our school is very blank to the MRT station, so we walk there in three minutes.',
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
        audioText: 'My fingernails are getting too long. I need to blank them tonight.',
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
        audioText: 'Mom was very blank with me because I broke her favorite cup and did not tell her.',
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
        audioText: 'Are you blank this Saturday afternoon? Let us go to the library together!',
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
        audioText: 'All twenty-five students are blank in the classroom today; nobody is absent.',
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
        audioText: 'I felt a cold blank of rain land right on my nose.',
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
        explanation: '臺灣教育部標準讀音必記三大魔王：①「記載」讀四聲 ㄗㄞˋ（只有「一年半載、千載難逢」指「年」才讀 ㄗㄞˇ）；②「散步」讀四聲 ㄙㄢˋ（「散文、零散」讀 ㄙㄢˇ）；③「情不自禁、忍俊不禁」讀一聲 ㄐㄧㄣ（「禁止」才讀四聲 ㄐㄧㄣˋ）。因此只有「記『載』（ㄗㄞˋ）／『散』步（ㄙㄢˋ）／情不自『禁』（ㄐㄧㄣ）」全對！'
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
        explanation: '藏著雙重錯字的是「水和空氣是生存的『必須』品…主動向環保局『反應』」這一句：① 不可或缺的物品是「必需品」（非「必須品」）；② 把情況或意見陳述出去是「反映」（非「反應」）。其餘三句中：在（時間點）、再（重複／繼續）、啟事（公告）、啟示（啟發）、必須（一定要）、反映（傳達意見）、反應（回應表現）全部正確！'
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
        explanation: '分類陷阱在「印尼開齋節與開國紀念日、國慶日同屬國家重要紀念日」這項！印尼的「開齋節」屬於新住民與外來宗教文化節慶，跟開國紀念日、國慶日（「國家重要紀念日」）不同分類！泰國潑水節、越南雄王節與中秋文化、以及臺灣現代國曆節日分類皆完全正確！'
      }
    ]
  }
});

window.EXAM_BOOSTER_PACKS.push({
  packId: 'P03',
  title: '四科高階素養＋自然大補血包（40 題全新極限挑戰）',
  shortTitle: 'P03 素養＋自然大補血包',
  date: '2027-01-02',
  desc: '專為自然快全破、數學衝刺 98+ 分量身打造！自然大補血 16 題（含實驗變因表與 2 張光學圖解 SVG）、數學 12 題直擊昨晚實戰破口（含 3 張幾何／折線／長條圖 SVG）、國語 6 題長文反諷與教育部正音、社會 6 題跨單元週記除錯與原民老街大對決！',
  items: {
    chinese: [
      {
        id: 'p03-ch-001',
        unit: 'L10',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '反諷主旨推理',
        concept: '長文閱讀理解：海洋觀察反諷修辭與環保主旨推理',
        conceptGroup: 'ch-L10-content',
        source: '🔥 P03 高階素養魔王包',
        passage: '【潮間帶的「彩色貝殼」】\n退潮後的礁岩間，遠看彷彿多了一批色彩鮮豔、永遠不會褪色的「新貝殼」。我好奇地蹲下身仔細一瞧，心卻猛地沉了下去——那些紅紅藍藍的「堅固新屋」，竟然全是被海浪打磨過的塑膠瓶蓋和破裂吸管。\n一隻小小的寄居蟹正吃力地背著藍色寶特瓶蓋在石縫間爬行，因為瓶蓋太輕、殼口又滑，海風一吹便讓牠翻了個跟斗。人類真是太「體貼」了，不但免費幫寄居蟹準備了亮麗新居，還附贈數不清的「百年不壞」塑膠玩具；只是不知道，當沙灘再也找不到真正的貝殼時，大海還能微笑多久？',
        prompt: '仔細閱讀這篇短文，關於作者的寫作手法與文章主旨，下列哪一項推理「最準確」？',
        options: [
          '作者稱讚人類很「體貼」、贈送寄居蟹「百年不壞」的玩具，其實是運用「反諷（倒反）」手法，表面讚美、實際在嚴肅呼籲人類停止製造海洋塑膠垃圾',
          '作者認為塑膠瓶蓋比天然貝殼更輕巧鮮豔，因此鼓勵遊客多把瓶蓋留在海灘上幫寄居蟹換新家',
          '文中描寫寄居蟹背著藍色瓶蓋翻跟斗，主要是為了誇讚寄居蟹很會表演特技逗遊客開心',
          '這篇文章的主旨是在教導大家如何到潮間帶撿拾彩色塑膠碎片回家做勞作'
        ],
        answer: 0,
        explanation: '破解反諷修辭關鍵！作者前面先寫自己「心猛地沉了下去」以及寄居蟹背瓶蓋爬行吃力、被風吹翻的困境，後面刻意說人類「體貼」、送「百年不壞」玩具，這正是正話反說的「反諷（倒反）」手法，凸顯塑膠垃圾千年不腐、破壞海洋棲地的嚴重危機！'
      },
      {
        id: 'p03-ch-002',
        unit: 'L9',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '劇本心境轉折',
        concept: '劇本舞臺指示功能與人物心境轉折深度推理',
        conceptGroup: 'ch-L9-content',
        source: '🔥 P03 高階素養魔王包',
        passage: '【合唱比賽前夕（劇本節錄）】\n人物：小晴（伴奏）、大偉（低音部）、品潔（指揮）\n時間：比賽前一天午休\n地點：音樂教室\n（歌聲剛起，低音部突然搶拍，音樂被迫中斷。）\n大偉（低著頭捏緊歌譜，聲音越說越小）：對不起……副歌換氣的地方我又搶拍了，明天比賽我乾脆對嘴不要唱，免得拖累大家。\n品潔（放下指揮棒，走過去輕拍大偉的肩膀，語氣堅定而溫和）：少了一個人，和聲就缺了一角。剛才你不是不會唱，只是太緊張沒看見我的手勢。\n小晴（放慢速度彈了一遍副歌，微笑點頭）：來，我把前奏放慢一點，你只要在第二個重音抬頭看品潔的手勢，我們陪你多練三次！\n（大偉深吸一口氣，抬起頭展開笑顏，重新舉起歌譜。琴聲再起，三人的節奏終於完美合拍。）',
        prompt: '讀完這段劇本後，下列哪一項解讀「最符合」劇本的舞臺指示與人物心境轉折？',
        options: [
          '大偉從起初「低著頭捏緊歌譜」到最後「深吸一口氣，抬起頭展開笑顏」，透過舞臺指示細膩呈現他從自責退縮轉為重拾自信的心境轉折',
          '品潔「放下指揮棒」的動作代表她對大偉非常生氣，決定立刻取消明天的合唱比賽',
          '小晴刻意放慢鋼琴速度是為了炫耀自己的彈琴技巧，與協助大偉抓準節拍沒有關係',
          '劇本裡括號中的動作與神情說明只是給觀眾看的開場簡介，演員上臺時並不需要演出來'
        ],
        answer: 0,
        explanation: '劇本中括號內的文字稱為「舞臺指示」，專門指引演員呈現動作、神情與情緒變化！大偉從「低著頭捏緊歌譜」（緊張自責）→ 在夥伴鼓勵與實際拆解練法後「深吸一口氣，抬起頭展開笑顏」（釋懷振作），完整展現團隊彼此扶持、不放棄夥伴的主旨。'
      },
      {
        id: 'p03-ch-003',
        unit: 'L11',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '現代詩細節推論',
        concept: '現代詩比喻意象解析與文本細節精準比對',
        conceptGroup: 'ch-L11-content',
        source: '🔥 P03 高階素養魔王包',
        passage: '【外婆的針線盒】\n打開鐵皮餅乾盒，\n裡面沒有酥脆的奶油香，\n卻藏著外婆一整座小小的工坊。\n\n銀亮的小針是勤勞的划船手，\n拉著彩色的棉線，\n在磨破的牛仔褲膝蓋上，\n縫出一朵不會凋謝的小花。\n\n鈕扣排隊躺在格子裡，\n有的像圓圓的滿月，有的像黑亮的眼睛；\n只要我的外套少了哪一顆，\n外婆戴上老花眼鏡，總能替它找到失散的兄弟。\n\n原來最珍貴的魔法，\n不是把舊東西通通丟進垃圾桶，\n而是用細細密密的針腳，\n把愛和珍惜，一針一線縫進日子裡。',
        prompt: '仔細比對這首現代詩的細節與意涵，下列哪一項敘述與推論【完全正確】？',
        options: [
          '外婆的針線盒是把舊鐵皮餅乾盒再利用的，詩中將「銀針」比喻成「划船手」，生動描繪針線來回穿梭修補衣物的模樣',
          '外婆把針線和奶油餅乾全部混裝在同一個鐵盒裡，所以一打開就會飄出濃濃的奶油香',
          '外婆會縫補牛仔褲和鈕扣，是因為詩中的「我」討厭穿新衣服，規定家裡絕不能買新外套',
          '最後一段提到的「魔法」，是指只要念出咒語，破掉的衣服就會自己變回全新，不必動手修補'
        ],
        answer: 0,
        explanation: '細節比對零失誤！① 詩中明寫「打開鐵皮餅乾盒，裡面沒有酥脆的奶油香」，可知是把餅乾盒改當針線盒再利用（並沒有把針線和餅乾混裝）；② 將「銀亮的小針」譬喻為「勤勞的划船手」，生動寫出縫紉時來回穿梭的畫面；③ 最後一段的「魔法」象徵外婆惜物愛人、親手修補的心意，並非真的超自然咒語！'
      },
      {
        id: 'p03-ch-004',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '教育部正音終極測',
        concept: '臺灣教育部標準多音字「載、散、禁、惡」四詞全對辨析',
        conceptGroup: 'ch-polyphone',
        source: '🔥 P03 高階素養魔王包',
        prompt: '依臺灣教育部《重編國語辭典修訂本》標準讀音，下列哪一個選項中「全部四個」引號字的注音都【完全正確】？',
        options: [
          '記「載」（ㄗㄞˇ） ／ 「散」文（ㄙㄢˇ） ／ 情不自「禁」（ㄐㄧㄣ） ／ 厭「惡」（ㄨˋ）',
          '一年半「載」（ㄗㄞˇ） ／ 「散」步（ㄙㄢˋ） ／ 「禁」止（ㄐㄧㄣˋ） ／ 凶「惡」（ㄨˋ）',
          '記「載」（ㄗㄞˋ） ／ 「散」文（ㄙㄢˇ） ／ 情不自「禁」（ㄐㄧㄣ） ／ 厭「惡」（ㄨˋ）',
          '一年半「載」（ㄗㄞˋ） ／ 「散」步（ㄙㄢˇ） ／ 「禁」止（ㄐㄧㄣ） ／ 凶「惡」（ㄜˋ）'
        ],
        answer: 2,
        explanation: '臺灣教育部四大魔王多音字一次記死：①「載」：記載（ㄗㄞˋ）、滿載而歸（ㄗㄞˋ）；指「年」才讀三聲，如一年半載（ㄗㄞˇ）。②「散」：散步（ㄙㄢˋ）、解散（ㄙㄢˋ）；散文（ㄙㄢˇ）、零散（ㄙㄢˇ）。③「禁」：情不自禁（ㄐㄧㄣ，忍不住）；禁止（ㄐㄧㄣˋ）。④「惡」：厭惡（ㄨˋ，討厭）；凶惡（ㄜˋ，兇狠）。只有「記『載』（ㄗㄞˋ）／『散』文（ㄙㄢˇ）／情不自『禁』（ㄐㄧㄣ）／厭『惡』（ㄨˋ）」四個全對！'
      },
      {
        id: 'p03-ch-005',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '同音詞多選除錯',
        concept: '易混淆同音詞（啟事/啟示、必須/必需、反映/反應、在/再、做/作）語境多選',
        conceptGroup: 'ch-typo',
        source: '🔥 P03 高階素養魔王包',
        prompt: '下列各句中引號內的易混淆詞語，哪些句子【全部用字正確無誤】？（複選，請逐詞檢查！）',
        options: [
          '這則故事給了我很大的「啟示」：想「做」好一件事，事前「必須」做好準備，才不會臨場手忙腳亂。',
          '社區布告欄貼出一張停水「啟示」，提醒居民提前儲水，因為乾淨的水是生活「必須」品。',
          '同學把操場積水的問題「反映」給學務處後，主任的「反應」很迅速，馬上請工友先「在」積水旁放警示牌，「再」安排修繕。',
          '寫完回家「做」業後，請先檢查一遍「在」交給媽媽簽名，免得漏寫題目。'
        ],
        answer: [0, 2],
        explanation: '揪出兩個錯誤選項裡的四個大錯字！①「停水『啟示』…生活『必須』品」錯：應為「停水啟事」（公開聲明／公告）與「生活必需品」（不可或缺的物品）。②「回家『做』業…『在』交給媽媽」錯：應為「回家作業」（功課）與「再交給媽媽」（表先後順序「然後才」）。其餘「啟示／做／必須」與「反映／反應／在／再」兩句全對！'
      },
      {
        id: 'p03-ch-006',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '成語＋關聯詞偵錯',
        concept: '成語語境與複句關聯詞邏輯綜合偵錯',
        conceptGroup: 'ch-idiom',
        source: '🔥 P03 高階素養魔王包',
        prompt: '化身國語小偵探！下列哪一個句子中，【複句關聯詞】與【成語意義】的使用「全部正確且邏輯通順」？',
        options: [
          '「雖然」這場科展實驗經過全組「齊心協力」反覆改良，「所以」最後終於獲得特優獎。',
          '「因為」阿凱平時上課總是專心筆記、勤加練習，「所以」期末考前他才能顯得「手足無措」、從容應對。',
          '「即使」前方困難重重，「只要」大家能「同心協力」、彼此扶持，就一定能順利度過難關。',
          '「與其」整天坐在書桌前發呆，「而且」不如立刻拿起筆把這份作業「半途而廢」地完成。'
        ],
        answer: 2,
        explanation: '逐句抓蟲！①「雖然……所以……」關聯詞混搭錯誤，前後是因果關係，應改為「因為……所以……」。②「手足無措」形容慌張不知如何是好，與「從容應對」語意完全矛盾！③「與其……而且……不如……半途而廢」多塞了「而且」，且「半途而廢」指做到一半就放棄，不能形容「完成」作業。只有「即使……只要……同心協力……就……」邏輯滿分！'
      }
    ],
    math: [
      {
        id: 'p03-math-001',
        unit: 'U6',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '直角＋等腰拼接',
        concept: '直角三角形與等腰三角形共線拼接角度三步推理',
        conceptGroup: 'math-u6-isosceles',
        mathGeneratorKey: 'u6-isosceles-join',
        source: '🔥 P03 高階素養魔王包',
        svg: `<svg viewBox="0 0 320 185" xmlns="http://www.w3.org/2000/svg" style="max-width:320px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="0" y="0" width="320" height="185" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <line x1="22" y1="150" x2="298" y2="150" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4,3"/>
          <polygon points="74,37 74,150 150,150" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
          <rect x="74" y="138" width="12" height="12" fill="none" stroke="#1D4ED8" stroke-width="1.8"/>
          <polygon points="150,150 244,150 197,39" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
          <line x1="168" y1="92" x2="179" y2="97" stroke="#DC2626" stroke-width="2.2"/>
          <line x1="215" y1="97" x2="226" y2="92" stroke="#DC2626" stroke-width="2.2"/>
          <path d="M 132,123 A 32,32 0 0,1 163,121" fill="none" stroke="#DC2626" stroke-width="2.2"/>
          <text x="64" y="34" font-size="12" font-weight="bold" fill="#1E3A8A">A</text>
          <text x="64" y="165" font-size="12" font-weight="bold" fill="#1E3A8A">B</text>
          <text x="150" y="166" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">C</text>
          <text x="250" y="165" font-size="12" font-weight="bold" fill="#92400E">D</text>
          <text x="197" y="30" font-size="12" font-weight="bold" text-anchor="middle" fill="#92400E">E</text>
          <text x="82" y="72" font-size="11.5" font-weight="bold" fill="#1D4ED8">34°</text>
          <text x="197" y="70" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#92400E">46°</text>
          <text x="148" y="110" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#DC2626">？°</text>
          <text x="160" y="179" font-size="10" text-anchor="middle" fill="#64748B">點 B、C、D 在同一直線上，∠B ＝ 90°，線段 CE ＝ 線段 DE</text>
        </svg>`,
        prompt: '如圖，點 B、C、D 在同一條直線上（平角 180°）。左邊的三角形 ABC 是「直角三角形」，∠B ＝ 90°、∠A ＝ 34°；右邊的三角形 CDE 是「等腰三角形」（線段 CE ＝ 線段 DE），頂角 ∠E ＝ 46°。請問夾在兩個三角形中間的 ∠ACE 是多少度？',
        inputMode: 'numeric',
        placeholder: '輸入度數',
        answer: ['57', '57度', '57°'],
        explanation: '三步驟精準解題！① 直角三角形 ABC 中，∠ACB ＝ 180° － 90° － 34° ＝ 56°。② 等腰三角形 CDE 中，因為 CE ＝ DE，頂角是 ∠E ＝ 46°，所以底角 ∠ECD ＝ (180° － 46°) ÷ 2 ＝ 134° ÷ 2 ＝ 67°。③ B－C－D 在同一直線上（180°），所以 ∠ACE ＝ 180° － 56° － 67° ＝ 57°！（驗算：56 ＋ 57 ＋ 67 ＝ 180°）'
      },
      {
        id: 'p03-math-002',
        unit: 'U6',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '鈍角vs銳角等腰',
        concept: '鈍角等腰唯一解與銳角等腰雙解反推辨析',
        conceptGroup: 'math-u6-isosceles',
        mathGeneratorKey: 'u6-isosceles-angle',
        source: '🔥 P03 高階素養魔王包',
        prompt: '老師出了兩道等腰三角形推理題，刻意不告訴你是頂角還是底角：\n• 甲是一個「鈍角等腰三角形」，其中一個內角是 108°。\n• 乙是一個「銳角等腰三角形」，其中一個內角是 74°。\n請問下列關於甲、乙另外兩個內角的敘述，哪一個【完全正確】？',
        options: [
          '甲的另外兩個角一定是 36° 和 36°；但乙沒有說明 74° 是頂角還是底角，因此乙的另外兩角有「53°、53°」或「74°、32°」兩種可能',
          '甲的另外兩個角可能是 108° 和 36°，而乙的另外兩個角一定是 53° 和 53°',
          '因為 74° 已經是銳角，所以乙的 74° 只能當作底角，頂角一定是 32°',
          '甲的 108° 可以當底角也可以當頂角，所以甲和乙一樣都有兩種可能'
        ],
        answer: 0,
        explanation: '① 甲的 108° 是鈍角，若當底角則 108°×2＝216°＞180° 不可能成立，所以 108°「只能當頂角」，兩底角唯一解 ＝ (180°－108°) ÷ 2 ＝ 36°。② 乙的 74° 既可當頂角（底角＝(180°－74°)÷2＝53°，三角 74°、53°、53° 全為銳角），也可當底角（頂角＝180°－74°×2＝32°，三角 74°、74°、32° 也全為銳角），所以乙有兩種可能！'
      },
      {
        id: 'p03-math-003',
        unit: 'U7',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '雙門檻小數找零',
        concept: '二位小數雙優惠門檻判斷、已售完干擾品與整數借位找零',
        conceptGroup: 'math-u7-decimal-calc',
        mathGeneratorKey: 'u7-decimal-bill',
        source: '🔥 P03 高階素養魔王包',
        passage: '【免稅商店文具專區價目表（單位：美元）】\n• 星空鋼筆組：14.6 美元\n• 動物造型印章：8.75 美元\n• 限量燙金筆記本：16.85 美元（已售完）\n• 滿額折抵活動（依實際結帳小計擇一適用）：\n  — 滿 20 美元現折 1.8 美元\n  — 滿 30 美元現折 3.5 美元',
        prompt: '媽媽帶了一張 50 美元鈔票，買了 1 組星空鋼筆組和 1 個動物造型印章（限量燙金筆記本已售完沒買）。結帳套用符合條件的滿額折扣後，店員應該「找回」幾美元？',
        inputMode: 'decimal',
        placeholder: '輸入金額（美元）',
        answer: ['28.45', '28.45美元', '28.45元'],
        explanation: '破解三大關卡！① 筆記本已售完不計入。② 先補 0 對齊算小計：14.60 ＋ 8.75 ＝ 23.35（美元）。③ 判斷門檻：23.35 美元「已滿 20 美元但未滿 30 美元」，只能折 1.8 美元！實付 ＝ 23.35 － 1.80 ＝ 21.55（美元）。④ 整數補 0 借位找零：50.00 － 21.55 ＝ 28.45（美元）！（驗算：28.45 ＋ 21.55 ＝ 50.00）'
      },
      {
        id: 'p03-math-004',
        unit: 'U7',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '混單位反敘述',
        concept: '公尺公分混單位補0陷阱與四人反敘述連鎖比較',
        conceptGroup: 'math-u7-decimal-word',
        mathGeneratorKey: 'u7-decimal-compare-chain',
        source: '🔥 P03 高階素養魔王包',
        passage: '【運動會四年級沙坑跳遠成績紀錄】\n• 小萱跳了 1 公尺 36 公分\n• 小萱比凱翔「少」跳了 0.27 公尺\n• 語彤比凱翔「少」跳了 18 公分\n• 柏宇跳了 1 公尺 8 公分',
        prompt: '請將四位同學的跳遠成績全部統一換成「公尺」後再比較，請問跳得「最遠」的同學比「最近」的同學多跳了幾公尺？（請以小數作答）',
        inputMode: 'decimal',
        placeholder: '輸入小數（公尺）',
        answer: ['0.55', '0.55公尺', '0.55m'],
        explanation: '統一換成公尺並閃過補 0 與反敘述陷阱！① 小萱 ＝ 1.36 公尺。② 小萱比凱翔「少」0.27 公尺 → 凱翔比較遠：1.36 ＋ 0.27 ＝ 1.63（公尺）。③ 18 公分 ＝ 0.18 公尺，語彤 ＝ 1.63 － 0.18 ＝ 1.45（公尺）。④ 補 0 陷阱！1 公尺 8 公分 ＝ 1.08 公尺（絕不是 1.8！）。排序：凱翔 1.63 ＞ 語彤 1.45 ＞ 小萱 1.36 ＞ 柏宇 1.08。相差 ＝ 1.63 － 1.08 ＝ 0.55（公尺）！'
      },
      {
        id: 'p03-math-005',
        unit: 'U7',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '空格小數推理',
        concept: '含未知數空格之二位小數不等式範圍與極值推理',
        conceptGroup: 'math-u7-decimal-compare',
        mathGeneratorKey: 'u7-decimal-blank',
        source: '🔥 P03 高階素養魔王包',
        prompt: '已知二位小數的大小關係為「 3.47 ＜ 3.□5 ＜ 3.82 」，其中 □ 只能填入 0～9 的一個整數數字。請問下列哪些推論「正確」？（複選）',
        options: [
          '□ 裡面「不能」填入 4，因為 3.45 比 3.47 還要小',
          '□ 裡面「可以」填入 8，因為十分位同樣是 8，沒有超過 3.82',
          '所有符合條件的數字只有 5、6、7，一共有 3 種填法',
          '把符合條件的最大二位小數減去最小二位小數，結果剛好等於 0.2'
        ],
        answer: [0, 2, 3],
        explanation: '逐一檢驗兩端邊界！① 填 4 得 3.45，比 3.47 小，不行（對）。② 填 8 得 3.85，十分位雖同為 8，但百分位 5＞2，所以 3.85＞3.82 超出範圍，不行（錯）。③ 因此 □ 只能填 5、6、7，對應 3.55、3.65、3.75 共 3 種（對）。④ 最大減最小：3.75 － 3.55 ＝ 0.20 ＝ 0.2（對）！'
      },
      {
        id: 'p03-math-006',
        unit: 'U8',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '未滿門檻＋加購',
        concept: '團體票未滿門檻、全票干擾數字與另購手冊兩步驟應用題',
        conceptGroup: 'math-u8-word',
        mathGeneratorKey: 'u8-group-ticket-distractor',
        source: '🔥 P03 高階素養魔王包',
        passage: '【海洋生態館售票公告】\n• 成人全票：每人 320 元\n• 學生票：每人 190 元\n• 學生團體優惠：學生票單次購買「滿 20 張（含）以上」，每張折價 25 元\n• 展場導覽手冊：每本 65 元（自由加購，無折扣）\n• 語音導覽機租借：每臺 80 元',
        prompt: '⚠️ 看清楚人數有沒有滿門檻！四年甲班有 16 位學生一起買學生票入館，並合買了 4 本展場導覽手冊（沒有成人同行，也沒有租借語音導覽機）。請問一共要付幾元？',
        inputMode: 'numeric',
        placeholder: '輸入總金額（元）',
        answer: ['3300', '3300元'],
        explanation: '三重干擾一次排雷！① 成人全票 320 元與導覽機 80 元沒用到，直接劃掉。② 16 位學生「未滿 20 張」，不能折價 25 元，每張照原價 190 元計算：190 × 16 ＝ 3040（元）。③ 加上 4 本導覽手冊：65 × 4 ＝ 260（元）。總金額 ＝ 3040 ＋ 260 ＝ 3300（元）！'
      },
      {
        id: 'p03-math-007',
        unit: 'U8',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '連除括號等價',
        concept: '連除與連減去括號併式等價規則多選辨析',
        conceptGroup: 'math-u8-bracket-rule',
        mathGeneratorKey: 'u8-equiv-rule',
        source: '🔥 P03 高階素養魔王包',
        prompt: '請運用「連除、連減與去括號」的四則運算規則判斷，下列哪些等式的左右兩邊計算結果【完全相等】？（複選）',
        options: [
          '720 ÷ (8 × 9) ＝ 720 ÷ 8 ÷ 9',
          '720 ÷ (8 × 9) ＝ 720 ÷ 8 × 9',
          '600 ÷ 12 ÷ 5 ＝ 600 ÷ (12 × 5)',
          '540 － (180 ＋ 60) ＝ 540 － 180 － 60'
        ],
        answer: [0, 2, 3],
        explanation: '必背黃金法則：「A ÷ (B × C) ＝ A ÷ B ÷ C」與「A － (B ＋ C) ＝ A － B － C」！① 720÷72＝10，720÷8÷9＝90÷9＝10（等價）。② 720÷8×9＝90×9＝810≠10（去括號忘記變號的大陷阱！）。③ 600÷12÷5＝50÷5＝10，600÷60＝10（等價）。④ 540－240＝300，540－180－60＝360－60＝300（等價）！'
      },
      {
        id: 'p03-math-008',
        unit: 'U8',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '順序陷阱診斷',
        concept: '連減與同級乘除由左而右計算順序陷阱診斷',
        conceptGroup: 'math-u8-order-ops',
        mathGeneratorKey: 'u8-order-ops',
        source: '🔥 P03 高階素養魔王包',
        prompt: '小晴計算下面四道整數四則運算題時，有「三道」因為弄錯運算順序而算錯，只有「一道」算得完全正確！請問哪一道算式【完全正確】？',
        options: [
          '400 － 160 － 40 ＝ 400 － 120 ＝ 280',
          '240 ÷ 6 × 4 ＝ 240 ÷ 24 ＝ 10',
          '180 － 72 ÷ 8 × 5 ＝ 180 － 9 × 5 ＝ 180 － 45 ＝ 135',
          '120 ＋ 80 × 3 ＝ 200 × 3 ＝ 600'
        ],
        answer: 2,
        explanation: '揪出三大經典順序錯誤：① 連減要由左而右：400－160－40 ＝ 240－40 ＝ 200（不可先算 160－40！）。② 乘除同級要由左而右：240÷6×4 ＝ 40×4 ＝ 160（不可先算 6×4！）。③ 先乘除後加減，且 72÷8×5 由左而右先算 72÷8＝9，再 9×5＝45，最後 180－45＝135（完全正確！）。④ 應先算 80×3＝240，再加 120 得 360！'
      },
      {
        id: 'p03-math-009',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '分數乘整數雙借位',
        concept: '分數乘整數、補進加法與兩次帶分數借位減法情境',
        conceptGroup: 'math-u9-frac-sub',
        mathGeneratorKey: 'u9-mul-borrow',
        source: '🔥 P03 高階素養魔王包',
        passage: '【園遊會百香果綠茶銷售紀錄】\n• 開攤時，大茶桶裡原本裝滿 11 公升百香果綠茶\n• 上午賣出 3 大壺，每大壺裝 1又4/7 公升\n• 中午休息時，老師又往桶裡補倒進 1又1/7 公升\n• 下午賣出 5 小杯，每小杯裝 5/7 公升',
        prompt: '請問收攤時，大茶桶裡最後還「剩下」幾公升百香果綠茶？（請將結果寫成最簡【帶分數】）',
        inputMode: 'fraction',
        placeholder: '輸入帶分數（整數又分子/分母）',
        answer: ['3又6/7', '3 6/7'],
        explanation: '步步仔細借位！① 上午賣出：1又4/7 × 3 ＝ 11/7 × 3 ＝ 33/7 ＝ 4又5/7（公升）。② 上午剩（第 1 次借位）：11 － 4又5/7 ＝ 10又7/7 － 4又5/7 ＝ 6又2/7（公升）。③ 中午補倒後：6又2/7 ＋ 1又1/7 ＝ 7又3/7（公升）。④ 下午賣出：5/7 × 5 ＝ 25/7 ＝ 3又4/7（公升）。⑤ 最後剩（第 2 次借位）：7又3/7 － 3又4/7 ＝ 6又10/7 － 3又4/7 ＝ 3又6/7（公升）！'
      },
      {
        id: 'p03-math-010',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '混合端點假分數',
        concept: '半開區間（不含下界、含上界）假分數篩選與總和',
        conceptGroup: 'math-u9-frac-type',
        mathGeneratorKey: 'u9-frac-range',
        source: '🔥 P03 高階素養魔王包',
        prompt: '⚠️ 眼睛睜大看端點有沒有「等於」！\n分母是 7 的所有假分數中，「大於 1又5/7（不含），且小於或等於 2又2/7（含）」的分數全部加起來是多少？\n請將結果寫成【假分數】（格式：分子/分母）！',
        inputMode: 'fraction',
        placeholder: '輸入假分數（分子/分母）',
        answer: ['58/7'],
        explanation: '先把兩端都換成分母 7 的假分數：1又5/7 ＝ 12/7（不含），2又2/7 ＝ 16/7（包含！）。符合條件的假分數有：13/7、14/7（＝2 也是假分數，不能漏算！）、15/7、16/7，共 4 個。分子總和 ＝ 13 ＋ 14 ＋ 15 ＋ 16 ＝ 58，所以寫成假分數就是 58/7！'
      },
      {
        id: 'p03-math-011',
        unit: 'U10',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '省略軸＋百人雙折線',
        concept: '含省略符號與百人單位之雙折線圖視覺兩倍陷阱與總和比較',
        conceptGroup: 'math-u10-line-chart',
        mathGeneratorKey: 'u10-omitted-dual-line',
        source: '🔥 P03 高階素養魔王包',
        svg: `<svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg" style="max-width:340px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="0" y="0" width="340" height="220" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="170" y="16" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">博物館 A、B 兩展館 5～8 月參觀人數折線圖</text>
          <text x="10" y="30" font-size="9.5" font-weight="bold" fill="#DC2626">(百人)</text>
          <line x1="50" y1="26" x2="320" y2="26" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="50" y1="46" x2="320" y2="46" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="50" y1="66" x2="320" y2="66" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="50" y1="86" x2="320" y2="86" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="50" y1="106" x2="320" y2="106" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="50" y1="126" x2="320" y2="126" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="50" y1="146" x2="320" y2="146" stroke="#CBD5E1" stroke-width="1.2"/>
          <line x1="50" y1="24" x2="50" y2="154" stroke="#334155" stroke-width="1.6"/>
          <path d="M 45,158 Q 50,154 55,158 Q 50,162 45,166" fill="none" stroke="#DC2626" stroke-width="1.8"/>
          <line x1="50" y1="166" x2="50" y2="180" stroke="#334155" stroke-width="1.6"/>
          <line x1="50" y1="180" x2="320" y2="180" stroke="#334155" stroke-width="1.6"/>
          <text x="43" y="30" font-size="10" text-anchor="end" fill="#334155">70</text>
          <text x="43" y="50" font-size="9.5" text-anchor="end" fill="#64748B">65</text>
          <text x="43" y="70" font-size="10" text-anchor="end" fill="#334155">60</text>
          <text x="43" y="90" font-size="9.5" text-anchor="end" fill="#64748B">55</text>
          <text x="43" y="110" font-size="10" text-anchor="end" fill="#334155">50</text>
          <text x="43" y="130" font-size="9.5" text-anchor="end" fill="#64748B">45</text>
          <text x="43" y="150" font-size="10" text-anchor="end" fill="#334155">40</text>
          <text x="43" y="183" font-size="10" text-anchor="end" fill="#334155">0</text>
          <text x="85" y="194" font-size="10.5" text-anchor="middle" fill="#334155">5月</text>
          <text x="155" y="194" font-size="10.5" text-anchor="middle" fill="#334155">6月</text>
          <text x="225" y="194" font-size="10.5" text-anchor="middle" fill="#334155">7月</text>
          <text x="295" y="194" font-size="10.5" text-anchor="middle" fill="#334155">8月</text>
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
          <text x="85" y="140" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">45</text>
          <text x="155" y="77" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0F172A">55</text>
          <text x="225" y="98" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">50</text>
          <text x="295" y="38" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">65</text>
          <text x="85" y="58" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#C2410C">60</text>
          <text x="225" y="140" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#C2410C">45</text>
          <text x="295" y="120" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#C2410C">50</text>
          <line x1="76" y1="208" x2="98" y2="208" stroke="#2563EB" stroke-width="2.4"/>
          <circle cx="87" cy="208" r="3" fill="#2563EB"/>
          <text x="104" y="212" font-size="10" fill="#1E3A8A">A館（實線）</text>
          <line x1="188" y1="208" x2="210" y2="208" stroke="#EA580C" stroke-width="2.4" stroke-dasharray="5,3"/>
          <rect x="196" y="205" width="6" height="6" fill="#EA580C"/>
          <text x="216" y="212" font-size="10" fill="#9A3412">B館（虛線）</text>
        </svg>`,
        prompt: '仔細觀察上方雙折線圖（務必盯緊縱軸單位「百人」與省略符號！），下列哪些敘述「正確」？（複選）',
        options: [
          '8 月時，A 館的參觀人數比 B 館多了 1500 人（不是 15 人）',
          '5 月到 8 月這四個月的總參觀人數，A 館一共比 B 館多 500 人',
          '圖上 8 月 A 館的點離橫軸高度超過 7 月 B 館的兩倍，所以 8 月 A 館參觀人數超過 7 月 B 館的兩倍',
          'A 館從 7 月到 8 月增加 1500 人，與 B 館從 6 月到 7 月減少 1000 人相比，A 館這段的單月變化幅度更大'
        ],
        answer: [0, 1, 3],
        explanation: '雙折線圖兩大魔王陷阱全解析！① 單位是「百人」：8 月 A 館 6500 人 － B 館 5000 人 ＝ 1500 人（對）。② 四個月總和：A 館 ＝ (45＋55＋50＋65) × 100 ＝ 21500 人；B 館 ＝ (60＋55＋45＋50) × 100 ＝ 21000 人，A 館多 500 人（對）。③ 省略符號視覺陷阱！8 月 A 館是 6500 人、7 月 B 館是 4500 人，4500 × 2 ＝ 9000 人，6500 根本不到兩倍（錯）。④ A 館 7→8 月增加 1500 人 ＞ B 館 6→7 月減少 1000 人（對）！'
      },
      {
        id: 'p03-math-012',
        unit: 'U10',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '總分vs單科誘答',
        concept: '複式長條圖兩科總分計算與單科最高分誘答辨析',
        conceptGroup: 'math-u10-bar-chart',
        mathGeneratorKey: 'u10-chart-svg',
        source: '🔥 P03 高階素養魔王包',
        svg: `<svg viewBox="0 0 340 215" xmlns="http://www.w3.org/2000/svg" style="max-width:340px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="0" y="0" width="340" height="215" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="170" y="16" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">四位同學國語與數學期末考分數複式長條圖</text>
          <text x="12" y="28" font-size="9.5" font-weight="bold" fill="#475569">(分)</text>
          <line x1="46" y1="30" x2="322" y2="30" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="46" y1="55" x2="322" y2="55" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="46" y1="80" x2="322" y2="80" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="46" y1="105" x2="322" y2="105" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="46" y1="130" x2="322" y2="130" stroke="#CBD5E1" stroke-width="1.2"/>
          <line x1="46" y1="26" x2="46" y2="142" stroke="#334155" stroke-width="1.6"/>
          <path d="M 41,146 Q 46,142 51,146 Q 46,150 41,154" fill="none" stroke="#DC2626" stroke-width="1.8"/>
          <line x1="46" y1="154" x2="46" y2="168" stroke="#334155" stroke-width="1.6"/>
          <line x1="46" y1="168" x2="322" y2="168" stroke="#334155" stroke-width="1.6"/>
          <text x="40" y="34" font-size="9.5" text-anchor="end" fill="#334155">100</text>
          <text x="40" y="59" font-size="9.5" text-anchor="end" fill="#64748B">95</text>
          <text x="40" y="84" font-size="9.5" text-anchor="end" fill="#334155">90</text>
          <text x="40" y="109" font-size="9.5" text-anchor="end" fill="#64748B">85</text>
          <text x="40" y="134" font-size="9.5" text-anchor="end" fill="#334155">80</text>
          <text x="40" y="171" font-size="9.5" text-anchor="end" fill="#334155">0</text>
          <rect x="64" y="40" width="20" height="128" fill="#3B82F6"/>
          <rect x="86" y="120" width="20" height="48" fill="#F97316"/>
          <text x="74" y="37" font-size="9" font-weight="bold" text-anchor="middle" fill="#1D4ED8">98</text>
          <text x="96" y="117" font-size="9" font-weight="bold" text-anchor="middle" fill="#C2410C">82</text>
          <text x="85" y="182" font-size="10.5" text-anchor="middle" fill="#0F172A">小晴</text>
          <rect x="132" y="90" width="20" height="78" fill="#3B82F6"/>
          <rect x="154" y="50" width="20" height="118" fill="#F97316"/>
          <text x="142" y="87" font-size="9" font-weight="bold" text-anchor="middle" fill="#1D4ED8">88</text>
          <text x="164" y="47" font-size="9" font-weight="bold" text-anchor="middle" fill="#C2410C">96</text>
          <text x="153" y="182" font-size="10.5" text-anchor="middle" fill="#0F172A">阿哲</text>
          <rect x="200" y="65" width="20" height="103" fill="#3B82F6"/>
          <rect x="222" y="60" width="20" height="108" fill="#F97316"/>
          <text x="210" y="62" font-size="9" font-weight="bold" text-anchor="middle" fill="#1D4ED8">93</text>
          <text x="232" y="57" font-size="9" font-weight="bold" text-anchor="middle" fill="#C2410C">94</text>
          <text x="221" y="182" font-size="10.5" text-anchor="middle" fill="#0F172A">語彤</text>
          <rect x="268" y="110" width="20" height="58" fill="#3B82F6"/>
          <rect x="290" y="35" width="20" height="133" fill="#F97316"/>
          <text x="278" y="107" font-size="9" font-weight="bold" text-anchor="middle" fill="#1D4ED8">84</text>
          <text x="300" y="32" font-size="9" font-weight="bold" text-anchor="middle" fill="#C2410C">99</text>
          <text x="289" y="182" font-size="10.5" text-anchor="middle" fill="#0F172A">承宇</text>
          <rect x="108" y="194" width="11" height="11" fill="#3B82F6"/>
          <text x="124" y="203" font-size="10" fill="#1E3A8A">國語</text>
          <rect x="184" y="194" width="11" height="11" fill="#F97316"/>
          <text x="200" y="203" font-size="10" fill="#9A3412">數學</text>
        </svg>`,
        prompt: '仔細觀察上方複式長條圖，比較四位同學的單科成績與「國語＋數學」兩科總分，請問下列哪一項敘述【完全正確】？',
        options: [
          '承宇考出全圖最高的數學 99 分，所以他的兩科總分也是四人之中最高的',
          '小晴國語考 98 分全班最高，所以她的兩科總分比阿哲還要高',
          '語彤雖然國語和數學都沒有拿到單科第一名，但她的兩科總分 187 分是四人之中最高的，比總分最低的小晴多出 7 分',
          '四位同學中，國語和數學兩科分數相差最少的是阿哲（相差 8 分）'
        ],
        answer: 2,
        explanation: '千萬別被最高的單根長條騙了，一定要算出每人兩科總分！① 小晴 ＝ 98 ＋ 82 ＝ 180 分（最低，兩科差 16 分）。② 阿哲 ＝ 88 ＋ 96 ＝ 184 分（兩科差 8 分）。③ 語彤 ＝ 93 ＋ 94 ＝ 187 分（總分最高！兩科只差 1 分，比小晴多 187 － 180 ＝ 7 分）。④ 承宇 ＝ 84 ＋ 99 ＝ 183 分（單科最高 99 分卻排總分第三，兩科差 15 分）！'
      }
    ],
    science: [
      {
        id: 'p03-sci-001',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '可逆實驗表',
        concept: '多物品受熱與冷卻後形態與性質可逆／不可逆實驗判讀',
        conceptGroup: 'sci-temp-reversible',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【溫度改變對物質影響實驗表】\n小晴準備了 4 種常見物品，先觀察它們受熱升溫後的變化，再靜置冷卻（甲放入冷凍庫、乙丙丁放回室溫或冷藏），紀錄如下：\n• 甲（冰塊）：升溫後融化成液態水 → 再放回冷凍庫後，重新結成固態冰塊\n• 乙（固態奶油）：隔水加熱後融化成金黃液體 → 放回冰箱冷藏後，重新凝固成固態奶油\n• 丙（生雞蛋）：下鍋加熱後蛋白變白凝固、蛋黃變硬 → 放回室溫與冰箱冷卻後，依然是熟蛋\n• 丁（白吐司）：放進烤箱烤到表面焦黃酥脆並飄出香氣 → 放涼後依然保持焦黃酥脆',
        prompt: '根據實驗表分析「受熱變化能否回復原狀」，下列哪一項科學結論「最正確」？',
        options: [
          '只要受熱後變成液體，就一定屬於無法回復原狀的不可逆變化',
          '甲（冰塊）與乙（奶油）降回原本溫度後可恢復原來的固態與性質，屬於可逆變化；丙（雞蛋）與丁（烤吐司）受熱後性質已永久改變，降溫也無法回復，屬於不可逆變化',
          '乙（奶油）受熱融化後就再也變不回固體，所以和生雞蛋一樣屬於不可逆變化',
          '四種物品只要通通放進冷凍庫冰一天，就都能恢復成加熱前的原本模樣'
        ],
        answer: 1,
        explanation: '判斷溫度變化是否可逆，關鍵在於「降回原來溫度後，能不能恢復原本的性質與狀態」！冰塊與奶油只是固態與液態的形態改變，冷卻即可回復（可逆）；生雞蛋煎熟與白吐司烤焦後本質已經改變，降溫也變不回生蛋和白吐司（不可逆）！'
      },
      {
        id: 'p03-sci-002',
        unit: 'U3',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '食材可逆複選',
        concept: '巧克力、奶油、冰塊冷卻回復 vs 雞蛋、爆米花、烤吐司不可逆綜合辨析',
        conceptGroup: 'sci-temp-reversible',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '在點心科學課上，同學們加熱並觀察了六種食材：巧克力塊、奶油、冰塊、生雞蛋、乾燥玉米粒（爆米花）、白吐司。下列關於這些物質變化的敘述，哪些「正確」？（複選）',
        options: [
          '巧克力塊、奶油和冰塊受熱融化成液體後，只要放涼或放回冰箱冷卻，就能再次凝固回復固態性質，皆屬於可回復原狀的變化',
          '乾燥玉米粒受熱爆開成蓬鬆爆米花後，只要用力壓扁再放進冰箱降溫，就能變回原來硬硬的小玉米粒',
          '生雞蛋煮熟、白吐司烤焦，以及玉米粒爆成爆米花，三者皆因受熱導致物質性質改變，冷卻後無法回復原狀',
          '判斷物質受熱是否可逆，不能只看外觀有沒有變軟或變形，必須檢查溫度回復後是否能回到原本的物質狀態與性質'
        ],
        answer: [0, 2, 3],
        explanation: '巧克力塊、奶油、冰塊皆為冷卻可回復的「可逆變化」；生雞蛋煮熟、烤吐司、爆米花則因性質永久改變，就算壓扁或冰凍也無法回復原本的樣子，屬於「不可逆變化」！'
      },
      {
        id: 'p03-sci-003',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '三變因實驗表',
        concept: '酵母菌發酵溫度、糖分、水量對照實驗（操作變因 vs 控制變因）',
        conceptGroup: 'sci-u3-variable-lab',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【酵母菌發酵「氣球膨脹」三變因實驗表】\n老師在 4 支完全相同的寶特瓶中各加入 1 匙酵母粉，依下表加入不同條件的水與砂糖，再於瓶口套上同款氣球，靜置 40 分鐘測量氣球寬度：\n• 甲瓶：35℃ 溫水 100 mL ＋ 砂糖 2 匙 → 氣球膨脹很大（直徑 14 公分）\n• 乙瓶：35℃ 溫水 100 mL ＋ 砂糖 0 匙 → 氣球微微鼓起（直徑 5 公分）\n• 丙瓶：8℃ 冰水 100 mL ＋ 砂糖 2 匙 → 氣球幾乎沒膨脹（直徑 1 公分）\n• 丁瓶：35℃ 溫水 15 mL ＋ 砂糖 2 匙 → 氣球膨脹較小（直徑 7 公分）',
        prompt: '依據「操作變因（唯一刻意改變的條件）」與「控制變因（保持完全相同的條件）」的實驗原則，下列哪一項分析「完全正確」？',
        options: [
          '想單獨驗證「水溫高低」對酵母菌發酵的影響，應比較【乙瓶與丙瓶】，因為兩瓶氣球大小差很多',
          '想單獨驗證「水量多寡」對酵母菌發酵的影響，應比較【丙瓶與丁瓶】，其中唯一不同的是水量',
          '想單獨驗證「有沒有加糖」的影響，應比較【甲瓶與乙瓶】，此時「砂糖量」是操作變因，而水溫（35℃）、水量（100 mL）與酵母粉量皆為控制變因',
          '比較甲瓶與丁瓶可知，水量越少反而能讓酵母菌產生越多氣體、把氣球吹得越大'
        ],
        answer: 2,
        explanation: '單一變因對照原則：要測「糖分」→ 選甲 vs 乙（水溫、水量、酵母粉都相同，只改糖分）；要測「溫度」→ 選甲 vs 丙；要測「水量」→ 選甲 vs 丁（且甲水量充足氣球更大）。乙 vs 丙同時改了水溫與糖分，丙 vs 丁同時改了水溫與水量，都不符合單一操作變因原則！'
      },
      {
        id: 'p03-sci-004',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '五組生鏽比較',
        concept: '純水、食鹽水、酸性醋、隔油、乾燥劑對鐵生鏽快慢之綜合推理',
        conceptGroup: 'sci-u3-variable-lab',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【五種環境鐵片生鏽快慢觀察表】\n將 5 片完全相同、磨亮的鐵片分別放入玻璃瓶中觀察 4 天：\n• 1 號瓶：放入乾燥劑並鎖緊瓶蓋（無水、有空氣）→ 表面依然光亮，沒生鏽\n• 2 號瓶：浸入煮沸冷卻的開水，水面封厚食用油並加蓋（有水、隔絕空氣）→ 幾乎沒生鏽\n• 3 號瓶：一半浸入純水、不加蓋（有水、有空氣）→ 出現紅褐色鏽斑\n• 4 號瓶：一半浸入食鹽水、不加蓋 → 鏽斑明顯比 3 號瓶多且出現更快\n• 5 號瓶：一半浸入食用白醋、不加蓋 → 鏽斑擴散最快、生鏽最嚴重',
        prompt: '綜合觀察這五組對照實驗，下列哪一項科學推論「最準確」？',
        options: [
          '1 號瓶與 2 號瓶都沒有生鏽，代表水和空氣對鐵生鏽其實完全沒有影響',
          '比較 3、4、5 號瓶可知，食鹽水與白醋能有效保護鐵片、讓生鏽速度變慢',
          '只要鐵片碰到水，即使把空氣完全隔絕也一定會像 5 號瓶一樣嚴重生鏽',
          '鐵生鏽必須同時接觸「水」與「空氣」（缺一即能大幅防鏽）；在同時接觸空氣與液體時，食鹽水與酸性白醋都會比純水更快加速鐵片生鏽'
        ],
        answer: 3,
        explanation: '1 號瓶缺水、2 號瓶隔油缺空氣，兩者皆幾乎沒生鏽，證明水與空氣是生鏽的雙重必要條件；3、4、5 號瓶對照則清楚顯示，食鹽水（如海邊含鹽分水氣）與酸性白醋都會大幅加快鐵的生鏽速度！'
      },
      {
        id: 'p03-sci-005',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '未知液體偵探',
        concept: '紫色高麗菜汁與紅藍石蕊試紙交叉推理（含單試紙不變色陷阱）',
        conceptGroup: 'sci-u3-variable-lab',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【未知液體雙指示劑交叉推理表】\n實驗桌上擺著 4 杯無色透明液體，紀錄表有兩格被水滴弄糊，標記為 ？（一） 與 ？（二）：\n• 甲液：紅石蕊試紙（不變色）｜藍石蕊試紙（變紅色）｜紫色高麗菜汁（ ？（一） ）\n• 乙液：紅石蕊試紙（不變色）｜藍石蕊試紙（不變色）｜紫色高麗菜汁（維持紫色）\n• 丙液：紅石蕊試紙（ ？（二） ）｜藍石蕊試紙（不變色）｜紫色高麗菜汁（變藍綠色）\n• 丁液：只先用「藍色石蕊試紙」沾了一下，試紙「沒有變色」，尚未進行其他檢測',
        prompt: '化身實驗室偵探！根據酸鹼指示劑的檢驗規則，下列哪一項推理「完全正確」？',
        options: [
          '？（一）應為紅色或粉紅色系（甲為酸性）、？（二）應為變藍色（丙為鹼性）；且丁液只憑藍色試紙沒變色，還不能確定是中性還是鹼性，必須再測紅色試紙或紫色高麗菜汁',
          '？（一）應為藍綠色、？（二）應為不變色，而且丁液已經能百分之百確定是中性食鹽水',
          '只要藍色石蕊試紙沒有變色，就能直接斷定丁液一定是鹼性的小蘇打水',
          '乙液讓紅、藍石蕊試紙都不變色，表示乙液是酸性最強的檸檬酸溶液'
        ],
        answer: 0,
        explanation: '高階實驗思維陷阱！藍色石蕊試紙遇到「中性」和「鹼性」時都會保持藍色（不變色），所以只測一張藍色試紙沒變色，無法區分中性與鹼性，一定要搭配紅色試紙或紫色高麗菜汁交叉確認！甲液讓藍試紙變紅＝酸性（高麗菜汁變紅／粉紅）；乙液皆不變色＝中性；丙液高麗菜汁變藍綠＝鹼性（紅試紙變藍）。'
      },
      {
        id: 'p03-sci-006',
        unit: 'U3',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '酸鹼清潔安全',
        concept: '酸鹼對症清潔、酸鹼中和迷思與強酸強鹼安全處置複選',
        conceptGroup: 'sci-acid-base-clean',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '關於居家生活中「酸鹼對症清潔」與「酸鹼中和安全」的觀念，下列哪些敘述「正確」？（複選）',
        options: [
          '打掃廚房時，把酸性檸檬酸和鹼性小蘇打水全倒進同一桶混合使用，會因為「酸鹼中和」讓去汙清潔力自動加倍',
          '水龍頭和電熱水壺底部的白色水垢屬於鹼性汙垢，適合選用酸性的檸檬酸水或白醋來溶解清除',
          '抽油煙機濾網與瓦斯爐上的厚重油汙，適合使用鹼性的小蘇打水或肥皂水協助分解清潔',
          '使用市售強酸或強鹼清潔劑時應戴手套並保持通風；若皮膚不慎沾到，應立刻以大量流動清水沖洗並請大人協助，絕不可自行倒另一種清潔劑在皮膚上嘗試中和'
        ],
        answer: [1, 2, 3],
        explanation: '酸鹼混合發生「酸鹼中和」會讓彼此原本的酸鹼性質互相抵銷減弱，所以清潔力反而變差，且隨意混合市售清潔劑還可能產生有毒氣體或發熱噴濺！萬一皮膚誤觸強酸強鹼清潔劑，正確急救是立刻「大量清水沖洗」並就醫，切勿在皮膚上進行酸鹼中和！'
      },
      {
        id: 'p03-sci-007',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '廚房變化歸因',
        concept: '酸鹼變色、發酵產氣、塗油防鏽與受熱不可逆跨情境綜合辨析',
        conceptGroup: 'sci-matter-cause',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '週末小晴在廚房觀察到四種現象：① 把紫色高麗菜汁滴入檸檬汁，液體立刻變成亮粉紅色；② 麵團加入酵母菌、溫水與少許糖靜置後膨脹且內部充滿氣孔；③ 鑄鐵鍋洗淨後立刻擦乾，再塗抹一層薄食用油；④ 生魚片放進熱鍋煎熟變白。關於這四種現象的科學分析，下列哪一項「完全正確」？',
        options: [
          '現象 ① 是因為檸檬汁溫度太高把高麗菜燙熟，與水溶液的酸鹼性質完全無關',
          '現象 ② 麵團膨脹是因為麵粉和鐵鍋接觸發生了生鏽反應，冰起來就能回復成原本的麵粉',
          '現象 ③ 擦乾並塗油能同時隔絕水分與空氣來防止鐵鍋生鏽；現象 ④ 魚肉受熱煎熟後性質已改變，屬於不可逆的溫度變化',
          '這四種現象全都是只要放回常溫靜置一天，就會自動恢復原狀的可逆變化'
        ],
        answer: 2,
        explanation: '① 是紫高麗菜汁（天然酸鹼指示劑）遇酸性檸檬汁變色；② 是酵母菌在溫暖有糖環境下發酵產生氣體（不可逆）；③ 擦乾除水＋塗油隔絕空氣＝經典生活防鏽法；④ 魚肉受熱煎熟性質改變＝受熱不可逆變化！'
      },
      {
        id: 'p03-sci-008',
        unit: 'U3',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '防鏽安全配對',
        concept: '生活防鏽原理、未知液體檢驗與酸鹼應用安全精準配對',
        conceptGroup: 'sci-acid-base-clean',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '請將左邊四種生活防鏽或酸鹼實驗情境，與右邊最正確的「科學原理或安全作法」配對：',
        matchLeft: [
          '腳踏車鐵鏈條定期擦乾並上潤滑油、公園鐵欄杆定期塗上油漆',
          '在自然教室發現一瓶標籤脫落的未知無色透明液體，想判斷其酸鹼性',
          '早餐店老闆在溫熱無糖豆漿裡加入適量白醋，讓豆漿結塊變成鹹豆漿',
          '刷洗浴室時同時面對水垢與油垢，準備拿出兩種不同清潔劑'
        ],
        matchRight: [
          '絕不可用嘴巴品嘗或直接用手觸摸，應利用石蕊試紙或紫色高麗菜汁等指示劑檢驗',
          '應分開步驟清潔、戴手套並保持通風，絕不隨意混倒不同酸鹼清潔劑以免失效或產生危險氣體',
          '在鐵器表面形成隔絕保護層，阻擋空氣與水分同時接觸以防止生鏽',
          '利用酸性水溶液與豆漿成分作用產生凝結的物質變化'
        ],
        answer: [2, 0, 3, 1],
        explanation: '上油／刷漆→隔絕水與空氣防鏽；未知液體→絕不嘗摸，用指示劑檢驗；溫豆漿＋白醋→酸性使豆漿凝結；不同清潔劑→分開使用、戴手套保持通風、絕不混用！'
      },
      {
        id: 'p03-sci-009',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '振動響度實驗',
        concept: '物體振動產生聲音、振動幅度與響度大小（綠豆與音叉水花實驗）',
        conceptGroup: 'sci-sound-medium',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【物體振動與聲音大小（響度）實驗紀錄表】\n四年甲班進行了兩項聲音觀察實驗：\n• 實驗甲（大鼓撒綠豆）：輕敲鼓面 → 綠豆微微跳動、鼓聲較小；用力重敲鼓面 → 綠豆跳得很高、鼓聲很大；敲響後立刻用手掌緊按鼓面 → 綠豆瞬間停住、聲音同時消失。\n• 實驗乙（音叉觸水面）：輕敲音叉後輕碰水面 → 水面濺起小小波紋；重敲音叉後輕碰水面 → 水花四處飛濺、聽到的嗡嗡聲也明顯變大。',
        prompt: '綜合實驗甲與實驗乙的觀察結果，下列哪一項科學結論「最正確」？',
        options: [
          '實驗甲中綠豆會跳起來，是因為綠豆自己聽見聲音後產生彈性，與鼓面有沒有振動無關',
          '聲音是由物體「振動」產生的；敲擊用力越大、物體振動幅度越大，聲音的響度就越大聲；只要停止振動，聲音就會立刻停止',
          '實驗乙中音叉敲得越大力，濺起的水花就會越小，代表聲音越安靜',
          '用手緊按發聲中的鼓面時，雖然綠豆停住了，但鼓聲仍然會持續響亮一分鐘以上'
        ],
        answer: 1,
        explanation: '綠豆跳動與水花飛濺都是用來「讓肉眼看不清的微小振動現形」！用力越大→振動幅度越大→綠豆跳越高、水花濺越大→聲音響度越大；手按住鼓面讓振動停止，聲音也跟著消失！'
      },
      {
        id: 'p03-sci-010',
        unit: 'U4',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '動物發聲護耳',
        concept: '蟬、蟋蟀、青蛙、鳥類發聲構造與生活噪音護耳素養複選',
        conceptGroup: 'sci-sound-light-app',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '關於自然界中「動物的發聲方式」與日常生活中的「噪音防護」，下列哪些敘述「正確」？（複選）',
        options: [
          '夏天樹上的雄蟬是靠腹部特化的發聲膜快速振動鳴叫；蟋蟀則是靠左右前翅互相摩擦振動發出聲音',
          '雄青蛙鳴叫時會鼓起「鳴囊」幫助共鳴放大聲音；鳥類則是透過體內的「鳴管」振動發出悅耳鳴聲',
          '搭乘捷運或走在車水馬龍的大馬路旁時，應該把耳機音量調到最大聲來蓋過環境噪音，這樣最保護耳朵',
          '長期暴露在高分貝噪音中會傷害聽力，因此可採取遠離噪音源、配戴耳塞或耳罩，以及在道路旁架設隔音牆等方式減少噪音傷害'
        ],
        answer: [0, 1, 3],
        explanation: '動物發聲各有絕招：蟬（腹部發聲膜）、蟋蟀（左右前翅摩擦）、青蛙（鳴囊共鳴）、鳥類（鳴管）。保護聽力切忌在吵雜環境把耳機音量越開越大，應遠離噪音源或使用耳塞、耳罩與隔音設施！'
      },
      {
        id: 'p03-sci-011',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '真空vs介質傳聲',
        concept: '固體、液體、氣體傳播聲音與太空真空無法傳聲之情境推理',
        conceptGroup: 'sci-sound-medium',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【月球漫步的聲音奇遇】\n月球表面幾乎沒有空氣，處於「真空」狀態。兩位太空人站在月球表面相距 2 公尺面對面大聲喊叫，卻完全聽不到彼此的聲音，平時只能仰賴無線電通話。但有一次無線電短暫故障，兩位太空人把彼此的頭盔外殼「緊緊貼在一起」說話，竟然聽見了微微的對話聲！',
        prompt: '運用「聲音傳播」的科學原理，為什麼兩位太空人在月球上隔空大喊聽不見，頭盔貼在一起卻能聽見聲音？',
        options: [
          '因為月球上氣溫太低，喊出來的聲音飛在半空中就結冰掉到地上了',
          '因為聲音只能透過固體傳播，在地球的空氣（氣體）和游泳池的水（液體）中都無法傳聲',
          '因為聲音必須依靠物質（固體、液體或氣體）傳播，無法在沒有空氣的「真空」中傳遞；當頭盔緊貼時，振動便能經由固體頭盔與頭盔內的空氣傳到對方的耳朵',
          '因為在真空環境中，光線和聲音兩者都完全無法傳播，所以兩人在頭盔貼在一起之前也完全看不見彼此'
        ],
        answer: 2,
        explanation: '聲音必須靠物質（固體、液體、氣體）傳播，在沒有空氣的真空中（如外太空與月球表面）完全無法傳聲（但光線可以穿過真空，所以兩人仍看得見彼此）！頭盔緊貼時，就如同「土電話的拉緊棉線」或「耳朵貼長木桌」，讓聲音透過固體頭盔順利傳遞！'
      },
      {
        id: 'p03-sci-012',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '全黑密室測驗',
        concept: '真光源與反光物體辨識（全黑密室單獨檢驗推理）',
        conceptGroup: 'sci-light-source',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【全黑密室大考驗】\n科學館打造了一間「完全遮光、沒有一絲外來光線」的全黑密室。研究員把 6 樣物品分別「單獨」放進這間全黑密室裡觀察：\n① 燃燒中的蠟燭　② 開啟電源的手電筒　③ 發亮中的螢火蟲\n④ 擦得極亮的平面鏡　⑤ 切工精美的閃亮鑽石　⑥ 交通指揮員的反光背心',
        prompt: '當每一樣物品被「單獨」放進這間完全沒有外來光線的全黑密室時，請問哪些物品能被我們的眼睛看見，原因為何？',
        options: [
          '全部 6 樣都看得見，因為鏡子、鑽石和反光背心平時亮晶晶的，自己也會發光',
          '只有 ① 蠟燭與 ② 手電筒看得見，因為生物（螢火蟲）不可能靠自己發光',
          '只有 ④ 平面鏡與 ⑥ 反光背心看得見，因為它們會在全黑環境中主動發射強光',
          '只有 ① 燃燒的蠟燭、② 開啟的手電筒與 ③ 發亮的螢火蟲看得見，因為它們屬於能自行發光的「光源」；其餘三樣（和滿月一樣）只能反射外來光線，在全黑中完全看不見'
        ],
        answer: 3,
        explanation: '判斷是不是「光源」的終極絕招就是「全黑密室測驗」！能自己發光的才是光源（太陽、燃燒的蠟燭、開啟的手電筒、發亮的螢火蟲）；平面鏡、鑽石、反光背心和夜晚的月亮都只是反射別處來的光，一旦沒有光源照射，在全黑中就會完全看不見！'
      },
      {
        id: 'p03-sci-013',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '光線影子圖解',
        concept: '光沿直線前進、影子位置方向與物體移動造成影子大小變化（附圖）',
        conceptGroup: 'sci-light-straight',
        source: '🔥 P03 高階素養＋自然補血包',
        svg: `<svg viewBox="0 0 360 185" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="0" y="0" width="360" height="185" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="180" y="18" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">光直線前進與不透明木板移動示意圖</text>
          <rect x="16" y="83" width="34" height="22" rx="4" fill="#475569"/>
          <polygon points="50,83 60,77 60,111 50,105" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/>
          <circle cx="58" cy="94" r="3.5" fill="#FEF08A"/>
          <text x="36" y="122" font-size="10" font-weight="bold" text-anchor="middle" fill="#92400E">手電筒(光源)</text>
          <polygon points="58,94 320,33 320,155" fill="#FEF9C3" fill-opacity="0.45"/>
          <line x1="58" y1="94" x2="320" y2="33" stroke="#D97706" stroke-width="1.8" stroke-dasharray="5,3"/>
          <line x1="58" y1="94" x2="320" y2="155" stroke="#D97706" stroke-width="1.8" stroke-dasharray="5,3"/>
          <rect x="131" y="76" width="8" height="36" rx="2" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="1.4"/>
          <text x="135" y="130" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#1E3A8A">位置 A</text>
          <text x="135" y="143" font-size="9.5" text-anchor="middle" fill="#475569">（近光源）</text>
          <line x1="150" y1="94" x2="222" y2="94" stroke="#DC2626" stroke-width="2"/>
          <polygon points="228,94 218,89 218,99" fill="#DC2626"/>
          <text x="188" y="87" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#DC2626">向右移動</text>
          <rect x="236" y="76" width="8" height="36" rx="2" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.6" stroke-dasharray="3,2"/>
          <text x="240" y="130" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#2563EB">位置 B</text>
          <text x="240" y="143" font-size="9.5" text-anchor="middle" fill="#475569">（近布幕）</text>
          <rect x="320" y="26" width="8" height="136" fill="#FFFFFF" stroke="#64748B" stroke-width="1.4"/>
          <rect x="321" y="33" width="6" height="122" fill="#334155"/>
          <text x="324" y="176" font-size="10" font-weight="bold" text-anchor="middle" fill="#334155">白布幕(影子)</text>
          <text x="165" y="176" font-size="9.5" text-anchor="middle" fill="#64748B">兩位置木板高度完全相同，手電筒與布幕固定不動</text>
        </svg>`,
        prompt: '仔細觀察上方示意圖！手電筒（光源）與右側白布幕都固定不動，若把不透明木板從「位置 A」向右移動到更靠近白布幕的「位置 B」，請問布幕上的影子以及光的性質會如何表現？',
        options: [
          '因為光沿直線前進，木板移到較遠離光源、較靠近布幕的「位置 B」時，擋住的光線角度變窄，布幕上的影子會【變小】，且影子依然落在與手電筒相反的一側',
          '木板移到「位置 B」時，因為離布幕更近了，布幕上的影子會變得比在位置 A 時還要【更大】',
          '只要木板本身的高度沒有改變，不論移到位置 A 或位置 B，布幕上的影子大小永遠一模一樣',
          '如果在戶外清晨陽光從東方照來，操場旗桿的影子會落在旗桿的東方（與太陽同一側）'
        ],
        answer: 0,
        explanation: '光沿直線前進，被不透明物體擋住就會在光源「相反側」形成影子（清晨太陽在東，旗桿影子在西）！口訣：「物體越靠近光源，擋光角度越寬、影子越大；越遠離光源（越靠近布幕），擋光角度越窄、影子越小」！所以從 A 移到 B，影子會明顯變小！'
      },
      {
        id: 'p03-sci-014',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '雙反射對照圖',
        concept: '平滑面鏡面反射 vs 粗糙面漫反射光路對照與生活應用（附圖）',
        conceptGroup: 'sci-light-reflect',
        source: '🔥 P03 高階素養＋自然補血包',
        svg: `<svg viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="0" y="0" width="360" height="175" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
          <rect x="10" y="10" width="164" height="140" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
          <rect x="186" y="10" width="164" height="140" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="92" y="28" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#1E3A8A">圖（一）平滑表面</text>
          <text x="268" y="28" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#9A3412">圖（二）粗糙表面</text>
          <rect x="22" y="128" width="140" height="10" fill="#CBD5E1"/>
          <line x1="22" y1="128" x2="162" y2="128" stroke="#334155" stroke-width="2.4"/>
          <line x1="28" y1="50" x2="60" y2="128" stroke="#F59E0B" stroke-width="2"/>
          <line x1="58" y1="50" x2="90" y2="128" stroke="#F59E0B" stroke-width="2"/>
          <line x1="88" y1="50" x2="120" y2="128" stroke="#F59E0B" stroke-width="2"/>
          <polygon points="48,99 41,92 49,89" fill="#F59E0B"/>
          <polygon points="78,99 71,92 79,89" fill="#F59E0B"/>
          <polygon points="108,99 101,92 109,89" fill="#F59E0B"/>
          <line x1="60" y1="128" x2="92" y2="50" stroke="#2563EB" stroke-width="2"/>
          <line x1="90" y1="128" x2="122" y2="50" stroke="#2563EB" stroke-width="2"/>
          <line x1="120" y1="128" x2="152" y2="50" stroke="#2563EB" stroke-width="2"/>
          <polygon points="92,50 85,57 93,60" fill="#2563EB"/>
          <polygon points="122,50 115,57 123,60" fill="#2563EB"/>
          <polygon points="152,50 145,57 153,60" fill="#2563EB"/>
          <polygon points="198,138 198,128 212,122 226,131 240,121 254,132 268,123 282,130 296,120 310,131 324,124 338,130 338,138" fill="#CBD5E1"/>
          <polyline points="198,128 212,122 226,131 240,121 254,132 268,123 282,130 296,120 310,131 324,124 338,130" fill="none" stroke="#334155" stroke-width="2.2"/>
          <line x1="204" y1="50" x2="234" y2="125" stroke="#F59E0B" stroke-width="2"/>
          <line x1="234" y1="50" x2="264" y2="125" stroke="#F59E0B" stroke-width="2"/>
          <line x1="264" y1="50" x2="294" y2="122" stroke="#F59E0B" stroke-width="2"/>
          <polygon points="223,97 216,90 224,87" fill="#F59E0B"/>
          <polygon points="253,97 246,90 254,87" fill="#F59E0B"/>
          <polygon points="283,95 276,88 284,85" fill="#F59E0B"/>
          <line x1="234" y1="125" x2="216" y2="52" stroke="#2563EB" stroke-width="2"/>
          <line x1="264" y1="125" x2="276" y2="48" stroke="#2563EB" stroke-width="2"/>
          <line x1="294" y1="122" x2="342" y2="74" stroke="#2563EB" stroke-width="2"/>
          <polygon points="216,52 214,61 222,59" fill="#2563EB"/>
          <polygon points="276,48 270,56 279,57" fill="#2563EB"/>
          <polygon points="342,74 333,77 339,83" fill="#2563EB"/>
          <line x1="108" y1="163" x2="132" y2="163" stroke="#F59E0B" stroke-width="2.4"/>
          <text x="137" y="167" font-size="10" font-weight="bold" fill="#92400E">平行入射光</text>
          <line x1="204" y1="163" x2="228" y2="163" stroke="#2563EB" stroke-width="2.4"/>
          <text x="233" y="167" font-size="10" font-weight="bold" fill="#1D4ED8">反射光方向</text>
        </svg>`,
        prompt: '觀察上方圖（一）與圖（二）兩種反射示意圖，將原理對應到生活現象，請問下列哪一項分析「完全正確」？',
        options: [
          '圖（一）代表粗糙表面的漫反射，所以教室黑板和投影布幕應該做成最光滑的鏡面，大家從各個座位看才不會刺眼',
          '圖（一）是平滑表面的鏡面反射，平靜無波的湖面就像圖（一）能照出清晰倒影；一旦丟入石頭激起凹凸漣漪，水面就會轉為類似圖（二）的漫反射，導致倒影碎裂模糊',
          '圖（二）代表光線全部被粗糙表面吸收消失了，所以我們在教室裡從各個角度都無法看見霧面白紙上的文字',
          '平面鏡與全新不鏽鋼亮面餐盤屬於圖（二）的漫反射；而白紙與毛巾屬於圖（一）的鏡面反射'
        ],
        answer: 1,
        explanation: '圖（一）平滑表面讓平行光整齊朝固定方向反射（鏡面反射），如平面鏡、平靜湖面可照出清晰倒影；圖（二）粗糙表面因微小凹凸把光向四面八方分散反射（漫反射），如霧面黑板、投影布幕、白紙或起漣漪的水面，所以各角度都看得見物體但不刺眼、也無法形成清晰倒影！'
      },
      {
        id: 'p03-sci-015',
        unit: 'U4',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '反射器材複選',
        concept: '潛望鏡、後照鏡、轉角反光鏡與牙醫口鏡之光線反射應用複選',
        conceptGroup: 'sci-light-reflect',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '人類善用「光的反射」原理發明了許多生活器材。下列關於潛望鏡、後照鏡、轉角反光鏡與牙醫口鏡的敘述，哪些「正確」？（複選）',
        options: [
          '簡易潛望鏡內部裝有兩片互相平行、與鏡身呈 45° 斜放的平面鏡，讓光線經過兩次反射進入眼睛，幫助看見障礙物後方的景物',
          '牙醫檢查牙齒背面用的小口鏡，以及汽機車上的後照鏡，都是運用鏡面反射光線來觀察視線死角',
          '山路或巷口轉彎處架設的大型反光鏡，能反射對向來車的光線，提醒駕駛提早注意轉彎安全',
          '潛望鏡能讓我們躲在圍牆後面看到牆外風景，是因為光線遇到圍牆時自己會轉彎繞路，跟裡面的鏡子無關'
        ],
        answer: [0, 1, 2],
        explanation: '光線只會沿直線前進，不會自己轉彎！潛望鏡靠內部兩片 45° 平行平面鏡把光「反射兩次」進眼睛；牙醫口鏡、後照鏡與轉角反光鏡也全都是運用「光的反射」幫助看見視線死角！'
      },
      {
        id: 'p03-sci-016',
        unit: 'U4',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '聲光通訊配對',
        concept: '聲音與光線在生活警示、交通安全與通訊之綜合應用配對',
        conceptGroup: 'sci-sound-light-app',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '聲音與光線是日常生活中不可或缺的警示與通訊工具。請將左邊四種生活情境與右邊最正確的「聲光應用與目的」配對：',
        matchLeft: [
          '救護車與消防車執行緊急任務時，同時鳴放高響度警笛並閃爍警示燈',
          '夜間騎乘腳踏車時，車尾裝設反光片並在車把加裝車鈴',
          '海岸邊的燈塔在夜晚射出旋轉強光，起濃霧時再搭配低沉霧笛',
          '鐵路平交道在火車通過前，響起「噹噹噹」警鈴並讓紅燈交替閃爍'
        ],
        matchRight: [
          '在能見度低的黑夜與濃霧中，結合強光光源與聲音為海上船隻指引方向、避開暗礁',
          '利用反光片反射後方來車車燈標示位置，並以清脆鈴聲提醒前方行人注意安全',
          '透過聽覺警鈴與視覺紅光雙重警示，通知用路人立刻停在柵欄外等候火車通過',
          '運用響亮警笛與醒目閃光雙重提醒，請周圍車輛與行人迅速禮讓緊急救援通道'
        ],
        answer: [3, 1, 0, 2],
        explanation: '救護消防車→雙重提醒禮讓救援通道；夜間自行車→反光片反射車燈＋車鈴提醒行人；燈塔→夜間強光與濃霧霧笛指引船隻；平交道→警鈴與閃爍紅燈提醒停等火車！'
      }
    ],
    social: [
      {
        id: 'p03-soc-001',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '跨單元長文閱讀',
        concept: '廟宇社會功能與環保轉型、老街市集演變與多元文化街道素養推理',
        conceptGroup: 'soc-belief-temple',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【從廟口市集到多元新街景——家鄉街道的時代變身】\n走進臺灣許多歷史悠久的老街，往往會在街頭或中心看見一座香火延續百年的廟宇（例如土地公廟或媽祖廟）。早年先民開墾辛苦，常在廟埕向神明祈福、交換農作消息與商討村裡事務，聚集的人潮吸引商販擺攤，逐漸形成熱鬧的市集與老街。\n隨著時代演進，現今許多廟宇推動「減香、雙手合十、以米代金或以功代金」，兼顧虔誠信仰與空氣品質；同時，在臺北北平西路等車站周邊街區，因許多東南亞新住民與移工來臺打拚生活，聚集了販售印尼薑黃飯、異國香料與日常用品的特色商店，為家鄉街景注入嶄新的多元活力。',
        prompt: '閱讀這篇社區踏查報導後，下列哪一項分析「最深刻且正確」？',
        options: [
          '現代廟宇改推減香與以米代金，代表人們已經完全不需要心靈寄託，廟宇很快就會失去凝聚社區的功能',
          '為了維持家鄉的歷史原貌，街道上只能出現早期漢人商店，新住民開設的東南亞特色商店會破壞社區和諧',
          '從早期廟宇帶動老街市集、現代廟宇推動環保祭祀轉型，到車站街區出現東南亞多元商店，皆展現了家鄉文化順應時代與尊重包容多元的生命力',
          '臺灣早期的老街全都是政府先蓋好現代化百貨商場後，才請廟宇搬進商場旁邊吸引香客'
        ],
        answer: 2,
        explanation: '早期廟宇既是信仰中心也是居民聚會交流場所，進而帶動周邊市集與老街繁榮；現代「減香、以米代金」是在保留信仰精神下響應環保；臺北北平西路等街區出現印尼與東南亞商店，則是我們認識與欣賞多元文化共融的最佳典範！'
      },
      {
        id: 'p03-soc-002',
        unit: 'U4',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '跨單元週記除錯',
        concept: '湖口／橋南老街成因、廟宇功能與二十四節氣（清明／冬至依國曆）除錯',
        conceptGroup: 'soc-calendar-lunar',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【阿傑的老街與節氣探索週記（藏有兩處錯誤！）】\n① 星期六我走訪「新竹湖口老街」，筆記裡寫著：它早年很繁榮，後來因為「河港泥沙淤積」才沒落，而且早期的廟宇只能拜拜，居民從不在廟口聚會聊天。\n② 星期天奶奶教我認識「二十四節氣」：這是先民觀察太陽運行與四季氣候變化整理出的農事指南，像是「清明節」就是依國曆節氣推算（約國曆 4 月 4 日或 5 日），而非固定農曆日期。\n③ 晚上吃湯圓時我寫道：「冬至和端午節、中秋節一樣，都是看月亮圓缺決定的固定農曆節日，而且現代科技發達，已經沒有人在過節氣相關的習俗了。」\n④ 最後我整理出心得：漢人傳統節慶（除夕、春節、端午、中秋）多依農曆安排，並搭配二十四節氣耕作；現代生活雖以國曆為主，但許多傳統節慶與節氣飲食（如冬至湯圓、清明潤餅）仍延續至今。',
        prompt: '化身社會科小偵探！請仔細逐段檢查，找出阿傑週記中敘述【錯誤】的段落？（複選）',
        options: [
          '第 ① 段（湖口老街因河港泥沙淤積沒落，且早期廟宇居民從不聚會聊天）',
          '第 ② 段（二十四節氣依太陽運行與氣候歸納，清明節依國曆節氣而非固定農曆）',
          '第 ③ 段（冬至是看月亮圓缺的固定農曆節日，且現代已無人保留節氣習俗）',
          '第 ④ 段（漢人傳統節慶多依農曆並配合節氣耕作，現代雖以國曆為主但仍延續許多習俗）'
        ],
        answer: [0, 2],
        explanation: '精準抓出兩大跨單元陷阱！① 第 ① 段錯：新竹湖口老街是因「鐵路改道」沒落（河港淤積是臺南鹽水橋南老街），且早期廟宇兼具信仰與居民聚會交流功能！② 第 ③ 段錯：「冬至」與「清明」一樣是依太陽運行的「國曆二十四節氣」（約國曆 12/21 或 12/22），不是固定農曆日期，且現代人冬至依然會吃湯圓！'
      },
      {
        id: 'p03-soc-003',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '原民曆法智慧',
        concept: '布農族板曆與打耳祭、達悟族飛魚三祭、魯凱族冬季狩獵、鄒族戰祭比較',
        conceptGroup: 'soc-festival-indigenous',
        source: '🔥 P03 高階素養＋自然補血包',
        passage: '【臺灣原住民族生態與祭典採訪卡】\n• 採訪卡甲（布農族）：以圖形符號刻畫在木板上製作「木刻畫曆（板曆）」，清楚標示整年開墾、播種與「打耳祭」等重要時程。\n• 採訪卡乙（達悟族）：在蘭嶼依飛魚洄游季節嚴格舉行「招魚祭 → 收藏祭 → 終食祭」，終食祭後便不再食用飛魚，讓海洋資源休養生息。\n• 採訪卡丙（魯凱族）：挑選「冬季」氣溫較低時進行傳統狩獵，使獵物不易腐壞而利於保存。\n• 採訪卡丁（鄒族）：透過莊嚴的「戰祭」，凝聚族群團結並祈求戰神庇佑族人平安。',
        prompt: '結合四張採訪卡與課本所學的原住民族文化，下列哪一項跨族群分析「完全正確」？',
        options: [
          '布農族的「木刻畫曆」是專門用來記錄蘭嶼捕撈飛魚的日期，與農事和打耳祭無關',
          '無論是布農族以板曆安排農事祭典、達悟族用飛魚三祭守護海洋生態，或魯凱族順應冬季低溫打獵保存食物，皆展現原住民族順應自然、與環境共生的生活智慧',
          '達悟族的飛魚三祭順序是「終食祭 → 招魚祭 → 收藏祭」，代表族人一年四季都可以無限量捕撈與食用飛魚',
          '魯凱族習慣選在最炎熱的夏天打獵保存獵物，而鄒族的戰祭則是慶祝農曆三月播種發芽的春季活動'
        ],
        answer: 1,
        explanation: '布農族木刻畫曆記錄的是農事與打耳祭等重要祭期；達悟族飛魚三祭順序是「招魚祭→收藏祭→終食祭」，終食祭後禁食飛魚以落實海洋永續；魯凱族是在「冬季」氣溫低時狩獵利於保存；農曆三月播種祭是「邵族」而非鄒族！因此「皆展現原住民族順應自然、與環境共生的生活智慧」這項最正確！'
      },
      {
        id: 'p03-soc-004',
        unit: 'U4',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '四族祭典配對',
        concept: '邵族、阿美族、賽夏族、布農族季節與祭典內涵精準配對',
        conceptGroup: 'soc-festival-indigenous',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '臺灣各原住民族在不同季節各有代表性祭典與傳統智慧。請將左邊四個原住民族與右邊最正確的「季節與文化特色」配對：',
        matchLeft: [
          '邵族',
          '阿美族',
          '賽夏族',
          '布農族'
        ],
        matchRight: [
          '舉辦莊嚴慎重的「矮靈祭」，藉祭歌與儀式表達對傳說的敬畏、懺悔與祈福',
          '每年農曆三月春季舉辦「播種祭」，祈求新的一年農作物順利發芽與豐收',
          '運用「木刻畫曆（板曆）」安排農事與祭典，並舉辦「打耳祭」傳承狩獵技藝與團結精神',
          '夏季農作收成後舉辦「豐年祭」，族人歌舞聯歡、感恩祖靈並分享豐收喜悅'
        ],
        answer: [1, 3, 0, 2],
        explanation: '精準對應四族特色：邵族→農曆三月春季播種祭；阿美族→夏季豐年祭；賽夏族→莊嚴慎重的矮靈祭；布農族→木刻畫曆（板曆）與打耳祭！'
      },
      {
        id: 'p03-soc-005',
        unit: 'U3',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '五大老街複選',
        concept: '鹿港、三峽、湖口、鹽水橋南、南屯五大老街特色與變遷跨區比較',
        conceptGroup: 'soc-oldstreet-compare',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '綜合比較臺灣五大特色老街（彰化鹿港、新北三峽、新竹湖口、臺南鹽水橋南、臺中南屯）的風貌與歷史變遷，下列哪些分析「正確」？（複選）',
        options: [
          '彰化鹿港老街昔因河港航運繁榮、鄰近天后宮，保有閩南風格紅磚斜屋頂街屋與牛舌餅；新北三峽老街則以紅磚拱廊騎樓、藍染工藝與金牛角聞名',
          '新竹湖口老街曾因「鐵路改道」一度沒落，臺南鹽水橋南老街則因「港口淤積」使商港榮景轉淡，可見交通路線與港口條件改變會深刻影響老街興衰',
          '臺中南屯老街早年以販賣犁頭、鐮刀等打鐵農具聞名，現今為了保留古早味，整條街嚴格禁止開設任何現代新商店',
          '無論是湖口與三峽轉型文化觀光、南屯呈現新舊商家並存，或是橋南保存古樸打鐵鋪，都是認識家鄉歷史變遷的重要窗口'
        ],
        answer: [0, 1, 3],
        explanation: '陷阱選項是「臺中南屯老街嚴格禁止開設現代新商店」！臺中南屯老街早年雖多打鐵農具老店，但現今展現的是「傳統老店與現代新興商店並存」的活力，並非禁止開新店！其餘三項精準歸納了五大老街特色與交通變遷的因果關係！'
      },
      {
        id: 'p03-soc-006',
        unit: 'U4',
        difficulty: 'hard',
        type: 'match',
        isTeacherChallenge: true,
        teacherTag: '跨國節慶配對',
        concept: '泰國潑水節、越南雄王節與中秋、印尼開齋節與現代國曆節日綜合辨析',
        conceptGroup: 'soc-modern-holiday',
        source: '🔥 P03 高階素養＋自然補血包',
        prompt: '現代臺灣除了多樣的國曆節日，也因多元文化交流而常見東南亞國家的傳統節慶。請將左邊四組節慶與右邊最正確的「文化內涵與分類特色」配對：',
        matchLeft: [
          '泰國「潑水節」',
          '越南「雄王節與中秋節」',
          '印尼「開齋節」',
          '臺灣現代國曆「議題倡導與各行各業節日」'
        ],
        matchRight: [
          '既有紀念開國祖先的「雄王節」，也會在農曆八月十五讓孩童提燈籠、吃月餅歡度團圓夜',
          '如 4/22 世界地球日、4/23 世界閱讀日推廣環保與閱讀，以及 5/1 勞動節、9/28 教師節向各行業致敬',
          '多在每年國曆四月舉行，人們互相潑水象徵洗去過去厄運、祝福新年平安健康',
          '穆斯林在齋戒月結束後歡慶的重要宗教節慶，家人好友相聚祈禱、互相祝賀並共享佳餚'
        ],
        answer: [2, 0, 3, 1],
        explanation: '跨國節慶一次通關：泰國潑水節（國曆 4 月潑水除厄迎新）、越南（紀念祖先雄王節＋中秋提燈籠吃月餅）、印尼開齋節（穆斯林齋戒月結束歡慶）、臺灣現代國曆節日（4/22 地球日、4/23 閱讀日屬議題倡導；5/1 勞動節、9/28 教師節屬各行各業節日）！'
      }
    ]
  }
});

window.EXAM_BOOSTER_PACKS.push({
  packId: 'P04',
  title: '考前聽力拼字＋國語閱讀＋五科視覺圖表大強化包（40 題）',
  shortTitle: 'P04 聽力圖表強化包',
  date: '2027-01-02',
  desc: '考前 9 天壓軸補強包！直擊 ESL 40 分鐘聽力大考（6 題純聽力迷你對話公告＋7 題高危未測拼字聽寫＋5 題全新閱讀與長母音）、國語 L8/L12 跨課對讀與標點修辭改錯（10 題）、以及數學／社會／自然 12 題全自包含視覺圖解 SVG！',
  items: {
english: [
      {
        id: 'p04-eng-001',
        unit: 'U5_FR_GR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '聽力公告',
        concept: '聽力短文公告理解（Friday / planet vs plane / flight）',
        conceptGroup: 'eng-listen',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'Good morning, everyone. Our school science club will meet on Friday afternoon to watch a video about a new planet. Please note that the plane model contest is next week, not this Friday.',
        prompt: '🎧 Listening Announcement: Listen carefully to the school announcement. What will the science club do on Friday afternoon?',
        options: [
          'Take a flight to visit a museum',
          'Join a plane model contest',
          'Watch a video about a new planet',
          'Ride a train to the playground'
        ],
        answer: 2,
        explanation: '廣播說明本週五（Friday）下午科學社要看新行星的影片（Watch a video about a new planet），不是搭航班（flight），也不是這週五辦飛機模型賽（plane model contest 在下週）！注意辨別 planet（行星）與 plane（飛機）的尾音！'
      },
      {
        id: 'p04-eng-002',
        unit: 'U6_PR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '聽力對話',
        concept: '聽力情境對話理解（price vs prize / present / pretty）',
        conceptGroup: 'eng-listen',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'Girl: Wow, look at this pretty backpack! What is the price? Boy: It costs five hundred dollars, and if you win our school art game, you can get one as your first prize!',
        prompt: '🎧 Listening Dialogue: Listen to the two students talking. How can the girl get the backpack without paying the price?',
        options: [
          'By asking the boy to print a free ticket',
          'By winning first prize in the school art game',
          'By bringing a birthday present to class',
          'By pressing a button on the wall'
        ],
        answer: 1,
        explanation: '對話中男生說背包價格（price）是五百元，但如果贏得學校美術比賽，就能把它當作頭獎帶回家（winning first prize in the school art game）！小心區分 price（價格，字尾 /s/）與 prize（獎品，字尾 /z/）！'
      },
      {
        id: 'p04-eng-003',
        unit: 'U4_BR_CR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '聽力對話',
        concept: '聽力情境對話理解（crowd vs crown / dress / clap）',
        conceptGroup: 'eng-listen',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'Boy: Can you see the queen on the stage? Girl: Yes! She is wearing a bright yellow dress and a gold crown. A huge crowd is standing near the stage to clap for her.',
        prompt: '🎧 Listening Dialogue: Listen carefully to the dialogue. What is the queen wearing on her head?',
        options: [
          'A white blouse',
          'A huge crowd',
          'A crazy cloud',
          'A gold crown'
        ],
        answer: 3,
        explanation: '女生說皇后穿著亮黃色洋裝（yellow dress）、頭戴金色皇冠（a gold crown），而一大群人（a huge crowd）站在舞臺旁為她鼓掌（clap）！聽力要聽清楚尾音 /n/（crown 皇冠）與 /d/（crowd 人群）！'
      },
      {
        id: 'p04-eng-004',
        unit: 'U2_FL_GL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '聽力公告',
        concept: '聽力露營廣播理解（breeze vs freeze / slippers / flashlight）',
        conceptGroup: 'eng-listen',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'Attention, campers! A cool breeze is blowing now, but tonight the mountain air will get so cold that the lake might freeze. Please keep your warm slippers inside your tent and bring a flashlight before dark.',
        prompt: '🎧 Listening Announcement: Listen carefully to the camp leader. What two things should the campers have ready for tonight?',
        options: [
          'Warm slippers inside the tent and a flashlight',
          'A glass of cold water and a wooden block',
          'A broom and a paper plate',
          'A yellow slide and a big drum'
        ],
        answer: 0,
        explanation: '營隊廣播提醒：現在雖只吹涼爽微風（cool breeze），但今晚會冷到湖水可能結冰（freeze），因此要在帳篷內放好保暖拖鞋（warm slippers）並準備手電筒（flashlight）！注意辨別 breeze（br-）與 freeze（fr-）！'
      },
      {
        id: 'p04-eng-005',
        unit: 'U7_DR_TR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '聽力公告',
        concept: '聽力比賽公告理解（track / Friday / trip 多義）',
        conceptGroup: 'eng-listen',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'Teacher: Good afternoon, class! Our running race on the school track will start at nine o\'clock on Friday. Remember to drink plenty of water and tie your shoes so you do not trip!',
        prompt: '🎧 Listening Announcement: Listen to the teacher. Where will the running race take place, and why should students tie their shoes?',
        options: [
          'On a fast train, so they can go on a field trip',
          'Under a tall tree, so their socks stay dry',
          'On the school track, so they do not trip',
          'On a snowy slope, so they can slide faster'
        ],
        answer: 2,
        explanation: '老師宣布週五（Friday）九點的跑步比賽在學校跑道（on the school track）舉行，並提醒大家綁緊鞋帶以免絆倒（so they do not trip）！同時考驗 track（跑道）vs train（火車）以及 trip 的動詞義「絆倒」！'
      },
      {
        id: 'p04-eng-006',
        unit: 'U2_FL_GL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '聽力對話',
        concept: '聽力情境對話理解（flight vs flat / climb / close / cloud）',
        conceptGroup: 'eng-listen',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'Mom: Hurry up, Mia! Our flight to Japan leaves at eight o\'clock, and our plane will climb high above the white clouds. Mia: Okay, Mom! Let me close the bedroom window and grab my small bag.',
        prompt: '🎧 Listening Dialogue: Listen carefully to Mom and Mia. What are they getting ready to do?',
        options: [
          'Fix a flat bike tire before going to the park',
          'Catch their eight o\'clock flight to Japan',
          'Climb a tall tree behind their house',
          'Clean the classroom windows together'
        ],
        answer: 1,
        explanation: '媽媽說去日本的航班（flight to Japan）八點出發，飛機（plane）會爬升（climb）到白雲上方，所以兩人正準備去趕八點的班機（Catch their eight o\'clock flight to Japan）！別把 flight（航班）誤聽成 flat（漏氣的／平坦的）！'
      },
      {
        id: 'p04-eng-007',
        unit: 'U4_BR_CR',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '聽寫高危字',
        concept: '聽力聽寫拼字（crowd 人群）',
        conceptGroup: 'eng-spell',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'crowd. A huge crowd gathered to cheer at the concert. crowd.',
        prompt: '🎧✍️ Listening Dictation: Listen carefully to the audio and spell the missing word.\nA huge ___ gathered to cheer at the concert.',
        inputMode: 'english',
        placeholder: 'Type the English word',
        answer: ['crowd'],
        explanation: '正確拼法是 c-r-o-w-d（crowd，人群），由 cr- 開頭、字尾是 /d/ 音！小心不要拼成字尾 /n/ 的 crown（皇冠）！'
      },
      {
        id: 'p04-eng-008',
        unit: 'U4_BR_CR',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '聽寫高危字',
        concept: '聽力聽寫拼字（crown 皇冠）',
        conceptGroup: 'eng-spell',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'crown. The princess wore a shiny gold crown on her head. crown.',
        prompt: '🎧✍️ Listening Dictation: Listen carefully to the audio and spell the missing word.\nThe princess wore a shiny gold ___ on her head.',
        inputMode: 'english',
        placeholder: 'Type the English word',
        answer: ['crown'],
        explanation: '正確拼法是 c-r-o-w-n（crown，皇冠），字尾是 n（/n/ 音），與 frown（皺眉）押韻！注意別和字尾 d 的 crowd（人群）混淆！'
      },
      {
        id: 'p04-eng-009',
        unit: 'U6_PR',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '聽寫高危字',
        concept: '聽力聽寫拼字（price 價格）',
        conceptGroup: 'eng-spell',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'price. Please check the price tag before you buy the book. price.',
        prompt: '🎧✍️ Listening Dictation: Listen carefully to the audio and spell the missing word.\nPlease check the ___ tag before you buy the book.',
        inputMode: 'english',
        placeholder: 'Type the English word',
        answer: ['price'],
        explanation: '正確拼法是 p-r-i-c-e（price，價格），字尾 -ce 發無聲 /s/ 音！千萬別誤拼成字尾發 /z/ 音的 prize（獎品）！'
      },
      {
        id: 'p04-eng-010',
        unit: 'U3_PL_SL',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '聽寫高危字',
        concept: '聽力聽寫拼字（slice 薄片）',
        conceptGroup: 'eng-spell',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'slice. May I have a slice of warm pizza for lunch? slice.',
        prompt: '🎧✍️ Listening Dictation: Listen carefully to the audio and spell the missing word.\nMay I have a ___ of warm pizza for lunch?',
        inputMode: 'english',
        placeholder: 'Type the English word',
        answer: ['slice'],
        explanation: '正確拼法是 s-l-i-c-e（slice，薄片／一片），字尾是 -ce 發 /s/ 音，跟 price 押韻！小心別跟字尾 -de 的 slide（溜滑梯）拼混！'
      },
      {
        id: 'p04-eng-011',
        unit: 'U3_PL_SL',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '聽寫高危字',
        concept: '聽力聽寫拼字（planet 行星）',
        conceptGroup: 'eng-spell',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'planet. Mars is a red planet far out in space. planet.',
        prompt: '🎧✍️ Listening Dictation: Listen carefully to the audio and spell the missing word.\nMars is a red ___ far out in space.',
        inputMode: 'english',
        placeholder: 'Type the English word',
        answer: ['planet'],
        explanation: '正確拼法是 p-l-a-n-e-t（planet，行星），共六個字母、兩個音節！注意不要漏寫字尾 t 拼成 plane（飛機），也別寫成 plant（植物）！'
      },
      {
        id: 'p04-eng-012',
        unit: 'U5_FR_GR',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '聽寫高危字',
        concept: '聽力聽寫拼字（freeze 結冰）',
        conceptGroup: 'eng-spell',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'freeze. When winter nights get super cold, pond water will freeze into ice. freeze.',
        prompt: '🎧✍️ Listening Dictation: Listen carefully to the audio and spell the missing word.\nWhen winter nights get super cold, pond water will ___ into ice.',
        inputMode: 'english',
        placeholder: 'Type the English word',
        answer: ['freeze'],
        explanation: '正確拼法是 f-r-e-e-z-e（freeze，結冰／冷凍），雙寫 ee 後接 ze（字尾 e 不發音），與 breeze（微風）完美押韻！'
      },
      {
        id: 'p04-eng-013',
        unit: 'U5_FR_GR',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '聽寫高危字',
        concept: '聽力聽寫拼字（frown 皺眉）',
        conceptGroup: 'eng-spell',
        source: '🔥 P04 考前聽力圖表終極強化包',
        audioText: 'frown. Ben had a frown on his face when he dropped his ice cream. frown.',
        prompt: '🎧✍️ Listening Dictation: Listen carefully to the audio and spell the missing word.\nBen had a ___ on his face when he dropped his ice cream.',
        inputMode: 'english',
        placeholder: 'Type the English word',
        answer: ['frown'],
        explanation: '正確拼法是 f-r-o-w-n（frown，皺眉），由 fr- 開頭接 -own（/aʊn/ 音），和 crown（皇冠）押韻！'
      },
      {
        id: 'p04-eng-014',
        unit: 'U6_PR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '英文閱讀素養',
        concept: '英文短文細節理解（校園藝展・pr / br / cr 詞彙）',
        conceptGroup: 'eng-reading',
        source: '🔥 P04 考前聽力圖表終極強化包',
        passage: '【The School Art Fair】\nAfter a quick breakfast, Leo packed his paint brush and went to the school art fair. He and his class crew set up a table in the cool morning breeze. Leo wanted to draw a brave king wearing a gold crown, and his sister Mia helped him print pretty paper signs.\n\nSoon, a big crowd came to look at their paintings. One visitor asked for the price of Leo\'s picture, because she wanted to buy it as a birthday present for her son. Leo gave a big grin and said the painting was free! At the end of the day, the judges gave Leo\'s crew first prize for kindness and teamwork. Their parents felt very proud of them.',
        prompt: 'Read "The School Art Fair". Why did a visitor ask Leo for the price of his painting?',
        options: [
          'She wanted to win a gold crown from the judges.',
          'She needed to buy a paint brush and breakfast.',
          'She wanted to buy the painting as a birthday present for her son.',
          'She wanted Leo to print pretty signs for her shop.'
        ],
        answer: 2,
        explanation: '短文第二段明寫："One visitor asked for the price of Leo\'s picture, because she wanted to buy it as a birthday present for her son."（訪客詢問價格 price，是想買下這幅畫當成兒子的生日禮物 birthday present）！'
      },
      {
        id: 'p04-eng-015',
        unit: 'U4_BR_CR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '英文閱讀查證',
        concept: '英文短文是非查證（校園藝展・br / cr / pr 詞彙）',
        conceptGroup: 'eng-reading',
        source: '🔥 P04 考前聽力圖表終極強化包',
        passage: '【The School Art Fair】\nAfter a quick breakfast, Leo packed his paint brush and went to the school art fair. He and his class crew set up a table in the cool morning breeze. Leo wanted to draw a brave king wearing a gold crown, and his sister Mia helped him print pretty paper signs.\n\nSoon, a big crowd came to look at their paintings. One visitor asked for the price of Leo\'s picture, because she wanted to buy it as a birthday present for her son. Leo gave a big grin and said the painting was free! At the end of the day, the judges gave Leo\'s crew first prize for kindness and teamwork. Their parents felt very proud of them.',
        prompt: 'Read "The School Art Fair". Which statement about the story is TRUE?',
        options: [
          'Leo had a big frown because nobody in the crowd looked at his painting.',
          'Leo gave the painting away for free, and his crew won first prize for kindness and teamwork.',
          'Leo drew a crazy clown sweeping the floor with a broom.',
          'The visitor refused to cross the playground because the breeze was too cold.'
        ],
        answer: 1,
        explanation: '短文寫到一大群人（a big crowd）來欣賞畫作，Leo 露齒大笑（gave a big grin）並免費（free）贈送畫作，最後評審頒給 Leo 的團隊（crew）善良與合作頭獎（first prize），父母也感到非常自豪（proud）！'
      },
      {
        id: 'p04-eng-016',
        unit: 'U7_DR_TR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '英文閱讀素養',
        concept: '英文短文時間對比推理（公園鼓隊遊行・dr / tr 詞彙）',
        conceptGroup: 'eng-reading',
        source: '🔥 P04 考前聽力圖表終極強化包',
        passage: '【Drum Parade on the Park Track】\nEvery autumn, Hana\'s uncle used to drive her family to the city park, but this year they took the fast train to beat the traffic. Hana wore her bright red dress and carried a small drum for the school parade on the park track.\n\nBefore the parade began, Hana sat under a tall shade tree to drink cold water. She was careful not to drop water on her dress, and she used a towel to dry her hands. When the leader told the brave musicians to cross the starting line, the crowd began to clap and cheer. Hana did not trip even once! Playing her drum in front of so many people made her biggest dream come true, and she felt proud of herself.',
        prompt: 'Read "Drum Parade on the Park Track". How did Hana\'s family travel to the city park THIS year?',
        options: [
          'Her uncle drove them in his car.',
          'They took a flight on a silver plane.',
          'They walked slowly down a snowy slope.',
          'They took the fast train to avoid traffic.'
        ],
        answer: 3,
        explanation: '小心時間陷阱！第一段寫著："Hana\'s uncle used to drive her family... but this year they took the fast train to beat the traffic."（以前叔叔會開車 drive，但「今年」他們改搭快速火車 fast train 避開塞車！）'
      },
      {
        id: 'p04-eng-017',
        unit: 'U7_DR_TR',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '英文閱讀查證',
        concept: '英文短文行動細節推論（公園鼓隊遊行・dr / tr 詞彙）',
        conceptGroup: 'eng-reading',
        source: '🔥 P04 考前聽力圖表終極強化包',
        passage: '【Drum Parade on the Park Track】\nEvery autumn, Hana\'s uncle used to drive her family to the city park, but this year they took the fast train to beat the traffic. Hana wore her bright red dress and carried a small drum for the school parade on the park track.\n\nBefore the parade began, Hana sat under a tall shade tree to drink cold water. She was careful not to drop water on her dress, and she used a towel to dry her hands. When the leader told the brave musicians to cross the starting line, the crowd began to clap and cheer. Hana did not trip even once! Playing her drum in front of so many people made her biggest dream come true, and she felt proud of herself.',
        prompt: 'Read "Drum Parade on the Park Track". What did Hana do under the tall shade tree before the parade started?',
        options: [
          'She drank cold water and used a towel to dry her hands.',
          'She dropped her drum and broke it on the running track.',
          'She tripped over a tree root and got her red dress wet.',
          'She pressed a red button to stop the parade music.'
        ],
        answer: 0,
        explanation: '第二段清楚交代："Hana sat under a tall shade tree to drink cold water... and she used a towel to dry her hands."（她在樹蔭下喝冷水、用毛巾擦乾雙手，小心沒滴水 drop 到洋裝上，遊行中也完全沒有絆倒 trip）！'
      },
      {
        id: 'p04-eng-018',
        unit: 'U1_BL_CL',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '長母音辨音',
        concept: '長母音 o（/oʊ/：ow / oa / o_e）vs /aʊ/ 辨音多選',
        conceptGroup: 'eng-blend',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: 'Phonics Challenge: Which words below have the LONG "o" vowel sound (/oʊ/, like in "go")?（複選）',
        options: [
          'crowd',
          'blow',
          'float',
          'frown',
          'slope',
          'globe'
        ],
        answer: [1, 2, 4, 5],
        explanation: '發長母音 /oʊ/（像 go）的單字是：blow（ow 發 /oʊ/）、float（oa 發 /oʊ/）、slope（o_e 發 /oʊ/）、globe（o_e 發 /oʊ/）！陷阱字是 crowd（/kraʊd/）和 frown（/fraʊn/），這兩個字的 ow 發 /aʊ/（像 cow），不是長母音 /oʊ/！'
      }
    ],
    chinese: [
      {
        id: 'p04-ch-001',
        unit: 'L7',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '短文改三錯',
        concept: 'L7–L8 語境短文改錯字（嘗／溼／惱）',
        conceptGroup: 'ch-typo',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: '請找出下方短文中的「三個錯別字」，並依序輸入【三個正確的國字】（中間不需空格）：\n「烘焙坊剛烤好的手工麵包香氣四溢，老闆熱情邀請大家免費品常，讓在騎樓躲雨、全身淋詩的弟弟頓時忘記煩腦，露出了燦爛的笑容。」',
        placeholder: '輸入三個正確國字',
        answer: [
          '嘗溼惱', '嘗 溼 惱', '嘗、溼、惱',
          '嘗濕惱', '嘗 濕 惱', '嘗、濕、惱',
          '嚐溼惱', '嚐 溼 惱', '嚐、溼、惱',
          '嚐濕惱', '嚐 濕 惱', '嚐、濕、惱'
        ],
        explanation: '三個錯別字依序為：①「品常」→「品嘗」（教育部正字為「嘗」，異體字「嚐」亦可）；②「淋詩」→「淋溼」（水部，教育部正字為「溼」，「濕」亦可）；③「煩腦」→「煩惱」（心部，與心裡困擾有關，非「頭腦」的「腦」）！'
      },
      {
        id: 'p04-ch-002',
        unit: 'L10',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '短文改三錯',
        concept: 'L10–L11 海洋語境短文改錯字（繽／汙／纏）',
        conceptGroup: 'ch-typo',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: '請找出下方短文中的「三個錯別字」，並依序輸入【三個正確的國字】（中間不需空格）：\n「色彩濱紛的珊瑚礁是魚群安穩棲息的家園，然而嚴重的塑膠烏染卻讓許多海龜與海豚被繩子蟬住，生態危機令人擔憂。」',
        placeholder: '輸入三個正確國字',
        answer: [
          '繽汙纏', '繽 汙 纏', '繽、汙、纏',
          '繽污纏', '繽 污 纏', '繽、污、纏'
        ],
        explanation: '三個錯別字依序為：①「濱紛」→「繽紛」（糸部，形容繁盛多彩，不是水部「海濱」）；②「烏染」→「汙染」（水部，教育部正字為「汙」，常見字「污」亦可）；③「蟬住」→「纏住」（糸部，指繩線纏繞牽絆，不是虫部「蟬」）！'
      },
      {
        id: 'p04-ch-003',
        unit: 'L12',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '短文改三錯',
        concept: 'L12 語境短文改錯字與正音延伸（脣／禁／擇）',
        conceptGroup: 'ch-typo',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: '請找出下方短文中的「三個錯別字」，並依序輸入【三個正確的國字】（中間不需空格）：\n「在這場寧靜的海洋音樂會裡，魚兒輕張嘴晨唱出快樂與友愛的心聲，讓聽見這段旋律的我們情不自進跟著舞動，也決定選澤用實際行動愛護大海，做個有教養的人。」',
        placeholder: '輸入三個正確國字',
        answer: [
          '脣禁擇', '脣 禁 擇', '脣、禁、擇',
          '唇禁擇', '唇 禁 擇', '唇、禁、擇'
        ],
        explanation: '三個錯別字依序為：①「嘴晨」→「嘴脣」（教育部正字為肉部「脣」，口部「唇」亦可）；②「情不自進」→「情不自禁」（示部，依臺灣教育部標準讀 ㄐㄧㄣ，表忍不住）；③「選澤」→「選擇」（手部「擇」表挑選，非水部「沼澤」）！'
      },
      {
        id: 'p04-ch-004',
        unit: 'L11',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '四大修辭辨析',
        concept: '譬喻、擬人、反諷（L11）與排比修辭綜合判別',
        conceptGroup: 'ch-rhetoric-1',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: '分辨「譬喻、擬人、反諷（倒反）、排比」四種修辭是期末國語必考重點！請仔細閱讀下列四組海洋例句與修辭判斷，請問哪一組【完全正確】？',
        options: [
          '「色彩繽紛的珊瑚礁，就像是海底最熱鬧的熱帶雨林。」→ 運用了【擬人】修辭',
          '「小魚兒張開嘴巴，開心地在深海裡舉辦一場寧靜的音樂會。」→ 運用了【反諷】修辭',
          '「人類真是大方，不斷送給海龜和海鳥數不清的塑膠袋當『豪華美食』。」→ 運用了【反諷（倒反）】修辭',
          '「守護大海需要你多帶一個環保袋，需要他少用一根塑膠吸管，也需要我隨手撿起沙灘上的垃圾。」→ 運用了【譬喻】修辭'
        ],
        answer: 2,
        explanation: '四大修辭一次抓準！①「人類真是大方……塑膠袋當『豪華美食』」故意正話反說來批判海洋垃圾，屬於《美食島》學過的【反諷（倒反）】修辭（完全正確！）。②「珊瑚礁就像是熱帶雨林」有喻詞「就像」，屬於【譬喻】。③「小魚兒開心地舉辦音樂會」賦予魚兒人類情感與舉動，屬於【擬人】。④ 連續三個結構相似的「需要……」，屬於增強語氣的【排比】！'
      },
      {
        id: 'p04-ch-005',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '標點多選偵錯',
        concept: '冒號、引號、頓號、分號、刪節號與書名號綜合正誤判別',
        conceptGroup: 'ch-punctuation',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: '標點符號偵錯大考驗！請逐句檢查下列句子的冒號、引號、頓號、分號、刪節號與書名號，請問哪些句子的標點符號【全部使用正確】？（複選）',
        options: [
          '讀完《海中的熱帶雨林》後，老師叮嚀大家：「去海邊玩水時，要愛護珊瑚礁、海龜、海豚……千萬不要留下任何塑膠垃圾。」',
          '媽媽溫柔地提醒我：「出門前記得帶水壺；雨傘；手帕，放學路上也要小心安全。」',
          '面對挫折時，灰心的人只看見眼前的失敗；勇敢的人卻能把失敗當成養分，一步步走向成功。',
          '今天國語課我們朗讀了「平凡的大俠」這篇課文：裡面那位借傘的大姐姐真令人佩服。'
        ],
        answer: [0, 2],
        explanation: '精準找出兩處標點錯誤！①「記得帶水壺；雨傘；手帕」錯在將並列簡短名詞用了分號，正確應改為頓號「、」（分號是用來隔開「灰心的人……；勇敢的人……」這種並列的兩個分句）。②「朗讀了『平凡的大俠』這篇課文：裡面……」有雙重錯誤：課文篇名應用書名號《平凡的大俠》，且後面只是語氣停頓，應改用逗號而非冒號。其餘「《海中的熱帶雨林》……老師叮嚀大家：『……珊瑚礁、海龜、海豚……』」與「灰心的人……；勇敢的人……」標點全部正確！'
      },
      {
        id: 'p04-ch-006',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '標點挑錯',
        concept: '冒號、引號、分號、刪節號與書名號用法挑錯',
        conceptGroup: 'ch-punctuation',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: '下列四個句子分別運用了冒號、引號、頓號、分號、刪節號與書名號，請問哪一個句子的標點符號使用【有誤】？',
        options: [
          '國王對四位王子語重心長地說：「一根箭容易折斷，一把箭卻很難折斷，你們一定要團結合作。」',
          '這本《海洋生態大百科》介紹了珊瑚、海藻、海豚、海龜……讓我看得目不轉睛。',
          '晴朗時，海面閃耀著迷人的藍綠色光芒；起霧時，海面則蒙上一層神祕的灰白薄霧。',
          '松鼠先生站在烤爐前笑著說；「失敗並不可怕，它其實是邁向成功的必要調味！」'
        ],
        answer: 3,
        explanation: '「松鼠先生站在烤爐前笑著說；『失敗並不可怕……』」這句標點有誤！引出人物直接說的話（「笑著說」之後）必須使用【冒號（：）】，不可誤用【分號（；）】！其餘「國王……語重心長地說：『……』」、「《海洋生態大百科》……珊瑚、海藻、海豚、海龜……」以及「晴朗時……；起霧時……」標點符號皆完全正確。'
      },
      {
        id: 'p04-ch-007',
        unit: 'L8',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: 'L8心境推理',
        concept: 'L8《平凡的大俠》人物行動意涵與心境轉折深度推理',
        conceptGroup: 'ch-L8-content',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: '在《平凡的大俠》一課中，放學遇上傾盆大雨卻沒帶傘的作者，正躲在騎樓下焦急等待時，遇見了一位素昧平生的大姐姐伸出援手。關於作者的心境轉折與大姐姐的行為意涵，下列哪一項推論【最深刻且正確】？',
        options: [
          '作者起初躲在騎樓下覺得雨景十分浪漫，並不擔心淋溼或回不了家',
          '作者從原本沒聽媽媽叮嚀帶傘的懊惱焦急，轉為收到陌生大姐姐主動借傘後的驚訝與深深感動，並體會到在生活中熱心助人的普通人就是「平凡的大俠」',
          '大姐姐願意借傘是因為認識作者的媽媽，而且要求作者隔天一定要買一把新傘歸還',
          '課文把大姐姐稱為「大俠」，主要是因為她會高超的武功，能空手打退路上的壞人'
        ],
        answer: 1,
        explanation: '《平凡的大俠》透過「忘記聽媽媽叮嚀帶傘 → 大雨困在騎樓下懊惱無助 → 素昧平生的大姐姐不求回報主動借傘 → 滿懷驚訝與感動」的心境轉折，點出「大俠」不一定要身懷武功，只要古道熱腸、在別人需要時溫暖相助，就是最令人敬佩的「平凡的大俠」！'
      },
      {
        id: 'p04-ch-008',
        unit: 'L8',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: 'L8動作情緒',
        concept: 'L8延伸閱讀：由人物細微動作與神情推論內心情緒變化',
        conceptGroup: 'ch-L8-content',
        source: '🔥 P04 考前聽力圖表終極強化包',
        passage: '【公車上的無聲默契】\n下著毛毛細雨的傍晚，公車裡擠滿了剛下班、剛放學的乘客。我靠在車門旁，看見一位提著兩大袋青菜的老奶奶搖搖晃晃地走上車。她緊抓著扶手，眉頭微微皺起，眼神在走道上來回張望了一圈，卻又輕輕嘆了口氣，慢慢低下頭站穩腳步。\n就在這時，坐在博愛座旁的國中生哥哥沒有大聲吆喝，只是默默合起書本、站起身，順手輕輕托了一下老奶奶的手肘，朝空出來的座位微微點頭微笑。老奶奶緊繃的眉頭頓時舒展開來，連聲道謝；我也忽然明白，原來真正的溫暖不必敲鑼打鼓，往往就藏在一個體貼的眼神與動作裡。',
        prompt: '細讀〈公車上的無聲默契〉中人物的動作與神情描寫，下列哪一項情緒與主旨推理【最準確】？',
        options: [
          '老奶奶「張望了一圈又輕輕嘆氣、低下頭」，流露出她提重物站立吃力、卻不好意思開口要求讓座的無奈；後來「眉頭頓時舒展開來」，則展現被溫柔體貼後的安心與感激',
          '老奶奶「緊抓著扶手、眉頭微皺」，是因為她討厭搭公車，對車上所有乘客都非常生氣',
          '國中生哥哥「沒有大聲吆喝、默默站起身」，是因為他發現自己坐過站，急著想立刻下車',
          '這篇短文與《平凡的大俠》一樣，都在強調幫助別人時必須大聲宣揚，才會受到大家稱讚'
        ],
        answer: 0,
        explanation: '高階閱讀要會從人物細微動作讀出未明說的心情！老奶奶「眼神張望又輕嘆低頭」展現出站立吃力卻不想打擾他人的無奈與體貼；國中生哥哥「默默起身、輕托手肘、點頭微笑」則與《平凡的大俠》相呼應——真正的善意不張揚，卻能讓他人眉頭舒展、倍感溫暖！'
      },
      {
        id: 'p04-ch-009',
        unit: 'L12',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '三課跨文體',
        concept: '跨文本比較：L10說明文 vs L11反諷詩 vs L12記敘抒情寫作手法',
        conceptGroup: 'ch-L12-content',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: '翰林四上第四單元收錄了三篇都以「海洋」為主題的課文：第 10 課《海中的熱帶雨林》、第 11 課《美食島》與第 12 課《寧靜的音樂會》。若從「文體特色與寫作手法」跨課比較，下列哪一項分析【完全正確】？',
        options: [
          '三課全都採用客觀條列數據的「說明文」寫法，完全沒有使用比喻、擬人或反諷等修辭技巧',
          '《海中的熱帶雨林》主要運用反諷手法嘲笑珊瑚長得像樹枝；《美食島》則是在詳細介紹海島觀光小吃',
          '《寧靜的音樂會》描寫魚兒因為海洋汙染而唱出悲傷哭泣的歌聲，作者最後難過得一句話都沒回應',
          '《海中的熱帶雨林》屬說明文，客觀介紹珊瑚礁生態與白化危機；《美食島》藉反諷詩法凸顯海洋垃圾對生物的威脅；《寧靜的音樂會》則以溫柔記敘抒情描繪海底樂聲，呼籲人們做個尊重海洋的有教養之人'
        ],
        answer: 3,
        explanation: '三課同寫「海洋」，表現方式卻各具特色！① L10《海中的熱帶雨林》是「說明文」，科普介紹珊瑚（動物）與白化危機；② L11《美食島》是「反諷詩」，反將致命海洋垃圾稱作美食島，批判汙染；③ L12《寧靜的音樂會》以「記敘抒情」筆調寫魚兒唱出快樂與友愛的心聲（並無悲傷！）、作者以唱歌跳舞回應，溫柔提醒大家做個有教養、尊重海洋的人！'
      },
      {
        id: 'p04-ch-010',
        unit: 'L_ALL',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '海洋三課統整',
        concept: '跨文本深層比較：L10說明文、L11反諷詩與L12記敘抒情主旨遞進',
        conceptGroup: 'ch-L10-content',
        source: '🔥 P04 考前聽力圖表終極強化包',
        prompt: '綜合比較第 10 課《海中的熱帶雨林》、第 11 課《美食島》與第 12 課《寧靜的音樂會》三篇海洋課文的寫作目的與編排脈絡，下列哪些分析【正確】？（複選）',
        options: [
          '《海中的熱帶雨林》先幫讀者建立「珊瑚是動物、珊瑚礁是許多海洋生物重要棲地」的科學知識，讓讀者理解保護海洋為何刻不容緩',
          '《美食島》與《寧靜的音樂會》雖風格一剛一柔——前者用沉痛反諷揭露繩子與塑膠垃圾的危害，後者以溫暖抒情描繪人與魚兒的美好互動——但最終都引導讀者珍惜海洋生態',
          '只有《海中的熱帶雨林》提到人類應愛護海洋，《美食島》與《寧靜的音樂會》純粹是在寫奇幻童話，與環境保育無關',
          '三課編排在一起構成了「認識生態知識（說明文）→ 反思汙染危機（反諷詩）→ 培養尊重與同理心（記敘抒情）」的層層遞進'
        ],
        answer: [0, 1, 3],
        explanation: '「《美食島》與《寧靜的音樂會》純粹是在寫奇幻童話，與環境保育無關」這項敘述錯誤！這三課其實緊密串聯成完整的海洋素養三部曲：先以說明文《海中的熱帶雨林》認識珊瑚（動物）與生態價值，再以反諷詩《美食島》直視繩子與塑膠垃圾對海豚、海龜與海鳥的傷害，最後以記敘抒情的《寧靜的音樂會》喚起人們對海洋生命的溫柔同理與教養，三課皆緊扣守護海洋的核心主旨！'
      }
    ],
math: [
      {
        id: 'p04-math-001',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '圖解紙條重疊',
        concept: '紙條重疊黏貼圖解求總長（帶分數加法與借位減法）',
        conceptGroup: 'math-u9-frac-sub',
        mathGeneratorKey: 'u9-paper-overlap',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="176" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="20" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">彩色紙條重疊黏貼示意圖（求總長）</text>
          <line x1="30" y1="45" x2="236" y2="45" stroke="#1D4ED8" stroke-width="1.6"/>
          <line x1="30" y1="40" x2="30" y2="50" stroke="#1D4ED8" stroke-width="1.6"/>
          <line x1="236" y1="40" x2="236" y2="50" stroke="#1D4ED8" stroke-width="1.6"/>
          <text x="133" y="38" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">藍紙條 4又2/9 公分</text>
          <rect x="30" y="54" width="206" height="26" rx="3" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
          <text x="110" y="71" font-size="11" font-weight="bold" text-anchor="middle" fill="#1E3A8A">藍紙條</text>
          <rect x="192" y="80" width="178" height="26" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
          <text x="304" y="97" font-size="11" font-weight="bold" text-anchor="middle" fill="#92400E">橘紙條</text>
          <rect x="192" y="54" width="44" height="52" fill="#C084FC" fill-opacity="0.32" stroke="#7C3AED" stroke-width="1.8" stroke-dasharray="4,2"/>
          <line x1="192" y1="88" x2="226" y2="54" stroke="#7C3AED" stroke-width="1.2" stroke-opacity="0.5"/>
          <line x1="202" y1="106" x2="236" y2="72" stroke="#7C3AED" stroke-width="1.2" stroke-opacity="0.5"/>
          <rect x="46" y="87" width="106" height="22" rx="5" fill="#F3E8FF" stroke="#7C3AED" stroke-width="1.4"/>
          <text x="99" y="102" font-size="11" font-weight="bold" text-anchor="middle" fill="#6D28D9">重疊 7/9 公分</text>
          <line x1="152" y1="98" x2="188" y2="95" stroke="#7C3AED" stroke-width="1.6"/>
          <polygon points="191,95 183,91 184,99" fill="#7C3AED"/>
          <line x1="192" y1="116" x2="370" y2="116" stroke="#B45309" stroke-width="1.6"/>
          <line x1="192" y1="111" x2="192" y2="121" stroke="#B45309" stroke-width="1.6"/>
          <line x1="370" y1="111" x2="370" y2="121" stroke="#B45309" stroke-width="1.6"/>
          <text x="281" y="131" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#B45309">橘紙條 3又1/9 公分</text>
          <line x1="30" y1="82" x2="30" y2="146" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3,3"/>
          <line x1="370" y1="108" x2="370" y2="146" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3,3"/>
          <line x1="30" y1="150" x2="370" y2="150" stroke="#DC2626" stroke-width="2"/>
          <line x1="30" y1="144" x2="30" y2="156" stroke="#DC2626" stroke-width="2"/>
          <line x1="370" y1="144" x2="370" y2="156" stroke="#DC2626" stroke-width="2"/>
          <text x="200" y="168" font-size="12" font-weight="bold" text-anchor="middle" fill="#DC2626">黏貼後總長 ＝ ？ 公分</text>
        </svg>`,
        prompt: '如圖所示，把長 4又2/9 公分的藍色紙條與長 3又1/9 公分的橘色紙條重疊黏貼在一起，中間重疊的部分長 7/9 公分。請問黏貼完成後的紙條「總長」是多少公分？（請寫成帶分數）',
        inputMode: 'fraction',
        placeholder: '輸入帶分數（整數又分子/分母）',
        answer: ['6又5/9', '6 5/9'],
        explanation: '重疊黏貼口訣：「兩張紙條相加 － 重疊 1 次」！① 先把兩張紙條相加：4又2/9 ＋ 3又1/9 ＝ 7又3/9（公分）。② 扣掉重疊部分 7/9 公分，因為 3/9 不夠減 7/9，必須向整數借 1（把 1 換成 9/9）：7又3/9 － 7/9 ＝ 6又12/9 － 7/9 ＝ 6又5/9（公分）！（驗算：38/9 ＋ 28/9 － 7/9 ＝ 59/9 ＝ 6又5/9）'
      },
      {
        id: 'p04-math-002',
        unit: 'U9',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '圖解反推重疊',
        concept: '紙條重疊黏貼圖解已知總長反推重疊長度（帶分數借位減法）',
        conceptGroup: 'math-u9-frac-sub',
        mathGeneratorKey: 'u9-paper-overlap',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="176" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="20" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">彩色紙條重疊黏貼示意圖（反推重疊長）</text>
          <line x1="30" y1="45" x2="242" y2="45" stroke="#15803D" stroke-width="1.6"/>
          <line x1="30" y1="40" x2="30" y2="50" stroke="#15803D" stroke-width="1.6"/>
          <line x1="242" y1="40" x2="242" y2="50" stroke="#15803D" stroke-width="1.6"/>
          <text x="136" y="38" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#15803D">綠紙條 5又3/11 公分</text>
          <rect x="30" y="54" width="212" height="26" rx="3" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
          <text x="114" y="71" font-size="11" font-weight="bold" text-anchor="middle" fill="#166534">綠紙條</text>
          <rect x="196" y="80" width="174" height="26" rx="3" fill="#FFE4E6" stroke="#E11D48" stroke-width="2"/>
          <text x="306" y="97" font-size="11" font-weight="bold" text-anchor="middle" fill="#9F1239">紅紙條</text>
          <rect x="196" y="54" width="46" height="52" fill="#FCA5A5" fill-opacity="0.38" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/>
          <line x1="196" y1="88" x2="230" y2="54" stroke="#DC2626" stroke-width="1.2" stroke-opacity="0.5"/>
          <line x1="208" y1="106" x2="242" y2="72" stroke="#DC2626" stroke-width="1.2" stroke-opacity="0.5"/>
          <rect x="44" y="87" width="112" height="22" rx="5" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
          <text x="100" y="102" font-size="11" font-weight="bold" text-anchor="middle" fill="#DC2626">重疊 ＝ ？ 公分</text>
          <line x1="156" y1="98" x2="192" y2="95" stroke="#DC2626" stroke-width="1.6"/>
          <polygon points="195,95 187,91 188,99" fill="#DC2626"/>
          <line x1="196" y1="116" x2="370" y2="116" stroke="#BE123C" stroke-width="1.6"/>
          <line x1="196" y1="111" x2="196" y2="121" stroke="#BE123C" stroke-width="1.6"/>
          <line x1="370" y1="111" x2="370" y2="121" stroke="#BE123C" stroke-width="1.6"/>
          <text x="283" y="131" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#BE123C">紅紙條 3又2/11 公分</text>
          <line x1="30" y1="82" x2="30" y2="146" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3,3"/>
          <line x1="370" y1="108" x2="370" y2="146" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3,3"/>
          <line x1="30" y1="150" x2="370" y2="150" stroke="#0F172A" stroke-width="2"/>
          <line x1="30" y1="144" x2="30" y2="156" stroke="#0F172A" stroke-width="2"/>
          <line x1="370" y1="144" x2="370" y2="156" stroke="#0F172A" stroke-width="2"/>
          <text x="200" y="168" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">黏貼後總長 7又8/11 公分</text>
        </svg>`,
        prompt: '看圖反推！把長 5又3/11 公分的綠色紙條和長 3又2/11 公分的紅色紙條重疊黏貼後，量出黏貼後的總長為 7又8/11 公分。請問中間「重疊的部分」長多少公分？（請寫成分數）',
        inputMode: 'fraction',
        placeholder: '輸入分數（分子/分母）',
        answer: ['8/11'],
        explanation: '反推重疊長度口訣：「沒重疊原本總長 － 黏貼後實際總長」！① 先算原本兩張總長：5又3/11 ＋ 3又2/11 ＝ 8又5/11（公分）。② 變短的部分就是重疊長度，因 5/11 不夠減 8/11，須向整數借 1（換成 11/11）：8又5/11 － 7又8/11 ＝ 7又16/11 － 7又8/11 ＝ 8/11（公分）！（驗算：7又8/11 ＋ 8/11 ＝ 7又16/11 ＝ 8又5/11）'
      },
      {
        id: 'p04-math-003',
        unit: 'U7',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '量杯補0減法',
        concept: '一位小數與二位小數量杯圖解補0對齊借位減法',
        conceptGroup: 'math-u7-decimal-calc',
        mathGeneratorKey: 'u7-decimal-sub',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 195" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="191" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="20" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">甲、乙兩量杯裝水量對照圖（單位：公升）</text>
          <rect x="64" y="42" width="84" height="123" rx="4" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
          <rect x="66" y="69" width="80" height="94" fill="#93C5FD" fill-opacity="0.78"/>
          <line x1="66" y1="69" x2="146" y2="69" stroke="#1D4ED8" stroke-width="2"/>
          <line x1="64" y1="45" x2="76" y2="45" stroke="#475569" stroke-width="1.4"/>
          <line x1="64" y1="65" x2="72" y2="65" stroke="#64748B" stroke-width="1.2"/>
          <line x1="64" y1="85" x2="76" y2="85" stroke="#475569" stroke-width="1.4"/>
          <line x1="64" y1="105" x2="72" y2="105" stroke="#64748B" stroke-width="1.2"/>
          <line x1="64" y1="125" x2="76" y2="125" stroke="#475569" stroke-width="1.4"/>
          <line x1="64" y1="145" x2="72" y2="145" stroke="#64748B" stroke-width="1.2"/>
          <text x="58" y="49" font-size="10" text-anchor="end" fill="#334155">3.0</text>
          <text x="58" y="89" font-size="10" text-anchor="end" fill="#334155">2.0</text>
          <text x="58" y="129" font-size="10" text-anchor="end" fill="#334155">1.0</text>
          <text x="58" y="167" font-size="10" text-anchor="end" fill="#334155">0</text>
          <rect x="74" y="46" width="64" height="19" rx="4" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.2"/>
          <text x="106" y="59" font-size="11" font-weight="bold" text-anchor="middle" fill="#1D4ED8">2.4 公升</text>
          <text x="106" y="182" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#1E3A8A">甲量杯</text>
          <rect x="252" y="42" width="84" height="123" rx="4" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
          <rect x="254" y="98" width="80" height="65" fill="#6EE7B7" fill-opacity="0.8"/>
          <line x1="254" y1="98" x2="334" y2="98" stroke="#047857" stroke-width="2"/>
          <line x1="324" y1="45" x2="336" y2="45" stroke="#475569" stroke-width="1.4"/>
          <line x1="328" y1="65" x2="336" y2="65" stroke="#64748B" stroke-width="1.2"/>
          <line x1="324" y1="85" x2="336" y2="85" stroke="#475569" stroke-width="1.4"/>
          <line x1="328" y1="105" x2="336" y2="105" stroke="#64748B" stroke-width="1.2"/>
          <line x1="324" y1="125" x2="336" y2="125" stroke="#475569" stroke-width="1.4"/>
          <line x1="328" y1="145" x2="336" y2="145" stroke="#64748B" stroke-width="1.2"/>
          <text x="342" y="49" font-size="10" fill="#334155">3.0</text>
          <text x="342" y="89" font-size="10" fill="#334155">2.0</text>
          <text x="342" y="129" font-size="10" fill="#334155">1.0</text>
          <text x="342" y="167" font-size="10" fill="#334155">0</text>
          <rect x="260" y="73" width="68" height="19" rx="4" fill="#ECFDF5" stroke="#059669" stroke-width="1.2"/>
          <text x="294" y="86" font-size="11" font-weight="bold" text-anchor="middle" fill="#047857">1.68 公升</text>
          <text x="294" y="182" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#065F46">乙量杯</text>
          <line x1="148" y1="69" x2="216" y2="69" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="4,3"/>
          <line x1="184" y1="98" x2="252" y2="98" stroke="#059669" stroke-width="1.4" stroke-dasharray="4,3"/>
          <line x1="200" y1="73" x2="200" y2="94" stroke="#DC2626" stroke-width="2.2"/>
          <polygon points="200,69 195,77 205,77" fill="#DC2626"/>
          <polygon points="200,98 195,90 205,90" fill="#DC2626"/>
          <rect x="158" y="114" width="84" height="24" rx="6" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
          <text x="200" y="130" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#DC2626">相差 ？ 公升</text>
          <line x1="200" y1="114" x2="200" y2="101" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="2,2"/>
        </svg>`,
        prompt: '觀察上方兩個量杯的水位刻度，甲量杯裝有 2.4 公升的水，乙量杯裝有 1.68 公升的水。請問甲量杯比乙量杯多裝了多少公升的水？（請以小數作答）',
        inputMode: 'number',
        placeholder: '輸入小數（公升）',
        answer: ['0.72', '0.72公升', '0.72L'],
        explanation: '一位小數減二位小數，一定要先「對齊小數點並補 0」！把 2.4 補 0 寫成 2.40，再進行兩次借位減法：2.40 － 1.68 ＝ 0.72（公升）！小心千萬不要沒補 0 直接寫 8 變成 0.78！（驗算：1.68 ＋ 0.72 ＝ 2.40 ＝ 2.4）'
      },
      {
        id: 'p04-math-004',
        unit: 'U7',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '數線單位換算',
        concept: '公尺公分混單位二位小數換算、數線定位與大小比較',
        conceptGroup: 'math-u7-decimal-compare',
        mathGeneratorKey: 'u7-decimal-compare-chain',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 198" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="194" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="20" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">三條彩帶長度紀錄與公尺數線對應圖</text>
          <rect x="14" y="30" width="118" height="44" rx="7" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>
          <text x="73" y="47" font-size="11" font-weight="bold" text-anchor="middle" fill="#1E3A8A">甲彩帶</text>
          <text x="73" y="65" font-size="12" font-weight="bold" text-anchor="middle" fill="#1D4ED8">1 公尺 9 公分</text>
          <rect x="141" y="30" width="118" height="44" rx="7" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6"/>
          <text x="200" y="47" font-size="11" font-weight="bold" text-anchor="middle" fill="#065F46">乙彩帶</text>
          <text x="200" y="65" font-size="12" font-weight="bold" text-anchor="middle" fill="#047857">1.3 公尺</text>
          <rect x="268" y="30" width="118" height="44" rx="7" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.6"/>
          <text x="327" y="47" font-size="11" font-weight="bold" text-anchor="middle" fill="#92400E">丙彩帶</text>
          <text x="327" y="65" font-size="12" font-weight="bold" text-anchor="middle" fill="#B45309">126 公分</text>
          <line x1="36" y1="142" x2="380" y2="142" stroke="#334155" stroke-width="2.2"/>
          <polygon points="384,142 375,137 375,147" fill="#334155"/>
          <line x1="50" y1="132" x2="50" y2="152" stroke="#0F172A" stroke-width="2"/>
          <line x1="90" y1="136" x2="90" y2="148" stroke="#64748B" stroke-width="1.4"/>
          <line x1="130" y1="132" x2="130" y2="152" stroke="#0F172A" stroke-width="2"/>
          <line x1="170" y1="136" x2="170" y2="148" stroke="#64748B" stroke-width="1.4"/>
          <line x1="210" y1="132" x2="210" y2="152" stroke="#0F172A" stroke-width="2"/>
          <line x1="250" y1="136" x2="250" y2="148" stroke="#64748B" stroke-width="1.4"/>
          <line x1="290" y1="132" x2="290" y2="152" stroke="#0F172A" stroke-width="2"/>
          <line x1="330" y1="136" x2="330" y2="148" stroke="#64748B" stroke-width="1.4"/>
          <line x1="370" y1="132" x2="370" y2="152" stroke="#0F172A" stroke-width="2"/>
          <line x1="58" y1="138" x2="58" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="66" y1="138" x2="66" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="74" y1="138" x2="74" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="82" y1="138" x2="82" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="98" y1="138" x2="98" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="106" y1="138" x2="106" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="114" y1="138" x2="114" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="122" y1="138" x2="122" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="138" y1="138" x2="138" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="146" y1="138" x2="146" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="154" y1="138" x2="154" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="162" y1="138" x2="162" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="178" y1="138" x2="178" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="186" y1="138" x2="186" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="194" y1="138" x2="194" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="202" y1="138" x2="202" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="218" y1="138" x2="218" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="226" y1="138" x2="226" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="234" y1="138" x2="234" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="242" y1="138" x2="242" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="258" y1="138" x2="258" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="266" y1="138" x2="266" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="274" y1="138" x2="274" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="282" y1="138" x2="282" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="298" y1="138" x2="298" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="306" y1="138" x2="306" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="314" y1="138" x2="314" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="322" y1="138" x2="322" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="338" y1="138" x2="338" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="346" y1="138" x2="346" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="354" y1="138" x2="354" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <line x1="362" y1="138" x2="362" y2="142" stroke="#94A3B8" stroke-width="1"/>
          <text x="50" y="167" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">1.0</text>
          <text x="130" y="167" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">1.1</text>
          <text x="210" y="167" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">1.2</text>
          <text x="290" y="167" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">1.3</text>
          <text x="370" y="167" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">1.4</text>
          <text x="26" y="167" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#475569">(公尺)</text>
          <circle cx="122" cy="142" r="5" fill="#DC2626"/>
          <line x1="122" y1="115" x2="122" y2="133" stroke="#DC2626" stroke-width="1.6"/>
          <polygon points="122,136 118,129 126,129" fill="#DC2626"/>
          <rect x="104" y="94" width="36" height="20" rx="4" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.4"/>
          <text x="122" y="108" font-size="11" font-weight="bold" text-anchor="middle" fill="#DC2626">點 P</text>
          <circle cx="258" cy="142" r="5" fill="#7C3AED"/>
          <line x1="258" y1="115" x2="258" y2="133" stroke="#7C3AED" stroke-width="1.6"/>
          <polygon points="258,136 254,129 262,129" fill="#7C3AED"/>
          <rect x="240" y="94" width="36" height="20" rx="4" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.4"/>
          <text x="258" y="108" font-size="11" font-weight="bold" text-anchor="middle" fill="#6D28D9">點 Q</text>
          <circle cx="290" cy="142" r="5" fill="#059669"/>
          <line x1="290" y1="115" x2="290" y2="133" stroke="#059669" stroke-width="1.6"/>
          <polygon points="290,136 286,129 294,129" fill="#059669"/>
          <rect x="276" y="94" width="36" height="20" rx="4" fill="#ECFDF5" stroke="#059669" stroke-width="1.4"/>
          <text x="294" y="108" font-size="11" font-weight="bold" text-anchor="middle" fill="#047857">點 R</text>
          <text x="200" y="186" font-size="10" text-anchor="middle" fill="#64748B">每 1 大格代表 0.1 公尺，每 1 小格代表 0.01 公尺（1 公分）</text>
        </svg>`,
        prompt: '請將上方甲、乙、丙三條彩帶的長度全部換算成「公尺」（二位小數），並對應到下方數線上的點 P、點 Q、點 R。請問下列哪一項分析【完全正確】？',
        options: [
          '甲彩帶「1 公尺 9 公分」等於 1.9 公尺，是三條之中最長的，對應數線最右側的點 R',
          '因為 1.3 只有一位小數、數字看起來比 126 小，所以乙彩帶比丙彩帶短，乙對應點 P',
          '全部換算成公尺後為甲 1.09 公尺（點 P）、丙 1.26 公尺（點 Q）、乙 1.30 公尺（點 R），最長的乙比最短的甲多出 0.21 公尺',
          '乙彩帶對應點 R、丙彩帶對應點 Q，這兩條彩帶的長度相差 0.4 公尺'
        ],
        answer: 2,
        explanation: '統一換成「公尺」就能秒殺單位陷阱！因為 1 公分 ＝ 0.01 公尺：① 甲彩帶 1 公尺 9 公分 ＝ 1.09 公尺（千萬別寫成 1.9！），對應點 P。② 乙彩帶 1.3 公尺 ＝ 1.30 公尺，對應點 R。③ 丙彩帶 126 公分 ＝ 1.26 公尺，對應點 Q。大小排序：乙（1.30）＞ 丙（1.26）＞ 甲（1.09）。最長減最短 ＝ 1.30 － 1.09 ＝ 0.21（公尺）；另外乙與丙相差 1.30 － 1.26 ＝ 0.04（公尺），不是 0.4 公尺！'
      },
      {
        id: 'p04-math-005',
        unit: 'U6',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '正三角＋等腰共邊',
        concept: '正三角形與等腰三角形共邊拼接求合成大角角度',
        conceptGroup: 'math-u6-isosceles',
        mathGeneratorKey: 'u6-isosceles-join',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="201" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="19" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">正三角形與等腰三角形共邊拼接示意圖</text>
          <polygon points="130,58 70,162 190,162" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
          <polygon points="130,58 190,162 270,73" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
          <line x1="95" y1="107" x2="105" y2="113" stroke="#DC2626" stroke-width="2.2"/>
          <line x1="130" y1="156" x2="130" y2="168" stroke="#DC2626" stroke-width="2.2"/>
          <line x1="155" y1="113" x2="165" y2="107" stroke="#DC2626" stroke-width="2.2"/>
          <line x1="226" y1="113" x2="234" y2="122" stroke="#DC2626" stroke-width="2.2"/>
          <path d="M 162,162 A 28,28 0 0,1 209,141" fill="none" stroke="#DC2626" stroke-width="2.6"/>
          <path d="M 248,71 A 22,22 0 0,0 255,89" fill="none" stroke="#B45309" stroke-width="1.8"/>
          <text x="128" y="48" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#1E3A8A">A</text>
          <text x="58" y="168" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#1E3A8A">B</text>
          <text x="190" y="179" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#0F172A">C</text>
          <text x="282" y="75" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#92400E">D</text>
          <text x="126" y="130" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">正三角形</text>
          <text x="200" y="96" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#92400E">等腰三角形</text>
          <text x="236" y="88" font-size="12" font-weight="bold" text-anchor="middle" fill="#B45309">54°</text>
          <rect x="266" y="143" width="102" height="26" rx="6" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.6"/>
          <text x="317" y="160" font-size="12" font-weight="bold" text-anchor="middle" fill="#DC2626">∠BCD ＝ ？°</text>
          <line x1="266" y1="156" x2="210" y2="148" stroke="#DC2626" stroke-width="1.6"/>
          <polygon points="207,148 215,144 214,152" fill="#DC2626"/>
          <text x="200" y="196" font-size="10" text-anchor="middle" fill="#64748B">△ABC 為正三角形；△ACD 為等腰三角形（線段 CA ＝ 線段 CD），∠D ＝ 54°</text>
        </svg>`,
        prompt: '如圖，將一個「正三角形 ABC」與一個「等腰三角形 ACD」（線段 CA ＝ 線段 CD）沿著線段 AC 拼在一起。已知等腰三角形的底角 ∠D ＝ 54°，請問合併後的鈍角 ∠BCD（也就是 ∠ACB ＋ ∠ACD）是多少度？',
        inputMode: 'number',
        placeholder: '輸入度數',
        answer: ['132', '132度', '132°'],
        explanation: '拆成兩塊三角形各別求角，再合併相加！① 正三角形 ABC 的三個內角全部相等，所以 ∠ACB ＝ 180° ÷ 3 ＝ 60°。② 等腰三角形 ACD 中，因為線段 CA ＝ 線段 CD，兩底角相等（∠CAD ＝ ∠D ＝ 54°），所以頂角 ∠ACD ＝ 180° － 54° × 2 ＝ 180° － 108° ＝ 72°。③ 合併求大角：∠BCD ＝ ∠ACB ＋ ∠ACD ＝ 60° ＋ 72° ＝ 132°！'
      },
      {
        id: 'p04-math-006',
        unit: 'U10',
        difficulty: 'hard',
        type: 'fill',
        isTeacherChallenge: true,
        teacherTag: '省略軸反推缺漏',
        concept: '含省略符號與百元單位雙折線圖由四個月總額反推單月缺漏值',
        conceptGroup: 'math-u10-line-chart',
        mathGeneratorKey: 'u10-omitted-dual-line',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 232" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="228" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="18" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">快樂文具店 9～12 月甲、乙兩分店營業額折線圖</text>
          <text x="12" y="33" font-size="10" font-weight="bold" fill="#DC2626">(百元)</text>
          <line x1="54" y1="36" x2="374" y2="36" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="54" y1="56" x2="374" y2="56" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="54" y1="76" x2="374" y2="76" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="54" y1="96" x2="374" y2="96" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="54" y1="116" x2="374" y2="116" stroke="#E2E8F0" stroke-width="1"/>
          <line x1="54" y1="136" x2="374" y2="136" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="54" y1="156" x2="374" y2="156" stroke="#CBD5E1" stroke-width="1.2"/>
          <line x1="54" y1="30" x2="54" y2="162" stroke="#334155" stroke-width="1.8"/>
          <path d="M 48,166 Q 54,162 60,166 Q 54,170 48,174" fill="none" stroke="#DC2626" stroke-width="2"/>
          <line x1="54" y1="174" x2="54" y2="188" stroke="#334155" stroke-width="1.8"/>
          <line x1="54" y1="188" x2="374" y2="188" stroke="#334155" stroke-width="1.8"/>
          <text x="46" y="40" font-size="10" text-anchor="end" fill="#334155">60</text>
          <text x="46" y="60" font-size="9.5" text-anchor="end" fill="#64748B">55</text>
          <text x="46" y="80" font-size="10" text-anchor="end" fill="#334155">50</text>
          <text x="46" y="100" font-size="9.5" text-anchor="end" fill="#64748B">45</text>
          <text x="46" y="120" font-size="10" text-anchor="end" fill="#334155">40</text>
          <text x="46" y="140" font-size="9.5" text-anchor="end" fill="#64748B">35</text>
          <text x="46" y="160" font-size="10" text-anchor="end" fill="#334155">30</text>
          <text x="46" y="191" font-size="10" text-anchor="end" fill="#334155">0</text>
          <text x="95" y="203" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#334155">9月</text>
          <text x="175" y="203" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#334155">10月</text>
          <text x="255" y="203" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#334155">11月</text>
          <text x="335" y="203" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#334155">12月</text>
          <polyline points="95,76 175,96 255,136 335,76" fill="none" stroke="#EA580C" stroke-width="2.4" stroke-dasharray="5,3"/>
          <rect x="91" y="72" width="8" height="8" fill="#EA580C"/>
          <rect x="171" y="92" width="8" height="8" fill="#EA580C"/>
          <rect x="251" y="132" width="8" height="8" fill="#EA580C"/>
          <rect x="331" y="72" width="8" height="8" fill="#EA580C"/>
          <text x="95" y="67" font-size="10" font-weight="bold" text-anchor="middle" fill="#C2410C">50</text>
          <text x="175" y="112" font-size="10" font-weight="bold" text-anchor="middle" fill="#C2410C">45</text>
          <text x="255" y="151" font-size="10" font-weight="bold" text-anchor="middle" fill="#C2410C">35</text>
          <text x="352" y="81" font-size="10" font-weight="bold" text-anchor="middle" fill="#C2410C">50</text>
          <line x1="95" y1="116" x2="175" y2="76" stroke="#2563EB" stroke-width="2.6"/>
          <line x1="175" y1="76" x2="242" y2="66" stroke="#2563EB" stroke-width="2" stroke-dasharray="3,3"/>
          <line x1="268" y1="66" x2="335" y2="56" stroke="#2563EB" stroke-width="2" stroke-dasharray="3,3"/>
          <circle cx="95" cy="116" r="4.5" fill="#2563EB"/>
          <circle cx="175" cy="76" r="4.5" fill="#2563EB"/>
          <circle cx="335" cy="56" r="4.5" fill="#2563EB"/>
          <text x="95" y="132" font-size="10" font-weight="bold" text-anchor="middle" fill="#1D4ED8">40</text>
          <text x="175" y="67" font-size="10" font-weight="bold" text-anchor="middle" fill="#1D4ED8">50</text>
          <text x="335" y="47" font-size="10" font-weight="bold" text-anchor="middle" fill="#1D4ED8">55</text>
          <circle cx="255" cy="66" r="13" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>
          <text x="255" y="71" font-size="13" font-weight="bold" text-anchor="middle" fill="#DC2626">？</text>
          <text x="255" y="47" font-size="9" font-weight="bold" text-anchor="middle" fill="#DC2626">甲店 11月(位置示意)</text>
          <line x1="26" y1="219" x2="48" y2="219" stroke="#2563EB" stroke-width="2.6"/>
          <circle cx="37" cy="219" r="3.2" fill="#2563EB"/>
          <text x="54" y="223" font-size="10" font-weight="bold" fill="#1E3A8A">甲店（實線）</text>
          <line x1="138" y1="219" x2="160" y2="219" stroke="#EA580C" stroke-width="2.4" stroke-dasharray="5,3"/>
          <rect x="146" y="216" width="6" height="6" fill="#EA580C"/>
          <text x="166" y="223" font-size="10" font-weight="bold" fill="#9A3412">乙店（虛線）</text>
          <text x="242" y="223" font-size="9.5" fill="#64748B">※ 縱軸單位：百元</text>
        </svg>`,
        prompt: '⚠️ 盯緊縱軸單位「百元」並看清哪一條是甲店！\n上方雙折線圖記錄了甲、乙兩分店 9～12 月的營業額，其中「甲店 11 月」的數字被弄髒標示為 ？。已知【甲店】這四個月的總營業額一共是 19000 元，請問甲店 11 月的營業額是多少「元」？',
        inputMode: 'number',
        placeholder: '輸入金額（元）',
        answer: ['4500', '4500元'],
        explanation: '雙折線＋百元單位反推三步驟！① 認準實線「甲店」並乘以 100 換算成元：9 月 ＝ 40 × 100 ＝ 4000 元、10 月 ＝ 50 × 100 ＝ 5000 元、12 月 ＝ 55 × 100 ＝ 5500 元。② 先算已知三個月合計：4000 ＋ 5000 ＋ 5500 ＝ 14500（元）。③ 用四個月總營業額反推 11 月：19000 － 14500 ＝ 4500（元）！（小心不要填成 45 元，也不要誤讀成虛線乙店的數字！）'
      }
    ],
    social: [
      {
        id: 'p04-soc-001',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '老街街屋剖面圖',
        concept: '老街街屋騎樓遮陽避雨、前店後住與天井採光通風空間設計',
        conceptGroup: 'soc-oldstreet-compare',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 212" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="208" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="19" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">臺灣老街街屋空間剖面示意圖</text>
          <rect x="12" y="26" width="376" height="134" rx="6" fill="#E0F2FE"/>
          <circle cx="32" cy="46" r="10" fill="#FBBF24" stroke="#D97706" stroke-width="1.5"/>
          <line x1="20" y1="68" x2="16" y2="78" stroke="#3B82F6" stroke-width="1.6"/>
          <line x1="34" y1="70" x2="30" y2="80" stroke="#3B82F6" stroke-width="1.6"/>
          <line x1="46" y1="66" x2="42" y2="76" stroke="#3B82F6" stroke-width="1.6"/>
          <text x="32" y="96" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1D4ED8">日曬雨淋</text>
          <rect x="12" y="156" width="376" height="8" fill="#94A3B8"/>
          <text x="34" y="151" font-size="10" font-weight="bold" text-anchor="middle" fill="#334155">街道</text>
          <polygon points="56,64 134,36 212,64" fill="#DC2626" stroke="#991B1B" stroke-width="1.8"/>
          <rect x="58" y="64" width="152" height="40" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/>
          <rect x="74" y="74" width="24" height="18" fill="#BAE6FD" stroke="#B45309" stroke-width="1.4"/>
          <rect x="148" y="74" width="28" height="18" fill="#BAE6FD" stroke="#B45309" stroke-width="1.4"/>
          <rect x="58" y="104" width="60" height="52" fill="#F1F5F9" stroke="#B45309" stroke-width="1.6"/>
          <rect x="58" y="104" width="8" height="52" fill="#B45309"/>
          <circle cx="88" cy="126" r="5" fill="#1E293B"/>
          <line x1="88" y1="131" x2="88" y2="145" stroke="#1E293B" stroke-width="2.2"/>
          <line x1="88" y1="135" x2="81" y2="142" stroke="#1E293B" stroke-width="1.8"/>
          <line x1="88" y1="135" x2="95" y2="142" stroke="#1E293B" stroke-width="1.8"/>
          <line x1="88" y1="145" x2="83" y2="155" stroke="#1E293B" stroke-width="2"/>
          <line x1="88" y1="145" x2="93" y2="155" stroke="#1E293B" stroke-width="2"/>
          <rect x="118" y="104" width="92" height="52" fill="#FFF7ED" stroke="#B45309" stroke-width="1.8"/>
          <rect x="128" y="136" width="42" height="20" fill="#D97706" stroke="#92400E" stroke-width="1.4"/>
          <text x="149" y="149" font-size="9" font-weight="bold" text-anchor="middle" fill="#FFFFFF">櫃檯商品</text>
          <circle cx="188" cy="120" r="6" fill="#EF4444" stroke="#991B1B" stroke-width="1.2"/>
          <rect x="210" y="104" width="52" height="52" fill="#FEFCE8" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="3,2"/>
          <line x1="224" y1="42" x2="224" y2="128" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="4,3"/>
          <line x1="246" y1="42" x2="246" y2="128" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="4,3"/>
          <polygon points="224,132 220,124 228,124" fill="#F59E0B"/>
          <polygon points="246,132 242,124 250,124" fill="#F59E0B"/>
          <path d="M 220,86 Q 236,78 252,86" fill="none" stroke="#0284C7" stroke-width="1.8"/>
          <path d="M 220,98 Q 236,90 252,98" fill="none" stroke="#0284C7" stroke-width="1.8"/>
          <text x="236" y="38" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#B45309">陽光與微風</text>
          <polygon points="260,72 322,42 384,72" fill="#DC2626" stroke="#991B1B" stroke-width="1.8"/>
          <rect x="262" y="72" width="120" height="84" fill="#FEF9C3" stroke="#B45309" stroke-width="1.8"/>
          <rect x="282" y="88" width="26" height="20" fill="#BAE6FD" stroke="#B45309" stroke-width="1.4"/>
          <rect x="336" y="88" width="26" height="20" fill="#BAE6FD" stroke="#B45309" stroke-width="1.4"/>
          <rect x="292" y="136" width="58" height="8" fill="#92400E"/>
          <line x1="298" y1="144" x2="298" y2="156" stroke="#92400E" stroke-width="2.4"/>
          <line x1="344" y1="144" x2="344" y2="156" stroke="#92400E" stroke-width="2.4"/>
          <rect x="56" y="170" width="60" height="18" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.2"/>
          <text x="86" y="183" font-size="10" font-weight="bold" text-anchor="middle" fill="#1E3A8A">① 騎樓</text>
          <text x="86" y="201" font-size="9.5" text-anchor="middle" fill="#475569">遮陽避雨</text>
          <rect x="122" y="170" width="82" height="18" rx="4" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.2"/>
          <text x="163" y="183" font-size="10" font-weight="bold" text-anchor="middle" fill="#9A3412">② 前段店鋪</text>
          <text x="163" y="201" font-size="9.5" text-anchor="middle" fill="#475569">商業買賣</text>
          <rect x="210" y="170" width="52" height="18" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
          <text x="236" y="183" font-size="10" font-weight="bold" text-anchor="middle" fill="#92400E">③ 天井</text>
          <text x="236" y="201" font-size="9.5" text-anchor="middle" fill="#475569">採光通風</text>
          <rect x="268" y="170" width="114" height="18" rx="4" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>
          <text x="325" y="183" font-size="10" font-weight="bold" text-anchor="middle" fill="#166534">④ 後段起居空間</text>
          <text x="325" y="201" font-size="9.5" text-anchor="middle" fill="#475569">家人生活起居</text>
        </svg>`,
        prompt: '仔細觀察上方臺灣老街街屋的剖面示意圖（從靠馬路側往屋內深處排列 ①～④），請問下列關於老街街屋格局與功能的分析，哪一項【完全正確】？',
        options: [
          '① 騎樓是用來堆放商家大型雜物並完全封閉的私人倉庫，行人下雨天不能從騎樓通行',
          '老街街屋面寬較窄、縱深較長，因此設計 ① 騎樓讓行人遮陽避雨並方便逛街、② 前段臨街開設店鋪做生意、③ 中段留設天井引入採光與通風、④ 後段則作為家人較安靜的起居空間',
          '③ 天井的主要功能是讓馬車直接開進屋內停放，與狹長屋內的採光、通風毫無關係',
          '為了方便路過顧客直接走進客廳聊天，老街街屋都會把家人睡覺的起居空間蓋在最靠馬路的前段，把店鋪藏在最深處'
        ],
        answer: 1,
        explanation: '臺灣老街商業繁盛，臨街店面珍貴而形成狹長型街屋：① 騎樓（亭仔腳）能替行人與顧客遮陽避雨；② 前段臨街做店鋪買賣最方便；③ 因屋身很長，中段設計露天的「天井」解決室內昏暗悶熱的問題（採光與通風）；④ 後段遠離街道喧囂，保留給家人日常起居生活！'
      },
      {
        id: 'p04-soc-002',
        unit: 'U3',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '老街街屋與變遷',
        concept: '老街街屋騎樓功能結合鹿港、三峽、湖口、橋南、南屯五大老街歷史變遷',
        conceptGroup: 'soc-oldstreet-compare',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 212" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="208" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="19" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">老街街屋格局與五大老街風貌變遷圖</text>
          <rect x="12" y="26" width="376" height="122" rx="6" fill="#E0F2FE"/>
          <rect x="12" y="144" width="376" height="8" fill="#94A3B8"/>
          <polygon points="48,60 128,34 208,60" fill="#DC2626" stroke="#991B1B" stroke-width="1.8"/>
          <rect x="50" y="60" width="156" height="36" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/>
          <rect x="50" y="96" width="58" height="48" fill="#F1F5F9" stroke="#B45309" stroke-width="1.6"/>
          <rect x="50" y="96" width="8" height="48" fill="#B45309"/>
          <path d="M 58,112 Q 79,98 100,112" fill="none" stroke="#B45309" stroke-width="2"/>
          <text x="80" y="132" font-size="10" font-weight="bold" text-anchor="middle" fill="#1E3A8A">騎樓拱廊</text>
          <rect x="108" y="96" width="98" height="48" fill="#FFF7ED" stroke="#B45309" stroke-width="1.8"/>
          <text x="157" y="124" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#9A3412">前段臨街店鋪</text>
          <rect x="206" y="96" width="54" height="48" fill="#FEFCE8" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="3,2"/>
          <line x1="224" y1="40" x2="224" y2="122" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="4,3"/>
          <line x1="242" y1="40" x2="242" y2="122" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="4,3"/>
          <text x="233" y="136" font-size="10" font-weight="bold" text-anchor="middle" fill="#B45309">天井採光</text>
          <polygon points="258,68 320,40 382,68" fill="#DC2626" stroke="#991B1B" stroke-width="1.8"/>
          <rect x="260" y="68" width="120" height="76" fill="#FEF9C3" stroke="#B45309" stroke-width="1.8"/>
          <text x="320" y="114" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#166534">後段起居空間</text>
          <rect x="12" y="160" width="72" height="38" rx="5" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.2"/>
          <text x="48" y="175" font-size="10" font-weight="bold" text-anchor="middle" fill="#1E3A8A">彰化鹿港</text>
          <text x="48" y="191" font-size="9" text-anchor="middle" fill="#475569">河港・紅磚街屋</text>
          <rect x="88" y="160" width="72" height="38" rx="5" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.2"/>
          <text x="124" y="175" font-size="10" font-weight="bold" text-anchor="middle" fill="#991B1B">新北三峽</text>
          <text x="124" y="191" font-size="9" text-anchor="middle" fill="#475569">紅磚拱廊・藍染</text>
          <rect x="164" y="160" width="72" height="38" rx="5" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.2"/>
          <text x="200" y="175" font-size="10" font-weight="bold" text-anchor="middle" fill="#92400E">新竹湖口</text>
          <text x="200" y="191" font-size="9" text-anchor="middle" fill="#475569">鐵路改道・轉型</text>
          <rect x="240" y="160" width="72" height="38" rx="5" fill="#F0FDF4" stroke="#22C55E" stroke-width="1.2"/>
          <text x="276" y="175" font-size="10" font-weight="bold" text-anchor="middle" fill="#166534">鹽水橋南</text>
          <text x="276" y="191" font-size="9" text-anchor="middle" fill="#475569">港口淤積・打鐵</text>
          <rect x="316" y="160" width="72" height="38" rx="5" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="1.2"/>
          <text x="352" y="175" font-size="10" font-weight="bold" text-anchor="middle" fill="#5B21B6">臺中南屯</text>
          <text x="352" y="191" font-size="9" text-anchor="middle" fill="#475569">農具老店・新舊併存</text>
        </svg>`,
        prompt: '結合上方老街街屋格局與五大特色老街（彰化鹿港、新北三峽、新竹湖口、臺南鹽水橋南、臺中南屯）的發展變遷，請問下列哪些敘述「正確」？（複選）',
        options: [
          '臺灣氣候多雨且日照強烈，新北三峽老街的紅磚拱廊騎樓與彰化鹿港老街的臨街街屋，都能讓行人與顧客免受日曬雨淋，展現順應氣候與商業需求的巧思',
          '新竹湖口老街曾因「鐵路改道」而沒落，臺南鹽水橋南老街則因「港口泥沙淤積」使商港榮景轉淡，但兩地至今仍保留老街風貌並發展出文化觀光或傳統打鐵鋪特色',
          '臺中南屯老街早期以打鐵農具聞名，為了維持街道原貌，現代商家已全部遷出，整條老街完全禁止開設任何新興商店',
          '面對時代變遷，許多老街透過社區營造保存特色街屋格局，並結合在地工藝與美食（如三峽藍染、鹿港傳統糕餅）轉型再生，讓家鄉歷史文化得以延續'
        ],
        answer: [0, 1, 3],
        explanation: '老街街屋騎樓順應臺灣多雨日曬氣候，兼具遮陽避雨與吸引人潮功能；新竹湖口因「鐵路改道」、鹽水橋南因「港口淤積」而一度沒落，皆屬交通條件改變影響老街興衰的實例；而臺中南屯老街現今呈現的是「傳統打鐵老店與現代新興商店並存」的活力，並未禁止開設現代新店！'
      },
      {
        id: 'p04-soc-003',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '多元曆法圖表',
        concept: '農曆傳統節慶、國曆二十四節氣與原住民族歲時曆法祭典對照辨析',
        conceptGroup: 'soc-calendar-lunar',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="236" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="19" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">臺灣多元曆法、節氣與原住民族祭典對照表</text>
          <rect x="10" y="26" width="380" height="24" rx="4" fill="#1E3A8A"/>
          <text x="53" y="42" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">曆法／族群</text>
          <text x="163" y="42" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">時間依據與代表節慶</text>
          <text x="310" y="42" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">文化內涵與自然智慧</text>
          <rect x="10" y="50" width="380" height="26" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="53" y="67" font-size="10" font-weight="bold" text-anchor="middle" fill="#B91C1C">農曆傳統節慶</text>
          <text x="163" y="67" font-size="9.5" text-anchor="middle" fill="#1E293B">除夕、元宵、端午、中秋</text>
          <text x="310" y="67" font-size="9.5" text-anchor="middle" fill="#334155">依月亮圓缺安排團圓與祭祀</text>
          <rect x="10" y="76" width="380" height="26" fill="#F1F5F9" stroke="#E2E8F0"/>
          <text x="53" y="93" font-size="10" font-weight="bold" text-anchor="middle" fill="#1D4ED8">二十四節氣</text>
          <text x="163" y="93" font-size="9.5" text-anchor="middle" fill="#1E293B">清明、冬至（依國曆推算）</text>
          <text x="310" y="93" font-size="9.5" text-anchor="middle" fill="#334155">依太陽運行掌握農耕與氣候</text>
          <rect x="10" y="102" width="380" height="26" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="53" y="119" font-size="10" font-weight="bold" text-anchor="middle" fill="#92400E">布農族</text>
          <text x="163" y="119" font-size="9.5" text-anchor="middle" fill="#1E293B">木刻畫曆(板曆)＋打耳祭</text>
          <text x="310" y="119" font-size="9.5" text-anchor="middle" fill="#334155">圖形刻板記農事與傳承狩獵</text>
          <rect x="10" y="128" width="380" height="26" fill="#F1F5F9" stroke="#E2E8F0"/>
          <text x="53" y="145" font-size="10" font-weight="bold" text-anchor="middle" fill="#0369A1">達悟族</text>
          <text x="163" y="145" font-size="9.5" text-anchor="middle" fill="#1E293B">招魚祭→收藏祭→終食祭</text>
          <text x="310" y="145" font-size="9.5" text-anchor="middle" fill="#334155">依飛魚洄游捕撈、永續海洋</text>
          <rect x="10" y="154" width="380" height="26" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="53" y="171" font-size="10" font-weight="bold" text-anchor="middle" fill="#15803D">魯凱族</text>
          <text x="163" y="171" font-size="9.5" text-anchor="middle" fill="#1E293B">冬季狩獵</text>
          <text x="310" y="171" font-size="9.5" text-anchor="middle" fill="#334155">趁冬季低溫打獵、利於保存</text>
          <rect x="10" y="180" width="380" height="26" fill="#F1F5F9" stroke="#E2E8F0"/>
          <text x="53" y="197" font-size="10" font-weight="bold" text-anchor="middle" fill="#0F766E">邵族</text>
          <text x="163" y="197" font-size="9.5" text-anchor="middle" fill="#1E293B">農曆三月播種祭</text>
          <text x="310" y="197" font-size="9.5" text-anchor="middle" fill="#334155">春季開耕祈求作物順利豐收</text>
          <rect x="10" y="206" width="380" height="26" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="53" y="223" font-size="10" font-weight="bold" text-anchor="middle" fill="#6D28D9">賽夏族</text>
          <text x="163" y="223" font-size="9.5" text-anchor="middle" fill="#1E293B">矮靈祭</text>
          <text x="310" y="223" font-size="9.5" text-anchor="middle" fill="#334155">莊嚴祭歌表達敬畏與懺悔</text>
          <line x1="96" y1="26" x2="96" y2="232" stroke="#CBD5E1" stroke-width="1.2"/>
          <line x1="230" y1="26" x2="230" y2="232" stroke="#CBD5E1" stroke-width="1.2"/>
        </svg>`,
        prompt: '仔細判讀上方「多元曆法、節氣與原住民族祭典對照表」，請問下列哪一項跨文化比較分析【完全正確】？',
        options: [
          '清明與冬至和除夕、元宵、端午、中秋一樣，全部都是單靠月亮圓缺推算的固定農曆節慶',
          '布農族的木刻畫曆（板曆）是用來記錄蘭嶼捕撈飛魚的日期，而達悟族則是靠舉辦打耳祭來慶祝冬季狩獵',
          '達悟族的飛魚三祭順序是「終食祭 → 收藏祭 → 招魚祭」，代表族人一年四季都可以毫無限制地捕撈飛魚',
          '除夕、元宵、端午、中秋是依月亮圓缺推算的農曆傳統節慶；清明與冬至則是依太陽運行推算的國曆二十四節氣；各原住民族也發展出順應當地自然環境的曆法與祭典'
        ],
        answer: 3,
        explanation: '農曆傳統節慶（除夕、元宵、端午、中秋）依月亮圓缺而定；二十四節氣（清明、冬至）則是先民觀察太陽運行與氣候整理出的國曆節氣，不是固定農曆日期！布農族以木刻畫曆（板曆）記錄農事與打耳祭；達悟族飛魚三祭正確順序為「招魚祭 → 收藏祭 → 終食祭」，終食祭後停食飛魚以守護海洋資源！'
      },
      {
        id: 'p04-soc-004',
        unit: 'U4',
        difficulty: 'hard',
        type: 'multi',
        isTeacherChallenge: true,
        teacherTag: '原民祭典綜合圖表',
        concept: '布農族板曆打耳祭、達悟族飛魚三祭、魯凱族冬季狩獵、邵族播種祭與賽夏族矮靈祭複選',
        conceptGroup: 'soc-festival-indigenous',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 206" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="202" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="19" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">原住民族順應自然之歲時祭典與生活智慧表</text>
          <rect x="10" y="26" width="380" height="24" rx="4" fill="#0F766E"/>
          <text x="48" y="42" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">族群</text>
          <text x="152" y="42" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">代表曆法／祭典活動</text>
          <text x="304" y="42" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">生態與文化意義</text>
          <rect x="10" y="50" width="380" height="28" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="48" y="68" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#92400E">布農族</text>
          <text x="152" y="68" font-size="9.5" text-anchor="middle" fill="#1E293B">木刻畫曆(板曆)＋打耳祭</text>
          <text x="304" y="68" font-size="9.5" text-anchor="middle" fill="#334155">刻畫圖形記農耕與狩獵祭期</text>
          <rect x="10" y="78" width="380" height="28" fill="#F0FDFA" stroke="#E2E8F0"/>
          <text x="48" y="96" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0369A1">達悟族</text>
          <text x="152" y="96" font-size="9.5" text-anchor="middle" fill="#1E293B">招魚祭→收藏祭→終食祭</text>
          <text x="304" y="96" font-size="9.5" text-anchor="middle" fill="#334155">終食祭後停食飛魚、守護海洋</text>
          <rect x="10" y="106" width="380" height="28" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="48" y="124" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#15803D">魯凱族</text>
          <text x="152" y="124" font-size="9.5" text-anchor="middle" fill="#1E293B">冬季狩獵</text>
          <text x="304" y="124" font-size="9.5" text-anchor="middle" fill="#334155">冬季低溫使獵物不易腐壞</text>
          <rect x="10" y="134" width="380" height="28" fill="#F0FDFA" stroke="#E2E8F0"/>
          <text x="48" y="152" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#0F766E">邵族</text>
          <text x="152" y="152" font-size="9.5" text-anchor="middle" fill="#1E293B">農曆三月播種祭</text>
          <text x="304" y="152" font-size="9.5" text-anchor="middle" fill="#334155">春季播種祈求農作豐收平安</text>
          <rect x="10" y="162" width="380" height="28" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="48" y="180" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#6D28D9">賽夏族</text>
          <text x="152" y="180" font-size="9.5" text-anchor="middle" fill="#1E293B">矮靈祭</text>
          <text x="304" y="180" font-size="9.5" text-anchor="middle" fill="#334155">莊嚴儀式表達敬畏、懺悔祈福</text>
          <line x1="86" y1="26" x2="86" y2="190" stroke="#CBD5E1" stroke-width="1.2"/>
          <line x1="218" y1="26" x2="218" y2="190" stroke="#CBD5E1" stroke-width="1.2"/>
        </svg>`,
        prompt: '依據上方五個原住民族的歲時祭典與生活智慧表，請問下列哪些說法「正確」？（複選）',
        options: [
          '魯凱族選擇在「冬季」進行傳統狩獵，是順應氣溫較低、獵物不易腐壞而利於保存的環境智慧',
          '邵族在農曆三月舉辦「矮靈祭」慶祝春季播種發芽，而賽夏族則是舉辦「播種祭」表達對傳說的敬畏與懺悔',
          '達悟族依序舉行「招魚祭 → 收藏祭 → 終食祭」，並在終食祭後停止食用飛魚，展現讓海洋生態休養生息的永續觀念',
          '布農族透過刻在木板上的「木刻畫曆（板曆）」標示整年開墾、播種與「打耳祭」時程，不依賴現代月曆也能傳承生活節奏'
        ],
        answer: [0, 2, 3],
        explanation: '對照表內藏著經典「張冠李戴」陷阱！農曆三月春季舉辦「播種祭」的是邵族，而透過莊嚴祭歌表達敬畏與懺悔的「矮靈祭」則是賽夏族，兩者不可互換！魯凱族冬季低溫狩獵利於保存、達悟族飛魚三祭落實海洋永續、布農族以木刻畫曆（板曆）記錄農事與打耳祭，皆展現原住民族順應自然的智慧！'
      }
    ],
    science: [
      {
        id: 'p04-sci-001',
        unit: 'U4',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '潛望鏡雙反射圖',
        concept: '45°雙平面鏡潛望鏡光路圖：光直線前進、鏡面反射與平面鏡非光源辨析',
        conceptGroup: 'sci-light-reflect',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="201" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="18" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">潛望鏡 45° 雙平面鏡光路示意圖</text>
          <circle cx="34" cy="36" r="10" fill="#FBBF24" stroke="#D97706" stroke-width="1.5"/>
          <line x1="46" y1="42" x2="58" y2="50" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="2,2"/>
          <text x="34" y="59" font-size="9" font-weight="bold" text-anchor="middle" fill="#B45309">太陽(光源)</text>
          <line x1="66" y1="78" x2="66" y2="56" stroke="#16A34A" stroke-width="2.4"/>
          <circle cx="66" cy="52" r="8" fill="#EF4444" stroke="#B91C1C" stroke-width="1.4"/>
          <circle cx="66" cy="52" r="3" fill="#FEF08A"/>
          <text x="66" y="92" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#991B1B">牆外目標物</text>
          <rect x="110" y="80" width="26" height="102" fill="#94A3B8" stroke="#475569" stroke-width="1.8"/>
          <line x1="110" y1="100" x2="136" y2="100" stroke="#64748B" stroke-width="1"/>
          <line x1="110" y1="120" x2="136" y2="120" stroke="#64748B" stroke-width="1"/>
          <line x1="110" y1="140" x2="136" y2="140" stroke="#64748B" stroke-width="1"/>
          <line x1="110" y1="160" x2="136" y2="160" stroke="#64748B" stroke-width="1"/>
          <text x="123" y="194" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#334155">不透明圍牆</text>
          <polygon points="154,34 226,34 226,130 256,130 256,166 178,166 178,70 154,70" fill="#FFFFFF" stroke="#334155" stroke-width="2.2"/>
          <line x1="184" y1="35" x2="220" y2="71" stroke="#334155" stroke-width="5"/>
          <line x1="183" y1="36" x2="219" y2="72" stroke="#38BDF8" stroke-width="2.6"/>
          <line x1="184" y1="129" x2="220" y2="165" stroke="#334155" stroke-width="5"/>
          <line x1="185" y1="128" x2="221" y2="164" stroke="#38BDF8" stroke-width="2.6"/>
          <line x1="76" y1="53" x2="202" y2="53" stroke="#D97706" stroke-width="2.4"/>
          <polygon points="138,53 128,48 128,58" fill="#D97706"/>
          <line x1="202" y1="53" x2="202" y2="147" stroke="#2563EB" stroke-width="2.4"/>
          <polygon points="202,106 197,96 207,96" fill="#2563EB"/>
          <line x1="202" y1="147" x2="314" y2="147" stroke="#2563EB" stroke-width="2.4"/>
          <polygon points="282,147 272,142 272,152" fill="#2563EB"/>
          <rect x="254" y="38" width="96" height="22" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.3"/>
          <text x="302" y="53" font-size="10" font-weight="bold" text-anchor="middle" fill="#0369A1">平面鏡甲（45°）</text>
          <line x1="254" y1="49" x2="214" y2="54" stroke="#0284C7" stroke-width="1.3" stroke-dasharray="3,2"/>
          <rect x="154" y="172" width="96" height="22" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.3"/>
          <text x="202" y="187" font-size="10" font-weight="bold" text-anchor="middle" fill="#0369A1">平面鏡乙（45°）</text>
          <path d="M 320,147 Q 340,132 360,147 Q 340,162 320,147 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.8"/>
          <circle cx="337" cy="147" r="6" fill="#1E293B"/>
          <circle cx="335" cy="145" r="2" fill="#FFFFFF"/>
          <text x="340" y="176" font-size="10" font-weight="bold" text-anchor="middle" fill="#0F172A">觀察者眼睛</text>
        </svg>`,
        prompt: '觀察上方潛望鏡光路示意圖！小安躲在不透明圍牆後方，透過內部裝有兩片平滑平面鏡的潛望鏡看見了牆外的花朵。關於潛望鏡的科學原理，下列哪一項敘述【完全正確】？',
        options: [
          '陽光照射牆外花朵後反射進入管口，光線沿直線前進，依序經由兩片互相平行、傾斜 45° 的平滑平面鏡發生兩次鏡面反射後直線進入眼睛；若環境完全沒有光源，平面鏡本身不是光源，便無法看見花朵',
          '人能躲在圍牆後面看到牆外花朵，是因為光線撞到不透明圍牆時會自己彎曲繞過牆頂，再順著管子流進眼睛裡',
          '潛望鏡裡的平面鏡甲與平面鏡乙屬於「光源」，即使在伸手不見五指、完全無光的暗室中，鏡子依然能自己發光照亮花朵',
          '為了讓看到的影像更清晰，潛望鏡內部的兩片鏡子應該改貼表面凹凸粗糙的毛巾或霧面紙，才能產生整齊的鏡面反射'
        ],
        answer: 0,
        explanation: '光線只會沿直線前進，不會自己轉彎！潛望鏡之所以能越過圍牆看到目標，靠的是兩片互相平行、與管壁呈 45° 的平滑平面鏡把光線「整齊反射兩次」（鏡面反射）送進眼睛；而凹凸粗糙表面會造成漫反射無法成清晰像，且平面鏡本身「不是光源」，沒有外界光源照射就完全看不見物體！'
      },
      {
        id: 'p04-sci-002',
        unit: 'U3',
        difficulty: 'hard',
        type: 'single',
        isTeacherChallenge: true,
        teacherTag: '單一變因實驗表',
        concept: '鐵生鏽對照實驗表判讀：揪出雙變因錯誤並選出符合操縱變因唯一性的組別',
        conceptGroup: 'sci-u3-variable-lab',
        source: '🎨 P04 圖解素養特訓包',
        svg: `<svg viewBox="0 0 400 198" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
          <rect x="2" y="2" width="396" height="194" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
          <text x="200" y="19" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">鐵釘生鏽條件四組對照實驗設計表</text>
          <rect x="10" y="26" width="380" height="26" rx="4" fill="#334155"/>
          <text x="42" y="43" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">組別</text>
          <text x="122" y="43" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">水分條件</text>
          <text x="234" y="43" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">空氣條件（有無封油）</text>
          <text x="344" y="43" font-size="10.5" font-weight="bold" text-anchor="middle" fill="#FFFFFF">環境溫度</text>
          <rect x="10" y="52" width="380" height="30" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="42" y="71" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">甲組</text>
          <rect x="86" y="57" width="72" height="20" rx="4" fill="#DBEAFE"/>
          <text x="122" y="71" font-size="10" font-weight="bold" text-anchor="middle" fill="#1D4ED8">有純水</text>
          <rect x="176" y="57" width="116" height="20" rx="4" fill="#DCFCE7"/>
          <text x="234" y="71" font-size="10" font-weight="bold" text-anchor="middle" fill="#15803D">未封油（有空氣）</text>
          <rect x="308" y="57" width="72" height="20" rx="4" fill="#FEE2E2"/>
          <text x="344" y="71" font-size="10" font-weight="bold" text-anchor="middle" fill="#B91C1C">室溫 25℃</text>
          <rect x="10" y="82" width="380" height="30" fill="#F8FAFC" stroke="#E2E8F0"/>
          <text x="42" y="101" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">乙組</text>
          <rect x="80" y="87" width="84" height="20" rx="4" fill="#E2E8F0"/>
          <text x="122" y="101" font-size="10" font-weight="bold" text-anchor="middle" fill="#475569">無水(乾燥劑)</text>
          <rect x="176" y="87" width="116" height="20" rx="4" fill="#DCFCE7"/>
          <text x="234" y="101" font-size="10" font-weight="bold" text-anchor="middle" fill="#15803D">未封油（有空氣）</text>
          <rect x="308" y="87" width="72" height="20" rx="4" fill="#FEE2E2"/>
          <text x="344" y="101" font-size="10" font-weight="bold" text-anchor="middle" fill="#B91C1C">室溫 25℃</text>
          <rect x="10" y="112" width="380" height="30" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="42" y="131" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">丙組</text>
          <rect x="86" y="117" width="72" height="20" rx="4" fill="#DBEAFE"/>
          <text x="122" y="131" font-size="10" font-weight="bold" text-anchor="middle" fill="#1D4ED8">有純水</text>
          <rect x="172" y="117" width="124" height="20" rx="4" fill="#FEF3C7"/>
          <text x="234" y="131" font-size="10" font-weight="bold" text-anchor="middle" fill="#B45309">封食用油（隔絕空氣）</text>
          <rect x="308" y="117" width="72" height="20" rx="4" fill="#FEE2E2"/>
          <text x="344" y="131" font-size="10" font-weight="bold" text-anchor="middle" fill="#B91C1C">室溫 25℃</text>
          <rect x="10" y="142" width="380" height="30" fill="#F8FAFC" stroke="#E2E8F0"/>
          <text x="42" y="161" font-size="11" font-weight="bold" text-anchor="middle" fill="#0F172A">丁組</text>
          <rect x="86" y="147" width="72" height="20" rx="4" fill="#DBEAFE"/>
          <text x="122" y="161" font-size="10" font-weight="bold" text-anchor="middle" fill="#1D4ED8">有純水</text>
          <rect x="172" y="147" width="124" height="20" rx="4" fill="#FEF3C7"/>
          <text x="234" y="161" font-size="10" font-weight="bold" text-anchor="middle" fill="#B45309">封食用油（隔絕空氣）</text>
          <rect x="308" y="147" width="72" height="20" rx="4" fill="#CFFAFE"/>
          <text x="344" y="161" font-size="10" font-weight="bold" text-anchor="middle" fill="#0E7490">冷藏 5℃</text>
          <line x1="74" y1="26" x2="74" y2="172" stroke="#CBD5E1" stroke-width="1.2"/>
          <line x1="168" y1="26" x2="168" y2="172" stroke="#CBD5E1" stroke-width="1.2"/>
          <line x1="300" y1="26" x2="300" y2="172" stroke="#CBD5E1" stroke-width="1.2"/>
          <text x="200" y="188" font-size="9.5" text-anchor="middle" fill="#64748B">註：四組鐵釘材質大小相同；封油組先將純水煮沸冷卻以去除水中空氣</text>
        </svg>`,
        prompt: '小宇想單獨驗證「隔絕空氣（水面封食用油）」對鐵釘生鏽的影響。他一開始不小心拿【甲組】與【丁組】做比較，老師立刻指出他「一次改變了兩個條件（封油與溫度）」，無法成為公平實驗！請對照上方表格，選出哪兩組配對才符合「操縱變因唯一性」，能正確驗證【隔絕空氣】的影響？',
        options: [
          '選擇「乙組與丙組」，因為乙組沒加水、丙組有封食用油，剛好可以同時檢驗水分與空氣的影響',
          '選擇「甲組與丙組」，因為兩組都有純水且環境溫度都是室溫 25℃，唯一不同的操作變因只有「是否封食用油隔絕空氣」',
          '選擇「甲組與乙組」，因為兩組都未封油且都在室溫 25℃，能專門驗證「隔絕空氣」能不能防鏽',
          '選擇「丙組與丁組」，因為兩組都封了食用油，比較 25℃ 與 5℃ 的差異就能直接證明隔絕空氣的作用'
        ],
        answer: 1,
        explanation: '公平對照實驗的黃金原則是「一次只能改變一個操作變因，其餘控制變因必須完全相同」！想驗證「隔絕空氣」→ 選【甲組 vs 丙組】（水分同為有純水、溫度同為 25℃，只有是否封油隔絕空氣不同）。另外：甲 vs 乙是在測「水分」；丙 vs 丁是在測「溫度」；甲 vs 丁與乙 vs 丙都同時改了兩個變因，無法單獨歸因！'
      }
    ]
  }
});
