// Family contracts are semantic data, not scene sequences. The same compiler
// binds roles, resources and actual affordances for every story in this catalog.
export const families=Object.freeze({
 departure:{label:'Uppbrottet',goal:'new-home',relations:['leaves','allocates','host-claims','settles'],final:['settle','disperse'],experience:['rescue','negotiation','dilemma','coordination']},
 protector:{label:'Den bundna beskyddaren',goal:'restore-protection',relations:['protects','binds','costs','restores'],final:['release','restore'],experience:['rescue','investigation','dilemma','coordination']},
 transmission:{label:'Stoppa utbredningen',goal:'interrupt-spread',relations:['triggers','transmits','suffers','interrupts'],final:['interrupt-trigger','interrupt-transmission'],independentFinal:true,experience:['investigation','rescue','coordination','dilemma']},
 order:{label:'Den orättvisa ordningen',goal:'change-rule',relations:['enforces','benefits','excludes','changes'],final:['reform','withdraw'],independentFinal:true,experience:['negotiation','dilemma','coordination']},
 past:{label:'Det förlorade förflutna',goal:'interpret-truth',relations:['conceals','remembers','substantiates','interprets'],final:['publish','reconcile'],independentFinal:true,experience:['investigation','dilemma','negotiation']},
 journey:{label:'Den omöjliga färden',goal:'reach-destination',requiresTravel:true,relations:['seeks','obstructs','costs','arrives'],final:['deliver','turn-back'],experience:['exploration','dilemma']},
 alliance:{label:'Det sönderfallande förbundet',goal:'renegotiate-alliance',requiresCommitments:true,relations:['pledges','depends','disputes','renews'],final:['renew','separate'],experience:['negotiation','coordination','dilemma']},
 discovery:{label:'Den nya världen',goal:'choose-contact',relations:['discovers','encounters','claims','responds'],final:['open-contact','protect-boundary'],experience:['exploration','investigation','dilemma']}
});

export const relationEnds=Object.freeze({
 departure:[['situation','affected'],['authority','resource'],['evidence','decision'],['decision','destination']],
 protector:[['mechanism','affected'],['situation','mechanism'],['decision','stake'],['decision','goal']],
 transmission:[['mechanism','situation'],['resource','affected'],['affected','stake'],['decision','mechanism']],
 order:[['authority','situation'],['situation','authority'],['situation','affected'],['decision','situation']],
 past:[['situation','mechanism'],['affected','evidence'],['evidence','mechanism'],['decision','goal']],
 journey:[['contact','destination'],['situation','destination'],['resource','stake'],['decision','destination']],
 alliance:[['authority','situation'],['situation','resource'],['affected','decision'],['decision','goal']],
 discovery:[['contact','destination'],['affected','evidence'],['authority','stake'],['decision','destination']]
});
// Function identifiers describe the operation; effects record only the bounded
// operation actually verified. A final decision is exclusive, not prior success.
export const functions=Object.freeze({
 allocate:'allocate',reserve:'reserve-return',bargain:'renegotiate',lend:'loan',witness:'witness',signal:'signal',access:'access',mitigate:'mitigate',test:'witness',repair:'mitigate',survey:'survey',refuse:'refuse',organize:'organize',shelter:'access',trade:'renegotiate',listen:'listen',cross:'access',carry:'carry',recognize:'recognize',settle:'renegotiate',disperse:'renegotiate',release:'solve',restore:'solve','interrupt-trigger':'interrupt-trigger','interrupt-transmission':'interrupt-transmission',reform:'renegotiate',withdraw:'withdraw',publish:'publish',reconcile:'renegotiate',deliver:'carry','turn-back':'withdraw',renew:'renegotiate',separate:'renegotiate','open-contact':'contact','protect-boundary':'protect'
});
export const slots=Object.freeze(['opening','middle','finale']);
// Data-only convenience for the authored modules: no choice, rendering or
// execution here. Each action supplies a local observation and bounded result.
export const action=(operation,way,check,success,failure,extra={})=>({operation,way,check,success,failure,...extra});
export const scene=(title,place,domain,reads,situation,clues,waiting,actions,atmosphere,extra={})=>({title,place,domain,reads,situation,clues,waiting,actions,atmosphere,...extra});
export const actor=(role,goal,line,loyalty,limits,extra={})=>({role,goal,line,loyalty,limits,...extra});
export const implement=(name,appearance,history,limits,operation,way,check,success,failure)=>({name,appearance,history,limits,action:action(operation,way,check,success,failure)});
