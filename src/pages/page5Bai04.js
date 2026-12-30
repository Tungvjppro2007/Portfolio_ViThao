// =====================================================================
// TRANG 05 — BÀI 04: CÔNG CỤ HỢP TÁC TRỰC TUYẾN TRONG DỰ ÁN NHÓM
// Layout riêng: 4-Tool Bento Ecosystem + Filterable 11 Screenshots + 3 Challenges
// =====================================================================

import { BAI_04 } from '../data/assignments.js';
import { UI_ICONS } from '../components/icons.js';
import { escapeHtml, renderMetaTriplet } from '../utils/helpers.js';

export function renderPage5({ openLightbox, openDocViewer }) {
  const el = document.createElement('section');
  el.className = 'page-scene';
  el.setAttribute('aria-label', 'Trang 5: Báo cáo Bài tập 04');

  const toolFilters = [
    { id: 'all', label: `Tất cả (${BAI_04.evidence.length})` },
    { id: 'trello', label: 'Trello (3)' },
    { id: 'docs', label: 'Google Docs (3)' },
    { id: 'drive', label: 'Google Drive (3)' },
    { id: 'zalo', label: 'Zalo (2)' },
  ];

  el.innerHTML = `
    <div class="page-header-band">
      <span class="washi-tape washi-tape--butter washi-tape--center"></span>
      <div class="page-header-top">
        <span class="page-kicker page-kicker--sage">Trang 05 / 08 • ${escapeHtml(BAI_04.rubricRef)}</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn--mint btn--sm" data-open-doc="bai-04">
            ${UI_ICONS.fileText} Đọc báo cáo gốc
          </button>
          <a class="btn btn--secondary btn--sm" href="${escapeHtml(BAI_04.docUrl)}" download>
            ${UI_ICONS.download} Tải .docx
          </a>
        </div>
      </div>
      <h1 class="page-title">${escapeHtml(BAI_04.title)}</h1>
      <p class="page-subtitle">${escapeHtml(BAI_04.subtitle)}</p>
      <div>
        <span class="chip chip--butter">Vai trò cá nhân: ${escapeHtml(BAI_04.role)}</span>
      </div>
    </div>

    ${renderMetaTriplet(BAI_04)}

    <!-- 4-Tool Bento Grid -->
    <h2 class="section-heading">
      <span class="section-heading-icon section-heading-icon--sage">${UI_ICONS.sparkles}</span>
      Hệ sinh thái 04 công cụ hợp tác tích hợp đồng bộ
    </h2>
    <div class="tools-bento-grid">
      ${BAI_04.tools
        .map(
          (t) => `
          <article class="tool-bento-card tool-bento-card--${t.id}">
            <span class="chip ${t.id === 'zalo' ? 'chip--strawberry' : t.id === 'trello' ? 'chip--mint' : t.id === 'drive' ? 'chip--butter' : 'chip--sage'}" style="align-self:flex-start;">
              ${escapeHtml(t.role)}
            </span>
            <h3 style="font-size:1.25rem;color:var(--text-primary);">${escapeHtml(t.name)}</h3>
            <p style="font-size:0.86rem;color:var(--text-secondary);line-height:1.52;">${escapeHtml(t.setup)}</p>
            <div style="margin-top:auto;padding-top:8px;border-top:1px dashed var(--paper-border-strong);font-size:0.8rem;color:var(--candy-mint-deep);">
              <strong>Liên nền tảng:</strong> ${escapeHtml(t.integration)}
            </div>
          </article>`
        )
        .join('')}
    </div>

    <!-- Filterable Evidence Board (Hình 1 → Hình 10) -->
    <div class="scrap-card" style="margin-bottom:var(--space-5);padding:16px 20px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div class="filter-bar" id="b04-filters">
          ${toolFilters
            .map(
              (f, idx) => `
              <button type="button" class="filter-chip ${idx === 0 ? 'is-active' : ''}" data-tool="${f.id}">
                ${escapeHtml(f.label)}
              </button>`
            )
            .join('')}
        </div>
        <button type="button" class="btn btn--butter btn--sm" id="b04-open-all">
          ${UI_ICONS.maximize} Mở bộ 11 ảnh minh chứng
        </button>
      </div>
    </div>

    <div class="evidence-masonry-grid" id="b04-gallery"></div>

    <!-- 3 Real Challenges & Solutions -->
    <div class="scrap-card scrap-card--soft-blush" style="margin-bottom:var(--space-5);">
      <h2 class="section-heading">
        <span class="section-heading-icon">${UI_ICONS.shield}</span>
        03 thách thức thực tế & giải pháp khắc phục
      </h2>
      <div class="challenges-grid">
        ${BAI_04.challenges
          .map(
            (c) => `
            <article class="scrap-card" style="padding:18px;">
              <span class="chip chip--strawberry" style="margin-bottom:8px;">Thách thức ${c.num}</span>
              <h3 style="font-size:1.02rem;margin-bottom:6px;">${escapeHtml(c.title)}</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:8px;"><strong>Nguyên nhân:</strong> ${escapeHtml(c.cause)}</p>
              <p style="font-size:0.84rem;color:var(--text-primary);background:var(--candy-sage-soft);padding:8px 10px;border-radius:10px;"><strong>Giải pháp:</strong> ${escapeHtml(c.solution)}</p>
            </article>`
          )
          .join('')}
      </div>
    </div>

    <!-- 3 Core Lessons -->
    <div class="scrap-card scrap-card--soft-sage">
      <h2 class="section-heading" style="margin-bottom:12px;">
        <span class="section-heading-icon section-heading-icon--sage">${UI_ICONS.award}</span>
        03 bài học cốt lõi rút ra
      </h2>
      <div class="challenges-grid">
        ${BAI_04.lessons
          .map(
            (l) => `
            <div style="background:var(--paper-cream);border:1.5px solid #c5d5a7;border-radius:14px;padding:14px;">
              <div style="font-family:var(--font-display);font-weight:700;color:var(--candy-leaf);margin-bottom:4px;">✦ ${escapeHtml(l.title)}</div>
              <p style="font-size:0.86rem;color:var(--text-secondary);">${escapeHtml(l.desc)}</p>
            </div>`
          )
          .join('')}
      </div>
    </div>
  `;

  const gallery = el.querySelector('#b04-gallery');

  function renderGallery(toolId) {
    const list = toolId === 'all' ? BAI_04.evidence : BAI_04.evidence.filter((e) => e.tool === toolId);
    gallery.innerHTML = list
      .map((item) => {
        const globalIdx = BAI_04.evidence.findIndex((x) => x.src === item.src);
        return `
          <figure class="evidence-card" style="margin:0;">
            <button type="button" class="evidence-thumb-btn" data-b04-idx="${globalIdx}" aria-label="Phóng to ${escapeHtml(item.fig)}: ${escapeHtml(item.title)}">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.fig)} - ${escapeHtml(item.title)}" decoding="async" />
              <span class="evidence-zoom-hint">${UI_ICONS.maximize} Phóng to</span>
            </button>
            <figcaption class="evidence-body">
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;">
                <span class="chip chip--mint" style="padding:2px 8px;font-size:0.72rem;">${escapeHtml(item.fig)}</span>
                <span class="chip" style="padding:2px 8px;font-size:0.72rem;text-transform:uppercase;">${escapeHtml(item.tool)}</span>
              </div>
              <div class="evidence-title">${escapeHtml(item.title)}</div>
              <div class="evidence-caption">${escapeHtml(item.caption)}</div>
            </figcaption>
          </figure>`;
      })
      .join('');

    gallery.querySelectorAll('[data-b04-idx]').forEach((btn) => {
      btn.addEventListener('click', () =>
        openLightbox(
          BAI_04.evidence.map((e) => ({ src: e.src, title: `${e.fig} — ${e.title}`, caption: e.caption })),
          Number(btn.getAttribute('data-b04-idx'))
        )
      );
    });
  }

  renderGallery('all');

  el.querySelectorAll('[data-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      el.querySelectorAll('[data-tool]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderGallery(btn.getAttribute('data-tool'));
    });
  });

  el.querySelector('#b04-open-all').addEventListener('click', () =>
    openLightbox(
      BAI_04.evidence.map((e) => ({ src: e.src, title: `${e.fig} — ${e.title}`, caption: e.caption })),
      0
    )
  );
  el.querySelector('[data-open-doc]').addEventListener('click', () => openDocViewer('bai-04'));

  return el;
}
