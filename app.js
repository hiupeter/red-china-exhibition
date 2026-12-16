(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const pad2 = (n) => String(n).padStart(2, '0');
  const pad3 = (n) => String(n).padStart(3, '0');
  const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];

  /* ------------------------------------------------------------------------
     内容数据：十个明确（依据《中共中央关于党的百年奋斗重大成就和历史经验的决议》）
     ------------------------------------------------------------------------ */
  const TEN = [
    {
      short: '党的领导 · 根本保证',
      key: '中国特色社会主义最本质的特征是中国共产党领导。',
      full: '明确中国特色社会主义最本质的特征是中国共产党领导，中国特色社会主义制度的最大优势是中国共产党领导，中国共产党是最高政治领导力量，全党必须增强“四个意识”、坚定“四个自信”、做到“两个维护”；'
    },
    {
      short: '中国式现代化 · 复兴之路',
      key: '以中国式现代化推进中华民族伟大复兴。',
      full: '明确坚持和发展中国特色社会主义，总任务是实现社会主义现代化和中华民族伟大复兴，在全面建成小康社会的基础上，分两步走在本世纪中叶建成富强民主文明和谐美丽的社会主义现代化强国，以中国式现代化推进中华民族伟大复兴；'
    },
    {
      short: '人民至上 · 共同富裕',
      key: '坚持以人民为中心的发展思想，发展全过程人民民主。',
      full: '明确新时代我国社会主要矛盾是人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾，必须坚持以人民为中心的发展思想，发展全过程人民民主，推动人的全面发展、全体人民共同富裕取得更为明显的实质性进展；'
    },
    {
      short: '五位一体 · 四个全面',
      key: '总体布局是经济建设、政治建设、文化建设、社会建设、生态文明建设五位一体。',
      full: '明确中国特色社会主义事业总体布局是经济建设、政治建设、文化建设、社会建设、生态文明建设五位一体，战略布局是全面建设社会主义现代化国家、全面深化改革、全面依法治国、全面从严治党四个全面；'
    },
    {
      short: '全面深化改革 · 治理现代化',
      key: '完善和发展中国特色社会主义制度、推进国家治理体系和治理能力现代化。',
      full: '明确全面深化改革总目标是完善和发展中国特色社会主义制度、推进国家治理体系和治理能力现代化；'
    },
    {
      short: '全面依法治国 · 法治中国',
      key: '建设中国特色社会主义法治体系、建设社会主义法治国家。',
      full: '明确全面推进依法治国总目标是建设中国特色社会主义法治体系、建设社会主义法治国家；'
    },
    {
      short: '高质量发展 · 新发展理念',
      key: '贯彻创新、协调、绿色、开放、共享的新发展理念。',
      full: '明确必须坚持和完善社会主义基本经济制度，使市场在资源配置中起决定性作用，更好发挥政府作用，把握新发展阶段，贯彻创新、协调、绿色、开放、共享的新发展理念，加快构建以国内大循环为主体、国内国际双循环相互促进的新发展格局，推动高质量发展，统筹发展和安全；'
    },
    {
      short: '强军目标 · 世界一流军队',
      key: '建设一支听党指挥、能打胜仗、作风优良的人民军队。',
      full: '明确党在新时代的强军目标是建设一支听党指挥、能打胜仗、作风优良的人民军队，把人民军队建设成为世界一流军队；'
    },
    {
      short: '大国外交 · 命运与共',
      key: '推动建设新型国际关系，推动构建人类命运共同体。',
      full: '明确中国特色大国外交要服务民族复兴、促进人类进步，推动建设新型国际关系，推动构建人类命运共同体；'
    },
    {
      short: '全面从严治党 · 自我革命',
      key: '以伟大自我革命引领伟大社会革命。',
      full: '明确全面从严治党的战略方针，提出新时代党的建设总要求，全面推进党的政治建设、思想建设、组织建设、作风建设、纪律建设，把制度建设贯穿其中，深入推进反腐败斗争，落实管党治党政治责任，以伟大自我革命引领伟大社会革命。'
    }
  ];

  /* ------------------------------------------------------------------------
     24 幅学生作品与配文对应
     ------------------------------------------------------------------------ */
  const WORKS = [
    { no: 1,  title: '山河永固',               ten: 1 },
    { no: 2,  title: '社会主义核心价值观',     ten: 4 },
    { no: 3,  title: '科技',                   ten: 7 },
    { no: 4,  title: '宪法',                   ten: 6 },
    { no: 5,  title: '雷锋精神',               ten: 3 },
    { no: 6,  title: '青春逢盛世 奋斗正当时', ten: 2 },
    { no: 7,  title: '为人民服务',             ten: 1 },
    { no: 8,  title: '红色基因',               ten: 10 },
    { no: 9,  title: '中国万岁',               ten: 2 },
    { no: 10, title: '五一劳动节',             ten: 3 },
    { no: 11, title: '红星照耀中国',           ten: 8 },
    { no: 12, title: '绿水青山就是金山银山',   ten: 7 },
    { no: 13, title: '盛世华诞',               ten: 5 },
    { no: 14, title: '宪法',                   ten: 6 },
    { no: 15, title: '中秋',                   ten: 4 },
    { no: 16, title: '传承中华优秀传统文化',   ten: 4 },
    { no: 17, title: '人民当家作主',           ten: 3 },
    { no: 18, title: '民法典',                 ten: 6 },
    { no: 19, title: '红星照耀中国',           ten: 9 },
    { no: 20, title: '宪法',                   ten: 6 },
    { no: 21, title: '纪念红军长征胜利90周年', ten: 8 },
    { no: 22, title: '不忘初心 牢记使命',      ten: 10 },
    { no: 23, title: '盛世华诞 举国同庆',      ten: 2 },
    { no: 24, title: '清澈的爱，只为中国',     ten: 8 }
  ];

  const N = WORKS.length;
  const INTERVAL = 5200;       // 自动轮播停留时长（毫秒）
  const AUTO_DUR = 760;        // 自动切换动画时长
  const MANUAL_DUR = 680;

  /* ------------------------------------------------------------------------
     元素
     ------------------------------------------------------------------------ */
  const stage = $('#stage');
  const gallery = $('#gallery');
  const timeline = $('#timeline');
  const prevBtn = $('#prev-btn');
  const nextBtn = $('#next-btn');
  const progressFill = $('#progress-fill');
  const capMain = $('#cap-main');
  const capCurrent = $('#cap-current');
  const capTag = $('#cap-tag');
  const capTitle = $('#cap-title');
  const capQuote = $('#cap-quote');
  const autoplayBtn = $('#autoplay-toggle');
  const autoplayLabel = $('#autoplay-label');

  const lightbox = $('#lightbox');
  const lbFrame = $('#lb-frame');
  const lbImg = $('#lb-img');
  const lbIndex = $('#lb-index');
  const lbTitle = $('#lb-title');
  const lbTag = $('#lb-tag');
  const lbClose = $('#lb-close');

  const tenModal = $('#ten-modal');
  const tenList = $('#ten-list');
  const tenClose = $('#ten-close');
  const tenContext = $('#ten-context');
  const openTenTop = $('#open-ten-top');
  const openTenCaption = $('#open-ten-caption');

  const likeBtn = $('#like-btn');
  const likeLabel = $('#like-label');
  const likeCount = $('#like-count');
  const rankList = $('#rank-list');
  const footerRank = $('#footer-rank');

  const bgm = $('#bgm');
  // 配乐优先走 jsDelivr CDN（国内访问更快），失败时自动回退到本站文件
  const AUDIO_CDN = 'https://gcore.jsdelivr.net/gh/hiupeter/red-china-exhibition@62d7bc847125b166bc06ec85a2a5407cac9807d4/assets/audio/flags-of-china.mp3';
  const AUDIO_LOCAL = 'assets/audio/flags-of-china.mp3?v=2';
  let audioUsingCdn = true;
  const soundBtn = $('#sound-toggle');
  const soundState = $('#sound-state');
  const soundNudge = $('#sound-nudge');

  const inertTargets = Array.from(document.querySelectorAll('.site-header, main, .site-footer, .sound-nudge'));

  /* ------------------------------------------------------------------------
     状态
     ------------------------------------------------------------------------ */
  let slides = [];
  let dots = [];
  let active = 0;
  let view = 0;
  let size = { cardW: 520, cardH: 420, stride: 374, mobile: false };

  let animating = false;
  let animRaf = 0;
  let animToVirtual = 0;
  let animTargetNorm = 0;

  const auto = {
    elapsed: 0,
    last: performance.now(),
    userPaused: false
  };
  let dragging = false;
  let drag = null;

  let lightboxOpen = false;
  let lightboxOpening = false;
  let lightboxClosing = false;
  let lightboxToken = 0;

  let modalOpen = false;
  let modalReturnFocus = null;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactQuery = window.matchMedia('(max-width: 760px)');
  let reducedMotion = reducedMotionQuery.matches;

  const norm = (n) => ((Math.round(n) % N) + N) % N;

  function wrapDiff(diff) {
    let w = ((diff % N) + N) % N;
    if (w >= N / 2) w -= N;
    return w;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  /* ------------------------------------------------------------------------
     构建 DOM
     ------------------------------------------------------------------------ */
  const ZOOM_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function buildSlides() {
    const frag = document.createDocumentFragment();
    WORKS.forEach((work, i) => {
      const num = pad3(work.no);
      const slide = document.createElement('figure');
      slide.className = 'slide';
      slide.dataset.index = String(i);
      slide.setAttribute('role', 'button');
      slide.setAttribute('aria-label', `第${i + 1}幅：${work.title}，点击全屏放大`);
      slide.tabIndex = i === 0 ? 0 : -1;

      const frame = document.createElement('div');
      frame.className = 'art-frame';

      const img = document.createElement('img');
      img.src = `assets/img/thumbs/${num}.jpg`;
      img.alt = `学生手绘作品《${work.title}》`;
      img.draggable = false;
      img.decoding = 'async';
      img.loading = i === 0 || i === 1 || i === N - 1 ? 'eager' : 'lazy';
      img.addEventListener('dragstart', (e) => e.preventDefault());

      const hint = document.createElement('span');
      hint.className = 'zoom-hint';
      hint.setAttribute('aria-hidden', 'true');
      hint.innerHTML = `${ZOOM_ICON}<span>点击放大</span>`;

      frame.appendChild(img);
      slide.appendChild(frame);
      slide.appendChild(hint);
      frag.appendChild(slide);
      slides.push(slide);
    });
    stage.appendChild(frag);
  }

  function buildTimeline() {
    const frag = document.createDocumentFragment();
    WORKS.forEach((work, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot';
      dot.type = 'button';
      dot.dataset.index = String(i);
      dot.setAttribute('aria-label', `第${i + 1}幅：${work.title}`);
      dot.addEventListener('click', () => goToIndex(i));
      frag.appendChild(dot);
      dots.push(dot);
    });
    timeline.appendChild(frag);
  }

  function buildTenList() {
    tenList.innerHTML = TEN.map((ten, i) => `
      <li class="ten-item" data-ten="${i + 1}">
        <span class="ten-num" aria-hidden="true">${pad2(i + 1)}</span>
        <div class="ten-body">
          <div class="ten-body-head">
            <h3>${ten.short}</h3>
            <span class="ten-badge">当前展播配文</span>
          </div>
          <p>${ten.full}</p>
        </div>
      </li>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     尺寸与渲染
     ------------------------------------------------------------------------ */
  function measure() {
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    if (!W || !H) return;

    const mobile = window.innerWidth <= 760;
    const cardW = mobile ? Math.min(W * 0.64, 340) : Math.min(W * 0.44, 580);
    const cardH = Math.max(220, H - (mobile ? 48 : 62));
    const pad = mobile ? 6 : 12;
    const border = mobile ? 4 : 6;

    size = {
      cardW,
      cardH,
      stride: cardW * (mobile ? 0.76 : 0.72),
      mobile
    };

    stage.style.setProperty('--card-w', `${cardW}px`);
    stage.style.setProperty('--card-h', `${cardH}px`);
    stage.style.setProperty('--frame-pad', `${pad}px`);
    stage.style.setProperty('--frame-border', `${border}px`);
    stage.style.setProperty('--img-max-w', `${cardW - 2 * (pad + border)}px`);
    stage.style.setProperty('--img-max-h', `${cardH - 2 * (pad + border)}px`);

    render();
  }

  function render() {
    for (let i = 0; i < N; i++) {
      const slide = slides[i];
      const pos = wrapDiff(i - view);
      const a = Math.abs(pos);

      if (a > 2.45) {
        if (slide.style.visibility !== 'hidden') slide.style.visibility = 'hidden';
        slide.classList.remove('is-near');
        continue;
      }

      slide.style.visibility = 'visible';

      const s = a <= 1 ? 1 - a * 0.27 : 0.73 - (a - 1) * 0.23;
      const o = a <= 1 ? 1 - a * 0.2 : Math.max(0, 0.8 - (a - 1) * 0.64);

      slide.style.setProperty('--x', `${(pos * size.stride).toFixed(2)}px`);
      slide.style.setProperty('--y', `${(a * 7).toFixed(2)}px`);
      slide.style.setProperty('--ry', `${(-pos * 14).toFixed(2)}deg`);
      slide.style.setProperty('--s', s.toFixed(4));
      slide.style.setProperty('--o', o.toFixed(3));
      slide.style.setProperty('--z', String(Math.round(60 - a * 12)));
      slide.style.setProperty('--dim', Math.min(a * 0.13, 0.3).toFixed(3));

      slide.classList.toggle('is-near', a < 1.55);
    }
  }

  function updateActiveUI(animateCaption) {
    const work = WORKS[active];
    const ten = TEN[work.ten - 1];

    capCurrent.textContent = pad2(active + 1);
    capTag.textContent = `新思想 · 十个明确 ${CIRCLED[work.ten - 1]}`;
    capTitle.textContent = work.title;
    capQuote.textContent = `“${ten.key}”`;

    if (animateCaption) {
      capMain.classList.remove('is-enter');
      void capMain.offsetWidth;
      capMain.classList.add('is-enter');
    }

    slides.forEach((slide, i) => {
      const on = i === active;
      slide.classList.toggle('is-active', on);
      slide.tabIndex = on ? 0 : -1;
      if (on) slide.setAttribute('aria-current', 'true');
      else slide.removeAttribute('aria-current');
    });

    dots.forEach((dot, i) => {
      const on = i === active;
      dot.classList.toggle('is-active', on);
      if (on) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });

    syncLikeUI();
  }

  /* ------------------------------------------------------------------------
     轮播切换与自动播放
     ------------------------------------------------------------------------ */
  function resetAuto() {
    auto.elapsed = 0;
    progressFill.style.width = '0%';
  }

  function autoRunning() {
    return !auto.userPaused &&
      !dragging &&
      !animating &&
      !lightboxOpen &&
      !modalOpen &&
      !document.hidden;
  }

  function finishAnimNow() {
    if (!animating) return;
    cancelAnimationFrame(animRaf);
    animating = false;
    view = animTargetNorm;
    active = animTargetNorm;
    render();
    updateActiveUI(false);
    resetAuto();
  }

  function startAnim(toVirtual, duration) {
    cancelAnimationFrame(animRaf);
    const from = view;
    const targetNorm = norm(toVirtual);

    animToVirtual = toVirtual;
    animTargetNorm = targetNorm;

    if (duration <= 0 || reducedMotion || Math.abs(toVirtual - from) < 0.0005) {
      animating = false;
      view = targetNorm;
      active = targetNorm;
      render();
      updateActiveUI(true);
      resetAuto();
      return;
    }

    animating = true;
    active = targetNorm;
    updateActiveUI(true);
    resetAuto();

    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const e = easeInOutCubic(p);
      view = from + (toVirtual - from) * e;
      render();
      if (p < 1) {
        animRaf = requestAnimationFrame(step);
      } else {
        animating = false;
        view = targetNorm;
        active = targetNorm;
        render();
        updateActiveUI(false);
        resetAuto();
      }
    };
    animRaf = requestAnimationFrame(step);
  }

  function goNext() {
    const base = animating ? animToVirtual : active;
    startAnim(base + 1, MANUAL_DUR);
  }

  function goPrev() {
    const base = animating ? animToVirtual : active;
    startAnim(base - 1, MANUAL_DUR);
  }

  function goToIndex(index) {
    const idx = norm(index);
    const base = animating ? animToVirtual : active;
    let target = idx;
    while (target - base > N / 2) target -= N;
    while (target - base < -N / 2) target += N;
    if (Math.abs(target - base) < 0.0005) return;
    startAnim(target, Math.abs(target - base) <= 1 ? MANUAL_DUR : 820);
  }

  function jumpToIndex(index) {
    cancelAnimationFrame(animRaf);
    animating = false;
    active = norm(index);
    view = active;
    render();
    updateActiveUI(true);
    resetAuto();
  }

  function syncAutoplayButton() {
    const playing = !auto.userPaused;
    const compact = compactQuery.matches;
    autoplayBtn.classList.toggle('is-paused', !playing);
    autoplayBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    autoplayBtn.setAttribute('aria-label', playing ? '暂停自动轮播' : '开始自动轮播');
    autoplayLabel.textContent = playing
      ? (compact ? '暂停轮播' : '暂停自动轮播')
      : (compact ? '继续轮播' : '继续自动轮播');
  }

  function tick(now) {
    const dt = Math.min(now - auto.last, 120);
    auto.last = now;

    if (autoRunning()) {
      auto.elapsed += dt;
      const p = Math.min(1, auto.elapsed / INTERVAL);
      progressFill.style.width = `${(p * 100).toFixed(2)}%`;

      if (auto.elapsed >= INTERVAL) {
        startAnim(active + 1, AUTO_DUR);
      }
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     拖拽 / 触摸滑动 / 点击放大
     ------------------------------------------------------------------------ */
  function onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest && e.target.closest('button, a')) return;

    const slideEl = e.target.closest ? e.target.closest('.slide') : null;
    if (animating) finishAnimNow();

    drag = {
      id: e.pointerId,
      pointerType: e.pointerType,
      x: e.clientX,
      y: e.clientY,
      lastX: e.clientX,
      lastT: performance.now(),
      vx: 0,
      moved: false,
      slideIndex: slideEl ? Number(slideEl.dataset.index) : -1
    };

    dragging = true;
    stage.classList.add('is-dragging');
    resetAuto();

    try {
      stage.setPointerCapture(e.pointerId);
    } catch (err) { /* 忽略不支持捕获的环境 */ }
  }

  function onPointerMove(e) {
    if (!drag || e.pointerId !== drag.id) return;

    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;

    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 7) return;
      if (drag.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx) * 1.1) return;
      drag.moved = true;
      drag.lastX = e.clientX;
      drag.lastT = performance.now();
      drag.vx = 0;
    }

    const now = performance.now();
    const dt = now - drag.lastT;
    if (dt > 0) {
      const instant = (e.clientX - drag.lastX) / dt;
      drag.vx = drag.vx * 0.6 + instant * 0.4;
      drag.lastX = e.clientX;
      drag.lastT = now;
    }

    view = active - dx / size.stride;
    render();
  }

  function onPointerUp(e) {
    if (!drag || e.pointerId !== drag.id) return;

    const d = drag;
    drag = null;
    dragging = false;
    stage.classList.remove('is-dragging');

    try {
      stage.releasePointerCapture(e.pointerId);
    } catch (err) { /* 忽略 */ }

    const dx = e.clientX - d.x;

    if (!d.moved) {
      view = active;
      render();
      if (d.slideIndex >= 0) {
        const frameEl = slides[d.slideIndex].querySelector('.art-frame');
        const rect = frameEl.getBoundingClientRect();
        openLightbox(d.slideIndex, rect);
      }
      return;
    }

    const idle = performance.now() - d.lastT;
    const v = idle > 110 ? 0 : d.vx;
    const threshold = Math.min(84, size.stride * 0.16);

    let target = active;
    if (dx < -threshold || v < -0.45) target = active + 1;
    else if (dx > threshold || v > 0.45) target = active - 1;

    startAnim(target, target === active ? 360 : MANUAL_DUR);
  }

  function onPointerCancel(e) {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    dragging = false;
    stage.classList.remove('is-dragging');
    startAnim(active, 320);
  }

  function onLostPointerCapture(e) {
    if (!drag || drag.id !== e.pointerId) return;
    drag = null;
    dragging = false;
    stage.classList.remove('is-dragging');
    startAnim(active, 320);
  }

  /* ------------------------------------------------------------------------
     全屏放大 / 再点收回
     ------------------------------------------------------------------------ */
  function lockScroll(lock) {
    if (lock) document.body.classList.add('no-scroll');
    else if (!modalOpen && !lightboxOpen) document.body.classList.remove('no-scroll');
  }

  function setPageInert(inert) {
    inertTargets.forEach((el) => {
      if (inert) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
  }

  async function openLightbox(index, sourceRect) {
    if (lightboxOpen || lightboxOpening || lightboxClosing || modalOpen) return;

    const targetIndex = norm(index);
    if (animating) finishAnimNow();

    const source = sourceRect || slides[targetIndex].querySelector('.art-frame').getBoundingClientRect();
    const token = ++lightboxToken;

    lightboxOpen = true;
    lightboxOpening = true;
    lightboxClosing = false;

    jumpToIndex(targetIndex);

    const work = WORKS[targetIndex];
    const ten = TEN[work.ten - 1];
    const num = pad3(work.no);

    lbIndex.textContent = `${pad2(targetIndex + 1)} / ${N}`;
    lbTitle.textContent = work.title;
    lbTag.textContent = `新思想 · 十个明确 ${CIRCLED[work.ten - 1]}`;
    lbImg.alt = `学生手绘作品《${work.title}》放大图`;

    lbFrame.style.transition = 'none';
    lbFrame.style.transform = 'none';

    lightbox.classList.remove('is-closing', 'is-open');
    lightbox.classList.add('is-preparing');
    void lightbox.offsetWidth;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');

    hideNudge();
    setPageInert(true);
    lockScroll(true);

    const fullSrc = `assets/img/${num}.jpg`;
    const thumbSrc = `assets/img/thumbs/${num}.jpg`;
    lbImg.src = fullSrc;

    let loaded = false;
    if (typeof lbImg.decode === 'function') {
      try {
        await Promise.race([
          lbImg.decode().then(() => { loaded = true; }),
          new Promise((resolve) => setTimeout(resolve, 1100))
        ]);
      } catch (err) {
        loaded = false;
      }
    } else {
      await new Promise((resolve) => {
        lbImg.onload = () => { loaded = true; resolve(); };
        lbImg.onerror = resolve;
      });
    }

    if (token !== lightboxToken || !lightboxOpen) return;

    if (!loaded || !lbImg.naturalWidth) {
      lbImg.src = thumbSrc;
      try {
        if (typeof lbImg.decode === 'function') await lbImg.decode();
      } catch (err) { /* 缩略图也失败时保持原图占位 */ }
    }

    if (token !== lightboxToken || !lightboxOpen) return;

    const target = lbFrame.getBoundingClientRect();
    const animate = !reducedMotion && target.width > 0 && target.height > 0;

    if (animate) {
      const dx = (source.left + source.width / 2) - (target.left + target.width / 2);
      const dy = (source.top + source.height / 2) - (target.top + target.height / 2);
      const sx = Math.max(0.05, source.width / target.width);
      const sy = Math.max(0.05, source.height / target.height);

      lbFrame.style.transition = 'none';
      lbFrame.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      void lbFrame.offsetWidth;
      lbFrame.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1)';
      lbFrame.style.transform = 'translate(0px, 0px) scale(1, 1)';
    } else {
      lbFrame.style.transition = 'none';
      lbFrame.style.transform = 'none';
    }

    lightbox.classList.remove('is-preparing');
    try { lbClose.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }

    const openMs = animate ? 620 : 0;
    setTimeout(() => {
      if (token !== lightboxToken || !lightboxOpen) return;
      lightboxOpening = false;
      if (!lightboxClosing) {
        lbFrame.style.transition = '';
        lbFrame.style.transform = '';
      }
    }, openMs);
  }

  function closeLightbox(immediate = false, force = false) {
    if (!lightboxOpen) return;
    if (!force && (lightboxOpening || lightboxClosing)) return;

    lightboxClosing = true;
    const token = ++lightboxToken;

    const finalize = () => {
      if (token !== lightboxToken) return;

      lightbox.classList.remove('is-open', 'is-preparing', 'is-closing');
      lightbox.setAttribute('aria-hidden', 'true');
      lbFrame.style.transition = '';
      lbFrame.style.transform = '';
      lbImg.removeAttribute('src');

      lightboxOpen = false;
      lightboxOpening = false;
      lightboxClosing = false;

      setPageInert(false);
      lockScroll(false);

      const current = slides[active];
      if (current) {
        try { current.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
      }

      if (soundPrefOn && bgm.paused && !bgmLoading) scheduleNudge();
    };

    if (immediate || reducedMotion || force) {
      finalize();
      return;
    }

    const target = slides[active].querySelector('.art-frame').getBoundingClientRect();
    const cur = lbFrame.getBoundingClientRect();
    const dx = (target.left + target.width / 2) - (cur.left + cur.width / 2);
    const dy = (target.top + target.height / 2) - (cur.top + cur.height / 2);
    const sx = Math.max(0.05, target.width / cur.width);
    const sy = Math.max(0.05, target.height / cur.height);

    lbFrame.style.transition = 'transform .46s cubic-bezier(.4,0,.2,1)';
    void lbFrame.offsetWidth;
    lbFrame.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    lightbox.classList.add('is-closing');

    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      lbFrame.removeEventListener('transitionend', onEnd);
      clearTimeout(timer);
      finalize();
    };
    const onEnd = (e) => {
      if (e.target === lbFrame) done();
    };
    lbFrame.addEventListener('transitionend', onEnd);
    const timer = setTimeout(done, 540);
  }

  /* ------------------------------------------------------------------------
     十个明确弹层
     ------------------------------------------------------------------------ */
  function openTen() {
    if (modalOpen || lightboxOpen) return;
    if (animating) finishAnimNow();

    modalOpen = true;
    modalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const work = WORKS[active];
    const ten = TEN[work.ten - 1];
    tenContext.textContent = `当前展播《${work.title}》 · 对应明确 ${CIRCLED[work.ten - 1]} ${ten.short}`;

    Array.from(tenList.children).forEach((item) => {
      item.classList.toggle('is-current', Number(item.dataset.ten) === work.ten);
    });
    tenList.scrollTop = 0;

    hideNudge();
    tenModal.classList.add('is-open');
    tenModal.setAttribute('aria-hidden', 'false');
    setPageInert(true);
    lockScroll(true);

    try { tenClose.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
  }

  function closeTen() {
    if (!modalOpen) return;
    modalOpen = false;

    tenModal.classList.remove('is-open');
    tenModal.setAttribute('aria-hidden', 'true');
    setPageInert(false);
    lockScroll(false);

    if (modalReturnFocus && document.contains(modalReturnFocus)) {
      try { modalReturnFocus.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
    }
    modalReturnFocus = null;

    measure();
    if (soundPrefOn && bgm.paused && !bgmLoading) scheduleNudge();
  }

  /* ------------------------------------------------------------------------
     配乐：《旗帜上的中国》
     ------------------------------------------------------------------------ */
  let soundPrefOn = true;
  try {
    soundPrefOn = window.localStorage.getItem('jjred-sound') !== 'off';
  } catch (err) { /* 无痕模式下不持久化 */ }

  const TARGET_VOLUME = 0.68;
  let bgmPlaying = false;
  let bgmLoading = false;
  let bgmError = false;
  let fadeTimer = 0;
  let nudgeTimer = 0;
  let nudgeHideTimer = 0;
  let resumeAfterVisible = false;

  function saveSoundPref() {
    try {
      window.localStorage.setItem('jjred-sound', soundPrefOn ? 'on' : 'off');
    } catch (err) { /* 忽略 */ }
  }

  function fadeVolumeTo(target, duration) {
    clearInterval(fadeTimer);
    const from = bgm.volume;
    const start = performance.now();
    fadeTimer = setInterval(() => {
      const p = Math.min(1, (performance.now() - start) / duration);
      bgm.volume = Math.max(0, Math.min(1, from + (target - from) * p));
      if (p >= 1) clearInterval(fadeTimer);
    }, 50);
  }

  function showNudgeNow() {
    if (!soundNudge || !soundPrefOn || bgmError || !bgm.paused || bgmLoading || document.hidden || lightboxOpen || modalOpen) return;
    clearTimeout(nudgeHideTimer);
    soundNudge.hidden = false;
    requestAnimationFrame(() => soundNudge.classList.add('is-visible'));
  }

  function scheduleNudge() {
    clearTimeout(nudgeTimer);
    if (!soundPrefOn || bgmError || !bgm.paused || bgmLoading || document.hidden || lightboxOpen || modalOpen) return;
    nudgeTimer = setTimeout(showNudgeNow, 900);
  }

  function hideNudge() {
    clearTimeout(nudgeTimer);
    clearTimeout(nudgeHideTimer);
    if (!soundNudge) return;
    soundNudge.classList.remove('is-visible');
    nudgeHideTimer = setTimeout(() => {
      if (!soundNudge.classList.contains('is-visible')) soundNudge.hidden = true;
    }, 320);
  }

  function syncSoundUI() {
    const playing = bgmPlaying;
    soundBtn.classList.toggle('is-playing', playing);
    soundBtn.classList.toggle('is-loading', bgmLoading && soundPrefOn && !playing);

    let stateText;
    let pressed;
    let label;

    if (playing) {
      stateText = '播放中';
      pressed = 'true';
      label = '关闭配乐《旗帜上的中国》';
    } else if (bgmLoading) {
      stateText = '加载中';
      pressed = 'false';
      label = '配乐加载中';
    } else if (bgmError) {
      stateText = '重新开启';
      pressed = 'false';
      label = '重新开启配乐《旗帜上的中国》';
    } else if (!soundPrefOn) {
      stateText = '已关闭';
      pressed = 'false';
      label = '开启配乐《旗帜上的中国》';
    } else {
      stateText = '点击开启';
      pressed = 'false';
      label = '开启配乐《旗帜上的中国》';
    }

    soundState.textContent = stateText;
    soundBtn.setAttribute('aria-pressed', pressed);
    soundBtn.setAttribute('aria-label', label);

    if (playing) {
      hideNudge();
    } else if (soundPrefOn && !bgmLoading) {
      scheduleNudge();
    } else {
      hideNudge();
    }
  }

  let bgmAttempt = 0;

  async function startBgm() {
    // 只以「是否已暂停」为准：上一次被浏览器拦截的尝试不会挡住新的尝试
    if (!soundPrefOn || !bgm.paused) return;

    const attempt = ++bgmAttempt;
    bgmError = false;
    bgmLoading = true;
    syncSoundUI();

    try {
      bgm.volume = 0;
      const promise = bgm.play();
      if (promise && typeof promise.then === 'function') await promise;
    } catch (err) {
      if (attempt !== bgmAttempt) return;
      bgmLoading = false;
      bgmPlaying = false;
      syncSoundUI();
      return;
    }

    if (attempt !== bgmAttempt) return;

    if (!soundPrefOn) {
      bgm.pause();
      return;
    }

    bgmLoading = false;
    bgmPlaying = true;
    bgmError = false;
    syncSoundUI();
    fadeVolumeTo(TARGET_VOLUME, 1100);
  }

  function stopBgm() {
    clearInterval(fadeTimer);
    bgm.pause();
    bgmPlaying = false;
    bgmLoading = false;
    bgm.volume = 0;
    syncSoundUI();
  }

  function onFirstGesture(e) {
    if (!soundPrefOn) return;
    if (e.target && e.target.closest && e.target.closest('#sound-toggle, #sound-nudge')) return;
    if (bgm.paused) startBgm();
  }

  function fallbackToLocalAudio() {
    audioUsingCdn = false;
    const at = Number.isFinite(bgm.currentTime) ? bgm.currentTime : 0;
    const shouldResume = !bgm.paused || bgmLoading || bgmPlaying;
    bgmLoading = false;
    bgm.src = AUDIO_LOCAL;
    bgm.load();
    if (shouldResume && soundPrefOn) {
      bgm.addEventListener('canplay', () => {
        if (at > 0.2) { try { bgm.currentTime = at; } catch (err) { /* 忽略 */ } }
        startBgm();
      }, { once: true });
    }
    syncSoundUI();
  }

  function initAudio() {
    audioUsingCdn = true;
    bgm.src = AUDIO_CDN;
    bgm.loop = true;
    bgm.volume = 0;

    // 先尝试直接播放；若浏览器要求用户手势，则等首次轻触/按键时再响起
    if (soundPrefOn) startBgm();
    else syncSoundUI();

    // 微信内置浏览器（扫码或分享打开）：借 WeixinJSBridge 实现「点开即自动播放」
    const weixinAutoplay = () => {
      if (!soundPrefOn) return true;
      const bridge = window.WeixinJSBridge;
      if (!bridge || typeof bridge.invoke !== 'function') return false;
      try {
        bridge.invoke('getNetworkType', {}, () => {
          if (soundPrefOn && bgm.paused) startBgm();
        });
      } catch (err) { /* 忽略 */ }
      return true;
    };
    if (!weixinAutoplay()) {
      document.addEventListener('WeixinJSBridgeReady', weixinAutoplay, false);
    }

    // 页面加载完毕后再尝试一次（部分浏览器此时才放行自动播放）
    window.addEventListener('load', () => {
      if (soundPrefOn && bgm.paused && !bgmError) startBgm();
    });

    document.addEventListener('pointerdown', onFirstGesture, true);
    document.addEventListener('touchend', onFirstGesture, { capture: true, passive: true });
    document.addEventListener('click', onFirstGesture, true);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' || e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta') return;
      onFirstGesture(e);
    }, true);

    soundBtn.addEventListener('click', () => {
      if (!soundPrefOn) {
        soundPrefOn = true;
        saveSoundPref();
        startBgm();
      } else if (bgmPlaying || bgmLoading) {
        soundPrefOn = false;
        saveSoundPref();
        stopBgm();
      } else {
        soundPrefOn = true;
        saveSoundPref();
        startBgm();
      }
    });

    soundNudge.addEventListener('click', () => {
      soundPrefOn = true;
      saveSoundPref();
      startBgm();
    });

    bgm.addEventListener('playing', () => {
      bgmLoading = false;
      bgmPlaying = true;
      bgmError = false;
      syncSoundUI();
    });

    bgm.addEventListener('pause', () => {
      clearInterval(fadeTimer);
      bgmPlaying = false;
      bgmLoading = false;
      syncSoundUI();
    });

    bgm.addEventListener('waiting', () => {
      if (!bgm.paused) {
        bgmLoading = true;
        syncSoundUI();
      }
    });

    bgm.addEventListener('canplay', () => {
      if (!bgm.paused && bgmLoading) {
        bgmLoading = false;
        syncSoundUI();
        fadeVolumeTo(TARGET_VOLUME, 500);
      }
    });

    bgm.addEventListener('error', () => {
      if (audioUsingCdn) {
        fallbackToLocalAudio();
        return;
      }
      bgmLoading = false;
      bgmPlaying = false;
      bgmError = true;
      syncSoundUI();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        resumeAfterVisible = !bgm.paused;
        if (resumeAfterVisible) bgm.pause();
      } else if (resumeAfterVisible && soundPrefOn) {
        resumeAfterVisible = false;
        startBgm();
      }
    });
  }

  /* ------------------------------------------------------------------------
     访问统计与点赞（stats.js，数据保存在 Abacus 计数服务）
     ------------------------------------------------------------------------ */
  const stats = window.ExhibitStats
    ? window.ExhibitStats.create({ namespace: 'hiupeter-red-china', storageKey: 'rc-stats-v1' })
    : null;

  const workKey = (i) => pad2(WORKS[i].no);
  const formatCount = (n) => (typeof n === 'number' ? n.toLocaleString('zh-CN') : '—');
  let likeErrorTimer = 0;

  function renderLikeButton() {
    if (!likeBtn) return;
    const id = workKey(active);
    const liked = stats ? stats.isLiked(id) : false;
    const count = stats ? stats.getCount(id) : null;

    if (liked) likeBtn.classList.remove('is-busy');
    if (!likeBtn.classList.contains('is-busy')) {
      likeBtn.classList.toggle('is-liked', liked);
      likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
      likeBtn.disabled = liked;
      if (likeLabel) likeLabel.textContent = liked ? '已赞' : '点赞';
    }
    if (likeCount) {
      likeCount.hidden = count === null;
      likeCount.textContent = count === null ? '' : formatCount(count);
    }
    likeBtn.setAttribute('aria-label', liked
      ? `《${WORKS[active].title}》已点赞`
      : `为《${WORKS[active].title}》点赞`);
  }

  function syncLikeUI() {
    renderLikeButton();
    if (!stats) return;
    const id = workKey(active);
    if (stats.getCount(id) === null) {
      stats.getLikes(id, true).then(() => {
        if (workKey(active) === id) renderLikeButton();
      }).catch(() => { /* 统计服务不可用时保持原样 */ });
    }
  }

  function renderTotals() {
    if (!stats) return;
    const totals = stats.getTotals();
    document.querySelectorAll('[data-stat="views"]').forEach((el) => { el.textContent = formatCount(totals.views); });
    document.querySelectorAll('[data-stat="likes"]').forEach((el) => { el.textContent = formatCount(totals.likes); });
  }

  function renderRank() {
    if (!stats || !rankList) return;
    const rows = WORKS.map((w, i) => ({ i, no: w.no, title: w.title, count: stats.getCount(pad2(w.no)) }));
    const loaded = rows.filter((r) => r.count !== null);
    if (footerRank) footerRank.classList.toggle('is-loading', loaded.length < rows.length);
    if (loaded.length < 3) return;
    loaded.sort((a, b) => b.count - a.count || a.no - b.no);
    rankList.innerHTML = loaded.slice(0, 5).map((r, idx) =>
      `<li class="rank-item"><button class="rank-btn" type="button" data-index="${r.i}" aria-label="查看第 ${pad2(r.no)} 幅《${r.title}》，${r.count} 个赞">` +
        `<span class="rank-no">${idx + 1}</span><span class="rank-name">${pad2(r.no)} ${r.title}</span>` +
        `<span class="rank-num">♥ ${r.count.toLocaleString('zh-CN')}</span>` +
      '</button></li>'
    ).join('');
  }

  function initStats() {
    if (!stats) return;
    renderTotals();
    renderLikeButton();
    stats.onChange((kind, id) => {
      if (kind === 'views' || kind === 'likes-total') {
        renderTotals();
      } else if (kind === 'like' || kind === 'liked') {
        if (id === workKey(active)) renderLikeButton();
        renderRank();
      }
    });
    stats.trackView().catch(() => { renderTotals(); });
    stats.loadTotals().catch(() => {});
    syncLikeUI();
    // 其余作品的点赞数由限速队列在后台逐个补全，用于页脚人气榜
    window.setTimeout(() => { stats.prefetch(WORKS.map((w) => pad2(w.no))); }, 900);
  }

  /* ------------------------------------------------------------------------
     全局事件
     ------------------------------------------------------------------------ */
  function initEvents() {
    // 箭头与自动播放
    prevBtn.addEventListener('click', goPrev);
    nextBtn.addEventListener('click', goNext);

    autoplayBtn.addEventListener('click', () => {
      auto.userPaused = !auto.userPaused;
      resetAuto();
      syncAutoplayButton();
    });

    // 拖拽与点击
    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointercancel', onPointerCancel);
    stage.addEventListener('lostpointercapture', onLostPointerCapture);

    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const s = e.target.closest ? e.target.closest('.slide') : null;
        if (s) {
          e.preventDefault();
          openLightbox(Number(s.dataset.index));
        }
      }
    });

    // 全屏层：点击任意处收回
    lightbox.addEventListener('click', () => closeLightbox());
    lightbox.addEventListener('contextmenu', (e) => e.preventDefault());

    // 十个明确弹层
    openTenTop.addEventListener('click', openTen);
    openTenCaption.addEventListener('click', openTen);
    tenClose.addEventListener('click', closeTen);
    tenModal.addEventListener('click', (e) => {
      if (e.target === tenModal) closeTen();
    });

    // 点赞当前作品
    if (likeBtn) {
      likeBtn.addEventListener('click', () => {
        if (!stats) return;
        const id = workKey(active);
        if (stats.isLiked(id) || likeBtn.classList.contains('is-busy')) return;
        likeBtn.classList.remove('is-error');
        likeBtn.classList.add('is-busy');
        if (likeLabel) likeLabel.textContent = '点赞中';
        stats.like(id).then(() => {
          likeBtn.classList.remove('is-busy');
          renderLikeButton();
          if (workKey(active) === id) {
            likeBtn.classList.remove('is-pop');
            void likeBtn.offsetWidth;
            likeBtn.classList.add('is-pop');
            window.setTimeout(() => likeBtn.classList.remove('is-pop'), 620);
          }
        }, () => {
          likeBtn.classList.remove('is-busy');
          likeBtn.classList.add('is-error');
          if (likeLabel) likeLabel.textContent = '点赞失败，再试';
          window.clearTimeout(likeErrorTimer);
          likeErrorTimer = window.setTimeout(() => {
            likeBtn.classList.remove('is-error');
            renderLikeButton();
          }, 3200);
        });
      });
    }

    // 人气榜：点击跳到对应作品
    if (rankList) {
      rankList.addEventListener('click', (e) => {
        const btn = e.target.closest ? e.target.closest('.rank-btn') : null;
        if (!btn) return;
        const idx = Number(btn.dataset.index);
        if (!Number.isFinite(idx)) return;
        goToIndex(idx);
        if (gallery && typeof gallery.scrollIntoView === 'function') {
          gallery.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      });
    }

    // 键盘
    document.addEventListener('keydown', (e) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeLightbox();
        } else if (e.key === 'Tab') {
          e.preventDefault();
          try { lbClose.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
        }
        return;
      }

      if (modalOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeTen();
        } else if (e.key === 'Tab') {
          e.preventDefault();
          try { tenClose.focus({ preventScroll: true }); } catch (err) { /* 忽略 */ }
        }
        return;
      }

      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;

      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToIndex(N - 1);
      }
    });

    // 尺寸变化
    let resizeRaf = 0;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        if (lightboxOpen) closeLightbox(true, true);
        if (!modalOpen) measure();
        syncAutoplayButton();
      });
    });

    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(() => {
        if (!lightboxOpen && !modalOpen) measure();
      });
      observer.observe(stage);
    }

    compactQuery.addEventListener('change', syncAutoplayButton);

    reducedMotionQuery.addEventListener('change', (e) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        auto.userPaused = true;
        syncAutoplayButton();
      }
    });

    window.addEventListener('pageshow', () => {
      if (!bgm.paused && !soundPrefOn) bgm.pause();
    });
  }

  /* ------------------------------------------------------------------------
     启动
     ------------------------------------------------------------------------ */
  buildSlides();
  buildTimeline();
  buildTenList();

  auto.userPaused = reducedMotion;
  syncAutoplayButton();
  initStats();
  measure();
  updateActiveUI(false);

  initEvents();
  initAudio();

  window.addEventListener('load', () => {
    measure();
  });

  requestAnimationFrame(tick);
})();
