# Run against a local production build. Never send test events to Analytics.
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit,unquote
origin='https://sarperstudios.com'
path='/vergi-hesabim/hesaplayicilar/kira-artis-orani/'
with sync_playwright() as pw:
 b=pw.chromium.launch()
 page=b.new_page()
 requests=[]
 def handle(route):
  req=route.request
  url=urlsplit(req.url)
  if url.hostname=='sarperstudios.com':
   file=Path('dist')/url.path.lstrip('/')
   if file.is_dir():file=file/'index.html'
   route.fulfill(path=file)
  elif url.hostname=='www.googletagmanager.com' and url.path=='/gtag/js':
   requests.append('script')
   assert not req.headers.get('referer')
   resp=route.fetch()
   print('tag response',resp.status,len(resp.body()))
   route.fulfill(response=resp)
  else:
   requests.append(unquote(req.url+' '+(req.post_data or '')))
   route.fulfill(status=204,headers={'Access-Control-Allow-Origin':'*'})
 page.on('pageerror',lambda e:print(str(e)[:120]))
 page.on('console',lambda e:print(e.text[:140]) if e.type=='error' else None)
 page.route('**/*',handle)
 page.goto(origin+path+'?x=private_marker#private_marker')
 page.locator('[name=kira]').fill('78912345')
 assert not requests
 def choose(value):
  page.locator('#vh-choice').click()
  page.locator('#vh-'+value).click()
 choose('deny')
 assert not requests
 choose('allow')
 page.wait_for_timeout(300)
 assert not requests
 page.goto(origin+path)
 page.locator('[name=kira]').fill('78912345')
 for _ in range(23):
  page.wait_for_timeout(200)
  if any('page_view' in q for q in requests):break
 assert all('78912345' not in q and 'private_marker' not in q for q in requests)
 print('tag and collect requests',[(urlsplit(q).hostname,'page_view' in q,origin+path in q) for q in requests])
 page.wait_for_timeout(1500)
 views=[q for q in requests if 'en=page_view' in q]
 assert len(views)==1 and origin+path in views[0], 'Expected exactly one canonical pageview'
 assert not any('78912345' in q or 'private_marker' in q for q in requests)
 choose('deny')
 assert not page.context.cookies()
 page.wait_for_timeout(500)
 assert not page.locator('iframe').count()
 assert not any('78912345' in q or 'private_marker' in q for q in requests)
 requests.clear()
 page.reload()
 assert not requests
 print('No requests before consent, no input or URL parameters, withdrawal OK')
 b.close()
