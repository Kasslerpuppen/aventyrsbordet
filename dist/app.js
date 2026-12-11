// Canonical GUI entry point. Do not restore the retired application renderer.
import {defaultResourceName} from './resource-names.js';
import {npcStatBlockMarkup} from './npc-statblock-view.js';
import './generator-ui.js';
import './character-workspace.js';
import './combat-page.js';
import './combat-map-builder.js';
window.AventyrsbordetResourceNames={defaultResourceName};
window.AventyrsbordetNPCStatBlockView={npcStatBlockMarkup};
