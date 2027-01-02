/**
 * 平板觸控計算草稿紙 2.0++ (iPad ProMotion / 透明穿透 / 橫屏分屏 / 田字格手寫 / 防掌觸)
 * 升級項目：
 * - 增量繪製（120Hz 絲滑不卡頓）、Retina DPR 清晰筆跡
 * - activePointerId 單筆鎖定與手掌寬度過濾（防手掌誤觸斷筆）
 * - 「👆 穿透點題」模式：保留畫面上的直式算式，同時可以滑題或點擊答案
 * - 「✍️ 田字格手寫」模式：支援國語答錯國字淡灰浮水印描寫練習
 * - 統一 900px 橫屏分屏斷點，旋轉螢幕自動安全切換不截斷
 */
(function () {
  const Scratchpad = {
    open: false,
    mode: 'overlay', // 'overlay' | 'dock' | 'solid' | 'grid'
    passthrough: false,
    tool: 'pen',     // 'pen' | 'eraser'
    color: '#1E293B',
    lineWidth: 3.5,
    drawing: false,
    activePointerId: null,
    cachedRect: null,
    strokes: [],
    currentStroke: null,
    watermarkText: '',
    canvas: null,
    ctx: null,
    bgCanvas: null,
    bgCtx: null,
    modal: null,

    init() {
      this.modal = document.getElementById('scratchpad-modal');
      this.canvas = document.getElementById('scratchpad-canvas');
      this.bgCanvas = document.getElementById('scratchpad-bg-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      if (this.bgCanvas) this.bgCtx = this.bgCanvas.getContext('2d');

      const getNormPos = (e) => {
        const rect = this.cachedRect || this.canvas.getBoundingClientRect();
        return {
          x: (e.clientX - rect.left) / Math.max(rect.width, 1),
          y: (e.clientY - rect.top) / Math.max(rect.height, 1)
        };
      };

      const start = (e) => {
        if (this.passthrough) return;
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        // Palm rejection: ignore huge touch contact (>52px) or secondary finger while writing
        if (e.pointerType === 'touch' && ((e.width && e.width > 52) || (e.height && e.height > 52))) return;
        if (this.activePointerId !== null && e.pointerId !== this.activePointerId) return;

        e.preventDefault();
        this.activePointerId = e.pointerId !== undefined ? e.pointerId : 0;
        this.cachedRect = this.canvas.getBoundingClientRect();
        if (this.canvas.setPointerCapture && e.pointerId !== undefined) {
          try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
        }
        this.drawing = true;
        const p = getNormPos(e);
        this.currentStroke = {
          tool: this.tool,
          color: this.color,
          width: this.tool === 'eraser' ? 24 : this.lineWidth,
          points: [p]
        };
        this.strokes.push(this.currentStroke);
        this.drawSegment(this.currentStroke, p, p);
      };

      const move = (e) => {
        if (!this.drawing || !this.currentStroke) return;
        if (e.pointerId !== undefined && this.activePointerId !== null && e.pointerId !== this.activePointerId) return;
        e.preventDefault();
        const prev = this.currentStroke.points[this.currentStroke.points.length - 1];
        const next = getNormPos(e);
        this.currentStroke.points.push(next);
        this.drawSegment(this.currentStroke, prev, next);
      };

      const end = (e) => {
        if (e && e.pointerId !== undefined && this.activePointerId !== null && e.pointerId !== this.activePointerId) return;
        this.drawing = false;
        this.activePointerId = null;
        this.currentStroke = null;
        this.cachedRect = null;
      };

      this.canvas.addEventListener('pointerdown', start, { passive: false });
      this.canvas.addEventListener('pointermove', move, { passive: false });
      this.canvas.addEventListener('pointerup', end);
      this.canvas.addEventListener('pointercancel', end);
      this.canvas.addEventListener('lostpointercapture', end);
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);

      let resizeTimer = null;
      const handleResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (this.open) {
            this.applyLayout();
            this.resizeAndRedraw();
          }
        }, 90);
      };
      window.addEventListener('resize', handleResize);
      window.addEventListener('orientationchange', handleResize);
    },

    drawSegment(st, p1, p2) {
      if (!this.ctx || !this.canvas) return;
      const rect = this.cachedRect || this.canvas.getBoundingClientRect();
      const w = rect.width, h = rect.height;
      this.ctx.save();
      if (st.tool === 'eraser') {
        this.ctx.globalCompositeOperation = 'destination-out';
        this.ctx.strokeStyle = 'rgba(0,0,0,1)';
      } else {
        this.ctx.globalCompositeOperation = 'source-over';
        this.ctx.strokeStyle = st.color;
      }
      this.ctx.lineWidth = st.width;
      this.ctx.lineCap = 'round';
      this.ctx.lineJoin = 'round';
      this.ctx.beginPath();
      this.ctx.moveTo(p1.x * w, p1.y * h);
      this.ctx.lineTo(p2.x * w + (p1 === p2 ? 0.4 : 0), p2.y * h + (p1 === p2 ? 0.4 : 0));
      this.ctx.stroke();
      this.ctx.restore();
    },

    resetPointerState() {
      this.drawing = false;
      this.activePointerId = null;
      this.currentStroke = null;
      this.cachedRect = null;
    },

    drawGridBackground(w, h) {
      const gCtx = this.bgCtx || this.ctx;
      if (!gCtx) return;
      if (this.bgCtx) gCtx.clearRect(0, 0, w, h);
      if (this.mode !== 'grid') return;
      const chars = (this.watermarkText || '').replace(/[^\u4e00-\u9fff]/g, '').slice(0, 3);
      const boxes = Math.max(2, chars.length || 2);
      const boxSize = Math.min(Math.floor((w - 60) / boxes) - 18, Math.floor(h * 0.62), 230);
      const totalW = boxes * boxSize + (boxes - 1) * 20;
      const startX = (w - totalW) / 2;
      const startY = (h - boxSize) / 2;

      gCtx.save();
      for (let i = 0; i < boxes; i++) {
        const x = startX + i * (boxSize + 20);
        const y = startY;
        gCtx.strokeStyle = '#EF4444';
        gCtx.lineWidth = 2;
        gCtx.setLineDash([]);
        gCtx.strokeRect(x, y, boxSize, boxSize);

        // Inner crosshairs (田字格)
        gCtx.strokeStyle = '#FCA5A5';
        gCtx.lineWidth = 1.4;
        gCtx.setLineDash([6, 5]);
        gCtx.beginPath();
        gCtx.moveTo(x + boxSize / 2, y);
        gCtx.lineTo(x + boxSize / 2, y + boxSize);
        gCtx.moveTo(x, y + boxSize / 2);
        gCtx.lineTo(x + boxSize, y + boxSize / 2);
        gCtx.stroke();

        // Optional faint watermark character for tracing!
        if (chars[i]) {
          gCtx.setLineDash([]);
          gCtx.fillStyle = 'rgba(148, 163, 184, 0.28)';
          gCtx.font = `700 ${Math.round(boxSize * 0.72)}px "Kaiti TC", "DFKai-SB", "BiauKai", "PingFang TC", serif`;
          gCtx.textAlign = 'center';
          gCtx.textBaseline = 'middle';
          gCtx.fillText(chars[i], x + boxSize / 2, y + boxSize / 2 + 4);
        }
      }
      gCtx.restore();
    },

    resizeAndRedraw() {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      this.canvas.width = Math.round(rect.width * dpr);
      this.canvas.height = Math.round(rect.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (this.bgCanvas && this.bgCtx) {
        this.bgCanvas.width = Math.round(rect.width * dpr);
        this.bgCanvas.height = Math.round(rect.height * dpr);
        this.bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      this.redraw();
    },

    redraw() {
      if (!this.ctx || !this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      const w = rect.width, h = rect.height;
      this.ctx.clearRect(0, 0, w, h);
      this.drawGridBackground(w, h);

      this.strokes.forEach((st) => {
        if (!st.points || st.points.length === 0) return;
        this.ctx.save();
        if (st.tool === 'eraser') {
          this.ctx.globalCompositeOperation = 'destination-out';
          this.ctx.strokeStyle = 'rgba(0,0,0,1)';
        } else {
          this.ctx.globalCompositeOperation = 'source-over';
          this.ctx.strokeStyle = st.color;
        }
        this.ctx.lineWidth = st.width;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.beginPath();
        const p0 = st.points[0];
        this.ctx.moveTo(p0.x * w, p0.y * h);
        if (st.points.length === 1) {
          this.ctx.lineTo(p0.x * w + 0.4, p0.y * h + 0.4);
        } else {
          for (let i = 1; i < st.points.length; i++) {
            this.ctx.lineTo(st.points[i].x * w, st.points[i].y * h);
          }
        }
        this.ctx.stroke();
        this.ctx.restore();
      });
    },

    toggle(forceState) {
      this.open = typeof forceState === 'boolean' ? forceState : !this.open;
      if (!this.open) {
        this.passthrough = false;
        this.resetPointerState();
      }
      this.applyLayout();
      if (this.open) {
        requestAnimationFrame(() => this.resizeAndRedraw());
      }
    },

    openGridPractice(chars) {
      this.watermarkText = chars || '';
      this.mode = 'grid';
      this.passthrough = false;
      this.strokes = [];
      this.open = true;
      this.applyLayout();
      requestAnimationFrame(() => this.resizeAndRedraw());
    },

    setMode(newMode) {
      this.mode = newMode;
      if (newMode !== 'overlay') this.passthrough = false;
      if (newMode !== 'grid') this.watermarkText = '';
      this.applyLayout();
      requestAnimationFrame(() => this.resizeAndRedraw());
    },

    togglePassthrough() {
      if (this.mode !== 'overlay') this.mode = 'overlay';
      this.passthrough = !this.passthrough;
      this.resetPointerState();
      this.applyLayout();
    },

    applyLayout() {
      if (!this.modal) return;
      // Unified 900px dock breakpoint so iPad Air/Pro portrait (820-834px) never overlaps!
      const isNarrow = window.innerWidth < 900;
      const effectiveMode = (this.mode === 'dock' && isNarrow) ? 'solid' : this.mode;
      const isDock = this.open && effectiveMode === 'dock';
      document.body.classList.toggle('scratch-docked', isDock);
      this.modal.classList.toggle('hidden', !this.open);
      this.modal.classList.toggle('mode-overlay', effectiveMode === 'overlay');
      this.modal.classList.toggle('mode-solid', effectiveMode === 'solid' || effectiveMode === 'grid');
      this.modal.classList.toggle('mode-grid', effectiveMode === 'grid');
      this.modal.classList.toggle('mode-dock', isDock);
      this.modal.classList.toggle('is-passthrough', this.passthrough);

      document.querySelectorAll('[data-scratch-mode]').forEach((b) => {
        b.classList.toggle('active', b.dataset.scratchMode === effectiveMode);
        if (b.dataset.scratchMode === 'dock') b.classList.toggle('hidden', isNarrow);
      });
      const ptBtn = document.getElementById('btn-scratch-pass');
      if (ptBtn) {
        ptBtn.classList.toggle('active', this.passthrough);
        ptBtn.textContent = this.passthrough ? '✍️ 繼續書寫' : '👆 穿透點題';
      }
      this.syncToolButtons();
    },

    setColor(c) {
      this.tool = 'pen';
      this.color = c;
      this.syncToolButtons();
    },

    setTool(t) {
      this.tool = t;
      this.syncToolButtons();
    },

    setThickness(w) {
      this.lineWidth = w;
      this.tool = 'pen';
      this.syncToolButtons();
    },

    syncToolButtons() {
      document.querySelectorAll('[data-scratch-color]').forEach((b) => {
        b.classList.toggle('active', this.tool === 'pen' && b.dataset.scratchColor === this.color);
      });
      document.querySelectorAll('[data-scratch-width]').forEach((b) => {
        b.classList.toggle('active', this.tool === 'pen' && Number(b.dataset.scratchWidth) === this.lineWidth);
      });
      const er = document.getElementById('btn-scratch-eraser');
      if (er) er.classList.toggle('active', this.tool === 'eraser');
    },

    undo() {
      if (this.strokes.length > 0) {
        this.strokes.pop();
        this.redraw();
      }
    },

    clear() {
      this.strokes = [];
      this.redraw();
    }
  };

  window.Scratchpad = Scratchpad;
})();
