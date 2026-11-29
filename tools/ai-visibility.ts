
/** Literal brand-name mentions, not a model's sentiment or recommendation. */
const normalize = (text: string) => text.normalize("NFKC").toLocaleLowerCase("en-US").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
export function mentions(answer: string, brand: string) {
 const b=normalize(brand);
 return Boolean(b) && (" "+normalize(answer)+" ").includes(" "+b+" ");
}
export function visibility(answers: string[], brands: string[]) {
 const observed=answers.filter(a=>a.trim());
 return { count:observed.length, rows:brands.filter(b=>normalize(b)).map(brand=>({brand, mentions:observed.filter(a=>mentions(a,brand)).length})) };
}
