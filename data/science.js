window.EXAM_BANKS = window.EXAM_BANKS || {};

window.EXAM_BANKS.science = {
  id: 'science',
  name: '自然',
  publisher: '翰林 4上',
  examTitle: '第二次段考（期末）',
  scopeLabel: '第 3 ～ 4 單元',
  color: '#0D9488',
  accentSoft: '#F0FDFA',
  icon: '🔬',
  units: [
    { id: 'U3', name: '第3單元 物質的變化（溫度、酸與鹼）' },
    { id: 'U4', name: '第4單元 聲音與光' }
  ],
  questions: [
    // === 是非題（高頻易錯觀念）===
    {
      id: 'sci-001',
      unit: 'U3',
      difficulty: 'hard',
      type: 'tf',
      concept: '影響物質變化的因素（發酵）',
      conceptGroup: 'sci-matter-cause',
      source: '翰林小無敵 期末考查(1)',
      prompt: '小宇上網搜尋麵團膨脹的原因，發現是因為加入「酸鹼性」物質而產生的變化。',
      answer: false,
      explanation: '錯誤！麵團膨脹是因為加入「酵母菌」，在適當的溫度下進行「發酵」作用產生氣體，並不是因為酸鹼性變化。'
    },
    {
      id: 'sci-002',
      unit: 'U3',
      difficulty: 'medium',
      type: 'tf',
      concept: '鐵生鏽的條件',
      conceptGroup: 'sci-matter-cause',
      source: '翰林小無敵 期末考查(2)',
      prompt: '鐵在同時有「水」和「空氣」的環境下，比較容易氧化而生鏽。',
      answer: true,
      explanation: '正確！鐵接觸到水分與空氣（氧氣）容易發生氧化作用而生鏽，屬於不可回復的物質變化。'
    },
    {
      id: 'sci-003',
      unit: 'U3',
      difficulty: 'medium',
      type: 'tf',
      concept: '物質受熱的可逆與不可逆變化',
      conceptGroup: 'sci-temp-reversible',
      source: '翰林小無敵 期末考查(1)',
      prompt: '物質受熱後的變化，有些變化在溫度回復後可以回復原狀，有些變化則不可回復。',
      answer: true,
      explanation: '正確！例如巧克力、奶油、冰塊融化後降溫可回復固態；雞蛋煮熟、爆米花、生肉烤熟後則無法回復原狀。'
    },
    {
      id: 'sci-004',
      unit: 'U3',
      difficulty: 'medium',
      type: 'tf',
      concept: '分辨酸鹼的方法',
      conceptGroup: 'sci-acid-base-detect',
      source: '翰林小無敵 期末考查(1)',
      prompt: '我們可以用「聽覺」來簡單區分生活中各種物質的酸鹼性。',
      answer: false,
      explanation: '錯誤！物質的酸鹼性無法用聽覺或觸覺（有腐蝕危險）準確判定，應利用酸鹼指示劑（如紫色高麗菜汁、石蕊試紙）檢驗。'
    },
    {
      id: 'sci-005',
      unit: 'U3',
      difficulty: 'hard',
      type: 'tf',
      concept: '紫色高麗菜汁檢驗酸鹼',
      conceptGroup: 'sci-acid-base-indicator',
      source: '翰林小無敵 期末考查(2)',
      prompt: '紫色高麗菜汁碰到大多數的肥皂水時，顏色會變成藍綠色（或偏綠色系）。',
      answer: true,
      explanation: '正確！紫色高麗菜汁遇到「酸性」物質會變「紅色系」，遇到「鹼性」物質（如肥皂水、小蘇打水、鹼水）會變「藍綠色系」。'
    },
    {
      id: 'sci-006',
      unit: 'U4',
      difficulty: 'medium',
      type: 'tf',
      concept: '光的直進',
      conceptGroup: 'sci-light-straight',
      source: '翰林小無敵 期末考查(2)',
      prompt: '夜晚中沒有路燈的街道上，汽車行駛而過時，車頭燈的光是以「彎彎曲曲」的方式在空氣中前進的。',
      answer: false,
      explanation: '錯誤！光在均勻的空氣中會沿著「直線前進」（光的直進現象），因此車頭燈光束是一條筆直的光柱。'
    },
    {
      id: 'sci-007',
      unit: 'U4',
      difficulty: 'medium',
      type: 'tf',
      concept: '光的反射應用',
      conceptGroup: 'sci-light-reflect',
      source: '翰林小無敵 期末考查(1) & (2)',
      prompt: '農田裡常會在稻草人身上掛著光碟片，以及巷口加裝凸面反光鏡，這兩者都是利用「光的反射」現象來設計的。',
      answer: true,
      explanation: '正確！光碟片光滑表面反射太陽光驚嚇鳥類，巷口反光鏡反射光線讓駕駛看見轉角來車，皆屬於光的反射應用。'
    },
    {
      id: 'sci-008',
      unit: 'U4',
      difficulty: 'medium',
      type: 'tf',
      concept: '聲音與光的應用區分',
      conceptGroup: 'sci-sound-light-app',
      source: '翰林小無敵 期末考查(1) & (2)',
      prompt: '博物館的語音導覽服務，以及馬路上警車的鳴笛聲與垃圾車的音樂，都是屬於「光的應用」。',
      answer: false,
      explanation: '錯誤！語音導覽、警車鳴笛、垃圾車音樂皆屬於「聲音的應用」，用來傳遞訊息與提醒民眾。'
    },

    // === 選擇題（中等與困難）===
    {
      id: 'sci-009',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      concept: '酸性物質對食物性質的影響',
      conceptGroup: 'sci-acid-base-food',
      source: '翰林小無敵 期末考查(1)',
      prompt: '在豆漿裡加入哪一種調味品，會使豆漿形成塊狀，並產生性質的變化？',
      options: ['胡椒粉', '醋', '食鹽', '砂糖'],
      answer: 1,
      explanation: '「醋」屬於酸性物質，加入溫熱的豆漿中會讓豆漿裡的蛋白質凝固形成塊狀（類似鹹豆漿的原理）。'
    },
    {
      id: 'sci-010',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      concept: '紫色高麗菜汁檢驗鹼性',
      conceptGroup: 'sci-acid-base-indicator',
      source: '翰林小無敵 期末考查(1)',
      prompt: '用紫色高麗菜泡入製作某種粽子的水，發現紫色高麗菜的顏色變成「藍綠色」，這杯溶液最可能是下列哪一種？',
      options: ['鹼水', '乳酸飲料', '檸檬酸', '食醋'],
      answer: 0,
      explanation: '紫色高麗菜遇「鹼性」變藍綠色、遇「酸性」變紅色。製作鹼粽會加入「鹼水」（鹼性）；乳酸飲料、檸檬酸、食醋都是酸性，會變紅色系。'
    },
    {
      id: 'sci-011',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      concept: '鹼性物質的特性辨析',
      conceptGroup: 'sci-acid-base-detect',
      source: '翰林小無敵 期末考查(2)',
      prompt: '下面哪一位同學對於「鹼性物質」的觀察敘述是「錯誤」的？',
      options: [
        '小真：肥皂水等鹼性溶液通常摸起來滑滑的',
        '小風：能使紫色高麗菜汁變成紅色',
        '小隆：糯米泡鹼水製作鹼粽會改變口感與顏色',
        '小可：小蘇打溶液是鹼性物質'
      ],
      answer: 1,
      explanation: '小風說錯了！會使紫色高麗菜汁變成「紅色」的是「酸性」物質；「鹼性」物質會讓紫色高麗菜汁變成「藍綠色」。'
    },
    {
      id: 'sci-012',
      unit: 'U3',
      difficulty: 'medium',
      type: 'single',
      concept: '紫色高麗菜汁檢驗酸性',
      conceptGroup: 'sci-acid-base-indicator',
      source: '翰林小無敵 期末考查(1)',
      prompt: '阿達在打掃自然教室時，發現一杯泡著紫色高麗菜的溶液，顏色偏「紅色系」，這杯溶液裡最有可能加入哪一個溶液？',
      options: ['鹼水', '小蘇打溶液', '檸檬汁', '白開水'],
      answer: 2,
      explanation: '檸檬汁屬於酸性物質，會讓紫色高麗菜汁變紅；鹼水與小蘇打溶液為鹼性（變藍綠），白開水為中性（維持紫色）。'
    },
    {
      id: 'sci-013',
      unit: 'U4',
      difficulty: 'medium',
      type: 'single',
      concept: '聲音的傳播介質',
      conceptGroup: 'sci-sound-medium',
      source: '翰林小無敵 期末考查(1) & (2)',
      prompt: '耳朵貼著牆壁，我們可以聽見鄰居小孩的嬉戲聲，這時聲音主要是透過哪一種狀態的物質傳遞到耳朵？',
      options: ['固體', '液體', '氣體', '真空'],
      answer: 0,
      explanation: '牆壁屬於「固體」，聲音可以透過固體、液體、氣體傳播，而且在固體中的傳播效果很好。'
    },
    {
      id: 'sci-014',
      unit: 'U4',
      difficulty: 'medium',
      type: 'single',
      concept: '光源的定義',
      conceptGroup: 'sci-light-source',
      source: '翰林小無敵 期末考查(1)',
      prompt: '在完全黑暗的房間中，下列哪一個物品是「光源」，可以讓我們在黑暗中看見物體？',
      options: ['鏡子', '電風扇', '打開的電燈', '椅子'],
      answer: 2,
      explanation: '能「自己發光」的物體才叫光源（如太陽、打開的電燈、手電筒、燭火）。鏡子本身不會發光，只能反射別人的光，在全黑房間裡依然看不見！'
    },
    {
      id: 'sci-015',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      concept: '光的直進 vs 光的反射',
      conceptGroup: 'sci-light-reflect',
      source: '翰林小無敵 期末考查(1) 素養題',
      prompt: '「鏡花水月」這個成語字面上的意思是「鏡中的花，水中的月亮」，造成這種現象的科學原理是什麼？',
      options: ['光的直進', '光的反射', '水的三態變化', '鏡子的顏色'],
      answer: 1,
      explanation: '鏡子與平靜的水面都能把光線反射回我們的眼睛，讓我們看見花和月亮的倒影，這是「光的反射」現象。'
    },
    {
      id: 'sci-016',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      concept: '光的反射現象辨析',
      conceptGroup: 'sci-light-reflect',
      source: '翰林小無敵 期末考查(2)',
      prompt: '下列哪一個生活現象與「光的反射」有關？',
      options: ['不鏽鋼桌面照到陽光會反光刺眼', '蠟燭點燃發光', '使用雷射筆直線指示位置', '門縫中透出的筆直燈光'],
      answer: 0,
      explanation: '不鏽鋼桌面光滑，會將光線反射出來；「蠟燭發光」是光源，「雷射筆」與「門縫透出直線光」則是「光的直進」。'
    },
    {
      id: 'sci-017',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      concept: '光的反射行進方向（作圖推理）',
      conceptGroup: 'sci-light-reflect',
      source: '翰林小無敵 期末考查(2) 圖表題',
      prompt: '如下圖，當手電筒的光從右上方斜照向水平放置的鏡子中央時，反射後光的前進方向應該是哪一條？',
      svg: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="20" y="168" width="320" height="12" rx="3" fill="#94A3B8" stroke="#334155" stroke-width="2"/>
        <text x="180" y="198" text-anchor="middle" font-size="14" fill="#334155" font-weight="bold">鏡子表面</text>
        <line x1="180" y1="30" x2="180" y2="168" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="6,4"/>
        <!-- Flashlight -->
        <g transform="translate(278,68) rotate(-42)">
          <rect x="0" y="-12" width="46" height="24" rx="5" fill="#F59E0B" stroke="#78350F" stroke-width="2"/>
          <polygon points="0,-16 -12,-10 -12,10 0,16" fill="#FDE68A" stroke="#78350F" stroke-width="2"/>
        </g>
        <!-- Incident ray -->
        <line x1="268" y1="80" x2="180" y2="168" stroke="#EA580C" stroke-width="3.5"/>
        <polygon points="224,124 236,118 230,130" fill="#EA580C"/>
        <text x="275" y="128" font-size="13" fill="#EA580C" font-weight="bold">入射光</text>
        <!-- Ray A (straight up) -->
        <line x1="180" y1="168" x2="180" y2="45" stroke="#4F46E5" stroke-width="2.5" stroke-dasharray="5,4"/>
        <circle cx="180" cy="40" r="13" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="180" y="45" text-anchor="middle" font-size="14" font-weight="bold" fill="#3730A3">A</text>
        <!-- Ray B (left-up symmetric) -->
        <line x1="180" y1="168" x2="92" y2="80" stroke="#4F46E5" stroke-width="2.5" stroke-dasharray="5,4"/>
        <circle cx="84" cy="72" r="13" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="84" y="77" text-anchor="middle" font-size="14" font-weight="bold" fill="#3730A3">B</text>
        <!-- Ray C (through mirror down-left) -->
        <line x1="180" y1="168" x2="120" y2="195" stroke="#4F46E5" stroke-width="2.5" stroke-dasharray="5,4"/>
        <circle cx="110" cy="194" r="13" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="110" y="199" text-anchor="middle" font-size="14" font-weight="bold" fill="#3730A3">C</text>
        <!-- Ray D (horizontal left) -->
        <line x1="180" y1="168" x2="62" y2="152" stroke="#4F46E5" stroke-width="2.5" stroke-dasharray="5,4"/>
        <circle cx="52" cy="150" r="13" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2"/>
        <text x="52" y="155" text-anchor="middle" font-size="14" font-weight="bold" fill="#3730A3">D</text>
      </svg>`,
      options: ['方向 A（垂直向上）', '方向 B（往左上方對稱反射）', '方向 C（穿過鏡子往下）', '方向 D（貼著鏡面向左）'],
      answer: 1,
      explanation: '光遇到鏡子發生反射時，會沿著對稱的角度反彈出去（入射角＝反射角），不會穿透鏡子，也不會垂直彈起，因此是方向 B！'
    },
    {
      id: 'sci-018',
      unit: 'U4',
      difficulty: 'medium',
      type: 'single',
      concept: '聲與光結合的應用',
      conceptGroup: 'sci-sound-light-app',
      source: '翰林小無敵 期末考查(2)',
      prompt: '結合「聲音」與「光」特性的設計能讓生活更便利安全，下列哪一個是「聲音和光結合」的應用？',
      options: [
        '燈塔發光照亮海面指引船隻',
        '警車的警示燈閃爍加上鳴笛聲提醒避讓',
        '太陽能路燈照亮夜間道路',
        '手機語音輸入搜尋資料'
      ],
      answer: 1,
      explanation: '警車同時運用「警示燈（光）」和「鳴笛聲（聲音）」來提醒用路人。燈塔與路燈只用光，語音輸入只用聲音。'
    },
    {
      id: 'sci-019',
      unit: 'U4',
      difficulty: 'hard',
      type: 'single',
      concept: '光的直進與影子位置',
      conceptGroup: 'sci-light-straight',
      source: '翰林小無敵 期末考查(1) 生活素養題',
      passage: '停電時，補習班老師趕緊拿出緊急救難包裡的手電筒，協助學生至外面空曠處。如下圖，老師從「左邊」用手電筒照向小宇。',
      prompt: '請問小宇的影子會出現在哪一邊？這主要是因為光的哪一種特性？',
      svg: `<svg viewBox="0 0 360 160" xmlns="http://www.w3.org/2000/svg" style="max-width:360px;width:100%;height:auto;display:block;margin:0 auto;">
        <rect x="10" y="130" width="340" height="8" rx="4" fill="#CBD5E1"/>
        <!-- Flashlight on left -->
        <rect x="24" y="66" width="44" height="22" rx="5" fill="#F59E0B" stroke="#78350F" stroke-width="2"/>
        <polygon points="68,62 80,68 80,86 68,92" fill="#FDE68A" stroke="#78350F" stroke-width="2"/>
        <line x1="84" y1="70" x2="132" y2="58" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="5,3"/>
        <line x1="84" y1="77" x2="136" y2="77" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="5,3"/>
        <line x1="84" y1="84" x2="132" y2="96" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="5,3"/>
        <!-- Zone ㄅ (left of person) -->
        <rect x="98" y="114" width="54" height="14" rx="4" fill="#E0E7FF" stroke="#4F46E5" stroke-width="1.5"/>
        <text x="125" y="109" text-anchor="middle" font-size="15" font-weight="bold" fill="#3730A3">ㄅ 側</text>
        <!-- Person 小宇 -->
        <circle cx="180" cy="48" r="16" fill="#FDE68A" stroke="#334155" stroke-width="2"/>
        <rect x="165" y="66" width="30" height="40" rx="8" fill="#38BDF8" stroke="#334155" stroke-width="2"/>
        <line x1="172" y1="106" x2="170" y2="130" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
        <line x1="188" y1="106" x2="190" y2="130" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
        <text x="180" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#0F172A">小宇</text>
        <!-- Zone ㄆ (right of person) -->
        <rect x="208" y="114" width="54" height="14" rx="4" fill="#E0E7FF" stroke="#4F46E5" stroke-width="1.5"/>
        <text x="235" y="109" text-anchor="middle" font-size="15" font-weight="bold" fill="#3730A3">ㄆ 側</text>
      </svg>`,
      options: [
        '影子在「ㄅ 側」，因為光的直進',
        '影子在「ㄆ 側」，因為光的直進',
        '影子在「ㄅ 側」，因為光的反射',
        '影子在「ㄆ 側」，因為光的反射'
      ],
      answer: 1,
      explanation: '光會沿直線前進，遇到不透明的身體（小宇）被擋住無法穿過，因此在光源的「另一側（ㄆ側）」會形成影子。'
    },

    // === 多選題（複選分類：可回復變化、反射應用、聲音應用）===
    {
      id: 'sci-020',
      unit: 'U3',
      difficulty: 'hard',
      type: 'multi',
      concept: '溫度變化：可回復與不可回復分類',
      conceptGroup: 'sci-temp-reversible',
      source: '翰林小無敵 期末考查(1) & (2)',
      prompt: '下列物質在受熱（溫度升高）發生形態改變後，當「溫度降回原本的溫度」時，哪些可以「回復原本的形態」？（複選）',
      options: [
        '冰淇淋融化成液態',
        '玉米粒受熱變成爆米花',
        '生雞蛋煎成荷包蛋',
        '巧克力塊受熱變液態巧克力',
        '奶油塊加熱融化成液態奶油',
        '生羊肉片加熱變熟'
      ],
      answer: [0, 3, 4],
      explanation: '冰淇淋、巧克力、奶油受熱融化後，降溫凝固可以回復固態（可回復）；爆米花、荷包蛋、煮熟的羊肉片性質已改變，降溫也無法變回原本的樣子（不可回復）。'
    },
    {
      id: 'sci-021',
      unit: 'U4',
      difficulty: 'medium',
      type: 'multi',
      concept: '利用光的反射設計的物品',
      conceptGroup: 'sci-light-reflect',
      source: '翰林小無敵 期末考查(1)',
      prompt: '生活中哪些物品是利用「光的反射」現象設計的？（複選）',
      options: ['汽車隔熱遮陽罩（銀色反光面）', '橡皮擦', '夜間反光背心', '攝影用反光板'],
      answer: [0, 2, 3],
      explanation: '汽車遮陽罩反射陽光隔熱、反光背心反射車燈保障夜間安全、反光板反射光線補光；橡皮擦表面粗糙不反光，是用摩擦力擦去鉛筆痕。'
    },
    {
      id: 'sci-022',
      unit: 'U4',
      difficulty: 'medium',
      type: 'multi',
      concept: '聲音的應用辨別',
      conceptGroup: 'sci-sound-light-app',
      source: '翰林小無敵 期末考查(2)',
      prompt: '下列哪些設計主要是「聲音的應用」？（複選）',
      options: ['火災警報器響鈴', '救護車鳴笛', '手機語音輸入', '馬路邊的路燈', '垃圾車的提醒音樂', '紅綠燈'],
      answer: [0, 1, 2, 4],
      explanation: '火災警報器響鈴、救護車鳴笛、語音輸入、垃圾車音樂皆利用聲音傳遞訊息；路燈與紅綠燈則是「光的應用」。'
    },

    // === 配對題（聲音傳播介質 / 酸鹼檢驗表）===
    {
      id: 'sci-023',
      unit: 'U4',
      difficulty: 'medium',
      type: 'match',
      concept: '聲音傳播介質（固液氣）',
      conceptGroup: 'sci-sound-medium',
      source: '翰林小無敵 期末考查(1) 連連看',
      prompt: '下列情境中，聲音主要是透過哪一種狀態的物質傳播到耳朵？請配對起來：',
      matchLeft: [
        '耳朵貼在桌面上，聽見同學敲擊桌面的聲音',
        '游泳比賽時，潛在水裡聽見選手踢水的聲音',
        '在房間裡聽見遠處傳來垃圾車的音樂聲'
      ],
      matchRight: ['固體', '液體', '氣體'],
      answer: [0, 1, 2],
      explanation: '桌面＝固體；水＝液體；空氣＝氣體。聲音在這三種介質中都能傳播！'
    },

    // === 閱讀素養題（無字天書：酸鹼＋高溫不可逆）===
    {
      id: 'sci-024',
      unit: 'U3',
      difficulty: 'hard',
      type: 'single',
      concept: '無字天書（酸鹼與高溫變化）',
      conceptGroup: 'sci-acid-base-heat',
      source: '翰林小無敵 期末考查(2) 閱讀素養',
      passage: '　　製作「無字天書」很簡單：用毛筆沾檸檬汁或醋在紙上寫字，乾掉後看不出痕跡，再用 100 瓦或更高瓦數的燈泡高溫照射，字就會慢慢顯現！\n　　除了檸檬汁或醋這種酸性溶液，其實鹼性的「小蘇打粉」加水成糊狀寫字，再用高溫熨斗燙過，也能達成無字天書的效果。不過這種變化是一次性的，字顯現後就無法再回復原本的白紙模樣。',
      prompt: '根據短文內容，下面哪一個說法是「正確」的？',
      options: [
        '只要用 20 瓦的小燈泡照射，也能立刻讓檸檬汁寫的字顯現',
        '只有酸性溶液能做無字天書，鹼性的小蘇打水不行',
        '小蘇打糊和酸性溶液做無字天書，都需要「高溫」來促使文字顯現',
        '把顯現出文字的無字天書放進冰箱降溫後，字就會消失變回白紙'
      ],
      answer: 2,
      explanation: '兩者都須透過高溫（高瓦數燈泡或熨斗）使成分發生化學變化而顯字；20瓦溫度不夠，且這個變化是不可逆的，降溫後無法回復白紙。'
    },
    {
      id: 'sci-025',
      unit: 'U4',
      difficulty: 'hard',
      type: 'tf',
      concept: '停電素養：光源與視覺',
      conceptGroup: 'sci-light-source',
      source: '翰林小無敵 期末考查(1) 生活素養題',
      prompt: '停電時教室突然眼前一片漆黑，在緊急照明燈亮起前什麼都看不見，主要是因為「室內沒有光源」，而不是因為沒有空氣或太熱。',
      answer: true,
      explanation: '正確！眼睛要看見物體，必須有光源發出光線照到物體再反射進眼睛；沒有光源時即使眼睛張開也看不見東西。'
    }
  ]
};
