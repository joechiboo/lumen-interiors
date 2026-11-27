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
    document.getElementById('cases-grid').innerHTML = list.map((c) => `
      <article class="case">
        <div class="ph" style="background:${esc(c.bg)}">[${esc(c.title)} 完工照]</div>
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
      </article>`).join('');
  }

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
