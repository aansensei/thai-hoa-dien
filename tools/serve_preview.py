"""Serve the current Thai Hoa runtime, rather than the legacy source pilot."""
import argparse
import json
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
STATUS_PATH = '/__thai_hoa_preview__/status.json'


class PreviewHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map,
                      '.js': 'text/javascript', '.wasm': 'application/wasm',
                      '.ktx2': 'image/ktx2'}

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, max-age=0')
        self.send_header('X-Thai-Hoa-Preview', 'dist-runtime')
        super().end_headers()

    def list_directory(self, path):
        self.send_error(403, 'Directory listing is disabled')

    def send_bytes(self, content, content_type, head=False):
        self.send_response(200)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(content)))
        self.end_headers()
        if not head:
            self.wfile.write(content)

    def route(self, head=False):
        path = urlsplit(self.path).path
        if path.startswith('/thai-hoa-dien/'):
            path = path[len('/thai-hoa-dien'):]
        if path == STATUS_PATH:
            html = (self.server.preview_root / 'index.html').read_text('utf-8')
            match = re.search(r'assets/app\.[a-f0-9]+\.js', html)
            payload = {'pid':os.getpid(), 'directory':str(self.server.preview_root),
                       'port':self.server.server_port, 'bundle':match[0] if match else None,
                       'service_worker':'disabled in local preview only'}
            self.send_bytes(json.dumps(payload).encode(), 'application/json', head)
            return
        if path in ('/', '/index.html', '/pilot_thai_hoa.html'):
            html = (self.server.preview_root / 'index.html').read_text('utf-8')
            # Leave the published file intact; this preview does not install a SW.
            cleanup = '''<script>
if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then(items => {
  const origins = [location.origin + '/', location.origin + '/thai-hoa-dien/'];
  for (const item of items) if (origins.includes(item.scope)) item.unregister();
});
</script>'''
            html = re.sub(r'<script>if\("serviceWorker"[\s\S]*?</script>', cleanup, html, count=1)
            self.send_bytes(html.encode('utf-8'), 'text/html; charset=utf-8', head)
            return
        self.path = path
        if head:
            super().do_HEAD()
        else:
            super().do_GET()

    def do_GET(self):
        self.route()

    def do_HEAD(self):
        self.route(head=True)


def main():
    parser = argparse.ArgumentParser(description='Preview the current Thai Hoa dist runtime')
    parser.add_argument('--port', type=int, default=8804)
    parser.add_argument('--directory', type=Path)
    parser.add_argument('--state-file', type=Path)
    args = parser.parse_args()
    directory = args.directory or (ROOT/'dist_thai_hoa' if (ROOT/'dist_thai_hoa/index.html').is_file() else ROOT)
    directory = directory.resolve()
    if not (directory/'index.html').is_file():
        parser.error('No index.html at '+str(directory))
    handler = partial(PreviewHandler, directory=str(directory))
    server = None
    for port in ([0] if args.port == 0 else range(args.port, min(args.port+10,65536))):
        try:
            server = ThreadingHTTPServer(('127.0.0.1',port),handler)
            break
        except OSError as error:
            if error.errno not in (48,98,10048):
                raise
    if server is None:
        parser.error('All requested preview ports are occupied')
    server.daemon_threads = True
    server.preview_root = directory
    state = {'pid':os.getpid(),'url':f'http://127.0.0.1:{server.server_port}/',
             'directory':str(directory),'script':str(Path(__file__).resolve())}
    if args.state_file:
        args.state_file.parent.mkdir(parents=True,exist_ok=True)
        args.state_file.write_text(json.dumps(state,indent=2),'utf-8')
    print(json.dumps(state),flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == '__main__':
    main()
