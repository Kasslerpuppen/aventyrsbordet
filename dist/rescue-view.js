import {checkRescue} from './rescue-engine.js';
export function rescueStoryMarkup(a,o,helpers){
  const {esc,text,btn,parts,footer,party}=o,s=a.situation,n=s.synthesis.narrative;
  const section=(title,body)=>'<section class="causal-section"><h3>'+esc(title)+'</h3><p>'+text(body)+'</p></section>';
  return '<section class="panel story causal-story"><div class="story-title"><div class="actions"><span class="badge gold">'+esc(s.story.label)+'</span><span class="meta">Trakten kring '+esc(a.settlement)+' · '+esc(a.terrain)+'</span></div><h2>'+esc(a.title)+'</h2><p class="eyebrow story-overview-label">Utgångsläge</p><p>'+text(a.hook)+'</p><div class="story-goal"><div class="eyebrow">Mål</div><p>'+text(s.goal)+'</p></div></div>'+parts+
    section('Vad uppdragsgivaren vet',n.paragraphs.known)+
    section('Fångvaktaren',a.secret)+
    section('Vägen till fången',n.paragraphs.path)+
    section('En möjlig väg in',n.paragraphs.opportunity)+
    section('När fången är fri',n.paragraphs.escape)+
    section(s.config.pressure==='quiet'?'Tid att förbereda sig':s.config.catalog.axes.find(x=>x.key==='pressure').options.find(x=>x.id===s.config.pressure).label,n.paragraphs.pressure)+
    '<section class="causal-section"><h3>Platser i samma trakt</h3><p>'+text('[site.witness] ligger [site.witness.near]. Gömstället ligger [site.source.near]. [site.control] nås genom [site.control.near].')+'</p>'+helpers.locationNetwork(a,o)+'</section>'+
    '<section class="causal-section"><h3>Personerna</h3>'+helpers.actorNetwork(a,o)+'</section>'+
    '<section class="causal-section"><h3>Spelbara platser</h3><p class="field-help">'+esc(party)+'. Välj plats efter vad gruppen vill göra; platserna behöver inte spelas i någon bestämd ordning.</p><div class="scene-list">'+a.scenes.map(scene=>{
      const site=s.locations.find(p=>p.key===scene.key);
      return '<article class="scene-card" id="scene-'+esc(scene.id)+'"><div class="panel-head"><h3>'+text(scene.title)+'</h3>'+btn('Redigera','edit-scene',{adventureId:a.id,sceneId:scene.id,draft:!!o.draft},'ghost small','edit')+'</div><p class="eyebrow">Det gruppen möter</p><p>'+text(scene.read)+'</p><p>'+text(scene.text)+'</p><details><summary>Stöd för spelledaren</summary><p>'+text(site.gain)+'</p><p>'+text(scene.challenge)+'</p></details>'+o.sceneOptions(scene)+'</article>';
    }).join('')+'</div></section>'+
    '<details class="causal-section"><summary>Källor och ledtrådar</summary>'+helpers.evidenceMarkup(a,o)+'</details>'+
    helpers.threatsMarkup(a,o)+helpers.endingsMarkup(a,o)+
    '<details class="generation-receipt"><summary>Val och återskapande</summary><p>Frö: <code>'+esc(s.config.seed)+'</code></p><p>'+esc(s.config.length)+' · '+esc(s.config.danger)+' farlighet.</p><p class="field-help">'+(checkRescue(a).passed?'Sambanden mellan de valda byggdelarna är kontrollerade.':'Någon byggdel behöver granskas.')+' Läs också igenom texten och anpassa den till kampanjen.</p></details>'+footer+'</section>';
}
