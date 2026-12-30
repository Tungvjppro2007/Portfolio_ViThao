// =====================================================================
// TRÌNH ĐỌC BÁO CÁO ĐẦY ĐỦ (.DOCX ĐÃ TRÍCH XUẤT NGUYÊN VĂN + BẢNG BIỂU)
// =====================================================================

import { FULL_REPORTS } from '../data/fullReports.js';
import { UI_ICONS } from './icons.js';
import { escapeHtml } from '../utils/helpers.js';

export function createDocViewer() {
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.id = 'doc-viewer-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Trình đọc báo cáo gốc');
  modal.setAttribute('aria-hidden', 'true');

  modal.innerHTML = `
    <div class="doc-modal-card">
      <div class="doc-modal-header">
        <div>
          <h3 id="dv-title" style="font-size:1.15rem;color:var(--candy-cherry);"></h3>
          <p id="dv-filename" style="font-size:0.8rem;color:var(--text-muted);"></p>
        </div>
        <div class="lightbox-controls">
          <a class="btn btn--mint btn--sm" id="dv-download" href="#" download>
            ${UI_ICONS.download}<span>Tải file gốc (.docx)</span>
          </a>
          <button type="button" class="icon-btn icon-btn--close" id="dv-close" aria-label="Đóng trình đọc báo cáo">
            ${UI_ICONS.close}<span>Đóng</span>
          </button>
        </div>
      </div>
      <div class="doc-modal-body" id="dv-body"></div>
    </div>
  `;

  document.body.appendChild(modal);

  const titleEl = modal.querySelector('#dv-title');
  const filenameEl = modal.querySelector('#dv-filename');
  const downloadEl = modal.querySelector('#dv-download');
  const bodyEl = modal.querySelector('#dv-body');
  const closeBtn = modal.querySelector('#dv-close');
  let lastFocused = null;

  function renderTable(rows) {
    if (!rows || !rows.length) return '';
    const [head, ...rest] = rows;
    return `
      <div class="table-scroll-wrap">
        <table class="candy-table">
          <thead>
            <tr>${head.map((cell) => `<th>${escapeHtml(cell)}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${rest
              .map(
                (row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell).replace(/\n/g, '<br>')}</td>`).join('')}</tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function open(reportId) {
    const report = FULL_REPORTS[reportId];
    if (!report) return;
    lastFocused = document.activeElement;
    titleEl.textContent = report.title;
    filenameEl.textContent = `Tệp gốc: ${report.filename} (${report.blockCount} mục nội dung & bảng biểu)`;
    downloadEl.href = report.downloadUrl;
    downloadEl.setAttribute('download', report.filename);

    bodyEl.innerHTML = report.blocks
      .map((block) => {
        if (block.type === 'heading') return `<h4>${escapeHtml(block.text)}</h4>`;
        if (block.type === 'table') return renderTable(block.rows);
        return `<p>${escapeHtml(block.text)}</p>`;
      })
      .join('');

    bodyEl.scrollTop = 0;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function isOpen() {
    return modal.classList.contains('is-open');
  }

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  window.addEventListener('keydown', (e) => {
    if (isOpen() && e.key === 'Escape') close();
  });

  return { open, close, isOpen };
}
