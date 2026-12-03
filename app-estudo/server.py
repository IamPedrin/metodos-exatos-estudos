#!/usr/bin/env python3
"""
Servidor local leve (sem dependências externas) para o Sistema de Estudo — Métodos Exatos (XMAC02).
Serve a aplicação em http://localhost:8765 e também expõe os PDFs originais em /slides/ e /lista_suprema.pdf.
"""

import http.server
import os
import socketserver
import sys
import urllib.parse
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent
ROOT_DIR = APP_DIR.parent
SLIDES_DIR = ROOT_DIR / "slides"
LISTA_PDF = ROOT_DIR / "lista_suprema.pdf"


class StudyAppHandler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path: str) -> str:
        parsed = urllib.parse.urlparse(path).path
        parsed = urllib.parse.unquote(parsed)

        if parsed == "/lista_suprema.pdf":
            return str(LISTA_PDF)

        if parsed.startswith("/slides/"):
            rel = parsed[len("/slides/"):].lstrip("/")
            # Prevent directory traversal
            candidate = (SLIDES_DIR / rel).resolve()
            if str(candidate).startswith(str(SLIDES_DIR.resolve())) and candidate.is_file():
                return str(candidate)
            return str(SLIDES_DIR / "__not_found__")

        # Default: serve from APP_DIR
        rel = parsed.lstrip("/")
        if rel == "":
            rel = "index.html"
        candidate = (APP_DIR / rel).resolve()
        if str(candidate).startswith(str(APP_DIR.resolve())):
            return str(candidate)
        return str(APP_DIR / "__not_found__")

    def end_headers(self):
        # Avoid stale cache while studying
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, format, *args):
        sys.stdout.write(f"[estudo] {self.address_string()} - {format % args}\n")


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", port), StudyAppHandler) as httpd:
        print(f"🚀 App de Estudo (Métodos Exatos) rodando em: http://127.0.0.1:{port}")
        print(f"📂 Slides do professor servidos em: http://127.0.0.1:{port}/slides/")
        print("Pressione Ctrl+C para encerrar.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nEncerrando servidor...")


if __name__ == "__main__":
    main()
