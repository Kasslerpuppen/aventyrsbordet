# Äventyrsklubben – NPC-generatorn

## Arbetskälla

Källan är det privata GitHub-repot `Kasslerpuppen/aventyrsbordet`, gren
`experiment/npc-generator`. Kontrollera aktuell fjärrcommit och arbeta på den
grenen. Håll ändringar, tester och status på rätt gren. Kod överförs mellan
grenar först efter uttryckligt godkännande.

Läs `PROJECT_STATE.md` i roten och följ länken till
`npc-generator/PROJECT_STATE.md`. Kör byggen och tester från `npc-generator/`.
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

## Webbmotorns designkontrakt och teknikhistorik

Detta avsnitt är bakgrund för den ärvda webbmotorn. Följ grenens egen
`PROJECT_STATE.md` för aktuell generator, kod, verifiering och nästa steg.

New generation routes through `adventure-edition12.js`. Expedition uses edition
11. Recovery, defense, conflict, menace and dependency use compiler 9; recovery
and defense receive the edition 12 catalog snapshot. Rescue remains 7;
spread remains 8, with the frozen spread-legacy selection retained. All earlier
compiler paths remain available for saved adventures.
Random generation samples all existing and added families. Keep the existing
adventures and families; broaden the repertoire with independent components.
`quest-content.js`, `quest-rules.js`, `quest-engine.js` and `quest-world.js`
provide three additional seven-axis adventure families. The prior four remain
available, with a separate prose edition for new generation. Their published
edition 5 compiler remains unchanged.
Build plot and functional requirements first. Only then use the existing NPC
generator and capability-matched world profiles for people, places, objects,
groups and supporting resources. Names and professions never belong in the
plot modules. Keep generated identities separate from their adventure roles.

Edition 4 remains selectable as the independent activity-dependency family,
composed by `composition-content.js`, `composition-rules.js` and
`composition-engine.js`. Keep activities independent: local tasks declare
needs, resources, release conditions and lexical parameters. Never add
per-pair stories, starts, goals, solution paragraphs or compatibility tables.
Derive matches from capabilities, quantities, transport modes, mobility and
consent. A new component must combine without a new pair-specific rule.

Published editions 1–5 retain their compiler paths and immutable contracts.
After publication, edition 6 is also a saved-adventure contract. Preserve facts,
end conditions, identities and edition. Edition 7 is also immutable after publication.
Catalog snapshots in editions 4, 5, 6 and 7
make saved adventures reproducible when the current catalog expands.

Report skeletons, skins and supported bindings separately. A binding count is
not a count of distinct skeletons; one skeleton can support different concrete
adventures. Names and environment alone do not establish that difference.
Preserve actual agency, resources, evidence and consequences when substituting
components. Reject incompatible combinations rather than inventing a reason
that changes the focus's properties.

Keep preparation separate from actual play. Viewing a location creates no
history; recorded effects require an active scene and explicit confirmation
that they occurred. Preserve later changes when retracting an earlier outcome.

Write idiomatic Swedish. State who acts, what threatens whom and what can be
done. Avoid abstract administrative language when the situation is physical.
Examples from the user indicate breadth or a principle unless the user asks for
those exact stories. Never turn an illustrative example into a fixed adventure.

New rescue generation lives in `rescue-content.js`, `rescue-engine.js`,
`rescue-world.js` and `rescue-view.js`. Its seven axes still combine by
capabilities; do not add per-pair stories. Place features supply the actual
geometry and physical work. Do not infer a captive's current health from tracks.
Keep observed testimony, untested knowledge and GM facts distinct. Pressure may
come from attention, weather or reinforcements; a timed deadline is optional.
Only meeting a captive creates their scene memory. Scouting the exterior does not.
Read several actual generated adventures to assess prose; green structure tests
cannot establish literary quality. See `docs/rescue-prose-trial.md`.

Catalog revision 2 binds declared community dependencies to a captor's declared
ransom strategy through `rescue-captivity.js`. Keep this rule independent of
component IDs; do not add per-target/per-foe stories. A mundane ransom-taker
exploits the need for a cure and does not gain petrifying powers. Witnesses may
report a demand they heard; do not turn this into evidence of a captor's private
knowledge. Optional catalog fields must leave published catalog snapshots exact;
`tests/fixtures/rescue7-published.json` locks the earlier compiler output.

Spread edition 8 lives in `spread-content.js`, `spread-rules.js`,
`spread-engine.js`, `spread-world.js` and `spread-view.js`. Its seven axes
compose an actual curse, transmission mechanism, topology, evidence, person,
remedy and obstacle. Do not make delivery or supply maintenance a mandatory
second objective. Stop the source, interrupt transmission and cure existing
victims as distinct actions. New transmission is an actual event, not an
arbitrary number of elapsed hours. Transmission may recur beyond the three
initial event rows; retain the earlier event snapshots. Places carry unique local names and share
one region. Name fragments must remain bound to the source they actually name.
Symptoms, latent contamination, cure and historical damage are distinct.
Older editions 5 and 6 keep their exact compiler and catalog paths; the new
edition does not rewrite saved adventures. Edition 8 is immutable after
publication. See `docs/README_EDITION_8.md`.

Edition 9 lives in `review-content.js`, `review-rules.js`, `review-engine.js`
and `review-world.js`. It derives a new saved contract from the frozen earlier
compilers. Never change those compilers to repair new prose. Recovery, defense
and conflict still have seven independent axes. Quest obstacles declare their
physical requirements; a guardian's immortality is separate from access to its
relic. Weather is environmental and continues after the enemy is stopped. A
collapsed chamber can bury a recoverable object without deleting its identity.
Defense ends with real protection, evacuation or a completed ritual, not an
obligatory dawn. Keep defending people separate from defeating an attacker.
Dependent work retains capability, quantity and consent matching; its optional
pressure is declared separately. A stationary caregiver cannot simultaneously
be the custodian who sets out with the missing resource. Place names share one
region; object acquisition and use refer to the chosen site's actual geometry.
Do not display victims, rifts, burials or deadlines that the selected components
do not create. Distinguish an opening summary from the first scene's physical
observation. See `docs/review-sanity9.md` for the read-through and checks.

Edition 9 is immutable after publication, including its expedition compiler.
Edition 10 replaces only new expedition generation through `expedition-content.js`,
`expedition-rules.js`, `expedition-engine.js`, `expedition-world.js` and
`expedition-view.js`. Its six axes independently describe purpose, magical rule,
inhabitants, room layout, prior knowledge and optional pressure. Retrieving heat,
lighting a stationary beacon, surveying a through route and releasing a bound
memory have different actual completion requirements. Do not turn them back
into four skins for retrieving an object.

Rules apply only to marked doors; side routes must retain their physical work
and actual use. A blockade at the marked entrance cannot close a secured side
route. Floodwater can close a low side passage; a real upper exit can protect
the return. Pressure from noise requires an actual hostile observer. A temporary
lure, a kept pact, a broken promise and a defeated opponent have different
consequences. An echo has a concrete past event to describe and chooses whether
to leave. Never reuse a living campaign identity as a dead memory. Objects,
places and NPCs are still bound only after functional requirements exist.

After publication, edition 10 is also immutable. Read all generated examples,
including weak results. Keep before/after draws unedited and distinguish the
first draw from reruns with the same seeds after fixes. See
`docs/expedition-trial/README.md` for the ten-before/ten-after read-through,
remaining limitations and raw results.

Edition 11 lives in `expedition11-*.js` and adds environmental rules without
changing the published edition 10 files. Laws declare their own physical
features, tools, observations and accidents. Room hazards are not magical door
locks: light can turn stone to sand, or wind can lift loose things. A declared
lift capability enables an actual upper route. Keep safe passage, damage and
upper escape as distinct recorded effects. Preserve edition 11 after publication.
See `docs/expedition-trial/beyond-doors.md` for the latest sample and limits.
