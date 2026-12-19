"""Smoke-test a local static archive with its intended security headers, offline."""
import sys
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile
import mimetypes
from playwright.sync_api import sync_playwright

archive = Path(sys.argv[1])
with ZipFile(archive) as z, sync_playwright() as pw:
    assert z.testzip() is None
    names = set(z.namelist())
    assert not any(Path(n).suffix in {'.ts','.dart','.jks','.pem','.map','.env'} for n in names)
    headers = dict(line.strip().split(': ',1) for line in z.read('_headers').decode().splitlines()[1:])
    assert 'noindex' in headers['X-Robots-Tag']
    assert 'Disallow: /' in z.read('robots.txt').decode()
    origin = "https://review.invalid/"
    errors = []
    def serve(route):
        request = route.request
        path = urlsplit(request.url).path[1:]
        if path.endswith('/'):
            path += 'index.html'
        if path not in names or not request.url.startswith(origin) or request.method!='GET':
            errors.append(path)
            return route.abort()
        mime = {'.js':'text/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2'}.get(
            Path(path).suffix, mimetypes.guess_type(path)[0])
        route.fulfill(body=z.read(path),headers=headers,content_type=mime)
    b = pw.chromium.launch()
    page=b.new_page()
    page.route('**/*',serve)
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.on('console',lambda m:errors.append(m.text[:140]) if m.type=='error' else None)
    pages=sorted(n for n in names if n.endswith('/index.html'))
    for path in pages:
        page.goto(origin+path[:-10])
        assert 'noindex' in page.locator('meta[name="robots"]').get_attribute('content'),path
        if '/hesaplayicilar/' in path and len(path.split('/'))==4:
            page.locator('#gmsi-interactive,#vh-ready').wait_for(timeout=7000)
        page.evaluate('document.fonts.ready')
    assert not errors,errors[:6]
    assert len(pages)>=24
    print(len(pages),'pages, noindex, headers, offline dependencies OK')
    b.close()
