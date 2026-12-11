# Webbversionen

Repo: Kasslerpuppen/aventyrsbordet
Gren: main

Starta med [projektstatus](PROJECT_STATUS.md). Uppdatera PROJECT_STATUS.md när läget ändras; ändra även AGENTS.md och GUI_CONTRACT.md när användaren uttryckligen ber att projektprinciper dokumenteras.
PROJECT_STATE.md finns kvar som hänvisning för äldre länkar; den innehåller inte
egen status.

## Obligatorisk GUI-bas

Läs GUI_CONTRACT.md före allt UI-arbete. Enda produktentrén är dist/index.html
på main. Originalets GUI och tärningsbricka ska bevaras; koppla in funktioner
i detta GUI. Återställ inte den borttagna app-renderaren och bygg inte nya
förhandsversioner från gamla grenar eller fristående HTML-kopior.
Uppdatera arbetsgrenen mot aktuell main före fortsatt UI-integration.
Håll generatorer, kampanjbrygga, karaktärsmodell, SRD-regler, formulär,
lagring, delning och importkonflikter separerade. Redovisa använda versioner.

## Skapa först, namnge när det passar

Skapande får aldrig blockeras av ett namn. Skapa/Lägg till ska direkt skapa eller
öppna kampanjer, akter, äventyr, scener, rollpersoner, personer, platser, kartor,
bilder, anteckningar och andra resurser. Använd redigerbara standardnamn från
`dist/resource-names.js` där en etikett behövs. ID och länkar ska vara oberoende
av namn. Tomt namn vid senare sparning normaliseras till ett standardnamn; visa
ingen obligatorisk namndialog, `required`-namnfält eller namnvalidering. Behåll
obligatoriska innehållsval och mängder som behövs för resursen.

## Genererade NPC:er och statblock

Genererade NPC:er ska ha statblock som standard, oavsett om de skapas fristående,
i ett äventyrs rollbesättning eller som personal på en plats. Återanvänd NPC-
generatorns regelprofiler. Produktflöden får inte stänga av statblock med en
default-opt-out. Bevara personens berättelseroll och profil när NPC:n blir ett
personkort; reglerna ska sparas, kunna öppnas från kortet och redigeras där.
Håll regeldata, generering och presentation i separata moduler.
