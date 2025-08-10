/* ---------- helpers ---------- */
const qs     = sel => document.querySelector(sel);
const qsa    = sel => [...document.querySelectorAll(sel)];
const fmtPct = n   => (n * 100).toFixed(0) + '%';

function formatAum(etf) {
  if (etf?.capitalization) return etf.capitalization;
  if (typeof etf?.aum_bil === 'number') return `$${etf.aum_bil.toFixed(1)}B`;
  return '';
}

function pickTopTwoBySize(etfs) {
  if (!Array.isArray(etfs) || etfs.length === 0) return [];
  const withAum = etfs.filter(e => typeof e.aum_bil === 'number');
  if (withAum.length === 0) return [];
  const big = withAum.filter(e => e.aum_bil >= 1)
    .sort((a,b) => (b.aum_bil - a.aum_bil));
  return big.slice(0, 2);
}

/* ---------- navbar home ---------- */
function goHome() {
  qs('#step-quiz').classList.remove('d-none');
  qs('#step-strategies').classList.add('d-none');
  qs('#step-detail').classList.add('d-none');
  // reset selections
  window.userProfile = undefined;
  window.selectedStrategy = undefined;
}
['#navHome', '#navBrand', '#btnBackToStartFromStrategies', '#btnBackToStartFromDetail']
  .forEach(id => {
    document.addEventListener('click', e => {
      const t = e.target.closest(id);
      if (t) goHome();
    });
  });

/* ---------- step 1: quiz ---------- */
qs('#btnQuizContinue').onclick = () => {
  const market = qs('#market').value;

  if (!market) {
    alert('Please select where you trade.');
    return;
  }

  // store
  window.userProfile = { market };

  // render strategies
  const wrapper = qs('#strategyCards');
  wrapper.innerHTML = '';
  strategies.forEach(s => {
    const links = [
      ...(s.learnLinks || []).map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`),
      ...(s.researchLinks || []).map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`)
    ].join(' · ');

    wrapper.insertAdjacentHTML('beforeend', `
      <div class="col-sm-6 col-lg-4">
        <div class="card h-100 strategy-card" data-id="${s.id}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${s.name}</h5>
            <p class="card-text small flex-grow-1">${s.description}</p>
            <div class="small text-muted">
              <div><strong>Expected return:</strong> ${s.expectedReturn || '—'}</div>
              <div><strong>Volatility:</strong> ${s.expectedVolatility || '—'}</div>
              ${links ? `<div class="mt-1">${links}</div>` : ''}
            </div>
          </div>
        </div>
      </div>
    `);
  });

  qs('#step-quiz').classList.add('d-none');
  qs('#step-strategies').classList.remove('d-none');
};

/* ---------- step 2: pick strategy ---------- */
qs('#strategyCards').onclick = e => {
  const card = e.target.closest('.strategy-card[data-id]');
  if (!card) return;
  const strategy = strategies.find(s => s.id === card.dataset.id);
  if (!strategy) return;

  window.selectedStrategy = strategy;
  renderDetail(strategy);
};

function renderDetail(strategy) {
  // headline
  qs('#detailStrategyName').textContent = strategy.name;
  qs('#detailDescription').textContent  = strategy.description;

  // meta block
  const metaLines = [];
  if (strategy.expectedReturn) metaLines.push(`<span class="badge bg-success-subtle text-success border">Expected return: ${strategy.expectedReturn}</span>`);
  if (strategy.expectedVolatility) metaLines.push(`<span class="badge bg-warning-subtle text-warning border">Volatility: ${strategy.expectedVolatility}</span>`);
  const learn = (strategy.learnLinks||[]).map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join(' · ');
  const research = (strategy.researchLinks||[]).map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join(' · ');
  const linksRow = [learn && `Learn: ${learn}`, research && `Research: ${research}`].filter(Boolean).join(' | ');
  qs('#detailMeta').innerHTML = `
    <div class="d-flex flex-wrap gap-2 mb-1">${metaLines.join('')}</div>
    ${linksRow ? `<div class="small text-muted">${linksRow}</div>` : ''}
  `;

  // build ETF table (top 2 by AUM >= $1B only)
  const market = window.userProfile.market;
  let tableHTML = `
    <table class="table table-sm table-bordered align-middle">
      <thead class="table-light">
        <tr>
          <th>Asset class</th>
          <th width="10%">Weight</th>
          <th>ETF suggestions (largest, AUM ≥ $1B)</th>
        </tr>
      </thead>
      <tbody>
  `;

  strategy.assetAllocation.forEach(slice => {
    const etfs = etfDatabase[slice.assetClass]?.[market] || [];
    const options = pickTopTwoBySize(etfs);
    const list = options
      .map(e => {
        const link = e.link ? `<a href="${e.link}" target="_blank" rel="noopener">${e.ticker}</a>` : e.ticker;
        const details = [
          e.name,
          e.isin ? `ISIN: ${e.isin}` : null,
          e.ter != null ? `TER: ${e.ter}%` : null,
          e.exchange ? `Exchange: ${e.exchange}` : null,
          e.currency ? `CCY: ${e.currency}` : null,
          formatAum(e) ? `AUM: ${formatAum(e)}` : null
        ].filter(Boolean).join(' · ');
        return `${link} — <span class="text-muted">${details}</span>`;
      })
      .join('<br>');
    tableHTML += `
      <tr>
        <td>${slice.assetClass}</td>
        <td>${fmtPct(slice.weight)}</td>
        <td>${list || '<em>No qualifying ETFs (AUM ≥ $1B) for this market</em>'}</td>
      </tr>`;
  });

  tableHTML += '</tbody></table>';
  qs('#etfTableWrapper').innerHTML = tableHTML;

  // swap screens
  qs('#step-strategies').classList.add('d-none');
  qs('#step-detail').classList.remove('d-none');
}

/* ---------- back buttons ---------- */
qs('#btnBack').onclick = () => {
  qs('#step-detail').classList.add('d-none');
  qs('#step-strategies').classList.remove('d-none');
};

/* ---------- Excel / CSV export ---------- */
qs('#btnDownload').onclick = () => {
  if (!window.selectedStrategy) return;

  const market = window.userProfile.market;
  const header = [
    'Asset class', 'Weight %', 'ETF option #', 'ETF ticker', 'ETF name', 'ISIN', 'TER %', 'Exchange', 'Currency', 'AUM (bn)', 'Link'
  ];
  const rows = [header];

  window.selectedStrategy.assetAllocation.forEach(slice => {
    const allEtfs = etfDatabase[slice.assetClass]?.[market] || [];
    const options = pickTopTwoBySize(allEtfs);

    if (options.length === 0) {
      rows.push([slice.assetClass, (slice.weight * 100).toFixed(0), '', '', '', '', '', '', '', '', '']);
      return;
    }

    options.forEach((etf, idx) => {
      rows.push([
        idx === 0 ? slice.assetClass : '',
        idx === 0 ? (slice.weight * 100).toFixed(0) : '',
        `#${idx + 1}`,
        etf?.ticker || '',
        etf?.name   || '',
        etf?.isin   || '',
        etf?.ter    ?? '',
        etf?.exchange || '',
        etf?.currency || '',
        typeof etf?.aum_bil === 'number' ? etf.aum_bil.toFixed(1) : '',
        etf?.link || ''
      ]);
    });
  });

  const filename = `ETF_portfolio_${window.selectedStrategy.id}_${market}.xlsx`;

  if (typeof XLSX !== 'undefined' && XLSX?.utils?.aoa_to_sheet) {
    const ws  = XLSX.utils.aoa_to_sheet(rows);
    const wb  = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Portfolio');
    XLSX.writeFile(wb, filename);
  } else {
    // Fallback CSV
    const csv = rows.map(r => r.map(x => {
      const s = String(x ?? '');
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename.replace(/\.xlsx$/, '.csv');
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
};
