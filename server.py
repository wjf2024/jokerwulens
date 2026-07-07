#!/usr/bin/env python3
# ==========================================================
#   摄影作品集 - 静态文件服务器 + Gallery API
#   用法: python3 server.py [端口号]
#   ==========================================================

import os, json, sys, mimetypes
mimetypes.add_type("image/webp", ".webp")
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_PORT = 9988
IMAGE_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff', '.webp'}
CATEGORY_DIRS = ['城市风光', '自然风光', '人文纪事', '建筑摄影', '生活记录']


class GalleryHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = urlparse(self.path).path

        if path == '/api/gallery':
            self._serve_gallery_index()
        elif path.lower().endswith(('.jpg', '.jpeg')):
            base, _ = os.path.splitext(path)
            webp_path = base + '.webp'
            if os.path.isfile(os.path.join(ROOT_DIR, webp_path.lstrip('/'))):
                self.send_response(301)
                self.send_header('Location', webp_path)
                self.end_headers()
            else:
                super().do_GET()
        else:
            super().do_GET()

    def _serve_gallery_index(self):
        """返回分类照片索引 JSON (纯文件名数组，前端自动转 WebP)"""
        categories = {}
        for folder in CATEGORY_DIRS:
            folder_path = os.path.join(ROOT_DIR, folder)
            if not os.path.isdir(folder_path):
                continue
            images = [
                f for f in sorted(os.listdir(folder_path))
                if os.path.isfile(os.path.join(folder_path, f))
                and os.path.splitext(f)[1].lower() in IMAGE_EXTENSIONS
            ]
            images = [f for f in images if not f.startswith('.')]
            categories[folder] = images

        body = json.dumps(categories, ensure_ascii=False, indent=2).encode('utf-8')
        self.send_response(200)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def end_headers(self):
        path = urlparse(self.path).path
        if path == '/api/gallery' or path.startswith('/api/'):
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Pragma', 'no-cache')
        elif any(path.lower().endswith(ext) for ext in
                ('.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.tiff', '.ico', '.svg')):
            self.send_header('Cache-Control', 'public, max-age=2592000, immutable')
        elif any(path.lower().endswith(ext) for ext in ('.css', '.js', '.mjs')):
            self.send_header('Cache-Control', 'public, max-age=604800, immutable')
        elif path.endswith('.html') or path in ('/', ''):
            self.send_header('Cache-Control', 'no-cache')
        else:
            self.send_header('Cache-Control', 'public, max-age=2592000, immutable')
        super().end_headers()

    def send_error(self, code, message=None):
        if message:
            body = json.dumps({'error': message}).encode('utf-8')
            self.send_response(code)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().send_error(code)


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PORT
    hosts = ['0.0.0.0', '127.0.0.1']
    server = None
    for host in hosts:
        try:
            server = HTTPServer((host, port), GalleryHandler)
            break
        except PermissionError:
            continue
    if server is None:
        print('[✗] 无法绑定端口，请检查网络权限')
        sys.exit(1)
    print(f'[✓] 服务器启动: http://localhost:{port}')
    print(f'[i] 图片 API:  http://localhost:{port}/api/gallery')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\n[!] 服务器已停止')
        server.server_close()


if __name__ == '__main__':
    main()
