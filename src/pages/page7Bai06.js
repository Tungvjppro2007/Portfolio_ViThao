// =====================================================================
// TRANG 07 — BÀI 06: SỬ DỤNG AI CÓ TRÁCH NHIỆM TRONG HỌC TẬP & NGHIÊN CỨU
// Layout riêng: Editorial Ethics Charter + 8 Principles + 4 Deep-Dive Tabs
// =====================================================================

import { BAI_06 } from '../data/assignments.js';
import { UI_ICONS } from '../components/icons.js';
import { copyToClipboard, escapeHtml, renderMetaTriplet } from '../utils/helpers.js';

export function renderPage7({ openLightbox, openDocViewer }) {
  const el = document.createElement('section');
  el.className = 'page-scene';
  el.setAttribute('aria-label', 'Trang 7: Báo cáo Bài tập 06');

  el.innerHTML = `
    <div class="page-header-band">
      <span class="washi-tape washi-tape--mint washi-tape--right"></span>
      <div class="page-header-top">
        <span class="page-kicker page-kicker--mint">Trang 07 / 08 • ${escapeHtml(BAI_06.rubricRef)}</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn--mint btn--sm" data-open-doc="bai-06">
            ${UI_ICONS.fileText} Đọc toàn văn 9 trang
          </button>
          <a class="btn btn--secondary btn--sm" href="${escapeHtml(BAI_06.docUrl)}" download>
            ${UI_ICONS.download} Tải .docx
          </a>
        </div>
      </div>
      <h1 class="page-title">${escapeHtml(BAI_06.title)}</h1>
      <p class="page-subtitle">${escapeHtml(BAI_06.subtitle)}</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <span class="chip chip--mint">Tham chiếu: OECD & UNESCO</span>
        <span class="chip chip--strawberry">7 vấn đề đạo đức</span>
        <span class="chip chip--butter">5 prompt kiểm chứng</span>
        <span class="chip chip--sage">8 nguyên tắc cốt lõi</span>
      </div>
    </div>

    ${renderMetaTriplet(BAI_06)}

    <!-- Editorial Hero + Academic Infographic Spotlight -->
    <div class="ethics-hero-grid">
      <div class="scrap-card scrap-card--soft-blush" style="display:flex;flex-direction:column;gap:14px;">
        <h2 class="section-heading" style="margin-bottom:0;">
          <span class="section-heading-icon">${UI_ICONS.shield}</span>
          Cam kết cá nhân của sinh viên TCNH
        </h2>
        <blockquote style="margin:0;padding:16px 18px;border-left:5px solid var(--candy-strawberry);background:var(--paper-cream);border-radius:12px;font-size:0.95rem;line-height:1.7;color:var(--text-primary);font-style:italic;">
          “${escapeHtml(BAI_06.commitment)}”
        </blockquote>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">
          ${BAI_06.gallery.slice(1).map((img, i) => `
            <figure class="evidence-card" style="margin:0;">
              <button type="button" class="evidence-thumb-btn" data-b06-open="${i + 1}" aria-label="Phóng to ${escapeHtml(img.title)}">
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.title)}" decoding="async" />
                <span class="evidence-zoom-hint">${UI_ICONS.maximize}</span>
              </button>
              <figcaption class="evidence-body" style="padding:8px 10px;">
                <div class="evidence-caption" style="font-size:0.76rem;">${escapeHtml(img.title)}</div>
              </figcaption>
            </figure>
          `).join('')}
        </div>
      </div>

      <article class="infographic-spotlight stamp-frame">
        <div style="display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="chip chip--mint">Infographic học thuật tổng hợp</span>
          <button type="button" class="btn btn--butter btn--sm" data-b06-open="0">
            ${UI_ICONS.maximize} Phóng to
          </button>
        </div>
        <button type="button" class="infographic-preview-btn" style="max-height:460px;" data-b06-open="0" aria-label="Phóng to Infographic học thuật AI trong đánh giá tín dụng">
          <img src="${escapeHtml(BAI_06.gallery[0].src)}" alt="${escapeHtml(BAI_06.gallery[0].title)}" style="max-height:460px;" />
        </button>
        <p style="font-size:0.82rem;color:var(--text-secondary);text-align:center;">
          ${escapeHtml(BAI_06.gallery[0].caption)}
        </p>
      </article>
    </div>

    <!-- 8 Principles Stamp Grid -->
    <div style="margin-bottom:var(--space-6);">
      <h2 class="section-heading">
        <span class="section-heading-icon section-heading-icon--sage">${UI_ICONS.award}</span>
        Tám nguyên tắc sử dụng AI có trách nhiệm
      </h2>
      <div class="principles-grid">
        ${BAI_06.eightPrinciples
          .map(
            (p) => `
            <article class="principle-stamp">
              <span class="principle-num">${String(p.num).padStart(2, '0')}</span>
              <h3 style="font-size:0.98rem;color:var(--text-primary);">${escapeHtml(p.title)}</h3>
              <p style="font-size:0.82rem;color:var(--text-secondary);line-height:1.5;">${escapeHtml(p.example)}</p>
            </article>`
          )
          .join('')}
      </div>
    </div>

    <!-- Interactive 4-Tab Deep Dive -->
    <div class="scrap-card">
      <div class="filter-bar" id="b06-tabs" style="margin-bottom:var(--space-5);" role="tablist">
        <button type="button" class="filter-chip is-active" data-b06-tab="ethics">7 vấn đề đạo đức</button>
        <button type="button" class="filter-chip" data-b06-tab="verify">Kiểm chứng kết quả AI</button>
        <button type="button" class="filter-chip" data-b06-tab="prompts">Bộ 5 Prompt có trách nhiệm</button>
        <button type="button" class="filter-chip" data-b06-tab="career">Tác động nghề nghiệp</button>
      </div>
      <div id="b06-tab-panel"></div>
    </div>
  `;

  const panel = el.querySelector('#b06-tab-panel');

  function renderTab(tab) {
    if (tab === 'ethics') {
      panel.innerHTML = `
        <div class="table-scroll-wrap">
          <table class="candy-table" style="min-width:860px;">
            <thead>
              <tr>
                <th>Vấn đề đạo đức</th>
                <th>Biểu hiện trong ngân hàng</th>
                <th>Hậu quả với khách hàng</th>
                <th>Hậu quả với ngân hàng</th>
                <th>Biện pháp kiểm soát</th>
              </tr>
            </thead>
            <tbody>
              ${BAI_06.ethicalIssues
                .map(
                  (row) => `
                  <tr>
                    <td><strong>${escapeHtml(row[0])}</strong></td>
                    <td>${escapeHtml(row[1])}</td>
                    <td>${escapeHtml(row[2])}</td>
                    <td>${escapeHtml(row[3])}</td>
                    <td><span class="chip chip--sage" style="border-radius:10px;white-space:normal;">${escapeHtml(row[4])}</span></td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === 'verify') {
      panel.innerHTML = `
        <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:12px;">
          Thực hành với <strong>dữ liệu giả định</strong> (không chứa thông tin cá nhân thật) qua 3 bước: Sử dụng AI phân tích → Kiểm tra kết quả AI → Đưa ra đánh giá của sinh viên.
        </p>
        <div class="table-scroll-wrap">
          <table class="candy-table" style="min-width:780px;">
            <thead>
              <tr>
                <th>Yêu cầu ban đầu</th>
                <th>Kết quả AI (mô phỏng)</th>
                <th>Điểm cần kiểm chứng</th>
                <th>Nhận xét của sinh viên</th>
                <th>Phương án điều chỉnh</th>
              </tr>
            </thead>
            <tbody>
              ${BAI_06.verificationRows
                .map(
                  (row) => `
                  <tr>
                    <td><strong>${escapeHtml(row[0])}</strong></td>
                    <td>${escapeHtml(row[1])}</td>
                    <td>${escapeHtml(row[2])}</td>
                    <td>${escapeHtml(row[3])}</td>
                    <td>${escapeHtml(row[4])}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (tab === 'prompts') {
      panel.innerHTML = `
        <div class="responsible-prompts-grid">
          ${BAI_06.responsiblePrompts
            .map(
              (pr, idx) => `
              <article class="responsible-prompt-card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <span class="chip chip--strawberry">Prompt ${pr.num}: ${escapeHtml(pr.title)}</span>
                  <button type="button" class="icon-btn" style="height:30px;padding:0 10px;font-size:0.75rem;" data-copy-b06="${idx}">
                    ${UI_ICONS.copy} Chép
                  </button>
                </div>
                <div style="font-size:0.83rem;color:var(--text-secondary);"><strong>Mục tiêu:</strong> ${escapeHtml(pr.goal)}</div>
                <div class="prompt-quote-box" style="font-style:normal;font-family:var(--font-mono);font-size:0.8rem;">${escapeHtml(pr.prompt)}</div>
                <div style="font-size:0.78rem;color:var(--candy-cherry);"><strong>⚠ Cảnh báo:</strong> ${escapeHtml(pr.warning)}</div>
              </article>`
            )
            .join('')}
        </div>
      `;
      panel.querySelectorAll('[data-copy-b06]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-copy-b06'));
          copyToClipboard(BAI_06.responsiblePrompts[idx].prompt, 'Đã sao chép Prompt có trách nhiệm!');
        });
      });
    } else {
      panel.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;">
          ${BAI_06.careerImpacts
            .map(
              (imp) => `
              <div style="padding:14px;border-radius:14px;background:var(--paper-warm);border:1.5px solid var(--paper-border);font-size:0.88rem;color:var(--text-primary);line-height:1.55;">
                ✦ ${escapeHtml(imp)}
              </div>`
            )
            .join('')}
        </div>
        <div style="margin-top:14px;padding:12px 14px;border-radius:12px;background:var(--candy-butter-soft);border:1.5px solid var(--candy-honey);font-size:0.88rem;">
          <strong>Kết luận cốt lõi:</strong> ${escapeHtml(BAI_06.lesson)}
        </div>
      `;
    }
  }

  renderTab('ethics');

  el.querySelectorAll('[data-b06-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      el.querySelectorAll('[data-b06-tab]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderTab(btn.getAttribute('data-b06-tab'));
    });
  });

  el.querySelectorAll('[data-b06-open]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(BAI_06.gallery, Number(btn.getAttribute('data-b06-open'))));
  });
  el.querySelector('[data-open-doc]').addEventListener('click', () => openDocViewer('bai-06'));

  return el;
}
