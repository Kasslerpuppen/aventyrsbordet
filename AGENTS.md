# Äventyrsklubben – Vilda äventyr

## Arbetskälla

Källan är det privata GitHub-repot `Kasslerpuppen/aventyrsbordet`, gren
`experiment/miljo-motstand`. Kontrollera aktuell fjärrcommit och arbeta på den
grenen. Håll ändringar, tester och status på rätt gren. Kod överförs mellan
grenar först efter uttryckligt godkännande.

Läs `PROJECT_STATE.md` först. Se `START_HERE.md` för bygg- och testkommandon
för den aktuella grenen.
Dokumentera relevanta ändringar i grenens projektstatus och ändringslogg.

Om arbetsytan saknar en checkout, börja med att läsa aktuell gren, commit och
projektstatus via GitHub-kopplingen. Använd tillgänglig autentiserad åtkomst
för att hämta en arbetskopia när uppgiften kräver lokal körning. Redovisa ett
eventuellt åtkomstfel separat från testresultat och fortsätt med de moment
som går att utföra.

Sites används för publicering och förhandsvisning. Bevara Site-destinationen
i `.openai/hosting.json` när den används och håll publiceringsytorna
åtskilda.

The app uses its own `aventyrsklubben-v1` browser storage namespace and export
filenames. Do not read, migrate, replace, or clear `aventyrsbordet-v1`
automatically. Users can explicitly export/import copies when they want to.

## Äldre motorbeskrivning och bevarade designregler

Aktuell Vilda-kod och verifiering anges i `PROJECT_STATE.md`. Texten nedan
beskriver äldre motorutgåvor och bevarade designprinciper.

New generation uses engine 3, content edition 4, composed by
`composition-content.js`, `composition-rules.js` and `composition-engine.js`.
Keep activities independent: local tasks declare needs, resources, release
conditions and lexical parameters. Never add per-pair stories, starts, goals,
solution paragraphs or compatibility tables. Derive matches from capacities,
transport modes, mobility and consent, and bind observations to actual facts.
A new activity must produce new pairings without any renderer or rule change.
Published editions 1, 2 and 3 keep their compiler paths and immutable contracts.
Saved adventures must preserve facts, end conditions, identities and edition.
The edition 4 catalog is a per-adventure snapshot for reproducible expansion.

Report skeletons, skins and supported bindings separately. A binding count is
not a count of distinct skeletons; one skeleton can support different concrete
adventures. Names and environment alone do not establish that difference.
Preserve actual agency, resources, evidence and consequences when substituting
components. Reject incompatible combinations rather than inventing a reason
that changes the focus's properties.

Keep preparation separate from actual play. Viewing a location creates no
history; recorded effects require an active scene and explicit confirmation
that they occurred. Preserve later changes when retracting an earlier outcome.
