/**
 * Lucy 115上 期末考互動測驗系統 v3.5 — 跨裝置雲端同步模組
 * 使用私人（Secret）GitHub Gist + 使用者自填 Gist-only Token（僅存於本機 localStorage）
 * 另附零設定「一鍵複製／貼上進度文字」備案，方便用 LINE 傳到電腦或平板合併。
 */
(function () {
  const SYNC_CONFIG_KEY = 'lucy_exam_1151_sync_v1';
  const GIST_FILENAME = 'lucy_exam_progress.json';
  const HOT_PACK_FILENAME = 'lucy_hot_pack.json';
  const AUTO_SYNC_DEBOUNCE_MS = 2500;

  let syncInFlight = false;
  let pendingSyncDir = null;
  let autoSyncTimer = null;

  function defaultConfig() {
    return { gistId: '', token: '', autoSync: true, lastSyncAt: 0 };
  }

  function loadConfig() {
    try {
      const raw = localStorage.getItem(SYNC_CONFIG_KEY);
      if (!raw) return defaultConfig();
      const parsed = JSON.parse(raw);
      return {
        gistId: String(parsed.gistId || '').trim(),
        token: String(parsed.token || '').trim(),
        autoSync: parsed.autoSync !== false,
        lastSyncAt: Number(parsed.lastSyncAt) || 0
      };
    } catch (_) {
      return defaultConfig();
    }
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify({
        gistId: String(cfg.gistId || '').trim(),
        token: String(cfg.token || '').trim(),
        autoSync: cfg.autoSync !== false,
        lastSyncAt: Number(cfg.lastSyncAt) || 0
      }));
      return true;
    } catch (_) {
      return false;
    }
  }

  function isConfigured(cfg) {
    const c = cfg || loadConfig();
    return Boolean(c.gistId && c.token);
  }

  function extractGistId(input) {
    const s = String(input || '').trim().split(/[?#]/)[0].replace(/\/+$/, '');
    if (!s) return '';
    // Full URL e.g. https://gist.github.com/user/9aeae9a9... or raw hex id
    const m = s.match(/([0-9a-f]{20,40})$/i);
    return m ? m[1].toLowerCase() : '';
  }

  function utf8ToBase64(str) {
    if (typeof TextEncoder !== 'undefined') {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin);
    }
    return btoa(unescape(encodeURIComponent(str)));
  }

  function base64ToUtf8(b64) {
    const normalized = String(b64 || '').replace(/-/g, '+').replace(/_/g, '/');
    const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
    const bin = atob(normalized + pad);
    if (typeof TextDecoder !== 'undefined') {
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }
    return decodeURIComponent(escape(bin));
  }

  function formatTimeHHMM(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function cloneJson(obj, fallback) {
    try {
      return obj == null ? fallback : JSON.parse(JSON.stringify(obj));
    } catch (_) {
      return fallback;
    }
  }

  function mergeRecordEntry(localRec, remoteRec) {
    if (!localRec) return cloneJson(remoteRec, {});
    if (!remoteRec) return cloneJson(localRec, {});

    const lAt = Number(localRec.lastAt) || 0;
    const rAt = Number(remoteRec.lastAt) || 0;
    const lAtt = Number(localRec.attempts) || 0;
    const rAtt = Number(remoteRec.attempts) || 0;
    const remoteNewer = rAt > lAt || (rAt === lAt && rAtt > lAtt);
    const newer = remoteNewer ? remoteRec : localRec;
    const older = remoteNewer ? localRec : remoteRec;

    const merged = Object.assign({}, cloneJson(older, {}), cloneJson(newer, {}));

    // Monotonic counters use max to avoid double-counting or losing progress
    ['attempts', 'wrongCount', 'hintUsedCount', 'assistedCorrect', 'rushWrongs'].forEach((k) => {
      const v = Math.max(Number(localRec[k]) || 0, Number(remoteRec[k]) || 0);
      if (v > 0 || k !== 'rushWrongs') merged[k] = v;
    });

    // Atomic (timeSamples, totalSec) merge -> prevents cross-device distortion & preserves v3 compatibility
    const lSamples = Number(localRec.timeSamples) || 0;
    const rSamples = Number(remoteRec.timeSamples) || 0;
    if (lSamples > 0 || rSamples > 0) {
      const pickRemoteTime = rSamples > lSamples || (rSamples === lSamples && remoteNewer);
      const tSrc = pickRemoteTime ? remoteRec : localRec;
      const samples = Number(tSrc.timeSamples) || 0;
      const totalSec = Number(tSrc.totalSec) || 0;
      merged.timeSamples = samples;
      merged.totalSec = totalSec;
      merged.avgSec = samples > 0 ? Math.round(totalSec / samples) : 0;
    }

    // Union error reason counts with per-key max
    const lReasons = (localRec.errorReasons && typeof localRec.errorReasons === 'object') ? localRec.errorReasons : {};
    const rReasons = (remoteRec.errorReasons && typeof remoteRec.errorReasons === 'object') ? remoteRec.errorReasons : {};
    const reasonKeys = new Set([...Object.keys(lReasons), ...Object.keys(rReasons)]);
    if (reasonKeys.size > 0) {
      const reasons = {};
      reasonKeys.forEach((k) => {
        reasons[k] = Math.max(Number(lReasons[k]) || 0, Number(rReasons[k]) || 0);
      });
      merged.errorReasons = reasons;
    }

    // Passing a variant stays true once achieved
    if (localRec.variantPassed || remoteRec.variantPassed) {
      merged.variantPassed = true;
    } else if ('variantPassed' in localRec || 'variantPassed' in remoteRec) {
      merged.variantPassed = false;
    }

    // Newer timestamp wins for state fields
    ['streak', 'activeMistake', 'nextReviewAt', 'lastIndependentAt', 'lastIndependentDateKey', 'lastAt'].forEach((k) => {
      if (k in newer) merged[k] = newer[k];
      else if (k in older) merged[k] = older[k];
    });

    return merged;
  }

  function mergeProgress(local, remote) {
    const l = (local && typeof local === 'object') ? local : {};
    const r = (remote && typeof remote === 'object') ? remote : {};

    const lRecs = (l.records && typeof l.records === 'object' && !Array.isArray(l.records)) ? l.records : {};
    const rRecs = (r.records && typeof r.records === 'object' && !Array.isArray(r.records)) ? r.records : {};
    const records = {};
    new Set([...Object.keys(lRecs), ...Object.keys(rRecs)]).forEach((id) => {
      records[id] = mergeRecordEntry(lRecs[id], rRecs[id]);
    });

    // Dedupe history by timestamp (fallback JSON string), sorted ascending, keep last 60
    const histMap = new Map();
    const pushHist = (arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((item) => {
        if (!item || typeof item !== 'object') return;
        const key = item.at != null ? `at:${item.at}` : `raw:${JSON.stringify(item)}`;
        if (!histMap.has(key)) histMap.set(key, cloneJson(item, item));
      });
    };
    pushHist(l.history);
    pushHist(r.history);
    const history = Array.from(histMap.values())
      .sort((a, b) => (Number(a.at) || 0) - (Number(b.at) || 0))
      .slice(-60);

    // Union daily logs with per-field max
    const lDaily = (l.daily && typeof l.daily === 'object' && !Array.isArray(l.daily)) ? l.daily : {};
    const rDaily = (r.daily && typeof r.daily === 'object' && !Array.isArray(r.daily)) ? r.daily : {};
    const daily = {};
    new Set([...Object.keys(lDaily), ...Object.keys(rDaily)]).forEach((day) => {
      const ld = (lDaily[day] && typeof lDaily[day] === 'object') ? lDaily[day] : {};
      const rd = (rDaily[day] && typeof rDaily[day] === 'object') ? rDaily[day] : {};
      const out = {
        answered: Math.max(Number(ld.answered) || 0, Number(rd.answered) || 0),
        mastered: Math.max(Number(ld.mastered) || 0, Number(rd.mastered) || 0)
      };
      new Set([...Object.keys(ld), ...Object.keys(rd)]).forEach((k) => {
        if (k === 'answered' || k === 'mastered') return;
        if (typeof ld[k] === 'number' || typeof rd[k] === 'number') {
          out[k] = Math.max(Number(ld[k]) || 0, Number(rd[k]) || 0);
        } else {
          out[k] = ld[k] != null ? ld[k] : rd[k];
        }
      });
      daily[day] = out;
    });

    // Preserve local device preferences (font size / eyecare / sound / speech rate)
    const prefs = cloneJson(l.prefs || r.prefs, { fontSize: 'md', eyecare: false, sound: true, speechRate: 1.0 });

    const mergeDailyClaims = (lClaims, rClaims) => {
      const lc = (lClaims && typeof lClaims === 'object' && !Array.isArray(lClaims)) ? lClaims : {};
      const rc = (rClaims && typeof rClaims === 'object' && !Array.isArray(rClaims)) ? rClaims : {};
      const validDays = Array.from(new Set([...Object.keys(lc), ...Object.keys(rc)]))
        .filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k))
        .sort()
        .slice(-14);
      const outClaims = {};
      validDays.forEach((day) => {
        const union = new Set([
          ...(Array.isArray(lc[day]) ? lc[day] : []),
          ...(Array.isArray(rc[day]) ? rc[day] : [])
        ].filter((id) => typeof id === 'string' && id));
        if (union.size > 0) outClaims[day] = Array.from(union);
      });
      return outClaims;
    };

    const mergeEquipped = (newerEq, olderEq) => {
      const nEq = (newerEq && typeof newerEq === 'object' && !Array.isArray(newerEq)) ? newerEq : {};
      const oEq = (olderEq && typeof olderEq === 'object' && !Array.isArray(olderEq)) ? olderEq : {};
      const resEq = Object.assign(
        { outfit: 'outfit_novice', hat: 'hat_none', weapon: 'wp_pencil', pet: 'pet_none', bg: 'bg_meadow' },
        cloneJson(oEq, {}),
        cloneJson(nEq, {})
      );
      if (typeof resEq.bg !== 'string' || !resEq.bg) {
        resEq.bg = (typeof oEq.bg === 'string' && oEq.bg) ? oEq.bg : 'bg_meadow';
      }
      return resEq;
    };

    // v5.5 RPG + Science Detective + Boss Arena + Scene BG + Daily Quests lossless merge
    let rpg;
    if ((l.rpg && typeof l.rpg === 'object') || (r.rpg && typeof r.rpg === 'object')) {
      const lr = (l.rpg && typeof l.rpg === 'object') ? l.rpg : null;
      const rr = (r.rpg && typeof r.rpg === 'object') ? r.rpg : null;
      if (lr && !rr) {
        rpg = cloneJson(lr, {});
        rpg.equipped = mergeEquipped(lr.equipped, null);
        rpg.dailyClaims = mergeDailyClaims(lr.dailyClaims, null);
      } else if (rr && !lr) {
        rpg = cloneJson(rr, {});
        rpg.equipped = mergeEquipped(rr.equipped, null);
        rpg.dailyClaims = mergeDailyClaims(null, rr.dailyClaims);
      } else {
        const rNewer = (Number(rr.updatedAt) || 0) > (Number(lr.updatedAt) || 0);
        const newerR = rNewer ? rr : lr;
        const olderR = rNewer ? lr : rr;
        const ownedSet = new Set([
          ...(Array.isArray(lr.owned) ? lr.owned : []),
          ...(Array.isArray(rr.owned) ? rr.owned : [])
        ]);
        const unlockedSet = new Set([
          ...(Array.isArray(lr.unlockedCases) ? lr.unlockedCases : []),
          ...(Array.isArray(rr.unlockedCases) ? rr.unlockedCases : [])
        ]);
        const solvedSet = new Set([
          ...(Array.isArray(lr.solvedCases) ? lr.solvedCases : []),
          ...(Array.isArray(rr.solvedCases) ? rr.solvedCases : [])
        ]);
        const bossClearedSet = new Set([
          ...(Array.isArray(lr.bossCleared) ? lr.bossCleared : []),
          ...(Array.isArray(rr.bossCleared) ? rr.bossCleared : [])
        ]);
        const lStars = (lr.starLevels && typeof lr.starLevels === 'object' && !Array.isArray(lr.starLevels)) ? lr.starLevels : {};
        const rStars = (rr.starLevels && typeof rr.starLevels === 'object' && !Array.isArray(rr.starLevels)) ? rr.starLevels : {};
        const starLevels = {};
        new Set([...Object.keys(lStars), ...Object.keys(rStars)]).forEach((id) => {
          const lv = Math.max(1, Math.min(5, Math.max(Number(lStars[id]) || 1, Number(rStars[id]) || 1)));
          if (lv > 1) starLevels[id] = lv;
        });
        const bossTickets = Math.max(0, Number(
          newerR.bossTickets != null ? newerR.bossTickets : (olderR.bossTickets != null ? olderR.bossTickets : 0)
        ) || 0);
        const claimedPrizesSet = new Set([
          ...(Array.isArray(lr.claimedPrizes) ? lr.claimedPrizes : []),
          ...(Array.isArray(rr.claimedPrizes) ? rr.claimedPrizes : [])
        ]);
        const mergeItems = (nIt, oIt) => {
          const nObj = (nIt && typeof nIt === 'object' && !Array.isArray(nIt)) ? nIt : null;
          const oObj = (oIt && typeof oIt === 'object' && !Array.isArray(oIt)) ? oIt : null;
          const src = nObj || oObj || {};
          return {
            potion_ult: Math.max(0, Number(src.potion_ult) || 0),
            charm_shield: Math.max(0, Number(src.charm_shield) || 0),
            candy_crit: Math.max(0, Number(src.candy_crit) || 0)
          };
        };
        rpg = {
          xp: Math.max(Number(lr.xp) || 0, Number(rr.xp) || 0),
          coins: Math.max(0, Number(newerR.coins) || 0),
          owned: Array.from(ownedSet),
          equipped: mergeEquipped(newerR.equipped, olderR.equipped),
          monstersDefeated: Math.max(Number(lr.monstersDefeated) || 0, Number(rr.monstersDefeated) || 0),
          tickets: Math.max(0, Number(newerR.tickets) || 0),
          unlockedCases: Array.from(unlockedSet),
          solvedCases: Array.from(solvedSet),
          casesBonusAwarded: Boolean(lr.casesBonusAwarded || rr.casesBonusAwarded),
          graduatedProgress: Math.max(0, Math.min(2, Number(newerR.graduatedProgress) || 0)),
          bossTickets,
          bossCleared: Array.from(bossClearedSet),
          starLevels,
          arenaBonusAwarded: Boolean(lr.arenaBonusAwarded || rr.arenaBonusAwarded),
          dailyClaims: mergeDailyClaims(lr.dailyClaims, rr.dailyClaims),
          items: mergeItems(newerR.items, olderR.items),
          claimedPrizes: Array.from(claimedPrizesSet),
          updatedAt: Math.max(Number(lr.updatedAt) || 0, Number(rr.updatedAt) || 0)
        };
      }
    }

    const out = {
      version: 3,
      records,
      history,
      daily,
      prefs,
      updatedAt: Math.max(Number(l.updatedAt) || 0, Number(r.updatedAt) || 0)
    };
    if (rpg) out.rpg = rpg;
    return out;
  }

  function setStatus(msg, tone) {
    const el = document.getElementById('sync-status-msg');
    if (!el) return;
    el.textContent = msg;
    el.className = 'sync-status' + (tone ? ` is-${tone}` : '');
  }

  function updateBadge(stateOverride) {
    const btn = document.getElementById('btn-sync');
    if (!btn) return;
    const cfg = loadConfig();
    btn.classList.remove('synced', 'syncing', 'sync-error');
    if (stateOverride === 'syncing') {
      btn.classList.add('syncing');
      btn.textContent = '☁️ 同步中…';
      return;
    }
    if (stateOverride === 'error') {
      btn.classList.add('sync-error');
      btn.textContent = '☁️ 同步失敗';
      return;
    }
    if (isConfigured(cfg)) {
      btn.classList.add('synced');
      const hhmm = formatTimeHHMM(cfg.lastSyncAt);
      btn.textContent = hhmm ? `☁️ 已同步 ${hhmm}` : '☁️ 已綁定';
    } else {
      btn.textContent = '☁️ 雲端同步';
    }
  }

  function httpErrorMessage(status) {
    if (status === 401) return 'Token 無效或已過期，請重新產生勾選 gist 權限的 Token。';
    if (status === 403) return '權限不足（請確認 Token 有勾選 gist）或請求太頻繁，請稍後再試。';
    if (status === 404) return '找不到這個 Secret Gist，請確認 Gist ID 是否正確。';
    return `雲端連線失敗（HTTP ${status}），請檢查網路後重試。`;
  }

  async function syncNow(direction, opts) {
    const dir = direction === 'pull' ? 'pull' : 'both';
    const silent = Boolean(opts && opts.silent);
    const cfg = loadConfig();

    if (!isConfigured(cfg)) {
      const msg = '尚未設定 Secret Gist ID 與 Token，請先展開「進階設定」綁定，或直接使用下方「一鍵複製／貼上進度文字」。';
      setStatus(msg, 'warn');
      if (!silent) openModal();
      return { ok: false, error: msg };
    }
    if (syncInFlight) {
      pendingSyncDir = (pendingSyncDir === 'both' || dir === 'both') ? 'both' : 'pull';
      return { ok: false, error: '同步進行中（已排隊自動重試）' };
    }

    syncInFlight = true;
    updateBadge('syncing');
    setStatus(dir === 'pull' ? '正在從雲端下載並合併進度…' : '正在與雲端雙向合併並上傳…', 'info');

    try {
      const headers = {
        Authorization: `Bearer ${cfg.token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      };
      const getRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`, {
        method: 'GET',
        headers,
        cache: 'no-store'
      });
      if (!getRes.ok) {
        throw new Error(httpErrorMessage(getRes.status));
      }
      const gist = await getRes.json();
      const files = (gist && gist.files) || {};
      let targetFile = files[GIST_FILENAME];
      if (!targetFile) {
        // Guard: NEVER fall back to lucy_hot_pack.json as the progress file!
        const names = Object.keys(files).filter((n) => n !== HOT_PACK_FILENAME);
        const jsonName = names.find((n) => n.toLowerCase().endsWith('.json')) || names[0];
        if (jsonName) targetFile = files[jsonName];
      }

      // v5.0 Dual-channel: isolated hot-pack pull from lucy_hot_pack.json (bad JSON never breaks progress sync!)
      const hotFile = files[HOT_PACK_FILENAME];
      if (hotFile && window.App && typeof window.App.applyHotPack === 'function') {
        try {
          let hotRaw = hotFile.content || '';
          if (hotFile.truncated && hotFile.raw_url) {
            const hRes = await fetch(hotFile.raw_url, { cache: 'no-store' });
            if (hRes.ok) hotRaw = await hRes.text();
          }
          if (hotRaw && hotRaw.trim()) {
            const hotObj = JSON.parse(hotRaw);
            window.App.applyHotPack(hotObj, { persist: true });
          }
        } catch (hotErr) {
          console.warn('Hot pack load skipped:', hotErr);
        }
      }

      let remoteData = {};
      if (targetFile) {
        let rawContent = targetFile.content || '';
        if (targetFile.truncated && targetFile.raw_url) {
          const rawRes = await fetch(targetFile.raw_url, { cache: 'no-store' });
          if (rawRes.ok) rawContent = await rawRes.text();
        }
        if (rawContent && rawContent.trim()) {
          try {
            remoteData = JSON.parse(rawContent);
          } catch (_) {
            throw new Error('雲端檔案內容不是合法 JSON，為避免覆蓋已中止同步。');
          }
        }
      }

      const localData = (window.App && typeof window.App.getProgress === 'function')
        ? window.App.getProgress()
        : { version: 3, records: {}, history: [], daily: {} };
      const prePatchUpdatedAt = Number(localData && localData.updatedAt) || 0;
      const merged = mergeProgress(localData, remoteData);

      if (dir !== 'pull') {
        merged.updatedAt = Date.now();
        const patchRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`, {
          method: 'PATCH',
          headers: Object.assign({}, headers, { 'Content-Type': 'application/json' }),
          body: JSON.stringify({
            files: {
              [GIST_FILENAME]: {
                content: JSON.stringify(merged)
              }
            }
          })
        });
        if (!patchRes.ok) {
          throw new Error(httpErrorMessage(patchRes.status));
        }
      }

      // Race-condition safeguard: re-merge against LIVE local state so in-flight quiz answers are NEVER erased!
      const liveLocal = (window.App && typeof window.App.getProgress === 'function')
        ? window.App.getProgress()
        : merged;
      const liveUpdatedAt = Number(liveLocal && liveLocal.updatedAt) || 0;
      const finalMerged = mergeProgress(liveLocal, merged);
      if (dir !== 'pull' && liveUpdatedAt > prePatchUpdatedAt) {
        pendingSyncDir = 'both';
      }

      if (window.App && typeof window.App.applyExternalProgress === 'function') {
        window.App.applyExternalProgress(finalMerged);
      }

      cfg.lastSyncAt = Date.now();
      saveConfig(cfg);
      updateBadge();

      const recCount = Object.keys(finalMerged.records || {}).length;
      const histCount = (finalMerged.history || []).length;
      const actionLabel = dir === 'pull' ? '已從雲端下載並合併' : '已雙向合併並上傳雲端';
      setStatus(`✅ ${actionLabel}（${formatTimeHHMM(cfg.lastSyncAt)}）！累計 ${recCount} 題作答紀錄、${histCount} 次測驗。`, 'ok');
      return { ok: true, merged: finalMerged };
    } catch (e) {
      const msg = (e && e.message) ? e.message : '同步失敗，請稍後再試。';
      updateBadge('error');
      setStatus(`⚠️ ${msg}`, 'error');
      return { ok: false, error: msg };
    } finally {
      syncInFlight = false;
      if (pendingSyncDir) {
        const nextDir = pendingSyncDir;
        pendingSyncDir = null;
        setTimeout(() => { syncNow(nextDir, { silent: true }); }, 150);
      }
    }
  }

  function scheduleAutoSync() {
    const cfg = loadConfig();
    if (!isConfigured(cfg) || !cfg.autoSync) return;
    if (autoSyncTimer) clearTimeout(autoSyncTimer);
    autoSyncTimer = setTimeout(() => {
      autoSyncTimer = null;
      syncNow('both', { silent: true });
    }, AUTO_SYNC_DEBOUNCE_MS);
  }

  function consumeBindHash() {
    const hash = window.location.hash || '';
    const m = hash.match(/^#bind=(.+)$/);
    if (!m) return false;
    try {
      const decoded = base64ToUtf8(decodeURIComponent(m[1]));
      const obj = JSON.parse(decoded);
      const gistId = extractGistId(obj && obj.g);
      const token = String((obj && obj.t) || '').trim();
      if (!gistId || !token) return false;
      const existing = loadConfig();
      saveConfig({
        gistId,
        token,
        autoSync: true,
        lastSyncAt: existing.gistId === gistId ? existing.lastSyncAt : 0
      });
      // Immediately strip credentials from the URL bar and history
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      updateBadge();
      return true;
    } catch (_) {
      return false;
    }
  }

  function hydrateModalFields() {
    const cfg = loadConfig();
    const idEl = document.getElementById('sync-gist-id');
    const tokEl = document.getElementById('sync-token');
    const autoEl = document.getElementById('sync-auto');
    const detEl = document.getElementById('sync-setup-details');
    const bindBtn = document.getElementById('btn-sync-copy-bind');
    const discBtn = document.getElementById('btn-sync-disconnect');

    if (idEl) idEl.value = cfg.gistId || '';
    if (tokEl) {
      tokEl.value = '';
      tokEl.placeholder = cfg.token ? '已儲存金鑰（留空代表沿用）' : '貼上 ghp_... 或 github_pat_...（僅需 gist 權限）';
    }
    if (autoEl) autoEl.checked = cfg.autoSync !== false;
    if (detEl) detEl.open = !isConfigured(cfg);
    if (bindBtn) bindBtn.disabled = !isConfigured(cfg);
    if (discBtn) discBtn.disabled = !isConfigured(cfg);

    if (isConfigured(cfg)) {
      const hhmm = formatTimeHHMM(cfg.lastSyncAt);
      setStatus(hhmm ? `目前已綁定雲端 Gist（上次同步：${hhmm}）。` : '目前已綁定雲端 Gist，點上方按鈕即可立即同步！', 'ok');
    } else {
      setStatus('尚未綁定雲端 Gist。可展開下方「進階設定」綁定一次，或直接用「一鍵複製進度文字」傳進度！', 'info');
    }
  }

  function openModal() {
    const modal = document.getElementById('sync-modal');
    if (!modal) return;
    hydrateModalFields();
    modal.classList.remove('hidden');
  }

  function closeModal() {
    const modal = document.getElementById('sync-modal');
    if (modal) modal.classList.add('hidden');
  }

  async function saveConfigFromModal() {
    const existing = loadConfig();
    const idInput = (document.getElementById('sync-gist-id') || {}).value || '';
    const tokInput = ((document.getElementById('sync-token') || {}).value || '').trim();
    const autoChecked = document.getElementById('sync-auto') ? document.getElementById('sync-auto').checked : true;

    const gistId = extractGistId(idInput);
    const token = tokInput || existing.token;

    if (!gistId) {
      setStatus('⚠️ 請填入正確的 Secret Gist ID（32 碼英數）或完整 Gist 網址。', 'error');
      return;
    }
    if (!token) {
      setStatus('⚠️ 請貼上 GitHub Gist-only Token。', 'error');
      return;
    }

    saveConfig({ gistId, token, autoSync: autoChecked, lastSyncAt: existing.gistId === gistId ? existing.lastSyncAt : 0 });
    hydrateModalFields();
    const res = await syncNow('both');
    if (res && res.ok) {
      const detEl = document.getElementById('sync-setup-details');
      if (detEl) detEl.open = false;
      const tokEl = document.getElementById('sync-token');
      if (tokEl) tokEl.value = '';
    }
  }

  function toggleAutoSync() {
    const cfg = loadConfig();
    const el = document.getElementById('sync-auto');
    if (!el) return;
    cfg.autoSync = Boolean(el.checked);
    saveConfig(cfg);
    if (cfg.autoSync && isConfigured(cfg)) {
      setStatus('已開啟「作答後自動背景同步」。', 'ok');
    } else if (!cfg.autoSync) {
      setStatus('已暫停自動同步，仍可隨時手動點擊上方按鈕同步。', 'info');
    }
  }

  function clearConfig() {
    if (!confirm('確定要解除這台裝置的雲端同步綁定嗎？（不會刪除本機或雲端的作答紀錄）')) return;
    if (autoSyncTimer) {
      clearTimeout(autoSyncTimer);
      autoSyncTimer = null;
    }
    try { localStorage.removeItem(SYNC_CONFIG_KEY); } catch (_) {}
    updateBadge();
    hydrateModalFields();
    setStatus('已解除本機雲端綁定（Gist 與 Token 已從這台裝置清除）。', 'info');
  }

  async function copyTextSafe(text, promptLabel) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback below (iOS Safari non-focus / file://)
    }
    try {
      window.prompt(promptLabel, text);
      return true;
    } catch (_) {
      return false;
    }
  }

  async function copyBindLink() {
    const cfg = loadConfig();
    if (!isConfigured(cfg)) {
      setStatus('⚠️ 請先儲存 Gist ID 與 Token，才能產生一鍵綁定連結。', 'warn');
      return;
    }
    const payload = utf8ToBase64(JSON.stringify({ g: cfg.gistId, t: cfg.token }));
    const link = `${window.location.origin}${window.location.pathname}#bind=${encodeURIComponent(payload)}`;
    const ok = await copyTextSafe(link, '請複製這條一鍵綁定連結（含私人金鑰，請勿公開分享）：');
    if (ok) {
      setStatus('✅ 已複製「一鍵綁定連結」！傳到平板或電腦點開即可自動綁定（金鑰會自動從網址列清除）。', 'ok');
    }
  }

  async function copyProgressText() {
    if (!window.App || typeof window.App.getProgress !== 'function') return;
    const text = JSON.stringify(window.App.getProgress());
    const box = document.getElementById('sync-paste-box');
    if (box) box.value = text;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setStatus('✅ 已複製進度文字！可直接貼到 LINE 傳到電腦或另一台裝置合併。', 'ok');
        return;
      }
    } catch (_) {}
    if (box) {
      box.focus();
      box.select();
      try {
        if (document.execCommand('copy')) {
          setStatus('✅ 已複製進度文字！可直接貼到 LINE 傳到電腦或另一台裝置合併。', 'ok');
          return;
        }
      } catch (_) {}
    }
    setStatus('進度文字已顯示在下方文字框中，請長按全選複製。', 'info');
  }

  function pasteProgressText() {
    const box = document.getElementById('sync-paste-box');
    const raw = box ? box.value.trim() : '';
    if (!raw) {
      setStatus('⚠️ 請先在文字框內貼上從另一台裝置複製的進度文字。', 'warn');
      return;
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (_) {
      setStatus('⚠️ 格式錯誤：不是合法的進度 JSON 文字，請確認有完整複製。', 'error');
      return;
    }
    if (!parsed || typeof parsed !== 'object' || !parsed.records || typeof parsed.records !== 'object' || Array.isArray(parsed.records)) {
      setStatus('⚠️ 內容缺少學習紀錄欄位（records），請確認是本系統複製的進度文字。', 'error');
      return;
    }
    const localData = (window.App && typeof window.App.getProgress === 'function')
      ? window.App.getProgress()
      : { version: 3, records: {}, history: [], daily: {} };
    const merged = mergeProgress(localData, parsed);
    if (window.App && typeof window.App.applyExternalProgress === 'function') {
      window.App.applyExternalProgress(merged);
    }
    if (box) box.value = '';
    const recCount = Object.keys(merged.records || {}).length;
    const histCount = (merged.history || []).length;
    setStatus(`✅ 合併成功！目前累計 ${recCount} 題作答紀錄、${histCount} 次測驗。`, 'ok');
    scheduleAutoSync();
    alert(`合併成功！已安全合併兩邊的作答紀錄（目前累計 ${recCount} 題紀錄、${histCount} 次測驗）。`);
  }

  function init() {
    const boundFromUrl = consumeBindHash();
    updateBadge();
    const modal = document.getElementById('sync-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
    if (boundFromUrl || isConfigured()) {
      // Auto pull & merge quietly on page open so every bound device sees the latest progress
      syncNow('pull', { silent: true });
    }
  }

  window.CloudSync = {
    init,
    isConfigured,
    getConfig: loadConfig,
    mergeProgress,
    consumeBindHash,
    syncNow,
    scheduleAutoSync,
    openModal,
    closeModal,
    saveConfigFromModal,
    toggleAutoSync,
    clearConfig,
    copyBindLink,
    copyProgressText,
    pasteProgressText
  };
})();
