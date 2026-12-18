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
  {id:"gmsi",slug:"kira-gelir-vergisi",title:"Kira gelir vergisi (GMSİ)",description:"Yıllık kira geliri, gider karşılaştırması ve taksitler",aliases:"kira beyannamesi konut iş yeri gayrimenkul sermaye iradı gmsi",category:categories[0],icon:"apartment",color:"#0E9AA7",priority:1,years:[2025,2026],active:true,sources:["kira","gvk","beyan","tarife2025","tarife","damga"],guides:guides.map(g=>g.id)},
  {id:"kdv",slug:"kdv",title:"KDV hesaplama",description:"Fiyata KDV ekleyin veya fiyattan çıkarın",aliases:"katma değer vergisi kdv dahil hariç",category:categories[1],icon:"receipt",color:"#7C4DDB",priority:2,years:[],active:false},
  {id:"salary",slug:"maas",title:"Maaş (brüt – net)",description:"Brüt ve net maaş hesabı",aliases:"ücret bordro maaş brut net",category:categories[0],icon:"payments",color:"#12A150",priority:3,years:[],active:false},
  {id:"mtv",slug:"mtv",title:"MTV hesaplama",description:"Motorlu taşıtların yıllık vergisi",aliases:"araç otomobil taşıt bandrol",category:categories[1],icon:"car",color:"#E0457B",priority:4,years:[],active:false},
  {id:"deed",slug:"tapu-harci",title:"Tapu harcı",description:"Alım ve satımda tapu harcı",aliases:"ev alım satım gayrimenkul",category:categories[1],icon:"home",color:"#2B6FE0",priority:5,years:[],active:false},
  {id:"delay-fee",slug:"gecikme-zammi",title:"Gecikme zammı",description:"Geç ödenen vergi borcu",aliases:"gecikmiş ödeme 6183",category:categories[2],icon:"calendarBusy",color:"#E08A00",priority:6,years:[],active:false},
  {id:"brackets",slug:"gelir-vergisi-tarifesi",title:"Gelir vergisi tarifesi",description:"Yıllık matraha göre vergi dilimleri",aliases:"vergi dilimi tarife matrah",category:categories[0],icon:"chart",color:"#0C805B",priority:7,years:[],active:false},
  {id:"withholding",slug:"kira-stopaji",title:"Kira stopajı",description:"İş yeri kirasında kesinti",aliases:"tevkifat brüt net işyeri stopaj",category:categories[0],icon:"store",color:"#087980",priority:8,years:[],active:false},
  {id:"stamp",slug:"damga-vergisi",title:"Damga vergisi",description:"Sözleşme ve beyanname tutarları",aliases:"sözleşme damga kağıt",category:categories[3],icon:"document",color:"#946900",priority:9,years:[],active:false},
  {id:"smm",slug:"serbest-meslek-makbuzu",title:"Serbest meslek makbuzu",description:"Ücret, stopaj, KDV ve tahsilat",aliases:"smm e-smm makbuz bağımsız",category:categories[3],icon:"invoice",color:"#5B629F",priority:10,years:[],active:false},
  {id:"delay-interest",slug:"gecikme-faizi",title:"Gecikme faizi",description:"Sonradan tarh edilen vergi",aliases:"vuk 112 geç faiz",category:categories[2],icon:"percent",color:"#AC5300",priority:11,years:[],active:false},
  {id:"deferment",slug:"tecil-faizi",title:"Tecil faizi",description:"Onaylı taksit ve tecil faizi",aliases:"seri b 21 erteleme taksit",category:categories[2],icon:"calendar",color:"#88602C",priority:12,years:[],active:false},
  {id:"vuk",slug:"vuk-ceza-ve-hadleri",title:"VUK ceza ve hadleri",description:"Maddeye göre yıllık parasal sınırlar",aliases:"213 vergi usul kanunu had ceza",category:categories[3],icon:"checklist",color:"#8A5933",priority:13,years:[],active:false},
].sort((a,b)=>a.priority-b.priority) as Tool[];

export const toolPath = (tool: Tool) => vhCatalog + tool.slug + "/";
export const activeTools = tools.filter(tool => tool.active);
export const gmsi = activeTools.find(tool => tool.id === "gmsi")!;
export const vhNewPaths = [vhCatalog, vhGuides, vhSources, vhPolicy, ...activeTools.map(toolPath)];
