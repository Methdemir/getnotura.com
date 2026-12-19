// Independent public bundle checks. Amounts are literal expectations or exact
// integer identities, not recomputed via the Dart implementation under test.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import '../public/vergi-hesabim/tax-engine.js';

const covered = new Set();
let count = 0;
function run(tool, stem, input, expected, extras) {
  const rules = JSON.parse(readFileSync(new URL(
    '../public/vergi-hesabim/assets/rules/rules_' + stem + '.json', import.meta.url)));
  const {result, errors} = JSON.parse(globalThis.vhTaxRequest(JSON.stringify({tool,input,rules,extras})));
  const name = tool + ' #' + (++count);
  if (expected === null) {
    assert.ok(errors?.length && !result, name + ' must fail closed');
  } else {
    assert.ok(result && !errors, name + ' ' + JSON.stringify(errors));
    covered.add(tool);
    if (typeof expected === 'function') expected(result);
    else assert.equal(result.total, expected, name);
  }
}
const rent = (year, amount, other={}) => ({
  yil:year,kira_turu:'konut',istisna_uygula:true,gider_yontemi:'goturu',
  rental_details:[{gelir_kapsami:'bana_ait',kira_geliri:amount}],...other
});
for (const [withheld, due, refund] of [
  ['79162.29','0.01','0'],['79162.30','0','0'],['79162.31','0','0.01'],['96002','0','16839.7']
]) {
  run('gmsi','gmsi_2025',rent(2025,'480010',{
    kira_turu:'isyeri',tevkifata_tabi:true,kesilen_tevkifat:withheld
  }),r=>{
    assert.equal(r.meta.hesaplanan_gv,'79162.3');
    assert.equal(r.meta.iade_edilebilir_tevkifat,refund);
    assert.equal(r.total,due);
  });
}
for (const [amount,required] of [['58000',false],['58000.01',true]]) {
  run('gmsi','gmsi_2026',rent(2026,amount),r=>{
    assert.equal(r.meta.beyan_gerekli,required);
    assert.equal(r.meta.beyanname_damga_vergisi,undefined);
  });
}
for (const [amount,required] of [['22000',false],['22000.01',true]]) {
  run('gmsi','gmsi_2026',rent(2026,amount,{kira_turu:'isyeri',tevkifata_tabi:false}),
    r=>assert.equal(r.meta.beyan_gerekli,required));
}
run('gmsi','gmsi_2026',rent(2027,'240000'),null);
run('gmsi','gmsi_2026',rent(2026,'240000',{dar_mukellef:true}),null);
run('gmsi','gmsi_2026',rent(2026,'240000',{baska_beyana_tabi_gelir:true}),null);
run('gmsi','gmsi_2026',rent(2026,'240000',{toplam_brut_gelir:'1500000'}),'23205');
run('gmsi','gmsi_2026',rent(2026,'240000',{toplam_brut_gelir:'1500000.01'}),'31300');
for(const [date,expected] of [['2021-09-30','1500'],['2021-10-01','3000'],['2027-01-01',null]]) {
  run('withholding','kira_stopaj_2026',{islem:'brut',tutar:'15000',odeme_tarihi:date},expected);
}
for(const [base,expected] of [
  ['190000','28500'],['190000.05','28500.01'],['400000','70500'],
  ['1000000','232500'],['5300000','1737500'],['5300000.05','1737500.02']
]) run('brackets','gelir_vergisi_2026',{yil:2026,gelir_turu:'ucret_disi',matrah:base},expected);
run('brackets','gelir_vergisi_2026',{yil:2026,gelir_turu:'ucret',matrah:'1500000'},'367500');
for (const rate of [1,10,20]) {
  run('kdv','kdv_2026',{yil:2026,yon:'haricten_dahile',oran:rate,tutar:'200'},String(200+2*rate));
  run('kdv','kdv_2026',{yil:2026,yon:'dahilden_harice',oran:rate,tutar:String(200+2*rate)},
    r=>assert.equal(r.taxBase,'200'));
}
// rule-case: ucret-2026-floor
for(const extra of [{brut:'33029.99'},{calisma_durumu:'sgdp'},{prim_gunu:15},{kismi_sureli:true}]) {
  run('salary','ucret_2026',{yil:2026,ay:1,yon:'brutten_nete',brut:'33030',...extra},null);
}
for(const ay of [1,7,12]) {
  run('salary','ucret_2026',{yil:2026,ay,yon:'brutten_nete',ayni_is_maas:true,brut:'33030'},'28075.5');
}
for(const [year,value,total] of [[2018,'40000','2238'],[2026,'309100','5750']]) {
  run('mtv','mtv_2026',{yil:2026,arac_tipi:'otomobil',motor_hacmi:1300,
    model_yili:year,ilk_tescil_yili:year,tasit_degeri:value},total);
}
run('deed','tapu_2026',{yil:2026,satis_bedeli:'2400000',emlak_vergi_degeri:'2500000'},'100000');
run('stamp','damga_2026',{yil:2026,kagit_turu:'beyanname:yillik_gelir'},'1189.5');
run('stamp','damga_2026',{yil:2026,kagit_turu:'kira',aylik_kira:'20000',sure_ay:6,istisna:'yok'},'226.8');
run('smm','smm_2026',{islem:'brut',tutar:'25000',stopaj_orani:20,kdv_orani:20,kdv_tevkifat_payi:5},'22500');
run('vuk','vuk_ceza_had_2026',{yil:2026,date:'2026-01-01',article:'232'},
  r=>assert.equal(r.meta.rows.find(row=>row.id==='232:fatura')?.amount,'12000'));
run('vuk','vuk_ceza_had_2026',{yil:2026,date:'2027-01-01'},null);
for(const [date,expected] of [['2027-01-26','10690'],['2027-02-26',null]]) {
  run('delay-interest','gecikme_zammi',{anapara:'10000',vade_tarihi:'2026-11-26',bitis_tarihi:date},expected);
}
for(const [due,paid,total] of [
  ['2026-02-29','2026-03-11',null],['2026-12-20','2027-01-20','10320'],
  ['2026-12-20','2027-01-21',null],['2026-12-31','2027-01-31',null]
]) run('delay-fee','gecikme_zammi',{anapara:'10000',vade_tarihi:due,odeme_tarihi:paid},total);
const plan={tecil_turu:'genel',taksit_tutari:'36000',vade_tarihi:'2026-11-30',basvuru_tarihi:'2026-12-03'};
run('deferment','tecil_faizi',{...plan,odeme_tarihi:'2026-12-04'},'36058');
run('deferment','tecil_faizi',{...plan,odeme_tarihi:'2027-02-28'},null);
run('deferment','tecil_faizi',{...plan,tecil_turu:'b21_yeni',basvuru_tarihi:'2027-02-05',odeme_tarihi:'2027-02-28'},'36432');
const load=stem=>JSON.parse(readFileSync(new URL('../public/vergi-hesabim/assets/rules/rules_'+stem+'.json',import.meta.url)));
// rule-case: kira-artis
const renewal={yenileme_tarihi:'2024-07-01',kira:'20000',tur:'konut'};
run('rent-rise','kira_artis',renewal,'25000');
run('rent-rise','kira_artis',{...renewal,yenileme_tarihi:'2024-07-02'},'33014');
run('rent-rise','kira_artis',{...renewal,tur:'isyeri'},'33014');
run('rent-rise','kira_artis',{...renewal,sozlesme_orani:'18',talep:'26000'},'23600');
run('rent-rise','kira_artis',{...renewal,yenileme_tarihi:'2026-12-01'},'26226');
run('rent-rise','kira_artis',{...renewal,yenileme_tarihi:'2027-01-01'},null);
// rule-case: deger-artis
const sale={alis_tarihi:'2026-03-02',satis_tarihi:'2026-03-23',edinim:'bedelli',alis:'2000000',satis:'2300000',gider:'50000'};
const tariff={rules_gelir_vergisi_2026:load('gelir_vergisi_2026')};
run('gains','deger_artis',sale,'15000',tariff);
run('gains','deger_artis',{...sale,diger_matrah:'190000'},'20000',tariff);
run('gains','deger_artis',{...sale,diger_kazanc:'110000',satis:'2140000'},'7500',tariff);
run('gains','deger_artis',{...sale,edinim:'ivazsiz'},'0',tariff);
run('gains','deger_artis',{...sale,edinim:'ticari'},null,tariff);
run('gains','deger_artis',{...sale,alis_tarihi:'2018-12-11'},'0',tariff);
run('gains','deger_artis',{...sale,alis_tarihi:'2023-12-19',satis_tarihi:'2025-08-11',alis:'5000000',satis:'8000000',gider:'0'},'38027.55',{rules_gelir_vergisi_2025:load('gelir_vergisi_2025')});
assert.equal(covered.size,15);
console.log(count+' independent cases, '+covered.size+' calculators OK');
