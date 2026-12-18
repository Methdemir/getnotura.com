// Accept unaccented Turkish inputs such as "isyeri" and "GMSI".
export const normalizeSearch = (value: string) =>
  value.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i").trim();

export function matchesSearch(text: string, query: string): boolean {
  const value = normalizeSearch(text);
  const compact = value.replace(/[\s-]+/g, "");
  return normalizeSearch(query).split(/\s+/).every(term => value.includes(term) || compact.includes(term));
}
