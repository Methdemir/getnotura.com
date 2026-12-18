import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dart = process.env.VH_DART || (process.platform === 'win32' && process.env.FLUTTER_ROOT
  ? join(process.env.FLUTTER_ROOT, 'bin/cache/dart-sdk/bin/dart.exe') : 'dart');
const dir = 'public/vergi-hesabim/assets/rules/';
const sourceDir = 'tax-engine/lib/snapshot/';
const provenance = JSON.parse(readFileSync('tax-engine/snapshot/revision.json'));
const files = readdirSync(dir).filter(name => name.endsWith('.json'));
assert.equal(files.length, provenance.rules);
const rule = year => JSON.parse(readFileSync(dir + `rules_gmsi_${year}.json`));
assert.equal(rule(2025).data.beyan_yili, 2026);
assert.equal(rule(2026).data.beyan_yili, 2027);

// CI may pass the mobile checkout for a byte-for-byte comparison to the source revision.
const mobile = process.argv[2];
if (mobile) {
  function check(path, local, adjust = value => value) {
    const data = execFileSync('git', ['-C',mobile,'show',provenance.revision + ':' + path], { encoding:'utf8' });
    assert.equal(readFileSync(local,'utf8').replaceAll('\r\n','\n'), adjust(data), path);
  }
  for (const file of files) check('assets/rules/' + file, dir + file);
  for (const file of readdirSync(sourceDir, { recursive:true }).filter(file=>file.endsWith('.dart'))) {
    const path = file.replaceAll('\\','/');
    check('lib/' + path, sourceDir + path, data => path === 'core/core.dart'
      ? data.replace(/^export 'rules\/rules_loader\.dart';\r?\n/m,'') : data);
  }
}

const annual = amount => ({ kira_geliri:amount, gelir_kapsami:'bana_ait' });
const share = (amount,rate) => ({ kira_geliri:amount, gelir_kapsami:'tasinmazin_tamami',hisse_orani:rate });
const monthly = (amount, months) => ({ aylik_kira:amount, kira_ayi_sayisi:months,gelir_kapsami:'bana_ait' });
const home = (year,amount) => ({yil:year,kira_turu:'konut',istisna_uygula:true,gider_yontemi:'goturu',rental_details:[annual(amount)]});
const work = (year,amount) => ({yil:year,kira_turu:'isyeri',gider_yontemi:'goturu',rental_details:[annual(amount)]});
const real = (input,extras={}) => ({...input,gider_yontemi:'gercek',gercek_gider:'0',goturu_baslangic_yili:0,...extras});
const cases = [
  ['2026 GİB tarifesiyle konut örneği', {...home(2026,'1'),rental_details:[monthly('20000',12)]}, r=>assert.equal(r.result.total,'23205')],
  ['2025 istisna sınırı eşit', home(2025,'47000'), r=>assert.equal(r.result.meta.beyan_gerekli,false)],
  ['2026 istisna sınırı + kuruş', home(2026,'58000.01'),r=>assert.equal(r.result.meta.beyan_gerekli,true)],
  ['2025 damga ayrı', home(2025,'200000'),r=>assert.equal(r.result.meta.beyanname_damga_vergisi,'1189.50')],
  ['2027 damga açık bırakılır', home(2026,'240000'),r=>assert.equal(r.result.meta.beyanname_damga_vergisi,undefined)],
  ['2026 iki hisseli taşınmaz', {...home(2026,'1'),rental_details:[share('200000','33.33'),monthly('11500.52',9)]},r=>assert.equal(r.annual,'170164.68')],
  ['20 taşınmaz', {...home(2026,'1'),rental_details:Array.from({length:20},()=>annual('21500.01'))},r=>assert.equal(r.annual,'430000.2')],
  ['21 taşınmaz engellenir', {...home(2026,'1'),rental_details:Array.from({length:21},()=>annual('10000'))},r=>assert.ok(r.errors)],
  ['Boş ay engellenir', {...home(2026,'1'),rental_details:[monthly('1000',0)]},r=>assert.equal(r.errors[0].field,'property-0')],
  ['Gelir sınırına eşit', {...home(2026,'106000'),toplam_brut_gelir:'1500000'},r=>assert.equal(r.result.meta.uygulanan_istisna,'58000')],
  ['Gelir sınırı + kuruş', {...home(2026,'106000'),toplam_brut_gelir:'1500000.01'},r=>assert.equal(r.result.meta.uygulanan_istisna,'0')],
  ['Kesintisiz iş yeri eşik', work(2026,'22000'),r=>assert.equal(r.result.meta.beyan_gerekli,false)],
  ['Kesintisiz iş yeri eşik + kuruş', work(2026,'22000.01'),r=>assert.equal(r.result.meta.beyan_gerekli,true)],
  ['Stopajlı iş yeri eşik', {...work(2026,'400000'),tevkifata_tabi:true,kesilen_tevkifat:'80000'},r=>assert.equal(r.result.meta.beyan_gerekli,false)],
  ['Stopaj iadesi', {...work(2026,'450000'),tevkifata_tabi:true,kesilen_tevkifat:'90000'},r=>assert.equal(r.result.meta.iade_edilebilir_tevkifat,'23000')],
  ['Fazla stopaj reddi', {...work(2026,'450000'),tevkifata_tabi:true,kesilen_tevkifat:'90002'},r=>assert.equal(r.errors[0].field,'kesilen_tevkifat')],
  ['Yakın dönem götürü, gerçek gider reddi', real(home(2026,'240000'),{goturu_baslangic_yili:2025}),r=>assert.ok(r.errors)],
  ['Yakın dönem götürü, kıyas yok', {...home(2026,'240000'),gercek_gider:'42000',goturu_baslangic_yili:2025},r=>assert.equal(r.comparison,undefined)],
  ['Oranlı belgeli gider ve kıyas', real(home(2026,'240000'),{giderler:{sigorta:'60000'}}),r=>{
    assert.equal(r.result.meta.indirilen_gider,'45500');
    assert.equal(r.comparison.advantageous,'gercek');
    assert.equal(r.comparison.saving,'2730');
  }],
  ['Götürü seçildiğinde gerçek ile kıyas', {...home(2026,'240000'),gercek_gider:'60000',goturu_baslangic_yili:2024},r=>assert.equal(r.comparison.saving,'2730')],
  ['Çoklu taşınmazda iktisap gelir sınırı', real({...home(2026,'1'),rental_details:[annual('240000'),annual('120000')]},{iktisap_bedeli:'3000000',iktisap_yili:2022,iktisap_kira_geliri:'120000'}),r=>assert.equal(r.result.meta.iktisap_indirimi,'120000')],
  ['İktisap beş yıllık süre dışında', real(home(2026,'240000'),{iktisap_bedeli:'3000000',iktisap_yili:2021}),r=>assert.equal(r.result.meta.iktisap_indirimi,'0')],
  ['GVK 89 ve geçmiş zarar', {...home(2026,'240000'),indirimler:{egitim:'999999',saglik:'1000'},gecmis_kira_zarari:'2000',zarar_yili:2021},r=>{
    assert.equal(r.result.meta.indirilen_gecmis_zarar,'2000');
    assert.equal(r.result.meta.indirilen_indirimler,'15470');
  }],
  ['Altı yıllık geçmiş kayıp reddi', {...home(2026,'240000'),gecmis_kira_zarari:'2000',zarar_yili:2020},r=>assert.equal(r.errors[0].field,'zarar_yili')],
  ['Emsal kira', {...home(2026,'180000'),emsal_kira_bedeli:'240000'},r=>assert.equal(r.result.total,'23205')],
  // 2025 ikinci dilim: 23.700 + (286.503,125 − 47.000 − 158.000) × %20 = 40.000,625.
  ['Kuruş yarım sınırı 40.000,63', real({...home(2025,'1'),rental_details:[share('573006.25','50')]}),r=>{
    assert.equal(r.result.total,'40000.63');
    assert.deepEqual(r.result.meta.taksitler.map(i=>i.amount),['20000.32','20000.31']);
  }],
  ['Kuruş yarım sınırının altı 40.000,62', real({...home(2025,'1'),rental_details:[share('573006.24','50')]}),r=>assert.equal(r.result.total,'40000.62')],
  ['Kapsam dışı gelir reddi', {...home(2026,'96000'),baska_beyana_tabi_gelir:true},r=>assert.ok(r.errors)],
];
const requests = cases.map(([,input])=>JSON.stringify({rules:rule(input.yil),input,compare:true}));
const native = spawnSync(dart,['run','bin/native.dart'],{cwd:'tax-engine',input:requests.join('\n')+'\n',encoding:'utf8'});
assert.equal(native.status,0,native.error?.message ?? native.stderr);
const nativeResults = native.stdout.trim().split(/\r?\n/);
assert.equal(nativeResults.length,cases.length);
await import('../public/vergi-hesabim/tax-engine.js');
cases.forEach(([name,,check], i) => {
  const result = JSON.parse(globalThis.vhTaxRequest(requests[i]));
  assert.deepEqual(result, JSON.parse(nativeResults[i]), name);
  try { check(result); } catch (err) { err.message = name + ': ' + err.message; throw err; }
});
console.log(`${cases.length} Dart VM / JS senaryosu ve ${files.length} kural dosyası doğrulandı.`);
