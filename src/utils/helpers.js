// =====================================================================
// TIỆN ÍCH CHUNG — ESCAPE HTML, COPY CLIPBOARD, TOAST
// =====================================================================

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function showToast(message, duration = 2600) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  window.setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-8px)';
    el.style.transition = 'opacity 220ms ease, transform 220ms ease';
    window.setTimeout(() => el.remove(), 240);
  }, duration);
}

export async function copyToClipboard(text, successMsg = 'Đã sao chép vào khay nhớ tạm!') {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(successMsg);
    return true;
  } catch {
    showToast('Không thể sao chép tự động — hãy chọn và nhấn Ctrl+C.');
    return false;
  }
}

export function renderMetaTriplet(item) {
  return `
    <div class="meta-triplet">
      <article class="meta-box meta-box--objective">
        <div class="meta-box-title">🎯 Mục tiêu thực hiện</div>
        <p>${escapeHtml(item.objective)}</p>
      </article>
      <article class="meta-box meta-box--requirement">
        <div class="meta-box-title">📌 Yêu cầu đề bài</div>
        <p>${escapeHtml(item.requirement)}</p>
      </article>
      <article class="meta-box meta-box--result">
        <div class="meta-box-title">✨ Kết quả đạt được</div>
        <p>${escapeHtml(item.result)}</p>
      </article>
    </div>
  `;
}
