# Äventyrsklubben

This checkout belongs to **Äventyrsklubben**, a separate Site forked from the
published Äventyrsbordet prototype. Continue work here. Preserve the destination
project ID in `.openai/hosting.json`; never replace it with the source Site ID.
Do not push or deploy this checkout to Äventyrsbordet.

The app uses its own `aventyrsklubben-v1` browser storage namespace and export
filenames. Do not read, migrate, replace, or clear `aventyrsbordet-v1`
automatically. Users can explicitly export/import copies when they want to.

New generation routes through `adventure-edition7.js`: rescue uses edition 7,
other families keep edition 6 and activity dependency keeps edition 4.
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
