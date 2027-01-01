// Exercise the real generator adapter against the historical content, without
// re-registering that content in the live application.
import {createAdventureGenerator} from '../../dist/generator-engine.js';
import {archivedOptimal11Stories} from '../../dist/optimal04/product-entry.js';
import {archivedOptimal12Stories} from '../../dist/optimal12/product-entry.js';
const fixtures = createAdventureGenerator([...archivedOptimal11Stories,...archivedOptimal12Stories].map(story=>story.id));
export const {generateAdventure,rerollOptimal,rerollOptimalWithLocks,stories:scenarioStories}=fixtures;
export {serializeAdventure,scenarioFormats,scenarioRealms,optimalAxes,optimalActiveAxes,generatePerson,generateSettlement} from '../../dist/generator-engine.js';
