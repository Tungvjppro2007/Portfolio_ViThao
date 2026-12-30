// =====================================================================
// TRANG 01 — ABOUT ME | GIỚI THIỆU BẢN THÂN (SCRAPBOOK COVER SPREAD)
// =====================================================================

import { PROFILE } from '../data/profile.js';
import { PAGES_META } from '../data/assignments.js';
import { UI_ICONS } from '../components/icons.js';
import { escapeHtml } from '../utils/helpers.js';

export function renderPage1({ onNavigate }) {
  const el = document.createElement('section');
  el.className = 'page-scene';
  el.setAttribute('aria-label', 'Trang 1: Giới thiệu bản thân');

  const journeyPages = PAGES_META.slice(1, 7);

  el.innerHTML = `
    <div class="hero-spread">
      <!-- Postage-Stamp Polaroid Avatar Card -->
      <aside class="scrap-card stamp-frame avatar-stamp-card">
        <span class="washi-tape washi-tape--gingham washi-tape--center"></span>
        <div class="avatar-art-wrap">
          <img
            src="${escapeHtml(PROFILE.avatarUrl)}"
            alt="Ảnh đại diện ${escapeHtml(PROFILE.fullName)}"
            class="avatar-photo"
            decoding="async"
          />
        </div>
        <div class="avatar-stamp-meta">
          <div style="font-family:var(--font-display);font-weight:800;font-size:1.2rem;color:var(--candy-cherry);">
            ${escapeHtml(PROFILE.fullName)}
          </div>
          <div style="font-size:0.84rem;color:var(--text-secondary);">
            ${escapeHtml(PROFILE.faculty)} • UEB
          </div>
        </div>
      </aside>

      <!-- Main Hero Intro & Student Info Cards -->
      <div class="scrap-card hero-intro-card">
        <span class="washi-tape washi-tape--mint washi-tape--right"></span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <span class="page-kicker">${UI_ICONS.school} ${escapeHtml(PROFILE.portfolioTheme)}</span>
          <span class="chip chip--butter">Năm học ${escapeHtml(PROFILE.academicYear)}</span>
        </div>

        <div>
          <div class="hero-greeting">${escapeHtml(PROFILE.greeting)} ✦</div>
          <h1 class="hero-name">${escapeHtml(PROFILE.fullName)}</h1>
          <p class="hero-tagline" style="margin-top:10px;">${escapeHtml(PROFILE.tagline)}</p>
        </div>

        <div class="info-grid">
          <div class="info-mini-card">
            <span class="info-mini-icon">${UI_ICONS.idCard}</span>
            <div>
              <div class="info-mini-label">Mã số sinh viên</div>
              <div class="info-mini-value">${escapeHtml(PROFILE.studentId)}</div>
            </div>
          </div>

          <div class="info-mini-card">
            <span class="info-mini-icon info-mini-icon--mint">${UI_ICONS.user}</span>
            <div>
              <div class="info-mini-label">Lớp sinh hoạt</div>
              <div class="info-mini-value">${escapeHtml(PROFILE.className)}</div>
            </div>
          </div>

          <div class="info-mini-card">
            <span class="info-mini-icon info-mini-icon--butter">${UI_ICONS.school}</span>
            <div>
              <div class="info-mini-label">Ngành học</div>
              <div class="info-mini-value">${escapeHtml(PROFILE.major)}</div>
            </div>
          </div>

          <div class="info-mini-card">
            <span class="info-mini-icon info-mini-icon--sage">${UI_ICONS.mail}</span>
            <div>
              <div class="info-mini-label">Email liên hệ</div>
              <div class="info-mini-value">
                <a href="mailto:${escapeHtml(PROFILE.email)}">${escapeHtml(PROFILE.email)}</a>
              </div>
            </div>
          </div>

          <div class="info-mini-card info-mini-card--full">
            <span class="info-mini-icon info-mini-icon--mint">${UI_ICONS.award}</span>
            <div>
              <div class="info-mini-label">Đơn vị đào tạo</div>
              <div class="info-mini-value">${escapeHtml(PROFILE.university)}</div>
            </div>
          </div>
        </div>

        <div class="hero-cta-row">
          <button type="button" class="btn btn--primary btn--lg" data-goto="2">
            Khám phá hành trình của mình
            ${UI_ICONS.arrowRight}
          </button>
          <button type="button" class="btn btn--mint" data-goto="8">
            Xem nhanh trang Tổng kết
          </button>
        </div>
      </div>
    </div>

    <!-- Goal Ribbon + Hobbies + Career Direction -->
    <div class="about-lower-grid">
      <article class="scrap-card goal-ribbon-card">
        <span class="washi-tape washi-tape--butter"></span>
        <h2 class="section-heading" style="margin-bottom:8px;">
          <span class="section-heading-icon section-heading-icon--mint">${UI_ICONS.sparkles}</span>
          Mục tiêu của Portfolio
        </h2>
        <p style="font-size:0.97rem;color:var(--text-primary);line-height:1.7;">
          ${escapeHtml(PROFILE.portfolioGoal)}
        </p>
      </article>

      <article class="scrap-card scrap-card--soft-blush">
        <h3 class="section-heading" style="font-size:1.15rem;margin-bottom:12px;">
          <span class="section-heading-icon">${UI_ICONS.heart}</span>
          Sở thích cá nhân
        </h3>
        <ul style="font-size:0.93rem;color:var(--text-primary);display:flex;flex-direction:column;gap:8px;list-style:none;padding-left:0;">
          ${PROFILE.hobbies.items
            .map(
              (h) => `
              <li style="display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:14px;background:var(--paper-cream);border:1.5px solid #efbfc0;">
                <span class="chip chip--strawberry" style="padding:2px 8px;">♥</span>
                <span style="font-weight:600;">${escapeHtml(h)}</span>
              </li>`
            )
            .join('')}
        </ul>
      </article>

      <article class="scrap-card scrap-card--soft-sage">
        <h3 class="section-heading" style="font-size:1.15rem;margin-bottom:10px;">
          <span class="section-heading-icon section-heading-icon--sage">${UI_ICONS.shield}</span>
          Định hướng học tập & nghề nghiệp
        </h3>
        <p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:8px;">
          ${escapeHtml(PROFILE.careerDirection.note)}
        </p>
        <ul style="font-size:0.87rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:6px;">
          ${PROFILE.careerDirection.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
      </article>
    </div>

    <!-- 6 Journey Stamps Preview -->
    <div class="scrap-card">
      <span class="washi-tape washi-tape--gingham washi-tape--right"></span>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;">
        <h2 class="section-heading" style="margin-bottom:0;">
          <span class="section-heading-icon">${UI_ICONS.sparkles}</span>
          Lộ trình 6 báo cáo bài tập thực hành
        </h2>
        <span class="chip chip--strawberry">Nhấn vào từng tem để mở trực tiếp</span>
      </div>
      <div class="journey-stamps-grid">
        ${journeyPages
          .map(
            (p) => `
            <button type="button" class="journey-stamp" data-goto="${p.id}">
              <span class="journey-stamp-top">
                <span class="journey-stamp-num">Trang ${p.code}</span>
                <span class="chip chip--mint">${escapeHtml(p.badge)}</span>
              </span>
              <span class="journey-stamp-title">${escapeHtml(p.title)}</span>
              <span class="journey-stamp-desc">${escapeHtml(p.subtitle)}</span>
            </button>`
          )
          .join('')}
      </div>
    </div>
  `;

  el.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate(Number(btn.getAttribute('data-goto'))));
  });

  return el;
}
