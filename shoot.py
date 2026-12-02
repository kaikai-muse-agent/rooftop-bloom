#!/usr/bin/env python3
"""ROOFTOP BLOOM screenshot shooter: serves game/, captures the 4 staged
shots in headless Chrome, converts to JPEG (<=256 KiB, 1280x720) and checks
for JS errors via the #err div the page surfaces."""
import json
import os
import re
import subprocess
import sys
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path('/home/hatch/workspace/makefun/gardening-game')
GAME = ROOT / 'game'
SHOTS = ROOT / 'screenshots'
CHROME = '/home/hatch/.cache/puppeteer/chrome-headless-shell/linux-158.0.8127.88/chrome-headless-shell-linux64/chrome-headless-shell'
PORT = 8902

SHOT_DEFS = [
    ('1-harvest-dusk.jpg', '?day=12&season=summer&scene=harvest&freeze=1&seed=20261201'),
    ('2-seed-shop.jpg', '?day=5&season=summer&scene=shop&freeze=1&seed=20261201'),
    ('3-shipping-ledger.jpg', '?day=13&season=autumn&scene=shipping&freeze=1&seed=20261201'),
    ('4-winter-garden.jpg', '?day=9&season=winter&scene=winter&freeze=1&seed=20261201'),
]


def serve():
    os.chdir(GAME)
    try:
        httpd = ThreadingHTTPServer(('127.0.0.1', PORT), SimpleHTTPRequestHandler)
    except OSError:
        return None
    httpd.daemon_threads = True
    import threading
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd


def shoot(name, query):
    png = Path('/tmp/garden-shot.png')
    if png.exists():
        png.unlink()
    url = f'http://127.0.0.1:{PORT}/index.html{query}'
    cmd = [
        CHROME, '--headless=new', '--disable-gpu', '--no-sandbox',
        '--window-size=1280,720', '--hide-scrollbars',
        '--virtual-time-budget=8000',
        f'--screenshot={png}', url,
    ]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    if not png.exists():
        print(f'{name}: CHROME FAILED rc={r.returncode}\n{r.stderr[-2000:]}')
        return None
    return png


def convert(png, out):
    from PIL import Image
    im = Image.open(png).convert('RGB')
    assert im.size == (1280, 720), f'unexpected size {im.size}'
    for q in (88, 82, 75, 65):
        im.save(out, 'JPEG', quality=q)
        if out.stat().st_size <= 262144:
            return q
    return 65


def check_errors(query):
    cmd = [
        CHROME, '--headless=new', '--disable-gpu', '--no-sandbox',
        '--window-size=1280,720', '--virtual-time-budget=8000',
        '--dump-dom', f'http://127.0.0.1:{PORT}/index.html{query}',
    ]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    dom = r.stdout
    m = re.search(r'<div id="err"[^>]*>(.*?)</div>', dom, re.S)
    if m and m.group(1).strip():
        return m.group(1).strip()[:300]
    return None


def main():
    SHOTS.mkdir(exist_ok=True)
    httpd = serve()
    time.sleep(0.5)
    try:
        for name, query in SHOT_DEFS:
            err = check_errors(query)
            png = shoot(name, query)
            if png is None:
                continue
            out = SHOTS / name
            q = convert(png, out)
            print(f'{name}: {out.stat().st_size} bytes, quality={q}, js_error={err!r}')
    finally:
        if httpd:
            httpd.shutdown()


if __name__ == '__main__':
    main()
