// ── 壁纸数据 ─────────────────────────────────────────────

// 手机壁纸: 壁纸1/
var PHONE_WALLPAPERS = [];
(function() {
for (var i = 1; i <= 34; i++) {
    PHONE_WALLPAPERS.push({
      original: '壁纸1/' + i + '.webp',
      embedded: '壁纸1/嵌入/' + i + '.webp',
      type: 'phone'
    });
  }
})();

// Mac 壁纸: 壁纸2/ (嵌入图按数字编号1~23对应目录排序)
var MAC_WALLPAPERS = [];
(function() {
for (var i = 0; i < 23; i++) {
    MAC_WALLPAPERS.push({
      original: '壁纸2/' + (i + 1) + '.webp',
      embedded: '壁纸2/' + (i + 1) + '.webp',
      type: 'mac'
    });
  }
})();

// ── 当前状态 ─────────────────────────────────────────────
var WALLPAPERS = PHONE_WALLPAPERS;
var WP_TOTAL = WALLPAPERS.length;
var WP_CURRENT = 0;
function isMobile() { return window.innerWidth <= 768; }

// ── 主逻辑 ───────────────────────────────────────────────
(function() {
  console.log('[壁纸] 初始化...');
  try {
    var track = document.getElementById('wp-track');
    var viewport = document.getElementById('wp-viewport');
    var counter = document.getElementById('wp-counter');
    var downloadBtn = document.getElementById('wp-download');

    if (!track) { console.warn('[壁纸] 找不到 #wp-track'); return; }

    // ── 分类 Tabs 切换 ─────────────────────────────────────
    (function() {
      var tabsContainer = document.getElementById('wp-tabs');
      if (!tabsContainer) return;
      tabsContainer.addEventListener('click', function(e) {
      try {
        var btn = e.target.closest('.wp-tab');
        if (!btn) return;
        var curType = WALLPAPERS === PHONE_WALLPAPERS ? 'phone' : 'mac';
        if (btn.dataset.type === curType) return;
        tabsContainer.querySelectorAll('.wp-tab').forEach(function(t) {
          t.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        switchTo(btn.dataset.type);
      } catch(e) { console.error("[壁纸] 切换错误:", e); }
      });
    })();

   function switchTo(type) {
     var was = WALLPAPERS;
     WALLPAPERS = type === 'mac' ? MAC_WALLPAPERS : PHONE_WALLPAPERS;
     if (WALLPAPERS === was) return;
     WP_TOTAL = WALLPAPERS.length;
     WP_CURRENT = 0;
      // 1. 淡出当前内容
      track.classList.add('switching');
      setTimeout(function() {
        // 2. 重建 DOM（此时 track 已不可见）
        renderTrack();
        if (counter) counter.textContent = '1 / ' + WP_TOTAL;
        var dotsWrap = document.querySelector('.wp-dots');
        if (dotsWrap) {
          dotsWrap.innerHTML = '';
          for (var i = 0; i < WP_TOTAL; i++) {
            var dot = document.createElement('span');
            dot.className = 'wp-dot' + (i === 0 ? ' active' : '');
            dot.dataset.index = i;
            dot.addEventListener('click', function() {
              goTo(parseInt(this.dataset.index));
            });
            dotsWrap.appendChild(dot);
          }
        }
        setTrack(1, 0, false);
        // 清除 setTrack 设置的 inline transition，让 CSS class 接管 opacity 过渡
        track.style.transition = '';
        var slides = track.querySelectorAll('.wp-slide');
        if (slides[1]) slides[1].classList.add('active');
        // 3. 淡入新内容（双重 rAF，等 DOM 布局完成）
        requestAnimationFrame(function() {
          requestAnimationFrame(function() {
            track.classList.remove('switching');
          });
        });
      }, 300);
    }

    // ── 渲染幻灯片 ────────────────────────────────────────
    function renderTrack() {
      if (!track) return;
      var items = [WALLPAPERS[WP_TOTAL - 1]].concat(WALLPAPERS).concat([WALLPAPERS[0]]);
      track.innerHTML = '';
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var slide = document.createElement('div');
        slide.className = 'wp-slide' + (i === 1 ? ' active' : '');
        if (item.type === 'mac') slide.className += ' wp-slide-mac';
        var card = document.createElement('div');
        card.className = 'wp-card';
        // 手机框 / MacBook 框
        var frame = document.createElement('div');
        frame.className = item.type === 'mac' ? 'wp-mac-frame' : 'wp-phone-frame';
        var frameImg = document.createElement('img');
      frameImg.loading = 'lazy';
      frameImg.decoding = 'async';
      frameImg.alt = '壁纸预览';
        frameImg.style.cssText = 'opacity:0;transition:opacity 0.4s ease';
        frameImg.onload = function() { this.style.opacity = '1'; };
        frameImg.onerror = function() { this.style.opacity = '0.6'; this.style.filter = 'grayscale(0.8)'; };
        /* mobile: mac壁纸用压缩图 */
        var embedSrc = item.embedded;
        if (isMobile() && item.type === 'mac') {
          embedSrc = embedSrc.replace('嵌入/', '嵌入-mobile/');
        }
        frameImg.src = embedSrc;
        frame.appendChild(frameImg);
        card.appendChild(frame);
        var wrapper = document.createElement('div');
        wrapper.className = 'wp-original-wrapper';
        var fullImg = document.createElement('img');
        fullImg.className = 'wp-original-img';
      fullImg.loading = 'lazy';
      fullImg.decoding = 'async';
      fullImg.alt = '壁纸原图';
        fullImg.style.cssText = 'opacity:0;transition:opacity 0.4s ease 0.1s';
        fullImg.onload = function() { this.style.opacity = '1'; };
        fullImg.onerror = function() { this.style.opacity = '0.6'; this.style.filter = 'grayscale(0.8)'; };
        fullImg.src = item.original;
        wrapper.appendChild(fullImg);
        card.appendChild(wrapper);
        slide.appendChild(card);
        track.appendChild(slide);
      }
      var slideW = getSlideWidth();
      var allSlides = track.querySelectorAll('.wp-slide');
      for (var s = 0; s < allSlides.length; s++) {
        allSlides[s].style.minWidth = '0';
        allSlides[s].style.width = slideW + 'px';
      }
      track.style.width = (allSlides.length * slideW) + 'px';
    }

    renderTrack();

    // ── 导航 ─────────────────────────────────────────────
    function getSlideWidth() {
      return viewport ? viewport.clientWidth : window.innerWidth;
    }

    function setTrack(index, extraPx, useTransition) {
      var slideW = getSlideWidth();
      var offset = index * slideW + (extraPx || 0);
      if (useTransition) {
        track.style.transition = 'transform 0.5s cubic-bezier(0.19,1,0.22,1)';
      } else {
        track.style.transition = 'none';
      }
      track.style.transform = 'translateX(' + (-offset) + 'px)';
    }

    function updateUI(realIndex) {
      var slides = track.querySelectorAll('.wp-slide');
      for (var s = 0; s < slides.length; s++) {
        slides[s].classList.remove('active');
      }
      void slides[0].offsetHeight;
      slides[realIndex].classList.add('active');
      void slides[realIndex].offsetHeight;

      var info = document.querySelector('.wp-info');
      if (info) {
        info.style.animation = 'none';
        void info.offsetHeight;
        info.style.animation = '';
      }

      if (counter) counter.textContent = (WP_CURRENT + 1) + ' / ' + WP_TOTAL;
      updateDots(WP_CURRENT);
    }

    function goTo(index, smooth) {
      var slides = track.querySelectorAll('.wp-slide');
      var totalSlides = slides.length;
      if (totalSlides < 3) return;

      if (index < 0) index = WP_TOTAL - 1;
      if (index >= WP_TOTAL) index = 0;

      var prevReal = WP_CURRENT;
      WP_CURRENT = index;
      var target = index + 1;
      var slideW = getSlideWidth();

      if (smooth !== false) {
        if (prevReal === 0 && index === WP_TOTAL - 1) {
          track.style.transition = 'none';
          track.style.transform = 'translateX(0px)';
          void track.offsetHeight;
        } else if (prevReal === WP_TOTAL - 1 && index === 0) {
          track.style.transition = 'none';
          track.style.transform = 'translateX(' + (-(totalSlides - 1) * slideW) + 'px)';
          void track.offsetHeight;
        }
        track.style.transition = 'transform 0.5s cubic-bezier(0.19,1,0.22,1)';
      } else {
        track.style.transition = 'none';
      }

      track.style.transform = 'translateX(' + (-target * slideW) + 'px)';
      preloadAdjacent(index);
      updateUI(target);
    }

    // ── 预加载相邻壁纸 ────────────────────────────
    function preloadAdjacent(idx) {
      [-1, 1].forEach(function(offset) {
        var i = (idx + offset + WP_TOTAL) % WP_TOTAL;
        var wp = WALLPAPERS[i];
        if (wp) {
          var p = new Image();
          p.src = wp.original;
        }
      });
    }

    // ── 拖拽 ─────────────────────────────────────────────
    var isDragging = false;
    var dragStartX = 0;
    var dragStartY = 0;
    var dragStartOffset = 0;

    function startDrag(clientX, clientY) {
      dragStartY = clientY || 0;
      isDragging = true;
      dragStartX = clientX;
      var tr = getComputedStyle(track).transform;
      var m = tr.match(/matrix\(([^)]+)\)/);
      dragStartOffset = m
        ? Number.parseFloat(m[1].split(', ')[4])
        : -(WP_CURRENT + 1) * getSlideWidth();
      track.style.transition = 'none';
      track.style.cursor = 'grabbing';
      document.body.style.userSelect = 'none';
    }

    function moveDrag(clientX, clientY) {
      if (!isDragging) return;
      var deltaX = clientX - dragStartX;
      track.style.transform = 'translateX(' + (dragStartOffset + deltaX) + 'px)';
    }

    function endDrag(clientX, clientY) {
      if (!isDragging) return;
      isDragging = false;
      track.style.cursor = '';
      document.body.style.userSelect = '';
      var deltaX = clientX - dragStartX;
      var slideW = getSlideWidth();
      var threshold = Math.max(30, slideW * 0.15);
      if (deltaX < -threshold) {
        goTo(WP_CURRENT + 1);
      } else if (deltaX > threshold) {
        goTo(WP_CURRENT - 1);
      } else {
        goTo(WP_CURRENT, true);
      }
    }

    var dragContainer = document.querySelector('.wp-browser') || track;
    dragContainer.addEventListener('touchstart', function(e) { try { startDrag(e.touches[0].clientX, e.touches[0].clientY); } catch(e) { console.error('[壁纸] touch错误:', e); } }, { passive: true });
    dragContainer.addEventListener('touchmove', function(e) { try {
      if (isDragging) e.preventDefault();
      moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    } catch(e) { console.error('[壁纸] touchmove错误:', e); } }, { passive: false });
    dragContainer.addEventListener('touchend', function(e) { try { endDrag(e.changedTouches[0].clientX, e.changedTouches[0].clientY); } catch(e) { console.error('[壁纸] touch错误:', e); } }, { passive: true });
    dragContainer.addEventListener('mousedown', function(e) {
      startDrag(e.clientX, e.clientY);
      e.preventDefault();
    });
    document.addEventListener('mousemove', function(e) {
      if (isDragging) { e.preventDefault(); moveDrag(e.clientX, e.clientY); }
    });
    document.addEventListener('mouseup', function(e) {
      if (isDragging) endDrag(e.clientX, e.clientY);
    });

    // ── 按钮事件 ──────────────────────────────────────────
    var prevBtn = document.getElementById('wp-prev');
    var nextBtn = document.getElementById('wp-next');
    if (prevBtn) prevBtn.addEventListener('click', function() { try { goTo(WP_CURRENT - 1); } catch(e) { console.error('[壁纸] 导航错误:', e); } });
    if (nextBtn) nextBtn.addEventListener('click', function() { try { goTo(WP_CURRENT + 1); } catch(e) { console.error('[壁纸] 导航错误:', e); } });

    // ── 键盘事件 ──────────────────────────────────────────
    document.addEventListener('keydown', function(e) {
      try {
      if (e.key === 'ArrowLeft') goTo(WP_CURRENT - 1);
      if (e.key === 'ArrowRight') goTo(WP_CURRENT + 1);
      } catch(e) { console.error("[壁纸] 键盘错误:", e); }
    });

    // ── 下载 ──────────────────────────────────────────────
    if (downloadBtn) {
      downloadBtn.addEventListener('click', function() {
        var a = document.createElement('a');
        a.href = WALLPAPERS[WP_CURRENT].original;
        a.download = WALLPAPERS[WP_CURRENT].original.split('/').pop();
        a.click();
      });
    }


    // ── 壁纸点击放大预览（嵌入图 + 原图） ────────────────
    document.querySelector('.wp-browser')?.addEventListener('click', function(e) {
      var img = e.target.closest('.wp-original-img');
      // 点击嵌入预览图（手机壳 / MacBook框）也进入 lightbox
      if (!img) {
        var el = e.target;
        if (el.tagName === 'IMG') {
          el = el.closest('.wp-phone-frame, .wp-mac-frame');
          if (el) img = e.target;
        }
      }
      if (!img || !img.src) return;
      var base = window.location.origin;
      var allOriginals = WALLPAPERS.map(function(w) {
        return base + '/' + w.original;
      });
      if (typeof window.__lightboxOpen === 'function') {
        window.__lightboxOpen(allOriginals[WP_CURRENT], allOriginals, '');
      }
    });

    // ── 圆点指示器 ────────────────────────────────────────
    function createDots() {
      var info = document.querySelector('.wp-info');
      if (!info) return;
      var dotsWrap = document.createElement('div');
      dotsWrap.className = 'wp-dots';
      for (var i = 0; i < WP_TOTAL; i++) {
        var dot = document.createElement('span');
        dot.className = 'wp-dot' + (i === 0 ? ' active' : '');
        dot.dataset.index = i;
        dot.addEventListener('click', function() { try { goTo(parseInt(this.dataset.index)); } catch(e) { console.error('[壁纸] 圆点错误:', e); } });
        dotsWrap.appendChild(dot);
      }
      info.insertBefore(dotsWrap, info.firstChild);
    }

    function updateDots(index) {
      var dots = document.querySelectorAll('.wp-dot');
      for (var i = 0; i < dots.length; i++) {
        dots[i].classList.toggle('active', i === index);
      }
    }

    createDots();

    // ── 初始定位 ──────────────────────────────────────────
    setTrack(1, 0, false);
    if (counter) counter.textContent = '1 / ' + WP_TOTAL;

    window.__wpBrowserInitialized = true;
    console.log('[壁纸] 初始化完成');
  } catch (e) {
   console.error('[壁纸] 初始化失败:', e.message, e.stack);
  }
})();
