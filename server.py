#!/usr/bin/env python3
# ==========================================================
#   摄影作品集 - 静态文件服务器 + Gallery API
#   用法: python3 server.py [端口号]
#   ==========================================================

import os
import json
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

# ---- 配置 ----
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_PORT = 9988
IMAGE_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.tiff'}
CATEGORY_DIRS = ['城市风光', '自然风光', '人文纪事', '建筑摄影', '生活记录']


class GalleryHandler(SimpleHTTPRequestHandler):
    """支持 Gallery API 的 HTTP 服务器"""

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == '/api/gallery':
            self._serve_gallery_index()
        else:
            super().do_GET()

    def _serve_gallery_index(self):
        """返回分类照片索引 JSON"""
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
            # 过滤 .DS_Store 等隐藏文件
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
        # 所有响应都加上 no-cache
        try:
            self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
            self.send_header('Pragma', 'no-cache')
            self.send_header('Expires', '0')
        except Exception:
            pass
        super().end_headers()

    def send_error(self, code, message=None):
        """自定义错误页面"""
        if message:
            body = f'{{"error":"{message}"}}'.encode('utf-8')
            self.send_response(code)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().send_error(code)


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PORT
    server = HTTPServer(('127.0.0.1', port), GalleryHandler)
    print(f'[✓] 服务器启动: http://localhost:{port}')
    print(f'[i] 图片 API:  http://localhost:{port}/api/gallery')
    print(f'[i] 按 Ctrl+C 停止')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\n[!] 服务器已停止')
        server.server_close()


if __name__ == '__main__':
    main()
