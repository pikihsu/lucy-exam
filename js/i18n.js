/**
 * Lucy 115-1 Final Exam v6.1 — Self-Contained, Easily Removable UI English Translation Layer
 * + 1 Full Playable English Demo Case (Science Detective Case #01: "The Vanishing Chocolate Crown")
 *
 * - Default language: Traditional Chinese ('zh'). Toggle anytime via top-right #btn-lang button.
 * - Translates all app UI (Home, Nav, Config, Shop 67 items, Boss Arena, Prize Hall, Parent Radar,
 *   Mistakes chrome, Sync modal, Scratchpad, PIN gate) + Case #01 as a complete English demo.
 * - Preserves all Taiwan Grade 4 exam questions & cases #02-#20 in original Traditional Chinese.
 * - To remove later: delete #btn-lang and <script src="js/i18n.js?v=6.1"> in index.html + this file.
 * - iPadOS < 16.4 safe: ZERO regex lookbehinds.
 */
(function () {
  const LANG_STORAGE_KEY = 'lucy_exam_1151_lang_v1';
  const CJK_RE = /[\u4e00-\u9fff]/;

  let currentLang = 'zh';
  let observer = null;
  let isApplying = false;
  let origDocTitle = '';
  const origTextMap = new WeakMap();
  const origAttrMap = new WeakMap();

  const EXACT_MAP = {
    // PIN Gate & Storage Banner
    '🔒 家庭專屬測驗空間': '🔒 Family Study Space',
    'Lucy 115上 期末考小幫手': 'Lucy Grade 4 Final Exam Helper',
    '請輸入 4 位數家庭通關碼（平板輸入一次就會記住，下次不用重打！）': 'Enter the 4-digit family PIN (remembered on this device after first unlock!).',
    '通關碼不正確，請再試一次！': 'Incorrect PIN. Please try again!',
    '清空': 'Clear',
    '取消返回專心模式': 'Cancel & Stay in Focus Mode',
    '🔓 解除專心考試模式': '🔓 Exit Focus Exam Mode',
    '請家長輸入 4 位家庭通關碼，開放商店、科學偵探所與魔王競技場！': 'Parent: enter the 4-digit family PIN to re-enable Shop, Detective Agency & Boss Arena!',
    '⚠️ 偵測到瀏覽器目前無法寫入儲存空間（可能是「私密瀏覽」模式），作答紀錄關閉視窗後會遺失，建議改用一般視窗開啟！': '⚠️ Browser storage is unavailable (Private Browsing may be on). Progress will be lost when closed — please use a normal window!',

    // Top Header & Navigation
    '115上 期末考': 'G4 Finals',
    'Lucy 互動測驗小幫手': 'Lucy Exam Helper',
    '🎯 專心模式': '🎯 Focus Mode',
    '🎯 專心考試中（點此解鎖）': '🎯 Focus ON (Unlock)',
    '🎁 獎品牆': '🎁 Prizes',
    '⚔️ 討伐': '⚔️ Boss',
    '🔎 偵探': '🔎 Cases',
    '🎒 商店': '🎒 Shop',
    '☁️ 雲端同步': '☁️ Cloud Sync',
    '🏠 選科出題': '🏠 Practice',
    '🔥 錯題複習': '🔥 Mistakes',
    '🚑 寶典・急救卡': '🚑 Cheat Sheet',
    '📊 弱點・家長報表': '📊 Parent Report',

    // Home Hero, Daily Card, Sprint, Booster & Banner
    '🛍️ 商店・⭐升星': '🛍️ Shop · ⭐Upgrade',
    '🎯 今日衝刺目標': "🎯 Today's Goal",
    '💊 今晚 15 分鐘智慧複習處方箋': "💊 Tonight's 15-Min Smart Review",
    '優先清到期錯題 ＋ 觀念弱點變形題 ＋ 未練單元補漏（10 題防背答案）': 'Prioritizes due mistakes + concept variants + unpracticed units (10 anti-memorize Qs).',
    '自動組合弱點觀念 ＋ 未練單元補漏 ＋ 動態變形題（10 題防背答案）！': 'Auto-mixes weak concepts + unpracticed units + dynamic variants (10 Qs)!',
    '🚀 開始今晚處方': '🚀 Start Tonight Rx',
    '⚡ 雲端熱推新題': '⚡ Cloud Hot Push',
    '⚡ 先破 10 題（零舊題）': '⚡ Play 10 New Qs',
    '🏆 全部未寫完': '🏆 All Unseen Qs',
    '防背答案模式：優先出同觀念變形題，跨時段獨立答對 2 次即拿 ★★★ 畢業！': 'Anti-memorize mode: serves concept variants first — 2 independent cross-session passes earn ★★★!',
    '🧬 錯題延伸變形特訓': '🧬 Mistake Variant Drill',
    '🔥 進錯題本': '🔥 Mistake Book',
    '1. 選擇科目（四年級上學期・第二次段考純淨期末範圍）': '1. Choose Subject (Grade 4 Final Exam Scope)',
    '💡 家長陪伴小提示：鼓勵 Lucy 先自己思考，卡住時再點「💡 先想一下」拿不爆雷提示！': '💡 Parent Tip: Encourage Lucy to think first, then tap Hint only when stuck!',
    '💡 家長陪伴提示：近期「沒看清題目」比例最高，陪寫時請讓 Lucy 先把最後一句念出來再答！': '💡 Parent Tip: "Misread Question" is top error — have Lucy read the last sentence aloud first!',
    '💡 家長陪伴提示：近期「粗心算錯」較多，提醒 Lucy 打開計算紙寫整齊直式並驗算！': '💡 Parent Tip: "Careless Mistake" is high — remind Lucy to use the Scratchpad & double-check!',
    '💡 家長陪伴提示：有觀念不熟的考點，建議先花 2 分鐘翻「🚑 必考寶典」遮罩抽考再開始！': '💡 Parent Tip: Some concepts need review — spend 2 min on Cheat Sheet mask quiz first!',

    // Subject Cards & Publishers & Scopes
    '翰林 4上': 'Hanlin G4A',
    '康軒 4上': 'KangHsuan G4A',
    'Phonics 3A (含聽力)': 'Phonics 3A (w/ Audio)',
    '第 7 ～ 12 課': 'Lessons 7–12',
    '第 6 ～ 10 單元': 'Units 6–10',
    '第 3 ～ 4 單元': 'Units 3–4',
    'Phonics 80 高頻單字（先上線）': '80 Core Phonics Words',
    '國語': 'Chinese',
    '數學': 'Math',
    '自然': 'Science',
    '社會': 'Social Studies',
    'ESL 英文': 'ESL English',

    // Config Panel
    '👹 素養魔王專攻（雙倍討伐券）': '👹 Literacy Boss Drill (2× Boss Tix)',
    '🏆 40題・60分擬真大考': '🏆 40-Q · 60m Full Mock',
    '🏆 40題・40分 ESL 期末考（含聽力）': '🏆 40-Q · 40m ESL Final (Audio)',
    '⏱️ 20題・35分速戰模擬': '⏱️ 20-Q · 35m Quick Mock',
    '⏱️ 20題・20分 ESL 速戰模擬': '⏱️ 20-Q · 20m ESL Quick Mock',
    '🎲 動態變形特訓': '🎲 Dynamic Variants',
    '⚡ 本科黃金弱點卷': '⚡ Weak-Spot Sprint',
    '選擇單元範圍（可複選，不選代表期末全範圍）': 'Select Units (multi-select; leave empty for full final scope)',
    '難度篩選（已排除過簡單送分題）': 'Difficulty Filter (easy giveaways excluded)',
    '全部（中＋困難）': 'All (Med + Hard)',
    '中等': 'Medium',
    '困難・素養': 'Hard · Literacy',
    '👨‍🏫 老師素養魔王': '👨‍🏫 Teacher Boss',
    '作答模式': 'Practice Mode',
    '⚡ 即時批改（含兩段提示）': '⚡ Instant Check (w/ Hints)',
    '📝 自由模擬考（跳題＋交卷計分）': '📝 Mock Exam (Jump + Grade at End)',
    '題數設定': 'Question Count',
    '全部': 'All',
    '智慧抽題與防背答案設定（五科通用）': 'Smart Queue & Anti-Memorize Options (All 5 Subjects)',
    '🛡️ 自動洗牌選項 ＋ 混入動態變形題（杜絕背位置與死背）': '🛡️ Auto-shuffle options + mix dynamic variants (prevents memorizing)',
    '🧹 自動跳過已做對題目（75% 優先補新題 ＋ 25% 穿插舊錯題）': '🧹 Auto-skip mastered Qs (75% brand-new + 25% active mistakes)',
    '🚀 開始作答': '🚀 Start Quiz',

    // Quiz Runner Chrome
    '← 返回': '← Back',
    '🔊 朗讀': '🔊 Read',
    '⏹️ 停止': '⏹️ Stop',
    '✏️ 計算紙': '✏️ Scratchpad',
    '⏱️ 已隱藏': '⏱️ Hidden',
    '選擇題': 'Multiple Choice',
    '單選題': 'Single Choice',
    '是非題': 'True / False',
    '複選題': 'Multi-Select',
    '鍵盤填空': 'Fill-in-Blank',
    '點擊配對': 'Matching',
    '困難': 'Hard',
    '👨‍🏫 老師素養': '👨‍🏫 Teacher Pick',
    '🔁 變形題': '🔁 Variant',
    '💡 先想一下（提示 0/2）': '💡 Hint (0/2)',
    '🔍 核對條件（不中斷連對）': '🔍 Check Clues (Safe)',
    '🧩 再給進階提示（2/2）': '🧩 Deeper Hint (2/2)',
    '💡 已顯示全部提示（2/2）': '💡 All Hints Shown (2/2)',
    '🚩 標記不確定': '🚩 Flag',
    '🚩 已標記（待檢查）': '🚩 Flagged',
    '📄 閱讀短文（點擊句子可畫黃色螢光筆找證據！）': '📄 Passage (Tap any sentence to highlight key evidence!)',
    '清除螢光': 'Clear Highlights',
    '🎧 ESL 聽力題': '🎧 ESL Listening',
    '點擊播放按鈕仔細聽英文發音後作答（可無限重播）': 'Tap play to listen carefully (unlimited replays)',
    '🔊 播放英文（正常速度）': '🔊 Play Audio (Normal)',
    '🐢 慢速再聽一次': '🐢 Play Slowly',
    '💡 這題答錯囉，看看解析再加強！': '💡 Not quite — check the explanation below!',
    '🎉 答對了！觀念非常清楚！': '🎉 Correct! Great mastery!',
    '💡 順著提示想出來很棒！下次不看提示再挑戰一次就能累計畢業喔！': '💡 Nice work with hints! Try solo next time to earn mastery credit!',
    '🏆 恭喜！這題跨時段獨立過關，拿到 ★★★ 正式從錯題本畢業！': '🏆 Awesome! Cross-session solo pass — earned ★★★ & graduated!',
    '👍 印象很深刻！明天（或 8 小時後）再獨立答對一次變形題就能拿 ★★★ 畢業！': '👍 Solid recall! Pass 1 variant tomorrow (or in 8h) for ★★★ graduation!',
    '📌 記一下為什麼錯（幫助今晚處方精準抓弱點）：': '📌 Tag why you missed (improves Tonight Rx):',
    '😵 粗心算錯': '😵 Careless',
    '👀 沒看清題目': '👀 Misread',
    '🧩 觀念還不熟': '🧩 Concept Gap',
    '🧩 觀念不熟': '🧩 Concept Gap',
    '標記錯因：': 'Tag cause:',
    '🔁 立刻練一題「同觀念變形題」': '🔁 Practice Same-Concept Variant',
    '✍️ 在田字格手寫一遍': '✍️ Practice in Character Grid',
    '上一題': 'Previous',
    '確認送出': 'Submit Answer',
    '下一題 →': 'Next →',
    '查看本次成績報告 →': 'View Score Report →',
    '📩 交卷計分': '📩 Finish & Grade',

    // Summary View
    '太棒了！': 'Awesome!',
    '🏆 滿分大滿貫！超級厲害！': '🏆 Perfect 100! Unstoppable!',
    '🌟 表現超棒！離滿分只差一步！': '🌟 Fantastic score — almost perfect!',
    '👍 基礎不錯，把錯題變形練熟就能衝高分！': '👍 Good base! Drill the missed variants to soar!',
    '💪 沒關係！現在找到弱點，段考就不會再錯！': '💪 Great catch! Fixing weak spots now saves points on exam day!',
    '📋 各單元得分診斷單': '📋 Unit Score Breakdown',
    '🎯 特訓本單元': '🎯 Drill Unit',
    '🔁 針對本次錯題出「變形題」': '🔁 Drill Variants of Misses',
    '🔥 重練本次原錯題': '🔥 Retry Missed Qs',
    '🏠 回首頁選其他科': '🏠 Back to Home',
    '作答明細與詳解（答錯題可直接補標錯因）': 'Answer Review & Explanations (Tag mistake causes below)',
    '配速充裕': 'Great Pace',
    '剛剛好・留意檢查': 'On Pace · Check Work',
    '偏慢・要練提速': 'Slow · Practice Speed',
    '👨‍🏫 素養／圖表題': '👨‍🏫 Literacy / Charts',
    '⭕ 是非題': '⭕ True/False',
    '🔘 單選題': '🔘 Single Choice',
    '⌨️ 填空／計算': '⌨️ Fill / Calc',
    '☑️ 複選／配對': '☑️ Multi / Match',

    // Mistakes View
    '🔥 錯題本（跨時段防假懂・星等熟練追蹤）': '🔥 Mistake Book (Spaced Mastery Tracker)',
    '☆☆☆ 待攻克 → ★☆☆ 剛練過（8 小時後或明日驗證）→ ★★☆ 今日到期驗證 → ★★★ 跨時段獨立對 2 次且過變形題即畢業！': '☆☆☆ Weak → ★☆☆ Cooldown (8h/tomorrow) → ★★☆ Due Today → ★★★ 2 cross-session passes + variant = Graduated!',
    '🛡️ 變形重考錯題': '🛡️ Variant Mistake Quiz',
    '原題重考': 'Retry Originals',
    '全部科目': 'All Subjects',
    '🔁 練變形題': '🔁 Variant',
    '重練原題': 'Original',
    '🎲 出新變形題重練': '🎲 New Dynamic Variant',
    '🎲 動態題型': '🎲 Dynamic',
    '🎉 目前沒有待加強的錯題！去試試「🏆 100 分模擬段考」或「💊 今晚處方箋」吧！': '🎉 Zero active mistakes! Try a Full Mock Exam or Tonight Rx!',

    // Cram View
    '🚑 考前必背陷阱寶典 ＆ 個人急救卡': '🚑 Exam Trap Cheat Sheet & Personal Cram Cards',
    '考前 10 分鐘黃金速讀！開啟「遮罩自我抽考」點擊翻牌驗證，也能一鍵列印 A4 兩欄考前小抄。': '10-min rapid review! Toggle Mask Quiz to self-test, or print an A4 2-column cram sheet.',
    '🙈 開啟遮罩抽考': '🙈 Mask Self-Quiz',
    '👁️ 顯示全部答案': '👁️ Reveal All Answers',
    '🖨️ 列印 A4 小抄': '🖨️ Print A4 Sheet',
    '📖 五科必考陷阱寶典': '📖 5-Subject Trap Guide',
    '🩹 我的個人錯題急救卡': '🩹 My Mistake Cram Cards',

    // Stats & Parent Report
    '📊 家長 5 秒備戰紅綠燈 ＆ 弱點分析': '📊 Parent 5-Sec Readiness & Weak-Spot Report',
    '一眼看懂五科備戰狀態，點擊任何單元方塊或弱點觀念即可直接開練特訓！': 'Instant 5-subject readiness overview — tap any unit tile or weak concept to launch a drill!',
    '🖨️ 列印專屬錯題考卷': '🖨️ Print Mistake Worksheet',
    '☁️ 雲端同步／一鍵上傳': '☁️ Cloud Sync / Upload',
    '💾 匯出學習紀錄': '💾 Export JSON',
    '📂 匯入紀錄': '📂 Import JSON',
    '🗑️ 清除紀錄': '🗑️ Reset Data',
    '🗓️ 家長考前弱點雷達 ＆ 今日最佳行動': '🗓️ Parent Exam Sprint Radar & Best Action Today',
    '🏁 期末考就是今天！': '🏁 Final Exam is Today!',
    '📦 剩餘未寫新題總數': '📦 Remaining Unseen Qs',
    '🔥 待畢業錯題總數': '🔥 Active Mistakes',
    '⏱️ 最花時間 Top 3 觀念': '⏱️ Top 3 Time-Sink Concepts',
    '作答後自動統計平均耗時 Top 3': 'Auto-tracks your Top 3 slowest concepts',
    '🖨️ 印出紙本錯題卷': '🖨️ Print Paper Worksheet',
    '🗺️ 單元掌握度熱力格（點擊任一單元立即 10 題特訓）': '🗺️ Unit Mastery Heatmap (Tap any unit for a 10-Q drill)',
    '📌 錯因診斷分析': '📌 Error Cause Diagnosis',
    '📈 最近測驗分數趨勢（含模擬段考）': '📈 Recent Score Trend (incl. Mock Exams)',
    '⚠️ 最常錯的觀念排行榜（點擊任一列立刻開練 5 題）': '⚠️ Top Missed Concepts (Tap any row for a 5-Q drill)',
    '⚪ 尚未開練': '⚪ Not Started',
    '🟢 備戰穩固': '🟢 Ready',
    '🟡 鞏固中': '🟡 Building Up',
    '🔴 優先搶救': '🔴 Needs Focus',
    '還沒練過這科，建議先做 10 題摸底！': 'Not practiced yet — start with a 10-Q warm-up!',
    '答錯時點選「粗心算錯／沒看清題目／觀念還不熟」，這裡會自動診斷失分主因並給家長陪伴建議！': 'Tag mistake causes after wrong answers to unlock diagnosis & parent tips here!',
    '完成測驗後，這裡會自動畫出最近 7 次分數進步折線圖！': 'Complete quizzes to plot your last 7 scores here!',
    '尚無錯題紀錄，開始作答後會自動抓出最常失分的觀念排行！': 'No mistakes logged yet — top missed concepts will appear here!',
    '🔵 一般練習 ／ 🟠 100分模擬段考': '🔵 Practice / 🟠 Mock Exam',
    '🎯 立刻練 5 題': '🎯 Drill 5 Qs',
    '五科皆已清零 🎉': 'All 5 subjects clear 🎉',

    // Bug-Hunter Modal & Scratchpad
    '🐞 提早完賽！送你 30 秒「抓粗心蟲任務」': '🐞 Finished Early! 30-Sec Bug-Hunter Check',
    '時間還很充裕，系統幫你挑出最容易藏粗心蟲的 3 題，點題號就能秒跳回查！': 'Plenty of time left! Tap any of these 3 high-risk Qs to double-check before submitting.',
    '🔍 立刻跳去抓蟲！': '🔍 Jump & Inspect!',
    '確認直接交卷': 'Submit Now',
    '🪟 透明寫': '🪟 Overlay',
    '👆 穿透點題': '👆 Tap-Thru',
    '📱 右側欄': '📱 Side Dock',
    '📄 白紙': '📄 Blank',
    '✍️ 田字格': '✍️ Grid',
    '細': 'Thin',
    '中': 'Med',
    '粗': 'Bold',
    '收起': 'Close',

    // Cloud Sync Modal
    '☁️ 跨裝置雲端同步／一鍵上傳': '☁️ Cross-Device Cloud Sync / Upload',
    '平板、手機、電腦雙向合併進度，不會蓋掉舊紀錄！': 'Two-way lossless merge across iPad, phone & PC!',
    '尚未綁定雲端 Gist。可展開下方「進階設定」綁定一次，或直接用「一鍵複製進度文字」傳進度！': 'Not bound to a Gist yet. Expand Setup below to bind once, or use Copy Progress Text.',
    '⬆️ 立即上傳並合併': '⬆️ Upload & Merge Now',
    '⬇️ 僅從雲端下載合併': '⬇️ Pull & Merge Only',
    '作答後自動背景同步（停頓 2.5 秒自動上傳）': 'Auto background sync after answering (2.5s delay)',
    '⚙️ 雲端 Gist 綁定設定（每台裝置只需設定一次）': '⚙️ Cloud Gist Setup (One-time per device)',
    'Secret Gist ID（或貼上完整 Gist 網址）': 'Secret Gist ID (or full Gist URL)',
    'GitHub Token（僅需勾選': 'GitHub Token (needs only',
    '權限，只存在這台裝置）': 'scope, stored locally only)',
    '點我一鍵建立 Token ↗': 'Create Token ↗',
    '💾 儲存並測試同步': '💾 Save & Test Sync',
    '🔗 複製一鍵綁定連結': '🔗 Copy 1-Click Bind Link',
    '解除綁定': 'Unbind',
    '🔒 金鑰僅儲存在本機瀏覽器 localStorage，絕不會寫入網頁原始碼或公開 repo。': '🔒 Credentials stay in local browser storage only — never written to source code or public repo.',
    '📋 免設定備案：用 LINE 傳進度文字': '📋 Zero-Setup Fallback: Share Progress Text',
    '📋 一鍵複製進度文字': '📋 Copy Progress Text',
    '📥 貼上並安全合併進度': '📥 Paste & Safe-Merge',

    // Shop Modal Chrome + All 67 Item Descriptions + All 14 Pet Skills!
    '🛍️ Lucy 的冒險者裝備＆神獸商店': "🛍️ Lucy's Hero Gear & Pet Shop",
    '打怪答題賺金幣，換上最酷衣服、裝備並領養你的伴行小神獸！': 'Earn coins from quizzes to unlock cool gear, outfits, scenes & battle pets!',
    '🐾 小神獸（11隻）': '🐾 Pets',
    '👗 衣服披風': '👗 Outfits',
    '👑 頭飾帽子': '👑 Hats',
    '🪄 冒險裝備': '🪄 Weapons',
    '🖼️ 場景背景': '🖼️ Scenes',
    '✅ 穿搭中': '✅ Equipped',
    '👗 換上外觀': '👗 Wear Look',
    '🌟 已滿星 MAX': '🌟 MAX Star',
    '✨ 傳說': '✨ Mythic',
    '🎁 獎品限定': '🎁 Prize Only',
    '還沒有領養神獸夥伴': 'No pet adopted yet — pick one below!',
    '陪你安靜讀長文閱讀的暖心夥伴': 'Cozy kitty companion for quiet reading passages.',
    '永遠幫你加油打氣的忠誠夥伴': 'Loyal Shiba captain always cheering you on!',
    '超萌大眼翠玉小靈蛇！毒牙連擊＋翡翠護盾回血！': 'Cute jade serpent! 2-hit Poison Fang + Heal + Shield!',
    '額頭鑲著小金月的軟萌玉兔，月光跳斬＋回血護盾超安心！': 'Fluffy moon bunny! 2-hit Moon Hop + Heal + Shield!',
    '靈巧火狐，熾炎爆擊火力全開！': 'Nimble fire fox with blazing +25% Crit burst!',
    '戴著圓眼鏡與學士帽的學霸貓頭鷹，一眼識破魔王弱點！': 'Scholar owl that spots Boss weak points & breaks DEF!',
    '傳說級學霸守護神龍，七彩龍息破防！': 'Legendary guardian dragon with DEF-breaking Rainbow Breath!',
    '灑落七彩星塵的夢幻精靈蝶，三段鱗粉連舞華麗制敵！': '3-hit Starlight Fairy Butterfly + Heal & Crit boost!',
    '夢幻彩虹鬃毛的聖光獨角獸，全能攻防加成守護你的每一戰！': 'All-around Rainbow Unicorn with Heal, ATK buff & Shield!',
    '【傳說神獸】翡翠小靈蛇的終極覺醒型態！三連聖光毒牙＋雙重守護！': '[Mythic Pet] Awakened Jade Serpent! 3-hit Poison + Heal + 30% Shield!',
    '【滿分三冠王限定】累計拿到 3 次 ≥5 題 100 分免費孵化！會發光的金羽小鳳凰！': '[3× 100-Pt Exclusive] Score 100 three times to hatch this radiant Golden Phoenix!',
    '【隱藏神探限定】偵探所破滿 16 案免費領養！戴著格子偵探帽的超級神犬！': '[16-Case Exclusive] Solve 16 Detective cases to adopt Holmes Sleuth Pup!',
    '【魔王首殺限定】擊敗「期末考終極黑龍王」馴服的超酷暗金小龍王！': '[Boss #5 Drop] Defeat the Final Exam Black Dragon to tame Shadow Dragonet!',
    '乾淨清爽的藍白冒險服': 'Crisp blue-and-white starter adventurer tunic.',
    '點綴金星的深藍魔法袍': 'Deep-blue mage robe speckled with golden stars.',
    '夢幻粉色荷葉邊冒險裝': 'Dreamy pink sakura dress with frilled cape.',
    '青春學院風海軍藍水手服＋粉紅大蝴蝶結': 'Classic navy academy uniform with big pink ribbon.',
    '閃亮金甲＋紅披風，專剋數學魔王': 'Gleaming golden armor & crimson cape — built for Math bosses!',
    '紫藍漸層星雲斗篷，智慧＋100': 'Violet nebula cloak radiating +100 wisdom!',
    '專業潔白實驗袍＋口袋彩光試管，自然滿分必備！': 'Crisp lab coat with glowing test tubes for Science aces!',
    '炙熱紅金傳說戰袍，滿分必勝！': 'Blazing crimson-gold phoenix battle robe!',
    '閃耀貝殼與人魚光澤的夢幻深海星光禮服！': 'Shimmering deep-sea mermaid starlight gown!',
    '【隱藏限定】偵探所破滿 6 案免費解鎖！格紋神探披風！': '[6-Case Exclusive] Solve 6 Detective cases to unlock this plaid cloak free!',
    '【每日寶箱限定】軟綿綿粉藍雲朵洋裝，每天達標開箱免費抽！': '[Daily Blind Box] Fluffy pastel cloud dress — free daily box drop!',
    '【破關懸賞限定】累計讓 10 題錯題真正畢業免費獲得！燃燒弱點的紅金披風！': '[10-Mistake Milestone] Graduate 10 mistakes to earn this fiery cape free!',
    '【魔王首殺限定】擊敗「素養迷宮幻影」直接爆出！星紗紫紅幻影披風！': '[Boss #4 Drop] Defeat Literacy Maze Phantom for this starry cloak!',
    '【傳說神裝】星辰織就的神聖戰衣，超高防禦與生命加成！': '[Mythic Gear] Woven from starlight — massive DEF & HP boost!',
    '【終極魔王限定】擊敗「滿分無雙創世神龍」爆出的至高黃金聖鎧！': '[Boss #7 Final Drop] Supreme golden armor from the Genesis Dragon!',
    '清爽好心情！': 'Fresh classic look!',
    '可愛活力滿分蝴蝶結': 'Cute energetic pink ribbon.',
    '法式莓紅貝雷帽配金星別針，文藝氣質滿分': 'French berry-red beret with golden star pin.',
    '戴上它腦筋轉超快！': 'Sharpens your mind on tricky questions!',
    '金星與天藍星雙色閃亮髮夾，點亮解題靈感！': 'Sparkling gold & sky-blue twin-star hairclips!',
    '學霸專屬黃金小皇冠': 'Golden mini crown for top scholars.',
    '聽 ESL 英文聽力超清晰！': 'Crystal-clear audio for ESL listening tests!',
    '專防粗心手滑的黃金光環': 'Golden halo that wards off careless slips!',
    '幻彩蝴蝶雙翼與星鑽髮冠，輕盈優雅又高暴擊！': 'Iridescent fairy wings tiara with high Crit!',
    '【隱藏限定】偵探所破滿 10 案免費解鎖！終極神探榮耀！': '[10-Case Exclusive] Solve 10 Detective cases to unlock this Master Hat!',
    '【每日寶箱限定】香甜可愛的雙草莓奶油髮箍，每天開箱免費抽！': '[Daily Blind Box] Sweet strawberry cream headband — free daily box drop!',
    '【魔王首殺限定】擊敗「粗心史萊姆王」免費爆出！Q 彈翠綠果凍小王冠！': '[Boss #1 Drop] Bouncy emerald jelly crown from Careless Slime King!',
    '【每日寶箱限定】閃耀金星的毛絨流星耳罩，專心解題必備！': '[Daily Blind Box] Cozy shooting-star earmuffs for laser focus!',
    '【高分懸賞限定】單場 20 題以上測驗考到 ≥90 分免費領取！': '[20-Q ≥90% Milestone] Score ≥90% on a 20+ Q quiz to earn free!',
    '【傳說神裝】金羽冠冕，大幅提升暴擊率與生命上限！': '[Mythic Gear] Winged golden crown with massive Crit & HP!',
    '考試必備基本神器': 'Trusty giant pencil staff for every test.',
    '一揮秒殺簡單題！': 'One wave clears warm-up questions!',
    '自然社會全部收進書裡': 'Packed with Science & Social Studies wisdom!',
    '專斬分數借位大魔王！': 'Slices straight through fraction borrowing traps!',
    '彈開一切審題陷阱！': 'Deflects every tricky wording trap!',
    '觀星魔法望遠鏡，一眼看穿考卷裡所有細節陷阱！': 'Magic stargazing telescope that spots every detail!',
    '五科制霸終極神器！': 'Rainbow-winged staff conquering all 5 subjects!',
    '天藍與雷金交織的雙重光刃，連擊爆發力驚人！': 'Twin sky-blue & lightning-gold combo blades!',
    '【隱藏限定】偵探所破滿 3 案免費解鎖！專照出題目陷阱！': '[3-Case Exclusive] Solve 3 Detective cases to unlock this magnifier free!',
    '【每日寶箱限定】旋轉七彩棒棒糖魔法杖，甜蜜擊碎粗心怪！': '[Daily Blind Box] Swirly rainbow lollipop wand — free daily box drop!',
    '【滿分懸賞限定】任一場 5 題以上拿到 100 分免費獲得！閃耀 100 分黃金獎盃杖！': '[First 100-Pt Prize] Score 100 on any 5+ Q quiz to unlock free!',
    '【魔王首殺限定】擊敗「等腰幾何巨龍」免費爆出！刻有 180° 星芒的幾何聖劍！': '[Boss #2 Drop] 180° star-etched blade from Isosceles Geo Dragon!',
    '【魔王首殺限定】擊敗「酸鹼實驗魔像」免費爆出！盛滿紫高麗菜魔液的鍊金法杖！': '[Boss #3 Drop] Red-cabbage alchemy staff from Acid-Base Lab Golem!',
    '【傳說神裝】斬斷一切考卷難題的極光聖劍，全能神級火力！': '[Mythic Gear] Legendary Aurora Excalibur — supreme all-around power!',
    '暖陽微風與小花點綴的清爽青草地': 'Sunny meadow with warm breeze and wildflowers.',
    '彎月高掛、點點星光環繞的深藍魔法高塔': 'Starry midnight magic tower under a crescent moon.',
    '花瓣輕舞的夢幻春日粉櫻庭院': 'Dreamy spring garden with drifting sakura petals.',
    '波光粼粼、珊瑚與泡泡漂浮的夢幻海底宮殿': 'Shimmering undersea palace of coral and bubbles.',
    '綠藍紫極光閃耀夜空的夢幻奇蹟雪原！': 'Magical snowfield glowing under northern aurora lights!',
    '【每日寶箱限定】飛越雲端的七色彩虹天空橋，每天開箱免費抽！': '[Daily Blind Box] Rainbow bridge above the clouds — free daily box drop!',
    '【隱藏限定】偵探所破滿 12 案免費解鎖！藏書與線索牆滿載的頂級總部！': '[12-Case Exclusive] Solve 12 cases to unlock the Royal Detective HQ!',
    '【魔王首殺限定】擊敗「星界雙子試煉王」開啟的星月雙子神殿！': '[Boss #6 Drop] Celestial Twin-Star Temple from Astral Twin Guardians!',
    '【終極傳說限定】科學偵探所 20/20 全破榮耀解鎖！滿分黃金聖殿！': '[20/20 Finale Exclusive] Solve all 20 Detective cases to unlock the Golden Hall!',

    // Detective Agency Chrome + FULL ENGLISH DEMO CASE #01!
    '🕵️‍♀️ Lucy 科學偵探事務所': "🕵️‍♀️ Lucy's Science Detective Agency",
    '用破案券或金幣接案 → 點開 3 張現場證物 → 用科學原理推理破案，收集徽章與隱藏神探裝備！': 'Unlock cases with Case Tix or Coins → inspect clues → crack mysteries! (Case #01 is a full English Demo!)',
    '👑 傳說密室重案（5★・需 3 張券・兩段式跨科連環推理！）': '👑 Legendary Locked-Room Cases (5★ · 3 Tix · 2-Stage)',
    '🔥 進階燒腦懸案（4★・需 2 張券・含假證詞干擾線索）': '🔥 Advanced Mystery Cases (4★ · 2 Tix · Red Herrings)',
    '⭐ 經典科學入門案（1~3★・需 1 張券）': '⭐ Classic Science Cases (1–3★ · 1 Ticket · Case #01 in English!)',
    '✅ 已破案・回顧真相': '✅ Solved · Review',
    '🔍 繼續調查破案': '🔍 Continue Case',
    '← 回到案件牆': '← Back to Cases',
    '📋 回到案件檔案牆': '📋 Back to Case Wall',
    '⚡ 一次展開全部證物': '⚡ Reveal All Clues',
    '✅ 證物採集完成': '✅ All Clues Collected',
    '✅ 已採證': '✅ Inspected',
    '👆 點擊調查': '👆 Tap to Inspect',
    '點一下翻開現場證物，尋找關鍵科學線索！': 'Tap to inspect this evidence and uncover key science clues!',
    '👑 隱藏神探四件套（含皇家偵探總部背景）全數解鎖！快挑戰高難度密室重案！': '👑 All Detective Milestone gear unlocked! Tackle the Legendary Locked-Room cases!',

    // === FULL ENGLISH DEMO CASE #01: "The Vanishing Chocolate Crown" ===
    '消失的巧克力皇冠': 'The Vanishing Chocolate Crown (EN Demo)',
    '🍫 消失的巧克力皇冠': '🍫 The Vanishing Chocolate Crown (EN Demo)',
    '溫度鑑識徽章': 'Thermal Forensics Badge',
    '🏅 獲得徽章：溫度鑑識徽章': '🏅 Badge Earned: Thermal Forensics Badge',
    '🍫 🎉 Case Closed！阿傑當場啞口無言！巧克力皇冠雖然還能重新塑形救回，但爆米花和熟雞蛋的性質早就永久改變，阿傑只好乖乖賠償材料啦！': '🍫 🎉 Case Closed! Jay is speechless! While the chocolate crown can be remolded when cooled, the popcorn and cooked eggs changed permanently — Jay has to replace the ingredients!',
    '烘焙社的恆溫展示櫃竟被人偷偷調成高溫！櫃裡的「造型巧克力皇冠」化成一灘棕色液體，「生雞蛋」變成全熟蛋，「乾燥玉米粒」炸成滿櫃爆米花。嫌疑人阿傑卻辯稱：「開冷氣降溫就會全部變回原狀，我沒弄壞東西啦！」': 'Someone secretly cranked up the heat inside the Baking Club\'s display case! The sculpted Chocolate Crown melted into a brown puddle, raw eggs cooked solid, and dry corn kernels burst into popcorn. Suspect Jay claims: "Just turn on the AC to cool them down — everything will go right back to normal, I didn\'t ruin anything!"',
    '🌡️ 證物 1：溫控紀錄器': '🌡️ Clue 1: Temperature Logger',
    '紀錄顯示櫃內一度飆升到高溫，三種食材都是因為「受熱」才改變了原本的形態與樣子。': 'The logger shows a sudden spike to high heat. All three food items changed their state and appearance due to heating.',
    '🧊 證物 2：冰盤冷卻測試': '🧊 Clue 2: Ice-Tray Cooling Test',
    '挖一匙融化的巧克力液滴在冰盤上，降溫 3 分鐘後，它又重新凝固成硬梆梆的固態巧克力！': 'A spoonful of melted chocolate dripped onto an ice tray cooled for 3 minutes and hardened right back into solid chocolate!',
    '🍿 證物 3：冷藏一小時結果': '🍿 Clue 3: 1-Hour Fridge Test',
    '把爆米花與熟雞蛋放回冷藏櫃降溫一小時，爆米花依然蓬鬆、蛋白依然雪白凝固，完全沒變回玉米粒和生雞蛋。': 'After 1 hour in the refrigerator, the popcorn stayed puffed and the cooked egg stayed firm and white — neither returned to kernels or raw egg.',
    'Lucy 偵探，根據三張證物卡，該怎麼戳破阿傑的說詞？': 'Detective Lucy, based on all three clues, how do you disprove Jay\'s excuse?',
    '三樣食材受熱後都無法回復，連巧克力也永遠救不回來了！': 'None of the three foods can recover after heating — even the chocolate is ruined forever!',
    '只有巧克力降溫後能回復固態，但爆米花與熟雞蛋屬於不可回復的變化，已經永久毀損！': 'Only chocolate solidifies again when cooled; popcorn and cooked eggs underwent irreversible changes and are permanently altered!',
    '爆米花和巧克力降溫都能變回原狀，只有雞蛋救不回來。': 'Both popcorn and chocolate return to normal when cooled; only the egg cannot.',
    '只要把展示櫃溫度降得夠低，三樣食材都會自動變回原本的樣子。': 'If we cool the display case cold enough, all three foods will automatically return to their original forms.',
    '別急！再比對一下【證物 2】和【證物 3】：降溫之後，哪一樣變回固態了？哪兩樣完全回不去？': 'Hold on! Compare Clue 2 and Clue 3: after cooling, which one solidified back, and which two stayed changed forever?',
    '🎉 Case Closed！阿傑當場啞口無言！巧克力皇冠雖然還能重新塑形救回，但爆米花和熟雞蛋的性質早就永久改變，阿傑只好乖乖賠償材料啦！': '🎉 Case Closed! Jay is speechless! While the chocolate crown can be remolded when cooled, the popcorn and cooked eggs changed permanently — Jay has to replace the ingredients!',
    '【科學破案筆記】物質受熱變化分為「可回復」（如巧克力、奶油、冰塊融化後降溫可凝固）與「不可回復」（如生蛋煮熟、玉米變爆米花）。': '[Science Note] Heat changes are either Reversible (melting chocolate, butter, or ice can re-solidify when cooled) or Irreversible (cooking eggs or popping corn permanently changes the substance).',
    '推理小提醒（不扣破案券喔！）：': 'Deduction Hint (no ticket penalty!): ',

    // Boss Arena Modal
    '⚔️ Lucy 魔王討伐競技場': "⚔️ Lucy's Boss Battle Arena",
    '考打完全分離！寫完考卷存討伐券，再用你的等級、神裝與神獸看準紅字大招舉盾反擊！': 'Study & battle stay separate! Earn Boss Tix from quizzes, then guard red ultimates to counterattack!',
    '考打分離規則：每完成 1 份 ≥80 分考卷（5題以上）自動存 +1 張討伐券（「👹 素養魔王專攻」或 40 題大考存 +2 張）！討伐券無法用金幣購買。': 'Rule: Score ≥80% on any 5+ Q quiz to earn +1 Boss Ticket (+2 for Literacy Boss Drill or 40-Q Mock). Cannot be bought with coins.',
    '✅ 已討伐': '✅ Cleared',
    '🔥 挑戰中': '🔥 Ready',
    '🔒 待解鎖': '🔒 Locked',
    '⚔️ 消耗 1 張討伐券開戰！': '⚔️ Fight (1 Boss Ticket)',
    '🔒 寫完考卷（≥80分）領討伐券': '🔒 Score ≥80% to Earn Ticket',
    '← 返回競技場': '← Arena Roster',
    '📋 回到魔王名單': '📋 Boss Roster',
    '🛍️ 去商店強化升星': '🛍️ Upgrade Gear in Shop',
    '⚔️ 勇者斬擊': '⚔️ Hero Strike',
    '普攻＋能量 +1': 'Attack · +1 Energy',
    '🛡️ 聖盾防禦': '🛡️ Sacred Shield',
    '⭐ 擋大招75%必暴反擊！': '⭐ Block Ult 75% + Crit Counter!',
    '減傷 55%＋反擊': 'Block 55% + Counter',
    '🎒 戰鬥道具（不耗回合）：': '🎒 Battle Items (Free Action):',
    '🏆 榮譽勳章＆魔王圖鑑': '🏆 Trophy Codex & Boss Titles',
    '👑 魔王首殺稱號牆（點已獲得稱號可配戴）：': '👑 Boss First-Clear Titles (Tap earned title to equip):',
    '🎁 隱藏限定裝進度：': '🎁 Detective Secret Gear Track:',
    '👑 全部隱藏限定裝（3/6/10/12案）已全數收集達成！': '👑 All Detective exclusive gear collected!',

    // Mega Prize Hall & Unboxing Modal
    '🏆 Lucy 滿分懸賞獎品牆 ＆ 🎁 百寶箱': "🏆 Lucy's Mega Prize Hall & 🎁 Treasure Box",
    '拿 100 分、寫 20 題高分卷、清錯題、打贏魔王或破偵探案，免費抱回商店買不到的 22 件限定神裝、神獸與打王戰鬥道具！': 'Score 100, ace 20-Q quizzes, clear mistakes, slay Bosses, or solve cases to win 22 exclusive prizes & battle items — never sold for coins!',
    '✅ 今日已領': '✅ Claimed Today',
    '🎁 立刻開箱領獎！': '🎁 Claim & Unbox!',
    '✅ 已獲得': '✅ Won',
    '✅ 已爆出': '✅ Dropped',
    '✅ 已開出': '✅ Unboxed',
    '✅ 已解鎖': '✅ Unlocked',
    '🔒 未討伐': '🔒 Uncleared',
    '🎁 每日盲盒': '🎁 Daily Box',
    '👗 穿戴這件大獎': '👗 Wear Prize',
    '👗 立刻穿戴亮相！': '👗 Equip Now!',
    '收進背包繼續衝刺！': 'Keep Going!',
    '🔒 達成條件立即自動彈窗開箱！': '🔒 Auto-unboxes the moment you qualify!',
    '🎁 每日開箱免費抽！': '🎁 Free draw from Daily Blind Box!',
    '⚔️ 前往魔王競技場': '⚔️ Go to Boss Arena',
    '🔎 前往偵探所': '🔎 Go to Detective Agency',
    '💯 高分＆破關懸賞限定大獎（20題高分／100分滿分／清錯題）': '💯 High-Score & Mastery Milestones (20-Q / 100-Pt / Mistakes)',
    '⚔️ 7 階魔王首殺必掉限定裝備＆神獸': '⚔️ 7 Boss First-Clear Exclusive Gear & Pets',
    '🎉 每日盲盒限定（5 件）＆ 科學偵探所破案限定（6 件）': '🎉 Daily Blind-Box Gear (5) & Detective Milestones (6)',
    '完成每日「錯題畢業/40題」或「60題/完4項」開箱必中（不重複）！': 'Guaranteed non-duplicate drop from Daily Blind Box quests!',
    '💡 秘訣：任一場 ≥5 題拿': '💡 Tip: Score',
    '100 分': '100',
    '或單場': 'on any 5+ Q quiz or',
    '≥20 題達 85 分': '≥85% on a 20+ Q quiz',
    '，不只解鎖限定大獎，還會立刻隨機掉落 1 個打王神道具！': ' to unlock exclusive prizes & drop a random Boss Battle Item!',
    '🎁 每日懸賞寶箱開箱成功！': '🎁 Daily Prize Box Opened!',
    '認真寫題目拿高分，天天都能開出商店買不到的專屬驚喜！': 'Ace your practice to unbox exclusive prizes every single day!',
    '🏆 懸賞大獎解鎖！': '🏆 Exclusive Prize Unlocked!',
    '🎁 滿分／高分驚喜掉落！': '🎁 High-Score Bonus Drop!',
    '100 分滿分不是隨便寫寫就能拿到的，你真的超強！': 'A perfect 100 takes real skill — you crushed it!',
    '紮實高分過關，這份專屬獎品是你應得的！': 'Awesome high score — this exclusive reward is yours!',
    '🎉 恭喜獲得專屬獎品！': '🎉 Exclusive Prize Won!',
    '開箱成功！': 'Unboxed!',
    '獎勵已永久收進背包！': 'Saved permanently in your inventory!',
    '✨ 已換上最新限定大獎外觀啦！': '✨ Equipped your brand-new exclusive prize!'
  };

  // Ordered regex patterns (ZERO lookbehinds for iPadOS < 16.4!)
  const PATTERN_RULES = [
    [/^⏳ 倒數 (\d+) 天・集章 (\d+)\/(\d+)( ⭐)?$/, '⏳ $1d Left · Stamps $2/$3$4'],
    [/^⏳ 倒數 (\d+) 天$/, '⏳ $1d Left'],
    [/^🏁 期末考加油！集章 (\d+)\/(\d+)$/, '🏁 Exam Day! Stamps $1/$2'],
    [/^⏳ 距離 1\/11 期末考倒數 (\d+) 天$/, '⏳ $1 Days Until Jan 11 Finals'],
    [/^(\d+) \/ (\d+) 題$/, '$1 / $2 Qs'],
    [/^🏆 今日目標達成！已克服 (\d+) 題錯題，太厲害了！$/, '🏆 Daily goal reached! $1 mistakes graduated — awesome!'],
    [/^今日已克服 (\d+) 題錯題・再寫 (\d+) 題達標！$/, '$1 mistakes graduated today · $2 more Qs to hit goal!'],
    [/^今日已克服 (\d+) 題錯題・穩紮穩打！$/, '$1 mistakes graduated today · Keep it up!'],
    [/^今日有 (\d+) 題到期必驗證 ＋ (\d+) 題待攻克，一鍵開出今晚黃金 10 題處方！$/, '$1 due reviews + $2 weak Qs today — launch Tonight 10-Q Rx!'],
    [/^⏰ 今日有 (\d+) 題已到期必驗證！（另共有 (\d+) 題待加強）$/, '⏰ $1 Reviews Due Today! ($2 total to fix)'],
    [/^🔥 有 (\d+) 題待加強錯題！$/, '🔥 $1 Active Mistakes to Review!'],
    [/^共剩 (\d+) 題未寫（最新 ([^）]+) 剩 (\d+)\/(\d+)）$/, '$1 unseen left (Latest $2: $3/$4)'],
    [/^🏆 全破！(\d+)\/(\d+) 題$/, '🏆 All Clear! $1/$2 Qs'],
    [/^已解鎖 (\d+) \/ (\d+) 題$/, 'Unlocked $1 / $2 Qs'],
    [/^🆕 剩 (\d+) 新題$/, '🆕 $1 New'],
    [/^✅ (\d+) 題全破$/, '✅ $1/All Done'],
    [/^待加強 (\d+) 題$/, '$1 To Fix'],
    [/^✨ 全部期末單元 \(新(\d+)\)$/, '✨ All Final Units ($1 New)'],
    [/^✨ 全部期末單元 ✅$/, '✨ All Final Units ✅'],
    [/^🆕 剩 (\d+) 題沒寫過 ｜ 🔥 (\d+) 題舊錯題 ｜ ✅ 已過關 (\d+) 題（自動跳過）$/, '🆕 $1 Unseen | 🔥 $2 Mistakes | ✅ $3 Mastered (Auto-Skip)'],
    [/^🆕 剩 (\d+) 題沒寫過 ｜ 🔥 (\d+) 題舊錯題 ｜ ✅ 已過關 (\d+) 題（包含抽題）$/, '🆕 $1 Unseen | 🔥 $2 Mistakes | ✅ $3 Mastered (Included)'],
    [/^符合條件題目：(\d+) 題$/, 'Matching questions: $1'],
    [/^(\d+) 題$/, '$1 Qs'],
    [/^第 (\d+) \/ (\d+) 題$/, 'Q $1 / $2'],
    [/^🔥 (\d+) 連對！$/, '🔥 $1 Streak!'],
    [/^👑 (\d+) 連對學霸！$/, '👑 $1-Streak Ace!'],
    [/^🪙 (\d+) 金幣$/, '🪙 $1 Coins'],
    [/^⚔️ (\d+) 討伐券$/, '⚔️ $1 Boss Tix'],
    [/^🔎 (\d+) 破案券$/, '🔎 $1 Case Tix'],
    [/^🎒 商店 🪙(\d+)$/, '🎒 Shop 🪙$1'],
    [/^🔎 偵探 x(\d+)$/, '🔎 Cases x$1'],
    [/^⚔️ 討伐 x(\d+)$/, '⚔️ Boss x$1'],
    [/^🎁 獎品牆（可領 (\d+)！）$/, '🎁 Prizes ($1 Ready!)'],
    [/^🎁 獎品牆 (\d+)\/(\d+)$/, '🎁 Prizes $1/$2'],
    [/^🎁 領取 (\d+) 個今日獎品！（(\d+)\/(\d+)）$/, '🎁 Claim $1 Today! ($2/$3)'],
    [/^🎁 滿分獎品牆（(\d+)\/(\d+)）$/, '🎁 Prize Hall ($1/$2)'],
    [/^⚔️ 魔王競技場（x(\d+)）$/, '⚔️ Boss Arena (x$1)'],
    [/^🕵️‍♀️ 偵探所（🔎x(\d+)・(\d+)\/(\d+)）$/, '🕵️‍♀️ Detective (🔎x$1 · $2/$3)'],
    [/^🕵️‍♀️ 偵探所（x(\d+)）$/, '🕵️‍♀️ Cases (x$1)'],
    [/^🛍️ 商店$/, '🛍️ Shop'],
    [/^第 (\d+) 回合$/, 'Turn $1'],
    [/^耗 2 能量（目前 (\d+)\/3）$/, 'Costs 2 Energy (Now $1/3)'],
    [/^Lv\.(\d+) 魔王$/, 'Lv.$1 Boss'],
    [/^已擊破 (\d+) \/ (\d+) 階魔王$/, 'Cleared $1 / $2 Bosses'],
    [/^⚔️ 討伐券：(\d+) 張$/, '⚔️ Boss Tix: $1'],
    [/^🔎 破案券：(\d+) 張$/, '🔎 Case Tix: $1'],
    [/^已破案 (\d+) \/ (\d+)$/, 'Solved $1 / $2'],
    [/^🏅 已收藏徽章 \((\d+)\)：$/, '🏅 Badges Collected ($1):'],
    [/^🔎 用 (\d+) 張破案券接案$/, '🔎 Unlock ($1 Tix)'],
    [/^🪙 花 (\d+) 金幣接案$/, '🪙 Unlock ($1 Coins)'],
    [/^🔒 需 (\d+) 張券或 (\d+) 金幣$/, '🔒 Needs $1 Tix or $2 Coins'],
    [/^🔒 先擊敗【([^】]+)】解鎖$/, '🔒 Beat [$1] first to unlock'],
    [/^擊敗 (.+)（Lv\.(\d+)）首殺必掉！$/, 'Beat $1 (Lv.$2) for guaranteed first-clear drop!'],
    [/^🎁 今日 6 大每日懸賞獎品箱（今日可領：(\d+) 個）$/, "🎁 Today's 6 Daily Prize Boxes ($1 Claimable)"],
    [/^🏆 免費限定獎品收藏：(\d+) \/ (\d+) 件（商店買不到・每件都永久加收藏戰力！）$/, '🏆 Exclusive Prizes Won: $1 / $2 (Not sold in shop · +Permanent Power!)'],
    [/^🎁 有 (\d+) 個每日獎品箱可領！回首頁立即開箱領限定裝備＆道具！$/, '🎁 $1 Daily Prize Box(es) ready! Head Home to unbox!'],
    [/^🪙 (\d+) 購買（\+收藏戰力）$/, '🪙 $1 Buy (+Power)'],
    [/^🔒 破滿 (\d+) 案免費解鎖（(\d+)\/(\d+)）$/, '🔒 Solve $1 Cases Free ($2/$3)'],
    [/^🔒 衣櫃滿 (\d+) 件（(\d+)\/(\d+)）或 Lv\.(\d+) 解鎖$/, '🔒 Own $1 Gear ($2/$3) or Lv.$4'],
    [/^⭐ 升至 ★(\d+) 🪙(\d+)（([^）]*)）$/, '⭐ Upgrade ★$1 · 🪙$2 ($3)'],
    [/^⭐ 升至 ★(\d+) 🪙(\d+)$/, '⭐ Upgrade ★$1 · 🪙$2'],
    [/^❤️ 生命 (\d+)$/, '❤️ HP $1'],
    [/^⚔️ 攻擊 (\d+)$/, '⚔️ ATK $1'],
    [/^🛡️ 防禦 (\d+)$/, '🛡️ DEF $1'],
    [/^💥 暴擊 (\d+)%$/, '💥 CRIT $1%'],
    [/^科學偵探事務所累計破滿 (\d+) 案免費領取！$/, 'Solve $1 Detective cases to unlock free!'],
    [/^🔎 (\d+)\/(\d+)案$/, '🔎 $1/$2 Cases'],
    [/^(\d+) 案$/, '$1 more case(s)'],
    [/^還剩約 (\d+) 分鐘！系統幫你挑出最容易藏粗心蟲的 (\d+) 題，點題號就能秒跳回查！$/, '~$1 min left! Here are $2 high-risk Qs — tap any number to review!'],
    [/^⏱️ 配速與時間黑洞診斷（平均 (\d+) 秒／題，建議 ≤ (\d+) 秒）$/, '⏱️ Pace & Time-Sink Check (Avg $1s/Q · Target ≤ $2s)'],
    [/^正確 (\d+)\/(\d+)（(\d+)%）$/, 'Right $1/$2 ($3%)'],
    [/^均時 (\d+) 秒／題$/, 'Avg $1s / Q'],
    [/^🕳️ 最花時間 Top (\d+) 題（優先練審題與計算速度）$/, '🕳️ Top $1 Slowest Qs (Practice reading & calc speed)'],
    [/^⏱️ (\d+) 秒$/, '⏱️ $1s'],
    [/^答對 (\d+) \/ (\d+) 題$/, 'Correct: $1 / $2'],
    [/^(\d+) 次（(\d+)%）$/, '$1x ($2%)'],
    [/^正確率 (\d+)%（覆蓋 (\d+)%），可挑戰「🏆 100 分模擬考」維持手感！$/, '$1% Acc ($2% covered) — ready for Full Mock Exams!'],
    [/^正確率 (\d+)%，尚有 (\d+) 題待克服錯題，持續刷變形題即可衝高分！$/, '$1% Acc · $2 active mistakes left — drill variants to soar!'],
    [/^目前正確率 (\d+)%、待加強 (\d+) 題，建議先看「🚑 必考寶典」再特訓紅區單元！$/, '$1% Acc · $2 mistakes — review Cheat Sheet then drill red units!'],
    [/^題庫 (\d+) 題｜已練 (\d+) 次｜正確率 ([^｜]+)｜待加強 (\d+) 題$/, 'Bank $1 Qs | Tried $2x | Acc $3 | To Fix $4'],
    [/^⚔️ 遭遇【([^】]+)】（HP (\d+)）！看準大招預警按 🛡️ 舉盾可觸發完美反擊！$/, '⚔️ Encountered [$1] (HP $2)! Tap 🛡️ Shield on red warning for a Crit Counter!'],
    [/^⚔️ Lucy 揮出勇者斬擊！造成 (\d+) 傷害( 💥暴擊！)?（能量 \+1）$/, '⚔️ Lucy strikes for $1 DMG$2 (+1 Energy)'],
    [/^👾 (.+) 攻擊！造成 (\d+) 傷害。$/, '👾 $1 attacks for $2 DMG.'],
    [/^🔥 (.+) 施放大招【([^】]+)】！(被聖盾完美格擋，只受|造成) (\d+) 傷害！$/, '🔥 $1 unleashed [$2]! Took $4 DMG!'],
    [/^⚡ 完美格擋大招！必暴擊反擊 (\d+) 傷害 ＋ 回血 (\d+) ＋ 能量 \+2！$/, '⚡ Perfect Guard! Crit Counter for $1 DMG + Heal $2 + 2 Energy!'],
    [/^🐍 翠玉劇毒發作！額外扣除魔王 (\d+) HP！$/, '🐍 Jade Poison ticks for $1 DMG!'],
    [/^☁️ 已同步 (\d{2}:\d{2})$/, '☁️ Synced $1'],
    [/^☁️ 同步中…$/, '☁️ Syncing…'],
    [/^☁️ 同步失敗$/, '☁️ Sync Error'],
    [/^☁️ 雲端同步（已綁定）$/, '☁️ Synced'],
    [/^💡 今日建議：太棒了！五科目前 0 題待畢業錯題，剩餘 (\d+) 題新題（([^）]+)），建議今天刷 1 回 (.+) 保持滿分手感！$/, '💡 Today\'s Plan: Awesome! Zero active mistakes across all 5 subjects — $1 unseen Qs left. Try 1 fresh set of $3 to stay sharp!'],
    [/^💡 今日建議：目前【([^】]+)】待畢業錯題最多（(\d+) 題）、(.+)尚有 (\d+) 題新題未寫，建議今天優先刷 1 回.+弱點＋1 回 (.+) 新題（剩 (\d+) 題）！$/, '💡 Today\'s Plan: [$1] has the most active mistakes ($2 Qs). Drill 1 [$1] mistake set + 1 fresh [$5] pack ($6 unseen left)!'],
    [/^💡 今日建議：目前【([^】]+)】待畢業錯題最多（(\d+) 題）.*$/, '💡 Today\'s Plan: [$1] has the most active mistakes ($2 Qs) — drill [$1] weak spots & print a paper worksheet today!'],
    [/^💡 今日建議：五科全題庫與錯題皆已清零！考前最後 (\d+) 天.*$/, '💡 Today\'s Plan: All 5 subjects 100% cleared! Do 1 mock exam per day during the final $1 days!'],
    [/^考前 9 天壓軸補強包！.*$/, 'Final 9-Day Mega Pack! Features 18 ESL listening & spelling Qs, 10 Chinese L8/L12 reading & rhetoric Qs, and 12 SVG chart/diagram Math, Science & Social Qs!'],
    [/^🔒破(\d+)案 (.+)$/, '🔒 $1 Cases · $2']
  ];

  // Longest-first phrase replacements for composite UI strings
  const PHRASE_MAP = [
    // Booster Pack P01-P04 Titles & Descriptions
    ['P04 聽力圖表強化包', 'P04 Listening & Charts Pack'],
    ['P03 素養實戰強化包', 'P03 Literacy Mastery Pack'],
    ['P02 實戰精準狙擊包', 'P02 Precision Sniper Pack'],
    ['P01 弱點狙擊包', 'P01 Weak-Spot Sniper Pack'],
    ['針對近期錯題量身打造，優先出零舊題！', 'Tailored to recent mistakes — serves brand-new questions first!'],
    ['翰林 4上', 'Hanlin G4A'],
    ['康軒 4上', 'KangHsuan G4A'],
    ['Phonics 3A (含聽力)', 'Phonics 3A (w/ Audio)'],
    ['第 7 ～ 12 課', 'Lessons 7–12'],
    ['第 6 ～ 10 單元', 'Units 6–10'],
    ['第 3 ～ 4 單元', 'Units 3–4'],
    ['🎒 裝備 ', '🎒 Gear '],
    ['距離下件隱藏限定裝', 'Next Detective Gear '],
    ['還差 ', ' needs '],
    ['🎯 再破', '🎯 Solve'],
    ['新題（剩 ', 'New Qs ('],
    [' 剩 ', ' left '],
    ['剩 ', ''],

    // All 5 Subject Unit Names
    ['第7課 松鼠先生的麵包', "L7 Mr. Squirrel's Bread"],
    ['第8課 平凡的大俠', 'L8 Ordinary Hero'],
    ['第9課 王子折箭', 'L9 Prince Breaking Arrows'],
    ['第10課 海中的熱帶雨林', 'L10 Ocean Rainforest'],
    ['第11課 美食島', 'L11 Food Island'],
    ['第12課 寧靜的音樂會', 'L12 Quiet Concert'],
    ['期末字形詞語與閱讀素養', 'Final Literacy & Reading'],
    ['第6單元 三角形', 'U6 Triangles'],
    ['第7單元 小數', 'U7 Decimals'],
    ['第8單元 整數四則計算', 'U8 Order of Operations'],
    ['第9單元 分數', 'U9 Fractions'],
    ['第10單元 統計圖', 'U10 Graphs & Charts'],
    ['第3單元 物質的變化（溫度、酸與鹼）', 'U3 Matter (Temp & Acids/Bases)'],
    ['第4單元 聲音與光', 'U4 Sound & Light'],
    ['第3單元 家鄉的信仰與老街生活', 'U3 Beliefs & Old Streets'],
    ['第4單元 家鄉的作息與節慶', 'U4 Routines & Festivals'],
    ['U3 物質的變化', 'U3 Matter & Heat'],
    ['U4 聲音與光', 'U4 Sound & Light'],
    ['第二次段考（期末）', 'Final Exam'],
    ['1/11 ESL 期末考', 'Jan 11 ESL Final'],
    ['字)', ' words)'],

    // Pet Ultimate Skill Names
    ['⭐ 滿分星爆斬', '⭐ 100-Pt Starburst Slash'],
    ['🐱 暖心療癒掌', '🐱 Cozy Healing Paw'],
    ['🐶 元氣旺旺衝鋒', '🐶 Shiba Pep Charge'],
    ['🐍 翠玉毒牙連擊', '🐍 Jade Fang Combo'],
    ['🐰 月光療癒跳斬', '🐰 Moonlight Heal Hop'],
    ['🦊 九尾熾炎爆', '🦊 Nine-Tail Flame Burst'],
    ['🦉 智慧星陣破防', '🦉 Wisdom Star Break'],
    ['🐉 七彩龍息破防', '🐉 Rainbow Dragon Breath'],
    ['🦋 幻彩鱗粉三連舞', '🦋 Prism Triple Flutter'],
    ['🦄 虹光聖角衝鋒', '🦄 Prism Horn Charge'],
    ['🌟 蒼穹翠玉三連斬', '🌟 Celestial Jade 3-Slash'],
    ['🐥 滿分金羽連擊', '🐥 Golden Feather Combo'],
    ['🐕 真相追蹤連咬', '🐕 Truth-Seeker Bite'],
    ['🐲 黑炎龍皇破滅彈', '🐲 Shadow Flame Nova'],

    // Daily Quests & Progress Suffixes
    ['📝 寫滿 20 題', '📝 20 Qs Today'],
    ['今日作答滿 20 題', 'Answer 20 Qs today'],
    ['💯 拿 1 次 100 分', '💯 Score 100 Once'],
    ['今日任一場(≥5題)拿 100 分', 'Score 100 on any 5+ Q quiz today'],
    ['🏆 20 題高分卷', '🏆 20-Q High Score'],
    ['今日單場 ≥20 題且 ≥85 分', 'Score ≥85% on a 20+ Q quiz today'],
    ['🔥 錯題畢業／40題', '🔥 2 Grad / 40 Qs'],
    ['今日錯題 2 畢業或滿 40 題', 'Graduate 2 mistakes or answer 40 Qs'],
    ['🌟 3 場 ≥90 分', '🌟 Three 90+ Runs'],
    ['今日完成 3 場 ≥90 分(≥5題)', 'Finish 3 quizzes (5+ Qs) with ≥90%'],
    ['🚀 60 題／完 4 項', '🚀 60 Qs / 4 Quests'],
    ['今日 60 題或達標 4 項任務', 'Answer 60 Qs or finish 4 daily quests'],
    ['🎁 每日盲盒裝', '🎁 Daily Box Gear'],
    ['場滿分', ' Perfect'],
    ['場20題', ' 20-Q'],
    ['場≥90', ' (≥90%)'],
    ['4項任務達標', '4 Quests Done'],
    ['錯題', 'Grad '],
    ['🧪藥水', '🧪Potion'],
    ['🍀糖果', '🍀Candy'],
    ['🛡️護符', '🛡️Charm'],
    ['💯 滿分小天才', '💯 Perfect Prodigy'],
    ['任一場 ≥5 題測驗拿到 100 分', 'Score 100 on any 5+ Q quiz'],
    ['🌟 20 題高分神手', '🌟 20-Q Ace'],
    ['單場 ≥20 題測驗考到 ≥90 分', 'Score ≥90% on a 20+ Q quiz'],
    ['💯💯 滿分三冠王', '💯💯 Triple 100 Crown'],
    ['累計拿到 3 次 ≥5 題 100 分', 'Score 100 three times (5+ Qs each)'],
    ['🔥 錯題終結者', '🔥 Mistake Slayer'],
    ['累計克服畢業 10 題錯題', 'Graduate 10 mistakes total'],

    // Battle Items
    ['必殺加倍藥水', 'Ult Boost Potion'],
    ['無敵守護符', 'Aegis Shield Charm'],
    ['幸運必暴糖果', 'Lucky Crit Candy'],
    ['下發必殺 ×1.5', 'Next Ult ×1.5'],
    ['減傷90%＋回血25%', '-90% DMG +25% HP'],
    ['2回合必暴擊', '2-Turn 100% Crit'],

    // 7 Bosses, Weaknesses & Titles
    ['🟢 粗心史萊姆王', '🟢 Careless Slime King'],
    ['跳題與看錯單位的化身', 'Avatar of skipped Qs & wrong units'],
    ['📐 等腰幾何巨龍', '📐 Isosceles Geo Dragon'],
    ['鎮守三角形與角度迷陣', 'Guardian of Triangles & Angles'],
    ['🧪 酸鹼實驗魔像', '🧪 Acid-Base Lab Golem'],
    ['紫高麗菜汁與石蕊試紙守護者', 'Keeper of Red Cabbage & Litmus'],
    ['🌀 素養迷宮幻影', '🌀 Literacy Maze Phantom'],
    ['跨科長文閱讀與圖表陷阱大師', 'Master of Passages & Chart Traps'],
    ['🐉 期末考終極黑龍王', '🐉 Final Exam Black Dragon'],
    ['五科總決戰・終極守護魔王', '5-Subject Ultimate Final Boss'],
    ['🌌 星界雙子試煉王', '🌌 Astral Twin Guardians'],
    ['星辰引力與幾何雙星的隱藏守護者', 'Secret Keepers of Twin Stars'],
    ['👑 滿分無雙創世神龍', '👑 Genesis 100-Pt Dragon'],
    ['凌駕五科之巔的終極創世聖龍', 'Supreme Dragon Above All 5 Subjects'],
    ['🦊 火狐／🦋 精靈蝶／🐥 金鳳凰（暴擊連擊 ×1.35）', '🦊 Fox / 🦋 Butterfly / 🐥 Phoenix (Crit ×1.35)'],
    ['🦉 貓頭鷹／🐉 飛龍／🐕 偵探犬（破防必殺 ×1.35）', '🦉 Owl / 🐉 Dragon / 🐕 Pup (DEF Break ×1.35)'],
    ['🐍 翡翠小靈蛇／🌟 聖域神龍蛇（劇毒 ×1.35）', '🐍 Jade Snake / 🌟 Celestial Serpent (Poison ×1.35)'],
    ['🐰 玉兔／🦄 獨角獸／🐥 金鳳凰（療癒護盾 ×1.35）', '🐰 Bunny / 🦄 Unicorn / 🐥 Phoenix (Heal/Shield ×1.35)'],
    ['🦉 貓頭鷹／🐉 飛龍／🐲 黑龍皇／🐕 偵探犬（破防增攻 ×1.35）', '🦉 Owl / 🐉 Dragon / 🐲 Shadow / 🐕 Pup (Break ×1.35)'],
    ['✨ 集滿 ≥2 組主題套裝共鳴（全傷害 ×1.25！）', '✨ Unlock ≥2 Themed Sets (All DMG ×1.25!)'],
    ['🛡️ 粗心剋星', '🛡️ Bug Buster'],
    ['📐 幾何馴龍師', '📐 Geo Tamer'],
    ['🧪 鍊金破魔者', '🧪 Lab Alchemist'],
    ['🌀 素養破局者', '🌀 Maze Breaker'],
    ['👑 期末考屠龍至尊', '👑 Dragon Slayer'],
    ['🌌 星界征服者', '🌌 Star Conqueror'],
    ['👑 滿分創世神話', '👑 Genesis Legend'],

    // Set Bonuses
    ['🌸 校園學霸組', '🌸 Campus Ace Set'],
    ['🕵️‍♀️ 科學神探組', '🕵️‍♀️ Science Sleuth Set'],
    ['🌌 星穹魔法組', '🌌 Starlight Mage Set'],
    ['🐚 夢幻海洋組', '🐚 Ocean Dream Set'],
    ['🐍 靈蛇櫻花組', '🐍 Jade Sakura Set'],

    // Level & Detective Ranks
    ['👑 創世五科無雙帝王', '👑 Genesis 5-Subject Emperor'],
    ['🌌 星界滿分神話', '🌌 Astral 100-Pt Myth'],
    ['🐉 蒼穹屠龍大賢者', '🐉 Sky Dragon Sage'],
    ['⚡ 雷霆五科宗師', '⚡ Thunder Grandmaster'],
    ['🌠 星穹解題導師', '🌠 Starlight Mentor'],
    ['👑 期末考無雙勇者王', '👑 Exam Hero King'],
    ['🌟 傳說滿分大賢者', '🌟 Mythic 100-Pt Sage'],
    ['💎 鑽石學霸導師', '💎 Diamond Scholar'],
    ['⚔️ 金冠解題騎士', '⚔️ Gold Crown Knight'],
    ['✨ 銀星魔法師', '✨ Silver Star Mage'],
    ['🛡️ 銅盾學徒', '🛡️ Bronze Apprentice'],
    ['🌱 見習小勇者', '🌱 Novice Hero'],
    ['🌌 傳說滿星大偵探', '🌌 Grand Star Detective'],
    ['👑 傳說科學名偵探', '👑 Master Science Detective'],
    ['🥇 金章科學神探', '🥇 Gold Science Detective'],
    ['🥈 銀章科學神探', '🥈 Silver Science Detective'],
    ['🕵️‍♀️ 見習科學偵探', '🕵️‍♀️ Junior Science Detective'],
    ['🔎 實習小偵探', '🔎 Rookie Detective'],

    // Shop & Prize Exclusive Item Names
    ['👑 創世滿分金龍聖鎧', '👑 Genesis Gold Dragon Armor'],
    ['🌌 蒼穹星神聖衣', '🌌 Celestial Star Robe'],
    ['🧣 幻影星紗斗篷', '🧣 Phantom Starlight Cloak'],
    ['🔥 錯題終結者披風', '🔥 Mistake Slayer Cape'],
    ['☁️ 雲朵棉花糖魔法衣', '☁️ Cloud Marshmallow Dress'],
    ['🕵️‍♀️ 科學偵探斗篷', '🕵️‍♀️ Science Detective Cloak'],
    ['🧜‍♀️ 海洋人魚禮服', '🧜‍♀️ Ocean Mermaid Gown'],
    ['傳說鳳凰戰袍', 'Phoenix Legend Robe'],
    ['🧪 小小科學家白袍', '🧪 Junior Scientist Coat'],
    ['彩虹星雲斗篷', 'Rainbow Nebula Cape'],
    ['黃金聖騎士甲', 'Golden Paladin Armor'],
    ['🌸 蝴蝶結水手服', '🌸 Ribbon Sailor Uniform'],
    ['粉紅櫻花洋裝', 'Pink Sakura Dress'],
    ['星空法師袍', 'Starry Mage Robe'],
    ['見習勇者服', 'Novice Hero Tunic'],
    ['👑 輝耀女武神冠', '👑 Radiant Valkyrie Crown'],
    ['🌟 星鑽滿分皇冠', '🌟 Starlight 100 Tiara'],
    ['⭐ 流星雙翼耳罩', '⭐ Shooting Star Earmuffs'],
    ['👑 果凍王冠', '👑 Jelly Slime Crown'],
    ['🍓 草莓奶油髮箍', '🍓 Strawberry Cream Band'],
    ['🎩 傳說神探帽', '🎩 Master Detective Hat'],
    ['🦋 精靈羽翼頭飾', '🦋 Fairy Wing Tiara'],
    ['守護天使光環', 'Guardian Angel Halo'],
    ['夢幻貓耳耳機', 'Cat-Ear Headphones'],
    ['閃亮小皇冠', 'Golden Mini Crown'],
    ['🎀 星空雙星髮夾', '🎀 Twin-Star Hairclips'],
    ['星月魔法帽', 'Star & Moon Wizard Hat'],
    ['🎨 畫家貝雷帽', '🎨 Artist Beret'],
    ['粉紅蝴蝶結', 'Pink Hair Ribbon'],
    ['俐落原髮型', 'Classic Hairstyle'],
    ['⚔️ 創世極光聖劍', '⚔️ Aurora Excalibur'],
    ['🧪 紫焰魔導燒瓶杖', '🧪 Alchemist Flask Staff'],
    ['📐 黃金量角星劍', '📐 Golden Protractor Blade'],
    ['🏆 滿分榮耀獎盃杖', '🏆 100-Pt Trophy Wand'],
    ['🍭 彩虹棒棒糖魔杖', '🍭 Rainbow Lollipop Wand'],
    ['🔍 神探放大鏡', '🔍 Sleuth Magnifier'],
    ['⚡ 雷霆光之雙刃', '⚡ Thunder Twin Blades'],
    ['傳說彩虹羽翼杖', 'Rainbow Wing Staff'],
    ['🔭 星空望遠鏡魔杖', '🔭 Star Telescope Wand'],
    ['黃金滿分聖盾', 'Golden 100 Shield'],
    ['雷電勇者光劍', 'Lightning Hero Saber'],
    ['水晶百科魔典', 'Crystal Grimoire'],
    ['星星魔法棒', 'Starlight Wand'],
    ['巨無霸鉛筆杖', 'Giant Pencil Staff'],
    ['🐲 黑龍皇小神龍', '🐲 Shadow Dragonet'],
    ['🐕 福爾摩斯偵探犬', '🐕 Holmes Sleuth Pup'],
    ['🐥 黃金滿分小鳳凰', '🐥 Golden Mini Phoenix'],
    ['🌟 聖域翡翠神龍蛇', '🌟 Celestial Jade Serpent'],
    ['🦄 彩虹獨角獸', '🦄 Rainbow Unicorn'],
    ['🦋 夢幻精靈蝶', '🦋 Fairy Prism Butterfly'],
    ['🐉 彩虹小飛龍', '🐉 Rainbow Sky Dragon'],
    ['🦉 貓頭鷹博士', '🦉 Professor Owl'],
    ['🦊 九尾火狐', '🦊 Nine-Tail Fire Fox'],
    ['🐰 月光玉兔', '🐰 Moonlight Bunny'],
    ['🐍 翡翠小靈蛇', '🐍 Jade Spirit Snake'],
    ['🐶 柴犬小隊長', '🐶 Shiba Captain'],
    ['🐱 奶油小貓', '🐱 Cream Kitty'],
    ['獨自探險', 'Solo Adventure'],
    ['🏆 黃金滿分榮耀殿堂', '🏆 Golden 100 Glory Hall'],
    ['🌌 雙子星河神殿', '🌌 Twin-Star Astral Temple'],
    ['🕵️‍♀️ 皇家科學偵探總部', '🕵️‍♀️ Royal Detective HQ'],
    ['🌈 彩虹奇蹟天空橋', '🌈 Rainbow Sky Bridge'],
    ['❄️ 極光魔法雪原', '❄️ Aurora Snowfield'],
    ['🐚 深海珊瑚宮殿', '🐚 Deep Coral Palace'],
    ['🌸 粉紅櫻花庭院', '🌸 Pink Sakura Garden'],
    ['🌃 星空魔法塔', '🌃 Starry Magic Tower'],
    ['🌿 陽光青草地', '🌿 Sunny Meadow'],

    // Home Hero Pet Label, Shop Meta, Detective Chrome & General Fragments
    ['🐾 快去商店挑神獸（有 🐍 翡翠小靈蛇）', '🐾 Visit Shop to adopt a pet (incl. 🐍 Jade Spirit Snake)'],
    ['🎯 再破 ', '🎯 Solve '],
    ['免費領限定裝備「', ' to unlock free gear "'],
    ['」！（入門案 1 券・進階懸案 2 券含假線索・傳說密室 3 券兩段連環推理！）', '"! (Starter 1 Tix · Adv 2 Tix · Legendary 3 Tix 2-Stage)'],
    ['傳說密室', 'Legendary'],
    ['進階懸案', 'Advanced'],
    ['課內神探', 'Classic'],
    ['生活奇案', 'Everyday'],
    ['衣櫃收藏加成', 'Closet Collection Bonus'],
    ['自由穿搭不掉戰力', 'Free Transmog (Full Power)'],
    ['主題套裝共鳴', 'Themed Set Bonuses'],
    ['每多收 1 件永久', 'Each item owned grants'],
    ['目前已加成', 'Active bonus'],
    ['外觀隨心搭，系統自動套用衣櫃最強數值！（神獸穿搭決定攜帶必殺技）', 'Wear any look — your strongest owned stats apply automatically! (Equipped pet sets your Ultimate skill)'],
    ['每日寶箱盲盒限定', 'Daily Blind Box Exclusive'],
    ['累計克服 10 題錯題獎品', 'Graduate 10 Mistakes Prize'],
    ['擊敗 Boss #1 首殺掉落', 'Boss #1 First-Clear Drop'],
    ['擊敗 Boss #2 首殺掉落', 'Boss #2 First-Clear Drop'],
    ['擊敗 Boss #3 首殺掉落', 'Boss #3 First-Clear Drop'],
    ['擊敗 Boss #4 首殺掉落', 'Boss #4 First-Clear Drop'],
    ['擊敗 Boss #5 首殺掉落', 'Boss #5 First-Clear Drop'],
    ['擊敗 Boss #6 首殺掉落', 'Boss #6 First-Clear Drop'],
    ['擊敗 Boss #7 終極首殺掉落', 'Boss #7 Final First-Clear Drop'],
    ['任一場 ≥5 題拿 100 分獎品', 'Score 100 (5+ Qs) Prize'],
    ['單場 ≥20 題達 ≥90 分獎品', '20+ Qs ≥90% Prize'],
    ['累計 3 次 100 分獎品', '3× Perfect 100 Prize'],
    ['偵探所破滿 16 案免費解鎖', 'Solve 16 Cases Free'],
    ['偵探所全破 20 案終極解鎖', 'Solve All 20 Cases'],
    ['偵探所破滿', 'Solve '],
    ['案免費解鎖', ' Cases Free'],
    ['戰鬥道具：', 'Battle Items: '],
    ['打王神道具', 'Boss Battle Item'],
    ['🎁首殺必掉', '🎁 First-Clear Drop: '],
    ['首殺必掉！', 'First-Clear Guaranteed Drop!'],
    ['首殺稱號', 'First-Clear Title: '],
    ['🎯 弱點剋制：', '🎯 Weakness: '],
    ['無（新手暖身關）', 'None (Starter Warm-up)'],
    ['獎品：', 'Rewards: '],
    ['條件：', 'Goal: '],
    ['進度：', 'Progress: '],
    ['點領 ', 'Claim '],
    ['已領 ', 'Claimed '],
    ['🧩 套裝：', '🧩 Set: '],
    ['✨ 必殺：', '✨ Ult: '],
    ['伴行：', 'Pet: '],
    ['戰力', 'Power'],
    ['魔王', 'Boss'],
    ['破案', 'Cases'],
    ['收藏', 'Gear'],
    ['討伐券', 'Boss Tix'],
    ['破案券', 'Case Tix'],
    ['金幣', 'Coins'],
    ['戰利品：', 'Loot: '],
    ['💡 今日建議：', '💡 Advice Today: '],
    ['🎯 立刻攻克最弱科', '🎯 Drill Weakest'],
    ['待畢業錯題', 'Active Mistakes'],
    ['⏰ 今日到期必驗證（獨立答對 1 次變形題就拿 ★★★ 畢業！）', '⏰ Due Today (Pass 1 variant solo to earn ★★★!)'],
    ['🔥 待攻克錯題（依答錯次數排序）', '🔥 Active Mistakes (Most missed first)'],
    ['🌱 剛練過・待跨日或 8 小時後再驗證（防短期記憶假懂）', '🌱 Cooldown · Verify tomorrow or in 8h'],
    ['⏰ 今日到期！獨立對 1 次畢業', '⏰ Due! 1 solo pass to graduate'],
    ['🌱 剛練過・明日再驗證', '🌱 Cooldown · Verify tomorrow'],
    ['🔥 待攻克', '🔥 To Fix'],
    ['已畢業', 'Graduated'],
    ['未練習', 'Unseen'],
    ['未練', 'New'],
    ['(新', '(New '],
    ['新關卡', 'New Pack'],
    ['雲端熱推', 'Cloud Hot'],
    ['範圍：', 'Scope: '],
    ['即時練習', 'Practice'],
    ['擬真期末大考', 'Full Final Mock'],
    ['速戰模擬考', 'Quick Mock'],
    ['動態變形題特訓', 'Dynamic Variants'],
    ['素養魔王專攻', 'Literacy Boss Drill'],
    ['黃金衝刺卷', 'Golden Sprint'],
    ['今晚 15 分鐘複習處方箋', "Tonight's 15-Min Rx"],
    ['錯題延伸變形特訓', 'Extended Mistake Variants'],
    ['錯題防背答案變形重考', 'Anti-Memorize Mistake Quiz'],
    ['錯題原題重考', 'Original Mistake Retry'],
    ['（新題優先）', ' (Unseen First)'],
    ['（零舊題優先）', ' (All New First)'],
    ['（含聽力）', ' (w/ Audio)'],
    ['（雙倍討伐券）', ' (2× Boss Tix)'],
    ['第一步：點擊採集現場', 'Step 1: Inspect'],
    ['張證物', ' clues'],
    ['，小心假證詞！', ' — watch for false clues!'],
    ['目前 ', 'Found '],
    ['第二步：', 'Step 2: '],
    ['提出你的科學推理！', 'Pick your scientific deduction!'],
    ['先點開上方', 'Inspect all'],
    ['張證物卡即可解鎖選項', ' clue cards above to unlock choices'],
    ['兩段式推理', '2-Stage Case'],
    ['免費限定大獎', 'Free Exclusive Prize'],
    ['恭喜解鎖', 'Unlocked '],
    ['恭喜抱回', 'You won '],
    ['恭喜抽中限定裝', 'You unboxed '],
    ['能量', 'Energy'],
    ['中毒', 'Poison'],
    ['破防', 'Break'],
    ['大招', 'Ult'],
    ['題', ' Qs'],
    ['張', ''],
    ['件', ''],
    ['國語', 'Chinese'],
    ['數學', 'Math'],
    ['自然', 'Science'],
    ['社會', 'Social'],
    ['英文', 'English'],
    ['翰林', 'Hanlin'],
    ['康軒', 'KangHsuan'],
    ['全五科', 'All 5 Subjects']
  ];

  PHRASE_MAP.sort((a, b) => b[0].length - a[0].length);

  const ATTR_EXACT = {
    '切換字體大小': 'Cycle Font Size',
    '護眼米黃模式': 'Eye-Care Mode',
    '音效開關': 'Toggle Sound',
    '雲端同步／一鍵上傳': 'Cloud Sync / Upload',
    '冒險者換裝與小神獸商店': 'Hero Gear & Pet Shop',
    '🕵️‍♀️ 科學偵探事務所（破案拿徽章與隱藏裝備）': 'Science Detective Agency (Incl. EN Demo Case #01)',
    '⚔️ 魔王討伐競技場（限券進場・裝備神獸實戰！）': 'Boss Battle Arena (Ticket-gated tactical fights)',
    '🎁 滿分懸賞獎品牆（22 件商店買不到的免費限定裝備與道具！）': 'Mega Prize Hall (22 Free Exclusive Prizes & Items!)',
    '一鍵開啟專心考試模式（隱藏娛樂入口，解除需輸入家庭通關碼）': 'Focus Exam Mode (hides RPG; PIN needed to unlock)',
    '點我換衣服或領養神獸': 'Tap to dress up or adopt pets',
    '切換朗讀語速': 'Toggle Reading Speed',
    '顯示或隱藏計時器': 'Show / Hide Timer',
    '關閉': 'Close',
    '例如 9aeae9a9...': 'e.g. 9aeae9a9...',
    '貼上 ghp_... 或 github_pat_...': 'Paste ghp_... or github_pat_...',
    '若要合併另一台裝置傳來的進度，請貼在這裡再按下方按鈕…': 'Paste progress JSON from another device here, then tap Paste & Safe-Merge...'
  };

  function translateString(raw) {
    if (!raw || typeof raw !== 'string') return raw;
    const trimmed = raw.trim();
    if (!trimmed) return raw;
    const idx = raw.indexOf(trimmed);
    const lead = raw.slice(0, idx);
    const trail = raw.slice(idx + trimmed.length);

    if (Object.prototype.hasOwnProperty.call(EXACT_MAP, trimmed)) {
      return lead + EXACT_MAP[trimmed] + trail;
    }
    if (!CJK_RE.test(trimmed)) return raw;

    for (let i = 0; i < PATTERN_RULES.length; i++) {
      const rule = PATTERN_RULES[i];
      if (rule[0].test(trimmed)) {
        const replaced = trimmed.replace(rule[0], rule[1]);
        return lead + applyPhrases(replaced) + trail;
      }
    }
    return lead + applyPhrases(trimmed) + trail;
  }

  function applyPhrases(str) {
    if (!CJK_RE.test(str)) return str;
    let out = str;
    for (let i = 0; i < PHRASE_MAP.length; i++) {
      const pair = PHRASE_MAP[i];
      if (out.indexOf(pair[0]) !== -1) {
        out = out.split(pair[0]).join(pair[1]);
        if (!CJK_RE.test(out)) break;
      }
    }
    out = out
      .replace(/（/g, ' (').replace(/）/g, ')')
      .replace(/【/g, '[').replace(/】/g, ']')
      .replace(/：/g, ': ')
      .replace(/，/g, ', ')
      .replace(/＋/g, ' + ')
      .replace(/\s{2,}/g, ' ')
      .replace(/\(\s+/g, '(')
      .replace(/\s+\)/g, ')');
    return out;
  }

  function translateAttr(raw) {
    if (!raw || typeof raw !== 'string') return raw;
    if (Object.prototype.hasOwnProperty.call(ATTR_EXACT, raw)) return ATTR_EXACT[raw];
    if (!CJK_RE.test(raw)) return raw;
    return translateString(raw);
  }

  // Allow Case #01 (the full English Demo Case!) to translate inside #detective-play-view & #detective-list-view
  function isCase01ActiveInPlayView() {
    const pv = document.getElementById('detective-play-view');
    if (!pv || pv.classList.contains('hidden')) return false;
    return pv.textContent.indexOf('CASE #01') !== -1;
  }

  function isProtectedElement(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'NOSCRIPT') return true;
    if (el.id === 'btn-lang' || el.id === 'btn-en-demo-case') return true;

    // Core exam question, answer, explanation, printable worksheet & cheat-sheet zones stay Traditional Chinese!
    if (el.closest(
      '#q-prompt, #q-passage, #q-answer-area, #q-feedback-answer, #q-feedback-explain, ' +
      '#q-hint-box, #q-source, #q-concept-badge, #print-worksheet, #cram-list, #btn-lang, #btn-en-demo-case, svg'
    )) {
      return true;
    }

    if (el.closest('#sum-review-list') && !el.closest('.reason-btns')) {
      return true;
    }

    if (el.closest('#mistakes-list .review-item')) {
      if (el.closest('button') || el.matches('.pill-due, .pill-cool, .pill-hard, .pill-unit, .pill-variant')) {
        return false;
      }
      return true;
    }

    // In Science Detective Play View: Case #01 is translated in full as our EN Demo Case; cases #02-#20 stay Chinese!
    if (el.closest('#detective-play-view')) {
      if (isCase01ActiveInPlayView()) return false;
      if (el.closest(
        '.det-play-title, .det-story-box, .det-clue-card.is-open .det-clue-body, ' +
        '.det-question-text, .det-opt-btn, .det-science-note, .det-hint-box, ' +
        '.det-solved-title, .det-stage-pass, .det-badge-chip'
      )) {
        return true;
      }
      const head = el.closest('.det-clue-head');
      if (head && !el.closest('.det-clue-state')) return true;
    }

    // In Detective Case Grid: allow Case #01 title to translate, protect Cases #02-#20 titles & badge names
    if (el.closest('#detective-list-view .det-case-title, #detective-list-view .det-badge-chip')) {
      const txt = el.textContent || '';
      if (txt.indexOf('消失的巧克力皇冠') !== -1 || txt.indexOf('溫度鑑識徽章') !== -1) return false;
      return true;
    }

    if (el.closest('#sr-slow-list')) return true;
    if (el.closest('#stats-weak-concepts .review-item') && !el.closest('button')) return true;

    return false;
  }

  function applyToNode(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      const parent = root.parentElement;
      if (!parent || isProtectedElement(parent)) return;
      const cur = root.nodeValue;
      if (!cur || !CJK_RE.test(cur)) return;
      origTextMap.set(root, cur);
      const next = translateString(cur);
      if (next !== cur) root.nodeValue = next;
      return;
    }
    if (root.nodeType !== 1 || isProtectedElement(root)) return;

    ['placeholder', 'title', 'aria-label'].forEach((attr) => {
      if (!root.hasAttribute(attr)) return;
      const val = root.getAttribute(attr);
      if (!val || !CJK_RE.test(val)) return;
      let saved = origAttrMap.get(root);
      if (!saved) { saved = {}; origAttrMap.set(root, saved); }
      saved[attr] = val;
      const next = translateAttr(val);
      if (next !== val) root.setAttribute(attr, next);
    });

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.nodeType === 3) {
        const parent = node.parentElement;
        if (parent && !isProtectedElement(parent)) {
          const cur = node.nodeValue;
          if (cur && CJK_RE.test(cur)) {
            origTextMap.set(node, cur);
            const next = translateString(cur);
            if (next !== cur) node.nodeValue = next;
          }
        }
      } else if (node.nodeType === 1 && !isProtectedElement(node)) {
        ['placeholder', 'title', 'aria-label'].forEach((attr) => {
          if (!node.hasAttribute(attr)) return;
          const val = node.getAttribute(attr);
          if (!val || !CJK_RE.test(val)) return;
          let saved = origAttrMap.get(node);
          if (!saved) { saved = {}; origAttrMap.set(node, saved); }
          saved[attr] = val;
          const next = translateAttr(val);
          if (next !== val) node.setAttribute(attr, next);
        });
      }
      node = walker.nextNode();
    }
  }

  function restoreNode(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.nodeType === 3) {
        if (origTextMap.has(node)) {
          const orig = origTextMap.get(node);
          if (node.nodeValue !== orig) node.nodeValue = orig;
        }
      } else if (node.nodeType === 1) {
        const saved = origAttrMap.get(node);
        if (saved) {
          Object.keys(saved).forEach((attr) => node.setAttribute(attr, saved[attr]));
        }
      }
      node = walker.nextNode();
    }
  }

  // Inject a 1-tap "🔎 Try EN Demo Case (#01)" shortcut inside the Home Hero card ONLY when in EN mode!
  function syncEnDemoShortcut() {
    const existing = document.getElementById('btn-en-demo-case');
    if (currentLang !== 'en') {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;
    const actions = document.querySelector('#rpg-hero-card .rpg-hero-actions');
    if (!actions) return;
    const btn = document.createElement('button');
    btn.id = 'btn-en-demo-case';
    btn.type = 'button';
    btn.className = 'btn btn-outline btn-sm';
    btn.style.borderColor = '#2563EB';
    btn.style.color = '#1D4ED8';
    btn.textContent = '🌐 EN Demo: Case #01';
    btn.title = 'Open Science Detective Case #01 in full English!';
    btn.onclick = () => {
      if (window.LucyRPG) {
        window.LucyRPG.openDetective('case-01');
        apply();
      }
    };
    actions.appendChild(btn);
  }

  function startObserver() {
    if (observer || !document.body || typeof MutationObserver === 'undefined') return;
    observer = new MutationObserver((mutations) => {
      if (isApplying || currentLang !== 'en') return;
      isApplying = true;
      try {
        mutations.forEach((m) => {
          if (m.type === 'characterData') applyToNode(m.target);
          else if (m.type === 'childList') m.addedNodes.forEach((n) => applyToNode(n));
        });
      } finally {
        isApplying = false;
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function stopObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function updateToggleButton() {
    const btn = document.getElementById('btn-lang');
    if (!btn) return;
    if (currentLang === 'en') {
      btn.textContent = '🌐 中文';
      btn.classList.add('is-en');
      btn.title = '切換回繁體中文介面';
    } else {
      btn.textContent = '🌐 EN';
      btn.classList.remove('is-en');
      btn.title = 'Switch UI to English (+ EN Demo Case #01)';
    }
  }

  function apply() {
    if (!origDocTitle) origDocTitle = document.title;
    isApplying = true;
    try {
      if (currentLang === 'en') {
        document.documentElement.lang = 'en';
        document.title = 'Lucy Grade 4 Final Exam Helper v6.1';
        applyToNode(document.body);
      } else {
        document.documentElement.lang = 'zh-Hant';
        if (origDocTitle) document.title = origDocTitle;
        restoreNode(document.body);
      }
      syncEnDemoShortcut();
      updateToggleButton();
    } finally {
      isApplying = false;
    }
    if (currentLang === 'en') startObserver();
    else stopObserver();
  }

  function setLang(lang) {
    const next = lang === 'en' ? 'en' : 'zh';
    currentLang = next;
    try { localStorage.setItem(LANG_STORAGE_KEY, next); } catch (_) {}
    apply();
    return currentLang;
  }

  function toggle() {
    return setLang(currentLang === 'en' ? 'zh' : 'en');
  }

  function getLang() {
    return currentLang;
  }

  function init() {
    origDocTitle = document.title;
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') currentLang = saved;
    } catch (_) {}
    apply();
  }

  window.I18n = {
    init,
    toggle,
    setLang,
    getLang,
    apply,
    translateString
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
