"""Run against a built candidate. Requires the project's Playwright environment."""
import json
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


dist = Path(sys.argv[1]).resolve()
output = Path(sys.argv[2])
output.mkdir(parents=True, exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=dist))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
routes = ["index.html", "collection.html", "work.html?ref=ichiban-kuji", "finder.html",
          "condition-guide.html", "about.html", "journal.html"]
for file in ["pieces.html", "shop.html", "news.html"]:
    if (dist / file).exists():
        routes.append(file)
for pattern in ["anime-*.html", "set-*.html", "piece-*.html"]:
    candidates = sorted(dist.glob(pattern))
    if candidates:
        routes.append(next((p.name for p in candidates if 'class="kx-photo"' in p.read_text()),
                           candidates[0].name))

metrics = """() => {
  const small = [];
  const selectors = 'button, a[href], summary, input, textarea, select';
  for (const el of document.querySelectorAll(selectors)) {
    if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue;
    const label = el.closest('label');
    const target = label && ['checkbox','radio'].includes(el.type) ? label : el;
    const {width, height} = target.getBoundingClientRect();
    if (width < 44 || height < 44) small.push([el.outerHTML.slice(0, 90), width, height]);
  }
  return {small, overflow: document.documentElement.scrollWidth - innerWidth};
}"""
contrast = Path(__file__).with_name("rendered-contrast.js").read_text()


def measure(page):
    return {**page.evaluate(metrics), **page.evaluate(contrast)}


results = []
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for theme in ["light", "dark"]:
        page = browser.new_page(color_scheme=theme, reduced_motion="reduce")
        page.set_default_timeout(5000)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.route("https://**/*", lambda route: route.abort())
        page.set_viewport_size({"width": 390, "height": 844})
        page.goto(base + "index.html")
        toggle = page.locator("[data-v2i-theme-toggle]")
        assert page.locator("html").get_attribute("data-theme") == theme
        toggle.focus()
        toggle.press("Space")
        other = "dark" if theme == "light" else "light"
        page.reload()
        assert page.locator("html").get_attribute("data-theme") == other
        assert toggle.get_attribute("aria-pressed") == str(other == "dark").lower()
        toggle.press("Space")
        for width in [360, 375, 390, 430, 1180]:
            page.set_viewport_size({"width": width, "height": 844})
            for route in routes:
                page.goto(base + route)
                assert page.locator("html").get_attribute("data-theme") == theme
                results.append([theme, width, route, measure(page)])
                if width == 390:
                    name = route.split(".html")[0]
                    page.screenshot(path=output / f"{name}-{theme}.png", full_page=True)
            page.goto(base + "index.html")
            if width < 960:
                menu = page.locator("[data-menu-toggle]")
                menu.press("Enter")
                assert menu.get_attribute("aria-expanded") == "true"
                page.keyboard.press("Tab")
                assert page.locator("[data-menu] a:focus-visible").count() == 1
                assert page.evaluate("parseFloat(getComputedStyle(document.activeElement).outlineWidth)") >= 2
                results.append([theme, width, "menu", measure(page)])
                if width == 390:
                    page.screenshot(path=output / f"menu-{theme}.png")
                page.keyboard.press("Escape")
                assert page.locator("[data-menu-toggle]:focus").count() == 1
            page.locator("[data-open-search]").press("Enter")
            assert page.locator("[data-global-search]:focus").count() == 1
            results.append([theme, width, "dialog", measure(page)])
            if width == 390:
                page.screenshot(path=output / f"search-{theme}.png")
            page.keyboard.press("Escape")
            assert page.locator("[data-open-search]:focus").count() == 1
        page.close()
    browser.close()
server.shutdown()
failures = [row for row in results if row[-1]["small"] or row[-1]["overflow"] or row[-1]["failures"]]
(output / "measurements.json").write_text(json.dumps(dict(results=results, errors=errors), indent=2))
print(len(results), "checks", len(failures), "geometry or contrast failures", errors)
assert not failures and not errors, failures[:3]
