import { Invalid, tl, type Field, type Rules, type Spec, type Result } from './vergi-contract';

type Pair = [string, string];
const pick = (key: string, label: string, options: Pair[], extra: Partial<Field> = {}): Field => ({
  key,
  label,
  type: 'select',
  initial: options[0]?.[0] ?? '',
  options,
  ...extra,
});
const options = (items: string[]): Pair[] => items.map((x) => [x, x]);
const yesNo: Pair[] = [
  ['0', 'Hayır'],
  ['1', 'Evet'],
];
const choose: Pair = ['', 'Seçin'];
import {annual,latest} from './vergi-years';
const yearsOf = (stems: string[]) => stems.map((s) => s.slice(-4));
const months = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
const salaryRules = annual('ucret');
const salary: Spec = {
  rules: salaryRules,
  fields(v, rules) {
    const status = pick('calisma_durumu','Bordro kapsamı',[
      ['standart','Standart 4/a · tam ay'],['sgdp','SGDP · emekli çalışan'],
      ['kismi','Kısmi süreli veya eksik gün'],['diger','Diğer statüler']
    ],{wide:true,hint:!v.calisma_durumu || v.calisma_durumu==='standart'
      ?'Ücret dışı ödeme ve ek kesinti içermeyen tam aylık bordrolar için.'
      :'Bu bordro türü kapsam dışında. SGDP için prim oranları, eksik gün için prim gün sayısı ve kazanç sınırları farklıdır.'});
    if(v.calisma_durumu && v.calisma_durumu!=='standart') return [status];
    const floor=rules['rules_ucret_'+(v.yil || yearsOf(salaryRules)[0])].data.asgari_ucret_brut;
    const reverse = v.yon === 'netten_brute';
    const fields: Field[] = [
      status,
      pick('yon', 'Hesap yönü', [
        ['brutten_nete', 'Brütten nete'],
        ['netten_brute', 'Netten brüte'],
      ]),
      {
        key: reverse ? 'net' : 'brut',
        label: reverse ? 'Aylık net maaş' : 'Aylık brüt ücret',
        hint: reverse?'Net alt sınır, ay ve bordro koşullarına göre hesaplanır.':'Tam ay için en az '+tl(floor)+'.',
        type: 'money',
      },
      pick('yil', 'Bordro yılı', options(yearsOf(salaryRules))),
      pick(
        'ay',
        'Ay',
        months.map((m, i) => [String(i + 1), m]),
        { initial: String(new Date().getMonth() + 1) },
      ),
    ];
    if (Number(v.ay || new Date().getMonth() + 1) > 1) {
      fields.push(
        pick(
          'birikim',
          'Önceki ayların vergi matrahı',
          [
            ['estimate', 'Bilmiyorum, sıfır kabul et'],
            ['known', 'Bordromdaki tutarı gireceğim'],
            ['same', 'Ocaktan beri aynı iş ve brüt ücret'],
          ],
          {
            wide: true,
            hint:
              !v.birikim || v.birikim === 'estimate'
                ? 'Önceki matrah bilinmediğinde sonuç tahminidir.'
                : 'Bordro tutarını veya aynı işteki sabit brüt ücreti esas alın.',
          },
        ),
      );
      if (v.birikim === 'known')
        fields.push({
          key: 'onceki_kumulatif_matrah',
          label: 'Önceki kümülatif gelir vergisi matrahı',
          type: 'money',
          wide: true,
        });
    }
    fields.push(
      pick(
        'engellilik_derecesi',
        'Engellilik indirimi',
        [
          ['0', 'Yok'],
          ['1', '1. derece'],
          ['2', '2. derece'],
          ['3', '3. derece'],
        ],
        { group: 'Bordro ayrıntıları' },
      ),
      pick(
        'isveren_sirasi',
        'İşveren',
        [
          ['1', 'Tek veya en yüksek ücret'],
          ['2', 'Diğer işveren'],
        ],
        { hint: 'Asgari ücret istisnası yalnız en yüksek ücrete uygulanır.' },
      ),
      pick('isveren_maliyeti', 'İşveren maliyeti de gösterilsin mi?', yesNo),
    );
    if (v.isveren_maliyeti === '1')
      fields.push(
        pick('isveren_indirim_puani', 'SGK işveren indirim puanı', [
          ['auto', 'Yılın varsayılanı'],
          ...options(['0', '1', '2', '3', '4', '5']),
        ]),
      );
    return fields;
  },
  request(v) {
    const input: Record<string, unknown> = {
      calisma_durumu:v.calisma_durumu,
      yil: Number(v.yil),
      ay: Number(v.ay),
      yon: v.yon,
      engellilik_derecesi: Number(v.engellilik_derecesi),
      isveren_sirasi: Number(v.isveren_sirasi),
      isveren_maliyeti: v.isveren_maliyeti === '1',
      ...(v.yon === 'netten_brute' ? { net: v.net } : { brut: v.brut }),
    };
    if (Number(v.ay) > 1) {
      if (v.birikim === 'known') input.onceki_kumulatif_matrah = v.onceki_kumulatif_matrah;
      else if (v.birikim === 'same') input.ayni_is_maas = true;
      else Object.assign(input, { onceki_kumulatif_matrah: '0', tahmini: true });
    }
    if (input.isveren_maliyeti && v.isveren_indirim_puani && v.isveren_indirim_puani !== 'auto')
      input.isveren_indirim_puani = +v.isveren_indirim_puani;
    return { primary: 'rules_ucret_' + v.yil, input };
  },
  totalLabel: ({ meta: m }) =>
    (m.estimated ? 'Tahmini ' : '') + (m.yon === 'nettenBrute' ? 'Brüt ücret' : 'Net maaş'),
  totalValue: (r) => tl(r.meta.yon === 'nettenBrute' ? r.taxBase : r.total),
  details({ meta: m, year }) {
    const rows: Pair[] = [['Bordro', months[m.ay - 1] + ' ' + year]];
    if (m.cumulative_assumption) rows.push(['Birikimli hesap', m.cumulative_assumption]);
    rows.push(
      ['SGK matrahı' + (m.sgk_tavani_asildi ? ' (tavan)' : ''), tl(m.sgk_matrah)],
      ['Gelir vergisi matrahı', tl(m.gv_matrah)],
      ['Yeni kümülatif matrah', tl(m.kumulatif_matrah)],
      ['Gelir vergisi istisnası', tl(m.uygulanan_gv_istisnasi)],
      ['Damga vergisi istisnası', tl(m.uygulanan_damga_istisnasi)],
    );
    if (m.include_employer)
      rows.push(
        ['İşveren SGK primi (' + m.isveren_indirim_puani + ' puan indirim)', tl(m.sgk_isveren)],
        ['İşveren işsizlik primi', tl(m.issizlik_isveren)],
        ['Toplam işveren maliyeti', tl(m.toplam_maliyet)],
      );
    return rows;
  },
};

type Office = { id: number; il: string; ilce: string };
const deedRules = [latest('tapu'), latest('tapu_doner')] as const;
const deed: Spec = {
  rules: [...deedRules],
  fields(v, rules) {
    const fields: Field[] = [
      { key: 'satis_bedeli', label: 'Satış bedeli', type: 'money' },
      {
        key: 'emlak_vergi_degeri',
        label: 'Emlak vergi değeri',
        type: 'money',
        optional: true,
        hint: 'Satış bedelinden yüksekse bu değeri girin.',
      },
      pick('rol', 'Payını görmek istediğiniz taraf', [
        ['all', 'Her iki taraf'],
        ['alici', 'Alıcı'],
        ['satici', 'Satıcı'],
      ]),
      pick('doner_ekle', 'Döner sermaye tahmini eklensin mi?', yesNo),
    ];
    if (v.doner_ekle === '1') {
      const offices: Office[] = rules[deedRules[1]].data.ilceler;
      const provinces = [...new Set(offices.map((o) => o.il))].sort((a, b) => a.localeCompare(b, 'tr'));
      fields.push(
        pick('il', 'İl', [choose, ...options(provinces)], { group: 'Tapu müdürlüğü' }),
        pick('doner_tapu_ilce_id', 'İlçe / müdürlük', [
          choose,
          ...offices
            .filter((o) => o.il === v.il)
            .sort((a, b) => a.ilce.localeCompare(b.ilce, 'tr'))
            .map((o): Pair => [String(o.id), o.ilce]),
        ]),
        pick(
          'doner_standart_onay',
          'Standart satış koşulları sağlanıyor mu?',
          [choose, ['1', 'Evet, koşulları sağlıyorum'], ['0', 'Hayır']],
          {
            wide: true,
            hint: 'Tek taşınmaz, bağlı olduğu müdürlükte satılacak. İpotek kurulmayacak ve yabancı taraf yok.',
          },
        ),
      );
    }
    return fields;
  },
  request(v, rules) {
    const input: Record<string, unknown> = { yil: rules[deedRules[0]].year, satis_bedeli: v.satis_bedeli };
    if (v.rol !== 'all') input.rol = v.rol;
    if (v.emlak_vergi_degeri) input.emlak_vergi_degeri = v.emlak_vergi_degeri;
    if (v.doner_ekle === '1') {
      if (v.doner_standart_onay !== '1')
        throw new Invalid(
          'doner_standart_onay',
          'Standart satış dışındaki işlemler için döner sermaye tahminini kapatın.',
        );
      if (
        !rules[deedRules[1]].data.ilceler.some(
          (o: Office) => o.il === v.il && o.id === Number(v.doner_tapu_ilce_id),
        )
      )
        throw new Invalid('doner_tapu_ilce_id', 'İşlemi yapacak tapu müdürlüğünü seçin.');
      Object.assign(input, {
        doner_ekle: true,
        doner_tapu_ilce_id: Number(v.doner_tapu_ilce_id),
        doner_standart_onay: true,
      });
    }
    return { primary: deedRules[0], input };
  },
  totalLabel: ({ meta: m }) =>
    m.rol
      ? m.rol === 'alici'
        ? 'Alıcı harcı'
        : 'Satıcı harcı'
      : m.doner_tahmini
        ? 'Tahmini işlem toplamı'
        : 'İki tarafın toplam harcı',
  totalValue: (r) => tl(r.meta.rol ? r.lines[r.meta.rol === 'alici' ? 0 : 1]!.amount : r.total),
  details({ meta: m, taxBase, total }) {
    const rows: Pair[] = [['Harca esas değer', tl(taxBase)]];
    if (m.rol || m.doner_tahmini) rows.push(['İki tarafın toplam harcı', tl(m.harc_toplam ?? total)]);
    if (m.doner_tahmini) {
      if (m.ownWithDoner) rows.push(['Döner sermayeyi siz öderseniz', tl(m.ownWithDoner)]);
      if (m.rol) rows.push(['Tahmini işlem toplamı', tl(total)]);
      rows.push([
        'Döner sermaye',
        'KDV dahil tahmini bedel işlem başına bir kez ödenir. Ödeyecek tarafı alıcı ve satıcı belirler.',
      ]);
    }
    return rows;
  },
};

const vehicleTypes: Pair[] = [
  ['otomobil', 'Otomobil / arazi taşıtı'],
  ['elektrikli_otomobil', 'Elektrikli otomobil'],
  ['motosiklet', 'Motosiklet'],
  ['minibus', 'Minibüs'],
  ['panelvan_karavan', 'Panelvan / motorlu karavan'],
  ['otobus', 'Otobüs ve benzerleri'],
  ['yuk_tasiti', 'Kamyonet / kamyon / çekici'],
  ['hava_tasiti', 'Uçak / helikopter'],
];
// Select representatives from the same bands the mobile form offers.
// Only the Dart engine computes tax or applies exclusions.
function bands(rows: Rules[], min = 'alt', max = 'ust'): Pair[] {
  const result = new Map<string, string>();
  for (const row of rows) {
    const low = row[min],
      high = row[max];
    result.set(
      String(high ?? low),
      high == null ? low + ' ve üzeri' : low <= 1 ? high + ' ve altı' : low + ' – ' + high,
    );
  }
  return [choose, ...result];
}
const mtvStem = latest('mtv');
const mtv: Spec = {
  rules: [mtvStem],
  fields(v, rules) {
    const { year, data: d } = rules[mtvStem];
    const type = v.arac_tipi || 'otomobil';
    const car = type === 'otomobil' || type === 'elektrikli_otomobil';
    const ev = type === 'elektrikli_otomobil';
    const years = Array.from({ length: 31 }, (_, i): Pair => [
      String(year - i),
      String(year - i) + (i === 30 ? ' ve öncesi' : ''),
    ]);
    const fields: Field[] = [
      pick('arac_tipi', 'Taşıt türü', vehicleTypes),
      pick('model_yili', 'Model yılı', [choose, ...years]),
    ];
    if (car || type === 'motosiklet') {
      const min = ev ? 'kw_min' : 'cc_min',
        max = ev ? 'kw_max' : 'cc_max';
      const rows: Rules[] = d[type];
      fields.push(pick('motor_hacmi', ev ? 'Motor gücü (kW)' : 'Motor hacmi (cm³)', bands(rows, min, max)));
      if (car) {
        const byYear = d.deger_esikleri_tescil_yili;
        fields.push(
          pick('ilk_tescil_yili', 'İlk tescil yılı', [
            choose,
            ...options(Object.keys(byYear).sort().reverse()),
            ['2017', '2017 ve öncesi'],
          ]),
        );
        if (v.ilk_tescil_yili === '2017') {
          fields.push({
            key: 'kasko_degeri',
            label: 'Kasko değeri',
            optional: true,
            type: 'money',
            wide: true,
            hint: 'Kasko sınırı kontrolü için girin. İndirim otomatik uygulanmaz, vergi dairesine başvuru gerekir.',
          });
        } else if (v.ilk_tescil_yili && v.motor_hacmi) {
          const row = rows.find((r) => String(r[max] ?? r[min]) === v.motor_hacmi);
          if (row) {
            const band = row[min] + (row[max] == null ? '+' : '-' + row[max]);
            const limits: number[] = byYear[v.ilk_tescil_yili]?.[type]?.[band] ?? [];
            const brackets: Pair[] = [choose];
            let last = 0;
            for (const limit of limits) {
              brackets.push([
                String(limit),
                last
                  ? last.toLocaleString('tr-TR') + ' üzeri – ' + limit.toLocaleString('tr-TR') + ' TL'
                  : limit.toLocaleString('tr-TR') + ' TL ve altı',
              ]);
              last = limit;
            }
            if (last) brackets.push([String(last + 1), last.toLocaleString('tr-TR') + ' TL üzeri']);
            fields.push(
              pick('tasit_degeri', 'İlk satıştaki taşıt değeri', brackets, {
                wide: true,
                hint: last
                  ? 'İkinci el taşıtlarda da sıfır satış faturasındaki KDV hariç değeri kullanın.'
                  : 'Bu tescil yılına ait değer dilimi bulunamadı.',
              }),
            );
          }
        }
      }
    } else if (type === 'hava_tasiti') {
      fields.push(pick('thk_istisna', 'Türkkuşu / Türk Hava Kurumuna mı ait?', yesNo));
      if (v.thk_istisna !== '1')
        fields.push(
          pick('zirai_ilaclama', 'Zirai ilaçlama için tescilli uçak mı?', yesNo),
          pick('azami_kalkis_agirligi', 'Azami kalkış ağırlığı (kg)', bands(d.tarife_iv.hava_tasiti)),
        );
    } else {
      const table = d.tarife_ii;
      fields.push(pick('sadece_elektrikli', 'Yalnız elektrik motorlu mu?', yesNo));
      if (type === 'panelvan_karavan' && v.sadece_elektrikli === '1') {
        const kw = table.elektrikli_panelvan_esigi_kw;
        fields.push(
          pick('motor_gucu_kw', 'Motor gücü (kW)', [
            choose,
            [String(kw), kw + ' ve altı'],
            [String(kw + 1), kw + ' üzeri'],
          ]),
        );
      } else if (type === 'panelvan_karavan')
        fields.push(pick('motor_hacmi', 'Motor hacmi (cm³)', bands(table[type])));
      else if (type === 'otobus')
        fields.push(pick('oturma_yeri', 'Oturma yeri (sürücü dahil)', bands(table[type])));
      else if (type === 'yuk_tasiti')
        fields.push(pick('azami_toplam_agirlik', 'Azami toplam ağırlık (kg)', bands(table[type])));
    }
    return fields;
  },
  request(v, rules) {
    const input: Record<string, unknown> = { yil: rules[mtvStem].year, arac_tipi: v.arac_tipi };
    for (const k of [
      'ilk_tescil_yili',
      'model_yili',
      'motor_hacmi',
      'motor_gucu_kw',
      'oturma_yeri',
      'azami_toplam_agirlik',
      'azami_kalkis_agirligi',
    ])
      if (v[k]) input[k] = +v[k];
    for (const k of ['thk_istisna', 'zirai_ilaclama', 'sadece_elektrikli']) if (v[k]) input[k] = v[k] === '1';
    for (const k of ['tasit_degeri', 'kasko_degeri']) if (v[k]) input[k] = v[k];
    return { primary: mtvStem, input };
  },
  totalLabel: 'Yıllık MTV',
  hideLines: true,
  details({ meta: m, year, lines }, v, rules) {
    // Include the exact registration-year band selected in the form.
    const rows: Pair[] = lines.map(line => [line.label, tl(line.amount)]);
    if (v.tasit_degeri) {
      for (const f of mtv.fields(v, rules)) {
        if (!['arac_tipi','motor_hacmi','ilk_tescil_yili','tasit_degeri'].includes(f.key)) continue;
        const label = f.options?.find(([value]) => value === v[f.key])?.[1];
        if (label) rows.push([f.label,label]);
      }
    } else if (lines[0]?.note) rows.push(['Taşıt',lines[0].note]);
    rows.push(
      ['Vergi yılı', String(year)],
      ['Tarife', m.tarife + (m.tarife_satiri ? ' · ' + m.tarife_satiri + '. satır' : '')],
      ['Yaş dilimi', m.yas_dilimi + ' yaş'],
    );
    if (m.kasko_siniri_uygulandi) rows.push(['Kasko indirimi', 'Vergi dairesine başvuru gerekir.']);
    return rows;
  },
};

const vukRules = annual('vuk_ceza_had');
const vukStem = (year: string) => 'rules_vuk_ceza_had_' + year;
const localDate = (date: string) => date.split('-').reverse().join('.');
function periodField(rule: Rules, key: string, label: string): Field[] {
  if (!rule.data.degisiklikler?.length) return [];
  const dates: string[] = [rule.data.yururluk, ...rule.data.degisiklikler.map((d: Rules) => d.baslangic)];
  return [
    pick(
      key,
      label,
      dates.reverse().map((d) => {
        const p = table(rule, d).meta.period;
        return [d, localDate(p.from) + ' – ' + localDate(p.through)];
      }),
    ),
  ];
}
type VukRow = { id: string; article: string; label: string; amountLabel: string };
// Cache only public VUK tables. User filters and amounts are never cached.
const tables = new WeakMap<Rules, Map<string, Result>>();
function table(rule: Rules, date: string): Result {
  const periods = tables.get(rule) ?? new Map<string, Result>();
  const cached = periods.get(date);
  if (cached) return cached;
  if (!window.vhTaxRequest) throw new Error('Cetvel motoru yüklenemedi.');
  const { result } = JSON.parse(
    window.vhTaxRequest(
      JSON.stringify({
        tool: 'vuk',
        rules: rule,
        input: { yil: rule.year, date: date || rule.data.yururluk },
        extras: {},
      }),
    ),
  );
  if (!result) throw new Error('Seçilen dönem için VUK cetveli bulunamadı.');
  periods.set(date, result);
  tables.set(rule, periods);
  return result;
}
function periodInfo({ meta: { period: p } }: Result) {
  return [
    p.source,
    localDate(p.from) + ' – ' + (p.through ? localDate(p.through) : 'yıl sonu'),
    p.gazette ? 'RG ' + p.gazette + ' (' + localDate(p.publishedDate) + ')' : '',
  ]
    .filter(Boolean)
    .join(' · ');
}
const vuk: Spec = {
  rules: vukRules,
  fields(v, rules) {
    const years = yearsOf(vukRules);
    const year = v.yil || years[0]!,
      rule = rules[vukStem(year)];
    const period = periodField(rule, 'date', 'Dönem');
    const date =
      period[0]?.options?.find(([d]) => d === v.date)?.[0] ?? period[0]?.initial ?? rule.data.yururluk;
    const { meta } = table(rule, date);
    const fields: Field[] = [
      pick('yil', 'Cetvel yılı', options(years)),
      ...period,
      pick('article', 'Kanun maddesi', [['all', 'Bütün maddeler'], ...options(meta.articles)]),
      {
        key: 'search',
        label: 'Madde veya konu ara',
        type: 'text',
        optional: true,
        placeholder: 'Örn. fatura',
        wide: true,
      },
      pick('compare', 'Karşılaştırma yılı', [
        ['none', 'Karşılaştırma yok'],
        ...options(years.filter((y) => y !== year)),
      ]),
    ];
    if (v.compare && v.compare !== year && v.compare !== 'none')
      fields.push(...periodField(rules[vukStem(v.compare)], 'compareDate', 'Karşılaştırılan dönem'));
    return fields;
  },
  request(v, rules) {
    const primary = vukStem(v.yil!);
    return {
      primary,
      input: {
        yil: Number(v.yil),
        date: v.date || rules[primary].data.yururluk,
        search: v.search || '',
        article: v.article === 'all' ? '' : v.article,
      },
    };
  },
  totalLabel: 'VUK cetvelinde eşleşen kayıt',
  totalValue: (r) => String(r.meta.rows.length),
  details(r, v, rules) {
    const rows: Pair[] = [['Dönem ve dayanak', periodInfo(r)]];
    if (!r.meta.rows.length)
      return [...rows, ['Kayıt bulunamadı', 'Başka bir konu arayın veya madde filtresini kaldırın.'] as Pair];
    const compare = v.compare !== 'none' && v.compare;
    const values = new Map<string, string>();
    if (compare) {
      const other = table(rules[vukStem(compare)], v.compareDate ?? '');
      rows.push(['Karşılaştırma', periodInfo(other)]);
      for (const row of other.meta.rows as VukRow[]) values.set(row.id, row.amountLabel);
    }
    for (const row of r.meta.rows as VukRow[]) {
      const value = compare
        ? v.yil + ' · ' + row.amountLabel + ' / ' + v.compare + ' · ' + (values.get(row.id) ?? 'Eşleşme yok')
        : row.amountLabel;
      rows.push(['Md. ' + row.article + ' · ' + row.label, value]);
    }
    return rows;
  },
};

export const complex: Record<string, Spec> = { salary, deed, mtv, vuk };
