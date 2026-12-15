(() => {
  const W = 2160, H = 3840;
  const reduced = document.documentElement.classList.contains('reduce-motion');

  // Helper to place a layer using 2160x3840 coordinates
  function makeLayer(src, box, z, kind = 'fade', delay = 0, extraClass = '') {
    const [x, y, r, b] = box;
    const el = document.createElement('div');
    el.className = `ia-ml-layer ${extraClass}`.trim();
    el.dataset.enter = kind;
    el.style.zIndex = z;
    el.style.left = `${(x / W) * 100}%`;
    el.style.top = `${(y / H) * 100}%`;
    el.style.width = `${((r - x) / W) * 100}%`;
    el.style.height = `${((b - y) / H) * 100}%`;
    el.style.setProperty('--delay', `${delay}s`);
    el.style.setProperty('--period', `${5.2 + (z % 4) * 0.8}s`);

    const enter = document.createElement('div');
    enter.className = 'ia-ml-enter';
    const motion = document.createElement('div');
    motion.className = 'ia-ml-motion';

    const img = new Image();
    img.src = src;
    img.alt = '';
    img.decoding = 'async';
    img.loading = 'lazy';
    img.draggable = false;
    motion.appendChild(img);
    enter.appendChild(motion);
    el.appendChild(enter);
    return el;
  }

  const L = 'assets/optimized/layers/';
  const V = 'assets/optimized/varmala/';
  const LOC = 'assets/optimized/location/';
  const CD = 'assets/optimized/countdown/';

  const SCENES = {
    'ev-bandoli': [
      [V + 'layer-02.webp', [-363, 0, 2523, 4076], 1, 'fixed', 0, ''],
      [CD + 'layer-04.webp', [-288, 120, 594, 690], 2, 'fixed', 0, 'ia-ml-cloud-r'],
      [CD + 'layer-02.webp', [1420, 60, 2300, 630], 2, 'fixed', 0, 'ia-ml-cloud-l'],
      [V + 'layer-32.webp', [-371, 887, 336, 1389], 4, 'fade', 0.25, 'ia-ml-sway-top'],
      [V + 'layer-31.webp', [1722, 381, 2429, 883], 4, 'fade', 0.35, 'ia-ml-sway-top'],
      [L + 'layer-26.webp', [1855, -58, 2008, 557], 6, 'bell', 0.15, 'ia-ml-bell'],
      [L + 'layer-27.webp', [2008, -213, 2161, 402], 6, 'bell', 0.35, 'ia-ml-bell'],
      [L + 'layer-28.webp', [1743, -58, 1841, 336], 6, 'bell', 0.5, 'ia-ml-bell'],
      [V + 'layer-15.webp', [-150, 2180, 2346, 3602], 7, 'fade', 0.15, ''],
      [V + 'layer-06.webp', [-177, 1698, 262, 2542], 8, 'grow', 0.2, 'ia-ml-sway'],
      [V + 'layer-05.webp', [1778, 2038, 2217, 2882], 8, 'grow', 0.3, 'ia-ml-sway'],
      [V + 'layer-14.webp', [140, 1886, 579, 2730], 9, 'grow', 0.4, 'ia-ml-sway'],
      [V + 'layer-03.webp', [1990, 1656, 2429, 2500], 9, 'grow', 0.45, 'ia-ml-sway'],
      [V + 'layer-04.webp', [-18, 3068, 2230, 4180], 10, 'fixed', 0, ''],
      [V + 'layer-17.webp', [629, 2900, 745, 3121], 11, 'grow', 0.5, ''],
      [V + 'layer-18.webp', [1511, 2894, 1628, 3115], 11, 'grow', 0.55, ''],
      [V + 'layer-28.webp', [-109, 2995, 422, 3304], 12, 'grow', 0.5, 'ia-ml-sway'],
      [V + 'layer-27.webp', [1552, 3233, 2333, 3688], 12, 'grow', 0.6, 'ia-ml-sway'],
      ['assets/caricature-bandoli.webp', [220, 2140, 1940, 3520], 13, 'fade', 0.55, 'ia-ml-caricature']
    ],
    'ev-baraat': [
      [LOC + 'layer-0.webp', [-742, 0, 3166, 3908], 1, 'fixed', 0, ''],
      [CD + 'layer-03.webp', [-200, 100, 680, 670], 2, 'fixed', 0, 'ia-ml-cloud-r'],
      [CD + 'layer-02.webp', [1500, 70, 2380, 640], 2, 'fixed', 0, 'ia-ml-cloud-l'],
      [L + 'layer-26.webp', [1855, -58, 2008, 557], 6, 'bell', 0.15, 'ia-ml-bell'],
      [L + 'layer-27.webp', [2008, -213, 2161, 402], 6, 'bell', 0.35, 'ia-ml-bell'],
      [L + 'layer-28.webp', [1743, -58, 1841, 336], 6, 'bell', 0.5, 'ia-ml-bell'],
      [L + 'layer-03.webp', [0, 2310, 2877, 3163], 7, 'fixed', 0, ''],
      [V + 'layer-20.webp', [240, 2660, 440, 3040], 9, 'grow', 0.4, ''],
      [V + 'layer-19.webp', [1720, 2650, 1920, 3030], 9, 'grow', 0.45, ''],
      [L + 'layer-02.webp', [-36, 1640, 362, 2612], 10, 'grow', 0.35, 'ia-ml-sway'],
      [L + 'layer-05.webp', [1792, 2126, 2190, 3098], 10, 'grow', 0.45, 'ia-ml-sway'],
      [V + 'layer-04.webp', [-18, 2980, 2230, 4092], 11, 'fixed', 0, ''],
      ['assets/caricature-baraat.webp', [160, 2060, 2000, 3540], 13, 'fade', 0.5, 'ia-ml-caricature'],
      [L + 'layer-23.webp', [-218, 3129, 1224, 3845], 12, 'grow', 0.55, 'ia-ml-sway'],
      [L + 'layer-21.webp', [804, 3482, 2246, 4198], 12, 'grow', 0.65, 'ia-ml-sway']
    ],
    'ev-varmala-ceremony': [
      [V + 'layer-02.webp', [-363, 0, 2523, 4076], 1, 'fixed', 0, ''],
      [CD + 'layer-02.webp', [-220, 120, 660, 690], 2, 'fixed', 0, 'ia-ml-cloud-r'],
      [CD + 'layer-04.webp', [1450, 80, 2330, 650], 2, 'fixed', 0, 'ia-ml-cloud-l'],
      [V + 'layer-32.webp', [-371, 887, 336, 1389], 4, 'fade', 0.25, 'ia-ml-sway-top'],
      [V + 'layer-31.webp', [1722, 381, 2429, 883], 4, 'fade', 0.35, 'ia-ml-sway-top'],
      [L + 'layer-17.webp', [-226, 179, 227, 730], 5, 'grow', 0.3, 'ia-ml-sway'],
      [V + 'layer-15.webp', [-150, 2120, 2346, 3540], 6, 'fade', 0.15, ''],
      [V + 'layer-23.webp', [540, 2440, 1640, 3160], 8, 'grow', 0.35, ''],
      [V + 'layer-21.webp', [665, 2878, 719, 3081], 9, 'grow', 0.45, ''],
      [V + 'layer-22.webp', [1552, 2867, 1608, 3081], 9, 'grow', 0.45, ''],
      ['assets/caricature-varmala.webp', [620, 2480, 1540, 3400], 10, 'fade', 0.5, 'ia-ml-caricature'],
      [V + 'layer-04.webp', [-18, 3068, 2230, 4180], 9, 'fixed', 0, ''],
      [V + 'layer-29.webp', [-391, 2900, 476, 3640], 11, 'grow', 0.5, 'ia-ml-sway'],
      [V + 'layer-30.webp', [1722, 2960, 2460, 3820], 11, 'grow', 0.55, 'ia-ml-sway'],
      [V + 'layer-28.webp', [-109, 2920, 422, 3230], 12, 'grow', 0.6, 'ia-ml-sway'],
      [V + 'layer-27.webp', [1552, 3080, 2333, 3540], 12, 'grow', 0.65, 'ia-ml-sway']
    ]
  };

  const revealObserver = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('arrived');
        revealObserver.unobserve(e.target);
      }
    }
  }, { threshold: 0.02 });

  const sectionObserver = new IntersectionObserver((entries) => {
    for (const e of entries) {
      e.target.classList.toggle('in-view', e.isIntersecting);
    }
  }, { threshold: 0.03 });

  for (const [id, layers] of Object.entries(SCENES)) {
    const section = document.getElementById(id);
    if (!section) continue;
    const container = section.querySelector('.ia-ev-bg-layers');
    if (!container) continue;

    const mount = () => {
      if (container.dataset.mounted === '1') return;
      container.dataset.mounted = '1';
      container.innerHTML = '';
      for (const [src, box, z, kind, delay, extra] of layers) {
        const el = makeLayer(src, box, z, kind, delay, extra);
        container.appendChild(el);
        if (kind === 'fixed' || reduced) {
          el.classList.add('arrived');
        } else {
          revealObserver.observe(el);
        }
      }
      sectionObserver.observe(section);
    };

    const unmount = () => {
      if (container.dataset.mounted !== '1') return;
      container.dataset.mounted = '0';
      container.replaceChildren();
    };

    new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) mount();
        else unmount();
      }
    }, { rootMargin: '1200px 0px' }).observe(section);
  }
})();
