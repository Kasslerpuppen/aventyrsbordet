# Webbversionen

Repo: Kasslerpuppen/aventyrsbordet
Gren: main

Starta med [projektstatus](PROJECT_STATUS.md). Uppdatera bara PROJECT_STATUS.md.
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
