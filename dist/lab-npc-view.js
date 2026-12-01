export function labNPCMarkup(lab,esc,resolve){
  const text=value=>esc(resolve(value));
  return '<details id="npcs" class="panel"><summary>Personer · '+lab.npcs.length+' NPC-kort</summary><div>'+lab.npcs.map(n=>'<article class="place" data-npc-key="'+esc(n.key)+'"><h3>'+esc(n.name)+'</h3><p class="muted mini">'+esc(n.roleLabel)+' · '+esc(n.ancestry)+' · '+esc(n.profession)+'</p>'+[['Utseende',n.appearance],['Röst',n.voice],['Manér',n.manner],['Vill just nu',n.goal],['Under press',n.pressure],['Replik',n.line],['Vet · för spelledaren',n.secret]].map(([label,value])=>'<p><strong>'+esc(label)+':</strong> '+text(value)+'</p>').join('')+'</article>').join('')+'</div></details>';
}
