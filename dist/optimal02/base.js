// The frozen O01 bundle supplies the existing 544 valid selections and plans.
// No modifications to the source files used to hash O01 codes.
export function connectBase(api,engine,catalog){
 const profiles=new Map(api.listIntent({}).map(x=>[x.code,x.profile]));const variants=new Map();for(const spec of catalog)for(const y of engine.libraryChoices(spec)){const code=api.codeFromSelection(spec.id,y);variants.set(code.toLowerCase(),{spec,y,code});}
 return {api,variants,resolveKnowledge:engine.resolveKnowledge,compile(code){const row=variants.get(String(code).toLowerCase());if(!row)throw Error('Okänd eller ändrad O01-kod');const {spec,y}=row;const {plan,ctx}=engine.compile(spec,y,row.code);return {code:row.code,format:spec.id,story:ctx.w.id,ctx,plan,profile:profiles.get(row.code),original:api.generate(row.code)};}};
}
