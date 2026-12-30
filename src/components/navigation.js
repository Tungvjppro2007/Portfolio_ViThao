// =====================================================================
// HỆ THỐNG ĐIỀU HƯỚNG XUYÊN SUỐT 8 TRANG: HEADER + BOTTOM DOCK + DRAWER
// =====================================================================

import { PAGES_META } from '../data/assignments.js';
import { UI_ICONS } from './icons.js';
import { escapeHtml } from '../utils/helpers.js';

export function createNavigation({ onNavigate }) {
  // 1. Top sticky header
  const header = document.createElement('header');
  header.className = 'top-header';
  header.innerHTML = `
    <button type="button" class="brand-btn" data-nav="1" aria-label="Về trang 1 - Giới thiệu bản thân">
      <span class="brand-badge">${UI_ICONS.candy}</span>
      <span class="brand-text">
        <span class="brand-title">Sweet Candy Portfolio</span>
        <span class="brand-sub">Đào Trần Vi Thảo • 26052261</span>
      </span>
    </button>

    <div class="header-center-label" id="header-page-label">
      <span>Trang 01</span>
      <span class="dot-sep">✦</span>
      <span>Giới thiệu bản thân</span>
    </div>

    <div class="header-actions">
      <span class="page-counter-pill" id="header-counter" aria-label="Vị trí trang hiện tại">01 / 08</span>
      <button type="button" class="menu-trigger-btn" id="drawer-open-btn" aria-expanded="false" aria-controls="chapter-drawer">
        ${UI_ICONS.menu}
        <span class="menu-trigger-text">Mục lục</span>
      </button>
    </div>
  `;

  // 2. Bottom floating candy navigation dock
  const dockWrap = document.createElement('nav');
  dockWrap.className = 'candy-dock-wrap';
  dockWrap.setAttribute('aria-label', 'Điều hướng 8 trang Portfolio');
  dockWrap.innerHTML = `
    <div class="candy-dock">
      <button type="button" class="dock-btn" id="dock-prev-btn" title="Trang trước (Mũi tên trái)" aria-label="Trang trước">
        ${UI_ICONS.chevronLeft}
        <span class="dock-btn-label">Trước</span>
      </button>

      <div class="dock-pills" role="tablist" aria-label="Chọn nhanh trang">
        ${PAGES_META.map(
          (p) => `
          <button
            type="button"
            class="dock-pill"
            role="tab"
            data-nav="${p.id}"
            title="Trang ${p.code}: ${escapeHtml(p.title)}"
            aria-label="Đi tới trang ${p.code}: ${escapeHtml(p.shortTitle)}"
          >${p.code}</button>`
        ).join('')}
      </div>

      <span class="dock-pill-progress" id="dock-mobile-progress">01 / 08</span>

      <button type="button" class="dock-btn dock-btn--next" id="dock-next-btn" title="Trang kế tiếp (Mũi tên phải)" aria-label="Trang kế tiếp">
        <span class="dock-btn-label">Tiếp</span>
        ${UI_ICONS.chevronRight}
      </button>
    </div>
  `;

  // 3. Slide-over Chapter Drawer
  const drawer = document.createElement('div');
  drawer.className = 'drawer-backdrop';
  drawer.id = 'chapter-drawer';
  drawer.setAttribute('aria-hidden', 'true');
  drawer.innerHTML = `
    <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Mục lục 8 trang Portfolio">
      <div class="drawer-header">
        <div>
          <h2 style="font-size:1.2rem;color:var(--candy-cherry);">Mục lục hành trình</h2>
          <p style="font-size:0.8rem;color:var(--text-muted);">Chọn bất kỳ trang nào từ 01 đến 08</p>
        </div>
        <button type="button" class="icon-btn icon-btn--close" id="drawer-close-btn" aria-label="Đóng mục lục">
          ${UI_ICONS.close}
        </button>
      </div>
      <div class="drawer-list">
        ${PAGES_META.map(
          (p) => `
          <button type="button" class="drawer-item" data-nav="${p.id}">
            <span class="drawer-num">${p.code}</span>
            <span class="drawer-item-body">
              <span class="drawer-item-title">${escapeHtml(p.title)}</span>
              <span class="drawer-item-sub">${escapeHtml(p.subtitle)}</span>
            </span>
          </button>`
        ).join('')}
      </div>
      <div style="margin-top:auto;padding-top:12px;border-top:1.5px dashed var(--paper-border-strong);display:flex;flex-direction:column;gap:10px;">
        <a class="btn btn--butter btn--sm" href="./upload/Portfolio_DaoTranViThao_26052261.pdf" download="Portfolio_DaoTranViThao_26052261.pdf" style="width:100%;">
          ${UI_ICONS.download} Tải bản PDF Portfolio
        </a>
        <div style="font-size:0.78rem;color:var(--text-muted);">
          💡 Mẹo: Bạn có thể dùng phím mũi tên <strong>←</strong> / <strong>→</strong> trên bàn phím để lật trang nhanh.
        </div>
      </div>
    </aside>
  `;

  const openBtn = header.querySelector('#drawer-open-btn');
  const closeBtn = drawer.querySelector('#drawer-close-btn');
  const prevBtn = dockWrap.querySelector('#dock-prev-btn');
  const nextBtn = dockWrap.querySelector('#dock-next-btn');
  let currentPage = 1;

  function setDrawerOpen(open) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      closeBtn.focus();
    }
  }

  function bindNavClicks(root) {
    root.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.getAttribute('data-nav'));
        if (target >= 1 && target <= 8) {
          setDrawerOpen(false);
          onNavigate(target);
        }
      });
    });
  }

  bindNavClicks(header);
  bindNavClicks(dockWrap);
  bindNavClicks(drawer);

  openBtn.addEventListener('click', () => setDrawerOpen(true));
  closeBtn.addEventListener('click', () => setDrawerOpen(false));
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) setDrawerOpen(false);
  });

  prevBtn.addEventListener('click', () => {
    if (currentPage > 1) onNavigate(currentPage - 1);
  });
  nextBtn.addEventListener('click', () => {
    if (currentPage < 8) onNavigate(currentPage + 1);
  });

  function update(pageNum) {
    currentPage = pageNum;
    const meta = PAGES_META.find((p) => p.id === pageNum) || PAGES_META[0];
    const label = `${meta.code} / 08`;
    header.querySelector('#header-counter').textContent = label;
    header.querySelector('#header-page-label').innerHTML = `
      <span>Trang ${meta.code}</span>
      <span class="dot-sep">✦</span>
      <span>${escapeHtml(meta.shortTitle)}</span>
    `;
    dockWrap.querySelector('#dock-mobile-progress').textContent = label;
    prevBtn.disabled = pageNum <= 1;
    nextBtn.disabled = pageNum >= 8;

    dockWrap.querySelectorAll('.dock-pill').forEach((pill) => {
      const isActive = Number(pill.getAttribute('data-nav')) === pageNum;
      pill.classList.toggle('is-active', isActive);
      pill.setAttribute('aria-selected', String(isActive));
    });

    drawer.querySelectorAll('.drawer-item').forEach((item) => {
      const isActive = Number(item.getAttribute('data-nav')) === pageNum;
      item.classList.toggle('is-active', isActive);
    });
  }

  function isDrawerOpen() {
    return drawer.classList.contains('is-open');
  }

  return { header, dockWrap, drawer, update, isDrawerOpen, closeDrawer: () => setDrawerOpen(false) };
}
