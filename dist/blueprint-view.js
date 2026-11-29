export function blueprintRemaining(a,world){
  const c=world.conditions;
  if(a.situation.config.family==='conflict')return [c.peopleExposed?'Den första gruppens behov återstår.':'Den första gruppen har fått hjälp.',!c.secondaryDone?'Den andra gruppens ursprungliga sex återstår.':'Den andra gruppens ursprungliga sex har fått hjälp.',c.newDemand&&!c.secondaryExtra?'De två tillkomna behöver fortfarande hjälp.':''].filter(Boolean).join(' ');
  return c.peopleExposed?a.situation.goal:'Den registrerade hjälpen är genomförd. Följ upp kvarvarande hot, behov och löften.';
}

export function blueprintReading(a,scene,world){
  if(!world?.events.length)return null;
  const s=a.situation,c=world.conditions,f=s.config.family;
  if(f==='spread'){
    if(scene.key==='reserve')return c.safeService?'Den fristående hjälpen fungerar nu. Håll den åtskild från de påverkade förbindelserna.':'[witness] har fortfarande [support.resources]. Den säkra hjälpen behöver genomföras.';
    const index=['origin','entry','east','west','source'].indexOf(scene.key);
    return (index===0&&c.sourceStopped?'Den ursprungliga källan är stoppad. ':'')+(c['affected'+index]?'Platsen är registrerad som påverkad. Prövad rening och skydd mot ny överföring behövs.':'Ingen aktuell påverkan är registrerad här.')+(index===s.synthesis.model.target&&c.everAffected?' Platsen har tidigare drabbats; en senare rening ändrar inte den händelsen.':'');
  }
  if(f==='conflict'&&['entry','control','source'].includes(scene.key))return blueprintRemaining(a,world)+(scene.key==='source'?' Använd den verkliga kvarvarande mängden och de användningar som redan genomförts.':'');
  if(f==='recovery'&&scene.key==='entry')return c.peopleExposed?(c.returned?'Det som saknades är återfört. Kontrollera kvarvarande arbetsförmåga och säkerhet innan behovet räknas som löst.':'Den saknade funktionen är fortfarande inte återställd.'):'Den saknade funktionen har återställts genom den registrerade insatsen.';
  if(f==='recovery'&&scene.key==='source'&&c.returned)return 'Återförandet har genomförts. Det som gruppen sökte finns inte längre kvar här.';
  if(f==='defense'&&scene.key==='source')return (c.deadlineReached?'Gryningen är nådd. ':'Hållpunkten vid gryningen återstår. ')+(c.functionLost?'Funktionen är registrerad som utslagen. ':c.peopleExposed?'Kontrollera att funktionen fortfarande kan användas. ':'Den skyddade funktionen har registrerats som bevarad. ')+(c.controlHeld?'Angreppet är ännu inte avbrutet.':'Det aktuella angreppet är avbrutet.');
  return null;
}
