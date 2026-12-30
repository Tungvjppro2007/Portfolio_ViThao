// =====================================================================
// TRANG 03 — BÀI 02: TÌM KIẾM VÀ ĐÁNH GIÁ THÔNG TIN HỌC THUẬT
// Layout riêng: Dossier + Search/Filter 14 Harvard Refs + Cards/Table View
// =====================================================================

import { BAI_02 } from '../data/assignments.js';
import { UI_ICONS } from '../components/icons.js';
import { escapeHtml, renderMetaTriplet } from '../utils/helpers.js';

export function renderPage3({ openDocViewer }) {
  const el = document.createElement('section');
  el.className = 'page-scene';
  el.setAttribute('aria-label', 'Trang 3: Báo cáo Bài tập 02');

  let activeCat = 'all';
  let query = '';
  let viewMode = 'cards';

  el.innerHTML = `
    <div class="page-header-band">
      <span class="washi-tape washi-tape--mint"></span>
      <div class="page-header-top">
        <span class="page-kicker page-kicker--mint">Trang 03 / 08 • ${escapeHtml(BAI_02.rubricRef)}</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn--mint btn--sm" data-open-doc="bai-02">
            ${UI_ICONS.fileText} Đọc trọn bộ 18 trang
          </button>
          <a class="btn btn--secondary btn--sm" href="${escapeHtml(BAI_02.docUrl)}" download>
            ${UI_ICONS.download} Tải .docx
          </a>
        </div>
      </div>
      <h1 class="page-title">${escapeHtml(BAI_02.title)}</h1>
      <p class="page-subtitle">${escapeHtml(BAI_02.subtitle)}</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <span class="chip chip--mint">Chuyên ngành: Tài chính – Ngân hàng</span>
        <span class="chip chip--butter">${escapeHtml(BAI_02.scope)}</span>
        <span class="chip chip--sage">14 tài liệu chuẩn Harvard</span>
      </div>
    </div>

    ${renderMetaTriplet(BAI_02)}

    <!-- 5 Source Pillars -->
    <div style="margin-bottom:var(--space-6);">
      <h2 class="section-heading">
        <span class="section-heading-icon section-heading-icon--mint">${UI_ICONS.search}</span>
        5 nhóm nguồn tìm kiếm học thuật đã khai thác
      </h2>
      <div class="b02-pillars">
        ${BAI_02.sourcePillars
          .map(
            (p) => `
            <div class="pillar-card">
              <div class="pillar-card-title">${escapeHtml(p.title)}</div>
              <div class="pillar-card-desc">${escapeHtml(p.desc)}</div>
            </div>`
          )
          .join('')}
      </div>
    </div>

    <!-- Search & Filter Controls -->
    <div class="scrap-card" style="margin-bottom:var(--space-5);padding:16px 20px;">
      <div class="search-controls-bar" style="margin-bottom:12px;">
        <div class="search-input-wrap">
          ${UI_ICONS.search}
          <input type="search" class="search-input" id="b02-search" placeholder="Tìm tác giả, từ khóa (ADB, SBV, Gen Z, Elsevier...)" aria-label="Tìm kiếm tài liệu tham khảo" />
        </div>
        <div style="display:inline-flex;gap:8px;align-items:center;">
          <button type="button" class="filter-chip is-active" id="b02-view-cards">Dạng thẻ</button>
          <button type="button" class="filter-chip" id="b02-view-table">Bảng 6 cột</button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
        <div class="filter-bar" id="b02-cats">
          <button type="button" class="filter-chip is-active" data-cat="all">Tất cả (14)</button>
          <button type="button" class="filter-chip" data-cat="journal">Bài báo khoa học (6)</button>
          <button type="button" class="filter-chip" data-cat="report">Báo cáo QT & Sách (3)</button>
          <button type="button" class="filter-chip" data-cat="industry">Chuyên khảo ngành (4)</button>
          <button type="button" class="filter-chip" data-cat="official">Cơ quan quản lý (1)</button>
        </div>
        <span class="chip chip--butter" id="b02-count-label">Hiển thị 14 / 14 nguồn</span>
      </div>
      <p style="font-size:0.78rem;color:var(--text-muted);margin-top:8px;">
        ℹ️ Lưu ý: Trong tệp báo cáo gốc <code>Bai-02_Tim-kiem-va-danh-gia-thong-tin-hoc-thuat.docx</code> không chứa ảnh chụp màn hình; toàn bộ 14 tài liệu chuẩn Harvard và bảng đánh giá 6 cột được hiển thị đầy đủ tại đây.
      </p>
    </div>

    <div id="b02-results"></div>

    <div class="scrap-card scrap-card--soft-sage" style="margin-top:var(--space-5);">
      <h3 class="section-heading" style="margin-bottom:6px;font-size:1.1rem;">
        <span class="section-heading-icon section-heading-icon--sage">${UI_ICONS.award}</span>
        Bài học kinh nghiệm về khai thác thông tin học thuật
      </h3>
      <p style="font-size:0.92rem;color:var(--text-secondary);">${escapeHtml(BAI_02.lesson)}</p>
    </div>
  `;

  // Fix exact category count dynamically so filter badges are 100% accurate
  const catBtns = el.querySelectorAll('[data-cat]');
  catBtns.forEach((btn) => {
    const c = btn.getAttribute('data-cat');
    if (c === 'all') btn.textContent = `Tất cả (${BAI_02.references.length})`;
    else {
      const cnt = BAI_02.references.filter((r) => r.category === c).length;
      const baseName = btn.textContent.replace(/\s*\(\d+\)$/, '');
      btn.textContent = `${baseName} (${cnt})`;
    }
  });

  const resultsEl = el.querySelector('#b02-results');
  const countEl = el.querySelector('#b02-count-label');

  function getFiltered() {
    const q = query.trim().toLowerCase();
    return BAI_02.references.filter((r) => {
      const catOk = activeCat === 'all' || r.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      return `${r.citation} ${r.author} ${r.sourceName} ${r.method} ${r.academic} ${r.pros} ${r.cons} ${r.rating}`
        .toLowerCase()
        .includes(q);
    });
  }

  function catChipClass(cat) {
    if (cat === 'journal') return 'chip--strawberry';
    if (cat === 'official') return 'chip--sage';
    if (cat === 'report') return 'chip--mint';
    return 'chip--butter';
  }

  function render() {
    const list = getFiltered();
    countEl.textContent = `Hiển thị ${list.length} / ${BAI_02.references.length} nguồn`;

    if (!list.length) {
      resultsEl.innerHTML = `<div class="scrap-card" style="text-align:center;color:var(--text-muted);">Không tìm thấy tài liệu khớp từ khóa “${escapeHtml(query)}”. Hãy thử xóa bộ lọc hoặc nhập từ khóa khác.</div>`;
      return;
    }

    if (viewMode === 'table') {
      resultsEl.innerHTML = `
        <div class="table-scroll-wrap">
          <table class="candy-table" style="min-width:920px;">
            <thead>
              <tr>
                <th>STT & Tên tài liệu (Harvard)</th>
                <th>Loại nguồn</th>
                <th>Tác giả / Cơ quan</th>
                <th>Phương pháp nghiên cứu</th>
                <th>Trích dẫn & Học thuật</th>
                <th>Ưu, nhược điểm & Xếp hạng</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map(
                  (r) => `
                  <tr>
                    <td><strong>#${r.id}.</strong> ${escapeHtml(r.citation)}</td>
                    <td><span class="chip ${catChipClass(r.category)}">${escapeHtml(r.categoryLabel)}</span></td>
                    <td>${escapeHtml(r.author)}</td>
                    <td>${escapeHtml(r.method)}</td>
                    <td>${escapeHtml(r.academic)}</td>
                    <td>
                      <strong>Ưu điểm:</strong> ${escapeHtml(r.pros)}<br>
                      <strong>Nhược điểm:</strong> ${escapeHtml(r.cons)}<br>
                      <span class="chip chip--sage" style="margin-top:4px;">★ ${escapeHtml(r.rating)}</span>
                    </td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      resultsEl.innerHTML = `
        <div class="ref-cards-grid">
          ${list
            .map(
              (r) => `
              <article class="ref-card">
                <div class="ref-card-header">
                  <span class="chip ${catChipClass(r.category)}">#${String(r.id).padStart(2, '0')} • ${escapeHtml(r.categoryLabel)}</span>
                  <span class="chip chip--sage">★ ${escapeHtml(r.rating)}</span>
                </div>
                <div class="ref-citation">${escapeHtml(r.citation)}</div>
                <div style="font-size:0.78rem;color:var(--candy-mint-deep);font-weight:600;">Nguồn: ${escapeHtml(r.sourceName)}</div>
                <div class="ref-details-grid">
                  <div><strong>Tác giả / Đơn vị:</strong> ${escapeHtml(r.author)}</div>
                  <div><strong>Phương pháp:</strong> ${escapeHtml(r.method)}</div>
                  <div><strong>Tính học thuật:</strong> ${escapeHtml(r.academic)}</div>
                  <div><strong>Ưu điểm:</strong> ${escapeHtml(r.pros)}</div>
                  <div><strong>Nhược điểm:</strong> ${escapeHtml(r.cons)}</div>
                </div>
              </article>`
            )
            .join('')}
        </div>
      `;
    }
  }

  render();

  el.querySelector('#b02-search').addEventListener('input', (e) => {
    query = e.target.value;
    render();
  });

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      catBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeCat = btn.getAttribute('data-cat');
      render();
    });
  });

  const btnCards = el.querySelector('#b02-view-cards');
  const btnTable = el.querySelector('#b02-view-table');
  btnCards.addEventListener('click', () => {
    viewMode = 'cards';
    btnCards.classList.add('is-active');
    btnTable.classList.remove('is-active');
    render();
  });
  btnTable.addEventListener('click', () => {
    viewMode = 'table';
    btnTable.classList.add('is-active');
    btnCards.classList.remove('is-active');
    render();
  });

  el.querySelector('[data-open-doc]').addEventListener('click', () => openDocViewer('bai-02'));

  return el;
}
