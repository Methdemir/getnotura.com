import {annual,latest} from './vergi-years';
import { Invalid, tl, type Field, type Spec, type Values } from './vergi-contract';

// The form translates choices into the mobile input schema. Arithmetic and
// eligibility checks belong to the versioned Dart calculators.
type Choice = [string, string];
const select = (key: string, label: string, options: Choice[], extra: Partial<Field> = {}): Field =>
  ({ key, label, type: 'select', options: extra.initial ? options : [['', 'Seçin'], ...options], ...extra });
const money = (key: string, label: string, extra: Partial<Field> = {}): Field =>
  ({ key, label, type: 'money', ...extra });
const date = (key: string, label: string, extra: Partial<Field> = {}): Field =>
  ({ key, label, type: 'date', ...extra });
const percentages = (rates: number[]): Choice[] => rates.map(rate => [String(rate), '%' + rate]);
const trDate = (iso: string) => iso.split('-').reverse().join('.');
const vat = latest('kdv');
const receipt = latest('smm');
const paper = latest('damga');
const delay = 'rules_gecikme_zammi';
const deferment = 'rules_tecil_faizi';
const withholding = latest('kira_stopaj');
const income = annual('gelir_vergisi');

type Exemption = { kod: string; soru?: string };
type Paper = { kod: string; ad: string; matrah: string; istisnalar?: Exemption[] };
const stamp: Spec = {
  rules: [paper],
  fields(v, rules) {
    const { nispi, maktu_beyanname, ortak_istisnalar } = rules[paper].data;
    const options: Choice[] = [
      ...nispi.map((p: Paper): Choice => [p.kod, p.ad]),
      ...maktu_beyanname.map((p: Paper): Choice => ['beyanname:' + p.kod, p.ad]),
    ];
    const selected = options.find(([id]) => id === v.kagit_turu);
    const fields = [select('kagit_turu', 'Belge türü', options, {
      wide: true, hint: selected?.[1] ?? 'Sözleşme veya beyanname türünü seçin.',
    })];
    if (!selected) return fields;
    if (selected[0].startsWith('beyanname:')) {
      fields.push(select('sure_ici_duzeltme', 'Beyan süresi içinde verilen düzeltme beyannamesi mi?',
        [['hayir', 'Hayır'], ['evet', 'Evet']], { wide: true }));
      return fields;
    }
    const def = (nispi as Paper[]).find(p => p.kod === selected[0])!;
    if (def.kod === 'kira') {
      fields.push(money('aylik_kira', 'Aylık kira'), {
        key: 'sure_ay', type: 'integer', label: 'Sözleşme süresi (ay)',
        hint: 'Belirli süreli ve kirası sabit sözleşmeler için.',
      });
    } else {
      fields.push(money('tutar', 'Vergiye esas tutar', { hint: def.matrah, wide: true }));
    }
    if (def.istisnalar?.length) {
      // Show full exemption descriptions outside the native picker as well.
      const choices: Choice[] = def.istisnalar.map(({ kod, soru }) => [
        kod, soru ?? ortak_istisnalar[kod].soru,
      ]);
      const shortNames: Record<string, string> = {
        konut_gercek_kisi: 'Gerçek kişiye konut kirası',
        basit_usul_isyeri: 'Uygun iş yeri kirası',
        gercek_kisiler_ticari_olmayan: 'Ticari olmayan akit',
      };
      const short: Choice[] = choices.map(([id], index) => [
        id, (index + 1) + '. ' + (shortNames[id] ?? 'Koşul sağlanıyor'),
      ]);
      fields.push(select('istisna', 'Hangi istisna koşulu sağlanıyor?', [...short, ['yok', 'Hiçbiri']], {
        wide: true,
        hint: choices.map(([, question], index) => (index + 1) + '. ' + question + '.').join('  '),
      }));
    }
    return fields;
  },
  request(v, rules) {
    return {
      primary: paper, input: {
        ...v, yil: rules[paper].year,
        sure_ici_duzeltme: v.sure_ici_duzeltme === 'evet',
      },
    };
  },
  totalLabel: 'Damga vergisi',
  details({ meta }) {
    const rows: Choice[] = [['Belge', meta.kagit_adi]];
    if (meta.tablo) rows.push(['Dayanak', meta.tablo]);
    if (meta.ust_sinir_uygulandi) rows.push(['Üst sınır', tl(meta.ust_sinir)]);
    return rows;
  },
};

const payments = Array.from({ length: 72 }, (_, i): Choice => [String(i + 1), (i + 1) + ' taksit']);
function count(v: Values) {
  const n = Number(v.taksit_sayisi || '1');
  if (!Number.isInteger(n) || n < 1 || n > payments.length) {
    throw new Invalid('taksit_sayisi', '1 ile 72 arasında taksit seçin.');
  }
  return n;
}

const plan: Spec = {
  rules: [deferment],
  fields(v) {
    const fields = [
      select('tecil_turu', 'Onaylı planın kapsamı', [
        ['genel', 'Genel tecil (6183/48)'],
        ['b21_yeni', 'Seri B/21 · Yeni başvuru'],
        ['b21_gecis', 'Seri B/21 · Mevcut plan'],
      ], {
        wide: true, hint: v.tecil_turu === 'b21_gecis'
          ? '3 Aralık 2026’da yürürlükte olan ve geçişe uygun planlar için.'
          : 'Yalnızca kurumun kabul ettiği kapsamı seçin. Bu hesap başvuru uygunluğunu belirlemez.',
      }),
      date('vade_tarihi', 'Borcun normal vadesi'),
      date('basvuru_tarihi', 'İlk tecil başvuru tarihi'),
      select('taksit_sayisi', 'Taksit sayısı', payments, {
        wide: true, initial: '1', hint: 'Aynı borca ait onaylı taksitleri faiz hariç girin.',
      }),
    ];
    const n = count(v);
    for (let i = 0; i < n; i++) {
      const prefix = n === 1 ? '' : 'taksitler.' + i + '.';
      const label = n === 1 ? 'Taksit' : (i + 1) + '. taksit';
      // Retain the first payment when switching between a single row and a plan.
      const prior = n === 1 ? 'taksitler.0.' : '';
      const previous = (key: string): Partial<Field> => {
        const value = i === 0 && v[prior + key];
        return value ? { initial: value } : {};
      };
      fields.push(
        money(prefix + 'taksit_tutari', label + ' anaparası', previous('taksit_tutari')),
        date(prefix + 'odeme_tarihi', label + ' ödeme tarihi', previous('odeme_tarihi')),
      );
    }
    return fields;
  },
  request(v) {
    const n = count(v);
    const { tecil_turu, vade_tarihi, basvuru_tarihi } = v;
    const rows = n === 1
      ? { taksit_tutari: v.taksit_tutari, odeme_tarihi: v.odeme_tarihi }
      : { taksitler: Array.from({ length: n }, (_, i) => ({
          taksit_tutari: v['taksitler.' + i + '.taksit_tutari'],
          odeme_tarihi: v['taksitler.' + i + '.odeme_tarihi'],
        })) };
    return { primary: deferment, input: { tecil_turu, vade_tarihi, basvuru_tarihi, ...rows } };
  },
  totalLabel: 'Tahmini toplam ödeme',
};

function delaySpec(interest: boolean): Spec {
  const end = interest ? 'bitis_tarihi' : 'odeme_tarihi';
  return {
    rules: [delay],
    fields: (_, rules) => [
      money('anapara', interest ? 'Vergi aslı' : 'Borç tutarı (anapara)', { wide: true }),
      date('vade_tarihi', interest ? 'Verginin normal vadesi' : 'Son ödeme tarihi (vade)', {
        hint: 'İlk desteklenen tarih ' + trDate(rules[delay].data.donemler[0].baslangic),
      }),
      date(end, interest ? 'Faizin bitiş tarihi' : 'Ödeme tarihi', {
        hint: interest
          ? 'Dava yoksa son tarhiyatın tahakkuk tarihini, davada ödenmemiş kısım için kararın tebliğ tarihini, kanun yolundan vazgeçtiyseniz dilekçe tarihini girin.'
          : 'Vade gününden sonraki ödeme tarihini girin.',
      }),
    ],
    request(v, rules) {
      // Do not extrapolate a future year's delay rates from an open-ended row.
      // The final complete month in January starts in December.
      const coveredJanuary = interest && v[end]?.startsWith((rules[delay].year+1)+'-01-') &&
        Number(v.vade_tarihi?.slice(0,4)) <= rules[delay].year;
      if (!coveredJanuary && Number(v[end]?.split('-')[0]) > rules[delay].year) {
        throw new Invalid(end, rules[delay].year + ' sonrasına ait oranlar henüz doğrulanmadı.');
      }
      return { primary: delay, input: v };
    },
    totalLabel: interest ? 'Vergi aslı ve gecikme faizi' : 'Anapara ve gecikme zammı',
    details: ({ meta, taxBase }) => [
      [interest ? 'Vergi aslı' : 'Anapara', tl(taxBase)],
      [interest ? 'Hesaba katılan süre' : 'Gecikme süresi',
        interest ? meta.tam_ay + ' tam ay' : meta.gun_sayisi + ' gün'],
    ],
  };
}

export const standard: Record<string, Spec> = {
  withholding: {
    rules: [withholding],
    fields: (_, rules) => {
      const periods = rules[withholding].data.donemler;
      return [
        date('odeme_tarihi', 'Nakden veya hesaben ödeme tarihi', {
          wide: true, hint: trDate(periods[0].baslangic) + ' – ' + trDate(periods[periods.length - 1].bitis),
        }),
        select('islem', 'Bildiğiniz tutar', [
          ['brut', 'Brüt kira'], ['net', 'Net kira'], ['stopaj', 'Stopaj tutarı'],
        ]),
        money('tutar', 'Tutar'),
      ];
    },
    request: v => ({ primary: withholding, input: v }),
    totalLabel: 'Kira stopajı',
    details: ({ meta }) => [['Ödeme tarihi', trDate(meta.odeme_tarihi)]],
  },
  brackets: {
    rules: income,
    fields: (_, rules) => [
      select('yil', 'Gelir yılı', income.map(stem => [String(rules[stem].year), String(rules[stem].year)]),
        { initial: String(rules[income[0]!].year) }),
      select('gelir_turu', 'Gelir türü', [['ucret', 'Ücret'], ['ucret_disi', 'Ücret dışı']]),
      money('matrah', 'Yıllık vergi matrahı', { wide: true, hint: 'Brüt hasılat yerine vergiye tabi matrahı girin.' }),
    ],
    request(v, rules) {
      const primary = income.find(key => String(rules[key].year) === v.yil);
      if (!primary) throw new Invalid('yil', 'Desteklenen bir gelir yılı seçin.');
      return { primary, input: { ...v, yil: rules[primary].year } };
    },
    totalLabel: 'Tarifeye göre gelir vergisi',
    details: ({ year, meta }) => [['Tarife', year + (meta.gelir_turu === 'ucret' ? ' · Ücret' : ' · Ücret dışı')]],
  },
  kdv: {
    rules: [vat],
    fields(v, rules) {
      const fields = [
        select('yon', 'Hesaplama yönü', [
          ['haricten_dahile', 'KDV ekle'], ['dahilden_harice', 'KDV ayır'], ['kdvden_matraha', 'KDV tutarından matrah bul'],
        ], { initial: 'haricten_dahile', wide: true }),
        money('tutar', v.yon === 'kdvden_matraha' ? 'Yalnız KDV tutarı'
          : v.yon === 'dahilden_harice' ? 'KDV dahil tutar' : 'KDV hariç tutar'),
        select('oran', 'KDV oranı', [
          ...percentages(rules[vat].data.gecerli_oranlar).reverse(), ['ozel', 'Özel oran'],
        ], { hint: 'Oranı faturanızdan doğrulayın.' }),
      ];
      if (v.oran === 'ozel') fields.push({
        key: 'ozel_oran', type: 'decimal', label: 'Özel KDV oranı (%)', placeholder: 'Örn. 7,5',
      });
      return fields;
    },
    request(v, rules) {
      const rate = v.oran === 'ozel' ? { ozel_oran: v.ozel_oran } : { oran: v.oran };
      return { primary: vat, input: { yon: v.yon, tutar: v.tutar, yil: rules[vat].year, ...rate } };
    },
    totalLabel: r => r.meta.yon === 'haricttenDahile' ? 'KDV dahil tutar' : 'KDV hariç tutar',
    totalValue: r => tl(r.meta.yon === 'haricttenDahile' ? r.total : r.taxBase),
  },
  'delay-fee': delaySpec(false),
  'delay-interest': delaySpec(true),
  deferment: plan,
  stamp,
  smm: {
    rules: [receipt],
    fields(v, rules) {
      const data = rules[receipt].data;
      const fields = [
        select('islem', 'Bildiğiniz tutar', [
          ['brut', 'Brüt ücret'], ['net_ucret', 'Net ücret (KDV hariç)'], ['tahsilat', 'Net tahsilat'],
        ]),
        money('tutar', 'Tutar'),
        select('stopaj_orani', 'Gelir vergisi stopajı', percentages(data.gelir_stopaj_oranlari)),
        select('kdv_orani', 'KDV oranı', percentages(data.kdv_oranlari)),
      ];
      if (v.kdv_orani && v.kdv_orani !== '0') fields.push(
        select('kdv_tevkifat_payi', 'KDV tevkifat payı', Array.from({ length: 11 },
          (_, i) => [String(i), i ? i + '/10' : 'Tevkifat yok'])),
      );
      return fields;
    },
    request: v => ({ primary: receipt, input: { ...v, kdv_tevkifat_payi: v.kdv_orani === '0' ? 0 : v.kdv_tevkifat_payi } }),
    totalLabel: 'Net tahsilat',
    details: (_, v) => [
      ['Stopaj', '%' + v.stopaj_orani], ['KDV', '%' + v.kdv_orani],
      ['KDV tevkifatı', v.kdv_tevkifat_payi && v.kdv_tevkifat_payi !== '0' ? v.kdv_tevkifat_payi + '/10' : 'Yok'],
    ],
  },
};
