import { stock } from '../../data/v2i/index.js';
import { esc, image, route } from '../v2i-catalogue/cards.mjs';

function listing(piece) {
  const details = [piece.prize, piece.size, piece.box].filter(Boolean);
  const price = piece.sale_price_vnd;
  if (!/^\d+$/.test(price)) throw new Error('Missing sale price for ' + piece.slug);
  return `<article class="kx-card" id="${esc(piece.slug)}" data-v2i-stock="${esc(piece.slug)}">
    <a href="${route(piece.page)}">
      ${image(piece)}
      <h3>${esc(piece.title)}</h3>
      <strong class="kx-price"><data value="${price}">${Number(price).toLocaleString('vi-VN')} ₫</data></strong>
      <p>${esc(piece.line || 'Not identified yet')}</p>
      <p>${esc(details.join(' · '))}</p>
    </a>
  </article>`;
}

export function shop() {
  const groups = new Set(stock.map(item => item.series));
  return `<div class="kx-w kx-sec">
    <p class="kx-kick">KIOKU · Sale prices in VND</p>
    <h1>Shop</h1>
    <p class="kx-lead">Availability and condition are unverified. Open a listing to see the recorded details.</p>
    ${Array.from(groups, name => `<section class="kx-sec">
      <h2>${esc(name)}</h2>
      <div class="kx-grid">
        ${stock.filter(item => item.series === name).map(listing).join('\n')}
      </div>
    </section>`).join('\n')}
  </div>`;
}
