window.EXAM_EXTRA = window.EXAM_EXTRA || {};

window.EXAM_EXTRA.math = [
  // ==========================================
  // 第6單元：三角形（U6，8 題）
  // ==========================================
  {
    id: 'math-ext-001',
    unit: 'U6',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '等腰三角形對摺剪半求原周長',
    conceptGroup: 'math-u6-isosceles',
    mathGeneratorKey: 'u6-isosceles-perim',
    source: '康軒校用卷 第15回 幾何壓軸題',
    isVariant: false,
    prompt: '將一個等腰三角形沿著中間虛線（邊 AC）對摺並剪成兩半，分成甲、乙兩個全等的直角三角形（如下圖）。已知甲三角形的周長是 12 公分，剪開的邊 AC 長度是 3 公分，請問「原本的等腰三角形」周長是多少公分？（只需填數字）',
    svg: `<svg viewBox="0 0 340 165" xmlns="http://www.w3.org/2000/svg" style="max-width:340px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="340" height="165" rx="8" fill="#FFFFFF"/>
      <polygon points="170,22 70,138 170,138" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
      <polygon points="170,22 170,138 270,138" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
      <line x1="170" y1="22" x2="170" y2="138" stroke="#DC2626" stroke-width="2.6" stroke-dasharray="6,4"/>
      <rect x="158" y="126" width="12" height="12" fill="none" stroke="#1E3A8A" stroke-width="1.6"/>
      <text x="170" y="16" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">A</text>
      <text x="58" y="146" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">B</text>
      <text x="170" y="155" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">C</text>
      <text x="282" y="146" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">D</text>
      <text x="132" y="112" text-anchor="middle" font-size="16" font-weight="bold" fill="#1D4ED8">甲</text>
      <text x="208" y="112" text-anchor="middle" font-size="16" font-weight="bold" fill="#B45309">乙</text>
      <rect x="174" y="68" width="52" height="20" rx="4" fill="#FEE2E2"/>
      <text x="200" y="82" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">3 公分</text>
    </svg>`,
    placeholder: '輸入原周長',
    answer: ['18'],
    explanation: '甲和乙是全等三角形，周長都是 12 公分，合起來 12 × 2 ＝ 24 公分。但中間剪開的虛線 AC（3 公分）原本在圖形「內部」，拼回原圖時要扣掉甲、乙各一條 AC：24 － 3 × 2 ＝ 24 － 6 ＝ 18（公分）！'
  },
  {
    id: 'math-ext-002',
    unit: 'U6',
    difficulty: 'hard',
    type: 'multi',
    concept: '紙張對摺剪開後三角形分類（正三角形也是銳角）',
    conceptGroup: 'math-u6-types',
    mathGeneratorKey: 'u6-triangle-type',
    source: '康軒校用卷 第15回 幾何壓軸題',
    isVariant: false,
    prompt: '將甲、乙、丙、丁四張長方形紙張對摺後（紅色虛線為對摺線），沿著藍色斜線剪下直角三角形。請問哪幾張「完全攤開」後會成為「銳角三角形」？（複選）',
    svg: `<svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" style="max-width:420px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="420" height="155" rx="8" fill="#FFFFFF"/>
      <!-- 甲 30/60 -->
      <g transform="translate(15,15)">
        <rect x="0" y="0" width="80" height="105" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <polygon points="0,10 0,105 55,105" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
        <line x1="0" y1="0" x2="0" y2="105" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,3"/>
        <text x="15" y="42" font-size="11" font-weight="bold" fill="#1E40AF">30°</text>
        <text x="27" y="99" font-size="11" font-weight="bold" fill="#1E40AF">60°</text>
        <text x="40" y="128" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">甲</text>
      </g>
      <!-- 乙 45/45 -->
      <g transform="translate(118,15)">
        <rect x="0" y="0" width="80" height="105" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <polygon points="0,35 0,105 70,105" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
        <line x1="0" y1="0" x2="0" y2="105" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,3"/>
        <text x="13" y="62" font-size="11" font-weight="bold" fill="#92400E">45°</text>
        <text x="37" y="99" font-size="11" font-weight="bold" fill="#92400E">45°</text>
        <text x="40" y="128" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">乙</text>
      </g>
      <!-- 丙 50/40 -->
      <g transform="translate(221,15)">
        <rect x="0" y="0" width="80" height="105" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <polygon points="0,42 0,105 75,105" fill="#FCE7F3" stroke="#DB2777" stroke-width="2"/>
        <line x1="0" y1="0" x2="0" y2="105" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,3"/>
        <text x="13" y="68" font-size="11" font-weight="bold" fill="#9D174D">50°</text>
        <text x="40" y="99" font-size="11" font-weight="bold" fill="#9D174D">40°</text>
        <text x="40" y="128" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">丙</text>
      </g>
      <!-- 丁 40/50 -->
      <g transform="translate(324,15)">
        <rect x="0" y="0" width="80" height="105" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <polygon points="0,25 0,105 67,105" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
        <line x1="0" y1="0" x2="0" y2="105" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,3"/>
        <text x="14" y="54" font-size="11" font-weight="bold" fill="#166534">40°</text>
        <text x="34" y="99" font-size="11" font-weight="bold" fill="#166534">50°</text>
        <text x="40" y="128" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">丁</text>
      </g>
    </svg>`,
    options: ['甲', '乙', '丙', '丁'],
    answer: [0, 3],
    explanation: '沿對摺線攤開後，頂角會變成原來的 2 倍：\n• 甲：頂角 30°×2＝60°（三個角都是 60° 的正三角形，也是「銳角三角形」！）\n• 乙：頂角 45°×2＝90°（等腰直角三角形）\n• 丙：頂角 50°×2＝100°（鈍角三角形）\n• 丁：頂角 40°×2＝80°、兩底角各 50°（三個角都小於 90°，是「銳角三角形」！）\n所以選「甲、丁」！'
  },
  {
    id: 'math-ext-003',
    unit: 'U6',
    difficulty: 'hard',
    type: 'single',
    concept: '翻轉鈍角全等三角形的對應邊與對應角',
    conceptGroup: 'math-u6-congruent',
    mathGeneratorKey: 'u6-congruent',
    source: '康軒重點複習 第6單元',
    isVariant: false,
    prompt: '如下圖，△ABC 和 △DEF 是兩個全等的鈍角三角形。已知 AB＝3.2 公分、BC＝8 公分、AC＝6 公分，且 ∠D＝20°、∠E＝120°、∠F＝40°。請問下列哪一個敘述是「錯誤」的？',
    svg: `<svg viewBox="0 0 360 195" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="360" height="195" rx="8" fill="#FFFFFF"/>
      <!-- 上方 △ABC：C(45,82) B(305,82) A(220,30) -->
      <polygon points="45,82 305,82 220,30" fill="#DBEAFE" stroke="#1E40AF" stroke-width="2.4"/>
      <text x="220" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#1E3A8A">A</text>
      <text x="315" y="87" font-size="14" font-weight="bold" fill="#1E3A8A">B</text>
      <text x="32" y="87" font-size="14" font-weight="bold" fill="#1E3A8A">C</text>
      <!-- 下方翻轉 △DEF：D(45,172) E(230,172) F(285,112) -->
      <polygon points="45,172 230,172 285,112" fill="#FEF3C7" stroke="#B45309" stroke-width="2.4"/>
      <text x="32" y="177" font-size="14" font-weight="bold" fill="#92400E">D</text>
      <text x="234" y="187" font-size="14" font-weight="bold" fill="#92400E">E</text>
      <text x="292" y="114" font-size="14" font-weight="bold" fill="#92400E">F</text>
    </svg>`,
    options: [
      '邊 ED 的長度是 6 公分',
      '∠A 的對應角是 ∠E，度數是 120°',
      '邊 EF 的長度是 3.2 公分',
      '∠B 的對應角是 ∠D，度數是 20°'
    ],
    answer: 3,
    explanation: '先找最明顯的鈍角與最長邊！鈍角 ∠A 對應鈍角 ∠E（120°）；最長邊 BC 對應最長邊 FD（8 公分）；最短邊 AB 對應最短邊 EF（3.2 公分），所以頂點對應是 A↔E、B↔F、C↔D！因此 ∠B 對應的是 ∠F（40°），不是 ∠D（20°）！'
  },
  {
    id: 'math-ext-004',
    unit: 'U6',
    difficulty: 'medium',
    type: 'fill',
    inputMode: 'numeric',
    concept: '全等直角三角形旋轉90度求對應邊長和',
    conceptGroup: 'math-u6-congruent',
    mathGeneratorKey: 'u6-congruent',
    source: '康軒校用卷 第13回 期末',
    isVariant: false,
    prompt: '如下圖，甲（△ABC）和乙（△DEF）是全等直角三角形，乙是將甲逆時針旋轉 90° 後的圖形（∠B＝∠F＝90°）。已知 AB＝9 公分、BC＝12 公分、AC＝15 公分，請問乙圖中「邊 DE ＋ 邊 DF」一共是多少公分？（只需填數字）',
    svg: `<svg viewBox="0 0 380 165" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="380" height="165" rx="8" fill="#FFFFFF"/>
      <!-- 甲 △ABC: B(45,135), A(45,45), C(165,135) -->
      <polygon points="45,45 45,135 165,135" fill="#DBEAFE" stroke="#1E40AF" stroke-width="2.4"/>
      <rect x="45" y="123" width="12" height="12" fill="none" stroke="#1E40AF" stroke-width="1.8"/>
      <text x="36" y="42" font-size="14" font-weight="bold" fill="#1E3A8A">A</text>
      <text x="32" y="144" font-size="14" font-weight="bold" fill="#1E3A8A">B</text>
      <text x="172" y="144" font-size="14" font-weight="bold" fill="#1E3A8A">C</text>
      <text x="82" y="114" font-size="15" font-weight="bold" fill="#1D4ED8">甲</text>
      <text x="24" y="94" font-size="11" fill="#334155">9</text>
      <text x="105" y="152" font-size="11" fill="#334155">12</text>
      <text x="112" y="82" font-size="11" fill="#334155">15</text>
      <!-- 乙 △DEF (逆時針90°): F(325,135), E(235,135), D(325,15) -->
      <polygon points="235,135 325,135 325,20" fill="#FEF3C7" stroke="#B45309" stroke-width="2.4"/>
      <rect x="313" y="123" width="12" height="12" fill="none" stroke="#B45309" stroke-width="1.8"/>
      <text x="331" y="25" font-size="14" font-weight="bold" fill="#92400E">D</text>
      <text x="220" y="144" font-size="14" font-weight="bold" fill="#92400E">E</text>
      <text x="331" y="144" font-size="14" font-weight="bold" fill="#92400E">F</text>
      <text x="288" y="112" font-size="15" font-weight="bold" fill="#B45309">乙</text>
    </svg>`,
    placeholder: '輸入公分數',
    answer: ['27'],
    explanation: '逆時針旋轉 90° 後，短直角邊 AB 對應 EF（9 公分），長直角邊 BC 對應 DF（12 公分），斜邊 AC 對應 DE（15 公分）。所以 DE ＋ DF ＝ 15 ＋ 12 ＝ 27（公分）。'
  },
  {
    id: 'math-ext-005',
    unit: 'U6',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '對摺剪開求等腰三角形底角度數',
    conceptGroup: 'math-u6-isosceles',
    mathGeneratorKey: 'u6-isosceles-angle',
    source: '康軒重點複習 第6單元',
    isVariant: false,
    prompt: '將一張長方形紙對摺後（紅色虛線為對摺線），沿著藍色斜線剪下一個直角三角形並完全攤開，形成一個等腰三角形。已知斜線與對摺線的夾角為 55°，請問攤開後這個等腰三角形的「一個底角」是幾度？（只需填數字）',
    svg: `<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg" style="max-width:260px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="260" height="150" rx="8" fill="#FFFFFF"/>
      <rect x="65" y="18" width="130" height="110" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.6"/>
      <polygon points="65,42 65,128 188,128" fill="#E0E7FF" stroke="#4338CA" stroke-width="2.4"/>
      <line x1="65" y1="15" x2="65" y2="132" stroke="#DC2626" stroke-width="2.6" stroke-dasharray="6,4"/>
      <rect x="65" y="116" width="12" height="12" fill="none" stroke="#4338CA" stroke-width="1.6"/>
      <text x="58" y="75" text-anchor="end" font-size="11" font-weight="bold" fill="#DC2626">對摺線</text>
      <text x="80" y="74" font-size="13" font-weight="bold" fill="#312E81">55°</text>
      <text x="150" y="121" font-size="13" font-weight="bold" fill="#B91C1C">？°</text>
    </svg>`,
    placeholder: '輸入度數',
    answer: ['35'],
    explanation: '方法一：攤開後頂角＝55° × 2 ＝ 110°，兩個底角相等，故一個底角＝(180° － 110°) ÷ 2 ＝ 70° ÷ 2 ＝ 35°。\n方法二：直接看對摺時的直角三角形，底角＝180° － 90° － 55° ＝ 35°！'
  },
  {
    id: 'math-ext-006',
    unit: 'U6',
    difficulty: 'hard',
    type: 'single',
    concept: '等腰三角形與正三角形進階觀念辨析',
    conceptGroup: 'math-u6-types',
    mathGeneratorKey: 'u6-triangle-type',
    source: '康軒校用卷 第6單元',
    isVariant: false,
    prompt: '關於三角形的分類與性質，下列哪一個敘述是「正確」的？',
    options: [
      '等腰三角形的兩個底角，一定都是銳角',
      '正三角形的三條邊都一樣長，所以它不是等腰三角形',
      '鈍角三角形只有一個鈍角，銳角三角形也只有一個銳角',
      '等腰三角形的頂角一定是銳角'
    ],
    answer: 0,
    explanation: '三角形三個內角和是 180°，如果兩個底角是直角（90°）或鈍角（＞90°），光兩個底角加起來就會大於或等於 180°，根本無法圍成三角形！所以等腰三角形的兩個底角一定都是銳角（＜90°）。另外，正三角形是特殊的等腰三角形；銳角三角形有「三個」銳角；等腰三角形的頂角可以是銳角、直角或鈍角。'
  },
  {
    id: 'math-ext-007',
    unit: 'U6',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '複合圖形三角形個數計算',
    conceptGroup: 'math-u6-types',
    mathGeneratorKey: 'u6-triangle-type',
    source: '康軒重點複習 第6單元 延伸進階',
    isVariant: false,
    prompt: '觀察下方的複合三角形（由頂點 A 向底邊 BC 畫出兩條線段），請問整個圖形中「一共可以數出」幾個大小不同的三角形？（別忘了把相鄰小塊合併起來算喔！只需填數字）',
    svg: `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg" style="max-width:320px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="320" height="155" rx="8" fill="#FFFFFF"/>
      <polygon points="160,22 40,132 280,132" fill="#EFF6FF" stroke="#1E40AF" stroke-width="2.5"/>
      <line x1="160" y1="22" x2="120" y2="132" stroke="#1E40AF" stroke-width="2.2"/>
      <line x1="160" y1="22" x2="205" y2="132" stroke="#1E40AF" stroke-width="2.2"/>
      <text x="160" y="16" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">A</text>
      <text x="30" y="142" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">B</text>
      <text x="120" y="148" text-anchor="middle" font-size="13" font-weight="bold" fill="#475569">D</text>
      <text x="205" y="148" text-anchor="middle" font-size="13" font-weight="bold" fill="#475569">E</text>
      <text x="290" y="142" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">C</text>
      <text x="102" y="114" text-anchor="middle" font-size="13" font-weight="bold" fill="#2563EB">①</text>
      <text x="162" y="114" text-anchor="middle" font-size="13" font-weight="bold" fill="#2563EB">②</text>
      <text x="222" y="114" text-anchor="middle" font-size="13" font-weight="bold" fill="#2563EB">③</text>
    </svg>`,
    placeholder: '輸入三角形總數',
    answer: ['6'],
    explanation: '依塊數分類來數才不會漏：\n• 1 塊組成：①、②、③ → 共 3 個\n• 2 塊合併：①＋②、②＋③ → 共 2 個\n• 3 塊合併：①＋②＋③（整個大三角形） → 共 1 個\n合計：3 ＋ 2 ＋ 1 ＝ 6（個）！'
  },
  {
    id: 'math-ext-008',
    unit: 'U6',
    difficulty: 'medium',
    type: 'fill',
    inputMode: 'numeric',
    concept: '等腰三角形已知頂角求底角',
    conceptGroup: 'math-u6-isosceles',
    mathGeneratorKey: 'u6-isosceles-angle',
    source: '康軒校用卷 第6單元',
    isVariant: false,
    prompt: '一個等腰三角形的「頂角」是 70°，請問它的其中一個「底角」是幾度？（只需填數字）',
    placeholder: '輸入度數',
    answer: ['55'],
    explanation: '三角形內角和是 180°，先扣掉頂角 70°：180° － 70° ＝ 110°。等腰三角形的兩個底角相等，所以一個底角＝110° ÷ 2 ＝ 55°。'
  },

  // ==========================================
  // 第7單元：小數（U7，8 題）
  // ==========================================
  {
    id: 'math-ext-009',
    unit: 'U7',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'decimal',
    concept: '小數位值雙重進位組合',
    conceptGroup: 'math-u7-compose',
    mathGeneratorKey: 'u7-decimal-compose',
    source: '康軒校用卷 第7單元',
    isVariant: false,
    prompt: '「3 個 10、34 個 0.1 和 10 個 0.01」合起來是多少？（小心 34 個 0.1 和 10 個 0.01 都要進位喔！）',
    placeholder: '輸入最簡小數',
    answer: ['33.5', '33.50'],
    explanation: '分別換算再相加：3 個 10＝30；34 個 0.1＝3.4；10 個 0.01＝0.1。合起來是 30 ＋ 3.4 ＋ 0.1 ＝ 33.5！'
  },
  {
    id: 'math-ext-010',
    unit: 'U7',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'decimal',
    concept: '小數位值整十進位組合',
    conceptGroup: 'math-u7-compose',
    mathGeneratorKey: 'u7-decimal-compose',
    source: '康軒校用卷 第15回',
    isVariant: false,
    prompt: '「10 個 1、30 個 0.1 和 50 個 0.01」合起來是多少？（答案化成最簡小數）',
    placeholder: '輸入最簡小數',
    answer: ['13.5', '13.50'],
    explanation: '10 個 1＝10；30 個 0.1＝3；50 個 0.01＝0.5。全部加起來：10 ＋ 3 ＋ 0.5 ＝ 13.5！（小心不要誤寫成 10.3050！）'
  },
  {
    id: 'math-ext-011',
    unit: 'U7',
    difficulty: 'hard',
    type: 'single',
    concept: '進位小數換算與大小排序',
    conceptGroup: 'math-u7-compose',
    mathGeneratorKey: 'u7-decimal-compose',
    source: '康軒校用卷 第15回',
    isVariant: false,
    prompt: '有甲、乙、丙三個小數：\n• 甲：6 個 1 和 17 個 0.1 合起來的數\n• 乙：7 個 1 和 64 個 0.01 合起來的數\n• 丙：6 個 1、12 個 0.1 和 9 個 0.01 合起來的數\n請問將這三個數「由大到小」排列，下列哪一項正確？',
    options: [
      '乙 ＞ 甲 ＞ 丙',
      '甲 ＞ 乙 ＞ 丙',
      '丙 ＞ 乙 ＞ 甲',
      '乙 ＞ 丙 ＞ 甲'
    ],
    answer: 1,
    explanation: '先把三個數進位寫清楚再比較：\n• 甲＝6 ＋ 1.7 ＝ 7.7（＝7.70）\n• 乙＝7 ＋ 0.64 ＝ 7.64\n• 丙＝6 ＋ 1.2 ＋ 0.09 ＝ 7.29\n因為 7.70 ＞ 7.64 ＞ 7.29，所以由大到小是「甲 ＞ 乙 ＞ 丙」！'
  },
  {
    id: 'math-ext-012',
    unit: 'U7',
    difficulty: 'hard',
    type: 'multi',
    concept: '含未知數字的小數大小推理',
    conceptGroup: 'math-u7-blank-compare',
    mathGeneratorKey: 'u7-decimal-blank',
    source: '康軒校用卷 第7單元 進階改編',
    isVariant: false,
    prompt: '下列各組小數中，符號「？」代表 0～9 的任意一個數字。請問哪幾組「不需要知道『？』是多少，就一定可以確定左右大小關係」？（複選）',
    options: [
      '9.3？  和  9.29',
      '13.05  和  13.1？',
      '5.4？  和  5.45',
      '8.？1  和  8.52'
    ],
    answer: [0, 1],
    explanation: '比較小數要從左往右看：\n• 「9.3？ 和 9.29」：十分位 3 ＞ 2，無論？填 0～9 哪個數，左邊都一定大於右邊！\n• 「13.05 和 13.1？」：十分位 0 ＜ 1，無論？填什麼，右邊都一定大於左邊！\n• 「5.4？ 和 5.45」與「8.？1 和 8.52」會隨？的數字改變大小方向，無法確定。'
  },
  {
    id: 'math-ext-013',
    unit: 'U7',
    difficulty: 'medium',
    type: 'fill',
    inputMode: 'decimal',
    concept: '跨整數進位二位小數數列',
    conceptGroup: 'math-u7-decimal-calc',
    mathGeneratorKey: 'u7-decimal-sub',
    source: '康軒校用卷 第13回 期末',
    isVariant: false,
    prompt: '按照規律填填看：\n9.94 → 9.96 → 9.98 → （　　） → （ ★ ）\n請問「★」的位置應該填入哪一個小數？',
    placeholder: '小心 0 的位置！',
    answer: ['10.02'],
    explanation: '相鄰兩數每次增加 0.02：\n9.98 ＋ 0.02 ＝ 10（即 10.00），再加 0.02 ＝ 10.02！（大陷阱：千萬不要把 9.98＋0.02 寫成 9.100，也不要把 10＋0.02 寫成 10.2！）'
  },
  {
    id: 'math-ext-014',
    unit: 'U7',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'decimal',
    concept: '小數反敘述應用（減少變加法）',
    conceptGroup: 'math-u7-decimal-word',
    mathGeneratorKey: 'u7-decimal-compare-chain',
    source: '康軒校用卷 第15回',
    isVariant: false,
    prompt: '姐姐持續慢跑一個月後，這個月的體重是 47.7 公斤，比上個月「減少」了 2.25 公斤。請問姐姐「上個月」的體重是幾公斤？（只需填數字）',
    placeholder: '輸入公斤數',
    answer: ['49.95'],
    explanation: '別看到「減少」就用減法！這個月比上個月少 2.25 公斤，代表上個月比較重，要把減掉的加回來：47.70 ＋ 2.25 ＝ 49.95（公斤）。（驗算：49.95 － 2.25 ＝ 47.70！）'
  },
  {
    id: 'math-ext-015',
    unit: 'U7',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'decimal',
    concept: '公分與公尺混單位小數減法',
    conceptGroup: 'math-u7-unit-decimal',
    mathGeneratorKey: 'u7-decimal-unit',
    source: '康軒校用卷 第15回',
    isVariant: false,
    prompt: '哥哥剛出生時的身高是 51 公分，現在的身高是 1.83 公尺。請問從出生到現在，哥哥一共長高了「幾公尺」？（只需填數字）',
    placeholder: '輸入公尺數',
    answer: ['1.32'],
    explanation: '先統一單位成公尺！1 公尺＝100 公分，所以 51 公分＝0.51 公尺。長高了：1.83 － 0.51 ＝ 1.32（公尺）。'
  },
  {
    id: 'math-ext-016',
    unit: 'U7',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'decimal',
    concept: '小數多項連加與湊整數巧算',
    conceptGroup: 'math-u7-decimal-word',
    mathGeneratorKey: 'u7-decimal-word',
    source: '康軒重點複習 第7單元 素養應用',
    isVariant: false,
    passage: '文具重量表：\n• 筆記本：每本 0.38 公斤\n• 字典：每本 1.45 公斤\n• 鉛筆盒：每個 0.27 公斤',
    prompt: '小安的空書包重 0.9 公斤，他把「1 本筆記本、1 本字典和 1 個鉛筆盒」全部放進書包裡，請問裝好後的書包「總共重幾公斤」？（結果為整數時直接填整數）',
    placeholder: '輸入公斤數',
    answer: ['3', '3.0', '3.00'],
    explanation: '把空書包和三樣物品重量全部相加：0.90 ＋ 0.38 ＋ 1.45 ＋ 0.27 ＝ 1.28 ＋ 1.72 ＝ 3.00 ＝ 3（公斤）！（注意 0.9 要補 0 對齊小數點！）'
  },

  // ==========================================
  // 第8單元：整數四則計算（U8，8 題）
  // ==========================================
  {
    id: 'math-ext-017',
    unit: 'U8',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '生活素養壓軸：優惠條件與兩步驟併式',
    conceptGroup: 'math-u8-word',
    mathGeneratorKey: 'u8-word-save',
    source: '康軒校用卷 第13回 期末素養壓軸',
    isVariant: false,
    passage: '主題樂園門票售價表：\n• 成人票：899 元\n• 學生票：799 元\n• 兒童票：500 元\n★ 春節優惠方案：「每 2 位成人同行，可享 1 位兒童免費入場！」',
    prompt: '叔叔一家春節期間去主題樂園玩，同行共有「5 位成人」和「3 位兒童」。善用春節優惠後，買門票最少一共要花多少元？（只需填數字）',
    placeholder: '輸入總金額',
    answer: ['4995'],
    explanation: '先算免費兒童人數：5 位成人每 2 人為一組，5 ÷ 2 ＝ 2（組）餘 1 人，所以有 2 位兒童免費，只需要買 3 － 2 ＝ 1 張兒童票！\n總金額＝899 × 5 ＋ 500 × 1 ＝ 4495 ＋ 500 ＝ 4995（元）！'
  },
  {
    id: 'math-ext-018',
    unit: 'U8',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '時間單位「一年半」與四則應用',
    conceptGroup: 'math-u8-word',
    mathGeneratorKey: 'u8-word-save',
    source: '康軒校用卷 第9單元(四則②)',
    isVariant: false,
    prompt: '智興想買一臺 6000 元的果汁機，他每個月固定存 250 元，已經存了「一年半」，請問他「還差」多少元才夠買？（只需填數字）',
    placeholder: '輸入還差金額',
    answer: ['1500'],
    explanation: '關鍵在單位換算：「一年半」＝12 ＋ 6 ＝ 18 個月！\n列併式：6000 － 250 × 18 ＝ 6000 － 4500 ＝ 1500（元）。'
  },
  {
    id: 'math-ext-019',
    unit: 'U8',
    difficulty: 'hard',
    type: 'single',
    concept: '雙重減法括號列式大陷阱',
    conceptGroup: 'math-u8-bracket-rule',
    mathGeneratorKey: 'u8-equiv-rule',
    source: '康軒校用卷 第9單元(四則②)',
    isVariant: false,
    prompt: '一箱保久乳原價 290 元，週年慶期間每箱便宜 91 元。爸爸付了一張 500 元鈔票買一箱保久乳，可以找回多少元？請問下面哪一個「併式與答案」完全正確？',
    options: [
      '500 － 290 － 91 ＝ 119（元）',
      '500 － (290 － 91) ＝ 301（元）',
      '500 － (290 ＋ 91) ＝ 119（元）',
      '500 － 290 ＋ 91 ＝ 119（元）'
    ],
    answer: 1,
    explanation: '要先算出優惠後的價錢（290 － 91 ＝ 199 元），再用 500 元去扣，所以一定要加括號：500 － (290 － 91) ＝ 500 － 199 ＝ 301（元）！（如果不加括號寫成 500 － 290 － 91，會變成再多扣 91 元而大錯特錯！）'
  },
  {
    id: 'math-ext-020',
    unit: 'U8',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '逆向推理應用題（差額滿袋）',
    conceptGroup: 'math-u8-word',
    mathGeneratorKey: 'u8-word-bracket',
    source: '康軒校用卷 第8單元(四則①)',
    isVariant: false,
    prompt: '一袋衛生紙有 24 包，工廠昨天生產的衛生紙「再多 16 包」就可以剛好裝滿 67 袋。請問工廠昨天實際生產了幾包衛生紙？（只需填數字）',
    placeholder: '輸入實際包數',
    answer: ['1592'],
    explanation: '小心反敘述！「再多 16 包才夠裝滿 67 袋」代表目前「少 16 包」，不是加 16！\n列式：24 × 67 － 16 ＝ 1608 － 16 ＝ 1592（包）。'
  },
  {
    id: 'math-ext-021',
    unit: 'U8',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '先乘後加防湊整數陷阱',
    conceptGroup: 'math-u8-calc',
    mathGeneratorKey: 'u8-order-ops',
    source: '康軒校用卷 第8單元(四則①)',
    isVariant: false,
    prompt: '算算看（小心不要掉進先加湊整數的陷阱喔！）：\n225 ＋ 125 × 8 ＝（　　）',
    placeholder: '輸入整數',
    answer: ['1225'],
    explanation: '先乘除後加減！一定要先算 125 × 8 ＝ 1000，再算 225 ＋ 1000 ＝ 1225！（最常見錯誤是先算 225 ＋ 125 ＝ 350 再乘 8！）'
  },
  {
    id: 'math-ext-022',
    unit: 'U8',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '乘除混合由左而右計算陷阱',
    conceptGroup: 'math-u8-calc',
    mathGeneratorKey: 'u8-order-ops',
    source: '康軒重點複習 第8單元',
    isVariant: false,
    prompt: '算算看（只有乘和除且沒有括號時，規則是什麼？）：\n120 ÷ 5 × 12 ＝（　　）',
    placeholder: '輸入整數',
    answer: ['288'],
    explanation: '乘和除同級，沒有括號時必須「由左而右」依序計算：先算 120 ÷ 5 ＝ 24，再算 24 × 12 ＝ 288！（絕不能先算 5 × 12 ＝ 60 再用 120 除！）'
  },
  {
    id: 'math-ext-023',
    unit: 'U8',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '括號在除數的合購求單價',
    conceptGroup: 'math-u8-word',
    mathGeneratorKey: 'u8-word-bracket',
    source: '康軒重點複習 第8單元',
    isVariant: false,
    prompt: '服飾店 T 恤單一特價，哥哥買了 3 件，姐姐買了 4 件，兩人一共付了 1043 元。請問「一件 T 恤」賣多少元？（只需填數字）',
    placeholder: '輸入單價',
    answer: ['149'],
    explanation: '先算兩人總共買了幾件：3 ＋ 4 ＝ 7（件），再平分總金額：1043 ÷ (3 ＋ 4) ＝ 1043 ÷ 7 ＝ 149（元）。'
  },
  {
    id: 'math-ext-024',
    unit: 'U8',
    difficulty: 'medium',
    type: 'fill',
    inputMode: 'numeric',
    concept: '先減固定費用再平分求單價',
    conceptGroup: 'math-u8-word',
    mathGeneratorKey: 'u8-word-bracket',
    source: '康軒校用卷 第16回',
    isVariant: false,
    prompt: '一個茶壺和 6 個相同杯子的總售價是 1440 元，已知一個茶壺賣 540 元，請問「一個杯子」是多少元？（只需填數字）',
    placeholder: '輸入杯子單價',
    answer: ['150'],
    explanation: '先從總價扣掉茶壺的價錢，再除以 6 個杯子：(1440 － 540) ÷ 6 ＝ 900 ÷ 6 ＝ 150（元）。'
  },

  // ==========================================
  // 第9單元：分數（U9，8 題）
  // ==========================================
  {
    id: 'math-ext-025',
    unit: 'U9',
    difficulty: 'hard',
    type: 'single',
    concept: '分子固定的所有假分數個數（易混淆陷阱）',
    conceptGroup: 'math-u9-frac-type',
    mathGeneratorKey: 'u9-frac-range',
    source: '康軒重點複習 第9單元',
    isVariant: false,
    prompt: '在分母是正整數的分數中，「分子是 7」的「假分數」一共有幾個？（小心不要和「分母是 7 的真分數」搞混喔！）',
    options: ['6 個', '7 個', '8 個', '無限多個'],
    answer: 1,
    explanation: '假分數的條件是「分子大於或等於分母」！當分子固定是 7 時，分母只能是 1、2、3、4、5、6、7，也就是 7/1、7/2、7/3、7/4、7/5、7/6、7/7，一共有「7 個」！（別漏掉 7/7 也是假分數！）'
  },
  {
    id: 'math-ext-026',
    unit: 'U9',
    difficulty: 'hard',
    type: 'fill',
    concept: '帶分數乘整數（隱藏時間單位：一星期＝7天）',
    conceptGroup: 'math-u9-frac-mul',
    mathGeneratorKey: 'u9-fraction-mul',
    source: '康軒重點複習 第9單元',
    isVariant: false,
    prompt: '媽媽每天煮飯要用掉 2又3/4 杯白米，請問「一星期」一共要用掉多少杯白米？（答案用帶分數表示，格式如：2又1/3）',
    placeholder: '格式如：2又1/3',
    answer: ['19又1/4', '19 1/4'],
    explanation: '一星期＝7 天！先把 2又3/4 化成假分數 11/4，再乘以 7：11/4 × 7 ＝ 77/4 ＝ 19又1/4（杯）。'
  },
  {
    id: 'math-ext-027',
    unit: 'U9',
    difficulty: 'hard',
    type: 'fill',
    concept: '帶分數進位加法',
    conceptGroup: 'math-u9-frac-add',
    mathGeneratorKey: 'u9-fraction-borrow',
    source: '康軒校用卷 第16回',
    isVariant: false,
    prompt: '算算看，答案的分數部分若為假分數要記得進位化成帶分數：\n5又7/11 ＋ 7又8/11 ＝（　　）',
    placeholder: '格式如：2又1/3',
    answer: ['13又4/11', '13 4/11'],
    explanation: '整數相加 5 ＋ 7 ＝ 12，分數相加 7/11 ＋ 8/11 ＝ 15/11 ＝ 1又4/11，合起來是 12 ＋ 1又4/11 ＝ 13又4/11！'
  },
  {
    id: 'math-ext-028',
    unit: 'U9',
    difficulty: 'medium',
    type: 'fill',
    concept: '整數借1減帶分數',
    conceptGroup: 'math-u9-frac-sub',
    mathGeneratorKey: 'u9-fraction-borrow',
    source: '康軒校用卷 第16回',
    isVariant: false,
    prompt: '算算看，答案用帶分數表示：\n10 － 3又1/6 ＝（　　）',
    placeholder: '格式如：2又1/3',
    answer: ['6又5/6', '6 5/6'],
    explanation: '把整數 10 借 1 改寫成 9又6/6，再相減：9又6/6 － 3又1/6 ＝ 6又5/6。'
  },
  {
    id: 'math-ext-029',
    unit: 'U9',
    difficulty: 'hard',
    type: 'fill',
    concept: '帶分數乘整數（大分子化帶分數）',
    conceptGroup: 'math-u9-frac-mul',
    mathGeneratorKey: 'u9-fraction-mul',
    source: '康軒校用卷 第16回',
    isVariant: false,
    prompt: '算算看，答案用帶分數表示：\n3又3/4 × 9 ＝（　　）',
    placeholder: '格式如：2又1/3',
    answer: ['33又3/4', '33 3/4'],
    explanation: '先把帶分數化成假分數：3又3/4 ＝ 15/4，再乘以 9：15/4 × 9 ＝ 135/4 ＝ 33又3/4！（或分開算：3×9 ＋ 3/4×9 ＝ 27 ＋ 27/4 ＝ 27 ＋ 6又3/4 ＝ 33又3/4。）'
  },
  {
    id: 'math-ext-030',
    unit: 'U9',
    difficulty: 'hard',
    type: 'single',
    concept: '假分數、整數與帶分數綜合大小比較',
    conceptGroup: 'math-u9-frac-type',
    mathGeneratorKey: 'u9-frac-convert',
    source: '康軒重點複習 第9單元',
    isVariant: false,
    prompt: '下列四組分數大小比較中，哪一組填入的符號是「錯誤」的？',
    options: [
      '1又5/8 ＜ 15/8',
      '6 ＝ 138/23',
      '25/9 ＞ 1又8/9',
      '2 ＜ 27/14'
    ],
    answer: 3,
    explanation: '逐一換算驗證：\n• 1又5/8 ＝ 13/8 ＜ 15/8（正確）\n• 23 × 6 ＝ 138，所以 138/23 ＝ 6（正確）\n• 25/9 ＝ 2又7/9 ＞ 1又8/9（正確）\n• 2 ＝ 28/14，比 27/14 大！所以應該填「＞」，填「＜」是錯的！'
  },
  {
    id: 'math-ext-031',
    unit: 'U9',
    difficulty: 'hard',
    type: 'fill',
    concept: '帶分數與假分數加減兩步驟綜合應用',
    conceptGroup: 'math-u9-frac-sub',
    mathGeneratorKey: 'u9-fraction-borrow',
    source: '康軒校用卷 第10單元 進階改編',
    isVariant: false,
    passage: '大瓶飲料容量表：\n• 鮮奶：3又1/4 公升\n• 果汁：2又3/4 公升\n• 紅茶：5/4 公升',
    prompt: '媽媽買了「1 瓶鮮奶」和「1 瓶紅茶」倒進大水壺裡，小朋友喝掉「相當於 1 瓶果汁」的容量後，水壺裡還剩下多少公升？（用帶分數表示，格式如：2又1/3）',
    placeholder: '格式如：2又1/3',
    answer: ['1又3/4', '1 3/4'],
    explanation: '先算鮮奶＋紅茶：3又1/4 ＋ 5/4 ＝ 3又1/4 ＋ 1又1/4 ＝ 4又2/4 公升。\n再借位減去果汁 2又3/4 公升：4又2/4 － 2又3/4 ＝ 3又6/4 － 2又3/4 ＝ 1又3/4（公升）！'
  },
  {
    id: 'math-ext-032',
    unit: 'U9',
    difficulty: 'medium',
    type: 'fill',
    inputMode: 'numeric',
    concept: '帶分數加假分數湊成整數',
    conceptGroup: 'math-u9-frac-add',
    mathGeneratorKey: 'u9-frac-reverse',
    source: '康軒校用卷 第13回 期末',
    isVariant: false,
    prompt: '算算看（結果若剛好為整數，請直接填入整數）：\n2又1/6 ＋ 23/6 ＝（　　）',
    placeholder: '輸入整數',
    answer: ['6'],
    explanation: '先把假分數 23/6 化成帶分數 3又5/6，再相加：2又1/6 ＋ 3又5/6 ＝ 5又6/6 ＝ 6！'
  },

  // ==========================================
  // 第10單元：統計圖（U10，8 題）
  // ==========================================
  {
    id: 'math-ext-033',
    unit: 'U10',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '橫式長條圖判讀結合四則運算求總額',
    conceptGroup: 'math-u10-bar-chart',
    mathGeneratorKey: 'u10-chart-svg',
    source: '康軒校用卷 第13回 期末壓軸圖表',
    isVariant: false,
    prompt: '下圖是小華班上每位同學愛心捐款金額的橫式長條圖。請問全班同學「一共捐款」了多少元？（請讀出每種金額的人數後計算總和，只需填數字）',
    svg: `<svg viewBox="0 0 400 215" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="400" height="215" rx="8" fill="#FFFFFF"/>
      <text x="200" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">小華班上同學愛心捐款金額長條圖</text>
      <g stroke="#E2E8F0" stroke-width="1">
        <line x1="115" y1="35" x2="115" y2="178"/><line x1="165" y1="35" x2="165" y2="178"/>
        <line x1="215" y1="35" x2="215" y2="178"/><line x1="265" y1="35" x2="265" y2="178"/>
        <line x1="315" y1="35" x2="315" y2="178"/><line x1="365" y1="35" x2="365" y2="178"/>
      </g>
      <line x1="65" y1="35" x2="65" y2="178" stroke="#334155" stroke-width="2"/>
      <line x1="65" y1="178" x2="372" y2="178" stroke="#334155" stroke-width="2"/>
      <g font-size="11" fill="#475569" text-anchor="middle">
        <text x="65" y="194">0</text><text x="115" y="194">2</text><text x="165" y="194">4</text>
        <text x="215" y="194">6</text><text x="265" y="194">8</text><text x="315" y="194">10</text>
        <text x="365" y="194">12</text><text x="382" y="194" font-weight="bold">(人)</text>
      </g>
      <g font-size="11" fill="#0F172A" text-anchor="end" font-weight="bold">
        <text x="58" y="55">250元</text><text x="58" y="83">200元</text><text x="58" y="111">150元</text>
        <text x="58" y="139">100元</text><text x="58" y="167">50元</text>
      </g>
      <!-- 25px per person -->
      <rect x="65" y="42" width="200" height="18" rx="3" fill="#3B82F6"/>
      <text x="271" y="55" font-size="11" font-weight="bold" fill="#1D4ED8">8人</text>
      <rect x="65" y="70" width="150" height="18" rx="3" fill="#60A5FA"/>
      <text x="221" y="83" font-size="11" font-weight="bold" fill="#1D4ED8">6人</text>
      <rect x="65" y="98" width="250" height="18" rx="3" fill="#2563EB"/>
      <text x="321" y="111" font-size="11" font-weight="bold" fill="#1E40AF">10人</text>
      <rect x="65" y="126" width="100" height="18" rx="3" fill="#93C5FD"/>
      <text x="171" y="139" font-size="11" font-weight="bold" fill="#1D4ED8">4人</text>
      <rect x="65" y="154" width="150" height="18" rx="3" fill="#60A5FA"/>
      <text x="221" y="167" font-size="11" font-weight="bold" fill="#1D4ED8">6人</text>
    </svg>`,
    placeholder: '輸入捐款總額',
    answer: ['5400'],
    explanation: '把每個金額乘上對應人數再加總：\n• 50 × 6 ＝ 300\n• 100 × 4 ＝ 400\n• 150 × 10 ＝ 1500\n• 200 × 6 ＝ 1200\n• 250 × 8 ＝ 2000\n總捐款金額＝300 ＋ 400 ＋ 1500 ＋ 1200 ＋ 2000 ＝ 5400（元）！'
  },
  {
    id: 'math-ext-034',
    unit: 'U10',
    difficulty: 'hard',
    type: 'single',
    concept: '堆疊式複式長條圖判讀（防高度視覺陷阱）',
    conceptGroup: 'math-u10-bar-chart',
    mathGeneratorKey: 'u10-chart-svg',
    source: '康軒重點複習 第10單元 壓軸圖表',
    isVariant: false,
    prompt: '下圖是四年級男、女生喜歡各種休閒活動人數的「堆疊長條圖」（下方藍色是男生，上方粉紅色是女生，頂端數字是男女合計人數）。請問「女生」最喜歡哪一種休閒活動？有多少位女生喜歡？',
    svg: `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="400" height="225" rx="8" fill="#FFFFFF"/>
      <text x="200" y="19" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">四年級男、女生喜歡的休閒活動堆疊長條圖</text>
      <rect x="135" y="28" width="12" height="10" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1"/><text x="152" y="37" font-size="11" fill="#1E40AF" font-weight="bold">男生</text>
      <rect x="215" y="28" width="12" height="10" fill="#F472B6" stroke="#BE185D" stroke-width="1"/><text x="232" y="37" font-size="11" fill="#9D174D" font-weight="bold">女生</text>
      <g stroke="#E2E8F0" stroke-width="1">
        <line x1="50" y1="60" x2="385" y2="60"/><line x1="50" y1="85" x2="385" y2="85"/>
        <line x1="50" y1="110" x2="385" y2="110"/><line x1="50" y1="135" x2="385" y2="135"/>
        <line x1="50" y1="160" x2="385" y2="160"/>
      </g>
      <line x1="50" y1="48" x2="50" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="50" y1="185" x2="388" y2="185" stroke="#334155" stroke-width="2"/>
      <g font-size="11" fill="#475569" text-anchor="end">
        <text x="43" y="64">25</text><text x="43" y="89">20</text><text x="43" y="114">15</text>
        <text x="43" y="139">10</text><text x="43" y="164">5</text><text x="43" y="189">0</text>
      </g>
      <text x="32" y="50" font-size="10" fill="#475569">(人)</text>
      <!-- 看電視: 男12(y=125,h=60), 女9(y=80,h=45), total=21 -->
      <rect x="72" y="125" width="40" height="60" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.2"/>
      <rect x="72" y="80" width="40" height="45" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
      <text x="92" y="160" text-anchor="middle" font-size="10" font-weight="bold" fill="#FFFFFF">12</text>
      <text x="92" y="75" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F172A">共21</text>
      <!-- 閱讀: 男10(y=135,h=50), 女10(y=85,h=50), total=20 -->
      <rect x="136" y="135" width="40" height="50" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.2"/>
      <rect x="136" y="85" width="40" height="50" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
      <text x="156" y="164" text-anchor="middle" font-size="10" font-weight="bold" fill="#FFFFFF">10</text>
      <text x="156" y="80" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F172A">共20</text>
      <!-- 上網: 男8(y=145,h=40), 女5(y=120,h=25), total=13 -->
      <rect x="200" y="145" width="40" height="40" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.2"/>
      <rect x="200" y="120" width="40" height="25" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
      <text x="220" y="170" text-anchor="middle" font-size="10" font-weight="bold" fill="#FFFFFF">8</text>
      <text x="220" y="115" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F172A">共13</text>
      <!-- 戶外活動: 男13(y=120,h=65), 女11(y=65,h=55), total=24 -->
      <rect x="264" y="120" width="40" height="65" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.2"/>
      <rect x="264" y="65" width="40" height="55" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
      <text x="284" y="158" text-anchor="middle" font-size="10" font-weight="bold" fill="#FFFFFF">13</text>
      <text x="284" y="60" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F172A">共24</text>
      <!-- 聊天: 男7(y=150,h=35), 女15(y=75,h=75), total=22 -->
      <rect x="328" y="150" width="40" height="35" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.2"/>
      <rect x="328" y="75" width="40" height="75" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
      <text x="348" y="172" text-anchor="middle" font-size="10" font-weight="bold" fill="#FFFFFF">7</text>
      <text x="348" y="70" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F172A">共22</text>
      <g font-size="11" fill="#0F172A" text-anchor="middle" font-weight="bold">
        <text x="92" y="204">看電視</text><text x="156" y="204">閱讀</text><text x="220" y="204">上網</text>
        <text x="284" y="204">戶外活動</text><text x="348" y="204">聊天</text>
      </g>
    </svg>`,
    options: [
      '戶外活動，24 人',
      '戶外活動，11 人',
      '聊天，15 人',
      '聊天，22 人'
    ],
    answer: 2,
    explanation: '堆疊長條圖最容易中「看最高點」的陷阱！要用「合計人數 － 男生人數」算出每項女生人數：\n• 看電視：21 － 12 ＝ 9 人\n• 閱讀：20 － 10 ＝ 10 人\n• 上網：13 － 8 ＝ 5 人\n• 戶外活動：24 － 13 ＝ 11 人（總柱最高但女生只有 11 人！）\n• 聊天：22 － 7 ＝ 15 人（粉紅段最長，女生最多！）'
  },
  {
    id: 'math-ext-035',
    unit: 'U10',
    difficulty: 'hard',
    type: 'multi',
    concept: '複式交叉折線圖判讀（收入與支出）',
    conceptGroup: 'math-u10-line-chart',
    mathGeneratorKey: 'u10-line-svg',
    source: '康軒重點複習 第10單元 壓軸圖表',
    isVariant: false,
    prompt: '下圖是小廷家上半年「收入」與「支出」的複式折線圖（縱軸有省略符號）。請問哪幾個月「支出比收入多」（出現入不敷出）？（複選）',
    svg: `<svg viewBox="0 0 410 230" xmlns="http://www.w3.org/2000/svg" style="max-width:410px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="410" height="230" rx="8" fill="#FFFFFF"/>
      <text x="205" y="19" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">小廷家上半年收入與支出折線圖（單位：元）</text>
      <circle cx="145" cy="36" r="4" fill="#2563EB"/><text x="154" y="40" font-size="11" fill="#1E40AF" font-weight="bold">收入</text>
      <polygon points="225,31 220,40 230,40" fill="#DC2626"/><text x="235" y="40" font-size="11" fill="#B91C1C" font-weight="bold">支出</text>
      <g stroke="#E2E8F0" stroke-width="1">
        <line x1="65" y1="60" x2="385" y2="60"/><line x1="65" y1="80" x2="385" y2="80"/>
        <line x1="65" y1="100" x2="385" y2="100"/><line x1="65" y1="120" x2="385" y2="120"/>
        <line x1="65" y1="140" x2="385" y2="140"/><line x1="65" y1="160" x2="385" y2="160"/>
        <line x1="65" y1="180" x2="385" y2="180"/>
      </g>
      <line x1="65" y1="50" x2="65" y2="205" stroke="#334155" stroke-width="2"/>
      <line x1="65" y1="205" x2="390" y2="205" stroke="#334155" stroke-width="2"/>
      <path d="M59,197 L71,194 L59,191" fill="none" stroke="#334155" stroke-width="1.8"/>
      <g font-size="10" fill="#475569" text-anchor="end">
        <text x="58" y="64">110000</text><text x="58" y="84">100000</text><text x="58" y="104">90000</text>
        <text x="58" y="124">80000</text><text x="58" y="144">70000</text><text x="58" y="164">60000</text>
        <text x="58" y="184">50000</text><text x="58" y="208">0</text>
      </g>
      <g font-size="11" fill="#334155" text-anchor="middle">
        <text x="95" y="222">1月</text><text x="150" y="222">2月</text><text x="205" y="222">3月</text>
        <text x="260" y="222">4月</text><text x="315" y="222">5月</text><text x="370" y="222">6月</text>
      </g>
      <!-- 收入藍線: 80k(120), 100k(80), 108k(64), 60k(160), 70k(140), 92k(96) -->
      <polyline fill="none" stroke="#2563EB" stroke-width="2.5" points="95,120 150,80 205,64 260,160 315,140 370,96"/>
      <g fill="#2563EB">
        <circle cx="95" cy="120" r="4"/><circle cx="150" cy="80" r="4"/><circle cx="205" cy="64" r="4"/>
        <circle cx="260" cy="160" r="4"/><circle cx="315" cy="140" r="4"/><circle cx="370" cy="96" r="4"/>
      </g>
      <!-- 支出紅線: 52k(176), 58k(164), 56k(168), 70k(140), 76k(128), 74k(132) -->
      <polyline fill="none" stroke="#DC2626" stroke-width="2.5" points="95,176 150,164 205,168 260,140 315,128 370,132"/>
      <g fill="#DC2626">
        <polygon points="95,171 90,180 100,180"/><polygon points="150,159 145,168 155,168"/>
        <polygon points="205,163 200,172 210,172"/><polygon points="260,135 255,144 265,144"/>
        <polygon points="315,123 310,132 320,132"/><polygon points="370,127 365,136 375,136"/>
      </g>
    </svg>`,
    options: ['3 月', '4 月', '5 月', '6 月'],
    answer: [1, 2],
    explanation: '觀察紅線（支出）高於藍線（收入）的月份：4 月支出 70000 元 ＞ 收入 60000 元；5 月支出 76000 元 ＞ 收入 70000 元！所以是 4 月和 5 月。'
  },
  {
    id: 'math-ext-036',
    unit: 'U10',
    difficulty: 'hard',
    type: 'fill',
    inputMode: 'numeric',
    concept: '複式折線圖最大差額精準計算',
    conceptGroup: 'math-u10-line-chart',
    mathGeneratorKey: 'u10-line-svg',
    source: '康軒重點複習 第10單元 壓軸圖表',
    isVariant: false,
    prompt: '觀察下方小廷家上半年「收入」與「支出」的複式折線圖，請問收入和支出「相差最多」的那一個月，相差了多少元？（只需填數字）',
    svg: `<svg viewBox="0 0 410 230" xmlns="http://www.w3.org/2000/svg" style="max-width:410px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="410" height="230" rx="8" fill="#FFFFFF"/>
      <text x="205" y="19" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">小廷家上半年收入與支出折線圖（單位：元）</text>
      <circle cx="145" cy="36" r="4" fill="#2563EB"/><text x="154" y="40" font-size="11" fill="#1E40AF" font-weight="bold">收入</text>
      <polygon points="225,31 220,40 230,40" fill="#DC2626"/><text x="235" y="40" font-size="11" fill="#B91C1C" font-weight="bold">支出</text>
      <g stroke="#E2E8F0" stroke-width="1">
        <line x1="65" y1="60" x2="385" y2="60"/><line x1="65" y1="80" x2="385" y2="80"/>
        <line x1="65" y1="100" x2="385" y2="100"/><line x1="65" y1="120" x2="385" y2="120"/>
        <line x1="65" y1="140" x2="385" y2="140"/><line x1="65" y1="160" x2="385" y2="160"/>
        <line x1="65" y1="180" x2="385" y2="180"/>
      </g>
      <line x1="65" y1="50" x2="65" y2="205" stroke="#334155" stroke-width="2"/>
      <line x1="65" y1="205" x2="390" y2="205" stroke="#334155" stroke-width="2"/>
      <path d="M59,197 L71,194 L59,191" fill="none" stroke="#334155" stroke-width="1.8"/>
      <g font-size="10" fill="#475569" text-anchor="end">
        <text x="58" y="64">110000</text><text x="58" y="84">100000</text><text x="58" y="104">90000</text>
        <text x="58" y="124">80000</text><text x="58" y="144">70000</text><text x="58" y="164">60000</text>
        <text x="58" y="184">50000</text><text x="58" y="208">0</text>
      </g>
      <g font-size="11" fill="#334155" text-anchor="middle">
        <text x="95" y="222">1月</text><text x="150" y="222">2月</text><text x="205" y="222">3月</text>
        <text x="260" y="222">4月</text><text x="315" y="222">5月</text><text x="370" y="222">6月</text>
      </g>
      <polyline fill="none" stroke="#2563EB" stroke-width="2.5" points="95,120 150,80 205,64 260,160 315,140 370,96"/>
      <g fill="#2563EB">
        <circle cx="95" cy="120" r="4"/><circle cx="150" cy="80" r="4"/><circle cx="205" cy="64" r="4"/>
        <circle cx="260" cy="160" r="4"/><circle cx="315" cy="140" r="4"/><circle cx="370" cy="96" r="4"/>
      </g>
      <polyline fill="none" stroke="#DC2626" stroke-width="2.5" points="95,176 150,164 205,168 260,140 315,128 370,132"/>
      <g fill="#DC2626">
        <polygon points="95,171 90,180 100,180"/><polygon points="150,159 145,168 155,168"/>
        <polygon points="205,163 200,172 210,172"/><polygon points="260,135 255,144 265,144"/>
        <polygon points="315,123 310,132 320,132"/><polygon points="370,127 365,136 375,136"/>
      </g>
      <text x="205" y="55" text-anchor="middle" font-size="10" font-weight="bold" fill="#1D4ED8">108000</text>
      <text x="205" y="185" text-anchor="middle" font-size="10" font-weight="bold" fill="#B91C1C">56000</text>
      <text x="150" y="72" text-anchor="middle" font-size="9" font-weight="bold" fill="#1D4ED8">100000</text>
      <text x="150" y="178" text-anchor="middle" font-size="9" font-weight="bold" fill="#B91C1C">58000</text>
    </svg>`,
    placeholder: '輸入相差元數',
    answer: ['52000'],
    explanation: '兩條折線在 3 月垂直距離拉得最開！3 月收入 108000 元、支出 56000 元，相差：108000 － 56000 ＝ 52000（元）！（2 月相差 100000 － 58000 ＝ 42000 元，比 3 月小。）'
  },
  {
    id: 'math-ext-037',
    unit: 'U10',
    difficulty: 'hard',
    type: 'single',
    concept: '雙折線降雨量最小差距判讀',
    conceptGroup: 'math-u10-line-chart',
    mathGeneratorKey: 'u10-line-svg',
    source: '康軒校用卷 第16回 壓軸圖表',
    isVariant: false,
    prompt: '下圖是基隆和高雄 1～12 月月平均降雨量複式折線圖（單位：毫米）。請問基隆和高雄的月平均降雨量在「幾月」相差最少？相差多少毫米？',
    svg: `<svg viewBox="0 0 430 230" xmlns="http://www.w3.org/2000/svg" style="max-width:430px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="430" height="230" rx="8" fill="#FFFFFF"/>
      <text x="215" y="18" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">基隆和高雄 1～12 月月平均降雨量折線圖（單位：毫米）</text>
      <circle cx="155" cy="33" r="4" fill="#2563EB"/><text x="164" y="37" font-size="11" fill="#1E40AF" font-weight="bold">基隆</text>
      <polygon points="245,28 240,37 250,37" fill="#EA580C"/><text x="255" y="37" font-size="11" fill="#C2410C" font-weight="bold">高雄</text>
      <g stroke="#E2E8F0" stroke-width="1">
        <line x1="48" y1="45" x2="412" y2="45"/><line x1="48" y1="74" x2="412" y2="74"/>
        <line x1="48" y1="103" x2="412" y2="103"/><line x1="48" y1="132" x2="412" y2="132"/>
        <line x1="48" y1="161" x2="412" y2="161"/>
      </g>
      <line x1="48" y1="42" x2="48" y2="190" stroke="#334155" stroke-width="2"/>
      <line x1="48" y1="190" x2="415" y2="190" stroke="#334155" stroke-width="2"/>
      <g font-size="10" fill="#475569" text-anchor="end">
        <text x="42" y="49">500</text><text x="42" y="78">400</text><text x="42" y="107">300</text>
        <text x="42" y="136">200</text><text x="42" y="165">100</text><text x="42" y="194">0</text>
      </g>
      <g font-size="10" fill="#334155" text-anchor="middle">
        <text x="68" y="207">1月</text><text x="98" y="207">2月</text><text x="128" y="207">3月</text>
        <text x="158" y="207">4月</text><text x="188" y="207">5月</text><text x="218" y="207">6月</text>
        <text x="248" y="207">7月</text><text x="278" y="207">8月</text><text x="308" y="207">9月</text>
        <text x="338" y="207">10月</text><text x="368" y="207">11月</text><text x="398" y="207">12月</text>
      </g>
      <!-- y = 190 - val * 0.29 -->
      <!-- 基隆: 336(92.6), 399(74.3), 332(93.7), 240(120.4), 296(104.2), 287(106.8), 150(146.5), 213(128.2), 360(85.6), 413(70.2), 395(75.5), 332(93.7) -->
      <polyline fill="none" stroke="#2563EB" stroke-width="2.2" points="68,93 98,74 128,94 158,120 188,104 218,107 248,147 278,128 308,86 338,70 368,75 398,94"/>
      <g fill="#2563EB">
        <circle cx="68" cy="93" r="3.2"/><circle cx="98" cy="74" r="3.2"/><circle cx="128" cy="94" r="3.2"/>
        <circle cx="158" cy="120" r="3.2"/><circle cx="188" cy="104" r="3.2"/><circle cx="218" cy="107" r="3.2"/>
        <circle cx="248" cy="147" r="3.2"/><circle cx="278" cy="128" r="3.2"/><circle cx="308" cy="86" r="3.2"/>
        <circle cx="338" cy="70" r="3.2"/><circle cx="368" cy="75" r="3.2"/><circle cx="398" cy="94" r="3.2"/>
      </g>
      <!-- 高雄: 20(184.2), 24(183.0), 39(178.7), 73(168.8), 177(138.7), 397(74.9), 371(82.4), 426(66.5), 187(135.8), 46(176.7), 13(186.2), 11(186.8) -->
      <polyline fill="none" stroke="#EA580C" stroke-width="2.2" points="68,184 98,183 128,179 158,169 188,139 218,75 248,82 278,66 308,136 338,177 368,186 398,187"/>
      <g fill="#EA580C">
        <polygon points="68,180 64,187 72,187"/><polygon points="98,179 94,186 102,186"/>
        <polygon points="128,175 124,182 132,182"/><polygon points="158,165 154,172 162,172"/>
        <polygon points="188,135 184,142 192,142"/><polygon points="218,71 214,78 222,78"/>
        <polygon points="248,78 244,85 252,85"/><polygon points="278,62 274,69 282,69"/>
        <polygon points="308,132 304,139 312,139"/><polygon points="338,173 334,180 342,180"/>
        <polygon points="368,182 364,189 372,189"/><polygon points="398,183 394,190 402,190"/>
      </g>
      <text x="186" y="98" text-anchor="middle" font-size="9" font-weight="bold" fill="#1D4ED8">296</text>
      <text x="186" y="152" text-anchor="middle" font-size="9" font-weight="bold" fill="#C2410C">177</text>
      <text x="218" y="67" text-anchor="middle" font-size="9" font-weight="bold" fill="#C2410C">397</text>
      <text x="218" y="121" text-anchor="middle" font-size="9" font-weight="bold" fill="#1D4ED8">287</text>
      <text x="308" y="79" text-anchor="middle" font-size="9" font-weight="bold" fill="#1D4ED8">360</text>
      <text x="308" y="150" text-anchor="middle" font-size="9" font-weight="bold" fill="#C2410C">187</text>
    </svg>`,
    options: [
      '5 月，相差 119 毫米',
      '6 月，相差 110 毫米',
      '9 月，相差 173 毫米',
      '11 月，相差 382 毫米'
    ],
    answer: 1,
    explanation: '仔細計算最接近的幾個月份：\n• 5 月：296 － 177 ＝ 119（毫米）\n• 6 月：397 － 287 ＝ 110（毫米）← 全年相差最少！\n• 9 月：360 － 187 ＝ 173（毫米）\n所以 6 月相差最少，相差 110 毫米！'
  },
  {
    id: 'math-ext-038',
    unit: 'U10',
    difficulty: 'medium',
    type: 'multi',
    concept: '雙折線交錯區間判讀',
    conceptGroup: 'math-u10-line-chart',
    mathGeneratorKey: 'u10-line-svg',
    source: '康軒校用卷 第16回 圖表題',
    isVariant: false,
    prompt: '觀察「基隆和高雄 1～12 月月平均降雨量折線圖」，請問在下列哪些月份，「高雄」（橘線）的降雨量比「基隆」（藍線）多？（複選）',
    svg: `<svg viewBox="0 0 430 230" xmlns="http://www.w3.org/2000/svg" style="max-width:430px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="430" height="230" rx="8" fill="#FFFFFF"/>
      <text x="215" y="18" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">基隆和高雄 1～12 月月平均降雨量折線圖（單位：毫米）</text>
      <circle cx="155" cy="33" r="4" fill="#2563EB"/><text x="164" y="37" font-size="11" fill="#1E40AF" font-weight="bold">基隆</text>
      <polygon points="245,28 240,37 250,37" fill="#EA580C"/><text x="255" y="37" font-size="11" fill="#C2410C" font-weight="bold">高雄</text>
      <g stroke="#E2E8F0" stroke-width="1">
        <line x1="48" y1="45" x2="412" y2="45"/><line x1="48" y1="74" x2="412" y2="74"/>
        <line x1="48" y1="103" x2="412" y2="103"/><line x1="48" y1="132" x2="412" y2="132"/>
        <line x1="48" y1="161" x2="412" y2="161"/>
      </g>
      <line x1="48" y1="42" x2="48" y2="190" stroke="#334155" stroke-width="2"/>
      <line x1="48" y1="190" x2="415" y2="190" stroke="#334155" stroke-width="2"/>
      <g font-size="10" fill="#475569" text-anchor="end">
        <text x="42" y="49">500</text><text x="42" y="78">400</text><text x="42" y="107">300</text>
        <text x="42" y="136">200</text><text x="42" y="165">100</text><text x="42" y="194">0</text>
      </g>
      <g font-size="10" fill="#334155" text-anchor="middle">
        <text x="68" y="207">1月</text><text x="98" y="207">2月</text><text x="128" y="207">3月</text>
        <text x="158" y="207">4月</text><text x="188" y="207">5月</text><text x="218" y="207">6月</text>
        <text x="248" y="207">7月</text><text x="278" y="207">8月</text><text x="308" y="207">9月</text>
        <text x="338" y="207">10月</text><text x="368" y="207">11月</text><text x="398" y="207">12月</text>
      </g>
      <polyline fill="none" stroke="#2563EB" stroke-width="2.2" points="68,93 98,74 128,94 158,120 188,104 218,107 248,147 278,128 308,86 338,70 368,75 398,94"/>
      <g fill="#2563EB">
        <circle cx="68" cy="93" r="3.2"/><circle cx="98" cy="74" r="3.2"/><circle cx="128" cy="94" r="3.2"/>
        <circle cx="158" cy="120" r="3.2"/><circle cx="188" cy="104" r="3.2"/><circle cx="218" cy="107" r="3.2"/>
        <circle cx="248" cy="147" r="3.2"/><circle cx="278" cy="128" r="3.2"/><circle cx="308" cy="86" r="3.2"/>
        <circle cx="338" cy="70" r="3.2"/><circle cx="368" cy="75" r="3.2"/><circle cx="398" cy="94" r="3.2"/>
      </g>
      <polyline fill="none" stroke="#EA580C" stroke-width="2.2" points="68,184 98,183 128,179 158,169 188,139 218,75 248,82 278,66 308,136 338,177 368,186 398,187"/>
      <g fill="#EA580C">
        <polygon points="68,180 64,187 72,187"/><polygon points="98,179 94,186 102,186"/>
        <polygon points="128,175 124,182 132,182"/><polygon points="158,165 154,172 162,172"/>
        <polygon points="188,135 184,142 192,142"/><polygon points="218,71 214,78 222,78"/>
        <polygon points="248,78 244,85 252,85"/><polygon points="278,62 274,69 282,69"/>
        <polygon points="308,132 304,139 312,139"/><polygon points="338,173 334,180 342,180"/>
        <polygon points="368,182 364,189 372,189"/><polygon points="398,183 394,190 402,190"/>
      </g>
    </svg>`,
    options: ['5 月', '6 月', '7 月', '8 月', '9 月'],
    answer: [1, 2, 3],
    explanation: '高雄（橘線）只在夏季 6 月、7 月、8 月高於基隆（藍線），其餘月份都是基隆降雨量較多！'
  },
  {
    id: 'math-ext-039',
    unit: 'U10',
    difficulty: 'medium',
    type: 'single',
    concept: '分組複式長條圖綜合分析',
    conceptGroup: 'math-u10-bar-chart',
    mathGeneratorKey: 'u10-chart-svg',
    source: '康軒校用卷 第11單元',
    isVariant: false,
    prompt: '下圖是四年級學生球類運動喜好人數的複式長條圖（藍色為男生，粉紅色為女生）。請問關於此圖表的敘述，下列哪一項是「錯誤」的？',
    svg: `<svg viewBox="0 0 380 215" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="380" height="215" rx="8" fill="#FFFFFF"/>
      <text x="190" y="19" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">四年級學生球類運動喜好長條圖</text>
      <rect x="130" y="28" width="12" height="10" fill="#3B82F6"/><text x="147" y="37" font-size="11" fill="#1E40AF" font-weight="bold">男生</text>
      <rect x="205" y="28" width="12" height="10" fill="#F472B6"/><text x="222" y="37" font-size="11" fill="#9D174D" font-weight="bold">女生</text>
      <g stroke="#E2E8F0" stroke-width="1">
        <line x1="48" y1="60" x2="360" y2="60"/><line x1="48" y1="80" x2="360" y2="80"/>
        <line x1="48" y1="100" x2="360" y2="100"/><line x1="48" y1="120" x2="360" y2="120"/>
        <line x1="48" y1="140" x2="360" y2="140"/><line x1="48" y1="160" x2="360" y2="160"/>
      </g>
      <line x1="48" y1="50" x2="48" y2="180" stroke="#334155" stroke-width="2"/>
      <line x1="48" y1="180" x2="364" y2="180" stroke="#334155" stroke-width="2"/>
      <g font-size="10" fill="#475569" text-anchor="end">
        <text x="41" y="64">12</text><text x="41" y="84">10</text><text x="41" y="104">8</text>
        <text x="41" y="124">6</text><text x="41" y="144">4</text><text x="41" y="164">2</text><text x="41" y="184">0</text>
      </g>
      <!-- 排球: 男8, 女7 -->
      <rect x="68" y="100" width="24" height="80" fill="#3B82F6"/><text x="80" y="95" text-anchor="middle" font-size="10" font-weight="bold" fill="#1D4ED8">8</text>
      <rect x="94" y="110" width="24" height="70" fill="#F472B6"/><text x="106" y="105" text-anchor="middle" font-size="10" font-weight="bold" fill="#BE185D">7</text>
      <!-- 桌球: 男6, 女6 -->
      <rect x="145" y="120" width="24" height="60" fill="#3B82F6"/><text x="157" y="115" text-anchor="middle" font-size="10" font-weight="bold" fill="#1D4ED8">6</text>
      <rect x="171" y="120" width="24" height="60" fill="#F472B6"/><text x="183" y="115" text-anchor="middle" font-size="10" font-weight="bold" fill="#BE185D">6</text>
      <!-- 羽球: 男7, 女9 -->
      <rect x="222" y="110" width="24" height="70" fill="#3B82F6"/><text x="234" y="105" text-anchor="middle" font-size="10" font-weight="bold" fill="#1D4ED8">7</text>
      <rect x="248" y="90" width="24" height="90" fill="#F472B6"/><text x="260" y="85" text-anchor="middle" font-size="10" font-weight="bold" fill="#BE185D">9</text>
      <!-- 籃球: 男10, 女5 -->
      <rect x="299" y="80" width="24" height="100" fill="#3B82F6"/><text x="311" y="75" text-anchor="middle" font-size="10" font-weight="bold" fill="#1D4ED8">10</text>
      <rect x="325" y="130" width="24" height="50" fill="#F472B6"/><text x="337" y="125" text-anchor="middle" font-size="10" font-weight="bold" fill="#BE185D">5</text>
      <g font-size="12" fill="#0F172A" text-anchor="middle" font-weight="bold">
        <text x="93" y="199">排球</text><text x="170" y="199">桌球</text>
        <text x="247" y="199">羽球</text><text x="324" y="199">籃球</text>
      </g>
    </svg>`,
    options: [
      '男生和女生喜歡人數相差最多的是籃球（相差 5 人）',
      '男生和女生喜歡人數一樣多的是桌球（各 6 人）',
      '全體四年級學生「最喜歡」的球類運動是籃球',
      '受訪的男生總人數比女生總人數多 4 人'
    ],
    answer: 2,
    explanation: '把每項男女合計相加：排球 8＋7＝15 人、桌球 6＋6＝12 人、羽球 7＋9＝16 人、籃球 10＋5＝15 人。全體最喜歡的是「羽球（16 人）」，不是籃球（15 人）！另外男生總數＝8＋6＋7＋10＝31 人，女生總數＝7＋6＋9＋5＝27 人，確實多 4 人。'
  },
  {
    id: 'math-ext-040',
    unit: 'U10',
    difficulty: 'hard',
    type: 'single',
    concept: '全年雙折線氣溫圖（省略符號與全年溫差比較）',
    conceptGroup: 'math-u10-line-chart',
    mathGeneratorKey: 'u10-line-svg',
    source: '康軒校用卷 第11單元 進階圖表',
    isVariant: false,
    prompt: '下圖是甲地和乙地 1～12 月平均氣溫的複式折線圖（縱軸有省略符號）。請問甲地和乙地「整年最高溫與最低溫相差幾度」？哪一地的全年溫差比較大？',
    svg: `<svg viewBox="0 0 430 230" xmlns="http://www.w3.org/2000/svg" style="max-width:430px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="430" height="230" rx="8" fill="#FFFFFF"/>
      <text x="215" y="18" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">某年甲地和乙地 1～12 月平均氣溫折線圖（°C）</text>
      <circle cx="155" cy="33" r="4" fill="#2563EB"/><text x="164" y="37" font-size="11" fill="#1E40AF" font-weight="bold">甲地</text>
      <polygon points="245,28 240,37 250,37" fill="#DC2626"/><text x="255" y="37" font-size="11" fill="#B91C1C" font-weight="bold">乙地</text>
      <g stroke="#E2E8F0" stroke-width="1">
        <line x1="48" y1="50" x2="412" y2="50"/><line x1="48" y1="80" x2="412" y2="80"/>
        <line x1="48" y1="110" x2="412" y2="110"/><line x1="48" y1="140" x2="412" y2="140"/>
        <line x1="48" y1="170" x2="412" y2="170"/>
      </g>
      <line x1="48" y1="44" x2="48" y2="198" stroke="#334155" stroke-width="2"/>
      <line x1="48" y1="198" x2="415" y2="198" stroke="#334155" stroke-width="2"/>
      <path d="M42,189 L54,186 L42,183" fill="none" stroke="#334155" stroke-width="1.8"/>
      <g font-size="10" fill="#475569" text-anchor="end">
        <text x="41" y="54">35</text><text x="41" y="84">30</text><text x="41" y="114">25</text>
        <text x="41" y="144">20</text><text x="41" y="174">15</text><text x="41" y="201">0</text>
      </g>
      <g font-size="10" fill="#334155" text-anchor="middle">
        <text x="68" y="214">1月</text><text x="98" y="214">2月</text><text x="128" y="214">3月</text>
        <text x="158" y="214">4月</text><text x="188" y="214">5月</text><text x="218" y="214">6月</text>
        <text x="248" y="214">7月</text><text x="278" y="214">8月</text><text x="308" y="214">9月</text>
        <text x="338" y="214">10月</text><text x="368" y="214">11月</text><text x="398" y="214">12月</text>
      </g>
      <!-- y = 170 - (val - 15) * 6 -->
      <!-- 甲地: 16(164), 18(152), 17(158), 15(170), 19(146), 22(128), 24(116), 29(86), 27(98), 23(122), 20(140), 18(152) -->
      <polyline fill="none" stroke="#2563EB" stroke-width="2.2" points="68,164 98,152 128,158 158,170 188,146 218,128 248,116 278,86 308,98 338,122 368,140 398,152"/>
      <g fill="#2563EB">
        <circle cx="68" cy="164" r="3.4"/><circle cx="98" cy="152" r="3.4"/><circle cx="128" cy="158" r="3.4"/>
        <circle cx="158" cy="170" r="3.4"/><circle cx="188" cy="146" r="3.4"/><circle cx="218" cy="128" r="3.4"/>
        <circle cx="248" cy="116" r="3.4"/><circle cx="278" cy="86" r="3.4"/><circle cx="308" cy="98" r="3.4"/>
        <circle cx="338" cy="122" r="3.4"/><circle cx="368" cy="140" r="3.4"/><circle cx="398" cy="152" r="3.4"/>
      </g>
      <!-- 乙地: 20(140), 21(134), 22(128), 20(140), 22(128), 24(116), 26(104), 31(74), 29(86), 26(104), 22(128), 19(146) -->
      <polyline fill="none" stroke="#DC2626" stroke-width="2.2" points="68,140 98,134 128,128 158,140 188,128 218,116 248,104 278,74 308,86 338,104 368,128 398,146"/>
      <g fill="#DC2626">
        <polygon points="68,136 64,143 72,143"/><polygon points="98,130 94,137 102,137"/>
        <polygon points="128,124 124,131 132,131"/><polygon points="158,136 154,143 162,143"/>
        <polygon points="188,124 184,131 192,131"/><polygon points="218,112 214,119 222,119"/>
        <polygon points="248,100 244,107 252,107"/><polygon points="278,70 274,77 282,77"/>
        <polygon points="308,82 304,89 312,89"/><polygon points="338,100 334,107 342,107"/>
        <polygon points="368,124 364,131 372,131"/><polygon points="398,142 394,149 402,149"/>
      </g>
      <text x="158" y="182" text-anchor="middle" font-size="9" font-weight="bold" fill="#1D4ED8">15°C</text>
      <text x="278" y="100" text-anchor="middle" font-size="9" font-weight="bold" fill="#1D4ED8">29°C</text>
      <text x="278" y="66" text-anchor="middle" font-size="9" font-weight="bold" fill="#B91C1C">31°C</text>
      <text x="398" y="139" text-anchor="middle" font-size="9" font-weight="bold" fill="#B91C1C">19°C</text>
    </svg>`,
    options: [
      '甲地差 14°C、乙地差 12°C，甲地全年溫差較大',
      '甲地差 13°C、乙地差 12°C，甲地全年溫差較大',
      '甲地差 14°C、乙地差 15°C，乙地全年溫差較大',
      '甲地差 12°C、乙地差 14°C，乙地全年溫差較大'
    ],
    answer: 0,
    explanation: '分別找出兩地最高與最低的點：\n• 甲地：最高 8 月 29°C、最低 4 月 15°C，全年溫差＝29 － 15 ＝ 14°C。\n• 乙地：最高 8 月 31°C、最低 12 月 19°C，全年溫差＝31 － 19 ＝ 12°C。\n雖然乙地每個月都比甲地熱，但「甲地」的全年溫差（14°C）比較大！'
  },

  // ==========================================
  // 官方缺口壓軸補強題（U6 / U7 / U9 / U10，6 題）
  // ==========================================
  {
    id: 'math-ext-041',
    unit: 'U6',
    difficulty: 'hard',
    type: 'multi',
    concept: '等腰直角三角形判別（邊與角雙條件）',
    conceptGroup: 'math-u6-types',
    mathGeneratorKey: 'u6-triangle-type',
    source: '康軒校用卷 第6單元 壓軸補強',
    isVariant: false,
    prompt: '下圖有甲、乙、丙、丁四個三角形，三個內角度數分別為：\n• 甲：60°、90°、30°\n• 乙：90°、45°、45°\n• 丙：40°、70°、70°\n• 丁：45°、90°、45°\n請問哪幾個是「等腰直角三角形」？（複選）',
    svg: `<svg viewBox="0 0 420 148" xmlns="http://www.w3.org/2000/svg" style="max-width:420px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="420" height="148" rx="8" fill="#FFFFFF"/>
      <!-- 甲：60°/90°/30° -->
      <polygon points="15,58 15,110 105,110" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
      <rect x="15" y="100" width="10" height="10" fill="none" stroke="#1D4ED8" stroke-width="1.5"/>
      <text x="20" y="79" font-size="10" font-weight="bold" fill="#1E40AF">60°</text>
      <text x="66" y="105" font-size="10" font-weight="bold" fill="#1E40AF">30°</text>
      <text x="58" y="133" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">甲</text>
      <!-- 乙：90°/45°/45° -->
      <polygon points="124,40 124,110 194,110" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
      <rect x="124" y="100" width="10" height="10" fill="none" stroke="#D97706" stroke-width="1.5"/>
      <text x="128" y="66" font-size="10" font-weight="bold" fill="#92400E">45°</text>
      <text x="163" y="105" font-size="10" font-weight="bold" fill="#92400E">45°</text>
      <text x="159" y="133" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">乙</text>
      <!-- 丙：40°/70°/70° -->
      <polygon points="248,26 218,110 278,110" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.2"/>
      <text x="248" y="50" text-anchor="middle" font-size="10" font-weight="bold" fill="#9D174D">40°</text>
      <text x="232" y="104" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#9D174D">70°</text>
      <text x="264" y="104" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#9D174D">70°</text>
      <text x="248" y="133" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">丙</text>
      <!-- 丁：45°/90°/45°（頂點為直角） -->
      <polygon points="354,60 304,110 404,110" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/>
      <polyline points="347,67 354,74 361,67" fill="none" stroke="#16A34A" stroke-width="1.6"/>
      <text x="325" y="105" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">45°</text>
      <text x="383" y="105" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">45°</text>
      <text x="354" y="133" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">丁</text>
    </svg>`,
    options: [
      '甲（60°、90°、30°）',
      '乙（90°、45°、45°）',
      '丙（40°、70°、70°）',
      '丁（45°、90°、45°）'
    ],
    answer: [1, 3],
    explanation: '「等腰直角三角形」必須同時符合兩個條件：「有一個直角（90°）」且「有兩個角相等（即 45°、45°、90°）」。\n• 甲（60°、90°、30°）：是直角三角形，但三個角都不同，不是等腰。\n• 乙（90°、45°、45°）：有 90° 且兩底角都是 45°，是等腰直角三角形！\n• 丙（40°、70°、70°）：是等腰銳角三角形，沒有直角。\n• 丁（45°、90°、45°）：不論擺放方向如何，角度為 90°、45°、45° 就是等腰直角三角形！'
  },
  {
    id: 'math-ext-042',
    unit: 'U7',
    difficulty: 'medium',
    type: 'fill',
    inputMode: 'decimal',
    concept: '二位小數位值定位（十分位與百分位）',
    conceptGroup: 'math-u7-compose',
    mathGeneratorKey: 'u7-decimal-compose',
    source: '康軒校用卷 第7單元 壓軸補強',
    isVariant: false,
    prompt: '有一個二位小數，它的「百分位」數字是 7、「十分位」數字是 0、「個位」數字是 2、「十位」數字是 3。請問這個二位小數是多少？（只需填入數字）',
    placeholder: '格式如：14.05',
    answer: ['32.07'],
    explanation: '由左到右依位值順序排列：十位是 3、個位是 2，點上小數點後，十分位是 0、百分位是 7，合起來就是「32.07」！（小心不要受題目倒敘干擾，也別漏寫十分位的 0！）'
  },
  {
    id: 'math-ext-043',
    unit: 'U7',
    difficulty: 'hard',
    type: 'tf',
    concept: '二位小數正確讀法（防整數讀法陷阱）',
    conceptGroup: 'math-u7-compose',
    mathGeneratorKey: 'u7-decimal-compose',
    source: '康軒校用卷 第7單元 壓軸補強',
    isVariant: false,
    prompt: '二位小數「13.24」的正確中文讀法是「十三點二十四」。',
    answer: false,
    explanation: '錯誤！小數點「前面」的整數部分照一般整數讀（13 讀作「十三」），但小數點「後面」的數字要「一個字一個字分開讀」，不能念出「十」！所以 13.24 應讀作「十三點二四」，不是「十三點二十四」。'
  },
  {
    id: 'math-ext-044',
    unit: 'U9',
    difficulty: 'hard',
    type: 'fill',
    concept: '紙條重疊黏貼總長（帶分數加減借位）',
    conceptGroup: 'math-u9-frac-sub',
    mathGeneratorKey: 'u9-fraction-borrow',
    source: '康軒校用卷 第9單元 壓軸補強',
    isVariant: false,
    prompt: '將兩張各長「27又1/10 公分」的紙條黏貼成一條長紙條，中間重疊的部分長「1又5/10 公分」。請問黏貼後的長紙條總長是多少公分？（用帶分數表示，格式如：2又1/3）',
    placeholder: '格式如：2又1/3',
    answer: ['52又7/10', '52 7/10'],
    explanation: '兩張紙條原本合起來長：27又1/10 ＋ 27又1/10 ＝ 54又2/10（公分）。因為中間重疊的 1又5/10 公分被算了兩次，必須減掉一次重疊長度：\n54又2/10 － 1又5/10 ＝ 53又12/10 － 1又5/10 ＝ 52又7/10（公分）！'
  },
  {
    id: 'math-ext-045',
    unit: 'U10',
    difficulty: 'hard',
    type: 'single',
    concept: '雙折線圖省略符號與小數溫差計算',
    conceptGroup: 'math-u10-line-chart',
    mathGeneratorKey: 'u10-line-svg',
    source: '康軒校用卷 第10單元 壓軸補強',
    isVariant: false,
    prompt: '下圖是臺北和高雄 1～6 月平均氣溫的複式折線圖（縱軸有省略符號）。請問臺北和高雄在「哪一個月」的平均氣溫相差最多？相差幾度？',
    svg: `<svg viewBox="0 0 420 245" xmlns="http://www.w3.org/2000/svg" style="max-width:420px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="420" height="245" rx="8" fill="#FFFFFF"/>
      <text x="210" y="18" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">臺北和高雄 1～6 月平均氣溫折線圖（單位：°C）</text>
      <circle cx="150" cy="34" r="4" fill="#2563EB"/><text x="159" y="38" font-size="11" fill="#1E40AF" font-weight="bold">臺北</text>
      <polygon points="235,29 230,38 240,38" fill="#DC2626"/><text x="245" y="38" font-size="11" fill="#B91C1C" font-weight="bold">高雄</text>
      <!-- y = 188 - (temp - 15) * 9 -->
      <g stroke="#E2E8F0" stroke-width="1">
        <line x1="50" y1="53" x2="400" y2="53"/><line x1="50" y1="98" x2="400" y2="98"/>
        <line x1="50" y1="143" x2="400" y2="143"/><line x1="50" y1="188" x2="400" y2="188"/>
      </g>
      <line x1="50" y1="45" x2="50" y2="214" stroke="#334155" stroke-width="2"/>
      <line x1="50" y1="214" x2="404" y2="214" stroke="#334155" stroke-width="2"/>
      <path d="M44,205 L56,201 L44,197" fill="none" stroke="#334155" stroke-width="1.8"/>
      <g font-size="10.5" fill="#475569" text-anchor="end">
        <text x="43" y="57">30</text><text x="43" y="102">25</text>
        <text x="43" y="147">20</text><text x="43" y="192">15</text>
        <text x="43" y="218">0</text>
      </g>
      <g font-size="11" fill="#334155" text-anchor="middle">
        <text x="85" y="232">1月</text><text x="145" y="232">2月</text><text x="205" y="232">3月</text>
        <text x="265" y="232">4月</text><text x="325" y="232">5月</text><text x="385" y="232">6月</text>
      </g>
      <!-- 高雄紅線: 19.6(146.6), 20.5(138.5), 22.3(122.3), 25.3(95.3), 27.6(74.6), 28.7(64.7) -->
      <polyline fill="none" stroke="#DC2626" stroke-width="2.4" points="85,146.6 145,138.5 205,122.3 265,95.3 325,74.6 385,64.7"/>
      <g fill="#DC2626">
        <polygon points="85,142 80.5,150 89.5,150"/><polygon points="145,134 140.5,142 149.5,142"/>
        <polygon points="205,117.5 200.5,125.5 209.5,125.5"/><polygon points="265,90.5 260.5,98.5 269.5,98.5"/>
        <polygon points="325,70 320.5,78 329.5,78"/><polygon points="385,60 380.5,68 389.5,68"/>
      </g>
      <g font-size="9.5" font-weight="bold" fill="#B91C1C" text-anchor="middle">
        <text x="85" y="138">19.6</text><text x="145" y="130">20.5</text><text x="205" y="114">22.3</text>
        <text x="265" y="87">25.3</text><text x="325" y="66">27.6</text><text x="385" y="56">28.7</text>
      </g>
      <!-- 臺北藍線: 16.4(175.4), 17.0(170.0), 18.9(152.9), 21.6(128.6), 25.1(97.1), 28.0(71.0) -->
      <polyline fill="none" stroke="#2563EB" stroke-width="2.4" points="85,175.4 145,170 205,152.9 265,128.6 325,97.1 385,71"/>
      <g fill="#2563EB">
        <circle cx="85" cy="175.4" r="3.8"/><circle cx="145" cy="170" r="3.8"/><circle cx="205" cy="152.9" r="3.8"/>
        <circle cx="265" cy="128.6" r="3.8"/><circle cx="325" cy="97.1" r="3.8"/><circle cx="385" cy="71" r="3.8"/>
      </g>
      <g font-size="9.5" font-weight="bold" fill="#1D4ED8" text-anchor="middle">
        <text x="85" y="191">16.4</text><text x="145" y="185">17.0</text><text x="205" y="168">18.9</text>
        <text x="265" y="144">21.6</text><text x="325" y="112">25.1</text><text x="385" y="87">28.0</text>
      </g>
    </svg>`,
    options: [
      '1 月，相差 3.2°C',
      '2 月，相差 3.5°C',
      '4 月，相差 3.7°C',
      '6 月，相差 0.7°C'
    ],
    answer: 2,
    explanation: '逐月用小數減法算出高雄與臺北的溫差：\n• 1 月：19.6 － 16.4 ＝ 3.2°C\n• 2 月：20.5 － 17.0 ＝ 3.5°C\n• 3 月：22.3 － 18.9 ＝ 3.4°C\n• 4 月：25.3 － 21.6 ＝ 3.7°C ← 相差最多！\n• 5 月：27.6 － 25.1 ＝ 2.5°C\n• 6 月：28.7 － 28.0 ＝ 0.7°C\n所以 4 月溫差最多，相差 3.7°C！'
  },
  {
    id: 'math-ext-046',
    unit: 'U10',
    difficulty: 'hard',
    type: 'single',
    concept: '複式長條圖兩科總分比較（破除單科最高誘答）',
    conceptGroup: 'math-u10-bar-chart',
    mathGeneratorKey: 'u10-chart-svg',
    source: '康軒校用卷 第10單元 壓軸補強',
    isVariant: false,
    prompt: '下圖是敏珊、俊傑、可頤、榮偉四位同學期中考「數學」與「國語」成績的複式長條圖（藍色為數學，橘色為國語）。請問哪一位同學的「數學與國語兩科總分」最高？總分是幾分？',
    svg: `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="400" height="225" rx="8" fill="#FFFFFF"/>
      <text x="200" y="18" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">四位同學期中考數學與國語成績長條圖（分）</text>
      <rect x="135" y="28" width="12" height="10" fill="#3B82F6"/><text x="152" y="37" font-size="11" fill="#1E40AF" font-weight="bold">數學</text>
      <rect x="215" y="28" width="12" height="10" fill="#F97316"/><text x="232" y="37" font-size="11" fill="#C2410C" font-weight="bold">國語</text>
      <!-- y = 188 - score * 1.35 -->
      <g stroke="#CBD5E1" stroke-width="1">
        <line x1="48" y1="53" x2="378" y2="53"/><line x1="48" y1="80" x2="378" y2="80"/>
        <line x1="48" y1="107" x2="378" y2="107"/><line x1="48" y1="134" x2="378" y2="134"/>
        <line x1="48" y1="161" x2="378" y2="161"/>
      </g>
      <g stroke="#E2E8F0" stroke-width="1" stroke-dasharray="4,3">
        <line x1="48" y1="66.5" x2="378" y2="66.5"/><line x1="48" y1="93.5" x2="378" y2="93.5"/>
        <line x1="48" y1="120.5" x2="378" y2="120.5"/><line x1="48" y1="147.5" x2="378" y2="147.5"/>
        <line x1="48" y1="174.5" x2="378" y2="174.5"/>
      </g>
      <line x1="48" y1="45" x2="48" y2="188" stroke="#334155" stroke-width="2"/>
      <line x1="48" y1="188" x2="382" y2="188" stroke="#334155" stroke-width="2"/>
      <g font-size="10" fill="#475569" text-anchor="end">
        <text x="41" y="57">100</text><text x="41" y="84">80</text><text x="41" y="111">60</text>
        <text x="41" y="138">40</text><text x="41" y="165">20</text><text x="41" y="192">0</text>
      </g>
      <!-- 敏珊: 數80(y=80,h=108), 國90(y=66.5,h=121.5) -->
      <rect x="68" y="80" width="26" height="108" fill="#3B82F6"/><text x="81" y="75" text-anchor="middle" font-size="10" font-weight="bold" fill="#1D4ED8">80</text>
      <rect x="97" y="66.5" width="26" height="121.5" fill="#F97316"/><text x="110" y="61.5" text-anchor="middle" font-size="10" font-weight="bold" fill="#C2410C">90</text>
      <!-- 俊傑: 數75(y=86.75,h=101.25), 國89(y=67.85,h=120.15) -->
      <rect x="148" y="86.8" width="26" height="101.2" fill="#3B82F6"/><text x="161" y="81.8" text-anchor="middle" font-size="10" font-weight="bold" fill="#1D4ED8">75</text>
      <rect x="177" y="67.9" width="26" height="120.1" fill="#F97316"/><text x="190" y="62.9" text-anchor="middle" font-size="10" font-weight="bold" fill="#C2410C">89</text>
      <!-- 可頤: 數90(y=66.5,h=121.5), 國80(y=80,h=108) -->
      <rect x="228" y="66.5" width="26" height="121.5" fill="#3B82F6"/><text x="241" y="61.5" text-anchor="middle" font-size="10" font-weight="bold" fill="#1D4ED8">90</text>
      <rect x="257" y="80" width="26" height="108" fill="#F97316"/><text x="270" y="75" text-anchor="middle" font-size="10" font-weight="bold" fill="#C2410C">80</text>
      <!-- 榮偉: 數83(y=75.95,h=112.05), 國93(y=62.45,h=125.55) -->
      <rect x="308" y="76" width="26" height="112" fill="#3B82F6"/><text x="321" y="71" text-anchor="middle" font-size="10" font-weight="bold" fill="#1D4ED8">83</text>
      <rect x="337" y="62.5" width="26" height="125.5" fill="#F97316"/><text x="350" y="57.5" text-anchor="middle" font-size="10" font-weight="bold" fill="#C2410C">93</text>
      <g font-size="12" fill="#0F172A" text-anchor="middle" font-weight="bold">
        <text x="95" y="207">敏珊</text><text x="175" y="207">俊傑</text>
        <text x="255" y="207">可頤</text><text x="335" y="207">榮偉</text>
      </g>
    </svg>`,
    options: [
      '敏珊，170 分',
      '俊傑，164 分',
      '可頤，170 分',
      '榮偉，176 分'
    ],
    answer: 3,
    explanation: '千萬別只看到數學最高分（可頤 90 分）就急著下判斷，要把每個人的兩科分數相加：\n• 敏珊：80 ＋ 90 ＝ 170（分）\n• 俊傑：75 ＋ 89 ＝ 164（分）\n• 可頤：90 ＋ 80 ＝ 170（分）\n• 榮偉：83 ＋ 93 ＝ 176（分）← 總分最高！\n所以兩科總分最高的是「榮偉，176 分」！'
  }
];
