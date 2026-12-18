"""Serve the built site on loopback with noindex headers for local review."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class PreviewServer(ThreadingHTTPServer):
    request_queue_size = 128


class PreviewHandler(SimpleHTTPRequestHandler):
    def list_directory(self, path):
        self.send_error(404)

    def log_message(self, *args):
        # Preview paths and queries should not end up in logs.
        pass

    def end_headers(self):
        self.send_header("X-Robots-Tag", "noindex, nofollow")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=4178)
    args = parser.parse_args()
    dist = Path(__file__).resolve().parents[1] / "dist"
    if not (dist / "vergi-hesabim" / "index.html").is_file():
        parser.error("Önce npm run build çalıştırın.")
    print(f"http://127.0.0.1:{args.port}/vergi-hesabim/", flush=True)
    handler = partial(PreviewHandler, directory=str(dist))
    with PreviewServer(("127.0.0.1", args.port), handler) as server:
        server.serve_forever()
