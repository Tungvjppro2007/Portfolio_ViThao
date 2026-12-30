// =====================================================================
// SWEET CANDY WORLD PORTFOLIO — ỨNG DỤNG CHÍNH (8-PAGE PRESENTATION ROUTER)
// =====================================================================

import { PAGES_META } from './data/assignments.js';
import { mountDecorations } from './components/decorations.js';
import { mountClickEffects } from './components/clickEffects.js';
import { createNavigation } from './components/navigation.js';
import { createLightbox } from './components/lightbox.js';
import { createDocViewer } from './components/docViewer.js';
import { renderPage1 } from './pages/page1About.js';
import { renderPage2 } from './pages/page2Bai01.js';
import { renderPage3 } from './pages/page3Bai02.js';
import { renderPage4 } from './pages/page4Bai03.js';
import { renderPage5 } from './pages/page5Bai04.js';
import { renderPage6 } from './pages/page6Bai05.js';
import { renderPage7 } from './pages/page7Bai06.js';
import { renderPage8 } from './pages/page8Summary.js';

const PAGE_RENDERERS = {
  1: renderPage1,
  2: renderPage2,
  3: renderPage3,
  4: renderPage4,
  5: renderPage5,
  6: renderPage6,
  7: renderPage7,
  8: renderPage8,
};

function parseInitialPage() {
  const match = window.location.hash.match(/^#page-([1-8])$/);
  return match ? Number(match[1]) : 1;
}

function initApp() {
  const root = document.getElementById('app');
  if (!root) return;

  // Background gingham plaid layer
  const bg = document.createElement('div');
  bg.className = 'candy-canvas-bg';
  bg.setAttribute('aria-hidden', 'true');
  document.body.prepend(bg);

  // Floating scrapbook candy decorations
  document.body.insertBefore(mountDecorations(), root);

  // Interactive candy-drop click & touch burst effect
  mountClickEffects();

  // Lightbox & Doc Viewer modals
  const lightbox = createLightbox();
  const docViewer = createDocViewer();

  // Accessible live region for page transitions
  const liveAnnouncer = document.createElement('div');
  liveAnnouncer.className = 'sr-only';
  liveAnnouncer.setAttribute('aria-live', 'polite');
  document.body.appendChild(liveAnnouncer);

  // Main viewport shell
  const shell = document.createElement('div');
  shell.className = 'app-shell';
  const viewport = document.createElement('main');
  viewport.className = 'page-viewport';
  viewport.id = 'main-content';
  viewport.tabIndex = -1;

  let currentPage = 0;

  const nav = createNavigation({
    onNavigate: (targetPage) => navigateTo(targetPage),
  });

  shell.appendChild(nav.header);
  shell.appendChild(viewport);
  shell.appendChild(nav.dockWrap);
  root.appendChild(shell);
  document.body.appendChild(nav.drawer);

  function navigateTo(pageNum, { updateHash = true, isInitial = false } = {}) {
    const safePage = Math.max(1, Math.min(8, Number(pageNum) || 1));
    if (safePage === currentPage && !isInitial) return;

    const direction = isInitial
      ? 'jump'
      : safePage === currentPage + 1
      ? 'forward'
      : safePage === currentPage - 1
      ? 'backward'
      : 'jump';

    currentPage = safePage;
    document.body.setAttribute('data-page', String(safePage));

    if (updateHash) {
      const targetHash = `#page-${safePage}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    }

    const renderer = PAGE_RENDERERS[safePage];
    const scene = renderer({
      onNavigate: (p) => navigateTo(p),
      openLightbox: (items, idx) => lightbox.open(items, idx),
      openDocViewer: (reportId) => docViewer.open(reportId),
    });
    scene.setAttribute('data-dir', direction);

    viewport.replaceChildren(scene);
    nav.update(safePage);

    const meta = PAGES_META.find((p) => p.id === safePage);
    if (meta) {
      document.title = 'Vi Thảo';
      liveAnnouncer.textContent = `Đang xem trang ${meta.code} trên 8: ${meta.title}`;
    }

    window.scrollTo({ top: 0, behavior: isInitial ? 'auto' : 'smooth' });
  }

  // Handle browser back/forward buttons
  window.addEventListener('hashchange', () => {
    const target = parseInitialPage();
    if (target !== currentPage) navigateTo(target, { updateHash: false });
  });

  // Keyboard arrow navigation (disabled inside modals, drawers, and form fields)
  window.addEventListener('keydown', (e) => {
    if (lightbox.isOpen() || docViewer.isOpen() || nav.isDrawerOpen()) {
      if (e.key === 'Escape' && nav.isDrawerOpen()) nav.closeDrawer();
      return;
    }
    const tag = document.activeElement?.tagName?.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || document.activeElement?.isContentEditable) {
      return;
    }
    if (e.key === 'ArrowRight' && currentPage < 8) {
      e.preventDefault();
      navigateTo(currentPage + 1);
    } else if (e.key === 'ArrowLeft' && currentPage > 1) {
      e.preventDefault();
      navigateTo(currentPage - 1);
    }
  });

  // Boot initial page from URL hash (defaults to Page 1)
  navigateTo(parseInitialPage(), { updateHash: false, isInitial: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
