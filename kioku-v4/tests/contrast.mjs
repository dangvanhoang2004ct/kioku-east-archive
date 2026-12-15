// Screen visible text on solid RGB backgrounds. Gradients and images need visual review.
export function contrast() {
  const rgb = css => {
    if (!/^rgba?\(/.test(css)) return null;
    const channels = css.match(/[\d.]+/g).map(Number);
    if (channels.length === 3) channels.push(1);
    return channels;
  };
  function over(front, back) {
    const alpha = front[3] + back[3] * (1 - front[3]);
    if (!alpha) return back;
    const color = front.slice(0, 3).map((v, i) =>
      (v * front[3] + back[i] * back[3] * (1 - front[3])) / alpha);
    return [...color, alpha];
  }
  function luminance(channels) {
    const [r, g, b] = channels.map(v => v / 255).map(v =>
      v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  const failures = [];
  let tested = 0;
  for (const node of document.body.querySelectorAll('*')) {
    if (!node.getClientRects().length || node.closest('svg,select,script,style')) continue;
    const text = [...node.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    if (!text) continue;
    const style = getComputedStyle(node);
    const fg = rgb(style.color);
    if (!fg || style.visibility !== 'visible') continue;
    let bg = [0, 0, 0, 0];
    for (let parent = node; parent; parent = parent.parentElement) {
      const css = getComputedStyle(parent);
      if (css.backgroundImage !== 'none' || Number(css.opacity) !== 1) break;
      const color = rgb(css.backgroundColor);
      if (!color) break;
      bg = over(bg, color);
      if (bg[3] === 1) break;
    }
    if (bg[3] !== 1) continue;
    const a = luminance(over(fg, bg));
    const b = luminance(bg);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const size = parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.667 && Number(style.fontWeight) >= 700);
    tested++;
    if (ratio < (large ? 3 : 4.5)) {
      failures.push(text.textContent.trim().slice(0, 35) + ' ' + ratio.toFixed(2));
    }
  }
  return {tested, failures};
}
