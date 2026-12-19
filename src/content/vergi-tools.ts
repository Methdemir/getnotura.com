import {annual} from "../scripts/vergi-years";
export const vhHome = "/vergi-hesabim/";
export const vhCatalog = vhHome + "hesaplayicilar/";
export const vhSources = vhHome + "resmi-kaynaklar/";
export const vhGuides = vhHome + "rehberler/";
export const vhPolicy = vhHome + "web-gizlilik/";


export const icons = {
  apartment: 0xf567, receipt: 0xf00e1, payments: 0xf0058, car: 0xf6b3,
  home: 0xf7f6, calendarBusy: 0xf71a, chart: 0xf01cc, store: 0xf3ef,
  document: 0xefae, invoice: 0xf2f0, percent: 0xf035e, calendar: 0xf051f,
  checklist: 0xf045, search: 0xf013d, menu: 0xf8b6, sun: 0xf162,
  moon: 0xef9f, lock: 0xe3b1, add: 0xf537, remove: 0xe1bb, bank: 0xee32,
  compare: 0xf65d, close: 0xf647, info: 0xe33d, check: 0xe15a,
};
export type IconName = keyof typeof icons;

export const categories = ["Gelir ve kira", "Alım ve satış", "Faiz ve süre", "Beyan ve belgeler"] as const;
export const sources = {
  tbk:{name:"Türk Borçlar Kanunu · 344 ve geçici 1–2",href:"https://mevzuat.adalet.gov.tr/mevzuat/103273?query=Madde+344"},
  tufe:{name:"TÜİK · Tüketici fiyat endeksi",href:"https://veriportali.tuik.gov.tr/tr/press/58299"},
  ufe:{name:"TÜİK · Yurt içi üretici fiyat endeksi",href:"https://veriportali.tuik.gov.tr/tr/press/58036"},
  satisRehberi:{name:"GİB · Gayrimenkullerin elden çıkarılması, 2026 (PDF)",href:"https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=DUYURU%2FUNIVERSAL%2F2026%2F2026_gayrimenkullerin_elden_cikarilmasi.pdf"},
  kazanc:{name:"GİB · Diğer kazanç ve iratlar",href:"https://gib.gov.tr/vergi-konulari/1_bireysel/7_diger_kazanc_ve_iratlar/7"},
  sureler:{name:"GİB · Beyan ve ödeme süreleri (PDF)",href:"https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2FBeyannameVermeveOdemeSureleri.pdf"},
  kiraRehberi:{name:"GİB · Kira geliri rehberi, 2026 baskısı (PDF)",href:"https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Ffileadmin%2Fbeyannamerehberi%2F2026%2F2026_Kira_Geliri.pdf"},
  karma:{name:"GİB · Konut ve iş yerinin birlikte beyanı",href:"https://gib.gov.tr/vergi-konulari/1/9_kira_geliri/9/59/237"},
  yurtDisi:{name:"GİB · Yurt dışında yaşayanlar için İngilizce rehber (PDF)",href:"https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=DUYURU%2FUNIVERSAL%2F2026%2F2026_theguidebooktaxpayers.pdf"},
  kasko: { name: "TSB · Kasko değer arşivi", href: "https://www.tsb.org.tr/tr/kasko-arsiv-listesi" },
  kesinti: { name: "Gelir vergisi kesintileri (2009/14592)", href: "https://gib.gov.tr/mevzuat/kanun/433/bkk/1232" },
  gelirTarifesi: { name: "Gelir vergisi tarifeleri (2025 ve 2026)", href: "https://gib.gov.tr/mevzuat/kanun/433/madde/6937" },
  kdvYasa: { name: "KDV oran yetkisi (3065/28)", href: "https://gib.gov.tr/mevzuat/kanun/436" },
  kdvPdf: { name: "Güncel KDV oranları listesi (PDF)", href: "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fkdv-oranlari.pdf" },
  vukTeblig: { name: "VUK Genel Tebliği 588 (2026)", href: "https://gib.gov.tr/mevzuat/kanun/434/teblig/11851" },
  vukPdf: { name: "VUK tarihsel maktu ceza cetvelleri (PDF)", href: "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fvergi-cezalari.pdf" },
  tecilGenel: { name: "Tahsilat Genel Tebliği Seri C/10 (27 Kasım 2026)", href: "https://gib.gov.tr/mevzuat/kanun/442/teblig/11922" },
  tecilOzel: { name: "Tahsilat Genel Tebliği Seri B/21 (3 Aralık 2026)", href: "https://gib.gov.tr/mevzuat/kanun/442/teblig/11923" },
  vukKanun: { name: "Gecikme faizi (VUK 112)", href: "https://gib.gov.tr/mevzuat/kanun/434" },
  tahsilat: { name: "Gecikme zammı (6183/51)", href: "https://gib.gov.tr/mevzuat/kanun/442" },
  stopajOrnek: { name: "2020–2021 kira stopajı örneği", href: "https://gib.gov.tr/mevzuat/kanun/433/ozelge/37716" },
  damgaTeblig: { name: "71 Seri No.lu Damga Vergisi Genel Tebliği (2026)", href: "https://gib.gov.tr/mevzuat/kanun/438/teblig/11858" },
  damgaYasa: { name: "488 sayılı Damga Vergisi Kanunu", href: "https://gib.gov.tr/mevzuat/kanun/438" },
  ucret: { name: "Ücret geliri vergilendirmesi", href: "https://gib.gov.tr/vergi-konulari/1_bireysel/11_ucret_geliri/11" },
  sgk: { name: "Prime esas kazanç alt ve üst sınırları", href: "https://www.sgk.gov.tr/Content/Post/2e0c9e1a-2cfe-4456-af10-49d3de0c58ba/Prime-Esas-Kazanc-Miktarlari-2026-01-14-10-35-39" },
  mtvTeblig: { name: "58 Seri No.lu MTV Genel Tebliği (2026 tarifeleri)", href: "https://gib.gov.tr/mevzuat/kanun/441/teblig/11860" },
  tapuYasa: { name: "Tapu harcı (492 sayılı Harçlar Kanunu)", href: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=492&MevzuatTur=1&MevzuatTertip=5" },
  tkgm: { name: "Tapu döner sermaye ücretleri", href: "https://tkgm.gov.tr/doner-sermaye-isletme-mudurlugu/mevzuat/fiyat-listesi-yoresel-katsayilar" },

  kira: { name: "GİB · Kira Geliri", href: "https://gib.gov.tr/vergi-konulari/1_bireysel/9_kira_geliri/9" },
  beyan: { name: "GİB · Hazır Beyan Sistemi", href: "https://intvrg.gib.gov.tr/hazirbeyan/" },
  gvk: { name: "193 sayılı Gelir Vergisi Kanunu", href: "https://gib.gov.tr/mevzuat/kanun/433" },
  tarife2025: { name: "GİB · 2025 Gelir Vergisi Tarifesi", href: "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fgelir-vergisi-tarifeleri%2Fgelir-vergisi-tarifesi-2025.pdf" },
  tarife: { name: "GİB · 2026 Gelir Vergisi Tarifesi", href: "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fgelir-vergisi-tarifeleri%2Fgelir-vergisi-tarifesi-2026.pdf" },
  damga: { name: "GİB · 2026 Beyanname Damga Vergileri", href: "https://cdn.gib.gov.tr/api/gibportal-file/file/getFileResources?objectKey=arsiv%2Fyardim-kaynaklar%2Fyararli-bilgiler%2Fvergi-beyannamelerinde-uygulanan-damga-vergisi-tutarlari.pdf" },
};
export const guides = [
  { id: "kira-beyani", title: "Kira gelirini ne zaman beyan etmeliyim?" },
  { id: "gider-yontemleri", title: "Götürü gider mi, gerçek gider mi?" },
  { id: "hisseli-kira", title: "Hisseli taşınmazda kira geliri nasıl girilir?" },
];
interface Tool {
  id: string;
  slug: string;
  title: string;
  description: string;
  aliases: string;
  category: typeof categories[number];
  icon: IconName;
  color: string;
  priority: number;
  years: readonly number[];
  active: boolean;
  sources?: readonly (keyof typeof sources)[];
  guides?: readonly string[];
}

// Priority drives both the home grid and the catalog. Only registered implementations get routes.
export const tools: Tool[] = [
  {id:"gmsi",slug:"kira-gelir-vergisi",title:"Kira gelir vergisi (GMSİ)",description:"Yıllık kira geliri, gider karşılaştırması ve taksitler",aliases:"kira beyannamesi konut iş yeri gayrimenkul sermaye iradı gmsi",category:categories[0],icon:"apartment",color:"#0E9AA7",priority:1,years:annual('gmsi').map(key=>Number(key.slice(-4))).reverse(),active:true,sources:["kira","gvk","beyan","tarife2025","tarife","damga"],guides:guides.map(g=>g.id)},
  {id:"kdv",sources:["kdvYasa", "kdvPdf"],slug:"kdv",title:"KDV hesaplama",description:"Fiyata KDV ekleyin veya fiyattan çıkarın",aliases:"katma değer vergisi kdv dahil hariç",category:categories[1],icon:"receipt",color:"#7C4DDB",priority:2,years:annual("kdv").map(key=>Number(key.slice(-4))),active:true},
  {id:"salary",sources:["ucret", "sgk", "gelirTarifesi"],slug:"maas",title:"Maaş (brüt – net)",description:"Brüt ve net maaş hesabı",aliases:"ücret bordro maaş brut net",category:categories[0],icon:"payments",color:"#12A150",priority:3,years:annual("ucret").map(key=>Number(key.slice(-4))),active:true},
  {id:"mtv",sources:["mtvTeblig", "kasko"],slug:"mtv",title:"MTV hesaplama",description:"Motorlu taşıtların yıllık vergisi",aliases:"araç otomobil taşıt bandrol",category:categories[1],icon:"car",color:"#E0457B",priority:4,years:annual("mtv").map(key=>Number(key.slice(-4))),active:true},
  {id:"deed",sources:["tapuYasa", "tkgm"],slug:"tapu-harci",title:"Tapu harcı",description:"Alım ve satımda tapu harcı",aliases:"ev alım satım gayrimenkul",category:categories[1],icon:"home",color:"#2B6FE0",priority:5,years:annual("tapu").map(key=>Number(key.slice(-4))),active:true},
  {id:"delay-fee",sources:["tahsilat"],slug:"gecikme-zammi",title:"Gecikme zammı",description:"Geç ödenen vergi borcu",aliases:"gecikmiş ödeme 6183",category:categories[2],icon:"calendarBusy",color:"#E08A00",priority:6,years:[],active:true},
  {id:"brackets",sources:["gelirTarifesi", "tarife2025", "tarife"],slug:"gelir-vergisi-tarifesi",title:"Gelir vergisi tarifesi",description:"Yıllık matraha göre vergi dilimleri",aliases:"vergi dilimi tarife matrah",category:categories[0],icon:"chart",color:"#0C805B",priority:7,years:annual("gelir_vergisi").map(key=>Number(key.slice(-4))),active:true},
  {id:"withholding",sources:["kesinti", "stopajOrnek"],slug:"kira-stopaji",title:"Kira stopajı",description:"İş yeri kirasında kesinti",aliases:"tevkifat brüt net işyeri stopaj",category:categories[0],icon:"store",color:"#087980",priority:8,years:annual("kira_stopaj").map(key=>Number(key.slice(-4))),active:true},
  {id:"stamp",sources:["damgaYasa", "damgaTeblig", "damga"],slug:"damga-vergisi",title:"Damga vergisi",description:"Sözleşme ve beyanname tutarları",aliases:"sözleşme damga kağıt",category:categories[3],icon:"document",color:"#946900",priority:9,years:annual("damga").map(key=>Number(key.slice(-4))),active:true},
  {id:"smm",sources:["gvk", "kesinti", "kdvPdf"],slug:"serbest-meslek-makbuzu",title:"Serbest meslek makbuzu",description:"Ücret, stopaj, KDV ve tahsilat",aliases:"smm e-smm makbuz bağımsız",category:categories[3],icon:"invoice",color:"#5B629F",priority:10,years:annual("smm").map(key=>Number(key.slice(-4))),active:true},
  {id:"delay-interest",sources:["vukKanun", "tahsilat"],slug:"gecikme-faizi",title:"Gecikme faizi",description:"Sonradan tarh edilen vergi",aliases:"vuk 112 geç faiz",category:categories[2],icon:"percent",color:"#AC5300",priority:11,years:[],active:true},
  {id:"deferment",sources:["tecilGenel", "tecilOzel", "tahsilat"],slug:"tecil-faizi",title:"Tecil faizi",description:"Onaylı taksit ve tecil faizi",aliases:"seri b 21 erteleme taksit",category:categories[2],icon:"calendar",color:"#88602C",priority:12,years:[],active:true},
  {id:"rent-rise",sources:["tbk","tufe"],slug:"kira-artis-orani",title:"Kira artış oranı",description:"Konut ve çatılı iş yerinde yeni kira, tavan ve teklif farkı",aliases:"tüfe zam oranı kira artışı ev sahibi kiracı kontrat yenileme",category:categories[0],icon:"home",color:"#007F89",priority:4.1,years:[2019,2020,2021,2022,2023,2024,2025,2026],active:true},
  {id:"gains",sources:["kazanc","satisRehberi","gvk","ufe","gelirTarifesi","beyan"],slug:"gayrimenkul-deger-artis-kazanci",title:"Gayrimenkul değer artış kazancı",description:"Satışta beş yıl, Yİ-ÜFE, istisna ve ilave vergi",aliases:"ev satışı konut arsa alım satım kazanç vergisi daire tapu mülk",category:categories[1],icon:"chart",color:"#7756AD",priority:5.1,years:[2020,2021,2022,2023,2024,2025,2026],active:true},
  {id:"vuk",sources:["vukTeblig", "vukPdf", "vukKanun"],slug:"vuk-ceza-ve-hadleri",title:"VUK ceza ve hadleri",description:"Maddeye göre yıllık parasal sınırlar",aliases:"213 vergi usul kanunu had ceza",category:categories[3],icon:"checklist",color:"#8A5933",priority:13,years:annual("vuk_ceza_had").map(key=>Number(key.slice(-4))),active:true},
].sort((a,b)=>a.priority-b.priority) as Tool[];

export const toolPath = (tool: Tool) => vhCatalog + tool.slug + "/";
export const activeTools = tools.filter(tool => tool.active);
export const gmsi = activeTools.find(tool => tool.id === "gmsi")!;
export const vhNewPaths = [vhCatalog, vhGuides, vhSources, vhPolicy, vhHome + "hesaplama-yontemi/", vhHome + "mevzuat-guncellemeleri/", ...activeTools.map(toolPath)];
