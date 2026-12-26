// Fail closed on missing citations, duplicated search copy or pre-consent scripts.
import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import {join} from "node:path";
const read=path=>readFileSync(path,"utf8");
const root="dist/vergi-hesabim", origin="https://sarperstudios.com";
const titles=new Set(), descriptions=new Set(), cards=new Set();
const sitemap=read("dist/sitemap.xml");
const canonical=path=>origin+"/vergi-hesabim/"+path.replace(/index\.html$/,"");
const attr=(s,key)=>s.match(new RegExp('(?:name|property)="'+key+'" content="([^"]+)"'))?.[1];
const campaignPages={
  "index.html":"anasayfa",
  "hesaplayicilar/index.html":"hesaplayicilar",
  "rehberler/index.html":"rehberler",
  "hesaplama-yontemi/index.html":"hesaplama-yontemi",
  "mevzuat-guncellemeleri/index.html":"mevzuat-guncellemeleri",
  "resmi-kaynaklar/index.html":"resmi-kaynaklar",
};
const files=readdirSync(root,{recursive:true}).map(p=>p.replaceAll("\\","/")).filter(p=>p.endsWith("index.html")&&p!=="privacy/index.html");
let calculators=0, articles=0;
for(const file of files) {
  const html=read(join(root,file)),url=canonical(file);
  if(file!=="web-gizlilik/index.html") assert.doesNotMatch(html,/sarper studios/i,file);
  assert.equal(attr(html,"robots"),"index,follow",file);
  assert.equal(attr(html,"referrer"),"no-referrer",file);
  assert.equal((html.match(/<meta name="referrer"/g)??[]).length,1,file);
  assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(m=>m[1]),[url],file);
  assert.ok(sitemap.includes("<loc>"+url+"</loc>"),file);
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1],description=attr(html,"description");
  assert.ok(title&&description&&!titles.has(title)&&!descriptions.has(description),file);
  titles.add(title);descriptions.add(description);
  assert.equal(attr(html,"og:url"),url);
  const image=attr(html,"og:image");
  assert.ok(image?.startsWith(origin+"/vergi-hesabim/share/"),file);
  assert.equal(attr(html,"twitter:image"),image);
  const png=readFileSync(join("dist",new URL(image).pathname));
  assert.equal(png.readUInt32BE(16),1200);
  assert.equal(png.readUInt32BE(20),630);
  const json=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  const segments=file.split("/");
  const campaign=campaignPages[file] ?? (segments.length===3 && ["hesaplayicilar","rehberler"].includes(segments[0]) ? segments[1] : undefined);
  const banners=[...html.matchAll(/<aside class="vx-app" id="uygulama">([\s\S]*?)<\/aside>/g)];
  assert.equal(banners.length,campaign ? 1 : 0,file);
  if(campaign) {
    const href=banners[0][1].match(/<a href="([^"]+)"/)?.[1];
    assert.ok(href,file);
    const play=new URL(href.replaceAll("&amp;","&"));
    assert.equal(play.origin+play.pathname,"https://play.google.com/store/apps/details",file);
    assert.deepEqual([...play.searchParams],[["id","com.taxai.vergi_hesabi"],
      ["referrer",`utm_source=vergi-hesabim-web&utm_medium=owned&utm_campaign=${campaign}`]],file);
    assert.equal(play.hash,"",file);
  }
  const apps=json.filter(x=>x["@type"]==="SoftwareApplication");
  if(file==="index.html") {
    assert.equal(apps.length,1,file);
    assert.equal(apps[0].url,url,file);
    assert.equal(apps[0].operatingSystem,"Android",file);
    assert.equal(apps[0].downloadUrl,"https://play.google.com/store/apps/details?id=com.taxai.vergi_hesabi",file);
  } else assert.equal(apps.length,0,file);
  const styles=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(styles.length,file);
  for(const style of styles) {
    assert.match(style,/^\/_astro\/[^?]+\.css$/,file);
    assert.ok(read(join("dist",style)).includes(".vx-app"),file);
  }
  for(const [,script] of html.matchAll(/<script type="module" src="([^"]+)"><\/script>/g)) {
    assert.match(script,/^\/_astro\/[^?]+\.js$/,file);
    assert.ok(read(join("dist",script)).length>0,file);
  }
  if(file.split("/").length===3) {
    const isTool=file.startsWith("hesaplayicilar/");
    if(isTool) calculators++; else articles++;
    const schema=json.find(x=>x["@type"]===(isTool?"WebApplication":"Article"));
    assert.ok(schema?.citation?.length&&schema.citation.every(href=>html.includes(href.replaceAll("&","&amp;"))||html.includes('href="'+href+'"')),file);
    assert.equal(schema.url,url);
    assert.equal(schema.image,image);
    assert.ok(html.includes('datetime="'+schema.dateModified+'"'),file);
    assert.ok(!cards.has(image),file);
    cards.add(image);
    if(!isTool) assert.ok(html.includes("<table") && html.includes('scope="row"'),file);
  }
  assert.ok(!/data-ad-placement=|<script[^>]+src="https?:|adsbygoogle|googlesyndication|googletagmanager/i.test(html),file);
  for(const [,href,fragment] of html.matchAll(/href="(\/vergi-hesabim\/[^"#]*)#([^"]+)"/g)){
    assert.ok(read(join("dist",href,"index.html")).includes('id="'+fragment+'"'),href);
  }
}
assert.ok(articles>=7&&calculators>=15);
assert.match(read("dist/robots.txt"),/User-agent: \*\s+Allow: \//);
assert.doesNotMatch(read("dist/robots.txt"),/^Disallow:\s*\/(?:vergi-hesabim.*)?$/mi);
for(const section of read("dist/_headers").split(/\r?\n(?=\/)/)){
  if(/^\/(?:\*|vergi-hesabim.*)\s/m.test(section)) assert.doesNotMatch(section,/X-Robots-Tag:.*noindex/i);
}
console.log(calculators+" tools, "+articles+" guides, "+files.length+" indexable pages checked for metadata, links and ad isolation.");

// Verify the Play-signed app only. Never publish debug or upload certificates.
const association=JSON.parse(read("dist/.well-known/assetlinks.json"))
  .filter(x=>x.target?.package_name==="com.taxai.vergi_hesabi");
assert.equal(association.length,1);
assert.deepEqual(association[0].relation,["delegate_permission/common.handle_all_urls"]);
assert.equal(association[0].target.namespace,"android_app");
assert.deepEqual(association[0].target.sha256_cert_fingerprints,[
  "A9:AA:6C:8A:91:46:7B:9B:50:08:71:F9:0E:42:C1:03:E4:C5:EE:68:95:D2:7D:C0:4D:C3:B8:FD:BC:2C:70:FA"
]);
