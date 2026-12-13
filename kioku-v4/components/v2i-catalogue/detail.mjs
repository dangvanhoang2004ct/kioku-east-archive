import { esc, route, image, zoom } from './cards.mjs';

function source(value) {
  if (!value || !URL.canParse(value)) return '';
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password) return '';
  return `<a href="${esc(value)}" rel="noreferrer">Source · ${esc(url.hostname)}</a>`;
}

function facts(p, set) {
  const box = p.box === 'True' ? 'Yes' : p.box === 'False' ? 'No' : p.box;
  const fields = [
    ['Series', p.series], ['Set', set.name], ['Maker', p.maker || 'Not identified yet'],
    ['Line', !p.line || p.line === 'Line not yet identified' ? 'Not identified yet' : p.line],
    ['Prize', p.prize], ['Size', p.size], ['Release', p.release], ['Box', box],
    [p.kind === 'stock' ? 'Listed quantity' : 'Copies at KIOKU', p.qty]
  ];
  return fields.filter(([, value]) => value).map(([key, value]) =>
    `<div><dt>${key}</dt><dd>${esc(value)}</dd></div>`).join('\n');
}

function shop(p) {
  if (p.kind !== 'stock') return '';
  const price = /^\d+$/.test(p.sale_price_vnd)
    ? `<p class="kx-price">${Number(p.sale_price_vnd).toLocaleString('vi-VN')} ₫</p>` : '';
  return `${price}<a href="./shop.html#${encodeURIComponent(p.slug)}">View Shop listing</a>`;
}

function siblings(p, members) {
  if (members.length === 1) return '';
  const i = members.indexOf(p);
  function adjacent(item, rel, label) {
    return item ? `<a href="${route(item.page)}" rel="${rel}">${label} · ${esc(item.title)}</a>` : '';
  }
  return `<nav class="kx-pn" aria-label="Previous and next piece in this set">
    ${adjacent(members[i - 1], 'prev', 'Previous')}
    ${adjacent(members[i + 1], 'next', 'Next')}
  </nav>`;
}

export function detail(p, set, members) {
  return `<div class="kx-detail">
    <div>${p.photo ? zoom(p, true) : image(p)}</div>
    <div>
      <p class="kx-kick">${p.kind === 'stock' ? 'Shop' : 'Collection'}</p>
      <h1>${esc(p.title)}</h1>
      ${shop(p)}
      <div class="kx-actions">
        <button type="button" class="kx-btn" data-v2i-have="${esc(p.slug)}" aria-pressed="false">I have it</button>
        <button type="button" class="kx-btn" data-v2i-want="${esc(p.slug)}" aria-pressed="false">I want it</button>
        <a href="./collection.html#my-collection">My collection</a>
      </div>
      <dl class="kx-facts">${facts(p, set)}</dl>
      ${source(p.source)}
    </div>
  </div>
  ${siblings(p, members)}`;
}
