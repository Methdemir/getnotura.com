import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { dart } from './vergi-dart.mjs';

const dir = 'public/vergi-hesabim/assets/rules/';
const provenance = JSON.parse(readFileSync('tax-engine/snapshot/revision.json'));
const files = readdirSync(dir).filter(name => name.endsWith('.json'));
assert.equal(files.length, provenance.rules);
const rule = year => JSON.parse(readFileSync(dir + `rules_gmsi_${year}.json`));
assert.equal(rule(2025).data.beyan_yili, 2026);
assert.equal(rule(2026).data.beyan_yili, 2027);

// CI may pass the mobile checkout for a byte-for-byte comparison to the source revision.
const mobile = process.argv[2];
if (mobile) execFileSync(process.execPath,['scripts/sync-vergi-engine.mjs',mobile,'--check'],{stdio:'inherit'});

const annual = amount => ({ kira_geliri:amount, gelir_kapsami:'bana_ait' });
const share = (amount,rate) => ({ kira_geliri:amount, gelir_kapsami:'tasinmazin_tamami',hisse_orani:rate });
const monthly = (amount, months) => ({ aylik_kira:amount, kira_ayi_sayisi:months,gelir_kapsami:'bana_ait' });
const home = (year,amount) => ({yil:year,kira_turu:'konut',istisna_uygula:true,gider_yontemi:'goturu',rental_details:[annual(amount)]});
const work = (year,amount) => ({yil:year,kira_turu:'isyeri',gider_yontemi:'goturu',rental_details:[annual(amount)]});
const real = (input,extras={}) => ({...input,gider_yontemi:'gercek',gercek_gider:'0',goturu_baslangic_yili:0,...extras});
const cases = [
  // 7 Aralık 2026, özgün beş mobil senaryo. İkinci sonuç ekranı belirleyicidir:
  // ara değerler yuvarlanmadan hesaplanan 40.000,625 TL → 40.000,63 TL.
  ['Brif 1: konut', {...home(2026,'1'),rental_details:[monthly('30000',12)]}, r=>assert.equal(r.result.total,'41840')],
  ['Brif 2: gerçek gider, iktisap, GVK 89', real(home(2025,'480000'), {
    giderler:{sigorta:'8500',onarim_bakim:'22000',vergi_resim_harc:'4500'},
    iktisap_bedeli:'3000000',iktisap_yili:2023,indirimler:{egitim:'25000',saglik:'15000'}
  }), ({result:{total,meta}})=>{
    assert.equal(total,'40000.63');
    assert.equal(meta.matrah,'239503.13');
    assert.equal(meta.indirilen_gider,'166885.42');
    assert.equal(meta.indirilen_indirimler,'26611.46');
    assert.deepEqual(meta.taksitler.map(t=>t.amount),['20000.32','20000.31']);
  }],
  ['Brif 3: iş yeri iadesi', {...work(2025,'480000'),tevkifata_tabi:true,kesilen_tevkifat:'96000'}, ({result})=>{
    assert.equal(result.total,'0');
    assert.equal(result.meta.iade_edilebilir_tevkifat,'16840');
  }],
  ['Brif 4: istisna altı',home(2026,'48000'),({result})=>{
    assert.equal(result.total,'0');
    assert.equal(result.meta.beyan_gerekli,false);
  }],
  ['Brif 5: istisna yok', {...home(2026,'1800000'),istisna_uygula:false},r=>assert.equal(r.result.total,'418000')],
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
// Expected values come from the mobile project's independent calculator fixtures.
const load = stem => JSON.parse(readFileSync(dir + 'rules_' + stem + '.json'));
const invalid = r => assert.ok(r.errors?.length && !r.result);
function scenario(tool, stem, input, expected, extras) {
  const check = typeof expected === 'function' ? expected : r => assert.equal(r.result?.total,expected,JSON.stringify(r.errors));
  cases.push([tool + ' ' + JSON.stringify(input), input, check, {tool,rules:load(stem),input,extras}]);
}
for (const [odeme_tarihi,islem,tutar,total] of [
  ['2020-07-30','brut','10000','2000'],['2020-07-31','brut','10000','1000'],
  ['2021-09-30','net','9000','1000'],['2021-10-01','stopaj','6000','6000'],
  ['2021-09-30','brut','0.05','0.01'],['2026-02-29','brut','100',invalid],
]) scenario('withholding','kira_stopaj_2026',{odeme_tarihi,islem,tutar},total);
for (const [yil,gelir_turu,matrah,total] of [
  [2025,'ucret','158000','23700'],[2025,'ucret_disi','4300001','1410000.4'],
  [2026,'ucret','400000','70500'],[2026,'ucret_disi','1000000.02','232500.01'],
]) scenario('brackets','gelir_vergisi_'+yil,{yil,gelir_turu,matrah},total);
scenario('brackets','gelir_vergisi_2026',{yil:2027,gelir_turu:'ucret',matrah:'100'},invalid);
scenario('kdv','kdv_2026',{yil:2026,tutar:'1000',yon:'haricten_dahile',oran:20},'1200');
scenario('kdv','kdv_2026',{yil:2026,tutar:'1200',yon:'dahilden_harice',oran:20},r=>assert.equal(r.result.taxBase,'1000'));
scenario('salary','ucret_2026',{yil:2026,brut:'33030',yon:'brutten_nete'},'28075.5');
scenario('salary','ucret_2026',{yil:2026,net:'28075.50',yon:'netten_brute'},r=>assert.equal(r.result.taxBase,'33030'));
scenario('mtv','mtv_2026',{yil:2026,arac_tipi:'otomobil',motor_hacmi:1800,model_yili:2021,ilk_tescil_yili:2021,tasit_degeri:'800000'},'16600');
for (const [yil, brut, net] of [[2025,'26005.50','22104.67'],[2026,'33030','28075.5']]) {
  scenario('salary','ucret_'+yil,{yil,ay:1,yon:'brutten_nete',brut},net);
  scenario('salary','ucret_'+yil,{yil,ay:1,yon:'netten_brute',net},net);
}
for (const extra of [{brut:'33029.99'},{calisma_durumu:'emekli'},{sgdp:true},{prim_gunu:12},{kismi_sureli:true},{yil:2027}])
  scenario('salary','ucret_2026',{yil:2026,yon:'brutten_nete',brut:'60000',...extra},invalid);
scenario('salary','ucret_2026',{yil:2026,yon:'netten_brute',net:'28075.49'},invalid);
const deed = {yil:2026,satis_bedeli:'1000000',emlak_vergi_degeri:'1200000',rol:'alici'};
scenario('deed','tapu_2026',deed,'48000');
scenario('deed','tapu_2026',{...deed,doner_ekle:true,doner_standart_onay:true,doner_tapu_ilce_id:1},r=>{
  assert.equal(r.result.total,'53568');
  assert.equal(r.result.meta.ownWithDoner,'29568');
},{rules_tapu_doner_2026:load('tapu_doner_2026')});
scenario('delay-fee','gecikme_zammi',{anapara:'1',vade_tarihi:'2026-01-10',odeme_tarihi:'2026-01-11'},r=>{
  assert.equal(r.result.total,'2');
  assert.equal(r.result.meta.asgari_tutar_uygulandi,true);
});
scenario('delay-fee','gecikme_zammi',{anapara:'100000',vade_tarihi:'2024-12-24',odeme_tarihi:'2026-06-24'},'175400');
scenario('delay-fee','gecikme_zammi',{anapara:'100000',vade_tarihi:'2026-11-25',odeme_tarihi:'2026-11-27'},'100230.1');
for (const [vade_tarihi,bitis_tarihi,total] of [
  ['2026-11-26','2026-12-26','10370'],['2026-11-27','2026-12-27','10320'],
  ['2024-01-30','2024-02-29','10350'],['2026-01-31','2026-02-29',invalid]
]) scenario('delay-interest','gecikme_zammi',{anapara:'10000',vade_tarihi,bitis_tarihi},total);
scenario('deferment','tecil_faizi',{tecil_turu:'genel',taksit_tutari:'36000',vade_tarihi:'2026-11-20',basvuru_tarihi:'2026-11-25',odeme_tarihi:'2026-11-28'},'36136');
const b21 = {tecil_turu:'b21_yeni',taksit_tutari:'36000',vade_tarihi:'2026-11-30',basvuru_tarihi:'2027-02-05',odeme_tarihi:'2027-02-28'};
scenario('deferment','tecil_faizi',b21,'36432');
scenario('deferment','tecil_faizi',{...b21,basvuru_tarihi:'2027-02-06'},invalid);
scenario('stamp','damga_2026',{yil:2026,istisna:'yok',kagit_turu:'kira',aylik_kira:'25000',sure_ay:12},'567');
scenario('stamp','damga_2026',{yil:2026,istisna:'yok',kagit_turu:'beyanname:kdv'},'791');
for (const [islem,tutar] of [['brut','10000'],['net_ucret','8000'],['tahsilat','8200']]) {
  scenario('smm','smm_2026',{islem,tutar,stopaj_orani:20,kdv_orani:20,kdv_tevkifat_payi:9},'8200');
}
for (let yil=2020;yil<=2026;yil++) {
  scenario('vuk','vuk_ceza_had_'+yil,{yil,date:yil+'-12-31',article:'353'},r=>{
    const rows=r.result.meta.rows;
    assert.ok(rows.length && rows.every(row=>row.article.startsWith('353')));
  });
}
scenario('vuk','vuk_ceza_had_2026',{yil:2026,date:'2026-02-29'},invalid);
// rule-case: kira-artis
const renewal={yenileme_tarihi:'2024-07-01',kira:'20000',tur:'konut'};
scenario('rent-rise','kira_artis',renewal,'25000');
scenario('rent-rise','kira_artis',{...renewal,yenileme_tarihi:'2024-07-02'},'33014');
scenario('rent-rise','kira_artis',{...renewal,tur:'isyeri'},'33014');
scenario('rent-rise','kira_artis',{...renewal,sozlesme_orani:'18',talep:'26000'},'23600');
scenario('rent-rise','kira_artis',{...renewal,yenileme_tarihi:'2026-12-01'},'26226');
scenario('rent-rise','kira_artis',{...renewal,yenileme_tarihi:'2027-01-01'},invalid);
// rule-case: deger-artis
const sale={alis_tarihi:'2026-03-02',satis_tarihi:'2026-03-23',edinim:'bedelli',alis:'2000000',satis:'2300000',gider:'50000'};
const tariff={rules_gelir_vergisi_2026:load('gelir_vergisi_2026')};
scenario('gains','deger_artis',sale,'15000',tariff);
scenario('gains','deger_artis',{...sale,diger_matrah:'190000'},'20000',tariff);
scenario('gains','deger_artis',{...sale,diger_kazanc:'110000',satis:'2140000'},'7500',tariff);
scenario('gains','deger_artis',{...sale,edinim:'ivazsiz'},'0',tariff);
scenario('gains','deger_artis',{...sale,edinim:'ticari'},invalid,tariff);
scenario('gains','deger_artis',{...sale,alis_tarihi:'2018-12-11'},'0',tariff);
scenario('gains','deger_artis',{...sale,alis_tarihi:'2023-12-19',satis_tarihi:'2025-08-11',alis:'5000000',satis:'8000000',gider:'0'},'38027.55',{rules_gelir_vergisi_2025:load('gelir_vergisi_2025')});
const requests = cases.map(([,input,,request])=>JSON.stringify(request ?? {rules:rule(input.yil),input,compare:true}));
const native = spawnSync(dart,['run','bin/native.dart'],{cwd:'tax-engine',input:requests.join('\n')+'\n',encoding:'utf8'});
assert.equal(native.status,0,native.error?.message ?? native.stderr);
const nativeResults = native.stdout.trim().split(/\r?\n/);
assert.equal(nativeResults.length,cases.length);
await import(pathToFileURL(process.env.VH_JS || 'public/vergi-hesabim/tax-engine.js'));
cases.forEach(([name,,check], i) => {
  const result = JSON.parse(globalThis.vhTaxRequest(requests[i]));
  assert.deepEqual(result, JSON.parse(nativeResults[i]), name);
  try { check(result); } catch (err) { err.message = name + ': ' + err.message; throw err; }
});
console.log(`${cases.length} Dart VM / JS senaryosu ve ${files.length} kural dosyası doğrulandı.`);
