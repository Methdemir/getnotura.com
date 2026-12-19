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
const files=readdirSync(root,{recursive:true}).map(p=>p.replaceAll("\\","/")).filter(p=>p.endsWith("index.html")&&p!=="privacy/index.html");
let calculators=0, articles=0;
for(const file of files) {
  const html=read(join(root,file)),url=canonical(file);
  if(file!=="web-gizlilik/index.html") assert.doesNotMatch(html,/sarper studios/i,file);
  assert.equal(attr(html,"robots"),"index,follow",file);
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
assert.ok(articles>=5&&calculators>=13);
assert.match(read("dist/robots.txt"),/User-agent: \*\s+Allow: \//);
assert.doesNotMatch(read("dist/robots.txt"),/^Disallow:\s*\/(?:vergi-hesabim.*)?$/mi);
for(const section of read("dist/_headers").split(/\r?\n(?=\/)/)){
  if(/^\/(?:\*|vergi-hesabim.*)\s/m.test(section)) assert.doesNotMatch(section,/X-Robots-Tag:.*noindex/i);
}
console.log(calculators+" tools, "+articles+" GMSI articles, "+files.length+" indexable pages checked for metadata, links and ad isolation.");
