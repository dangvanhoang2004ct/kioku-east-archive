"""Audit the emitted files independently of browser hydration."""
import hashlib
from html import unescape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit

ROOT = Path('dist').resolve()
LEGACY = 'index collection finder work condition-guide journal about'
EXTRA = """series pieces news shop worlds lines line-mha-their-story line-noir-edge
line-portrait-of-pirates news-arrival-27-november news-noir-edge-in-room-two
news-portrait-of-pirates-room-one news-their-story-last-one"""
DRAGON = {
    'features/shared/dragon-round35.js':
        '6dcad16ace929947481c393a4abc0b8162f2da622469bab7a89158e01df4d0ac',
    'assets/models/KIOKU-Dragon-Web.glb':
        'c42efb186d606a3d467367f95eaa46656fa727486b53a760dbece9c80ba7fb78',
    'features/shared/dragon-glb-scene.js':
        'fefec3a7f20f2221e23c4f8b397e8a9fc37bf624aac620d7491a7e5b4d01a9df',
    'assets/models/kioku-river-guardian-v6-longform.glb':
        'f6c77d424f2ed0c134ab06abf34e12c2a2bca927bb5bb5d57fb209c9ba739c10',
}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.links = []
        self.fields = {key: [] for key in ('title', 'h1', 'main')}
        self.active = set()
        self.raw = path.read_text()
        self.feed(self.raw)
        self.close()
        self.ids = [a['id'] for _, a in self.tags if 'id' in a]
        self.images = [a for t, a in self.tags if t == 'img']
        self.text = self.field('main')

    def field(self, key):
        return ' '.join(' '.join(self.fields[key]).split())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs))
        if tag in self.fields:
            self.active.add(tag)
        if tag == 'a' and 'main' in self.active:
            self.links.append(attrs.get('href', ''))

    def handle_endtag(self, tag):
        self.active.discard(tag)

    def handle_data(self, data):
        for key in self.active:
            self.fields[key].append(data)


def unknown(row):
    return not row['maker'] and row['line'] in ('Not yet identified', 'Line not yet identified')


def audit(data, baseline):
    series = data.get('series', [])
    sets = data.get('sets', [])
    figures = data.get('figures', [])
    stock = data.get('stock', [])
    pieces = figures + stock
    expected = {s + '.html' for s in (LEGACY if baseline else LEGACY + ' ' + EXTRA).split()}
    expected.update(r['page'] for r in series + sets + pieces)
    pages = {str(p.relative_to(ROOT)): Page(p) for p in ROOT.rglob('*.html')}
    results = {name: [] for name in sorted(expected | pages.keys())}

    def check(ok, issue):
        if not ok:
            results[name].append(issue)

    name = 'index.html'
    if not baseline:
        check(list(map(len, (series, sets, figures, stock, expected))) == [13, 18, 34, 10, 95],
              'route or record totals')
        check(len({r['slug'] for r in pieces}) == 44, 'piece identity')
        check(sum(unknown(r) for r in figures) == 16, 'unknown count')
        check(sum('not yet confirmed' in r['line'].lower() for r in figures) == 9, 'guesses')
        check(sum(bool(r['photo']) for r in pieces) == 32, 'photo references')
    for file, digest in DRAGON.items():
        path = ROOT / file
        check(path.is_file() and hashlib.sha256(path.read_bytes()).hexdigest() == digest,
              'Dragon asset mismatch ' + file)
    check(not list(ROOT.rglob('*dragon-companion*')), 'preview dragon')
    titles = {}
    for name in results:
        if name not in pages:
            check(False, 'missing route')
            continue
        page = pages[name]
        check(name in expected, 'unexpected route')
        check(any(t == 'html' and a.get('lang') == 'en' for t, a in page.tags), 'language')
        check(all(any(t == tag for t, _ in page.tags) for tag in ['header', 'footer']), 'shell')
        for tag in page.fields:
            check(sum(t == tag for t, _ in page.tags) == 1 and page.field(tag), tag)
        title = page.field('title')
        check(title not in titles, 'duplicate title ' + titles.get(title, ''))
        titles[title] = name
        check(len(set(page.ids)) == len(page.ids) and all(page.ids), 'invalid IDs')
        check(all('alt' in a and a.get('src') for a in page.images), 'image alt/src')
        check(not re.search(r'giá\s*(nhập|vốn)|shopee|cost of goods|purchase price|'
                            r'checkout\.html|add.to.cart|dragon-companion|sakura|torii', page.raw, re.I),
              'restricted content')
        check(sum('data-dragon-scene' in a for _, a in page.tags) == int(name == 'index.html'),
              'dragon count')
        for tag, attrs in page.tags:
            for attr in ('src', 'href', 'poster'):
                if attr not in attrs:
                    continue
                url = urlsplit(attrs[attr] or '')
                if url.netloc or url.scheme:
                    check(attr == 'href' or url.scheme == 'data', 'remote asset')
                    continue
                path = (ROOT / unquote(url.path).lstrip('/') if url.path else ROOT / name)
                check(path.resolve().is_relative_to(ROOT) and path.is_file(), 'missing ' + url.path)
                dest = pages.get(str(path.relative_to(ROOT)))
                if dest and url.fragment:
                    check(unquote(url.fragment) in dest.ids, 'fragment ' + attrs[attr])
        if baseline:
            continue
        links = {urlsplit(h).path.removeprefix('./') for h in page.links if not urlsplit(h).netloc}

        def graph(prefix, records):
            actual = {h for h in links if h.startswith(prefix)}
            wanted = {r['page'] for r in records}
            check(actual == wanted, 'edges ' + ', '.join(sorted(actual ^ wanted)))

        check('data-v2i-theme-toggle' in page.raw and 'data-search-dialog' in page.raw, 'shared tools')
        if name == 'news.html':
            graph('news-', [{'page': f} for f in expected if f.startswith('news-')])
        if name.startswith('news-'):
            check(any(f.startswith('news-') and f != name for f in links), 'next note')
        if name == 'lines.html':
            graph('line-', [{'page': f} for f in expected if f.startswith('line-')])
        if name.startswith('line-'):
            check('set-' + name[5:] in links, 'set link')
        if name in ('index.html', 'series.html', 'worlds.html'):
            graph('anime-', series)
            for row in series:
                check(row['name'].lower() in page.text.lower(), row['name'])
        if name == 'index.html':
            check('features/shared/dragon-round35.js' in page.raw, 'Round-35 is active')
            check(all(f'data-realm-select="{realm}"' in page.raw for realm in ('water', 'coral')),
                  'Round-35 realm controls')
            picks = {'luffy-gear-5', 'ai-hoshino', 'bakugo-lunge'}
            graph('piece-', [p for p in pieces if p['slug'] in picks])
            photos = {a['src'].split('/')[-1] for a in page.images if 'v2i-photos/' in a.get('src', '')}
            check(photos == {slug + '.jpg' for slug in picks}, 'spotlight photos')
            check(page.raw.index('data-dragon-scene') < page.raw.index('id="spotlight"') <
                  page.raw.index('class="kx-chapters"'), 'home section order')
        for row in series:
            if row['page'] == name:
                check('data-v2i-world' in page.raw and '<svg' in page.raw, 'world fallback')
                graph('set-', [s for s in sets if s['series'] == row['name']])
        for row in sets:
            if row['page'] == name:
                graph('piece-', [p for p in pieces if p['slug'] in row['pieces']])
                check(row['status'].lower() in page.text.lower(), 'set status')
        if name == 'pieces.html':
            graph('piece-', pieces)
        if name == 'shop.html':
            graph('piece-', stock)
            for item in stock:
                article = re.search(r'<article[^>]*id="' + re.escape(item['slug']) + r'"[^>]*>(.*?)</article>',
                                    page.raw, re.S)
                check(article and item['page'] in article[1] and
                      'value="' + item['sale_price_vnd'] + '"' in article[1], item['slug'])
        amounts = re.findall(r'(?:[₫đ]|VND)\s*([\d., ]+)|([\d., ]+)\s*(?:[₫đ]|VND)', page.text, re.I)
        prices = sorted(re.sub(r'\D', '', a + b) for a, b in amounts if re.search(r'\d', a + b))
        allowed = sorted(r['sale_price_vnd'] for r in stock if name in ('shop.html', r['page']))
        check(prices == allowed or (not prices and name != 'shop.html'), 'sale price scope/value')
        for row in pieces:
            if row['page'] != name:
                continue
            check(row['title'].lower() in page.field('h1').lower(), 'piece heading')
            facts = dict(re.findall(r'<dt>([^<]+)</dt>\s*<dd>([^<]+)</dd>', page.raw))
            for field in ('maker', 'line', 'size', 'release', 'prize', 'box'):
                value = row[field]
                if field == 'box':
                    value = {'True': 'Yes', 'False': 'No'}.get(value, value)
                actual = unescape(facts.get(field.title(), ''))
                if not value or (field == 'line' and unknown(row)):
                    check(actual in ('Not identified yet', 'Not yet identified')
                          or (not actual and field not in ('maker', 'line')), field)
                else:
                    check(actual == value, field)
            check(facts.get('Listed quantity' if row in stock else 'Copies at KIOKU') == row['qty'], 'qty')
            if not row['photo']:
                check('No photo yet' in page.text, 'placeholder')
            photos = {a['src'].removeprefix('./') for a in page.images if 'v2i-photos/' in a.get('src', '')}
            wanted = {'assets/img/v2i-photos/' + row['photo']} if row['photo'] else set()
            check(photos == wanted, 'photo assignment')
            if wanted:
                check(any(a.get('data-v2i-lightbox-src', '').removeprefix('./') in wanted
                          for _, a in page.tags), 'zoom source')
            if row['source']:
                check(row['source'] in page.links, 'source')
            members = next(s['pieces'] for s in sets if s['slug'] == row['set'])
            i = members.index(row['slug'])
            adjacent = members[max(0, i - 1):i] + members[i + 1:i + 2]
            graph('piece-', [p for p in pieces if p['slug'] in adjacent])
            for action in ('have', 'want'):
                check(any(a.get('data-v2i-' + action) == row['slug'] for _, a in page.tags), action)
    return results


if __name__ == '__main__':
    results = audit(json.load(sys.stdin), '--baseline' in sys.argv)
    for route, problems in results.items():
        print(route, ' | '.join(problems) or 'PASS')
    failures = sum(bool(p) for p in results.values())
    print(f'{len(results)} routes, {failures} failed')
    sys.exit(int(bool(failures)))
