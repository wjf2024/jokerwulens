// ==========================================================
//   OrbitGallery — 轨道画廊（增强版）
//   带鼠标拖拽旋转、悬停交互和动态轨道路径
//   Adapted from vanilla JS photography portfolio
// ==========================================================

class OrbitGallery {
  constructor(container, options = {}) {
    this.container = typeof container === 'string'
      ? document.querySelector(container)
      : container;
    if (!this.container) throw new Error('OrbitGallery: container not found');

    this.opts = {
      shape: 'ellipse',
      radiusX: 340,
      radiusY: 150,
      rotation: -21,
      duration: 30,
      itemSize: 112,
      responsive: true,
      radius: 350,
      direction: 'normal',
      fill: true,
      showPath: true,
      paused: false,
      pauseOnHover: false,
      draggable: true,
      ...options,
    };

    this.images = [];
    this.items = [];
    this.angle = 0;
    this.rafId = null;
    this.lastTime = 0;
    this.resizeTimer = null;
    this._isDestroyed = false;
    this._observer = null;
    this._isVisible = true;

    // Drag state
    this._isDragging = false;
    this._dragStartX = 0;
    this._dragStartAngle = 0;
    this._hasDragged = false;
    this._hoveredIdx = -1;
    this._animPaused = false;

    this._handleResize = this._handleResize.bind(this);
    this._tick = this._tick.bind(this);
    this._handleVisibility = this._handleVisibility.bind(this);
    this._handlePointerDown = this._handlePointerDown.bind(this);
    this._handlePointerMove = this._handlePointerMove.bind(this);
    this._handlePointerUp = this._handlePointerUp.bind(this);

    this.container.classList.add('orbit-gallery-container');
    this._build();
    if ('IntersectionObserver' in window) {
      this._observer = new IntersectionObserver(this._handleVisibility, {
        threshold: 0,
        rootMargin: '200px 0px 200px 0px',
      });
      this._observer.observe(this.container);
    }
    if (this.opts.responsive) {
      window.addEventListener('resize', this._handleResize, { passive: true });
    }
  }

  _handleVisibility(entries) {
    entries.forEach(entry => {
      this._isVisible = entry.isIntersecting;
      if (!this._isVisible && this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      } else if (this._isVisible && !this.opts.paused && !this._isDestroyed && !this.rafId) {
        this.lastTime = performance.now();
        this.rafId = requestAnimationFrame(this._tick);
      }
    });
  }

  // ── Public API ──────────────────────────────────────────

  setImages(images) {
    this.images = images.slice(0, 60);
    this._rebuild();
    return this;
  }

  addImage(src) {
    this.images.push(src);
    this._rebuild();
    return this;
  }

  removeImage(index) {
    if (index >= 0 && index < this.images.length) {
      this.images.splice(index, 1);
      this._rebuild();
    }
    return this;
  }

  setPaused(paused) {
    this.opts.paused = paused;
    if (paused && this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    } else if (!paused && !this.rafId && !this._isDestroyed && !this._isDragging) {
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this._tick);
    }
    return this;
  }

  updateOptions(opts) {
    Object.assign(this.opts, opts);
    this._rebuild();
    return this;
  }

  destroy() {
    this._isDestroyed = true;
    if (this._observer) {
      this._observer.disconnect();
      this._observer = null;
    }
    this._removePointerListeners();
    if (this.rafId) {
      this._animPaused = false;
      this._isDragging = false;
      this._hoveredIdx = -1;
      this.container.style.cursor = '';
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this._handleResize);
    this.container.innerHTML = '';
    this.items = [];
    this.images = [];
  }

  // ── Pointer / Drag handlers ──────────────────────────

  _addPointerListeners() {
    const el = this.container;
    el.addEventListener('pointerdown', this._handlePointerDown);
    window.addEventListener('pointermove', this._handlePointerMove);
    window.addEventListener('pointerup', this._handlePointerUp);
  }

  _removePointerListeners() {
    const el = this.container;
    el.removeEventListener('pointerdown', this._handlePointerDown);
    window.removeEventListener('pointermove', this._handlePointerMove);
    window.removeEventListener('pointerup', this._handlePointerUp);
  }

  _handlePointerDown(e) {
    if (!this.opts.draggable) return;
    this._isDragging = true;
    this._hasDragged = false;
    this._dragStartX = e.clientX;
    this._dragStartAngle = this.angle;
    this.container.style.cursor = 'grabbing';
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  // ── Internal ────────────────────────────────────────────

  _build() {
    this.container.innerHTML = '';
    this.items = [];

    const w = this.container.clientWidth || 800;
    const h = this.container.clientHeight || 500;
    this.cx = w / 2;
    this.cy = h / 2;

    if (this.opts.responsive) {
      const scale = Math.min(w / 900, h / 600, 1);
      this._rx = this.opts.radiusX * scale;
      this._ry = this.opts.shape === 'circle'
        ? this.opts.radius * scale
        : this.opts.radiusY * scale;
      this._itemSize = this.opts.itemSize * Math.max(scale, 0.5);
      // Mobile safety: prevent orbit overflow on small screens (w < 600 only)
      if (w < 600) {
        const safeRadius = Math.min(w, h) * 0.5 * 0.88;
        const orbitExtent = Math.max(this._rx, this._ry) + this._itemSize * 0.55;
        if (orbitExtent > safeRadius) {
          const shrink = safeRadius / orbitExtent;
          this._rx *= shrink;
          this._ry *= shrink;
          this._itemSize *= shrink;
        }
      }
    } else {
      this._rx = this.opts.shape === 'circle' ? this.opts.radius : this.opts.radiusX;
      this._ry = this.opts.shape === 'circle' ? this.opts.radius : this.opts.radiusY;
      this._itemSize = this.opts.itemSize;
    }

    this._rotRad = (this.opts.rotation || 0) * Math.PI / 180;

    if (this.opts.showPath) {
      this._createOrbitPath();
    }

    if (this.opts.draggable && !this._listenersAdded) {
      this._addPointerListeners();
      this._listenersAdded = true;
    }

    if (this.images.length) {
      this._createItems();
      this._positionItems(this.angle);
    }

    if (!this.opts.paused && !this.rafId) {
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this._tick);
    }
  }

  _rebuild() {
    this._build();
  }

  _createOrbitPath() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'orbit-path-svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:0;';

    const ellipse = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    ellipse.setAttribute('class', 'orbit-path-ellipse');
    ellipse.setAttribute('cx', this.cx);
    ellipse.setAttribute('cy', this.cy);
    ellipse.setAttribute('rx', this._rx);
    ellipse.setAttribute('ry', this._ry);
    ellipse.setAttribute('transform', `rotate(${this.opts.rotation || 0}, ${this.cx}, ${this.cy})`);
    ellipse.setAttribute('fill', 'none');
    svg.appendChild(ellipse);
    this.container.appendChild(svg);
  }

  _createItems() {
    const containerSize = this._itemSize;
    const borderRadius = Math.max(containerSize * 0.06, 2);

    this.images.forEach((src, i) => {
      const wrap = document.createElement('div');
      wrap.className = 'orbit-item';
      wrap.style.cssText = `
        position:absolute;
        width:${containerSize}px;
        height:${containerSize}px;
        border-radius:${borderRadius}px;
        overflow:hidden;
        cursor:pointer;
        will-change:transform;
        transition:filter 0.3s ease, box-shadow 0.3s ease;
        backface-visibility:hidden;
        border:1px solid rgba(255,255,255,0.06);
      `;

      const img = document.createElement('img');
      img.src = src;
      img.alt = `Photo ${i + 1}`;
      img.style.cssText = `
        width:100%;
        height:100%;
        object-fit:${this.opts.fill ? 'cover' : 'contain'};
        pointer-events:none;
      `;
      img.loading = 'lazy';
      img.onerror = function () {
        this.style.objectFit = 'contain';
        this.style.padding = '8px';
        this.src = 'data:image/svg+xml,' + encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
            <rect fill="rgba(255,255,255,0.03)" width="100" height="100"/>
            <text x="50" y="55" text-anchor="middle" fill="rgba(255,255,255,0.15)" font-size="10">No Image</text>
          </svg>`
        );
      };

      wrap.appendChild(img);

      wrap.addEventListener('click', () => {
        const event = new CustomEvent('orbit-image-click', {
          detail: { src, index: i, images: this.images },
          bubbles: true,
        });
        wrap.dispatchEvent(event);
      });

      this._setupItemHover(wrap, i);
      this.container.appendChild(wrap);
      this.items.push(wrap);
    });
  }

  _positionItems(angle) {
    const n = this.items.length;
    if (n === 0) return;

    const phaseStep = (2 * Math.PI) / n;
    const cosR = Math.cos(this._rotRad);
    const sinR = Math.sin(this._rotRad);

    const zData = [];

    this.items.forEach((item, i) => {
      const theta = i * phaseStep + angle;
      const x0 = this._rx * Math.cos(theta);
      const y0 = this._ry * Math.sin(theta);
      const x = x0 * cosR - y0 * sinR;
      const y = x0 * sinR + y0 * cosR;

      const px = this.cx + x;
      const py = this.cy + y;
      const zIndex = Math.round(py * 100);
      const scale = 0.65 + 0.35 * ((y + this._ry) / (2 * this._ry));

      zData.push({ item, scale, zIndex, px, py, theta });
    });

    zData.sort((a, b) => a.zIndex - b.zIndex);

    zData.forEach((d, idx) => {
      const isHovered = this._hoveredIdx === this.items.indexOf(d.item);
      const hoverScale = isHovered ? 1.25 : 1;
      d.item.style.zIndex = isHovered ? 9999 : idx;
      d.item.style.transform = `translate3d(${d.px - this._itemSize / 2}px, ${d.py - this._itemSize / 2}px, 0) scale(${d.scale * hoverScale})`;
      d.item.style.opacity = Math.max(0.4, d.scale * 0.9);
      if (!isHovered) {
        d.item.style.filter = `grayscale(${(1 - d.scale) * 0.7}) brightness(${0.6 + 0.4 * d.scale})`;
      } else {
        d.item.style.filter = 'grayscale(0) brightness(1.2) drop-shadow(0 0 20px rgba(196,176,150,0.4))';
      }
    });

    zData.forEach(d => {
      this.container.appendChild(d.item);
    });
  }

  _tick(now) {
    if (this._isDestroyed || !this._isVisible) return;

    if (this._isDragging) {
      this.rafId = requestAnimationFrame(this._tick);
      return;
    }


    const dt = (now - this.lastTime) / 1000;
    this.lastTime = now;

    const dir = this.opts.direction === 'reverse' ? -1 : 1;
    this.angle += (dir * 2 * Math.PI * dt) / this.opts.duration;

    this._positionItems(this.angle);

    this.rafId = requestAnimationFrame(this._tick);
  }

 _handlePointerMove(e) {
   if (this._isDragging) {
     const dx = e.clientX - this._dragStartX;
     const containerW = this.container.clientWidth || 900;
     const angleDelta = (dx / containerW) * 2 * Math.PI;
     this.angle = this._dragStartAngle + angleDelta;
     this._hasDragged = true;
     this._positionItems(this.angle);
   }


 }

 _handlePointerUp(e) {
   if (this._isDragging) {
     this._isDragging = false;
     this.container.style.cursor = '';
     if (!this.opts.paused) {
       if (!this.rafId && !this._isDestroyed) {
         this.lastTime = performance.now();
         this.rafId = requestAnimationFrame(this._tick);
       }
     }
     this._dragStartX = 0;
     this._dragStartAngle = 0;
     this._hasDragged = false;
   }
 }

  _setupItemHover(item, index) {
    item.addEventListener('pointerenter', () => {
      this._hoveredIdx = index;
    });

    item.addEventListener('pointerleave', () => {
      this._hoveredIdx = -1;
    });
  }

  _handleResize() {
    clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => {
      if (!this._isDestroyed) this._rebuild();
    }, 200);
  }
}
