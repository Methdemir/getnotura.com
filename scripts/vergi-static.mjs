import {readFileSync} from 'node:fs';
// Only read the audited public rule files during Astro's static generation.
export function readRule(key) {
  if (!/^rules_[a-z0-9_]+$/.test(key)) throw Error("Invalid rule identifier");
  return JSON.parse(readFileSync("public/vergi-hesabim/assets/rules/"+key+".json","utf8"));
}
