// Per-character XP thresholds from the 2024 Basic Rules, DM's Toolbox:
// https://www.dndbeyond.com/sources/dnd/br-2024/dms-toolbox
// Difficulty is the highest party-size-adjusted threshold met by total XP.
export const ENCOUNTER_RULES_VERSION='2024-srd-5.2.1';
export const encounterDifficulties=['low','moderate','high'];
const xpPerCharacter=[
 [50,75,100],[100,150,200],[150,225,400],[250,375,500],[500,750,1100],
 [600,1000,1400],[750,1300,1700],[1000,1700,2100],[1300,2000,2600],[1600,2300,3100],
 [1900,2900,4100],[2200,3700,4700],[2600,4200,5400],[2900,4900,6200],[3300,5400,7800],
 [3800,6100,9800],[4500,7200,11700],[5000,8700,14200],[5500,10700,17200],[6400,13200,22000]
];
export function encounterBudget({partySize,level,difficulty}){if(!Number.isInteger(partySize)||partySize<1||partySize>12||!Number.isInteger(level)||level<1||level>20||!encounterDifficulties.includes(difficulty))throw Error('Mötesnivån är ogiltig.');return xpPerCharacter[level-1][encounterDifficulties.indexOf(difficulty)]*partySize;}
export function encounterDifficulty({xp,partySize,level}){let reached='below-low';for(const difficulty of encounterDifficulties)if(xp>=encounterBudget({partySize,level,difficulty}))reached=difficulty;return reached;}
export const encounterDifficultyLabels=Object.freeze({'below-low':'Under låg',low:'Låg',moderate:'Måttlig',high:'Hög'});
