import test from 'node:test';
import assert from 'node:assert/strict';
import {COMBAT_MAP_TEMPLATE_VERSION,COMBAT_MAP_VERSION,createCombatMap,createCombatMapTemplate,measureCombatDistance,moveCombatToken,nearestWallCellAtPoint,normalizeCombatMap,normalizeCombatMapTemplate,waterCornerFills} from '../dist/combat-map-model.js';
import {backgroundImageMarkup,terrainSvgMarkup} from '../dist/combat-map-view.js';

const participants=[{id:'hero',side:'ally'},{id:'foe',side:'opponent'}];

test('a new battle map gets a bounded grid and separates allied and opposing tokens',()=>{
 const map=createCombatMap(participants);
 assert.equal(map.version,COMBAT_MAP_VERSION);assert.deepEqual([map.width,map.height,map.gridFeet],[24,16,5]);
 assert.ok(map.positions.hero.x<map.width/2);assert.ok(map.positions.foe.x>=map.width/2);
});

test('map normalization keeps valid positions, adds new participants, and drops removed IDs',()=>{
 const map=normalizeCombatMap({version:1,width:20,height:12,gridFeet:10,positions:{hero:{x:4,y:5},removed:{x:1,y:1},foe:{x:50,y:-1}}},[...participants,{id:'ally-2',side:'ally'}]);
 assert.deepEqual(map.positions.hero,{x:4,y:5});assert.deepEqual(map.positions.foe,{x:17,y:2});
 assert.ok(map.positions['ally-2']);assert.equal(Object.hasOwn(map.positions,'removed'),false);
});

test('moving a marker persists its cell and rejects positions beyond the map',()=>{
 const map=createCombatMap(participants),moved=moveCombatToken(map,'hero',7,9,participants);
 assert.deepEqual(moved.positions.hero,{x:7,y:9});assert.throws(()=>moveCombatToken(moved,'hero',24,9,participants),/innanför kartans kant/);
 assert.throws(()=>moveCombatToken(moved,'missing',1,1,participants),/finns inte/);
});

test('unsupported map shape or grid dimensions fail with a visible validation error',()=>{
 assert.throws(()=>createCombatMap(participants,{width:5,height:16}),/mellan 8 och 60/);
 assert.throws(()=>normalizeCombatMap({version:3,width:24,height:16,gridFeet:5,positions:{}},participants),/stöds inte/);
});

test('distance measurement is uncapped and applies alternating diagonal squares',()=>{
 const map=createCombatMap(participants),straight=measureCombatDistance(map,{x:1,y:2},{x:7,y:2}),diagonal=measureCombatDistance(map,{x:0,y:0},{x:4,y:3});
 assert.deepEqual(straight,{straightSteps:6,diagonalSteps:0,distanceUnits:6,distanceFeet:30});
 assert.deepEqual(diagonal,{straightSteps:1,diagonalSteps:3,distanceUnits:5,distanceFeet:25});
 assert.equal(measureCombatDistance({...map,gridFeet:10},{x:0,y:0},{x:4,y:3}).distanceFeet,50);
 const long=measureCombatDistance(map,{x:0,y:0},{x:23,y:15});assert.equal(long.distanceFeet,150);
 assert.throws(()=>measureCombatDistance(map,{x:-1,y:0},{x:1,y:1}),/start och slut/);
});

test('water and walls persist in separate, overlapping layers and smooth water corners',()=>{
 const template=createCombatMapTemplate({id:'ford',name:'Vadstället',width:8,height:8,gridFeet:5,terrain:{'1,0':'water','0,1':'water','7,7':'wall','8,0':'water','2,2':'lava'}});
 assert.equal(template.version,COMBAT_MAP_TEMPLATE_VERSION);assert.deepEqual(template.terrain,{'1,0':'water','0,1':'water'});assert.deepEqual(template.walls,{'7,7':'wall'});
 assert.deepEqual(waterCornerFills(template.terrain,0,0),['se']);
 const combatMap=createCombatMap(participants,{...template,templateId:template.id,templateName:template.name});
 assert.equal(combatMap.templateId,'ford');assert.deepEqual(combatMap.terrain,template.terrain);assert.deepEqual(combatMap.walls,template.walls);
 assert.deepEqual(normalizeCombatMapTemplate(template),template);
 assert.deepEqual(waterCornerFills({'1,0':'water','0,1':'water','1,2':'water','2,1':'water'},1,1),['nw','ne','se','sw']);
 const stacked=createCombatMapTemplate({id:'stacked',name:'Vatten med vägg',width:8,height:8,terrain:{'2,2':'water'},walls:{'2,2':'wall'}});
 assert.equal(stacked.terrain['2,2'],'water');assert.equal(stacked.walls['2,2'],'wall');
 const rendered=terrainSvgMarkup({width:8,height:8,terrain:{...template.terrain,'2,2':'water'},walls:stacked.walls});assert.match(rendered,/combat-terrain-wall/);assert.match(rendered,/viewBox="0 0 9 9"/);assert.match(rendered,/translate\(\.5 \.5\)/);assert.match(rendered,/points="1,0 1,1 0,1" class="combat-terrain-water"/);assert.match(rendered,/rect x="2" y="2" width="1" height="1" class="combat-terrain-water"/);
 const legacy=normalizeCombatMapTemplate({...template,version:2,terrain:{'2,2':'water','2,2-wall':'wall','3,3':'wall'}});assert.equal(legacy.terrain['2,2'],'water');assert.equal(legacy.walls['3,3'],'wall');
});

test('map templates keep optional background images and upgrade older templates',()=>{
 const image='data:image/jpeg;base64,SGVsbG8=';
 const template=createCombatMapTemplate({id:'image-map',name:'Bildkarta',width:8,height:8,backgroundImage:image});
 assert.equal(template.version,3);assert.equal(template.backgroundImage,image);
 assert.equal(normalizeCombatMapTemplate({...template,version:2}).version,3);
 assert.equal(normalizeCombatMapTemplate({...template,backgroundImage:'https://example.com/image.jpg'}).backgroundImage,'');
 assert.match(backgroundImageMarkup(template),/data:image\/jpeg;base64,SGVsbG8=/);
 assert.equal(backgroundImageMarkup({...template,backgroundImage:'<script>'}), '');
 const combat=createCombatMap(participants,template);assert.equal(combat.backgroundImage,image);
});

test('unnamed map templates get an automatic editable name',()=>{
 const created=createCombatMapTemplate({id:'unnamed',name:' ',width:8,height:8});assert.equal(created.name,'Ny stridskarta');
 assert.equal(normalizeCombatMapTemplate({...created,name:''}).name,'Ny stridskarta');
});

test('wall brush snaps pointer positions to the nearest rendered grid intersection',()=>{
 assert.deepEqual(nearestWallCellAtPoint(8,8,4/8,5/8),{x:3,y:4});
 assert.deepEqual(nearestWallCellAtPoint(8,8,-1,2),{x:0,y:7});
 assert.throws(()=>nearestWallCellAtPoint(8,8,NaN,.5),/position är ogiltig/);
});
