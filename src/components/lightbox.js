// =====================================================================
// LIGHTBOX GALLERY — PHÓNG TO / THU NHỎ / DUYỆT ẢNH MINH CHỨNG
// =====================================================================

import { UI_ICONS } from './icons.js';
import { escapeHtml } from '../utils/helpers.js';

export function createLightbox() {
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.id = 'evidence-lightbox';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Trình xem ảnh minh chứng phóng to');
  modal.setAttribute('aria-hidden', 'true');

  modal.innerHTML = `
    <div class="lightbox-shell">
      <div class="lightbox-toolbar">
        <span class="lightbox-counter" id="lb-counter">1 / 1</span>
        <div class="lightbox-controls">
          <button type="button" class="icon-btn" id="lb-zoom-out" title="Thu nhỏ (-)" aria-label="Thu nhỏ">${UI_ICONS.zoomOut}</button>
          <span style="font-size:0.82rem;font-weight:700;min-width:44px;text-align:center;" id="lb-zoom-label">Fit</span>
          <button type="button" class="icon-btn" id="lb-zoom-in" title="Phóng to (+)" aria-label="Phóng to">${UI_ICONS.zoomIn}</button>
          <button type="button" class="icon-btn" id="lb-zoom-reset" title="Vừa khung hình">Vừa khung</button>
          <a class="icon-btn" id="lb-open-raw" href="#" target="_blank" rel="noopener noreferrer" title="Mở ảnh gốc trong tab mới">
            ${UI_ICONS.external}<span>Ảnh gốc</span>
          </a>
          <button type="button" class="icon-btn icon-btn--close" id="lb-close" title="Đóng (Esc)" aria-label="Đóng trình xem ảnh">
            ${UI_ICONS.close}<span>Đóng</span>
          </button>
        </div>
      </div>

      <div class="lightbox-stage" id="lb-stage">
        <img class="lightbox-img" id="lb-img" src="" alt="" />
      </div>

      <button type="button" class="lightbox-nav-btn lightbox-nav-btn--prev" id="lb-prev" aria-label="Ảnh trước">${UI_ICONS.chevronLeft}</button>
      <button type="button" class="lightbox-nav-btn lightbox-nav-btn--next" id="lb-next" aria-label="Ảnh tiếp theo">${UI_ICONS.chevronRight}</button>

      <div class="lightbox-footer">
        <div class="lightbox-caption-row">
          <span class="lightbox-caption-title" id="lb-title"></span>
          <span class="lightbox-caption-text" id="lb-caption"></span>
        </div>
        <div class="lightbox-thumbs" id="lb-thumbs"></div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const imgEl = modal.querySelector('#lb-img');
  const stageEl = modal.querySelector('#lb-stage');
  const counterEl = modal.querySelector('#lb-counter');
  const titleEl = modal.querySelector('#lb-title');
  const captionEl = modal.querySelector('#lb-caption');
  const thumbsEl = modal.querySelector('#lb-thumbs');
  const zoomLabelEl = modal.querySelector('#lb-zoom-label');
  const openRawEl = modal.querySelector('#lb-open-raw');
  const prevBtn = modal.querySelector('#lb-prev');
  const nextBtn = modal.querySelector('#lb-next');
  const closeBtn = modal.querySelector('#lb-close');

  let items = [];
  let index = 0;
  let zoom = 1;
  let lastFocused = null;

  function applyZoom() {
    if (zoom <= 1) {
      stageEl.classList.remove('is-zoomed');
      imgEl.style.width = '';
      imgEl.style.maxWidth = '100%';
      imgEl.style.maxHeight = '100%';
      zoomLabelEl.textContent = 'Fit';
    } else {
      stageEl.classList.add('is-zoomed');
      imgEl.style.maxWidth = 'none';
      imgEl.style.maxHeight = 'none';
      imgEl.style.width = `${Math.round(zoom * 100)}%`;
      zoomLabelEl.textContent = `${Math.round(zoom * 100)}%`;
    }
  }

  function renderCurrent() {
    const cur = items[index];
    if (!cur) return;
    zoom = 1;
    applyZoom();
    imgEl.src = cur.src;
    imgEl.alt = cur.title || cur.caption || 'Hình ảnh minh chứng';
    counterEl.textContent = `${index + 1} / ${items.length}`;
    titleEl.textContent = cur.title || '';
    captionEl.textContent = cur.caption || '';
    openRawEl.href = cur.src;

    prevBtn.style.display = items.length > 1 ? 'grid' : 'none';
    nextBtn.style.display = items.length > 1 ? 'grid' : 'none';
    prevBtn.disabled = index <= 0;
    nextBtn.disabled = index >= items.length - 1;

    thumbsEl.style.display = items.length > 1 ? 'flex' : 'none';
    thumbsEl.innerHTML = items
      .map(
        (it, i) => `
        <button type="button" class="lightbox-thumb ${i === index ? 'is-active' : ''}" data-lb-idx="${i}" aria-label="Xem ảnh ${i + 1}: ${escapeHtml(it.title || '')}">
          <img src="${escapeHtml(it.src)}" alt="" decoding="async" />
        </button>`
      )
      .join('');

    thumbsEl.querySelectorAll('[data-lb-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        index = Number(btn.getAttribute('data-lb-idx'));
        renderCurrent();
      });
    });

    const activeThumb = thumbsEl.querySelector('.lightbox-thumb.is-active');
    if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function open(list, startIndex = 0) {
    items = Array.isArray(list) ? list : [list];
    index = Math.max(0, Math.min(startIndex, items.length - 1));
    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderCurrent();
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

  modal.querySelector('#lb-zoom-in').addEventListener('click', () => {
    zoom = Math.min(2.5, Number((zoom + 0.5).toFixed(1)));
    applyZoom();
  });
  modal.querySelector('#lb-zoom-out').addEventListener('click', () => {
    zoom = Math.max(1, Number((zoom - 0.5).toFixed(1)));
    applyZoom();
  });
  modal.querySelector('#lb-zoom-reset').addEventListener('click', () => {
    zoom = 1;
    applyZoom();
  });
  prevBtn.addEventListener('click', () => {
    if (index > 0) {
      index -= 1;
      renderCurrent();
    }
  });
  nextBtn.addEventListener('click', () => {
    if (index < items.length - 1) {
      index += 1;
      renderCurrent();
    }
  });
  closeBtn.addEventListener('click', close);
  stageEl.addEventListener('click', (e) => {
    if (e.target === stageEl) close();
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  window.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft' && index > 0) {
      index -= 1;
      renderCurrent();
    } else if (e.key === 'ArrowRight' && index < items.length - 1) {
      index += 1;
      renderCurrent();
    } else if (e.key === '+' || e.key === '=') {
      zoom = Math.min(2.5, Number((zoom + 0.5).toFixed(1)));
      applyZoom();
    } else if (e.key === '-') {
      zoom = Math.max(1, Number((zoom - 0.5).toFixed(1)));
      applyZoom();
    }
  });

  return { open, close, isOpen };
}
