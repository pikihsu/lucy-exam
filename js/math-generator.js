/**
 * 康軒 4上數學（第6～10單元）進階動態隨機變形題生成器（v3.0 — 21 大核心題型）
 * v3.0 全面修復：清除所有 placeholder/prompt 洩題、修復小數 .0 尾數、防等值干擾選項、防全等長條圖與頂點語意修正
 */
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }
  function trimDec(num) {
    return Number(num).toFixed(2).replace(/\.?0+$/, '');
  }

  // 1. U6 全等三角形對應角與對應邊
  function genU6Congruent() {
    const cases = [
      { a: 60, b: 30, c: 90, ab: 6, ac: 3 },
      { a: 60, b: 30, c: 90, ab: 8, ac: 4 },
      { a: 55, b: 35, c: 90, ab: 10, ac: 6 },
      { a: 50, b: 40, c: 90, ab: 12, ac: 7 }
    ];
    const cfg = pick(cases);
    const askAngle = Math.random() < 0.5;
    const svg = `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
      <polygon points="35,125 160,125 160,40" fill="#DBEAFE" stroke="#1E40AF" stroke-width="2.5"/>
      <rect x="148" y="113" width="12" height="12" fill="none" stroke="#1E40AF" stroke-width="1.8"/>
      <text x="163" y="34" font-size="15" font-weight="bold" fill="#1E3A8A">A</text>
      <text x="18" y="132" font-size="15" font-weight="bold" fill="#1E3A8A">B</text>
      <text x="164" y="138" font-size="15" font-weight="bold" fill="#1E3A8A">C</text>
      <text x="115" y="106" font-size="15" font-weight="bold" fill="#1D4ED8">甲</text>
      <polygon points="220,40 220,125 345,125" fill="#FEF3C7" stroke="#B45309" stroke-width="2.5"/>
      <rect x="220" y="113" width="12" height="12" fill="none" stroke="#B45309" stroke-width="1.8"/>
      <text x="208" y="34" font-size="15" font-weight="bold" fill="#92400E">D</text>
      <text x="206" y="138" font-size="15" font-weight="bold" fill="#92400E">E</text>
      <text x="350" y="132" font-size="15" font-weight="bold" fill="#92400E">F</text>
      <text x="245" y="106" font-size="15" font-weight="bold" fill="#B45309">乙</text>
    </svg>`;
    if (askAngle) {
      return {
        id: uid('dyn-u6c'), unit: 'U6', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
        concept: '全等三角形對應角（動態變形）', conceptGroup: 'math-u6-congruent', mathGeneratorKey: 'u6-congruent',
        source: '🎲 動態隨機變形題', isDynamic: true, svg,
        prompt: `甲圖和乙圖是全等三角形，頂點 A 對應 D、B 對應 F、C 對應 E，且 ∠C＝∠E＝90°。已知 ∠A＝${cfg.a}°，請問乙圖中「∠F」是幾度？（只需填數字）`,
        placeholder: '輸入度數', answer: [String(cfg.b)],
        explanation: `在甲圖中，∠B＝180°－90°－${cfg.a}°＝${cfg.b}°。因為全等且 ∠F 對應 ∠B，所以 ∠F＝${cfg.b}°！`
      };
    }
    const perimAdd = cfg.ab + cfg.ac;
    return {
      id: uid('dyn-u6c'), unit: 'U6', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '全等三角形對應邊（動態變形）', conceptGroup: 'math-u6-congruent', mathGeneratorKey: 'u6-congruent',
      source: '🎲 動態隨機變形題', isDynamic: true, svg,
      prompt: `甲圖和乙圖是全等三角形，邊 AB 對應 DF、邊 AC 對應 DE。已知邊 AB＝${cfg.ab} 公分、邊 AC＝${cfg.ac} 公分，請問乙圖中「邊 DF ＋ 邊 DE」共是多少公分？（只需填數字）`,
      placeholder: '輸入公分數', answer: [String(perimAdd)],
      explanation: `DF＝AB＝${cfg.ab} 公分，DE＝AC＝${cfg.ac} 公分，合計 ${cfg.ab}＋${cfg.ac}＝${perimAdd} 公分。`
    };
  }

  // 2. U6 已知兩角判斷三角形類型
  function genU6TriangleType() {
    const mode = pick(['obtuse', 'right', 'acute']);
    let a, b, c, ansIdx, typeName;
    if (mode === 'obtuse') {
      a = randInt(22, 42); b = randInt(24, 42); c = 180 - a - b; ansIdx = 2; typeName = '鈍角三角形';
    } else if (mode === 'right') {
      a = randInt(25, 65); b = 90 - a; c = 90; ansIdx = 1; typeName = '直角三角形';
    } else {
      a = randInt(52, 68); b = randInt(52, 68); c = 180 - a - b; ansIdx = 0; typeName = '銳角三角形';
    }
    return {
      id: uid('dyn-u6t'), unit: 'U6', difficulty: 'medium', type: 'single',
      concept: '依內角判斷三角形（動態變形）', conceptGroup: 'math-u6-types', mathGeneratorKey: 'u6-triangle-type',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `一個三角形中，已知其中兩個角分別是 ${a}° 和 ${b}°，請問這是哪一種三角形？`,
      options: ['銳角三角形', '直角三角形', '鈍角三角形', '無法判斷'], answer: ansIdx,
      explanation: `第三個角＝180°－${a}°－${b}°＝${c}°，最大角為 ${Math.max(a, b, c)}°，所以是「${typeName}」。`
    };
  }

  // 3. U6 等腰三角形底角↔頂角換算
  function genU6IsoscelesAngle() {
    const askVertex = Math.random() < 0.5;
    if (askVertex) {
      const base = randInt(32, 75);
      const vertex = 180 - base * 2;
      return {
        id: uid('dyn-u6ia'), unit: 'U6', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
        concept: '等腰三角形求頂角（動態變形）', conceptGroup: 'math-u6-isosceles', mathGeneratorKey: 'u6-isosceles-angle',
        source: '🎲 動態隨機變形題', isDynamic: true,
        prompt: `一個等腰三角形的「底角」是 ${base}°，請問它的「頂角」是幾度？（只需填數字）`,
        placeholder: '輸入度數', answer: [String(vertex)],
        explanation: `兩個底角都是 ${base}°，頂角＝180°－${base}°×2＝${vertex}°。`
      };
    }
    const base = randInt(35, 76);
    const vertex = 180 - base * 2;
    return {
      id: uid('dyn-u6ia'), unit: 'U6', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '等腰三角形求底角（動態變形）', conceptGroup: 'math-u6-isosceles', mathGeneratorKey: 'u6-isosceles-angle',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `一個等腰三角形的「頂角」是 ${vertex}°，請問它的一個「底角」是幾度？（只需填數字）`,
      placeholder: '輸入度數', answer: [String(base)],
      explanation: `兩個底角相等：(180°－${vertex}°) ÷ 2 ＝ ${180 - vertex}° ÷ 2 ＝ ${base}°！`
    };
  }

  // 4. U6 等腰三角形周長倍數題
  function genU6IsoscelesPerim() {
    const base = randInt(8, 22);
    const mult = pick([2, 3, 4]);
    const leg = base * mult;
    const perim = leg * 2 + base;
    return {
      id: uid('dyn-u6ip'), unit: 'U6', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '等腰三角形周長倍數（動態變形）', conceptGroup: 'math-u6-isosceles', mathGeneratorKey: 'u6-isosceles-perim',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `一個等腰三角形的一邊腰長是底邊長的 ${mult} 倍。已知一邊腰長是 ${leg} 公分，請問這個三角形的「周長」是多少公分？（只需填數字）`,
      placeholder: '輸入周長', answer: [String(perim)],
      explanation: `底邊長＝${leg} ÷ ${mult} ＝ ${base} 公分；周長＝兩條腰＋底邊＝${leg}＋${leg}＋${base}＝${perim} 公分！`
    };
  }

  // 5. U7 公尺公分二位小數換算陷阱（已修 placeholder 洩題）
  function genU7DecimalUnit() {
    const m = randInt(3, 19);
    const cm = randInt(1, 9);
    const ans = `${m}.0${cm}`;
    return {
      id: uid('dyn-u7u'), unit: 'U7', difficulty: 'hard', type: 'fill', inputMode: 'decimal',
      concept: '公尺公分換算二位小數（動態變形）', conceptGroup: 'math-u7-unit-decimal', mathGeneratorKey: 'u7-decimal-unit',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `請用小數表示：\n「${m} 公尺 ${cm} 公分」＝（　　）公尺（小心 0 的位置！只需填數字）`,
      placeholder: '請輸入小數（例如：5.03）', answer: [ans],
      explanation: `${cm} 公分＝0.0${cm} 公尺，故為 ${ans} 公尺（不是 ${m}.${cm} 喔！）。`
    };
  }

  // 6. U7 小數位值進位組合（已修 .0 尾數）
  function genU7DecimalCompose() {
    const ones = randInt(2, 12);
    const tenths = randInt(2, 7);
    const hunds = randInt(12, 38);
    const total = (ones * 100 + tenths * 10 + hunds) / 100;
    const ans = trimDec(total);
    return {
      id: uid('dyn-u7co'), unit: 'U7', difficulty: 'hard', type: 'fill', inputMode: 'decimal',
      concept: '小數位值進位組合（動態變形）', conceptGroup: 'math-u7-compose', mathGeneratorKey: 'u7-decimal-compose',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `「${ones} 個 1、${tenths} 個 0.1 和 ${hunds} 個 0.01」合起來是多少？（小心進位！）`,
      placeholder: '輸入小數', answer: [ans, total.toFixed(2)],
      explanation: `${ones} ＋ 0.${tenths} ＋ ${(hunds / 100).toFixed(2)} ＝ ${ans}！`
    };
  }

  // 7. U7 小數補0退位減法
  function genU7DecimalSub() {
    const aInt = randInt(6, 25);
    const useWhole = Math.random() < 0.4;
    const aTenth = useWhole ? 0 : randInt(1, 5);
    const bInt = randInt(2, aInt - 2);
    const bTenth = randInt(aTenth + 1, 9);
    const bHund = randInt(2, 9);
    const aVal = aInt * 100 + aTenth * 10;
    const bVal = bInt * 100 + bTenth * 10 + bHund;
    const diff = trimDec((aVal - bVal) / 100);
    const aStr = useWhole ? String(aInt) : `${aInt}.${aTenth}`;
    const bStr = `${bInt}.${bTenth}${bHund}`;
    return {
      id: uid('dyn-u7s'), unit: 'U7', difficulty: 'hard', type: 'fill', inputMode: 'decimal',
      concept: '小數補0退位減法（動態變形）', conceptGroup: 'math-u7-decimal-calc', mathGeneratorKey: 'u7-decimal-sub',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `算算看（小心補 0 與退位）：\n${aStr} － ${bStr} ＝（　　）`,
      placeholder: '輸入小數', answer: [diff],
      explanation: `把 ${aStr} 補 0 寫成 ${(aVal / 100).toFixed(2)} 再減 ${bStr}，得 ${diff}。`
    };
  }

  // 8. U7 小數比較反敘述連鎖應用（已修 .0 尾數）
  function genU7DecimalCompareChain() {
    const blackHund = randInt(815, 1685);
    const d1Tenth = randInt(21, 68) * 10;
    const d2Hund = randInt(25, 95);
    const redHund = blackHund + d1Tenth + d2Hund;
    const blackStr = (blackHund / 100).toFixed(2);
    const d1Str = (d1Tenth / 100).toFixed(1);
    const d2Str = (d2Hund / 100).toFixed(2);
    const ans = trimDec(redHund / 100);
    const midStr = trimDec((blackHund + d1Tenth) / 100);
    return {
      id: uid('dyn-u7cc'), unit: 'U7', difficulty: 'hard', type: 'fill', inputMode: 'decimal',
      concept: '小數反敘述連鎖比較（動態變形）', conceptGroup: 'math-u7-decimal-word', mathGeneratorKey: 'u7-decimal-compare-chain',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `黑繩長 ${blackStr} 公尺，黑繩比白繩「短」${d1Str} 公尺，白繩又比紅繩「短」${d2Str} 公尺。請問「紅繩」長幾公尺？（只需填數字）`,
      placeholder: '輸入公尺數', answer: [ans, (redHund / 100).toFixed(2)],
      explanation: `黑比白短 → 白＝${blackStr}＋${d1Str}＝${midStr}；白比紅短 → 紅＝${midStr}＋${d2Str}＝${ans} 公尺！`
    };
  }

  // 9. U7 小數空格 □ 最大數字陷阱
  function genU7DecimalBlank() {
    const whole = randInt(12, 65);
    const tenth = randInt(3, 8);
    const leftHund = randInt(1, 5);
    const rightHund = randInt(leftHund + 1, 9);
    const maxDigit = tenth - 1;
    const opts = [maxDigit - 1, maxDigit, tenth, tenth + 1].map(String);
    return {
      id: uid('dyn-u7bl'), unit: 'U7', difficulty: 'hard', type: 'single',
      concept: '小數空格最大數字（動態變形）', conceptGroup: 'math-u7-blank-compare', mathGeneratorKey: 'u7-decimal-blank',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `如果「${whole}.${tenth}${leftHund} ＞ ${whole}.□${rightHund}」，且 □ 只能填入 0～9 的數字，請問 □ 裡「最大」可以填多少？`,
      options: opts, answer: 1,
      explanation: `若 □ 填 ${tenth}，右邊變成 ${whole}.${tenth}${rightHund}，因為百分位 ${leftHund} ＜ ${rightHund}，左邊反而比較小！所以 □ 最大只能填 ${maxDigit}！`
    };
  }

  // 10. U7 小數步道減法（已修 .0 尾數）
  function genU7DecimalWord() {
    const name = pick(['太平山步道', '合歡山步道', '阿里山巨木步道', '溪頭森林步道']);
    const total = randInt(42, 96) / 10;
    const walkedHund = randInt(125, Math.round(total * 100) - 85);
    const walked = (walkedHund / 100).toFixed(2);
    const diffVal = (Math.round(total * 100) - walkedHund) / 100;
    const left = trimDec(diffVal);
    return {
      id: uid('dyn-u7w'), unit: 'U7', difficulty: 'hard', type: 'fill', inputMode: 'decimal',
      concept: '小數減法生活應用（動態變形）', conceptGroup: 'math-u7-decimal-word', mathGeneratorKey: 'u7-decimal-word',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `${name}全長 ${total.toFixed(1)} 公里，姐姐已經走了 ${walked} 公里，還要再走幾公里才到終點？（只需填數字）`,
      placeholder: '輸入公里數', answer: [left, diffVal.toFixed(2)],
      explanation: `${total.toFixed(2)} － ${walked} ＝ ${left}（公里）。`
    };
  }

  // 11. U8 整數四則計算（含括號在除數陷阱）
  function genU8OrderOps() {
    const variant = pick(['addDiv', 'divParen', 'parenMul']);
    if (variant === 'addDiv') {
      const d = randInt(11, 18), q = randInt(12, 28), base = randInt(120, 420);
      return {
        id: uid('dyn-u8o'), unit: 'U8', difficulty: 'medium', type: 'fill', inputMode: 'numeric',
        concept: '先除後加四則運算（動態變形）', conceptGroup: 'math-u8-calc', mathGeneratorKey: 'u8-order-ops',
        source: '🎲 動態隨機變形題', isDynamic: true,
        prompt: `算算看（先乘除後加減）：\n${base} ＋ ${d * q} ÷ ${d} ＝（　　）`,
        placeholder: '輸入整數', answer: [String(base + q)],
        explanation: `先算 ${d * q} ÷ ${d} ＝ ${q}，再算 ${base} ＋ ${q} ＝ ${base + q}。`
      };
    }
    if (variant === 'divParen') {
      const k = randInt(2, 5), inner = randInt(3, 8);
      const divisor = inner * k;
      const ans = randInt(40, 180);
      const dividend = ans * inner;
      return {
        id: uid('dyn-u8o'), unit: 'U8', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
        concept: '括號在除數的運算（動態變形）', conceptGroup: 'math-u8-calc', mathGeneratorKey: 'u8-order-ops',
        source: '🎲 動態隨機變形題', isDynamic: true,
        prompt: `算算看（小心括號要先算）：\n${dividend} ÷ (${divisor} ÷ ${k}) ＝（　　）`,
        placeholder: '輸入整數', answer: [String(ans)],
        explanation: `先算括號內 ${divisor} ÷ ${k} ＝ ${inner}，再算 ${dividend} ÷ ${inner} ＝ ${ans}！`
      };
    }
    const a = randInt(450, 890), b = randInt(120, 340), mult = randInt(4, 9);
    return {
      id: uid('dyn-u8o'), unit: 'U8', difficulty: 'medium', type: 'fill', inputMode: 'numeric',
      concept: '有括號的四則運算（動態變形）', conceptGroup: 'math-u8-calc', mathGeneratorKey: 'u8-order-ops',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `算算看：\n(${a} － ${b}) × ${mult} ＝（　　）`,
      placeholder: '輸入整數', answer: [String((a - b) * mult)],
      explanation: `先算括號內 ${a} － ${b} ＝ ${a - b}，再乘 ${mult} 得 ${(a - b) * mult}。`
    };
  }

  // 12. U8 連減／連除括號等價規則（確保 b !== c 避免重複值干擾項）
  function genU8EquivRule() {
    if (Math.random() < 0.5) {
      const a = randInt(420, 900), b = randInt(45, 130);
      let c = randInt(140, 230);
      return {
        id: uid('dyn-u8eq'), unit: 'U8', difficulty: 'hard', type: 'single',
        concept: '連減與括號規則（動態變形）', conceptGroup: 'math-u8-bracket-rule', mathGeneratorKey: 'u8-equiv-rule',
        source: '🎲 動態隨機變形題', isDynamic: true,
        prompt: `「${a} － (${b} ＋ ${c})」的答案會和下面哪一個算式「一樣」？`,
        options: [`${a} － ${b} ＋ ${c}`, `${a} ＋ ${b} － ${c}`, `${a} － ${b} － ${c}`, `${a} ＋ ${b} ＋ ${c}`],
        answer: 2,
        explanation: `減去兩數之和等於連減兩數：${a} － (${b} ＋ ${c}) ＝ ${a} － ${b} － ${c} ＝ ${a - b - c}。`
      };
    }
    const pairs = [[4, 5], [4, 6], [4, 8], [5, 6], [5, 8], [6, 8]];
    const [b, c] = pick(pairs);
    const a = b * c * randInt(3, 8);
    return {
      id: uid('dyn-u8eq'), unit: 'U8', difficulty: 'hard', type: 'single',
      concept: '連除與括號規則（動態變形）', conceptGroup: 'math-u8-bracket-rule', mathGeneratorKey: 'u8-equiv-rule',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `「${a} ÷ (${b} × ${c})」的答案會和下面哪一個算式「一樣」？`,
      options: [`${a} ÷ ${b} ÷ ${c}`, `${a} ÷ ${b} × ${c}`, `${a} × ${b} ÷ ${c}`, `${a} × ${b} × ${c}`],
      answer: 0,
      explanation: `除以兩數之積等於連除兩數：${a} ÷ (${b} × ${c}) ＝ ${a} ÷ ${b} ÷ ${c} ＝ ${a / (b * c)}。`
    };
  }

  // 13. U8 併式括號應用
  function genU8WordBracket() {
    const groups = randInt(4, 8), perGroup = randInt(11, 16), eachGets = randInt(8, 15);
    const totalKids = groups * perGroup, candies = perGroup * eachGets;
    return {
      id: uid('dyn-u8w'), unit: 'U8', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '併式括號應用題（動態變形）', conceptGroup: 'math-u8-word', mathGeneratorKey: 'u8-word-bracket',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `把 ${totalKids} 位小朋友平分成 ${groups} 組，每組發到 ${candies} 顆糖果再平分給組內每人。請問「每位小朋友」分得幾顆糖果？（只需填數字）`,
      placeholder: '輸入顆數', answer: [String(eachGets)],
      explanation: `列式：${candies} ÷ (${totalKids} ÷ ${groups}) ＝ ${candies} ÷ ${perGroup} ＝ ${eachGets}（顆）。`
    };
  }

  // 14. U8 分配律／優惠省錢應用
  function genU8WordSave() {
    const orig = randInt(15, 29) * 100;
    const disc = randInt(180, 420);
    const sale = orig - disc;
    const qty = randInt(3, 6);
    const saved = disc * qty;
    return {
      id: uid('dyn-u8sv'), unit: 'U8', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '特價省錢兩步驟併式（動態變形）', conceptGroup: 'math-u8-word', mathGeneratorKey: 'u8-word-save',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `賣場特價活動，一臺原價 ${orig} 元的檯燈優惠價 ${sale} 元，爸爸買了 ${qty} 臺，請問「一共便宜」了多少元？（只需填數字）`,
      placeholder: '輸入便宜金額', answer: [String(saved)],
      explanation: `每臺便宜 ${orig} － ${sale} ＝ ${disc} 元，買 ${qty} 臺共便宜 (${orig} － ${sale}) × ${qty} ＝ ${saved} 元！`
    };
  }

  // 15. U9 帶分數借位減法（防 placeholder 洩題）
  function genU9FractionBorrow() {
    const den = pick([5, 6, 7, 8, 9, 10, 11, 12]);
    const wholeA = randInt(5, 11), wholeB = randInt(1, wholeA - 2);
    const numA = randInt(1, den - 3), numB = randInt(numA + 1, den - 1);
    const ansW = wholeA - 1 - wholeB, ansN = numA + den - numB;
    return {
      id: uid('dyn-u9b'), unit: 'U9', difficulty: 'hard', type: 'fill',
      concept: '帶分數借位減法（動態變形）', conceptGroup: 'math-u9-frac-sub', mathGeneratorKey: 'u9-fraction-borrow',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `算算看，答案用「帶分數」表示：\n${wholeA}又${numA}/${den} － ${wholeB}又${numB}/${den} ＝（　　）`,
      placeholder: '格式如：2又1/3', answer: [`${ansW}又${ansN}/${den}`, `${ansW} ${ansN}/${den}`],
      explanation: `向 ${wholeA} 借 1 化成 ${wholeA - 1}又${numA + den}/${den}，相減得 ${ansW}又${ansN}/${den}。`
    };
  }

  // 16. U9 帶分數乘整數（防 placeholder 洩題）
  function genU9FractionMul() {
    const den = pick([4, 5, 6, 7, 8, 9]);
    const whole = randInt(1, 3), num = randInt(1, den - 1), k = randInt(3, 7);
    const totalNum = (whole * den + num) * k;
    const ansW = Math.floor(totalNum / den), ansR = totalNum % den;
    const ansStr = ansR === 0 ? String(ansW) : `${ansW}又${ansR}/${den}`;
    return {
      id: uid('dyn-u9m'), unit: 'U9', difficulty: 'hard', type: 'fill',
      concept: '帶分數乘整數（動態變形）', conceptGroup: 'math-u9-frac-mul', mathGeneratorKey: 'u9-fraction-mul',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `算算看，答案是假分數時換成「帶分數或整數」：\n${whole}又${num}/${den} × ${k} ＝（　　）`,
      placeholder: ansR === 0 ? '輸入整數' : '格式如：5又1/3',
      answer: ansR === 0 ? [String(ansW)] : [ansStr, `${ansW} ${ansR}/${den}`],
      explanation: `${whole}又${num}/${den}＝${whole * den + num}/${den}，乘以 ${k} 得 ${totalNum}/${den}＝${ansStr}。`
    };
  }

  // 17. U9 區間假分數篩選求和（已修變化題組與防 placeholder 洩題）
  function genU9FracRange() {
    const den = pick([5, 7, 8, 9]);
    const extraCount = pick([2, 3, 4]); // 涵蓋 den .. den+extraCount-1 共 2~4 個假分數
    const lowNum = den - 2; // 故意包含 1 個真分數 (den-1)/den 當陷阱！
    const highNum = den + extraCount;
    const impList = [];
    let sumNum = 0;
    for (let n = den; n < highNum; n++) {
      impList.push(`${n}/${den}`);
      sumNum += n;
    }
    const ansW = Math.floor(sumNum / den), ansR = sumNum % den;
    const ansStr = ansR === 0 ? String(ansW) : `${ansW}又${ansR}/${den}`;
    return {
      id: uid('dyn-u9rg'), unit: 'U9', difficulty: 'hard', type: 'fill',
      concept: '區間內假分數篩選求和（動態變形）', conceptGroup: 'math-u9-frac-type', mathGeneratorKey: 'u9-frac-range',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `分母是 ${den} 的分數中，比「${lowNum}/${den}」大、比「${highNum}/${den}」小的「假分數」有哪些？請算出這些假分數的「總和」（用帶分數或整數表示）：`,
      placeholder: '格式如：2又1/3', answer: ansR === 0 ? [String(ansW)] : [ansStr, `${ansW} ${ansR}/${den}`],
      explanation: `小心！${den - 1}/${den} 是真分數不能算！符合的假分數只有 ${impList.join('、')}，總和＝${sumNum}/${den}＝${ansStr}！`
    };
  }

  // 18. U9 帶分數化假分數（已修 prompt 洩題！）
  function genU9FracConvert() {
    const den = pick([6, 7, 8, 9, 11, 12]);
    const w = randInt(4, 11), n = randInt(1, den - 1);
    const imp = w * den + n;
    return {
      id: uid('dyn-u9cv'), unit: 'U9', difficulty: 'medium', type: 'fill',
      concept: '帶分數化假分數（動態變形）', conceptGroup: 'math-u9-frac-type', mathGeneratorKey: 'u9-frac-convert',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `請將帶分數「${w}又${n}/${den}」化成「假分數」（輸入格式如：17/5）：`,
      placeholder: '輸入假分數（分子/分母）', answer: [`${imp}/${den}`],
      explanation: `分子＝${w} × ${den} ＋ ${n} ＝ ${imp}，分母維持 ${den}，故為 ${imp}/${den}。`
    };
  }

  // 19. U9 分數逆推原有量
  function genU9FracReverse() {
    const den = pick([5, 6, 8, 10]);
    const usedW = randInt(1, 3), usedN = randInt(1, den - 1);
    const remW = randInt(2, 4), remN = den - usedN;
    const remImp = remW * den + remN;
    const ans = usedW + remW + 1;
    return {
      id: uid('dyn-u9rv'), unit: 'U9', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '分數逆推原有量（動態變形）', conceptGroup: 'math-u9-frac-add', mathGeneratorKey: 'u9-frac-reverse',
      source: '🎲 動態隨機變形題', isDynamic: true,
      prompt: `一桶紅茶用掉了 ${usedW}又${usedN}/${den} 公升後，桶子裡還剩下 ${remImp}/${den} 公升。請問這桶紅茶「原來」有多少公升？（化成整數）`,
      placeholder: '輸入整數', answer: [String(ans)],
      explanation: `先把 ${remImp}/${den} 化成 ${remW}又${remN}/${den}，再加上用掉的 ${usedW}又${usedN}/${den}，剛好湊成整數 ${ans} 公升！`
    };
  }

  // 20. U10 動態長條圖（確保最多 > 最少不退化）
  function genU10ChartSvg() {
    const items = ['蘋果汁', '柳丁汁', '西瓜汁', '芭樂汁', '葡萄汁'];
    const colors = ['#F87171', '#FB923C', '#34D399', '#A3E635', '#A78BFA'];
    let vals = items.map(() => randInt(2, 9) * 10);
    if (Math.max(...vals) === Math.min(...vals)) vals[0] = vals[0] >= 80 ? 30 : 90;
    const sum = vals.reduce((a, b) => a + b, 0);
    const maxV = Math.max(...vals), minV = Math.min(...vals);
    const askSum = Math.random() < 0.5;

    let barsSvg = '';
    vals.forEach((v, i) => {
      const x = 68 + i * 60, h = v * 1.3, y = 175 - h;
      barsSvg += `<rect x="${x}" y="${y}" width="38" height="${h}" rx="3" fill="${colors[i]}" stroke="#334155" stroke-width="1.5"/>`;
      barsSvg += `<text x="${x + 19}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F172A">${v}</text>`;
      barsSvg += `<text x="${x + 19}" y="194" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F172A">${items[i]}</text>`;
    });

    const svg = `<svg viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg" style="max-width:380px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="380" height="210" rx="8" fill="#FFFFFF"/>
      <text x="190" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">果汁店今日銷售杯數長條圖</text>
      <g stroke="#E2E8F0" stroke-width="1"><line x1="50" y1="45" x2="365" y2="45"/><line x1="50" y1="71" x2="365" y2="71"/><line x1="50" y1="97" x2="365" y2="97"/><line x1="50" y1="123" x2="365" y2="123"/><line x1="50" y1="149" x2="365" y2="149"/></g>
      <line x1="50" y1="35" x2="50" y2="175" stroke="#334155" stroke-width="2"/><line x1="50" y1="175" x2="368" y2="175" stroke="#334155" stroke-width="2"/>
      <g font-size="11" fill="#475569" text-anchor="end"><text x="43" y="49">100</text><text x="43" y="75">80</text><text x="43" y="101">60</text><text x="43" y="127">40</text><text x="43" y="153">20</text><text x="43" y="179">0</text></g>
      ${barsSvg}
    </svg>`;
    return askSum ? {
      id: uid('dyn-u10'), unit: 'U10', difficulty: 'medium', type: 'fill', inputMode: 'numeric',
      concept: '長條圖總和計算（動態變形）', conceptGroup: 'math-u10-bar-chart', mathGeneratorKey: 'u10-chart-svg',
      source: '🎲 動態隨機變形題', isDynamic: true, svg,
      prompt: '觀察長條圖，請問五種果汁「一共賣出」幾杯？（只需填數字）',
      placeholder: '輸入總杯數', answer: [String(sum)],
      explanation: `${vals.join(' ＋ ')} ＝ ${sum}（杯）。`
    } : {
      id: uid('dyn-u10'), unit: 'U10', difficulty: 'medium', type: 'fill', inputMode: 'numeric',
      concept: '長條圖最多與最少相差（動態變形）', conceptGroup: 'math-u10-bar-chart', mathGeneratorKey: 'u10-chart-svg',
      source: '🎲 動態隨機變形題', isDynamic: true, svg,
      prompt: '觀察長條圖，賣得「最多」和「最少」的果汁相差幾杯？（只需填數字）',
      placeholder: '輸入相差杯數', answer: [String(maxV - minV)],
      explanation: `最多 ${maxV} 杯 － 最少 ${minV} 杯 ＝ ${maxV - minV} 杯。`
    };
  }

  // 21. U10 動態折線圖（單位：百個陷阱）
  function genU10LineSvg() {
    const months = ['1月', '2月', '3月', '4月', '5月', '6月'];
    const vals = [randInt(31, 38), randInt(38, 44), randInt(25, 29), randInt(32, 37), randInt(29, 34), randInt(34, 40)];
    let bestIdx = 0, bestDiff = -1;
    for (let i = 0; i < vals.length - 1; i++) {
      const d = Math.abs(vals[i + 1] - vals[i]);
      if (d > bestDiff) { bestDiff = d; bestIdx = i; }
    }
    const pts = vals.map((v, i) => `${85 + i * 55},${165 - (v - 25) * 6}`).join(' ');
    let dots = '';
    vals.forEach((v, i) => {
      const x = 85 + i * 55, y = 165 - (v - 25) * 6;
      dots += `<circle cx="${x}" cy="${y}" r="4.5" fill="#2563EB"/><text x="${x}" y="${y - 8}" text-anchor="middle" font-size="10" font-weight="bold" fill="#1E40AF">${v}</text>`;
    });
    const svg = `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" style="max-width:400px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="400" height="220" rx="8" fill="#FFFFFF"/>
      <text x="200" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F172A">麵包店上半年銷售折線圖（單位：百個）</text>
      <g stroke="#E2E8F0" stroke-width="1"><line x1="55" y1="45" x2="365" y2="45"/><line x1="55" y1="75" x2="365" y2="75"/><line x1="55" y1="105" x2="365" y2="105"/><line x1="55" y1="135" x2="365" y2="135"/><line x1="55" y1="165" x2="365" y2="165"/></g>
      <line x1="55" y1="40" x2="55" y2="188" stroke="#334155" stroke-width="2"/><line x1="55" y1="188" x2="370" y2="188" stroke="#334155" stroke-width="2"/>
      <path d="M49,179 L61,176 L49,173" fill="none" stroke="#334155" stroke-width="1.8"/>
      <g font-size="11" fill="#475569" text-anchor="end"><text x="48" y="49">45</text><text x="48" y="79">40</text><text x="48" y="109">35</text><text x="48" y="139">30</text><text x="48" y="169">25</text><text x="48" y="191">0</text></g>
      <text x="24" y="37" font-size="10" fill="#DC2626" font-weight="bold">(百個)</text>
      <g font-size="12" fill="#334155" text-anchor="middle">${months.map((m, i) => `<text x="${85 + i * 55}" y="205">${m}</text>`).join('')}</g>
      <polyline fill="none" stroke="#2563EB" stroke-width="2.5" points="${pts}"/>${dots}
    </svg>`;
    return {
      id: uid('dyn-u10l'), unit: 'U10', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '折線圖縱軸單位與最大變化（動態變形）', conceptGroup: 'math-u10-line-chart', mathGeneratorKey: 'u10-line-svg',
      source: '🎲 動態隨機變形題', isDynamic: true, svg,
      prompt: `觀察折線圖（小心單位是「百個」！），請問 ${months[bestIdx]} 和 ${months[bestIdx + 1]} 賣出的麵包「相差幾個」？（只需填數字）`,
      placeholder: '注意乘以100！', answer: [String(bestDiff * 100)],
      explanation: `${months[bestIdx]} 是 ${vals[bestIdx]}00 個，${months[bestIdx + 1]} 是 ${vals[bestIdx + 1]}00 個，相差 ${bestDiff} 百個＝${bestDiff * 100} 個！`
    };
  }

  // 22. U9 動態兩步驟：分數乘整數再借位減法（情境素養）
  function genU9MulBorrow() {
    const dens = [4, 5, 6, 7, 8, 9, 10];
    let den = 6, eachNum = 5, cnt = 4, usedNum = 20;
    for (let tries = 0; tries < 20; tries++) {
      den = dens[randInt(0, dens.length - 1)];
      eachNum = randInt(Math.max(2, Math.floor(den / 2)), den - 1);
      cnt = randInt(3, 6);
      usedNum = eachNum * cnt;
      if (usedNum % den !== 0 && usedNum > den) break;
    }
    const usedW = Math.floor(usedNum / den);
    const usedR = usedNum % den;
    const totalWhole = usedW + randInt(2, 4);
    const remNum = totalWhole * den - usedNum;
    const remW = Math.floor(remNum / den);
    const remR = remNum % den;
    const scenes = [
      { item: '綜合果汁', unit: '公升', pack: '壺', act: '裝了' },
      { item: '紅色緞帶', unit: '公尺', pack: '份禮物', act: '包裝了' },
      { item: '低筋麵粉', unit: '公斤', pack: '盤餅乾', act: '製作了' },
      { item: '白色油漆', unit: '公升', pack: '面牆', act: '粉刷了' }
    ];
    const sc = scenes[randInt(0, scenes.length - 1)];
    return {
      id: uid('dyn-u9mb'), unit: 'U9', difficulty: 'hard', type: 'fill', inputMode: 'fraction',
      concept: '分數乘整數再借位減法（動態延伸）', conceptGroup: 'math-u9-frac-sub',
      mathGeneratorKey: 'u9-mul-borrow', isTeacherChallenge: true, teacherTag: '兩步借位',
      source: '🎲 命題老師動態變形題', isDynamic: true, isVariant: true,
      prompt: `店裡原本準備了 ${totalWhole} ${sc.unit}${sc.item}，${sc.act} ${cnt} ${sc.pack}，每${sc.pack.length > 1 ? sc.pack.slice(0, 1) : sc.pack}用掉 ${eachNum}/${den} ${sc.unit}。請問還「剩下」幾${sc.unit}${sc.item}？（請寫成帶分數）`,
      placeholder: '輸入帶分數（例如：整數又分子/分母）',
      answer: [`${remW}又${remR}/${den}`, `${remW} ${remR}/${den}`],
      explanation: `第一步：${eachNum}/${den} × ${cnt} ＝ ${usedNum}/${den} ＝ ${usedW}又${usedR}/${den}（${sc.unit}）。第二步向整數借 1：${totalWhole} － ${usedW}又${usedR}/${den} ＝ ${totalWhole - 1}又${den}/${den} － ${usedW}又${usedR}/${den} ＝ ${remW}又${remR}/${den}（${sc.unit}）！`
    };
  }

  // 23. U10 動態含省略符號雙折線氣溫圖
  function genU10OmittedDualLine() {
    const months = ['1月', '2月', '3月', '4月', '5月', '6月'];
    const baseOpts = [14, 16, 18];
    const base = baseOpts[randInt(0, baseOpts.length - 1)];
    const maxTick = base + 14;
    const cityA = [base + randInt(0, 2)];
    const cityB = [cityA[0] + randInt(4, 6)];
    for (let i = 1; i < 6; i++) {
      cityA.push(Math.min(maxTick - 1, cityA[i - 1] + randInt(1, 3)));
      cityB.push(Math.min(maxTick, cityB[i - 1] + randInt(0, 2)));
    }
    const diffs = months.map((_, i) => Math.abs(cityB[i] - cityA[i]));
    let maxDiff = -1, maxIdx = 0, minDiff = 999, minIdx = 0;
    diffs.forEach((d, i) => {
      if (d > maxDiff) { maxDiff = d; maxIdx = i; }
      if (d < minDiff) { minDiff = d; minIdx = i; }
    });
    const gap = maxDiff - minDiff;
    const xPos = (i) => 95 + i * 57;
    const yPos = (t) => 170 - (t - base) * 10;
    const polyA = cityA.map((v, i) => `${xPos(i)},${yPos(v)}`).join(' ');
    const polyB = cityB.map((v, i) => `${xPos(i)},${yPos(v)}`).join(' ');
    let gridLines = '';
    let yLabels = '<text x="54" y="199">0</text>';
    for (let t = base; t <= maxTick; t += 2) {
      const y = yPos(t);
      if (t < maxTick) gridLines += `<line x1="62" y1="${y}" x2="405" y2="${y}"/>`;
      yLabels += `<text x="54" y="${y + 4}">${t}</text>`;
    }
    const dotsA = cityA.map((v, i) => `<circle cx="${xPos(i)}" cy="${yPos(v)}" r="4"/><text x="${xPos(i)}" y="${yPos(v) + 14}" font-size="9.5" text-anchor="middle" fill="#1E3A8A" font-weight="bold">${v}</text>`).join('');
    const dotsB = cityB.map((v, i) => `<rect x="${xPos(i) - 3.5}" y="${yPos(v) - 3.5}" width="7" height="7"/><text x="${xPos(i)}" y="${yPos(v) - 7}" font-size="9.5" text-anchor="middle" fill="#9A3412" font-weight="bold">${v}</text>`).join('');
    const svg = `<svg viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg" style="max-width:440px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="440" height="230" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
      <text x="220" y="20" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">北區與南區 1～6 月氣溫雙折線圖（℃・省略符號）</text>
      <line x1="62" y1="30" x2="62" y2="176" stroke="#334155" stroke-width="2"/>
      <path d="M55 184 L62 180 L69 184" fill="none" stroke="#334155" stroke-width="1.8"/>
      <line x1="62" y1="176" x2="62" y2="196" stroke="#334155" stroke-width="2"/>
      <line x1="62" y1="196" x2="405" y2="196" stroke="#334155" stroke-width="2"/>
      <g stroke="#E2E8F0" stroke-width="1">${gridLines}</g>
      <g font-size="11" fill="#475569" text-anchor="end">${yLabels}</g>
      <g font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle">${months.map((m, i) => `<text x="${xPos(i)}" y="213">${m}</text>`).join('')}</g>
      <polyline points="${polyA}" fill="none" stroke="#2563EB" stroke-width="2.5"/>
      <g fill="#2563EB">${dotsA}</g>
      <polyline points="${polyB}" fill="none" stroke="#EA580C" stroke-width="2.5"/>
      <g fill="#EA580C">${dotsB}</g>
      <rect x="292" y="152" width="106" height="38" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
      <circle cx="306" cy="164" r="3.5" fill="#2563EB"/><text x="316" y="168" font-size="11" fill="#1E3A8A">北區（℃）</text>
      <rect x="302.5" y="175" width="7" height="7" fill="#EA580C"/><text x="316" y="183" font-size="11" fill="#9A3412">南區（℃）</text>
    </svg>`;
    const askRise = Math.random() < 0.4;
    if (askRise) {
      const rise = cityA[5] - cityA[0];
      return {
        id: uid('dyn-u10odl'), unit: 'U10', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
        concept: '含省略符號雙折線圖變化量（動態延伸）', conceptGroup: 'math-u10-line-chart',
        mathGeneratorKey: 'u10-omitted-dual-line', isTeacherChallenge: true, teacherTag: '省略軸陷阱',
        source: '🎲 命題老師動態變形題', isDynamic: true, isVariant: true, svg,
        prompt: '觀察這張含省略符號的雙折線氣溫圖，請問「北區」從 1 月到 6 月總共上升了幾 ℃？（只需填數字）',
        placeholder: '輸入數字（℃）', answer: [String(rise), `${rise}度`, `${rise}℃`],
        explanation: `北區 1 月是 ${cityA[0]}℃，6 月是 ${cityA[5]}℃，總共上升 ${cityA[5]} － ${cityA[0]} ＝ ${rise}℃！`
      };
    }
    return {
      id: uid('dyn-u10odl'), unit: 'U10', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '含省略符號雙折線圖溫差比較（動態延伸）', conceptGroup: 'math-u10-line-chart',
      mathGeneratorKey: 'u10-omitted-dual-line', isTeacherChallenge: true, teacherTag: '圖表陷阱',
      source: '🎲 命題老師動態變形題', isDynamic: true, isVariant: true, svg,
      prompt: '觀察雙折線氣溫圖，請問「兩地溫差最大的月份」與「兩地溫差最小的月份」，溫差「相差」幾 ℃？（只需填數字）',
      placeholder: '輸入數字（℃）', answer: [String(gap), `${gap}度`, `${gap}℃`],
      explanation: `各月兩地溫差：${months.map((m, i) => `${m} ${diffs[i]}℃`).join('、')}。最大是 ${months[maxIdx]}（${maxDiff}℃），最小是 ${months[minIdx]}（${minDiff}℃），相差 ${maxDiff} － ${minDiff} ＝ ${gap}℃！`
    };
  }

  // 24. U9 動態：假分數／帶分數／整數大小比較（藏整除值＋相鄰分子）
  function genU9FracCompare() {
    const den = [4, 5, 6, 7, 8, 9][randInt(0, 5)];
    const whole = randInt(2, 5);
    const exactNum = whole * den; // e.g. 24/6 = 4
    const smallNum = exactNum - 1;
    const midNum = exactNum + 1;
    const bigRem = randInt(2, Math.min(den - 1, 4));
    const bigNum = exactNum + bigRem;
    const askBiggest = Math.random() < 0.5;
    const items = [
      { label: `${whole}`, val: exactNum, note: `${whole}＝${exactNum}/${den}` },
      { label: `${midNum}/${den}`, val: midNum, note: `${midNum}/${den}＝${whole}又1/${den}` },
      { label: `${whole}又${bigRem}/${den}`, val: bigNum, note: `${whole}又${bigRem}/${den}＝${bigNum}/${den}` },
      { label: `${smallNum}/${den}`, val: smallNum, note: `${smallNum}/${den}＝${whole - 1}又${den - 1}/${den}` }
    ];
    const target = askBiggest ? items[2] : items[3];
    const opts = items.slice().sort(() => Math.random() - 0.5);
    return {
      id: uid('dyn-u9cmp'), unit: 'U9', difficulty: 'hard', type: 'single',
      concept: '假分數、整數與帶分數大小比較（動態變形）', conceptGroup: 'math-u9-frac-type',
      mathGeneratorKey: 'u9-frac-compare', isTeacherChallenge: true, teacherTag: '分數比較',
      source: '🎲 P01 動態狙擊題', isDynamic: true, isVariant: true,
      prompt: `下面四個數中，哪一個數的值「${askBiggest ? '最大' : '最小'}」？`,
      options: opts.map((x) => x.label),
      answer: opts.indexOf(target),
      explanation: `全部換成分母 ${den} 的假分數再比最準：${items.map((x) => x.note).join('；')}。所以${askBiggest ? '最大' : '最小'}的是「${target.label}」！`
    };
  }

  // 25. U9 動態：紙條重疊黏貼（隨機正算總長 OR 反推重疊長，保證跨整數借位！）
  function genU9PaperOverlap() {
    const den = [5, 6, 7, 8, 9, 10][randInt(0, 5)];
    const w1 = randInt(2, 5), w2 = randInt(2, 4);
    const r1 = randInt(1, Math.floor(den / 2) - 1);
    const r2 = randInt(1, Math.floor(den / 2) - 1);
    const sumW = w1 + w2;
    const sumR = r1 + r2; // < den
    const overlap = randInt(sumR + 1, den - 1); // Guaranteed borrow!
    const totalW = sumW - 1;
    const totalR = sumR + den - overlap;
    const isReverse = Math.random() < 0.5;
    if (isReverse) {
      return {
        id: uid('dyn-u9ov'), unit: 'U9', difficulty: 'hard', type: 'fill', inputMode: 'fraction',
        concept: '紙條重疊反推重疊長度（動態借位）', conceptGroup: 'math-u9-frac-sub',
        mathGeneratorKey: 'u9-paper-overlap', isTeacherChallenge: true, teacherTag: '反推重疊',
        source: '🎲 P01 動態狙擊題', isDynamic: true, isVariant: true,
        prompt: `把兩張分別長 ${w1}又${r1}/${den} 公分和 ${w2}又${r2}/${den} 公分的紙條重疊黏貼後，量出總長是 ${totalW}又${totalR}/${den} 公分。請問「重疊的部分」長幾公分？（請寫成分數）`,
        placeholder: '輸入分數（分子/分母）',
        answer: [`${overlap}/${den}`],
        explanation: `兩張原本相加＝${sumW}又${sumR}/${den} 公分。借 1 減去黏好後的總長：${sumW - 1}又${sumR + den}/${den} － ${totalW}又${totalR}/${den} ＝ ${overlap}/${den}（公分）！`
      };
    }
    return {
      id: uid('dyn-u9ov'), unit: 'U9', difficulty: 'hard', type: 'fill', inputMode: 'fraction',
      concept: '紙條重疊黏貼求總長（動態借位）', conceptGroup: 'math-u9-frac-sub',
      mathGeneratorKey: 'u9-paper-overlap', isTeacherChallenge: true, teacherTag: '紙條重疊',
      source: '🎲 P01 動態狙擊題', isDynamic: true, isVariant: true,
      prompt: `把兩張分別長 ${w1}又${r1}/${den} 公分和 ${w2}又${r2}/${den} 公分的紙條，重疊 ${overlap}/${den} 公分黏貼在一起。請問黏好後的總長是幾公分？（請寫成帶分數）`,
      placeholder: '輸入帶分數（整數又分子/分母）',
      answer: [`${totalW}又${totalR}/${den}`, `${totalW} ${totalR}/${den}`],
      explanation: `兩張相加＝${sumW}又${sumR}/${den} 公分，再借 1 減去重疊 1 次：${sumW - 1}又${sumR + den}/${den} － ${overlap}/${den} ＝ ${totalW}又${totalR}/${den}（公分）！`
    };
  }

  // 26. U6 動態：等腰三角形頂角↔底角正反變形（含鈍角唯一解＋無比例示意圖 SVG）
  function genU6IsoscelesJoin() {
    const mode = randInt(0, 2); // 0: given vertex -> base, 1: given base -> vertex, 2: given obtuse (>90) -> base
    let topAng, baseAng, prompt, exp, ansVal, svgTop, svgBase;
    if (mode === 0) {
      baseAng = randInt(48, 76);
      topAng = 180 - 2 * baseAng;
      ansVal = baseAng;
      svgTop = `頂角 ${topAng}°`; svgBase = '？°';
      prompt = `如圖（示意圖未依比例），一個等腰三角形的「頂角」是 ${topAng}°，請問它的一個「底角」是多少度？`;
      exp = `給頂角求底角：(180° － ${topAng}°) ÷ 2 ＝ ${180 - topAng}° ÷ 2 ＝ ${baseAng}°！`;
    } else if (mode === 1) {
      baseAng = randInt(36, 78);
      topAng = 180 - 2 * baseAng;
      ansVal = topAng;
      svgTop = '？°'; svgBase = `${baseAng}°`;
      prompt = `如圖（示意圖未依比例），一個等腰三角形的一個「底角」是 ${baseAng}°，請問它的「頂角」是多少度？`;
      exp = `給底角求頂角：兩個底角都是 ${baseAng}°，所以頂角＝180° － ${baseAng}° × 2 ＝ ${topAng}°！`;
    } else {
      baseAng = randInt(22, 42);
      topAng = 180 - 2 * baseAng; // 96..136 obtuse!
      ansVal = baseAng;
      svgTop = `${topAng}°`; svgBase = '？°';
      prompt = `有一個等腰三角形，其中一個內角是 ${topAng}°（想一想：鈍角能當底角嗎？）。請問另外兩個相等的角各是多少度？`;
      exp = `因為 ${topAng}° 大於 90°，兩個鈍角會超過 180°，所以 ${topAng}° 只能是「頂角」！另外兩個底角各是 (180° － ${topAng}°) ÷ 2 ＝ ${baseAng}°！`;
    }
    const svg = `<svg viewBox="0 0 260 148" xmlns="http://www.w3.org/2000/svg" style="max-width:260px;width:100%;height:auto;display:block;margin:0 auto;">
      <rect x="0" y="0" width="260" height="148" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
      <polygon points="130,22 65,124 195,124" fill="#DBEAFE" stroke="#1E40AF" stroke-width="2.4"/>
      <line x1="92" y1="69" x2="103" y2="75" stroke="#DC2626" stroke-width="2.4"/>
      <line x1="168" y1="69" x2="157" y2="75" stroke="#DC2626" stroke-width="2.4"/>
      <text x="130" y="54" font-size="13" font-weight="bold" text-anchor="middle" fill="#1E3A8A">${svgTop}</text>
      <text x="86" y="116" font-size="13" font-weight="bold" fill="#DC2626">${svgBase}</text>
      <text x="163" y="116" font-size="13" font-weight="bold" fill="#DC2626">${svgBase}</text>
      <text x="130" y="141" font-size="10.5" text-anchor="middle" fill="#64748B">等腰三角形示意圖（紅線代表兩腰等長）</text>
    </svg>`;
    return {
      id: uid('dyn-u6ij'), unit: 'U6', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '等腰三角形頂角與底角反轉推理（動態變形）', conceptGroup: 'math-u6-isosceles',
      mathGeneratorKey: 'u6-isosceles-join', isTeacherChallenge: true, teacherTag: '頂底角反轉',
      source: '🎲 P01 動態狙擊題', isDynamic: true, isVariant: true, svg,
      prompt,
      placeholder: '輸入度數',
      answer: [String(ansVal), `${ansVal}度`, `${ansVal}°`],
      explanation: exp
    };
  }

  function fmtCents(c, forceTwo) {
    const whole = Math.floor(c / 100);
    const frac = c % 100;
    const frac2 = String(frac).padStart(2, '0');
    if (forceTwo) return `${whole}.${frac2}`;
    if (frac === 0) return String(whole);
    if (frac % 10 === 0) return `${whole}.${Math.floor(frac / 10)}`;
    return `${whole}.${frac2}`;
  }

  function genU7DecimalBill() {
    const mode = pick(['usd20', 'usd50', 'twd500', 'twd1000']);
    let unit, billCents, p1Cents, p2Cents, soldOutCents, threshCents, discCents, items;
    if (mode === 'usd20') {
      unit = '美元'; billCents = 2000; threshCents = 1000;
      p1Cents = randInt(5, 8) * 100 + randInt(1, 9) * 10;
      p2Cents = randInt(5, 7) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
      soldOutCents = randInt(3, 9) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
      discCents = pick([150, 200, 250]);
      items = pick([['精裝繪本', '彩繪筆記本', '限量貼紙組'], ['手工餅乾', '無糖堅果罐', '焦糖布丁']]);
    } else if (mode === 'usd50') {
      unit = '美元'; billCents = 5000; threshCents = 2000;
      p1Cents = randInt(12, 20) * 100 + randInt(1, 9) * 10;
      p2Cents = randInt(11, 18) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
      soldOutCents = randInt(8, 19) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
      discCents = pick([250, 300, 350, 450]);
      items = pick([['保溫水壺', '帆布書包', '運動護腕'], ['益智拼圖', '科學積木盒', '放大鏡套組']]);
    } else if (mode === 'twd500') {
      unit = '元'; billCents = 50000; threshCents = 20000;
      p1Cents = randInt(120, 210) * 100 + randInt(1, 9) * 10;
      p2Cents = randInt(110, 190) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
      soldOutCents = randInt(85, 165) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
      discCents = pick([2550, 3000, 3550, 4000]);
      items = pick([['進口櫻桃（秤重）', '綜合莓果（秤重）', '麝香葡萄（秤重）'], ['核桃仁（秤重）', '腰果乾（秤重）', '杏仁片（秤重）']]);
    } else {
      unit = '元'; billCents = 100000; threshCents = 50000;
      p1Cents = randInt(260, 410) * 100 + randInt(1, 9) * 10;
      p2Cents = randInt(250, 380) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
      soldOutCents = randInt(150, 290) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
      discCents = pick([5000, 6550, 7500, 8050]);
      items = pick([['進口鮭魚切片（秤重）', '有機酪梨袋（秤重）', '北海道干貝（秤重）'], ['綜合堅果禮盒', '冷壓橄欖油', '野生蜂蜜罐']]);
    }
    const subCents = p1Cents + p2Cents;
    const payCents = subCents - discCents;
    const changeCents = billCents - payCents;
    const p1Str = fmtCents(p1Cents, false);
    const p2Str = fmtCents(p2Cents, true);
    const soldStr = fmtCents(soldOutCents, true);
    const discStr = fmtCents(discCents, false);
    const billStr = fmtCents(billCents, false);
    const threshStr = fmtCents(threshCents, false);
    const ansExact = fmtCents(changeCents, true);
    const ansTrim = fmtCents(changeCents, false);
    return {
      id: uid('dyn-u7bill'), unit: 'U7', difficulty: 'hard', type: 'fill', inputMode: 'decimal',
      concept: '小數購物帳單與找零（動態變形）', conceptGroup: 'math-u7-decimal-word',
      mathGeneratorKey: 'u7-decimal-bill', isTeacherChallenge: true, teacherTag: '小數帳單',
      source: '🎲 動態隨機變形題', isDynamic: true, isVariant: true,
      prompt: `【商店結帳價目表】\n• ${items[0]}：${p1Str} ${unit}\n• ${items[1]}：${p2Str} ${unit}\n• ${items[2]}：${soldStr} ${unit}（已售完）\n★ 優惠活動：消費滿 ${threshStr} ${unit}，結帳現折 ${discStr} ${unit}。\n\n小晴買了「${items[0]}」和「${items[1]}」各 1 份，拿出一張 ${billStr} ${unit}大鈔付款，請問店員應「找回」多少${unit}？（只需填數字）`,
      placeholder: '輸入找回金額',
      answer: Array.from(new Set([ansExact, ansTrim])),
      explanation: `先排除「已售完」的${items[2]}！① 補 0 對齊相加：${fmtCents(p1Cents, true)} ＋ ${p2Str} ＝ ${fmtCents(subCents, true)} ${unit}（已滿 ${threshStr} ${unit}）。② 扣滿額現折：${fmtCents(subCents, true)} － ${fmtCents(discCents, true)} ＝ ${fmtCents(payCents, true)} ${unit}。③ 大鈔找零：${fmtCents(billCents, true)} － ${fmtCents(payCents, true)} ＝ ${ansExact} ${unit}！`
    };
  }

  function genU8GroupTicketDistractor() {
    const venue = pick(['海洋生態館', '科學探索館', '森林動物園', '恐龍特展館']);
    const cardName = pick(['兒童卡', '市民卡', '圖書借閱證', '校園優惠卡']);
    const who = pick(['小晴', '阿凱', '小宇', '安安']);
    const adultPrice = pick([240, 260, 280, 300, 320, 350]);
    const studentPrice = pick([140, 150, 160, 180, 200]);
    const groupMin = pick([15, 20, 25, 30]);
    const groupDisc = pick([25, 30, 35, 40]);
    const cardDisc = pick([15, 20, 25, 30].filter((d) => d !== groupDisc));
    const guidePrice = pick([65, 75, 80, 85, 90, 95, 110, 120]);
    const students = randInt(4, 9);
    const perTicket = studentPrice - cardDisc;
    const total = perTicket * students + guidePrice;
    return {
      id: uid('dyn-u8tkt'), unit: 'U8', difficulty: 'hard', type: 'fill', inputMode: 'numeric',
      concept: '門票干擾資訊排雷兩步驟四則（動態變形）', conceptGroup: 'math-u8-word',
      mathGeneratorKey: 'u8-group-ticket-distractor', isTeacherChallenge: true, teacherTag: '干擾排雷',
      source: '🎲 動態隨機變形題', isDynamic: true, isVariant: true,
      prompt: `【${venue}售票公告】\n• 全票：每張 ${adultPrice} 元\n• 學生票：每張 ${studentPrice} 元\n• 團體優惠：滿 ${groupMin} 人以上，每張再折 ${groupDisc} 元\n• 持卡優惠：持「${cardName}」買學生票，每張現折 ${cardDisc} 元\n• 園區導覽手冊：每本 ${guidePrice} 元\n\n${who}和同學一行共 ${students} 位小學生，每人都帶有「${cardName}」，一起買學生票入場，並「合買 1 本」導覽手冊。請問一共要付多少元？（只需填數字）`,
      placeholder: '輸入總金額',
      answer: [String(total), `${total}元`],
      explanation: `先排雷：① 都是學生，排除全票 ${adultPrice} 元；② 只有 ${students} 人未滿 ${groupMin} 人，排除團體折扣 ${groupDisc} 元！列成併式：(${studentPrice} － ${cardDisc}) × ${students} ＋ ${guidePrice} ＝ ${perTicket} × ${students} ＋ ${guidePrice} ＝ ${perTicket * students} ＋ ${guidePrice} ＝ ${total}（元）！`
    };
  }

  const GENERATORS = {
    'u6-congruent': genU6Congruent,
    'u6-triangle-type': genU6TriangleType,
    'u6-isosceles-angle': genU6IsoscelesAngle,
    'u6-isosceles-join': genU6IsoscelesJoin,
    'u6-isosceles-perim': genU6IsoscelesPerim,
    'u7-decimal-unit': genU7DecimalUnit,
    'u7-decimal-compose': genU7DecimalCompose,
    'u7-decimal-sub': genU7DecimalSub,
    'u7-decimal-compare-chain': genU7DecimalCompareChain,
    'u7-decimal-blank': genU7DecimalBlank,
    'u7-decimal-word': genU7DecimalWord,
    'u7-decimal-bill': genU7DecimalBill,
    'u8-order-ops': genU8OrderOps,
    'u8-equiv-rule': genU8EquivRule,
    'u8-word-bracket': genU8WordBracket,
    'u8-word-save': genU8WordSave,
    'u8-group-ticket-distractor': genU8GroupTicketDistractor,
    'u9-fraction-borrow': genU9FractionBorrow,
    'u9-mul-borrow': genU9MulBorrow,
    'u9-paper-overlap': genU9PaperOverlap,
    'u9-frac-compare': genU9FracCompare,
    'u9-fraction-mul': genU9FractionMul,
    'u9-frac-range': genU9FracRange,
    'u9-frac-convert': genU9FracConvert,
    'u9-frac-reverse': genU9FracReverse,
    'u10-chart-svg': genU10ChartSvg,
    'u10-line-svg': genU10LineSvg,
    'u10-omitted-dual-line': genU10OmittedDualLine
  };

  const UNIT_TO_KEYS = {
    U6: ['u6-congruent', 'u6-triangle-type', 'u6-isosceles-angle', 'u6-isosceles-join', 'u6-isosceles-perim'],
    U7: ['u7-decimal-unit', 'u7-decimal-compose', 'u7-decimal-sub', 'u7-decimal-compare-chain', 'u7-decimal-blank', 'u7-decimal-word', 'u7-decimal-bill'],
    U8: ['u8-order-ops', 'u8-equiv-rule', 'u8-word-bracket', 'u8-word-save', 'u8-group-ticket-distractor'],
    U9: ['u9-fraction-borrow', 'u9-mul-borrow', 'u9-paper-overlap', 'u9-frac-compare', 'u9-fraction-mul', 'u9-frac-range', 'u9-frac-convert', 'u9-frac-reverse'],
    U10: ['u10-chart-svg', 'u10-line-svg', 'u10-omitted-dual-line']
  };

  window.MATH_GENERATOR = {
    keys: Object.keys(GENERATORS),
    generateByKey(key) {
      const fn = GENERATORS[key] || GENERATORS['u8-order-ops'];
      return fn();
    },
    generateBatch(unitIds, count) {
      let pool = [];
      if (!unitIds || unitIds.length === 0) {
        pool = Object.keys(GENERATORS);
      } else {
        unitIds.forEach((u) => {
          if (UNIT_TO_KEYS[u]) pool = pool.concat(UNIT_TO_KEYS[u]);
        });
      }
      if (pool.length === 0) pool = Object.keys(GENERATORS);
      const shuffled = pool.slice().sort(() => Math.random() - 0.5);
      const out = [];
      for (let i = 0; i < count; i++) {
        const key = shuffled[i % shuffled.length];
        out.push(GENERATORS[key]());
      }
      return out;
    }
  };
})();
