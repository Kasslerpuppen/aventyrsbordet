// Shared, editable defaults for resources whose identity is stored separately from their name.
export const RESOURCE_NAMES_VERSION='resource-names-v1';

const labels=new Map([
  ['campaign','Ny kampanj'],['Kampanj','Ny kampanj'],
  ['act','Ny akt'],['Akt','Ny akt'],
  ['adventure','Nytt äventyr'],['Äventyr','Nytt äventyr'],
  ['scene','Ny scen'],['Scen','Ny scen'],
  ['character','Ny rollperson'],['rollperson','Ny rollperson'],
  ['person','Ny person'],['Person','Ny person'],
  ['place','Ny plats'],['Plats','Ny plats'],
  ['map','Ny karta'],['Karta','Ny karta'],
  ['image','Ny bild'],['Bild','Ny bild'],
  ['battlemap','Ny stridskarta'],['Stridskarta','Ny stridskarta'],
  ['combatPlan','Stridsupplägg'],['Stridsupplägg','Stridsupplägg'],
  ['note','Ny anteckning'],['Anteckning','Ny anteckning'],
  ['feature','Ny förmåga'],['features','Ny förmåga'],
  ['feat','Ny feat'],
  ['equipment','Nytt föremål'],['spell','Ny besvärjelse'],['spells','Ny besvärjelse'],
  ['resource','Ny resurs'],['attack','Ny attack']
]);

function existingNames(existing){
  return new Set((Array.isArray(existing)?existing:[])
    .map(item=>typeof item==='string'?item:item?.name)
    .filter(name=>typeof name==='string'&&name.trim())
    .map(name=>name.trim().toLocaleLowerCase('sv-SE')));
}

export function defaultResourceName(kind,existing=[]){
  const base=labels.get(kind)||'Nytt material',taken=existingNames(existing);
  if(!taken.has(base.toLocaleLowerCase('sv-SE')))return base;
  for(let index=2;index<10000;index++){
    const candidate=`${base} ${index}`;
    if(!taken.has(candidate.toLocaleLowerCase('sv-SE')))return candidate;
  }
  return `${base} ${Date.now()}`;
}

export function withDefaultResourceName(kind,value,existing=[]){
  const name=typeof value==='string'?value.trim():'';
  return name||defaultResourceName(kind,existing);
}
