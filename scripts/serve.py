"""Serve the notebook and redirect bookmarks from the original flat layout."""

import argparse
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
LEGACY_PATHS = json.loads((ROOT / "docs/legacy-paths.json").read_text())


class NotebookHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        url = urlsplit(self.path)
        target = LEGACY_PATHS.get(url.path.lstrip("/"))
        if target:
            self.send_response(302)
            self.send_header("Location", "/" + target + ("?" + url.query if url.query else ""))
            self.end_headers()
            return
        super().do_GET()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("port", nargs="?", default=8000, type=int)
    args = parser.parse_args()
    server = ThreadingHTTPServer(("127.0.0.1", args.port), partial(NotebookHandler, directory=str(ROOT)))
    print(f"Open http://localhost:{args.port} (Ctrl+C to stop)", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
