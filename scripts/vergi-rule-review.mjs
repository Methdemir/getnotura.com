import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync,readdirSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {resolve} from "node:path";

const policy=JSON.parse(readFileSync(new URL("../tax-engine/rule-review.json",import.meta.url)));
const digest=raw=>createHash("sha256").update(raw.replaceAll("\r\n","\n")).digest("hex");
function calendar(s) {
  return typeof s==="string" && /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
}

export function checkRule(stem,raw,record=policy.changes[stem]) {
  const {type,year,version,data}=JSON.parse(raw);
  const hash=digest(raw);
  if(policy.baseline[stem]===hash && record==null) return;
  const fail=msg=>stem+" · "+msg;
  assert.ok(record && record.sha256===hash,fail("İncelemesi olmayan yeni veya değişen kural. SHA-256 "+hash));
  assert.equal(record.version,version,fail("Sürüm uyuşmuyor"));
  assert.equal(record.year,year,fail("Yıl uyuşmuyor"));
  assert.ok(Number.isInteger(year) && typeof version==="string" && version && data && Object.keys(data).length,fail("İçerik eksik"));
  assert.ok(stem==="rules_"+type+"_"+year || (["tecil_faizi","gecikme_zammi","kira_artis","deger_artis"].includes(type) && stem==="rules_"+type),fail("Tür veya yıl yanlış"));
  assert.ok(record.decision==="approved" && record.reference?.trim() && record.summary?.trim(),fail("Karar, resmî belge numarası ve değişiklik özeti gerekli"));
  const source=new URL(record.source);
  assert.ok(source.protocol==="https:" && source.hostname.endsWith(".gov.tr") && !source.username && !source.password,fail("Resmî kaynak gerekli"));
  assert.ok(calendar(record.effective) && calendar(record.published) && calendar(record.checked) &&
    record.published<=record.checked && record.checked<=new Date().toISOString().slice(0,10),fail("Belge ve kontrol tarihleri geçersiz"));
  assert.ok(record.tests?.length && record.tests.every(t=>/^[-\w]+$/.test(t)&&readFileSync("scripts/test-vergi-audit.mjs","utf8").replaceAll("\r\n","\n").includes("// rule-case: "+t+"\n")),fail("Bağımsız sınır testi bulunamadı"));
  return record;
}

if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const folder="public/vergi-hesabim/assets/rules/";
  const names=readdirSync(folder).filter(n=>n.endsWith(".json")).sort();
  const expected=[...new Set([...Object.keys(policy.baseline),...Object.keys(policy.changes)])].sort();
  assert.deepEqual(names.map(n=>n.slice(0,-5)),expected,"Onay dizini ile kural dosyaları farklı");
  for(const n of names) checkRule(n.slice(0,-5),readFileSync(folder+n,"utf8"));
  const raw=readFileSync(folder+"rules_ucret_2026.json","utf8");
  assert.throws(()=>checkRule("rules_ucret_2027",raw,null),/İncelemesi/);
  assert.throws(()=>checkRule("rules_ucret_2026",raw+" ",null),/İncelemesi/);
  const altered=raw+" ";
  const example={...JSON.parse(raw),sha256:digest(altered),reference:"test",summary:"test",decision:"approved",
    checked:"2026-01-14",published:"2026-01-14",effective:"2026-01-01",source:"https://www.sgk.gov.tr/",tests:["ucret-2026-floor"]};
  checkRule("rules_ucret_2026",altered,example);
  for(const bad of [{year:2027},{source:"https://example.com/"},{published:"2026-02-30"},{tests:[]},{decision:"pending"}]){
    assert.throws(()=>checkRule("rules_ucret_2026",altered,{...example,...bad}));
  }
  console.log(names.length+" reviewed rule files; missing and altered rule checks passed.");
}
