// Versioned embedded image data, independent of desk layout and presentation.
export const DESK_IMAGE_VERSION=1;
export const DESK_IMAGE_CONTRACT='aventyrsbordet.desk-image';
export const DESK_IMAGE_ACCEPT='image/png,image/jpeg,image/webp,image/gif,image/avif';
export function validDeskImage(image){return image?.contract===DESK_IMAGE_CONTRACT&&image.version===DESK_IMAGE_VERSION&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image.dataUrl??'')&&Number.isInteger(image.width)&&image.width>0&&Number.isInteger(image.height)&&image.height>0;}
export async function importDeskImage(file,{maxDimension=1600,maxDataUrlLength=750000,qualities=[.86,.76,.64,.5]}={}){
 if(!file||!DESK_IMAGE_ACCEPT.split(',').includes(file.type))throw Error('Välj en PNG-, JPEG-, WebP-, GIF- eller AVIF-bild.');
 if(file.size>20*1024*1024)throw Error('Välj en bild som är mindre än 20 MB.');
 let bitmap;try{bitmap=await createImageBitmap(file);}catch{throw Error('Bilden kunde inte läsas. Prova att spara den som JPEG eller PNG.');}
 try{
  const scale=Math.min(1,maxDimension/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  const context=canvas.getContext('2d');context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(bitmap,0,0,canvas.width,canvas.height);
  for(const quality of qualities){const dataUrl=canvas.toDataURL('image/jpeg',quality);if(dataUrl.length<=maxDataUrlLength)return {contract:DESK_IMAGE_CONTRACT,version:DESK_IMAGE_VERSION,dataUrl,width:canvas.width,height:canvas.height,sourceName:String(file.name??'').slice(0,200)};}
  throw Error('Bilden är för detaljrik för lokal sparning. Prova en mindre bild.');
 }finally{bitmap.close();}
}
export function importWeaponImage(file){return importDeskImage(file,{maxDimension:768,maxDataUrlLength:120000,qualities:[.86,.72,.58,.44]});}
