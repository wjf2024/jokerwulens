// ==========================================================
//   JW·PHOTO · 摄影作品集（轻量版）
//   保留轨道画廊(OrbitGallery) + 球面相册(DomeGallery) 核心交互
// ==========================================================

// ── 常量 ──────────────────────────────────────────────────
const CATEGORIES = [
 { id: 'city', name: '城市风光', dir: '城市风光' },
  { id: 'nature', name: '自然风光', dir: '自然风光' },
  { id: 'people', name: '人文纪事', dir: '人文纪事' },
  { id: 'arch', name: '建筑摄影', dir: '建筑摄影' },
  { id: 'life', name: '生活记录', dir: '生活记录' },
];
window.__CATEGORIES = CATEGORIES;

const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => [...((c || document).querySelectorAll(s))];
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const imgPath = (p) => p ? p.replace(/\.(jpg|jpeg)$/i, '.webp') : p;

// ── 数据加载 ──────────────────────────────────────────────
async function loadFile(url) {
  for (let attempt = 0; attempt <= 1; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (e) {
      if (attempt === 0) {
        console.warn(`[warn] Retrying ${url}:`, e.message);
        await new Promise(r => setTimeout(r, 1000));
        continue;
      }
      console.warn(`[warn] Failed to load ${url}:`, e.message);
      return '';
    }
  }
}

async function loadGalleryAPI() {
  if (window.__galleryFetchPromise) return window.__galleryFetchPromise;
  window.__galleryFetchPromise = (async () => {
    try {
      const res = await fetch('/api/gallery');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      for (const key in data) {
       if (Array.isArray(data[key])) {
         data[key] = data[key]
           .filter(f => !(typeof f === 'string' ? f : (f.name || '')).startsWith('.'))
           .map(f => imgPath(typeof f === 'string' ? f : f.name));
       }
      }
      return data;
    } catch (e) {
      console.warn('[warn] Gallery API failed:', e.message);
      const fallback = getHardcodedGallery();
      for (const key in fallback) {
        if (Array.isArray(fallback[key])) fallback[key] = fallback[key].map(f => imgPath(f));
      }
      return fallback;
    }
  })();
  return window.__galleryFetchPromise;
}

function getHardcodedGallery() {
  const g = {
    '城市风光': ['1.29hk max.JPG', '2026.2.9.JPG', '316c7359b62f493cba0013f47b31de67.JPG', '5b094121f1004d96b552392664f8df33.JPG', '9.4jiangwan.JPG', 'CJW_2624-已增强-NR 拷贝.JPG', 'DJI_0019-已增强-NR 拷贝jz.JPG', 'DJI_0119-已增强-NR 拷贝.JPG', 'DJI_20251009061604_0298_D-已增强-NR 拷贝.JPG', 'DSC_0237.JPG', 'DSC_0442 拷贝.JPG', 'DSC_0704.JPG', 'IMG_4565.JPG', 'IMG_4566.JPG', 'IMG_4568.JPG', 'IMG_4571.JPG', 'IMG_4573.JPG', 'IMG_4575.JPG', 'IMG_4576.JPG', 'IMG_4577.JPG', 'IMG_4580.JPG', 'IMG_4582.JPG', 'IMG_4584.JPG', 'IMG_4585.JPG', 'IMG_4587.JPG', 'IMG_4589.JPG', 'IMG_4591.JPG', 'IMG_4592.JPG', 'IMG_4594.JPG', 'IMG_4595.JPG', 'IMG_4599.JPG', 'IMG_4603.JPG', 'IMG_4604.JPG', 'IMG_4606.JPG', 'IMG_4609.JPG', 'IMG_4610.JPG', 'IMG_4611.JPG', 'IMG_4613.JPG', 'IMG_4614.JPG', 'IMG_4615.JPG', 'IMG_4616.JPG', 'IMG_4617.JPG', 'IMG_4618.JPG', 'IMG_4619.JPG', 'IMG_4620.JPG', 'IMG_4622.JPG', 'IMG_4625.JPG', 'IMG_4629.JPG', 'IMG_4636.JPG', 'IMG_4639.JPG', 'IMG_4640.JPG', 'IMG_4641.JPG', 'IMG_4642.JPG', 'IMG_4647.JPG', 'IMG_4648.JPG', 'IMG_4649.JPG', 'IMG_4650.JPG', '_1001143 拷贝.JPG', '_6663193-已增强-NR 拷贝.JPG', '_WJF0059 拷贝.JPG', '_WJF0556-编辑 拷贝.JPG', '_WJF1072-已增强-NR 拷贝.JPG', '_WJF5210 拷贝.JPG', '_WJF5232 拷贝.JPG', '_WJF5334 拷贝.JPG', '_WJF5344 拷贝.JPG', '_WJF5729-已增强-NR 拷贝.JPG', '_WJF7701-已增强-NR 拷贝max.JPG', '_WJF7854 拷贝.JPG', '_WJF8343 拷贝.JPG', '_WJF8449-已增强-NR 拷贝.JPG', '_WJF9081-已增强-NR 拷贝.JPG', '_WJF9237-已增强-NR 拷贝.JPG', '_WJF9866-已增强-NR 拷贝.JPG', '_WJF9882-已增强-NR 拷贝.JPG', '_WJF9894 拷贝.JPG', '_WJF9900-已增强-NR-恢复的 拷贝.JPG', 'mmexport1684650930180 (1)_9245018076713 (1).JPG', 'mmexport1685201523036.JPG', 'mmexport1685247614052 (1).JPG', 'mmexport1688875638374.JPG', '未标题-1 拷贝 2.JPG', '未标题-2eeeeeeeeeeeee.JPG'],
    '自然风光': ['13471695424224_.pic_hd-拷贝.jpg', 'DJI_0001 拷贝.jpg', 'DJI_0007 拷贝.jpg', 'DJI_0010-已增强 拷贝.jpg', 'DJI_0022 拷贝.jpg', 'DJI_0053-已增强-NR 拷贝.jpg', 'DJI_0129-已增强 拷贝.jpg', 'DJI_0147-已增强666-编辑 拷贝.jpg', 'DJI_0215 拷贝.jpg', 'DJI_0281-已增强-NR 拷贝.jpg', 'DJI_0299 拷贝.jpg', 'DJI_0392-已增强-已增强-NR 拷贝.jpg', 'DJI_0395 拷贝.jpg', 'DJI_0410-已增强-NR 拷贝.jpg', 'DJI_20250503082814_0491_D-已增强-NR 拷贝.jpg', 'DSC_0084 拷贝.jpg', 'DSC_0105 拷贝.jpg', 'DSC_0340 (1).JPG', 'DSC_8035 拷贝.jpg', 'DSC_8041 拷贝.jpg', 'DSC_8047 拷贝.jpg', 'DSC_8060 拷贝.jpg', 'IMG_4585.JPG', 'IMG_4607.JPG', 'IMG_4608.JPG', 'IMG_4621.JPG', 'IMG_4623.JPG', 'IMG_4627.JPG', 'IMG_4628.JPG', 'IMG_4631.JPG', 'IMG_4632.JPG', 'IMG_4633.JPG', 'IMG_4645.JPG', '_WJF9519 拷贝.jpg', 'mmexport1684650930180 (1)_9245018076713 (1).JPG', '未标题-1 2拷贝.jpg', '未标题-1 拷贝的副本.jpg', '未标题-14 拷贝.jpg'],
    '人文纪事': ['5b094121f1004d96b552392664f8df33.JPG', '88.23上海静安寺.jpg', '9.1新湖公园.jpg', 'IMG_4569.JPG', 'IMG_4570.JPG', 'IMG_4574.JPG', 'IMG_4583.JPG', 'IMG_4590.JPG', 'IMG_4593.JPG', 'IMG_4621.JPG', 'IMG_4634.JPG', 'IMG_4643.JPG', 'IMG_4644.JPG', 'IMG_4646.JPG', '_WJF0068 拷贝.jpg', '_WJF0109 拷贝.jpg', '_WJF5327 拷贝.jpg', '_WJF5740 拷贝.JPG', '_WJF5780 拷贝.JPG', '_WJF5829 拷贝.JPG', '_WJF6721.jpg', '_WJF6722.jpg', '_WJF6723.jpg', '_WJF6761.jpg', '_WJF6773 拷贝.jpg', '_WJF6774 拷贝.jpg', '_WJF6774.jpg', '_WJF6793.jpg', '_WJF6803.jpg', '_WJF6817.jpg', '_WJF6830.jpg', '_WJF7135-已增强-NR 拷贝.jpg', '_WJF7397 拷贝.jpg', '_WJF7679 拷贝.jpg', '_WJF7684 拷贝.jpg', '_WJF8217 拷贝.JPG', '_WJF8313-已增强-NR 拷贝.JPG', '_WJF8357-已增强-NR 拷贝.JPG', '_WJF8382-已增强-NR 拷贝.JPG', '_WJF9465 拷贝.jpg', '_WJF9470 拷贝.jpg', '_WJF9478 拷贝.jpg', '_WJF9484 拷贝.jpg', '_WJF9488 拷贝.jpg', '_WJF9510 拷贝.jpg', '_WJF9530 拷贝.jpg', '_WJF9542 拷贝.jpg', '_WJF9546 拷贝.jpg', '_WJF9553 拷贝.jpg', '_WJF9562 拷贝.jpg', '_WJF9573 拷贝.jpg', '_WJF9574 拷贝.jpg', '_WJF9604 拷贝.jpg', '_WJF9620 拷贝.jpg', '_WJF9624 拷贝.jpg', '_WJF9628.jpg', '_WJF9636 拷贝.jpg', '_WJF9637 拷贝.jpg', '_WJF9640 拷贝.jpg', '_WJF9646 拷贝.jpg', '_WJF9647 拷贝.jpg', '_WJF9651 拷贝.jpg', 'asdf 拷贝.jpg', '未标题-1-恢复的 拷贝.jpg'],
    '建筑摄影': ['8.16-WJF3507-香港扫街min.jpg', 'IMG_4563.JPG', 'IMG_4564.JPG', 'IMG_4578.JPG', 'IMG_4581.JPG', 'IMG_4596.JPG', 'IMG_4597.JPG', 'IMG_4598.JPG', 'IMG_4601.JPG', 'IMG_4602.JPG', 'IMG_4620.JPG', 'IMG_4637.JPG', '_WJF3117-已增强-NR 拷贝.jpg', '_WJF3153-已增强-NR 拷贝.jpg', '_WJF3577-已增强-NR 拷贝.jpg', '_WJF3611-已增强-NR 拷贝.jpg', '_WJF3630-已增强-NR 拷贝.jpg', '_WJF3650-已增强-NR 拷贝.jpg', '_WJF3672 拷贝.jpg', '_WJF3697-已增强-NR 拷贝.jpg', '_WJF4330-已增强-NR 拷贝.jpg', '_WJF4367-已增强-NR 拷贝.jpg', '_WJF4390-已增强-NR  拷贝.jpg', '_WJF4390-已增强-NR 拷贝.jpg', '_WJF4431 拷贝.jpg', '_WJF4749-已增强-NR 拷贝.jpg', '_WJF5119-已增强-NR 拷贝.jpg', '_WJF5130 拷贝.jpg', '_WJF5141 拷贝.jpg', '_WJF5149 拷贝.JPG', '_WJF5161-已增强-NR 拷贝.jpg', '_WJF5170 拷贝.JPG', '_WJF5174 拷贝.jpg', '_WJF5223 拷贝.jpg', '_WJF5228 拷贝.jpg', '_WJF5253-已增强-NR 拷贝.JPG', '_WJF5257 拷贝.jpg', '_WJF5261 拷贝.JPG', '_WJF5275 拷贝.JPG', '_WJF5286 拷贝.JPG', '_WJF8434-已增强-NR 拷贝.JPG'],
    '生活记录': ['DSC00371 拷贝.jpg', 'DSC00780-已增强-NR 拷贝.jpg', 'DSC05352.JPG', 'DSC05373.JPG', 'DSC06098.JPG', 'DSC06134.JPG', 'DSC06136.JPG', 'DSC06797.JPG', 'DSC_0107 0.jpg', 'DSC_0154 拷贝.jpg', 'DSC_0296 (1)_33944461616695_edit_76997227293458.JPG', 'IMG_0037.jpg', 'IMG_0055.jpg', 'IMG_0176.jpg', 'IMG_4586.JPG', 'IMG_4600.JPG', 'IMG_4612.JPG', 'IMG_4635.JPG', 'IMG_4653.JPG', 'IMG_4654.JPG', 'IMG_4655.JPG', 'PANO_0001-Pano 拷贝.jpg', '_WJF0590.jpg', '_WJF0615.jpg', '_WJF0621.jpg', '_WJF1175 拷贝.jpg', '_WJF5316 拷贝.jpg', '_WJF5354 拷贝.jpg', '_WJF6440.jpg', '_WJF6441.jpg', '_WJF6443.jpg', '_WJF6448.jpg', '_WJF6536.jpg', '_WJF6543.jpg', '_WJF6548.jpg', '_WJF6558.jpg', '_WJF7135-已增强-NR 拷贝.jpg', '_WJF9201.jpg', '_WJF9210.jpg', '_WJF9212.jpg', '_WJF9213.jpg', '_WJF9223.jpg', '_WJF9226-编辑 拷贝.jpg', '_WJF9228.jpg', '_WJF9235-编辑 拷贝.jpg', '_WJF9241-编辑 拷贝.jpg', '_WJF9258-编辑 拷贝.jpg', '_WJF9991 拷贝.jpg', 'mmexport1665855362759.JPG'],
  };
  return g;
}

// ── 解析工具 ──────────────────────────────────────────────
function parseJourney(text) {
  if (!text.trim()) return [];
  return text.split('---').filter(Boolean).map(block => {
    const lines = block.trim().split('\n').map(l => l.trim()).filter(Boolean);
    const getVal = (prefix) => lines.find(l => l.startsWith(prefix + ':'))?.replace(new RegExp('^' + prefix + ':'), '').trim() || '';
    const getValOrAlt = (primary, alt) => getVal(primary) || getVal(alt);
    return { date: getValOrAlt('日期', '日期'), equip: getValOrAlt('设备', '设备'), img: getValOrAlt('图片', '图片'), title: getValOrAlt('标题', '标题'), momentStory: getValOrAlt('此时故事', '故事'), desc: getValOrAlt('概述', '概述'), params: getValOrAlt('照片参数', '参数') };
  });
}

function parseContact(text) {
  if (!text.trim()) return [];
  return text.split('\n').filter(Boolean).map(l => {
    const idx = l.indexOf(':');
    if (idx === -1) return null;
    return { key: l.slice(0, idx).trim(), val: l.slice(idx + 1).trim() };
  }).filter(Boolean);
}

// ── Hero 背景 ─────────────────────────────────────────────
function initHeroBg() {
  const bg = $('#hero-bg');
  if (!bg) return;
  const video = bg.querySelector('.hero-video');
  if (video) {
    video.play().then(() => video.classList.add('visible')).catch(() => {});
  }
  // 声音切换按钮
  var muteBtn = document.getElementById('hero-mute-btn');
  var bgMusic = document.getElementById('bg-music');
  if (muteBtn && video) {
    var iconOn = muteBtn.querySelector('.mute-icon-on');
    var iconOff = muteBtn.querySelector('.mute-icon-off');
    
    // 初始静音状态
    muteBtn.dataset.muted = 'true';
    video.muted = true;
    video.volume = 1;
    if (iconOn) iconOn.style.display = 'none';
    if (iconOff) iconOff.style.display = '';
    if (bgMusic) { bgMusic.pause(); bgMusic.currentTime = 0; }
    
    setTimeout(function() { muteBtn.classList.add('visible'); }, 1000);
    // 同步显示喇叭提示
    var muteHint = document.getElementById('hero-mute-hint');
    if (muteHint) {
      setTimeout(function() { muteHint.classList.add('visible'); }, 1200);
    }
    
    muteBtn.addEventListener('click', function() {
      // 切换箭头方向后再隐藏提示
      if (muteHint) {
        const arrow = muteHint.querySelector('.hint-arrow');
        if (arrow) {
          // 静音时箭头反向（提示点击打开声音）
          // 开声音时箭头恢复正向
          if (muteBtn.dataset.muted === 'true') {
            arrow.classList.remove('reversed');
          } else {
            arrow.classList.add('reversed');
          }
        }
        // 短暂停留让用户看到方向变化
        setTimeout(function() {
          muteHint.classList.remove('visible');
        }, 500);
      }
      if (muteBtn.dataset.muted === 'true') {
        muteBtn.dataset.muted = 'false';
        video.muted = false;
        if (iconOn) iconOn.style.display = '';
        if (iconOff) iconOff.style.display = 'none';
        video.volume = 0;
        var vol = 0;
        var fadeIn = setInterval(function() {
          vol += 0.01;
          video.volume = vol;
          if (vol >= 0.25) clearInterval(fadeIn);
        }, 50);
        if (bgMusic) {
          bgMusic.currentTime = 0;
          bgMusic.volume = 0;
          bgMusic.play().catch(function(e){});
          var bgVol = 0;
          var bgFadeIn = setInterval(function() {
            bgVol += 0.005;
            bgMusic.volume = Math.min(bgVol, 0.15);
            if (bgVol >= 0.15) clearInterval(bgFadeIn);
          }, 50);
        }
      } else {
        muteBtn.dataset.muted = 'true';
        video.muted = true;
        video.volume = 1;
        if (iconOn) iconOn.style.display = 'none';
        if (iconOff) iconOff.style.display = '';
        if (bgMusic) {
          bgMusic.pause();
          bgMusic.currentTime = 0;
        }
      }
    });
    
    // 离开片头区域自动静音（仅视频，不影响背景音乐）
    var heroSection = document.getElementById('about');
    if (heroSection) {
      var heroObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (!entry.isIntersecting && !video.muted) {
            video.muted = true;
            video.volume = 1;
          }
        });
      }, { threshold: 0 });
      heroObserver.observe(heroSection);
    }
  }
  var targetEl = video || bg.querySelector('.hero-fallback');
  if (!targetEl) return;
  let _scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!_scrollTicking) {
      requestAnimationFrame(() => {
        const progress = Math.min(window.scrollY / window.innerHeight, 1);
        targetEl.style.transform = `scale(${1.02 + progress * 0.08}) translateY(${progress * 25}px)`;
        targetEl.style.filter = `brightness(${1 - progress * 0.15})`;
        if (muteBtn) {
          if (window.scrollY > window.innerHeight) {
            muteBtn.classList.add('btn-hidden');
          } else {
            muteBtn.classList.remove('btn-hidden');
          }
        }
        _scrollTicking = false;
      });
      _scrollTicking = true;
    }
  }, { passive: true });
}

// ── Hero 入场动画（纯 CSS, 无 GSAP）─────────────────────
 
 // ── 文字逐字拆解 ──────────────────────────────────────────
 function initSplitText() {
   var targets = [
     { el: document.querySelector('.hero-credit'), baseDelay: 0.8, stagger: 0.06 },
     { el: document.querySelector('.hero-title'), baseDelay: 1.2, stagger: 0.07 },
   ];
   targets.forEach(function(ref) {
     var el = ref.el, baseDelay = ref.baseDelay, stagger = ref.stagger;
     if (!el) return;
     var text = el.textContent.trim();
     el.textContent = '';
     var chars = text.split('');
     chars.forEach(function(ch, i) {
       var span = document.createElement('span');
       span.className = 'char';
       if (ch === ' ') {
         span.innerHTML = '&nbsp;';
         span.style.display = 'inline';
       } else {
         span.textContent = ch;
       }
       span.style.animationDelay = (baseDelay + i * stagger) + 's';
       el.appendChild(span);
     });
   });
 }
 
 // ── Hero 光尘粒子 ────────────────────────────────────
 function initDustParticles(canvas) {
   if (!canvas) return;
   var ctx = canvas.getContext('2d');
   if (!ctx) return;
 
   var w, h, dpr = window.devicePixelRatio || 1;
   var particles = [];
   var particleCount = 22;
 
   function resize() {
     var r = canvas.getBoundingClientRect();
     w = r.width; h = r.height;
     canvas.width = w * dpr; canvas.height = h * dpr;
     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
   }
 
   for (var pi = 0; pi < particleCount; pi++) {
     particles.push({
       x: Math.random() * window.innerWidth,
       y: Math.random() * window.innerHeight,
       vx: (Math.random() - 0.5) * 0.15,
       vy: -0.08 - Math.random() * 0.12,
       size: 0.8 + Math.random() * 1.5,
       opacity: 0.10 + Math.random() * 0.20,
     });
   }
 
   resize();
   window.addEventListener('resize', resize);
 
  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (var pi2 = 0; pi2 < particles.length; pi2++) {
      var p = particles[pi2];
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(220,225,235,' + (p.opacity * 0.35) + ')';
      ctx.fill();
    }
    requestAnimationFrame(loop);
   }
   loop();
  }
 
function initHeroEntrance() {
  initSplitText();
  initDustParticles(document.getElementById('heroParticles'));
  var subtitle = document.querySelector('.hero-subtitle');
   var actions = document.querySelector('.hero-actions');
  if (subtitle) setTimeout(function() { subtitle.classList.add('visible'); }, 2200);
  if (actions) setTimeout(function() { actions.classList.add('visible'); }, 2500);
}

// ── 滚动揭示动画（IntersectionObserver）──────────────────
function initScrollReveals() {
  // ── Timeline 容器：交错 150ms 触发 ──
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const items = entry.target.querySelectorAll('.tl-item');
        items.forEach((item, i) => {
          setTimeout(() => { item.classList.add('visible'); }, i * 150);
        });
        tlObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
  var timeline = $('#timeline');
  if (timeline) tlObserver.observe(timeline);

  // ── 通用 IntersectionObserver（各板块容器）──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.section-header.reveal, .profile-avatar-col.reveal, #profile-text.reveal, .orbit-canvas, #category-tabs, .dome-gallery-wrapper, .wp-tabs, .contact-grid, .profile-tagline').forEach(el => {
    observer.observe(el);
  });

  // ── 备用：动态添加的 tl-item（渲染晚于 observer 注册）──
  const mo = new MutationObserver(() => {
    const items = document.querySelectorAll('.tl-item:not(.visible)');
    if (!items.length) return;
    const section = document.getElementById('journey');
    if (!section || section.getBoundingClientRect().top > window.innerHeight + 100) return;
    items.forEach((item, i) => {
      setTimeout(() => item.classList.add('visible'), i * 150);
    });
  });
  if (timeline) mo.observe(timeline, { childList: true, subtree: true });
}

// ── 计数动画 ──────────────────────────────────────────────
let countersStarted = false;
function startCounters() {
  if (countersStarted) return;
  countersStarted = true;
  const nums = $$('.stat-num');
  nums.forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const startTime = performance.now();
    const duration = 2800;
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.round((1 - Math.pow(1 - progress, 3)) * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ── 渲染：时间线 ──────────────────────────────────────────
function renderTimeline(entries, showAll) {
  const container = $('#timeline');
  if (!container || !entries.length) return;
  // 手机端折叠：只显示前4张
  var isMobile = window.innerWidth <= 768;
  if (isMobile && !showAll && entries.length > 4) {
    var html = '';
    for (var i = 0; i < 4; i++) {
      var entry = entries[i];
      var imgLeft = i % 2 === 0;
      var imgHtml = entry.img
        ? '<div class="tl-react-mount" data-src="' + encodeURI(entry.img) + '" data-caption="' + (entry.title || entry.date).replace(/"/g, '&quot;') + '"></div>'
        : '';
      var textHtml = '<div class="tl-text">' + (entry.title ? '<div class="tl-title">' + entry.title + '</div>' : '') + (entry.date ? '<div class="tl-date">' + entry.date + '</div>' : '<div class="tl-date tl-date-story">摄影故事</div>') + (entry.equip ? '<div class="tl-equip">' + entry.equip + '</div>' : '') + (entry.momentStory ? '<div class="tl-moment-label">那时我的故事</div><div class="tl-moment-story">' + entry.momentStory + '</div>' : '') + (entry.params ? '<div class="tl-params">' + entry.params + '</div>' : '') + '</div>';
      var imageHtml = '<div class="tl-image">' + imgHtml + '</div>';
      html += '<div class="tl-item reveal ' + (imgLeft ? 'tl-img-left' : 'tl-text-left') + '" data-idx="' + i + '">' + (imgLeft ? imageHtml : textHtml) + (imgLeft ? textHtml : imageHtml) + '</div>';
    }
    html += '<div class="tl-more-wrap"><button class="tl-more-btn" id="tl-more-btn">展开全部旅程</button></div>';
    container.innerHTML = html;
    document.getElementById('tl-more-btn')?.addEventListener('click', function() {
      renderTimeline(entries, true);
    });
    // 挂载倾斜照片组件（前4张）
    window.__mountTiltedCards?.();
    return;
  }
  // 全部显示
  container.innerHTML = entries.map(function(entry, i) {
   var imgLeft = i % 2 === 0;
   var imgHtml = entry.img
      ? '<div class="tl-react-mount" data-src="' + encodeURI(entry.img) + '" data-caption="' + (entry.title || entry.date).replace(/"/g, '&quot;') + '"></div>'
     : '';
  var textHtml = '<div class="tl-text">' + (entry.title ? '<div class="tl-title">' + entry.title + '</div>' : '') + (entry.date ? '<div class="tl-date">' + entry.date + '</div>' : '<div class="tl-date tl-date-story">摄影故事</div>') + (entry.equip ? '<div class="tl-equip">' + entry.equip + '</div>' : '') + (!isMobile && entry.desc ? '<div class="tl-backstory">' + entry.desc + '</div>' : '') + (entry.momentStory ? '<div class="tl-moment-label">那时我的故事</div><div class="tl-moment-story">' + entry.momentStory + '</div>' : '') + (entry.params ? '<div class="tl-params">' + entry.params + '</div>' : '') + '</div>';
   var imageHtml = '<div class="tl-image">' + imgHtml + '</div>';
    return '<div class="tl-item reveal ' + (imgLeft ? 'tl-img-left' : 'tl-text-left') + '" data-idx="' + i + '">' + (imgLeft ? imageHtml : textHtml) + (imgLeft ? textHtml : imageHtml) + '</div>';
  }).join('');
  window.__mountTiltedCards?.();
}
// ── 历程照片挂载（含 3D 倾斜特效） ──────────────────────
window.__mountTiltedCards = function __mountTiltedCards() {
  document.querySelectorAll('.tl-react-mount').forEach(function(mount) {
    if (mount.querySelector('img')) return;
    var rawSrc = decodeURIComponent(mount.getAttribute('data-src') || '');
    if (!rawSrc) return;
    var src = imgPath(rawSrc);
    var caption = mount.getAttribute('data-caption') || '';
    var figure = document.createElement('figure');
    figure.className = 'tilted-card-figure';
    var inner = document.createElement('div');
    inner.className = 'tilted-card-inner';
    var img = document.createElement('img');
    img.className = 'tl-img tilted-card-img';
    img.alt = caption;
    img.loading = 'lazy';
    inner.appendChild(img);
    figure.appendChild(inner);
    mount.appendChild(figure);
    var tempImg = new Image();
    tempImg.onload = function() {
      img.src = src;
      img.classList.add('loaded');
      if (tempImg.naturalHeight > tempImg.naturalWidth) {
        var tlImage = mount.closest('.tl-image');
        if (tlImage) tlImage.classList.add('tl-img-portrait');
      }
    };
    tempImg.onerror = function() {
      if (rawSrc !== src) {
        src = rawSrc;
        var retry = new Image();
        retry.onload = function() { img.src = src; img.classList.add('loaded'); };
        retry.src = rawSrc;
      }
    };
    tempImg.src = src;
    if (window.innerWidth > 640) {
     inner.addEventListener('mousemove', function(e) {
       var r = inner.getBoundingClientRect();
       var x = (e.clientX - r.left) / r.width;
       var y = (e.clientY - r.top) / r.height;
        inner.style.transition = 'none';
       inner.style.transform = 'rotateX(' + ((y - 0.5) * -20) + 'deg) rotateY(' + ((x - 0.5) * 20) + 'deg) scale3d(1.08,1.08,1.08)';
     });
      inner.addEventListener('mouseleave', function() {
        inner.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        inner.style.transform = '';
      });
    }
  });
};

// ── 联系卡片图标 ────────────────────────────────────────
function getContactIcon(key) {
  const k = key.toLowerCase();

  if (k === 'email' || k.includes('邮箱')) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4L12 13 2 4"/><path d="M2 4l10 9 10-9"/></svg>';
  }
  if (k === 'wechat' || k.includes('微信')) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 5C5.36 5 2 7.8 2 11.25c0 1.8.9 3.42 2.36 4.6L3.5 19l3.6-1.6c.85.25 1.77.4 2.74.4"/><path d="M15 11c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"/><path d="M21.5 13.5c0-2.07-1.92-3.75-4.3-3.75-2.37 0-4.3 1.68-4.3 3.75s1.93 3.75 4.3 3.75c.59 0 1.16-.1 1.69-.27L22 19l-1.16-2.07A4.8 4.8 0 0 0 21.5 13.5z"/></svg>';
  }
  if (k === 'instagram' || k.includes('instagram')) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>';
  }
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
}

// ── 渲染：联系信息 ────────────────────────────────────────
function renderContact(entries) {
  const container = $('#contact-grid');
  if (!container) return;
  if (!entries.length) {
    entries = [
      { key: 'Email', val: 'nokien2024@hotmail.com' },
      { key: 'WeChat', val: 'Nokien_bbb' },
      { key: 'Instagram', val: 'https://www.instagram.com/joker_wu.lens' },
    ];
  }
  entries.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'contact-card';
    card.style.transitionDelay = `${i * 120}ms`;

    const keyLower = item.key.toLowerCase();
    let inner = '';
    inner += '<div class="contact-card-icon">' + getContactIcon(item.key) + '</div>';
    inner += '<div class="contact-card-label">' + item.key + '</div>';

    if (keyLower === 'email' || keyLower.includes('邮箱')) {
      inner += '<a class="contact-card-link" href="mailto:' + encodeURIComponent(item.val) + '"><div class="contact-card-value">' + item.val + '</div></a>';
    } else if (keyLower === 'instagram' || keyLower.includes('instagram')) {
      inner += '<a class="contact-card-link" href="' + item.val + '" target="_blank" rel="noopener"><div class="contact-card-value">' + item.val + '</div></a>';
    } else {
      inner += '<div class="contact-card-value">' + item.val + '</div>';
    }
    card.innerHTML = inner;
    container.appendChild(card);

    // 入场动画
    requestAnimationFrame(function() {
      setTimeout(function() {
        card.classList.add('visible');
      }, i * 120);
    });
  });
}

// ── 灯箱（Lightbox）───────────────────────────────────────
function initLightbox() {
  const lb = $('#lightbox');
  const lbImg = $('#lightbox-img');
  const lbCaption = $('#lightbox-caption');
  const closeBtn = $('#lightbox-close');
  const prevBtn = $('#lightbox-prev');
  const nextBtn = $('#lightbox-next');
  let currentImages = [], currentIndex = 0;
  function open(src, images, caption) {
    currentImages = images || [src];
    currentIndex = currentImages.indexOf(src);
    if (currentIndex === -1) currentIndex = 0;
    lbImg.src = src;
    lbCaption.textContent = caption || '';
    lbImg.className = "loading";
    lbImg.onload = function() { this.classList.remove("loading"); this.classList.add("loaded"); };
    lbImg.onerror = function() { this.classList.remove("loading"); };
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateNav();
  }
  window.__lightboxOpen = open;
  function close() { lb.classList.remove('active'); document.body.style.overflow = ''; }
  function goTo(dir) {
    if (currentImages.length < 2) return;
    currentIndex = (currentIndex + dir + currentImages.length) % currentImages.length;
    lbImg.className = "loading";
    lbImg.onload = function() { this.classList.remove("loading"); this.classList.add("loaded"); };
    lbImg.onerror = function() { this.classList.remove("loading"); };
    lbImg.src = currentImages[currentIndex];
    lbCaption.textContent = '';
    updateNav();
  }
  function updateNav() { prevBtn.classList.toggle('hidden', currentImages.length < 2); nextBtn.classList.toggle('hidden', currentImages.length < 2); }
  document.addEventListener('click', (e) => {
    const imgEl = e.target.closest('.tl-img');
    if (!imgEl) return;
    const src = imgEl.getAttribute('src');
    if (src) open(src, [src], '');
  });
  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => goTo(-1));
  nextBtn.addEventListener('click', () => goTo(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') goTo(-1);
    if (e.key === 'ArrowRight') goTo(1);
  });
  /* ── 触摸滑动 ── */
  var wrap = $("#lightbox-img-wrap");
  if (wrap) { var tx=0,ty=0; wrap.addEventListener("touchstart",function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true}); wrap.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){goTo(dx<0?1:-1);}},{passive:true}); }
  /* ── 暗房模式 ── */
  var drBtn=document.getElementById("dark-room-btn");if(drBtn){drBtn.addEventListener("click",function(){document.body.classList.toggle("dark-room");drBtn.classList.toggle("is-dark");});}
}
document.addEventListener('orbit-image-click', (e) => {
  const { src, images } = e.detail;
  if (typeof window.__lightboxOpen === 'function') window.__lightboxOpen(src, images, '');
});
document.addEventListener('dome-image-click', (e) => {
  const { src, images } = e.detail;
  if (typeof window.__lightboxOpen === 'function') window.__lightboxOpen(src, images, '');
});

// ── 滚动追踪 + 导航栏自动隐藏 ──────────────────────────────
function setupScrollTracking() {
  const sections = $$('.section');
  const navLinks = $$('.pill');
  const sectionDots = $$('.section-dot');
  const progress = $('#scroll-progress');
  const nav = document.querySelector('.pill-nav-container');
  let lastScrollY = window.scrollY;
  function updateNav() {
    const scrollY = window.scrollY;
    const winH = window.innerHeight;
    const docH = document.documentElement.scrollHeight;
    progress.style.width = `${Math.min((scrollY / (docH - winH)) * 100, 100)}%`;
    let activeId = null, minDiff = Infinity;
    sections.forEach(s => {
      const diff = Math.abs(s.getBoundingClientRect().top);
      if (diff < minDiff) { minDiff = diff; activeId = s.id; }
    });
    if (activeId) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${activeId}`));
      $$('.mobile-menu-link').forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === `#${activeId}`));
      sectionDots.forEach(d => d.classList.toggle('active', d.dataset.section === activeId));
    }
    // 自动隐藏导航
    if (nav) {
      if (scrollY > 100 && scrollY > lastScrollY + 50) nav.classList.add('nav-hidden');
      else if (scrollY < lastScrollY - 50 || scrollY < 100) nav.classList.remove('nav-hidden');
      lastScrollY = scrollY;
    }
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  window.addEventListener('resize', updateNav, { passive: true });
  updateNav();
}

// ── 平滑滚动 ──────────────────────────────────────────────
function setupNavClicks() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' });
    });
  });
}

// ── 移动端导航 ────────────────────────────────────────────
function setupMobileNav() {
  const hamburger = document.querySelector('.mobile-menu-button');
  const mobileMenu = document.querySelector('.mobile-menu-popover');
  if (!hamburger || !mobileMenu) return;
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('is-open');
    mobileMenu.classList.toggle('is-open');
  });
  mobileMenu.querySelectorAll('.mobile-menu-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
    });
  });
}

// ── PillNav GSAP Hover 动画 ──────────────────────────────
// ── PillNav Hover 动画（纯 CSS，已迁移至 style.css）──
function setupPillNavAnimation() {
  // 动画逻辑已通过 style.css 的 :hover 实现
}

// ── 头像裸眼 3D 倾斜 ────────────────────────────────────
function setupAvatarTilt() {
  const el = document.querySelector('.avatar-ellipse');
  if (!el) return;
  const inner = el.querySelector('.avatar-ellipse-inner');
  const ring = el.querySelector('.avatar-ellipse-ring');
  const shine = el.querySelector('.avatar-shine');
  let springX = { v: 0, pos: 0, target: 0 }, springY = { v: 0, pos: 0, target: 0 };
  function tick() {
    ['x', 'y'].forEach(a => {
      const s = a === 'x' ? springX : springY;
      const acc = (-100 * (s.pos - s.target) - 30 * s.v) / 2;
      s.v += acc * 0.016;
      s.pos += s.v * 0.016;
    });
    if (inner) inner.style.transform = `rotateX(${springX.pos}deg) rotateY(${springY.pos}deg) translateZ(16px)`;
    if (ring) ring.style.transform = `rotateX(${springX.pos * 0.4}deg) rotateY(${springY.pos * 0.4}deg)`;
    if (shine) {
      const sx = 50 + (springY.pos / 14) * 40, sy = 50 - (springX.pos / 14) * 40;
      shine.style.background = `radial-gradient(circle at ${sx}% ${sy}%, rgba(255,255,255,0.15), transparent 60%)`;
      shine.style.opacity = Math.min(1, Math.abs(springX.pos) + Math.abs(springY.pos) / 10);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  let isActive = false;
  el.addEventListener('mouseenter', () => { isActive = true; el.classList.add('is-active'); });
  el.addEventListener('mousemove', (e) => {
    if (!isActive) return;
    const rect = el.getBoundingClientRect();
    const ox = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const oy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    springY.target = ox * 14;
    springX.target = oy * -14;
  });
  el.addEventListener('mouseleave', () => {
    isActive = false; el.classList.remove('is-active');
    springX.target = 0; springY.target = 0;
  });
}

// ═══════════════════════════════════════════════════════════
//   球面相册 DomeGallery (merged from dome-gallery-loader.js)
// ═══════════════════════════════════════════════════════════

const wrapAngleSigned = deg => { if (!Number.isFinite(deg)) return 0; const a = (((deg + 180) % 360) + 360) % 360; return a - 180; };
const DOMEG_DEFAULTS = { segments: 35, fit: 0.5, minRadius: 400, maxRadius: Infinity, padFactor: 0.25, overlayBlurColor: '#120F17', maxVerticalRotationDeg: 25, dragSensitivity: 30, dragDampening: 0.5, enlargeTransitionMs: 300, grayscale: false };

function buildItems(pool, seg) {
  const xCols = Array.from({ length: seg }, (_, i) => -37 + i * 2);
  const evenYs = [-4, -2, 0, 2, 4], oddYs = [-3, -1, 1, 3, 5];
  const coords = xCols.flatMap((x, c) => (c % 2 === 0 ? evenYs : oddYs).map(y => ({ x, y })));
  const totalSlots = coords.length;
  const normalized = pool.map(img => typeof img === 'string' ? { src: img, alt: '' } : img);
  if (normalized.length === 0) return coords.map(c => ({ ...c, src: '', alt: '' }));
  // If we have more images than slots, show only the first totalSlots
  // If we have fewer, repeat images evenly across the sphere but shuffle to avoid adjacency
  const assigned = Array.from({ length: totalSlots }, (_, i) => normalized[i % normalized.length]);
  // Fisher-Yates shuffle so same images aren't adjacent
  for (let i = assigned.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [assigned[i], assigned[j]] = [assigned[j], assigned[i]];
  }
  return coords.map((c, i) => ({ ...c, src: assigned[i].src, alt: assigned[i].alt }));
}

class DomeGallery {
  constructor(container, options = {}) {
    this.container = container;
    this._config = { ...DOMEG_DEFAULTS, ...options };
    this._state = { rotation: { x: 0, y: 0 }, startRot: { x: 0, y: 0 }, startPos: null, isDragging: false, hasMoved: false, isOpening: false, openStartedAt: 0, lastDragEndAt: 0, focusedEl: null, originalTilePos: null, _dragDistance: 0, _dragWasActive: false, _blockNextClick: false };
    this._velocityQueue = []; this._velocityRAF = null;
    this._inertiaRAF = null; this._resizeObserver = null; this._pointerId = null; this._lockedRadius = 520; this._particleRAF = null;
    this._createDOM(); this._bindEvents();
  }
  _createDOM() {
    this.container.innerHTML = '';
    const root = document.createElement('div'); root.className = 'dg-root'; this._root = root;
    const main = document.createElement('div'); main.className = 'dg-main'; this._main = main;
    const stage = document.createElement('div'); stage.className = 'dg-stage'; this._stage = stage;
    const sphere = document.createElement('div'); sphere.className = 'dg-sphere'; this._sphere = sphere;
    stage.appendChild(sphere); main.appendChild(stage);
    const ol1 = document.createElement('div'); ol1.className = 'dg-overlay'; main.appendChild(ol1);
    const ol2 = document.createElement('div'); ol2.className = 'dg-overlay dg-overlay--blur'; main.appendChild(ol2);
    [['top',0],['bottom',1]].forEach(([d]) => { const e = document.createElement('div'); e.className = `dg-edge-fade dg-edge-fade--${d}`; main.appendChild(e); });
    const viewer = document.createElement('div'); viewer.className = 'dg-viewer'; this._viewer = viewer;
    const scrim = document.createElement('div'); scrim.className = 'dg-scrim'; this._scrim = scrim; viewer.appendChild(scrim);
    const frame = document.createElement('div'); frame.className = 'dg-frame'; this._frame = frame; viewer.appendChild(frame);
    main.appendChild(viewer); root.appendChild(main); this.container.appendChild(root);
    this._initDOMSideDecor(); this._initParticles(); setTimeout(() => { if (this._sideLine) this._sideLine.classList.add('animate'); }, 800); this._initResize();
  }
  _initDOMSideDecor() {
    const sl = document.createElement('div'); sl.className = 'dg-side-left'; this._sideLeft = sl;
    const pc = document.createElement('canvas'); this._particleCanvas = pc; sl.appendChild(pc); this.container.appendChild(sl);
    const sr = document.createElement('div'); sr.className = 'dg-side-right'; this._sideRight = sr;
    const ie = document.createElement('div'); ie.className = 'dg-side-info'; this._sideInfoEl = ie;
    ie.innerHTML = '<div class="info-name"></div><div class="info-count"></div>'; sr.appendChild(ie);
    const sline = document.createElement('div'); sline.className = 'dg-side-line'; this._sideLine = sline; sr.appendChild(sline);
    this.container.appendChild(sr);
  }
  _initResize() {
    const ro = new ResizeObserver(entries => {
      const cr = entries[0].contentRect;
      const w = Math.max(1, cr.width), h = Math.max(1, cr.height);
      const minDim = Math.min(w, h);
      let basis = w / h >= 1.3 ? w : minDim;
      let radius = clamp(basis * this._config.fit, this._config.minRadius, Math.min(this._config.maxRadius, h * 1.35));
      this._lockedRadius = Math.round(radius);
      const vp = Math.max(8, Math.round(minDim * this._config.padFactor));
      this._root.style.setProperty('--dg-radius', `${this._lockedRadius}px`);
      this._root.style.setProperty('--dg-viewer-pad', `${vp}px`);
      this._root.style.setProperty('--dg-segments', String(this._config.segments));
      this._root.style.setProperty('--dg-overlay-color', this._config.overlayBlurColor);
      this._root.style.setProperty('--dg-tile-radius', this._config.imageBorderRadius || '30px');
      this._root.style.setProperty('--dg-enlarge-radius', this._config.openedImageBorderRadius || '30px');
      this._root.style.setProperty('--dg-img-filter', this._config.grayscale ? 'grayscale(1)' : 'none');
      this._applyTransform(this._state.rotation.x, this._state.rotation.y);
      this._updateItemsTransform();
    });
    ro.observe(this._root); this._resizeObserver = ro;
  }
 _applyTransform(xDeg, yDeg) { if (this._sphere) { const sx = Number.isFinite(xDeg) ? xDeg : 0; const sy = Number.isFinite(yDeg) ? yDeg : 0; this._sphere.style.transform = `translateZ(calc(var(--dg-radius) * -1)) rotateX(${sx}deg) rotateY(${sy}deg)`; } }
 queueEnterAnimation(delay = 30, startDelay = 80) {
   if (!this._items || !this._items.length) return;
   this._items.forEach((item, i) => {
      setTimeout(() => {
        item.classList.remove('dg-queue');
        item.classList.add('dg-enter');
      }, startDelay + i * delay);
    });
  }
  setImages(imageList) {
    this._images = imageList || [];
    this._renderItems();
    this._state.rotation = { x: 0, y: 0 }; this._applyTransform(0, 0);
  }
  _renderItems() {
    const sphere = this._sphere; sphere.innerHTML = '';
    const items = buildItems(this._images, this._config.segments);
    const unit = 360 / this._config.segments / 2;
    items.forEach((it, i) => {
      const rotY = unit * (it.x + 0.5), rotX = unit * (it.y - 0.5);
      const item = document.createElement('div'); item.className = 'dg-item dg-queue';
      Object.assign(item.dataset, { src: it.src, offsetX: it.x, offsetY: it.y, rotY, rotX });
      item.style.setProperty('--dg-item-queue', `rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(0) scale(0.001)`); item.style.setProperty('--dg-item-enter', `rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(var(--dg-radius))`);
      const w = document.createElement('div'); w.className = 'dg-item__image'; w.setAttribute('role', 'button'); w.setAttribute('tabindex', '0');
      const img = document.createElement('img'); img.src = it.src; img.draggable = false; img.alt = it.alt;
      img.onerror = function () { this.style.opacity = '0'; w.style.background = 'rgba(255,255,255,0.03)'; w.style.borderRadius = '4px'; };
      w.appendChild(img); item.appendChild(w); sphere.appendChild(item);
    });
    this._itemImages = $$('.dg-item__image', sphere); this._items = $$('.dg-item', sphere);
  }
  _updateItemsTransform() {
    if (!this._items) return;
    const unit = 360 / this._config.segments / 2;
    this._items.forEach(item => {
      const ox = parseFloat(item.dataset.offsetX) || 0, oy = parseFloat(item.dataset.offsetY) || 0;
      const rotY = unit * (ox + 0.5), rotX = unit * (oy - 0.5);
      item.dataset.rotY = rotY; item.dataset.rotX = rotX;
      item.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(var(--dg-radius))`;
    });
  }
  _bindEvents() {
    if (!this._main) return;
    // Bind pointer events on window so nothing can block them
    window.addEventListener('pointerdown', (e) => this._onWindowPointerDown(e));
    window.addEventListener('pointermove', (e) => {
      if (this._state.isDragging) this._onPointerMove(e);
    });
    window.addEventListener('pointerup', (e) => {
      if (this._state.isDragging) {
        this._onPointerUp(e);
        this._state._lastPointerUpTime = performance.now();
      }
    });
    // Click handler - block if we just finished dragging
    this._main.addEventListener('click', (e) => {
      if (this._state._blockNextClick) {
        this._state._blockNextClick = false;
        return;
      }
      this._onClick(e);
    });
  }
  _onWindowPointerDown(e) {
    // Only handle if click is inside our container
    if (!this._main || !this._main.contains(e.target)) return;
    if (this._state.isOpening) return;
    this._stopInertia();
    this._velocityQueue = []; this._velocityRAF = null;
    this._state.isDragging = true; this._state.hasMoved = false;
    this._state.startRot = { ...this._state.rotation }; this._state.startPos = { x: e.clientX, y: e.clientY };
    this._pointerId = e.pointerId;
    this._velocityQueue = []; this._trackVelocity(e.clientX, e.clientY);
  }
  _onPointerDown(e) {
    console.log('[DG] pointerDown', e.target.className);
    if (this._state.isOpening) return;
    this._stopInertia();
    this._velocityQueue = []; this._velocityRAF = null;
    this._state.isDragging = true; this._state.hasMoved = false;
    this._state.startRot = { ...this._state.rotation }; this._state.startPos = { x: e.clientX, y: e.clientY };
    this._pointerId = e.pointerId;
    this._velocityQueue = []; this._trackVelocity(e.clientX, e.clientY);

  }
  _onPointerMove(e) {
    if (!this._state.isDragging || !this._state.startPos || this._state.isOpening) return;
    this._trackVelocity(e.clientX, e.clientY);
    const dx = e.clientX - this._state.startPos.x, dy = e.clientY - this._state.startPos.y;
    if (!this._state.hasMoved && dx * dx + dy * dy > 16) this._state.hasMoved = true;
    this._state._dragDistance = Math.sqrt(dx*dx + dy*dy);
    const nextX = clamp(this._state.startRot.x - dy / this._config.dragSensitivity, -this._config.maxVerticalRotationDeg, this._config.maxVerticalRotationDeg);
    const nextY = wrapAngleSigned(this._state.startRot.y + dx / this._config.dragSensitivity);
    if (this._state.rotation.x !== nextX || this._state.rotation.y !== nextY) {
      this._state.rotation = { x: nextX, y: nextY }; this._applyTransform(nextX, nextY);
    }
    if (this._setMouseInfluence && (dx || dy)) this._setMouseInfluence(Math.sign(dx) * Math.min(Math.abs(dx) / 50, 1));

  }
  _onPointerUp(e) {
    if (!this._state.isDragging) return;
    this._state.isDragging = false;
    this._pointerId = null;
    if (this._state.hasMoved) {
      this._state._blockNextClick = true;
      setTimeout(() => { this._state._blockNextClick = false; }, 400);
      if (this._velocityQueue.length >= 3) {
        const recent = this._velocityQueue.slice(-6);
        const avgVx = recent.reduce((s, v) => s + v.vx, 0) / recent.length;
        const avgVy = recent.reduce((s, v) => s + v.vy, 0) / recent.length;
        this._startInertia(avgVx, avgVy);
      }
    }
    this._velocityQueue = []; if (this._velocityRAF) { cancelAnimationFrame(this._velocityRAF); this._velocityRAF = null; }
    this._state.hasMoved = false;
    this._state._dragDistance = 0;
  }
  _trackVelocity(cx, cy) {
    const now = performance.now();
    const last = this._velocityQueue.length > 0 ? this._velocityQueue[this._velocityQueue.length - 1] : null;
    this._velocityQueue.push({ t: now, cx, cy });
    if (this._velocityQueue.length > 20) this._velocityQueue.shift();
    if (last && Number.isFinite(last.cx)) {
      const dt = Math.max(8, now - last.t);
      const vx = (cx - last.cx) / dt * 16;
      const vy = (cy - last.cy) / dt * 16;
      // Store velocity on the latest entry (overwrite)
      this._velocityQueue[this._velocityQueue.length - 1].vx = vx;
      this._velocityQueue[this._velocityQueue.length - 1].vy = vy;
    }
  }
  _stopInertia() { if (this._inertiaRAF) { cancelAnimationFrame(this._inertiaRAF); this._inertiaRAF = null; } }
  _startInertia(vx, vy) {
    let vX = clamp(vx, -2.0, 2.0) * 80, vY = clamp(vy, -2.0, 2.0) * 80, frames = 0;
    const d = clamp(this._config.dragDampening ?? 0.6, 0, 1), fm = 0.92 + 0.07 * d, st = 0.008 - 0.006 * d, mf = Math.round(120 + 380 * d), mv = this._config.maxVerticalRotationDeg;
    this._stopInertia();
    const step = () => {
      vX *= fm; vY *= fm;
      if ((Math.abs(vX) < st && Math.abs(vY) < st) || ++frames > mf) { this._inertiaRAF = null; return; }
      this._state.rotation = { x: clamp(this._state.rotation.x - vY / 200, -mv, mv), y: wrapAngleSigned(this._state.rotation.y + vX / 200) };
      this._applyTransform(this._state.rotation.x, this._state.rotation.y);

      this._inertiaRAF = requestAnimationFrame(step);
    };
    this._inertiaRAF = requestAnimationFrame(step);
  }
  _onClick(e) {
    if (this._state._blockNextClick) return;
    if (this._state.isDragging) return;
    const w = e.target.closest('.dg-item__image');
    if (!w) return;
    const img = w.querySelector('img');
   if (!img || !img.getAttribute('src')) return;
    if (window.innerWidth <= 768) return;
   document.dispatchEvent(new CustomEvent('dome-image-click', {
      detail: { src: img.getAttribute('src'), images: this._images.map(i => typeof i === 'string' ? i : i.src) }
    }));
  } 
  _initParticles() {
    const canvas = this._particleCanvas; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    let particles = []; let w = 0, h = 0; let mi = 0, lastT = 0;
    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1;
      w = r.width; h = r.height; canvas.width = w * dpr; canvas.height = h * dpr; canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const cp = () => ({ x: Math.random() * w, y: h + Math.random() * 40, speed: 0.12 + Math.random() * 0.18, wobble: Math.random() * Math.PI * 2, wobbleSpeed: 0.002 + Math.random() * 0.004, wobbleAmp: 4 + Math.random() * 8, size: 0.5 + Math.random() * 1.2, opacity: 0.08 + Math.random() * 0.12 });
    particles = Array.from({ length: 24 }, cp);
    this._setMouseInfluence = (v) => { mi = v; };
    const loop = (time) => {
      const dt = lastT ? Math.min((time - lastT) / 1000, 0.05) : 0; lastT = time; mi *= 0.96;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y -= p.speed * dt * 60; p.wobble += p.wobbleSpeed * dt * 60;
        if (p.y < -20) { p.x = Math.random() * w; p.y = h + Math.random() * 20; }
        ctx.beginPath(); ctx.arc(p.x + Math.sin(p.wobble) * p.wobbleAmp + mi * 3, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 176, 150, ${p.opacity})`; ctx.fill();
      }
      this._particleRAF = requestAnimationFrame(loop);
    };
    resize(); this._particleResize = resize; window.addEventListener('resize', resize); loop(0);
  }
  _stopParticles() { if (this._particleRAF) { cancelAnimationFrame(this._particleRAF); this._particleRAF = null; } if (this._particleResize) window.removeEventListener('resize', this._particleResize); }
  setSideInfo(dir, count) {
    if (!this._sideInfoEl) return;
    const cat = CATEGORIES.find(c => c.dir === dir);
    const n = this._sideInfoEl.querySelector('.info-name'), c = this._sideInfoEl.querySelector('.info-count');
    if (n) n.textContent = cat ? cat.name : dir; if (c) c.textContent = count + ' 张';
    this._sideInfoEl.classList.add('active');
    if (this._sideLine) { this._sideLine.classList.remove('animate'); void this._sideLine.offsetWidth; this._sideLine.classList.add('animate'); }
  }
  destroy() { this._stopInertia(); this._stopParticles(); if (this._resizeObserver) { this._resizeObserver.disconnect(); this._resizeObserver = null; } document.body.classList.remove('dg-scroll-lock'); this.container.innerHTML = ''; }
}

async function initDomeGallery(galleryData) {
  try {
    const wrapper = $('#footprint-grid'), tabs = $('#category-tabs');
    if (!wrapper) return;
    let data = galleryData;
    if (!data) {
      try {
        if (!window.__galleryFetchPromise) window.__galleryFetchPromise = (async () => { const r = await fetch('/api/gallery'); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); })().catch(e => { window.__galleryFetchPromise = null; throw e; });
        data = await window.__galleryFetchPromise;
      } catch (e) { data = getHardcodedGallery(); window.__galleryFetchPromise = null; }
    }
    for (const key in data) { if (Array.isArray(data[key])) data[key] = data[key].filter(f => !f.startsWith('.')); }
    const active = CATEGORIES[0].dir, firstImages = (data[active] || []).map(f => `${active}/${f}`);
    wrapper.innerHTML = ''; wrapper.style.cssText = 'position: relative; min-height: 500px;';
    if (tabs) {
      tabs.innerHTML = ''; tabs.className = 'dg-tabs';
      CATEGORIES.forEach((cat, idx) => {
        const btn = document.createElement('button');
        btn.className = 'cat-tab' + (idx === 0 ? ' is-active' : ''); btn.dataset.dir = cat.dir;
        btn.textContent = `${cat.name} (${(data[cat.dir] || []).length})`;
        btn.addEventListener('click', () => {
          $$('.cat-tab', tabs).forEach(t => t.classList.remove('is-active')); btn.classList.add('is-active');
         gallery._root.classList.add('dg-tab-switching');
          const imgs = (data[btn.dataset.dir] || []).map(f => `${btn.dataset.dir}/${f}`);
          gallery.setImages(imgs); gallery.setSideInfo(btn.dataset.dir, (data[btn.dataset.dir] || []).length);
          gallery.queueEnterAnimation(20, 0);
          setTimeout(() => { gallery._root.classList.remove('dg-tab-switching'); }, (gallery._items || []).length * 20 + 600);
        });
        tabs.appendChild(btn);
      });
    }
    const gallery = new DomeGallery(wrapper, { minRadius: 350, maxRadius: 1200, dragSensitivity: 30, dragDampening: 0.5, enlargeTransitionMs: 300, openedImageWidth: '420px', openedImageHeight: '420px', imageBorderRadius: '24px', openedImageBorderRadius: '24px', grayscale: false, overlayBlurColor: '#1a1a1a' });
    gallery.setSideInfo(CATEGORIES[0].dir, (data[CATEGORIES[0].dir] || []).length);
    gallery.setImages(firstImages);
    gallery.queueEnterAnimation(30);
    window.__domeGallery = gallery;
  } catch (err) {
    console.error('[DomeGallery] Init failed:', err);
    const w = $('#footprint-grid');
    if (w) w.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:80px 20px;font-size:0.85rem;letter-spacing:2px;">加载失败，请刷新重试</p>';
  }
}

// ═══════════════════════════════════════════════════════════
//   轨道画廊 OrbitGallery — 直接初始化(无管理面板)
// ═══════════════════════════════════════════════════════════
window.initOrbitGallery = function (galleryData) {
  const container = document.getElementById('orbit-canvas');
  if (!container) return;

  let settings = {};
  try { const s = localStorage.getItem('orbit_settings'); if (s) Object.assign(settings, JSON.parse(s)); } catch (_) {}
  if (window.__orbitInstance) { window.__orbitInstance.destroy(); window.__orbitInstance = null; }
  const orbit = new OrbitGallery(container, {
    shape: 'ellipse', radiusX: settings.radiusX || 520, radiusY: settings.radiusY || 240, rotation: settings.rotation || -21, duration: settings.duration || 30, itemSize: settings.itemSize || 150, responsive: true, direction: 'normal', fill: true, showPath: settings.showPath !== false, paused: false,
  });
  // 从城市风光中随机选 10 张
  const cityImages = galleryData && galleryData['城市风光']
    ? galleryData['城市风光'].map(f => imgPath('城市风光/' + f))
    : [];
  const shuffled = [...cityImages].sort(function() { return Math.random() - 0.5; });
  const result = shuffled.slice(0, 10);
  orbit.setImages(result);
  container.addEventListener('orbit-image-click', (e) => {
    const { src, images } = e.detail;
    if (typeof window.__lightboxOpen === 'function') window.__lightboxOpen(src, images);
  });
  window.__orbitInstance = orbit;


};

// ═══════════════════════════════════════════════════════════
//   主初始化
// ═══════════════════════════════════════════════════════════

// ── 天气氛围模块 ──
const WEATHER = {
  themes: {
    sunny: { subtitle:"Chasing light, frame by frame", quote:"The best light is the one that finds you ready" },
    rain: { subtitle:"Rain paints the city in silver", quote:"Some scenes reveal themselves only in the rain" },
    cloudy: { subtitle:"Clouds weave stories in the sky", quote:"Every cloud carries a different kind of light" },
    night: { subtitle:"Night reveals what daylight hides", quote:"The city tells a different story after dark" },
    snow: { subtitle:"Silence falls with the snow", quote:"Winter turns the world into a blank canvas" },
  },
  codes: {113:"sunny",116:"cloudy",119:"cloudy",122:"cloudy",143:"cloudy",176:"rain",179:"rain",182:"rain",185:"rain",200:"rain",227:"snow",230:"snow",248:"cloudy",260:"cloudy",263:"rain",266:"rain",281:"rain",284:"rain",293:"rain",296:"rain",299:"rain",302:"rain",305:"rain",308:"rain",311:"rain",314:"rain",317:"rain",320:"rain",323:"snow",326:"snow",329:"snow",332:"snow",335:"snow",338:"snow",350:"rain",353:"rain",356:"rain",359:"rain",362:"rain",365:"rain",368:"snow",371:"snow",374:"rain",377:"rain",386:"rain",389:"rain",392:"rain",395:"rain" },
  getTheme: function(c){return this.codes[c]||"sunny"},
  getTimeTheme: function(){var h=new Date().getHours();return(h>=19||h<6)?"night":null}
};
var SVG={
sunny:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><circle cx="10" cy="10" r="3.5"/><path d="M10 0v3m0 14v3M0 10h3m14 0h3M2.9 2.9l2.1 2.1m10 10l2.1 2.1M2.9 17.1l2.1-2.1m10-10l2.1-2.1"/></svg>',
rain:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M16 11a4 4 0 0 0-3.5-4.5A5 5 0 1 0 4 12"/><path d="M7 14.5l-1 2.5m5-2.5l-1 2.5"/></svg>',
cloudy:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M15 11a4 4 0 0 0-3.5-4.5A5 5 0 1 0 5 11"/><circle cx="11" cy="8.5" r="0.8"/><circle cx="13.5" cy="7.5" r="0.6"/></svg>',
night:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M17 10.5A7 7 0 1 1 9.5 3 5.5 5.5 0 0 0 17 10.5z"/><circle cx="14" cy="8" r="0.4" fill="currentColor"/><circle cx="16" cy="11" r="0.3" fill="currentColor"/></svg>',
snow:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M16 11a4 4 0 0 0-3.5-4.5A5 5 0 1 0 5 12"/><circle cx="7" cy="14" r="0.5" fill="currentColor"/><circle cx="10" cy="16" r="0.5" fill="currentColor"/><circle cx="13" cy="14" r="0.5" fill="currentColor"/></svg>'
};
async function initWeather() {
  console.log("[Weather] Initializing...");
  // 先通过浏览器时区获取城市（无需网络请求）
  var lat=22.5, lon=114.1, city="";
  try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";if(tz&&tz.includes("/")){var p=tz.split("/");city=p[p.length-1].replace(/_/g," ");if(city==="Hong Kong")city="";console.log("[Weather] Timezone:",tz,city)}}catch(e){}
 // 尝试 IP 地理定位获取更精确的城市和坐标
  var initTt=WEATHER.getTimeTheme(),initTh=initTt||"sunny";
  console.log("[Weather] Default theme:",initTh);
  applyWeatherTheme(initTh,"--",SVG[initTh],city);
  // IP 地理定位（后台运行，不阻塞天气请求）
  (async function(){
    try{
      var ac2=new AbortController(), tid2=setTimeout(function(){ac2.abort()},20000);
      var ipRes=await fetch("https://ip-api.com/json/",{signal:ac2.signal});
      clearTimeout(tid2);
      if(ipRes.ok){
        var ip=await ipRes.json();
        if(ip.status==="success"){
          console.log("[Weather] IP location:",ip.city||ip.regionName,ip.lat,ip.lon);
        }
      }
    }catch(e){console.log("[Weather] IP lookup failed:",e.message)}
  })();
  var ac=new AbortController(),tid=setTimeout(function(){ac.abort()},4000);
  var theme=initTh,temp="--";
  try {
    var r=await fetch("https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&current_weather=true",{signal:ac.signal});
    clearTimeout(tid);
    if(r.ok){
      var d=await r.json();var cw=d.current_weather;
      temp=Math.round(cw.temperature)+"°";
      var code=cw.weathercode||0;
      var ct=cw.is_day?1:0;
      if(ct===0){theme="night"}else if(code<=3){theme="sunny"}else if(code<=48){theme="cloudy"}else if(code<=65){theme="rain"}else if(code<=77){theme="snow"}else if(code<=82){theme="rain"}else if(code<=86){theme="snow"}else{theme="rain"}
      console.log("[Weather] API OK:",theme,temp,city);
      applyWeatherTheme(theme,temp,SVG[theme],city);
    }
  }catch(e){clearTimeout(tid);console.log("[Weather] API failed, using default")}
}
function applyWeatherTheme(theme,temp,svg,city){
  document.documentElement.setAttribute("data-weather",theme);
  window.__weatherTheme=theme;
  var nav=document.getElementById("weather-nav");
  if(nav){var ni=nav.querySelector(".weather-nav-icon"),nt=nav.querySelector(".weather-nav-temp");if(ni)ni.innerHTML=svg;if(nt)nt.textContent=temp;setTimeout(function(){nav.classList.add("visible")},2000)}
}



async function init() {
  try {
    initHeroBg();
    initLightbox();
    initHeroEntrance();
    setTimeout(initWeather, 1);
    initScrollReveals();

    const [aboutText, journeyText, contactText, gallery] = await Promise.all([
      loadFile('data/about.txt'), loadFile('data/journey.txt'), loadFile('data/contact.txt'), loadGalleryAPI(),
    ]);

    const journeyEntries = parseJourney(journeyText);
    let contactEntries = parseContact(contactText);
    // fallback: 如果文件加载不到，使用硬编码的联系信息
    console.log("[contact] parsed:", contactEntries);
    if (!contactEntries.length) {
      contactEntries = [
        { key: 'Email', val: 'nokien2024@hotmail.com' },
        { key: 'WeChat', val: 'Nokien_bbb' },
        { key: 'Instagram', val: 'https://www.instagram.com/joker_wu.lens' },
      ];
    }

    const profileTextEl = $('#profile-text');
    if (profileTextEl && aboutText) profileTextEl.innerHTML = aboutText.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');

   renderTimeline(journeyEntries);
    window.__mountTiltedCards?.();
   renderContact(contactEntries);
    initOrbitGallery(gallery);
    initDomeGallery(gallery);

   setupScrollTracking();
   setupNavClicks();
   setupAvatarTilt();
   setupMobileNav();

    console.log('[✓] Site initialized (lightweight)');
    // 关闭 loading screen
    setTimeout(() => {
      const loading = document.getElementById('loading-screen');
      if (loading) loading.classList.add('loaded');
    }, 600);
  } catch (err) {
    console.error('[✗] Init failed:', err);
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    // 确保统计数字计数动画启动
    if (typeof startCounters === 'function' && !window.__cs) {
      window.__cs = true;
      setTimeout(startCounters, 50);
    }
    setTimeout(() => {
      const loading = document.getElementById('loading-screen');
      if (loading) loading.classList.add('loaded');
    }, 600);
  }
}





// ── 立即显示统计数字（不等待 init）──
(function() {
  var items = document.querySelectorAll('.stat-item');
  if (!items.length) return;
  var nums = document.querySelectorAll('.stat-num');
  if (!nums.length) return;
  window.__cs = true;
  nums.forEach(function(el) {
    var target = parseInt(el.dataset.target, 10);
    el.textContent = target.toLocaleString();
  });
})();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
