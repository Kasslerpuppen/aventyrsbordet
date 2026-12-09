// AdventurePublicText 1.0.0 — separates public background copy from legacy GM notes.
(function(root){
  const privateLabel=/^(?:Insatser|Spelledarhemlighet)\s*:/i;
  function split(text){
    const publicParts=[],privateParts=[];
    for(const part of String(text??'').split(/\n\s*\n/).map(value=>value.trim()).filter(Boolean))
      (privateLabel.test(part)?privateParts:publicParts).push(part);
    return {publicText:publicParts.join('\n\n'),privateText:privateParts.join('\n\n')};
  }
  function publicText(text){return split(text).publicText}
  function restorePrivateNotes(adventure){
    const background=adventure?.background;
    if(typeof background?.text!=='string')return false;
    const parts=split(background.text);
    if(!parts.privateText)return false;
    const notes=String(adventure.note??'').split(/\n\s*\n/).map(value=>value.trim()).filter(Boolean);
    for(const part of parts.privateText.split('\n\n'))if(!notes.includes(part))notes.push(part);
    adventure.note=notes.join('\n\n');background.text=parts.publicText;
    return true;
  }
  root.avbordAdventureText={version:'1.0.0',publicText,restorePrivateNotes};
})(window);
