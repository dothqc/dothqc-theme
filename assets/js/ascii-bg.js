(function () {
  const canvas = document.getElementById('home-ascii-bg');
  if (!canvas || !canvas.dataset.src) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Measured geometry of assets/dothq.jpeg (overridable via data-* attributes)
  const IMG_CX = parseFloat(canvas.dataset.cx) || 0.5115;
  const IMG_CY = parseFloat(canvas.dataset.cy) || 0.491;
  const IMG_R = parseFloat(canvas.dataset.r) || 0.292;
  const WORD = canvas.dataset.word || 'dothqc';
  const WORD_LEN = WORD.length;
  const BG_RAMP = [' ', '.', '\u00b7', ':', '-', '~'];
  const SHADOW_RAMP = ['.', ':', '-', '+'];
  const MONO_STACK =
    '"JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

  let imgData = null;
  let imgW = 0;
  let imgH = 0;

  // Cached layout state (updated only on init / resize)
  let vw = 0;
  let vh = 0;
  let cols = 0;
  let rows = 0;
  let cellW = 8;
  let cellH = 14;
  let normalFont = '';
  let boldFont = '';
  let colMask = null;
  let colPx = null;
  let rowPy = null;
  let baseCx = 0;
  let baseCy = 0;
  let spherePxR = 0;
  let scale = 1;
  let active = false;
  let isLight = document.documentElement.dataset.theme === 'light';

  // Pointer state (smoothly damped)
  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let mouseX = 0.5;
  let mouseY = 0.5;
  let hasPointer = false;

  // Animation state
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId = 0;
  let resizeTimer = 0;
  let lastTimestamp = 0;
  let elapsed = 0;

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
    const s = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return s * s * (3 - 2 * s);
  }

  function sampleLuminance(u, v) {
    const x = clamp((u * (imgW - 1)) | 0, 0, imgW - 1);
    const y = clamp((v * (imgH - 1)) | 0, 0, imgH - 1);
    const idx = (y * imgW + x) << 2;
    return (0.299 * imgData[idx] + 0.587 * imgData[idx + 1] + 0.114 * imgData[idx + 2]) / 255;
  }

  function rgbaStr(r0, g0, b0, r1, g1, b1, t, alpha) {
    const r = (r0 + (r1 - r0) * t + 0.5) | 0;
    const g = (g0 + (g1 - g0) * t + 0.5) | 0;
    const b = (b0 + (b1 - b0) * t + 0.5) | 0;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha.toFixed(3) + ')';
  }

  function updateLayout() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    if (vw <= 0 || vh <= 0) {
      active = false;
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    canvas.style.width = vw + 'px';
    canvas.style.height = vh + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const contentEl = document.querySelector('.home-content');
    const fallbackWidth = Math.min(vw, 768);
    const rect = contentEl
      ? contentEl.getBoundingClientRect()
      : { left: (vw - fallbackWidth) * 0.5, right: (vw + fallbackWidth) * 0.5 };

    const rightMargin = vw - rect.right;
    if (rightMargin < 160) {
      active = false;
      ctx.clearRect(0, 0, vw, vh);
      return;
    }

    active = true;
    const safeLeft = rect.left + 8;
    const safeRight = rect.right - 8;
    const feather = Math.min(64, Math.max(20, rightMargin * 0.16));

    const fontSize = rightMargin < 340 ? 11 : rightMargin < 480 ? 12 : 13;
    cellW = Math.round(fontSize * 0.62);
    cellH = Math.round(fontSize * 1.12);
    cols = Math.ceil(vw / cellW) + 1;
    rows = Math.ceil(vh / cellH) + 1;

    normalFont = '400 ' + fontSize + 'px ' + MONO_STACK;
    boldFont = '600 ' + fontSize + 'px ' + MONO_STACK;

    colMask = new Float32Array(cols);
    colPx = new Float32Array(cols);
    for (let col = 0; col < cols; col++) {
      const px = col * cellW + cellW * 0.5;
      colPx[col] = px;
      let mask = 0;
      if (px < safeLeft) {
        mask = 1 - smoothstep(safeLeft - feather, safeLeft, px);
      } else if (px > safeRight) {
        mask = smoothstep(safeRight, safeRight + feather, px);
      }
      colMask[col] = mask;
    }

    rowPy = new Float32Array(rows);
    for (let row = 0; row < rows; row++) {
      rowPy[row] = row * cellH + cellH * 0.5;
    }

    baseCx = rect.right + rightMargin * 0.48;
    baseCy = vh * 0.5;
    spherePxR = Math.min(rightMargin * 0.38, vh * 0.30, 210);
    scale = spherePxR / IMG_R;
  }

  function renderFrame(t) {
    if (!imgData || !active) return;

    ctx.clearRect(0, 0, vw, vh);
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';

    // Smooth pointer easing
    if (hasPointer) {
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;
    }

    // Gentle levitation of the centered-in-margin sphere
    const levitationPhase = Math.sin(t * 0.85);
    const screenCx = baseCx + Math.cos(t * 0.55) * spherePxR * 0.015;
    const screenCy = baseCy + levitationPhase * spherePxR * 0.045;
    const shadowScale = 1 - 0.04 * levitationPhase;
    const shadowAlphaScale = 1 - 0.14 * levitationPhase;

    // 3D moving specular light direction
    const lightX = -0.45 + Math.cos(t * 0.45) * 0.14 + (hasPointer ? (mouseX - 0.5) * 0.28 : 0);
    const lightY = -0.45 + Math.sin(t * 0.6) * 0.12 + (hasPointer ? (mouseY - 0.5) * 0.24 : 0);
    const lightLen = Math.hypot(lightX, lightY, 0.78);
    const lx = lightX / lightLen;
    const ly = lightY / lightLen;
    const lz = 0.78 / lightLen;

    const pointerPx = mouseX * vw;
    const pointerPy = mouseY * vh;

    let currentFont = '';

    for (let row = 0; row < rows; row++) {
      const py = rowPy[row];
      const vSphere = IMG_CY + (py - screenCy) / scale;
      const sampleVSphere = clamp(vSphere, 0, 1);

      // Shadow vertical coordinate coupled to resting center + subtle contraction
      const vShadow = IMG_CY + (py - baseCy) / (scale * shadowScale);
      const sampleVShadow = clamp(vShadow, 0, 1);

      const normY = py / vh;

      for (let col = 0; col < cols; col++) {
        const sideMask = colMask[col];
        if (sideMask <= 0.01) continue;

        const px = colPx[col];
        const uSphere = IMG_CX + (px - screenCx) / scale;
        const dx = uSphere - IMG_CX;
        const dy = vSphere - IMG_CY;
        const dist = Math.hypot(dx, dy);

        let ch = '';
        let color = '';
        let targetFont = normalFont;

        if (dist <= IMG_R) {
          // 3D sphere formed from gently drifting "dothqc" text
          const nx = dx / IMG_R;
          const ny = dy / IMG_R;
          const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));

          const lon = Math.atan2(nx, Math.max(0.15, nz)) + t * 0.32;
          const charShift = Math.floor((lon / (Math.PI * 2)) * 18);
          const wordIdx = (((col - charShift) % WORD_LEN) + WORD_LEN) % WORD_LEN;
          ch = WORD[wordIdx];

          const baseLum = sampleLuminance(clamp(uSphere, 0, 1), sampleVSphere);
          const baseT = clamp((baseLum - 0.03) / 0.34, 0, 1);

          // Moving specular + surface fluid shimmer
          const ndotl = Math.max(0, nx * lx + ny * ly + nz * lz);
          const shimmer = 0.06 * Math.sin(nx * 3.0 - t * 1.1 + Math.cos(ny * 2.5 + t * 0.7));
          const shade = clamp(baseT * 0.65 + Math.pow(ndotl, 1.8) * 0.42 + shimmer, 0, 1);
          const rimBoost = dist / IMG_R > 0.91 ? 0.10 : 0;

          if (!isLight) {
            const alpha = clamp((0.36 + 0.56 * Math.pow(shade, 0.85) + rimBoost) * sideMask, 0, 0.95);
            if (shade < 0.5) {
              color = rgbaStr(66, 61, 55, 138, 176, 214, shade * 2, alpha);
            } else {
              color = rgbaStr(138, 176, 214, 230, 225, 216, (shade - 0.5) * 2, alpha);
            }
            if (shade > 0.48) targetFont = boldFont;
          } else {
            const alpha = clamp((0.82 - 0.36 * shade + rimBoost) * sideMask, 0, 0.86);
            if (shade < 0.5) {
              color = rgbaStr(34, 32, 29, 43, 76, 111, shade * 2, alpha);
            } else {
              color = rgbaStr(43, 76, 111, 133, 126, 116, (shade - 0.5) * 2, alpha);
            }
            if (shade < 0.38 || dist / IMG_R > 0.91) targetFont = boldFont;
          }
        } else {
          // Coupled cast shadow ellipse below/right of the levitating ball
          const uShadow = IMG_CX + (px - baseCx) / (scale * shadowScale);
          const shadowLum = sampleLuminance(clamp(uShadow, 0, 1), sampleVShadow);
          const inShadowZone =
            shadowLum < 0.18 &&
            vShadow > IMG_CY + IMG_R * 0.42 &&
            uShadow > IMG_CX - IMG_R * 0.5 &&
            uShadow < IMG_CX + IMG_R * 1.65;

          if (inShadowZone) {
            const depth = clamp((0.18 - shadowLum) / 0.16, 0, 1);
            const sIdx = Math.min(SHADOW_RAMP.length - 1, Math.floor(depth * SHADOW_RAMP.length));
            ch = SHADOW_RAMP[sIdx];
            if (!isLight) {
              const alpha = clamp(lerp(0.18, 0.40, depth) * sideMask * shadowAlphaScale, 0, 0.48);
              color = 'rgba(138,176,214,' + alpha.toFixed(3) + ')';
            } else {
              const alpha = clamp(lerp(0.15, 0.32, depth) * sideMask * shadowAlphaScale, 0, 0.40);
              color = 'rgba(34,32,29,' + alpha.toFixed(3) + ')';
            }
          } else {
            // 2-octave domain-warped fluid current across left & right side margins
            let warp = 0;
            if (hasPointer) {
              const mdx = px - pointerPx;
              const mdy = py - pointerPy;
              const mdist2 = mdx * mdx + mdy * mdy;
              if (mdist2 < 90000) {
                warp = (1 - mdist2 / 90000) * 1.25;
              }
            }

            const w1 = Math.sin(px * 0.0085 - py * 0.0065 + t * 0.9 + warp);
            const w2 = Math.cos(px * 0.0055 + py * 0.0095 - t * 0.65 + w1 * 0.85);
            const w3 = Math.sin((px - py) * 0.004 + t * 0.45 + w2 * 0.6);
            const fluid = w1 * 0.45 + w2 * 0.35 + w3 * 0.20;

            const diagLum = clamp(0.88 * (1 - (px / vw) * 0.55 - (1 - normY) * 0.45), 0.04, 0.94);
            const field = clamp(diagLum * 0.72 + (fluid * 0.5 + 0.5) * 0.34, 0, 0.99);

            const gIdx = Math.min(BG_RAMP.length - 1, Math.floor(field * BG_RAMP.length));
            ch = BG_RAMP[gIdx];
            if (ch === ' ') continue;

            if (!isLight) {
              const alpha = clamp(lerp(0.09, 0.30, field) * sideMask, 0, 0.36);
              color = rgbaStr(66, 61, 55, 138, 176, 214, field, alpha);
            } else {
              const alpha = clamp(lerp(0.24, 0.09, field) * sideMask, 0, 0.28);
              color = rgbaStr(43, 76, 111, 133, 126, 116, field, alpha);
            }
          }
        }

        if (targetFont !== currentFont) {
          ctx.font = targetFont;
          currentFont = targetFont;
        }
        ctx.fillStyle = color;
        ctx.fillText(ch, col * cellW, row * cellH);
      }
    }
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTimestamp = 0;
  }

  function tick(timestamp) {
    rafId = 0;
    if (!imgData || !active || document.hidden) return;

    if (lastTimestamp === 0) {
      lastTimestamp = timestamp;
    }
    const dt = Math.min(0.05, Math.max(0, (timestamp - lastTimestamp) * 0.001));
    lastTimestamp = timestamp;
    elapsed += dt;

    renderFrame(elapsed);

    if (!reducedMotionQuery.matches) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function startOrRenderOnce() {
    stopLoop();
    if (!imgData || !active) return;

    if (reducedMotionQuery.matches) {
      renderFrame(elapsed);
    } else if (!document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  const img = new Image();
  img.onload = function () {
    imgW = img.naturalWidth || 160;
    imgH = img.naturalHeight || 160;
    const offscreen = document.createElement('canvas');
    offscreen.width = imgW;
    offscreen.height = imgH;
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!offCtx) return;
    offCtx.drawImage(img, 0, 0, imgW, imgH);
    imgData = offCtx.getImageData(0, 0, imgW, imgH).data;
    updateLayout();
    startOrRenderOnce();
  };
  img.src = canvas.dataset.src;

  window.addEventListener(
    'resize',
    function () {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        updateLayout();
        startOrRenderOnce();
      }, 100);
    },
    { passive: true }
  );

  window.addEventListener(
    'mousemove',
    function (e) {
      if (vw <= 0 || vh <= 0) return;
      targetMouseX = clamp(e.clientX / vw, 0, 1);
      targetMouseY = clamp(e.clientY / vh, 0, 1);
      hasPointer = true;
    },
    { passive: true }
  );

  document.addEventListener('dothqc:theme-change', function (e) {
    isLight =
      e && e.detail && e.detail.theme
        ? e.detail.theme === 'light'
        : document.documentElement.dataset.theme === 'light';
    if (reducedMotionQuery.matches || !rafId) {
      renderFrame(elapsed);
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopLoop();
    } else {
      startOrRenderOnce();
    }
  });

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', startOrRenderOnce);
  }
})();
