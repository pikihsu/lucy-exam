window.EXAM_BANKS = window.EXAM_BANKS || {};

window.EXAM_BANKS.math = {
  id: 'math',
  name: '數學',
  publisher: '康軒 4上',
  examTitle: '第二次段考（期末）',
  scopeLabel: '第 6 ～ 10 單元',
  color: '#2563EB',
  accentSoft: '#EFF6FF',
  icon: '📐',
  units: [
    { id: 'U6', name: '第6單元 三角形' },
    { id: 'U7', name: '第7單元 小數' },
    { id: 'U8', name: '第8單元 整數四則計算' },
    { id: 'U9', name: '第9單元 分數' },
    { id: 'U10', name: '第10單元 統計圖' }
  ],
  questions: [
    // === 第6單元：三角形 ===
    {
      id: 'math-001',
      unit: 'U6',
      difficulty: 'hard',
      type: 'single',
      concept: '全等三角形對應角與對應邊',
      conceptGroup: 'math-u6-congruent',
      mathGeneratorKey: 'u6-congruent',
      source: '康軒門市卷 期末(第20回)',
      prompt: '如下圖，甲圖（△ABC）和乙圖（△DFE）是全等三角形，頂點 A 對應 D、B 對應 F、C 對應 E（∠C＝∠E＝90°）。已知 ∠A＝60°、∠B＝30°、∠C＝90°，且 AB＝4 公分、AC＝2 公分。請問下列敘述哪一項「錯誤」？',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
        <polygon points="35,125 160,125 160,40" fill="#DBEAFE" stroke="#1E40AF" stroke-width="2.5"/>
        <rect x="148" y="113" width="12" height="12" fill="none" stroke="#1E40AF" stroke-width="1.8"/>
        <text x="163" y="34" font-size="15" font-weight="bold" fill="#1E3A8A">A</text>
        <text x="18" y="132" font-size="15" font-weight="bold" fill="#1E3A8A">B</text>
        <text x="164" y="138" font-size="15" font-weight="bold" fill="#1E3A8A">C</text>
        <text x="118" y="106" font-size="16" font-weight="bold" fill="#1D4ED8">甲</text>
        <polygon points="220,40 220,125 345,125" fill="#FEF3C7" stroke="#B45309" stroke-width="2.5"/>
        <rect x="220" y="113" width="12" height="12" fill="none" stroke="#B45309" stroke-width="1.8"/>
        <text x="208" y="34" font-size="15" font-weight="bold" fill="#92400E">D</text>
        <text x="206" y="138" font-size="15" font-weight="bold" fill="#92400E">E</text>
        <text x="350" y="132" font-size="15" font-weight="bold" fill="#92400E">F</text>
        <text x="245" y="106" font-size="16" font-weight="bold" fill="#B45309">乙</text>
      </svg>`,
      options: [
        '∠A 的對應角是 ∠D，∠B 的對應角是 ∠F',
        '∠D 是 ∠F 的 2 倍',
        '∠E 是 ∠F 的 3 倍',
        '邊 DF 的長度是邊 DE 的 3 倍'
      ],
      answer: 3,
      explanation: '全等三角形的對應角相等、對應邊等長：∠D＝∠A＝60°、∠F＝∠B＝30°、∠E＝∠C＝90°；邊 DF 對應 AB＝4 公分，邊 DE 對應 AC＝2 公分，因此 DF 是 DE 的「2 倍」，不是 3 倍！'
    },
    {
      id: 'math-002',
      unit: 'U6',
      difficulty: 'hard',
      type: 'single',
      concept: '三角形依角度分類（銳/直/鈍）',
      conceptGroup: 'math-u6-types',
      mathGeneratorKey: 'u6-triangle-type',
      source: '康軒門市卷 期末(第20回)',
      prompt: '一個三角形的三個內角中，已知兩個角分別是 35° 和 45°，請問這是一個什麼三角形？',
      options: ['銳角三角形', '直角三角形', '鈍角三角形', '正三角形'],
      answer: 2,
      explanation: '第三個角＝180°－35°－45°＝100°。因為有一個角大於 90°（100° 是鈍角），所以是「鈍角三角形」！切記不能只看已知的兩個銳角就誤判。'
    },
    {
      id: 'math-003',
      unit: 'U6',
      difficulty: 'medium',
      type: 'single',
      concept: '三角形基本性質辨析',
      conceptGroup: 'math-u6-types',
      mathGeneratorKey: 'u6-triangle-type',
      source: '康軒門市卷 期末(第21回) 改編',
      prompt: '關於三角形的性質，下面哪一個說法是「正確」的？',
      options: [
        '一個三角形裡可以同時有兩個直角',
        '正三角形的三個角都是 60°，也是銳角三角形',
        '等腰直角三角形的三條邊都一樣長',
        '一個三角形中只要有兩個銳角，就一定是銳角三角形'
      ],
      answer: 1,
      explanation: '正三角形三邊等長、三角皆 60°（都是銳角），一定是銳角三角形。任何三角形都至少有兩個銳角，必須「三個角都是銳角」才算銳角三角形。'
    },
    {
      id: 'math-025',
      unit: 'U6',
      difficulty: 'hard',
      type: 'single',
      concept: '兩個全等直角三角形的拼接',
      conceptGroup: 'math-u6-congruent',
      mathGeneratorKey: 'u6-congruent',
      source: '奇鼎 期末學力評量',
      prompt: '把「兩個全等的直角三角形」沿著相等的直角邊拼在一起（背靠背合起來），一定會拼成下列哪一個三角形形狀？',
      options: ['直角三角形', '銳角三角形', '鈍角三角形', '等腰三角形'],
      answer: 3,
      explanation: '兩個全等直角三角形的斜邊一樣長！沿著同一條直角邊背靠背拼起來時，兩條相等的斜邊就成了「兩條等長的腰」，所以一定能拼成「等腰三角形」！'
    },
    {
      id: 'math-026',
      unit: 'U6',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'numeric',
      concept: '等腰三角形底角與頂角計算',
      conceptGroup: 'math-u6-isosceles',
      mathGeneratorKey: 'u6-isosceles-angle',
      source: '小統領 評量複習卷',
      prompt: '一個等腰三角形的其中一個「底角」是 50°，請問它的「頂角」是幾度？（只需填數字）',
      placeholder: '輸入度數',
      answer: ['80'],
      explanation: '等腰三角形的兩個底角一樣大，都是 50°。三個內角和為 180°，所以頂角＝180°－50°×2＝180°－100°＝80°。'
    },
    {
      id: 'math-027',
      unit: 'U6',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'numeric',
      concept: '等腰三角形周長倍數應用',
      conceptGroup: 'math-u6-isosceles',
      mathGeneratorKey: 'u6-isosceles-perim',
      source: '明霖 期末成果評量',
      prompt: '一個等腰三角形的一邊腰長是底邊長的 3 倍。已知這個等腰三角形的一邊腰長是 48 公分，請問它的「周長」是多少公分？（只需填數字）',
      placeholder: '輸入公分數',
      answer: ['112'],
      explanation: '底邊長＝48 ÷ 3＝16（公分）。等腰三角形有「兩條腰」和「一條底邊」，所以周長＝48 ＋ 48 ＋ 16 ＝ 112（公分）！（最容易漏掉第二條腰！）'
    },
    {
      id: 'math-028',
      unit: 'U6',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'numeric',
      concept: '全等三角形周長推理',
      conceptGroup: 'math-u6-congruent',
      mathGeneratorKey: 'u6-congruent',
      source: '小統領 評量複習卷',
      prompt: '△ABC（甲）和 △DEF（乙）是全等三角形，對應邊分別是 AB 對應 DE、BC 對應 EF、AC 對應 DF。已知 AB＝25 公分、DF＝18 公分、BC＝12 公分，請問三角形乙的周長是多少公分？（只需填數字）',
      placeholder: '輸入周長',
      answer: ['55'],
      explanation: '全等三角形的周長相等！把三組不同對應邊的長度加起來：DE(＝AB＝25) ＋ EF(＝BC＝12) ＋ DF(18) ＝ 25 ＋ 12 ＋ 18 ＝ 55（公分）。'
    },
    {
      id: 'math-029',
      unit: 'U6',
      difficulty: 'medium',
      type: 'single',
      concept: '等腰三角形三邊長條件',
      conceptGroup: 'math-u6-isosceles',
      mathGeneratorKey: 'u6-isosceles-perim',
      source: '明霖 期末成果評量',
      prompt: '下列哪一組長度「不能」圍成一個等腰三角形（含正三角形）？',
      options: ['3 公分、5 公分、7 公分', '5 公分、6 公分、5 公分', '7 公分、7 公分、7 公分', '4 公分、4 公分、6 公分'],
      answer: 0,
      explanation: '等腰三角形至少要有「兩條邊等長」（正三角形三邊等長也屬於特殊的等腰三角形）。3、5、7 公分三條邊都不同長，不是等腰三角形。'
    },

    // === 第7單元：小數 ===
    {
      id: 'math-004',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'decimal',
      concept: '單位換算與二位小數易錯題',
      conceptGroup: 'math-u7-unit-decimal',
      mathGeneratorKey: 'u7-decimal-unit',
      source: '康軒門市卷 期末(第21回)',
      prompt: '請用小數表示：\n「10 公尺 7 公分」＝（　　）公尺\n（只需填入數字）',
      placeholder: '格式如：5.03',
      answer: ['10.07'],
      explanation: '1 公尺＝100 公分，7 公分＝0.07 公尺，合起來是 10.07 公尺（不是 10.7，10.7 公尺是 10 公尺 70 公分）。'
    },
    {
      id: 'math-005',
      unit: 'U7',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'decimal',
      concept: '二位小數退位減法',
      conceptGroup: 'math-u7-decimal-calc',
      mathGeneratorKey: 'u7-decimal-sub',
      source: '康軒門市卷 期末(第20回)',
      prompt: '算算看：\n3.14 － 2.19 ＝（　　）',
      placeholder: '請輸入小數答案',
      answer: ['0.95', '.95'],
      explanation: '對齊小數點直式相減：百分位 14－9＝5；十分位借位後 10－1＝9；個位 2－2＝0，答案 0.95。'
    },
    {
      id: 'math-006',
      unit: 'U7',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'decimal',
      concept: '二位小數進位加法（末位去0）',
      conceptGroup: 'math-u7-decimal-calc',
      mathGeneratorKey: 'u7-decimal-sub',
      source: '康軒門市卷 期末(第20回)',
      prompt: '算算看：\n0.96 ＋ 9.14 ＝（　　）',
      placeholder: '請輸入最簡小數',
      answer: ['10.1', '10.10'],
      explanation: '百分位 6＋4＝10 進 1；十分位 9＋1＋1＝11 進 1；個位 0＋9＋1＝10，得 10.10＝10.1。'
    },
    {
      id: 'math-030',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'decimal',
      concept: '小數位值進位組合（超高頻陷阱）',
      conceptGroup: 'math-u7-compose',
      mathGeneratorKey: 'u7-decimal-compose',
      source: '明霖 期末成果評量',
      prompt: '「10 個 1、4 個 0.1 和 17 個 0.01」合起來是多少？\n（小心 17 個 0.01 要進位喔！）',
      placeholder: '輸入小數',
      answer: ['10.57'],
      explanation: '10 個 1＝10；4 個 0.1＝0.4；17 個 0.01＝0.17。全部加起來：10 ＋ 0.4 ＋ 0.17 ＝ 10.57！（最常錯寫成 10.417！）'
    },
    {
      id: 'math-031',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'decimal',
      concept: '整數減二位小數（補雙0退位）',
      conceptGroup: 'math-u7-decimal-calc',
      mathGeneratorKey: 'u7-decimal-sub',
      source: '明霖 期末成果評量',
      prompt: '算算看（小心整數要先補小數點和兩個 0）：\n20 － 7.56 ＝（　　）',
      placeholder: '輸入小數',
      answer: ['12.44'],
      explanation: '把 20 寫成 20.00 再直式減 7.56：20.00 － 7.56 ＝ 12.44。（檢驗：12.44 ＋ 7.56 ＝ 20.00！）'
    },
    {
      id: 'math-032',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'decimal',
      concept: '小數多步比較應用（反敘述陷阱）',
      conceptGroup: 'math-u7-decimal-word',
      mathGeneratorKey: 'u7-decimal-compare-chain',
      source: '良品 期末評量(第5回)',
      prompt: '黑線長 13.67 公尺，黑線比白線「短」5.9 公尺，白線又比紅線「短」0.48 公尺。請問「紅線」的長度是幾公尺？（只需填數字）',
      placeholder: '輸入公尺數',
      answer: ['20.05'],
      explanation: '別看到「短」就減！黑線比白線短 → 白線比黑線「長」：13.67 ＋ 5.9 ＝ 19.57 公尺。白線比紅線短 → 紅線比白線「長」：19.57 ＋ 0.48 ＝ 20.05 公尺！'
    },
    {
      id: 'math-033',
      unit: 'U7',
      difficulty: 'hard',
      type: 'single',
      concept: '小數大小比較（空格填數字）',
      conceptGroup: 'math-u7-blank-compare',
      mathGeneratorKey: 'u7-decimal-blank',
      source: '小統領 評量複習卷',
      prompt: '如果「43.61 ＞ 43.□8」，而且 □ 中只能填入 0～9 的整數數字，請問 □ 裡「最大」可以填入哪一個數字？',
      options: ['4', '5', '6', '7'],
      answer: 1,
      explanation: '先比較十分位：如果 □ 填 6，右邊變成 43.68，因為百分位 1 ＜ 8，43.61 ＜ 43.68 不符合！所以 □ 只能填 0、1、2、3、4、5，最大是「5」！'
    },
    {
      id: 'math-034',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'decimal',
      concept: '公分與公尺混單位小數加法',
      conceptGroup: 'math-u7-unit-decimal',
      mathGeneratorKey: 'u7-decimal-unit',
      source: '小統領 評量複習卷',
      prompt: '妘妘寫手帳用了 247 公分的紙膠帶，亭靚用了 2.39 公尺的紙膠帶，請問兩人一共用了「幾公尺」的紙膠帶？（只需填數字）',
      placeholder: '輸入公尺數',
      answer: ['4.86'],
      explanation: '先統一單位！247 公分＝2.47 公尺，再加上 2.39 公尺：2.47 ＋ 2.39 ＝ 4.86（公尺）。'
    },
    {
      id: 'math-035',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'decimal',
      concept: '一位小數減二位小數（雙退位）',
      conceptGroup: 'math-u7-decimal-calc',
      mathGeneratorKey: 'u7-decimal-sub',
      source: '良品 期末評量(第5回)',
      prompt: '算算看：\n30.2 － 19.53 ＝（　　）',
      placeholder: '輸入小數',
      answer: ['10.67'],
      explanation: '把 30.2 補 0 寫成 30.20，再減 19.53：30.20 － 19.53 ＝ 10.67。'
    },
    {
      id: 'math-007',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'decimal',
      concept: '一位小數減二位小數（補0退位）',
      conceptGroup: 'math-u7-decimal-word',
      mathGeneratorKey: 'u7-decimal-word',
      source: '康軒門市卷 期末(第21回) 素養題',
      passage: '玉山國家公園一般遊憩步道長度表：\n• 塔塔加無障礙步道：0.3 公里\n• 南橫天池步道：0.8 公里\n• 瓦拉米步道：4.5 公里\n• 塔塔加遊憩區步道：10.8 公里\n• 中之關步道：3.5 公里\n• 八通關越嶺步道西段：4.3 公里',
      prompt: '叔叔假日參加「瓦拉米步道」健行，已經走了 2.85 公里，還要再走幾公里才會抵達終點？（只需填入數字）',
      placeholder: '輸入公里數',
      answer: ['1.65'],
      explanation: '瓦拉米步道全長 4.5 公里，補 0 寫成 4.50 － 2.85 ＝ 1.65（公里）。'
    },
    {
      id: 'math-008',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'decimal',
      concept: '小數比較與減法素養題',
      conceptGroup: 'math-u7-decimal-word',
      mathGeneratorKey: 'u7-decimal-word',
      source: '康軒門市卷 期末(第20回) 素養題',
      passage: '全國小學田徑錦標賽（單位：公尺）：\n• 跳高：歷年紀錄 1.73｜第一名 1.75｜第二名 1.69｜第三名 1.63\n• 跳遠：歷年紀錄 5.80｜第一名 6.06｜第二名 5.53｜第三名 5.40\n• 鉛球：歷年紀錄 18.22｜第一名 15.78｜第二名 15.06｜第三名 14.57\n• 壘球：歷年紀錄 78.88｜第一名 77.05｜第二名 73.04｜第三名 69.94',
      prompt: '請問「鉛球」投擲的距離，第一名與歷年最高紀錄相差幾公尺？（只需填入數字）',
      placeholder: '輸入公尺數',
      answer: ['2.44'],
      explanation: '18.22 － 15.78 ＝ 2.44（公尺）。'
    },
    {
      id: 'math-009',
      unit: 'U7',
      difficulty: 'medium',
      type: 'multi',
      concept: '小數大小比較（破紀錄判斷）',
      conceptGroup: 'math-u7-decimal-word',
      mathGeneratorKey: 'u7-decimal-word',
      source: '康軒門市卷 期末(第20回) 素養題',
      passage: '（田徑錦標賽成績表）\n• 跳高：歷年 1.73｜第一名 1.75\n• 跳遠：歷年 5.80｜第一名 6.06\n• 鉛球：歷年 18.22｜第一名 15.78\n• 壘球：歷年 78.88｜第一名 77.05',
      prompt: '田賽以「高度和距離越長」成績越好。請問哪幾個項目「突破」了歷年的最高紀錄？（複選）',
      options: ['跳高', '跳遠', '鉛球', '壘球'],
      answer: [0, 1],
      explanation: '跳高 1.75 ＞ 1.73（破紀錄）；跳遠 6.06 ＞ 5.80（破紀錄）；鉛球與壘球皆小於歷年紀錄。'
    },

    // === 第8單元：整數四則計算 ===
    {
      id: 'math-010',
      unit: 'U8',
      difficulty: 'hard',
      type: 'multi',
      concept: '括號與運算順序等價判斷',
      conceptGroup: 'math-u8-bracket-rule',
      mathGeneratorKey: 'u8-equiv-rule',
      source: '康軒門市卷 期末(第20回)',
      prompt: '下列哪幾組「左右兩個算式」算出來的答案會「一樣」？（複選）',
      options: [
        '12 × 8 ＋ 7  和  12 × (8 ＋ 7)',
        '48 ÷ 8 × 2  和  48 ÷ (8 × 2)',
        '12 × 78 × 50  和  (12 × 78) × 50',
        '830 － (250 ÷ 5)  和  830 － 250 ÷ 5'
      ],
      answer: [2, 3],
      explanation: '逐組比較計算結果：\n• 12 × 8 ＋ 7 ＝ 103，但 12 × (8 ＋ 7) ＝ 180（不一樣）。\n• 48 ÷ 8 × 2 ＝ 12，但 48 ÷ (8 × 2) ＝ 3（不一樣）。\n• 12 × 78 × 50 與 (12 × 78) × 50 都是連乘，由左而右原本就先算 12 × 78，結果「一樣」！\n• 830 － (250 ÷ 5) 與 830 － 250 ÷ 5 依「先乘除後加減」本來就先算 250 ÷ 5，結果「一樣」！'
    },
    {
      id: 'math-036',
      unit: 'U8',
      difficulty: 'hard',
      type: 'single',
      concept: '連減與括號等價規則',
      conceptGroup: 'math-u8-bracket-rule',
      mathGeneratorKey: 'u8-equiv-rule',
      source: '小統領 第5回(單元8~10)',
      prompt: '「379 － (49 ＋ 179)」的答案會跟下面哪一個算式「一樣」？',
      options: [
        '379 ＋ 49 ＋ 179',
        '379 － 49 ＋ 179',
        '379 － 49 － 179',
        '379 ＋ 49 － 179'
      ],
      answer: 2,
      explanation: '一個數減去兩個數的和，等於連續減去這兩個數：379 － (49 ＋ 179) ＝ 379 － 49 － 179（還可以巧算：379 － 179 － 49 ＝ 200 － 49 ＝ 151！）。'
    },
    {
      id: 'math-037',
      unit: 'U8',
      difficulty: 'hard',
      type: 'single',
      concept: '連除與括號等價規則',
      conceptGroup: 'math-u8-bracket-rule',
      mathGeneratorKey: 'u8-equiv-rule',
      source: '小統領 第5回(單元8~10)',
      prompt: '「160 ÷ (5 × 8)」的答案會跟下面哪一個算式「一樣」？',
      options: [
        '160 ÷ 5 ÷ 8',
        '160 ÷ 5 × 8',
        '160 × 5 × 8',
        '160 × 5 ÷ 8'
      ],
      answer: 0,
      explanation: '一個數除以兩個數的積，等於連續除以這兩個數：160 ÷ (5 × 8) ＝ 160 ÷ 40 ＝ 4，而 160 ÷ 5 ÷ 8 ＝ 32 ÷ 8 ＝ 4！'
    },
    {
      id: 'math-038',
      unit: 'U8',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'numeric',
      concept: '括號在除數的運算陷阱',
      conceptGroup: 'math-u8-calc',
      mathGeneratorKey: 'u8-order-ops',
      source: '明霖 期末成果評量',
      prompt: '算算看（小心括號的位置！）：\n1080 ÷ (10 ÷ 2) ＝（　　）',
      placeholder: '輸入整數',
      answer: ['216'],
      explanation: '括號要先算：10 ÷ 2 ＝ 5；再算 1080 ÷ 5 ＝ 216！（千萬不能寫成 1080 ÷ 10 ÷ 2 ＝ 54！）'
    },
    {
      id: 'math-039',
      unit: 'U8',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'numeric',
      concept: '分配律與時間單位換算（一年=12個月）',
      conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-word-save',
      source: '奇鼎 期末學力評量',
      prompt: '小美每個月存 500 元，芽芽每個月存 400 元，請問「一年後」兩人一共存了多少元？（只需填數字）',
      placeholder: '輸入總金額',
      answer: ['10800'],
      explanation: '一年＝12 個月！先算兩人每月共存：500 ＋ 400 ＝ 900（元），再乘以 12 個月：(500 ＋ 400) × 12 ＝ 900 × 12 ＝ 10800（元）。'
    },
    {
      id: 'math-040',
      unit: 'U8',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'numeric',
      concept: '兩步驟優惠差價（先減後乘）',
      conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-word-save',
      source: '小統領 第5回(單元8~10)',
      prompt: '電器行周年慶，一臺原價 2300 元的電風扇以優惠價 1988 元賣出，陳太太買了 3 臺，請問「一共便宜」了幾元？（只需填數字）',
      placeholder: '輸入便宜金額',
      answer: ['936'],
      explanation: '先算每臺便宜幾元：2300 － 1988 ＝ 312（元），買 3 臺共便宜：(2300 － 1988) × 3 ＝ 312 × 3 ＝ 936（元）。'
    },
    {
      id: 'math-041',
      unit: 'U8',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'numeric',
      concept: '連除應用題（求單個價格）',
      conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-word-bracket',
      source: '明霖 期末成果評量',
      prompt: '麵包店賣泡芙，一盒裝 8 個，媽媽買了 6 盒，一共付了 1200 元，請問「一個泡芙」是多少元？（只需填數字）',
      placeholder: '輸入單價',
      answer: ['25'],
      explanation: '列式：1200 ÷ (8 × 6) ＝ 1200 ÷ 48 ＝ 25（元），或連除：1200 ÷ 6 ÷ 8 ＝ 200 ÷ 8 ＝ 25（元）。'
    },
    {
      id: 'math-042',
      unit: 'U8',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'numeric',
      concept: '併式括號應用（先減壞掉再裝盒）',
      conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-word-bracket',
      source: '小統領 第2回(期末)',
      prompt: '樂樂雞場主人撿拾了 181 顆雞蛋，搬運過程中壓壞了 13 顆，剩下的每 6 顆裝成一盒，一共可以裝成幾盒？（只需填數字）',
      placeholder: '輸入盒數',
      answer: ['28'],
      explanation: '先扣掉壓壞的再平分：(181 － 13) ÷ 6 ＝ 168 ÷ 6 ＝ 28（盒）。'
    },
    {
      id: 'math-043',
      unit: 'U8',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'numeric',
      concept: '三數連乘應用（巧算）',
      conceptGroup: 'math-u8-calc',
      mathGeneratorKey: 'u8-order-ops',
      source: '良品 期末評量(第5回)',
      prompt: '圖釘 42 個裝一盒，15 盒裝一箱，22 箱總共有幾個圖釘？（只需填數字）',
      placeholder: '輸入總個數',
      answer: ['13860'],
      explanation: '列式：42 × 15 × 22 ＝ 630 × 22 ＝ 13860（個）。（也可以先算 15 × 22 ＝ 330，再算 42 × 330 ＝ 13860！）'
    },
    {
      id: 'math-011',
      unit: 'U8',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'numeric',
      concept: '先乘除後加減',
      conceptGroup: 'math-u8-calc',
      mathGeneratorKey: 'u8-order-ops',
      source: '康軒門市卷 期末(第20回)',
      prompt: '算算看：\n312 ＋ 299 ÷ 13 ＝（　　）',
      placeholder: '輸入整數',
      answer: ['335'],
      explanation: '先算除法：299 ÷ 13 ＝ 23；再算加法：312 ＋ 23 ＝ 335。'
    },
    {
      id: 'math-012',
      unit: 'U8',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'numeric',
      concept: '有括號的四則計算',
      conceptGroup: 'math-u8-calc',
      mathGeneratorKey: 'u8-order-ops',
      source: '康軒門市卷 期末(第20回)',
      prompt: '算算看：\n(764 － 216) × 7 ＝（　　）',
      placeholder: '輸入整數',
      answer: ['3836'],
      explanation: '先算括號內：764 － 216 ＝ 548；再乘以 7：548 × 7 ＝ 3836。'
    },
    {
      id: 'math-013',
      unit: 'U8',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'numeric',
      concept: '併式應用題（括號陷阱）',
      conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-word-bracket',
      source: '康軒門市卷 期末(第20回)',
      prompt: '將 75 位小朋友平分成 5 組，每組共有 180 顆糖果，請問「每位小朋友」可以分得多少顆糖果？（請填入數字）',
      placeholder: '輸入糖果顆數',
      answer: ['12'],
      explanation: '先算每組幾人：75 ÷ 5 ＝ 15（人），再算 180 ÷ (75 ÷ 5) ＝ 180 ÷ 15 ＝ 12（顆）。'
    },
    {
      id: 'math-014',
      unit: 'U8',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'numeric',
      concept: '併式應用題（先除後減）',
      conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-word-bracket',
      source: '康軒門市卷 期末(第20回)',
      prompt: '麵包店師傅把 656 個牛角麵包，每 16 個裝成一盒，賣掉 18 盒後，還剩下幾盒牛角麵包？（請填入數字）',
      placeholder: '輸入剩餘盒數',
      answer: ['23'],
      explanation: '列式：656 ÷ 16 － 18 ＝ 41 － 18 ＝ 23（盒）。'
    },
    {
      id: 'math-015',
      unit: 'U8',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'numeric',
      concept: '併式應用題（找錢先乘後減）',
      conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-word-bracket',
      source: '康軒門市卷 期末(第20回)',
      prompt: '一份火鍋套餐 299 元，文婷一家聚餐點了 6 份火鍋套餐，爸爸付了 2000 元，可以找回多少元？（請填入數字）',
      placeholder: '輸入找回金額',
      answer: ['206'],
      explanation: '列式：2000 － 299 × 6 ＝ 2000 － 1794 ＝ 206（元）。'
    },
    {
      id: 'math-016',
      unit: 'U8',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'numeric',
      concept: '併式應用題（單價相加）',
      conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-word-bracket',
      source: '康軒門市卷 期末(第21回)',
      prompt: '一顆蘋果賣 35 元，15 顆水梨賣 915 元，爸爸買「一顆蘋果和一顆水梨」，共要付多少元？（請填入數字）',
      placeholder: '輸入總金額',
      answer: ['96'],
      explanation: '列式：35 ＋ 915 ÷ 15 ＝ 35 ＋ 61 ＝ 96（元）。'
    },

    // === 第9單元：分數 ===
    {
      id: 'math-017',
      unit: 'U9',
      difficulty: 'hard',
      type: 'single',
      concept: '真分數、假分數、帶分數陷阱',
      conceptGroup: 'math-u9-frac-type',
      mathGeneratorKey: 'u9-frac-range',
      source: '康軒門市卷 期末(第21回)',
      prompt: '關於分數「19/19」（十九分之十九），請問它屬於哪一種分數？',
      options: ['真分數', '假分數', '帶分數', '都不是分數'],
      answer: 1,
      explanation: '分子「大於或等於」分母的分數都叫「假分數」（分子小於分母才是真分數），所以 19/19 ＝ 1 是「假分數」！'
    },
    {
      id: 'math-044',
      unit: 'U9',
      difficulty: 'hard',
      type: 'single',
      concept: '分數乘整數的規則（分子乘、分母不變）',
      conceptGroup: 'math-u9-frac-mul',
      mathGeneratorKey: 'u9-fraction-mul',
      source: '小統領 第5回(單元8~10)',
      prompt: '「14/5 × 4」的計算方式，會跟下面哪一個算式「一樣」？',
      options: [
        '(14 ＋ 4) / 5',
        '14 / (5 ＋ 4)',
        '(14 × 4) / 5',
        '14 / (5 × 4)'
      ],
      answer: 2,
      explanation: '分數乘以整數時，「分母不變，分子乘以整數」！14/5 × 4 代表有 4 個 14/5，也就是 (14 × 4) / 5 ＝ 56/5 ＝ 11又1/5。'
    },
    {
      id: 'math-045',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      concept: '區間內假分數篩選與總和（超級陷阱題）',
      conceptGroup: 'math-u9-frac-type',
      mathGeneratorKey: 'u9-frac-range',
      source: '小統領 第5回(單元8~10)',
      prompt: '分母是 7 的分數中，比「5/7」大、而且比「10/7」小的「假分數」有哪些？請算出這些假分數的「總和」，並用帶分數表示（格式如：2又1/3）：',
      placeholder: '格式如：2又1/3',
      answer: ['3又3/7', '3 3/7'],
      explanation: '大陷阱！介於 5/7 和 10/7 之間的分數有 6/7、7/7、8/7、9/7，但「6/7 是真分數」不能算！符合條件的假分數只有 7/7、8/7、9/7，總和＝(7＋8＋9)/7＝24/7＝3又3/7！'
    },
    {
      id: 'math-046',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      inputMode: 'numeric',
      concept: '分數逆推原有量（相加成整數）',
      conceptGroup: 'math-u9-frac-add',
      mathGeneratorKey: 'u9-frac-reverse',
      source: '小統領 第5回(單元8~10)',
      prompt: '廚師打開一桶沙拉油，炸雞塊用掉了 2又2/5 公升後，桶子裡還剩下 18/5 公升。請問這桶沙拉油「原來」有多少公升？（答案化成整數或帶分數）',
      placeholder: '輸入數字',
      answer: ['6'],
      explanation: '求「原有」要把用掉的和剩下的加回來！先把 18/5 換成 3又3/5，再相加：2又2/5 ＋ 3又3/5 ＝ 5又5/5 ＝ 6（公升）！'
    },
    {
      id: 'math-047',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      concept: '分數乘整數再借位減法（兩步驟）',
      conceptGroup: 'math-u9-frac-sub',
      mathGeneratorKey: 'u9-fraction-borrow',
      source: '明霖 期末成果評量',
      prompt: '桌上有 3 瓶「1又4/10 公升」的奶茶，萱萱喝掉了 3/10 公升後，還剩下多少公升？（用帶分數表示，格式如：2又1/3）',
      placeholder: '格式如：2又1/3',
      answer: ['3又9/10', '3 9/10'],
      explanation: '先算 3 瓶共有多少：1又4/10 × 3 ＝ 14/10 × 3 ＝ 42/10 ＝ 4又2/10 公升。再減去喝掉的 3/10：4又2/10 － 3/10 ＝ 3又12/10 － 3/10 ＝ 3又9/10 公升！'
    },
    {
      id: 'math-048',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      concept: '帶分數化假分數',
      conceptGroup: 'math-u9-frac-type',
      mathGeneratorKey: 'u9-frac-convert',
      source: '良品 期末評量(第5回)',
      prompt: '請將帶分數「10又5/12」化成「假分數」（格式如：17/5）：',
      placeholder: '輸入假分數（如 17/5）',
      answer: ['125/12'],
      explanation: '分母不變仍是 12，分子＝整數 × 分母 ＋ 原分子 ＝ 10 × 12 ＋ 5 ＝ 125，故為 125/12。'
    },
    {
      id: 'math-049',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      concept: '帶分數借位減法',
      conceptGroup: 'math-u9-frac-sub',
      mathGeneratorKey: 'u9-fraction-borrow',
      source: '明霖 期末成果評量',
      prompt: '算算看，答案用帶分數表示：\n10又4/11 － 2又7/11 ＝（　　）',
      placeholder: '格式如：2又1/3',
      answer: ['7又8/11', '7 8/11'],
      explanation: '4/11 不夠減 7/11，向 10 借 1 化成 11/11，變成 9又15/11 － 2又7/11 ＝ 7又8/11。'
    },
    {
      id: 'math-050',
      unit: 'U9',
      difficulty: 'medium',
      type: 'single',
      concept: '假分數與整數大小比較',
      conceptGroup: 'math-u9-frac-type',
      mathGeneratorKey: 'u9-frac-convert',
      source: '奇鼎 期末學力評量',
      prompt: '比較「35/3」和「11」的大小，空格中應該填入哪一個符號？\n35/3  □  11',
      options: ['＞（大於）', '＜（小於）', '＝（等於）', '無法比較'],
      answer: 0,
      explanation: '把 35/3 化成帶分數：35 ÷ 3 ＝ 11 餘 2，所以 35/3 ＝ 11又2/3 ＞ 11！（或把 11 化成 33/3，35/3 ＞ 33/3。）'
    },
    {
      id: 'math-018',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      concept: '帶分數借位減法',
      conceptGroup: 'math-u9-frac-sub',
      mathGeneratorKey: 'u9-fraction-borrow',
      source: '康軒門市卷 期末(第20回)',
      prompt: '算算看，答案用「帶分數」表示（格式如：2又1/3）：\n7又2/5 － 3又3/5 ＝（　　）',
      placeholder: '格式如：2又1/3',
      answer: ['3又4/5', '3 4/5', '3又五分之四'],
      explanation: '2/5 不夠減 3/5，向整數 7 借 1 變成 6又7/5 － 3又3/5 ＝ 3又4/5。'
    },
    {
      id: 'math-019',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      concept: '整數減帶分數',
      conceptGroup: 'math-u9-frac-sub',
      mathGeneratorKey: 'u9-fraction-borrow',
      source: '康軒門市卷 期末(第20回)',
      prompt: '一瓶果汁原來有 3 公升，倒出 1又2/5 公升後，還剩下多少公升？（用帶分數表示）',
      placeholder: '格式如：2又1/3',
      answer: ['1又3/5', '1 3/5'],
      explanation: '把 3 借 1 改寫成 2又5/5，再相減：2又5/5 － 1又2/5 ＝ 1又3/5（公升）。'
    },
    {
      id: 'math-020',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      concept: '帶分數乘整數（化帶分數）',
      conceptGroup: 'math-u9-frac-mul',
      mathGeneratorKey: 'u9-fraction-mul',
      source: '康軒門市卷 期末(第20回)',
      prompt: '算算看，答案是假分數時要換成「帶分數」：\n1又5/8 × 11 ＝（　　）',
      placeholder: '格式如：2又1/3',
      answer: ['17又7/8', '17 7/8'],
      explanation: '1又5/8 ＝ 13/8，13/8 × 11 ＝ 143/8 ＝ 17又7/8。'
    },
    {
      id: 'math-021',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      concept: '帶分數加假分數（進位）',
      conceptGroup: 'math-u9-frac-add',
      mathGeneratorKey: 'u9-fraction-mul',
      source: '康軒門市卷 期末(第21回)',
      prompt: '算算看，答案是假分數時要換成「帶分數」：\n7又2/7 ＋ 17/7 ＝（　　）',
      placeholder: '格式如：2又1/3',
      answer: ['9又5/7', '9 5/7'],
      explanation: '17/7 ＝ 2又3/7，再相加：7又2/7 ＋ 2又3/7 ＝ 9又5/7。'
    },
    {
      id: 'math-022',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      concept: '假分數乘整數應用題',
      conceptGroup: 'math-u9-frac-mul',
      mathGeneratorKey: 'u9-fraction-mul',
      source: '康軒門市卷 期末(第21回)',
      prompt: '每瓶橄欖油有 11/6 公升，健康廚房這個月用了 5 瓶，一共用了多少公升的橄欖油？（用帶分數表示）',
      placeholder: '格式如：2又1/3',
      answer: ['9又1/6', '9 1/6'],
      explanation: '11/6 × 5 ＝ 55/6 ＝ 9又1/6（公升）。'
    },

    // === 第10單元：統計圖 ===
    {
      id: 'math-023',
      unit: 'U10',
      difficulty: 'hard',
      type: 'single',
      concept: '複式折線圖判讀（溫差與變化）',
      conceptGroup: 'math-u10-line-chart',
      mathGeneratorKey: 'u10-line-svg',
      source: '康軒門市卷 期末(第20回) 圖表題',
      prompt: '觀察下方「這週北部和南部地區的每日平均氣溫折線圖」，請問北部和南部地區「星期幾」的氣溫相差最多？相差幾度？',
      svg: `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="400" height="220" rx="8" fill="#FFFFFF"/>
        <text x="200" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">這週北部和南部地區每日平均氣溫折線圖</text>
        <circle cx="135" cy="36" r="4" fill="#2563EB"/><text x="144" y="40" font-size="11" fill="#1E40AF" font-weight="bold">北部地區</text>
        <polygon points="225,31 220,40 230,40" fill="#DC2626"/><text x="235" y="40" font-size="11" fill="#B91C1C" font-weight="bold">南部地區</text>
        <g stroke="#E2E8F0" stroke-width="1">
          <line x1="50" y1="50" x2="370" y2="50"/><line x1="50" y1="90" x2="370" y2="90"/>
          <line x1="50" y1="130" x2="370" y2="130"/><line x1="50" y1="170" x2="370" y2="170"/>
        </g>
        <line x1="50" y1="45" x2="50" y2="190" stroke="#334155" stroke-width="2"/>
        <line x1="50" y1="190" x2="375" y2="190" stroke="#334155" stroke-width="2"/>
        <path d="M44,180 L56,177 L44,174" fill="none" stroke="#334155" stroke-width="1.8"/>
        <text x="42" y="54" text-anchor="end" font-size="11" fill="#475569">30</text>
        <text x="42" y="94" text-anchor="end" font-size="11" fill="#475569">25</text>
        <text x="42" y="134" text-anchor="end" font-size="11" fill="#475569">20</text>
        <text x="42" y="174" text-anchor="end" font-size="11" fill="#475569">15</text>
        <text x="42" y="194" text-anchor="end" font-size="11" fill="#475569">0</text>
        <text x="20" y="54" font-size="10" fill="#475569">°C</text>
        <g font-size="12" fill="#334155" text-anchor="middle">
          <text x="80" y="207">日</text><text x="125" y="207">一</text><text x="170" y="207">二</text>
          <text x="215" y="207">三</text><text x="260" y="207">四</text><text x="305" y="207">五</text><text x="350" y="207">六</text>
        </g>
        <polyline fill="none" stroke="#DC2626" stroke-width="2.5" points="80,58 125,58 170,66 215,90 260,90 305,82 350,58"/>
        <g fill="#DC2626">
          <polygon points="80,53 75,62 85,62"/><polygon points="125,53 120,62 130,62"/>
          <polygon points="170,61 165,70 175,70"/><polygon points="215,85 210,94 220,94"/>
          <polygon points="260,85 255,94 265,94"/><polygon points="305,77 300,86 310,86"/>
          <polygon points="350,53 345,62 355,62"/>
        </g>
        <polyline fill="none" stroke="#2563EB" stroke-width="2.5" points="80,66 125,74 170,114 215,146 260,154 305,138 350,82"/>
        <g fill="#2563EB">
          <circle cx="80" cy="66" r="4"/><circle cx="125" cy="74" r="4"/><circle cx="170" cy="114" r="4"/>
          <circle cx="215" cy="146" r="4"/><circle cx="260" cy="154" r="4"/><circle cx="305" cy="138" r="4"/><circle cx="350" cy="82" r="4"/>
        </g>
        <text x="260" y="168" text-anchor="middle" font-size="10" fill="#1D4ED8" font-weight="bold">17°C</text>
        <text x="260" y="81" text-anchor="middle" font-size="10" fill="#B91C1C" font-weight="bold">25°C</text>
      </svg>`,
      options: ['星期日，相差 1°C', '星期三，相差 7°C', '星期四，相差 8°C', '星期五，相差 7°C'],
      answer: 2,
      explanation: '星期四南部 25°C、北部 17°C，相差 25 － 17 ＝ 8°C，是整週相差最多的一天！'
    },
    {
      id: 'math-051',
      unit: 'U10',
      difficulty: 'hard',
      type: 'single',
      concept: '折線圖縱軸單位陷阱（百個）',
      conceptGroup: 'math-u10-line-chart',
      mathGeneratorKey: 'u10-line-svg',
      source: '小統領 第5回(單元8~10)',
      prompt: '下圖是餐廳去年下半年賣出排骨飯數量的折線圖（注意縱軸單位是「百個」！）。請問哪兩個「相鄰的月份」賣出的數量相差最多？相差幾個排骨飯？',
      svg: `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="400" height="220" rx="8" fill="#FFFFFF"/>
        <text x="200" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">下半年排骨飯銷售數量折線圖（單位：百個）</text>
        <g stroke="#E2E8F0" stroke-width="1">
          <line x1="55" y1="45" x2="365" y2="45"/><line x1="55" y1="75" x2="365" y2="75"/>
          <line x1="55" y1="105" x2="365" y2="105"/><line x1="55" y1="135" x2="365" y2="135"/>
          <line x1="55" y1="165" x2="365" y2="165"/>
        </g>
        <line x1="55" y1="40" x2="55" y2="188" stroke="#334155" stroke-width="2"/>
        <line x1="55" y1="188" x2="370" y2="188" stroke="#334155" stroke-width="2"/>
        <path d="M49,179 L61,176 L49,173" fill="none" stroke="#334155" stroke-width="1.8"/>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="48" y="49">45</text><text x="48" y="79">40</text><text x="48" y="109">35</text>
          <text x="48" y="139">30</text><text x="48" y="169">25</text><text x="48" y="191">0</text>
        </g>
        <text x="24" y="37" font-size="10" fill="#DC2626" font-weight="bold">(百個)</text>
        <g font-size="12" fill="#334155" text-anchor="middle">
          <text x="85" y="205">7月</text><text x="140" y="205">8月</text><text x="195" y="205">9月</text>
          <text x="250" y="205">10月</text><text x="305" y="205">11月</text><text x="360" y="205">12月</text>
        </g>
        <!-- Values (6px per 100): 7月40(75), 8月42(63), 9月31(129), 10月36(99), 11月28(147), 12月34(111) -->
        <polyline fill="none" stroke="#0D9488" stroke-width="2.8" points="85,75 140,63 195,129 250,99 305,147 360,111"/>
        <g fill="#0D9488">
          <circle cx="85" cy="75" r="4.5"/><circle cx="140" cy="63" r="4.5"/><circle cx="195" cy="129" r="4.5"/>
          <circle cx="250" cy="99" r="4.5"/><circle cx="305" cy="147" r="4.5"/><circle cx="360" cy="111" r="4.5"/>
        </g>
        <g font-size="10" font-weight="bold" fill="#0F766E" text-anchor="middle">
          <text x="85" y="67">40</text><text x="140" y="55">42</text><text x="195" y="143">31</text>
          <text x="250" y="91">36</text><text x="305" y="161">28</text><text x="360" y="103">34</text>
        </g>
      </svg>`,
      options: [
        '8 月到 9 月，相差 11 個',
        '8 月到 9 月，相差 1100 個',
        '10 月到 11 月，相差 800 個',
        '11 月到 12 月，相差 600 個'
      ],
      answer: 1,
      explanation: '大陷阱在單位「百個」！8 月是 42 百個（4200 個），9 月是 31 百個（3100 個），兩月落差最陡，相差 4200 － 3100 ＝ 1100 個！（選 11 個就是忘記看單位「百個」囉！）'
    },
    {
      id: 'math-052',
      unit: 'U10',
      difficulty: 'hard',
      type: 'single',
      concept: '折線圖最大變化區間判斷',
      conceptGroup: 'math-u10-line-chart',
      mathGeneratorKey: 'u10-line-svg',
      source: '明霖 期末成果評量',
      prompt: '某天上午 9 時到下午 5 時的氣溫紀錄依序為：\n9時 13°C → 10時 17°C → 11時 20°C → 12時 20°C → 13時 22°C → 14時 19°C → 15時 20°C → 16時 15°C → 17時 12°C。\n請問哪一個「相鄰的兩時刻」之間，溫度變化最大？',
      options: ['9 時到 10 時（上升 4°C）', '13 時到 14 時（下降 3°C）', '15 時到 16 時（下降 5°C）', '16 時到 17 時（下降 3°C）'],
      answer: 2,
      explanation: '15 時 20°C 驟降到 16 時 15°C，短短一小時內相差 5°C，是整天相鄰兩時刻中變化最劇烈（折線最陡）的區間！'
    },
    {
      id: 'math-024',
      unit: 'U10',
      difficulty: 'medium',
      type: 'fill',
      inputMode: 'numeric',
      concept: '長條圖刻度與總計計算',
      conceptGroup: 'math-u10-bar-chart',
      mathGeneratorKey: 'u10-chart-svg',
      source: '康軒門市卷 期末(第21回) 圖表題',
      prompt: '下圖是服飾店上個月各種顏色休閒上衣的銷售量長條圖（縱軸每一小格代表 10 件）。請問上個月「一共賣出」幾件休閒上衣？（只需填入數字）',
      svg: `<svg viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="380" height="210" rx="8" fill="#FFFFFF"/>
        <text x="190" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">服飾店上個月各色休閒上衣銷售量長條圖</text>
        <g stroke="#CBD5E1" stroke-width="1">
          <line x1="50" y1="45" x2="355" y2="45"/><line x1="50" y1="71" x2="355" y2="71"/>
          <line x1="50" y1="97" x2="355" y2="97"/><line x1="50" y1="123" x2="355" y2="123"/>
          <line x1="50" y1="149" x2="355" y2="149"/>
        </g>
        <g stroke="#E2E8F0" stroke-width="1" stroke-dasharray="4,3">
          <line x1="50" y1="58" x2="355" y2="58"/><line x1="50" y1="84" x2="355" y2="84"/>
          <line x1="50" y1="110" x2="355" y2="110"/><line x1="50" y1="136" x2="355" y2="136"/>
          <line x1="50" y1="162" x2="355" y2="162"/>
        </g>
        <line x1="50" y1="35" x2="50" y2="175" stroke="#334155" stroke-width="2"/>
        <line x1="50" y1="175" x2="360" y2="175" stroke="#334155" stroke-width="2"/>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="43" y="49">100</text><text x="43" y="75">80</text><text x="43" y="101">60</text>
          <text x="43" y="127">40</text><text x="43" y="153">20</text><text x="43" y="179">0</text>
        </g>
        <rect x="70" y="58" width="38" height="117" rx="3" fill="#E2E8F0" stroke="#475569" stroke-width="1.5"/>
        <text x="89" y="52" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">90</text>
        <rect x="130" y="110" width="38" height="65" rx="3" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.5"/>
        <text x="149" y="104" text-anchor="middle" font-size="11" font-weight="bold" fill="#1D4ED8">50</text>
        <rect x="190" y="162" width="38" height="13" rx="3" fill="#F87171" stroke="#B91C1C" stroke-width="1.5"/>
        <text x="209" y="156" text-anchor="middle" font-size="11" font-weight="bold" fill="#B91C1C">10</text>
        <rect x="250" y="71" width="38" height="104" rx="3" fill="#334155" stroke="#0F172A" stroke-width="1.5"/>
        <text x="269" y="65" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F172A">80</text>
        <rect x="310" y="71" width="38" height="104" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>
        <text x="329" y="65" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">80</text>
        <g font-size="12" fill="#0F172A" text-anchor="middle" font-weight="bold">
          <text x="89" y="194">白</text><text x="149" y="194">藍</text><text x="209" y="194">紅</text>
          <text x="269" y="194">黑</text><text x="329" y="194">灰</text>
        </g>
      </svg>`,
      placeholder: '輸入總件數',
      answer: ['310'],
      explanation: '90 ＋ 50 ＋ 10 ＋ 80 ＋ 80 ＝ 310（件）。'
    }
  ]
};
