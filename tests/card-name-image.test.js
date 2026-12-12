import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizedCardName} from '../dist/desk-card-name.js';
import {validDeskImage,importDeskImage} from '../dist/desk-image.js';

test('card names normalize whitespace and preserve a default without requiring a name',()=>{
 assert.equal(normalizedCardName('  Bron\n vid\tfloden  ','Strid 1'),'Bron vid floden');assert.equal(normalizedCardName('','Strid 1'),'Strid 1');assert.equal(normalizedCardName(' '.repeat(5),'Strid 2'),'Strid 2');assert.equal(normalizedCardName('a'.repeat(200),'Strid 1').length,160);
});
test('embedded desk images use a versioned raster contract; unsupported files fail before decoding',async()=>{
 const image={contract:'aventyrsbordet.desk-image',version:1,width:1,height:1,dataUrl:'data:image/jpeg;base64,QQ=='};assert.equal(validDeskImage(image),true);assert.equal(validDeskImage({...image,version:2}),false);assert.equal(validDeskImage({...image,dataUrl:'javascript:alert(1)'}),false);assert.equal(validDeskImage({...image,dataUrl:'data:image/svg+xml;base64,QQ=='}),false);assert.equal(validDeskImage({...image,width:0}),false);
 await assert.rejects(importDeskImage({type:'text/plain',size:10}),/Välj en/);await assert.rejects(importDeskImage({type:'image/png',size:21*1024*1024}),/20 MB/);
});
