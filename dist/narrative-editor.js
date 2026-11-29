// Show readable text while keeping untouched templates connected to their parts.
export function narrativeEditor(source,fields,render){
  const originals=Object.fromEntries(fields.map(key=>[key,source[key]??'']));
  const values=Object.fromEntries(fields.map(key=>[key,render(originals[key])]));
  return {values,merge(input){return Object.fromEntries(fields.map(key=>[key,!Object.hasOwn(input,key)||input[key]===values[key]?originals[key]:input[key]]));}};
}
