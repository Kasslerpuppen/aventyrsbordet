import test from 'node:test';
import assert from 'node:assert/strict';
import {PlaceEngine} from '../dist/place-engine.js';
import {generateSettlement} from '../dist/generator-engine.js';

test('platsbeställning för hov och gästrum bevarar funktion, krav och slotrelationer deterministiskt',()=>{
 const order={version:'place-order/1.2.0',slot:'fredsgisslan:hov',function:'hov/palats',type:'palats',setting:'trade',nameKind:'Ort',description:'Hovet tar emot båda delegationerna.',locationDescription:'Hovet ligger på en höjd ovanför floden.',exteriorDescription:'Två bevakade flyglar ramar in gården.',interiorDescription:'Rådssalen och gästrummen ligger längs en korridor.',use:'Scenen prövar vem som får tala och var arvtagaren får bo.',requirements:['Mötesrum för två delegationer','Skyddad passage till ett privat gästrum'],subplaces:[{slot:'fredsgisslan:hov:gastrum',type:'gästrum',function:'skyddat nattkvarter',relation:'delplats',description:'Ett rum innanför hovets bevakade korridor.',requirements:['Arvtagaren kan tala ostört','Vakten kan öppna utan att låsa utgången']}],relationships:[{from:'fredsgisslan:hov',to:'fredsgisslan:hov:gastrum',kind:'contains'}],businesses:[{slot:'fredsgisslan:hov:budbarare',type:'budtjänst',function:'förmedla bud mellan delegationerna',requirements:['Budets avsändare anges']}],staff:[{slot:'fredsgisslan:hov:portvakt',role:'portvakt',requirements:['Lyder hovets order men känner till gästernas rörelse']}]};
 const a=PlaceEngine.createOrdered('fredsgisslan-seed',order),b=PlaceEngine.createOrdered('fredsgisslan-seed',order);
 assert.equal(a.root.name,b.root.name);assert.equal(a.root.placeFunction,'hov/palats');assert.deepEqual(a.root.requirements,order.requirements);assert.equal(a.root.locationDescription,order.locationDescription);assert.equal(a.root.exteriorDescription,order.exteriorDescription);assert.equal(a.root.interiorDescription,order.interiorDescription);assert.deepEqual(a.root.descriptionDimensions.map(d=>d.id),['location','exterior','interior']);
 assert.equal(a.subplaces[0].id,'fredsgisslan:hov:gastrum');assert.equal(a.subplaces[0].parentId,a.root.id);assert.equal(a.root.relationships[0].to,a.subplaces[0].id);
 assert.deepEqual(a.businesses,b.businesses);assert.deepEqual(a.orderedStaff,b.orderedStaff);assert.ok(a.orderedStaff[0].name);assert.equal(a.orderedStaff[0].role,'portvakt');
 assert.deepEqual(a.businesses[0].requirements,order.businesses[0].requirements);
});

test('platsbeställning uttrycker borg, palats och rum som en nästlad kedja',()=>{
 const order={version:'place-order/1.2.0',slot:'fredens-borg',baseType:'fortress',function:'kungligt fäste',subplaces:[{id:'fredens-borg/palats',type:'court',function:'kungligt palats',children:[{id:'fredens-borg/palats/tronrum',type:'room',roomType:'throne-room',name:'Tronrum'},{id:'fredens-borg/palats/rådssal',type:'room',roomType:'council-room',name:'Rådssal'}]}]};
 const place=PlaceEngine.createOrdered('fortress-palace-rooms',order);
 const palace=place.subplaces.find(part=>part.id==='fredens-borg/palats');
 const rooms=place.subplaces.filter(part=>part.parentId===palace.id);
 assert.equal(place.root.type,'fortress');
 assert.deepEqual(place.root.subplaceIds,[palace.id]);
 assert.equal(palace.type,'court');
 assert.equal(palace.parentId,place.root.id);
 assert.deepEqual(palace.subplaceIds,['fredens-borg/palats/tronrum','fredens-borg/palats/rådssal']);
 assert.deepEqual(rooms.map(room=>room.roomType),['throne-room','council-room']);
 assert.ok(rooms.every(room=>room.parentId===palace.id));
});

test('beställda verksamheter och personal skapas inte utan uttrycklig beställning; legacy create fungerar',()=>{
 const ordered=PlaceEngine.createOrdered('legacy-compatible',{slot:'scene:place',function:'hamn',requirements:['Kajplats']});
 assert.deepEqual(ordered.businesses,[]);assert.deepEqual(ordered.orderedStaff,[]);assert.equal(ordered.root.placeFunction,'hamn');
 const legacy=PlaceEngine.create('legacy-compatible',{type:'site',setting:'coast',description:'Kaj.',use:'Möte.'});
 assert.equal(legacy.root.description,'Kaj.');assert.equal(legacy.root.use,'Möte.');assert.equal(legacy.root.type,'site');
});


test('platsorter kan beställa olika många dimensionsdelar med seedade textval',()=>{
 const inn=PlaceEngine.createOrdered('same-seed',{version:'place-order/1.2.0',slot:'inn:blue-door',type:'värdshus',function:'nattlogi och måltider',dimensions:[{id:'common-room',label:'Gästsal',options:['Långa bord står nära den varma väggen.','Borden står i en halvcirkel kring den öppna spisen.'],requirements:['Gäster kan tala med värden']} ]});
 const shop=PlaceEngine.createOrdered('same-seed',{version:'place-order/1.2.0',slot:'shop:blue-door',type:'butik',function:'handel',dimensions:[{id:'front',label:'Försäljningsrum',text:'Varorna ligger på hyllor längs två väggar.'},{id:'stock',label:'Lager',options:['Ett låst rum bakom disken.','En torr vind nås via en invändig stege.']}]});
 const again=PlaceEngine.createOrdered('same-seed',{version:'place-order/1.2.0',slot:'inn:blue-door',type:'värdshus',function:'nattlogi och måltider',dimensions:[{id:'common-room',label:'Gästsal',options:['Långa bord står nära den varma väggen.','Borden står i en halvcirkel kring den öppna spisen.'],requirements:['Gäster kan tala med värden']} ]});
 assert.equal(inn.root.descriptionDimensions.length,1);assert.equal(shop.root.descriptionDimensions.length,2);assert.deepEqual(inn.root.descriptionDimensions,again.root.descriptionDimensions);assert.ok(inn.root.descriptionDimensions[0].text);assert.ok(shop.root.descriptionDimensions[1].text);
});


test('handelsbod och värdshus får typbundna dimensioner från befintlig verksamhetsgenerator',()=>{
 const shop=generateSettlement({type:'shop',shopKind:'weapons',setting:'trade',seed:'dimension-shop'}).root;
 const inn=generateSettlement({type:'inn',setting:'trade',seed:'dimension-inn'}).root;
 assert.deepEqual(shop.descriptionDimensions.map(item=>item.id),['location','exterior','interior','stock','staff']);
 assert.deepEqual(inn.descriptionDimensions.map(item=>item.id),['location','exterior','interior','menu','staff']);
 assert.match(shop.descriptionDimensions.find(item=>item.id==='stock').text,/Dolk|Spjut|Stridsklubba/);
 assert.match(inn.descriptionDimensions.find(item=>item.id==='menu').text,/—/);
 assert.ok(shop.descriptionDimensions.every(item=>item.text));assert.ok(inn.descriptionDimensions.every(item=>item.text));
 assert.ok(shop.businessContent.shopKind==='weapons');assert.ok(inn.businessContent.inventory.length>0);
});


test('platsgeneratorn visar hovets dimensionsdelar och slumpade platslägen för samma verksamhetsområde',()=>{
 const court=generateSettlement({type:'court',setting:'trade',seed:'court-place'}).root;
 const innA=generateSettlement({type:'inn',setting:'farm',seed:'inn-place-a'}).root;
 const innB=generateSettlement({type:'inn',setting:'farm',seed:'inn-place-b'}).root;
 const innAgain=generateSettlement({type:'inn',setting:'farm',seed:'inn-place-a'}).root;
 assert.equal(court.type,'court');assert.deepEqual(court.descriptionDimensions.map(d=>d.id),['location','exterior','interior','staff']);
 assert.ok(court.descriptionDimensions.every(d=>d.text));
 assert.notEqual(innA.descriptionDimensions[0].text,innB.descriptionDimensions[0].text);
 assert.equal(innA.descriptionDimensions[0].text,innAgain.descriptionDimensions[0].text);
});


test('platsgeneratorns byggnadstyper och läger får rätt dimensioner och palatsrum egna relations-ID:n',()=>{
 const house=generateSettlement({type:'house',seed:'house-dims'}).root;
 const archive=generateSettlement({type:'archive',seed:'archive-dims'}).root;
 const library=generateSettlement({type:'library',seed:'library-dims'}).root;
 const palace=generateSettlement({type:'court',seed:'palace-rooms'}).root;
 const camp=generateSettlement({type:'camp',seed:'camp-dims'}).root;
 const barn=generateSettlement({type:'barn',seed:'barn-dims'}).root;
 assert.deepEqual(house.descriptionDimensions.map(d=>d.id),['location','exterior','interior']);
 assert.deepEqual(archive.descriptionDimensions.map(d=>d.id),['location','exterior','interior','collection','access']);
 assert.deepEqual(library.descriptionDimensions.map(d=>d.id),['location','exterior','interior','collection','access']);
 assert.deepEqual(camp.descriptionDimensions.map(d=>d.id),['location','contents','perimeter','guarding','staff']);
 assert.deepEqual(barn.descriptionDimensions.map(d=>d.id),['location','exterior','interior']);
 assert.deepEqual(palace.subplaces.map(r=>r.roomType),['guest-room','throne-room','reception-room','chamber']);
 assert.equal(generateSettlement({type:'inn',seed:'inn-rooms'}).root.subplaces[0].roomType,'inn-room-1');
 assert.equal(generateSettlement({type:'archive',seed:'archive-room'}).root.subplaces[0].roomType,'archive-room');
 assert.equal(generateSettlement({type:'library',seed:'library-room'}).root.subplaces[0].roomType,'library-room');
 for(const animalKind of ['stall','cowshed','sheepfold','goat-house','pigsty'])assert.ok(generateSettlement({type:'animal-house',animalKind,seed:'animal-'+animalKind}).root.descriptionDimensions.find(d=>d.id==='animal-kind').text);
 assert.ok(palace.subplaces.every(room=>room.id&&room.parentId===palace.id));
 assert.ok(camp.descriptionDimensions.find(d=>d.id==='contents').text.includes('eld'));
});

test('bosättningar har bostadshus och endast vissa frön får gårdar',()=>{
 const villages=Array.from({length:24},(_,i)=>generateSettlement({type:'village',setting:'farm',seed:'village-'+i}));
 assert.ok(villages.every(v=>v.children.some(c=>c.type==='home')));
 const farms=villages.map(v=>v.children.filter(c=>c.type==='farm').length);
 assert.ok(farms.some(n=>n===0));assert.ok(farms.some(n=>n>0));
 const city=generateSettlement({type:'city',setting:'trade',seed:'city-components'});
 assert.ok(city.children.some(c=>c.type==='district'));
 assert.ok(city.children.some(c=>c.type==='home'));
});
