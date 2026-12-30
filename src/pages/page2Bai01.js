// =====================================================================
// TRANG 02 — BÀI 01: THAO TÁC CƠ BẢN VỚI TỆP TIN VÀ THƯ MỤC
// Layout riêng: Folder Blueprint Tree + 12-Step Filterable Timeline
// =====================================================================

import { BAI_01 } from '../data/assignments.js';
import { UI_ICONS } from '../components/icons.js';
import { escapeHtml, renderMetaTriplet } from '../utils/helpers.js';

export function renderPage2({ openLightbox, openDocViewer }) {
  const el = document.createElement('section');
  el.className = 'page-scene';
  el.setAttribute('aria-label', 'Trang 2: Báo cáo Bài tập 01');

  const allImages = BAI_01.steps.flatMap((st) =>
    st.images.map((img) => ({ ...img, stepNum: st.num }))
  );

  function treeIcon(type) {
    if (type === 'drive' || type === 'pc') return UI_ICONS.drive;
    if (type === 'folder') return UI_ICONS.folder;
    if (type === 'trash') return UI_ICONS.trash;
    return UI_ICONS.file;
  }

  el.innerHTML = `
    <div class="page-header-band">
      <span class="washi-tape washi-tape--butter"></span>
      <div class="page-header-top">
        <span class="page-kicker page-kicker--butter">Trang 02 / 08 • ${escapeHtml(BAI_01.rubricRef)}</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn--mint btn--sm" data-open-doc="bai-01">
            ${UI_ICONS.fileText} Đọc báo cáo gốc
          </button>
          <a class="btn btn--secondary btn--sm" href="${escapeHtml(BAI_01.docUrl)}" download>
            ${UI_ICONS.download} Tải .docx
          </a>
        </div>
      </div>
      <h1 class="page-title">${escapeHtml(BAI_01.title)}</h1>
      <p class="page-subtitle">${escapeHtml(BAI_01.subtitle)}</p>
    </div>

    ${renderMetaTriplet(BAI_01)}

    <!-- Top Blueprint: Folder Tree + Naming Rules -->
    <div class="b01-top-grid">
      <article class="scrap-card scrap-card--soft-butter">
        <h2 class="section-heading" style="font-size:1.18rem;">
          <span class="section-heading-icon section-heading-icon--butter">${UI_ICONS.folder}</span>
          Cấu trúc cây thư mục thực hành
        </h2>
        <div class="folder-tree">
          ${BAI_01.folderTree
            .map(
              (node) => `
              <div class="tree-row tree-indent-${node.indent}">
                ${treeIcon(node.type)}
                <span>${escapeHtml(node.name)}</span>
                <span class="tree-note">${escapeHtml(node.note)}</span>
              </div>`
            )
            .join('')}
        </div>
      </article>

      <article class="scrap-card scrap-card--soft-mint">
        <h2 class="section-heading" style="font-size:1.18rem;">
          <span class="section-heading-icon section-heading-icon--mint">${UI_ICONS.sparkles}</span>
          Quy tắc đặt tên & Bài học rút ra
        </h2>
        <ul style="display:flex;flex-direction:column;gap:10px;font-size:0.93rem;color:var(--text-primary);margin-bottom:16px;">
          ${BAI_01.namingRules.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
        <div style="padding:12px 14px;border-radius:12px;background:var(--candy-sage-soft);border:1.5px solid var(--candy-sage);font-size:0.88rem;color:var(--text-primary);">
          <strong>💡 Nhận xét & bài học:</strong> ${escapeHtml(BAI_01.lesson)}
        </div>
      </article>
    </div>

    <!-- Filter Toolbar -->
    <div class="scrap-card" style="margin-bottom:var(--space-5);padding:16px 20px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div class="filter-bar" id="b01-phase-filters" role="tablist" aria-label="Lọc theo giai đoạn thực hành">
          ${BAI_01.phases
            .map(
              (ph, idx) => `
              <button type="button" class="filter-chip ${idx === 0 ? 'is-active' : ''}" data-phase="${ph.id}">
                ${escapeHtml(ph.label)}
              </button>`
            )
            .join('')}
        </div>
        <button type="button" class="btn btn--butter btn--sm" id="b01-open-all-lb">
          ${UI_ICONS.maximize} Mở gallery 22 ảnh
        </button>
      </div>
    </div>

    <!-- 12 Steps Timeline Gallery -->
    <div class="steps-gallery-list" id="b01-steps-container"></div>
  `;

  const container = el.querySelector('#b01-steps-container');

  function renderSteps(phase) {
    const filtered = phase === 'all' ? BAI_01.steps : BAI_01.steps.filter((s) => s.phase === phase);
    container.innerHTML = filtered
      .map(
        (st) => `
        <article class="scrap-card step-card">
          <div>
            <span class="step-badge-num">Bước ${String(st.num).padStart(2, '0')} / 12</span>
            <h3 style="font-size:1.15rem;margin-bottom:8px;color:var(--text-primary);">${escapeHtml(st.title)}</h3>
            <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.58;">${escapeHtml(st.desc)}</p>
          </div>
          <div class="step-imgs-grid">
            ${st.images
              .map((img) => {
                const globalIdx = allImages.findIndex(
                  (x) => x.src === img.src && x.title === img.title
                );
                return `
                  <figure class="evidence-card" style="margin:0;">
                    <button type="button" class="evidence-thumb-btn" data-lb-global="${globalIdx}" aria-label="Phóng to ${escapeHtml(img.title)}">
                      <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.title)}" decoding="async" />
                      <span class="evidence-zoom-hint">${UI_ICONS.maximize} Phóng to</span>
                    </button>
                    <figcaption class="evidence-body">
                      <div class="evidence-title">${escapeHtml(img.title)}</div>
                      <div class="evidence-caption">${escapeHtml(img.caption)}</div>
                    </figcaption>
                  </figure>`;
              })
              .join('')}
          </div>
        </article>`
      )
      .join('');

    container.querySelectorAll('[data-lb-global]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(allImages, Number(btn.getAttribute('data-lb-global')));
      });
    });
  }

  renderSteps('all');

  el.querySelectorAll('[data-phase]').forEach((chip) => {
    chip.addEventListener('click', () => {
      el.querySelectorAll('[data-phase]').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderSteps(chip.getAttribute('data-phase'));
    });
  });

  el.querySelector('#b01-open-all-lb').addEventListener('click', () => openLightbox(allImages, 0));
  el.querySelector('[data-open-doc]').addEventListener('click', () => openDocViewer('bai-01'));

  return el;
}
