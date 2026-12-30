// =====================================================================
// TRANG 04 — BÀI 03: PHÁT TRIỂN KỸ NĂNG VIẾT PROMPT TRONG HỌC TẬP
// Layout riêng: Prompt Engineering Lab (3 Tasks × 3 Levels + Matrix + Rules)
// =====================================================================

import { BAI_03 } from '../data/assignments.js';
import { UI_ICONS } from '../components/icons.js';
import { copyToClipboard, escapeHtml, renderMetaTriplet } from '../utils/helpers.js';

export function renderPage4({ openLightbox, openDocViewer }) {
  const el = document.createElement('section');
  el.className = 'page-scene';
  el.setAttribute('aria-label', 'Trang 4: Báo cáo Bài tập 03');

  const allTaskImages = BAI_03.tasks.flatMap((t) =>
    t.levels.map((lv) => ({
      src: lv.img,
      title: `${t.tabLabel} — ${lv.label}`,
      caption: lv.imgCaption,
    }))
  );

  el.innerHTML = `
    <div class="page-header-band">
      <span class="washi-tape washi-tape--gingham washi-tape--right"></span>
      <div class="page-header-top">
        <span class="page-kicker">Trang 04 / 08 • ${escapeHtml(BAI_03.rubricRef)}</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn--mint btn--sm" data-open-doc="bai-03">
            ${UI_ICONS.fileText} Đọc báo cáo gốc
          </button>
          <a class="btn btn--secondary btn--sm" href="${escapeHtml(BAI_03.docUrl)}" download>
            ${UI_ICONS.download} Tải .docx
          </a>
        </div>
      </div>
      <h1 class="page-title">${escapeHtml(BAI_03.title)}</h1>
      <p class="page-subtitle">${escapeHtml(BAI_03.subtitle)}</p>
    </div>

    ${renderMetaTriplet(BAI_03)}

    <!-- Interactive 3-Task Switcher -->
    <div class="scrap-card" style="margin-bottom:var(--space-5);padding:16px 20px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div class="filter-bar" role="tablist" aria-label="Chọn tác vụ Kinh tế vi mô">
          ${BAI_03.tasks
            .map(
              (t, idx) => `
              <button type="button" class="filter-chip ${idx === 0 ? 'is-active' : ''}" data-task-tab="${t.id}">
                ${escapeHtml(t.tabLabel)}
              </button>`
            )
            .join('')}
        </div>
        <button type="button" class="btn btn--butter btn--sm" id="b03-open-gallery">
          ${UI_ICONS.maximize} Xem cả 9 ảnh kết quả
        </button>
      </div>
    </div>

    <div id="b03-task-stage"></div>

    <!-- Comparison Matrix -->
    <div class="scrap-card" style="margin-bottom:var(--space-6);">
      <h2 class="section-heading">
        <span class="section-heading-icon section-heading-icon--mint">${UI_ICONS.sparkles}</span>
        So sánh tổng thể 3 cấp độ Prompt
      </h2>
      <div class="table-scroll-wrap">
        <table class="candy-table">
          <thead>
            <tr>
              <th>Tiêu chí so sánh</th>
              <th>Prompt Cơ bản</th>
              <th>Prompt Cải tiến</th>
              <th>Prompt Nâng cao</th>
            </tr>
          </thead>
          <tbody>
            ${BAI_03.comparisonRows
              .map(
                (row) => `
                <tr>
                  <td><strong>${escapeHtml(row[0])}</strong></td>
                  <td>${escapeHtml(row[1])}</td>
                  <td>${escapeHtml(row[2])}</td>
                  <td style="background:#fff6f6;"><strong>${escapeHtml(row[3])}</strong></td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:16px;">
        ${BAI_03.whyBetter
          .map(
            (w) => `
            <div style="padding:12px 14px;border-radius:14px;background:var(--paper-warm);border:1.5px solid var(--paper-border);">
              <div style="font-family:var(--font-display);font-weight:700;color:var(--candy-cherry);margin-bottom:4px;">✦ ${escapeHtml(w.name)}</div>
              <div style="font-size:0.84rem;color:var(--text-secondary);line-height:1.5;">${escapeHtml(w.desc)}</div>
            </div>`
          )
          .join('')}
      </div>
    </div>

    <!-- 4 Golden Rules SCOPE/CLEAR -->
    <div class="scrap-card scrap-card--soft-butter">
      <span class="washi-tape washi-tape--butter"></span>
      <h2 class="section-heading">
        <span class="section-heading-icon section-heading-icon--butter">${UI_ICONS.award}</span>
        4 nguyên tắc vàng viết Prompt hiệu quả (mô hình SCOPE/CLEAR)
      </h2>
      <div class="prompt-rules-grid">
        ${BAI_03.goldenRules
          .map(
            (r) => `
            <div class="rule-candy-card">
              <span class="rule-num-pill">${r.num}</span>
              <h3 style="font-size:0.98rem;color:var(--text-primary);">${escapeHtml(r.title)}</h3>
              <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.5;">${escapeHtml(r.desc)}</p>
            </div>`
          )
          .join('')}
      </div>
    </div>
  `;

  const stage = el.querySelector('#b03-task-stage');

  function renderTask(taskId) {
    const task = BAI_03.tasks.find((t) => t.id === taskId) || BAI_03.tasks[0];
    stage.innerHTML = `
      <div class="scrap-card scrap-card--soft-mint" style="margin-bottom:var(--space-5);padding:16px 22px;">
        <div style="font-family:var(--font-display);font-weight:800;font-size:1.12rem;color:var(--candy-mint-deep);margin-bottom:4px;">
          Chủ đề: ${escapeHtml(task.topic)}
        </div>
        <p style="font-size:0.88rem;color:var(--text-secondary);"><strong>Bản chất & thách thức:</strong> ${escapeHtml(task.challenge)}</p>
      </div>
      <div class="prompt-compare-grid">
        ${task.levels
          .map((lv) => {
            const globalIdx = allTaskImages.findIndex((x) => x.src === lv.img);
            return `
              <article class="prompt-level-card prompt-level-card--${lv.tier}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <span class="chip ${lv.tier === 'advanced' ? 'chip--strawberry' : lv.tier === 'improved' ? 'chip--butter' : ''}">
                    ${escapeHtml(lv.label)}
                  </span>
                  <button type="button" class="icon-btn" style="height:30px;padding:0 9px;font-size:0.74rem;" data-copy-prompt="${globalIdx}">
                    ${UI_ICONS.copy} Chép
                  </button>
                </div>
                <div style="font-size:0.78rem;color:var(--text-muted);font-weight:600;">
                  Kỹ thuật: ${escapeHtml(lv.technique)}
                </div>
                <div class="prompt-quote-box">${escapeHtml(lv.prompt)}</div>
                <figure class="evidence-card" style="margin:0;margin-top:auto;">
                  <button type="button" class="evidence-thumb-btn" data-lb-prompt="${globalIdx}" aria-label="Phóng to ${escapeHtml(lv.imgTitle)}">
                    <img src="${escapeHtml(lv.img)}" alt="${escapeHtml(lv.imgTitle)}" decoding="async" />
                    <span class="evidence-zoom-hint">${UI_ICONS.maximize} Xem rõ</span>
                  </button>
                  <figcaption class="evidence-body">
                    <div class="evidence-title">${escapeHtml(lv.imgTitle)}</div>
                    <div class="evidence-caption">${escapeHtml(lv.imgCaption)}</div>
                  </figcaption>
                </figure>
              </article>`;
          })
          .join('')}
      </div>
    `;

    stage.querySelectorAll('[data-lb-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(allTaskImages, Number(btn.getAttribute('data-lb-prompt'))));
    });

    stage.querySelectorAll('[data-copy-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-copy-prompt'));
        const allLevels = BAI_03.tasks.flatMap((t) => t.levels);
        copyToClipboard(allLevels[idx].prompt, 'Đã sao chép câu lệnh Prompt!');
      });
    });
  }

  renderTask('task-1');

  el.querySelectorAll('[data-task-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      el.querySelectorAll('[data-task-tab]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderTask(btn.getAttribute('data-task-tab'));
    });
  });

  el.querySelector('#b03-open-gallery').addEventListener('click', () => openLightbox(allTaskImages, 0));
  el.querySelector('[data-open-doc]').addEventListener('click', () => openDocViewer('bai-03'));

  return el;
}
