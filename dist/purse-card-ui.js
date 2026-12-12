// Transient controls stay outside character data and saved desk layouts.
const selections=new Map();
const key=(owner,card)=>`${owner}:${card}`;
export function state(owner,card){const id=key(owner,card);if(!selections.has(id))selections.set(id,{currency:null,steps:{}});return selections.get(id);}
export function select(owner,card,currency){state(owner,card).currency=currency;}
export function bindPurseDismissal(doc){
 const dismiss=event=>{
  if(event.target.closest('.desk-pin[data-kind="Purse"],.purse-list')&&!event.target.closest('.desk-close,.fold-toggle'))return;
  for(const selection of selections.values())selection.currency=null;
  doc.querySelectorAll('.purse-adjuster').forEach(node=>node.hidden=true);
  doc.querySelectorAll('[data-purse-select]').forEach(node=>node.setAttribute('aria-pressed','false'));
 };
 doc.addEventListener('pointerdown',dismiss);doc.addEventListener('focusin',dismiss);
 doc.addEventListener('input',event=>{const input=event.target.closest('[data-coin-step]'),list=input?.closest('[data-purse-list]');if(!list)return;const currency=input.closest('.purse-resource')?.querySelector('[data-purse-select]')?.dataset.purseSelect;state(list.dataset.purseOwner,list.dataset.purseCard??'panel').steps[currency]=input.value;});
}
