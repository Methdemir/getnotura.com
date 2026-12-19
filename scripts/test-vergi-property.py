# Local-only browser regressions for the two property tools.
from pathlib import Path
from argparse import ArgumentParser
from playwright.sync_api import sync_playwright, expect

args=ArgumentParser()
args.add_argument('--shots',type=Path,required=True)
args.add_argument('--axe',type=Path)
opt=args.parse_args()
opt.shots.mkdir(parents=True,exist_ok=True)
base='http://127.0.0.1:4178/vergi-hesabim/hesaplayicilar/'
cases=[
 ('kira-artis-orani',dict(yenileme_tarihi='2024-07-01',kira='20.000',sozlesme_orani='18',talep='26000'),'23.600,00 TL','2.400,00 TL'),
 ('gayrimenkul-deger-artis-kazanci',dict(alis_tarihi='2023-12-19',satis_tarihi='2025-08-11',alis='5000000',satis='8000000'),'38.027,55 TL','7.650.362,24 TL')]
with sync_playwright() as pw:
 for kind in ('chromium','firefox','webkit'):
  browser=getattr(pw,kind).launch()
  page=browser.new_page(locale='tr-TR')
  page.set_default_timeout(5000)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('request',lambda req: errors.append('unexpected host') if not req.url.startswith(('http://127.0.0.1:4178/','data:','blob:')) else None)
  for slug,data,total,detail in cases:
   assert page.goto(base+slug+'/').ok
   expect(page.locator('#vh-ready')).to_be_visible()
   assert page.locator('a[href*="/kira-gelir-vergisi/"]').count()
   for key,value in data.items():
    page.locator('[name="'+key+'"]').fill(value)
   for mode in ['form','result']:
    if mode=='result':
     page.locator('#vh-submit').click()
     expect(page.locator('#vh-total')).to_have_text(total)
     expect(page.locator('#vh-receipt')).to_contain_text(detail)
    for width in (320,390,768,1440):
     page.set_viewport_size({'width':width,'height':920})
     page.evaluate('document.fonts.ready')
     assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(slug,mode,kind,width)
     if kind=='chromium' and width in (390,1440):
      page.screenshot(path=opt.shots/f'{slug}-{mode}-{width}.png',full_page=True)
    if opt.axe and kind=='chromium':
     if not page.evaluate('!!window.axe'): page.add_script_tag(path=str(opt.axe))
     faults=page.evaluate('''async()=> (await axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>v.id)''')
     assert not faults,(slug,mode,faults)
   page.locator('#vh-edit').click()
   field='yenileme_tarihi' if slug.startswith('kira') else 'satis_tarihi'
   page.locator('[name="'+field+'"]').fill('2027-01-01')
   page.locator('#vh-submit').click()
   expect(page.locator('#vh-error')).to_be_visible()
   expect(page.locator('#vh-result')).to_be_hidden()
  assert not errors,errors
  browser.close()
  print(kind,'forms, results, edit, blocked years and 4 widths passed',flush=True)
