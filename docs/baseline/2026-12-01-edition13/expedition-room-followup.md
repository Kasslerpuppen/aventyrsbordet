# Uppföljning: expeditionens rum och vägar

## Omfattning

Körde den riktiga generatorn för expedition 11 med fyra syften, tre planlösningar
och tre frön per kombination: 36 genereringar. Höll invånare tom och motstånd
lugnt för att isolera basstrukturen. `checkSituation` godkände 36 av 36. Läste
sex faktiska genereringar stratifierade över syfte, planlösning, platsregel,
invånare och motstånd. Det här är en fokuserad granskning, inte en fullständig
berättelsebedömning.

## Fynd

1. Alla 36 behåller fem logiska platsroller: hemort, ingång, sidoväg, målrum och
   bortre utgång. Planlösningsvalet väljer en av tre förbindelsegrafer; fler
   frön skapar inte en ny rumstyp eller en ny ordning av dessa roller.
2. De fyra syftena ger däremot olika faktiska uppgiftskedjor: bära hem ett
   föremål, rikta och tända ett fast ljusverk, kartlägga en genomfart, eller
   lyssna på och befria ett minne. Viktiga handlingar och slut ligger på olika
   platser mellan kedjorna.
3. Vid ingången finns spelbara val med olika följder: följa platsregeln, bryta
   sig igenom med buller/skada eller gå via sidovägen. Tryck och invånare kan
   ändra villkor för återvägen eller lägga till en separat hjälpinsats.
4. Förbindelsegrafen presenteras uttryckligen som en karta för spelledaren.
   `beginScene` startar vald scen och registrerar den, men flyttar inte gruppen
   längs en kant. Grafen är därför stöd för spelarnas vägval, inte en
   mekaniskt verkställd rörelseregel. Källor: `dist/causal-view.js`
   (`locationNetwork`) och `dist/model.js` (`beginScene`).
5. Innehållet i rummen har konkreta iakttagelser och handlingar, men de flesta
   kanter har samma generiska handling (“undersök vägen”), vinst (en
   förbindelse att undersöka) och risk (pröva underlaget). Själva kartformen
   får därför svagt eget spelinnehåll om spelledaren inte utvecklar den.

## Bedömning och nästa kriterier

Observationen att expeditionen bara skulle återanvända samma uppgift stämmer
inte fullt ut: syftena ger skilda mål, ordningar och slutvillkor. Den tydligaste
begränsningen är i stället att geometrin bara påverkar den visade kartan och att
förbindelsernas spelstöd upprepas.

Före en eventuell utgåva 12 bör en liten prototyp uppfylla följande:

- Minst två förbindelser i ett representativt äventyr ger olika spelbara val,
  inte bara olika linjer på kartan.
- Varje sådan förbindelse anger vad som syns eller kan göras, samt vilken
  faktisk risk, kostnad eller följd valet ändrar.
- Valet får påverka spelvärlden genom registrerbara handlingar och följder,
  samtidigt som spelledaren kan spela rummen i den ordning gruppens vägval
  motiverar.
- De fyra uppgiftskedjorna, befintliga val vid ingången, seed-reproducerbarhet
  och publicerade utgåvor bevaras.

Ändra inte gamla expeditioner eller deras sparade förbindelser. Nästa tekniska
steg är att prototypa ett versionsmärkt, generiskt kantkontrakt och granska om
det tillför verkliga beslut utan att tvinga fram en linjär rumsföljd.
