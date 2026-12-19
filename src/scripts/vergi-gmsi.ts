type Field = HTMLInputElement | HTMLSelectElement;
type Rule = { type: string; year: number; version: string; data: Record<string, string | number> };
type Line = { label: string; amount: string; note?: string | undefined; kind?: string };
type Expense = { ad: string; tutar?: string; uygulanan?: string; beyan?: string; sinir_asildi?: boolean };
type Result = {
  total: string; taxBase: string; ruleVersion: string; lines: Line[];
  meta: Record<string, string | number | boolean | Line[] | Expense[] | undefined>;
};
type Reply = {
  annual?: string; result?: Result; errors?: { field?: string; message: string }[];
  comparison?: { alternative: Result; advantageous: string | null; saving: string };
};
type Schema = { years: number[]; expenses: Record<string, string>; deductions: Record<string, string> };
declare global { interface Window { vhTaxRequest?: (payload: string) => string } }

const format = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = (value: unknown) => typeof value === "string" ? format.format(value as unknown as number) + " TL" : "—";
const positive = (value: string | undefined) => Boolean(value && /[1-9]/.test(value));
const yearInt = (value: string) => /^\d{4}$/.test(value) ? Number(value) : null;

function moneyInput(raw: string): string | undefined {
  const value = raw.trim();
  if (!value) return undefined;
  // Grouped Turkish amounts and either decimal separator. Send decimal strings only.
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(value)) return value.replaceAll(".", "").replace(",", ".");
  if (/^\d{1,3}(,\d{3})+\.\d{1,2}$/.test(value)) return value.replaceAll(",", "");
  if (/^(\d+([.,]\d{1,2})?|[.,]\d{1,2})$/.test(value)) return value.replace(/^[.,]/, "0.").replace(",", ".");
  return "invalid";
}

function node<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, className?: string) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function rows(lines: Line[]) {
  const list = node("dl");
  for (const line of lines) {
    const title = node("dt", line.label);
    if (line.note) title.append(node("small", line.note));
    const row = node("div");
    row.append(title, node("dd", money(line.amount)));
    list.append(row);
  }
  return list;
}

function renderReceipt(out: HTMLElement, result: Result, comparison?: Reply["comparison"]) {
  const m = result.meta;
  const method = (value: unknown) => value === "gercek" ? "Gerçek gider" : "Götürü gider";
  const total = node("div", m.beyan_gerekli ? "Ödenecek gelir vergisi" : "Bu kira için beyanname gerekmiyor", "vx-result-total");
  total.append(node("strong", money(result.total)));
  out.replaceChildren(node("p", `${result.meta.gelir_yili} gelir yılı · ${method(m.gider_yontemi)}`, "vx-help"), total);
  out.firstElementChild!.setAttribute("data-period","");
  if (positive(m.iade_edilebilir_tevkifat as string)) {
    const refund=node("p","İade talep edilebilecek stopaj · "+money(m.iade_edilebilir_tevkifat),"vx-refund");
    total.append(refund);
  }
  const breakdown = result.lines.filter(line => line.kind !== "finalAmount");
  if (positive(m.indirilen_gecmis_zarar as string)) breakdown.push({ label:"Mahsup edilen geçmiş kira zararı", amount: m.indirilen_gecmis_zarar as string });
  if (m.beyan_gerekli && !breakdown.some(line=>line.label === "Vergi Matrahı")) breakdown.push({ label:"Vergi matrahı", amount:result.taxBase });
  if (positive(m.gelecek_yila_devreden_gider as string)) breakdown.push({ label:"Gelecek yıla devreden uygun gider", amount:m.gelecek_yila_devreden_gider as string });
  out.append(rows(breakdown));
  if (m.istisna_uygulanmama_nedeni) out.append(node("p", String(m.istisna_uygulanmama_nedeni), "vx-help"));
  if (comparison) {
    const other = comparison.alternative;
    const box = node("section",undefined,"vx-comparison");
    const choices=[m,other.meta];
    const table=rows(choices.map((item,i)=>({
      label:method(item.gider_yontemi),
      amount:String(item.hesaplanan_gv),
      note:i===0?"Seçiminiz":"Alternatif",
    })));
    choices.forEach((item,i)=>{
      if(comparison.advantageous===item.gider_yontemi) table.children[i]!.classList.add("vx-saving");
    });
    box.append(node("h3","Gider yöntemlerinin karşılaştırması"));
    if(m.tevkifata_tabi) box.append(node("p","Tutarlar stopaj mahsubundan önceki vergiyi gösterir.","vx-help"));
    box.append(table,node("p", comparison.advantageous ? `${method(comparison.advantageous)} ile ${money(comparison.saving)} daha az gelir vergisi hesaplandı.` : "İki yöntemde de hesaplanan gelir vergisi aynı.", "vx-note"));
    total.after(box);
  }
  if (Array.isArray(m.taksitler)) {
    const schedule=rows(m.taksitler as Line[]);
    schedule.className="vx-schedule";
    out.append(node("h3", `Ödeme planı · ${m.beyan_yili}`), schedule);
    out.append(node("p","Taksit aylarını gösterir. Son ödeme günleri için GİB takvimini kontrol edin.", "vx-help"));
  }
  if (m.beyan_gerekli) {
    out.append(node("h3","Beyanname damga vergisi"));
    out.append(node("p", m.beyanname_damga_vergisi
      ? `${m.beyanname_damga_yili} beyan yılı için ${money(m.beyanname_damga_vergisi)}. Gelir vergisi ve taksitlerden ayrı gösterilir.`
      : `${m.beyanname_damga_yili} beyan yılına ait doğrulanmış tutar bu kural setinde bulunmuyor.`, "vx-help"));
  }
  for (const [key, title] of [["gider_kalemleri","Belgeli gider dökümü"],["indirim_kalemleri","Beyanname indirimlerinin dökümü"]] as const) {
    if (!Array.isArray(m[key])) continue;
    const detail = node("details", undefined, "vx-accordion");
    const body = node("div");
    body.append(rows((m[key] as Expense[]).map(item=>({
      label:item.ad, amount:item.uygulanan ?? item.tutar ?? "0",
      note:item.sinir_asildi ? `Beyan edilen ${money(item.beyan)}. Yasal sınır uygulandı.` : undefined,
    }))));
    detail.append(node("summary",title),body);
    out.append(detail);
  }
}

export async function startGmsi() {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
  const app = $("gmsi-app");
  const form = $<HTMLFormElement>("gmsi-form");
  const stepPanels = [...form.querySelectorAll<HTMLElement>("[data-step]")];
  const stepButtons = [...app.querySelectorAll<HTMLButtonElement>("[data-go]")];
  const propertyList = $("gmsi-properties");
  const template = $<HTMLTemplateElement>("gmsi-property-template");
  const next = $<HTMLButtonElement>("gmsi-next");
  const add = $<HTMLButtonElement>("gmsi-add");
  const error = $("gmsi-error");
  const resultPanel = $("gmsi-result");
  let step = 0;
  let visited = 0;
  let rules: Rule[];
  let annual: string | undefined;
  let request: (data: object) => Reply;
  const fields = (key: string) => [...form.querySelectorAll<Field>(`[data-field="${key}"]`)];
  const field = (key: string) => fields(key)[0]!;
  const value = (key: string) => fields(key).find(el=>el.type !== "radio" || (el as HTMLInputElement).checked)?.value ?? "";
  const has = (key: string) => (field(key) as HTMLInputElement).checked;
  const show = (id: string, yes: boolean) => { $(id).hidden = !yes; };
  const selectedYear = () => Number(value("yil"));
  const getRule = () => rules.find(rule=>rule.year === selectedYear())!;
  const residential = () => value("tur") === "konut";
  const compare = () => value("method") === "gercek" || has("compare");
  const properties = () => [...propertyList.children] as HTMLElement[];
  const getProperty = (parent: HTMLElement, key: string) => parent.querySelector<Field>(`[data-property-field="${key}"]`)!;
  const currentExpenses = () => [...$("expense-items").querySelectorAll<HTMLInputElement>("input")].filter(el=>!el.closest("label")!.hidden);
  const recentlyFlat = () => ["0",""].includes(value("goturu_baslangic_yili")) ? false : selectedYear() - Number(value("goturu_baslangic_yili")) < 2;
  const propertyData = () => properties().map(property => {
    const p = (key: string) => getProperty(property,key).value;
    const monthly = p("period") === "monthly";
    return {
      [monthly ? "aylik_kira" : "kira_geliri"]: moneyInput(p("amount")) ?? "",
      ...(monthly && { kira_ayi_sayisi: Number(p("kira_ayi_sayisi")) }),
      gelir_kapsami: p("gelir_kapsami"),
      ...(p("gelir_kapsami") !== "bana_ait" && { hisse_orani: moneyInput(p("hisse_orani")) }),
    };
  });

  function alert(message: string, control?: Field) {
    error.textContent = message;
    error.hidden = false;
    if (control) {
      if (control.closest("details")) control.closest("details")!.open = true;
      control.setAttribute("aria-invalid","true");
      control.setAttribute("aria-describedby",error.id);
      control.focus();
    } else error.focus();
  }
  function clearError() {
    error.hidden = true;
    for (const control of form.querySelectorAll('[aria-describedby="gmsi-error"]')) {
      control.removeAttribute("aria-invalid");
      control.removeAttribute("aria-describedby");
    }
  }
  function addProperty(focus = false) {
    const property = template.content.firstElementChild!.cloneNode(true) as HTMLElement;
    property.querySelector("button")!.addEventListener("click", () => {
      const adjacent = (property.nextElementSibling ?? property.previousElementSibling) as HTMLElement | null;
      property.remove();
      update();
      if (adjacent) getProperty(adjacent,"period").focus();
    });
    propertyList.append(property);
    update();
    if (focus) getProperty(property,"period").focus();
  }
  function itemFields(container: HTMLElement, values: Record<string,string>, prefix: string) {
    for (const [key,label] of Object.entries(values)) {
      const wrap = node("label",label,"vx-field");
      const suffix = node("span",undefined,"vx-money");
      const input = node("input");
      input.type = "text"; input.inputMode = "decimal"; input.autocomplete = "off";
      input.placeholder = "0,00"; input.maxLength = 26; input.dataset.field = prefix + key;
      suffix.append(input); wrap.append(suffix); container.append(wrap);
    }
  }
  function update() {
    if(!selectedYear()){
      $("income-period").textContent=rules.map(r=>r.year).sort().join(" ve ")+" gelirleri";
      $("summary-period").textContent="Gelir yılı seçilmedi";
      $("summary-annual").textContent="—";
      annual=undefined;
      return;
    }
    const data = getRule().data;
    const period = `${selectedYear()} gelir yılı · ${selectedYear()+1} beyan dönemi`;
    $("income-period").textContent = $("summary-period").textContent = period;
    $("property-help").textContent = residential()
      ? "Yalnız tahsil ettiğiniz kirayı girin. Alamadığınız ayları eklemeyin."
      : "Stopaj kesilmeden önceki brüt kirayı ve fiilen tahsil ettiğiniz ayları girin.";
    $("gmsi-rule-title").textContent = residential() ? "Konut kira geliri istisnası" : "İş yeri stopajı";
    $("exemption-help").textContent = `Konut istisnası ${money(data.konut_istisnasi)}. Kira bu tutarı aşıyorsa, kira dahil yıllık brüt geliriniz ${money(data.konut_istisnasi_gelir_siniri)} sınırını aşmamalı. Ticari, zirai veya mesleki kazanç için beyanname verenler ve istisna hakkını kaybettiren eksik beyanı olanlar yararlanamaz.`;
    $("flat-rate").textContent = "İstisna sonrası tutarın " + new Intl.NumberFormat("tr-TR",{style:"percent"}).format(Number(data.goturu_gider_orani));
    show("residential-rule",residential());
    show("commercial-rule",!residential());
    show("stopaj-amount",!residential() && value("stopaj") === "yes");
    show("mixed-stopaj",properties().length > 1);
    if (properties().length < 2 && value("stopaj") === "mixed") {
      (fields("stopaj").find(el => el.value === "mixed") as HTMLInputElement).checked = false;
    }
    show("compare-choice",value("method") === "goturu");
    show("real-expenses",Boolean(value("method")) && compare());
    show("expense-entry",Boolean(value("goturu_baslangic_yili")) && !recentlyFlat());
    show("expense-total",value("expense_mode") === "total");
    show("expense-items",value("expense_mode") === "itemized");
    show("acquisition",residential());
    show("acquisition-rent",properties().length > 1);
    field("expense_faiz").closest("label")!.hidden = residential();
    field("expense_odenen_kira").closest("label")!.hidden = !residential();
    $("expense-help").textContent = recentlyFlat()
      ? "Geçiş süresi dolmadığı için gerçek gider uygulanamaz."
      : residential() ? "Konut kredi faizi indirilemez. İstisnaya isabet eden gider otomatik ayrılır." : "Uygun kredi faizi gider yazılabilir.";
    const list = properties();
    for (const [index,property] of list.entries()) {
      property.querySelector("[data-property-title]")!.textContent = `${index+1}. Taşınmaz`;
      const remove = property.querySelector<HTMLButtonElement>("[data-remove]")!;
      remove.hidden = list.length === 1;
      remove.setAttribute("aria-label",`${index+1}. taşınmazı sil`);
      const monthly=getProperty(property,"period").value==="monthly";
      property.querySelector<HTMLElement>("[data-months]")!.hidden = !monthly;
      property.querySelector<HTMLElement>("[data-rent-label]")!.textContent =
        (monthly?"Aylık":"Yıllık toplam")+(residential()?" kira":" brüt kira");
      property.querySelector<HTMLElement>("[data-share]")!.hidden = getProperty(property,"gelir_kapsami").value === "bana_ait";
    }
    add.disabled = list.length === 20;
    annual = list.length ? request({operation:"annual",rules:getRule(),input:{rental_details:propertyData()}}).annual : undefined;
    $("summary-annual").textContent = money(annual);
    $("rent-subtotal").textContent = annual ? "Yıllık kira payınız · "+money(annual) : "Tüm taşınmazları doldurduğunuzda yıllık kira payınızı burada görebilirsiniz.";
    $("gmsi-review").textContent = `${list.length} taşınmaz · ${residential() ? "Konut" : "İş yeri"} · ${money(annual)} yıllık kira · ${value("method") === "gercek" ? "Gerçek gider" : "Götürü gider"}`;
  }
  function setYearOptions() {
    const prior = field("goturu_baslangic_yili") as HTMLSelectElement;
    const previous = prior.value;
    prior.options.length = 2;
    if(!selectedYear()){prior.value="";return;}
    for (const year of [selectedYear()-1,selectedYear()]) prior.add(new Option(String(year),String(year)));
    prior.value = [...prior.options].some(option=>option.value === previous) ? previous : "";
  }
  function showStep(target: number, focus = true) {
    step = target;
    form.hidden = false;
    resultPanel.hidden = true;
    clearError();
    update();
    $("summary-exemption").textContent = $("summary-expense").textContent = $("summary-base").textContent = $("summary-tax").textContent = "—";
    $("summary-note").textContent = "Vergi tutarı, hesaplama tamamlandığında görünür.";
    for (const [index,panel] of stepPanels.entries()) {
      panel.hidden = index !== step;
      const button = stepButtons[index]!;
      button.disabled = index > visited;
      if (index === step) button.setAttribute("aria-current","step"); else button.removeAttribute("aria-current");
    }
    $("gmsi-back").hidden = step === 0;
    next.textContent = step === 6 ? "Vergiyi hesapla" : "Devam et →";
    next.classList.toggle("vx-primary",step === 6);
    next.classList.toggle("vx-secondary",step !== 6);
    if (focus) stepPanels[step]!.querySelector("legend")?.focus();
  }
  function submitProblem(index: number): [string, (Field | undefined)?] | undefined {
    if (index === 0 && !selectedYear()) return ["Gelir yılını seçin.",field("yil")];
    // Reject malformed optional amounts before they can be interpreted as absent.
    const panel=stepPanels[index]!;
    for(const amount of panel.querySelectorAll<HTMLInputElement>('input[inputmode="decimal"][data-field]')){
      if(!amount.closest("[hidden]:not(fieldset)") && moneyInput(amount.value)==="invalid")
        return ["Geçerli bir tutar girin. Örneğin 1.250,50",amount];
    }
    if (index === 1 && !value("tur")) return ["Taşınmaz türünü seçin.",field("tur")];
    if (index === 2 && !annual) {
      for(const [i,property] of properties().entries()){
        const get=(name:string)=>getProperty(property,name);
        if(get("period").value==="monthly"&&!get("kira_ayi_sayisi").value)
          return [(i+1)+". taşınmaz için tahsil edilen ay sayısını seçin.",get("kira_ayi_sayisi")];
        if(get("gelir_kapsami").value!=="bana_ait"){
          const rate=moneyInput(get("hisse_orani").value);
          if(!positive(rate)||Number(rate)>100) return ["Hisse oranı 0’dan büyük ve en fazla 100 olmalı.",get("hisse_orani")];
        }
      }
      const issue = request({operation:"annual",rules:getRule(),input:{rental_details:propertyData()}}).errors?.[0];
      const property = properties()[Number(issue?.field?.split("-")[1]) || 0];
      return [issue?.message ?? "Kira tutarlarını kontrol edin.",property && getProperty(property,"amount")];
    }
    if (index === 3 && value("scope") !== "yes") return ["Devam etmek için beyan kapsamının size uyduğunu doğrulayın.",value("scope") ? undefined : field("scope")];
    if (index === 4) {
      if (residential() && !value("istisna")) return ["İstisna tercihinizi belirtin.", field("istisna")];
      if (!residential() && !value("stopaj")) return ["Stopaj durumunu belirtin.",field("stopaj")];
      if (!residential() && value("stopaj") === "mixed") return ["Stopajlı ve stopajsız iş yeri gelirlerini birlikte değerlendirmek için GİB Hazır Beyan’ı kullanın."];
      if (!residential() && value("stopaj") === "yes" && !positive(moneyInput(value("kesilen_tevkifat")))) return ["Yıllık stopaj tutarını girin.",field("kesilen_tevkifat")];
    }
    if (index === 5) {
      if (!value("method")) return ["Gider yöntemini seçin.",field("method")];
      if (compare() && !value("goturu_baslangic_yili")) return ["Götürü gider seçiminizin başladığı yılı belirtin.",field("goturu_baslangic_yili")];
      if (value("method") === "gercek" && recentlyFlat()) return ["İki gelir yılı dolmadan gerçek gider seçilemez.",field("goturu_baslangic_yili")];
      if (compare() && !recentlyFlat()) {
        const inputs = value("expense_mode") === "total" ? [field("gercek_gider")] : currentExpenses();
        const invalid = inputs.find(input=>moneyInput(input.value) === "invalid");
        if (invalid) return ["Gider için geçerli bir tutar girin.",invalid];
        if (!inputs.some(input=>moneyInput(input.value) !== undefined)) return ["Gider tutarını girin. Gideriniz yoksa 0 yazabilirsiniz.",inputs[0]];
      }
    }
    return undefined;
  }

  function calculate() {
    const input: Record<string, unknown> = {
      yil:selectedYear(), kira_turu:value("tur"), rental_details:propertyData(), gider_yontemi:value("method"),
      istisna_uygula:residential() ? value("istisna") === "yes" : null,
      tevkifata_tabi:!residential() && value("stopaj") === "yes",
      scope_confirmed:true,
      gecmis_kira_zarari:moneyInput(value("gecmis_kira_zarari")),
      zarar_yili:yearInt(value("zarar_yili")),
      emsal_kira_bedeli:moneyInput(value("emsal_kira_bedeli")),
    };
    if (residential()) input.toplam_brut_gelir = moneyInput(value("toplam_brut_gelir"));
    if (input.tevkifata_tabi) input.kesilen_tevkifat = moneyInput(value("kesilen_tevkifat"));
    if (compare() && !recentlyFlat()) {
      input.goturu_baslangic_yili = Number(value("goturu_baslangic_yili"));
      if (value("expense_mode") === "total") input.gercek_gider = moneyInput(value("gercek_gider"));
      else input.giderler = Object.fromEntries(currentExpenses().map(el=>[el.dataset.field!.slice(8),moneyInput(el.value)]));
      if (residential()) {
        input.iktisap_bedeli = moneyInput(value("iktisap_bedeli"));
        input.iktisap_yili = yearInt(value("iktisap_yili"));
        if (properties().length > 1) input.iktisap_kira_geliri = moneyInput(value("iktisap_kira_geliri"));
      }
    }
    const deductions = [...$("deduction-items").querySelectorAll("input")];
    input.indirimler = Object.fromEntries(deductions.map(el=>[el.dataset.field!.slice(10),moneyInput(el.value)]));
    const withComparison = compare() && !recentlyFlat();
    const reply = request({rules:getRule(),input,compare:withComparison});
    if (!reply.result) {
      const issue = reply.errors?.[0];
      const control = issue?.field && fields(issue.field)[0];
      const panel = control ? control.closest<HTMLElement>("[data-step]") : null;
      if (issue?.field === "giderler") showStep(5,false);
      else if (panel) showStep(Number(panel.dataset.step),false);
      alert(issue?.message ?? "Hesaplama tamamlanamadı.",control || undefined);
      return;
    }
    const result = reply.result;
    if (withComparison && result.meta.beyan_gerekli && !reply.comparison) {
      // Validate the requested alternative too so an invalid acquisition/expense cannot disappear silently.
      const alternative = request({rules:getRule(),input:{...input,gider_yontemi:value("method") === "goturu" ? "gercek" : "goturu"}});
      const issue = alternative.errors?.[0];
      const control = issue?.field && fields(issue.field)[0];
      if (issue) {
        showStep(5,false);
        alert(issue.message,control || undefined);
        return;
      }
    }
    renderReceipt($("gmsi-receipt"),result,reply.comparison);
    $("summary-exemption").textContent = money(result.meta.uygulanan_istisna);
    $("summary-expense").textContent = money(result.meta.indirilen_gider);
    $("summary-base").textContent = money(result.taxBase);
    $("summary-tax").textContent = money(result.total);
    $("summary-note").textContent = result.meta.beyan_gerekli ? "Beyanname damga vergisi ayrı gösterilir." : "Bu kira için beyanname gerekmiyor.";
    form.hidden = true;
    resultPanel.hidden = false;
    $("gmsi-result-title").focus();
  }
  try {
    const loader = document.createElement("script");
    loader.src = app.dataset.engine!;
    const loadEngine = new Promise<void>((resolve,reject)=>{
      loader.onload = ()=>resolve(); loader.onerror = reject; document.head.append(loader);
    });
    [rules] = await Promise.all([
      Promise.all([...form.querySelectorAll<HTMLOptionElement>('[data-field="yil"] option')].filter(option=>option.value).map(async option=>{
        const url = app.dataset.rules + "rules_gmsi_" + option.value + ".json";
        const response = await fetch(url,{credentials:"omit"});
        if (!response.ok) throw new Error("Rule download failed");
        const rule = await response.json() as Rule;
        if (rule.type !== "gmsi" || rule.year !== Number(option.value)) throw new Error("Rule mismatch");
        return rule;
      })),
      loadEngine,
    ]);
    const engine = window.vhTaxRequest;
    if (!engine) throw new Error("Missing tax engine");
    const schema = JSON.parse(engine(JSON.stringify({operation:"schema"}))) as Schema;
    if (rules.some(rule=>!schema.years.includes(rule.year))) throw new Error("Unsupported rules");
    request = data=>JSON.parse(engine(JSON.stringify(data))) as Reply;
    itemFields($("expense-items"),schema.expenses,"expense_");
    itemFields($("deduction-items"),schema.deductions,"deduction_");
    setYearOptions();
    addProperty();
    form.addEventListener("input", event=>{
      const yearChanged=event.target===field("yil");
      if(yearChanged || (event.target as Field).dataset.field==="tur"){
        // Revisit scope and withholding when the context for the answers changes.
        if(yearChanged) setYearOptions();
        visited=yearChanged?0:1;
        stepButtons.forEach((button,i)=>button.disabled=i>visited);
        for (const key of ["scope","stopaj","istisna"]) {
          for (const radio of fields(key)) (radio as HTMLInputElement).checked=false;
        }
      }
      clearError();
      update();
    });
    form.addEventListener("submit",event=>{
      event.preventDefault();
      for (let index=0;index<=step;index++) {
        const issue = submitProblem(index);
        if (issue) { showStep(index,false); alert(...issue); return; }
      }
      if (step < 6) {
        visited = Math.max(visited,step+1);
        showStep(step+1);
      } else {
        try { calculate(); } catch { alert("Hesaplama tamamlanamadı. Girdilerinizi kontrol edip yeniden deneyin."); }
      }
    });
    add.addEventListener("click",()=>{ if (properties().length < 20) addProperty(true); });
    $("gmsi-check-inputs").addEventListener("click",()=>showStep(2));
    $("gmsi-back").addEventListener("click",()=>showStep(step-1));
    $("gmsi-edit").addEventListener("click",()=>showStep(6));
    $("gmsi-reset").addEventListener("click",()=>{
      form.reset(); propertyList.replaceChildren(); visited = 0; setYearOptions(); addProperty(); showStep(0);
    });
    stepButtons.forEach((button,index)=>button.addEventListener("click",()=>showStep(index)));
    showStep(0,false);
    show("gmsi-loading",false);
    show("gmsi-interactive",true);
  } catch {
    $("gmsi-loading").textContent = "Hesaplayıcı yüklenemedi. ";
    const retry=node("button","Yeniden dene","vx-button");
    retry.onclick=()=>location.reload();
    $("gmsi-loading").append(retry);
  }
}
