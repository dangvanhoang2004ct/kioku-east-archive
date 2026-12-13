// Sample rendered text on solid surfaces. The V7 canvas and translucent stage
// overlays have independent artwork and are excluded from solid-color checks.
() => {
  function luminance(color) {
    const channels = color.match(/[\d.]+/g).slice(0, 3).map(Number).map(n => n / 255);
    return channels.map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
      .reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
  }

  const failures = [];
  let minimum = Infinity;
  let samples = 0;
  for (const element of document.querySelectorAll('body *')) {
    if (element.closest('.hero-stage, svg, .visually-hidden, [hidden]')) continue;
    if (!element.getClientRects().length || getComputedStyle(element).visibility === 'hidden') continue;
    if (!Array.from(element.childNodes).some(node => node.nodeType === 3 && node.data.trim())) continue;
    let surface = element;
    while (surface && getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)') {
      surface = surface.parentElement;
    }
    if (!surface) continue;
    const background = getComputedStyle(surface).backgroundColor;
    if (!background.startsWith('rgb(')) continue;
    const color = getComputedStyle(element).color;
    const [low, high] = [color, background].map(luminance).sort((a, b) => a - b);
    const ratio = (high + .05) / (low + .05);
    minimum = Math.min(minimum, ratio);
    samples++;
    if (ratio < 4.5) failures.push([element.outerHTML.slice(0, 80), color, background, ratio]);
  }
  return {samples, minimum, failures};
}
