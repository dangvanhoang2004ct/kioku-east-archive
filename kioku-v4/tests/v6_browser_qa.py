"""Keep the npm entry point and serve only the built site on ephemeral loopback."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import subprocess
import sys
from threading import Thread

try:
    import playwright
    driver = str(Path(playwright.__file__).parent / 'driver' / 'package')
except ImportError:
    driver = 'playwright'

root = Path(__file__).resolve().parents[1]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


if not (root / 'dist/index.html').is_file():
    sys.exit('Run npm run build first')
handler = partial(Handler, directory=str(root / 'dist'))
with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    try:
        url = f'http://127.0.0.1:{server.server_port}/'
        result = subprocess.run(['node', 'tests/browser.mjs', url, driver, *sys.argv[1:]], cwd=root)
    finally:
        server.shutdown()
sys.exit(result.returncode)
