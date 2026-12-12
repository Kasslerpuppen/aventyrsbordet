// A participant's combat actions and its saved statblock must use the same fields.
export const COMBAT_PARTICIPANT_ACTIONS_VERSION='1.0.0';
export function participantActions(participant){
 const explicit=Array.isArray(participant.attacks)?participant.attacks:[];
 const source=explicit.length?explicit:(Array.isArray(participant.profile?.attacks)?participant.profile.attacks:[]);
 return source.filter(action=>action&&typeof action==='object').map(action=>({
  ...action,kind:action.kind??action.type??'melee',hitBonus:Number(action.hitBonus??action.toHit??action.attackBonus??0),
  damageExpression:String(action.damageExpression??action.damage??''),damageType:action.damageType??''
 }));
}
