// =====================================================================
// LỚP TRANG TRÍ NỀN SWEET CANDY (GINGHAM STARS, BOWS, DÂU TÂY, CHERRY)
// Phóng to ~1.4x–1.5x và bố trí so le tự nhiên hoàn toàn trong lề trống
// =====================================================================

import { CANDY_STICKERS } from './icons.js';

function resizeSvg(svg, width, height) {
  return svg
    .replace(/width="[^"]+"/, `width="${width}"`)
    .replace(/height="[^"]+"/, `height="${height}"`);
}

export function mountDecorations() {
  const layer = document.createElement('div');
  layer.className = 'decor-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `
    <!-- Lề trái (4 chi tiết xếp so le tự nhiên) -->
    <div class="decor-item decor-float-slow decor-pos-l1" style="--r: -14deg;">
      ${resizeSvg(CANDY_STICKERS.ginghamStar, 92, 92)}
    </div>
    <div class="decor-item decor-float-mid decor-item--desktop-only decor-pos-l2" style="--r: 10deg;">
      ${resizeSvg(CANDY_STICKERS.blueBow, 76, 52)}
    </div>
    <div class="decor-item decor-float-slow decor-item--desktop-only decor-pos-l3" style="--r: -9deg;">
      ${resizeSvg(CANDY_STICKERS.strawberry, 80, 88)}
    </div>
    <div class="decor-item decor-float-mid decor-item--desktop-only decor-pos-l4" style="--r: -11deg;">
      ${resizeSvg(CANDY_STICKERS.cherries, 82, 85)}
    </div>

    <!-- Lề phải (4 chi tiết lệch nhịp tự nhiên, không đối xứng máy móc) -->
    <div class="decor-item decor-float-mid decor-item--desktop-only decor-pos-r1" style="--r: 15deg;">
      ${resizeSvg(CANDY_STICKERS.blueBow, 84, 58)}
    </div>
    <div class="decor-item decor-float-twinkle decor-item--desktop-only decor-pos-r2" style="--r: 12deg;">
      ${resizeSvg(CANDY_STICKERS.goldStar, 68, 68)}
    </div>
    <div class="decor-item decor-float-twinkle decor-item--desktop-only decor-pos-r3" style="--r: -16deg;">
      ${resizeSvg(CANDY_STICKERS.ginghamStar, 74, 74)}
    </div>
    <div class="decor-item decor-float-slow decor-pos-r4" style="--r: 11deg;">
      ${resizeSvg(CANDY_STICKERS.strawberry, 74, 82)}
    </div>
  `;
  return layer;
}
