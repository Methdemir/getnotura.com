export type Values = Record<string,string>;
export type Rules = Record<string,any>; // keys rules_xxx_2026, values complete JSON
export type Result = {year:number;total:string;taxBase:string;ruleVersion:string;lines:{label:string;amount:string;note?:string;kind:string}[];meta:Record<string,any>};
export type Field = {
  key:string; label:string; type?:'money'|'integer'|'select'|'date'|'text'|'decimal';
  options?:[string,string][]; initial?:string; hint?:string; placeholder?:string; optional?:boolean;
  group?:string; wide?:boolean; // group title on first field
};
export type Spec = {
  rules:string[]; // all needed stems
  fields:(values:Values,rules:Rules)=>Field[]; // recomputed on change, return visible only
  request:(values:Values,rules:Rules)=>{input:Record<string,unknown>;primary:string}; // visible values, money and decimal normalized '.' or empty; throw new Invalid(key,message)
  totalValue?:(r:Result)=>string;
  totalLabel:string | ((r:Result)=>string);
  details?:(r:Result,v:Values,rules:Rules)=>[string,string][]; // additional rows, all engine lines auto shown
  hideLines?:boolean;
};
export class Invalid extends Error { constructor(public key:string,message:string){super(message)} }
export const tl=(amount:unknown)=>new Intl.NumberFormat('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2}).format(String(amount) as unknown as number)+' TL';
