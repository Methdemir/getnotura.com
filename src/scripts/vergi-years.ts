// A calendar change alone must never publish an estimated annual table.
import {stems} from '../../tax-engine/snapshot/revision.json';
export function annual(type:string){
  const prefix="rules_"+type+"_";
  return stems.filter(s=>s.startsWith(prefix)&&/^\d{4}$/.test(s.slice(prefix.length))).sort().reverse();
}
export function latest(type:string){
  const stem=annual(type)[0];
  if(!stem) throw new Error("Missing verified rule: "+type);
  return stem;
}
