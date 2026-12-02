const el=id=>document.getElementById(id);
const originalCatalog=/* CATALOG */;
el('catalog').value=JSON.stringify(originalCatalog,null,2);

function parseCatalog(){
  const catalog=JSON.parse(el('catalog').value);
  if(!Array.isArray(catalog)||!catalog.length||catalog.some(p=>!p||typeof p.name!=='string'||!p.name.trim()||!Array.isArray(p.tags)||p.tags.some(t=>typeof t!=='string')||typeof p.goal!=='string'||!p.goal.trim()))throw Error('Varje yrke måste ha name, en lista tags och goal.');
  return catalog;
}
function choices(catalog){
  const list=el('profession-list');list.replaceChildren();
  for(const p of catalog){const option=document.createElement('option');option.value=p.name;list.append(option);}
}
function field(parent,label,value){
  const row=document.createElement('div');row.className='field';
  const heading=document.createElement('strong');heading.textContent=label;row.append(heading);
  const text=document.createElement('span');text.textContent=value;row.append(text);parent.append(row);
}
function card(npc,seed){
  const article=document.createElement('article');
  const header=document.createElement('div');header.className='card-head';article.append(header);
  const name=document.createElement('h2');name.textContent=npc.name;header.append(name);
  const job=document.createElement('span');job.textContent=`${npc.ancestry} · ${npc.profession}`;header.append(job);
  const id=document.createElement('p');id.className='muted seed';id.textContent=`ID: ${npc.id} · Seed: ${seed}`;article.append(id);
  const tags=document.createElement('p');for(const value of npc.tags){const tag=document.createElement('span');tag.className='tag';tag.textContent=value;tags.append(tag);}article.append(tags);
  for(const [label,value] of [['Utseende',npc.appearance],['Mål',npc.goal],['Röst',npc.voice],['Manér',npc.manner],['Under press',npc.pressure],['Replik',npc.line],['Hemlighet',npc.secret]])field(article,label,value);
  return article;
}
function options(catalog){
  const profession=el('profession').value.trim();
  return {catalog,...(profession?{profession,strictProfession:true}:{}),...(el('ancestry').value?{ancestry:el('ancestry').value}:{}),nameForm:el('name-form').value,excludeNames:el('exclude').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean)};
}
function run(count=1){
  const status=el('status');status.className='muted';
  try{
    const catalog=parseCatalog();choices(catalog);
    const opts=options(catalog),seed=el('seed').value;
    const results=count===1?[NPCGenerator.generateNPCFromSeed(seed,opts)]:NPCGenerator.generateNPCVariants(seed,count,opts);
    const out=el('out');out.replaceChildren();
    results.forEach((npc,index)=>out.append(card(npc,count===1?seed:`${seed}/npc/${index+1}`)));
    status.textContent=results.length===1?`1 NPC skapad från seed ${seed}.`:`${results.length} NPC-varianter skapade från seed ${seed}.`;
  }catch(error){status.className='error';status.textContent=error instanceof SyntaxError?'Yrkeskatalogen är inte giltig JSON.':error.message;}
}
choices(originalCatalog);
el('controls').addEventListener('submit',event=>{event.preventDefault();run(1);});
el('compare').addEventListener('click',()=>run(3));
el('fresh').addEventListener('click',()=>{el('seed').value=crypto.getRandomValues(new Uint32Array(2)).join('-');run(1);});
run(1);
