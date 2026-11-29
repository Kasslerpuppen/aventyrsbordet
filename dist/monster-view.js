import {monsterById} from './bestiary.js';
import {situationCreatures} from './causal-engine.js';

export function monsterReferencesMarkup(a,{esc,text},siteKey=null){
  const references=situationCreatures(a).filter(ref=>!siteKey||ref.siteKey===siteKey);if(!references.length)return '';
  return '<section class="monster-references"><div class="panel-head"><h3>Varelser i situationen</h3><span class="badge dim">D&D 5e</span></div>'+references.map(ref=>{
    const monster=monsterById(ref.monsterId);if(!monster)return '';
    return '<article class="monster-reference"><div class="actions"><h4>'+ref.count+' × '+esc(monster.name)+'</h4><span class="badge">CR '+esc(monster.cr)+'</span></div><p class="field-help">'+text('[site.'+ref.siteKey+']')+' · '+esc(monster.edition)+'</p><p>'+text(ref.role)+'</p><dl class="site-details"><div><dt>Spår och tecken</dt><dd>'+text(ref.signs)+'</dd></div><div><dt>Att försöka</dt><dd>'+text(ref.approach)+'</dd></div></dl><div class="meta"><span>AC '+monster.ac+'</span><span>'+monster.hp+' HP</span><span>'+monster.xp.toLocaleString('sv-SE')+' XP per varelse</span></div><p class="field-help">'+esc(monster.rulesNote)+'</p><a href="'+esc(monster.source)+'" target="_blank" rel="noopener">Öppna fullständigt 5e-statblock · '+esc(monster.name)+'</a></article>';
  }).join('')+'<p class="field-help">Monstrets spelvärden följer källan. Farlighetsvalet styr förvarningar och följder i äventyret. En angiven varelse läggs till i ett stridsmöte först när du själv planerar en strid.</p></section>';
}
