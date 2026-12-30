// =====================================================================
// TRANG 06 — BÀI 05: SÁNG TẠO NỘI DUNG VỚI AI TẠO SINH
// Layout riêng: Creative Studio — Hero Infographic V3 + Donut 62%/38% + Filmstrip
// =====================================================================

import { BAI_05 } from '../data/assignments.js';
import { UI_ICONS } from '../components/icons.js';
import { escapeHtml, renderMetaTriplet } from '../utils/helpers.js';

function renderContributionDonut(items) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const segments = items
    .map((it) => {
      const dash = (it.percent / 100) * circumference;
      const seg = `<circle cx="76" cy="76" r="${radius}" fill="none" stroke="${it.color}" stroke-width="22" stroke-dasharray="${dash} ${circumference}" stroke-dashoffset="${-offset}" transform="rotate(-90 76 76)" />`;
      offset += dash;
      return seg;
    })
    .join('');

  return `
    <svg viewBox="0 0 152 152" width="152" height="152" role="img" aria-label="Biểu đồ tỷ trọng đóng góp: 62% cá nhân, 38% AI tạo sinh">
      <circle cx="76" cy="76" r="${radius}" fill="none" stroke="#F4EAE0" stroke-width="22" />
      ${segments}
      <text x="76" y="72" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22" fill="#B83731">62%</text>
      <text x="76" y="92" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-weight="600" font-size="11" fill="#68504B">Cá nhân</text>
    </svg>
  `;
}

export function renderPage6({ openLightbox, openDocViewer }) {
  const el = document.createElement('section');
  el.className = 'page-scene';
  el.setAttribute('aria-label', 'Trang 6: Báo cáo Bài tập 05');

  const allImages = [
    { src: BAI_05.finalProduct.src, title: BAI_05.finalProduct.title, caption: BAI_05.finalProduct.caption },
    ...BAI_05.processGallery.map((p) => ({ src: p.src, title: `${p.step} — ${p.title}`, caption: p.caption })),
  ];

  el.innerHTML = `
    <div class="page-header-band">
      <span class="washi-tape washi-tape--gingham"></span>
      <div class="page-header-top">
        <span class="page-kicker">Trang 06 / 08 • ${escapeHtml(BAI_05.rubricRef)}</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn--mint btn--sm" data-open-doc="bai-05">
            ${UI_ICONS.fileText} Đọc báo cáo gốc
          </button>
          <a class="btn btn--secondary btn--sm" href="${escapeHtml(BAI_05.docUrl)}" download>
            ${UI_ICONS.download} Tải .docx
          </a>
        </div>
      </div>
      <h1 class="page-title">${escapeHtml(BAI_05.title)}</h1>
      <p class="page-subtitle">${escapeHtml(BAI_05.subtitle)}</p>
    </div>

    ${renderMetaTriplet(BAI_05)}

    <!-- Studio Hero: Actual Finished Infographic V3 + Breakdown & Contribution Donut -->
    <div class="studio-hero-grid">
      <article class="infographic-spotlight stamp-frame">
        <div style="display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="chip chip--strawberry">Sản phẩm hoàn thiện • Phiên bản V3</span>
          <button type="button" class="btn btn--butter btn--sm" data-b05-open="0">
            ${UI_ICONS.maximize} Xem toàn màn hình
          </button>
        </div>
        <button type="button" class="infographic-preview-btn" data-b05-open="0" aria-label="Phóng to Infographic hoàn chỉnh Lá Chắn Tài Chính Số">
          <img src="${escapeHtml(BAI_05.finalProduct.src)}" alt="${escapeHtml(BAI_05.finalProduct.title)}" />
        </button>
        <p style="font-size:0.84rem;color:var(--text-secondary);text-align:center;">
          ${escapeHtml(BAI_05.finalProduct.caption)}
        </p>
      </article>

      <div style="display:flex;flex-direction:column;gap:var(--space-5);">
        <!-- 62% Human / 38% AI Donut -->
        <article class="scrap-card scrap-card--soft-butter">
          <h2 class="section-heading" style="font-size:1.15rem;margin-bottom:12px;">
            <span class="section-heading-icon section-heading-icon--butter">${UI_ICONS.award}</span>
            Minh bạch tỷ trọng đóng góp (62% / 38% AI)
          </h2>
          <div class="contribution-card">
            <div class="donut-wrap">${renderContributionDonut(BAI_05.contribution)}</div>
            <div class="donut-legend">
              ${BAI_05.contribution
                .map(
                  (c) => `
                  <div class="legend-row">
                    <span><span class="legend-dot" style="background:${c.color};"></span><strong>${escapeHtml(c.label)}</strong></span>
                    <span class="chip" style="padding:2px 8px;">${c.percent}%</span>
                  </div>`
                )
                .join('')}
            </div>
          </div>
        </article>

        <!-- 3 Layers of the Infographic -->
        <article class="scrap-card scrap-card--soft-mint">
          <h2 class="section-heading" style="font-size:1.15rem;margin-bottom:12px;">
            <span class="section-heading-icon section-heading-icon--mint">${UI_ICONS.sparkles}</span>
            Cấu trúc 3 tầng nội dung của ấn phẩm
          </h2>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${BAI_05.layers
              .map(
                (l) => `
                <div style="background:var(--paper-cream);border:1.5px solid var(--paper-border);border-radius:14px;padding:12px 14px;">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    <span class="chip chip--${l.color}">${escapeHtml(l.num)}</span>
                    <strong style="font-family:var(--font-display);font-size:0.95rem;">${escapeHtml(l.title)}</strong>
                  </div>
                  <ul style="font-size:0.84rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:4px;">
                    ${l.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                  </ul>
                </div>`
              )
              .join('')}
          </div>
        </article>
      </div>
    </div>

    <!-- Process Evidence Filmstrip (Hình 1 → Hình 5) -->
    <div style="margin-bottom:var(--space-6);">
      <h2 class="section-heading">
        <span class="section-heading-icon">${UI_ICONS.sparkles}</span>
        Nhật ký quy trình sáng tạo & tinh chỉnh (Hình 1 → Hình 5)
      </h2>
      <div class="filmstrip-grid">
        ${BAI_05.processGallery
          .map(
            (item, idx) => `
            <figure class="evidence-card" style="margin:0;">
              <button type="button" class="evidence-thumb-btn" data-b05-open="${idx + 1}" aria-label="Phóng to ${escapeHtml(item.step)}: ${escapeHtml(item.title)}">
                <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.step)} - ${escapeHtml(item.title)}" decoding="async" />
                <span class="evidence-zoom-hint">${UI_ICONS.maximize}</span>
              </button>
              <figcaption class="evidence-body">
                <span class="chip chip--butter" style="align-self:flex-start;padding:2px 8px;font-size:0.72rem;">${escapeHtml(item.step)}</span>
                <div class="evidence-title" style="font-size:0.9rem;">${escapeHtml(item.title)}</div>
                <div class="evidence-caption" style="font-size:0.78rem;">${escapeHtml(item.caption)}</div>
              </figcaption>
            </figure>`
          )
          .join('')}
      </div>
    </div>

    <!-- Version History V1 -> V2 -> V3 + 3 Ethics -->
    <div class="summary-split-grid">
      <article class="scrap-card">
        <h2 class="section-heading" style="font-size:1.15rem;">
          <span class="section-heading-icon section-heading-icon--butter">${UI_ICONS.sparkles}</span>
          Lịch sử phiên bản (V1 → V2 → V3)
        </h2>
        <div class="table-scroll-wrap">
          <table class="candy-table" style="min-width:460px;">
            <thead>
              <tr>
                <th>Phiên bản</th>
                <th>Hạn chế phát hiện</th>
                <th>Quyết định nâng cấp</th>
              </tr>
            </thead>
            <tbody>
              ${BAI_05.versions
                .map(
                  (v) => `
                  <tr>
                    <td><strong>${escapeHtml(v.ver)}</strong><br><span style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(v.desc)}</span></td>
                    <td>${escapeHtml(v.issue)}</td>
                    <td>${escapeHtml(v.action)}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </article>

      <article class="scrap-card scrap-card--soft-sage">
        <h2 class="section-heading" style="font-size:1.15rem;">
          <span class="section-heading-icon section-heading-icon--sage">${UI_ICONS.shield}</span>
          3 vấn đề đạo đức trong truyền thông TCNH
        </h2>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px;">
          ${BAI_05.ethics
            .map(
              (et) => `
              <div style="background:var(--paper-cream);border:1.5px solid #c5d5a7;border-radius:12px;padding:12px;">
                <div style="font-family:var(--font-display);font-weight:700;color:var(--candy-leaf);margin-bottom:3px;">✓ ${escapeHtml(et.title)}</div>
                <p style="font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(et.desc)}</p>
              </div>`
            )
            .join('')}
        </div>
        <div style="font-size:0.84rem;color:var(--text-primary);background:var(--candy-butter-soft);padding:10px 12px;border-radius:10px;border:1px dashed var(--candy-honey);">
          <strong>Bài học rút ra:</strong> ${escapeHtml(BAI_05.lesson)}
        </div>
      </article>
    </div>
  `;

  el.querySelectorAll('[data-b05-open]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(allImages, Number(btn.getAttribute('data-b05-open'))));
  });
  el.querySelector('[data-open-doc]').addEventListener('click', () => openDocViewer('bai-05'));

  return el;
}
