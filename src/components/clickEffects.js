// =====================================================================
// HIỆU ỨNG KẸO RƠI KHI BẤM CHUỘT / CHẠM TAY VÀO MÀN HÌNH
// Hỗ trợ desktop & mobile qua PointerEvent, tự tắt khi prefers-reduced-motion
// =====================================================================

const CANDY_SVGS = [
  // Wrapped candy (strawberry)
  `<svg viewBox="0 0 36 22" width="26" height="16" fill="none" aria-hidden="true">
    <path d="M8 11 1.5 5v12L8 11ZM28 11l6.5-6v12L28 11Z" fill="#EC8888" stroke="#FFFDF7" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="18" cy="11" rx="10" ry="7.5" fill="#D7595D" stroke="#FFFDF7" stroke-width="1.5"/>
    <path d="M13 6.5c2 2.5 2 6.5 0 9M23 6.5c-2 2.5-2 6.5 0 9" stroke="#FDEBC5" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  // Pastel lollipop
  `<svg viewBox="0 0 28 32" width="20" height="24" fill="none" aria-hidden="true">
    <rect x="12.5" y="18" width="3" height="12" rx="1.5" fill="#FFFDF7" stroke="#D8C09C" stroke-width="1"/>
    <circle cx="14" cy="11" r="9.5" fill="#FFFDF7" stroke="#D7595D" stroke-width="2"/>
    <path d="M14 5a6 6 0 1 1-6 6 3.5 3.5 0 0 1 3.5-3.5 2 2 0 0 1 2 2" stroke="#EC8888" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  // Mini strawberry
  `<svg viewBox="0 0 24 26" width="18" height="20" fill="none" aria-hidden="true">
    <path d="M12 24C5 21 3 13.5 4.5 9.5 6 5.5 9.5 5 12 5.5c2.5-.5 6 0 7.5 4 1.5 4-.5 11.5-7.5 14.5Z" fill="#D7595D" stroke="#FFFDF7" stroke-width="1.5"/>
    <path d="M7 6c2-2.5 4-.5 5-2.5 1 2 3 0 5 2.5-2 1-3.5.5-5 2-1.5-1.5-3-1-5-2Z" fill="#8EA862"/>
    <circle cx="9.5" cy="12" r="0.9" fill="#FDEBC5"/><circle cx="14.5" cy="12" r="0.9" fill="#FDEBC5"/><circle cx="12" cy="16.5" r="0.9" fill="#FDEBC5"/>
  </svg>`,
  // Pastel heart
  `<svg viewBox="0 0 24 22" width="17" height="16" fill="none" aria-hidden="true">
    <path d="M12 20.5S3 15 2 8.4C1.2 4 4.8 1 8.5 1.8c1.6.3 2.8 1.3 3.5 2.5.7-1.2 1.9-2.2 3.5-2.5C19.2 1 22.8 4 22 8.4c-1 6.6-10 12.1-10 12.1Z" fill="#EC8888" stroke="#FFFDF7" stroke-width="1.5"/>
  </svg>`,
  // Butter gold star
  `<svg viewBox="0 0 26 26" width="18" height="18" fill="none" aria-hidden="true">
    <path d="M13 2l3.1 6.6 7.2.9-5.3 5 1.4 7.2L13 18.2l-6.4 3.5L8 14.5l-5.3-5 7.2-.9L13 2Z" fill="#FDEBC5" stroke="#E1A84B" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`,
  // Mint wrapped candy
  `<svg viewBox="0 0 36 22" width="24" height="15" fill="none" aria-hidden="true">
    <path d="M8 11 1.5 5v12L8 11ZM28 11l6.5-6v12L28 11Z" fill="#9BCED4" stroke="#FFFDF7" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="18" cy="11" rx="10" ry="7.5" fill="#D4EDEE" stroke="#5E95C8" stroke-width="1.4"/>
    <path d="M14 6.5c1.6 2.5 1.6 6.5 0 9M22 6.5c-1.6 2.5-1.6 6.5 0 9" stroke="#5E95C8" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,
];

const MAX_PARTICLES = 48;

export function mountClickEffects() {
  if (typeof window === 'undefined' || !document.body) return () => {};
  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return () => {};

  const layer = document.createElement('div');
  layer.className = 'candy-burst-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  function spawnBurst(x, y) {
    // Keep DOM lightweight even during rapid clicking/tapping
    while (layer.children.length > MAX_PARTICLES) {
      layer.removeChild(layer.firstChild);
    }

    // Soft pastel tap ripple
    const ripple = document.createElement('span');
    ripple.className = 'candy-tap-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    layer.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 620);

    const isNarrow = window.innerWidth < 768;
    const count = isNarrow ? 5 : 7;

    for (let i = 0; i < count; i += 1) {
      const p = document.createElement('span');
      p.className = 'candy-particle';
      p.innerHTML = CANDY_SVGS[Math.floor(Math.random() * CANDY_SVGS.length)];
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;

      const spreadAngle = ((Math.PI * 2) / count) * i + (Math.random() - 0.5) * 0.65;
      const dist = 36 + Math.random() * 58;
      const dx = Math.cos(spreadAngle) * dist;
      const peakY = -28 - Math.random() * 44; // pop slightly up first
      const fallY = 85 + Math.random() * 90;  // then gently drift downward
      const rot = (Math.random() > 0.5 ? 1 : -1) * (120 + Math.random() * 200);
      const scale = 0.78 + Math.random() * 0.42;
      const dur = 820 + Math.random() * 340;

      p.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      p.style.setProperty('--peak-y', `${peakY.toFixed(1)}px`);
      p.style.setProperty('--fall-y', `${fallY.toFixed(1)}px`);
      p.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
      p.style.setProperty('--sc', scale.toFixed(2));
      p.style.setProperty('--dur', `${dur.toFixed(0)}ms`);

      layer.appendChild(p);
      window.setTimeout(() => p.remove(), dur + 60);
    }
  }

  function handlePointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    if (typeof e.clientX !== 'number' || typeof e.clientY !== 'number') return;
    spawnBurst(e.clientX, e.clientY);
  }

  window.addEventListener('pointerdown', handlePointerDown, { passive: true });
  return () => {
    window.removeEventListener('pointerdown', handlePointerDown);
    layer.remove();
  };
}
