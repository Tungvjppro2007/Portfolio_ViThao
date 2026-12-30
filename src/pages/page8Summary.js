// =====================================================================
// TRANG 08 — FINAL SUMMARY | TỔNG KẾT HÀNH TRÌNH (GRAND FINALE)
// =====================================================================

import { SUMMARY } from '../data/summary.js';
import { PROFILE } from '../data/profile.js';
import { CANDY_STICKERS, UI_ICONS } from '../components/icons.js';
import { escapeHtml } from '../utils/helpers.js';

export function renderPage8({ onNavigate }) {
  const el = document.createElement('section');
  el.className = 'page-scene';
  el.setAttribute('aria-label', 'Trang 8: Tổng kết hành trình học tập');

  el.innerHTML = `
    <!-- Grand Finale Hero -->
    <div class="scrap-card summary-hero-card">
      <span class="washi-tape washi-tape--gingham washi-tape--center"></span>
      <span class="page-kicker">${UI_ICONS.award} ${escapeHtml(SUMMARY.kicker)}</span>
      <h1 class="page-title">${escapeHtml(SUMMARY.title)}</h1>
      <p class="page-subtitle" style="max-width:70ch;text-align:center;">${escapeHtml(SUMMARY.subtitle)}</p>
      <div style="display:flex;align-items:center;justify-content:center;gap:14px;margin-top:4px;opacity:0.95;" aria-hidden="true">
        ${CANDY_STICKERS.strawberry.replace(/width="56" height="62"/, 'width="38" height="42"')}
        ${CANDY_STICKERS.blueBow.replace(/width="58" height="40"/, 'width="46" height="32"')}
        ${CANDY_STICKERS.goldStar.replace(/width="46" height="46"/, 'width="36" height="36"')}
        ${CANDY_STICKERS.cherries.replace(/width="56" height="58"/, 'width="38" height="40"')}
      </div>
    </div>

    <!-- Personal Reflection -->
    <article class="scrap-card scrap-card--soft-butter" style="margin-bottom:var(--space-6);">
      <span class="washi-tape washi-tape--butter"></span>
      <h2 class="section-heading" style="margin-bottom:8px;">
        <span class="section-heading-icon section-heading-icon--butter">${UI_ICONS.heart}</span>
        Trải nghiệm & cảm nhận cá nhân
      </h2>
      <p style="font-size:0.98rem;color:var(--text-primary);line-height:1.75;">
        ${escapeHtml(SUMMARY.reflection)}
      </p>
    </article>

    <!-- 6 Competency Milestones (Direct clickable links to Pages 02–07!) -->
    <div style="margin-bottom:var(--space-6);">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
        <h2 class="section-heading" style="margin-bottom:0;">
          <span class="section-heading-icon">${UI_ICONS.sparkles}</span>
          6 kỹ năng số quan trọng đã làm chủ
        </h2>
        <span class="chip chip--mint">Nhấn vào từng thẻ để quay lại xem bài</span>
      </div>
      <div class="summary-competencies-grid">
        ${SUMMARY.competencies
          .map(
            (c) => `
            <article class="competency-card">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
                  <span class="chip chip--${c.color}">Bài ${c.code}</span>
                  <span style="font-size:0.75rem;color:var(--text-muted);font-weight:600;">${escapeHtml(c.tag)}</span>
                </div>
                <h3 style="font-size:1.08rem;color:var(--text-primary);margin-bottom:6px;">${escapeHtml(c.skill)}</h3>
                <p style="font-size:0.86rem;color:var(--text-secondary);line-height:1.52;">${escapeHtml(c.result)}</p>
              </div>
              <button type="button" class="btn btn--secondary btn--sm" data-goto="${c.pageId}" style="align-self:flex-start;">
                Mở Trang 0${c.pageId} ${UI_ICONS.arrowRight}
              </button>
            </article>`
          )
          .join('')}
      </div>
    </div>

    <!-- Highlights vs Challenges -->
    <div class="summary-split-grid">
      <article class="scrap-card scrap-card--soft-sage">
        <h2 class="section-heading" style="font-size:1.18rem;">
          <span class="section-heading-icon section-heading-icon--sage">${UI_ICONS.award}</span>
          Những điểm tâm đắc nhất
        </h2>
        <ul style="display:flex;flex-direction:column;gap:10px;font-size:0.9rem;color:var(--text-primary);line-height:1.58;">
          ${SUMMARY.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
      </article>

      <article class="scrap-card scrap-card--soft-blush">
        <h2 class="section-heading" style="font-size:1.18rem;">
          <span class="section-heading-icon">${UI_ICONS.shield}</span>
          Thách thức khi xây dựng Portfolio
        </h2>
        <ul style="display:flex;flex-direction:column;gap:10px;font-size:0.9rem;color:var(--text-primary);line-height:1.58;">
          ${SUMMARY.challenges.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
        </ul>
      </article>
    </div>

    <!-- Future Direction -->
    <article class="scrap-card scrap-card--soft-mint" style="margin-bottom:var(--space-6);">
      <h2 class="section-heading" style="font-size:1.18rem;margin-bottom:8px;">
        <span class="section-heading-icon section-heading-icon--mint">${UI_ICONS.sparkles}</span>
        Định hướng phát triển trong tương lai
      </h2>
      <p style="font-size:0.94rem;color:var(--text-primary);line-height:1.7;">
        ${escapeHtml(SUMMARY.futureDirection)}
      </p>
    </article>

    <!-- Thank You Ribbon + Required CTAs -->
    <div class="scrap-card thank-you-banner">
      <div class="accent-script" style="font-size:1.95rem;">Thank you for visiting!</div>
      <p style="max-width:64ch;font-size:0.97rem;color:var(--text-primary);line-height:1.68;">
        ${escapeHtml(SUMMARY.thankYou)}
      </p>
      <div style="font-size:0.86rem;color:var(--text-muted);">
        <strong>${escapeHtml(PROFILE.fullName)}</strong> • MSSV ${escapeHtml(PROFILE.studentId)} • Lớp ${escapeHtml(PROFILE.className)} • <a href="mailto:${escapeHtml(PROFILE.email)}">${escapeHtml(PROFILE.email)}</a>
      </div>
      <div class="hero-cta-row" style="justify-content:center;">
        <button type="button" class="btn btn--primary btn--lg" data-goto="1">
          ${UI_ICONS.home} Quay lại trang đầu
        </button>
        <button type="button" class="btn btn--mint btn--lg" data-goto="2">
          ${UI_ICONS.rotateCcw} Xem lại hành trình
        </button>
        <a class="btn btn--butter btn--lg" href="./upload/Portfolio_DaoTranViThao_26052261.pdf" download="Portfolio_DaoTranViThao_26052261.pdf">
          ${UI_ICONS.download} Tải bản PDF Portfolio
        </a>
      </div>
    </div>
  `;

  el.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate(Number(btn.getAttribute('data-goto'))));
  });

  return el;
}
