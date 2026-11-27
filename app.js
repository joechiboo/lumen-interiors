(function () {
  const STYLES = ['全部', ...new Set(CASES.map((c) => c.style))];
  let current = '全部';

  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function renderFilters() {
    const el = document.getElementById('filters');
    el.innerHTML = STYLES.map((s) =>
      `<button type="button" class="${s === current ? 'on' : ''}" data-style="${esc(s)}">${esc(s)}</button>`
    ).join('');
    el.querySelectorAll('button').forEach((b) =>
      b.addEventListener('click', () => { current = b.dataset.style; renderFilters(); renderCases(); })
    );
  }

  function renderCases() {
    const list = CASES.filter((c) => current === '全部' || c.style === current);
    const grid = document.getElementById('cases-grid');
    grid.innerHTML = list.map((c) => {
      const cover = c.photos[c.cover || 0];
      return `
      <article class="case">
        <button type="button" class="case-cover" data-case="${CASES.indexOf(c)}" aria-label="看 ${esc(c.title)} 的 ${c.photos.length} 張完工照">
          <img src="${esc(cover.src)}-sm.webp" alt="${esc(cover.caption)}" loading="lazy">
          <span class="count">${c.photos.length} 張照片</span>
        </button>
        <div class="case-body">
          <div class="case-head"><h3>${esc(c.title)}</h3><span class="tag">${esc(c.style)}</span></div>
          <div class="facts">
            <div><span>坪數</span>${esc(c.size)}</div>
            <div><span>屋齡</span>${esc(c.age)}</div>
            <div><span>總預算</span>${esc(c.budget)}</div>
            <div><span>工期</span>${esc(c.period)}</div>
          </div>
          <div class="case-foot"><span>施工紀錄 ${esc(c.logs)} 則</span><span>屋主已驗證評價 ✓</span></div>
        </div>
      </article>`;
    }).join('');
    grid.querySelectorAll('.case-cover').forEach((b) =>
      b.addEventListener('click', () => openLightbox(CASES[+b.dataset.case], 0))
    );
  }

  // 相簿燈箱：點封面開啟，左右鍵／按鈕切換，Esc 或點背景關閉
  const box = document.getElementById('lightbox');
  let lbCase = null;
  let lbIndex = 0;

  function showPhoto() {
    const p = lbCase.photos[lbIndex];
    box.querySelector('img').src = `${p.src}.webp`;
    box.querySelector('img').alt = p.caption;
    box.querySelector('.lb-caption').textContent = `${lbCase.title}｜${p.caption}`;
    box.querySelector('.lb-count').textContent = `${lbIndex + 1} / ${lbCase.photos.length}`;
  }

  function openLightbox(c, i) {
    lbCase = c;
    lbIndex = i;
    showPhoto();
    box.showModal();
  }

  function step(d) {
    lbIndex = (lbIndex + d + lbCase.photos.length) % lbCase.photos.length;
    showPhoto();
  }

  box.querySelector('.lb-prev').addEventListener('click', () => step(-1));
  box.querySelector('.lb-next').addEventListener('click', () => step(1));
  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  function renderSteps() {
    document.getElementById('steps').innerHTML = STEPS.map((s, i) => `
      <div class="step">
        <div class="n">STEP ${i + 1}</div>
        <div class="t">${esc(s.title)}</div>
        <div class="d">${esc(s.desc)}</div>
        <div class="p">付款：${esc(s.pay)}</div>
      </div>`).join('');
  }

  function renderReviews() {
    document.getElementById('reviews-grid').innerHTML = REVIEWS.map((r) => `
      <div class="review">
        <p>${esc(r.text)}</p>
        <div class="who">${esc(r.who)}・${esc(r.caseName)}</div>
        <div class="ok">✓ 已驗證屋主</div>
      </div>`).join('');
  }

  renderFilters();
  renderCases();
  renderSteps();
  renderReviews();
})();
