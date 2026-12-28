// Canonical GUI entry point. Do not restore the retired application renderer.
import * as sceneOverview from './scene-overview.js';
import * as libraryMaterials from './library-materials.js';
import * as deskImages from './desk-image.js';
import {WEAPON_ARTWORKS,DEFAULT_WEAPON_ART,weaponArtworkUrl} from './weapon-artwork.js';
import {weapons} from './weapon-catalog.js';
import * as deskCardNames from './desk-card-name.js';
import {defaultResourceName} from './resource-names.js';
import {npcStatBlockMarkup} from './npc-statblock-view.js';
import './generator-ui.js';
import './character-workspace.js';
import './combat-page.js';
import './combat-map-builder.js';
import './adventure-map-builder.js';
import './portrait-generator.js';
window.AventyrsbordetResourceNames={defaultResourceName};
window.AventyrsbordetNPCStatBlockView={npcStatBlockMarkup};

window.abSceneOverview=sceneOverview;
window.abLibraryMaterials=libraryMaterials;
window.abDeskImages=deskImages;
window.AventyrsbordetWeapons={artworks:WEAPON_ARTWORKS,defaultArt:DEFAULT_WEAPON_ART,artworkUrl:weaponArtworkUrl,byId:Object.fromEntries(weapons.map(item=>[item.id,item]))};
window.abDeskCardNames=deskCardNames;
window.dispatchEvent(new CustomEvent('ab:desk-controls-ready'));
