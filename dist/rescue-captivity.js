// Bind a captor's declared strategy to the community's declared dependency.
// The inputs contain functions and needs; identities are assigned afterwards.
export function deriveCaptivity(target,foe){
  const dependency=target.dependency,capture=foe.capture;
  if(!dependency||!capture)return null;
  if(capture.strategy!=='exploitDependency'||capture.demand!=='ransom')return null;
  for(const key of ['problem','ability','need','payers','request'])if(typeof dependency[key]!=='string'||!dependency[key].trim())throw Error('Beroendet saknar uppgifter som förklarar bortförandet.');
  const opening=dependency.problem+' [person.witness.identification] '+dependency.ability+'. '+
    '[object.foe.subject] har tagit [person.witness.short] som gisslan för att pressa '+dependency.payers+' på lösen. '+
    'Fången hålls [site.source.at], [site.source.near]. [person.guide.full] '+dependency.request+'.';
  const motive='[object.foe.shortSubject] vet att '+dependency.need+' och utnyttjar det för att kräva lösen. '+capture.limit;
  const demandFact='Fångvaktarna kräver lösen från '+dependency.payers+' för att släppa [person.witness.short].';
  const observedDemand='[person.guide.short] hörde fångvaktarna kräva lösen från '+dependency.payers+' när fången fördes bort.';
  return {opening,motive,demandFact,observedDemand,link:{kind:'exploitDependency',captorObjectKey:'foe',captiveActorKey:'witness',purpose:'ransom',dependency:{need:dependency.need,ability:dependency.ability,payers:dependency.payers},knowledge:{actorKey:'guide',source:'heard-at-capture',text:observedDemand}}};
}
