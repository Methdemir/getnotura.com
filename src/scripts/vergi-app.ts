import {standard} from './vergi-standard';
import {complex} from './vergi-complex';
import {Invalid,tl,type Field,type Result,type Rules,type Values} from './vergi-contract';

const $ = (id:string)=>document.getElementById(id)!;
function el<K extends keyof HTMLElementTagNameMap>(tag:K,text?:string,cls?:string) {
  const node=document.createElement(tag);
  if(text) node.textContent=text;
  if(cls) node.className=cls;
  return node;
}
function row(key:string,value:string,note?:string) {
  const wrap=el("div"),label=el("dt",key);
  if(note) label.append(el("small",note));
  wrap.append(label,el("dd",value));
  return wrap;
}
function normalize(f:Field,value:string) {
  let v=value.trim();
  if(!v){
    if(!f.optional) throw new Invalid(f.key,"Bu alanı doldurun.");
    return "";
  }
  if(f.type==="integer"){
    if(!/^\d+$/.test(v)||!Number.isSafeInteger(Number(v))) throw new Invalid(f.key,"Tam sayı girin.");
  } else if(!f.type||f.type==="money"||f.type==="decimal"){
    if(f.type!=="decimal" && /^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(v)) v=v.replaceAll(".","");
    v=v.replace(",",".").replace(/^\./,"0.");
    if(!(f.type==="decimal"?/^\d+(\.\d+)?$/:/^\d+(\.\d{1,2})?$/).test(v))
      throw new Invalid(f.key,f.type==="decimal"?"Geçerli bir sayı girin.":"Tutarı 1.250,50 biçiminde girin.");
  }
  return v;
}
export async function start(){
 const id=$("vh-app").dataset.toolId!;
 const spec=standard[id]??complex[id];
 const form=$("vh-form") as HTMLFormElement,fields=$("vh-fields"),result=$("vh-result");
 const loading=$("vh-loading"),error=$("vh-error");
 const rules:Rules={};
 const controls=new Map<string,HTMLInputElement|HTMLSelectElement>();
 let visible:Field[]=[],state:Values={};
 function clear(){
   error.hidden=true;
   for(const input of controls.values()){
     input.removeAttribute("aria-invalid");input.removeAttribute("aria-errormessage");
   }
 }
 function fail(key:string,message:string){
   const control=controls.get(key);
   const name=visible.find(f=>f.key===key)?.label;
   error.textContent=(name?name+" — ":"")+message;
   error.hidden=false;
   if(control){
     control.setAttribute("aria-invalid","true");control.setAttribute("aria-errormessage","vh-error");
     control.closest("label")!.after(error);
   } else fields.after(error);
   (control??error).focus();
 }
 function summary(){
   const list=$("vh-summary");list.replaceChildren();
   let count=0;
   for(const f of visible){
     const c=controls.get(f.key); if(!c) continue;
     if(!c.value) continue;
     if(++count>6) continue;
     const value=c instanceof HTMLSelectElement? c.selectedOptions[0]?.textContent??"" :
       f.type==="date"?c.value.split("-").reverse().join("."):c.value;
     list.append(row(f.label,!f.type||f.type==="money"?value+" TL":value));
   }
   if(!list.children.length) list.append(row("Bilgiler","Giriş bekleniyor"));
   else if(count>6) list.append(row("Diğer bilgiler",(count-6)+" alan daha"));
 }
 function refresh(){
   const outside=(id==='gains' && state.edinim==='ticari') || id==='salary' && state.calisma_durumu && state.calisma_durumu!=='standart';
   ($("vh-submit") as HTMLButtonElement).disabled=Boolean(outside);
   // Resolve conditional controls before painting, including dependent selects.
   let fieldsNow:Field[]=[];
   for(let pass=0;pass<12;pass++){
     fieldsNow=spec!.fields(state,rules);
     const next:Values={};
     for(const f of fieldsNow){
       let v=state[f.key]??f.initial??f.options?.[0]?.[0]??"";
       if(f.options&&!f.options.some(([key])=>key===v)) v=f.options[0]?.[0]??"";
       next[f.key]=v;
     }
     if(JSON.stringify(next)===JSON.stringify(state)) break;
     state=next;
   }
   if(JSON.stringify(visible)===JSON.stringify(fieldsNow)){
     for(const [key,c] of controls) c.value=state[key]??"";
     summary(); return;
   }
   const focused=document.activeElement?.getAttribute("name");
   fields.after(error);
   visible=fieldsNow;controls.clear();fields.replaceChildren();
   for(const [index,f] of visible.entries()){
     if(f.group) fields.append(el("h2",f.group,"vx-group"));
     const label=el("label",f.label,"vx-field");
     if(f.wide) label.classList.add("vx-wide");
     const c=f.type==="select"?el("select"):el("input");
     if(c instanceof HTMLSelectElement){
       for(const [value,title] of f.options??[]) c.add(new Option(title,value));
     } else {
       c.type=f.type==="date"?"date":"text";
       c.placeholder=f.placeholder??"";
       c.inputMode=f.type==="integer"?"numeric":f.type==="text"||f.type==="date"?"text":"decimal";
       c.maxLength=128;
     }
     c.name=f.key;c.value=state[f.key]??"";c.required=!f.optional;
     controls.set(f.key,c);
     if(!f.type||f.type==="money"){
       const money=el("span",undefined,"vx-money");
       money.append(c);
       label.append(money);
       c.setAttribute("aria-label",f.label+" (TL)");
     } else label.append(c);
     if(f.hint){
       const hint=el("small",f.hint);hint.id="vh-hint-"+index;
       c.setAttribute("aria-describedby",hint.id);label.append(hint);
     }
     fields.append(label);
   }
   if(focused) controls.get(focused)?.focus({preventScroll:true});
   summary();
 }
 function edit(){
   result.hidden=true;form.hidden=false;clear();refresh();
   controls.values().next().value?.focus();
 }
 function render(r:Result,values:Values){
   const title=typeof spec!.totalLabel==="function"?spec!.totalLabel(r):spec!.totalLabel;
   const amount=spec!.totalValue?.(r)??tl(r.total);
   const head=el("div",title,"vx-result-total"),total=el("strong",amount);
   total.id="vh-total";head.append(total);
   const period=el("p",id==="gains"?values.satis_tarihi!.split("-").reverse().join(".")+" satışı":
      id==="rent-rise"?values.yenileme_tarihi!.split("-").reverse().join(".")+" yenilemesi":id==="withholding" ? values.odeme_tarihi!.split("-").reverse().join(".")+" ödemesi" :
      values.yil ? values.yil+" dönemi" : $("vh-period").innerText,"vx-help");period.dataset.period="";
   const list=el("dl");
   if(!spec!.hideLines) for(const line of r.lines) list.append(row(line.label,(id==="gains"&&line.kind==="deduction"&&line.amount!=="0"?"− ":"")+tl(line.amount),line.note));
   for(const [label,value] of spec!.details?.(r,values,rules)??[]) list.append(row(label,value));
   const receipt=$("vh-receipt");
   receipt.replaceChildren(period,head,list);
   if(Array.isArray(r.meta.assumptions)) for(const assumption of r.meta.assumptions)
     receipt.append(el("p",String(assumption),"vx-help"));
   receipt.append(el("p","Kural sürümü · "+r.ruleVersion,"vx-help"));
   const final=row(title,amount); final.dataset.total=""; $("vh-summary").append(final);
   form.hidden=true;result.hidden=false;$("vh-title").focus();
 }
 try{
   if(!spec) throw Error();
   const script=el("script");script.src="/vergi-hesabim/tax-engine.js";
   await Promise.all([
     new Promise<void>((resolve,reject)=>{script.onload=()=>resolve();script.onerror=reject;document.head.append(script)}),
     ...spec.rules.map(async key=>{
       const res=await fetch("/vergi-hesabim/assets/rules/"+key+".json",{credentials:"omit"});
       if(!res.ok) throw Error();rules[key]=await res.json();
     })
   ]);
   if(!window.vhTaxRequest) throw Error();
   const years=[...new Set(spec.rules.map(k=>k.match(/_(20\d\d)$/)?.[1]).filter(Boolean))].sort();
   $("vh-period").textContent=id==="gains"?"2020 – 2026 satışları":id==="rent-rise"?"Yenileme gününe göre":id==="withholding"?"Ödeme tarihine göre":years.length? [years[0],years.at(-1)].filter((v,i,a)=>a.indexOf(v)===i).join(" – ")+" dönemi":"Tarih bazlı oranlar";
   refresh();
   form.addEventListener("input",e=>{
     if(!controls.size) return;
     const c=e.target as HTMLInputElement;state[c.name]=c.value;clear();summary();
   });
   form.addEventListener("change",e=>{
     if(!controls.size) return;
     const c=e.target as HTMLInputElement;state[c.name]=c.value;clear();refresh();
   });
   form.addEventListener("reset",e=>{e.preventDefault();state={};edit()});
   $("vh-edit").onclick=edit;
   form.onsubmit=e=>{
     e.preventDefault();if(form.hidden || ($("vh-submit") as HTMLButtonElement).disabled) return;
     clear();
     try{
       const values=Object.fromEntries(visible.map(f=>[f.key,normalize(f,controls.get(f.key)!.value)]));
       const {input,primary}=spec.request(values,rules);
       const response=JSON.parse(window.vhTaxRequest!(JSON.stringify({tool:id,input,rules:rules[primary],extras:id==="deed"||id==="gains"?rules:{}})));
       const issue=response.errors?.[0];
       if(issue) return fail(issue.field,issue.message);
       render(response.result,values);
     } catch(err){
       if(err instanceof Invalid) fail(err.key,err.message);
       else fail("","Hesaplama tamamlanamadı. Girdileri ve dönemi kontrol edin.");
     }
   };
   loading.hidden=true;$("vh-ready").hidden=false;
 } catch {
   loading.textContent="Hesaplayıcı veya dönem verileri yüklenemedi. ";
   const retry=el("button","Yeniden dene","vx-button");retry.onclick=()=>location.reload();loading.append(retry);
 }
}
