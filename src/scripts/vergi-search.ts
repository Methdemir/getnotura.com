// Normalize once for each catalog item. Do not put user queries into URLs or storage.
export const normalizeSearch = (value: string) =>
  value.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i")
    .replace(/\b(g|k|m|v)\.\s*([a-z])\.\s*([a-z])\.?\s*([a-z])?\b/g, (_,a,b,c,d)=>a+b+c+(d??""))
    .replace(/[^\p{L}\p{N}]+/gu," ").trim();

export function searchTerms(query:string) {
  const all=normalizeSearch(query).split(" ").filter(Boolean);
  const content=all.filter(t=>!["hesapla","hesaplama","hesabi","hesaplayici","hesaplayicisi","nasil","ne","kadar","ve"].includes(t));
  return content.length ? content : all;
}

export function searchIndex(text:string,title="") {
  const keywords=normalizeSearch(text);
  return {keywords, compact:keywords.replaceAll(" ",""), title:normalizeSearch(title)};
}

export function score(index:ReturnType<typeof searchIndex>,terms:string[]) {
  if(!terms.length) return 0;
  let rank=0;
  for(const term of terms){
    if(index.title.includes(term)) rank+=3;
    else if(index.keywords.includes(term)) rank++;
    else if(!index.compact.includes(term)) return -1;
  }
  return rank + (index.title.startsWith(terms.join(" ")) ? 4 : 0);
}

export function matchesSearch(text:string,query:string){
  return score(searchIndex(text),searchTerms(query))>=0;
}

// Extra phrases shared by the static catalog and quick-search dialog.
export const related:Record<string,string>={
  "rent-rise":"kira zammı tüfe 12 aylık ortalama kira zam oranı yasal sınır",
  gains:"gayrimenkul satış kazancı gayrimenkul değer artışı satış karı yi üfe beş yıl",
  gmsi:"kira vergisi ev sahibi kira beyanname götürü gider gerçek gider hisseli konut",
  kdv:"kdv çıkarma kdv ekleme matrah bulma",
  salary:"brütten nete netten brüte asgari ücret işveren maliyeti sgk",
  mtv:"araç vergisi araba elektrikli otomobil motosiklet motorlu taşıtlar vergisi",
  deed:"tapu masrafı döner sermaye alıcı satıcı konut satış",
  withholding:"iş yeri netten brüte brütten nete",
  stamp:"kira sözleşmesi beyanname",
  smm:"serbest meslek makbuzu e smm tahsilat",
  deferment:"borç taksitlendirme b21",
  "delay-fee":"ödeme gecikmesi",
  "delay-interest":"tarhiyat",
  brackets:"gelir vergisi dilimleri",
  vuk:"özel usulsüzlük fatura cezası"
};
