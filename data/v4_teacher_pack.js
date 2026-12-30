/**
 * Lucy 115上 期末考互動測驗系統 v4.0 — 資深命題老師素養特訓包（64 題：每科 16 題）
 * 嚴格鎖定第二次段考（期末）範圍：
 * - 國語（翰林 4上）：L7–L12、統整活動三／四
 * - 數學（康軒 4上）：U6–U10（針對 U9 分數、U10 省略軸折線圖、U7 小數、U6 三角形、U8 併式）
 * - 自然（翰林 4上）：U3 物質的變化、U4 聲音與光（含對照實驗、變因控制、數據表與光路；無超綱熱傳導／折射／音調）
 * - 社會（康軒 4上）：U3 信仰與老街、U4 作息與節慶（含文化筆記挑刺、行事曆素養與跨族比較；無超綱 U2 老屋）
 * 品質規範：零劇透 placeholder、零寫死選項編號解析、SVG 合法自包含 XML。
 */
window.EXAM_V4_PACK = {
  // =========================================================================
  // 數學（康軒 4上 U6–U10）16 題
  // =========================================================================
  math: [
    {
      id: 'math-v4-001',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '兩步借位',
      concept: '分數乘整數再借位減法（情境題組）',
      conceptGroup: 'math-u9-frac-sub',
      mathGeneratorKey: 'u9-mul-borrow',
      source: '👨‍🏫 命題老師素養特訓・U9重災區',
      passage: '【小星烘焙坊備料紀錄】\n週六園遊會，店長準備了以下材料：\n• 鮮牛奶 4 瓶（每瓶 90 元，干擾資訊）\n• 綜合果汁 5 公升（預計分裝成多壺）\n• 鮮奶油 2 盒（下午 3 點前要用完）\n\n另外，店長從另一桶「古早味紅茶」倒出 3 份，每份 1又3/4 公升去調飲料，最後桶子裡還剩下 2又2/4 公升。',
      prompt: '店長從準備的 5 公升綜合果汁中，裝了 4 壺飲料，每壺用掉 5/6 公升果汁。請問桶子裡還「剩下」幾公升果汁？（請寫成帶分數，例如 2又1/3）',
      inputMode: 'fraction',
      placeholder: '輸入帶分數（例如：整數又分子/分母）',
      answer: ['1又4/6', '1又2/3', '1 4/6', '1 2/3'],
      explanation: '第一步先算 4 壺共用掉：5/6 × 4 ＝ 20/6 ＝ 3又2/6（公升）。第二步再用 5 公升借 1 減去：5 － 3又2/6 ＝ 4又6/6 － 3又2/6 ＝ 1又4/6（或等值的 1又2/3）公升！'
    },
    {
      id: 'math-v4-002',
      unit: 'U9',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '多步逆推',
      concept: '分數乘整數後逆推原有量（情境題組）',
      conceptGroup: 'math-u9-frac-add',
      mathGeneratorKey: 'u9-frac-reverse',
      source: '👨‍🏫 命題老師素養特訓・U9重災區',
      passage: '【小星烘焙坊備料紀錄】\n週六園遊會，店長準備了以下材料：\n• 鮮牛奶 4 瓶（每瓶 90 元，干擾資訊）\n• 綜合果汁 5 公升（預計分裝成多壺）\n• 鮮奶油 2 盒（下午 3 點前要用完）\n\n另外，店長從另一桶「古早味紅茶」倒出 3 份，每份 1又3/4 公升去調飲料，最後桶子裡還剩下 2又2/4 公升。',
      prompt: '根據備料紀錄，請問那桶「古早味紅茶」在還沒倒出之前，「原本」有多少公升？',
      options: [
        '7又3/4 公升',
        '6又3/4 公升',
        '7又1/4 公升',
        '8又1/4 公升'
      ],
      answer: 0,
      explanation: '問「原本」要把倒出的和剩下的加回來！先算倒出 3 份：1又3/4 × 3 ＝ 7/4 × 3 ＝ 21/4 ＝ 5又1/4（公升）。再加上剩下的 2又2/4 公升：5又1/4 ＋ 2又2/4 ＝ 7又3/4（公升）。'
    },
    {
      id: 'math-v4-003',
      unit: 'U9',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '偵錯挑刺',
      concept: '整數減帶分數借位錯誤步驟診斷',
      conceptGroup: 'math-u9-frac-sub',
      mathGeneratorKey: 'u9-fraction-borrow',
      source: '👨‍🏫 命題老師素養特訓・誰算錯了',
      prompt: '黑板上的題目是「6 － 2又3/5 ＝ ？」，下面四位同學分享自己的算法，請問哪一位同學的算法「錯誤」？',
      options: [
        '小安：把 6 改寫成 5又5/5，再減去 2又3/5，得到 3又2/5',
        '小晴：先全化成假分數，30/5 － 13/5 ＝ 17/5，再換回帶分數 3又2/5',
        '小宇：先算整數 6 － 2 ＝ 4，再把 4 借 1 變成 3又5/5 減去 3/5，得到 3又2/5',
        '小豪：先算整數 6 － 2 ＝ 4，分數 3/5 沒有東西可以減就直接保留，得到 4又3/5'
      ],
      answer: 3,
      explanation: '被減數是整數 6，必須把 1 借成 5/5 再減去 3/5，正確答案是 3又2/5。小豪沒有減掉 3/5，反而直接把 3/5 留在答案裡，這是期末考最常見的借位大陷阱！'
    },
    {
      id: 'math-v4-004',
      unit: 'U9',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '區間陷阱',
      concept: '區間內假分數篩選與總和（指定格式）',
      conceptGroup: 'math-u9-frac-type',
      mathGeneratorKey: 'u9-frac-range',
      source: '👨‍🏫 命題老師素養特訓・U9篩選',
      prompt: '分母是 7 的所有「假分數」當中，大於 1又2/7 且小於 2又1/7 的分數有哪些？請算出這些分數的「總和」，並寫成【假分數】（格式：分子/分母）。',
      inputMode: 'fraction',
      placeholder: '輸入假分數（分子/分母）',
      answer: ['60/7'],
      explanation: '先把兩邊都換成假分數：1又2/7 ＝ 9/7，2又1/7 ＝ 15/7。夾在兩者之間（不含兩端）的分數有：10/7、11/7、12/7、13/7、14/7（注意 14/7＝2 也是假分數！）。分子相加：10＋11＋12＋13＋14＝60，總和是假分數 60/7。'
    },
    {
      id: 'math-v4-005',
      unit: 'U9',
      difficulty: 'hard',
      type: 'multi',
      isTeacherChallenge: true,
      teacherTag: '概念陷阱',
      concept: '真分數、假分數與帶分數定義多選辨析',
      conceptGroup: 'math-u9-frac-type',
      mathGeneratorKey: 'u9-frac-convert',
      source: '👨‍🏫 命題老師素養特訓・U9定義',
      prompt: '關於真分數、假分數和帶分數的敘述，下列哪些「正確」？（複選，請全選對）',
      options: [
        '分子和分母一樣大的分數（例如 7/7）屬於假分數',
        '帶分數由大於 0 的整數和真分數組成，所以一定大於 1',
        '所有的假分數都一定比 1 大',
        '「3又4/3」是一個寫法標準正確的帶分數',
        '把 2又3/5 化成假分數時，新分子應該是 2×5＋3＝13'
      ],
      answer: [0, 1, 4],
      explanation: '分子≧分母就是假分數，所以假分數「可以等於 1」（例如 7/7），並不是全部都比 1 大；標準帶分數的分數部分必須是真分數，所以 3又4/3 不是正確的帶分數寫法（應寫成 4又1/3）。'
    },
    {
      id: 'math-v4-006',
      unit: 'U10',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '圖表陷阱',
      concept: '含省略符號雙折線氣溫圖溫差比較',
      conceptGroup: 'math-u10-line-chart',
      mathGeneratorKey: 'u10-omitted-dual-line',
      source: '👨‍🏫 命題老師素養特訓・U10重災區',
      svg: `<svg viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg" style="max-width:440px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="440" height="230" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
        <text x="220" y="22" font-size="13.5" font-weight="bold" text-anchor="middle" fill="#0F172A">臺北與墾丁 1～6 月平均氣溫雙折線圖（℃）</text>
        <line x1="62" y1="36" x2="62" y2="176" stroke="#334155" stroke-width="2"/>
        <path d="M56 179 Q62 173 68 179 Q62 185 56 179" fill="none" stroke="#334155" stroke-width="1.5"/>
        <path d="M55 184 L62 180 L69 184" fill="none" stroke="#334155" stroke-width="1.8"/>
        <line x1="62" y1="176" x2="62" y2="196" stroke="#334155" stroke-width="2"/>
        <line x1="62" y1="196" x2="405" y2="196" stroke="#334155" stroke-width="2"/>
        <!-- Horizontal grid lines: 16..30 (every 2 deg = 20px, 16 at y=170, 30 at y=30) Wait keep within y=170..38 (10px per deg) -->
        <g stroke="#E2E8F0" stroke-width="1">
          <line x1="62" y1="170" x2="405" y2="170"/>
          <line x1="62" y1="150" x2="405" y2="150"/>
          <line x1="62" y1="130" x2="405" y2="130"/>
          <line x1="62" y1="110" x2="405" y2="110"/>
          <line x1="62" y1="90" x2="405" y2="90"/>
          <line x1="62" y1="70" x2="405" y2="70"/>
          <line x1="62" y1="50" x2="405" y2="50"/>
        </g>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="54" y="199">0</text>
          <text x="54" y="174">16</text>
          <text x="54" y="154">18</text>
          <text x="54" y="134">20</text>
          <text x="54" y="114">22</text>
          <text x="54" y="94">24</text>
          <text x="54" y="74">26</text>
          <text x="54" y="54">28</text>
          <text x="54" y="39">30</text>
        </g>
        <!-- Months x: 95, 152, 209, 266, 323, 380 -->
        <g font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle">
          <text x="95" y="213">1月</text><text x="152" y="213">2月</text><text x="209" y="213">3月</text>
          <text x="266" y="213">4月</text><text x="323" y="213">5月</text><text x="380" y="213">6月</text>
        </g>
        <!-- 臺北: 16,18,20,23,26,29 -> y = 170 - (t-16)*10 -->
        <polyline points="95,170 152,150 209,130 266,100 323,70 380,40" fill="none" stroke="#2563EB" stroke-width="2.6"/>
        <g fill="#2563EB">
          <circle cx="95" cy="170" r="4"/><circle cx="152" cy="150" r="4"/><circle cx="209" cy="130" r="4"/>
          <circle cx="266" cy="100" r="4"/><circle cx="323" cy="70" r="4"/><circle cx="380" cy="40" r="4"/>
        </g>
        <!-- 墾丁: 22,23,24,25,27,29 -> y = 170 - (t-16)*10 -->
        <polyline points="95,110 152,100 209,90 266,80 323,60 380,40" fill="none" stroke="#EA580C" stroke-width="2.6"/>
        <g fill="#EA580C">
          <rect x="91" y="106" width="8" height="8"/><rect x="148" y="96" width="8" height="8"/><rect x="205" y="86" width="8" height="8"/>
          <rect x="262" y="76" width="8" height="8"/><rect x="319" y="56" width="8" height="8"/><rect x="376" y="36" width="8" height="8"/>
        </g>
        <!-- Legend -->
        <rect x="290" y="152" width="108" height="38" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
        <circle cx="304" cy="164" r="3.5" fill="#2563EB"/><text x="314" y="168" font-size="11" fill="#1E3A8A">臺北（℃）</text>
        <rect x="300.5" y="175" width="7" height="7" fill="#EA580C"/><text x="314" y="183" font-size="11" fill="#9A3412">墾丁（℃）</text>
      </svg>`,
      prompt: '觀察雙折線圖（每條橫線間距代表 2℃，中間剛好在兩線之間就是單數度）：\n臺北 1～6 月依序為 16、18、20、23、26、29℃；墾丁為 22、23、24、25、27、29℃。\n請問「兩地溫差最大的月份」與「兩地溫差最小的月份」，它們的溫差「相差」幾 ℃？',
      inputMode: 'number',
      placeholder: '輸入數字（℃）',
      answer: ['6', '6度', '6℃', '6°C'],
      explanation: '先逐月算兩地溫差：1月＝22－16＝6℃（最大）；2月＝5℃；3月＝4℃；4月＝2℃；5月＝1℃；6月＝29－29＝0℃（最小）。最大與最小溫差相差 6－0＝6℃！'
    },
    {
      id: 'math-v4-007',
      unit: 'U10',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '省略軸陷阱',
      concept: '雙折線圖省略符號迷思與斜率判讀',
      conceptGroup: 'math-u10-line-chart',
      mathGeneratorKey: 'u10-omitted-dual-line',
      source: '👨‍🏫 命題老師素養特訓・U10重災區',
      svg: `<svg viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg" style="max-width:440px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="440" height="230" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
        <text x="220" y="22" font-size="13.5" font-weight="bold" text-anchor="middle" fill="#0F172A">臺北與墾丁 1～6 月平均氣溫雙折線圖（℃）</text>
        <line x1="62" y1="36" x2="62" y2="176" stroke="#334155" stroke-width="2"/>
        <path d="M55 184 L62 180 L69 184" fill="none" stroke="#334155" stroke-width="1.8"/>
        <line x1="62" y1="176" x2="62" y2="196" stroke="#334155" stroke-width="2"/>
        <line x1="62" y1="196" x2="405" y2="196" stroke="#334155" stroke-width="2"/>
        <g stroke="#E2E8F0" stroke-width="1">
          <line x1="62" y1="170" x2="405" y2="170"/><line x1="62" y1="150" x2="405" y2="150"/>
          <line x1="62" y1="130" x2="405" y2="130"/><line x1="62" y1="110" x2="405" y2="110"/>
          <line x1="62" y1="90" x2="405" y2="90"/><line x1="62" y1="70" x2="405" y2="70"/>
          <line x1="62" y1="50" x2="405" y2="50"/>
        </g>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="54" y="199">0</text><text x="54" y="174">16</text><text x="54" y="154">18</text>
          <text x="54" y="134">20</text><text x="54" y="114">22</text><text x="54" y="94">24</text>
          <text x="54" y="74">26</text><text x="54" y="54">28</text><text x="54" y="39">30</text>
        </g>
        <g font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle">
          <text x="95" y="213">1月</text><text x="152" y="213">2月</text><text x="209" y="213">3月</text>
          <text x="266" y="213">4月</text><text x="323" y="213">5月</text><text x="380" y="213">6月</text>
        </g>
        <polyline points="95,170 152,150 209,130 266,100 323,70 380,40" fill="none" stroke="#2563EB" stroke-width="2.6"/>
        <g fill="#2563EB">
          <circle cx="95" cy="170" r="4"/><circle cx="152" cy="150" r="4"/><circle cx="209" cy="130" r="4"/>
          <circle cx="266" cy="100" r="4"/><circle cx="323" cy="70" r="4"/><circle cx="380" cy="40" r="4"/>
        </g>
        <polyline points="95,110 152,100 209,90 266,80 323,60 380,40" fill="none" stroke="#EA580C" stroke-width="2.6"/>
        <g fill="#EA580C">
          <rect x="91" y="106" width="8" height="8"/><rect x="148" y="96" width="8" height="8"/><rect x="205" y="86" width="8" height="8"/>
          <rect x="262" y="76" width="8" height="8"/><rect x="319" y="56" width="8" height="8"/><rect x="376" y="36" width="8" height="8"/>
        </g>
        <rect x="290" y="152" width="108" height="38" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
        <circle cx="304" cy="164" r="3.5" fill="#2563EB"/><text x="314" y="168" font-size="11" fill="#1E3A8A">臺北（℃）</text>
        <rect x="300.5" y="175" width="7" height="7" fill="#EA580C"/><text x="314" y="183" font-size="11" fill="#9A3412">墾丁（℃）</text>
      </svg>`,
      prompt: '根據這張含「省略符號」的雙折線氣溫圖，下列哪一項解讀「錯誤」？',
      options: [
        '因為省略符號下方省略了 0℃～16℃，所以不能直接量「兩點離底軸高度的倍數」來比氣溫倍數',
        '3～4 月、4～5 月、5～6 月，臺北每個月都是上升 3℃，比墾丁上升得更快',
        '從 1 月到 6 月，臺北總共上升 13℃，墾丁總共上升 7℃',
        '圖中 1 月時，臺北的折線高度離底軸最近，代表 1 月臺北是 0℃'
      ],
      answer: 3,
      explanation: '縱軸最底部 0 到 16 之間有「省略符號」，表示省略了 0℃～16℃ 的區段！因此 1 月臺北對齊的是「16℃」而不是 0℃，也絕對不能直接用線條離底軸高度來算倍數。'
    },
    {
      id: 'math-v4-008',
      unit: 'U10',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '單位地雷',
      concept: '折線圖「百元」縱軸單位陷阱與增幅比較',
      conceptGroup: 'math-u10-line-chart',
      mathGeneratorKey: 'u10-line-svg',
      source: '👨‍🏫 命題老師素養特訓・單位陷阱',
      svg: `<svg viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" style="max-width:430px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="430" height="220" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
        <text x="215" y="22" font-size="13.5" font-weight="bold" text-anchor="middle" fill="#0F172A">園遊會兩班累積營業額折線圖（單位：百元）</text>
        <line x1="60" y1="38" x2="60" y2="170" stroke="#334155" stroke-width="2"/>
        <path d="M53 177 L60 173 L67 177" fill="none" stroke="#334155" stroke-width="1.8"/>
        <line x1="60" y1="170" x2="60" y2="188" stroke="#334155" stroke-width="2"/>
        <line x1="60" y1="188" x2="395" y2="188" stroke="#334155" stroke-width="2"/>
        <!-- y: 10 at 165, 26 at 37 (8px per 1 hundred) -->
        <g stroke="#E2E8F0" stroke-width="1">
          <line x1="60" y1="165" x2="395" y2="165"/><line x1="60" y1="149" x2="395" y2="149"/>
          <line x1="60" y1="133" x2="395" y2="133"/><line x1="60" y1="117" x2="395" y2="117"/>
          <line x1="60" y1="101" x2="395" y2="101"/><line x1="60" y1="85" x2="395" y2="85"/>
          <line x1="60" y1="69" x2="395" y2="69"/><line x1="60" y1="53" x2="395" y2="53"/>
        </g>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="52" y="191">0</text><text x="52" y="169">10</text><text x="52" y="153">12</text>
          <text x="52" y="137">14</text><text x="52" y="121">16</text><text x="52" y="105">18</text>
          <text x="52" y="89">20</text><text x="52" y="73">22</text><text x="52" y="57">24</text>
          <text x="52" y="42">26</text>
        </g>
        <!-- x: 105, 190, 275, 360 -->
        <g font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle">
          <text x="105" y="206">10:00</text><text x="190" y="206">11:00</text><text x="275" y="206">12:00</text><text x="360" y="206">13:00</text>
        </g>
        <!-- 四甲: 12, 15, 22, 25 -> y = 165 - (v-10)*8 -->
        <polyline points="105,149 190,125 275,69 360,45" fill="none" stroke="#2563EB" stroke-width="2.6"/>
        <g fill="#2563EB"><circle cx="105" cy="149" r="4"/><circle cx="190" cy="125" r="4"/><circle cx="275" cy="69" r="4"/><circle cx="360" cy="45" r="4"/></g>
        <!-- 四乙: 14, 18, 20, 24 -> y = 165 - (v-10)*8 -->
        <polyline points="105,133 190,101 275,85 360,53" fill="none" stroke="#DC2626" stroke-width="2.6"/>
        <g fill="#DC2626"><rect x="101" y="129" width="8" height="8"/><rect x="186" y="97" width="8" height="8"/><rect x="271" y="81" width="8" height="8"/><rect x="356" y="49" width="8" height="8"/></g>
        <g font-size="10.5" fill="#1E3A8A" font-weight="bold">
          <text x="90" y="160">12</text><text x="183" y="140">15</text><text x="268" y="61">22</text><text x="353" y="38">25</text>
        </g>
        <g font-size="10.5" fill="#991B1B" font-weight="bold">
          <text x="90" y="125">14</text><text x="183" y="94">18</text><text x="268" y="99">20</text><text x="353" y="68">24</text>
        </g>
        <rect x="285" y="144" width="102" height="38" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
        <circle cx="299" cy="156" r="3.5" fill="#2563EB"/><text x="309" y="160" font-size="11" fill="#1E3A8A">四年甲班</text>
        <rect x="295.5" y="167" width="7" height="7" fill="#DC2626"/><text x="309" y="175" font-size="11" fill="#991B1B">四年乙班</text>
      </svg>`,
      prompt: '請仔細看標題上的單位！請問從 11:00 到 12:00 這一小時內，「四年甲班」增加的營業額比「四年乙班」增加的營業額多幾元？',
      inputMode: 'number',
      placeholder: '輸入金額（元）',
      answer: ['500', '500元'],
      explanation: '縱軸單位是「百元」！11:00～12:00 四年甲班增加了 22－15＝7（百元）＝700 元；四年乙班增加了 20－18＝2（百元）＝200 元。兩班相差 700－200＝500 元！忘了乘 100 寫 5 就會掉進單位陷阱喔。'
    },
    {
      id: 'math-v4-009',
      unit: 'U10',
      difficulty: 'hard',
      type: 'multi',
      isTeacherChallenge: true,
      teacherTag: '圖表陷阱',
      concept: '雙折線圖綜合判讀與單位換算',
      conceptGroup: 'math-u10-line-chart',
      mathGeneratorKey: 'u10-line-svg',
      source: '👨‍🏫 命題老師素養特訓・U10綜合',
      svg: `<svg viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" style="max-width:430px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="430" height="220" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
        <text x="215" y="22" font-size="13.5" font-weight="bold" text-anchor="middle" fill="#0F172A">園遊會兩班累積營業額折線圖（單位：百元）</text>
        <line x1="60" y1="38" x2="60" y2="170" stroke="#334155" stroke-width="2"/>
        <path d="M53 177 L60 173 L67 177" fill="none" stroke="#334155" stroke-width="1.8"/>
        <line x1="60" y1="170" x2="60" y2="188" stroke="#334155" stroke-width="2"/>
        <line x1="60" y1="188" x2="395" y2="188" stroke="#334155" stroke-width="2"/>
        <g stroke="#E2E8F0" stroke-width="1">
          <line x1="60" y1="165" x2="395" y2="165"/><line x1="60" y1="149" x2="395" y2="149"/>
          <line x1="60" y1="133" x2="395" y2="133"/><line x1="60" y1="117" x2="395" y2="117"/>
          <line x1="60" y1="101" x2="395" y2="101"/><line x1="60" y1="85" x2="395" y2="85"/>
          <line x1="60" y1="69" x2="395" y2="69"/><line x1="60" y1="53" x2="395" y2="53"/>
        </g>
        <g font-size="11" fill="#475569" text-anchor="end">
          <text x="52" y="191">0</text><text x="52" y="169">10</text><text x="52" y="153">12</text>
          <text x="52" y="137">14</text><text x="52" y="121">16</text><text x="52" y="105">18</text>
          <text x="52" y="89">20</text><text x="52" y="73">22</text><text x="52" y="57">24</text>
          <text x="52" y="42">26</text>
        </g>
        <g font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle">
          <text x="105" y="206">10:00</text><text x="190" y="206">11:00</text><text x="275" y="206">12:00</text><text x="360" y="206">13:00</text>
        </g>
        <polyline points="105,149 190,125 275,69 360,45" fill="none" stroke="#2563EB" stroke-width="2.6"/>
        <g fill="#2563EB"><circle cx="105" cy="149" r="4"/><circle cx="190" cy="125" r="4"/><circle cx="275" cy="69" r="4"/><circle cx="360" cy="45" r="4"/></g>
        <polyline points="105,133 190,101 275,85 360,53" fill="none" stroke="#DC2626" stroke-width="2.6"/>
        <g fill="#DC2626"><rect x="101" y="129" width="8" height="8"/><rect x="186" y="97" width="8" height="8"/><rect x="271" y="81" width="8" height="8"/><rect x="356" y="49" width="8" height="8"/></g>
        <g font-size="10.5" fill="#1E3A8A" font-weight="bold">
          <text x="90" y="160">12</text><text x="183" y="140">15</text><text x="268" y="61">22</text><text x="353" y="38">25</text>
        </g>
        <g font-size="10.5" fill="#991B1B" font-weight="bold">
          <text x="90" y="125">14</text><text x="183" y="94">18</text><text x="268" y="99">20</text><text x="353" y="68">24</text>
        </g>
        <rect x="285" y="144" width="102" height="38" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
        <circle cx="299" cy="156" r="3.5" fill="#2563EB"/><text x="309" y="160" font-size="11" fill="#1E3A8A">四年甲班</text>
        <rect x="295.5" y="167" width="7" height="7" fill="#DC2626"/><text x="309" y="175" font-size="11" fill="#991B1B">四年乙班</text>
      </svg>`,
      prompt: '觀察「園遊會兩班累積營業額折線圖」，下列哪些敘述「正確」？（複選）',
      options: [
        '兩班在 12:00 時的累積營業額相差 200 元',
        '10:00 到 11:00 之間，四年乙班的線段比較陡，代表這一小時增加的錢比較多',
        '13:00 結束時，兩班累積營業額合計是 49 元',
        '從 10:00 到 13:00，四年甲班總共多增加了 1300 元'
      ],
      answer: [0, 1, 3],
      explanation: '記得單位是「百元」：12:00 兩班相差 22－20＝2（百元）＝200 元；10:00～11:00 乙班增加 400 元大於甲班 300 元；13:00 合計是 25＋24＝49（百元）＝「4900 元」而不是 49 元；甲班 10:00～13:00 增加 2500－1200＝1300 元。'
    },
    {
      id: 'math-v4-010',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '反敘述比較',
      concept: '小數連鎖比較與混單位換算',
      conceptGroup: 'math-u7-decimal-word',
      mathGeneratorKey: 'u7-decimal-compare-chain',
      source: '👨‍🏫 命題老師素養特訓・U7重災區',
      prompt: '運動會跳遠比賽：甲跳了 1.85 公尺，乙比甲少跳 18 公分，丙比乙多跳 0.36 公尺。請問「丙比甲遠幾公尺」？（請用小數作答）',
      inputMode: 'decimal',
      placeholder: '輸入小數（公尺）',
      answer: ['0.18', '0.18公尺'],
      explanation: '先把單位統一成「公尺」：18 公分＝0.18 公尺。乙＝1.85－0.18＝1.67（公尺）；丙＝1.67＋0.36＝2.03（公尺）；丙比甲遠：2.03－1.85＝0.18（公尺）。'
    },
    {
      id: 'math-v4-011',
      unit: 'U7',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '偵錯挑刺',
      concept: '小數直式減法未補零借位診斷',
      conceptGroup: 'math-u7-decimal-calc',
      mathGeneratorKey: 'u7-decimal-sub',
      source: '👨‍🏫 命題老師素養特訓・誰算錯了',
      prompt: '計算「5.2 － 1.75」時，小豪寫出直式後把百分位的 5 直接抄下來，算出 3.55。請問他錯在哪裡？正確答案是多少？',
      options: [
        '被減數 5.2 的百分位要補 0（寫成 5.20）再向十分位借位減，正確答案是 3.45',
        '小豪對齊錯了，應該把 2 和 5 對齊，正確答案是 4.45',
        '應該改成 1.75 減去 5.2，正確答案是 3.55',
        '十分位 2 不夠減 7 時不需要向個位借 1，正確答案是 4.45'
      ],
      answer: 0,
      explanation: '小數加減法要對齊「小數點」，位數不足的後面要補 0：5.20 － 1.75，百分位 0 不夠減 5 要借位成 10－5＝5；十分位剩 1 不夠減 7 再向個位借 1 成 11－7＝4；個位剩 4－1＝3，所以正解是 3.45！'
    },
    {
      id: 'math-v4-012',
      unit: 'U7',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '生活素養',
      concept: '購物清單干擾資訊與小數找零',
      conceptGroup: 'math-u7-decimal-word',
      mathGeneratorKey: 'u7-decimal-word',
      source: '👨‍🏫 命題老師素養特訓・U7應用',
      passage: '【愛心文具行特價表】\n• 彩虹直尺：18.5 元\n• 精裝筆記本：45.75 元\n• 自動鉛筆：32.5 元\n• 造型貼紙包：24.8 元',
      prompt: '小雯只買了「1 本精裝筆記本」和「1 支自動鉛筆」，拿一張 100 元紙鈔給老闆，請問老闆要「找回」幾元？',
      inputMode: 'decimal',
      placeholder: '輸入小數金額（元）',
      answer: ['21.75', '21.75元'],
      explanation: '忽略沒買的直尺和貼紙！兩樣商品共：45.75 ＋ 32.50 ＝ 78.25（元）。找回：100.00 － 78.25 ＝ 21.75（元）。'
    },
    {
      id: 'math-v4-013',
      unit: 'U6',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '幾何摺紙',
      concept: '對摺剪紙展開求等腰三角形頂角',
      conceptGroup: 'math-u6-isosceles',
      mathGeneratorKey: 'u6-isosceles-angle',
      source: '👨‍🏫 命題老師素養特訓・U6重災區',
      svg: `<svg viewBox="0 0 380 145" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="380" height="145" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
        <!-- Folded half -->
        <rect x="42" y="25" width="70" height="90" fill="#E0F2FE" stroke="#0369A1" stroke-width="2"/>
        <line x1="42" y1="25" x2="42" y2="115" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,4"/>
        <polygon points="42,25 112,115 42,115" fill="#BFDBFE" stroke="#1E40AF" stroke-width="2"/>
        <text x="27" y="75" font-size="11" fill="#DC2626" font-weight="bold" text-anchor="middle">摺線</text>
        <text x="90" y="108" font-size="12" fill="#1E3A8A" font-weight="bold">65°</text>
        <text x="77" y="133" font-size="11" fill="#475569" text-anchor="middle">對摺剪開（標示底角）</text>
        <!-- Arrow -->
        <text x="165" y="76" font-size="22" fill="#2563EB" font-weight="bold">→</text>
        <!-- Opened isosceles triangle -->
        <polygon points="275,25 205,115 345,115" fill="#FEF3C7" stroke="#B45309" stroke-width="2.4"/>
        <line x1="275" y1="25" x2="275" y2="115" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5,4"/>
        <text x="275" y="54" font-size="13" fill="#B45309" font-weight="bold" text-anchor="middle">？°</text>
        <text x="225" y="108" font-size="12" fill="#92400E" font-weight="bold">65°</text>
        <text x="323" y="108" font-size="12" fill="#92400E" font-weight="bold">65°</text>
        <text x="275" y="133" font-size="11" fill="#475569" text-anchor="middle">展開後是等腰三角形</text>
      </svg>`,
      prompt: '把一張長方形色紙對摺後，沿斜線剪開再展開，得到一個等腰三角形（如圖）。已知其中一個底角是 65°，請問展開後的「頂角」是多少度？',
      inputMode: 'number',
      placeholder: '輸入度數',
      answer: ['50', '50度', '50°'],
      explanation: '等腰三角形的兩個底角相等，都是 65°。三角形內角和是 180°，所以頂角＝180°－65°－65°＝50°！（也可以從右半直角三角形先算半個頂角 90°－65°＝25°，展開乘以 2 一樣是 50°。）'
    },
    {
      id: 'math-v4-014',
      unit: 'U6',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '複合圖形',
      concept: '複合分割三角形角度分類辨析',
      conceptGroup: 'math-u6-types',
      mathGeneratorKey: 'u6-triangle-type',
      source: '👨‍🏫 命題老師素養特訓・U6推理',
      svg: `<svg viewBox="0 0 400 175" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="400" height="175" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
        <!-- B=(40,145), D=(230,145), C=(345,145), A=(287,45) approx accurate proportions -->
        <polygon points="40,145 230,145 287,45" fill="#DBEAFE" stroke="#1E40AF" stroke-width="2.2"/>
        <polygon points="230,145 345,145 287,45" fill="#DCFCE7" stroke="#15803D" stroke-width="2.2"/>
        <text x="287" y="34" font-size="14" font-weight="bold" text-anchor="middle" fill="#0F172A">A</text>
        <text x="27" y="150" font-size="14" font-weight="bold" fill="#0F172A">B</text>
        <text x="228" y="164" font-size="14" font-weight="bold" text-anchor="middle" fill="#0F172A">D</text>
        <text x="352" y="150" font-size="14" font-weight="bold" fill="#0F172A">C</text>
        <!-- Angle labels -->
        <text x="90" y="138" font-size="11.5" font-weight="bold" fill="#1E3A8A">30°</text>
        <text x="206" y="137" font-size="11.5" font-weight="bold" fill="#1E3A8A">120°</text>
        <text x="242" y="137" font-size="11.5" font-weight="bold" fill="#166534">60°</text>
        <text x="315" y="138" font-size="11.5" font-weight="bold" fill="#166534">60°</text>
        <text x="255" y="83" font-size="11.5" font-weight="bold" fill="#1E3A8A">30°</text>
        <text x="288" y="75" font-size="11.5" font-weight="bold" fill="#166534">60°</text>
      </svg>`,
      prompt: '觀察上圖的複合三角形（點 D 在底邊 BC 上，包含小三角形 △ABD、△ADC 和大三角形 △ABC）。下列哪一項敘述「錯誤」？',
      options: [
        '△ABD 有一個 120° 的角且兩底角都是 30°，所以它是鈍角等腰三角形',
        '△ADC 的三個內角都是 60°，它是正三角形，也是銳角三角形',
        '外圍的大三角形 △ABC 三個角分別是 30°、90°、60°，是直角三角形',
        '圖中一共可以數出 3 個三角形，而且其中有 2 個是銳角三角形'
      ],
      answer: 3,
      explanation: '分別檢查三個三角形：△ABD（30°、120°、30°）是「鈍角三角形」；△ADC（60°、60°、60°）是「銳角（正）三角形」；△ABC（30°、90°、60°）是「直角三角形」。所以只有「1 個」銳角三角形，不是 2 個！'
    },
    {
      id: 'math-v4-015',
      unit: 'U8',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '併式括號',
      concept: '兩步驟問題合併成單一四則算式（括號陷阱）',
      conceptGroup: 'math-u8-bracket-rule',
      mathGeneratorKey: 'u8-equiv-rule',
      source: '👨‍🏫 命題老師素養特訓・U8陷阱',
      prompt: '「老師準備 120 張色紙，平分給 4 組，每組有 3 位同學，請問平均每人分到幾張？」如果想把這個問題併成「一個算式」並算出正確答案，下列哪一個算式正確？',
      options: [
        '120 ÷ (4 × 3) ＝ 10',
        '120 ÷ 4 × 3 ＝ 90',
        '120 ÷ (4 ＋ 3) ＝ 17',
        '120 × (4 ÷ 3) ＝ 160'
      ],
      answer: 0,
      explanation: '先算總共有幾位同學「4 × 3 ＝ 12 人」，再拿 120 張平分給 12 人，必須加括號先算乘法：120 ÷ (4 × 3) ＝ 120 ÷ 12 ＝ 10（張）！如果不加括號寫成 120 ÷ 4 × 3，會由左而右誤算成 90 張。'
    },
    {
      id: 'math-v4-016',
      unit: 'U8',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '生活素養',
      concept: '團體票優惠與干擾數字兩步驟計算',
      conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-word-save',
      source: '👨‍🏫 命題老師素養特訓・U8應用',
      passage: '【奇幻樂園收費公告】\n• 全票／一般門票：每張 320 元\n• 團體優惠：滿 10 人（含）每人折價 45 元\n• 園區停車費：每次 50 元\n• 紀念遮陽帽：每頂 180 元',
      prompt: '班上有 12 位同學和 2 位家長一起買團體票入園，另外付了 2 次汽車停車費。請問「只計算門票錢」總共需要付多少元？',
      inputMode: 'number',
      placeholder: '輸入金額（元）',
      answer: ['3850', '3850元'],
      explanation: '注意題目只問「門票錢」（停車費是干擾資訊！）。總人數＝12＋2＝14 人（已滿 10 人），每人門票＝320－45＝275 元。總門票錢＝275 × 14 ＝ 275×10 ＋ 275×4 ＝ 2750 ＋ 1100 ＝ 3850（元）。'
    }
  ],

  // =========================================================================
  // 自然（翰林 4上 U3 物質的變化、U4 聲音與光）16 題
  // =========================================================================
  science: [
    {
      id: 'sci-v4-001',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '實驗變因',
      concept: '鐵生鏽控制變因對照組實驗設計',
      conceptGroup: 'sci-matter-rust',
      source: '👨‍🏫 命題老師素養特訓・U3實驗',
      passage: '【四支鐵釘防鏽對照實驗】\n老師將四支相同、無鏽斑的鐵釘分別放進四支試管：\n• 甲管：浸入一半「自來水」，試管口「不塞」（有水＋有空氣）\n• 乙管：完全浸入「煮沸冷卻水」，水面滴一層油且塞緊（有水＋隔絕空氣）\n• 丙管：試管完全「乾燥」，放乾燥劑並塞緊（無水＋有空氣）\n• 丁管：浸入一半「檸檬汁」，試管口「不塞」（酸性水＋有空氣）',
      svg: `<svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" style="max-width:420px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="420" height="155" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
        <!-- Tube A -->
        <g transform="translate(36,22)">
          <rect x="0" y="10" width="44" height="90" rx="12" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
          <rect x="2" y="55" width="40" height="43" rx="10" fill="#BAE6FD"/>
          <line x1="22" y1="30" x2="22" y2="85" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
          <text x="22" y="118" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">甲：半水開口</text>
        </g>
        <!-- Tube B -->
        <g transform="translate(132,22)">
          <rect x="0" y="10" width="44" height="90" rx="12" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
          <rect x="-2" y="2" width="48" height="11" rx="3" fill="#94A3B8"/>
          <rect x="2" y="34" width="40" height="64" rx="10" fill="#BAE6FD"/>
          <rect x="2" y="28" width="40" height="7" fill="#FCD34D"/>
          <line x1="22" y1="45" x2="22" y2="88" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
          <text x="22" y="118" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">乙：水＋油封</text>
        </g>
        <!-- Tube C -->
        <g transform="translate(228,22)">
          <rect x="0" y="10" width="44" height="90" rx="12" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
          <rect x="-2" y="2" width="48" height="11" rx="3" fill="#94A3B8"/>
          <circle cx="14" cy="90" r="3" fill="#CBD5E1"/><circle cx="30" cy="90" r="3" fill="#CBD5E1"/>
          <line x1="22" y1="30" x2="22" y2="85" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
          <text x="22" y="118" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">丙：乾燥密閉</text>
        </g>
        <!-- Tube D -->
        <g transform="translate(324,22)">
          <rect x="0" y="10" width="44" height="90" rx="12" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
          <rect x="2" y="55" width="40" height="43" rx="10" fill="#FEF08A"/>
          <line x1="22" y1="30" x2="22" y2="85" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
          <text x="22" y="118" font-size="11.5" font-weight="bold" text-anchor="middle" fill="#0F172A">丁：檸檬汁開口</text>
        </g>
      </svg>`,
      prompt: '做實驗一次只能改變「一個操縱變因」。如果想證明「空氣（氧氣）是鐵釘生鏽的必要條件」，應該選擇比較哪兩支試管？',
      options: [
        '甲和乙（都有水，唯一差別是有沒有接觸空氣）',
        '甲和丙（唯一差別是有沒有水）',
        '乙和丙（水和空氣都不一樣）',
        '甲和丁（比較水溶液的酸鹼性）'
      ],
      answer: 0,
      explanation: '「甲和乙」都浸在水裡，唯一改變的條件就是「空氣是否接觸鐵釘」（乙用油層隔絕空氣）；「甲和丙」證明的是「水」的影響；「甲和丁」則是比較「酸鹼性」的影響。'
    },
    {
      id: 'sci-v4-002',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '偵錯挑刺',
      concept: '鐵生鏽速度與酸鹼／防鏽迷思推論',
      conceptGroup: 'sci-matter-rust',
      source: '👨‍🏫 命題老師素養特訓・U3實驗',
      passage: '【四支鐵釘防鏽對照實驗】\n• 甲管：浸入一半自來水，開口（有水＋有空氣）\n• 乙管：完全浸入煮沸冷卻水，油層隔絕空氣（有水＋無空氣）\n• 丙管：乾燥試管放乾燥劑密閉（無水＋有空氣）\n• 丁管：浸入一半檸檬汁，開口（酸性液體＋有空氣）',
      prompt: '放置三天後，四位同學預測實驗結果與防鏽方法，哪一位同學的推論「錯誤」？',
      options: [
        '丁管浸在酸性檸檬汁中又有空氣，鐵釘生鏽的速度通常會比甲管更快',
        '丙管保持乾燥沒有水分，鐵釘最不容易生鏽',
        '乙管上方滴油隔絕空氣，可以減少氧氣進入水中，較不容易生鏽',
        '只要把鐵釘塗上漂亮的彩色水彩顏料，就算泡在檸檬水裡也不會再氧化生鏽'
      ],
      answer: 3,
      explanation: '鐵接觸水、空氣及酸性物質會加速氧化生鏽。一般水彩顏料會溶於水並脫落，無法有效隔絕水分與空氣（真正的防鏽需用防水油漆、抹油、電鍍或保持乾燥）。'
    },
    {
      id: 'sci-v4-003',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '實驗變因',
      concept: '酵母菌發酵溫度對照實驗設計',
      conceptGroup: 'sci-matter-yeast',
      source: '👨‍🏫 命題老師素養特訓・U3實驗',
      passage: '【四碗麵團發酵實驗紀錄表】\n同學想研究「麵團膨脹」的原因，調配四碗等量麵粉與水：\n• A 碗：加酵母菌｜放置 28℃ 溫暖室溫 → 1 小時後大幅膨脹\n• B 碗：加酵母菌｜放置 4℃ 冰箱冷藏 → 1 小時後幾乎沒變化\n• C 碗：加酵母菌｜用 95℃ 滾水拌揉 → 1 小時後完全沒膨脹\n• D 碗：不加酵母菌｜放置 28℃ 溫暖室溫 → 1 小時後完全沒膨脹',
      prompt: '如果想證明「酵母菌才是讓麵團發酵膨脹的必要因素」，應該選擇比較哪兩碗？',
      options: [
        'A 碗和 D 碗（溫度相同，唯一差別是有沒有加酵母菌）',
        'A 碗和 B 碗（比較溫暖和冷藏溫度）',
        'B 碗和 D 碗（溫度和酵母菌都不同）',
        'B 碗和 C 碗（比較低溫和滾水）'
      ],
      answer: 0,
      explanation: '驗證「酵母菌」的作用時，溫度必須保持一樣（控制變因），所以要挑 A 碗（28℃＋有酵母）和 D 碗（28℃＋無酵母）對照！'
    },
    {
      id: 'sci-v4-004',
      unit: 'U3',
      difficulty: 'hard',
      type: 'multi',
      isTeacherChallenge: true,
      teacherTag: '生活素養',
      concept: '酵母菌活性對高溫與低溫的反應差異',
      conceptGroup: 'sci-matter-yeast',
      source: '👨‍🏫 命題老師素養特訓・U3推理',
      passage: '【四碗麵團發酵實驗紀錄表】\n• A 碗：加酵母菌｜28℃ → 大幅膨脹\n• B 碗：加酵母菌｜4℃ 冰箱冷藏 → 幾乎沒變化\n• C 碗：加酵母菌｜95℃ 滾水拌揉 → 完全沒膨脹\n• D 碗：不加酵母菌｜28℃ → 完全沒膨脹',
      prompt: '實驗結束後，老師把 B 碗和 C 碗都移回「28℃ 溫暖室溫」再放 1 小時。下列哪些推論「正確」？（複選）',
      options: [
        'B 碗的酵母菌在低溫只是暫時休眠，回到 28℃ 後仍可能恢復活動、讓麵團膨脹',
        'C 碗的酵母菌被 95℃ 滾水燙死了，就算放回 28℃ 也無法再讓麵團膨脹',
        'C 碗放回室溫後會膨脹得比 A 碗更大',
        '麵團膨脹是因為酵母菌產生氣體，這證明溫度會影響生物活性與物質變化'
      ],
      answer: [0, 1, 3],
      explanation: '酵母菌是有生命的微生物：低溫（冷藏）只會讓它活動變慢／休眠，回溫後能繼續發酵；高溫（滾水）則會殺死酵母菌，屬於不可回復的失活，移回室溫也無法膨脹！'
    },
    {
      id: 'sci-v4-005',
      unit: 'U3',
      difficulty: 'hard',
      type: 'match',
      isTeacherChallenge: true,
      teacherTag: '數據推論',
      concept: '酸鹼檢驗數據表綜合配對',
      conceptGroup: 'sci-acid-base-indicator',
      source: '👨‍🏫 命題老師素養特訓・U3數據',
      passage: '【四杯無色液體偵探挑戰】\n• 甲杯：滴入紫色高麗菜汁後變成「紅色」，聞起來酸酸的\n• 乙杯：滴入紫色高麗菜汁後維持「紫色」，沒有特殊氣味\n• 丙杯：滴入紫色高麗菜汁後變成「藍綠色」，摸起來滑滑的\n• 丁杯：倒入溫豆漿中，能讓溫豆漿「凝固成塊」',
      prompt: '請根據檢驗結果，將左邊的四杯實驗現象與右邊最符合的物質性質或生活用途配對起來。',
      matchLeft: ['甲杯（變紅色）', '乙杯（維持紫色）', '丙杯（變藍綠色）', '丁杯（使溫豆漿凝固）'],
      matchRight: ['中性（如食鹽水或白開水）', '酸性（如白醋或檸檬汁）', '鹼性（如小蘇打水或肥皂水）', '酸性物質應用（如加醋製豆類凝塊）'],
      answer: [1, 0, 2, 3],
      explanation: '紫色高麗菜汁變色鐵律：遇「酸性」變紅色系、遇「中性」維持紫色、遇「鹼性」變藍綠色系；且「溫豆漿加酸（如醋）」會產生凝固變化。'
    },
    {
      id: 'sci-v4-006',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '生活素養',
      concept: '酸鹼清潔應用對照（水垢 vs 油汙）',
      conceptGroup: 'sci-acid-base-clean',
      source: '👨‍🏫 命題老師素養特訓・U3應用',
      passage: '【四杯無色液體偵探挑戰】\n• 甲杯：滴入紫色高麗菜汁後變成「紅色」\n• 乙杯：滴入紫色高麗菜汁後維持「紫色」\n• 丙杯：滴入紫色高麗菜汁後變成「藍綠色」',
      prompt: '媽媽想清理「熱水瓶內壁白白的水垢」以及「瓦斯爐臺面上黏膩的油汙」，依據酸鹼特性，應該分別挑選哪兩杯來清潔效果最好？',
      options: [
        '水垢選甲杯（酸性）、油汙選丙杯（鹼性）',
        '水垢選丙杯（鹼性）、油汙選甲杯（酸性）',
        '兩樣都選乙杯（中性）效果最強',
        '把甲杯和丙杯倒在一起調成強清潔劑最有效'
      ],
      answer: 0,
      explanation: '居家清潔必背口訣：「酸性（如檸檬酸、甲杯）除水垢」，「鹼性（如小蘇打、丙杯）去油汙」！乙杯中性清潔力較弱；也不可隨意混合不同清潔劑。'
    },
    {
      id: 'sci-v4-007',
      unit: 'U3',
      difficulty: 'hard',
      type: 'multi',
      isTeacherChallenge: true,
      teacherTag: '跨概念比較',
      concept: '物質受熱可逆與不可逆高階判別',
      conceptGroup: 'sci-temp-reversible',
      source: '👨‍🏫 命題老師素養特訓・U3迷思',
      prompt: '下列生活現象中，哪些物質在受熱變化後，只要「降回原來的低溫」就「可以回復」原本的固態樣貌？（複選）',
      options: [
        '奶油塊加熱融化成液體',
        '巧克力豆隔水加熱融化',
        '用檸檬汁寫的「無字天書」加熱顯現褐字',
        '生雞蛋放進滾水煮成水煮蛋',
        '冰塊在室溫下融化成水',
        '玉米粒在熱鍋裡爆成爆米花'
      ],
      answer: [0, 1, 4],
      explanation: '奶油、巧克力、冰塊受熱「融化」只是形態從固體變液體，降溫凝固就能回復原狀（可逆）；而無字天書顯字、煮熟雞蛋、爆米花性質已經永久改變，降溫也回不去了（不可逆）！'
    },
    {
      id: 'sci-v4-008',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '偵錯挑刺',
      concept: '酸鹼檢驗實驗室安全守則判斷',
      conceptGroup: 'sci-acid-base-detect',
      source: '👨‍🏫 命題老師素養特訓・實驗安全',
      prompt: '自然課上桌上有三瓶標籤脫落的未知清潔液，哪一位同學的檢驗作法「唯一正確且安全」？',
      options: [
        '小芳：戴上護目鏡與手套，取少量滴到紫色高麗菜汁與石蕊試紙上觀察變色',
        '小傑：先沾一滴到舌尖嘗嘗看是不是酸酸的',
        '小玲：把耳朵貼近瓶口搖一搖，用聽覺分辨酸鹼性',
        '大明：直接把手伸進瓶子裡摸看看滑不滑'
      ],
      answer: 0,
      explanation: '未知液體可能有腐蝕或刺激性，絕不可用嘴嘗、直接手摸，也無法用聽覺分辨酸鹼！正確作法是做好防護並使用「酸鹼指示劑」（紫色高麗菜汁、石蕊試紙等）。'
    },
    {
      id: 'sci-v4-009',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '實驗變因',
      concept: '聲音振動與固體傳聲介質推理',
      conceptGroup: 'sci-sound-medium',
      source: '👨‍🏫 命題老師素養特訓・U4實驗',
      passage: '【自製紙杯綿線傳聲筒實驗】\n小晴和小宇用兩個紙杯和一條綿線做成傳聲筒，站在距離 3 公尺的兩端對話。實驗時發現：\n① 綿線「拉緊」時，小宇能清楚聽到小晴講話的聲音；\n② 綿線「鬆垮下垂」時，幾乎聽不到傳聲筒傳來的聲音；\n③ 綿線拉緊但老師輕輕用手指「捏住綿線中間」時，聲音立刻中斷！',
      prompt: '根據實驗結果 ② 和 ③，下列哪一個結論最正確？',
      options: [
        '聲音需要靠物體「振動」才能沿著拉緊的固體綿線傳遞；捏住阻止振動，聲音就傳不過去',
        '綿線一定要泡濕，聲音才能傳過去',
        '聲音在固體中根本不能傳播，只能靠空氣傳遞',
        '聲音是靠光線反射才傳到另一個紙杯的'
      ],
      answer: 0,
      explanation: '紙杯傳聲筒利用「綿線（固體）」當介質傳聲；當綿線鬆垮或被手指捏住無法振動時，聲音就會中斷，證明「振動產生並傳遞聲音」以及「固體可以傳聲」！'
    },
    {
      id: 'sci-v4-010',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '跨概念比較',
      concept: '固液氣傳聲介質與真空不能傳聲',
      conceptGroup: 'sci-sound-medium',
      source: '👨‍🏫 命題老師素養特訓・U4陷阱',
      prompt: '科學家常在電影裡看到：「兩位太空人在外太空（沒有空氣的真空環境）漂浮，如果關掉無線電直接張嘴大喊」。請問下列敘述哪一項正確？',
      options: [
        '同伴聽不到聲音，因為外太空是真空、缺少傳播聲音的介質',
        '同伴聽得超清楚，因為聲音在真空裡不需要介質就能傳得更遠',
        '同伴聽得到，因為太空衣裡面有裝水',
        '只要太空人越用力喊，聲音就可以突破真空直接飛過去'
      ],
      answer: 0,
      explanation: '聲音傳播必須依賴「介質」（固體、液體或氣體）；外太空是沒有空氣的「真空」，所以無論喊多大聲都無法傳聲，必須靠無線電通訊！'
    },
    {
      id: 'sci-v4-011',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '數據推論',
      concept: '振動幅度與聲音響度（大小聲）實驗表',
      conceptGroup: 'sci-sound-vibrate',
      source: '👨‍🏫 命題老師素養特訓・U4數據',
      passage: '【大鼓與綠豆振動實驗紀錄】\n同學在大鼓鼓面上放了幾顆綠豆，測量不同敲法下綠豆跳起的高度：\n• 輕輕敲一下 → 聲音小聲｜綠豆最高彈起約 1 公分\n• 用力敲一下 → 聲音很大聲｜綠豆最高彈起約 5 公分\n• 敲完立刻用手按住鼓面 → 聲音馬上停止｜綠豆靜止不動',
      prompt: '這份實驗紀錄表「無法」證明下列哪一件事？',
      options: [
        '鼓面振動的幅度越大（綠豆跳越高），發出的聲音就越大聲',
        '聲音停止時，物體（鼓面）也停止了振動',
        '敲擊力量越大，綠豆被彈起得越高',
        '聲音可以在水底下比在空氣中傳得更遠'
      ],
      answer: 3,
      explanation: '整組實驗都在空氣中敲大鼓、觀察綠豆跳高與按住止振，根本沒有把鼓放到「水底下」測試，所以無法從這份紀錄推出水中傳聲的結論！'
    },
    {
      id: 'sci-v4-012',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '光路作圖',
      concept: '光的反射對稱路徑判讀',
      conceptGroup: 'sci-light-reflect',
      source: '👨‍🏫 命題老師素養特訓・U4光路',
      svg: `<svg viewBox="0 0 380 170" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="380" height="170" rx="10" fill="#0F172A"/>
        <!-- Flat Mirror -->
        <rect x="40" y="130" width="300" height="10" fill="#94A3B8"/>
        <line x1="40" y1="130" x2="340" y2="130" stroke="#E2E8F0" stroke-width="3"/>
        <text x="190" y="156" font-size="12" fill="#E2E8F0" text-anchor="middle" font-weight="bold">水平放置的平面鏡</text>
        <!-- Normal line dashed -->
        <line x1="190" y1="30" x2="190" y2="130" stroke="#64748B" stroke-width="1.6" stroke-dasharray="5,4"/>
        <!-- Incoming ray -->
        <line x1="75" y1="45" x2="190" y2="130" stroke="#FACC15" stroke-width="3.5"/>
        <circle cx="75" cy="45" r="7" fill="#FEF08A"/>
        <text x="72" y="30" font-size="11.5" fill="#FDE047" font-weight="bold">手電筒</text>
        <!-- Candidate paths -->
        <line x1="190" y1="130" x2="190" y2="40" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="190" y="25" font-size="12" fill="#7DD3FC" text-anchor="middle" font-weight="bold">路徑甲</text>
        <line x1="190" y1="130" x2="305" y2="45" stroke="#4ADE80" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="315" y="42" font-size="12" fill="#86EFAC" font-weight="bold">路徑乙</text>
        <line x1="190" y1="130" x2="295" y2="155" stroke="#F87171" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="315" y="160" font-size="12" fill="#FCA5A5" font-weight="bold">路徑丙</text>
      </svg>`,
      prompt: '如圖所示，打開手電筒從左上方斜射到水平放置的平面鏡中心點，請問光線撞到鏡面後會沿著哪一條虛線方向前進？（或說哪條才是正確的反射路徑？）',
      options: [
        '路徑乙（從右上方對稱反射彈出）',
        '路徑甲（垂直往上直直反彈）',
        '路徑丙（直接穿透平面鏡往右下射出）',
        '光線會停在鏡面上變成熱水蒸發'
      ],
      answer: 0,
      explanation: '光遇到光滑的平面鏡會發生「反射」，不會穿透鏡子（排除丙），也不會垂直亂彈（排除甲），而是會朝另一側以「對稱角度」反彈出去，也就是路徑乙！'
    },
    {
      id: 'sci-v4-013',
      unit: 'U4',
      difficulty: 'hard',
      type: 'multi',
      isTeacherChallenge: true,
      teacherTag: '跨概念比較',
      concept: '物體表面光滑度與明顯反射判別',
      conceptGroup: 'sci-light-reflect',
      source: '👨‍🏫 命題老師素養特訓・U4反射',
      prompt: '在強光下，下列哪些物體的表面光滑平坦，最適合產生明顯的「反射光斑」？（複選）',
      options: [
        '平坦的化妝鏡',
        '亮晶晶的不鏽鋼湯匙背面',
        '風平浪靜的平靜水面',
        '表面毛茸茸的乾毛巾',
        '粗糙的深色瓦楞紙板'
      ],
      answer: [0, 1, 2],
      explanation: '表面越「光滑平坦」（如鏡子、不鏽鋼、平靜水面、鋁箔），光的反射效果越明顯；粗糙不平的毛巾與紙板會讓光往四面八方散開，無法產生清楚的單一反射光斑。'
    },
    {
      id: 'sci-v4-014',
      unit: 'U4',
      difficulty: 'hard',
      type: 'multi',
      isTeacherChallenge: true,
      teacherTag: '反問陷阱',
      concept: '光源與反光物體超級辨析',
      conceptGroup: 'sci-light-source',
      source: '👨‍🏫 命題老師素養特訓・U4必考',
      prompt: '看清楚題目！「本身不會發光、只是反射別人光線」的物體【不是】光源。請選出下列所有「不是光源」的項目！（複選）',
      options: [
        '夜晚天空中亮晶晶的滿月',
        '掛在浴室牆上的玻璃化妝鏡',
        '夜間道路旁閃閃反光的交通反光背心',
        '正在發光的螢火蟲',
        '打開開關的手電筒'
      ],
      answer: [0, 1, 2],
      explanation: '審題注意要選「不是光源」的項目！螢火蟲和開啟的手電筒本身會發光，是光源；月亮是反射太陽光、鏡子和反光背心則是反射周圍燈光，它們本身都不會發光，不是光源！'
    },
    {
      id: 'sci-v4-015',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '生活素養',
      concept: '光的直進現象與影子方向推理',
      conceptGroup: 'sci-light-straight',
      source: '👨‍🏫 命題老師素養特訓・U4直進',
      prompt: '小安玩皮影戲，把一隻「不透明紙偶」放在桌中間，手電筒從紙偶的「左邊」水平照射過去。請問紙偶的影子會出現在哪裡？如果改用「彎彎曲曲的塑膠黑水管」套住手電筒光束照射，紙偶還能看到光嗎？',
      options: [
        '影子在紙偶的右側；彎曲黑水管擋住光線，因為光沿直線前進所以無法穿過轉彎',
        '影子在紙偶的左側；光線會順著水管自動轉彎出來',
        '影子在紙偶的正下方；光線會穿過不透明紙偶',
        '左右兩邊都會出現一樣大的影子；光線會像水一樣流出來'
      ],
      answer: 0,
      explanation: '光在均勻空氣中沿「直線前進」（光的直進）：被不透明紙偶擋住後，影子會落在光源的「相反側（右側）」；光無法自己轉彎，所以無法穿過彎曲的不透明黑水管！'
    },
    {
      id: 'sci-v4-016',
      unit: 'U4',
      difficulty: 'hard',
      type: 'match',
      isTeacherChallenge: true,
      teacherTag: '跨概念比較',
      concept: '生活聲光結合應用與動物發聲目的配對',
      conceptGroup: 'sci-sound-light-app',
      source: '👨‍🏫 命題老師素養特訓・U4綜合',
      prompt: '請將左邊的生活情境或動物行為，與右邊最正確的原理或目的配對起來。',
      matchLeft: ['鳴笛又閃紅燈的救護車', '路口不發聲的紅綠燈號誌', '播音樂提醒倒垃圾的垃圾車', '夏夜池塘邊大聲鳴叫的雄蛙'],
      matchRight: ['只運用「光」來提醒', '同時結合「聲音和光」警示', '發出聲音主要是為了「求偶」', '只運用「聲音」來提醒'],
      answer: [1, 0, 3, 2],
      explanation: '救護車閃燈＋鳴笛是「聲光結合」；紅綠燈只靠燈光；垃圾車音樂靠聲音提醒；雄蛙在繁殖季大聲鳴叫的主要目的是吸引雌蛙（求偶）。'
    }
  ],

  // =========================================================================
  // 社會（康軒 4上 U3 信仰與老街、U4 作息與節慶）16 題
  // =========================================================================
  social: [
    {
      id: 'soc-v4-001',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '筆記挑刺',
      concept: '達悟族（雅美族）飛魚三祭順序與禁忌',
      conceptGroup: 'soc-festival-indigenous',
      source: '👨‍🏫 命題老師素養特訓・U4重災區',
      passage: '【小宇的蘭嶼達悟族文化筆記】\n① 飛魚季開始前，族人會舉行「飛魚招魚祭」，祈求飛魚豐收與出海平安。\n② 到了中期停止捕捉飛魚，舉行「飛魚收藏祭」，準備將飛魚乾收藏保存。\n③ 到了秋季舉行「飛魚終食祭」，代表這一年飛魚季正式畫下句點。\n④ 舉行完飛魚終食祭後，族人還是可以繼續每天捕撈並大吃新鮮飛魚。',
      prompt: '小宇寫的文化筆記中，哪一句敘述「錯誤」？',
      options: [
        '第 ④ 句（終食祭後不可以再繼續食用飛魚，必須遵守禁忌）',
        '第 ① 句（招魚祭在飛魚季開始時舉行）',
        '第 ② 句（收藏祭會停止捕撈飛魚並收藏魚乾）',
        '第 ③ 句（終食祭象徵飛魚季結束）'
      ],
      answer: 0,
      explanation: '達悟族的飛魚三祭順序為「招魚祭→收藏祭→終食祭」。到了「飛魚終食祭」之後，就禁止再吃飛魚，必須把剩餘的飛魚丟棄或妥善處理，並不會繼續捕撈大吃喔！'
    },
    {
      id: 'soc-v4-002',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '生態素養',
      concept: '飛魚祭禁忌背後的生態永續意涵',
      conceptGroup: 'soc-festival-indigenous',
      source: '👨‍🏫 命題老師素養特訓・U4素養',
      passage: '【小宇的蘭嶼達悟族文化筆記】\n達悟族依照季節依序舉行飛魚招魚祭、飛魚收藏祭與飛魚終食祭，嚴格規定何時可以捕捉、何時停止食用飛魚。',
      prompt: '從現代環境保育的眼光來看，達悟族遵守飛魚祭時間與禁忌最核心的智慧是什麼？',
      options: [
        '順應自然與魚群繁殖季節，避免過度捕撈，讓海洋資源能永續利用',
        '為了故意浪費剩下的食物，顯示村莊很富裕',
        '因為飛魚只在中秋節當天才會游到臺灣海峽',
        '希望所有族人永遠不要再靠海洋維生'
      ],
      answer: 0,
      explanation: '原住民傳統祭典往往蘊含與自然和諧共處的智慧！達悟族透過飛魚祭與終食祭限制捕捉與食用時間，讓飛魚有機會繁衍，維持生態永續。'
    },
    {
      id: 'soc-v4-003',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '偵錯挑刺',
      concept: '布農族木刻畫曆（板曆）與魯凱族冬獵易混辨析',
      conceptGroup: 'soc-calendar-bunun',
      source: '👨‍🏫 命題老師素養特訓・U4重災區',
      svg: `<svg viewBox="0 0 380 120" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="0" y="0" width="380" height="120" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
        <rect x="26" y="30" width="328" height="62" rx="6" fill="#B45309" stroke="#78350F" stroke-width="2.5"/>
        <!-- Carved white/cream symbols representing moon phases, millet, hunting -->
        <circle cx="65" cy="61" r="11" fill="none" stroke="#FEF3C7" stroke-width="2.2"/>
        <path d="M108 50 A11 11 0 1 1 108 72 A7 11 0 1 0 108 50" fill="#FEF3C7"/>
        <line x1="145" y1="44" x2="145" y2="78" stroke="#FEF3C7" stroke-width="2.5"/>
        <line x1="136" y1="53" x2="154" y2="53" stroke="#FEF3C7" stroke-width="2"/>
        <line x1="136" y1="65" x2="154" y2="65" stroke="#FEF3C7" stroke-width="2"/>
        <polygon points="195,46 212,76 178,76" fill="none" stroke="#FEF3C7" stroke-width="2.2"/>
        <circle cx="245" cy="61" r="4" fill="#FEF3C7"/><circle cx="260" cy="61" r="4" fill="#FEF3C7"/><circle cx="275" cy="61" r="4" fill="#FEF3C7"/>
        <path d="M300 72 L318 48 L334 72" fill="none" stroke="#FEF3C7" stroke-width="2.4"/>
        <text x="190" y="109" font-size="11.5" font-weight="bold" fill="#78350F" text-anchor="middle">博物館展品：木刻畫曆（板曆）示意圖</text>
      </svg>`,
      prompt: '某張展覽說明卡不小心寫反了：「魯凱族發明木刻畫曆（板曆），記錄月圓月缺與農忙；布農族則是趁冬天氣溫低打獵，獵物比較容易保存。」哪一位導覽員的更正「完全正確」？',
      options: [
        '木刻畫曆（板曆）是「布農族」的智慧；冬天打獵保存獵物是「魯凱族」的傳統智慧',
        '木刻畫曆其實是漢人發明的農民曆',
        '布農族與魯凱族都只看手機行事曆，沒有傳統紀錄智慧',
        '木刻畫曆只有記錄元旦和國慶日，跟自然觀察無關'
      ],
      answer: 0,
      explanation: '超級高頻考點！在木板上刻畫圖形符號（木刻畫曆／板曆）的是「布農族」；趁冬季低溫打獵、讓獵物較不易腐敗並方便保存的則是「魯凱族」。'
    },
    {
      id: 'soc-v4-004',
      unit: 'U4',
      difficulty: 'hard',
      type: 'tf',
      isTeacherChallenge: true,
      teacherTag: '概念判別',
      concept: '原住民傳統曆法與自然觀察的關係',
      conceptGroup: 'soc-calendar-bunun',
      source: '👨‍🏫 命題老師素養特訓・U4辨析',
      prompt: '早期的原住民族雖然沒有現代的印刷月曆，但能透過口耳相傳、觀察月相與季節變化（例如布農族板曆），有條理地安排農耕、狩獵與祭典作息。',
      answer: true,
      explanation: '正確！無論是漢人的農曆或原住民族的板曆與口耳相傳，都是祖先觀察自然現象與生活經驗累積出的時間智慧。'
    },
    {
      id: 'soc-v4-005',
      unit: 'U4',
      difficulty: 'hard',
      type: 'match',
      isTeacherChallenge: true,
      teacherTag: '跨族配對',
      concept: '臺灣四大原住民族代表祭典高階配對',
      conceptGroup: 'soc-festival-indigenous',
      source: '👨‍🏫 命題老師素養特訓・U4重災區',
      prompt: '請將左邊的原住民族群與右邊最代表性的傳統祭典配對起來。',
      matchLeft: ['邵族（農曆 3 月春天）', '阿美族（夏季慶豐收）', '排灣族（每五年一次）', '達悟族（蘭嶼海洋文化）'],
      matchRight: ['飛魚祭（招魚／收藏／終食）', '播種祭（祈求作物順利發芽）', '豐年祭（感恩與歌舞歡慶）', '五年祭（祭祀祖靈與刺球活動）'],
      answer: [1, 2, 3, 0],
      explanation: '記住各族關鍵字：邵族「播種祭」（農曆 3 月春天播種）、阿美族「豐年祭」、排灣族「五年祭」（刺球）、達悟族「飛魚三祭」。'
    },
    {
      id: 'soc-v4-006',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '偵錯挑刺',
      concept: '各族祭典時間與意義「誰說錯了」辨析',
      conceptGroup: 'soc-festival-indigenous',
      source: '👨‍🏫 命題老師素養特訓・誰說錯了',
      prompt: '班會分享「我認識的原住民族祭典」，下面四位同學中，哪一位的說明「錯誤」？',
      options: [
        '邵族在農曆 3 月春天舉辦「播種祭」，祈求今年播種的農作物順利成長',
        '鄒族舉辦「戰祭」，祈求戰神庇佑與凝聚族人力量',
        '卑南族在歲末舉辦「大獵祭」，傳承狩獵技能並展現長輩關懷',
        '達悟族的「豐年祭」是在臺東縱谷舉辦，慶祝稻米和香蕉大豐收'
      ],
      answer: 3,
      explanation: '「豐年祭」主要是阿美族的傳統祭典；居住在蘭嶼的「達悟族」代表祭典則是「飛魚祭」（招魚祭、收藏祭、終食祭），千萬不要張冠李戴！'
    },
    {
      id: 'soc-v4-007',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '行事曆素養',
      concept: '臺灣清明節與越南雄王節跨文化比較（題組）',
      conceptGroup: 'soc-modern-holiday',
      source: '👨‍🏫 命題老師素養特訓・跨文化素養',
      passage: '【小美的 4～5 月家庭文化行事曆】\n• 4 月 4 日（國曆）：兒童節\n• 4 月 5 日（國曆節氣）：清明節（家族掃墓祭祖）\n• 4 月 13～15 日：社區新住民「泰國潑水節」體驗活動\n• 4 月 22 日（國曆）：世界地球日\n• 4 月 23 日（國曆）：世界閱讀日\n• 農曆三月初十：越南雄王節（越南媽媽家鄉祭拜祖先的國定節日）\n• 5 月第二個星期日：母親節',
      prompt: '比較行事曆裡的「清明節」與「越南雄王節」，下列哪一個說法「最正確」？',
      options: [
        '兩者都有緬懷祖先、表達慎終追遠的心意，但清明節依國曆節氣、越南雄王節依農曆三月初十',
        '兩個節日都在每年國曆的同一天舉辦',
        '清明節是慶祝春天潑水，越南雄王節是鼓勵買書閱讀',
        '新住民帶來的越南雄王節不可以與臺灣社會共存'
      ],
      answer: 0,
      explanation: '臺灣的「清明節」配合陽曆節氣（多在國曆 4 月 4 日或 5 日），「越南雄王節」依農曆三月初十舉辦；兩者相同處在於都有緬懷祖先、感恩先人的文化意義！'
    },
    {
      id: 'soc-v4-008',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '行事曆素養',
      concept: '泰國潑水節文化意涵深層理解（題組）',
      conceptGroup: 'soc-modern-holiday',
      source: '👨‍🏫 命題老師素養特訓・U4重災區',
      passage: '【小美的 4～5 月家庭文化行事曆】\n• 4 月 13～15 日：社區新住民「泰國潑水節」體驗活動\n• 4 月 22 日：世界地球日\n• 4 月 23 日：世界閱讀日\n• 5 月第二個星期日：母親節',
      prompt: '參加「泰國潑水節」時，當地人會溫柔地互相潑水（並浴佛）。這個動作背後最主要的文化意涵是什麼？',
      options: [
        '象徵洗去過去一年的厄運與壞事物，彼此祝福新年平安健康',
        '單純因為天氣太熱大家隨便打水仗玩鬧',
        '用來慶祝稻米收成後把水田放乾',
        '代表一定要把衣服淋濕才能參加考試'
      ],
      answer: 0,
      explanation: '泰國潑水節（宋干節）是泰國的新年，溫柔潑水象徵「洗去過去一年的厄運、迎接嶄新平安的好運」，也常伴隨浴佛、向長輩灑水祝福的禮儀，我們應尊重其背後文化意義！'
    },
    {
      id: 'soc-v4-009',
      unit: 'U4',
      difficulty: 'hard',
      type: 'multi',
      isTeacherChallenge: true,
      teacherTag: '分類素養',
      concept: '現代節日五大分類（議題類與人生階段類）（題組）',
      conceptGroup: 'soc-modern-holiday',
      source: '👨‍🏫 命題老師素養特訓・U4分類',
      passage: '【小美的 4～5 月家庭文化行事曆】\n• 4 月 4 日：兒童節\n• 4 月 22 日：世界地球日\n• 4 月 23 日：世界閱讀日\n• 5 月第二個星期日：母親節',
      prompt: '按照課本「現代節日五大分類」，行事曆中哪些節日屬於「特定議題倡導類」或「人生階段類」？（複選）',
      options: [
        '世界地球日（4/22）── 議題倡導類',
        '世界閱讀日（4/23）── 議題倡導類',
        '兒童節（4/4）── 人生階段類',
        '母親節（5 月第二個星期日）── 人生階段類',
        '以上四個全部都屬於「各行各業類」節日'
      ],
      answer: [0, 1, 2, 3],
      explanation: '世界地球日、世界閱讀日提醒大家重視環保與閱讀，屬於「議題倡導類」；兒童節、母親節（以及青年節、父親節）則屬於「人生階段類」。各行各業類是指勞動節、警察節、教師節等。'
    },
    {
      id: 'soc-v4-010',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '偵錯挑刺',
      concept: '現代節日五大分類混淆偵錯',
      conceptGroup: 'soc-modern-holiday',
      source: '👨‍🏫 命題老師素養特訓・U4分類',
      prompt: '下列四組「現代節日分類配對」，哪一組【分類錯誤】？',
      options: [
        '國家重要紀念日：元旦（1/1）、和平紀念日（2/28）、國慶日（10/10）',
        '各行各業節日：勞動節（5/1）、警察節（6/15）、教師節（9/28）',
        '人生階段節日：兒童節（4/4）、青年節（3/29）、父親節（8/8）',
        '外來文化節日：端午節、中秋節、元宵節'
      ],
      answer: 3,
      explanation: '端午節、中秋節、元宵節屬於「漢人傳統節慶」（依農曆慶祝），不是外來文化節日！外來文化節日例如耶誕節、泰國潑水節、印尼開齋節等。'
    },
    {
      id: 'soc-v4-011',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '跨概念比較',
      concept: '除夕跨農曆月份與現代週休二日作息比較',
      conceptGroup: 'soc-calendar-lunar',
      source: '👨‍🏫 命題老師素養特訓・U4重災區',
      prompt: '關於「除夕到春節」的農曆日期與「現代 vs 傳統」作息，下列哪一項說法「正確」？',
      options: [
        '除夕是農曆十二月最後一天，隔天春節是農曆正月初一，剛好跨越不同農曆月份；現代上班族多採用「星期制／週休二日」',
        '除夕和春節都在農曆十二月裡，不會跨月',
        '古代農村完全依照「週休二日」來決定何時插秧與收割',
        '現代工廠與學校已經完全改用農民曆計算每天幾點上課'
      ],
      answer: 0,
      explanation: '除夕是農曆十二月的最後一天（小月 29 或大月 30），隔天春節（大年初一）就是新一年農曆「正月（一月）」初一！傳統農村是配合農曆與日出而作，現代社會則多採陽曆與「星期制（週休二日）」。'
    },
    {
      id: 'soc-v4-012',
      unit: 'U4',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '排序陷阱',
      concept: '現代節日國曆一年內先後順序排列',
      conceptGroup: 'soc-modern-holiday',
      source: '👨‍🏫 命題老師素養特訓・U4重災區',
      prompt: '請將下面四個現代節日，依照每年「國曆日期的先後順序」由早到晚排列出代號（中間不加空格，只填四個字）：\n甲．青年節\n乙．世界地球日\n丙．教師節\n丁．中華民國開國紀念日（元旦）',
      placeholder: '依序輸入四個代號（甲乙丙丁排列）',
      answer: ['丁甲乙丙', '丁 甲 乙 丙', '丁、甲、乙、丙'],
      explanation: '先把每個節日的國曆日期寫出來再排：丁元旦（1 月 1 日）→ 甲青年節（3 月 29 日）→ 乙世界地球日（4 月 22 日）→ 丙教師節（9 月 28 日），所以順序是「丁甲乙丙」！'
    },
    {
      id: 'soc-v4-013',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '報告挑刺',
      concept: '鹿港、三峽、南屯三大老街特色比較（題組）',
      conceptGroup: 'soc-oldstreet-compare',
      source: '👨‍🏫 命題老師素養特訓・U3比較',
      passage: '【四年級校外教學：特色老街觀察報告】\n• 彰化鹿港老街：保留閩南式紅磚建築與斜屋頂，美食代表有牛舌餅，過去因港口繁華而熱鬧。\n• 新北三峽老街：街道兩旁有整齊的紅磚拱廊騎樓與歐風巴洛克山牆，可以體驗藍染工藝和品嘗金牛角。\n• 臺中南屯老街：早年以販賣傳統農具和打鐵店聞名，如今因為現代發展，政府強制拆掉所有新開的商店。',
      prompt: '觀察報告中，哪一條敘述寫得「不正確」？',
      options: [
        '臺中南屯老街的敘述（政府並沒有拆除新商店，而是呈現「傳統與新興商店並存」的特色）',
        '彰化鹿港老街的敘述',
        '新北三峽老街的敘述',
        '三條老街都能讓遊客認識家鄉早期的生活與商業發展'
      ],
      answer: 0,
      explanation: '臺中南屯老街保存了傳統打鐵與農具店，同時也有許多新興店家進駐，特色正是「新舊並存、融合轉型」，並不會強制拆除新商店！'
    },
    {
      id: 'soc-v4-014',
      unit: 'U3',
      difficulty: 'hard',
      type: 'multi',
      isTeacherChallenge: true,
      teacherTag: '多元共融',
      concept: '老街現代轉變與新住民特色街區（題組）',
      conceptGroup: 'soc-oldstreet-change',
      source: '👨‍🏫 命題老師素養特訓・U3素養',
      passage: '隨著交通改變與新住民、國際移工加入，家鄉的街道出現越來越多不同面貌：例如臺北北平西路附近出現許多東南亞與印尼特色商店，部分傳統老街也加入文創小店與觀光導覽。',
      prompt: '對於家鄉老街與街道在現代社會的轉變，下列哪些看法「正確」？（複選）',
      options: [
        '新住民特色商店讓家鄉街道展現更豐富的多元文化風貌',
        '老街可以在保留傳統特色建築的同時，適當融入文創或新商店延續活力',
        '為了保存老街歷史，老街裡絕對不能出現任何一間現代商店',
        '因為外來商店增加，臺灣原有的傳統老街文化已經完全消失被取代'
      ],
      answer: [0, 1],
      explanation: '面對時代變化，正確態度是「新舊並存、尊重多元文化」；看到「絕對不能」、「已經完全被取代」等極端敘述時，通常就是命題老師設計的錯誤選項！'
    },
    {
      id: 'soc-v4-015',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '概念陷阱',
      concept: '漢人廟宇分布、功能與環保轉變綜合辨析',
      conceptGroup: 'soc-belief-temple',
      source: '👨‍🏫 命題老師素養特訓・U3廟宇',
      prompt: '關於臺灣常見的漢人廟宇，下面四位同學的討論中，哪一位說得「完全正確」？',
      options: [
        '臺灣分布最廣、最常見的廟宇是「土地公廟」，且早期人潮聚集常在廟宇附近發展出市集與老街',
        '現代廟宇推動減香與環保金紙，代表廟宇的信仰功能已經徹底消失',
        '媽祖廟數量全臺灣最多，而且廟宇最重要的功能是開處方替病人開刀治病',
        '早期為了清靜，商家一定會離廟宇越遠越好'
      ],
      answer: 0,
      explanation: '臺灣最常見的廟宇是「土地公廟」（福德正神），不是媽祖廟；早期廟宇附近人潮多而形成市集與老街；現代減香環保但信仰功能依然存在；廟宇是祈福與凝聚情感中心，沒有醫療治病功能。'
    },
    {
      id: 'soc-v4-016',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '跨概念比較',
      concept: '原住民祖靈信仰與多元宗教空間辨析',
      conceptGroup: 'soc-indigenous-belief',
      source: '👨‍🏫 命題老師素養特訓・U3信仰',
      prompt: '關於家鄉不同的宗教與傳統信仰，下列哪一項敘述「錯誤」？',
      options: [
        '泰雅族的「彩虹橋傳說」相信成為有用的人死後能通過彩虹橋與祖靈相聚，屬於祖靈信仰',
        '家鄉除了漢人廟宇之外，也可能看到基督宗教的教堂、伊斯蘭教的清真寺等不同信仰場所',
        '泰雅族的「彩虹橋傳說」屬於自然神靈信仰，通過橋後會變成管理風雨的山神',
        '面對不同族群與宗教的祭祀方式，我們應該抱持理解與尊重的態度'
      ],
      answer: 2,
      explanation: '泰雅族「彩虹橋傳說」是典型的「祖靈信仰」（不是自然神靈），相信遵守祖訓、成為有用的人死後可以通過彩虹橋與祖先（祖靈）相聚！'
    }
  ],

  // =========================================================================
  // 國語（翰林 4上 L7–L12、統整三／四）16 題
  // =========================================================================
  chinese: [
    {
      id: 'ch-v4-001',
      unit: 'L10',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '長文查核',
      concept: '長文細節查核與因果比對（題組）',
      conceptGroup: 'ch-reading-symbiosis',
      source: '👨‍🏫 命題老師素養特訓・長文閱讀',
      passage: '【珊瑚礁為什麼會變白？】\n走進熱帶海洋，你會看見五彩繽紛的珊瑚礁，這裡就像「海中的熱帶雨林」，是許多魚蝦蟹躲藏和覓食的家。其實，珊瑚礁之所以如此絢麗，並不是珊瑚蟲自己帶有顏色，而是因為牠們體內住著許多微小的「共生藻」。\n\n珊瑚蟲和共生藻就像是唇齒相依的好鄰居：珊瑚蟲提供安全的小屋與養分給共生藻，共生藻則進行光合作用，幫珊瑚蟲製造食物，並賦予牠們紅、黃、綠等美麗的色彩。\n\n然而，近年來全球暖化導致海水溫度不斷升高，共生藻在過熱的海水中無法繼續生存，只好紛紛離開珊瑚蟲的家。失去共生藻的珊瑚蟲，露出底下原本白色的石灰質骨骼，這就是可怕的「珊瑚白化」。如果海水長時間沒有降溫，珊瑚蟲就會因缺乏食物而死亡，原本熱鬧的海底城市也會變得一片寂靜。因此，少用一次性塑膠製品、隨手關燈節能減碳，正是我們保護海底雨林最真實的行動。',
      prompt: '讀完這篇文章後，下列哪一項敘述與文章內容「不符」？',
      options: [
        '珊瑚五彩繽紛的美麗顏色，主要來自體內微小的「共生藻」',
        '海水溫度升高的時候，共生藻會離開珊瑚蟲，露出白色的石灰質骨骼',
        '珊瑚白化代表珊瑚蟲為了躲避大魚，故意把自己塗成白色當保護色',
        '隨手關燈、節能減碳和少用塑膠製品，都是保護珊瑚礁的具體方法'
      ],
      answer: 2,
      explanation: '文章清楚說明珊瑚白化是「全球暖化導致海水過熱，共生藻紛紛離開」，露出原本白色的石灰質骨骼，並非為了躲避大魚而塗成保護色！'
    },
    {
      id: 'ch-v4-002',
      unit: 'L10',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '長文推論',
      concept: '長文主旨與寫作目的推論（題組）',
      conceptGroup: 'ch-reading-symbiosis',
      source: '👨‍🏫 命題老師素養特訓・長文閱讀',
      passage: '【珊瑚礁為什麼會變白？】\n珊瑚礁就像「海中的熱帶雨林」，體內的共生藻幫珊瑚蟲製造食物並帶來繽紛色彩。但海水升溫迫使共生藻離開，造成「珊瑚白化」甚至死亡。作者呼籲大家從少用塑膠、節能減碳做起，守護海底城市。',
      prompt: '作者寫這篇文章最主要的「寫作目的」是什麼？',
      options: [
        '讓讀者了解珊瑚白化的原因，並呼籲大家從日常生活行動保護海洋',
        '教導讀者如何潛水捉捕五彩繽紛的熱帶魚回家養',
        '介紹世界各地最受歡迎的海邊觀光景點',
        '比較海底雨林和陸上沙漠哪一個面積比較大'
      ],
      answer: 0,
      explanation: '文章前兩段解釋珊瑚與共生藻的關係，最後一段點出「白化危機」並提出「少用一次性塑膠、節能減碳」的護海行動，主旨就是說明原因並呼籲護海。'
    },
    {
      id: 'ch-v4-003',
      unit: 'L10',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '詞義推論',
      concept: '長文成語情境與詞義替換（題組）',
      conceptGroup: 'ch-idiom',
      source: '👨‍🏫 命題老師素養特訓・長文閱讀',
      passage: '珊瑚蟲和共生藻就像是「唇齒相依」的好鄰居：珊瑚蟲提供安全的小屋與養分給共生藻，共生藻則進行光合作用，幫珊瑚蟲製造食物，兩者彼此需要、缺一不可。',
      prompt: '文章中「唇齒相依」這個成語，放進下面哪一個句子裡最「貼切」？',
      options: [
        '森林裡的樹木與土地「唇齒相依」，互相保護才能維持好生態',
        '他只花了一分鐘就解開這題數學，真是「唇齒相依」',
        '暴風雨快來了，小船在海上搖晃，讓船長「唇齒相依」',
        '這個玩具的造型很新奇，讓人看了覺得「唇齒相依」'
      ],
      answer: 0,
      explanation: '「唇齒相依」比喻雙方關係極為密切、互相依靠。樹木與土地彼此依存，使用最恰當；其他三句應分別改用「輕而易舉」、「提心吊膽」等詞。'
    },
    {
      id: 'ch-v4-004',
      unit: 'L_ALL',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '啟事偵錯',
      concept: '實用文「尋物啟事」格式要素與錯字偵錯（題組）',
      conceptGroup: 'ch-notice-types',
      source: '👨‍🏫 命題老師素養特訓・統整三四',
      passage: '【四年級成果發表會・公告與劇本節錄】\n\n《尋物啟示》\n一、遺失物品：藍色帆布鉛筆盒（拉鍊掛著一隻小松鼠吊飾）。\n二、遺失地點：星期三下午三點，在操場司令臺旁邊。\n三、拾獲者請交給四年二班小安，謝謝您！\n\n《王子折箭》改編劇本：\n國王：（皺著眉頭，拿起一捆木箭遞給大王子）來，你們試著把這捆箭折斷看看！\n大王子：（雙手用力一拗，臉漲得通紅）父王，這實在太粗了，我折不斷啊！',
      prompt: '這則尋找鉛筆盒的公告有兩個小缺點或錯誤，請問下列哪一項診斷「正確」？',
      options: [
        '標題應該寫「尋物啟事」而不是「尋物啟示」，而且還少了「發布日期」的標註',
        '尋物公告絕對不能寫出物品的顏色和吊飾特徵',
        '標題寫「尋物啟示」完全正確，因為要帶給大家人生的道理',
        '這則公告應該把「遺失時間」改寫成下個月的計畫'
      ],
      answer: 0,
      explanation: '公告類文件必須用「啟事」（「啟示」是指啟發道理的收穫）；完整的尋物啟事除了物品特徵、時間地點與聯絡方式，通常也要寫明「發布（張貼）日期」喔！'
    },
    {
      id: 'ch-v4-005',
      unit: 'L_ALL',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '劇本結構',
      concept: '舞臺劇本「括弧舞臺提示」功能辨析（題組）',
      conceptGroup: 'ch-script-stage',
      source: '👨‍🏫 命題老師素養特訓・統整三四',
      passage: '《王子折箭》改編劇本：\n國王：（皺著眉頭，拿起一捆木箭遞給大王子）來，你們試著把這捆箭折斷看看！\n大王子：（雙手用力一拗，臉漲得通紅）父王，這實在太粗了，我折不斷啊！',
      prompt: '劇本中括弧裡的文字「（皺著眉頭，拿起一捆木箭遞給大王子）」，在演出時應該怎麼處理？',
      options: [
        '這是提示演員表情、動作與道具的「舞臺說明」，演出時做出來即可，不需要唸出口',
        '這是劇中最重要的臺詞，國王要拿麥克風大聲唸出來',
        '這是觀眾要一起合唱的歌詞',
        '這是印刷錯誤，演戲時可以完全忽略不做動作'
      ],
      answer: 0,
      explanation: '劇本裡放在括弧中的說明，是提醒演員表情、語氣、動作與走位的「舞臺提示／動作說明」，排練與演出時只要表演出來，不必照著唸出來！'
    },
    {
      id: 'ch-v4-006',
      unit: 'L9',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '跨課比較',
      concept: 'L9 王子折箭與 L8 平凡的大俠主旨比較',
      conceptGroup: 'ch-L9-content',
      source: '👨‍🏫 命題老師素養特訓・跨課文',
      prompt: '比較翰林四上第 8 課《平凡的大俠》與第 9 課《王子折箭》，下列哪一項體會「最正確」？',
      options: [
        '《平凡的大俠》讚揚默默奉獻、在日常助人的普通人；《王子折箭》則告訴我們「團結力量大」的道理',
        '兩課都認為必須擁有超高武功才算真正有用的人',
        '《王子折箭》主張兄弟之間應該自己顧自己、分開行動',
        '《平凡的大俠》專門介紹古代的國王與皇宮寶物'
      ],
      answer: 0,
      explanation: '第 8 課透過生活裡默默付出、熱心助人的小人物展現「平凡中的不平凡」；第 9 課透過「單箭易折、捆箭難斷」比喻兄弟與團隊必須同心團結！'
    },
    {
      id: 'ch-v4-007',
      unit: 'L9',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '一字多音',
      concept: '多音字「散」高頻詞語讀音辨析',
      conceptGroup: 'ch-polyphone',
      source: '👨‍🏫 命題老師素養特訓・Lucy常錯字',
      prompt: '下列哪一組詞語裡，兩個「散」字的讀音【完全相同】？',
      options: [
        '「散」文 ／ 鬆「散」',
        '解「散」 ／ 「散」文',
        '「散」步 ／ 鬆「散」',
        '分「散」 ／ 「散」漫'
      ],
      answer: 0,
      explanation: '「散」讀 ㄙㄢˇ 時多表示不聚集、鬆開或無約束（如：散文、鬆散、散漫）；讀 ㄙㄢˋ 時多表示動作分開、出去（如：散步、解散、分散）。只有「散文／鬆散」兩個都讀 ㄙㄢˇ！'
    },
    {
      id: 'ch-v4-008',
      unit: 'L_ALL',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '一字多音',
      concept: '多音字「載」讀音與詞義判斷',
      conceptGroup: 'ch-polyphone',
      source: '👨‍🏫 命題老師素養特訓・多音魔王',
      prompt: '下面四個選項中，哪一組兩個「載」字的讀音【不相同】？',
      options: [
        '一年半「載」 ／ 滿「載」而歸',
        '「載」運貨物 ／ 記「載」歷史',
        '一年半「載」 ／ 千「載」難逢',
        '裝「載」行李 ／ 搭「載」公車'
      ],
      answer: 0,
      explanation: '依臺灣教育部國語辭典標準：「載」表示「年」時才讀 ㄗㄞˇ（如：一年半載、千載難逢）；表示「裝運、承受、紀錄」時皆讀 ㄗㄞˋ（如：滿載而歸、載運、裝載、搭載，注意「記載」在臺灣也讀四聲 ㄗㄞˋ！）。因此只有「一年半載(ㄗㄞˇ)／滿載而歸(ㄗㄞˋ)」讀音不相同！'
    },
    {
      id: 'ch-v4-009',
      unit: 'L_ALL',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '一字多音',
      concept: '多音字「沒、重」綜合辨析',
      conceptGroup: 'ch-polyphone',
      source: '👨‍🏫 命題老師素養特訓・多音魔王',
      prompt: '下列哪一組前後兩個詞語裡的「引號字」，讀音【完全相同】？',
      options: [
        '沉「沒」海底 ／ 「沒」收手機',
        '「沒」有辦法 ／ 沉「沒」海底',
        '「重」新開始 ／ 「重」量變輕',
        '「重」複練習 ／ 體「重」增加'
      ],
      answer: 0,
      explanation: '「沒」在「沉沒、沒收」都讀 ㄇㄛˋ（「沒有」讀 ㄇㄟˊ）；「重」在「重新、重複」讀 ㄔㄨㄥˊ，在「重量、體重」讀 ㄓㄨㄥˋ！'
    },
    {
      id: 'ch-v4-010',
      unit: 'L_ALL',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '一字多音',
      concept: '多音字「和、轉、難」綜合比較',
      conceptGroup: 'ch-polyphone',
      source: '👨‍🏫 命題老師素養特訓・多音魔王',
      prompt: '下面哪一組前後兩個詞語的引號字，讀音【完全不同】？',
      options: [
        '「和」平共處 ／ 隨聲附「和」',
        '「轉」身離開 ／ 「轉」彎抹角',
        '困「難」重重 ／ 艱「難」任務',
        '「和」氣生財 ／ 溫「和」陽光'
      ],
      answer: 0,
      explanation: '「和平共處」的「和」讀 ㄏㄜˊ；「隨聲附和」表示跟著別人應和，讀 ㄏㄜˋ！其他三組讀音都相同（「轉」皆 ㄓㄨㄢˇ，「難」皆 ㄋㄢˊ，「和氣／溫和」皆 ㄏㄜˊ）。'
    },
    {
      id: 'ch-v4-011',
      unit: 'L9',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '雙字改錯',
      concept: '同句雙錯字連抓（鍵盤輸入）',
      conceptGroup: 'ch-typo',
      source: '👨‍🏫 命題老師素養特訓・L9改錯字',
      prompt: '找出下面句子裡的「兩個錯別字」，並依照出現順序輸入【正確的兩個國字】（中間不需空格）：\n王子們為了「掙」搶王位而吵鬧不休，國王見狀十分煩「腦」。',
      placeholder: '依序輸入兩個正確國字',
      answer: ['爭惱', '爭 惱', '爭、惱'],
      explanation: '「掙搶」應改為「爭搶」（手部的「掙」多指掙脫）；「煩腦」應改為「煩惱」（心情困擾要用「心部」的「惱」，不是身體的「腦」）。'
    },
    {
      id: 'ch-v4-012',
      unit: 'L11',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '形近選填',
      concept: '形近字「燥、藻、澡」語境辨析填空',
      conceptGroup: 'ch-confusable-1',
      source: '👨‍🏫 命題老師素養特訓・形近字',
      prompt: '請分辨「燥、藻、澡」三個形近字，依序選出正確的國字填入兩個空格（中間不需空格）：\n氣候乾【　】的夜晚，泡完熱水【　】後記得多補充水分！',
      placeholder: '依序輸入兩個國字',
      answer: ['燥澡', '燥 澡', '燥、澡'],
      explanation: '「乾燥」缺少水分、容易發熱著火，所以用火部「燥」；「泡澡」跟水有關，用水部「澡」；「海藻」是水生植物，才用艸部「藻」。'
    },
    {
      id: 'ch-v4-013',
      unit: 'L12',
      difficulty: 'hard',
      type: 'fill',
      isTeacherChallenge: true,
      teacherTag: '易錯國字',
      concept: '依注音輸入易錯國字（L7–L12 綜合）',
      conceptGroup: 'ch-dictation-1',
      source: '👨‍🏫 命題老師素養特訓・寫國字',
      prompt: '請依注音輸入正確的兩個國字（中間不需空格）：\n這隻小鳥意外掉進鐵「ㄌㄨㄥˊ」裡，牠「ㄅㄨˇ」捉不到食物，看起來非常驚慌。',
      placeholder: '依序輸入兩個國字',
      answer: ['籠捕', '籠 捕', '籠、捕'],
      explanation: '「鐵籠」以前多用竹子編製，是「竹部」的「籠」；「捕捉」需要動手，是「手部」的「捕」。'
    },
    {
      id: 'ch-v4-014',
      unit: 'L_ALL',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '成語偵錯',
      concept: '成語語境誤用偵錯',
      conceptGroup: 'ch-idiom',
      source: '👨‍🏫 命題老師素養特訓・成語誤用',
      prompt: '下面四個句子中，哪一個成語使用得【不恰當】？',
      options: [
        '大家對這次校外教學的地點意見都很一致，「眾口一詞」決定去博物館',
        '走過這座又高又窄的吊橋時，妹妹嚇得「提心吊膽」，緊抓著爸爸的手',
        '這道基礎加法題非常簡單，小明「輕而易舉」就寫完了',
        '哥哥拿到滿分考卷高興得跳起來，一副「不知所措」、快要哭出來的樣子'
      ],
      answer: 3,
      explanation: '「不知所措」是形容遇到突發狀況或困境時驚慌失措、不知道該怎麼辦，不能用來形容考試拿到滿分時開心的情緒！'
    },
    {
      id: 'ch-v4-015',
      unit: 'L_ALL',
      difficulty: 'hard',
      type: 'single',
      isTeacherChallenge: true,
      teacherTag: '關聯詞邏輯',
      concept: '複句關聯詞替換與邏輯判讀',
      conceptGroup: 'ch-conjunction',
      source: '👨‍🏫 命題老師素養特訓・句型邏輯',
      prompt: '下面四個句子填入關聯詞語後，哪一句的語意邏輯【不通順】？',
      options: [
        '「雖然」今天下起大雨，「但是」大家還是準時完成淨灘活動',
        '「只要」每天堅持練習一點點，「就」一定會越來越進步',
        '小美「不但」會主動整理書包，「而且」還會幫忙照顧弟弟',
        '「因為」珊瑚礁是魚兒重要的家，「但是」我們應該保護海洋'
      ],
      answer: 3,
      explanation: '前後句是因果關係，「因為……所以……」才通順！「因為……但是……」前後邏輯打架，改成「因為珊瑚礁是魚兒重要的家，所以我們應該保護海洋」就對囉。'
    },
    {
      id: 'ch-v4-016',
      unit: 'L7',
      difficulty: 'hard',
      type: 'multi',
      isTeacherChallenge: true,
      teacherTag: '修辭辨析',
      concept: '修辭法「擬人」與其他修辭綜合辨析',
      conceptGroup: 'ch-rhetoric-1',
      source: '👨‍🏫 命題老師素養特訓・修辭',
      prompt: '把動物、植物或物品當成人一樣，賦予人的動作或心情，叫做「擬人法」。請選出下列所有使用「擬人法」的句子！（複選）',
      options: [
        '微風輕輕撫摸著湖面，喚醒了沉睡的小荷花',
        '珊瑚礁就像一座五彩繽紛的海底熱帶雨林',
        '樹上的小麻雀開心地開起晨間音樂會，互相打招呼',
        '教室裡靜悄悄的，安靜得連一根針掉下來都聽得見'
      ],
      answer: [0, 2],
      explanation: '「撫摸、喚醒、沉睡」和「開心地開音樂會、互相打招呼」都是人類的動作與情緒，屬於擬人法！「就像……海底熱帶雨林」是譬喻法；「安靜得連一根針掉下來都聽得見」是誇飾法。'
    }
  ]
};
