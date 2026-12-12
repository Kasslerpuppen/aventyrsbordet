export const DESK_NOTES_VERSION='1.0.0';
// A generated first label becomes the heading without modifying the stored text.
export function splitDeskNote(text){
 const value=String(text??''),match=value.match(/^([^:\n]{1,60}):[ \t]*/);
 return match?{title:match[1].trim(),body:value.slice(match[0].length),labelled:true}:{title:'Spelledaranteckningar',body:value,labelled:false};
}
export function joinDeskNote(title,body,{labelled=true}={}){
 return labelled?`${title.trim()||'Spelledaranteckningar'}: ${body}`:String(body);
}
